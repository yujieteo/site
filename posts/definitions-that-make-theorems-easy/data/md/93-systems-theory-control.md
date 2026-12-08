### Transposition swaps controllability and observability

**Remember:** The dual of a linear system x′ = Ax + Bu, y = Cx uses Aᵀ for dynamics, Cᵀ for input, and Bᵀ for output.

*True by definition.* MSC 93B05 (Controllability), 93B07. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dual of a continuous-time linear system x′ = Ax + Bu, y = Cx with constant real matrices transposes and swaps roles: it uses Aᵀ for dynamics, Cᵀ for input and Bᵀ for output.

**Problem.** A finite-dimensional continuous-time linear system can reach every state from rest exactly when its dual can distinguish all initial states from their outputs.

**How the definition helps.** The dual’s observability matrix, with rows Bᵀ, BᵀAᵀ, …, is the transpose of the original’s controllability matrix \[B, AB, …\], and transposition preserves rank (our own). The Kalman rank tests say that full rank means every state is reachable, or every initial state is distinguishable (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “Now controllability of the original system corresponds to observability of the dual, and vice versa.”

**Sources:** none listed.

### Gramians detect unobservable states

**Remember:** On a positive time interval, the observability Gramian W is the symmetric matrix making xᵀWx equal the integrated squared zero-input output norm from state x.

*True by definition.* MSC 93B07 (Observability), 93C05. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Fix a time interval of positive length. The observability Gramian W is the symmetric matrix for which xᵀWx is the integral of the squared output norm, when the system starts at x with zero input.

**Problem.** For a real finite-dimensional linear system, the observed output determines the initial state exactly when W is nonsingular.

**How the definition helps.** W is positive semidefinite, so it is singular exactly when some nonzero state x has zero output energy xᵀWx (our own). By continuity, zero energy means zero output on the whole interval, and by linearity such a state looks like zero (our own). This replaces comparing whole output curves with checking one matrix (our own).

**Paper or page:** [Controllability and observability of tempered fractional differential systems](https://arxiv.org/abs/2412.05349v1). It says: “if, and only if, the observability Gramian matrix”

**Sources:**

- [Controllability and observability of tempered fractional differential systems](https://arxiv.org/abs/2412.05349v1)

### Error coordinates separate stability tests

**Remember:** Error coordinates replace the state-and-estimate pair (x, x̂) with the state and estimation error (x, e), where e = x − x̂.

*True by definition.* MSC 93B52 (Feedback control), 93B53. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The estimation error is e = x − x̂, the state x minus the observer's estimate x̂. Error coordinates describe the closed loop by x and e, instead of x and x̂.

**Problem.** For x′ = Ax + Bu with output Cx, use feedback u = −Kx̂ from an observer that corrects its model by L(Cx − Cx̂). The closed loop’s eigenvalues are those of A − BK and A − LC, counted with multiplicity.

**How the definition helps.** In error coordinates the error obeys its own equation e′ = (A − LC)e, free of x, and substitution gives x′ = (A − BK)x + BKe (our own). The resulting matrix is block triangular, so its eigenvalues are those of its two diagonal blocks. The change of coordinates is invertible, so it keeps the eigenvalues (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “the design of a feedback controller and of a state observer are mutually independent.”

**Wikipedia:** [Separation principle](https://en.wikipedia.org/wiki/Separation_principle). It says: “the eigenvalues are just those of A − BK together with those of A − LC.”

**Sources:** none listed.

### Strict properness prevents algebraic loops

**Remember:** A scalar rational transfer function is proper when numerator degree ≤ denominator degree, and strictly proper when zero or numerator degree &lt; denominator degree.

*Rules out counterexamples.* MSC 93B52 (Feedback control), 93C05. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A scalar rational transfer function is proper if its numerator has degree at most that of its denominator. It is strictly proper if it is zero or its numerator has smaller degree than its denominator. Equivalently, a strictly proper transfer function tends to zero at high frequency.

**Problem.** Connect two proper finite-dimensional scalar linear time-invariant systems in feedback. If either transfer function is strictly proper, the current states and external inputs uniquely determine both current inputs.

**How the definition helps.** A strictly proper system has no direct term from input to output, so its output comes from its state alone (our own). So that output can be computed first and then fed to the other system (our own). If both systems have direct terms, the loop equation can fail: a static gain of −1 in negative feedback gives y = −(r − y), impossible for nonzero r (our own).

**Wikipedia:** [Proper transfer function](https://en.wikipedia.org/wiki/Proper_transfer_function). It says: “A strictly proper transfer function will approach zero as the frequency approaches infinity”

**Sources:** none listed.

### The bilinear transform preserves stability

**Remember:** For step size h &gt; 0, the bilinear transform maps each continuous rate s ≠ 2/h to the discrete multiplier z = (1 + hs/2)/(1 − hs/2).

*Rules out counterexamples.* MSC 93C57 (Sampled-data control/observation systems), 93C80. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For step size h &gt; 0, the bilinear transform sends a continuous rate s ≠ 2/h to the discrete multiplier z = (1 + hs/2)/(1 − hs/2).

**Problem.** If every eigenvalue of a state matrix has negative real part, every transformed eigenvalue has magnitude below one for every positive step size.

**How the definition helps.** The modulus \|z\| is the distance from s to −2/h divided by the distance from s to 2/h (our own). A rate with negative real part is closer to −2/h than to 2/h, so its multiplier has modulus below one (our own). A rational function of a matrix maps each eigenvalue to its value there (our own). Forward Euler instead sends the stable rate −3 to the unstable multiplier −2 at step size 1 (our own).

**Wikipedia:** [Bilinear transform](https://en.wikipedia.org/wiki/Bilinear_transform). It says: “The bilinear transform maps the left half of the complex s-plane to the interior of the unit circle in the z-plane.”

**Sources:** none listed.

### Minimum-phase systems compose reversibly

**Remember:** A discrete-time LTI system is minimum-phase if both it and its inverse are causal and bounded-input bounded-output stable.

*Rules out counterexamples.* MSC 93C80 (Frequency-response methods in control theory), 93D25. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete-time linear time-invariant system is minimum-phase if both it and its inverse are causal, using only current and past inputs, and stable, mapping bounded inputs to bounded outputs.

**Problem.** A series connection of discrete-time minimum-phase systems is minimum-phase. Its inverse is the series of their inverses in reverse order.

**How the definition helps.** The inverse of a series connection is the series of the inverses in reverse order, and a series of causal stable systems is causal and stable (our own). By contrast, (z − 2)/(z − ½) is stable, but its causal inverse has a pole at 2, outside the unit circle, so bounded inputs can give unbounded outputs (our own).

**Wikipedia:** [Minimum phase](https://en.wikipedia.org/wiki/Minimum_phase). It says: “a linear, time-invariant system is said to be minimum-phase if the system and its inverse are causal and stable.”

**Sources:** none listed.

### Independent readings add information

**Remember:** The information form of a nonsingular Gaussian replaces covariance and mean with the inverse-covariance precision matrix and precision-times-mean information vector.

*True by definition.* MSC 93E11 (Filtering in stochastic control theory), 93E10. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The information form of a Gaussian with nonsingular covariance stores the precision matrix, the inverse covariance, and the information vector, the precision matrix times the mean. These are the coefficients of the quadratic and linear terms in the log density (our own).

**Problem.** Start from a Gaussian prior and take linear measurements with centered Gaussian errors, independent of each other and of the state, all covariances nonsingular. Each measurement then adds its own term to the precision matrix and to the information vector.

**How the definition helps.** Multiplying independent likelihoods adds log densities, so it adds these coefficients (our own). A measurement y = Hx plus noise with covariance R contributes HᵀR⁻¹H to the precision matrix and HᵀR⁻¹y to the information vector (our own).

**Wikipedia:** [Kalman filter](https://en.wikipedia.org/wiki/Kalman_filter). It says: “measurements can be filtered at each time step simply by summing their information matrices and vectors.”

**Sources:** none listed.

### Chain-reachable sets are closed

**Remember:** Point y is chain reachable from x if for all ε, T &gt; 0 a finite chain reaches y from x by following trajectories for at least T before each jump under ε.

*True by definition.* MSC 93B03 (Attainable sets, reachability), 93B24. arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a metric state space, y is chain reachable from x if every ε,T &gt; 0 admit a finite chain from x to y. Each link follows an admissible trajectory for at least T, then jumps a distance less than ε.

**Problem.** The set of chain-reachable states from any fixed state is closed.

**How the definition helps.** A nearby chain endpoint can use its last jump to reach the limit point (our own). Choose an endpoint within ε/2 and reach it with jumps smaller than ε/2 and durations at least T (our own). The triangle inequality keeps the modified last jump below ε (our own).

**Paper or page:** [Chain controllability of linear control systems](https://arxiv.org/abs/2312.14595v1). It says: “The chain controllable sets Cᶜ(x) and the chain reachable sets Rᶜ(x) are closed.”

**Sources:**

- [Chain controllability of linear control systems](https://arxiv.org/abs/2312.14595v1)

### Detectability permits a convergent observer

**Remember:** A constant-coefficient linear system is detectable if every zero-input trajectory with identically zero output tends to zero.

*Rules out counterexamples.* MSC 93B07 (Observability), 93B53. arXiv eess.SY, cs.SY. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite-dimensional continuous-time linear system with constant coefficients is detectable if every zero-input motion with identically zero output tends to zero. In words, whatever the output cannot see dies out by itself.

**Problem.** A linear observer estimates the state from the known input and measured output. An observer whose estimation error decays exponentially for every initial error exists exactly when the system is detectable.

**How the definition helps.** An error that the output never shows gets no correction, so it must decay on its own (our own). In the observability decomposition, detectability makes the unobservable block stable, and pole placement stabilizes the observable block, so the triangular error system decays exponentially (our own). For example, x′ = x with zero output hides a growing error that no observer can correct (our own).

**Wikipedia:** [Observability](https://en.wikipedia.org/wiki/Observability). It says: “A system is detectable if all the unobservable states are stable.”

**Sources:** none listed.

### Flat outputs generate trajectories

**Remember:** A flat output is computed locally from state, input, and finite input derivatives, can vary freely, and determines state and input explicitly from finite derivatives.

*True by definition.* MSC 93B18 (Linearizations), 93C10. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A flat output is a signal computed locally from the state, the input and finitely many input derivatives. It can be chosen freely within its domain, and it and finitely many of its derivatives determine the state and input by explicit formulas.

**Problem.** Every sufficiently smooth choice of flat output gives a system trajectory, provided its derivatives stay in the domain of the reconstruction formulas.

**How the definition helps.** The reconstruction formulas turn any sufficiently smooth flat output curve into a state and input that satisfy the system equations (our own). So planning a trajectory needs no integration, while an ordinary measured output need not determine the motion this way (our own).

**Paper or page:** [Optimal Control for Kinematic Bicycle Model with Continuous-time Safety Guarantees: A Sequential Second-order Cone Programming Approach](https://arxiv.org/abs/2204.08980v1). It says: “obtained by passing the parameterized flat outputs”

**Sources:**

- [M. Fliess, J. Lévine, P. Martin and P. Rouchon, Flatness and defect of non-linear systems: introductory theory and examples (1995)](https://doi.org/10.1080/00207179508921959)

### Hankel rank gives minimal dimension

**Remember:** The Hankel map sends a finite input history from zero initial state to all subsequent zero-input outputs, and its rank counts independent future responses.

*Makes the theorem clean to state or prove.* MSC 93B20 (Minimal systems representations), 93B15. arXiv eess.SY, cs.SY. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Start a discrete-time linear system at zero and apply a finite input history. The Hankel map sends that history to all subsequent outputs when every subsequent input is zero. Its rank counts the independent future output sequences the past can produce.

**Problem.** For a finite-dimensional time-invariant linear system, the Hankel rank equals the smallest state dimension that reproduces its input-output behavior.

**How the definition helps.** Every past input affects future outputs through the current state, so the Hankel rank bounds every realization’s dimension from below (our own). The Ho–Kalman realization theorem attains that bound with a state space of independent future responses (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “a system may be seen as giving rise to a map from an initial algebra to a terminal coalgebra which factors through it”

**Sources:**

- [B. L. Ho and R. E. Kalman, Effective construction of linear state-variable models from input/output functions (1966)](https://doi.org/10.1524/auto.1966.14.112.545)

### Minimality rules out hidden poles

**Remember:** A realization of a transfer function is a state-space model matching its input-output map, and is minimal when inputs reach every state and outputs distinguish all initial states.

*Rules out counterexamples.* MSC 93B20 (Minimal systems representations), 93D25. arXiv eess.SY, cs.SY. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A realization of a transfer function is a state-space model with that input-output behavior. It is minimal if its input can reach every state and its output can distinguish all starting states.

**Problem.** Consider a minimal finite-dimensional continuous-time linear realization with constant coefficients. Bounded inputs give bounded outputs from rest exactly when every zero-input state tends exponentially to zero.

**How the definition helps.** In a minimal realization, every eigenvalue of the state matrix is a pole of the transfer function, by the realization theorem (our own). Bounded inputs give bounded outputs exactly when every pole has negative real part, so this matches exponential decay of the state. Without minimality, ẋ = x with output equal to input gives a bounded response from rest while hiding a growing state (our own).

**Wikipedia:** [Minimal realization](https://en.wikipedia.org/wiki/Minimal_realization), [BIBO stability](https://en.wikipedia.org/wiki/BIBO_stability). It says: “model that is both controllable and observable and has the same input-output behaviour as the transfer function”

**Sources:** none listed.

### Tangent cones reject false tangency

**Remember:** The tangent cone of a closed set at x contains all limits of (y − x)/t over points y in the set and times t &gt; 0 tending to zero.

*Rules out counterexamples.* MSC 93B27 (Geometric methods), 93C10. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The tangent cone of a closed set at a point x holds the directions in which one can leave x and stay in the set to first order. Exactly, it contains the limits of (y − x)/t over points y of the set and times t &gt; 0 tending to zero.

**Problem.** Let a continuous vector field on ℝⁿ have unique global solutions. A closed set is forward invariant exactly when the field lies in its tangent cone at every boundary point.

**How the definition helps.** Invariance needs the field to point along feasible directions of the set, not merely to pass a derivative test on a boundary equation (our own). For the set x³ ≤ 0, the derivative of x³ vanishes at zero, so that test accepts x′ = 1, but the tangent cone x ≤ 0 rejects it (our own). The Nagumo tangency theorem uses uniqueness to turn these local directions into whole trajectories that stay inside (our own).

**Paper or page:** [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1). It says: “a closed set S ⊆ X is forward invariant for the system, if and only if”

**Sources:** none listed.

### Rich input windows span trajectories

**Remember:** An input record is persistently exciting of order q when its overlapping length-q consecutive windows span all input sequences of length q.

*Makes the theorem clean to state or prove.* MSC 93B30 (System identification), 93C55. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An input record is persistently exciting of order q if its overlapping windows of q consecutive inputs span all input sequences of length q.

**Problem.** Take a discrete-time linear time-invariant system with n states that can be steered between any two states, recorded without noise. If its input is persistently exciting of order L + n, the paired state and input windows span exactly the trajectories of length L.

**How the definition helps.** By linearity, combinations of recorded windows are trajectories, so the windows span only trajectories (our own). Willems’ fundamental lemma uses the n extra steps of excitation and controllability to show that they span all of them (our own).

**Paper or page:** [Fast and memory-efficient optimization for large-scale data-driven predictive control](https://arxiv.org/abs/2402.13090v1). It says: “is persistently exciting of order L + n.”

**Sources:**

- [J. C. Willems, P. Rapisarda, I. Markovsky and B. L. M. De Moor, A note on persistency of excitation (2005)](https://doi.org/10.1016/j.sysconle.2004.09.003)

### Invariant endpoints preserve plan feasibility

**Remember:** A terminal set is invariant if from every point in it, some constraint-satisfying feedback move keeps the next state inside the set.

*True by definition.* MSC 93B45 (Model predictive control), 93C55. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A predictive controller requires its finite plan to end in a terminal set. The set is invariant if, from each of its points, some feedback move that obeys the constraints keeps the state in the set.

**Problem.** Suppose a deterministic discrete-time model is exact and constraints stay fixed. After applying the first move of a feasible plan, another plan of the same length exists if the terminal set is invariant.

**How the definition helps.** After the first move, shift the old plan by one step and append the legal move that the invariant terminal set supplies (our own). Exact prediction makes the shifted plan start at the actual next state (our own). The cited paper proves feasibility for its controller with equilibrium endpoints.

**Wikipedia:** [Model predictive control](https://en.wikipedia.org/wiki/Model_predictive_control). It says: “Only the first step of the control strategy is implemented”

**Paper or page:** [On Model Predictive Funnel Control with Equilibrium Endpoint Constraints](https://arxiv.org/abs/2505.20090v1). It says: “implies its solvability at the next time step”

**Sources:**

- [On Model Predictive Funnel Control with Equilibrium Endpoint Constraints](https://arxiv.org/abs/2505.20090v1)

### Invariant error tubes protect constraints

**Remember:** A tube adds a fixed error set to a planned path; the error set is invariant if errors starting inside it stay inside it next step under every allowed disturbance.

*True by definition.* MSC 93B45 (Model predictive control), 93D09. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tube around a planned trajectory adds a fixed error set to each planned state. The error set is invariant if the tracking policy keeps the next error in the set whenever the current error is in it, for every allowed disturbance.

**Problem.** If the initial error belongs to the invariant set, every actual state lies in its corresponding tube section. If every section lies inside the allowed state region, every actual state meets the constraints.

**How the definition helps.** Invariance is exactly the induction step from one tube section to the next (our own). Checking only the planned states would miss errors caused by disturbances (our own).

**Paper or page:** [State-Dependent Dynamic Tube MPC: A Novel Tube MPC Method with a Fuzzy Model of Disturbances](https://arxiv.org/abs/2310.19997v1). It says: “we need to constrain both the nominal state and the potential errors”

**Sources:**

- [State-Dependent Dynamic Tube MPC: A Novel Tube MPC Method with a Fuzzy Model of Disturbances](https://arxiv.org/abs/2310.19997v1)

### Stabilizing Riccati solutions are unique

**Remember:** For symmetric Q and positive-definite R with G = BR⁻¹Bᵀ, a symmetric P solving AᵀP + PA − PGP + Q = 0 is stabilizing if every eigenvalue of A − GP has negative real part.

*Rules out counterexamples.* MSC 93B52 (Feedback control), 93C05. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The algebraic Riccati equation asks for a symmetric matrix P with AᵀP + PA − PGP + Q = 0. Here G = BR⁻¹Bᵀ, Q and R are symmetric, and R is positive definite. A solution P is stabilizing if every eigenvalue of A − GP has negative real part.

**Problem.** At most one symmetric solution of this equation is stabilizing.

**How the definition helps.** For two stabilizing solutions P and S, subtracting the equations gives UᵀD + DW = 0 with D = P − S, U = A − GP and W = A − GS (our own). Then exp(tUᵀ)D exp(tW) stays equal to D, yet tends to zero because U and W are stable, so D = 0 (our own). With A = 0 and B = Q = R = 1, the solutions are ±1, and only 1 stabilizes (our own).

**Wikipedia:** [Algebraic Riccati equation](https://en.wikipedia.org/wiki/Algebraic_Riccati_equation). It says: “Though generally this system can have many solutions, it is usually specified that we want to obtain the unique stabilizing solution, if such a solution exists.”

**Sources:** none listed.

### Weak equations give closed trajectory sets

**Remember:** A weak solution of a homogeneous linear system is square-integrable and integrates to zero against any smooth interior test function once derivatives shift onto the test function.

*True by definition.* MSC 93C05 (Linear systems in control theory). arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of a homogeneous linear constant-coefficient differential system on an interval is a square-integrable signal that passes this test. Multiply the system by any smooth test function supported inside the interval, and move all derivatives onto the test function by integration by parts. Every resulting integral must vanish.

**Problem.** The weak solutions of a homogeneous linear constant-coefficient differential system on an interval form a closed subspace of the square-integrable signals.

**How the definition helps.** Each test function gives an integral that is a continuous linear function of the signal in the square-integrable norm (our own). So each test defines a closed subspace, and an intersection of closed subspaces is closed (our own). For smooth signals, integration by parts shows that weak and ordinary solutions agree (our own).

**Paper or page:** [A continuous-time fundamental lemma and its application in data-driven optimal control](https://arxiv.org/abs/2407.12179v1). It says: “is closed in L²”

**Sources:**

- [A continuous-time fundamental lemma and its application in data-driven optimal control](https://arxiv.org/abs/2407.12179v1)

### Finite-step decrease permits temporary increases

**Remember:** A finite-step Lyapunov function V satisfies a‖x‖² ≤ V(x) ≤ b‖x‖², with every allowed x admitting an m-step block ending at V ≤ qV(x) for 0 &lt; q &lt; 1 and intermediate norms ≤ c‖x‖.

*True by definition.* MSC 93D15 (Stabilization of systems by feedback), 93B45. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finite-step Lyapunov function V need not decrease every step, only over blocks of m steps (our own). Fix a, b, c &gt; 0, an integer m ≥ 1 and 0 &lt; q &lt; 1, with a‖x‖² ≤ V(x) ≤ b‖x‖² at every allowed x. Each allowed x admits a feasible m-step block that ends with V at most qV(x) and keeps every intermediate norm at most c‖x‖.

**Problem.** If such a finite-step Lyapunov function exists, every allowed initial state has a trajectory that obeys the constraints and converges to zero.

**How the definition helps.** After k blocks V is at most qᵏ times its initial value, so the lower bound forces the block endpoints to zero (our own). The intermediate bound then forces the states inside each block to zero as well (our own).

**Paper or page:** [Flexible-step Model Predictive Control based on Generalized Lyapunov Functions](https://arxiv.org/abs/2211.02780v2). It says: “there exists a feasible control sequence such that limₖ→∞ xᵏ = 0.”

**Sources:**

- [Flexible-step Model Predictive Control based on Generalized Lyapunov Functions](https://arxiv.org/abs/2211.02780v2)

### Common Lyapunov functions handle switching

**Remember:** A common quadratic Lyapunov function for a switched linear system is one positive definite quadratic form whose derivative along every mode is negative away from zero.

*True by definition.* MSC 93D23 (Exponential stability), 93C30. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A switched linear system follows, at each time, one of several linear equations called modes. A common quadratic Lyapunov function is one positive definite quadratic form whose derivative along every mode is negative away from zero.

**Problem.** Consider finitely many continuous-time linear modes with continuous state and finitely many switches on each bounded interval. A common quadratic Lyapunov function guarantees constants C, a &gt; 0 with ‖x(t)‖ ≤ C exp(−at)‖x(0)‖ for every switching sequence.

**How the definition helps.** The one form decreases on every interval and keeps its value across each switch, since the state is continuous (our own). With finitely many modes, the strict quadratic bounds give one common exponential decay rate (our own). The cited theorem supplies such a form when all mode matrices are stable and simultaneously upper triangular in some complex coordinates.

**Paper or page:** [Feedback rectifiable pairs and stabilization of switched linear systems](https://arxiv.org/abs/2308.10591v2). It says: “the origin of the switched system is asymptotically stable for arbitrary switching”

**Sources:** none listed.

### Joint spectral radius detects switching instability

**Remember:** The joint spectral radius of a finite set of equal-sized square matrices is the limit of the kth roots of the largest operator norm over k-factor products.

*Rules out counterexamples.* MSC 93D23 (Exponential stability), 93C30. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The joint spectral radius of a finite nonempty set of square matrices of one size is the worst long-run growth per step of their products (our own). Exactly, it is the limit of the kth roots of the largest operator norm among products of k factors.

**Problem.** Uniform exponential decay means every k-step product has norm at most Cqᵏ, with common constants C &gt; 0 and 0 &lt; q &lt; 1. This holds exactly when the joint spectral radius is below one.

**How the definition helps.** If the limit is below one, pick q between it and one; long products then have norm at most qᵏ, and a larger C covers the finitely many short ones (our own). Conversely, kth roots of Cqᵏ tend to q, so the limit is at most q &lt; 1 (our own). Two matrices with a single entry 2 in opposite off-diagonal places each square to zero, yet their product has eigenvalue 4 (our own).

**Paper or page:** [Stability Analysis of Switched Linear Systems with Neural Lyapunov Functions](https://arxiv.org/abs/2312.08190v1), [Stability Analysis of Switched Linear Systems with Neural Lyapunov Functions](https://arxiv.org/abs/2312.08190v1). It says: “The corresponding switched linear system is stable if and only if ρ(Σ) &lt; 1.”

**Sources:** none listed.

### Input-to-state stability makes cascades of stable systems stable

**Remember:** A system is input-to-state stable if \|x(t)\| ≤ β(\|x₀\|,t) + γ(‖u‖∞) for continuous β, γ increasing strictly from 0 in norm and β decreasing to 0 in t.

*Rules out counterexamples.* MSC 93D25 (Input-output approaches in control theory), 93D20, 93A13. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A system is input-to-state stable if a decaying term in the initial state plus a gain of the input size bounds its state. In symbols, \|x(t)\| ≤ β(\|x₀\|,t) + γ(‖u‖∞) for every initial state x₀, essentially bounded input u and time t ≥ 0. Here β and γ are continuous, γ and each β(·,t) increase strictly from zero, and each β(r,t) decreases to zero as t grows.

**Problem.** A cascade of input-to-state stable systems, where each one drives the next, is input-to-state stable. A cascade of systems that are only globally asymptotically stable with zero input need not be stable.

**How the definition helps.** The upstream state is the downstream input, so the upstream bound feeds into the downstream bound and the two estimates compose (our own). Zero-input stability gives no such bound. In x′ = −x + yx², y′ = −y, each part is stable alone, yet some positive starts blow up in finite time (our own).

**Wikipedia:** [Input-to-state stability](https://en.wikipedia.org/wiki/Input-to-state_stability). It says: “In contrast to cascades of ISS systems, the cascade interconnection of 0-GAS systems is in general not 0-GAS.”

**Sources:**

- [E. D. Sontag, Smooth stabilization implies coprime factorization, IEEE Transactions on Automatic Control 34 (1989) 435–443](https://doi.org/10.1109/9.28018)

### Scattering passivity survives feedback

**Remember:** A discrete-time system is scattering passive if a nonnegative stored energy increases each step by at most squared input norm minus squared output norm.

*True by definition.* MSC 93D25 (Input-output approaches in control theory), 93B52. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete-time system is scattering passive if it has a nonnegative stored energy that obeys one bound. At each step, the stored energy increases by at most the squared input norm minus the squared output norm.

**Problem.** Connect two scattering passive systems so that each system’s internal output is the other system’s internal input, and assume the connection defines a system. Then the connected system is scattering passive.

**How the definition helps.** Each internal signal is one system’s output and the other’s input, so it enters the two energy bounds with opposite signs (our own). Adding the two bounds cancels those terms and leaves the required bound for the sum of the stored energies (our own).

**Paper or page:** [A geometric framework for discrete time port-Hamiltonian systems](https://arxiv.org/abs/2307.01351v2). It says: “is scattering passive.”

**Sources:**

- [A geometric framework for discrete time port-Hamiltonian systems](https://arxiv.org/abs/2307.01351v2)

### Strictly small loop gain ensures stability

**Remember:** The gain of a system is the least constant c such that ‖output‖ ≤ c‖input‖ on every finite time interval starting from rest.

*Rules out counterexamples.* MSC 93D25 (Input-output approaches in control theory), 93B52. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The gain of a system is the least constant c with ‖output‖ ≤ c‖input‖ on every finite time interval, starting from rest. Connected inputs and outputs use compatible signal norms.

**Problem.** Suppose two systems use only present and past inputs, and their feedback equations have a unique causal solution for every external input. If their gains multiply to less than one, the feedback system has finite gain.

**How the definition helps.** Substituting the two gain bounds into each other bounds a loop signal by the external input plus γ₁γ₂ times itself, on each finite interval (our own). With γ₁γ₂ &lt; 1, a positive coefficient 1 − γ₁γ₂ remains, and dividing by it bounds the response (our own). At γ₁γ₂ = 1, positive feedback through a unit delay and an identity accumulates a constant input without bound (our own).

**Wikipedia:** [Small-gain theorem](https://en.wikipedia.org/wiki/Small-gain_theorem). It says: “the closed loop system is input-output stable if ‖S₁‖ · ‖S₂‖ &lt; 1 and both S₁ and S₂ are stable by themselves.”

**Sources:**

- [G. Zames, On the input-output stability of time-varying nonlinear feedback systems, Part one (1966)](https://doi.org/10.1109/TAC.1966.1098316)

### Maximum extraction gives minimum storage

**Remember:** A storage function is nonnegative and grows by at most net supplied energy; available storage is the supremum of net energy extractable over all continuations.

*True by definition.* MSC 93D30 (Lyapunov and storage functions), 93D25. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A storage function assigns nonnegative energy to each time and state, and its increase along any trajectory is at most the net energy supplied. Available storage at a given time and state is the supremum of the net energy extracted, over all continuations. An immediate stop counts as a continuation that extracts zero.

**Problem.** For the passive linear systems with time-dependent coefficients in the paper, available storage is the smallest storage function at every time and state.

**How the definition helps.** A storage function cannot fall below zero, so it must hold at least what any withdrawal extracts, and taking the supremum puts available storage below it (our own). Available storage is itself a storage function: append a nearly optimal withdrawal to any initial trajectory segment (our own).

**Paper or page:** [Dissipative energy functionals of passive linear time-varying systems](https://arxiv.org/abs/2412.16347v1). It says: “and is minimal among all storage functions”

**Sources:**

- [Dissipative energy functionals of passive linear time-varying systems](https://arxiv.org/abs/2412.16347v1)

### Innovations isolate measurement corrections

**Remember:** The innovation is the observation minus the integrated drift predicted from observations up to each time.

*Makes the theorem clean to state or prove.* MSC 93E11 (Filtering in stochastic control theory). arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The innovation is the part of the observations that the current estimate did not predict: V(t) = Y(t) − ∫₀ᵗ(H(s)X̂(s) + h(s)) ds. Here Y starts at zero, its drift is H(t)X(t) + h(t), and X̂(t) is the conditional mean of X(t) given the observations through t.

**Problem.** Consider a continuous linear system with known initial state, deterministic coefficients, and additive Brownian noise with nonsingular observation noise covariance. The state estimate given the observations evolves by the predicted dynamics plus a gain times the innovation increment.

**How the definition helps.** Subtracting the predicted drift leaves only new information, so every measurement correction enters through the innovation increment (our own). The filtering theorem then determines the gain and proves that the update gives the conditional mean (our own).

**Paper or page:** [Stochastic Linear-Quadratic Optimal Control with Partial Observation](https://arxiv.org/abs/2202.13632v1). It says: “V(t) ≜ Y(t) − ∫₀ᵗ \[H(s)X̂(s) + h(s)\] ds”

**Sources:**

- [Stochastic Linear-Quadratic Optimal Control with Partial Observation](https://arxiv.org/abs/2202.13632v1)

### Occupation measures satisfy flow balance

**Remember:** The occupation measure of a rule counts its expected visits to each set of state-action pairs before reaching a target.

*True by definition.* MSC 93E20 (Optimal stochastic control). arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a Markov decision process, where the next state is random given the current state and action, run a rule until it reaches a target. Its occupation measure counts the expected visits to each set of state and action pairs before stopping.

**Problem.** Suppose every rule has finite expected stopping time from the initial distribution. Then the occupation measure of any set of nonterminal states, with all actions, equals the starting probability of the set plus the expected later arrivals.

**How the definition helps.** Each visit is either the first one or an arrival from the previous visit, so the count splits into the starting probability plus later arrivals (our own). Later arrivals are the occupation measure weighted by the transition probabilities into the set (our own).

**Paper or page:** [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2). It says: “satisfies the characteristic equations.”

**Sources:**

- [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2)

### Transient Gramians stay finite

**Remember:** The modified controllability Gramian integrates F(t)F(t)ᵀ from 0 to ∞ for F(t) = (exp(tA) − J)B when exp(tA) → J exponentially.

*Rules out counterexamples.* MSC 93B11 (System structure simplification), 93C05. arXiv eess.SY, math.OC. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a linear system x′ = Ax + Bu for which exp(tA) tends exponentially to a matrix J as t grows. Its modified controllability Gramian is P = ∫₀∞ F(t)F(t)ᵀ dt, where F(t) = (exp(tA) − J)B removes the steady part JB.

**Problem.** The modified controllability Gramian P is finite. It is the unique symmetric solution of AP + PAᵀ + (B − JB)(B − JB)ᵀ = 0 with JPJᵀ = 0.

**How the definition helps.** Because F decays exponentially, P is finite, unlike the ordinary Gramian of x′ = u, whose integrand stays constant (our own). Integrating the derivative of FFᵀ, with F′ = AF, F(0) = B − JB and F → 0, gives the equation, and JF = 0 gives JPJᵀ = 0 (our own). Two solutions differ by some D with exp(tA)D exp(tAᵀ) = D for all t, and the limit gives D = JDJᵀ = 0 (our own).

**Paper or page:** [Gramian-Based Model Reduction of Directed Networks](https://arxiv.org/abs/1901.01285v2). It says: “are the unique symmetric solutions of the following sets of linear matrix equations”

**Sources:**

- [Gramian-Based Model Reduction of Directed Networks](https://arxiv.org/abs/1901.01285v2)

### Strong chain control sets are preserved by topological conjugacy

**Remember:** A strong chain control set is a maximal set of full controlled trajectories in it whose points join by ≥ T pieces jumping &lt; ε(z) for all T &gt; 0 and continuous ε &gt; 0.

*Makes the theorem clean to state or prove.* MSC 93B24 (Topological methods), 93C10. arXiv math.OC, math.DS. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A strong chain control set is a maximal set E such that every point of E lies on a full controlled trajectory inside E. E must also have chains that join any two of its points, for every T &gt; 0 and every positive continuous function ε. A chain consists of trajectory pieces lasting at least T each, and a piece ending at z jumps less than ε(z) to the next piece.

**Problem.** Suppose a homeomorphism H carries controlled trajectories of one system onto those of another while preserving time. Then E is a strong chain control set exactly when H(E) is one.

**How the definition helps.** A homeomorphism distorts distances by different amounts in different places, and a tolerance that varies continuously can absorb that (our own). For each target tolerance ε, the continuous minorant lemma gives a source tolerance δ, so a jump shorter than δ(x) maps to one shorter than ε(H(x)) (our own). Applying this in both directions preserves chains, full trajectories and maximality (our own).

**Paper or page:** [Strong chain control sets and affine control systems](https://arxiv.org/abs/2407.18765v1), [Strong chain control sets and affine control systems](https://arxiv.org/abs/2407.18765v1). It says: “Then E⋆ is a strong chain control set in M if and only if H(E⋆) is a strong chain control set in N.”

**Sources:**

- [Fritz Colonius, Alexandre J. Santana, Strong chain control sets and affine control systems, J. Diff. Equations 424 (2025), pp. 760-791 \[arXiv:2407.18765v1\]](https://arxiv.org/abs/2407.18765v1)

### Gluing reset surfaces to their images makes hybrid jumps into ordinary crossings

**Remember:** A hybrid Filippov solution is an absolutely continuous curve in the reset-glued space whose velocity almost everywhere lies in the glued field's Filippov set.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 93C30 (Control/observation systems governed by functional relations other than differential equations (such as hybrid and switching systems)), 34A36. arXiv math.DS, math.OC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Glue each point of a switching surface to its reset image, so that a reset becomes an ordinary crossing in one space. A hybrid Filippov solution is an absolutely continuous curve there whose velocity almost everywhere lies in the Filippov set of the glued field. That set intersects, over all radii and all deletions of measure-zero sets, the closed convex hulls of nearby velocities.

**Problem.** Under the paper's crossing assumptions, the hybrid Filippov solution is unique. Smooth approximations of the hybrid system converge to it uniformly in time, with error at most a constant times the smoothing width.

**How the definition helps.** Once resets are crossings, hybrid executions and their smooth approximations are curves in one space, so they can be compared uniformly, including at switch times. The proof still needs uniqueness and an error bound for the smoothing.

**Paper or page:** [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5), [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5), [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5). It says: “The resulting hybrid Filippov solutions greatly simplify the mathematical description of hybrid executions, providing a unifying solution concept with which to work.”

**Sources:**

- [Tyler Westenbroek, Humberto Gonzalez, S. Shankar Sastry, A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems, arXiv:1803.08092 (2018)](https://arxiv.org/abs/1803.08092v5)

### Inner safe sets respect braking limits

**Remember:** The inner safe set is where b₀, …, b<sub>N</sub> ≥ 0, defining each bᵢ₊₁ as αᵢ(bᵢ) plus bᵢ's least input rate of change for increasing αᵢ vanishing at 0.

*Rules out counterexamples.* MSC 93D15 (Stabilization of systems by feedback), 93C10. arXiv eess.SY, math.OC. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The inner safe set is built from a smooth safety test b₀ and increasing functions αᵢ that vanish at zero. Define bᵢ₊₁(x) as αᵢ(bᵢ(x)) plus the least rate of change of bᵢ at x over all allowed inputs. The inner safe set is the set of states where b₀, …, b<sub>N</sub> are all nonnegative, for a fixed depth N.

**Problem.** Suppose a Lipschitz feedback uses allowed inputs and keeps the derivative of b<sub>N</sub> at least −α<sub>N</sub>(b<sub>N</sub>) on the inner safe set. Under the paper’s barrier hypotheses, every trajectory that starts in the inner safe set stays there while it exists.

**How the definition helps.** If bᵢ₊₁ ≥ 0, every allowed input gives bᵢ′ ≥ −αᵢ(bᵢ), which keeps bᵢ nonnegative, and the feedback’s bound on the final test closes the chain (our own). A car at its position limit moving outward passes the position test but cannot stop instantly with bounded braking (our own).

**Paper or page:** [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1). It says: “is an ICCBF, then any Lipschitz continuous controller”

**Sources:**

- [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1)

### Measuring with a seminorm lets unstable modes be ignored in stability

**Remember:** A map A is stable in a seminorm p, which may vanish on nonzero vectors, when p(Aᵏx) ≤ cρᵏp(x) for all x and k ≥ 0 with fixed c &gt; 0 and ρ ∈ (0,1).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 93D23 (Exponential stability), 93D30. arXiv cs.LG, math.OC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A seminorm p on a finite-dimensional complex space is like a norm but may vanish on nonzero vectors, and those vectors form its kernel. The map A is stable in p if p(Aᵏx) ≤ cρᵏp(x) for every x and every integer k ≥ 0, with fixed c &gt; 0 and ρ ∈ (0,1).

**Problem.** Stability in p holds exactly when A preserves the kernel and the kernel contains every generalized eigenvector whose eigenvalue has modulus at least one (our own). The paper characterizes this stability through a Lyapunov equation with positive semidefinite matrices.

**How the definition helps.** Directions in the kernel do not count, so modes there may grow while the measured part decays. For A = diag(2, ½) and p(x) = \|x₂\|, the first coordinate grows, but p(Aᵏx) = 2⁻ᵏp(x) (our own). On the quotient by the kernel p is a norm, which gives the eigenvalue condition (our own).

**Paper or page:** [A Non-Asymptotic Theory of Seminorm Lyapunov Stability: From Deterministic to Stochastic Iterative Algorithms](https://arxiv.org/abs/2502.14208v1). It says: “In this special case, our results provide a complete characterization of system stability with respect to a seminorm, linking it to the solution of a Lyapunov equation in terms of positive semi-definite matrices.”

**Sources:**

- [Zaiwei Chen, Sheng Zhang, Zhe Zhang, Shaan Ul Haque, Siva Theja Maguluri, A Non-Asymptotic Theory of Seminorm Lyapunov Stability: From Deterministic to Stochastic Iterative Algorithms, arXiv:2502.14208v1 (2025)](https://arxiv.org/abs/2502.14208v1)

### Shifted energy gives shifted passivity

**Remember:** Shifted energy is half the squared distance to a steady state, and a maximally monotone damping operator keeps difference inner products ≥ 0 with no proper monotone extension.

*True by definition.* MSC 93D30 (Lyapunov and storage functions), 93D25. arXiv math.OC, eess.SY. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Shifted energy is half the squared distance of the state from a fixed steady state. A damping operator is monotone if the inner product of any state difference with the matching damping difference is nonnegative. It is maximally monotone if its graph has no proper monotone extension.

**Problem.** Take the paper’s system with maximally monotone damping, an absolutely continuous input with integrable derivative, and a steady state with its input and output. At almost every time, the shifted energy grows no faster than the inner product of the input and output deviations.

**How the definition helps.** Measured from the same steady state, the damping term becomes a difference with a known sign (our own). Subtracting the steady equation and pairing with the state difference leaves only the input and output deviations as the supply (our own). The work lies in proving solutions regular enough for this calculation (our own).

**Paper or page:** [Port-Hamiltonian structures in infinite-dimensional optimal control: Primal-Dual gradient method and control-by-interconnection](https://arxiv.org/abs/2406.01087v2). It says: “the shifted power balance and shifted passivity equality”

**Sources:**

- [Port-Hamiltonian structures in infinite-dimensional optimal control: Primal-Dual gradient method and control-by-interconnection](https://arxiv.org/abs/2406.01087v2)

### Eigenvalue cycles determine the critical erasure probability of intermittent Kalman filters

**Remember:** An eigenvalue cycle is a group of nonzero eigenvalues whose ratios are roots of unity, and its period is the least n ≥ 1 making all their nth powers equal.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 93E11 (Filtering in stochastic control theory), 93E15, 93B60. arXiv math.OC, cs.SY. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An eigenvalue cycle is a group of nonzero eigenvalues whose ratios are roots of unity, so their powers coincide again and again. Its period is the least n ≥ 1 for which all its eigenvalues have the same nth power (our own).

**Problem.** Take the paper’s intermittent Kalman model, controllable and observable, where each observation is erased independently with probability pₑ. If no two distinct eigenvalues form a cycle, the mean-square error stays bounded exactly when pₑ &lt; 1/\|λ\|² for an eigenvalue λ of largest modulus.

**How the definition helps.** At the times where a cycle’s powers coincide, a sensor may not tell its modes apart, so losing the other times hides them (our own). For example, modes with eigenvalues a and −a appear as aⁿ(x₁ + x₂) at every even time n (our own). Losing all odd samples then destroys observability (our own). With cycles, the threshold also depends on their periods, and proving the sharp value is the hard part of the paper.

**Paper or page:** [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1), [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1), [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1). It says: “We introduce a new concept of eigenvalue cycles which captures periodicity of systems, and characterize the critical erasure probability based on this.”

**Sources:**

- [Se Yong Park, Anant Sahai, Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling, arXiv:1308.6107v1 (2013)](https://arxiv.org/abs/1308.6107v1)

### Reachable support excludes phantom measures

**Remember:** A state-action measure has reachable support if it vanishes at every nonterminal state that no rule can visit with positive probability before stopping.

*Rules out counterexamples. Confidence: medium.* MSC 93E20 (Optimal stochastic control). arXiv math.OC, cs.SY. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a decision process with finitely many states and actions that starts from a fixed initial distribution and stops on reaching a target. A nonterminal state is reachable if some rule visits it with positive probability before stopping. A measure on nonterminal state and action pairs has reachable support if it vanishes at every unreachable state.

**Problem.** Flow balance means that the mass at each nonterminal state equals its starting probability plus the mass that arrives from all pairs in one step. If every rule stops in finite expected time, a finite measure counts some rule’s expected visits exactly when it has flow balance and reachable support (our own).

**How the definition helps.** Flow balance alone allows a phantom: steady flow around a self-loop at an unreachable state (our own). The decomposition theorem splits balanced flow into actual visits and a preserved flow, and positive preserved flow gives a closed nonterminal class under its rule (our own). That class is reachable, so entering it and following its rule would contradict finite expected stopping time (our own).

**Paper or page:** [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2). It says: “i.e., there are no phantom measures.”

**Sources:**

- [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2)
