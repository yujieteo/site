### Epigraphs turn convex lower semicontinuous functions into closed convex sets

**Remember:** Lifting f to its epigraph {(x, r) : r ≥ f(x)} turns convexity and lower semicontinuity into closed convex geometry.

*True by definition.* Rank \#907. MSC 49J52 (Nonsmooth analysis), 52A41. arXiv math.OC, math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The epigraph of an extended real-valued function f : X → \[−∞, ∞\] is the set epi f = {(x, r) ∈ X × ℝ : r ≥ f(x)} of points on or above its graph. Unlike the graph, it cleanly handles points where f(x) = +∞.

**Problem.** A function f is convex if and only if its epigraph is a convex set, and lower semicontinuous if and only if its epigraph is closed.

**How the definition helps.** Translating function properties into set properties lets Hahn–Banach separation directly construct supporting affine minorants and subgradients (our own). Without the epigraph, extended-valued functions with domain constraints require awkward case splits (our own).

**Wikipedia:** [Epigraph (mathematics)](https://en.wikipedia.org/wiki/Epigraph_%28mathematics%29). It says: “the epigraph or supergraph of a function f : X → \[−∞, ∞\] valued in the extended real numbers \[−∞, ∞\] = ℝ ∪ {±∞} is the set epi f = {(x, r) ∈ X × ℝ : r ≥ f(x)}”

**Sources:**

- R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)

### Nash equilibrium defines multi-player optimality via simultaneous best responses

**Remember:** A profile where no player gains by unilateral deviation turns game equilibrium into a Kakutani fixed point.

*True by definition.* Rank \#43. MSC 49N70 (Differential games and control), 91A10, 97M40. arXiv math.OC, cs.GT. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A Nash equilibrium of a multi-player game (static or differential) is a strategy tuple u\* = (u\*<sub>1</sub>, ..., u\*<sub>N</sub>) such that no player i can improve their own payoff by changing u<sub>i</sub> while all other players hold u\*<sub>−i</sub> fixed.

**Problem.** When strategy sets are compact convex and payoffs are continuous and quasiconcave in each player's own strategy, a Nash equilibrium exists (and open-loop differential Nash equilibria solve coupled Pontryagin systems).

**How the definition helps.** The unilateral no-improvement condition defines equilibrium directly as a fixed point of the joint best-response correspondence; the hard work is verifying upper hemicontinuity and convexity of best responses to apply Kakutani's theorem (our own).

**Wikipedia:** [Nash equilibrium](https://en.wikipedia.org/wiki/Nash_equilibrium). It says: “a Nash equilibrium is a situation where no player could gain more by changing their own strategy (holding all other players' strategies fixed) in a game.”

**Sources:**

- Başar and Olsder, Dynamic Noncooperative Game Theory (1999)

### Farkas' lemma yields linear programming duality in one separation step

**Remember:** Either Ax = b has x ≥ 0 or some y separates b from {Ax : x ≥ 0}, proving linear programming duality directly.

*True by definition.* Rank \#1179. MSC 49N15 (Duality theory (optimization)), 90C05. arXiv math.OC. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Farkas' lemma is a theorem of the alternative: for matrix A and vector b, either there exists x ≥ 0 with Ax = b, or there exists y with Aᵀy ≥ 0 and bᵀy &lt; 0, but never both.

**Problem.** Linear programming strong duality and the necessity of linear KKT multipliers follow in a few lines from Farkas' lemma.

**How the definition helps.** The finitely generated cone {Ax : x ≥ 0} is closed and convex, so a point outside it is strictly separated by a hyperplane y; the hard work is proving that a finitely generated polyhedral cone is closed without compactness (our own).

**Wikipedia:** [Farkas' lemma](https://en.wikipedia.org/wiki/Farkas%27_lemma). It says: “Farkas' lemma is the key result underpinning the linear programming duality and has played a central role in the development of mathematical optimization”

**Sources:**

- Ziegler, Lectures on Polytopes (1995)

### The Lagrange dual function is always concave and bounds every primal cost

**Remember:** The infimum d(λ) = infₓ L(x, λ) of affine functions is always concave and bounds every feasible primal cost.

*True by definition.* Rank \#1649. MSC 49N15 (Duality theory (optimization)), 90C46. arXiv math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For minimizing f(x) subject to h(x) = 0 and gᵢ(x) ≤ 0, the Lagrange dual function is d(λ, μ) = infₓ (f(x) + λᵀh(x) + μᵀg(x)) for μ ≥ 0. It is the pointwise infimum of a family of affine functions of the multipliers.

**Problem.** Even when the primal problem is nonconvex, the Lagrange dual function is always concave, and its maximum over μ ≥ 0 never exceeds the primal infimum (weak duality).

**How the definition helps.** A pointwise infimum of affine functions is automatically concave (our own). For any feasible x and μ ≥ 0, λᵀh(x) + μᵀg(x) ≤ 0, so d(λ, μ) ≤ f(x) in one line; the hard work moves to closing the duality gap (our own).

**Wikipedia:** [Duality (optimization)](https://en.wikipedia.org/wiki/Duality_%28optimization%29). It says: “Any feasible solution to the primal (minimization) problem is at least as large as any feasible solution to the dual (maximization) problem.”

**Sources:**

- Stephen Boyd and Lieven Vandenberghe, Convex Optimization, Cambridge University Press (2004)

### The brachistochrone turns fastest-descent geometry into a cycloid via Beltrami

**Remember:** Writing descent time as ∫√((1+y′²)/(2gy)) dx drops x-dependence so Beltrami's identity yields a cycloid.

*Makes the theorem clean to state or prove.* Rank \#1439. MSC 49N90 (Applications of optimal control and differential games), 49K05. arXiv math.OC, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The brachistochrone problem asks for the frictionless planar curve joining two points A and B along which a bead under uniform gravity descends from rest in the shortest time.

**Problem.** The unique fastest-descent curve is an inverted cycloid starting with a vertical tangent at A, independent of both mass and gravitational strength.

**How the definition helps.** Energy conservation expresses speed as √(2gy), giving an integrand independent of x whose Beltrami first integral simplifies immediately to the differential equation of a cycloid; the hard work is confirming global minimality via a field of extremals or Snell's law (our own).

**Wikipedia:** [Brachistochrone curve](https://en.wikipedia.org/wiki/Brachistochrone_curve). It says: “a brachistochrone curve (from Ancient Greek βράχιστος χρόνος (brákhistos khrónos) 'shortest time'), or curve of fastest descent, is the one lying on the plane between a point A and a lower point B, where B is not directly below A, on which a bead from rest slides frictionlessly under the influence of a uniform gravitational field to a given end point in the shortest time.”

**Sources:**

- Gelfand and Fomin, Calculus of Variations (1963)

### The isoperimetric inequality characterizes disks by minimum perimeter for fixed area

**Remember:** Scale-invariant comparison 4πA ≤ L² proves circles uniquely enclose maximal area for a fixed perimeter.

*Makes the theorem clean to state or prove.* Rank \#131. MSC 49Q10 (Optimization of shapes other than minimal surfaces), 52A40. arXiv math.MG, math.DG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The planar isoperimetric inequality compares the enclosed area A and boundary length L of any Jordan region via the dimensionless ratio 4πA ≤ L², with generalizations relating volume and surface area in ℝⁿ.

**Problem.** Among all plane figures of perimeter L, only the disk attains the maximum area L²/(4π), with strict inequality for every other shape.

**How the definition helps.** Symmetrization, Wirtinger's Fourier inequality, or the Brunn–Minkowski inequality directly forces L² − 4πA ≥ 0 with zero deficit only for constant curvature; the hard work is proving existence and rigidity of minimizers among rough sets of finite perimeter (our own).

**Wikipedia:** [Isoperimetric inequality](https://en.wikipedia.org/wiki/Isoperimetric_inequality). It says: “Specifically, the isoperimetric inequality states, for the length L of a closed plane curve and the area A of the region that it encloses, that 4πA≤L2, and that equality holds if and only if the curve is a circle.”

**Sources:**

- Osserman, The Isoperimetric Inequality (1978)

### The Rayleigh quotient turns the smallest eigenvalue into a minimum

**Remember:** Normalizing ⟨Ax, x⟩ by ⟨x, x⟩ makes the Rayleigh quotient achieve its minimum at the smallest eigenvalue λ<sub>min</sub>.

*True by definition.* Rank \#173. MSC 49R05 (Variational methods for eigenvalues of operators), 15A18. arXiv math.SP, math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a Hermitian matrix or symmetric operator A and nonzero vector x, the Rayleigh quotient is R(A, x) = ⟨Ax, x⟩ / ⟨x, x⟩. It is scale-invariant and equals λ whenever x is an eigenvector with eigenvalue λ.

**Problem.** For any Hermitian matrix A, the minimum of R(A, x) over nonzero x equals the smallest eigenvalue λ<sub>min</sub>, and every trial vector gives an upper bound λ<sub>min</sub> ≤ R(A, x).

**How the definition helps.** Expanding x in an orthonormal eigenbasis turns R(A, x) into a weighted average of the eigenvalues with nonnegative weights summing to 1 (our own). The average is immediately trapped between λ<sub>min</sub> and λ<sub>max</sub>, with equality on the corresponding eigenspace (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “for a given matrix, the Rayleigh quotient reaches its minimum value λ<sub>min</sub> (the smallest eigenvalue of M) when x is v<sub>min</sub> (the corresponding eigenvector).”

**Sources:**

- Roger A. Horn and Charles R. Johnson, Matrix Analysis, Cambridge University Press (2012)

### Hamilton's principle makes mechanics invariant under any coordinate change

**Remember:** Stationarity of the scalar action ∫ L(q, q̇, t) dt yields equations of motion invariant under any coordinates.

*Makes the theorem clean to state or prove.* Rank \#946. MSC 49S05 (Variational principles of physics), 70H03, 37J06. arXiv math.OC, math-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The action functional of a path q(t) in configuration space is S\[q\] = ∫ L(q, q̇, t) dt, where the Lagrangian L is kinetic minus potential energy. Hamilton's principle states that physical trajectories between fixed endpoints are stationary points of S.

**Problem.** Under any smooth change of generalized coordinates, the Euler–Lagrange equations keep the exact same form without transforming vector accelerations.

**How the definition helps.** Because the action S\[q\] is a single coordinate-free scalar integral, stationarity δS = 0 does not depend on which coordinates label the path (our own). Computing d(∂L/∂q̇)/dt = ∂L/∂q in polar or constrained coordinates immediately yields Newton's laws plus constraint forces (our own).

**Wikipedia:** [Hamilton's principle](https://en.wikipedia.org/wiki/Hamilton%27s_principle). It says: “Hamilton's principle states that the true evolution q(t) of a system described by N generalized coordinates q = (q₁, q₂, ..., q<sub>N</sub>) between two specified states q₁ = q(t₁) and q₂ = q(t₂) at two specified times t₁ and t₂ is a stationary point (a point where the variation is zero) of the action functional”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, Springer (1989)

### Fermat's least-time principle derives reflection and Snell's law in one step

**Remember:** Stationary optical travel time ∫ n(x) ds immediately derives both reflection and Snell's law of refraction.

*True by definition.* Rank \#463. MSC 49S05 (Variational principles of physics), 78A05. arXiv physics.optics, math-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fermat's principle states that the path taken by a light ray between two points makes the optical path length (travel time) ∫ n(x) ds stationary among nearby curves.

**Problem.** Stationarity of travel time across a planar interface between refractive indices n<sub>1</sub> and n<sub>2</sub> yields n<sub>1</sub> sin θ<sub>1</sub> = n<sub>2</sub> sin θ<sub>2</sub> (Snell's law) and equal reflection angles.

**How the definition helps.** Differentiating the total two-segment travel time with respect to the interface crossing point sets the horizontal slowness components equal in two lines; the hard work is showing ray optics emerges as the short-wavelength stationary-phase limit of wave optics (our own).

**Wikipedia:** [Fermat's principle](https://en.wikipedia.org/wiki/Fermat%27s_principle). It says: “Fermat's principle states that the path taken by a ray between two given points is the path that can be traveled in the least time.”

**Sources:**

- Born and Wolf, Principles of Optics (1999)

### The quantum variational principle gives strict upper bounds on ground-state energy

**Remember:** Expanding any trial wavefunction in eigenstates makes ⟨ψ\|H\|ψ⟩ / ⟨ψ\|ψ⟩ ≥ E<sub>0</sub> for ground-state upper bounds.

*True by definition.* Rank \#1759. MSC 49S05 (Variational principles of physics), 81Q10, 49R05. arXiv quant-ph, math-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a quantum Hamiltonian H bounded below with ground-state energy E<sub>0</sub>, the variational method minimizes the energy expectation ⟨ψ\|H\|ψ⟩ / ⟨ψ\|ψ⟩ over parameterized families of trial wavefunctions ψ.

**Problem.** Every nonzero trial wavefunction ψ yields a rigorous upper bound E<sub>0</sub> ≤ ⟨ψ\|H\|ψ⟩ / ⟨ψ\|ψ⟩, with equality at true ground states and second-order energy accuracy from first-order state error.

**How the definition helps.** Expanding ψ = ∑ c<sub>n</sub> φ<sub>n</sub> in Hamiltonian eigenstates gives ∑ \|c<sub>n</sub>\|² E<sub>n</sub> ≥ E<sub>0</sub> ∑ \|c<sub>n</sub>\|² immediately in one line; the hard work is crafting physically expressive ansatz families (Hartree–Fock, tensor networks) whose expectation values remain tractable (our own).

**Wikipedia:** [Variational method (quantum mechanics)](https://en.wikipedia.org/wiki/Variational_method_%28quantum_mechanics%29). It says: “the expectation value of the energy in that state is an upper bound to the ground state energy.”

**Sources:**

- Griffiths and Schroeter, Introduction to Quantum Mechanics (2018)

### Dirichlet's principle turns Poisson's PDE into energy minimization

**Remember:** Minimizing Dirichlet energy ∫(½\|∇u\|² − fu) over Sobolev functions produces weak solutions of Poisson's PDE.

*Makes the theorem clean to state or prove.* Rank \#2137. MSC 49J10 (Existence theories for free problems in two or more independent variables), 35J20. arXiv math.AP, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Dirichlet energy of a function u with prescribed boundary data on a domain Ω is ½∫\_Ω \|∇u\|² dx (minus ∫\_Ω fu dx for a source f). Dirichlet's principle seeks a minimizer of this convex functional over the admissible Sobolev class.

**Problem.** On a bounded domain with square-integrable forcing and admissible boundary trace, the unique minimizer of Dirichlet energy solves Poisson's equation weakly.

**How the definition helps.** Strict convexity and coercivity of the Dirichlet integral immediately yield a unique minimizer whose first variation is the weak Poisson equation; the hard work lies in Hilbert-space completeness of H¹(Ω) to prevent minimizing sequences from escaping (our own).

**Wikipedia:** [Dirichlet's principle](https://en.wikipedia.org/wiki/Dirichlet%27s_principle). It says: “Dirichlet's principle is the assumption that the minimizer of a certain energy functional is a solution to Poisson's equation.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Convex subgradients turn global minimization into zero inclusion

**Remember:** A subgradient is a supporting slope below a convex graph, so zero lies in ∂f(x₀) exactly at a global minimum.

*True by definition.* Rank \#3425. MSC 49J52 (Nonsmooth analysis), 26A51. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subgradient of a convex function f at x₀ is a slope c whose line through (x₀, f(x₀)) lies below the graph: f(x) − f(x₀) ≥ c(x − x₀) for all x. The subdifferential is the set of all such slopes; for \|x\| at 0 it is \[−1, 1\].

**Problem.** A point x₀ is a global minimum of a convex function f exactly when 0 is a subgradient of f at x₀. This is Fermat's rule for convex functions with corners.

**How the definition helps.** With c = 0 the inequality reads f(x) ≥ f(x₀) for all x, so the rule holds by definition and gives a global minimum. The derivative version fails at corners such as the minimum of \|x\|, where no derivative exists.

**Wikipedia:** [Subderivative](https://en.wikipedia.org/wiki/Subderivative). It says: “A point x₀ is a global minimum of a convex function f if and only if zero is contained in the subdifferential.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400873173)

### Compact sublevels trap minimizing sequences

**Remember:** Compact sublevels {x : J(x) ≤ c} trap minimizing sequences so a subsequence converges and attains the infimum.

*Rules out counterexamples.* Rank \#6309. MSC 49J27 (Existence theories for problems in abstract spaces). arXiv math.OC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A cost has compact sublevels if, for each real bound, the points costing at most that bound form a compact set. So every sequence with bounded cost lies in one compact set and has a convergent subsequence.

**Problem.** Suppose a cost on a metric space has compact sublevels and a finite infimum. Then some point attains that infimum.

**How the definition helps.** A minimizing sequence eventually lies in one compact sublevel, so a subsequence converges (our own). Each sublevel is closed, so the limit lies in every sublevel above the infimum and attains it (our own). Without compactness, exp(−x) on the real line approaches 0 but never attains it (our own).

**Wikipedia:** [Direct method in the calculus of variations](https://en.wikipedia.org/wiki/Direct_method_in_the_calculus_of_variations). It says: “Show that J is sequentially lower semi-continuous with respect to the topology τ.”

**Sources:** none listed.

### Saddle points make minimax equality immediate

**Remember:** A saddle point f(x, y\*) ≤ f(x\*, y\*) ≤ f(x\*, y) traps max-min and min-max together, proving minimax equality.

*True by definition.* Rank \#5039. MSC 49J35 (Existence of solutions for minimax problems), 91A05. arXiv math.OC, math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A pair (x\*, y\*) ∈ X × Y is a saddle point of f : X × Y → ℝ if f(x, y\*) ≤ f(x\*, y\*) ≤ f(x\*, y) for every x ∈ X and y ∈ Y. It simultaneously maximizes in x and minimizes in y.

**Problem.** A function f has a saddle point if and only if max<sub>x</sub> min<sub>y</sub> f(x, y) = min<sub>y</sub> max<sub>x</sub> f(x, y) with both optima attained; for compact convex X, Y and quasiconcave-quasiconvex f, equality always holds (Sion's minimax theorem).

**How the definition helps.** Weak max–min ≤ min–max always holds, while the saddle inequalities bound min<sub>y</sub> max<sub>x</sub> f ≤ max<sub>x</sub> f(x, y\*) ≤ f(x\*, y\*) ≤ min<sub>y</sub> f(x\*, y) ≤ max<sub>x</sub> min<sub>y</sub> f immediately (our own). Proving a saddle point exists for convex-concave games is where separation theorems do the work (our own).

**Wikipedia:** [Minimax theorem](https://en.wikipedia.org/wiki/Minimax_theorem). It says: “It is always true that the left-hand side is at most the right-hand side (max–min inequality) but equality only holds under certain conditions identified by minimax theorems.”

**Sources:**

- Maurice Sion, On general minimax theorems, Pacific Journal of Mathematics 8 (1958), 171–176

### Coercive functionals keep minimizing sequences bounded

**Remember:** Growth J(u) → +∞ as ‖u‖ → ∞ bounds minimizing sequences so reflexive spaces yield weakly convergent subsequences.

*Rules out counterexamples.* Rank \#6539. MSC 49J27 (Existence theories for problems in abstract spaces). arXiv math.OC, math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A functional J on a normed space X is coercive if J(u) → +∞ whenever ‖u‖ → ∞. More generally, a bilinear form a(u, u) ≥ c‖u‖² with c &gt; 0 is coercive.

**Problem.** Every coercive, weakly lower semicontinuous functional on a reflexive Banach space attains its global minimum.

**How the definition helps.** Along a minimizing sequence J(uₙ) stays bounded above, so coercivity forces ‖uₙ‖ to stay bounded (our own). Reflexivity then yields a weakly convergent subsequence, and weak lower semicontinuity finishes the direct method (our own). Without coercivity, e⁻ˣ on ℝ drifts to infinity without attaining 0 (our own).

**Wikipedia:** [Coercive function](https://en.wikipedia.org/wiki/Coercive_function). It says: “In mathematics, a coercive function is a function that "grows rapidly" at the extremes of the space on which it is defined.”

**Sources:**

- Bernard Dacorogna, Direct Methods in the Calculus of Variations, Springer (2008)

### Bang–bang switching attains linear-system reachable sets using extreme inputs

**Remember:** Extreme on–off controls span the full linear reachable set, so optimal controls exist in the bang–bang class.

*Makes the theorem clean to state or prove.* Rank \#6191. MSC 49J30 (Existence of optimal solutions belonging to restricted classes (Lipschitz controls, bang-bang controls, etc.)), 49J15, 93B03. arXiv math.OC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A bang–bang control switches abruptly among the extreme vertices of a bounded control set rather than using intermediate values. For linear dynamics x′ = Ax + Bu with compact control bounds, bang–bang inputs represent extremal piecewise-constant steering.

**Problem.** Every state reachable in time T by measurable bounded controls for a linear ODE is also reachable by a bang–bang control, guaranteeing existence of time-optimal bang–bang solutions.

**How the definition helps.** By Lyapunov's convexity theorem for nonatomic vector measures, the reachable set of extreme-point controls is already compact and convex and coincides with the full reachable set; the hard work is proving the range of an integral over measurable subsets is convex (our own).

**Wikipedia:** [Bang–bang control](https://en.wikipedia.org/wiki/Bang%E2%80%93bang_control). It says: “a bang–bang controller (hysteresis, 2 step or on–off controller), is a feedback controller that switches abruptly between two states.”

**Sources:**

- LaSalle, The Time Optimal Control Problem (1960)

### Linear complementarity unifies quadratic programs and unilateral equilibria

**Remember:** Requiring z ≥ 0, Mz + q ≥ 0, and zᵀ(Mz + q) = 0 unifies quadratic program KKT systems and unilateral contact.

*Makes the theorem clean to state or prove.* Rank \#7965. MSC 49J21 (Existence theories for optimal control problems involving relations other than differential equations), 90C33. arXiv math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a matrix M and vector q, the linear complementarity problem asks for z ≥ 0 such that w = Mz + q ≥ 0 and zᵀw = 0, so each pair of entries cannot both be strictly positive.

**Problem.** Whenever M is a P-matrix (positive principal minors), the linear complementarity problem has a unique solution for every right-hand side q.

**How the definition helps.** Encoding inequality constraints and multipliers as one orthogonal nonnegative pair turns KKT systems and discrete contact equilibrium into a single matrix class test; the hard work is proving piecewise-linear homeomorphism or Lemke pivoting termination for P-matrices (our own).

**Wikipedia:** [Linear complementarity problem](https://en.wikipedia.org/wiki/Linear_complementarity_problem). It says: “the linear complementarity problem (LCP) arises frequently in computational mechanics and encompasses the well-known quadratic programming as a special case.”

**Sources:**

- Cottle, Pang, and Stone, The Linear Complementarity Problem (1992)

### Normal cones characterize nearest points in convex sets

**Remember:** Normal vectors make obtuse angles ⟨v, y − z⟩ ≤ 0 with Ω, so z is nearest to x exactly when x − z is normal.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8473. MSC 49J53 (Set-valued and variational analysis), 52A27, 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let z be a point of a convex set Ω in ℝⁿ. The normal cone of Ω at z is the set of vectors v with ⟨v, y − z⟩ ≤ 0 for all y in Ω. So v makes an angle of at least 90° with every move from z into Ω.

**Problem.** Take a nonempty closed convex set Ω in ℝⁿ and a point x. The nearest point of Ω to x is the point z of Ω whose normal cone contains x − z.

**How the definition helps.** The nearest-point test becomes one condition: x − z lies in the normal cone at z (our own). Expanding ‖x − y‖² = ‖x − z‖² − 2⟨x − z, y − z⟩ + ‖y − z‖² gives sufficiency, and a short move toward each y gives necessity (our own). Closedness ensures that a nearest point exists (our own).

**Paper or page:** [Design Guidelines for Noise-Tolerant Optimization with Applications in Robust Design](https://arxiv.org/abs/2401.15007v2). It says: “z is the projection of x on Ω if and only if (x − z)ᵀ(y − z) ≤ 0 for all y ∈ Ω.”

**Sources:**

- [Yuchen Lou, Shigeng Sun, Jorge Nocedal, Design Guidelines for Noise-Tolerant Optimization with Applications in Robust Design, arXiv:2401.15007v2 (2024)](https://arxiv.org/abs/2401.15007v2)

### Absolute continuity makes straight paths uniquely optimal

**Remember:** Requiring paths to equal the integral of their velocity excludes Cantor jumps and makes straight lines optimal.

*Rules out counterexamples.* Rank \#1392. MSC 49J05 (Existence theories for free problems in one independent variable), 49K05. arXiv math.OC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real path on a closed interval is absolutely continuous if it equals its starting value plus the integral of an integrable velocity. Its velocity then integrates to its total change.

**Problem.** Among absolutely continuous real paths from 0 to 1 in unit time, the straight path uniquely minimizes the integral of squared speed.

**How the definition helps.** The velocity integrates to 1, so Cauchy–Schwarz bounds the energy below by 1, with equality only for constant velocity almost everywhere (our own). Without absolute continuity, the Cantor function joins 0 to 1 with derivative zero almost everywhere, so its energy is 0 (our own).

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity). It says: “is uniformly continuous, and is differentiable with f′(x) = 0 for almost all x, but does not satisfy the Fundamental Theorem”

**Sources:** none listed.

### The first variation turns minimization into the Euler–Lagrange equation

**Remember:** Vanishing first variation ∫Gh dx for every fixed-end perturbation forces the Euler–Lagrange residual G = 0.

*Makes the theorem clean to state or prove.* Rank \#1063. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The first variation of J\[y\] = ∫L(x,y,y′) dx, with smooth L, in direction h is the derivative of J\[y + εh\] at ε = 0. The variational derivative is the continuous function G with first variation ∫Gh dx for every h vanishing near both ends.

**Problem.** At a smooth fixed-end minimum, the variational derivative vanishes. Equivalently, ∂L/∂y = d(∂L/∂y′)/dx along the curve.

**How the definition helps.** At a minimum, ε ↦ J\[y + εh\] has a minimum at 0, so ∫Gh dx = 0 for every such h. The fundamental lemma then forces the continuous G to vanish. Integration by parts identifies G = ∂L/∂y − d(∂L/∂y′)/dx (our own).

**Paper or page:** [Necessary Condition for Integral Functional to have Extremum for given function](https://proofwiki.org/wiki/Necessary_Condition_for_Integral_Functional_to_have_Extremum_for_given_function). It says: “Then a necessary condition for J\[y\] to have an extremum (strong or weak) for a given function y(x) is that y(x) satisfy Euler's equation”

**Sources:** none listed.

### KKT regularity turns inequality constraints into Lagrangian stationarity

**Remember:** Under a constraint qualification, local minima satisfy Lagrangian stationarity with nonnegative multipliers.

*Rules out counterexamples.* Rank \#1189. MSC 49K27 (Optimality conditions for problems in abstract spaces), 90C46. arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Karush–Kuhn–Tucker (KKT) conditions require primal feasibility, dual nonnegativity λ<sub>i</sub> ≥ 0, complementary slackness, and stationarity ∇f(x) + ∑λ<sub>i</sub> ∇g<sub>i</sub>(x) + ∑μ<sub>j</sub> ∇h<sub>j</sub>(x) = 0 under a regularity condition.

**Problem.** If a local minimizer satisfies a constraint qualification (such as LICQ or Mangasarian–Fromovitz), then multipliers exist making the KKT conditions necessary; for convex problems, KKT is also sufficient.

**How the definition helps.** Constraint qualification matches the linearized constraint cone to the geometric tangent cone, letting Farkas' lemma produce nonnegative multipliers immediately; the hard work is ruling out degenerate cusps where the linearized cone is too large (our own).

**Wikipedia:** [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “the Karush–Kuhn–Tucker (KKT) conditions, also known as the Kuhn–Tucker conditions, are first derivative tests (sometimes called first-order necessary conditions) for a solution in nonlinear programming to be optimal, provided that some regularity conditions are satisfied.”

**Sources:**

- Nocedal and Wright, Numerical Optimization (2006)

### Complementary slackness reduces inequality constraints to active multipliers

**Remember:** Condition μᵢ ≥ 0 with μᵢ gᵢ(x\*) = 0 turns off inactive constraints, reducing inequalities to KKT stationarity.

*Makes the theorem clean to state or prove.* Rank \#2876. MSC 49K27 (Optimality conditions for problems in abstract spaces), 90C46, 97N60. arXiv math.OC, math.HO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** At a candidate optimum x\* for minimizing f(x) subject to gᵢ(x) ≤ 0 and hⱼ(x) = 0, the Karush–Kuhn–Tucker (KKT) conditions ask for dual feasibility μᵢ ≥ 0, complementary slackness μᵢ gᵢ(x\*) = 0, and stationarity ∇f(x\*) + ∑ μᵢ ∇gᵢ(x\*) + ∑ λⱼ ∇hⱼ(x\*) = 0.

**Problem.** Under a constraint qualification, every local minimizer satisfies KKT; for convex problems, any point satisfying KKT is automatically a global minimizer.

**How the definition helps.** Complementary slackness forces the one-sided constraint force μᵢ ∇gᵢ to vanish whenever gᵢ(x\*) &lt; 0, so only boundary-binding constraints push back (our own). For convex problems, KKT makes 0 a subgradient of the Lagrangian, certifying global optimality immediately (our own).

**Wikipedia:** [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “Complementary slackness states that if gᵢ(x\*) &lt; 0, then the force coming from ∂gᵢ(x\*) must be zero i.e., μᵢ(x\*) = 0, since the particle is not on the boundary, the one-sided constraint force cannot activate.”

**Sources:**

- H. W. Kuhn and A. W. Tucker, Nonlinear programming, Proc. Second Berkeley Symposium (1951), 481–492

### Conjugate points rule out interior Jacobi zeros at a minimum

**Remember:** A nonzero Jacobi solution vanishing at a and c &lt; b would zero out the second variation with a forbidden kink.

*Makes the theorem clean to state or prove.* Rank \#6899. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Suppose the second variation along a perturbation h is ∫(P h′² + Q h²) dx on \[a,b\], with smooth P, Q and P &gt; 0. A point c &gt; a is conjugate to a if a nonzero solution of the Jacobi equation (P h′)′ = Q h vanishes at both a and c.

**Problem.** If the second variation is nonnegative for all smooth fixed-end directions on \[a,b\], then no point in (a,b) is conjugate to a.

**How the definition helps.** If c in (a,b) were conjugate, the solution h, set to zero beyond c, would be a fixed-end direction with zero second variation (our own). So it would minimize the nonnegative form, and the derivative of the form at h in every direction k would vanish. By integration by parts this derivative is 2P(c)h′(c)k(c) (our own). Uniqueness for the Jacobi equation gives h′(c) ≠ 0, a contradiction; smooth approximation justifies the piecewise smooth test (our own).

**Paper or page:** [Nonnegative Quadratic Functional implies no Interior Conjugate Points](https://proofwiki.org/wiki/Nonnegative_Quadratic_Functional_implies_no_Interior_Conjugate_Points). It says: “In other words, the open interval (a,b) contains no points conjugate to a.”

**Sources:** none listed.

### The Weierstrass excess makes strong minimality a pointwise test

**Remember:** Subtracting the path-independent Hilbert integral writes J\[z\] − J\[y\] as ∫E dx, so E ≥ 0 proves strong minimality.

*Makes the theorem clean to state or prove.* Rank \#6967. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Fix a smooth slope field v(x,y) and let p = ∂L/∂v at the field slope. The Weierstrass excess E = L(x,y,w) − L(x,y,v) − p(w − v) is how far the integrand at a competing slope w lies above its tangent at the field slope. The Hilbert integral of a curve is the integral of p dy + (L − vp) dx along it, with L at the field slope.

**Problem.** Suppose the form in the Hilbert integral equals dS for a smooth function S on a strip, and the Weierstrass excess is nonnegative there for every slope. Then each curve following the field minimizes the integral J of L among fixed-end competitors in that strip.

**How the definition helps.** The Hilbert integral equals J along field curves, and J minus the Hilbert integral is the integral of E dx along any curve. If the form is dS, the Hilbert integral is the same endpoint difference of S for every competitor z (our own). So J\[z\] − J\[y\] is the integral of E dx along z, which is nonnegative (our own). The hard part is finding a field and a function S with these properties.

**Paper or page:** [Conditions for Strong Minimum of Functional](https://proofwiki.org/wiki/Conditions_for_Strong_Minimum_of_Functional). It says: “where E is Weierstrass E-Function. Then J has a strong minimum for γ.”

**Sources:** none listed.

### Positive Jacobi fields turn the second variation into a square

**Remember:** A positive Jacobi field factors the second variation into a perfect square, proving strict weak local minimality.

*Makes the theorem clean to state or prove.* Rank \#7031. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** On \[a,b\], suppose the second variation along each fixed-end perturbation h is ∫(P h′² + Q h²) dx with smooth P, Q and P &gt; 0. A positive Jacobi field is a solution u of (P u′)′ = Q u with u &gt; 0 on all of \[a,b\].

**Problem.** At a smooth stationary curve for a smooth integrand, a positive Jacobi field makes the second variation strictly positive in every nonzero fixed-end direction. The curve is then a strict local minimum among curves close in both height and slope.

**How the definition helps.** Writing h = u w turns the second variation into ∫ P u² w′² dx, by integration by parts and the Jacobi equation (our own). This integral vanishes only for constant w, hence only for w = 0, so the second variation is positive (our own). Lower bounds on P and u, with w = 0 at the ends, bound ∫ h′² dx by a constant times the second variation. Taylor's theorem then controls the remainder for curves close in height and slope (our own).

**Paper or page:** [Sufficient Conditions for Weak Extremum](https://proofwiki.org/wiki/Sufficient_Conditions_for_Weak_Extremum). It says: “Let the strengthened Legendre's Condition hold. Let the strengthened Jacobi's Necessary Condition hold.”

**Sources:** none listed.

### The envelope theorem drops optimizer drift when differentiating optimal value

**Remember:** Because V(θ) = maxₓ f(x, θ) is the upper envelope of f(x, ·), the optimizer's drift dx\*/dθ vanishes at first order.

*True by definition.* Rank \#2319. MSC 49K40 (Sensitivity, stability, well-posedness), 90C31. arXiv math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a parameterized optimization problem, the value function V(θ) = maxₓ f(x, θ) is the upper envelope of the family of functions θ ↦ f(x, θ) indexed by feasible choices x.

**Problem.** At a parameter θ where V is differentiable and x\*(θ) attains the maximum, the total derivative of V equals the partial derivative ∇\_θ f(x\*(θ), θ) held at fixed x\*.

**How the definition helps.** By definition V(θ′) ≥ f(x\*(θ), θ′) with equality at θ′ = θ, so V(θ′) − f(x\*(θ), θ′) attains its minimum 0 at θ (our own). Its gradient in θ therefore vanishes, giving ∇V(θ) = ∇\_θ f(x\*(θ), θ) even without differentiating x\*(θ) (our own).

**Wikipedia:** [Envelope theorem](https://en.wikipedia.org/wiki/Envelope_theorem). It says: “As we change parameters of the objective, the envelope theorem shows that, in a certain sense, changes in the optimizer of the objective do not contribute to the change in the objective function.”

**Sources:**

- Paul Milgrom and Ilya Segal, Envelope theorems for arbitrary choice sets, Econometrica 70 (2002), 583–601

### Endpoint momentum and Hamiltonian give both corner matching conditions

**Remember:** Splitting the first variation at a free corner forces momentum p and Hamiltonian H to match across every kink.

*Makes the theorem clean to state or prove.* Rank \#9073. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a smooth integrand L(x,y,v) with slope v = y′, let p = ∂L/∂v and H = vp − L. The endpoint term of a displacement (δx, δy) is p δy − H δx at an upper end and −(p δy − H δx) at a lower end.

**Problem.** If a stationary piecewise smooth curve has a freely movable interior corner, p and H agree across the corner.

**How the definition helps.** Moving an end of a stationary arc by (δx, δy) changes its integral to first order by the endpoint term. Moving the corner shifts one arc's upper end and the next arc's lower end, so the total first change is (p₋ − p₊)δy − (H₋ − H₊)δx (our own). Stationarity for independent δx and δy forces p and H to match separately.

**Paper or page:** [Necessary Condition for Integral Functional to have Extremum for given Function/Non-differentiable at Intermediate Point](https://proofwiki.org/wiki/Necessary_Condition_for_Integral_Functional_to_have_Extremum_for_given_Function/Non-differentiable_at_Intermediate_Point). It says: “The last two equations are known as the Weierstrass-Erdmann corner conditions.”

**Sources:** none listed.

### The Legendre–Clebsch condition tests the second variation pointwise

**Remember:** Spiky perturbations of tiny width make velocity curvature dominate, forcing L<sub>v v</sub> ≥ 0 pointwise at any minimum.

*Makes the theorem clean to state or prove.* Rank \#11368. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Along a smooth curve y(t) for ∫ L(t, y, y′) dt, the Legendre–Clebsch condition asks that the velocity Hessian L<sub>y′y′</sub>(t, y(t), y′(t)) be positive semidefinite at every t.

**Problem.** Every smooth weak local minimizer of ∫ L(t, y, y′) dt satisfies L<sub>y′y′</sub> ≥ 0 everywhere along the curve.

**How the definition helps.** A localized triangular bump of width ε has O(1) slope but O(ε) height, so the ∫ L<sub>y′y′</sub> h′² term dominates the second variation as ε → 0 (our own). Nonnegativity of the second variation therefore forces L<sub>y′y′</sub> ≥ 0 pointwise (our own).

**Wikipedia:** [Legendre–Clebsch condition](https://en.wikipedia.org/wiki/Legendre%E2%80%93Clebsch_condition). It says: “In the calculus of variations the Legendre–Clebsch condition is a second-order condition which a solution of the Euler–Lagrange equation must satisfy in order to be a minimum.”

**Sources:**

- I. M. Gelfand and S. V. Fomin, Calculus of Variations, Prentice-Hall (1963)

### Integrated momentum gives Euler–Lagrange without second derivatives

**Remember:** Testing against derivatives h′ shows corrected momentum p(x) − ∫ₐˣ q ds is constant, proving p is C¹ directly.

*Makes the theorem clean to state or prove.* Rank \#9585. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a C¹ curve y on \[a,b\] and a smooth integrand L, evaluate p = ∂L/∂y′ and q = ∂L/∂y along y. The corrected momentum is m(x) = p(x) − ∫ₐˣ q(s) ds, the momentum minus the accumulated force. The integrated Euler–Lagrange equation says that m is constant.

**Problem.** A continuously differentiable fixed-end stationary curve for a smooth integrand satisfies the integrated Euler–Lagrange equation. Its momentum is continuously differentiable even before one knows that the curve has a second derivative.

**How the definition helps.** Integration by parts turns the first variation into ∫ m h′ dx for every fixed-end direction h (our own). Taking h′ = m minus its average gives ∫(m − m̄)² dx = 0, so m is constant and p = m + ∫q is C¹ (our own).

**Paper or page:** [Necessary Condition for Integral Functional to have Extremum for given function/Lemma](https://proofwiki.org/wiki/Necessary_Condition_for_Integral_Functional_to_have_Extremum_for_given_function/Lemma). It says: “Then β(x) is differentiable. Furthermore: ∀ x ∈ \[a,b\]: β′(x) = α(x)”

**Sources:** none listed.

### Endpoint momentum gives natural and moving boundary conditions

**Remember:** An end shift (δx, δy) changes action by p δy − H δx, so free endpoints immediately force transversality.

*Makes the theorem clean to state or prove.* Rank \#8955. MSC 49K05 (Optimality conditions for free problems in one independent variable), 70H03. arXiv math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a smooth integrand L(x,y,v) along a curve with slope v = y′, the momentum is p = ∂L/∂v and the energy is H = vp − L. The endpoint term of a displacement (δx, δy) of the upper end is p δy − H δx.

**Problem.** For a smooth stationary curve with an end free to slide, the endpoint term vanishes along every allowed tangent direction there. At an end with fixed x but free height, this gives p = 0.

**How the definition helps.** Moving the upper end of a stationary curve by (δx, δy) changes the integral to first order by the endpoint term. Stationarity means that this first change vanishes for every allowed motion. Integration by parts cancels the interior term along a stationary curve, and differentiating the moving limit gives the −H δx part (our own).

**Paper or page:** [Simple Variable End Point Problem/Endpoints on Curves](https://proofwiki.org/wiki/Simple_Variable_End_Point_Problem/Endpoints_on_Curves). It says: “the following system of Euler and transversality equations”

**Sources:** none listed.

### The Lagrangian energy gives Beltrami's first integral

**Remember:** Defining energy H = v ∂L/∂v − L collapses dH/dx to −∂L/∂x, conserving H whenever L ignores x.

*Makes the theorem clean to state or prove.* Rank \#1781. MSC 49K05 (Optimality conditions for free problems in one independent variable), 70H03. arXiv math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an integrand L(x,y,v) with v = y′, the momentum is ∂L/∂v and the energy is H = v ∂L/∂v − L. So the energy is slope times momentum minus the integrand.

**Problem.** If the integrand does not depend on x explicitly, H is constant along every smooth Euler–Lagrange curve.

**How the definition helps.** Differentiating H along an Euler–Lagrange curve cancels the terms with v′, and the Euler–Lagrange equation cancels the terms with y′, leaving dH/dx = −∂L/∂x (our own). So H is constant when L has no explicit x, a first-order equation in place of a second-order one.

**Wikipedia:** [Calculus of variations](https://en.wikipedia.org/wiki/Calculus_of_variations). It says: “the Legendre transform of the Lagrangian”

**Sources:** none listed.

### Strong minima exclude cheap zigzags with steep slopes

**Remember:** Strong minimality tests all C⁰-close curves regardless of slope, letting tiny steep spikes force convexity in v.

*Rules out counterexamples.* Rank \#3347. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A fixed-end curve y is a strong local minimizer if some δ &gt; 0 gives J\[z\] ≥ J\[y\] for every admissible piecewise smooth z with sup\|z − y\| &lt; δ, whatever the slopes of z. A weak local minimizer needs this only when the slopes also stay within δ uniformly wherever defined.

**Problem.** At each interior point of a smooth strong minimizer, the integrand, as a function of slope, lies above its tangent line at the curve's slope.

**How the definition helps.** A short steep segment with a gentle return stays close in height, so it detects any point where the integrand dips below its tangent (our own). For L(v) = v² − v⁴ with zero ends, the zero curve is a weak minimizer, since slopes below 1 in size give L ≥ 0. Zigzags with slopes ±2 have tiny height and negative cost, so it is not strong (our own).

**Wikipedia:** [Calculus of variations](https://en.wikipedia.org/wiki/Calculus_of_variations). It says: “Thus a strong extremum is also a weak extremum, but the converse may not hold.”

**Sources:** none listed.

### A regular integral constraint admits one constant multiplier

**Remember:** Nonzero first variation of constraint K lets one constant λ absorb K into J + λK at any constrained minimum.

*Rules out counterexamples.* Rank \#10030. MSC 49K21 (Optimality conditions for problems involving relations other than differential equations), 49K05. arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral constraint K\[y\] = c is regular at y if some fixed-end perturbation changes K to first order, that is, gives a nonzero first derivative of K.

**Problem.** Suppose smooth integral functionals J and K have fixed endpoints and K\[y\]=c is regular at a constrained minimum of J. Some constant λ makes the first derivative of J+λK vanish in every fixed-end direction.

**How the definition helps.** A direction that changes K to first order can correct any other perturbation back onto the constraint, by the implicit function theorem (our own). So the first derivative of J vanishes on every direction tangent to the constraint, and linear algebra gives λ (our own). Without regularity it can fail: take J\[y\] = ∫y dx, K\[y\] = ∫y² dx = 0 and zero ends (our own). Only y = 0 is feasible, but no finite λ makes J + λK stationary there.

**Paper or page:** [Simplest Variational Problem with Subsidiary Conditions](https://proofwiki.org/wiki/Simplest_Variational_Problem_with_Subsidiary_Conditions). It says: “Then, if y = y(x) is not an extremal of K\[y\], there exists a constant λ such that y = y(x) is an extremal of the functional”

**Sources:** none listed.

### Tangent variations put holonomic constraint forces in the normal direction

**Remember:** Testing along shifts orthogonal to ∇g forces the Euler–Lagrange residual to be a multiple λ(x)∇g.

*Makes the theorem clean to state or prove.* Rank \#9166. MSC 49K21 (Optimality conditions for problems involving relations other than differential equations), 70H03. arXiv math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** At fixed x, a tangent variation to the surface g(x,y,z) = 0 is a displacement (δy, δz) perpendicular to the gradient of g in y and z.

**Problem.** Let g be smooth, with gradient in y and z never zero along the curve. At a smooth fixed-end extremum of ∫L(x,y,z,y′,z′) dx under the constraint g(x,y,z) = 0, some function λ(x) makes ∫(L + λg) dx stationary.

**How the definition helps.** Stationarity under tangent variations makes the Euler–Lagrange residual perpendicular to every tangent variation at each point (our own). Since the gradient is nonzero, such a vector is a multiple λ(x) of the gradient, which gives stationarity of ∫(L + λg) dx. The implicit function theorem realizes local tangent variations by curves on the surface (our own).

**Paper or page:** [Simplest Variational Problem with Subsidiary Conditions for Curve on Surface](https://proofwiki.org/wiki/Simplest_Variational_Problem_with_Subsidiary_Conditions_for_Curve_on_Surface). It says: “not simultaneously vanish at any point of the surface g = 0.”

**Sources:** none listed.

### Degree-one velocity scaling makes curve integrals ignore speed

**Remember:** Positively 1-homogeneous F(q, sv) = sF(q, v) pulls reparametrization speeds out of the integral untouched.

*Rules out counterexamples.* Rank \#10304. MSC 49K05 (Optimality conditions for free problems in one independent variable). arXiv math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An integrand F(q,v) is positively homogeneous of degree one in velocity if F(q,sv) = sF(q,v) for every s &gt; 0, with no separate dependence on the curve parameter.

**Problem.** Let F be positively homogeneous of degree one in velocity. The integral of F along a curve is unchanged by any smooth increasing change of parameter with positive derivative.

**How the definition helps.** Under a change of parameter, the chain rule multiplies the velocity by the derivative of the new parameter, and homogeneity pulls that factor out to match the change of variable (our own). Squared speed fails: q(t) = t and q(t) = (t + t²)/2 both traverse \[0,1\] in unit time, with integrals 1 and 13/12 (our own).

**Paper or page:** [Necessary and Sufficient Condition for Integral Parametric Functional to be Independent of Parametric Representation](https://proofwiki.org/wiki/Necessary_and_Sufficient_Condition_for_Integral_Parametric_Functional_to_be_Independent_of_Parametric_Representation). It says: “and is a positive-homogeneous function of degree 1 in ẋ and ẏ.”

**Sources:** none listed.

### The Legendre transformation turns Euler–Lagrange into symmetric Hamilton equations

**Remember:** Swapping velocity v for momentum p = ∂L/∂v via H = sup<sub>v</sub>(⟨p, v⟩ − L) yields symmetric first-order equations.

*Makes the theorem clean to state or prove.* Rank \#2394. MSC 49L12 (Hamilton-Jacobi equations in optimal control and differential games), 70H05, 49N15. arXiv math.OC, math.SG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a convex smooth Lagrangian L(q, v), the Legendre transformation defines momentum p = ∂L/∂v and the Hamiltonian H(q, p) = ⟨p, v⟩ − L(q, v), or generally H(q, p) = sup<sub>v</sub> (⟨p, v⟩ − L(q, v)). It is an involution on closed convex functions.

**Problem.** In coordinates (q, p), the second-order Euler–Lagrange equations become the symmetric first-order Hamiltonian system q̇ = ∂H/∂p and ṗ = −∂H/∂q.

**How the definition helps.** Differentiating H = ⟨p, v⟩ − L cancels the dv terms because p = ∂L/∂v, immediately giving ∂H/∂p = v = q̇ and ∂H/∂q = −∂L/∂q = −ṗ (our own). The involution property puts position and momentum on equal footing and preserves phase-space volume (our own).

**Wikipedia:** [Legendre transformation](https://en.wikipedia.org/wiki/Legendre_transformation). It says: “the Legendre transform f\* of a function f can be specified, up to an additive constant, by the condition that the functions' first derivatives are inverse functions of each other.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, Springer (1989)

### Continuation values turn optimal control into Bellman's recursion

**Remember:** A state's best remaining reward splits multistep control into one first action plus the next state's value.

*Makes the theorem clean to state or prove.* Rank \#3358. MSC 49L20 (Dynamic programming in optimal control and differential games), 90C39. arXiv math.OC, cs.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The continuation value of a state at a decision time is the best total reward still reachable from it: the supremum of rewards over its feasible remaining paths. This needs a state that alone determines future rewards and allowed actions.

**Problem.** In a deterministic problem with finitely many decision times, bounded additive rewards and a feasible continuation from every state, each value is the supremum over first actions of immediate reward plus the next state's value. Every remaining part of an optimal path is optimal from its starting state.

**How the definition helps.** Because the state alone fixes the future, a feasible tail is a first action followed by a feasible tail from the next state (our own). Grouping tails by first action and taking suprema gives the recursion (our own). If a tail of an optimal path were not optimal, swapping in a better tail would improve the whole path (our own).

**Wikipedia:** [Bellman equation](https://en.wikipedia.org/wiki/Bellman_equation). It says: “the remaining decisions must constitute an optimal policy with regard to the state resulting from the first decision.”

**Sources:**

- [R. Bellman, On the Theory of Dynamic Programming (1952)](https://doi.org/10.1073/pnas.38.8.716)

### Hamilton's principal function turns optimal trajectories into a first-order PDE

**Remember:** Viewing optimal action S(t, x) as an endpoint function turns extremal ODEs into ∂ₜS + H(x, ∇S) = 0.

*Makes the theorem clean to state or prove.* Rank \#3357. MSC 49L12 (Hamilton-Jacobi equations in optimal control and differential games), 70H20. arXiv math.OC, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Hamilton's principal function S(t, x) is the stationary action ∫₀ᵗ L(q, q̇) ds evaluated as a function of the endpoint (t, x). Its spatial gradient equals the terminal momentum p = ∇S and its time derivative equals −H.

**Problem.** Whenever S(t, x) is smooth, it satisfies the Hamilton–Jacobi equation ∂ₜS + H(x, ∇S) = 0, and any complete integral yields all Hamiltonian trajectories by differentiation (Jacobi's theorem).

**How the definition helps.** Varying the upper endpoint of an extremal changes action by p·δx − H·δt, immediately giving ∇S = p and ∂ₜS = −H (our own). Substituting p = ∇S yields the Hamilton–Jacobi PDE, unifying particle trajectories with wavefront propagation (our own).

**Wikipedia:** [Hamilton–Jacobi equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi_equation). It says: “In mathematics, the Hamilton–Jacobi equation is a necessary condition describing extremal geometry in generalizations of problems from the calculus of variations.”

**Sources:**

- Lawrence C. Evans, Partial Differential Equations, American Mathematical Society (2010)

### Discounting makes the Bellman operator a contraction

**Remember:** Discounting future value by 0 ≤ γ &lt; 1 contracts the Bellman update by γ, giving one fixed point by Banach.

*Rules out counterexamples.* Rank \#6774. MSC 49L20 (Dynamic programming in optimal control and differential games), 93E20. arXiv math.OC, cs.SY. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Fix a rule for choosing actions from the current state and a discount γ with 0 ≤ γ &lt; 1. A trial value assigns a real number to each state. The Bellman update replaces it, at each state, by the expected immediate reward plus γ times its expected value at the next state.

**Problem.** In a finite Markov decision process with bounded rewards, the Bellman update makes the maximum absolute difference between two trial values at most γ times what it was. Its unique fixed point is the expected discounted reward sum from each state.

**How the definition helps.** The rewards cancel between two trial values, so the Bellman update only averages their difference and multiplies it by γ (our own). Averaging cannot increase a maximum absolute difference, so the update is a γ-contraction (our own). The contraction theorem gives a unique fixed point, and conditioning on the first step shows the discounted reward sum is fixed (our own). At γ = 1, one state with zero reward that returns to itself admits every value as a fixed point (our own).

**Paper or page:** [On the Reinhardt Conjecture and Formal Foundations of Optimal Control](https://arxiv.org/abs/2208.04443v1). It says: “The operator Bπ is a contraction in the max norm on the space of functions S → ℝ.”

**Sources:** none listed.

### Receding-horizon model predictive control turns discrete optimization into feedback

**Remember:** Solving a finite-horizon constrained program at each step and applying the first move yields stable feedback.

*Makes the theorem clean to state or prove.* Rank \#3066. MSC 49M25 (Discrete approximations in optimal control), 93B52, 93B45. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Model predictive control (MPC) solves a finite-horizon constrained optimal control problem from the current measured state x<sub>k</sub>, applies only the first control move u<sub>k</sub>, and re-solves at the next time step.

**Problem.** With a control-invariant terminal set and terminal Lyapunov cost, receding-horizon MPC guarantees recursive feasibility and asymptotic closed-loop stability.

**How the definition helps.** Shifting the previous optimal plan and appending the terminal feedback gives a feasible candidate whose cost drops by at least the stage cost, making the MPC value function a Lyapunov function; the hard work is computing a large invariant terminal region offline (our own).

**Wikipedia:** [Model predictive control](https://en.wikipedia.org/wiki/Model_predictive_control). It says: “The main advantage of MPC is the fact that it allows the current timeslot to be optimized, while keeping future timeslots in account.”

**Sources:**

- Rawlings, Mayne, and Diehl, Model Predictive Control: Theory, Computation, and Design (2017)

### Trust-region balls guarantee global convergence even with indefinite Hessians

**Remember:** Minimizing a quadratic model inside an adaptive ball handles negative curvature with global convergence.

*Rules out counterexamples.* Rank \#2803. MSC 49M37 (Numerical methods based on nonlinear programming), 90C30. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A trust-region method minimizes a local quadratic model m<sub>k</sub>(p) subject to ‖p‖ ≤ Δ<sub>k</sub>, then expands or shrinks the trust radius Δ<sub>k</sub> according to the ratio of actual to predicted objective reduction.

**Problem.** With Cauchy-point or exact trust-region subproblem solves, trust-region methods converge globally to first- and second-order stationary points even when Hessians are indefinite.

**How the definition helps.** Bounding the step norm keeps the quadratic subproblem well-posed even along negative-curvature directions, escaping saddle points where line-search Newton fails; the hard work is solving the constrained quadratic subproblem efficiently via Steihaug–CG or secular equations (our own).

**Wikipedia:** [Trust region](https://en.wikipedia.org/wiki/Trust_region). It says: “trust-region methods first choose a step size (the size of the trust region) and then a step direction, while line-search methods first choose a step direction and then a step size.”

**Sources:**

- Conn, Gould, and Toint, Trust-Region Methods (2000)

### Majorize–minimization surrogates guarantee monotone descent at every step

**Remember:** Minimizing a tangent upper-bound surrogate g(x \| x<sub>k</sub>) ≥ f(x) forces f(x<sub>k+1</sub>) ≤ f(x<sub>k</sub>) with no line search.

*True by definition.* Rank \#5414. MSC 49M20 (Numerical methods of relaxation type), 90C30. arXiv math.OC, stat.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An MM (majorize–minimization) algorithm constructs at iterate x<sub>k</sub> a simpler surrogate g(x \| x<sub>k</sub>) satisfying g(x \| x<sub>k</sub>) ≥ f(x) everywhere and g(x<sub>k</sub> \| x<sub>k</sub>) = f(x<sub>k</sub>), then sets x<sub>k+1</sub> ∈ argmin<sub>x</sub> g(x \| x<sub>k</sub>).

**Problem.** Every MM iteration monotonically decreases the true objective f(x<sub>k+1</sub>) ≤ f(x<sub>k</sub>), unifying EM, proximal gradient, and concave–convex procedures.

**How the definition helps.** The two-line chain f(x<sub>k+1</sub>) ≤ g(x<sub>k+1</sub> \| x<sub>k</sub>) ≤ g(x<sub>k</sub> \| x<sub>k</sub>) = f(x<sub>k</sub>) proves strict descent immediately by definition; the hard work is designing tight separable surrogates whose curvature yields fast convergence (our own).

**Wikipedia:** [MM algorithm](https://en.wikipedia.org/wiki/MM_algorithm). It says: “The MM stands for “Majorize-Minimization” or “Minorize-Maximization”, depending on whether the desired optimization is a minimization or a maximization.”

**Sources:**

- Hunter and Lange, A Tutorial on MM Algorithms (2004)

### Cutting-plane methods build piecewise-linear lower models of convex objectives

**Remember:** Each subgradient adds a supporting linear cut below convex f, tightening a piecewise-linear lower model.

*Makes the theorem clean to state or prove.* Rank \#5671. MSC 49M29 (Numerical methods involving duality), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A cutting-plane method replaces a nonsmooth convex function (or feasible set) by the maximum of finitely many affine minorants (cuts) generated from subgradients at previous iterates, solving a linear program at each step.

**Problem.** Kelley's cutting-plane and bundle methods converge to global minima of nonsmooth convex dual functions using only first-order oracle evaluations.

**How the definition helps.** Because every subgradient inequality is globally valid for a convex function, the accumulated cuts always underestimate f while matching it at visited points; the hard work is adding quadratic trust-region or bundle stabilization to keep iterates from jumping wildly (our own).

**Wikipedia:** [Cutting-plane method](https://en.wikipedia.org/wiki/Cutting-plane_method). It says: “the cutting-plane method is any of a variety of optimization methods that iteratively refine a feasible set or objective function by means of linear inequalities, termed cuts.”

**Sources:**

- Kelley, The Cutting-Plane Method for Solving Convex Programs (1960)

### Subgradient descent minimizes nonsmooth convex costs with minimal memory

**Remember:** Stepping opposite any subgradient shrinks distance to the optimum even when values rise at nonsmooth kinks.

*Makes the theorem clean to state or prove.* Rank \#6640. MSC 49M37 (Numerical methods based on nonlinear programming), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The subgradient method updates x<sub>k+1</sub> = Π<sub>C</sub>(x<sub>k</sub> − α<sub>k</sub> g<sub>k</sub>) where g<sub>k</sub> ∈ ∂f(x<sub>k</sub>) is any subgradient and α<sub>k</sub> &gt; 0 is a nonsummable square-summable (or O(1/√k)) step size.

**Problem.** For Lipschitz convex functions, the best iterate of subgradient descent converges at the minimax-optimal first-order rate O(1/√k).

**How the definition helps.** Although a negative subgradient need not be a descent direction for f, the subgradient inequality directly shrinks ‖x<sub>k</sub> − x\*‖² whenever α<sub>k</sub> is small enough; the hard work is telescoping the squared-distance recursion to balance step size against Lipshitz noise (our own).

**Wikipedia:** [Subgradient method](https://en.wikipedia.org/wiki/Subgradient_method). It says: “Subgradient methods are convex optimization methods which use subderivatives.”

**Sources:**

- Shor, Minimization Methods for Non-Differentiable Functions (1985)

### Gauss–Newton drops residual second derivatives for guaranteed descent steps

**Remember:** Approximating the Hessian of ½‖r(x)‖² by JᵀJ drops second derivatives and guarantees descent at full rank.

*Makes the theorem clean to state or prove.* Rank \#5813. MSC 49M15 (Newton-type methods), 65K10. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For minimizing a sum of squares ½‖r(x)‖², the Gauss–Newton method linearizes the residual r(x + p) ≈ r(x) + J(x)p and solves the normal equations JᵀJ p = −Jᵀ r without second derivatives of r.

**Problem.** When the Jacobian J has full column rank, the Gauss–Newton direction is always a descent direction and converges quadratically on zero-residual problems.

**How the definition helps.** Dropping ∑ r<sub>i</sub> ∇²r<sub>i</sub> leaves JᵀJ automatically positive semidefinite and exact whenever r(x\*) = 0; the hard work is controlling step lengths or adding damping when residuals at the optimum are large (our own).

**Wikipedia:** [Gauss–Newton algorithm](https://en.wikipedia.org/wiki/Gauss%E2%80%93Newton_algorithm). It says: “It has the advantage that second derivatives, which can be challenging to compute, are not required.”

**Sources:**

- Björck, Numerical Methods for Least Squares Problems (1996)

### Coordinate descent reduces high-dimensional smooth problems to scalar moves

**Remember:** Minimizing one coordinate block at a time guarantees descent and converges for smooth plus separable costs.

*Makes the theorem clean to state or prove.* Rank \#4631. MSC 49M20 (Numerical methods of relaxation type), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Coordinate descent iteratively selects a single coordinate (or block) and minimizes the objective along that coordinate direction while holding all remaining variables fixed.

**Problem.** For a smooth objective plus a separable nonsmooth convex regularizer, cyclic or randomized block coordinate descent converges to stationary points (and globally for convex objectives).

**How the definition helps.** Separability prevents nonsmooth corners from trapping coordinate directions at non-stationary points, while each scalar update has closed-form or cheap cost; the hard work is proving sublinear or linear convergence rates in terms of coordinate Lipschitz constants (our own).

**Wikipedia:** [Coordinate descent](https://en.wikipedia.org/wiki/Coordinate_descent). It says: “Coordinate descent is an optimization algorithm that successively minimizes along coordinate directions to find the minimum of a function.”

**Sources:**

- Wright, Coordinate Descent Algorithms (2015)

### Kalman controllability reduces exact linear steering to an algebraic rank test

**Remember:** A linear system x′ = Ax + Bu can steer between any two states exactly when \[B, AB, ..., A<sup>n−1</sup>B\] has full rank.

*Makes the theorem clean to state or prove.* Rank \#4765. MSC 49N05 (Linear optimal control problems), 93B05. arXiv math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A control system is state controllable if every initial state can be driven to any target state in finite time by an admissible input. For x′ = Ax + Bu on ℝⁿ, the Kalman controllability matrix is \[B, AB, ..., A<sup>n−1</sup>B\].

**Problem.** A linear time-invariant system is completely controllable if and only if its Kalman controllability matrix has rank n.

**How the definition helps.** By Cayley–Hamilton, powers A<sup>k</sup> B for k ≥ n lie in the span of the first n blocks, so the reachable subspace equals the column space of the Kalman matrix; the hard work is showing the controllability Gramian is invertible on that exact subspace (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “Controllability pertains to regulating the state by a choice of a suitable input, while observability pertains to being able to know the state by observing the output”

**Sources:**

- Kalman, On the General Theory of Control Systems (1960)

### Observability dualizes controllability for reconstructing hidden linear states

**Remember:** Transposing (A, C) to (Aᵀ, Cᵀ) turns state reconstruction from outputs into the exact dual of controllability.

*True by definition.* Rank \#4263. MSC 49N05 (Linear optimal control problems), 93B07. arXiv math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A system x′ = Ax + Bu, y = Cx is observable if the initial state x(0) is uniquely determined by the input-output record over a finite time interval.

**Problem.** The pair (A, C) is observable if and only if the dual pair (Aᵀ, Cᵀ) is controllable, equivalently the observability matrix \[C; CA; ...; CA<sup>n−1</sup>\] has full column rank.

**How the definition helps.** Unobservable states are precisely vectors orthogonal to the reachable subspace of the adjoint system, making every controllability theorem transfer immediately by transposition; the hard work is conditioning the inversion against measurement noise (our own).

**Wikipedia:** [Observability](https://en.wikipedia.org/wiki/Observability). It says: “In control theory, the observability and controllability of a linear system are mathematical duals.”

**Sources:**

- Kailath, Linear Systems (1980)

### Full-state pole placement assigns closed-loop eigenvalues under controllability

**Remember:** Controllability converts x′ = Ax + Bu to companion form so u = −Kx places all closed-loop poles arbitrarily.

*Makes the theorem clean to state or prove.* Rank \#5035. MSC 49N35 (Optimal feedback synthesis), 93B55. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Full-state feedback sets u = −Kx for a linear plant x′ = Ax + Bu so that the closed-loop dynamics x′ = (A − BK)x have desired characteristic polynomial (pole locations).

**Problem.** For a linear time-invariant system (A, B), the eigenvalues of A − BK can be placed at any self-conjugate multiset if and only if (A, B) is controllable.

**How the definition helps.** In controllable canonical form, the last row of A − BK directly shifts every coefficient of the characteristic polynomial, giving Ackermann's explicit formula; the hard work is proving the similarity transformation to canonical form exists exactly under full Kalman rank (our own).

**Wikipedia:** [Full state feedback](https://en.wikipedia.org/wiki/Full_state_feedback). It says: “Full state feedback (FSF), or pole placement, is a method employed in feedback control system theory to place the closed-loop poles of a plant in predetermined locations in the s-plane.”

**Sources:**

- Wonham, Linear Multivariable Control: A Geometric Approach (1985)

### Ramsey–Cass–Koopmans growth reduces economic planning to a saddle-path Hamiltonian

**Remember:** Discounted utility over capital accumulation yields a Keynes–Ramsey Hamiltonian with a unique saddle path.

*Makes the theorem clean to state or prove.* Rank \#5314. MSC 49N90 (Applications of optimal control and differential games), 91B62, 49K15. arXiv math.OC, econ.TH. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Ramsey–Cass–Koopmans model maximizes discounted lifetime utility ∫<sub>0</sub><sup>∞</sup> e<sup>−ρt</sup> u(c(t)) dt subject to capital accumulation k′ = f(k) − c − δk.

**Problem.** Optimal consumption and capital follow a two-dimensional Hamiltonian system whose unique path obeying the transversality condition converges along a saddle manifold to the modified golden-rule steady state.

**How the definition helps.** Introducing the current-value costate turns intertemporal allocation into the Keynes–Ramsey consumption-growth equation coupled to capital dynamics; the hard work is proving the transversality condition selects the unique one-dimensional stable arm (our own).

**Wikipedia:** [Ramsey–Cass–Koopmans model](https://en.wikipedia.org/wiki/Ramsey%E2%80%93Cass%E2%80%93Koopmans_model). It says: “The Ramsey–Cass–Koopmans model (also known as the Ramsey growth model or the neoclassical growth model) is a foundational model in neoclassical economics that describes the dynamics of economic growth over time.”

**Sources:**

- Cass, Optimum Growth in an Aggregative Model of Capital Accumulation (1965)

### Stackelberg commitment turns sequential games into hierarchical optimal control

**Remember:** Letting the leader move first and anticipate the follower's best response resolves games by backward induction.

*Makes the theorem clean to state or prove.* Rank \#6472. MSC 49N70 (Differential games and control), 91A65. arXiv math.OC, cs.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Stackelberg game, a leader commits to a strategy u<sub>L</sub> first, and a follower observes u<sub>L</sub> before choosing an optimal response u<sub>F</sub>\*(u<sub>L</sub>); the leader optimizes its objective along the follower's response map.

**Problem.** Under unique follower best responses, Stackelberg equilibrium reduces to a single leader optimal control problem constrained by the follower's optimality conditions.

**How the definition helps.** Sequential commitment eliminates the simultaneity loop of Nash equilibrium by substituting u<sub>F</sub> = u<sub>F</sub>\*(u<sub>L</sub>) directly into the leader's payoff; the hard work in dynamic games is time-inconsistency when the leader wants to renege midway (our own).

**Wikipedia:** [Stackelberg competition](https://en.wikipedia.org/wiki/Stackelberg_competition). It says: “The Stackelberg leadership model is a strategic game in economics in which the leader firm moves first and then the follower firms move sequentially”

**Sources:**

- Başar and Olsder, Dynamic Noncooperative Game Theory (1999)

### Pursuit–evasion minimax time partitions state space into capture and escape zones

**Remember:** Minimax capture time splits pursuit–evasion states into capture and escape zones separated by a barrier.

*Makes the theorem clean to state or prove.* Rank \#7075. MSC 49N75 (Pursuit and evasion games), 91A24. arXiv math.OC, cs.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A pursuit–evasion game pits a pursuer minimizing time to reach a target capture set against an evader maximizing time to capture (or avoiding capture indefinitely) under geometric or differential motion constraints.

**Problem.** Optimal pursuit and evasion strategies solve a zero-sum minimax problem whose value function is finite on the capture zone and infinite beyond an impassable barrier surface.

**How the definition helps.** Formulating capture time as a payoff function makes optimal headings satisfy the Isaacs saddle condition pointwise along characteristics; the hard work is locating singular dispersal and barrier surfaces where optimal paths branch (our own).

**Wikipedia:** [Pursuit–evasion](https://en.wikipedia.org/wiki/Pursuit%E2%80%93evasion). It says: “Pursuit–evasion (variants of which are referred to as cops and robbers and graph searching) is a family of problems in mathematics and computer science in which one group attempts to track down members of another group in an environment.”

**Sources:**

- Isaacs, Differential Games (1965)

### Transport plans let atoms split so couplings always exist

**Remember:** Relaxing transport maps to joint probability plans with fixed marginals lets mass split and guarantees existence.

*Makes the theorem clean to state or prove.* Rank \#1363. MSC 49Q22 (Optimal transportation). arXiv math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A transport plan from μ to ν is a probability measure on pairs with first marginal μ and second marginal ν. It may split the mass at one source point among many targets. A transport map is a measurable function T with μ(T⁻¹(B)) = ν(B) for every measurable B, so it sends all the mass at a point to one target.

**Problem.** Any two probability measures on Euclidean spaces have a transport plan. They need not admit a transport map.

**How the definition helps.** The product of μ and ν is always a plan, but the nLab notes that a measure-preserving map may not exist. In our own example, μ is a point mass and ν puts half its mass at each of two points; a map sends the point to only one of them.

**nLab:** [transport plan](https://ncatlab.org/nlab/show/transport+plan). It says: “there may exist no measure-preserving function between two probability spaces”

**Sources:** none listed.

### Zero mean curvature characterizes stationary area for minimal surfaces

**Remember:** Normal variations change area by −2∫ H φ dA, so stationary area is equivalent to zero mean curvature H = 0.

*True by definition.* Rank \#821. MSC 49Q05 (Minimal surfaces and optimization), 53A10. arXiv math.DG, math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The mean curvature H of an immersed surface in ℝ³ is the average of its two principal curvatures. A minimal surface is a critical point of the area functional under compactly supported normal deformations.

**Problem.** A smooth surface is a stationary point of area if and only if its mean curvature vanishes identically (H = 0).

**How the definition helps.** Pushing a surface along its unit normal by εφ stretches the principal directions by 1 − εκ₁φ and 1 − εκ₂φ, so the first variation of area is −2∫ H φ dA (our own). Vanishing for every smooth φ immediately forces H = 0 everywhere (our own).

**Wikipedia:** [Minimal surface](https://en.wikipedia.org/wiki/Minimal_surface). It says: “In mathematics, a minimal surface is a surface that locally minimizes its area. This is equivalent to having zero mean curvature”

**Sources:**

- Tobias Holck Colding and William P. Minicozzi II, A Course in Minimal Surfaces, AMS (2011)

### Courant–Fischer min-max characterizes every eigenvalue without eigenvectors

**Remember:** Min over k-planes of max Rayleigh quotient gives λₖ directly, making interlacing and Weyl's bound one-liners.

*Makes the theorem clean to state or prove.* Rank \#3088. MSC 49R05 (Variational methods for eigenvalues of operators), 47A75, 58C40. arXiv math.SP, math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a Hermitian matrix or lower-bounded self-adjoint operator A, the Courant–Fischer variational formula defines the kth smallest eigenvalue as λₖ = min<sub>dim V = k</sub> max\_{x ∈ V ∖ {0}} ⟨Ax, x⟩/⟨x, x⟩.

**Problem.** This min-max value equals the kth eigenvalue λₖ without referencing earlier eigenvectors, and immediately yields monotonicity, Cauchy interlacing, and Weyl's perturbation bounds.

**How the definition helps.** Any k-dimensional subspace meets the span of the top n − k + 1 eigenvectors nontrivially, giving max ≥ λₖ, while the first k eigenvectors attain λₖ (our own). Restricting to a subspace or adding a bounded perturbation shifts every Rayleigh quotient uniformly, proving interlacing and Weyl in one line (our own).

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “the min-max theorem, or variational theorem, or Courant–Fischer–Weyl min-max principle, is a result that gives a variational characterization of eigenvalues of compact Hermitian operators on Hilbert spaces.”

**Sources:**

- Richard Courant and David Hilbert, Methods of Mathematical Physics, Vol. 1, Interscience (1953)

### Weyl's inequality bounds perturbed Hermitian eigenvalues directly via min-max

**Remember:** Intersecting trial subspaces in Courant–Fischer immediately bounds every eigenvalue shift of A + E by ‖E‖.

*True by definition.* Rank \#3155. MSC 49R05 (Variational methods for eigenvalues of operators), 15A42, 47B06. arXiv math.SP, math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Weyl's inequality compares the ordered eigenvalues of two Hermitian operators A and B with those of their sum A + B: λ<sub>i+j−1</sub>(A + B) ≤ λ<sub>i</sub>(A) + λ<sub>j</sub>(B) (and \|λ<sub>k</sub>(A + E) − λ<sub>k</sub>(A)\| ≤ ‖E‖).

**Problem.** Perturbing a Hermitian matrix or compact self-adjoint operator by E shifts every eigenvalue by at most the operator norm ‖E‖, making eigenvalues 1-Lipschitz in operator norm.

**How the definition helps.** Intersecting the two subspaces achieving Courant–Fischer bounds for A and B produces a nonzero vector where the Rayleigh quotients add directly; the hard work is matching subspace dimensions cleanly so the intersection is nontrivial (our own).

**Wikipedia:** [Weyl's inequality](https://en.wikipedia.org/wiki/Weyl%27s_inequality). It says: “Weyl's inequality is a theorem about the changes to eigenvalues of a Hermitian matrix that is perturbed.”

**Sources:**

- Horn and Johnson, Matrix Analysis (2013)

### Rayleigh–Ritz subspace compression yields guaranteed upper bounds on eigenvalues

**Remember:** Compressing a self-adjoint operator to a k-dim trial space gives Ritz upper bounds on the lowest eigenvalues.

*True by definition.* Rank \#5713. MSC 49R05 (Variational methods for eigenvalues of operators), 65F15, 34L16. arXiv math.NA, math.SP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Rayleigh–Ritz method compresses a self-adjoint operator A onto a finite-dimensional trial subspace V<sub>m</sub> by forming the projected matrix P<sub>V<sub>m</sub></sub> A P<sub>V<sub>m</sub></sub> and computing its eigenvalues (Ritz values).

**Problem.** By the Courant–Fischer min-max principle, the i-th Ritz value monotonically bounds the i-th true eigenvalue from above and decreases as V<sub>m</sub> is enlarged.

**How the definition helps.** Minimizing the Rayleigh quotient over a smaller trial space V<sub>m</sub> ⊂ H can only raise the min-max value, guaranteeing one-sided error bounds automatically; the hard work is proving eigenvector approximation error squares the eigenvalue error (our own).

**Wikipedia:** [Rayleigh–Ritz method](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Ritz_method). It says: “In this method, an infinite-dimensional linear operator is approximated by a finite-dimensional compression, enabling the use of a numerical eigenvalue algorithm.”

**Sources:**

- Parlett, The Symmetric Eigenvalue Problem (1998)

### Hellmann–Feynman drops eigenfunction drift when differentiating eigenvalues

**Remember:** Stationarity of the Rayleigh quotient at normalized modes gives dE/dλ = ⟨ψ, (∂H/∂λ)ψ⟩ with no ∂ψ/∂λ term.

*True by definition.* Rank \#3359. MSC 49R05 (Variational methods for eigenvalues of operators), 81Q15. arXiv math.SP, quant-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a smoothly parameterized self-adjoint operator H(λ) with normalized eigenstate H(λ)ψ(λ) = E(λ)ψ(λ), the Hellmann–Feynman formula states dE/dλ = ⟨ψ(λ), (∂H/∂λ) ψ(λ)⟩.

**Problem.** First-order eigenvalue sensitivity depends solely on the expectation of the operator derivative, letting molecular forces be computed without differentiating wavefunctions.

**How the definition helps.** Differentiating E(λ) = ⟨ψ, Hψ⟩ produces ⟨ψ′, Hψ⟩ + ⟨ψ, Hψ′⟩ = E · d⟨ψ, ψ⟩/dλ = 0 automatically by unit normalization and self-adjointness; the hard work is extending the identity to degenerate eigenvalues via directional projections (our own).

**Wikipedia:** [Hellmann–Feynman theorem](https://en.wikipedia.org/wiki/Hellmann%E2%80%93Feynman_theorem). It says: “the Hellmann–Feynman theorem relates the derivative of the total energy with respect to a parameter to the expectation value of the derivative of the Hamiltonian with respect to that same parameter.”

**Sources:**

- Feynman, Forces in Molecules (1939)

### Dirichlet boundary clamping turns drum modes into a discrete variational spectrum

**Remember:** Zero boundary data on bounded Ω make the inverse Dirichlet Laplacian compact, giving discrete positive modes.

*Makes the theorem clean to state or prove.* Rank \#1689. MSC 49R05 (Variational methods for eigenvalues of operators), 35P15. arXiv math.SP, math.AP. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Dirichlet eigenvalue λ of a bounded domain Ω solves −Δu = λu in Ω with u = 0 on ∂Ω, equivalently a critical value of the Rayleigh quotient ∫\|∇u\|² / ∫u² on H<sub>0</sub>¹(Ω).

**Problem.** Every bounded open domain Ω has a strictly positive discrete sequence of Dirichlet eigenvalues 0 &lt; λ<sub>1</sub> &lt; λ<sub>2</sub> ≤ ... → ∞ with an L²-orthonormal eigenbasis, monotone under domain inclusion.

**How the definition helps.** Clamping u = 0 on ∂Ω makes the inclusion H<sub>0</sub>¹(Ω) ↪︎ L²(Ω) compact by Rellich–Kondrachov and strictly positive by Poincaré's inequality, giving discrete variational eigenvalues immediately; the hard work is proving the compact embedding and uniqueness of the positive first mode (our own).

**Wikipedia:** [Dirichlet eigenvalue](https://en.wikipedia.org/wiki/Dirichlet_eigenvalue). It says: “the Dirichlet eigenvalues are the fundamental modes of vibration of an idealized drum with a given shape.”

**Sources:**

- Henrot, Extremum Problems for Eigenvalues of Elliptic Operators (2006)

### Continuous action symmetries yield conservation laws automatically

**Remember:** Any continuous symmetry leaving the action invariant forces its boundary Noether charge to stay constant.

*Makes the theorem clean to state or prove.* Rank \#656. MSC 49S05 (Variational principles of physics), 49K05, 70H33. arXiv math-ph, math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A continuous variational symmetry is a smooth one-parameter family of coordinate and time transformations that leaves the action integral ∫ L dt invariant up to a boundary term. Its infinitesimal generator describes how paths shift to first order.

**Problem.** Every continuous differentiable symmetry of the action produces an explicit quantity conserved along every solution of the Euler–Lagrange equations (Noether's theorem).

**How the definition helps.** Evaluating the first variation along the symmetry generator gives zero by invariance, while the interior Euler–Lagrange term vanishes on extremals (our own). Only the boundary term survives, forcing the Noether charge p·δq − H·δt to be constant in time (our own).

**Wikipedia:** [Noether's theorem](https://en.wikipedia.org/wiki/Noether%27s_theorem). It says: “Noether's theorem states that every continuous symmetry of the action of a physical system with conservative forces has a corresponding conservation law.”

**Sources:**

- Emmy Noether, Invariante Variationsprobleme, Nachr. Ges. Wiss. Göttingen (1918), 235–257

### Maximum entropy derives canonical statistical distributions in one Lagrange step

**Remember:** Maximizing −∑ p<sub>i</sub> log p<sub>i</sub> under moment constraints yields the Boltzmann–Gibbs exponential family in one step.

*Makes the theorem clean to state or prove.* Rank \#2824. MSC 49S05 (Variational principles of physics), 82B03, 94A17. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Jaynes's principle of maximum entropy selects the probability distribution p maximizing Shannon entropy H(p) = −∑ p<sub>i</sub> log p<sub>i</sub> subject to normalization and prescribed moment expectations ∑ p<sub>i</sub> f<sub>k</sub>(x<sub>i</sub>) = c<sub>k</sub>.

**Problem.** The unique entropy-maximizing distribution under linear moment constraints is the exponential family p<sub>i</sub> ∝ exp(−∑ λ<sub>k</sub> f<sub>k</sub>(x<sub>i</sub>)), recovering the Boltzmann–Gibbs canonical ensemble immediately.

**How the definition helps.** Strict concavity of −p log p makes first-order Lagrange stationarity −1 − log p<sub>i</sub> − ∑ λ<sub>k</sub> f<sub>k</sub>(x<sub>i</sub>) = 0 globally sufficient and solvable in one line for p<sub>i</sub>; the hard work is proving existence of multipliers λ<sub>k</sub> via the convex dual log-partition function (our own).

**Wikipedia:** [Principle of maximum entropy](https://en.wikipedia.org/wiki/Principle_of_maximum_entropy). It says: “The principle of maximum entropy states that, among all probability distributions consistent with a given set of constraints (such as normalization or specified expectation values), the distribution that maximizes Shannon entropy should be selected.”

**Sources:**

- Jaynes, Information Theory and Statistical Mechanics (1957)

### Minimum total potential energy characterizes stable elastic equilibria

**Remember:** Minimizing stored elastic energy minus external work yields equilibrium PDEs and finite-element convergence.

*Makes the theorem clean to state or prove.* Rank \#6383. MSC 49S05 (Variational principles of physics), 74G65. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total potential energy Π(u) of a conservative elastic body is its internal strain energy U(u) minus the work W(u) of external body and traction forces over kinematically admissible displacements u.

**Problem.** A displacement field is a stable static equilibrium of a linear-elastic body if and only if it minimizes the total potential energy Π(u), automatically guaranteeing convergence of Ritz–Galerkin finite elements.

**How the definition helps.** Equilibrium PDEs and natural traction boundary conditions both emerge from δΠ = 0 while positive-definite strain energy makes every minimizer stable; the hard work is establishing coercivity via Korn's inequality in three-dimensional elasticity (our own).

**Wikipedia:** [Minimum total potential energy principle](https://en.wikipedia.org/wiki/Minimum_total_potential_energy_principle). It says: “It dictates that at low temperatures a structure or body shall deform or displace to a position that (locally) minimizes the total potential energy”

**Sources:**

- Ciarlet, Mathematical Elasticity I (1988)

### Castigliano's energy derivative extracts elastic displacements directly from loads

**Remember:** Writing linear-elastic strain energy U(P) in applied loads makes the displacement under load P<sub>i</sub> equal ∂U/∂P<sub>i</sub>.

*True by definition.* Rank \#6748. MSC 49S05 (Variational principles of physics), 74B05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Castigliano's theorem expresses the strain energy (or complementary energy) U of a linear-elastic structure as a function of generalized external loads P<sub>1</sub>, ..., P<sub>m</sub> and takes its partial derivative ∂U/∂P<sub>i</sub>.

**Problem.** In any linearly elastic structure with fixed supports, the displacement δ<sub>i</sub> in the direction of applied force P<sub>i</sub> equals ∂U/∂P<sub>i</sub>, solving statically indeterminate trusses directly.

**How the definition helps.** Legendre duality between displacements and forces makes force-differentiation of complementary energy recover displacement automatically (the envelope theorem for elastic equilibria); the hard work is writing internal member stresses statically in terms of redundant forces (our own).

**Wikipedia:** [Castigliano's method](https://en.wikipedia.org/wiki/Castigliano%27s_method). It says: “Castigliano's method, named after Carlo Alberto Castigliano, is a method for determining the displacements of a linear-elastic system based on the partial derivatives of the energy.”

**Sources:**

- Timoshenko and Goodier, Theory of Elasticity (1970)

### Γ-convergence preserves cluster points of minimizers

**Remember:** Pairing a liminf bound along all xₙ → x with one recovery sequence makes limits of minimizers minimize the limit.

*Rules out counterexamples.* Rank \#7674. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation), 74Q05, 80M40. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Costs Fₙ Γ-converge to F on a metric space if, at every x, each sequence xₙ → x has liminfₙ Fₙ(xₙ) ≥ F(x), and some sequence xₙ → x has Fₙ(xₙ) → F(x). The tests use moving points xₙ, not only the fixed point x.

**Problem.** If costs Γ-converge on a metric space, every cluster point of their minimizers minimizes the limit cost.

**How the definition helps.** At a cluster point x of minimizers, the lower bound gives F(x) ≤ the lower limit of the minima, and a recovery sequence for any y bounds that limit by F(y) (our own). Pointwise convergence is not enough: take the cost x on \[0, 1\], set to −1 only at 1 − 1/n (our own). Its minimizers tend to 1, but the pointwise limit x is minimized at 0 (our own).

**Wikipedia:** [Γ-convergence](https://en.wikipedia.org/wiki/%CE%93-convergence). It says: “then every cluster point of the sequence xₙ is a minimizer of F.”

**Sources:** none listed.

### Quasiconvexity characterizes weak lower semicontinuity of vector integrals

**Remember:** Asking affine maps to minimize ∫f(A + ∇φ) on balls is both necessary and sufficient for weak lower semicontinuity.

*Makes the theorem clean to state or prove.* Rank \#7607. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation), 35A15, 35J50. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on m×d matrices is quasiconvex if the average of f(A + ∇φ) over the unit ball is at least f(A). This must hold for every matrix A and every Lipschitz map φ that vanishes on the boundary of the ball. So the affine map x ↦ Ax has the least energy among maps with its boundary values.

**Problem.** Let f be continuous with 0 ≤ f(A) ≤ C(1 + \|A\|ᵖ) for some p &gt; 1. Then u ↦ ∫f(∇u) is weakly lower semicontinuous on W¹,ᵖ(Ω, ℝᵐ) exactly when f is quasiconvex, and with coercivity it then has minimizers.

**How the definition helps.** Necessity is almost the definition: Ax + φ(kx)/k, with φ periodic, converges weakly to Ax, so lower semicontinuity forces the averaged inequality (our own). Sufficiency carries the work: Acerbi and Fusco compare uₖ with affine maps on small cubes after a Lipschitz truncation (our own). When m = 1 or d = 1, quasiconvexity is ordinary convexity, which recovers Tonelli's theorem (our own).

**Wikipedia:** [Quasiconvexity (calculus of variations)](https://en.wikipedia.org/wiki/Quasiconvexity_%28calculus_of_variations%29). It says: “Under certain growth condition of the integrand, the sequential weakly lower semi-continuity (swlsc) of an integral functional in an appropriate Sobolev space is equivalent to the quasiconvexity of the integrand.”

**Sources:**

- [C. B. Morrey, Quasi-convexity and the lower semicontinuity of multiple integrals, Pacific J. Math. 2 (1952) 25–53](https://doi.org/10.2140/pjm.1952.2.25)
- [E. Acerbi and N. Fusco, Semicontinuity problems in the calculus of variations, Arch. Ration. Mech. Anal. 86 (1984) 125–145](https://doi.org/10.1007/BF00275731)

### Conformal Dirichlet energy solves Plateau's minimal surface problem

**Remember:** Minimizing Dirichlet energy instead of area yields a conformal minimal disk spanning any Jordan curve.

*Makes the theorem clean to state or prove.* Rank \#4722. MSC 49J10 (Existence theories for free problems in two or more independent variables), 49Q05, 53A10. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Plateau's problem asks for a surface of least area spanning a given closed boundary curve Γ in ℝ³. Replacing the degenerate area functional by the quadratic Dirichlet energy over disk maps removes reparameterization invariance.

**Problem.** Every rectifiable Jordan curve in ℝ³ bounds a disk-type minimal surface minimizing area.

**How the definition helps.** Area is bounded by Dirichlet energy with equality at conformal maps, so minimizing Dirichlet energy over boundary-monotonic disk maps yields a harmonic conformal minimizer; the hard work is Courant–Lebesgue equicontinuity on the boundary circle (our own).

**Wikipedia:** [Plateau's problem](https://en.wikipedia.org/wiki/Plateau%27s_problem). It says: “Plateau's problem is to show the existence of a minimal surface with a given boundary.”

**Sources:**

- Courant, Dirichlet's Principle, Conformal Mapping, and Minimal Surfaces (1950)

### Compact quasiconvex-quasiconcave games satisfy exact minimax equality

**Remember:** Compactness plus quasiconvexity in x and quasiconcavity in y forces max<sub>x</sub> min<sub>y</sub> f(x,y) to equal min<sub>y</sub> max<sub>x</sub> f(x,y).

*Rules out counterexamples.* Rank \#2282. MSC 49J35 (Existence of solutions for minimax problems), 91A05. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A minimax theorem gives topological and convexity hypotheses on sets X, Y and a payoff f(x, y) guaranteeing that max<sub>x∈X</sub> min<sub>y∈Y</sub> f(x, y) = min<sub>y∈Y</sub> max<sub>x∈X</sub> f(x, y), closing the always-true max–min inequality.

**Problem.** In Sion's minimax theorem, if X is compact convex, Y is convex, and f is upper semicontinuous quasiconcave in x and lower semicontinuous quasiconvex in y, then minimax equality holds.

**How the definition helps.** Quasiconvex sublevel sets have the finite intersection property via KKM or separation arguments, collapsing the duality gap without requiring linearity; the hard work is proving finite intersections of compact level sets stay nonempty (our own).

**Wikipedia:** [Minimax theorem](https://en.wikipedia.org/wiki/Minimax_theorem). It says: “It is always true that the left-hand side is at most the right-hand side (max–min inequality) but equality only holds under certain conditions identified by minimax theorems.”

**Sources:**

- Sion, On General Minimax Theorems (1958)

### Weak PDE formulations make elliptic control-to-state maps bounded bijections

**Remember:** Testing a PDE against Sobolev functions turns a coercive elliptic state equation into a Hilbert bijection.

*Makes the theorem clean to state or prove.* Rank \#5285. MSC 49J20 (Existence theories for optimal control problems involving partial differential equations), 35J25. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak formulation replaces a pointwise PDE Lu = f by the integral identity a(u, v) = ⟨f, v⟩ for all test functions v in a Hilbert space V, where a is a continuous coercive bilinear form.

**Problem.** By the Lax–Milgram theorem, every continuous coercive elliptic state equation admits a unique continuous control-to-state map, yielding optimal PDE controls on convex closed control sets.

**How the definition helps.** Coercivity and continuity make the state operator an isomorphism by Lax–Milgram, so substituting u = S(g) reduces PDE optimal control to convex minimization on a Hilbert space; the hard work is proving the bilinear form satisfies a Poincaré or Gårding coercivity bound (our own).

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “The Lax–Milgram theorem, named after Peter Lax and Arthur Milgram who proved it in 1954, provides weak formulations for certain systems on Hilbert spaces.”

**Sources:**

- Lions, Optimal Control of Systems Governed by Partial Differential Equations (1971)

### Polyconvexity yields elastic minimizers despite infinite compression energy

**Remember:** Polyconvex energies are convex in matrix minors, passing to weak limits to guarantee hyperelastic minimizers.

*Makes the theorem clean to state or prove.* Rank \#7964. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation), 74B20, 35A15. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A stored energy W on 3×3 matrices is polyconvex if W(F) = g(F, cof F, det F) for a convex g, possibly +∞. Here cof F is the cofactor matrix. Convexity is asked only in these minors, which pass to weak limits, so W may blow up as det F decreases to 0.

**Problem.** Let W be polyconvex, equal to +∞ when det F ≤ 0, and coercive in F, cof F and det F with suitable powers. Then ∫W(∇u) has a minimizer for given boundary values, and det ∇u &gt; 0 almost everywhere.

**How the definition helps.** The minors of ∇u are null Lagrangians, so with these exponents they converge weakly along a minimizing sequence (our own). A convex function of the minors is then weakly lower semicontinuous, and the direct method gives a minimizer (our own). The general quasiconvexity theorem does not apply, because it needs a finite W with p-growth (our own).

**Wikipedia:** [Polyconvex function](https://en.wikipedia.org/wiki/Polyconvex_function). It says: “This led Ball to define the more restrictive notion of polyconvexity to prove the existence of energy minimizers in nonlinear elasticity.”

**Sources:**

- [J. M. Ball, Convexity conditions and existence theorems in nonlinear elasticity, Arch. Ration. Mech. Anal. 63 (1977) 337–403](https://doi.org/10.1007/BF00279992)

### Fenchel–Young equality makes subgradient inversion symmetric

**Remember:** Writing p ∈ ∂f(x) as f(x) + f\*(p) = ⟨p, x⟩ is symmetric in (f, x) and (f\*, p), inverting ∂f into ∂f\*.

*True by definition.* Rank \#10552. MSC 49J52 (Nonsmooth analysis), 52A41. arXiv math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let f be a proper closed convex function on ℝⁿ, with conjugate f⁎(p) = sup over z of ⟨p,z⟩ − f(z). A subgradient of f at a point x where f is finite is a vector p with f(z) ≥ f(x) + ⟨p, z − x⟩ for all z. Equivalently, x attains the supremum defining f⁎(p), so f(x) + f⁎(p) = ⟨p,x⟩.

**Problem.** A vector p is a subgradient of f at x exactly when x is a subgradient of f⁎ at p.

**How the definition helps.** The equality f(x) + f⁎(p) = ⟨p,x⟩ is symmetric in the pairs (f, x) and (f⁎, p) once f⁎⁎ = f (our own). The biconjugate theorem gives f⁎⁎ = f for proper closed convex f, so the same test for f⁎ at p reads the same equality (our own).

**Wikipedia:** [Convex conjugate](https://en.wikipedia.org/wiki/Convex_conjugate). It says: “Furthermore, the equality holds only when p ∈ ∂f(x), where ∂f(x) is the subgradient.”

**Sources:** none listed.

### Proximal maps are firmly nonexpansive by subgradient monotonicity

**Remember:** Sending x to argmin(f(p) + ‖p − x‖²/2) puts x − P(x) in ∂f(P(x)), making P firmly nonexpansive in one line.

*True by definition.* Rank \#8089. MSC 49J52 (Nonsmooth analysis). arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The proximal map P of a function f sends x to the minimizer p = P(x) of f(p) + ‖p − x‖²/2. Equivalently, x − p is a subgradient of f at p: f(z) ≥ f(p) + ⟨x − p, z − p⟩ for all z.

**Problem.** Let f be convex on Euclidean space, finite somewhere, never −∞, and have closed sublevel sets. Its proximal map P satisfies ‖P(x) − P(y)‖² ≤ ⟨P(x) − P(y), x − y⟩.

**How the definition helps.** Apply the subgradient inequality at p = P(x) with z = q = P(y), and at q with z = p (our own). Adding the two gives ⟨(x − p) − (y − q), p − q⟩ ≥ 0, and rearranging gives the bound (our own).

**Paper or page:** [Optimization with First Order Algorithms](https://arxiv.org/abs/2410.19506v1). It says: “In particular, these two operators are nonexpansive (1-Lipschitz).”

**Sources:** none listed.

### The obstacle problem converts a free-boundary PDE into convex minimization

**Remember:** Minimizing Dirichlet energy over u ≥ φ solves the free-boundary obstacle PDE as a convex variational inequality.

*Makes the theorem clean to state or prove.* Rank \#2870. MSC 49J40 (Variational inequalities), 35R35, 58E35. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The obstacle problem minimizes the Dirichlet energy ½∫\_Ω \|∇u\|² dx over Sobolev functions u with fixed boundary values constrained to lie above an obstacle φ(x). Its solution splits Ω into a contact set {u = φ} and a non-contact harmonic region {u &gt; φ}.

**Problem.** The constrained Dirichlet functional has a unique minimizer satisfying the elliptic variational inequality ∫\_Ω ∇u · ∇(v − u) dx ≥ 0 for all admissible v ≥ φ.

**How the definition helps.** The constraint u ≥ φ defines a nonempty closed convex subset of H¹(Ω), so Stampacchia's projection theorem delivers existence and uniqueness immediately without parametrizing the unknown free boundary; the hard work is proving C<sup>1,1</sup> regularity across the free boundary (our own).

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “The mathematical formulation of the problem is to seek minimizers of the Dirichlet energy functional, in some domains D where the functions u represent the vertical displacement of the membrane.”

**Sources:**

- Kinderlehrer and Stampacchia, An Introduction to Variational Inequalities and Their Applications (1980)

### Differential inclusions close reachable ODE sets via convex velocity sets

**Remember:** Replacing x′ = f(t,x,u) by x′ ∈ F(t,x) with convex compact sets F makes reachable trajectories closed and optimal.

*Makes the theorem clean to state or prove.* Rank \#6056. MSC 49J15 (Existence theories for optimal control problems involving ordinary differential equations), 34A60. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differential inclusion replaces a controlled ODE x′(t) = f(t, x(t), u(t)) by the set-valued relation x′(t) ∈ F(t, x(t)), where F(t, x) is the set of admissible velocities.

**Problem.** When F(t, x) is nonempty, compact, convex, and upper semicontinuous with linear growth, the set of solutions is compact and an optimal trajectory exists.

**How the definition helps.** Weak limits of derivatives stay inside convex closed velocity sets by Mazur's lemma, directly proving Filippov's existence theorem without tracking rapidly oscillating controls; the hard work is measurable selection to recover a concrete control u(t) (our own).

**Wikipedia:** [Differential inclusion](https://en.wikipedia.org/wiki/Differential_inclusion). It says: “differential inclusions are a generalization of the concept of ordinary differential equation of the form dxdt(t)∈F(t,x(t)), where F is a multivalued map”

**Sources:**

- Aubin and Cellina, Differential Inclusions (1984)

### Clarke moving difference quotients detect nonsmooth minima

**Remember:** Letting the base point y → x move in limsup (f(y+hv) − f(y))/h defines Clarke subgradients where 0 lies at minima.

*Rules out counterexamples.* Rank \#12323. MSC 49J52 (Nonsmooth analysis). arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For locally Lipschitz f on ℝⁿ, the Clarke directional derivative f°(x,v) = limsup (f(y + hv) − f(y))/h over y → x and h ↓ 0 lets the base point move as well as the step. A Clarke subgradient at x is a vector p with ⟨p,v⟩ ≤ f°(x,v) for every v.

**Problem.** Let f be locally Lipschitz on Euclidean space, so nearby changes in value are at most a constant times distance. At each local minimum, zero is a Clarke subgradient, even where an ordinary directional derivative fails to exist.

**How the definition helps.** Taking y = x at a local minimum gives nonnegative quotients for small steps, so f°(x,v) ≥ 0 for every v and zero is a subgradient (our own). The function with f(0) = 0 and f(x) = \|x\|(2 + sin(log \|x\|)) elsewhere is locally Lipschitz, but its one-sided quotient at 0 oscillates (our own).

**Wikipedia:** [Clarke generalized derivative](https://en.wikipedia.org/wiki/Clarke_generalized_derivative). It says: “f°(x, v) = limsup\[y → x, h ↓ 0\] (f(y + hv) − f(y))/h,”

**Sources:**

- [Frank H. Clarke, Generalized gradients and applications (1975)](https://doi.org/10.1090/s0002-9947-1975-0367131-6)

### Tangent cones linearize nonconvex constraints for first-order optimality

**Remember:** Limiting secant rays into closed C form a tangent cone where ⟨∇f(x), v⟩ ≥ 0 at every local minimum.

*Makes the theorem clean to state or prove.* Rank \#4330. MSC 49J53 (Set-valued and variational analysis), 49K27. arXiv math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Bouligand (contingent) tangent cone T<sub>C</sub>(x) of a set C at x consists of all limit vectors v = lim (x<sub>k</sub> − x)/t<sub>k</sub> with x<sub>k</sub> ∈ C and t<sub>k</sub> ↓ 0, extending tangent spaces to corners and singularities.

**Problem.** At any local minimizer x of a smooth function f over an arbitrary closed set C, the directional derivative satisfies ⟨∇f(x), v⟩ ≥ 0 for every v ∈ T<sub>C</sub>(x).

**How the definition helps.** Dividing f(x<sub>k</sub>) − f(x) ≥ 0 by t<sub>k</sub> and passing to the limit along any tangent sequence immediately gives the variational inequality on T<sub>C</sub>(x); the hard work is matching T<sub>C</sub>(x) with linearized constraint gradients via a constraint qualification (our own).

**Wikipedia:** [Tangent cone](https://en.wikipedia.org/wiki/Tangent_cone). It says: “the tangent cone is a generalization of the notion of the tangent space (applied to manifolds in the usual differential geometry setting) to irregular surfaces, that may contain singularities such as angular corners.”

**Sources:**

- Rockafellar and Wets, Variational Analysis (1998)

### Steep Moreau envelopes smooth weakly convex functions

**Remember:** Infimal convolution with ρ‖y − x‖²/2 overrides downward curvature m &lt; ρ, turning nonsmooth f into a C¹ envelope.

*Makes the theorem clean to state or prove.* Rank \#10403. MSC 49J52 (Nonsmooth analysis), 90C26. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For m ≥ 0, a function f on ℝⁿ is m-weakly convex if f(x) + m‖x‖²/2 is convex, so it bends downward by at most m. Its Moreau envelope with parameter ρ &gt; 0 at x is the infimum over y of the inner cost f(y) + ρ‖y − x‖²/2.

**Problem.** Let f be proper, closed and m-weakly convex on ℝⁿ, with ρ &gt; m. For every x the inner cost has a unique minimizer y, and the Moreau envelope is continuously differentiable with gradient ρ(x − y).

**How the definition helps.** Because ρ &gt; m, the inner cost is proper, closed and strongly convex in y, so it has a unique minimizer y for every x (our own). The Moreau envelope differentiability theorem then gives the gradient ρ(x − y) and its continuity.

**Paper or page:** [A Proximal Descent Method for Minimizing Weakly Convex Optimization](https://arxiv.org/abs/2509.02804v1). It says: “the Moreau envelope fᵨ is continuously differentiable with gradient given by ∇fᵨ(x) = ρ(x − x̂),”

**Sources:**

- [Feng-Yi Liao, Yang Zheng, A Proximal Descent Method for Minimizing Weakly Convex Optimization, arXiv:2509.02804v1 (2025)](https://arxiv.org/abs/2509.02804v1)
- [J. J. Moreau, Proximité et dualité dans un espace hilbertien, Bulletin de la Société Mathématique de France (1965)](https://doi.org/10.24033/bsmf.1625)

### Young measures attain the infimum for oscillating sequences

**Remember:** Recording the local limit law νₓ of fast oscillations gives a relaxed minimizer when no curve attains the infimum.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8611. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation), 28A33. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Young measure is a measurable family of probability measures νₓ on ℝ, one for each x in \[0,1\]. A uniformly bounded sequence of functions fₙ on \[0,1\] generates it if νₓ records the limiting distribution of the values of fₙ near x. Precisely, for every continuous F on ℝ, F(fₙ) converges weak-\* in L∞ to x ↦ ∫F(t) dνₓ(t) (our own).

**Problem.** For absolutely continuous u on \[0,1\] with zero endpoints, the Bolza energy ∫((u′² − 1)² + u²) dx has infimum zero, attained by no admissible function. The relaxed problem, which averages the cost of u′ over a Young measure, attains zero at u = 0 with νₓ = ½δ₋₁ + ½δ₁ for every x (our own).

**How the definition helps.** Zigzags with slopes ±1 for equal times and shrinking periods tend to 0 uniformly and generate this distribution (our own). Both slopes have zero cost, so the averaged derivative cost vanishes. An ordinary minimizer would need u = 0 and \|u′\| = 1 almost everywhere at once (our own).

**Wikipedia:** [Young measure](https://en.wikipedia.org/wiki/Young_measure). It says: “This captures the essential features of all minimizing sequences to this problem, namely, their derivatives u′ₖ(x) will tend to concentrate along the minima {−1, 1} of the integrand”

**Sources:**

- [L. C. Young, Generalized surfaces in the calculus of variations, Annals of Mathematics 43 (1942) 84ff.](https://doi.org/10.2307/1968882)

### Two-stage stochastic programming preserves convexity across random recourse

**Remember:** Averaging optimal recourse costs over scenarios yields a convex first-stage problem with optimal policies.

*Makes the theorem clean to state or prove.* Rank \#9076. MSC 49J55 (Existence of optimal solutions to problems involving randomness), 90C15. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A two-stage stochastic program chooses a non-anticipative first-stage decision x before uncertainty ξ is realized, minimizing cᵀx + E\[Q(x, ξ)\] where Q(x, ξ) is the optimal second-stage recourse cost.

**Problem.** When second-stage recourse is a linear or convex program with complete recourse, the expected recourse function E\[Q(x, ξ)\] is convex and lower semicontinuous in x, guaranteeing existence on compact feasible sets.

**How the definition helps.** Optimal value functions of linear constraints are convex in the right-hand side and averaging preserves convexity, making the first-stage problem standard convex optimization; the hard work is evaluating or sampling high-dimensional expectations accurately (our own).

**Wikipedia:** [Stochastic programming](https://en.wikipedia.org/wiki/Stochastic_programming). It says: “A stochastic program is an optimization problem in which some or all problem parameters are uncertain, but follow known probability distributions.”

**Sources:**

- Shapiro, Dentcheva, and Ruszczyński, Lectures on Stochastic Programming (2009)

### Variational inequalities turn Brouwer into Hartman–Stampacchia

**Remember:** Solutions of ⟨F(x), y − x⟩ ≥ 0 on compact convex K are fixed points of P<sub>K</sub>(x − F(x)), so Brouwer proves existence.

*True by definition.* Rank \#10544. MSC 49J40 (Variational inequalities), 35J86. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let K be a compact convex set in ℝⁿ and F a continuous map from K to ℝⁿ. A solution of the variational inequality is a point x of K with ⟨F(x), y − x⟩ ≥ 0 for all y in K.

**Problem.** Let K be a nonempty compact convex set in ℝⁿ. For every continuous map F from K to ℝⁿ, the variational inequality of F on K has a solution.

**How the definition helps.** The solutions are exactly the fixed points of the continuous self-map x ↦ P(x − F(x)) of K, with P the nearest-point projection onto K (our own). So the theorem is Brouwer's fixed point theorem for this map (our own). The equivalence is the obtuse-angle property of the projection (our own). That property says that P(z) = x exactly when ⟨z − x, y − x⟩ ≤ 0 for all y in K (our own).

**Paper or page:** [The Hartman-Stampacchia Theorem and the Maximum Displacements of Nonvanishing Continuous Vector-Valued Functions](https://arxiv.org/abs/2502.00746v1). It says: “Let K ⊂ ℝⁿ be a nonempty compact convex set and let f: K → ℝⁿ be a continuous vector-valued function. Then, there exists a point x̄ ∈ K such that ⟨f(x̄), y − x̄⟩ ≥ 0”

**Sources:**

- [P. Hartman and G. Stampacchia, On some non-linear elliptic differential-functional equations, Acta Math. 115 (1966) 271–310](https://doi.org/10.1007/BF02392210)

### Minty's dual inequality makes monotone solution sets convex

**Remember:** Swapping F(x) for F(y) in ⟨F(y), y − x⟩ ≥ 0 turns solutions into an intersection of closed half-spaces in x.

*True by definition.* Rank \#11613. MSC 49J40 (Variational inequalities). arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let C be a closed convex subset of a real Hilbert space and F map C into that space. The usual variational inequality asks for x ∈ C with ⟨F(x), y − x⟩ ≥ 0 for all y ∈ C. The Minty form asks for x ∈ C with ⟨F(y), y − x⟩ ≥ 0 for all y ∈ C instead.

**Problem.** For continuous monotone F on a closed convex set, the solutions of the usual inequality form a closed convex set. Monotonicity means ⟨F(y) − F(x), y − x⟩ ≥ 0.

**How the definition helps.** For fixed y the Minty condition is a closed half-space in x, so the Minty solution set is closed and convex. By Minty's lemma, continuous monotone F gives both forms the same solutions, so the usual set equals the Minty set. Monotonicity gives one direction (our own). For the other, move y along the segment toward x and use continuity (our own).

**Paper or page:** [An inertial proximal splitting algorithm for hierarchical bilevel equilibria in Hilbert spaces](https://arxiv.org/abs/2502.20999v1). It says: “If f is monotone, then every solution of (EP) is also a solution of (DEP).”

**Sources:** none listed.

### Relaxed controls convexify dynamics by averaging action measures

**Remember:** Replacing each instant's action by a probability measure embeds ordinary controls and closes fast-switching limits.

*True by definition.* Rank \#12151. MSC 49J15 (Existence theories for optimal control problems involving ordinary differential equations). arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An ordinary control picks one action, measurably, at each time. A relaxed control picks a probability distribution on actions at each time, measurably in time. It uses the average velocity and running cost under that distribution, so a point mass at one action gives back an ordinary control.

**Problem.** Every ordinary control has a relaxed form with the same trajectory and cost. Thus the relaxed infimum is no greater than the ordinary infimum.

**How the definition helps.** A point mass averages to its single action's velocity and cost, so the relaxed control has the same trajectory and cost. The reverse inequality needs approximation of relaxed controls by ordinary ones under further hypotheses (our own).

**Paper or page:** [Lagrangian, Eulerian and Kantorovich formulations of multi-agent optimal control problems: Equivalence and Gamma-convergence](https://arxiv.org/abs/2011.07117). It says: “In particular Vᴿᴸ(X₀) ≤ Vᴸ(X₀).”

**Sources:**

- [Lagrangian, Eulerian and Kantorovich formulations of multi-agent optimal control problems: Equivalence and Gamma-convergence](https://arxiv.org/abs/2011.07117)

### Mosco convergence preserves nearest-point projections

**Remember:** Mixing weak closedness with strong recovery defines Mosco set limits, making Hilbert projections converge in norm.

*Makes the theorem clean to state or prove.* Rank \#11962. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation), 49J53. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Closed convex sets Cₙ in a Hilbert space Mosco-converge to C if weak limits stay inside C and every point of C can be reached in norm. Precisely, whenever xₖ ∈ Cₙₖ for increasing nₖ converges weakly, its limit lies in C, and every x ∈ C is the norm limit of some xₙ ∈ Cₙ.

**Problem.** For nonempty closed convex sets in a Hilbert space, Mosco convergence makes the nearest point to any fixed x converge in norm.

**How the definition helps.** Norm approximation of the nearest point in C bounds the upper limit of the distances, and weak closedness puts every weak cluster point of the projections in C (our own). Weak lower semicontinuity of the norm and uniqueness of the nearest point identify every such limit, and the distances converge (our own). In Hilbert space, weak convergence plus convergence of norms gives norm convergence (our own).

**Paper or page:** [Stability of a class of action functionals depending on convex functions](https://arxiv.org/abs/2106.10908v1). It says: “J<sup>{f</sup><sup>h</sup>}\_\\tau x \\rightarrow J<sup>f\_\\tau</sup> x.”

**Sources:**

- [Umberto Mosco, Convergence of convex sets and of solutions of variational inequalities (1969)](https://doi.org/10.1016/0001-8708(69)90009-7)

### Relative interiors let convex normal cones add

**Remember:** When two convex sets share a relative interior point, their intersection's normal cone equals their sum.

*Rules out counterexamples.* Rank \#12582. MSC 49J53 (Set-valued and variational analysis), 49J52. arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The relative interior of a convex set is its interior within its affine hull, the smallest affine subspace that contains it. At x ∈ C, the normal cone of C is the set of vectors p with ⟨p, y − x⟩ ≤ 0 for all y ∈ C.

**Problem.** Suppose the relative interiors of two convex sets in Euclidean space meet. At every shared point, the normal cone of the intersection equals the sum of their normal cones.

**How the definition helps.** The normal cone of C is the subdifferential of the indicator of C, which is zero on C and +∞ off it (our own). The indicator of the intersection is the sum of the two indicators, so the convex subgradient sum rule gives the formula; that rule needs the relative interiors to meet (our own). Two externally tangent disks fail it: their normal rays at the contact point sum to a line, but the one-point intersection has every vector as a normal (our own).

**Paper or page:** [Approximate optimality conditions and sensitivity analysis in nearly convex optimization](https://arxiv.org/abs/2410.04710v1). It says: “If ri Ω₁ ∩ ri Ω₂ ≠ ∅, then for each x̄ ∈ Ω₁ ∩ Ω₂”

**Sources:**

- [Approximate optimality conditions and sensitivity analysis in nearly convex optimization](https://arxiv.org/abs/2410.04710v1)

### Global metric slope preserves lower semicontinuity

**Remember:** For geodesic-convex costs, the local descent slope equals the global supremum, so it is lower semicontinuous.

*True by definition.* Rank \#12148. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation). arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a finite function F on a metric space, let q(x,y) = max(0, F(x) − F(y))/d(x,y) be the rate of descent from x to y. The local slope at x is the limsup of q(x,y) as y → x, and the global slope is the supremum of q(x,y) over all y ≠ x. Each slope is zero when no such y exists.

**Problem.** Let F be finite, lower semicontinuous and convex along constant-speed shortest paths, in a space where such a path joins every pair of points. Then the local slope of F is lower semicontinuous.

**How the definition helps.** Convexity along shortest paths makes the local slope equal the global slope, which is the essential preceding result. For each fixed y, q(·,y) is lower semicontinuous when F is (our own). So the global slope, a supremum of these functions of x, is lower semicontinuous (our own).

**Paper or page:** [Stability of a class of action functionals depending on convex functions](https://arxiv.org/abs/2106.10908v1). It says: “\\abs {\\partial f}(x)=\\sup <sub>y\\ne x</sub>\\frac{\\left(f(y)-f(x)-\\frac{\\lambda }{2}{\\mathsf{d}}(y,x)<sup>2\\right</sup>)<sup>-}{{\\mathsf{d}}</sup>(y,x)}.”

**Sources:** none listed.

### The control Hamiltonian turns constrained optimal control into pointwise maximization

**Remember:** Control Hamiltonian H = ⟨p, f(x, u)⟩ − p₀ L turns constrained optimal control into pointwise maximization of H.

*Makes the theorem clean to state or prove.* Rank \#2794. MSC 49K15 (Optimality conditions for problems involving ordinary differential equations), 34H05, 93C15. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For controlled dynamics ẋ = f(x, u) with running cost L(x, u) and controls u(t) ∈ U, the Pontryagin control Hamiltonian is H(x, u, p, p₀) = ⟨p, f(x, u)⟩ − p₀ L(x, u), pairing dynamics with an adjoint costate p.

**Problem.** Along any optimal trajectory (x\*, u\*), there exists a nontrivial adjoint (p(t), p₀) solving ṗ = −∂H/∂x such that u\*(t) maximizes u ↦ H(x\*(t), u, p(t), p₀) over U at almost every time (Pontryagin's maximum principle).

**How the definition helps.** Because U may have boundaries or be discrete, classical smooth variations fail; needle variations perturb u on tiny intervals instead (our own). Propagating a needle spike forward along the linearized flow and pairing with the backward adjoint directly produces the pointwise maximum condition on H (our own).

**Wikipedia:** [Pontryagin's maximum principle](https://en.wikipedia.org/wiki/Pontryagin%27s_maximum_principle). It says: “It states that it is necessary for any optimal control along with the optimal state trajectory to solve the so-called Hamiltonian system, which is a two-point boundary value problem, plus a maximum condition of the control Hamiltonian.”

**Sources:**

- L. S. Pontryagin, V. G. Boltyanskii, R. V. Gamkrelidze, and E. F. Mishchenko, The Mathematical Theory of Optimal Processes, Interscience (1962)

### Danskin's theorem computes exact directional derivatives of max-functions

**Remember:** The directional derivative of max<sub>z∈Z</sub> φ(x,z) equals the max of derivatives over active maximizers.

*Makes the theorem clean to state or prove.* Rank \#10758. MSC 49K35 (Optimality conditions for minimax problems), 49J52. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact index set Z and continuous φ(x, z) differentiable in x, let Z\*(x) be the set of active maximizers attaining f(x) = max<sub>z∈Z</sub> φ(x, z). Danskin's formula expresses f′(x; d) = max<sub>z∈Z\*(x)</sub> ⟨∇<sub>x</sub> φ(x, z), d⟩.

**Problem.** A point x minimizes the worst-case objective max<sub>z∈Z</sub> φ(x, z) only if max<sub>z∈Z\*(x)</sub> ⟨∇<sub>x</sub> φ(x, z), d⟩ ≥ 0 for every feasible direction d, yielding minimax first-order optimality.

**How the definition helps.** Inactive indices z ∉ Z\*(x) stay strictly below the maximum for small steps, so only active maximizers control first-order growth; the hard work is using compactness of Z to ensure maximizing sequences cluster inside Z\*(x) (our own).

**Wikipedia:** [Danskin's theorem](https://en.wikipedia.org/wiki/Danskin%27s_theorem). It says: “Danskin's theorem is a theorem which provides information about the derivatives of a function of the form f(x)=maxz∈Zϕ(x,z).”

**Sources:**

- Danskin, The Theory of Max-Min and Its Application to Weapons Allocation Problems (1967)

### PDE-constrained KKT systems couple state and adjoint equations directly

**Remember:** Adding an adjoint multiplier for the PDE constraint turns optimal control into a coupled KKT PDE system.

*Makes the theorem clean to state or prove.* Rank \#6360. MSC 49K20 (Optimality conditions for problems involving partial differential equations), 49J20. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** PDE-constrained optimization minimizes a tracking and control-cost functional J(y, u) subject to a partial differential equation Dy = u and control bounds, introducing an adjoint state p as the Lagrange multiplier of the PDE.

**Problem.** Every optimal pair (y, u) satisfies a coupled optimality system: the forward state PDE, the backward adjoint PDE, and a variational inequality linking u to p.

**How the definition helps.** Differentiating the Lagrangian with respect to y eliminates the sensitivity dy/du in favor of one adjoint PDE for p, yielding explicit pointwise optimality for u; the hard work is verifying surjectivity of the linearized PDE operator in function spaces (our own).

**Wikipedia:** [PDE-constrained optimization](https://en.wikipedia.org/wiki/PDE-constrained_optimization). It says: “PDE-constrained optimization is a subset of mathematical optimization where at least one of the constraints may be expressed as a partial differential equation.”

**Sources:**

- Tröltzsch, Optimal Control of Partial Differential Equations (2010)

### Transversality conditions pin down free-endpoint Pontryagin costates

**Remember:** Requiring terminal costates to vanish along free state variations closes Pontryagin's boundary conditions.

*Makes the theorem clean to state or prove.* Rank \#6841. MSC 49K15 (Optimality conditions for problems involving ordinary differential equations), 91B62. arXiv math.OC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In finite- or infinite-horizon optimal control without fixed terminal states, the transversality condition specifies the terminal boundary behavior of the costate (shadow price) p(T), such as p(T) = ∇φ(x(T)) or lim<sub>t→∞</sub> p(t)·x(t) = 0.

**Problem.** Along an optimal trajectory with free terminal state, Pontryagin's state-costate equations paired with the transversality condition rule out suboptimal explosive or hoarding paths.

**How the definition helps.** Any nonzero terminal costate component along an unconstrained direction would allow an improving endpoint perturbation, immediately supplying the missing boundary data; the hard work in infinite horizons is proving necessity under discounting and growth bounds (our own).

**Wikipedia:** [Transversality condition](https://en.wikipedia.org/wiki/Transversality_condition). It says: “In optimal control theory, a transversality condition is a boundary condition for the terminal values of the costate variables.”

**Sources:**

- Kamihigashi, Necessity of Transversality Conditions for Infinite Horizon Problems (2001)

### Spatial scaling variations rule out higher-dimensional static solitons

**Remember:** Testing field energy under spatial dilations u\_λ(x) = u(λx) immediately rules out static solitons in d ≥ 3.

*True by definition.* Rank \#10619. MSC 49K10 (Optimality conditions for free problems in two or more independent variables), 35J20, 49S05. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Derrick's scaling test (and Pohozaev's identity) evaluates a multidimensional energy E\[u\] = ∫(½\|∇u\|² + V(u)) dx along spatial rescalings u\_λ(x) = u(λx), producing E(λ) = λ<sup>2−d</sup> T + λ<sup>−d</sup> U.

**Problem.** In spatial dimension d ≥ 3 with nonnegative potential V ≥ 0, a scalar field Lagrangian admits no nontrivial finite-energy stationary localized solution.

**How the definition helps.** Differentiating E(λ) at λ = 1 gives (2 − d)T − dU = 0, forcing T = U = 0 in one line whenever d ≥ 3 and V ≥ 0; the hard work is justifying the scaling identity for weak Sobolev solutions via cutoff approximations (our own).

**Wikipedia:** [Derrick's theorem](https://en.wikipedia.org/wiki/Derrick%27s_theorem). It says: “Derrick's theorem is an argument by physicist G. H. Derrick which shows that stationary localized solutions to a nonlinear wave equation or nonlinear Klein–Gordon equation in spatial dimensions three and higher are unstable.”

**Sources:**

- Derrick, Comments on Nonlinear Wave Equations as Models for Elementary Particles (1964)

### Optimal stopping splits state space into continuation and stopping regions

**Remember:** Comparing payoff to Bellman continuation characterizes optimal stopping via value matching and smooth fit.

*Makes the theorem clean to state or prove.* Rank \#2830. MSC 49K45 (Optimality conditions for problems involving randomness), 60G40, 49L20. arXiv math.PR, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An optimal stopping problem chooses a stopping time τ maximizing expected payoff E\[g(X\_τ)\] for a Markov process X<sub>t</sub>, splitting state space into the continuation region {V &gt; g} and the stopping region {V = g}.

**Problem.** The optimal value function satisfies the variational inequality max(LV, g − V) = 0, with value matching V = g and smooth fit ∇V = ∇g across a regular free boundary.

**How the definition helps.** Dynamic programming immediately requires V ≥ g everywhere and LV ≤ 0 in continuation, turning optimal timing into a free-boundary obstacle problem; the hard work is proving smooth fit at the boundary via Itô's formula and local time (our own).

**Wikipedia:** [Optimal stopping](https://en.wikipedia.org/wiki/Optimal_stopping). It says: “Optimal stopping problems can often be written in the form of a Bellman equation, and are therefore often solved using dynamic programming.”

**Sources:**

- Peskir and Shiryaev, Optimal Stopping and Free-Boundary Problems (2006)

### A backward adjoint computes terminal-cost sensitivity in one sweep

**Remember:** Solving p′ = −Df(x)ᵀp backward from ∇C(x(T)) keeps ⟨p, δx⟩ constant, giving the initial-state gradient as p(0).

*True by definition.* Rank \#10899. MSC 49K40 (Sensitivity, stability, well-posedness), 49K15. arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Along a solution of x′ = f(x) on \[0,T\], the adjoint p solves the linear equation p′ = −Df(x)ᵀp backward from p(T) = ∇C(x(T)), where C is the terminal cost.

**Problem.** If f and C are continuously differentiable, the gradient of the terminal cost with respect to the initial state is p(0). Assume the solution exists on the full interval for initial states nearby.

**How the definition helps.** The inner product ⟨p(t), δx(t)⟩ stays constant for every first-order change δx of the state, which solves δx′ = Df(x)δx. The product rule shows this, since the two terms of the derivative cancel (our own). At time T the constant is the first-order change of C, and at time 0 it is ⟨p(0), δx(0)⟩, so p(0) is the gradient (our own). Differentiability of the flow in its initial state supplies the forward equation for δx.

**Paper or page:** [Optimal Potential Shaping on SE(3) via Neural ODEs on Lie Groups](https://arxiv.org/abs/2401.15107v2). It says: “\\text{d} (C\\circ \\Psi \_f<sup>T</sup>) = \\lambda (0)\\, ,”

**Sources:**

- [Optimal Potential Shaping on SE(3) via Neural ODEs on Lie Groups](https://arxiv.org/abs/2401.15107v2)

### Differentiating the switching function reveals singular optimal control arcs

**Remember:** When a switching function φ vanishes on an interval, differentiating φ repeatedly exposes the singular arc.

*Makes the theorem clean to state or prove.* Rank \#12179. MSC 49K15 (Optimality conditions for problems involving ordinary differential equations), 49K30. arXiv math.OC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In a control-affine problem with Hamiltonian H = φ(x, λ, t)u + H<sub>0</sub>, a singular arc is a time interval on which the switching function φ(x, λ, t) vanishes identically so pointwise maximization of H fails to determine u.

**Problem.** On a singular arc, repeatedly differentiating φ = 0 along the Hamiltonian flow determines the singular control explicitly, and the generalized Legendre–Clebsch (Kelley) condition tests its optimality.

**How the definition helps.** Because φ ≡ 0 on an open interval, all its time derivatives vanish too until u explicitly enters at an even order 2q, turning a degenerate maximum principle into an algebraic formula for u; the hard work is proving the higher-order Kelley sign condition via needle variations (our own).

**Wikipedia:** [Singular control](https://en.wikipedia.org/wiki/Singular_control). It says: “The case when ϕ remains at zero for a finite length of time t1≤t≤t2 is called the singular control case.”

**Sources:**

- Bryson and Ho, Applied Optimal Control (1975)

### Bilevel reformulation replaces convex lower-level problems by KKT constraints

**Remember:** Replacing a convex follower problem by its KKT system converts bilevel optimization into one program.

*Makes the theorem clean to state or prove.* Rank \#11346. MSC 49K35 (Optimality conditions for minimax problems), 90C46. arXiv math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A bilevel optimization problem minimizes an upper-level objective F(x, y) where y must solve a parameterized lower-level problem min<sub>y</sub> f(x, y) subject to constraints depending on x.

**Problem.** When the lower-level problem is convex and regular, replacing argmin<sub>y</sub> f(x, y) by its KKT complementarity system produces an equivalent single-level mathematical program with equilibrium constraints.

**How the definition helps.** Sufficiency of convex KKT conditions eliminates the nested argmin operator algebraically into equations and complementarity pairs; the hard work is that complementarity constraints fail standard constraint qualifications, requiring specialized stationarity notions (our own).

**Wikipedia:** [Bilevel optimization](https://en.wikipedia.org/wiki/Bilevel_optimization). It says: “Bilevel optimization is a special kind of optimization where one problem is embedded (nested) within another.”

**Sources:**

- Dempe, Foundations of Bilevel Programming (2002)

### Bang–bang switching forces affine-control optima onto extreme bounds

**Remember:** When H is affine in u, the sign of its switching coefficient forces optimal controls onto extreme bounds.

*True by definition.* Rank \#11118. MSC 49K30 (Optimality conditions for solutions belonging to restricted classes (Lipschitz controls, bang-bang controls, etc.)), 49K15. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a control-affine system ẋ = f(x) + g(x)u with bounded scalar input u ∈ \[u<sub>min</sub>, u<sub>max</sub>\], the switching function is σ(t) = ⟨p(t), g(x(t))⟩, the coefficient of u in the control Hamiltonian. A bang–bang control takes only the extreme values u<sub>min</sub> and u<sub>max</sub>.

**Problem.** Whenever the switching function σ(t) is nonzero, any optimal control must saturate at u<sub>max</sub> (if σ &gt; 0) or u<sub>min</sub> (if σ &lt; 0), switching abruptly only when σ crosses zero.

**How the definition helps.** Maximizing a linear function σ(t) u over the interval \[u<sub>min</sub>, u<sub>max</sub>\] immediately forces u to an endpoint whenever σ(t) ≠ 0 (our own). In minimum-time problems for normal linear systems, σ has finitely many zeros, making bang–bang control optimal (our own).

**Wikipedia:** [Bang–bang control](https://en.wikipedia.org/wiki/Bang%E2%80%93bang_control). It says: “Bang–bang solutions also arise when the Hamiltonian is linear in the control variable; application of Pontryagin's minimum or maximum principle will then lead to pushing the control to its upper or lower bound depending on the sign of the coefficient of u in the Hamiltonian.”

**Sources:**

- E. B. Lee and L. Markus, Foundations of Optimal Control Theory, Wiley (1967)

### Controllability rules out abnormal Pontryagin multipliers

**Remember:** When B, AB, …, Aⁿ⁻¹B span ℝⁿ, any zero-cost adjoint with pᵀB = 0 vanishes, ruling out abnormal multipliers.

*Rules out counterexamples.* Rank \#12329. MSC 49K15 (Optimality conditions for problems involving ordinary differential equations). arXiv math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In the maximum principle, a multiplier is a time-dependent adjoint vector p together with a scalar on the cost. It is abnormal when that scalar is zero, so the cost plays no role. For x′ = Ax + Bu with constant matrices, controllability means the columns of B, AB, …, Aⁿ⁻¹B span the n-dimensional state space.

**Problem.** Consider minimizing a smooth running cost under these linear dynamics, with fixed endpoints, an open action set and no state constraints. If the system is controllable, the problem admits no abnormal multiplier; this fixed-endpoint version is our own.

**How the definition helps.** With zero cost scalar, stationarity over the open action set gives pᵀB = 0 everywhere, and the adjoint obeys p′ = −Aᵀp (our own). Differentiating repeatedly gives pᵀAʲB = 0 for j &lt; n, so controllability forces p = 0 (our own). That contradicts the maximum principle's requirement of a nonzero multiplier (our own). With A = 0 and B = 0, which is not controllable, every constant nonzero p is an abnormal multiplier (our own).

**Paper or page:** [Hidden regularity in singular optimal control of port-Hamiltonian systems](https://arxiv.org/abs/2305.03790). It says: “then the scalar multiplier in \\eqref{eq:the<sub>optimality</sub><sub>condition</sub>} satisfies λ₀ ≠ 0.”

**Sources:** none listed.

### Viscosity solutions make the value function the unique HJB solution

**Remember:** Testing PDE inequalities on smooth functions touching V from above or below makes the value function unique.

*Makes the theorem clean to state or prove.* Rank \#723. MSC 49L25 (Viscosity solutions to Hamilton-Jacobi equations in optimal control and differential games), 49L20, 35F21. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous V is a viscosity solution when it satisfies the equation with ≤ at smooth φ touching it from above, and with ≥ from below. The value V(x, t) is the infimum over controls of ∫ℓ(y, a) up to time T plus g(y(T)), with y′ = f(y, a) and y(t) = x. It obeys the dynamic programming principle: V(x, t) is the least cost up to time t + h plus V at the state reached then.

**Problem.** If f, ℓ and g are bounded and Lipschitz, V is a viscosity solution of −Vₜ + max over a of (−f(x, a)·DV − ℓ(x, a)) = 0, with V = g at time T. It is the only bounded uniformly continuous one.

**How the definition helps.** Let φ touch V from above at (x, t), and use a constant control a in the principle. This gives φ(x, t) ≤ hℓ(x, a) + φ(y(t + h), t + h) + o(h), and dividing by h gives the subsolution test (our own). Nearly optimal controls give the supersolution test, and derivatives of V never appear (our own). V often has corners, so no classical solution exists, and comparison then gives uniqueness (our own).

**Wikipedia:** [Value function](https://en.wikipedia.org/wiki/Value_function). It says: “The value function is the unique viscosity solution to the Hamilton–Jacobi–Bellman equation.”

**Paper or page:** [Controlled Occupied Processes and Viscosity Solutions](https://arxiv.org/abs/2411.12080). It says: “Then, the value function v is the unique viscosity solution of the dynamic programming equation”

**Sources:**

- [M. Bardi and I. Capuzzo-Dolcetta, Optimal Control and Viscosity Solutions of Hamilton–Jacobi–Bellman Equations, Birkhäuser (1997)](https://doi.org/10.1007/978-0-8176-4755-1)
- [M. G. Crandall, L. C. Evans and P.-L. Lions, Some properties of viscosity solutions of Hamilton–Jacobi equations, Transactions of the American Mathematical Society 282 (1984) 487–502](https://doi.org/10.1090/S0002-9947-1984-0732102-X)

### The Hamilton–Jacobi–Bellman PDE turns global optimality into a verification test

**Remember:** If smooth W solves −∂ₜW = inf<sub>u</sub>(L + ∇W·f) with terminal cost g, integrating dW/dt proves W is optimal globally.

*Makes the theorem clean to state or prove.* Rank \#8686. MSC 49L20 (Dynamic programming in optimal control and differential games), 49L12. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For dynamics ẋ = f(x, u) and cost ∫ₜᵀ L(x, u) ds + g(x(T)), the Hamilton–Jacobi–Bellman (HJB) equation is −∂ₜW(t, x) = inf<sub>u ∈ U</sub> (L(x, u) + ∇<sub>x</sub> W(t, x)·f(x, u)) with terminal condition W(T, x) = g(x).

**Problem.** If a C¹ function W solves the HJB equation and u\*(t, x) attains the pointwise infimum, then W equals the true optimal value function and u\* is a globally optimal feedback control (verification theorem).

**How the definition helps.** Along any admissible trajectory, the HJB inequality makes d/dt W(t, x(t)) + L(x(t), u(t)) ≥ 0; integrating from t to T immediately bounds every control's cost below by W(t, x) (our own). Along u\* equality holds everywhere, certifying global optimality in two lines (our own).

**Wikipedia:** [Hamilton–Jacobi–Bellman equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi%E2%80%93Bellman_equation). It says: “Its solution is the value function of the optimal control problem which, once known, can be used to obtain the optimal control by taking the maximizer (or minimizer) of the Hamiltonian involved in the HJB equation.”

**Sources:**

- Wendell H. Fleming and H. Mete Soner, Controlled Markov Processes and Viscosity Solutions, Springer (2006)

### The Hopf–Lax formula makes Hamilton–Jacobi solutions semiconcave

**Remember:** Infimal convolution u(t, x) = inf<sub>y</sub>(g(y) + ‖x − y‖²/(2t)) writes u − ‖x‖²/(2t) as a concave infimum of planes.

*True by definition. Confidence: medium.* Rank \#11079. MSC 49L25 (Viscosity solutions to Hamilton-Jacobi equations in optimal control and differential games), 49J45. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bounded Lipschitz g on Euclidean space and t &gt; 0, the Hopf–Lax formula sets u(t,x) = inf over y of g(y) + ‖x − y‖²/(2t). It gives the viscosity solution of ∂u/∂t + ‖∇u‖²/2 = 0 with initial value g.

**Problem.** For t &gt; 0, the function x ↦ u(t,x) − ‖x‖²/(2t) is concave, even if g is not.

**How the definition helps.** Each term of the infimum equals ‖x‖²/(2t) plus the affine function g(y) + ‖y‖²/(2t) − ⟨x,y⟩/t of x (our own). Subtracting ‖x‖²/(2t) leaves an infimum of affine functions of x, and such an infimum is concave (our own).

**Wikipedia:** [Moreau's theorem](https://en.wikipedia.org/wiki/Moreau%27s_theorem). It says: “φ₍α₎(x) = inf\[y ∈ H\] 1/(2α) ‖y − x‖² + φ(y).”

**Paper or page:** [Note on the q-Logarithmic Sobolev and p-Talagrand Inequalities on Carnot Groups](https://arxiv.org/abs/2105.04928v1). It says: “is given by the Hopf-Lax formula”

**Sources:** none listed.

### Half-relaxed limits preserve viscosity subsolutions

**Remember:** Letting y → x move with k → ∞ in limsup uₖ(y) sends touching points to the limit, giving Barles–Perthame stability.

*Makes the theorem clean to state or prove.* Rank \#10897. MSC 49L25 (Viscosity solutions to Hamilton-Jacobi equations in optimal control and differential games), 35D40. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The upper half-relaxed limit of a sequence uₖ at x is the largest value that uₖ(y) can approach as k → ∞ and y → x together. A viscosity subsolution is an upper semicontinuous function such that, wherever a smooth test function touches it from above at x, H(x, ∇test(x)) ≤ 0.

**Problem.** Consider a fixed continuous first-order equation H(x,∇u) = 0 on an open Euclidean set. If a sequence of viscosity subsolutions is uniformly bounded on each compact subset, its upper half-relaxed limit is a viscosity subsolution.

**How the definition helps.** Because the limit lets the evaluation point move, a strict touching point of the limit is approached by touching points of the uₖ (our own). Make the contact strict with a quadratic, take maxima of uₖ minus the test on a small closed ball, and pass the inequalities to the limit by continuity of H (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “More generally, the notions of viscosity sub- and supersolution are also conserved by half-relaxed limits.”

**Paper or page:** [Convergence Guarantees for Neural Network-Based Hamilton-Jacobi Reachability](https://arxiv.org/abs/2410.02904v1). It says: “is a viscosity subsolution to the equation”

**Sources:**

- [Michael Crandall, Hitoshi Ishii and Pierre-Louis Lions, User’s guide to viscosity solutions of second order partial differential equations (1992)](https://doi.org/10.1090/s0273-0979-1992-00266-5)

### Interior-point barrier paths reach constrained optima in polynomial iterations

**Remember:** Logarithmic barriers replace sharp inequalities by a smooth interior central path solved in polynomial steps.

*Makes the theorem clean to state or prove.* Rank \#3877. MSC 49M37 (Numerical methods based on nonlinear programming), 90C51. arXiv math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An interior-point (barrier) method adds a smooth self-concordant barrier −μ∑log(−g<sub>i</sub>(x)) that blows up at the constraint boundary and follows the central path x(μ) as μ ↓ 0 using damped Newton steps.

**Problem.** Self-concordant interior-point methods solve linear, quadratic, and semidefinite programs to ε-accuracy in O(√n log(1/ε)) Newton iterations.

**How the definition helps.** Staying inside the smooth interior avoids combinatorial boundary vertex-chasing, while self-concordance keeps Newton steps well-scaled all along the central path; the hard work is proving the self-concordance inequality bounds the Newton decrement uniformly (our own).

**Wikipedia:** [Interior-point method](https://en.wikipedia.org/wiki/Interior-point_method). It says: “an IPM reaches a best solution by traversing the interior of the feasible region—hence the name.”

**Sources:**

- Nesterov and Nemirovskii, Interior-Point Polynomial Algorithms in Convex Programming (1994)

### Sequential quadratic programming applies Newton's method directly to KKT systems

**Remember:** Minimizing quadratic Lagrangian models over linearized constraints runs Newton directly on the KKT system.

*Makes the theorem clean to state or prove.* Rank \#6182. MSC 49M15 (Newton-type methods), 90C55, 65K05. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Sequential quadratic programming (SQP) solves a constrained nonlinear program by iteratively solving a quadratic program that minimizes a quadratic model of the Lagrangian subject to linearized constraints.

**Problem.** Under second-order sufficiency and strict complementarity, SQP identifies the active set locally and converges quadratically (or superlinearly with quasi-Newton Hessians).

**How the definition helps.** For equality constraints, the QP optimality system is literally one Newton step on the nonlinear KKT equations; the hard work is pairing steps with an exact merit function or filter to ensure global convergence without the Maratos effect (our own).

**Wikipedia:** [Sequential quadratic programming](https://en.wikipedia.org/wiki/Sequential_quadratic_programming). It says: “SQP methods solve a sequence of optimization subproblems, each of which optimizes a quadratic model of the objective subject to a linearization of the constraints.”

**Sources:**

- Nocedal and Wright, Numerical Optimization (2006)

### Level-set fields evolve optimal shapes across topology changes on fixed grids

**Remember:** Encoding a domain as {φ &lt; 0} turns moving-boundary shape optimization into a fixed-grid Hamilton–Jacobi PDE.

*Makes the theorem clean to state or prove.* Rank \#9840. MSC 49M41 (PDE constrained optimization (numerical aspects)), 49Q10, 74P15. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The level-set method represents a moving domain Ω(t) implicitly as the sublevel set {x : φ(x, t) &lt; 0} of a scalar function φ on a fixed Cartesian grid, advancing boundaries by the Hamilton–Jacobi equation φ<sub>t</sub> + V<sub>n</sub> \|∇φ\| = 0.

**Problem.** Shape optimization via level sets handles merging, splitting, and hole formation seamlessly without remeshing the boundary.

**How the definition helps.** Lifting a codimension-one boundary to a scalar field turns geometric surgery into smooth PDE evolution on an Eulerian grid; the hard work is computing shape velocities V<sub>n</sub> accurately and reinitializing φ as a signed distance function (our own).

**Wikipedia:** [Level-set method](https://en.wikipedia.org/wiki/Level-set_method). It says: “LSM makes it easier to perform computations on shapes with sharp corners and shapes that change topology (such as by splitting in two or developing holes).”

**Sources:**

- Osher and Sethian, Fronts Propagating with Curvature-Dependent Speed (1988)

### Benders decomposition projects out linking variables via dual cutting planes

**Remember:** Fixing first-stage variables decomposes second-stage subproblems whose dual solutions supply exact Benders cuts.

*Makes the theorem clean to state or prove.* Rank \#8654. MSC 49M27 (Decomposition methods), 90C06, 90C11. arXiv math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Benders decomposition partitions variables into master variables x and subproblem variables y; for fixed x, solving the dual of the y-subproblem yields optimality or feasibility cuts in x added to the master problem.

**Problem.** Benders decomposition finitely solves large block-structured linear and two-stage stochastic programs by decoupling scenarios into parallel subproblems.

**How the definition helps.** Strong linear duality expresses the optimal recourse value as a maximum over finitely many dual extreme points and rays, generating exact outer linearizations on demand; the hard work is stabilizing master iterates to avoid slow tail convergence (our own).

**Wikipedia:** [Benders decomposition](https://en.wikipedia.org/wiki/Benders_decomposition). It says: “in Benders decomposition, the variables of the original problem are divided into two subsets so that a first-stage master problem is solved over the first set of variables, and the values for the second set of variables are determined in a second-stage subproblem for a given first-stage solution.”

**Sources:**

- Benders, Partitioning Procedures for Solving Mixed-Variables Programming Problems (1962)

### Differential dynamic programming gains quadratic speed via local Riccati sweeps

**Remember:** Quadratic Bellman expansion along a trajectory gives backward Riccati gains with quadratic convergence.

*Makes the theorem clean to state or prove.* Rank \#10484. MSC 49M05 (Numerical methods based on necessary conditions), 49L20. arXiv math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Differential dynamic programming (DDP) expands the dynamics and cost to second order along a nominal trajectory, computes affine feedback improvements via a backward Bellman pass, and rolls out the nonlinear dynamics forward.

**Problem.** Near a regular optimal trajectory, DDP converges quadratically in iterations while scaling linearly with the time horizon.

**How the definition helps.** Local quadratic value expansions turn the intractable global Bellman PDE into recursive linear-quadratic subproblems along one trajectory; the hard work is regularizing indefinite Hessians during the backward pass to guarantee descent (our own).

**Wikipedia:** [Differential dynamic programming](https://en.wikipedia.org/wiki/Differential_dynamic_programming). It says: “The algorithm uses locally-quadratic models of the dynamics and cost functions, and displays quadratic convergence.”

**Sources:**

- Jacobson and Mayne, Differential Dynamic Programming (1970)

### Dantzig–Wolfe decomposition decouples block constraints by column generation

**Remember:** Writing each block polytope as convex combinations of vertices lets dual prices generate only improving columns.

*Makes the theorem clean to state or prove.* Rank \#9480. MSC 49M27 (Decomposition methods), 90C06. arXiv math.OC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Dantzig–Wolfe decomposition rewrites variables inside independent block constraints as convex combinations of each block's extreme points, solving a restricted master problem and generating new columns via pricing subproblems.

**Problem.** Block-angular linear programs decompose into independent pricing subproblems coordinated only by linking-constraint dual multipliers, yielding tighter integer relaxations too.

**How the definition helps.** Minkowski–Weyl representation turns huge block constraints into convexity weights, while reduced costs select the single most improving extreme point without enumerating vertices; the hard work is managing degeneracy and dual oscillation in the master (our own).

**Wikipedia:** [Dantzig–Wolfe decomposition](https://en.wikipedia.org/wiki/Dantzig%E2%80%93Wolfe_decomposition). It says: “Dantzig–Wolfe decomposition can be used to improve the tractability of large-scale linear programs or create a tighter linear relaxation of mixed integer linear programs.”

**Sources:**

- Dantzig and Wolfe, Decomposition Principle for Linear Programs (1960)

### Uzawa iteration solves saddle-point systems by alternating primal and dual steps

**Remember:** Eliminating the primal variable turns saddle-point systems into dual gradient ascent on the Schur complement.

*Makes the theorem clean to state or prove.* Rank \#11932. MSC 49M29 (Numerical methods involving duality), 65F10. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a strongly convex quadratic or saddle-point problem min<sub>x</sub> max<sub>y</sub> L(x, y), Uzawa's algorithm alternates solving the primal optimality equation for x<sub>k+1</sub> given y<sub>k</sub> and updating y<sub>k+1</sub> by dual gradient ascent on the constraint residual.

**Problem.** For step sizes below 2 divided by the Schur complement spectral radius, Uzawa iteration converges linearly to the exact saddle point without forming the Schur complement.

**How the definition helps.** By the envelope theorem, the constraint residual is the exact gradient of the concave dual function, so dual ascent is ordinary gradient descent on a well-conditioned operator; the hard work is preconditioning the Schur complement when inf-sup constants are small (our own).

**Wikipedia:** [Uzawa iteration](https://en.wikipedia.org/wiki/Uzawa_iteration). It says: “In numerical mathematics, the Uzawa iteration is an algorithm for solving saddle point problems.”

**Sources:**

- Arrow, Hurwicz, and Uzawa, Studies in Linear and Non-Linear Programming (1958)

### Pseudospectral collocation discretizes optimal control with spectral accuracy

**Remember:** Global polynomial collocation at Gauss–Lobatto nodes achieves spectral accuracy and exact costate mapping.

*Makes the theorem clean to state or prove.* Rank \#10818. MSC 49M25 (Discrete approximations in optimal control), 65M70. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Pseudospectral optimal control approximates state and control trajectories by orthogonal polynomials at Gauss or Gauss–Lobatto quadrature nodes, converting ODE dynamics and cost integrals into compact algebraic constraints.

**Problem.** For smooth optimal control trajectories, pseudospectral discretization achieves exponential convergence with node count, and its KKT multipliers directly approximate Pontryagin costates via the covector mapping theorem.

**How the definition helps.** Gaussian quadrature exactness makes the discrete adjoint equations mirror the continuous Pontryagin conditions algebraically; the hard work is proving discrete-to-continuous convergence when bang–bang switches reduce smoothness (our own).

**Wikipedia:** [Pseudospectral optimal control](https://en.wikipedia.org/wiki/Pseudospectral_optimal_control). It says: “The method combines pseudospectral (PS) theory with optimal control theory and is notable for its high accuracy with a relatively small number of calculations.”

**Sources:**

- Ross and Karpenko, A Review of Pseudospectral Optimal Control: From Theory to Flight (2012)

### Proximal gradient splitting turns composite nonsmooth problems into fixed points

**Remember:** Iterating prox<sub>αg</sub>(xₖ − α∇f(xₖ)) splits smooth f from nonsmooth g so fixed points equal exact minimizers.

*True by definition.* Rank \#11082. MSC 49M27 (Decomposition methods), 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For minimizing f(x) + g(x) with smooth L-Lipschitz-gradient convex f and nonsmooth convex g, the proximal gradient (forward–backward) update sets x<sub>k+1</sub> = prox<sub>αg</sub>(xₖ − α∇f(xₖ)).

**Problem.** A point x\* minimizes f + g if and only if it is a fixed point of the proximal gradient map, and for 0 &lt; α &lt; 2/L the iteration converges to a minimizer at rate O(1/k).

**How the definition helps.** Unpacking prox<sub>αg</sub> says x\* = prox<sub>αg</sub>(x\* − α∇f(x\*)) is literally equivalent to 0 ∈ ∇f(x\*) + ∂g(x\*) (our own). Composing an averaged gradient step with the firmly nonexpansive proximal operator makes the split map averaged, giving convergence by Krasnoselskii–Mann (our own).

**Wikipedia:** [Proximal gradient method](https://en.wikipedia.org/wiki/Proximal_gradient_method). It says: “Proximal gradient methods starts by a splitting step, in which the functions f₁,...,fₙ are used individually so as to yield an easily implementable algorithm. They are called proximal because each non-differentiable function among f₁,...,fₙ is involved via its proximity operator.”

**Sources:**

- Patrick L. Combettes and Valérie R. Wajs, Signal recovery by proximal forward-backward splitting, Multiscale Model. Simul. 4 (2005), 1168–1200

### Fenchel–Moreau biconjugation makes closed convex duality involutive

**Remember:** A proper function equals its biconjugate f\*\* iff it is convex and lower semicontinuous, making duality exact.

*True by definition.* Rank \#3710. MSC 49N15 (Duality theory (optimization)), 52A41. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The convex conjugate of f is f\*(p) = sup<sub>x</sub> (⟨p, x⟩ − f(x)), and its biconjugate is f\*\*(x) = sup<sub>p</sub> (⟨p, x⟩ − f\*(p)), which is the pointwise supremum of all continuous affine minorants of f.

**Problem.** The Fenchel–Moreau theorem states that f\*\* = f if and only if f is proper, convex, and lower semicontinuous.

**How the definition helps.** Because the epigraph of a closed convex function is the intersection of closed half-spaces by Hahn–Banach separation, f automatically equals the supremum of its affine minorants; the hard work is handling infinite-dimensional separation in locally convex spaces (our own).

**Wikipedia:** [Fenchel–Moreau theorem](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Moreau_theorem). It says: “the Fenchel–Moreau theorem (named after Werner Fenchel and Jean Jacques Moreau) or Fenchel biconjugation theorem (or just biconjugation theorem) is a theorem which gives necessary and sufficient conditions for a function to be equal to its biconjugate.”

**Sources:**

- Rockafellar, Convex Analysis (1970)

### The separation principle decouples optimal LQG control into filtering and LQR

**Remember:** Feeding the Kalman state estimate into the deterministic LQR gain is globally optimal for LQG output control.

*Makes the theorem clean to state or prove.* Rank \#7234. MSC 49N30 (Problems with incomplete information (optimization)), 49N10, 93E20. arXiv math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The separation principle states that for a linear system with quadratic cost and additive Gaussian process and measurement noise, the optimal output-feedback controller splits into an independent Kalman filter and the deterministic LQR state-feedback gain.

**Problem.** In LQG optimal control, solving the estimation Riccati equation and the control Riccati equation independently produces the globally optimal output-feedback law.

**How the definition helps.** Orthogonality of the Kalman estimation error e<sub>t</sub> = x<sub>t</sub> − x̂<sub>t</sub> to all past measurements splits the quadratic cost into a control-independent error term plus a certainty-equivalent term in x̂<sub>t</sub>; the hard work is proving the estimation error distribution does not depend on past controls (our own).

**Wikipedia:** [Separation principle](https://en.wikipedia.org/wiki/Separation_principle). It says: “under some assumptions the problem of designing an optimal feedback controller for a stochastic system can be solved by designing an optimal observer for the state of the system, which feeds into an optimal deterministic controller for the system.”

**Sources:**

- Åström, Introduction to Stochastic Control Theory (1970)

### The algebraic Riccati equation solves infinite-horizon LQR with linear feedback

**Remember:** Ansatz V(x) = xᵀPx reduces the linear-quadratic HJB equation to one matrix equation AᵀP + PA − PBR⁻¹BᵀP + Q = 0.

*Makes the theorem clean to state or prove.* Rank \#4420. MSC 49N10 (Linear-quadratic optimal control problems), 93B52, 34H05. arXiv math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For linear dynamics ẋ = Ax + Bu and quadratic cost ∫₀<sup>∞</sup> (xᵀQx + uᵀRu) dt with Q ≥ 0 and R &gt; 0, the continuous-time algebraic Riccati equation (CARE) is AᵀP + PA − PBR⁻¹BᵀP + Q = 0 for a symmetric positive semidefinite matrix P.

**Problem.** For a stabilizable, detectable linear-quadratic regulator, CARE has a unique stabilizing solution P ≥ 0, giving optimal cost x₀ᵀPx₀ and globally optimal linear feedback u\*(x) = −R⁻¹BᵀPx.

**How the definition helps.** Substituting the quadratic value function V(x) = xᵀPx into the HJB equation lets one complete the square in u as (u + R⁻¹BᵀPx)ᵀ R (u + R⁻¹BᵀPx) (our own). Setting the remaining quadratic form in x to zero is exactly CARE, making optimality a one-line verification (our own).

**Wikipedia:** [Algebraic Riccati equation](https://en.wikipedia.org/wiki/Algebraic_Riccati_equation). It says: “Given real-valued matrices A, B, Q, R with Q and R symmetric, we wish to find a square symmetric matrix P such that either the continuous time algebraic Riccati equation (CARE): AᵀP + PA − PBR⁻¹BᵀP + Q = 0”

**Sources:**

- R. E. Kalman, Contributions to the theory of optimal control, Bol. Soc. Mat. Mexicana 5 (1960), 102–119

### Linear matrix inequalities turn Riccati and Lyapunov control tests into convex SDP

**Remember:** Schur complements turn quadratic Riccati inequalities into convex positive-semidefinite matrix constraints.

*Makes the theorem clean to state or prove.* Rank \#3657. MSC 49N10 (Linear-quadratic optimal control problems), 90C22, 93D05. arXiv math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear matrix inequality (LMI) is a constraint A<sub>0</sub> + ∑ y<sub>i</sub> A<sub>i</sub> ⪰ 0 requiring an affine combination of symmetric matrices to be positive semidefinite.

**Problem.** Lyapunov stability, LQR bounds, and H<sub>∞</sub> synthesis reduce via Schur complements and change of variables to convex semidefinite programs solvable in polynomial time.

**How the definition helps.** The cone of positive-semidefinite matrices is convex, and Schur complements linearize quadratic matrix terms like P B R<sup>-1</sup> Bᵀ P into block-affine LMIs; the hard work is finding congruence transformations that remove bilinear products of controller and Lyapunov matrices (our own).

**Wikipedia:** [Linear matrix inequality](https://en.wikipedia.org/wiki/Linear_matrix_inequality). It says: “This linear matrix inequality specifies a convex constraint on y.”

**Sources:**

- Boyd, El Ghaoui, Feron, and Balakrishnan, Linear Matrix Inequalities in System and Control Theory (1994)

### Belief states restore the Markov property in partially observed control

**Remember:** Tracking the posterior belief over hidden states turns a partially observed control problem into a Markov MDP.

*Makes the theorem clean to state or prove.* Rank \#7182. MSC 49N30 (Problems with incomplete information (optimization)), 93C41, 93E20. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In a partially observed Markov decision process, the belief is the vector of conditional probabilities of each hidden state given all past actions and observations.

**Problem.** In a finite-horizon partially observed Markov decision process with finite state, action and observation sets and bounded additive Markov rewards, an optimal rule uses only the current belief and time. Its value follows by maximizing expected current reward plus expected future value at each step.

**How the definition helps.** Bayes’ rule updates the belief from the current belief, action and observation alone (our own). The belief also gives the expected current reward, so beliefs form an ordinary Markov decision process (our own). Backward induction on that process gives the optimal rule and its value (our own).

**Wikipedia:** [Partially observable Markov decision process](https://en.wikipedia.org/wiki/Partially_observable_Markov_decision_process). It says: “A Markovian belief state allows a POMDP to be formulated as a Markov decision process where every belief is a state.”

**Sources:**

- [R. D. Smallwood and E. J. Sondik, The Optimal Control of Partially Observable Markov Processes over a Finite Horizon (1973)](https://doi.org/10.1287/opre.21.5.1071)

### H-infinity control synthesizes worst-case robust gains via game Riccati equations

**Remember:** Minimizing the H<sub>∞</sub> gain casts robust stabilization as a zero-sum quadratic differential game solved by Riccati.

*Makes the theorem clean to state or prove.* Rank \#8397. MSC 49N10 (Linear-quadratic optimal control problems), 93B36. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** H<sub>∞</sub> control minimizes the H<sub>∞</sub> norm (supremum over frequencies of the largest singular value, or worst-case L²-to-L² disturbance gain) of the closed-loop transfer matrix over all stabilizing controllers.

**Problem.** A stabilizing controller achieves closed-loop H<sub>∞</sub> gain below γ if and only if two coupled indefinite algebraic Riccati equations admit stabilizing positive-semidefinite solutions with spectral radius coupling &lt; γ².

**How the definition helps.** Bounding the L² gain by γ is equivalent to a zero-sum linear-quadratic differential game against an adversarial disturbance, immediately bringing Riccati theory to bear; the hard work is proving the spectral coupling condition for output feedback (our own).

**Wikipedia:** [H-infinity methods in control theory](https://en.wikipedia.org/wiki/H-infinity_methods_in_control_theory). It says: “H∞ (i.e. "H-infinity") methods are used in control theory to synthesize controllers to achieve stabilization with guaranteed performance.”

**Sources:**

- Doyle, Glover, Khargonekar, and Francis, State-Space Solutions to Standard H2 and H∞ Control Problems (1989)

### Merton's portfolio HJB reduces continuous-time wealth control to constant fractions

**Remember:** Homothetic CRRA utility separates wealth from time in stochastic HJB, yielding a constant optimal stock share.

*Makes the theorem clean to state or prove.* Rank \#9062. MSC 49N90 (Applications of optimal control and differential games), 91G10, 49L20. arXiv math.OC, q-fin.PM. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Merton's portfolio problem chooses consumption and the portfolio fraction π<sub>t</sub> invested in a risky geometric Brownian stock to maximize expected power or log utility of consumption and terminal wealth.

**Problem.** With constant relative risk aversion γ, the optimal risky portfolio fraction is the constant Merton ratio π\* = (μ − r) / (γ σ²), independent of current wealth.

**How the definition helps.** Homogeneity of power utility factors the value function as V(t, w) = φ(t) w<sup>1−γ</sup>/(1−γ), reducing the nonlinear stochastic HJB PDE to an algebraic quadratic maximization in π; the hard work is verifying the stochastic HJB verification theorem under wealth-nonnegativity constraints (our own).

**Wikipedia:** [Merton's portfolio problem](https://en.wikipedia.org/wiki/Merton%27s_portfolio_problem). It says: “An investor must choose how much to consume and must allocate their wealth between stocks and a risk-free asset so as to maximize expected utility.”

**Sources:**

- Merton, Lifetime Portfolio Selection under Uncertainty: The Continuous-Time Case (1969)

### Perturbation duality gives weak and strong duality via affine minorants

**Remember:** Embedding f in F(x, y) makes the dual value the supremum at 0 of affine lower bounds on v(y) = infₓ F(x, y).

*True by definition.* Rank \#10158. MSC 49N15 (Duality theory (optimization)), 90C46, 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A perturbation function for the problem of minimizing f on ℝⁿ is a function F(x,y), with y ∈ ℝᵏ, such that F(x,0) = f(x). Its value function v(y) = infₓ F(x,y) is the optimal value at perturbation y. The perturbation dual value is the supremum of the values at zero of affine functions lying below v everywhere.

**Problem.** The perturbation dual value never exceeds the primal value v(0). The two are equal when v is convex, never −∞, finite at zero and lower semicontinuous at zero.

**How the definition helps.** Every affine function below v is at most v(0) at zero, so the dual value is at most v(0). For equality, the finite-dimensional biconjugate theorem says the supremum of affine lower bounds is the closed convex envelope of v, which agrees with v at zero under the stated conditions (our own).

**Wikipedia:** [Perturbation function](https://en.wikipedia.org/wiki/Perturbation_function). It says: “For any choice of perturbation function F weak duality holds.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400873173)

### The turnpike property traps long-horizon optimal paths near a steady state

**Remember:** Strict dissipativity keeps long-horizon optimal paths near an optimal steady state except at boundary layers.

*Makes the theorem clean to state or prove.* Rank \#11851. MSC 49N20 (Periodic optimal control problems), 49K15. arXiv math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The turnpike property states that as horizon T → ∞, optimal trajectories between arbitrary initial and terminal states stay within ε of an optimal steady state (or periodic turnpike) except during short initial and terminal boundary layers.

**Problem.** Under strict dissipativity (existence of a storage function) and controllability, optimal control problems on long horizons exhibit exponential turnpike convergence.

**How the definition helps.** Shifting the running cost by a storage function makes deviation from the steady state pay a positive penalty every unit of time, capping total time spent away independently of T; the hard work is constructing the dissipativity multiplier from the static KKT system (our own).

**Wikipedia:** [Turnpike theory](https://en.wikipedia.org/wiki/Turnpike_theory). It says: “as long as the planner has sufficient time, the most efficient path is to quickly move the level of capital stock to a level close to the infinite optimal path”

**Sources:**

- Trélat and Zuazua, The Turnpike Property in Finite-Dimensional Nonlinear Optimal Control (2015)

### Hybrid flow-and-jump dynamics unify continuous and impulsive optimal control

**Remember:** Indexing paths by hybrid time (t, j) unites continuous flows and impulsive state jumps in one control model.

*Makes the theorem clean to state or prove.* Rank \#3611. MSC 49N25 (Impulsive optimal control problems), 93C30. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A hybrid system combines continuous flow dynamics x′ ∈ F(x, u) on a flow set with discrete jump maps x⁺ ∈ G(x, v) on a jump set, unifying switched and impulsive control.

**Problem.** Hybrid Pontryagin maximum principles and quasi-variational Bellman inequalities characterize optimal switching times, jump magnitudes, and continuous controls simultaneously.

**How the definition helps.** Tracking both continuous elapsed time and discrete jump count prevents Zeno collapse and lets jump conditions match costates across impulses; the hard work is proving well-posedness and ruling out infinitely many jumps in finite time (our own).

**Wikipedia:** [Hybrid system](https://en.wikipedia.org/wiki/Hybrid_system). It says: “A hybrid system is a dynamical system that exhibits both continuous and discrete dynamic behavior – a system that can both flow (described by a differential equation) and jump”

**Sources:**

- Goebel, Sanfelice, and Teel, Hybrid Dynamical Systems (2012)

### The homicidal chauffeur reveals barrier and dispersal surfaces in pursuit games

**Remember:** Bounded turning radius creates a semipermeable barrier dividing capture from escape in Isaacs' chauffeur game.

*Rules out counterexamples.* Rank \#10626. MSC 49N75 (Pursuit and evasion games), 91A23. arXiv math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Isaacs' homicidal chauffeur problem pits a fast pursuer with minimum turning radius against a slower agile evader with instant heading changes, studied in relative pursuer-centered coordinates.

**Problem.** Depending on the speed ratio and capture radius, a semipermeable barrier surface separates states of guaranteed finite-time capture from states where the evader can sidestep indefinitely.

**How the definition helps.** Passing to relative coordinates reduces the four-dimensional game to a planar phase portrait where backward Isaacs characteristics expose exact barrier and dispersal curves; the hard work is classifying every singular surface (universal, dispersal, and equivocal) across parameter regimes (our own).

**Wikipedia:** [Homicidal chauffeur problem](https://en.wikipedia.org/wiki/Homicidal_chauffeur_problem). It says: “the homicidal chauffeur problem is a mathematical pursuit problem which pits a hypothetical runner, who can only move slowly, but is highly maneuverable, against the driver of a motor vehicle, which is much faster but far less maneuverable”

**Sources:**

- Isaacs, Differential Games (1965)

### The bounded slope condition yields Lipschitz minimizers via affine barriers

**Remember:** Boundary data sandwiched between K-slope planes trap minimizers between affine barriers, proving Lipschitz regularity.

*True by definition.* Rank \#11110. MSC 49N60 (Regularity of solutions in optimal control), 35B65, 35J20. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let φ be a function on the boundary ∂Ω of a bounded open set Ω in ℝⁿ. It satisfies the bounded slope condition with constant K when each boundary point y has two affine functions equal to φ(y) at y, with gradients of length at most K. One lies above φ on all of ∂Ω, and the other lies below.

**Problem.** Let L be strictly convex and depend only on ∇u, and let φ satisfy the bounded slope condition with constant K. Then ∫L(∇u) has a minimizer among Lipschitz functions equal to φ on ∂Ω, and its Lipschitz constant is at most K.

**How the definition helps.** The two affine functions in the definition are barriers, since affine functions minimize ∫L(∇u) for their own boundary values (our own). Comparison traps u between them, so \|u(x) − u(y)\| ≤ K\|x − y\| when y lies on ∂Ω (our own). Translates u(x + h) are minimizers too, so comparison carries this bound inside, with no interior gradient estimate needed (our own). The usual route proves such estimates by elliptic regularity; here the work goes into the comparison principle for minimizers (our own).

**Paper or page:** [On Lipschitz regularity for bounded minimizers of functionals with (p,q) growth](https://arxiv.org/abs/2108.06153). It says: “the integral given by I(u)=∫\_Ω H(∇u) dx attains its minimum in the class of all Lipschitz functions in Ω assuming that the boundary values satisfy the bounded slope condition”

**Sources:**

- [Philip Hartman and Guido Stampacchia, On some non-linear elliptic differential-functional equations, Acta Mathematica 115 (1966), 271–310](https://doi.org/10.1007/BF02392210)

### Linear penalties enforce exact feasibility at finite weight

**Remember:** Adding a sharp kink ρ max(0, g(x)) above the multiplier λ makes infeasible moves strictly costlier for finite ρ.

*Rules out counterexamples. Confidence: medium.* Rank \#11197. MSC 49N15 (Duality theory (optimization)), 49M37. arXiv math.OC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The linear penalty for the constraint g(x) ≤ 0 adds ρ·max(0, g(x)) to the objective f, for a weight ρ &gt; 0. It is zero on feasible points and grows linearly with the violation. A quadratic penalty adds ρ·max(0, g(x))² instead.

**Problem.** Suppose f attains its constrained minimum m and some λ ≥ 0 satisfies infₓ(f(x) + λg(x)) = m. For every ρ &gt; λ, the objective with the linear penalty and the constrained problem have exactly the same minimizers.

**How the definition helps.** At an infeasible point ρ·max(0, g(x)) &gt; λg(x), so the penalized value exceeds f(x) + λg(x) ≥ m (our own). At feasible points the penalty vanishes, so the minimizers are exactly the constrained ones (our own). The quadratic penalty fails: for minimizing −x subject to x ≤ 0, its minimizer 1/(2ρ) is infeasible for every ρ &gt; 0 (our own).

**Wikipedia:** [Penalty method](https://en.wikipedia.org/wiki/Penalty_method). It says: “Common penalty functions in constrained optimization are the quadratic penalty function and the deadzone-linear penalty function.”

**Sources:** none listed.

### The coarea formula links gradient integrals directly to level-set perimeters

**Remember:** Slicing ∫\|∇u\| dx into ∫ Per({u &gt; t}) dt turns Sobolev and spectral bounds into isoperimetric inequalities.

*Makes the theorem clean to state or prove.* Rank \#1849. MSC 49Q15 (Geometric measure and integration theory, integral and normal currents in optimization), 28A75. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a Lipschitz (or BV) function u on Ω ⊂ ℝⁿ and integrable g, Federer's coarea formula states ∫\_Ω g(x)\|∇u(x)\| dx = ∫\_ℝ (∫\_{u<sup>-1</sup>(t)} g dH<sup>n−1</sup>) dt.

**Problem.** The equivalence of the sharp L¹ Sobolev inequality with the isoperimetric inequality, as well as Cheeger's eigenvalue bound, follows in a few lines from the coarea formula.

**How the definition helps.** Decomposing \|∇u\| across level hypersurfaces lets geometric inequalities on each superlevel set {u &gt; t} integrate straight back into functional norms; the hard work is proving the identity for general Lipschitz and BV maps using rectifiability and Sard-type bounds (our own).

**Wikipedia:** [Coarea formula](https://en.wikipedia.org/wiki/Coarea_formula). It says: “the coarea formula expresses the integral of a function over an open set in Euclidean space in terms of integrals over the level sets of another function.”

**Sources:**

- Evans and Gariepy, Measure Theory and Fine Properties of Functions (2015)

### Quadratic Kantorovich potentials turn optimal transport into convex gradients

**Remember:** For quadratic cost, dual potentials ψ(x) + φ(y) ≤ \|x − y\|²/2 force optimal plans onto convex gradients ∇u.

*True by definition.* Rank \#2962. MSC 49Q22 (Optimal transportation), 35J96. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Kantorovich’s dual problem for the cost \|x − y\|²/2 maximizes ∫ψ dμ + ∫φ dν over pairs of functions with ψ(x) + φ(y) ≤ \|x − y\|²/2. Its optimal pairs are called Kantorovich potentials, and they satisfy ψ(x) = inf over y of (\|x − y\|²/2 − φ(y)). So paraboloids touch the graph of ψ from above.

**Problem.** Let μ and ν be probability measures on ℝⁿ with finite second moments, with μ absolutely continuous. Then the quadratic transport problem has exactly one optimal plan, and it lies on the graph of ∇u for a convex function u (Brenier’s theorem).

**How the definition helps.** An optimal plan lives where ψ(x) + φ(y) = \|x − y\|²/2. There y is a slope of the convex function \|x\|²/2 − ψ at x (our own). A convex function is differentiable almost everywhere, so the slope is unique for μ-almost every x and the plan is the graph of a gradient (our own). The work is in Kantorovich duality, which supplies the potentials; uniqueness holds because the average of two optimal plans is optimal, hence again a graph (our own).

**Wikipedia:** [Transportation theory (mathematics)](https://en.wikipedia.org/wiki/Transportation_theory_%28mathematics%29). It says: “If c(x, y) = ‖x − y‖², then φ is c-convex iff its graph could be touched from above by a tipped tool with the shape of a paraboloid.”

**Paper or page:** [Hölder and Sobolev regularity of optimal transportation potentials with rough measures](https://arxiv.org/abs/2308.10804). It says: “any π ∈ Π(μ,ν) is optimal if and only if there is a convex, lower semi-continuous, function ψ : ℝⁿ → (−∞,+∞\] such that π is concentrated in the graph of ∂ψ”

**Sources:**

- [Yann Brenier, Polar factorization and monotone rearrangement of vector-valued functions, Communications on Pure and Applied Mathematics 44 (1991), 375–417](https://doi.org/10.1002/cpa.3160440402)

### Weierstrass–Enneper holomorphic data generate every minimal surface directly

**Remember:** Integrating a holomorphic–meromorphic pair (f, g) generates every simply connected minimal surface in ℝ³.

*Makes the theorem clean to state or prove.* Rank \#7051. MSC 49Q05 (Minimal surfaces and optimization), 53A10. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Weierstrass–Enneper representation builds a minimal surface X(ζ) in ℝ³ as the real part of ∫(½f(1 − g²), ½if(1 + g²), fg) dz from a holomorphic function f and meromorphic Gauss-map function g with fg² holomorphic.

**Problem.** Every nonplanar minimal surface over a simply connected domain arises from a Weierstrass–Enneper pair (f, g), and every such pair yields a minimal immersion.

**How the definition helps.** In conformal coordinates, zero mean curvature means coordinate functions are harmonic, so their complex derivatives φ<sub>k</sub> are holomorphic and null (∑φ<sub>k</sub>² = 0), which factors algebraically into (f, g); the hard work is solving the period problem on non-simply-connected surfaces (our own).

**Wikipedia:** [Weierstrass–Enneper parameterization](https://en.wikipedia.org/wiki/Weierstrass%E2%80%93Enneper_parameterization). It says: “every nonplanar minimal surface defined over a simply connected domain can be given a parametrization of this type.”

**Sources:**

- Osserman, A Survey of Minimal Surfaces (1986)

### The Riemannian exponential map turns tangent steps into intrinsic manifold updates

**Remember:** Geodesic shooting exp<sub>p</sub>(v) maps tangent descent steps back onto a manifold while staying first-order exact.

*Makes the theorem clean to state or prove.* Rank \#1172. MSC 49Q12 (Sensitivity analysis for optimization problems on manifolds), 53C22, 90C30. arXiv math.DG, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Riemannian exponential map exp<sub>p</sub> : T<sub>p</sub> M → M sends each tangent vector v to the point γ(1) along the unique unit-speed geodesic starting at p with initial velocity v.

**Problem.** Riemannian gradient descent x<sub>k+1</sub> = exp<sub>x<sub>k</sub></sub>(−α<sub>k</sub> grad f(x<sub>k</sub>)) stays strictly on the manifold M and preserves Euclidean convergence rates for geodesically convex and smooth functions.

**How the definition helps.** Because d(exp<sub>p</sub>)<sub>0</sub> = id, stepping along exp<sub>p</sub>(−α grad f) matches linear tangent descent to first order without leaving M or needing ambient projections; the hard work is bounding sectional-curvature distortion in cosine laws for geodesic convexity (our own).

**Wikipedia:** [Exponential map (Riemannian geometry)](https://en.wikipedia.org/wiki/Exponential_map_%28Riemannian_geometry%29). It says: “In Riemannian geometry, an exponential map is a map from a subset of a tangent space TpM of a Riemannian manifold (or pseudo-Riemannian manifold) M to M itself.”

**Sources:**

- Absil, Mahony, and Sepulchre, Optimization Algorithms on Matrix Manifolds (2008)

### Kantorovich–Rubinstein duality makes Wasserstein W₁ jointly convex

**Remember:** Writing W₁(μ, ν) as sup(∫f dμ − ∫f dν) over 1-Lipschitz f makes it a supremum of linear functionals, hence convex.

*True by definition.* Rank \#10159. MSC 49Q22 (Optimal transportation), 60B10. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let μ and ν be laws with finite first moments on a complete separable metric space. The Wasserstein distance W₁(μ,ν) is the supremum of ∫f dμ − ∫f dν over functions f with Lipschitz constant at most one.

**Problem.** Mix two pairs of probability measures with the same weight in each coordinate. The W₁ distance of the mixed pair is at most the weighted average of the two original distances.

**How the definition helps.** Each difference ∫f dμ − ∫f dν is linear in the pair (μ,ν) (our own). A supremum of linear functions is convex, and this is joint convexity (our own). The Kantorovich–Rubinstein theorem says that this supremum equals the least mean distance E\[d(X,Y)\] over couplings of μ and ν. Without the dual formula, one instead mixes couplings whose costs are close to the two original distances (our own).

**Wikipedia:** [Wasserstein metric](https://en.wikipedia.org/wiki/Wasserstein_metric). It says: “This form shows that W₁ is an integral probability metric.”

**Sources:**

- [Cédric Villani, Optimal Transport: Old and New, Springer (2009), Theorem 5.10](https://doi.org/10.1007/978-3-540-71050-9)

### Boundary shape derivatives reduce domain sensitivity to normal velocity integrals

**Remember:** Hadamard's structure theorem concentrates first-order shape sensitivity onto normal velocity on ∂Ω.

*Makes the theorem clean to state or prove.* Rank \#10880. MSC 49Q12 (Sensitivity analysis for optimization problems on manifolds), 49Q10, 74P20. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In shape optimization, a cost functional J(Ω) depending on a variable domain Ω (often through a PDE state) is differentiated along domain-deforming velocity fields V to obtain the shape derivative dJ(Ω; V).

**Problem.** By the Hadamard–Zolésio structure theorem, the shape derivative of a smooth functional depends only on the normal trace V · n along the boundary ∂Ω, immediately yielding steepest-descent boundary motions.

**How the definition helps.** Tangential boundary flows reparameterize ∂Ω without changing the geometric set Ω, so they lie in the kernel of dJ(Ω; ·) and drop out completely; the hard work is differentiating PDE solutions on moving domains via material derivatives and adjoint states (our own).

**Wikipedia:** [Shape optimization](https://en.wikipedia.org/wiki/Shape_optimization). It says: “The typical problem is to find the shape which is optimal in that it minimizes a certain cost functional while satisfying given constraints.”

**Sources:**

- Delfour and Zolésio, Shapes and Geometries (2011)

### c-cyclical monotonicity characterizes optimal transport plans

**Remember:** A transport plan is optimal exactly when no finite cyclic swap of destinations can lower total transport cost.

*Makes the theorem clean to state or prove.* Rank \#10536. MSC 49Q22 (Optimal transportation). arXiv math.OC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set of pairs is c-cyclically monotone if, for every finite list (x₁,y₁),…,(xₙ,yₙ) of its pairs, shifting the destinations cyclically never lowers the total cost. A transport plan from μ to ν is a probability measure on pairs with marginals μ and ν.

**Problem.** Let X and Y be Polish spaces, which are complete separable metric spaces, and let the cost c be continuous with values in \[0,∞\]. A transport plan of finite cost is optimal exactly when it is concentrated on a c-cyclically monotone set.

**How the definition helps.** If the support had a cheaper cycle, continuity would let a small mass be rerouted along it at lower cost, so optimal plans are cyclically monotone (our own). Pratelli’s Theorem B supplies the converse for continuous costs, including infinite values.

**Paper or page:** [60 years of cyclic monotonicity: a survey](https://arxiv.org/abs/2308.07682v2). It says: “a finite transport plan γ ∈ Π(μ,ν) is optimal if and only if it is concentrated on a c-cyclically monotone set.”

**Sources:**

- [L. De Pascale, A. Kausamo, K. Wyczesany, 60 years of cyclic monotonicity: a survey, arXiv:2308.07682v2 (2023)](https://arxiv.org/abs/2308.07682v2)
- [Aldo Pratelli, On the sufficiency of c-cyclical monotonicity for optimality of transport plans, Mathematische Zeitschrift (2008)](https://doi.org/10.1007/s00209-007-0191-7)

### The Mumford–Shah functional balances smooth regions against jump boundaries

**Remember:** Penalizing ∫\|∇u\|² plus jump length Hⁿ⁻¹(K) allows sharp edges while keeping compactness for segmentation.

*Makes the theorem clean to state or prove.* Rank \#11427. MSC 49Q20 (Variational problems in a geometric measure-theoretic setting), 49J45. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an observed image g on Ω ⊂ ℝⁿ, the Mumford–Shah functional pairs a closed jump set K with a smooth function u on Ω ∖ K and minimizes ∫<sub>Ω ∖ K</sub> \|∇u\|² dx + β Hⁿ⁻¹(K) + α ∫\_Ω (u − g)² dx.

**Problem.** Relaxing K to the jump set S<sub>u</sub> of a special function of bounded variation (SBV) makes the Mumford–Shah functional lower semicontinuous and guarantees a global minimizer (Ambrosio–De Giorgi).

**How the definition helps.** Ordinary Sobolev spaces forbid sharp edges, while unrestricted piecewise-smooth functions allow dense networks of tiny cracks (our own). Adding the Hausdorff measure penalty Hⁿ⁻¹(K) controls edge length and, in SBV, supplies compactness for the direct method (our own).

**Wikipedia:** [Mumford–Shah functional](https://en.wikipedia.org/wiki/Mumford%E2%80%93Shah_functional). It says: “The functional penalizes the distance between the model and the input image, the lack of smoothness of the model within the sub-regions, and the length of the boundaries of the sub-regions.”

**Sources:**

- David Mumford and Jayant Shah, Optimal approximations by piecewise smooth functions and associated variational problems, Comm. Pure Appl. Math. 42 (1989), 577–685

### Brenier maps make polar factorization of vector fields a one-line consequence

**Remember:** Taking ∇φ to be the Brenier map from μ to ξ\#μ factors any vector field ξ = (∇φ) ∘ σ with measure-preserving σ.

*True by definition.* Rank \#13303. MSC 49Q22 (Optimal transportation), 35J96. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Brenier map from μ to ν is the unique gradient of a convex function that pushes μ forward to ν, that is, carries μ onto ν.

**Problem.** Let Ω be convex with an absolutely continuous measure μ, and let ξ: Ω → ℝⁿ be square-integrable with image measure ξ\#μ absolutely continuous. Then ξ = (∇φ)∘σ for a convex φ and a map σ that preserves μ, and both factors are unique almost everywhere.

**How the definition helps.** Take ∇φ as the Brenier map from μ to ξ\#μ and set σ = ∇φ\*∘ξ; then (∇φ)∘σ = ξ almost everywhere (our own). The map σ preserves μ because ξ carries μ to ξ\#μ and ∇φ\* carries it back; uniqueness comes from Brenier’s theorem, where the work lies (our own). Take ξ(x) = Mx and μ uniform on a ball centred at 0. Then this is the polar decomposition M = PO, with P positive definite and O orthogonal (our own).

**Wikipedia:** [Polar factorization theorem](https://en.wikipedia.org/wiki/Polar_factorization_theorem). It says: “Then there is a convex function φ : Ω → ℝ and a map σ : Ω → Ω preserving μ such that ξ = (∇φ) ∘ σ”

**Sources:**

- [Yann Brenier, Polar factorization and monotone rearrangement of vector-valued functions, Communications on Pure and Applied Mathematics 44 (1991), 375–417](https://doi.org/10.1002/cpa.3160440402)

### Higher moment bounds give p-Wasserstein compactness

**Remember:** Bounding qth moments for q &gt; p controls pth-power tails uniformly, upgrading weak compactness to W<sub>p</sub> compactness.

*Rules out counterexamples.* Rank \#12203. MSC 49Q22 (Optimal transportation). arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The p-Wasserstein distance between two probability measures is the pth root of the least mean pth power of travel distance over joint laws with those coordinate laws. The qth moment of a measure is the mean qth power of distance from the origin.

**Problem.** For 1 ≤ p &lt; q, probability measures on Euclidean space with qth moment at most K form a compact set in p-Wasserstein distance.

**How the definition helps.** For q &gt; p, a bound K on the qth moment leaves mass at most K/R<sup>q</sup> beyond radius R and pth moment at most K·R<sup>(p−q)</sup> there (our own). The tail bound gives tightness, so Prokhorov’s theorem gives a weakly convergent subsequence, whose limit keeps the qth moment bound (our own). The uniformly small pth moment beyond R upgrades weak convergence to p-Wasserstein convergence (our own). With only a pth moment bound, mass n⁻ᵖ at n and the rest at zero loses its whole moment in the weak limit (our own).

**Paper or page:** [Viscosity Solutions of Fully second-order HJB Equations in the Wasserstein Space](https://arxiv.org/abs/2501.01612). It says: “Let K &gt; 0 and p₂ &gt; p₁ ≥ 1.”

**Sources:** none listed.

### Strictly convex costs exclude book-shifting ties in optimal transport

**Remember:** Strict convexity of h makes ∇h invertible, uniquely solving ∇ψ(x) = ∇h(x − y) for a single optimal transport map.

*Rules out counterexamples.* Rank \#11961. MSC 49Q22 (Optimal transportation). arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A transport cost is strictly convex if c(x, y) = h(x − y) for a strictly convex function h on ℝⁿ. A transport plan from μ to ν is a joint law of pairs (x, y) with marginals μ and ν, and its cost is the mean of c(x, y). A transport map T is a plan that sits on a graph y = T(x).

**Problem.** Let μ be absolutely continuous, let h be strictly convex with mild growth conditions, and let some plan have finite cost. Then the cost h(x − y) has exactly one optimal transport map, while for the cost \|x − y\| optimal maps can fail to be unique.

**How the definition helps.** For differentiable h, an optimal plan lies where ∇ψ(x) = ∇h(x − y), with ψ an optimal potential of Kantorovich’s dual problem. Where ψ is differentiable, injectivity of ∇h solves this condition for y, so every optimal plan lies on a graph (our own). With cost \|x − y\|, moving uniform mass on \[0, 2\] to \[1, 3\] costs 2 by the shift x ↦ x + 1 (our own). It also costs 2 by fixing \[1, 2\] and moving \[0, 1\] to \[2, 3\], while any strictly convex h makes the shift strictly cheaper (our own).

**Wikipedia:** [Transportation theory (mathematics)](https://en.wikipedia.org/wiki/Transportation_theory_%28mathematics%29). It says: “If the cost function is proportional to Euclidean distance (c(x, y) = α‖x − y‖ for some α &gt; 0) then these two candidates are both optimal.”

**Sources:**

- [Wilfrid Gangbo and Robert J. McCann, The geometry of optimal transportation, Acta Mathematica 177 (1996), 113–161](https://doi.org/10.1007/BF02392620)

### Symmetric decreasing rearrangement proves the ball minimizes the first eigenvalue

**Remember:** Replacing level sets {u &gt; t} by same-volume balls keeps L² norm while lowering ∫\|∇u\|², proving Faber–Krahn.

*Makes the theorem clean to state or prove.* Rank \#4957. MSC 49R05 (Variational methods for eigenvalues of operators), 49Q10, 35P15. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The symmetric decreasing rearrangement u\* of a nonnegative function u on ℝⁿ is the unique radially symmetric, radially decreasing function whose superlevel sets {u\* &gt; t} are balls of the same volume as {u &gt; t}.

**Problem.** Among all bounded open domains Ω ⊂ ℝⁿ of a given volume, the Euclidean ball uniquely minimizes the first Dirichlet eigenvalue λ₁(Ω) of the Laplacian (Rayleigh–Faber–Krahn inequality).

**How the definition helps.** By construction u\* has the exact same L² norm as u, while the Pólya–Szegő inequality (from the coarea formula and isoperimetric inequality) gives ∫\|∇u\*\|² ≤ ∫\|∇u\|² (our own). Comparing Rayleigh quotients immediately yields λ₁(B) ≤ λ₁(Ω) (our own).

**Wikipedia:** [Symmetric decreasing rearrangement](https://en.wikipedia.org/wiki/Symmetric_decreasing_rearrangement). It says: “the symmetric decreasing rearrangement of a function is a function which is symmetric and decreasing, and whose level sets are of the same size as those of the original function.”

**Sources:**

- G. Pólya and G. Szegő, Isoperimetric Inequalities in Mathematical Physics, Princeton University Press (1951)
- Elliott H. Lieb and Michael Loss, Analysis, American Mathematical Society (2001)

### The Einstein–Hilbert scalar-curvature action yields Einstein's field equations

**Remember:** Varying ∫ R √(−g) d⁴x over spacetime metrics forces Einstein's vacuum tensor G<sub>μν</sub> to vanish automatically.

*Makes the theorem clean to state or prove.* Rank \#1190. MSC 49S05 (Variational principles of physics), 83C05, 53Z05. arXiv gr-qc, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Einstein–Hilbert action integrates the Ricci scalar curvature R against the invariant spacetime volume form: S\[g\] = (1/(2κ)) ∫ R √(−g) d⁴x.

**Problem.** Stationarity of the Einstein–Hilbert action under compactly supported metric variations δg<sup>μν</sup> yields Einstein's vacuum field equations R<sub>μν</sub> − ½ R g<sub>μν</sub> = 0 automatically.

**How the definition helps.** Because R is the simplest diffeomorphism-invariant scalar built from g, varying √(−g) gives the −½ R g<sub>μν</sub> term while δR<sub>μν</sub> becomes a pure divergence by the Palatini identity; the hard work is adding the Gibbons–Hawking–York boundary term when the boundary is fixed (our own).

**Wikipedia:** [Einstein–Hilbert action](https://en.wikipedia.org/wiki/Einstein%E2%80%93Hilbert_action). It says: “The Einstein–Hilbert action in general relativity yields the Einstein field equations through the principle of stationary action.”

**Sources:**

- Wald, General Relativity (1984)

### Asplund spaces guarantee generic Fréchet differentiability of convex functions

**Remember:** Banach spaces whose separable subspaces have separable duals make convex functions generically Fréchet smooth.

*Rules out counterexamples.* Rank \#12596. MSC 49J50 (Fréchet and Gateaux differentiability in optimization), 46B20, 49J52. arXiv math.FA, math.OC. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An Asplund space is a Banach space on which every continuous convex function defined on an open convex set is Fréchet differentiable on a dense G\_δ subset (equivalently, every separable subspace has a separable dual).

**Problem.** On every Asplund space, continuous convex functions are generically Fréchet differentiable and fuzzy Fréchet subdifferential calculus rules hold.

**How the definition helps.** Dual separability gives dentable dual slices that localize subgradients to singletons on a residual set by Baire category; the hard work is proving the equivalence between generic Fréchet smoothness and the Radon–Nikodym property of the dual (our own).

**Wikipedia:** [Asplund space](https://en.wikipedia.org/wiki/Asplund_space). It says: “an Asplund space or strong differentiability space is a type of well-behaved Banach space.”

**Sources:**

- Phelps, Convex Functions, Monotone Operators and Differentiability (1993)

### Evolution variational inequalities make metric gradient flows contract

**Remember:** Testing distance decay against every y lets two gradient flows test each other, giving exp(−λt) contraction.

*True by definition.* Rank \#12914. MSC 49J45 (Methods involving semicontinuity and convergence; relaxation). arXiv math.AP, math.OC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A locally absolutely continuous path x in a metric space solves the evolution variational inequality for F and λ if, for every point y and almost every t &gt; 0, ½·d/dt d(x(t),y)² + (λ/2)·d(x(t),y)² ≤ F(y) − F(x(t)). So every comparison point y bounds how fast the squared distance to y can grow, by the energy gap F(y) − F(x(t)).

**Problem.** Let F be finite and lower semicontinuous, and let x and z be solutions continuous at their initial points. For every t ≥ 0 they satisfy d(x(t),z(t)) ≤ exp(−λt)d(x(0),z(0)).

**How the definition helps.** Use each solution as the comparison point for the other and add, so the energy gaps F(z) − F(x) and F(x) − F(z) cancel (our own). A doubling-of-variables argument with two independent times makes this rigorous and leaves D′ ≤ −2λD for D(t) = d(x(t),z(t))² (our own). Integration and continuity at time zero give the bound (our own).

**Paper or page:** [Stability of a class of action functionals depending on convex functions](https://arxiv.org/abs/2106.10908v1). It says: “{\\mathsf{d}}(G<sub>t</sub><sup>f</sup> x<sub>0</sub>,G<sub>t</sub><sup>f</sup> x<sub>1</sub>)\\le e<sup>-\\lambda t</sup>{\\mathsf{d}}(x<sub>0</sub>,x<sub>1</sub>)\\quad \\text{for every $t\\in \[0,+\\infty )$}.”

**Sources:** none listed.

### Adjoint BSDEs enforce adaptedness in the stochastic maximum principle

**Remember:** Pairing costate p<sub>t</sub> with martingale diffusion q<sub>t</sub> in a backward SDE keeps stochastic costates adapted.

*Makes the theorem clean to state or prove.* Rank \#11823. MSC 49K45 (Optimality conditions for problems involving randomness), 60H10, 93E20. arXiv math.OC, math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A backward stochastic differential equation (BSDE) specifies a terminal random variable Y<sub>T</sub> and seeks an adapted pair (Y<sub>t</sub>, Z<sub>t</sub>) solving dY<sub>t</sub> = −g(t, Y<sub>t</sub>, Z<sub>t</sub>) dt + Z<sub>t</sub> dW<sub>t</sub> with respect to a Brownian filtration.

**Problem.** In stochastic optimal control, the adjoint costate solves a linear BSDE whose pair (p<sub>t</sub>, q<sub>t</sub>) enters the stochastic Hamiltonian and yields Peng's stochastic maximum principle.

**How the definition helps.** A deterministic backward ODE cannot stay adapted to future Brownian noise, whereas the extra unknown Z<sub>t</sub> absorbs martingale innovations via martingale representation; the hard work is proving well-posedness of BSDEs and handling second-order adjoints when controls enter diffusion (our own).

**Wikipedia:** [Backward stochastic differential equation](https://en.wikipedia.org/wiki/Backward_stochastic_differential_equation). It says: “A backward stochastic differential equation (BSDE) is a stochastic differential equation with a terminal condition in which the solution is required to be adapted with respect to an underlying filtration.”

**Sources:**

- Yong and Zhou, Stochastic Controls: Hamiltonian Systems and HJB Equations (1999)

### Nonanticipating strategies give differential games a value under Isaacs

**Remember:** Elliott–Kalton strategies let upper and lower values solve Isaacs PDEs, so equal Hamiltonians force equal values.

*Makes the theorem clean to state or prove.* Rank \#11923. MSC 49L25 (Viscosity solutions to Hamilton-Jacobi equations in optimal control and differential games), 49N70, 91A23. arXiv math.OC, math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In a two-player zero-sum differential game, an Elliott–Kalton strategy is a nonanticipating map from the opponent's controls to one's own. The response up to time s depends only on the opponent's control up to time s. The lower value lets the minimizer answer with such a strategy, and the upper value lets the maximizer answer.

**Problem.** Under standard Lipschitz and boundedness conditions, each value is a viscosity solution of its own Hamilton–Jacobi–Isaacs equation, with a max–min or a min–max Hamiltonian. If the two Hamiltonians are equal (the Isaacs condition), the values coincide, so the game has a value.

**How the definition helps.** Nonanticipating strategies make each value satisfy a dynamic programming principle, so each is a viscosity solution of its own Isaacs equation (our own). Under the Isaacs condition the two equations are the same, and the comparison principle forces two solutions with the same terminal cost to agree (our own). Strategies are needed because a player who fixes a whole control in advance cannot react to the opponent (our own). The proof never builds a saddle point of strategies; comparison does the work (our own).

**Paper or page:** [Well-posedness of Hamilton-Jacobi equations in the Wasserstein space: non-convex Hamiltonians and common noise](https://arxiv.org/abs/2312.02324). It says: “and that H⁺ = H⁻ (i.e. the Isaacs condition holds). Then U⁺ = U⁻.”

**Sources:**

- [L. C. Evans and P. E. Souganidis, Differential games and representation formulas for solutions of Hamilton–Jacobi–Isaacs equations, Indiana University Mathematics Journal 33 (1984) 773–797](https://doi.org/10.1512/iumj.1984.33.33040)

### Constrained viscosity solutions encode state constraints without boundary data

**Remember:** Demanding subsolution inside Ω and supersolution on its closure characterizes state-constrained value functions.

*Makes the theorem clean to state or prove.* Rank \#12686. MSC 49L25 (Viscosity solutions to Hamilton-Jacobi equations in optimal control and differential games), 35F30, 49J15. arXiv math.OC, math.AP. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let u be continuous on the closure of a bounded open set Ω. It is a constrained viscosity solution when it is a subsolution in Ω and a supersolution on the closure, boundary points included. No boundary values are prescribed: the supersolution test at boundary points replaces them.

**Problem.** Consider a discounted infinite-horizon control problem whose trajectories must stay in the closure of Ω, and suppose that at each boundary point some control points strictly into Ω. Then the value function is continuous and is the unique constrained viscosity solution of the Hamilton–Jacobi–Bellman equation (Soner).

**How the definition helps.** The subsolution inequality uses arbitrary constant controls, which may leave the closed set at a boundary point. So the definition asks for it only inside (our own). The supersolution inequality comes from nearly optimal admissible controls, which exist at every point of the closed set, so it is kept up to the boundary (our own). Soner's comparison principle, which uses the inward-pointing condition, then gives uniqueness without any boundary data (our own).

**Paper or page:** [Nonzero-sum stochastic impulse games with an application in competitive retail energy markets](https://arxiv.org/abs/2112.10213). It says: “The value function vκⁱ is continuous on \[0,T)×𝒮 and is the unique (in \[0,T)×𝒮) constrained viscosity solution to the system of QVIs”

**Sources:**

- [H. M. Soner, Optimal control with state-space constraint I, SIAM Journal on Control and Optimization 24 (1986) 552–561](https://doi.org/10.1137/0324032)

### Ellipticity forces weak minimizers of regular analytic Lagrangians to be analytic

**Remember:** Uniform convexity of an analytic scalar Lagrangian bootstraps weak Sobolev minimizers to real-analytic ones.

*Makes the theorem clean to state or prove.* Rank \#4297. MSC 49N60 (Regularity of solutions in optimal control), 35B65, 35J20. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Hilbert's nineteenth problem asks whether every minimizer of a regular (uniformly convex / elliptic) real-analytic variational integral ∫ L(∇u) dx is automatically smooth and real-analytic.

**Problem.** By the De Giorgi–Nash–Moser theorem combined with Schauder theory, weak H¹ minimizers of uniformly elliptic scalar analytic Lagrangians are C<sup>∞</sup> and real-analytic.

**How the definition helps.** Differentiating the Euler–Lagrange equation shows each derivative ∂<sub>i</sub> u solves a uniformly elliptic divergence-form PDE with bounded measurable coefficients, launching a bootstrap from L² to C<sup>α</sup> to C<sup>ω</sup>; the hard work is De Giorgi's and Nash's breakthrough bridging L² to C<sup>α</sup> regularity (our own).

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “It asks whether the solutions of regular problems in the calculus of variations are always analytic.”

**Sources:**

- Giusti, Direct Methods in the Calculus of Variations (2003)

### McKean–Vlasov dynamics capture infinite-player mean-field control limits

**Remember:** Letting an SDE's drift and diffusion depend on its own law models the infinite-player mean-field limit.

*Makes the theorem clean to state or prove.* Rank \#11657. MSC 49N80 (Mean field games and control), 60H10, 91A16. arXiv math.PR, math.OC. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A McKean–Vlasov process solves a stochastic differential equation dX<sub>t</sub> = b(X<sub>t</sub>, Law(X<sub>t</sub>), u<sub>t</sub>) dt + σ(X<sub>t</sub>, Law(X<sub>t</sub>), u<sub>t</sub>) dW<sub>t</sub> whose coefficients depend on the state's own probability law.

**Problem.** As the number of symmetrically interacting controlled agents tends to infinity, empirical dynamics converge by propagation of chaos to a single McKean–Vlasov optimal control problem.

**How the definition helps.** Replacing N−1 coupled empirical particles by the deterministic law μ<sub>t</sub> = Law(X<sub>t</sub>) collapses an N-dimensional control system to one representative agent coupled to a distribution flow; the hard work is proving existence and uniqueness of the fixed-point law via Wasserstein contractions or Lasry–Lions monotonicity (our own).

**Wikipedia:** [McKean–Vlasov process](https://en.wikipedia.org/wiki/McKean%E2%80%93Vlasov_process). It says: “a McKean–Vlasov process is a stochastic process described by a stochastic differential equation where the coefficients of the diffusion depend on the distribution of the solution itself.”

**Sources:**

- Carmona and Delarue, Probabilistic Theory of Mean Field Games with Applications (2018)

### Momentum variables make the dynamic Wasserstein problem convex

**Remember:** Momentum m = ρv linearizes mass conservation ∂ₜρ + div m = 0 and makes kinetic energy \|m\|²/ρ jointly convex.

*Makes the theorem clean to state or prove.* Rank \#12620. MSC 49Q22 (Optimal transportation). arXiv math.AP, math.OC. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The momentum of a path of measures with density ρ(t, x) and velocity field v(t, x) is m = ρv. In the variables (ρ, m), conservation of mass is the linear continuity equation ∂ₜρ + div m = 0, and the kinetic energy density is \|m\|²/ρ.

**Problem.** The squared Wasserstein distance W₂(μ, ν)² is the minimum of ∫₀¹∫\|m\|²/ρ dx dt. The minimum is over pairs (ρ, m) that solve the continuity equation and join μ to ν.

**How the definition helps.** The energy density \|m\|²/ρ is jointly convex in (ρ, m), because it is the perspective ρ·f(m/ρ) of f(m) = \|m\|². So in the variables (ρ, m) both the constraint and the energy are convex, and convex duality and convex solvers apply, while in (ρ, v) neither is (our own). The equality with W₂² itself is the real work, and it rests on Brenier’s theorem (our own). The minimizer moves each particle along a straight line at constant speed, with displacement given by the Brenier map (our own).

**Wikipedia:** [Wasserstein metric](https://en.wikipedia.org/wiki/Wasserstein_metric). It says: “Benamou &amp; Brenier found a dual representation of W₂ by fluid mechanics, which allows efficient solution by convex optimization.”

**Sources:**

- [Jean-David Benamou and Yann Brenier, A computational fluid mechanics solution to the Monge–Kantorovich mass transfer problem, Numerische Mathematik 84 (2000), 375–393](https://doi.org/10.1007/s002110050002)

### Currents turn Stokes' theorem into a distributional boundary for area minimization

**Remember:** Defining a k-surface as a functional T on k-forms with (∂T)(ω) = T(dω) gives compactness for Plateau's problem.

*Makes the theorem clean to state or prove.* Rank \#10325. MSC 49Q15 (Geometric measure and integration theory, integral and normal currents in optimization), 49Q05, 28A75. arXiv math.DG, math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A k-current T on a manifold M is a continuous linear functional on compactly supported smooth k-forms, generalizing integration over oriented k-submanifolds. Its boundary is defined dually by (∂T)(ω) = T(dω), and its mass M(T) is sup{T(ω) : \|ω\| ≤ 1}.

**Problem.** In any dimension and codimension, every integral (k − 1)-boundary in ℝⁿ is spanned by an area-minimizing integral k-current (Federer–Fleming existence theorem for Plateau's problem).

**How the definition helps.** Dualizing the boundary operator makes ∂T continuous under weak convergence, while defining mass as a supremum makes mass lower semicontinuous automatically (our own). The deep work moves into the Federer–Fleming compactness theorem for integer-multiplicity rectifiable currents of bounded mass and boundary mass (our own).

**Wikipedia:** [Current (mathematics)](https://en.wikipedia.org/wiki/Current_%28mathematics%29). It says: “a k-current in the sense of Georges de Rham is a functional on the space of compactly supported differential k-forms, on a smooth manifold M.”

**Sources:**

- Herbert Federer and Wendell H. Fleming, Normal and integral currents, Annals of Mathematics 72 (1960), 458–520

### Varifold stationarity survives weak limits

**Remember:** Recording tangent planes in a measure V(x, S) makes ∫ div<sub>S</sub> X dV = 0 linear in V, so weak limits stay stationary.

*True by definition. Confidence: medium.* Rank \#11310. MSC 49Q15 (Geometric measure and integration theory, integral and normal currents in optimization), 58E12. arXiv math.DG, math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A k-dimensional varifold on an open subset of ℝⁿ is a locally finite Radon measure V on pairs (x,S) of a point and an unoriented k-dimensional linear subspace. It is stationary if ∫ div<sub>S</sub> X(x) dV(x,S) = 0 for every smooth compactly supported vector field X. Here div<sub>S</sub> X is the trace of the derivative of X restricted to S.

**Problem.** A weak limit of stationary varifolds is stationary.

**How the definition helps.** Because the plane S is recorded, div<sub>S</sub> X(x) is a continuous compactly supported function of the pair (x,S) (our own explanation). Weak convergence means convergence of the integrals of all such functions, so the limit’s first variation is a limit of zeros. The first variation formula identifies this test with stationarity under smooth deformations.

**Paper or page:** [Weyl Law and convergence in the classical limit for min-max nonlocal minimal surfaces](https://arxiv.org/abs/2406.12162v4). It says: “the limit integral stationary varifold”

**Sources:**

- [W. K. Allard, On the First Variation of a Varifold (1972)](https://doi.org/10.2307/1970868)

### Palatini variation decouples metric and connection to simplify gravity's variation

**Remember:** Varying metric g and connection Γ independently yields Einstein's equations algebraically and Levi-Civita Γ.

*Makes the theorem clean to state or prove.* Rank \#11960. MSC 49S05 (Variational principles of physics), 83C05, 53C05. arXiv gr-qc, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Palatini (first-order) formulation of general relativity treats the metric g<sub>μν</sub> and an affine connection Γ<sup>λ</sup><sub>μν</sub> as independent variables in the action S\[g, Γ\] = ∫ g<sup>μν</sup> R<sub>μν</sub>(Γ) √(−g) d⁴x.

**Problem.** Varying S\[g, Γ\] independently recovers both metric compatibility (Γ equals the Levi-Civita connection) and Einstein's field equations using only first derivatives of the fields.

**How the definition helps.** Decoupling Γ from g eliminates second metric derivatives from the Lagrangian so the g-variation yields Einstein's equation algebraically with no boundary term; the hard work is showing the Γ-variation forces metric compatibility up to projective invariance (our own).

**Wikipedia:** [Palatini variation](https://en.wikipedia.org/wiki/Palatini_variation). It says: “In the Palatini variational method one takes as independent field variables not only the ten components gμν but also the forty components of the affine connection”

**Sources:**

- Misner, Thorne, and Wheeler, Gravitation (1973)

### The Helmholtz operator decides which field equations come from a Lagrangian

**Remember:** In the exact Euler–Lagrange complex, a field equation comes from a Lagrangian iff the Helmholtz operator kills it.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12661. MSC 49S05 (Variational principles of physics), 58A20, 58E30. arXiv math.DG, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A source form encodes a system of differential equations for fields, as the Euler–Lagrange form of a Lagrangian does. In the Euler–Lagrange complex, one map sends each Lagrangian to its Euler–Lagrange source form, and the next map, the Helmholtz operator, acts on source forms. The composite of these two maps is zero, so the Helmholtz operator annihilates every Euler–Lagrange form.

**Problem.** A system given by a source form on a trivial vector bundle over Minkowski spacetime comes from a Lagrangian exactly when the Helmholtz operator annihilates that form. This characterizes the inverse problem of the calculus of variations.

**How the definition helps.** The theorem is exactness of the Euler–Lagrange complex at source forms: a source form that the Helmholtz operator annihilates is an Euler–Lagrange form. Anderson’s exactness theorem for the variational bicomplex supplies this exactness on the stated bundle. The connection to the inverse problem is our own.

**nLab:** [A first idea of quantum field theory -- Lagrangians](https://ncatlab.org/nlab/show/A+first+idea+of+quantum+field+theory+--+Lagrangians). It says: “By definition of exact sequence, the Helmholtz operator detects whether a partial differential equation on field histories, induced by a variational differential form”

**Sources:**

- [Ian M. Anderson, Thomas Duchamp, On the existence of global variational principles, American Journal of Mathematics 102 (1980) 781–868](https://doi.org/10.2307/2374195)
