### State variables collapse history into first-order dynamics

**Remember:** Packaging past memory into a state vector x turns higher-order MIMO dynamics into first-order matrix equations.

*True by definition.* Rank \#848. MSC 93A05 (Axiomatic systems theory), 93C05. arXiv eess.SY, math.OC. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A state-space representation introduces a state vector x(t) whose current value together with future inputs uniquely determines future states and outputs via first-order equations x′ = f(x, u), y = h(x, u) (for LTI systems, x′ = Ax + Bu, y = Cx + Du).

**Problem.** Every proper rational multi-input multi-output transfer matrix admits a finite-dimensional first-order linear state-space realization, allowing arbitrary initial conditions and linear-algebraic analysis.

**How the definition helps.** Collecting derivatives into one vector eliminates higher-order derivatives and separates internal memory from external inputs, letting matrix algebra handle arbitrarily many inputs and outputs uniformly (our own). Unlike transfer functions, state space tracks nonzero initial conditions and hidden internal modes directly, moving modeling work into choosing minimal coordinates (our own).

**Wikipedia:** [State-space representation](https://en.wikipedia.org/wiki/State-space_representation). It says: “a state-space representation is a mathematical model of a physical system that uses state variables to track how inputs shape system behavior over time through first-order differential equations or difference equations.”

**Sources:**

- R. E. Kalman, Mathematical description of linear dynamical systems, SIAM J. Control 1 (1963) 152–192

### Time invariance makes exponentials system eigenfunctions

**Remember:** Shift invariance forces every LTI system to act by convolution and makes complex exponentials its eigenfunctions.

*True by definition.* Rank \#1544. MSC 93A10 (General systems), 93C05. arXiv eess.SY, math.OC. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A system is linear if it preserves linear combinations of inputs, and time-invariant if delaying any input by τ delays the output by the same τ.

**Problem.** Every complex exponential u(t) = e<sup>st</sup> is an eigenfunction of any linear time-invariant system with well-defined response, scaling it by a constant factor H(s), and general responses follow by convolution y = u ∗ h.

**How the definition helps.** Because the shift operator multiplies e<sup>st</sup> by the scalar e<sup>sτ</sup> and commutes with the system, the output y(t) satisfies y(t + τ) = e<sup>sτ</sup> y(t), forcing y(t) = y(0) e<sup>st</sup> (our own). Decomposing general inputs into shifted impulses likewise turns the whole operator into convolution with one impulse response h, while systems lacking shift symmetry have no shared exponential eigenbasis (our own).

**Wikipedia:** [Linear time-invariant system](https://en.wikipedia.org/wiki/Linear_time-invariant_system). It says: “the response y(t) of the system to an arbitrary input x(t) can be found directly using convolution: y(t) = (x ∗ h)(t) where h(t) is called the system's impulse response and ∗ represents convolution”

**Sources:**

- C.-T. Chen, Linear System Theory and Design, 3rd ed. (1999)

### Impulse response turns LTI systems into convolution

**Remember:** An LTI system's impulse response h is its output to δ(t), so any input's output is just convolution h \* u.

*True by definition.* Rank \#2161. MSC 93A05 (Axiomatic systems theory), 93C05. arXiv eess.SY, math.OC. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The impulse response h(t) of a linear time-invariant system is its output when driven from rest by the unit Dirac impulse δ(t) at time zero. Because any input signal decomposes as a continuous superposition of shifted impulses u(t) = ∫ u(τ) δ(t − τ) dτ, the response to a single impulse determines the entire operator.

**Problem.** For every linear time-invariant system, the output y(t) to any input u(t) equals the convolution integral ∫ h(t − τ) u(τ) dτ.

**How the definition helps.** Linearity pulls the integral and scalar weights u(τ) outside the system map, while time invariance shifts δ(t − τ) to h(t − τ), yielding convolution in two lines (our own). The analytic work is formalizing δ as a distribution and checking when the integral converges (our own).

**Wikipedia:** [Impulse response](https://en.wikipedia.org/wiki/Impulse_response). It says: “In signal processing and control theory, the impulse response, or impulse response function (IRF), of a dynamic system is its output when presented with a brief input signal, called an impulse (δ(t)). ... Since the impulse function contains all frequencies ... the impulse response defines the response of a linear time-invariant system for all frequencies.”

**Sources:**

- A. V. Oppenheim, A. S. Willsky, Signals and Systems (1997)

### High negative loop gain desensitizes closed-loop output

**Remember:** Feeding back β times the output divides plant variations by 1 + Aβ, locking closed-loop gain near 1/β.

*True by definition.* Rank \#5352. MSC 93A10 (General systems), 93B35. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A negative-feedback loop subtracts a scaled copy βy of the output from the reference input before driving a forward plant of gain A, yielding closed-loop gain T = A / (1 + Aβ). The return difference 1 + Aβ measures the loop-gain factor opposing deviations.

**Problem.** When the loop gain Aβ is large, the closed-loop gain T approaches 1/β independently of A, and relative sensitivity (dT/T)/(dA/A) shrinks by the factor 1/(1 + Aβ).

**How the definition helps.** Dividing numerator and denominator of A / (1 + Aβ) by Aβ immediately leaves (1/β)/(1 + 1/(Aβ)), making plant-variation rejection transparent (our own). The genuine difficulty is keeping the high-gain loop stable across frequencies where phase lag reverses the sign of feedback (our own).

**Wikipedia:** [Negative-feedback amplifier](https://en.wikipedia.org/wiki/Negative-feedback_amplifier). It says: “A negative-feedback amplifier (or feedback amplifier) is an electronic amplifier that subtracts a fraction of its output from its input, so that negative feedback opposes the original signal. The applied negative feedback can improve its performance (gain stability, linearity, frequency response, step response) and reduces sensitivity to parameter variations due to manufacturing or environment.”

**Sources:**

- H. S. Black, Stabilized Feed-Back Amplifiers, Bell System Technical Journal (1934)

### Causality zeroes impulse responses on negative time

**Remember:** A system is causal if y(t<sub>0</sub>) depends only on inputs for t ≤ t<sub>0</sub>, forcing its impulse response to vanish for t &lt; 0.

*True by definition.* Rank \#6023. MSC 93A05 (Axiomatic systems theory), 93C05. arXiv eess.SY, math.OC. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A system is causal (or nonanticipative) if at every time t<sub>0</sub> its output y(t<sub>0</sub>) depends only on input values u(t) for t ≤ t<sub>0</sub>, never on future inputs.

**Problem.** A linear time-invariant system with impulse response h is causal if and only if h(t) = 0 for all t &lt; 0, reducing convolution to a Volterra integral up to the present time.

**How the definition helps.** Testing causality with a unit impulse at t = 0 forces the response before t = 0 to match the zero input response, which is zero by linearity (our own). Conversely, when h vanishes for negative arguments, the convolution ∫ h(t − τ)u(τ) dτ receives nonzero weight only for τ ≤ t, so future inputs never enter y(t) (our own). Without causality, feedback interconnections can depend circularly on future signals (our own).

**Wikipedia:** [Causal system](https://en.wikipedia.org/wiki/Causal_system). It says: “a causal system (also known as a physical or nonanticipative system) is a system where the output depends on past and current inputs but not future inputs—i.e., the output y(t<sub>0</sub>) depends only on the input x(t) for values of t ≤ t<sub>0</sub>.”

**Sources:**

- A. V. Oppenheim, A. S. Willsky and S. H. Nawab, Signals and Systems, 2nd ed. (1997)

### Integral error feedback eliminates constant steady offset

**Remember:** Feeding back the time integral of tracking error forces steady-state error to zero at any stable equilibrium.

*True by definition.* Rank \#2210. MSC 93B50 (Synthesis problems), 93B52. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A PID controller forms the control signal u(t) = K<sub>p</sub> e(t) + K<sub>i</sub> ∫₀<sup>t</sup> e(τ) dτ + K<sub>d</sub> ė(t) from the tracking error e(t) = r − y(t). Its integral state ż = e(t) accumulates persistent offset.

**Problem.** Whenever a closed-loop system containing integral error action ż = r − y converges to an equilibrium under constant reference and constant load disturbance, the steady-state tracking error is identically zero regardless of plant gain uncertainty.

**How the definition helps.** At any steady state, ż = 0 immediately forces e = r − y = 0 regardless of the unknown constant disturbance, which is simply absorbed into the equilibrium value of z (our own). The design challenge is tuning K<sub>p</sub>, K<sub>i</sub>, K<sub>d</sub> for fast damped transients without integral windup under actuator saturation (our own).

**Wikipedia:** [PID controller](https://en.wikipedia.org/wiki/PID_controller). It says: “The PID controller automatically compares the desired target value (setpoint or SP) with the actual value of the system (process variable or PV). ... The integral (I) component, in turn, considers the cumulative sum of past errors to address any residual steady-state errors that persist over time, eliminating lingering discrepancies.”

**Sources:**

- K. J. Åström, T. Hägglund, Advanced PID Control (2006)

### Transfer functions turn differential equations into algebra

**Remember:** Taking the Laplace ratio G(s) = Y(s)/U(s) from rest turns convolutions and feedback loops into rational algebra.

*True by definition.* Rank \#1236. MSC 93C05 (Linear systems in control theory), 93C80, 44A45. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The transfer function G(s) of a linear time-invariant system is the ratio Y(s)/U(s) of the Laplace transforms of its output and input under zero initial conditions (equivalently, the Laplace transform of its impulse response).

**Problem.** Under the transfer function representation, series interconnection becomes multiplication G<sub>2</sub>(s)G<sub>1</sub>(s), parallel connection becomes addition G<sub>1</sub>(s) + G<sub>2</sub>(s), and negative feedback becomes G(s)/(1 + G(s)H(s)).

**How the definition helps.** The Laplace transform converts time-domain convolution into pointwise multiplication in s, so cascading two impulse responses simply multiplies their transforms (our own). Solving the algebraic equation Y = G(R − HY) then yields the closed-loop transfer function immediately without solving coupled differential equations (our own). All analytic work shifts to tracking regions of convergence and zero initial conditions (our own).

**Wikipedia:** [Transfer function](https://en.wikipedia.org/wiki/Transfer_function). It says: “Transfer functions for components are used to design and analyze systems assembled from components, particularly using the block diagram technique, in electronics and control theory.”

**Sources:**

- K. J. Åström and R. M. Murray, Feedback Systems: An Introduction for Scientists and Engineers (2008)

### Log-scale Bode plots turn transfer products into straight lines

**Remember:** Plotting 20 log₁₀\|G(jω)\| vs. log ω turns transfer products into additive straight lines and relates gain to phase.

*Makes the theorem clean to state or prove.* Rank \#3682. MSC 93C80 (Frequency-response methods in control theory), 93B51, 65S05. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Bode plot graphs log-magnitude 20 log₁₀ \|G(jω)\| (in decibels) and phase arg G(jω) versus logarithmic frequency log₁₀ ω. Taking logarithms turns products of pole and zero factors into sums of elementary straight-line slopes (±20 dB/decade per real pole/zero).

**Problem.** For minimum-phase plants, Bode's gain-phase integral relation determines phase uniquely from the log-magnitude slope (roughly −90° per −20 dB/decade), linking desired high-frequency roll-off directly to crossover phase margin.

**How the definition helps.** Logarithms linearize multiplication of transfer blocks K(s) G(s) into vertical addition of plots, letting engineers read gain margin, phase margin, and compensator adjustments by eye (our own). Non-minimum-phase right-half-plane zeros add excess phase lag beyond Bode's gain-phase prediction, imposing hard bandwidth limits (our own).

**Wikipedia:** [Bode plot](https://en.wikipedia.org/wiki/Bode_plot). It says: “In electrical engineering and control theory, a Bode plot is a graph of the frequency response of a system. It is usually a combination of a Bode magnitude plot, expressing the magnitude (usually in decibels) of the frequency response, and a Bode phase plot, expressing the phase shift. As originally conceived by Hendrik Wade Bode in the 1930s, the plot is an asymptotic approximation of the frequency response, using straight line segments.”

**Sources:**

- H. W. Bode, Network Analysis and Feedback Amplifier Design (1945)

### Pole–zero maps reveal stability and phase from complex geometry

**Remember:** Plotting numerator zeros and denominator poles on ℂ encodes gain, phase, damping, and stability geometrically.

*Makes the theorem clean to state or prove.* Rank \#6082. MSC 93C80 (Frequency-response methods in control theory), 93C05. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pole–zero plot displays the zeros z<sub>j</sub> (numerator roots) and poles p<sub>i</sub> (denominator roots) of a rational transfer function G(s) = K ∏(s − z<sub>j</sub>) / ∏(s − p<sub>i</sub>) in the complex s-plane (or z-plane for discrete time). At any frequency s = jω, \|G(jω)\| is the ratio of vector lengths from zeros over poles, and arg G(jω) is the difference of their angles.

**Problem.** Every key qualitative property of a minimal LTI system — stability (poles in open left half-plane or unit disk), damping ratio (pole ray angle cos θ), and minimum-phase invertibility (zeros in the stable region) — is read directly from pole–zero geometry.

**How the definition helps.** Factoring rational functions over ℂ turns evaluation of G(jω) into elementary vector lengths and angles to each root, making dominant-pole approximations and resonant peaks immediately visual (our own). High-order repeated or closely spaced poles still exhibit transient peaking not visible from pole real parts alone (our own).

**Wikipedia:** [Pole–zero plot](https://en.wikipedia.org/wiki/Pole%E2%80%93zero_plot). It says: “In mathematics, signal processing and control theory, a pole–zero plot is a graphical representation of a rational transfer function in the complex plane which helps to convey certain properties of the system such as: Stability, Causal system / anticausal system, Region of convergence (ROC), Minimum phase / non minimum phase”

**Sources:**

- A. V. Oppenheim, A. S. Willsky, Signals and Systems (1997)

### State-transition matrices solve forced linear dynamics

**Remember:** The flow Φ(t, t<sub>0</sub>) solving Φ′ = AΦ, Φ(t<sub>0</sub>, t<sub>0</sub>) = I gives every forced linear trajectory by variation of constants.

*True by definition.* Rank \#7791. MSC 93C05 (Linear systems in control theory), 93C15. arXiv eess.SY, math.OC. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a linear system x′(t) = A(t)x(t) + B(t)u(t), the state-transition matrix Φ(t, t<sub>0</sub>) is the unique matrix solution of ∂<sub>t</sub> Φ(t, t<sub>0</sub>) = A(t)Φ(t, t<sub>0</sub>) with Φ(t<sub>0</sub>, t<sub>0</sub>) = I (for constant A, Φ(t, t<sub>0</sub>) = exp(A(t − t<sub>0</sub>))).

**Problem.** For every initial state x<sub>0</sub> and integrable input u, the unique solution is x(t) = Φ(t, t<sub>0</sub>)x<sub>0</sub> + ∫<sub>t<sub>0</sub></sub><sup>t</sup> Φ(t, τ)B(τ)u(τ) dτ.

**How the definition helps.** The semigroup identity Φ(t, s)Φ(s, t<sub>0</sub>) = Φ(t, t<sub>0</sub>) makes Φ(t, τ) invert the homogeneous drift, so differentiating Φ(t<sub>0</sub>, t)x(t) leaves pure input forcing Φ(t<sub>0</sub>, t)B(t)u(t) (our own). Integrating and multiplying back by Φ(t, t<sub>0</sub>) produces the exact closed-form trajectory, separating zero-input decay from zero-state response (our own). Computing Φ explicitly in time-varying systems shifts the work to the Peano–Baker series (our own).

**Wikipedia:** [State-transition matrix](https://en.wikipedia.org/wiki/State-transition_matrix). It says: “if the system's state is known at an initial time t<sub>0</sub>, the state-transition matrix allows for the calculation of the state at any future time t.”

**Sources:**

- W. J. Rugh, Linear System Theory, 2nd ed. (1996)

### Feedforward disturbance cancellation acts before error grows

**Remember:** Injecting −G<sub>p</sub>⁻¹G<sub>d</sub> d from a measured upstream disturbance cancels its effect without moving closed-loop poles.

*True by definition.* Rank \#7836. MSC 93C83 (Control/observation systems involving computers (process control, etc.)), 93B50. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A feedforward compensator measures an external disturbance d (or reference r) before it corrupts the output and injects a model-based preemptive input u<sub>ff</sub> = G<sub>ff</sub>(s) d in parallel with a stabilizing feedback loop. The output becomes Y = (G<sub>d</sub> + G<sub>p</sub> G<sub>ff</sub>) d / (1 + G<sub>p</sub> K).

**Problem.** Setting G<sub>ff</sub>(s) = −G<sub>p</sub>(s)⁻¹ G<sub>d</sub>(s) achieves exact zero-error disturbance rejection across all frequencies without adding any feedback loop gain or changing closed-loop stability poles.

**How the definition helps.** Because u<sub>ff</sub> sits outside the feedback loop, the characteristic denominator 1 + G<sub>p</sub> K is completely untouched while the numerator G<sub>d</sub> + G<sub>p</sub> G<sub>ff</sub> vanishes identically by algebraic cancellation (our own). Realizing G<sub>p</sub>⁻¹ G<sub>d</sub> causally and stably requires G<sub>p</sub> to be minimum-phase with relative degree and delay no larger than G<sub>d</sub> (our own).

**Wikipedia:** [Feed forward (control)](https://en.wikipedia.org/wiki/Feed_forward_%28control%29). It says: “In control engineering, a feedforward control system is a control system that uses sensors to detect disturbances affecting the system and then applies an additional input to minimize the effect of the disturbance. ... In a feed-forward system, the control variable adjustment is not error-based.”

**Sources:**

- K. J. Åström, R. M. Murray, Feedback Systems: An Introduction for Scientists and Engineers (2008)

### The Z-transform turns recurrences into rational functions

**Remember:** Encoding sequences as ∑ x\[k\] z<sup>−k</sup> turns one-step delays into z<sup>−1</sup> and difference recurrences into algebra.

*True by definition.* Rank \#9920. MSC 93C55 (Discrete-time control/observation systems), 93C80. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Z-transform maps a discrete-time signal x\[k\] to the Laurent series X(z) = ∑<sub>k</sub> x\[k\] z<sup>−k</sup> on its region of convergence in the complex z-plane.

**Problem.** A causal linear constant-coefficient difference equation transforms into a rational transfer function H(z), whose poles lie strictly inside the unit circle \|z\| &lt; 1 if and only if the system is stable.

**How the definition helps.** Shifting a causal sequence by one sample multiplies its Z-transform by z<sup>−1</sup>, converting linear recurrences directly into polynomial ratios in z (our own). Partial fractions then decompose any rational H(z) into geometric modes p<sup>k</sup>, which decay precisely when \|p\| &lt; 1, mirroring the continuous left half-plane inside the unit disk (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “the Z-transform converts a discrete-time signal, which is a sequence of real or complex numbers, into a complex valued frequency-domain (the z-domain or z-plane) representation.”

**Sources:**

- G. F. Franklin, J. D. Powell and M. Workman, Digital Control of Dynamic Systems, 3rd ed. (1998)

### Phase margin certifies pure time-delay tolerance

**Remember:** Phase margin is ∠L(jω<sub>c</sub>) + 180° at unit gain, directly giving the exact destabilizing pure loop delay PM/ω<sub>c</sub>.

*True by definition.* Rank \#12848. MSC 93C80 (Frequency-response methods in control theory), 93B35. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For an open-loop transfer function L(s) with gain crossover frequency ω<sub>c</sub> where \|L(jω<sub>c</sub>)\| = 1, the phase margin is PM = ∠L(jω<sub>c</sub>) − (−180°), the extra phase lag needed to hit the critical point −1.

**Problem.** A stable unity-feedback loop with unique gain crossover ω<sub>c</sub> and positive phase margin PM (in radians) remains stable under any pure loop time delay τ &lt; PM/ω<sub>c</sub>.

**How the definition helps.** Inserting a pure delay e<sup>−sτ</sup> leaves \|L(jω)\| unchanged everywhere while subtracting exactly ωτ radians of phase at frequency ω (our own). The Nyquist curve therefore cannot reach −1 until ω<sub>c</sub> τ equals PM, turning delay-robustness into one division at crossover (our own).

**Wikipedia:** [Phase margin](https://en.wikipedia.org/wiki/Phase_margin). It says: “the phase margin (PM) is the difference between the phase lag φ (&lt; 0) and -180°, for an amplifier's output signal (relative to its input) at zero dB gain”

**Sources:**

- H. W. Bode, Network Analysis and Feedback Amplifier Design (1945)

### Lyapunov functions prove stability without solving ODEs

**Remember:** A positive-definite energy V with V′ ≤ 0 traps solutions in sublevel sets, proving stability without solving ODEs.

*True by definition.* Rank \#680. MSC 93D05 (Lyapunov and other classical stabilities (Lagrange, Poisson, L<sup>p</sup>, l<sup>p</sup>, etc.) in control theory), 93D30, 37C25. arXiv math.OC, eess.SY. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For x′ = f(x) with f(0) = 0, a Lyapunov function is a smooth scalar function V near 0 with V(0) = 0, V(x) &gt; 0 for x ≠ 0, and orbital derivative V′(x) = ∇V(x)·f(x) ≤ 0.

**Problem.** If a Lyapunov function exists near the origin, the equilibrium is Lyapunov stable; if V′(x) &lt; 0 away from 0, it is asymptotically stable.

**How the definition helps.** Because V never increases along trajectories, any solution starting inside a small sublevel set {V ≤ c} stays trapped there forever, giving ε–δ stability directly from the continuity of V without integrating f (our own). Strict decay V′ &lt; 0 forces V(x(t)) down to zero, driving x(t) to the origin (our own). The mathematical work moves from finding closed-form flows to constructing a suitable energy witness V (our own).

**Wikipedia:** [Lyapunov function](https://en.wikipedia.org/wiki/Lyapunov_function). It says: “Lyapunov functions, named after Aleksandr Lyapunov, are scalar functions that may be used to prove the stability of an equilibrium of an ODE.”

**Sources:**

- A. M. Lyapunov, The General Problem of the Stability of Motion (1892)

### Absolute integrability characterizes BIBO stability

**Remember:** A system is BIBO stable if bounded inputs give bounded outputs, which holds for LTI systems iff ∫\|h(t)\| dt &lt; ∞.

*Rules out counterexamples.* Rank \#4111. MSC 93D25 (Input-output approaches in control theory), 93C05, 34D05. arXiv eess.SY, cs.SY. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A system is bounded-input, bounded-output (BIBO) stable if every bounded input signal produces a bounded output signal from rest.

**Problem.** A continuous-time linear time-invariant system with impulse response h is BIBO stable if and only if h is absolutely integrable, ∫<sub>-∞</sub><sup>∞</sup> \|h(t)\| dt &lt; ∞ (and similarly ∑ \|h\[n\]\| &lt; ∞ in discrete time).

**How the definition helps.** Sufficiency is one line from the triangle inequality: \|y(t)\| ≤ (∫ \|h(τ)\| dτ) ‖u‖<sub>∞</sub> (our own). Necessity constructs the worst bounded input u(−τ) = sgn(h(τ)), whose output at t = 0 equals ∫ \|h(τ)\| dτ, blowing up whenever h fails to be L¹ (our own). Thus quantifying over all bounded inputs collapses to a single L¹ norm test (our own).

**Wikipedia:** [BIBO stability](https://en.wikipedia.org/wiki/BIBO_stability). It says: “For a continuous time linear time-invariant (LTI) system, the condition for BIBO stability is that the impulse response, h(t), be absolutely integrable, i.e., its L<sup>1</sup> norm exists.”

**Sources:**

- C. A. Desoer and M. Vidyasagar, Feedback Systems: Input-Output Properties (1975)

### Nerode equivalence builds the minimal state space

**Remember:** Nerode equivalence merges past inputs with identical future outputs, making the quotient automatically minimal.

*True by definition.* Rank \#8061. MSC 93A05 (Axiomatic systems theory), 93B20. arXiv math.OC, cs.FL. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given an input-output map, two past input histories are Nerode equivalent if appending any future input continuation always produces the exact same future output. The Nerode state space is the set of all such equivalence classes.

**Problem.** Every causal time-invariant input-output map admits a canonical reachable and observable realization whose state space is the quotient of past inputs by Nerode equivalence, and its cardinality is minimal.

**How the definition helps.** Identifying histories that no future test can tell apart forces observability by construction, while defining states as classes of input histories forces reachability (our own). Proving finite-dimensionality or algebraic structure on the quotient requires extra linearity or regularity hypotheses (our own).

**Wikipedia:** [Myhill–Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem). It says: “In the theory of formal languages, the Myhill–Nerode theorem provides a necessary and sufficient condition for a language to be regular. The theorem is named for John Myhill and Anil Nerode, who proved it at the University of Chicago in 1957.”

**Sources:**

- R. E. Kalman, P. L. Falb, M. A. Arbib, Topics in Mathematical System Theory (1969)

### Doubly stochastic weights force average consensus

**Remember:** Doubly stochastic weights have row and column sums 1, preserving the state sum so consensus hits the average.

*True by definition.* Rank \#8111. MSC 93A16 (Multi-agent systems), 93D50. arXiv cs.MA, eess.SY. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A square nonnegative matrix W is doubly stochastic if every row and every column sums to 1, meaning W·1 = 1 and 1ᵀW = 1ᵀ. In discrete-time consensus x(k+1) = W x(k), each agent forms a convex combination of neighbor states.

**Problem.** If W is doubly stochastic, primitive (or irreducible and aperiodic), then x(k) converges geometrically to the exact average (1/n)(∑ x<sub>i</sub>(0))·1 of all initial states.

**How the definition helps.** Row sums equal to 1 keep every constant vector fixed, while column sums equal to 1 give 1ᵀx(k+1) = 1ᵀW x(k) = 1ᵀx(k), locking the invariant average from step zero (our own). Proving geometric decay of the disagreement component uses the spectral gap below 1 (our own).

**Wikipedia:** [Doubly stochastic matrix](https://en.wikipedia.org/wiki/Doubly_stochastic_matrix). It says: “In mathematics, especially in probability and combinatorics, a doubly stochastic matrix (also called bistochastic matrix) is a square matrix X=(xij) of nonnegative real numbers, each of whose rows and columns sums to 1, i.e., ∑ixij=∑jxij=1”

**Sources:**

- L. Xiao, S. Boyd, Fast Linear Iterations for Distributed Averaging, Systems &amp; Control Letters (2004)

### Positive algebraic connectivity guarantees consensus

**Remember:** Graph Laplacian eigenvalue λ<sub>2</sub> &gt; 0 iff the network is connected, setting the exact multi-agent consensus rate.

*True by definition.* Rank \#9130. MSC 93A16 (Multi-agent systems), 93D50. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an undirected graph G with degree matrix D and adjacency matrix A, the graph Laplacian is L = D − A, and its algebraic connectivity (Fiedler value) is its second-smallest eigenvalue λ<sub>2</sub>(L).

**Problem.** Under the linear consensus protocol x′ = −Lx on a connected undirected graph, every agent converges exponentially to the initial average (1/n)∑ x<sub>i</sub>(0) at rate λ<sub>2</sub>(L), which is positive if and only if G is connected.

**How the definition helps.** Because L is symmetric positive semidefinite with L·1 = 0, the average 1ᵀx/n is invariant and the disagreement vector δ = x − x̄1 lies orthogonal to 1 (our own). On that subspace, (‖δ‖²)′ = −2δᵀLδ ≤ −2λ<sub>2</sub>‖δ‖², making consensus speed an immediate Rayleigh-quotient consequence of λ<sub>2</sub> &gt; 0 (our own).

**Wikipedia:** [Algebraic connectivity](https://en.wikipedia.org/wiki/Algebraic_connectivity), [Consensus dynamics](https://en.wikipedia.org/wiki/Consensus_dynamics). It says: “The algebraic connectivity (also known as Fiedler value or Fiedler eigenvalue after Miroslav Fiedler) of a graph G is the second-smallest eigenvalue (counting multiple eigenvalues separately) of the Laplacian matrix of G. This eigenvalue is greater than 0 if and only if G is a connected graph.”

**Sources:**

- M. Fiedler, Algebraic connectivity of graphs, Czech. Math. J. 23 (1973) 298–305
- R. Olfati-Saber and R. M. Murray, Consensus problems in networks of agents with switching topology and time-delays, IEEE Trans. Autom. Control 49 (2004) 1520–1533

### Effort-flow bonds make physical power balance automatic

**Remember:** Pairing dual effort and flow variables whose product is power makes energy conservation hold at every junction.

*Makes the theorem clean to state or prove.* Rank \#10747. MSC 93A10 (General systems), 93D25. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bond graph connects physical subsystems by directed power bonds carrying two conjugate variables, effort e and flow f (such as force and velocity, or voltage and current), whose product e·f equals instantaneous power. Ideal junctions constrain efforts to be equal with flows summing to zero, or dually.

**Problem.** Any network formed by interconnecting passive energy-storing and dissipating components through power-conserving bond junctions is automatically passive, with total stored energy non-increasing under zero external supply.

**How the definition helps.** Because each junction enforces ∑ e<sub>i</sub> f<sub>i</sub> = 0 identically by skew-symmetry, summing power balance over all components cancels internal bonds in one line (our own). Assigning causal strokes without algebraic loops or derivative causality is where structural modeling work goes (our own).

**Wikipedia:** [Bond graph](https://en.wikipedia.org/wiki/Bond_graph). It says: “Bond graphs use the concept of analogous power conjugate variables whose product is energy flow, or power; these variable pairs are called effort and flow and, for example, correspond to voltage and current in the electrical domain and force and velocity in the mechanical domain.”

**Sources:**

- H. M. Paynter, Analysis and Design of Engineering Systems (1961)

### Signal-flow loops compute closed-loop gain by inspection

**Remember:** A signal-flow graph encodes linear couplings as weighted edges so non-touching loops yield the gain determinant.

*Makes the theorem clean to state or prove.* Rank \#11313. MSC 93A05 (Axiomatic systems theory), 93C05. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear signal-flow graph represents system variables as nodes and linear transfer gains as directed weighted edges, with each node summing its incoming weighted signals. Its graph determinant Δ alternates sums of products of gains of pairwise node-disjoint directed cycles.

**Problem.** Mason's gain formula expresses the exact transfer function between any input node and output node as ∑ P<sub>k</sub> Δ<sub>k</sub> / Δ, where P<sub>k</sub> runs over forward paths and Δ<sub>k</sub> deletes loops touching path k.

**How the definition helps.** The directed-cycle determinant Δ is simply the graphical expansion of Cramer's rule on I − G, so tangled multi-loop algebraic elimination collapses to listing non-touching loops (our own). Verifying the sign cancellations matches the permutation expansion of the matrix determinant (our own).

**Wikipedia:** [Mason's gain formula](https://en.wikipedia.org/wiki/Mason%27s_gain_formula). It says: “Mason's gain formula (MGF) is a method for finding the transfer function of a linear signal-flow graph (SFG). ... MGF provides a step by step method to obtain the transfer function from a SFG. Often, MGF can be determined by inspection of the SFG.”

**Sources:**

- S. J. Mason, Feedback Theory — Further Properties of Signal Flow Graphs, Proc. IRE (1956)

### Requisite variety lower-bounds residual disturbance

**Remember:** Measuring set size by log-cardinality (variety) bounds output variety below by disturbance minus regulator variety.

*True by definition.* Rank \#12333. MSC 93A10 (General systems), 93A05. arXiv cs.SY, eess.SY. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The variety V(S) of a finite set of system states, disturbances, or control actions is the number of distinguishable elements (or its binary logarithm log₂ \|S\|). A deterministic regulator maps disturbances D and control choices R to outcomes E.

**Problem.** Ashby's law of requisite variety states that if each regulator move leaves distinct disturbances producing distinct outcomes, the outcome variety satisfies V(E) ≥ V(D) − V(R) in log units.

**How the definition helps.** Each of the \|R\| regulator actions can map at most \|E\| distinct outcomes, so \|D\| ≤ \|R\|·\|E\| by a one-line pigeonhole count, which becomes V(E) ≥ V(D) − V(R) after taking logarithms (our own). Translating this discrete bound to continuous channels requires Shannon entropy and rate-distortion theory (our own).

**Wikipedia:** [Variety (cybernetics)](https://en.wikipedia.org/wiki/Variety_%28cybernetics%29). It says: “In cybernetics, the term variety denotes the total number of distinguishable elements of a set, most often the set of states, inputs, or outputs of a finite-state machine or transformation, or the binary logarithm of the same quantity.”

**Sources:**

- W. R. Ashby, An Introduction to Cybernetics (1956)

### Distributed control architectures isolate faults locally

**Remember:** Partitioning control into sparse local loops reduces stabilizability to avoiding decentralized fixed modes.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12925. MSC 93A14 (Decentralized systems), 93C83. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A distributed control architecture partitions a large plant into local subsystems, each regulated by an autonomous controller using local measurements while exchanging low-rate setpoints and status over a supervisory network. Structurally, the feedback gain matrix is constrained to block-diagonal or sparsity-patterned form.

**Problem.** Decentralized stabilization of a composite linear plant is possible if and only if no unstable eigenvalue is a decentralized fixed mode invariant under all feedback matrices sharing the controller's sparsity pattern.

**How the definition helps.** Encoding the distributed architecture as a structured feedback sparsity pattern reduces stabilizability to checking the intersection of closed-loop spectra over that single subspace of gains (our own). Computing decentralized fixed modes and synthesizing sparse dynamic compensators still requires algebraic or LMI machinery (our own).

**Wikipedia:** [Distributed control system](https://en.wikipedia.org/wiki/Distributed_control_system). It says: “A distributed control system (DCS) is a control system used to control industrial processes in which control functions are distributed among multiple autonomous controllers ... By distributing control functions across multiple controllers, a DCS can improve system availability, scalability, and fault isolation”

**Sources:**

- S.-H. Wang, E. J. Davison, On the Stabilization of Decentralized Control Systems, IEEE TAC (1973)

### Controllability matrix rank tests full reachability

**Remember:** Stacking \[B, AB, …, A<sup>n−1</sup>B\] spans all reachable states by Cayley–Hamilton, testing controllability by rank.

*True by definition.* Rank \#1398. MSC 93B05 (Controllability), 93C05, 34H05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** For an n-state linear time-invariant system x′ = Ax + Bu (or x<sub>k+1</sub> = Ax<sub>k</sub> + Bu<sub>k</sub>), the controllability matrix is C = \[B, AB, …, A<sup>n−1</sup>B\].

**Problem.** An n-dimensional LTI system can be steered from any initial state to any target state in finite time if and only if rank(C) = n.

**How the definition helps.** By the Cayley–Hamilton theorem, every higher power A<sup>k</sup> B (and hence every vector e<sup>At</sup>B) lies in the column space of C (our own). Therefore the reachable subspace equals im(C), collapsing an infinite-dimensional search over control trajectories into checking the rank of one n × nm matrix (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “When u = K<sup>m</sup> and X = K<sup>n</sup> we identify R(A, B) with a n × nm matrix whose columns are B, AB, ... , A<sup>n−1</sup>B in that order. If the system is controllable the rank of \[B AB ... A<sup>n−1</sup>B\] is n.”

**Sources:**

- R. E. Kalman, On the general theory of control systems, Proc. 1st IFAC Congress (1960) 481–492

### Quadratic value ansatz turns LQR into constant feedback

**Remember:** Positing quadratic cost-to-go V(x) = xᵀPx reduces LQR to one Riccati equation and linear gain u = −R⁻¹BᵀPx.

*True by definition.* Rank \#1711. MSC 93B52 (Feedback control), 93E20, 70Q05. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The linear–quadratic regulator (LQR) minimizes the quadratic cost J = ∫<sub>0</sub><sup>∞</sup> (xᵀQx + uᵀRu) dt (with Q ≥ 0, R &gt; 0) subject to linear dynamics x′ = Ax + Bu by positing a quadratic optimal cost-to-go V(x) = xᵀPx.

**Problem.** For stabilizable (A, B) and detectable (A, Q<sup>1/2</sup>), the unique optimal control is the constant linear state feedback u = −R⁻¹BᵀPx, where P ≥ 0 is the unique stabilizing solution of the algebraic Riccati equation AᵀP + PA − PBR⁻¹BᵀP + Q = 0.

**How the definition helps.** Completing the square in (xᵀPx)′ + xᵀQx + uᵀRu isolates the nonnegative term (u + R⁻¹BᵀPx)ᵀR(u + R⁻¹BᵀPx) plus xᵀ(AᵀP + PA − PBR⁻¹BᵀP + Q)x (our own). Setting the Riccati matrix to zero makes V(x<sub>0</sub>) a lower bound attained uniquely by u = −R⁻¹BᵀPx, turning infinite-dimensional trajectory optimization into one matrix equation (our own).

**Wikipedia:** [Linear–quadratic regulator](https://en.wikipedia.org/wiki/Linear%E2%80%93quadratic_regulator). It says: “the feedback control law that minimizes the value of the cost is u = −Kx and P is found by solving the continuous time algebraic Riccati equation”

**Sources:**

- R. E. Kalman, Contributions to the theory of optimal control, Bol. Soc. Mat. Mex. 5 (1960) 102–119

### Error coordinates separate stability tests

**Remember:** Replacing (x, x̂) with (x, x − x̂) block-triangularizes the loop, splitting controller and observer eigenvalues.

*True by definition.* Rank \#2743. MSC 93B52 (Feedback control), 93B53. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The estimation error is e = x − x̂, the state x minus the observer's estimate x̂. Error coordinates describe the closed loop by x and e, instead of x and x̂.

**Problem.** For x′ = Ax + Bu with output Cx, use feedback u = −Kx̂ from an observer that corrects its model by L(Cx − Cx̂). The closed loop’s eigenvalues are those of A − BK and A − LC, counted with multiplicity.

**How the definition helps.** In error coordinates the error obeys its own equation e′ = (A − LC)e, free of x, and substitution gives x′ = (A − BK)x + BKe (our own). The resulting matrix is block triangular, so its eigenvalues are those of its two diagonal blocks. The change of coordinates is invertible, so it keeps the eigenvalues (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “the design of a feedback controller and of a state observer are mutually independent.”

**Wikipedia:** [Separation principle](https://en.wikipedia.org/wiki/Separation_principle). It says: “the eigenvalues are just those of A − BK together with those of A − LC.”

**Sources:** none listed.

### Observability rank tests exact state reconstruction

**Remember:** Stacking C, CA, …, CA<sup>n−1</sup> into the observability matrix reduces initial-state recovery to checking zero kernel.

*True by definition.* Rank \#2792. MSC 93B07 (Observability), 93C05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an n-dimensional LTI system ẋ = Ax, y = Cx, the observability matrix is O = \[Cᵀ, (CA)ᵀ, …, (CA<sup>n−1</sup>)ᵀ\]ᵀ, whose rows collect the output and its first n − 1 time derivatives at t = 0. A state is unobservable if it produces zero output for all t ≥ 0.

**Problem.** Kalman's observability rank theorem states that the initial state x(0) is uniquely determined by the output trajectory y(t) if and only if rank(O) = n.

**How the definition helps.** By Cayley–Hamilton, every higher derivative C A<sup>k</sup> x(0) is a linear combination of the first n rows of O, so y(t) ≡ 0 holds if and only if O x(0) = 0, turning a function-space uniqueness question into finite matrix rank (our own). Extracting x(0) robustly under sensor noise shifts to the observability Gramian or Kalman filter (our own).

**Wikipedia:** [Observability](https://en.wikipedia.org/wiki/Observability). It says: “Observability is a measure of how well internal states of a system can be inferred from knowledge of its external outputs. In control theory, the observability and controllability of a linear system are mathematical duals. The concept of observability was introduced by the Hungarian-American engineer Rudolf E. Kálmán for linear dynamic systems.”

**Sources:**

- R. E. Kalman, On the General Theory of Control Systems, IFAC World Congress (1960)

### Controllability Gramian gives minimum-energy steering

**Remember:** Integrating e<sup>At</sup>BBᵀe<sup>Aᵀt</sup> gives a positive definite Gramian whose inverse yields minimum-energy steering.

*True by definition.* Rank \#3233. MSC 93B03 (Attainable sets, reachability), 93B05, 49N05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The finite-horizon controllability Gramian of ẋ = Ax + Bu on \[0, T\] is W<sub>c</sub>(T) = ∫₀<sup>T</sup> e<sup>Aτ</sup> B Bᵀ e<sup>Aᵀτ</sup> dτ. It is symmetric positive semidefinite and invertible if and only if (A, B) is controllable.

**Problem.** When W<sub>c</sub>(T) is invertible, the unique minimum-L²-energy input steering x(0) = 0 to x(T) = x₁ is u\*(t) = Bᵀ e<sup>Aᵀ(T−t)</sup> W<sub>c</sub>(T)⁻¹ x₁, with minimum energy x₁ᵀ W<sub>c</sub>(T)⁻¹ x₁.

**How the definition helps.** Any other input u driving 0 to x₁ differs from u\* by a perturbation orthogonal to every column of Bᵀ e<sup>Aᵀ(T−t)</sup>, so expanding ‖u\* + δu‖² drops the cross term immediately and proves optimality in two lines (our own). Computing W<sub>c</sub>(∞) for stable plants reduces to solving the Lyapunov equation A W<sub>c</sub> + W<sub>c</sub> Aᵀ + BBᵀ = 0 (our own).

**Wikipedia:** [Controllability Gramian](https://en.wikipedia.org/wiki/Controllability_Gramian). It says: “In control theory, we may need to find out whether or not a system such as ẋ(t) = Ax(t) + Bu(t), y(t) = Cx(t) + Du(t) is controllable ... One of the many ways one can achieve such goal is by the use of the Controllability Gramian.”

**Sources:**

- R. W. Brockett, Finite Dimensional Linear Systems (1970)

### Output-error injection builds convergent state observers

**Remember:** Driving a plant copy with L(y − Cx̂) makes estimation error obey ė = (A − LC)e with freely assignable decay poles.

*True by definition.* Rank \#3275. MSC 93B53 (Observers), 93B07, 49N30. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Luenberger state observer for ẋ = Ax + Bu, y = Cx simulates a copy of the plant corrected by output-error injection: x̂̇ = Ax̂ + Bu + L(y − Cx̂). Subtracting from the true state defines the estimation error e = x − x̂.

**Problem.** If (A, C) is observable, the observer gain L can assign all eigenvalues of A − LC arbitrarily in the left half-plane so x̂(t) converges exponentially to x(t) for every input u(t).

**How the definition helps.** Subtracting the plant and observer equations cancels Bu identically and leaves the autonomous linear ODE ė = (A − LC)e, which by transposition duality is just pole placement for (Aᵀ, Cᵀ) (our own). Balancing fast convergence against measurement-noise amplification leads to optimal Kalman filtering (our own).

**Wikipedia:** [State observer](https://en.wikipedia.org/wiki/State_observer). It says: “In control theory, a state observer, state estimator, or Luenberger observer is a system that provides an estimate of the internal state of a given real system, from measurements of the input and output of the real system. ... If a system is observable, it is possible to fully reconstruct the system state from its output measurements using the state observer.”

**Sources:**

- D. G. Luenberger, Observing the State of a Linear System, IEEE Trans. Military Electronics (1964)

### Kalman decomposition isolates the input-output core

**Remember:** Splitting states by controllability and observability isolates the unique block seen by the transfer function.

*True by definition.* Rank \#3900. MSC 93B10 (Canonical structure), 93B20. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Kalman decomposition chooses a state basis adapted to the reachable subspace R and the unobservable subspace N, partitioning the state into four blocks: (R ∩ N), controllable-and-observable, uncontrollable-and-observable, and uncontrollable-and-unobservable.

**Problem.** Every linear time-invariant system has the exact same transfer function as its single controllable-and-observable subsystem.

**How the definition helps.** In this basis, A is block-triangular, B vanishes outside the controllable blocks, and C vanishes on the unobservable blocks (our own). Multiplying C(sI − A)⁻¹B therefore annihilates three of the four blocks algebraically, proving instantaneously that only the controllable-and-observable core contributes to input-output behavior (our own).

**Wikipedia:** [Kalman decomposition](https://en.wikipedia.org/wiki/Kalman_decomposition). It says: “a Kalman decomposition provides a mathematical means to convert a representation of any linear time-invariant (LTI) control system to a form in which the system can be decomposed into a standard form which makes clear the observable and controllable components of the system.”

**Sources:**

- R. E. Kalman, Canonical structure of linear dynamical systems, Proc. Natl. Acad. Sci. 48 (1962) 596–600

### Gramians detect unobservable states

**Remember:** Observability Gramian W satisfies xᵀWx = ∫‖y‖² dt, so W is invertible iff no nonzero state hides as zero output.

*True by definition.* Rank \#4313. MSC 93B07 (Observability), 93C05. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Fix a time interval of positive length. The observability Gramian W is the symmetric matrix for which xᵀWx is the integral of the squared output norm, when the system starts at x with zero input.

**Problem.** For a real finite-dimensional linear system, the observed output determines the initial state exactly when W is nonsingular.

**How the definition helps.** W is positive semidefinite, so it is singular exactly when some nonzero state x has zero output energy xᵀWx (our own). By continuity, zero energy means zero output on the whole interval, and by linearity such a state looks like zero (our own). This replaces comparing whole output curves with checking one matrix (our own).

**Paper or page:** [Controllability and observability of tempered fractional differential systems](https://arxiv.org/abs/2412.05349v1). It says: “if, and only if, the observability Gramian matrix”

**Sources:**

- [Controllability and observability of tempered fractional differential systems](https://arxiv.org/abs/2412.05349v1)

### Minimality rules out hidden poles

**Remember:** A minimal realization is controllable and observable, ruling out hidden poles so BIBO equals internal stability.

*Rules out counterexamples.* Rank \#4909. MSC 93B20 (Minimal systems representations), 93D25. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A realization of a transfer function is a state-space model with that input-output behavior. It is minimal if its input can reach every state and its output can distinguish all starting states.

**Problem.** Consider a minimal finite-dimensional continuous-time linear realization with constant coefficients. Bounded inputs give bounded outputs from rest exactly when every zero-input state tends exponentially to zero.

**How the definition helps.** In a minimal realization, every eigenvalue of the state matrix is a pole of the transfer function, by the realization theorem (our own). Bounded inputs give bounded outputs exactly when every pole has negative real part, so this matches exponential decay of the state. Without minimality, ẋ = x with output equal to input gives a bounded response from rest while hiding a growing state (our own).

**Wikipedia:** [Minimal realization](https://en.wikipedia.org/wiki/Minimal_realization), [BIBO stability](https://en.wikipedia.org/wiki/BIBO_stability). It says: “model that is both controllable and observable and has the same input-output behaviour as the transfer function”

**Sources:** none listed.

### Transposition swaps controllability and observability

**Remember:** Transposing (A, B, C) into (Aᵀ, Cᵀ, Bᵀ) turns every controllability rank test directly into an observability test.

*True by definition.* Rank \#5570. MSC 93B05 (Controllability), 93B07. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual of a continuous-time linear system x′ = Ax + Bu, y = Cx with constant real matrices transposes and swaps roles: it uses Aᵀ for dynamics, Cᵀ for input and Bᵀ for output.

**Problem.** A finite-dimensional continuous-time linear system can reach every state from rest exactly when its dual can distinguish all initial states from their outputs.

**How the definition helps.** The dual’s observability matrix, with rows Bᵀ, BᵀAᵀ, …, is the transpose of the original’s controllability matrix \[B, AB, …\], and transposition preserves rank (our own). The Kalman rank tests say that full rank means every state is reachable, or every initial state is distinguishable (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “Now controllability of the original system corresponds to observability of the dual, and vice versa.”

**Sources:** none listed.

### Companion coordinates make pole placement direct subtraction

**Remember:** Controllable canonical form puts characteristic coefficients in row n, making pole placement simple subtraction.

*True by definition.* Rank \#5620. MSC 93B10 (Canonical structure), 93B55. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a controllable single-input linear system, controllable canonical form is the basis in which A is a companion matrix (superdiagonal ones and negated characteristic coefficients in the bottom row) and B = \[0, …, 0, 1\]ᵀ.

**Problem.** Every controllable linear system admits a state-feedback gain u = −Kx that assigns the closed-loop characteristic polynomial of A − BK to any desired monic real polynomial.

**How the definition helps.** Because B has a single 1 in its last entry, subtracting BK only changes the bottom row of A, where the characteristic polynomial coefficients sit visibly (our own). Matching any desired coefficients is then elementary subtraction, and transforming back recovers K (yielding Ackermann's formula) (our own). All work shifts to computing the invertible change of basis from the controllability matrix (our own).

**Wikipedia:** [State-space representation](https://en.wikipedia.org/wiki/State-space_representation), [Full state feedback](https://en.wikipedia.org/wiki/Full_state_feedback). It says: “This state-space realization is called controllable canonical form because the resulting model is guaranteed to be controllable (i.e., because the control enters a chain of integrators, it has the ability to move every state).”

**Sources:**

- W. M. Wonham, On pole assignment in multi-input controllable linear systems, IEEE Trans. Autom. Control 12 (1967) 660–665

### Stabilizability isolates the exact modes feedback must move

**Remember:** A linear system is stabilizable when every uncontrollable mode is stable, iff some feedback u = −Kx stabilizes.

*Rules out counterexamples.* Rank \#7016. MSC 93B05 (Controllability), 93D15. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A linear time-invariant pair (A, B) is stabilizable if every uncontrollable eigenvalue of A lies in the open left half-plane (or inside the open unit disk in discrete time).

**Problem.** There exists a state-feedback gain K making A − BK asymptotically stable if and only if (A, B) is stabilizable.

**How the definition helps.** Uncontrollable eigenvalues are fixed under every feedback A − BK, so stabilization requires them to decay on their own (our own). Conversely, decomposing into controllable and uncontrollable blocks lets pole placement move all controllable eigenvalues left while the uncontrollable block is already Hurwitz (our own). Relaxing full controllability to stabilizability removes unnecessary control demands on naturally damped modes (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “A slightly weaker notion than controllability is that of stabilizability. A system is said to be stabilizable when all uncontrollable state variables can be made to have stable dynamics.”

**Sources:**

- W. M. Wonham, Linear Multivariable Control: A Geometric Approach, 3rd ed. (1985)

### Sensitivity functions expose the waterbed conservation law

**Remember:** Defining S = (1 + L)⁻¹ forces S + T = 1 and makes ∫ ln\|S(jω)\| dω = π ∑ Re p<sub>k</sub>, proving the waterbed tradeoff.

*Makes the theorem clean to state or prove.* Rank \#7062. MSC 93B35 (Sensitivity (robustness)), 93C80. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a feedback loop with open-loop transfer function L = PC, the sensitivity function is S = (1 + L)⁻¹ (mapping disturbances to output) and the complementary sensitivity is T = L(1 + L)⁻¹ (mapping sensor noise to output).

**Problem.** Because S + T = 1 identically, disturbance rejection and sensor-noise attenuation cannot both be small at the same frequency; moreover, when L has relative degree ≥ 2, Bode's integral ∫<sub>0</sub><sup>∞</sup> ln\|S(jω)\| dω = π ∑ Re(p<sub>k</sub>) forces any low-frequency reduction in \|S\| to raise \|S\| elsewhere.

**How the definition helps.** Packaging the return difference into S = (1 + L)⁻¹ makes S + T = 1 an algebraic tautology and lets Cauchy's integral formula on ln S(s) over the right half-plane count unstable poles p<sub>k</sub> directly (our own). Feedback cannot destroy sensitivity globally; it can only redistribute it across frequencies (our own).

**Wikipedia:** [Bode's sensitivity integral](https://en.wikipedia.org/wiki/Bode%27s_sensitivity_integral), [Sensitivity (control systems)](https://en.wikipedia.org/wiki/Sensitivity_%28control_systems%29). It says: “This equality shows that if sensitivity to disturbance is suppressed at some frequency range, it is necessarily increased at some other range. This has been called the "waterbed effect".”

**Sources:**

- H. W. Bode, Network Analysis and Feedback Amplifier Design (1945)
- J. S. Freudenberg and D. P. Looze, Right half plane poles and zeros and design tradeoffs in feedback systems, IEEE Trans. Autom. Control 30 (1985) 555–565

### Similarity conjugation preserves transfer functions

**Remember:** Conjugating (A, B, C) by invertible T leaves transfer functions fixed, and all minimal realizations are similar.

*True by definition.* Rank \#7109. MSC 93B17 (Transformations), 93B20. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Two state-space triples (A, B, C) and (Ā, B̄, C̄) are algebraically equivalent (similar) if an invertible matrix T satisfies Ā = T⁻¹AT, B̄ = T⁻¹B, and C̄ = CT, corresponding to the linear coordinate change z = T⁻¹x.

**Problem.** Kalman's state-space isomorphism theorem states that any two minimal realizations of the same rational transfer function are related by a unique similarity transformation T, and similarity leaves transfer functions, eigenvalues, controllability, and observability invariant.

**How the definition helps.** Inserting T T⁻¹ inside C(sI − A)⁻¹B cancels T immediately to preserve the transfer function, while for two minimal realizations the equality O₁ C₁ = O₂ C₂ of their Hankel matrices forces T = O₂⁺ O₁ to be the unique invertible intertwining map (our own). Computing T well-conditionedly prefers balanced coordinates (our own).

**Wikipedia:** [Matrix similarity](https://en.wikipedia.org/wiki/Matrix_similarity). It says: “In linear algebra, two n-by-n matrices A and B are called similar if there exists an invertible n-by-n matrix P such that B = P⁻¹AP. Two matrices are similar if and only if they represent the same linear map under two possibly different bases, with P being the change-of-basis matrix.”

**Sources:**

- C.-T. Chen, Linear System Theory and Design (1999)

### Jordan canonical form decouples linear modes

**Remember:** Jordan blocks decouple linear dynamics into scalar chains whose bottom rows read off controllability directly.

*Makes the theorem clean to state or prove.* Rank \#7160. MSC 93B10 (Canonical structure), 93B60. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Jordan normal form writes any complex n×n matrix A = T J T⁻¹ as a block-diagonal matrix of upper-bidiagonal Jordan blocks with eigenvalues λ<sub>i</sub> on the diagonal and ones on the superdiagonal. In modal coordinates z = T⁻¹ x, each Jordan chain evolves independently.

**Problem.** In Jordan modal coordinates, an LTI system is controllable if and only if for each distinct eigenvalue the rows of T⁻¹ B corresponding to the last rows of all Jordan blocks of that eigenvalue are linearly independent.

**How the definition helps.** Decoupling A into Jordan blocks exposes exactly which states receive input directly versus through superdiagonal chains, making modal controllability and stability readable directly from single rows of T⁻¹ B and CT (our own). Because Jordan forms are numerically ill-conditioned for nearly defective matrices, Schur form is preferred in computation (our own).

**Wikipedia:** [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form). It says: “In linear algebra, a Jordan normal form, also known as a Jordan canonical form, is an upper triangular matrix of a particular form called a Jordan matrix representing a linear operator on a finite-dimensional vector space with respect to some basis.”

**Sources:**

- T. Kailath, Linear Systems (1980)

### The Hautus test isolates uncontrollable eigenvalues

**Remember:** Checking rank\[λI − A, B\] = n at each eigenvalue λ detects uncontrollable modes without taking matrix powers.

*True by definition.* Rank \#9175. MSC 93B05 (Controllability), 93B60. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an n-state pair (A, B), the Popov–Belevitch–Hautus (PBH) test checks whether the matrix \[λI − A, B\] has full row rank n at each complex eigenvalue λ of A.

**Problem.** The pair (A, B) is controllable if and only if rank\[λI − A, B\] = n for every eigenvalue λ of A, and stabilizable if and only if this holds for every eigenvalue with Re λ ≥ 0.

**How the definition helps.** A row drop at λ means some left eigenvector vᵀ of A satisfies vᵀA = λvᵀ and vᵀB = 0, so the scalar projection vᵀx obeys (vᵀx)′ = λ(vᵀx) completely immune to input u (our own). Testing modes one by one avoids ill-conditioned powers A<sup>k</sup> B and immediately separates stable from unstable uncontrollable modes (our own).

**Wikipedia:** [Hautus lemma](https://en.wikipedia.org/wiki/Hautus_lemma). It says: “For all λ ∈ ℂ that are eigenvalues of A it holds that rank\[λI − A, B\] = n”

**Sources:**

- M. L. J. Hautus, Controllability and observability conditions of linear autonomous systems, Indag. Math. 72 (1969) 443–448

### Ackermann's formula computes pole-placing gains directly

**Remember:** Evaluating target polynomial φ(A) on the controllability inverse yields the pole-placing gain directly.

*True by definition.* Rank \#9222. MSC 93B52 (Feedback control), 93B55. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a controllable single-input linear system ẋ = Ax + bu and desired monic closed-loop characteristic polynomial φ(s), Ackermann's formula defines the feedback gain K = \[0, …, 0, 1\] \[b, Ab, …, A<sup>n−1</sup>b\]⁻¹ φ(A).

**Problem.** Applying u = −Kx places the eigenvalues of A − bK at the exact roots of φ(s) without transforming (A, b) into companion coordinates.

**How the definition helps.** By Cayley–Hamilton, φ(A − bK) = 0; expanding powers of A − bK shows that \[0, …, 0, 1\] C⁻¹ annihilates every term containing b, Ab, …, A<sup>n−2</sup>b and isolates K directly from φ(A) (our own). Because C⁻¹ is ill-conditioned for high order n, Schur-based pole assignment is preferred numerically (our own).

**Wikipedia:** [Ackermann's formula](https://en.wikipedia.org/wiki/Ackermann%27s_formula). It says: “In control theory, Ackermann's formula provides a method for designing controllers to achieve desired system behavior by directly calculating the feedback gains needed to place the closed-loop system's poles (eigenvalues) at specific locations (pole allocation problem).”

**Sources:**

- J. Ackermann, Der Entwurf linearer Regelungssysteme im Zustandsraum, Regelungstechnik (1972)

### Null controllability steers every state to the origin

**Remember:** Steering to zero (null controllability) weakens reachability so singular discrete and PDE maps stay tractable.

*True by definition.* Rank \#10112. MSC 93B05 (Controllability), 93C55. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A control system is null controllable in time T if every initial state x₀ can be steered to the origin x(T) = 0 by an admissible input, whereas reachability requires steering 0 to arbitrary targets. In discrete time x<sub>k+1</sub> = A x<sub>k</sub> + B u<sub>k</sub>, null controllability holds iff im(Aⁿ) ⊂ im(\[B, AB, …, A<sup>n−1</sup>B\]).

**Problem.** When A is singular in discrete time (or in diffusive PDEs like the heat equation), null controllability is strictly weaker than reachability yet is the exact condition for deadbeat regulation and adjoint observability.

**How the definition helps.** Targeting 0 rather than arbitrary states lets nilpotent or exponentially decaying modes vanish on their own instead of demanding inputs to invert A, giving im(Aⁿ) ⊂ im(C) directly from x<sub>n</sub> = Aⁿ x₀ + C U = 0 (our own). For PDEs, proving the dual observability inequality on the adjoint equation is the main analytic step (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “Controllability is an important property of a control system and plays a crucial role in many regulation problems, such as the stabilization of unstable systems using feedback, tracking problems, obtaining optimal control strategies, or, simply prescribing an input that has a desired effect on the state.”

**Sources:**

- E. D. Sontag, Mathematical Control Theory, 2nd ed. (1998)

### Placing all discrete poles at zero gives finite-step settling

**Remember:** Placing all discrete closed-loop poles at zero makes A − BK nilpotent, settling any state in at most n steps.

*True by definition.* Rank \#10157. MSC 93B55 (Pole and zero placement problems), 93C55. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A deadbeat state-feedback controller for a discrete-time linear system x<sub>k+1</sub> = Ax<sub>k</sub> + Bu<sub>k</sub> chooses K so that the closed-loop characteristic polynomial is det(zI − (A − BK)) = zⁿ, placing all closed-loop poles at the origin of the z-plane.

**Problem.** Whenever (A, B) is controllable (or null controllable), deadbeat feedback drives every initial state x₀ ∈ ℝⁿ to the exact origin in at most n discrete time steps — a finite-time behavior impossible for continuous-time LTI feedback.

**How the definition helps.** Because the characteristic polynomial is zⁿ, Cayley–Hamilton gives (A − BK)ⁿ = 0 immediately, so x<sub>n</sub> = (A − BK)ⁿ x₀ = 0 in one line (our own). Deadbeat gains can demand large actuator spikes and inter-sample ripple when sampling periods are small (our own).

**Wikipedia:** [Dead-beat control](https://en.wikipedia.org/wiki/Dead-beat_control). It says: “In discrete-time control theory, the dead-beat control problem consists of finding what input signal must be applied to a system in order to bring the output to the steady state in the smallest number of time steps. For an Nth-order linear system it can be shown that this minimum number of steps will be at most N ... The solution is to apply feedback such that all poles of the closed-loop transfer function are at the origin of the z-plane.”

**Sources:**

- K. J. Åström, B. Wittenmark, Computer-Controlled Systems (1997)

### Detectability permits a convergent observer

**Remember:** A linear system is detectable when every unobservable free motion decays, letting a convergent observer exist.

*Rules out counterexamples.* Rank \#10786. MSC 93B07 (Observability), 93B53. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finite-dimensional continuous-time linear system with constant coefficients is detectable if every zero-input motion with identically zero output tends to zero. In words, whatever the output cannot see dies out by itself.

**Problem.** A linear observer estimates the state from the known input and measured output. An observer whose estimation error decays exponentially for every initial error exists exactly when the system is detectable.

**How the definition helps.** An error that the output never shows gets no correction, so it must decay on its own (our own). In the observability decomposition, detectability makes the unobservable block stable, and pole placement stabilizes the observable block, so the triangular error system decays exponentially (our own). For example, x′ = x with zero output hides a growing error that no observer can correct (our own).

**Wikipedia:** [Observability](https://en.wikipedia.org/wiki/Observability). It says: “A system is detectable if all the unobservable states are stable.”

**Sources:** none listed.

### Prediction-error models identify black-box plants

**Remember:** Minimizing squared one-step-ahead prediction residuals yields consistent, efficient black-box plant estimates.

*Makes the theorem clean to state or prove.* Rank \#10835. MSC 93B30 (System identification), 93E12. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In prediction-error system identification, a parameterized plant-and-noise model (G(q, θ), H(q, θ)) defines the one-step-ahead predictor ŷ(t \| t − 1; θ) = H⁻¹ G u(t) + (1 − H⁻¹) y(t), and the estimate θ̂<sub>N</sub> minimizes the sample mean squared prediction error N⁻¹ ∑ (y(t) − ŷ(t \| t − 1; θ))².

**Problem.** Under informative (persistently exciting) inputs, the prediction-error estimate converges almost surely to the closest model in the parameterized set (and to the exact true system when it lies in the model class), achieving the Cramér–Rao variance bound for Gaussian innovations.

**How the definition helps.** Because the true innovations e(t) are independent of all past data, decomposing y − ŷ = (ŷ<sub>true</sub> − ŷ) + e makes the cross term vanish asymptotically, placing the unique global minimum of the limit loss directly at the true predictor (our own). Nonconvexity in H⁻¹ for ARMAX or Box–Jenkins models still requires numerical optimization (our own).

**Wikipedia:** [System identification](https://en.wikipedia.org/wiki/System_identification). It says: “The field of system identification uses statistical methods to build mathematical models of dynamical systems from measured data. ... A common approach is to start from measurements of the behavior of the system and the external influences (inputs to the system) and try to determine a mathematical relation between them without going into many details of what is actually happening inside the system; this approach is called black box system identification.”

**Sources:**

- L. Ljung, System Identification: Theory for the User (1999)

### Lead–lag pole-zero pairs shape local phase and gain

**Remember:** A real zero-pole pair (s+z)/(s+p) injects local phase lead or DC gain without disturbing distant frequencies.

*Makes the theorem clean to state or prove.* Rank \#12125. MSC 93B51 (Design techniques (robust design, computer-aided design, etc.)), 93C80. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A lead–lag compensator is a rational first-order block K (s + z)/(s + p) with positive real zero z and pole p: lead (z &lt; p) adds positive phase centered at √(zp), whereas lag (z &gt; p) raises low-frequency gain by z/p while leaving crossover phase nearly untouched.

**Problem.** A single lead network adds up to arcsin((p−z)/(p+z)) of phase margin at its geometric-mean frequency √(zp), and cascading lead with lag independently tunes transient damping and steady-state error.

**How the definition helps.** Evaluating arg((jω + z)/(jω + p)) = arctan(ω/z) − arctan(ω/p) peaks cleanly at ω = √(zp) and decays to zero away from \[z, p\], localizing frequency shaping to one decade at a time (our own). Excess lead boosts high-frequency sensor noise by p/z, imposing a fundamental noise-margin trade-off (our own).

**Wikipedia:** [Lead–lag compensator](https://en.wikipedia.org/wiki/Lead%E2%80%93lag_compensator). It says: “A lead–lag compensator is a component in a control system that improves an undesirable frequency response in a feedback and control system. It is a fundamental building block in classical control theory.”

**Sources:**

- G. F. Franklin, J. D. Powell, A. Emami-Naeini, Feedback Control of Dynamic Systems (2015)

### Strict properness prevents algebraic loops

**Remember:** A strictly proper transfer function vanishes at ∞, removing direct feedthrough so feedback loops are well-posed.

*Rules out counterexamples.* Rank \#13241. MSC 93B52 (Feedback control), 93C05. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A scalar rational transfer function is proper if its numerator has degree at most that of its denominator. It is strictly proper if it is zero or its numerator has smaller degree than its denominator. Equivalently, a strictly proper transfer function tends to zero at high frequency.

**Problem.** Connect two proper finite-dimensional scalar linear time-invariant systems in feedback. If either transfer function is strictly proper, the current states and external inputs uniquely determine both current inputs.

**How the definition helps.** A strictly proper system has no direct term from input to output, so its output comes from its state alone (our own). So that output can be computed first and then fed to the other system (our own). If both systems have direct terms, the loop equation can fail: a static gain of −1 in negative feedback gives y = −(r − y), impossible for nonzero r (our own).

**Wikipedia:** [Proper transfer function](https://en.wikipedia.org/wiki/Proper_transfer_function). It says: “A strictly proper transfer function will approach zero as the frequency approaches infinity”

**Sources:** none listed.

### Bandwidth sampling preserves exact continuous-time signals

**Remember:** Sampling above twice signal bandwidth keeps spectral copies disjoint so sinc interpolation recovers x(t).

*Rules out counterexamples.* Rank \#3316. MSC 93C57 (Sampled-data control/observation systems), 93C62. arXiv eess.SP, eess.SY. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A continuous-time signal x(t) is bandlimited to B hertz if its Fourier transform X(f) vanishes for \|f\| &gt; B. Sampling uniformly at rate f<sub>s</sub> = 1/T replicates X(f) periodically at shifts k f<sub>s</sub>.

**Problem.** The Nyquist–Shannon sampling theorem states that if f<sub>s</sub> &gt; 2B, no spectral replicas overlap (zero aliasing) and x(t) is reconstructed exactly from its discrete samples {x(nT)} by the Whittaker–Shannon sinc interpolation series.

**How the definition helps.** Because the Fourier transform of the impulse train ∑ x(nT) δ(t − nT) is simply f<sub>s</sub> ∑ X(f − k f<sub>s</sub>), requiring f<sub>s</sub> &gt; 2B separates the periodic copies cleanly so an ideal low-pass boxcar filter extracts X(f) without distortion (our own). In real-time feedback loops, anti-aliasing filters add phase lag that must be budgeted into closed-loop stability margins (our own).

**Wikipedia:** [Nyquist–Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem). It says: “In the case of uniformly spaced (periodic) sampling, it establishes a sufficient condition on the sample rate that permits a discrete sequence of samples to capture all the information from a continuous-time signal of finite bandwidth, such that the original signal can be reconstructed exactly from those samples.”

**Sources:**

- C. E. Shannon, Communication in the Presence of Noise, Proc. IRE (1949)

### Singular values generalize frequency gain to MIMO directions

**Remember:** Max and min singular values of G(jω) measure worst- and best-case directional gain for MIMO loop shaping.

*True by definition.* Rank \#4358. MSC 93C35 (Multivariable systems, multidimensional control systems), 93B35. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** At each frequency ω, the singular value decomposition G(jω) = U Σ V\* of a MIMO transfer matrix defines its principal gains σ<sub>max</sub>(G(jω)) = max<sub>‖u‖=1</sub> ‖G(jω)u‖ and σ<sub>min</sub>(G(jω)) = min<sub>‖u‖=1</sub> ‖G(jω)u‖, with right and left singular vectors giving input and output directions.

**Problem.** Unlike eigenvalues of G(jω), which can underestimate gain wildly on non-normal plants, the singular values σ<sub>max</sub> and σ<sub>min</sub> exactly quantify multivariable disturbance amplification, reference tracking, and unstructured multiplicative stability margins.

**How the definition helps.** Because U and V are unitary (norm-preserving), ‖G(jω)u‖₂ ranges tightly between σ<sub>min</sub> and σ<sub>max</sub> across all unit input vectors, reducing multivariable loop shaping directly to pushing σ<sub>min</sub>(GK) high at low frequencies and σ<sub>max</sub>(GK) low at high frequencies (our own). Non-square or ill-conditioned plants with large σ<sub>max</sub>/σ<sub>min</sub> still demand directional analysis (our own).

**Wikipedia:** [Singular value decomposition](https://en.wikipedia.org/wiki/Singular_value_decomposition). It says: “Specifically, the singular value decomposition of an m×n complex matrix M is a factorization of the form M = U Σ V\*, where U is an m×m complex unitary matrix, Σ is an m×n rectangular diagonal matrix with non-negative real numbers on the diagonal, V is an n×n complex unitary matrix”

**Sources:**

- J. C. Doyle, G. Stein, Multivariable Feedback Design: Concepts for a Classical/Modern Synthesis, IEEE TAC (1981)

### Jury determinants test unit-disk stability without factoring

**Remember:** Jury's recursive table tests whether all discrete poles lie inside the open unit disk from coefficients alone.

*True by definition.* Rank \#7208. MSC 93C55 (Discrete-time control/observation systems), 93D05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a real discrete-time characteristic polynomial p(z) = a<sub>n</sub> zⁿ + ⋯ + a₀, the Jury array constructs successively lower-degree polynomials via 2×2 determinants pairing coefficients with their reverse-order reflections, analogous to the Schur–Cohn reduction.

**Problem.** Jury's stability criterion states that every root of p(z) lies strictly inside the open unit disk \|z\| &lt; 1 if and only if p(1) &gt; 0, (−1)ⁿ p(−1) &gt; 0, \|a₀\| &lt; a<sub>n</sub>, and every leading coefficient inequality in the Jury table holds.

**How the definition helps.** By Rouché's theorem, forming p<sub>k−1</sub>(z) = a<sub>k</sub> p<sub>k</sub>(z) − a₀ z<sup>k</sup> p<sub>k</sub>(1/z) strips one root outside the unit circle at a time whenever \|a₀\| &lt; \|a<sub>k</sub>\|, certifying Schur stability in O(n²) arithmetic operations without computing roots (our own). Roots lying right on the unit circle produce a zero row requiring singular-case analysis (our own).

**Wikipedia:** [Jury stability criterion](https://en.wikipedia.org/wiki/Jury_stability_criterion). It says: “In signal processing and control theory, the Jury stability criterion is a method of determining the stability of a discrete-time, linear system by analysis of the coefficients of its characteristic polynomial. It is the discrete time analogue of the Routh–Hurwitz stability criterion.”

**Sources:**

- E. I. Jury, Theory and Application of the z-Transform Method (1964)

### Dirac delta distributions formalize impulsive control jumps

**Remember:** Weighted Dirac delta inputs formalize instantaneous state jumps inside the linear variation-of-constants ODE.

*Makes the theorem clean to state or prove.* Rank \#8146. MSC 93C27 (Impulsive control/observation systems), 93C30. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An impulsive control input u(t) = ∑<sub>k</sub> v<sub>k</sub> δ(t − t<sub>k</sub>) combines Dirac delta distributions at discrete impulse times t<sub>k</sub> with continuous flow ẋ = f(x) between impulses, inducing instantaneous state jumps Δx(t<sub>k</sub>) = B v<sub>k</sub>.

**Problem.** In impulsive linear and nonlinear systems (such as orbital spacecraft burns or sampled-reset stabilization), stability follows whenever the product of continuous-flow growth over each dwell interval and discrete jump contraction stays strictly below 1.

**How the definition helps.** Allowing measure-valued Dirac inputs lets distributional integration fold instantaneous jumps Δx(t<sub>k</sub>) = B v<sub>k</sub> into the same variation-of-constants framework as smooth controls, collapsing stability to checking one combined flow-plus-jump Lyapunov ratio per impulse interval (our own). Extending impulsive control to nonlinear systems where B(x) depends on x requires graph-completion (Bressan–Rampazzo) limits (our own).

**Wikipedia:** [Dirac delta function](https://en.wikipedia.org/wiki/Dirac_delta_function). It says: “In mathematical analysis, the Dirac delta function (or δ distribution), also known as the unit impulse, is a generalized function on the real numbers, whose value is zero everywhere except at zero, where it is infinite, and whose integral over the entire real line is equal to one.”

**Sources:**

- T. Yang, Impulsive Control Theory (2001)

### Gain scheduling patches linear controllers across regimes

**Remember:** Interpolating linearized controllers along slowly varying equilibria stabilizes across nonlinear envelopes.

*Makes the theorem clean to state or prove.* Rank \#8181. MSC 93C10 (Nonlinear systems in control theory), 93B51. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Gain scheduling parameterizes a nonlinear plant's equilibrium manifold by measurable scheduling variables α (such as altitude and Mach number), designs a linear controller K(α) for each frozen-α linearization, and smoothly interpolates K(α(t)) online.

**Problem.** Rugh and Shamma's slow-variation theorem states that if every frozen-parameter closed-loop linearization A<sub>cl</sub>(α) is Hurwitz and the scheduling parameter varies slowly enough (‖α̇‖ sufficiently small), the gain-scheduled nonlinear closed loop is locally exponentially stable.

**How the definition helps.** Freezing α lets each point solve a Lyapunov equation P(α) A<sub>cl</sub>(α) + A<sub>cl</sub>(α)ᵀ P(α) = −I; differentiating V = xᵀ P(α(t)) x adds only an O(‖α̇‖) perturbation xᵀ Ṗ x that stays dominated by −‖x‖² for slow scheduling (our own). Fast parameter jumps can still destabilize frozen-stable loops unless a common or parameter-dependent LMI holds (our own).

**Wikipedia:** [Gain scheduling](https://en.wikipedia.org/wiki/Gain_scheduling). It says: “In control theory, gain scheduling is an approach to control of nonlinear systems that uses a family of linear controllers, each of which provides satisfactory control for a different operating point of the system. One or more observable variables, called the scheduling variables, are used to determine what operating region the system is currently in”

**Sources:**

- W. J. Rugh, J. S. Shamma, Research on Gain Scheduling, Automatica (2000)

### Petri-net incidence matrices verify discrete invariants linearly

**Remember:** Petri-net incidence matrices turn token flow into m′ = m + Cσ and conservation invariants into yᵀC = 0.

*True by definition.* Rank \#8222. MSC 93C65 (Discrete event control/observation systems), 93A16, 00A71. arXiv cs.SY, cs.FL. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Petri net is a directed bipartite graph of places (holding nonnegative token counts m) and transitions whose firing updates the marking vector by the state equation m<sub>k+1</sub> = m<sub>k</sub> + C σ<sub>k</sub>, where C is the integer incidence matrix. A place invariant (P-invariant) is a nonnegative integer vector y satisfying yᵀ C = 0.

**Problem.** Every P-invariant y guarantees the exact conservation law yᵀ m = yᵀ m₀ across all reachable markings regardless of firing order, directly certifying boundedness and synthesizing linear place-invariant supervisors to enforce mutual exclusion and prevent deadlock.

**How the definition helps.** Left-multiplying m = m₀ + C σ by yᵀ annihilates C σ identically regardless of which concurrent transitions fire, replacing exponential reachability-graph exploration with nullspace linear algebra over ℤ (our own). Because m = m₀ + C σ is only necessary for reachability, avoiding spurious solutions and livelocks needs structural siphon checks (our own).

**Wikipedia:** [Petri net](https://en.wikipedia.org/wiki/Petri_net). It says: “A Petri net, also known as a place/transition net (PT net), is one of several mathematical modeling languages for the description of distributed systems. It is a class of discrete event dynamic system. A Petri net is a directed bipartite graph that has two types of elements: places and transitions.”

**Sources:**

- T. Murata, Petri Nets: Properties, Analysis and Applications, Proc. IEEE (1989)

### Shift operators turn discrete recurrences into polynomial algebra

**Remember:** Writing (q x)k = x{k+1} turns discrete difference equations into polynomials A(q)y = B(q)u for ring algebra.

*True by definition.* Rank \#9268. MSC 93C55 (Discrete-time control/observation systems), 93B25. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The forward shift operator q acts on a discrete-time sequence {x<sub>k</sub>} by (q x)k = x{k+1} (with backward lag operator q⁻¹ shifting to x<sub>k−1</sub>). Any constant-coefficient linear difference equation writes compactly as A(q) y<sub>k</sub> = B(q) u<sub>k</sub> for polynomials A, B.

**Problem.** Treating q as an algebraic indeterminate lets pole-placement controllers R(q) u = T(q) r − S(q) y be solved directly via the polynomial Diophantine equation A(q) R(q) + B(q) S(q) = A<sub>cl</sub>(q).

**How the definition helps.** Because the shift operator commutes with constant scalars and powers of itself, manipulating difference equations becomes ordinary polynomial arithmetic over ℝ\[q\], exposing common pole-zero factors and exact causal controller degrees immediately (our own). Ensuring numerical conditioning for fast sampling replaces q with the delta operator δ = (q − 1)/h (our own).

**Wikipedia:** [Shift operator](https://en.wikipedia.org/wiki/Shift_operator). It says: “In mathematics, and in particular functional analysis, the shift operator, also known as the translation operator, is an operator that takes a function x ↦ f(x) to its translation x ↦ f(x + a). In time series analysis, the shift operator is called the lag operator.”

**Sources:**

- K. J. Åström, B. Wittenmark, Computer-Controlled Systems (1997)

### Transfer matrices extend frequency algebra to MIMO plants

**Remember:** Collecting Laplace ratios into G(s) = C(sI−A)⁻¹B + D extends feedback algebra and Nyquist tests to MIMO.

*Makes the theorem clean to state or prove.* Rank \#9326. MSC 93C35 (Multivariable systems, multidimensional control systems), 93C05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a multi-input multi-output (MIMO) LTI system with m inputs and p outputs, the transfer function matrix G(s) = C(sI − A)⁻¹B + D is the p×m matrix of rational functions mapping Y(s) = G(s) U(s). Under negative feedback K(s), the sensitivity matrix is S(s) = (I + G(s)K(s))⁻¹.

**Problem.** MIMO closed-loop stability is governed by the return-difference determinant det(I + G(s)K(s)), whose Nyquist encirclements count unstable closed-loop poles just as 1 + L(s) does in scalar loops.

**How the definition helps.** Packaging cross-channel couplings into a single rational matrix turns series interconnection into matrix multiplication G₂G₁ and feedback into (I + GK)⁻¹G, while preserving non-commutativity between plant-input and plant-output loop breaks (our own). Because directions matter, scalar entrywise margins can hide severe multivariable ill-conditioning (our own).

**Wikipedia:** [Transfer function matrix](https://en.wikipedia.org/wiki/Transfer_function_matrix). It says: “In control system theory, and various branches of engineering, a transfer function matrix, or just transfer matrix is a generalisation of the transfer functions of single-input single-output (SISO) systems to multiple-input and multiple-output (MIMO) systems. The matrix relates the outputs of the system to its inputs.”

**Sources:**

- S. Skogestad, I. Postlethwaite, Multivariable Feedback Control, 2nd ed. (2005)

### Inverse kinematics maps task-space targets to joint coordinates

**Remember:** Inverting the kinematic Jacobian J(q) turns nonlinear end-effector tracking into linear velocity control J⁺ẋ<sub>d</sub>.

*Makes the theorem clean to state or prove.* Rank \#10209. MSC 93C85 (Automated systems (robots, etc.) in control theory), 93B52. arXiv cs.RO, eess.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a manipulator whose forward kinematics x = f(q) maps joint angles q ∈ ℝⁿ to end-effector pose x ∈ ℝᵐ, inverse kinematics solves f(q) = x<sub>d</sub>. Differentiating yields the linear velocity map ẋ = J(q) q̇ via the geometric Jacobian J(q) = ∂f/∂q.

**Problem.** Away from kinematic singularities where J(q) loses rank, resolved-motion rate control q̇ = J⁺(q)(ẋ<sub>d</sub> + K e) + (I − J⁺J) q̇₀ drives task-space tracking error exponentially to zero while using the nullspace projector I − J⁺J for secondary obstacle or joint-limit objectives.

**How the definition helps.** Differentiating x = f(q) linearizes the transcendental trigonometric map into J(q) q̇, so the Moore–Penrose pseudoinverse J⁺ gives the minimum-norm joint velocity tracking ẋ<sub>d</sub> and decomposes ℝⁿ orthogonally into task motion plus self-motion (our own). Passing safely near singularities where σ<sub>min</sub>(J) → 0 requires damped least squares (our own).

**Wikipedia:** [Inverse kinematics](https://en.wikipedia.org/wiki/Inverse_kinematics). It says: “In computer animation and robotics, inverse kinematics (IK) is the mathematical process of calculating the variable joint parameters needed to place the end of a kinematic chain, such as a robot manipulator or an animation rig's hand or foot, in a given position and orientation”

**Sources:**

- R. M. Murray, Z. Li, S. S. Sastry, A Mathematical Introduction to Robotic Manipulation (1994)

### Relative gain arrays expose MIMO loop pairing interactions

**Remember:** The Hadamard product G ∘ (G⁻¹)ᵀ is unit-invariant and instantly rules out negative-RGA MIMO loop pairings.

*True by definition.* Rank \#10886. MSC 93C35 (Multivariable systems, multidimensional control systems), 93C83. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a nonsingular square steady-state gain matrix G = G(0), Bristol's relative gain array (RGA) is the entrywise (Hadamard) product Λ(G) = G ∘ (G⁻¹)ᵀ, where λ<sub>ij</sub> equals the ratio of open-loop gain (∂y<sub>i</sub>/∂u<sub>j</sub>)\_{u<sub>k≠j</sub>} to closed-loop gain (∂y<sub>i</sub>/∂u<sub>j</sub>)\_{y<sub>k≠i</sub>}. Every row and column of Λ sums to 1.

**Problem.** The RGA is invariant under arbitrary input and output unit rescalings, and pairing inputs to outputs on negative diagonal RGA entries guarantees that closing all loops either destabilizes the plant or becomes unstable if any single loop opens (fails integrity).

**How the definition helps.** Because scaling G to D₁ G D₂ multiplies G⁻¹ by D₂⁻¹ G⁻¹ D₁⁻¹ and cancels entrywise in G ∘ (G⁻¹)ᵀ, the RGA exposes intrinsic cross-channel coupling free of engineering units, and a negative λ<sub>ii</sub> means closing other loops flips the sign of loop i's steady-state gain (our own). Frequency-dependent RGA Λ(jω) extends pairing diagnostics to crossover frequencies (our own).

**Wikipedia:** [Relative gain array](https://en.wikipedia.org/wiki/Relative_gain_array). It says: “The relative gain array (RGA) is a classical widely used method for determining the best input-output pairings for multivariable process control systems. It has many practical open-loop and closed-loop control applications and is relevant to analyzing many fundamental steady-state closed-loop system properties”

**Sources:**

- E. H. Bristol, On a New Measure of Interaction for Multivariable Process Control, IEEE TAC (1966)

### Phase-locked loops synchronize oscillators via phase feedback

**Remember:** Feeding back sinusoidal phase error turns oscillator locking into Adler's circle ODE θ̇ = Δω − K sin θ.

*True by definition.* Rank \#10928. MSC 93C95 (Application models in control theory), 93C10. arXiv eess.SY, math.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A phase-locked loop (PLL) compares the phase of an input signal against a voltage-controlled oscillator (VCO) via a phase detector, filters the error, and drives the VCO frequency. In its first-order baseband model, the phase error θ obeys Adler's equation θ̇ = Δω − K sin θ.

**Problem.** Whenever the loop gain K exceeds the frequency detuning \|Δω\|, the PLL admits an exponentially stable phase-locked equilibrium θ\* = arcsin(Δω/K) (and adding an integrator in a type-II loop locks with zero phase error to any frequency step).

**How the definition helps.** Representing an oscillator by its phase turns a fast carrier-frequency circuit into a slow low-order ODE on the circle S¹, where stability and lock-in range \|Δω\| &lt; K follow immediately from the fixed points of Δω − K sin θ = 0 (our own). Proving global pull-in range for higher-order loop filters uses cylindrical Lyapunov functions and Tricomi's homoclinic bifurcation analysis (our own).

**Wikipedia:** [Phase-locked loop](https://en.wikipedia.org/wiki/Phase-locked_loop). It says: “A phase-locked loop (PLL) is a control system that generates an output signal whose phase is fixed relative to the phase of an input signal. Keeping the input and output phase in lockstep also implies a constant relationship between input and output frequencies.”

**Sources:**

- F. M. Gardner, Phaselock Techniques, 3rd ed. (2005)

### Small-parameter series expand perturbed trajectories linearly

**Remember:** Expanding x(t, ε) = x₀ + εx₁ + ⋯ reduces weakly perturbed nonlinear flows to linear variational ODEs.

*Makes the theorem clean to state or prove.* Rank \#10964. MSC 93C73 (Perturbations in control/observation systems), 93C15. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** In regular perturbation theory for ẋ = f(t, x, ε) with small parameter ε, the trajectory is expanded as a power series x(t, ε) = x₀(t) + ε x₁(t) + ε² x₂(t) + ⋯. Equating coefficients of ε<sup>k</sup> produces a recursive cascade of linear time-varying ODEs for the sensitivity corrections x<sub>k</sub>(t).

**Problem.** On any compact time interval \[0, T\], the truncated regular perturbation series approximates the exact perturbed trajectory to error O(ε<sup>N+1</sup>), and the first-order term x₁(t) obeys the exact linear variational sensitivity equation ẋ₁ = (∂f/∂x) x₁ + ∂f/∂ε.

**How the definition helps.** Differentiating the ODE formally with respect to ε isolates all nonlinearities inside the nominal solution x₀(t), so every higher correction x<sub>k</sub>(t) solves the exact same linearized operator with known forcing from x₀, …, x<sub>k−1</sub> (our own). Over infinite time horizons, secular terms break uniform validity unless the nominal solution is exponentially stable or multiscale coordinates are introduced (our own).

**Wikipedia:** [Perturbation theory](https://en.wikipedia.org/wiki/Perturbation_theory). It says: “In regular perturbation theory, the solution is expressed as a power series in a small parameter ε. The first term is the known solution to the solvable problem. Successive terms in the series at higher powers of ε usually become smaller.”

**Sources:**

- H. K. Khalil, Nonlinear Systems, 3rd ed. (2002)

### Inverted pendulums benchmark unstable right-half-plane stabilization

**Remember:** An upright pendulum creates an unstable real pole p = √(g/l), forcing minimum bandwidth and sensitivity peaks.

*Makes the theorem clean to state or prove.* Rank \#11346. MSC 93C95 (Application models in control theory), 93D15. arXiv eess.SY, cs.RO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The cart-pole inverted pendulum balances a rod of length l above a horizontally actuated cart. Linearized around the upright equilibrium θ = 0, its transfer function has an unstable right-half-plane pole at s = +√(g/l) (and non-minimum-phase zero when regulating cart position).

**Problem.** The inverted pendulum proves concretely that stabilizing an open-loop unstable pole p &gt; 0 requires closed-loop bandwidth exceeding p and forces a strict sensitivity peak sup\_ω \|S(jω)\| &gt; 1 (and unbounded peak if the actuator delay τ exceeds 2/p).

**How the definition helps.** Because the linearized 4-state model is completely controllable despite having only one cart force input, it exhibits pole placement, energy-shaping swing-up, and Bode sensitivity limits in the simplest possible underactuated physical system (our own). Global swing-up plus upright catch requires hybrid switching between an energy controller and local LQR (our own).

**Wikipedia:** [Inverted pendulum](https://en.wikipedia.org/wiki/Inverted_pendulum). It says: “An inverted pendulum is a pendulum that has its center of mass above its pivot point. It is unstable and falls over without additional help. ... The inverted pendulum is a classic problem in dynamics and control theory and is used as a benchmark for testing control strategies.”

**Sources:**

- K. J. Åström, K. Furuta, Swinging Up a Pendulum by Energy Control, Automatica (2000)

### Describing functions predict limit cycles via first harmonics

**Remember:** Replacing a static nonlinearity by its first-harmonic gain N(A) predicts limit cycles at G(jω) = −1/N(A).

*Makes the theorem clean to state or prove.* Rank \#11386. MSC 93C10 (Nonlinear systems in control theory), 93C80, 70K40. arXiv eess.SY, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The sinusoidal-input describing function N(A) of a static memoryless nonlinearity φ(·) is the complex ratio of the fundamental harmonic of φ(A sin ωt) to the input sinusoid A sin ωt. It approximates φ by an amplitude-dependent quasi-linear gain.

**Problem.** In a feedback loop coupling φ with a low-pass linear plant G(s), harmonic balance predicts a self-sustained limit cycle of amplitude A and frequency ω at each intersection G(jω) = −1/N(A) in the complex plane.

**How the definition helps.** Because the low-pass linear plant G(jω) attenuates higher harmonics kω (k ≥ 2), balancing only the fundamental frequency reduces nonlinear oscillation search to intersecting two scalar curves G(jω) and −1/N(A) (our own). Rigorous error bounds proving an actual limit cycle near the intersection require Mees–Bergen contraction estimates (our own).

**Wikipedia:** [Describing function](https://en.wikipedia.org/wiki/Describing_function). It says: “It is based on quasi-linearization, which is the approximation of the non-linear system under investigation by a linear time-invariant (LTI) transfer function that depends on the amplitude of the input waveform. ... The describing function is ... a standard mathematical tool for analyzing limit cycles in closed-loop controllers”

**Sources:**

- A. Gelb, W. E. Vander Velde, Multiple-Input Describing Functions and Nonlinear System Design (1968)

### Boolean state graphs turn binary control into reachability

**Remember:** Encoding n binary states as basis vectors in ℝ<sup>2ⁿ</sup> turns nonlinear Boolean gates into linear matrix updates.

*True by definition.* Rank \#11423. MSC 93C29 (Boolean control/observation systems), 93C65. arXiv cs.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Boolean control network updates n binary variables x<sub>i</sub>(t+1) = f<sub>i</sub>(x(t), u(t)) ∈ {0, 1} synchronously via Boolean logic gates. Mapping each binary state to a standard basis vector in ℝ<sup>2ⁿ</sup> (the semi-tensor product representation) writes the dynamics as a linear transition x(t+1) = L u(t) x(t) over a 2ⁿ-node state transition graph.

**Problem.** Controllability, attractor stabilization, and optimal control of a Boolean control network reduce to exact Boolean-matrix reachability M<sub>k</sub> = ⋁<sub>j=1</sub><sup>k</sup> (∑<sub>u</sub> L<sub>u</sub>)<sup>j</sup> on the 2ⁿ-state transition graph.

**How the definition helps.** Lifting {0, 1}ⁿ to its 2ⁿ-dimensional indicator vector space makes every arbitrary nonlinear logic gate a linear permutation-like matrix, turning controllability into checking whether the reachability matrix has all positive entries (our own). Overcoming the exponential 2ⁿ state explosion for large biological networks requires network-structure or canalizing-function reductions (our own).

**Wikipedia:** [Boolean network](https://en.wikipedia.org/wiki/Boolean_network). It says: “A Boolean network consists of a discrete set of Boolean variables each of which has a Boolean function (possibly different for each variable) assigned to it which takes inputs from a subset of those variables and output that determines the state of the variable it is assigned to.”

**Sources:**

- D. Cheng, H. Qi, Z. Li, Analysis and Control of Boolean Networks: A Semi-tensor Product Approach (2011)

### Digital controllers map discrete Z-domains onto software

**Remember:** Cascading second-order biquad sections cuts digital pole sensitivity and overflow cycles under finite precision.

*Makes the theorem clean to state or prove.* Rank \#11791. MSC 93C62 (Digital control/observation systems), 93C57. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A digital controller implements a discrete-time transfer function C(z) = B(z)/A(z) as a finite-precision software difference equation between an ADC and DAC. Factoring C(z) into parallel or cascaded second-order (biquad) state-space sections replaces a single high-order companion polynomial.

**Problem.** Because roots of a high-degree direct-form polynomial can move catastrophically under tiny coefficient rounding (Wilkinson sensitivity), second-order cascade and balanced state-space realizations preserve closed-loop pole locations and suppress overflow limit cycles under fixed-point arithmetic.

**How the definition helps.** Isolating each complex-conjugate pole pair in its own 2×2 block keeps rounding perturbations inside each quadratic factor rather than coupling across degree-n derivatives ∂p/∂a<sub>k</sub> (our own). Analyzing exact granular quantization limit cycles still requires norm-based energy bounds (our own).

**Wikipedia:** [Digital control](https://en.wikipedia.org/wiki/Digital_control). It says: “Digital control is a branch of control theory that uses digital computers to act as system controllers. ... Since a digital computer is a discrete system, the Laplace transform is replaced with the Z-transform. Since a digital computer has finite precision (See quantization), extra care is needed to ensure the error in coefficients ... are not producing undesired or unplanned effects.”

**Sources:**

- G. F. Franklin, J. D. Powell, M. L. Workman, Digital Control of Dynamic Systems (1998)

### Padé rational approximants expose delay right-half-plane zeros

**Remember:** Rational Padé approximants of e<sup>−sτ</sup> expose right-half-plane zeros that explain delay bandwidth limits.

*Makes the theorem clean to state or prove.* Rank \#11810. MSC 93C43 (Delay control/observation systems), 93C80. arXiv eess.SY, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The \[m/n\] Padé approximant of a pure time delay e<sup>−sτ</sup> is the unique rational function P<sub>m</sub>(s)/Q<sub>n</sub>(s) whose Maclaurin series matches e<sup>−sτ</sup> up to order m + n (for instance \[1/1\]: (1 − τs/2)/(1 + τs/2)).

**Problem.** Every diagonal \[n/n\] Padé approximant of e<sup>−sτ</sup> is all-pass (unit magnitude on jω) with all poles in the open left half-plane and all zeros in the open right half-plane, explaining why time delays impose the same bandwidth ceiling ω<sub>c</sub> ≲ 1/τ as non-minimum-phase zeros.

**How the definition helps.** Replacing the transcendental factor e<sup>−sτ</sup> by P<sub>n</sub>(−sτ)/P<sub>n</sub>(sτ) embeds a delay system into standard finite-dimensional rational control tools while preserving exact low-frequency phase lag and revealing the destabilizing right-half-plane zero at s = +2/τ (our own). High-frequency approximation error still grows with ωτ unless the order n scales accordingly (our own).

**Wikipedia:** [Padé approximant](https://en.wikipedia.org/wiki/Pad%C3%A9_approximant). It says: “In mathematics, a Padé approximant is the "best" approximation of a function near a specific point by a rational function of given order. Under this technique, the approximant's power series agrees with the power series of the function it is approximating.”

**Sources:**

- S. Skogestad, I. Postlethwaite, Multivariable Feedback Control, 2nd ed. (2005)

### Proportional navigation nulls line-of-sight rotation for intercept

**Remember:** Accelerating proportionally to line-of-sight rate λ̇ nulls bearing rotation and solves intercept LQR optimally.

*True by definition.* Rank \#11838. MSC 93C95 (Application models in control theory), 93B52. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Proportional navigation commands lateral pursuer acceleration a<sub>c</sub> = N V<sub>c</sub> λ̇ proportional to the closing speed V<sub>c</sub> and the angular rotation rate λ̇ of the line-of-sight (LOS) vector to the target, with navigation constant N &gt; 2.

**Problem.** For a non-maneuvering target in linearized engagement kinematics, proportional navigation with N = 3 is the exact minimum-control-energy LQR optimal guidance law achieving zero miss distance at intercept time.

**How the definition helps.** Because constant LOS angle (λ̇ = 0) is the exact geometric invariant of a collision course, steering proportional to λ̇ makes the LOS rate decay as (1 − t/t<sub>f</sub>)<sup>N−2</sup> → 0 before impact whenever N &gt; 2 (our own). Against maneuvering targets, adding target acceleration estimates yields augmented proportional navigation (our own).

**Wikipedia:** [Proportional navigation](https://en.wikipedia.org/wiki/Proportional_navigation). It says: “Proportional navigation (also known as PN or Pro-Nav) is a guidance law (analogous to proportional control) ... It is based on the fact that two objects are on a collision course when their line of sight (LOS) does not change direction as the range closes. Proportional navigation dictates that the missile should accelerate ... at a rate proportional to the line of sight's rotation rate”

**Sources:**

- A. E. Bryson, Y.-C. Ho, Applied Optimal Control (1975)

### Membership-weighted rules blend local linear models smoothly

**Remember:** Convex-blending local linear plants with fuzzy weights lets a single common quadratic LMI prove stability.

*Makes the theorem clean to state or prove.* Rank \#12358. MSC 93C42 (Fuzzy control/observation systems), 93C10. arXiv cs.SY, eess.SY. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Takagi–Sugeno fuzzy control system writes nonlinear dynamics as a convex combination ẋ = ∑<sub>i</sub> h<sub>i</sub>(z) (A<sub>i</sub> x + B<sub>i</sub> u) of local linear models weighted by normalized fuzzy membership functions h<sub>i</sub>(z) ≥ 0, ∑ h<sub>i</sub>(z) = 1, paired with a parallel distributed compensator u = −∑<sub>j</sub> h<sub>j</sub>(z) K<sub>j</sub> x.

**Problem.** If a common symmetric positive-definite matrix P satisfies the quadratic Lyapunov LMI for every pair (A<sub>i</sub> − B<sub>i</sub> K<sub>j</sub> + A<sub>j</sub> − B<sub>j</sub> K<sub>i</sub>)/2 of local rule subsystems, the closed-loop fuzzy nonlinear system is globally exponentially stable.

**How the definition helps.** Because the membership weights satisfy h<sub>i</sub> h<sub>j</sub> ≥ 0 and ∑<sub>i,j</sub> h<sub>i</sub> h<sub>j</sub> = 1, pulling the positive weights outside xᵀ P ẋ collapses nonlinear stability testing directly into finitely many linear matrix inequalities on the local vertex models (our own). Reducing conservatism when a common P does not exist requires non-quadratic fuzzy Lyapunov functions (our own).

**Wikipedia:** [Fuzzy control system](https://en.wikipedia.org/wiki/Fuzzy_control_system). It says: “A fuzzy control system is a control system based on fuzzy logic – a mathematical system that analyzes analog input values in terms of logical variables that take on continuous values between 0 and 1, in contrast to classical or digital logic, which operates on discrete values of either 1 or 0”

**Sources:**

- K. Tanaka, H. O. Wang, Fuzzy Control Systems Design and Analysis: A Linear Matrix Inequality Approach (2001)

### Nichols contours read closed-loop resonance from open-loop curves

**Remember:** Constant \|L/(1+L)\| contours on log-magnitude vs. phase read closed-loop resonance peaks directly from L(jω).

*Makes the theorem clean to state or prove.* Rank \#12562. MSC 93C80 (Frequency-response methods in control theory), 93B51. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Nichols chart plots open-loop log-magnitude 20 log₁₀ \|L(jω)\| vertically against open-loop phase arg L(jω) horizontally, overlaid with precomputed M-contours of constant closed-loop magnitude \|L/(1+L)\| and N-contours of constant closed-loop phase.

**Problem.** Because scaling the loop gain K simply shifts the open-loop curve L(jω) vertically without changing its shape, the Nichols chart directly reads off gain margin, phase margin, and the exact closed-loop resonant peak M<sub>p</sub> for any gain K.

**How the definition helps.** Pulling the Möbius map L ↦ L/(1+L) back onto log-polar coordinates converts multiplicative gain tuning into rigid vertical translation against fixed M-contours, eliminating repeated closed-loop recalculation (our own). Like Bode plots, Nichols charts require knowing open-loop unstable poles when plants are open-loop unstable (our own).

**Wikipedia:** [Nichols plot](https://en.wikipedia.org/wiki/Nichols_plot). It says: “The Nichols plot is a plot used in signal processing and control design, named after American engineer Nathaniel B. Nichols. It plots the phase response versus the response magnitude of a transfer function for any given frequency, and as such is useful in characterizing a system's frequency response.”

**Sources:**

- H. M. James, N. B. Nichols, R. S. Phillips, Theory of Servomechanisms (1947)

### Process loops coordinate sensors and actuators for regulation

**Remember:** Nesting a fast inner loop inside a slow outer loop rejects secondary disturbances before they hit the output.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12579. MSC 93C83 (Control/observation systems involving computers (process control, etc.)), 93A13. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In industrial process control, cascade architecture nests a high-bandwidth inner (secondary) feedback loop regulating an intermediate variable (such as flow or actuator pressure) inside a slower outer (primary) loop whose output provides the inner loop's setpoint.

**Problem.** Whenever the inner loop's bandwidth significantly exceeds the outer plant's dynamics, cascade control attenuates disturbances entering the secondary stage by the inner return-difference factor before they propagate to the primary process variable, while linearizing actuator nonlinearities.

**How the definition helps.** Closing the fast inner loop replaces the uncertain secondary block G₂ with the tight near-unity transfer function G₂ K₂/(1 + G₂ K₂) across the outer loop's bandwidth, separating disturbance rejection across two time scales (our own). Tuning inner and outer loops requires ensuring the secondary measurement truly responds faster than the primary variable (our own).

**Wikipedia:** [Industrial process control](https://en.wikipedia.org/wiki/Industrial_process_control). It says: “Industrial process control (IPC) or simply process control is a system used in modern manufacturing which uses the principles of control theory and physical industrial control systems to monitor, control and optimize continuous industrial production processes using control algorithms.”

**Sources:**

- D. E. Seborg, T. F. Edgar, D. A. Mellichamp, F. J. Doyle III, Process Dynamics and Control (2016)

### Minimum-phase systems compose reversibly

**Remember:** A minimum-phase LTI system and its inverse are causal and BIBO stable, so series cascades compose reversibly.

*Rules out counterexamples.* Rank \#12751. MSC 93C80 (Frequency-response methods in control theory), 93D25. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A discrete-time linear time-invariant system is minimum-phase if both it and its inverse are causal, using only current and past inputs, and stable, mapping bounded inputs to bounded outputs.

**Problem.** A series connection of discrete-time minimum-phase systems is minimum-phase. Its inverse is the series of their inverses in reverse order.

**How the definition helps.** The inverse of a series connection is the series of the inverses in reverse order, and a series of causal stable systems is causal and stable (our own). By contrast, (z − 2)/(z − ½) is stable, but its causal inverse has a pole at 2, outside the unit circle, so bounded inputs can give unbounded outputs (our own).

**Wikipedia:** [Minimum phase](https://en.wikipedia.org/wiki/Minimum_phase). It says: “a linear, time-invariant system is said to be minimum-phase if the system and its inverse are causal and stable.”

**Sources:** none listed.

### Zero-order hold discretizes linear ODEs exactly

**Remember:** Holding inputs constant over each step h discretizes x′ = Ax + Bu exactly via x<sub>k+1</sub> = e<sup>Ah</sup>x<sub>k</sub> + B<sub>d</sub> u<sub>k</sub>.

*True by definition.* Rank \#13081. MSC 93C57 (Sampled-data control/observation systems), 93C55. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A zero-order hold converts a discrete control sequence u<sub>k</sub> into a continuous input u(t) = u<sub>k</sub> held constant on each sampling interval \[kh, (k + 1)h).

**Problem.** Under zero-order hold, the sampled states of x′ = Ax + Bu satisfy the exact linear recurrence x<sub>k+1</sub> = A<sub>d</sub> x<sub>k</sub> + B<sub>d</sub> u<sub>k</sub> with A<sub>d</sub> = e<sup>Ah</sup> and B<sub>d</sub> = (∫<sub>0</sub><sup>h</sup> e<sup>Aτ</sup> dτ)B at every sample time kh.

**How the definition helps.** Because u(τ) = u<sub>k</sub> is constant on \[kh, (k + 1)h), it pulls outside the variation-of-constants integral, leaving fixed matrices A<sub>d</sub> and B<sub>d</sub> independent of k (our own). Digital control design can therefore treat sampled continuous plants with exact discrete-time algebra rather than approximate Euler truncation (our own).

**Wikipedia:** [Zero-order hold](https://en.wikipedia.org/wiki/Zero-order_hold). It says: “it describes the effect of converting a discrete-time signal to a continuous-time signal by holding each sample value for one sample interval.”

**Sources:**

- K. J. Åström and B. Wittenmark, Computer-Controlled Systems: Theory and Design, 3rd ed. (1997)

### Smith predictors remove time delays from loop poles

**Remember:** Feeding back the difference of delay-free and delayed models cancels the time delay from closed-loop poles.

*True by definition.* Rank \#13477. MSC 93C43 (Delay control/observation systems), 93B52. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a delayed plant G(s)e<sup>−sτ</sup> and baseline controller C(s), the Smith predictor adds an internal feedback loop around C feeding back (1 − e<sup>−sτ</sup>)Ĝ(s), yielding effective controller C̄ = C / (1 + CĜ(1 − e<sup>−sτ</sup>)).

**Problem.** When the internal model Ĝ matches the delay-free plant G, the closed-loop transfer function is e<sup>−sτ</sup> C(s)G(s)/(1 + C(s)G(s)), completely removing the exponential delay from the characteristic equation.

**How the definition helps.** Substituting C̄ into C̄Ge<sup>−sτ</sup>/(1 + C̄Ge<sup>−sτ</sup>) cancels the delayed term CGe<sup>−sτ</sup> in the denominator against the internal model branch, leaving 1 + CG purely delay-free (our own). Design reduces to stabilizing G without delay, shifting all mathematical subtlety to robustness under plant-model mismatch Ĝ ≠ G (our own).

**Wikipedia:** [Smith predictor](https://en.wikipedia.org/wiki/Smith_predictor). It says: “our objective is to design a controller C̄(z) for the plant G(z)z<sup>−k</sup> so that the closed loop transfer function H̄(z) equals H(z)z<sup>−k</sup>. Solving C̄Gz<sup>−k</sup>/(1 + C̄Gz<sup>−k</sup>) = z<sup>−k</sup>CG/(1 + CG), we obtain C̄ = C/(1 + CG(1 − z<sup>−k</sup>)).”

**Sources:**

- O. J. M. Smith, Closer control of loops with dead time, Chem. Eng. Prog. 53 (1957) 217–219

### LaSalle's invariant set proves convergence from V̇ ≤ 0

**Remember:** Weakening V̇ &lt; 0 to V̇ ≤ 0 still proves asymptotic stability once only the equilibrium stays inside {V̇ = 0}.

*True by definition.* Rank \#1974. MSC 93D05 (Lyapunov and other classical stabilities (Lagrange, Poisson, L<sup>p</sup>, l<sup>p</sup>, etc.) in control theory), 93D20, 70K20. arXiv math.OC, math.DS. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For an autonomous system ẋ = f(x) and a smooth Lyapunov function V with V̇(x) ≤ 0 on a compact positively invariant set Ω, the largest invariant subset M of E = {x ∈ Ω : V̇(x) = 0} consists of all points whose complete trajectories remain forever in E.

**Problem.** LaSalle's invariance principle asserts that every trajectory starting in Ω converges to the largest invariant subset M ⊂ {V̇ = 0}; in particular, if M = {0}, the origin is asymptotically stable even when V̇ is only negative semidefinite.

**How the definition helps.** Because bounded trajectories have nonempty invariant ω-limit sets on which the nonincreasing function V must stay constant, every limit point must lie inside {V̇ = 0} and therefore inside its largest invariant subset M (our own). Computing M for physical systems like damped pendulums takes only differentiating the identity V̇ ≡ 0 along the ODE (our own).

**Wikipedia:** [LaSalle's invariance principle](https://en.wikipedia.org/wiki/LaSalle%27s_invariance_principle). It says: “LaSalle's invariance principle (also known as the invariance principle, Barbashin-Krasovskii-LaSalle principle, or Krasovskii-LaSalle principle) is a criterion for the asymptotic stability of an autonomous (possibly nonlinear) dynamical system.”

**Sources:**

- J. P. LaSalle, Some Extensions of Liapunov's Second Method, IRE Trans. Circuit Theory (1960)

### Routh–Hurwitz arrays count unstable roots without factoring

**Remember:** Hurwitz principal minors and Routh first-column signs count right-half-plane roots directly from coefficients.

*True by definition.* Rank \#2420. MSC 93D05 (Lyapunov and other classical stabilities (Lagrange, Poisson, L<sup>p</sup>, l<sup>p</sup>, etc.) in control theory), 93C05, 70J25. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hurwitz matrix of a real polynomial p(s) = a<sub>n</sub> sⁿ + ⋯ + a₀ arranges its even and odd coefficients in shifted rows; the Routh array computes the same eliminations recursively via 2×2 determinants. A polynomial is Hurwitz if every root has strictly negative real part.

**Problem.** A real polynomial is Hurwitz if and only if all leading principal Hurwitz determinants are positive, and more generally the number of sign changes in the Routh array's first column equals the number of right-half-plane roots.

**How the definition helps.** Because the Routh recursion executes Euclidean division on the even and odd parts of p(jω), Cauchy's index theorem converts the net phase winding along the imaginary axis into simple first-column sign counts without factoring p(s) (our own). Handling premature zero entries requires auxiliary polynomial differentiation (our own).

**Wikipedia:** [Routh–Hurwitz stability criterion](https://en.wikipedia.org/wiki/Routh%E2%80%93Hurwitz_stability_criterion). It says: “The Routh test is an efficient recursive algorithm that English mathematician Edward John Routh proposed in 1876 to determine whether all the roots of the characteristic polynomial of a linear system have negative real parts. German mathematician Adolf Hurwitz independently proposed in 1895 to arrange the coefficients of the polynomial into a square matrix, called the Hurwitz matrix, and showed that the polynomial is stable if and only if the sequence of determinants of its principal submatrices are all positive.”

**Sources:**

- F. R. Gantmacher, The Theory of Matrices, Vol. 2 (1959)

### The Lyapunov matrix equation characterizes linear stability

**Remember:** Positing quadratic energy xᵀPx turns linear stability of x′ = Ax into one linear equation AᵀP + PA = −Q.

*True by definition.* Rank \#3355. MSC 93D05 (Lyapunov and other classical stabilities (Lagrange, Poisson, L<sup>p</sup>, l<sup>p</sup>, etc.) in control theory), 93D23, 39B42. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a square matrix A and symmetric positive-definite Q, the continuous-time Lyapunov equation is AᵀP + PA + Q = 0 (and AᵀPA − P + Q = 0 in discrete time) for a symmetric matrix P.

**Problem.** Given any symmetric Q &gt; 0, the Lyapunov equation has a unique symmetric positive-definite solution P &gt; 0 if and only if every eigenvalue of A has negative real part (A is Hurwitz).

**How the definition helps.** Differentiating V(x) = xᵀPx along x′ = Ax produces xᵀ(AᵀP + PA)x = −xᵀQx &lt; 0, so any P &gt; 0 immediately proves global exponential stability (our own). Conversely, when A is Hurwitz, the explicit integral P = ∫<sub>0</sub><sup>∞</sup> e<sup>Aᵀt</sup> Q e<sup>At</sup> dt converges and solves the equation, reducing spectral stability to linear algebra (our own).

**Wikipedia:** [Lyapunov equation](https://en.wikipedia.org/wiki/Lyapunov_equation). It says: “Given any Q &gt; 0, there exists a unique P &gt; 0 satisfying AᵀP + PA + Q = 0 if and only if the linear system ẋ = Ax is globally asymptotically stable. The quadratic function V(x) = xᵀPx is a Lyapunov function that can be used to verify stability.”

**Sources:**

- H. K. Khalil, Nonlinear Systems, 3rd ed. (2002)

### Passivity is preserved under negative feedback

**Remember:** Requiring stored energy V′ ≤ uᵀy makes negative feedback of passive systems automatically passive by adding V.

*True by definition.* Rank \#3411. MSC 93D25 (Input-output approaches in control theory), 93D30. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A system with input u and output y of equal dimension is passive if there exists a nonnegative storage function V(x) such that V(x(t<sub>1</sub>)) − V(x(t<sub>0</sub>)) ≤ ∫<sub>t<sub>0</sub></sub><sup>t<sub>1</sub></sup> u(t)ᵀy(t) dt along every trajectory.

**Problem.** The negative feedback interconnection (u<sub>1</sub> = −y<sub>2</sub>, u<sub>2</sub> = y<sub>1</sub>) of two passive systems with storage functions V<sub>1</sub> and V<sub>2</sub> is passive and Lyapunov stable with storage function V<sub>1</sub> + V<sub>2</sub>.

**How the definition helps.** Adding the two dissipation inequalities produces (V<sub>1</sub> + V<sub>2</sub>)′ ≤ u<sub>1</sub>ᵀy<sub>1</sub> + u<sub>2</sub>ᵀy<sub>2</sub> = (−y<sub>2</sub>)ᵀy<sub>1</sub> + y<sub>1</sub>ᵀy<sub>2</sub> = 0, cancelling the coupling power identically (our own). Complex interconnected physical networks therefore inherit stability purely from component passivity, without solving coupled nonlinear closed-loop equations (our own).

**Wikipedia:** [Passivity (engineering)](https://en.wikipedia.org/wiki/Passivity_%28engineering%29). It says: “The existence of a non-negative function E<sub>A</sub> that satisfies this inequality, known as a "storage function", is equivalent to passivity.”

**Sources:**

- A. van der Schaft, L2-Gain and Passivity Techniques in Nonlinear Control, 3rd ed. (2017)

### Left-half-plane spectra characterize linear exponential decay

**Remember:** For finite-dimensional LTI systems, open left-half-plane eigenvalues are equivalent to exponential decay.

*True by definition.* Rank \#5672. MSC 93D23 (Exponential stability), 93C05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A system is exponentially stable if every trajectory obeys ‖x(t)‖ ≤ M e<sup>−αt</sup> ‖x(0)‖ for fixed M ≥ 1 and decay rate α &gt; 0. For a continuous-time LTI system ẋ = Ax, the spectral abscissa is max<sub>i</sub> Re(λ<sub>i</sub>(A)).

**Problem.** A finite-dimensional LTI system ẋ = Ax is exponentially stable if and only if every eigenvalue of A lies strictly in the open left half-plane (and in discrete time, strictly inside the open unit disk).

**How the definition helps.** In Jordan normal form, each block of e<sup>At</sup> grows at most like a polynomial in t times e<sup>Re(λ)t</sup>, which is dominated by e<sup>−αt</sup> for any 0 &lt; α &lt; −max Re(λ) (our own). Extending spectral stability to infinite-dimensional semigroups fails in general unless the spectrum-determined growth condition holds (our own).

**Wikipedia:** [Exponential stability](https://en.wikipedia.org/wiki/Exponential_stability). It says: “In control theory, a continuous linear time-invariant system (LTI) is exponentially stable if and only if the system has eigenvalues (i.e., the poles of input-to-output systems) with strictly negative real parts (i.e., in the left half of the complex plane).”

**Sources:**

- C.-T. Chen, Linear System Theory and Design (1999)

### Invariant Lyapunov sublevels certify regions of attraction

**Remember:** A bounded sublevel set {V ≤ c} inside {V̇ &lt; 0} cannot be escaped, certifying an inner region of attraction.

*True by definition.* Rank \#8271. MSC 93D20 (Asymptotic stability in control theory), 93D30. arXiv math.OC, math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An attractor is a compact invariant set whose basin (region of attraction) consists of all initial states converging to it. Given a local Lyapunov function V with V̇ &lt; 0 on a domain D around an equilibrium, any compact connected sublevel set Ω<sub>c</sub> = {x : V(x) ≤ c} contained in D is positively invariant.

**Problem.** Every trajectory starting inside a compact sublevel set Ω<sub>c</sub> ⊂ {V̇ &lt; 0} ∪ {0} stays in Ω<sub>c</sub> forever and converges to the equilibrium, so Ω<sub>c</sub> is a certified inner subset of the region of attraction.

**How the definition helps.** Because V decreases strictly along trajectories, no solution can cross the boundary V = c outward, trapping it in the compact set Ω<sub>c</sub> where V must decay to zero (our own). Finding the largest certifiable level c for nonlinear polynomial plants is where sum-of-squares optimization enters (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “In the mathematical field of dynamical systems, an attractor is a set of states toward which a system tends to evolve, for a wide variety of starting conditions of the system. System values that get close enough to the attractor values remain close even if slightly disturbed.”

**Sources:**

- H. K. Khalil, Nonlinear Systems, 3rd ed. (2002)

### Four corner polynomials test an entire interval box

**Remember:** Four corner Kharitonov polynomials certify Hurwitz stability for an entire box of interval polynomials.

*True by definition.* Rank \#13092. MSC 93D09 (Robust stability), 93D05. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For an interval family of real polynomials p(s) = ∑<sub>k=0</sub><sup>n</sup> a<sub>k</sub> s<sup>k</sup> with a<sub>k</sub> ∈ \[l<sub>k</sub>, u<sub>k</sub>\], the four Kharitonov polynomials choose lower and upper bounds in the repeating 4-periodic patterns (l,l,u,u), (u,u,l,l), (l,u,u,l), and (u,l,l,u).

**Problem.** Every polynomial in the interval family is Hurwitz stable if and only if the four Kharitonov polynomials are Hurwitz stable.

**How the definition helps.** At every imaginary frequency s = jω, the even and odd parts of p(jω) range independently over intervals, so the value set {p(jω)} is an axis-aligned rectangle whose four corners are exactly the four Kharitonov polynomials (our own). By the zero-exclusion principle, keeping the four corners from encircling 0 keeps the entire rectangle away from 0, collapsing uncountably many stability tests to four (our own).

**Wikipedia:** [Kharitonov's theorem](https://en.wikipedia.org/wiki/Kharitonov%27s_theorem). It says: “An interval polynomial is stable (i.e. all members of the family are stable) if and only if the four so-called Kharitonov polynomials are stable.”

**Sources:**

- V. L. Kharitonov, Asymptotic stability of an equilibrium position of a family of systems of linear differential equations, Differ. Uravn. 14 (1978) 2086–2088

### Optimal Kalman gain updates Gaussian posteriors in one step

**Remember:** Kalman gain K<sub>k</sub> = P<sub>k\|k−1</sub>Hᵀ(HP<sub>k\|k−1</sub>Hᵀ + R)⁻¹ minimizes posterior error trace to update Gaussians in one step.

*True by definition.* Rank \#1432. MSC 93E11 (Filtering in stochastic control theory), 93E10. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a linear-Gaussian state-space model with predicted covariance P<sub>k\|k−1</sub>, observation matrix H, and noise covariance R, the optimal Kalman gain is K<sub>k</sub> = P<sub>k\|k−1</sub>Hᵀ(HP<sub>k\|k−1</sub>Hᵀ + R)⁻¹.

**Problem.** Updating the predicted mean by x̂<sub>k\|k</sub> = x̂<sub>k\|k−1</sub> + K<sub>k</sub>(y<sub>k</sub> − Hx̂<sub>k\|k−1</sub>) minimizes the posterior mean-square error trace over all linear gains and yields the exact conditional mean given all observations up to time k.

**How the definition helps.** Differentiating the Joseph-form posterior covariance trace with respect to K<sub>k</sub> sets a linear equation whose unique solution is K<sub>k</sub>, collapsing the covariance update to (I − K<sub>k</sub> H)P<sub>k\|k−1</sub> (our own). Because the Gaussian posterior is summarized completely by its mean and covariance, the filter never needs to store past measurements (our own).

**Wikipedia:** [Kalman filter](https://en.wikipedia.org/wiki/Kalman_filter). It says: “This gain, which is known as the optimal Kalman gain, is the one that yields MMSE estimates when used.”

**Sources:**

- R. E. Kalman, A new approach to linear filtering and prediction problems, J. Basic Eng. 82 (1960) 35–45

### Fisher information lower-bounds unbiased estimation variance

**Remember:** Fisher information is the score's variance, so Cauchy–Schwarz lower-bounds every unbiased estimator's variance.

*True by definition.* Rank \#2830. MSC 93E10 (Estimation and detection in stochastic control theory), 93E12. arXiv math.ST, eess.SP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a parameterized observation density p(y \| θ), the score function is ∂/∂θ log p(y \| θ) and the Fisher information matrix is I(θ) = E\[(∂ log p / ∂θ)(∂ log p / ∂θ)ᵀ\]. An estimator θ̂(y) is unbiased if E\[θ̂(y)\] = θ for all θ.

**Problem.** The Cramér–Rao bound states that the covariance matrix of every unbiased estimator satisfies Cov(θ̂) ≽ I(θ)⁻¹, with equality if and only if the error is an affine function of the score.

**How the definition helps.** Differentiating E\[θ̂ − θ\] = 0 under the integral gives Cov(θ̂, score) = I, and applying Cauchy–Schwarz to the estimator error and the score yields Cov(θ̂) ≽ I(θ)⁻¹ in three lines (our own). Checking regularity conditions that allow differentiating under the integral and handling constrained or biased estimators take additional care (our own).

**Wikipedia:** [Cramér–Rao bound](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound). It says: “It states that the precision of any unbiased estimator is at most the Fisher information; or (equivalently) the reciprocal of the Fisher information is a lower bound on its variance. An unbiased estimator that achieves this bound is said to be (fully) efficient.”

**Sources:**

- H. V. Poor, An Introduction to Signal Detection and Estimation (1994)

### Posterior mean minimizes quadratic error by orthogonality

**Remember:** Defining the MMSE estimate as E\[X \| Y\] makes error orthogonal to every function of Y, proving global optimality.

*True by definition.* Rank \#4955. MSC 93E10 (Estimation and detection in stochastic control theory), 93E11. arXiv eess.SY, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The minimum mean-square error (MMSE) estimator of a square-integrable random vector X given observation Y is the measurable function X̂(Y) minimizing E\[‖X − X̂(Y)‖²\], which equals the conditional expectation E\[X \| Y\].

**Problem.** For every measurable function g(Y) with finite variance, E\[‖X − g(Y)‖²\] = E\[‖X − E\[X \| Y\]‖²\] + E\[‖E\[X \| Y\] − g(Y)‖²\], so E\[X \| Y\] is the unique global minimizer (and its linear projection gives the optimal linear MMSE filter).

**How the definition helps.** By the tower property, the error X − E\[X \| Y\] is orthogonal in L² to every square-integrable function of Y, so the cross term in the squared norm vanishes identically (our own). Optimal estimation becomes orthogonal projection in Hilbert space, which for jointly Gaussian variables reduces immediately to an affine function of Y (our own).

**Wikipedia:** [Minimum mean square error estimator](https://en.wikipedia.org/wiki/Minimum_mean_square_error_estimator). It says: “In the Bayesian setting, MMSE more specifically refers to estimation with quadratic loss function. In such case, the MMSE estimator is given by the posterior mean of the parameter to be estimated.”

**Sources:**

- T. Kailath, A. H. Sayed and B. Hassibi, Linear Estimation (2000)

### Wiener–Khinchin spectra turn noise filtering into algebra

**Remember:** Defining power spectral density as the Fourier transform of autocorrelation turns LTI noise shaping into \|H(jω)\|².

*Makes the theorem clean to state or prove.* Rank \#5006. MSC 93E03 (Stochastic systems in control theory (general)), 93E11. arXiv eess.SP, math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a wide-sense stationary random process x(t) with autocorrelation R<sub>xx</sub>(τ) = E\[x(t + τ) x(t)\], the power spectral density S<sub>xx</sub>(ω) is the Fourier transform of R<sub>xx</sub>(τ). Passing x through an LTI filter H(jω) produces output spectral density S<sub>yy</sub>(ω) = \|H(jω)\|² S<sub>xx</sub>(ω).

**Problem.** The Wiener–Khinchin theorem identifies the power spectral density with the Fourier transform of autocorrelation, so the output variance of any LTI stochastic system equals (1/2π) ∫ \|H(jω)\|² S<sub>xx</sub>(ω) dω.

**How the definition helps.** Because time-domain convolution of the impulse response with autocorrelation becomes pointwise multiplication under the Fourier transform, computing steady-state output variance reduces to integrating \|H(jω)\|² against the input spectrum (our own). Making the theorem rigorous for non-integrable sample paths requires Bochner's spectral measure theorem (our own).

**Wikipedia:** [Wiener–Khinchin theorem](https://en.wikipedia.org/wiki/Wiener%E2%80%93Khinchin_theorem). It says: “In applied mathematics and statistics, the Wiener–Khinchin theorem or Wiener–Khintchine theorem, also known as the Wiener–Khinchin–Einstein theorem or the Khinchin–Kolmogorov theorem, states that the power spectral density of a wide-sense-stationary random process is equal to the Fourier transform of that process's autocorrelation function.”

**Sources:**

- K. J. Åström, Introduction to Stochastic Control Theory (1970)

### Forward–backward messages compute exact HMM marginals linearly

**Remember:** Factoring past and future likelihoods at each state cuts exponential HMM smoothing down to two linear-time passes.

*True by definition.* Rank \#7257. MSC 93E14 (Data smoothing in stochastic control theory), 93E11. arXiv eess.SP, cs.LG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a finite-state hidden Markov model, the forward message α<sub>t</sub>(i) = P(X<sub>t</sub> = i, y<sub>1:t</sub>) summarizes past observations up to t, while the backward message β<sub>t</sub>(i) = P(y<sub>t+1:T</sub> \| X<sub>t</sub> = i) summarizes future observations after t. Both obey simple matrix-vector recurrences.

**Problem.** The exact smoothed state posterior at every time t equals P(X<sub>t</sub> = i \| y<sub>1:T</sub>) ∝ α<sub>t</sub>(i) β<sub>t</sub>(i), reducing naive O(S<sup>T</sup>) path summation to O(T S²) operations.

**How the definition helps.** Conditioned on the Markov state X<sub>t</sub>, past observations y<sub>1:t</sub> and future observations y<sub>t+1:T</sub> are conditionally independent, so their joint probability factors immediately as the product α<sub>t</sub>(i) β<sub>t</sub>(i) (our own). Rescaling messages at each step prevents numerical underflow over long horizons (our own).

**Wikipedia:** [Forward–backward algorithm](https://en.wikipedia.org/wiki/Forward%E2%80%93backward_algorithm). It says: “The forward–backward algorithm is an inference algorithm for hidden Markov models which computes the posterior marginals of all hidden state variables given a sequence of observations/emissions ... The first pass goes forward in time while the second goes backward in time”

**Sources:**

- L. R. Rabiner, A Tutorial on Hidden Markov Models and Selected Applications in Speech Recognition, Proc. IEEE (1989)

### Independent readings add information

**Remember:** Storing a Gaussian as precision Σ⁻¹ and Σ⁻¹μ makes every independent linear sensor update simple addition.

*True by definition.* Rank \#12768. MSC 93E11 (Filtering in stochastic control theory), 93E10. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The information form of a Gaussian with nonsingular covariance stores the precision matrix, the inverse covariance, and the information vector, the precision matrix times the mean. These are the coefficients of the quadratic and linear terms in the log density (our own).

**Problem.** Start from a Gaussian prior and take linear measurements with centered Gaussian errors, independent of each other and of the state, all covariances nonsingular. Each measurement then adds its own term to the precision matrix and to the information vector.

**How the definition helps.** Multiplying independent likelihoods adds log densities, so it adds these coefficients (our own). A measurement y = Hx plus noise with covariance R contributes HᵀR⁻¹H to the precision matrix and HᵀR⁻¹y to the information vector (our own).

**Wikipedia:** [Kalman filter](https://en.wikipedia.org/wiki/Kalman_filter). It says: “measurements can be filtered at each time step simply by summing their information matrices and vectors.”

**Sources:** none listed.

### Recursive least squares updates inverse covariance online

**Remember:** Tracking the inverse normal matrix P<sub>k</sub> via rank-one updates solves growing least squares online in O(p²) per step.

*True by definition.* Rank \#13250. MSC 93E24 (Least squares and related methods for stochastic control systems), 93E12. arXiv eess.SY, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Recursive least squares (RLS) maintains the inverse sample Gram matrix P<sub>k</sub> = (∑<sub>i=1</sub><sup>k</sup> λ<sup>k−i</sup> φ<sub>i</sub> φ<sub>i</sub>ᵀ)⁻¹ alongside the parameter estimate θ̂<sub>k</sub> minimizing the exponentially weighted sum of squared prediction errors.

**Problem.** At each new regressor φ<sub>k</sub> and output y<sub>k</sub>, the exact batch least-squares minimizer updates in O(p²) operations via a rank-one Sherman–Morrison update of P<sub>k</sub> without storing earlier data or inverting a matrix.

**How the definition helps.** Because each observation adds the rank-one outer product φ<sub>k</sub> φ<sub>k</sub>ᵀ to the normal matrix, the matrix inversion lemma expresses P<sub>k</sub> directly from P<sub>k−1</sub> with only a scalar division (our own). The exact global least-squares solution therefore streams online, converting repeated O(p³) solves into quadratic vector updates (our own).

**Wikipedia:** [Recursive least squares filter](https://en.wikipedia.org/wiki/Recursive_least_squares_filter). It says: “Recursive least squares (RLS) is an adaptive filter algorithm that recursively finds the coefficients that minimize a weighted linear least squares cost function relating to the input signals.”

**Sources:**

- L. Ljung, System Identification: Theory for the User, 2nd ed. (1999)

### Decentralized information breaks LQG linearity

**Remember:** Hiding controller 1's state from controller 2 breaks LQG separation, letting nonlinear signaling beat linear laws.

*Rules out counterexamples.* Rank \#7493. MSC 93A14 (Decentralized systems), 93E20. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A decentralized control problem has a non-classical information structure when a later decision maker does not know all information observed by an earlier decision maker whose action affects the state. Witsenhausen's two-stage LQG problem gives controller 1 the exact Gaussian initial state x₀ and controller 2 only a noisy observation of x₀ + u₁.

**Problem.** In Witsenhausen's linear-quadratic-Gaussian system with decentralized information, simple nonlinear (signaling) control laws achieve strictly lower expected cost than every affine control law.

**How the definition helps.** Because controller 2 cannot see x₀ directly, controller 1 uses a nonlinear quantizing push to encode x₀ cleanly above the observation noise, collapsing controller 2's estimation error (our own). Determining the globally optimal nonlinear law remains open because the cost functional is nonconvex in the policy (our own).

**Wikipedia:** [Witsenhausen's counterexample](https://en.wikipedia.org/wiki/Witsenhausen%27s_counterexample). It says: “Witsenhausen constructed a two-stage linear quadratic Gaussian system where two decisions are made by decision makers with decentralized information and showed that for this system, there exist nonlinear control laws that outperform all linear laws.”

**Sources:**

- H. S. Witsenhausen, A Counterexample in Stochastic Optimum Control, SIAM J. Control (1968)

### M-matrix test bounds certify large-scale network stability

**Remember:** An M-matrix has nonpositive off-diagonals and positive inverse, turning subsystem gains into a global Lyapunov sum.

*True by definition.* Rank \#7551. MSC 93A15 (Large-scale systems), 93D05. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real square matrix M is a nonsingular M-matrix if its off-diagonal entries are nonpositive (a Z-matrix) and all its eigenvalues have strictly positive real parts. Equivalently, M is inverse-positive and admits a positive vector d &gt; 0 with Mᵀd &gt; 0.

**Problem.** If a large-scale interconnected system has subsystem Lyapunov functions satisfying V̇<sub>i</sub> ≤ −∑j M{ij} ψ<sub>j</sub>(x<sub>j</sub>) where M is an M-matrix, then the weighted sum V = ∑ d<sub>i</sub> V<sub>i</sub> is a global Lyapunov function proving stability of the entire network.

**How the definition helps.** Because an M-matrix guarantees a positive weight vector d with dᵀM &gt; 0, taking the scalar combination ∑ d<sub>i</sub> V<sub>i</sub> makes all cross-coupling terms dominated by local dissipation in one line (our own). Deriving tight local decay and interconnection bounds for each subsystem is the modeling work (our own).

**Wikipedia:** [M-matrix](https://en.wikipedia.org/wiki/M-matrix). It says: “In mathematics, especially linear algebra, an M-matrix is a matrix whose off-diagonal entries are less than or equal to zero (i.e., it is a Z-matrix) and whose eigenvalues have nonnegative real parts. The set of non-singular M-matrices are a subset of the class of P-matrices, and also of the class of inverse-positive matrices”

**Sources:**

- D. D. Šiljak, Large-Scale Dynamic Systems: Stability and Structure (1978)

### Infinitesimal graph rigidity stabilizes distance formations

**Remember:** An infinitesimally rigid sensing graph makes the distance Jacobian full rank, so gradient flow locks the shape.

*Rules out counterexamples. Confidence: medium.* Rank \#11557. MSC 93A16 (Multi-agent systems), 93D15. arXiv cs.MA, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A multi-agent formation graph in ℝᵈ is infinitesimally rigid if the only infinitesimal agent motions preserving all edge lengths are rigid translations and rotations, equivalently if the rigidity matrix R(p) = ∂e/∂p has maximal rank dN − d(d+1)/2. Gradient formation control moves each agent down the squared edge-length error potential V = ¼ ∑ (‖p<sub>i</sub> − p<sub>j</sub>‖² − d<sub>ij</sub>²)².

**Problem.** If the target formation is infinitesimally rigid, distributed distance-based gradient control renders the target formation manifold locally exponentially stable using only relative neighbor positions.

**How the definition helps.** Full rank of the rigidity matrix makes R(p)R(p)ᵀ positive definite on the edge-error space, turning V̇ = −‖Rᵀe‖² ≤ −λ<sub>min</sub> ‖e‖² into immediate exponential decay (our own). Global convergence still fails at undesired collinear or reflected equilibria, which must be excluded separately (our own).

**Wikipedia:** [Structural rigidity](https://en.wikipedia.org/wiki/Structural_rigidity). It says: “In discrete geometry and mechanics, structural rigidity is a combinatorial theory for predicting the flexibility of ensembles formed by rigid bodies connected by flexible linkages or hinges.”

**Sources:**

- L. Krick, M. E. Broucke, B. A. Francis, Stabilisation of Infinitesimally Rigid Formations of Multi-Robot Networks, Int. J. Control (2009)

### Internal models enforce robust zero tracking error

**Remember:** Embedding the disturbance generator in the feedback loop guarantees structurally stable zero steady-state error.

*Makes the theorem clean to state or prove.* Rank \#11990. MSC 93A10 (General systems), 93B50. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A feedback controller incorporates an internal model of an external reference or disturbance generator when the controller's dynamics contain an exact copy of that generator's unstable modes (e.g., an integrator 1/s for step disturbances).

**Problem.** By the Francis–Wonham internal model principle, a feedback loop rejects a class of persistent disturbances with zero steady-state error robustly under plant perturbations if and only if the controller contains an internal model of the disturbance dynamics.

**How the definition helps.** Placing the disturbance poles inside the controller forces the closed-loop sensitivity S = (1 + PC)⁻¹ to acquire transmission zeros at those exact frequencies (our own). Because those poles belong to the controller rather than fragile plant cancellations, small plant perturbations preserve the zeros and keep steady-state error identically zero (our own).

**Wikipedia:** [Internal model (motor control)](https://en.wikipedia.org/wiki/Internal_model_%28motor_control%29), [Good regulator theorem](https://en.wikipedia.org/wiki/Good_regulator_theorem). It says: “The internal model principle was first articulated in 1976 by B. A. Francis and W. M. Wonham as an explicit formulation of the Conant and Ashby good regulator theorem.”

**Sources:**

- B. A. Francis and W. M. Wonham, The internal model principle of control theory, Automatica 12 (1976) 457–465
- R. C. Conant and W. R. Ashby, Every good regulator of a system must be a model of that system, Int. J. Syst. Sci. 1 (1970) 89–97

### Simulation preorders transfer safety across abstractions

**Remember:** A simulation relation matches every concrete move in an abstract model, so abstract safety automatically transfers.

*True by definition.* Rank \#12455. MSC 93A13 (Hierarchical systems), 93C65. arXiv cs.SY, cs.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A relation R between states of a concrete transition system C and an abstract system A is a simulation if whenever (x, y) ∈ R and x steps to x′ under an action, there exists a matching step y to y′ with (x′, y′) ∈ R. Unlike bisimulation, the match is required only in one direction.

**Problem.** If A simulates C, then every trace of C is a trace of A, so every safety specification verified on the simpler abstract model A holds automatically for C.

**How the definition helps.** By induction on transition length, every concrete execution is shadowed step-by-step by an abstract execution, so if A never hits an unsafe set then C cannot either (our own). Constructing a finite abstraction A that is tight enough not to introduce false alarms is the hard part (our own).

**Wikipedia:** [Simulation (computer science)](https://en.wikipedia.org/wiki/Simulation_%28computer_science%29). It says: “In theoretical computer science, a simulation is a relation between state transition systems associating systems that behave in the same way in the sense that one system simulates the other. Intuitively, a system simulates another system if it can match all of its moves.”

**Sources:**

- P. Tabuada, Verification and Control of Hybrid Systems (2009)

### Input-free behaviors turn interconnection into intersection

**Remember:** Defining a system as its trajectory set B (with no input-output split) turns interconnection into set intersection.

*True by definition.* Rank \#12658. MSC 93A05 (Axiomatic systems theory), 93C05. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In Willems' behavioral approach, a dynamical system is a triple (T, W, B), where the behavior B is the set of all trajectories w: T → W compatible with the system's laws, with no a priori split into inputs and outputs.

**Problem.** Connecting two subsystems along shared terminals simply intersects their behaviors B<sub>1</sub> ∩ B<sub>2</sub>, and behavioral controllability (gluing any past trajectory to any future one after a finite lag) is intrinsic to B, independent of representation.

**How the definition helps.** Physical laws like Kirchhoff's equations constrain terminal voltages and currents symmetrically rather than as input-to-output maps (our own). Dropping the forced input-output split makes control by interconnection pure restriction of trajectories, unifying state-space, transfer-function, and PDE models under one intrinsic definition (our own).

**Wikipedia:** [Behavioral modeling](https://en.wikipedia.org/wiki/Behavioral_modeling). It says: “The main object in the behavioral setting is the behavior – the set of all signals compatible with the system. An important feature of the behavioral approach is that it does not distinguish a priority between input and output variables.”

**Sources:**

- J. W. Polderman and J. C. Willems, Introduction to Mathematical Systems Theory: A Behavioral Approach (1998)

### Bisimulation transfers controllers across finite quotients

**Remember:** A symmetric step-matching relation preserves all behaviors, letting controllers lift cleanly from finite quotients.

*True by definition.* Rank \#13200. MSC 93A13 (Hierarchical systems), 93C65. arXiv cs.SY, eess.SY. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A bisimulation between two transition systems is a binary relation R on states such that related states produce matching outputs and every transition from one state can be matched by a transition from the other into an R-related state, and vice versa.

**Problem.** Bisimilar systems satisfy the exact same branching-time specifications, so any controller synthesized on a smaller bisimilar quotient transfers directly back to the original continuous or large-scale system.

**How the definition helps.** Symmetric step-by-step matching ensures by induction that neither system can ever reach an unmatched future branch (our own). Quotienting by the maximal bisimulation collapses redundant states without losing any control-relevant distinction, moving the hard work to verifying when a finite bisimulation quotient exists (our own).

**Wikipedia:** [Bisimulation](https://en.wikipedia.org/wiki/Bisimulation). It says: “a bisimulation is a binary relation between state transition systems, associating systems that behave in the same way in that one system simulates the other and vice versa.”

**Sources:**

- P. Tabuada, Verification and Control of Hybrid Systems: A Symbolic Approach (2009)

### The H<sup>∞</sup> norm equals worst-case L² disturbance gain

**Remember:** The peak singular value of G ∈ H<sup>∞</sup> on Re s &gt; 0 equals its worst-case induced L² energy gain by Parseval.

*True by definition.* Rank \#3041. MSC 93B36 (H<sup>∞</sup>-control), 93D25. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hardy space H<sup>∞</sup> consists of matrix-valued functions G(s) analytic and bounded on the open right half-plane Re s &gt; 0, with norm ‖G‖<sub>∞</sub> = sup<sub>Re s &gt; 0</sub> σ<sub>max</sub>(G(s)) = sup\_ω σ<sub>max</sub>(G(jω)).

**Problem.** For every causal stable LTI system with transfer matrix G ∈ H<sup>∞</sup>, the worst-case L² energy amplification sup<sub>‖u‖<sub>2</sub> ≠ 0</sub> ‖Gu‖<sub>2</sub> / ‖u‖<sub>2</sub> equals exactly ‖G‖<sub>∞</sub>.

**How the definition helps.** By Plancherel's theorem, time-domain L² energy equals frequency-domain L² energy, where G acts by pointwise multiplication G(jω)U(jω) (our own). Bounding the pointwise operator norm by ‖G‖<sub>∞</sub> gives ‖Gu‖<sub>2</sub> ≤ ‖G‖<sub>∞</sub> ‖u‖<sub>2</sub>, and concentrating input energy near the peak frequency achieves equality, turning worst-case robust performance into a frequency-domain norm bound (our own).

**Wikipedia:** [H-infinity methods in control theory](https://en.wikipedia.org/wiki/H-infinity_methods_in_control_theory). It says: “H<sup>∞</sup> is the Hardy space of matrix-valued functions that are analytic and bounded in the open right-half of the complex plane defined by Re(s) &gt; 0; the H<sup>∞</sup> norm is the supremum singular value of the matrix over that space.”

**Sources:**

- G. Zames, Feedback and optimal sensitivity: Model reference transformations, multiplicative seminorms, and approximate inverses, IEEE Trans. Autom. Control 26 (1981) 301–320
- K. Zhou, J. C. Doyle and K. Glover, Robust and Optimal Control (1996)

### Youla parameterization makes closed-loop maps affine in Q

**Remember:** Parameterizing all stabilizing controllers by one free stable Q makes every closed-loop transfer map affine in Q.

*True by definition.* Rank \#3648. MSC 93B50 (Synthesis problems), 93B52. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a doubly coprime stable factorization P = ND⁻¹ of a plant and one stabilizing controller C<sub>0</sub> = YX⁻¹ with Bézout identity XN + YD = I, the Youla–Kučera parameterization writes C(Q) = (Y + DQ)(X − NQ)⁻¹ over all proper stable Q.

**Problem.** A controller internally stabilizes P if and only if it equals C(Q) for a unique proper stable Q, and every closed-loop transfer map becomes an affine function T<sub>1</sub> + T<sub>2</sub> Q T<sub>3</sub> of Q.

**How the definition helps.** In raw controller coordinates C, closed-loop maps like (1 + PC)⁻¹ are nonlinear and the set of stabilizing controllers is nonconvex (our own). Substituting C(Q) makes the Bézout identity collapse the denominator identically to I, replacing a nonconvex rational search with unconstrained convex optimization over the stable linear space Q (our own).

**Wikipedia:** [Youla–Kucera parametrization](https://en.wikipedia.org/wiki/Youla%E2%80%93Kucera_parametrization). It says: “the Youla–Kučera parametrization (also simply known as Youla parametrization) is a formula that describes all possible stabilizing feedback controllers for a given plant P, as function of a single parameter Q.”

**Sources:**

- D. C. Youla, H. A. Jabr and J. J. Bongiorno, Modern Wiener–Hopf design of optimal controllers, Part II, IEEE Trans. Autom. Control 21 (1976) 319–338

### Hardy spaces turn causal L² maps into boundary algebra

**Remember:** Paley–Wiener identifies causal L² signals with H², turning causal LTI operators into H<sup>∞</sup> multiplication.

*Makes the theorem clean to state or prove.* Rank \#4588. MSC 93B28 (Operator-theoretic methods), 93B36. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hardy space H²(ℂ₊) consists of functions analytic in the open right half-plane with uniformly bounded L² norm on vertical lines; H<sup>∞</sup>(ℂ₊) consists of bounded analytic functions there with norm ‖G‖<sub>∞</sub> = sup\_ω ‖G(jω)‖. By Paley–Wiener, the Laplace transform is an isometry from L²\[0, ∞) onto H²(ℂ₊).

**Problem.** Every causal time-invariant bounded operator on L²\[0, ∞) acts as pointwise multiplication by a transfer function G ∈ H<sup>∞</sup>(ℂ₊), with induced L²-operator norm equal to ‖G‖<sub>∞</sub>.

**How the definition helps.** Because analyticity in the right half-plane encodes causality and stability simultaneously while Plancherel makes boundary integration isometric, operator norms and optimal sensitivity minimization reduce to complex function interpolation in H<sup>∞</sup> (our own). Solving multivariable Nevanlinna–Pick or model-matching problems in H<sup>∞</sup> relies on Nehari's theorem (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “In complex analysis, the Hardy spaces (or Hardy classes) H<sup>p</sup> are spaces of holomorphic functions on the unit disk or upper half plane. ... Hardy spaces have a number of applications, both in mathematical analysis itself as well as in interdisciplinary areas such as control theory (e.g. H∞ methods) and scattering theory.”

**Sources:**

- B. A. Francis, A Course in H∞ Control Theory (1987)

### Linear fractional maps pull uncertainty into one block

**Remember:** Pulling controllers and uncertain blocks into feedback LFTs puts every synthesis problem into one standard form.

*Makes the theorem clean to state or prove.* Rank \#5220. MSC 93B50 (Synthesis problems), 93B35. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The lower linear fractional transformation (LFT) F<sub>l</sub>(P, K) = P₁₁ + P₁₂ K (I − P₂₂ K)⁻¹ P₂₁ represents closing a feedback loop K around the lower channels of a partitioned operator P (and dually F<sub>u</sub>(P, Δ) closes an upper uncertainty block Δ).

**Problem.** Every rational matrix dependence on uncertain parameters Δ and feedback controllers K can be written as a linear fractional transformation around a single constant generalized plant P, unifying H₂, H<sup>∞</sup>, and μ-synthesis.

**How the definition helps.** Because sums, products, and inverses of LFTs remain LFTs, pulling every uncertain parameter and controller out into a single block-diagonal feedback loop isolates all unknowns outside a fixed known matrix P (our own). Minimizing the state/block repetition order of an LFT realization is a nontrivial multivariable realization problem (our own).

**Wikipedia:** [Linear fractional transformation](https://en.wikipedia.org/wiki/Linear_fractional_transformation). It says: “In mathematics, a linear fractional transformation (or fractional–linear transformation/map) is, roughly speaking, an invertible transformation of the form z ↦ (az + b)/(cz + d). ... In the most general setting, the a, b, c, d and z are elements of a ring, such as square matrices.”

**Sources:**

- K. Zhou, J. C. Doyle, K. Glover, Robust and Optimal Control (1996)

### Hamiltonian stable subspaces solve algebraic Riccati equations

**Remember:** Stacking state and costate into a 2n×2n Hamiltonian matrix solves the Riccati equation via its stable subspace.

*Makes the theorem clean to state or prove.* Rank \#5264. MSC 93B60 (Eigenvalue problems), 93B52. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A 2n×2n matrix H is Hamiltonian if (JH)ᵀ = JH for J = \[\[0, I\], \[−I, 0\]\]. For LQR, stacking state x and costate p = Px gives the Hamiltonian matrix H = \[\[A, −BR⁻¹Bᵀ\], \[−Q, −Aᵀ\]\], whose spectrum is symmetric across the imaginary axis.

**Problem.** The unique stabilizing symmetric solution P of the algebraic Riccati equation AᵀP + PA − PBR⁻¹BᵀP + Q = 0 equals Y X⁻¹ where the columns of \[Xᵀ, Yᵀ\]ᵀ span the n-dimensional stable invariant subspace of H.

**How the definition helps.** Because H\[X; Y\] = \[X; Y\] Λ with Y = P X immediately expands into A X − BR⁻¹Bᵀ P X = X Λ and −QX − AᵀPX = PX Λ, eliminating Λ yields the exact Riccati equation in two lines while Re(λ(Λ)) &lt; 0 certifies stability of A − BR⁻¹BᵀP (our own). Computing \[X; Y\] stably via ordered real Schur form (Laub's algorithm) avoids eigenvectors (our own).

**Wikipedia:** [Hamiltonian matrix](https://en.wikipedia.org/wiki/Hamiltonian_matrix). It says: “In mathematics, a Hamiltonian matrix is a 2n-by-2n matrix A such that JA is symmetric, where J is the skew-symmetric matrix J = \[\[0, I<sub>n</sub>\], \[−I<sub>n</sub>, 0\]\] ... In other words, A is Hamiltonian if and only if (JA)ᵀ = JA”

**Sources:**

- A. J. Laub, A Schur Method for Solving Algebraic Riccati Equations, IEEE TAC (1979)

### Bézout coprime factors turn stabilization linear

**Remember:** Factoring G = N/D over stable functions with XN + YD = 1 turns internal stabilization into linear algebra.

*True by definition.* Rank \#5882. MSC 93B25 (Algebraic methods), 93B50. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over the ring RH<sup>∞</sup> of proper stable rational functions, a plant G = N D⁻¹ has a coprime factorization if N, D ∈ RH<sup>∞</sup> satisfy a Bézout identity X N + Y D = I for some X, Y ∈ RH<sup>∞</sup>. Coprimeness rules out unstable pole-zero cancellations between N and D.

**Problem.** A controller K = U V⁻¹ internally stabilizes G = N D⁻¹ if and only if U N + V D is a unit in RH<sup>∞</sup>, directly producing the Bézout controller K₀ = Y⁻¹ X and the affine Youla parameterization of all stabilizing controllers.

**How the definition helps.** Because the closed-loop denominator equals U N + V D, substituting the Bézout identity X N + Y D = I collapses nonlinear rational feedback equations into a single linear Diophantine equation over the PID RH<sup>∞</sup> (our own). Computing normalized coprime factors in state space requires solving two algebraic Riccati equations (our own).

**Wikipedia:** [Bézout's identity](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_identity). It says: “In mathematics, Bézout's identity (also called Bézout's lemma), named after Étienne Bézout who proved it for polynomials, is a theorem which relates two arbitrary integers with their greatest common divisor. ... A Bézout domain is an integral domain in which Bézout's identity holds.”

**Sources:**

- M. Vidyasagar, Control System Synthesis: A Factorization Approach (1985)

### Worst-case uncertainty blocks define robust control

**Remember:** Wrapping modeling error in a norm ball reduces robust stability to a single frequency-domain μ peak test.

*Makes the theorem clean to state or prove.* Rank \#6458. MSC 93B35 (Sensitivity (robustness)), 93D09. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In robust control, the true plant is modeled as a family P = {P₀ + W Δ : ‖Δ‖<sub>∞</sub> ≤ 1} (additive, multiplicative, or structured block-diagonal perturbations Δ around a nominal plant P₀). The structured singular value μ\_Δ(M) is the reciprocal of the smallest structured perturbation Δ making det(I − M Δ) = 0.

**Problem.** A controller achieves robust stability against every structured perturbation with ‖Δ‖<sub>∞</sub> &lt; 1 if and only if sup\_ω μ\_Δ(M(jω)) ≤ 1, reducing uncountably many uncertain plants to a single frequency-domain peak test.

**How the definition helps.** Packaging all model deviations into a normalized ball ‖Δ‖<sub>∞</sub> ≤ 1 lets the Nyquist determinant condition det(I − M Δ) ≠ 0 be inverted pointwise in frequency into the single scalar peak μ\_Δ(M) (our own). Computing μ exactly is NP-hard in general, so D-scale convex upper bounds are used in μ-synthesis (our own).

**Wikipedia:** [Robust control](https://en.wikipedia.org/wiki/Robust_control). It says: “The ability of a feedback control system to maintain stability and performance under uncertainty is referred to as robustness. The term robust control refers to the study of feedback regulation ... where modeling uncertainty is explicitly acknowledged, modeled, and taken into account in control design.”

**Sources:**

- K. Zhou, J. C. Doyle, K. Glover, Robust and Optimal Control (1996)

### Controlled invariant subspaces solve disturbance decoupling

**Remember:** Subspaces with AV ⊂ V + im(B) become (A+BF)-invariant, solving disturbance decoupling via im(E) ⊂ V\*.

*True by definition.* Rank \#6512. MSC 93B27 (Geometric methods), 93B50. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subspace V ⊂ ℝⁿ is (A, B)-invariant (controlled invariant) if A V ⊂ V + im(B), equivalently if there exists a state feedback matrix F such that (A + BF)V ⊂ V. Because controlled invariant subspaces inside ker(C) are closed under sums, a unique largest one V\* exists.

**Problem.** Wonham's disturbance decoupling theorem states that there exists a state feedback u = Fx completely decoupling a disturbance E d from the output y = Cx if and only if im(E) ⊂ V\*, the maximal (A, B)-invariant subspace in ker(C).

**How the definition helps.** If im(E) ⊂ V\* and (A + BF)V\* ⊂ V\* ⊂ ker(C), every disturbance kicks the state only inside V\*, where it remains trapped forever inside ker(C) and produces zero output (our own). Computing V\* terminates in at most n steps via Wonham's subspace algorithm, while adding internal stability requires checking the fixed spectrum on V\* (our own).

**Wikipedia:** [Invariant subspace](https://en.wikipedia.org/wiki/Invariant_subspace). It says: “In mathematics, an invariant subspace of a linear mapping T : V → V i.e. from some vector space V to itself, is a subspace W of V that is preserved by T.”

**Sources:**

- W. M. Wonham, Linear Multivariable Control: A Geometric Approach (1985)

### Zero dynamics isolate hidden internal stability

**Remember:** Holding the output identically zero isolates the internal zero dynamics governing feedback-linearized stability.

*True by definition.* Rank \#7593. MSC 93B27 (Geometric methods), 93C10. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a nonlinear system of relative degree r, the zero dynamics are the residual (n − r)-dimensional internal dynamics η̇ = q(0, η) obtained on the zero-output manifold Z\* = {x : h(x) = L<sub>f</sub> h(x) = ⋯ = L<sub>f</sub><sup>r−1</sup> h(x) = 0} under the unique input u\*(x) keeping y(t) ≡ 0.

**Problem.** Byrnes and Isidori's minimum-phase theorem states that input-output feedback linearization yields an internally asymptotically stable closed loop if and only if the zero dynamics η̇ = q(0, η) are locally asymptotically stable.

**How the definition helps.** In normal-form coordinates (ξ, η), output feedback drives the external coordinates ξ to zero, reducing the closed-loop system on {ξ = 0} directly to the autonomous zero dynamics η̇ = q(0, η) (our own). Extending local stabilization to global stabilization when zero dynamics are only globally stable requires growth conditions ruling out finite escape (our own).

**Wikipedia:** [Zero dynamics](https://en.wikipedia.org/wiki/Zero_dynamics). It says: “In mathematics and control theory, zero dynamics describes the internal behavior of a dynamic system when its outputs are constrained to zero through control inputs ... Even when outputs are held at zero, the system's internal dynamics may persist, influencing stability and performance.”

**Sources:**

- A. Isidori, Nonlinear Control Systems, 3rd ed. (1995)

### Stabilizing Riccati solutions are unique

**Remember:** Requiring A − BR⁻¹BᵀP to be Hurwitz singles out at most one symmetric solution of the algebraic Riccati equation.

*Rules out counterexamples.* Rank \#8499. MSC 93B52 (Feedback control), 93C05. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The algebraic Riccati equation asks for a symmetric matrix P with AᵀP + PA − PGP + Q = 0. Here G = BR⁻¹Bᵀ, Q and R are symmetric, and R is positive definite. A solution P is stabilizing if every eigenvalue of A − GP has negative real part.

**Problem.** At most one symmetric solution of this equation is stabilizing.

**How the definition helps.** For two stabilizing solutions P and S, subtracting the equations gives UᵀD + DW = 0 with D = P − S, U = A − GP and W = A − GS (our own). Then exp(tUᵀ)D exp(tW) stays equal to D, yet tends to zero because U and W are stable, so D = 0 (our own). With A = 0 and B = Q = R = 1, the solutions are ±1, and only 1 stabilizes (our own).

**Wikipedia:** [Algebraic Riccati equation](https://en.wikipedia.org/wiki/Algebraic_Riccati_equation). It says: “Though generally this system can have many solutions, it is usually specified that we want to obtain the unique stabilizing solution, if such a solution exists.”

**Sources:** none listed.

### Relative degree enables exact feedback linearization

**Remember:** Differentiating y until u appears at order r lets feedback cancel nonlinearities into an r-fold integrator chain.

*True by definition.* Rank \#8547. MSC 93B18 (Linearizations), 93C10, 70Q05. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A single-input nonlinear system x′ = f(x) + g(x)u, y = h(x) has relative degree r at x<sub>0</sub> if the Lie derivatives L<sub>g</sub> L<sub>f</sub><sup>k</sup> h vanish near x<sub>0</sub> for k &lt; r − 1 while L<sub>g</sub> L<sub>f</sub><sup>r−1</sup> h(x<sub>0</sub>) ≠ 0.

**Problem.** Whenever the relative degree r equals the state dimension n, the output and its first n − 1 derivatives form local coordinates in which state feedback u = (v − L<sub>f</sub><sup>n</sup> h)/(L<sub>g</sub> L<sub>f</sub><sup>n−1</sup> h) converts the nonlinear system exactly into the linear integrator chain y<sup>(n)</sup> = v.

**How the definition helps.** Because u stays absent from y, y′, …, y<sup>(r−1)</sup> and enters y<sup>(r)</sup> linearly with nonzero coefficient L<sub>g</sub> L<sub>f</sub><sup>r−1</sup> h, inverting that scalar cancels all nonlinear terms identically (our own). When r &lt; n, the remaining n − r coordinates form internal zero dynamics whose stability determines whether output linearization keeps internal states bounded (our own).

**Wikipedia:** [Feedback linearization](https://en.wikipedia.org/wiki/Feedback_linearization). It says: “we can consider the relative degree of our system (1) and (2) to be the number of times we have to differentiate the output y before the input u appears explicitly.”

**Sources:**

- A. Isidori, Nonlinear Control Systems, 3rd ed. (1995)

### Smith normal form exposes multivariable poles and degree

**Remember:** Unimodular diagonalization into Smith–McMillan form reads off MIMO poles, zeros, and minimal order directly.

*Makes the theorem clean to state or prove.* Rank \#8587. MSC 93B20 (Minimal systems representations), 93B25. arXiv math.OC, math.RA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Over the principal ideal domain ℝ\[s\], the Smith normal form factors any polynomial matrix P(s) = U(s) Λ(s) V(s) with unimodular polynomial matrices U, V and diagonal invariant factors λ<sub>i</sub> \| λ<sub>i+1</sub>. Clearing a common denominator of a transfer matrix G(s) gives its Smith–McMillan form diag(ε<sub>i</sub>(s)/ψ<sub>i</sub>(s)).

**Problem.** The McMillan degree — the exact minimal state-space dimension of a MIMO transfer matrix G(s) — equals the sum of the degrees of all denominator polynomials ψ<sub>i</sub>(s) in its Smith–McMillan form, whose roots are the exact multivariable poles and whose numerator roots ε<sub>i</sub>(s) are the transmission zeros.

**How the definition helps.** Multiplying by unimodular matrices adds no finite poles or zeros and preserves rank over ℝ\[s\], so diagonalizing G(s) untangles cancelling numerator-denominator directions into scalar coprime fractions ε<sub>i</sub>/ψ<sub>i</sub> whose degrees sum directly to the minimal order (our own). Computing Smith–McMillan form reliably in floating point requires pencil-based staircase algorithms (our own).

**Wikipedia:** [Smith normal form](https://en.wikipedia.org/wiki/Smith_normal_form). It says: “In mathematics, the Smith normal form (sometimes abbreviated SNF) is a normal form that can be defined for any matrix (not necessarily square) with entries in a principal ideal domain (PID). The Smith normal form of a matrix is diagonal, and can be obtained from the original matrix by multiplying on the left and right by invertible square matrices.”

**Sources:**

- H. H. Rosenbrock, State-Space and Multivariable Theory (1970)

### Hankel operators map past inputs to future outputs

**Remember:** Mapping past inputs to future outputs via the Hankel operator makes optimal H<sup>∞</sup> matching equal its top σ.

*True by definition.* Rank \#8632. MSC 93B28 (Operator-theoretic methods), 93B11. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a causal stable LTI system with impulse response h, the Hankel operator Γ<sub>G</sub> : L²(−∞, 0\] → L²\[0, ∞) maps a past input u(−τ) to the resulting future output (Γ<sub>G</sub> u)(t) = ∫₀<sup>∞</sup> h(t + τ) u(−τ) dτ (represented in discrete time by an infinite Hankel matrix with constant anti-diagonals).

**Problem.** Nehari's theorem states that the minimum H<sup>∞</sup> distance from an anti-causal transfer function G to all causal stable functions Q ∈ H<sup>∞</sup> equals the operator norm (largest singular value) ‖Γ<sub>G</sub>‖ of its Hankel operator, and AAK gives the exact optimal rank-k approximation error as σ<sub>k+1</sub>(Γ<sub>G</sub>).

**How the definition helps.** Because any causal Q ∈ H<sup>∞</sup> contributes zero when mapping past inputs strictly into future outputs, subtracting Q leaves Γ<sub>G</sub> unchanged, immediately lower-bounding ‖G − Q‖<sub>∞</sub> ≥ ‖Γ<sub>G</sub>‖ (our own). Constructing an optimal Q achieving equality uses the Schmidt pair of Γ<sub>G</sub> (our own).

**Wikipedia:** [Hankel matrix](https://en.wikipedia.org/wiki/Hankel_matrix). It says: “In linear algebra, a Hankel matrix (or catalecticant matrix), named after Hermann Hankel, is a rectangular matrix in which each ascending skew-diagonal from left to right is constant.”

**Sources:**

- K. Glover, All Optimal Hankel-Norm Approximations of Linear Multivariable Systems and Their L∞-Error Bounds, Int. J. Control (1984)

### Filippov differential inclusions regularize switching flows

**Remember:** Replacing discontinuous switching velocities by their closed convex hull guarantees sliding solutions exist.

*True by definition.* Rank \#8686. MSC 93B12 (Variable structure systems), 93C30, 34A60. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differential inclusion ẋ(t) ∈ F(t, x(t)) replaces a single velocity vector by a set-valued map F. For a discontinuous switching law f(x), Filippov's regularization sets F(x) to the closed convex hull of all limiting velocities of f(y) as y → x outside measure-zero sets.

**Problem.** If F(x) is upper semicontinuous with nonempty compact convex values, then absolutely continuous Filippov solutions exist from every initial state and recover the exact equivalent sliding-mode velocity tangent to switching surfaces.

**How the definition helps.** Convexifying velocities at discontinuities closes the set of weakly convergent approximations so Kakutani's fixed-point theorem produces solutions directly, and intersecting the convex hull with the surface tangent plane isolates the sliding dynamics (our own). Uniqueness still requires one-sided Lipschitz or transversality conditions (our own).

**Wikipedia:** [Differential inclusion](https://en.wikipedia.org/wiki/Differential_inclusion). It says: “In mathematics, differential inclusions are a generalization of the concept of ordinary differential equation of the form dx/dt(t) ∈ F(t, x(t)), where F is a multivalued map, i.e. F(t, x) is a set rather than a single point in ℝ<sup>d</sup>. Differential inclusions arise in many situations including ... discontinuous ordinary differential equations, switching dynamical systems”

**Sources:**

- A. F. Filippov, Differential Equations with Discontinuous Righthand Sides (1988)

### Packetized feedback links impose minimum stabilizing bit rates

**Remember:** Unstable modes expand volume by ∏\|λ<sub>i</sub>\|, so networked feedback stabilizes only above ∑ log₂\|λ<sub>i</sub>\| bits/step.

*True by definition. Confidence: medium.* Rank \#8744. MSC 93B70 (Networked control), 93C62. arXiv eess.SY, cs.IT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A networked control system closes its feedback loop over a digital communication channel carrying R bits per sampling step (with possible quantization or packet drops). An unstable discrete linear plant x<sub>k+1</sub> = Ax<sub>k</sub> + Bu<sub>k</sub> expands volumes along unstable modes by factor ∏<sub>\|λ<sub>i</sub>\| ≥ 1</sub> \|λ<sub>i</sub>\| per step.

**Problem.** The data-rate theorem (Nair–Evans / Tatikonda–Mitter) states that an unstable linear system can be stabilized over a rate-limited digital channel if and only if the channel capacity satisfies R &gt; ∑<sub>\|λ<sub>i</sub>\| ≥ 1</sub> log₂ \|λ<sub>i</sub>\| bits per step.

**How the definition helps.** Each step the plant stretches uncertainty volume in the unstable subspace by ∏ \|λ<sub>i</sub>\| while an R-bit packet can partition that set into at most 2<sup>R</sup> sub-cells, so volume shrinks to zero only when 2<sup>R</sup> &gt; ∏ \|λ<sub>i</sub>\| (our own). Designing causal encoders and decoders that achieve this tight rate bound under noisy or erasure channels requires information-theoretic analysis (our own).

**Wikipedia:** [Networked control system](https://en.wikipedia.org/wiki/Networked_control_system). It says: “A networked control system (NCS) is a control system wherein the control loops are closed through a communication network. The defining feature of an NCS is that control and feedback signals are exchanged among the system's components in the form of information packages through a network.”

**Sources:**

- G. N. Nair, R. J. Evans, Stabilizability of Stochastic Linear Systems with Finite Feedback Data Rates, SIAM J. Control Optim. (2004)

### Hankel rank gives minimal dimension

**Remember:** The Hankel map sends past inputs to future outputs, so its rank equals the minimal state-space dimension.

*Makes the theorem clean to state or prove.* Rank \#9530. MSC 93B20 (Minimal systems representations), 93B15. arXiv eess.SY, cs.SY. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Start a discrete-time linear system at zero and apply a finite input history. The Hankel map sends that history to all subsequent outputs when every subsequent input is zero. Its rank counts the independent future output sequences the past can produce.

**Problem.** For a finite-dimensional time-invariant linear system, the Hankel rank equals the smallest state dimension that reproduces its input-output behavior.

**How the definition helps.** Every past input affects future outputs through the current state, so the Hankel rank bounds every realization’s dimension from below (our own). The Ho–Kalman realization theorem attains that bound with a state space of independent future responses (our own).

**nLab:** [controllability and observability](https://ncatlab.org/nlab/show/controllability+and+observability). It says: “a system may be seen as giving rise to a map from an initial algebra to a terminal coalgebra which factors through it”

**Sources:**

- [B. L. Ho and R. E. Kalman, Effective construction of linear state-variable models from input/output functions (1966)](https://doi.org/10.1524/auto.1966.14.112.545)

### Iterated Lie derivatives test nonlinear observability

**Remember:** Differentiating outputs along drift and control fields builds the codistribution testing nonlinear observability.

*True by definition.* Rank \#9575. MSC 93B07 (Observability), 93B27. arXiv math.OC, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a smooth nonlinear system ẋ = f(x) + ∑ g<sub>i</sub>(x) u<sub>i</sub> with output y = h(x), the Lie derivative L<sub>f</sub> h(x) = ∇h(x)·f(x) computes the rate of change of h along f. The observability codistribution dO(x) is the span of differentials d(L<sub>v<sub>k</sub></sub> ⋯ L<sub>v<sub>1</sub></sub> h)(x) over all iterated directional derivatives.

**Problem.** Hermann and Krener's observability rank condition states that if dim dO(x₀) = n, the nonlinear system is locally weakly observable at x₀, meaning nearby distinct states produce distinct output trajectories.

**How the definition helps.** Because iterated Lie derivatives equal the time derivatives of y under piecewise-constant controls, full rank of their Jacobian makes the map from state x to output derivatives a local diffeomorphism by the inverse function theorem (our own). Unlike linear systems, nonlinear observability can depend on the input signal itself (our own).

**Wikipedia:** [Lie derivative](https://en.wikipedia.org/wiki/Lie_derivative). It says: “In differential geometry, the Lie derivative ... evaluates the change of a tensor field (including scalar functions, vector fields and one-forms), along the flow defined by another vector field. This change is coordinate invariant and therefore the Lie derivative is defined on any differentiable manifold.”

**Sources:**

- R. Hermann, A. J. Krener, Nonlinear Controllability and Observability, IEEE TAC (1977)

### Krylov projections match transfer moments directly

**Remember:** Projecting onto order-r input and output Krylov subspaces matches the first 2r transfer-function moments.

*True by definition.* Rank \#9613. MSC 93B11 (System structure simplification), 93B15. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The order-r Krylov subspace K<sub>r</sub>(A, b) = span{b, Ab, …, A<sup>r−1</sup>b} collects the first r powers of A applied to b. Petrov–Galerkin projection using bases V for K<sub>r</sub>((s₀I − A)⁻¹ , (s₀I − A)⁻¹B) and W for the dual output Krylov subspace builds an r-dimensional reduced model.

**Problem.** Grimme's moment-matching theorem states that two-sided Krylov projection matches the first 2r Taylor coefficients (moments) of the transfer function G(s) around any expansion point s₀ using only sparse matrix-vector products.

**How the definition helps.** Because the projection Wᵀ(s₀I − A)⁻¹ V acts as the identity on every vector inside the r-dimensional Krylov subspaces, the first r powers of (s₀I − A)⁻¹ reproduce C(s₀I − A)<sup>−k</sup>B identically (our own). Preserving closed-loop stability and choosing optimal interpolation shifts require IRKA iteration (our own).

**Wikipedia:** [Krylov subspace](https://en.wikipedia.org/wiki/Krylov_subspace). It says: “In linear algebra, the order-r Krylov subspace generated by an n-by-n matrix A and a vector b of dimension n is the linear subspace spanned by the images of b under the first r powers of A (starting from A0=I), that is, K<sub>r</sub>(A,b) = span{b, Ab, A<sup>2</sup> b, …, A<sup>r−1</sup>b}.”

**Sources:**

- A. C. Antoulas, Approximation of Large-Scale Dynamical Systems (2005)

### Redheffer star products compose feedback blocks

**Remember:** The Redheffer star product wires two-port blocks in feedback, composing LFTs associatively and contractively.

*True by definition.* Rank \#9654. MSC 93B50 (Synthesis problems), 93B28. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Given two partitioned two-port operators P and Q, their Redheffer star product S(P, Q) is the combined two-port operator obtained by connecting the lower outputs/inputs of P to the upper inputs/outputs of Q, generalizing LFTs to symmetric block interconnection.

**Problem.** The Redheffer star product is associative and preserves contractivity (‖P‖<sub>∞</sub> ≤ 1 and ‖Q‖<sub>∞</sub> ≤ 1 imply ‖S(P, Q)‖<sub>∞</sub> ≤ 1), allowing complex robust control architectures and Youla parameterizations to be composed cleanly.

**How the definition helps.** Eliminating the internal cross-coupled signals once in the definition of S(P, Q) makes cascading LFTs associative and proves energy-loss preservation directly by adding the two scattering inequalities (our own). Well-posedness requires invertibility of I − P₂₂ Q₁₁ (our own).

**Wikipedia:** [Redheffer star product](https://en.wikipedia.org/wiki/Redheffer_star_product). It says: “Given two scattering matrices from different linear scatterers, the Redheffer star product yields the combined scattering matrix produced when some or all of the output channels of one scatterer are connected to inputs of another scatterer.”

**Sources:**

- R. Redheffer, On a Certain Linear Fractional Transformation, J. Math. Phys. (1960)

### Output-past projections extract states before regression

**Remember:** Obliquely projecting future outputs onto past data extracts hidden states directly without nonlinear search.

*Makes the theorem clean to state or prove.* Rank \#9692. MSC 93B15 (Realizations from input-output data), 93B30. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Subspace identification (such as N4SID and MOESP) stacks measured inputs and outputs into past and future block Hankel matrices (U<sub>p</sub>, Y<sub>p</sub>, U<sub>f</sub>, Y<sub>f</sub>). Obliquely projecting Y<sub>f</sub> onto the past (U<sub>p</sub>, Y<sub>p</sub>) along the future input space U<sub>f</sub> isolates the product O<sub>i</sub> X<sub>f</sub> of the observability matrix and state sequence.

**Problem.** Taking the SVD of the oblique projection recovers the hidden state trajectory X<sub>f</sub> up to similarity transformation, after which (A, B, C, D) follow from a single linear least-squares solve with no local minima.

**How the definition helps.** Because the future-input term H<sub>f</sub> U<sub>f</sub> vanishes under oblique projection along U<sub>f</sub> while zero-mean noise vanishes under projection onto past data, the matrix factorizes directly into O<sub>i</sub> X<sub>f</sub> (our own). Weighting the projection to achieve asymptotic statistical efficiency requires canonical variate weighting (our own).

**Wikipedia:** [Subspace identification method](https://en.wikipedia.org/wiki/Subspace_identification_method). It says: “In mathematics, specifically in control theory, subspace identification (SID) aims at identifying linear time invariant (LTI) state space models from input-output data. SID does not require that the user parametrizes the system matrices before solving a parametric optimization problem and, as a consequence, SID methods do not suffer from problems related to local minima”

**Sources:**

- P. Van Overschee, B. De Moor, Subspace Identification for Linear Systems (1996)

### Loop-shaping maximizes coprime-factor stability margin

**Remember:** Shaping open-loop singular values then maximizing coprime-factor margin solves H<sup>∞</sup> design in closed form.

*Makes the theorem clean to state or prove.* Rank \#9736. MSC 93B36 (H<sup>∞</sup>-control), 93B51. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** McFarlane–Glover H<sup>∞</sup> loop-shaping first weights the plant G<sub>s</sub> = W₂ G W₁ to match desired open-loop gain roll-off, then represents G<sub>s</sub> = M<sub>s</sub>⁻¹ N<sub>s</sub> as a normalized left coprime factorization and maximizes the perturbation radius ε for which all perturbed plants (M<sub>s</sub> + Δ<sub>M</sub>)⁻¹ (N<sub>s</sub> + Δ<sub>N</sub>) with ‖\[Δ<sub>N</sub>, Δ<sub>M</sub>\]‖<sub>∞</sub> &lt; ε remain stabilized.

**Problem.** The optimal normalized coprime-factor robustness margin equals ε<sub>max</sub> = √(1 − ‖\[N<sub>s</sub>, M<sub>s</sub>\]‖<sub>H</sub>²), computed directly from two Riccati equations without any γ-iteration search.

**How the definition helps.** Because the normalized coprime-factor uncertainty problem maps identically to a single Nehari distance problem for \[N<sub>s</sub>, M<sub>s</sub>\], its exact optimum is given in closed form by the Hankel norm of the shaped factors (our own). Choosing pre- and post-compensators W₁, W₂ so ε<sub>max</sub> is not too small remains the designer's loop-shaping craft (our own).

**Wikipedia:** [H-infinity loop-shaping](https://en.wikipedia.org/wiki/H-infinity_loop-shaping). It says: “Essentially, the control system designer describes the desired responsiveness and noise-suppression properties by weighting the plant transfer function in the frequency domain; the resulting 'loop-shape' is then 'robustified' through optimization.”

**Sources:**

- D. C. McFarlane, K. Glover, Robust Controller Design Using Normalized Coprime Factor Plant Descriptions (1990)

### Flat outputs generate trajectories algebraically

**Remember:** A flat output and finitely many derivatives give state and input explicitly, turning planning into curve fitting.

*True by definition.* Rank \#10393. MSC 93B18 (Linearizations), 93C10. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A flat output is a signal computed locally from the state, the input and finitely many input derivatives. It can be chosen freely within its domain, and it and finitely many of its derivatives determine the state and input by explicit formulas.

**Problem.** Every sufficiently smooth choice of flat output gives a system trajectory, provided its derivatives stay in the domain of the reconstruction formulas.

**How the definition helps.** The reconstruction formulas turn any sufficiently smooth flat output curve into a state and input that satisfy the system equations (our own). So planning a trajectory needs no integration, while an ordinary measured output need not determine the motion this way (our own).

**Paper or page:** [Optimal Control for Kinematic Bicycle Model with Continuous-time Safety Guarantees: A Sequential Second-order Cone Programming Approach](https://arxiv.org/abs/2204.08980v1). It says: “obtained by passing the parameterized flat outputs”

**Sources:**

- [M. Fliess, J. Lévine, P. Martin and P. Rouchon, Flatness and defect of non-linear systems: introductory theory and examples (1995)](https://doi.org/10.1080/00207179508921959)

### Block Hankel SVD realizes state space from impulse data

**Remember:** Factoring the block Hankel matrix of impulse samples by SVD recovers (A, B, C) directly from shifted blocks.

*True by definition.* Rank \#10419. MSC 93B15 (Realizations from input-output data), 93B20. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given discrete impulse-response Markov parameters H<sub>k</sub> = C A<sup>k−1</sup> B, the Ho–Kalman / Eigensystem Realization Algorithm (ERA) arranges them into a block Hankel matrix H₀ = O C and its time-shifted partner H₁ = O A C, then takes the thin SVD H₀ = U Σ Vᵀ.

**Problem.** Setting O = U Σ<sup>1/2</sup> and C = Σ<sup>1/2</sup> Vᵀ reconstructs a minimal state-space realization directly via A = Σ<sup>−1/2</sup> Uᵀ H₁ V Σ<sup>−1/2</sup>, with B and C read off the first block column and row.

**How the definition helps.** Because shifting the Hankel matrix one step inserts exactly one factor of A between the observability and controllability factors O and C, multiplying H₁ on left and right by the pseudoinverses of O and C isolates A in a single matrix product (our own). Choosing the truncation rank under noisy impulse data uses the singular value gap (our own).

**Wikipedia:** [Eigensystem realization algorithm](https://en.wikipedia.org/wiki/Eigensystem_realization_algorithm). It says: “The Eigensystem realization algorithm (ERA) is a system identification technique ... ERA can be used as a modal analysis technique and generates a system realization using the time domain response (multi-)input and (multi-)output data.”

**Sources:**

- J.-N. Juang, R. S. Pappa, An Eigensystem Realization Algorithm for Modal Parameter Identification and Model Reduction, J. Guidance Control Dyn. (1985)

### Polynomial matrix fractions factor MIMO dynamics

**Remember:** Column-reduced polynomial matrix fractions G = N(s)D(s)⁻¹ make MIMO minimal order and synthesis algebraic.

*Makes the theorem clean to state or prove.* Rank \#10456. MSC 93B25 (Algebraic methods), 93C35. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A right matrix fraction description (MFD) writes a rational transfer matrix as G(s) = N(s) D(s)⁻¹ where N(s) and D(s) are polynomial matrices in s with det D(s) ≢ 0. The factorization is right coprime if every common right divisor of N and D is unimodular, and D is column-reduced if its leading column-degree matrix is nonsingular.

**Problem.** For a coprime column-reduced MFD G(s) = N(s) D(s)⁻¹, the minimal state-space order equals deg det D(s) = ∑<sub>j</sub> deg<sub>j</sub>(D), and the closed-loop poles of feedback K = D<sub>c</sub>⁻¹ N<sub>c</sub> are simply the roots of det(D<sub>c</sub> D + N<sub>c</sub> N).

**How the definition helps.** Column-reducedness guarantees no leading-power cancellations in det D(s), so reading off minimal degree and constructing a canonical controller-form state realization become immediate polynomial division steps (our own). Ensuring properness of the resulting controller in multivariable Diophantine synthesis needs careful column-degree accounting (our own).

**Wikipedia:** [Polynomial matrix](https://en.wikipedia.org/wiki/Polynomial_matrix). It says: “In mathematics, a polynomial matrix or matrix of polynomials is a matrix whose elements are univariate or multivariate polynomials. Equivalently, a polynomial matrix is a polynomial whose coefficients are matrices.”

**Sources:**

- T. Kailath, Linear Systems (1980)

### Snapshot SVD extracts L²-optimal reduced modes

**Remember:** Truncating the SVD of trajectory snapshots yields the rank-r subspace capturing maximum L² state energy.

*True by definition.* Rank \#10502. MSC 93B11 (System structure simplification), 93C20. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Proper orthogonal decomposition (POD) collects high-dimensional state snapshots into a data matrix X = \[x(t₁), …, x(t<sub>m</sub>)\] and retains its leading r left singular vectors U<sub>r</sub>. Galerkin projection onto U<sub>r</sub> produces an r-state reduced ODE ȧ = U<sub>r</sub>ᵀ f(U<sub>r</sub> a, u).

**Problem.** By the Eckart–Young–Mirsky theorem, the r-dimensional POD basis minimizes the total squared projection error ∑ ‖x(t<sub>k</sub>) − P<sub>r</sub> x(t<sub>k</sub>)‖² over all rank-r orthogonal subspaces, with residual error equal to the sum of discarded squared singular values.

**How the definition helps.** Casting subspace optimality as best rank-r Frobenius approximation of the snapshot matrix hands the exact optimum and error tail immediately to the singular value decomposition (our own). Ensuring the projected nonlinear ODE stays stable and handles new inputs outside the training snapshots requires extra stabilization (our own).

**Wikipedia:** [Proper orthogonal decomposition](https://en.wikipedia.org/wiki/Proper_orthogonal_decomposition). It says: “The proper orthogonal decomposition is a numerical method that enables a reduction in the complexity of computer intensive simulations such as computational fluid dynamics and structural analysis (like crash simulations). ... Proper orthogonal decomposition is associated with model order reduction.”

**Sources:**

- P. Holmes, J. L. Lumley, G. Berkooz, Turbulence, Coherent Structures, Dynamical Systems and Symmetry (1996)

### Hankel singular values bound balanced truncation error

**Remember:** Balanced Gramians diag(σ<sub>1</sub>, …, σ<sub>n</sub>) rank states by energy so truncating small σ<sub>i</sub> gives H<sup>∞</sup> error ≤ 2∑ σ<sub>i</sub>.

*True by definition.* Rank \#11113. MSC 93B11 (System structure simplification), 93B20. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Hankel singular values σ<sub>1</sub> ≥ … ≥ σ<sub>n</sub> ≥ 0 of a stable LTI system are the square roots of the eigenvalues of the product W<sub>C</sub> W<sub>O</sub> of its controllability and observability Gramians; in balanced coordinates, W<sub>C</sub> = W<sub>O</sub> = diag(σ<sub>1</sub>, …, σ<sub>n</sub>).

**Problem.** Truncating a balanced realization to its first r states (when σ<sub>r</sub> &gt; σ<sub>r+1</sub>) produces an asymptotically stable r-state model G<sub>r</sub> whose worst-case frequency error satisfies ‖G − G<sub>r</sub>‖<sub>∞</sub> ≤ 2(σ<sub>r+1</sub> + … + σ<sub>n</sub>).

**How the definition helps.** In balanced coordinates, every state is equally easy to reach and equally visible at the output, with importance measured directly by its invariant σ<sub>i</sub> (our own). Partitioning the diagonal Lyapunov equations automatically yields valid Lyapunov equations for the truncated block and gives an explicit a priori H<sup>∞</sup> error bound from the discarded tail (our own).

**Wikipedia:** [Hankel singular value](https://en.wikipedia.org/wiki/Hankel_singular_value). It says: “Hankel singular values are calculated as the square roots, {σ<sub>i</sub> ≥ 0, i = 1,…,n}, of the eigenvalues, {λ<sub>i</sub> ≥ 0, i = 1,…,n}, for the product of the controllability Gramian, W<sub>C</sub>, and the observability Gramian, W<sub>O</sub>.”

**Sources:**

- B. C. Moore, Principal component analysis in linear systems: Controllability, observability, and model reduction, IEEE Trans. Autom. Control 26 (1981) 17–32
- K. Glover, All optimal Hankel-norm approximations of linear multivariable systems and their L<sup>∞</sup>-error bounds, Int. J. Control 39 (1984) 1115–1193

### Trial-to-trial error updates learn exact periodic tracking

**Remember:** Updating each trial's input from the prior trial's error contracts periodic tracking error to zero.

*True by definition.* Rank \#11153. MSC 93B47 (Iterative learning control), 93B52. arXiv eess.SY, cs.RO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a system executing the same finite-horizon task repeatedly from the same initial state, iterative learning control (ILC) updates the entire input trajectory between trials via u<sub>p+1</sub> = Q(u<sub>p</sub> + L e<sub>p</sub>), where e<sub>p</sub> = y<sub>d</sub> − y<sub>p</sub> is the tracking error on trial p and P is the lifted trial-domain plant operator.

**Problem.** If the trial-to-trial error transition operator I − P L is a contraction (‖I − P L‖ &lt; 1 in an induced norm, or spectral radius &lt; 1), then the tracking error e<sub>p</sub> converges monotonically to zero as p → ∞ despite model uncertainty.

**How the definition helps.** Lifting the finite time interval into a single vector turns dynamic tracking into a static linear iteration e<sub>p+1</sub> = (I − PL) e<sub>p</sub> across trials, so contraction guarantees zero error in one line via Banach's theorem (our own). Guarding against non-repeating noise and trial-to-trial initial-state shifts uses the Q-filter trade-off (our own).

**Wikipedia:** [Iterative learning control](https://en.wikipedia.org/wiki/Iterative_learning_control). It says: “Iterative Learning Control (ILC) is an open-loop control approach of tracking control for systems that work in a repetitive mode. ... The learning process uses information from previous repetitions to improve the control signal, ultimately enabling a suitable control action to be found iteratively.”

**Sources:**

- D. A. Bristow, M. Tharayil, A. G. Alleyne, A Survey of Iterative Learning Control, IEEE Control Systems Magazine (2006)

### Invariant terminal sets preserve MPC feasibility

**Remember:** Ending an MPC plan in a control-invariant terminal set guarantees a feasible shifted plan at every next step.

*True by definition.* Rank \#11589. MSC 93B45 (Model predictive control), 93C55. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A predictive controller requires its finite plan to end in a terminal set. The set is invariant if, from each of its points, some feedback move that obeys the constraints keeps the state in the set.

**Problem.** Suppose a deterministic discrete-time model is exact and constraints stay fixed. After applying the first move of a feasible plan, another plan of the same length exists if the terminal set is invariant.

**How the definition helps.** After the first move, shift the old plan by one step and append the legal move that the invariant terminal set supplies (our own). Exact prediction makes the shifted plan start at the actual next state (our own). The cited paper proves feasibility for its controller with equilibrium endpoints.

**Wikipedia:** [Model predictive control](https://en.wikipedia.org/wiki/Model_predictive_control). It says: “Only the first step of the control strategy is implemented”

**Paper or page:** [On Model Predictive Funnel Control with Equilibrium Endpoint Constraints](https://arxiv.org/abs/2505.20090v1). It says: “implies its solvability at the next time step”

**Sources:**

- [On Model Predictive Funnel Control with Equilibrium Endpoint Constraints](https://arxiv.org/abs/2505.20090v1)

### Sliding surfaces reject matched disturbances in finite time

**Remember:** Discontinuous switching forcing s s′ ≤ −η\|s\| reaches the surface s = 0 in finite time and rejects matched noise.

*True by definition.* Rank \#12019. MSC 93B12 (Variable structure systems), 93D15, 70Q05. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sliding surface is a lower-dimensional manifold s(x) = 0 in state space paired with a discontinuous switching control law that drives trajectories toward s = 0 from both sides via the reaching inequality s(x)s′(x) ≤ −η\|s(x)\| (η &gt; 0).

**Problem.** Every trajectory reaches the sliding surface s = 0 in finite time at most \|s(x<sub>0</sub>)\|/η and then remains on it, obeying reduced-order sliding dynamics completely insensitive to bounded disturbances entering in the input channel.

**How the definition helps.** Integrating (\|s\|)′ ≤ −η forces \|s(t)\| to hit zero in finite time rather than decaying asymptotically (our own). Once constrained to s = 0, the high-frequency switching cancels any bounded matched disturbance smaller than the switching gain, leaving only the chosen geometry of s(x) = 0 to govern convergence (our own).

**Wikipedia:** [Sliding mode control](https://en.wikipedia.org/wiki/Sliding_mode_control). It says: “The multiple control structures are designed so that trajectories always move toward an adjacent region with a different control structure, and so the ultimate trajectory will not exist entirely within one control structure. Instead, it will slide along the boundaries of the control structures.”

**Sources:**

- V. I. Utkin, Variable structure systems with sliding modes, IEEE Trans. Autom. Control 22 (1977) 212–222

### Tangent cones characterize set invariance

**Remember:** The Bouligand tangent cone collects first-order feasible directions (y − x)/t for Nagumo's exact invariance test.

*Rules out counterexamples.* Rank \#12976. MSC 93B27 (Geometric methods), 93C10. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The tangent cone of a closed set at a point x holds the directions in which one can leave x and stay in the set to first order. Exactly, it contains the limits of (y − x)/t over points y of the set and times t &gt; 0 tending to zero.

**Problem.** Let a continuous vector field on ℝⁿ have unique global solutions. A closed set is forward invariant exactly when the field lies in its tangent cone at every boundary point.

**How the definition helps.** Invariance needs the field to point along feasible directions of the set, not merely to pass a derivative test on a boundary equation (our own). For the set x³ ≤ 0, the derivative of x³ vanishes at zero, so that test accepts x′ = 1, but the tangent cone x ≤ 0 rejects it (our own). The Nagumo tangency theorem uses uniqueness to turn these local directions into whole trajectories that stay inside (our own).

**Paper or page:** [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1). It says: “a closed set S ⊆ X is forward invariant for the system, if and only if”

**Sources:** none listed.

### Euler–Lagrange inertia symmetry makes robot PD control passive

**Remember:** Euler–Lagrange robot equations make Ṁ − 2C skew-symmetric, so PD-plus-gravity feedback stabilizes globally.

*True by definition.* Rank \#4634. MSC 93C85 (Automated systems (robots, etc.) in control theory), 93D25. arXiv cs.RO, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Derived from the Euler–Lagrange equations for L = ½ q̇ᵀ M(q) q̇ − U(q), a rigid robot manipulator obeys M(q) q̈ + C(q, q̇) q̇ + g(q) = τ. Choosing Christoffel symbols for the Coriolis matrix C ensures that Ṁ(q) − 2 C(q, q̇) is skew-symmetric for every state.

**Problem.** Takegaki and Arimoto's theorem states that simple proportional-derivative feedback plus gravity compensation τ = g(q) − K<sub>p</sub> (q − q<sub>d</sub>) − K<sub>d</sub> q̇ globally asymptotically stabilizes any desired joint configuration q<sub>d</sub> for every n-link robot without knowing its inertia matrix M(q).

**How the definition helps.** Differentiating total mechanical plus proportional-spring energy V = ½ q̇ᵀ M q̇ + ½ eᵀ K<sub>p</sub> e yields ½ q̇ᵀ (Ṁ − 2C) q̇ − q̇ᵀ K<sub>d</sub> q̇, where skew-symmetry annihilates the nonlinear Coriolis term identically and leaves V̇ = −q̇ᵀ K<sub>d</sub> q̇ ≤ 0, finishing by LaSalle's principle (our own). Tracking time-varying trajectories adds Slotine–Li adaptive regressor terms (our own).

**Wikipedia:** [Lagrangian mechanics](https://en.wikipedia.org/wiki/Lagrangian_mechanics). It says: “Lagrangian mechanics describes a mechanical system as a pair (M, L) consisting of a configuration space M and a smooth function L within that space called a Lagrangian. For many systems, L = T − V, where T and V are the kinetic and potential energy of the system, respectively.”

**Sources:**

- R. Ortega, A. Loría, P. J. Nicklasson, H. Sira-Ramírez, Passivity-Based Control of Euler–Lagrange Systems (1998)

### Online parameter adaptation tracks uncertain plants

**Remember:** Choosing the update θ̂̇ to cancel the indefinite θ̃ᵀ term in V̇ guarantees bounded tracking for unknown plants.

*True by definition.* Rank \#5310. MSC 93C40 (Adaptive control/observation systems), 93D21. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Model Reference Adaptive Control (MRAC), an unknown plant parameterized linearly by θ is steered to follow a stable reference model y<sub>m</sub> via control u = θ̂ᵀ ω, where the online estimate θ̂(t) evolves by a Lyapunov update law θ̂̇ = −Γ e ω driven by tracking error e = y − y<sub>m</sub>.

**Problem.** For a relative-degree-one minimum-phase linear plant with known high-frequency gain sign, the Lyapunov-designed MRAC law keeps all closed-loop signals bounded and drives the tracking error e(t) → 0 globally without prior bounds on the unknown parameters θ.

**How the definition helps.** Augmenting the tracking Lyapunov function with ½ θ̃ᵀ Γ⁻¹ θ̃ produces an indefinite cross term θ̃ᵀ (e ω + Γ⁻¹ θ̂̇) in V̇, so simply defining θ̂̇ = −Γ e ω cancels the unknown parameter error θ̃ identically (our own). Proving that θ̂(t) itself converges to the true θ requires persistent excitation of the regressor ω(t) (our own).

**Wikipedia:** [Adaptive control](https://en.wikipedia.org/wiki/Adaptive_control). It says: “Adaptive control is the control method used by a controller which must adapt to a controlled system with parameters which vary, or are initially uncertain. ... Adaptive control is different from robust control in that it does not need a priori information about the bounds on these uncertain or time-varying parameters”

**Sources:**

- K. S. Narendra, A. M. Annaswamy, Stable Adaptive Systems (1989)

### Dissipative range conditions generate contractive semigroups

**Remember:** Checking Re⟨Ax, x⟩ ≤ 0 and ran(λI − A) = H certifies that an unbounded operator generates a contraction.

*True by definition.* Rank \#5360. MSC 93C25 (Control/observation systems in abstract spaces), 93C20. arXiv math.FA, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A densely defined linear operator A on a Hilbert space H is dissipative if Re⟨Ax, x⟩ ≤ 0 for all x ∈ D(A) (equivalently ‖(λI − A)x‖ ≥ λ‖x‖ for all λ &gt; 0 on a Banach space). It is m-dissipative if in addition ran(λI − A) = H for some λ &gt; 0.

**Problem.** The Lumer–Phillips theorem states that a densely defined operator A generates a strongly continuous contraction semigroup S(t) (‖S(t)‖ ≤ 1) if and only if A is m-dissipative, guaranteeing well-posedness of passive PDE and port-Hamiltonian systems.

**How the definition helps.** Unlike the Hille–Yosida theorem, which requires bounding every power ‖(λI − A)<sup>−n</sup>‖, dissipativity forces ‖(λI − A)⁻¹‖ ≤ 1/λ automatically for all n from a single energy integration-by-parts check Re⟨Ax, x⟩ ≤ 0 (our own). Verifying surjectivity ran(I − A) = H reduces to solving one elliptic boundary-value problem (our own).

**Wikipedia:** [Lumer–Phillips theorem](https://en.wikipedia.org/wiki/Lumer%E2%80%93Phillips_theorem). It says: “In mathematics, the Lumer–Phillips theorem, named after Günter Lumer and Ralph Phillips, is a result in the theory of strongly continuous semigroups that gives a necessary and sufficient condition for a linear operator in a Banach space to generate a contraction semigroup.”

**Sources:**

- M. Tucsnak, G. Weiss, Observation and Control for Operator Semigroups (2009)

### Tropical max-plus algebra linearizes timed event graphs

**Remember:** Replacing (+, ×) by (max, +) makes synchronization and delay in timed event graphs linear: x(k+1) = A ⊗ x(k).

*True by definition.* Rank \#5927. MSC 93C65 (Discrete event control/observation systems), 93B10. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The max-plus (tropical) semiring ℝ<sub>max</sub> = ℝ ∪ {−∞} equips real numbers with addition a ⊕ b = max(a, b) and multiplication a ⊗ b = a + b. In a timed event graph, each event waits for all predecessor events plus their travel delays, writing linearly as x(k+1) = A ⊗ x(k) in max-plus matrix algebra.

**Problem.** The max-plus Perron–Frobenius theorem states that for any strongly connected timed event graph, the asymptotic cycle time (throughput bottleneck) equals the unique max-plus eigenvalue λ = max\_γ (weight(γ)/length(γ)) over all directed circuits γ.

**How the definition helps.** Because synchronization is literally max and delay accumulation is literally +, changing the underlying semiring eliminates nonlinear max expressions and lets powers A<sup>⊗k</sup> directly compute critical-path lengths across k cycles (our own). Handling choice/conflict transitions outside event graphs requires switching max-plus systems (our own).

**Wikipedia:** [Tropical semiring](https://en.wikipedia.org/wiki/Tropical_semiring). It says: “In idempotent analysis, the tropical semiring is a semiring of extended real numbers with the operations of minimum (or maximum) and addition replacing the usual ("classical") operations of addition and multiplication, respectively.”

**Sources:**

- F. Baccelli, G. Cohen, G. J. Olsder, J.-P. Quadrat, Synchronization and Linearity: An Algebra for Discrete Event Systems (1992)

### Strongly continuous semigroups lift control to PDEs

**Remember:** A C<sub>0</sub>-semigroup T(t) generalizes e<sup>At</sup> to Banach spaces, giving mild variation-of-constants solutions for PDEs.

*True by definition.* Rank \#6565. MSC 93C20 (Control/observation systems governed by partial differential equations), 93C25. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A C<sub>0</sub>-semigroup on a Banach space X is a family of bounded linear operators T(t) (t ≥ 0) satisfying T(0) = I, T(t + s) = T(t)T(s), and lim<sub>t→0+</sub> ‖T(t)x − x‖ = 0 for every x ∈ X, with infinitesimal generator Ax = lim<sub>t→0+</sub> (T(t)x − x)/t.

**Problem.** Every abstract Cauchy control problem x′ = Ax + Bu with a C<sub>0</sub>-semigroup generator A admits a unique continuous mild solution x(t) = T(t)x<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> T(t − s)Bu(s) ds, extending stability, controllability, and LQR theory to PDEs and delay systems.

**How the definition helps.** Requiring only strong continuity instead of uniform norm continuity admits unbounded differential operators like the Laplacian and transport derivatives (our own). Once T(t) exists (via Hille–Yosida), the mild formula mirrors finite-dimensional state-transition matrices identically, moving PDE regularity work into verifying semigroup generation and operator admissibility (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Just as exponential functions provide solutions of scalar linear constant coefficient ordinary differential equations, strongly continuous semigroups provide solutions of linear constant coefficient ordinary differential equations in Banach spaces.”

**Sources:**

- R. F. Curtain and H. Zwart, An Introduction to Infinite-Dimensional Linear Systems Theory (1995)

### Carathéodory conditions guarantee trajectories for rough controls

**Remember:** Requiring only time measurability and state continuity guarantees ODE trajectories for rough bang–bang inputs.

*Rules out counterexamples.* Rank \#6614. MSC 93C15 (Control/observation systems governed by ordinary differential equations), 93B03. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An ODE ẋ = f(t, x) satisfies Carathéodory conditions if f(t, x) is measurable in t for fixed x, continuous in x for fixed t, and dominated by an integrable bound ‖f(t, x)‖ ≤ m(t). A Carathéodory solution is an absolutely continuous curve satisfying x(t) = x₀ + ∫₀<sup>t</sup> f(s, x(s)) ds.

**Problem.** Carathéodory's existence theorem guarantees local absolutely continuous trajectories for every measurable control input u(t) (including switching and bang–bang controls), with uniqueness whenever f is locally Lipschitz in x with an integrable Lipschitz bound.

**How the definition helps.** Passing from pointwise differentiation to the integral equation x(t) = x₀ + ∫ f(s, x(s)) ds lets Lebesgue integration absorb jump discontinuities in u(t) without losing equicontinuity or Picard contraction (our own). Proving global existence without finite escape time still requires linear growth or a Lyapunov bound (our own).

**Wikipedia:** [Carathéodory's existence theorem](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_existence_theorem). It says: “In mathematics, Carathéodory's existence theorem says that an ordinary differential equation has a solution under relatively mild conditions. ... Peano's theorem requires that the right-hand side of the differential equation be continuous, while Carathéodory's theorem shows existence of solutions (in a more general sense) for some discontinuous equations.”

**Sources:**

- E. D. Sontag, Mathematical Control Theory, 2nd ed. (1998)

### Discrete Riccati fixed points give infinite-horizon LQR gains

**Remember:** The discrete Riccati fixed point P = AᵀPA − AᵀPB(R+BᵀPB)⁻¹BᵀPA + Q gives the unique stabilizing LQR gain.

*True by definition.* Rank \#6660. MSC 93C55 (Discrete-time control/observation systems), 93B52. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For discrete-time dynamics x<sub>k+1</sub> = Ax<sub>k</sub> + Bu<sub>k</sub> with quadratic cost ∑ (x<sub>k</sub>ᵀ Q x<sub>k</sub> + u<sub>k</sub>ᵀ R u<sub>k</sub>) (Q ≽ 0, R ≻ 0), the discrete-time algebraic Riccati equation (DARE) is P = AᵀPA − (AᵀPB)(R + BᵀPB)⁻¹(BᵀPA) + Q.

**Problem.** If (A, B) is stabilizable and (A, Q<sup>1/2</sup>) is detectable, the DARE has a unique positive semidefinite stabilizing solution P, the backward Riccati recursion converges to P from any P₀ ≽ 0, and u<sub>k</sub> = −(R + BᵀPB)⁻¹ BᵀPA x<sub>k</sub> is the unique optimal stabilizing feedback.

**How the definition helps.** Completing the square in the discrete Bellman equation V(x) = min<sub>u</sub> \[xᵀQx + uᵀRu + V(Ax + Bu)\] with ansatz V(x) = xᵀPx reduces the minimization to a single quadratic formula whose fixed-point condition is the DARE (our own). Proving monotonic convergence from any P₀ ≽ 0 relies on stabilizability to bound the value above and detectability to force A − BK Schur-stable (our own).

**Wikipedia:** [Algebraic Riccati equation](https://en.wikipedia.org/wiki/Algebraic_Riccati_equation). It says: “the discrete time algebraic Riccati equation (DARE): P = AᵀPA − (AᵀPB)(R + BᵀPB)⁻¹(BᵀPA) + Q. ... Though generally this system can have many solutions, it is usually specified that we want to obtain the unique stabilizing solution, if such a solution exists.”

**Sources:**

- P. Lancaster, L. Rodman, Algebraic Riccati Equations (1995)

### Differential games cast worst-case control as saddle points

**Remember:** Treating disturbances as an adversary turns worst-case minimax control into a Hamilton–Jacobi–Isaacs saddle.

*Makes the theorem clean to state or prove.* Rank \#6698. MSC 93C41 (Control/observation systems with incomplete information), 93B36. arXiv math.OC, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A two-player zero-sum differential game pits a minimizing controller u(t) against a maximizing disturbance adversary w(t) over ẋ = f(x, u, w) with cost J(u, w) = ∫ (‖z‖² − γ² ‖w‖²) dt. Isaacs's condition requires min<sub>u</sub> max<sub>w</sub> H(x, ∇V, u, w) = max<sub>w</sub> min<sub>u</sub> H(x, ∇V, u, w).

**Problem.** When Isaacs's minimax condition holds, the upper and lower game values coincide and solve the Hamilton–Jacobi–Isaacs (HJI) PDE, directly solving nonlinear H<sup>∞</sup> disturbance-attenuation control (and yielding the coupled H<sup>∞</sup> Riccati equation in the linear-quadratic case).

**How the definition helps.** Treating worst-case uncertainty as an intelligent opponent turns an infinite-family robustness constraint into a single deterministic saddle-point dynamic programming PDE (our own). Because HJI solutions are typically nonsmooth, existence and uniqueness rely on Crandall–Lions viscosity solutions (our own).

**Wikipedia:** [Differential game](https://en.wikipedia.org/wiki/Differential_game). It says: “In game theory, differential games are dynamic games that unfold in continuous time, meaning players’ actions and outcomes evolve smoothly rather than in discrete steps, and for which the rate of change of each state variable—like position, speed, or resource level—is governed by a differential equation.”

**Sources:**

- T. Başar, P. Bernhard, H∞-Optimal Control and Related Minimax Design Problems (1995)

### Regular matrix pencils split differential and algebraic modes

**Remember:** Requiring det(sE − A) ≢ 0 puts a descriptor system in Weierstrass form, cleanly separating ODE and impulsive modes.

*True by definition.* Rank \#7639. MSC 93C05 (Linear systems in control theory), 93B10. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A linear differential-algebraic (descriptor) system E ẋ = A x + B u with possibly singular E is regular if its matrix pencil sE − A has det(sE − A) not identically zero. Left and right equivalence transforms reduce any regular pencil to Weierstrass canonical form \[\[I, 0\], \[0, N\]\] ẋ = \[\[J, 0\], \[0, I\]\] x with nilpotent N.

**Problem.** A regular descriptor system has a unique solution for every consistent initial state and smooth input, with its nilpotency index k (where N<sup>k</sup> = 0) measuring exactly how many input derivatives appear in the algebraic subsystem.

**How the definition helps.** Decoupling sE − A into (sI − J) ⊕ (sN − I) splits the coupled constraints into an ordinary state ODE ẋ₁ = J x₁ + B₁ u and an explicit finite algebraic recurrence x₂ = −∑<sub>i=0</sub><sup>k−1</sup> N<sup>i</sup> B₂ u<sup>(i)</sup> (our own). Detecting hidden constraints and checking impulse-freeness under feedback requires generalized controllability tests (our own).

**Wikipedia:** [Differential-algebraic system of equations](https://en.wikipedia.org/wiki/Differential-algebraic_system_of_equations). It says: “In mathematics, a differential-algebraic system of equations (DAE) is a system of equations that either contains differential equations and algebraic equations, or is equivalent to such a system. ... the distinction between an implicit ODE system and a DAE system is that the Jacobian matrix ∂F(ẋ, x, t)/∂ẋ is a singular matrix for a DAE system.”

**Sources:**

- L. Dai, Singular Control Systems (1989)

### Nonholonomic velocity constraints require Lie-bracket steering

**Remember:** Non-integrable velocity constraints allow Lie-bracket steering while Brockett's test bans smooth stabilizers.

*Rules out counterexamples.* Rank \#7689. MSC 93C85 (Automated systems (robots, etc.) in control theory), 93B27. arXiv cs.RO, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonholonomic robotic system (such as a rolling unicycle or car) obeys linear velocity constraints A(q) q̇ = 0 that cannot be integrated into position constraints h(q) = 0, giving driftless kinematics q̇ = ∑<sub>i=1</sub><sup>m</sup> g<sub>i</sub>(q) u<sub>i</sub> with m &lt; n.

**Problem.** Even when the iterated Lie brackets of {g<sub>i</sub>} span ℝⁿ so every configuration is reachable (Chow–Rashevsky), Brockett's topological necessary condition proves no continuous time-invariant state feedback u(q) can asymptotically stabilize a driftless nonholonomic robot to a point.

**How the definition helps.** Because m &lt; n, the image of (q, u) ↦ ∑ g<sub>i</sub>(q) u<sub>i</sub> misses directions orthogonal to span{g<sub>i</sub>(0)} near the origin, violating Brockett's surjectivity condition in one line and forcing stabilizers to be time-varying or discontinuous (our own). Designing explicit sinusoidal or chained-form steering inputs uses nilpotent Lie algebras (our own).

**Wikipedia:** [Nonholonomic system](https://en.wikipedia.org/wiki/Nonholonomic_system). It says: “Intuitively stated, they are mechanical systems with constraints on their velocity that are not derivable from position constraints. They are contrasted with classical Lagrangian and Hamiltonian systems, in which there are only constraints on position.”

**Sources:**

- A. M. Bloch, Nonholonomic Mechanics and Control (2003)

### Distributed-parameter spaces unify PDE and delay control

**Remember:** Treating spatial fields as Hilbert states casts PDE control as ż = Az + Bu with dual observability tests.

*Makes the theorem clean to state or prove.* Rank \#8796. MSC 93C20 (Control/observation systems governed by partial differential equations), 93C25. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A distributed-parameter system models a spatially extended plant (governed by PDEs or delay equations) as an evolution equation ż(t) = A z(t) + B u(t) on an infinite-dimensional Hilbert or Banach state space Z, where A is a possibly unbounded differential operator.

**Problem.** Formulating PDE control on Hilbert spaces lets Lions's Hilbert Uniqueness Method equate exact controllability in time T to a single observability energy inequality ‖φ₀‖² ≤ C ∫₀<sup>T</sup> ‖B\* S\*(t) φ₀‖² dt on the adjoint homogeneous PDE.

**How the definition helps.** Once the PDE sits in the abstract form ż = Az + Bu, functional-analytic duality (closed range theorem) turns surjectivity of the input-to-state map directly into a lower bound on the adjoint operator B\* S\*(t) (our own). Proving that concrete observability inequality for wave or heat PDEs requires Carleman or multiplier estimates (our own).

**Wikipedia:** [Distributed parameter system](https://en.wikipedia.org/wiki/Distributed_parameter_system). It says: “In control theory, a distributed-parameter system (as opposed to a lumped-parameter system) is a system whose state space is infinite-dimensional. Such systems are therefore also known as infinite-dimensional systems. Typical examples are systems described by partial differential equations or by delay differential equations.”

**Sources:**

- R. F. Curtain, H. Zwart, An Introduction to Infinite-Dimensional Linear Systems Theory (1995)

### Flow-jump maps unify continuous dynamics and discrete resets

**Remember:** Hybrid quadruples (C, F, D, G) on (t, j) domains extend Lyapunov stability seamlessly across continuous jumps.

*Makes the theorem clean to state or prove.* Rank \#8837. MSC 93C30 (Control/observation systems governed by functional relations other than differential equations (such as hybrid and switching systems)), 93D05. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In the Goebel–Sanfelice–Teel formalism, a hybrid dynamical system is a quadruple (C, F, D, G): state flows via ẋ ∈ F(x) on the flow set C and jumps via x⁺ ∈ G(x) on the jump set D, indexed by a hybrid time domain (t, j) counting both elapsed time t and jump number j.

**Problem.** If C and D are closed and F, G are outer semicontinuous with mild convexity (hybrid basic conditions), then a single Lyapunov function decreasing on flows (∇V·F &lt; 0 on C) and non-increasing on jumps (V(G(x)) ≤ V(x) on D) certifies uniform global asymptotic stability and robustness to small perturbations.

**How the definition helps.** Indexing solutions by (t, j) treats Zeno and instantaneous jump sequences cleanly as ordinary graph domains, while closedness of C, D guarantees sequential compactness of solution sets just as in ODEs (our own). Handling unstable jumps balanced by stable flows uses average dwell-time inequalities between t and j (our own).

**Wikipedia:** [Hybrid system](https://en.wikipedia.org/wiki/Hybrid_system). It says: “A hybrid system is a dynamical system that exhibits both continuous and discrete dynamic behavior – a system that can both flow (described by a differential equation) and jump (described by a state machine, automaton, or a difference equation).”

**Sources:**

- R. Goebel, R. G. Sanfelice, A. R. Teel, Hybrid Dynamical Systems: Modeling, Stability, and Robustness (2012)

### Interval enclosures bound states under bounded uncertainty

**Remember:** Propagating coupled lower and upper brackets \[x⁻, x⁺\] via interval arithmetic guarantees bounded-noise containment.

*True by definition.* Rank \#8876. MSC 93C41 (Control/observation systems with incomplete information), 93D09. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An interval observer (set-membership estimator) for a plant with unknown-but-bounded disturbances replaces a point estimate x̂(t) by two coupled trajectories x⁻(t) ≤ x(t) ≤ x⁺(t) whose dynamics are constructed via interval arithmetic and cooperative (Metzler) error matrices.

**Problem.** Whenever the initial state lies in \[x⁻(0), x⁺(0)\] and the observer error matrix is Metzler and Hurwitz, the interval enclosure x⁻(t) ≤ x(t) ≤ x⁺(t) holds rigorously for all t ≥ 0 with uniformly bounded width x⁺ − x⁻.

**How the definition helps.** Splitting any matrix into positive and negative parts A = A⁺ − A⁻ lets interval arithmetic upper- and lower-bound unknown terms cleanly, while positivity of the error dynamics (Metzler property) ensures the lower error x − x⁻ and upper error x⁺ − x stay in the nonnegative orthant forever (our own). Avoiding conservative wrapping blow-up requires finding a similarity transform that makes A − LC Metzler (our own).

**Wikipedia:** [Interval arithmetic](https://en.wikipedia.org/wiki/Interval_arithmetic). It says: “Instead of representing a value as a single number, interval arithmetic represents each value as an interval containing a range of possibilities. Mathematically, instead of working with an uncertain real-valued variable x, interval arithmetic works with a closed interval \[a, b\] that defines the range of values that x can have between a and b.”

**Sources:**

- J. L. Gouzé, A. Rapaport, M. Z. Hadj-Sadok, Interval Observers for Uncertain Biological Systems, Ecological Modelling (2000)

### Parameter-varying linear models turn nonlinear design convex

**Remember:** Absorbing nonlinearities into a measurable polytope parameter ρ(t) turns nonlinear H<sup>∞</sup> design into vertex LMIs.

*Makes the theorem clean to state or prove.* Rank \#9782. MSC 93C10 (Nonlinear systems in control theory), 93B51. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A linear parameter-varying (LPV) system has the state-space form ẋ = A(ρ(t)) x + B(ρ(t)) u, where the matrices depend affinely (or rationally) on a time-varying scheduling vector ρ(t) ranging inside a known compact polytope with vertices ρ<sub>1</sub>, …, ρ<sub>N</sub>.

**Problem.** If a single quadratic Lyapunov matrix P satisfies the bounded-real LMI simultaneously at every vertex ρ<sub>i</sub> of the parameter polytope, then the LPV plant achieves L²-gain &lt; γ for every arbitrarily fast parameter trajectory ρ(t) in the polytope.

**How the definition helps.** Because affine combinations of negative-definite LMIs stay negative definite, checking the LMI at finitely many polytope corners guarantees stability and H<sup>∞</sup> performance over the entire infinite family of trajectories ρ(t) (our own). Reducing conservatism when ρ̇(t) is bounded requires parameter-dependent Lyapunov matrices P(ρ) (our own).

**Wikipedia:** [Linear parameter-varying control](https://en.wikipedia.org/wiki/Linear_parameter-varying_control). It says: “Linear parameter-varying control (LPV control) deals with the control of linear parameter-varying systems, a class of nonlinear systems which can be modelled as parametrized linear systems whose parameters change with their state.”

**Sources:**

- P. Apkarian, P. Gahinet, A Convex Characterization of Gain-Scheduled H∞ Controllers, IEEE TAC (1995)

### Riesz bases reduce PDE controllability to moment problems

**Remember:** Expanding PDE states in a Riesz eigenbasis reduces infinite-dimensional controllability to moment problems.

*Makes the theorem clean to state or prove.* Rank \#9832. MSC 93C25 (Control/observation systems in abstract spaces), 93B05. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A sequence {φ<sub>n</sub>} in a Hilbert space H is a Riesz basis if it is the image of an orthonormal basis under a bounded invertible operator, equivalently satisfying c ∑ \|a<sub>n</sub>\|² ≤ ‖∑ a<sub>n</sub> φ<sub>n</sub>‖² ≤ C ∑ \|a<sub>n</sub>\|² for fixed 0 &lt; c ≤ C &lt; ∞.

**Problem.** When the eigenvectors of a PDE generator A form a Riesz basis with eigenvalues λ<sub>n</sub>, exact controllability in time T reduces directly to the moment problem ∫₀<sup>T</sup> e<sup>λ<sub>n</sub>(T−t)</sup> u(t) dt = c<sub>n</sub>/b<sub>n</sub>, resolved by Ingham's or Müntz–Szász gap inequalities.

**How the definition helps.** Because the Riesz constants c, C preserve ℓ² equivalence of expansion coefficients just like an orthonormal basis, diagonalizing ż = Az + Bu splits the PDE into decoupled scalar modes ż<sub>n</sub> = λ<sub>n</sub> z<sub>n</sub> + b<sub>n</sub> u (our own). Checking whether the non-orthogonal exponentials {e<sup>λ<sub>n</sub> t</sup>} themselves form a Riesz sequence in L²(0, T) gives the sharp minimal control time T (our own).

**Wikipedia:** [Riesz sequence](https://en.wikipedia.org/wiki/Riesz_sequence). It says: “A Riesz sequence is called a Riesz basis if span(x<sub>n</sub>) is dense in H. Equivalently, a Riesz basis for H is a family of the form {x<sub>n</sub>} = {U e<sub>n</sub>}, where {e<sub>n</sub>} is an orthonormal basis for H and U : H → H is a bounded bijective operator.”

**Sources:**

- S. A. Avdonin, S. A. Ivanov, Families of Exponentials: The Method of Moments in Controllability Problems for Distributed Parameter Systems (1995)

### Logarithmic quantizers minimize finite-precision stabilization density

**Remember:** Geometrically spaced quantizer levels obey a sector bound \|q(u)−u\| ≤ δ\|u\|, enabling quadratic stabilization.

*True by definition.* Rank \#11202. MSC 93C62 (Digital control/observation systems), 93B70. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A quantizer maps continuous signals into a countable discrete set of levels. A logarithmic quantizer spaces its levels geometrically as ±ρ<sup>k</sup> u₀ (0 &lt; ρ &lt; 1), so the quantization error obeys the multiplicative sector bound \|q(u) − u\| ≤ δ \|u\| with δ = (1 − ρ)/(1 + ρ).

**Problem.** Elia and Mitter's theorem shows that the coarsest quantizer capable of quadratically stabilizing a single-input unstable discrete linear system is logarithmic, with coarsest ratio ρ\* = (∏<sub>\|λ<sub>i</sub>\|&gt;1</sub> \|λ<sub>i</sub>\| − 1)/(∏<sub>\|λ<sub>i</sub>\|&gt;1</sub> \|λ<sub>i</sub>\| + 1).

**How the definition helps.** Because geometric level spacing makes quantization error scale proportionally to \|u\| rather than staying fixed, it fits directly inside a symmetric sector bound where circle-criterion / quadratic Lyapunov proofs close in one line (our own). Uniform quantizers cannot achieve asymptotic stabilization without dynamic zooming of their range (our own).

**Wikipedia:** [Quantization (signal processing)](https://en.wikipedia.org/wiki/Quantization_%28signal_processing%29). It says: “In mathematics and digital signal processing, quantization is the process of mapping input values from a large set (often a continuous set) to output values in a (countable) smaller set, often with a finite number of elements.”

**Sources:**

- N. Elia, S. K. Mitter, Stabilization of Linear Systems with Limited Information, IEEE TAC (2001)

### Piecewise-linear partitions turn hybrid control into MILP

**Remember:** Polyhedral partitions with affine dynamics let binary indicators encode hybrid MPC directly as MILP/MIQP.

*Makes the theorem clean to state or prove.* Rank \#11627. MSC 93C30 (Control/observation systems governed by functional relations other than differential equations (such as hybrid and switching systems)), 93B45. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A piecewise-affine (PWA) control system partitions state-input space into finitely many polyhedral cells {R<sub>i</sub>}, assigning linear dynamics x<sub>k+1</sub> = A<sub>i</sub> x<sub>k</sub> + B<sub>i</sub> u<sub>k</sub> + f<sub>i</sub> inside each cell R<sub>i</sub>. Using big-M inequalities with binary mode indicators δ<sub>i</sub> ∈ {0, 1} converts switching logic into mixed-integer linear constraints.

**Problem.** Finite-horizon optimal control of a discrete-time PWA system with linear or quadratic cost reduces exactly to a mixed-integer linear or quadratic program (MILP/MIQP), and its optimal feedback law is itself piecewise affine over a polyhedral partition.

**How the definition helps.** Because both cell membership H<sub>i</sub> x ≤ k<sub>i</sub> and affine dynamics within each cell are linear once δ<sub>i</sub> is fixed, big-M encoding captures all logical switches without nonlinear products (our own). Worst-case branch-and-bound complexity still grows exponentially with horizon length and mode count (our own).

**Wikipedia:** [Piecewise linear function](https://en.wikipedia.org/wiki/Piecewise_linear_function). It says: “In mathematics, a piecewise linear or segmented function is a real-valued function of a real variable, whose graph is composed of straight-line segments.”

**Sources:**

- A. Bemporad, M. Morari, Control of Systems Integrating Logic, Dynamics, and Constraints, Automatica (1999)

### Multidimensional systems extend realization beyond one variable

**Remember:** Splitting state into horizontal and vertical shifts (Roesser model) lifts state-space control to 2D/nD fields.

*Makes the theorem clean to state or prove.* Rank \#11663. MSC 93C35 (Multivariable systems, multidimensional control systems), 93C55. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A multidimensional (nD) discrete system evolves over several independent indices (such as space and time). Roesser's 2D state-space model splits the local state into horizontal x<sup>h</sup>(i+1, j) and vertical x<sup>v</sup>(i, j+1) components driven linearly by (x<sup>h</sup>(i, j), x<sup>v</sup>(i, j), u(i, j)), with 2D transfer function G(z₁, z₂).

**Problem.** Shanks's stability theorem states that a causal 2D rational filter 1/D(z₁, z₂) is BIBO stable if and only if D(z₁, z₂) ≠ 0 on the entire closed bidisk {\|z₁\| ≤ 1, \|z₂\| ≤ 1} (barring nonessential singularities of the second kind).

**How the definition helps.** Partitioning the state along each coordinate axis lets 2D recurrences write as a single block-structured matrix equation with LMI Lyapunov tests using block-diagonal P = diag(P<sub>h</sub>, P<sub>v</sub>) (our own). Because multivariate polynomials lack unique prime factorization and the fundamental theorem of algebra, 2D minimality and coprimeness are fundamentally subtler than in 1D (our own).

**Wikipedia:** [Multidimensional system](https://en.wikipedia.org/wiki/Multidimensional_system). It says: “In mathematical systems theory, a multidimensional system or m-D system is a system in which not only one independent variable exists (like time), but there are several independent variables. ... the factorization and stability is not a straightforward extension of the factorization and stability of 1-D systems”

**Sources:**

- R. P. Roesser, A Discrete State-Space Model for Linear Image Processing, IEEE TAC (1975)

### Slow-fast separation splits stability across time scales

**Remember:** Setting ε = 0 and rescaling τ = t/ε splits stiff stability into a slow reduced manifold and fast boundary layer.

*True by definition.* Rank \#12478. MSC 93C70 (Time-scale analysis and singular perturbations in control/observation systems), 93D20. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A singularly perturbed system x′ = f(x, z), ε z′ = g(x, z) (0 &lt; ε ≪ 1) defines a slow reduced system x′ = f(x, h(x)) on the quasi-steady manifold g(x, h(x)) = 0 and a fast boundary-layer system dz/dτ = g(x, z) in stretched time τ = t/ε with x frozen.

**Problem.** By Tikhonov's theorem, if z = h(x) is an exponentially stable equilibrium of the boundary-layer system and the reduced slow system is stable, then for all sufficiently small ε &gt; 0 the full coupled system is stable and stays O(ε)-close to the reduced trajectory after an initial boundary layer.

**How the definition helps.** Separating the two time scales freezes x while z collapses rapidly onto h(x), then tracks x smoothly along the slow manifold without fighting stiff ill-conditioning (our own). Combining separate slow and fast Lyapunov functions with a small coupling weight yields a composite Lyapunov function for the full system (our own).

**Wikipedia:** [Tikhonov's theorem (dynamical systems)](https://en.wikipedia.org/wiki/Tikhonov%27s_theorem_%28dynamical_systems%29), [Singular perturbation](https://en.wikipedia.org/wiki/Singular_perturbation). It says: “Tikhonov's theorem states that as μ → 0, the solution of the system of two differential equations above approaches the solution of the degenerate system if z = φ(x, t) is a stable root of the "adjoined system”

**Sources:**

- A. N. Tikhonov, Systems of differential equations containing small parameters in the derivatives, Mat. Sb. 31 (1952) 575–586
- P. V. Kokotović, H. K. Khalil and J. O'Reilly, Singular Perturbation Methods in Control: Analysis and Design (1986)

### Controllable languages characterize discrete-event supervision

**Remember:** Partitioning events into controllable and uncontrollable makes K̄Σ<sub>u</sub> ∩ L ⊆ K̄ the exact supervision criterion.

*True by definition.* Rank \#12675. MSC 93C65 (Discrete event control/observation systems), 93B05. arXiv cs.SY, eess.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Ramadge–Wonham supervisory control, the event alphabet Σ splits into controllable events Σ<sub>c</sub> (disableable by a supervisor) and uncontrollable events Σ<sub>u</sub>; a sublanguage K of the plant language L is controllable if K̄ Σ<sub>u</sub> ∩ L ⊆ K̄, where K̄ is its prefix closure.

**Problem.** A supervisor restricting the plant to generate a nonempty prefix-closed specification K ⊆ L exists if and only if K is controllable; moreover, every language contains a unique supremal controllable sublanguage.

**How the definition helps.** Because a supervisor can never block an uncontrollable event in Σ<sub>u</sub>, any allowed prefix followed by a plant-feasible uncontrollable event must already lie in K̄ (our own). Conversely, disabling every controllable event that would exit K̄ enforces K exactly, and closure of controllability under arbitrary unions guarantees a maximally permissive optimal supervisor (our own).

**Wikipedia:** [Supervisory control theory](https://en.wikipedia.org/wiki/Supervisory_control_theory). It says: “The events are in either one of the following two categories controllable or uncontrollable. The supervisor observes the string of events generated by the plant and might prevent the plant from generating a subset of the controllable events.”

**Sources:**

- P. J. Ramadge and W. M. Wonham, Supervisory control of a class of discrete event processes, SIAM J. Control Optim. 25 (1987) 206–230

### Hybrid automata unify discrete logic with continuous ODEs

**Remember:** Pairing finite discrete locations and guard-reset jumps with ODEs unifies verification of cyber-physical systems.

*Makes the theorem clean to state or prove.* Rank \#12989. MSC 93C30 (Control/observation systems governed by functional relations other than differential equations (such as hybrid and switching systems)), 93C65. arXiv cs.SY, eess.SY. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A hybrid automaton pairs a finite directed graph of discrete modes with continuous state variables in ℝ<sup>n</sup>, assigning each mode a flow ODE and invariant set, and each discrete edge a guard condition and reset map.

**Problem.** Hybrid reachability, safety, and switching stability for digital-analog systems become well-posed verification problems over alternating continuous flows and discrete jump executions.

**How the definition helps.** Explicitly separating flow invariants from jump guards prevents ambiguity when discrete switches interrupt differential equations (our own). This lets inductive invariants (like barrier certificates and multiple Lyapunov functions) verify safety across both continuous evolution and discrete resets within one unified formalism (our own).

**Wikipedia:** [Hybrid automaton](https://en.wikipedia.org/wiki/Hybrid_automaton). It says: “A hybrid automaton is a finite-state machine with a finite set of continuous variables whose values are described by a set of ordinary differential equations.”

**Sources:**

- T. A. Henzinger, The theory of hybrid automata, Proc. 11th IEEE LICS (1996) 278–292
- R. Goebel, R. G. Sanfelice and A. R. Teel, Hybrid Dynamical Systems (2012)

### Weak differential equations give closed L² trajectory sets

**Remember:** Shifting derivatives onto smooth interior test functions defines L² solutions as an intersection of closed kernels.

*True by definition.* Rank \#13144. MSC 93C05 (Linear systems in control theory). arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of a homogeneous linear constant-coefficient differential system on an interval is a square-integrable signal that passes this test. Multiply the system by any smooth test function supported inside the interval, and move all derivatives onto the test function by integration by parts. Every resulting integral must vanish.

**Problem.** The weak solutions of a homogeneous linear constant-coefficient differential system on an interval form a closed subspace of the square-integrable signals.

**How the definition helps.** Each test function gives an integral that is a continuous linear function of the signal in the square-integrable norm (our own). So each test defines a closed subspace, and an intersection of closed subspaces is closed (our own). For smooth signals, integration by parts shows that weak and ordinary solutions agree (our own).

**Paper or page:** [A continuous-time fundamental lemma and its application in data-driven optimal control](https://arxiv.org/abs/2407.12179v1). It says: “is closed in L²”

**Sources:**

- [A continuous-time fundamental lemma and its application in data-driven optimal control](https://arxiv.org/abs/2407.12179v1)

### Strictly small loop gain ensures stability

**Remember:** Defining gain as the least finite-horizon output-to-input ratio makes γ<sub>1</sub> γ<sub>2</sub> &lt; 1 force feedback stability.

*Rules out counterexamples.* Rank \#2133. MSC 93D25 (Input-output approaches in control theory), 93B52. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The gain of a system is the least constant c with ‖output‖ ≤ c‖input‖ on every finite time interval, starting from rest. Connected inputs and outputs use compatible signal norms.

**Problem.** Suppose two systems use only present and past inputs, and their feedback equations have a unique causal solution for every external input. If their gains multiply to less than one, the feedback system has finite gain.

**How the definition helps.** Substituting the two gain bounds into each other bounds a loop signal by the external input plus γ₁γ₂ times itself, on each finite interval (our own). With γ₁γ₂ &lt; 1, a positive coefficient 1 − γ₁γ₂ remains, and dividing by it bounds the response (our own). At γ₁γ₂ = 1, positive feedback through a unit delay and an identity accumulates a constant input without bound (our own).

**Wikipedia:** [Small-gain theorem](https://en.wikipedia.org/wiki/Small-gain_theorem). It says: “the closed loop system is input-output stable if ‖S₁‖ · ‖S₂‖ &lt; 1 and both S₁ and S₂ are stable by themselves.”

**Sources:**

- [G. Zames, On the input-output stability of time-varying nonlinear feedback systems, Part one (1966)](https://doi.org/10.1109/TAC.1966.1098316)

### Input-to-state stability survives cascades

**Remember:** Bounding \|x(t)\| ≤ β(\|x<sub>0</sub>\|, t) + γ(‖u‖<sub>∞</sub>) with decaying β makes cascades of stable nonlinear systems stable.

*Rules out counterexamples.* Rank \#2180. MSC 93D25 (Input-output approaches in control theory), 93D20, 93A13. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A system is input-to-state stable if a decaying term in the initial state plus a gain of the input size bounds its state. In symbols, \|x(t)\| ≤ β(\|x₀\|,t) + γ(‖u‖∞) for every initial state x₀, essentially bounded input u and time t ≥ 0. Here β and γ are continuous, γ and each β(·,t) increase strictly from zero, and each β(r,t) decreases to zero as t grows.

**Problem.** A cascade of input-to-state stable systems, where each one drives the next, is input-to-state stable. A cascade of systems that are only globally asymptotically stable with zero input need not be stable.

**How the definition helps.** The upstream state is the downstream input, so the upstream bound feeds into the downstream bound and the two estimates compose (our own). Zero-input stability gives no such bound. In x′ = −x + yx², y′ = −y, each part is stable alone, yet some positive starts blow up in finite time (our own).

**Wikipedia:** [Input-to-state stability](https://en.wikipedia.org/wiki/Input-to-state_stability). It says: “In contrast to cascades of ISS systems, the cascade interconnection of 0-GAS systems is in general not 0-GAS.”

**Sources:**

- [E. D. Sontag, Smooth stabilization implies coprime factorization, IEEE Transactions on Automatic Control 34 (1989) 435–443](https://doi.org/10.1109/9.28018)

### Positive realness in frequency equals quadratic passivity

**Remember:** Positive realness Re G(s) ≥ 0 on Re s &gt; 0 is equivalent via KYP to a quadratic passive storage function xᵀPx.

*True by definition.* Rank \#3690. MSC 93D10 (Popov-type stability of feedback systems), 93C80. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A real rational transfer function G(s) is positive real if it is analytic for Re s &gt; 0 and satisfies Re G(s) ≥ 0 whenever Re s &gt; 0 (for Hurwitz A, equivalently Re G(jω) ≥ 0 for all real ω).

**Problem.** By the Kalman–Yakubovich–Popov (KYP) lemma, a minimal realization (A, B, C, D) is positive real if and only if there exists a symmetric matrix P &gt; 0 making V(x) = ½xᵀPx a passive storage function (satisfying the KYP linear matrix inequality).

**How the definition helps.** Parseval's theorem turns Re G(jω) ≥ 0 into nonnegativity of the input-output energy ∫ uᵀy dt from zero state, and the KYP lemma lifts that frequency inequality directly to a finite-dimensional state-space LMI for P (our own). Passivity and quadratic Lyapunov design thereby bridge time-domain matrices and frequency-domain Nyquist plots exactly (our own).

**Wikipedia:** [Positive-real function](https://en.wikipedia.org/wiki/Positive-real_function), [Kalman–Yakubovich–Popov lemma](https://en.wikipedia.org/wiki/Kalman%E2%80%93Yakubovich%E2%80%93Popov_lemma). It says: “It establishes a relation between a linear matrix inequality involving the state space constructs A, B, C and a condition in the frequency domain.”

**Sources:**

- V. A. Yakubovich, The solution of certain matrix inequalities in automatic control theory, Dokl. Akad. Nauk SSSR 143 (1962) 1304–1307
- R. E. Kalman, Lyapunov functions for the problem of Lur'e in automatic control, Proc. Natl. Acad. Sci. 49 (1963) 201–205

### Negative logarithmic norms prove global trajectory contraction

**Remember:** A uniformly negative Jacobian logarithmic norm forces all trajectory pairs to contract without knowing equilibria.

*True by definition.* Rank \#4118. MSC 93D23 (Exponential stability), 93D05. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The logarithmic norm (matrix measure) μ(A) = lim<sub>h→0⁺</sub> (‖I + hA‖ − 1)/h measures the infinitesimal expansion rate of a linear operator in any norm (in Euclidean norm, the largest eigenvalue of (A + Aᵀ)/2). A nonlinear system ẋ = f(x, t) is contracting if μ(∂f/∂x) ≤ −c &lt; 0 uniformly.

**Problem.** If a nonlinear time-varying system has uniformly negative Jacobian logarithmic norm μ(∂f/∂x) ≤ −c &lt; 0, then the distance between any two trajectories decays exponentially as e<sup>−ct</sup>, guaranteeing incremental exponential stability without finding any equilibrium.

**How the definition helps.** Differentiating the distance between infinitesimal neighboring solutions along a geodesic gives D⁺‖δx‖ ≤ μ(∂f/∂x)‖δx‖ ≤ −c‖δx‖, and integrating along a curve joining two trajectories yields global exponential convergence immediately (our own). Choosing a state-dependent metric that makes the symmetrized Jacobian uniformly negative is the design art (our own).

**Wikipedia:** [Logarithmic norm](https://en.wikipedia.org/wiki/Logarithmic_norm). It says: “In mathematics, the logarithmic norm is a real-valued functional on operators, constructed from either a vector norm or an inner product, or directly from the induced operator norm. It quantifies key notions such as positive/negative definiteness in matrix theory, uniformly coercive or monotone vector fields in nonlinear analysis”

**Sources:**

- W. Lohmiller, J.-J. E. Slotine, On Contraction Analysis for Non-linear Systems, Automatica (1998)

### Class K comparison functions frame asymptotic stability cleanly

**Remember:** Strictly increasing zero-anchored class K and KL functions state uniform asymptotic stability without ε-δ clutter.

*Makes the theorem clean to state or prove.* Rank \#4685. MSC 93D20 (Asymptotic stability in control theory), 93D05. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A continuous function α : \[0, ∞) → \[0, ∞) belongs to class K if α(0) = 0 and α is strictly increasing (and to class K<sub>∞</sub> if α(r) → ∞ as r → ∞). A function β(r, t) belongs to class KL if it is class K in r and decreases to 0 as t → ∞.

**Problem.** An equilibrium is uniformly globally asymptotically stable if and only if there exists a class KL function β such that ‖x(t)‖ ≤ β(‖x(0)‖, t) for all initial states and all t ≥ 0, and Lyapunov bounds α₁(‖x‖) ≤ V(x) ≤ α₂(‖x‖) compose cleanly under cascades.

**How the definition helps.** Because class K<sub>∞</sub> functions are invertible and closed under composition, chaining upper and lower Lyapunov inequalities becomes algebraic cancellation α₁⁻¹(α₂(r)) instead of nested ε-δ quantifier chasing (our own). Constructing smooth converse Lyapunov functions in class K<sub>∞</sub> terms requires Massera's or Kurzweil's lemma (our own).

**Wikipedia:** [Class kappa function](https://en.wikipedia.org/wiki/Class_kappa_function). It says: “In control theory, it is often required to check if a nonautonomous system is stable or not. To cope with this it is necessary to use some special comparison functions. Class 𝒦 functions belong to this family: Definition: a continuous function α:\[0,a)→\[0,∞) is said to belong to class 𝒦 if: it is strictly increasing; it is s.t. α(0)=0.”

**Sources:**

- W. Hahn, Stability of Motion (1967)

### Sum-of-squares polynomials turn Lyapunov search into SDP

**Remember:** Replacing global polynomial nonnegativity by a sum-of-squares certificate turns Lyapunov synthesis into convex SDP.

*Makes the theorem clean to state or prove.* Rank \#5976. MSC 93D30 (Lyapunov and storage functions), 93B51. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A multivariate polynomial p(x) is a sum of squares (SOS) if p(x) = ∑ q<sub>k</sub>(x)², which holds if and only if p(x) = z(x)ᵀ Q z(x) for a positive semidefinite Gram matrix Q and monomial vector z(x). Requiring V(x) − ε‖x‖² and −∇V(x)·f(x) to be SOS relaxes polynomial Lyapunov search.

**Problem.** Checking existence of a fixed-degree SOS Lyapunov function for a polynomial vector field reduces to a convex semidefinite program solvable in polynomial time, whereas global polynomial nonnegativity is NP-hard.

**How the definition helps.** Equating coefficients of z(x)ᵀ Q z(x) = p(x) imposes linear equations on the PSD matrix Q, converting nonlinear stability verification into a single LMI feasibility problem (our own). Tightness of the relaxation depends on degree bounds via Positivstellensatz certificates (our own).

**Wikipedia:** [Sum-of-squares optimization](https://en.wikipedia.org/wiki/Sum-of-squares_optimization). It says: “A sum-of-squares optimization program is an optimization problem with a linear cost function and constraints that certain polynomials constructed from the decision variables should be sums of squares. ... Sum-of-squares optimization techniques have been applied across a variety of areas, including control theory (in particular, for searching for polynomial Lyapunov functions for dynamical systems described by polynomial vector fields)”

**Sources:**

- P. A. Parrilo, Structured Semidefinite Programs and Semialgebraic Geometry Methods in Robustness and Optimization, PhD Thesis, Caltech (2000)

### Maximum extraction gives minimum storage

**Remember:** Available storage is the supremum of extractable energy, making it automatically the smallest storage function.

*True by definition.* Rank \#6744. MSC 93D30 (Lyapunov and storage functions), 93D25. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A storage function assigns nonnegative energy to each time and state, and its increase along any trajectory is at most the net energy supplied. Available storage at a given time and state is the supremum of the net energy extracted, over all continuations. An immediate stop counts as a continuation that extracts zero.

**Problem.** For the passive linear systems with time-dependent coefficients in the paper, available storage is the smallest storage function at every time and state.

**How the definition helps.** A storage function cannot fall below zero, so it must hold at least what any withdrawal extracts, and taking the supremum puts available storage below it (our own). Available storage is itself a storage function: append a nearly optimal withdrawal to any initial trajectory segment (our own).

**Paper or page:** [Dissipative energy functionals of passive linear time-varying systems](https://arxiv.org/abs/2412.16347v1). It says: “and is minimal among all storage functions”

**Sources:**

- [Dissipative energy functionals of passive linear time-varying systems](https://arxiv.org/abs/2412.16347v1)

### Pseudospectra bound the exact complex stability radius

**Remember:** The ε-pseudospectrum collects eigenvalues of ε-close matrices, fixing the stability radius as 1/‖(jωI−A)⁻¹‖.

*True by definition.* Rank \#6791. MSC 93D09 (Robust stability), 93B35. arXiv math.OC, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The ε-pseudospectrum Λ\_ε(A) of a matrix A is the set of eigenvalues of all perturbed matrices A + E with ‖E‖ ≤ ε, equivalently the region where the resolvent norm ‖(sI − A)⁻¹‖ ≥ 1/ε. The complex stability radius r\_ℂ(A) is the smallest ε for which Λ\_ε(A) touches the imaginary axis.

**Problem.** A Hurwitz matrix A remains stable under every complex perturbation E of operator norm strictly less than r\_ℂ(A) = 1 / sup\_ω ‖(jωI − A)⁻¹‖, which equals the reciprocal H<sup>∞</sup> norm of its resolvent.

**How the definition helps.** Rewriting (sI − A − E)x = 0 as E x = (sI − A)x immediately links minimum perturbation norm ‖E‖ to 1/‖(sI − A)⁻¹‖, making the stability radius a one-line inversion of the resolvent peak (our own). Real perturbations are strictly harder and require Qiu's real stability radius formula (our own).

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “The ε-pseudospectrum of a matrix A consists of all eigenvalues of matrices which are ε-close to A: Λϵ(A)={λ∈ℂ∣∃x∈ℂn∖{0},∃E∈ℂn×n:(A+E)x=λx,‖E‖≤ϵ}. ... spϵ(A)={λ∈ℂ∣‖(A−λI)−1‖≥1/ϵ}.”

**Sources:**

- D. Hinrichsen, A. J. Pritchard, Stability Radii of Linear Systems, Systems &amp; Control Letters (1986)

### Negative homogeneous degree turns asymptotic decay finite-time

**Remember:** Scaling a vector field with negative homogeneous degree yields V̇ ≤ −c V<sup>α</sup> (α &lt; 1), hitting zero in finite time.

*True by definition.* Rank \#6838. MSC 93D40 (Finite-time stability), 93D30. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A continuous vector field f on ℝⁿ is homogeneous of degree k with respect to positive dilation weights r = (r₁, …, r<sub>n</sub>) if f<sub>i</sub>(λ<sup>r₁</sup>x₁, …, λ<sup>r<sub>n</sub></sup>x<sub>n</sub>) = λ<sup>r<sub>i</sub> + k</sup> f<sub>i</sub>(x) for all λ &gt; 0. Negative degree k &lt; 0 means trajectories speed up relative to scale as they approach the origin.

**Problem.** Bhat and Bernstein's theorem states that a continuous asymptotically stable homogeneous system of negative degree k &lt; 0 is globally finite-time stable, admitting a homogeneous Lyapunov function satisfying V̇ ≤ −c V<sup>α</sup> with 0 &lt; α &lt; 1 and settling time T(x₀) ≤ V(x₀)<sup>1−α</sup>/(c(1−α)).

**How the definition helps.** By homogeneity, comparing V̇ against V<sup>α</sup> on the compact unit sphere extends by dilation scaling to all of ℝⁿ, and integrating dV/V<sup>α</sup> ≤ −c dt gives an exact finite hitting time because 1 − α &gt; 0 (our own). Constructing continuous homogeneous Lyapunov functions requires Rosier's converse theorem (our own).

**Wikipedia:** [Homogeneous function](https://en.wikipedia.org/wiki/Homogeneous_function). It says: “In mathematics, a homogeneous function is a function of several variables such that the following holds: If each of the function's arguments is multiplied by the same scalar, then the function's value is multiplied by some power of this scalar; the power is called the degree of homogeneity, or simply the degree.”

**Sources:**

- S. P. Bhat, D. S. Bernstein, Geometric Homogeneity with Applications to Finite-Time Stability, Math. Control Signals Systems (2005)

### Uniform continuity forces finite-integral signals to zero

**Remember:** Uniform continuity bans arbitrarily narrow spikes, so any signal with a finite improper integral must tend to zero.

*Rules out counterexamples.* Rank \#7745. MSC 93D05 (Lyapunov and other classical stabilities (Lagrange, Poisson, L<sup>p</sup>, l<sup>p</sup>, etc.) in control theory), 93D20. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f : \[0, ∞) → ℝ is uniformly continuous if one modulus δ(ε) works globally at all times t, not just locally (for instance whenever ḟ is bounded). Barbalat's lemma combines uniform continuity with convergence of the integral ∫₀<sup>∞</sup> f(t) dt.

**Problem.** If f(t) is uniformly continuous on \[0, ∞) and lim<sub>t→∞</sub> ∫₀<sup>t</sup> f(τ) dτ exists and is finite, then f(t) → 0 as t → ∞, enabling asymptotic tracking proofs for non-autonomous and adaptive systems.

**How the definition helps.** A finite integral alone allows ever-narrower unit spikes at integer times, but uniform continuity forces every excursion above ε to last at least δ(ε/2), adding at least εδ/2 to the integral and contradicting Cauchy convergence of the integral (our own). In control proofs the work is checking that V̇ is bounded or has bounded second derivative (our own).

**Wikipedia:** [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “The difference between uniform continuity and (ordinary) continuity is that in uniform continuity there is a globally applicable δ (the size of a function domain interval over which function value differences are less than ε) that depends on only ε, while in (ordinary) continuity there is a locally applicable δ that depends on both ε and x.”

**Sources:**

- H. K. Khalil, Nonlinear Systems, 3rd ed. (2002)

### Primitive stochastic matrices contract multi-agent disagreement

**Remember:** A scrambling stochastic matrix gives every pair a common neighbor, strictly contracting disagreement in one step.

*True by definition.* Rank \#8910. MSC 93D50 (Consensus), 93A16. arXiv cs.MA, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A row-stochastic matrix P has nonnegative entries with each row summing to 1, so P x replaces every agent's state by a convex combination of neighbor states. P is scrambling (Dobrushin ergodicity coefficient τ(P) &lt; 1) if every pair of rows shares a positive entry in at least one common column.

**Problem.** If a time-varying consensus protocol x(k+1) = P(k) x(k) uses stochastic matrices whose finite-window products are uniformly scrambling, then max<sub>i</sub> x<sub>i</sub>(k) − min<sub>i</sub> x<sub>i</sub>(k) contracts geometrically to zero, guaranteeing consensus.

**How the definition helps.** Because any two agents weight a common neighbor by at least δ &gt; 0, the new maximum and minimum lie inside a shrunk subinterval of length at most (1 − δ) times the old span, yielding a one-line contraction proof (our own). Checking uniform joint connectivity over arbitrary switching graphs is the combinatorial condition (our own).

**Wikipedia:** [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix). It says: “A right stochastic matrix is a square matrix of nonnegative real numbers, with each row summing to 1 (so it is also called a row stochastic matrix).”

**Sources:**

- A. Jadbabaie, J. Lin, A. S. Morse, Coordination of Groups of Mobile Autonomous Agents Using Nearest Neighbor Rules, IEEE TAC (2003)

### Diagonal dominance decouples robust MIMO stabilization

**Remember:** Strict diagonal dominance keeps Gershgorin bands off the origin, letting scalar Nyquist tests stabilize MIMO.

*True by definition.* Rank \#9875. MSC 93D21 (Adaptive or robust stabilization), 93C35. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex transfer matrix G(jω) is strictly diagonally dominant on a contour if at every frequency \|g<sub>ii</sub>(jω)\| &gt; ∑<sub>j≠i</sub> \|g<sub>ij</sub>(jω)\| (by rows or columns). Plotting the Gershgorin disks centered at each diagonal entry g<sub>ii</sub>(jω) forms a band around each scalar Nyquist curve.

**Problem.** Rosenbrock's Nyquist array theorem states that if the return-difference matrix I + G(s)K is diagonally dominant on the Nyquist contour, the closed-loop MIMO system is robustly stable whenever each scalar Gershgorin band satisfies the SISO Nyquist encirclement count.

**How the definition helps.** Strict diagonal dominance ensures det(I + G(s)K) cannot vanish as off-diagonal couplings are continuously scaled to zero, so the multivariable winding number equals the sum of the diagonal winding numbers (our own). Designing a pre-compensator that achieves diagonal dominance across crossover frequencies is the synthesis challenge (our own).

**Wikipedia:** [Diagonally dominant matrix](https://en.wikipedia.org/wiki/Diagonally_dominant_matrix). It says: “In mathematics, a square matrix is said to be diagonally dominant if, for every row of the matrix, the magnitude of the diagonal entry in a row is greater than or equal to the sum of the magnitudes of all the other (off-diagonal) entries in that row. More precisely, the matrix A is diagonally dominant if \|aii\|≥∑j≠i\|aij\| ∀ i”

**Sources:**

- H. H. Rosenbrock, Computer-Aided Control System Design (1974)

### Barrier certificates enforce safety without solving flows

**Remember:** A smooth h ≥ 0 on the safe set with h′ ≥ 0 on h = 0 proves forward safety without integrating trajectories.

*True by definition.* Rank \#10544. MSC 93D15 (Stabilization of systems by feedback), 93B27. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A zeroing barrier certificate for a safe set S = {x : h(x) ≥ 0} is a smooth scalar function h(x) whose time derivative satisfies h′(x) ≥ 0 on the boundary h(x) = 0 (or h′(x) ≥ −α(h(x)) on S for an extended class-K function α).

**Problem.** If a dynamical system (or closed-loop controlled system) admits a barrier certificate for S, then S is forward invariant: no trajectory starting in S ever enters the unsafe region {h &lt; 0}.

**How the definition helps.** Whenever a trajectory reaches the boundary h = 0, the inequality h′ ≥ 0 prevents h from crossing into negative values, acting as Nagumo's tangency condition expressed via a single scalar derivative (our own). For control-affine plants, L<sub>f</sub> h + L<sub>g</sub> h · u ≥ −α(h) is linear in u, letting a real-time quadratic program filter any nominal controller for safety (our own).

**Wikipedia:** [Barrier certificate](https://en.wikipedia.org/wiki/Barrier_certificate). It says: “Assuming a function h of zeroing type, the question of safety becomes that of determining whether ḣ is non-negative for any state where h = 0. As the unsafe set corresponds to all negative values of h, its inability to reach a value below 0 implies the system is unable to cross the safe set boundary outwards.”

**Sources:**

- S. Prajna and A. Jadbabaie, Safety verification of hybrid systems using barrier certificates, HSCC (2004) 477–492
- A. D. Ames, X. Xu, J. W. Grizzle and P. Tabuada, Control barrier function based quadratic programs for safety critical systems, IEEE Trans. Autom. Control 62 (2017) 3861–3876

### Sector bounds reduce nonlinear stability to a Nyquist disk

**Remember:** Trapping a nonlinearity φ(y, t) between slopes μ<sub>1</sub> and μ<sub>2</sub> reduces absolute stability to avoiding a Nyquist disk.

*True by definition.* Rank \#12049. MSC 93D10 (Popov-type stability of feedback systems), 93D25, 45M10. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A time-varying memoryless nonlinearity φ(y, t) belongs to the sector \[μ<sub>1</sub>, μ<sub>2</sub>\] if (φ(y, t) − μ<sub>1</sub> y)(μ<sub>2</sub> y − φ(y, t)) ≥ 0 for all y and t, trapping its graph inside a cone between lines of slope μ<sub>1</sub> and μ<sub>2</sub>.

**Problem.** By the circle criterion, a stable linear plant G(s) in negative feedback with any sector-\[μ<sub>1</sub>, μ<sub>2</sub>\] nonlinearity (0 &lt; μ<sub>1</sub> &lt; μ<sub>2</sub>) is globally asymptotically stable if the Nyquist plot of G(jω) lies strictly outside the disk with diameter \[−1/μ<sub>1</sub>, −1/μ<sub>2</sub>\].

**How the definition helps.** The sector inequality is purely quadratic in (y, φ), so a loop transformation shifts the nonlinearity to a passive map and maps the excluded disk to the left half-plane Re(·) &lt; 0 (our own). Stability of an entire infinite class of time-varying nonlinearities then follows from one linear frequency-domain passivity test (our own).

**Wikipedia:** [Circle criterion](https://en.wikipedia.org/wiki/Circle_criterion). It says: “Assume that the element satisfies a sector condition \[μ<sub>1</sub>, μ<sub>2</sub>\], and (to keep things simple) that the open loop system is stable. Then the closed loop system is globally asymptotically stable if the Nyquist locus does not penetrate the circle having as diameter the segment \[−1/μ<sub>1</sub>, −1/μ<sub>2</sub>\].”

**Sources:**

- G. Zames, On the input-output stability of time-varying nonlinear feedback systems, Part II, IEEE Trans. Autom. Control 11 (1966) 465–476

### Strict-feedback triangles build Lyapunov laws step by step

**Remember:** In a lower-triangular cascade, backstepping builds a global nonlinear Lyapunov controller one state at a time.

*True by definition.* Rank \#12231. MSC 93D15 (Stabilization of systems by feedback), 93C10. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A nonlinear system is in strict-feedback (lower-triangular) form when x<sub>i</sub>′ = f<sub>i</sub>(x<sub>1</sub>, …, x<sub>i</sub>) + g<sub>i</sub>(x<sub>1</sub>, …, x<sub>i</sub>) x<sub>i+1</sub> for i &lt; n and x<sub>n</sub>′ = f<sub>n</sub>(x) + g<sub>n</sub>(x)u, with each g<sub>i</sub> nonzero.

**Problem.** Every smooth strict-feedback system admits a globally asymptotically stabilizing smooth state-feedback controller and explicit Lyapunov function constructed recursively in n steps by backstepping.

**How the definition helps.** Treating x<sub>i+1</sub> as a virtual control for the already-stabilized i-state subsystem yields a target α<sub>i</sub>(x<sub>1</sub>, …, x<sub>i</sub>), and defining the error z<sub>i+1</sub> = x<sub>i+1</sub> − α<sub>i</sub> adds ½z<sub>i+1</sub>² to the Lyapunov function (our own). Because f<sub>i</sub> and g<sub>i</sub> depend only on earlier states, cross terms cancel cleanly at each stage until the actual input u closes the final step (our own).

**Wikipedia:** [Backstepping](https://en.wikipedia.org/wiki/Backstepping). It says: “Because of this recursive structure, the designer can start the design process at the known-stable system and "back out" new controllers that progressively stabilize each outer subsystem.”

**Sources:**

- M. Krstić, I. Kanellakopoulos and P. V. Kokotović, Nonlinear and Adaptive Control Design (1995)

### Common Lyapunov functions handle arbitrary switching

**Remember:** One quadratic form decaying along every mode guarantees exponential stability under any switching sequence.

*True by definition.* Rank \#12696. MSC 93D23 (Exponential stability), 93C30. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A switched linear system follows, at each time, one of several linear equations called modes. A common quadratic Lyapunov function is one positive definite quadratic form whose derivative along every mode is negative away from zero.

**Problem.** Consider finitely many continuous-time linear modes with continuous state and finitely many switches on each bounded interval. A common quadratic Lyapunov function guarantees constants C, a &gt; 0 with ‖x(t)‖ ≤ C exp(−at)‖x(0)‖ for every switching sequence.

**How the definition helps.** The one form decreases on every interval and keeps its value across each switch, since the state is continuous (our own). With finitely many modes, the strict quadratic bounds give one common exponential decay rate (our own). The cited theorem supplies such a form when all mode matrices are stable and simultaneously upper triangular in some complex coordinates.

**Paper or page:** [Feedback rectifiable pairs and stabilization of switched linear systems](https://arxiv.org/abs/2308.10591v2). It says: “the origin of the switched system is asymptotically stable for arbitrary switching”

**Sources:** none listed.

### Popov multipliers sharpen stability for autonomous sectors

**Remember:** Adding a time-invariant sector integral ∫ φ(s) ds to energy relaxes the Nyquist disk test to a Popov line.

*True by definition.* Rank \#12823. MSC 93D10 (Popov-type stability of feedback systems), 93D30. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a time-invariant nonlinearity φ satisfying the open sector condition 0 ≤ yφ(y) ≤ k y² (with φ(0) = 0), the Popov condition seeks a real multiplier q ≥ 0 such that Re\[(1 + jωq)G(jω)\] + 1/k &gt; 0 for all real ω.

**Problem.** By the Popov criterion, a Hurwitz linear plant G(s) in negative feedback with any time-invariant sector-\[0, k\] nonlinearity is globally asymptotically stable whenever a Popov multiplier q ≥ 0 satisfies the frequency inequality.

**How the definition helps.** Because φ is time-invariant, its antiderivative q ∫<sub>0</sub><sup>y</sup> φ(σ) dσ is nonnegative and can be added to a quadratic Lyapunov function xᵀPx, contributing q φ(y)y′ to V′ (our own). In frequency space that extra derivative becomes the multiplier 1 + jωq, allowing a tilted straight-line bound on the Popov plot that is far less conservative than the vertical circle-criterion line (our own).

**Wikipedia:** [Popov criterion](https://en.wikipedia.org/wiki/Popov_criterion). It says: “the Popov criterion is a stability criterion discovered by Vasile M. Popov for the absolute stability of a class of nonlinear systems whose nonlinearity must satisfy an open-sector condition.”

**Sources:**

- V. M. Popov, Absolute stability of nonlinear systems of automatic control, Autom. Remote Control 22 (1962) 857–875

### Scattering passivity is preserved under feedback

**Remember:** Bounding energy gain by ‖u‖² − ‖y‖² cancels internal signals when two scattering-passive systems connect.

*True by definition.* Rank \#12840. MSC 93D25 (Input-output approaches in control theory), 93B52. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A discrete-time system is scattering passive if it has a nonnegative stored energy that obeys one bound. At each step, the stored energy increases by at most the squared input norm minus the squared output norm.

**Problem.** Connect two scattering passive systems so that each system’s internal output is the other system’s internal input, and assume the connection defines a system. Then the connected system is scattering passive.

**How the definition helps.** Each internal signal is one system’s output and the other’s input, so it enters the two energy bounds with opposite signs (our own). Adding the two bounds cancels those terms and leaves the required bound for the sum of the stored energies (our own).

**Paper or page:** [A geometric framework for discrete time port-Hamiltonian systems](https://arxiv.org/abs/2307.01351v2). It says: “is scattering passive.”

**Sources:**

- [A geometric framework for discrete time port-Hamiltonian systems](https://arxiv.org/abs/2307.01351v2)

### Finite-step Lyapunov decrease allows temporary rises

**Remember:** Requiring V to contract only over m-step blocks with bounded intermediate norms still proves convergence to zero.

*True by definition.* Rank \#12998. MSC 93D15 (Stabilization of systems by feedback), 93B45. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finite-step Lyapunov function V need not decrease every step, only over blocks of m steps (our own). Fix a, b, c &gt; 0, an integer m ≥ 1 and 0 &lt; q &lt; 1, with a‖x‖² ≤ V(x) ≤ b‖x‖² at every allowed x. Each allowed x admits a feasible m-step block that ends with V at most qV(x) and keeps every intermediate norm at most c‖x‖.

**Problem.** If such a finite-step Lyapunov function exists, every allowed initial state has a trajectory that obeys the constraints and converges to zero.

**How the definition helps.** After k blocks V is at most qᵏ times its initial value, so the lower bound forces the block endpoints to zero (our own). The intermediate bound then forces the states inside each block to zero as well (our own).

**Paper or page:** [Flexible-step Model Predictive Control based on Generalized Lyapunov Functions](https://arxiv.org/abs/2211.02780v2). It says: “there exists a feasible control sequence such that limₖ→∞ xᵏ = 0.”

**Sources:**

- [Flexible-step Model Predictive Control based on Generalized Lyapunov Functions](https://arxiv.org/abs/2211.02780v2)

### The value function turns global control into a local equation

**Remember:** Defining V(t, x) as minimal future cost from (t, x) turns global optimization into the local Bellman or HJB PDE.

*True by definition.* Rank \#1247. MSC 93E20 (Optimal stochastic control), 93B52, 35Q93. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The value function V(t, x) of a deterministic or stochastic optimal control problem is the infimum of the expected total cost over all admissible controls starting from state x at time t.

**Problem.** Any smooth solution of the Hamilton–Jacobi–Bellman (HJB) equation −∂<sub>t</sub> V = inf<sub>u</sub> {L(t, x, u) + A<sup>u</sup> V} (or discrete Bellman equation V<sub>k</sub>(x) = inf<sub>u</sub> {c(x, u) + E\[V<sub>k+1</sub>(x′)\]}) with matching terminal cost equals the optimal value function, and its pointwise minimizer u\*(t, x) is globally optimal.

**How the definition helps.** Embedding one initial condition into the whole family of starting states lets Bellman's principle of optimality split cost into one infinitesimal step plus optimal continuation V (our own). Expanding V along any trajectory makes the HJB inequality show V is a lower bound attained by u\*, turning infinite-horizon trajectory search into pointwise minimization (our own).

**Wikipedia:** [Hamilton–Jacobi–Bellman equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi%E2%80%93Bellman_equation), [Bellman equation](https://en.wikipedia.org/wiki/Bellman_equation). It says: “The Hamilton-Jacobi-Bellman (HJB) equation is a nonlinear partial differential equation that provides necessary and sufficient conditions for optimality of a control with respect to a loss function. Its solution is the value function of the optimal control problem”

**Sources:**

- R. Bellman, Dynamic Programming (1957)

### Itô's chain rule adds quadratic diffusion to controlled drifts

**Remember:** Keeping (dW)² = dt in Itô's differential lets stochastic Lyapunov and HJB derivatives be computed algebraically.

*True by definition.* Rank \#2603. MSC 93E03 (Stochastic systems in control theory (general)), 93E20. arXiv math.PR, math.OC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a controlled Itô diffusion dX<sub>t</sub> = b(X<sub>t</sub>, u<sub>t</sub>) dt + σ(X<sub>t</sub>, u<sub>t</sub>) dW<sub>t</sub> driven by Brownian motion W<sub>t</sub>, Itô's lemma expands dV(t, X<sub>t</sub>) to second order in X because quadratic variation satisfies (dW<sub>t</sub>)² = dt. The drift of dV equals ∂<sub>t</sub> V + ∇V·b + ½ tr(σᵀ ∇²V σ).

**Problem.** Itô's formula computes the exact differential of any smooth test or value function along controlled stochastic trajectories, turning stochastic stability and HJB verification into second-order elliptic/parabolic PDE inequalities.

**How the definition helps.** Because the Brownian increment contributes a deterministic ½ tr(σᵀ ∇²V σ) dt drift while the σ dW term has zero expectation, taking expectations immediately drops the noise and exposes the infinitesimal generator (our own). Verifying integrability so the stochastic integral is a true martingale (not just a local martingale) is the subtle technical step (our own).

**Wikipedia:** [Itô's lemma](https://en.wikipedia.org/wiki/It%C3%B4%27s_lemma). It says: “In mathematics, Itô's lemma or Itô's formula is a result used in Itô calculus to find the differential of a time-dependent function of a stochastic process. It serves as the stochastic calculus counterpart of the chain rule. It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment.”

**Sources:**

- W. H. Fleming, H. M. Soner, Controlled Markov Processes and Viscosity Solutions (2006)

### LQG separation decouples noisy estimation and optimal control

**Remember:** In linear-Gaussian control, error ignores past controls, so Kalman filtering plus LQR is globally optimal.

*True by definition.* Rank \#3097. MSC 93E20 (Optimal stochastic control), 93E11. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The linear–quadratic–Gaussian (LQG) problem minimizes expected quadratic cost E\[∫ (xᵀQx + uᵀRu) dt\] for a linear system driven by additive Gaussian process noise with partial Gaussian-noisy linear observations.

**Problem.** The unique globally optimal output-feedback controller feeds the Kalman filter state estimate x̂ into the deterministic LQR gain u = −K x̂, separating estimation and control design completely (certainty equivalence).

**How the definition helps.** Because the plant is linear and noise is additive, the estimation error e = x − x̂ depends only on initial and noise realizations, never on past controls (no dual probing effect) (our own). Completing the square in expected cost therefore splits into an uncontrollable error-covariance trace plus a quadratic term in u + K x̂, uniquely minimized by u = −K x̂ (our own).

**Wikipedia:** [Linear–quadratic–Gaussian control](https://en.wikipedia.org/wiki/Linear%E2%80%93quadratic%E2%80%93Gaussian_control). It says: “This control law which is known as the LQG controller, is unique and it is simply a combination of a Kalman filter (a linear–quadratic state estimator (LQE)) together with a linear–quadratic regulator (LQR).”

**Sources:**

- K. J. Åström, Introduction to Stochastic Control Theory (1970)

### Causal spectral factorization solves stationary MSE filtering

**Remember:** Causal spectral factorization splits the observation spectrum to solve stationary MSE filtering in closed form.

*Makes the theorem clean to state or prove.* Rank \#4729. MSC 93E11 (Filtering in stochastic control theory), 93B28. arXiv eess.SP, math.OC. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For stationary signal and noisy observation processes with power spectra S<sub>xy</sub>(ω) and S<sub>yy</sub>(ω), spectral factorization writes S<sub>yy</sub>(s) = S<sup>+</sup>(s) S<sup>−</sup>(s) where S<sup>+</sup> and its inverse are analytic in the right half-plane (causal and minimum-phase). The causal Wiener filter projects \[S<sub>xy</sub>/S<sup>−</sup>\] onto its causal part before dividing by S<sup>+</sup>.

**Problem.** The causal Wiener filter minimizes mean-square estimation error over all causal LTI filters, solving the Wiener–Hopf integral equation in closed frequency-domain form.

**How the definition helps.** Dividing by the causal minimum-phase factor S<sup>+</sup> whitens the observations reversibly without losing causal information, reducing optimal causal projection to simply zeroing the anti-causal part of the cross-spectrum (our own). Computing spectral factors for multivariable spectra requires algebraic Riccati equations or matrix factorization (our own).

**Wikipedia:** [Wiener filter](https://en.wikipedia.org/wiki/Wiener_filter). It says: “In signal processing, the Wiener filter (named after Norbert Wiener) is a filter used to produce an estimate of a desired or target random process by linear time-invariant (LTI) filtering of an observed noisy process, assuming known stationary signal and noise spectra, and additive noise. The Wiener filter minimizes the mean square error between the estimated random process and the desired process.”

**Sources:**

- N. Wiener, Extrapolation, Interpolation, and Smoothing of Stationary Time Series (1949)

### Alternating smoothing and M-steps identify latent state spaces

**Remember:** Maximizing the expected complete-data log-likelihood via Kalman smoothing increases observed likelihood every step.

*True by definition.* Rank \#6037. MSC 93E12 (Identification in stochastic control theory), 93E14. arXiv math.ST, eess.SY. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a state-space model with hidden states X and observed outputs Y, the EM auxiliary function Q(θ \| θ<sup>(k)</sup>) = E\[log p(X, Y \| θ) \| Y, θ<sup>(k)</sup>\] averages the complete-data log-likelihood over the smoothed posterior of X. Each iteration computes Q via a Kalman smoother (E-step) and maximizes Q over θ (M-step).

**Problem.** Every EM iteration monotonically increases the observed-data log-likelihood log p(Y \| θ), and for linear-Gaussian state spaces the M-step updates (A, B, C, Q, R) in closed linear form.

**How the definition helps.** By Jensen's inequality (Gibbs' inequality), log p(Y \| θ) − log p(Y \| θ<sup>(k)</sup>) ≥ Q(θ \| θ<sup>(k)</sup>) − Q(θ<sup>(k)</sup> \| θ<sup>(k)</sup>), so maximizing the quadratic surrogate Q guarantees non-decreasing observed likelihood automatically (our own). Avoiding local maxima and establishing convergence speed near stationary points require extra regularity (our own).

**Wikipedia:** [Expectation–maximization algorithm](https://en.wikipedia.org/wiki/Expectation%E2%80%93maximization_algorithm). It says: “The EM iteration alternates between performing an expectation (E) step, which creates a function for the expectation of the log-likelihood evaluated using the current estimate for the parameters, and a maximization (M) step, which computes parameters maximizing the expected log-likelihood found on the E step.”

**Sources:**

- R. H. Shumway, D. S. Stoffer, An Approach to Time Series Smoothing and Forecasting Using the EM Algorithm, J. Time Series Anal. (1982)

### Instrumental variables remove noise-regressor identification bias

**Remember:** Correlating residuals with noise-free instruments correlated with regressors eliminates identification bias.

*Rules out counterexamples.* Rank \#7793. MSC 93E12 (Identification in stochastic control theory), 93B30. arXiv eess.SY, math.ST. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In a linear regression y<sub>t</sub> = φ<sub>t</sub>ᵀ θ + v<sub>t</sub> where colored noise v<sub>t</sub> correlates with lagged outputs inside φ<sub>t</sub>, an instrumental variable vector ζ<sub>t</sub> is chosen to satisfy E\[ζ<sub>t</sub> v<sub>t</sub>\] = 0 while E\[ζ<sub>t</sub> φ<sub>t</sub>ᵀ\] is nonsingular. The IV estimator solves ∑ ζ<sub>t</sub> (y<sub>t</sub> − φ<sub>t</sub>ᵀ θ̂) = 0.

**Problem.** Whereas ordinary least squares is asymptotically biased under colored output noise, the instrumental variable estimator θ̂ = (∑ ζ<sub>t</sub> φ<sub>t</sub>ᵀ)⁻¹ (∑ ζ<sub>t</sub> y<sub>t</sub>) is strongly consistent for the true plant parameters θ.

**How the definition helps.** Substituting y<sub>t</sub> = φ<sub>t</sub>ᵀ θ + v<sub>t</sub> gives θ̂ − θ = (N⁻¹ ∑ ζ<sub>t</sub> φ<sub>t</sub>ᵀ)⁻¹ (N⁻¹ ∑ ζ<sub>t</sub> v<sub>t</sub>), and the orthogonality E\[ζ<sub>t</sub> v<sub>t</sub>\] = 0 drives the bias term directly to zero by the law of large numbers (our own). Selecting instruments that also minimize asymptotic variance requires filtered-model estimates (our own).

**Wikipedia:** [Instrumental variables](https://en.wikipedia.org/wiki/Instrumental_variables). It says: “When used, a valid instrument changes the explanatory variable (the variable correlated with the endogenous variable) but has no independent effect on the dependent variable and is not correlated with the error term, thus allowing a researcher or analyst to uncover the true causal effect of the explanatory variable on the dependent variable.”

**Sources:**

- T. Söderström, P. Stoica, Instrumental Variable Methods for System Identification (1983)

### Nonpositive generators turn energy into supermartingales

**Remember:** Requiring Markov generator LV ≤ 0 makes V(X<sub>t</sub>) a nonnegative supermartingale, proving stochastic stability.

*True by definition.* Rank \#8952. MSC 93E15 (Stochastic stability in control theory), 93D30. arXiv math.OC, math.PR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a continuous-time Markov diffusion X<sub>t</sub> with infinitesimal generator L (encoding drift and Itô second-order diffusion terms), a stochastic Lyapunov function is a positive-definite smooth V with LV(x) ≤ 0.

**Problem.** If a stochastic Lyapunov function satisfies LV ≤ 0 near 0, then V(X<sub>t</sub>) is a nonnegative supermartingale and the equilibrium is stable in probability; strict decay LV ≤ −c(V) yields almost-sure asymptotic convergence.

**How the definition helps.** By Dynkin's formula, E\[V(X\_τ)\] − V(x<sub>0</sub>) = E\[∫<sub>0</sub><sup>τ</sup> LV(X<sub>s</sub>) ds\] ≤ 0 for any stopping time τ, so exit probabilities from small neighborhoods are bounded directly by Doob's maximal supermartingale inequality (our own). Stochastic stability is thus certified by a deterministic second-order differential inequality without simulating sample paths (our own).

**Wikipedia:** [Infinitesimal generator (stochastic processes)](https://en.wikipedia.org/wiki/Infinitesimal_generator_%28stochastic_processes%29), [Martingale (probability theory)](https://en.wikipedia.org/wiki/Martingale_%28probability_theory%29). It says: “the infinitesimal generator of a Feller process (i.e. a continuous-time Markov process satisfying certain regularity conditions) is a linear operator that encodes a great deal of information about the process.”

**Sources:**

- H. J. Kushner, Stochastic Stability and Control (1967)

### Sigma-point ensembles propagate moments without Jacobians

**Remember:** Propagating 2n + 1 moment-matched sigma points transforms nonlinear mean and covariance without Jacobians.

*Makes the theorem clean to state or prove.* Rank \#9914. MSC 93E11 (Filtering in stochastic control theory), 93E10. arXiv eess.SY, cs.RO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The unscented transform represents a random vector of mean μ and covariance P ∈ ℝ<sup>n×n</sup> by a deterministic set of 2n + 1 weighted sigma points placed symmetrically along the columns of √P, transforms each point directly through the nonlinear map g, and recombines their sample mean and covariance.

**Problem.** For any smooth nonlinear map g, the unscented transform matches the true transformed mean and covariance through at least second order (third order for Gaussian inputs), outperforming first-order linearization without computing derivatives.

**How the definition helps.** Because the symmetric sigma points match all first, second, and third central moments of the prior distribution exactly, Taylor-expanding g at each point cancels odd terms and reproduces the exact second-order moment terms automatically (our own). Ensuring positive semidefiniteness of the reconstructed covariance requires careful weight tuning (our own).

**Wikipedia:** [Unscented transform](https://en.wikipedia.org/wiki/Unscented_transform). It says: “The unscented transform (UT) is a mathematical function used to estimate the result of applying a given nonlinear transformation to a probability distribution that is characterized only in terms of a finite set of statistics. The most common use of the unscented transform is in the nonlinear projection of mean and covariance estimates in the context of nonlinear extensions of the Kalman filter.”

**Sources:**

- S. J. Julier, J. K. Uhlmann, Unscented Filtering and Nonlinear Estimation, Proc. IEEE (2004)

### Innovations isolate measurement corrections

**Remember:** Subtracting the predicted observation drift leaves the innovation, isolating fresh measurement information.

*Makes the theorem clean to state or prove.* Rank \#10597. MSC 93E11 (Filtering in stochastic control theory). arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The innovation is the part of the observations that the current estimate did not predict: V(t) = Y(t) − ∫₀ᵗ(H(s)X̂(s) + h(s)) ds. Here Y starts at zero, its drift is H(t)X(t) + h(t), and X̂(t) is the conditional mean of X(t) given the observations through t.

**Problem.** Consider a continuous linear system with known initial state, deterministic coefficients, and additive Brownian noise with nonsingular observation noise covariance. The state estimate given the observations evolves by the predicted dynamics plus a gain times the innovation increment.

**How the definition helps.** Subtracting the predicted drift leaves only new information, so every measurement correction enters through the innovation increment (our own). The filtering theorem then determines the gain and proves that the update gives the conditional mean (our own).

**Paper or page:** [Stochastic Linear-Quadratic Optimal Control with Partial Observation](https://arxiv.org/abs/2202.13632v1). It says: “V(t) ≜ Y(t) − ∫₀ᵗ \[H(s)X̂(s) + h(s)\] ds”

**Sources:**

- [Stochastic Linear-Quadratic Optimal Control with Partial Observation](https://arxiv.org/abs/2202.13632v1)

### Robbins–Monro step sizes average noise while reaching roots

**Remember:** Step sizes with ∑ a<sub>n</sub> = ∞ and ∑ a<sub>n</sub>² &lt; ∞ cancel zero-mean noise while still traveling arbitrarily far to roots.

*Rules out counterexamples.* Rank \#11688. MSC 93E35 (Stochastic learning and adaptive control), 93C40. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** In stochastic approximation θ<sub>n+1</sub> = θ<sub>n</sub> − a<sub>n</sub> H(θ<sub>n</sub>, ξ<sub>n+1</sub>) estimating a root of M(θ) = E\[H(θ, ξ)\] = 0, the Robbins–Monro step-size condition requires positive gains a<sub>n</sub> &gt; 0 with ∑ a<sub>n</sub> = ∞ and ∑ a<sub>n</sub>² &lt; ∞.

**Problem.** Under monotonicity and bounded noise variance, any step-size sequence satisfying ∑ a<sub>n</sub> = ∞ and ∑ a<sub>n</sub>² &lt; ∞ drives the noisy iterates θ<sub>n</sub> to the true root θ\* almost surely.

**How the definition helps.** The square-summable condition ∑ a<sub>n</sub>² &lt; ∞ bounds the total variance of the martingale noise sum ∑ a<sub>n</sub> ε<sub>n</sub> so noise dies out almost surely, whereas ∑ a<sub>n</sub> = ∞ guarantees the iterates never stall short of θ\* from a distant start (our own). Together they make noisy stochastic recursion track the underlying deterministic ODE cleanly (our own).

**Wikipedia:** [Stochastic approximation](https://en.wikipedia.org/wiki/Stochastic_approximation). It says: “Robbins and Monro proved, Theorem 2 that θ<sub>n</sub> converges in L<sup>2</sup> (and hence also in probability) to θ\*, and Blum later proved the convergence is actually with probability one”

**Sources:**

- H. Robbins and S. Monro, A stochastic approximation method, Ann. Math. Stat. 22 (1951) 400–407
- V. S. Borkar, Stochastic Approximation: A Dynamical Systems Viewpoint (2008)

### Occupation measures satisfy linear flow balance

**Remember:** Counting a policy's expected state-action visits before stopping turns Markov dynamics into linear flow balance.

*True by definition.* Rank \#13012. MSC 93E20 (Optimal stochastic control). arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In a Markov decision process, where the next state is random given the current state and action, run a rule until it reaches a target. Its occupation measure counts the expected visits to each set of state and action pairs before stopping.

**Problem.** Suppose every rule has finite expected stopping time from the initial distribution. Then the occupation measure of any set of nonterminal states, with all actions, equals the starting probability of the set plus the expected later arrivals.

**How the definition helps.** Each visit is either the first one or an arrival from the previous visit, so the count splits into the starting probability plus later arrivals (our own). Later arrivals are the occupation measure weighted by the transition probabilities into the set (our own).

**Paper or page:** [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2). It says: “satisfies the characteristic equations.”

**Sources:**

- [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2)

### Forward-backward passes solve optimal smoothing linearly

**Remember:** By Markov conditional independence, the RTS backward pass computes exact fixed-interval smoothing in O(N) time.

*True by definition.* Rank \#13334. MSC 93E14 (Data smoothing in stochastic control theory), 93E11. arXiv eess.SY, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Rauch–Tung–Striebel (RTS) fixed-interval smoother computes the conditional mean x̂<sub>k\|N</sub> and covariance P<sub>k\|N</sub> given all observations y<sub>1:N</sub> by a forward Kalman filter followed by a backward linear correction pass from k = N − 1 down to 1.

**Problem.** For a linear-Gaussian state-space model over N steps, the two-pass RTS recursion computes the exact joint minimum-variance smoothed trajectory in O(N) operations without inverting an Nn × Nn block matrix.

**How the definition helps.** By the Markov property, given x<sub>k+1</sub>, the state x<sub>k</sub> is conditionally independent of all future observations y<sub>k+1:N</sub> (our own). Therefore future data enters x̂<sub>k\|N</sub> solely through the shift x̂<sub>k+1\|N</sub> − x̂<sub>k+1\|k</sub> multiplied by the smoother gain C<sub>k</sub> = P<sub>k\|k</sub> A<sub>k</sub>ᵀ P<sub>k+1\|k</sub>⁻¹, collapsing global quadratic smoothing into a linear backward sweep (our own).

**Wikipedia:** [Kalman filter](https://en.wikipedia.org/wiki/Kalman_filter). It says: “The Rauch–Tung–Striebel (RTS) smoother is an efficient two-pass algorithm for fixed interval smoothing.”

**Sources:**

- H. E. Rauch, F. Tung and C. T. Striebel, Maximum likelihood estimates of linear dynamic systems, AIAA J. 3 (1965) 1445–1450

### Persistently exciting inputs span all trajectories

**Remember:** When length-(L + n) input windows span all sequences, recorded data windows generate every L-step linear motion.

*Makes the theorem clean to state or prove.* Rank \#12357. MSC 93B30 (System identification), 93C55. arXiv eess.SY, math.OC. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An input record is persistently exciting of order q if its overlapping windows of q consecutive inputs span all input sequences of length q.

**Problem.** Take a discrete-time linear time-invariant system with n states that can be steered between any two states, recorded without noise. If its input is persistently exciting of order L + n, the paired state and input windows span exactly the trajectories of length L.

**How the definition helps.** By linearity, combinations of recorded windows are trajectories, so the windows span only trajectories (our own). Willems’ fundamental lemma uses the n extra steps of excitation and controllability to show that they span all of them (our own).

**Paper or page:** [Fast and memory-efficient optimization for large-scale data-driven predictive control](https://arxiv.org/abs/2402.13090v1). It says: “is persistently exciting of order L + n.”

**Sources:**

- [J. C. Willems, P. Rapisarda, I. Markovsky and B. L. M. De Moor, A note on persistency of excitation (2005)](https://doi.org/10.1016/j.sysconle.2004.09.003)

### Invariant error tubes protect constraints under noise

**Remember:** Confining tracking error in a disturbance-invariant tube reduces robust MPC to planning a tightened nominal path.

*True by definition.* Rank \#13374. MSC 93B45 (Model predictive control), 93D09. arXiv math.OC, eess.SY. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A tube around a planned trajectory adds a fixed error set to each planned state. The error set is invariant if the tracking policy keeps the next error in the set whenever the current error is in it, for every allowed disturbance.

**Problem.** If the initial error belongs to the invariant set, every actual state lies in its corresponding tube section. If every section lies inside the allowed state region, every actual state meets the constraints.

**How the definition helps.** Invariance is exactly the induction step from one tube section to the next (our own). Checking only the planned states would miss errors caused by disturbances (our own).

**Paper or page:** [State-Dependent Dynamic Tube MPC: A Novel Tube MPC Method with a Fuzzy Model of Disturbances](https://arxiv.org/abs/2310.19997v1). It says: “we need to constrain both the nominal state and the potential errors”

**Sources:**

- [State-Dependent Dynamic Tube MPC: A Novel Tube MPC Method with a Fuzzy Model of Disturbances](https://arxiv.org/abs/2310.19997v1)

### Strong chain control sets survive topological conjugacy

**Remember:** Continuous jump tolerances ε(z) let homeomorphisms absorb distortion and preserve strong chain control sets.

*Makes the theorem clean to state or prove.* Rank \#13379. MSC 93B24 (Topological methods), 93C10. arXiv math.OC, math.DS. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A strong chain control set is a maximal set E such that every point of E lies on a full controlled trajectory inside E. E must also have chains that join any two of its points, for every T &gt; 0 and every positive continuous function ε. A chain consists of trajectory pieces lasting at least T each, and a piece ending at z jumps less than ε(z) to the next piece.

**Problem.** Suppose a homeomorphism H carries controlled trajectories of one system onto those of another while preserving time. Then E is a strong chain control set exactly when H(E) is one.

**How the definition helps.** A homeomorphism distorts distances by different amounts in different places, and a tolerance that varies continuously can absorb that (our own). For each target tolerance ε, the continuous minorant lemma gives a source tolerance δ, so a jump shorter than δ(x) maps to one shorter than ε(H(x)) (our own). Applying this in both directions preserves chains, full trajectories and maximality (our own).

**Paper or page:** [Strong chain control sets and affine control systems](https://arxiv.org/abs/2407.18765v1), [Strong chain control sets and affine control systems](https://arxiv.org/abs/2407.18765v1). It says: “Then E⋆ is a strong chain control set in M if and only if H(E⋆) is a strong chain control set in N.”

**Sources:**

- [Fritz Colonius, Alexandre J. Santana, Strong chain control sets and affine control systems, J. Diff. Equations 424 (2025), pp. 760-791 \[arXiv:2407.18765v1\]](https://arxiv.org/abs/2407.18765v1)

### Chain-reachable sets are always closed

**Remember:** Allowing tiny jumps after duration T defines chain-reachable sets that absorb limits and are always closed.

*True by definition.* Rank \#13525. MSC 93B03 (Attainable sets, reachability), 93B24. arXiv math.OC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In a metric state space, y is chain reachable from x if every ε,T &gt; 0 admit a finite chain from x to y. Each link follows an admissible trajectory for at least T, then jumps a distance less than ε.

**Problem.** The set of chain-reachable states from any fixed state is closed.

**How the definition helps.** A nearby chain endpoint can use its last jump to reach the limit point (our own). Choose an endpoint within ε/2 and reach it with jumps smaller than ε/2 and durations at least T (our own). The triangle inequality keeps the modified last jump below ε (our own).

**Paper or page:** [Chain controllability of linear control systems](https://arxiv.org/abs/2312.14595v1). It says: “The chain controllable sets Cᶜ(x) and the chain reachable sets Rᶜ(x) are closed.”

**Sources:**

- [Chain controllability of linear control systems](https://arxiv.org/abs/2312.14595v1)

### Reset-glued quotients turn hybrid jumps into crossings

**Remember:** Gluing reset surfaces to their images turns jumps into crossings so hybrid Filippov solutions compare uniformly.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13324. MSC 93C30 (Control/observation systems governed by functional relations other than differential equations (such as hybrid and switching systems)), 34A36. arXiv math.DS, math.OC. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Glue each point of a switching surface to its reset image, so that a reset becomes an ordinary crossing in one space. A hybrid Filippov solution is an absolutely continuous curve there whose velocity almost everywhere lies in the Filippov set of the glued field. That set intersects, over all radii and all deletions of measure-zero sets, the closed convex hulls of nearby velocities.

**Problem.** Under the paper's crossing assumptions, the hybrid Filippov solution is unique. Smooth approximations of the hybrid system converge to it uniformly in time, with error at most a constant times the smoothing width.

**How the definition helps.** Once resets are crossings, hybrid executions and their smooth approximations are curves in one space, so they can be compared uniformly, including at switch times. The proof still needs uniqueness and an error bound for the smoothing.

**Paper or page:** [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5), [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5), [A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems](https://arxiv.org/abs/1803.08092v5). It says: “The resulting hybrid Filippov solutions greatly simplify the mathematical description of hybrid executions, providing a unifying solution concept with which to work.”

**Sources:**

- [Tyler Westenbroek, Humberto Gonzalez, S. Shankar Sastry, A New Solution Concept and Family of Relaxations for Hybrid Dynamical Systems, arXiv:1803.08092 (2018)](https://arxiv.org/abs/1803.08092v5)

### Joint spectral radius detects switching instability

**Remember:** The worst asymptotic per-step norm growth of matrix products is below 1 iff a switched linear system decays.

*Rules out counterexamples.* Rank \#12379. MSC 93D23 (Exponential stability), 93C30. arXiv eess.SY, math.OC. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The joint spectral radius of a finite nonempty set of square matrices of one size is the worst long-run growth per step of their products (our own). Exactly, it is the limit of the kth roots of the largest operator norm among products of k factors.

**Problem.** Uniform exponential decay means every k-step product has norm at most Cqᵏ, with common constants C &gt; 0 and 0 &lt; q &lt; 1. This holds exactly when the joint spectral radius is below one.

**How the definition helps.** If the limit is below one, pick q between it and one; long products then have norm at most qᵏ, and a larger C covers the finitely many short ones (our own). Conversely, kth roots of Cqᵏ tend to q, so the limit is at most q &lt; 1 (our own). Two matrices with a single entry 2 in opposite off-diagonal places each square to zero, yet their product has eigenvalue 4 (our own).

**Paper or page:** [Stability Analysis of Switched Linear Systems with Neural Lyapunov Functions](https://arxiv.org/abs/2312.08190v1), [Stability Analysis of Switched Linear Systems with Neural Lyapunov Functions](https://arxiv.org/abs/2312.08190v1). It says: “The corresponding switched linear system is stable if and only if ρ(Σ) &lt; 1.”

**Sources:** none listed.

### Shifted energy yields passivity around any equilibrium

**Remember:** Measuring squared distance from a steady state pairs monotone damping with input-output deviations cleanly.

*True by definition.* Rank \#13099. MSC 93D30 (Lyapunov and storage functions), 93D25. arXiv math.OC, eess.SY. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Shifted energy is half the squared distance of the state from a fixed steady state. A damping operator is monotone if the inner product of any state difference with the matching damping difference is nonnegative. It is maximally monotone if its graph has no proper monotone extension.

**Problem.** Take the paper’s system with maximally monotone damping, an absolutely continuous input with integrable derivative, and a steady state with its input and output. At almost every time, the shifted energy grows no faster than the inner product of the input and output deviations.

**How the definition helps.** Measured from the same steady state, the damping term becomes a difference with a known sign (our own). Subtracting the steady equation and pairing with the state difference leaves only the input and output deviations as the supply (our own). The work lies in proving solutions regular enough for this calculation (our own).

**Paper or page:** [Port-Hamiltonian structures in infinite-dimensional optimal control: Primal-Dual gradient method and control-by-interconnection](https://arxiv.org/abs/2406.01087v2). It says: “the shifted power balance and shifted passivity equality”

**Sources:**

- [Port-Hamiltonian structures in infinite-dimensional optimal control: Primal-Dual gradient method and control-by-interconnection](https://arxiv.org/abs/2406.01087v2)

### Nested inner safe sets enforce braking limits

**Remember:** Iterating b<sub>i+1</sub> = α<sub>i</sub>(b<sub>i</sub>) + inf<sub>u</sub> ḃ<sub>i</sub> builds an inner safe set where bounded braking keeps trajectories safe.

*Rules out counterexamples.* Rank \#13246. MSC 93D15 (Stabilization of systems by feedback), 93C10. arXiv eess.SY, math.OC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The inner safe set is built from a smooth safety test b₀ and increasing functions αᵢ that vanish at zero. Define bᵢ₊₁(x) as αᵢ(bᵢ(x)) plus the least rate of change of bᵢ at x over all allowed inputs. The inner safe set is the set of states where b₀, …, b<sub>N</sub> are all nonnegative, for a fixed depth N.

**Problem.** Suppose a Lipschitz feedback uses allowed inputs and keeps the derivative of b<sub>N</sub> at least −α<sub>N</sub>(b<sub>N</sub>) on the inner safe set. Under the paper’s barrier hypotheses, every trajectory that starts in the inner safe set stays there while it exists.

**How the definition helps.** If bᵢ₊₁ ≥ 0, every allowed input gives bᵢ′ ≥ −αᵢ(bᵢ), which keeps bᵢ nonnegative, and the feedback’s bound on the final test closes the chain (our own). A car at its position limit moving outward passes the position test but cannot stop instantly with bounded braking (our own).

**Paper or page:** [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1). It says: “is an ICCBF, then any Lipschitz continuous controller”

**Sources:**

- [Safe Control Synthesis via Input Constrained Control Barrier Functions](https://arxiv.org/abs/2104.01704v1)

### Seminorm decay ignores unstable kernel modes

**Remember:** Measuring contraction with a seminorm quotients out its kernel, certifying decay even when ignored modes grow.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13387. MSC 93D23 (Exponential stability), 93D30. arXiv cs.LG, math.OC. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A seminorm p on a finite-dimensional complex space is like a norm but may vanish on nonzero vectors, and those vectors form its kernel. The map A is stable in p if p(Aᵏx) ≤ cρᵏp(x) for every x and every integer k ≥ 0, with fixed c &gt; 0 and ρ ∈ (0,1).

**Problem.** Stability in p holds exactly when A preserves the kernel and the kernel contains every generalized eigenvector whose eigenvalue has modulus at least one (our own). The paper characterizes this stability through a Lyapunov equation with positive semidefinite matrices.

**How the definition helps.** Directions in the kernel do not count, so modes there may grow while the measured part decays. For A = diag(2, ½) and p(x) = \|x₂\|, the first coordinate grows, but p(Aᵏx) = 2⁻ᵏp(x) (our own). On the quotient by the kernel p is a norm, which gives the eigenvalue condition (our own).

**Paper or page:** [A Non-Asymptotic Theory of Seminorm Lyapunov Stability: From Deterministic to Stochastic Iterative Algorithms](https://arxiv.org/abs/2502.14208v1). It says: “In this special case, our results provide a complete characterization of system stability with respect to a seminorm, linking it to the solution of a Lyapunov equation in terms of positive semi-definite matrices.”

**Sources:**

- [Zaiwei Chen, Sheng Zhang, Zhe Zhang, Shaan Ul Haque, Siva Theja Maguluri, A Non-Asymptotic Theory of Seminorm Lyapunov Stability: From Deterministic to Stochastic Iterative Algorithms, arXiv:2502.14208v1 (2025)](https://arxiv.org/abs/2502.14208v1)

### Eigenvalue cycles fix critical packet-erasure thresholds

**Remember:** Eigenvalues whose ratios are roots of unity determine when periodic packet drops blind intermittent Kalman filters.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13258. MSC 93E11 (Filtering in stochastic control theory), 93E15, 93B60. arXiv math.OC, cs.SY. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An eigenvalue cycle is a group of nonzero eigenvalues whose ratios are roots of unity, so their powers coincide again and again. Its period is the least n ≥ 1 for which all its eigenvalues have the same nth power (our own).

**Problem.** Take the paper’s intermittent Kalman model, controllable and observable, where each observation is erased independently with probability pₑ. If no two distinct eigenvalues form a cycle, the mean-square error stays bounded exactly when pₑ &lt; 1/\|λ\|² for an eigenvalue λ of largest modulus.

**How the definition helps.** At the times where a cycle’s powers coincide, a sensor may not tell its modes apart, so losing the other times hides them (our own). For example, modes with eigenvalues a and −a appear as aⁿ(x₁ + x₂) at every even time n (our own). Losing all odd samples then destroys observability (our own). With cycles, the threshold also depends on their periods, and proving the sharp value is the hard part of the paper.

**Paper or page:** [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1), [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1), [Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling](https://arxiv.org/abs/1308.6107v1). It says: “We introduce a new concept of eigenvalue cycles which captures periodicity of systems, and characterize the critical erasure probability based on this.”

**Sources:**

- [Se Yong Park, Anant Sahai, Intermittent Kalman Filtering: Eigenvalue Cycles and Nonuniform Sampling, arXiv:1308.6107v1 (2013)](https://arxiv.org/abs/1308.6107v1)

### Reachable support excludes phantom MDP occupation measures

**Remember:** Forcing occupation measures to vanish on unreachable states eliminates phantom self-loops from linear flow balance.

*Rules out counterexamples. Confidence: medium.* Rank \#13419. MSC 93E20 (Optimal stochastic control). arXiv math.OC, cs.SY. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Take a decision process with finitely many states and actions that starts from a fixed initial distribution and stops on reaching a target. A nonterminal state is reachable if some rule visits it with positive probability before stopping. A measure on nonterminal state and action pairs has reachable support if it vanishes at every unreachable state.

**Problem.** Flow balance means that the mass at each nonterminal state equals its starting probability plus the mass that arrives from all pairs in one step. If every rule stops in finite expected time, a finite measure counts some rule’s expected visits exactly when it has flow balance and reachable support (our own).

**How the definition helps.** Flow balance alone allows a phantom: steady flow around a self-loop at an unreachable state (our own). The decomposition theorem splits balanced flow into actual visits and a preserved flow, and positive preserved flow gives a closed nonterminal class under its rule (our own). That class is reachable, so entering it and following its rule would contradict finite expected stopping time (our own).

**Paper or page:** [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2). It says: “i.e., there are no phantom measures.”

**Sources:**

- [Absorbing Markov Decision Processes](https://arxiv.org/abs/2309.07059v2)
