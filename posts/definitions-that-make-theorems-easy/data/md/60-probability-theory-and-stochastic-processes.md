### The product rule makes independence symmetric even for null events

**Remember:** Defining independence by P(A ∩ B) = P(A)P(B) avoids dividing by zero and makes symmetry automatic.

*True by definition.* Rank \#246. MSC 60A05 (Axioms; other general questions in probability). arXiv math.PR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Events A and B are independent if P(A ∩ B) = P(A)P(B), a condition with no division that is symmetric in A and B. When P(B) &gt; 0 it is equivalent to the conditional test P(A \| B) = P(A).

**Problem.** If A is independent of B, then B is independent of A. Every event is independent of every event with probability zero.

**How the definition helps.** Swapping A and B changes neither the intersection nor the product, so symmetry is immediate. If P(B) = 0, then P(A ∩ B) = 0 as well, so both sides vanish (our own). When P(B) &gt; 0, dividing by P(B) turns the product rule into the conditional test.

**Wikipedia:** [Independence (probability theory)](https://en.wikipedia.org/wiki/Independence_%28probability_theory%29). It says: “they are not the preferred definition, as the conditional probabilities may be undefined if P(A) or P(B) are 0. Furthermore, the preferred definition makes clear by symmetry that when A is independent of B, B is also independent of A.”

**Sources:** none listed.

### Indicators turn event counts into expectations

**Remember:** An indicator 1<sub>A</sub> equals 1 on A and 0 off it, so summing indicators counts events with average ∑ P(A<sub>i</sub>).

*True by definition. Confidence: medium.* Rank \#700. MSC 60A05 (Axioms; other general questions in probability). arXiv math.PR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An event indicator equals 1 when its event occurs and 0 otherwise, so its average is the event’s probability. The number of events that occur is the sum of their indicators.

**Problem.** For any finite list of events, the expected number that occur is the sum of their probabilities. The events need not be independent.

**How the definition helps.** Linearity of expectation turns the average of the sum into the sum of the averages, which are the event probabilities (our own). No joint outcomes need to be listed, so independence is not needed (our own).

**Paper or page:** [Integral of Characteristic Function](https://proofwiki.org/wiki/Integral_of_Characteristic_Function). It says: “The integral of the characteristic function of a measurable set over a measure space equals the measure of that set.”

**Sources:** none listed.

### Centered products make uncorrelated variances add

**Remember:** Covariance E\[(X − μ<sub>X</sub>)(Y − μ<sub>Y</sub>)\] isolates the cross term, so zero covariance makes Var(X + Y) add.

*True by definition.* Rank \#837. MSC 60A10 (Probabilistic measure theory). arXiv math.PR. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The covariance of X and Y is the average product of their deviations from their means, E\[(X − E\[X\])(Y − E\[Y\])\]. X and Y are uncorrelated when this is zero.

**Problem.** Suppose each variable in a finite list has a finite average square and each distinct pair is uncorrelated. The variance of their sum equals the sum of their variances.

**How the definition helps.** The variance of a sum is the average square of the summed deviations (our own). Expanding it gives each variance plus one covariance for each ordered pair of distinct variables (our own). For uncorrelated pairs these cross terms vanish (our own).

**Paper or page:** [Covariance of Sums of Random Variables](https://proofwiki.org/wiki/Covariance_of_Sums_of_Random_Variables). It says: “Cov(Σᵢ₌₁ⁿ Xᵢ, Σⱼ₌₁ⁿ Yⱼ) = Σᵢ₌₁ⁿ Σⱼ₌₁ⁿ Cov(Xᵢ, Yⱼ)”

**Sources:** none listed.

### Mutual independence checks every subfamily, excluding pairwise traps

**Remember:** Requiring every finite subfamily to multiply rules out pairwise-independent variables that fail jointly.

*Rules out counterexamples.* Rank \#6297. MSC 60A05 (Axioms; other general questions in probability), 60A10. arXiv math.PR. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Random variables are mutually independent if every finite subfamily passes a product test, not just every pair. For distinct indices and a measurable set for each, the probability that all variables fall in their sets must equal the product of the individual probabilities.

**Problem.** For mutually independent random variables, the joint law is the product of the marginal laws. The expectation of a product of finitely many distinct integrable ones is the product of their expectations, and measurable functions of disjoint groups are independent.

**How the definition helps.** The defining test fixes the joint law on measurable rectangles, which determine the product law (our own). Product integration and grouping give the other claims (our own). Pairwise tests do not suffice: for two fair coins, first heads, second heads and agreement are pairwise independent, but the first two force the third (our own).

**Wikipedia:** [Independence (probability theory)](https://en.wikipedia.org/wiki/Independence_%28probability_theory%29). It says: “For example, he gave the first example showing that pairwise independence does not imply mutual independence.”

**Sources:**

- [A. Kolmogoroff, Grundbegriffe der Wahrscheinlichkeitsrechnung, Springer, 1933](https://doi.org/10.1007/978-3-642-49888-6)

### Bayesian odds turn Bayes' rule into multiplication

**Remember:** Writing belief as odds P(H)/P(not H) cancels P(E) so posterior odds equal prior odds times likelihood ratio.

*True by definition.* Rank \#1486. MSC 60A05 (Axioms; other general questions in probability). arXiv math.PR. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The odds of a hypothesis H are P(H)/P(not H), the chance for it divided by the chance against it. The posterior odds after evidence E are the same ratio of conditional probabilities, P(H \| E)/P(not H \| E).

**Problem.** Posterior odds equal prior odds times the ratio of the evidence probabilities under the hypothesis and its complement. Assume the prior odds are finite and nonzero, and the evidence has positive probability under the complement.

**How the definition helps.** In Bayes’ formula both conditional probabilities have the denominator P(E), so it cancels in the ratio (our own). What remains is P(E \| H)P(H) divided by P(E \| not H)P(not H), the prior odds times the likelihood ratio.

**Wikipedia:** [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem). It says: “This is often summarized by saying that the posterior odds are the prior odds times the likelihood.”

**Sources:** none listed.

### Generating function coefficients give every count probability

**Remember:** Packing counts into G(s) = ∑ P(X = k)s<sup>k</sup> lets derivatives at zero read off every probability P(X = k).

*True by definition.* Rank \#3986. MSC 60E10 (Characteristic functions; other transforms), 60E05. arXiv math.PR. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The probability generating function of a nonnegative integer count X is the power series G(s) = ∑ₖ P(X = k)sᵏ, whose kth coefficient is the chance that X = k. It converges for −1 &lt; s &lt; 1.

**Problem.** Two nonnegative integer counts have the same law if their probability generating functions agree on an interval around zero.

**How the definition helps.** A power series is determined by its values near zero, since its kth derivative at zero is k! times its kth coefficient (our own). So equal generating functions give equal chances P(X = k) for every k (our own).

**Paper or page:** [Probability Generating Function defines Probability Distribution](https://proofwiki.org/wiki/Probability_Generating_Function_defines_Probability_Distribution). It says: “∀ k ∈ ℕ: P(X = k) = P(Y = k)”

**Sources:** none listed.

### Including the endpoint makes every CDF right-continuous

**Remember:** Defining F(x) = P(X ≤ x) to include x ensures shrinking intervals converge to {X ≤ x}, giving right continuity.

*Rules out counterexamples.* Rank \#468. MSC 60E05 (Probability distributions: general theory). arXiv math.PR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The cumulative distribution function at x is the probability of a value at or below x, so it counts the point x itself.

**Problem.** Every cumulative distribution function is right-continuous, even at a point with positive probability.

**How the definition helps.** As thresholds decrease to x, the events below each threshold shrink to the event of a value at or below x (our own). Continuity of probability then gives right continuity (our own). Counting only values below x fails: for a variable always equal to zero, that function is 0 at zero but 1 just to its right (our own).

**Wikipedia:** [Cumulative distribution function](https://en.wikipedia.org/wiki/Cumulative_distribution_function). It says: “Every probability distribution defined on the real numbers, discrete or "mixed" as well as continuous, is uniquely identified by a right-continuous monotone increasing function”

**Sources:** none listed.

### Half-mass medians minimize expected absolute error

**Remember:** A median splits probability at least half on each side, so moving away adds more L¹ distance than it saves.

*Makes the theorem clean to state or prove.* Rank \#1509. MSC 60E05 (Probability distributions: general theory). arXiv math.PR. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A median of X is any number m with P(X ≤ m) ≥ ½ and P(X ≥ m) ≥ ½. So at least half the probability lies on each side, and the medians may fill a whole interval.

**Problem.** For a random variable with finitely many possible values, the medians are exactly the numbers that minimize mean absolute error.

**How the definition helps.** The convex function m ↦ E\[\|X − m\|\] has left slope P(X &lt; m) − P(X ≥ m) and right slope P(X ≤ m) − P(X &gt; m) (our own). The two median inequalities say exactly that zero lies between these slopes, the condition for a minimum.

**Wikipedia:** [Median](https://en.wikipedia.org/wiki/Median). It says: “m is a median of X if and only if m is a minimizer of the mean absolute error with respect to X.”

**Sources:** none listed.

### Transition matrix powers compose Markov chain steps

**Remember:** Storing one-step probabilities in a matrix P turns n-step Markov transitions into matrix multiplication P<sup>n</sup>.

*True by definition.* Rank \#31. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite Markov chain whose step rules do not change with time, the n-step transition matrix P⁽ⁿ⁾ has entry (i, j) equal to the chance of moving from i to j in n steps. By the Markov property, the future after any time depends only on the state at that time.

**Problem.** The transition matrix for n + m steps is the product of the matrices for n steps and m steps.

**How the definition helps.** To go from i to j in n + m steps, the chain passes through some state k at time n (our own). By the Markov property this happens with chance P⁽ⁿ⁾ᵢₖP⁽ᵐ⁾ₖⱼ, and summing over k is matrix multiplication (our own).

**nLab:** [Markov chain](https://ncatlab.org/nlab/show/Markov+chain). It says: “the probability of moving to the next state depends only upon the current state.”

**Paper or page:** [Chapman-Kolmogorov Equation](https://proofwiki.org/wiki/Chapman-Kolmogorov_Equation). It says: “P⁽ⁿ ⁺ ᵐ⁾ = P⁽ⁿ⁾ P⁽ᵐ⁾”

**Sources:** none listed.

### Detailed balance makes stationarity a one-line check

**Remember:** Balancing every pairwise flow π<sub>i</sub> P<sub>ij</sub> = π<sub>j</sub> P<sub>ji</sub> sums over i to give stationarity πP = π at once.

*True by definition.* Rank \#549. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A distribution π satisfies detailed balance for transition probabilities Pᵢⱼ when πᵢPᵢⱼ = πⱼPⱼᵢ for every pair of states i, j. In words, the probability flow from i to j equals the flow back from j to i.

**Problem.** If π satisfies detailed balance, then π is a stationary distribution: πP = π. The Metropolis–Hastings algorithm uses this to sample from a given distribution.

**How the definition helps.** Summing the balance equation over i gives ∑ᵢ πᵢPᵢⱼ = πⱼ∑ᵢ Pⱼᵢ = πⱼ, because row j sums to one (our own). Metropolis–Hastings chooses its acceptance probabilities so that the target law satisfies this balance (our own).

**Wikipedia:** [Detailed balance](https://en.wikipedia.org/wiki/Detailed_balance). It says: “The detailed balance condition is stronger than that required merely for a stationary distribution, because there are Markov processes with stationary distributions that do not have detailed balance.”

**Sources:**

- [N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller and E. Teller, Equation of State Calculations by Fast Computing Machines, Journal of Chemical Physics 21 (1953)](https://doi.org/10.1063/1.1699114)

### Nearest-neighbor birth–death rates force explicit product equilibria

**Remember:** Allowing jumps only by ±1 eliminates loops, so detailed balance π<sub>n</sub> λ<sub>n</sub> = π<sub>n+1</sub> μ<sub>n+1</sub> solves in one product.

*True by definition.* Rank \#2286. MSC 60J27 (Continuous-time Markov processes on discrete state spaces), 60J80. arXiv math.PR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A birth–death process is a continuous-time Markov chain on {0, 1, 2, …} that can only step upward from n to n + 1 at birth rate λ<sub>n</sub> or downward from n to n − 1 at death rate μ<sub>n</sub>.

**Problem.** Every irreducible birth–death process automatically satisfies detailed balance, and its stationary distribution exists if and only if ∑<sub>n=0</sub><sup>∞</sup> ∏<sub>k=0</sub><sup>n−1</sup> (λ<sub>k</sub> / μ<sub>k+1</sub>) &lt; ∞, with π<sub>n</sub> proportional to that product.

**How the definition helps.** Because the state graph is a tree (a line) with no cycles, balancing total flow across the cut between n and n + 1 forces pairwise detailed balance π<sub>n</sub> λ<sub>n</sub> = π<sub>n+1</sub> μ<sub>n+1</sub>, which telescopes into an explicit product (our own). Non-explosion when birth rates grow rapidly still needs Feller's test (our own).

**Wikipedia:** [Birth–death process](https://en.wikipedia.org/wiki/Birth%E2%80%93death_process). It says: “The birth–death process (or birth-and-death process) is a special case of continuous-time Markov process where the state transitions are of only two types: "births", which increase the state variable by one and "deaths", which decrease the state by one.”

**Sources:**

- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 1 (1968)

### Aperiodicity rules out cyclic flip-flop chains and gives convergence

**Remember:** Requiring gcd of return times to be 1 breaks periodic cycles so powers of an irreducible matrix converge.

*Rules out counterexamples.* Rank \#5555. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The period of a state i with possible returns is the greatest common divisor of the times n ≥ 1 with Pⁿ(i,i) &gt; 0. A chain is aperiodic if every state has period one, so its returns are not locked to a fixed rhythm.

**Problem.** Let a finite Markov chain be irreducible, so every state can reach every other, and aperiodic. Then from any start, its distribution after k steps converges to the stationary distribution.

**How the definition helps.** For a finite irreducible chain, period one means some power of the transition matrix has all entries positive (our own). The Perron–Frobenius theorem then gives convergence to the stationary distribution (our own). Aperiodicity excludes the two-state chain that swaps states each step, whose returns take only even times and whose distributions alternate forever (our own).

**Wikipedia:** [Markov chain](https://en.wikipedia.org/wiki/Markov_chain). It says: “If the Markov chain is additionally irreducible and aperiodic, then there is a unique stationary distribution π. In this case Pᵏ converges to a rank-one matrix in which each row is the stationary distribution π”

**Sources:** none listed.

### Counting customer-time area two ways makes Little's law distribution-free

**Remember:** Equating ∫₀<sup>T</sup> L(t) dt to total customer waits ∑ W<sub>i</sub> yields L = λW for every stable queueing discipline.

*True by definition.* Rank \#420. MSC 60K25 (Queueing theory (aspects of probability theory)), 90B22. arXiv math.PR, cs.PF. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a stable queueing system observed over \[0, T\], the time-average occupancy is L = lim (1/T) ∫₀<sup>T</sup> L(t) dt, the arrival rate is λ = lim N(T)/T, and the mean sojourn time is W = lim (1/N(T)) ∑<sub>i=1</sub><sup>N(T)</sup> W<sub>i</sub>.

**Problem.** Little's law L = λW holds regardless of arrival distribution, service distribution, number of servers, or service order (FIFO, LIFO, processor sharing), whenever the limits λ and W exist.

**How the definition helps.** The total customer-time area ∫₀<sup>T</sup> L(t) dt is simply the sum of horizontal wait-time bars ∑ W<sub>i</sub> up to boundary customers still present at time T, so dividing by T gives L = (N(T)/T)(∑ W<sub>i</sub> / N(T)) → λW in two lines (our own). Verifying that end-of-interval residual work is o(T) is the sole technical check (our own).

**Wikipedia:** [Little's law](https://en.wikipedia.org/wiki/Little%27s_law). It says: “Little's law (also result, theorem, lemma, or formula) is a theorem by John Little which states that the long-term average number of customers (L) in a stationary system is equal to the long-term average effective arrival rate (λ) multiplied by the average time that a customer spends in the system (W). Expressed algebraically the law is L=λW.”

**Sources:**

- J. D. C. Little, A proof for the queuing formula: L = λW, Oper. Res. 9 (1961)

### The hazard rate encodes memorylessness and monotone stochastic aging

**Remember:** Defining h(t) = f(t)/S(t) = −(log S)' integrates to S(t) = exp(−∫ h), matching constant hazard to Exp(λ).

*True by definition.* Rank \#5243. MSC 60K10 (Applications of renewal theory (reliability, demand theory, etc.)), 62N05. arXiv math.PR, stat.AP. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a nonnegative lifetime T with density f(t) and survival function S(t) = P(T &gt; t), the hazard (failure) rate is the conditional failure intensity h(t) = f(t)/S(t) = −(d/dt) log S(t).

**Problem.** The survival function is uniquely determined by S(t) = exp(−∫₀<sup>t</sup> h(s) ds), characterizing memoryless exponential lifetimes by constant h(t) ≡ λ and aging (IFR/DFR) by monotone h(t).

**How the definition helps.** Dividing f = −S' by S turns the survival probability into an exact logarithmic derivative, so integrating immediately recovers S(t) = exp(−∫ h) and makes minimum-of-independent-lifetimes hazards simply add (our own). Nonparametric estimation of h(t) under right censoring requires Nelson–Aalen or Kaplan–Meier estimators (our own).

**Wikipedia:** [Failure rate](https://en.wikipedia.org/wiki/Failure_rate). It says: “Failure rate is the frequency with which any system or component fails, expressed in failures per unit of time.”

**Sources:**

- R. E. Barlow and F. Proschan, Mathematical Theory of Reliability (1965)

### Expectation as a Lebesgue integral is linear without independence

**Remember:** Defining E\[X\] as ∫ X dP inherits integral linearity directly, so E\[X + Y\] = E\[X\] + E\[Y\] needs no independence.

*True by definition. Confidence: medium.* Rank \#244. MSC 60A10 (Probabilistic measure theory). arXiv math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The expectation E\[X\] is the Lebesgue integral of X over the sample space, with respect to the probability measure. All variables on that space are integrated against the same measure, whatever their dependence.

**Problem.** For integrable real random variables X and Y on the same space and a real constant a, E\[X + aY\] = E\[X\] + aE\[Y\]. The variables need not be independent.

**How the definition helps.** Linearity of expectation is then linearity of the Lebesgue integral, which needs no information about the joint law (our own explanation). Discrete or density formulas use only the law of each variable, so they would first need the law of X + aY (our own comparison).

**Wikipedia:** [Expected value](https://en.wikipedia.org/wiki/Expected_value). It says: “is linear in the sense that, for any random variables X and Y, and a constant a,”

**Sources:** none listed.

### Pushforward law gives the change-of-variables expectation formula

**Remember:** Defining the law of X as the image measure P(X ∈ B) makes E\[f(X)\] = ∫ f dP<sub>X</sub> immediate from simple functions.

*True by definition. Confidence: medium.* Rank \#3040. MSC 60A10 (Probabilistic measure theory). arXiv math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The law of a random element X is the image measure that gives each measurable set B in its target space the probability P(X ∈ B).

**Problem.** For measurable g, E\[g(X)\] equals the integral of g against the law of X whenever g is nonnegative or g(X) is integrable.

**How the definition helps.** For the indicator of B, both sides equal P(X ∈ B) by this definition (our own explanation). Linearity and monotone convergence extend this to all nonnegative g, and positive and negative parts handle integrable g (our own explanation).

**Wikipedia:** [Law of the unconscious statistician](https://en.wikipedia.org/wiki/Law_of_the_unconscious_statistician). It says: “However, in the framework of measure theory, the discrete case generalizes straightforwardly to general (not necessarily discrete) random elements”

**Sources:** none listed.

### Independent σ-algebras keep functions of independent variables independent

**Remember:** Defining independence on σ-algebras σ(X), σ(Y) guarantees f(X) and g(Y) stay independent since σ(f(X)) ⊂ σ(X).

*True by definition.* Rank \#1406. MSC 60A05 (Axioms; other general questions in probability), 60A10. arXiv math.PR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Two sub-σ-algebras 𝒜 and ℬ are independent if P(A ∩ B) = P(A)P(B) for every A in 𝒜 and B in ℬ. Random variables X and Y are independent when σ(X) and σ(Y) are, where σ(X) holds the events {X ∈ U} for measurable U.

**Problem.** If X and Y are independent and f and g are measurable functions, then f(X) and g(Y) are independent. Also, a random variable that is almost surely constant is independent of every other random variable.

**How the definition helps.** Measurability gives σ(f(X)) ⊆ σ(X) and σ(g(Y)) ⊆ σ(Y), so every pair of events to check was already checked (our own). If X is almost surely constant, each event in σ(X) has probability 0 or 1, and either value satisfies the product rule with any B (our own).

**Wikipedia:** [Independence (probability theory)](https://en.wikipedia.org/wiki/Independence_%28probability_theory%29), [Pi-system](https://en.wikipedia.org/wiki/Pi-system). It says: “Two random variables X and Y defined over Ω are independent (in the old sense) if and only if the σ-algebras that they generate are independent (in the new sense).”

**Sources:**

- [A. Kolmogoroff, Grundbegriffe der Wahrscheinlichkeitsrechnung, Springer, 1933](https://doi.org/10.1007/978-3-642-49888-6)

### Convergence in distribution ignores jumps of the limit CDF

**Remember:** Requiring F<sub>n</sub>(x) → F(x) only at continuity points of F lets shifted point masses converge to a point mass.

*Rules out counterexamples.* Rank \#998. MSC 60B10 (Convergence of probability measures), 60E05. arXiv math.PR. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Real random variables Xₙ converge in distribution to X if their distribution functions satisfy Fₙ(x) → F(x) at every point x where F has no jump.

**Problem.** If Xₙ is uniform on (0, 1/n), then Xₙ converges in distribution to the constant 0.

**How the definition helps.** Convergence fails only at x = 0, where Fₙ(0) = 0 but F(0) = 1 (our own). The definition skips that point because F jumps there (our own). For x &lt; 0 both functions are 0, and for x &gt; 0 both equal 1 once 1/n &lt; x.

**Wikipedia:** [Convergence of random variables](https://en.wikipedia.org/wiki/Convergence_of_random_variables). It says: “The requirement that only the continuity points of F should be considered is essential.”

**Sources:** none listed.

### Event-supremum total variation contracts under measurable maps

**Remember:** Defining TV(P, Q) = sup<sub>A</sub> \|P(A) − Q(A)\| over all events makes preimages a subset, so maps never increase TV.

*True by definition.* Rank \#4835. MSC 60B10 (Convergence of probability measures), 62B10. arXiv math.PR, math.ST. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total variation distance between probability laws P and Q is the supremum of \|P(A) − Q(A)\| over all measurable events A.

**Problem.** A measurable map f sends a law P to the law of f(X) when X has law P. This map cannot increase the total variation distance between two laws.

**How the definition helps.** Each event B after f is the event f⁻¹(B) before f, with the same probabilities under both laws, so after f the supremum runs over fewer events (our own). The density formula, half the integral of \|p − q\|, does not show this directly (our own). It agrees with the event formula by taking A where p exceeds q.

**Wikipedia:** [Total variation distance of probability measures](https://en.wikipedia.org/wiki/Total_variation_distance_of_probability_measures). It says: “This result can be shown by noticing that the supremum in the definition is achieved exactly at the set where one distribution dominates the other.”

**Sources:** none listed.

### The second moment ratio turns vanishing relative variance into existence

**Remember:** Bounding P(X &gt; 0) ≥ (E\[X\])² / E\[X²\] turns pairwise overlap counts into an almost-sure existence proof when Var(X)/E\[X\]² → 0.

*True by definition.* Rank \#6992. MSC 60C05 (Combinatorial probability), 60E15. arXiv math.PR, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a nonnegative random variable X with positive mean, the second moment method evaluates the ratio (E\[X\])² / E\[X²\] = 1 / (1 + Var(X)/E\[X\]²).

**Problem.** Paley–Zygmund / second moment bound: P(X &gt; 0) ≥ (E\[X\])² / E\[X²\], so if Var(X) = o(E\[X\]²) along a sequence of combinatorial counts, then X &gt; 0 holds asymptotically almost surely.

**How the definition helps.** Applying Cauchy–Schwarz to E\[X · 1<sub>X&gt;0</sub>\] yields the lower bound in one line, reducing existence of combinatorial objects to computing pairwise correlations; the hard work is finding a balanced count whose variance does not blow up (our own).

**Wikipedia:** [Second moment method](https://en.wikipedia.org/wiki/Second_moment_method). It says: “In mathematics, the second moment method is a technique used in probability theory and analysis to show that a random variable has positive probability of being positive. More generally, the "moment method" consists of bounding the probability that a random variable fluctuates far from its mean, by using its moments. The method involves comparing the second moment of random variables to the square of the first moment.”

**Sources:**

- N. Alon &amp; J. H. Spencer, The Probabilistic Method (2016)

### Bounded coordinate differences give exponential concentration (McDiarmid)

**Remember:** If changing input i shifts f by at most c<sub>i</sub>, exposing inputs one by one has bounded martingale steps and Gaussian tails.

*True by definition.* Rank \#7746. MSC 60C05 (Combinatorial probability), 60E15. arXiv math.PR, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A function f(x<sub>1</sub>, …, x<sub>n</sub>) has the bounded differences property with constants c<sub>1</sub>, …, c<sub>n</sub> if changing only coordinate x<sub>i</sub> while fixing all other coordinates changes f by at most c<sub>i</sub>.

**Problem.** For independent random variables X<sub>1</sub>, …, X<sub>n</sub>, McDiarmid's inequality states that P(\|f(X) − E\[f(X)\]\| ≥ t) ≤ 2 exp(−2t² / ∑ c<sub>i</sub>²).

**How the definition helps.** Revealing X<sub>1</sub>, …, X<sub>n</sub> sequentially turns f(X) − E\[f(X)\] into a Doob exposure martingale (our own). By the bounded differences condition, the ith martingale increment always lies in an interval of width at most c<sub>i</sub> (our own). Azuma–Hoeffding then yields sub-Gaussian tail decay with no smoothness or linearity assumptions on f (our own).

**Wikipedia:** [McDiarmid's inequality](https://en.wikipedia.org/wiki/McDiarmid%27s_inequality). It says: “McDiarmid's inequality applies to functions that satisfy a bounded differences property, meaning that replacing a single argument to the function while leaving all other arguments unchanged cannot cause too large of a change in the value of the function.”

**Sources:**

- C. McDiarmid, On the method of bounded differences, in Surveys in Combinatorics, LMS Lecture Note Ser. 141 (1989), 148–188

### Pólya urn reinforcement makes color fractions an exchangeable Beta martingale

**Remember:** Adding a copy of each drawn ball makes draw order irrelevant and turns color fraction into a Beta-limit martingale.

*True by definition.* Rank \#6902. MSC 60C05 (Combinatorial probability), 60G09. arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a Pólya urn starting with x white and y black balls, each step draws a ball uniformly at random and returns it along with one additional ball of the same color.

**Problem.** The sequence of drawn colors is exchangeable, the fraction of white balls is a bounded martingale, and it converges almost surely to a random Beta(x, y) limit.

**How the definition helps.** Because every sequence with k whites in n draws multiplies the exact same numerator and denominator factors in a different order, exchangeability and martingale invariance follow by inspection; the hard work is identifying the limiting law by matching its moments to Beta(x, y) (our own).

**Wikipedia:** [Pólya urn model](https://en.wikipedia.org/wiki/P%C3%B3lya_urn_model). It says: “In probability theory and statistics, a Pólya urn model (also known as a Pólya urn scheme or simply as Pólya's urn), named after George Pólya, is a family of urn models that can be used to interpret many commonly used statistical models. In the basic Pólya urn model, the experimenter puts x white and y black balls into an urn. At each step, one ball is drawn uniformly at random from the urn, and its color observed; it is then returned in the urn, and an additional ball of the same color is added to the urn.”

**Sources:**

- R. Durrett, Probability: Theory and Examples (2019)

### Monotone events on product spaces are positively correlated (Harris–FKG)

**Remember:** Events closed under flipping coordinates upward preserve monotonicity after conditioning, giving P(A ∩ B) ≥ P(A)P(B).

*True by definition.* Rank \#9789. MSC 60C05 (Combinatorial probability), 60K35. arXiv math.PR, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a product of ordered spaces (such as {0, 1}<sup>n</sup>), an event A is increasing if turning any coordinate upward from a configuration in A keeps it in A; a function is increasing if it never decreases when coordinates increase.

**Problem.** Under any product probability measure (Harris's inequality) or any lattice measure satisfying the FKG lattice condition (FKG inequality), increasing events A and B satisfy P(A ∩ B) ≥ P(A)P(B).

**How the definition helps.** For a single coordinate, two increasing functions always have nonnegative covariance because (f(x) − f(y))(g(x) − g(y)) ≥ 0 pointwise (our own). On a product space, conditioning on the first coordinate preserves monotonicity of the conditional expectations, so induction on dimension closes the proof in lines (our own).

**Wikipedia:** [FKG inequality](https://en.wikipedia.org/wiki/FKG_inequality). It says: “Informally, it says that in many random systems, increasing events are positively correlated, while an increasing and a decreasing event are negatively correlated.”

**Sources:**

- T. E. Harris, A lower bound for the critical probability in a certain percolation process, Proc. Cambridge Philos. Soc. 56 (1960), 13–20
- C. M. Fortuin, P. W. Kasteleyn, and J. Ginibre, Correlation inequalities on some partially ordered sets, Comm. Math. Phys. 22 (1971), 89–103

### Poisson–Voronoi cells make random spatial tessellations geometrically tractable

**Remember:** Assigning points to their nearest Poisson seed yields convex cells of mean volume 1/λ dual to Delaunay simplices.

*True by definition.* Rank \#3684. MSC 60D05 (Geometric probability and stochastic geometry), 60G55. arXiv math.PR, cs.CG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Voronoi tessellation of a point process Φ assigns to each seed x ∈ Φ its Voronoi cell, the set of points in ℝ<sup>d</sup> at least as close to x as to every other seed of Φ.

**Problem.** For a stationary Poisson point process of intensity λ in ℝ<sup>d</sup>, every Voronoi cell is a.s. a bounded convex polytope, the typical cell has mean volume 1/λ, and in ℝ² the typical cell has mean 6 vertices and edges.

**How the definition helps.** Each cell is an intersection of half-spaces, so convexity is immediate, and Euler's formula combined with degree-3 general-position vertices pins the planar mean face count to 6; the hard work is deriving higher moments of cell geometry via Slivnyak–Mecke integrals (our own).

**Wikipedia:** [Voronoi diagram](https://en.wikipedia.org/wiki/Voronoi_diagram). It says: “In mathematics, a Voronoi diagram is a partition of a plane into regions close to each of a given set of objects. It can be classified also as a tessellation. For each seed there is a corresponding region, called a Voronoi cell comprising all points of the plane closer to that seed than to any other. The Voronoi diagram of a set of points is dual to that set's Delaunay triangulation.”

**Sources:**

- S. N. Chiu, D. Stoyan, W. S. Kendall &amp; J. Mecke, Stochastic Geometry and Its Applications (2013)

### Empty-circumsphere simplices make Poisson–Delaunay triangulations a.s. unique

**Remember:** Requiring empty circumspheres makes Poisson–Delaunay triangulations a.s. unique and maximizes the minimum angle.

*Rules out counterexamples.* Rank \#2874. MSC 60D05 (Geometric probability and stochastic geometry), 52C22. arXiv math.PR, cs.CG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Delaunay triangulation of a point set in ℝ<sup>d</sup> consists of simplices whose vertices belong to the set and whose open circumsphere contains no other point of the set.

**Problem.** For a homogeneous Poisson point process in ℝ<sup>d</sup>, no d + 2 points lie on a common sphere almost surely, so the Delaunay triangulation is a.s. uniquely determined, dual to the Voronoi tessellation, and maximizes the minimum angle in ℝ².

**How the definition helps.** The empty-circumsphere test is purely local on each (d + 1)-tuple, so Poisson void probabilities exp(−λ Vol(B)) immediately compute typical simplex densities; the hard work is evaluating the Blaschke–Petkantschin Jacobian for circumsphere radii (our own).

**Wikipedia:** [Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation). It says: “In computational geometry, a Delaunay triangulation or Delone triangulation of a set of points in the plane subdivides their convex hull into triangles whose circumcircles do not contain any of the points; that is, each circumcircle has its generating points on its circumference, but all other points in the set are outside of it. This maximizes the size of the smallest angle in any of the triangles, and tends to avoid sliver triangles.”

**Sources:**

- R. Schneider &amp; W. Weil, Stochastic and Integral Geometry (2008)

### Rotational symmetry of random needle orientation makes Buffon's probability 2l/(πt)

**Remember:** Uniform position and isotropic angle make expected crossings additive in length, giving p = 2l/(πt) instantly.

*True by definition.* Rank \#5812. MSC 60D05 (Geometric probability and stochastic geometry). arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Buffon's needle model, a needle of length l ≤ t is dropped on parallel lines spaced distance t apart with center distance uniform in \[0, t/2\] and orientation angle uniform in \[0, π), independently.

**Problem.** Buffon's needle theorem: the probability that the needle crosses a line is p = 2l/(πt), and for any rectifiable noodle of length L the expected number of crossings is 2L/(πt).

**How the definition helps.** Linearity of expectation plus rotational symmetry implies the expected crossing count of any curve is proportional to its length, so evaluating a circle of diameter t (always 2 crossings) fixes the constant 2/(πt) immediately; the hard work is justifying polygonal approximation for general curves (our own).

**Wikipedia:** [Buffon's needle problem](https://en.wikipedia.org/wiki/Buffon%27s_needle_problem). It says: “Buffon's needle was one of the earliest problems in geometric probability to be solved; it can be solved using integral geometry. The solution for the sought probability p, in the case where the needle length l is not greater than the width t of the strips, is p=2π⋅lt. The seemingly unusual appearance of π in this expression occurs because the underlying probability distribution function for the needle orientation is rotationally symmetric.”

**Sources:**

- D. A. Klain &amp; G.-C. Rota, Introduction to Geometric Probability (1997)

### Characteristic functions always exist and turn independent sums into products

**Remember:** Because \|exp(itX)\| = 1, φ(t) = E\[exp(itX)\] exists for every law and multiplies for independent sums.

*True by definition.* Rank \#87. MSC 60E10 (Characteristic functions; other transforms). arXiv math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The characteristic function of a real random variable X is φ(t) = E\[exp(itX)\] for real t, where i² = −1. Because \|exp(itX)\| = 1, this expectation always exists, and exp(it(x + y)) = exp(itx)exp(ity) turns addition into multiplication.

**Problem.** If X and Y are independent, the characteristic function of X + Y is the product of their characteristic functions.

**How the definition helps.** For independent X and Y, the expectation of exp(itX)exp(itY) is the product of the two expectations (our own explanation). No density is needed for either variable (our own comparison).

**Wikipedia:** [Characteristic function (probability theory)](https://en.wikipedia.org/wiki/Characteristic_function_%28probability_theory%29). It says: “Characteristic functions are particularly useful for dealing with linear functions of independent random variables.”

**Sources:** none listed.

### Linear-combination normality makes uncorrelated normals independent

**Remember:** Defining (X, Y) jointly normal when every aX + bY is normal factors their characteristic function at Cov = 0.

*Rules out counterexamples.* Rank \#4163. MSC 60E05 (Probability distributions: general theory), 62H05. arXiv math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Real random variables X and Y are jointly normal if every linear combination aX + bY is normal, counting constants as normal of variance zero (our own).

**Problem.** If X and Y are jointly normal and uncorrelated, then they are independent.

**How the definition helps.** A jointly normal law is fixed by its means and covariances, so zero covariance gives the law of independent normal coordinates (our own). The condition excludes Y = WX, with X standard normal and W an independent fair sign: both are normal and uncorrelated but dependent (our own example). Their sum X + Y is zero with probability ½, so it is not normal (our own example).

**Wikipedia:** [Misconceptions about the normal distribution](https://en.wikipedia.org/wiki/Misconceptions_about_the_normal_distribution). It says: “In that case, if X and Y are uncorrelated then they are independent.”

**Sources:** none listed.

### Generalized inverse quantiles make inverse-transform sampling universal

**Remember:** Setting Q(p) = inf{x : F(x) ≥ p} satisfies Q(p) ≤ x iff p ≤ F(x), so Q(U) has law F even with jumps or flats.

*True by definition.* Rank \#2549. MSC 60E05 (Probability distributions: general theory), 65C10, 62Q05. arXiv math.PR, stat.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The quantile function of a distribution function F is Q(p) = inf{x : F(x) ≥ p} for p in (0, 1). So Q(p) is the smallest x at which F reaches p.

**Problem.** If U is uniform on (0, 1), then Q(U) has distribution function F. This holds for every F, including those with jumps and flat parts.

**How the definition helps.** Because F is increasing and right continuous, Q(p) ≤ x holds exactly when p ≤ F(x). So P(Q(U) ≤ x) = P(U ≤ F(x)), which is F(x) because U is uniform (our own). Jumps and flat parts of F do not matter, since this equivalence uses only monotonicity and right continuity (our own).

**Wikipedia:** [Quantile function](https://en.wikipedia.org/wiki/Quantile_function). It says: “the quantile function returns the minimum value of x from amongst all those values whose c.d.f value exceeds p”

**Sources:** none listed.

### Pushforward convolution gives the law of independent sums

**Remember:** Defining μ ∗ ν as the pushforward of μ ⊗ ν under (x, y) ↦ x + y makes it the law of independent X + Y at once.

*True by definition.* Rank \#1360. MSC 60E05 (Probability distributions: general theory). arXiv math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The convolution of laws μ and ν is the image of the product measure μ ⊗ ν under addition. It gives a set A the μ ⊗ ν measure of the pairs (x, y) with x + y in A.

**Problem.** If X and Y are independent real random variables with laws μ and ν, the law of X + Y is their convolution. Neither law needs to be discrete or have a density.

**How the definition helps.** Independence makes μ ⊗ ν the joint law of (X, Y), so its image under addition is exactly the law of X + Y (our own explanation). No sum or density formula is needed (our own comparison). For densities, Fubini’s theorem recovers the usual integral formula (our own explanation).

**Wikipedia:** [Convolution](https://en.wikipedia.org/wiki/Convolution), [Convolution of probability distributions](https://en.wikipedia.org/wiki/Convolution_of_probability_distributions). It says: “This agrees with the convolution defined above when μ and ν are regarded as distributions”

**Sources:** none listed.

### Moment generating functions pack all moments into derivatives at zero

**Remember:** Setting M(t) = E\[exp(tX)\] expands as ∑ E\[X<sup>n</sup>\]t<sup>n</sup>/n!, so the nth derivative at zero reads off E\[X<sup>n</sup>\].

*True by definition.* Rank \#5428. MSC 60E10 (Characteristic functions; other transforms), 60E05. arXiv math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The moment generating function of X is M(t) = E\[exp(tX)\], defined for each real t where this average is finite.

**Problem.** If M is finite on an open interval around zero, its nth derivative at zero equals E\[Xⁿ\] for every positive integer n.

**How the definition helps.** Expanding the exponential gives M(t) = ∑ₙ E\[Xⁿ\]tⁿ/n! for small \|t\|, so E\[Xⁿ\]/n! is the nth coefficient (our own). The nth derivative of a power series at zero is n! times its nth coefficient (our own). Finiteness of M on both sides of zero justifies averaging the series term by term (our own).

**Paper or page:** [Moment in terms of Moment Generating Function](https://proofwiki.org/wiki/Moment_in_terms_of_Moment_Generating_Function). It says: “E\[Xⁿ\] = Mₓ⁽ⁿ⁾(0)”

**Sources:** none listed.

### The event limsup gives the first Borel–Cantelli lemma immediately

**Remember:** Writing {A<sub>n</sub> i.o.} as ⋂<sub>N</sub> ⋃<sub>n≥N</sub> A<sub>n</sub> bounds its probability by every tail sum ∑<sub>n≥N</sub> P(A<sub>n</sub>) → 0.

*Makes the theorem clean to state or prove.* Rank \#964. MSC 60F15 (Strong limit theorems). arXiv math.PR. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The limit superior of a sequence of events is the set of outcomes in infinitely many of them. It is the intersection over n of the unions of the events from n onward.

**Problem.** If the sum of the event probabilities is finite, their limit superior has probability zero.

**How the definition helps.** The limit superior lies in each tail union, whose probability is at most the tail sum by the union bound (our own). A convergent series has tail sums that tend to zero (our own).

**Paper or page:** [Borel-Cantelli Lemma](https://proofwiki.org/wiki/Borel-Cantelli_Lemma). It says: “where limsup denotes limit superior of sets.”

**Sources:** none listed.

### Tail events are independent of themselves (Kolmogorov 0–1 law)

**Remember:** A tail event lies in σ(X<sub>n</sub>, X<sub>n+1</sub>, …) for every n, so it is independent of all finite prefixes and thus of itself.

*Makes the theorem clean to state or prove.* Rank \#1724. MSC 60F20 (Zero-one laws), 60A05. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a sequence X₁, X₂, …, an event A is a tail event if it lies in σ(Xₙ, Xₙ₊₁, …) for every n ≥ 1. So A is decided by the terms after any finite beginning.

**Problem.** For a sequence of independent random variables, every tail event has probability zero or one.

**How the definition helps.** Under independence, a tail event A is independent of each finite block X₁, …, Xₙ (our own). The monotone class theorem extends this to every event decided by the whole sequence (our own). A is one such event, so P(A) = P(A)², which forces 0 or 1 (our own).

**Wikipedia:** [Kolmogorov's zero–one law](https://en.wikipedia.org/wiki/Kolmogorov%27s_zero%E2%80%93one_law). It says: “Tail events are precisely those events whose occurrence can still be determined”

**Sources:** none listed.

### Complement liminf turns infinite independent sums into second Borel–Cantelli

**Remember:** Writing {A<sub>n</sub> i.o.}ᶜ as a union of tail intersections lets independence multiply failure probabilities to zero.

*Makes the theorem clean to state or prove.* Rank \#2480. MSC 60F15 (Strong limit theorems). arXiv math.PR. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The limit inferior of a sequence of events is the set of outcomes that lie in every event from some index on. It is the union over n of the intersections of the events from n onward.

**Problem.** For independent events whose probabilities have infinite sum, the limit inferior of their complements has probability zero. Thus infinitely many events occur with probability one.

**How the definition helps.** The limit inferior of the complements is a countable union of tails of failures, so it suffices that each tail has probability zero (our own). By independence, a block of failures from n to m has probability ∏(1 − pₖ) ≤ exp(−∑pₖ), where pₖ is the probability of event k (our own). The bound tends to zero as m grows, because the probabilities have infinite sum (our own).

**Paper or page:** [Second Borel-Cantelli Lemma](https://proofwiki.org/wiki/Second_Borel-Cantelli_Lemma). It says: “Then the probability that infinitely many of them occur is 1.”

**Sources:** none listed.

### Weighted partial sums give the finite-variance strong law

**Remember:** Dividing centered steps by their index k makes the L² series converge a.s., giving the strong law via Kronecker's lemma.

*True by definition.* Rank \#1387. MSC 60F15 (Strong limit theorems), 60G42. arXiv math.PR. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The weighted partial sum through n is ∑ₖ₌₁ⁿ (Xₖ − μ)/k, the first n observations minus their common mean μ, each divided by its index.

**Problem.** Sample means of independent variables with the same law and finite variance converge to their common mean with probability one.

**How the definition helps.** Dividing step k by k divides its variance by k², so the weighted sums form a martingale with bounded second moments, which converges almost surely (our own). Kronecker’s lemma turns convergence of this weighted series into convergence of the centered sample means to zero (our own).

**Wikipedia:** [Law of large numbers](https://en.wikipedia.org/wiki/Law_of_large_numbers). It says: “the sample average converges almost surely to the expected value”

**Sources:**

- [David Williams, Probability with Martingales, Sections 12.7–12.8](https://assets.cambridge.org/97805214/06055/frontmatter/9780521406055_frontmatter.pdf)

### Mean-square convergence gives the finite-variance weak law

**Remember:** Defining L² convergence by E\[(X<sub>n</sub> − μ)²\] → 0 reduces the finite-variance weak law to variance scaling σ²/n → 0.

*True by definition.* Rank \#3117. MSC 60F25 (L<sup>p-limit</sup> theorems), 60F05. arXiv math.PR. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence converges in mean square to a number when its expected squared distance from that number tends to zero.

**Problem.** Sample means of independent variables with the same law and finite variance converge in mean square to their common mean. They also converge in probability.

**How the definition helps.** Independence makes the expected squared error of the sample mean equal to the variance divided by the sample size, which tends to zero (our own). Markov’s inequality for the squared error then gives convergence in probability (our own).

**Wikipedia:** [Convergence of random variables](https://en.wikipedia.org/wiki/Convergence_of_random_variables). It says: “converges in mean square (or in quadratic mean) to X.”

**Sources:** none listed.

### A constant limit makes convergence in law convergence in probability

**Remember:** Testing E\[f(X<sub>n</sub>)\] → f(c) on a continuous bump peaked at c forces probability outside any ball around c to vanish.

*Rules out counterexamples.* Rank \#6853. MSC 60F05 (Central limit and other weak theorems), 60B10. arXiv math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Random variables Xₙ converge in law to a constant c when E\[f(Xₙ)\] tends to f(c) for every bounded continuous function f.

**Problem.** If random variables converge in law to a constant c, the chance of an error larger than any fixed positive distance tends to zero.

**How the definition helps.** Take f(x) = min(1, \|x − c\|/ε), which is continuous, zero at c and one at distance ε or more (our own). Then P(\|Xₙ − c\| ≥ ε) ≤ E\[f(Xₙ)\], which tends to f(c) = 0 (our own). For a random limit this fails: a fair random sign and its negative have the same law but always differ (our own).

**Wikipedia:** [Convergence of random variables](https://en.wikipedia.org/wiki/Convergence_of_random_variables). It says: “when the limiting random variable X is a constant.”

**Sources:** none listed.

### Stopping times cannot peek ahead, so fair games stay fair

**Remember:** Requiring {τ ≤ n} ∈ 𝓕<sub>n</sub> decides whether to stop from past data alone, so stopping preserves martingale expectations.

*Rules out counterexamples.* Rank \#260. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 60G42. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stopping time τ is a random time such that, for every n, the event {τ ≤ n} is decided by the information 𝓕ₙ known at time n. So the decision to stop at time n uses no knowledge of the future.

**Problem.** Let X be a martingale, a process whose expected next value given the past equals its present value. If τ is a bounded stopping time, then E(X\_τ) = E(X₀), so no such stopping rule beats a fair game.

**How the definition helps.** The event {τ ≥ k} is known before step k, so each included martingale increment has mean zero (our own). Since τ is bounded, adding finitely many such terms gives E\[X\_τ\] = E\[X₀\]. Peeking at one fair ±1 step and stopping at zero only if it is −1 gives mean ½, but that rule sees the future (our own).

**Wikipedia:** [Stopping time](https://en.wikipedia.org/wiki/Stopping_time), [Optional stopping theorem](https://en.wikipedia.org/wiki/Optional_stopping_theorem), [Martingale (betting system)](https://en.wikipedia.org/wiki/Martingale_%28betting_system%29). It says: “Playing until they obtain the maximum amount ahead they will ever be is not a stopping rule and does not provide a stopping time, as it requires information about the future as well as the present and past.”

**Sources:** none listed.

### Counting upcrossings makes L¹-bounded submartingales converge almost surely

**Remember:** Bounding expected upcrossings of every rational strip \[a, b\] rules out oscillation, proving Doob's convergence theorem.

*True by definition.* Rank \#1564. MSC 60G42 (Martingales with discrete parameter). arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The upcrossing number U<sub>n</sub>\[a, b\] of a sequence (X<sub>k</sub>) across \[a, b\] counts how many disjoint times the sequence moves from ≤ a to ≥ b by step n.

**Problem.** Doob's martingale convergence theorem: every submartingale with sup<sub>n</sub> E\[X<sub>n</sub><sup>+</sup>\] &lt; ∞ converges almost surely to an integrable limit X<sub>∞</sub>.

**How the definition helps.** A predictable buy-low-sell-high strategy on \[a, b\] yields Doob's upcrossing bound E\[U<sub>n</sub>\[a, b\]\] ≤ (E\[(X<sub>n</sub> − a)<sup>+</sup>\] − E\[(X<sub>0</sub> − a)<sup>+</sup>\]) / (b − a), forcing finite upcrossings across all rational pairs simultaneously; the hard work is only checking the elementary telescoping inequality (our own).

**Wikipedia:** [Doob's martingale convergence theorems](https://en.wikipedia.org/wiki/Doob%27s_martingale_convergence_theorems). It says: “Informally, the martingale convergence theorem typically refers to the result that any supermartingale satisfying a certain boundedness condition must converge. One may think of supermartingales as the random variable analogues of non-increasing sequences; from this perspective, the martingale convergence theorem is a random variable analogue of the monotone convergence theorem, which states that any bounded monotone sequence converges.”

**Sources:**

- D. Williams, Probability with Martingales (1991)

### Bounded martingale differences give sub-Gaussian concentration without independence

**Remember:** Bounding martingale steps \|X<sub>k</sub> − X<sub>k−1</sub>\| ≤ c<sub>k</sub> lets Hoeffding's lemma iterate conditionally to exp(−ε²/(2∑c<sub>k</sub>²)) tails.

*Rules out counterexamples.* Rank \#3111. MSC 60G42 (Martingales with discrete parameter), 60E15. arXiv math.PR, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A martingale (X<sub>k</sub>) has bounded differences if there exist deterministic constants c<sub>k</sub> such that \|X<sub>k</sub> − X<sub>k−1</sub>\| ≤ c<sub>k</sub> almost surely for every step k.

**Problem.** Azuma–Hoeffding inequality: for any martingale with \|X<sub>k</sub> − X<sub>k−1</sub>\| ≤ c<sub>k</sub> a.s., P(\|X<sub>N</sub> − X<sub>0</sub>\| ≥ ε) ≤ 2 exp(−ε² / (2 ∑<sub>k=1</sub><sup>N</sup> c<sub>k</sub>²)) for all ε &gt; 0.

**How the definition helps.** Because the step bound c<sub>k</sub> is deterministic, conditional MGF bounds E\[exp(λ ΔX<sub>k</sub>) \| F<sub>k−1</sub>\] ≤ exp(λ² c<sub>k</sub>²/2) pull out of the expectation iteratively just as if steps were independent; the hard work is optimizing λ in Markov's inequality (our own).

**Wikipedia:** [Azuma's inequality](https://en.wikipedia.org/wiki/Azuma%27s_inequality). It says: “In probability theory, Azuma's inequality or the Azuma–Hoeffding inequality (named after Kazuoki Azuma and Wassily Hoeffding) gives a concentration result for the values of martingales that have bounded differences.”

**Sources:**

- S. Boucheron, G. Lugosi &amp; P. Massart, Concentration Inequalities (2013)

### A predictable drift makes the Doob decomposition unique

**Remember:** Making each drift step A<sub>n</sub> measurable in 𝓕<sub>n−1</sub> forces A<sub>n</sub> − A<sub>n−1</sub> = E\[X<sub>n</sub> − X<sub>n−1</sub> \| 𝓕<sub>n−1</sub>\], fixing A uniquely.

*Makes the theorem clean to state or prove.* Rank \#4811. MSC 60G42 (Martingales with discrete parameter), 60G07. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In discrete time, a process A is predictable if each Aₙ is known one step early, that is, measurable with respect to 𝓕ₙ₋₁ for every n ≥ 1.

**Problem.** Every adapted integrable discrete-time process X has a decomposition X = M + A, unique up to almost sure equality. Here M is a martingale and A is predictable with A₀ = 0.

**How the definition helps.** Since M must have conditional mean increment zero, predictability forces Aₙ − Aₙ₋₁ = E\[Xₙ − Xₙ₋₁ given 𝓕ₙ₋₁\] (our own). Summing these from A₀ = 0 constructs A, and M = X − A is then a martingale. Conditional expectations are unique almost surely, so both parts are unique in that sense.

**Wikipedia:** [Doob decomposition theorem](https://en.wikipedia.org/wiki/Doob_decomposition_theorem). It says: “the Doob decomposition theorem gives a unique decomposition of every adapted and integrable stochastic process as the sum of a martingale and a predictable process (or "drift") starting at zero.”

**Sources:** none listed.

### Path reflection after hitting level a doubles the terminal tail for the maximum

**Remember:** Reflecting a symmetric path after first hitting level a pairs tails to give P(sup<sub>s≤t</sub> B<sub>s</sub> ≥ a) = 2 P(B<sub>t</sub> ≥ a).

*True by definition.* Rank \#5015. MSC 60G50 (Sums of independent random variables; random walks), 60J65. arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a symmetric random walk or Brownian motion B and level a &gt; 0, the reflected path flips all increments after the first hitting time τ<sub>a</sub> = inf{s ≥ 0 : B<sub>s</sub> = a} across level a.

**Problem.** Reflection principle: for standard Brownian motion, P(sup<sub>0 ≤ s ≤ t</sub> B<sub>s</sub> ≥ a) = 2 P(B<sub>t</sub> ≥ a) = P(\|B<sub>t</sub>\| ≥ a) for every a &gt; 0 and t &gt; 0.

**How the definition helps.** By symmetry and the strong Markov property at τ<sub>a</sub>, the reflected path has the exact same law as B and bijectively maps paths exceeding a that finish below a onto paths finishing above a; the hard work is verifying strong Markov invariance at τ<sub>a</sub> (our own).

**Wikipedia:** [Reflection principle (Wiener process)](https://en.wikipedia.org/wiki/Reflection_principle_%28Wiener_process%29). It says: “In the theory of probability for stochastic processes, the reflection principle for a Wiener process states that if the path of a Wiener process f(t) reaches a value f(s) = a at time t = s, then the subsequent path after time s has the same distribution as the reflection of the subsequent path about the value a. The result relates the distribution of the supremum of Brownian motion up to time t to the distribution of the process at time t.”

**Sources:**

- P. Mörters &amp; Y. Peres, Brownian Motion (2010)

### Stopping times decouple step indicators from increments (Wald's equation)

**Remember:** Because {T ≥ k} is decided before step k, indicators decouple from independent steps to give E\[S<sub>T</sub>\] = E\[T\]E\[X₁\].

*Rules out counterexamples.* Rank \#5497. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 60G50. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stopping time is a random time T in {0, 1, 2, …} such that the first n steps decide whether T ≤ n. So whether step k is included, the event T ≥ k, is known before step k is seen.

**Problem.** Let T be a stopping time for independent steps with the same law and finite absolute mean. If T has finite mean, the expected sum of the first T steps equals the step mean times the mean of T.

**How the definition helps.** Step k is counted on the event T ≥ k, which depends only on earlier steps and so is independent of step k (our own). Summing E\[X\]P(T ≥ k) over k gives the step mean times E\[T\], and finite E\|X\| and E\[T\] justify the exchange of sum and expectation (our own). Counting one fair toss only when it lands tails gives zero heads, though the mean number of counted tosses is positive (our own).

**Wikipedia:** [Wald's equation](https://en.wikipedia.org/wiki/Wald%27s_equation). It says: “is a stopping time for a sequence of independent random variables”

**Sources:** none listed.

### Predictable stakes preserve martingales under discrete stochastic integrals

**Remember:** Fixing each bet H<sub>k</sub> at time k − 1 lets it pull out of conditional expectation, keeping accumulated gains a martingale.

*Rules out counterexamples.* Rank \#3866. MSC 60G42 (Martingales with discrete parameter). arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stake for step k is predictable if the information at time k − 1 fixes it, before the step’s outcome. The gain on step k is the stake times the martingale’s increment, which has conditional mean zero given the past.

**Problem.** The running gains from bounded predictable stakes on a martingale form a martingale.

**How the definition helps.** A bounded predictable stake comes out of the conditional mean, leaving the stake times zero (our own). If the stake could depend on the next fair coin toss, betting only on wins would give a positive mean gain (our own).

**Paper or page:** [Introduction to Martingales](https://arxiv.org/abs/2407.11914v1). It says: “and X is a martingale, then so is C · X”

**Sources:** none listed.

### First-crossing times prove Kolmogorov's maximal inequality

**Remember:** Splitting {max \|S<sub>k</sub>\| ≥ t} at the first crossing makes later steps orthogonal, giving Chebyshev for the maximum.

*True by definition.* Rank \#5521. MSC 60G50 (Sums of independent random variables; random walks), 60E15. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The first crossing time is the first step at which the absolute partial sum reaches the threshold t, or infinity if this never happens. The event that some partial sum reaches t splits into the disjoint events that the first crossing is at step k (our own).

**Problem.** Consider finitely many independent steps with mean zero and finite variance. The chance that any partial sum has absolute value at least t &gt; 0 is at most the sum of the variances divided by t².

**How the definition helps.** Whether the first crossing is at step k depends only on the first k steps, and the later steps are independent of those (our own). The later steps have mean zero, so the cross term in the final square has mean zero on that event (our own). Hence the final square averages at least t² there (our own). Summing over k bounds t² times the crossing chance by the expected final square, the sum of the variances (our own).

**Wikipedia:** [Kolmogorov's inequality](https://en.wikipedia.org/wiki/Kolmogorov%27s_inequality). It says: “gives a bound on the probability that the partial sums of a finite collection of independent random variables exceed some specified bound.”

**Sources:** none listed.

### Subtracting t W(1) builds a Brownian bridge independent of its endpoint

**Remember:** Setting B(t) = W(t) − t W(1) pins B(0) = B(1) = 0 and makes B independent of W(1) by Gaussian orthogonality.

*True by definition.* Rank \#1798. MSC 60G15 (Gaussian processes), 60F17. arXiv math.PR, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The standard Brownian bridge on \[0, 1\] is the centered continuous Gaussian process B(t) = W(t) − t W(1) built from a standard Brownian motion W, having covariance min(s, t) − st.

**Problem.** B is independent of the endpoint W(1), realizes Brownian motion conditioned on W(1) = 0, and is the universal functional limit of the centered empirical process √n(F<sub>n</sub> − F) for uniform samples.

**How the definition helps.** A one-line covariance check gives Cov(B(t), W(1)) = t − t·1 = 0, and joint Gaussianity converts zero covariance immediately into full independence; the hard work is linking this orthogonal projection to regular conditional laws on path space (our own).

**Wikipedia:** [Brownian bridge](https://en.wikipedia.org/wiki/Brownian_bridge). It says: “The standard Brownian bridge B(t), 0≤t≤1, has continuous paths that start and end at zero, mean zero, and covariance Cov(B(s),B(t))=min(s,t)−st. If W is a standard Brownian motion (a Wiener process), then B(t)=W(t)−tW(1) is a standard Brownian bridge, independent of W(1).”

**Sources:**

- P. Billingsley, Convergence of Probability Measures (1999)

### Subtracting the mean rate turns a Poisson process into a martingale

**Remember:** Compensating a rate-λ Poisson process to N<sub>t</sub> − λt gives zero-mean independent increments, making it a martingale immediately.

*True by definition.* Rank \#738. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)), 60G42. arXiv math.PR. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A rate-λ Poisson process N starts at zero and has independent Poisson counts on disjoint intervals, each with mean λ times the length. The compensated count Nₜ − λt subtracts that mean, so each future increment is independent of the past and has mean zero (our own).

**Problem.** The compensated count Nₜ − λt is a martingale: given the observations so far, its expected later value equals its current value.

**How the definition helps.** The future increment is independent of the past and has mean zero, so the conditional mean of the later value is the current value (our own).

**Wikipedia:** [Martingale (probability theory)](https://en.wikipedia.org/wiki/Martingale_%28probability_theory%29). It says: “the compensated Poisson process {Nₜ − λt : t ≥ 0} is a continuous-time martingale”

**Sources:** none listed.

### Diagonal coordinates factor planar random-walk returns into 1D squares

**Remember:** Rotating ℤ² to (x + y, x − y) splits a planar simple random walk into two independent 1D walks, proving recurrence.

*True by definition.* Rank \#358. MSC 60G50 (Sums of independent random variables; random walks), 60J10. arXiv math.PR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a simple random walk on the square grid, each step goes to one of the four neighbors with equal chance, independently of earlier steps. The diagonal coordinates of a grid point (x, y) are x + y and x − y.

**Problem.** After 2n steps the grid walk’s return probability equals the square of the fair line walk’s return probability. The grid walk therefore returns to its start with probability one.

**How the definition helps.** Each grid step changes the two diagonal coordinates by independent fair signs ±1, so they are independent fair line walks (our own). The grid walk is at its start exactly when both line walks are, which gives the square (our own). The line return probability after 2n steps is about 1/√(πn) by Stirling’s formula, so the squares have infinite sum (our own). An infinite expected number of returns gives recurrence (our own).

**Wikipedia:** [Random walk](https://en.wikipedia.org/wiki/Random_walk). It says: “where each variable is either 1 or −1, with a 50% probability for either value”

**Sources:**

- [Peter G. Doyle and J. Laurie Snell, Random Walks and Electric Networks, Section 2.3.6](https://math.dartmouth.edu/~doyle/docs/walkspdf/walks.pdf)

### Equivalent martingale measures turn no-arbitrage pricing into expectations

**Remember:** Switching to an equivalent measure Q making discounted prices martingales sets every derivative price to E<sub>Q</sub>\[e<sup>−rT</sup> H\].

*True by definition.* Rank \#2767. MSC 60H30 (Applications of stochastic analysis (to PDEs, etc.)), 91G20, 60G44. arXiv math.PR, q-fin.MF. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A risk-neutral (equivalent martingale) measure Q is a probability measure equivalent to the physical measure P under which every discounted traded asset price is a local martingale.

**Problem.** Fundamental theorem of asset pricing: a market is arbitrage-free (NFLVR) if and only if an equivalent martingale measure Q exists, and when Q is unique (complete market) every contingent claim H has unique arbitrage-free price E<sub>Q</sub>\[e<sup>−rT</sup> H\].

**How the definition helps.** Under Q, the value of any self-financing hedging portfolio is a martingale, so its initial cost must equal the Q-expectation of its terminal payoff H in one line; the hard work is proving the existence of Q from no-arbitrage via Hahn–Banach separation (Delbaen–Schachermayer) (our own).

**Wikipedia:** [Risk-neutral measure](https://en.wikipedia.org/wiki/Risk-neutral_measure). It says: “In mathematical finance, a risk-neutral measure (also called an equilibrium measure, or equivalent martingale measure) is a probability measure such that each share price is exactly equal to the discounted expectation of the share price under this measure. This is heavily used in the pricing of financial derivatives due to the fundamental theorem of asset pricing, which implies that in a complete market, a derivative's price is the discounted expected value of the future payoff under the unique risk-neutral measure.”

**Sources:**

- S. E. Shreve, Stochastic Calculus for Finance II (2004)

### Irreducibility and positive recurrence give one stationary distribution

**Remember:** Mutual reachability fuses all states into one class, and finite mean return time E<sub>i</sub>\[T<sub>i</sub>\] normalizes one invariant law.

*Rules out counterexamples.* Rank \#652. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An irreducible chain can reach every state from every other state in finitely many steps. A state i is positive recurrent if the chain started at i has finite mean return time Eᵢ\[Tᵢ\]. The chain is positive recurrent if every state is.

**Problem.** An irreducible chain on a countable state space has a stationary distribution if and only if it is positive recurrent. The distribution is then unique and equals πᵢ = 1/Eᵢ\[Tᵢ\].

**How the definition helps.** A finite mean return time lets one divide expected visit counts in a return cycle by it, giving a stationary law with πᵢ = 1/Eᵢ\[Tᵢ\] (our own). Conversely, Kac’s formula πᵢEᵢ\[Tᵢ\] = 1 holds in any stationary irreducible chain, which forces finite means and uniqueness (our own). Simple symmetric random walk on the integers returns almost surely but has infinite mean return time, so it has no stationary law (our own).

**Wikipedia:** [Markov chain](https://en.wikipedia.org/wiki/Markov_chain). It says: “If a finite Markov chain is irreducible, then all states are positive recurrent, and it has a unique stationary distribution given by πᵢ = 1/E\[Tᵢ\].”

**Sources:** none listed.

### Metropolis–Hastings acceptance enforces detailed balance without Z

**Remember:** Accepting proposals y with min(1, π(y)q(y, x)/(π(x)q(x, y))) cancels Z and satisfies detailed balance by algebra.

*True by definition.* Rank \#1898. MSC 60J22 (Computational methods in Markov chains), 65C05, 80M31. arXiv stat.CO, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a target density π known only up to a normalizing constant Z and a proposal kernel q(x, y), the Metropolis–Hastings kernel proposes y \~ q(x, ·) and accepts it with probability α(x, y) = min(1, π(y)q(y, x)/(π(x)q(x, y))).

**Problem.** The resulting Markov chain is reversible with respect to π and therefore has π as a stationary distribution without ever computing the normalizing constant Z.

**How the definition helps.** Multiplying by π(x)q(x, y) turns the acceptance flow into min(π(x)q(x, y), π(y)q(y, x)), which is manifestly symmetric in x and y, and Z cancels in the ratio π(y)/π(x) (our own). Rapid mixing still depends on designing proposals q that match the geometry of π (our own).

**Wikipedia:** [Metropolis–Hastings algorithm](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm). It says: “New samples are added to the sequence in two steps: first a new sample is proposed based on the previous sample, then the proposed sample is either added to the sequence or rejected depending on the value of the probability distribution at that point.”

**Sources:**

- W. K. Hastings, Monte Carlo sampling methods using Markov chains and their applications, Biometrika 57 (1970)

### The reflection principle equates Brownian maximum tails to twice endpoint tails

**Remember:** Reflecting Brownian motion after hitting a pairs paths above and below a, so P(M<sub>t</sub> ≥ a) = 2 P(B<sub>t</sub> ≥ a).

*True by definition.* Rank \#2161. MSC 60J65 (Brownian motion), 60G40. arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a &gt; 0 and first hitting time τ<sub>a</sub> = inf{s ≥ 0 : B<sub>s</sub> = a}, the reflected path is B̃<sub>t</sub> = B<sub>t</sub> for t ≤ τ<sub>a</sub> and B̃<sub>t</sub> = 2a − B<sub>t</sub> for t &gt; τ<sub>a</sub>.

**Problem.** For standard Brownian motion and every a &gt; 0, the running maximum M<sub>t</sub> = sup<sub>0≤s≤t</sub> B<sub>s</sub> satisfies P(M<sub>t</sub> ≥ a) = 2 P(B<sub>t</sub> ≥ a) = P(\|B<sub>t</sub>\| ≥ a), giving the exact law of M<sub>t</sub> and τ<sub>a</sub>.

**How the definition helps.** By the strong Markov property at τ<sub>a</sub> and sign symmetry of Brownian increments, B̃ has the same law as B, so paths hitting a and ending below a have the exact same probability as paths ending above a (our own). Extending the reflection trick to two-sided barriers requires alternating image series (our own).

**Wikipedia:** [Reflection principle (Wiener process)](https://en.wikipedia.org/wiki/Reflection_principle_%28Wiener_process%29). It says: “the reflection principle for a Wiener process states that if the path of a Wiener process f(t) reaches a value f(s) = a at time t = s, then the subsequent path after time s has the same distribution as the reflection of the subsequent path about the value a.”

**Sources:**

- P. Mörters and Y. Peres, Brownian Motion (2010)

### Gibbs sampling updates full conditionals to preserve the joint law

**Remember:** Resampling x<sub>i</sub> from π(x<sub>i</sub> \| x<sub>−i</sub>) leaves the marginal π(x<sub>−i</sub>) fixed, preserving the joint law.

*True by definition.* Rank \#2332. MSC 60J22 (Computational methods in Markov chains), 65C05. arXiv stat.CO, math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Gibbs sampler updates a multivariate state x = (x<sub>1</sub>, …, x<sub>d</sub>) by replacing one coordinate x<sub>i</sub> with a draw from its exact full conditional distribution π(x<sub>i</sub> \| x<sub>−i</sub>), while holding all other coordinates x<sub>−i</sub> fixed.

**Problem.** Every single-coordinate Gibbs update leaves the target joint distribution π invariant with acceptance probability one, enabling sampling in high dimensions whenever conditionals are tractable.

**How the definition helps.** Since x<sub>−i</sub> is untouched and x<sub>i</sub> is redrawn from π(· \| x<sub>−i</sub>), the updated joint law is π(x<sub>−i</sub>) π(x<sub>i</sub> \| x<sub>−i</sub>) = π(x) identically, and it is Metropolis–Hastings with acceptance ratio 1 (our own). Mixing can still stall when coordinates are strongly correlated (our own).

**Wikipedia:** [Gibbs sampling](https://en.wikipedia.org/wiki/Gibbs_sampling). It says: “Gibbs sampling or a Gibbs sampler, also known in statistical mechanics as the heat bath algorithm, is a Markov chain Monte Carlo (MCMC) algorithm for sampling from a specified multivariate probability distribution when direct sampling from the joint distribution is difficult, but sampling from the conditional distribution is more practical.”

**Sources:**

- S. Geman and D. Geman, Stochastic relaxation, Gibbs distributions, and the Bayesian restoration of images, IEEE TPAMI 6 (1984)

### Symmetric conditional independence makes the Markov property time-reversible

**Remember:** Defining Markov by past and future conditionally independent given the present is symmetric, so time reversal keeps it.

*True by definition.* Rank \#365. MSC 60J25 (Continuous-time Markov processes on general state spaces), 60J10. arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A process is Markov if, given its present value, its past and its future are conditionally independent. This condition is symmetric in past and future. The usual one-sided form says instead that the law of the future given the past depends only on the present.

**Problem.** Let X be a Markov process for its natural information, the values seen so far, and fix T &gt; 0. Then X(T − t) for 0 ≤ t ≤ T is Markov, though its transition probabilities need not be constant over time.

**How the definition helps.** Reversing time swaps past and future, and the symmetric condition does not change (our own explanation). The work is the equivalence with the one-sided definition, shown by averaging the product of a past-event indicator and a future-event indicator (our own explanation). A proof with transition probabilities would instead need a rule for conditioning backward in time (our own comparison).

**Wikipedia:** [Markov property](https://en.wikipedia.org/wiki/Markov_property). It says: “from a time T&gt;0 has again the Markov property.”

**Sources:** none listed.

### Geometric Brownian motion linearizes multiplicative noise via logarithms

**Remember:** Defining S<sub>t</sub> = S<sub>0</sub> exp((μ − ½σ²)t + σ W<sub>t</sub>) keeps prices positive and linearizes dS/S via log S<sub>t</sub>.

*True by definition.* Rank \#2350. MSC 60J70 (Applications of Brownian motions and diffusion theory (population genetics, absorption problems, etc.)), 60J60, 91G30. arXiv math.PR, q-fin.PR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Geometric Brownian motion is the strictly positive diffusion S<sub>t</sub> = S<sub>0</sub> exp((μ − σ²/2)t + σ W<sub>t</sub>) whose logarithm log S<sub>t</sub> is Brownian motion with constant drift μ − σ²/2 and volatility σ.

**Problem.** It is the unique strong solution to the multiplicative SDE dS<sub>t</sub> = μ S<sub>t</sub> dt + σ S<sub>t</sub> dW<sub>t</sub>, has exact log-normal marginals, and yields the closed-form Black–Scholes option pricing formula.

**How the definition helps.** Conjugating by the logarithm reduces multiplicative noise σ S dW to additive noise σ dW, where Itô's convexity term −σ²/2 keeps E\[S<sub>t</sub>\] = S<sub>0</sub> e<sup>μt</sup> and makes every transition density Gaussian in log-price (our own). Real asset returns exhibit heavy tails and stochastic volatility beyond constant σ (our own).

**Wikipedia:** [Geometric Brownian motion](https://en.wikipedia.org/wiki/Geometric_Brownian_motion). It says: “A geometric Brownian motion (GBM), also known as an exponential Brownian motion, is a continuous-time stochastic process in which the logarithm of the randomly varying quantity follows a Brownian motion with drift.”

**Sources:**

- F. Black and M. Scholes, The pricing of options and corporate liabilities, J. Polit. Econ. 81 (1973)

### Compound Poisson processes decouple jump timing from jump-size transforms

**Remember:** Summing i.i.d. jumps Y(t) = ∑<sub>i=1</sub><sup>N(t)</sup> D<sub>i</sub> on a Poisson clock gives E\[e<sup>iuY(t)</sup>\] = exp(λt(φ<sub>D</sub>(u) − 1)).

*True by definition.* Rank \#5374. MSC 60J74 (Jump processes on discrete state spaces), 60G51. arXiv math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A compound Poisson process with rate λ &gt; 0 and jump-size law G is Y(t) = ∑<sub>i=1</sub><sup>N(t)</sup> D<sub>i</sub>, where N(t) is a rate-λ Poisson process independent of the i.i.d. jump sizes D<sub>i</sub> \~ G.

**Problem.** Every compound Poisson process has stationary independent increments, finite jump activity, explicit characteristic function exp(λt (φ<sub>D</sub>(u) − 1)), and generates every general Lévy process as a compensated limit.

**How the definition helps.** Conditioning on N(t) = n turns E\[e<sup>iuY(t)</sup>\] into ∑ e<sup>−λt</sup> ((λt)<sup>n</sup> / n!) φ<sub>D</sub>(u)<sup>n</sup> = exp(λt(φ<sub>D</sub>(u) − 1)) in one line of exponential summation (our own). Extending from finite-activity jumps to infinite-activity Lévy processes needs small-jump compensation (our own).

**Wikipedia:** [Compound Poisson process](https://en.wikipedia.org/wiki/Compound_Poisson_process), [Jump process](https://en.wikipedia.org/wiki/Jump_process). It says: “a compound Poisson process, parameterised by a rate λ&gt;0 and jump size distribution G, is a process {Y(t):t≥0} given by Y(t)=∑i=1N(t)Di where, {N(t):t≥0} is the counting variable of a Poisson process with rate λ, and {Di:i≥1} are independent and identically distributed random variables”

**Sources:**

- K. Sato, Lévy Processes and Infinitely Divisible Distributions (1999)

### The 1/4 mixing-time threshold turns convergence into exponential decay

**Remember:** Setting t<sub>mix</sub> at total variation 1/4 makes distance submultiplicative: t<sub>mix</sub>(ε) ≤ ⌈log₂(1/ε)⌉ t<sub>mix</sub>.

*Makes the theorem clean to state or prove.* Rank \#8855. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)), 60J22. arXiv math.PR, cs.DS. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For an irreducible aperiodic Markov chain with stationary law π, the mixing time t<sub>mix</sub>(ε) is the first time t at which the worst-case total variation distance max<sub>x</sub> d<sub>TV</sub>(P<sup>t</sup>(x, ·), π) falls to at most ε; one fixes t<sub>mix</sub> = t<sub>mix</sub>(1/4).

**Problem.** Because total variation distance d̄(t) = max<sub>x,y</sub> d<sub>TV</sub>(P<sup>t</sup>(x, ·), P<sup>t</sup>(y, ·)) satisfies d(t) ≤ d̄(t) ≤ 2 d(t), achieving d(t<sub>mix</sub>) ≤ 1/4 forces exponential decay d(k t<sub>mix</sub>) ≤ 2<sup>−k</sup> for all integers k ≥ 1.

**How the definition helps.** Choosing ε = 1/4 ensures d̄(t<sub>mix</sub>) ≤ 2(1/4) = 1/2, and submultiplicativity d̄(s + t) ≤ d̄(s) d̄(t) from optimal coupling then halves the distance every t<sub>mix</sub> steps (our own). The hard work shifts to bounding t<sub>mix</sub> once via coupling, conductance, or spectral gaps (our own).

**Wikipedia:** [Markov chain mixing time](https://en.wikipedia.org/wiki/Markov_chain_mixing_time). It says: “Choosing a different ε, as long as ε&lt;1/2, can only change the mixing time up to a constant factor (depending on ε) and so one often fixes ε=1/4 and simply writes tmix.”

**Sources:**

- D. A. Levin, Y. Peres, and E. L. Wilmer, Markov Chains and Mixing Times (2017)

### Equilibrium weighting makes reversible Markov generators symmetric

**Remember:** Weighting L²(π) by equilibrium π makes detailed balance π(x)q(x, y) = π(y)q(y, x) self-adjointness of L.

*True by definition.* Rank \#4740. MSC 60J27 (Continuous-time Markov processes on discrete state spaces), 82C31. arXiv math-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite continuous-time Markov chain, weight the inner product of state functions by a positive equilibrium distribution π. Detailed balance says the flow π(x)q(x,y) from x to y, probability times jump rate, equals the flow back π(y)q(y,x) for every pair of states.

**Problem.** Under detailed balance, the generator, the matrix giving the instantaneous change of expected state functions, is self-adjoint in this inner product. A change of coordinates therefore makes it real symmetric.

**How the definition helps.** In the weighted inner product, the coefficient of f(x)g(y) in ⟨f, Lg⟩ for x ≠ y is the flow from x to y (our own). So detailed balance makes ⟨f, Lg⟩ symmetric in f and g (our own). Multiplying each coordinate by the square root of its equilibrium probability gives Euclidean coordinates, where the generator is a real symmetric matrix (our own).

**Paper or page:** [Characterizing the detailed balance property by means of measurements in chemical networks](https://arxiv.org/abs/2402.12935v1). It says: “Then the matrix B = S⁻¹AS is symmetric”

**Sources:**

- [Eugenia Franco, Bernhard Kepka, Juan J. L. Velázquez, Characterizing the detailed balance property by means of measurements in chemical networks, arXiv:2402.12935 (2024)](https://arxiv.org/abs/2402.12935v1) (link not checked)

### Mean visit counts turn recurrence into a divergent return-probability sum

**Remember:** Total visits N = ∑ 1<sub>X<sub>n</sub>=i</sub> has geometric law with mean 1/(1 − f) = ∑ P<sup>n</sup>(i, i), diverging iff return is certain.

*Makes the theorem clean to state or prove.* Rank \#6793. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The visit count of a state is the number of times n ≥ 0 at which the chain started there is in that state, possibly infinite. Its mean is the sum over n of the probabilities of being there at time n.

**Problem.** A state is recurrent if a chain starting there returns with probability one. This holds exactly when the probabilities of being there at time n have infinite sum over n.

**How the definition helps.** The mean visit count is the sum of return probabilities, and it is infinite exactly when return is certain (our own). By the strong Markov property, the chance of at least k returns is fᵏ, where f is the first-return probability (our own). So the mean count is 1/(1 − f), finite exactly when f &lt; 1 (our own).

**nLab:** [Markov chain](https://ncatlab.org/nlab/show/Markov+chain). It says: “the probability of moving to the next state depends only upon the current state.”

**Sources:**

- [Richard Weber, Markov Chains, Theorem 5.3](https://www.dpmms.cam.ac.uk/~rrw1/markov/M.pdf)

### Uniformization reduces continuous-time chains to Poisson-clocked steps

**Remember:** Adding dummy self-jumps to equalize all exit rates at γ rewrites e<sup>Qt</sup> as ∑ e<sup>−γt</sup>(γt)<sup>n</sup>/n! (I + Q/γ)<sup>n</sup>.

*True by definition.* Rank \#10112. MSC 60J27 (Continuous-time Markov processes on discrete state spaces), 60J22. arXiv math.PR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given a continuous-time Markov chain with generator Q and bounded exit rates sup<sub>i</sub> (−q<sub>ii</sub>) ≤ γ, uniformization introduces fictitious self-transitions so every state jumps at constant rate γ with discrete transition matrix P = I + Q/γ.

**Problem.** The continuous-time transition matrix equals the convergent nonnegative series P(t) = e<sup>Qt</sup> = ∑<sub>n=0</sub><sup>∞</sup> e<sup>−γt</sup> ((γt)<sup>n</sup> / n!) P<sup>n</sup>, decoupling jump timing from state transitions.

**How the definition helps.** Writing Q = γ(P − I) makes I and P commute, so e<sup>Qt</sup> = e<sup>−γt</sup> e<sup>γt P</sup> expands directly into a Poisson mixture of powers of the stochastic matrix P with zero negative-term cancellation (our own). The method requires uniformly bounded exit rates γ &lt; ∞ (our own).

**Wikipedia:** [Uniformization (probability theory)](https://en.wikipedia.org/wiki/Uniformization_%28probability_theory%29). It says: “The original chain is scaled by the fastest transition rate γ, so that transitions occur at the same rate in every state, hence the name.”

**Sources:**

- A. Jensen, Markoff chains as an aid in the study of Markoff processes, Skand. Aktuarietidskr. (1953)

### Linear preferential attachment (Yule process) generates exact power laws

**Remember:** Growing lineages at rate proportional to size while spawning new types at rate ρ gives power tails k<sup>−(ρ+1)</sup>.

*True by definition.* Rank \#7107. MSC 60J85 (Applications of branching processes), 60J80. arXiv math.PR, physics.soc-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a Yule (preferential attachment) branching process, existing species or nodes spawn copies at a rate proportional to their current size (pure-birth rate k), while brand-new types appear at rate ρ.

**Problem.** At large time, the empirical distribution of lineage sizes converges to the Yule–Simon distribution f(k; ρ) = ρ B(k, ρ + 1), which decays as a power law proportional to k<sup>−(ρ+1)</sup>.

**How the definition helps.** Because a pure-birth Yule tree of age t has geometric size with parameter e<sup>−t</sup> and a newly founded lineage's age is exponential with rate ρ, integrating e<sup>−ρt</sup> against the geometric law gives the Beta function B(k, ρ + 1) in one step (our own). Nonlinear attachment rates break exact power-law scaling into condensation or stretched tails (our own).

**Wikipedia:** [Preferential attachment](https://en.wikipedia.org/wiki/Preferential_attachment), [Yule–Simon distribution](https://en.wikipedia.org/wiki/Yule%E2%80%93Simon_distribution). It says: “A preferential attachment process is any of a class of processes in which some quantity, typically some form of wealth or credit, is distributed among a number of individuals or objects according to how much they already have, so that those who are already wealthy receive more than those who are not.”

**Sources:**

- G. U. Yule, A mathematical theory of evolution, Phil. Trans. R. Soc. B 213 (1925)

### Cesàro time averages give every finite chain a stationary law

**Remember:** Averaging laws over steps 0 to n − 1 shifts by at most 2/n per step, so any limit point is stationary.

*True by definition.* Rank \#7695. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A stationary law is a probability vector that one transition leaves unchanged. The Cesàro average is the arithmetic mean of the laws at times 0 through n − 1.

**Problem.** Every finite Markov chain has a stationary law, even when the laws at individual times do not converge.

**How the definition helps.** One transition turns the average into the average over times 1 through n, which differs by at most 2/n in total mass (our own). Probability vectors on a finite set form a compact set, so a subsequence of averages converges, and its limit is unchanged by a transition (our own). This works even for the chain that alternates between two states, whose laws do not converge (our own).

**Wikipedia:** [Markov chain](https://en.wikipedia.org/wiki/Markov_chain). It says: “a left eigenvector e of P with eigenvalue of 1.”

**Sources:** none listed.

### Competing exponential clocks make the Gillespie algorithm exact

**Remember:** Drawing Δt \~ Exp(∑ a<sub>j</sub>) and channel j with weight a<sub>j</sub> / ∑ a<sub>k</sub> simulates coupled CTMCs exactly.

*True by definition.* Rank \#11326. MSC 60J28 (Applications of continuous-time Markov processes on discrete state spaces), 60J27. arXiv math.PR, q-bio.MN. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given reaction channels j with state-dependent propensity rates a<sub>j</sub>(x) and total rate a<sub>0</sub>(x) = ∑<sub>j</sub> a<sub>j</sub>(x), the Gillespie stochastic simulation algorithm draws the holding time Δt \~ Exp(a<sub>0</sub>(x)) and independently selects reaction j with probability a<sub>j</sub>(x)/a<sub>0</sub>(x).

**Problem.** The generated trajectory has the exact path distribution of the continuous-time Markov jump process solving the chemical master equation, with no discretization bias.

**How the definition helps.** Because the minimum of independent Exp(a<sub>j</sub>) clocks is Exp(∑ a<sub>j</sub>) and is independent of the winning channel (which occurs with probability a<sub>j</sub>/a<sub>0</sub>), the algorithm realizes the exact embedded jump chain and holding times (our own). Computational cost scales with total reaction count when rates are stiff (our own).

**Wikipedia:** [Gillespie algorithm](https://en.wikipedia.org/wiki/Gillespie_algorithm). It says: “the Gillespie algorithm, also known as the stochastic simulation algorithm (SSA), is a method for generating statistically exact sample trajectories of certain continuous-time Markov jump processes.”

**Sources:**

- D. T. Gillespie, Exact stochastic simulation of coupled chemical reactions, J. Phys. Chem. 81 (1977)

### First-hitting-time diffusion models turn barrier crossing into boundary ODEs

**Remember:** Modeling absorption as τ = inf{t : X<sub>t</sub> ∉ (a, b)} makes exit probabilities and mean times solve Lu = 0, −1.

*Makes the theorem clean to state or prove.* Rank \#4363. MSC 60J70 (Applications of Brownian motions and diffusion theory (population genetics, absorption problems, etc.)), 60J60. arXiv math.PR, q-bio.PE. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A first-hitting-time diffusion model represents failure, ruin, decision, or genetic fixation as the stopping time τ = inf{t ≥ 0 : X<sub>t</sub> hits boundary ∂D} of an underlying diffusion process X<sub>t</sub> with generator L.

**Problem.** Hitting probabilities p(x) = P<sub>x</sub>(X\_τ = b) and mean absorption times m(x) = E<sub>x</sub>\[τ\] satisfy the linear boundary-value equations Lp = 0 and Lm = −1, solving Wright–Fisher fixation and inverse-Gaussian survival in closed form.

**How the definition helps.** Applying Dynkin's formula to a function u solving Lu = 0 (or −1) makes u(X<sub>t∧τ</sub>) (or u(X<sub>t∧τ</sub>) + t ∧ τ) a martingale, so evaluating at t = 0 and τ gives u(x) = E<sub>x</sub>\[u(X\_τ)\] immediately (our own). Explicit densities of τ in time-varying barriers still require integral equations or Laplace inversion (our own).

**Wikipedia:** [First-hitting-time model](https://en.wikipedia.org/wiki/First-hitting-time_model), [Genetic drift](https://en.wikipedia.org/wiki/Genetic_drift). It says: “first-hitting-time models are simplified models that estimate the amount of time that passes before some random or stochastic process crosses a barrier, boundary or reaches a specified state, termed the first hitting time, or the first passage time.”

**Sources:**

- S. Karlin and H. M. Taylor, A Second Course in Stochastic Processes (1981)

### Finite-step hitting probabilities select the least harmonic solution

**Remember:** Iterating one-step averages from the target indicator stays below every nonnegative solution, converging to the least.

*Rules out counterexamples.* Rank \#8144. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)). arXiv math.PR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The n-step hitting probability is the chance of reaching a target set by step n, counting time zero. These start at the target indicator, and each step updates states outside the target by averaging over one transition.

**Problem.** For a discrete-time Markov chain on a countable state space, eventual hitting probabilities form the least nonnegative solution of the first-step equations. These equations set the value to one on the target and require one-step averages elsewhere.

**How the definition helps.** Each update keeps the n-step probabilities below every nonnegative solution, so their limit, the hitting probability, is the least solution (our own). Monotone convergence shows that this limit solves the equations (our own). For a walk biased upward on the nonnegative integers with target zero, minimality rejects the all-ones solution (our own).

**nLab:** [Markov chain](https://ncatlab.org/nlab/show/Markov+chain). It says: “the probability of moving to the next state depends only upon the current state.”

**Sources:**

- [Richard Weber, Markov Chains, Theorem 3.4 and Example 3.5](https://www.dpmms.cam.ac.uk/~rrw1/markov/M.pdf)

### Dividing out mean growth makes population size a martingale

**Remember:** Rescaling generation size Z<sub>n</sub> by its mean growth m<sup>n</sup> cancels drift, turning Z<sub>n</sub>/m<sup>n</sup> into a nonnegative martingale.

*True by definition.* Rank \#7897. MSC 60J80 (Branching processes (Galton-Watson, birth-and-death, etc.)), 60G42. arXiv math.PR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Start with one ancestor, and let each individual independently have a random number of children with the same law and finite positive mean m. The normalized population is the size of generation n divided by mⁿ. The division cancels the average growth by a factor m in each generation (our own).

**Problem.** The normalized population is a nonnegative martingale, so its expected next value given the past equals its current value. It converges to a finite limit with probability one.

**How the definition helps.** Given the current generation, the next has mean m times its size, so dividing by mⁿ⁺¹ makes the conditional mean equal the current normalized value (our own). Nonnegative martingales converge almost surely, which gives the finite limit (our own).

**Wikipedia:** [Branching process](https://en.wikipedia.org/wiki/Branching_process). It says: “the expected size of generation n equals μⁿ where μ is the expected number of children of each individual.”

**Sources:**

- [David Williams, Probability with Martingales, Sections 0.2–0.7](https://assets.cambridge.org/97805214/06055/frontmatter/9780521406055_frontmatter.pdf)

### The offspring generating function selects the extinction probability

**Remember:** Iterating the offspring PGF f(s) = E\[s<sup>ξ</sup>\] tracks generation n's extinction chance f<sup>(n)</sup>(0) to its least fixed point.

*True by definition.* Rank \#8973. MSC 60J80 (Branching processes (Galton-Watson, birth-and-death, etc.)), 60E10. arXiv math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The offspring generating function f(s) is the mean of s raised to the child count, for 0 ≤ s ≤ 1, with s⁰ = 1.

**Problem.** Start with one ancestor and let each individual independently draw its child count from the same distribution. The extinction probability is the smallest number in \[0,1\] that the offspring generating function leaves unchanged.

**How the definition helps.** By independence of child lines, extinction within n + 1 generations has probability f(q), where q is the probability of extinction within n generations. Hence extinction within n generations has probability fⁿ(0), the n-fold iterate, and these numbers increase to the extinction probability (our own). By continuity the limit is a fixed point, and by monotonicity fⁿ(0) stays below every fixed point, so it is the least one (our own). When the mean exceeds one, this rule rejects the fixed point one (our own).

**Wikipedia:** [Branching process](https://en.wikipedia.org/wiki/Branching_process). It says: “each of these lines must die out in m − 1 generations.”

**Sources:** none listed.

### Strong lumpability keeps coarse-grained Markov chains Markovian

**Remember:** Requiring equal total transition probability from each state in block A to block B keeps the lumped chain Markov.

*True by definition.* Rank \#9839. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)), 60J27. arXiv math.PR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A partition of a Markov chain's state space into blocks {A<sub>1</sub>, …, A<sub>m</sub>} is strongly lumpable if for every pair of blocks A<sub>i</sub>, A<sub>j</sub> the summed transition probability ∑<sub>y ∈ A<sub>j</sub></sub> P(x, y) is the same for all states x ∈ A<sub>i</sub>.

**Problem.** The coarse-grained block process is a Markov chain for every initial distribution if and only if the partition satisfies the Kemeny–Snell strong lumpability condition.

**How the definition helps.** Because the block-to-block transition probability does not depend on which microstate inside A<sub>i</sub> the chain occupies, conditioning on the block history collapses to the current block immediately (our own). Necessity follows by testing Dirac initial distributions at distinct states inside A<sub>i</sub> (our own).

**Wikipedia:** [Lumpability](https://en.wikipedia.org/wiki/Lumpability). It says: “In probability theory, lumpability is a method for reducing the size of the state space of some continuous-time Markov chains, first published by Kemeny and Snell.”

**Sources:**

- J. G. Kemeny and J. L. Snell, Finite Markov Chains (1960)

### Constant-size birth–death pairing makes the neutral Moran count a martingale

**Remember:** Pairing one random birth with one random death balances up and down jumps so neutral fixation probability is i/N.

*True by definition.* Rank \#6842. MSC 60J28 (Applications of continuous-time Markov processes on discrete state spaces), 92D10. arXiv math.PR, q-bio.PE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the neutral Moran process for a population of constant size N with two alleles A and B, each step chooses one individual uniformly to reproduce and independently chooses one individual uniformly to die.

**Problem.** Starting with i copies of neutral allele A, the probability that A eventually fixes in the whole population is exactly i/N, and under fitness advantage r the fixation probability is (1 − r<sup>−i</sup>)/(1 − r<sup>−N</sup>).

**How the definition helps.** The transition rates from i to i + 1 and i − 1 are both i(N − i)/N², so the allele count X<sub>t</sub> is a bounded martingale and optional stopping gives P<sub>i</sub>(X\_τ = N) = i/N in one line (our own). Under selection, r<sup>−X<sub>t</sub></sup> becomes the exact scale martingale (our own).

**Wikipedia:** [Moran process](https://en.wikipedia.org/wiki/Moran_process). It says: “In each time step a random individual (which is of either type A or B) is chosen for reproduction and a random individual is chosen for death; thus ensuring that the population size remains constant.”

**Sources:**

- P. A. P. Moran, Random processes in genetics, Proc. Cambridge Philos. Soc. 54 (1958)

### Coalescent branch lengths make Watterson's harmonic ratio unbiased for θ

**Remember:** Dividing segregating sites K by harmonic sum a<sub>n</sub> = ∑ 1/i cancels expected coalescent tree length for θ.

*True by definition.* Rank \#7874. MSC 60J95 (Applications of coalescent processes), 92D10. arXiv q-bio.PE, math.PR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a sample of n DNA sequences under the infinite-sites coalescent, Watterson's estimator is θ̂<sub>W</sub> = K / a<sub>n</sub>, where K is the number of polymorphic (segregating) sites and a<sub>n</sub> = ∑<sub>i=1</sub><sup>n−1</sup> 1/i; comparing θ̂<sub>W</sub> with mean pairwise differences defines Tajima's D.

**Problem.** Under neutrality and constant population size, E\[θ̂<sub>W</sub>\] = θ = 4 N<sub>e</sub> μ exactly, and Tajima's D has expectation zero, providing a standard statistical test for selection or demographic change.

**How the definition helps.** While k lineages exist in Kingman's coalescent, total branch length grows at rate k for mean time 2/(k(k − 1)), contributing 2/(k − 1) to total length, so E\[L<sub>total</sub>\] = 2 a<sub>n</sub> and E\[K\] = (θ/2) E\[L<sub>total</sub>\] = θ a<sub>n</sub> in one line (our own). Computing the variance of θ̂<sub>W</sub> and Tajima's D requires integrating correlated branch pairs (our own).

**Wikipedia:** [Watterson estimator](https://en.wikipedia.org/wiki/Watterson_estimator), [Tajima's D](https://en.wikipedia.org/wiki/Tajima%27s_D). It says: “Because the number of segregating sites counted will increase with the number of sequences looked at, the correction factor an is used. The estimate of θ, often denoted as θ<sup>w</sup>, is θ<sup>w=Kan</sup>, where K is the number of segregating sites”

**Sources:**

- G. A. Watterson, On the number of segregating sites in genetical models without recombination, Theor. Popul. Biol. 7 (1975)

### Monotone infinite-cluster probability defines a sharp percolation threshold

**Remember:** Coupling all occupation levels p on one uniform \[0, 1\] field makes θ(p) = P<sub>p</sub>(0 ↔︎ ∞) nondecreasing, fixing one threshold p<sub>c</sub>.

*True by definition.* Rank \#2747. MSC 60K35 (Interacting random processes; statistical mechanics type models; percolation theory), 82B43. arXiv math.PR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Bernoulli bond percolation on a lattice, each edge is open independently with probability p. Let θ(p) be the probability that the origin belongs to an infinite open cluster; the critical probability is p<sub>c</sub> = inf{p ∈ \[0, 1\] : θ(p) &gt; 0}.

**Problem.** Because θ(p) is nondecreasing in p, there is a single threshold p<sub>c</sub> separating the subcritical phase (no infinite cluster a.s. for p &lt; p<sub>c</sub>) from the supercritical phase (an infinite cluster exists a.s. for p &gt; p<sub>c</sub>); on ℤ<sup>d</sup> (d ≥ 2), 0 &lt; p<sub>c</sub> &lt; 1.

**How the definition helps.** Assigning every edge an independent Uniform\[0, 1\] label U<sub>e</sub> and declaring e open when U<sub>e</sub> ≤ p couples all values of p monotonically on one space, making θ(p) nondecreasing at once (our own). By Kolmogorov's zero–one law, the probability of having any infinite cluster jumps from 0 below p<sub>c</sub> to 1 above p<sub>c</sub> (our own). Peierls contour counting and self-avoiding walk bounds then prove 0 &lt; p<sub>c</sub> &lt; 1 (our own).

**Wikipedia:** [Percolation threshold](https://en.wikipedia.org/wiki/Percolation_threshold). It says: “The percolation threshold is the critical value of the occupation probability p, or more generally a critical surface for a group of parameters p<sub>1</sub>, p<sub>2</sub>, …, such that infinite connectivity (percolation) first occurs.”

**Sources:**

- S. R. Broadbent and J. M. Hammersley, Percolation processes I, Proc. Cambridge Philos. Soc. 53 (1957), 629–641
- G. Grimmett, Percolation, 2nd ed., Springer (1999)

### Traffic equations factor open Jackson networks into independent queues

**Remember:** Solving traffic equations λ<sub>i</sub> = γ<sub>i</sub> + ∑ λ<sub>j</sub> p<sub>ji</sub> factors open exponential networks into ∏ (1 − ρ<sub>i</sub>)ρ<sub>i</sub><sup>n<sub>i</sub></sup>.

*True by definition.* Rank \#4379. MSC 60K25 (Queueing theory (aspects of probability theory)), 90B22, 90B15. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open Jackson network consists of exponential servers i = 1, …, m with external Poisson arrivals γ<sub>i</sub>, service rates μ<sub>i</sub>, and Markovian routing p<sub>ij</sub>; its effective arrival rates λ<sub>i</sub> solve the linear traffic equations λ<sub>i</sub> = γ<sub>i</sub> + ∑<sub>j</sub> λ<sub>j</sub> p<sub>ji</sub>.

**Problem.** Whenever ρ<sub>i</sub> = λ<sub>i</sub>/μ<sub>i</sub> &lt; 1 at every node, the joint stationary queue-length distribution factors as a product π(n<sub>1</sub>, …, n<sub>m</sub>) = ∏<sub>i=1</sub><sup>m</sup> (1 − ρ<sub>i</sub>) ρ<sub>i</sub><sup>n<sub>i</sub></sup>, as if the nodes were independent M/M/1 queues.

**How the definition helps.** Even when feedback loops make internal arrival streams non-Poisson, substituting the product ansatz into the global balance equations cancels each node's flow via partial balance once λ<sub>i</sub> satisfies the traffic equations (our own). Non-exponential FIFO nodes break this product form (our own).

**Wikipedia:** [Jackson network](https://en.wikipedia.org/wiki/Jackson_network). It says: “a Jackson network (sometimes called a Jacksonian network) is a class of queueing networks where the equilibrium distribution is particularly simple to compute as the network has a product-form solution.”

**Sources:**

- J. R. Jackson, Networks of waiting lines, Oper. Res. 5 (1957)

### Time-reversibility of M/M/c queues makes Burke's departure process Poisson

**Remember:** Time-reversing a stationary M/M/c birth–death queue swaps departures with Poisson arrivals immediately.

*True by definition.* Rank \#6281. MSC 60K25 (Queueing theory (aspects of probability theory)), 60J27, 90B22. arXiv math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a stationary M/M/c queue with Poisson arrivals of rate λ and exponential servers of rate μ (λ &lt; cμ), the queue-length process N(t) is a reversible birth–death chain, so N(−t) has the exact same path law as N(t).

**Problem.** By Burke's output theorem, the departure process of a stationary M/M/c queue is a Poisson process of rate λ, and the queue state N(t) is independent of all departures prior to time t.

**How the definition helps.** Reversing time turns upward jumps (arrivals) into downward jumps (departures) and past departures into future arrivals; since N(−t) has the same law as N(t), departures must form a rate-λ Poisson process independent of N(t) in two lines (our own). Without reversibility (as in M/G/1), departures cease to be Poisson (our own).

**Wikipedia:** [Burke's theorem](https://en.wikipedia.org/wiki/Burke%27s_theorem). It says: “asserting that, for the M/M/1 queue, M/M/c queue or M/M/∞ queue in the steady state with arrivals is a Poisson process with rate parameter λ: The departure process is a Poisson process with rate parameter λ. At time t the number of customers in the queue is independent of the departure process prior to time t.”

**Sources:**

- P. J. Burke, The output of a queuing system, Oper. Res. 4 (1956)

### Departure-epoch embedding turns M/G/1 into a Markov chain (Pollaczek–Khinchine)

**Remember:** Sampling M/G/1 at departures restores Markovianity Q<sub>n+1</sub> = (Q<sub>n</sub> − 1)\_+ + A<sub>n+1</sub>, giving mean wait via E\[S²\].

*True by definition.* Rank \#2587. MSC 60K20 (Applications of Markov renewal processes (reliability, queueing networks, etc.)), 60K25. arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In an M/G/1 queue (rate-λ Poisson arrivals, general i.i.d. service times S<sub>n</sub>), the embedded Markov chain Q<sub>n</sub> records the number of customers left behind immediately after the n-th departure, evolving by Q<sub>n+1</sub> = max(Q<sub>n</sub> − 1, 0) + A<sub>n+1</sub>.

**Problem.** For utilization ρ = λ E\[S\] &lt; 1, the stationary queue-length PGF and mean waiting time follow the exact Pollaczek–Khinchine formula E\[W<sub>q</sub>\] = λ E\[S²\] / (2(1 − ρ)), depending on the service law only through its first two moments.

**How the definition helps.** Because no residual service time exists at a departure instant and Poisson arrivals are memoryless, Q<sub>n</sub> is an exact discrete Markov chain whose PGF equation solves linearly for G<sub>Q</sub>(z) = (1 − ρ)(1 − z) S\*(λ(1 − z)) / (S\*(λ(1 − z)) − z) (our own). Identifying the departure-epoch law with the continuous-time law requires PASTA (our own).

**Wikipedia:** [M/G/1 queue](https://en.wikipedia.org/wiki/M/G/1_queue), [Pollaczek–Khinchine formula](https://en.wikipedia.org/wiki/Pollaczek%E2%80%93Khinchine_formula). It says: “the Pollaczek–Khinchine formula states a relationship between the queue length and service time distribution Laplace transforms for an M/G/1 queue (where jobs arrive according to a Poisson process and have general service time distribution).”

**Sources:**

- D. G. Kendall, Some problems in the theory of queues, J. R. Stat. Soc. B 13 (1951)

### Glauber single-spin flips sample the Ising Gibbs measure by detailed balance

**Remember:** Flipping spin σ<sub>i</sub> at rate 1/(1 + exp(β ΔH<sub>i</sub>)) satisfies detailed balance with the Ising Gibbs measure.

*True by definition.* Rank \#3071. MSC 60K40 (Other physical applications of random processes), 60K35, 82C20. arXiv cond-mat.stat-mech, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Glauber dynamics is a continuous-time (or discrete-time) Markov chain on Ising spin configurations {−1, +1}<sup>V</sup> that flips one spin σ<sub>i</sub> at a time with rate w<sub>i</sub>(σ) = 1/(1 + exp(β ΔH<sub>i</sub>(σ))), where ΔH<sub>i</sub> is the local energy change.

**Problem.** Glauber dynamics is reversible with respect to the Ising Gibbs measure at inverse temperature β, providing both a physical model of magnetic relaxation and a practical MCMC sampler.

**How the definition helps.** Flipping σ<sub>i</sub> negates ΔH<sub>i</sub>, so the ratio w<sub>i</sub>(σ)/w<sub>i</sub>(σ<sup>i</sup>) equals exp(−β ΔH<sub>i</sub>) = μ(σ<sup>i</sup>)/μ(σ) by one line of algebra, verifying detailed balance without computing the partition function Z (our own). Proving rapid mixing up to the critical temperature β<sub>c</sub> is the deep dynamical phase-transition problem (our own).

**Wikipedia:** [Glauber dynamics](https://en.wikipedia.org/wiki/Glauber_dynamics), [Ising model](https://en.wikipedia.org/wiki/Ising_model). It says: “In statistical physics, Glauber dynamics is a way to simulate the Ising model (a model of magnetism) on a computer .”

**Sources:**

- R. J. Glauber, Time-dependent statistics of the Ising model, J. Math. Phys. 4 (1963)

### Size-biased sampling explains the renewal inspection paradox

**Remember:** Landing at a fixed time t weights renewal interval X by X/E\[X\], making expected covered length E\[X²\]/E\[X\] ≥ E\[X\].

*True by definition.* Rank \#8541. MSC 60K05 (Renewal theory). arXiv math.PR. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a renewal process with i.i.d. interarrival times X<sub>i</sub> of finite mean μ, the size-biased (length-biased) distribution weights each possible interval length x proportionally to x/μ.

**Problem.** As t → ∞, the renewal interval straddling time t converges in law to the size-biased distribution with mean E\[X²\]/μ ≥ μ (strictly larger unless X is deterministic), and the residual wait has mean E\[X²\]/(2μ).

**How the definition helps.** Because a longer gap covers proportionally more of the time axis, a fixed observation time t is more likely to fall inside a long interval by the exact factor x/μ, which yields E\[L<sub>t</sub>\] → E\[X²\]/μ and Cauchy–Schwarz gives E\[X²\]/μ ≥ μ immediately (our own). Convergence of the residual-life law itself uses the key renewal theorem (our own).

**Wikipedia:** [Renewal theory](https://en.wikipedia.org/wiki/Renewal_theory). It says: “The inspection paradox relates to the fact that observing a renewal interval at time t gives an interval with average value larger than that of an average renewal interval.”

**Sources:**

- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 2, Ch. XI (1971)

### Heavy-tailed α-stable steps drive superdiffusive Lévy flights

**Remember:** Drawing isotropic steps with Pareto tail u<sup>−α</sup> (α &lt; 2) scales walks as n<sup>1/α</sup> ≫ √n (superdiffusion).

*True by definition.* Rank \#6153. MSC 60K50 (Anomalous diffusion models (subdiffusion, superdiffusion, continuous-time random walks, etc.)), 60G51. arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lévy flight is a random walk whose independent step lengths follow a heavy-tailed α-stable (or Pareto-tail) distribution with stability index 0 &lt; α &lt; 2, giving infinite step variance.

**Problem.** By the generalized central limit theorem, the position after n steps scales superdiffusively as n<sup>1/α</sup> (much faster than diffusive √n) and produces self-similar trajectories of fractal dimension α punctuated by rare giant jumps.

**How the definition helps.** Because α-stable laws are closed under summation up to scale n<sup>1/α</sup>, the single largest jump is comparable to the entire sum, immediately explaining superdiffusive scaling and infinite mean-squared displacement (our own). Coupling jump length to finite travel velocity modifies Lévy flights into finite-variance Lévy walks (our own).

**Wikipedia:** [Lévy flight](https://en.wikipedia.org/wiki/L%C3%A9vy_flight). It says: “A Lévy flight is a random walk in which the step-lengths have a stable distribution, a probability distribution that is heavy-tailed.”

**Sources:**

- B. B. Mandelbrot, The Fractal Geometry of Nature (1982)

### Egalitarian processor sharing makes queue length insensitive to service shape

**Remember:** Giving all n active jobs an equal 1/n server share makes M/G/1-PS queue length geometric for every G.

*True by definition.* Rank \#6542. MSC 60K30 (Applications of queueing theory (congestion, allocation, storage, traffic, etc.)), 60K25, 90B36. arXiv math.PR, cs.PF. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In an egalitarian processor-sharing (PS) queue, whenever n ≥ 1 jobs are present, all n jobs receive service simultaneously at rate 1/n of the total server capacity.

**Problem.** Under Poisson arrivals and any general service distribution G with load ρ = λ E\[S\] &lt; 1, the stationary number of jobs is geometric π<sub>n</sub> = (1 − ρ) ρ<sup>n—completely</sup> insensitive to the variance or shape of G—and mean sojourn time is linear in job size x/(1 − ρ).

**How the definition helps.** Because processor sharing is a symmetric service discipline (newly arriving jobs receive the same share at every position), detailed phase-by-phase partial balance cancels the service-time hazard shape and leaves only its mean E\[S\] (our own). Analyzing the full sojourn-time distribution rather than its mean remains much harder (our own).

**Wikipedia:** [Processor sharing](https://en.wikipedia.org/wiki/Processor_sharing). It says: “Processor sharing or egalitarian processor sharing is a service policy where the customers, clients or jobs are all served simultaneously, each receiving an equal fraction of the service capacity available.”

**Sources:**

- L. Kleinrock, Time-shared systems: a theoretical treatment, J. ACM 14 (1967)

### Regenerative cycles reduce long-run process averages to one cycle ratio

**Remember:** Splitting a process at renewal times into i.i.d. cycles makes long-run averages equal expected cycle reward over length.

*True by definition.* Rank \#6457. MSC 60K05 (Renewal theory). arXiv math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stochastic process X is regenerative if there is a sequence of renewal times 0 ≤ T<sub>0</sub> &lt; T<sub>1</sub> &lt; T<sub>2</sub> &lt; … such that the post-T<sub>k</sub> process is independent of the past before T<sub>k</sub> and has the same law for every k ≥ 0.

**Problem.** For a regenerative process with finite mean cycle length E\[τ<sub>1</sub>\] and integrable cycle reward R<sub>1</sub> = ∫<sub>T<sub>0</sub></sub><sup>T<sub>1</sub></sup> f(X<sub>s</sub>) ds, the time average (1/t) ∫<sub>0</sub><sup>t</sup> f(X<sub>s</sub>) ds converges almost surely to E\[R<sub>1</sub>\]/E\[τ<sub>1</sub>\].

**How the definition helps.** Breaking the time integral into completed cycles writes both total reward and total elapsed time as sums of i.i.d. cycle variables (our own). Dividing numerator and denominator by the cycle count applies the strong law of large numbers directly to both, while the leftover partial cycle vanishes relative to t (our own).

**Wikipedia:** [Regenerative process](https://en.wikipedia.org/wiki/Regenerative_process). It says: “In applied probability, a regenerative process is a class of stochastic process with the property that certain portions of the process can be treated as being statistically independent of each other.”

**Sources:**

- W. L. Smith, Regenerative stochastic processes, Proc. Roy. Soc. London Ser. A 232 (1955), 6–31
- S. Asmussen, Applied Probability and Queues, 2nd ed., Springer (2003)

### Lindley's recursion turns queue waiting times into a random walk maximum

**Remember:** Writing waiting times as W<sub>n+1</sub> = max(0, W<sub>n</sub> + S<sub>n</sub> − T<sub>n</sub>) unfolds W<sub>n</sub> into the running maximum of a random walk.

*True by definition.* Rank \#11183. MSC 60K25 (Queueing theory (aspects of probability theory)), 60G50. arXiv math.PR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a single-server FIFO queue with service times S<sub>n</sub> and interarrival times T<sub>n</sub>, customer waiting times obey the Lindley recursion W<sub>n+1</sub> = max(0, W<sub>n</sub> + X<sub>n</sub>) with X<sub>n</sub> = S<sub>n</sub> − T<sub>n</sub>.

**Problem.** When X<sub>n</sub> are i.i.d. and W<sub>0</sub> = 0, the nth waiting time W<sub>n</sub> has the same distribution as the running maximum max<sub>0 ≤ k ≤ n</sub> ∑<sub>j=1</sub><sup>k</sup> X<sub>j</sub>, so a finite stationary waiting time exists if and only if E\[X<sub>1</sub>\] &lt; 0.

**How the definition helps.** Iterating the max-with-zero rule telescopes W<sub>n</sub> into max<sub>0 ≤ k ≤ n</sub> (X<sub>n−1</sub> + ⋯ + X<sub>n−k</sub>), and reversing the i.i.d. increments matches this in law to the forward walk maximum (our own). By the strong law of large numbers, a random walk stays finite in supremum precisely when its drift E\[S<sub>1</sub> − T<sub>1</sub>\] is negative (our own).

**Wikipedia:** [Lindley equation](https://en.wikipedia.org/wiki/Lindley_equation). It says: “In probability theory, the Lindley equation, Lindley recursion or Lindley process is a discrete-time stochastic process A<sub>n</sub> where n takes integer values and: A<sub>n+1</sub> = max(0, A<sub>n</sub> + B<sub>n</sub>).”

**Sources:**

- D. V. Lindley, The theory of queues with a single server, Proc. Cambridge Philos. Soc. 48 (1952), 277–289

### Radon–Nikodym conditional expectation conditions on null events

**Remember:** Defining E\[X \| 𝓗\] by matching X's integral over every event in 𝓗 avoids dividing by zero and gives the tower rule.

*Makes the theorem clean to state or prove.* Rank \#52. MSC 60A10 (Probabilistic measure theory), 28A50. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For integrable X and a sub-σ-algebra 𝓗, a conditional expectation E(X \| 𝓗) is an integrable 𝓗-measurable variable. It has the same integral as X over every event in 𝓗. So it is a density, with respect to P on 𝓗, of the signed measure A ↦ E\[X 1<sub>A</sub>\] (our own).

**Problem.** For every integrable X and every sub-σ-algebra 𝓗, E(X \| 𝓗) exists and is unique up to a null set. In particular, one can condition on a continuous random variable Y, although each event {Y = y} has probability zero.

**How the definition helps.** That measure gives null events the value zero, so it is absolutely continuous with respect to P on 𝓗 (our own). The Radon–Nikodym theorem then gives a density, unique up to null sets. Taking 𝓗 = σ(Y) conditions on a continuous Y without dividing by P(Y = y) = 0 (our own).

**Wikipedia:** [Conditional expectation](https://en.wikipedia.org/wiki/Conditional_expectation), [Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability). It says: “It was Andrey Kolmogorov who, in 1933, formalized it using the Radon–Nikodym theorem.”

**Sources:**

- [Kolmogoroff, A. (1933). Grundbegriffe der Wahrscheinlichkeitsrechnung. Springer, Berlin.](https://doi.org/10.1007/978-3-642-49888-6)

### Conditional expectation as L² projection minimizes mean squared error

**Remember:** Projecting X orthogonally onto L²(𝓗) makes E\[X \| 𝓗\] the closest 𝓗-measurable predictor with Pythagorean error.

*True by definition.* Rank \#236. MSC 60A10 (Probabilistic measure theory), 60G25. arXiv math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For square-integrable X and a sub-σ-algebra ℋ, the conditional expectation E(X \| ℋ) is the orthogonal projection of X onto the square-integrable ℋ-measurable variables. These variables form a closed subspace, and the projection is its point nearest to X in mean square.

**Problem.** Among all ℋ-measurable square-integrable random variables Y, the conditional expectation E(X \| ℋ) minimizes the mean squared error E((X − Y)²). In regression language, the conditional expectation of X given another variable Z is the best predictor of X from Z.

**How the definition helps.** The projection is by definition the nearest point, so it minimizes E((X − Y)²). The error X − E(X \| ℋ) is orthogonal to the subspace, so Pythagoras shows that the excess error of Y is E((E(X \| ℋ) − Y)²).

**Wikipedia:** [Conditional expectation](https://en.wikipedia.org/wiki/Conditional_expectation). It says: “This allows to define and prove the existence of the conditional expectation based on the Hilbert projection theorem.”

**Sources:** none listed.

### Dynkin's λ-system extends agreement from π-systems to σ-algebras

**Remember:** A λ-system closed under complements and disjoint unions matches the properties of {P = Q}, upgrading π-system checks.

*Makes the theorem clean to state or prove.* Rank \#4510. MSC 60A10 (Probabilistic measure theory), 28A05. arXiv math.PR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Dynkin system (or λ-system) is a family of subsets containing Ω and closed under complements and countable disjoint unions; a π-system is closed under finite intersections.

**Problem.** Dynkin's π-λ theorem states that any λ-system containing a π-system 𝒫 contains the entire σ-algebra σ(𝒫). Consequently, two probability measures agreeing on a generating π-system agree on every event.

**How the definition helps.** The sets where two probability measures agree automatically form a λ-system by countable additivity and subtraction, even though they need not visibly close under arbitrary intersections (our own). Proving that the smallest λ-system containing a π-system is also a π-system—hence a σ-algebra—transfers agreement from intervals or cylinders to all measurable events (our own).

**Wikipedia:** [Dynkin system](https://en.wikipedia.org/wiki/Dynkin_system). It says: “An important fact is that any Dynkin system that is also a π-system (that is, closed under finite intersections) is a σ-algebra.”

**Sources:**

- E. B. Dynkin, Theory of Markov Processes, Prentice-Hall (1961)
- P. Billingsley, Probability and Measure, 3rd ed., Wiley (1995)

### Bounded continuous tests prove the continuous mapping theorem

**Remember:** Defining X<sub>n</sub> ⇒ X by E\[f(X<sub>n</sub>)\] → E\[f(X)\] for all bounded continuous f makes g(X<sub>n</sub>) ⇒ g(X) just composition f ∘ g.

*True by definition.* Rank \#1088. MSC 60B10 (Convergence of probability measures), 60B05. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Random elements Xₙ of a metric space converge in distribution to X if E f(Xₙ) tends to E f(X) for every bounded continuous real function f.

**Problem.** If Xₙ converges in distribution to X and g is continuous between metric spaces, then g(Xₙ) converges in distribution to g(X). The same holds for measurable g if X almost surely avoids its discontinuities.

**How the definition helps.** If f is bounded and continuous, so is f ∘ g, so the definition applied to f ∘ g gives the claim at once. With distribution functions, each g would need a separate argument, and only on the real line. The case with g discontinuous on a null set needs the portmanteau theorem with closed sets (our own).

**Wikipedia:** [Continuous mapping theorem](https://en.wikipedia.org/wiki/Continuous_mapping_theorem), [Convergence of measures](https://en.wikipedia.org/wiki/Convergence_of_measures). It says: “Note that F = f ∘ g is itself a bounded continuous functional. And so the claim follows from the statement above.”

**Sources:**

- [H. B. Mann and A. Wald, On Stochastic Limit and Order Relationships, Annals of Mathematical Statistics 14 (1943)](https://doi.org/10.1214/aoms/1177731415)

### Tightness stops probability mass from escaping to infinity

**Remember:** A family is tight if one compact set holds mass ≥ 1 − ε for all members, making weak compactness automatic on Polish spaces.

*Rules out counterexamples.* Rank \#4126. MSC 60B10 (Convergence of probability measures), 60B05, 28A33. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of probability measures is tight if no mass escapes to infinity uniformly. For each ε &gt; 0, one compact set K must have probability at least 1 − ε under every measure in the family.

**Problem.** On a complete separable metric space, a family of probability measures is tight exactly when every sequence in it has a weakly convergent subsequence. Weak convergence means convergence of integrals of every bounded continuous function.

**How the definition helps.** One compact set must hold most of every measure’s mass, which excludes point masses drifting to infinity (our own), such as the masses at successive positive integers. Prokhorov’s theorem identifies tightness with relative compactness for weak convergence on a complete separable metric space (our own). Weak convergence is metrizable there, which gives the subsequence criterion.

**Wikipedia:** [Tightness of measures](https://en.wikipedia.org/wiki/Tightness_of_measures). It says: “The intuitive idea is that a given collection of measures does not "escape to infinity".”

**Sources:**

- [Prokhorov, Yu. V. (1956). Convergence of random processes and limit theorems in probability theory. Theory of Probability and Its Applications 1, 157–214.](https://doi.org/10.1137/1101016)

### Wasserstein coupling distance metrizes weak convergence with moments

**Remember:** Infimal coupling cost metrizes weak plus moment convergence and dualizes (for p = 1) to 1-Lipschitz test functions.

*True by definition.* Rank \#3826. MSC 60B10 (Convergence of probability measures), 49Q22. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The p-Wasserstein metric between probability measures μ and ν on a metric space M is the infimum of (E\[d(X, Y)<sup>p</sup>\])<sup>1/p</sup> over all random couplings (X, Y) with marginals μ and ν.

**Problem.** On a Polish space, W<sub>p</sub>(μ<sub>n</sub>, μ) → 0 holds if and only if μ<sub>n</sub> converges weakly to μ and their p-th moments converge; for p = 1, Kantorovich–Rubinstein duality equates W₁(μ, ν) to the supremum of ∫ f d(μ − ν) over 1-Lipschitz functions.

**How the definition helps.** Defining the metric as an infimum over couplings turns every explicit coupling into an immediate upper bound and every 1-Lipschitz test function into a lower bound; the hard work is proving optimal couplings exist and establishing Kantorovich duality (our own).

**Wikipedia:** [Wasserstein metric](https://en.wikipedia.org/wiki/Wasserstein_metric). It says: “In mathematics, the Wasserstein distance or Kantorovich–Rubinstein metric is a distance function defined between probability distributions on a given metric space M. It is named after Leonid Vaseršteĭn. Intuitively, if each distribution is viewed as a unit amount of earth (soil) piled on M, the metric is the minimum "cost" of turning one pile into the other, which is assumed to be the amount of earth that needs to be moved times the mean distance it has to be moved.”

**Sources:**

- C. Villani, Optimal Transport: Old and New (2009)

### Haar measure gives every compact group a unique stationary random-walk law

**Remember:** Normalizing the unique left-invariant Radon measure on a compact group makes it stationary under every convolution.

*True by definition.* Rank \#843. MSC 60B15 (Probability measures on groups or semigroups, Fourier transforms, factorization), 28C10. arXiv math.PR, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The normalized Haar probability measure on a compact topological group G is the unique Radon probability measure m satisfying m(gA) = m(A) for every g ∈ G and Borel set A ⊆ G.

**Problem.** For every Borel probability measure μ on a compact group G, Haar measure m satisfies μ \* m = m \* μ = m, and if the support of μ is not contained in a coset of a proper closed subgroup, the convolution powers μ<sup>\*n</sup> converge weakly to m (Kawada–Itô).

**How the definition helps.** Translation invariance makes convolution with Haar measure collapse instantly by Fubini's theorem, leaving no equation to solve for stationarity; the hard work is proving existence and uniqueness of Haar measure and showing convolution limits are idempotent (our own).

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “In mathematical analysis, the Haar measure assigns an "invariant volume" to subsets of locally compact topological groups, consequently defining an integral for functions on those groups. This measure was introduced by Alfréd Haar in 1933, though its special case for Lie groups had been introduced by Adolf Hurwitz in 1897 under the name "invariant integral".”

**Sources:**

- P. Diaconis, Group Representations in Probability and Statistics (1988)

### Radon inner regularity approximates every Polish probability law by compacts

**Remember:** Requiring compact inner regularity makes Borel measures topology-compatible, and Ulam's theorem makes all Polish laws Radon.

*Rules out counterexamples.* Rank \#619. MSC 60B05 (Probability measures on topological spaces), 28C15. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Radon measure on a Hausdorff space is a Borel measure that is finite on compact sets, outer regular on all Borel sets, and inner regular on open sets (and for finite measures, on all Borel sets by compact subsets).

**Problem.** Ulam's theorem: every Borel probability measure on a complete separable metric (Polish) space is a Radon measure and therefore tight.

**How the definition helps.** Compact inner regularity ensures probability mass cannot hide in non-compact tails or topological pathologies; the hard work lies in covering a separable complete space by finitely many ε-balls and intersecting closed covers to extract a compact carrier (our own).

**Wikipedia:** [Radon measure](https://en.wikipedia.org/wiki/Radon_measure). It says: “In mathematics, specifically measure theory, a Radon measure, named after Johann Radon, is a measure on the σ-algebra of Borel sets of a Hausdorff space that is finite on all compact sets, outer regular on all Borel sets, and inner regular on open sets. These conditions guarantee that the measure is "compatible" with the topology of the space, and most measures used in mathematical analysis and in number theory are indeed Radon measures.”

**Sources:**

- P. Billingsley, Convergence of Probability Measures (1999)

### Skorokhod's coupling upgrades weak convergence to almost-sure limits

**Remember:** Realizing weakly convergent laws on one common probability space turns weak convergence into pointwise a.s. convergence.

*Makes the theorem clean to state or prove.* Rank \#9099. MSC 60B10 (Convergence of probability measures), 60F17. arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Skorokhod representation of a weakly convergent sequence of probability measures (μ<sub>n</sub>) with limit μ is a sequence of random variables (X<sub>n</sub>) and X on a single probability space whose laws are μ<sub>n</sub> and μ and which satisfy X<sub>n</sub> → X almost surely.

**Problem.** Skorokhod's representation theorem: whenever probability measures μ<sub>n</sub> converge weakly to a separably supported limit μ on a metric space, there exists a common probability space carrying random variables with those laws that converge almost surely.

**How the definition helps.** Once the variables converge almost surely on one space, continuous mapping, Fatou's lemma, and dominated convergence apply verbatim without ε-δ integral estimates; the hard work is constructing the common coupling via nested continuity partitions (our own).

**Wikipedia:** [Skorokhod's representation theorem](https://en.wikipedia.org/wiki/Skorokhod%27s_representation_theorem). It says: “In mathematics and statistics, Skorokhod's representation theorem is a result that shows that a weakly convergent sequence of probability measures whose limit measure is sufficiently well-behaved can be represented as the distribution/law of a pointwise convergent sequence of random variables defined on a common probability space. It is named for the Ukrainian mathematician A. V. Skorokhod.”

**Sources:**

- P. Billingsley, Convergence of Probability Measures (1999)

### Almost invariant ℓ² vectors make Kesten's spectral radius criterion short

**Remember:** Amenability via almost-invariant ℓ² vectors turns random-walk spectral radius ρ = 1 into an operator-norm identity.

*True by definition. Confidence: medium.* Rank \#9267. MSC 60B15 (Probability measures on groups or semigroups, Fourier transforms, factorization), 43A07, 05C81. arXiv math.PR, math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A countable group G is amenable, in Dixmier's form, if for every finite set F ⊂ G and every ε &gt; 0 there is a unit vector f in ℓ²(G) with ‖λ(g)f − f‖ &lt; ε for all g in F, where λ is left translation. For a symmetric probability measure μ on G, the spectral radius of the random walk with step law μ is ρ = limsup μ<sup>\*2n</sup>(e)<sup>1/2n</sup>, the exponential decay rate of the probability of return to the start.

**Problem.** Kesten's criterion: let μ be a symmetric probability measure whose support generates the countable group G. Then G is amenable if and only if ρ = 1.

**How the definition helps.** With Dixmier's form, amenability says that the averaging operator P = Σ μ(s)λ(s) on ℓ²(G) has norm 1, and Kesten showed that ρ = ‖P‖. An almost invariant unit vector f gives ⟨Pf, f⟩ near 1 (our own). Conversely, if ‖Pf‖ is near 1, then the unit vectors λ(s)f nearly agree, so f is almost fixed by every product s⁻¹t of two steps; these products generate a subgroup of index at most 2, and amenability passes up to G (our own). The work went into the equality ρ = ‖P‖ and into the equivalence of Dixmier's condition with invariant means.

**Wikipedia:** [Harry Kesten](https://en.wikipedia.org/wiki/Harry_Kesten), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “He showed later that this is strictly less than 1 if and only if the group is non-amenable.”

**Sources:**

- [H. Kesten, Symmetric random walks on groups, Transactions of the American Mathematical Society 92 (1959), 336–354](https://doi.org/10.1090/s0002-9947-1959-0109367-6)

### The Cameron–Martin space picks out all quasi-invariant Wiener shifts

**Remember:** Only shifts h in the finite-energy Hilbert subspace H¹ inside Wiener space keep translated Brownian measure equivalent.

*Makes the theorem clean to state or prove.* Rank \#6917. MSC 60B11 (Probability theory on linear topological spaces), 60H07. arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In classical Wiener space C<sub>0</sub>\[0, 1\] with Wiener measure γ, the Cameron–Martin space H is the Hilbert space of absolutely continuous paths h with h(0) = 0 and square-integrable derivative ∫<sub>0</sub><sup>1</sup> h'(t)² dt &lt; ∞.

**Problem.** The Cameron–Martin theorem states that translating Wiener measure by a deterministic path v produces a measure equivalent to γ if and only if v ∈ H, with explicit density exp(∫ h' dB − ½‖h‖<sub>H</sub>²); otherwise the measures are mutually singular.

**How the definition helps.** In infinite dimensions no translation-invariant Lebesgue measure exists, so most shifts move paths onto a disjoint set of typical trajectories (our own). Restricting to the dense Hilbert space H supplies the exact inner product needed to pass finite-dimensional Gaussian shift densities to the limit (our own).

**Wikipedia:** [Cameron–Martin theorem](https://en.wikipedia.org/wiki/Cameron%E2%80%93Martin_theorem). It says: “In fact, γ is quasi-invariant under translation by an element v if and only if v ∈ i(H). Vectors in i(H) are sometimes known as Cameron–Martin directions.”

**Sources:**

- R. H. Cameron and W. T. Martin, Transformations of Wiener integrals under translations, Ann. of Math. 45 (1944), 386–396
- L. Gross, Abstract Wiener spaces, Proc. 5th Berkeley Symp. Math. Statist. Probab. 2 (1967), 31–42

### The Stieltjes transform turns Wigner's semicircle law into a quadratic equation

**Remember:** Encoding eigenvalues via m(z) = (1/n) Tr((H − zI)⁻¹) turns Schur complements into m² + zm + 1 = 0, yielding the semicircle.

*True by definition.* Rank \#11998. MSC 60B20 (Random matrices (probabilistic aspects)), 60E10. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Stieltjes transform of a probability measure μ on ℝ is m\_μ(z) = ∫ (t − z)⁻¹ dμ(t) for z ∈ ℂ ∖ ℝ. For a Hermitian matrix H<sub>n</sub>, its empirical spectral distribution has Stieltjes transform (1/n) Tr((H<sub>n</sub> − zI)⁻¹).

**Problem.** For a rescaled n × n Wigner random matrix with i.i.d. centered entries of variance 1/n, the empirical spectral distribution converges weakly in probability to the Wigner semicircle law on \[−2, 2\].

**How the definition helps.** Writing the resolvent diagonal entries by the Schur complement formula relates m<sub>n</sub>(z) directly to −(z + m<sub>n</sub>(z))⁻¹ up to vanishing fluctuations (our own). Solving the limiting quadratic equation m(z)² + zm(z) + 1 = 0 and inverting the Stieltjes transform recovers the semicircle density √(4 − x²)/(2π) (our own).

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation), [Wigner semicircle distribution](https://en.wikipedia.org/wiki/Wigner_semicircle_distribution). It says: “In mathematics, the Stieltjes transformation S\_ρ(z) of a measure of density ρ on a real interval I is the function of the complex variable z defined outside I by the formula S\_ρ(z) = ∫<sub>I</sub> ρ(t) dt / (t − z), z ∈ ℂ ∖ I.”

**Sources:**

- E. P. Wigner, On the distribution of the roots of certain symmetric matrices, Ann. of Math. 67 (1958), 325–327
- G. W. Anderson, A. Guionnet, and O. Zeitouni, An Introduction to Random Matrices, Cambridge University Press (2010)

### Fernique's theorem gives every Banach Gaussian square-exponential tails

**Remember:** Rotational invariance of independent Gaussian pairs (X + Y)/√2, (X − Y)/√2 forces E\[exp(c‖X‖²)\] &lt; ∞ on any Banach space.

*True by definition.* Rank \#7631. MSC 60B11 (Probability theory on linear topological spaces), 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Banach-valued random vector X is centered Gaussian if every continuous linear functional ⟨ℓ, X⟩ is a centered real Gaussian variable, so independent copies X, Y satisfy (X + Y)/√2 and (X − Y)/√2 independent with the same law as X.

**Problem.** Fernique's theorem: for any centered Gaussian random vector X in a separable Banach space, there exists c &gt; 0 such that E\[exp(c‖X‖²)\] &lt; ∞, so all moments of ‖X‖ are finite.

**How the definition helps.** Applying the triangle inequality to the rotational identity (X ± Y)/√2 recursively squares tail probabilities at each step without coordinates; the hard work is initializing the recursion from a single ball of probability greater than ½ (our own).

**Wikipedia:** [Fernique's theorem](https://en.wikipedia.org/wiki/Fernique%27s_theorem). It says: “Fernique's theorem is a result about Gaussian measures on Banach spaces. It extends the finite-dimensional result that a Gaussian random variable has exponential tails. The result was proved in 1970 by Xavier Fernique.”

**Sources:**

- M. Ledoux &amp; M. Talagrand, Probability in Banach Spaces (1991)

### Rademacher type 2 is the exact Banach geometry for the vector CLT

**Remember:** Rademacher type 2 (E‖∑ε<sub>k</sub> x<sub>k</sub>‖² ≤ C∑‖x<sub>k</sub>‖²) is the exact Banach geometry making the infinite-dimensional CLT hold.

*Rules out counterexamples.* Rank \#9671. MSC 60B12 (Limit theorems for vector-valued random variables (infinite-dimensional case)), 46B09. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Banach space B has Rademacher type p ∈ \[1, 2\] if there is a constant C such that E\[‖∑ ε<sub>k</sub> x<sub>k</sub>‖<sup>p</sup>\] ≤ C ∑ ‖x<sub>k</sub>‖<sup>p</sup> for all finite sequences x<sub>k</sub> in B and i.i.d. symmetric signs ε<sub>k</sub> = ±1.

**Problem.** Hoffmann-Jørgensen–Pisier theorem: every i.i.d. centered B-valued sequence with E\[‖X‖²\] &lt; ∞ satisfies the central limit theorem in B if and only if B has Rademacher type 2.

**How the definition helps.** Type 2 replaces Hilbert-space orthogonality with a randomized Pythagorean upper bound, making variance control of normalized sums automatic; the hard work is proving the converse by constructing non-CLT variables whenever type 2 fails (our own).

**Wikipedia:** [Type and cotype of a Banach space](https://en.wikipedia.org/wiki/Type_and_cotype_of_a_Banach_space). It says: “In functional analysis, the type and cotype of a Banach space are a classification of Banach spaces through probability theory and a measure for how far a Banach space is away from being a Hilbert space. The starting point is the Pythagorean identity for orthogonal vectors (ek)k=1n in Hilbert spaces ‖∑k=1nek‖2=∑k=1n‖ek‖2. This identity no longer holds in general Banach spaces; however, one can introduce a notion of orthogonality probabilistically with the help of Rademacher random variables, for this reason one also speaks of Rademacher type and Rademacher cotype.”

**Sources:**

- M. Ledoux &amp; M. Talagrand, Probability in Banach Spaces (1991)

### Unitary invariance of GUE makes eigenvalue repulsion explicit

**Remember:** A conjugation-invariant Gaussian law exp(−c Tr H²) separates eigenvectors, leaving a Vandermonde² repulsion density.

*True by definition.* Rank \#13086. MSC 60B20 (Random matrices (probabilistic aspects)). arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gaussian Unitary Ensemble (GUE) is the probability measure on n × n Hermitian matrices with density proportional to exp(−½ Tr(H²)), making it invariant under conjugation H ↦ UHU\* by every unitary matrix U.

**Problem.** The joint probability density of the n real eigenvalues λ<sub>1</sub>, …, λ<sub>n</sub> of a GUE matrix is proportional to exp(−½ ∑ λ<sub>i</sub>²) ∏<sub>i&lt;j</sub> (λ<sub>i</sub> − λ<sub>j</sub>)², showing quadratic repulsion between nearby eigenvalues.

**How the definition helps.** Because Tr(H²) = ∑ λ<sub>i</sub>² depends only on the eigenvalues, changing coordinates from H to (U, Λ) factors the density into uniform Haar eigenvectors times the Jacobian of diagonalization (our own). That Weyl integration Jacobian is ∏<sub>i&lt;j</sub> \|λ<sub>i</sub> − λ<sub>j</sub>\|², explaining eigenvalue repulsion and enabling exact determinantal formulas (our own).

**Wikipedia:** [Gaussian ensemble](https://en.wikipedia.org/wiki/Gaussian_ensemble). It says: “This can be interpreted physically as a Boltzmann distribution of a physical system consisting of N identical unit electric charges constrained to move on the real line, repelling each other via the two-dimensional Coulomb potential.”

**Sources:**

- M. L. Mehta, Random Matrices, 3rd ed., Academic Press (2004)
- T. Tao, Topics in Random Matrix Theory, AMS (2012)

### The Lévy–Prokhorov metric turns weak convergence into a metric

**Remember:** Allowing ε-bloating of sets plus ε-mass slack metrizes weak convergence on every separable metric space.

*Makes the theorem clean to state or prove.* Rank \#9816. MSC 60B10 (Convergence of probability measures), 60B05. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Lévy–Prokhorov distance between Borel probability measures μ and ν on a metric space is the infimum of the ε &gt; 0 that pass a test. For every Borel set A, the test asks μ(A) ≤ ν(Aᵋ) + ε and ν(A) ≤ μ(Aᵋ) + ε, where Aᵋ is the set of points closer than ε to A. So the test allows moving mass by less than ε and losing mass ε (our own).

**Problem.** On a separable metric space, convergence in the Lévy–Prokhorov metric is the same as weak convergence, the convergence of integrals of every bounded continuous function. If the base space is complete and separable, so is the space of probability measures with this metric.

**How the definition helps.** If the distance from μₙ to μ tends to zero, then μₙ(F) ≤ μ(Fᵋ) + ε for each closed set F and all large n (our own). As ε tends to 0, μ(Fᵋ) decreases to μ(F), so limsup μₙ(F) ≤ μ(F), which is weak convergence by the portmanteau theorem (our own). The converse uses separability to cover the space by countably many small balls (our own). For a complete separable base space, a Cauchy sequence of measures is tight, so Prokhorov's theorem gives it a limit (our own).

**Wikipedia:** [Lévy–Prokhorov metric](https://en.wikipedia.org/wiki/L%C3%A9vy%E2%80%93Prokhorov_metric), [Convergence of measures](https://en.wikipedia.org/wiki/Convergence_of_measures). It says: “If (M, d) is separable, convergence of measures in the Lévy–Prokhorov metric is equivalent to weak convergence of measures.”

**Sources:**

- [Yu. V. Prokhorov, Convergence of Random Processes and Limit Theorems in Probability Theory, Theory of Probability and Its Applications 1 (1956)](https://doi.org/10.1137/1101016)

### Talagrand's convex distance certifies sub-Gaussian concentration on products

**Remember:** Worst-case ℓ²-weighted Hamming distance d<sub>T</sub> forces P(A) P(d<sub>T</sub>(X, A) ≥ t) ≤ exp(−t²/4) on every product space.

*Makes the theorem clean to state or prove.* Rank \#7533. MSC 60C05 (Combinatorial probability), 60E15. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Talagrand's convex distance d<sub>T</sub>(x, A) from a point x to a subset A of a product space is the supremum over unit vectors α ∈ ℝ<sup>n</sup> of inf<sub>y ∈ A</sub> ∑<sub>i: x<sub>i</sub> ≠ y<sub>i</sub></sub> α<sub>i</sub>.

**Problem.** Talagrand's concentration inequality: for any product probability measure P and measurable set A, P(A) P(d<sub>T</sub>(X, A) ≥ t) ≤ exp(−t²/4), yielding sharp concentration for certifiable functionals like longest increasing subsequences.

**How the definition helps.** Replacing unweighted Hamming distance with a supremum over ℓ² weights penalizes concentrated coordinate dependencies and lets tensorization prove the exponential bound by induction on dimension; the hard work is verifying the 1-dimensional convex inequality (our own).

**Wikipedia:** [Talagrand's concentration inequality](https://en.wikipedia.org/wiki/Talagrand%27s_concentration_inequality). It says: “In the probability theory field of mathematics, Talagrand's concentration inequality is an isoperimetric-type inequality for product probability spaces. It was first proved by the French mathematician Michel Talagrand. The inequality is one of the manifestations of the concentration of measure phenomenon.”

**Sources:**

- M. Talagrand, Concentration of measure and isoperimetric inequalities in product spaces (1995)

### Coordinate influence turns monotone threshold slopes into pivotal sums

**Remember:** Summing each bit's pivotal probability equals the threshold slope dP<sub>p</sub>(A)/dp for monotone events (Russo–Margulis).

*True by definition.* Rank \#9572. MSC 60C05 (Combinatorial probability), 06E30. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a Boolean function f: {0, 1}<sup>n</sup> → {0, 1} under product measure P<sub>p</sub>, the influence of coordinate i is the probability that flipping bit i changes f(x), and the total influence is the sum of all n coordinate influences.

**Problem.** Russo–Margulis and KKL theorems: for monotone events, dP<sub>p</sub>(A)/dp equals the total influence, and any balanced Boolean function has a coordinate with influence Ω((log n)/n), forcing sharp thresholds for symmetric graph properties.

**How the definition helps.** Expressing influences as Fourier-Walsh energy ∑<sub>S∋i</sub> f̂(S)² turns threshold sharpness into a spectral inequality; the hard work is proving hypercontractivity on the Boolean cube to bound high-degree Fourier weight (our own).

**Wikipedia:** [Analysis of Boolean functions](https://en.wikipedia.org/wiki/Analysis_of_Boolean_functions). It says: “In mathematics and theoretical computer science, the analysis of Boolean functions is the study of real-valued functions on {0,1}n or {−1,1}n (such functions are sometimes known as pseudo-Boolean functions) from a spectral perspective. The functions studied are often, but not always, Boolean-valued, making them Boolean functions.”

**Sources:**

- R. O'Donnell, Analysis of Boolean Functions (2014)

### Disjoint witness occurrence reverses FKG in the BK inequality

**Remember:** Defining A □ B by disjoint coordinate certificates forces P(A □ B) ≤ P(A)P(B) on product spaces, bounding disjoint paths.

*True by definition.* Rank \#11034. MSC 60C05 (Combinatorial probability), 60K35. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a finite product space, the disjoint occurrence A □ B consists of configurations ω having disjoint coordinate subsets K and L such that restricting ω to K forces A and restricting ω to L forces B.

**Problem.** Van den Berg–Kesten–Reimer (BKR) inequality: under any product probability measure on a finite product space, P(A □ B) ≤ P(A) P(B) for all events A and B.

**How the definition helps.** Requiring disjoint certificates rules out shared supporting coordinates, allowing coordinate-by-coordinate decoupling to push probability downward; the hard work is proving the induction step when events are non-monotone (Reimer's butterfly theorem) (our own).

**Wikipedia:** [Van den Berg–Kesten inequality](https://en.wikipedia.org/wiki/Van_den_Berg%E2%80%93Kesten_inequality). It says: “In probability theory, the van den Berg–Kesten (BK) inequality or van den Berg–Kesten–Reimer (BKR) inequality states that the probability for two random events to both happen, and at the same time one can find "disjoint certificates" to show that they both happen, is at most the product of their individual probabilities.”

**Sources:**

- G. Grimmett, Percolation (1999)

### Janson's overlap sum gives Chernoff lower tails for dependent indicators

**Remember:** Summarizing pairwise subgraph overlaps into Δ = ∑<sub>i\~j</sub> P(B<sub>i</sub> ∩ B<sub>j</sub>) bounds P(none occur) ≤ exp(−μ² / (μ + Δ)) exponentially.

*Makes the theorem clean to state or prove.* Rank \#10735. MSC 60C05 (Combinatorial probability), 05C80. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For events B<sub>i</sub> that fixed subsets S<sub>i</sub> are contained in a random independent subset R, let μ = ∑ P(B<sub>i</sub>) and define the overlap parameter Δ = ∑<sub>S<sub>i</sub> ∩ S<sub>j</sub> ≠ ∅, i ≠ j</sub> P(B<sub>i</sub> ∩ B<sub>j</sub>).

**Problem.** Janson's inequality: the probability that none of the events B<sub>i</sub> occur satisfies P(⋂ B<sub>i</sub>ᶜ) ≤ exp(−μ + Δ/2) and P(⋂ B<sub>i</sub>ᶜ) ≤ exp(−μ² / (μ + Δ)), giving sharp lower-tail bounds for subgraph counts in random graphs.

**How the definition helps.** Isolating overlapping pairs into one scalar Δ lets the FKG inequality bound every conditional event probability by its unconditional probability times an overlap correction; the hard work is integrating the logarithmic derivative along a continuous thinning path (our own).

**Wikipedia:** [Janson inequality](https://en.wikipedia.org/wiki/Janson_inequality). It says: “In probability theory, Janson's inequality (also the Janson inequalities) is a collection of related inequalities that give exponential upper bounds on the probability that none, or unusually few, of a collection of dependent events occur. Each event is that a fixed set of elements is contained in a random subset, where elements are included independently.”

**Sources:**

- S. Janson, T. Łuczak &amp; A. Ruciński, Random Graphs (2000)

### Size-biased table seating makes random partitions and cycles exchangeable

**Remember:** Seating customers at tables proportional to occupancy (new table weight θ) yields exchangeable Ewens partitions.

*True by definition.* Rank \#10262. MSC 60C05 (Combinatorial probability), 60G09. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the Chinese restaurant process with parameter θ &gt; 0, customer n + 1 joins an existing table of size k with probability k/(n + θ) and starts a new table with probability θ/(n + θ).

**Problem.** The resulting random partition of {1, …, n} is exchangeable, obeys Ewens's sampling formula, and for θ = 1 has the exact cycle distribution of a uniformly random permutation in S<sub>n</sub>.

**How the definition helps.** The probability of any seating configuration depends only on the multiset of table sizes via rising factorials, making exchangeability instant; the hard work is proving the normalized table sizes converge to the Poisson–Dirichlet limit (our own).

**Wikipedia:** [Chinese restaurant process](https://en.wikipedia.org/wiki/Chinese_restaurant_process). It says: “At time n, the n customers have been partitioned among m ≤ n tables (or blocks of the partition). The results of this process are exchangeable, meaning the order in which the customers sit does not affect the probability of the final distribution. This property greatly simplifies a number of problems in population genetics, linguistic analysis, and image recognition.”

**Sources:**

- J. Pitman, Combinatorial Stochastic Processes (2006)

### Hitting probabilities on compacts uniquely determine a random closed set

**Remember:** Defining a random closed set's capacity T(K) = P(X ∩ K ≠ ∅) on compacts uniquely pins down its law via Choquet's theorem.

*Makes the theorem clean to state or prove.* Rank \#10447. MSC 60D05 (Geometric probability and stochastic geometry), 60B05. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A random closed set X in ℝ<sup>n</sup> is a measurable map into the space of closed sets equipped with the hit-or-miss (Fell) topology; its capacity functional is T<sub>X</sub>(K) = P(X ∩ K ≠ ∅) for compact sets K.

**Problem.** Choquet–Matheron theorem: the distribution of a random closed set X is uniquely determined by its capacity functional T<sub>X</sub> on compact sets, and a functional T is a capacity of some random closed set if and only if it is upper semicontinuous and alternating of infinite order.

**How the definition helps.** Replacing points by compact test probes K gives a clean inclusion-exclusion signature analogous to cumulative distribution functions on ℝ; the hard work is extending T from compact probes to a countably additive measure on the Fell σ-algebra (our own).

**Wikipedia:** [Random closed set](https://en.wikipedia.org/wiki/Random_closed_set). It says: “In mathematics, particularly in probability theory and stochastic geometry, a random closed set is a random variable whose values are closed subsets of a given topological space, typically Euclidean space ℝn. Random closed sets generalize the concept of random variables and random processes by allowing entire sets, rather than individual points or vectors, to be treated as random elements.”

**Sources:**

- I. Molchanov, Theory of Random Sets (2017)

### Kac–Rice conditioning turns random level crossings into one density integral

**Remember:** Conditioning a smooth process on X(t) = u weighted by \|X'(t)\| gives expected level crossings in one integral.

*Makes the theorem clean to state or prove.* Rank \#10890. MSC 60D05 (Geometric probability and stochastic geometry), 60G15, 60G60. arXiv math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a smooth stochastic process X(t), the Kac–Rice crossing intensity at level u is E\[\|X'(t)\| \| X(t) = u\] p<sub>X(t)</sub>(u), weighting the marginal density at u by the conditional speed of traversal.

**Problem.** Rice's (Kac–Rice) formula: for a sufficiently regular stationary process (or smooth Gaussian random field), the expected number of crossings of level u in \[0, T\] equals ∫<sub>0</sub><sup>T</sup> E\[\|X'(t)\| \| X(t) = u\] p<sub>X(t)</sub>(u) dt.

**How the definition helps.** Weighting an approximate delta function δ\_ε(X(t) − u) by the Jacobian \|X'(t)\| converts each transverse crossing into unit mass by the area formula; the hard work is justifying the ε → 0 limit under expectation via nondegeneracy of (X(t), X'(t)) (our own).

**Wikipedia:** [Rice's formula](https://en.wikipedia.org/wiki/Rice%27s_formula). It says: “In probability theory, Rice's formula, also known as Kac–Rice formula, counts the average number of times an ergodic stationary process X(t) per unit time crosses a fixed level u. Adler and Taylor describe the result as "one of the most important results in the applications of smooth stochastic processes.”

**Sources:**

- R. J. Adler &amp; J. E. Taylor, Random Fields and Geometry (2007)

### Mixed volumes turn parallel-body expansion into a polynomial in radius

**Remember:** Expanding Vol(∑ λ<sub>i</sub> K<sub>i</sub>) as a homogeneous polynomial defines mixed volumes, making Steiner's tube formula immediate.

*True by definition.* Rank \#6794. MSC 60D05 (Geometric probability and stochastic geometry), 52A39. arXiv math.PR, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The mixed volumes V(K₁, …, K<sub>n</sub>) of convex bodies in ℝ<sup>n</sup> are the symmetric multilinear coefficients in the polynomial expansion of Vol(λ₁K₁ + ⋯ + λ<sub>m</sub> K<sub>m</sub>) for nonnegative scalars λ<sub>i</sub>.

**Problem.** Steiner's formula and Alexandrov–Fenchel inequality: the volume of a convex body's r-neighborhood is an exact degree-n polynomial in r whose coefficients are intrinsic volumes, and mixed volumes are log-concave.

**How the definition helps.** Polarizing volume into a symmetric multilinear form isolates geometric interaction terms algebraically, yielding tube volumes and random hitting probabilities in closed polynomial form; the hard work is proving the polynomial expansion via polytope decomposition (our own).

**Wikipedia:** [Mixed volume](https://en.wikipedia.org/wiki/Mixed_volume). It says: “In mathematics, more specifically, in convex geometry, the mixed volume is a way to associate a non-negative number to a tuple of convex bodies in ℝn. This number depends on the size and shape of the bodies, and their relative orientation to each other.”

**Sources:**

- R. Schneider &amp; W. Weil, Stochastic and Integral Geometry (2008)

### Mean width makes random projection size additive under Minkowski sums

**Remember:** Averaging support breadth over S<sup>n−1</sup> makes mean width linear under Minkowski sums and measures random projections.

*True by definition.* Rank \#10524. MSC 60D05 (Geometric probability and stochastic geometry), 52A22. arXiv math.PR, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The mean width of a compact convex body K ⊂ ℝ<sup>n</sup> is the average over all unit directions u ∈ S<sup>n−1</sup> of the distance between the two supporting hyperplanes of K orthogonal to u.

**Problem.** Mean width equals twice the expected length of K's projection onto a random line, is additive under Minkowski sums, and controls the probability that a random hyperplane hits K (and Gaussian supremum expectations via Gaussian width).

**How the definition helps.** Because the support function h<sub>K</sub>(u) is additive in K, averaging h<sub>K</sub>(u) + h<sub>K</sub>(−u) over S<sup>n−1</sup> preserves additivity and rotational invariance automatically; the hard work is connecting spherical averages to high-dimensional Gaussian projections (our own).

**Wikipedia:** [Mean width](https://en.wikipedia.org/wiki/Mean_width). It says: “In geometry, the mean width is a measure of the "size" of a body; see Hadwiger's theorem for more about the available measures of bodies. In n dimensions, one has to consider (n−1)-dimensional hyperplanes perpendicular to a given direction n̂ in Sn−1, where Sn is the n-sphere (the surface of a (n+1)-dimensional sphere).”

**Sources:**

- R. Vershynin, High-Dimensional Probability (2018)

### Distance-threshold edges define continuum percolation in random geometric graphs

**Remember:** Joining Poisson points within radius r defines the Gilbert disk graph with sharp connectivity and percolation thresholds.

*True by definition.* Rank \#9100. MSC 60D05 (Geometric probability and stochastic geometry), 60K35, 05C80. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A random geometric graph places vertices according to a spatial point process in a metric space and joins two vertices by an edge whenever their distance is at most a threshold radius r.

**Problem.** In the Gilbert disk model on a planar Poisson process, an infinite connected component emerges above a finite critical intensity λ<sub>c</sub>, and on n uniform points in \[0, 1\]² connectivity has a sharp threshold at π r² = (log n)/n.

**How the definition helps.** Thresholding Euclidean distance ties graph edges directly to overlapping r/2-balls, allowing Poisson void probabilities to control isolated vertices; the hard work is proving that eliminating isolated vertices coincides with global connectivity (our own).

**Wikipedia:** [Random geometric graph](https://en.wikipedia.org/wiki/Random_geometric_graph). It says: “In graph theory, a random geometric graph (RGG) is the mathematically simplest spatial network, namely an undirected graph constructed by randomly placing N nodes in some metric space (according to a specified probability distribution) and connecting two nodes by an edge if and only if their distance is in a given range, e.g. smaller than a certain neighborhood radius, r.”

**Sources:**

- M. Penrose, Random Geometric Graphs (2003)

### The Boolean model's Poisson union gives coverage fraction in one exponential

**Remember:** Centering i.i.d. grains at a rate-λ Poisson cloud makes avoiding K a Poisson void chance exp(−λ E\|C ⊕ (−K)\|).

*True by definition.* Rank \#12548. MSC 60D05 (Geometric probability and stochastic geometry), 60G55. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Boolean model ℬ = ⋃\_ξ (ξ + C\_ξ) in ℝ<sup>d</sup> places independent copies C\_ξ of a random compact grain at the points ξ of a homogeneous Poisson point process of intensity λ.

**Problem.** The probability that a point lies in ℬ—its volume fraction—equals 1 − exp(−λ E\[\|C\|\]), and more generally the capacity functional P(ℬ ∩ K ≠ ∅) equals 1 − exp(−λ E\[\|C ⊕ (−K)\|\]) for every compact test set K.

**How the definition helps.** A grain ξ + C\_ξ hits K exactly when ξ falls inside K ⊕ (−C\_ξ), so the number of hitting grains is Poisson with mean λ E\[\|C ⊕ (−K)\|\] by marking a Poisson process (our own). The void probability is therefore one exponential, and by Choquet's theorem this capacity functional determines the entire random-set law (our own).

**Wikipedia:** [Boolean model (probability theory)](https://en.wikipedia.org/wiki/Boolean_model_%28probability_theory%29). It says: “To illustrate tractability with one simple formula, the mean density of ℬ equals 1 − exp(−λA) where Γ denotes the area of C\_ξ and A = E(Γ).”

**Sources:**

- G. Matheron, Random Sets and Integral Geometry, Wiley (1975)
- S. N. Chiu, D. Stoyan, W. S. Kendall, and J. Mecke, Stochastic Geometry and Its Applications, 3rd ed., Wiley (2013)

### Palm distributions condition a point process on a typical point at the origin

**Remember:** Weighting a stationary point process by points in a box defines its law seen from a typical point, unchanged for Poisson.

*Makes the theorem clean to state or prove.* Rank \#12644. MSC 60D05 (Geometric probability and stochastic geometry), 60G55. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a stationary point process Φ on ℝ<sup>d</sup> of intensity λ, the Palm probability P<sup>0</sup> is the conditional law of Φ given a point at 0, defined by Campbell's formula E\[∑<sub>x ∈ Φ</sub> f(x, Φ − x)\] = λ ∫ E<sup>0</sup>\[f(x, Φ)\] dx.

**Problem.** Slivnyak–Mecke's theorem states that a stationary point process Φ is Poisson if and only if its reduced Palm distribution (after removing the forced point at 0) equals the unconditioned law of Φ.

**How the definition helps.** Because a point at the origin has probability zero, defining P<sup>0</sup> through the integral Campbell–Mecke identity avoids dividing by zero and immediately relates spatial averages to typical-point expectations (our own). For a Poisson process, independence on disjoint sets means conditioning on a point at 0 leaves the rest of the cloud untouched (our own).

**Wikipedia:** [Palm calculus](https://en.wikipedia.org/wiki/Palm_calculus). It says: “A Palm probability or Palm expectation, often denoted P<sup>0</sup>(·) or E<sup>0</sup>\[·\], is a probability or expectation conditioned on a specified event occurring at time 0.”

**Sources:**

- C. Palm, Intensitätsschwankungen im Fernsprechverkehr, Ericsson Technics 44 (1943), 1–189
- J. Mecke, Stationäre zufällige Maße auf lokalkompakten Abelschen Gruppen, Z. Wahrsch. Verw. Gebiete 9 (1967), 36–58

### Infinite divisibility characterizes every Lévy–Khintchine limit law

**Remember:** Requiring a law to split into n i.i.d. summands for every n yields the exact Lévy–Khintchine characteristic exponent.

*Makes the theorem clean to state or prove.* Rank \#9171. MSC 60E07 (Infinitely divisible distributions; stable distributions), 60F05. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A probability distribution μ on ℝ is infinitely divisible if, for every positive integer n, μ is the distribution of a sum X<sub>n,1</sub> + ⋯ + X<sub>n,n</sub> of n independent identically distributed random variables.

**Problem.** The infinitely divisible distributions are precisely the limits in distribution of row sums of uniformly small independent triangular arrays, and their characteristic functions are given uniquely by the Lévy–Khintchine formula.

**How the definition helps.** Splitting into n identical pieces means φ(t)<sup>1/n</sup> is a valid characteristic function for every n, so φ never vanishes and log φ(t) = lim n(φ(t)<sup>1/n</sup> − 1) decomposes into drift, Gaussian, and compound-Poisson jump parts (our own). Proving the converse extracts the Lévy measure via weak compactness of truncated jump measures (our own).

**Wikipedia:** [Infinite divisibility (probability)](https://en.wikipedia.org/wiki/Infinite_divisibility_%28probability%29). It says: “More rigorously, the probability distribution F is infinitely divisible if, for every positive integer n, there exist i.i.d. random variables X<sub>n1</sub>, …, X<sub>nn</sub> whose sum S<sub>n</sub> = X<sub>n1</sub> + … + X<sub>nn</sub> has the same distribution F.”

**Sources:**

- B. V. Gnedenko and A. N. Kolmogorov, Limit Distributions for Sums of Independent Random Variables, Addison-Wesley (1954)
- K. Sato, Lévy Processes and Infinitely Divisible Distributions, Cambridge University Press (1999)

### Closure under rescaled sums pins down all stable attractors

**Remember:** Requiring X<sub>1</sub> + X<sub>2</sub> to match aX + b in law forces characteristic exponent \|t\|<sup>α</sup> (0 &lt; α ≤ 2) and fixes all i.i.d. sum limits.

*True by definition.* Rank \#8044. MSC 60E07 (Infinitely divisible distributions; stable distributions), 60F05. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A non-degenerate real random variable X is stable if, for any two independent copies X<sub>1</sub>, X<sub>2</sub> and any positive constants a, b, there exist c &gt; 0 and d ∈ ℝ such that aX<sub>1</sub> + bX<sub>2</sub> has the same distribution as cX + d.

**Problem.** The stable distributions are exactly the possible non-degenerate weak limits of normalized sums (X<sub>1</sub> + ⋯ + X<sub>n</sub> − b<sub>n</sub>)/a<sub>n</sub> of i.i.d. random variables, parameterized by stability index α ∈ (0, 2\] (with α = 2 Gaussian).

**How the definition helps.** Any limit of normalized i.i.d. sums must be invariant under merging two consecutive blocks, which is literally the stability condition (our own). On characteristic functions, stability yields a functional equation whose solutions are powers \|t\|<sup>α</sup> with 0 &lt; α ≤ 2, making α = 2 the sole finite-variance attractor (our own).

**Wikipedia:** [Stable distribution](https://en.wikipedia.org/wiki/Stable_distribution). It says: “In probability theory, a distribution is said to be stable if a linear combination of two independent random variables with this distribution has the same distribution, up to location and scale parameters.”

**Sources:**

- P. Lévy, Calcul des probabilités, Gauthier-Villars (1925)
- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. II, 2nd ed., Wiley (1971)

### Ordered couplings show stochastic dominance survives independent sums

**Remember:** Defining X ≥<sub>st</sub> Y by a coupling with X' ≥ Y' a.s. lets independent couplings add coordinatewise to preserve order.

*True by definition.* Rank \#6970. MSC 60E15 (Inequalities; stochastic orderings). arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A real variable X stochastically dominates Y if some joint sampling of copies with their laws, called a coupling, gives X′ ≥ Y′ almost surely.

**Problem.** Suppose X₁ dominates Y₁ and X₂ dominates Y₂. If X₁ and X₂ are independent and Y₁ and Y₂ are independent, then X₁ + X₂ dominates Y₁ + Y₂.

**How the definition helps.** Couple each pair independently of the other pair, and add the two inequalities X₁′ ≥ Y₁′ and X₂′ ≥ Y₂′ (our own explanation). Independence of the two couplings gives each sum its required law (our own explanation). This definition agrees with P(X ≤ t) ≤ P(Y ≤ t) for all t: build both copies from one uniform number through inverse distribution functions.

**nLab:** [stochastic order](https://ncatlab.org/nlab/show/stochastic+order). It says: “In decision theory, economics and related fields, this order is also known as first-order stochastic dominance, especially on the real line.”

**Wikipedia:** [Stochastic dominance](https://en.wikipedia.org/wiki/Stochastic_dominance). It says: “The third definition states that we can construct a pair of gambles X, Y with distributions ρ, ν, such that gamble X always pays at least as much as gamble Y.”

**Sources:**

- [V. Strassen, The existence of probability measures with given marginals, Annals of Mathematical Statistics 36 (1965)](https://doi.org/10.1214/aoms/1177700153)

### Log-concave densities stay log-concave under convolution and marginals

**Remember:** Requiring f(θx + (1−θ)y) ≥ f(x)<sup>θ</sup> f(y)<sup>1−θ</sup> matches Prékopa–Leindler, preserving log-concavity under sums and marginals.

*True by definition.* Rank \#12344. MSC 60E15 (Inequalities; stochastic orderings), 52A40. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A probability density f on ℝ<sup>d</sup> is log-concave if f(θx + (1 − θ)y) ≥ f(x)<sup>θ</sup> f(y)<sup>1 − θ</sup> for all x, y ∈ ℝ<sup>d</sup> and θ ∈ (0, 1); equivalently, f = exp(−V) for a convex function V : ℝ<sup>d</sup> → (−∞, ∞\].

**Problem.** Every marginal density and every independent sum (convolution) of log-concave random vectors is again log-concave.

**How the definition helps.** The Prékopa–Leindler inequality states that integrating out x preserves the multiplicative concavity condition f(θz + (1−θ)w) ≥ f(z)<sup>θ</sup> f(w)<sup>1−θ</sup>, immediately proving marginal closure (our own). Because products and affine changes of coordinates preserve log-concavity, viewing X + Y as a marginal of (X + Y, Y) gives convolution closure in one line (our own).

**Wikipedia:** [Prékopa–Leindler inequality](https://en.wikipedia.org/wiki/Pr%C3%A9kopa%E2%80%93Leindler_inequality), [Logarithmically concave function](https://en.wikipedia.org/wiki/Logarithmically_concave_function). It says: “The Prékopa–Leindler inequality is useful in the theory of log-concave distributions, as it can be used to show that log-concavity is preserved by marginalization and independent summation of log-concave distributed random variables.”

**Sources:**

- A. Prékopa, On logarithmic concave measures and functions, Acta Sci. Math. (Szeged) 34 (1973), 335–343
- A. Saumard and J. A. Wellner, Log-concavity and strong log-concavity: a review, Stat. Surv. 8 (2014), 45–114

### Uniform integrability is the exact bridge from probability to L¹ convergence

**Remember:** Forcing tail integrals sup E\[\|X<sub>n</sub>\|·1<sub>\|X<sub>n</sub>\|≥K</sub>\] → 0 prevents escaping mass, making convergence in probability L¹.

*Makes the theorem clean to state or prove.* Rank \#488. MSC 60F25 (L<sup>p-limit</sup> theorems), 28A20. arXiv math.PR, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of random variables is uniformly integrable if the part of the mean coming from large values vanishes uniformly. That is, sup E(\|X\|·1{\|X\| ≥ K}) over the family tends to 0 as K → ∞.

**Problem.** For integrable random variables on a probability space, Vitali’s theorem characterizes L¹ convergence. Xₙ converges to X in L¹ exactly when Xₙ converges to X in probability and the sequence is uniformly integrable.

**How the definition helps.** Convergence in probability controls the bulk of the values, and uniform integrability controls the tail part of the mean, which is all that Vitali’s theorem needs. On (0,1) with uniform probability, let Xₙ be n on (0,1/n) and zero elsewhere (our own example). Then Xₙ tends to zero pointwise, but its mean stays one, all in the tail, so uniform integrability fails.

**Wikipedia:** [Uniform integrability](https://en.wikipedia.org/wiki/Uniform_integrability), [Vitali convergence theorem](https://en.wikipedia.org/wiki/Vitali_convergence_theorem). It says: “In probability terms, a sequence of random variables converging in probability also converge in the mean if and only if they are uniformly integrable.”

**Sources:**

- [G. Vitali, Sull'integrazione per serie, Rendiconti del Circolo Matematico di Palermo 23 (1907)](https://doi.org/10.1007/BF03013514)

### Rescaled random walks in Skorokhod space give Donsker's invariance principle

**Remember:** Diffusively scaling a walk W<sup>(n)</sup>(t) = S<sub>⌊nt⌋</sub>/√n sends whole paths to Brownian motion, transferring max and crossing laws.

*Makes the theorem clean to state or prove.* Rank \#5588. MSC 60F17 (Functional limit theorems; invariance principles), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For i.i.d. random variables X<sub>i</sub> with mean 0 and variance 1 and partial sums S<sub>k</sub> = X<sub>1</sub> + ⋯ + X<sub>k</sub>, the diffusively rescaled random walk is the càdlàg path W<sup>(n)</sup>(t) = S<sub>⌊nt⌋</sub>/√n for t ∈ \[0, 1\].

**Problem.** Donsker's invariance principle states that W<sup>(n)</sup> converges in distribution in Skorokhod space D\[0, 1\] to standard Brownian motion W, regardless of the step distribution.

**How the definition helps.** Lifting the CLT from a single endpoint to the whole path space lets the continuous mapping theorem transfer every continuous path functional—such as max<sub>0≤t≤1</sub> W(t) or occupation time—from Brownian motion to every finite-variance walk (our own). The proof combines finite-dimensional CLTs with tightness in Skorokhod space (our own).

**Wikipedia:** [Donsker's theorem](https://en.wikipedia.org/wiki/Donsker%27s_theorem). It says: “As random variables taking values in the Skorokhod space D\[0, 1\], the random function W<sup>(n)</sup> converges in distribution to a standard Brownian motion W := (W(t))<sub>t∈\[0,1\]</sub> as n → ∞.”

**Sources:**

- M. D. Donsker, An invariance principle for certain probability limit theorems, Mem. Amer. Math. Soc. 6 (1951), 1–12
- P. Billingsley, Convergence of Probability Measures, 2nd ed., Wiley (1999)

### Relative entropy is the universal large-deviation rate for empirical laws

**Remember:** Relative entropy D(p‖q) = ∑ p log(p/q) gives the exact exponential decay rate of atypical empirical laws (Sanov).

*True by definition.* Rank \#5097. MSC 60F10 (Large deviations), 94A17. arXiv math.PR, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The relative entropy (Kullback–Leibler divergence) of a probability measure p with respect to q is D<sub>KL</sub>(p ‖ q) = ∫ log(dp/dq) dp when p ≪ q and +∞ otherwise.

**Problem.** Sanov's theorem: the empirical measure of n i.i.d. draws from q satisfies a large-deviation principle with good rate function I(p) = D<sub>KL</sub>(p ‖ q), so P(p̂n ∈ A) decays like exp(−n inf{p ∈ A} D<sub>KL</sub>(p ‖ q)).

**How the definition helps.** On a finite alphabet, the number of length-n sequences with empirical type p is exp(n H(p)) while each has q-probability exp(−n(H(p) + D<sub>KL</sub>(p ‖ q))), making the exponent −n D<sub>KL</sub>(p ‖ q) cancel out directly; the hard work is extending from finite alphabets to general Polish spaces (our own).

**Wikipedia:** [Sanov's theorem](https://en.wikipedia.org/wiki/Sanov%27s_theorem). It says: “In mathematics and information theory, Sanov's theorem gives a bound on the probability of observing an atypical sequence of samples from a given probability distribution. In the language of large deviations theory, Sanov's theorem identifies the rate function for large deviations of the empirical measure of a sequence of i.i.d. random variables.”

**Sources:**

- A. Dembo &amp; O. Zeitouni, Large Deviations Techniques and Applications (2010)

### Finite-permutation symmetry forces i.i.d. events to obey a 0–1 law (Hewitt–Savage)

**Remember:** An event invariant under finite coordinate permutations is self-independent for i.i.d. laws, forcing P(A) ∈ {0, 1}.

*True by definition.* Rank \#6498. MSC 60F20 (Zero-one laws), 60G09. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An event A on a product space Ω<sup>ℕ</sup> is exchangeable (symmetric) if it is unchanged by every permutation of finitely many coordinates.

**Problem.** Hewitt–Savage zero–one law: for an i.i.d. sequence, every exchangeable event has probability 0 or 1 — strictly strengthening Kolmogorov's tail 0–1 law to cover random-walk recurrence events.

**How the definition helps.** Approximating A by a cylinder event B on the first n coordinates and swapping coordinates 1..n with n+1..2n keeps A unchanged while moving B to an independent copy B', giving P(A) = P(A ∩ A) ≈ P(B ∩ B') = P(B)² ≈ P(A)²; the hard work is nothing beyond cylinder approximation in L¹ (our own).

**Wikipedia:** [Hewitt–Savage zero–one law](https://en.wikipedia.org/wiki/Hewitt%E2%80%93Savage_zero%E2%80%93one_law). It says: “The Hewitt–Savage zero–one law is a theorem in probability theory, similar to Kolmogorov's zero–one law and the Borel–Cantelli lemma, that specifies that a certain type of event will either almost surely happen or almost surely not happen. It is sometimes known as the Savage-Hewitt law for symmetric events.”

**Sources:**

- R. Durrett, Probability: Theory and Examples (2019)

### Lindeberg's truncated variance condition makes the non-i.i.d. CLT hold

**Remember:** Requiring tail variance ∑ E\[X<sub>n,k</sub>² 1\_{\|X<sub>n,k</sub>\|&gt;ε}\] → 0 prevents any single summand from dominating, proving the CLT.

*Makes the theorem clean to state or prove.* Rank \#7466. MSC 60F05 (Central limit and other weak theorems). arXiv math.PR. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A triangular array of independent centered variables X<sub>n,k</sub> with total variance s<sub>n</sub>² = ∑k Var(X{n,k}) = 1 satisfies Lindeberg's condition if ∑k E\[X{n,k}² 1\_{\|X<sub>n,k</sub>\| &gt; ε}\] → 0 as n → ∞ for every ε &gt; 0.

**Problem.** Lindeberg's Central Limit Theorem states that if an independent centered array of unit total variance satisfies Lindeberg's condition, then its row sums ∑k X{n,k} converge in distribution to N(0, 1).

**How the definition helps.** Splitting each Taylor remainder of exp(itX<sub>n,k</sub>) or smooth test f at threshold \|X<sub>n,k</sub>\| ≤ ε bounds the small part by ε times total variance and the large part by the Lindeberg tail variance (our own). Sending n → ∞ then ε → 0 kills every non-Gaussian error term uniformly across non-identical summands (our own).

**Wikipedia:** [Lindeberg's condition](https://en.wikipedia.org/wiki/Lindeberg%27s_condition). It says: “Unlike the classical CLT, which requires that the random variables in question have finite variance and be both independent and identically distributed, Lindeberg's CLT only requires that they have finite variance, satisfy Lindeberg's condition, and be independent.”

**Sources:**

- J. W. Lindeberg, Eine neue Herleitung des Exponentialgesetzes in der Wahrscheinlichkeitsrechnung, Math. Z. 15 (1922), 211–225
- P. Billingsley, Probability and Measure, 3rd ed., Wiley (1995)

### Lower semicontinuity makes large-deviation rate functions unique

**Remember:** Requiring closed sublevel sets {I ≤ a} fixes the value of I at every point from open-ball bounds, making I unique.

*Rules out counterexamples. Confidence: medium.* Rank \#3312. MSC 60F10 (Large deviations). arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A rate function I maps a metric space into \[0,∞\] and is lower semicontinuous: every sublevel set {x ∣ I(x) ≤ a} is closed. A large deviation principle with rate function I says that a set has probability about exp(−inf I/ε) as the scale ε tends to 0. Here the infimum is over the set, as a lower bound for open sets and an upper bound for closed sets.

**Problem.** If the same laws at the same scale satisfy a large deviation principle with two rate functions on a metric space, those functions coincide.

**How the definition helps.** The lower bound for I on an open ball around x and the upper bound for J on its closure give inf J over the closed ball ≤ I(x). As the ball shrinks, lower semicontinuity makes the infimum of J over it tend to J(x), so J(x) ≤ I(x) (our own). Exchanging I and J gives equality (our own). Raising the uniform law’s zero rate only at 0 on \[0,1\] keeps both bounds but breaks lower semicontinuity (our own).

**Wikipedia:** [Rate function](https://en.wikipedia.org/wiki/Rate_function). It says: “given a sequence of probability measures (μδ)δ&gt;0 on X satisfying the large deviation principle for two rate functions I and J, it follows that I(x) = J(x) for all x ∈ X.”

**Sources:** none listed.

### The Legendre transform of the log-MGF gives Cramér's large-deviation rate

**Remember:** Optimizing the Chernoff exponent Λ\*(x) = sup<sub>t</sub> (tx − log E\[e<sup>tX</sup>\]) gives the exact exponential decay rate of sample means.

*True by definition.* Rank \#8029. MSC 60F10 (Large deviations). arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a real random variable X with log-moment generating function Λ(t) = log E\[exp(tX)\], its Fenchel–Legendre transform is Λ\*(x) = sup<sub>t ∈ ℝ</sub> (tx − Λ(t)).

**Problem.** Cramér's theorem states that sample means (X<sub>1</sub> + ⋯ + X<sub>n</sub>)/n of i.i.d. real random variables satisfy a large deviation principle with rate function Λ\*(x), so P(S<sub>n</sub>/n ≥ x) decays like exp(−n Λ\*(x)) for x &gt; E\[X\].

**How the definition helps.** Chernoff's bound gives P(S<sub>n</sub>/n ≥ x) ≤ exp(−n(tx − Λ(t))) for every t ≥ 0, so taking the supremum over t immediately yields the upper bound with rate Λ\*(x) (our own). The matching lower bound exponentially tilts the law by exp(t\*X − Λ(t\*)) to shift the mean right to x, where the law of large numbers makes the event typical (our own).

**Wikipedia:** [Cramér's theorem (large deviations)](https://en.wikipedia.org/wiki/Cram%C3%A9r%27s_theorem_%28large_deviations%29). It says: “If X<sub>1</sub>, X<sub>2</sub>, … is a series of iid random variables, then the distributions (ℒ((1/n) ∑<sub>i=1</sub><sup>n</sup> X<sub>i</sub>))<sub>n∈ℕ</sub> satisfy a large deviation principle with rate function Λ\*, where ℒ(X) denotes the distribution of the random variable X.”

**Sources:**

- H. Cramér, Sur un nouveau théorème-limite de la théorie des probabilités, Actualités Sci. Indust. 736 (1938), 5–23
- A. Dembo and O. Zeitouni, Large Deviations Techniques and Applications, 2nd ed., Springer (1998)

### The third-moment ratio makes the central limit theorem quantitative (Berry–Esseen)

**Remember:** Measuring normal error in sup-norm bounds the CLT error by C ρ / (σ³ √n) using only the third absolute moment.

*Makes the theorem clean to state or prove.* Rank \#6211. MSC 60F05 (Central limit and other weak theorems), 60E15. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kolmogorov–Smirnov distance between two distribution functions F and G is sup<sub>x</sub> \|F(x) − G(x)\|, and for centered i.i.d. variables with variance σ² and third absolute moment ρ = E\[\|X\|³\], the Lyapunov ratio is ρ/(σ³√n).

**Problem.** Berry–Esseen theorem: the Kolmogorov distance between the normalized sum of n i.i.d. centered variables and the standard normal distribution is at most C ρ/(σ³√n) for an absolute constant C &lt; 0.4748.

**How the definition helps.** The dimensionless ratio ρ/(σ³√n) matches the first neglected cubic term in the Taylor expansion of the log characteristic function; the hard work is Esseen's smoothing inequality converting characteristic-function differences back into sup-norm CDF bounds (our own).

**Wikipedia:** [Berry–Esseen theorem](https://en.wikipedia.org/wiki/Berry%E2%80%93Esseen_theorem). It says: “Under stronger assumptions, the Berry–Esseen theorem, or Berry–Esseen inequality, gives a more quantitative result, because it also specifies the rate at which this convergence takes place by giving a bound on the maximal error of approximation between the normal distribution and the true distribution of the scaled sample mean. The approximation is measured by the Kolmogorov–Smirnov distance. In the case of independent samples, the convergence rate is n−1/2, where n is the sample size, and the constant is estimated in terms of the third absolute normalized moment.”

**Sources:**

- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 2 (1971)

### Sup-norm empirical CDF convergence upgrades the strong law to Glivenko–Cantelli

**Remember:** Sandwiched by monotone step functions, the empirical CDF F<sub>n</sub> converges uniformly in sup-norm to F almost surely.

*True by definition.* Rank \#5150. MSC 60F17 (Functional limit theorems; invariance principles), 62G20. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The empirical distribution function of i.i.d. real samples X₁, …, X<sub>n</sub> is F<sub>n</sub>(x) = (1/n) ∑<sub>i=1</sub><sup>n</sup> 1<sub>X<sub>i</sub> ≤ x</sub>, compared to the true CDF F by the uniform norm ‖F<sub>n</sub> − F‖<sub>∞</sub> = sup<sub>x</sub> \|F<sub>n</sub>(x) − F(x)\|.

**Problem.** Glivenko–Cantelli theorem: ‖F<sub>n</sub> − F‖<sub>∞</sub> → 0 almost surely as n → ∞, for every distribution function F on ℝ.

**How the definition helps.** Monotonicity of F<sub>n</sub> and F traps every point between a finite grid of quantiles, so applying the pointwise strong law at finitely many grid points forces uniform convergence everywhere; the hard work is handling jumps of F cleanly via left limits (our own).

**Wikipedia:** [Glivenko–Cantelli theorem](https://en.wikipedia.org/wiki/Glivenko%E2%80%93Cantelli_theorem). It says: “In the theory of probability, the Glivenko–Cantelli theorem (sometimes referred to as the fundamental theorem of statistics), named after Valery Ivanovich Glivenko and Francesco Paolo Cantelli, describes the asymptotic behaviour of the empirical distribution function as the number of independent and identically distributed observations grows. Specifically, the empirical distribution function converges uniformly to the true distribution function almost surely.”

**Sources:**

- A. W. van der Vaart &amp; J. A. Wellner, Weak Convergence and Empirical Processes (1996)

### Pathwise drift energy governs small-noise diffusion large deviations

**Remember:** Scoring path φ by its drift energy ½∫\|φ' − b(φ)\|² dt gives exact small-noise diffusion exit rates (Freidlin–Wentzell).

*Makes the theorem clean to state or prove.* Rank \#10983. MSC 60F10 (Large deviations), 60H10. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a small-noise diffusion dX<sup>ε</sup><sub>t</sub> = b(X<sup>ε</sup><sub>t</sub>) dt + √ε dW<sub>t</sub>, the Freidlin–Wentzell action functional is I(φ) = ½ ∫<sub>0</sub><sup>T</sup> \|φ'(t) − b(φ(t))\|² dt for absolutely continuous paths φ and +∞ otherwise.

**Problem.** Freidlin–Wentzell theorem: as ε → 0, the sample paths of X<sup>ε</sup> satisfy a large-deviation principle on C(\[0, T\]) with rate function I(φ), pinpointing the exponential exit rate and most probable escape trajectory from an attracting basin.

**How the definition helps.** By shifting Brownian motion to match φ' − b(φ) via Girsanov's theorem, the Radon–Nikodym exponent becomes −I(φ)/ε directly; the hard work is controlling exponential tightness and proving continuity of the Itô map under small perturbations (our own).

**Wikipedia:** [Freidlin–Wentzell theorem](https://en.wikipedia.org/wiki/Freidlin%E2%80%93Wentzell_theorem). It says: “In mathematics, the Freidlin–Wentzell theorem (due to Mark Freidlin and Alexander D. Wentzell) is a result in the large deviations theory of stochastic processes. Roughly speaking, the Freidlin–Wentzell theorem gives an estimate for the probability that a (scaled-down) sample path of an Itō diffusion will stray far from the mean path. This statement is made precise using rate functions. The Freidlin–Wentzell theorem generalizes Schilder's theorem for standard Brownian motion.”

**Sources:**

- M. I. Freidlin &amp; A. D. Wentzell, Random Perturbations of Dynamical Systems (2012)

### The √(2n log log n) envelope pins down exact random-walk fluctuation bounds

**Remember:** Scaling sums by √(2n log log n) hits the Borel–Cantelli boundary, forcing limsup S<sub>n</sub> / √(2n log log n) = σ a.s.

*Makes the theorem clean to state or prove.* Rank \#4176. MSC 60F15 (Strong limit theorems), 60G50. arXiv math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For centered i.i.d. variables with variance σ² and partial sums S<sub>n</sub>, the iterated-logarithm scale is √(2 σ² n log log n).

**Problem.** Hartman–Wintner law of the iterated logarithm: limsup<sub>n→∞</sub> S<sub>n</sub> / √(2 σ² n log log n) = 1 and liminf = −1 almost surely.

**How the definition helps.** Along geometric subsequences n<sub>k</sub> ≈ c<sup>k</sup>, Gaussian tail probabilities exp(−(1 ± ε) log log n<sub>k</sub>) = (k log c)<sup>−(1±ε)</sup> switch precisely from summable to divergent for Borel–Cantelli; the hard work is bridging between geometric checkpoints via maximal inequalities and truncation (our own).

**Wikipedia:** [Law of the iterated logarithm](https://en.wikipedia.org/wiki/Law_of_the_iterated_logarithm). It says: “In probability theory, the law of the iterated logarithm describes the magnitude of the fluctuations of a random walk. The original statement of the law of the iterated logarithm is due to A. Ya. Khinchin (1924). Another statement was given by A. N. Kolmogorov in 1929.”

**Sources:**

- R. Durrett, Probability: Theory and Examples (2019)

### One-dimensional linear projections reduce multivariate weak limits to 1D

**Remember:** Testing a random vector X via every scalar projection t · X reduces multivariate weak convergence to 1D limits.

*True by definition.* Rank \#8460. MSC 60F05 (Central limit and other weak theorems), 60B10. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a random vector X in ℝ<sup>k</sup>, its one-dimensional projections are the scalar random variables t · X indexed by all vectors t ∈ ℝ<sup>k</sup>.

**Problem.** Cramér–Wold device: a sequence of ℝ<sup>k-valued</sup> random vectors X<sub>n</sub> converges in distribution to X if and only if t · X<sub>n</sub> converges in distribution to t · X for every t ∈ ℝ<sup>k</sup>.

**How the definition helps.** The characteristic function φ<sub>X</sub>(t) = E\[exp(i t · X)\] equals the scalar characteristic function of t · X evaluated at 1, so Lévy's continuity theorem makes the multivariate reduction immediate; the hard work is already encapsulated in Lévy's continuity theorem (our own).

**Wikipedia:** [Cramér–Wold theorem](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Wold_theorem). It says: “In mathematics, the Cramér–Wold theorem or the Cramér–Wold device is a theorem in measure theory and which states that a Borel probability measure on ℝk is uniquely determined by the totality of its one-dimensional projections. It is used as a method for proving joint convergence results.”

**Sources:**

- P. Billingsley, Probability and Measure (1995)

### Slowly varying tails classify every domain of attraction for stable limits

**Remember:** Factoring tails as x<sup>−α</sup> L(x) with L(tx)/L(x) → 1 classifies all domains of attraction for α-stable limit laws.

*Rules out counterexamples.* Rank \#11773. MSC 60F05 (Central limit and other weak theorems), 60E07, 26A12. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A positive measurable function L is slowly varying at infinity if L(tx)/L(x) → 1 as x → ∞ for every t &gt; 0; a tail is regularly varying of index −α if it has the form x<sup>−α</sup> L(x).

**Problem.** Gnedenko–Doeblin theorem: a distribution lies in the domain of attraction of an α-stable law (0 &lt; α &lt; 2) if and only if its two-sided tail P(\|X\| &gt; x) is regularly varying of index −α and its left/right tail weights stabilize.

**How the definition helps.** Slow variation allows rescaling constants a<sub>n</sub> to absorb logarithmic factors without distorting the power-law exponent α; the hard work is proving Karamata's representation theorem and linking tail balance to Lévy–Khintchine characteristic exponents (our own).

**Wikipedia:** [Slowly varying function](https://en.wikipedia.org/wiki/Slowly_varying_function). It says: “In real analysis, a branch of mathematics, a slowly varying function is a function of a real variable whose behaviour at infinity is in some sense similar to the behaviour of a function converging at infinity. Similarly, a regularly varying function is a function of a real variable whose behaviour at infinity is similar to the behaviour of a power law function (like a polynomial) near infinity. These classes of functions were both introduced by Jovan Karamata, and have found several important applications, for example in probability theory and extreme value theory.”

**Sources:**

- N. H. Bingham, C. M. Goldie &amp; J. L. Teugels, Regular Variation (1987)

### Stein's characterizing operator turns normal approximation into an expectation bound

**Remember:** Z is N(0, 1) iff E\[f'(Z) − Zf(Z)\] = 0 for smooth f, turning normal distance of dependent W into bounding E\[f'(W) − Wf(W)\].

*True by definition.* Rank \#7599. MSC 60F05 (Central limit and other weak theorems), 60E15. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Stein's normal operator is (𝒜f)(x) = f'(x) − x f(x), which characterizes the standard normal law: Z \~ N(0, 1) if and only if E\[f'(Z) − Zf(Z)\] = 0 for all bounded smooth f.

**Problem.** For any test function h, solving Stein's equation f'(x) − x f(x) = h(x) − E\[h(Z)\] turns \|E\[h(W)\] − E\[h(Z)\]\| into \|E\[f'(W) − Wf(W)\]\|, giving quantitative Berry–Esseen rates even for locally dependent sums.

**How the definition helps.** Replacing a distributional comparison by a differential identity eliminates characteristic functions and Fourier inversion altogether (our own). Because the solution f<sub>h</sub> has explicit uniform derivative bounds, local dependence or exchangeable pairs directly bound E\[f<sub>h</sub>'(W) − W f<sub>h</sub>(W)\] (our own).

**Wikipedia:** [Stein's method](https://en.wikipedia.org/wiki/Stein%27s_method). It says: “Stein's method is a general method in probability theory to obtain bounds on the distance between two probability distributions with respect to a probability metric.”

**Sources:**

- C. Stein, A bound for the error in the normal approximation to the distribution of a sum of dependent random variables, Proc. 6th Berkeley Symp. 2 (1972), 583–602
- L. H. Y. Chen, L. Goldstein, and Q.-M. Shao, Normal Approximation by Stein's Method, Springer (2011)

### Two-particle factorization tests Kac's propagation of chaos

**Remember:** Under exchangeability, k-particle asymptotic independence follows once any two particles converge to independent μ-draws.

*Makes the theorem clean to state or prove.* Rank \#9877. MSC 60F05 (Central limit and other weak theorems), 82B21. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Laws of n particles are chaotic with limit μ if any fixed group of particles becomes independent with law μ as n grows. That is, for each fixed k, k labeled particles converge jointly in law to k independent samples from μ.

**Problem.** Assume the position space has a complete separable metric and each joint law is invariant under particle permutations. If the two-particle law converges to two independent samples from μ, the laws are chaotic with limit μ.

**How the definition helps.** For exchangeable particles and bounded continuous f, the one- and two-particle laws fix the mean and variance of the empirical average of f (our own). Two-particle convergence makes the limit variance zero, so the empirical measure, which puts mass 1/n at each particle, tends to μ in probability (our own). Drawing k particles then differs little from drawing with replacement from the empirical measure (our own).

**Paper or page:** [Aspects of Coulomb gases](https://arxiv.org/abs/2108.10653v2). It says: “For all μ ∈ ℳ₁(E), the following properties are equivalent”

**Sources:**

- [Djalil Chafaï, Aspects of Coulomb gases](https://arxiv.org/abs/2108.10653v2)

### The Laplace principle proves contraction by composing test functions

**Remember:** Testing ε log E\[exp(−h(X\_ε)/ε)\] → −inf(h + I) on bounded continuous h proves LDP contraction by replacing h with h ∘ f.

*True by definition.* Rank \#11435. MSC 60F10 (Large deviations). arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Random elements Xε of a metric space satisfy the Laplace principle with rate I if a limit holds for every bounded continuous h. The limit is that ε log E\[exp(−h(Xε)/ε)\] tends to −inf(h + I) as ε tends to zero. The rate I is good if it is nonnegative and each set {I ≤ c} with c finite is compact.

**Problem.** Let Xε satisfy the Laplace principle with good rate I. For a continuous map f between complete separable metric spaces, f(Xε) satisfies it with rate J(y) = inf{I(x) \| f(x) = y}, an empty infimum being infinity.

**How the definition helps.** The test h ∘ f is bounded and continuous, and grouping inf(h ∘ f + I) by the value of f gives inf(h + J) (our own explanation). Each finite sublevel set of J is the image of a compact sublevel set of I, so J is good (our own explanation). A proof from the open- and closed-set bounds would instead check preimages separately (our own comparison).

**Wikipedia:** [Contraction principle (large deviations theory)](https://en.wikipedia.org/wiki/Contraction_principle_%28large_deviations_theory%29). It says: “the contraction principle is a theorem that states how a large deviation principle on one space "pushes forward”

**Paper or page:** [Large deviation principle for a stochastic nonlinear damped Schrodinger equation, Lemma 3.2 (Bryc's Lemma)](https://arxiv.org/abs/2510.06110v1), [Large deviation principle for a stochastic nonlinear damped Schrodinger equation, Lemma 3.1 (Varadhan's Lemma)](https://arxiv.org/abs/2510.06110v1). It says: “The Laplace principle implies the LDP with the same rate function.”

**Sources:**

- [P. Dupuis and R. S. Ellis, A Weak Convergence Approach to the Theory of Large Deviations, Wiley (1997)](https://doi.org/10.1002/9781118165904)

### Consistent finite marginals build infinite processes (Kolmogorov extension)

**Remember:** Requiring finite-dimensional laws to agree under permutations and projections guarantees one measure on full path space.

*Makes the theorem clean to state or prove.* Rank \#1835. MSC 60G05 (Foundations of stochastic processes), 28A35. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of finite-dimensional distributions ν<sub>t<sub>1</sub>, …, t<sub>k</sub></sub> on (ℝ<sup>d</sup>)<sup>k</sup> indexed by finite subsets of T is consistent if permuting indices permutes coordinates identically and marginalizing out extra coordinates recovers the smaller-subset law.

**Problem.** Kolmogorov's extension theorem states that every consistent family of finite-dimensional distributions on ℝ<sup>d</sup> extends to a unique probability measure on the infinite product (ℝ<sup>d</sup>)<sup>T</sup> with those exact marginals.

**How the definition helps.** Consistency makes the measure well-defined and finitely additive on cylinder sets (our own). Inner regularity of Borel laws on ℝ<sup>d</sup> supplies compact subsets inside cylinders, which turns finite additivity into countable additivity via compactness so Carathéodory extension finishes the construction (our own).

**Wikipedia:** [Kolmogorov extension theorem](https://en.wikipedia.org/wiki/Kolmogorov_extension_theorem). It says: “provided that the above consistency conditions hold, there exists a (unique) measure ν on (ℝ<sup>n</sup>)<sup>T</sup> with marginals ν<sub>t<sub>1</sub>…t<sub>k</sub></sub> for any finite collection of times t<sub>1</sub>…t<sub>k</sub>.”

**Sources:**

- A. N. Kolmogorov, Grundbegriffe der Wahrscheinlichkeitsrechnung, Springer (1933)
- O. Kallenberg, Foundations of Modern Probability, 3rd ed., Springer (2021)

### Localizing by stopping times makes local martingales closed under Itô integrals

**Remember:** Requiring M stopped at τ<sub>n</sub> ↑ ∞ to be a martingale removes global integrability traps so stochastic integrals stay closed.

*Makes the theorem clean to state or prove.* Rank \#877. MSC 60G44 (Martingales with continuous parameter), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An adapted càdlàg process M is a local martingale if there exists a nondecreasing sequence of stopping times τ<sub>n</sub> → ∞ almost surely such that each stopped process M<sup>τ<sub>n</sub></sup> is a true uniformly integrable martingale.

**Problem.** Every stochastic integral of a locally bounded predictable process against a local martingale is again a local martingale, and every continuous local martingale bounded from below is a supermartingale.

**How the definition helps.** True martingales can lose integrability after stochastic integration or nonlinear Itô transformations (such as 1/‖B<sub>t</sub>‖ in ℝ³), breaking closure (our own). Localizing along stopping times τ<sub>n</sub> tames explosive excursions without altering local path dynamics, and Fatou's lemma turns bounded-below local martingales into supermartingales in one line (our own).

**Wikipedia:** [Local martingale](https://en.wikipedia.org/wiki/Local_martingale). It says: “Every martingale is a local martingale; every bounded local martingale is a martingale; in particular, every local martingale that is bounded from below is a supermartingale.”

**Sources:**

- K. Itô and S. Watanabe, Transformation of Markov processes by multiplicative functionals, Ann. Inst. Fourier 15 (1965), 13–30
- D. Revuz and M. Yor, Continuous Martingales and Brownian Motion, 3rd ed., Springer (1999)

### Quadratic variation lets Lévy characterize Brownian motion among martingales

**Remember:** Tracking squared-increment sums \[M\]<sub>t</sub> pins down Brownian motion as the unique continuous local martingale with \[M\]<sub>t</sub> = t.

*Makes the theorem clean to state or prove.* Rank \#2154. MSC 60G44 (Martingales with continuous parameter), 60H05, 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The quadratic variation \[M\]ₜ of a continuous local martingale M is the sum of its squared increments over \[0,t\]. Precisely, it is the limit in probability along deterministic partitions whose mesh tends to zero.

**Problem.** Lévy's characterization: a continuous local martingale starting at 0 with quadratic variation t at time t is a standard Brownian motion. No Gaussian assumption is made.

**How the definition helps.** With \[M\]ₜ = t, Itô’s formula makes exp(iuMₜ + u²t/2) a local martingale for each real u, bounded on finite intervals and so a true martingale (our own). Conditioning at an earlier time then gives each increment the Gaussian characteristic function, independent of the past (our own).

**Wikipedia:** [Wiener process](https://en.wikipedia.org/wiki/Wiener_process). It says: “A continuous (local) martingale W with W₀ = 0 is a Wiener process if and only if its quadratic variation is \[W, W\]ₜ = t”

**Sources:**

- [H. Kunita and S. Watanabe, On Square Integrable Martingales, Nagoya Mathematical Journal 30 (1967)](https://doi.org/10.1017/S0027763000012484)

### Semimartingales are precisely the good integrators

**Remember:** Testing boundedness of ∫ H dX over simple predictable \|H\| ≤ 1 singles out exactly local martingales plus finite variation.

*True by definition.* Rank \#3184. MSC 60G48 (Generalizations of martingales), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An adapted càdlàg process X is a good integrator if integrals against X of simple predictable integrands bounded by one stay bounded in probability. This must hold over \[0,t\] for each finite time t. A semimartingale is an adapted càdlàg process that is a local martingale plus an adapted process of locally finite variation.

**Problem.** By the Bichteler–Dellacherie theorem, an adapted càdlàg process is a semimartingale if and only if it is a good integrator. So semimartingales are the largest class of integrators for which the stochastic integral has this continuity.

**How the definition helps.** The good-integrator definition puts the continuity of the integral, which is what extends it to general integrands, into the definition itself (our own reading). The Bichteler–Dellacherie theorem is the hard step: this continuity forces the decomposition into a local martingale and a finite-variation part.

**Wikipedia:** [Semimartingale](https://en.wikipedia.org/wiki/Semimartingale). It says: “Semimartingales are "good integrators", forming the largest class of processes with respect to which the Itô integral and the Stratonovich integral can be defined.”

**Sources:**

- [Bichteler, K. (1981). Stochastic integration and Lᵖ-theory of semimartingales. Annals of Probability 9, 49–89.](https://doi.org/10.1214/aop/1176994509)

### Semimartingales survive every absolutely continuous change of measure

**Remember:** Splitting into local martingale plus finite-variation drift is preserved under Q ≪ P, giving Girsanov's drift shift cleanly.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4763. MSC 60G48 (Generalizations of martingales), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A semimartingale is an adapted càdlàg process that is a local martingale, the noise, plus an adapted process of finite variation, the drift. Finite variation is required on every bounded time interval. A measure Q is absolutely continuous with respect to P if every P-null event is Q-null.

**Problem.** If Q is absolutely continuous with respect to P, then every P-semimartingale is a Q-semimartingale. For Brownian motion, Girsanov's theorem gives the explicit new drift.

**How the definition helps.** Under Q, the local martingale part becomes a Q-local martingale plus a finite-variation correction, so the noise-plus-drift split survives (our own). For Brownian motion, Girsanov's theorem gives this correction as an explicit drift (our own).

**Wikipedia:** [Girsanov theorem](https://en.wikipedia.org/wiki/Girsanov_theorem). It says: “if Q is a measure being absolutely continuous with respect to P, then every P-semimartingale is also a Q-semimartingale.”

**Sources:**

- [I. V. Girsanov, On Transforming a Certain Class of Stochastic Processes by Absolutely Continuous Substitution of Measures, Theory of Probability and Its Applications 5 (1960)](https://doi.org/10.1137/1105027)

### The Skorokhod J₁ metric makes càdlàg path space Polish

**Remember:** Allowing tiny time warps λ<sub>n</sub> → id before measuring uniform distance lets jump times jitter and makes D\[0, 1\] Polish.

*Makes the theorem clean to state or prove.* Rank \#559. MSC 60G17 (Sample path properties), 60F17, 60B10. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A càdlàg path on \[0,1\] is right-continuous before 1 and has a left limit at every positive time. Paths xₙ converge to x in the Skorokhod J₁ sense if, after a small change of clock, they are uniformly close to x. Precisely, increasing homeomorphisms λₙ of \[0,1\] must exist with λₙ → identity and xₙ ∘ λₙ → x, both uniformly.

**Problem.** With the Skorokhod topology, the space of càdlàg paths is Polish, that is separable with a complete compatible metric. So Prokhorov's theorem and tightness criteria apply, and limit theorems for processes with jumps can be stated as weak convergence on this space.

**How the definition helps.** The change of clock lets jumps at nearby times become close, while under uniform distance the distinct step paths 1\_\[t,1\] stay one unit apart (our own). Skorokhod’s metrization theorem gives the J₁ topology a complete separable metric, so Prokhorov’s theorem applies (our own).

**Wikipedia:** [Càdlàg](https://en.wikipedia.org/wiki/C%C3%A0dl%C3%A0g), [Stochastic process](https://en.wikipedia.org/wiki/Stochastic_process). It says: “Skorokhod space can be assigned a topology that intuitively allows us to "wiggle space and time a bit" (whereas the traditional topology of uniform convergence only allows us to "wiggle space a bit").”

**Sources:**

- [A. V. Skorokhod, Limit Theorems for Stochastic Processes, Theory of Probability and Its Applications 1 (1956)](https://doi.org/10.1137/1101022)

### Running time by quadratic variation turns continuous martingales into Brownian motion

**Remember:** Time-changing a continuous local martingale by T<sub>t</sub> = inf{s : ⟨M⟩<sub>s</sub> &gt; t} sets its variation to t, giving Brownian motion.

*Makes the theorem clean to state or prove.* Rank \#6014. MSC 60G44 (Martingales with continuous parameter), 60H05, 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The quadratic variation ⟨M⟩ of a continuous local martingale M from zero is a continuous adapted increasing process from zero. It is the one that makes M² − ⟨M⟩ a local martingale. The clock time Tₜ = inf{s ≥ 0 ∣ ⟨M⟩ₛ &gt; t}, with inf ∅ = ∞, is the first time ⟨M⟩ passes t.

**Problem.** Let M be a continuous local martingale with M₀ = 0 whose quadratic variation ⟨M⟩ tends to infinity. Then Bₜ, the value of M at time Tₜ, is a Brownian motion, and M at time t equals B at time ⟨M⟩ₜ.

**How the definition helps.** Run on this clock, M has quadratic variation exactly t at time t, so Lévy’s characterization makes it Brownian. The condition that ⟨M⟩ tends to infinity makes every Tₜ finite; without it one may need to enlarge the probability space. B is Brownian for the time-changed filtration, not for the original one.

**Wikipedia:** [Dubins–Schwarz theorem](https://en.wikipedia.org/wiki/Dubins%E2%80%93Schwarz_theorem). It says: “the Dubins–Schwarz theorem (or Dambis–Dubins–Schwarz theorem) is a theorem that says all continuous local martingales and martingales are time-changed Brownian motions.”

**Sources:**

- [L. E. Dubins and G. Schwarz, On Continuous Martingales, Proceedings of the National Academy of Sciences 53 (1965)](https://doi.org/10.1073/pnas.53.5.913)

### Terminal expectations control the whole running maximum of a submartingale

**Remember:** Optional stopping at the first crossing of λ makes P(sup<sub>t≤T</sub> X<sub>t</sub> ≥ λ) ≤ E\[X<sub>T</sub><sup>+</sup>\]/λ and bounds ‖X<sup>\*‖</sup><sub>p</sub> by p/(p−1) ‖X<sub>T</sub>‖<sub>p</sub>.

*True by definition.* Rank \#4555. MSC 60G44 (Martingales with continuous parameter), 60G42. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a nonnegative right-continuous submartingale (X<sub>t</sub>)<sub>0 ≤ t ≤ T</sub>, its running maximum is X<sup>\*T</sup> = sup{0 ≤ t ≤ T} X<sub>t</sub>.

**Problem.** Doob's maximal inequalities: λ P(X<sup>\*</sup><sub>T</sub> ≥ λ) ≤ E\[X<sub>T</sub> 1<sub>X<sup>\*</sup><sub>T</sub> ≥ λ</sub>\] ≤ E\[X<sub>T</sub>\] for all λ &gt; 0, and for p &gt; 1, ‖X<sup>\*</sup><sub>T</sub>‖<sub>p</sub> ≤ (p/(p − 1)) ‖X<sub>T</sub>‖<sub>p</sub>.

**How the definition helps.** Splitting at the first hitting time τ of \[λ, ∞) puts the submartingale upward drift on the terminal side E\[X<sub>T</sub> \| F\_τ\] ≥ X\_τ ≥ λ, proving the tail bound in two lines; integrating the tail bound by Fubini and Hölder yields the L<sup>p</sup> inequality (our own).

**Wikipedia:** [Doob's martingale inequality](https://en.wikipedia.org/wiki/Doob%27s_martingale_inequality). It says: “It gives a bound on the probability that a submartingale exceeds any given value over a given interval of time. By bounding the running maximum of a stochastic process using only its terminal expectation, it provides a powerful tool for analyzing the extreme behaviors of sample paths.”

**Sources:**

- D. Revuz &amp; M. Yor, Continuous Martingales and Brownian Motion (1999)

### Every Brownian-filtration martingale is a unique Itô integral

**Remember:** Generating the filtration by Brownian motion makes every L² martingale equal M<sub>0</sub> + ∫ H<sub>s</sub> dB<sub>s</sub> for a unique predictable H.

*Makes the theorem clean to state or prove.* Rank \#7141. MSC 60G44 (Martingales with continuous parameter), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A filtration satisfies the predictable representation property with respect to Brownian motion B if every local martingale M admits a predictable process H with M<sub>t</sub> = M<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> H<sub>s</sub> dB<sub>s</sub>.

**Problem.** Itô's martingale representation theorem: in the augmented natural filtration of Brownian motion, every square-integrable martingale is a unique Itô integral M<sub>t</sub> = E\[M<sub>0</sub>\] + ∫<sub>0</sub><sup>t</sup> H<sub>s</sub> dB<sub>s</sub> with E\[∫ H<sub>s</sub>² ds\] &lt; ∞.

**How the definition helps.** Because the stochastic exponentials ℰ(∫ f dB) span a dense subspace of L²(F<sub>T</sub>) and each is trivially an Itô integral of itself, the Itô isometry extends the representation to all of L²; the hard work is proving totality of the exponential martingales (our own).

**Wikipedia:** [Martingale representation theorem](https://en.wikipedia.org/wiki/Martingale_representation_theorem). It says: “In probability theory, the martingale representation theorem states that a random variable with finite variance that is measurable with respect to the filtration generated by a Brownian motion can be written in terms of an Itô integral with respect to this Brownian motion.”

**Sources:**

- I. Karatzas &amp; S. E. Shreve, Brownian Motion and Stochastic Calculus (1991)

### Markov kernels build infinite dependent processes without topology

**Remember:** Stepwise measurable transition kernels build a unique infinite path law via Ionescu–Tulcea without topology.

*Makes the theorem clean to state or prove.* Rank \#4523. MSC 60G05 (Foundations of stochastic processes), 28A35, 60J05. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov kernel from E to F assigns to each point x of E a probability measure K(x,·) on F. Each map x ↦ K(x,A), for measurable A ⊆ F, must be measurable. With E the space of past histories, it gives the next step’s law given the past.

**Problem.** Given a starting law and Markov kernels on arbitrary measurable spaces, a unique probability measure on the infinite product has finite-dimensional laws built step by step from the kernels. This constructs Markov chains and Markov decision processes on any state space.

**How the definition helps.** Iterated integration of the kernels gives consistent finite-dimensional laws, and the Ionescu–Tulcea theorem extends them uniquely to the product σ-algebra (our own). Unlike Kolmogorov’s extension theorem, it needs no topology on the spaces (our own).

**Wikipedia:** [Ionescu-Tulcea theorem](https://en.wikipedia.org/wiki/Ionescu-Tulcea_theorem), [Kolmogorov extension theorem](https://en.wikipedia.org/wiki/Kolmogorov_extension_theorem). It says: “In particular, the individual events may be independent or dependent with respect to each other. Thus, the statement goes beyond the mere existence of countable product measures.”

**Sources:** none listed.

### Covariance eigenfunctions give optimal uncorrelated Karhunen–Loève expansions

**Remember:** Expanding a process in Mercer covariance eigenfunctions gives uncorrelated scores with optimal L² truncation error.

*Makes the theorem clean to state or prove.* Rank \#4573. MSC 60G12 (General second-order stochastic processes), 45C05, 45R05. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a centered mean-square continuous process X<sub>t</sub> on \[a, b\] with covariance kernel K(s, t) = E\[X<sub>s</sub> X<sub>t</sub>\], the Karhunen–Loève basis consists of the orthonormal eigenfunctions e<sub>k</sub> of the integral operator f ↦ ∫ K(·, t) f(t) dt.

**Problem.** Kosambi–Karhunen–Loève theorem: X<sub>t</sub> = ∑<sub>k</sub> Z<sub>k</sub> e<sub>k</sub>(t) converges uniformly in L², the random coefficients Z<sub>k</sub> = ∫ X<sub>t</sub> e<sub>k</sub>(t) dt are pairwise uncorrelated with variances λ<sub>k</sub>, and any finite truncation minimizes total mean-square error among all orthonormal bases.

**How the definition helps.** Diagonalizing the positive self-adjoint covariance kernel forces E\[Z<sub>j</sub> Z<sub>k</sub>\] = λ<sub>k</sub> δ<sub>jk</sub> automatically; the hard work is Mercer's theorem ensuring uniform convergence of the eigenfunction expansion of K (our own).

**Wikipedia:** [Kosambi–Karhunen–Loève theorem](https://en.wikipedia.org/wiki/Kosambi%E2%80%93Karhunen%E2%80%93Lo%C3%A8ve_theorem). It says: “In the theory of stochastic processes, the Karhunen–Loève theorem, also known as the Kosambi–Karhunen–Loève theorem (named after Damodar Dharmananda Kosambi, Kari Karhunen and Michel Loève) states that a stochastic process can be represented as an infinite linear combination of orthogonal functions, analogous to a Fourier series representation of a function on a bounded interval. The importance of the Karhunen–Loève theorem is that it yields the best such basis in the sense that it minimizes the total mean squared error.”

**Sources:**

- R. Ash &amp; M. Gardner, Topics in Stochastic Processes (1975)

### Permutation-invariant laws are mixtures of i.i.d. laws (De Finetti)

**Remember:** An infinite sequence whose joint law ignores finite permutations must be conditionally i.i.d. given a random law.

*Makes the theorem clean to state or prove.* Rank \#7413. MSC 60G09 (Exchangeability for stochastic processes). arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An infinite sequence of random variables X<sub>1</sub>, X<sub>2</sub>, … is exchangeable if, for every finite permutation π of indices, (X<sub>π(1)</sub>, X<sub>π(2)</sub>, …) has the same joint distribution as (X<sub>1</sub>, X<sub>2</sub>, …).

**Problem.** De Finetti's theorem states that an infinite exchangeable sequence taking values in a standard Borel space is a unique mixture of i.i.d. sequences—equivalently, conditionally i.i.d. given its tail σ-algebra.

**How the definition helps.** Invariance under arbitrarily far-out swaps forces any finite block to have the same conditional law given the tail as when shifted into the distant tail (our own). Conditioning on the empirical limit measure decouples distinct coordinates, turning symmetry alone into conditional independence (our own).

**Wikipedia:** [De Finetti's theorem](https://en.wikipedia.org/wiki/De_Finetti%27s_theorem), [Exchangeable random variables](https://en.wikipedia.org/wiki/Exchangeable_random_variables). It says: “A sequence of random variables is called exchangeable if the joint distribution of the sequence is unchanged by any permutation of a finite set of indices.”

**Sources:**

- B. de Finetti, Funzione caratteristica di un fenomeno aleatorio, Atti R. Accad. Naz. Lincei Mem. 4 (1931), 251–299
- E. Hewitt and L. J. Savage, Symmetric measures on Cartesian products, Trans. Amer. Math. Soc. 80 (1955), 470–501

### Generating predictability from left-continuous processes prevents peeking at jumps

**Remember:** Generating predictability from left-continuous adapted processes makes integrands and compensators unambiguous.

*Rules out counterexamples.* Rank \#4907. MSC 60G07 (General theory of stochastic processes), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A process is predictable if it is measurable with respect to the predictable σ-algebra on \[0, ∞) × Ω, the smallest σ-algebra making all adapted left-continuous processes measurable.

**Problem.** Every semimartingale stochastic integral is well defined for locally bounded predictable integrands, and every increasing integrable process has a unique predictable compensator (Doob–Meyer).

**How the definition helps.** Left-continuity evaluates an integrand at t− just before any jump at t, forbidding insider knowledge of jump sizes while closing under pointwise limits; the hard work is proving the monotone class theorem and uniqueness of predictable projections (our own).

**Wikipedia:** [Predictable process](https://en.wikipedia.org/wiki/Predictable_process). It says: “In stochastic analysis, a part of the mathematical theory of probability, a predictable process is a stochastic process whose value is knowable at a prior time. The predictable processes form the smallest class that is closed under taking limits of sequences and contains all adapted left-continuous processes.”

**Sources:**

- P. E. Protter, Stochastic Integration and Differential Equations (2005)

### Positive-definite covariances turn stationary L² processes into spectral measures

**Remember:** Positive-definite autocovariance R(h) = E\[X<sub>t+h</sub> X̄<sub>t</sub>\] guarantees a unique finite spectral measure by Bochner.

*True by definition.* Rank \#4860. MSC 60G12 (General second-order stochastic processes), 60G10, 42A82. arXiv math.PR, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The autocovariance function R(h) = E\[X<sub>t+h</sub> X̄<sub>t</sub>\] of a wide-sense stationary mean-square continuous process is continuous and positive definite: ∑ c<sub>j</sub> c̄<sub>k</sub> R(t<sub>j</sub> − t<sub>k</sub>) = E\[\|∑ c<sub>j</sub> X<sub>t<sub>j</sub></sub>\|²\] ≥ 0.

**Problem.** Bochner–Herglotz spectral theorem: R(h) = ∫ e<sup>ihλ</sup> dμ(λ) for a unique finite positive Borel spectral measure μ, inducing an isometric spectral representation X<sub>t</sub> = ∫ e<sup>itλ</sup> dZ(λ) against an orthogonal-increment process.

**How the definition helps.** Nonnegativity of every linear combination's variance automatically forces R to be positive definite, plugging directly into Bochner's theorem to lift time shifts to multiplication by e<sup>itλ</sup>; the hard work is proving Bochner's representation via Krein–Milman or GNS (our own).

**Wikipedia:** [Bochner's theorem](https://en.wikipedia.org/wiki/Bochner%27s_theorem). It says: “In mathematics, Bochner's theorem (named for Salomon Bochner) characterizes the Fourier-Stieltjes transform of a positive finite Borel measure on the real line. More generally in harmonic analysis, Bochner's theorem asserts that under Fourier transform a continuous positive-definite function on a locally compact abelian group corresponds to a finite positive measure on the Pontryagin dual group.”

**Sources:**

- J. L. Doob, Stochastic Processes (1953)

### Gaussian isoperimetry concentrates every Gaussian process supremum (Borell–TIS)

**Remember:** The supremum of any bounded centered Gaussian process concentrates around its mean with variance ≤ σ²<sub>T</sub> = sup<sub>t</sub> E\[X<sub>t</sub>²\].

*Makes the theorem clean to state or prove.* Rank \#9031. MSC 60G15 (Gaussian processes), 60E15. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an a.s. bounded centered Gaussian process (X<sub>t</sub>)<sub>t ∈ T</sub>, define its supremum ‖X‖T = sup{t ∈ T} X<sub>t</sub> and maximum pointwise variance σ<sub>T</sub>² = sup<sub>t ∈ T</sub> E\[X<sub>t</sub>²\].

**Problem.** Borell–TIS inequality: P(‖X‖<sub>T</sub> − E\[‖X‖<sub>T</sub>\] ≥ u) ≤ exp(−u² / (2 σ<sub>T</sub>²)) for all u &gt; 0, regardless of the size or geometry of the index set T.

**How the definition helps.** Viewing X<sub>t</sub> = ⟨g, v<sub>t</sub>⟩ makes sup<sub>t</sub> X<sub>t</sub> a σ<sub>T</sub>-Lipschitz function of a standard Gaussian vector, so Gaussian isoperimetry immediately gives sub-Gaussian concentration with parameter σ<sub>T</sub>²; the hard work is proving that half-spaces minimize Gaussian boundary measure (our own).

**Wikipedia:** [Borell–TIS inequality](https://en.wikipedia.org/wiki/Borell%E2%80%93TIS_inequality). It says: “In mathematics and probability, the Borell–TIS inequality is a result bounding the probability of a deviation of the uniform norm of a centered Gaussian stochastic process above its expected value. The inequality has been described as "the single most important tool in the study of Gaussian processes.”

**Sources:**

- R. J. Adler &amp; J. E. Taylor, Random Fields and Geometry (2007)

### Continuous paths make Brownian modifications indistinguishable

**Remember:** Requiring a.s. continuous paths upgrades equality on rationals to equality everywhere, making Wiener measure unique.

*Makes the theorem clean to state or prove.* Rank \#1686. MSC 60G17 (Sample path properties), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Brownian motion starts at zero, has independent centered Gaussian increments with variance equal to elapsed time, and has continuous paths almost surely. Two processes are modifications of each other if they agree almost surely at each fixed time. They are indistinguishable if they agree at all times outside one null set.

**Problem.** Any two almost surely continuous modifications of the same process are indistinguishable, so the continuous version is unique up to a null set. The law of Brownian motion is therefore one measure, Wiener measure, on the space of continuous paths.

**How the definition helps.** Two modifications agree at all rational times outside one null set, and continuous paths that agree on the rationals agree everywhere (our own). Evaluations at rational times generate the Borel σ-algebra on continuous path space, so the finite-dimensional laws fix Wiener measure (our own).

**Wikipedia:** [Wiener process](https://en.wikipedia.org/wiki/Wiener_process), [Stochastic process](https://en.wikipedia.org/wiki/Stochastic_process), [Kolmogorov continuity theorem](https://en.wikipedia.org/wiki/Kolmogorov_continuity_theorem). It says: “Pre-Brownian motions do not necessarily have continuous paths, but by Kolmogorov's continuity criterion, there exists a modification of W̃ that does. Therefore, the Wiener process W can be defined as a pre-Brownian motion that has continuous paths.”

**Sources:**

- [N. Wiener, Differential-Space, Journal of Mathematics and Physics 2 (1923)](https://doi.org/10.1002/sapm192321131)

### One infinite Hellinger product decides product-measure equivalence (Kakutani)

**Remember:** Computing the Hellinger affinity ρ<sub>n</sub> = ∫ √(dμ<sub>n</sub> dν<sub>n</sub>) turns product-measure equivalence into the single test ∏ ρ<sub>n</sub> &gt; 0.

*Makes the theorem clean to state or prove.* Rank \#8385. MSC 60G30 (Continuity and singularity of induced measures), 28A35. arXiv math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Hellinger affinity between two equivalent probability measures μ<sub>n</sub> and ν<sub>n</sub> is ρ<sub>n</sub> = ∫ √(dν<sub>n</sub> / dμ<sub>n</sub>) dμ<sub>n</sub> ∈ (0, 1\].

**Problem.** Kakutani's dichotomy theorem: countable products ∏ μ<sub>n</sub> and ∏ ν<sub>n</sub> of mutually equivalent measures are either globally equivalent or mutually singular, and they are equivalent if and only if ∏<sub>n=1</sub><sup>∞</sup> ρ<sub>n</sub> &gt; 0.

**How the definition helps.** Because the Radon–Nikodym likelihood ratio M<sub>n</sub> = ∏<sub>k=1</sub><sup>n</sup> (dν<sub>k</sub>/dμ<sub>k</sub>) is a positive martingale whose square root has mean ∏<sub>k=1</sub><sup>n</sup> ρ<sub>k</sub>, Kolmogorov's 0–1 law forces the limit to be a.s. positive or a.s. zero; the hard work is upgrading √M<sub>n</sub> L²-convergence to uniform integrability of M<sub>n</sub> (our own).

**Wikipedia:** [Kakutani's theorem (measure theory)](https://en.wikipedia.org/wiki/Kakutani%27s_theorem_%28measure_theory%29). It says: “In measure theory, a branch of mathematics, Kakutani's theorem is a fundamental result on the equivalence or mutual singularity of countable product measures. It gives an "if and only if" characterisation of when two such measures are equivalent, and hence it is extremely useful when trying to establish change-of-measure formulae for measures on function spaces.”

**Sources:**

- D. Williams, Probability with Martingales (1991)

### Feldman–Hájek forbids partial overlap between infinite-dimensional Gaussian laws

**Remember:** Any two Gaussian laws on a locally convex space are either mutually equivalent or mutually singular (Feldman–Hájek).

*Rules out counterexamples.* Rank \#9254. MSC 60G30 (Continuity and singularity of induced measures), 60G15, 60B11. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two measures μ and ν are mutually equivalent (μ \~ ν) if they share the exact same null sets, and mutually singular (μ ⊥ ν) if they concentrate on disjoint measurable sets.

**Problem.** Feldman–Hájek dichotomy: any two Gaussian measures μ and ν on a locally convex space are either mutually equivalent or mutually singular; on a Hilbert space, equivalence holds iff their means differ by a Cameron–Martin vector and C\_μ<sup>−1/2</sup> C\_ν C\_μ<sup>−1/2</sup> − I is Hilbert–Schmidt.

**How the definition helps.** Simultaneous diagonalization of covariance operators reduces Gaussian comparison to independent 1D normal products, where Kakutani's dichotomy leaves only all-or-nothing equivalence; the hard work is proving the Hilbert–Schmidt criterion and handling non-Hilbert spaces (our own).

**Wikipedia:** [Feldman–Hájek theorem](https://en.wikipedia.org/wiki/Feldman%E2%80%93H%C3%A1jek_theorem). It says: “In probability theory, the Feldman–Hájek theorem or Feldman–Hájek dichotomy is a fundamental result in the theory of Gaussian measures. It states that two Gaussian measures μ and ν on a locally convex space X are either equivalent measures or else mutually singular: there is no possibility of an intermediate situation in which, for example, μ has a density with respect to ν but not vice versa.”

**Sources:**

- V. I. Bogachev, Gaussian Measures (1998)

### Graph Markov separation forces strictly positive random fields into Gibbs cliques

**Remember:** Requiring each site to depend only on graph neighbors forces strictly positive fields to factor over cliques (Hammersley).

*True by definition.* Rank \#6932. MSC 60G60 (Random fields), 60K35. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov random field on an undirected graph G is a collection of random variables indexed by vertices of G such that every vertex is conditionally independent of all non-neighbors given its graph neighborhood.

**Problem.** Hammersley–Clifford theorem: a strictly positive probability distribution on a finite graph satisfies the Markov property if and only if it is a Gibbs measure whose density factorizes as a product of positive potentials over the cliques of G.

**How the definition helps.** Positivity lets one take log-densities and apply Möbius inversion over subsets of vertices, where conditional independence kills every potential supported on a non-clique pair; the hard work is checking the converse global Markov property from clique factorization (our own).

**Wikipedia:** [Hammersley–Clifford theorem](https://en.wikipedia.org/wiki/Hammersley%E2%80%93Clifford_theorem). It says: “It states that a probability distribution that has a strictly positive mass or density satisfies one of the Markov properties with respect to an undirected graph G if and only if it is a Gibbs random field, that is, its density can be factorized over the cliques (or complete subgraphs) of the graph.”

**Sources:**

- G. Grimmett, Probability on Graphs (2018)

### Modifications let Kolmogorov's criterion produce continuous Brownian paths

**Remember:** Allowing a modification agreeing a.s. at each fixed t lets dyadic moment bounds produce an a.s. continuous path version.

*Makes the theorem clean to state or prove.* Rank \#7990. MSC 60G17 (Sample path properties), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A modification (or version) of a process X is a process X̃ with X̃ₜ = Xₜ with probability 1 at each fixed time t. It has the same finite-dimensional laws as X, which are all a moment bound can see, but its paths can look very different.

**Problem.** Let X take values in a complete separable metric space on a compact time interval, with E\[d(Xₜ,Xₛ)ᵅ\] ≤ K\|t−s\|¹⁺ᵝ for all s,t and some α,β,K &gt; 0. Then X has a modification with Hölder paths of every positive order below β/α, which gives Brownian motion a continuous version.

**How the definition helps.** Moment bounds see only finitely many times at once, so they cannot control the paths of X, only of some modification. For U uniform on \[0, 1\], let Xₜ be 1 when t = U and 0 otherwise (our own example). Every path is discontinuous, yet X is a modification of the zero process.

**Wikipedia:** [Kolmogorov continuity theorem](https://en.wikipedia.org/wiki/Kolmogorov_continuity_theorem). It says: “a stochastic process that satisfies certain constraints on the moments of its increments will be continuous (or, more precisely, have a "continuous version").”

**Sources:** none listed.

### Count-defined Poisson point processes are closed under superposition

**Remember:** Defining a Poisson process by independent Poisson(Λ(A)) counts makes adding independent processes sum Λ immediately.

*True by definition.* Rank \#2891. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)). arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Poisson point process with mean measure Λ is described by its counts: a random counting measure N whose counts on disjoint measurable sets are independent. Each count N(A) is Poisson with mean Λ(A) if this is finite, and is infinite almost surely otherwise.

**Problem.** Superpose independent Poisson point processes by adding their counting measures on the same space. If the sum of their mean measures is finite on bounded sets, the result is Poisson with that summed mean measure.

**How the definition helps.** With counts as the definition, superposition adds independent Poisson counts, and a sum of independent Poisson variables is Poisson with the summed mean (our own explanation). Counts on disjoint sets come from separate independent groups of variables, so they stay independent (our own explanation). A waiting-time definition would need the memoryless property of exponential waits instead (our own comparison).

**Wikipedia:** [Poisson point process](https://en.wikipedia.org/wiki/Poisson_point_process). It says: “will also be a Poisson point process with mean measure”

**Paper or page:** [Sum of Independent Poisson Random Variables is Poisson](https://proofwiki.org/wiki/Sum_of_Independent_Poisson_Random_Variables_is_Poisson). It says: “Then their sum X + Y is distributed: X + Y ∼ Poisson(λ₁ + λ₂)”

**Sources:**

- [J. F. C. Kingman, Poisson Processes, Oxford University Press (1992)](https://doi.org/10.1093/oso/9780198536932.001.0001)

### The stopping-time σ-algebra makes the strong Markov property statable

**Remember:** Collecting events A with A ∩ {τ ≤ t} ∈ 𝓕<sub>t</sub> defines all information up to a random time τ, letting Markov restart at τ.

*Makes the theorem clean to state or prove.* Rank \#1890. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 60J25. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stopping time τ is a random time with each event {τ ≤ t} in Fₜ, the σ-algebra of events known at time t. The σ-algebra at τ holds the events known by time τ. These are the events A for which A ∩ {τ ≤ t} is in Fₜ, for every t.

**Problem.** Brownian motion has the strong Markov property for its usual augmented natural filtration. Its increments after any almost surely finite stopping time τ form a Brownian motion independent of the σ-algebra at τ.

**How the definition helps.** This σ-algebra names the past that the future increments must be independent of, so the strong Markov property can be stated (our own). The strong Markov theorem for Brownian motion proves the independence and the Brownian law of the increments (our own).

**Wikipedia:** [Markov property](https://en.wikipedia.org/wiki/Markov_property), [Stopping time](https://en.wikipedia.org/wiki/Stopping_time). It says: “The term strong Markov property is similar to the Markov property, except that the meaning of "present" is defined in terms of a random variable known as a stopping time.”

**Sources:**

- [G. A. Hunt, Some theorems concerning Brownian motion, Transactions of the American Mathematical Society 81 (1956)](https://doi.org/10.1090/S0002-9947-1956-0079377-3)
- [E. B. Dynkin and A. A. Yushkevich, Strong Markov Processes, Theory of Probability and Its Applications 1 (1956)](https://doi.org/10.1137/1101012)

### Stationary independent increments match Lévy processes to infinitely divisible laws

**Remember:** Splitting \[0, 1\] into n equal steps makes X<sub>1</sub> a sum of n i.i.d. parts, pairing Lévy processes with infinitely divisible laws.

*Makes the theorem clean to state or prove.* Rank \#5515. MSC 60G51 (Processes with independent increments; Lévy processes), 60E07. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Lévy process starts at 0, is continuous in probability, and has independent stationary increments. So increments over disjoint steps of equal length are independent copies of one another. A law is infinitely divisible if, for each n, it is the law of a sum of n independent identically distributed variables.

**Problem.** Lévy processes correspond one to one, in law, with infinitely divisible distributions, through the law of X at time 1. The Lévy–Khintchine formula describes them all by a drift, a Gaussian part and a jump measure.

**How the definition helps.** Splitting \[0,1\] into n equal intervals writes X₁ as a sum of n independent increments with the same law, so its law is infinitely divisible (our own). For the converse and uniqueness in law, the Lévy–Khintchine formula and the existence theorem for Lévy processes do the work (our own).

**Wikipedia:** [Lévy process](https://en.wikipedia.org/wiki/L%C3%A9vy_process). It says: “Conversely, for each infinitely divisible probability distribution F, there is a Lévy process X such that the law of X₁ is given by F.”

**Sources:**

- [K. Itô, On stochastic processes (I) (Infinitely divisible laws of probability), Japanese Journal of Mathematics 18 (1941)](https://doi.org/10.4099/jjm1924.18.0_261)

### Germ σ-algebra triviality forces 0–1 initial path behavior (Blumenthal)

**Remember:** The germ σ-algebra F<sub>0+</sub> = ⋂<sub>t&gt;0</sub> F<sub>t</sub> is independent of itself for Feller processes, forcing P(A) ∈ {0, 1}.

*True by definition.* Rank \#8999. MSC 60G17 (Sample path properties), 60F20, 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The germ σ-algebra of a filtration (F<sub>t</sub>) at time zero is F<sub>0+</sub> = ⋂<sub>t &gt; 0</sub> F<sub>t</sub>, recording all events decided in an arbitrarily short time after t = 0.

**Problem.** Blumenthal's zero–one law: for Brownian motion (and any right-continuous Feller process) started at a deterministic point x, every event in F<sub>0+</sub> has probability 0 or 1 — implying Brownian motion hits both (0, ∞) and (−∞, 0) immediately.

**How the definition helps.** By the Markov property and right-continuity, any A ∈ F<sub>0+</sub> is independent of future increments over \[ε, ∞) for every ε &gt; 0, hence independent of F<sub>∞</sub> ⊇ F<sub>0+</sub>, giving P(A) = P(A)²; the hard work is upgrading the Markov property from F<sub>t</sub> to F<sub>t+</sub> using Feller continuity (our own).

**Wikipedia:** [Blumenthal's zero–one law](https://en.wikipedia.org/wiki/Blumenthal%27s_zero%E2%80%93one_law). It says: “In the mathematical theory of probability, Blumenthal's zero–one law, named after Robert McCallum Blumenthal, is a statement about the nature of the beginnings of right continuous Feller process. Loosely, it states that any right continuous Feller process on \[0,∞) starting from deterministic point has also deterministic initial movement.”

**Sources:**

- P. Mörters &amp; Y. Peres, Brownian Motion (2010)

### Hurst covariance fixes the unique self-similar stationary-increment Gaussian law

**Remember:** Covariance ½(\|t\|<sup>2H</sup> + \|s\|<sup>2H</sup> − \|t−s\|<sup>2H</sup>) fixes fractional Brownian motion, splitting long memory from antipersistence.

*True by definition.* Rank \#10092. MSC 60G22 (Fractional processes, including fractional Brownian motion), 60G15, 60G18. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fractional Brownian motion B<sub>H</sub> with Hurst index H ∈ (0, 1) is the centered continuous Gaussian process starting at 0 with covariance E\[B<sub>H</sub>(t) B<sub>H</sub>(s)\] = ½(\|t\|<sup>2H</sup> + \|s\|<sup>2H</sup> − \|t − s\|<sup>2H</sup>).

**Problem.** Up to scale, B<sub>H</sub> is the unique centered H-self-similar Gaussian process with stationary increments; it recovers Brownian motion at H = ½, exhibits long-range positive correlation for H &gt; ½, and antipersistence for H &lt; ½.

**How the definition helps.** Stationarity of increments forces E\[(X<sub>t</sub> − X<sub>s</sub>)²\] = σ²\|t − s\|<sup>2H</sup> by self-similarity, and the polarization identity 2ab = a² + b² − (a − b)² locks in the exact covariance formula immediately; the hard work is verifying positive definiteness of this kernel for all H ∈ (0, 1) (our own).

**Wikipedia:** [Fractional Brownian motion](https://en.wikipedia.org/wiki/Fractional_Brownian_motion). It says: “fBm is a continuous-time Gaussian process BH(t) on \[0,T\], that starts at zero, has expectation zero for all t in \[0,T\], and has the following covariance function: E\[BH(t),BH(s)\]=12(\|t\|2H+\|s\|2H−\|t−s\|2H), where H is a real number in (0, 1), called the Hurst index or Hurst parameter associated with the fractional Brownian motion.”

**Sources:**

- B. B. Mandelbrot &amp; J. W. Van Ness, Fractional Brownian motions, fractional noises and applications (1968)

### Wold's decomposition splits stationary L² processes into predictable plus MA(∞)

**Remember:** Projecting onto one-step innovations splits every stationary L² series uniquely into a deterministic part and causal MA(∞).

*Makes the theorem clean to state or prove.* Rank \#8653. MSC 60G25 (Prediction theory (aspects of stochastic processes)), 60G10, 47A45. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a discrete-time wide-sense stationary process (X<sub>n</sub>), the innovation at time n is ε<sub>n</sub> = X<sub>n</sub> − Proj(X<sub>n</sub> \| span{X<sub>k</sub> : k &lt; n}), orthogonal to the entire past.

**Problem.** Wold's decomposition theorem: every wide-sense stationary discrete-time process decomposes uniquely as X<sub>n</sub> = V<sub>n</sub> + ∑<sub>k=0</sub><sup>∞</sup> ψ<sub>k</sub> ε<sub>n−k</sub>, an orthogonal sum of a perfectly predictable process V<sub>n</sub> and a causal moving average of white noise.

**How the definition helps.** Because the backward shift acts as a Hilbert-space isometry on the closed linear span of the process, the wandering innovation subspace splits off orthogonal past increments inductively; the hard work is verifying the residual remote-past intersection is linearly deterministic (our own).

**Wikipedia:** [Wold's decomposition](https://en.wikipedia.org/wiki/Wold%27s_decomposition). It says: “In time series analysis, the theorem implies that every stationary discrete-time stochastic process can be decomposed into a pair of uncorrelated processes, one deterministic, and the other being a moving average process.”

**Sources:**

- P. J. Brockwell &amp; R. A. Davis, Time Series: Theory and Methods (1991)

### The Snell envelope solves discrete optimal stopping at its first contact time

**Remember:** Taking the least supermartingale U<sub>n</sub> ≥ Z<sub>n</sub> turns optimal stopping into stopping at the first time U<sub>n</sub> hits the payoff Z<sub>n</sub>.

*True by definition.* Rank \#8100. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 91G20, 62L15. arXiv math.PR, q-fin.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Snell envelope of an adapted integrable reward process (Z<sub>n</sub>) is the smallest supermartingale (U<sub>n</sub>) satisfying U<sub>n</sub> ≥ Z<sub>n</sub> almost surely for every n.

**Problem.** Snell's optimal stopping theorem: U<sub>0</sub> = sup\_τ E\[Z\_τ\] over all bounded stopping times τ, and on a finite horizon the first hitting time τ\* = min{n : U<sub>n</sub> = Z<sub>n</sub>} achieves the optimal expected reward.

**How the definition helps.** Any supermartingale dominating Z upper-bounds E\[Z\_τ\] ≤ E\[U\_τ\] ≤ U<sub>0</sub> by optional stopping, while U remains a martingale strictly before hitting Z so τ\* attains equality; the hard work is constructing U recursively backward via U<sub>n</sub> = max(Z<sub>n</sub>, E\[U<sub>n+1</sub>\|F<sub>n</sub>\]) (our own).

**Wikipedia:** [Snell envelope](https://en.wikipedia.org/wiki/Snell_envelope). It says: “The Snell envelope, used in stochastics and mathematical finance, is the smallest supermartingale dominating a stochastic process. The Snell envelope is named after James Laurie Snell.”

**Sources:**

- G. Peskir &amp; A. Shiryaev, Optimal Stopping and Free-Boundary Problems (2006)

### Subordinators turn random time changes of Brownian motion into jump Lévy processes

**Remember:** A non-decreasing Lévy process (subordinator) time-changes Brownian motion into jump Lévy processes via Laplace exponents.

*True by definition.* Rank \#11083. MSC 60G51 (Processes with independent increments; Lévy processes), 60J55. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A subordinator is an almost-surely non-decreasing real-valued Lévy process T<sub>t</sub>, completely specified by its Laplace exponent ψ(λ) via E\[exp(−λ T<sub>t</sub>)\] = exp(−t ψ(λ)).

**Problem.** Bochner's subordination theorem: composing an independent Brownian motion (or any Lévy process) with a subordinator T<sub>t</sub> produces a new Lévy process whose characteristic exponent is ψ(½ ξ²), generating all symmetric α-stable and variance-gamma processes.

**How the definition helps.** Non-decreasing stationary independent increments preserve both Markovianity and independent increments under time substitution, reducing the subordinated characteristic function to one Laplace-exponent evaluation; the hard work is classifying Bernstein functions ψ via the Lévy–Khintchine formula (our own).

**Wikipedia:** [Subordinator (mathematics)](https://en.wikipedia.org/wiki/Subordinator_%28mathematics%29). It says: “In probability theory, a subordinator is a stochastic process that is non-negative and whose increments are stationary and independent. Subordinators are a special class of Lévy process that play an important role in the theory of local time. In this context, subordinators describe the evolution of time within another stochastic process, the subordinated stochastic process.”

**Sources:**

- J. Bertoin, Lévy Processes (1996)

### Dirichlet finite-partition marginals make random probability priors conjugate

**Remember:** Dirichlet marginals (P(A<sub>i</sub>)) \~ Dir(α H(A<sub>i</sub>)) on every partition make the Dirichlet process conjugate and a.s. discrete.

*True by definition.* Rank \#7064. MSC 60G57 (Random measures), 62G05. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Dirichlet process DP(α, H) with concentration α &gt; 0 and base probability measure H is a random probability measure P such that (P(A₁), …, P(A<sub>k</sub>)) follows Dirichlet(α H(A₁), …, α H(A<sub>k</sub>)) for every measurable finite partition (A₁, …, A<sub>k</sub>).

**Problem.** Ferguson's conjugacy and Sethuraman's stick-breaking theorems: given i.i.d. observations X₁, …, X<sub>n</sub> from P \~ DP(α, H), the posterior is DP(α + n, (α H + ∑ δ<sub>X<sub>i</sub></sub>)/(α + n)), and P is almost surely a discrete stick-breaking sum of atoms.

**How the definition helps.** Because finite-dimensional Dirichlet vectors are conjugate to multinomial counts on every measurable partition, updating the entire infinite-dimensional random measure reduces to adding empirical atoms to the base measure; the hard work is proving Kolmogorov consistency yields a countably additive discrete random measure (our own).

**Wikipedia:** [Dirichlet process](https://en.wikipedia.org/wiki/Dirichlet_process). It says: “In probability theory, Dirichlet processes (after the distribution associated with Peter Gustav Lejeune Dirichlet) are a family of stochastic processes whose realizations are probability distributions. In other words, a Dirichlet process is a probability distribution whose range is itself a set of probability distributions.”

**Sources:**

- T. S. Ferguson, A Bayesian analysis of some nonparametric problems (1973)

### Progressive measurability makes a stopped process measurable

**Remember:** Requiring joint measurability on \[0, t\] × Ω with F<sub>t</sub> ensures X\_τ is F\_τ-measurable for every finite stopping time τ.

*True by definition.* Rank \#8849. MSC 60G07 (General theory of stochastic processes), 60G40. arXiv math.PR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A process X is progressively measurable if, for each t, the map (s, ω) ↦ Xₛ(ω) on \[0, t\] × Ω is jointly measurable. Here \[0, t\] carries its Borel sets and Ω carries Fₜ, the σ-algebra of events known by time t. This is stronger than adapted, which asks only that each Xₜ be Fₜ-measurable.

**Problem.** Where a stopping time τ is finite, a progressively measurable X at time τ is measurable for the events known at time τ. Every adapted process with right- or left-continuous paths is progressively measurable.

**How the definition helps.** Joint measurability lets one insert the Fₜ-measurable time min(τ,t), so X at min(τ,t) is Fₜ-measurable and equals X at τ on {τ ≤ t} (our own). On \[0,t\], step processes built from grid values on the right or left are jointly measurable and converge by the matching path continuity (our own).

**Wikipedia:** [Progressively measurable process](https://en.wikipedia.org/wiki/Progressively_measurable_process). It says: “A progressively measurable process, while defined quite technically, is important because it implies the stopped process is measurable.”

**Sources:**

- [I. Karatzas and S. E. Shreve, Brownian Motion and Stochastic Calculus, 2nd ed., Springer](https://doi.org/10.1007/978-1-4612-0949-2)

### Lower covariances stochastically raise Gaussian maxima (Slepian's lemma)

**Remember:** At fixed variances, lowering off-diagonal Gaussian covariances stochastically raises max X<sub>i</sub> (Slepian's lemma).

*Makes the theorem clean to state or prove.* Rank \#11522. MSC 60G15 (Gaussian processes), 60E15. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Two centered Gaussian vectors X, Y in ℝ<sup>n</sup> satisfy Slepian's covariance comparison if E\[X<sub>i</sub>²\] = E\[Y<sub>i</sub>²\] for all i and E\[X<sub>i</sub> X<sub>j</sub>\] ≤ E\[Y<sub>i</sub> Y<sub>j</sub>\] for all i ≠ j.

**Problem.** Slepian's lemma: under Slepian's covariance comparison, P(max<sub>i</sub> X<sub>i</sub> &gt; u) ≥ P(max<sub>i</sub> Y<sub>i</sub> &gt; u) for every threshold u ∈ ℝ, and hence E\[max<sub>i</sub> X<sub>i</sub>\] ≥ E\[max<sub>i</sub> Y<sub>i</sub>\].

**How the definition helps.** Gaussian densities satisfy the heat equation ∂\_{Σ<sub>ij</sub>} p = ∂<sub>i</sub> ∂<sub>j</sub> p, so interpolating Σ(t) = (1−t)Σ<sub>Y</sub> + tΣ<sub>X</sub> turns the derivative of P(⋂ {Z<sub>i</sub> ≤ u<sub>i</sub>}) into a signed sum of boundary densities; the hard work is verifying integration by parts on the orthant boundary (our own).

**Wikipedia:** [Slepian's lemma](https://en.wikipedia.org/wiki/Slepian%27s_lemma). It says: “In probability theory, Slepian's lemma (1962), named after David Slepian, is a Gaussian comparison inequality. It states that for Gaussian random variables X=(X1,…,Xn) and Y=(Y1,…,Yn) in ℝn satisfying E\[X\]=E\[Y\]=0, E\[Xi2\]=E\[Yi2\],i=1,…,n, and E\[XiXj\]≤E\[YiYj\] for i≠j. the following inequality holds for all real numbers u1,…,un: Pr\[⋂i=1n{Xi≤ui}\]≤Pr\[⋂i=1n{Yi≤ui}\], or equivalently, Pr\[⋃i=1n{Xi&gt;ui}\]≥Pr\[⋃i=1n{Yi&gt;ui}\].”

**Sources:**

- M. Ledoux &amp; M. Talagrand, Probability in Banach Spaces (1991)

### The usual conditions make hitting times of measurable sets stopping times

**Remember:** Right-continuous complete filtrations make first entry times of progressively measurable sets stopping times (début).

*Makes the theorem clean to state or prove.* Rank \#4267. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 60G07. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A filtration satisfies the usual conditions if it is right-continuous and complete. Right-continuous means each Fₜ is the intersection of all Fₛ with s &gt; t, and complete means F₀ contains every subset of every null event. A process is progressively measurable if, for each t, it is jointly measurable in time and outcome on \[0,t\] × Ω, with Fₜ on Ω.

**Problem.** The début theorem: under the usual conditions, the first time τ that a progressively measurable process enters a measurable set is a stopping time. That is, the event {τ ≤ t} that it has entered by time t is in Fₜ, for every t.

**How the definition helps.** Completeness lets the measurable projection theorem, whose output is measurable only up to null sets, place {τ &lt; t} in Fₜ (our own). Right-continuity then puts {τ ≤ t}, the intersection of the events {τ &lt; t + 1/n}, in Fₜ (our own).

**Wikipedia:** [Hitting time](https://en.wikipedia.org/wiki/Hitting_time), [Filtration (probability theory)](https://en.wikipedia.org/wiki/Filtration_%28probability_theory%29). It says: “The Début theorem says that the hitting time of a measurable set F, for a progressively measurable process with respect to a right continuous and complete filtration, is a stopping time.”

**Sources:**

- [C. Dellacherie, Capacités et processus stochastiques, Springer, 1972](https://doi.org/10.1007/978-3-662-59107-9)

### Stability index α ∈ (0, 2\] classifies all heavy-tailed self-similar Lévy processes

**Remember:** Closure of increments under rescaled addition defines α-stable processes with exact 1/α self-similarity and power jumps.

*True by definition.* Rank \#8710. MSC 60G52 (Stable stochastic processes), 60G51, 60E07. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An α-stable Lévy process (0 &lt; α ≤ 2) is a Lévy process whose increments follow α-stable distributions, so that X<sub>ct</sub> has the same law as c<sup>1/α</sup> X<sub>t</sub> (up to linear drift).

**Problem.** The α-stable Lévy processes are precisely the non-trivial self-similar Lévy processes and the exact functional scaling limits of heavy-tailed i.i.d. random walks, with Brownian motion at α = 2 and the Cauchy process at α = 1.

**How the definition helps.** Requiring independent sums to preserve distributional shape forces the Lévy measure to scale as \|x\|<sup>−1−α</sup> dx and pins the self-similarity exponent to 1/α automatically; the hard work is identifying all admissible skewness parameters in the Lévy–Khintchine exponent (our own).

**Wikipedia:** [Stable process](https://en.wikipedia.org/wiki/Stable_process). It says: “In probability theory, a stable process is a type of stochastic process. It includes stochastic processes whose associated probability distributions are stable distributions. Examples of stable processes include the Wiener process, or Brownian motion, whose associated probability distribution is the normal distribution. They also include the Cauchy process.”

**Sources:**

- G. Samorodnitsky &amp; M. S. Taqqu, Stable Non-Gaussian Random Processes (1994)

### Linear mean reversion defines the unique stationary Gauss–Markov process

**Remember:** Solving dX<sub>t</sub> = −θ X<sub>t</sub> dt + σ dW<sub>t</sub> yields the unique non-trivial stationary continuous Gauss–Markov process.

*True by definition.* Rank \#10126. MSC 60G15 (Gaussian processes), 60J60. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Ornstein–Uhlenbeck process is the stationary centered Gaussian process solving the linear SDE dX<sub>t</sub> = −θ X<sub>t</sub> dt + σ dW<sub>t</sub> (θ &gt; 0), with exponential covariance (σ²/2θ) e<sup>−θ\|t−s\|</sup>.

**Problem.** Doob's theorem: up to scale and centering, the Ornstein–Uhlenbeck process is the unique non-trivial continuous-time stochastic process that is simultaneously stationary, Gaussian, and Markov.

**How the definition helps.** Stationary Gauss–Markov covariances must satisfy the multiplicative functional equation R(s + t) = R(s) R(t)/R(0), forcing exponential decay e<sup>−θ\|t\|</sup> immediately; the hard work is verifying continuity rules out discontinuous solutions of Cauchy's equation (our own).

**Wikipedia:** [Ornstein–Uhlenbeck process](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Uhlenbeck_process). It says: “The Ornstein–Uhlenbeck process is a stationary Gauss–Markov process, which means that it is a Gaussian process, a Markov process, and is temporally homogeneous.”

**Sources:**

- I. Karatzas &amp; S. E. Shreve, Brownian Motion and Stochastic Calculus (1991)

### Skorokhod embedding realizes any centered finite-variance law as stopped Brownian

**Remember:** Realizing a centered random variable X as B\_τ with E\[τ\] = Var(X) reduces random walk invariance principles to Brownian paths.

*Makes the theorem clean to state or prove.* Rank \#10017. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 60J65, 60F17. arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Skorokhod embedding of a centered distribution μ with finite variance σ² is a stopping time τ for standard Brownian motion B such that B\_τ has law μ and E\[τ\] = σ².

**Problem.** Skorokhod's embedding theorem: every centered probability law with finite variance admits a Brownian stopping time τ with B\_τ \~ μ and E\[τ\] = Var(μ), allowing an entire i.i.d. random walk to be embedded inside one Brownian path.

**How the definition helps.** Embedding a random walk S<sub>n</sub> = B<sub>T<sub>n</sub></sub> at i.i.d. stopping intervals of mean σ² puts the walk and Brownian motion on the same space so Donsker's theorem and the LIL follow from the LLN on T<sub>n</sub>/n → σ²; the hard work is decomposing μ as a mixture of two-point distributions (our own).

**Wikipedia:** [Skorokhod's embedding theorem](https://en.wikipedia.org/wiki/Skorokhod%27s_embedding_theorem). It says: “In mathematics and probability theory, Skorokhod's embedding theorem is either or both of two theorems that allow one to regard any suitable collection of random variables as a Wiener process (Brownian motion) evaluated at a collection of stopping times. Both results are named for the Ukrainian mathematician A. V. Skorokhod.”

**Sources:**

- R. Durrett, Probability: Theory and Examples (2019)

### BMO martingales dualize martingale H¹ and guarantee exponential integrability

**Remember:** Bounding conditional future quadratic variation E\[⟨M⟩<sub>∞</sub> − ⟨M⟩\_τ \| F\_τ\] ≤ C² dualizes H¹ martingales and ensures Girsanov UI.

*Makes the theorem clean to state or prove.* Rank \#7776. MSC 60G46 (Martingales and classical analysis), 42B35. arXiv math.PR, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous uniformly integrable martingale M belongs to BMO (bounded mean oscillation) if ‖M‖²<sub>BMO₂</sub> = sup\_τ ‖E\[⟨M⟩<sub>∞</sub> − ⟨M⟩\_τ \| F\_τ\]‖<sub>∞</sub> &lt; ∞ over all stopping times τ.

**Problem.** Fefferman's martingale duality and Kazamaki's theorem: BMO is the Banach dual of the martingale Hardy space H¹ (martingales with E\[⟨M⟩<sub>∞</sub><sup>1/2</sup>\] &lt; ∞), and for every M ∈ BMO the Doléans-Dade exponential ℰ(M) is a uniformly integrable martingale.

**How the definition helps.** Uniform conditional control of remaining energy prevents blowup at every stopping time and transfers harmonic-analysis John–Nirenberg exponential tails to martingales; the hard work is establishing the Fefferman–Davis duality pairing via Burkholder–Davis–Gundy bounds (our own).

**Wikipedia:** [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “The space of functions of bounded mean oscillation (BMO) is a function space that, in some precise sense, plays the same role in the theory of Hardy spaces Hp that the space L∞ of essentially bounded functions plays in the theory of Lp-spaces.”

**Sources:**

- N. Kazamaki, Continuous Exponential Martingales and BMO (1994)

### Laplace functionals characterize point processes and make superposition algebraic

**Remember:** Testing a point process N by L<sub>N</sub>(f) = E\[exp(−∫ f dN)\] uniquely fixes its law and multiplies under independent superposition.

*True by definition.* Rank \#11744. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)), 60G57. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Laplace functional of a point process (or random measure) N is L<sub>N</sub>(f) = E\[exp(−∫ f(x) N(dx))\] defined on nonnegative measurable test functions f.

**Problem.** A point process's distribution is uniquely determined by its Laplace functional; a point process is Poisson with intensity Λ if and only if L<sub>N</sub>(f) = exp(−∫ (1 − e<sup>−f(x)</sup>) Λ(dx)), making thinning, mapping, and superposition one-line algebra.

**How the definition helps.** Because ∫ f d(N₁ + N₂) = ∫ f dN₁ + ∫ f dN₂, independent superpositions multiply Laplace functionals, turning distributional identities into exponent addition; the hard work is proving uniqueness via finite-dimensional multivariate Laplace transforms on simple functions (our own).

**Wikipedia:** [Laplace functional](https://en.wikipedia.org/wiki/Laplace_functional). It says: “One type of Laplace functional, also known as a characteristic functional is defined in relation to a point process, which can be interpreted as random counting measures, and has applications in characterizing and deriving results on point processes.”

**Sources:**

- D. J. Daley &amp; D. Vere-Jones, An Introduction to the Theory of Point Processes (2003)

### Strong mixing decouples distant times and immediately forces ergodicity

**Remember:** Requiring P(A ∩ T⁻ⁿB) → P(A)P(B) forces every invariant event to satisfy P(A) = P(A)², proving ergodicity in one line.

*True by definition.* Rank \#9144. MSC 60G10 (Stationary stochastic processes), 37A25. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stationary process with shift T is strongly mixing if P(A ∩ T<sup>−n</sup> B) → P(A) P(B) as n → ∞ for all measurable events A and B.

**Problem.** Every strongly mixing stationary process is weakly mixing and ergodic, and under quantitative mixing rates satisfies the central limit theorem for dependent observations.

**How the definition helps.** Setting B = A for any shift-invariant event A immediately gives P(A) = P(A ∩ T<sup>−n</sup> A) → P(A)², so P(A) ∈ {0, 1}; the hard work in applications is verifying asymptotic independence on cylinder generators (our own).

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Several different definitions for mixing exist, including strong mixing, weak mixing and topological mixing, with the last not requiring a measure to be defined. Some of the different definitions of mixing can be arranged in a hierarchical order; thus, strong mixing implies weak mixing. Furthermore, weak mixing (and thus also strong mixing) implies ergodicity: that is, every system that is weakly mixing is also ergodic (and so one says that mixing is a "stronger" condition than ergodicity).”

**Sources:**

- P. Billingsley, Ergodic Theory and Information (1965)

### Self-similarity pairs scaling processes with stationary ones via Lamperti's transform

**Remember:** Requiring (X<sub>ct</sub>) =<sub>d</sub> (c<sup>H</sup> X<sub>t</sub>) makes Y<sub>t</sub> = e<sup>−Ht</sup> X<sub>e<sup>t</sup></sub> stationary (Lamperti's bijection with stationary laws).

*True by definition.* Rank \#11122. MSC 60G18 (Self-similar stochastic processes), 60G10. arXiv math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A stochastic process (X<sub>t</sub>)<sub>t ≥ 0</sub> is H-self-similar (H &gt; 0) if for every scale factor c &gt; 0 the rescaled process (X<sub>ct</sub>)<sub>t ≥ 0</sub> has the same finite-dimensional distributions as (c<sup>H</sup> X<sub>t</sub>)<sub>t ≥ 0</sub>.

**Problem.** Lamperti's theorem: the exponential time change Y<sub>t</sub> = e<sup>−Ht</sup> X<sub>e<sup>t</sup></sub> is a one-to-one correspondence between H-self-similar processes on (0, ∞) and strictly stationary processes on ℝ, and every scaling limit of normalized sums is self-similar.

**How the definition helps.** In logarithmic time u = log t, multiplicative time dilation t ↦ ct becomes additive shift u ↦ u + log c, converting self-similarity directly into stationarity; the hard work is proving Lamperti's limit theorem that only power-law normalizations c<sup>H</sup> can yield non-degenerate limits (our own).

**Wikipedia:** [Self-similar process](https://en.wikipedia.org/wiki/Self-similar_process). It says: “Self-similar processes are stochastic processes satisfying a mathematically precise version of the self-similarity property. Because stochastic processes are random variables with a time and a space component, their self-similarity properties are defined in terms of how a scaling in time relates to a scaling in space.”

**Sources:**

- P. Embrechts &amp; M. Maejima, Selfsimilar Processes (2002)

### Spitzer's exponential identity encodes all random-walk maxima via positive parts

**Remember:** Generating functions of E\[e<sup>iλ M<sub>n</sub></sup>\] exponentiate ∑ (t<sup>n</sup>/n) E\[e<sup>iλ S<sub>n</sub><sup>+</sup></sup>\], giving exact fluctuation laws (Spitzer).

*Makes the theorem clean to state or prove.* Rank \#12338. MSC 60G50 (Sums of independent random variables; random walks), 60E10. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For partial sums S<sub>n</sub> of i.i.d. real random variables, let M<sub>n</sub> = max(0, S₁, …, S<sub>n</sub>) be the running maximum and S<sub>n</sub><sup>+</sup> = max(0, S<sub>n</sub>) the positive part of the terminal sum.

**Problem.** Spitzer's identity: ∑<sub>n=0</sub><sup>∞</sup> t<sup>n</sup> E\[exp(iλ M<sub>n</sub>)\] = exp(∑<sub>n=1</sub><sup>∞</sup> (t<sup>n</sup>/n) E\[exp(iλ S<sub>n</sub><sup>+</sup>)\]) for \|t\| &lt; 1 and λ ≥ 0, yielding exact laws of ladder epochs, maxima, and Wiener–Hopf factors.

**How the definition helps.** Packing maxima into a generating function converts the nonlinear recursion M<sub>n+1</sub> = max(0, M<sub>n</sub> + X<sub>n+1</sub>) into a Wiener–Hopf factorization in the Banach algebra of measures; the hard work is proving the combinatorial cycle-lemma identity (our own).

**Wikipedia:** [Spitzer's formula](https://en.wikipedia.org/wiki/Spitzer%27s_formula). It says: “In probability theory, Spitzer's formula or Spitzer's identity gives the joint distribution of partial sums and maximal partial sums of a collection of random variables. The result was first published by Frank Spitzer in 1956. The formula is regarded as "a stepping stone in the theory of sums of independent random variables".”

**Sources:**

- W. Feller, An Introduction to Probability Theory and Its Applications, Vol. 2 (1971)

### Continuity in probability guarantees càdlàg paths for Lévy processes

**Remember:** Requiring P(\|X<sub>t+h</sub> − X<sub>t</sub>\| &gt; ε) → 0 rules out pathological versions so every Lévy process admits a càdlàg modification.

*Rules out counterexamples. Confidence: medium.* Rank \#10079. MSC 60G51 (Processes with independent increments; Lévy processes), 60E07. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Lévy process starts at 0, has independent and stationary increments, and is continuous in probability, so small time steps make large moves unlikely. Precisely, for every ε &gt; 0, the probability that \|Xₜ₊ₕ − Xₜ\| &gt; ε tends to 0 as h tends to 0.

**Problem.** Every Lévy process has a version with right-continuous paths that have left limits. A version is a process that equals the original with probability 1 at each fixed time.

**How the definition helps.** For each real u, exp(iuXₜ)/E\[exp(iuXₜ)\] is a martingale, so martingale regularization gives X limits from the right and the left along rational times (our own). Continuity in probability makes the right limit at t equal Xₜ almost surely, so the right-limit process is a version (our own). The condition rules out the deterministic process Xₜ = f(t) with f additive but not linear (our own). Its increments are stationary and independent, yet f is unbounded on every interval (our own).

**Wikipedia:** [Lévy process](https://en.wikipedia.org/wiki/L%C3%A9vy_process). It says: “If X is a Lévy process then one may construct a version of X such that t ↦ Xₜ is almost surely right-continuous with left limits.”

**Sources:** none listed.

### Count-defined Poisson point processes stay Poisson under measurable maps

**Remember:** Defining a Poisson process by independent Poisson counts on disjoint sets makes pushforward under measurable maps immediate.

*True by definition.* Rank \#6218. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)), 60G57. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Poisson point process with mean measure Λ is described by its counts: a random counting measure with independent counts on disjoint measurable sets. Each measurable set A has a Poisson count with mean Λ(A) if this is finite, and an infinite count almost surely otherwise.

**Problem.** Let f be a measurable map, and suppose the target is a countable union of sets B with Λ(f⁻¹(B)) finite. Then the image counting measure is Poisson with mean measure B ↦ Λ(f⁻¹(B)).

**How the definition helps.** The count of image points in a set B is the original count in f⁻¹(B), which is Poisson with mean Λ(f⁻¹(B)) (our own explanation). Disjoint target sets have disjoint preimages, so their counts are independent (our own explanation). A waiting-time construction gives no such proof, since f can reorder or merge the points (our own comparison).

**Wikipedia:** [Poisson point process](https://en.wikipedia.org/wiki/Poisson_point_process). It says: “the resulting mapped (or transformed) collection of points also form a Poisson point process, and this result is sometimes referred to as the mapping theorem.”

**Sources:**

- [J. F. C. Kingman, Poisson Processes, Oxford University Press (1992)](https://doi.org/10.1093/oso/9780198536932.001.0001)

### Class D is the exact condition for the Doob–Meyer decomposition

**Remember:** Requiring {Z\_τ} over all finite stopping times τ to be uniformly integrable guarantees a unique predictable compensator.

*Makes the theorem clean to state or prove.* Rank \#11627. MSC 60G44 (Martingales with continuous parameter), 60G40. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A càdlàg submartingale Z is of class D if its values Zτ at all finite stopping times τ form a uniformly integrable family. So no Zτ hides much mass in its tail.

**Problem.** Under the usual filtration conditions, every càdlàg submartingale of class D is a uniformly integrable martingale plus a predictable increasing process from zero. This decomposition is unique up to indistinguishability.

**How the definition helps.** Class D asks for uniform integrability exactly at the stopping times that the decomposition uses, which lets the martingale part be uniformly integrable (our own). The Doob–Meyer theorem constructs the predictable increasing part and proves uniqueness.

**Wikipedia:** [Doob–Meyer decomposition theorem](https://en.wikipedia.org/wiki/Doob%E2%80%93Meyer_decomposition_theorem). It says: “In honor of Doob, Meyer used the term "class D" to refer to the class of supermartingales for which his unique decomposition theorem applied.”

**Sources:**

- [Meyer, P.-A. (1962). A decomposition theorem for supermartingales. Illinois Journal of Mathematics 6, 193–205.](https://doi.org/10.1215/ijm/1255632318)

### Feller semigroups plus augmented filtrations yield càdlàg strong Markov versions

**Remember:** Preserving C<sub>0</sub> and augmenting the filtration right-continuously with null sets regularizes Feller paths to strong Markov.

*Makes the theorem clean to state or prove.* Rank \#10881. MSC 60G53 (Feller processes), 60G40, 60J25. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Feller process is a time-homogeneous Markov process whose transition operators Pₜ map C₀ into itself, where C₀ is the continuous functions vanishing at infinity. Also ‖Pₜf − f‖∞ must tend to zero as t decreases to zero, for every f in C₀. An augmented filtration is right-continuous and contains, from time zero, all subsets of null events.

**Problem.** Let X be a Feller process for an augmented filtration on a locally compact separable metric state space. Then X has a càdlàg modification with the strong Markov property.

**How the definition helps.** Feller continuity lets the Markov property pass to stopping times approximated from the right by discrete times, and a right-continuous filtration holds these right limits (our own). The càdlàg version comes from supermartingale convergence along rational times, and completeness keeps it adapted (our own). The Markov property alone does not give the strong Markov property.

**Wikipedia:** [Markov property](https://en.wikipedia.org/wiki/Markov_property), [Feller process](https://en.wikipedia.org/wiki/Feller_process), [Filtration (probability theory)](https://en.wikipedia.org/wiki/Filtration_%28probability_theory%29). It says: “If the filtration (𝓕ₜ)ₜ≥₀ is augmented, then X has a modification with right-continuous (even càdlàg) paths, and this modification has the strong Markov property.”

**Sources:**

- [W. Feller, The Parabolic Differential Equations and the Associated Semi-Groups of Transformations, Annals of Mathematics 55 (1952)](https://doi.org/10.2307/1969644)

### Random intensity measures make Cox processes conditionally Poisson yet clustered

**Remember:** Replacing a Poisson intensity Λ by a random measure yields overdispersed Cox processes via conditional Poisson laws.

*True by definition.* Rank \#9939. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)), 60G57. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Cox (doubly stochastic Poisson) process driven by a random measure Λ is a point process that, conditionally on Λ, is a Poisson point process with intensity measure Λ.

**Problem.** Every Cox process has variance Var(N(A)) = E\[Λ(A)\] + Var(Λ(A)) ≥ E\[N(A)\] (overdispersion) and Laplace functional L<sub>N</sub>(f) = L\_Λ(1 − e<sup>−f</sup>), computed immediately from the driving measure's Laplace functional.

**How the definition helps.** Conditioning on the random environment Λ collapses all spatial point-process calculations back to standard Poisson formulas before taking one outer expectation; the hard work is identifying Λ from observed point counts in inverse problems (our own).

**Wikipedia:** [Cox process](https://en.wikipedia.org/wiki/Cox_process). It says: “In probability theory, a Cox process, also known as a doubly stochastic Poisson process, is a point process which is a generalization of a Poisson process where the intensity that varies across the underlying mathematical space (often space or time) is itself a stochastic process.”

**Sources:**

- G. Last &amp; M. Penrose, Lectures on the Poisson Process (2017)

### Test-function duality makes generalized stochastic processes differentiable

**Remember:** Defining a generalized process as a random functional on smooth test functions lets rough noise differentiate by duality.

*Makes the theorem clean to state or prove.* Rank \#8453. MSC 60G20 (Generalized stochastic processes), 46F05. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A generalized stochastic process (random distribution) is a continuous linear map from a space of smooth compactly supported test functions φ to random variables ⟨ξ, φ⟩, with derivative defined by ⟨ξ', φ⟩ = −⟨ξ, φ'⟩.

**Problem.** Every continuous stochastic process (including Brownian motion, whose paths are nowhere differentiable) has derivatives of all orders as generalized stochastic processes, realizing white noise as the exact distributional derivative of Brownian motion.

**How the definition helps.** Moving derivatives onto smooth test functions by integration by parts eliminates pointwise difference quotients completely; the hard work is ensuring the random linear functional admits a realization as a Radon measure on distributions via Minlos's theorem (our own).

**Wikipedia:** [Generalized function](https://en.wikipedia.org/wiki/Generalized_function). It says: “In mathematics, generalized functions are objects extending the notion of functions on real or complex numbers. There is more than one recognized theory, for example the theory of distributions. Generalized functions are especially useful for treating discontinuous functions more like smooth functions, and describing discrete physical phenomena such as point charges.”

**Sources:**

- I. M. Gel'fand &amp; N. Ya. Vilenkin, Generalized Functions, Vol. 4 (1964)

### Good-integrator testing keeps semimartingales under smaller filtrations

**Remember:** Testing boundedness on simple predictable integrands shrinks automatically to subfiltrations, proving Stricker's theorem.

*True by definition. Confidence: medium.* Rank \#10562. MSC 60G48 (Generalizations of martingales), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An adapted càdlàg process X is a good integrator if integrals against X of simple predictable integrands bounded by one stay bounded in probability. This must hold over \[0,t\] for every finite t. So it is a test on integrands built only from the filtration's information (our own explanation).

**Problem.** Let X be a semimartingale for a filtration F, that is, a local martingale plus an adapted process of locally finite variation. If X is also adapted to a smaller filtration G, then X is a semimartingale for G.

**How the definition helps.** Every simple predictable integrand for G is also one for F, with the same integral, so the tests for G are among the tests for F that X already passes (our own explanation). The Bichteler–Dellacherie theorem shows that good integrators are exactly the semimartingales. The decomposition definition is harder here, because the local martingale part need not be adapted to G (our own comparison).

**Wikipedia:** [Semimartingale](https://en.wikipedia.org/wiki/Semimartingale). It says: “The property of being a semimartingale is preserved under shrinking the filtration.”

**Sources:**

- [P. E. Protter, Stochastic Integration and Differential Equations, 2nd edition, Springer (2005)](https://doi.org/10.1007/978-3-662-10061-5)

### Orthogonal gradient projections give the Gaussian free field its Markov property

**Remember:** Splitting gradient energy into interior zero-boundary and harmonic parts decomposes the GFF into independent fields.

*True by definition.* Rank \#10660. MSC 60G60 (Random fields). arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The energy space of a bounded smooth planar domain D is the completion of smooth compactly supported functions under the L² norm of the gradient. The zero-boundary Gaussian free field on D is a centered Gaussian family indexed by the energy space, with covariance the gradient inner product. For a smooth subdomain U with closure inside D, extending by zero makes the energy space of U a closed subspace of that of D (our own).

**Problem.** The field on D splits into two independent random distributions: the zero-boundary field on U extended by zero, and a part with zero Laplacian inside U. The second part agrees with the original field outside the closure of U.

**How the definition helps.** The orthogonal complement of the energy space of U consists of the functions harmonic in U (our own). Orthogonal projection onto the two complementary subspaces splits the field into two parts that are uncorrelated and jointly Gaussian, hence independent (our own). The first part has the covariance of the zero-boundary field on U, and the second is harmonic in U by orthogonality to tests supported there (our own). Outside the closure of U the first part vanishes, so the second agrees with the original field (our own).

**Paper or page:** [Quantum triangles and imaginary geometry flow lines](https://arxiv.org/abs/2211.04580). It says: “h₂ is the same as h outside U and harmonic inside U.”

**Sources:**

- [Quantum triangles and imaginary geometry flow lines](https://arxiv.org/abs/2211.04580)
- [Sheffield, Gaussian free fields for mathematicians (2007), Section 2.6](https://doi.org/10.1007/s00440-006-0050-1)

### Wick exponentials recover Gaussian products via disjoint pairings

**Remember:** Subtracting ½Var(S) in the generating exponential turns ordinary Gaussian moments into sums over Wick pairings (Isserlis).

*True by definition.* Rank \#11919. MSC 60G15 (Gaussian processes). arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For centered jointly Gaussian X₁,…,Xₙ and formal variables t₁,…,tₙ, put S = t₁X₁ + ⋯ + tₙXₙ. The ordinary product is the coefficient of t₁⋯tₙ in exp(S) (our own), and the Wick product is that coefficient in exp(S − Var(S)/2). The empty Wick product is one.

**Problem.** The ordinary product is a sum over all ways to pair disjoint indices, including the empty pairing. Each term multiplies the covariances of the pairs by the Wick product of the remaining variables.

**How the definition helps.** Since exp(S) = exp(S − Var(S)/2)·exp(Var(S)/2), compare the coefficients of t₁⋯tₙ (our own). Each pair chosen from exp(Var(S)/2) supplies one covariance (our own). The remaining indices take their coefficient from the first factor, which is their Wick product (our own).

**Wikipedia:** [Wick product](https://en.wikipedia.org/wiki/Wick_product). It says: “For the higher-order products the adjustment involves subtracting off lower order (ordinary) products of the random variables”

**Paper or page:** [On a pinning model in correlated Gaussian random environments](https://arxiv.org/abs/2501.00445). It says: “Let $(\\omega \_n)<sub>n\\in \\mathbb N</sub>$ be Gaussian. Then\\\[ \\omega \_{\\boldsymbol {n}<sub>\\llbracket m\\rrbracket </sub>}=\\sum <sub>j=0</sub><sup>{</sup>\[\\frac{m}{2}\]}\\sum \_{\\substack {B\\subset \\llbracket m \\rrbracket \\\\ \|B\|=m-2j}}\\omega \_{\\boldsymbol {n}<sub>B</sub>}<sup>\\diamond</sup> \\mathbb {E}\[\\omega \_{\\boldsymbol {n}<sub>\\llbracket m \\rrbracket \\backslash B</sub>}\], \\\]”

**Sources:**

- [On a pinning model in correlated Gaussian random environments](https://arxiv.org/abs/2501.00445)

### Finite mean variation characterizes differences of positive supermartingales

**Remember:** Finite mean drift variation sup ∑ E\|E\[ΔX<sub>i</sub> \| F<sub>t<sub>i</sub></sub>\]\| defines quasimartingales, splitting into two supermartingales.

*True by definition.* Rank \#12269. MSC 60G48 (Generalizations of martingales), 60G44. arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An adapted integrable process X is a quasimartingale if its mean variation sup ∑ E\[\|E\[X\_{t<sub>i+1</sub>} − X<sub>t<sub>i</sub></sub> \| F<sub>t<sub>i</sub></sub>\]\|\] over all finite time partitions is finite.

**Problem.** Rao's theorem: a right-continuous process is a quasimartingale if and only if it is the difference of two nonnegative supermartingales, and every càdlàg quasimartingale is a semimartingale.

**How the definition helps.** Separating positive and negative conditional drift increments mimics Jordan decomposition of signed functions of bounded variation, building two supermartingales directly; the hard work is passing from discrete partitions to continuous time via Doob–Meyer (our own).

**Wikipedia:** [Quasimartingale](https://en.wikipedia.org/wiki/Quasimartingale). It says: “A quasimartingale is a concept from stochastic processes and refers to a stochastic process that has finite mean variation. Quasimartingales are generalizing semimartingales in the sense as they do not have to be càdlàg, and they are exactly semimartingales if they are càdlàg.”

**Sources:**

- P. E. Protter, Stochastic Integration and Differential Equations (2005)

### Normalized Wick exponentials build Gaussian multiplicative chaos martingales

**Remember:** Dividing exp(γS) by its mean exp(γ²Var(S)/2) turns Gaussian layer sums into nonnegative mass martingales on every set.

*True by definition.* Rank \#11360. MSC 60G57 (Random measures), 60G60. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Wick exponential of a centered Gaussian variable S, for a fixed real γ, is exp(γS − γ²Var(S)/2). It is exp(γS) divided by its own mean. Take S at each point of a finite measure space to be the sum of n independent centered Gaussian layers, jointly measurable.

**Problem.** The integral of the Wick exponential of S over any fixed measurable set is a nonnegative martingale in n. That is, given the first n layers, the next integral has conditional mean equal to the current integral.

**How the definition helps.** Subtracting half the variance divides by the mean, so the factor from the next independent layer has conditional mean one at each point (our own). Integrating over the set, which is allowed because the factors are nonnegative, gives the martingale identity (our own). Without the correction, each layer also multiplies the mean by a deterministic variance factor.

**Paper or page:** [Subcritical Gaussian Multiplicative Chaos in the Wiener Space: Construction, Moments and Volume Decay](https://arxiv.org/abs/2211.08996). It says: “For every Borel set $A \\subset \\Omega $ and $\\gamma &gt;0$, $$ \\left ( \\int \_A \\exp \\left \\{ \\gamma {H}<sub>T</sub>(\\omega ) - \\frac {\\gamma ^2}{2}T (\\phi \\star \\phi )(0) \\right \\} \\d \\P \_0(\\omega ) \\right )<sub>T&gt;0</sub> $$ is a martingale.”

**Sources:**

- [Subcritical Gaussian Multiplicative Chaos in the Wiener Space: Construction, Moments and Volume Decay](https://arxiv.org/abs/2211.08996)

### Shift-invariant path laws survive arbitrary path functionals

**Remember:** Defining stationarity by shift-invariant path laws makes every sliding window f(X<sub>n</sub>, X<sub>n+1</sub>, …) stationary.

*True by definition.* Rank \#9958. MSC 60G10 (Stationary stochastic processes), 37A50. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A process (Xₙ) with n ≥ 0 is stationary if the law of its whole path is unchanged by the left shift, which drops the first entry.

**Problem.** Let (Xₙ) be stationary and let F be a measurable function of a path. Then Yₙ = F(Xₙ, Xₙ₊₁, Xₙ₊₂, …) is stationary.

**How the definition helps.** The path map x ↦ (F(σⁿx))ₙ commutes with the left shift σ, so it carries a shift-invariant law to a shift-invariant law (our own). The finite-tuple definition does not directly handle F depending on infinitely many times. The two definitions agree because events on finitely many coordinates determine a law on paths.

**nLab:** [stationary stochastic process](https://ncatlab.org/nlab/show/stationary+stochastic+process), [shift](https://ncatlab.org/nlab/show/shift). It says: “Equivalently, it is stationary if the complete joint distribution on Xᵀ is shift-invariant, i.e. it is a measure-preserving dynamical system.”

**Sources:** none listed.

### Max-stability narrows all extreme-value limits to three explicit families

**Remember:** Requiring F(x)<sup>n</sup> = F(a<sub>n</sub> x + b<sub>n</sub>) pins down every possible limit of normalized sample maxima to Gumbel, Fréchet, or Weibull.

*True by definition.* Rank \#7061. MSC 60G70 (Extreme value theory; extremal stochastic processes), 60F05. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A non-degenerate distribution function F is max-stable if, for every integer n ≥ 1, there exist constants a<sub>n</sub> &gt; 0 and b<sub>n</sub> ∈ ℝ such that F(a<sub>n</sub> x + b<sub>n</sub>)<sup>n</sup> = F(x) for all x ∈ ℝ.

**Problem.** The Fisher–Tippett–Gnedenko theorem states that any non-degenerate weak limit of normalized i.i.d. maxima (max(X<sub>1</sub>, …, X<sub>n</sub>) − b<sub>n</sub>)/a<sub>n</sub> must be max-stable, and up to scale and shift belongs to the Gumbel, Fréchet, or Weibull family.

**How the definition helps.** Splitting a sample of size mn into m blocks of size n shows any limiting law for maxima must satisfy the max-stability functional equation F<sup>n</sup>(a<sub>n</sub> x + b<sub>n</sub>) = F(x) (our own). Solving that functional equation classifies a<sub>n</sub> = n<sup>γ</sup>, where γ = 0, &gt; 0, &lt; 0 yield exactly the Gumbel, Fréchet, and Weibull laws (our own).

**Wikipedia:** [Fisher–Tippett–Gnedenko theorem](https://en.wikipedia.org/wiki/Fisher%E2%80%93Tippett%E2%80%93Gnedenko_theorem). It says: “The maximum of a sample of iid random variables after proper renormalization can only converge in distribution to one of three possible distribution families: the Gumbel distribution, the Fréchet distribution, or the Weibull distribution.”

**Sources:**

- R. A. Fisher and L. H. C. Tippett, Limiting forms of the frequency distribution of the largest or smallest member of a sample, Proc. Cambridge Philos. Soc. 24 (1928), 180–190
- B. V. Gnedenko, Sur la distribution limite du terme maximum d'une série aléatoire, Ann. of Math. 44 (1943), 423–453

### Atomless spectral measures characterize ergodic Gaussian processes

**Remember:** A stationary Gaussian process is ergodic if and only if the Fourier spectral measure of its covariance has no point atoms.

*Makes the theorem clean to state or prove.* Rank \#11635. MSC 60G10 (Stationary stochastic processes), 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Take a real centered stationary Gaussian process on ℝ that is continuous in mean square. Its spectral measure is the finite measure on frequencies whose Fourier transform is the covariance function. An atom of the spectral measure is a frequency with positive mass.

**Problem.** Time shifts are ergodic, meaning every shift-invariant event up to null sets has probability zero or one, exactly when the spectral measure has no atoms. A nondegenerate Gaussian random constant has an atom at frequency zero and is not ergodic.

**How the definition helps.** An atom gives the process a component at that frequency with a random amplitude (our own). The shifts leave this amplitude unchanged, but it is not constant, so ergodicity fails, as the random constant shows (our own). Maruyama’s Gaussian ergodicity theorem gives the converse (our own).

**Paper or page:** [Langevin equation and fractional dynamics](https://arxiv.org/abs/1810.02412). It says: “A stationary Gaussian process is ergodic if and only if its spectral measure has no atoms.”

**Sources:**

- [Maruyama, The Harmonic Analysis of Stationary Stochastic Processes (1949)](https://doi.org/10.2206/kyushumfs.4.45)

### Least superharmonic majorants pinpoint the optimal stopping region

**Remember:** The smallest superharmonic u ≥ ψ drops nowhere faster than expected, so stopping first at {u = ψ} is optimal.

*Makes the theorem clean to state or prove.* Rank \#12470. MSC 60G40 (Stopping times; optimal stopping problems; gambling theory), 35R35. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A continuous function is superharmonic if its value at each point is at least its average over each small ball around the point. For a continuous payoff ψ on a bounded domain, the least superharmonic majorant u is the smallest superharmonic function above ψ with boundary values ψ. Its contact set is {u = ψ}.

**Problem.** Run Brownian motion from x in the domain, stop it no later than its exit, and receive ψ at the stopped position. Then u(x) is the largest expected payoff over all stopping times, and the first time the motion reaches the contact set attains it.

**How the definition helps.** Because u is superharmonic and above ψ, it is a supermartingale along Brownian paths, so it bounds every expected payoff (our own). Off the contact set u is harmonic, so it is a martingale until the path hits the contact set, where u = ψ (our own). So stopping there attains u(x) (our own). The contact set includes the boundary, so this time comes no later than the exit.

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “The stopping criterion is simply that one should stop upon reaching the contact set.”

**Sources:** none listed.

### Determinantal point processes stay determinantal under conditioning

**Remember:** Setting P(A ⊂ X) = det(K<sub>A</sub>) lets Schur complements keep conditional particle laws determinantal.

*True by definition.* Rank \#11513. MSC 60G55 (Point processes (e.g., Poisson, Cox, Hawkes processes)). arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite determinantal process with kernel K is a random set of sites, where K is a matrix indexed by the sites. Any given sites are all occupied with probability equal to the principal minor of K on their rows and columns.

**Problem.** Conditioning a finite determinantal process to leave a specified set empty gives a determinantal process on the remaining sites. This holds when the conditioning event has positive probability.

**How the definition helps.** The empty sites form a determinantal process with kernel I − K, so minors of this kernel give the chance that given sites are all empty (our own). Conditioning on a set of holes divides minors of I − K by the positive minor for those holes (our own). By the block determinant formula, this ratio is a principal minor of a Schur complement, so the holes among the remaining sites stay determinantal (our own). Taking complements again gives the conditional particle kernel (our own).

**Paper or page:** [Determinantal point processes conditioned on randomly incomplete configurations](https://arxiv.org/abs/2112.10642v2). It says: “Then Pᶿ₍∣∅₎ is also a DPP”

**Sources:**

- [T. Claeys and G. Glesner, Determinantal point processes conditioned on randomly incomplete configurations, arXiv:2112.10642 (2022)](https://arxiv.org/abs/2112.10642v2)

### Extending the Itô integral from step processes preserves the Itô isometry

**Remember:** Defining ∫ H dB as the L² limit of simple predictable sums extends E\[(∫ H dB)²\] = E\[∫ H² dt\] by continuity.

*True by definition.* Rank \#1092. MSC 60H05 (Stochastic integrals). arXiv math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a predictable step process H, the Brownian Itô integral sums each step value times the Brownian increment over that step. For a square-integrable predictable H, choose step processes that approximate H in L² of time and probability. The Itô integral of H is the L² limit of their step integrals.

**Problem.** Let H be predictable, that is, measurable for the σ-algebra generated by left-continuous adapted processes, with E\[∫₀ᵀ H(t)² dt\] finite. Then the expected square of the Itô integral of H over \[0, T\] equals E\[∫₀ᵀ H(t)² dt\].

**How the definition helps.** Both sides are continuous in L², so an identity that holds on step processes passes to their limits. For step processes, independent Brownian increments give the identity. The remaining work is to show that step processes approximate every such integrand (our own explanation).

**Wikipedia:** [Itô calculus](https://en.wikipedia.org/wiki/It%C3%B4_calculus), [Itô isometry](https://en.wikipedia.org/wiki/It%C3%B4_isometry). It says: “to be the unique extension of this isometry from a certain class of simple integrands to all bounded and predictable processes.”

**Sources:** none listed.

### Keeping the quadratic-variation second derivative gives Itô's stochastic chain rule

**Remember:** Keeping ½ f''(X<sub>t</sub>) d⟨X⟩<sub>t</sub> from (dW<sub>t</sub>)² = dt closes stochastic calculus under all C² compositions (Itô's lemma).

*True by definition.* Rank \#1573. MSC 60H05 (Stochastic integrals), 60G44, 34F05. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a continuous semimartingale X<sub>t</sub> with quadratic variation ⟨X⟩<sub>t</sub> and a C² function f, Itô's differential adds the second-order correction ½ f''(X<sub>t</sub>) d⟨X⟩<sub>t</sub> to the classical first-order chain rule.

**Problem.** Itô's formula: f(X<sub>t</sub>) = f(X<sub>0</sub>) + ∫<sub>0</sub><sup>t</sup> f'(X<sub>s</sub>) dX<sub>s</sub> + ½ ∫<sub>0</sub><sup>t</sup> f''(X<sub>s</sub>) d⟨X⟩<sub>s</sub> almost surely, making C² functions of semimartingales semimartingales and linking SDEs directly to second-order parabolic PDEs.

**How the definition helps.** Expanding Taylor's theorem to second order along refining partitions leaves ∑ f'(X<sub>t<sub>i</sub></sub>) ΔX<sub>i</sub> converging to the Itô integral while ∑ ½ f''(X<sub>t<sub>i</sub></sub>) (ΔX<sub>i</sub>)² converges to ½ ∫ f'' d⟨X⟩ and higher terms vanish; the hard work is justifying convergence in probability by stopping to bounded regions (our own).

**Wikipedia:** [Itô's lemma](https://en.wikipedia.org/wiki/It%C3%B4%27s_lemma). It says: “In mathematics, Itô's lemma or Itô's formula is a result used in Itô calculus to find the differential of a time-dependent function of a stochastic process. It serves as the stochastic calculus counterpart of the chain rule. It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment.”

**Sources:**

- I. Karatzas &amp; S. E. Shreve, Brownian Motion and Stochastic Calculus (1991)

### Discounted diffusion path averages solve parabolic PDEs (Feynman–Kac)

**Remember:** Weighting u(t, X<sub>t</sub>) by exp(−∫<sub>0</sub><sup>t</sup> V(X<sub>s</sub>) ds) makes a martingale, solving parabolic PDEs as Brownian averages (Feynman–Kac).

*Makes the theorem clean to state or prove.* Rank \#2776. MSC 60H30 (Applications of stochastic analysis (to PDEs, etc.)), 35K10, 65M75. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Feynman–Kac functional averages terminal data g(X<sub>T</sub>) weighted by the exponential killing factor exp(−∫<sub>t</sub><sup>T</sup> V(X<sub>s</sub>) ds) along an Itô diffusion X starting at X<sub>t</sub> = x.

**Problem.** Feynman–Kac formula: the solution of ∂t u + L u − V u = 0 with terminal value u(T, x) = g(x) is u(t, x) = E{t,x}\[g(X<sub>T</sub>) exp(−∫<sub>t</sub><sup>T</sup> V(X<sub>s</sub>) ds)\], yielding immediate positivity, uniqueness, and Monte Carlo solvers.

**How the definition helps.** Applying Itô's formula to exp(−∫<sub>t</sub><sup>s</sup> V(X<sub>r</sub>) dr) u(s, X<sub>s</sub>) makes the drift equal exactly the PDE operator ∂<sub>s</sub> u + L u − V u = 0, so the process is a martingale whose expectation at T equals its value at t; the hard work is verifying square-integrability so the local martingale is a true martingale (our own).

**Wikipedia:** [Feynman–Kac formula](https://en.wikipedia.org/wiki/Feynman%E2%80%93Kac_formula). It says: “The Feynman–Kac formula, named after Richard Feynman and Mark Kac, establishes a link between parabolic partial differential equations and stochastic processes. The formula offers a method of solving certain partial differential equations by simulating random paths of a stochastic process. Conversely, it can be used to compute an important class of expectations of random processes by deterministic means.”

**Sources:**

- I. Karatzas &amp; S. E. Shreve, Brownian Motion and Stochastic Calculus (1991)

### Left-endpoint Itô integrals keep local martingales as local martingales

**Remember:** Evaluating the integrand H at the left endpoint keeps it 𝓕<sub>s</sub>-measurable, so future martingale increments average to zero.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#379. MSC 60H05 (Stochastic integrals), 60G44. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a simple predictable integrand, the Itô integral sums each coefficient, fixed by information at the left endpoint, times the following increment of the integrator. The stochastic integration theorem extends it to locally bounded predictable integrands, those measurable for the σ-algebra generated by left-continuous adapted processes, against local martingales.

**Problem.** If M is a local martingale and H is locally bounded and predictable, then the Itô integral H · M is a local martingale.

**How the definition helps.** A bet fixed before a martingale increment keeps its conditional mean zero, so after localization the simple integrals are martingales (our own). The stochastic integration theorem passes this property, locally, to every locally bounded predictable integrand (our own).

**Wikipedia:** [Itô calculus](https://en.wikipedia.org/wiki/It%C3%B4_calculus), [Local martingale](https://en.wikipedia.org/wiki/Local_martingale). It says: “An important property of the Itô integral is that it preserves the local martingale property.”

**Sources:**

- [Itô, K. (1944). Stochastic integral. Proceedings of the Imperial Academy 20, 519–524.](https://doi.org/10.3792/pia/1195572786)

### The Stratonovich integral keeps the ordinary chain rule

**Remember:** Averaging left and right endpoints in ∑ ½(H<sub>t</sub> + H<sub>s</sub>)ΔX cancels the Itô second-order term, keeping classical chain rules.

*True by definition.* Rank \#4367. MSC 60H05 (Stochastic integrals), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For continuous semimartingales H and X, sum the increments of X times the average of H at each interval’s two endpoints. The Stratonovich integral on \[0,t\] is the limit in probability of these sums along deterministic partitions with mesh tending to zero.

**Problem.** For a smooth function f and Brownian motion W, the Stratonovich integral satisfies the ordinary chain rule df(Wₜ) = f′(Wₜ) ∘ dWₜ.

**How the definition helps.** Endpoint averaging adds half the quadratic covariation \[f′(W), W\] to the Itô integral (our own). That term is half the time integral of f″(W), exactly the correction in Itô's formula, so the Stratonovich integral absorbs it (our own).

**Wikipedia:** [Stratonovich integral](https://en.wikipedia.org/wiki/Stratonovich_integral), [Itô calculus](https://en.wikipedia.org/wiki/It%C3%B4_calculus). It says: “Unlike the Itô calculus, Stratonovich integrals are defined such that the chain rule of ordinary calculus holds.”

**Sources:**

- [Stratonovich, R. L. (1966). A new representation for stochastic integrals and equations. SIAM Journal on Control 4, 362–371.](https://doi.org/10.1137/0304028)

### Pathwise uniqueness upgrades weak SDE existence to strong solutions (Yamada–Watanabe)

**Remember:** Separating pathwise uniqueness from law uniqueness lets Yamada–Watanabe fuse weak existence into strong SDE solutions.

*Makes the theorem clean to state or prove.* Rank \#6579. MSC 60H10 (Stochastic ordinary differential equations (aspects of stochastic analysis)). arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An SDE has pathwise uniqueness if any two solutions driven by the same Brownian motion on the same probability space with the same initial condition are indistinguishable.

**Problem.** Yamada–Watanabe theorem: an SDE admits a unique strong solution (a measurable functional of the driving Brownian motion) if and only if it admits a weak solution and satisfies pathwise uniqueness.

**How the definition helps.** Coupling two weak solutions to share one Brownian motion forces them to agree pathwise, collapsing the conditional law of the solution given W to a Dirac mass — i.e., a measurable function of W; the hard work is constructing the joint regular conditional coupling on path space (our own).

**Wikipedia:** [Yamada–Watanabe theorem](https://en.wikipedia.org/wiki/Yamada%E2%80%93Watanabe_theorem). It says: “The Yamada–Watanabe theorem is a result from probability theory saying that for a large class of stochastic differential equations a weak solution with pathwise uniqueness implies a strong solution and uniqueness in distribution.”

**Sources:**

- I. Karatzas &amp; S. E. Shreve, Brownian Motion and Stochastic Calculus (1991)

### Novikov's exponential integrability certifies true martingales for Girsanov's change

**Remember:** Requiring E\[exp(½ ∫<sub>0</sub><sup>T</sup> X<sub>s</sub>² ds)\] &lt; ∞ rules out strict local martingales, making ℰ(∫ X dW) a true Girsanov martingale.

*Rules out counterexamples.* Rank \#6613. MSC 60H05 (Stochastic integrals), 60G44. arXiv math.PR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Novikov's condition for an adapted process (X<sub>t</sub>)<sub>0 ≤ t ≤ T</sub> requires E\[exp(½ ∫<sub>0</sub><sup>T</sup> X<sub>t</sub>² dt)\] &lt; ∞.

**Problem.** Novikov's theorem: under Novikov's condition, the Doléans-Dade stochastic exponential ℰ(∫<sub>0</sub><sup>t</sup> X<sub>s</sub> dW<sub>s</sub>) = exp(∫<sub>0</sub><sup>t</sup> X<sub>s</sub> dW<sub>s</sub> − ½ ∫<sub>0</sub><sup>t</sup> X<sub>s</sub>² ds) is a true uniformly integrable martingale with E\[ℰ<sub>T</sub>\] = 1, validating Girsanov's measure change.

**How the definition helps.** The factor ½ inside the exponential exactly balances the quadratic-variation drift of the stochastic exponential, preventing mass loss at infinity via stopping-time scaling; the hard work is establishing the sharp constant ½ using Hölder's inequality on scaled exponentials (our own).

**Wikipedia:** [Novikov's condition](https://en.wikipedia.org/wiki/Novikov%27s_condition). It says: “In probability theory, Novikov's condition is the sufficient condition for a stochastic process which takes the form of the Radon–Nikodym derivative in Girsanov's theorem to be a martingale. If satisfied together with other conditions, Girsanov's theorem may be applied to a Brownian motion stochastic process to change from the original measure to the new measure defined by the Radon–Nikodym derivative.”

**Sources:**

- D. Revuz &amp; M. Yor, Continuous Martingales and Brownian Motion (1999)

### Defining the stochastic exponential by its SDE preserves local martingales

**Remember:** Solving Z<sub>t</sub> = 1 + ∫ Z<sub>s</sub> dX<sub>s</sub> builds in the −½⟨X⟩<sub>t</sub> correction automatically, keeping Z a local martingale for Girsanov.

*True by definition.* Rank \#8526. MSC 60H05 (Stochastic integrals), 60G44. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The stochastic exponential of a continuous semimartingale X is the unique continuous adapted process Z that solves an integral equation. The equation is Z(t) = 1 + ∫₀ᵗ Z(s) dX(s) for all t, almost surely. So Z − 1 is a stochastic integral against X (our own explanation).

**Problem.** If M is a continuous local martingale, its stochastic exponential is a local martingale. It need not be an ordinary martingale.

**How the definition helps.** When X is a continuous local martingale M, Z − 1 is the integral of a continuous adapted integrand against M, and such integrals are local martingales (our own explanation). Starting from the explicit formula exp(M − \[M\]/2) instead needs Itô's formula to reach this integral form (our own comparison).

**Wikipedia:** [Doléans-Dade exponential](https://en.wikipedia.org/wiki/Dol%C3%A9ans-Dade_exponential). It says: “Stochastic exponential of a local martingale is again a local martingale.”

**Sources:**

- [C. Doléans-Dade, Quelques applications de la formule de changement de variables pour les semimartingales, Z. Wahrscheinlichkeitstheorie verw. Gebiete 16 (1970)](https://doi.org/10.1007/BF00534595)

### Weak SDE solutions exist for Tanaka's equation where strong ones fail

**Remember:** Allowing the SDE to supply its own Brownian motion solves dX = sgn(X) dB even though X cannot be built from a fixed B.

*Makes the theorem clean to state or prove.* Rank \#9977. MSC 60H10 (Stochastic ordinary differential equations (aspects of stochastic analysis)). arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A weak solution of a stochastic differential equation consists of a filtered probability space, a Brownian motion B on it, and an adapted process X. Here X must solve the integral equation with B almost surely, so the solution chooses its own noise. A strong solution from a fixed start is adapted to the augmented filtration of a prescribed Brownian motion, making X a function of the noise.

**Problem.** For sgn(x) = 1 when x ≥ 0 and −1 otherwise, Tanaka’s equation dXₜ = sgn(Xₜ) dBₜ starts at X₀ = 0. It has a weak solution unique in law and no strong solution.

**How the definition helps.** Take X Brownian and set B = ∫sgn(X) dX; B is Brownian by Lévy's characterization, and since sgn² = 1, X solves the equation (our own). The same characterization makes every solution Brownian, so the law is unique (our own). By Tanaka's formula B depends only on \|X\|, which cannot reveal the sign of X, so X is not adapted to B (our own).

**Wikipedia:** [Tanaka equation](https://en.wikipedia.org/wiki/Tanaka_equation), [Yamada–Watanabe theorem](https://en.wikipedia.org/wiki/Yamada%E2%80%93Watanabe_theorem). It says: “Tanaka's equation is an example of a stochastic differential equation which admits a weak solution but has no strong solution.”

**Sources:**

- [T. Yamada and S. Watanabe, On the uniqueness of solutions of stochastic differential equations, Journal of Mathematics of Kyoto University 11 (1971)](https://doi.org/10.1215/kjm/1250523691)

### The adjoint of the Malliavin derivative defines the anticipating Skorokhod integral

**Remember:** Defining δ as the L²-adjoint of Malliavin derivative D extends Itô integration to anticipating processes with IBP.

*True by definition.* Rank \#5641. MSC 60H07 (Stochastic calculus of variations and the Malliavin calculus), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Skorokhod integral (divergence operator) δ is the closed L²-adjoint of the Malliavin derivative D, characterized by the duality identity E\[F δ(u)\] = E\[⟨DF, u⟩<sub>L²</sub>\] for all smooth Wiener functionals F.

**Problem.** The Skorokhod integral coincides with the Itô integral on all square-integrable adapted processes, extends stochastic integration to anticipating (non-adapted) integrands, and drives Malliavin integration by parts to prove density smoothness.

**How the definition helps.** Defining δ by duality makes the integration-by-parts formula E\[F δ(u)\] = E\[⟨DF, u⟩\] true by definition; the hard work is verifying that adapted integrands lie in Dom(δ) and match the Itô isometry (our own).

**Wikipedia:** [Skorokhod integral](https://en.wikipedia.org/wiki/Skorokhod_integral). It says: “Part of its importance is that it unifies several concepts: δ is an extension of the Itô integral to non-adapted processes; δ is the adjoint of the Malliavin derivative, which is fundamental to the stochastic calculus of variations (Malliavin calculus); δ is an infinite-dimensional generalization of the divergence operator from classical vector calculus.”

**Sources:**

- D. Nualart, The Malliavin Calculus and Related Topics (2006)

### Adding an adapted control Z<sub>t</sub> makes backward SDEs uniquely solvable

**Remember:** Solving for an adapted pair (Y<sub>t</sub>, Z<sub>t</sub>) with terminal target Y<sub>T</sub> = ξ makes BSDEs well posed and represents semilinear PDEs.

*Makes the theorem clean to state or prove.* Rank \#8742. MSC 60H10 (Stochastic ordinary differential equations (aspects of stochastic analysis)), 60H30, 45R05. arXiv math.PR, q-fin.MF. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A backward stochastic differential equation (BSDE) seeks an adapted pair of processes (Y<sub>t</sub>, Z<sub>t</sub>) satisfying Y<sub>t</sub> = ξ + ∫<sub>t</sub><sup>T</sup> f(s, Y<sub>s</sub>, Z<sub>s</sub>) ds − ∫<sub>t</sub><sup>T</sup> Z<sub>s</sub> dW<sub>s</sub> for a given F<sub>T</sub>-measurable terminal condition ξ.

**Problem.** Pardoux–Peng theorem: for square-integrable ξ and Lipschitz driver f, the BSDE has a unique adapted solution (Y, Z), providing a nonlinear Feynman–Kac representation for semilinear parabolic PDEs and dynamic hedging strategies.

**How the definition helps.** Running a standard SDE backward violates adaptedness, whereas introducing the martingale-representation control Z<sub>t</sub> absorbs future randomness continuously so Picard iteration contracts in L²; the hard work is applying martingale representation at every iteration step (our own).

**Wikipedia:** [Backward stochastic differential equation](https://en.wikipedia.org/wiki/Backward_stochastic_differential_equation). It says: “A backward stochastic differential equation (BSDE) is a stochastic differential equation with a terminal condition in which the solution is required to be adapted with respect to an underlying filtration. BSDEs naturally arise in various applications such as stochastic control, mathematical finance, and nonlinear Feynman–Kac formula.”

**Sources:**

- E. Pardoux &amp; S. Peng, Adapted solution of a backward stochastic differential equation (1990)

### Multiplicative ergodic cocycles split random matrix products into Lyapunov subspaces

**Remember:** Viewing random matrix products A<sub>n</sub> ⋯ A₁ as an ergodic cocycle splits ℝ<sup>d</sup> into invariant subspaces with Lyapunov rates.

*Makes the theorem clean to state or prove.* Rank \#10576. MSC 60H25 (Random operators and equations (aspects of stochastic analysis)), 37H15, 60B20. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A linear cocycle over a measure-preserving shift T is a random matrix product A<sup>(n)</sup>(ω) = A(T<sup>n−1</sup>ω) ⋯ A(ω) satisfying log<sup>+</sup> ‖A(ω)‖ ∈ L¹.

**Problem.** Oseledets multiplicative ergodic theorem: almost surely, (A<sup>(n)\*</sup> A<sup>(n)</sup>)<sup>1/(2n)</sup> converges to a positive matrix whose log eigenvalues λ₁ &gt; ⋯ &gt; λ<sub>r</sub> are the deterministic Lyapunov exponents, filtering ℝ<sup>d</sup> into invariant subspaces with exact growth rates lim (1/n) log ‖A<sup>(n)</sup> v‖ = λ<sub>i</sub>.

**How the definition helps.** Taking exterior powers ∧<sup>k</sup> A<sup>(n)</sup> turns products of the top k singular values into subadditive scalar norms controlled by Kingman's theorem; the hard work is aligning the singular-vector flags across n into one limiting Oseledets filtration (our own).

**Wikipedia:** [Oseledets theorem](https://en.wikipedia.org/wiki/Oseledets_theorem). It says: “In mathematics, the multiplicative ergodic theorem, or Oseledets theorem provides the theoretical background for computation of Lyapunov exponents of a nonlinear dynamical system. It was proved by Valery Oseledets (also spelled "Oseledec") in 1965 and reported at the International Mathematical Congress in Moscow in 1966.”

**Sources:**

- M. Viana, Lectures on Lyapunov Exponents (2014)

### Wiener chaos orthogonal polynomials diagonalize Gaussian L² spaces

**Remember:** Decomposing L²(Ω) into orthogonal Hermite chaos subspaces diagonalizes Ornstein–Uhlenbeck and Malliavin operators.

*Makes the theorem clean to state or prove.* Rank \#10391. MSC 60H07 (Stochastic calculus of variations and the Malliavin calculus), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wiener–Itô chaos expansion decomposes every square-integrable functional of a Gaussian white noise into an orthogonal sum of homogeneous Hermite polynomials (equivalently, iterated symmetric Itô integrals) of degree n ≥ 0.

**Problem.** Wiener–Itô chaos theorem: L²(Ω) = ⨁<sub>n=0</sub><sup>∞</sup> H<sub>n</sub> orthogonally, every iterated integral I<sub>n</sub>(f) has variance n! ‖f‖²<sub>L²</sub>, and the Ornstein–Uhlenbeck generator acts as multiplication by −n on the n-th chaos.

**How the definition helps.** Orthogonalizing polynomials against the Gaussian measure makes the Malliavin derivative, Skorokhod divergence, and Ornstein–Uhlenbeck semigroup act purely as degree-lowering, degree-raising, and diagonal number operators; the hard work is proving totality of Hermite functionals in L² (our own).

**Wikipedia:** [Polynomial chaos](https://en.wikipedia.org/wiki/Polynomial_chaos). It says: “Polynomial chaos (PC), also called polynomial chaos expansion (PCE) and Wiener chaos expansion, is a method for representing a random variable in terms of a polynomial function of other random variables. The polynomials are chosen to be orthogonal with respect to the joint probability distribution of these random variables. PCE was first introduced in 1938 by Norbert Wiener using Hermite polynomials to model stochastic processes with Gaussian random variables.”

**Sources:**

- D. Nualart, The Malliavin Calculus and Related Topics (2006)

### Wasserstein-Lipschitz coefficients make McKean–Vlasov SDEs well posed

**Remember:** Requiring coefficients Lipschitz in state and W₂-law turns mean-field McKean–Vlasov SDEs into contractions with unique laws.

*Makes the theorem clean to state or prove.* Rank \#9039. MSC 60H10 (Stochastic ordinary differential equations (aspects of stochastic analysis)), 35Q84. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A McKean–Vlasov equation dXₜ = b(Xₜ, μₜ) dt + σ(Xₜ, μₜ) dWₜ has coefficients that depend on μₜ, the law of the solution itself. The coefficients are Lipschitz in the point and in the law. Laws are compared by the Wasserstein distance W₂, the least L² distance between random variables with those laws.

**Problem.** If b and σ are globally Lipschitz in this sense and X₀ has finite variance, the McKean–Vlasov equation has a unique strong solution on every interval \[0,T\]. Its law is the unique solution of the nonlinear Fokker–Planck equation.

**How the definition helps.** Freeze a path of laws, solve the ordinary SDE, and take the law of its solution; a solution is a fixed point of this map (our own). W₂ is at most the L² distance of any pair of random variables with the given laws (our own). So standard SDE estimates make the map contract over short times (our own). Repeating it covers \[0,T\] (our own).

**Wikipedia:** [McKean–Vlasov process](https://en.wikipedia.org/wiki/McKean%E2%80%93Vlasov_process). It says: “Then for any T&gt;0 there is a unique strong solution to the McKean-Vlasov system of equations on \[0,T\]. Furthermore, its law is the unique solution to the non-linear Fokker–Planck equation”

**Sources:**

- [A.-S. Sznitman, Topics in propagation of chaos, École d'Été de Probabilités de Saint-Flour XIX — 1989, Lecture Notes in Mathematics 1464 (1991), 165–251](https://doi.org/10.1007/bfb0085169)

### Filtering the Malliavin derivative makes martingale representation explicit

**Remember:** Projecting the Malliavin derivative to E\[D<sub>t</sub> F \| F<sub>t</sub>\] explicitly gives the Itô integrand in F = E\[F\] + ∫ H<sub>t</sub> dW<sub>t</sub>.

*True by definition.* Rank \#12140. MSC 60H07 (Stochastic calculus of variations and the Malliavin calculus), 60G44. arXiv math.PR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a Malliavin-differentiable Wiener functional F ∈ D<sup>1,2</sup>, the Clark–Ocone integrand is the predictable projection t ↦ E\[D<sub>t</sub> F \| F<sub>t</sub>\] of its Malliavin derivative.

**Problem.** Clark–Ocone formula: every F ∈ D<sup>1,2</sup> satisfies F = E\[F\] + ∫<sub>0</sub><sup>T</sup> E\[D<sub>t</sub> F \| F<sub>t</sub>\] dW<sub>t</sub> almost surely, explicitly constructing the hedging integrand whose existence is only abstract in the martingale representation theorem.

**How the definition helps.** Because the Skorokhod adjoint matches the Itô integral on adapted processes, pairing F with any adapted Itô integral ∫ u dW yields E\[F ∫ u dW\] = E\[∫ (D<sub>t</sub> F) u<sub>t</sub> dt\] = E\[∫ E\[D<sub>t</sub> F \| F<sub>t</sub>\] u<sub>t</sub> dt\] in two lines; the hard work is closing the identity on D<sup>1,2</sup> (our own).

**Wikipedia:** [Clark–Ocone theorem](https://en.wikipedia.org/wiki/Clark%E2%80%93Ocone_theorem). It says: “In mathematics, the Clark–Ocone theorem (also known as the Clark–Ocone–Haussmann theorem or formula) is a theorem of stochastic analysis. It expresses the value of some function F defined on the classical Wiener space of continuous paths starting at the origin as the sum of its mean value and an Itô integral with respect to that path.”

**Sources:**

- D. Nualart, The Malliavin Calculus and Related Topics (2006)

### Hilbert–Schmidt integrability confines stochastic heat functions to 1D

**Remember:** Requiring finite ∫‖Φ(s)‖²<sub>HS</sub> ds shows space-time white noise stochastic heat solutions are L² functions only in 1D.

*Makes the theorem clean to state or prove.* Rank \#8771. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 35R60, 35K05. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let W be a cylindrical Wiener process on a Hilbert space U, a model of white noise whose covariance is the identity. The stochastic integral ∫Φ dW of operators Φ(s) from U to a Hilbert space H is defined exactly when ∫‖Φ(s)‖²HS ds is finite. Here ‖Φ‖²HS, the squared Hilbert–Schmidt norm, is the sum of ‖Φeᵢ‖² over an orthonormal basis (eᵢ) of U.

**Problem.** On the d-dimensional torus, the stochastic convolution ∫₀ᵗ exp((t−s)Δ) dW(s), with W space-time white noise, is an L²-valued random variable exactly when d = 1. So the linear stochastic heat equation has a function-valued mild solution only in dimension one.

**How the definition helps.** By the Itô isometry, E‖∫Φ dW‖² = E∫‖Φ‖²HS ds, so the question is only whether ∫₀ᵗ ‖exp(sΔ)‖²HS ds is finite (our own). This number is t plus the sum of (1 − exp(−2t\|k\|²))/(2\|k\|²) over the nonzero k in ℤᵈ (our own). That sum is finite exactly when the sum of 1/\|k\|² is finite, that is, when d = 1 (our own).

**Wikipedia:** [Stochastic partial differential equation](https://en.wikipedia.org/wiki/Stochastic_partial_differential_equation). It says: “For dimensions two and higher, solutions are not even function-valued, but can be made sense of as random distributions.”

**Paper or page:** [Introduction to SPDEs from Probability and PDE](https://arxiv.org/abs/2111.13160v3). It says: “is a continuous, H-valued, square integrable, local martingale.”

**Sources:**

- [A. Mayorcas, Introduction to SPDEs from Probability and PDE, arXiv:2111.13160](https://arxiv.org/abs/2111.13160)
- [G. Da Prato and J. Zabczyk, Stochastic Equations in Infinite Dimensions, Cambridge University Press (1992)](https://doi.org/10.1017/CBO9780511666223)

### Monotone coercive operators in Gelfand triples give unique variational SPDEs

**Remember:** Casting du = A(u)dt + B(u)dW in V ⊂ H ⊂ V\* with monotone coercive operators guarantees unique variational SPDE solutions.

*Makes the theorem clean to state or prove.* Rank \#8500. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 47H05, 35K92. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A variational solution of du = A(u) dt + B(u) dW uses a Gelfand triple V ⊂ H ⊂ V\*. Here V is a reflexive space inside a Hilbert space H, and H is identified with its own dual. The solution lies in L²(0,T;V), has continuous paths in H, and satisfies the equation as an identity in V\*.

**Problem.** Let A and B be monotone, meaning 2⟨A(u) − A(v), u − v⟩ + ‖B(u) − B(v)‖² ≤ C‖u − v‖²H for all u and v in V, with the Hilbert–Schmidt norm on B. Under further coercivity, growth and hemicontinuity conditions, each square-integrable initial value has exactly one variational solution, and E supₜ ‖u(t)‖²H is finite.

**How the definition helps.** Itô's formula for ‖u‖²H in the Gelfand triple, due to Krylov and Rozovskii, turns monotonicity into E‖u(t) − v(t)‖²H ≤ exp(Ct) E‖u(0) − v(0)‖²H (our own). Existence comes from Galerkin approximations and Minty's monotonicity trick, which identifies the weak limit of A(uₙ) without strong compactness (our own). With growth of order p − 1 in place of linear growth, the same method covers the stochastic p-Laplace and porous medium equations (our own).

**Paper or page:** [Introduction to SPDEs from Probability and PDE](https://arxiv.org/abs/2111.13160v3). It says: “Then there exists a unique, weak solution (uₜ)ₜ∈\[0,T\] to , in the sense of Definition . Furthermore, 𝔼(supₜ∈\[0,T\] ‖uₜ‖²H) &lt; ∞.”

**Sources:**

- [N. V. Krylov and B. L. Rozovskii, Stochastic evolution equations, Journal of Soviet Mathematics 16 (1981), 1233–1277](https://doi.org/10.1007/bf01084893)

### Retaining the first iterated Itô integral lifts SDE strong order to 1 (Milstein)

**Remember:** Adding ½ b(Y<sub>n</sub>) b'(Y<sub>n</sub>) ((ΔW<sub>n</sub>)² − Δt) from the Itô–Taylor expansion upgrades strong SDE convergence from order ½ to order 1.

*True by definition.* Rank \#9515. MSC 60H35 (Computational methods for stochastic equations (aspects of stochastic analysis)), 65C30. arXiv math.PR, math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Milstein scheme augments Euler–Maruyama with the second-order Itô–Taylor correction ½ b(Y<sub>n</sub>) b'(Y<sub>n</sub>) ((ΔW<sub>n</sub>)² − Δt), which equals b(Y<sub>n</sub>) b'(Y<sub>n</sub>) ∫<sub>t<sub>n</sub></sub><sup>t<sub>n+1</sub></sup> (W<sub>s</sub> − W<sub>t<sub>n</sub></sub>) dW<sub>s</sub>.

**Problem.** Milstein's theorem: for scalar (or commutative-noise) SDEs with smooth Lipschitz coefficients, the Milstein scheme achieves strong convergence order 1 (E\[\|X<sub>T</sub> − Y<sub>N</sub>\|\] = O(Δt)).

**How the definition helps.** Because Itô's lemma applied to b(X<sub>s</sub>) generates a leading O(Δt) martingale error term b b' ∫ (W<sub>s</sub> − W<sub>t<sub>n</sub></sub>) dW<sub>s</sub>, including that exact closed-form integral cancels the O(Δt<sup>1/2</sup>) global error; the hard work is estimating higher iterated integrals via Burkholder–Davis–Gundy (our own).

**Wikipedia:** [Milstein method](https://en.wikipedia.org/wiki/Milstein_method). It says: “In mathematics, the Milstein method is a technique for the approximate numerical solution of a stochastic differential equation. It is named after Grigori Milstein who first published it in 1974.”

**Sources:**

- P. E. Kloeden &amp; E. Platen, Numerical Solution of Stochastic Differential Equations (1992)

### Causal Volterra kernels extend stochastic equations to non-Markovian memory

**Remember:** Writing X<sub>t</sub> = f(t) + ∫<sub>0</sub><sup>t</sup> K(t,s) b(X<sub>s</sub>) ds + ∫<sub>0</sub><sup>t</sup> K(t,s) σ(X<sub>s</sub>) dW<sub>s</sub> solves singular memory without semimartingales.

*Makes the theorem clean to state or prove.* Rank \#5256. MSC 60H20 (Stochastic integral equations), 45D05. arXiv math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A stochastic Volterra integral equation writes X<sub>t</sub> = f(t) + ∫<sub>0</sub><sup>t</sup> K<sub>1</sub>(t, s) b(X<sub>s</sub>) ds + ∫<sub>0</sub><sup>t</sup> K<sub>2</sub>(t, s) σ(X<sub>s</sub>) dW<sub>s</sub> with causal kernels K<sub>i</sub>(t, s) depending on both observation time t and past time s ≤ t.

**Problem.** For L²-integrable causal kernels (including weakly singular Abel kernels (t − s)<sup>H − 1/2</sup>) and Lipschitz coefficients, Picard iteration yields unique adapted solutions modeling rough volatility and fractional memory processes.

**How the definition helps.** Integral formulation removes the need for a differential dX<sub>t</sub> when singular kernels destroy the semimartingale property, while causality keeps integrands adapted for Itô isometry estimates; the hard work is proving Gronwall bounds and resolvent formulas for singular kernels (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “A linear Volterra equation of the second kind is x(t)=f(t)+∫atK(t,s)x(s)ds. For a weakly singular kernel of the form K(t,s)=(t2−s2)−α with 0&lt;α&lt;1, Volterra integral equation of the first kind can conveniently be transformed into a classical Abel integral equation.”

**Sources:**

- E. Abi Jaber, M. Larsson &amp; S. Pulido, Affine Volterra processes (2019)

### Duhamel mild solutions turn 1D stochastic Allen–Cahn into a fixed point

**Remember:** Integrating against the heat semigroup e<sup>tΔ</sup> avoids differentiating rough noise, turning SPDEs into a Banach fixed point.

*Makes the theorem clean to state or prove.* Rank \#10863. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 35K57, 35R60. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A mild solution of ∂ₜφ = Δφ + F(φ) + ξ satisfies φ(t) = exp(tΔ)φ₀ + ∫₀ᵗ exp((t−s)Δ)F(φ(s)) ds + Z(t), where exp(tΔ) is the heat semigroup. Here Z, the stochastic convolution, solves the linear equation driven by the noise ξ. No derivative of φ appears, so φ needs only to be a continuous function.

**Problem.** With space-time white noise and locally Lipschitz F on the one-dimensional torus, the equation has a unique maximal mild solution, continuous in space and time. For the Allen–Cahn term F(φ) = φ − φ³, this solution exists for all time (our own).

**How the definition helps.** In dimension one Z is a continuous function, so the mild equation is a fixed-point problem with a continuous random forcing (our own). The contraction mapping theorem solves it path by path (our own). The solution is nowhere differentiable in space, so the equation cannot hold in the classical sense (our own).

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420v2). It says: “admits a unique maximal local mild solution φ taking values in 𝒞⁰. Moreover, this solution has continuous sample paths”

**Sources:**

- [N. Berglund, An introduction to singular stochastic PDEs: Allen–Cahn equations, metastability and regularity structures, arXiv:1901.07420](https://arxiv.org/abs/1901.07420)
- [G. Da Prato and J. Zabczyk, Stochastic Equations in Infinite Dimensions, Cambridge University Press (1992)](https://doi.org/10.1017/CBO9780511666223)

### Testing against Schwartz functions realizes Gaussian white noise

**Remember:** Pairing white noise with Schwartz tests gives centered Gaussians of L² covariance, realizing a random tempered distribution.

*Rules out counterexamples.* Rank \#12205. MSC 60H40 (White noise theory), 60G60. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Gaussian white noise on ℝⁿ is a random tempered distribution, a continuous linear functional on smooth test functions that decrease rapidly with all their derivatives. Its values on real tests are jointly centered Gaussian with covariance equal to their L² inner product, so orthonormal tests give independent standard normals (our own).

**Problem.** Exactly one probability law has these properties. On each fixed nonempty open ball, the noise almost surely has no square-integrable representative.

**How the definition helps.** The Bochner–Minlos theorem gives a unique law with this Gaussian characteristic functional. Inside a ball, infinitely many orthonormal smooth tests with compact support give independent standard normals, whose squares sum to infinity almost surely (our own). For a square-integrable representative, Bessel's inequality would bound that sum (our own).

**Paper or page:** [Multiparameter Lévy white noise theory and applications](https://arxiv.org/abs/2510.25525). It says: “There exists a unique probability measure $\\mathbb {P}$ on ${\\cal B}({\\cal S}'({\\mathbb { R}}<sup>n</sup>))$ with the following property:\\\[ \\mathbb {E}\[e<sup>i\\langle \\cdot ,\\phi \\rangle </sup>\]:=\\int \\limits <sub>\\cal S'</sub>e<sup>i\\langle \\omega , \\phi \\rangle </sup>d\\mathbb {P}(\\omega )=e<sup>{-\\tfrac</sup> {1}{2} \\Vert \\phi \\Vert ^2};\\quad i=\\sqrt{-1} \\\]”

**Sources:**

- [Multiparameter Lévy white noise theory and applications](https://arxiv.org/abs/2510.25525)

### Defining Brownian motion by covariance min(s, t) makes time inversion instant

**Remember:** A continuous centered Gaussian process with Cov(B<sub>s</sub>, B<sub>t</sub>) = min(s, t) keeps the exact same covariance for t B(1/t).

*True by definition.* Rank \#1204. MSC 60J65 (Brownian motion), 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Brownian motion is the centered Gaussian process with continuous paths and covariance min(s, t). Gaussian means that every finite linear combination of its values is normal, so the covariance fixes the law.

**Problem.** Let W be Brownian motion, and set V(0) = 0 and V(t) = t·W(1/t) for t &gt; 0. Then V is Brownian motion.

**How the definition helps.** V is centered Gaussian with covariance st·min(1/s, 1/t) = min(s, t), so only continuity remains (our own calculation). Paths of V are continuous for t &gt; 0, and at zero the Brownian strong law W(u)/u → 0 gives continuity (our own explanation). The independent-increment definition would need a proof that the inverted increments are independent (our own comparison).

**Wikipedia:** [Wiener process](https://en.wikipedia.org/wiki/Wiener_process). It says: “The Wiener process can be equivalently defined as a Gaussian process”

**Sources:**

- [D. Revuz and M. Yor, Continuous Martingales and Brownian Motion, 3rd edition, Springer (1999)](https://doi.org/10.1007/978-3-662-06400-9)

### Girsanov exponential weights absorb drift into a new Brownian motion

**Remember:** Reweighting path law by exp(∫ θ dW − ½∫ θ² dt) turns drifted W<sub>t</sub> − ∫ θ ds into Q-Brownian motion.

*True by definition.* Rank \#2408. MSC 60J57 (Multiplicative functionals and Markov processes), 60H10, 60J65. arXiv math.PR, q-fin.MF. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an adapted drift process θ<sub>t</sub>, the Cameron–Martin–Girsanov multiplicative functional is the stochastic exponential Z<sub>t</sub> = exp(∫₀<sup>t</sup> θ<sub>s</sub> dW<sub>s</sub> − (1/2) ∫₀<sup>t</sup> θ<sub>s</sub>² ds). When E\[Z<sub>T</sub>\] = 1, setting dQ = Z<sub>T</sub> dP defines an equivalent probability measure Q.

**Problem.** Under the reweighted measure Q, the shifted process W̃<sub>t</sub> = W<sub>t</sub> − ∫₀<sup>t</sup> θ<sub>s</sub> ds is a standard Brownian motion, allowing drift removal in SDEs and risk-neutral pricing in finance.

**How the definition helps.** By Itô's product rule, Z<sub>t</sub> W̃<sub>t</sub> has zero drift (the covariation d⟨Z, W⟩ = Z θ dt cancels −Z θ dt), so W̃<sub>t</sub> is a Q-local martingale with quadratic variation t, hence Q-Brownian by Lévy's characterization (our own). Verifying true martingality E\[Z<sub>T</sub>\] = 1 via Novikov's condition carries the remaining work (our own).

**Wikipedia:** [Girsanov theorem](https://en.wikipedia.org/wiki/Girsanov_theorem). It says: “Girsanov's theorem or the Cameron-Martin-Girsanov theorem explains how stochastic processes change under changes in measure.”

**Sources:**

- I. V. Girsanov, On transforming a certain class of stochastic processes by absolutely continuous substitution of measures, Theory Probab. Appl. 5 (1960)

### The infinitesimal generator turns Markov semigroups into Kolmogorov equations

**Remember:** Differentiating the transition semigroup at zero via Af = lim (P<sub>t</sub> f − f)/t turns Markov dynamics into ∂<sub>t</sub> u = Au.

*True by definition.* Rank \#850. MSC 60J35 (Transition functions, generators and resolvents), 47D07. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a continuous-time Markov semigroup (P<sub>t</sub>)<sub>t≥0</sub>, the infinitesimal generator is the linear operator Af = lim<sub>t↓0</sub> (P<sub>t</sub> f − f)/t on all functions f for which this uniform limit exists.

**Problem.** The semigroup obeys Kolmogorov's backward equation ∂<sub>t</sub> (P<sub>t</sub> f) = A(P<sub>t</sub> f) and its dual density obeys the forward (Fokker–Planck) equation ∂<sub>t</sub> ρ = A\*ρ; by Hille–Yosida, A determines (P<sub>t</sub>) uniquely.

**How the definition helps.** Applying the semigroup identity P<sub>t+h</sub> − P<sub>t</sub> = (P<sub>h</sub> − I)P<sub>t</sub> = P<sub>t</sub>(P<sub>h</sub> − I) and dividing by h turns the whole family of transition operators into one local differential operator A (our own). For diffusions, Itô's formula identifies A as a second-order elliptic operator, linking SDEs directly to PDEs (our own).

**Wikipedia:** [Infinitesimal generator (stochastic processes)](https://en.wikipedia.org/wiki/Infinitesimal_generator_%28stochastic_processes%29). It says: “The generator is used in evolution equations such as the Kolmogorov backward equation, which describes the evolution of statistics of the process; its L² Hermitian adjoint is used in evolution equations such as the Fokker–Planck equation.”

**Sources:**

- W. Feller, On the generation of unbounded semi-groups of bounded linear operators, Ann. of Math. 58 (1953), 166–174
- S. N. Ethier and T. G. Kurtz, Markov Processes: Characterization and Convergence, Wiley (1986)

### Feynman–Kac multiplicative weights turn Schrödinger potentials into expectations

**Remember:** Weighting paths by M<sub>t</sub> = exp(−∫₀<sup>t</sup> V(X<sub>s</sub>) ds) turns killing into E<sub>x</sub>\[f(X<sub>t</sub>) M<sub>t</sub>\], solving ∂<sub>t</sub> u = Lu − Vu.

*True by definition.* Rank \#4369. MSC 60J57 (Multiplicative functionals and Markov processes), 60J65, 35K15. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a Markov process X<sub>t</sub> with generator L and potential V, the Feynman–Kac multiplicative functional is M<sub>t</sub> = exp(−∫₀<sup>t</sup> V(X<sub>s</sub>) ds), defining the weighted semigroup (Q<sub>t</sub> f)(x) = E<sub>x</sub>\[f(X<sub>t</sub>) M<sub>t</sub>\].

**Problem.** The function u(t, x) = E<sub>x</sub>\[f(X<sub>t</sub>) exp(−∫₀<sup>t</sup> V(X<sub>s</sub>) ds)\] solves the parabolic PDE ∂<sub>t</sub> u = Lu − Vu with initial data f, representing heat flow with absorption or imaginary-time quantum mechanics.

**How the definition helps.** Because M<sub>s+t</sub> = M<sub>s</sub> · (M<sub>t</sub> ∘ θ<sub>s</sub>) is multiplicative along path shifts, Q<sub>t</sub> is a semigroup whose derivative at t = 0 adds −V(x) by the product rule, yielding ∂<sub>t</sub> u = Lu − Vu directly (our own). Ensuring integrability for singular potentials V requires Kato-class bounds (our own).

**Wikipedia:** [Feynman–Kac formula](https://en.wikipedia.org/wiki/Feynman%E2%80%93Kac_formula). It says: “The Feynman–Kac formula, named after Richard Feynman and Mark Kac, establishes a link between parabolic partial differential equations and stochastic processes.”

**Sources:**

- M. Kac, On distributions of certain Wiener functionals, Trans. Amer. Math. Soc. 65 (1949)

### Itô diffusions tie continuous Markov paths to elliptic second-order generators

**Remember:** Solving dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ(X<sub>t</sub>) dW<sub>t</sub> fixes a continuous Markov process whose generator is b·∇ + ½ tr(σσᵀ∇²).

*True by definition.* Rank \#2535. MSC 60J60 (Diffusion processes), 60H10. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A time-homogeneous Itô diffusion is a continuous process solving the autonomous SDE dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ(X<sub>t</sub>) dW<sub>t</sub> with Lipschitz drift b and diffusion matrix σ.

**Problem.** Every Itô diffusion has the strong Markov property and infinitesimal generator Lf = ∑ b<sub>i</sub> ∂<sub>i</sub> f + (1/2) ∑ (σσᵀ)<sub>ij</sub> ∂<sub>i</sub> ∂<sub>j</sub> f on C²<sub>c</sub>(ℝ<sup>d</sup>), unifying stochastic paths and second-order elliptic PDEs.

**How the definition helps.** Because the coefficients depend only on the current state X<sub>t</sub> and Brownian increments are independent of the past, Picard uniqueness gives the strong Markov property, while Itô's formula reads off Lf in one line (our own). Weak uniqueness when σ is degenerate or non-Lipschitz requires Stroock–Varadhan martingale-problem theory (our own).

**Wikipedia:** [Itô diffusion](https://en.wikipedia.org/wiki/It%C3%B4_diffusion), [Diffusion process](https://en.wikipedia.org/wiki/Diffusion_process). It says: “an Itô diffusion is a solution to a specific type of stochastic differential equation. That equation is similar to the Langevin equation used in physics to describe the Brownian motion of a particle subjected to a potential in a viscous fluid.”

**Sources:**

- B. Øksendal, Stochastic Differential Equations (2003)

### Logarithmic Sobolev inequalities give dimension-free entropy decay

**Remember:** Bounding Ent\_ν(f²) ≤ 2C ℰ(f, f) tensorizes across products and forces entropy decay at rate 2/C.

*Makes the theorem clean to state or prove.* Rank \#3822. MSC 60J46 (Dirichlet form methods in Markov processes), 60J35, 31C25. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Markov Dirichlet form ℰ with invariant measure ν satisfies a logarithmic Sobolev inequality with constant C if Ent\_ν(f²) = ∫ f² log(f² / ‖f‖₂²) dν ≤ 2C ℰ(f, f) for all smooth test functions f.

**Problem.** A log-Sobolev inequality holds if and only if the Markov semigroup is hypercontractive from L² to L<sup>q(t)</sup> and yields dimension-independent exponential decay of relative entropy and Gaussian concentration.

**How the definition helps.** Differentiating Ent\_ν(P<sub>t</sub> f) along the semigroup gives −4 ℰ(√(P<sub>t</sub> f), √(P<sub>t</sub> f)), so the inequality immediately yields Grönwall decay Ent\_ν(P<sub>t</sub> f) ≤ e<sup>−2t/C</sup> Ent\_ν(f), and subadditivity of entropy preserves the exact constant C under product measures (our own). Proving LSI for interacting or non-log-concave measures carries the hard work (our own).

**Wikipedia:** [Logarithmic Sobolev inequalities](https://en.wikipedia.org/wiki/Logarithmic_Sobolev_inequalities). It says: “Unlike classical Sobolev inequalities, Gross's log-Sobolev inequality does not have any dimension-dependent constant, which makes it applicable in the infinite-dimensional limit.”

**Sources:**

- L. Gross, Logarithmic Sobolev inequalities, Amer. J. Math. 97 (1975)

### The formal adjoint of the generator gives the Fokker–Planck density PDE

**Remember:** Integrating ∫ (Lf) p dx by parts shifts L to its adjoint L\*, yielding ∂<sub>t</sub> p = −∇·(bp) + ½∑ ∂<sub>i</sub>∂j(a{ij}p).

*True by definition.* Rank \#4558. MSC 60J60 (Diffusion processes), 35Q84, 82C31. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For an Itô diffusion with generator Lf = b·∇f + (1/2) ∑ a<sub>ij</sub> ∂<sub>i</sub> ∂<sub>j</sub> f, the Fokker–Planck (Kolmogorov forward) operator L\* is the formal L² adjoint obtained by integration by parts: L\* p = −∇·(bp) + (1/2) ∑ ∂<sub>i</sub> ∂j (a{ij} p).

**Problem.** The probability density p(t, x) of X<sub>t</sub> satisfies ∂<sub>t</sub> p = L\* p, and stationary densities solve the elliptic equation L\* p = 0 (immediately giving Boltzmann equilibrium e<sup>−2U/σ²</sup> for gradient drift −∇U).

**How the definition helps.** Differentiating E\[f(X<sub>t</sub>)\] = ∫ f(x) p(t, x) dx via Dynkin's formula equals ∫ (Lf)(x) p(t, x) dx = ∫ f(x) (L\* p)(t, x) dx for all smooth test functions f, forcing ∂<sub>t</sub> p = L\* p weakly at once (our own). Proving existence and smoothness of the density p uses Hörmander hypoellipticity (our own).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces, as in Brownian motion.”

**Sources:**

- H. Risken, The Fokker–Planck Equation (1996)

### Total-variation coupling bounds Markov mixing by failure to meet

**Remember:** Because TV(P, Q) ≤ P(X ≠ Y) for any coupling, coalescing two chains bounds distance to stationarity by P(τ<sub>couple</sub> &gt; t).

*True by definition.* Rank \#2948. MSC 60J27 (Continuous-time Markov processes on discrete state spaces), 60B10. arXiv math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A coupling of laws P and Q is a pair (X, Y) on one probability space with those separate laws. For laws on a countable set, the total variation distance is the least probability that X ≠ Y over all couplings. So the disagreement probability of any one coupling bounds it (our own).

**Problem.** Couple a continuous-time Markov chain on a countable set, started at a fixed state, with a stationary copy of law π that stays with it after they meet at time T. Then the first chain's total variation distance from π at time t is at most P(T &gt; t).

**How the definition helps.** At time t the two states form one coupling of the two laws, and they differ only if they have not yet met, so the distance is at most P(T &gt; t) (our own). The coupling definition agrees with the event definition, the supremum of \|P(A) − Q(A)\| over events A, by the maximal coupling (our own).

**Wikipedia:** [Total variation distance of probability measures](https://en.wikipedia.org/wiki/Total_variation_distance_of_probability_measures). It says: “The total variation distance (or half the norm) arises as the optimal transportation cost”

**Paper or page:** [Convergence Rate Analysis of the Join-the-Shortest-Queue System](https://arxiv.org/abs/2503.15736v2). It says: “let T = inf {t &gt; 0: Xₜ = Yₜ} denote the first time that they meet. Then dTV(ℙₓᵗ, π) ≤ ℙ(T ≥ t).”

**Sources:** none listed.

### Dynkin's formula turns Markov generators into stopping-time integrals

**Remember:** Compensating f(X<sub>t</sub>) by −∫₀<sup>t</sup> Lf(X<sub>s</sub>) ds creates a martingale, making E<sub>x</sub>\[f(X\_τ)\] = f(x) + E<sub>x</sub>\[∫₀<sup>τ</sup> Lf(X<sub>s</sub>) ds\].

*True by definition.* Rank \#4145. MSC 60J25 (Continuous-time Markov processes on general state spaces), 60J35, 31D05. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a Feller process X<sub>t</sub> with infinitesimal generator L and a function f in the domain of L, the compensated process M<sub>t</sub> = f(X<sub>t</sub>) − f(X<sub>0</sub>) − ∫₀<sup>t</sup> (Lf)(X<sub>s</sub>) ds is a martingale.

**Problem.** For any stopping time τ with E<sub>x</sub>\[τ\] &lt; ∞, Dynkin's formula gives E<sub>x</sub>\[f(X\_τ)\] = f(x) + E<sub>x</sub>\[∫₀<sup>τ</sup> (Lf)(X<sub>s</sub>) ds\], computing exit probabilities and mean hitting times directly from Lf.

**How the definition helps.** Subtracting the integrated instantaneous drift ∫ Lf(X<sub>s</sub>) ds cancels the semigroup derivative d/dt P<sub>t</sub> f = P<sub>t</sub> Lf, making M<sub>t</sub> a martingale so optional stopping yields Dynkin's formula in one line (our own). Verifying that a test function lies in the domain of L or localizing τ carries the remaining analytic work (our own).

**Wikipedia:** [Dynkin's formula](https://en.wikipedia.org/wiki/Dynkin%27s_formula). It says: “Dynkin's formula is a theorem giving the expected value of any suitably smooth function applied to a Feller process at a stopping time. It may be seen as a stochastic generalization of the (second) fundamental theorem of calculus.”

**Sources:**

- E. B. Dynkin, Markov Processes (1965)

### Brownian exit expectations solve the Dirichlet problem probabilistically

**Remember:** Setting u(x) = E<sub>x</sub>\[f(B\_τ)\] at domain exit gives harmonicity by rotational symmetry and strong Markov.

*True by definition.* Rank \#640. MSC 60J45 (Probabilistic potential theory), 60J65, 35J05. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a bounded domain D ⊂ ℝ<sup>d</sup> with continuous boundary data f, Kakutani's probabilistic Dirichlet candidate is u(x) = E<sub>x</sub>\[f(B<sub>τ<sub>D</sub></sub>)\], where τ<sub>D</sub> is the first exit time of Brownian motion from D.

**Problem.** The function u is harmonic inside D and attains the boundary value f(z) at every boundary point z regular for Brownian motion, solving the classical Dirichlet problem without PDE existence theory.

**How the definition helps.** By the strong Markov property at the first exit from any small ball B(x, r) ⊂ D and rotational symmetry of Brownian motion, u(x) equals its spherical average on ∂B(x, r), which makes u smooth and harmonic immediately (our own). Boundary continuity at z reduces to checking P<sub>z</sub>(τ<sub>D</sub> = 0) = 1 via Blumenthal's 0–1 law or Wiener's criterion (our own).

**Wikipedia:** [Dirichlet problem](https://en.wikipedia.org/wiki/Dirichlet_problem), [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “Given a function f that has values everywhere on the boundary of a region in ℝn, is there a unique continuous function u twice continuously differentiable in the interior and continuous on the boundary, such that u is harmonic in the interior and u=f on the boundary?”

**Sources:**

- S. Kakutani, Two-dimensional Brownian motion and harmonic functions, Proc. Imp. Acad. Tokyo 20 (1944)

### Doob's h-transform conditions Markov paths on null events via harmonic tilts

**Remember:** Tilting transitions by P<sup>h</sup><sub>t</sub>(x, dy) = (h(y)/h(x)) P<sub>t</sub>(x, dy) stays Markov and adds drift ∇log h.

*True by definition.* Rank \#7817. MSC 60J45 (Probabilistic potential theory), 60J50. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a Markov transition semigroup P<sub>t</sub> and a strictly positive harmonic (or excessive) function h with P<sub>t</sub> h = h, Doob's h-transform defines a new Markov semigroup by P<sup>h</sup><sub>t</sub>(x, dy) = (h(y)/h(x)) P<sub>t</sub>(x, dy).

**Problem.** The h-transformed process stays Markov with explicit generator L<sup>h</sup> f = h⁻¹ L(hf), realizing Brownian motion conditioned to stay positive (3D Bessel), exit at a single boundary point, or run backward in time.

**How the definition helps.** Because the factor h(y)/h(x) telescopes across Chapman–Kolmogorov products and P<sub>t</sub> h = h ensures total mass stays 1, the tilted kernel is automatically a Markov semigroup even when conditioning on a zero-probability future event (our own). Identifying the exact harmonic h for a given conditioning carries the remaining work (our own).

**Wikipedia:** [Doob's h-transform](https://en.wikipedia.org/wiki/Doob%27s_h-transform). It says: “The key advantage of Doob's h-transform is that the transition probabilities of the transformed process are explicitly given as functions of h. If X is an Itô diffusion, for example a Brownian motion, then under relatively mild conditions, the h-transformed process is again an Itô diffusion with an explicit drift term depending on ∇log h.”

**Sources:**

- J. L. Doob, Classical Potential Theory and Its Probabilistic Counterpart (1984)

### Kingman's coalescent traces ancestry backward as independent pair mergers

**Remember:** Merging each pair of n lineages backward at rate 1 gives Exp(k(k − 1)/2) waits and mean MRCA 2(1 − 1/n).

*True by definition.* Rank \#5320. MSC 60J90 (Coalescent processes), 92D10. arXiv math.PR, q-bio.PE. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Kingman's n-coalescent is a continuous-time Markov chain on partitions of {1, …, n} starting from singletons, where every unordered pair of blocks independently merges into one block at unit rate 1.

**Problem.** The n-coalescent is the universal scaling limit of genealogies in neutral Wright–Fisher and Moran populations, with explicit mean time to the most recent common ancestor E\[T<sub>MRCA</sub>\] = 2(1 − 1/n) &lt; 2 even as n → ∞.

**How the definition helps.** Because all C(k, 2) pairs compete independently at rate 1, the waiting time while k lineages remain is Exp(k(k − 1)/2), so summing 2/(k(k − 1)) telescopes to 2(1 − 1/n) in one line (our own). Proving convergence of discrete genealogies with selection or recombination needs ancestral selection/recombination graphs (our own).

**Wikipedia:** [Coalescent theory](https://en.wikipedia.org/wiki/Coalescent_theory). It says: “The model looks backward in time, merging alleles into a single ancestral copy according to a random process in coalescence events.”

**Sources:**

- J. F. C. Kingman, The coalescent, Stochastic Process. Appl. 13 (1982)

### Markov kernels extend transition matrices to uncountable state spaces

**Remember:** Pairing measurable functions in x with probability measures in A composes transitions on any space.

*Makes the theorem clean to state or prove.* Rank \#6751. MSC 60J05 (Discrete-time Markov processes on general state spaces), 60A10. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Markov kernel K(x, A) assigns a probability measure in the event A for each state x, while staying measurable in x for each fixed A. It acts on bounded measurable functions by (Kf)(x) = ∫ f(y) K(x, dy) and on measures by (μK)(A) = ∫ K(x, A) μ(dx).

**Problem.** Markov chains on arbitrary measurable spaces satisfy Chapman–Kolmogorov composition K<sup>m+n</sup> = K<sup>m</sup> K<sup>n</sup> and preserve invariant laws μK = μ, even when every single-point transition probability is zero.

**How the definition helps.** Because K acts both left on measures and right on functions via integration, n-step transitions compose associatively by Fubini's theorem without point masses (our own). Constructing a path measure on the infinite product space then follows from Ionescu-Tulcea's extension theorem (our own).

**Wikipedia:** [Markov kernel](https://en.wikipedia.org/wiki/Markov_kernel). It says: “a Markov kernel (also known as a stochastic kernel or probability kernel) is a map that in the general theory of Markov processes plays the role that the transition matrix does in the theory of Markov processes with a finite state space.”

**Sources:**

- S. P. Meyn and R. L. Tweedie, Markov Chains and Stochastic Stability (2009)

### Foster–Lyapunov drift certifies positive recurrence in one step

**Remember:** A nonnegative Lyapunov function dropping by at least ε outside a finite set forces finite mean return time.

*True by definition.* Rank \#10318. MSC 60J05 (Discrete-time Markov processes on general state spaces), 60J10, 37H30. arXiv math.PR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Foster–Lyapunov function is a nonnegative function V on the state space such that the one-step conditional expectation satisfies (PV)(x) ≤ V(x) − ε outside a finite (or petite) set C, while remaining finite on C.

**Problem.** An irreducible Markov chain admitting a Foster–Lyapunov drift function is positive recurrent and possesses a unique stationary probability distribution.

**How the definition helps.** The drift inequality makes V(X<sub>n</sub>) + ε n a nonnegative supermartingale until the hitting time τ<sub>C</sub> of C (our own). Optional stopping gives ε E<sub>x</sub>\[τ<sub>C</sub>\] ≤ V(x), bounding mean return times in one line without computing transition powers (our own).

**Wikipedia:** [Foster's theorem](https://en.wikipedia.org/wiki/Foster%27s_theorem). It says: “Foster's theorem, named after Gordon Foster, is used to draw conclusions about the positive recurrence of Markov chains with countable state spaces. It uses the fact that positive recurrent Markov chains exhibit a notion of "Lyapunov stability" in terms of returning to any state while starting from it within a finite time interval.”

**Sources:**

- F. G. Foster, On the stochastic matrices associated with certain queuing processes, Ann. Math. Stat. 24 (1953)

### Right-continuous filtrations force Blumenthal's germ zero–one law

**Remember:** Right-continuity at t = 0 makes germ events in ℱ<sub>0+</sub> independent of themselves, so P(A) ∈ {0, 1}.

*True by definition.* Rank \#10151. MSC 60J40 (Right processes), 60J25, 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a right-continuous Feller (or right) Markov process X<sub>t</sub> started at deterministic x, the germ σ-algebra is ℱ<sub>0+</sub> = ⋂<sub>t&gt;0</sub> ℱ<sub>t</sub>, capturing events determined by arbitrarily short initial path segments.

**Problem.** Every event A ∈ ℱ<sub>0+</sub> has probability 0 or 1 under P<sub>x</sub>, immediately proving that Brownian motion changes sign infinitely often in every interval (0, ε) and that hitting times of open/regular boundary points vanish cleanly.

**How the definition helps.** Right-continuity of the semigroup lets the Markov property pass to t ↓ 0, showing P<sub>x</sub>(A ∩ B) = P<sub>x</sub>(A) P<sub>x</sub>(B) for A ∈ ℱ<sub>0+</sub>, so taking B = A gives P<sub>x</sub>(A) = P<sub>x</sub>(A)² (our own). Checking whether a specific germ event has probability 0 or 1 still uses symmetry or Wiener's test (our own).

**Wikipedia:** [Blumenthal's zero–one law](https://en.wikipedia.org/wiki/Blumenthal%27s_zero%E2%80%93one_law). It says: “Blumenthal's zero–one law, named after Robert McCallum Blumenthal, is a statement about the nature of the beginnings of right continuous Feller process. Loosely, it states that any right continuous Feller process on \[0,∞) starting from deterministic point has also deterministic initial movement.”

**Sources:**

- R. M. Blumenthal, An extended Markov property, Trans. Amer. Math. Soc. 85 (1957)

### Symmetric α-stable jump processes realize the fractional Laplacian −(−Δ)<sup>α/2</sup>

**Remember:** Subordinating Brownian motion by an α/2-stable clock gives pure-jump α-stable processes generated by −(−Δ)<sup>α/2</sup>.

*True by definition.* Rank \#1609. MSC 60J76 (Jump processes on general state spaces), 60E07, 35R11. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For 0 &lt; α &lt; 2, the isotropic α-stable Lévy process on ℝ<sup>d</sup> has characteristic function E\[e<sup>i ξ·X<sub>t</sub></sup>\] = exp(−t \|ξ\|<sup>α</sup>), equivalently realized by time-changing Brownian motion with an independent (α/2)-stable subordinator.

**Problem.** Its infinitesimal generator is the nonlocal fractional Laplacian −(−Δ)<sup>α/2</sup>, solving fractional heat and nonlocal Dirichlet problems probabilistically with heavy-tailed exit distributions outside the boundary.

**How the definition helps.** In Fourier variables the Brownian symbol −\|ξ\|² composed with the (α/2)-stable Laplace exponent ψ(λ) = λ<sup>α/2</sup> immediately produces −\|ξ\|<sup>α</sup>, identifying the generator as −(−Δ)<sup>α/2</sup> (our own). Unlike Brownian motion, jump overshoots mean nonlocal Dirichlet problems require exterior data on all of D<sup>c</sup> (our own).

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian), [Stable distribution](https://en.wikipedia.org/wiki/Stable_distribution). It says: “the fractional Laplacian is an operator that generalizes the notion of the Laplace operator to fractional powers of spatial derivatives. It is frequently used in the analysis of nonlocal partial differential equations, especially in geometry and diffusion theory.”

**Sources:**

- K. Bogdan et al., Potential Analysis of Stable Processes and its Extensions (2009)

### Local time as occupation density turns path integrals into space integrals

**Remember:** Defining L<sub>t</sub><sup>a</sup> as the Radon–Nikodym density of occupation time gives ∫₀<sup>t</sup> g(B<sub>s</sub>) ds = ∫ g(a) L<sub>t</sub><sup>a</sup> da at once.

*True by definition.* Rank \#3548. MSC 60J55 (Local time and additive functionals), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The local time L<sub>t</sub><sup>a</sup> of a continuous semimartingale X (such as Brownian motion) at level a is the density of its occupation measure with respect to Lebesgue measure: μ<sub>t</sub>(A) = ∫₀<sup>t</sup> 1<sub>A</sub>(X<sub>s</sub>) d⟨X⟩<sub>s</sub> = ∫<sub>A</sub> L<sub>t</sub><sup>a</sup> da.

**Problem.** For every nonnegative Borel function g, the occupation times formula ∫₀<sup>t</sup> g(X<sub>s</sub>) d⟨X⟩<sub>s</sub> = ∫<sub>−∞</sub><sup>∞</sup> g(a) L<sub>t</sub><sup>a</sup> da holds simultaneously for all t, and L<sub>t</sub><sup>a</sup> extends Itô's formula to convex functions (Itô–Tanaka).

**How the definition helps.** Defining L<sub>t</sub><sup>a</sup> directly as the occupation density turns the occupation times formula into the definition of Radon–Nikodym integration (our own). The deep work is Trotter's theorem proving a jointly continuous version in (t, a) (our own).

**Wikipedia:** [Local time (mathematics)](https://en.wikipedia.org/wiki/Local_time_%28mathematics%29). It says: “local time is a stochastic process associated with semimartingale processes such as Brownian motion, that characterizes the amount of time a particle has spent at a given level.”

**Sources:**

- D. Revuz and M. Yor, Continuous Martingales and Brownian Motion (1999)

### Subordinators time-change Markov processes into jump semigroups via Bernstein symbols

**Remember:** Replacing clock t by an increasing Lévy subordinator S<sub>t</sub> turns Markov generator L into −ψ(−L).

*True by definition.* Rank \#12368. MSC 60J76 (Jump processes on general state spaces), 60G51, 60J35. arXiv math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A subordinator is a nondecreasing real-valued Lévy process S<sub>t</sub> with Laplace exponent ψ(λ) defined by E\[e<sup>−λ S<sub>t</sub></sup>\] = e<sup>−t ψ(λ)</sup>. Bochner subordination replaces deterministic time in an independent Markov process X by S<sub>t</sub>, forming Y<sub>t</sub> = X<sub>S<sub>t</sub></sub>.

**Problem.** The subordinated process X<sub>S<sub>t</sub></sub> is again a Markov process whose transition semigroup is Q<sub>t</sub> = ∫₀<sup>∞</sup> P<sub>s</sub> P(S<sub>t</sub> ∈ ds) and whose generator is the explicit functional calculus −ψ(−L).

**How the definition helps.** Because S<sub>t</sub> has stationary independent nonnegative increments independent of X, the semigroup property Q<sub>t+u</sub> = Q<sub>t</sub> Q<sub>u</sub> follows directly from convolution of the laws of S<sub>t</sub> and S<sub>u</sub>, diagonalizing the generator as −ψ(−L) (our own). Describing the jump measure of X<sub>S<sub>t</sub></sub> explicitly requires Phillips's theorem (our own).

**Wikipedia:** [Subordinator (mathematics)](https://en.wikipedia.org/wiki/Subordinator_%28mathematics%29). It says: “a subordinator is a stochastic process that is non-negative and whose increments are stationary and independent. Subordinators are a special class of Lévy process that play an important role in the theory of local time. In this context, subordinators describe the evolution of time within another stochastic process, the subordinated stochastic process.”

**Sources:**

- J. Bertoin, Subordinators: Examples and Applications, Lecture Notes in Math. 1717 (1999)

### The Chinese restaurant process builds exchangeable coalescent partitions sequentially

**Remember:** Seating newcomer n + 1 at table j with weight n<sub>j</sub> (or a new table with weight θ) yields exchangeable blocks.

*True by definition.* Rank \#7721. MSC 60J90 (Coalescent processes), 60G09. arXiv math.PR, stat.ML. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Chinese restaurant process with parameter θ &gt; 0, customer 1 sits at table 1, and customer n + 1 joins an occupied table of size n<sub>j</sub> with probability n<sub>j</sub>/(n + θ) or opens a new table with probability θ/(n + θ).

**Problem.** The resulting random partition of {1, …, n} is exchangeable (invariant under all permutations of customer arrival order) and has the exact Ewens(θ) partition distribution of neutral coalescent alleles.

**How the definition helps.** Multiplying the sequential seating probabilities yields θ<sup>K</sup> ∏ (n<sub>j</sub> − 1)! / (θ)<sub>n</sub>, which depends only on the table sizes {n<sub>j</sub>} and never on the arrival order, making exchangeability and consistency in n immediate (our own). Passing to the n → ∞ limit of sorted table frequencies produces the Poisson–Dirichlet law (our own).

**Wikipedia:** [Chinese restaurant process](https://en.wikipedia.org/wiki/Chinese_restaurant_process). It says: “each customer choosing to either sit at an occupied table with a probability proportional to the number of customers already there (i.e., they are more likely to sit at a table with many customers than few), or an unoccupied table. At time n, the n customers have been partitioned among m ≤ n tables (or blocks of the partition). The results of this process are exchangeable”

**Sources:**

- J. Pitman, Combinatorial Stochastic Processes, Lecture Notes in Math. 1875 (2006)

### Subtracting the endpoint line makes the Brownian bridge independent of W(1)

**Remember:** Defining B(t) = W(t) − t W(1) kills Cov(B(t), W(1)), splitting Brownian motion from its endpoint cleanly.

*True by definition.* Rank \#3737. MSC 60J65 (Brownian motion), 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The standard Brownian bridge is Brownian motion on \[0, 1\] with the straight line to its endpoint removed: B(t) = W(t) − t·W(1). This avoids conditioning on the event W(1) = 0, which has probability zero.

**Problem.** The entire bridge B is independent of W(1). Thus W(t) splits into B(t) and the independent random line t·W(1).

**How the definition helps.** The bridge and W(1) are jointly Gaussian with Cov(B(t), W(1)) = t − t = 0, so they are independent (our own calculation). Continuous paths pass this from rational times to the whole bridge (our own explanation). The split also gives the conditional law given W(1) = y, namely the law of B(t) + ty (our own explanation).

**Wikipedia:** [Brownian bridge](https://en.wikipedia.org/wiki/Brownian_bridge). It says: “is a standard Brownian bridge, independent of W(1).”

**Sources:**

- [D. Revuz and M. Yor, Continuous Martingales and Brownian Motion, 3rd edition, Springer (1999)](https://doi.org/10.1007/978-3-662-06400-9)

### Bessel radial drift (d − 1)/(2r) reduces Brownian transience to 1D

**Remember:** Setting R<sub>t</sub> = \|B<sub>t</sub>\| isolates dimension d in dR<sub>t</sub> = dW<sub>t</sub> + ((d − 1)/(2R<sub>t</sub>)) dt, proving d ≥ 3 transience.

*True by definition.* Rank \#7080. MSC 60J60 (Diffusion processes), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The δ-dimensional Bessel process (δ &gt; 0) is the nonnegative 1D diffusion solving dX<sub>t</sub> = dW<sub>t</sub> + ((δ − 1)/(2 X<sub>t</sub>)) dt; for integer δ = d ≥ 1 it coincides in law with the Euclidean norm \|B<sub>t</sub>\| of d-dimensional Brownian motion.

**Problem.** A single scale-function calculation s'(r) = r<sup>1−δ</sup> shows that d-dimensional Brownian motion never hits a single point for d ≥ 2 and is transient (\|B<sub>t</sub>\| → ∞) exactly when d ≥ 3.

**How the definition helps.** By rotational invariance of d-dimensional Brownian motion, the radial distance \|B<sub>t</sub>\| closes into a 1D Markov diffusion whose drift (d − 1)/(2r) determines its exact harmonic scale function (log r for d = 2, r<sup>2−d</sup> for d ≥ 3) immediately (our own). Constructing the process past zero for 0 &lt; δ &lt; 2 requires squared Bessel SDEs (our own).

**Wikipedia:** [Bessel process](https://en.wikipedia.org/wiki/Bessel_process). It says: “The n-dimensional Bessel process is the solution to the stochastic differential equation (SDE) dXt=dWt+n−12dtXt where W is a 1-dimensional Wiener process (Brownian motion)”

**Sources:**

- D. Revuz and M. Yor, Continuous Martingales and Brownian Motion, Ch. XI (1999)

### Branching random walks pin front speed to a Cramér exponential threshold

**Remember:** Pairing Galton–Watson branching with spatial steps makes E\[∑ e<sup>θ X<sub>u</sub></sup>\] = m(θ)<sup>n</sup> pin down the front speed.

*True by definition.* Rank \#12298. MSC 60J80 (Branching processes (Galton-Watson, birth-and-death, etc.)), 60F10. arXiv math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A branching random walk starts with one particle at the origin; in each generation every particle independently produces offspring displaced from its position by an i.i.d. point process of steps.

**Problem.** By the Hammersley–Kingman–Biggins theorem, the rightmost particle M<sub>n</sub> grows linearly with deterministic speed M<sub>n</sub> / n → inf<sub>θ&gt;0</sub> (log m(θ))/θ, where m(θ) = E\[∑ e<sup>θ X<sub>i</sub></sup>\] is the step Laplace transform.

**How the definition helps.** The additive martingale W<sub>n</sub>(θ) = m(θ)<sup>−n</sup> ∑<sub>\|u\|=n</sub> e<sup>θ X<sub>u</sub></sup> gives the upper bound M<sub>n</sub>/n ≤ (log m(θ))/θ in one line by Markov's inequality, while optimizing θ selects the exact critical speed (our own). Matching the lower bound and logarithmic correction requires spine decompositions and ballot theorems (our own).

**Wikipedia:** [Branching random walk](https://en.wikipedia.org/wiki/Branching_random_walk). It says: “a branching random walk is a stochastic process that generalizes both the concept of a random walk and of a branching process. At every generation (a point of discrete time), a branching random walk's value is a set of elements that are located in some linear space”

**Sources:**

- Z. Shi, Branching Random Walks, Lecture Notes in Math. 2151 (2015)

### Ewens's sampling formula gives the exact neutral allele-frequency spectrum

**Remember:** Putting rate-θ/2 Poisson mutations on Kingman's coalescent yields the exact Ewens allele-count law.

*True by definition.* Rank \#10311. MSC 60J95 (Applications of coalescent processes), 60J90, 92D10. arXiv math.PR, q-bio.PE. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Under the infinitely-many-alleles neutral coalescent with scaled mutation rate θ, Ewens's sampling formula assigns probability (n! / (θ(θ+1)⋯(θ+n−1))) ∏<sub>j=1</sub><sup>n</sup> (θ/j)<sup>a<sub>j</sub></sup> / a<sub>j</sub>! to seeing a<sub>j</sub> distinct alleles each present j times in a sample of size n.

**Problem.** The number of distinct alleles K<sub>n</sub> is a sufficient statistic for the mutation rate θ, and its distribution matches the cycle counts of a θ-biased random permutation.

**How the definition helps.** Tracing backwards in Kingman's coalescent, each lineage encounters either a mutation (rate θ/2) or a coalescence (rate (k − 1)/2), giving the exact Hoppe-urn / Chinese-restaurant recursion whose product solves in closed form (our own). Testing deviations from Ewens's formula detects non-neutral selection in DNA data (our own).

**Wikipedia:** [Ewens's sampling formula](https://en.wikipedia.org/wiki/Ewens%27s_sampling_formula). It says: “In population genetics, Ewens's sampling formula describes the probabilities associated with counts of how many different alleles are observed a given number of times in the sample.”

**Sources:**

- W. J. Ewens, The sampling theory of selectively neutral alleles, Theor. Popul. Biol. 3 (1972)

### Conductance bounds a reversible Markov chain's spectral gap and mixing time

**Remember:** Measuring the worst bottleneck ratio Φ = min Q(S, S<sup>c</sup>)/π(S) traps the spectral gap between Φ²/2 and 2Φ (Cheeger).

*True by definition.* Rank \#8865. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)), 05C81, 31C20. arXiv math.PR, cs.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a finite reversible Markov chain with stationary law π and transition matrix P, the conductance (bottleneck ratio) is Φ = min<sub>0 &lt; π(S) ≤ 1/2</sub> (∑<sub>x ∈ S, y ∉ S</sub> π(x) P(x, y)) / π(S).

**Problem.** The discrete Cheeger inequality of Jerrum–Sinclair and Lawler–Sokal bounds the spectral gap 1 − λ<sub>2</sub> by Φ²/2 ≤ 1 − λ<sub>2</sub> ≤ 2Φ, tying geometric bottlenecks directly to polynomial mixing times.

**How the definition helps.** Testing the Rayleigh quotient of 1 − P on a set indicator immediately gives the upper bound 1 − λ<sub>2</sub> ≤ 2Φ (our own). Conversely, slicing an eigenfunction by its superlevel sets relates the Dirichlet energy to cut flows, proving Φ²/2 ≤ 1 − λ<sub>2</sub> and reducing rapid mixing to a geometric isoperimetric estimate (our own).

**Wikipedia:** [Conductance (graph theory)](https://en.wikipedia.org/wiki/Conductance_%28graph_theory%29). It says: “For an ergodic reversible Markov chain with an underlying graph G, the conductance is a way to measure how hard it is to leave a small set of nodes.”

**Sources:**

- M. Jerrum and A. Sinclair, Approximating the permanent, SIAM J. Comput. 18 (1989), 1149–1178
- D. A. Levin, Y. Peres, and E. L. Wilmer, Markov Chains and Mixing Times, 2nd ed., AMS (2017)

### Gaussian covariance identifies Ornstein–Uhlenbeck as time-changed Brownian motion

**Remember:** Fixing Ornstein–Uhlenbeck by its centered Gaussian covariance identifies it with scaled e<sup>−θt</sup> W(e<sup>2θt</sup> − 1).

*True by definition.* Rank \#11611. MSC 60J60 (Diffusion processes), 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For θ, σ &gt; 0, the Ornstein–Uhlenbeck process started at zero is the continuous centered Gaussian process with covariance (σ²/2θ)(exp(−θ\|t−s\|) − exp(−θ(t+s))) for s, t ≥ 0. A continuous centered Gaussian process is determined in law by its covariance, so matching covariances identifies it.

**Problem.** For Brownian motion W, the process (σ/√(2θ)) exp(−θt) W(exp(2θt) − 1) has the law of the Ornstein–Uhlenbeck process started at zero.

**How the definition helps.** The time-changed process is continuous, centered and Gaussian, so one covariance computation identifies it. For s ≤ t its covariance is (σ²/2θ) exp(−θ(s + t))(exp(2θs) − 1), which equals the defining covariance. An equation-based definition would instead need to solve the linear equation and use the Itô isometry (our own comparison).

**Wikipedia:** [Ornstein–Uhlenbeck process](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Uhlenbeck_process). It says: “can be represented as a scaled, time-transformed Wiener process”

**Sources:** none listed.

### Brownian excursions isolate the canonical positive arches between zeros

**Remember:** Conditioning a Brownian bridge to stay positive defines the standard excursion arch, matching a 3D Bessel bridge.

*Makes the theorem clean to state or prove.* Rank \#8081. MSC 60J65 (Brownian motion), 60J55. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The standard Brownian excursion e(t) on \[0, 1\] is a Brownian bridge conditioned to remain strictly positive on (0, 1); equivalently, it is obtained by rescaling a single Brownian excursion straddling a fixed time between consecutive zeros.

**Problem.** In Itô's excursion theory, the excursions of Brownian motion away from zero indexed by local time form a Poisson point process whose duration-1 conditional law is the Brownian excursion—also identical to a 3D Bessel bridge (Williams).

**How the definition helps.** Splitting Brownian motion at its zero set decomposes the path into independent excursion atoms governed by one σ-finite excursion measure, turning path-functional laws into Poisson-process calculations (our own). Rigorously conditioning on the zero-probability positivity event uses h-transforms or Vervaat's cyclic shift (our own).

**Wikipedia:** [Brownian excursion](https://en.wikipedia.org/wiki/Brownian_excursion). It says: “a Brownian excursion process is a Wiener process conditioned to be positive and to take the value 0 at time 1. Alternatively, it is a Brownian bridge process conditioned to be positive.”

**Sources:**

- K. Itô, Poisson point processes attached to Markov processes, Proc. 6th Berkeley Symp. (1972)

### Quasi-stationary laws capture metastability before absorption

**Remember:** Requiring a law ν to stay unchanged when conditioned on surviving makes it a left eigenvector of the killed kernel.

*Makes the theorem clean to state or prove.* Rank \#11405. MSC 60J10 (Markov chains (discrete-time Markov processes on discrete state spaces)), 60J27. arXiv math.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Markov chain with an absorbing state 0 reached almost surely, a probability distribution ν on the transient states is quasi-stationary if starting from ν keeps P\_ν(X<sub>t</sub> ∈ A \| τ<sub>0</sub> &gt; t) = ν(A) for every t ≥ 0.

**Problem.** Every quasi-stationary distribution ν has an exponential survival time P\_ν(τ<sub>0</sub> &gt; t) = e<sup>−λt</sup> and solves ν Q = −λ ν (or ν P<sub>T</sub> = θ ν in discrete time) on the non-absorbing block.

**How the definition helps.** Conditioning on survival divides out the decay factor P\_ν(τ<sub>0</sub> &gt; t), turning invariance into a linear eigenvalue equation with Perron–Frobenius root giving the Yaglom limit (our own). Existence and uniqueness on infinite state spaces require subtle compactness or Foster–Lyapunov bounds (our own).

**Wikipedia:** [Quasi-stationary distribution](https://en.wikipedia.org/wiki/Quasi-stationary_distribution). It says: “a quasi-stationary distribution is a random process that admits one or several absorbing states that are reached almost surely, but is initially distributed such that it can evolve for a long time without reaching it.”

**Sources:**

- P. Collet, S. Martínez, and J. San Martín, Quasi-Stationary Distributions (2013)

### Piecewise-deterministic Markov processes unify flows and random jumps

**Remember:** Specifying an ODE flow φ, jump rate λ, and jump kernel Q defines all non-diffusion Markov models via one generator.

*Makes the theorem clean to state or prove.* Rank \#12923. MSC 60J25 (Continuous-time Markov processes on general state spaces), 60J76. arXiv math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A piecewise-deterministic Markov process (Davis) is specified by three local characteristics: a vector field governing deterministic ODE flow between jumps, a state-dependent jump rate λ(x), and a transition measure Q(x, dy) giving the post-jump state.

**Problem.** Every PDMP is a strong Markov process whose extended generator is the explicit integro-differential operator Lf(x) = Xf(x) + λ(x) ∫ (f(y) − f(x)) Q(x, dy), covering queues, storage, and non-reversible MCMC samplers.

**How the definition helps.** Packing deterministic motion and Poisson-driven jumps into three local ingredients isolates the randomness strictly at jump epochs, so Dynkin's formula and jump-chain invariance follow immediately (our own). Boundary jumps and non-explosion require checking that jump counts stay finite on bounded intervals (our own).

**Wikipedia:** [Piecewise-deterministic Markov process](https://en.wikipedia.org/wiki/Piecewise-deterministic_Markov_process). It says: “a piecewise-deterministic Markov process (PDMP) is a process whose behaviour is governed by random jumps at points in time, but whose evolution is deterministically governed by an ordinary differential equation between those times.”

**Sources:**

- M. H. A. Davis, Piecewise-deterministic Markov processes, J. R. Stat. Soc. B 46 (1984)

### Tanaka's local time isolates the boundary push of reflected Brownian motion

**Remember:** Defining L<sub>t</sub> = \|B<sub>t</sub>\| − ∫ sgn(B<sub>s</sub>) dB<sub>s</sub> exhibits the exact nondecreasing boundary push needed to keep \|B<sub>t</sub>\| ≥ 0.

*True by definition. Confidence: medium.* Rank \#5876. MSC 60J55 (Local time and additive functionals), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Tanaka local time at zero is what \|B\| has beyond its martingale part, for Brownian motion B started at zero. That is, L(t) = \|B(t)\| − ∫₀ᵗ sgn(B(s)) dB(s). Here sgn is 1 on positive numbers and −1 on negative numbers, and we may take it to be zero at zero.

**Problem.** For Brownian motion B started at zero, \|B\| is the sum of the martingale ∫₀ᵗ sgn(B(s)) dB(s) and the increasing process L(t). The process L can increase only when B is zero.

**How the definition helps.** The definition gives the decomposition at once, and the integral is a martingale because its integrand is bounded (our own explanation). The definition alone does not show that L increases, or that it grows only when B is zero (our own explanation). That needs the occupation limit, the time spent within ε of zero divided by 2ε, and its identification with L (our own explanation).

**Wikipedia:** [Local time (mathematics)](https://en.wikipedia.org/wiki/Local_time_%28mathematics%29). It says: “Tanaka's formula provides the explicit Doob–Meyer decomposition for the one-dimensional reflecting Brownian motion”

**Sources:**

- [D. Revuz and M. Yor, Continuous Martingales and Brownian Motion, 3rd edition, Springer (1999)](https://doi.org/10.1007/978-3-662-06400-9)

### Harris recurrence extends Markov chain convergence to uncountable spaces

**Remember:** Replacing a single atom by a small set A with P(x, ·) ≥ ερ lets split regeneration carry chain convergence to ℝ<sup>d</sup>.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2114. MSC 60J05 (Discrete-time Markov processes on general state spaces). arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Harris chain has a measurable region A that it visits infinitely often almost surely from every start, and from which it can restart afresh. Precisely, some ε &gt; 0 and probability measure ρ make the transition probability P(x,C) ≥ ερ(C) for every x in A and measurable C.

**Problem.** An aperiodic recurrent Harris chain with stationary distribution π converges to π in total variation from every start. Total variation distance is the largest difference between the probabilities that two distributions give to one event.

**How the definition helps.** On each visit to A, the chain restarts from ρ with probability ε (our own). These restarts are regeneration times that act like returns to a single state, and the convergence theorem for aperiodic positive Harris chains applies (our own). With diffuse transitions, a single point is returned to with probability zero, so no recurrent state is available (our own).

**Wikipedia:** [Harris chain](https://en.wikipedia.org/wiki/Harris_chain), [Markov chain](https://en.wikipedia.org/wiki/Markov_chain). It says: “Many results for discrete-time Markov chains with finite state space can be generalized to chains with uncountable state space through Harris chains.”

**Sources:** none listed.

### DLR conditional specifications define infinite-volume Gibbs phase transitions

**Remember:** Prescribing finite-box Boltzmann conditionals given outside spins defines Gibbs laws without infinite energy.

*Makes the theorem clean to state or prove.* Rank \#698. MSC 60K35 (Interacting random processes; statistical mechanics type models; percolation theory), 82B20, 37A60. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An infinite-volume Gibbs measure on a lattice spin space S<sup>ℤ<sup>d</sup></sup> is a probability measure μ whose conditional distribution inside every finite box Λ given the exterior configuration η<sub>Λ<sup>c</sup></sub> matches the finite-volume Boltzmann kernel Z\_Λ(η)⁻¹ exp(−β H\_Λ(σ \| η)).

**Problem.** Because total energy diverges on ℤ<sup>d</sup>, the Dobrushin–Lanford–Ruelle (DLR) specification makes equilibrium well-defined on infinite lattices and defines a phase transition cleanly as non-uniqueness of the Gibbs measure.

**How the definition helps.** Conditioning on the exterior boundary keeps the relative energy H\_Λ finite inside every box Λ, turning infinite-volume equilibrium into a consistent family of local probability kernels (our own). Proving uniqueness (Dobrushin) or multiplicity (Peierls contours) carries the real statistical-mechanics work (our own).

**Wikipedia:** [Gibbs measure](https://en.wikipedia.org/wiki/Gibbs_measure). It says: “in infinite systems, the total energy is no longer a finite number and cannot be used in the traditional construction of the probability distribution of a canonical ensemble.”

**Sources:**

- H.-O. Georgii, Gibbs Measures and Phase Transitions (2011)

### The Fortuin–Kasteleyn random-cluster model turns spin correlation into percolation

**Remember:** Weighting bonds by p<sup>\|ω\|</sup>(1 − p)<sup>\|E∖ω\|</sup> q<sup>k(ω)</sup> turns q-state Potts spin correlations into connectivity.

*True by definition.* Rank \#5466. MSC 60K35 (Interacting random processes; statistical mechanics type models; percolation theory), 82B43, 82B20. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Fortuin–Kasteleyn random-cluster measure on a finite graph G = (V, E) with parameters p ∈ \[0, 1\] and q &gt; 0 weights each edge subset ω ⊆ E proportionally to p<sup>\|ω\|</sup> (1 − p)<sup>\|E∖ω\|</sup> q<sup>k(ω)</sup>, where k(ω) is the number of connected components.

**Problem.** Assigning each cluster an independent uniform spin in {1, …, q} recovers the q-state Potts (q = 2 Ising) model, turning spin–spin correlation ⟨σ<sub>x</sub> = σ<sub>y</sub>⟩ − 1/q into the exact cluster-connection probability P(x ↔︎ y).

**How the definition helps.** In the joint Edwards–Sokal coupling of spins and bonds, two vertices in the same cluster share one spin while distinct clusters are independent, so spin correlation reduces identically to percolation connectivity and inherits FKG monotonicity for q ≥ 1 (our own). Computing critical exponents and conformal invariance still requires planar duality and parafermionic observables (our own).

**Wikipedia:** [Random cluster model](https://en.wikipedia.org/wiki/Random_cluster_model). It says: “the random cluster model is a random graph that generalizes and unifies the Ising model, Potts model, and percolation model.”

**Sources:**

- G. Grimmett, The Random-Cluster Model (2006)

### Subadditivity yields deterministic speeds and limit shapes in random media

**Remember:** Relaxing additivity to X<sub>0,m+n</sub> ≤ X<sub>0,m</sub> + X<sub>m,m+n</sub> still gives X<sub>0,n</sub>/n → inf E\[X<sub>0,n</sub>\]/n a.s.

*True by definition.* Rank \#7788. MSC 60K37 (Processes in random environments), 37A30, 60F15. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A stationary double-indexed family of integrable random variables X<sub>m,n</sub> (0 ≤ m &lt; n) is subadditive if X<sub>0,m+n</sub> ≤ X<sub>0,m</sub> + X<sub>m,m+n</sub> almost surely and the shifted process (X<sub>m+1,n+1</sub>) has the same law.

**Problem.** Kingman's subadditive ergodic theorem proves that X<sub>0,n</sub>/n converges almost surely and in L¹ to an invariant limit γ (constant when ergodic), establishing asymptotic passage speeds in first-passage percolation and Lyapunov exponents of random matrix products.

**How the definition helps.** Replacing exact additivity with the triangle inequality matches shortest-path times and submultiplicative norms directly, while Fekete's lemma pins down the expected limit γ = inf<sub>n</sub> E\[X<sub>0,n</sub>\]/n (our own). Controlling fluctuations around γn remains deeply open in first-passage percolation (our own).

**Wikipedia:** [Kingman's subadditive ergodic theorem](https://en.wikipedia.org/wiki/Kingman%27s_subadditive_ergodic_theorem). It says: “Intuitively, the subadditive ergodic theorem is a kind of random variable version of Fekete's lemma (hence the name ergodic).”

**Sources:**

- J. F. C. Kingman, The ergodic theory of subadditive stochastic processes, J. R. Stat. Soc. B 30 (1968)

### Hurst covariance defines fractional Brownian motion with exact H-self-similarity

**Remember:** Setting Cov(B<sup>H</sup><sub>t</sub>, B<sup>H</sup><sub>s</sub>) = (\|t\|<sup>2H</sup> + \|s\|<sup>2H</sup> − \|t − s\|<sup>2H</sup>)/2 forces H-self-similarity and memory.

*True by definition.* Rank \#6291. MSC 60K50 (Anomalous diffusion models (subdiffusion, superdiffusion, continuous-time random walks, etc.)), 60G22, 60G15. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fractional Brownian motion B<sup>H</sup>(t) with Hurst index H ∈ (0, 1) is the unique centered continuous Gaussian process with covariance E\[B<sup>H</sup>(t) B<sup>H</sup>(s)\] = (1/2)(\|t\|<sup>2H</sup> + \|s\|<sup>2H</sup> − \|t − s\|<sup>2H</sup>).

**Problem.** B<sup>H</sup> is H-self-similar (B<sup>H</sup>(ct) =<sup>d</sup> c<sup>H</sup> B<sup>H</sup>(t)), has stationary increments with variance \|t − s\|<sup>2H</sup> (subdiffusive for H &lt; 1/2, superdiffusive long-range memory for H &gt; 1/2), and reduces to Brownian motion at H = 1/2.

**How the definition helps.** Because a centered Gaussian process is fixed by its covariance, the homogeneity of \|t\|<sup>2H</sup> makes H-self-similarity and E\[(B<sup>H</sup><sub>t</sub> − B<sup>H</sup><sub>s</sub>)²\] = \|t − s\|<sup>2H</sup> two-line algebraic checks (our own). For H ≠ 1/2, B<sup>H</sup> is not a semimartingale, so stochastic integration requires Young, Malliavin, or rough-path calculus (our own).

**Wikipedia:** [Fractional Brownian motion](https://en.wikipedia.org/wiki/Fractional_Brownian_motion). It says: “fBm is a continuous-time Gaussian process BH(t) on \[0,T\], that starts at zero, has expectation zero for all t in \[0,T\], and has the following covariance function: E\[BH(t),BH(s)\]=12(\|t\|2H+\|s\|2H−\|t−s\|2H), where H is a real number in (0, 1), called the Hurst index”

**Sources:**

- B. B. Mandelbrot and J. W. Van Ness, Fractional Brownian motions, fractional noises and applications, SIAM Rev. 10 (1968)

### Single-occupancy exclusion gives ASEP Bernoulli product equilibria

**Remember:** Blocking jumps onto occupied sites keeps i.i.d. Bernoulli(ρ) invariant and drives Burgers flux ρ(1 − ρ).

*True by definition.* Rank \#6495. MSC 60K35 (Interacting random processes; statistical mechanics type models; percolation theory), 82C22. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the asymmetric simple exclusion process (ASEP) on {0, 1}<sup>ℤ</sup>, each particle independently attempts jumps right at rate p and left at rate q, succeeding only if the target site is empty.

**Problem.** Every i.i.d. Bernoulli(ρ) product measure on {0, 1}<sup>ℤ</sup> is stationary for ASEP, its hydrodynamic density limit solves the inviscid Burgers equation ∂<sub>t</sub> ρ + (p − q) ∂<sub>x</sub>(ρ(1 − ρ)) = 0, and current fluctuations reach Tracy–Widom/KPZ universality.

**How the definition helps.** Under product Bernoulli(ρ), the probability of an occupied-empty pair (1, 0) equals ρ(1 − ρ), identical to (0, 1), so pairwise inflow and outflow telescope to zero across every finite cylinder event (our own). Deriving exact KPZ fluctuation exponents relies on Bethe ansatz or Macdonald-process integrability (our own).

**Wikipedia:** [Asymmetric simple exclusion process](https://en.wikipedia.org/wiki/Asymmetric_simple_exclusion_process). It says: “Each particle waits a random amount of time having the distribution of an exponential random variable with mean one and then attempts a jump, one site to the right with probability p and one site to the left with probability q. However, the jump is performed only if there is no particle at the target site.”

**Sources:**

- F. Spitzer, Interaction of Markov processes, Adv. Math. 5 (1970)

### Heavy-traffic scaling collapses G/G/1 queues to reflected Brownian motion

**Remember:** Rescaling G/G/1 queue length by (1 − ρ) as ρ ↑ 1 collapses general queues to reflected Brownian motion.

*True by definition.* Rank \#9605. MSC 60K30 (Applications of queueing theory (congestion, allocation, storage, traffic, etc.)), 60K25, 60F17. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In heavy-traffic diffusion scaling, one sends traffic intensity ρ<sub>n</sub> = λ<sub>n</sub> / μ<sub>n</sub> ↑ 1 at rate 1 − ρ<sub>n</sub> \~ c / √n while rescaling time by n and queue length (or workload) by 1/√n.

**Problem.** By Kingman–Iglehart–Whitt heavy-traffic limits, the rescaled G/G/1 queue converges weakly to reflected Brownian motion with drift −c and variance σ² = λ(c<sub>a</sub>² + c<sub>s</sub>²), whose stationary law is exponential and yields Kingman's formula.

**How the definition helps.** Under Skorokhod reflection Γ(x)(t) = x(t) − inf<sub>s≤t</sub> x(s) ∧ 0, Lindley's queue is a continuous map of the centered arrival-minus-service random walk, so Donsker's invariance principle and continuous mapping give reflected Brownian motion at once (our own). Extending the reflection map to multidimensional queueing networks requires Harrison–Reiman oblique reflection (our own).

**Wikipedia:** [Heavy traffic approximation](https://en.wikipedia.org/wiki/Heavy_traffic_approximation), [Reflected Brownian motion](https://en.wikipedia.org/wiki/Reflected_Brownian_motion). It says: “John Kingman, who showed that when the utilisation parameter of an M/M/1 queue is near 1, a scaled version of the queue length process can be accurately approximated by a reflected Brownian motion.”

**Sources:**

- J. F. C. Kingman, The single server queue in heavy traffic, Proc. Cambridge Philos. Soc. 57 (1961)

### Graphical arrow reversal makes the contact process self-dual

**Remember:** Building the contact process from Poisson arrows and recovery marks makes time reversal yield self-duality.

*True by definition.* Rank \#10249. MSC 60K35 (Interacting random processes; statistical mechanics type models; percolation theory), 60J27. arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the contact process on a graph, each infected site recovers at rate 1 and infects each neighbor at rate λ; Harris's graphical construction realizes all initial sets simultaneously via space-time Poisson recovery crosses and directed infection arrows.

**Problem.** Reversing time and arrow directions shows the contact process is self-dual: P<sub>A</sub>(ξ<sub>t</sub> ∩ B ≠ ∅) = P<sub>B</sub>(ξ<sub>t</sub> ∩ A ≠ ∅), equating the survival probability from a single site with the density of the upper invariant measure.

**How the definition helps.** A path of arrows from A at time 0 to B at time t avoiding recovery marks is literally a reversed path from B at time t to A at time 0, and Poisson processes are invariant under time reversal (our own). Proving extinction at the critical point λ<sub>c</sub> on ℤ<sup>d</sup> required Bezuidenhout–Grimmett block renormalization (our own).

**Wikipedia:** [Contact process (mathematics)](https://en.wikipedia.org/wiki/Contact_process_%28mathematics%29). It says: “each site remains occupied for a random time period which is exponentially distributed parameter 1 and places descendants at every vacant neighboring site at times of events of a Poisson process parameter λ during this period.”

**Sources:**

- T. M. Liggett, Interacting Particle Systems (1985)

### Markov renewal kernels decouple jump transitions from general holding times

**Remember:** Specifying kernel Q<sub>ij</sub>(t) = P(J<sub>n+1</sub>=j, ΔT ≤ t \| J<sub>n</sub>=i) preserves Markov jumps with arbitrary holds.

*Makes the theorem clean to state or prove.* Rank \#10191. MSC 60K15 (Markov renewal processes, semi-Markov processes), 60K05. arXiv math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov renewal process (J<sub>n</sub>, T<sub>n</sub>) specifies a semi-Markov kernel Q<sub>ij</sub>(t) = P(J<sub>n+1</sub> = j, T<sub>n+1</sub> − T<sub>n</sub> ≤ t \| J<sub>n</sub> = i), and its piecewise-constant interpolation Z<sub>t</sub> = J<sub>N(t)</sub> is a semi-Markov process.

**Problem.** Every semi-Markov process has an embedded discrete Markov chain J<sub>n</sub> with transition matrix P<sub>ij</sub> = Q<sub>ij</sub>(∞), and its stationary state probabilities equal π<sub>i</sub> m<sub>i</sub> / ∑<sub>k</sub> π<sub>k</sub> m<sub>k</sub>, weighted by mean sojourn times m<sub>i</sub>.

**How the definition helps.** Requiring the Markov property only at jump epochs T<sub>n</sub> frees holding times from the exponential distribution while keeping returns to any state i exact renewal cycles (our own). Analyzing transient behavior requires solving coupled systems of Markov renewal integral equations (our own).

**Wikipedia:** [Markov renewal process](https://en.wikipedia.org/wiki/Markov_renewal_process), [Semi-Markov process](https://en.wikipedia.org/wiki/Semi-Markov_process). It says: “Markov renewal processes are a class of random processes in probability and statistics that generalize the class of Markov jump processes.”

**Sources:**

- E. Çinlar, Introduction to Stochastic Processes, Ch. 10 (1975)

### Heavy-tailed waiting times turn continuous-time random walks into subdiffusion

**Remember:** Replacing finite-mean waits by power-law traps P(τ &gt; t) \~ t<sup>−α</sup> scales CTRW spreading as t<sup>α</sup> (subdiffusion).

*True by definition.* Rank \#8342. MSC 60K50 (Anomalous diffusion models (subdiffusion, superdiffusion, continuous-time random walks, etc.)), 60K15, 82C41. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A continuous-time random walk (CTRW) generalizes a random walk by inserting i.i.d. random waiting times τ<sub>i</sub> between spatial jumps X<sub>i</sub>, yielding X(t) = ∑<sub>i=1</sub><sup>N(t)</sup> X<sub>i</sub>.

**Problem.** When jump variance is finite but waiting times have infinite mean with tail P(τ &gt; t) \~ t<sup>−α</sup> (0 &lt; α &lt; 1), the scaling limit is Brownian motion time-changed by an inverse α-stable subordinator, giving subdiffusion E\[X(t)²\] \~ t<sup>α</sup> and a time-fractional diffusion PDE.

**How the definition helps.** Because the renewal clock N(t) grows only like t<sup>α</sup> instead of t when waiting times have tail t<sup>−α</sup>, plugging N(t) into the standard diffusive variance Var(∑<sub>i=1</sub><sup>n</sup> X<sub>i</sub>) = σ² n produces sublinear t<sup>α</sup> spreading immediately (our own). Deriving the exact Montroll–Weiss Fourier–Laplace density requires Tauberian inversion (our own).

**Wikipedia:** [Continuous-time random walk](https://en.wikipedia.org/wiki/Continuous-time_random_walk), [Anomalous diffusion](https://en.wikipedia.org/wiki/Anomalous_diffusion). It says: “a continuous-time random walk (CTRW) is a generalization of a random walk where the wandering particle waits for a random time between jumps. It is a stochastic jump process with arbitrary distributions of jump lengths and waiting times.”

**Sources:**

- E. W. Montroll and G. H. Weiss, Random walks on lattices II, J. Math. Phys. 6 (1965)

### The Lundberg adjustment coefficient gives exponential insurance ruin bounds

**Remember:** Choosing R &gt; 0 with E\[e<sup>R(S<sub>t</sub> − ct)</sup>\] = 1 makes e<sup>−R U<sub>t</sub></sup> a martingale, yielding ruin bound ψ(u) ≤ e<sup>−Ru</sup>.

*True by definition.* Rank \#10645. MSC 60K10 (Applications of renewal theory (reliability, demand theory, etc.)), 60G51, 91G05. arXiv math.PR, q-fin.RM. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In the Cramér–Lundberg surplus process U<sub>t</sub> = u + ct − ∑<sub>i=1</sub><sup>N<sub>t</sub></sup> Y<sub>i</sub> with positive safety loading c &gt; λ E\[Y\], the Lundberg adjustment coefficient R &gt; 0 is the unique positive root of λ(M<sub>Y</sub>(R) − 1) = cR.

**Problem.** Whenever the adjustment coefficient R exists, the ultimate probability of ruin ψ(u) = P(inf<sub>t</sub> U<sub>t</sub> &lt; 0 \| U<sub>0</sub> = u) obeys Lundberg's inequality ψ(u) ≤ e<sup>−Ru</sup> and Cramér–Lundberg asymptotics ψ(u) \~ C e<sup>−Ru</sup>.

**How the definition helps.** At the exact root R, the drift of the compound Poisson exponential vanishes, making M<sub>t</sub> = exp(−R U<sub>t</sub>) a nonnegative martingale; optional stopping at ruin time τ gives e<sup>−Ru</sup> = E\[e<sup>−R U\_τ</sup> 1<sub>τ&lt;∞</sub>\] ≥ P(τ &lt; ∞) since U\_τ &lt; 0 (our own). Computing the sharp prefactor C requires the renewal equation for ψ(u) (our own).

**Wikipedia:** [Ruin theory](https://en.wikipedia.org/wiki/Ruin_theory). It says: “ruin theory (sometimes risk theory or collective risk theory) uses mathematical models to describe an insurer's vulnerability to insolvency/ruin. In such models key quantities of interest are the probability of ruin, distribution of surplus immediately prior to ruin, and deficit at time of ruin.”

**Sources:**

- S. Asmussen and H. Albrecher, Ruin Probabilities (2010)

### Phase-type distributions close general waits under finite Markov matrix algebra

**Remember:** Defining positive laws as finite-CTMC absorption times gives P(T &gt; t) = α e<sup>St</sup> 1 and closes convolutions.

*True by definition.* Rank \#10542. MSC 60K15 (Markov renewal processes, semi-Markov processes), 60K25. arXiv math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A phase-type distribution PH(α, S) is the distribution of the time until absorption of a finite-state continuous-time Markov chain with initial distribution α on transient phases and transient sub-generator matrix S.

**Problem.** Phase-type laws are dense in all distributions on \[0, ∞), have explicit survival function α e<sup>St</sup> 1 and moments k! α (−S)<sup>−k</sup> 1, and are closed under finite mixtures, convolutions, minima, and maxima.

**How the definition helps.** Representing a general non-exponential duration as a hidden finite Markov chain lets convolutions chain two phase blocks in series and minima take their Kronecker sum, keeping non-Markovian queues Markovian on an expanded phase space (our own). Parameter fitting and minimal phase representation remain non-unique (our own).

**Wikipedia:** [Phase-type distribution](https://en.wikipedia.org/wiki/Phase-type_distribution). It says: “The distribution can be represented by a random variable describing the time until absorption of a Markov process with one absorbing state. Each of the states of the Markov process represents one of the phases.”

**Sources:**

- M. F. Neuts, Matrix-Geometric Solutions in Stochastic Models (1981)

### The matrix-geometric rate matrix R solves quasi-birth–death equilibria

**Remember:** Replacing scalar birth–death ratios by the minimal root R of A<sub>0</sub> + R A<sub>1</sub> + R² A<sub>2</sub> = 0 gives π<sub>k</sub> = π<sub>0</sub> R<sup>k</sup>.

*True by definition.* Rank \#12029. MSC 60K20 (Applications of Markov renewal processes (reliability, queueing networks, etc.)), 60K25. arXiv math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quasi-birth–death (QBD) process is a block-tridiagonal CTMC on levels k ≥ 0 with repeating blocks (A<sub>2</sub>, A<sub>1</sub>, A<sub>0</sub>) for down, within-level, and up jumps; its rate matrix R is the minimal nonnegative solution to A<sub>0</sub> + R A<sub>1</sub> + R² A<sub>2</sub> = 0.

**Problem.** A positive-recurrent QBD process has the exact matrix-geometric stationary distribution π<sub>k</sub> = π<sub>0</sub> R<sup>k</sup> for all levels k ≥ 1, generalizing geometric M/M/1 queue lengths to phase-type arrivals and services.

**How the definition helps.** The repeating block structure makes first-passage returns from level k + 1 to level k independent of k, so substituting π<sub>k</sub> = π<sub>0</sub> R<sup>k</sup> collapses the infinite balance equations to the single finite quadratic equation A<sub>0</sub> + R A<sub>1</sub> + R² A<sub>2</sub> = 0 (our own). Computing R efficiently uses logarithmic reduction or cyclic reduction (our own).

**Wikipedia:** [Matrix geometric method](https://en.wikipedia.org/wiki/Matrix_geometric_method), [Quasi-birth–death process](https://en.wikipedia.org/wiki/Quasi-birth%E2%80%93death_process). It says: “the matrix geometric method is a method for the analysis of quasi-birth–death processes, continuous-time Markov chain whose transition rate matrix has a repetitive block structure.”

**Sources:**

- G. Latouche and V. Ramaswami, Introduction to Matrix Analytic Methods in Stochastic Modeling (1999)

### Markov-modulated fluid queues turn buffer overflow into an eigenvalue problem

**Remember:** Driving continuous reservoir drift by a finite CTMC turns buffer overflow tails into matrix exponentials.

*Makes the theorem clean to state or prove.* Rank \#11608. MSC 60K30 (Applications of queueing theory (congestion, allocation, storage, traffic, etc.)), 60J25. arXiv math.PR, cs.PF. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A stochastic fluid queue tracks a continuous buffer content X(t) ≥ 0 whose net inflow rate r<sub>J(t)</sub> is controlled by a background finite-state continuous-time Markov chain J(t) with generator Q, reflected at zero.

**Problem.** The stationary buffer distribution F(x) = (P(X ≤ x, J = i)) satisfies the linear ODE F'(x) R = F(x) Q, giving explicit spectral exponential-sum tail probabilities for network switches and dams.

**How the definition helps.** Replacing discrete customer arrivals with continuous piecewise-linear flow governed by Q turns the forward Kolmogorov equation into a constant-coefficient matrix ODE whose stable eigenvalues z<sub>k</sub> &lt; 0 immediately yield the overflow tail (our own). Determining the boundary mass vector F(0) matches the unstable modes of R⁻¹Q (our own).

**Wikipedia:** [Fluid queue](https://en.wikipedia.org/wiki/Fluid_queue). It says: “a fluid queue (fluid model, fluid flow model or stochastic fluid model) is a mathematical model used to describe the fluid level in a reservoir subject to randomly determined periods of filling and emptying.”

**Sources:**

- D. Anick, D. Mitra, and M. M. Sondhi, Stochastic theory of a data-handling system with multiple sources, Bell Syst. Tech. J. 61 (1982)

### Including the time-zero atom inverts the renewal equation

**Remember:** Counting time 0 as an arrival puts δ<sub>0</sub> into U = ∑ F<sup>\*n</sup>, giving U − F ∗ U = δ<sub>0</sub> so U ∗ g solves u = g + F ∗ u.

*True by definition. Confidence: medium.* Rank \#12163. MSC 60K05 (Renewal theory), 45E10. arXiv math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Take independent positive waiting times with common law F. The renewal measure U sums the laws of all arrival times, counting the start as an arrival. So it includes the unit mass δ₀ at time zero.

**Problem.** Then U − F ∗ U = δ₀, where convolution ∗ adds independent waiting times. For locally bounded measurable forcing g vanishing before zero, u = U ∗ g solves u = g + F ∗ u.

**How the definition helps.** Convolution by F moves each arrival law one wait later, so F ∗ U is U without its first term δ₀ (our own). U is finite on bounded intervals, since E\[exp(−T)\] &lt; 1 for one positive wait T makes the discounted arrival masses sum geometrically (our own). Hence U ∗ g is well defined, and convolving the identity with g gives u = g + F ∗ u (our own).

**Wikipedia:** [Renewal theory](https://en.wikipedia.org/wiki/Renewal_theory). It says: “The renewal function satisfies a recursive integral equation”

**Sources:** none listed.

### The shuffle product linearizes every polynomial of path-signature features

**Remember:** Interlacing words via the shuffle product gives ⟨S(X), u⟩⟨S(X), v⟩ = ⟨S(X), u ⧢ v⟩, linearizing polynomials.

*True by definition.* Rank \#6974. MSC 60L10 (Signatures and data streams), 60L70, 16T05. arXiv math.PR, stat.ML. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On words over an alphabet {1, …, d}, the shuffle product u ⧢ v sums all order-preserving interlacings of the letters of u and v, turning the dual of the tensor algebra into a commutative Hopf algebra.

**Problem.** For any geometric rough path X, the product of two signature coordinates equals a linear combination of higher coordinates ⟨S(X), u⟩⟨S(X), v⟩ = ⟨S(X), u ⧢ v⟩, so linear functionals on the signature approximate every continuous path functional uniformly on compact sets.

**How the definition helps.** Iterated integration by parts splits the product of two simplex integrals into all shuffles of their integration variables, making linear signature functionals a unital subalgebra that separates tree-reduced paths, so Stone–Weierstrass applies in one line (our own). Choosing truncation depth to avoid exponential dimension growth in d is the practical challenge (our own).

**Wikipedia:** [Shuffle algebra](https://en.wikipedia.org/wiki/Shuffle_algebra). It says: “a shuffle algebra is a Hopf algebra with a basis corresponding to words on some set, whose product is given by the shuffle product X ⧢ Y of two words X, Y: the sum of all ways of interlacing them.”

**Sources:**

- R. Ree, Lie elements and an algebra associated with shuffles, Ann. of Math. 68 (1958)

### Young's 1/p + 1/q &gt; 1 condition extends Riemann–Stieltjes integration to rough paths

**Remember:** Measuring roughness by p-variation makes ∫ f dg converge pathwise whenever 1/p + 1/q &gt; 1.

*True by definition.* Rank \#7877. MSC 60L20 (Rough paths), 26A42. arXiv math.CA, math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The p-variation seminorm of a path f on \[a, b\] is ‖f‖<sub>p-var</sub> = (sup<sub>D</sub> ∑ \|f(t<sub>k</sub>) − f(t<sub>k−1</sub>)\|<sup>p</sup>)<sup>1/p</sup> over all finite partitions D, measuring path roughness independently of time reparametrization.

**Problem.** By L. C. Young's theorem (1936), if f has finite p-variation and g has finite q-variation with 1/p + 1/q &gt; 1 (such as fractional Brownian motion with H &gt; 1/2), the Riemann–Stieltjes integral ∫ f dg exists pathwise and satisfies the Young–Loève estimate.

**How the definition helps.** When 1/p + 1/q &gt; 1, dropping points from a partition produces a convergent geometric series ∑ k<sup>−(1/p + 1/q)</sup> of increment errors, making Riemann sums Cauchy purely deterministically (our own). Right at the Brownian threshold p = q = 2, the series diverges, forcing rough-path iterated integrals (our own).

**Wikipedia:** [P-variation](https://en.wikipedia.org/wiki/P-variation). It says: “The theory of rough paths generalises the Young integral and Young differential equations”

**Sources:**

- L. C. Young, An inequality of the Hölder type, connected with Stieltjes integration, Acta Math. 67 (1936)

### Lévy's stochastic area supplies the irreducible second-level Brownian lift

**Remember:** Recording signed area A<sub>t</sub> = ½ ∫ (B¹ dB² − B² dB¹) supplies the non-commuting data absent from B<sub>t</sub> alone.

*True by definition.* Rank \#8946. MSC 60L20 (Rough paths), 60J65. arXiv math.PR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Lévy's stochastic area of planar Brownian motion B = (B¹, B²) is the signed area swept by the path and its chord: A<sub>t</sub> = (1/2) ∫₀<sup>t</sup> (B¹<sub>s</sub> dB²<sub>s</sub> − B²<sub>s</sub> dB¹<sub>s</sub>), which is the antisymmetric part of the level-2 iterated integral 𝕏²<sub>0,t</sub>.

**Problem.** While the symmetric part of 𝕏² is fixed algebraically by (1/2) B<sub>t</sub> ⊗ B<sub>t</sub>, the antisymmetric Lévy area A<sub>t</sub> is genuinely new random data with characteristic function E\[e<sup>iλ A<sub>t</sub></sup>\] = 1/cosh(λt) and no continuous functional representation in the uniform norm of B.

**How the definition helps.** Separating the level-2 tensor into symmetric squares plus antisymmetric Lévy area pinpoints the exact extra coordinate needed to enhance Brownian motion into a geometric rough path and distinguishes Stratonovich from twisted limits (our own). Computing conditional area laws uses Karhunen–Loève Fourier decomposition of the Brownian bridge (our own).

**Wikipedia:** [Lévy's stochastic area](https://en.wikipedia.org/wiki/L%C3%A9vy%27s_stochastic_area). It says: “Lévy's stochastic area is a stochastic process that describes the enclosed area of a trajectory of a two-dimensional Brownian motion and its chord.”

**Sources:**

- P. Lévy, Le mouvement brownien plan, Amer. J. Math. 62 (1940)

### Lyndon words give a minimal redundancy-free basis for the log-signature

**Remember:** Taking log S(X) into the free Lie algebra strips shuffle redundancy, leaving Lyndon-word coordinates.

*True by definition.* Rank \#4501. MSC 60L10 (Signatures and data streams), 60L70, 17B01. arXiv math.PR, math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Lyndon word is a nonempty word strictly smaller lexicographically than all its nontrivial rotations; by Radford's and Chen–Fox–Lyndon's theorems, Lyndon words form both a polynomial generating set of the shuffle algebra and a Hall-type basis of the free Lie algebra.

**Problem.** The log-signature log S(X) lies in the free Lie algebra and carries the exact same path information as the full signature S(X) with minimal dimension (Witt's formula) and zero algebraic redundancy.

**How the definition helps.** Because geometric signatures are group-like (satisfying the shuffle relations), their tensor logarithm is primitive—an element of the free Lie algebra—whose Lyndon basis eliminates every redundant shuffle polynomial automatically (our own). Reconstructing nonlinear functionals from the log-signature trades linearity for compactness (our own).

**Wikipedia:** [Lyndon word](https://en.wikipedia.org/wiki/Lyndon_word), [Free Lie algebra](https://en.wikipedia.org/wiki/Free_Lie_algebra), [Shuffle algebra](https://en.wikipedia.org/wiki/Shuffle_algebra). It says: “Over the rational numbers, the shuffle algebra is isomorphic to the polynomial algebra in the Lyndon words.”

**Sources:**

- C. Reutenauer, Free Lie Algebras (1993)

### Path signatures turn concatenation into tensor-algebra multiplication

**Remember:** Packing iterated integrals ∫ dx(t<sub>1</sub>) ⊗ ⋯ ⊗ dx(t<sub>k</sub>) turns joining paths into tensor multiplication (Chen's identity).

*True by definition.* Rank \#10644. MSC 60L20 (Rough paths), 15A69. arXiv math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The signature of a continuous bounded-variation path x in ℝᵈ on \[s, t\] is the series of its iterated integrals. Level zero is 1, and level k integrates dx(t₁) ⊗ ⋯ ⊗ dx(tₖ) over s &lt; t₁ &lt; ⋯ &lt; tₖ &lt; t. It lies in the completed tensor algebra, the formal series of tensors of all levels over ℝᵈ.

**Problem.** Chen's identity says that the signature of two joined paths is the tensor product of their signatures. So the signature is a homomorphism from the monoid of paths, under joining end to start, into the grouplike elements of the tensor algebra.

**How the definition helps.** At the join, the ordered times split into a first group in the first path and the rest in the second (our own). Summing over the size of the first group gives the degree-k part of the tensor product, and continuity makes the join time itself negligible (our own). The shuffle identities show that the signature is grouplike (our own).

**Paper or page:** [Rough paths, Signatures and the modelling of functions on streams](https://arxiv.org/abs/1405.4537v1). It says: “The Signature is a homomorphism from the monoid of paths into the grouplike elements of a closed tensor algebra.”

**Sources:**

- [Terry Lyons, Rough paths, Signatures and the modelling of functions on streams, arXiv:1405.4537 (2014)](https://arxiv.org/abs/1405.4537v1)
- [Kuo-Tsai Chen, Iterated Integrals and Exponential Homomorphisms, Proceedings of the London Mathematical Society (1954)](https://doi.org/10.1112/plms/s3-4.1.502)

### Neural controlled differential equations process irregular data streams continuously

**Remember:** Driving hidden state dh = f\_θ(h) dX(t) by an interpolated stream handles irregular data with adjoints.

*Makes the theorem clean to state or prove.* Rank \#10490. MSC 60L90 (Applications of rough analysis), 60L10, 68T07. arXiv cs.LG, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Extending neural ODEs to incoming time series, a neural controlled differential equation (Kidger–Morrill–Foster–Lyons) evolves a continuous hidden state by dh(t) = f\_θ(h(t)) dX(t), driven by a continuous interpolation X(t) of irregularly sampled observations.

**Problem.** Unlike neural ODEs whose trajectories depend only on the initial state, neural CDEs react continuously to incoming data, are universal approximators on path space via signature theory, and train in O(1) memory via the adjoint method.

**How the definition helps.** Replacing the time variable dt with the data-path increment dX(t) embeds discrete recurrent neural networks into rough-path controlled differential equations, making irregularly spaced or partially missing observations completely natural (our own). Numerical stability for high-frequency noisy streams relies on log-signature stepping (log-ODE method) (our own).

**Wikipedia:** [Neural differential equation](https://en.wikipedia.org/wiki/Neural_differential_equation). It says: “Neural differential equations are a class of models in machine learning that combine neural networks with the mathematical framework of differential equations. These models provide an alternative approach to neural network design, particularly for systems that evolve over time or through continuous transformations.”

**Sources:**

- P. Kidger, J. Morrill, J. Foster, and T. Lyons, Neural controlled differential equations for irregular time series, NeurIPS (2020)

### Free independence turns large independent random matrix sums into free convolution

**Remember:** Vanishing alternating centered traces make large independent random matrices asymptotically free under addition.

*Makes the theorem clean to state or prove.* Rank \#8582. MSC 60B20 (Random matrices (probabilistic aspects)), 46L54. arXiv math.PR, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Subalgebras of a non-commutative probability space (A, φ) are freely independent if φ(a₁ ⋯ a<sub>k</sub>) = 0 whenever each a<sub>j</sub> is centered (φ(a<sub>j</sub>) = 0) and adjacent factors come from distinct subalgebras.

**Problem.** Voiculescu's asymptotic freeness theorem: independent Wigner or Haar-rotated random matrices become freely independent in the large-dimension limit, so the limiting eigenvalue law of their sum is the free additive convolution of their individual spectral laws.

**How the definition helps.** The single vanishing rule uniquely determines every mixed moment inductively from marginal moments without commuting variables; the hard work is matching non-crossing partition expansions of matrix traces to the freeness recursion (our own).

**Wikipedia:** [Free probability](https://en.wikipedia.org/wiki/Free_probability). It says: “Free probability is a mathematical theory that studies non-commutative random variables. The "freeness" or free independence property is the analogue of the classical notion of independence, and it is connected with free products. This theory was initiated by Dan Voiculescu around 1986 in order to attack the free group factors isomorphism problem, an important unsolved problem in the theory of operator algebras.”

**Sources:**

- A. Nica &amp; R. Speicher, Lectures on the Combinatorics of Free Probability (2006)

### Reiter's condition turns a Liouville random walk into amenability

**Remember:** Reiter's ℓ¹-asymptotically invariant laws turn trivial Poisson boundaries of random walks directly into group amenability.

*True by definition. Confidence: medium.* Rank \#9713. MSC 60B15 (Probability measures on groups or semigroups, Fourier transforms, factorization), 60J50, 43A07. arXiv math.PR, math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A countable group G is amenable, in Reiter's form, if there are probability measures μ<sub>n</sub> on G with ‖gμ<sub>n</sub> − μ<sub>n</sub>‖<sub>1</sub> → 0 for every g in G, where gμ<sub>n</sub> is the left translate of μ<sub>n</sub>. A probability measure μ on G has the Liouville property if every bounded μ-harmonic function, that is, every bounded f with f(g) = Σ<sub>h</sub> f(gh)μ(h), is constant; equivalently, its Poisson boundary is trivial.

**Problem.** If a countable group G carries a probability measure μ whose support generates G and which has the Liouville property, then G is amenable.

**How the definition helps.** By a criterion of Kaimanovich and Vershik, a trivial Poisson boundary for the lazy measure ν = (δ<sub>e</sub> + μ)/2, which has the same harmonic functions as μ, means ‖gν<sup>\*n</sup> − ν<sup>\*n</sup>‖<sub>1</sub> → 0 for every g (our own). So the convolution powers of ν themselves satisfy Reiter's condition. The work went into that criterion, which identifies the bounded harmonic functions with the tail behaviour of the walk.

**Wikipedia:** [Poisson boundary](https://en.wikipedia.org/wiki/Poisson_boundary), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “In particular the Poisson boundary of (G, μ) is trivial, that is reduced to a point, if and only if the only bounded μ-harmonic functions on G are constant.”

**Sources:**

- [V. A. Kaimanovich, A. M. Vershik, Random walks on discrete groups: boundary and entropy, The Annals of Probability 11 (1983), 457–490](https://doi.org/10.1214/aop/1176993497)

### Dropping normalization turns nonlinear stochastic filtering into a linear SPDE

**Remember:** Tracking the unnormalized conditional density under a Girsanov reference law turns nonlinear filtering into linear Zakai.

*Makes the theorem clean to state or prove.* Rank \#11436. MSC 60G35 (Signal detection and filtering (aspects of stochastic processes)), 60H15, 35Q62. arXiv math.PR, math.OC. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a hidden diffusion X<sub>t</sub> observed through dY<sub>t</sub> = h(X<sub>t</sub>) dt + dV<sub>t</sub>, the unnormalized filter σ<sub>t</sub>(f) = E<sub>Q</sub>\[f(X<sub>t</sub>) Λ<sub>t</sub> \| F<sup>Y</sup><sub>t</sub>\] evaluates expectations under a reference measure Q making Y a Brownian motion independent of X.

**Problem.** Zakai equation: the unnormalized conditional density p<sub>t</sub> satisfies the linear SPDE dp<sub>t</sub> = L\* p<sub>t</sub> dt + h p<sub>t</sub> dY<sub>t</sub>, from which the true normalized filter is recovered simply by dividing by ∫ p<sub>t</sub>.

**How the definition helps.** Dividing out the normalizing constant removes the quadratic feedback term present in the Kushner–Stratonovich equation, turning nonlinear filtering into a linear operator equation driven by Y; the hard work is establishing the Kallianpur–Striebel reference measure change (our own).

**Wikipedia:** [Zakai equation](https://en.wikipedia.org/wiki/Zakai_equation). It says: “In filtering theory the Zakai equation is a linear stochastic partial differential equation for the un-normalized density of a hidden state. In contrast, the Kushner equation gives a non-linear stochastic partial differential equation for the normalized density of the hidden state.”

**Sources:**

- A. Bain &amp; D. Crisan, Fundamentals of Stochastic Filtering (2009)

### Dirichlet covariance makes the planar Gaussian free field conformally invariant

**Remember:** Indexing the planar GFF by ∫ ∇f·∇g makes conformal invariance instant since conformal maps preserve ∫ \|∇f\|².

*True by definition. Confidence: medium.* Rank \#5964. MSC 60G60 (Random fields), 60G15, 81T40. arXiv math.PR, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The energy space of a planar domain is the completion of smooth compactly supported functions under the L² norm of the gradient. The zero-boundary Gaussian free field is the centered jointly Gaussian family indexed by the energy space. Its covariance is the Dirichlet inner product ∫∇f·∇g, so its law depends only on that inner product.

**Problem.** Let φ be a conformal bijection between planar domains, so it preserves angles. It transports the zero-boundary Gaussian free field on one domain to the field on the other.

**How the definition helps.** In the plane, a conformal map preserves the Dirichlet inner product, since the change of area cancels the two gradient factors (our own explanation). A centered jointly normal family is determined by its covariances, so the law is preserved (our own explanation). A Green-function definition would need to transform the kernel and the test functions together (our own comparison).

**Wikipedia:** [Gaussian free field](https://en.wikipedia.org/wiki/Gaussian_free_field). It says: “the conformal invariance of the continuum GFF is clear from the invariance of the Dirichlet inner product.”

**Sources:**

- [S. Sheffield, Gaussian free fields for mathematicians, Probability Theory and Related Fields 139 (2007)](https://doi.org/10.1007/s00440-006-0050-1)

### BSDE-driven sublinear expectations extend Brownian calculus to model ambiguity

**Remember:** Replacing linear expectation by a sublinear supremum over priors defines g- and G-expectations ruled by nonlinear PDEs.

*Makes the theorem clean to state or prove.* Rank \#13054. MSC 60G65 (Nonlinear processes (e.g., G-Brownian motion, G-Lévy processes)), 60H10. arXiv math.PR, q-fin.MF. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A sublinear (nonlinear) expectation Ê is a monotone, constant-preserving, subadditive, positively homogeneous functional on random variables, realized via BSDEs (Peng's g-expectation) or worst-case volatility priors (G-expectation).

**Problem.** Peng's nonlinear CLT and G-Brownian motion: normalized sums under sublinear expectation with ambiguous variance converge to a G-normal law whose expectation solves the fully nonlinear Barenblatt/G-heat PDE.

**How the definition helps.** Keeping subadditivity and positive homogeneity while dropping linearity represents Ê as a supremum over a family of linear probability measures, letting viscosity PDEs replace linear parabolic equations; the hard work is constructing G-stochastic integrals without a single dominating measure (our own).

**Wikipedia:** [G-expectation](https://en.wikipedia.org/wiki/G-expectation). It says: “In probability theory, the g-expectation is a nonlinear expectation based on a backwards stochastic differential equation (BSDE) originally developed by Shige Peng.”

**Sources:**

- S. Peng, Nonlinear Expectations and Stochastic Calculus under Uncertainty (2019)

### Continuity in the renormalized model makes 3D Φ⁴₃ SPDE solutions converge

**Remember:** Separating singular SPDEs into a renormalized noise model Π and a continuous solution map makes 3D Allen–Cahn limits robust.

*Makes the theorem clean to state or prove.* Rank \#9038. MSC 60H17 (Singular stochastic partial differential equations), 60L30, 81T08. arXiv math.PR, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In regularity structures, a model is the random data Π, built from the noise, that give meaning to the products in local expansions of the solution. Renormalisation is a change of model that subtracts diverging constants inside Π. Solutions built from the changed model solve the same equation with explicit extra terms.

**Problem.** With smoothed noise ξδ in three dimensions, solutions of ∂ₜφ = Δφ + (1 + Cδ)φ − φ³ + ξδ converge in probability for suitable constants Cδ → ∞. The limit, the dynamic Φ⁴₃ model, exists locally in time and does not depend on the smoothing.

**How the definition helps.** Hairer's theorem makes the solution a continuous function of the initial data and the model (our own). So convergence of solutions reduces to convergence of the renormalised models, a statement about finitely many explicit random distributions, each a polynomial in the Gaussian noise (our own). The models without renormalisation do not converge, which is why the counterterm Cδφ is needed (our own).

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420v2). It says: “admits a sequence φδ of local solutions converging in probability, as δ↘0, to a limit φ. This limit is independent of the choice of mollifier ϱ.”

**Sources:**

- [M. Hairer, A theory of regularity structures, Inventiones Mathematicae 198 (2014), 269–504](https://doi.org/10.1007/s00222-014-0505-4)

### Ergodic random potentials force deterministic spectra and Anderson localization

**Remember:** I.i.d. disorder V\_ω on ℤ<sup>d</sup> makes H\_ω = −Δ + λ V\_ω ergodic with a.s. constant spectrum and exponential wave trapping.

*Makes the theorem clean to state or prove.* Rank \#5856. MSC 60H25 (Random operators and equations (aspects of stochastic analysis)), 82B44, 47B80. arXiv math.PR, math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Anderson tight-binding random operator on ℓ²(ℤ<sup>d</sup>) is H\_ω = −Δ + λ V\_ω, where Δ is the discrete Laplacian and (V\_ω(x))<sub>x ∈ ℤ<sup>d</sup></sub> are i.i.d. random site potentials.

**Problem.** Pastur's theorem and Anderson localization: the spectrum and its Lebesgue components of an ergodic random Schrödinger operator are almost-surely deterministic, and at strong disorder (or in 1D for any λ &gt; 0) H\_ω has pure point spectrum with exponentially decaying eigenfunctions.

**How the definition helps.** Translation ergodicity makes every spectral projection invariant up to unitary shift, forcing nonrandom spectrum immediately via Birkhoff's theorem; the hard work is proving fractional-moment or multiscale Green's function decay to rule out continuous spectrum (our own).

**Wikipedia:** [Anderson localization](https://en.wikipedia.org/wiki/Anderson_localization). It says: “In condensed matter physics, Anderson localization (also known as strong localization) is the absence of diffusion of waves in a disordered medium. In other words, disordered media are good at trapping waves. This phenomenon is named after the American physicist P. W. Anderson, who was the first to suggest that electron localization is possible in a lattice potential, provided that the degree of randomness (disorder) in the lattice is sufficiently large, as can be realized for example in a semiconductor with impurities or defects.”

**Sources:**

- M. Aizenman &amp; S. Warzel, Random Operators (2015)

### Dalang's spectral integral decides random-field SPDE existence

**Remember:** Requiring ∫ (1 + \|ξ\|²)⁻¹ dμ &lt; ∞ on the noise spectral measure characterizes function-valued heat and wave SPDEs.

*Makes the theorem clean to state or prove.* Rank \#12326. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 35R60, 35L05. arXiv math.PR. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Gaussian noise that is white in time and spatially homogeneous is described by a spectral measure μ. This is the measure whose Fourier transform is the spatial covariance of the noise. Dalang's condition says that the integral of 1/(1 + \|ξ\|²) against μ is finite.

**Problem.** For such noise, the linear stochastic heat equation in every dimension has a random-field solution, one defined at each point (t,x), exactly when Dalang's condition holds. The same is true for the linear stochastic wave equation in dimensions 1, 2 and 3.

**How the definition helps.** The variance of the solution at a point is ∫₀ᵗ ∫ \|Ĝ(s,ξ)\|² μ(dξ) ds, where G is the fundamental solution (our own). For the heat and wave kernels, the time integral is comparable to 1/(1 + \|ξ\|²) (our own). The work went into Dalang's extension of Walsh's stochastic integral to integrands that are measures, as the wave kernel in dimension 3 is (our own).

**Paper or page:** [Hyperbolic Anderson equations with general time-independent Gaussian noise: Stratonovich regime](https://arxiv.org/abs/2403.08603v1). It says: “Under Dalang’s condition ∫ℝᵈ 1/(1+\|ξ\|²) μ(dξ) &lt; ∞ the equation has a solution in the sense of Definition”

**Sources:**

- [R. C. Dalang, Extending the martingale measure stochastic integral with applications to spatially homogeneous s.p.d.e.'s, Electronic Journal of Probability 4 (1999), 1–29](https://doi.org/10.1214/EJP.v4-43)

### Martingale solutions give 3D stochastic Navier–Stokes global existence

**Remember:** Making the probability space and noise part of the solution lets compactness build global 3D stochastic Navier–Stokes.

*Makes the theorem clean to state or prove.* Rank \#12311. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 35Q30, 35R60. arXiv math.PR, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A martingale solution of a stochastic PDE is a probability space with a filtration, a Wiener process and a process solving the equation with that noise. The probability space and the noise are part of the solution, so a compactness argument may produce them.

**Problem.** For every square-integrable divergence-free initial velocity and suitable noise, the stochastic Navier–Stokes equations on a bounded domain in ℝ³ have a martingale solution with finite expected energy.

**How the definition helps.** The definition lets the probability space and the noise change, so convergence in law of approximations is enough (our own). Energy estimates keep the laws of Galerkin approximations from escaping to infinity, so Skorokhod's theorem gives copies that converge almost surely on a new space (our own). A solution on the original space would need pathwise uniqueness, which is unknown in three dimensions (our own).

**Paper or page:** [The Existence of Anomalous Dissipation over Bounded Interior Domains](https://arxiv.org/abs/2501.00705v2). It says: “There exists a martingale solution”

**Sources:**

- [F. Flandoli and D. Gatarek, Martingale and stationary solutions for stochastic Navier–Stokes equations, Probability Theory and Related Fields 102 (1995), 367–391](https://doi.org/10.1007/BF01192467)

### Da Prato–Debussche splitting and Wick powers solve 2D stochastic Allen–Cahn

**Remember:** Splitting φ = Z + ψ and subtracting diverging variances C\_δ from Z\_δ<sup>k</sup> leaves a smooth remainder ψ solvable classically.

*Makes the theorem clean to state or prove.* Rank \#12694. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 81T08, 35K57. arXiv math.PR, math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** On the two-dimensional torus, write the solution of ∂ₜφ = Δφ + φ − φ³ + ξ as φ = Z + ψ, with Z the linear solution driven by the noise. The Wick powers :Z²: and :Z³: are the limits of Zδ² − Cδ and Zδ³ − 3CδZδ for smoothed noise, where Cδ is the diverging variance of Zδ. They are random distributions in the Hölder–Besov space of order −α for every α &gt; 0.

**Problem.** The remainder ψ solves a random PDE driven by Z, :Z²: and :Z³:, and it has an almost surely unique global solution. So solutions with smoothed noise and the counterterm 3Cδφ converge in probability as the smoothing is removed.

**How the definition helps.** Z is only a distribution, so φ³ has no meaning, but ψ has positive regularity (our own). So products such as ψ·:Z²: are defined, because the two regularities add up to more than zero (our own). The work went into the convergence of the Wick powers, a Gaussian moment computation, and into bounds that make the local solution global (our own).

**Wikipedia:** [Stochastic partial differential equation](https://en.wikipedia.org/wiki/Stochastic_partial_differential_equation). It says: “An early attempt to circumvent such problems for some specific equations was the so called da Prato–Debussche trick which involved studying such non-linear equations as perturbations of linear ones.”

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420v2). It says: “admits an almost surely unique global solution”

**Sources:**

- [G. Da Prato and A. Debussche, Strong solutions to the stochastic quantization equations, Annals of Probability 31 (2003), 1900–1916](https://doi.org/10.1214/aop/1068646370)

### Strong Feller plus irreducibility forces a unique invariant measure

**Remember:** Mapping bounded measurable tests to continuous ones plus open-set reachability makes all transition laws share null sets.

*Makes the theorem clean to state or prove.* Rank \#12973. MSC 60H15 (Stochastic partial differential equations (aspects of stochastic analysis)), 37L40. arXiv math.PR. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Markov semigroup Pₜ is strong Feller if Pₜ maps every bounded measurable function to a continuous function, for each t &gt; 0. It is irreducible if, from every starting point, the process enters every open set with positive probability.

**Problem.** A strong Feller, irreducible Markov semigroup has at most one invariant probability measure (Doob and Khasminskii). For example, the renormalised two-dimensional stochastic Allen–Cahn equation has the Gibbs measure as its unique invariant measure.

**How the definition helps.** Strong Feller and irreducibility make all transition probabilities Pₜ(x,·) have the same null sets, so all invariant measures have the same null sets too (our own). Distinct ergodic invariant measures are mutually singular, so there is at most one (our own). The definition fails when noise acts on only a few directions, which is why Hairer and Mattingly weakened it (our own).

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420v2). It says: “satisfies the strong Feller property, that is, it maps bounded measurable functions to continuous functions for every t&gt;0. The Gibbs measure π(dφ) is the unique invariant measure of the dynamics, and is reversible.”

**Sources:**

- [N. Berglund, An introduction to singular stochastic PDEs: Allen–Cahn equations, metastability and regularity structures, arXiv:1901.07420](https://arxiv.org/abs/1901.07420)
- [G. Da Prato and J. Zabczyk, Ergodicity for Infinite Dimensional Systems, Cambridge University Press (1996)](https://doi.org/10.1017/CBO9780511662829)

### The carré du champ measures Leibniz failure and encodes curvature

**Remember:** Defining Γ(f, g) = (L(fg) − fLg − gLf)/2 isolates energy density and drives Bakry–Émery bounds.

*True by definition.* Rank \#9481. MSC 60J35 (Transition functions, generators and resolvents), 60J46, 47D07. arXiv math.PR, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a Markov generator L on an algebra of test functions, the carré du champ operator is the symmetric bilinear form Γ(f, g) = (1/2)(L(fg) − f Lg − g Lf), and iterating it yields Γ₂(f, g) = (1/2)(L Γ(f, g) − Γ(f, Lg) − Γ(Lf, g)).

**Problem.** Under the Bakry–Émery curvature criterion Γ₂(f, f) ≥ ρ Γ(f, f) with ρ &gt; 0, the Markov semigroup automatically satisfies Poincaré and logarithmic Sobolev inequalities with sharp constant ρ.

**How the definition helps.** Because Γ(f, f) equals \|∇f\|² for diffusions and differentiates the semigroup energy d/dt P<sub>t</sub>(f²) = 2 P<sub>t</sub>(f Lf + Γ(f, f)), the condition Γ₂ ≥ ρ Γ gives exponential gradient contraction in three lines of semigroup calculus (our own). Computing Γ₂ explicitly on non-diffusive or singular spaces carries the remaining difficulty (our own).

**Wikipedia:** [Carré du champ operator](https://en.wikipedia.org/wiki/Carr%C3%A9_du_champ_operator). It says: “The carré du champ operator (French for square of a field operator) is a bilinear, symmetric operator from analysis and probability theory. The carré du champ operator measures how far an infinitesimal generator is from being a derivation.”

**Sources:**

- D. Bakry, I. Gentil, and M. Ledoux, Analysis and Geometry of Markov Diffusion Operators (2014)

### The Poisson–Martin boundary represents every bounded harmonic function

**Remember:** Compactifying by normalized Green kernels K(x, y) = G(x, y)/G(x<sub>0</sub>, y) represents all harmonic functions.

*True by definition.* Rank \#8572. MSC 60J50 (Boundary theory for Markov processes), 60J45, 30F25. arXiv math.PR, math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Martin boundary compactifies a transient Markov chain's state space by adjoining limits of normalized Green kernels K(x, y) = G(x, y)/G(x<sub>0</sub>, y); measure-theoretically, the Poisson boundary quotients path space by shift-invariant asymptotic events.

**Problem.** Every bounded harmonic function is uniquely the boundary expectation h(x) = E<sub>x</sub>\[f(X<sub>∞</sub>)\] on the Poisson boundary, and every positive harmonic function integrates the minimal Martin kernels against a unique boundary measure.

**How the definition helps.** Because each limit kernel K(·, ξ) is positive and harmonic while bounded harmonic martingales h(X<sub>n</sub>) converge almost surely to invariant boundary functions, the representation holds by definition of the boundary space (our own). Computing the explicit boundary for groups or graphs uses entropy criteria like Kaimanovich–Vershik (our own).

**Wikipedia:** [Poisson boundary](https://en.wikipedia.org/wiki/Poisson_boundary). It says: “the Poisson boundary can be related to the Martin boundary, which is an analytic construction yielding a genuine topological boundary. Both boundaries are related to harmonic functions on the space via generalisations of the Poisson formula.”

**Sources:**

- R. S. Martin, Minimal positive harmonic functions, Trans. Amer. Math. Soc. 49 (1941)

### Conformal loop ensembles lift SLE from one interface to all cluster loops

**Remember:** Axiomatizing conformally invariant, domain-Markov non-crossing loops pins down the family CLE\_κ.

*Makes the theorem clean to state or prove.* Rank \#12442. MSC 60J67 (Stochastic (Schramm-)Loewner evolution (SLE)), 82B41. arXiv math.PR, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For 8/3 &lt; κ &lt; 8, a conformal loop ensemble CLE\_κ in a simply connected planar domain D is a random countable collection of non-crossing loops satisfying conformal invariance and a domain Markov restriction property on every sub-domain.

**Problem.** CLE\_κ is the unique family of conformally invariant loop ensembles with these symmetries and describes the full scaling limit of all cluster interfaces simultaneously for critical percolation (κ = 6), Ising (κ = 3), and FK-Ising (κ = 16/3).

**How the definition helps.** Requiring the law of loops staying inside any subdomain U ⊂ D to match CLE\_κ in U—just like SLE's domain Markov property—rigidly constrains the loop ensemble to a single parameter κ (our own). Constructing CLE\_κ explicitly requires Sheffield–Werner Brownian loop-soup clusters or branching SLE exploration trees (our own).

**Wikipedia:** [Conformal loop ensemble](https://en.wikipedia.org/wiki/Conformal_loop_ensemble). It says: “CLEκ is a loop version of the Schramm–Loewner evolution: SLEκ is designed to model a single discrete random interface, while CLEκ models a full collection of interfaces.”

**Sources:**

- S. Sheffield and W. Werner, Conformal loop ensembles: the Markovian characterization and the loop-soup construction, Ann. of Math. 176 (2012)

### Superprocesses collapse infinite branching diffusions into a log-Laplace PDE

**Remember:** Critical branching-diffusion measure limits make E\_μ\[e<sup>−⟨X<sub>t</sub>,φ⟩</sup>\] = e<sup>−⟨μ,u(t)⟩</sup> solve ∂<sub>t</sub> u = Lu − cu².

*Makes the theorem clean to state or prove.* Rank \#13363. MSC 60J68 (Superprocesses), 60J80. arXiv math.PR. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Dawson–Watanabe superprocess is a measure-valued Markov process X<sub>t</sub> obtained as the high-density, rapid-branching scaling limit of critical branching particles moving independently as a Markov process with generator L.

**Problem.** The Laplace functional E\_μ\[exp(−⟨X<sub>t</sub>, φ⟩)\] equals exp(−⟨μ, u(t, ·)⟩), where u solves the deterministic semilinear PDE ∂<sub>t</sub> u = Lu − c u² with initial data φ, linking branching measure processes to nonlinear PDEs.

**How the definition helps.** Independence of distinct lineages makes the Laplace functional multiplicative in the initial measure μ, and the critical binary-branching limit turns the offspring PGF equation into the quadratic reaction term −c u² (our own). Proving path continuity and support properties of X<sub>t</sub> requires historical processes or Le Gall's Brownian snake (our own).

**Wikipedia:** [Superprocess](https://en.wikipedia.org/wiki/Superprocess). It says: “a superprocess is a measure-valued stochastic process that is usually constructed as a special limit of near-critical branching diffusions.”

**Sources:**

- D. A. Dawson, Measure-Valued Markov Processes, Lecture Notes in Math. 1541 (1993)

### Fleming–Viot diffusions lift neutral genetic drift to measure-valued martingales

**Remember:** Rescaling infinite-allele Moran models onto probability measures gives a diffusion dual to the coalescent.

*Makes the theorem clean to state or prove.* Rank \#12469. MSC 60J68 (Superprocesses), 92D10. arXiv math.PR, q-bio.PE. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Fleming–Viot process is a probability-measure-valued Markov diffusion on a compact type space E, arising as the infinite-population limit of Moran or Wright–Fisher models with mutation generator A and neutral resampling.

**Problem.** Fleming–Viot processes preserve total mass 1, generalize multidimensional Wright–Fisher diffusions to continuum type spaces, and are moment-dual to Kingman's coalescent with mutation along branches.

**How the definition helps.** Restricting the state space to probability measures on E replaces finite allele vectors with empirical measures whose polynomial test functionals ⟨μ<sup>⊗n</sup>, f⟩ close under a dual coalescing particle system (our own). Existence and uniqueness of the measure-valued martingale problem carry the main technical load (our own).

**Wikipedia:** [Fleming–Viot process](https://en.wikipedia.org/wiki/Fleming%E2%80%93Viot_process). It says: “a Fleming–Viot process (F–V process) is a member of a particular subset of probability measure-valued Markov processes on compact metric spaces, as defined in the 1979 paper by Wendell Helms Fleming and Michel Viot.”

**Sources:**

- W. H. Fleming and M. Viot, Some measure-valued Markov processes in population genetics theory, Indiana Univ. Math. J. 28 (1979)

### Homogenization replaces oscillating micro-environments by one effective diffusivity

**Remember:** Adding a cell-problem corrector replaces rapidly oscillating media A(x/ε) with one constant tensor A\*.

*Makes the theorem clean to state or prove.* Rank \#13184. MSC 60K37 (Processes in random environments), 35B27, 60J60. arXiv math.PR, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Homogenization studies a diffusion or elliptic operator −∇·(A(x/ε)∇u\_ε) in a rapidly oscillating periodic or stationary random medium by introducing a corrector field χ whose gradient cancels local drift fluctuations.

**Problem.** As the microscopic scale ε → 0, the particle trajectory converges in law to Brownian motion with a deterministic effective covariance matrix A\*, even though the local drift oscillates wildly at scale ε.

**How the definition helps.** Adding the stationary corrector ε χ(x/ε) turns the non-martingale position X<sub>t</sub> in the inhomogeneous environment into a martingale plus o(1) remainder, so the martingale CLT immediately gives macroscopic Brownian motion with diffusivity A\* (our own). Constructing sublinear correctors in random environments requires Kipnis–Varadhan or quantitative stochastic homogenization (our own).

**Wikipedia:** [Asymptotic homogenization](https://en.wikipedia.org/wiki/Asymptotic_homogenization). It says: “homogenization is a method of studying partial differential equations with rapidly oscillating coefficients, such as ∇⋅(A(x→ϵ)∇uϵ)=f where ϵ is a very small parameter”

**Sources:**

- G. Papanicolaou and S. R. S. Varadhan, Boundary value problems with rapidly oscillating random coefficients (1981)

### Admissible models (Π<sub>x</sub>, Γ<sub>xy</sub>) split singular SPDEs into noise plus fixed points

**Remember:** Encoding noise trees via realizations Π<sub>x</sub> and shifts Γ<sub>xy</sub> turns singular SPDEs into fixed-point maps.

*Makes the theorem clean to state or prove.* Rank \#3552. MSC 60L30 (Regularity structures), 60H15. arXiv math.PR, math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A regularity structure (A, T, G) pairs a graded vector space T of abstract symbols (polynomials plus noise-tree terms) with a structure group G of re-expansion maps; a model (Π, Γ) assigns distributions Π<sub>x</sub> τ vanishing at order \|τ\| around x and coherent basepoint shifts Γ<sub>xy</sub> ∈ G satisfying Π<sub>x</sub> Γ<sub>xy</sub> = Π<sub>y</sub>.

**Problem.** For every subcritical singular parabolic SPDE (including KPZ, Φ⁴<sub>3</sub>, and the parabolic Anderson model), the solution map from the renormalized model (Π, Γ) to the PDE solution is deterministic and continuous via a fixed point in modelled distributions.

**How the definition helps.** By abstracting Taylor polynomials to include explicit symbols for ill-defined products of noise and heat kernels, the algebraic model absorbs all stochastic renormalization once and for all, reducing PDE solving to a local Schauder contraction (our own). Proving stochastic convergence of the renormalized BPHZ model carries the deep probabilistic work (our own).

**Wikipedia:** [Regularity structure](https://en.wikipedia.org/wiki/Regularity_structure). It says: “A key advantage of regularity structures over previous methods is its ability to pose the solution of singular non-linear stochastic equations in terms of fixed-point arguments in a space of “controlled distributions” over a fixed regularity structure.”

**Sources:**

- M. Hairer, A theory of regularity structures, Invent. Math. 198 (2014)

### The rough-path p-variation metric makes the Itô–Lyons solution map continuous

**Remember:** Putting the p-variation metric on truncated tensor lifts makes the Itô–Lyons RDE solution map continuous.

*Makes the theorem clean to state or prove.* Rank \#3836. MSC 60L20 (Rough paths), 60H10. arXiv math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For p ≥ 1, the p-variation rough-path metric compares two truncated tensor lifts X, Y : Δ<sub>0,1</sub> → T<sup>(⌊p⌋)</sup>(ℝ<sup>d</sup>) jointly across every tensor level j = 1, …, ⌊p⌋ via max<sub>j</sub> sup<sub>D</sub> (∑ ‖X<sup>j\_{t</sup><sub>i</sub>,t<sub>i+1</sub>} − Y<sup>j\_{t</sup><sub>i</sub>,t<sub>i+1</sub>}‖<sup>p/j</sup>)<sup>j/p</sup>.

**Problem.** By Lyons' Universal Limit Theorem, the Itô–Lyons solution map X ↦ Y of dY = V(Y) dX is locally Lipschitz continuous in the p-variation topology—even though the classical Itô map is discontinuous in uniform norm—immediately yielding Wong–Zakai and fBM (H &gt; 1/4) SDEs.

**How the definition helps.** Lifting the driver to include its iterated integrals up to level ⌊p⌋ supplies the exact missing area terms that uniform convergence drops, making smooth approximations converge pathwise to the rough solution (our own). Constructing the probabilistic rough-path lift for a given stochastic process X remains separate from this deterministic continuity theorem (our own).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “The theorem can be interpreted as saying that the solution map (aka the Itô-Lyons map) Φ:GΩp(ℝd)→GΩp(ℝe) of the RDE (⋆) is continuous (and in fact locally lipschitz) in the p-variation topology.”

**Sources:**

- T. J. Lyons, Differential equations driven by rough signals, Rev. Mat. Iberoam. 14 (1998)

### Renormalized regularized limits make singular SPDEs like KPZ well-posed

**Remember:** Subtracting diverging counterterms C\_ε from mollified noise turns singular SPDEs into canonical limits.

*Makes the theorem clean to state or prove.* Rank \#6395. MSC 60L50 (Rough partial differential equations), 60H15, 60L30. arXiv math.PR, math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a singular SPDE such as 1D KPZ ∂<sub>t</sub> h = ∂<sub>x</sub>² h + (∂<sub>x</sub> h)² + ξ where (∂<sub>x</sub> h)² is classically infinite, the renormalized solution is defined as the ε → 0 limit of equations driven by mollified noise ξ\_ε with an explicit diverging counterterm −C\_ε.

**Problem.** Even though solutions are only distributions or Hölder continuous (so nonlinearities cannot be evaluated pointwise), the renormalized limit exists, is independent of the choice of mollifier, and matches the scaling limit of asymmetric interface growth models.

**How the definition helps.** Subtracting the diverging expectation C\_ε cancels the infinite self-contraction of the rough noise before taking ε → 0, while rough-path or regularity-structure continuity proves the limit depends only on the enhanced noise rather than the regularization shape (our own). Global-in-time existence beyond local short-time solutions often requires extra a priori bounds (our own).

**Wikipedia:** [Kardar–Parisi–Zhang equation](https://en.wikipedia.org/wiki/Kardar%E2%80%93Parisi%E2%80%93Zhang_equation), [Stochastic partial differential equation](https://en.wikipedia.org/wiki/Stochastic_partial_differential_equation). It says: “the Kardar–Parisi–Zhang (KPZ) equation is a non-linear stochastic partial differential equation, introduced by Mehran Kardar, Giorgio Parisi, and Yi-Cheng Zhang in 1986.”

**Sources:**

- M. Hairer, Solving the KPZ equation, Ann. of Math. 178 (2013)

### Gubinelli's controlled rough paths turn rough integration into a fixed point

**Remember:** Pairing Y with Y' so Y<sub>t</sub> − Y<sub>s</sub> = Y's X{s,t} + O(\|t − s\|<sup>2α</sup>) closes rough integrals in a Banach space.

*Makes the theorem clean to state or prove.* Rank \#7389. MSC 60L20 (Rough paths), 60H05. arXiv math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Relative to a rough path X of Hölder regularity α ∈ (1/3, 1/2\], a controlled rough path is a pair (Y, Y') of α-Hölder paths whose remainder R<sub>s,t</sub> = Y<sub>t</sub> − Y<sub>s</sub> − Y'<sub>s</sub> (X<sub>t</sub> − X<sub>s</sub>) has higher regularity O(\|t − s\|<sup>2α</sup>).

**Problem.** The rough integral ∫ Y dX exists uniquely as the limit of compensated Riemann sums ∑ (Y<sub>s</sub> X<sub>s,t</sub> + Y'<sub>s</sub> 𝕏<sub>s,t</sub>), maps controlled paths continuously back into controlled paths, and solves rough differential equations by Banach contraction.

**How the definition helps.** Including the Gubinelli derivative Y' matches the rough increments of Y to those of X up to order 2α, so the compensated three-point defect vanishes faster than \|t − s\|<sup>3α</sup> with 3α &gt; 1, letting the sewing lemma converge immediately (our own). Higher roughness α ≤ 1/3 requires longer jet tuples (Y<sup>0</sup>, …, Y<sup>⌊γ⌋</sup>) (our own).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “Controlled rough paths, introduced by M. Gubinelli, are paths Y for which the rough integral ∫stYudXu can be defined for a given geometric rough path X.”

**Sources:**

- M. Gubinelli, Controlling rough paths, J. Funct. Anal. 216 (2004)

### Bony's paraproduct isolates the single resonant term blocking rough products

**Remember:** Splitting fg = f ≺ g + f ∘ g + f ≻ g keeps low-high terms bounded, isolating rough products in f ∘ g.

*True by definition.* Rank \#8977. MSC 60L40 (Paracontrolled distributions and alternative approaches), 42B25, 60H15. arXiv math.AP, math.PR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Using dyadic frequency projections, Bony's paraproduct decomposition splits a product into fg = f ≺ g + f ≻ g + f ∘ g, where f ≺ g sums low frequencies of f against high frequencies of g and f ∘ g collects comparable-frequency resonant pairs.

**Problem.** Even when f ∈ C<sup>α</sup> and g ∈ C<sup>β</sup> have α + β ≤ 0 so fg is classically undefined, the paraproducts f ≺ g and f ≻ g remain bounded bilinear maps; paracontrolled distributions u = u' ≺ X + u<sup>♯</sup> then define u ∘ Y via a commutator lemma.

**How the definition helps.** Separating frequency scales guarantees that the low-high sum never accumulates cancelling high frequencies, so all ill-posedness concentrates in the single resonant term f ∘ g—which becomes tractable once u is paracontrolled by a known rough object X (our own). Extending paracontrolled calculus beyond first-order expansions requires high-order paracontrolled trees (our own).

**Wikipedia:** [Paraproduct](https://en.wikipedia.org/wiki/Paraproduct). It says: “a paraproduct is a non-commutative bilinear operator acting on functions that in some sense is like the product of the two functions it acts on.”

**Sources:**

- M. Gubinelli, P. Imkeller, and N. Perkowski, Paracontrolled distributions and singular PDEs, Forum Math. Pi 3 (2015)

### The Connes–Kreimer rooted-tree Hopf algebra governs branched rough paths

**Remember:** Viewing branched rough paths as rooted-tree Hopf characters turns Chen's law into Butcher convolution.

*Makes the theorem clean to state or prove.* Rank \#2594. MSC 60L70 (Algebraic structures and computation), 60L20, 16T05. arXiv math.PR, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Connes–Kreimer Hopf algebra ℋ is the commutative polynomial algebra on rooted trees with admissible-cut coproduct Δ(τ) = τ ⊗ 1 + 1 ⊗ τ + ∑<sub>c</sub> P<sup>c</sup>(τ) ⊗ R<sup>c</sup>(τ); its character group is the Butcher group, and a branched rough path is a multiplicative path into this character group.

**Problem.** Branched rough paths capture non-geometric calculi like Itô integration (where the classical chain rule fails), unify B-series ODE flows with rough integration, and organize BPHZ renormalization of singular SPDEs via the antipode.

**How the definition helps.** Rooted trees index every nested elementary differential of a vector field without assuming the Leibniz/shuffle rule, so requiring X<sub>s,t</sub> to be a Hopf character automatically enforces Chen's multiplicativity via Δ (our own). Translating a branched rough path back into a geometric rough path on an enlarged space uses the Hairer–Kelly isomorphism (our own).

**Wikipedia:** [Butcher group](https://en.wikipedia.org/wiki/Butcher_group), [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “Connes &amp; Kreimer (1999) pointed out that the Butcher group is the group of characters of the Hopf algebra of rooted trees that had arisen independently in their own work on renormalization in quantum field theory”

**Sources:**

- M. Gubinelli, Ramification of rough paths, J. Differential Equations 248 (2010)

### Modelled distributions of positive order admit a unique reconstruction

**Remember:** Specifying local jet expansions Π<sub>x</sub> f(x) coherent to order \|x − y\|<sup>γ</sup> (γ &gt; 0) fixes a unique global distribution ℛf.

*Makes the theorem clean to state or prove.* Rank \#11905. MSC 60L30 (Regularity structures), 60H15. arXiv math.PR, math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A model gives, at each point x, a map Πₓ from abstract symbols to distributions, with maps Γₓᵧ that re-expand around x an expansion based at y. A modelled distribution f of order γ assigns a symbol f(x) to each point x. Its local expansions Πₓ f(x) at nearby points differ by errors of order \|x − y\| to the power γ, as Taylor jets do.

**Problem.** Let γ &gt; 0 and let f be a modelled distribution of order γ. Then exactly one distribution ℛf agrees with each Πₓf(x) at scales λ near x, up to errors of order λ to the power γ.

**How the definition helps.** Uniqueness is short: two candidates differ by a distribution whose tests at scale λ are of order λ to the power γ near every point (our own). Since γ &gt; 0, a partition of unity at scale λ with λ → 0 shows that this distribution vanishes (our own). Existence is the real work, done with wavelets, and it turns a fixed point in a space of jets into a distribution (our own).

**Wikipedia:** [Regularity structure](https://en.wikipedia.org/wiki/Regularity_structure). It says: “A key advantage of regularity structures over previous methods is its ability to pose the solution of singular non-linear stochastic equations in terms of fixed-point arguments in a space of “controlled distributions” over a fixed regularity structure.”

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420v2). It says: “Then for every γ∈ℝ, there exists a continuous map ℛ”

**Sources:**

- [M. Hairer, A theory of regularity structures, Inventiones Mathematicae 198 (2014), 269–504](https://doi.org/10.1007/s00222-014-0505-4)

### Tree-like equivalence makes the path signature one-to-one

**Remember:** Quotienting paths by backtracking loops in real trees makes the signature map injective (Hambly–Lyons).

*Rules out counterexamples.* Rank \#10937. MSC 60L20 (Rough paths), 26A45. arXiv math.CA, math.PR. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A real tree is a metric space in which any two points are joined by a unique arc. A loop is tree-like if it factors as φ ∘ h, where h is a continuous loop in a real tree and φ is continuous. Two paths from zero are tree-like equivalent if the first followed by the translated reverse of the second is a tree-like loop.

**Problem.** Two continuous finite-variation paths in ℝᵈ based at zero have equal signatures, meaning equal iterated integrals of every order, exactly when they are tree-like equivalent. Thus signatures distinguish the equivalence classes.

**How the definition helps.** A tree-like loop only retraces its steps, so its signature is trivial, and signatures multiply when paths are joined, so equivalent paths have equal signatures (our own). A segment followed by its reverse shows that the signature is not one-to-one on plain paths (our own example). The hard converse, that equal signatures force tree-like equivalence, is the theorem of Hambly and Lyons.

**Paper or page:** [Topologies on unparameterised path space](https://arxiv.org/abs/2206.11153v2). It says: “The 2010 paper \[12\] of Hambly and Lyons showed that the signature is injective on the space of continuous finite-variation paths up to a general notion of reparameterisation called tree-like equivalence.”

**Sources:**

- [Thomas Cass, William F. Turner, Topologies on unparameterised path space, arXiv:2206.11153 (2022)](https://arxiv.org/abs/2206.11153v2)
- [Hambly, Lyons, Uniqueness for the signature of a path of bounded variation and the reduced path group, Annals of Mathematics 171 (2010), 109–167](https://doi.org/10.4007/annals.2010.171.109)

### Multiplicative rough-path lifts yield stochastic flows on one universal null set

**Remember:** Solving an SDE from one multiplicative lift B<sub>s,u</sub> ⊗ B<sub>u,t</sub> = B<sub>s,t</sub> yields cocyclic flows for all x.

*True by definition.* Rank \#12431. MSC 60L50 (Rough partial differential equations), 60L20, 60H10. arXiv math.PR. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A rough stochastic flow φ<sub>s,t</sub>(x) solves dX<sub>t</sub> = V(X<sub>t</sub>) d𝐁<sub>t</sub> deterministically for every fixed realization ω of a multiplicative Brownian rough path 𝐁 satisfying Chen's identity 𝐁<sub>s,u</sub> ⊗ 𝐁<sub>u,t</sub> = 𝐁<sub>s,t</sub> for all s ≤ u ≤ t.

**Problem.** Outside a single null set independent of s, u, t, initial point x, and even the vector fields V, the flow map φ<sub>s,t</sub>(x) exists, is a diffeomorphism, and obeys the cocycle law φ<sub>u,t</sub>(φ<sub>s,u</sub>(x)) = φ<sub>s,t</sub>(x).

**How the definition helps.** In classical Itô calculus each initial condition x introduces its own null set, requiring Kolmogorov continuity to glue a flow; solving pathwise from one multiplicative rough-path lift inherits ODE uniqueness and the cocycle property simultaneously for all data (our own). Building the multiplicative lift 𝐁 outside one universal null set carries the probabilistic step (our own).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “The Universal Limit Theorem once again reduces this problem to whether the Brownian rough path Bs,t exists and satisfies the multiplicative property that for all s≤u≤t, Bs,u⊗Bu,t=Bs,t outside a null set independent of s, u and t.”

**Sources:**

- P. K. Friz and N. B. Victoir, Multidimensional Stochastic Processes as Rough Paths (2010)

### Rough stochastic volatility matches empirical power-law short-maturity skew

**Remember:** Driving volatility by fractional noise with H &lt; 1/2 yields the empirical T<sup>H−1/2</sup> short-maturity skew.

*True by definition.* Rank \#11267. MSC 60L90 (Applications of rough analysis), 91G30, 60G22. arXiv q-fin.MF, math.PR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In rough volatility models (Gatheral–Jaisson–Rosenbaum), an asset's instantaneous stochastic volatility is driven by a Volterra fractional Brownian motion of low Hurst index H ∈ (0, 1/2) rather than a classical Brownian diffusion.

**Problem.** While classical Markovian stochastic volatility models predict a finite at-the-money implied-volatility skew as maturity T → 0, rough volatility naturally reproduces the empirical power-law skew explosion proportional to T<sup>H − 1/2</sup>.

**How the definition helps.** Lowering the driver's Hölder exponent from 1/2 to H &lt; 1/2 changes the short-time variance-of-variance scaling from T to T<sup>2H</sup>, immediately generating the T<sup>H−1/2</sup> skew slope without adding ad-hoc jumps (our own). Because fractional drivers are non-Markovian, option pricing requires rough-path expansions or Riccati Volterra equations (our own).

**Wikipedia:** [Stochastic volatility](https://en.wikipedia.org/wiki/Stochastic_volatility), [Fractional Brownian motion](https://en.wikipedia.org/wiki/Fractional_Brownian_motion). It says: “models based on Black-Scholes assume that the underlying volatility is constant over the life of the derivative, and unaffected by the changes in the price level of the underlying security. However, these models cannot explain long-observed features of the implied volatility surface such as volatility smile and skew”

**Sources:**

- J. Gatheral, T. Jaisson, and M. Rosenbaum, Volatility is rough, Quant. Finance 18 (2018)

### Russo–Vallois regularization extends stochastic integrals beyond semimartingales

**Remember:** Defining ∫ f d<sup>-</sup> g via smoothed quotients ε⁻¹(g(s + ε) − g(s)) extends stochastic calculus past martingales.

*True by definition.* Rank \#13481. MSC 60L40 (Paracontrolled distributions and alternative approaches), 60H05. arXiv math.PR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Russo–Vallois forward integral replaces dg in ∫₀<sup>t</sup> f(s) dg(s) by the smoothed difference quotient (g(s + ε) − g(s))/ε and takes the limit in probability uniformly on compacts (ucp) as ε ↓ 0; symmetric quotients yield the symmetric integral.

**Problem.** This regularization coincides with the Itô (forward) and Stratonovich (symmetric) integrals on semimartingales, yet extends stochastic calculus and covariation \[f, g\] directly to anticipating integrands and fractional Brownian motion.

**How the definition helps.** Replacing discrete partition sums by continuous time-shifted convolutions avoids needing a filtration or semimartingale decomposition while preserving an exact generalized Itô formula whenever the regularized quadratic covariation exists (our own). Checking ucp existence for rough integrands still demands fine Malliavin or Besov estimates (our own).

**Wikipedia:** [Russo–Vallois integral](https://en.wikipedia.org/wiki/Russo%E2%80%93Vallois_integral). It says: “the Russo–Vallois integral is an extension to stochastic processes of the classical Riemann–Stieltjes integral ∫fdg=∫fg′ds for suitable functions f and g. The idea is to replace the derivative g′ by the difference quotient g(s+ε)−g(s)ε and to pull the limit out of the integral.”

**Sources:**

- F. Russo and P. Vallois, Forward, backward and symmetric stochastic integration, Probab. Theory Relat. Fields 97 (1993)

### Geometric rough paths defined as limits preserve the product rule

**Remember:** Closing truncated smooth-path signatures in p/k-variation carries the classical Leibniz rule straight to rough limits.

*True by definition. Confidence: medium.* Rank \#13343. MSC 60L20 (Rough paths), 60H05. arXiv math.PR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The signature of a smooth path is the sequence of its iterated integrals, one level for each number of integrations. For p ≥ 1, a geometric p-rough path is a limit of signatures of smooth paths, truncated after level ⌊p⌋. Here each level k from 1 to ⌊p⌋ converges in p/k-variation.

**Problem.** Let U and V be real solution coordinates driven by the same geometric rough path. Then d(UV) = U dV + V dU if the equations have smooth bounded coefficients with bounded derivatives.

**How the definition helps.** Smooth solutions obey the ordinary product rule, and the continuity theorem for rough solutions and their integrals carries it to the limit (our own explanation). For the Itô definition, the product rule instead adds a term from the accumulated products of the two increments (our own comparison). For Brownian motion, building a geometric enhancement is a separate step (our own explanation).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “In fact any enhancement of Brownian motion as a geometric rough path will give rise a calculus that satisfies this classical product rule.”

**Sources:**

- [T. Lyons, Differential equations driven by rough signals, Revista Matemática Iberoamericana 14 (1998)](https://doi.org/10.4171/RMI/240)

### Enhanced Brownian rough paths give diffusion large deviations by contraction

**Remember:** Lifting Brownian motion with its Lévy area makes the Itô–Lyons map continuous, giving Freidlin–Wentzell by contraction.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13391. MSC 60L20 (Rough paths), 60F10, 60H10. arXiv math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For 2 &lt; p &lt; 3, enhanced Brownian motion records each Brownian increment together with its second iterated Stratonovich integral. In its p-variation topology, level one converges in p-variation and level two in p/2-variation.

**Problem.** Take a Stratonovich equation on a finite interval with fixed initial value, smooth bounded coefficients with bounded derivatives, and Brownian noise scaled by √ε. Its solutions satisfy a large deviation principle with the Freidlin–Wentzell rate, the least energy ½∫\|ḣ\|² of an absolutely continuous driving path h from zero that produces the given path.

**How the definition helps.** Lyons' universal limit theorem makes the solution map continuous in the rough path metric, so the contraction principle transfers the large deviation principle of enhanced Brownian motion to the solutions. The rate becomes the infimum of driving energies over the paths that produce each solution (our own explanation). In the uniform metric on ordinary paths the solution map need not be continuous (our own comparison).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “Therefore, the Contraction principle in large deviations theory reduces Freidlin–Wentzell's problem to demonstrating the large deviation principle for (t,√εBₜ) in the p-variation topology.”

**Sources:**

- [T. Lyons, Differential equations driven by rough signals, Revista Matemática Iberoamericana 14 (1998)](https://doi.org/10.4171/RMI/240)
- [M. Ledoux, Z. Qian and T. Zhang, Large deviations and support theorem for diffusion processes via rough paths, Stochastic Processes and their Applications 102 (2002)](https://doi.org/10.1016/S0304-4149(02)00176-X)
