### The cut property makes greedy edge selection build minimum spanning trees

**Remember:** A lightest edge crossing any cut belongs to a minimum spanning tree, since swapping it into any other tree lowers cost.

*True by definition.* Rank \#1935. MSC 90B10 (Deterministic network models in operations research), 90C35. arXiv cs.DS, math.CO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A cut partitions a connected weighted graph's vertices into two nonempty sides, and a cut edge joins one side to the other. The cut property states that a minimum-weight edge crossing any cut belongs to some minimum spanning tree (and every one if unique).

**Problem.** Repeatedly adding a lightest edge that crosses a cut not yet crossed by chosen edges produces a minimum spanning tree (justifying Prim's, Kruskal's, and Borůvka's algorithms).

**How the definition helps.** If a spanning tree T omits the lightest cut edge e, adding e closes a cycle that must cross the cut again along some edge e' with weight at least e's; swapping e for e' yields a spanning tree no heavier than T (our own). Implementing the algorithm moves the work to maintaining connected components.

**Wikipedia:** [Minimum spanning tree](https://en.wikipedia.org/wiki/Minimum_spanning_tree). It says: “In each step, T is augmented with a least-weight edge (x,y) such that x is in T and y is not yet in T. By the Cut property, all edges added to T are in the MST.”

**Sources:**

- R. E. Tarjan, Data Structures and Network Algorithms (1983)

### Counting observed customer time two ways proves Little's law

**Remember:** Total stay inside a time window sums by visitor or by clock occupancy, giving L = λW immediately in the limit.

*True by definition.* Rank \#3101. MSC 90B22 (Queues and service in operations research). arXiv math.PR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Observed customer time is the total time customers spend inside the observation window: each customer's stay clipped to the window, summed. It is one block of customer–time pairs, which can be counted by customer or by clock time.

**Problem.** For finitely many visits, observed customer time equals the integral over the window of the number present. So if arrival rate and mean stay converge, and the time cut off at the window edges grows slower than the window, mean occupancy is their product.

**How the definition helps.** Summing the block by customer gives observed customer time, and summing it by clock time gives the occupancy integral (our own). Dividing by the window length gives arrivals per unit time times mean stay. The remaining work is controlling the visits that cross the window edges.

**Wikipedia:** [Little's law](https://en.wikipedia.org/wiki/Little%27s_law). It says: “multiplied by the average time that a customer spends in the system (W).”

**Sources:**

- [J. D. C. Little (1961), A Proof for the Queuing Formula L = λW](https://doi.org/10.1287/opre.9.3.383)

### Sorting by processing-to-weight ratio p<sub>j</sub>/w<sub>j</sub> minimizes weighted completion time

**Remember:** Sorting jobs by ascending p<sub>j</sub>/w<sub>j</sub> (WSPT) makes every out-of-order adjacent swap strictly cut ∑ w<sub>j</sub> C<sub>j</sub>.

*True by definition.* Rank \#6062. MSC 90B35 (Deterministic scheduling theory in operations research). arXiv cs.DS, math.OC. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For single-machine jobs with processing times p<sub>j</sub> &gt; 0 and weights w<sub>j</sub> &gt; 0, the Weighted Shortest Processing Time (WSPT, or Smith's) rule sequences jobs in nondecreasing order of the ratio p<sub>j</sub> / w<sub>j</sub>.

**Problem.** Scheduling jobs by WSPT minimizes the total weighted completion time ∑ w<sub>j</sub> C<sub>j</sub> on a single machine without preemption or precedence constraints.

**How the definition helps.** Swapping two adjacent jobs j before k leaves all other completion times unchanged and changes the objective by w<sub>j</sub> p<sub>k</sub> − w<sub>k</sub> p<sub>j</sub>, which is strictly negative whenever p<sub>k</sub>/w<sub>k</sub> &lt; p<sub>j</sub>/w<sub>j</sub> (our own). Thus every non-WSPT schedule has an improving adjacent swap, making optimality immediate.

**Wikipedia:** [Single-machine scheduling](https://en.wikipedia.org/wiki/Single-machine_scheduling). It says: “The problem 1\|\|∑w<sub>j</sub> C<sub>j</sub> aims to minimize the weighted sum of completion times. It can be solved optimally by the Weighted Shortest Processing Time First rule (WSPT): the jobs are scheduled by ascending order of the ratio p<sub>j</sub>/w<sub>j</sub>.”

**Sources:**

- Smith, Various Optimizers for Single-Stage Production, Naval Res. Logist. Quart. (1956)

### Completing the square in EOQ cost makes √(2DK/h) the unique optimum

**Remember:** Rewriting DK/Q + hQ/2 as (h/(2Q))(Q − √(2DK/h))² + √(2hDK) makes Q\* = √(2DK/h) uniquely optimal.

*True by definition.* Rank \#6880. MSC 90B05 (Inventory, storage, reservoirs). arXiv math.OC. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Under constant demand rate D, fixed setup cost K per order, and linear holding cost h per unit-time, the economic order quantity model writes total annual inventory cost as T(Q) = PD + DK/Q + hQ/2 for order size Q &gt; 0.

**Problem.** The unique cost-minimizing order quantity is Q\* = √(2DK/h), independent of unit purchase price P, and it achieves equal annual ordering and holding costs.

**How the definition helps.** Completing the square rewrites DK/Q + hQ/2 as (h/(2Q))(Q − √(2DK/h))² + √(2hDK), whose nonnegative quadratic term vanishes if and only if Q = √(2DK/h). The same identity shows flat sensitivity near Q\* (our own); modeling work lies in validating constant demand and zero lead-time shortage.

**Wikipedia:** [Economic order quantity](https://en.wikipedia.org/wiki/Economic_order_quantity). It says: “The optimal value Q\* may also be found by recognizing that T = DK/Q + hQ/2 + PD = (h/(2Q))(Q − √(2DK/h))² + √(2hDK) + PD, where the non-negative quadratic term disappears, which provides the cost minimum T<sub>min</sub> = √(2hDK) + PD.”

**Sources:**

- Harris, How Many Parts to Make at Once, Factory (1913)
- Zipkin, Foundations of Inventory Management (2000)

### Scaling holding cost by 1 − D/P reduces finite-rate batch production to EOQ

**Remember:** Finite production rate P &gt; D builds stock at rate P − D, so scaling holding cost to h(1 − D/P) recovers EOQ.

*True by definition.* Rank \#11757. MSC 90B30 (Production models), 90B05. arXiv math.OC. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The economic production quantity (EPQ) model relaxes instantaneous replenishment by producing a batch of size Q at finite rate P &gt; D while continuous demand D drains stock simultaneously, capping peak inventory at Q(1 − D/P).

**Problem.** Total annual setup and holding cost is minimized uniquely by Q\* = √(2DK / (h(1 − D/P))), reducing smoothly to the EOQ optimum as P → ∞.

**How the definition helps.** Because average inventory over the sawtooth cycle is (Q/2)(1 − D/P), substituting the effective holding rate h<sub>eff</sub> = h(1 − D/P) transforms the EPQ cost function identically into the EOQ cost function (our own). No new optimization is needed; capacity feasibility requires only P &gt; D.

**Wikipedia:** [Economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity). It says: “The difference between these two methods is that the EPQ model assumes the company will produce its own quantity or the parts are going to be shipped to the company while they are being produced, therefore the orders are available or received in an incremental manner while the products are being produced.”

**Sources:**

- Taft, The Most Economical Production Lot, Iron Age (1918)

### Project networks make longest paths give minimum project duration

**Remember:** In a duration-weighted acyclic task graph, events wait on their slowest predecessor, so finish time is the longest path.

*True by definition.* Rank \#12118. MSC 90B35 (Deterministic scheduling theory in operations research). arXiv cs.DS. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A project network draws tasks as edges of a finite acyclic directed graph, weighted by duration, and events as vertices. Every edge lies on a path from the single start event to the single finish event. Each event happens as soon as all its incoming tasks are done, and every ready task starts at once.

**Problem.** In a project network, the earliest finish time equals the length of the longest weighted path from the start event to the finish event.

**How the definition helps.** Earliest event times obey the longest-path rule: each event takes the largest predecessor time plus task duration over its incoming tasks (our own). Applying this rule in dependency order from zero at the start gives both quantities (our own). The modelling work is encoding every precedence constraint.

**Wikipedia:** [Critical path method](https://en.wikipedia.org/wiki/Critical_path_method). It says: “A critical path is determined by identifying the longest stretch of dependent activities”

**Sources:**

- [J. E. Kelley Jr. and M. R. Walker (1959), Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318)

### The chord definition makes every local convex minimum global

**Remember:** A convex graph lies on or below every chord, so any lower point slopes the chord down and beats a local minimum.

*True by definition.* Rank \#101. MSC 90C25 (Convex programming), 52A41. arXiv math.OC. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A function on a convex domain is convex if, on every segment in the domain, its graph lies on or below the chord joining its end values.

**Problem.** If a convex function has its lowest nearby value at a point, it has its lowest value there on the entire convex domain.

**How the definition helps.** If a point y had a lower value than the local minimum x, the chord from x to y would slope down (our own). The graph lies on or below the chord, so points near x on the segment would have lower values than x. This contradicts the local minimum, and no smoothness or second derivative test is needed.

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “f(t x + (1−t) y) ≤ t f(x) + (1−t) f(y)”

**Wikipedia:** [Convex optimization](https://en.wikipedia.org/wiki/Convex_optimization). It says: “every point that is local minimum is also a global minimum”

**Sources:** none listed.

### Nonnegative constraint weights make weak linear duality immediate

**Remember:** Nonnegative row weights y with Aᵀy ≥ c yield c·x ≤ y·Ax ≤ b·y in one line, making every dual value a primal bound.

*True by definition.* Rank \#183. MSC 90C05 (Linear programming). arXiv math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The dual of maximizing c·x under Ax ≤ b and x ≥ 0 puts a nonnegative weight on each constraint row, giving a vector y. The weights are feasible if Aᵀy ≥ c, so that the combined row dominates the objective. The dual minimizes b·y over feasible weights.

**Problem.** For every feasible choice of dual weights y, the number b·y is an upper bound on c·x for every feasible x.

**How the definition helps.** For feasible x and y, c·x ≤ (Aᵀy)·x = y·Ax ≤ y·b, using x ≥ 0 and y ≥ 0 (our own). That chain is the whole proof. Attaining the best primal value needs strong duality.

**Wikipedia:** [Dual linear program](https://en.wikipedia.org/wiki/Dual_linear_program). It says: “upper bound on the objective.”

**Sources:** none listed.

### Dropping integrality turns NP-hard integer programs into linear bounds

**Remember:** Replacing x<sub>i</sub> ∈ {0, 1} by 0 ≤ x<sub>i</sub> ≤ 1 creates a polytime linear program whose optimum bounds every integer solution.

*True by definition.* Rank \#1476. MSC 90C10 (Integer programming), 90C59. arXiv math.OC, cs.DS. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The linear programming relaxation of a mixed-integer linear program drops all integrality requirements, replacing binary conditions x<sub>i</sub> ∈ {0, 1} with linear box constraints 0 ≤ x<sub>i</sub> ≤ 1.

**Problem.** The LP relaxation of a minimization integer program is solvable in polynomial time, never exceeds the integer optimum, and solves the integer program exactly whenever its optimal solution happens to be integral.

**How the definition helps.** Every integer feasible point stays feasible in the enlarged LP, so the LP minimum is immediately a valid lower bound, and an integral LP optimum is optimal for the subset as well (our own). Tightening the integrality gap then moves the work to cutting planes or rounding.

**Wikipedia:** [Linear programming relaxation](https://en.wikipedia.org/wiki/Linear_programming_relaxation). It says: “This relaxation technique transforms an NP-hard optimization problem (integer programming) into a related problem that is solvable in polynomial time (linear programming)”

**Sources:**

- L. A. Wolsey, Integer Programming (1998)

### Pareto efficiency makes positive weighted sums certify non-dominance

**Remember:** A Pareto point allows no gain without hurting another goal, so any positive weighted-sum minimum is efficient.

*True by definition.* Rank \#5523. MSC 90C29 (Multi-objective and goal programming). arXiv math.OC. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A feasible point is Pareto efficient for minimizing objectives f<sub>1</sub>, ..., f<sub>k</sub> if no other feasible point makes every f<sub>i</sub> no larger and at least one strictly smaller.

**Problem.** Every minimizer of a strictly positive weighted sum ∑ w<sub>i</sub> f<sub>i</sub> (with w<sub>i</sub> &gt; 0) over a feasible set is Pareto efficient.

**How the definition helps.** If another feasible point dominated x, it would make every term w<sub>i</sub> f<sub>i</sub> no larger and at least one strictly smaller, beating x on the weighted sum (our own). Reaching every Pareto point on a nonconvex front requires nonlinear scalarizations instead.

**Wikipedia:** [Pareto efficiency](https://en.wikipedia.org/wiki/Pareto_efficiency). It says: “there are no longer any ways left to make one person better off without making some other person worse off.”

**Sources:**

- M. Ehrgott, Multicriteria Optimization (2005)
- V. Pareto, Manuale di Economia Politica (1906)

### Residual service life gives M/G/1 mean queue length via service variance

**Remember:** Decomposing wait into queued work plus residual service gives Pollaczek–Khinchine L = ρ + (ρ²+λ²Var(S))/(2(1−ρ)).

*Makes the theorem clean to state or prove.* Rank \#3311. MSC 90B22 (Queues and service in operations research), 60K25. arXiv math.PR, math.OC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In an M/G/1 queue with Poisson arrival rate λ, general service time S of mean 1/μ, and utilization ρ = λ/μ &lt; 1, the residual service life is the remaining service time of the job currently in service seen by a random arrival.

**Problem.** The Pollaczek–Khinchine mean-value formula gives stationary mean number in system L = ρ + (ρ² + λ² Var(S)) / (2(1 − ρ)), proving that service variability directly inflates congestion.

**How the definition helps.** By PASTA, an arriving job's expected wait equals expected queued work ρ W<sub>q</sub> plus the mean residual service time (λ/2) E\[S²\] (our own). Solving the resulting linear equation for W<sub>q</sub> and applying Little's law yields L immediately; the full transform version uses embedded Markov chains at departure epochs.

**Wikipedia:** [Pollaczek–Khinchine formula](https://en.wikipedia.org/wiki/Pollaczek%E2%80%93Khinchine_formula). It says: “The formula states that the mean number of customers in system L is given by L = ρ + (ρ² + λ² Var(S)) / (2(1 − ρ)) where λ is the arrival rate of the Poisson process, 1/μ is the mean of the service time distribution S, ρ = λ/μ is the utilization, and Var(S) is the variance of the service time distribution S.”

**Sources:**

- Pollaczek, Über eine Aufgabe der Wahrscheinlichkeitstheorie, Math. Z. (1930)
- Khinchin, Mat. Sb. (1932)

### Comparing worst equilibrium to social optimum bounds selfish traffic delay

**Remember:** Price of anarchy—worst equilibrium over social optimum—proves the 4/3 affine routing bound in one inequality.

*Makes the theorem clean to state or prove.* Rank \#3383. MSC 90B20 (Traffic problems in operations research), 91A68. arXiv cs.GT, math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In a routing network where selfish travelers choose minimum-latency paths, the price of anarchy is the ratio of the total travel latency of the worst Nash or Wardrop equilibrium to the minimum socially achievable total latency.

**Problem.** In any nonatomic routing network with affine edge latency functions l<sub>e</sub>(x) = a<sub>e</sub> x + b<sub>e</sub> (a<sub>e</sub>, b<sub>e</sub> ≥ 0), the price of anarchy is at most 4/3, independently of network topology.

**How the definition helps.** Testing the Wardrop variational inequality against the optimal flow f\* bounds equilibrium cost by ∑ f\*<sub>e</sub> l<sub>e</sub>(f<sub>e</sub>), and completing the square gives x·l<sub>e</sub>(y) ≤ (1/4) y·l<sub>e</sub>(y) + x·l<sub>e</sub>(x) for every affine latency (our own). Rearranging yields the 4/3 ratio in two lines, shifting the remaining work to matching Pigou's two-link tightness example.

**Wikipedia:** [Price of anarchy](https://en.wikipedia.org/wiki/Price_of_anarchy). It says: “In the 'centralized' solution, a central authority can tell each agent which path to take in order to minimize the average travel time. In the 'decentralized' version, each agent chooses its own path. The Price of Anarchy measures the ratio between average travel time in the two cases.”

**Sources:**

- Roughgarden &amp; Tardos, How Bad Is Selfish Routing?, J. ACM (2002)

### Metric triangle inequality turns Eulerian walks into 3/2-approximate TSP

**Remember:** Metric triangle inequality lets shortcutting an MST-plus-matching Eulerian walk give a 3/2 TSP tour.

*Rules out counterexamples.* Rank \#4138. MSC 90B06 (Transportation, logistics and supply chain management), 90C59. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A travelling salesman instance is metric when inter-city distances are symmetric and satisfy the triangle inequality d(u, w) ≤ d(u, v) + d(v, w). Combining a minimum spanning tree with a minimum-weight matching on its odd-degree vertices produces an Eulerian multigraph.

**Problem.** On any metric TSP instance, shortcutting an Eulerian tour of the Christofides multigraph yields a Hamiltonian tour of length at most 3/2 times the optimum.

**How the definition helps.** The triangle inequality guarantees that bypassing already-visited vertices never increases length (our own). The spanning tree costs at most OPT and the odd-vertex matching costs at most OPT/2 by splitting an optimal tour into two alternating matchings, while general non-metric TSP admits no constant-factor approximation unless P = NP (our own).

**Wikipedia:** [Christofides algorithm](https://en.wikipedia.org/wiki/Christofides_algorithm). It says: “The Christofides algorithm or Christofides–Serdyukov algorithm is an algorithm for finding approximate solutions to the travelling salesman problem, on instances where the distances form a metric space (they are symmetric and obey the triangle inequality). It is an approximation algorithm that guarantees that its solutions will be within a factor of 3/2 of the optimal solution length.”

**Sources:**

- Christofides, Worst-Case Analysis of a New Heuristic for the Travelling Salesman Problem (1976)

### Doubly stochastic matrices make assignment LP exact

**Remember:** Doubly stochastic matrices have vertices at permutation matrices, so fractional assignment matches the cheapest matching.

*True by definition.* Rank \#4879. MSC 90B80 (Discrete location and assignment). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A whole assignment pairs each worker with a different job. A fractional assignment is a nonnegative square matrix whose rows and columns each sum to one, with one row per worker and one column per job.

**Problem.** The minimum linear cost over all fractional assignments equals the cheapest whole assignment’s cost.

**How the definition helps.** The Birkhoff–von Neumann theorem says that every fractional assignment is a weighted average of whole assignments. So its cost is an average of whole-assignment costs, which cannot beat the cheapest one (our own). The cheapest whole assignment is itself a fractional assignment, so the two minima are equal (our own).

**Wikipedia:** [Doubly stochastic matrix](https://en.wikipedia.org/wiki/Doubly_stochastic_matrix). It says: “the vertices of Bₙ are precisely the permutation matrices.”

**Sources:** none listed.

### Threshold stopping after n/e candidates achieves the optimal 1/e selection rate

**Remember:** Skipping r candidates and picking the next record turns best-choice search into −x ln x, maximized at x = 1/e.

*Makes the theorem clean to state or prove.* Rank \#4959. MSC 90B40 (Search theory), 60G40, 91A60. arXiv math.PR, math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the secretary problem, n rankable candidates arrive in uniformly random order without recall, and a threshold stopping rule skips the first r − 1 candidates and selects the first subsequent candidate who is the best seen so far.

**Problem.** An optimal stopping policy is a threshold rule with r/n → 1/e, which selects the overall best candidate with asymptotic probability 1/e ≈ 0.3679.

**How the definition helps.** Because only a running record can be the global best, backward induction shows the continuation value is nonincreasing in time, collapsing all strategies to a single threshold r (our own). The win probability is (r−1)/n ∑<sub>k=r</sub><sup>n</sup> 1/(k−1) ≈ −x ln x for x = r/n, maximized immediately at x = 1/e.

**Wikipedia:** [Secretary problem](https://en.wikipedia.org/wiki/Secretary_problem). It says: “The optimal stopping rule prescribes always rejecting the first \~n/e applicants that are interviewed and then stopping at the first applicant who is better than every applicant interviewed so far (or continuing to the last applicant if this never occurs).”

**Sources:**

- Ferguson, Who Solved the Secretary Problem?, Statistical Science (1989)

### Renewal-reward cycles give exact long-run maintenance cost as cost over cycle length

**Remember:** Splitting operation into i.i.d. renewal cycles makes long-run cost rate lim Y<sub>t</sub>/t equal E\[W<sub>1</sub>\]/E\[S<sub>1</sub>\] by SLLN.

*True by definition.* Rank \#5034. MSC 90B25 (Reliability, availability, maintenance, inspection in operations research), 60K05. arXiv math.PR, math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A renewal-reward process records cumulative reward (or maintenance cost) Y<sub>t</sub> = ∑<sub>i=1</sub><sup>X<sub>t</sub></sup> W<sub>i</sub> earned over i.i.d. cycle lengths S<sub>i</sub> with finite expectations E\[S<sub>1</sub>\] &gt; 0 and E\[\|W<sub>1</sub>\|\] &lt; ∞.

**Problem.** With probability one, the long-run average cost rate lim<sub>t→∞</sub> Y<sub>t</sub> / t equals the single-cycle ratio E\[W<sub>1</sub>\] / E\[S<sub>1</sub>\], reducing optimal age- and block-replacement policies to single-cycle minimization.

**How the definition helps.** Writing Y<sub>t</sub> / t = (Y<sub>t</sub> / X<sub>t</sub>)·(X<sub>t</sub> / t) separates the ratio into the sample average of i.i.d. cycle costs times the cycle rate (our own). The strong law of large numbers sends the two factors to E\[W<sub>1</sub>\] and 1/E\[S<sub>1</sub>\] directly; the modeling work is identifying regeneration epochs where equipment returns to as-good-as-new state.

**Wikipedia:** [Renewal theory](https://en.wikipedia.org/wiki/Renewal_theory). It says: “If (X<sub>t</sub>)<sub>t≥0</sub> is a renewal process and (Y<sub>t</sub>)<sub>t≥0</sub> is a renewal-reward process then: lim<sub>t→∞</sub> (1/t) X<sub>t</sub> = 1/E\[S<sub>1</sub>\] and lim<sub>t→∞</sub> (1/t) Y<sub>t</sub> = E\[W<sub>1</sub>\]/E\[S<sub>1</sub>\] almost surely.”

**Sources:**

- Ross, Stochastic Processes (1996)
- Barlow &amp; Proschan, Mathematical Theory of Reliability (1965)

### Positive leading minors of I − A certify nonnegative Leontief production plans

**Remember:** For B = I − A with A ≥ 0, positive leading minors are necessary and sufficient for B⁻¹ ≥ 0 and feasible output.

*Makes the theorem clean to state or prove.* Rank \#6299. MSC 90B30 (Production models), 15B48, 91B66. arXiv econ.TH, math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a Leontief input–output production model with nonnegative technology matrix A (where a<sub>ij</sub> is input i per unit of output j), gross output x satisfies (I − A)x = d for final demand d ≥ 0. The Hawkins–Simon condition requires all leading principal minors of B = I − A to be positive.

**Problem.** For B = I − A with A ≥ 0, there exists a nonnegative production vector x ≥ 0 solving (I − A)x = d for every nonnegative final demand d ≥ 0 if and only if all leading principal minors of B are positive.

**How the definition helps.** Nonpositive off-diagonals make B a Z-matrix whose positive leading principal minors guarantee Gaussian elimination proceeds with positive pivots and keeps every multiplier nonnegative, forcing B⁻¹ ≥ 0 (our own). Equivalently, some positive output vector yields strictly positive net surplus Bx &gt; 0.

**Wikipedia:** [Hawkins–Simon condition](https://en.wikipedia.org/wiki/Hawkins%E2%80%93Simon_condition). It says: “Define \[I − A\] = B, where B = \[b<sub>ij</sub>\] is an n×n matrix with b<sub>ij</sub> ≤ 0, i ≠ j. Then the Hawkins–Simon theorem states that the following two conditions are equivalent: (i) There exists an x ≥ 0 such that B·x &gt; 0. (ii) All the successive leading principal minors of B are positive.”

**Sources:**

- Hawkins &amp; Simon, Note: Some Conditions of Macroeconomic Stability, Econometrica (1949)

### Farthest-first traversal gives a 2-approximation for metric k-center by pigeonhole

**Remember:** Picking the farthest uncovered point yields k+1 points at distance ≥ R, so pigeonhole forces R ≤ 2 OPT.

*True by definition.* Rank \#7130. MSC 90B80 (Discrete location and assignment), 90C59. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In the metric k-center problem on a finite metric space (V, d), one selects k facility locations C ⊆ V to minimize the maximum service radius r<sub>C</sub>(V) = max<sub>v∈V</sub> d(v, C). Farthest-first traversal iteratively adds the point farthest from the current centers.

**Problem.** Gonzalez's farthest-first algorithm returns k centers with radius at most 2 times the optimum, which is best possible in polynomial time unless P = NP.

**How the definition helps.** Let R be the distance from the (k + 1)-st farthest point to the k chosen centers; then those k + 1 points are mutually at distance at least R (our own). By the pigeonhole principle, two of them share one optimal center, so the triangle inequality immediately forces R ≤ 2 OPT.

**Wikipedia:** [Metric k-center](https://en.wikipedia.org/wiki/Metric_k-center). It says: “A simple greedy approximation algorithm that achieves an approximation factor of 2 builds C using a farthest-first traversal in k iterations. This algorithm simply chooses the point farthest away from the current set of centers in each iteration as the new center.”

**Sources:**

- Gonzalez, Clustering to Minimize the Maximum Intercluster Distance, Theor. Comput. Sci. (1985)

### Zero-buffer loss blocking makes Erlang-B depend only on offered load

**Remember:** In a zero-buffer c-server loss queue, local balance gives Erlang-B blocking from offered load E alone.

*Makes the theorem clean to state or prove.* Rank \#7205. MSC 90B18 (Communication networks in operations research), 90B22. arXiv math.PR, cs.NI. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a c-server loss system (M/G/c/c) with Poisson arrival rate λ, mean service time 1/μ, and zero waiting room, offered load is E = λ/μ erlangs and arrivals finding all c servers busy are blocked and lost.

**Problem.** The stationary blocking probability equals Erlang's B formula (E<sup>c</sup> / c!) / ∑<sub>k=0</sub><sup>c</sup> (E<sup>k</sup> / k!), depending on the service-time distribution solely through its mean.

**How the definition helps.** Blocking overflows truncates the birth–death state space at c so local balance yields truncated Poisson probabilities directly in powers of E (our own). Insensitivity to higher moments of service time follows from symmetric-queue local balance across residual service times (our own).

**Wikipedia:** [Erlang (unit)](https://en.wikipedia.org/wiki/Erlang_%28unit%29). It says: “A distinguishing assumption behind the Erlang B formula is that there is no queue, so that if all service elements are already in use then a newly arriving call will be blocked and subsequently lost. The formula gives the probability of this occurring.”

**Sources:**

- Erlang, Solution of Some Problems in the Theory of Probabilities of Significance in Automatic Telephone Exchanges (1917)

### Greedy list assignment bounds identical-machine makespan within 2 − 1/m

**Remember:** Assigning each job to the least-loaded machine starts the last job at ≤ mean load, forcing makespan ≤ (2−1/m)OPT.

*True by definition.* Rank \#7281. MSC 90B35 (Deterministic scheduling theory in operations research), 90C59. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** List scheduling processes jobs in any fixed order on m identical parallel machines, greedily assigning each job to whichever machine currently has the smallest total assigned load (becomes available earliest).

**Problem.** For any job order, Graham's list scheduling guarantees makespan at most (2 − 1/m) times the optimal makespan, and sorting jobs in Longest-Processing-Time-first (LPT) order improves the ratio to 4/3 − 1/(3m).

**How the definition helps.** When the final finishing job j of length p<sub>j</sub> starts at time S, every machine is busy up to S, so m S ≤ ∑<sub>i≠j</sub> p<sub>i</sub> and thus S + p<sub>j</sub> ≤ (1/m)∑ p<sub>i</sub> + (1 − 1/m)p<sub>j</sub> ≤ (2 − 1/m) OPT (our own). Both lower bounds—mean load and longest job—are immediate from the definition.

**Wikipedia:** [List scheduling](https://en.wikipedia.org/wiki/List_scheduling). It says: “The algorithm always returns a partition of the jobs whose makespan is at most 2 − 1/m times the optimal makespan. This is due to the fact that both the length of the longest job and the average length of all jobs are lower bounds for the optimal makespan.”

**Sources:**

- Graham, Bounds for Certain Multiprocessing Anomalies, Bell System Tech. J. (1966)

### Vertex potentials remove negative arc weights without altering shortest paths

**Remember:** Shifting arc weights to w(u,v)+h(u)−h(v) telescopes along paths, fixing shortest paths while removing negatives.

*True by definition.* Rank \#8072. MSC 90B10 (Deterministic network models in operations research), 90C35, 68R10. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given vertex potentials h(v) on a directed graph with edge weights w(u, v), the reweighted arc length is w'(u, v) = w(u, v) + h(u) − h(v). Setting h(v) to the shortest-path distance from an added zero-cost source satisfies h(v) ≤ h(u) + w(u, v) whenever no negative cycle exists.

**Problem.** In a directed graph without negative cycles, Johnson's reweighting produces nonnegative edge weights with the exact same shortest paths between every pair of vertices, allowing Dijkstra's algorithm from every source.

**How the definition helps.** Along any s–t path, intermediate potentials cancel pairwise so total path length shifts by the path-independent constant h(s) − h(t) (our own). Triangle inequality for shortest-path distances makes every reweighted arc nonnegative; Bellman–Ford from the auxiliary source does the one-time work of computing h.

**Wikipedia:** [Johnson's algorithm](https://en.wikipedia.org/wiki/Johnson%27s_algorithm). It says: “Johnson's algorithm is a way to find the shortest paths between all pairs of vertices in an edge-weighted directed graph. It allows some of the edge weights to be negative numbers, but no negative-weight cycles may exist. It works by using the Bellman–Ford algorithm to compute a transformation of the input graph that removes all negative weights, allowing Dijkstra's algorithm to be used on the transformed graph.”

**Sources:**

- Johnson, Efficient Algorithms for Shortest Paths in Sparse Networks, J. ACM (1977)

### Johnson's front-and-back rule minimizes makespan in two-machine flow shops

**Remember:** Putting a<sub>j</sub> ≤ b<sub>j</sub> jobs first by ascending a<sub>j</sub> and the rest by descending b<sub>j</sub> minimizes two-machine makespan.

*True by definition.* Rank \#8138. MSC 90B35 (Deterministic scheduling theory in operations research). arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In a two-machine flow shop where job j requires time a<sub>j</sub> on machine 1 followed by b<sub>j</sub> on machine 2, Johnson's rule puts jobs with a<sub>j</sub> ≤ b<sub>j</sub> first in ascending order of a<sub>j</sub>, followed by jobs with a<sub>j</sub> &gt; b<sub>j</sub> in descending order of b<sub>j</sub>.

**Problem.** Johnson's rule produces a permutation schedule with minimum makespan C<sub>max</sub> among all two-machine flow-shop schedules in O(n log n) time.

**How the definition helps.** Comparing two adjacent jobs j and k shows that placing j before k minimizes idle time on machine 2 whenever min(a<sub>j</sub>, b<sub>k</sub>) ≤ min(a<sub>k</sub>, b<sub>j</sub>) (our own). Johnson's partition makes this pairwise relation transitive, so adjacent interchange proves global optimality directly; for three or more general machines the problem becomes NP-hard.

**Wikipedia:** [Johnson's rule](https://en.wikipedia.org/wiki/Johnson%27s_rule). It says: “Select the job with the shortest activity time. If that activity time is for the first work center, then schedule the job first. If that activity time is for the second work center then schedule the job last. Break ties arbitrarily. Eliminate the shortest job from further consideration. Repeat steps 2 and 3, working towards the center of the job schedule until all jobs have been scheduled.”

**Sources:**

- Johnson, Optimal Two- and Three-Stage Production Schedules with Setup Times Included, Naval Res. Logist. Quart. (1954)

### Nearest-site Voronoi cells force optimal quadratic facility locations to be centroids

**Remember:** A centroidal Voronoi tessellation puts each site at its cell's centroid, giving quadratic location stationarity.

*True by definition.* Rank \#8195. MSC 90B85 (Continuous location), 65D18. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A centroidal Voronoi tessellation (CVT) partitions a domain into nearest-generator Voronoi cells such that each generator x<sub>i</sub> coincides with the center of mass (centroid) of its own Voronoi cell V<sub>i</sub>.

**Problem.** Every local minimizer of continuous multi-facility squared-distance cost E(x<sub>1</sub>, …, x<sub>k</sub>) = ∑<sub>i</sub> ∫<sub>V<sub>i</sub></sub> ‖y − x<sub>i</sub>‖² ρ(y) dy is a centroidal Voronoi tessellation, and Lloyd's alternating step strictly decreases E until a CVT is reached.

**How the definition helps.** For fixed cells V<sub>i</sub>, the quadratic integral ∫<sub>V<sub>i</sub></sub> ‖y − x<sub>i</sub>‖² ρ(y) dy is uniquely minimized at the centroid of V<sub>i</sub>; for fixed sites x<sub>i</sub>, assigning every point to its nearest site minimizes the integrand pointwise (our own). Thus alternating Voronoi assignment and centroid updates descends monotonically, though nonconvexity can trap Lloyd's method in local minima.

**Wikipedia:** [Centroidal Voronoi tessellation](https://en.wikipedia.org/wiki/Centroidal_Voronoi_tessellation), [Lloyd's algorithm](https://en.wikipedia.org/wiki/Lloyd%27s_algorithm). It says: “In geometry, a centroidal Voronoi tessellation (CVT) is a special type of Voronoi tessellation in which the generating point of each Voronoi cell is also its centroid (center of mass). It can be viewed as an optimal partition corresponding to an optimal distribution of generators.”

**Sources:**

- Du, Faber &amp; Gunzburger, Centroidal Voronoi Tessellations: Applications and Algorithms, SIAM Review (1999)

### The fundamental matrix (I − Q)⁻¹ counts expected tenure across organizational grades

**Remember:** Putting transient staff grades in block Q makes N = ∑ Q<sup>k</sup> = (I − Q)⁻¹ give exact expected tenure per grade.

*True by definition.* Rank \#8815. MSC 90B70 (Theory of organizations, manpower planning in operations research), 60J10. arXiv math.PR, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a discrete-time absorbing Markov chain (such as Bartholomew's graded manpower model of promotions and attrition), ordering transient grades before absorbing exit states puts the transition matrix in block form P = \[\[Q, R\], \[0, I\]\] and defines the fundamental matrix N = (I − Q)⁻¹.

**Problem.** The (i, j) entry of N = (I − Q)⁻¹ equals the exact expected number of periods a worker starting in grade i spends in grade j before leaving, and NR gives exact exit-category probabilities.

**How the definition helps.** Since every transient state can reach absorption, Q<sup>k</sup> → 0 and the Neumann series ∑<sub>k=0</sub><sup>∞</sup> Q<sup>k</sup> converges to (I − Q)⁻¹ (our own). Summing the k-step indicator expectations (Q<sup>k</sup>)<sub>ij</sub> over all k ≥ 0 makes expected grade tenures and total expected career length N·1 direct linear-algebra evaluations.

**Wikipedia:** [Absorbing Markov chain](https://en.wikipedia.org/wiki/Absorbing_Markov_chain). It says: “A basic property about an absorbing Markov chain is the expected number of visits to a transient state j starting from a transient state i (before being absorbed). This can be established to be given by the (i, j) entry of so-called fundamental matrix N, obtained by summing Q<sup>k</sup> for all k (from 0 to ∞). It can be proven that N := ∑<sub>k=0</sub><sup>∞</sup> Q<sup>k</sup> = (I<sub>t</sub> − Q)⁻¹.”

**Sources:**

- Kemeny &amp; Snell, Finite Markov Chains (1960)
- Bartholomew, Stochastic Models for Social Processes (1982)

### Zero-inventory ordering reduces dynamic lot sizing to a shortest path

**Remember:** Concave costs force optimal lot sizing to obey I<sub>t</sub> x<sub>t</sub> = 0, reducing the horizon to a shortest path.

*Makes the theorem clean to state or prove.* Rank \#9253. MSC 90B05 (Inventory, storage, reservoirs), 90C39. arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Wagner–Whitin dynamic lot-size model with time-varying demands d<sub>t</sub>, setup costs s<sub>t</sub>, and holding costs i<sub>t</sub>, a zero-inventory policy orders x<sub>t</sub> &gt; 0 only when entering inventory I<sub>t</sub> equals zero (I<sub>t</sub> x<sub>t</sub> = 0 for every period t).

**Problem.** There exists an optimal production schedule satisfying I<sub>t</sub> x<sub>t</sub> = 0 for all t, so every order covers an exact contiguous block of future demands d<sub>t</sub> + ⋯ + d<sub>k</sub> and the optimal plan is a shortest path on N + 1 periods.

**How the definition helps.** Because fixed setup plus linear holding costs are concave, extreme points of the single-source flow polytope contain no cycles and therefore never both carry incoming stock and place a new order (our own). Once orders only regenerate at I<sub>t</sub> = 0, each order interval is independent and dynamic programming solves the horizon in polynomial time.

**Wikipedia:** [Dynamic lot-size model](https://en.wikipedia.org/wiki/Dynamic_lot-size_model). It says: “Wagner and Whitin proved the following four theorems: There exists an optimal program such that I x<sub>t</sub> = 0; ∀t. There exists an optimal program such that ∀t: either x<sub>t</sub> = 0 or x<sub>t</sub> = ∑<sub>j=t</sub><sup>k</sup> d<sub>j</sub> for some k (t ≤ k ≤ N).”

**Sources:**

- Wagner &amp; Whitin, Dynamic Version of the Economic Lot Size Model, Management Science (1958)

### Hindsight minus prior optimum bounds the value of any decision experiment

**Remember:** EVPI = E\[max<sub>a</sub> u(a,S)\] − max<sub>a</sub> E\[u(a,S)\] is nonnegative and upper-bounds any partial signal by Jensen's inequality.

*True by definition.* Rank \#9331. MSC 90B50 (Management decision making, including multiple objectives), 90C15. arXiv math.OC, stat.ME. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a decision under random state S with payoff u(a, S), the expected value of perfect information (EVPI) is the difference between the wait-and-see expected optimum E\[max<sub>a</sub> u(a, S)\] and the here-and-now optimum max<sub>a</sub> E\[u(a, S)\].

**Problem.** EVPI is always nonnegative and gives a universal upper bound on the expected value of any noisy sample, forecast, or experiment about S.

**How the definition helps.** Because the maximum of linear expectations is convex, swapping E and max always satisfies max<sub>a</sub> E\[u(a, S)\] ≤ E\[max<sub>a</sub> E\[u(a, S) \| Y\]\] ≤ E\[max<sub>a</sub> u(a, S)\] for any signal Y by the tower property and Jensen's inequality (our own). Computing EVPI thus screens out overpriced information gathering before modeling any experiment.

**Wikipedia:** [Expected value of perfect information](https://en.wikipedia.org/wiki/Expected_value_of_perfect_information). It says: “In decision theory, the expected value of perfect information (EVPI) is the price that one would be willing to pay in order to gain access to perfect information.”

**Sources:**

- Raiffa &amp; Schlaifer, Applied Statistical Decision Theory (1961)

### Consecutive clique ordering makes interval shift-covering matrices totally unimodular

**Remember:** Contiguous 1s per shift column make staffing matrices totally unimodular, so linear programming solves rostering.

*Makes the theorem clean to state or prove.* Rank \#9405. MSC 90B70 (Theory of organizations, manpower planning in operations research), 90C10, 05C75. arXiv math.CO, math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An interval graph arises from intersecting time intervals (such as contiguous work shifts), equivalently characterized by a linear ordering of its maximal cliques in which the cliques containing each vertex appear consecutively (the consecutive-ones property).

**Problem.** Every 0–1 matrix with the consecutive-ones property in its rows or columns is totally unimodular, so minimum-cost integer shift staffing and interval coloring solve exactly via linear programming.

**How the definition helps.** Subtracting each consecutive row from the next transforms every column of contiguous 1s into a single +1 and at most one −1—the node–arc incidence matrix of a directed path, which is totally unimodular (our own). Non-contiguous split shifts or circular wrap-around schedules break this property and restore NP-hardness.

**Wikipedia:** [Interval graph](https://en.wikipedia.org/wiki/Interval_graph). It says: “A graph is an interval graph if and only if its maximal cliques can be ordered M<sub>1</sub>, M<sub>2</sub>, …, M<sub>k</sub> such that each vertex that belongs to two of these cliques also belongs to all cliques between them in the ordering.”

**Sources:**

- Fulkerson &amp; Gross, Incidence Matrices and Interval Graphs, Pacific J. Math. (1965)
- Veinott &amp; Wagner, Optimal Capacity Scheduling, Oper. Res. (1962)

### Pairing odd-degree vertices turns edge-covering routes into Eulerian tours

**Remember:** Adding shortest paths for a min matching of odd vertices makes all degrees even, solving Chinese postman.

*True by definition.* Rank \#10089. MSC 90B06 (Transportation, logistics and supply chain management), 90C27. arXiv math.CO, math.OC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In an undirected weighted connected graph, an Eulerian circuit visits every edge once and exists if and only if every vertex has even degree. A T-join for the set T of odd-degree vertices is a multiset of edges whose addition makes every vertex degree even.

**Problem.** A shortest closed walk visiting every edge of a connected graph at least once is found in polynomial time by adding a minimum-weight matching of shortest paths between odd-degree vertices and tracing an Eulerian circuit.

**How the definition helps.** Every edge-covering closed walk must traverse each odd-degree vertex an even number of times, so its duplicated edges form a pairing of odd vertices (our own). Conversely, adding a minimum-weight pairing restores all even degrees, making an Eulerian circuit immediate; the remaining work is Edmonds's non-bipartite matching algorithm.

**Wikipedia:** [Chinese postman problem](https://en.wikipedia.org/wiki/Chinese_postman_problem). It says: “When the graph has an Eulerian circuit (a closed walk that covers every edge once), that circuit is an optimal solution. Otherwise, the optimization problem is to find the smallest number of graph edges to duplicate (or the subset of edges with the minimum possible total weight) so that the resulting multigraph does have an Eulerian circuit.”

**Sources:**

- Edmonds &amp; Johnson, Matching, Euler Tours and the Chinese Postman, Math. Programming (1973)

### Series–parallel block structure turns system reliability into path and cut bounds

**Remember:** Encoding components as switches equates system survival to s–t paths, giving series–parallel and cut bounds.

*True by definition.* Rank \#10159. MSC 90B25 (Reliability, availability, maintenance, inspection in operations research). arXiv math.PR, stat.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A reliability block diagram models a multi-component system as a network of switches (one per component, closed when working and open when failed) such that the system operates if and only if at least one path connects input to output.

**Problem.** Under independent component reliabilities p<sub>i</sub>, series blocks multiply reliabilities (∏ p<sub>i</sub>), parallel blocks multiply unreliabilities (1 − ∏(1 − p<sub>i</sub>)), and general coherent systems are bounded exactly between minimal path and minimal cut products.

**How the definition helps.** Encoding failure logic as connectivity makes De Morgan's duality swap minimal working paths with minimal failing cut sets immediately (our own). For non-series–parallel graphs, exact evaluation shifts to inclusion–exclusion or factoring, which is \#P-hard in general.

**Wikipedia:** [Reliability block diagram](https://en.wikipedia.org/wiki/Reliability_block_diagram). It says: “An RBD may be drawn using switches in place of blocks, where a closed switch represents a working component and an open switch represents a failed component. If a path may be found through the network of switches from beginning to end, the system still works.”

**Sources:**

- Barlow &amp; Proschan, Statistical Theory of Reliability and Life Testing (1975)

### Hindsight opportunity loss frames uncertain decisions as convex minimax regret

**Remember:** Shifting payoffs by hindsight optima defines regret r(a,s) = max<sub>b</sub> u(b,s) − u(a,s), turning choice into minimax.

*True by definition.* Rank \#10242. MSC 90B50 (Management decision making, including multiple objectives), 90C47. arXiv math.OC, econ.TH. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given actions a and uncertain states s with payoff u(a, s), the regret (opportunity loss) of action a in state s is r(a, s) = sup<sub>b</sub> u(b, s) − u(a, s) ≥ 0, measuring shortfall from the hindsight-optimal action.

**Problem.** Minimax regret selects the action minimizing worst-case opportunity loss max<sub>s</sub> r(a, s), staying invariant under state-dependent additive shifts and reducing to a linear program for finite scenarios.

**How the definition helps.** Subtracting each scenario's best achievable value cancels common uncontrollable windfalls or disasters that distort raw maximin criteria (our own). Because max<sub>s</sub> r(a, s) is a pointwise maximum of convex functions when u(·, s) is concave, minimax regret inherits convex duality and epigraph linearization.

**Wikipedia:** [Regret (decision theory)](https://en.wikipedia.org/wiki/Regret_%28decision_theory%29). It says: “This regret can be quantified as the difference in value between the actual decision made and what would have been the optimal decision in hindsight.”

**Sources:**

- Savage, The Theory of Statistical Decision, J. Amer. Statist. Assoc. (1951)

### Comparing low fare to sell-out risk solves two-class seat protection in one quantile

**Remember:** Accepting low fare R<sub>2</sub> while R<sub>2</sub> ≥ R<sub>1</sub> P(D<sub>1</sub> &gt; x) gives optimal seat protection y\*<sub>1</sub> = F<sub>1</sub>⁻¹(1 − R<sub>2</sub>/R<sub>1</sub>).

*True by definition.* Rank \#10312. MSC 90B90 (Case-oriented studies in operations research), 90B05. arXiv math.OC, econ.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Littlewood's two-class revenue-management model with fares R<sub>1</sub> &gt; R<sub>2</sub>, low-fare demand arrives before random high-fare demand D<sub>1</sub>, and a protection level y<sub>1</sub> reserves y<sub>1</sub> seats exclusively for class 1.

**Problem.** Expected revenue is maximized by accepting low-fare bookings precisely while remaining capacity x satisfies R<sub>2</sub> ≥ R<sub>1</sub> P(D<sub>1</sub> &gt; x), giving the optimal protection quantile y\*<sub>1</sub> = F<sub>1</sub>⁻¹(1 − R<sub>2</sub>/R<sub>1</sub>).

**How the definition helps.** The marginal expected gain of reserving one extra seat for high-fare demand is R<sub>1</sub> P(D<sub>1</sub> &gt; x), which is nonincreasing in x (our own). Equating this marginal benefit to the certain low-fare revenue R<sub>2</sub> immediately yields the unique concave optimum; multi-class extensions use EMSR heuristics or dynamic programming.

**Wikipedia:** [Littlewood's rule](https://en.wikipedia.org/wiki/Littlewood%27s_rule). It says: “Littlewood suggests closing down class 2 when the certain revenue from selling another low fare seat is exceeded by the expected revenue of selling the same seat at the higher fare. In formula form this means: accept demand for class 2 as long as: R<sub>2</sub> ≥ R<sub>1</sub> · Prob(D<sub>1</sub> &gt; x).”

**Sources:**

- Littlewood, Forecasting and Control of Passenger Bookings, AGIFORS Proc. (1972)
- Talluri &amp; van Ryzin, The Theory and Practice of Revenue Management (2004)

### Geometric doubling turnarounds give the optimal 9-competitive line search

**Remember:** Alternating turnaround distances x<sub>k</sub> = 2<sup>k</sup> bounds worst-case line-search travel by a geometric sum ≤ 9d.

*True by definition.* Rank \#10695. MSC 90B40 (Search theory), 68W27. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In the linear search (cow-path) problem, a unit-speed searcher starts at the origin to locate an immobile target at unknown distance d ≥ 1 on the real line by alternating turnaround distances x<sub>1</sub>, x<sub>2</sub>, … in opposite directions.

**Problem.** The doubling trajectory x<sub>k</sub> = 2<sup>k</sup> achieves a worst-case competitive ratio of 9 relative to the shortest distance d, and no deterministic online search trajectory achieves a smaller worst-case ratio.

**How the definition helps.** If the target is missed just past x<sub>k−2</sub> and found on step k, total distance is d + 2∑<sub>i=0</sub><sup>k−1</sup> 2<sup>i</sup> &lt; d + 2·2<sup>k</sup> ≤ 9d since d &gt; 2<sup>k−2</sup> (our own). Minimizing the worst-case ratio over all sequences via Gal's functional inequality proves 9 is tight for deterministic search.

**Wikipedia:** [Linear search problem](https://en.wikipedia.org/wiki/Linear_search_problem). It says: “Their minimax trajectory is to double the distance on each step and the optimal strategy is a mixture of trajectories that increase the distance by some fixed constant. The best online competitive ratio for the search on the line is 9.”

**Sources:**

- Beck &amp; Newman, Yet More on the Linear Search Problem, Israel J. Math. (1970)
- Baeza-Yates, Culberson &amp; Rawlins, Info. and Comput. (1993)

### Joint price–advertising optimality equates ad-to-sales ratio to elasticity ratio

**Remember:** Writing demand slopes as dimensionless elasticities turns joint price–ad optimality into p<sub>A</sub> A/(pq) = e<sub>A</sub>/e<sub>p</sub>.

*True by definition.* Rank \#10756. MSC 90B60 (Marketing, advertising), 91B24. arXiv econ.TH, math.OC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a firm choosing price p and advertising level A (at unit cost p<sub>A</sub>) facing demand q(p, A) with price elasticity e<sub>p</sub> = −(p/q)∂q/∂p and advertising elasticity e<sub>A</sub> = (A/q)∂q/∂A, profit is π = (p − c)q(p, A) − p<sub>A</sub> A.

**Problem.** At an interior profit maximum, the Dorfman–Steiner theorem gives the optimal advertising-to-sales ratio p<sub>A</sub> A / (pq) = ((p − c)/p) e<sub>A</sub> = e<sub>A</sub> / e<sub>p</sub>.

**How the definition helps.** Rewriting the two first-order conditions (p − c)∂q/∂A = p<sub>A</sub> and q + (p − c)∂q/∂p = 0 in dimensionless elasticity form immediately yields (p − c)/p = 1/e<sub>p</sub> and p<sub>A</sub> A/(pq) = ((p − c)/p) e<sub>A</sub> (our own). Dividing cancels marginal cost c and scale units completely.

**Wikipedia:** [Dorfman–Steiner theorem](https://en.wikipedia.org/wiki/Dorfman%E2%80%93Steiner_theorem). It says: “The optimal level of advertising for a firm is found where the ratio of advertising to sales equals the price-cost margin times the advertising elasticity of demand.”

**Sources:**

- Dorfman &amp; Steiner, Optimal Advertising and Optimal Quality, Amer. Econ. Rev. (1954)

### Generalized quantiles make the newsvendor optimum exact at demand jumps

**Remember:** Taking the least x with F(x) ≥ p puts zero between left and right expected-cost slopes even for discrete demand.

*Rules out counterexamples.* Rank \#11203. MSC 90B05 (Inventory, storage, reservoirs). arXiv math.OC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For nonnegative demand D with distribution function F(x) = P(D ≤ x), the generalized quantile at level p in (0, 1) is the smallest x with F(x) ≥ p. It exists even where F jumps over p, so that no x has F(x) = p.

**Problem.** Choose a nonnegative stock level before demand with finite mean is known, paying a fixed positive cost per unit short and another per unit left over. The generalized quantile at p equal to the shortage cost divided by the sum of the two costs minimizes expected cost.

**How the definition helps.** Expected cost is convex, with left slope proportional to F just below x minus p, and right slope proportional to F(x) − p (our own). The generalized quantile is exactly where F reaches p, so zero lies between the two slopes (our own). If demand is 0 or 2 with equal probability, no x has F(x) = 1/4, yet the quantile 0 is optimal (our own).

**Wikipedia:** [Newsvendor model](https://en.wikipedia.org/wiki/Newsvendor_model). It says: “denotes the generalized inverse cumulative distribution function of D.”

**Sources:**

- [E. L. Porteus (2008), The Newsvendor Problem](https://doi.org/10.1007/978-0-387-73699-0_7)

### Reflected random walks give queue waiting times directly

**Remember:** Subtracting the running minimum from the walk of service minus interarrival times automatically clips idle waits to 0.

*True by definition. Confidence: medium.* Rank \#11255. MSC 90B22 (Queues and service in operations research). arXiv math.PR. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a single-server queue that starts empty and serves in arrival order. Its walk adds each customer's service time and subtracts the time to the next arrival. The reflected walk is the walk minus its lowest value so far, including the starting zero.

**Problem.** Just before each arrival, the reflected walk equals that customer's waiting time. The next wait equals the current wait plus the walk's next step, or zero if that sum is negative.

**How the definition helps.** Subtracting the running minimum gives exactly the waiting-time update: add the next step, or reset to zero when the walk reaches a new low (our own). A new low means the server has cleared all waiting work. Starting at zero, induction gives the waiting time at each arrival (our own).

**Paper or page:** [On fluctuation-theoretic decompositions via Lindley-type recursions](https://arxiv.org/abs/2212.01811v1). It says: “where Wₙ ∼ Sₙ − minₖ∈{0,…,n} Sₖ”

**Sources:**

- [Onno Boxma, Offer Kella, Michel Mandjes, On fluctuation-theoretic decompositions via Lindley-type recursions](https://arxiv.org/abs/2212.01811v1)

### Innovation-plus-imitation hazard turns product adoption into a closed Riccati ODE

**Remember:** Linear hazard f(t)/(1−F(t)) = p + qF(t) gives a separable Riccati ODE with closed S-curve and peak ln(q/p)/(p+q).

*True by definition.* Rank \#11296. MSC 90B60 (Marketing, advertising), 34A05. arXiv econ.GN, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Bass diffusion model, the conditional probability rate (hazard) that a remaining non-adopter buys at time t is linear in cumulative adoption fraction F(t): f(t)/(1 − F(t)) = p + q F(t), with innovation rate p &gt; 0 and imitation rate q ≥ 0.

**Problem.** Cumulative adoption has the exact closed form F(t) = (1 − e<sup>−(p+q)t</sup>) / (1 + (q/p) e<sup>−(p+q)t</sup>), and when q &gt; p sales peak uniquely at t\* = ln(q/p) / (p + q).

**How the definition helps.** Writing the hazard linearly makes F' = (p + qF)(1 − F) a separable constant-coefficient Riccati equation solvable by partial fractions in one step (our own). Setting F'' = (q − p − 2qF)F' = 0 immediately pins peak adoption to F(t\*) = (q − p)/(2q), yielding t\* explicitly.

**Wikipedia:** [Bass diffusion model](https://en.wikipedia.org/wiki/Bass_diffusion_model). It says: “The basic premise of the model is that adopters can be classified as innovators or as imitators, and the speed and timing of adoption depends on their degree of innovation and the degree of imitation among adopters. Mathematically, the basic Bass diffusion is a Riccati equation with constant coefficients equivalent to Verhulst—Pearl logistic growth.”

**Sources:**

- Bass, A New Product Growth for Model Consumer Durables, Management Science (1969)

### Hazard rate turns survival into an exponential and adds across series parts

**Remember:** Hazard rate h(t) = f(t)/S(t) = −(log S)' recovers S(t) = exp(−∫h) directly and sums component rates in series.

*True by definition.* Rank \#11561. MSC 90B25 (Reliability, availability, maintenance, inspection in operations research). arXiv math.PR, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a lifetime T with density f(t) and survival function S(t) = P(T &gt; t) &gt; 0, the hazard rate (failure rate) is h(t) = f(t)/S(t) = −d/dt log S(t), the instantaneous conditional failure rate among survivors.

**Problem.** Survival is recovered uniquely by S(t) = exp(−∫<sub>0</sub><sup>t</sup> h(u) du); constant hazard rate characterizes the memoryless exponential lifetime, and independent components in series have hazard rate equal to the sum of component hazard rates.

**How the definition helps.** Integrating h(t) = −(log S(t))' immediately yields S(t) = exp(−∫h) (our own). For independent components in series, survival multiplies (∏ S<sub>i</sub>), so taking −d/dt log immediately adds their hazard rates (our own).

**Wikipedia:** [Failure rate](https://en.wikipedia.org/wiki/Failure_rate). It says: “the hazard rate is simply the instantaneous failure rate, scaled by the fraction of surviving systems at time t”

**Sources:**

- R. E. Barlow and F. Proschan, Mathematical Theory of Reliability (1965)

### Gomory–Hu trees compress all pairwise minimum cuts into n − 1 edges

**Remember:** One weighted tree of n − 1 edges encodes all n(n − 1)/2 pairwise minimum cuts as lightest edges on tree paths.

*Makes the theorem clean to state or prove.* Rank \#11893. MSC 90B10 (Deterministic network models in operations research), 90C35. arXiv cs.DS, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Gomory–Hu tree of an undirected capacitated graph G is a weighted tree T on the same vertices such that, for every pair s, t, the minimum edge weight on the s-t path in T equals the minimum s-t cut capacity in G, and deleting that edge splits the vertices into a minimum s-t cut.

**Problem.** Every undirected capacitated graph on n vertices has a Gomory–Hu tree, constructible with only n − 1 maximum flow computations instead of n(n − 1)/2.

**How the definition helps.** Because minimum cuts in undirected graphs can be chosen uncrossed (by submodularity of cuts), recursively contracting one side of a minimum cut preserves all cuts on the other side, building the tree in n − 1 steps (our own). Once built, every pairwise cut is read off a tree path.

**Wikipedia:** [Gomory–Hu tree](https://en.wikipedia.org/wiki/Gomory%E2%80%93Hu_tree). It says: “the Gomory–Hu tree of an undirected graph with capacities is a weighted tree that represents the minimum s-t cuts for all s-t pairs in the graph. The Gomory–Hu tree can be constructed in \|V\| − 1 maximum flow computations.”

**Sources:**

- R. E. Gomory and T. C. Hu, Multi-Terminal Network Flows (1961)

### Preemption makes earliest-deadline-first scheduling always optimal

**Remember:** Costless pauses let an exchange move the soonest deadline first, meeting all deadlines whenever any schedule can.

*Rules out counterexamples.* Rank \#11955. MSC 90B35 (Deterministic scheduling theory in operations research). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Independent jobs, each with a release time and a deadline, run on one processor. Preemption lets a job pause and resume at no cost, and the earliest deadline rule always runs a ready job with the earliest deadline.

**Problem.** If any schedule meets all release times and deadlines, the preemptive earliest deadline rule does too.

**How the definition helps.** With pauses allowed, an exchange argument moves ready work with the earliest deadline forward without making the displaced work late (our own). Without pauses the rule fails: take a three-unit job released at 0 and due at 5, and a one-unit job released at 1 and due at 2 (our own). Starting the first job at once misses the second deadline, but idling until 1 meets both.

**Wikipedia:** [Earliest deadline first scheduling](https://en.wikipedia.org/wiki/Earliest_deadline_first_scheduling). It says: “EDF is an optimal scheduling algorithm on preemptive uniprocessors”

**Sources:**

- [W. A. Horn (1974), Some Simple Scheduling Algorithms](https://doi.org/10.1002/nav.3800210113)

### The Monge 2×2 inequality makes greedy transport and row minima monotone

**Remember:** A\[i,j\] + A\[k,l\] ≤ A\[i,l\] + A\[k,j\] for i &lt; k, j &lt; l makes row minima monotone and greedy northwest transport optimal.

*True by definition.* Rank \#12602. MSC 90B06 (Transportation, logistics and supply chain management), 90C27. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An m × n cost matrix A is a Monge array if A\[i, j\] + A\[k, l\] ≤ A\[i, l\] + A\[k, j\] whenever i &lt; k and j &lt; l (equivalently, on every adjacent 2 × 2 submatrix).

**Problem.** In any Monge array, leftmost row minima appear in nondecreasing column order (enabling linear-time SMAWK search), and the greedy northwest-corner rule solves the Hitchcock transportation problem optimally.

**How the definition helps.** If row k beat row i at an earlier column j &lt; l, adding the Monge inequality shows row i would also prefer j over l, contradicting leftmost optimality (our own). Similarly, swapping any non-northwest transport pair along a 2 × 2 square can only lower cost (our own).

**Wikipedia:** [Monge array](https://en.wikipedia.org/wiki/Monge_array). It says: “Every Monge array is totally monotone, meaning that its row minima occur in a nondecreasing sequence of columns, and that the same property is true for every subarray.”

**Sources:**

- R. E. Burkard, B. Klinz, and R. Rudolf, Perspectives of Monge Properties in Optimization (1996)
- A. J. Hoffman, On Simple Linear Programming Problems (1963)

### The geometric median makes continuous facility location strictly convex

**Remember:** The distance sum ∑‖x − a<sub>i</sub>‖ is strictly convex for non-collinear sites, guaranteeing a unique optimal location.

*Rules out counterexamples.* Rank \#12915. MSC 90B85 (Continuous location), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The geometric median (Fermat–Weber point) of points a<sub>1</sub>, ..., a<sub>m</sub> in ℝ<sup>n</sup> is a point x minimizing the total Euclidean distance ∑<sub>i=1</sub><sup>m</sup> ‖x − a<sub>i</sub>‖.

**Problem.** Whenever the points a<sub>1</sub>, ..., a<sub>m</sub> are not all collinear, the geometric median exists and is unique.

**How the definition helps.** Each distance ‖x − a<sub>i</sub>‖ is convex and strictly convex off the ray through a<sub>i</sub>, so with non-collinear points no segment lies on all lines simultaneously, making the sum strictly convex and coercive (our own). Finding it numerically still requires iterative schemes such as Weiszfeld's algorithm.

**Wikipedia:** [Geometric median](https://en.wikipedia.org/wiki/Geometric_median). It says: “The geometric median is unique whenever the points are not collinear.”

**Sources:**

- A. Weber, Über den Standort der Industrien (1909)

### Basic feasible solutions are vertices, reducing LP to finite search

**Remember:** A feasible point with independent active columns is a vertex, reducing bounded linear programs to finite corner search.

*Makes the theorem clean to state or prove.* Rank \#231. MSC 90C05 (Linear programming), 90C49. arXiv math.OC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A linear program in standard form minimizes cᵀx subject to Ax = b and x ≥ 0. A feasible point is basic if the columns of A at its positive entries are linearly independent.

**Problem.** If a linear program in standard form has an optimal solution, then it has an optimal basic feasible solution. Each basic feasible solution is a vertex of the feasible polyhedron.

**How the definition helps.** Independent columns at the positive entries fix those entries uniquely, so a basic point is a vertex, not the average of two other feasible points (our own). At an optimum with dependent columns, a dependence gives feasible moves both ways with zero change in cost (our own). Move until a positive entry vanishes, and repeat until the columns are independent (our own).

**Wikipedia:** [Basic feasible solution](https://en.wikipedia.org/wiki/Basic_feasible_solution), [Linear programming](https://en.wikipedia.org/wiki/Linear_programming). It says: “Geometrically, each BFS corresponds to a vertex of the polyhedron of feasible solutions. If there exists an optimal solution, then there exists an optimal BFS.”

**Sources:** none listed.

### Total unimodularity makes every LP vertex integral

**Remember:** Every square submatrix having determinant 0 or ±1 lets Cramer's rule force every vertex of Ax ≤ b to be integral.

*True by definition.* Rank \#317. MSC 90C10 (Integer programming), 90C57, 05B20. arXiv math.OC, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A matrix is totally unimodular if every square submatrix has determinant 0, 1 or −1.

**Problem.** If A is totally unimodular and b is an integer vector, every vertex of {x : Ax ≤ b} has integer entries. So the linear program 'maximize cᵀx subject to Ax ≤ b' has an integer optimum whenever it has an optimum, for every c.

**How the definition helps.** At a vertex, independent tight rows form a square system with determinant ±1 and integer right side, so Cramer’s rule gives integer coordinates (our own). For the optimum, add the integer bounds ⌊xᵢ⌋ ≤ xᵢ ≤ ⌈xᵢ⌉ around an attained optimum x; they keep total unimodularity by expansion along unit rows (our own). The bounded polyhedron has an optimal vertex, which is integral by the same argument (our own).

**Wikipedia:** [Unimodular matrix](https://en.wikipedia.org/wiki/Unimodular_matrix). It says: “Hence if A is totally unimodular and b is integral, every extreme point of the feasible region (e.g. {x \| Ax ≥ b}) is integral and thus the feasible region is an integral polyhedron.”

**Sources:**

- [A. J. Hoffman and J. B. Kruskal, Integral boundary points of convex polyhedra, in Linear Inequalities and Related Systems, Annals of Mathematics Studies 38 (1956), 223–246](https://doi.org/10.1515/9781400881987-014)

### Lagrange multipliers turn equality constraints into stationarity

**Remember:** Subtracting weighted constraints G(x) = 0 from f gives a Lagrangian whose zero gradient encodes constrained tangency.

*Makes the theorem clean to state or prove.* Rank \#347. MSC 90C46 (Optimality conditions and duality in mathematical programming). arXiv math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For smooth equality constraints G(x) = 0, the Lagrangian is the objective minus a weighted sum of the constraint functions. The weights are called Lagrange multipliers.

**Problem.** Let the objective and constraints be smooth on an open subset of finite-dimensional space. At a constrained local extremum with independent constraint gradients, some multiplier makes every first derivative of the Lagrangian zero.

**How the definition helps.** The Lagrangian has zero first derivatives in x exactly when the objective gradient is a combination of the constraint gradients, with the multipliers as weights. At a constrained extremum the objective's derivative vanishes on the tangent space of the constraint set (our own). With independent constraint gradients, the implicit function theorem makes this tangent space the kernel of the constraint derivative, which gives such a combination. Minimizing x subject to x² = 0 has a zero constraint gradient at 0 and no multiplier (our own).

**nLab:** [Lagrange multiplier](https://ncatlab.org/nlab/show/Lagrange+multiplier). It says: “Then there is a function(al) l in Y\* such that x is a critical point of the function F − l∘G.”

**Sources:** none listed.

### Bellman's principle of optimality splits multi-stage decisions into recursion

**Remember:** Defining value V(s) as optimal remaining payoff turns multi-stage optimization into the one-step Bellman recursion.

*True by definition.* Rank \#363. MSC 90C39 (Dynamic programming), 49L20. arXiv math.OC, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a sequential decision process with Markov state s and additive stage payoffs r(s, a), the optimal value function V(s) is the supremum of total future payoff starting from s, obeying Bellman's principle that every tail of an optimal policy is itself optimal.

**Problem.** Any multi-stage optimization problem with optimal substructure satisfies the Bellman equation V(s) = max<sub>a</sub> \[r(s, a) + V(T(s, a))\], replacing exponential search over full action sequences with backward recursion over states.

**How the definition helps.** Splitting total payoff into immediate reward plus optimal continuation decouples the first decision from all future choices once the next state summarizes the past (our own). The practical obstacle shifts to state-space size—Bellman's curse of dimensionality.

**Wikipedia:** [Bellman equation](https://en.wikipedia.org/wiki/Bellman_equation). It says: “A Bellman equation, named after Richard E. Bellman, is a technique in dynamic programming which breaks an optimization problem into a sequence of simpler subproblems, as Bellman's "principle of optimality" prescribes. The "value" of a decision problem at a certain point in time is written in terms of the payoff from some initial choices and the "value" of the remaining decision problem that results from those initial choices.”

**Sources:**

- Bellman, Dynamic Programming (1957)

### Karush–Kuhn–Tucker conditions certify global convex minima

**Remember:** Feasible x and λ ≥ 0 with zero Lagrangian gradient and λ<sub>i</sub> g<sub>i</sub>(x) = 0 certify a global minimum of any convex program.

*Makes the theorem clean to state or prove.* Rank \#481. MSC 90C25 (Convex programming), 90C46. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** To minimize f subject to gᵢ(x) ≤ 0 and hⱼ(x) = 0, form the Lagrangian f + ∑λᵢgᵢ + ∑μⱼhⱼ with weights λᵢ and μⱼ. The Karush–Kuhn–Tucker conditions ask for a feasible x and weights at which the Lagrangian has zero gradient in x. Each λᵢ must be nonnegative, and zero when gᵢ(x) &lt; 0.

**Problem.** Assume a convex minimization on Euclidean space has differentiable objective and inequality functions, and affine equalities. Any point and weights satisfying the Karush–Kuhn–Tucker conditions then give a global minimizer.

**How the definition helps.** With convex f and gᵢ and affine hⱼ, nonnegative weights λᵢ keep the Lagrangian convex, so zero gradient makes x its global minimizer (our own). At x every term λᵢgᵢ and μⱼhⱼ is zero, so the Lagrangian equals f(x) (our own). At a feasible z these terms are at most zero, so f(x) is at most the Lagrangian at z, which is at most f(z) (our own).

**Wikipedia:** [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “the necessary conditions are also sufficient for optimality.”

**Sources:** none listed.

### Discounting turns the Bellman operator into a Banach contraction

**Remember:** Discounting by γ ∈ \[0, 1) makes the Bellman backup a γ-contraction in max-norm, giving unique value iteration.

*True by definition.* Rank \#500. MSC 90C40 (Markov and semi-Markov decision processes), 90C39, 93E20. arXiv math.OC, cs.LG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a Markov decision process with discount factor 0 ≤ γ &lt; 1, the Bellman optimality operator maps a value vector V to (TV)(s) = max<sub>a</sub> (r(s, a) + γ ∑<sub>s'</sub> P(s'\|s, a) V(s')).

**Problem.** For bounded rewards and γ &lt; 1, the Bellman equation V = TV has a unique bounded solution V\*, and value iteration V<sub>k+1</sub> = TV<sub>k</sub> converges geometrically to V\* from any starting vector.

**How the definition helps.** Because taking maxima over a and probability averages over s' are both 1-Lipschitz in the supremum norm, multiplying by γ immediately gives ‖TU − TV‖<sub>∞</sub> ≤ γ‖U − V‖<sub>∞</sub> (our own). Banach's fixed-point theorem then delivers existence, uniqueness, and γ<sup>k</sup> convergence in one line.

**Wikipedia:** [Markov decision process](https://en.wikipedia.org/wiki/Markov_decision_process). It says: “Value iteration is guaranteed to converge for γ &lt; 1 by the Banach fixed-point theorem.”

**Sources:**

- M. L. Puterman, Markov Decision Processes (1994)
- R. Bellman, Dynamic Programming (1957)

### Paired slack margins characterize optimal linear programs

**Remember:** Since b·y − c·x = y·(b − Ax) + x·(Aᵀy − c) sums nonnegative products, zero gap holds iff every slack product vanishes.

*True by definition.* Rank \#664. MSC 90C05 (Linear programming), 90C46. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For maximizing c·x with Ax ≤ b, x ≥ 0, the dual minimizes b·y with Aᵀy ≥ c, y ≥ 0. The slacks are the unused margins b − Ax and Aᵀy − c. Each entry of b − Ax corresponds to an entry of y, and each entry of Aᵀy − c to an entry of x.

**Problem.** When both programs have optima, a feasible pair is optimal exactly when every slack times its corresponding variable in the other program is zero.

**How the definition helps.** For feasible x and y, the gap b·y − c·x equals y·(b − Ax) + x·(Aᵀy − c), a sum of nonnegative products (our own). Such a sum is zero exactly when every product is zero (our own). Strong duality says a feasible pair is optimal exactly when the gap is zero.

**Wikipedia:** [Dual linear program](https://en.wikipedia.org/wiki/Dual_linear_program). It says: “each primal variable corresponds to a dual slack variable, and each dual variable corresponds to a primal slack variable.”

**Sources:** none listed.

### The matroid exchange axiom makes greedy optimization exact for all weights

**Remember:** Hereditary independence plus augmentation (\|A\| &gt; \|B\| extends B from A) makes greedy exact for every weight vector.

*Rules out counterexamples.* Rank \#703. MSC 90C27 (Combinatorial optimization), 05B35, 51D10. arXiv math.CO, math.OC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A matroid is a finite ground set with a nonempty family of independent sets closed under taking subsets and satisfying augmentation: if A and B are independent with \|A\| &gt; \|B\|, some x ∈ A \\ B keeps B ∪ {x} independent.

**Problem.** A hereditary set family allows the greedy algorithm to find a maximum-weight independent set for every nonnegative weight function if and only if it is a matroid (Rado–Edmonds theorem).

**How the definition helps.** Augmentation lets any larger optimal set donate a heavy element to a prefix of the greedy set, proving by exchange that greedy never falls behind (our own). Conversely, if augmentation fails for A and B, weighting B by 1 + ε and A \\ B by 1 tricks greedy into picking B over A (our own).

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid). It says: “if a family F of sets, closed under taking subsets, has the property that, no matter how the sets are weighted, the greedy algorithm finds a maximum-weight set in the family, then F must be the family of independent sets of a matroid.”

**Sources:**

- J. Edmonds, Matroids and the Greedy Algorithm (1971)
- R. Rado, Note on Independence Functions (1957)

### Basis prices turn simplex optimality into strong linear duality

**Remember:** Prices Aᵀy = c on an optimal basis make reduced costs c − Aᵀy ≤ 0, directly giving a dual optimum with y·b = c·x.

*True by definition.* Rank \#925. MSC 90C05 (Linear programming), 90C46. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For maximizing c·x under Ax = b and x ≥ 0, with m independent rows, a basis is a set of m independent columns. Its basic solution sets the other variables to zero, and the basis is feasible if this solution is nonnegative. The basis prices y make Aᵀy equal to c on the basic columns, and the reduced costs are c − Aᵀy.

**Problem.** A feasible basis with no positive reduced costs supplies a primal optimum and a dual optimum of equal value. In particular, a feasible linear program with finite optimum has a dual optimum of the same value.

**How the definition helps.** No positive reduced cost means Aᵀy ≥ c, so y is feasible for the dual program of minimizing y·b (our own). Only basic variables are nonzero and prices match c on them, so c·x = y·Ax = y·b, and weak duality makes both optimal. For a feasible program with finite optimum, the finite simplex theorem supplies such a basis.

**Paper or page:** [Zero-Sum Games and Linear Programming Duality](https://arxiv.org/abs/2205.11196v6). It says: “then there exist feasible x and y with cᵀx = yᵀb, which are therefore optimal solutions.”

**Sources:** none listed.

### Strong convexity forces unique minima and quadratic growth

**Remember:** Convexity of f(x) − (m/2)‖x‖² puts a quadratic bowl under every tangent, forcing a unique minimum and linear rates.

*True by definition.* Rank \#972. MSC 90C25 (Convex programming). arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A function f on a convex domain is m-strongly convex (m &gt; 0) if f(x) − (m/2)‖x‖² is convex; for differentiable f, equivalently f(y) ≥ f(x) + ∇f(x)·(y − x) + (m/2)‖y − x‖².

**Problem.** A closed m-strongly convex function has a unique global minimizer x\*, satisfies quadratic growth f(x) − f(x\*) ≥ (m/2)‖x − x\*‖², and enjoys geometric convergence under gradient descent when also smooth.

**How the definition helps.** At a minimizer x\* the tangent term is nonnegative, so the defining inequality immediately gives f(y) − f(x\*) ≥ (m/2)‖y − x\*‖², ruling out a second minimizer and bounding distance to x\* by suboptimality (our own). Combining with smoothness yields the contraction factor per gradient step.

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “A differentiable function f is called strongly convex with parameter m &gt; 0 if the following inequality holds for all points x, y in its domain: (∇f(x) − ∇f(y))ᵀ(x − y) ≥ m‖x − y‖₂²”

**Sources:**

- Y. Nesterov, Introductory Lectures on Convex Optimization (2004)

### Residual edges certify maximum flow and expose a minimum cut

**Remember:** Residual edges encode spare capacity and flow cancellation, so no s–t path means flow equals cut capacity.

*True by definition.* Rank \#1019. MSC 90C35 (Programming involving graphs or networks). arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The residual network of a flow has a forward edge wherever an edge has spare capacity, with the spare amount as its capacity. It has a backward edge wherever an edge carries flow, with that flow as its capacity. Backward edges let a path reroute flow sent earlier, which spare capacity alone would miss.

**Problem.** In a finite directed network, a feasible flow is maximum exactly when its residual network has no positive-capacity path from source to sink.

**How the definition helps.** A residual path from source to sink raises the flow by its smallest capacity (our own). If no such path exists, the vertices reachable from the source form a cut whose leaving edges are full and whose entering edges are empty (our own). The flow then equals that cut's capacity, which bounds every feasible flow (our own).

**Wikipedia:** [Ford–Fulkerson algorithm](https://en.wikipedia.org/wiki/Ford%E2%80%93Fulkerson_algorithm). It says: “If S is the set of nodes reachable by s in the residual network”

**Sources:**

- [Ford and Fulkerson, Maximal Flow Through a Network (1956)](https://doi.org/10.4153/cjm-1956-045-5)

### Submodular diminishing returns guarantee a (1 − 1/e) greedy bound

**Remember:** When marginal gains shrink as sets grow, each greedy step closes 1/k of the gap, leaving at most 1/e after k picks.

*Rules out counterexamples.* Rank \#1659. MSC 90C27 (Combinatorial optimization). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A nondecreasing set function has diminishing returns if adding an item outside B gains at least as much on A as on B whenever A ⊆ B. The greedy rule starts from the empty set and adds an item with the largest gain at each step.

**Problem.** Let a nondecreasing set function have diminishing returns, and let k be between one and the number of items. After k greedy steps, the gain above the empty-set score is at least 1 − 1/e times the best gain of any k items.

**How the definition helps.** By diminishing returns, adding the k optimal items one at a time gains at most k times the best current single gain (our own). So each greedy step closes at least 1/k of the gap to the best gain (our own). After k steps at most (1 − 1/k)ᵏ ≤ 1/e of the gap remains (our own). Without diminishing returns, two items useful only together can lose to a small immediate gain (our own).

**Paper or page:** [Incremental space-filling design based on coverings and spacings: improving upon low discrepancy sequences](https://arxiv.org/abs/2106.05833v1). It says: “Let f be a non-decreasing submodular set function, then, for any given k, 1 ≤ k ≤ C, Algorithm 1 returns a set Xₖ with bounded optimality gap”

**Sources:**

- [Amaya Nogales Gómez, Luc Pronzato, Maria-João Rendas, Incremental space-filling design based on coverings and spacings: improving upon low discrepancy sequences](https://arxiv.org/abs/2106.05833v1)
- [G. L. Nemhauser, L. A. Wolsey and M. L. Fisher (1978), An Analysis of Approximations for Maximizing Submodular Set Functions I](https://doi.org/10.1007/BF01588971)

### Maximum-margin scaling turns linear classification into a kernelizable convex QP

**Remember:** Fixing margin y<sub>i</sub>(w·x<sub>i</sub>+b) ≥ 1 turns max-margin 2/‖w‖ into a convex QP whose dual uses only inner products.

*True by definition.* Rank \#2113. MSC 90C90 (Applications of mathematical programming), 90C20, 68T05. arXiv cs.LG, math.OC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For linearly separable labeled points (x<sub>i</sub>, y<sub>i</sub>) with y<sub>i</sub> ∈ {−1, +1}, the hard-margin support vector machine fixes scale redundancy by requiring functional margin y<sub>i</sub>(w·x<sub>i</sub> + b) ≥ 1 so the geometric margin between classes equals 2/‖w‖.

**Problem.** Maximizing the geometric margin reduces to the strictly convex quadratic program min (1/2)‖w‖² subject to y<sub>i</sub>(w·x<sub>i</sub> + b) ≥ 1, whose Lagrange dual depends on data solely through inner products ⟨x<sub>i</sub>, x<sub>j</sub>⟩ (enabling the kernel trick).

**How the definition helps.** Quotienting out positive rescaling of (w, b) eliminates the nonconvex fractional objective 1/‖w‖ in favor of convex quadratic ‖w‖²/2 with linear constraints (our own). Complementary slackness makes w a sparse combination of boundary support vectors alone, while slack variables extend the QP to nonseparable data.

**Wikipedia:** [Support vector machine](https://en.wikipedia.org/wiki/Support_vector_machine). It says: “Therefore, we choose a hyperplane such that its distance from the data points nearest to it on each side is maximized. If such a hyperplane exists, it is known as the maximum-margin hyperplane. In addition to performing linear classification, SVMs can efficiently perform non-linear classification using the kernel trick, representing the data only through a set of pairwise similarity comparisons between the original data points using a kernel function.”

**Sources:**

- Cortes &amp; Vapnik, Support-Vector Networks, Machine Learning (1995)

### A Lagrangian saddle point certifies optimality without convexity

**Remember:** A saddle point minimizing L in x and maximizing in λ ≥ 0 forces feasibility and zero gap even without convexity.

*True by definition.* Rank \#2573. MSC 90C46 (Optimality conditions and duality in mathematical programming), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For minimizing f(x) under constraints gᵢ(x) ≤ 0, the Lagrangian is L(x, λ) = f(x) + ∑λᵢgᵢ(x) with all weights λᵢ ≥ 0. A saddle point is a pair (x, λ) where x minimizes L for those weights and λ maximizes L for that x.

**Problem.** A saddle point (x, λ) gives a constrained minimizer x and weights λ that maximize the infimum over x of the Lagrangian. These two optimal values agree, even without convexity.

**How the definition helps.** Maximizing over the weights forces x to be feasible, since a violated constraint makes L unbounded in its weight, and gives L(x, λ) = f(x) (our own). Minimizing over x makes L(x, λ) the infimum of the Lagrangian for the weights λ, which is the dual value at λ. So a primal value equals a dual value, and weak duality makes both optimal. Existence of a saddle point is the separate issue.

**Wikipedia:** [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “is a saddle point”

**Sources:** none listed.

### Balanced bipartite couplings turn Monge transport into a linear program

**Remember:** Allowing mass splitting turns optimal transport into a bipartite linear program with integral spanning-tree bases.

*Makes the theorem clean to state or prove.* Rank \#2634. MSC 90C08 (Special problems of linear programming (transportation, multi-index, data envelopment analysis, etc.)), 90C05, 49Q22. arXiv math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In the Hitchcock–Koopmans / Kantorovich transportation problem, a transport plan x<sub>ij</sub> ≥ 0 splits supply a<sub>i</sub> across destinations j with demands b<sub>j</sub> (∑j x{ij} = a<sub>i</sub>, ∑i x{ij} = b<sub>j</sub>) to minimize total linear shipping cost ∑ c<sub>ij</sub> x<sub>ij</sub>.

**Problem.** Every balanced transportation problem is a linear program with a totally unimodular bipartite incidence matrix, so integer supplies and demands always admit an optimal integer basic solution supported on a spanning forest.

**How the definition helps.** Allowing mass splitting replaces nonconvex bijection constraints with linear marginal equations, making existence and strong duality immediate from LP theory (our own). Because any cycle in the support would allow pushing flow around it without changing marginals, extreme points are acyclic forests solvable by triangular back-substitution.

**Wikipedia:** [Transportation theory (mathematics)](https://en.wikipedia.org/wiki/Transportation_theory_%28mathematics%29). It says: “Major advances were made in the field during World War II by the Soviet mathematician and economist Leonid Kantorovich. Consequently, the problem as it is stated is sometimes known as the Monge–Kantorovich transportation problem. The linear programming formulation of the transportation problem is also known as the Hitchcock–Koopmans transportation problem.”

**Sources:**

- Hitchcock, The Distribution of a Product from Several Sources to Numerous Localities, J. Math. Phys. (1941)
- Kantorovich, Dokl. Akad. Nauk SSSR (1942)

### Valid relaxation bounds prune search subtrees while preserving global optimality

**Remember:** Bounding each search branch below by a relaxation lets any branch with LB ≥ incumbent be pruned with zero loss.

*True by definition.* Rank \#2696. MSC 90C57 (Polyhedral combinatorics, branch-and-bound, branch-and-cut), 90C10, 90C11. arXiv math.OC, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Branch-and-bound represents a discrete or nonconvex minimization over S as a rooted tree of subsets S<sub>i</sub> (branching) equipped with a valid lower bound LB(S<sub>i</sub>) ≤ inf<sub>x∈S<sub>i</sub></sub> f(x) (bounding) and the best feasible objective U found so far (incumbent).

**Problem.** Discarding (fathoming) every subproblem S<sub>i</sub> whose relaxation bound satisfies LB(S<sub>i</sub>) ≥ U never eliminates a strictly better global minimizer, guaranteeing finite exact global optimality on finite discrete domains.

**How the definition helps.** By validity of the lower bound, every x ∈ S<sub>i</sub> satisfies f(x) ≥ LB(S<sub>i</sub>) ≥ U, so no point inside S<sub>i</sub> can improve upon the incumbent (our own). Correctness is immediate from the inequality; all computational leverage moves into tightening relaxations (such as LP cuts) and branching rules so the tree stays small.

**Wikipedia:** [Branch and bound](https://en.wikipedia.org/wiki/Branch_and_bound). It says: “Before enumerating the candidate solutions of a branch, the branch is checked against upper and lower estimated bounds on the optimal solution, and is discarded if it cannot produce a better solution than the best one found so far by the algorithm.”

**Sources:**

- Land &amp; Doig, An Automatic Method of Solving Discrete Programming Problems, Econometrica (1960)

### Negative-cost reverse arcs make residual cycles certify cheapest flows

**Remember:** Giving reverse residual arcs cost −c makes a flow cheapest iff its residual graph contains no negative-cost cycle.

*Makes the theorem clean to state or prove.* Rank \#4206. MSC 90C35 (Programming involving graphs or networks). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The residual graph of a flow has up to two edges for each edge with capacity u, flow f and unit cost c. If f &lt; u, it has a forward edge of capacity u − f and cost c. If f &gt; 0, it has a reverse edge of capacity f and cost −c, which refunds cost by cancelling flow.

**Problem.** A feasible flow with prescribed net supply at each vertex is cheapest exactly when its residual graph has no negative-cost directed cycle.

**How the definition helps.** Sending a little flow around a negative-cost residual cycle keeps supplies and lowers cost. Conversely, the difference from a cheaper flow splits into positive-weight residual cycles, whose weighted costs sum to a negative number (our own). So at least one of those cycles has negative cost.

**Wikipedia:** [Minimum-cost flow problem](https://en.wikipedia.org/wiki/Minimum-cost_flow_problem). It says: “The reverse arc (which has negative flow value) has a negative cost −a(e).”

**Paper or page:** [An Optimal Algorithm for the Stacker Crane Problem on Fixed Topologies](https://arxiv.org/abs/2410.06764v2). It says: “Every non-negative circulation on a graph with cycle rank r can be decomposed into at most r non-negative cycle flows.”

**Sources:**

- [A. V. Goldberg and R. E. Tarjan (1989), Finding Minimum-Cost Circulations by Canceling Negative Cycles](https://doi.org/10.1145/76359.76368)
- [Yike Chen, Ke Shi, Chao Xu, An Optimal Algorithm for the Stacker Crane Problem on Fixed Topologies](https://arxiv.org/abs/2410.06764v2)

### The normal inequality makes convex projection nonexpansive

**Remember:** Defining projection p onto closed convex C by (x − p)·(z − p) ≤ 0 proves ‖p − q‖ ≤ ‖x − y‖ via Cauchy–Schwarz.

*True by definition.* Rank \#4266. MSC 90C25 (Convex programming), 52A20. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The projection of a point x onto a nonempty closed convex set C is the point p of C that satisfies the normal inequality. The normal inequality is (x − p)·(z − p) ≤ 0 for every z in C. It says that x − p makes no acute angle with any direction from p into C.

**Problem.** Projection onto a nonempty closed convex set in Euclidean space never increases distances. That is, the projections p and q of points x and y satisfy ‖p − q‖ ≤ ‖x − y‖.

**How the definition helps.** Use q as z in the inequality for p, and p as z in the inequality for q (our own). Adding them gives ‖p − q‖² ≤ (x − y)·(p − q), and Cauchy–Schwarz gives ‖p − q‖ ≤ ‖x − y‖. The projection theorem shows that p exists and is the nearest point of C to x.

**Paper or page:** [Metric Projection onto Closed Convex Set is 1-Lipschitz](https://proofwiki.org/wiki/Metric_Projection_onto_Closed_Convex_Set_is_1-Lipschitz). It says: “is 1-Lipschitz.”

**Sources:** none listed.

### Variance as quadratic risk traces the Markowitz frontier via convex QP

**Remember:** Measuring portfolio risk by variance wᵀΣw turns diversification into a convex QP traced by a two-fund hyperbola.

*True by definition.* Rank \#4332. MSC 90C90 (Applications of mathematical programming), 90C20, 91G10. arXiv q-fin.PM, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Markowitz mean–variance portfolio theory, a portfolio weight vector w (with 1ᵀw = 1) has expected return μᵀw and risk measured by the positive semidefinite quadratic form wᵀΣw, where Σ is the asset return covariance matrix.

**Problem.** Minimizing variance wᵀΣw for each target return μᵀw = r is a convex quadratic program whose unconstrained frontier forms a hyperbola in standard-deviation–mean space spanned by any two distinct frontier portfolios (two-fund separation).

**How the definition helps.** Because Σ is positive semidefinite, variance is a convex quadratic function of w, so the KKT equations for fixed return r are linear in w and affine in r (our own). Linearity of the KKT solution immediately implies every efficient portfolio is a linear combination of just two basis portfolios; short-sale constraints w ≥ 0 keep the problem a tractable convex QP.

**Wikipedia:** [Modern portfolio theory](https://en.wikipedia.org/wiki/Modern_portfolio_theory). It says: “The variance of return (or its transformation, the standard deviation) is used as a measure of risk, because it is tractable when assets are combined into portfolios. The left boundary of this region is hyperbolic, and the upper part of the hyperbolic boundary is the efficient frontier in the absence of a risk-free asset.”

**Sources:**

- Markowitz, Portfolio Selection, Journal of Finance (1952)

### Rounding down valid integer-left inequalities cuts off fractional LP optima

**Remember:** For integer x, any valid a·x ≤ b with integer a implies a·x ≤ ⌊b⌋, validly cutting off fractional LP vertices.

*True by definition.* Rank \#6369. MSC 90C10 (Integer programming), 90C57. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Chvátal–Gomory cut is formed from a nonnegative combination of LP constraints that yields an integer vector a on the left (a·x ≤ b) by rounding the right-hand side down to a·x ≤ ⌊b⌋.

**Problem.** Every Chvátal–Gomory cut holds for all integer feasible points, yet can strictly violate a fractional LP optimum and tighten the relaxation toward the integer convex hull.

**How the definition helps.** Because a and x are integer, a·x is an integer, so a·x ≤ b immediately forces a·x ≤ ⌊b⌋ (our own). Repeatedly adding such cuts separates fractional points; the Chvátal–Gomory theorem shows finitely many rounds recover the integer hull of any rational polytope.

**Wikipedia:** [Cutting-plane method](https://en.wikipedia.org/wiki/Cutting-plane_method). It says: “there is guaranteed to exist a linear inequality that separates the optimum from the convex hull of the true feasible set.”

**Sources:**

- R. E. Gomory, Outline of an Algorithm for Integer Solutions to Linear Programs (1958)
- V. Chvátal, Edmonds Polytopes and a Hierarchy of Combinatorial Problems (1973)

### Epigraph lifting makes any convex objective linear

**Remember:** Minimizing a new variable t subject to t ≥ f(x) preserves convexity while making the objective linear.

*Makes the theorem clean to state or prove.* Rank \#7351. MSC 90C25 (Convex programming), 52A41. arXiv math.OC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The epigraph of a function f is the set of pairs (x, t) with t ≥ f(x). The epigraph form of minimizing f adds the variable t and minimizes t subject to the old constraints and t ≥ f(x).

**Problem.** Every convex minimization problem has an equivalent convex formulation with a linear objective and one extra variable.

**How the definition helps.** For each feasible x the smallest allowed t is f(x), so minimizing t gives the same infimum and the same minimizing x (our own). Convexity of f makes its epigraph convex, so the new constraint is convex.

**Wikipedia:** [Convex optimization](https://en.wikipedia.org/wiki/Convex_optimization). It says: “adding a single variable t”

**Sources:** none listed.

### Consistent heuristics make A\* settle every vertex once

**Remember:** Consistency h(u) ≤ c(u,v)+h(v) keeps reduced costs nonnegative, turning A\* into Dijkstra's algorithm.

*Rules out counterexamples.* Rank \#7435. MSC 90C35 (Programming involving graphs or networks). arXiv cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A heuristic h estimates each vertex's remaining cost to a goal. It is consistent if it is zero at the goal and h(u) ≤ c(u,v) + h(v) for every edge from u to v, so it never drops by more than an edge's cost.

**Problem.** In a finite graph with nonnegative edge costs and a reachable goal, A\* selects the vertex with least cost so far plus estimated remaining cost. With consistent estimates it can permanently close each selected vertex and return a shortest path.

**How the definition helps.** Consistency makes each adjusted cost c(u,v) + h(v) − h(u) nonnegative, and adjusted path costs telescope to A\* priorities, so A\* is Dijkstra’s algorithm on adjusted costs (our own). Admissibility alone, h never above the true remaining cost, is not enough: take costs 3, 1, 1, 3 on s→a, s→b, b→a, a→g, with h(b) = 4 and other estimates zero (our own). Closing a permanently then returns 6 instead of 5 (our own).

**Wikipedia:** [Consistent heuristic](https://en.wikipedia.org/wiki/Consistent_heuristic). It says: “A consistent heuristic is also admissible, i.e. it never overestimates the cost of reaching the goal”

**Sources:**

- [P. E. Hart, N. J. Nilsson and B. Raphael (1968), A Formal Basis for the Heuristic Determination of Minimum Cost Paths](https://doi.org/10.1109/tssc.1968.300136)

### Upper envelopes make optimal values share slopes with touching choices

**Remember:** Since the upper envelope sits above every choice curve and touches an optimum, their derivatives agree directly.

*True by definition.* Rank \#8265. MSC 90C31 (Sensitivity, stability, parametric optimization), 91B02. arXiv math.OC, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The value function, or upper envelope, gives at each parameter the supremum of the objective over a fixed set of feasible choices. So it lies on or above every choice's objective curve and touches the curve of any choice that attains it.

**Problem.** At an interior parameter where the value function and an attaining objective curve are differentiable, their derivatives agree.

**How the definition helps.** The envelope minus an attaining curve is nonnegative and zero at that parameter, so where both are differentiable the difference has zero derivative and the slopes agree (our own). No assumption about how the optimal choice moves is needed. The remaining work is proving attainment and differentiability.

**Wikipedia:** [Envelope theorem](https://en.wikipedia.org/wiki/Envelope_theorem). It says: “the traditional envelope formula holds for optimization problems with arbitrary choice sets at any differentiability point of the value function”

**Sources:**

- [Milgrom and Segal, Envelope Theorems for Arbitrary Choice Sets (2002)](https://doi.org/10.1111/1468-0262.00296)

### Enveloping observed units turns efficiency ratios into linear programs

**Remember:** Normalizing a unit's weighted input to 1 converts DEA efficiency ratios into a single linear program per unit.

*True by definition.* Rank \#8879. MSC 90C08 (Special problems of linear programming (transportation, multi-index, data envelopment analysis, etc.)), 90C05. arXiv math.OC, econ.EM. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Data Envelopment Analysis (Charnes–Cooper–Rhodes model), a decision-making unit's efficiency is the maximum ratio of weighted outputs to weighted inputs subject to every observed unit having ratio at most 1 under the same nonnegative weights.

**Problem.** Normalizing the evaluated unit's weighted input to 1 turns the fractional efficiency maximization into a linear program whose dual projects each unit onto the empirical best-practice frontier.

**How the definition helps.** Because the ratio is scale-invariant in the weights, fixing the denominator equal to 1 converts all ratio bounds ∑ u<sub>r</sub> y<sub>rj</sub> / ∑ v<sub>i</sub> x<sub>ij</sub> ≤ 1 into linear inequalities ∑ u<sub>r</sub> y<sub>rj</sub> − ∑ v<sub>i</sub> x<sub>ij</sub> ≤ 0 (our own). The dual LP directly constructs a convex/conical composite benchmark unit dominating any inefficient unit.

**Wikipedia:** [Data envelopment analysis](https://en.wikipedia.org/wiki/Data_envelopment_analysis). It says: “DEA, one of the most commonly used non-parametric methods, owes its name to its enveloping property of the dataset's efficient DMUs, where the empirically observed, most efficient DMUs constitute the production frontier against which all DMUs are compared... owing to it being expressable as a linear program, despite its task to calculate efficiency ratios.”

**Sources:**

- Charnes, Cooper &amp; Rhodes, Measuring the Efficiency of Decision Making Units, Eur. J. Oper. Res. (1978)

### Fixing binding inequalities reduces constrained programs to equality subproblems

**Remember:** Treating binding inequalities {i : g<sub>i</sub>(x)=0} as equalities reduces inequality QP to linear KKT subspace solves.

*True by definition.* Rank \#9478. MSC 90C52 (Methods of reduced gradient type), 90C20. arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At a feasible point x<sub>0</sub> of a constrained program with inequalities g<sub>i</sub>(x) ≥ 0, the active set is the index subset of binding constraints satisfying g<sub>i</sub>(x<sub>0</sub>) = 0 together with all equality constraints.

**Problem.** An active-set method solves convex quadratic programs in finitely many steps by solving equality-constrained subspace KKT systems on a working set, dropping a constraint with a negative multiplier or adding the first blocked inequality.

**How the definition helps.** Once the working inequalities are treated as equalities, the subproblem reduces to a single linear system in primal variables and multipliers (our own). Negative multipliers immediately identify a feasible descent direction into the interior of that inequality, while combinatorial worst-case growth of working-set changes remains the main bottleneck.

**Wikipedia:** [Active-set method](https://en.wikipedia.org/wiki/Active-set_method). It says: “In mathematical optimization, the active-set method is an algorithm used to identify the active constraints in a set of inequality constraints. The active constraints are then expressed as equality constraints, thereby transforming an inequality-constrained problem into a simpler equality-constrained subproblem.”

**Sources:**

- Nocedal &amp; Wright, Numerical Optimization (2nd ed., 2006)

### Quasiconvexity turns nonconvex minimization into convex feasibility bisection

**Remember:** When every sublevel set {f(x) ≤ t} is convex, bisecting on t solves global minimization via convex feasibility tests.

*True by definition.* Rank \#10364. MSC 90C26 (Nonconvex programming, global optimization), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A real function f on a convex domain is quasiconvex if every sublevel set {x : f(x) ≤ t} is convex (equivalently, f((1−λ)x + λy) ≤ max(f(x), f(y)) on every segment).

**Problem.** Minimizing a quasiconvex function over a convex set reduces to bisection on the target value t, solving one convex feasibility problem at each step.

**How the definition helps.** Testing whether the optimal value is at most t asks if the convex set {x : f(x) ≤ t} meets the feasible region (our own). Each feasibility answer halves the interval enclosing the global minimum, with no convexity of f itself required (our own).

**Wikipedia:** [Quasiconvex function](https://en.wikipedia.org/wiki/Quasiconvex_function). It says: “a quasiconvex function is a real-valued function defined on a convex subset of a real vector space, such that for any real number y, the set of points on which the function value is at most y is a convex set.”

**Sources:**

- S. Boyd and L. Vandenberghe, Convex Optimization (2004)

### Shadow prices give global supporting bounds on LP sensitivity

**Remember:** Optimal dual prices y stay feasible as limits b vary, giving v(b') ≤ v(b) + y·(b' − b) even at nondifferentiable corners.

*True by definition.* Rank \#10824. MSC 90C05 (Linear programming), 90C46. arXiv math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For maximizing c·x under Ax ≤ b and x ≥ 0, the dual program minimizes b·y over y ≥ 0 with Aᵀy ≥ c. A shadow price vector is an optimal solution y of the dual program.

**Problem.** Suppose the linear program has finite optimum v(b) and shadow price vector y. If changed limits b′ give a feasible program, its optimum v(b′) is at most v(b) + y·(b′ − b).

**How the definition helps.** The dual constraints do not involve b, so y stays dual feasible when the limits change (our own). Weak duality gives v(b′) ≤ y·b′, and strong duality gives y·b = v(b). The bound holds even where v has no derivative.

**Wikipedia:** [Shadow price](https://en.wikipedia.org/wiki/Shadow_price). It says: “the shadow price is the value of the Lagrange multiplier at the optimal solution”

**Sources:** none listed.

### Path packings turn maximum flow into weighted s-t paths

**Remember:** Splitting any flow into s-t paths and cycles and dropping cycles equates max flow with max weighted path packing.

*Makes the theorem clean to state or prove.* Rank \#12399. MSC 90C35 (Programming involving graphs or networks), 90C05. arXiv math.OC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A path packing puts nonnegative weights on directed paths from source to sink. On each edge, the weights of the paths through it sum to at most its capacity.

**Problem.** In a finite directed network, the greatest total weight of a path packing equals the maximum flow value.

**How the definition helps.** Each path enters and leaves every intermediate vertex equally often, so the weighted paths sum to a feasible flow (our own). The value of this flow is the total weight (our own). Conversely, the flow decomposition theorem splits a maximum flow into weighted paths and cycles. Dropping the cycles keeps the value and only frees capacity.

**Paper or page:** [The Maxflow problem and a generalization to simplicial complexes](https://arxiv.org/abs/1212.1406v1). It says: “Let f be a flow on (G,c), then f can be decomposed as the sum of at most m s-t path-flows and cycle-flows.”

**Sources:** none listed.

### Charnes–Cooper scaling linearizes linear-fractional programs

**Remember:** Setting t = 1/(d·x + β) and y = tx turns an affine ratio over a bounded polyhedron into a single linear program.

*True by definition.* Rank \#12633. MSC 90C32 (Fractional programming). arXiv math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Charnes–Cooper transformation of an affine ratio (c·x + α)/(d·x + β) with positive denominator sets t = 1/(d·x + β) and y = tx. The ratio becomes c·y + αt, which is linear in y and t, and the denominator becomes the condition d·y + βt = 1.

**Problem.** On a nonempty bounded polyhedron where its denominator is positive, an affine ratio can be optimized by linear programming.

**How the definition helps.** Multiplying each constraint Gx ≤ h by t gives Gy ≤ ht (our own). So optimizing c·y + αt subject to Gy ≤ ht, d·y + βt = 1 and t ≥ 0 is a linear program (our own). A solution with t = 0 would give a nonzero direction y along which the polyhedron is unbounded, which boundedness excludes (our own). So t &gt; 0, and x = y/t recovers a solution of the ratio problem (our own).

**Wikipedia:** [Linear-fractional programming](https://en.wikipedia.org/wiki/Linear-fractional_programming). It says: “Any linear-fractional program can be transformed into a linear program, assuming that the feasible region is non-empty and bounded”

**Sources:**

- [A. Charnes and W. W. Cooper (1962), Programming with Linear Fractional Functionals](https://doi.org/10.1002/nav.3800090303)

### Dinkelbach's parametric function turns ratio minima into scalar roots

**Remember:** F(q) = min<sub>x</sub> (A(x) − qB(x)) for B &gt; 0 has its unique root at the minimum ratio q\*, trading division for subtraction.

*True by definition.* Rank \#12766. MSC 90C32 (Fractional programming). arXiv math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a ratio A(x)/B(x) with B(x) &gt; 0, the parametric function F(q) of Dinkelbach's method is the minimum over x of A(x) − qB(x).

**Problem.** If the ratio attains its minimum, and each defining minimum exists, the parametric function F has exactly one zero. Its zero is the minimum ratio.

**How the definition helps.** Since B &gt; 0, each difference A(x) − qB(x) has the same sign as A(x)/B(x) − q (our own). Below the minimum ratio every difference is positive, so F(q) &gt; 0, and above it the ratio minimizer gives F(q) &lt; 0 (our own). At the minimum ratio all differences are nonnegative and the minimizer gives zero. The work moves to solving the difference minimizations.

**Paper or page:** [Fast Algorithms for Stackelberg Prediction Game with Least Squares Loss](https://arxiv.org/abs/2105.05531v1). It says: “Then, the equation F(q) = 0 has a unique solution.”

**Sources:**

- [Werner Dinkelbach, On Nonlinear Fractional Programming (1967)](https://doi.org/10.1287/mnsc.13.7.492)

### Positive basic variables rule out simplex cycling

**Remember:** A nondegenerate basis keeps every basic variable &gt; 0, forcing strict gain each pivot so no basis ever repeats.

*Rules out counterexamples.* Rank \#13129. MSC 90C05 (Linear programming). arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For Ax = b with m linearly independent rows, a basis is a set of m independent columns. Setting the other variables to zero fixes the basic variables, and the basis is feasible if they are nonnegative. A feasible basis is nondegenerate if every basic variable is strictly positive.

**Problem.** If every feasible basis is nondegenerate, the simplex method with improving entering variables never returns to an earlier basis.

**How the definition helps.** With every basic variable positive, each improving pivot takes a positive step and strictly improves the objective (our own). A basis cannot recur, because its objective value would repeat. With zero basic variables, the cited cycling examples show the argument fails.

**Wikipedia:** [Bland's rule](https://en.wikipedia.org/wiki/Bland%27s_rule). It says: “there are examples of degenerate linear programs, on which the original simplex algorithm cycles forever.”

**Sources:**

- [R. G. Bland, New Finite Pivoting Rules for the Simplex Method (1977).](https://doi.org/10.1287/moor.2.2.103)

### The Gittins index decouples multi-armed bandits into a greedy priority rule

**Remember:** Scoring each arm by its peak discounted reward per discounted time makes always pulling the highest index optimal.

*Makes the theorem clean to state or prove.* Rank \#3651. MSC 90B36 (Stochastic scheduling theory in operations research), 90C40, 62L05. arXiv math.OC, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an independent discounted Markov bandit arm in state s, its Gittins index is the supremum over stopping times τ ≥ 1 of expected discounted reward divided by expected discounted duration: sup\_τ 𝔼\[∑<sub>t=0</sub><sup>τ−1</sup> γ<sup>t</sup> R<sub>t</sub>\] / 𝔼\[∑<sub>t=0</sub><sup>τ−1</sup> γ<sup>t</sup>\].

**Problem.** In a discounted multi-armed bandit with independent arms where only the pulled arm evolves, the policy that always activates an arm with the largest current Gittins index maximizes total expected discounted reward (Gittins–Jones theorem).

**How the definition helps.** The index equals the fair retirement fee that makes continuing an arm break even, so comparing independent arms reduces to one scalar priority per arm rather than solving a joint exponentially large MDP (our own). Proving optimality uses Whittle's retirement-process interchange argument.

**Wikipedia:** [Gittins index](https://en.wikipedia.org/wiki/Gittins_index). It says: “Gittins and his collaborators demonstrated in a Markovian framework that the optimal solution of the general case is an index policy whose "dynamic allocation index" is”

**Sources:**

- J. C. Gittins and D. M. Jones, A Dynamic Allocation Index for the Sequential Design of Experiments (1974)
- J. C. Gittins, Bandit Processes and Dynamic Allocation Indices (1979)

### Queue-weighted backpressure minimizes Lyapunov drift across the capacity region

**Remember:** Maximizing queue-backlog differentials minimizes quadratic Lyapunov drift, stabilizing the whole capacity region.

*Makes the theorem clean to state or prove.* Rank \#5274. MSC 90B15 (Stochastic network models in operations research), 90B18. arXiv cs.NI, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a multi-hop queueing network with queue lengths Q<sub>i</sub>(t), the quadratic Lyapunov function is L(Q) = (1/2)∑ Q<sub>i</sub>² and its one-step drift is E\[L(Q(t+1)) − L(Q(t)) \| Q(t)\]. Backpressure routing chooses link transmissions maximizing the sum of queue-backlog differentials times link rates.

**Problem.** Backpressure routing (and single-hop max-weight scheduling) stabilizes all queues for every arrival-rate vector strictly inside the network capacity region, without knowing the arrival rates.

**How the definition helps.** Expanding the quadratic drift yields a linear inner product of queue differentials with service minus arrival rates plus a bounded second-moment term (our own). Because backpressure maximizes the service term at every step, it beats any stationary randomized stabilizing policy and forces negative drift whenever queues grow large; proving Foster–Lyapunov stability finishes the proof.

**Wikipedia:** [Backpressure routing](https://en.wikipedia.org/wiki/Backpressure_routing). It says: “In queueing theory, a discipline within the mathematical theory of probability, the backpressure routing algorithm is a method for directing traffic around a queueing network that achieves maximum network throughput, which is established using concepts of Lyapunov drift.”

**Sources:**

- Tassiulas &amp; Ephremides, Stability Properties of Constrained Queueing Systems, IEEE TAC (1992)

### Quasi-reversibility factors multiclass queueing networks into product form

**Remember:** Quasi-reversible nodes keep state independent of past departures, factoring Kelly/BCMP networks into products.

*Makes the theorem clean to state or prove.* Rank \#5937. MSC 90B15 (Stochastic network models in operations research), 60K25. arXiv math.PR, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A queueing station in equilibrium is quasi-reversible if its state at time t is independent of both the Poisson arrival processes after time t and the departure processes prior to time t. Kelly and BCMP networks interconnect quasi-reversible multiclass stations under Markovian routing.

**Problem.** Any open or closed Kelly or BCMP network of quasi-reversible stations admits a product-form stationary distribution equal to the normalized product of the marginal equilibrium distributions of its individual nodes.

**How the definition helps.** Quasi-reversibility guarantees that local balance holds class-by-class at every station so the global balance equations decouple into independent single-node factors (our own). Checking which service disciplines—such as processor sharing, LCFS-preemptive, and infinite-server nodes—are quasi-reversible carries the station-level analysis.

**Wikipedia:** [Kelly network](https://en.wikipedia.org/wiki/Kelly_network), [BCMP network](https://en.wikipedia.org/wiki/BCMP_network). It says: “In the network each node is quasireversible and the network has a product-form stationary distribution, much like the single-class Jackson network.”

**Sources:**

- Kelly, Reversibility and Stochastic Networks (1979)
- Baskett, Chandy, Muntz &amp; Palacios, J. ACM (1975)

### Logarithmic utility turns network rate control into unique proportional fairness

**Remember:** Proportional fairness ∑(x<sub>r</sub> − x\*<sub>r</sub>)/x\*<sub>r</sub> ≤ 0 is literally first-order optimality of strictly concave ∑ log x<sub>r</sub>.

*True by definition.* Rank \#6628. MSC 90B18 (Communication networks in operations research), 90C25. arXiv cs.NI, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A feasible flow-rate allocation x\* on a capacity-constrained communication network is proportionally fair if any other feasible allocation x satisfies ∑<sub>r</sub> (x<sub>r</sub> − x\*<sub>r</sub>)/x\*<sub>r</sub> ≤ 0, meaning no alternative yields positive aggregate relative rate gain.

**Problem.** There is a unique proportionally fair rate vector, and it is attained by maximizing the strictly concave aggregate logarithmic utility ∑<sub>r</sub> log(x<sub>r</sub>), whose link Lagrange multipliers drive decentralized congestion control.

**How the definition helps.** Since the gradient of ∑<sub>r</sub> log(x<sub>r</sub>) has components 1/x<sub>r</sub>, the proportional-fairness inequality is literally the variational optimality condition ∇U(x\*)·(x − x\*) ≤ 0 on a convex polytope (our own). Strict concavity immediately guarantees existence and uniqueness, while dual decomposition turns link shadow prices into feedback signals.

**Wikipedia:** [Proportional-fair scheduling](https://en.wikipedia.org/wiki/Proportional-fair_scheduling). It says: “Proportional-fair scheduling is a compromise-based scheduling algorithm. It is based upon maintaining a balance between two competing interests: Trying to maximize the total throughput of the network (wired or not) while at the same time allowing all users at least a minimal level of service.”

**Sources:**

- Kelly, Charging and Rate Control for Elastic Traffic, Eur. Trans. Telecommun. (1997)

### Pattern-indexed variables turn cutting-stock column generation into knapsack pricing

**Remember:** Indexing variables by whole feasible roll-cutting patterns tightens the LP and reduces pricing to one knapsack.

*Makes the theorem clean to state or prove.* Rank \#6694. MSC 90B90 (Case-oriented studies in operations research), 90C06, 90C10. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In the Gilmore–Gomory formulation of the cutting-stock problem, each decision variable x<sub>p</sub> counts how many stock rolls are cut using a feasible width-respecting pattern p = (a<sub>1p</sub>, …, a<sub>mp</sub>) rather than tracking individual item assignments.

**Problem.** The pattern-based LP relaxation has an almost-zero integrality gap in practice, and its exponentially many columns are solved to LP optimality by generating improving patterns via a single 1D knapsack pricing subproblem.

**How the definition helps.** Given dual prices y<sub>j</sub> on item demands, a pattern p has negative reduced cost 1 − ∑ y<sub>j</sub> a<sub>jp</sub> &lt; 0 if and only if maximizing ∑ y<sub>j</sub> a<sub>j</sub> subject to roll width ∑ w<sub>j</sub> a<sub>j</sub> ≤ W exceeds 1 (our own). Moving all integrality of single-roll packing inside the columns eliminates weak fractional item assignments; exact integer optimality still needs branch-and-price.

**Wikipedia:** [Cutting stock problem](https://en.wikipedia.org/wiki/Cutting_stock_problem). It says: “The standard formulation for the cutting-stock problem (but not the only one) starts with a list of m orders, each requiring q<sub>j</sub> pieces, where j = 1, …, m. We then construct a list of all possible combinations of cuts (often called "patterns" or "configurations").”

**Sources:**

- Gilmore &amp; Gomory, A Linear Programming Approach to the Cutting-Stock Problem, Oper. Res. (1961)

### Scarf's K-convexity makes (s, S) inventory policies optimal with setup costs

**Remember:** Allowing a chord slack K ≥ 0 survives expectation and Bellman updates, proving threshold (s, S) ordering optimal.

*True by definition.* Rank \#7702. MSC 90B05 (Inventory, storage, reservoirs), 90C39. arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For setup cost K ≥ 0, a function g: ℝ → ℝ is K-convex if, for all x ≤ y and λ ∈ \[0, 1\], g((1−λ)x + λy) ≤ (1−λ)g(x) + λ(g(y) + K) (equivalently, (x, g(x)) is visible from (y, g(y) + K)).

**Problem.** In multi-period stochastic inventory control with fixed order cost K and linear holding/shortage costs, an (s, S) policy—order up to S whenever stock drops below s—is optimal in every period (Scarf's theorem).

**How the definition helps.** Fixed setup cost K breaks ordinary convexity of the Bellman value function, but K-convexity is closed under demand expectation and the optimal-order recursion (our own). Once value-to-go is K-convex, a single reorder threshold s and target S immediately minimize K + g(y) over y ≥ x (our own).

**Wikipedia:** [K-convex function](https://en.wikipedia.org/wiki/K-convex_function). It says: “K-convex functions, first introduced by Scarf, are a special weakening of the concept of convex function which is crucial in the proof of the optimality of the (s,S) policy in inventory control theory.”

**Sources:**

- H. Scarf, The Optimality of (S, s) Policies in the Dynamic Inventory Problem (1960)

### Memoryless Poisson arrivals see time-average queue states (PASTA)

**Remember:** Constant Poisson arrival rates ignore past queue states, so arriving customers see the same law as random times.

*Rules out counterexamples.* Rank \#8526. MSC 90B22 (Queues and service in operations research). arXiv math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Arrivals to a queue are Poisson, in the sense used here, if their instantaneous rate stays constant whatever the past history of the queue. Each arrival records the state of the queue just before it arrives.

**Problem.** In a stationary queue with Poisson arrivals, an arrival sees the same state probabilities as an observer at a random time.

**How the definition helps.** Since the rate ignores the past, the expected number of arrivals seeing a state equals the rate times the expected time spent in that state (our own). In our own counterexample, arrivals come exactly two time units apart with uniform random phase, and each service lasts one unit. Every arrival finds the server idle, although it is busy half the time.

**Wikipedia:** [Arrival theorem](https://en.wikipedia.org/wiki/Arrival_theorem). It says: “the probability of the state as seen by an outside random observer is the same as the probability of the state seen by an arriving customer.”

**Sources:**

- [R. W. Wolff (1982), Poisson Arrivals See Time Averages](https://doi.org/10.1287/opre.30.2.223)

### Slater's strictly feasible point closes the convex duality gap

**Remember:** One interior point with slack in all nonaffine inequalities prevents a vertical separator, giving strong duality.

*Rules out counterexamples.* Rank \#600. MSC 90C46 (Optimality conditions and duality in mathematical programming), 90C25, 49K27. arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Slater's condition asks a convex program, with convex inequalities and affine equations in finite dimensions, for one feasible point with slack in every nonaffine inequality (our own). The point must lie in the relative interior of the common domain, and affine inequalities may hold with equality (our own).

**Problem.** Under Slater's condition, the optimal value of a convex program equals that of its dual, and a finite dual value is attained. Without the condition this can fail.

**How the definition helps.** The slack point makes the hyperplane that separates attainable values from values below the optimum non-vertical, so its objective weight is nonzero and gives the dual solution (our own). Without it, minimizing x subject to x² ≤ 0 has primal value 0, while the dual values −1/(4λ) approach 0 but never reach it (our own).

**Wikipedia:** [Slater's condition](https://en.wikipedia.org/wiki/Slater%27s_condition), [Strong duality](https://en.wikipedia.org/wiki/Strong_duality). It says: “In particular, if Slater's condition holds for the primal problem, then the duality gap is zero, and if the dual value is finite then it is attained.”

**Sources:**

- [M. Slater, Lagrange Multipliers Revisited, Cowles Commission Discussion Paper No. 403 (1950)](https://cowles.yale.edu/sites/default/files/files/pub/d00/d0080.pdf)
- [S. Boyd and L. Vandenberghe, Convex Optimization, Cambridge University Press (2004)](https://web.stanford.edu/~boyd/cvxbook/)

### Convex conjugates turn primal differences f − g into Fenchel dual supremum

**Remember:** Conjugation f\*(p) = sup<sub>x</sub>(⟨p,x⟩ − f(x)) makes inf(f − g) ≥ sup(g\* − f\*) immediate and exact under continuity.

*True by definition.* Rank \#819. MSC 90C48 (Programming in abstract spaces), 90C46, 49N15. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a real normed (or Euclidean) space X with dual X\*, the convex conjugate of proper convex f is f\*(p) = sup<sub>x</sub> (⟨p, x⟩ − f(x)), and the concave conjugate of proper concave g is g\*(p) = inf<sub>x</sub> (⟨p, x⟩ − g(x)).

**Problem.** Under Fenchel–Rockafellar regularity (such as continuity of f at a point in dom f ∩ dom g), inf<sub>x</sub> (f(x) − g(x)) = sup<sub>p</sub> (g\*(p) − f\*(p)), unifying LP, conic, and infinite-dimensional convex duality.

**How the definition helps.** By definition f(x) + f\*(p) ≥ ⟨p, x⟩ ≥ g(x) + g\*(p), so subtracting gives weak duality f(x) − g(x) ≥ g\*(p) − f\*(p) in one line (our own). Strong duality shifts cleanly to Hahn–Banach hyperplane separation between the epigraph of f and the hypograph of g.

**Wikipedia:** [Fenchel's duality theorem](https://en.wikipedia.org/wiki/Fenchel%27s_duality_theorem). It says: “Let f be a proper convex function on ℝ<sup>n</sup> and let g be a proper concave function on ℝ<sup>n</sup>. Then, if regularity conditions are satisfied, inf<sub>x</sub> (f(x) − g(x)) = sup<sub>p</sub> (g\*(p) − f\*(p)), where f\* is the convex conjugate of f and g\* is the concave conjugate of g.”

**Sources:**

- Rockafellar, Convex Analysis (1970)
- Borwein &amp; Zhu, Techniques of Variational Analysis (2005)

### A separation oracle makes convex optimization polynomial via ellipsoid cuts

**Remember:** A hyperplane separating infeasible queries shrinks enclosing ellipsoid volume geometrically, yielding polytime optima.

*Makes the theorem clean to state or prove.* Rank \#1154. MSC 90C60 (Abstract computational complexity for mathematical programming problems), 90C25. arXiv math.OC, cs.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A separation oracle for a convex set K takes any query point y ∈ ℝ<sup>n</sup> and either confirms y ∈ K or returns a vector a with a·y &gt; a·x for all x ∈ K.

**Problem.** A well-described convex body admits a polynomial-time linear optimization algorithm if and only if it admits a polynomial-time separation oracle (Grötschel–Lovász–Schrijver theorem), even with exponentially many facets.

**How the definition helps.** Each separating hyperplane through the current ellipsoid's center discards half the ellipsoid, and the minimal ellipsoid enclosing the remaining half shrinks in volume by a factor ≤ exp(−1/(2n + 2)) every step (our own). Thus polynomially many oracle calls squeeze out the optimum.

**Wikipedia:** [Separation oracle](https://en.wikipedia.org/wiki/Separation_oracle), [Ellipsoid method](https://en.wikipedia.org/wiki/Ellipsoid_method). It says: “In some linear optimization problems, even though the number of constraints is exponential, one can still write a custom separation oracle that works in polynomial time.”

**Sources:**

- M. Grötschel, L. Lovász, and A. Schrijver, Geometric Algorithms and Combinatorial Optimization (1988)
- L. G. Khachiyan, A Polynomial Algorithm in Linear Programming (1979)

### Logarithmic barriers turn constrained optima into a smooth central path

**Remember:** Adding −μ∑log(−g<sub>j</sub>(x)) repels iterates from the boundary and traces a smooth central path with duality gap ≤ mμ.

*Makes the theorem clean to state or prove.* Rank \#1414. MSC 90C51 (Interior-point methods), 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a convex program with inequalities g<sub>j</sub>(x) ≤ 0 (j = 1, ..., m), the logarithmic barrier is b(x) = −∑<sub>j=1</sub><sup>m</sup> log(−g<sub>j</sub>(x)) on the strict interior. The central path x\*(μ) minimizes f(x) + μ b(x) as μ &gt; 0 shrinks to 0.

**Problem.** Each central-path point x\*(μ) yields a strictly feasible dual solution λ<sub>j</sub> = −μ/g<sub>j</sub>(x\*(μ)) whose duality gap is at most mμ, converging to an optimal primal-dual pair as μ → 0.

**How the definition helps.** Setting the gradient of f + μb to zero gives ∇f(x\*) + ∑ (−μ/g<sub>j</sub>(x\*)) ∇g<sub>j</sub>(x\*) = 0, which is exact Lagrangian stationarity with λ<sub>j</sub> &gt; 0 and −λ<sub>j</sub> g<sub>j</sub>(x\*) = μ (our own). Summing over j = 1, ..., m immediately bounds the duality gap by mμ; following the path quickly uses Newton steps.

**Wikipedia:** [Interior-point method](https://en.wikipedia.org/wiki/Interior-point_method), [Barrier function](https://en.wikipedia.org/wiki/Barrier_function). It says: “The barrier function is logarithmic: b(x) = −∑<sub>j=1</sub><sup>m</sup> log(−g<sub>j</sub>(x)) ... The function x\*(t) is a continuous function of t, which is called the central path.”

**Sources:**

- S. Boyd and L. Vandenberghe, Convex Optimization (2004)
- A. V. Fiacco and G. P. McCormick, Nonlinear Programming: Sequential Unconstrained Minimization Techniques (1968)

### The Schur complement linearizes convex quadratic inequalities into LMIs

**Remember:** For A ≻ 0, \[\[A, B\], \[Bᵀ, C\]\] ≽ 0 holds iff C − BᵀA⁻¹B ≽ 0, turning convex quadratic constraints into linear SDPs.

*True by definition.* Rank \#1460. MSC 90C22 (Semidefinite programming), 90C20. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a symmetric block matrix M = \[\[A, B\], \[Bᵀ, C\]\] with A invertible, the Schur complement of A in M is M/A = C − Bᵀ A⁻¹ B.

**Problem.** If A is positive definite, then M ≽ 0 if and only if C − Bᵀ A⁻¹ B ≽ 0; hence convex quadratic and Euclidean-norm constraints rewrite directly as linear matrix inequalities.

**How the definition helps.** Congruence by \[\[I, −A⁻¹B\], \[0, I\]\] block-diagonalizes M into diag(A, C − BᵀA⁻¹B) without changing definiteness, making the equivalence one matrix identity (our own). Putting B linear in x turns nonlinear quadratic inequalities into linear SDP constraints.

**Wikipedia:** [Schur complement](https://en.wikipedia.org/wiki/Schur_complement). It says: “If A is positive definite, then X is positive semi-definite if and only if the complement X/A is positive semi-definite”

**Sources:**

- S. Boyd, L. El Ghaoui, E. Feron, and V. Balakrishnan, Linear Matrix Inequalities in System and Control Theory (1994)

### Independent active gradients make KKT conditions necessary at minima

**Remember:** Independent active gradients match linearized directions to feasible curves, letting Farkas produce KKT multipliers.

*Rules out counterexamples.* Rank \#1860. MSC 90C46 (Optimality conditions and duality in mathematical programming), 90C30. arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** At a point x, a smooth constraint is active if it is an equation hⱼ(x) = 0 or an inequality gᵢ(x) ≤ 0 that holds with equality. The linear independence constraint qualification requires the gradients of the active constraints at x to be linearly independent.

**Problem.** At a smooth constrained minimum satisfying the linear independence constraint qualification, multipliers make the objective gradient plus the weighted constraint gradients zero. Inequality multipliers are nonnegative and vanish on inactive constraints.

**How the definition helps.** Independent active gradients make the linearized constraints describe the true feasible directions, and then Farkas's lemma gives the multipliers (our own summary). Without the condition, minimizing x subject to x² ≤ 0 has minimizer 0 with constraint gradient 0, so 1 + 2λ·0 = 0 has no solution (our own).

**Wikipedia:** [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “For the constrained case, the situation is more complicated, and one can state a variety of (increasingly complicated) "regularity" conditions under which a constrained minimizer also satisfies the KKT conditions.”

**Sources:**

- [H. W. Kuhn and A. W. Tucker, Nonlinear programming, Proceedings of the Second Berkeley Symposium on Mathematical Statistics and Probability (1951), 481–492](https://doi.org/10.1525/9780520411586-036)

### Dual cones unify linear, second-order, and semidefinite duality in vector spaces

**Remember:** Defining dual cone C\* = {y ∈ X\* : ⟨y,x⟩ ≥ 0 on C} makes conic weak duality immediate across LP, SOCP, and SDP.

*True by definition.* Rank \#1916. MSC 90C48 (Programming in abstract spaces), 90C25, 90C22. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A conic linear program minimizes a linear functional over the intersection of an affine subspace and a convex cone C in a real vector space X; the dual cone is C\* = {y ∈ X\* : ⟨y, x⟩ ≥ 0 for all x ∈ C}.

**Problem.** The dual cone C\* is always closed and convex with C\*\* equal to the closed convex hull of C, unifying linear (ℝ\_+<sup>n</sup>), second-order cone, and semidefinite (S\_+<sup>n</sup>) duality in one framework.

**How the definition helps.** For any primal feasible x ∈ C and dual slack s ∈ C\*, the defining inequality ⟨s, x⟩ ≥ 0 proves weak duality in one line, and ⟨s, x⟩ = 0 gives exact complementary slackness (our own). Self-dual cones (ℝ\_+<sup>n</sup>, Lorentz cone, S\_+<sup>n</sup>) even keep primal and dual in the same cone, while zero duality gap requires a Slater interior point.

**Wikipedia:** [Conic optimization](https://en.wikipedia.org/wiki/Conic_optimization), [Dual cone and polar cone](https://en.wikipedia.org/wiki/Dual_cone_and_polar_cone). It says: “The dual cone C\* of a subset C in a linear space X over the reals, e.g. Euclidean space ℝ<sup>n</sup>, with dual space X\* is the set C\* = {y ∈ X\* : ⟨y, x⟩ ≥ 0 ∀x ∈ C}, where ⟨y, x⟩ is the duality pairing between X and X\*. The set C\* is always a convex cone, even if C is neither convex nor a cone.”

**Sources:**

- Boyd &amp; Vandenberghe, Convex Optimization (2004)
- Ben-Tal &amp; Nemirovski, Lectures on Modern Convex Optimization (2001)

### Linear matrix inequalities make spectrahedra convex feasible sets

**Remember:** Slicing the PSD cone by an affine space gives a spectrahedron—automatically convex and generalizing all polytopes.

*True by definition.* Rank \#2337. MSC 90C22 (Semidefinite programming), 47L07. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A spectrahedron is a set {x ∈ ℝ<sup>m</sup> : A<sub>0</sub> + ∑<sub>i=1</sub><sup>m</sup> x<sub>i</sub> A<sub>i</sub> ≽ 0} defined by a linear matrix inequality (LMI) with symmetric matrices A<sub>i</sub>, equivalently an affine slice of the positive semidefinite cone.

**Problem.** Every spectrahedron is closed and convex, includes all polyhedra (via diagonal matrices) as special cases, and forms the feasible set of semidefinite programming.

**How the definition helps.** Rewriting A(x) ≽ 0 as vᵀ A(x) v ≥ 0 for every vector v exhibits a spectrahedron as an intersection of closed linear half-spaces, so convexity is immediate (our own). Optimizing a linear objective over it moves the work to conic duality and interior-point barriers.

**Wikipedia:** [Spectrahedron](https://en.wikipedia.org/wiki/Spectrahedron), [Semidefinite programming](https://en.wikipedia.org/wiki/Semidefinite_programming). It says: “the set of n × n positive semidefinite matrices forms a convex cone in ℝ<sup>n × n</sup>, and a spectrahedron is a shape that can be formed by intersecting this cone with an affine subspace.”

**Sources:**

- L. Vandenberghe and S. Boyd, Semidefinite Programming (1996)

### Quasiconvex–quasiconcave structure lets min and max swap without linearity

**Remember:** Compactness plus quasiconvex–quasiconcave structure keeps sublevel sets convex and proves min<sub>x</sub> max<sub>y</sub> = max<sub>y</sub> min<sub>x</sub>.

*Rules out counterexamples.* Rank \#2911. MSC 90C47 (Minimax problems in mathematical programming), 49K35, 46N10. arXiv math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A function f(x, y) on convex sets X × Y is quasiconvex–quasiconcave if f(·, y) is quasiconvex for each y and f(x, ·) is quasiconcave for each x.

**Problem.** If X and Y are convex, one is compact, and f is lower semicontinuous quasiconvex in x and upper semicontinuous quasiconcave in y, then inf<sub>x</sub> sup<sub>y</sub> f(x, y) = sup<sub>y</sub> inf<sub>x</sub> f(x, y) (Sion's minimax theorem).

**How the definition helps.** Weak duality sup inf ≤ inf sup is immediate; convexity of the sublevel sets {x : f(x, y) ≤ c} lets Helly/KKM intersection arguments find one x beating every y simultaneously (our own). Relaxing linearity to quasiconvexity extends von Neumann's theorem across nonlinear optimization.

**Wikipedia:** [Minimax theorem](https://en.wikipedia.org/wiki/Minimax_theorem). It says: “Sion's minimax theorem, proved by Maurice Sion at 1958, is a further generalization, relaxing convexity to quasiconvexity.”

**Sources:**

- M. Sion, On General Minimax Theorems (1958)

### The Lovász extension turns submodular minimization into convex minimization

**Remember:** Averaging f over threshold sets {x<sub>i</sub> &gt; t} on \[0, 1\] preserves the minimum and is convex iff f is submodular.

*True by definition. Confidence: medium.* Rank \#2991. MSC 90C27 (Combinatorial optimization). arXiv math.OC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Lovász extension of a real score on subsets of a finite set, with score zero for the empty set, is a function on the unit cube. At a point x, each threshold t between zero and one picks the set of coordinates of x above t. The Lovász extension at x is the average score of these sets, with t chosen uniformly.

**Problem.** The smallest value of the Lovász extension on the unit cube equals the smallest score of a subset.

**How the definition helps.** An average of set scores is at least their minimum, and the zero-one vector of a minimizing set attains it (our own). The usual sorted-coordinate formula is this average split at the coordinates.

**Paper or page:** [Conductance Estimation in Digraphs: Submodular Transformation, Lovász Extension and Dinkelbach Iteration](https://arxiv.org/abs/2506.23131v1). It says: “then the Lovász extension Fᴸ of f can be calculated as the following:”

**Sources:**

- [Sihong Shao, Chuan Yang, Xinyang Ye, Conductance Estimation in Digraphs: Submodular Transformation, Lovász Extension and Dinkelbach Iteration](https://arxiv.org/abs/2506.23131v1)

### The BFGS secant update preserves positive-definite curvature in O(n²) work

**Remember:** Rank-two BFGS enforces B<sub>k+1</sub> s<sub>k</sub> = y<sub>k</sub> and keeps B<sub>k+1</sub> ≻ 0 when y<sub>k</sub>ᵀ s<sub>k</sub> &gt; 0, giving O(n²) superlinear steps.

*Makes the theorem clean to state or prove.* Rank \#3070. MSC 90C53 (Methods of quasi-Newton type), 90C30, 65K10. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For displacement s<sub>k</sub> = x<sub>k+1</sub> − x<sub>k</sub> and gradient change y<sub>k</sub> = ∇f(x<sub>k+1</sub>) − ∇f(x<sub>k</sub>), the BFGS quasi-Newton update sets B<sub>k+1</sub> = B<sub>k</sub> + (y<sub>k</sub> y<sub>k</sub>ᵀ)/(y<sub>k</sub>ᵀ s<sub>k</sub>) − (B<sub>k</sub> s<sub>k</sub> s<sub>k</sub>ᵀ B<sub>k</sub>)/(s<sub>k</sub>ᵀ B<sub>k</sub> s<sub>k</sub>) to satisfy the secant condition B<sub>k+1</sub> s<sub>k</sub> = y<sub>k</sub>.

**Problem.** Whenever B<sub>k</sub> is symmetric positive definite and the curvature condition y<sub>k</sub>ᵀ s<sub>k</sub> &gt; 0 holds, B<sub>k+1</sub> remains symmetric positive definite, gives a descent direction in O(n²) work via the inverse update, and converges superlinearly near smooth minima.

**How the definition helps.** Evaluating vᵀ B<sub>k+1</sub> v splits via Cauchy–Schwarz into a nonnegative term plus (vᵀ y<sub>k</sub>)² / (y<sub>k</sub>ᵀ s<sub>k</sub>), so positive curvature y<sub>k</sub>ᵀ s<sub>k</sub> &gt; 0 makes hereditary positive definiteness a two-line calculation (our own). Dennis–Moré characterization of asymptotic Hessian matching carries the superlinear convergence proof.

**Wikipedia:** [Broyden–Fletcher–Goldfarb–Shanno algorithm](https://en.wikipedia.org/wiki/Broyden%E2%80%93Fletcher%E2%80%93Goldfarb%E2%80%93Shanno_algorithm). It says: “Imposing the secant condition, B<sub>k+1</sub> s<sub>k</sub> = y<sub>k</sub>... we get the update equation of B<sub>k+1</sub>: B<sub>k+1</sub> = B<sub>k</sub> + (y<sub>k</sub> y<sub>k</sub>ᵀ)/(y<sub>k</sub>ᵀ s<sub>k</sub>) − (B<sub>k</sub> s<sub>k</sub> s<sub>k</sub>ᵀ B<sub>k</sub>ᵀ)/(s<sub>k</sub>ᵀ B<sub>k</sub> s<sub>k</sub>). Since the updates of the BFGS curvature matrix do not require matrix inversion, its computational complexity is only O(n²), compared to O(n³) in Newton's method.”

**Sources:**

- Broyden (1970); Fletcher (1970); Goldfarb (1970); Shanno (1970)
- Nocedal &amp; Wright, Numerical Optimization (2006)

### Vector lifting turns Max-Cut into a 0.878-approximate semidefinite program

**Remember:** Relaxing signs ±1 to unit vectors (PSD X<sub>ij</sub> = v<sub>i</sub>·v<sub>j</sub>) lets random hyperplane rounding achieve 0.878 of Max-Cut.

*Makes the theorem clean to state or prove.* Rank \#3713. MSC 90C59 (Approximation methods and heuristics in mathematical programming), 90C22. arXiv cs.DS, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Goemans–Williamson relaxation replaces binary signs x<sub>i</sub> ∈ {−1, 1} in Max-Cut by unit vectors v<sub>i</sub> ∈ S<sup>n−1</sup> (equivalently a positive semidefinite matrix X ≽ 0 with X<sub>ii</sub> = 1) maximizing ∑ w<sub>ij</sub>(1 − v<sub>i</sub>·v<sub>j</sub>)/2.

**Problem.** Rounding the SDP optimum by a uniformly random hyperplane through the origin produces a cut whose expected weight is at least α ≈ 0.87856 times the true maximum cut.

**How the definition helps.** A random hyperplane separates v<sub>i</sub> and v<sub>j</sub> with probability arccos(v<sub>i</sub>·v<sub>j</sub>)/π, whose ratio to the SDP edge contribution (1 − v<sub>i</sub>·v<sub>j</sub>)/2 is uniformly bounded below by min<sub>θ ∈ \[0, π\]</sub> (2θ / (π(1 − cos θ))) ≈ 0.87856 (our own). Linearity of expectation gives the global guarantee immediately.

**Wikipedia:** [Maximum cut](https://en.wikipedia.org/wiki/Maximum_cut). It says: “The polynomial-time approximation algorithm for Max-Cut with the best known approximation ratio is a method by Goemans and Williamson using a semidefinite program ... and randomized rounding. It achieves an approximation ratio α ≈ 0.878”

**Sources:**

- M. X. Goemans and D. P. Williamson, Improved Approximation Algorithms for Maximum Cut and Satisfiability Problems Using Semidefinite Programming (1995)

### Linear minimization oracles avoid projections and yield the Frank–Wolfe gap

**Remember:** Stepping toward argmin<sub>s∈D</sub> ⟨∇f(x<sub>k</sub>), s⟩ avoids projections and bounds suboptimality by ⟨∇f(x<sub>k</sub>), x<sub>k</sub> − s<sub>k</sub>⟩.

*True by definition.* Rank \#3779. MSC 90C52 (Methods of reduced gradient type), 90C25, 49M05. arXiv math.OC, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For smooth convex minimization on a compact convex set D, the Frank–Wolfe (conditional gradient) method finds s<sub>k</sub> ∈ argmin<sub>s∈D</sub> ⟨∇f(x<sub>k</sub>), s⟩, updates x<sub>k+1</sub> = (1 − γ<sub>k</sub>) x<sub>k</sub> + γ<sub>k</sub> s<sub>k</sub>, and defines the Frank–Wolfe gap g(x<sub>k</sub>) = ⟨∇f(x<sub>k</sub>), x<sub>k</sub> − s<sub>k</sub>⟩.

**Problem.** Every iterate stays feasible as a sparse convex combination of at most k + 1 extreme points of D, and for smooth convex f both suboptimality f(x<sub>k</sub>) − f(x\*) and the computable duality gap g(x<sub>k</sub>) converge at rate O(1/k).

**How the definition helps.** By convexity, f(x\*) ≥ f(x<sub>k</sub>) + ⟨∇f(x<sub>k</sub>), x\* − x<sub>k</sub>⟩ ≥ f(x<sub>k</sub>) − g(x<sub>k</sub>), so the linear-oracle subproblem automatically hands back a rigorous certificate of suboptimality (our own). Smoothness bounds quadratic overshoot along the segment from x<sub>k</sub> to s<sub>k</sub>, avoiding costly Euclidean projections onto polytopes or nuclear-norm balls.

**Wikipedia:** [Frank–Wolfe algorithm](https://en.wikipedia.org/wiki/Frank%E2%80%93Wolfe_algorithm). It says: “In each iteration, the Frank–Wolfe algorithm considers a linear approximation of the objective function, and moves towards a minimizer of this linear function (taken over the same domain). It has been shown that this corresponding duality gap, that is the difference between f(x<sub>k</sub>) and the lower bound l<sub>k</sub>, decreases with the same convergence rate, i.e. f(x<sub>k</sub>) − l<sub>k</sub> = O(1/k).”

**Sources:**

- Frank &amp; Wolfe, An Algorithm for Quadratic Programming, Naval Res. Logist. Quart. (1956)
- Jaggi, Revisiting Frank–Wolfe, ICML (2013)

### Quadratic constraint augmentation achieves exact constrained optima at finite penalty

**Remember:** Adding (ρ/2)‖c(x)‖² to the Lagrangian locally convexifies it, giving exact feasibility at finite penalty ρ.

*Makes the theorem clean to state or prove.* Rank \#3851. MSC 90C55 (Methods of successive quadratic programming type), 90C30, 49M29. arXiv math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For minimizing f(x) subject to c(x) = 0, the augmented Lagrangian combines the ordinary Lagrangian with a quadratic feasibility penalty: L\_ρ(x, λ) = f(x) + λᵀ c(x) + (ρ/2)‖c(x)‖² for finite penalty weight ρ &gt; 0.

**Problem.** Near a regular local minimizer x\* with multiplier λ\* satisfying second-order sufficiency, x\* is an unconstrained local minimizer of L\_ρ(·, λ\*) for every sufficiently large finite ρ, avoiding the ill-conditioning of pure penalty methods as ρ → ∞.

**How the definition helps.** At λ = λ\*, the linear term cancels the first-order constraint drift at x\*, while the quadratic augmentation lifts the Hessian along normal directions to positive definiteness at finite ρ (our own). Dual multiplier updates λ<sub>k+1</sub> = λ<sub>k</sub> + ρ c(x<sub>k+1</sub>) then equal proximal-point ascent on the smoothed dual function.

**Wikipedia:** [Augmented Lagrangian method](https://en.wikipedia.org/wiki/Augmented_Lagrangian_method). It says: “They have similarities to penalty methods in that they replace a constrained optimization problem by a series of unconstrained problems and add a penalty term to the objective, but the augmented Lagrangian method adds yet another term designed to mimic a Lagrange multiplier. Viewed differently, the unconstrained objective is the Lagrangian of the constrained problem, with an additional penalty term (the augmentation).”

**Sources:**

- Hestenes, Multiplier and Gradient Methods, JOTA (1969)
- Bertsekas, Constrained Optimization and Lagrange Multiplier Methods (1982)

### Replacing ℓ<sub>0</sub> sparsity with ℓ<sub>1</sub> turns sparse recovery into linear programming

**Remember:** Minimizing ‖x‖<sub>1</sub> under Ax = y splits x = u − v into an LP whose cross-polytope corners recover sparse signals.

*Makes the theorem clean to state or prove.* Rank \#3942. MSC 90C90 (Applications of mathematical programming), 90C05, 94A12. arXiv math.OC, stat.ML. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Basis pursuit replaces the NP-hard minimum-support problem min ‖x‖<sub>0</sub> subject to Ax = y (for underdetermined A) with its tightest convex relaxation on the unit ball: min ‖x‖<sub>1</sub> subject to Ax = y.

**Problem.** Basis pursuit is polynomially equivalent to a linear program and recovers the exact sparsest solution whenever A satisfies the null-space or restricted isometry property.

**How the definition helps.** Writing x = u − v with u, v ≥ 0 converts ‖x‖<sub>1</sub> = ∑ (u<sub>j</sub> + v<sub>j</sub>) directly into a linear objective, while the pointed axes of the ℓ<sub>1</sub> cross-polytope make affine subspaces hit sparse low-dimensional faces first (our own). Verifying exact recovery shifts the analytic load to coherence, null-space, or RIP bounds on A.

**Wikipedia:** [Basis pursuit](https://en.wikipedia.org/wiki/Basis_pursuit). It says: “Basis pursuit is the mathematical optimization problem of the form min<sub>x</sub> ‖x‖<sub>1</sub> subject to y = Ax... The version of basis pursuit that seeks to minimize the L<sub>0</sub> norm is NP-hard. Basis pursuit problems can be converted to linear programming problems in polynomial time and vice versa, making the two types of problems polynomially equivalent.”

**Sources:**

- Chen, Donoho &amp; Saunders, Atomic Decomposition by Basis Pursuit, SIAM J. Sci. Comput. (1998)

### Bregman divergence satisfies a Pythagorean law for non-Euclidean projections

**Remember:** The tangent gap D<sub>F</sub>(x, y) = F(x) − F(y) − ∇F(y)·(x − y) obeys a Pythagorean law that telescopes mirror descent.

*True by definition.* Rank \#4592. MSC 90C25 (Convex programming), 49M37, 65K10. arXiv math.OC, cs.LG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a differentiable strictly convex generator F, the Bregman divergence from y to x is D<sub>F</sub>(x, y) = F(x) − F(y) − ∇F(y)·(x − y), the error of F's first-order tangent approximation.

**Problem.** For any closed convex set W and Bregman projection p = P<sub>W</sub>(v) minimizing D<sub>F</sub>(a, v) over a ∈ W, the generalized Pythagorean inequality D<sub>F</sub>(a, v) ≥ D<sub>F</sub>(a, p) + D<sub>F</sub>(p, v) holds for all a ∈ W.

**How the definition helps.** Expanding the three terms gives the exact identity D<sub>F</sub>(a, v) − D<sub>F</sub>(a, p) − D<sub>F</sub>(p, v) = (∇F(p) − ∇F(v))·(a − p) (our own). First-order optimality of the projection p makes that inner product nonnegative, yielding the Pythagorean inequality in one step (our own).

**Wikipedia:** [Bregman divergence](https://en.wikipedia.org/wiki/Bregman_divergence). It says: “Generalized Pythagorean Theorem: For any v ∈ Ω, a ∈ W, D<sub>F</sub>(a, v) ≥ D<sub>F</sub>(a, P<sub>W</sub>(v)) + D<sub>F</sub>(P<sub>W</sub>(v), v).”

**Sources:**

- L. M. Bregman, The Relaxation Method of Finding the Common Point of Convex Sets (1967)

### Variational inequalities unify optimization and equilibrium as fixed points

**Remember:** F(x\*)·(y − x\*) ≥ 0 on K equals x\* = proj<sub>K</sub>(x\* − αF(x\*)), unifying convex optima, saddle points, and equilibria.

*Makes the theorem clean to state or prove.* Rank \#5342. MSC 90C33 (Complementarity and equilibrium problems and variational inequalities (finite dimensions) (aspects of mathematical programming)), 90C46, 47J20. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given a closed convex set K in ℝ<sup>n</sup> and a map F: K → ℝ<sup>n</sup>, the variational inequality VI(K, F) seeks x\* ∈ K such that F(x\*)·(y − x\*) ≥ 0 for every y ∈ K.

**Problem.** A point x\* solves VI(K, F) if and only if x\* = proj<sub>K</sub>(x\* − αF(x\*)) for any α &gt; 0; this recovers constrained convex optimality (F = ∇f), saddle points, and Nash/Wardrop equilibria in one equation.

**How the definition helps.** By the normal inequality characterizing metric projection, x\* = proj<sub>K</sub>(x\* − αF(x\*)) holds iff ((x\* − αF(x\*)) − x\*)·(y − x\*) ≤ 0 for all y ∈ K, which after dividing by α &gt; 0 is literally VI(K, F) (our own). Existence and convergence then move to fixed-point and monotonicity properties of F.

**Wikipedia:** [Variational inequality](https://en.wikipedia.org/wiki/Variational_inequality). It says: “a variational inequality is an inequality involving a functional, which has to be solved for all possible values of a given variable, belonging usually to a convex set.”

**Sources:**

- F. Facchinei and J.-S. Pang, Finite-Dimensional Variational Inequalities and Complementarity Problems (2003)

### Total dual integrality forces every vertex of an integer-RHS polytope integral

**Remember:** Integer dual optima for every integer objective make strong duality force integer maxima and an integral polyhedron.

*Makes the theorem clean to state or prove.* Rank \#5417. MSC 90C10 (Integer programming), 90C46. arXiv math.OC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A rational system Ax ≤ b is totally dual integral if the following holds for every integer vector c with finite maximum of c·x. The dual problem, minimizing b·y over y ≥ 0 with Aᵀy = c, has an integer optimal solution.

**Problem.** If a totally dual integral system has integer bounds b, its feasible region is the convex hull of its integer points.

**How the definition helps.** By linear programming duality each finite maximum equals b·y, which is an integer when b and y are integer (our own). A theorem of Edmonds and Giles then does the work (our own). It says that a rational polyhedron whose finite maxima of integer objectives are all integers is the convex hull of its integer points (our own).

**Wikipedia:** [Total dual integrality](https://en.wikipedia.org/wiki/Total_dual_integrality). It says: “there is an integer optimal dual solution.”

**Sources:**

- [Giles and Pulleyblank, Total dual integrality and integer polyhedra (1979)](https://doi.org/10.1016/0024-3795(79)90018-1)

### Rockafellar–Uryasev's variational formula makes tail-risk minimization convex

**Remember:** CVaR\_α(L) = min\_γ { γ + 𝔼\[(L − γ)\_+\]/(1 − α) } bypasses quantiles and makes tail-risk optimization convex or linear.

*True by definition.* Rank \#5492. MSC 90C15 (Stochastic programming), 90C25. arXiv math.OC, q-fin.RM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a loss L(w, ξ) and confidence level α ∈ (0, 1), the Rockafellar–Uryasev auxiliary function is F\_α(w, γ) = γ + (1/(1 − α)) 𝔼\[max(L(w, ξ) − γ, 0)\].

**Problem.** Minimizing F\_α(w, γ) jointly over (w, γ) directly minimizes Conditional Value-at-Risk (expected shortfall), stays convex whenever L(w, ξ) is convex in w, and becomes a linear program on finite scenarios.

**How the definition helps.** The right-derivative of F\_α in γ vanishes precisely at the α-quantile VaR\_α, where F\_α equals CVaR\_α (our own). Because (L − γ)\_+ is convex in (w, γ) and linearizable with slack variables z<sub>k</sub> ≥ L<sub>k</sub> − γ, joint minimization skips computing nonconvex VaR altogether (our own).

**Wikipedia:** [Expected shortfall](https://en.wikipedia.org/wiki/Expected_shortfall). It says: “The key contribution of Rockafellar and Uryasev in their 2000 paper is to introduce the auxiliary function F\_α(w, γ) for the expected shortfall ... it is possible to transform the problem into a linear program and find the global solution.”

**Sources:**

- R. T. Rockafellar and S. Uryasev, Optimization of Conditional Value-at-Risk (2000)

### Limsup moving quotients extend derivatives and Fermat's rule to Lipschitz maps

**Remember:** Moving limsup f°(x,v) is sublinear, yielding a nonempty convex Clarke subdifferential ∂°f(x) with 0 at minima.

*Makes the theorem clean to state or prove.* Rank \#6020. MSC 90C56 (Derivative-free methods and methods using generalized derivatives), 49J52. arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a locally Lipschitz function f: ℝ<sup>n</sup> → ℝ, the Clarke generalized directional derivative is f°(x, v) = limsup<sub>y→x, h↓0</sub> (f(y + hv) − f(y))/h, and the Clarke generalized gradient is ∂°f(x) = {ξ ∈ ℝ<sup>n</sup> : ⟨ξ, v⟩ ≤ f°(x, v) for all v}.

**Problem.** At every point x, ∂°f(x) is a nonempty compact convex set coinciding with the gradient when f is C¹ and with the convex subdifferential when f is convex, and every local minimizer satisfies Fermat's condition 0 ∈ ∂°f(x\*).

**How the definition helps.** Letting the basepoint y vary near x makes f°(x, v) subadditive and positively homogeneous in v, so Hahn–Banach guarantees a nonempty supporting set ∂°f(x) (our own). At a local minimizer f(x\* + hv) ≥ f(x\*) forces f°(x\*, v) ≥ 0 for all v, which is literally 0 ∈ ∂°f(x\*); calculus rules for compositions use Rademacher's almost-everywhere differentiability theorem.

**Wikipedia:** [Clarke generalized derivative](https://en.wikipedia.org/wiki/Clarke_generalized_derivative). It says: “For a locally Lipschitz continuous function f: ℝ<sup>n</sup> → ℝ, the Clarke generalized directional derivative of f at x ∈ ℝ<sup>n</sup> in the direction v ∈ ℝ<sup>n</sup> is defined as f°(x, v) = lim sup<sub>y→x, h↓0</sub> (f(y + hv) − f(y))/h. Then, using the above definition of f°, the Clarke generalized gradient of f at x (also called the Clarke subdifferential) is given as ∂°f(x) := {ξ ∈ ℝ<sup>n</sup> : ⟨ξ, v⟩ ≤ f°(x, v), ∀v ∈ ℝ<sup>n}</sup>.”

**Sources:**

- Clarke, Generalized Gradients and Applications, Trans. AMS (1975)
- Clarke, Optimization and Nonsmooth Analysis (1990)

### The Moreau envelope smooths any convex function while keeping all minimizers

**Remember:** Minimizing f(y) + ‖x − y‖²/(2λ) creates a 1/λ-smooth convex surrogate with the exact same global minimizers as f.

*True by definition.* Rank \#6764. MSC 90C25 (Convex programming), 49J52. arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a proper closed convex function f and λ &gt; 0, the Moreau envelope (Moreau–Yosida regularization) is M<sub>λf</sub>(x) = inf<sub>y</sub> (f(y) + ‖x − y‖²/(2λ)).

**Problem.** Even when f is nondifferentiable, M<sub>λf</sub> is convex and continuously differentiable with 1/λ-Lipschitz gradient (x − prox<sub>λf</sub>(x))/λ, and has the exact same global minimizers and minimum value as f.

**How the definition helps.** Adding ‖x − y‖²/(2λ) ≥ 0 cannot lower the global minimum and attains it precisely at y = x for minimizers of f (our own). Taking the infimal convolution with a quadratic automatically makes the conjugate strongly convex, giving the smooth gradient formula (x − prox<sub>λf</sub>(x))/λ (our own).

**Wikipedia:** [Moreau envelope](https://en.wikipedia.org/wiki/Moreau_envelope). It says: “minimizing over Mf and minimizing over f are equivalent problems in the sense that the sets of minimizers of f and Mf are the same. However, first-order optimization algorithms can be directly applied to Mf, since f may be non-differentiable while Mf is always continuously differentiable.”

**Sources:**

- J.-J. Moreau, Proximité et dualité dans un espace hilbertien (1965)

### The Polyak–Łojasiewicz inequality gives linear convergence without convexity

**Remember:** ‖∇f(x)‖² ≥ 2μ(f(x) − f\*) makes every stationary point global and contracts gradient descent by (1 − μ/L) per step.

*True by definition.* Rank \#6842. MSC 90C25 (Convex programming), 90C26. arXiv math.OC, cs.LG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A differentiable function f with minimum value f\* satisfies the μ-Polyak–Łojasiewicz (PL) inequality (μ &gt; 0) if ‖∇f(x)‖²/2 ≥ μ(f(x) − f\*) for every x.

**Problem.** If f is L-smooth and satisfies the μ-PL inequality, every stationary point is a global minimum and gradient descent with step 1/L converges linearly: f(x<sub>k</sub>) − f\* ≤ (1 − μ/L)<sup>k</sup> (f(x<sub>0</sub>) − f\*), even when f is nonconvex.

**How the definition helps.** Plugging the PL lower bound ‖∇f(x<sub>k</sub>)‖² ≥ 2μ(f(x<sub>k</sub>) − f\*) straight into the L-smooth descent guarantee f(x<sub>k+1</sub>) ≤ f(x<sub>k</sub>) − ‖∇f(x<sub>k</sub>)‖²/(2L) gives the geometric contraction in a single line (our own). Verifying PL on structured nonconvex models is where the analysis moves.

**Wikipedia:** [Łojasiewicz inequality](https://en.wikipedia.org/wiki/%C5%81ojasiewicz_inequality). It says: “f is μ-PL (where "PL" means "Polyak-Łojasiewicz") iff (1/2)‖∇f(x)‖² ≥ μ(f(x) − f(x\*)), ∀x”

**Sources:**

- B. T. Polyak, Gradient Methods for the Minimisation of Functionals (1963)
- H. Karimi, J. Nutini, and M. Schmidt, Linear Convergence of Gradient and Proximal-Gradient Methods Under the Polyak–Łojasiewicz Condition (2016)

### Support functions turn robust uncertainty sets into tractable conic counterparts

**Remember:** Enforcing a·x ≤ b for all a ∈ U dualizes sup<sub>a ∈ U</sub> a·x into a single finite linear or second-order cone constraint.

*Makes the theorem clean to state or prove.* Rank \#7783. MSC 90C17 (Robustness in mathematical programming), 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The robust counterpart of an uncertain linear constraint a·x ≤ b over a compact uncertainty set U replaces infinitely many constraints with the single worst-case inequality sup<sub>a ∈ U</sub> a·x ≤ b.

**Problem.** For polyhedral U the robust counterpart reduces to a finite linear program, and for ellipsoidal U = {ā + P u : ‖u‖<sub>2</sub> ≤ 1} it reduces to the single second-order cone constraint ā·x + ‖Pᵀx‖<sub>2</sub> ≤ b.

**How the definition helps.** By Cauchy–Schwarz, sup<sub>‖u‖<sub>2</sub> ≤ 1</sub> (ā + Pu)·x = ā·x + ‖Pᵀx‖<sub>2</sub> in one step, and for polyhedral U strong LP duality replaces the inner max by a finite dual system (our own). Tractability thus hinges on choosing a conic-representable uncertainty set U.

**Wikipedia:** [Robust optimization](https://en.wikipedia.org/wiki/Robust_optimization), [Support function](https://en.wikipedia.org/wiki/Support_function). It says: “The solution method to many robust program involves creating a deterministic equivalent, called the robust counterpart. The practical difficulty of a robust program depends on if its robust counterpart is computationally tractable.”

**Sources:**

- A. Ben-Tal and A. Nemirovski, Robust Convex Optimization (1998)
- A. Ben-Tal, L. El Ghaoui, and A. Nemirovski, Robust Optimization (2009)

### Multilinear representation makes submodular Boolean minimization polynomial

**Remember:** Pseudo-Boolean maps are unique multilinear polynomials; submodular ones minimize in P (via min-cut when quadratic).

*Makes the theorem clean to state or prove.* Rank \#7856. MSC 90C09 (Boolean programming), 90C27. arXiv math.OC, cs.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A pseudo-Boolean function f: {0,1}<sup>n</sup> → ℝ admits a unique multilinear polynomial representation f(x) = a + ∑ a<sub>i</sub> x<sub>i</sub> + ∑<sub>i&lt;j</sub> a<sub>ij</sub> x<sub>i</sub> x<sub>j</sub> + ⋯ (using x<sub>i</sub>² = x<sub>i</sub>). It is submodular if f(x) + f(y) ≥ f(x ∧ y) + f(x ∨ y) for all x, y ∈ {0,1}<sup>n</sup>.

**Problem.** While general pseudo-Boolean minimization is NP-hard, every submodular pseudo-Boolean function can be minimized in polynomial time, and quadratic submodular ones (all a<sub>ij</sub> ≤ 0) reduce directly to s–t minimum cut.

**How the definition helps.** Idempotence x<sub>i</sub>² = x<sub>i</sub> eliminates higher powers so coefficients uniquely expose pairwise interactions, with negative quadratic coefficients a<sub>ij</sub> ≤ 0 matching nonnegative cut capacities on directed arcs (our own). For general submodular functions, polynomial solvability rests on the Lovász extension or combinatorial push–relabel algorithms (Schrijver; Iwata–Fleischer–Fujishige).

**Wikipedia:** [Pseudo-Boolean function](https://en.wikipedia.org/wiki/Pseudo-Boolean_function). It says: “Any pseudo-Boolean function can be written uniquely as a multi-linear polynomial: f(x) = a + ∑<sub>i</sub> a<sub>i</sub> x<sub>i</sub> + ∑<sub>i&lt;j</sub> a<sub>ij</sub> x<sub>i</sub> x<sub>j</sub> + ∑<sub>i&lt;j&lt;k</sub> a<sub>ijk</sub> x<sub>i</sub> x<sub>j</sub> x<sub>k</sub> + … The submodular set functions can be viewed as a special class of pseudo-Boolean functions, which is equivalent to the condition f(x) + f(y) ≥ f(x ∧ y) + f(x ∨ y), ∀x, y ∈ B<sup>n</sup>. This is an important class of pseudo-boolean functions, because they can be minimized in polynomial time.”

**Sources:**

- Boros &amp; Hammer, Pseudo-Boolean Optimization, Discrete Appl. Math. (2002)

### Maximal monotonicity makes resolvents single-valued and firmly nonexpansive

**Remember:** An inextensible monotone graph makes the resolvent (I + λT)⁻¹ everywhere single-valued and firmly nonexpansive.

*Rules out counterexamples.* Rank \#8590. MSC 90C33 (Complementarity and equilibrium problems and variational inequalities (finite dimensions) (aspects of mathematical programming)), 90C25, 47H05. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set-valued operator T on a Hilbert space is monotone if ⟨u − v, x − y⟩ ≥ 0 whenever u ∈ T(x) and v ∈ T(y), and maximal monotone if its graph is not properly contained in any larger monotone graph.

**Problem.** For a maximal monotone operator T and λ &gt; 0, the resolvent J\_λ = (I + λT)⁻¹ is defined everywhere, single-valued, and firmly nonexpansive (Minty's theorem), unifying proximal point and operator-splitting algorithms.

**How the definition helps.** Monotonicity alone immediately forces ⟨J\_λ(a) − J\_λ(b), a − b⟩ ≥ ‖J\_λ(a) − J\_λ(b)‖², proving single-valuedness and firm nonexpansiveness in two lines (our own). Maximality is the exact closure condition ensuring I + λT is surjective onto the whole space (Minty's theorem).

**Wikipedia:** [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function). It says: “G is said to be maximal monotone if it is maximal among all monotone sets in the sense of set inclusion. The graph of a monotone operator G(T) is a monotone set. A monotone operator is said to be maximal monotone if its graph is a maximal monotone set.”

**Sources:**

- G. J. Minty, Monotone (Nonlinear) Operators in Hilbert Space (1962)
- H. H. Bauschke and P. L. Combettes, Convex Analysis and Monotone Operator Theory in Hilbert Spaces (2011)

### Closed conic images make Farkas infeasibility certificates exact

**Remember:** When the cone image A(K) is closed, any infeasible b sits at positive distance and admits a separating certificate.

*Rules out counterexamples.* Rank \#9686. MSC 90C46 (Optimality conditions and duality in mathematical programming). arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A conic linear system asks for x in a nonempty convex cone K, in finite dimensions, with Ax = b. It is solvable exactly when b lies in the image cone A(K), the set of all Ax with x in K.

**Problem.** If A(K) is closed and b lies outside it, there is a certificate of infeasibility. This is a linear functional that is nonnegative on A(K) and negative at b.

**How the definition helps.** A closed convex cone lies at positive distance from every point outside it, so a functional strictly separates b from A(K) and is the certificate. Our own example sends a 2 × 2 positive semidefinite matrix to its upper-left and off-diagonal entries. Then (ε, 1) is in the image for every ε &gt; 0, but (0, 1) is not. Since (0, 1) is a limit of image points, no continuous certificate exists for it.

**Wikipedia:** [Farkas' lemma](https://en.wikipedia.org/wiki/Farkas%27_lemma). It says: “The closedness condition is necessary”

**Sources:** none listed.

### The S-lemma turns nonconvex quadratic containment into one linear multiplier

**Remember:** With strict feasibility, q<sub>1</sub> ≤ 0 implies q<sub>2</sub> ≤ 0 iff some λ ≥ 0 makes q<sub>2</sub> − λq<sub>1</sub> ≤ 0 globally, yielding an LMI.

*Rules out counterexamples.* Rank \#9760. MSC 90C20 (Quadratic programming), 90C22. arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given two (possibly nonconvex) quadratic functions q<sub>1</sub>, q<sub>2</sub> on ℝ<sup>n</sup>, the S-procedure asks for a scalar λ ≥ 0 such that q<sub>2</sub>(x) − λ q<sub>1</sub>(x) ≤ 0 for all x ∈ ℝ<sup>n</sup> (a single linear matrix inequality in λ).

**Problem.** If there exists x<sub>0</sub> with q<sub>1</sub>(x<sub>0</sub>) &lt; 0, then q<sub>1</sub>(x) ≤ 0 implies q<sub>2</sub>(x) ≤ 0 for all x if and only if some λ ≥ 0 satisfies q<sub>2</sub>(x) − λ q<sub>1</sub>(x) ≤ 0 everywhere (Yakubovich's S-lemma).

**How the definition helps.** Sufficiency is one line since λ ≥ 0 and q<sub>1</sub>(x) ≤ 0 give q<sub>2</sub>(x) ≤ λq<sub>1</sub>(x) ≤ 0 (our own). Remarkably, strong duality holds without convexity of q<sub>1</sub> or q<sub>2</sub> (via Brickman–Dines convexity of the joint image of two quadratic forms), reducing trust-region and quadratic containment to an SDP.

**Wikipedia:** [S-procedure](https://en.wikipedia.org/wiki/S-procedure). It says: “The S-procedure or S-lemma is a mathematical result that gives conditions under which a particular quadratic inequality is a consequence of another quadratic inequality.”

**Sources:**

- I. Pólik and T. Terlaky, A Survey of the S-Lemma (2007)
- V. A. Yakubovich, S-Procedure in Nonlinear Control Theory (1971)

### Expected second-stage recourse keeps two-stage stochastic LPs convex

**Remember:** Optimal linear recourse Q(x, ξ) is convex in first-stage x per scenario, keeping expected recourse convex.

*True by definition.* Rank \#9833. MSC 90C15 (Stochastic programming), 90C05. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a two-stage stochastic linear program, a first-stage decision x is chosen before random data ξ is observed, incurring c·x plus expected optimal second-stage recourse 𝔼\[Q(x, ξ)\], where Q(x, ξ) = inf<sub>y</sub> { q(ξ)·y : W y = h(ξ) − T(ξ)x, y ≥ 0 }.

**Problem.** The recourse value Q(x, ξ) is convex in x for each scenario ξ, so 𝔼\[Q(x, ξ)\] is convex; for finitely many scenarios the problem becomes a single deterministic-equivalent linear program.

**How the definition helps.** By LP duality, Q(x, ξ) = sup\_π π·(h(ξ) − T(ξ)x) is a pointwise supremum of affine functions of x, hence convex, and averaging nonnegative weights preserves convexity (our own). Evaluating high-dimensional expectations then moves to scenario trees or sample averages.

**Wikipedia:** [Stochastic programming](https://en.wikipedia.org/wiki/Stochastic_programming). It says: “With a finite number of scenarios, two-stage stochastic linear programs can be modelled as large linear programming problems. This formulation is often called the deterministic equivalent linear program”

**Sources:**

- J. R. Birge and F. Louveaux, Introduction to Stochastic Programming (2011)
- G. B. Dantzig, Linear Programming under Uncertainty (1955)

### Positive spanning bases guarantee descent directions without computing gradients

**Remember:** Polling a positive basis of ℝ<sup>n</sup> ensures a direction with ⟨∇f, d⟩ &lt; 0 when ∇f ≠ 0, proving stationarity.

*Rules out counterexamples.* Rank \#9901. MSC 90C56 (Derivative-free methods and methods using generalized derivatives), 90C30. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A positive spanning set (positive basis when minimal, having n + 1 to 2n vectors) in ℝ<sup>n</sup> is a finite set of directions whose nonnegative linear combinations span all of ℝ<sup>n</sup>. Pattern (direct) search polls along a positive basis and shrinks the step size when no poll point improves f.

**Problem.** On a continuously differentiable function with bounded level sets, polling along positive bases guarantees a subsequence of unsuccessful poll centers converges to a stationary point ∇f(x\*) = 0 without ever evaluating a derivative.

**How the definition helps.** If ∇f(x) ≠ 0, writing −∇f(x) as a nonnegative combination of positive-basis vectors forces at least one direction d to satisfy ⟨∇f(x), d⟩ &lt; 0 (our own). Hence an unsuccessful poll of step length Δ bounds ‖∇f(x)‖ = O(Δ), whereas heuristic search without positive spanning (such as Nelder–Mead) can stall at non-stationary points.

**Wikipedia:** [Pattern search (optimization)](https://en.wikipedia.org/wiki/Pattern_search_%28optimization%29). It says: “Pattern search (also known as direct search, derivative-free search, or black-box search) is a family of numerical optimization methods that does not require a gradient. Convergence is a pattern search method proposed by Yu, who proved that it converges using the theory of positive bases. Later, Torczon, Lagarias and co-authors used positive-basis techniques to prove the convergence of another pattern-search method.”

**Sources:**

- Torczon, On the Convergence of Pattern Search Algorithms, SIAM J. Optim. (1997)
- Conn, Scheinberg &amp; Vicente, Introduction to Derivative-Free Optimization (2009)

### Max-additive possibility axioms reduce uncertain events to singleton maxima

**Remember:** Max-additivity Π(U ∪ V) = max(Π(U), Π(V)) reduces every event to singleton maxima, turning fuzzy constraints crisp.

*True by definition.* Rank \#11720. MSC 90C70 (Fuzzy and other nonstochastic uncertainty mathematical programming), 90C29. arXiv math.OC, cs.AI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a finite universe Ω, a possibility measure Π: 2<sup>Ω</sup> → \[0, 1\] satisfies Π(∅) = 0, Π(Ω) = 1, and max-additivity Π(U ∪ V) = max(Π(U), Π(V)), with dual necessity N(U) = 1 − Π(Ω \\ U).

**Problem.** Every possibility measure is uniquely determined by its singleton distribution π(ω) = Π({ω}) via Π(U) = max<sub>ω∈U</sub> π(ω), reducing possibilistic and fuzzy-chance constraints directly to crisp level-set inequalities.

**How the definition helps.** Iterating the max-union axiom over the elements of U yields Π(U) = max<sub>ω∈U</sub> π(ω) immediately, so requiring Π(g(x, ω) ≤ 0) ≥ α or N(g(x, ω) ≤ 0) ≥ α collapses to testing g on a single crisp α-level set of π (our own). This trades stochastic averaging for worst-case/best-case idempotent algebra.

**Wikipedia:** [Possibility theory](https://en.wikipedia.org/wiki/Possibility_theory). It says: “A possibility measure is a function Π from 2<sup>Ω</sup> to \[0, 1\] such that: Axiom 1: Π(∅) = 0, Axiom 2: Π(Ω) = 1, Axiom 3: Π(U ∪ V) = max(Π(U), Π(V)) for any disjoint subsets U and V. It follows that, like probability on finite probability spaces, the possibility measure is determined by its behavior on singletons: Π(U) = max<sub>ω∈U</sub> Π({ω}).”

**Sources:**

- Zadeh, Fuzzy Sets as a Basis for a Theory of Possibility, Fuzzy Sets and Systems (1978)
- Dubois &amp; Prade, Possibility Theory (1988)

### The lower convex envelope convexifies an objective without changing its infimum

**Remember:** The supremum of all convex underestimators of f is convex and shares the exact same global infimum and minimizers.

*True by definition.* Rank \#12092. MSC 90C26 (Nonconvex programming, global optimization), 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The lower convex envelope f̆ of a real function f on a convex set is the pointwise supremum of all convex functions g satisfying g ≤ f everywhere.

**Problem.** The global infimum of f equals the global infimum of its convex function f̆, and every global minimizer of f is a global minimizer of f̆.

**How the definition helps.** The constant function inf f is convex and lies below f, so inf f ≤ f̆(x) ≤ f(x) for every x (our own). Taking infima immediately forces equality and shows any minimizer of f minimizes f̆; constructing f̆ explicitly is where the hard work lives.

**Wikipedia:** [Lower convex envelope](https://en.wikipedia.org/wiki/Lower_convex_envelope). It says: “the lower convex envelope f̆ of a real-valued function f defined on a vector space V is defined pointwise as the supremum of all convex functions that lie under that function”

**Sources:**

- J.-B. Hiriart-Urruty and C. Lemaréchal, Fundamentals of Convex Analysis (2001)

### Recession directions characterize compact convex minimizer sets

**Remember:** Positive asymptotic slope along every feasible ray rules out unbounded sublevel sets, forcing compact minimizer sets.

*Makes the theorem clean to state or prove.* Rank \#12300. MSC 90C25 (Convex programming), 49J53. arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a finite convex cost f, the recession cost in direction d is the limit of (f(x + td) − f(x))/t as t grows, the cost's eventual slope along d. A recession direction of the feasible set is one in which every ray from a feasible point stays feasible.

**Problem.** Minimize a finite convex cost on Euclidean space over a nonempty closed convex set. The minimizer set is nonempty and compact exactly when the recession cost is positive in every nonzero recession direction.

**How the definition helps.** A nonempty closed convex sublevel set is unbounded exactly when it contains a ray, whose direction is a feasible recession direction with nonpositive recession cost (our own). So positivity makes every nonempty sublevel set compact, and continuity gives a nonempty compact minimizer set (our own). Conversely, a nonpositive recession cost keeps the whole feasible ray from a minimizer at the minimum (our own).

**Paper or page:** [Weak sharp minima at infinity and solution stability in mathematical programming via asymptotic analysis](https://arxiv.org/abs/2410.04695). It says: “is nonempty and compact.”

**Sources:** none listed.

### Positive principal minors characterize uniquely solvable linear complementarity

**Remember:** Every principal minor of M being positive (a P-matrix) is necessary and sufficient for LCP(M, q) to solve uniquely.

*Rules out counterexamples.* Rank \#12507. MSC 90C33 (Complementarity and equilibrium problems and variational inequalities (finite dimensions) (aspects of mathematical programming)). arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square matrix M is a P-matrix if every principal minor of M is strictly positive. The linear complementarity problem LCP(M, q) seeks z ≥ 0 with w = Mz + q ≥ 0 and w·z = 0.

**Problem.** LCP(M, q) has a unique solution for every vector q ∈ ℝ<sup>n</sup> if and only if M is a P-matrix (Samelson–Thrall–Wesler theorem).

**How the definition helps.** A P-matrix cannot reverse the sign of every coordinate of a nonzero vector (x<sub>i</sub> (Mx)<sub>i</sub> ≤ 0 for all i forces x = 0), which immediately rules out two distinct solutions z<sub>1</sub> ≠ z<sub>2</sub> since (z<sub>1</sub> − z<sub>2</sub>)<sub>i</sub> (M(z<sub>1</sub> − z<sub>2</sub>))<sub>i</sub> ≤ 0 (our own). Showing existence for all q uses complementary-cone degree theory.

**Wikipedia:** [P-matrix](https://en.wikipedia.org/wiki/P-matrix), [Linear complementarity problem](https://en.wikipedia.org/wiki/Linear_complementarity_problem). It says: “The linear complementarity problem LCP(M, q) has a unique solution for every vector q if and only if M is a P-matrix.”

**Sources:**

- R. W. Cottle, J.-S. Pang, and R. E. Stone, The Linear Complementarity Problem (1992)
- H. Samelson, R. M. Thrall, and O. Wesler, A Partition Theorem for Euclidean n-Space (1958)

### Pseudoconvexity makes every stationary point a global minimum

**Remember:** Strictly negative directional derivatives toward lower points rule out flat inflection traps, making ∇f = 0 global.

*Rules out counterexamples.* Rank \#13074. MSC 90C26 (Nonconvex programming, global optimization). arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A differentiable function on a convex domain is pseudoconvex if, at each point, the directional derivative toward any point of lower value is strictly negative.

**Problem.** Every point with zero gradient is a global minimizer of a differentiable pseudoconvex function on a convex domain.

**How the definition helps.** At a point with zero gradient every directional derivative is zero, so no point can have a lower value (our own). In our own example, x³ is quasiconvex, with convex sets below each level, and has zero derivative at zero, yet takes lower values. The work is verifying the strict derivative condition for the given function.

**Paper or page:** [A Refined Proximal Algorithm for Nonconvex Multiobjective Optimization in Hilbert Spaces](https://arxiv.org/abs/2403.09922v1). It says: “If x ∈ Ω is a Pareto critical point of F in Ω, then it is a weak Pareto solution of F in Ω.”

**Sources:**

- [G. C. Bento, J. X. Cruz Neto, J. O. Lopes, B. S. Mordukhovich, P. R. Silva Filho, A Refined Proximal Algorithm for Nonconvex Multiobjective Optimization in Hilbert Spaces](https://arxiv.org/abs/2403.09922v1)

### Closing the characteristic cone captures semi-infinite linear consequences

**Remember:** Closing the cone of nonnegative constraint combinations (a, b) and (0, −1) captures all consequences of an infinite LP.

*Rules out counterexamples.* Rank \#13344. MSC 90C34 (Semi-infinite programming), 90C46. arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a system of linear constraints a·x ≥ b, possibly infinitely many, code each constraint as the pair (a, b). The characteristic cone consists of all finite nonnegative combinations of these pairs and the pair (0, −1), which codes 0 ≥ −1. The closed cone is its closure, so it also holds limits of combined inequalities.

**Problem.** For a consistent system of linear constraints in finitely many variables, an inequality a·x ≥ b follows from the system exactly when its pair lies in the closed cone.

**How the definition helps.** Every pair in the closed cone gives an inequality that holds at each feasible point, because valid inequalities survive nonnegative combinations and limits. For the converse, the extended Farkas lemma gives a feasible point that violates any inequality whose pair lies outside the cone. In our own example, x ≥ −1/n for all positive integers n implies x ≥ 0, whose pair (1, 0) is only a limit of the pairs (1, −1/n).

**Paper or page:** [On the Polyhedrality of the Chvatal-Gomory Closure](https://arxiv.org/abs/2106.00295v1). It says: “The inequality ax ≥ b is a consequence of the consistent system”

**Sources:** none listed.

### Worst-coordinate shortfall tests dominance on nonconvex Pareto fronts

**Remember:** Min<sub>a ∈ A</sub> max<sub>i</sub>(y<sub>i</sub> − a<sub>i</sub>) is nonpositive iff some attainable point dominates target y, without convexity.

*True by definition.* Rank \#13406. MSC 90C29 (Multi-objective and goal programming), 90C17. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The score of a target y measures how far the best attainable vector falls short of y in its worst coordinate. For a nonempty compact set A of attainable vectors, it is the minimum over a in A of the largest coordinate of y − a.

**Problem.** Some attainable vector matches or exceeds every target coordinate exactly when the score is nonpositive. Changing the target changes its score by at most the largest absolute coordinate change.

**How the definition helps.** A nonpositive score means that some candidate falls short in no coordinate, so it covers every coordinate at once (our own). Compactness and continuity of the maximum give a minimizing candidate (our own). Using a minimizer for one target as a candidate for the other proves the change bound (our own).

**Paper or page:** [Set-based Robust Optimization of Uncertain Multiobjective Problems via Epigraphical Reformulations](https://arxiv.org/abs/2212.14018v1). It says: “A − ℝᵐ₊ = {y ∈ ℝᵐ \| ψₐ(y) ≤ 0}”

**Sources:**

- [Set-based Robust Optimization of Uncertain Multiobjective Problems via Epigraphical Reformulations](https://arxiv.org/abs/2212.14018v1)

### Self-concordance makes Newton's method affine-invariant on general cones

**Remember:** \|g'''\| ≤ M g''<sup>(3/2)</sup> along every line uses the intrinsic Hessian metric, giving affine-invariant polytime barriers.

*True by definition.* Rank \#2652. MSC 90C51 (Interior-point methods), 90C25, 65K10. arXiv math.OC. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A convex, three times continuously differentiable f on an open convex set is self-concordant with constant M ≥ 0 if the following holds. For every point x and direction h, the function g(t) = f(x + th) satisfies \|g‴(0)\| ≤ M g″(0)³ᐟ². So the second derivative along each line bounds the third derivative along that line.

**Problem.** Substituting Ax + b for the argument of a self-concordant function preserves the same constant on the nonempty domain of the new function.

**How the definition helps.** The definition looks only at lines, and an affine substitution sends lines to lines (our own). The line through x in direction h becomes the line through Ax + b in direction Ah, so the same bound holds with the same M (our own).

**Wikipedia:** [Self-concordant function](https://en.wikipedia.org/wiki/Self-concordant_function). It says: “The authors note that the right hand side can be made also invariant if we replace the Euclidean metric by the scalar product defined by the Hessian of f”

**Sources:**

- [Yurii Nesterov and Arkadii Nemirovskii, Interior-Point Polynomial Algorithms in Convex Programming, SIAM (1994)](https://doi.org/10.1137/1.9781611970791)

### Sum-of-squares certificates turn polynomial nonnegativity into SDPs

**Remember:** p(x) = z(x)ᵀQz(x) with Q ≽ 0 certifies polynomial nonnegativity by an SDP, powering Lasserre's relaxation hierarchy.

*Makes the theorem clean to state or prove.* Rank \#4976. MSC 90C23 (Polynomial optimization), 90C22, 14Q30. arXiv math.OC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A multivariate polynomial p(x) of degree 2d is a sum of squares (SOS) if p(x) = ∑<sub>k</sub> q<sub>k</sub>(x)² for polynomials q<sub>k</sub> of degree at most d.

**Problem.** A polynomial p is SOS if and only if p(x) = z(x)ᵀ Q z(x) for some positive semidefinite Gram matrix Q ≽ 0 (where z lists monomials of degree ≤ d), turning SOS optimization into a tractable semidefinite program.

**How the definition helps.** Factoring Q = Rᵀ R immediately writes zᵀQz = ‖Rz‖² as a sum of squares, and conversely stacking the coefficients of each q<sub>k</sub> builds Q ≽ 0 (our own). Equating polynomial coefficients imposes linear constraints on Q, converting nonconvex polynomial bounds into SDPs.

**Wikipedia:** [Sum-of-squares optimization](https://en.wikipedia.org/wiki/Sum-of-squares_optimization). It says: “An important fact is that p is SOS if and only if there exists a symmetric and positive-semidefinite matrix Q such that p(x) = z(x)ᵀ Q z(x).”

**Sources:**

- J. B. Lasserre, Global Optimization with Polynomials and the Problem of Moments (2001)
- P. A. Parrilo, Semidefinite Programming Relaxations for Semialgebraic Problems (2003)

### Extended formulations compress exponential facets via higher-dimensional lifts

**Remember:** Projecting a higher-dimensional polytope Q onto P replaces optimizing over P with an LP having only Q's facets.

*Makes the theorem clean to state or prove.* Rank \#11245. MSC 90C57 (Polyhedral combinatorics, branch-and-bound, branch-and-cut), 90C05. arXiv math.CO, math.OC. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** An extended formulation of a polytope P is a higher-dimensional polytope Q with a linear projection π(Q) = P; the extension complexity of P is the minimum number of facets of any such Q.

**Problem.** Maximizing any linear objective c·x over P equals maximizing c·π(y) over Q, and Yannakakis's theorem equates the extension complexity of P with the nonnegative rank of its slack matrix.

**How the definition helps.** Linearity of π makes sup<sub>x ∈ P</sub> c·x = sup<sub>y ∈ Q</sub> (πᵀc)·y immediate, so a compact lift turns an exponentially faceted combinatorial polytope into a small LP (our own). Lower bounds then reduce to bounding nonnegative factorizations of the vertex-facet slack matrix (Yannakakis).

**Wikipedia:** [Extension complexity](https://en.wikipedia.org/wiki/Extension_complexity). It says: “the extension complexity of a convex polytope P is the smallest number of facets among convex polytopes Q that have P as a projection. In this context, Q is called an extended formulation of P”

**Sources:**

- M. Yannakakis, Expressing Combinatorial Optimization Problems by Linear Programs (1991)
- T. Rothvoß, The Matching Polytope Has Exponential Extension Complexity (2017)

### Relative smoothness ensures Bregman descent without Lipschitz gradients

**Remember:** Convexity of Lh − f caps f by its tangent plus L times Bregman divergence, so step ≤ 1/L never raises f.

*True by definition.* Rank \#12927. MSC 90C25 (Convex programming). arXiv math.OC. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** On an open convex domain, a differentiable f is L-smooth relative to a differentiable convex h if Lh − f is convex. The Bregman distance from x is the gap between h and its tangent at x. The Bregman gradient step from x minimizes the tangent estimate of f plus the Bregman distance from x divided by a positive step size.

**Problem.** Let f be L-smooth relative to h, with L &gt; 0. If the Bregman gradient step from x has a minimizer in the domain and the step size is at most 1/L, the step cannot raise f.

**How the definition helps.** Convexity of Lh − f says that the gap between f and its tangent at x is at most L times the Bregman distance. So the tangent estimate plus L times the Bregman distance is an upper bound on f that equals f at x (our own). A step size at most 1/L only enlarges this bound (our own). Minimizing a bound that touches f at x gives a value no higher than f(x) (our own).

**Paper or page:** [Multilevel Bregman Proximal Gradient Descent](https://arxiv.org/abs/2506.03950v3). It says: “For any τ ∈ (0, L⁻¹\], the following inequality holds f(x⁺τ) ≤ f(x) − Dφ(x, x⁺τ)/τ.”

**Sources:**

- [Yara Elshiaty, Stefania Petra, Multilevel Bregman Proximal Gradient Descent](https://arxiv.org/abs/2506.03950v3)

### The closed quadratic perspective gives the exact convex hull of on–off units

**Remember:** Closing x²/z at z = 0 as 0 (when x = 0) or ∞ gives the exact convex hull of an indicator-switched quadratic cost.

*True by definition. Confidence: medium.* Rank \#13319. MSC 90C11 (Mixed integer programming), 90C20. arXiv math.OC. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An on–off unit with switch z, output x and cost t is either off or on. Off means z = x = 0 and t ≥ 0, and on means z = 1 and t ≥ x². The closed perspective is x²/z for z &gt; 0, and at z = 0 it is 0 for x = 0 and infinity otherwise.

**Problem.** The convex hull of the on–off set consists exactly of the points with 0 ≤ z ≤ 1 and t at least the closed perspective.

**How the definition helps.** A mixture with on weight z and average output x costs at least z(x/z)² = x²/z, by convexity of the square (our own). A single on state producing x/z attains this, and raising t gives every larger value (our own). At z = 0 only off states contribute.

**Paper or page:** [A note on quadratic constraints with indicator variables: Convex hull description and perspective relaxation](https://arxiv.org/abs/2209.01433v1). It says: “x²/z = maxₚ∈ℝ (px − p²z/4).”

**Sources:**

- [A note on quadratic constraints with indicator variables: Convex hull description and perspective relaxation](https://arxiv.org/abs/2209.01433v1)
