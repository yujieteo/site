### Prefix cylinders make periodic sequences dense in the full shift

**Remember:** Full-shift open sets fix finite prefixes, so repeating any prefix puts a periodic sequence in every open set.

*True by definition.* Rank \#9001. MSC 37B10 (Symbolic dynamics), 37C25. arXiv math.DS. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The one-sided full shift is the space of all infinite sequences over a nonempty finite alphabet, and the shift deletes the first letter. Two sequences are close when they share a long prefix, a long string of initial letters.

**Problem.** Periodic sequences are dense in the full shift. This means every finite prefix occurs at the start of a sequence that repeats forever.

**How the definition helps.** Closeness by prefixes means that approximating a sequence only requires copying finitely many letters (our own). Repeating a given nonempty prefix forever gives a periodic sequence with that prefix (our own). The cylinders, which fix a prefix, form a basis, so prefixes test all neighborhoods (our own).

**Paper or page:** [Improved Bounds For Some Asymptotic Formulas for Counting Words in Shift Spaces](https://arxiv.org/abs/2207.13898v5). It says: “All the cylinders form a countable clopen basis.”

**Sources:** none listed.

### Topological conjugacy preserves least periods by matching each step

**Remember:** A conjugacy h with h ∘ f = g ∘ h matches all iterates h ∘ fⁿ = gⁿ ∘ h, preserving every least period.

*Rules out counterexamples.* Rank \#4730. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37C15. arXiv math.DS. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A topological conjugacy between maps f and g is a homeomorphism h with h ∘ f = g ∘ h. So h carries each step of f to a step of g.

**Problem.** A topological conjugacy h between f and g maps the points of each least period for f bijectively onto those for g.

**How the definition helps.** By induction h ∘ fⁿ = gⁿ ∘ h, and h is injective, so fⁿ(x) = x exactly when gⁿ(h(x)) = h(x) (our own). So x and h(x) have the same least period (our own). A step-matching map that is onto but not injective can collapse a two-cycle to a fixed point (our own).

**Wikipedia:** [Topological conjugacy](https://en.wikipedia.org/wiki/Topological_conjugacy). It says: “orbits of g are mapped to homeomorphic orbits of f through the conjugation.”

**Sources:** none listed.

### Flow maps compose because time shifts preserve autonomous solutions

**Remember:** For autonomous x′ = f(x), the flow Φₜ advances states by time t, so time-shift symmetry gives Φₛ ∘ Φₜ = Φₛ₊ₜ.

*True by definition.* Rank \#3075. MSC 37C10 (Dynamics induced by flows and semiflows), 34A12. arXiv math.DS, math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an autonomous equation x′ = f(x), whose right side does not depend on time, the flow map Φₜ sends each state to the state reached after time t.

**Problem.** If the equation has unique solutions for all real times, Φₜ ∘ Φₛ = Φₜ₊ₛ and Φ₋ₜ is the inverse of Φₜ.

**How the definition helps.** Because time does not appear in the equation, a solution shifted in time is again a solution (our own). So, as functions of t, both Φₜ(Φₛ(x)) and Φₜ₊ₛ(x) solve the equation and start at Φₛ(x), and uniqueness makes them equal (our own). Setting s = −t gives the inverse, since Φ₀ leaves every state unchanged.

**nLab:** [flow of a vector field](https://ncatlab.org/nlab/show/flow+of+a+vector+field). It says: “This yields an action of the additive group (ℝ,+) of real numbers”

**Sources:** none listed.

### Subtracting the identity finds a fixed point on a closed interval

**Remember:** Writing fixed points of f as zeros of f(x) − x turns the 1D Brouwer theorem into an intermediate-value sign change.

*Rules out counterexamples.* Rank \#8266. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A fixed point of a map f is a point x with f(x) = x. The displacement of f is the function f(x) − x, so the fixed points of f are the zeros of its displacement.

**Problem.** Every continuous map from a nonempty closed bounded interval to itself has a fixed point.

**How the definition helps.** A self-map f of \[a, b\] satisfies f(a) ≥ a and f(b) ≤ b, because the closed interval includes its endpoints (our own). So the displacement f(x) − x is at least 0 at a and at most 0 at b, and the intermediate value theorem gives a zero (our own). On the open interval (0, 1), the map x ↦ (x + 1)/2 has no fixed point (our own).

**Paper or page:** [Brouwer's Fixed Point Theorem/One-Dimensional Version](https://proofwiki.org/wiki/Brouwer's_Fixed_Point_Theorem/One-Dimensional_Version). It says: “a continuous real function from a closed real interval to itself fixes some point of that interval.”

**Sources:** none listed.

### Unfolding makes corner hits rational

**Remember:** Unfolding reflects the square across each wall, turning billiard rays into straight lines on an integer grid.

*True by definition.* Rank \#9002. MSC 37C83 (Dynamical systems with singularities (billiards, etc.)). arXiv math.DS. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Unfold the billiard in a unit square: at each bounce, reflect the table across the wall and continue the ray straight into the reflected square. The reflected squares tile the plane, and their corners are the integer lattice points.

**Problem.** A ray that starts at a corner of a square with irrational slope never reaches a corner again.

**How the definition helps.** A path from a corner reaches another corner exactly when the straight unfolded ray hits another lattice point (our own). A line through two lattice points has rational slope or is vertical, so an irrational slope never does (our own). Equal angles at each bounce make the reflected path straight (our own).

**Paper or page:** [Periodic orbits for square and rectangular billiards](https://arxiv.org/abs/2410.18316v2). It says: “If a billiard trajectory starts at a vertex with an irrational slope then it never terminates at a vertex on the square billiard.”

**Sources:**

- [Periodic orbits for square and rectangular billiards](https://arxiv.org/abs/2410.18316v2)

### The logistic family showcases the universal unimodal transition to chaos

**Remember:** Iterating x<sub>n+1</sub> = rx<sub>n</sub>(1 − x<sub>n</sub>) turns one quadratic bend into period-doubling cascades, windows, and chaos.

*Makes the theorem clean to state or prove.* Rank \#2579. MSC 37E05 (Dynamical systems involving maps of the interval), 37G15. arXiv math.DS, nlin.CD. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The logistic map is the one-parameter quadratic family f<sub>r</sub>(x) = rx(1 − x) on \[0, 1\] for 0 ≤ r ≤ 4, with a single nondegenerate critical maximum at x = 1/2.

**Problem.** As r increases from 0 to 4, the logistic map transitions from a globally attracting fixed point through an infinite period-doubling cascade (accumulating at r<sub>∞</sub> ≈ 3.5699) into interleaved chaotic bands and periodic windows, culminating in full conjugacy to the tent map at r = 4.

**How the definition helps.** Because every smooth unimodal map with a quadratic critical point has the same topological kneading structure, studying the minimal polynomial rx(1 − x) exposes the entire Sharkovskii, Feigenbaum, and Jakobson hierarchy in one equation (our own). Proving density of hyperbolicity (periodic windows) across r ∈ \[0, 4\] took Lyubich and Graczyk–Świątek (1997) (our own).

**Wikipedia:** [Logistic map](https://en.wikipedia.org/wiki/Logistic_map). It says: “It is often referred to as an archetypal example of how complex, chaotic behaviour can arise from very simple nonlinear dynamical equations.”

**Sources:**

- R. M. May, Simple mathematical models with very complicated dynamics, Nature 261 (1976)
- R. L. Devaney, An Introduction to Chaotic Dynamical Systems (2003)

### Hamilton's stationary-action principle makes Euler–Lagrange equations coordinate-free

**Remember:** Defining trajectories as stationary curves of ∫ L dt makes Euler–Lagrange equations coordinate-free.

*True by definition.* Rank \#618. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 70H03, 70H25. arXiv math.DS, math-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a Lagrangian L(q, q̇, t) on configuration velocity space TQ, the action functional of a path q: \[t₀, t₁\] → Q is S\[q\] = ∫<sub>t₀</sub><sup>t₁</sup> L(q(t), q̇(t), t) dt. Hamilton's principle characterizes physical motions as stationary points δS = 0 with fixed endpoints.

**Problem.** Stationary curves of S satisfy the Euler–Lagrange equations d/dt(∂L/∂q̇) − ∂L/∂q = 0 in every generalized coordinate system identically.

**How the definition helps.** Because the scalar integral S\[q\] does not depend on any coordinate chart on Q, its critical points cannot depend on coordinates either, making change-of-variables covariance of Euler–Lagrange equations immediate (our own). Converting stationary points into global minimizers or finding periodic orbits requires convexity, coercivity, and Tonelli–Morse theory (our own).

**Wikipedia:** [Hamilton's principle](https://en.wikipedia.org/wiki/Hamilton%27s_principle). It says: “It states that the dynamics of a physical system are determined by a variational problem for a functional based on a single function, the Lagrangian, which may contain all physical information concerning the system and the forces acting on it.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Springer (1989)

### A logarithmic first integral traps Lotka–Volterra populations on closed cycles

**Remember:** Separating variables gives H = δx − γ ln x + βy − α ln y, a convex invariant whose level sets are closed cycles.

*True by definition.* Rank \#2041. MSC 37N25 (Dynamical systems in biology), 92D25, 34C05. arXiv q-bio.PE, math.DS. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lotka–Volterra predator–prey system ẋ = x(α − βy), ẏ = y(δx − γ) (α, β, γ, δ &gt; 0) models prey density x and predator density y with bilinear predation interaction in the positive quadrant.

**Problem.** Volterra's periodic-cycle and average-population theorem: every trajectory in the open positive quadrant is a closed periodic orbit around (γ/δ, α/β), and the time averages of x(t) and y(t) over any cycle equal the exact equilibrium values (γ/δ, α/β).

**How the definition helps.** Dividing ẏ/ẋ separates x and y immediately, giving the conserved quantity H(x, y) = δx − γ ln x + βy − α ln y whose strict convexity forces all sublevel sets to be nested closed loops (our own). Integrating (ln x)̇ = α − βy over one period T yields 0 = αT − β ∫ y dt, proving Volterra's harvesting principle in one line (our own).

**Wikipedia:** [Lotka–Volterra equations](https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations). It says: “The Lotka–Volterra equations, also known as the Lotka–Volterra predator–prey model, are a pair of first-order nonlinear differential equations, frequently used to describe the dynamics of biological systems in which two species interact, one as a predator and the other as prey.”

**Sources:**

- V. Volterra, Variazioni e fluttuazioni del numero d'individui in specie animali conviventi, Mem. Accad. Lincei 2 (1926) 31–113
- J. D. Murray, Mathematical Biology I: An Introduction, 3rd ed., Springer (2002)

### Inada concavity drives Solow–Swan capital growth to a unique global steady state

**Remember:** Strict concavity and Inada limits f′(0) = ∞, f′(∞) = 0 guarantee a unique globally attracting Solow steady state.

*Rules out counterexamples.* Rank \#5230. MSC 37N40 (Dynamical systems in optimization and economics), 91B62, 34C11. arXiv econ.TH, math.DS. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Solow–Swan growth ODE k̇ = s f(k) − (n + δ) k evolves capital per worker k(t) under a strictly increasing concave production function f(k) satisfying the Inada conditions lim<sub>k→0<sup>+</sup></sub> f′(k) = ∞ and lim<sub>k→∞</sub> f′(k) = 0.

**Problem.** Solow–Swan global convergence theorem: from every positive initial capital k(0) &gt; 0, capital per worker converges monotonically to a unique positive steady state k\* solving s f(k\*)/k\* = n + δ, independent of initial wealth.

**How the definition helps.** Strict concavity makes average product f(k)/k strictly decreasing from ∞ to 0 by the Inada boundary conditions, so the ray (n + δ)k intersects s f(k) at a single positive crossing k\* (our own). Thus k̇ &gt; 0 for 0 &lt; k &lt; k\* and k̇ &lt; 0 for k &gt; k\*, proving global asymptotic stability on the 1D line immediately (our own).

**Wikipedia:** [Solow–Swan model](https://en.wikipedia.org/wiki/Solow%E2%80%93Swan_model). It says: “Mathematically, the Solow–Swan model is a nonlinear system consisting of a single ordinary differential equation that models the evolution of the per capita stock of capital.”

**Sources:**

- R. M. Solow, A contribution to the theory of economic growth, Quart. J. Econ. 70 (1956) 65–94
- T. W. Swan, Economic growth and capital accumulation, Econ. Rec. 32 (1956) 334–361

### Functional graphs decompose every finite-field map into cycles with attached trees

**Remember:** Out-degree 1 forces every component of a finite-field functional graph to be a single cycle with rooted trees.

*True by definition.* Rank \#4954. MSC 37P25 (Dynamical systems over finite ground fields), 05C20. arXiv math.CO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The functional graph G(φ, 𝔽<sub>q</sub>) of a map φ : 𝔽<sub>q</sub> → 𝔽<sub>q</sub> has vertex set 𝔽<sub>q</sub> and directed edges x → φ(x), forming a directed pseudoforest in which every vertex has out-degree exactly 1.

**Problem.** Functional-graph decomposition theorem: every connected component of G(φ, 𝔽<sub>q</sub>) contains exactly one directed periodic cycle together with rooted trees of strictly preperiodic points feeding into it, and random-mapping heuristics predict typical cycle and tail lengths of order √q.

**How the definition helps.** By the pigeonhole principle, following the unique outgoing edge from any vertex in finite 𝔽<sub>q</sub> must eventually repeat a vertex, closing a unique directed cycle for that component (our own). Because no vertex can leave its cycle via a second outgoing edge, all remaining vertices in the component form acyclic trees directed into the cycle (our own).

**Wikipedia:** [Pseudoforest](https://en.wikipedia.org/wiki/Pseudoforest). It says: “In graph theory, a pseudoforest is an undirected graph in which every connected component has at most one cycle. ... Pseudoforests also form graph-theoretic models of functions and occur in several algorithmic problems.”

**Sources:**

- P. Flajolet and A. M. Odlyzko, Random mapping statistics, Adv. Cryptology — EUROCRYPT '89, LNCS 434 (1990) 329–354
- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)

### Measure preservation forces almost every orbit to return infinitely often

**Remember:** Preserving μ(T⁻¹A) = μ(A) on a finite space forces nonreturning sets to have disjoint preimages of measure 0.

*True by definition.* Rank \#1108. MSC 37A05 (Dynamical aspects of measure-preserving transformations), 28D05, 82C03. arXiv math.DS, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A measurable map T on a measure space (X, μ) is measure-preserving if μ(T⁻¹(A)) = μ(A) for every measurable set A. Using preimages handles non-invertible maps cleanly without needing T(A) to be measurable.

**Problem.** Poincaré recurrence theorem: if T preserves a finite measure μ on X, then for every measurable set A, almost every point of A returns to A infinitely many times under iteration.

**How the definition helps.** Let B be the points of A that never return to A; then the preimages T⁻ⁿ(B) are pairwise disjoint and all have equal measure μ(B) (our own). Because the total space has finite measure, infinitely many disjoint equal-measure sets must have μ(B) = 0 (our own).

**Wikipedia:** [Poincaré recurrence theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9_recurrence_theorem). It says: “if a dynamical system has a finite volume and the system's time evolution preserves volume over time, then almost every initial state will eventually return arbitrarily close to its starting position, and it will do so infinitely many times.”

**Sources:**

- H. Poincaré, Sur le problème des trois corps et les équations de la dynamique, Acta Math. 13 (1890) 1–270
- P. Walters, An Introduction to Ergodic Theory (1982)

### Weyl's criterion turns orbit equidistribution into vanishing character sums

**Remember:** Testing orbit hits against characters e<sup>2πikx</sup> turns equidistribution into vanishing exponential sums.

*Makes the theorem clean to state or prove.* Rank \#1593. MSC 37A44 (Relations between ergodic theory and number theory), 11K06. arXiv math.DS, math.NT. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A sequence (s<sub>n</sub>) in \[0, 1) is equidistributed if the fraction of its first N terms landing in every subinterval \[c, d\] converges to d − c. Weyl's criterion replaces interval indicators with the characters x ↦ e<sup>2πikx</sup> for nonzero integers k.

**Problem.** A sequence (s<sub>n</sub>) in ℝ/ℤ is equidistributed if and only if (1/N) ∑<sub>n=1</sub><sup>N</sup> e<sup>2πik s<sub>n</sub></sup> → 0 as N → ∞ for every nonzero integer k.

**How the definition helps.** Because trigonometric polynomials approximate any continuous function uniformly on the circle (Weierstrass), checking averages on the orthogonal basis e<sup>2πikx</sup> suffices to check every continuous function and hence every interval indicator (our own). For irrational rotations s<sub>n</sub> = nα, the geometric series sum is bounded, giving immediate equidistribution (our own).

**Wikipedia:** [Equidistributed sequence](https://en.wikipedia.org/wiki/Equidistributed_sequence). It says: “In mathematics, a sequence (s<sub>1</sub>, s<sub>2</sub>, s<sub>3</sub>, ...) of real numbers is said to be equidistributed, or uniformly distributed, if the proportion of terms falling in a subinterval is proportional to the length of that subinterval.”

**Sources:**

- H. Weyl, Über die Gleichverteilung von Zahlen mod. Eins, Math. Ann. 77 (1916)
- L. Kuipers and H. Niederreiter, Uniform Distribution of Sequences (1974)

### Stationarity turns dependent stochastic processes into shift-invariant dynamics

**Remember:** Shift-invariant finite-dimensional laws make the path law shift-invariant, unlocking Birkhoff's theorem.

*Makes the theorem clean to state or prove.* Rank \#2834. MSC 37A50 (Dynamical systems and their relations with probability theory and stochastic processes), 60G10. arXiv math.DS, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A discrete-time stochastic process (X<sub>n</sub>) is strictly stationary if every finite block (X<sub>n<sub>1</sub>+k</sub>, …, X<sub>n<sub>m</sub>+k</sub>) has the same joint probability distribution for all time shifts k.

**Problem.** The law of a strictly stationary process is a shift-invariant probability measure on sequence space, so Birkhoff's ergodic theorem yields the strong law of large numbers for dependent ergodic processes without independence.

**How the definition helps.** By Kolmogorov's extension theorem, invariance of finite-dimensional distributions is equivalent to invariance of the path measure under the left shift, immediately translating probabilistic averages into ergodic theory (our own). Verifying ergodicity of a concrete dependent process (such as an irreducible Markov chain) is where the probabilistic work goes (our own).

**Wikipedia:** [Stationary process](https://en.wikipedia.org/wiki/Stationary_process). It says: “More formally, the joint probability distribution of the process remains the same when shifted in time.”

**Sources:**

- R. Durrett, Probability: Theory and Examples (2019)
- P. Billingsley, Ergodic Theory and Information (1965)

### Irrational circle rotations make every orbit dense and uniquely ergodic

**Remember:** Translating ℝ/ℤ by irrational θ gives eigenvalues e<sup>2πikθ</sup> ≠ 1 for k ≠ 0, killing all nonconstant Fourier modes.

*True by definition.* Rank \#1940. MSC 37A17 (Homogeneous flows), 37E10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An irrational rotation is the circle map f\_θ(x) = x + θ mod 1 on ℝ/ℤ with θ irrational. Its Koopman operator acts diagonally on the Fourier basis e<sup>2πikx</sup> by multiplication by e<sup>2πikθ</sup>.

**Problem.** For every irrational θ, the rotation f\_θ has no periodic orbits, every orbit is dense in the circle, and Lebesgue measure is its unique invariant Borel probability measure.

**How the definition helps.** Because θ is irrational, e<sup>2πikθ</sup> ≠ 1 for every nonzero integer k, so invariance of a function or measure forces all nonzero Fourier coefficients to vanish, leaving only constants and Lebesgue measure (our own). Density of every orbit follows by the pigeonhole principle or unique ergodicity (our own).

**Wikipedia:** [Irrational rotation](https://en.wikipedia.org/wiki/Irrational_rotation). It says: “Since θ is irrational, the rotation has infinite order in the circle group, and the map f\_θ has no periodic orbits.”

**Sources:**

- A. Katok and B. Hasselblatt, Introduction to the Modern Theory of Dynamical Systems (1995)

### Stretch-cut-stack geometry conjugates the baker's map to a Bernoulli shift

**Remember:** The baker's map doubles x and halves y while stacking halves, shifting the bi-infinite binary digit stream one step.

*True by definition.* Rank \#8088. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37D05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The baker's map on the unit square \[0, 1)² stretches horizontally by 2, compresses vertically by 1/2, and stacks the right half onto the top half: B(x, y) = (2x, y/2) for x &lt; 1/2 and (2x − 1, (y + 1)/2) for x ≥ 1/2.

**Problem.** The baker's map preserves Lebesgue area and is measurably isomorphic to the two-sided Bernoulli (1/2, 1/2) shift, hence is strongly mixing with entropy log 2.

**How the definition helps.** Writing x and y in binary combines their digits into one bi-infinite sequence with the binary point between them; B simply shifts that sequence left by one bit, making area-preservation and Bernoulli isomorphism immediate (our own). Binary rational lines form a measure-zero ambiguity set (our own).

**Wikipedia:** [Baker's map](https://en.wikipedia.org/wiki/Baker%27s_map). It says: “The baker's map can be understood as the bilateral shift operator of a bi-infinite two-state lattice model.”

**Sources:**

- V. I. Arnold and A. Avez, Ergodic Problems of Classical Mechanics (1968)

### Primitive transition graphs give exactly the mixing finite-type shifts

**Remember:** A directed graph is primitive when walks of every large length join any pair, which is exact shift mixing.

*Rules out counterexamples.* Rank \#10136. MSC 37B10 (Symbolic dynamics), 37B05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A graph shift consists of the two-sided walks on a directed graph, read as sequences of vertices. The graph is primitive if every ordered pair of vertices is joined by walks of every sufficiently large length.

**Problem.** Suppose every vertex of a finite directed graph occurs in a two-sided walk. Its shift is mixing, meaning every allowed block can follow any other at every sufficiently large separation, exactly when the graph is primitive.

**How the definition helps.** Placing one allowed block after another at separation n means finding a walk of about that length between them (our own). So mixing asks for walks of every large length between any two vertices, which is primitivity (our own). A directed three-cycle is strongly connected but returns only at multiples of three, so it is not mixing (our own).

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “It consists of sequences whose transitions between consecutive letters are only those allowed by the graph.”

**Sources:** none listed.

### Finite forbidden words make shift spaces closed and shift-invariant

**Remember:** A shift space avoids forbidden finite words, so violations sit in open cylinders, making the shift closed.

*Rules out counterexamples.* Rank \#6372. MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A two-sided shift space is the set of all sequences over a finite alphabet in which no word from a given list of forbidden finite words appears anywhere. A cylinder is the set of sequences that show a given block at a given position, and the cylinders are the basic open sets (our own).

**Problem.** A set of two-sided sequences is a shift space exactly when it is closed and invariant under shifts in both directions.

**How the definition helps.** Each sequence containing a forbidden word lies in a cylinder of such sequences, so the complement is open (our own). Conversely, a sequence outside a closed invariant set lies in a cylinder missing the set, and invariance forbids that block at every position (our own). Binary sequences with finitely many ones are invariant but not closed, so invariance alone is not enough (our own).

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “the set of all infinite patterns that do not contain any forbidden finite pattern of F.”

**Sources:** none listed.

### Minimal invariant sets give recurrent points

**Remember:** A minimal set is a smallest nonempty closed invariant set, forcing every orbit inside it to return.

*True by definition. Confidence: medium.* Rank \#9151. MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems). arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a continuous map f, the ω-limit set ω(x) is the set of limits of the iterates of x at times tending to infinity. A point x is recurrent if x lies in ω(x). A minimal set is a nonempty closed set that f maps into itself and that contains no smaller such set.

**Problem.** Every continuous map from a nonempty compact metric space to itself has a recurrent point. In fact, every point in a minimal set is recurrent.

**How the definition helps.** For x in a minimal set M, ω(x) is a nonempty closed subset of M that f maps into itself. Minimality makes ω(x) equal to M, so x lies in ω(x). A minimal set exists by Zorn's lemma and compactness.

**Wikipedia:** [Recurrent point](https://en.wikipedia.org/wiki/Recurrent_point). It says: “A point x ∈ X is said to be recurrent (for f) if x ∈ ω(x), i.e. if x belongs to its ω-limit set.”

**Sources:** none listed.

### Overlapping blocks turn finite rules into a directed graph

**Remember:** Recoding letters as overlapping m-blocks turns any shift of finite type into walks on a finite directed graph.

*True by definition.* Rank \#11004. MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A shift of finite type is the set of sequences over a finite alphabet that avoid a finite list of forbidden words. Let each forbidden word have length at most m + 1, with m ≥ 1. The higher block code replaces each letter by the block of length m that starts there.

**Problem.** The higher block code is a reversible, continuous correspondence between the original shift and a shift whose rules test only adjacent pairs. It respects each shift step.

**How the definition helps.** Consecutive blocks must overlap in m − 1 letters and together contain no forbidden word, which is a test on adjacent pairs (our own). Every forbidden word fits in a window of m + 1 letters, so the pair tests catch them all (our own). Reading each block's first letter reverses the code, and both directions use finitely many letters per position (our own).

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “Up to a local recoding of letters, every subshift of finite type can be described by such a directed graph.”

**Sources:** none listed.

### Shifting the sequence makes ω-limit sets invariant under the flow

**Remember:** Defining ω(x) as limits of Φ<sub>t<sub>n</sub></sub>(x) as t<sub>n</sub> → ∞ lets shifting t<sub>n</sub> by s prove Φ<sub>s</sub>(ω(x)) = ω(x) immediately.

*True by definition.* Rank \#2113. MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems), 34C05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a flow Φ on a metric space, the ω-limit set of x is the set of limits of Φₜₙ(x) along times tₙ tending to infinity.

**Problem.** For a continuous flow defined for every real time, every time map takes the ω-limit set onto itself.

**How the definition helps.** If Φₜₙ(x) tends to y, then the times tₙ + s still tend to infinity. The position at time tₙ + s is Φₛ(Φₜₙ(x)), which tends to Φₛ(y) by continuity and the flow law (our own). So Φₛ maps the ω-limit set into itself. Applying this with −s gives the reverse inclusion (our own).

**Wikipedia:** [Limit set](https://en.wikipedia.org/wiki/Limit_set). It says: “Both sets are f-invariant”

**Sources:** none listed.

### Closed shift spaces stay closed under sliding block codes

**Remember:** Shift spaces are compact closed invariant subsets, so continuous sliding block codes map them to shift spaces.

*True by definition.* Rank \#8223. MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The full shift is the space of all two-sided sequences over a finite alphabet, with the product topology. A shift space is a closed subset of the full shift that the left shift maps onto itself. A sliding block code is a continuous map from a shift space to a full shift that commutes with the left shift.

**Problem.** The image of a shift space under a sliding block code is again a shift space.

**How the definition helps.** The full shift is compact, so a shift space is compact and its continuous image is compact, hence closed. The image is unchanged by the shift because the code commutes with it.

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “An equivalent way to define a shift space is to take a set of forbidden patterns”

**Sources:** none listed.

### Devaney chaos needs no metric, because sensitivity follows from the rest

**Remember:** On an infinite metric space, topological transitivity plus dense periodic points force sensitivity.

*True by definition. Confidence: medium.* Rank \#1078. MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37B20. arXiv math.DS. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A continuous map of an infinite metric space is Devaney chaotic when it is transitive and its periodic points are dense. Transitive means that for any nonempty open sets U and V, some forward iterate of U meets V.

**Problem.** On infinite metric spaces, topological conjugacy preserves Devaney chaos. It need not preserve sensitive dependence alone, which says that near every point some point later moves a fixed distance away.

**How the definition helps.** Both conditions use only open sets and orbits, so a conjugacy preserves them (our own). The theorem of Banks, Brooks, Cairns, Davis and Stacey says that they imply sensitive dependence on infinite metric spaces, so nothing metric is lost. On a non-compact space, a change of metric can destroy sensitive dependence alone (our own).

**Wikipedia:** [Chaos theory](https://en.wikipedia.org/wiki/Chaos_theory). It says: “In some cases, the last two properties above have been shown to actually imply sensitivity to initial conditions.”

**Sources:**

- [J. Banks, J. Brooks, G. Cairns, G. Davis, P. Stacey, On Devaney's definition of chaos, American Mathematical Monthly 99 (1992) 332–334](https://doi.org/10.1080/00029890.1992.11995856)

### Continuous maps give bijective cellular automata local inverses

**Remember:** Compactness of the full shift gives any bijective continuous shift-commuting cellular automaton a local inverse.

*True by definition.* Rank \#10652. MSC 37B15 (Dynamical aspects of cellular automata), 68Q80. arXiv math.DS, nlin.CG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A cellular automaton is a continuous map of the full shift to itself that commutes with the left shift. The full shift is the space of two-sided sequences over a finite alphabet, with the product topology.

**Problem.** If a cellular automaton is a bijection, its inverse is also a cellular automaton. So the inverse applies one rule at each cell using a fixed finite window.

**How the definition helps.** A continuous bijection of the compact Hausdorff full shift has a continuous inverse, and the inverse commutes with the shift because the forward map does. So the inverse is a cellular automaton. The Curtis–Hedlund–Lyndon theorem says that every cellular automaton applies one rule at each cell using a fixed finite window. A forward window gives no direct inverse window.

**Wikipedia:** [Curtis–Hedlund–Lyndon theorem](https://en.wikipedia.org/wiki/Curtis%E2%80%93Hedlund%E2%80%93Lyndon_theorem). It says: “It follows by a compactness argument that the function mapping each configuration to its predecessor is itself continuous in the shift space, and it is clearly also shift-invariant.”

**Sources:**

- [G. A. Hedlund, Endomorphisms and automorphisms of the shift dynamical system, Math. Systems Theory 3 (1969) 320–375](https://doi.org/10.1007/BF01691062)

### Jordan separation forces bounded equilibrium-free planar orbits onto limit cycles

**Remember:** A closed planar curve traps orbits inside or outside, so any bounded equilibrium-free ω-limit set must be a periodic orbit.

*Rules out counterexamples.* Rank \#2112. MSC 37C27 (Periodic orbits of vector fields and flows), 34C05, 37E35. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A trapping region for a planar flow is a compact forward-invariant subset containing no equilibria; the ω-limit set ω(x) collects all limit points of Φ<sub>t</sub>(x) as t → +∞.

**Problem.** By the Poincaré–Bendixson theorem, a nonempty compact ω-limit set of a C¹ planar flow containing no equilibrium points must be a single periodic orbit, ruling out chaos in autonomous 2D flows.

**How the definition helps.** By the Jordan curve theorem, a trajectory crossing a transverse segment twice traps all future motion on one side of the loop, forcing monotonic crossings along any transverse arc and preventing dense recurrence (our own). On the 2-torus or in ℝ³, curves no longer separate space, allowing dense orbits and strange attractors (our own).

**Wikipedia:** [Poincaré–Bendixson theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Bendixson_theorem). It says: “Given a differentiable real dynamical system defined on an open subset of the plane, every non-empty compact ω-limit set of an orbit, which contains only finitely many fixed points, is either a fixed point, a periodic orbit, or a connected set composed of a finite number of fixed points together with homoclinic and heteroclinic orbits connecting these.”

**Sources:**

- I. Bendixson, Sur les courbes définies par des équations différentielles, Acta Math. 24 (1901)
- M. W. Hirsch, S. Smale, and R. L. Devaney, Differential Equations, Dynamical Systems, and an Introduction to Chaos (2012)

### First integrals slice phase space into invariant lower-dimensional level sets

**Remember:** A function with zero Lie derivative along X stays constant along every orbit, confining trajectories to its level sets.

*True by definition.* Rank \#2744. MSC 37C79 (Symmetries and invariants of dynamical systems), 34C14. arXiv math.DS, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A first integral (constant of motion) of a vector field X is a nonconstant smooth function I whose directional derivative along X vanishes identically: X(I) = ∇I · X = 0.

**Problem.** Every level set {I = c} of a first integral is invariant under the flow of X, reducing the effective dimension of the dynamics by one for each functionally independent first integral.

**How the definition helps.** By the chain rule, d/dt I(x(t)) = ∇I(x(t)) · X(x(t)) = 0 identically along every integral curve, so trajectories can never leave their initial level hypersurface (our own). Constructing global independent integrals (as in Noether's theorem or Lax pairs) is the deep geometric challenge (our own).

**Wikipedia:** [Constant of motion](https://en.wikipedia.org/wiki/Constant_of_motion). It says: “In mechanics, a constant of motion is a physical quantity conserved throughout the motion, imposing in effect a constraint on the motion.”

**Sources:**

- V. I. Arnold, Ordinary Differential Equations (1992)

### Hurwitz-stable Jacobians certify local exponential stability in one matrix test

**Remember:** All eigenvalues having Re λ &lt; 0 gives a quadratic Lyapunov function that beats nonlinear remainders.

*True by definition.* Rank \#2598. MSC 37C75 (Stability theory for smooth dynamical systems), 34D20, 15A18. arXiv math.DS, math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real square matrix A is Hurwitz-stable if every eigenvalue of A has strictly negative real part. For an equilibrium x<sub>e</sub> of x′ = f(x), Lyapunov's indirect method tests whether the Jacobian Df(x<sub>e</sub>) is Hurwitz.

**Problem.** If the Jacobian Df(x<sub>e</sub>) is a Hurwitz matrix, then x<sub>e</sub> is locally exponentially stable for the nonlinear flow x′ = f(x), and a positive-definite quadratic Lyapunov function V(y) = yᵀPy solves the Lyapunov equation AᵀP + PA = −I.

**How the definition helps.** Because Re λ &lt; 0 for every eigenvalue, the integral P = ∫<sub>0</sub><sup>∞</sup> e<sup>tAᵀ</sup> e<sup>tA</sup> dt converges and gives a strict quadratic Lyapunov function whose negative quadratic decay dominates O(‖y‖³) nonlinear terms near x<sub>e</sub> (our own). When any eigenvalue hits Re λ = 0, higher-order nonlinearities decide stability (our own).

**Wikipedia:** [Hurwitz matrix](https://en.wikipedia.org/wiki/Hurwitz_matrix). It says: “A Hurwitz-stable matrix is a matrix whose eigenvalues all have negative real part.”

**Sources:**

- A. M. Lyapunov, The General Problem of the Stability of Motion (1892)
- M. W. Hirsch, S. Smale, and R. L. Devaney, Differential Equations, Dynamical Systems, and an Introduction to Chaos (2012)

### Attractors and basins isolate observable long-term states of dissipative flows

**Remember:** A closed invariant set attracting a neighborhood (or positive-measure basin) captures the stable asymptotic phase-space core.

*Makes the theorem clean to state or prove.* Rank \#4503. MSC 37C70 (Attractors and repellers of smooth dynamical systems and their topological structure), 37B35. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An attractor of a dynamical system is a minimal closed invariant set A whose basin of attraction—the set of initial states whose orbits converge to A—contains a neighborhood of A (topological attractor) or has positive Lebesgue measure (Milnor attractor).

**Problem.** In dissipative smooth systems, a compact trapping region U with f(U) ⊂ int(U) always contains an attracting set ⋂<sub>n≥0</sub> fⁿ(U), and Milnor's measure-based definition captures physically observable attractors even when riddled basins block open neighborhoods.

**How the definition helps.** Taking the nested intersection of forward images of a trapping region produces a compact invariant set that automatically absorbs every orbit starting in U (our own). Distinguishing topological attractors from Milnor attractors resolves subtle systems where non-attracting points sit dense in the basin (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “In the mathematical field of dynamical systems, an attractor is a set of states toward which a system tends to evolve, for a wide variety of starting conditions of the system.”

**Sources:**

- J. Milnor, On the concept of attractor, Comm. Math. Phys. 99 (1985)

### Limit cycles isolate self-sustained nonlinear oscillations in planar flows

**Remember:** Defining a limit cycle as a closed orbit approached by spirals separates isolated nonlinear rhythms from linear centers.

*Makes the theorem clean to state or prove.* Rank \#980. MSC 37C27 (Periodic orbits of vector fields and flows), 34C05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A limit cycle of a planar autonomous flow is an isolated periodic trajectory: a closed orbit γ such that at least one neighboring trajectory spirals toward γ as t → +∞ or as t → −∞.

**Problem.** Linear systems cannot possess limit cycles, whereas nonlinear dissipative planar flows (like the van der Pol oscillator) admit unique attracting limit cycles toward which every nonzero trajectory converges.

**How the definition helps.** Requiring neighboring trajectories to spiral onto γ distinguishes robust isolated periodic orbits (hyperbolic fixed points of a 1D Poincaré return map) from nested continua of neutral linear cycles (our own). Bounding the number of limit cycles of degree-n polynomial vector fields is the famous open Hilbert's 16th problem (our own).

**Wikipedia:** [Limit cycle](https://en.wikipedia.org/wiki/Limit_cycle). It says: “In mathematics, in the study of dynamical systems with two-dimensional phase space, a limit cycle is a closed trajectory in phase space having the property that at least one other trajectory spirals into it either as time approaches infinity or as time approaches negative infinity.”

**Sources:**

- S. H. Strogatz, Nonlinear Dynamics and Chaos (2015)
- L. Perko, Differential Equations and Dynamical Systems (2001)

### Integral curves turn smooth vector fields into local one-parameter flows

**Remember:** Defining a trajectory as a curve everywhere tangent to F(x) makes local existence and uniqueness generate a smooth flow.

*True by definition.* Rank \#1027. MSC 37C10 (Dynamics induced by flows and semiflows), 34A12. arXiv math.DS, math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An integral curve of a smooth vector field F on a manifold M is a differentiable curve x(t) satisfying x′(t) = F(x(t)) for all t in its interval of definition. A vector field is complete if every maximal integral curve is defined for all t ∈ ℝ.

**Problem.** Every smooth vector field on a compact manifold is complete and generates a global smooth one-parameter group of diffeomorphisms; near any non-zero point, integral curves straighten locally into parallel lines.

**How the definition helps.** Tangency x′(t) = F(x(t)) lets Picard–Lindelöf supply unique local integral curves that patch seamlessly across compact manifolds because solutions cannot escape to infinity in finite time (our own). On noncompact manifolds, blow-up like x′ = x² breaks completeness (our own).

**Wikipedia:** [Integral curve](https://en.wikipedia.org/wiki/Integral_curve). It says: “Then x(t) is an integral curve of F if it is a solution of the autonomous system of ordinary differential equations, ... x′(t) = F(x(t)).”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds (2012)
- V. I. Arnold, Ordinary Differential Equations (1992)

### Rationally independent frequencies make linear torus flows dense and ergodic

**Remember:** On 𝕋ⁿ = ℝⁿ/ℤⁿ, constant velocity ω with k · ω ≠ 0 for k ∈ ℤⁿ∖{0} eliminates every nontrivial Fourier mode.

*True by definition.* Rank \#7063. MSC 37C55 (Periodic and quasi-periodic flows and diffeomorphisms), 37A10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A linear flow on the n-torus 𝕋ⁿ = ℝⁿ/ℤⁿ moves every point at constant velocity ω = (ω<sub>1</sub>, …, ω<sub>n</sub>): Φ\_ω<sup>t</sup>(θ) = θ + ωt mod 1. Its frequencies are rationally independent if k · ω = 0 for k ∈ ℤⁿ implies k = 0.

**Problem.** Every orbit of a linear flow on 𝕋ⁿ is dense in a closed k-subtorus, and all orbits are dense and uniquely ergodic on the full torus 𝕋ⁿ if and only if the components of ω are rationally independent.

**How the definition helps.** Along Φ\_ω<sup>t</sup>, each Fourier character e<sup>2πi k·θ</sup> rotates at frequency k · ω, so rational independence ensures no nonzero character is constant along orbits, forcing unique ergodicity and Kronecker orbit density immediately (our own). Rational relations k · ω = 0 carve out the exact invariant subtori (our own).

**Wikipedia:** [Linear flow on the torus](https://en.wikipedia.org/wiki/Linear_flow_on_the_torus). It says: “For a linear flow on the torus, all orbits are either periodic or dense on a subset of the n-torus, which is a k-torus. When the components of ω are rationally independent all the orbits are dense on the whole space.”

**Sources:**

- A. Katok and B. Hasselblatt, Introduction to the Modern Theory of Dynamical Systems (1995)

### The billiard collision map reduces elastic reflections to an area-preserving map

**Remember:** Recording impact arclength s and angle θ turns billiard motion into a boundary map preserving sin(θ) ds dθ.

*Makes the theorem clean to state or prove.* Rank \#4940. MSC 37C83 (Dynamical systems with singularities (billiards, etc.)), 37D25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A dynamical billiard moves a point particle at unit speed along straight lines inside a table Q with specular elastic reflections (angle of incidence equals angle of reflection) at ∂Q. Its billiard map tracks successive impact coordinates (s, θ) on ∂Q × (0, π).

**Problem.** The billiard collision map preserves the canonical Liouville measure sin(θ) ds dθ on the boundary phase space, turning dispersing (Sinai) and stadium (Bunimovich) tables into hyperbolic ergodic systems.

**How the definition helps.** Recording only boundary hits replaces continuous free flight with a 2D area-preserving map (with singularities at tangencies and corners) whose derivative directly measures wavefront curvature focusing or defocusing (our own). Controlling singularity cuts to prove ergodicity of Sinai and Bunimovich billiards is deep nonuniform hyperbolic theory (our own).

**Wikipedia:** [Dynamical billiards](https://en.wikipedia.org/wiki/Dynamical_billiards). It says: “The sequence of reflections is described by the billiard map that completely characterizes the motion of the particle.”

**Sources:**

- N. Chernov and R. Markarian, Chaotic Billiards, AMS Math. Surveys 127 (2006)
- S. Tabachnikov, Geometry and Billiards (2005)

### Smooth invertibility makes C<sup>r</sup> diffeomorphisms an open group for perturbation

**Remember:** Requiring both f and f⁻¹ to be C<sup>r</sup> makes diffeomorphisms of a compact manifold open in C<sup>r</sup> maps and invertible in time.

*Rules out counterexamples.* Rank \#299. MSC 37C05 (Dynamical systems involving smooth mappings and diffeomorphisms), 57R50. arXiv math.DS, math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A C<sup>r</sup> diffeomorphism between smooth manifolds M and N is a C<sup>r</sup> bijection whose inverse f⁻¹ is also C<sup>r</sup>. On a compact manifold, C<sup>r</sup> diffeomorphisms form a topological group Diff<sup>r</sup>(M) under composition.

**Problem.** On a compact manifold M, Diff<sup>r</sup>(M) is an open subset of C<sup>r</sup>(M, M) for r ≥ 1, so sufficiently C¹-small perturbations of a diffeomorphism remain invertible diffeomorphisms.

**How the definition helps.** Requiring a smooth inverse forces Df(x) to be invertible everywhere, and invertibility of matrices is an open condition that compactness makes uniform across M, keeping nearby C¹ maps locally and globally bijective (our own). At r = 0 this fails: homeomorphisms are not open in C⁰(M, M) (our own).

**Wikipedia:** [Diffeomorphism](https://en.wikipedia.org/wiki/Diffeomorphism). It says: “Given two differentiable manifolds M and N, a continuously differentiable map f: M → N is a diffeomorphism if it is a bijection and its inverse f⁻¹: N → M is differentiable as well.”

**Sources:**

- M. W. Hirsch, Differential Topology (1976)
- J. Palis and W. de Melo, Geometric Theory of Dynamical Systems (1982)

### Dulac weighting turns Green's theorem into a one-line ban on planar cycles

**Remember:** A multiplier φ keeping div(φF) one-signed on a simply connected domain bans cycles via Green's theorem.

*Rules out counterexamples.* Rank \#6384. MSC 37C27 (Periodic orbits of vector fields and flows), 34C05, 37G15. arXiv math.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Dulac function for a planar system (x′, y′) = (f, g) on a simply connected domain D is a C¹ scalar function φ(x, y) such that the weighted divergence ∂(φf)/∂x + ∂(φg)/∂y has constant sign and vanishes only on a null set.

**Problem.** By the Bendixson–Dulac theorem, if a Dulac function exists on a simply connected planar domain D, then the system has no closed periodic orbit lying entirely inside D.

**How the definition helps.** Along any periodic orbit γ, the vector field is tangent to γ so the outward flux integral ∮\_γ φ(f dy − g dx) vanishes identically; yet by Green's theorem it equals ∬<sub>R</sub> div(φF) dx dy, which cannot vanish when the integrand keeps one sign (our own). Finding an effective multiplier φ for a specific nonlinear system is the creative step (our own).

**Wikipedia:** [Bendixson–Dulac theorem](https://en.wikipedia.org/wiki/Bendixson%E2%80%93Dulac_theorem). It says: “Formally, the theorem asserts that if there exists a C¹ function φ(x, y) (called the Dulac function) such that the expression ∂(φf)/∂x + ∂(φg)/∂y has the same sign (≠ 0) almost everywhere in a simply connected region of the plane, then the plane autonomous system dx/dt = f(x, y), dy/dt = g(x, y) has no nonconstant periodic solutions lying entirely within the region.”

**Sources:**

- H. Dulac, Recherche des cycles limites, C. R. Acad. Sci. Paris 204 (1937)
- S. H. Strogatz, Nonlinear Dynamics and Chaos (2015)

### A slope away from unit magnitude decides fixed point stability

**Remember:** A 1D fixed point is hyperbolic when \|f′(p)\| ≠ 1, so nearby distances shrink or grow uniformly by continuity.

*Rules out counterexamples.* Rank \#7032. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point p of a differentiable real map is hyperbolic if the slope at p has absolute value different from 1.

**Problem.** For a continuously differentiable interval map, nearby points approach a hyperbolic fixed point if its slope has magnitude below 1. Above 1, every sufficiently close point other than the fixed point eventually leaves a fixed neighborhood of it.

**How the definition helps.** By continuity of the derivative, nearby steps multiply the distance to p by a factor uniformly below or above 1 (our own). At slope exactly 1 higher terms decide: at 0, x ↦ x − x³ attracts but x ↦ x + x³ repels (our own).

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “a periodic point is hyperbolic if \|fₙ′\| ≠ 1,”

**Sources:** none listed.

### A full return makes cycle stability a fixed point test

**Remember:** The n-th iterate fixes each point of an n-cycle with derivative equal to the slope product, reducing stability to n=1.

*True by definition.* Rank \#8372. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a cycle of least period n, the return map is the n-th iterate fⁿ, which fixes each cycle point (our own). The multiplier is the derivative of fⁿ at a cycle point, which by the chain rule is the product of the slopes of f along the cycle (our own).

**Problem.** If the multiplier has magnitude below 1 for a continuously differentiable interval map, nearby points approach the cycle. Above 1, each sufficiently close point outside the cycle eventually leaves a fixed neighborhood of it.

**How the definition helps.** Each cycle point is a fixed point of fⁿ with slope equal to the multiplier, so the fixed-point slope test applies to fⁿ (our own). The product of slopes is the same at every cycle point, and continuity of the intermediate steps carries attraction or repulsion to the whole cycle (our own).

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “that it is attractive if \|fₙ′\| &lt; 1,”

**Sources:** none listed.

### A transverse fixed point survives small parameter changes

**Remember:** When f′(p) ≠ 1, displacement f(x) − x has nonzero derivative, so the implicit function theorem continues p smoothly.

*Rules out counterexamples. Confidence: medium.* Rank \#8576. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point of a differentiable map f is transverse if the graph of f crosses the diagonal there with a different slope. That is, the displacement f(x) − x has nonzero derivative at the fixed point.

**Problem.** Suppose an interval map depends continuously differentiably on position and on one real parameter. Near an interior transverse fixed point, each nearby parameter value has exactly one fixed point, and it varies continuously differentiably with the parameter.

**How the definition helps.** The displacement f(x) − x is zero at the fixed point and has nonzero derivative there, so the implicit function theorem gives the branch of fixed points (our own). The condition excludes the tangency in x ↦ x + λ + x², where two fixed points merge and disappear (our own).

**Wikipedia:** [Saddle-node bifurcation](https://en.wikipedia.org/wiki/Saddle-node_bifurcation). It says: “two fixed points (or equilibria) of a dynamical system collide and annihilate each other.”

**Sources:** none listed.

### Box-counting dimension gives an observable upper scaling bound for attractors

**Remember:** Counting N(ε) boxes of fixed width ε defines dim<sub>box</sub>(S) = lim log N(ε)/log(1/ε), bounding Hausdorff dimension from above.

*Makes the theorem clean to state or prove.* Rank \#4865. MSC 37C45 (Dimension theory of smooth dynamical systems), 28A80. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a bounded subset S of a metric space, let N(ε) be the minimum number of boxes or balls of diameter ε needed to cover S. The Minkowski–Bouligand (box-counting) dimension is lim<sub>ε→0</sub> log N(ε) / log(1/ε).

**Problem.** Box-counting dimension always upper-bounds Hausdorff dimension (dim<sub>H</sub>(S) ≤ dim<sub>box</sub>(S)), agrees with it on regular self-similar and conformal hyperbolic sets, and is directly estimable from finite trajectory grids.

**How the definition helps.** Fixing one uniform grid size ε replaces Hausdorff's infimum over all variable-size covers with a single count N(ε), immediately giving dim<sub>H</sub> ≤ dim<sub>box</sub> and making numerical computation straightforward (our own). Because it uses uniform scales, box dimension assigns positive dimension even to the countable set {0, 1, 1/2, 1/3, …} (our own).

**Wikipedia:** [Minkowski–Bouligand dimension](https://en.wikipedia.org/wiki/Minkowski%E2%80%93Bouligand_dimension). It says: “Suppose that N(ε) is the number of boxes of side length ε required to cover the set. Then the box-counting dimension is defined as dim<sub>box</sub>(S) := lim<sub>ε→0</sub> log N(ε) / log(1/ε).”

**Sources:**

- K. Falconer, Fractal Geometry: Mathematical Foundations and Applications (2014)

### The nonwandering set isolates the closed core of all recurrent dynamics

**Remember:** Nonwandering points have every neighborhood return to itself, leaving a closed invariant core of recurrence.

*Makes the theorem clean to state or prove.* Rank \#4728. MSC 37C20 (Generic properties, structural stability of dynamical systems), 37B20, 54H15. arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A point x is wandering for a map f if some open neighborhood U of x is disjoint from all its forward iterates fⁿ(U) for n ≥ 1. The nonwandering set Ω(f) is the complement of all wandering points, so every neighborhood of x ∈ Ω(f) meets fⁿ(U) for arbitrarily large n.

**Problem.** For a continuous map on a compact metric space, the nonwandering set Ω(f) is closed, forward-invariant, and contains every periodic orbit, every ω-limit set, and the support of every invariant probability measure.

**How the definition helps.** The union of wandering neighborhoods is open by definition, so its complement Ω(f) is automatically closed (our own). Any point in an ω-limit set or support of an invariant measure returns to every neighborhood infinitely often (by definition or Poincaré recurrence), so all long-term recurrence lives inside Ω(f) (our own).

**Wikipedia:** [Wandering set](https://en.wikipedia.org/wiki/Wandering_set). It says: “A non-wandering point is the opposite. In the discrete case, x ∈ X is non-wandering if, for every open set U containing x and every N &gt; 0, there is some n &gt; N such that fⁿ(U) ∩ U ≠ ∅.”

**Sources:**

- G. D. Birkhoff, Dynamical Systems, AMS Colloquium Publications 9 (1927)
- A. Katok and B. Hasselblatt, Introduction to the Modern Theory of Dynamical Systems (1995)

### Counting all returns separates points of each least period

**Remember:** Grouping Fix(fⁿ) by least period d \| n expresses return counts as a divisor sum inverted by Möbius inversion.

*True by definition.* Rank \#10674. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics). arXiv math.DS. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a map f, the time-n return count is the number of points x with fⁿ(x) = x. The least period of such a point is the first positive time at which it returns.

**Problem.** If all return counts are finite, the time-n count sums the counts of points of each least period dividing n. Möbius inversion, the rule for reversing divisor sums, recovers each least-period count.

**How the definition helps.** The least period of a point divides every time at which the point returns, by the division algorithm (our own). So grouping the points that return at time n by their least period gives the divisor sum (our own). Möbius inversion undoes the sum.

**Wikipedia:** [Periodic point](https://en.wikipedia.org/wiki/Periodic_point). It says: “is called the prime period or least period of the point x.”

**Sources:** none listed.

### The Smale horseshoe embeds a structurally stable full two-shift

**Remember:** Stretching and folding a square leaves an invariant Cantor set whose strip itineraries conjugate to the 2-shift.

*Makes the theorem clean to state or prove.* Rank \#1880. MSC 37D05 (Dynamical systems with hyperbolic orbits and sets), 37B10, 34C28. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Smale horseshoe is a diffeomorphism of the plane that contracts a square horizontally, stretches it vertically, and bends it into a horseshoe intersecting the square in two horizontal strips.

**Problem.** The set Λ of points remaining in the square under all forward and backward iterates is a Cantor set on which the horseshoe is topologically conjugate to the two-sided full 2-shift, giving infinitely many periodic orbits and structural stability.

**How the definition helps.** Forward iterates intersect the square in nested horizontal strips and backward iterates in nested vertical strips, so each point of Λ has a unique bi-infinite 0–1 itinerary (our own). Uniform stretching and contraction make this coding a homeomorphism conjugating the map to the shift, and the crossing geometry survives small C¹ perturbations (our own).

**Wikipedia:** [Horseshoe map](https://en.wikipedia.org/wiki/Horseshoe_map). It says: “The action of the map is defined geometrically by squishing the square, then stretching the result into a long strip, and finally folding the strip into the shape of a horseshoe.”

**Sources:**

- S. Smale, Diffeomorphisms with many periodic points, in Differential and Combinatorial Topology (1965) 63–80
- S. Smale, Differentiable dynamical systems, Bull. Amer. Math. Soc. 73 (1967) 747–817

### Maximal Lyapunov exponents quantify chaotic orbit divergence coordinate-freely

**Remember:** Taking (1/t) log(‖δ(t)‖/‖δ(0)‖) extracts an exponential separation rate invariant under smooth coordinate changes.

*Makes the theorem clean to state or prove.* Rank \#891. MSC 37D25 (Nonuniformly hyperbolic systems (Lyapunov exponents, Pesin theory, etc.)), 37C40, 65L07. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Lyapunov exponent of a tangent perturbation v at x under a smooth flow Φ<sub>t</sub> (or map f) is λ(x, v) = lim<sub>t→∞</sub> (1/t) log ‖DΦ<sub>t</sub>(x)v‖. The maximal Lyapunov exponent is the largest value across all nonzero directions v.

**Problem.** On a compact manifold, Lyapunov exponents are independent of the choice of Riemannian metric and invariant under smooth conjugacy; a positive maximal Lyapunov exponent on a bounded attractor certifies exponential sensitivity to initial conditions.

**How the definition helps.** Because any two Riemannian metrics on a compact manifold differ by a bounded constant factor C, taking (1/t) log C → 0 cancels metric dependence completely and isolates the pure exponential divergence rate (our own). Proving that the limit actually exists almost everywhere requires Kingman's subadditive theorem and Oseledets's theorem (our own).

**Wikipedia:** [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent). It says: “In mathematics, the Lyapunov exponent or Lyapunov characteristic exponent of a dynamical system is a quantity that characterizes the exponential rate of separation of infinitesimally close trajectories.”

**Sources:**

- V. I. Oseledets, A multiplicative ergodic theorem, Trans. Moscow Math. Soc. 19 (1968)
- L. Barreira and Ya. B. Pesin, Nonuniform Hyperbolicity (2007)

### Hyperbolic integer matrices give explicit volume-preserving Anosov maps

**Remember:** An SL(2, ℤ) matrix with \|tr A\| &gt; 2 has irrational eigenlines, giving an exact volume-preserving Anosov map.

*True by definition.* Rank \#4080. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37A25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Arnold's cat map is the hyperbolic toral automorphism Γ(x, y) = (2x + y, x + y) mod 1 on 𝕋² = ℝ²/ℤ², induced by the integer unimodular matrix A = \[\[2, 1\], \[1, 1\]\] with eigenvalues (3 ± √5)/2.

**Problem.** Arnold's cat map is a volume-preserving Anosov diffeomorphism that is strongly mixing (in fact Bernoulli), has topological entropy log((3 + √5)/2), and has periodic points equal to all rational pairs on 𝕋².

**How the definition helps.** Because A has integer entries and det A = 1, it descends to an area-preserving torus diffeomorphism whose constant unstable and stable eigendirections give the global Anosov splitting with zero extra work (our own). Rational points have finite orbits under A mod q, proving density of periodic points in one line (our own).

**Wikipedia:** [Arnold's cat map](https://en.wikipedia.org/wiki/Arnold%27s_cat_map). It says: “Thinking of the torus 𝕋² as the quotient space ℝ²/ℤ², Arnold's cat map is the transformation Γ: 𝕋² → 𝕋² given by the formula Γ(x, y) = (2x + y, x + y) mod 1.”

**Sources:**

- V. I. Arnold and A. Avez, Ergodic Problems of Classical Mechanics (1968)

### Uniform circle expansion gives full hyperbolic chaos without contraction

**Remember:** Doubling x ↦ 2x mod 1 shifts binary digits left, proving exactness, Lebesgue invariance, and Borel normality immediately.

*True by definition.* Rank \#6920. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37A44, 37E10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The dyadic (doubling) transformation T(x) = 2x mod 1 on \[0, 1) expands every interval by a factor of 2 and drops the leading binary digit of x.

**Problem.** The dyadic map preserves Lebesgue measure, is exact (hence mixing of all orders) with entropy log 2, and by Birkhoff's theorem almost every real number is normal in base 2.

**How the definition helps.** Reading x in binary conjugates T directly to the one-sided Bernoulli (1/2, 1/2) shift, so Lebesgue measure maps to the fair coin-flip product measure and Borel's normal-number theorem becomes a one-line law of large numbers (our own). Shub's theorem generalizes this: every C¹ expanding map of degree d on S¹ is topologically conjugate to z ↦ zᵈ (our own).

**Wikipedia:** [Dyadic transformation](https://en.wikipedia.org/wiki/Dyadic_transformation). It says: “The name bit shift map arises because, if the value of an iterate is written in binary notation, the next iterate is obtained by shifting the binary point one bit to the right, and if the bit to the left of the new binary point is a "one", replacing it with a zero.”

**Sources:**

- M. Shub, Endomorphisms of compact differentiable manifolds, Amer. J. Math. 91 (1969)
- P. Billingsley, Ergodic Theory and Information (1965)

### The Rössler flow yields a minimal single-scroll folding strange attractor

**Remember:** Using only one quadratic nonlinearity z(x − c) creates a continuous spiral-and-fold flow whose Poincaré map is unimodal.

*Makes the theorem clean to state or prove.* Rank \#6750. MSC 37D45 (Strange attractors, chaotic dynamics of systems with hyperbolic behavior), 37G15. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Rössler system is the 3D autonomous ODE x′ = −y − z, y′ = x + ay, z′ = b + z(x − c), containing only a single nonlinear product term xz that lifts and folds outward planar spirals back toward the origin.

**Problem.** Because its transverse Poincaré return map is nearly one-dimensional and unimodal, the Rössler flow exhibits a clean period-doubling cascade into a chaotic spiral strange attractor without the Lorenz symmetry.

**How the definition helps.** Isolating all nonlinearity into one threshold term z(x − c) makes the return map along a radial section closely track a 1D logistic-like map, making the route to chaos and symbolic template structure directly transparent (our own). Rigorous computer-assisted proofs verify horseshoes and topological entropy in the Rössler system (our own).

**Wikipedia:** [Rössler attractor](https://en.wikipedia.org/wiki/R%C3%B6ssler_attractor). It says: “The original Rössler paper states the Rössler attractor was intended to behave similarly to the Lorenz attractor, but also be easier to analyze qualitatively.”

**Sources:**

- O. E. Rössler, An equation for continuous chaos, Phys. Lett. A 57 (1976)

### Rationality of the rotation number is the exact test for circle periodic orbits

**Remember:** A circle homeomorphism has a periodic orbit iff ω(f) ∈ ℚ, while irrational ω(f) gives semiconjugacy to rotation.

*True by definition.* Rank \#995. MSC 37E45 (Rotation numbers and vectors), 37E10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The rotation number ω(f) = lim<sub>n→∞</sub> (Fⁿ(x) − x)/n mod 1 of an orientation-preserving circle homeomorphism f measures the average asymptotic winding per iterate of its lift F: ℝ → ℝ.

**Problem.** By Poincaré's classification theorem, f has a periodic orbit if and only if ω(f) = p/q is rational (in which case every periodic orbit has period q), whereas if ω(f) = θ is irrational then f has no periodic orbits and is semiconjugate to the rigid rotation by θ.

**How the definition helps.** Order preservation on ℝ prevents lifts from overtaking each other, so a periodic point with F<sup>q</sup>(x) = x + p immediately locks ω(f) = p/q; conversely, if ω(f) = p/q then F<sup>q</sup>(x) − x − p cannot stay strictly positive or negative without shifting the average, forcing a zero by intermediate value (our own). Collapsing any wandering intervals gives the irrational semiconjugacy (our own).

**Wikipedia:** [Rotation number](https://en.wikipedia.org/wiki/Rotation_number). It says: “The rotation number of f is a rational number p/q (in the lowest terms). Then f has a periodic orbit, every periodic orbit has period q, and the order of the points on each such orbit coincides with the order of the points for a rotation by p/q.”

**Sources:**

- H. Poincaré, Sur les courbes définies par les équations différentielles, J. Math. Pures Appl. (1885)
- W. de Melo and S. van Strien, One-Dimensional Dynamics (1993)

### Rotation averages survive coordinate changes

**Remember:** Lifting a circle homeomorphism to ℝ defines rotation number lim (Fⁿ(x)−x)/n mod 1, invariant under conjugacy.

*True by definition.* Rank \#1582. MSC 37E10 (Dynamical systems involving maps of the circle). arXiv math.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The rotation number of an orientation-preserving circle homeomorphism is its average displacement per step: the limit of (Fⁿ(x) − x)/n modulo integers. Here the circle is ℝ/ℤ and F is an increasing lift to ℝ with F(x + 1) = F(x) + 1.

**Problem.** Two such homeomorphisms f and g have equal rotation numbers if a continuous circle map h satisfies h∘f = g∘h. We require h to have a nondecreasing real lift H with H(x+1) = H(x)+1.

**How the definition helps.** A coordinate change moves points by a bounded amount, which vanishes after dividing by n (our own). Choose lifts with H∘F = G∘H, so H∘Fⁿ = Gⁿ∘H, and note that H(x) − x is bounded because it is periodic. So the n-step displacements of F at x and of G at H(x) differ boundedly, and by Poincaré’s theorem both limits exist and do not depend on x.

**Wikipedia:** [Rotation number](https://en.wikipedia.org/wiki/Rotation_number). It says: “The rotation number is invariant under topological conjugacy, and even monotone topological semiconjugacy”

**Sources:** none listed.

### Sharkovskii’s order classifies the possible sets of least periods

**Remember:** Ordering 3 ⊳ 5 ⊳ … ⊳ 2·3 ⊳ … ⊳ 4 ⊳ 2 ⊳ 1 makes interval covering loops force every later least period.

*Makes the theorem clean to state or prove.* Rank \#4783. MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Sharkovskii's order lists the positive integers as 3, 5, 7, …, then 2·3, 2·5, 2·7, …, then 4·3, 4·5, …, and so on through every power of two. The powers of two come last, in decreasing order: …, 8, 4, 2, 1.

**Problem.** For continuous maps from \[0, 1\] to itself, the possible sets of least periods are exactly the nonempty tails of Sharkovskii's order. A tail contains every number that follows any of its members.

**How the definition helps.** A tail is closed under taking later numbers, which is the shape of the forcing rule that period m forces every period after m (our own). The work is proving the forcing rules and building a map for every tail (our own).

**Paper or page:** [On Sets of Periodic Orbit Lengths in Finitely Presented Dynamical Systems](https://arxiv.org/abs/2510.10848v2). It says: “A set S ⊂ ℕ is the LPS of a continuous selfmap f on an interval I ⊂ ℝ if and only if S is a tail in the Sharkovskii ordering.”

**Sources:**

- [O. M. Sharkovskii, Coexistence of Cycles of a Continuous Map of the Line into Itself (1995 English translation of the 1964 paper)](https://doi.org/10.1142/s0218127495000934)

### Period-doubling cascades route smooth families geometrically into chaos

**Remember:** When a cycle's multiplier crosses −1, it spawns a double-period cycle, cascading geometrically to chaos.

*Makes the theorem clean to state or prove.* Rank \#6401. MSC 37E20 (Universality and renormalization of dynamical systems), 37G15, 37E05. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A period-doubling (flip) bifurcation occurs when a real eigenvalue (multiplier) of a periodic orbit crosses −1 as a parameter varies, creating a new periodic orbit of twice the period. An infinite sequence of such doublings forms a period-doubling cascade.

**Problem.** Along a generic period-doubling cascade, orbits of periods 2ⁿ appear in geometric parameter succession converging to an accumulation point where an invariant Cantor attractor (Feigenbaum solenoid) marks the onset of positive-entropy chaos.

**How the definition helps.** At multiplier −1, the second iterate f² has slope (−1)² = +1 and undergoes a pitchfork bifurcation, splitting one destabilized fixed point into a swapped 2-cycle whose own multiplier eventually reaches −1 and repeats the exact mechanism (our own). Beyond the cascade limit, all odd periods enter in reverse Sharkovskii order (our own).

**Wikipedia:** [Period-doubling bifurcation](https://en.wikipedia.org/wiki/Period-doubling_bifurcation). It says: “A period-doubling cascade is an infinite sequence of period-doubling bifurcations. Such cascades are one route by which dynamical systems can develop chaos.”

**Sources:**

- P. Collet and J.-P. Eckmann, Iterated Maps on the Interval as Dynamical Systems (1980)

### The Chirikov standard map tracks the exact twist-map breakup from KAM curves to chaos

**Remember:** Iterating p<sub>n+1</sub> = p<sub>n</sub> + K sin θ<sub>n</sub>, θ<sub>n+1</sub> = θ<sub>n</sub> + p<sub>n+1</sub> tracks area-preserving twist breakup to chaos.

*Makes the theorem clean to state or prove.* Rank \#5306. MSC 37E40 (Dynamical aspects of twist maps), 37J40. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Chirikov–Taylor standard map on the cylinder or 2-torus is the area-preserving twist diffeomorphism p<sub>n+1</sub> = p<sub>n</sub> + K sin(θ<sub>n</sub>), θ<sub>n+1</sub> = θ<sub>n</sub> + p<sub>n+1</sub> mod 2π, modeling the Poincaré section of a periodically kicked rotor.

**Problem.** For small K &gt; 0, KAM invariant rotational circles trap momentum globally; above Greene's critical threshold K<sub>c</sub> ≈ 0.9716 the last golden-mean invariant circle breaks into a cantorus, allowing unbounded chaotic diffusion in momentum.

**How the definition helps.** Shearing θ by the updated momentum p<sub>n+1</sub> automatically makes the Jacobian determinant identically 1 and satisfies the monotone twist condition ∂θ<sub>n+1</sub>/∂p<sub>n</sub> = 1 &gt; 0, capturing all generic twist-map phenomena in one explicit formula (our own). Proving positive Lyapunov exponents on a positive-measure set for large K remains a famous open problem (our own).

**Wikipedia:** [Standard map](https://en.wikipedia.org/wiki/Standard_map). It says: “The standard map (also known as the Chirikov–Taylor map or as the Chirikov standard map) is an area-preserving chaotic map from a square with side 2π onto itself.”

**Sources:**

- B. V. Chirikov, A universal instability of many-dimensional oscillator systems, Phys. Rep. 52 (1979)
- J. D. Meiss, Symplectic maps, variational principles, and transport, Rev. Mod. Phys. 64 (1992)

### Interval covering loops turn a three-cycle into all least periods

**Remember:** A period-3 orbit builds two intervals with a covering loop of every length n, yielding cycles of every least period.

*Makes the theorem clean to state or prove.* Rank \#6890. MSC 37E05 (Dynamical systems involving maps of the interval), 37C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a continuous map f of an interval, a closed interval I covers a closed interval J when f(I) contains J. A covering loop is a chain I₁ → I₂ → … → Iₖ → I₁ in which each interval covers the next.

**Problem.** A continuous interval map with a cycle of least period three has a cycle of every positive integer least period.

**How the definition helps.** Every covering loop of length k has a point x of I₁ with fᵏ(x) = x whose orbit follows the loop, by the intermediate value theorem. The period-three points bound adjacent intervals I and J, where I covers J and J covers both I and J (our own). The loop that visits I once and then stays in J for n − 1 steps gives a point x with fⁿ(x) = x (our own). Visiting I only once forces least period exactly n, apart from small n and endpoint cases that are checked directly (our own).

**Paper or page:** [Forcing Minimal Interval Patterns as Interval Exchange Transformations](https://arxiv.org/abs/2408.09569v1). It says: “Given any f-loop of intervals α: I₁ → I₂ → … Iₖ₋₁ → Iₖ → I₁ of length k, there exists a periodic point x ∈ I₁”

**Sources:**

- [T. Y. Li and J. A. Yorke, Period Three Implies Chaos (1975)](https://doi.org/10.1080/00029890.1975.11994008)

### Branch codes let the tent map inherit dense periodic points

**Remember:** Coding left and right halves turns the tent map into a full shift, transferring dense cycles and mixing directly.

*True by definition.* Rank \#8305. MSC 37E05 (Dynamical systems involving maps of the interval), 37B10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The branch code of a point x of \[0, 1\] under the tent map T(x) = 2 min(x, 1 − x) is the sequence of halves that its orbit visits. The n-th symbol records whether Tⁿ(x) lies in the left half \[0, ½\] or the right half \[½, 1\].

**Problem.** Periodic points of the tent map are dense, and each nonempty open interval reaches any other at every sufficiently late time. Both statements also hold for the logistic map x ↦ 4x(1 − x).

**How the definition helps.** Applying T deletes the first symbol, and each branch doubles lengths, so the points that share the first n symbols form an interval of length 2⁻ⁿ (our own). So each infinite code names one point, and a code that repeats a finite block names a periodic point in the interval of that block (our own). A code with two blocks placed far apart gives a point of one interval that visits the other at any late time (our own). The conjugacy between the tent map and the logistic map carries both conclusions over.

**Wikipedia:** [Tent map](https://en.wikipedia.org/wiki/Tent_map). It says: “The tent map with parameter μ = 2 and the logistic map with parameter r = 4 are topologically conjugate”

**Sources:** none listed.

### Separated branch itineraries identify the logistic Cantor set

**Remember:** For r &gt; 4, surviving orbits stay in two disjoint preimage intervals, conjugating the survivor set to a Cantor shift.

*True by definition. Confidence: medium.* Rank \#9600. MSC 37E05 (Dynamical systems involving maps of the interval), 37B10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For f(x) = rx(1 − x) with r &gt; 4, the survivors are the points whose orbits stay in \[0, 1\] forever. Two disjoint intervals map onto \[0, 1\], and a survivor's address records which of them it visits at each step.

**Problem.** The surviving points form a Cantor set, continuously matched in both directions with all infinite binary sequences. Applying f drops the first symbol.

**How the definition helps.** In the variable t with x = sin²(πt/2), each inverse branch multiplies t-distances by at most 1/√r (our own). So each address names one point, disjoint branches give one address per point, and f deletes the first symbol (our own). Shared prefixes mean nearby points, giving continuity both ways (our own).

**Wikipedia:** [Logistic map](https://en.wikipedia.org/wiki/Logistic_map). It says: “The set of initial conditions which remain within \[0,1\] form a Cantor set”

**Sources:** none listed.

### Filled Julia sets link polynomial connectivity directly to bounded critical orbits

**Remember:** Collecting bounded orbits in K(f) makes K(f) connected iff every finite critical orbit stays bounded.

*True by definition.* Rank \#4665. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a complex polynomial f of degree d ≥ 2, the filled Julia set K(f) is the set of points z ∈ ℂ whose forward orbit f<sup>n</sup>(z) remains bounded. Its topological boundary ∂K(f) is the Julia set J(f).

**Problem.** A complex polynomial's filled Julia set and Julia set are connected if and only if every finite critical point of f belongs to K(f), and for z² + c the Julia set is otherwise a Cantor set.

**How the definition helps.** By filling in the bounded Fatou components, K(f) becomes the complement of the basin of infinity, so the Riemann–Hurwitz formula counts the connectivity of nested equipotential preimages directly from how many critical points escape (our own). The hard work moves to showing that when all critical points escape, the remaining Cantor set is uniformly expanding (our own).

**Wikipedia:** [Filled Julia set](https://en.wikipedia.org/wiki/Filled_Julia_set). It says: “The filled-in Julia set K(f) of a polynomial f is the union of a Julia set and its interior, non-escaping set.”

**Sources:**

- J. Milnor, Dynamics in One Complex Variable, 3rd ed., Princeton Univ. Press (2006)

### Affine normal form collapses all quadratic complex maps to one parameter c

**Remember:** Affine conjugacy centers the critical point at 0, collapsing every complex quadratic to z² + c.

*True by definition. Confidence: medium.* Rank \#7351. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 37F46. arXiv math.DS, math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A complex quadratic polynomial az² + bz + d (a ≠ 0) is affinely conjugate via φ(z) = az + b/2 to the unique monic centered normal form f<sub>c</sub>(z) = z² + c, where c = ad + b/2 − b²/4.

**Problem.** Every complex quadratic dynamical system is conformally conjugate to a unique member of the one-parameter family z ↦ z² + c, so the Mandelbrot set classifies all quadratic polynomials up to conjugacy.

**How the definition helps.** The two-parameter affine group z ↦ αz + β exactly absorbs the leading coefficient a and linear term b, leaving one complex invariant c = f<sub>c</sub>(0) (the critical value) (our own). For higher degrees d ≥ 3, affine normalization still leaves d − 1 parameters and a finite cyclic symmetry group of rotations (our own).

**Wikipedia:** [Complex quadratic polynomial](https://en.wikipedia.org/wiki/Complex_quadratic_polynomial). It says: “A complex quadratic polynomial is a quadratic polynomial whose coefficients and variable are complex numbers.”

**Sources:**

- A. Beardon, Iteration of Rational Functions, Springer (1991)

### Newton's map makes simple polynomial roots superattracting fixed points

**Remember:** Newton's map z − p(z)/p'(z) makes simple roots superattracting fixed points with open quadratic basins.

*True by definition.* Rank \#5735. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 65H05. arXiv math.DS, math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given a polynomial p(z), its Newton map is the rational function N<sub>p</sub>(z) = z − p(z)/p'(z). The Newton fractal is the Julia set J(N<sub>p</sub>), separating the basins of attraction of the roots of p.

**Problem.** Every simple root of p is a superattracting fixed point of N<sub>p</sub> with an open, simply connected immediate basin of attraction, while every boundary point of any root's basin lies in the common boundary of all basins when there are three or more roots.

**How the definition helps.** Differentiating N<sub>p</sub> gives N<sub>p</sub>'(z) = p(z)p''(z)/p'(z)², which vanishes identically at every simple root, immediately giving quadratic local convergence and open immediate basins (our own). Global convergence fails when extra attracting cycles trap free critical points, and proving simply connected root basins uses Shishikura's connectivity theorem (our own).

**Wikipedia:** [Newton fractal](https://en.wikipedia.org/wiki/Newton_fractal). It says: “It is the Julia set of the meromorphic function z ↦ z − ⁠p(z)/p′(z)⁠ which is given by Newton's method.”

**Sources:**

- M. Shishikura, The connectivity of the Julia set and fixed points, in Complex Dynamics, A K Peters (2009)

### Multibrot connectedness loci preserve symmetry and connectedness for all degrees

**Remember:** Bounded critical orbit of z<sup>d</sup> + c yields a connected, (d − 1)-symmetric Multibrot locus for all d ≥ 2.

*True by definition.* Rank \#7991. MSC 37F46 (Bifurcations; parameter spaces in holomorphic dynamics; the Mandelbrot and Multibrot sets), 37F10. arXiv math.DS, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For integer d ≥ 2, the Multibrot set M<sub>d</sub> is the set of parameters c ∈ ℂ for which the unique finite critical point 0 has a bounded orbit under the unicritical polynomial f<sub>d,c</sub>(z) = z<sup>d</sup> + c.

**Problem.** Every Multibrot set M<sub>d</sub> is compact, connected, simply connected, invariant under rotation by 2π/(d − 1), and parameterizes all unicritical degree-d polynomials with connected Julia sets.

**How the definition helps.** Keeping a single critical point of multiplicity d − 1 lets the Böttcher coordinate at the critical value c map ℂ \\ M<sub>d</sub> conformally onto ℂ \\ D̄ just as in the quadratic case, proving connectedness uniformly for all d ≥ 2 (our own). Higher-degree polynomials with multiple independent critical points produce higher-dimensional connectedness loci with far richer topology (our own).

**Wikipedia:** [Multibrot set](https://en.wikipedia.org/wiki/Multibrot_set). It says: “a Multibrot set is the set of values in the complex plane whose absolute value remains below some finite value throughout iterations by a member of the general monic univariate polynomial family of recursions.”

**Sources:**

- D. Schleicher, On fibers and local connectivity of Mandelbrot and Multibrot sets, in Fractal Geometry and Applications, AMS (2004)

### Hopf transversality and nonzero Lyapunov coefficient birth a limit cycle

**Remember:** A conjugate pair crossing iℝ transversely with nonzero cubic term births a unique small limit cycle.

*True by definition.* Rank \#450. MSC 37G10 (Bifurcations of singular points in dynamical systems), 34C23, 65P30. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equilibrium undergoes an Andronov–Hopf bifurcation at μ = 0 when a simple pair of complex conjugate eigenvalues λ(μ) = α(μ) ± iω(μ) crosses the imaginary axis with α(0) = 0, ω(0) &gt; 0, α′(0) ≠ 0, and nonzero first Lyapunov coefficient l₁(0).

**Problem.** Under these two nondegeneracy conditions, a unique family of small-amplitude periodic orbits of period ≈ 2π/ω(0) branches from the equilibrium, stable if l₁(0) &lt; 0 (supercritical) and unstable if l₁(0) &gt; 0 (subcritical).

**How the definition helps.** Reducing to the two-dimensional center manifold and normalizing cubic terms puts the radial amplitude equation into r′ = r(α′(0)μ + l₁(0)r²), where the nontrivial circle r = √(−α′(0)μ/l₁(0)) solves the equation in one line (our own). When l₁(0) = 0, one enters the codimension-two Bautin (generalized Hopf) bifurcation where two limit cycles collide (our own).

**Wikipedia:** [Hopf bifurcation](https://en.wikipedia.org/wiki/Hopf_bifurcation). It says: “a Hopf bifurcation is said to occur when varying a parameter of the system causes the set of solutions (trajectories) to change from being attracted to (or repelled by) a fixed point, and instead become attracted to (or repelled by) an oscillatory, periodic solution.”

**Sources:**

- J. E. Marsden and M. McCracken, The Hopf Bifurcation and Its Applications, Springer (1976)

### A Floquet multiplier crossing −1 spawns a period-doubled cycle

**Remember:** A Floquet multiplier crossing −1 makes f² undergo a pitchfork and spawn a period-doubled cycle.

*True by definition.* Rank \#3203. MSC 37G15 (Bifurcations of limit cycles and periodic orbits in dynamical systems), 37E05, 34C23. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A period-doubling (flip) bifurcation of a fixed point of a map f\_μ (or Poincaré map of a limit cycle) occurs when a simple eigenvalue crosses −1 transversely with nonzero cubic coefficient in the normal form x ↦ −(1 + μ)x ± x³.

**Problem.** As μ passes zero, the original periodic orbit reverses stability and emits a periodic orbit of twice the period, lying on a Möbius band around the cycle in flows of dimension ≥ 3.

**How the definition helps.** Looking at the second iterate f\_μ² turns the −1 eigenvalue into +1 and automatically enforces ℤ₂ swap symmetry between the two points of the 2-cycle, reducing period-doubling to a pitchfork bifurcation of f\_μ² (our own). Repeating flip bifurcations along a unimodal family creates the Feigenbaum period-doubling route to chaos (our own).

**Wikipedia:** [Period-doubling bifurcation](https://en.wikipedia.org/wiki/Period-doubling_bifurcation). It says: “a period-doubling bifurcation occurs when a slight change in a system's parameters causes a new periodic trajectory to emerge from an existing periodic trajectory—the new one having double the period of the original.”

**Sources:**

- Yu. A. Kuznetsov, Elements of Applied Bifurcation Theory, 3rd ed., Springer (2004)

### Isolated closed trajectories define planar limit cycles and fold-of-cycles collisions

**Remember:** Requiring isolation separates nonlinear limit cycles from fragile centers and counts cycle collisions.

*True by definition.* Rank \#1395. MSC 37G15 (Bifurcations of limit cycles and periodic orbits in dynamical systems), 34C05. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A limit cycle is an isolated periodic orbit of a vector field, meaning nearby trajectories spiral toward or away from it rather than forming a continuous band of closed orbits; its multiplicity is the order of vanishing of P(r) − r.

**Problem.** As a parameter varies, a hyperbolic limit cycle persists smoothly, whereas a double (semi-stable) limit cycle with P′(r₀) = 1 and P″(r₀) ≠ 0 splits into one attracting and one repelling cycle (saddle-node bifurcation of cycles).

**How the definition helps.** Requiring isolation separates structurally stable nonlinear oscillators from fragile Hamiltonian centers and lets the displacement function d(r) = P(r) − r count emerging cycles by its zeros (our own). Bounding the maximal number of limit cycles of a degree-n polynomial vector field is Hilbert's still-open 16th problem (our own).

**Wikipedia:** [Limit cycle](https://en.wikipedia.org/wiki/Limit_cycle). It says: “a limit cycle is a closed trajectory in phase space having the property that at least one other trajectory spirals into it either as time approaches infinity or as time approaches negative infinity.”

**Sources:**

- Y. Ilyashenko, Centennial history of Hilbert's 16th problem, Bull. Amer. Math. Soc. 39 (2002) 301–354

### Preserving a trivial equilibrium forces a transcritical exchange of stability

**Remember:** Keeping x = 0 fixed as its eigenvalue crosses 0 with nonzero quadratic term swaps stability of two states.

*True by definition.* Rank \#7490. MSC 37G10 (Bifurcations of singular points in dynamical systems), 34C23. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A transcritical bifurcation occurs at (0, 0) in x′ = f(x, μ) when f(0, μ) ≡ 0, ∂<sub>x</sub> f(0, 0) = 0, ∂<sub>x</sub>∂\_μ f(0, 0) ≠ 0, and ∂²<sub>x</sub> f(0, 0) ≠ 0, with normal form x′ = μx − x².

**Problem.** Instead of annihilating as in a saddle-node, two branches of equilibria cross transversely at μ = 0 and exchange linear stability.

**How the definition helps.** Factoring out the invariant solution x = 0 reduces f(x, μ) = x g(x, μ) so the implicit function theorem applied to g(x, μ) = 0 immediately yields a second transverse branch x(μ) ≈ μ whose stability sign flips across μ = 0 (our own). Any small perturbation breaking f(0, μ) = 0 unfolds the crossing into two separate saddle-node curves or none (our own).

**Wikipedia:** [Transcritical bifurcation](https://en.wikipedia.org/wiki/Transcritical_bifurcation). It says: “A transcritical bifurcation is one in which a fixed point exists for all values of a parameter and is never destroyed. However, such a fixed point interchanges its stability with another fixed point as the parameter is varied.”

**Sources:**

- S. H. Strogatz, Nonlinear Dynamics and Chaos, 2nd ed., Westview Press (2015)

### Coupling two random trajectories on one probability space bounds mixing directly

**Remember:** Running two copies on one joint space gives ‖Law(X<sub>t</sub>) − Law(Y<sub>t</sub>)‖<sub>TV</sub> ≤ P(X<sub>t</sub> ≠ Y<sub>t</sub>) in one line.

*Makes the theorem clean to state or prove.* Rank \#3581. MSC 37H12 (Random iteration), 60J05. arXiv math.PR, math.DS. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A coupling of two random processes (X<sub>t</sub>) and (Y<sub>t</sub>) is a joint process (X̃<sub>t</sub>, Ỹ<sub>t</sub>) on a common probability space whose marginals match the laws of (X<sub>t</sub>) and (Y<sub>t</sub>).

**Problem.** For any coupling with coalescence time τ = inf{t : X̃<sub>t</sub> = Ỹ<sub>t</sub>}, the total variation distance between the laws at time t is bounded above by P(τ &gt; t) (Doeblin's coupling inequality), proving ergodicity whenever τ &lt; ∞ almost surely.

**How the definition helps.** Comparing two distributions directly requires taking suprema over all measurable sets, whereas lifting them to a joint space turns total variation into the single event {X̃<sub>t</sub> ≠ Ỹ<sub>t</sub>} (our own). Designing a smart coupling—such as reflection coupling for Brownian diffusions—that forces coalescence fast carries the real art (our own).

**Wikipedia:** [Coupling (probability)](https://en.wikipedia.org/wiki/Coupling_%28probability%29). It says: “coupling is a proof technique that allows one to compare two unrelated random variables (distributions) X and Y by creating a random vector W whose marginal distributions correspond to X and Y respectively.”

**Sources:**

- T. Lindvall, Lectures on the Coupling Method, Wiley (1992)

### Markov stationary distributions average random dynamics into one invariant law

**Remember:** Averaging independent noise defines a stationary law ρ = ∫ f\_\* ρ dQ(f) lifting to a product invariant.

*True by definition.* Rank \#1132. MSC 37H05 (General theory of random and stochastic dynamical systems), 60J05. arXiv math.PR, math.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an i.i.d. random dynamical system with transition kernel P(x, A) = Q({f : f(x) ∈ A}), a stationary distribution is a probability measure ρ on state space satisfying ρ(A) = ∫ P(x, A) dρ(x).

**Problem.** Every stationary measure ρ lifts to an invariant measure P⁺ × ρ on the one-sided noise skew product, and if ρ is unique, time averages along almost every random trajectory converge to ∫ g dρ.

**How the definition helps.** Averaging over the independent next-step noise collapses the infinite-dimensional noise space into a single fixed-point equation ρ P = ρ on state space, making existence follow from Krylov–Bogolyubov compactness (our own). Upgrading existence to uniqueness and exponential mixing requires irreducibility, hypoellipticity, or coupling arguments (our own).

**Wikipedia:** [Stationary distribution](https://en.wikipedia.org/wiki/Stationary_distribution). It says: “if the chain starts with its stationary distribution, the marginal distribution of all states at any time will always be the stationary distribution.”

**Sources:**

- Y. Kifer, Ergodic Theory of Random Transformations, Birkhäuser (1986)

### Mean-reverting Ornstein–Uhlenbeck flows linearize stationary Gaussian noise

**Remember:** Linear drift −θx dt + σ dW<sub>t</sub> yields a stationary Gaussian flow whose random fixed point absorbs noise.

*True by definition.* Rank \#2455. MSC 37H10 (Generation, random and stochastic difference and differential equations), 60G15. arXiv math.PR, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Ornstein–Uhlenbeck process solves the linear SDE dX<sub>t</sub> = −θ X<sub>t</sub> dt + σ dW<sub>t</sub> (θ &gt; 0), with explicit pathwise solution X<sub>t</sub> = e<sup>−θt</sup> X₀ + σ ∫₀<sup>t</sup> e<sup>−θ(t−s)</sup> dW<sub>s</sub>.

**Problem.** Every Ornstein–Uhlenbeck RDS has a single random equilibrium z\*(ω) = σ ∫<sub>-∞</sub><sup>0</sup> e<sup>θs</sup> dW<sub>s</sub>(ω) attracting all orbits exponentially fast, and conjugating an SDE by X<sub>t</sub> − z\*(θ<sub>t</sub> ω) turns additive-noise SDEs into pathwise random ODEs.

**How the definition helps.** Linearity makes the integrating factor e<sup>θt</sup> exact, giving a unique stationary Gaussian law N(0, σ²/2θ) and an explicit random fixed point that absorbs additive white noise in nonlinear stochastic PDEs (Doss–Sussmann/Ornstein–Uhlenbeck shift) (our own). Multiplying noise by state-dependent σ(x) breaks this direct subtraction and needs rough-path or martingale machinery (our own).

**Wikipedia:** [Ornstein–Uhlenbeck process](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Uhlenbeck_process). It says: “Its original application in physics was as a model for the velocity of a massive Brownian particle under the influence of friction.”

**Sources:**

- I. Karatzas and S. E. Shreve, Brownian Motion and Stochastic Calculus, 2nd ed., Springer (1991)

### Divergence-free Hamiltonian flows preserve phase-space volume

**Remember:** Mixed-partial symmetry makes Hamilton's flow divergence-free, preserving phase volume and ruling out sinks.

*True by definition.* Rank \#1429. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 37A05, 82C05. arXiv math.DS, math.SG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In canonical coordinates (q, p), Hamilton's equations are q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ, with phase-space volume element dq₁⋯dqₙ dp₁⋯dpₙ (or ωⁿ/n! on a symplectic 2n-manifold).

**Problem.** Liouville's theorem: every smooth Hamiltonian flow preserves phase-space volume, forbidding asymptotically stable equilibria or volume-contracting attractors.

**How the definition helps.** The phase-space divergence ∑ᵢ (∂q̇ᵢ/∂qᵢ + ∂ṗᵢ/∂pᵢ) = ∑ᵢ (∂²H/∂qᵢ∂pᵢ − ∂²H/∂pᵢ∂qᵢ) cancels identically by equality of mixed partials (our own). Equivalently, because the flow preserves the symplectic form ω, it automatically preserves the top exterior power ωⁿ/n! (our own).

**Wikipedia:** [Liouville's theorem (Hamiltonian)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28Hamiltonian%29). It says: “The theorem that the convective derivative of the density, dρ/dt, is zero follows from the equation of continuity by noting that the 'velocity field' (ṗ, q̇) in phase space has zero divergence”

**Sources:**

- J. Liouville, Note sur la théorie de la variation des constantes arbitraires, J. Math. Pures Appl. 3 (1838) 342–349
- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### The Legendre transform dualizes convex Lagrangians into canonical Hamiltonians

**Remember:** Swapping velocities q̇ for momenta p = ∂L/∂q̇ via H = p·q̇ − L turns 2nd-order ODEs into symplectic flows.

*True by definition.* Rank \#802. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 70H05. arXiv math.DS, math.SG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a hyperregular (convex in q̇) Lagrangian L(q, q̇), the Legendre transformation defines momentum p = ∂L/∂q̇ and Hamiltonian H(q, p) = sup<sub>q̇</sub> (p·q̇ − L(q, q̇)) on the cotangent bundle T\*Q.

**Problem.** The Legendre transform is an involution between convex Lagrangians and convex Hamiltonians that converts the second-order Euler–Lagrange equations into the symmetric first-order Hamilton equations q̇ = ∂H/∂p, ṗ = −∂H/∂q.

**How the definition helps.** Taking the differential dH = q̇ dp + p dq̇ − (∂L/∂q dq + p dq̇) cancels p dq̇ identically, exposing ∂H/∂p = q̇ and ∂H/∂q = −∂L/∂q = −ṗ in two lines (our own). When L is degenerate (not hyperregular), momentum constraints arise and require Dirac's constraint algorithm (our own).

**Wikipedia:** [Legendre transformation](https://en.wikipedia.org/wiki/Legendre_transformation). It says: “the Legendre transformation (or Legendre transform), first introduced by Adrien-Marie Legendre in 1787 when studying the minimal surface problem, is an involutive transformation on real-valued functions that are convex on a real variable.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Springer (1989)

### The Poisson bracket's Jacobi identity makes conserved quantities a Lie algebra

**Remember:** Writing ḟ = {f, H} lets the Poisson bracket's Jacobi identity prove {A, B} is conserved whenever A, B are.

*True by definition.* Rank \#166. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 37J37. arXiv math.SG, math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Poisson bracket {f, g} = ∑ᵢ (∂f/∂qᵢ ∂g/∂pᵢ − ∂f/∂pᵢ ∂g/∂qᵢ) is an antisymmetric bilinear derivation satisfying the Jacobi identity {f, {g, h}} + {g, {h, f}} + {h, {f, g}} = 0, so time evolution reads df/dt = {f, H}.

**Problem.** Poisson's theorem: if two time-independent observables A and B are conserved along a Hamiltonian flow ({A, H} = {B, H} = 0), then their Poisson bracket {A, B} is also conserved.

**How the definition helps.** The Jacobi identity immediately gives {{A, B}, H} = −{{B, H}, A} − {{H, A}, B} = 0 + 0 = 0 (our own). Thus conserved observables automatically form a Lie subalgebra under the Poisson bracket, generating new integrals without solving differential equations (our own).

**Wikipedia:** [Poisson bracket](https://en.wikipedia.org/wiki/Poisson_bracket). It says: “Furthermore, according to Poisson's Theorem, if two quantities A and B are explicitly time independent constants of motion, so is their Poisson bracket {A, B}. This follows from the Jacobi identity”

**Sources:**

- S. D. Poisson, Mémoire sur la variation des constantes arbitraires dans les questions de mécanique (1809)
- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Definite Energy–Casimir Hessians prove nonlinear Lyapunov stability of equilibria

**Remember:** A strict local extremum of H + C(I) gives nested invariant shells proving nonlinear Lyapunov stability.

*True by definition. Confidence: medium.* Rank \#765. MSC 37J25 (Stability problems for finite-dimensional Hamiltonian and Lagrangian systems), 70H14. arXiv math.DS, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An equilibrium x₀ of a Hamiltonian or Poisson system is Lyapunov stable if orbits starting sufficiently close to x₀ remain arbitrarily close for all time. In the energy–Casimir method, one combines the Hamiltonian H with conserved Casimir or momentum invariants C so x₀ is a critical point of F = H + C.

**Problem.** If the second variation δ²(H + C)(x₀) is positive or negative definite, then x₀ is nonlinearly Lyapunov stable (Lagrange–Dirichlet and Arnold energy–Casimir theorems), even though Hamiltonian equilibria can never be asymptotically stable.

**How the definition helps.** Because F = H + C is conserved along every trajectory, a definite Hessian turns small sublevel sets of F into nested invariant neighborhoods shrinking to x₀, giving nonlinear stability immediately from a quadratic test (our own). When δ²F is indefinite (as in a sleeping top), gyroscopic stabilization can still hold linearly while Arnold diffusion threatens nonlinear stability (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “The most important type is that concerning the stability of solutions near to a point of equilibrium. This may be discussed by the theory of Aleksandr Lyapunov.”

**Sources:**

- J. E. Marsden and T. S. Ratiu, Introduction to Mechanics and Symmetry, 2nd ed., Springer (1999)

### Maupertuis's Jacobi metric turns fixed-energy Hamiltonian orbits into geodesics

**Remember:** Rescaling kinetic energy by 2(E − V(q)) turns fixed-energy Hamiltonian orbits into Jacobi geodesics.

*True by definition.* Rank \#3587. MSC 37J51 (Action-minimizing orbits and measures for finite-dimensional Hamiltonian and Lagrangian systems; variational principles; degree-theoretic methods), 53C22, 70H03. arXiv math.DS, math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a natural mechanical system L = (1/2)g(q̇, q̇) − V(q) at energy E &gt; sup V, the Maupertuis–Jacobi metric is g<sub>E</sub> = 2(E − V(q)) g, whose arc-length functional is the abbreviated action ∫ p·dq.

**Problem.** Unparametrized trajectories of energy E are precisely the geodesics of the Riemannian metric g<sub>E</sub>, allowing Lusternik–Fet, Morse theory, and Aubry–Mather action minimization to prove existence of closed orbits on every energy level.

**How the definition helps.** Holding energy E fixed eliminates time t via √(2(E − V)) ds = p·dq, converting an indefinite spacetime action functional into a genuine positive-definite Riemannian length whose minimizers exist automatically in every free homotopy class (our own). When E meets the boundary {V = E}, the metric degenerates and brake orbits bounce off the zero-velocity boundary (our own).

**Wikipedia:** [Maupertuis's principle](https://en.wikipedia.org/wiki/Maupertuis%27s_principle). It says: “Maupertuis's principle (named after Pierre Louis Maupertuis, 1698 – 1759) states that the path followed by a physical system is the one of least length”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Springer (1989)

### Generating functions encode every near-identity canonical map in one scalar potential

**Remember:** Writing p dq − P dQ = dS encodes near-identity symplectomorphisms cleanly in one scalar potential S.

*True by definition.* Rank \#1218. MSC 37J11 (Symplectic and canonical mappings), 70H15. arXiv math.DS, math.SG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A generating function S(q, P) defines a transformation (q, p) ↦ (Q, P) implicitly by p = ∂S/∂q and Q = ∂S/∂P whenever det(∂²S/∂q∂P) ≠ 0.

**Problem.** Every transformation defined by a generating function is automatically a symplectomorphism, and every symplectomorphism C¹-close to the identity admits a unique generating function up to a constant.

**How the definition helps.** Because p dq + Q dP = dS is an exact 1-form, taking its exterior derivative gives dp ∧ dq + dQ ∧ dP = d²S = 0 identically, proving preservation of the symplectic form in one line (our own). Globalizing generating functions across caustics requires generating families with auxiliary fiber variables, powering Viterbo's symplectic invariants (our own).

**Wikipedia:** [Generating function (physics)](https://en.wikipedia.org/wiki/Generating_function_%28physics%29). It says: “a generating function is, loosely, a function whose partial derivatives generate the differential equations that determine a system's dynamics.”

**Sources:**

- D. McDuff and D. Salamon, Introduction to Symplectic Topology, 3rd ed., Oxford Univ. Press (2017)

### Averaging over fast angles isolates slow adiabatic drifts on 1/ε timescales

**Remember:** Averaging a small perturbation over fast angles tracks slow actions to O(ε) over 1/ε timescales.

*Makes the theorem clean to state or prove.* Rank \#7073. MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 34C29. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a slow-fast system İ = ε f(I, θ), θ̇ = ω(I) + ε g(I, θ) with a single fast angle θ ∈ S¹, the averaged system replaces f(I, θ) by its angle average f̄(I) = (1/2π) ∫₀<sup>2π</sup> f(I, θ) dθ.

**Problem.** When ω(I) stays bounded away from zero, solutions of the averaged equation stay within O(ε) of true trajectories for times t \~ 1/ε, and in one-frequency Hamiltonian systems the action I is an adiabatic invariant preserved to O(ε) over 1/ε times.

**How the definition helps.** Solving the homological equation ω(I) ∂\_θ u = f − f̄ produces an O(ε) coordinate change that cancels all zero-mean oscillatory terms to first order in one line (our own). With two or more fast frequencies, resonant surfaces k·ω(I) = 0 create small-denominator capture zones analyzed by Neishtadt's averaging theory (our own).

**Wikipedia:** [Method of averaging](https://en.wikipedia.org/wiki/Method_of_averaging). It says: “the method of averaging (also called averaging theory) exploits systems containing time-scales separation: a fast oscillation versus a slow drift.”

**Sources:**

- J. A. Sanders, F. Verhulst, and J. Murdock, Averaging Methods in Nonlinear Dynamical Systems, 2nd ed., Springer (2007)

### Eigenmode Galerkin projections inherit PDE energy dissipation in finite ODEs

**Remember:** Testing a PDE against the same finite basis spanning u<sub>N</sub> preserves the exact energy inequality uniformly in N.

*True by definition.* Rank \#5045. MSC 37L65 (Special approximation methods (nonlinear Galerkin, etc.) for infinite-dimensional dissipative dynamical systems), 65M60, 35D30. arXiv math.AP, math.NA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Bubnov–Galerkin approximation seeks u<sub>N</sub>(t) in a finite-dimensional span V<sub>N</sub> = span{e<sub>1</sub>, …, e<sub>N</sub>} such that the weak PDE residual ⟨∂<sub>t</sub> u<sub>N</sub> + A u<sub>N</sub> − F(u<sub>N</sub>), v⟩ = 0 vanishes for every test function v ∈ V<sub>N</sub>.

**Problem.** Faedo–Galerkin convergence theorem: because u<sub>N</sub> itself is an admissible test function in V<sub>N</sub>, every Galerkin ODE obeys the exact same a priori energy bound as the PDE, yielding weak/strong convergence to global PDE solutions and upper-semicontinuous attractor approximation.

**How the definition helps.** Choosing v = u<sub>N</sub> ∈ V<sub>N</sub> immediately cancels skew-symmetric advection terms (such as ⟨(u·∇)u, u⟩ = 0 in Navier–Stokes) and reproduces the exact PDE energy dissipation law independent of N (our own). Uniform energy bounds then extract convergent subsequences via Aubin–Lions compactness (our own).

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “Galerkin methods are a family of methods for converting a continuous operator problem, such as a differential equation, commonly in a weak formulation, to a discrete problem by applying linear constraints determined by finite sets of basis functions.”

**Sources:**

- R. Temam, Navier–Stokes Equations: Theory and Numerical Analysis, AMS Chelsea (2001)
- L. C. Evans, Partial Differential Equations, 2nd ed., AMS (2010)

### Nonincreasing energy traps trajectories in the zero-dissipation set

**Remember:** When V̇ ≤ 0, precompact orbits converge to the largest invariant set where V̇ = 0, certifying stability.

*Makes the theorem clean to state or prove.* Rank \#8087. MSC 37L05 (General theory of infinite-dimensional dissipative dynamical systems, nonlinear semigroups, evolution equations), 37C75, 74H40. arXiv math.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an autonomous flow x′ = f(x), a C¹ Lyapunov functional V satisfies V̇(x) = ∇V(x) · f(x) ≤ 0 on a forward-invariant set. The zero-dissipation locus is E = {x : V̇(x) = 0}, and ℐ is the union of all complete trajectories contained entirely in E.

**Problem.** LaSalle's invariance principle: every bounded (or precompact) trajectory with V̇ ≤ 0 has its ω-limit set contained in the largest invariant subset ℐ of {x : V̇(x) = 0}.

**How the definition helps.** Along a precompact orbit, V is decreasing and bounded below, so V approaches a constant c on the entire ω-limit set (our own). Because the ω-limit set is invariant, V remains identically c along every trajectory inside it, forcing V̇ = 0 there and confining it to ℐ (our own). This certifies asymptotic stability even for damped mechanical systems where V̇ vanishes whenever velocity is zero.

**Wikipedia:** [LaSalle's invariance principle](https://en.wikipedia.org/wiki/LaSalle%27s_invariance_principle). It says: “If a C¹ function V(x) can be found such that V̇(x) ≤ 0 for all x (negative semidefinite), then the set of accumulation points of any trajectory is contained in ℐ where ℐ is the union of complete trajectories contained entirely in the set {x : V̇(x) = 0}.”

**Sources:**

- J. P. LaSalle, Some extensions of Liapunov's second method, IRE Trans. Circuit Theory 7 (1960) 520–527

### Mild integral solutions turn semilinear PDEs into fixed-point problems

**Remember:** Replacing ∂<sub>t</sub> u = Au + F(u) with Duhamel's integral u(t) = S(t)u<sub>0</sub> + ∫ S(t−s)F(u) ds invites Banach contraction.

*Makes the theorem clean to state or prove.* Rank \#7904. MSC 37L05 (General theory of infinite-dimensional dissipative dynamical systems, nonlinear semigroups, evolution equations), 35A01. arXiv math.AP, math.DS. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given a linear semigroup S(t) generated by A, a mild solution of the semilinear evolution equation u<sub>t</sub> = Au + F(u) is a continuous function satisfying Duhamel's variation-of-constants integral equation u(t) = S(t)u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> S(t − s)F(u(s)) ds.

**Problem.** Whenever F is locally Lipschitz on X (or fractional power space X<sup>α</sup>), the semilinear evolution equation has a unique local mild solution depending continuously on u<sub>0</sub>, which is global unless its norm blows up in finite time.

**How the definition helps.** Integrating against S(t − s) removes the unbounded operator A from the equation, turning the PDE into a fixed-point problem for a bounded integral map whose Lipschitz constant scales with the time horizon T (our own). Choosing T small makes the Duhamel operator a contraction on C(\[0, T\], X), and upgrading mild to classical regularity uses semigroup smoothing (our own).

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “It is also an indispensable tool in the study of nonlinear partial differential equations such as the Navier–Stokes equations and nonlinear Schrödinger equation where one treats the nonlinearity as an inhomogeneity.”

**Sources:**

- A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations, Springer (1983)
- T. Cazenave and A. Haraux, An Introduction to Semilinear Evolution Equations, Oxford (1998)

### Co-moving wave frames reduce translation-invariant PDE fronts to ODE orbits

**Remember:** Substituting u(x, t) = U(x − ct) collapses Fisher–KPP front propagation into a planar ODE heteroclinic connection.

*Makes the theorem clean to state or prove.* Rank \#4111. MSC 37L20 (Symmetries of infinite-dimensional dissipative dynamical systems), 35C07, 35K57. arXiv math.AP, math.DS. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a translation-invariant parabolic PDE such as the Fisher–KPP equation u<sub>t</sub> = u<sub>xx</sub> + u(1 − u), a traveling-wave ansatz u(x, t) = U(ξ) with co-moving coordinate ξ = x − ct converts the PDE into the second-order ODE U″ + cU′ + U(1 − U) = 0.

**Problem.** Kolmogorov–Petrovsky–Piskunov theorem: the Fisher–KPP equation admits a monotone traveling front connecting u = 1 to u = 0 if and only if the wave speed satisfies c ≥ 2, and compactly supported initial data propagate asymptotically at the minimal speed c\* = 2.

**How the definition helps.** Quotienting spatial translation symmetry via ξ = x − ct turns an infinite-dimensional PDE into a 2D phase plane where nonnegative fronts require real eigenvalues at the origin, forcing c<sup>2</sup> − 4 ≥ 0 immediately (our own). Proving convergence of compactly supported data to the c\* = 2 front uses comparison principles and pulled-front analysis (our own).

**Wikipedia:** [KPP–Fisher equation](https://en.wikipedia.org/wiki/KPP%E2%80%93Fisher_equation). It says: “Fisher-KPP equation (named after Ronald Fisher , Andrey Kolmogorov, Ivan Petrovsky, and Nikolai Piskunov) also known as the Fisher equation, Fisher–KPP equation, or KPP equation is the partial differential equation:It is a kind of reaction–diffusion system that can be used to model population growth and wave propagation.”

**Sources:**

- A. N. Kolmogorov, I. G. Petrovsky, and N. S. Piskunov, A study of the diffusion equation with increase in the amount of substance, Bull. Moscow Univ. 1 (1937) 1–25
- A. Volpert, V. Volpert, and V. Volpert, Traveling Wave Solutions of Parabolic Systems, AMS (1994)

### The Cole–Hopf change of variables linearizes viscous Burgers dissipation to heat flow

**Remember:** Setting u = −2ν ∂<sub>x</sub>(ln φ) cancels u u<sub>x</sub> identically, linearizing viscous Burgers' PDE to the heat equation.

*True by definition.* Rank \#1297. MSC 37L50 (Noncompact semigroups, dispersive equations, perturbations of infinite-dimensional dissipative dynamical systems), 35Q53, 35K55. arXiv math.AP, nlin.SI. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The viscous Burgers equation u<sub>t</sub> + u u<sub>x</sub> = ν u<sub>xx</sub> (ν &gt; 0) models coupled nonlinear advection and viscous dissipation; the Cole–Hopf transformation defines a positive potential φ by u = −2ν φ<sub>x</sub> / φ.

**Problem.** Cole–Hopf theorem: u solves the viscous Burgers equation if and only if φ solves the linear heat equation φ<sub>t</sub> = ν φ<sub>xx</sub>, giving an explicit global smooth solution and exact zero-viscosity limit to inviscid entropy shocks.

**How the definition helps.** Differentiating u = −2ν ∂<sub>x</sub>(ln φ) causes the nonlinear term u u<sub>x</sub> to cancel the extra quadratic derivative from (ln φ)<sub>xx</sub> identically, leaving ∂<sub>x</sub>((φ<sub>t</sub> − ν φ<sub>xx</sub>)/φ) = 0 (our own). Passing ν → 0<sup>+</sup> via Laplace's method on the explicit heat kernel yields the Hopf–Lax variational formula for inviscid shocks (our own).

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “Burgers' equation or Bateman–Burgers equation is a fundamental partial differential equation and convection–diffusion equation occurring in various areas of applied mathematics, such as fluid mechanics, nonlinear acoustics, gas dynamics, traffic flow, and mathematical physics.”

**Sources:**

- E. Hopf, The partial differential equation u<sub>t</sub> + u u<sub>x</sub> = μ u<sub>xx</sub>, Comm. Pure Appl. Math. 3 (1950) 201–230
- J. D. Cole, On a quasi-linear parabolic equation occurring in aerodynamics, Quart. Appl. Math. 9 (1951) 225–236

### Differential diffusion destabilizes uniform equilibria into Turing patterns

**Remember:** When an inhibitor diffuses faster than an activator, uniform equilibria destabilize at a finite wavenumber.

*Rules out counterexamples.* Rank \#8495. MSC 37L10 (Normal forms, center manifold theory, bifurcation theory for infinite-dimensional dissipative dynamical systems), 35K57, 92C15. arXiv math.AP, nlin.PS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Turing instability occurs in a reaction–diffusion system u<sub>t</sub> = D Δu + f(u) when a spatially uniform equilibrium u\* is linearly stable to homogeneous perturbations (k = 0) yet the Fourier-mode Jacobian J − k<sup>2</sup> D acquires a positive real eigenvalue for a band of nonzero wavenumbers k &gt; 0.

**Problem.** Turing bifurcation theorem: for a two-species activator–inhibitor system, unequal diffusion rates with d<sub>2</sub>/d<sub>1</sub> exceeding a critical threshold drive a spontaneous symmetry-breaking bifurcation from homogeneity to periodic stripes or spots.

**How the definition helps.** Fourier diagonalization turns the linearized PDE into a 2 × 2 matrix J − k<sup>2</sup> D for each wavenumber k, whose determinant det(J − k<sup>2</sup> D) becomes negative for intermediate k whenever d<sub>2</sub> J<sub>11</sub> + d<sub>1</sub> J<sub>22</sub> &gt; 2√(d<sub>1</sub> d<sub>2</sub> det J) (our own). The hard work is nonlinear pattern selection via weakly nonlinear amplitude equations (our own).

**Wikipedia:** [Turing pattern](https://en.wikipedia.org/wiki/Turing_pattern). It says: “The pattern arises due to Turing instability, which in turn arises due to the interplay between differential diffusion of chemical species and chemical reaction. The instability mechanism is surprising because a pure diffusion, such as molecular diffusion, would be expected to have a stabilizing influence on the system (i.e., complete mixing).”

**Sources:**

- A. M. Turing, The chemical basis of morphogenesis, Phil. Trans. R. Soc. B 237 (1952) 37–72
- J. D. Murray, Mathematical Biology II: Spatial Models and Biomedical Applications, Springer (2003)

### Time-reversible Verlet splitting preserves phase volume and orbital stability

**Remember:** Alternating exact kinetic drift and potential kick maps makes Verlet explicit, time-reversible, and symplectic.

*True by definition.* Rank \#1485. MSC 37M15 (Discretization methods and integrators (symplectic, variational, geometric, etc.) for dynamical systems), 65P10, 70-08. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a separable Hamiltonian H(q, p) = T(p) + V(q), the Störmer–Verlet (leapfrog) scheme composes exact half-kick, full-drift, and half-kick maps: Φ<sub>h</sub> = φ<sub>h/2</sub><sup>V</sup> ∘ φ<sub>h</sub><sup>T</sup> ∘ φ<sub>h/2</sub><sup>V</sup>.

**Problem.** Störmer–Verlet structure theorem: Verlet integration is an explicit second-order, time-reversible, symplectic, and volume-preserving integrator with a single force evaluation per step and bounded long-term energy oscillation.

**How the definition helps.** Each sub-step φ<sup>T</sup> and φ<sup>V</sup> is the exact flow of a Hamiltonian (T or V alone) and hence symplectic; because symplectic maps form a group, their composition Φ<sub>h</sub> is symplectic by definition (our own). Symmetric ordering forces Φ<sub>−h</sub> ∘ Φ<sub>h</sub> = id, which automatically cancels first-order error and guarantees second-order accuracy (our own).

**Wikipedia:** [Verlet integration](https://en.wikipedia.org/wiki/Verlet_integration). It says: “The Verlet integrator provides good numerical stability, as well as other properties that are important in physical systems such as time reversibility and preservation of the symplectic form on phase space, at no significant additional computational cost over the simple Euler method.”

**Sources:**

- E. Hairer, C. Lubich, and G. Wanner, Geometric numerical integration illustrated by the Störmer–Verlet method, Acta Numer. 12 (2003) 399–450
- L. Verlet, Computer 'experiments' on classical fluids I, Phys. Rev. 159 (1967) 98–103

### Symmetric Strang splitting achieves second order while preserving subflow structure

**Remember:** Sandwiching e<sup>hB</sup> between two e<sup>(h/2)A</sup> half-steps kills O(h<sup>2</sup>) error while keeping shared subflow invariants.

*True by definition.* Rank \#7584. MSC 37M15 (Discretization methods and integrators (symplectic, variational, geometric, etc.) for dynamical systems), 65L05, 65M12. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a vector field split as f = A + B with exact (or simple) subflows φ<sub>t</sub><sup>A</sup> and φ<sub>t</sub><sup>B</sup>, Strang splitting advances by Φ<sub>h</sub> = φ<sub>h/2</sub><sup>A</sup> ∘ φ<sub>h</sub><sup>B</sup> ∘ φ<sub>h/2</sub><sup>A</sup>, symmetrizing the first-order Lie–Trotter formula φ<sub>h</sub><sup>A</sup> ∘ φ<sub>h</sub><sup>B</sup>.

**Problem.** Strang–Yoshida splitting theorem: symmetric splitting automatically reaches order 2 and preserves any geometric structure (symplecticity, unitarity, positivity, Lie-group invariance) shared by both subflows; symmetric Yoshida compositions then climb to arbitrary even order 2m.

**How the definition helps.** In the Baker–Campbell–Hausdorff expansion, Φ<sub>−h</sub> = Φ<sub>h</sub><sup>-1</sup> eliminates every even-power commutator term in the exponent, leaving O(h<sup>3</sup>) local error and O(h<sup>2</sup>) global error (our own). Any group of structure-preserving maps is closed under composition, so geometric invariants survive automatically (our own).

**Wikipedia:** [Strang splitting](https://en.wikipedia.org/wiki/Strang_splitting), [Lie product formula](https://en.wikipedia.org/wiki/Lie_product_formula). It says: “In applied mathematics Strang splitting is a numerical method for solving differential equations that are decomposable into a sum of differential operators. It is named after Gilbert Strang.”

**Sources:**

- G. Strang, On the construction and comparison of difference schemes, SIAM J. Numer. Anal. 5 (1968) 506–517
- R. I. McLachlan and G. R. W. Quispel, Splitting methods, Acta Numer. 11 (2002) 341–434

### L-stability forces numerical integrators to damp infinitely stiff modes

**Remember:** Requiring \|R(z)\| ≤ 1 for Re(z) ≤ 0 and R(∞) = 0 prevents stiff fast modes from ringing at large steps.

*Rules out counterexamples.* Rank \#1340. MSC 37M05 (Simulation of dynamical systems), 65L20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Applying a one-step method with step h to the Dahlquist test ODE y′ = λy gives y<sub>n+1</sub> = R(hλ) y<sub>n</sub>; the method is A-stable if \|R(z)\| ≤ 1 for all Re(z) ≤ 0, and L-stable if additionally lim<sub>z→∞</sub> R(z) = 0.

**Problem.** Dahlquist–Ehle stiff stability theorem: explicit methods can never be A-stable, while L-stable implicit Runge–Kutta methods (such as Radau IIA) integrate stiff multiscale dynamics stably without spurious high-frequency oscillations.

**How the definition helps.** A-stability bans exponential blow-up for every decaying mode regardless of h\|λ\|, and the boundary condition R(∞) = 0 eliminates persistent alternating errors like R(−∞) = −1 in the trapezoidal rule (our own). Checking rational stability functions R(z) reduces stiff ODE stability to complex-plane geometry (our own).

**Wikipedia:** [L-stability](https://en.wikipedia.org/wiki/L-stability), [Stiff equation](https://en.wikipedia.org/wiki/Stiff_equation). It says: “A method is L-stable if it is A-stable and ϕ(z)→0 as z→∞, where ϕ is the stability function of the method (the stability function of a Runge–Kutta method is a rational function and thus the limit as z→+∞ is the same as the limit as z→−∞). L-stable methods are in general very good at integrating stiff equations.”

**Sources:**

- E. Hairer and G. Wanner, Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems, 2nd ed., Springer (1996)
- B. L. Ehle, On Padé approximations to the exponential function and A-stable methods for the numerical solution of initial value problems, Univ. Waterloo Res. Rep. CSRR 2010 (1969)

### Pairwise neighbor scaling estimates fractal attractor dimension from time series

**Remember:** Counting delay-embedded pairs within radius ε scales as ε<sup>ν</sup>, reading off the attractor's correlation dimension.

*True by definition.* Rank \#7430. MSC 37M10 (Time series analysis of dynamical systems), 37C45, 28A80. arXiv nlin.CD, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For N delay-embedded trajectory points x<sub>1</sub>, …, x<sub>N</sub>, the correlation integral C(ε) = N<sup>-2</sup> \#{(i, j) : ‖x<sub>i</sub> − x<sub>j</sub>‖ &lt; ε} counts close pairs, and the correlation dimension is ν = lim<sub>ε→0</sub> (ln C(ε)) / (ln ε).

**Problem.** Grassberger–Procaccia theorem: the correlation dimension ν satisfies ν ≤ D<sub>1</sub> ≤ D<sub>0</sub> (bounding information and box-counting dimensions from below) and saturates at the true attractor dimension as embedding dimension increases, distinguishing low-dimensional chaos from white noise.

**How the definition helps.** Using pairwise distances instead of high-dimensional grids avoids the exponential box explosion of box counting and directly averages the invariant measure's local scaling μ(B(x, ε)) ∼ ε<sup>ν</sup> (our own). In practice, Theiler windows exclude temporally adjacent pairs so autocorrelation does not bias the slope (our own).

**Wikipedia:** [Correlation dimension](https://en.wikipedia.org/wiki/Correlation_dimension). It says: “the correlation dimension has the advantage of being straightforwardly and quickly calculated, of being less noisy when only a small number of points is available, and is often in agreement with other calculations of dimension.”

**Sources:**

- P. Grassberger and I. Procaccia, Characterization of strange attractors, Phys. Rev. Lett. 50 (1983) 346–349
- H. Kantz and T. Schreiber, Nonlinear Time Series Analysis, 2nd ed., Cambridge (2004)

### Adaptive box-covering subdivision encloses global attractors and computes dimensions

**Remember:** Subdividing boxes and pruning unhit cells converges in Hausdorff metric to the maximal invariant attractor.

*Makes the theorem clean to state or prove.* Rank \#4270. MSC 37M22 (Computational methods for attractors of dynamical systems), 37B35, 28A80. arXiv math.DS, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Set-oriented box covering partitions a compact region Q into a finite grid of boxes ℬ<sub>k</sub>, discards boxes not hit by f(ℬ<sub>k</sub>), and subdivides surviving boxes; counting the minimal number N(ε) of ε-boxes covering the set gives the box-counting dimension lim<sub>ε→0</sub> ln N(ε) / ln(1/ε).

**Problem.** Dellnitz–Hohmann subdivision theorem: the nested sequence of unions Q<sub>k</sub> of surviving boxes converges in the Hausdorff metric to the maximal compact invariant set (and relative global attractor) inside Q as box diameter goes to zero.

**How the definition helps.** Because the attractor A satisfies f(A) = A, every box intersecting A must have a preimage box also intersecting A, so pruning unhit boxes never deletes A (our own). Refining only the active boundary concentrates computational effort directly on the lower-dimensional fractal attractor (our own).

**Wikipedia:** [Box counting](https://en.wikipedia.org/wiki/Box_counting). It says: “Box counting is a method of gathering data for analyzing complex patterns by breaking a dataset, object, image, etc. into smaller and smaller pieces, typically "box"-shaped, and analyzing the pieces at each smaller scale.”

**Sources:**

- M. Dellnitz and A. Hohmann, A subdivision algorithm for the computation of unstable manifolds and global attractors, Numer. Math. 75 (1997) 293–317
- K. Falconer, Fractal Geometry: Mathematical Foundations and Applications, 3rd ed., Wiley (2014)

### Recurrence matrices diagnose periodicity, laminarity, and chaos without equations

**Remember:** Thresholding state distances R<sub>ij</sub> = Θ(ε − ‖x<sub>i</sub> − x<sub>j</sub>‖) turns chaotic divergence into diagonal line lengths.

*Makes the theorem clean to state or prove.* Rank \#9015. MSC 37M10 (Time series analysis of dynamical systems), 37B20. arXiv nlin.CD, physics.data-an. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A recurrence plot is the binary matrix R<sub>i,j</sub>(ε) = 1 if ‖x<sub>i</sub> − x<sub>j</sub>‖ ≤ ε and 0 otherwise, recording every pair of times (i, j) when a phase-space trajectory returns within ε of a previously visited state.

**Problem.** Recurrence quantification theorem (Eckmann–Kamphorst–Ruelle / Marwan): diagonal line lengths in R<sub>i,j</sub> scale inversely with the maximal Lyapunov exponent and yield estimators of the correlation entropy K<sub>2</sub> and regime transitions even for short, nonstationary signals.

**How the definition helps.** A diagonal line of length ℓ means two trajectory segments stayed within ε for ℓ consecutive steps, directly measuring local divergence time without differentiating noisy data (our own). Periodic orbits create uninterrupted parallel diagonals, laminar phases create vertical blocks, and white noise yields isolated dots (our own).

**Wikipedia:** [Recurrence plot](https://en.wikipedia.org/wiki/Recurrence_plot). It says: “a recurrence plot (RP) is a plot showing, for each moment j in time, the times at which the state of a dynamical system returns to the previous state at i, i.e., when the phase space trajectory visits roughly the same area in the phase space as at time j.”

**Sources:**

- J.-P. Eckmann, S. O. Kamphorst, and D. Ruelle, Recurrence plots of dynamical systems, Europhys. Lett. 4 (1987) 973–977
- N. Marwan, M. C. Romano, M. Thiel, and J. Kurths, Recurrence plots for the analysis of complex systems, Phys. Rep. 438 (2007) 237–329

### Three-mode convection truncation creates the paradigm of deterministic chaos

**Remember:** Constant negative divergence shrinks volumes to zero inside a trapping ellipsoid, forcing a strange attractor.

*Makes the theorem clean to state or prove.* Rank \#781. MSC 37N10 (Dynamical systems in fluid mechanics, oceanography and meteorology), 37D45, 76E06. arXiv nlin.CD, physics.ao-ph. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Lorenz system ẋ = σ(y − x), ẏ = x(ρ − z) − y, ż = xy − βz is a three-mode Galerkin truncation of 2D Rayleigh–Bénard atmospheric convection with constant phase-space divergence −(σ + 1 + β) &lt; 0.

**Problem.** Lorenz's trapping and chaos theorem: every trajectory enters a compact ellipsoidal absorbing ball and collapses onto a zero-volume invariant attractor; for classical parameters (σ = 10, β = 8/3, ρ = 28) all equilibria are unstable and the attractor exhibits sensitive dependence and mixing.

**How the definition helps.** A quadratic Lyapunov function V = ρx<sup>2</sup> + σy<sup>2</sup> + σ(z − 2ρ)<sup>2</sup> decreases strictly outside a large ellipsoid, proving global trapping in three lines, while constant negative divergence forces the attractor to have Lebesgue measure zero (our own). Computing the cusp-shaped 1D Lorenz return map exposes uniform expansion and chaos (our own).

**Wikipedia:** [Lorenz system](https://en.wikipedia.org/wiki/Lorenz_system). It says: “The Lorenz system is a set of three ordinary differential equations, first developed by the meteorologist Edward Lorenz while studying atmospheric convection. It is a classic example of a system that can exhibit chaotic behavior, meaning that its output can be highly sensitive to small changes in its starting conditions.”

**Sources:**

- E. N. Lorenz, Deterministic nonperiodic flow, J. Atmos. Sci. 20 (1963) 130–141
- C. Sparrow, The Lorenz Equations: Bifurcations, Chaos, and Strange Attractors, Springer (1982)

### Next-generation spectral radius R<sub>0</sub> separates epidemic extinction from growth

**Remember:** Defining R<sub>0</sub> = ρ(FV<sup>-1</sup>) via the next-generation matrix turns disease-free stability into the check R<sub>0</sub> &lt; 1.

*True by definition.* Rank \#783. MSC 37N25 (Dynamical systems in biology), 92D30, 34D20. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a compartmental epidemic ODE linearized at the disease-free equilibrium with new-infection rate matrix F ≥ 0 and transition/removal matrix V (an M-matrix), the basic reproduction number is the spectral radius R<sub>0</sub> = ρ(F V<sup>-1</sup>).

**Problem.** Diekmann–Heesterbeek–van den Driessche–Watmough threshold theorem: the disease-free equilibrium is locally asymptotically stable if R<sub>0</sub> &lt; 1 and unstable (yielding an epidemic outbreak) if R<sub>0</sub> &gt; 1.

**How the definition helps.** Splitting the infected Jacobian as F − V lets Perron–Frobenius M-matrix theory prove that all eigenvalues of F − V have negative real parts if and only if ρ(F V<sup>-1</sup>) &lt; 1 (our own). This compresses arbitrary multi-compartment host-vector epidemic models into one dimensionless threshold R<sub>0</sub> (our own).

**Wikipedia:** [Basic reproduction number](https://en.wikipedia.org/wiki/Basic_reproduction_number). It says: “In epidemiology, the basic reproduction number, or basic reproductive number (sometimes called basic reproduction ratio or basic reproductive rate), denoted R0 (pronounced R nought or R zero), of an infection is the expected number of cases directly generated by one case in a population where all individuals are susceptible to infection.”

**Sources:**

- O. Diekmann, J. A. P. Heesterbeek, and J. A. J. Metz, On the definition and the computation of the basic reproduction ratio R<sub>0</sub>, J. Math. Biol. 28 (1990) 365–382
- P. van den Driessche and J. Watmough, Reproduction numbers and sub-threshold endemic equilibria for compartmental models of disease transmission, Math. Biosci. 180 (2002) 29–48

### Full controllability matrix rank makes every state reachable by admissible inputs

**Remember:** Spanning ℝ<sup>n</sup> with \[B, AB, …, A<sup>n−1</sup>B\] makes the Gramian invertible, steering any state to any target.

*True by definition.* Rank \#3659. MSC 37N35 (Dynamical systems in control), 93B05. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A linear control system ẋ = Ax + Bu on ℝ<sup>n</sup> is controllable if any initial state x<sub>0</sub> can be steered to any target x<sub>1</sub> in finite time T &gt; 0 by a measurable input u(t); its Kalman controllability matrix is 𝒞 = \[B, AB, …, A<sup>n−1</sup>B\].

**Problem.** Kalman controllability and pole-placement theorem: (A, B) is controllable if and only if rank(𝒞) = n, which is also equivalent to arbitrary assignability of all closed-loop eigenvalues of A − BK by linear state feedback.

**How the definition helps.** By Cayley–Hamilton, every power A<sup>k</sup> B lies in the column span of 𝒞, so the reachable subspace ∫<sub>0</sub><sup>T</sup> e<sup>(T−s)A</sup> B u(s) ds equals im(𝒞) identically (our own). Full rank makes the controllability Gramian W<sub>T</sub> = ∫<sub>0</sub><sup>T</sup> e<sup>sA</sup> B B<sup>T</sup> e<sup>sA<sup>T</sup></sup> ds positive definite, giving an explicit minimum-energy steering control u\*(t) (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “Controllability is an important property of a control system and plays a crucial role in many regulation problems, such as the stabilization of unstable systems using feedback, tracking problems, obtaining optimal control strategies, or, simply prescribing an input that has a desired effect on the state.”

**Sources:**

- R. E. Kalman, On the general theory of control systems, Proc. 1st IFAC Congress (1960) 481–492
- E. D. Sontag, Mathematical Control Theory: Deterministic Finite Dimensional Systems, 2nd ed., Springer (1998)

### Barotropic inviscid flows conserve velocity circulation around material loops

**Remember:** Integrating Euler acceleration around a material loop gives an exact gradient, forcing dΓ/dt = 0 identically.

*True by definition.* Rank \#2987. MSC 37N10 (Dynamical systems in fluid mechanics, oceanography and meteorology), 76B47, 37K65. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a closed material curve C(t) advected by a fluid velocity field u, the circulation is the line integral Γ(t) = ∮<sub>C(t)</sub> u · dl; the fluid is barotropic if pressure p = p(ρ) depends only on density so ρ<sup>-1</sup> ∇p = ∇h is an exact gradient.

**Problem.** Kelvin's circulation theorem: in any inviscid barotropic fluid under conservative body forces, dΓ/dt = 0 for every material loop, implying Helmholtz's vortex laws and invariance of fluid helicity.

**How the definition helps.** Differentiating Γ(t) along the flow yields ∮ (Du/Dt · dl + u · du) = ∮ d(\|u\|<sup>2</sup>/2 − h − Φ) = 0 because the integrand is an exact differential around a closed loop (our own). In Arnold's geometric picture, Kelvin's theorem is literally Noether's theorem for particle-relabeling diffeomorphism symmetry of Euler's equations (our own).

**Wikipedia:** [Kelvin's circulation theorem](https://en.wikipedia.org/wiki/Kelvin%27s_circulation_theorem). It says: “In a barotropic, ideal fluid with conservative body forces, the circulation around a closed curve (which encloses the same fluid elements) moving with the fluid remains constant with time.”

**Sources:**

- W. Thomson (Lord Kelvin), On vortex motion, Trans. Roy. Soc. Edinburgh 25 (1869) 217–260
- V. I. Arnold and B. A. Khesin, Topological Methods in Hydrodynamics, Springer (1998)

### Co-rotating Lagrange equilibria organize stability and halo orbits in three-body flow

**Remember:** Critical points of the rotating potential yield five equilibria: unstable saddles and Routh-stable L<sub>4</sub>, L<sub>5</sub>.

*Makes the theorem clean to state or prove.* Rank \#1700. MSC 37N05 (Dynamical systems in classical and celestial mechanics), 70F07. arXiv math.DS, astro-ph.EP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The five Lagrange points L<sub>1</sub>, …, L<sub>5</sub> are the stationary equilibria ∇Ω = 0 of the circular restricted three-body problem in the synodic rotating frame: three collinear points on the primary axis and two equilateral triangular points.

**Problem.** Routh–Gascheau stability theorem: L<sub>1</sub>, L<sub>2</sub>, L<sub>3</sub> are linearly unstable (saddle × center × center) for every mass ratio μ, whereas L<sub>4</sub> and L<sub>5</sub> are linearly (and KAM-nonlinearly, outside two resonances) stable precisely when μ(1 − μ) &lt; 1/27 (μ &lt; 0.03852…).

**How the definition helps.** Quotienting the uniform orbital rotation turns periodic co-orbital motions into ordinary equilibria whose stability reduces to a 4 × 4 characteristic biquadratic polynomial (our own). The discriminant 1 − 27μ(1 − μ) &gt; 0 immediately separates purely imaginary Trojan oscillations from unstable spirals (our own).

**Wikipedia:** [Lagrange point](https://en.wikipedia.org/wiki/Lagrange_point). It says: “In celestial mechanics, the Lagrange points (), also known as Lagrangian points or libration points, are points of equilibrium for small-mass objects under the gravitational influence of two massive orbiting bodies.”

**Sources:**

- J.-L. Lagrange, Essai sur le problème des trois corps, Prix de l'Acad. R. Sci. Paris 9 (1772)
- C. D. Murray and S. F. Dermott, Solar System Dynamics, Cambridge (1999)

### Rational-dynamics Newton iteration explains superattraction and fractal basins

**Remember:** At every simple root r, Newton's map N<sub>p</sub>(z) = z − p/p′ has N<sub>p</sub>′(r) = 0, giving quadratic speed and fractal basins.

*Makes the theorem clean to state or prove.* Rank \#1735. MSC 37N30 (Dynamical systems in numerical analysis), 37F10, 65H05. arXiv math.DS, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a polynomial p(z) ∈ ℂ\[z\], Newton's root-finding method iterates the rational map N<sub>p</sub>(z) = z − p(z)/p′(z) on the Riemann sphere; the Newton fractal is its Julia set, separating the immediate basins of attraction of the roots.

**Problem.** Cayley–Schröder–Hubbard–Schleicher theorem: every simple root of p is a superattracting fixed point (N<sub>p</sub>′(r) = 0) guaranteeing local quadratic convergence, while for deg(p) ≥ 3 every basin boundary point belongs to the common boundary of all root basins simultaneously (and explicit universal starting grids find every root).

**How the definition helps.** Differentiating N<sub>p</sub>(z) yields N<sub>p</sub>′(z) = p(z) p″(z) / p′(z)<sup>2</sup>, which vanishes identically at every simple root p(r) = 0 so Taylor's theorem gives \|z<sub>n+1</sub> − r\| = O(\|z<sub>n</sub> − r\|<sup>2</sup>) in one line (our own). Globally, complex-dynamics tools (Böttcher rays and Sullivan's theorem) classify all attracting cycles and prove universal root-finding algorithms (our own).

**Wikipedia:** [Newton fractal](https://en.wikipedia.org/wiki/Newton_fractal), [Newton's method](https://en.wikipedia.org/wiki/Newton%27s_method). It says: “The Newton fractal is a boundary set in the complex plane which is characterized by Newton's method applied to a fixed polynomial p(z) ∈ ℂ\[z\] or transcendental function. It is the Julia set of the meromorphic function z ↦ z − ⁠p(z)/p′(z)⁠ which is given by Newton's method.”

**Sources:**

- J. H. Hubbard, D. Schleicher, and S. Sutherland, How to find all roots of complex polynomials by Newton's method, Invent. Math. 146 (2001) 1–33
- J. Milnor, Dynamics in One Complex Variable, 3rd ed., Princeton (2006)

### Rotating-frame Jacobi energy defines Hill regions that trap satellites

**Remember:** Combining potential and centrifugal energy gives Jacobi's integral C<sub>J</sub> = 2U − v<sup>2</sup>, forbidding 2U &lt; C<sub>J</sub> regions.

*True by definition.* Rank \#5116. MSC 37N05 (Dynamical systems in classical and celestial mechanics), 70F07. arXiv math.DS, astro-ph.EP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the circular restricted three-body problem in synodic (co-rotating) coordinates, the Jacobi integral is C<sub>J</sub> = 2Ω(x, y, z) − (ẋ<sup>2</sup> + ẏ<sup>2</sup> + ż<sup>2</sup>), where Ω includes both gravitational potentials and the centrifugal term (x<sup>2</sup> + y<sup>2</sup>)/2.

**Problem.** Hill's stability criterion: because v<sup>2</sup> = 2Ω − C<sub>J</sub> ≥ 0 along every trajectory, any satellite with C<sub>J</sub> exceeding the value at the inner Lagrange point L<sub>1</sub> is permanently confined inside a closed Hill zero-velocity component around its host planet.

**How the definition helps.** Passing to the co-rotating frame eliminates explicit time dependence from the two primaries' circular motion, so the Hamiltonian in rotating coordinates is conserved identically (our own). Requiring kinetic energy v<sup>2</sup> ≥ 0 immediately turns a single scalar inequality 2Ω(x, y, z) ≥ C<sub>J</sub> into an absolute geometric barrier against escape or collision (our own).

**Wikipedia:** [Jacobi integral](https://en.wikipedia.org/wiki/Jacobi_integral). It says: “In celestial mechanics, Jacobi's integral (also known as the Jacobi integral or Jacobi constant) is the only known conserved quantity for the circular restricted three-body problem.”

**Sources:**

- V. Szebehely, Theory of Orbits: The Restricted Problem of Three Bodies, Academic Press (1967)
- K. R. Meyer, G. R. Hall, and D. Offin, Introduction to Hamiltonian Dynamical Systems and the N-Body Problem, 2nd ed., Springer (2009)

### Fast–slow cubic nullclines produce all-or-none neural action-potential spikes

**Remember:** Separating fast voltage v from slow recovery w along a cubic nullcline produces all-or-none neural spikes.

*Makes the theorem clean to state or prove.* Rank \#5453. MSC 37N25 (Dynamical systems in biology), 92C20, 34E15. arXiv q-bio.NC, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The FitzHugh–Nagumo model ε v̇ = v − v<sup>3</sup>/3 − w + I, ẇ = v + a − bw (0 &lt; ε ≪ 1) reduces the 4D Hodgkin–Huxley axon ODE to a planar fast–slow excitable system with an N-shaped cubic fast nullcline.

**Problem.** Geometric excitability and canard-threshold theorem: subthreshold stimuli relax straight back to the left branch of the cubic nullcline, whereas stimuli crossing the unstable middle branch trigger a full-amplitude fast jump, slow plateau, and fast recovery excursion (or periodic spiking via Hopf bifurcation).

**How the definition helps.** In the singular limit ε → 0, trajectories creep slowly along the two attracting outer branches of w = v − v<sup>3</sup>/3 and jump instantaneously horizontally at the folds, making the all-or-none spike geometry transparent in the phase plane (our own). Fenichel slow-manifold theory then proves persistence of spikes and traveling nerve pulses for small ε &gt; 0 (our own).

**Wikipedia:** [FitzHugh–Nagumo model](https://en.wikipedia.org/wiki/FitzHugh%E2%80%93Nagumo_model), [Hodgkin–Huxley model](https://en.wikipedia.org/wiki/Hodgkin%E2%80%93Huxley_model). It says: “The FitzHugh–Nagumo model (FHN) describes a prototype of an excitable system (e.g., a neuron). It is an example of a relaxation oscillator because, if the external stimulus Iext exceeds a certain threshold value, the system will exhibit a characteristic excursion in phase space, before the variables v and w relax back to their rest values.”

**Sources:**

- R. FitzHugh, Impulses and physiological states in theoretical models of nerve membrane, Biophys. J. 1 (1961) 445–466
- E. M. Izhikevich, Dynamical Systems in Neuroscience, MIT Press (2007)

### Axial compression triggers a pitchfork bifurcation in Euler elastic buckling

**Remember:** Reflection symmetry θ ↦ −θ forces an even elastic potential, making Euler's critical load a pitchfork bifurcation.

*Makes the theorem clean to state or prove.* Rank \#4269. MSC 37N15 (Dynamical systems in solid mechanics), 74G60, 37G40. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An axially compressed elastic rod (elastica) minimizes the bending-plus-load potential energy E(θ) = ∫<sub>0</sub><sup>L</sup> ((EI/2)(θ′)<sup>2</sup> + P cos θ) ds, whose Euler–Lagrange equation is the pendulum-like BVP EI θ″ + P sin θ = 0.

**Problem.** Euler buckling theorem: the straight state θ ≡ 0 is the unique stable equilibrium for loads P &lt; P<sub>c</sub> = π<sup>2</sup> EI / L<sup>2</sup>; at P = P<sub>c</sub> it loses stability via a supercritical pitchfork bifurcation into two symmetric buckled shapes.

**How the definition helps.** Because reversing deflection θ ↦ −θ leaves E(θ) invariant, every odd term vanishes in the Lyapunov–Schmidt bifurcation equation g(a, P) = (P − P<sub>c</sub>)a − c a<sup>3</sup> + O(a<sup>5</sup>) = 0 (our own). Positivity of the cubic curvature c &gt; 0 from the sin θ expansion guarantees two stable buckled branches emerging continuously at P<sub>c</sub> (our own).

**Wikipedia:** [Buckling](https://en.wikipedia.org/wiki/Buckling). It says: “If a structure is subjected to a gradually increasing load, when the load reaches a critical level, a member may suddenly change shape and the structure and component is said to have buckled. Euler's critical load and Johnson's parabolic formula are used to determine the buckling stress of a column.”

**Sources:**

- L. Euler, Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes, Additamentum I (1744)
- S. S. Antman, Nonlinear Problems of Elasticity, 2nd ed., Springer (2005)

### Integer period ratios lock secular perturbations into orbital resonances and gaps

**Remember:** Averaging fast angles leaves resonant angle pλ<sub>2</sub> − qλ<sub>1</sub> governed by a pendulum whose overlap carves chaos.

*Rules out counterexamples.* Rank \#4155. MSC 37N05 (Dynamical systems in classical and celestial mechanics), 70F15, 37J40. arXiv astro-ph.EP, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A p:q mean-motion orbital resonance occurs when two orbiting bodies have mean motions satisfying p n<sub>1</sub> ≈ q n<sub>2</sub> for small integers p, q, making the resonant angle φ = q λ<sub>2</sub> − p λ<sub>1</sub> + (p − q) ϖ<sub>1</sub> vary slowly compared to the orbital periods.

**Problem.** Resonant averaging and Chirikov overlap: near an isolated resonance, averaging reduces three-body perturbations to an integrable pendulum with stable libration islands (like Pluto–Neptune 3:2), whereas overlapping resonances create chaotic zones that clear Kirkwood asteroid gaps.

**How the definition helps.** Passing to resonant action–angle coordinates isolates the single slow angle φ while averaging away all rapidly oscillating terms in the disturbing function (our own). Pendulum phase portraits immediately distinguish protective phase-locking inside the separatrix from chaotic eccentricity pumping where neighboring resonant islands overlap (our own).

**Wikipedia:** [Orbital resonance](https://en.wikipedia.org/wiki/Orbital_resonance). It says: “In celestial mechanics, orbital resonance occurs when orbiting bodies exert regular, periodic gravitational influence on each other, usually because their orbital periods are related by a ratio of small integers.”

**Sources:**

- C. D. Murray and S. F. Dermott, Solar System Dynamics, Cambridge (1999)
- J. Wisdom, Chaotic behavior and the origin of the 3/1 Kirkwood gap, Icarus 56 (1983) 51–74

### Evolutionarily stable strategies resist rare invaders in replicator dynamics

**Remember:** Requiring an ESS to beat rare mutants makes relative entropy a Lyapunov function for replicator dynamics.

*Rules out counterexamples.* Rank \#4435. MSC 37N25 (Dynamical systems in biology), 91A22. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a symmetric game with payoff matrix A, a mixed strategy p is an evolutionarily stable strategy (ESS) if pᵀAp ≥ qᵀAp for all q, and whenever equality holds for q ≠ p one has pᵀAq &gt; qᵀAq. The replicator ODE evolves strategy shares by ẋᵢ = xᵢ((Ax)ᵢ − xᵀAx).

**Problem.** Every evolutionarily stable strategy p is a locally asymptotically stable equilibrium of the replicator equation (and globally asymptotically stable if p lies in the interior of the simplex).

**How the definition helps.** The ESS inequality ensures pᵀAx &gt; xᵀAx for every x ≠ p sufficiently close to p (our own). Hence the Kullback–Leibler divergence V(x) = −∑ pᵢ ln(xᵢ/pᵢ) has time derivative V̇(x) = −(pᵀAx − xᵀAx) &lt; 0 near p, certifying asymptotic stability immediately (our own).

**Wikipedia:** [Evolutionarily stable strategy](https://en.wikipedia.org/wiki/Evolutionarily_stable_strategy), [Replicator equation](https://en.wikipedia.org/wiki/Replicator_equation). It says: “In game-theoretical terms, an ESS is an equilibrium refinement of the Nash equilibrium, being a Nash equilibrium that is also "evolutionarily stable." Thus, once fixed in a population, natural selection alone is sufficient to prevent alternative (mutant) strategies from replacing it”

**Sources:**

- J. Maynard Smith and G. R. Price, The logic of animal conflict, Nature 246 (1973) 15–18
- J. Hofbauer and K. Sigmund, Evolutionary Games and Population Dynamics (1998)

### Cyclotomic polynomials isolate primitive periodic points of multiplicative power maps

**Remember:** Möbius-dividing lower periods from x<sup>n</sup> − 1 defines Φ<sub>n</sub>(x), classifying exact periodic points of z ↦ z<sup>d</sup>.

*True by definition.* Rank \#761. MSC 37P35 (Arithmetic properties of periodic points), 11R18, 37P05. arXiv math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The n-th cyclotomic polynomial Φ<sub>n</sub>(x) = ∏<sub>d∣n</sub> (x<sup>d</sup> − 1)<sup>μ(n/d)</sup> is the unique monic integer polynomial whose roots are the primitive n-th roots of unity, equivalently the primitive period-k orbits of z ↦ z<sup>d</sup> where ord<sub>n</sub>(d) = k.

**Problem.** Gauss–Kronecker cyclotomic theorem: Φ<sub>n</sub>(x) is irreducible over ℚ with abelian Galois group (ℤ/nℤ)<sup>×</sup>, making the preperiodic points of z ↦ z<sup>d</sup> generate every abelian extension of ℚ by Kronecker–Weber.

**How the definition helps.** Möbius inversion cleanly strips out all smaller-order divisors of x<sup>n</sup> − 1, providing the prototype for general dynatomic polynomials Φ<sub>φ,n</sub>(x) = ∏<sub>d∣n</sub> (φ<sup>d</sup>(x) − x)<sup>μ(n/d)</sup> (our own). Evaluating Φ<sub>n</sub> at powers controls Galois actions and primitive prime divisors in multiplicative dynamics (our own).

**Wikipedia:** [Cyclotomic polynomial](https://en.wikipedia.org/wiki/Cyclotomic_polynomial). It says: “the n-th cyclotomic polynomial, for any positive integer n, is the unique irreducible polynomial with integer coefficients that is a divisor of xn−1 and is not a divisor of xk−1 for any k&lt;n.”

**Sources:**

- L. C. Washington, Introduction to Cyclotomic Fields, 2nd ed., GTM 83, Springer (1997)
- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)

### Rho-shaped collision dynamics mod p factor composite integers in O(p<sup>1/2</sup>) steps

**Remember:** Iterating x<sup>2</sup> + c mod n collides mod a hidden factor p in O(√p) steps, exposed by gcd(x<sub>2k</sub> − x<sub>k</sub>, n).

*Makes the theorem clean to state or prove.* Rank \#4394. MSC 37P25 (Dynamical systems over finite ground fields), 11Y05, 37P05. arXiv math.NT, cs.CR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Pollard's rho algorithm iterates a quadratic polynomial f(x) = x<sup>2</sup> + c (mod n) and tests Floyd's cycle-detection differences gcd(x<sub>2k</sub> − x<sub>k</sub>, n) for a nontrivial divisor of composite n.

**Problem.** Pollard's rho heuristic complexity: modeling f mod the smallest prime factor p ∣ n as a random map on 𝔽<sub>p</sub>, the orbit enters a ρ-shaped cycle in O(√p) = O(n<sup>1/4</sup>) iterations using O(1) memory, exposing p via gcd(x<sub>2k</sub> − x<sub>k</sub>, n) &gt; 1.

**How the definition helps.** Reduction modulo the unknown factor p commutes with polynomial iteration, so an orbit collision x<sub>2k</sub> ≡ x<sub>k</sub> (mod p) happens far earlier (∼ √p steps) than a collision mod n (∼ √n steps) (our own). Taking gcd(x<sub>2k</sub> − x<sub>k</sub>, n) harvests the hidden mod-p cycle without ever knowing p in advance (our own).

**Wikipedia:** [Pollard's rho algorithm](https://en.wikipedia.org/wiki/Pollard%27s_rho_algorithm). It says: “Pollard's rho algorithm is an algorithm for integer factorization. It was invented by John Pollard in 1975. It uses only a small amount of space, and its expected running time is proportional to the square root of the smallest prime factor of the composite number being factorized.”

**Sources:**

- J. M. Pollard, A Monte Carlo method for factorization, BIT 15 (1975) 331–334
- R. Crandall and C. Pomerance, Prime Numbers: A Computational Perspective, 2nd ed., Springer (2005)

### Semiconjugacy from power maps solves Chebyshev dynamics and its preperiodic points

**Remember:** Factoring T<sub>d</sub>(z + z<sup>-1</sup>) = z<sup>d</sup> + z<sup>-d</sup> turns Chebyshev iteration into z ↦ z<sup>d</sup>, classifying preperiodic points.

*True by definition.* Rank \#6670. MSC 37P05 (Arithmetic and non-Archimedean dynamical systems involving polynomial and rational maps), 37P35, 33C45. arXiv math.NT, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The degree-d Chebyshev polynomial T<sub>d</sub> is characterized algebraically by the semiconjugacy T<sub>d</sub>(z + z<sup>-1</sup>) = z<sup>d</sup> + z<sup>-d</sup> (or equivalently T<sub>d</sub>(2 cos θ) = 2 cos(dθ) on \[−2, 2\]).

**Problem.** Exact classification of Chebyshev arithmetic dynamics: the n-th iterate satisfies T<sub>d</sub><sup>n</sup> = T<sub>d<sup>n</sup></sub>, the preperiodic points of T<sub>d</sub> are precisely x = ζ + ζ<sup>-1</sup> for roots of unity ζ, and T<sub>d</sub> commutes with T<sub>m</sub> for every m ≥ 1.

**How the definition helps.** Because π(z) = z + z<sup>-1</sup> intertwines z ↦ z<sup>d</sup> with T<sub>d</sub>, every dynamical property of T<sub>d</sub> pulls back to elementary multiplication of exponents on 𝔾<sub>m</sub> (our own). In particular, a point is preperiodic for T<sub>d</sub> if and only if its preimage z is preperiodic for z ↦ z<sup>d</sup>, i.e., a root of unity (our own).

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “The Chebyshev polynomials of the first kind Tn are defined by Tn(cos⁡θ)=cos⁡(nθ).”

**Sources:**

- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)
- J. F. Ritt, Permutable rational functions, Trans. Amer. Math. Soc. 25 (1923) 399–448

### Primitive prime divisors force arithmetic orbits to spawn new primes continually

**Remember:** Factoring a<sup>n</sup> − b<sup>n</sup> into cyclotomic polynomials Φ<sub>d</sub>(a, b) guarantees a brand-new prime divisor for every n &gt; 6.

*Rules out counterexamples.* Rank \#6130. MSC 37P15 (Dynamical systems over global ground fields), 11A41, 37P35. arXiv math.NT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A prime p is a primitive prime divisor of the n-th term of a sequence (u<sub>n</sub>) (such as u<sub>n</sub> = a<sup>n</sup> − b<sup>n</sup> or a dynamical orbit φ<sup>n</sup>(P) − P) if p divides u<sub>n</sub> and p does not divide u<sub>k</sub> for any 1 ≤ k &lt; n.

**Problem.** Bang–Zsigmondy theorem (and dynamical Ingram–Silverman analogues): for coprime integers a &gt; b &gt; 0 and every n &gt; 6, a<sup>n</sup> − b<sup>n</sup> has at least one primitive prime divisor, forcing orbit prime supports to grow without bound.

**How the definition helps.** Factoring a<sup>n</sup> − b<sup>n</sup> = ∏<sub>d∣n</sub> Φ<sub>d</sub>(a, b) isolates the new factor Φ<sub>n</sub>(a, b) whose gcd with earlier terms divides at most the largest prime factor of n (our own). Elementary size bounds show \|Φ<sub>n</sub>(a, b)\| strictly beats that tiny gcd for all n &gt; 6, leaving a genuine new prime divisor (our own).

**Wikipedia:** [Zsigmondy's theorem](https://en.wikipedia.org/wiki/Zsigmondy%27s_theorem). It says: “Zsigmondy's theorem, named after Karl Zsigmondy, states that if a&gt;b&gt;0 are coprime integers, then for any integer n≥1, there is a prime number p (called a primitive prime divisor) that divides an−bn and does not divide ak−bk for any positive integer k&lt;n”

**Sources:**

- K. Zsigmondy, Zur Theorie der Potenzreste, Monatsh. Math. Phys. 3 (1892) 265–284
- P. Ingram and J. H. Silverman, Primitive divisors in arithmetic dynamics, Math. Proc. Cambridge Philos. Soc. 146 (2009) 289–302

### Ergodicity makes time averages equal space averages

**Remember:** Forcing invariant sets to have measure 0 or 1 makes invariant functions constant, pinning Birkhoff limits to means.

*Makes the theorem clean to state or prove.* Rank \#352. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30, 28D05. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A measure-preserving map T of a probability space is ergodic if it cannot be split: every invariant measurable set has measure 0 or 1. Equivalently, every invariant integrable function is constant almost everywhere (our own).

**Problem.** For any integrable f on an ergodic probability system, its orbit averages converge almost everywhere to its integral.

**How the definition helps.** Birkhoff's theorem gives an almost-everywhere limit of the orbit averages that is invariant and has the same integral as f (our own). Ergodicity makes that limit constant, so it equals the integral of f.

**Wikipedia:** [Ergodic theory](https://en.wikipedia.org/wiki/Ergodic_theory), [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “In general the time average and space average may be different. But if the transformation is ergodic, and the measure is invariant, then the time average is equal to the space average almost everywhere.”

**Sources:**

- [Birkhoff, G. D. (1931). Proof of the ergodic theorem. Proceedings of the National Academy of Sciences 17, 656–660.](https://doi.org/10.1073/pnas.17.2.656)

### Kolmogorov–Sinai entropy is an isomorphism invariant by its definition

**Remember:** Taking the supremum of Shannon rates over all finite partitions makes Kolmogorov–Sinai entropy an invariant.

*True by definition.* Rank \#1440. MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 28D20. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kolmogorov–Sinai entropy of a measure-preserving map T is the supremum, over all finite measurable partitions Q, of the entropy rate of Q. The entropy rate of Q is limₙ Hₙ/n, where Hₙ is the Shannon entropy of the first n labels of Q along an orbit.

**Problem.** The Bernoulli shifts on two and on three equally likely symbols are not isomorphic, because their Kolmogorov–Sinai entropies are log 2 and log 3.

**How the definition helps.** An isomorphism carries each finite partition to one whose label sequences have the same probabilities, so it preserves the supremum (our own). Sinai’s generator theorem lets us compute with the coordinate partition of each shift. There each sequence of n labels has probability k⁻ⁿ, which gives Hₙ = n log k and rate log k.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “where the supremum is taken over all finite measurable partitions. A theorem of Yakov Sinai in 1959 shows that the supremum is actually obtained on partitions that are generators.”

**Sources:**

- [Ya. G. Sinai, On the notion of entropy of a dynamical system, Doklady Akademii Nauk SSSR 124 (1959) 768–771; English version in Ya. G. Sinai, Selecta I, Springer (2010)](https://doi.org/10.1007/978-0-387-87870-6_1)
- [D. Ornstein, Bernoulli shifts with the same entropy are isomorphic, Advances in Mathematics 4 (1970) 337–352](https://doi.org/10.1016/0001-8708(70)90029-0)

### Koopman averages converge to projections

**Remember:** Lifting T to the L² isometry Uf = f ∘ T makes orbit averages converge to the invariant-subspace projection.

*Makes the theorem clean to state or prove.* Rank \#703. MSC 37A30 (Ergodic theorems, spectral theory, Markov operators). arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Koopman operator U of a map T sends a function f to f ∘ T. The n-th orbit average of f is the average of f, Uf, …, Uⁿ⁻¹f.

**Problem.** Suppose T preserves a probability measure and f is square-integrable. The orbit averages of f converge in mean square to its orthogonal projection onto the fixed functions.

**How the definition helps.** When T preserves the measure, U preserves the mean-square norm, so the orbit average is the average of the first n powers of a norm-preserving operator (our own). Von Neumann's mean ergodic theorem says such averages converge to the projection onto the fixed functions, those with f ∘ T = f.

**nLab:** [Koopman operator](https://ncatlab.org/nlab/show/Koopman+operator). It says: “The Koopman operator Cφ of a morphism φ is defined by pre-composing with φ.”

**Paper or page:** [Mean Ergodic Theorem](https://proofwiki.org/wiki/Mean_Ergodic_Theorem). It says: “converges in the L²-norm”

**Sources:**

- [John von Neumann, Proof of the Quasi-Ergodic Hypothesis (1932)](https://doi.org/10.1073/pnas.18.1.70)

### Orbit averages give invariant probabilities

**Remember:** Pushing an n-step orbit average forward cancels all but two 1/n endpoints, making any weak limit invariant.

*True by definition.* Rank \#5793. MSC 37A05 (Dynamical aspects of measure-preserving transformations). arXiv math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a continuous map F of a nonempty compact metric space, the n-th orbit average of x puts mass 1/n on each of the first n orbit points, counting repeats. A sequence of measures converges weakly when their integrals of every continuous function converge.

**Problem.** For every point x, at least one subsequence of the orbit averages of x converges weakly to a probability measure. Every such limit is invariant, meaning that applying F preserves its probabilities.

**How the definition helps.** Pushing the n-th orbit average forward by F moves mass 1/n from the first orbit point to the next new orbit point (our own). So its integral of a continuous function φ changes by at most 2 max\|φ\|/n, which tends to zero. Continuity of F carries this to any weak limit, so the limit is invariant. Weak compactness of probability measures on the compact space gives a convergent subsequence.

**Wikipedia:** [Krylov–Bogolyubov theorem](https://en.wikipedia.org/wiki/Krylov%E2%80%93Bogolyubov_theorem). It says: “Then F admits an invariant Borel probability measure.”

**Sources:** none listed.

### The asymptotic equipartition property turns entropy into local orbit decay

**Remember:** For an ergodic partition, −(1/n) log μ(P<sub>n</sub>(x)) converges a.e. to h(T, P), concentrating measure on \~e<sup>nh</sup> typical cylinders.

*Makes the theorem clean to state or prove.* Rank \#6282. MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 94A17. arXiv math.DS, math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finite measurable partition P of a probability-preserving system (X, μ, T), the n-cylinder P<sub>n</sub>(x) is the set of points sharing the same first n partition labels as x, and −(1/n) log μ(P<sub>n</sub>(x)) is its local information rate.

**Problem.** By the Shannon–McMillan–Breiman theorem (asymptotic equipartition property), if T is ergodic then −(1/n) log μ(P<sub>n</sub>(x)) converges almost everywhere and in L¹ to the partition entropy h(T, P).

**How the definition helps.** Expressing −log μ(P<sub>n</sub>(x)) as a telescoping sum of conditional information terms turns cylinder decay into an ergodic average of converging martingale terms (our own). Controlling the maximal conditional information via Doob's martingale theorem supplies the pointwise limit (our own).

**Wikipedia:** [Asymptotic equipartition property](https://en.wikipedia.org/wiki/Asymptotic_equipartition_property). It says: “Roughly speaking, the theorem states that although there are many series of results that may be produced by a random process, the one actually produced is most probably from a loosely defined set of outcomes that all have approximately the same chance of being the one actually realized.”

**Sources:**

- L. Breiman, The individual ergodic theorem of information theory, Ann. Math. Stat. 28 (1957)
- T. M. Cover and J. A. Thomas, Elements of Information Theory (2006)

### The maximal ergodic inequality reduces Birkhoff's theorem to one estimate

**Remember:** Integrating f over {f\* &gt; λ} gives at least λ times its measure, making Birkhoff's proof five lines.

*Makes the theorem clean to state or prove.* Rank \#8212. MSC 37A30 (Ergodic theorems, spectral theory, Markov operators), 28D05. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a measure-preserving map T and f ∈ L¹(μ), the maximal ergodic function is f\*(x) = sup<sub>N≥1</sub> (1/N) ∑<sub>i=0</sub><sup>N−1</sup> f(Tⁱx), measuring the largest finite time average along the orbit of x.

**Problem.** For every real λ, the maximal ergodic theorem gives ∫\_{{f\* &gt; λ}} f dμ ≥ λ · μ({f\* &gt; λ}), which directly implies almost-everywhere convergence of time averages in Birkhoff's pointwise ergodic theorem.

**How the definition helps.** Applying the maximal inequality to both f − b and a − f shows that the set where liminf &lt; a &lt; b &lt; limsup has measure zero, proving Birkhoff's theorem once the maximal bound holds (our own). Garsia's telescoping trick proves the maximal inequality in four lines by comparing finite maxima M<sub>n</sub> and M<sub>n</sub> ∘ T (our own).

**Wikipedia:** [Maximal ergodic theorem](https://en.wikipedia.org/wiki/Maximal_ergodic_theorem). It says: “Then the maximal ergodic theorem states that ∫<sub>f\* &gt; λ</sub> f dμ ≥ λ · μ{f\* &gt; λ} for any λ ∈ ℝ. This theorem is used to prove the point-wise ergodic theorem.”

**Sources:**

- E. Hopf, The general temporally discrete Markoff process, J. Rational Mech. Anal. 3 (1954)
- A. M. Garsia, A simple proof of E. Hopf's maximal ergodic theorem, J. Math. Mech. 14 (1965)

### Rokhlin towers approximate any aperiodic system by a periodic shift

**Remember:** An aperiodic map admits a Rokhlin tower of n disjoint iterates covering 1 − ε of the space, mimicking a cyclic shift.

*Makes the theorem clean to state or prove.* Rank \#7608. MSC 37A05 (Dynamical aspects of measure-preserving transformations), 28D05. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Rokhlin tower of height n and error ε for an invertible measure-preserving map T is a measurable base set B whose iterates B, TB, …, T<sup>n−1</sup>B are pairwise disjoint and have union of measure at least 1 − ε. A transformation is aperiodic if its set of periodic points has measure zero.

**Problem.** For every aperiodic invertible measure-preserving transformation on a standard probability space, every integer n ≥ 1, and every ε &gt; 0, there exists a Rokhlin tower of height n covering measure at least 1 − ε.

**How the definition helps.** Splitting almost the whole space into n disjoint stacked levels lets you read T as stepping up one floor at a time, reducing coding and entropy constructions to finite combinatorial blocks (our own). The hard work is using aperiodicity to choose a small positive-measure base and building a Kakutani skyscraper whose high columns are cut into floors of height n (our own).

**Wikipedia:** [Rokhlin lemma](https://en.wikipedia.org/wiki/Rokhlin_lemma). It says: “It states that an aperiodic measure preserving dynamical system can be decomposed to an arbitrary high tower of measurable sets and a remainder of arbitrarily small measure.”

**Sources:**

- V. A. Rokhlin, A 'general' measure-preserving transformation is not mixing, Dokl. Akad. Nauk SSSR 60 (1948)
- P. Walters, An Introduction to Ergodic Theory (1982)

### Suspension flows lift discrete maps into continuous measure-preserving flows

**Remember:** Gluing (x, r(x)) to (f(x), 0) under a roof function turns any discrete map into a continuous suspension flow.

*Makes the theorem clean to state or prove.* Rank \#10681. MSC 37A10 (Dynamical systems involving one-parameter continuous families of measure-preserving transformations), 37C10, 28D10. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a map f on X and a positive roof function r: X → ℝ\_+, the suspension space identifies (x, r(x)) with (f(x), 0) on {(x, t) : 0 ≤ t ≤ r(x)}. The suspension flow moves vertically at unit speed (x, s) ↦ (x, s + t) modulo this gluing.

**Problem.** By the Ambrose–Kakutani theorem, every measurable aperiodic measure-preserving flow on a standard probability space is measurably isomorphic to a suspension flow over an invertible measure-preserving transformation.

**How the definition helps.** Representing a flow as vertical translation under a ceiling reduces invariant sets, ergodicity, and entropy of continuous flows directly to the base map and roof function (our own). The hard work in Ambrose–Kakutani is constructing a measurable cross-section hit by almost every orbit with bounded-below return times (our own).

**Wikipedia:** [Suspension (dynamical systems)](https://en.wikipedia.org/wiki/Suspension_%28dynamical_systems%29). It says: “Suspension is a construction passing from a map to a flow.”

**Sources:**

- W. Ambrose and S. Kakutani, Structure and continuity of measurable flows, Duke Math. J. 9 (1942)
- I. P. Cornfeld, S. V. Fomin, and Ya. G. Sinai, Ergodic Theory (1982)

### Standard probability spaces guarantee measurable factor disintegrations

**Remember:** A standard probability space is isomorphic mod 0 to an interval plus atoms, guaranteeing conditional measure fibers.

*Rules out counterexamples.* Rank \#2459. MSC 37A05 (Dynamical aspects of measure-preserving transformations), 28A35. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A standard probability space (Lebesgue–Rokhlin space) is a complete probability space isomorphic modulo null sets to a disjoint union of an interval with Lebesgue measure and at most countably many point masses.

**Problem.** On a standard probability space, every measurable partition or factor map admits an essentially unique measurable disintegration into conditional probability measures on fibers, and ergodic decomposition holds.

**How the definition helps.** Reducing all spaces mod 0 to the unit interval and atoms rules out non-separable or non-Borel measure pathologies that block regular conditional probabilities (our own). Rokhlin's classification theorem proves every complete separable metric space with a Borel probability measure is standard (our own).

**Wikipedia:** [Standard probability space](https://en.wikipedia.org/wiki/Standard_probability_space). It says: “Informally, it is a probability space consisting of an interval and/or a finite or countable number of atoms.”

**Sources:**

- V. A. Rokhlin, On the fundamental ideas of measure theory, Mat. Sb. 25 (1949)
- M. Einsiedler and T. Ward, Ergodic Theory with a View towards Number Theory (2011)

### The partition supremum makes entropy decrease under factor maps

**Remember:** Defining h(T) as the supremum over finite partitions lets factor pullbacks embed every lower rate into T.

*True by definition.* Rank \#8732. MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 28D20. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The entropy h(T) of a probability-preserving map T is the supremum, over all finite measurable partitions Q, of the rate h(T,Q) = limₙ Hₙ/n. Here Hₙ is the Shannon entropy of the first n labels of Q along an orbit.

**Problem.** Let T and S preserve probability measures. If a measure-preserving map π from T’s space to S’s satisfies π∘T = S∘π, then h(S) ≤ h(T).

**How the definition helps.** Each partition for S pulls back through π to one for T with the same rate, so each value in the supremum for S appears for T (our own). The rates agree because π preserves measure and π∘T = S∘π, so the two label sequences have the same law. A formula with one generating partition hides this, because a generator upstairs need not give one downstairs.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “where the supremum is taken over all finite measurable partitions. A theorem of Yakov Sinai in 1959 shows that the supremum is actually obtained on partitions that are generators.”

**Sources:** none listed.

### The invariant-function definition makes ergodic eigenspaces one-dimensional

**Remember:** Ergodicity forces invariant L² functions to be constant, so eigenfunction ratios are constant and eigenspaces 1D.

*True by definition.* Rank \#8670. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A probability-preserving map T is ergodic if every square-integrable function unchanged by T is constant almost everywhere, or equivalently if invariant sets have measure 0 or 1. An eigenfunction is a nonzero square-integrable complex function f with f∘T = λf almost everywhere.

**Problem.** For an ergodic map, every eigenfunction has constant absolute value almost everywhere. Each eigenvalue has a one-dimensional eigenspace, and the eigenvalues form a subgroup of the unit circle.

**How the definition helps.** Absolute values and quotients of eigenfunctions are invariant functions, hence constant (our own). Since T preserves the norm, \|λ\| = 1 and \|f\| is invariant, and if g has the same eigenvalue, then g/f is invariant. Products and conjugates of eigenfunctions give products and inverses of eigenvalues.

**Paper or page:** [Characterization of Ergodicity in terms of Koopman Operator](https://proofwiki.org/wiki/Characterization_of_Ergodicity_in_terms_of_Koopman_Operator). It says: “(5): For all f ∈ L² μ: if U<sub>T</sub> f = f for μ-a.e., then f is constant μ-a.e.”

**Sources:** none listed.

### Trivial tail σ-algebras make K-systems mix of all orders with positive entropy

**Remember:** A K-automorphism has a generating sub-σ-algebra whose remote past is trivial, forcing all-order mixing and positive entropy.

*True by definition.* Rank \#10912. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A35. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An invertible measure-preserving transformation T on a standard probability space is a Kolmogorov automorphism (K-system) if there is a sub-σ-algebra 𝒜 with T⁻¹𝒜 ⊂ 𝒜, ⋁<sub>n</sub> Tⁿ𝒜 = ℬ, and trivial tail ⋂<sub>n</sub> T⁻ⁿ𝒜 = {∅, X} mod 0.

**Problem.** Every K-system is mixing of all orders, has countable Lebesgue spectrum on L²<sub>0</sub>, and has strictly positive Kolmogorov–Sinai entropy on every nontrivial factor.

**How the definition helps.** Because the distant past ⋂<sub>n</sub> T⁻ⁿ𝒜 carries zero information, conditional expectations of any future event given the remote past collapse to its unconditional measure, yielding all-order mixing and positive Pinsker-free entropy directly (our own). Showing that K-systems strictly contain Bernoulli shifts was Ornstein's breakthrough (1973) (our own).

**Wikipedia:** [Kolmogorov automorphism](https://en.wikipedia.org/wiki/Kolmogorov_automorphism). It says: “In mathematics, a Kolmogorov automorphism, K-automorphism, K-shift or K-system is an invertible, measure-preserving automorphism defined on a standard probability space that obeys Kolmogorov's zero–one law.”

**Sources:**

- A. N. Kolmogorov, A new metric invariant of transient dynamical systems and automorphisms in Lebesgue spaces, Dokl. Akad. Nauk SSSR 119 (1958)
- P. Walters, An Introduction to Ergodic Theory (1982)

### Wiener's lemma links continuous spectral measures directly to weak mixing

**Remember:** Cesàro averages of \|μ̂(n)\|² equal the sum of squared atom masses, so continuous spectral measures vanish on average.

*Makes the theorem clean to state or prove.* Rank \#7081. MSC 37A46 (Relations between ergodic theory and harmonic analysis), 37A25, 42A38. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite Borel measure μ on the circle 𝕋, its Fourier–Stieltjes coefficients are μ̂(n) = ∫\_𝕋 z⁻ⁿ dμ(z). The measure μ is continuous (atomless) if μ({z}) = 0 for every point z ∈ 𝕋.

**Problem.** Wiener's lemma states that lim<sub>N→∞</sub> (1/(2N+1)) ∑<sub>n=−N</sub><sup>N</sup> \|μ̂(n)\|² = ∑<sub>j</sub> \|μ({z<sub>j</sub>})\|². Consequently, a measure-preserving system is weakly mixing if and only if every spectral measure on L²<sub>0</sub> is continuous.

**How the definition helps.** Applying Wiener's identity to the spectral measure σ<sub>f</sub> of f ∈ L²<sub>0</sub> immediately equates Cesàro decay of \|⟨Uⁿf, f⟩\|² (weak mixing) with the absence of point masses (no nonconstant eigenfunctions) (our own). Proving Wiener's identity expands \|μ̂(n)\|² via Fubini's theorem and bounded convergence of the Dirichlet average on 𝕋 × 𝕋 (our own).

**Wikipedia:** [Wiener's lemma](https://en.wikipedia.org/wiki/Wiener%27s_lemma). It says: “In mathematics, Wiener's lemma is a well-known identity which relates the asymptotic behaviour of the Fourier coefficients of a Borel measure on the circle to its discrete part.”

**Sources:**

- Y. Katznelson, An Introduction to Harmonic Analysis (2004)
- M. Einsiedler and T. Ward, Ergodic Theory with a View towards Number Theory (2011)

### Ergodic measures are extreme points, so every compact system has one

**Remember:** Ergodic measures are extreme points of the compact convex invariant-measure simplex, so Krein–Milman gives one.

*Makes the theorem clean to state or prove.* Rank \#2656. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A05, 28D05. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An invariant probability measure is ergodic if every invariant set has measure 0 or 1. Equivalently, it is an extreme point, a corner, of the convex set of invariant probabilities: it is not a proper average of two different invariant measures.

**Problem.** Every continuous self-map of a nonempty compact metric space has an ergodic invariant Borel probability measure. Every invariant Borel probability measure is an average of ergodic ones.

**How the definition helps.** Since ergodic measures are the extreme points, convex geometry gives both results (our own). The invariant probabilities form a nonempty compact convex metrizable set, by Krylov–Bogolyubov and weak compactness. Krein–Milman gives an extreme point, and Choquet's theorem writes every invariant probability as an average of extreme points.

**Wikipedia:** [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “a measure is ergodic for T if and only if it is an extreme point of this convex set.”

**Sources:**

- [N. Krylov, N. Bogolyubov, La théorie générale de la mesure dans son application à l'étude des systèmes dynamiques de la mécanique non linéaire, Annals of Mathematics 38 (1937) 65–113](https://doi.org/10.2307/1968511)

### Continuous-time ergodicity reduces geodesic and horocycle flows to group actions

**Remember:** An ergodic one-parameter flow has only null or full invariant sets, letting Lie-group actions decide time averages.

*Makes the theorem clean to state or prove.* Rank \#10851. MSC 37A10 (Dynamical systems involving one-parameter continuous families of measure-preserving transformations), 37D40. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A measure-preserving flow Φ<sub>t</sub> (t ∈ ℝ) on a probability space is ergodic if every measurable set invariant under all Φ<sub>t</sub> has measure 0 or 1. On a hyperbolic surface quotient Γ∖PSL(2, ℝ), diagonal and unipotent subgroups act as geodesic and horocycle flows.

**Problem.** For an ergodic measure-preserving flow, time-integral averages (1/T) ∫<sub>0</sub><sup>T</sup> f(Φ<sub>t</sub> x) dt converge almost everywhere to ∫ f dμ, and both the geodesic and horocycle flows on finite-area hyperbolic surfaces are ergodic.

**How the definition helps.** Casting geometric flows as one-parameter subgroup actions on homogeneous spaces turns invariant sets into subgroup-invariant functions, which unitary representation theory forces to be constant (our own). Proving ergodicity for specific flows uses either the Hopf argument or Mautner's phenomenon for PSL(2, ℝ) (our own).

**Wikipedia:** [Ergodic flow](https://en.wikipedia.org/wiki/Ergodic_flow). It says: “The Ambrose-Kakutani theorem expresses every ergodic flow as the flow built from an invertible ergodic transformation on a measure space using a ceiling function.”

**Sources:**

- M. Einsiedler and T. Ward, Ergodic Theory with a View towards Number Theory (2011)
- G. A. Margulis, Discrete Subgroups of Semisimple Lie Groups (1991)

### The ergodic-product definition makes weak mixing closed under products

**Remember:** T is weakly mixing if T × R is ergodic for every ergodic R, so regrouping products closes it under products.

*True by definition.* Rank \#11112. MSC 37A25 (Ergodicity, mixing, rates of mixing). arXiv math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A probability-preserving map T is weakly mixing if it keeps every ergodic system ergodic. That is, T × R, with the product measure, is ergodic for every ergodic probability-preserving map R.

**Problem.** The product of two weakly mixing probability systems is weakly mixing.

**How the definition helps.** Regrouping products lets the defining test apply twice (our own). For ergodic R, S × R is ergodic because S is weakly mixing, so T × (S × R) is ergodic because T is. Regrouping gives (T × S) × R, as required.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Proposition. A dynamical system (X, μ, T) is weakly mixing if and only if, for any ergodic dynamical system (Y, ν, S), the system (X × Y, μ ⊗ ν, T × S) is also ergodic.”

**Sources:** none listed.

### The Gauss invariant density yields continued-fraction laws via Birkhoff's theorem

**Remember:** The Gauss map h(x) = {1/x} preserves dx / ((1+x) ln 2), turning Khinchin's digit frequencies into Birkhoff averages.

*True by definition.* Rank \#8185. MSC 37A44 (Relations between ergodic theory and number theory), 11K50. arXiv math.DS, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Gauss map h(x) = 1/x − ⌊1/x⌋ on (0, 1) shifts the regular continued-fraction digits of x. Its Gauss measure has explicit smooth density ρ(x) = 1 / ((1 + x) ln 2).

**Problem.** Because the Gauss measure is invariant and ergodic for h, for almost every real x the continued-fraction digit k occurs with asymptotic frequency log<sub>2</sub>(1 + 1/(k(k+2))) (the Gauss–Kuzmin distribution), and the geometric mean of digits equals Khinchin's constant.

**How the definition helps.** Finding the explicit fixed point ρ(x) = 1/((1+x) ln 2) of the Gauss–Kuzmin–Wirsing transfer operator immediately puts continued fractions inside Birkhoff's ergodic theorem, where digit frequencies are integrals of ρ over (1/(k+1), 1/k\] (our own). Proving ergodicity and exponential decay of correlations uses distortion bounds on inverse branches (our own).

**Wikipedia:** [Gauss–Kuzmin–Wirsing operator](https://en.wikipedia.org/wiki/Gauss%E2%80%93Kuzmin%E2%80%93Wirsing_operator). It says: “it has the fixed point ρ(x) = 1 / (ln 2 (1 + x)), unique up to scaling, which is the density of the measure invariant under the Gauss map.”

**Sources:**

- A. Ya. Khinchin, Continued Fractions (1964)
- M. Einsiedler and T. Ward, Ergodic Theory with a View towards Number Theory (2011)

### Unique ergodicity forces uniform averages

**Remember:** With a unique invariant probability on a compact space, every orbit-average subsequence converges to that mean.

*Rules out counterexamples.* Rank \#4148. MSC 37A30 (Ergodic theorems, spectral theory, Markov operators), 37A25. arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map of a compact metric space is uniquely ergodic if exactly one Borel probability measure stays unchanged under the map.

**Problem.** For a uniquely ergodic continuous map of a compact metric space, orbit averages of continuous functions converge uniformly to their integrals against the invariant measure.

**How the definition helps.** Every weak limit of orbit-visit measures is invariant, so unique ergodicity makes it the one invariant measure (our own). If convergence were not uniform, longer and longer orbit segments would have averages missing the integral by a fixed amount (our own). A weak limit of their visit measures is invariant but gives a different integral, a contradiction. The identity on two points has two orbits with different averages, so uniqueness is needed (our own).

**nLab:** [ergodicity](https://ncatlab.org/nlab/show/ergodicity). It says: “There is a unique invariant probability measure”

**Paper or page:** [Equidistribution in 2-Nilpotent Polish Groups and triple restricted sumsets](https://arxiv.org/abs/2504.07865v2). It says: “is uniquely ergodic with unique invariant measure μₓ if and only if for every continuous function f ∈ C(X)”

**Sources:** none listed.

### The function definition makes strong mixing an operator invariant

**Remember:** Defining strong mixing as ⟨Uⁿf, g⟩ → 0 on mean-zero L² makes it an immediate Koopman spectral invariant.

*True by definition.* Rank \#11941. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A probability-preserving map T is strongly mixing if μ(A ∩ T⁻ⁿB) tends to μ(A)μ(B) for all measurable sets A and B. With the Koopman operator U, which sends f to f∘T, this says ⟨Uⁿf, g⟩ tends to zero for all square-integrable f and g of mean zero.

**Problem.** Suppose an inner-product-preserving linear bijection intertwines the Koopman operators of two probability-preserving maps. Then both maps are strongly mixing or neither is.

**How the definition helps.** The criterion uses only inner products and the constant functions, so an intertwining unitary preserves it once it maps constants to constants (our own). Mixing makes the constants the only fixed functions, and intertwining maps fixed functions onto fixed functions. So the unitary maps constants to constants and mean-zero functions to mean-zero functions, and its inverse gives the converse.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “is strongly mixing if, for any function f ∈ L²(X, μ), the sequence (f \\circ T<sup>n</sup>)<sub>n \\ge 0</sub> converges weakly to \\int<sub>X</sub> f \\, d \\mu”

**Sources:** none listed.

### Independent coordinates make Bernoulli shifts mix

**Remember:** In a Bernoulli shift, shifting a finite cylinder far enough makes its coordinates independent of any other.

*True by definition.* Rank \#8176. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A50. arXiv math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Bernoulli shift moves each coordinate of a sequence one place, under the measure that makes all coordinates independent with the same distribution. So events that depend on disjoint sets of coordinates are exactly independent.

**Problem.** A Bernoulli shift is mixing of every finite order (our own). That is, the probability of a joint occurrence tends to the product of the separate probabilities as the time gaps grow.

**How the definition helps.** Events on disjoint sets of coordinates are independent, and far shifts make finite sets of coordinates disjoint. So approximate each event by one that depends on finitely many coordinates (our own). Shifted far apart, these events use disjoint coordinates, so their joint probability factors, up to the approximation errors (our own).

**Wikipedia:** [Ergodicity](https://en.wikipedia.org/wiki/Ergodicity). It says: “Bernoulli shifts are mixing”

**Sources:** none listed.

### Defining generators by symbolic names makes the system a shift

**Remember:** A forward generator gives a.e. points distinct itinerary names, turning the transformation directly into a shift.

*True by definition. Confidence: medium.* Rank \#11511. MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A finite measurable partition Q is a forward generator for a map T when, on a set of full measure, distinct points have distinct symbolic names. The name of x lists which pieces contain x, Tx, T²x, and so on.

**Problem.** Consider a probability-preserving map on a standard Borel space with a forward generator of k pieces. Up to null sets, it is isomorphic to the one-sided k-symbol shift carrying the law of the names.

**How the definition helps.** The naming map is one-to-one on a set of full measure, and the name of Tx is the name of x with its first symbol dropped. So the naming map is the isomorphism once it has a measurable inverse (our own). The Lusin–Souslin theorem gives that inverse on an invariant Borel set of full measure, because a one-to-one Borel map has a Borel image and a Borel inverse.

**Wikipedia:** [Measure-preserving dynamical system](https://en.wikipedia.org/wiki/Measure-preserving_dynamical_system). It says: “A partition Q is called a generator or generating partition if μ-almost every point x has a unique symbolic name.”

**Sources:** none listed.

### An ergodic square rules out nonconstant eigenfunctions

**Remember:** Weak mixing means T × T is ergodic, forcing f(x)conj(f(y)) to be constant and ruling out eigenfunctions.

*True by definition.* Rank \#12263. MSC 37A25 (Ergodicity, mixing, rates of mixing), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An invertible probability-preserving map T is weakly mixing if its square T × T is ergodic, meaning every invariant set has measure 0 or 1. An eigenfunction of T is a nonzero square-integrable f with f∘T = λf for a complex number λ.

**Problem.** If T is weakly mixing, then every eigenfunction of T is constant almost everywhere.

**How the definition helps.** For an eigenfunction f, the function f(x) times the conjugate of f(y) is unchanged by T × T, since \|λ\| = 1 (our own). Ergodicity of the square makes this function constant almost everywhere (our own). Fixing y with f(y) ≠ 0 shows that f is constant.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Proposition. A dynamical system (X, μ, T) is weakly mixing if and only if (X², μ ⊗ μ, T × T) is also ergodic.”

**Sources:** none listed.

### Wandering sets split nonsingular systems into conservative and dissipative parts

**Remember:** Collecting maximal measurable wandering sets splits any nonsingular map into conservative and dissipative parts.

*True by definition.* Rank \#12814. MSC 37A40 (Nonsingular (and infinite-measure preserving) transformations). arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a nonsingular invertible map T (preserving null sets) on a σ-finite space (X, μ), a measurable set W is wandering if its iterates {Tⁿ(W)}<sub>n ∈ ℤ</sub> are pairwise disjoint. The dissipative part D is the maximal union of orbits of wandering sets, and the conservative part is C = X ∖ D.

**Problem.** Hopf decomposition: every nonsingular transformation canonically splits X into disjoint invariant sets C ⊔ D such that T\|<sub>C</sub> has no positive-measure wandering set (hence satisfies Poincaré recurrence) while D is swept out by a single wandering set.

**How the definition helps.** By exhaustion on a σ-finite space, taking a maximal countable disjoint family of positive-measure wandering sets produces a single wandering set W whose orbit is D (our own). Its complement C contains no positive-measure wandering set by maximality, making recurrence on C automatic (our own).

**Wikipedia:** [Hopf decomposition](https://en.wikipedia.org/wiki/Hopf_decomposition). It says: “Up to null sets, X can be written as a disjoint union C ∐ D of T-invariant sets where the action of T on C is conservative and the action of T on D is dissipative.”

**Sources:**

- E. Hopf, Ergodentheorie (1937)
- J. Aaronson, An Introduction to Infinite Ergodic Theory (1997)

### Cohomologous cocycles give conjugate extensions

**Remember:** When cocycles differ by u ∘ T − u, adding u(x) directly conjugates their skew-product extensions.

*True by definition.* Rank \#11772. MSC 37A20 (Algebraic ergodic theory, cocycles, orbit equivalence, ergodic equivalence relations). arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A cocycle over a measure-preserving map T adds a measurable increment a(x), in a compact abelian group, each time the base point x advances. Increments a and b are cohomologous if b(x) − a(x) = u(Tx) − u(x) almost everywhere for some measurable group-valued u.

**Problem.** A skew product advances the base point and adds its increment to a group coordinate. Over an invertible probability-preserving map, cohomologous increments give isomorphic skew products with uniform probability on the group.

**How the definition helps.** The map (x, g) ↦ (x, g + u(x)) carries one skew product to the other, by the defining equation (our own). Its inverse subtracts u(x), and translation preserves uniform probability on the group. Finding such a u for given increments is the hard part.

**Paper or page:** [Khintchine-type double recurrence in abelian groups](https://arxiv.org/abs/2307.04698v2). It says: “Then $\\mathbf{X}\\times <sub>\\sigma </sub> H\\cong \\mathbf{X}\\times <sub>\\tau </sub> H$.”

**Sources:** none listed.

### Defining topological entropy by open covers makes it a conjugacy invariant

**Remember:** Taking the supremum of cover growth over all finite open covers makes topological entropy conjugacy-invariant.

*True by definition.* Rank \#1863. MSC 37B40 (Topological entropy), 54C70, 54H15. arXiv math.DS, math.GN. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite open cover C of a compact space X, H(C) is the logarithm of the fewest members of C that cover X. The topological entropy of a continuous map f of X is the supremum over all C of limₙ H(Cₙ)/n. Here Cₙ is the join of C, f⁻¹C, …, f⁻⁽ⁿ⁻¹⁾C, the cover by all intersections of one member from each.

**Problem.** Topologically conjugate maps of compact spaces have the same topological entropy.

**How the definition helps.** A conjugating homeomorphism carries open covers to open covers and joins to joins, so it preserves every term and the supremum. The metric definition of Bowen and Dinaburg needs a separate proof that every compatible metric gives the same value (our own).

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy). It says: “Topological entropy is an invariant of topological dynamical systems, meaning that it is preserved by topological conjugacy.”

**Sources:**

- [R. L. Adler, A. G. Konheim, M. H. McAndrew, Topological entropy, Transactions of the American Mathematical Society 114 (1965) 309–319](https://doi.org/10.1090/S0002-9947-1965-0175106-9)

### Chain recurrence splits every compact flow into recurrent and gradient-like parts

**Remember:** Allowing tiny ε-jumps defines chain recurrence, yielding a Lyapunov function strictly decreasing off it.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7461. MSC 37B20 (Notions of recurrence and recurrent behavior in topological dynamical systems), 37B35. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A point x of a flow is chain recurrent if, for every ε &gt; 0, it returns to itself when jumps shorter than ε are allowed. That is, there are points x = x₀, x₁, …, xₙ = x with n ≥ 1. For each i &lt; n, the orbit of xᵢ comes within ε of xᵢ₊₁ at some time t ≥ 1.

**Problem.** Every continuous flow on a compact metric space has a continuous real function that strictly decreases along each orbit outside the set of chain recurrent points. The function is constant along each orbit of chain recurrent points (our own).

**How the definition helps.** A point outside the chain-recurrent set cannot come back even with small jumps, so a function can decrease along its orbit (our own). The chain-recurrent set is closed and invariant, which the set of ordinary recurrent points need not be, so the split is clean (our own). Conley built the function from the attractor–repeller pairs of the flow (our own).

**Wikipedia:** [Conley's fundamental theorem of dynamical systems](https://en.wikipedia.org/wiki/Conley%27s_fundamental_theorem_of_dynamical_systems). It says: “every flow of a dynamical system with compact phase portrait admits a decomposition into a chain-recurrent part and a gradient-like flow part.”

**Sources:**

- [C. Conley, Isolated Invariant Sets and the Morse Index, CBMS Regional Conference Series in Mathematics 38, American Mathematical Society (1978)](https://doi.org/10.1090/cbms/038)

### Shift-commuting continuity characterizes cellular automata as local block rules

**Remember:** Compactness turns any continuous shift-commuting map on a shift space into a finite-radius sliding block rule.

*True by definition.* Rank \#8217. MSC 37B15 (Dynamical aspects of cellular automata), 37B10, 68Q80. arXiv math.DS, nlin.CG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sliding block code (cellular automaton) updates each lattice coordinate using a single local rule depending only on a finite window of neighboring symbols. A morphism of shift spaces is a continuous map commuting with the shift.

**Problem.** By the Curtis–Hedlund–Lyndon theorem, a self-map of a shift space is a cellular automaton if and only if it is continuous in the product topology and commutes with the shift.

**How the definition helps.** In the compact Cantor product topology, continuity of the 0-th output coordinate makes it locally constant, hence determined by a finite window around 0; shift-commutation then applies the exact same local rule at every site (our own). Extending this from ℤ to arbitrary discrete groups works identically by Tychonoff compactness (our own).

**Wikipedia:** [Curtis–Hedlund–Lyndon theorem](https://en.wikipedia.org/wiki/Curtis%E2%80%93Hedlund%E2%80%93Lyndon_theorem). It says: “The theorem states that a function from a shift space to itself represents the transition function of a one-dimensional cellular automaton if and only if it is continuous (with respect to the Cantor topology) and equivariant (with respect to the shift map).”

**Sources:**

- G. A. Hedlund, Endomorphisms and automorphisms of the shift dynamical system, Math. Syst. Theory 3 (1969)
- T. Ceccherini-Silberstein and M. Coornaert, Cellular Automata and Groups (2010)

### Wang tiles turn 2D shifts of finite type into an undecidable domino problem

**Remember:** Color-matched square Wang tiles are 2D shifts of finite type, letting Turing tapes prove emptiness undecidable (Berger).

*Makes the theorem clean to state or prove.* Rank \#6116. MSC 37B51 (Multidimensional shifts of finite type), 03D35, 37B10. arXiv math.DS, cs.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Wang tileset is a finite set of unit squares with colored edges that must be placed on ℤ² without rotation so adjacent edges share the same color; valid tilings form a nearest-neighbor ℤ² shift of finite type.

**Problem.** By Berger's theorem, there is no algorithm deciding whether a given finite set of Wang tiles can tile the entire plane, and there exist finite Wang tilesets that tile ℤ² only aperiodically.

**How the definition helps.** Horizontal rows of Wang tiles directly encode successive tape configurations of a Turing machine, so a valid infinite tiling exists iff the machine never halts once an aperiodic hierarchical background enforces computation zones (our own). Unlike 1D SFTs where periodic points are dense, 2D SFTs can be nonempty with zero periodic points (our own).

**Wikipedia:** [Wang tile](https://en.wikipedia.org/wiki/Wang_tile). It says: “The basic question about a set of Wang tiles is whether it can tile the plane or not, i.e., whether an entire infinite plane can be filled this way.”

**Sources:**

- R. Berger, The undecidability of the domino problem, Mem. AMS 66 (1966)
- R. M. Robinson, Undecidability and nonperiodicity for tilings of the plane, Invent. Math. 12 (1971)

### Minimal word complexity p(n) = n + 1 characterizes Sturmian rotation codings

**Remember:** A binary sequence has factor complexity p(n) = n + 1 iff it codes an irrational circle rotation or square billiard line.

*True by definition.* Rank \#5080. MSC 37B52 (Tiling dynamics), 37B10, 68R15. arXiv math.DS, math.CO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For an infinite binary sequence w, its complexity function σ(n) counts distinct contiguous blocks of length n. The sequence w is Sturmian if σ(n) = n + 1 for every n ≥ 1, the lowest complexity possible for a non-eventually-periodic sequence.

**Problem.** By the Morse–Hedlund theorem, every sequence with σ(n) ≤ n for some n is eventually periodic, and a sequence is Sturmian if and only if it is the cutting sequence of a line of irrational slope (equivalently a coding of an irrational circle rotation).

**How the definition helps.** Having σ(n+1) − σ(n) = 1 means exactly one word of each length branches into two extensions, which forces balanced letter counts and identifies the shift with a two-interval partition of an irrational rotation (our own). Linking balanced combinatorial words back to irrational slopes uses continued fractions and Ostrowski numeration (our own).

**Wikipedia:** [Sturmian word](https://en.wikipedia.org/wiki/Sturmian_word). It says: “For an infinite sequence of symbols w, let σ(n) be the complexity function of w; i.e., σ(n) = the number of distinct contiguous subwords (factors) in w of length n. Then w is Sturmian if σ(n) = n + 1 for all n.”

**Sources:**

- M. Morse and G. A. Hedlund, Symbolic dynamics II. Sturmian trajectories, Amer. J. Math. 62 (1940)
- N. Pytheas Fogg, Substitutions in Dynamics, Arithmetics and Combinatorics (2002)

### Isolating neighborhoods make the Conley index invariant under continuation

**Remember:** Keeping Inv(N) strictly inside the interior of compact N ensures small flow perturbations preserve N and its Conley index.

*Rules out counterexamples.* Rank \#12242. MSC 37B30 (Index theory for dynamical systems, Morse-Conley indices), 37B35. arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact subset N of phase space is an isolating neighborhood for a flow if its maximal invariant subset Inv(N) = {x ∈ N : Φ<sub>t</sub>(x) ∈ N for all t ∈ ℝ} lies strictly in the interior of N. An invariant set S is isolated if S = Inv(N) for some isolating neighborhood N.

**Problem.** If N is an isolating neighborhood for a flow Φ, then N remains an isolating neighborhood for every sufficiently nearby flow Ψ, and the Conley index of Inv(N, Ψ) equals that of Inv(N, Φ).

**How the definition helps.** Because the boundary ∂N contains no complete trajectory in N, compactness gives a uniform finite exit time off ∂N that persists under small perturbations, locking the isolating neighborhood and its index pair homotopy type in place (our own). Constructing index pairs and proving independence of choice carries the topological work (our own).

**Wikipedia:** [Isolating neighborhood](https://en.wikipedia.org/wiki/Isolating_neighborhood). It says: “In the theory of dynamical systems, an isolating neighborhood is a compact set in the phase space of an invertible dynamical system with the property that any orbit contained entirely in the set belongs to its interior.”

**Sources:**

- C. Conley, Isolated Invariant Sets and the Morse Index, CBMS 38 (1978)
- K. Mischaikow and M. Mrozek, Conley Index, Handbook of Dynamical Systems Vol. 2 (2002)

### Syndetic return times characterize minimal sets and uniform recurrence

**Remember:** Bounded gaps (syndetic returns) for every neighborhood characterize minimal orbit closures.

*True by definition.* Rank \#11398. MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 37B20. arXiv math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A subset S ⊂ ℕ is syndetic if it has bounded gaps: finitely many backward shifts S − n cover ℕ. A point x of a topological dynamical system is uniformly recurrent if its return-time set {n : Tⁿx ∈ U} is syndetic for every neighborhood U of x.

**Problem.** On a compact metric space, a point x is uniformly recurrent if and only if its orbit closure is a minimal invariant set (Birkhoff's recurrence theorem).

**How the definition helps.** In a minimal set M, the backward iterates T⁻ⁿ(U) of any nonempty open set U cover M, so compactness extracts a finite subcover whose indices give the exact syndetic gap bound (our own). Conversely, bounded return gaps force any closed invariant subset of the orbit closure to hit every neighborhood of x, forcing minimality (our own).

**Wikipedia:** [Syndetic set](https://en.wikipedia.org/wiki/Syndetic_set). It says: “In mathematics, a syndetic set is a subset of the natural numbers having the property of "bounded gaps": that the sizes of the gaps in the sequence of natural numbers is bounded.”

**Sources:**

- H. Furstenberg, Recurrence in Ergodic Theory and Combinatorial Number Theory (1981)

### Pre-injectivity characterizes surjectivity of cellular automata via orphan patterns

**Remember:** A Garden of Eden configuration exists iff a finite orphan pattern exists, making surjectivity equivalent to pre-injectivity.

*Makes the theorem clean to state or prove.* Rank \#5134. MSC 37B15 (Dynamical aspects of cellular automata), 68Q80. arXiv math.DS, nlin.CG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Garden of Eden of a cellular automaton is a configuration with no predecessor, and an orphan is a finite pattern with no predecessor regardless of surrounding cells. An automaton is pre-injective if distinct configurations agreeing outside a finite set have distinct images.

**Problem.** By the Moore–Myhill Garden of Eden theorem, a cellular automaton on ℤᵈ is surjective (has no Garden of Eden) if and only if it is pre-injective.

**How the definition helps.** Compactness immediately equates missing global predecessors with finite orphan patterns; on amenable grids ℤᵈ, boundary-to-volume ratios vanish, so any finite collision (failing pre-injectivity) forces a pigeonhole deficit in large boxes and creates an orphan, and vice versa (our own). The equivalence fails on non-amenable groups like free groups (our own).

**Wikipedia:** [Garden of Eden (cellular automaton)](https://en.wikipedia.org/wiki/Garden_of_Eden_%28cellular_automaton%29). It says: “A configuration of the whole automaton is a Garden of Eden if and only if it contains an orphan.”

**Sources:**

- E. F. Moore, Machine models of self-reproduction, Proc. Symp. Appl. Math. 14 (1962)
- J. Myhill, The converse of Moore's Garden-of-Eden theorem, Proc. AMS 14 (1963)

### Inverse limits of circle wraps build the solenoid expanding attractor

**Remember:** Taking the inverse limit of z ↦ z² on S¹ turns a non-invertible circle map into a hyperbolic solenoid attractor.

*True by definition.* Rank \#8595. MSC 37B45 (Continua theory in dynamics), 37D20, 54F15. arXiv math.DS, math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The dyadic solenoid is the inverse limit of circles S¹ ← S¹ ← ⋯ under the doubling map z ↦ z², equivalently the intersection of nested solid tori each wrapped twice inside the previous one in ℝ³.

**Problem.** The solenoid is a compact connected one-dimensional abelian group that is locally a Cantor set times an arc, is not path-connected, and carries a shift homeomorphism realizing a uniformly hyperbolic expanding attractor (Smale–Williams).

**How the definition helps.** Passing to backward sequences of preimages resolves the 2-to-1 ambiguity of z ↦ z² into an invertible homeomorphism while producing Cantor fibers along the contracting cross-section directly from the infinite choice of preimage branches (our own). Embedding it smoothly as an attracting solid-torus map in ℝ³ is Smale and Williams's geometric realization (our own).

**Wikipedia:** [Solenoid (mathematics)](https://en.wikipedia.org/wiki/Solenoid_%28mathematics%29). It says: “Such a solenoid arises as a one-dimensional expanding attractor, or Smale–Williams attractor, and forms an important example in the theory of hyperbolic dynamical systems.”

**Sources:**

- R. F. Williams, One-dimensional non-wandering sets, Topology 6 (1967)
- C. Robinson, Dynamical Systems: Stability, Symbolic Dynamics, and Chaos (1999)

### Tile inflation rules turn self-similar tilings into matrix-driven dynamics

**Remember:** Inflating prototiles and subdividing gives a nonnegative substitution matrix whose Perron eigenvector fixes tile frequencies.

*True by definition.* Rank \#6771. MSC 37B52 (Tiling dynamics), 37B10, 52C23. arXiv math.DS, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A tile substitution consists of finitely many prototiles T<sub>1</sub>, …, T<sub>m</sub>, an expanding linear map Q, and a dissection of each inflated tile QT<sub>i</sub> into translated copies of the prototiles. Its substitution matrix M<sub>ij</sub> counts copies of T<sub>i</sub> inside QT<sub>j</sub>.

**Problem.** For a primitive tile substitution, the resulting tiling hull is minimal and uniquely ergodic, with asymptotic tile frequencies given by the Perron–Frobenius eigenvector of the substitution matrix.

**How the definition helps.** Primitivity of M guarantees every prototile appears inside every large supertile, forcing uniform patch recurrence (minimality) and equal asymptotic patch frequencies across all tilings (unique ergodicity) directly via Perron–Frobenius (our own). Mozes and Goodman-Strauss proved that mild substitution tilings are enforced by finite local matching rules (our own).

**Wikipedia:** [Substitution tiling](https://en.wikipedia.org/wiki/Substitution_tiling). It says: “A tile substitution is described by a set of prototiles (tile shapes) T<sub>1</sub>, T<sub>2</sub>, …, T<sub>m</sub>, an expanding map Q and a dissection rule showing how to dissect the expanded prototiles QT<sub>i</sub> to form copies of some prototiles T<sub>j</sub>.”

**Sources:**

- C. Goodman-Strauss, Matching rules and substitution tilings, Ann. of Math. 147 (1998)
- M. Baake and U. Grimm, Aperiodic Order Vol. 1 (2013)

### A graph presentation makes shift entropy a matrix growth rate

**Remember:** Length-n walks in a graph shift sum entries of Aⁿ, making shift entropy the log spectral radius of A.

*True by definition.* Rank \#12732. MSC 37B10 (Symbolic dynamics), 37B40. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The vertex shift of a finite directed graph is the set of its bi-infinite walks, written as vertex sequences and moved one step left. The graph has at most one edge from each vertex to each vertex. The entropy of the shift is limₙ log Bₙ/n, where Bₙ counts the distinct length-n blocks, which are finite walks of the graph.

**Problem.** Suppose the graph has an edge and each vertex can reach every other vertex. Then its shift has entropy log λ, where λ is the largest positive eigenvalue of its adjacency matrix.

**How the definition helps.** When each vertex reaches every other, every finite walk extends both ways, so Bₙ₊₁ is the sum of the entries of Aⁿ (our own). Perron–Frobenius gives a positive vector v with Av = λv. Comparing v with the all-ones vector bounds that sum above and below by positive constants times λⁿ.

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy), [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type). It says: “Then h(σ)=log λ where λ is the largest positive eigenvalue of A.”

**Sources:** none listed.

### Relatively dense almost-periods characterize equicontinuous recurrent motion

**Remember:** Syndetic ε-almost-periods turn quasi-periodic orbits into compact-group translations with Fourier limits.

*True by definition.* Rank \#11217. MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 42A75. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous function f: ℝ → ℂ is Bohr almost periodic if for every ε &gt; 0 the set of ε-almost-periods {τ : sup<sub>t</sub> \|f(t + τ) − f(t)\| &lt; ε} is syndetic (relatively dense in ℝ).

**Problem.** A continuous bounded function is Bohr almost periodic if and only if its translates form a precompact set in the uniform norm, and if and only if it is a uniform limit of trigonometric polynomials.

**How the definition helps.** Replacing exact periods by syndetic ε-almost-periods captures incommensurable superpositions like cos(t) + cos(√2 t) while keeping the orbit closure under time translation compact (our own). Proving Bohr's approximation theorem uses the invariant mean and compact-group Peter–Weyl theory on the Bohr compactification (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “In mathematics, an almost periodic function is, loosely speaking, a function of a real variable that is periodic to within any desired level of accuracy, given suitably long, well-distributed "almost-periods".”

**Sources:**

- H. Bohr, Almost Periodic Functions (1947)
- J. Auslander, Minimal Flows and Their Extensions (1988)

### Bundled orbit names make topological entropy satisfy h(fᵏ) = k h(f)

**Remember:** Grouping k-step open-cover names into one symbol for fᵏ immediately multiplies the orbit-count growth rate by k.

*True by definition.* Rank \#10972. MSC 37B40 (Topological entropy). arXiv math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a finite open cover C, an n-step name picks one member of C for each of the first n points of an orbit. The entropy of C is limₙ log N(n)/n, where N(n) is the fewest n-step names needed to cover every orbit. Topological entropy is the supremum of this entropy over all finite open covers.

**Problem.** For a continuous map of a compact metric space, the entropy of its k-th iterate is k times its entropy for each positive integer k.

**How the definition helps.** One reading of fᵏ can record k readings of f, so with the cover of k-step names of C, the rate for fᵏ is k times the rate of C (our own). Taking suprema gives h(fᵏ) ≥ k h(f). The block cover refines C, so the rate of fᵏ with C is at most k times the rate of f with C, and h(fᵏ) ≤ k h(f).

**Paper or page:** [Unifying topological entropy notions for piecewise continuous maps on the interval](https://arxiv.org/abs/2404.10867v1). It says: “hₜₒₚ(fᵏ) = k hₜₒₚ(f) for every integer k ≥ 0.”

**Sources:** none listed.

### Fiber-bundle lifting turns nonautonomous equations into autonomous skew flows

**Remember:** Pairing state space with a time or hull base turns a time-varying equation into a single autonomous skew-product flow.

*Makes the theorem clean to state or prove.* Rank \#12126. MSC 37B55 (Topological dynamics of nonautonomous systems), 37C60. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A nonautonomous dynamical system is formulated on a fiber bundle Q → ℝ (or over a compact time-shift hull Ω of driving functions), where trajectories lift time-translation on the base into fiber evolution maps satisfying the cocycle law.

**Problem.** Lifting a nonautonomous system to a skew-product flow over its time-translation hull lets autonomous topological concepts—ω-limit sets, minimality, and pullback attractors—apply directly to time-dependent systems.

**How the definition helps.** Because time-varying right-hand sides break Φ<sub>s</sub> ∘ Φ<sub>t</sub> = Φ<sub>s+t</sub> on the state fiber alone, tracking the shifted forcing in the base restores the group law on the total bundle space (our own). Compactifying the hull of translates (Bebutov shift) requires uniform boundedness and equicontinuity of the forcing (our own).

**Wikipedia:** [Non-autonomous system (mathematics)](https://en.wikipedia.org/wiki/Non-autonomous_system_%28mathematics%29). It says: “In mathematics, an autonomous system is a dynamic equation on a smooth manifold. A non-autonomous system is a dynamic equation on a smooth fiber bundle Q → ℝ over ℝ.”

**Sources:**

- G. R. Sell, Topological Dynamics and Ordinary Differential Equations (1971)
- P. E. Kloeden and M. Rasmussen, Nonautonomous Dynamical Systems (2011)

### The Wada property makes three or more basins share every single boundary point

**Remember:** Disjoint open basins sharing the exact same boundary put every outcome arbitrarily close to any boundary initial condition.

*Rules out counterexamples.* Rank \#6552. MSC 37B45 (Continua theory in dynamics), 37D45, 54G15. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Three or more disjoint nonempty open sets in a topological space have the Wada property (lakes of Wada) if every boundary point of one set belongs to the boundary of every other set.

**Problem.** Nonlinear planar systems such as the forced damped pendulum and Newton's method for cubic polynomials exhibit Wada basins of attraction, making final-state sensitivity maximal along the entire basin boundary.

**How the definition helps.** When an unstable manifold of a saddle on one basin boundary crosses all other basins, its closure forces every neighborhood of any boundary point to intersect all basins, producing the Wada property (Nusse–Yorke) (our own). Constructing explicit geometric canals that never disconnect the basins goes back to Yoneyama and Wada (1917) (our own).

**Wikipedia:** [Lakes of Wada](https://en.wikipedia.org/wiki/Lakes_of_Wada). It says: “More than two sets with the same boundary are said to have the Wada property; examples include Wada basins in dynamical systems.”

**Sources:**

- J. Kennedy and J. A. Yorke, Basins of Wada, Physica D 51 (1991)

### Synchronizing words distinguish shifts of finite type

**Remember:** A word w synchronizes when allowed uw and wv force uwv; all long words synchronize iff the shift has finite type.

*Rules out counterexamples.* Rank \#12241. MSC 37B10 (Symbolic dynamics). arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An allowed word w of a shift space is synchronizing if whatever may precede w and whatever may follow w can occur together. That is, whenever uw and wv are allowed, so is uwv.

**Problem.** A shift space is of finite type, meaning that a finite list of forbidden blocks defines it, exactly when every sufficiently long allowed word is synchronizing.

**How the definition helps.** In finite type, a word longer than every forbidden block puts each short window of uwv inside uw or inside wv, so it synchronizes (our own). Conversely, if words of length M synchronize, allowed blocks of length M + 1 glue along overlaps of length M, so these blocks alone define the shift. In the even shift, a long odd block of zeros accepts a one on either side, but not on both.

**Paper or page:** [Computational complexity of problems for deterministic presentations of sofic shifts](https://arxiv.org/abs/2112.03484v2). It says: “A shift space X is an SFT if and only if there exists an integer M ≥ 0 such that every word w ∈ ℬ(X) with \|w\| ≥ M is intrinsically synchronizing for X.”

**Sources:** none listed.

### Indecomposable continua capture wildly folded chaotic attractors and closures

**Remember:** A continuum that cannot split into two proper subcontinua models wildly folded chaotic attractors.

*Makes the theorem clean to state or prove.* Rank \#10746. MSC 37B45 (Continua theory in dynamics), 54F15. arXiv math.DS, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuum is a nonempty compact connected metric space. It is indecomposable if it cannot be written as the union of two proper subcontinua.

**Problem.** Inverse limits of tent maps and closures of unstable manifolds in hyperbolic surface diffeomorphisms generically contain indecomposable continua with uncountably many dense composants.

**How the definition helps.** Repeated stretching and folding across the whole space prevents any proper closed connected piece from covering an open region without folding back across everything, forcing indecomposability directly from the covering dynamics (our own). Classifying unimodal inverse limits up to homeomorphism (the Ingram conjecture) required decades of continuum theory (our own).

**Wikipedia:** [Indecomposable continuum](https://en.wikipedia.org/wiki/Indecomposable_continuum). It says: “In point-set topology, an indecomposable continuum is a continuum that is indecomposable, i.e. that cannot be expressed as the union of any two of its proper subcontinua.”

**Sources:**

- M. Barge and J. Martin, Chaos, periodicity, and snakelike continua, Trans. AMS 289 (1985)
- S. B. Nadler, Continuum Theory (1992)

### Natural extensions make the maps h∘g and g∘h conjugate

**Remember:** Lifting continuous maps to backward-orbit sequences makes h∘g and g∘h conjugate by shifting histories one step.

*True by definition. Confidence: medium.* Rank \#11659. MSC 37B02 (Dynamics in general topological spaces), 37C15, 54B35. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The natural extension of a continuous self-map f of a compact space X acts on backward orbits, the sequences (x₀, x₁, …) with f(xᵢ₊₁) = xᵢ, in the product topology. It applies f at the front and keeps the whole past: (x₀, x₁, …) ↦ (f(x₀), x₀, x₁, …).

**Problem.** Let g from X onto Y and h from Y onto X be continuous maps of compact spaces. The natural extensions of h∘g and g∘h are conjugate even when the composites themselves are not.

**How the definition helps.** On backward orbits, g and h induce maps that are inverse to each other and intertwine the two natural extensions (our own proof). Send (x₀, x₁, …) to (g(x₁), g(x₂), …), and send (y₀, y₁, …) to (h(y₀), h(y₁), …). A direct check shows that the two composites are the identity and that both maps commute with the natural extensions.

**Paper or page:** [On conjugacy between natural extensions of 1-dimensional maps](https://arxiv.org/abs/2110.11440v1). It says: “the natural extensions of f and F are conjugate,”

**Sources:**

- [J. Boroński, P. Minc, S. Štimac, On conjugacy between natural extensions of 1-dimensional maps, arXiv:2110.11440 (2021)](https://arxiv.org/abs/2110.11440v1)

### Swapping graph halves conjugates shifts

**Remember:** Factoring adjacency matrices as RS and SR turns a matrix swap into an explicit state-splitting conjugacy.

*True by definition.* Rank \#12319. MSC 37B10 (Symbolic dynamics), 37C15. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Two nonnegative integer matrices, read as graphs, are elementary strong shift equivalent if they are RS and SR for rectangular nonnegative integer matrices R and S. Read R as edges from one vertex set to a second and S as edges back, so RS and SR count two-step paths. Strong shift equivalence is a chain of such steps.

**Problem.** An edge shift advances one edge along a two-sided infinite path. Strong shift equivalent matrices give conjugate edge shifts, meaning a homeomorphism between their path spaces commutes with the shifts.

**How the definition helps.** An infinite path that alternates R-edges and S-edges can be cut into pairs in two ways, starting with an R-edge or one edge later (our own construction). The first cut gives a path in the graph of RS and the second a path in the graph of SR, and the change of cut is the conjugacy. Williams’s classification theorem gives the hard converse.

**Paper or page:** [Invertible and noninvertible symbolic dynamics and their C\*-algebras](https://arxiv.org/abs/2212.11188v2). It says: “are conjugate if and only if the matrices A and B are strong shift equivalent.”

**Sources:**

- [Robert F. Williams, Classification of Subshifts of Finite Type](https://doi.org/10.2307/1970908)

### Images of finite-type shifts make sofic shifts closed under coding

**Remember:** Defining sofic shifts as sliding-block images of SFTs makes composition keep the class closed under factors.

*True by definition.* Rank \#12008. MSC 37B10 (Symbolic dynamics), 68Q45. arXiv math.DS. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A shift is sofic if a sliding block code maps a shift of finite type onto it. Here a shift of finite type is defined by a finite list of forbidden blocks, and a sliding block code is a continuous map that commutes with the shift.

**Problem.** The image of a sofic shift under a sliding block code is sofic.

**How the definition helps.** Sliding block codes compose, because a composite of continuous maps that commute with the shift is again one (our own). If X = ψ(Y) for a finite-type shift Y, then φ(X) = (φ∘ψ)(Y).

**Wikipedia:** [Shift space](https://en.wikipedia.org/wiki/Shift_space). It says: “Λ is a sofic shift if it is the image of a shift of finite type under sliding block code”

**Sources:**

- [B. Weiss, Subshifts of finite type and sofic systems, Monatsh. Math. 77 (1973) 462–474](https://doi.org/10.1007/bf01295322)

### On compact spaces, expansivity does not depend on the metric

**Remember:** Uniform continuity between equivalent compact metrics transfers any orbit-separation constant ε₀ to another.

*Rules out counterexamples. Confidence: medium.* Rank \#13379. MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)). arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A homeomorphism f of a metric space is expansive if one fixed distance ε₀ &gt; 0 separates every pair. Any two distinct points are moved at least ε₀ apart by some iterate fⁿ, forward or backward.

**Problem.** On a compact metric space, whether a homeomorphism is expansive does not depend on the choice of metric for the topology. So topologically conjugate homeomorphisms are both expansive or both not.

**How the definition helps.** Compactness makes two metrics with the same topology uniformly equivalent, so a gap for one metric gives a gap for the other (our own). Without compactness this fails: x ↦ 2x on ℝ is expansive for the usual metric, but not for the metric \|arctan x − arctan y\| (our own example). There, the points x and (1 + δ)x stay within δ/2 of each other under every iterate.

**Wikipedia:** [Expansive homeomorphism](https://en.wikipedia.org/wiki/Expansive_homeomorphism). It says: “The space X is often assumed to be compact, since under that assumption expansivity is a topological property”

**Sources:** none listed.

### Unique shadowing yields topological stability

**Remember:** Orbits of a C⁰-close map are pseudo-orbits of f, so shadowing plus expansivity yields a unique semiconjugacy.

*Rules out counterexamples.* Rank \#12794. MSC 37B25 (Stability of topological dynamical systems), 37B65. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Shadowing for a homeomorphism f means that each ε &gt; 0 has a δ &gt; 0 with the following property. Every bi-infinite sequence with d(f(xᵢ), xᵢ₊₁) &lt; δ has a point y with d(fⁱ(y), xᵢ) &lt; ε for all integers i. Expansivity means that some c &gt; 0 lets an integer iterate of f move any two distinct points at least c apart.

**Problem.** An expansive homeomorphism with shadowing on a compact metric space is topologically stable. Each sufficiently nearby homeomorphism admits a continuous map close to the identity that intertwines it with the original system.

**How the definition helps.** When 2ε &lt; c the shadowing orbit is unique, since two shadowing orbits would stay within 2ε forever, against expansivity (our own). For a nearby homeomorphism g, each g-orbit has step errors below δ for f, and we send its start to the start of its unique shadow (our own). Uniqueness makes this map commute with time, and compactness with uniqueness makes it continuous. For the identity on a Cantor set, nearby constant orbits can shadow the same point, so the shadow is not unique.

**Wikipedia:** [Expansive homeomorphism](https://en.wikipedia.org/wiki/Expansive_homeomorphism). It says: “such that for every pair of points x ≠ y in X there is an integer n such that”

**Paper or page:** [Pointed Gromov-Hausdorff Topological Stability for non-compact metric spaces](https://arxiv.org/abs/2204.06649v1). It says: “If f is 𝒞-expansive and has the 𝒞-shadowing property then it is 𝒞-topologically stable.”

**Sources:**

- [Peter Walters, On the pseudo orbit tracing property and its relationship to stability](https://doi.org/10.1007/BFb0101795)

### Structural stability captures global phase portraits immune to C¹ perturbation

**Remember:** Asking nearby C¹ systems to stay topologically (not smoothly) orbit-equivalent lets robust systems exist in open sets.

*Makes the theorem clean to state or prove.* Rank \#2798. MSC 37C20 (Generic properties, structural stability of dynamical systems), 37D20. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A smooth dynamical system is structurally stable if every sufficiently C¹-close system is topologically conjugate (for maps) or topologically orbit-equivalent (for flows) to it via a homeomorphism.

**Problem.** A C¹ diffeomorphism of a compact manifold is structurally stable if and only if it satisfies Axiom A and the strong transversality condition (Robbin, Robinson, Mañé).

**How the definition helps.** Relaxing conjugacy from smooth to topological ignores fragile period shifts and eigenvalue moduli, allowing hyperbolic and Morse–Smale systems to persist across open C¹ neighborhoods (our own). Proving sufficiency (Robbin–Robinson) and necessity (Mañé's C¹ stability conjecture proof, 1988) were landmarks of 20th-century dynamics (our own).

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “In mathematics, structural stability is a fundamental property of a dynamical system which means that the qualitative behavior of the trajectories is unaffected by small perturbations (to be exact C¹-small perturbations).”

**Sources:**

- A. Andronov and L. Pontryagin, Systèmes grossiers, Dokl. Akad. Nauk SSSR 14 (1937)
- R. Mañé, A proof of the C¹ stability conjecture, Publ. Math. IHÉS 66 (1988)

### Floquet factorization reduces periodic linear stability to monodromy eigenvalues

**Remember:** Factoring Φ(t) = P(t)e<sup>tB</sup> reduces periodic linear stability directly to monodromy eigenvalues of Φ(T).

*Makes the theorem clean to state or prove.* Rank \#3414. MSC 37C27 (Periodic orbits of vector fields and flows), 34D20, 65P30. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a T-periodic linear ODE x′ = A(t)x with fundamental matrix Φ(t) (Φ(0) = I), the monodromy matrix is M = Φ(T) and its eigenvalues are the Floquet multipliers. Floquet's factorization writes Φ(t) = P(t)e<sup>tB</sup> with P(t + T) = P(t).

**Problem.** By Floquet's theorem, every solution of a T-periodic linear system is a periodic modulation of an exponential matrix e<sup>tB</sup>, so a periodic orbit is linearly stable if all nontrivial Floquet multipliers have modulus strictly less than 1.

**How the definition helps.** Because A(t + T) = A(t), Φ(t + T) also solves the equation and hence equals Φ(t)Φ(T); taking a matrix logarithm e<sup>TB</sup> = Φ(T) immediately makes P(t) = Φ(t)e<sup>−tB</sup> T-periodic and conjugates the equation to constant coefficients (our own). Computing the monodromy matrix explicitly over one full period carries the analytic difficulty (our own).

**Wikipedia:** [Floquet theory](https://en.wikipedia.org/wiki/Floquet_theory). It says: “Its essential insight is similar to the swing example: the solution can be decomposed into two parts—a periodic component (reflecting the repeated motion) and an exponential factor (reflecting growth, decay, or neutral stability).”

**Sources:**

- G. Floquet, Sur les équations différentielles linéaires à coefficients périodiques, Ann. Sci. ÉNS 12 (1883)
- C. Chicone, Ordinary Differential Equations with Applications (2006)

### Vanishing Lie bracket is the exact algebraic test for commuting smooth flows

**Remember:** The Lie bracket \[X, Y\] measures the infinitesimal failure of Φ<sub>t</sub><sup>X</sup> and Φ<sub>s</sub><sup>Y</sup> to commute, so \[X, Y\] = 0 iff the flows commute.

*True by definition.* Rank \#3735. MSC 37C10 (Dynamics induced by flows and semiflows), 58A30. arXiv math.DS, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lie bracket \[X, Y\] of two smooth vector fields X and Y is the Lie derivative of Y along the flow of X, acting on smooth functions by \[X, Y\](f) = X(Y(f)) − Y(X(f)).

**Problem.** Two smooth vector fields X and Y generate locally commuting flows (Φ<sub>t</sub><sup>X</sup> ∘ Φ<sub>s</sub><sup>Y</sup> = Φ<sub>s</sub><sup>Y</sup> ∘ Φ<sub>t</sub><sup>X</sup>) if and only if their Lie bracket \[X, Y\] vanishes identically.

**How the definition helps.** Because \[X, Y\] is literally the t-derivative of the pullback (Φ<sub>t</sub><sup>X</sup>)\*Y at t = 0, its vanishing means Φ<sub>t</sub><sup>X</sup> preserves Y, which forces Φ<sub>t</sub><sup>X</sup> to conjugate Φ<sub>s</sub><sup>Y</sup> to itself (our own). Computing \[X, Y\] directly in coordinates replaces solving two nonlinear ODEs with a one-line derivative check (our own).

**Wikipedia:** [Lie bracket of vector fields](https://en.wikipedia.org/wiki/Lie_bracket_of_vector_fields). It says: “Conceptually, the Lie bracket \[X, Y\] is the derivative of Y along the flow generated by X, and is sometimes denoted ℒ<sub>X</sub> Y ("Lie derivative of Y along X").”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds (2012)
- P. J. Olver, Applications of Lie Groups to Differential Equations (1993)

### A transverse homoclinic point forces an embedded horseshoe and chaos

**Remember:** When a saddle's stable and unstable manifolds cross transversely, iterates fold an embedded Smale horseshoe.

*Rules out counterexamples.* Rank \#6544. MSC 37C29 (Homoclinic and heteroclinic orbits for dynamical systems), 37D05, 34C37. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A homoclinic point q ≠ p of a hyperbolic fixed point p is an intersection of its stable and unstable manifolds Wˢ(p) ∩ Wᵘ(p). It is transverse if T<sub>q</sub> Wˢ(p) + T<sub>q</sub> Wᵘ(p) = T<sub>q</sub> M.

**Problem.** Smale–Birkhoff homoclinic theorem: if a diffeomorphism has a transverse homoclinic point, some iterate fᴺ possesses an invariant hyperbolic Cantor set conjugate to a full shift on finitely many symbols, hence infinitely many periodic orbits.

**How the definition helps.** Invariance forces Wᵘ(p) to accumulate on itself in wild oscillations as it approaches p along Wˢ(p) (our own). By the inclination lemma, a small rectangle near p stretches along Wᵘ(p), returns across q, and crosses itself in a horseshoe pattern, whereas a tangency can fail to cross (our own).

**Wikipedia:** [Homoclinic orbit](https://en.wikipedia.org/wiki/Homoclinic_orbit), [Melnikov distance](https://en.wikipedia.org/wiki/Melnikov_distance). It says: “Suppose that a diffeomorphism P : M → M, where M is an n-dimensional manifold, has a hyperbolic fixed point x̄ with a stable Wˢ(x̄) and Wᵘ(x̄) unstable manifold that intersect transversely at some point x₀ ≠ x̄ ... Then, M contains a hyperbolic set Λ, invariant under P, on which P is topologically conjugate to a shift on finitely many symbols.”

**Sources:**

- S. Smale, Diffeomorphisms with many periodic points (1965)
- G. D. Birkhoff, Nouvelles recherches sur les systèmes dynamiques, Mem. Pont. Acad. Sci. Novi Lyncaei 1 (1935) 85–216

### Transversality makes invariant-manifold intersections persist generically

**Remember:** Tangent spaces spanning TM at every crossing keep intersections smooth and persistent under perturbations.

*Rules out counterexamples.* Rank \#6598. MSC 37C20 (Generic properties, structural stability of dynamical systems), 57R45. arXiv math.DS, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Two submanifolds A and B of a smooth manifold M intersect transversely if T<sub>p</sub> A + T<sub>p</sub> B = T<sub>p</sub> M at every point p ∈ A ∩ B.

**Problem.** Transverse intersections are smooth submanifolds of codimension codim(A) + codim(B) that persist under C¹ perturbations; by Kupka–Smale and Thom transversality, transverse stable and unstable manifolds are C<sup>r-generic</sup>.

**How the definition helps.** Full-rank spanning rules out tangential grazing where perturbations can split or destroy intersections, letting the implicit function theorem continue the intersection locus smoothly (our own). Proving that generic systems achieve transversality globally relies on Sard's theorem and Baire category (our own).

**Wikipedia:** [Transversality](https://en.wikipedia.org/wiki/Transversality). It says: “Two submanifolds of a given finite-dimensional smooth manifold are said to intersect transversally if at every point of intersection, their separate tangent spaces at that point together generate the tangent space of the ambient manifold at that point.”

**Sources:**

- V. Guillemin and A. Pollack, Differential Topology (1974)
- J. Palis and W. de Melo, Geometric Theory of Dynamical Systems (1982)

### Hausdorff dimension measures invariant Cantor sets and repellers precisely

**Remember:** Variable-diameter covers weighted by (diam)<sup>s</sup> give a sharp dimension threshold for manifolds and fractals.

*Makes the theorem clean to state or prove.* Rank \#415. MSC 37C45 (Dimension theory of smooth dynamical systems), 28A78. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The s-dimensional Hausdorff outer measure infimizes ∑ (diam U<sub>i</sub>)<sup>s</sup> over countable covers by sets of diameter at most δ, then lets δ → 0. The Hausdorff dimension dim<sub>H</sub>(S) is the unique threshold s where this measure jumps from ∞ to 0.

**Problem.** Hausdorff dimension agrees with integer dimension on smooth manifolds, is countably stable, and for conformal hyperbolic repellers equals the unique root s of Bowen's topological pressure equation P(−s log \|f′\|) = 0.

**How the definition helps.** Allowing variable ball diameters in countable covers makes dim<sub>H</sub> a true outer-measure threshold invariant under bi-Lipschitz maps and sensitive to fine scaling inside repellers (our own). Computing dim<sub>H</sub> on non-conformal attractors (where stretching rates differ across directions) is vastly harder than Bowen's conformal formula (our own).

**Wikipedia:** [Hausdorff dimension](https://en.wikipedia.org/wiki/Hausdorff_dimension). It says: “In mathematics, the Hausdorff dimension is a measure of roughness, or more specifically, fractal dimension, that was introduced in 1918 by mathematician Felix Hausdorff.”

**Sources:**

- K. Falconer, Fractal Geometry: Mathematical Foundations and Applications (2014)
- R. Bowen, Hausdorff dimension of quasicircles, Publ. Math. IHÉS 50 (1979)

### Pseudo-orbits make computed orbits of chaotic maps meaningful

**Remember:** Allowing ε-errors per step defines pseudo-orbits, which hyperbolic shadowing tracks with true orbits.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8753. MSC 37C50 (Approximate trajectories (pseudotrajectories, shadowing, etc.) in smooth dynamics), 37B65. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A two-sided ε-pseudo-orbit of a self-map f of a metric space is what a computer produces with an error below ε at each step. Formally, it is a sequence (xᵢ) over all integers i with d(f(xᵢ), xᵢ₊₁) &lt; ε.

**Problem.** Let Λ be a compact invariant set of a diffeomorphism f that is hyperbolic: the derivative uniformly contracts some directions and expands the rest. Then Λ has a neighborhood in which every pseudo-orbit with small enough step errors stays within any prescribed distance δ of a true orbit.

**How the definition helps.** A computed trajectory with step errors below ε is an ε-pseudo-orbit, so the shadowing lemma for hyperbolic sets applies to it. The lemma gives a true orbit that stays within δ at every time, possibly from a different starting point (our own).

**Wikipedia:** [Shadowing lemma](https://en.wikipedia.org/wiki/Shadowing_lemma). It says: “every pseudo-orbit (which one can think of as a numerically computed trajectory with rounding errors on every step) stays uniformly close to some true trajectory”

**Sources:**

- [S. M. Hammel, J. A. Yorke, C. Grebogi, Numerical orbits of chaotic processes represent true orbits, Bulletin of the American Mathematical Society 19 (1988) 465–469](https://doi.org/10.1090/S0273-0979-1988-15701-1)

### Topological equivalence lets systems with periodic orbits be structurally stable

**Remember:** Matching oriented orbits without fixing time speed lets perturbed flows shift period yet stay equivalent.

*Makes the theorem clean to state or prove.* Rank \#9574. MSC 37C15 (Topological and differentiable equivalence, conjugacy, moduli, classification of dynamical systems), 37C20, 37E35. arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two flows are topologically equivalent when a homeomorphism carries the oriented orbits of one onto those of the other, without matching times. A vector field is structurally stable if the flow of every C¹-small perturbation is topologically equivalent to its own flow.

**Problem.** Consider C¹ vector fields on the sphere, or on the closed disk with the field transverse to its boundary. Structural stability holds exactly when equilibria and cycles are finite in number, all are hyperbolic, and no saddle connections occur.

**How the definition helps.** Matching times would forbid any change in the period of a cycle, so no system with a cycle would be stable (our own). The Andronov–Pontryagin criterion then supplies the classification under these hypotheses.

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “Without these restrictions, no continuous time system with fixed points or periodic orbits could have been structurally stable.”

**Sources:**

- [A. A. Andronov, L. S. Pontryagin, Coarse systems (1937), reprinted in V. I. Arnold (ed.), Geometric Methods in the Theory of Differential Equations, Springer (1988)](https://archive.org/details/geometricalmetho0000arno_o8o1)

### Defining transfer by integration makes invariant densities fixed points

**Remember:** Defining the transfer operator L as dual to Koopman pullback turns invariant densities into fixed points Lh = h.

*True by definition.* Rank \#5911. MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37C40. arXiv math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let T be a measurable map of a σ-finite measure space with measure m, such that preimages of null sets are null. The transfer Lh of an integrable function h is the density of the measure h·m after transport by T. It is the function, unique up to equality almost everywhere, with ∫ (Lh)g dm = ∫ h(g∘T) dm for every bounded measurable g.

**Problem.** A probability density h gives a T-invariant measure h·m exactly when Lh = h almost everywhere.

**How the definition helps.** Pushing h·m forward by T gives the measure whose integral of g is ∫ h(g∘T) dm, which is ∫ (Lh)g dm by definition (our own). So the pushforward is Lh·m, and it equals h·m exactly when Lh = h almost everywhere.

**Wikipedia:** [Transfer operator](https://en.wikipedia.org/wiki/Transfer_operator). It says: “The left-adjoint of the Perron–Frobenius operator is the Koopman operator or composition operator.”

**Sources:** none listed.

### The Melnikov integral detects transverse homoclinic chaos from unperturbed orbits

**Remember:** Integrating the perturbation along an unperturbed homoclinic loop gives its first-order splitting; simple zeros force chaos.

*Makes the theorem clean to state or prove.* Rank \#9568. MSC 37C29 (Homoclinic and heteroclinic orbits for dynamical systems), 34C37, 37J30. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a planar Hamiltonian system with a homoclinic orbit q<sub>0</sub>(t) subjected to a small time-periodic perturbation εg(x, t), the Melnikov function M(t<sub>0</sub>) = ∫<sub>−∞</sub><sup>∞</sup> f(q<sub>0</sub>(t)) ∧ g(q<sub>0</sub>(t), t + t<sub>0</sub>) dt measures the O(ε) signed separation between the perturbed stable and unstable manifolds.

**Problem.** If the Melnikov function M(t<sub>0</sub>) has a simple zero, then for all sufficiently small ε &gt; 0 the perturbed stable and unstable manifolds intersect transversely, creating Smale horseshoes and chaotic dynamics.

**How the definition helps.** Evaluating the perturbation purely along the known unperturbed separatrix q<sub>0</sub>(t) replaces solving the perturbed nonlinear ODE with an explicit 1D integral whose simple zeros guarantee transverse crossing by the implicit function theorem (our own). Exponentially small splitting in rapidly forced systems lies beyond first-order Melnikov theory (our own).

**Wikipedia:** [Melnikov distance](https://en.wikipedia.org/wiki/Melnikov_distance). It says: “Thus, the Melnikov function will be used to determine a measure of distance between stable and unstable manifolds in the Poincaré map. Moreover, when this measure is equal to zero, by the method, those manifolds crossed each other transversally and from that crossing the system will become chaotic.”

**Sources:**

- V. K. Melnikov, On the stability of the center for time-periodic perturbations, Trans. Moscow Math. Soc. 12 (1963)
- J. Guckenheimer and P. Holmes, Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields (1983)

### Writing the Artin–Mazur zeta as an orbit product gives integer coefficients

**Remember:** Expanding the Artin–Mazur zeta as ∏ (1 − zᵈ)⁻¹ over periodic orbits makes nonnegative integer coefficients immediate.

*True by definition.* Rank \#8492. MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.). arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a map f of a set with finitely many points fixed by each iterate fⁿ, the Artin–Mazur zeta function is exp(∑ₙ≥₁ \|Fix(fⁿ)\|zⁿ/n). Its orbit product form is the product, over the periodic orbits, of 1/(1 − zᵈ), where d is the orbit length.

**Problem.** The Artin–Mazur zeta function is a power series with nonnegative integer coefficients.

**How the definition helps.** Each factor 1/(1 − zᵈ) is 1 + zᵈ + z²ᵈ + …, a series with coefficients zero and one (our own). A product of such series has nonnegative integer coefficients, and only finitely many orbits have length at most N, so each coefficient is a finite sum (our own). Formal logarithms show that the product equals the exponential definition, because an orbit of length d contributes d fixed points of fⁿ exactly when d divides n.

**Wikipedia:** [Artin–Mazur zeta function](https://en.wikipedia.org/wiki/Artin%E2%80%93Mazur_zeta_function). It says: “Note that the zeta function is defined only if the set of fixed points is finite for each n.”

**Sources:**

- [Michael Artin and Barry Mazur, On Periodic Points (1965)](https://doi.org/10.2307/1970384)

### Exponential dichotomies extend hyperbolicity to nonautonomous linear equations

**Remember:** A projection P splitting exponentially decaying forward and backward modes generalizes hyperbolicity.

*Makes the theorem clean to state or prove.* Rank \#6979. MSC 37C60 (Nonautonomous smooth dynamical systems), 34D09, 37L45. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A nonautonomous linear ODE x′ = A(t)x with fundamental matrix Φ(t) has an exponential dichotomy if there exist a projection P = P² and constants K, L, α, β &gt; 0 such that ‖Φ(t)PΦ(s)⁻¹‖ ≤ Ke<sup>−α(t−s)</sup> for t ≥ s and ‖Φ(t)(I − P)Φ(s)⁻¹‖ ≤ Le<sup>−β(s−t)</sup> for t ≤ s.

**Problem.** A nonautonomous linear system x′ = A(t)x has an exponential dichotomy on ℝ if and only if the inhomogeneous equation x′ = A(t)x + f(t) admits a unique bounded solution for every bounded continuous forcing f (Perron's theorem).

**How the definition helps.** Splitting initial states via P and I − P lets you integrate the stable component forward from −∞ and the unstable component backward from +∞ with converging exponential tails, writing the unique bounded Green's function explicitly (our own). Showing roughness (persistence under small perturbations of A(t)) is Coppel's theorem (our own).

**Wikipedia:** [Exponential dichotomy](https://en.wikipedia.org/wiki/Exponential_dichotomy). It says: “In the mathematical theory of dynamical systems, an exponential dichotomy is a property of an equilibrium point that extends the idea of hyperbolicity to non-autonomous systems.”

**Sources:**

- W. A. Coppel, Dichotomies in Stability Theory, LNM 629 (1978)
- C. Chicone and Yu. Latushkin, Evolution Semigroups in Dynamical Systems and Differential Equations (1999)

### Equivariance forces every symmetry fixed-point subspace to be flow-invariant

**Remember:** When f(gx) = g f(x), any subgroup's fixed-point set Fix(H) is automatically invariant, stratifying dynamics by symmetry.

*True by definition.* Rank \#9892. MSC 37C81 (Equivariant dynamical systems), 37G40. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A vector field f on a space with a group action G is G-equivariant if f(gx) = g · f(x) for all g ∈ G. For any subgroup H ≤ G, the fixed-point subspace is Fix(H) = {x : hx = x for all h ∈ H}.

**Problem.** For every G-equivariant dynamical system and every subgroup H ≤ G, the fixed-point subspace Fix(H) is invariant under the flow, allowing high-dimensional symmetric bifurcations to be solved on lower-dimensional isotropy strata.

**How the definition helps.** If x ∈ Fix(H), then h · f(x) = f(hx) = f(x) for all h ∈ H, so the vector field is tangent to Fix(H) by a one-line identity, trapping every trajectory starting in Fix(H) inside it (our own). Detecting symmetry-breaking branches across the isotropy lattice uses the equivariant branching lemma (our own).

**Wikipedia:** [Equivariant map](https://en.wikipedia.org/wiki/Equivariant_map). It says: “A function is said to be an equivariant map when its domain and codomain are acted on by the same symmetry group, and when the function commutes with the action of the group.”

**Sources:**

- M. Golubitsky, I. Stewart, and D. G. Schaeffer, Singularities and Groups in Bifurcation Theory Vol. II (1988)

### Metzler off-diagonal positivity makes linear ODE flows preserve cone order

**Remember:** A Metzler matrix has nonnegative off-diagonals, making e<sup>tM</sup> entrywise nonnegative so flows preserve the orthant order.

*True by definition.* Rank \#8401. MSC 37C65 (Monotone flows as dynamical systems), 34C12, 93C28. arXiv math.DS, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A real square matrix M is a Metzler matrix if all its off-diagonal entries are nonnegative (m<sub>ij</sub> ≥ 0 for i ≠ j). A nonlinear system x′ = f(x) is cooperative (monotone) if its Jacobian Df(x) is Metzler everywhere.

**Problem.** The matrix exponential e<sup>tM</sup> has all nonnegative entries for every t ≥ 0 if and only if M is Metzler, and Kamke–Müller's theorem extends this so cooperative nonlinear flows preserve the coordinate order x ≤ y, ruling out chaos in low dimensions (Hirsch).

**How the definition helps.** Shifting M by aI makes M + aI entrywise nonnegative for large a, so e<sup>tM</sup> = e<sup>−at</sup> e<sup>t(M+aI)</sup> is a positive scalar times a sum of nonnegative powers, making positivity and monotonicity immediate (our own). Proving that almost every bounded orbit of a strongly monotone flow converges to equilibria is Hirsch's generic convergence theorem (our own).

**Wikipedia:** [Metzler matrix](https://en.wikipedia.org/wiki/Metzler_matrix). It says: “Their properties can be derived by applying the properties of nonnegative matrices to matrices of the form M + aI, where M is a Metzler matrix.”

**Sources:**

- H. L. Smith, Monotone Dynamical Systems, AMS Math. Surveys 41 (1995)
- M. W. Hirsch, Stability and convergence in strongly monotone dynamical systems, J. Reine Angew. Math. 383 (1988)

### Lyapunov dimension estimates strange-attractor fractality from exponent sums

**Remember:** Interpolating where cumulative Lyapunov exponents λ<sub>1</sub> + ⋯ + λ<sub>j</sub> cross zero bounds attractor dimension without box covers.

*Makes the theorem clean to state or prove.* Rank \#12680. MSC 37C45 (Dimension theory of smooth dynamical systems), 37D25. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Ordering the Lyapunov exponents λ<sub>1</sub> ≥ λ<sub>2</sub> ≥ ⋯ ≥ λ<sub>n</sub> of an ergodic measure, let j be the largest index with ∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub> ≥ 0. The Kaplan–Yorke (Lyapunov) dimension is D<sub>KY</sub> = j + (∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub>) / \|λ<sub>j+1</sub>\|.

**Problem.** By the Douady–Oesterlé and Ledrappier–Young bounds, the Lyapunov dimension upper-bounds the Hausdorff dimension of an attractor, and the Kaplan–Yorke conjecture predicts exact equality for typical strange attractors.

**How the definition helps.** A j-dimensional volume grows at rate ∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub> while a (j+1)-dimensional volume shrinks at rate ∑<sub>i=1</sub><sup>j+1</sup> λ<sub>i</sub> &lt; 0, so the exact interpolated dimension where volume neither expands nor contracts bounds the invariant set's dimension (our own). Proving exact equality for concrete non-uniform attractors remains subtle (our own).

**Wikipedia:** [Kaplan–Yorke conjecture](https://en.wikipedia.org/wiki/Kaplan%E2%80%93Yorke_conjecture). It says: “By arranging the Lyapunov exponents in order from largest to smallest λ<sub>1</sub> ≥ λ<sub>2</sub> ≥ ⋯ ≥ λ<sub>n</sub>, let j be the largest index for which ∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub> ≥ 0 and ∑<sub>i=1</sub><sup>j+1</sup> λ<sub>i</sub> &lt; 0. Then the conjecture is that the dimension of the attractor is D = j + (∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub>) / \|λ<sub>j+1</sub>\|.”

**Sources:**

- J. L. Kaplan and J. A. Yorke, Chaotic behavior of multidimensional difference equations, LNM 730 (1979)
- Ya. B. Pesin, Dimension Theory in Dynamical Systems (1997)

### Time-reversing involutions pair attractors and repellers without symplecticity

**Remember:** An involution R with R ∘ Φ<sub>t</sub> = Φ<sub>−t</sub> ∘ R maps every attractor to a mirror repeller and forces symmetric periodic orbits.

*True by definition.* Rank \#9269. MSC 37C79 (Symmetries and invariants of dynamical systems), 37C81. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A flow Φ<sub>t</sub> (or diffeomorphism f) is time-reversible if there is a smooth involution R (R² = id) conjugating forward evolution to backward evolution: R ∘ Φ<sub>t</sub> = Φ<sub>−t</sub> ∘ R (or R ∘ f = f⁻¹ ∘ R).

**Problem.** In a time-reversible system, every orbit meeting Fix(R) twice is periodic, every attractor has a mirror repeller under R, and reversible KAM theory produces invariant tori even in non-Hamiltonian systems.

**How the definition helps.** Because R reverses time, any trajectory starting on Fix(R) that hits Fix(R) again at time T/2 retraces its path symmetrically and closes at time T (Birkhoff's fixed-set method) (our own). Showing persistence of symmetric KAM tori around elliptic fixed points requires reversible normal-form estimates (our own).

**Wikipedia:** [Time reversibility](https://en.wikipedia.org/wiki/Time_reversibility). It says: “A deterministic process is time-reversible if the time-reversed process satisfies the same dynamic equations as the original process; in other words, the equations are invariant or symmetrical under a change in the sign of time.”

**Sources:**

- J. S. W. Lamb and J. A. G. Roberts, Time-reversal symmetry in dynamical systems: a survey, Physica D 112 (1998)

### Positive invariant volume excludes asymptotically stable sinks

**Remember:** A smooth positive invariant volume forbids any open ball from shrinking into a smaller one, ruling out sinks.

*Rules out counterexamples.* Rank \#11463. MSC 37C70 (Attractors and repellers of smooth dynamical systems and their topological structure), 37J60. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An invariant volume of a flow is a measure with a smooth positive density that gives each set and its image under the flow the same volume.

**Problem.** A smooth flow on a positive-dimensional manifold with a smooth positive invariant volume has no asymptotically stable equilibrium. Such an equilibrium keeps all close enough starting points close for all future time and attracts them.

**How the definition helps.** Asymptotic stability eventually sends a compact neighborhood of positive volume into a ball of smaller volume, which invariance forbids (our own). A positive density gives the neighborhood positive volume and small balls small volume (our own). Any invariant measure would not do: a damped pendulum preserves the point mass at its stable equilibrium (our own).

**Paper or page:** [Invariant measures as obstructions to attractors in dynamical systems and their role in nonholonomic mechanics](https://arxiv.org/abs/2404.14156v1). It says: “Then there are no invariant measures in the class 𝒜.”

**Sources:**

- [Invariant measures as obstructions to attractors in dynamical systems and their role in nonholonomic mechanics](https://arxiv.org/abs/2404.14156v1)

### Edge shifts turn periodic-point counts into a rational zeta function

**Remember:** Counting closed walks as tr(Aⁿ) turns the Artin–Mazur zeta function exp(∑ \|Fix(Tⁿ)\|zⁿ/n) into 1/det(I − zA).

*True by definition.* Rank \#11515. MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Artin–Mazur zeta function of a map T is exp(∑ₙ≥₁ \|Fix(Tⁿ)\| zⁿ/n), where Fix(Tⁿ) is the finite set of points fixed by Tⁿ. An edge shift is the left shift on the two-sided walks in a finite directed graph.

**Problem.** For an edge shift with adjacency matrix A, the zeta function is 1/det(I − zA). In particular, it is rational.

**How the definition helps.** A point fixed by Tⁿ is a closed n-step walk repeated forever, and the number of these walks with a chosen start is tr(Aⁿ) (our own). The formal identity ∑ₙ≥₁ tr(Aⁿ)zⁿ/n = −log det(I − zA) then gives the result by exponentiation. Every shift of finite type can be recoded as an edge shift, so its zeta function is rational too.

**Wikipedia:** [Subshift of finite type](https://en.wikipedia.org/wiki/Subshift_of_finite_type), [Artin–Mazur zeta function](https://en.wikipedia.org/wiki/Artin%E2%80%93Mazur_zeta_function). It says: “For subshifts of finite type, the zeta function is a rational function of z”

**Sources:**

- [M. Artin, B. Mazur, On periodic points, Ann. of Math. 81 (1965) 82–99](https://doi.org/10.2307/1970384)

### Koopman eigenfunction products add their flow exponents

**Remember:** Because Koopman eigenfunctions satisfy u(Φ<sub>t</sub>(x)) = e<sup>λt</sup>u(x), multiplying them multiplies factors and adds exponents.

*True by definition.* Rank \#11220. MSC 37C10 (Dynamics induced by flows and semiflows), 34C14. arXiv math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a flow Φ and a chosen space of scalar functions, a Koopman eigenfunction with exponent λ is a nonzero function u in that space whose value grows by the factor exp(λt) along every trajectory. That is, u(Φₜ(x)) = exp(λt)u(x) for every state x and time t.

**Problem.** Suppose two such functions have exponents λ and μ. If their product belongs to the chosen space and is nonzero somewhere, it has exponent λ + μ.

**How the definition helps.** Along a trajectory, the product of the two functions picks up the factor exp(λt)exp(μt) = exp((λ + μ)t). A matrix acting on state vectors has no such product rule (our own).

**Paper or page:** [Participation Factors for Nonlinear Autonomous Dynamical Systems in the Koopman Operator Framework](https://arxiv.org/abs/2409.10105v1). It says: “Furthermore, there exist Koopman eigenvalues j₁λ₁ + ⋯ + jₙλₙ for all j₁,…,jₙ ∈ ℕ₀ such that j₁ + ⋯ + jₙ &gt; 1”

**Sources:** none listed.

### Lefschetz numbers make the zeta function rational

**Remember:** Replacing fixed-point counts with homology traces turns the Lefschetz zeta into a rational ratio of determinants.

*True by definition.* Rank \#10190. MSC 37C25 (Fixed points and periodic points of dynamical systems; fixed-point index theory; local dynamics), 37C30, 55M20. arXiv math.DS, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be a continuous self-map of a finite polyhedron, and let Mᵢ be the map that f induces on the rational homology group Hᵢ. The Lefschetz number L(f) is the alternating sum of the traces of the maps Mᵢ. The Lefschetz zeta function is exp(∑ₙ≥₁ L(fⁿ)tⁿ/n).

**Problem.** The Lefschetz zeta function is the product of the factors det(I − tMᵢ), with exponent −1 for even i and +1 for odd i. So it is rational and does not change when f is continuously deformed.

**How the definition helps.** Since fⁿ induces Mᵢⁿ, the number L(fⁿ) is the alternating sum of the traces tr(Mᵢⁿ). The identity −log det(I − tM) = ∑ₙ≥₁ tr(Mⁿ)tⁿ/n turns each trace series into a determinant (our own). Homotopic maps induce the same maps Mᵢ, so a deformation does not change the product.

**Wikipedia:** [Lefschetz zeta function](https://en.wikipedia.org/wiki/Lefschetz_zeta_function). It says: “Thus it is a rational function. The polynomials occurring in the numerator and denominator are essentially the characteristic polynomials of the map induced by f on the various homology spaces.”

**Sources:** none listed.

### Rational angles let a billiard table unfold into a compact translation surface

**Remember:** Rational polygon angles generate a finite reflection group, gluing reflected copies into a translation surface.

*True by definition.* Rank \#13034. MSC 37C83 (Dynamical systems with singularities (billiards, etc.)), 37E35, 32G15. arXiv math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A simply connected polygon is rational if each of its angles is a rational multiple of π. Then the reflections in its sides, with their translation parts removed, generate a finite dihedral group G. The unfolding of the polygon takes one copy of the polygon for each element of G and glues each side of each copy, by a translation, to the same side of the copy reflected in that side.

**Problem.** The unfolding of a rational polygon is a compact translation surface, a surface glued from polygons by translations, and every billiard path in the polygon is the image of a straight line on this surface. So a billiard path takes only finitely many directions, and the billiard flow in a fixed direction is the straight-line flow on a compact translation surface.

**How the definition helps.** Reflecting the table at each bounce makes the path of the ball a straight line through the reflected copies, and two copies that differ by a translation count as the same copy. Rational angles are exactly what makes the group G finite, so that finitely many copies suffice and the surface is compact (our own). The usual phase space of the billiard is three-dimensional, the positions and directions of the ball; the unfolding replaces it by a surface on which each direction gives a flow (our own). The work moves into the study of straight-line flows on translation surfaces; for example, Kerckhoff, Masur and Smillie proved that the flow is uniquely ergodic in almost every direction, so that every infinite billiard path in such a direction spreads evenly over the table.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Namely, if all angles of the polygon P<sub>0</sub> are rational multiples of π there is ramified cover of this surface which is a translation surface, which can be constructed from a union of copies of P<sub>0</sub>. The dynamics of the billiard flow can then be studied through the geodesic flow on the translation surface.”

**Sources:**

- [R. H. Fox, R. B. Kershner, Concerning the transitive properties of geodesics on a rational polyhedron, Duke Mathematical Journal 2 (1936), no. 1, 147–150](https://doi.org/10.1215/S0012-7094-36-00213-2)
- [A. N. Zemlyakov, A. B. Katok, Topological transitivity of billiards in polygons, Mathematical Notes of the Academy of Sciences of the USSR 18 (1975), no. 2, 760–764](https://doi.org/10.1007/BF01818045)
- [S. Kerckhoff, H. Masur, J. Smillie, Ergodicity of billiard flows and quadratic differentials, Annals of Mathematics 124 (1986), no. 2, 293–311](https://doi.org/10.2307/1971280)

### Normalized transfer weights undo pullback composition

**Remember:** Summing f over T-preimages with weights summing to 1 gives a transfer operator that is a left inverse of pullback.

*True by definition.* Rank \#12086. MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37D35. arXiv math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A transfer operator for a map T sends a function f to a weighted sum of its values over the preimages of each point. It is normalized when the weights are nonnegative and add up to one at each point, so it averages f over each fiber.

**Problem.** A normalized transfer operator for a map T is a left inverse of composition with T: it sends f∘T back to f.

**How the definition helps.** Every preimage of y has the same value f(y) under f∘T, so the weighted sum is f(y) times the total weight, which is one (our own).

**Paper or page:** [Measurable multiresolution systems, endomorphisms, and representations of Cuntz relations](https://arxiv.org/abs/2304.14558v1). It says: “The adjoint operator Sσ\* is a transfer operator Sσ\*(g(f ∘ σ)) = f Sσ\*(g).”

**Sources:**

- [David Ruelle, Statistical mechanics of a one-dimensional lattice gas (1968)](https://doi.org/10.1007/BF01654281)

### A global hyperbolic splitting makes Anosov diffeomorphisms structurally stable

**Remember:** A uniform invariant splitting TM = Eˢ ⊕ Eᵘ makes Anosov diffeomorphisms C¹-open and structurally stable.

*Makes the theorem clean to state or prove.* Rank \#2914. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37C20. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A diffeomorphism f of a compact manifold M is Anosov if the tangent bundle splits continuously as TM = Eˢ ⊕ Eᵘ into Df-invariant subbundles with constants C &gt; 0 and 0 &lt; λ &lt; 1 such that ‖Dfⁿ v‖ ≤ Cλⁿ‖v‖ on Eˢ and ‖Df⁻ⁿ v‖ ≤ Cλⁿ‖v‖ on Eᵘ for all n ≥ 0.

**Problem.** Anosov's structural stability theorem: Anosov diffeomorphisms form an open set in Diff¹(M), and every C¹-close diffeomorphism g is topologically conjugate to f.

**How the definition helps.** Uniform cone contraction persists under C¹ perturbations, keeping the splitting hyperbolic (our own). In the space of continuous perturbations of the identity, splitting along Eˢ ⊕ Eᵘ makes the conjugacy operator invert cleanly by geometric series (Moser's proof), solving h ∘ f = g ∘ h directly (our own).

**Wikipedia:** [Anosov diffeomorphism](https://en.wikipedia.org/wiki/Anosov_diffeomorphism). It says: “Anosov proved that Anosov diffeomorphisms are structurally stable and form an open subset of mappings (flows) with the C¹ topology.”

**Sources:**

- D. V. Anosov, Geodesic flows on closed Riemannian manifolds of negative curvature, Proc. Steklov Inst. Math. 90 (1967)
- J. Moser, On a theorem of Anosov, J. Differential Equations 5 (1969) 411–440

### Exponential convergence defines smooth stable and unstable manifolds

**Remember:** Defining Wˢ(p) by exponential convergence makes the graph transform contract to a smooth invariant manifold.

*Makes the theorem clean to state or prove.* Rank \#4867. MSC 37D10 (Invariant manifold theory for dynamical systems), 37D05. arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a hyperbolic fixed point p of a diffeomorphism f (no Jacobian eigenvalue on the unit circle), the local stable manifold Wˢ<sub>loc</sub>(p) is the set of points whose forward iterates stay near p and converge to p; the local unstable manifold Wᵘ<sub>loc</sub>(p) does the same in backward time.

**Problem.** Stable manifold theorem: Wˢ<sub>loc</sub>(p) and Wᵘ<sub>loc</sub>(p) are smooth immersed submanifolds tangent at p to the contracting and expanding eigenspaces of Df(p), with matching dimensions.

**How the definition helps.** Rewriting invariance as a fixed point of the graph transform on Lipschitz graphs over the contracting eigenspace gives a contraction mapping (our own). Globalizing by backward (or forward) iterates builds the full immersed invariant manifolds Wˢ(p) and Wᵘ(p) (our own).

**Wikipedia:** [Stable manifold theorem](https://en.wikipedia.org/wiki/Stable_manifold_theorem). It says: “the stable manifold theorem is an important result about the structure of the set of orbits approaching a given hyperbolic fixed point. ... This manifold has dimension equal to the number of eigenvalues of the Jacobian matrix of the fixed point that are less than 1.”

**Sources:**

- J. Hadamard, Sur l'itération et les solutions asymptotiques des équations différentielles, Bull. Soc. Math. France 29 (1901) 224–228
- M. W. Hirsch, C. C. Pugh, and M. Shub, Invariant Manifolds, Lecture Notes in Math. 583 (1977)

### Oseledets splitting extends Lyapunov directions to smooth ergodic systems

**Remember:** Asymptotic log-norm growth rates of derivative cocycles yield an invariant Lyapunov filtration almost everywhere.

*Makes the theorem clean to state or prove.* Rank \#4366. MSC 37D25 (Nonuniformly hyperbolic systems (Lyapunov exponents, Pesin theory, etc.)), 37H15. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a measurable matrix cocycle A(n, x) = A(Tⁿ⁻¹x)⋯A(x) over a measure-preserving map T with log⁺‖A‖ ∈ L¹(μ), the Lyapunov exponent of a tangent vector v at x is λ(x, v) = lim<sub>n→∞</sub> (1/n) log‖A(n, x)v‖.

**Problem.** Oseledets multiplicative ergodic theorem: for μ-almost every x, the limits exist for all nonzero v and determine a strictly nested invariant filtration ℝᵈ = V₁(x) ⊃ ⋯ ⊃ Vₘ(x) ⊃ {0} (and an invariant direct-sum splitting when T is invertible), with constant exponents when μ is ergodic.

**How the definition helps.** Kingman's subadditive ergodic theorem applies to log‖∧ᵏ A(n, x)‖ to produce the sums of the top k exponents, while the eigenspaces of (A(n, x)ᵀ A(n, x))<sup>1/(2n)</sup> converge to the Oseledets subspaces (our own). This generalizes linear eigenvalues and uniform hyperbolicity to arbitrary nonuniformly hyperbolic smooth systems (our own).

**Wikipedia:** [Oseledets theorem](https://en.wikipedia.org/wiki/Oseledets_theorem). It says: “If λ₁ &gt; ⋯ &gt; λₘ are the different limits then there are subspaces ℝⁿ = R₁ ⊃ ... ⊃ Rₘ ⊃ Rₘ₊₁ = {0}, depending on x, such that the limit is λᵢ for u ∈ Rᵢ ∖ Rᵢ₊₁ and i = 1, ..., m.”

**Sources:**

- V. I. Oseledets, A multiplicative ergodic theorem: Lyapunov characteristic numbers for dynamical systems, Trans. Moscow Math. Soc. 19 (1968) 197–231
- L. Barreira and Ya. Pesin, Nonuniform Hyperbolicity (2007)

### A local hyperbolic bundle splitting isolates chaos on invariant subsets

**Remember:** Splitting T\_ΛM = Eˢ ⊕ Eᵘ uniformly on a subset Λ yields local shadowing and stability without global Anosov.

*Makes the theorem clean to state or prove.* Rank \#4084. MSC 37D05 (Dynamical systems with hyperbolic orbits and sets), 37D20. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A compact invariant subset Λ of a diffeomorphism f is a hyperbolic set if T\_ΛM splits into Df-invariant subbundles Eˢ ⊕ Eᵘ with constants C &gt; 0 and 0 &lt; λ &lt; 1 such that ‖Dfⁿ\|<sub>Eˢ</sub>‖ ≤ Cλⁿ and ‖Df⁻ⁿ\|<sub>Eᵘ</sub>‖ ≤ Cλⁿ for all n ≥ 0.

**Problem.** Every compact hyperbolic set Λ admits local stable and unstable manifolds, shadowing of pseudo-orbits, and local structural stability: every C¹-close diffeomorphism has a unique nearby hyperbolic set conjugate to Λ.

**How the definition helps.** Restricting the uniform hyperbolic splitting from the entire manifold M to a compact invariant subset Λ encompasses horseshoes and Axiom A attractors on spheres and manifolds that admit no global Anosov map (our own). An adapted Lyapunov metric replaces Cλⁿ by strict single-step contraction λ &lt; 1 (our own).

**Wikipedia:** [Hyperbolic set](https://en.wikipedia.org/wiki/Hyperbolic_set). It says: “In dynamical systems theory, a subset Λ of a smooth manifold M is said to be hyperbolic or to have a hyperbolic structure with respect to a smooth map f if its tangent bundle may be split into two invariant subbundles, one of which is contracting and the other is expanding under f, with respect to some Riemannian metric on M.”

**Sources:**

- S. Smale, Differentiable dynamical systems, Bull. AMS 73 (1967)
- A. Katok and B. Hasselblatt, Introduction to the Modern Theory of Dynamical Systems (1995)

### The variational principle links topological entropy to equilibrium measures

**Remember:** Maximizing metric entropy over invariant probabilities equals topological entropy, selecting equilibrium states.

*Makes the theorem clean to state or prove.* Rank \#3841. MSC 37D35 (Thermodynamic formalism, variational principles, equilibrium states for dynamical systems), 37B40, 37A35. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a continuous self-map f of a compact metric space X, an invariant Borel probability measure μ is a measure of maximal entropy (or an equilibrium state for potential φ when maximizing h\_μ(f) + ∫ φ dμ) if it achieves the supremum over all f-invariant probabilities.

**Problem.** Goodwyn–Dinaburg–Goodman variational principle: the topological entropy h(f) equals sup{h\_μ(f) : μ ∈ M(X, f)}, bridging topological and measure-theoretic dynamics.

**How the definition helps.** Any invariant measure spreads mass across separated orbits, bounding h\_μ(f) ≤ h(f); conversely, building orbit-average measures supported on maximally (n, ε)-separated sets realizes entropy arbitrarily close to h(f) (our own). Adding a potential φ generalizes this to topological pressure, whose maximizers are Gibbs and SRB measures (our own).

**Wikipedia:** [Topological entropy](https://en.wikipedia.org/wiki/Topological_entropy). It says: “Let f : X → X be a continuous transformation of a compact metric space X, let h\_μ(f) be the measure-theoretic entropy of f with respect to μ and let M(X, f) be the set of all f-invariant Borel probability measures on X. Then the variational principle for entropy states that h(f) = sup {h\_μ(f) : μ ∈ M(X, f)}.”

**Sources:**

- T. N. T. Goodman, Relating topological entropy and measure entropy, Bull. London Math. Soc. 3 (1971) 176–180
- P. Walters, A variational principle for the pressure of continuous transformations, Amer. J. Math. 97 (1975) 937–971

### Axiom A splits hyperbolic nonwandering dynamics into basic sets

**Remember:** Hyperbolic Ω(f) with dense periodic points splits Ω(f) into finitely many disjoint transitive basic sets.

*Makes the theorem clean to state or prove.* Rank \#4737. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37D05. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A diffeomorphism f of a compact manifold satisfies Smale's Axiom A if its nonwandering set Ω(f) is a compact hyperbolic set and the periodic points of f are dense in Ω(f).

**Problem.** Smale's spectral decomposition theorem: for every Axiom A diffeomorphism, Ω(f) decomposes uniquely into finitely many disjoint compact invariant topologically transitive pieces (basic sets), each admitting a Markov partition.

**How the definition helps.** Uniform hyperbolicity gives local stable and unstable manifolds of uniform size on Ω(f), while dense periodic points ensure local product structure: nearby Wˢ(x) and Wᵘ(y) intersect inside Ω(f) (our own). Defining an equivalence relation by mutual transverse intersections partitions compact Ω(f) into finitely many open-and-closed transitive basic sets (our own).

**Wikipedia:** [Axiom A](https://en.wikipedia.org/wiki/Axiom_A). It says: “The nonwandering set of f, Ω(f), is a hyperbolic set and compact. The set of periodic points of f is dense in Ω(f). ... Rufus Bowen showed that the non-wandering set Ω(f) of any axiom A diffeomorphism supports a Markov partition.”

**Sources:**

- S. Smale, Differentiable dynamical systems, Bull. Amer. Math. Soc. 73 (1967) 747–817
- R. Bowen, Equilibrium States and the Ergodic Theory of Anosov Diffeomorphisms (1975)

### Morse–Smale gradient flows compute manifold homology from connecting orbits

**Remember:** Counting signed gradient orbits between consecutive-index critical points of a Morse–Smale flow recovers singular homology.

*Makes the theorem clean to state or prove.* Rank \#4146. MSC 37D15 (Morse-Smale systems), 58E05. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Morse function f on a closed Riemannian manifold M whose negative gradient flow is Morse–Smale (stable and unstable manifolds of critical points meet transversely), the Morse complex is generated by critical points graded by Morse index, with boundary counting index-difference-1 connecting trajectories.

**Problem.** The homology of the Morse–Smale gradient complex satisfies ∂² = 0 and is canonically isomorphic to the singular homology of M, yielding the Morse inequalities directly.

**How the definition helps.** Transversality makes the moduli space of index-difference-2 trajectories a compact 1-manifold whose boundary points are exactly broken pairs of index-1 orbits, so signed boundary counts cancel identically to give ∂² = 0 (our own). Proving independence of metric and function via continuation maps inspired Floer homology (our own).

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “It is constructed using the smooth structure and an auxiliary metric on the manifold, but turns out to be topologically invariant, and is in fact isomorphic to singular homology.”

**Sources:**

- E. Witten, Supersymmetry and Morse theory, J. Diff. Geom. 17 (1982)
- M. Schwarz, Morse Homology (1993)

### The Lorenz attractor shows singular hyperbolicity produces robust 3D chaos

**Remember:** A saddle equilibrium embedded in a hyperbolic butterfly flow yields a singular-hyperbolic attractor surviving perturbations.

*Makes the theorem clean to state or prove.* Rank \#4009. MSC 37D45 (Strange attractors, chaotic dynamics of systems with hyperbolic behavior), 37C70. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Lorenz system is the 3D quadratic ODE x′ = σ(y − x), y′ = x(ρ − z) − y, z′ = xy − βz (classically σ = 10, ρ = 28, β = 8/3). Its geometric attractor contains a saddle equilibrium at the origin accumulated by chaotic trajectories.

**Problem.** By Tucker's theorem (Smale's 14th problem), the classical Lorenz equations support a robust strange attractor with a unique SRB measure, positive Lyapunov exponent, and a singular-hyperbolic splitting.

**How the definition helps.** Because the attractor contains a fixed point, it cannot be uniformly hyperbolic (Axiom A); Morales–Pacifico–Pujals's singular hyperbolicity (a contracting bundle plus an area-expanding center-unstable bundle) restores robustness and cone fields (our own). Rigorously verifying the return-map cone conditions for the original Lorenz ODE required Tucker's interval-arithmetic proof (1999) (our own).

**Wikipedia:** [Lorenz system](https://en.wikipedia.org/wiki/Lorenz_system). It says: “For certain values of its parameters, the system's solutions form a complex, looping pattern known as the Lorenz attractor.”

**Sources:**

- E. N. Lorenz, Deterministic nonperiodic flow, J. Atmos. Sci. 20 (1963)
- W. Tucker, A rigorous ODE solver and Smale's 14th problem, Found. Comput. Math. 2 (2002)

### Markov rectangles give finite-type coding

**Remember:** Markov rectangles whose stable slices map in and unstable slices cross over give hyperbolic sets SFT coding.

*Makes the theorem clean to state or prove.* Rank \#5648. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37B10. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov partition of a hyperbolic set is a finite cover by closed rectangles with disjoint relative interiors, under conditions that we omit. Let the map f send an interior point x of a rectangle R into the interior of a rectangle S. Then f maps the stable slice of R through x into that of S, and the unstable slice over the whole unstable slice of S.

**Problem.** Let a diffeomorphism have a compact hyperbolic set made of the orbits that stay in a given neighborhood for all time. For a fine enough Markov partition, a continuous onto map codes this set by the shift on two-sided sequences of rectangles with allowed consecutive pairs.

**How the definition helps.** The slice conditions let any itinerary with allowed consecutive pairs extend one step at a time, so allowed pairs are enough (our own). Compactness gives a point for each infinite itinerary, and expansivity makes it unique for small rectangles, which also gives continuity. Boundary points may have several itineraries, and Bowen’s coding theorem gives surjectivity.

**Wikipedia:** [Markov partition](https://en.wikipedia.org/wiki/Markov_partition). It says: “the movement of a trajectory from one open cover to the next is determined only by the most recent cover, and not the history of the system.”

**Paper or page:** [Geometric Markov partitions for pseudo-Anosov homeomorphisms with prescribed combinatorics](https://arxiv.org/abs/2409.03066v1). It says: “is a continuous, surjective, and finite-to-one map.”

**Sources:**

- [Rufus Bowen, Markov Partitions for Axiom A Diffeomorphisms (1970)](https://doi.org/10.2307/2373370)

### Negative curvature splits geodesic flow into Anosov horocycle bundles

**Remember:** On negatively curved surfaces, horocycles give an Anosov splitting, making the geodesic flow ergodic.

*True by definition.* Rank \#367. MSC 37D40 (Dynamical systems of geometric origin and hyperbolicity (geodesic and horocycle flows, etc.)), 37A25. arXiv math.DS, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The geodesic flow gₜ on the unit tangent bundle T¹M of a Riemannian manifold moves each unit vector along its unit-speed geodesic for time t. On a hyperbolic surface Γ∖PSL(2, ℝ), gₜ is right translation by diag(e<sup>t/2</sup>, e<sup>−t/2</sup>), while upper and lower unipotent subgroups sweep out stable and unstable horocycles.

**Problem.** On every compact negatively curved surface, the geodesic flow is an Anosov flow and is ergodic with respect to the Liouville measure (Hopf's theorem).

**How the definition helps.** Lie-bracket commutation (or negative curvature Jacobi fields) contracts stable horocycle vectors as e⁻ᵗ and expands unstable ones as eᵗ, giving the Anosov splitting immediately (our own). By Hopf's argument, forward Birkhoff averages are constant along stable leaves and backward averages along unstable leaves, so transversality forces them constant almost everywhere (our own).

**Wikipedia:** [Anosov diffeomorphism](https://en.wikipedia.org/wiki/Anosov_diffeomorphism), [Geodesic](https://en.wikipedia.org/wiki/Geodesic). It says: “The length of a vector v ∈ E<sub>q</sub>⁺ expands exponentially as exp(t) under the action of gₜ. The length of a vector v ∈ E<sub>q</sub>⁻ shrinks exponentially as exp(−t) under the action of gₜ. Vectors in E<sub>q</sub>⁰ are unchanged.”

**Sources:**

- E. Hopf, Statistik der geodätischen Linien in Mannigfaltigkeiten negativer Krümmung, Ber. Verh. Sächs. Akad. Wiss. Leipzig 91 (1939) 261–304
- D. V. Anosov, Geodesic flows on closed Riemannian manifolds of negative curvature (1967)

### Perron–Frobenius eigenvectors drive mixing and entropy in hyperbolic shifts

**Remember:** A primitive transition matrix has leading eigenvalue λ, giving shift entropy log λ and the Parry measure.

*True by definition.* Rank \#6467. MSC 37D20 (Uniformly hyperbolic systems (expanding, Anosov, Axiom A, etc.)), 37B10, 15B48. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A nonnegative square matrix A is primitive if some power Aᵏ has strictly positive entries. Its Perron–Frobenius eigenvalue λ &gt; 0 is its unique eigenvalue of largest modulus, with strictly positive left and right eigenvectors.

**Problem.** For a mixing shift of finite type with transition matrix A, the topological entropy equals log λ, and normalizing the left and right Perron–Frobenius eigenvectors constructs the unique measure of maximal entropy (the Parry measure).

**How the definition helps.** Counting length-n words is literally summing entries of Aⁿ, so Perron–Frobenius asymptotics Aⁿ \~ λⁿ v wᵀ yield both the exact growth rate log λ and the explicit Markov transition probabilities of the Parry measure in closed form (our own). Proving Perron–Frobenius uses the Brouwer fixed-point theorem or Hilbert's projective metric on the positive cone (our own).

**Wikipedia:** [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “In matrix theory, the Perron–Frobenius theorem, proved in its first part by Oskar Perron (1907) and extended by Georg Frobenius (1912), asserts that a real square matrix with positive entries has a unique eigenvalue of largest magnitude and that eigenvalue is real.”

**Sources:**

- W. Parry, Intrinsic Markov chains, Trans. AMS 112 (1964)
- D. Lind and B. Marcus, An Introduction to Symbolic Dynamics and Coding (1995)

### The Hénon map models non-uniformly hyperbolic strange attractors in the plane

**Remember:** Folding the plane via (x, y) ↦ (1 − ax² + y, bx) contracts area by \|b\| and yields Benedicks–Carleson strange attractors.

*Makes the theorem clean to state or prove.* Rank \#3886. MSC 37D45 (Strange attractors, chaotic dynamics of systems with hyperbolic behavior), 37D25. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Hénon map on ℝ² is H<sub>a,b</sub>(x, y) = (1 − ax² + y, bx), an invertible polynomial diffeomorphism with constant Jacobian determinant −b (classically a = 1.4, b = 0.3).

**Problem.** By the Benedicks–Carleson theorem, for small b &gt; 0 there is a positive-measure set of parameters a near 2 for which H<sub>a,b</sub> possesses a genuinely non-uniformly hyperbolic strange attractor (closure of the unstable manifold) carrying a unique SRB measure.

**How the definition helps.** Treating H<sub>a,b</sub> for small b as a 2D perturbation of the 1D quadratic map 1 − ax² lets critical-point exclusion methods control homoclinic tangencies where stable and unstable directions fold together (our own). Inductively excising bad parameter intervals to maintain exponential derivative growth is the formidable Benedicks–Carleson argument (our own).

**Wikipedia:** [Hénon map](https://en.wikipedia.org/wiki/H%C3%A9non_map). It says: “The Hénon attractor is a fractal, smooth in one direction and a Cantor set in another.”

**Sources:**

- M. Hénon, A two-dimensional mapping with a strange attractor, Comm. Math. Phys. 50 (1976)
- M. Benedicks and L. Carleson, The dynamics of the Hénon map, Ann. of Math. 133 (1991)

### Horocycle flows sweep orthogonal hyperbolic spheres into uniquely ergodic motion

**Remember:** Flowing at unit speed along curves orthogonal to parallel geodesics gives a minimal, uniquely ergodic flow.

*True by definition.* Rank \#6603. MSC 37D40 (Dynamical systems of geometric origin and hyperbolicity (geodesic and horocycle flows, etc.)), 37A17. arXiv math.DS, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A horocycle in the hyperbolic plane is a curve of constant geodesic curvature 1 orthogonal to a family of asymptotic geodesics converging to one boundary point. On a compact hyperbolic surface, the horocycle flow moves unit vectors at unit speed along their horocycles.

**Problem.** On every compact hyperbolic surface, the horocycle flow is minimal (Hedlund), uniquely ergodic (Furstenberg), and mixing of all orders (Marcus), while having zero topological entropy.

**How the definition helps.** Because geodesic flow contracts horocycles exponentially (g<sub>t</sub> h<sub>s</sub> g<sub>−t</sub> = h\_{e<sup>−t</sup>s}), pushing a horocycle segment forward stretches it uniformly across the surface, allowing Furstenberg to deduce unique ergodicity from renormalization by g<sub>t</sub> (our own). On finite-area noncompact cusped surfaces, periodic closed horocycles appear around cusps (Dani's classification) (our own).

**Wikipedia:** [Horocycle](https://en.wikipedia.org/wiki/Horocycle). It says: “In hyperbolic geometry, a horocycle (from Greek roots meaning "boundary circle"), sometimes called an oricycle or limit circle, is a curve of constant curvature where all the perpendicular geodesics (normals) through a point on a horocycle are limiting parallel, and all converge asymptotically to a single ideal point called the centre of the horocycle.”

**Sources:**

- G. A. Hedlund, Fuchsian groups and transitive horocycles, Duke Math. J. 2 (1936)
- H. Furstenberg, The unique ergodicity of the horocycle flow, LNM 318 (1973)

### Transversality excludes fragile saddle connections in Morse–Smale flows

**Remember:** Finitely many hyperbolic limit orbits with transverse intersections make Morse–Smale flows structurally stable.

*Rules out counterexamples.* Rank \#12380. MSC 37D15 (Morse-Smale systems), 37C20, 37E35. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth flow on a closed manifold is Morse–Smale if two conditions hold. Its nonwandering set consists of finitely many hyperbolic equilibria and periodic orbits, and their stable and unstable manifolds meet transversely. Transversely means that at every intersection point the two tangent spaces together span the tangent space of the manifold.

**Problem.** Morse–Smale flows on closed manifolds are structurally stable. On closed orientable surfaces, Peixoto’s theorem says that structural stability is equivalent to the Morse–Smale condition.

**How the definition helps.** On a surface, an orbit joining two saddles lies in a one-dimensional stable and a one-dimensional unstable manifold, which share its tangent line and so do not span (our own). Such a connection breaks under a small perturbation, as when one tilts an upright torus. The Palis–Smale theorem gives structural stability, and Peixoto’s theorem gives the converse on closed orientable surfaces (our own).

**Wikipedia:** [Morse–Smale system](https://en.wikipedia.org/wiki/Morse%E2%80%93Smale_system), [Peixoto's theorem](https://en.wikipedia.org/wiki/Peixoto%27s_theorem). It says: “the stable and unstable manifolds of the saddle points do not intersect transversely, so the height function does not satisfy the Morse-Smale condition.”

**Sources:**

- [S. Smale, Morse inequalities for a dynamical system, Bulletin of the American Mathematical Society 66 (1960) 43–49](https://doi.org/10.1090/S0002-9904-1960-10386-2)

### Nielsen–Thurston classification splits surface maps into three canonical types

**Remember:** Every compact surface homeomorphism is isotopic to a periodic, curve-preserving reducible, or pseudo-Anosov canonical map.

*Makes the theorem clean to state or prove.* Rank \#3400. MSC 37E30 (Dynamical systems involving homeomorphisms and diffeomorphisms of planes and surfaces), 57K20. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A homeomorphism g of a compact orientable surface S is periodic if gⁿ = id for some n ≥ 1, reducible if it preserves a nonempty finite collection of disjoint essential simple closed curves, and pseudo-Anosov if it stretches and contracts a transverse pair of singular measured foliations.

**Problem.** By the Nielsen–Thurston classification theorem, every orientation-preserving homeomorphism of a compact orientable surface is isotopic to one that is periodic, reducible, or pseudo-Anosov.

**How the definition helps.** Compactifying Teichmüller space by projective measured foliations turns the isotopy action into a homeomorphism of a closed ball; Brouwer's fixed-point theorem immediately yields either an interior fixed point (periodic) or a boundary fixed foliation (reducible or pseudo-Anosov) (our own). Upgrading a boundary fixed foliation into a canonical map requires careful Teichmüller geometry (our own).

**Wikipedia:** [Nielsen–Thurston classification](https://en.wikipedia.org/wiki/Nielsen%E2%80%93Thurston_classification). It says: “Given a homeomorphism f : S → S, there is a map g isotopic to f such that at least one of the following holds: g is periodic, i.e. some power of g is the identity; g preserves some finite union of disjoint simple closed curves on S (in this case, g is called reducible); or g is pseudo-Anosov.”

**Sources:**

- W. P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bull. AMS 19 (1988)
- A. Fathi, F. Laudenbach, and V. Poénaru, Thurston's Work on Surfaces (2012)

### Feigenbaum universality pins down identical scaling ratios across unimodal cascades

**Remember:** Parameter gaps shrink by δ ≈ 4.6692 in every quadratic cascade, fixed by a universal doubling fixed point.

*Makes the theorem clean to state or prove.* Rank \#2702. MSC 37E20 (Universality and renormalization of dynamical systems), 37G15, 37F25. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a one-parameter family of unimodal maps undergoing successive period-doubling bifurcations at parameters a<sub>1</sub>, a<sub>2</sub>, …, the first Feigenbaum constant is the limiting ratio δ = lim<sub>n→∞</sub> (a<sub>n−1</sub> − a<sub>n−2</sub>) / (a<sub>n</sub> − a<sub>n−1</sub>) ≈ 4.6692016, while α ≈ 2.5029078 gives the spatial rescaling ratio near the critical point.

**Problem.** Every smooth one-parameter unimodal family with a nondegenerate quadratic maximum displays the exact same universal constants δ and α at the accumulation of period doubling.

**How the definition helps.** Rescaling the second iterate f ∘ f near the critical point defines a period-doubling renormalization operator ℛ; its unique fixed point g with a single unstable eigenvalue δ forces all generic families crossing the codimension-1 stable manifold to approach the cascade at rate δ (our own). Proving existence and hyperbolicity of g was achieved by Lanford, Sullivan, McMullen, and Lyubich (our own).

**Wikipedia:** [Feigenbaum constants](https://en.wikipedia.org/wiki/Feigenbaum_constants). It says: “Feigenbaum originally related the first constant to the period-doubling bifurcations in the logistic map, but also showed it to hold for all one-dimensional maps with a single quadratic maximum.”

**Sources:**

- M. J. Feigenbaum, Quantitative universality for a class of nonlinear transformations, J. Stat. Phys. 19 (1978)
- O. E. Lanford, A computer-assisted proof of the Feigenbaum conjectures, Bull. AMS 6 (1982)

### Pseudo-Anosov maps minimize entropy and periodic points in their isotopy class

**Remember:** Stretching transverse measured foliations by λ &gt; 1 and λ⁻¹ gives a canonical surface map minimizing entropy at log λ.

*Makes the theorem clean to state or prove.* Rank \#2809. MSC 37E30 (Dynamical systems involving homeomorphisms and diffeomorphisms of planes and surfaces), 37B40, 57K20. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A homeomorphism f of a closed surface S is pseudo-Anosov if it preserves two transverse singular measured foliations Fˢ and Fᵘ, scaling their transverse measures by 1/λ and λ for a dilatation λ &gt; 1.

**Problem.** A pseudo-Anosov map has topological entropy log λ, is topologically mixing with a Markov partition, and achieves both the minimum topological entropy and the minimum number of periodic points of every period among all homeomorphisms isotopic to it.

**How the definition helps.** Because every curve transverse to the foliations stretches by the exact factor λ per iterate, Markov rectangles built from foliation segments immediately compute h<sub>top</sub>(f) = log λ and force every isotopic map to have at least as much growth and as many Nielsen classes (our own). Constructing explicit pseudo-Anosov maps via products of Dehn twists is Penner's and Thurston's construction (our own).

**Wikipedia:** [Pseudo-Anosov map](https://en.wikipedia.org/wiki/Pseudo-Anosov_map). It says: “A homeomorphism f: S → S of a closed surface S is called pseudo-Anosov if there exists a transverse pair of measured foliations on S, Fˢ (stable) and Fᵘ (unstable), and a real number λ &gt; 1 such that the foliations are preserved by f and their transverse measures are multiplied by 1/λ and λ.”

**Sources:**

- A. Casson and S. Bleiler, Automorphisms of Surfaces after Nielsen and Thurston (1988)
- B. Farb and D. Margalit, A Primer on Mapping Class Groups (2012)

### Negative Schwarzian derivative forces attracting cycles to capture critical points

**Remember:** Sf &lt; 0 persists under all iterates, forbidding local minima of \|Dfⁿ\| so every attracting cycle traps a critical point.

*Rules out counterexamples.* Rank \#3861. MSC 37E05 (Dynamical systems involving maps of the interval), 37E15, 39A28. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schwarzian derivative of a C³ real map f is (Sf)(x) = f‴(x)/f′(x) − (3/2)(f″(x)/f′(x))². It satisfies the chain rule S(f ∘ g) = ((Sf) ∘ g)(g′)² + Sg.

**Problem.** By Singer's theorem, if a C³ interval map has Sf &lt; 0 everywhere, then the immediate basin of every attracting periodic orbit contains either a critical point or a boundary endpoint; hence a unimodal map with Sf &lt; 0 has at most one attracting cycle.

**How the definition helps.** Because the chain rule adds two negative terms weighted by (g′)² ≥ 0, Sf &lt; 0 automatically propagates to every iterate fⁿ; negative Schwarzian forbids \|fⁿ′\| from having a positive local minimum, preventing an attracting cycle from shielding itself from critical points (our own). Checking Sf &lt; 0 on quadratic polynomials like rx(1 − x) takes one line (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “When f and g are smooth real-valued functions, this implies that all iterations of a function with negative (or positive) Schwarzian will remain negative (resp. positive), a fact of use in the study of one-dimensional dynamics.”

**Sources:**

- D. Singer, Stable orbits and bifurcation of maps of the interval, SIAM J. Appl. Math. 35 (1978)
- W. de Melo and S. van Strien, One-Dimensional Dynamics (1993)

### Milnor–Thurston kneading theory computes interval entropy from critical orbits

**Remember:** Signed itineraries of turning points form a kneading power series D(t) whose smallest positive root r gives entropy log(1/r).

*Makes the theorem clean to state or prove.* Rank \#7660. MSC 37E05 (Dynamical systems involving maps of the interval), 37B40, 37E15. arXiv math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a piecewise monotone interval map f, the kneading sequence records which monotone laps the orbit of each turning point visits, with signs tracking orientation reversal. Assembling these signs yields the kneading determinant power series D(t).

**Problem.** By Milnor–Thurston kneading theory, the topological entropy of f equals log(1/r) where r is the smallest positive root of D(t), and f is semi-conjugate to a piecewise linear map of constant slope e<sup>h(f)</sup>.

**How the definition helps.** Encoding turning-point orbits with orientation signs turns lap counts of fⁿ into a formal power series whose reciprocal is D(t), so the radius of convergence of lap growth is directly the smallest zero of D(t) (our own). Establishing monotonicity of entropy for the real quadratic family from kneading theory required complex quadratic-like rigidity (Douady–Hubbard–Thurston) (our own).

**Wikipedia:** [Milnor–Thurston kneading theory](https://en.wikipedia.org/wiki/Milnor%E2%80%93Thurston_kneading_theory). It says: “Applications of the theory include piecewise linear models, counting of fixed points, computing the total variation, and constructing an invariant measure with maximal entropy.”

**Sources:**

- J. Milnor and W. Thurston, On iterated maps of the interval, LNM 1342 (1988)

### Dehn twists generate the mapping class group by localized annular shears

**Remember:** Shearing an annulus around a simple curve by one turn generates all mapping classes and builds pseudo-Anosovs.

*True by definition.* Rank \#2557. MSC 37E30 (Dynamical systems involving homeomorphisms and diffeomorphisms of planes and surfaces), 57K20. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Dehn twist about a simple closed curve c on an orientable surface S is the homeomorphism supported on an annular neighborhood A ≅ S¹ × \[0, 1\] of c given by (e<sup>iθ</sup>, t) ↦ (e<sup>i(θ+2πt)</sup>, t) and equal to the identity outside A.

**Problem.** By the Dehn–Lickorish theorem, the mapping class group of any closed orientable surface is generated by finitely many Dehn twists; furthermore, combining opposite Dehn twists along two filling multicurves produces pseudo-Anosov maps (Thurston, Penner).

**How the definition helps.** Supporting the shear strictly inside an annulus lets Dehn twists compose cleanly on disjoint curves while cutting and regluing transverse curves with an explicit intersection-number action (our own). Showing that finitely many explicit curves suffice to generate every mapping class is Lickorish's inductive curve-complexity reduction (our own).

**Wikipedia:** [Dehn twist](https://en.wikipedia.org/wiki/Dehn_twist). It says: “Let f be the map from S to itself which is the identity outside of A and inside A we have f(s, t) = (s e<sup>2πit</sup>, t). Then f is a Dehn twist about the curve c.”

**Sources:**

- W. B. R. Lickorish, A finite set of generators for the homeotopy group of a 2-manifold, Proc. Cambridge Philos. Soc. 60 (1964)
- B. Farb and D. Margalit, A Primer on Mapping Class Groups (2012)

### Holomorphic quadratic differentials give surfaces transverse measured foliations

**Remember:** Writing q = f(z) dz² gives flat coordinates w = ∫ √q whose horizontal and vertical lines are transverse measured foliations.

*Makes the theorem clean to state or prove.* Rank \#1766. MSC 37E35 (Flows on surfaces), 30F30, 32G15. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A holomorphic quadratic differential q on a Riemann surface is a holomorphic section of the symmetric square of the cotangent bundle, written locally as f(z) dz ⊗ dz. Away from zeros, natural coordinates w = ∫ √q make q = dw².

**Problem.** Every nonzero holomorphic quadratic differential induces a flat singular Euclidean metric \|q\| and a pair of orthogonal measured foliations (Re w = const, Im w = const) with pronged saddle singularities at the zeros of q, realizing all pseudo-Anosov invariant foliations (Hubbard–Masur).

**How the definition helps.** Taking the square root √q turns q into flat half-translation charts with transition maps w ↦ ±w + c, so \|dx\| and \|dy\| are automatically chart-invariant transverse measures along the vertical and horizontal foliations (our own). Relating the Teichmüller geodesic flow on quadratic differentials to surface dynamics is the foundation of Masur–Veech theory (our own).

**Wikipedia:** [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “A holomorphic quadratic differential q determines a Riemannian metric \|q\| on the complement of its zeroes.”

**Sources:**

- K. Strebel, Quadratic Differentials (1984)
- H. Masur, Interval exchange transformations and measured foliations, Ann. of Math. 115 (1982)

### Interval exchanges generalize circle rotations to flat-surface return maps

**Remember:** Cutting \[0, 1) and permuting pieces by translation preserves length and models surface-flow return maps.

*Makes the theorem clean to state or prove.* Rank \#10950. MSC 37E05 (Dynamical systems involving maps of the interval), 37E35, 37A05. arXiv math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An interval exchange transformation (IET) partitions \[0, 1) into finitely many subintervals of lengths λ<sub>1</sub>, …, λ<sub>n</sub> and rearranges them rigidly by pure translations according to a permutation π.

**Problem.** Every interval exchange transformation preserves Lebesgue measure and has zero topological entropy; first-return maps of directional flows on translation surfaces and rational polygonal billiards are IETs.

**How the definition helps.** Rigidly translating subintervals keeps Lebesgue measure invariant automatically and produces only linear word complexity, giving zero entropy while capturing all recurrence of area-preserving surface flows on a 1D cross-section (our own). Rauzy–Veech induction renormalizes IETs into a continued-fraction-like acceleration (our own).

**Wikipedia:** [Interval exchange transformation](https://en.wikipedia.org/wiki/Interval_exchange_transformation). It says: “The phase space consists of the unit interval, and the transformation acts by cutting the interval into several subintervals, and then permuting these subintervals. They arise naturally in the study of polygonal billiards and in area-preserving flows.”

**Sources:**

- M. Keane, Interval exchange transformations, Math. Z. 141 (1975)
- M. Viana, Ergodic theory of interval exchange maps, Rev. Mat. Complut. 19 (2006)

### Nielsen fixed-point classes give a homotopy lower bound sharper than Lefschetz

**Remember:** Grouping fixed points joined by paths with f(c) ≃ c separates essential classes that cannot cancel under any homotopy.

*Makes the theorem clean to state or prove.* Rank \#8291. MSC 37E15 (Combinatorial dynamics (types of periodic orbits)), 55M20, 37C25. arXiv math.DS, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two fixed points x, y of a self-map f: X → X lie in the same Nielsen class if there is a path c from x to y such that f(c) is homotopic to c relative to endpoints. The Nielsen number N(f) counts essential classes—those with nonzero fixed-point index.

**Problem.** Every map g homotopic to f has at least N(f) fixed points, and on surfaces of negative Euler characteristic or manifolds of dimension ≥ 3, Wecken's theorem shows N(f) is the exact minimum number of fixed points in the homotopy class.

**How the definition helps.** While the Lefschetz number sums all indices together (allowing opposite signs to cancel globally), Nielsen classes forbid cancellation across distinct homotopy classes of connecting paths, locking at least one fixed point inside every essential class (our own). Computing N(f) on surfaces links directly to Nielsen–Thurston periodic-orbit forcing (our own).

**Wikipedia:** [Nielsen theory](https://en.wikipedia.org/wiki/Nielsen_theory). It says: “We say that x is equivalent to y if and only if there exists a path c from x to y with f(c) homotopic to c as paths. The equivalence classes with respect to this relation are called the Nielsen classes of f”

**Sources:**

- B. Jiang, Lectures on Nielsen Fixed Point Theory, Contemp. Math. 14 (1983)

### Misiurewicz preperiodic critical points banish sinks and yield smooth measures

**Remember:** Landing the critical point on an unstable cycle keeps returns away from 0, yielding a smooth invariant measure.

*Rules out counterexamples.* Rank \#10810. MSC 37E05 (Dynamical systems involving maps of the interval), 37C40. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A parameter of a unimodal interval map (such as the quadratic family x ↦ rx(1 − x)) is a Misiurewicz point if the critical point is strictly preperiodic—it lands on a repelling periodic cycle after finitely many steps without being periodic itself.

**Problem.** By Misiurewicz's theorem, every unimodal map with negative Schwarzian derivative and a Misiurewicz critical point has no attracting cycles and admits a unique ergodic absolutely continuous invariant probability measure.

**How the definition helps.** Because the forward critical orbit stays bounded away from the critical point itself, Singer's theorem rules out attracting cycles and bounded distortion holds on all backward branches, giving uniform expansion outside the critical neighborhood (our own). Jakobson's theorem later proved that absolutely continuous invariant measures occur on a positive-measure parameter set (our own).

**Wikipedia:** [Misiurewicz point](https://en.wikipedia.org/wiki/Misiurewicz_point). It says: “In mathematics, a Misiurewicz point is a parameter value in the Mandelbrot set (the parameter space of complex quadratic maps) and also in real quadratic maps of the interval for which the critical point is strictly pre-periodic (i.e., it becomes periodic after finitely many iterations but is not periodic itself).”

**Sources:**

- M. Misiurewicz, Absolutely continuous measures for certain maps of an interval, Publ. Math. IHÉS 53 (1981)

### Arnold tongues show rational mode-locking occupies open parameter wedges

**Remember:** Persistent hyperbolic cycles widen each rational rotation number p/q into an open mode-locked Arnold tongue.

*Makes the theorem clean to state or prove.* Rank \#5317. MSC 37E10 (Dynamical systems involving maps of the circle), 37E45, 70K30. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For the two-parameter standard circle map θ<sub>n+1</sub> = θ<sub>n</sub> + Ω − (K/2π) sin(2πθ<sub>n</sub>) mod 1, the p/q Arnold tongue is the set of parameters (Ω, K) where the rotation number equals the rational p/q.

**Problem.** At K &gt; 0, each rational rotation number p/q occupies a tongue of nonempty interior in parameter space (phase-locking), while the rotation number varies continuously as a devil's staircase with flat rational plateaus.

**How the definition helps.** When a rational orbit is hyperbolic, its fixed points of F<sup>q</sup> − p survive small changes in Ω and K by the implicit function theorem, locking the rotation number at p/q across an open wedge rather than a single curve (our own). At the critical line K = 1, the irrational parameters shrink to a Cantor set of Hausdorff dimension \~0.87 (our own).

**Wikipedia:** [Arnold tongue](https://en.wikipedia.org/wiki/Arnold_tongue). It says: “The regions of constant rotation number have been observed, for some dynamical systems, to form geometric shapes that resemble tongues, in which case they are called Arnold tongues.”

**Sources:**

- V. I. Arnold, Small denominators I. Mapping the circle onto itself, Izv. Akad. Nauk SSSR 25 (1961)

### Bounded variation excludes wandering intervals

**Remember:** Bounded variation of log f′ on the circle controls distortion, ruling out wandering intervals (Denjoy).

*Rules out counterexamples.* Rank \#11555. MSC 37E45 (Rotation numbers and vectors), 37E10. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A circle diffeomorphism f has derivative of bounded variation when the total change of f′ is bounded. That is, over every finite ordered partition of the circle, the sum of \|f′(xᵢ₊₁) − f′(xᵢ)\| stays below one bound.

**Problem.** Let an orientation-preserving circle diffeomorphism have irrational rotation number and derivative of bounded variation. Then it has no wandering interval, an open interval with pairwise disjoint forward images, and a homeomorphism conjugates it to a rotation.

**How the definition helps.** Since f′ is positive and continuous, log f′ also has bounded variation, and this variation bounds the log distortion of every iterate on an interval with disjoint images (our own). Denjoy’s theorem uses this bound to exclude wandering intervals and give the conjugacy. His C¹ counterexample, which has wandering intervals, shows that the bound is needed.

**Wikipedia:** [Denjoy's theorem on rotation number](https://en.wikipedia.org/wiki/Denjoy%27s_theorem_on_rotation_number). It says: “a continuous function with bounded variation on the interval \[0,1).”

**Sources:**

- [Arnaud Denjoy, Sur les courbes définies par les équations différentielles à la surface du tore (1932)](https://www.numdam.org/item/JMPA_1932_9_11__333_0/)

### Translation charts give every direction its own flow on the surface

**Remember:** Charts overlapping only by translations z ↦ z + c preserve every angle, giving straight directional flows.

*True by definition.* Rank \#12213. MSC 37E35 (Flows on surfaces), 30F30, 57M50. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A translation surface is a closed surface with finitely many cone points and, away from them, charts to the plane whose changes of charts are translations z ↦ z + c. A general flat surface with cone points only has changes of charts that are a rotation followed by a translation.

**Problem.** On a translation surface, each direction θ gives a field of parallel unit vectors away from the cone points. So the straight lines of direction θ are the orbits of one area-preserving flow on the surface itself, defined except on the finitely many lines that run into a cone point, and a straight line never comes back to a point in a new direction.

**How the definition helps.** A translation has derivative the identity, so the constant vector field of direction θ in one chart is the same constant field in every chart, and the fields glue (our own). When the changes of charts include rotations, carrying a vector around a loop can turn it, and the straight lines only form a flow on the three-dimensional space of unit tangent vectors (our own). The work moves into finding translation charts: a holomorphic 1-form ω gives them by integrating ω, and a billiard table with rational angles gives them by unfolding.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Moreover, the changes of charts are holomorphic maps, more precisely maps of the form z ↦ z + w for some w ∈ ℂ.”

**Sources:**

- [A. Zorich, Flat surfaces, in Frontiers in Number Theory, Physics, and Geometry I, Springer (2006), 437–583](https://doi.org/10.1007/978-3-540-31347-2_13)

### Normal families split complex iteration into Fatou regularity and Julia chaos

**Remember:** Defining the Fatou set by Montel normality makes the Julia set invariant and equal to the repelling-cycle closure.

*Makes the theorem clean to state or prove.* Rank \#2966. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets). arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a rational map f : ℙ¹(ℂ) → ℙ¹(ℂ) of degree d ≥ 2, the Fatou set F(f) is the largest open set where the iterates {fⁿ} form a normal family (every sequence has a locally uniformly convergent subsequence). Its complement J(f) = ℙ¹(ℂ) ∖ F(f) is the Julia set.

**Problem.** For every rational map of degree d ≥ 2, the Julia set J(f) is nonempty, compact, completely invariant, has empty interior unless J(f) = ℙ¹(ℂ), and equals the closure of all repelling periodic points.

**How the definition helps.** By Montel's theorem, iterates omitting three points are normal, so any neighborhood of a Julia point eventually covers all of ℙ¹(ℂ) minus at most two exceptional points (our own). That blowing-up property immediately forces complete invariance, density of preimages, and density of repelling cycles (our own).

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “J(f) is the smallest closed set containing at least three points which is completely invariant under f. J(f) is the closure of the set of repelling periodic points.”

**Sources:**

- P. Fatou, Sur les équations fonctionnelles, Bull. Soc. Math. France 47 (1919) 161–271
- J. Milnor, Dynamics in One Complex Variable (2006)

### Marking isotopy classes turns Riemann surface moduli into a contractible manifold

**Remember:** Quotienting marked structures by identity-isotopic maps removes orbifold points to give a ℂ<sup>3g−3</sup> ball.

*True by definition.* Rank \#473. MSC 37F34 (Teichmüller theory; moduli spaces of holomorphic dynamical systems), 32G15, 58D29. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Teichmüller space T(S) of a closed oriented surface S of genus g ≥ 2 is the space of marked complex (or hyperbolic) structures on S modulo homeomorphisms isotopic to the identity.

**Problem.** Teichmüller space T(S) is a contractible complex manifold of complex dimension 3g − 3 on which the mapping class group acts properly discontinuously with quotient the Riemann moduli space, and Thurston's pullback acts strictly contractingly on it.

**How the definition helps.** Quotienting only by the identity component Diff₀(S) instead of the full mapping class group removes all finite automorphism stabilizers, turning the singular moduli orbifold into a smooth contractible ball where quasiconformal deformations and Thurston iteration become clean contractions (our own). Proving that T(S) is a complex manifold and computing its metric geometry uses Beltrami differentials and quadratic differentials (our own).

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “the Teichmüller space T(S) of a (real) topological (or differential) surface S is a space that parametrizes complex structures on S up to the action of homeomorphisms that are isotopic to the identity homeomorphism.”

**Sources:**

- B. Farb and D. Margalit, A Primer on Mapping Class Groups, Princeton Univ. Press (2012)

### Solving the Beltrami equation integrates any invariant ellipse field into a map

**Remember:** Any Beltrami field with ‖μ‖<sub>∞</sub> &lt; 1 integrates uniquely, turning invariant ellipse fields into holomorphic maps.

*True by definition.* Rank \#4797. MSC 37F31 (Quasiconformal methods in holomorphic dynamics; quasiconformal dynamics), 30C62. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Beltrami equation ∂w/∂z̄ = μ(z) ∂w/∂z prescribes an infinitesimal ellipse field on ℂ via a measurable complex function μ with essential supremum ‖μ‖<sub>∞</sub> &lt; 1.

**Problem.** For every measurable μ on ℂ with ‖μ‖<sub>∞</sub> &lt; 1, there is a unique quasiconformal homeomorphism w solving the Beltrami equation and fixing 0, 1, ∞, depending holomorphically on parameters in μ (Ahlfors–Bers measurable Riemann mapping theorem).

**How the definition helps.** If a dynamical map f preserves the ellipse field μ, then conjugating f by the integrating homeomorphism w turns μ into circles, so w ∘ f ∘ w⁻¹ is automatically holomorphic by Weyl's lemma (our own). The analytic work is proving L<sup>p</sup> boundedness of the Beurling singular integral transform so the Neumann series converges (our own).

**Wikipedia:** [Measurable Riemann mapping theorem](https://en.wikipedia.org/wiki/Measurable_Riemann_mapping_theorem). It says: “the measurable Riemann mapping theorem is a theorem proved in 1960 by Lars Ahlfors and Lipman Bers in complex analysis and geometric function theory.”

**Sources:**

- L. Ahlfors and L. Bers, Riemann's mapping theorem for variable metrics, Ann. of Math. 72 (1960) 385–404

### Böttcher coordinates at the critical value show the Mandelbrot set is connected

**Remember:** Evaluating z² + c's conjugacy to z² at c maps the Mandelbrot exterior onto the unit disk's exterior.

*True by definition.* Rank \#1979. MSC 37F46 (Bifurcations; parameter spaces in holomorphic dynamics; the Mandelbrot and Multibrot sets), 37F10. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For f<sub>c</sub>(z) = z<sup>2</sup> + c, the Böttcher coordinate Φ<sub>c</sub> is the holomorphic function near ∞ with Φ<sub>c</sub>(f<sub>c</sub>(z)) = Φ<sub>c</sub>(z)<sup>2</sup> and Φ<sub>c</sub>(z)/z → 1. It extends to every point that escapes to ∞ faster than the critical point 0, and the critical value c is such a point when c lies outside the Mandelbrot set M, the set of c for which the orbit of 0 stays bounded. For c outside M, Douady and Hubbard define Φ<sub>M</sub>(c) = Φ<sub>c</sub>(c), the Böttcher coordinate of the point c in its own dynamical plane.

**Problem.** The map Φ<sub>M</sub> is a conformal isomorphism from the complement of the Mandelbrot set onto the complement of the closed unit disc. Hence the Mandelbrot set is connected.

**How the definition helps.** The definition replaces a question about the parameter plane by the position of one point in a dynamical plane, where the Böttcher coordinate is already available. Then Φ<sub>M</sub> is holomorphic, \|Φ<sub>M</sub>(c)\| tends to 1 as c tends to M, and Φ<sub>M</sub>(c)/c tends to 1 at ∞, so Φ<sub>M</sub> is a proper map (preimages of compact sets are compact) of degree one (our own summary). The work moved to the proof that Φ<sub>c</sub>(c) depends holomorphically on c and that the escape rate of the point c is continuous in c.

**Wikipedia:** [Mandelbrot set](https://en.wikipedia.org/wiki/Mandelbrot_set), [External ray](https://en.wikipedia.org/wiki/External_ray). It says: “Douady and Hubbard showed that the Mandelbrot set is connected. They constructed an explicit conformal isomorphism between the complement of the Mandelbrot set and the complement of the closed unit disk.”

**Sources:**

- [A. Douady, Julia sets and the Mandelbrot set, in H.-O. Peitgen, P. H. Richter, The Beauty of Fractals, Springer (1986), 161–174](https://doi.org/10.1007/978-3-642-61717-1_13)

### Schröder's equation linearizes every attracting or repelling holomorphic fixed point

**Remember:** Solving Schröder's equation Ψ(f(z)) = λΨ(z) linearizes any fixed point with 0 &lt; \|λ\| ≠ 1 to z ↦ λz.

*True by definition.* Rank \#2832. MSC 37F50 (Small divisors, rotation domains and linearization in holomorphic dynamics), 30D05, 65Q20. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a holomorphic germ f with fixed point a and multiplier λ = f'(a), Schröder's functional equation asks for a local biholomorphism Ψ with Ψ(a) = 0 satisfying Ψ(f(z)) = λ Ψ(z).

**Problem.** Whenever 0 &lt; \|λ\| ≠ 1, Schröder's equation has a unique normalized local holomorphic solution (Koenigs linearization theorem), making f locally conjugate to multiplication by λ.

**How the definition helps.** Because \|λ\| ≠ 0, 1, the normalized iterates Ψ<sub>n</sub>(z) = λ<sup>-n</sup>(f<sup>n</sup>(z) − a) telescope geometrically and converge uniformly on a small disk to the linearizing coordinate Ψ (our own). When \|λ\| = 1, the denominator λ<sup>k</sup> − λ can vanish or get arbitrarily small, creating parabolic petals and small-divisor Siegel/Cremer obstructions (our own).

**Wikipedia:** [Schröder's equation](https://en.wikipedia.org/wiki/Schr%C3%B6der%27s_equation). It says: “Schröder's equation is an eigenvalue equation for the composition operator Ch that sends a function f to f(h(.)).”

**Sources:**

- J. Milnor, Dynamics in One Complex Variable, 3rd ed., Princeton Univ. Press (2006)

### Periodic Fatou components fall into five exact dynamical types

**Remember:** Schwarz–Pick contraction splits periodic rational Fatou components into four exact dynamical models.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6098. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Fatou component of a rational map f on the Riemann sphere is a connected component of its Fatou set, the maximal open set where the iterates {f<sup>n}</sup> form a normal family. A component U is periodic if f<sup>p</sup>(U) = U for some p ≥ 1.

**Problem.** Every periodic Fatou component of a rational map of degree ≥ 2 is either an attracting basin, a superattracting basin, a parabolic (Leau–Fatou) basin, a Siegel disk, or a Herman ring (and for transcendental entire maps, possibly a Baker domain).

**How the definition helps.** Because f<sup>p</sup> maps a hyperbolic domain U holomorphically into itself, the Schwarz–Pick lemma forces limit functions either to be constant (attracting or parabolic basins) or to be conformal automorphisms of U (Siegel disks and Herman rings) (our own). The hard work lies in ruling out wandering domains via Sullivan's theorem and constructing irrational rotation domains (our own).

**Wikipedia:** [Classification of Fatou components](https://en.wikipedia.org/wiki/Classification_of_Fatou_components). It says: “In mathematics, Fatou components are components of the Fatou set. They were named after Pierre Fatou.”

**Sources:**

- L. Carleson and T. W. Gamelin, Complex Dynamics, Springer (1993)

### Bounded ellipse distortion makes quasiconformal conjugacies flexible yet compact

**Remember:** Bounding circle-to-ellipse distortion by K enables flexible surgery while preserving compactness.

*Makes the theorem clean to state or prove.* Rank \#7540. MSC 37F31 (Quasiconformal methods in holomorphic dynamics; quasiconformal dynamics), 30C62. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A K-quasiconformal mapping is an orientation-preserving homeomorphism of plane domains with locally square-integrable distributional derivatives whose Beltrami coefficient μ = ∂̄f / ∂f satisfies ‖μ‖<sub>∞</sub> ≤ (K − 1)/(K + 1) &lt; 1.

**Problem.** Normalized families of K-quasiconformal homeomorphisms of the Riemann sphere are compact, and any topological surgery with bounded ellipse distortion can be converted into a genuine holomorphic map.

**How the definition helps.** Conformal maps are too rigid to glue piecewise constructions, while arbitrary homeomorphisms lack compactness and regularity; bounding the dilatation by K hits the exact sweet spot where Mori's Hölder compactness and elliptic regularity hold (our own). Controlling K uniformly under infinitely many pullbacks is where dynamical estimates concentrate (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping). It says: “a quasiconformal mapping is a (weakly differentiable) homeomorphism between plane domains which to first order takes small circles to small ellipses of bounded eccentricity.”

**Sources:**

- L. V. Ahlfors, Lectures on Quasiconformal Mappings, 2nd ed., AMS (2006)

### Fuchsian groups turn hyperbolic surface dynamics into discrete PSL(2, ℝ) orbits

**Remember:** Presenting a hyperbolic surface as ℍ²/Γ turns geodesic flow into diagonal PSL(2, ℝ) multiplication.

*True by definition.* Rank \#1642. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 30F35, 37D40. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Fuchsian group is a discrete subgroup Γ ⊂ PSL(2, ℝ) acting by orientation-preserving isometries on the hyperbolic plane ℍ² (or unit disk). When torsion-free, the quotient S = ℍ²/Γ is a complete hyperbolic Riemann surface.

**Problem.** Every Riemann surface of negative Euler characteristic is uniformized as ℍ²/Γ by a Fuchsian group, whose unit tangent bundle identifies with PSL(2, ℝ)/Γ and carries geodesic flow as right multiplication by diagonal matrices.

**How the definition helps.** Lifting the surface to its universal cover ℍ² turns curved hyperbolic geometry and geodesic/horocycle flows into homogeneous Lie group actions on PSL(2, ℝ)/Γ, making ergodicity and mixing follow from unitary representation theory or Hopf's argument (our own). Classifying the conjugacy classes of discrete representations leads directly to Teichmüller space (our own).

**Wikipedia:** [Fuchsian group](https://en.wikipedia.org/wiki/Fuchsian_group). It says: “a Fuchsian group is a discrete subgroup of PSL(2, R). The group PSL(2, R) can be regarded equivalently as a group of orientation-preserving isometries of the hyperbolic plane”

**Sources:**

- S. Katok, Fuchsian Groups, Univ. of Chicago Press (1992)

### External rays turn Julia and Mandelbrot topology into angle-doubling combinatorics

**Remember:** Böttcher preimages of rays from ∞ turn Julia-set topology into angle-doubling combinatorics on S¹.

*Makes the theorem clean to state or prove.* Rank \#8069. MSC 37F20 (Combinatorics and topology in relation with holomorphic dynamical systems), 37F46. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a degree-d polynomial with connected Julia set, the external ray R(θ) of angle θ ∈ ℝ/ℤ is the preimage under the Böttcher isomorphism φ: ℂ \\ K(f) → ℂ \\ D̄ of the radial line {r e<sup>2πiθ</sup> : r &gt; 1}.

**Problem.** Under iteration, f(R(θ)) = R(dθ mod 1), and every rational external ray lands at a repelling or parabolic periodic (or preperiodic) point of the Julia set (Douady–Hubbard–Sullivan landing theorem).

**How the definition helps.** Because the Böttcher map conjugates f near infinity to w ↦ w<sup>d</sup>, straight rays map to straight rays with angle multiplied by d, turning branching topology of Julia sets and wakes of the Mandelbrot set into symbolic itineraries on ℝ/ℤ (our own). Proving that irrational rays also land requires local connectivity, which remains open for the Mandelbrot set (MLC) (our own).

**Wikipedia:** [External ray](https://en.wikipedia.org/wiki/External_ray). It says: “An external ray is a curve that runs from infinity toward a Julia or Mandelbrot set. Although this curve is only rarely a half-line (ray) it is called a ray because it is an image of a ray.”

**Sources:**

- J. Milnor, Periodic orbits, external rays and the Mandelbrot set, Astérisque 261 (2000) 277–333

### Kleinian discreteness splits ℂ̂ into limit set and discontinuity domain

**Remember:** A discrete PSL(2, ℂ) subgroup splits ℂ̂ into limit set and discontinuity domain, mirroring J and F.

*True by definition.* Rank \#2968. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 30F40. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Kleinian group is a discrete subgroup Γ ⊂ PSL(2, ℂ) acting by Möbius transformations on the Riemann sphere ℂ̂ and by orientation-preserving isometries on hyperbolic 3-space ℍ³. Its domain of discontinuity Ω(Γ) is the largest open set where Γ acts properly discontinuously, and its complement Λ(Γ) is the limit set.

**Problem.** For any non-elementary Kleinian group, the limit set Λ(Γ) is the smallest nonempty closed Γ-invariant subset of ℂ̂ and is either all of ℂ̂ or a nowhere-dense perfect fractal set.

**How the definition helps.** Discreteness in PSL(2, ℂ) makes proper discontinuity on Ω(Γ) equivalent to normality of the group action, putting Kleinian groups into direct correspondence with rational-map Fatou/Julia dynamics via Sullivan's dictionary (our own). Deep geometric theorems—tameness and ending laminations—govern how ℍ³/Γ behaves near Λ(Γ) (our own).

**Wikipedia:** [Kleinian group](https://en.wikipedia.org/wiki/Kleinian_group). It says: “a Kleinian group is a discrete subgroup of the group of orientation-preserving isometries of hyperbolic 3-space H3.”

**Sources:**

- B. Maskit, Kleinian Groups, Springer (1988)

### Critical-orbit capture bounds the total count of non-repelling cycles

**Remember:** Each attracting or parabolic basin traps a critical orbit, capping non-repelling cycles at 2d − 2.

*True by definition. Confidence: medium.* Rank \#8387. MSC 37F12 (Critical orbits for holomorphic dynamical systems), 37F10. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The postcritical set of a rational map f of degree d ≥ 2 is the closure of the forward orbits of all critical points where f'(z) = 0. By Riemann–Hurwitz, f has at most 2d − 2 distinct critical points on the Riemann sphere.

**Problem.** A rational map of degree d ≥ 2 has at most 2d − 2 non-repelling periodic cycles (Fatou–Shishikura inequality), and every immediate attracting or parabolic basin contains at least one critical point.

**How the definition helps.** If an immediate attracting basin contained no critical point, inverse branches of f<sup>p</sup> would analytically continue throughout the basin as a normal family, contradicting expansion away from the attractor (our own). Extending Fatou's bound from attracting and parabolic cycles to include Cremer points, Siegel disks, and Herman rings is Shishikura's sharp quasiconformal perturbation theorem (our own).

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “Informally, the Fatou set of the function consists of values with the property that all nearby values behave similarly under repeated iteration of the function, and the Julia set consists of values such that an arbitrarily small perturbation can cause drastic changes”

**Sources:**

- M. Shishikura, On the quasiconformal surgery of rational functions, Ann. Sci. Éc. Norm. Supér. 20 (1987) 1–29

### Postcritical separation from the Julia set makes rational maps uniformly expanding

**Remember:** Keeping the postcritical closure off J(f) makes a rational map uniformly expanding in hyperbolic metric.

*True by definition. Confidence: medium.* Rank \#9544. MSC 37F15 (Expanding holomorphic maps; hyperbolicity; structural stability of holomorphic dynamical systems), 37D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A rational map f of degree d ≥ 2 is hyperbolic if its Julia set J(f) is a hyperbolic expanding set: equivalently, every critical orbit converges to an attracting periodic cycle, so the postcritical closure P(f) is disjoint from J(f).

**Problem.** Every hyperbolic rational map is uniformly expanding on J(f) in the hyperbolic metric of ℂ̂ \\ P(f), has a Julia set of Lebesgue measure zero, and is structurally stable on J(f).

**How the definition helps.** Because f: ℂ̂ \\ f⁻¹(P(f)) → ℂ̂ \\ P(f) is a holomorphic covering and the inclusion ℂ̂ \\ f⁻¹(P(f)) ↪︎ ℂ̂ \\ P(f) strictly contracts the hyperbolic metric by Schwarz–Pick, f strictly expands every tangent vector on compact J(f) (our own). Whether hyperbolic maps are dense in the space of all rational maps remains the central open Fatou conjecture (our own).

**Wikipedia:** [Hyperbolic set](https://en.wikipedia.org/wiki/Hyperbolic_set). It says: “a subset Λ of a smooth manifold M is said to be hyperbolic or to have a hyperbolic structure with respect to a smooth map f if its tangent bundle may be split into two invariant subbundles, one of which is contracting and the other is expanding under f”

**Sources:**

- J. Milnor, Dynamics in One Complex Variable, 3rd ed., Princeton Univ. Press (2006)

### Jørgensen's trace inequality keeps algebraic limits of Kleinian groups discrete

**Remember:** Non-elementary discreteness forces \|tr(A)²−4\| + \|tr(\[A,B\])−2\| ≥ 1, keeping algebraic limits discrete.

*Rules out counterexamples.* Rank \#11620. MSC 37F40 (Geometric limits in holomorphic dynamics), 37F32. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A two-generator subgroup ⟨A, B⟩ ⊂ SL(2, ℂ) is non-elementary if it has no finite orbit in ℍ³ ∪ ℂ̂. Jørgensen's inequality tests discreteness through the continuous trace quantity \|tr(A)² − 4\| + \|tr(ABA⁻¹B⁻¹) − 2\|.

**Problem.** Every discrete non-elementary subgroup ⟨A, B⟩ ⊂ SL(2, ℂ) satisfies \|tr(A)² − 4\| + \|tr(ABA⁻¹B⁻¹) − 2\| ≥ 1; consequently, any algebraic limit of discrete faithful representations of a non-elementary group is again discrete and faithful.

**How the definition helps.** Because the left-hand side is a continuous function of the matrix entries bounded away from zero by 1, no sequence of distinct generators can converge to the identity or collapse into a non-discrete group (our own). The proof iterates the commutator sequence B<sub>n+1</sub> = B<sub>n</sub> A B<sub>n</sub>⁻¹ to show that violating the bound forces B<sub>n</sub> → A in infinitely many distinct steps (our own).

**Wikipedia:** [Jørgensen's inequality](https://en.wikipedia.org/wiki/J%C3%B8rgensen%27s_inequality). It says: “if A and B generate a non-elementary discrete subgroup of the SL2(C), then \|Tr⁡(A)2−4\|+\|Tr⁡(ABA−1B−1)−2\|≥1.”

**Sources:**

- T. Jørgensen, On discrete groups of Möbius transformations, Amer. J. Math. 98 (1976) 739–749

### Strictly preperiodic critical orbits empty the interior of quadratic Julia sets

**Remember:** Putting the critical point on a repelling cycle forbids attracting basins, making K(f<sub>c</sub>) a dendrite.

*Rules out counterexamples.* Rank \#12436. MSC 37F12 (Critical orbits for holomorphic dynamical systems), 37F46. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Misiurewicz point is a parameter c in the Mandelbrot (or Multibrot) set for which the unique finite critical point 0 is strictly preperiodic: it lands on a periodic cycle after finitely many iterates without being periodic itself.

**Problem.** At every Misiurewicz point c, the filled Julia set K(f<sub>c</sub>) has empty interior, is connected and locally connected (a dendrite), and equals the Julia set J(f<sub>c</sub>); moreover, Misiurewicz points are dense in the boundary of the Mandelbrot set.

**How the definition helps.** Because the sole critical orbit lands on a repelling cycle instead of an attracting or parabolic cycle, no attracting, parabolic, or Siegel Fatou component can capture it, forcing the Fatou set to consist solely of the basin of infinity (our own). Proving local connectivity and subhyperbolic expansion along the postcritical set uses the orbifold metric (our own).

**Wikipedia:** [Misiurewicz point](https://en.wikipedia.org/wiki/Misiurewicz_point). It says: “a Misiurewicz point is a parameter value in the Mandelbrot set (the parameter space of complex quadratic maps) and also in real quadratic maps of the interval for which the critical point is strictly pre-periodic”

**Sources:**

- A. Douady and J. H. Hubbard, Étude dynamique des polynômes complexes I–II, Publ. Math. Orsay (1984–1985)

### Holonomy reduces holomorphic foliation dynamics near a leaf to a germ group

**Remember:** Sliding a transverse disk around leaf loops encodes holomorphic foliation dynamics as a 1D germ group.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7921. MSC 37F75 (Dynamical aspects of holomorphic foliations and vector fields), 32S65. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a codimension-1 holomorphic foliation on a complex manifold, the holonomy of a leaf L is the homomorphism from π₁(L) to the group Diff(ℂ, 0) of biholomorphic germs of a transverse disk obtained by lifting loops in L to nearby leaves.

**Problem.** Local stability, existence of meromorphic first integrals, and linearization of a singular holomorphic foliation around a separatrix are controlled by its holonomy group (Reeb stability and Mattei–Moussu theorems).

**How the definition helps.** Replacing a multi-dimensional differential equation by the discrete action of π₁(L) on a 1-dimensional transversal turns continuous leaf behavior into one-variable complex iteration, where Koenigs and Brjuno linearization apply directly (our own). Relating the holonomy around a singularity to the Camacho–Sad index and resolution of singularities carries the main geometric work (our own).

**Wikipedia:** [Holonomy](https://en.wikipedia.org/wiki/Holonomy). It says: “the holonomy of a connection on a smooth manifold is the extent to which parallel transport around closed loops fails to preserve the geometrical data being transported.”

**Sources:**

- Y. Ilyashenko and S. Yakovenko, Lectures on Analytic Differential Equations, AMS (2008)

### Quasicircles characterize hyperbolic quadratic Julia sets geometrically

**Remember:** The quasiconformal image of a circle characterizes every quadratic Julia set in the main cardioid.

*True by definition.* Rank \#10862. MSC 37F31 (Quasiconformal methods in holomorphic dynamics; quasiconformal dynamics), 37F15. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasicircle is a Jordan curve in the Riemann sphere that is the image of the unit circle under a quasiconformal homeomorphism of the sphere onto itself; equivalently (Ahlfors's three-point criterion), arcs between close points have bounded diameter ratio.

**Problem.** For every parameter c in the main cardioid of the Mandelbrot set, the Julia set J(z² + c) is a quasicircle whose Hausdorff dimension exceeds 1 whenever c ≠ 0.

**How the definition helps.** Because the maps z² + c in the main cardioid form a hyperbolic holomorphic family, their Julia sets move by a holomorphic motion from the unit circle J(z²), which extends to a quasiconformal map of the sphere by the λ-lemma (our own). Showing that the fractal dimension strictly exceeds 1 for c ≠ 0 requires Ruelle's real-analyticity and Bowen's formula (our own).

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “a quasicircle is a Jordan curve in the complex plane that is the image of a circle under a quasiconformal mapping of the plane onto itself.”

**Sources:**

- J. H. Hubbard, Teichmüller Theory and Applications to Geometry, Topology, and Dynamics, Vol. 1, Matrix Editions (2006)

### Conformal conjugacy to an annulus rotation rules out Herman rings for polynomials

**Remember:** A Herman ring conjugates to an irrational annulus rotation, ruled out for polynomials by maximum modulus.

*True by definition.* Rank \#10383. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 37F50. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Herman ring is a periodic Fatou component U of a rational map f on which the first return map f<sup>p</sup> is conformally conjugate to an irrational rotation z ↦ e<sup>2πiθ</sup>z of a round annulus {r &lt; \|z\| &lt; 1}.

**Problem.** No complex polynomial (and no rational map of degree 2) possesses a Herman ring.

**How the definition helps.** Because the invariant curves inside the annulus surround a nonempty bounded component of the Julia set, the maximum modulus principle forces any polynomial to stay bounded on the enclosed disk, making iterates normal there and contradicting that the interior meets the Julia set (our own). Constructing Herman rings for degree ≥ 3 rational maps requires Arnold–Herman circle diffeomorphism linearization and quasiconformal surgery (our own).

**Wikipedia:** [Herman ring](https://en.wikipedia.org/wiki/Herman_ring). It says: “the Herman ring is a Fatou component where the rational function is conformally conjugate to an irrational rotation of the standard annulus.”

**Sources:**

- M. Shishikura, On the quasiconformal surgery of rational functions, Ann. Sci. Éc. Norm. Supér. 20 (1987) 1–29

### Pairing disjoint circles builds free Schottky groups with Cantor limit sets

**Remember:** Pairing 2g disjoint circles by Möbius maps ping-pongs into a free Kleinian group with Cantor limit set.

*True by definition. Confidence: medium.* Rank \#7951. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 30F40. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A classical Schottky group of rank g is a Kleinian group generated by g Möbius transformations γ₁, …, γ<sub>g</sub> that map the exterior of disjoint circles C<sub>i</sub> onto the interior of disjoint partner circles C<sub>i</sub>′.

**Problem.** Every Schottky group of rank g ≥ 2 is freely generated, convex-cocompact, has a Cantor limit set, and uniformizes a closed Riemann surface of genus g on its domain of discontinuity.

**How the definition helps.** The common exterior of the 2g circles acts as an explicit ping-pong fundamental domain: any reduced word sends the exterior strictly inside the last letter's disk, proving freeness and nested-disk Cantor structure in three lines (our own). Showing that every closed Riemann surface admits a Schottky uniformization is Koebe's retrosection theorem (our own).

**Wikipedia:** [Schottky group](https://en.wikipedia.org/wiki/Schottky_group). It says: “a Schottky group is a special sort of Kleinian group, first studied by Friedrich Schottky (1877).”

**Sources:**

- D. Mumford, C. Series, and D. Wright, Indra's Pearls, Cambridge Univ. Press (2002)

### Normalized escape rates scale

**Remember:** Normalizing log⁺\|Pⁿ(z)\| by dⁿ defines the Green function G(z), which scales cleanly as G(P(z)) = d G(z).

*True by definition.* Rank \#9922. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The escape rate of z under a polynomial P of degree d ≥ 2 is G(z) = limₙ log⁺\|Pⁿ(z)\|/dⁿ, where log⁺r = log max(1, r) and Pⁿ is the n-th iterate. Dividing by dⁿ matches the growth of the degree, since \|P(w)\| is roughly \|w\|ᵈ for large w.

**Problem.** The escape rate G exists for every complex polynomial of degree d ≥ 2 and satisfies G(P(z)) = dG(z). It vanishes exactly where the forward orbit is bounded.

**How the definition helps.** Replacing z by P(z) shifts the index by one, so G(P(z)) = dG(z) (our own). The bound \|log⁺\|P(w)\| − d log⁺\|w\|\| ≤ C makes successive terms differ by at most C/dⁿ⁺¹, so the limit exists and stays within a bounded distance of log⁺\|z\|. A bounded orbit gives G = 0, and an unbounded orbit reaches points of large modulus where G &gt; 0, so G &gt; 0 by scaling.

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “those points whose orbits under iterations of f remain bounded.”

**Paper or page:** [Non-autonomous iteration of polynomials in the complex plane](https://arxiv.org/abs/2309.13447v3). It says: “In particular the function sequence \\\[ \\left(\\frac1{ \\deg p<sub>n</sub>\\cdot ...\\cdot \\deg p<sub>1</sub>}\\log ^+\\left\|p<sub>n</sub>\\circ ...\\circ p<sub>1</sub>\\right\|\\right)<sub>n=1</sub><sup>\\infty</sup> \\\]is uniformly convergent in $\\mathbb {C}$.”

**Sources:** none listed.

### Algebraic correspondences turn multivalued holomorphic relations into dynamics

**Remember:** A Zariski-closed relation R ⊂ V × W lets multivalued modular correspondences iterate like maps.

*Makes the theorem clean to state or prove.* Rank \#11785. MSC 37F05 (Dynamical systems involving relations and correspondences in one complex variable), 14C25. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An algebraic correspondence between complex curves or varieties V and W is a Zariski-closed subset R ⊂ V × W, typically finite and surjective over each factor. Its forward and backward images define a multivalued holomorphic dynamical relation.

**Problem.** Modular correspondences and Hecke operators admit well-defined pullbacks, pushforwards, and invariant limit sets that unify rational maps and Kleinian group actions in a single dynamical framework.

**How the definition helps.** Working with the graph relation R inside the product space V × W avoids choosing discontinuous branches of a multivalued map, so composition becomes fiber-product intersection (our own). The hard work shifts to classifying invariant limit sets and matings of correspondences, as in Bullett–Penrose modular correspondences (our own).

**Wikipedia:** [Correspondence (algebraic geometry)](https://en.wikipedia.org/wiki/Correspondence_%28algebraic_geometry%29). It says: “a correspondence between algebraic varieties V and W is a subset R of V×W, that is closed in the Zariski topology.”

**Sources:**

- S. Bullett and C. Penrose, Mating quadratic maps with the modular group, Invent. Math. 115 (1994) 483–511

### Defining Lattès maps as torus quotients makes their Julia set the sphere

**Remember:** Quotienting an expanding torus map yields a rational map whose everywhere-expanding orbits fill the sphere.

*True by definition.* Rank \#10185. MSC 37F10 (Dynamics of complex polynomials, rational maps, entire and meromorphic functions; Fatou and Julia sets), 30D05. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Lattès map is a rational map f of the Riemann sphere, of degree at least 2, for which there are a complex torus T = ℂ/Λ, a non-constant holomorphic map Θ from T onto the sphere, and an affine map L(z) = az + b of T with f∘Θ = Θ∘L. So f is the map that the torus map L induces on a quotient of the torus.

**Problem.** The Julia set of a Lattès map is the whole Riemann sphere. The Julia set is the closure of the repelling periodic points, and it is the set on which the iterates of f behave chaotically.

**How the definition helps.** Since deg f = deg L = \|a\|<sup>2</sup> ≥ 2, the torus map L multiplies all lengths by \|a\| &gt; 1, and its periodic points are dense in T, because the points of period n form a coset of the finite subgroup (a<sup>n</sup> − 1)<sup>−1</sup>Λ/Λ, which gets finer as n grows (our own; the article gives only the definition). The map Θ sends them to a dense set of periodic points of f, and each of these is repelling, because its multiplier, the derivative of the return map at the point, is a power of a. The Julia set is closed and contains every repelling periodic point, so it is the whole sphere. The work moved to the existence of such f as explicit rational maps, for example through the duplication formula for the Weierstrass ℘-function, and to the recognition of a torus behind a given formula such as (z<sup>2</sup> + 1)<sup>2</sup>/(4z(z<sup>2</sup> − 1)) (our own).

**Wikipedia:** [Lattès map](https://en.wikipedia.org/wiki/Latt%C3%A8s_map), [Complex dynamics](https://en.wikipedia.org/wiki/Complex_dynamics). It says: “In mathematics, a Lattès map is a rational map f = ΘLΘ<sup>−1</sup> from the complex sphere to itself such that Θ is a holomorphic map from a complex torus to the complex sphere and L is an affine map z → az + b from the complex torus to itself.”

**Sources:**

- [J. Milnor, On Lattès maps, in Dynamics on the Riemann Sphere, European Mathematical Society (2006), 9–43](https://doi.org/10.4171/011-1/1)

### The saddle quantity fixes stability of limit cycles born from homoclinic loops

**Remember:** Breaking a planar homoclinic loop spawns one limit cycle whose stability is set by the saddle trace.

*True by definition.* Rank \#3859. MSC 37G20 (Hyperbolic singular points with homoclinic trajectories in dynamical systems), 34C37. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A homoclinic orbit to a hyperbolic saddle equilibrium x₀ is a trajectory lying in both the stable and unstable manifolds of x₀. Its saddle quantity is σ = λ<sub>u</sub> + λ<sub>s</sub>, the trace of the linearization at x₀.

**Problem.** When a planar homoclinic loop breaks generically with σ ≠ 0, a unique limit cycle bifurcates from the loop on one side of the parameter, stable if σ &lt; 0 and unstable if σ &gt; 0, with period diverging logarithmically (Andronov–Leontovich theorem).

**How the definition helps.** Near the saddle, the Dulac return map behaves like r ↦ c r<sup>\|λ<sub>s</sub>/λ<sub>u</sub>\|</sup> + μ, so the ratio of contraction to expansion—measured by the sign of σ = λ<sub>u</sub> + λ<sub>s</sub>—immediately decides whether trajectories spiral inward or outward after passing the saddle (our own). In three dimensions, a saddle-focus with σ &gt; 0 creates infinitely many horseshoes by Shilnikov's theorem (our own).

**Wikipedia:** [Homoclinic orbit](https://en.wikipedia.org/wiki/Homoclinic_orbit). It says: “a homoclinic orbit lies in the intersection of the stable manifold and the unstable manifold of an equilibrium.”

**Sources:**

- Yu. A. Kuznetsov, Elements of Applied Bifurcation Theory, 3rd ed., Springer (2004)

### Equivariance makes every isotropy fixed-point subspace flow-invariant

**Remember:** Commuting with a group Γ keeps every Fix(Σ) invariant, yielding branches via equivariant branching.

*True by definition.* Rank \#7265. MSC 37G40 (Dynamical aspects of symmetries, equivariant bifurcation theory), 22E99, 37L20. arXiv math.DS, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A vector field f on V is Γ-equivariant for a compact Lie group Γ if f(γx) = γ f(x) for all γ ∈ Γ. For any subgroup Σ ≤ Γ, its fixed-point subspace is Fix(Σ) = {x ∈ V : σx = x for all σ ∈ Σ}.

**Problem.** Every fixed-point subspace Fix(Σ) is flow-invariant; whenever Fix(Σ) is one-dimensional (an axial subgroup) on an irreducible critical eigenspace, a unique branch of equilibria with symmetry Σ bifurcates from the origin (Cicogna–Vanderbauwhede equivariant branching lemma).

**How the definition helps.** Equivariance gives σ f(x) = f(σx) = f(x) on Fix(Σ) in one line, reducing a high-multiplicity symmetric bifurcation to a scalar one-dimensional bifurcation inside each axial Fix(Σ) where the implicit function theorem works immediately (our own). Classifying the stability of competing axial branches and symmetry-breaking Hopf patterns uses invariant-polynomial Hilbert bases (our own).

**Wikipedia:** [Equivariant map](https://en.wikipedia.org/wiki/Equivariant_map). It says: “A function is said to be an equivariant map when its domain and codomain are acted on by the same symmetry group, and when the function commutes with the action of the group.”

**Sources:**

- M. Golubitsky, I. Stewart, and D. G. Schaeffer, Singularities and Groups in Bifurcation Theory, Vol. II, Springer (1988)

### Versal unfoldings capture every small perturbation of a degenerate singularity

**Remember:** A versal unfolding induces every nearby family by reparametrization, classifying bifurcations finitely.

*True by definition. Confidence: medium.* Rank \#10435. MSC 37G05 (Normal forms for dynamical systems), 58K40. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An unfolding of a degenerate map, potential, or vector field f₀ is a smooth k-parameter family F(x, μ) with F(x, 0) = f₀. It is versal if every other smooth deformation of f₀ is equivalent to a pullback of F via a smooth parameter map.

**Problem.** Any finite-codimension singularity or local bifurcation admits a universal k-parameter versal unfolding whose bifurcation diagram predicts all topological portraits of every nearby system (Thom–Mather–Arnold theory).

**How the definition helps.** Formulating versality as a universal factoring property turns classification of all perturbations into a finite-dimensional linear algebra check: whether the unfolding's parameter derivatives span the quotient by the tangent space to the equivalence orbit (our own). Showing that infinitesimal transversality implies genuine smooth versality relies on the Malgrange preparation theorem (our own).

**Wikipedia:** [Unfolding (functions)](https://en.wikipedia.org/wiki/Unfolding_%28functions%29). It says: “an unfolding of a smooth real-valued function ƒ on a smooth manifold is a certain family of functions that includes ƒ.”

**Sources:**

- V. I. Arnold, Geometrical Methods in the Theory of Ordinary Differential Equations, 2nd ed., Springer (1988)

### Gradient potentials restrict low-codimension bifurcations to Thom's catastrophes

**Remember:** Gradient flows x′ = −∇V rule out cycles and restrict ≤ 4-parameter jumps to Thom's seven catastrophes.

*True by definition.* Rank \#5227. MSC 37G10 (Bifurcations of singular points in dynamical systems), 58K35. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A gradient dynamical system has the form x′ = −∇V(x, μ) for a smooth family of scalar potentials V(x, μ). Its equilibria are critical points of V, and bifurcations occur where the Hessian of V becomes degenerate.

**Problem.** For up to four control parameters, every generic gradient bifurcation is locally equivalent to one of René Thom's seven elementary catastrophes (fold, cusp, swallowtail, butterfly, and the three umbilics).

**How the definition helps.** Because V strictly decreases along all nonconstant orbits, periodic and chaotic recurrences are impossible, reducing all dynamics to the singularity theory of scalar functions V(x, μ) via Mather's finite determinacy and splitting lemma (our own). In codimension ≥ 5, continuous moduli appear in function classification and smooth equivalence ceases to be discrete (our own).

**Wikipedia:** [Catastrophe theory](https://en.wikipedia.org/wiki/Catastrophe_theory). It says: “It considers the special case where the long-run stable equilibrium can be identified as the minimum of a smooth, well-defined potential function (Lyapunov function).”

**Sources:**

- V. I. Arnold, Catastrophe Theory, 3rd ed., Springer (1992)

### Spontaneous symmetry breaking turns a symmetric equilibrium into a group orbit

**Remember:** When a symmetric state destabilizes, equivariance multiplies each asymmetric state into an orbit Γ/Σ.

*True by definition.* Rank \#5656. MSC 37G40 (Dynamical aspects of symmetries, equivariant bifurcation theory), 37G10. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spontaneous symmetry breaking occurs in a Γ-equivariant bifurcation when a fully Γ-symmetric equilibrium becomes unstable and gives rise to stable states whose isotropy subgroup Σ is a proper subgroup of Γ.

**Problem.** Every symmetry-broken equilibrium x₀ generates an entire group orbit Γ·x₀ ≅ Γ/Σ of dynamically equivalent equilibria, with zero eigenvalues along continuous group-orbit directions (Goldstone modes) and discrete pattern selection for lattice symmetries.

**How the definition helps.** Because γ x(t) solves x′ = f(x) whenever x(t) does, losing full Γ-symmetry automatically multiplies any single bifurcating state into the homogeneous space Γ/Σ, explaining why pattern-forming bifurcations produce rolls, hexagons, or rotating waves (our own). Determining which isotropy subgroup Σ wins stability requires analyzing the equivariant normal form on the full critical representation (our own).

**Wikipedia:** [Spontaneous symmetry breaking](https://en.wikipedia.org/wiki/Spontaneous_symmetry_breaking). It says: “it can describe systems where the equations of motion or the Lagrangian obey symmetries, but the lowest-energy vacuum solutions or ground states do not exhibit that same symmetry.”

**Sources:**

- M. Golubitsky and I. Stewart, The Symmetry Perspective, Birkhäuser (2002)

### Attractor crises occur when a chaotic attractor hits an unstable periodic orbit

**Remember:** Colliding a strange attractor with a boundary saddle's stable manifold suddenly expands or destroys it.

*True by definition.* Rank \#11533. MSC 37G35 (Dynamical aspects of attractors and their bifurcations), 37D45. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A crisis is a global bifurcation of a chaotic attractor triggered by a tangency or collision between the attractor and an unstable periodic orbit (or its stable manifold) lying either on its basin boundary (boundary crisis) or inside its basin (interior crisis).

**Problem.** At a boundary crisis the strange attractor is suddenly destroyed and replaced by a chaotic repeller whose mean transient lifetime scales as a power law \|μ − μ<sub>c</sub>\|<sup>−γ</sup>, while an interior crisis causes a sudden expansion or merging of chaotic bands.

**How the definition helps.** Once the attractor crosses the stable manifold of the boundary saddle, trajectories that previously stayed trapped leak out along the saddle's unstable manifold, explaining discontinuous jumps in chaotic attractors without any local equilibrium bifurcation (our own). Computing the scaling exponent γ reduces to the eigenvalues of the mediating saddle and the natural measure near the tangency (our own).

**Wikipedia:** [Crisis (dynamical systems)](https://en.wikipedia.org/wiki/Crisis_%28dynamical_systems%29). It says: “a crisis is the sudden appearance or disappearance of a strange attractor as the parameters of a dynamical system are varied. This global bifurcation occurs when a chaotic attractor comes into contact with an unstable periodic orbit or its stable manifold.”

**Sources:**

- C. Grebogi, E. Ott, and J. A. Yorke, Crises, sudden changes in chaotic attractors, and transient chaos, Physica D 7 (1983) 181–200

### Saddle-node ghosts and tangent maps produce Pomeau–Manneville intermittency

**Remember:** Past a saddle-node collision, orbits linger \~ μ<sup>−1/2</sup> in the bottleneck before chaotic bursts reinject.

*True by definition.* Rank \#11075. MSC 37G30 (Infinite nonwandering sets arising in bifurcations of dynamical systems), 37G15. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Intermittency is the irregular alternation between long nearly periodic (laminar) phases and short chaotic bursts that arises just beyond a local saddle-node, subcritical Hopf, or subcritical flip bifurcation with global reinjection.

**Problem.** In Type-I (Pomeau–Manneville) intermittency just past a saddle-node bifurcation x′ = μ + x² (μ &gt; 0), the mean laminar duration scales universally as τ(μ) \~ π / √μ before chaotic reinjection restarts the cycle.

**How the definition helps.** Integrating dx/(μ + x²) across the bottleneck yields arctan(x/√μ)/√μ, immediately predicting the exact μ<sup>−1/2</sup> scaling law from the local normal form alone while the global reinjection supplies the chaotic bursts (our own). Proving existence of an SRB measure with polynomial decay of correlations for intermittent maps requires Young towers (our own).

**Wikipedia:** [Intermittency](https://en.wikipedia.org/wiki/Intermittency). It says: “intermittency is the irregular alternation of phases of apparently periodic and chaotic dynamics (Pomeau–Manneville dynamics), or different forms of chaotic dynamics (crisis-induced intermittency).”

**Sources:**

- Y. Pomeau and P. Manneville, Intermittent transition to turbulence in dissipative dynamical systems, Comm. Math. Phys. 74 (1980) 189–197

### Heteroclinic cycles build robust switching oscillations in symmetric flows

**Remember:** Symmetry fixed subspaces make saddle-to-saddle heteroclinic cycles persist robustly under perturbations.

*True by definition.* Rank \#12723. MSC 37G20 (Hyperbolic singular points with homoclinic trajectories in dynamical systems), 37G40. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A heteroclinic orbit joins two distinct equilibria x₀ and x₁ as t → −∞ and t → +∞; a heteroclinic cycle is a closed chain of equilibria linked sequentially by heteroclinic orbits.

**Problem.** Although saddle-to-saddle heteroclinic connections have positive codimension in general flows, invariant subspaces enforced by symmetry or Lotka–Volterra boundary planes make entire heteroclinic cycles structurally stable and attracting (Guckenheimer–Holmes and May–Leonard cycles).

**How the definition helps.** Within each invariant fixed-point subspace, the target equilibrium acts as a sink rather than a saddle, so the connecting orbit becomes codimension-zero and survives all symmetry-preserving perturbations (our own). Determining whether the cycle attracts nearby trajectories reduces to comparing the product of contracting and expanding eigenvalues around the loop (our own).

**Wikipedia:** [Heteroclinic orbit](https://en.wikipedia.org/wiki/Heteroclinic_orbit). It says: “a heteroclinic orbit (sometimes called a heteroclinic connection) is a path in phase space which joins two different equilibrium points.”

**Sources:**

- M. Krupa, Robust heteroclinic cycles, J. Nonlinear Sci. 7 (1997) 129–176

### Wada basin boundaries make three or more attractors share every boundary point

**Remember:** When a boundary saddle's unstable manifold crosses three basins, all three share every boundary point.

*Rules out counterexamples.* Rank \#8532. MSC 37G35 (Dynamical aspects of attractors and their bifurcations), 37C70. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Three or more disjoint open basins of attraction have the Wada property if every point on the boundary of any one basin also lies on the boundary of every other basin, mimicking the topological lakes of Wada.

**Problem.** In planar diffeomorphisms and forced oscillators with three or more attractors, if the unstable manifold of an accessible boundary saddle intersects every basin, then the entire basin boundary has the Wada property (Nusse–Yorke theorem).

**How the definition helps.** By the inclination (λ-)lemma, backward iterates of a tiny disk crossing all three basins accumulate on the entire stable manifold of the boundary saddle, dragging points of every basin arbitrarily close to every boundary point (our own). This shows final-state sensitivity in bifurcating multi-attractor systems can be far worse than mere smooth or even two-basin fractal boundaries (our own).

**Wikipedia:** [Lakes of Wada](https://en.wikipedia.org/wiki/Lakes_of_Wada). It says: “the lakes of Wada (和田の湖, Wada no mizuumi) are three disjoint connected open sets of the plane or open unit square with the counterintuitive property that they all have the same boundary.”

**Sources:**

- H. E. Nusse and J. A. Yorke, Basins of attraction, Science 271 (1996) 1376–1380

### Kingman's subadditive ergodic theorem gives almost-sure top Lyapunov exponents

**Remember:** Subadditivity f<sub>m+n</sub> ≤ f<sub>m</sub> + f<sub>n</sub> ∘ θ<sup>m</sup> makes f<sub>n</sub>/n converge a.s., giving top random Lyapunov exponents.

*True by definition.* Rank \#2460. MSC 37H15 (Random dynamical systems aspects of multiplicative ergodic theory, Lyapunov exponents), 37A30, 60F15. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence of integrable functions {f<sub>n</sub>} over a measure-preserving system (Ω, P, θ) is subadditive if f<sub>m+n</sub>(ω) ≤ f<sub>m</sub>(ω) + f<sub>n</sub>(θ<sup>m</sup> ω) for all m, n ≥ 1.

**Problem.** For any subadditive ergodic process with inf<sub>n</sub> E\[f<sub>n</sub>\]/n &gt; −∞, the limit lim<sub>n→∞</sub> f<sub>n</sub>(ω)/n exists almost surely and is constant (Kingman's theorem); applied to f<sub>n</sub>(ω) = log ‖A<sub>n</sub>(ω) ⋯ A₁(ω)‖, it proves existence of the top Lyapunov exponent (Furstenberg–Kesten theorem).

**How the definition helps.** Matrix norms satisfy submultiplicativity ‖AB‖ ≤ ‖A‖‖B‖ rather than equality, so Birkhoff's additive theorem does not apply; subadditivity is the exact weaker hypothesis that turns Fekete's deterministic lemma into an ergodic theorem (our own). Computing all lower Lyapunov exponents and splitting invariant subspaces requires passing to exterior powers in Oseledets's theorem (our own).

**Wikipedia:** [Kingman's subadditive ergodic theorem](https://en.wikipedia.org/wiki/Kingman%27s_subadditive_ergodic_theorem). It says: “Intuitively, the subadditive ergodic theorem is a kind of random variable version of Fekete's lemma (hence the name ergodic).”

**Sources:**

- J. F. C. Kingman, The ergodic theory of subadditive stochastic processes, J. Roy. Statist. Soc. B 30 (1968) 499–510

### The Fokker–Planck equation evolves random-flow densities by a deterministic PDE

**Remember:** Taking the L²-adjoint of an SDE generator turns invariant densities into steady Fokker–Planck solutions.

*Makes the theorem clean to state or prove.* Rank \#505. MSC 37H10 (Generation, random and stochastic difference and differential equations), 35Q84, 60J60. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For an Itô diffusion dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ(X<sub>t</sub>) dW<sub>t</sub> with infinitesimal generator L, the Fokker–Planck (Kolmogorov forward) equation ∂<sub>t</sub> p = L\* p = −∇·(b p) + (1/2) ∑ ∂<sub>i</sub>∂j(a{ij} p) governs the time evolution of the law's density p(t, x).

**Problem.** A smooth density ρ is invariant for the stochastic flow if and only if L\* ρ = 0, and for gradient drifts b = −∇V with isotropic noise √(2D), the Gibbs density ρ(x) ∝ exp(−V(x)/D) solves it explicitly.

**How the definition helps.** Testing the process against smooth functions φ via Itô's formula and integrating by parts moves all derivatives off φ onto the density p, replacing noisy sample paths by a single linear parabolic PDE (our own). When diffusion is degenerate (non-elliptic), smoothness of ρ relies on Hörmander's hypoellipticity theorem (our own).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces”

**Sources:**

- H. Risken, The Fokker–Planck Equation, 2nd ed., Springer (1996)

### Stratonovich calculus preserves the chain rule so SDEs generate flows on manifolds

**Remember:** Midpoint Stratonovich integration obeys the chain rule, making SDEs coordinate-free flows on manifolds.

*True by definition.* Rank \#2996. MSC 37H10 (Generation, random and stochastic difference and differential equations), 60H10, 70L10. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Stratonovich stochastic differential equation dX<sub>t</sub> = V₀(X<sub>t</sub>) dt + ∑ V<sub>k</sub>(X<sub>t</sub>) ∘ dW<sub>t</sub><sup>k</sup> evaluates integrands at interval midpoints so that smooth coordinate changes satisfy the classical chain rule df(X<sub>t</sub>) = f′(X<sub>t</sub>) ∘ dX<sub>t</sub>.

**Problem.** Smooth Stratonovich SDEs on a compact manifold are coordinate-invariant and generate stochastic flows of diffeomorphisms (Kunita's theorem), forming canonical random dynamical systems.

**How the definition helps.** Because the ordinary chain rule holds with no second-order Itô correction term, vector fields transform geometrically under diffeomorphisms and smooth approximations of white noise converge to the Stratonovich flow (Wong–Zakai theorem) (our own). The trade-off is that Stratonovich integrals peek ahead and lose the martingale property, requiring conversion to Itô form for expectations (our own).

**Wikipedia:** [Stratonovich integral](https://en.wikipedia.org/wiki/Stratonovich_integral). It says: “Unlike the Itô calculus, Stratonovich integrals are defined such that the chain rule of ordinary calculus holds.”

**Sources:**

- H. Kunita, Stochastic Flows and Stochastic Differential Equations, Cambridge Univ. Press (1990)

### Harris minorization turns general-space Markov chains into regenerative systems

**Remember:** A small set with uniform minorization P<sup>m</sup> ≥ ε ν lets uncountable-space Markov chains regenerate and mix.

*Makes the theorem clean to state or prove.* Rank \#7780. MSC 37H12 (Random iteration), 60J05, 37H30. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov chain on a general state space is Harris recurrent (with a small set C) if it returns to C infinitely often and there exist m ≥ 1, ε &gt; 0, and a probability measure ν such that P<sup>m</sup>(x, ·) ≥ ε ν(·) for all x ∈ C.

**Problem.** Combining a Foster–Lyapunov drift toward C with the minorization P<sup>m</sup>(x, ·) ≥ ε ν(·) guarantees a unique invariant probability measure and geometric convergence in total variation (Harris–Meyn–Tweedie ergodic theorem).

**How the definition helps.** On uncountable spaces two orbits never hit the exact same point, so discrete-state proofs fail; the uniform minorization ε ν on C lets two copies couple with probability ε on every return to C (Nummelin splitting), collapsing the uncountable chain into a renewal process (our own). Verifying minorization for degenerate SPDEs uses asymptotic strong Feller and Hairer–Mattingly coupling (our own).

**Wikipedia:** [Harris chain](https://en.wikipedia.org/wiki/Harris_chain). It says: “The theory of Harris chains and Harris recurrence is useful for treating Markov chains on general (possibly uncountably infinite) state spaces.”

**Sources:**

- S. Meyn and R. L. Tweedie, Markov Chains and Stochastic Stability, 2nd ed., Cambridge Univ. Press (2009)

### Supermartingale Lyapunov functions prove stochastic stability via Dynkin's formula

**Remember:** Requiring LV ≤ 0 makes V(X<sub>t</sub>) a nonnegative supermartingale, giving stability by Doob's inequality.

*True by definition.* Rank \#3662. MSC 37H30 (Stability theory for random and stochastic dynamical systems), 60H10, 93E15. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A stochastic Lyapunov function for a diffusion with generator L is a smooth nonnegative function V with V(0) = 0, V(x) &gt; 0 for x ≠ 0, such that LV(x) ≤ 0 near the equilibrium 0.

**Problem.** If a diffusion admits a stochastic Lyapunov function with LV ≤ 0, then V(X<sub>t∧τ</sub>) is a nonnegative supermartingale and the origin is stable in probability (Khasminskii's theorem), with LV ≤ −cV giving exponential almost-sure stability.

**How the definition helps.** By Dynkin's formula E\[V(X<sub>t∧τ</sub>)\] = V(x₀) + E\[∫₀<sup>t∧τ</sup> LV(X<sub>s</sub>) ds\] ≤ V(x₀), Markov's inequality immediately bounds the exit probability P(sup \|X<sub>t</sub>\| ≥ r) ≤ V(x₀)/inf<sub>\|x\|=r</sub> V(x) in two lines (our own). Constructing an explicit V that controls both drift and Itô second-order diffusion terms is where model-specific analysis lies (our own).

**Wikipedia:** [Dynkin's formula](https://en.wikipedia.org/wiki/Dynkin%27s_formula). It says: “Dynkin's formula is a theorem giving the expected value of any suitably smooth function applied to a Feller process at a stopping time.”

**Sources:**

- R. Khasminskii, Stochastic Stability of Differential Equations, 2nd ed., Springer (2012)

### Metastable exit times follow an exponential barrier law under small noise

**Remember:** Measuring metastability by the quasipotential barrier ΔV turns rare escapes into exp(ΔV/ε) laws.

*Makes the theorem clean to state or prove.* Rank \#4836. MSC 37H20 (Bifurcation theory for random and stochastic dynamical systems), 60F10, 37H30. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A deterministic attractor is metastable under small noise ε &gt; 0 when trajectories remain trapped near it for exponentially long times before rare fluctuations drive them across a saddle into another basin.

**Problem.** For a small-noise gradient diffusion dX<sub>t</sub> = −∇V(X<sub>t</sub>) dt + √(2ε) dW<sub>t</sub>, the mean exit time from a well of depth ΔV satisfies the Eyring–Kramers law E\[τ\] \~ (2π / (\|λ₁\|√(\|det H<sub>s</sub>\|/det H<sub>m</sub>))) exp(ΔV/ε) as ε → 0.

**How the definition helps.** Casting rare transitions as minimal-action paths over the lowest mountain-pass saddle turns an exponentially rare stochastic event into a variational saddle-point calculation, with exact prefactors given by potential-theoretic capacity (Bovier–Eckhoff–Gayrard–Klein) (our own). Extending sharp prefactors to non-reversible drifts requires analyzing non-self-adjoint Fokker–Planck operators (our own).

**Wikipedia:** [Metastability](https://en.wikipedia.org/wiki/Metastability). It says: “metastability is an intermediate energetic state within a dynamical system other than the system's state of least energy.”

**Sources:**

- N. Berglund, Kramers' law: validity, derivations and generalisations, Markov Process. Related Fields 19 (2013) 459–490

### Wasserstein contraction makes random iterated function systems uniquely ergodic

**Remember:** Wasserstein distance makes a contractive weighted IFS a Banach contraction with unique Hutchinson law.

*True by definition.* Rank \#10673. MSC 37H12 (Random iteration), 28A80. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a complete metric space, the 1-Wasserstein (Kantorovich–Rubinstein) distance W₁(μ, ν) = sup<sub>Lip(g)≤1</sub> \|∫ g dμ − ∫ g dν\| metrizes weak convergence with finite first moments.

**Problem.** Any weighted iterated function system of contractions (or maps contractive on average) contracts W₁ strictly and therefore possesses a unique invariant probability measure (Hutchinson measure) to which every initial law converges exponentially (Barnsley–Elton theorem).

**How the definition helps.** By Kantorovich–Rubinstein duality, pushing two measures forward by the same random contraction shrinks their optimal transport cost by the average Lipschitz constant r &lt; 1 in one step, letting the Banach fixed-point theorem finish the proof immediately (our own). Proving smoothness or exact Hausdorff dimension of overlapping IFS measures remains delicate (our own).

**Wikipedia:** [Wasserstein metric](https://en.wikipedia.org/wiki/Wasserstein_metric). It says: “the Wasserstein distance or Kantorovich–Rubinstein metric is a distance function defined between probability distributions on a given metric space M.”

**Sources:**

- J. E. Hutchinson, Fractals and self similarity, Indiana Univ. Math. J. 30 (1981) 713–747

### Disintegrating skew-product measures isolates random sample measures per noise path

**Remember:** Disintegrating an invariant skew-product measure μ into fibers μ\_ω gives φ(t, ω)\_\* μ\_ω = μ<sub>θ<sub>t</sub> ω</sub>.

*True by definition.* Rank \#9609. MSC 37H05 (General theory of random and stochastic dynamical systems), 28A50. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a random dynamical system (θ, φ) over a probability space (Ω, P), an invariant measure μ on Ω × X with Ω-marginal P disintegrates into P-almost unique fiber probability measures {μ\_ω} on X (sample measures) satisfying μ(A) = ∫ μ\_ω(A\_ω) dP(ω).

**Problem.** Skew-product invariance of μ is equivalent to fiberwise equivariance φ(t, ω)\_\* μ\_ω = μ<sub>θ<sub>t</sub> ω</sub>; for white-noise systems, Markov stationary measures correspond bijectively to past-measurable sample measures via pullback limits μ\_ω = lim<sub>t→∞</sub> φ(t, θ<sub>-t</sub>ω)\_\* ρ.

**How the definition helps.** Disintegration replaces a single static distribution with a moving random measure μ\_ω adapted to the noise history, letting ergodic theory, random entropy, and SRB theory run fiber by fiber (our own). Showing that past-measurable disintegrations exist and stay atomic or smooth requires martingale convergence and Pesin theory (our own).

**Wikipedia:** [Disintegration theorem](https://en.wikipedia.org/wiki/Disintegration_theorem). It says: “It rigorously defines the idea of a non-trivial "restriction" of a measure to a measure zero subset of the measure space in question.”

**Sources:**

- L. Arnold, Random Dynamical Systems, Springer (1998)

### Langevin damping balances noise against energy to select Gibbs equilibrium

**Remember:** Balancing damping −γp with √(2γ/β) noise cancels divergence terms so Boltzmann–Gibbs is exact.

*True by definition.* Rank \#6240. MSC 37H10 (Generation, random and stochastic difference and differential equations), 82C31. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The underdamped Langevin equation dq = p dt, dp = (−∇V(q) − γp) dt + √(2γ/β) dW<sub>t</sub> couples a Hamiltonian system with linear momentum friction γ &gt; 0 and thermal white noise at inverse temperature β.

**Problem.** The canonical Boltzmann–Gibbs measure Z⁻¹ exp(−β(‖p‖²/2 + V(q))) dq dp is invariant and, under confining V, exponentially attracting despite noise acting only on the momentum coordinates (hypocoercivity).

**How the definition helps.** Balancing the friction rate γ against the noise variance 2γ/β cancels the divergence of the damping term against the momentum Laplacian in L\* ρ = 0 identically (our own). Proving exponential convergence to equilibrium when noise is missing from position q requires Villani's hypocoercivity or Mattingly–Stuart–Higham Lyapunov–Harris estimates (our own).

**Wikipedia:** [Langevin equation](https://en.wikipedia.org/wiki/Langevin_equation). It says: “a Langevin equation (named after Paul Langevin) is a stochastic differential equation describing how a system evolves when subjected to a combination of deterministic and fluctuating ("random") forces.”

**Sources:**

- C. Villani, Hypocoercivity, Mem. Amer. Math. Soc. 202 (2009)

### Lyapunov sign flips separate dynamical from phenomenological noise bifurcations

**Remember:** Zero-crossing Lyapunov exponents define D-bifurcations, distinct from stationary-density shape flips.

*True by definition. Confidence: medium.* Rank \#6293. MSC 37H20 (Bifurcation theory for random and stochastic dynamical systems), 37H15. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a random dynamical system, a phenomenological (P-) bifurcation is a qualitative change in the shape (e.g. unimodal to bimodal) of the stationary density, whereas a dynamical (D-) bifurcation occurs when a Lyapunov exponent of an invariant random measure crosses zero and a new invariant measure branches off.

**Problem.** In the noisy pitchfork SDE dX = (αX − X³) dt + σX ∘ dW, the stationary density changes shape at α = σ²/2 (P-bifurcation) while the true dynamical stability of X = 0 flips at λ = α = 0 (D-bifurcation), showing the two notions split cleanly.

**How the definition helps.** Distinguishing pathwise stability (zero-crossing of the Lyapunov exponent of a sample measure) from static density shape resolves paradoxes where additive or multiplicative noise deforms histograms without destabilizing trajectories (our own). Classifying stochastic Hopf and pitchfork D-bifurcations requires analyzing the two-point motion's invariant measures on the sphere bundle (our own).

**Wikipedia:** [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent). It says: “the Lyapunov exponent or Lyapunov characteristic exponent of a dynamical system is a quantity that characterizes the exponential rate of separation of infinitesimally close trajectories.”

**Sources:**

- L. Arnold, Random Dynamical Systems, Springer (1998)

### Cocycles over a noise shift extend ergodic dynamics to stochastic equations

**Remember:** Pairing a noise shift θₜ with a cocycle φ(t+s,ω) = φ(t,θₛω)∘φ(s,ω) turns stochastic flows into skew products.

*Makes the theorem clean to state or prove.* Rank \#7043. MSC 37H05 (General theory of random and stochastic dynamical systems), 37H10, 47H40. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A random dynamical system consists of a measure-preserving base flow θₜ on a probability space (Ω, ℙ) driving the noise together with a measurable cocycle φ(t, ω) : X → X satisfying φ(0, ω) = id and φ(t + s, ω) = φ(t, θₛω) ∘ φ(s, ω).

**Problem.** The cocycle identity makes the skew-product flow Θₜ(ω, x) = (θₜω, φ(t, ω)x) an ordinary deterministic dynamical system on Ω × X, bringing ergodic theorems, invariant measures, and Oseledets exponents to stochastic differential equations.

**How the definition helps.** Because the noise depends on time, φ(t, ω) alone fails the semigroup law; shifting ω by θₛ in the cocycle relation restores exact composition on the extended space Ω × X (our own). Ergodicity of the noise base then lets deterministic ergodic theory apply directly to random paths (our own).

**Wikipedia:** [Random dynamical system](https://en.wikipedia.org/wiki/Random_dynamical_system). It says: “It consists of a base flow, the "noise", and a cocycle dynamical system on the "physical" phase space.”

**Sources:**

- L. Arnold, Random Dynamical Systems, Springer Monographs in Mathematics (1998)

### Shared randomness gives unique stationarity

**Remember:** Coupling two laws via an average-contracting random map shrinks Wasserstein distance to a unique stationary law.

*True by definition.* Rank \#12289. MSC 37H12 (Random iteration), 37A30. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Random maps contract on average when moving two points by the same random map shrinks their expected distance by a uniform factor λ &lt; 1. On laws, the matching distance is the Wasserstein distance, the infimum of the expected distance over joint samples with the given laws.

**Problem.** Choose continuous maps independently from a fixed law on a compact parameter space, with continuous dependence on the parameter and point. On a compact metric state space, average contraction gives a unique stationary law, meaning one random step preserves it.

**How the definition helps.** Moving both points of a joint sample by one independent random map gives a joint sample of the new laws, with expected distance shrunk by λ (our own). Taking the infimum shows that one random step contracts Wasserstein distance by λ. Laws on a compact metric space form a complete space, so Banach’s fixed-point theorem gives exactly one stationary law.

**Paper or page:** [The Hutchinson-Barnsley theory for generalized iterated function systems by means of infinite iterated function systems](https://arxiv.org/abs/2204.00373v2). It says: “is contractive in the Monge-Kantorovich metric with Lip(Mℛ) ≤ λ &lt; 1.”

**Sources:** none listed.

### The symplectic definition makes Hamiltonian energy conservation immediate

**Remember:** Defining X<sub>H</sub> by dH(Y) = ω(X<sub>H</sub>, Y) with alternating ω makes dH(X<sub>H</sub>) = ω(X<sub>H</sub>, X<sub>H</sub>) = 0 conserve energy.

*True by definition.* Rank \#662. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 70H05. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hamiltonian vector field X of an energy H on a symplectic manifold is defined by dH(Y) = ω(X, Y) for every tangent vector Y. Here the symplectic form ω is a closed, nondegenerate pairing of tangent vectors that is alternating, so ω(X, X) = 0.

**Problem.** The energy H remains constant along every trajectory of its Hamiltonian vector field.

**How the definition helps.** Along a trajectory the derivative of H is dH(X) = ω(X, X), which is zero because ω is alternating. In Hamilton’s equations the same fact appears as the cancellation of two terms (our own).

**Wikipedia:** [Hamiltonian vector field](https://en.wikipedia.org/wiki/Hamiltonian_vector_field). It says: “The Hamiltonian H is constant along the integral curves, because ⟨dH, γ̇⟩ = ω(X<sub>H</sub>(γ), X<sub>H</sub>(γ)) = 0.”

**Sources:** none listed.

### Commuting flows make compact regular level sets tori

**Remember:** n independent commuting integrals give a transitive ℝⁿ-action on compact regular levels, forcing them to be tori.

*True by definition.* Rank \#1818. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hamiltonian system on a 2n-dimensional symplectic manifold is Liouville integrable when it has n conserved functions with independent differentials whose pairwise Poisson brackets vanish. A regular level set is a common level set of these functions on which the differentials are independent.

**Problem.** Every compact connected regular level set of a Liouville integrable system is an n-dimensional torus. On it the motion is a linear flow with constant velocity.

**How the definition helps.** Vanishing brackets make the n Hamiltonian flows commute, so together they give an action of the additive group ℝⁿ on each level set. This action has open orbits, so a connected level set is ℝⁿ modulo the times that fix a point (our own). Compactness makes those times a lattice ℤⁿ, so the level set is an n-torus with straight-line flows (our own).

**Wikipedia:** [Liouville–Arnold theorem](https://en.wikipedia.org/wiki/Liouville%E2%80%93Arnold_theorem). It says: “is furthermore compact and connected, it is diffeomorphic to the N-torus 𝕋ⁿ.”

**Paper or page:** [Deformational rigidity of integrable metrics on the torus](https://arxiv.org/abs/2210.02961). It says: “is diffeomorphic to an n-dimensional torus 𝕋ⁿ, called a Liouville torus.”

**Sources:**

- [V. I. Arnold, Mathematical Methods of Classical Mechanics, Graduate Texts in Mathematics, Springer (1989)](https://doi.org/10.1007/978-1-4757-2063-1)

### Gromov non-squeezing separates symplectic rigidity from volume preservation

**Remember:** No symplectic map embeds a 2n-ball of radius R into a cylinder of radius r &lt; R (Gromov rigidity).

*Rules out counterexamples.* Rank \#2429. MSC 37J11 (Symplectic and canonical mappings), 53D05, 70H12. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A symplectomorphism φ: U → V between open subsets of (ℝ<sup>2n</sup>, ω₀) preserves the 2-form ω₀ = ∑ dp<sub>i</sub> ∧ dq<sub>i</sub>, a strictly stronger condition than preserving 2n-dimensional volume ω₀<sup>n</sup>/n!.

**Problem.** There exists a symplectic embedding of the closed ball B<sup>2n</sup>(R) into the symplectic cylinder Z<sup>2n</sup>(r) = B²(r) × ℝ<sup>2n−2</sup> if and only if R ≤ r (Gromov's non-squeezing theorem), proving C⁰-rigidity of symplectomorphisms (Eliashberg–Gromov).

**How the definition helps.** Volume preservation easily squeezes any ball into an arbitrarily thin cylinder in dimension ≥ 4, so the theorem pinpoints genuine 2-dimensional symplectic width (Gromov width) as a sharp obstruction (our own). Gromov's proof passes a J-holomorphic curve through the center of the ball whose symplectic area is bounded below by πR² (monotonicity) and above by πr² (cylinder cross-section) (our own).

**Wikipedia:** [Non-squeezing theorem](https://en.wikipedia.org/wiki/Non-squeezing_theorem). It says: “The theorem states that one cannot embed a ball into a cylinder via a symplectic map unless the radius of the ball is less than or equal to the radius of the cylinder.”

**Sources:**

- M. Gromov, Pseudoholomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347

### Momentum maps reduce symmetric phase spaces to symplectic quotients

**Remember:** An equivariant momentum map μ packages symmetry generators so μ⁻¹(0)/G inherits a reduced symplectic form.

*Makes the theorem clean to state or prove.* Rank \#1580. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 37J39, 53D20. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a symplectic action of a Lie group G on (M, ω), an equivariant momentum map μ : M → 𝔤\* assigns to each Lie-algebra element ξ a Hamiltonian function ⟨μ, ξ⟩ whose Hamiltonian vector field is the infinitesimal generator of ξ.

**Problem.** Marsden–Weinstein symplectic reduction: if a Hamiltonian H is G-invariant, μ is conserved (Noether's theorem), and when G acts freely and properly on μ⁻¹(0), the quotient μ⁻¹(0)/G inherits a unique symplectic form reducing phase-space dimension by 2 dim G.

**How the definition helps.** Skew-symmetry gives d⟨μ, ξ⟩(X<sub>H</sub>) = −dH(X\_ξ) = 0, proving conservation in one line (our own). On μ⁻¹(0), the kernel of the restricted 2-form ω\|<sub>μ⁻¹(0)</sub> is precisely the tangent space to the G-orbits, so quotienting by G kills all degeneracy and restores a clean symplectic manifold (our own).

**Wikipedia:** [Momentum map](https://en.wikipedia.org/wiki/Momentum_map). It says: “Assume now that G acts freely and properly on μ⁻¹(0). It follows that 0 is a regular value of μ, so μ⁻¹(0) and its quotient μ⁻¹(0)/G are both smooth manifolds. The quotient inherits a symplectic form from M”

**Sources:**

- J. Marsden and A. Weinstein, Reduction of symplectic manifolds with symmetry, Rep. Math. Phys. 5 (1974) 121–130
- K. R. Meyer, Symmetries and integrals in mechanics, in Dynamical Systems (1973) 259–272

### Contact 1-forms canonically define Reeb flows on odd-dimensional energy shells

**Remember:** Maximal non-integrability α ∧ (dα)<sup>n</sup> ≠ 0 defines a unique Reeb flow with closed orbits on 3-manifolds.

*True by definition.* Rank \#2778. MSC 37J55 (Contact systems), 53D10, 37J46. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A contact form on a (2n + 1)-manifold M is a 1-form α satisfying α ∧ (dα)<sup>n</sup> ≠ 0 everywhere. Its Reeb vector field R is uniquely determined by ι<sub>R</sub> dα = 0 and α(R) = 1.

**Problem.** On every closed 3-dimensional contact manifold (and many higher-dimensional ones), the Reeb vector field carries at least one closed periodic orbit (Taubes's 2007 proof of the 3D Weinstein conjecture, extending Hofer's overtwisted case).

**How the definition helps.** Maximal non-integrability makes dα nondegenerate on the hyperplane distribution ker α, pinpointing a unique transverse 1D kernel direction R that agrees with the Hamiltonian vector field on every contact-type energy hypersurface (our own). Proving closed Reeb orbits exist globally requires Seiberg–Witten Floer homology or embedded contact homology (our own).

**Wikipedia:** [Reeb vector field](https://en.wikipedia.org/wiki/Reeb_vector_field). It says: “in a contact manifold, given a contact 1-form α, the Reeb vector field satisfies R∈ker dα, α(R)=1”

**Sources:**

- C. H. Taubes, The Seiberg–Witten equations and the Weinstein conjecture, Geom. Topol. 11 (2007) 2117–2202

### Lax pairs preserve eigenvalues

**Remember:** Writing evolution as dL/dt = \[B, L\] evolves L by similarity U(t)L(0)U(t)⁻¹, conserving its spectrum.

*True by definition.* Rank \#4063. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A matrix Lax representation writes a system as dL/dt = BL − LB, for matrices L and B whose entries depend on the state. This says that L changes only by an infinitesimal change of basis (our own).

**Problem.** In a finite-dimensional matrix Lax equation, the characteristic polynomial is constant along each solution.

**How the definition helps.** Solve dU/dt = BU with U(0) the identity; U stays invertible, and differentiating shows that U⁻¹LU is constant (our own). So L(t) is similar to L(0) and has the same characteristic polynomial (our own).

**Paper or page:** [Linearization, separability and Lax pairs representation of a₄⁽²⁾ Toda lattice](https://arxiv.org/abs/2501.02164v1). It says: “is given by: Ẋ = \[X(λ), Y(λ)\] by taking”

**Sources:**

- [Peter D. Lax, Integrals of nonlinear equations of evolution and solitary waves (1968)](https://doi.org/10.1002/cpa.3160210503)
- [Bruce Lionnel Lietap Ndi, Djagwa Dehainsala and Joseph Dongho, Linearization, separability and Lax pairs representation of a₄⁽²⁾ Toda lattice (2025)](https://arxiv.org/abs/2501.02164v1)

### Generating functions of the Hamilton–Jacobi PDE straighten flows by quadratures

**Remember:** A complete integral S(q, α) of H(q, ∂S/∂q) = E conjugates the Hamiltonian flow to constant coordinates.

*True by definition.* Rank \#697. MSC 37J06 (General theory of finite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, invariants), 70H20, 37J35. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Hamilton–Jacobi equation is the first-order nonlinear PDE ∂S/∂t + H(q, ∂S/∂q, t) = 0 for a generating function S(q, α, t) depending on n independent constants α = (α₁, …, α<sub>n</sub>) with det(∂²S/∂q∂α) ≠ 0.

**Problem.** Given any complete integral S(q, α, t) of the Hamilton–Jacobi equation, setting ∂S/∂α = β solves Hamilton's equations algebraically without further integration (Jacobi's theorem).

**How the definition helps.** Using S as a Type-2 generating function transforms H into K ≡ 0 identically, so the transformed coordinates (α, β) are literally constant along every orbit (our own). Finding a complete integral shifts the work to separating variables in orthogonal Stäckel coordinates or building weak viscosity/KAM solutions past caustics (our own).

**Wikipedia:** [Hamilton–Jacobi equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi_equation). It says: “the Hamilton–Jacobi equation, named after William Rowan Hamilton and Carl Gustav Jacob Jacobi, is an alternative formulation of classical mechanics, equivalent to other formulations such as Newton's laws of motion, Lagrangian mechanics and Hamiltonian mechanics.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Springer (1989)

### Coadjoint orbits carry canonical Kirillov–Kostant–Souriau symplectic structures

**Remember:** Evaluating ξ(\[X, Y\]) equips every coadjoint orbit 𝒪\_ξ ⊂ 𝔤\* with a canonical G-invariant symplectic form.

*True by definition.* Rank \#3441. MSC 37J37 (Relations of finite-dimensional Hamiltonian and Lagrangian systems with Lie algebras and other algebraic structures), 53D20, 22E46. arXiv math.SG, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a Lie group G with Lie algebra 𝔤, the coadjoint orbit 𝒪\_ξ = Ad\*<sub>G</sub>(ξ) ⊂ 𝔤\* carries the canonical KKS 2-form ω\_ξ(ad\*<sub>X</sub> ξ, ad\*<sub>Y</sub> ξ) = ⟨ξ, \[X, Y\]⟩.

**Problem.** Every coadjoint orbit is a homogeneous symplectic manifold whose inclusion into 𝔤\* is its momentum map, turning Euler's rigid-body equations and Adler–Kostant–Symes integrable systems into canonical Hamiltonian flows on coadjoint orbits.

**How the definition helps.** Because the stabilizer of ξ is precisely the kernel of (X, Y) ↦ ⟨ξ, \[X, Y\]⟩, the 2-form ω\_ξ is automatically nondegenerate, and its closedness is literally the Jacobi identity of 𝔤 (our own). Classifying Hamiltonian G-spaces via their coadjoint-orbit momentum images connects classical mechanics to Kirillov's orbit method in representation theory (our own).

**Wikipedia:** [Coadjoint representation](https://en.wikipedia.org/wiki/Coadjoint_representation). It says: “If 𝔤 denotes the Lie algebra of G, the corresponding action of G on 𝔤∗, the dual space to 𝔤, is called the coadjoint action.”

**Sources:**

- A. A. Kirillov, Lectures on the Orbit Method, AMS (2004)

### Torus momentum maps image compact symplectic manifolds onto convex polytopes

**Remember:** Even-index Morse–Bott components force a Hamiltonian torus momentum map to image onto a convex polytope.

*True by definition.* Rank \#7023. MSC 37J39 (Relations of finite-dimensional Hamiltonian and Lagrangian systems with topology, geometry and differential geometry (symplectic geometry, Poisson geometry, etc.)), 53D20, 57S15. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an effective Hamiltonian action of a torus T<sup>k</sup> on a compact connected symplectic manifold (M, ω) with momentum map μ: M → 𝔱\*, the image μ(M) is the momentum polytope.

**Problem.** The image μ(M) is the convex hull of the images of the T<sup>k-fixed</sup> points, and every level set μ⁻¹(c) is connected (Atiyah–Guillemin–Sternberg convexity theorem, generalizing Kostant's and Schur–Horn's theorems).

**How the definition helps.** Each generic linear component ⟨μ, ξ⟩ is a Morse–Bott function whose critical submanifolds all have even index and coindex (because the Hessian commutes with a compatible complex structure), forbidding local maxima or minima on interior levels and forcing connected fibers and convex images (our own). When k = dim M / 2, Delzant's theorem classifies the entire symplectic manifold uniquely from its polytope (our own).

**Wikipedia:** [Kostant's convexity theorem](https://en.wikipedia.org/wiki/Kostant%27s_convexity_theorem). It says: “Kostant's convexity theorem states that the projection of every coadjoint orbit of a connected compact Lie group into the dual of a Cartan subalgebra is a convex set.”

**Sources:**

- M. F. Atiyah, Convexity and commuting Hamiltonians, Bull. London Math. Soc. 14 (1982) 1–15

### Area preservation excludes fixed-point-free twist maps

**Remember:** An area-preserving annulus homeomorphism twisting boundaries oppositely must have at least two fixed points.

*Rules out counterexamples.* Rank \#6187. MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 37E40, 70K43. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A twist map of the closed annulus is a homeomorphism, isotopic to the identity, that turns its two boundary circles in opposite directions. The Poincaré–Birkhoff theorem also asks that the map preserve area, or more generally a measure with positive density.

**Problem.** Every area-preserving twist map of the closed annulus has at least two fixed points.

**How the definition helps.** The elementary proof builds, from a twist map without fixed points, a loop mapped to one side of itself, which area preservation forbids. Without area preservation the theorem fails: let φ be an increasing bijection of \[0, 1\] with φ(r) &gt; r for 0 &lt; r &lt; 1 (our own). Then the twist map (r, θ) ↦ (φ(r), θ + (r − ½)/2), θ modulo 1, fixes no point (our own).

**Wikipedia:** [Poincaré–Birkhoff theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Birkhoff_theorem). It says: “every area-preserving, orientation-preserving homeomorphism of an annulus that rotates the two boundaries in opposite directions has at least two fixed points.”

**Paper or page:** [An Elementary Proof of Poincaré's Last Geometric Theorem](https://arxiv.org/abs/2111.08855). It says: “Moreover, f(C) never crosses over C, and thus violates the existence of a positive integral invariant.”

**Sources:**

- [G. D. Birkhoff, Proof of Poincaré's geometric theorem, Trans. Amer. Math. Soc. 14 (1913) 14–22](https://doi.org/10.2307/1988766)
- [An Elementary Proof of Poincaré's Last Geometric Theorem, arXiv:2111.08855](https://arxiv.org/abs/2111.08855)

### Signed products make canonical graphs Lagrangian

**Remember:** Equipping M₁ × M₂ with π₂\*ω₂ − π₁\*ω₁ turns symplectomorphisms f\*ω₂ = ω₁ into Lagrangian graphs.

*True by definition.* Rank \#7903. MSC 37J11 (Symplectic and canonical mappings). arXiv math.SG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let M₁ and M₂ be symplectic manifolds of the same dimension, with forms ω₁ and ω₂. The signed form on the product M₁ × M₂ is ω₂ minus ω₁, each pulled back by its coordinate projection. A submanifold is Lagrangian if it has half the ambient dimension and the form vanishes on its tangent spaces.

**Problem.** A diffeomorphism φ from M₁ to M₂ preserves the symplectic forms exactly when its graph is Lagrangian in the product with the signed form.

**How the definition helps.** On the graph of φ the signed form restricts to φ\*ω₂ − ω₁, which is zero exactly when φ preserves the forms (our own). The graph of a diffeomorphism has the dimension of M₁, half that of the product (our own). The plain sum would restrict to 2ω₁ on the graph of a map that preserves the forms, so it would fail (our own).

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662v1). It says: “A diffeomorphism φ is a symplectomorphism if and only if Γφ is a Lagrangian submanifold of (M₁ × M₂, ω̃).”

**Sources:** none listed.

### Definite Krein signature stops imaginary eigenvalues from splitting into instability

**Remember:** Definite symplectic Krein form prevents colliding imaginary eigenvalues from leaving the imaginary axis.

*Rules out counterexamples. Confidence: medium.* Rank \#10346. MSC 37J20 (Bifurcation problems for finite-dimensional Hamiltonian and Lagrangian systems), 37J25. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On the complexified eigenspace of a purely imaginary eigenvalue iω of a linear Hamiltonian operator J A, the Krein signature is the sign of the Hermitian quadratic form κ(v) = −i ω(v, v̄), which is invariant under Hamiltonian perturbations.

**Problem.** Two purely imaginary eigenvalues colliding as a parameter varies can split off the imaginary axis (a Hamiltonian–Hopf / Krein bifurcation) only if they have opposite Krein signatures; definite Krein signature guarantees parametric spectral stability (Krein–Gel'fand–Lidskii theorem).

**How the definition helps.** Because the signature of a nondegenerate Hermitian form is locally constant under continuous deformations, colliding eigenvalues of the same sign would force a real-eigenvalue pair whose symplectic Krein form is strictly indefinite (signature 0)—a contradiction (our own). Computing nonlinear stability past a opposite-sign Krein collision uses the Hamiltonian–Hopf normal form (our own).

**Wikipedia:** [Indefinite inner product space](https://en.wikipedia.org/wiki/Indefinite_inner_product_space). It says: “an indefinite inner product space is a complex vector space K equipped with a Hermitian form ⟨⋅,⋅⟩ such that there exist x,y∈K with ⟨x,x⟩&gt;0 and ⟨y,y⟩&lt;0.”

**Sources:**

- R. S. MacKay, Stability of equilibria of Hamiltonian systems, in Hamiltonian Dynamical Systems, Adam Hilger (1987)

### The Maslov index counts winding of Lagrangian subspaces to grade periodic orbits

**Remember:** Signed intersections of a Lagrangian loop with the Maslov cycle give a homotopy integer grading orbits.

*True by definition.* Rank \#5788. MSC 37J12 (Fixed points and periodic points of finite-dimensional Hamiltonian and Lagrangian systems), 53D12. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Maslov index is the winding number (via det²: U(n)/O(n) → S¹) of a loop or path of Lagrangian subspaces in a symplectic vector space, counting signed intersections with the codimension-1 singular Maslov cycle.

**Problem.** The Maslov index and its symplectic-path extension (the Conley–Zehnder index) classify linearized Hamiltonian flows up to homotopy, provide the grading of Floer homology, and determine the phase shifts at caustics in semiclassical quantization.

**How the definition helps.** Because the Lagrangian Grassmannian Λ(n) has fundamental group ℤ generated by det², intersecting a path of subspaces with one fixed cycle yields an exact homotopy-invariant integer that tracks focal points and rotation numbers across all dimensions at once (our own). Relating Conley–Zehnder indices to Morse indices along closed geodesics uses the Duistermaat–Bott iteration formulas (our own).

**Wikipedia:** [Maslov index](https://en.wikipedia.org/wiki/Maslov_index). It says: “It is associated most classically with a loop or path of Lagrangian subspaces in a symplectic vector space, and measures how that path meets a distinguished singular hypersurface”

**Sources:**

- J. Robbin and D. Salamon, The Maslov index for paths, Topology 32 (1993) 827–844

### Confocal caustics turn elliptic billiards into translation on an elliptic curve

**Remember:** Pairs of ellipse points and confocal tangents form an elliptic curve where billiards act by translation.

*True by definition.* Rank \#4706. MSC 37J70 (Completely integrable discrete dynamical systems), 37C83, 14H52. arXiv math.DS, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In an elliptic billiard, every trajectory segment remains tangent to a fixed confocal conic (caustic). The set of pairs (point on outer conic, tangent line to inner conic) forms a smooth elliptic curve E.

**Problem.** If a single billiard trajectory (or inscribed-circumscribed polygon between two conics) closes after n bounces, then EVERY trajectory tangent to the same caustic closes in exactly n bounces (Poncelet's closure theorem), making elliptic billiards a prototypical discrete integrable system.

**How the definition helps.** Viewing each bounce as the involution swapping the two intersections of a line with the outer conic and the two tangents from a point to the inner conic makes their composition a constant translation P ↦ P + c on the group law of the elliptic curve E, so closing after n steps depends only on whether n c = 0 in E—independent of the starting point (our own). Extending Poncelet porisms to higher-dimensional ellipsoids uses Jacobians of hyperelliptic curves (our own).

**Wikipedia:** [Poncelet's closure theorem](https://en.wikipedia.org/wiki/Poncelet%27s_closure_theorem). It says: “whenever a polygon is inscribed in one conic section and circumscribes another one, the polygon must be part of an infinite family of polygons that are all inscribed in and circumscribe the same two conics.”

**Sources:**

- P. Griffiths and J. Harris, On Cayley's explicit solution to Poncelet's porism, Enseign. Math. 24 (1978) 31–40

### Isoenergetic nondegeneracy traps 2-DOF orbits between surviving KAM tori

**Remember:** Nonzero frequency-ratio variation on 3D energy shells packs KAM 2-tori tightly, trapping 2-DOF orbits.

*Rules out counterexamples. Confidence: medium.* Rank \#12364. MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 70H08, 37J25. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integrable Hamiltonian h(I) is isoenergetically nondegenerate when, on each energy level, the ratios of its frequencies change with the actions at a nonzero rate. Equivalently, the Hessian of h, with the gradient of h added as an extra row and column, has nonzero determinant.

**Problem.** In two degrees of freedom, let h be isoenergetically nondegenerate. Then, under any small enough analytic perturbation, the actions of every orbit stay close to their initial values for all time.

**How the definition helps.** The condition puts surviving invariant 2-tori close together on every 3-dimensional energy surface, and each torus traps the orbits beside it (our own). Kolmogorov's nonzero Hessian is not enough, since (I₁² − I₂²)/2 + ε sin(θ₁ + θ₂) has orbits whose actions drift at speed ε (our own). With three or more degrees of freedom the tori no longer separate the energy surfaces, so the actions can drift, which is called Arnold diffusion.

**Wikipedia:** [Arnold diffusion](https://en.wikipedia.org/wiki/Arnold_diffusion). It says: “It occurs in systems with more than N=2 degrees of freedom, since the N-dimensional invariant tori do not separate the 2N-1 dimensional phase space any more.”

**Sources:**

- [V. I. Arnol'd, Small denominators and problems of stability of motion in classical and celestial mechanics, Russian Math. Surveys 18 (1963) 85–191](https://doi.org/10.1070/RM1963v018n06ABEH001143)

### Nonholonomic velocity constraints break Liouville volume preservation

**Remember:** Non-integrable velocity constraints conserve energy yet break Liouville volume preservation.

*Rules out counterexamples.* Rank \#11673. MSC 37J60 (Nonholonomic dynamical systems), 70F25. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A nonholonomic mechanical system constrains velocities to a non-integrable distribution 𝒟 ⊂ TQ (such as no-slip rolling or a knife edge), evolving by the Lagrange–d'Alembert principle rather than Hamilton's variational principle on restricted curves.

**Problem.** Although nonholonomic systems like the Chaplygin sleigh strictly conserve mechanical energy, they can violate Liouville's theorem—displaying phase-space volume contraction, asymptotic equilibria, and limit cycles impossible in Hamiltonian dynamics.

**How the definition helps.** Because the reaction forces are orthogonal to virtual displacements in 𝒟 rather than derived from a potential, the bracket fails the Jacobi identity whenever \[𝒟, 𝒟\] ⊄ 𝒟, breaking symplectic structure while keeping kinetic energy constant (our own). Identifying when a nonholonomic system still admits a smooth invariant measure (Chaplygin's reducing multiplier theorem) is a central geometric problem (our own).

**Wikipedia:** [Chaplygin sleigh](https://en.wikipedia.org/wiki/Chaplygin_sleigh). It says: “Because this constraint is nonholonomic, Liouville's theorem does not apply, and although energy is conserved, the motion is dissipative in the sense that phase-space volume is not conserved.”

**Sources:**

- A. M. Bloch, Nonholonomic Mechanics and Control, 2nd ed., Springer (2015)

### Extra noncommuting integrals shrink invariant tori, closing Kepler orbits

**Remember:** Having k &gt; n independent integrals shrinks tori to dimension 2n − k; five Kepler integrals force closed circles.

*Makes the theorem clean to state or prove.* Rank \#10466. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 70H06. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A system with n degrees of freedom is superintegrable when it has k &gt; n independent conserved quantities whose Poisson brackets are functions of them. The matrix of these brackets must have a kernel of constant dimension m = 2n − k. This m is also the dimension of the common level sets.

**Problem.** Each compact connected common level set of a superintegrable system is a torus of dimension m = 2n − k, smaller than n. In the Kepler problem, five independent conserved quantities on six-dimensional phase space make these tori circles, so each bounded collision-free orbit is periodic.

**How the definition helps.** The kernel of the bracket matrix gives m functions of the conserved quantities whose commuting flows sweep out each m-dimensional level set (our own). The Liouville–Arnold argument then makes each compact connected level set an m-torus, and k = n gives back the Liouville–Arnold theorem (our own). In the Kepler problem, energy, angular momentum and the Runge–Lenz vector, which points to the nearest approach, give m = 1 (our own).

**Wikipedia:** [Superintegrable Hamiltonian system](https://en.wikipedia.org/wiki/Superintegrable_Hamiltonian_system). It says: “Then the fibered manifold F is a fiber bundle in tori Tᵐ.”

**Sources:**

- [A. S. Mishchenko and A. T. Fomenko, Generalized Liouville method of integration of Hamiltonian systems, Funct. Anal. Appl. 12 (1978) 113–121](https://doi.org/10.1007/BF01076254)

### Rescaled contact forms expose Reeb motion

**Remember:** Dividing a contact form η by −H where H ≠ 0 turns any contact Hamiltonian field into a Reeb vector field.

*True by definition.* Rank \#11206. MSC 37J55 (Contact systems), 53D10. arXiv math.SG, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A contact form η on a (2n + 1)-manifold satisfies η ∧ (dη)ⁿ ≠ 0 everywhere. The contact Hamiltonian field X of a function H satisfies η(X) = −H, and its flow only rescales η (our own). That is, the Lie derivative of η along X is aη for a smooth function a.

**Problem.** Where H is nonzero, X is the Reeb field of −η/H. For a contact form α, its Reeb field R satisfies α(R) = 1 and dα(R,v) = 0 for every tangent vector v.

**How the definition helps.** Evaluating the rescaling identity on X shows that H changes along X by the same factor a, so the flow preserves α = −η/H (our own). Then α(X) = 1, and Cartan’s formula gives dα(X, ·) = (Lie derivative of α along X) − d(α(X)) = 0 (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “L(Xₕ)η = −ℛ(h)η”

**Sources:** none listed.

### Euler–Arnold geodesics cast incompressible fluid flow on volume-preserving Diff(M)

**Remember:** Right-invariant L² kinetic energy on SDiff(M) turns incompressible Euler flow into a curved geodesic.

*True by definition.* Rank \#3355. MSC 37K65 (Hamiltonian systems on groups of diffeomorphisms and on manifolds of mappings and metrics), 35Q31, 58D05. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An Euler–Arnold equation is the geodesic equation on an infinite-dimensional Lie group G endowed with a right-invariant Riemannian metric; for G = SDiff(M) of volume-preserving diffeomorphisms with L² metric, it is the incompressible Euler equation ∂<sub>t</sub> u + (u·∇)u = −∇p.

**Problem.** Ideal fluid mechanics, KdV (on Bott–Virasoro), Camassa–Holm (H¹ metric on Diff(S¹)), and Landau–Lifshitz are all Euler–Arnold geodesic flows, and Arnold's curvature formula on SDiff(T²) explains exponential Lyapunov instability of weather forecasting geometrically (Arnold 1966).

**How the definition helps.** Lifting the Eulerian velocity u(t) to the Lagrangian fluid-particle map g(t) ∈ SDiff(M) makes kinetic energy right-invariant, so Euler–Poincaré reduction turns a nonlinear fluid PDE into geodesic motion whose sectional curvatures directly measure Lagrangian instability (our own). Rigorous local existence of smooth geodesics on Hilbert Sobolev diffeomorphism groups was established by Ebin and Marsden (our own).

**Wikipedia:** [Euler–Arnold equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Arnold_equation). It says: “the Euler–Arnold equations are a class of partial differential equations (PDEs) that describe the geodesic flow on infinite-dimensional Lie groups equipped with right-invariant metrics.”

**Sources:**

- V. I. Arnold, Sur la géométrie différentielle des groupes de Lie de dimension infinie et ses applications à l'hydrodynamique des fluides parfaits, Ann. Inst. Fourier 16 (1966) 319–361

### The Zakharov–Shabat Lax pair makes 1D cubic nonlinear Schrödinger integrable

**Remember:** Embedding 1D cubic NLS into a 2×2 Dirac Lax pair linearizes envelope-soliton collisions and breathers.

*True by definition.* Rank \#1415. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 35Q55. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The one-dimensional cubic nonlinear Schrödinger equation i ψ<sub>t</sub> + ψ<sub>xx</sub> ± 2\|ψ\|² ψ = 0 is the universal envelope equation for weakly nonlinear dispersive wave packets, carrying a canonical Hamiltonian structure and a 2×2 Zakharov–Shabat Lax pair.

**Problem.** Both focusing (+) and defocusing (−) 1D cubic NLS are completely integrable with infinitely many conserved quantities, yielding exact bright solitons and breathers in the focusing case and dark solitons in the defocusing case (Zakharov–Shabat 1972).

**How the definition helps.** Embedding ψ and ψ̄ into the off-diagonal entries of a 2×2 first-order Dirac spectral problem converts the cubic nonlinearity into linear time evolution of scattering coefficients (our own). Proving long-time soliton resolution for arbitrary smooth decaying data uses Deift–Zhou nonlinear steepest descent on the associated 2×2 Riemann–Hilbert problem (our own).

**Wikipedia:** [Nonlinear Schrödinger equation](https://en.wikipedia.org/wiki/Nonlinear_Schr%C3%B6dinger_equation). It says: “the NLSE appears as one of universal equations that describe the evolution of slowly varying packets of quasi-monochromatic waves in weakly nonlinear media that have dispersion.”

**Sources:**

- L. D. Faddeev and L. A. Takhtajan, Hamiltonian Methods in the Theory of Solitons, Springer (1987)

### Quotienting translation and phase symmetries defines orbital stability of solitons

**Remember:** Modding out shifts and phases makes a soliton orbitally stable whenever d/dc Q(φ<sub>c</sub>) &gt; 0 (GSS theorem).

*Makes the theorem clean to state or prove.* Rank \#4186. MSC 37K45 (Stability problems for infinite-dimensional Hamiltonian and Lagrangian systems), 35B35. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A solitary wave u<sub>c</sub>(x, t) = e<sup>iωt</sup> φ<sub>c</sub>(x − ct) of a translation- and phase-invariant Hamiltonian PDE is orbitally stable if solutions starting close to φ<sub>c</sub> stay close to the symmetry orbit {e<sup>iθ</sup> φ<sub>c</sub>(· − y)} for all time.

**Problem.** Because tiny speed changes cause perturbed solitons to drift linearly away from a fixed profile, ordinary Lyapunov stability always fails—yet modding out the symmetry group yields a sharp convexity criterion: orbital stability holds iff the scalar moment of inertia d″(c) = d/dc Q(φ<sub>c</sub>) &gt; 0 (Benjamin–Bona; Grillakis–Shatah–Strauss).

**How the definition helps.** Combining energy E and conserved charge/momentum Q into the action functional E + c Q makes φ<sub>c</sub> a critical point whose Hessian has a single negative direction; positivity of d/dc Q(φ<sub>c</sub>) makes that negative direction transverse to the constant-Q constraint surface, turning E + c Q into a coercive Lyapunov functional modulo translations and phases (our own). Upgrading orbital stability to asymptotic stability uses virial estimates and dispersive decay (Martel–Merle) (our own).

**Wikipedia:** [Orbital stability](https://en.wikipedia.org/wiki/Orbital_stability). It says: “the solitary wave solution of the form u(x,t)=e−iωtϕ(x) is said to be orbitally stable if any solution with the initial data sufficiently close to ϕ(x) forever remains in a given small neighborhood of the trajectory of e−iωtϕ(x).”

**Sources:**

- M. Grillakis, J. Shatah, and W. Strauss, Stability theory of solitary waves in the presence of symmetry, I, J. Funct. Anal. 74 (1987) 160–197

### Flaschka variables turn the exponential Toda lattice into a tridiagonal Lax flow

**Remember:** Flaschka variables turn the exponential Toda lattice into an isospectral tridiagonal Jacobi Lax flow.

*True by definition.* Rank \#2481. MSC 37K60 (Lattice dynamics; integrable lattice equations), 37J35, 34A33. arXiv nlin.SI, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Toda lattice is the nonlinear Hamiltonian chain with nearest-neighbor exponential potential V(r) = e<sup>−r</sup> + r − 1. Flaschka's variables a<sub>n</sub> = (1/2)e<sup>(q<sub>n</sub> − q<sub>n+1</sub>)/2</sup> and b<sub>n</sub> = −(1/2)p<sub>n</sub> assemble into a symmetric tridiagonal Jacobi matrix L.

**Problem.** Under Flaschka's map, the Toda equations become the Lax equation L̇ = \[B, L\] (with B the skew-symmetric part of L), proving complete integrability, explicit multi-soliton scattering, and QR-algorithm eigenvalue convergence (Flaschka–Manakov–Moser).

**How the definition helps.** Replacing positions and momenta by the exponential spring forces a<sub>n</sub> converts transcendental exponential interactions into quadratic matrix commutators whose eigenvalues tr(L<sup>k</sup>) are independent Poisson-commuting integrals immediately (our own). For the infinite lattice, inverse spectral theory of Jacobi operators solves the Cauchy problem globally (our own).

**Wikipedia:** [Toda lattice](https://en.wikipedia.org/wiki/Toda_lattice). It says: “The Toda lattice, introduced by Morikazu Toda (1967), is a simple model for a one-dimensional crystal in solid state physics. It is famous because it is one of the earliest examples of a non-linear completely integrable system.”

**Sources:**

- H. Flaschka, The Toda lattice. I. Existence of integrals, Phys. Rev. B 9 (1974) 1924–1925

### Noether's second theorem turns local gauge symmetries into differential identities

**Remember:** Local gauge symmetries parameterized by free functions force exact Euler–Lagrange differential identities.

*True by definition.* Rank \#3706. MSC 37K06 (General theory of infinite-dimensional Hamiltonian and Lagrangian systems, Hamiltonian and Lagrangian structures, symmetries, conservation laws), 70S10, 58E30. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A local (gauge) symmetry of a field action S\[u\] = ∫ L(x, u, ∂u) dx is an infinite-dimensional Lie algebra of infinitesimal transformations parameterized linearly by k arbitrary smooth functions ε<sub>a</sub>(x) and their derivatives.

**Problem.** Whenever an action is invariant under a k-function local gauge group, its Euler–Lagrange functional derivatives satisfy k exact off-shell differential identities—such as the contracted Bianchi identities in general relativity and current conservation in Yang–Mills theory (Noether's second theorem).

**How the definition helps.** Integrating the symmetry variation by parts so arbitrary compactly supported functions ε<sub>a</sub>(x) stand undifferentiated forces the multiplying differential operator applied to δS/δu to vanish identically by the fundamental lemma of calculus of variations (our own). This shows immediately why gauge theories are underdetermined and carry first-class Hamiltonian constraints (our own).

**Wikipedia:** [Noether's second theorem](https://en.wikipedia.org/wiki/Noether%27s_second_theorem). It says: “if the action has an infinite-dimensional Lie algebra of infinitesimal symmetries parameterized linearly by k arbitrary functions and their derivatives up to order m, then the functional derivatives of L satisfy a system of k differential equations.”

**Sources:**

- P. J. Olver, Applications of Lie Groups to Differential Equations, 2nd ed., Springer (1993)

### Isospectral Schrödinger Lax flows organize the entire KdV hierarchy

**Remember:** Isospectral Lax flows L<sub>t</sub> = \[P<sub>2n+1</sub>, L\] generate infinitely many commuting KdV PDEs sharing one spectrum.

*True by definition.* Rank \#6143. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 35Q53. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Korteweg–de Vries hierarchy is the infinite sequence of compatible Hamiltonian PDEs ∂<sub>t<sub>n</sub></sub> L = \[P<sub>2n+1</sub>, L\] on the Schrödinger operator L = −∂x² + u(x), where P{2n+1} is the differential part of L<sup>(2n+1)/2</sup>.

**Problem.** All flows in the KdV hierarchy commute pairwise, share infinitely many local polynomial conservation laws (the residues of L<sup>n+1/2</sup>), and preserve the entire spectrum of L.

**How the definition helps.** Because the commutator \[P<sub>2n+1</sub>, L\] is a multiplication operator of order 0, Lax's equation guarantees L(t) = U(t)L(0)U(t)⁻¹ is unitarily equivalent for all t, making spectral invariants conserved by definition (our own). Proving that the infinite conserved densities form global Birkhoff action–angle coordinates on periodic spaces uses Kappeler–Pöschel spectral coordinates (our own).

**Wikipedia:** [Korteweg–De Vries hierarchy](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_hierarchy). It says: “The hierarchy consists of commuting flows in auxiliary variables t0,t1,t2,…, each of which preserves the spectral data of L.”

**Sources:**

- P. D. Lax, Integrals of nonlinear equations of evolution and solitary waves, Comm. Pure Appl. Math. 21 (1968) 467–490

### Near-integrable continuum limits explain Fermi–Pasta–Ulam–Tsingou recurrence

**Remember:** Proximity to integrable KdV and Toda chains via normal forms explains FPUT recurrence without thermalizing.

*True by definition.* Rank \#4839. MSC 37K55 (Perturbations, KAM theory for infinite-dimensional Hamiltonian and Lagrangian systems), 37K60, 70K55. arXiv nlin.CD, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Fermi–Pasta–Ulam–Tsingou (FPUT) lattice is a chain of coupled oscillators H = ∑ (p<sub>n</sub>²/2 + (q<sub>n+1</sub> − q<sub>n</sub>)²/2 + (α/3)(q<sub>n+1</sub> − q<sub>n</sub>)³ + (β/4)(q<sub>n+1</sub> − q<sub>n</sub>)⁴) probing equipartition of energy in nonlinear Hamiltonian lattices.

**Problem.** At small energy, FPUT chains fail to thermalize quickly and instead exhibit near-exact periodic recurrence to the initial mode, explained simultaneously by continuum KdV soliton recurrence (Zabusky–Kruskal), proximity to the integrable Toda lattice, and Birkhoff–KAM tori (Rink–Bambusi–Ponno).

**How the definition helps.** Expanding the lattice in long waves or resonant Birkhoff normal forms reveals that FPUT sits O(ε²) close to the completely integrable KdV and Toda Hamiltonians, so surviving KAM tori and Nekhoroshev stability trap energy in low modes for huge times (our own). Determining the exact energy-density threshold for thermodynamic-limit thermalization remains active research (our own).

**Wikipedia:** [Fermi–Pasta–Ulam–Tsingou problem](https://en.wikipedia.org/wiki/Fermi%E2%80%93Pasta%E2%80%93Ulam%E2%80%93Tsingou_problem). It says: “many complicated enough physical systems exhibited almost exactly periodic behavior – called Fermi–Pasta–Ulam–Tsingou recurrence (or Fermi–Pasta–Ulam recurrence) – instead of the expected ergodic behavior.”

**Sources:**

- G. Gallavotti (ed.), The Fermi–Pasta–Ulam Problem: A Status Report, Springer (2008)

### Zero-curvature Lax compatibility makes the 2D KP equation universally integrable

**Remember:** Zero-curvature compatibility \[∂<sub>y</sub> − B₂, ∂<sub>t</sub> − B₃\] = 0 makes 2D KP integrable and unifies soliton hierarchies.

*True by definition.* Rank \#5800. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 35Q53. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kadomtsev–Petviashvili (KP) equation ∂<sub>x</sub>(u<sub>t</sub> + 6uu<sub>x</sub> + u<sub>xxx</sub>) + 3σ² u<sub>yy</sub> = 0 (σ² = ±1) is the Zakharov–Shabat zero-curvature compatibility condition \[∂<sub>y</sub> − L<sub>y</sub>, ∂<sub>t</sub> − L<sub>t</sub>\] = 0 for a two-dimensional Lax pair.

**Problem.** The KP hierarchy encompasses KdV, Boussinesq, and Gelfand–Dickey hierarchies as reductions, admits web-like interacting line solitons (classified by totally nonnegative Grassmannians), and characterizes Jacobians of Riemann surfaces via the Schottky problem.

**How the definition helps.** Expressing the nonlinear (2+1)-dimensional PDE as the flatness of a pair of differential operators turns nonlinear wave interactions into linear compatibility of a Baker–Akhiezer wave function (our own). Solving the Cauchy problem for KP-I versus KP-II requires distinct nonlocal Riemann–Hilbert and ∂̄-inverse scattering methods (our own).

**Wikipedia:** [Kadomtsev–Petviashvili equation](https://en.wikipedia.org/wiki/Kadomtsev%E2%80%93Petviashvili_equation). It says: “the KP equation is a generalization to two spatial dimensions, x and y, of the one-dimensional Korteweg–de Vries (KdV) equation.”

**Sources:**

- L. A. Dickey, Soliton Equations and Hamiltonian Systems, 2nd ed., World Scientific (2003)

### Chebyshev nets identify sine-Gordon solitons with K = −1 surfaces

**Remember:** Asymptotic-line coordinates on K = −1 surfaces make the angle solve φ<sub>uv</sub> = sin φ, linking solitons to geometry.

*True by definition.* Rank \#5674. MSC 37K25 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with topology, geometry and differential geometry), 53A05. arXiv math.DG, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In asymptotic-line (Chebyshev-net) coordinates (u, v) on an immersed surface of constant Gaussian curvature K = −1 in ℝ³, the first fundamental form is du² + 2 cos φ du dv + dv², where φ(u, v) is the angle between asymptotic curves.

**Problem.** The Gauss–Codazzi integrability condition for K = −1 surfaces is identically the sine-Gordon equation φ<sub>uv</sub> = sin φ, and Bianchi's geometric Bäcklund transformation on pseudospherical surfaces generates all multi-soliton and breather solutions of sine-Gordon.

**How the definition helps.** Choosing asymptotic coordinates collapses the entire Gauss–Mainardi–Codazzi system into one scalar relativistic wave equation, so geometric congruence of tangent planes becomes an algebraic superposition law (Bianchi permutability) for nonlinear solitons (our own). Hilbert's theorem that no complete smooth K = −1 surface embeds in ℝ³ reflects the finite-distance singularities where φ hits 0 or π (our own).

**Wikipedia:** [Sine-Gordon equation](https://en.wikipedia.org/wiki/Sine-Gordon_equation). It says: “It was originally introduced by Edmond Bour (1862) in the course of study of surfaces of constant negative curvature as the Gauss–Codazzi equation for surfaces of constant Gaussian curvature −1 in 3-dimensional space.”

**Sources:**

- C. Rogers and W. K. Schief, Bäcklund and Darboux Transformations: Geometry and Modern Applications in Soliton Theory, Cambridge Univ. Press (2002)

### Darboux factorizations add solitons algebraically by swapping differential factors

**Remember:** Swapping L − λ₀ = A\*A to AA\* preserves continuous spectrum while adding a bound state and soliton.

*True by definition.* Rank \#6595. MSC 37K35 (Lie-Bäcklund and other transformations for infinite-dimensional Hamiltonian and Lagrangian systems), 34L40. arXiv nlin.SI, math.SP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a solution ψ₀ of (−∂<sub>x</sub>² + u)ψ₀ = λ₀ ψ₀, the Darboux transformation factors −∂<sub>x</sub>² + u − λ₀ = A\*A with A = ∂<sub>x</sub> − (ψ₀′/ψ₀) and swaps the factors to produce the new potential ũ = u − 2 ∂<sub>x</sub>² log ψ₀.

**Problem.** Swapping A\*A to AA\* preserves the entire continuous spectrum while inserting or deleting a bound state at λ₀, and iterating Darboux steps builds explicit Crum Wronskian formulas for N-soliton solutions of KdV and NLS purely by differentiation.

**How the definition helps.** Because A\*A and AA\* share all nonzero eigenvalues by pure operator algebra (if A\*A φ = μ φ then AA\*(Aφ) = μ(Aφ)), the transformed potential is automatically isospectral and covariant under every flow of the Lax hierarchy (our own). Choosing ψ₀ positive everywhere avoids introducing poles in ũ = u − 2(log ψ₀)″ (our own).

**Wikipedia:** [Darboux transformation](https://en.wikipedia.org/wiki/Darboux_transformation). It says: “this method corresponds to the factorization of the initial second order differential operator into a product of first order differential expressions and subsequent exchange of these factors”

**Sources:**

- V. B. Matveev and M. A. Salle, Darboux Transformations and Solitons, Springer (1991)

### Rayleigh's inflection criterion forbids linear instability in monotonic shear flows

**Remember:** Integrating Rayleigh's ODE against φ̄/(U − c) forces an inflection point U″ = 0 for any shear instability.

*Rules out counterexamples.* Rank \#10110. MSC 37K45 (Stability problems for infinite-dimensional Hamiltonian and Lagrangian systems), 76E05. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Rayleigh's stability equation (U(z) − c)(φ″ − k² φ) − U″(z) φ = 0 governs normal-mode perturbations e<sup>ik(x − ct)</sup> φ(z) to a steady parallel inviscid shear flow (U(z), 0) of the 2D incompressible Euler equations.

**Problem.** A necessary condition for linear exponential instability (Im c &gt; 0) of a 2D inviscid shear flow is that the velocity profile U(z) must have an inflection point U″(z₀) = 0 (Rayleigh's inflection-point theorem, refined by Fjørtoft and Arnold's nonlinear energy–Casimir criterion).

**How the definition helps.** Dividing Rayleigh's equation by U − c, multiplying by φ̄, integrating by parts, and taking the imaginary part yields Im(c) ∫ (U″/\|U − c\|²) \|φ\|² dz = 0, so a strict sign of U″ immediately forces Im(c) = 0 in three lines (our own). Upgrading spectral stability to nonlinear inviscid damping of shear flows requires Bedrossian–Masmoudi Gevrey-space estimates (our own).

**Wikipedia:** [Rayleigh's equation (fluid dynamics)](https://en.wikipedia.org/wiki/Rayleigh%27s_equation_%28fluid_dynamics%29). It says: “Rayleigh's equation or Rayleigh stability equation is a linear ordinary differential equation to study the hydrodynamic stability of a parallel, incompressible and inviscid shear flow.”

**Sources:**

- V. I. Arnold and B. A. Khesin, Topological Methods in Hydrodynamics, 2nd ed., Springer (2021)

### Minimizing action on the Nehari manifold isolates ground-state standing waves

**Remember:** Restricting an unbounded action to ⟨I′(u), u⟩ = 0 makes it coercive, yielding a ground-state standing wave.

*True by definition.* Rank \#10035. MSC 37K58 (Variational principles and methods for infinite-dimensional Hamiltonian and Lagrangian systems), 35J20, 35Q55. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a semilinear elliptic standing-wave functional I(u) = (1/2)∫(\|∇u\|² + ω u²) dx − (1/p)∫\|u\|<sup>p</sup> dx (p &gt; 2), the Nehari manifold is 𝒩 = {u ≠ 0 : ⟨I′(u), u⟩ = 0}, containing every nontrivial critical point.

**Problem.** Although I(u) is unbounded below on H¹(ℝ<sup>d</sup>), it is strictly positive and coercive on 𝒩, so minimizing I over 𝒩 yields a positive radially symmetric ground-state standing wave for focusing NLS and Klein–Gordon PDEs.

**How the definition helps.** On 𝒩, the nonlinear term equals the quadratic term identically, simplifying I(u) to ((1/2) − (1/p)) ‖u‖² &gt; 0 while the Lagrange multiplier vanishes automatically because ⟨I′(u), u⟩ = 0 is a natural constraint (our own). Overcoming translation invariance to prove compactness of minimizing sequences on ℝ<sup>d</sup> uses Lions's concentration-compactness or symmetric decreasing rearrangement (our own).

**Wikipedia:** [Nehari manifold](https://en.wikipedia.org/wiki/Nehari_manifold). It says: “It is a differentiable manifold associated to the Dirichlet problem for the semilinear elliptic partial differential equation −△u=\|u\|p−2u”

**Sources:**

- M. Willem, Minimax Theorems, Birkhäuser (1996)

### The Frenkel–Kontorova chain turns pinning transitions into area-preserving twists

**Remember:** Equilibria of the Frenkel–Kontorova chain obey the standard twist map, linking Aubry cantori to pinning.

*True by definition.* Rank \#10996. MSC 37K60 (Lattice dynamics; integrable lattice equations), 37E40, 37J51. arXiv math.DS, cond-mat.stat-mech. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Frenkel–Kontorova model minimizes the chain energy ∑n \[(1/2)(q{n+1} − q<sub>n</sub> − a)² + (K/4π²) (1 − cos(2π q<sub>n</sub>))\], describing harmonically coupled particles on a sinusoidal substrate potential.

**Problem.** Equilibrium configurations satisfy the Chirikov standard twist map, so Aubry–Mather theory guarantees a minimal-energy configuration for every rotation number ω—transitioning at the critical coupling K<sub>c</sub> from a smooth sliding KAM curve to a pinned Cantor set (Aubry transition by breaking of analyticity).

**How the definition helps.** Because the equilibrium condition q<sub>n+1</sub> − 2q<sub>n</sub> + q<sub>n−1</sub> = (K/2π) sin(2π q<sub>n</sub>) is literally an area-preserving twist map with discrete Lagrangian L(q<sub>n</sub>, q<sub>n+1</sub>), variational minimization over ordered sequences proves existence of invariant quasi-periodic states even after all KAM curves shatter (our own). Estimating the exact critical coupling K<sub>c</sub>(ω) uses Greene's residue criterion and renormalization (our own).

**Wikipedia:** [Frenkel–Kontorova model](https://en.wikipedia.org/wiki/Frenkel%E2%80%93Kontorova_model). It says: “The generalized FK model describes a chain of classical particles with nearest neighbor interactions and subjected to a periodic on-site substrate potential.”

**Sources:**

- S. Aubry and P. Y. Le Daeron, The discrete Frenkel–Kontorova model and its extensions, Physica D 8 (1983) 381–422

### Spatial-dynamics bifurcation constructs nonlinear Stokes and solitary water waves

**Remember:** Treating space x as dynamical time turns traveling water waves into a reversible Hamiltonian ODE.

*Makes the theorem clean to state or prove.* Rank \#6487. MSC 37K50 (Bifurcation problems for infinite-dimensional Hamiltonian and Lagrangian systems), 76B15, 37G10. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Stokes wave is a nonlinear periodic traveling surface gravity wave of permanent form on an inviscid fluid layer, bifurcating from flat uniform flow as the wave speed crosses the linear dispersion threshold.

**Problem.** Viewing the steady water-wave PDE as an ill-posed reversible Hamiltonian evolution in the spatial variable x allows Kirchgässner's center-manifold reduction to construct all small periodic Stokes waves, solitary waves, and wave-packet homoclinics via finite-dimensional Hamiltonian bifurcations.

**How the definition helps.** Swapping time t for space x collapses the infinite-dimensional elliptic free-boundary problem onto a 2- or 4-dimensional reversible Hamiltonian center manifold where Lyapunov center and Hamiltonian–Hopf bifurcations immediately yield periodic and localized waves (our own). Continuing Stokes waves globally to the extreme 120°-corner wave of greatest height uses Rabinowitz global bifurcation (Toland–Amick–Fraenkel) (our own).

**Wikipedia:** [Stokes wave](https://en.wikipedia.org/wiki/Stokes_wave). It says: “a Stokes wave is a nonlinear and periodic surface wave on an inviscid fluid layer of constant mean depth.”

**Sources:**

- M. Haragus and G. Iooss, Local Bifurcations, Center Manifolds, and Normal Forms in Infinite-Dimensional Dynamical Systems, Springer (2011)

### Whitham's averaged Lagrangian derives nonlinear wave-modulation PDEs variationally

**Remember:** Averaging a field Lagrangian over fast phase θ yields Whitham's wave-action conservation automatically.

*True by definition.* Rank \#7090. MSC 37K55 (Perturbations, KAM theory for infinite-dimensional Hamiltonian and Lagrangian systems), 37K58, 35Q53. arXiv math.AP, nlin.SI. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a slowly modulated nonlinear periodic wavetrain u(θ; X, T) with local frequency ω = −θ<sub>T</sub> and wavenumber k = θ<sub>X</sub>, Whitham's averaged Lagrangian is ℒ(ω, k, a) = (1/2π) ∫₀<sup>2π</sup> L(u, u<sub>t</sub>, u<sub>x</sub>) dθ.

**Problem.** Varying ∫ ℒ dX dT immediately gives the nonlinear dispersion relation ∂ℒ/∂a = 0 and conservation of wave action ∂<sub>T</sub>(∂ℒ/∂ω) − ∂<sub>X</sub>(∂ℒ/∂k) = 0, producing the quasilinear Whitham modulation equations governing dispersive shock waves.

**How the definition helps.** Averaging the scalar Lagrangian directly before varying—rather than averaging the PDE—automatically preserves Hamiltonian/conservation structure and hands over wave-action conservation via Noether's theorem for phase shift θ ↦ θ + c (our own). Hyperbolicity versus ellipticity of the resulting Whitham system matches modulational stability versus Benjamin–Feir instability identically (our own).

**Wikipedia:** [Averaged Lagrangian](https://en.wikipedia.org/wiki/Averaged_Lagrangian). It says: “Whitham's averaged Lagrangian method – or in short Whitham's method – is used to study the Lagrangian dynamics of slowly-varying wave trains in an inhomogeneous (moving) medium.”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves, Wiley (1974)

### Breathers form spatially localized time-periodic bound states of nonlinear waves

**Remember:** A conjugate spectral pole pair locks a kink and antikink into a localized, time-periodic breather.

*True by definition.* Rank \#6639. MSC 37K40 (Soliton theory, asymptotic behavior of solutions of infinite-dimensional Hamiltonian systems), 35Q51. arXiv nlin.PS, nlin.SI. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A breather is a spatially localized, time-periodic (or quasi-periodic) solution of a nonlinear dispersive PDE or lattice equation, such as the exact sine-Gordon kink–antikink bound state φ = 4 arctan((√(1 − ω²)/ω) sin(ωt) sech(√(1 − ω²)x)).

**Problem.** Integrable equations like sine-Gordon and mKdV support continuous families of smooth exponentially localized breathers, whereas generic non-integrable perturbations like φ⁴ destroy true breathers by exponentially small radiation to infinity (Segur–Kruskal theorem).

**How the definition helps.** In inverse scattering, placing two discrete eigenvalues at complex conjugates ±a + ib locks a kink and antikink into an oscillating bound pair with zero net radiation, whereas non-integrable harmonics couple into the continuous phonon spectrum (our own). On discrete nonlinear lattices, finite phonon bandwidth blocks higher harmonics, making discrete breathers generic (MacKay–Aubry) (our own).

**Wikipedia:** [Breather](https://en.wikipedia.org/wiki/Breather). It says: “a breather is a nonlinear wave in which energy concentrates in a localized and oscillatory fashion.”

**Sources:**

- H. Segur and M. D. Kruskal, Nonexistence of small-amplitude breather solutions in φ⁴ theory, Phys. Rev. Lett. 58 (1987) 747–750

### De Donder–Weyl multisymplectic geometry keeps space and time covariant in fields

**Remember:** Spacetime polymomenta p<sub>a</sub><sup>μ</sup> = ∂L/∂(∂\_μ φ<sup>a</sup>) turn field PDEs into covariant multisymplectic equations.

*True by definition.* Rank \#9457. MSC 37K58 (Variational principles and methods for infinite-dimensional Hamiltonian and Lagrangian systems), 70S05, 53D05. arXiv math-ph, math.SG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the De Donder–Weyl covariant Hamiltonian formalism on a spacetime bundle, one introduces a polymomentum p<sub>a</sub><sup>μ</sup> = ∂L/∂(∂\_μ φ<sup>a</sup>) for every spacetime index μ and a De Donder–Weyl Hamiltonian H<sub>DW</sub> = p<sub>a</sub><sup>μ</sup> ∂\_μ φ<sup>a</sup> − L, inducing a multisymplectic (n + 1)-form.

**Problem.** Every Lagrangian PDE becomes a first-order covariant system ∂\_μ φ<sup>a</sup> = ∂H<sub>DW</sub>/∂p<sub>a</sub><sup>μ</sup>, ∂\_μ p<sub>a</sub><sup>μ</sup> = −∂H<sub>DW</sub>/∂φ<sup>a</sup> that preserves a local multisymplectic conservation law across spacetime without singling out a time slicing.

**How the definition helps.** Replacing the infinite-dimensional phase space of spatial slices by a finite-dimensional jet bundle treats space and time symmetrically, directly inspiring multisymplectic numerical integrators that conserve local energy and momentum fluxes simultaneously (Bridges–Reich) (our own). Recovering canonical equal-time Poisson brackets from multisymplectic forms integrates over a Cauchy hypersurface (our own).

**Wikipedia:** [De Donder–Weyl theory](https://en.wikipedia.org/wiki/De_Donder%E2%80%93Weyl_theory). It says: “the De Donder–Weyl theory is a generalization of the Hamiltonian formalism in the calculus of variations and classical field theory over spacetime which treats the space and time coordinates on equal footing.”

**Sources:**

- T. J. Bridges, Multi-symplectic structures and wave propagation, Math. Proc. Cambridge Philos. Soc. 121 (1997) 147–190

### Stationary Fokker–Planck equations characterize invariant probability densities

**Remember:** Testing the dual Kolmogorov forward operator turns invariant measures into L<sup>\*ρ</sup> = 0 equilibrium densities.

*True by definition.* Rank \#2940. MSC 37L40 (Invariant measures for infinite-dimensional dissipative dynamical systems), 35Q84, 60J60. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a drift–diffusion process with generator L, the Fokker–Planck (Kolmogorov forward) equation ∂<sub>t</sub> ρ = L<sup>\*</sup> ρ evolves its probability density via the formal adjoint L<sup>\*</sup>, and a measure μ is infinitesimally invariant if ∫ (Lf) dμ = 0 for all smooth test observables f.

**Problem.** Stationary Fokker–Planck theorem: a probability density ρ is invariant for the diffusion semigroup if and only if L<sup>\*</sup> ρ = 0 weakly; for gradient drifts b = −∇V with isotropic noise, the Gibbs density ρ ∝ e<sup>-V/D</sup> solves L<sup>\*</sup> ρ = 0 explicitly.

**How the definition helps.** By duality, d/dt ∫ f dμ<sub>t</sub> = ∫ Lf dμ<sub>t</sub> = ∫ f (L<sup>\*</sup> ρ<sub>t</sub>) dx, so invariance of μ<sub>t</sub> is literally the linear PDE L<sup>\*</sup> ρ = 0 (our own). In infinite dimensions, cylindrical test functions define statistical solutions and invariant measures via the same weak Fokker–Planck identity (our own).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation), [Kolmogorov backward equations (diffusion)](https://en.wikipedia.org/wiki/Kolmogorov_backward_equations_%28diffusion%29). It says: “the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces”

**Sources:**

- H. Risken, The Fokker–Planck Equation, 2nd ed., Springer (1989)
- V. I. Bogachev, N. V. Krylov, M. Röckner, and S. V. Shaposhnikov, Fokker–Planck–Kolmogorov Equations, AMS (2015)

### Conserved mass and energy split nonlinear Schrödinger flows into global vs blow-up

**Remember:** Phase and time symmetries conserve mass and energy, splitting NLS into global defocusing vs virial blow-up.

*Makes the theorem clean to state or prove.* Rank \#4676. MSC 37L50 (Noncompact semigroups, dispersive equations, perturbations of infinite-dimensional dissipative dynamical systems), 35Q55. arXiv math.AP, nlin.PS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The nonlinear Schrödinger equation i u<sub>t</sub> + Δu = ±\|u\|<sup>p−1</sup> u carries phase-rotation and time-translation symmetries whose Noether invariants are the L<sup>2</sup> mass M(u) = ∫ \|u\|<sup>2</sup> dx and Hamiltonian energy E(u) = ∫ (1/2 \|∇u\|<sup>2</sup> ± (p+1)<sup>-1</sup> \|u\|<sup>p+1</sup>) dx.

**Problem.** Defocusing global well-posedness and Glassey virial blow-up: in the defocusing case (+) positive energy bounds ‖∇u‖<sub>L<sup>2</sup></sub> globally for all time, whereas in the mass-supercritical focusing case (−) negative energy forces finite-time blow-up via the variance identity d<sup>2</sup>/dt<sup>2</sup> ∫ \|x\|<sup>2</sup> \|u\|<sup>2</sup> dx ≤ 16 E(u) &lt; 0.

**How the definition helps.** In the defocusing case both terms in E(u) are nonnegative, so energy conservation immediately prevents H<sup>1</sup> blow-up (our own). In the focusing case, negative energy makes the spatial variance strictly concave, forcing a positive quantity to hit zero in finite time unless the solution blows up first (our own).

**Wikipedia:** [Nonlinear Schrödinger equation](https://en.wikipedia.org/wiki/Nonlinear_Schr%C3%B6dinger_equation). It says: “In theoretical physics, the (one-dimensional) nonlinear Schrödinger equation (NLSE) is a nonlinear variation of the Schrödinger equation.”

**Sources:**

- T. Cazenave, Semilinear Schrödinger Equations, AMS Courant Lecture Notes 10 (2003)
- C. Sulem and P.-L. Sulem, The Nonlinear Schrödinger Equation, Springer (1999)

### Zero-crossing sums of Lyapunov exponents bound PDE attractor dimension

**Remember:** When m-volume contracts (λ<sub>1</sub> + ⋯ + λ<sub>m</sub> &lt; 0), the global attractor's Hausdorff dimension lies strictly under m.

*Makes the theorem clean to state or prove.* Rank \#11696. MSC 37L30 (Attractors and their dimensions, Lyapunov exponents for infinite-dimensional dissipative dynamical systems), 37D25. arXiv math.DS, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For ordered global Lyapunov exponents λ<sub>1</sub> ≥ λ<sub>2</sub> ≥ ⋯ of a dissipative flow, let j be the largest index with ∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub> ≥ 0; the Lyapunov (Kaplan–Yorke) dimension is D<sub>L</sub> = j + (∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub>)/\|λ<sub>j+1</sub>\|.

**Problem.** Constantin–Foias–Temam trace theorem: if the time-averaged trace of the linearized PDE operator on every m-dimensional subspace is strictly negative, then the global attractor has finite Hausdorff and fractal dimension bounded by D<sub>L</sub> &lt; m.

**How the definition helps.** Negative sum of the first m exponents means every infinitesimal m-dimensional ellipsoid shrinks exponentially under the linearized flow, forcing m-dimensional Hausdorff measure of the invariant attractor to vanish (our own). In dissipative PDEs such as 2D Navier–Stokes, Lieb–Thirring inequalities bound these traces explicitly in terms of viscosity (our own).

**Wikipedia:** [Kaplan–Yorke conjecture](https://en.wikipedia.org/wiki/Kaplan%E2%80%93Yorke_conjecture). It says: “In applied mathematics, the Kaplan–Yorke conjecture concerns the dimension of an attractor, using Lyapunov exponents.”

**Sources:**

- P. Constantin, C. Foias, and R. Temam, Attractors Representing Turbulent Flows, Mem. AMS 314 (1985)
- R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Springer (1997)

### Compact absorbing sets guarantee global attractors for dissipative PDEs

**Remember:** A compact absorbing set trapping all bounded sets makes its ω-limit set a unique maximal compact global attractor.

*Makes the theorem clean to state or prove.* Rank \#2642. MSC 37L30 (Attractors and their dimensions, Lyapunov exponents for infinite-dimensional dissipative dynamical systems), 37L05, 35K58. arXiv math.DS, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a continuous semigroup S(t) on a Banach space H, a set B is absorbing if every bounded set enters B in finite time. The global attractor 𝒜 is the unique compact invariant set that attracts every bounded subset of H.

**Problem.** If a dissipative PDE semigroup (such as 2D Navier–Stokes or Ginzburg–Landau) admits a compact absorbing set B, then 𝒜 = ω(B) = ⋂<sub>s≥0</sub> cl(⋃<sub>t≥s</sub> S(t)B) is its nonempty compact connected global attractor.

**How the definition helps.** Dissipation traps all bounded initial data inside B, and compactness of B ensures the nested closures cl(⋃<sub>t≥s</sub> S(t)B) have a nonempty compact intersection 𝒜 (our own). Invariance and attraction of every bounded set follow immediately because every bounded set eventually lies inside B (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor), [Absorbing set (random dynamical systems)](https://en.wikipedia.org/wiki/Absorbing_set_%28random_dynamical_systems%29). It says: “The diffusive part of the equation damps higher frequencies and in some cases leads to a global attractor. The Ginzburg–Landau, the Kuramoto–Sivashinsky, and the two-dimensional, forced Navier–Stokes equations are all known to have global attractors of finite dimension.”

**Sources:**

- R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics (1988)
- J. K. Hale, Asymptotic Behavior of Dissipative Systems (1988)

### L<sup>2</sup> gradient structure makes the Allen–Cahn attractor a union of unstable manifolds

**Remember:** Writing u<sub>t</sub> = −∇<sub>L<sup>2</sup></sub> E(u) forces dE/dt = −‖u<sub>t</sub>‖<sub>L<sup>2</sup></sub><sup>2</sup> ≤ 0, ruling out cycles and decomposing the attractor.

*True by definition.* Rank \#8773. MSC 37L45 (Hyperbolicity, Lyapunov functions for infinite-dimensional dissipative dynamical systems), 35K57, 37L30. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Allen–Cahn equation u<sub>t</sub> = ε<sup>2</sup> Δu − f′(u) is the L<sup>2</sup> gradient flow of the Ginzburg–Landau free-energy functional E(u) = ∫ (ε<sup>2</sup>/2 \|∇u\|<sup>2</sup> + f(u)) dx with double-well potential f(u) = (1 − u<sup>2</sup>)<sup>2</sup>/4.

**Problem.** Gradient-attractor structure theorem (Chafee–Infante / Hale): every bounded trajectory of Allen–Cahn converges to the set of equilibria, there are no nonconstant periodic orbits, and when equilibria are hyperbolic the global attractor is the exact union of their unstable manifolds.

**How the definition helps.** By definition of an L<sup>2</sup> gradient flow, d/dt E(u(t)) = −∫ \|u<sub>t</sub>\|<sup>2</sup> dx ≤ 0 vanishes only at steady states, making E a strict Lyapunov functional (our own). Combined with compactness of the parabolic semigroup, every full bounded orbit must connect a higher-energy equilibrium to a lower-energy one (our own).

**Wikipedia:** [Allen–Cahn equation](https://en.wikipedia.org/wiki/Allen%E2%80%93Cahn_equation). It says: “It is the L2 gradient flow of the Ginzburg–Landau free energy functional. It is closely related to the Cahn–Hilliard equation. A simplified one-dimensional version of the equation, using f(η)=14(1−η2)2 , is known as the Chafee-Infante equation.”

**Sources:**

- S. M. Allen and J. W. Cahn, A microscopic theory for antiphase boundary motion, Acta Metall. 27 (1979) 1085–1095
- N. Chafee and E. F. Infante, A bifurcation problem for a nonlinear partial differential equation of parabolic type, Appl. Anal. 4 (1974) 17–37

### Ginzburg–Landau amplitude envelopes govern universal PDE modulation

**Remember:** Rescaling space and time near a pattern threshold collapses dissipative PDEs to one Ginzburg–Landau law.

*Makes the theorem clean to state or prove.* Rank \#11167. MSC 37L10 (Normal forms, center manifold theory, bifurcation theory for infinite-dimensional dissipative dynamical systems), 35Q56. arXiv math.AP, nlin.PS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near an instability at critical wavenumber k<sub>c</sub> and small supercriticality ε<sup>2</sup>, the Ginzburg–Landau modulation ansatz writes u(x, t) ≈ ε A(ε x, ε<sup>2</sup> t) e<sup>i k<sub>c</sub> x</sup> + c.c., where the slow complex envelope A satisfies ∂<sub>T</sub> A = α ∂<sub>X</sub><sup>2</sup> A + β A − γ \|A\|<sup>2</sup> A.

**Problem.** Ginzburg–Landau approximation theorem: on O(ε<sup>-2</sup>) timescales, solutions of dissipative pattern-forming PDEs (such as Swift–Hohenberg or Rayleigh–Bénard) remain O(ε<sup>2</sup>)-close to modulated envelopes governed by the Ginzburg–Landau equation.

**How the definition helps.** Multiple-scale expansion absorbs the critical carrier wave e<sup>i k<sub>c</sub> x</sup>, so solvability at order ε<sup>3</sup> universally forces the cubic Ginzburg–Landau normal form regardless of microscopic PDE details (our own). Rigorous justification bounds the residual via energy estimates over the long modulation interval (our own).

**Wikipedia:** [Ginzburg–Landau theory](https://en.wikipedia.org/wiki/Ginzburg%E2%80%93Landau_theory), [Swift–Hohenberg equation](https://en.wikipedia.org/wiki/Swift%E2%80%93Hohenberg_equation). It says: “The Swift–Hohenberg equation leads to the Ginzburg–Landau equation.”

**Sources:**

- I. S. Aranson and L. Kramer, The world of the complex Ginzburg–Landau equation, Rev. Mod. Phys. 74 (2002) 99–143
- G. Schneider and H. Uecker, Nonlinear PDEs: A Dynamical Systems Approach, AMS (2017)

### Timescale separation slaves fast PDE modes to a low-dimensional slow manifold

**Remember:** Separating slow and fast decay rates creates an attracting graph where fast modes follow slow modes algebraically.

*Makes the theorem clean to state or prove.* Rank \#8769. MSC 37L25 (Inertial manifolds and other invariant attracting sets of infinite-dimensional dissipative dynamical systems), 37D10, 35B25. arXiv math.DS, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a dissipative evolution system with a spectral gap between slowly varying modes x and strongly damped fast modes y, a slow manifold is a smooth invariant graph y = h(x) tangent to the slow eigenspace that attracts nearby trajectories exponentially quickly.

**Problem.** Fenichel / slow-manifold reduction theorem: normal hyperbolicity of the critical manifold guarantees persistence of a smooth invariant slow manifold for small timescale ratio ε &gt; 0, justifying reduced quasi-geostrophic and chemical kinetics models.

**How the definition helps.** Fast transverse contraction dominates the slow tangential drift by a factor of 1/ε, ensuring the graph transform contracts onto an invariant manifold y = h(x, ε) (our own). Restricting the system to y = h(x, ε) eliminates stiff fast variables while preserving long-time asymptotics (our own).

**Wikipedia:** [Slow manifold](https://en.wikipedia.org/wiki/Slow_manifold). It says: “One of the main methods of simplifying dynamical systems, is to reduce the dimension of the system to that of the slow manifold—center manifold theory rigorously justifies the modelling.”

**Sources:**

- N. Fenichel, Geometric singular perturbation theory for ordinary differential equations, J. Differential Equations 31 (1979) 53–98
- C. Kuehn, Multiple Time Scale Dynamics, Springer (2015)

### Feller semigroups turn Krylov–Bogolyubov averages into invariant measures

**Remember:** Mapping C<sub>b</sub>(H) to itself lets tight Cesàro averages of a Markov semigroup converge to an invariant measure.

*Makes the theorem clean to state or prove.* Rank \#10182. MSC 37L40 (Invariant measures for infinite-dimensional dissipative dynamical systems), 60J35, 37A05. arXiv math.PR, math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Markov transition semigroup P<sub>t</sub> on a Polish space H has the Feller property if P<sub>t</sub> maps bounded continuous functions C<sub>b</sub>(H) into C<sub>b</sub>(H) for every t ≥ 0; a probability measure μ is invariant if P<sub>t</sub><sup>\*</sup> μ = μ for all t ≥ 0.

**Problem.** Krylov–Bogolyubov theorem for Feller semigroups: if a Feller semigroup on a Hilbert space has a tight family of time-averaged laws T<sup>-1</sup> ∫<sub>0</sub><sup>T</sup> P<sub>t</sub><sup>\*</sup> ν dt, then every weak limit point is an invariant probability measure.

**How the definition helps.** Tightness yields a weakly convergent subsequence by Prokhorov's theorem, and the Feller property ensures P<sub>s</sub> f ∈ C<sub>b</sub>(H) can be tested directly inside the weak limit to show P<sub>s</sub><sup>\*</sup> μ = μ in two lines (our own). The hard work in dissipative PDEs is proving tightness in a compactly embedded Sobolev space (our own).

**Wikipedia:** [Feller process](https://en.wikipedia.org/wiki/Feller_process). It says: “In probability theory relating to stochastic processes, a Feller process is a particular kind of Markov process.”

**Sources:**

- G. Da Prato and J. Zabczyk, Ergodicity for Infinite Dimensional Systems, Cambridge (1996)
- C. Foias, O. Manley, R. Rosa, and R. Temam, Navier–Stokes Equations and Turbulence, Cambridge (2001)

### H<sup>-1</sup> gradient flow dissipates Cahn–Hilliard free energy while conserving mass

**Remember:** Taking the H<sup>-1</sup> gradient c<sub>t</sub> = Δ(δE/δc) conserves ∫ c dx identically while monotonically dissipating free energy.

*True by definition.* Rank \#6213. MSC 37L45 (Hyperbolicity, Lyapunov functions for infinite-dimensional dissipative dynamical systems), 35K55, 37L30. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Cahn–Hilliard equation c<sub>t</sub> = D Δ(c<sup>3</sup> − c − γ Δc) is the H<sup>-1</sup> gradient flow of the Ginzburg–Landau free energy E(c) = ∫ (γ/2 \|∇c\|<sup>2</sup> + (c<sup>2</sup> − 1)<sup>2</sup>/4) dx with chemical potential μ = δE/δc = c<sup>3</sup> − c − γ Δc and no-flux boundary conditions.

**Problem.** Global attractor theorem for Cahn–Hilliard: total mass m = \|Ω\|<sup>-1</sup> ∫ c dx is conserved for all time, free energy obeys dE/dt = −D ‖∇μ‖<sub>L<sup>2</sup></sub><sup>2</sup> ≤ 0, and on each constant-mass hyperplane the semigroup possesses a compact finite-dimensional global attractor of equilibrium connections.

**How the definition helps.** Writing the PDE in divergence form c<sub>t</sub> = D ∇·(∇μ) makes mass conservation immediate by the divergence theorem and yields dE/dt = ∫ μ c<sub>t</sub> = −D ∫ \|∇μ\|<sup>2</sup> ≤ 0 after one integration by parts (our own). Thus the H<sup>-1</sup> metric builds mass conservation and strict Lyapunov dissipation into the same operator (our own).

**Wikipedia:** [Cahn–Hilliard equation](https://en.wikipedia.org/wiki/Cahn%E2%80%93Hilliard_equation). It says: “The Cahn–Hilliard equation (after John W. Cahn and John E. Hilliard) is an equation of mathematical physics which describes the process of phase separation, spinodal decomposition, by which the two components of a binary fluid spontaneously separate and form domains pure in each component.”

**Sources:**

- J. W. Cahn and J. E. Hilliard, Free energy of a nonuniform system I, J. Chem. Phys. 28 (1958) 258–267
- B. Nicolaenko, B. Scheurer, and R. Temam, Some global dynamical properties of a class of pattern formation equations, Comm. PDE 14 (1989) 245–297

### Invariant rectangles trap reaction–diffusion trajectories by comparison

**Remember:** Checking inward reaction vectors on box faces gives global L<sup>∞</sup> bounds and stability for reaction–diffusion PDEs.

*Makes the theorem clean to state or prove.* Rank \#5980. MSC 37L15 (Stability problems for infinite-dimensional dissipative dynamical systems), 35K57. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a reaction–diffusion system u<sub>t</sub> = D Δu + f(u) with diagonal diffusion matrix D ≥ 0, a closed rectangle Σ = ∏ \[a<sub>i</sub>, b<sub>i</sub>\] is positively invariant if the reaction vector field f(u) points strictly inward (or tangentially) on every face of ∂Σ.

**Problem.** Chueh–Conley–Smoller invariant-region theorem: if initial data lie inside a positively invariant rectangle Σ, the reaction–diffusion solution stays inside Σ for all t ≥ 0, guaranteeing global existence and uniform L<sup>∞</sup> stability.

**How the definition helps.** At a first exit point on a face of Σ, the spatial maximum principle forces Δu<sub>i</sub> to have the inward sign while f<sub>i</sub> points inward, contradicting outward crossing in one line (our own). The hard work is finding coupled Lyapunov or invariant-region shapes when diffusion matrices are non-scalar (our own).

**Wikipedia:** [Reaction–diffusion system](https://en.wikipedia.org/wiki/Reaction%E2%80%93diffusion_system). It says: “Reaction–diffusion systems are mathematical models that correspond to several physical phenomena. The most common is the change in space and time of the concentration of one or more chemical substances: local chemical reactions in which the substances are transformed into each other, and diffusion”

**Sources:**

- K. N. Chueh, C. C. Conley, and J. A. Smoller, Positively invariant regions for systems of nonlinear diffusion equations, Indiana Univ. Math. J. 26 (1977) 373–392
- J. Smoller, Shock Waves and Reaction–Diffusion Equations, 2nd ed., Springer (1994)

### Dispersion-nonlinearity imbalance triggers sideband instability of wave trains

**Remember:** Linearizing around a periodic wave train shows focusing nonlinearity amplifies nearby sidebands into pulse breakup.

*Rules out counterexamples.* Rank \#10642. MSC 37L15 (Stability problems for infinite-dimensional dissipative dynamical systems), 35B35, 76B15. arXiv nlin.PS, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Modulational (Benjamin–Feir or Eckhaus) instability occurs when small long-wavelength amplitude and phase perturbations of a periodic wave train A<sub>0</sub> e<sup>i(kx − ωt)</sup> grow exponentially, characterized in the envelope PDE by the Lighthill or Newell criterion.

**Problem.** Benjamin–Feir instability theorem: uniform Stokes water-wave trains with kh &gt; 1.363 (and focusing nonlinear Schrödinger or supercritical Ginzburg–Landau wave trains) are spectrally unstable to sideband perturbations and break into localized pulses.

**How the definition helps.** Moving into the carrier wave's phase frame converts the periodic wave into a constant steady state whose linearized spectrum has an explicit 2 × 2 dispersion relation in the sideband wavenumber K (our own). When the dispersion-nonlinearity product has the focusing sign, small K modes immediately gain positive real growth rates (our own).

**Wikipedia:** [Modulational instability](https://en.wikipedia.org/wiki/Modulational_instability). It says: “modulational instability or sideband instability is a phenomenon whereby deviations from a periodic waveform are reinforced by nonlinearity, leading to the generation of spectral-sidebands and the eventual breakup of the waveform into a train of pulses.”

**Sources:**

- T. B. Benjamin and J. E. Feir, The disintegration of wave trains on deep water, J. Fluid Mech. 27 (1967) 417–430
- A. Mielke, Instability and stability of rolls in the Swift–Hohenberg equation, Comm. Math. Phys. 189 (1997) 829–853

### Frequency non-resonance with phonon bands creates localized discrete breathers

**Remember:** Keeping all harmonics kω<sub>b</sub> outside the phonon band continues single-site oscillators into discrete breathers.

*Rules out counterexamples.* Rank \#11668. MSC 37L60 (Lattice dynamics and infinite-dimensional dissipative dynamical systems), 37K60. arXiv nlin.PS, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A discrete breather on a nonlinear oscillator lattice is a time-periodic solution of frequency ω<sub>b</sub> whose amplitude decays exponentially away from a finite core, constructed by continuation from the uncoupled (anti-continuum) limit ε = 0.

**Problem.** MacKay–Aubry theorem: if an anharmonic single-site periodic orbit has frequency ω<sub>b</sub> whose integer multiples kω<sub>b</sub> (k ≥ 1) never hit the linear phonon spectrum, it persists for small lattice coupling ε &gt; 0 as an exponentially localized discrete breather.

**How the definition helps.** At zero coupling ε = 0, a single oscillating site with all other sites at rest is trivially an exact localized periodic orbit (our own). The non-resonance condition makes the linearized Floquet operator invertible on exponentially weighted sequence spaces, so the implicit function theorem continues the breather to ε &gt; 0 in one step (our own).

**Wikipedia:** [Breather](https://en.wikipedia.org/wiki/Breather), [Fermi–Pasta–Ulam–Tsingou problem](https://en.wikipedia.org/wiki/Fermi%E2%80%93Pasta%E2%80%93Ulam%E2%80%93Tsingou_problem). It says: “In physics, a breather is a nonlinear wave in which energy concentrates in a localized and oscillatory fashion. ... A discrete breather is a breather solution on a nonlinear lattice.”

**Sources:**

- R. S. MacKay and S. Aubry, Proof of existence of breathers for time-reversible or Hamiltonian networks of weakly coupled oscillators, Nonlinearity 7 (1994) 1623–1643
- S. Flach and A. V. Gorbach, Discrete breathers — advances in theory and applications, Phys. Rep. 467 (2008) 1–116

### Snapshot covariance eigenfunctions build optimal reduced-order PDE bases

**Remember:** Diagonalizing the trajectory snapshot covariance captures maximal average L<sup>2</sup> energy in any r-dimensional subspace.

*True by definition.* Rank \#12558. MSC 37L65 (Special approximation methods (nonlinear Galerkin, etc.) for infinite-dimensional dissipative dynamical systems), 37M99, 65M99. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Proper orthogonal decomposition (POD) extracts an orthonormal basis {φ<sub>1</sub>, …, φ<sub>r</sub>} of eigenfunctions of the empirical spatial correlation operator R v = T<sup>-1</sup> ∫<sub>0</sub><sup>T</sup> ⟨u(t), v⟩ u(t) dt formed from solution snapshots of a dissipative PDE.

**Problem.** Eckart–Young / Karhunen–Loève optimality theorem: among all r-dimensional linear subspaces, the leading r POD modes minimize the time-averaged L<sup>2</sup> projection error, with residual energy equal to the tail eigenvalue sum ∑<sub>k&gt;r</sub> λ<sub>k</sub>.

**How the definition helps.** Writing the mean-square projection error as tr(R) − ∑<sub>k=1</sub><sup>r</sup> ⟨R ψ<sub>k</sub>, ψ<sub>k</sub>⟩ turns optimal basis selection into the Rayleigh–Ritz variational principle for the compact self-adjoint operator R (our own). Projecting the PDE onto span{φ<sub>1</sub>, …, φ<sub>r</sub>} gives a compact Galerkin surrogate model (our own).

**Wikipedia:** [Proper orthogonal decomposition](https://en.wikipedia.org/wiki/Proper_orthogonal_decomposition). It says: “The proper orthogonal decomposition is a numerical method that enables a reduction in the complexity of computer intensive simulations such as computational fluid dynamics and structural analysis”

**Sources:**

- P. Holmes, J. L. Lumley, G. Berkooz, and C. W. Rowley, Turbulence, Coherent Structures, Dynamical Systems and Symmetry, 2nd ed., Cambridge (2012)
- G. Berkooz, P. Holmes, and J. L. Lumley, The proper orthogonal decomposition in the analysis of turbulent flows, Annu. Rev. Fluid Mech. 25 (1993) 539–575

### Hyperdiffusion confines chaotic Kuramoto–Sivashinsky waves to a finite attractor

**Remember:** Balancing unstable −u<sub>xx</sub> against −u<sub>xxxx</sub> hyperdiffusion traps flame fronts on a finite-dimensional attractor.

*Makes the theorem clean to state or prove.* Rank \#12411. MSC 37L30 (Attractors and their dimensions, Lyapunov exponents for infinite-dimensional dissipative dynamical systems), 35Q53, 37L25. arXiv math.AP, nlin.CD. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Kuramoto–Sivashinsky equation u<sub>t</sub> + u<sub>xxxx</sub> + u<sub>xx</sub> + u u<sub>x</sub> = 0 combines long-wave linear instability (−u<sub>xx</sub>), nonlinear mode-coupling advection (u u<sub>x</sub>), and fourth-order hyperdiffusion (−u<sub>xxxx</sub>) on a periodic spatial domain.

**Problem.** Nicolaenko–Scheurer–Temam / Goodman–Collet–Eckmann theorem: the periodic Kuramoto–Sivashinsky equation admits a bounded absorbing ball in L<sup>2</sup>, a finite-dimensional global attractor, and even an inertial manifold capturing its spatiotemporal chaos.

**How the definition helps.** Fourth-order hyperdiffusion grows as k<sup>4</sup> at high wavenumbers, overwhelming the quadratic −k<sup>2</sup> instability and producing a wide spectral gap λ<sub>m+1</sub> − λ<sub>m</sub> ∼ m<sup>3</sup> (our own). The hard work is constructing a Lyapunov background flow φ(x) to tame the low-mode energy growth and prove an L<sup>2</sup> absorbing ball (our own).

**Wikipedia:** [Kuramoto–Sivashinsky equation](https://en.wikipedia.org/wiki/Kuramoto%E2%80%93Sivashinsky_equation). It says: “In mathematics, the Kuramoto–Sivashinsky equation (also called the KS equation) is a partial differential equation used to model complex patterns and chaotic behavior in physical systems. It is one of the simplest PDEs known to exhibit chaos.”

**Sources:**

- B. Nicolaenko, B. Scheurer, and R. Temam, Some global dynamical properties of the Kuramoto–Sivashinsky equations, Physica D 16 (1985) 155–183
- P. Collet, J.-P. Eckmann, H. Epstein, and J. Stubbe, A global attracting set for the Kuramoto–Sivashinsky equation, Comm. Math. Phys. 152 (1993) 203–214

### Weak spatial coupling lifts single-site chaos to infinite coupled map lattices

**Remember:** Weak neighbor coupling perturbs independent chaotic maps into a lattice with a space–time mixing SRB measure.

*Makes the theorem clean to state or prove.* Rank \#12817. MSC 37L60 (Lattice dynamics and infinite-dimensional dissipative dynamical systems), 37D45. arXiv nlin.CD, math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A coupled map lattice evolves continuous state variables x<sub>i</sub>(n) on a discrete spatial lattice ℤ<sup>d</sup> by x<sub>i</sub>(n+1) = (1 − ε) f(x<sub>i</sub>(n)) + (ε/2) (f(x<sub>i−1</sub>(n)) + f(x<sub>i+1</sub>(n))), combining local nonlinear iteration f with discrete diffusive coupling ε.

**Problem.** Bunimovich–Sinai theorem: for a weakly coupled lattice of uniformly expanding interval maps, the infinite-dimensional coupled map lattice admits a unique space–time mixing SRB measure exhibiting spatiotemporal chaos.

**How the definition helps.** At ε = 0 the sites decouple into an exact infinite product of 1D expanding maps with product Markov partitions (our own). Treating weak neighbor coupling ε ≪ 1 as a short-range perturbation turns the space–time lattice into a 2D Gibbs spin system whose unique equilibrium state follows from cluster expansion (our own).

**Wikipedia:** [Coupled map lattice](https://en.wikipedia.org/wiki/Coupled_map_lattice). It says: “A coupled map lattice (CML) is a dynamical system that models the behavior of nonlinear systems (especially partial differential equations). They are predominantly used to qualitatively study the chaotic dynamics of spatially extended systems.”

**Sources:**

- L. A. Bunimovich and Ya. G. Sinai, Spacetime chaos in coupled map lattices, Nonlinearity 1 (1988) 491–516
- K. Kaneko, Theory and Applications of Coupled Map Lattices, Wiley (1993)

### Co-rotating frames turn Euclidean spiral waves into relative equilibria

**Remember:** Passing to a frame rotating at frequency ω turns spiral waves into equilibria and meander into Hopf onset.

*Makes the theorem clean to state or prove.* Rank \#11614. MSC 37L20 (Symmetries of infinite-dimensional dissipative dynamical systems), 35K57. arXiv math.DS, nlin.PS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a planar SE(2)-equivariant reaction–diffusion PDE, a rigidly rotating spiral wave is a relative equilibrium u(r, θ, t) = U(r, θ − ωt) whose time evolution stays inside the rotation group orbit, solving D ΔU + ω ∂\_θ U + f(U) = 0.

**Problem.** Barkley–Sandstede–Scheel meandering theorem: destabilizing a rigidly rotating spiral wave through a Hopf bifurcation in the co-rotating frame produces quasiperiodic meandering flowers, and resonant frequency locking causes linear spiral drift.

**How the definition helps.** Factoring out the continuous rotation symmetry reduces a periodic spiral wave to a stationary point in the rotating frame, while the remaining Euclidean translation symmetry produces mandatory eigenvalues ±iω on the imaginary axis (our own). Interaction of a Hopf pair with these symmetry-forced eigenvalues explains meander and drift purely from SE(2) group structure (our own).

**Wikipedia:** [Spiral wave](https://en.wikipedia.org/wiki/Spiral_wave). It says: “Spiral waves are travelling waves that rotate outward from a center in a spiral. They are a feature of many excitable media.”

**Sources:**

- D. Barkley, Euclidean symmetry and the dynamics of rotating spiral waves, Phys. Rev. Lett. 72 (1994) 164–167
- B. Fiedler, B. Sandstede, A. Scheel, and C. Wulff, Bifurcation from relative equilibria of noncompact group actions, Doc. Math. 1 (1996) 479–505

### Directed-rounding interval enclosures turn flows into rigorous attractor proofs

**Remember:** Outward-rounded interval boxes rigorously enclose chaotic flows and cone fields, proving strange attractors.

*Makes the theorem clean to state or prove.* Rank \#1665. MSC 37M22 (Computational methods for attractors of dynamical systems), 65G40, 37D45. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Interval arithmetic represents every real number by a closed interval \[a, b\] and defines arithmetic operations using outward floating-point rounding so that the exact image f(I) is guaranteed to lie inside the computed enclosure F(I).

**Problem.** Tucker's theorem (Smale's 14th problem): rigorous interval-arithmetic integration of the Lorenz return map and its tangent cone field proves that the classical Lorenz equations possess a robust singular-hyperbolic strange attractor.

**How the definition helps.** Floating-point trajectories diverge from true chaotic orbits in seconds, but interval enclosures track sets of states guaranteed to contain the true Poincaré return image and its derivative cone (our own). Once a finite cover of boxes maps strictly inside itself with expanding cones, hyperbolicity and existence of the Lorenz attractor follow as a mathematical theorem (our own).

**Wikipedia:** [Interval arithmetic](https://en.wikipedia.org/wiki/Interval_arithmetic). It says: “Numerical methods involving interval arithmetic can guarantee relatively reliable and mathematically correct results. ... A function f, when applied to x, produces another interval \[c, d\] which includes all the possible values for f(x) for all x ∈ \[a, b\].”

**Sources:**

- W. Tucker, A rigorous ODE solver and Smale's 14th problem, Found. Comput. Math. 2 (2002) 53–117
- R. E. Moore, R. B. Kearfott, and M. J. Cloud, Introduction to Interval Analysis, SIAM (2009)

### Pseudo-arclength continuation desingularizes fold bifurcations into regular curves

**Remember:** Appending the tangent orthogonality constraint ⟨x − x<sub>0</sub>, t<sub>0</sub>⟩ = Δs makes the bordered Jacobian invertible at folds.

*Makes the theorem clean to state or prove.* Rank \#9714. MSC 37M20 (Computational methods for bifurcation problems in dynamical systems), 65P30, 37G10. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** To track solutions of F(u, λ) = 0 past turning points where D<sub>u</sub> F becomes singular, pseudo-arclength continuation treats both u and λ as unknowns parameterized by arclength s and augments the system with the tangent hyperplane equation ⟨u − u<sub>0</sub>, u̇<sub>0</sub>⟩ + (λ − λ<sub>0</sub>)λ̇<sub>0</sub> = Δs.

**Problem.** Keller's pseudo-arclength theorem: at any simple fold bifurcation where \[D<sub>u</sub> F, D\_λ F\] still has full rank, the bordered (n + 1) × (n + 1) Jacobian is nonsingular, so Newton's method marches smoothly around the fold without breakdown.

**How the definition helps.** Parameterizing by λ fails at a fold because the curve bends vertically, making D<sub>u</sub> F singular (our own). Lifting to the joint space (u, λ) and slicing transversely to the curve tangent restores a nonsingular bordered Jacobian by the bordering lemma (our own).

**Wikipedia:** [Numerical continuation](https://en.wikipedia.org/wiki/Numerical_continuation). It says: “Numerical continuation is a method of computing approximate solutions of a system of parameterized nonlinear equations, F(𝐮,λ)=0. The parameter λ is usually a real scalar and the solution 𝐮 is an n-vector.”

**Sources:**

- H. B. Keller, Numerical solution of bifurcation and nonlinear eigenvalue problems, in Applications of Bifurcation Theory, Academic Press (1977) 359–384
- E. L. Allgower and K. Georg, Introduction to Numerical Continuation Methods, SIAM (2003)

### Gauss–Legendre collocation methods are symplectic and preserve quadratic invariants

**Remember:** Collocating at s Gauss–Legendre nodes gives order 2s, A-stability, symplecticity, and quadratic invariants.

*True by definition.* Rank \#8157. MSC 37M15 (Discretization methods and integrators (symplectic, variational, geometric, etc.) for dynamical systems), 65L06, 65P10. arXiv math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The s-stage Gauss–Legendre Runge–Kutta method finds the unique degree-s polynomial u(t) passing through u(t<sub>n</sub>) = y<sub>n</sub> that satisfies u′(t<sub>n</sub> + c<sub>i</sub> h) = f(u(t<sub>n</sub> + c<sub>i</sub> h)) at the s Gauss–Legendre quadrature nodes c<sub>1</sub>, …, c<sub>s</sub> (with s = 1 giving the implicit midpoint rule).

**Problem.** Cooper–Sanz-Serna theorem: every s-stage Gauss–Legendre method has maximal order 2s, is A-stable and time-reversible, is symplectic for all Hamiltonian systems, and preserves every quadratic first invariant y<sup>T</sup> C y exactly.

**How the definition helps.** Because s-point Gauss–Legendre quadrature integrates polynomials of degree ≤ 2s − 1 exactly, integrating d/dt (u<sup>T</sup> C u) = 2 u<sup>T</sup> C u′ over \[t<sub>n</sub>, t<sub>n+1</sub>\] reduces to its exact quadrature sum at the collocation points, where u<sup>T</sup> C f(u) = 0 identically (our own). The same algebraic identity b<sub>i</sub> a<sub>ij</sub> + b<sub>j</sub> a<sub>ji</sub> = b<sub>i</sub> b<sub>j</sub> certifies symplecticity for all Hamiltonians (our own).

**Wikipedia:** [Gauss–Legendre method](https://en.wikipedia.org/wiki/Gauss%E2%80%93Legendre_method), [Midpoint method](https://en.wikipedia.org/wiki/Midpoint_method). It says: “Gauss–Legendre methods are implicit Runge–Kutta methods. More specifically, they are collocation methods based on the points of Gauss–Legendre quadrature. The Gauss–Legendre method based on s points has order 2s. All Gauss–Legendre methods are A-stable. The Gauss–Legendre method of order two is the implicit midpoint rule.”

**Sources:**

- J. M. Sanz-Serna, Runge–Kutta schemes for Hamiltonian systems, BIT 28 (1988) 877–883
- E. Hairer, C. Lubich, and G. Wanner, Geometric Numerical Integration, 2nd ed., Springer (2006)

### Grid transfer matrices approximate invariant measures via Perron eigenvectors

**Remember:** Projecting the transfer operator onto boxes approximates invariant densities as a Markov matrix's top eigenvector.

*Makes the theorem clean to state or prove.* Rank \#7806. MSC 37M25 (Computational methods for ergodic theory (approximation of invariant measures, computation of Lyapunov exponents, entropy, etc.)), 37A05, 65P99. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Ulam's method partitions phase space into boxes B<sub>1</sub>, …, B<sub>n</sub> and forms the row-stochastic transition matrix P<sub>ij</sub> = m(B<sub>i</sub> ∩ T<sup>-1</sup>(B<sub>j</sub>)) / m(B<sub>i</sub>), a Galerkin projection of the Perron–Frobenius transfer operator onto piecewise-constant densities.

**Problem.** Li's theorem (Ulam's conjecture): for piecewise-expanding maps, the left Perron–Frobenius fixed eigenvector of P<sub>n</sub> (with eigenvalue 1) converges in L<sup>1</sup> as mesh size vanishes to the unique absolutely continuous invariant density, while subdominant eigenvectors expose almost-invariant coherent sets.

**How the definition helps.** A stochastic matrix always has a nonnegative left eigenvector for λ = 1 by the Perron–Frobenius theorem, guaranteeing an approximate invariant probability distribution at every resolution (our own). Proving L<sup>1</sup> convergence relies on a uniform Lasota–Yorke bounded-variation inequality across all partitions (our own).

**Wikipedia:** [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix), [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “In matrix theory, the Perron–Frobenius theorem, proved in its first part by Oskar Perron (1907) and extended by Georg Frobenius (1912), asserts that a real square matrix with positive entries has a unique eigenvalue of largest magnitude and that eigenvalue is real. The corresponding eigenvector can be chosen to have strictly positive components”

**Sources:**

- T.-Y. Li, Finite approximation for the Frobenius–Perron operator: a solution to Ulam's conjecture, J. Approx. Theory 17 (1976) 177–186
- G. Froyland, Statistically optimal almost-invariant sets, Physica D 200 (2005) 205–219

### Dynamic mode decomposition extracts approximate Koopman modes from snapshots

**Remember:** Fitting the least-squares linear map X′ ≈ A X between shifted snapshots approximates Koopman eigenvalues and modes.

*True by definition.* Rank \#10951. MSC 37M10 (Time series analysis of dynamical systems), 37A30, 65P99. arXiv math.DS, cs.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given time-shifted state snapshot matrices X = \[x<sub>1</sub>, …, x<sub>m</sub>\] and X′ = \[x<sub>2</sub>, …, x<sub>m+1</sub>\], dynamic mode decomposition (DMD) computes the eigendecomposition of the minimum-Frobenius-norm linear operator A = X′ X<sup>+</sup> projected onto the leading SVD subspace of X.

**Problem.** Rowley–Tu–Williams–Kevrekidis theorem: DMD eigenvalues and modes approximate the spectrum and eigenfunctions of the infinite-dimensional Koopman composition operator on the span of observables, decomposing nonlinear flows into pure exponential-oscillatory coherent structures.

**How the definition helps.** Replacing the nonlinear state map by a best-fit linear operator on observable snapshots turns trajectory forecasting into linear eigendecomposition (our own). Projecting onto the SVD basis makes computation tractable in millions of fluid grid variables, while extended DMD enriches the dictionary to converge to the true Koopman operator (our own).

**Wikipedia:** [Dynamic mode decomposition](https://en.wikipedia.org/wiki/Dynamic_mode_decomposition). It says: “Given a time series of data, DMD computes a set of modes, each of which is associated with a fixed oscillation frequency and decay/growth rate. For linear systems in particular, these modes and frequencies are analogous to the normal modes of the system, but more generally, they are approximations of the modes and eigenvalues of the composition operator (also called the Koopman operator).”

**Sources:**

- P. J. Schmid, Dynamic mode decomposition of numerical and experimental data, J. Fluid Mech. 656 (2010) 5–28
- C. W. Rowley, I. Mezić, S. Bagheri, P. Schlatter, and D. S. Henningson, Spectral analysis of nonlinear flows, J. Fluid Mech. 641 (2009) 115–127

### Delay-coordinate embeddings reconstruct attractors from one scalar signal

**Remember:** Stacking k &gt; 2d time-lagged readings of one generic observable embeds a d-dimensional attractor into ℝᵏ.

*Makes the theorem clean to state or prove.* Rank \#12082. MSC 37M10 (Time series analysis of dynamical systems), 37C45. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a smooth map f on a manifold M and a scalar observation function α : M → ℝ, the k-dimensional delay-coordinate map is Φ(x) = (α(x), α(f(x)), …, α(f<sup>k−1</sup>(x))) ∈ ℝᵏ.

**Problem.** Takens's delay embedding theorem: for a generic smooth observable α and k &gt; 2d (where d is the dimension of a compact manifold or attractor A), the delay map Φ is an embedding of A into ℝᵏ, reconstructing the dynamics up to diffeomorphism from a single time series.

**How the definition helps.** Delay coordinates trade unobserved spatial coordinates for successive time values of one measurement (our own). Just as in Whitney's embedding theorem, choosing k &gt; 2d provides enough independent codimensions so generic self-intersections and derivative degeneracies vanish (our own).

**Wikipedia:** [Takens's theorem](https://en.wikipedia.org/wiki/Takens%27s_theorem). It says: “Assume that the dynamics f has a strange attractor A ⊂ M with box counting dimension d<sub>A</sub>. Using ideas from Whitney's embedding theorem, A can be embedded in k-dimensional Euclidean space with k &gt; 2 d<sub>A</sub>.”

**Sources:**

- F. Takens, Detecting strange attractors in turbulence, Lecture Notes in Math. 898 (1981) 366–381
- T. Sauer, J. A. Yorke, and M. Casdagli, Embedology, J. Stat. Phys. 65 (1991) 579–616

### Boundary-value collocation computes global connecting orbits and manifold slices

**Remember:** Projecting finite endpoints onto linearized eigenspaces lets Gauss collocation compute homoclinic orbits.

*Makes the theorem clean to state or prove.* Rank \#12521. MSC 37M21 (Computational methods for invariant manifolds of dynamical systems), 37M20, 65L10. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Orthogonal collocation solves a truncated boundary-value problem for a connecting orbit or invariant-manifold fiber by requiring a continuous piecewise degree-m polynomial u<sub>h</sub>(t) to satisfy u<sub>h</sub>′ = f(u<sub>h</sub>) at m Gauss points on every mesh subinterval together with projection boundary conditions onto the linearized stable/unstable subspaces.

**Problem.** Beyn–Doedel–Krauskopf theorem: piecewise Gauss collocation with linear projection boundary conditions converges with superconvergent order O(h<sup>2m</sup>) to homoclinic/heteroclinic orbits and smoothly sweeps out 2D global invariant manifolds even in stiff or strongly unstable systems.

**How the definition helps.** Replacing unstable initial-value shooting by a global boundary-value collocation problem distributes stability uniformly along the orbit and couples naturally with pseudo-arclength continuation (our own). Truncation error from replacing t = ±∞ by a finite horizon T decays exponentially with the saddle's spectral gap (our own).

**Wikipedia:** [Collocation method](https://en.wikipedia.org/wiki/Collocation_method). It says: “The idea is to choose a finite-dimensional space of candidate solutions (usually polynomials up to a certain degree) and a number of points in the domain (called collocation points), and to select that solution which satisfies the given equation at the collocation points.”

**Sources:**

- W.-J. Beyn, The numerical computation of connecting orbits in dynamical systems, IMA J. Numer. Anal. 10 (1990) 379–405
- B. Krauskopf and H. M. Osinga, Computing invariant manifolds via the continuation of orbit segments, in Numerical Continuation Methods for Dynamical Systems, Springer (2007) 117–154

### Łojasiewicz gradient inequalities force analytic gradient flows to converge

**Remember:** Bounding \|f(x) − f(p)\|<sup>θ</sup> ≤ c‖∇f(x)‖ makes gradient-flow arc length finite, forcing single-point convergence.

*Rules out counterexamples.* Rank \#3314. MSC 37N40 (Dynamical systems in optimization and economics), 37C10, 90C30. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A smooth objective f satisfies the Łojasiewicz gradient inequality near a critical point p if there exist θ ∈ (0, 1) and c &gt; 0 such that \|f(x) − f(p)\|<sup>θ</sup> ≤ c ‖∇f(x)‖ (with θ = 1/2 being the Polyak–Łojasiewicz inequality).

**Problem.** Łojasiewicz convergence theorem: every bounded trajectory of the gradient flow ẋ = −∇f(x) of a real-analytic function has finite arc length and therefore converges to a single equilibrium point rather than spiraling around a continuum of critical points (and converges exponentially when θ = 1/2).

**How the definition helps.** Differentiating (f(x(t)) − f(p))<sup>1−θ</sup> along ẋ = −∇f(x) gives −(1−θ) ‖∇f‖<sup>2</sup> / \|f − f(p)\|<sup>θ</sup> ≤ −((1−θ)/c) ‖ẋ(t)‖ (our own). Integrating immediately bounds the total path length ∫ ‖ẋ(t)‖ dt ≤ (c/(1−θ)) (f(x<sub>0</sub>) − f(p))<sup>1−θ</sup> &lt; ∞, forbidding non-convergent spiraling in two lines (our own).

**Wikipedia:** [Łojasiewicz inequality](https://en.wikipedia.org/wiki/%C5%81ojasiewicz_inequality), [Gradient descent](https://en.wikipedia.org/wiki/Gradient_descent). It says: “with the same assumptions on f, for every p ∈ U there is a possibly smaller open neighborhood W of p and constants θ ∈ (0,1) and c &gt; 0 such that \|f(x)−f(p)\|θ≤c\|∇f(x)\|.”

**Sources:**

- S. Łojasiewicz, Une propriété topologique des sous-ensembles analytiques réels, Colloques Internat. CNRS 117 (1963) 87–89
- P.-A. Absil, R. Mahony, and B. Andrews, Convergence of the iterates of descent methods for analytic cost functions, SIAM J. Optim. 16 (2005) 531–547

### Classical chaos imprints random-matrix level repulsion on quantum spectra

**Remember:** Periodic-orbit trace formulas link classically chaotic flows to Wigner–Dyson random-matrix quantum spacings.

*Makes the theorem clean to state or prove.* Rank \#2902. MSC 37N20 (Dynamical systems in other branches of physics (quantum mechanics, general relativity, laser physics)), 81Q50, 15B52. arXiv nlin.CD, quant-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In quantum chaos, the unfolded nearest-neighbor energy-level spacing distribution P(s) of a quantized Hamiltonian Ĥ = H(q, −iℏ∇) in the semiclassical limit ℏ → 0 is compared against integrable Poisson statistics e<sup>−s</sup> and chaotic random-matrix Wigner–Dyson statistics (GOE/GUE).

**Problem.** Bohigas–Giannoni–Schmit conjecture and Shnirelman–Zelditch–Colin de Verdière quantum ergodicity: quantized classically ergodic flows have almost all eigenfunctions equidistributed in phase space, and their spectral fluctuations follow universal random-matrix statistics via periodic-orbit correlations.

**How the definition helps.** The Gutzwiller semiclassical trace formula expresses the oscillatory quantum density of states directly as a sum over classical periodic orbits weighted by their stability matrices (our own). Paired self-intersecting long periodic orbits in chaotic systems reproduce the exact GOE/GUE spectral form factor, whereas integrable tori give uncorrelated Poisson levels (our own).

**Wikipedia:** [Quantum chaos](https://en.wikipedia.org/wiki/Quantum_chaos), [Semiclassical physics](https://en.wikipedia.org/wiki/Semiclassical_physics). It says: “Quantum chaos is a branch of physics focused on how chaotic classical dynamical systems can be described in terms of quantum theory.”

**Sources:**

- M. C. Gutzwiller, Chaos in Classical and Quantum Mechanics, Springer (1990)
- O. Bohigas, M. J. Giannoni, and C. Schmit, Characterization of chaotic quantum spectra and universality of level fluctuation laws, Phys. Rev. Lett. 52 (1984) 1–4

### Isospectral Toda flows interpolate the QR algorithm and prove eigenvalue convergence

**Remember:** Sampling the Lax flow L̇ = \[B(L), L\] at integer times reproduces QR steps, proving monotonic diagonal convergence.

*True by definition.* Rank \#4755. MSC 37N30 (Dynamical systems in numerical analysis), 65F15, 37K10. arXiv math.NA, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a symmetric tridiagonal matrix L(t), the finite Toda lattice flow L̇ = \[B(L), L\] with skew-symmetric projection B(L) = L\_+ − L\_- evolves L(t) by orthogonal similarity; the QR algorithm iterates A<sub>k</sub> = Q<sub>k</sub> R<sub>k</sub> ↦ A<sub>k+1</sub> = R<sub>k</sub> Q<sub>k</sub>.

**Problem.** Symes–Deift–Nanda–Tomei theorem: the time-1 map of the Toda flow generated by ln L coincides exactly with one unshifted QR step on positive-definite matrices, and as t → ∞ the matrix L(t) converges strictly to the diagonal matrix of sorted eigenvalues.

**How the definition helps.** Because B(L) is skew-symmetric, L(t) = Q(t)<sup>T</sup> L(0) Q(t) preserves the entire spectrum identically, and the factorization exp(t L(0)) = Q(t) R(t) matches the QR step at t = 1 (our own). Computing the off-diagonal derivative shows the sorted diagonal entries form a strict Lyapunov ordering forcing global diagonalization (our own).

**Wikipedia:** [Toda lattice](https://en.wikipedia.org/wiki/Toda_lattice), [QR algorithm](https://en.wikipedia.org/wiki/QR_algorithm). It says: “The basic idea is to perform a QR decomposition, writing the matrix as a product of an orthogonal matrix and an upper triangular matrix, multiply the factors in the reverse order, and iterate.”

**Sources:**

- W. W. Symes, The QR algorithm and scattering for the finite nonperiodic Toda lattice, Physica D 4 (1982) 275–280
- P. Deift, T. Nanda, and C. Tomei, Ordinary differential equations and the symmetric eigenvalue problem, SIAM J. Numer. Anal. 20 (1983) 1–22

### A feedback-decreasable Lyapunov function is equivalent to asymptotic stabilizability

**Remember:** Requiring inf<sub>u</sub> (L<sub>f</sub> V + L<sub>g</sub> V · u) &lt; 0 outside zero characterizes smooth feedback stabilizability.

*True by definition.* Rank \#7050. MSC 37N35 (Dynamical systems in control), 93D05, 93D15. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an affine control system ẋ = f(x) + g(x)u, a smooth positive-definite radially unbounded function V(x) is a control Lyapunov function (CLF) if whenever L<sub>g</sub> V(x) = 0 and x ≠ 0 one has L<sub>f</sub> V(x) &lt; 0 (equivalently, some control u makes V̇(x, u) &lt; 0).

**Problem.** Artstein–Sontag universal-formula theorem: an affine control system is asymptotically stabilizable by continuous feedback (smooth away from the origin) if and only if it admits a control Lyapunov function with the small-control property, and Sontag's explicit formula builds a stabilizing controller directly from V.

**How the definition helps.** By definition, the CLF condition guarantees that at every nonzero state there is an admissible control making V strictly decrease along trajectories (our own). Sontag's closed-form formula u(x) = −(a + √(a<sup>2</sup> + \|b\|<sup>4</sup>)) b / \|b\|<sup>2</sup> (with a = L<sub>f</sub> V, b = L<sub>g</sub> V) selects a smooth stabilizing feedback universally (our own).

**Wikipedia:** [Control Lyapunov function](https://en.wikipedia.org/wiki/Control_Lyapunov_function). It says: “A control-Lyapunov function is used to test whether a system is asymptotically stabilizable, that is whether for any state x there exists a control u(x,t) such that the system can be brought to the zero state asymptotically by applying the control u.”

**Sources:**

- Z. Artstein, Stabilization with relaxed controls, Nonlinear Anal. 7 (1983) 1163–1173
- E. D. Sontag, A 'universal' construction of Artstein's theorem on nonlinear stabilization, Syst. Control Lett. 13 (1989) 117–123

### Bregman divergences turn constrained mirror descent into dual Lyapunov gradient flows

**Remember:** Using Bregman divergence D\_φ(x\*, x) as a Lyapunov function gives O(1/t) mirror-flow convergence on convex sets.

*True by definition.* Rank \#7879. MSC 37N40 (Dynamical systems in optimization and economics), 90C25, 53B12. arXiv math.OC, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a strictly convex Legendre mirror map φ on a convex domain C, the Bregman divergence is D\_φ(y, x) = φ(y) − φ(x) − ⟨∇φ(x), y − x⟩, and continuous-time mirror descent evolves the dual variable z = ∇φ(x) by ż = −∇f(x).

**Problem.** Nemirovski–Yudin–Krichene convergence theorem: for any convex objective f, the Bregman divergence D\_φ(x\*, x(t)) is a strict Lyapunov function for mirror flow, proving O(1/t) ergodic convergence and dimension-free O(√(ln d / T)) discrete regret on the simplex.

**How the definition helps.** Differentiating D\_φ(x\*, x(t)) along (∇φ(x))̇ = −∇f(x) cancels the Hessian ∇<sup>2</sup> φ(x) identically, leaving d/dt D\_φ(x\*, x) = ⟨∇f(x), x\* − x⟩ ≤ f(x\*) − f(x) ≤ 0 by convexity alone (our own). Choosing φ(x) = ∑ x<sub>i</sub> ln x<sub>i</sub> automatically keeps trajectories strictly inside the simplex and recovers replicator/multiplicative-weights dynamics (our own).

**Wikipedia:** [Mirror descent](https://en.wikipedia.org/wiki/Mirror_descent), [Bregman divergence](https://en.wikipedia.org/wiki/Bregman_divergence). It says: “In mathematics, mirror descent is an iterative optimization algorithm for finding a local minimum of a differentiable function. It generalizes algorithms such as gradient descent and multiplicative weights.”

**Sources:**

- A. S. Nemirovski and D. B. Yudin, Problem Complexity and Method Efficiency in Optimization, Wiley (1983)
- A. Beck and M. Teboulle, Mirror descent and nonlinear projected subgradient methods for convex optimization, Oper. Res. Lett. 31 (2003) 167–175

### Absence of a velocity inflection point guarantees inviscid shear stability

**Remember:** Multiplying Rayleigh's equation by φ̄/(U − c) and taking the imaginary part forces U″ to change sign if Im(c) &gt; 0.

*Rules out counterexamples.* Rank \#11542. MSC 37N10 (Dynamical systems in fluid mechanics, oceanography and meteorology), 76E05, 34L15. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Rayleigh's stability equation (U(z) − c)(φ″ − k<sup>2</sup> φ) − U″(z) φ = 0 governs normal-mode streamfunction perturbations φ(z) e<sup>ik(x − ct)</sup> of a parallel inviscid shear profile U(z) between rigid walls φ(z<sub>1</sub>) = φ(z<sub>2</sub>) = 0.

**Problem.** Rayleigh's inflection-point theorem: a necessary condition for linear inviscid instability (Im(c) &gt; 0) of a parallel shear flow U(z) is that the base velocity profile possess an inflection point where U″(z\_\*) = 0 somewhere in the channel.

**How the definition helps.** Dividing by U − c (nonzero when Im(c) &gt; 0), multiplying by φ̄, integrating by parts, and taking the imaginary part leaves Im(c) ∫ U″ \|φ\|<sup>2</sup> / \|U − c\|<sup>2</sup> dz = 0 (our own). Since \|φ\|<sup>2</sup> / \|U − c\|<sup>2</sup> ≥ 0, Im(c) &gt; 0 is impossible unless U″(z) changes sign in the interior (our own).

**Wikipedia:** [Rayleigh's equation (fluid dynamics)](https://en.wikipedia.org/wiki/Rayleigh%27s_equation_%28fluid_dynamics%29). It says: “In fluid dynamics, Rayleigh's equation or Rayleigh stability equation is a linear ordinary differential equation to study the hydrodynamic stability of a parallel, incompressible and inviscid shear flow.”

**Sources:**

- Lord Rayleigh, On the stability, or instability, of certain fluid motions, Proc. London Math. Soc. 11 (1880) 57–72
- P. G. Drazin and W. H. Reid, Hydrodynamic Stability, 2nd ed., Cambridge (2004)

### Intersecting Lagrange manifold tubes create low-energy interplanetary highways

**Remember:** Invariant manifold tubes of L<sub>1</sub> and L<sub>2</sub> periodic orbits act as zero-fuel phase-space conduits between planets.

*Makes the theorem clean to state or prove.* Rank \#9194. MSC 37N05 (Dynamical systems in classical and celestial mechanics), 70F07, 37D10. arXiv math.DS, astro-ph.EP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Interplanetary Transport Network consists of the codimension-1 cylindrical stable and unstable invariant manifolds W<sup>s</sup>(γ) and W<sup>u</sup>(γ) of periodic Lyapunov and halo orbits around the collinear Lagrange points L<sub>1</sub> and L<sub>2</sub> in coupled three-body systems.

**Problem.** Conley–McGehee–Koon–Lo–Marsden–Ross transit theorem: within each constant Jacobi-energy surface, the invariant manifold tubes of L<sub>1</sub> and L<sub>2</sub> form exact separatrices between transit and non-transit orbits, and heteroclinic intersections between tubes connect distinct planetary systems with arbitrarily small Δv.

**How the definition helps.** Because the collinear saddles have a 1D unstable direction inside a 3D energy shell, their periodic orbits possess 2D cylindrical invariant manifolds that partition the 3D shell into interior transit tunnels and exterior bouncing trajectories (our own). Patching overlapping tubes of adjacent planet–moon systems chains together fuel-free symbolic itineraries (our own).

**Wikipedia:** [Interplanetary Transport Network](https://en.wikipedia.org/wiki/Interplanetary_Transport_Network). It says: “The Interplanetary Transport Network (ITN) is a collection of gravitationally determined pathways through the Solar System that require very little energy for an object to follow. The ITN makes particular use of Lagrange points as locations where trajectories through space can be redirected using little or no energy.”

**Sources:**

- W. S. Koon, M. W. Lo, J. E. Marsden, and S. D. Ross, Heteroclinic connections between periodic orbits and resonance transitions in celestial mechanics, Chaos 10 (2000) 427–469
- C. C. Conley, Low energy transit orbits in the restricted three-body problem, SIAM J. Appl. Math. 16 (1968) 732–746

### Bending–torsion mode coalescence drives Hopf-bifurcation flutter in elastic wings

**Remember:** Non-symmetric aerodynamic lift makes bending and torsion frequencies coalesce into a Hopf flutter instability.

*Makes the theorem clean to state or prove.* Rank \#11386. MSC 37N15 (Dynamical systems in solid mechanics), 74F10, 37G15. arXiv physics.flu-dyn, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In dynamic aeroelasticity, an elastic wing coupled to airflow obeys M q̈ + C(U) q̇ + K(U) q = 0 where the aerodynamic stiffness K(U) is non-symmetric and depends on airspeed U.

**Problem.** Flutter bifurcation theorem: as airspeed U increases, non-symmetric circulatory coupling draws two distinct structural natural frequencies (bending and torsion) together until a complex-conjugate eigenvalue pair crosses into the right half-plane, producing a Hopf bifurcation into destructive limit-cycle flutter.

**How the definition helps.** Unlike conservative elastic systems whose symmetric stiffness matrices keep all eigenvalues purely imaginary, non-symmetric aerodynamic lift breaks self-adjointness and allows a Krein-type collision of eigenvalues into the unstable half-plane (our own). Tracking the determinant and Routh–Hurwitz criterion of the 2-DOF model locates the exact critical flutter speed U<sub>F</sub> (our own).

**Wikipedia:** [Aeroelasticity](https://en.wikipedia.org/wiki/Aeroelasticity). It says: “Aeroelasticity is the branch of physics and engineering studying the interactions between the inertial, elastic, and aerodynamic forces occurring while an elastic body is exposed to a fluid flow. ... flutter which is uncontained vibration that can lead to the destruction of an aircraft.”

**Sources:**

- E. H. Dowell, A Modern Course in Aeroelasticity, 5th ed., Springer (2015)
- P. Holmes, Bifurcations to divergence and flutter in flow-induced oscillations, J. Sound Vib. 53 (1977) 471–503

### Central configurations yield exact self-similar N-body solutions

**Remember:** When each body's gravitational pull is proportional to position, N-body motion collapses to 1-body Kepler scaling.

*True by definition.* Rank \#12045. MSC 37N05 (Dynamical systems in classical and celestial mechanics), 70F10. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A central configuration of N point masses m₁, …, mₙ with center of mass at the origin is a placement q₁, …, qₙ where each body's net gravitational acceleration is proportional to its position vector: ∇ᵢ U(q) = −λ mᵢ qᵢ for a single scalar λ &gt; 0.

**Problem.** Every central configuration produces exact homographic solutions of the N-body problem in which the shape rotates and scales self-similarly along Kepler conics, and every total collision approaches a central configuration.

**How the definition helps.** Substituting qᵢ(t) = r(t) R(t) qᵢ(0) separates the spatial algebraic equation ∇ᵢ U = −λ mᵢ qᵢ from a single scalar Kepler equation for the scale factor r(t) and rotation R(t) (our own). For N = 3 this immediately recovers Euler's three collinear solutions and Lagrange's equilateral triangle (our own).

**Wikipedia:** [Central configuration](https://en.wikipedia.org/wiki/Central_configuration). It says: “In celestial mechanics, a central configuration is a system of point masses with the property that each mass is pulled by the combined gravitational force of the system directly towards the center of mass, with acceleration proportional to its distance from the center.”

**Sources:**

- D. G. Saari, Collisions, Rings, and Other Newtonian N-Body Problems, AMS (2005)
- R. Moeckel, On central configurations, Math. Z. 205 (1990) 499–517

### Product-formula Weil heights are well-defined on ℙ<sup>N</sup> and obey Northcott finiteness

**Remember:** Summing log max<sub>i</sub> \|x<sub>i</sub>\|<sub>v</sub> over all places makes Weil height scale-invariant and finite on bounded-height sets.

*True by definition.* Rank \#5106. MSC 37P30 (Height functions; Green functions; invariant measures in arithmetic and non-Archimedean dynamical systems), 11G50, 11J82. arXiv math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a point P = \[x<sub>0</sub> : ⋯ : x<sub>N</sub>\] ∈ ℙ<sup>N</sup>(K) over a number field K, the absolute logarithmic Weil height is h(P) = \[K:ℚ\]<sup>-1</sup> ∑<sub>v ∈ M<sub>K</sub></sub> n<sub>v</sub> log max<sub>i</sub> \|x<sub>i</sub>\|<sub>v</sub> summed over all Archimedean and non-Archimedean places v of K.

**Problem.** Northcott's finiteness theorem: for any degree bound D and height bound B, the set {P ∈ ℙ<sup>N</sup>(ℚ̄) : \[ℚ(P):ℚ\] ≤ D and h(P) ≤ B} is finite, and every degree-d morphism satisfies h(φ(P)) = d h(P) + O(1).

**How the definition helps.** Multiplying homogeneous coordinates by any λ ∈ K<sup>×</sup> shifts each local term by log\|λ\|<sub>v</sub>, which sums to zero by the product formula ∏<sub>v</sub> \|λ\|<sub>v</sub><sup>n<sub>v</sub></sup> = 1, making h(P) projective-invariant by definition (our own). Bounding h(P) bounds all coefficients of the minimal polynomial of P, yielding only finitely many integer polynomials and hence finitely many points (our own).

**Wikipedia:** [Height function](https://en.wikipedia.org/wiki/Height_function). It says: “In Diophantine geometry, height functions quantify the size of solutions to Diophantine equations and are typically functions from a set of points on algebraic varieties (or a set of algebraic varieties) to the real numbers.”

**Sources:**

- M. Hindry and J. H. Silverman, Diophantine Geometry: An Introduction, GTM 201, Springer (2000)
- D. G. Northcott, Periodic points on an algebraic variety, Ann. of Math. 51 (1950) 167–177

### p-adic analytic interpolation proves zero sets of linear recurrences are periodic

**Remember:** Interpolating linear recurrences on residue classes by p-adic series makes Strassmann force periodic zeros.

*Makes the theorem clean to state or prove.* Rank \#6385. MSC 37P15 (Dynamical systems over global ground fields), 11B37, 37P10. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A linear recurrence sequence u<sub>n</sub> = ∑ c<sub>i</sub> α<sub>i</sub><sup>n</sup> (or a linear map orbit hitting a hyperplane) over a characteristic-zero field has zero set Z = {n ∈ ℕ : u<sub>n</sub> = 0}; over a suitable p-adic completion, each subsequence u<sub>m + kM</sub> extends to a convergent p-adic analytic function f<sub>m</sub>(k).

**Problem.** Skolem–Mahler–Lech theorem (the linear case of the Dynamical Mordell–Lang conjecture): the zero set Z of any linear recurrence over a characteristic-zero field is a union of finitely many singletons and finitely many full arithmetic progressions.

**How the definition helps.** Choosing a prime p where all roots α<sub>i</sub> are p-adic units and taking M = p − 1 (or order mod p) makes α<sub>i</sub><sup>M</sup> ≡ 1 (mod p), so α<sub>i</sub><sup>m + kM</sup> = α<sub>i</sub><sup>m</sup> exp<sub>p</sub>(k log<sub>p</sub>(α<sub>i</sub><sup>M</sup>)) is a convergent power series in k ∈ ℤ<sub>p</sub> (our own). By Strassmann's theorem, each f<sub>m</sub>(k) either vanishes identically (an arithmetic progression) or has only finitely many zeros (our own).

**Wikipedia:** [Skolem–Mahler–Lech theorem](https://en.wikipedia.org/wiki/Skolem%E2%80%93Mahler%E2%80%93Lech_theorem). It says: “the Skolem–Mahler–Lech theorem states that if a sequence of numbers satisfies a linear recurrence with constant coefficients, then with finitely many exceptions the positions at which the sequence is zero form a regularly repeating pattern.”

**Sources:**

- J. P. Bell, D. Ghioca, and T. J. Tucker, The Dynamical Mordell–Lang Conjecture, AMS Math. Surveys 210 (2016)
- C. Lech, A note on recurring series, Ark. Mat. 2 (1953) 417–421

### Nonvanishing homogeneous resultant defines good reduction and preserves degree mod p

**Remember:** A map \[F : G\] has good reduction mod p iff Res(F, G) is a unit, keeping degree and commuting with iteration.

*True by definition.* Rank \#4645. MSC 37P05 (Arithmetic and non-Archimedean dynamical systems involving polynomial and rational maps), 37P20, 13P15. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A degree-d rational map φ = \[F(X, Y) : G(X, Y)\] : ℙ<sup>1</sup> → ℙ<sup>1</sup> with integral coprime homogeneous polynomials F, G has good reduction at a prime p if its reduced polynomials F̃, G̃ share no common root in 𝔽̄<sub>p</sub>, equivalently p ∤ Res(F, G).

**Problem.** Morton–Silverman good-reduction theorem: if φ has good reduction at p, then reduction commutes with iteration (φ̃)<sup>n</sup> = (φ<sup>n</sup>)\~, every p-adic periodic orbit reduces cleanly with period dividing m · r · p<sup>e</sup>, and the non-Archimedean Julia set is empty.

**How the definition helps.** Because the resultant vanishes precisely when F̃ and G̃ drop degree by sharing a common factor, Res(F, G) ∈ ℤ<sub>p</sub><sup>×</sup> keeps deg(φ̃) = d and makes φ a 1-Lipschitz map on ℙ<sup>1</sup>(ℚ<sub>p</sub>) (our own). Non-expansion under the chordal metric immediately forces equicontinuity everywhere and tightly constrains periodic point reduction (our own).

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant), [Arithmetic dynamics](https://en.wikipedia.org/wiki/Arithmetic_dynamics). It says: “In mathematics, the resultant of two polynomials is a polynomial expression of their coefficients that is equal to zero if and only if the polynomials have a common root (possibly in a field extension), or, equivalently, a common factor”

**Sources:**

- P. Morton and J. H. Silverman, Periodic points, multiplicities, and dynamical units, J. Reine Angew. Math. 461 (1995) 81–122
- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)

### Postcritically finite maps enforce arithmetic integrality and Thurston rigidity

**Remember:** Requiring every critical point to be preperiodic makes PCF maps rigid algebraic integers outside Lattès families.

*Rules out counterexamples.* Rank \#8174. MSC 37P05 (Arithmetic and non-Archimedean dynamical systems involving polynomial and rational maps), 37P45, 37F20. arXiv math.DS, math.NT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A rational map φ : ℙ<sup>1</sup> → ℙ<sup>1</sup> is postcritically finite (PCF) if the forward orbit of every critical point is finite; for z<sup>2</sup> + c, parameters where the critical point 0 is strictly preperiodic are called Misiurewicz points.

**Problem.** Thurston–Benedetto–Ingram–Jones–Levy theorem: apart from flexible Lattès examples, postcritically finite rational maps of degree d are isolated in moduli space (hence defined over ℚ̄), have bounded height, and over a number field there are only finitely many PCF polynomials of given degree.

**How the definition helps.** Setting φ<sup>m+k</sup>(c) = φ<sup>m</sup>(c) imposes polynomial equations on parameters c that are monic (for z<sup>2</sup> + c), forcing every Misiurewicz parameter to be an algebraic integer with strictly bounded canonical height (our own). In moduli space, Thurston rigidity prevents continuous deformations that keep all critical orbits finite (our own).

**Wikipedia:** [Misiurewicz point](https://en.wikipedia.org/wiki/Misiurewicz_point). It says: “In mathematics, a Misiurewicz point is a parameter value in the Mandelbrot set (the parameter space of complex quadratic maps) and also in real quadratic maps of the interval for which the critical point is strictly pre-periodic (i.e., it becomes periodic after finitely many iterations but is not periodic itself).”

**Sources:**

- R. Benedetto, P. Ingram, R. Jones, and A. Levy, Attracting cycles in p-adic dynamics and height bounds for postcritically finite maps, Duke Math. J. 163 (2014) 2325–2356
- A. Douady and J. H. Hubbard, A proof of Thurston's topological characterization of rational functions, Acta Math. 171 (1993) 263–297

### Diophantine approximation limits non-polynomial orbits to finitely many integers

**Remember:** When φ<sup>2</sup> is not a polynomial, φ<sup>-2</sup>(∞) gives three poles, letting Siegel–Roth bound integral orbit points.

*Rules out counterexamples.* Rank \#9063. MSC 37P15 (Dynamical systems over global ground fields), 11G30, 37P05. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a rational map φ : ℙ<sup>1</sup> → ℙ<sup>1</sup> of degree d ≥ 2 over a number field K and a finite set of places S, an S-integral point in an orbit 𝒪\_φ(P) is an iterate φ<sup>n</sup>(P) whose denominator is divisible only by primes in S.

**Problem.** Silverman's integral-points theorem (dynamical Siegel's theorem): unless φ<sup>2</sup> is a polynomial (so ∞ is totally ramified), every forward orbit 𝒪\_φ(P) contains only finitely many S-integral points.

**How the definition helps.** Whenever φ<sup>2</sup> is not a polynomial, the backward preimage φ<sup>-2</sup>(∞) contains at least two finite points alongside ∞ (three points at infinity on an affine curve, just as in Siegel's theorem) (our own). If φ<sup>n</sup>(P) stayed S-integral infinitely often, φ<sup>n−2</sup>(P) would approximate the finite poles too closely in height, contradicting Roth's theorem (our own).

**Wikipedia:** [Siegel's theorem on integral points](https://en.wikipedia.org/wiki/Siegel%27s_theorem_on_integral_points). It says: “In mathematics, Siegel's theorem on integral points states that a smooth algebraic curve of genus greater than zero, defined over a number field, has only finitely many integral points. More generally, the same conclusion holds for an affine curve of genus zero with at least three points at infinity.”

**Sources:**

- J. H. Silverman, Integer points, Diophantine approximation, and iteration of rational maps, Duke Math. J. 71 (1993) 793–829
- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)

### Lattès projections turn elliptic torsion bounds into uniform preperiodic finiteness

**Remember:** Quotienting \[m\] on an elliptic curve by ±1 turns torsion points into preperiodic points of a degree-m<sup>2</sup> Lattès map.

*Makes the theorem clean to state or prove.* Rank \#8319. MSC 37P35 (Arithmetic properties of periodic points), 11G05, 37P15. arXiv math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given an elliptic curve E over a number field K and the quotient x : E → E/{±1} ≅ ℙ<sup>1</sup>, the duplication map \[2\] descends to a degree-4 rational Lattès map φ<sub>E</sub> on ℙ<sup>1</sup> whose preperiodic points are exactly the x-coordinates of torsion points E<sub>tors</sub>.

**Problem.** Mazur–Merel torsion theorem and Morton–Silverman conjecture: for elliptic curves over a number field K of degree D, the size of E(K)<sub>tors</sub> is uniformly bounded depending only on D (and ≤ 16 over ℚ), motivating the Morton–Silverman uniform boundedness conjecture for preperiodic points of all degree-d maps on ℙ<sup>N</sup>(K).

**How the definition helps.** Since x(\[2\]P) = φ<sub>E</sub>(x(P)), a point x(P) has a finite φ<sub>E</sub>-orbit if and only if P has finite order in E(K̄), making elliptic torsion a literal special case of rational preperiodic points (our own). Thus Merel's uniform torsion bound proves the Morton–Silverman bound for all elliptic Lattès maps simultaneously (our own).

**Wikipedia:** [Torsion conjecture](https://en.wikipedia.org/wiki/Torsion_conjecture). It says: “the torsion conjecture or uniform boundedness conjecture for torsion points for abelian varieties states that the order of the torsion group of an abelian variety over a number field can be bounded in terms of the dimension of the variety and the number field. ... The torsion conjecture has been completely resolved in the case of elliptic curves.”

**Sources:**

- P. Morton and J. H. Silverman, Rational periodic points of rational functions, Int. Math. Res. Not. 1994 (1994) 97–110
- L. Merel, Bornes pour la torsion des courbes elliptiques sur les corps de nombres, Invent. Math. 124 (1996) 437–449

### Call–Silverman canonical heights vanish precisely on preperiodic points

**Remember:** Tate's limit ĥ(P) = lim h(φⁿ(P))/dⁿ obeys ĥ(φ(P)) = d ĥ(P), making preperiodic points the height-zero locus.

*True by definition.* Rank \#3610. MSC 37P30 (Height functions; Green functions; invariant measures in arithmetic and non-Archimedean dynamical systems), 37P35, 11G50. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a degree-d ≥ 2 morphism φ : ℙᴺ → ℙᴺ over a number field K and the logarithmic Weil height h, the Call–Silverman canonical height is the Tate limit ĥ\_φ(P) = lim<sub>n→∞</sub> h(φⁿ(P))/dⁿ.

**Problem.** The canonical height satisfies ĥ\_φ(φ(P)) = d ĥ\_φ(P) and \|ĥ\_φ − h\| ≤ C; hence ĥ\_φ(P) = 0 if and only if P is preperiodic, yielding Northcott's theorem that φ has only finitely many K-rational preperiodic points.

**How the definition helps.** Exact scaling ĥ\_φ(φⁿ(P)) = dⁿ ĥ\_φ(P) forces ĥ\_φ(P) = 0 on any finite orbit (our own). Conversely, ĥ\_φ(P) = 0 keeps h(φⁿ(P)) ≤ C bounded along the entire orbit, and since only finitely many K-rational points have bounded Weil height, the orbit must be finite and the set of all K-rational preperiodic points is finite (our own).

**Wikipedia:** [Néron–Tate height](https://en.wikipedia.org/wiki/N%C3%A9ron%E2%80%93Tate_height), [Arithmetic dynamics](https://en.wikipedia.org/wiki/Arithmetic_dynamics). It says: “If V is defined over a number field and L is ample, then the canonical height is non-negative, and ĥ<sub>V,φ,L</sub>(P) = 0 ⟺ P is preperiodic for φ.”

**Sources:**

- G. S. Call and J. H. Silverman, Canonical heights on varieties with morphisms, Compositio Math. 89 (1993) 163–205
- J. H. Silverman, The Arithmetic of Dynamical Systems, GTM 241, Springer (2007)

### Two-sided Green functions give algebraic Hénon automorphisms canonical heights

**Remember:** Summing forward and backward escape heights ĥ<sup>+</sup> + ĥ<sup>−</sup> vanishes precisely on periodic orbits of Hénon maps.

*True by definition.* Rank \#8904. MSC 37P55 (Arithmetic dynamics on general algebraic varieties), 37P30, 37F99. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A generalized Hénon map H(x, y) = (y, p(y) − δx) (deg p = d ≥ 2, δ ≠ 0) is a polynomial automorphism of 𝔸<sup>2</sup> with degree-d inverse; its forward and backward canonical heights are ĥ<sup>±</sup>(P) = lim<sub>n→∞</sub> d<sup>-n</sup> h(H<sup>±n</sup>(P)), combined into ĥ<sub>H</sub>(P) = ĥ<sup>+</sup>(P) + ĥ<sup>−</sup>(P).

**Problem.** Silverman–Kawaguchi height theorem for Hénon maps: ĥ<sub>H</sub>(P) ≥ 0 satisfies ĥ<sup>+</sup>(H(P)) = d ĥ<sup>+</sup>(P) and ĥ<sup>−</sup>(H<sup>-1</sup>(P)) = d ĥ<sup>−</sup>(P), vanishes if and only if P is periodic for H, and yields Northcott finiteness of K-rational periodic points on 𝔸<sup>2</sup>.

**How the definition helps.** Unlike morphisms of ℙ<sup>2</sup>, a Hénon map fails to extend across a point at infinity, so forward height alone can vanish on unbounded backward orbits (our own). Adding the backward escape height ĥ<sup>−</sup> controls both directions simultaneously, bounding the naive Weil height h(P) ≤ C<sub>1</sub> ĥ<sub>H</sub>(P) + C<sub>2</sub> and restoring Northcott finiteness (our own).

**Wikipedia:** [Hénon map](https://en.wikipedia.org/wiki/H%C3%A9non_map). It says: “In mathematics, the Hénon map is a discrete-time dynamical system. It is one of the most studied examples of dynamical systems that exhibit chaotic behavior.”

**Sources:**

- J. H. Silverman, Geometric and arithmetic properties of the Hénon map, Math. Z. 215 (1994) 237–250
- S. Kawaguchi, Canonical height functions for affine plane automorphisms, Math. Ann. 335 (2006) 285–310

### Dynatomic polynomials factor out lower periods to form modular-like periodic curves

**Remember:** Möbius-inverting φ<sup>n</sup>(z) − z = 0 builds the dynatomic curve Y<sub>1</sub>(n), whose genus bounds rational cycles by Faltings.

*True by definition.* Rank \#10005. MSC 37P35 (Arithmetic properties of periodic points), 37P45, 14H52. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a polynomial family φ<sub>c</sub>(z) = z<sup>2</sup> + c, the n-th dynatomic polynomial is Φ<sub>n</sub>(z, c) = ∏<sub>d∣n</sub> (φ<sub>c</sub><sup>d</sup>(z) − z)<sup>μ(n/d)</sup>, defining the affine algebraic curve Y<sub>1</sub>(n) parametrizing pairs (z, c) where z has formal period n.

**Problem.** Morton–Bousch–Flynn–Poonen–Schaefer theorem: Φ<sub>n</sub>(z, c) is irreducible over ℂ for every n ≥ 1, and computing the genus and Mordell–Weil rank of the dynatomic curves Y<sub>1</sub>(4), Y<sub>1</sub>(5), Y<sub>1</sub>(6) proves that z<sup>2</sup> + c (c ∈ ℚ) has no rational periodic points of exact period 4, 5, or (conditionally) 6.

**How the definition helps.** Dividing out all proper divisors d ∣ n removes trivial lower-period components so every rational periodic orbit of exact period n gives a rational point on a single smooth irreducible curve X<sub>1</sub>(n) (our own). Once the genus of X<sub>1</sub>(n) reaches ≥ 2, Faltings's theorem and Chabauty's method rule out rational points of high period (our own).

**Wikipedia:** [Periodic points of complex quadratic mappings](https://en.wikipedia.org/wiki/Periodic_points_of_complex_quadratic_mappings). It says: “This article describes periodic points of some complex quadratic maps. ... a quadratic map is one that involves the previous value raised to the powers one and two”

**Sources:**

- P. Morton, Arithmetic properties of periodic points of quadratic maps, Acta Arith. 62 (1992) 343–372
- E. V. Flynn, B. Poonen, and E. F. Schaefer, Cycles of quadratic polynomials and rational points on a genus-2 curve, Duke Math. J. 90 (1997) 435–463

### Multiplicativity of the Gauss norm fixes the Gauss point under good-reduction maps

**Remember:** By Gauss's lemma, the disk sup norm is multiplicative, giving one invariant Berkovich point for good reduction.

*True by definition.* Rank \#3021. MSC 37P40 (Non-Archimedean Fatou and Julia sets), 37P50, 13A18. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gauss norm of a polynomial f(z) = ∑ a<sub>i</sub> z<sup>i</sup> over a non-Archimedean field K is \|f\|<sub>Gauss</sub> = max<sub>i</sub> \|a<sub>i</sub>\|, defining the distinguished Gauss point ζ<sub>G</sub> of the Berkovich projective line ℙ<sup>1</sup><sub>Berk</sub>.

**Problem.** Gauss-point characterization of good reduction: a rational map φ has good reduction if and only if the Gauss point ζ<sub>G</sub> is totally invariant (φ<sup>-1</sup>(ζ<sub>G</sub>) = {ζ<sub>G</sub>}), in which case the Berkovich Julia set collapses to the single point 𝒥<sub>Berk</sub>(φ) = {ζ<sub>G</sub>}.

**How the definition helps.** Gauss's lemma asserts that \|fg\|<sub>Gauss</sub> = \|f\|<sub>Gauss</sub> \|g\|<sub>Gauss</sub>, confirming that ζ<sub>G</sub> is a valid multiplicative seminorm (a genuine point of ℙ<sup>1</sup><sub>Berk</sub>) (our own). When φ has good reduction, its coefficients are units with degree-d reduction mod p, forcing φ<sup>\*</sup> to preserve the Gauss norm identically and concentrate all equilibrium measure at ζ<sub>G</sub> (our own).

**Wikipedia:** [Gauss's lemma (polynomials)](https://en.wikipedia.org/wiki/Gauss%27s_lemma_%28polynomials%29), [Valuation (algebra)](https://en.wikipedia.org/wiki/Valuation_%28algebra%29). It says: “In modern form, Gauss's lemma asserts that the product of two primitive polynomials is primitive.”

**Sources:**

- M. Baker and R. Rumely, Potential Theory and Dynamics on the Berkovich Projective Line, AMS Math. Surveys 159 (2010)
- R. L. Benedetto, Dynamics in One Non-Archimedean Variable, AMS GSM 198 (2019)

### Tropical valuation slopes reduce non-Archimedean dynamics to piecewise-linear maps

**Remember:** Valuations turn p-adic polynomials into piecewise-linear tropical functions whose slopes give local degrees.

*Makes the theorem clean to state or prove.* Rank \#9162. MSC 37P50 (Dynamical systems on Berkovich spaces), 14T15, 37P20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Tropicalization replaces a non-Archimedean polynomial f(z) = ∑ a<sub>i</sub> z<sup>i</sup> by the piecewise-linear concave function trop(f)(x) = min<sub>i</sub> (v(a<sub>i</sub>) + i x), with tropical addition x ⊕ y = min(x, y) and multiplication x ⊗ y = x + y.

**Problem.** Slope formula and tropicalization theorem (Baker–Payne–Rabinoff / Kiwi): along any finite skeleton of ℙ<sup>1</sup><sub>Berk</sub>, a rational map φ restricts to a continuous piecewise-linear map whose integer slopes equal the local mapping degrees, reducing Berkovich dynamics and degenerating complex families to combinatorial piecewise-linear maps.

**How the definition helps.** Away from corners where two valuation terms tie, the ultrametric norm \|f(z)\| is governed by a single dominant monomial a<sub>i</sub> z<sup>i</sup>, so −log\|f(z)\| is literally affine-linear with slope i (our own). Tracking bend loci where slopes jump recovers all roots, critical values, and entropy of degenerating families via piecewise-linear combinatorics (our own).

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “In mathematics, tropical geometry is the study of polynomials and their geometric properties when addition is replaced with minimization and multiplication is replaced with ordinary addition: x⊕y=min⁡{x,y}, x⊗y=x+y.”

**Sources:**

- D. Maclagan and B. Sturmfels, Introduction to Tropical Geometry, AMS GSM 161 (2015)
- M. Baker, S. Payne, and J. Rabinoff, Nonarchimedean geometry, tropicalization, and metrics on curves, Algebr. Geom. 3 (2016) 63–105

### p-adic exponential flows analytically interpolate iterates on indifferent disks

**Remember:** On \|z\|<sub>p</sub> &lt; p<sup>-1/(p−1)</sup>, exp<sub>p</sub>(t log<sub>p</sub>(f)) interpolates discrete p-adic iteration into a continuous ℤ<sub>p</sub>-flow.

*Makes the theorem clean to state or prove.* Rank \#10223. MSC 37P20 (Dynamical systems over non-Archimedean local ground fields), 37P10, 11S80. arXiv math.NT, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The p-adic exponential exp<sub>p</sub>(z) = ∑ z<sup>n</sup> / n! and logarithm log<sub>p</sub>(1 + z) = ∑ (−1)<sup>n−1</sup> z<sup>n</sup> / n converge on the open disk \|z\|<sub>p</sub> &lt; p<sup>-1/(p−1)</sup> (and \|z\|<sub>p</sub> &lt; 1 respectively), forming mutually inverse isometries between additive and multiplicative disks.

**Problem.** Rivera-Letelier / Poonen p-adic flow theorem: any analytic map f(z) = z + O(z<sup>2</sup>) tangent to the identity on a p-adic disk embeds into a unique 1-parameter analytic flow f<sup>t</sup>(z) for t ∈ ℤ<sub>p</sub>, proving every small indifferent fixed-point neighborhood is a Siegel disk of periodic/quasiperiodic circles.

**How the definition helps.** Because v<sub>p</sub>(n!) = (n − s<sub>p</sub>(n))/(p − 1) grows linearly in n, exp<sub>p</sub> converges on a strictly positive radius and conjugates x ↦ (1 + a)x to additive translation via exp<sub>p</sub>(t log<sub>p</sub>(1 + a)) (our own). Passing to the analytic flow t ∈ ℤ<sub>p</sub> immediately solves the dynamical Mordell–Lang problem locally at primes of good reduction (our own).

**Wikipedia:** [P-adic exponential function](https://en.wikipedia.org/wiki/P-adic_exponential_function). It says: “In mathematics, particularly p-adic analysis, the p-adic exponential function is a p-adic analogue of the usual exponential function on the complex numbers. As in the complex case, it has an inverse function, named the p-adic logarithm.”

**Sources:**

- J. Rivera-Letelier, Dynamique des fonctions rationnelles sur des corps locaux, Astérisque 287 (2003) 147–230
- J. P. Bell, D. Ghioca, and T. J. Tucker, The Dynamical Mordell–Lang Conjecture, AMS Math. Surveys 210 (2016)

### Entropy completely classifies Bernoulli shifts up to measure isomorphism

**Remember:** Bernoulli shifts are finitely determined, so equal Kolmogorov–Sinai entropy alone forces a measure-theoretic isomorphism.

*Makes the theorem clean to state or prove.* Rank \#3118. MSC 37A35 (Entropy and other invariants, isomorphism, classification in ergodic theory), 28D20. arXiv math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Bernoulli scheme is the two-sided shift on sequences of i.i.d. draws from a probability distribution p = (p<sub>1</sub>, …, p<sub>k</sub>), with Kolmogorov–Sinai entropy H(p) = −∑ p<sub>i</sub> log p<sub>i</sub>.

**Problem.** By Ornstein's isomorphism theorem, two Bernoulli shifts are measurably isomorphic if and only if they have the same Kolmogorov–Sinai entropy.

**How the definition helps.** Entropy is already an isomorphism invariant, and Ornstein's key property of finite determination means a partition close in distribution and entropy to a Bernoulli generator can be perturbed into an exact copy via Rokhlin towers (our own). Constructing the matching copies using the d-bar metric is the technical heart of the proof (our own).

**Wikipedia:** [Ornstein isomorphism theorem](https://en.wikipedia.org/wiki/Ornstein_isomorphism_theorem). It says: “It states that if two Bernoulli schemes have the same Kolmogorov entropy, then they are isomorphic.”

**Sources:**

- D. S. Ornstein, Bernoulli shifts with the same entropy are isomorphic, Adv. Math. 4 (1970)
- P. C. Shields, The Theory of Bernoulli Shifts (1973)

### Unipotent flows force homogeneous orbit closures on Lie quotients

**Remember:** Unipotent flows shear only polynomially, forcing every orbit closure and ergodic measure to be algebraic.

*Rules out counterexamples.* Rank \#3563. MSC 37A17 (Homogeneous flows), 37D40, 22E40. arXiv math.DS, math.GR. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A one-parameter subgroup {uₜ} of a Lie group G is unipotent if Ad(uₜ) − I is nilpotent (equivalently, all eigenvalues of Ad(uₜ) equal 1). It acts by right translation on a finite-volume homogeneous quotient Γ∖G by a lattice Γ.

**Problem.** Ratner's orbit-closure and measure-classification theorems: every ergodic {uₜ}-invariant probability measure on Γ∖G is algebraic (Haar measure on a closed orbit xS), and every orbit closure cl(x{uₜ}) is a closed homogeneous submanifold xS.

**How the definition helps.** Unlike diagonal geodesic flows, which admit fractal Cantor orbit closures via exponential divergence, unipotent flows shear nearby orbits only polynomially in t (our own). That slow polynomial drift locks transverse deviations into invariant subgroups, ruling out fractal closures and resolving the Oppenheim conjecture (our own).

**Wikipedia:** [Ratner's theorems](https://en.wikipedia.org/wiki/Ratner%27s_theorems). It says: “Let G be a Lie group, Γ a lattice in G, and uₜ a one-parameter subgroup of G consisting of unipotent elements, with the associated flow φₜ on Γ∖G. Then the closure of every orbit {xuₜ} of φₜ is homogeneous.”

**Sources:**

- M. Ratner, On Raghunathan's measure conjecture, Ann. of Math. 134 (1991) 545–607
- M. Ratner, Raghunathan's topological conjecture and distributions of unipotent flows, Duke Math. J. 63 (1991) 235–280

### Furstenberg correspondence turns positive-density sets into ergodic recurrence

**Remember:** A shift-invariant limit measure on the indicator of E ⊂ ℤ turns arithmetic progressions into multiple recurrence.

*Makes the theorem clean to state or prove.* Rank \#3327. MSC 37A44 (Relations between ergodic theory and number theory), 37A25, 11B25. arXiv math.DS, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Given a set E ⊂ ℤ of positive upper Banach density d\*(E) &gt; 0, Furstenberg's correspondence builds a probability-preserving shift (X, μ, T) on the orbit closure of 1<sub>E</sub> ∈ {0, 1}<sup>ℤ</sup> and a cylinder A = {x : x(0) = 1} with μ(A) = d\*(E) and μ(A ∩ T⁻ⁿ¹A ∩ ⋯ ∩ T⁻ⁿᵏA) ≤ d\*(E ∩ (E − n₁) ∩ ⋯ ∩ (E − nₖ)).

**Problem.** Furstenberg's multiple recurrence theorem (μ(A ∩ T⁻ⁿA ∩ ⋯ ∩ T⁻⁽ᵏ⁻¹⁾ⁿA) &gt; 0 for some n ≥ 1) immediately implies Szemerédi's theorem that every positive-density subset of ℤ contains arbitrarily long arithmetic progressions.

**How the definition helps.** By passing to a weak-\* limit of shifted point masses along density-witnessing intervals, combinatorial pattern counts become measure intersections (our own). Positive multiple recurrence then forces d\*(E ∩ (E − n) ∩ ⋯ ∩ (E − (k − 1)n)) &gt; 0, producing a k-term arithmetic progression at once (our own).

**Wikipedia:** [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification), [Ergodic Ramsey theory](https://en.wikipedia.org/wiki/Ergodic_Ramsey_theory). It says: “This principle allows problems involving sets of positive density in the integers to be translated into problems involving measure-preserving systems.”

**Sources:**

- H. Furstenberg, Ergodic behavior of diagonal measures and a theorem of Szemerédi on arithmetic progressions, J. Analyse Math. 31 (1977) 204–256
- H. Furstenberg, Recurrence in Ergodic Theory and Combinatorial Number Theory (1981)

### Noncommutative tori encode irrational rotations as simple C\*-algebras

**Remember:** The universal C\*-algebra with VU = e<sup>2πiθ</sup>UV replaces a singular orbit quotient by a simple algebra with unique trace.

*Makes the theorem clean to state or prove.* Rank \#8488. MSC 37A55 (Dynamical systems and the theory of C<sup>\*-algebras</sup>), 46L55. arXiv math.DS, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For irrational θ, the noncommutative torus (irrational rotation C\*-algebra) A\_θ is the universal C\*-algebra generated by two unitaries U and V satisfying VU = e<sup>−2πiθ</sup>UV, realizing the crossed product C(S¹) ⋊\_θ ℤ.

**Problem.** For every irrational θ, the C\*-algebra A\_θ is simple and admits a unique tracial state, reflecting the minimality and unique ergodicity of the underlying irrational rotation on S¹.

**How the definition helps.** Replacing the indiscrete topological orbit space S¹/ℤ by the covariance relation VU = e<sup>−2πiθ</sup>UV keeps all dynamical information inside an operator algebra where minimality translates to simplicity and invariant measures to traces (our own). Rieffel's classification by K<sub>0</sub>-projections computes the exact isomorphism classes of A\_θ (our own).

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “Universal property: A\_θ can be defined (up to isomorphism) as the universal C\*-algebra generated by two unitary elements U and V satisfying the relation VU = e<sup>2π i θ</sup>UV.”

**Sources:**

- M. A. Rieffel, C\*-algebras associated with irrational rotations, Pacific J. Math. 93 (1981)
- K. R. Davidson, C\*-Algebras by Example (1996)

### KMS boundary analyticity characterizes thermal equilibrium in C\*-dynamics

**Remember:** A β-KMS state makes ⟨α<sub>z</sub>(A)B⟩ analytic on a strip with shifted boundary ⟨Bα<sub>t+iβ</sub>(A)⟩, defining infinite-volume equilibrium.

*Makes the theorem clean to state or prove.* Rank \#8090. MSC 37A55 (Dynamical systems and the theory of C<sup>\*-algebras</sup>), 46L55, 82B10. arXiv math.DS, math.OA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a one-parameter automorphism group α<sub>t</sub> on a C\*-algebra, a state ω satisfies the Kubo–Martin–Schwinger (KMS) condition at inverse temperature β if for every A, B there is a function analytic on the strip 0 &lt; Im z &lt; β linking ω(A α<sub>t</sub>(B)) on one edge to ω(α<sub>t</sub>(B) A) shifted by iβ on the other.

**Problem.** In finite dimensions the unique β-KMS state is the Gibbs density matrix e<sup>−βH</sup>/Tr(e<sup>−βH</sup>), while for infinite C\*-dynamical systems KMS states remain well-defined even without a trace-class Hamiltonian and form a Choquet simplex whose non-uniqueness signals phase transitions.

**How the definition helps.** Encoding cyclicity of the trace inside complex-strip analyticity eliminates the divergent partition function Z(β) = Tr(e<sup>−βH</sup>) completely, making infinite-volume quantum equilibrium directly statable (our own). Existence and phase-transition structure then follow from weak-\* compactness and Tomita–Takesaki modular theory (our own).

**Wikipedia:** [KMS state](https://en.wikipedia.org/wiki/KMS_state). It says: “However, we can still define a KMS state as any state satisfying ⟨α\_τ<sup>μ</sup>(A)B⟩ = ⟨Bα<sub>τ+iβ</sub><sup>μ</sup>(A)⟩ with ⟨α<sub>z</sub><sup>μ</sup>(A)B⟩ and ⟨Bα<sub>z</sub><sup>μ</sup>(A)⟩ being analytic functions of z within their domain strips.”

**Sources:**

- R. Haag, N. M. Hugenholtz, and M. Winnink, On the equilibrium states in quantum statistical mechanics, Comm. Math. Phys. 5 (1967)
- O. Bratteli and D. W. Robinson, Operator Algebras and Quantum Statistical Mechanics 2 (1997)

### Rajchman spectral measures characterize strong mixing by Fourier decay

**Remember:** A Rajchman measure has Fourier coefficients vanishing at infinity, which is the exact spectral definition of strong mixing.

*True by definition.* Rank \#13071. MSC 37A46 (Relations between ergodic theory and harmonic analysis), 37A25, 42A38. arXiv math.DS, math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A finite Borel measure μ on the circle 𝕋 is a Rajchman measure if its Fourier–Stieltjes coefficients μ̂(n) converge to 0 as \|n\| → ∞.

**Problem.** A measure-preserving transformation T is strongly mixing if and only if the spectral measure σ<sub>f</sub> of every mean-zero L² function f is a Rajchman measure.

**How the definition helps.** Because σ<sub>f</sub> has Fourier coefficients ⟨Uⁿf, f⟩, the condition ⟨Uⁿf, f⟩ → 0 is literally the Rajchman property; polarization then gives ⟨Uⁿf, g⟩ → 0 for all f, g ∈ L²<sub>0</sub> (our own). Distinguishing singular Rajchman measures from absolutely continuous ones (Riemann–Lebesgue) reveals subtle mixing systems with singular spectrum (our own).

**Wikipedia:** [Rajchman measure](https://en.wikipedia.org/wiki/Rajchman_measure). It says: “In mathematics, a Rajchman measure, studied by Rajchman (1928), is a regular Borel measure on a locally compact group such as the circle, whose Fourier transform vanishes at infinity.”

**Sources:**

- R. Lyons, Seventy years of Rajchman measures, J. Fourier Anal. Appl. (1995)

### Allocations extend Kac's return-time lemma to actions of any countable group

**Remember:** A measurable allocation moves each point into A by one group step, so fiber sizes integrate to 1 without time order.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13137. MSC 37A15 (General groups of measure-preserving transformations and dynamical systems), 37A30. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An allocation into a set A chooses, measurably for almost every point x, a group element that moves x into A. The fiber of a point of A is the set of points moved to it, and its size replaces the return time of Kac’s lemma.

**Problem.** Let a countable group act on a probability space and preserve the measure, and let almost every orbit meet a set A. Then for any allocation into A, the fiber sizes integrate to one over A.

**How the definition helps.** Split the space by which group element the allocation uses; each piece moves into A without changing its measure (our own). Integrating the fiber size over A adds up the measures of all pieces, which is the measure of the whole space, one. No order on the group is needed, unlike for first return times.

**Paper or page:** [Kac's Lemma and countable generators for actions of countable groups](https://arxiv.org/abs/2410.18488v2), [Kac's Lemma and countable generators for actions of countable groups](https://arxiv.org/abs/2410.18488v2). It says: “Using this notion, we formulate and prove generalization of Kac's lemma for an action of a general countable group, and another generalization that applies to probability preserving equivalence relations.”

**Sources:**

- [Tom Meyerovitch, Benjamin Weiss, Kac's Lemma and countable generators for actions of countable groups, arXiv:2410.18488 (2025)](https://arxiv.org/abs/2410.18488v2)

### Bowen's Carathéodory entropy respects countable unions

**Remember:** Scoring variable-length Bowen balls by exp(−sn) turns entropy into a Hausdorff-like outer measure over unions.

*Rules out counterexamples.* Rank \#12638. MSC 37B40 (Topological entropy). arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Bowen ball of length n and radius r about x contains the points y with d(fⁱx, fⁱy) &lt; r for all i &lt; n. With cost exp(−sn) per ball, s(r) is the infimum of the s at which covers of the set by long balls can cost arbitrarily little. The Bowen entropy of the set is the limit of s(r) as r decreases to zero.

**Problem.** For a homeomorphism of a compact metric space, the Bowen entropy of a countable union equals the supremum of its members’ Bowen entropies.

**How the definition helps.** For s above all the members’ entropies and fixed r and minimum ball length N, cover the j-th member at total cost below ε/2ʲ. The joined cover is countable and costs below ε (our own). Monotonicity under inclusion gives the reverse inequality. Counting with one fixed length fails this test, because the countably many periodic points of the full binary shift already show every word.

**Paper or page:** [Entropy properties of mostly expanding partially hyperbolic diffeomorphisms](https://arxiv.org/abs/2401.12465v1). It says: “hₜₒₚ(f,Y) = supₙ hₜₒₚ(f,Yₙ), where Y = ⋃ₙ∈ℕ Yₙ ⊂ X.”

**Sources:**

- [Rufus Bowen, Topological entropy for noncompact sets (1973)](https://doi.org/10.1090/S0002-9947-1973-0338317-X)

### Følner pattern counts make subshift entropy additive on products

**Remember:** Counting allowed patterns on Følner windows multiplies on products, so logarithms make subshift entropy additive.

*True by definition.* Rank \#13079. MSC 37B40 (Topological entropy), 37B10. arXiv math.DS. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** The entropy of a subshift, a closed translation-invariant set of configurations over a finite alphabet, measures how fast its allowed patterns grow. Take finite windows F that each fixed translation barely moves (Følner sets). The entropy is the limit of log(number of allowed patterns on F) divided by \|F\|.

**Problem.** For two subshifts over the same countable amenable group, the topological entropy of their product is the sum of their entropies.

**How the definition helps.** The allowed patterns of the product on a window are exactly the pairs of allowed patterns, so the counts multiply (our own). Logarithms turn the product into a sum, and the limit keeps it. The substantive theorem is that this count-based limit equals topological entropy defined with open covers.

**Paper or page:** [An embedding theorem for subshifts over amenable groups with the comparison property](https://arxiv.org/abs/2211.00215v2). It says: “Let X and T be subshifts. Then h(X × T) = h(X) + h(T).”

**Sources:**

- [Robert Bland, An embedding theorem for subshifts over amenable groups with the comparison property, Lemma 2.20](https://doi.org/10.1017/etds.2024.21)

### Pisot inflation eigenvalues force pure-point diffraction in aperiodic tilings

**Remember:** A Pisot number α &gt; 1 has all conjugates inside the unit disk, so αⁿ nears integers exponentially.

*Rules out counterexamples.* Rank \#12806. MSC 37B52 (Tiling dynamics), 11R06, 52C23. arXiv math.DS, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Pisot–Vijayaraghavan (PV) number is a real algebraic integer α &gt; 1 all of whose other Galois conjugates have absolute value strictly less than 1.

**Problem.** For a Pisot number α, the distance from αⁿ to the nearest integer decays exponentially, and in 1D substitution tiling dynamics a non-Pisot stretching factor obstructs nontrivial continuous eigenvalues (hence pure-point diffraction).

**How the definition helps.** Because the trace of αⁿ over ℚ is an integer and all other conjugates vanish exponentially as n → ∞, αⁿ sits exponentially close to ℤ, making exponential phases e<sup>2πikαⁿ</sup> converge so dynamical eigenvalues survive (our own). Whether every irreducible unimodular Pisot substitution has pure discrete spectrum is the famous Pisot substitution conjecture (our own).

**Wikipedia:** [Pisot–Vijayaraghavan number](https://en.wikipedia.org/wiki/Pisot%E2%80%93Vijayaraghavan_number). It says: “In mathematics, a Pisot–Vijayaraghavan number (or Pisot number or PV number) is a real algebraic integer greater than 1, all of whose Galois conjugates are less than 1 in absolute value.”

**Sources:**

- B. Solomyak, Dynamics of self-similar tilings, Ergodic Theory Dynam. Systems 17 (1997)
- M. Baake and U. Grimm, Aperiodic Order Vol. 1 (2013)

### Sofic approximations extend surjunctivity to amenable and residually finite groups

**Remember:** Approximating a group by almost-free finite permutations lets a count prove injective cellular automata are onto.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11526. MSC 37B15 (Dynamical aspects of cellular automata), 20E26, 20F65. arXiv math.GR, math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A group G is sofic if for every finite set F ⊂ G and every ε &gt; 0 there are a finite set V and a map σ from G to the permutations of V that is almost a free action on F: for g, h in F, σ(gh)v = σ(g)σ(h)v for all but at most ε\|V\| points v, and for g ≠ e in F, σ(g)v ≠ v for all but at most ε\|V\| points v. A cellular automaton over G is a continuous map from A<sup>G</sup> to itself, for a finite alphabet A, that commutes with the shift action of G, and G is surjunctive if every injective cellular automaton over G is surjective.

**Problem.** Gromov's theorem: every sofic group is surjunctive. Amenable groups and residually finite groups are sofic, so both classes are surjunctive.

**How the definition helps.** Følner sets with the translation action, and finite quotients acting on themselves, give such finite models, so both classes fall under the one definition (our own). If an injective automaton were not surjective, its image would miss some finite pattern. On a finite model V the automaton would still be almost injective on the colourings of V, yet its image would avoid that pattern near most points, which leaves too few colourings (our own). The work went into this counting estimate, which needs only the almost-action that the definition provides.

**Wikipedia:** [Sofic group](https://en.wikipedia.org/wiki/Sofic_group), [Surjunctive group](https://en.wikipedia.org/wiki/Surjunctive_group). It says: “They were introduced by Gromov as a common generalization of amenable and residually finite groups.”

**Sources:**

- [M. Gromov, Endomorphisms of symbolic algebraic varieties, Journal of the European Mathematical Society 1 (1999), 109–197](https://doi.org/10.1007/pl00011162)

### A safe symbol makes a multidimensional shift of finite type an absolute retract

**Remember:** A safe symbol may overwrite any forbidden window safely, giving a local sliding retraction from any larger subshift.

*True by definition. Confidence: medium.* Rank \#13319. MSC 37B51 (Multidimensional shifts of finite type), 37B10. arXiv math.DS. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A safe symbol s of a subshift Y is a symbol that may overwrite any set of sites of a configuration in Y, and the result stays in Y. Here Y is a shift of finite type: forbidding finitely many patterns defines it, so one finite window checks membership.

**Problem.** Over a countable group, a shift of finite type Y with a safe symbol is an absolute retract. That is, every subshift containing Y maps onto Y by a continuous shift-commuting map that fixes each point of Y.

**How the definition helps.** Overwrite with s every site lying in a window whose pattern does not occur in Y (our own). A bad window becomes all s, and a good window becomes a good pattern with some sites set to s, so both occur in Y by safety. The rule is local, commutes with shifts and fixes Y, so it is the required retraction.

**Paper or page:** [An embedding theorem for multidimensional subshifts](https://arxiv.org/abs/2312.05650v5). It says: “with a safe symbol is an absolute retract for the class of subshifts, and in particular has the map extension property.”

**Sources:**

- [Tom Meyerovitch, An embedding theorem for multidimensional subshifts, Ergodic Theory Dynam. Systems 45 (2025) 1870–1914, arXiv:2312.05650](https://arxiv.org/abs/2312.05650v5)

### The Furstenberg boundary turns C\*-simplicity into a freeness condition

**Remember:** The universal strongly proximal Γ-boundary reduces C\*-simplicity of Γ to freeness of its boundary action.

*Makes the theorem clean to state or prove.* Rank \#12945. MSC 37B05 (Dynamical systems involving transformations and group actions with special properties (minimality, distality, proximality, expansivity, etc.)), 46L55, 46L05. arXiv math.OA, math.DS. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Furstenberg boundary of a discrete group Γ is the universal Γ-boundary: a Γ-boundary that maps continuously and equivariantly onto every other. A Γ-boundary is a compact Hausdorff Γ-space with dense orbits in which the weak-\* orbit closure of every probability measure contains a point mass.

**Problem.** A discrete group Γ is C\*-simple exactly when no nonidentity element fixes a nonempty open set of its Furstenberg boundary pointwise. C\*-simple means that the reduced group C\*-algebra has no closed two-sided ideals except zero and itself.

**How the definition helps.** Universality picks one action of Γ on which to test for fixed open sets (our own). The theorem of Kalantar and Kennedy says that C\*-simplicity is this condition, called topological freeness, on the Furstenberg boundary.

**Paper or page:** [Simplicity of crossed products of the actions of totally disconnected locally compact groups on their boundaries](https://arxiv.org/abs/2312.15754). It says: “(i) The reduced group C\*-algebra C\*λ(Γ) of Γ is simple. (ii) The reduced crossed product C(∂FΓ) ⋊ᵣ Γ is simple. (iii) The action Γ ↷ ∂FΓ is free.”

**Sources:**

- [Ryoya Arimoto, Simplicity of crossed products of the actions of totally disconnected locally compact groups on their boundaries, J. Funct. Anal. 288.3 (2025), 110732, arXiv:2312.15754](https://arxiv.org/abs/2312.15754)
- [Mehrdad Kalantar, Matthew Kennedy, Boundaries of reduced C\*-algebras of discrete groups, J. Reine Angew. Math. (2017)](https://doi.org/10.1515/crelle-2014-0111)
- [Emmanuel Breuillard, Mehrdad Kalantar, Matthew Kennedy, Narutaka Ozawa, C\*-simplicity and the unique trace property for discrete groups, Publ. Math. IHÉS (2017)](https://doi.org/10.1007/s10240-017-0091-2)

### The map extension property extends Krieger's embedding theorem to abelian groups

**Remember:** Requiring partial equivariant maps to extend whenever stabilizers allow isolates the exact targets for embedding.

*Makes the theorem clean to state or prove.* Rank \#13376. MSC 37B51 (Multidimensional shifts of finite type), 37B10. arXiv math.DS. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A subshift Y has the map extension property if partial maps into Y always extend. Take any subshift X in which each point x has some y in Y fixed by every group element that fixes x. Then every continuous shift-commuting map from a closed invariant subset of X into Y extends to such a map on all of X.

**Problem.** A subshift over ℤ has the map extension property exactly when it is a topologically mixing shift of finite type. So the paper's embedding theorem over countable abelian groups, with targets that have this property, contains Krieger's embedding theorem.

**How the definition helps.** Over ℤ the property is exactly Krieger's target condition, so the embedding theorem over abelian groups specializes to Krieger's. The stabilizer condition is needed because a periodic point can map only to a point with at least the same periods (our own).

**Paper or page:** [An embedding theorem for multidimensional subshifts](https://arxiv.org/abs/2312.05650v5). It says: “A ℤ-subshift has the map extension property if and only if it is a topologically mixing subshift of finite type.”

**Sources:**

- [Tom Meyerovitch, An embedding theorem for multidimensional subshifts, Ergodic Theory Dynam. Systems 45 (2025) 1870–1914, arXiv:2312.05650](https://arxiv.org/abs/2312.05650v5)

### Presentation determinants give algebraic entropy

**Remember:** Localizing a torsion Laurent module at primes gives a characteristic element whose Mahler measure equals entropy.

*Makes the theorem clean to state or prove.* Rank \#13299. MSC 37B40 (Topological entropy), 11R06. arXiv math.DS, math.NT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let R be the integer Laurent polynomial ring in d variables and M a finitely generated torsion R-module. The characteristic element of M is the product, over the irreducibles p, of p to the power ℓₚ, taken up to a signed monomial. Here ℓₚ is the length of M after inverting every element outside the ideal (p).

**Problem.** Let A be a square matrix over R with nonzero determinant, and let the variables act on the character group of Rⁿ/ARⁿ. This action has entropy equal to the logarithmic Mahler measure of det A, the mean of log\|det A\| over the unit torus.

**How the definition helps.** Entropy adds along exact sequences, and only principal prime pieces R/(p) contribute, each with the logarithmic Mahler measure of p. So the entropy is the logarithmic Mahler measure of the characteristic element, since ℓₚ counts the pieces R/(p). Smith normal form over the localization at (p) shows that ℓₚ is the exponent of p in det A, so the characteristic element of Rⁿ/ARⁿ is det A (our own).

**Wikipedia:** [Mahler measure](https://en.wikipedia.org/wiki/Mahler_measure). It says: “the entropy of the action is expressed as a sum of logarithmic Mahler measures over the generators of the principal associated prime ideals of the module.”

**Sources:**

- [Lind, Schmidt and Ward, Mahler measure and entropy for commuting automorphisms of compact groups](https://doi.org/10.1007/BF01231517)

### Pesin's entropy formula equates smooth metric entropy to positive Lyapunov sums

**Remember:** For smooth or SRB measures of C² diffeomorphisms, metric entropy equals the integral of positive exponents.

*Makes the theorem clean to state or prove.* Rank \#7514. MSC 37C40 (Smooth ergodic theory, invariant measures for smooth dynamical systems), 37D25. arXiv math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a C² diffeomorphism f of a compact Riemannian manifold M with invariant probability μ, the sum of positive Lyapunov exponents at x is ∑<sub>λ<sub>i</sub>(x) &gt; 0</sub> χ<sub>i</sub>(x) λ<sub>i</sub>(x), measuring total unstable volume expansion.

**Problem.** Ruelle's inequality bounds h\_μ(f) ≤ ∫ ∑<sub>λ<sub>i</sub> &gt; 0</sub> χ<sub>i</sub> λ<sub>i</sub> dμ for every invariant measure, and Pesin's entropy formula proves exact equality whenever μ is smooth (or more generally an SRB measure with smooth unstable conditionals).

**How the definition helps.** Entropy measures how fast orbits separate into distinct balls, while positive Lyapunov exponents measure infinitesimal stretching; when conditional measures along unstable leaves are smooth, volume growth matches information growth with zero loss (our own). Establishing measurable unstable foliations and absolute continuity under C² regularity is Pesin's theorem (our own).

**Wikipedia:** [Pesin Entropy Formula](https://en.wikipedia.org/wiki/Pesin_Entropy_Formula). It says: “It equates the Kolmogorov-Sinai (measure-theoretic) entropy of a smooth, chaotic dynamical system to the sum of its positive Lyapunov exponents, integrated over the space.”

**Sources:**

- Ya. B. Pesin, Characteristic Lyapunov exponents and smooth ergodic theory, Russian Math. Surveys 32 (1977)
- F. Ledrappier and L.-S. Young, The metric entropy of diffeomorphisms I &amp; II, Ann. of Math. 122 (1985)

### Pugh's C¹ closing lemma turns any nonwandering point into a periodic orbit

**Remember:** C¹-small perturbations close any nonwandering return into a periodic orbit, making cycles dense in Ω.

*Makes the theorem clean to state or prove.* Rank \#8603. MSC 37C20 (Generic properties, structural stability of dynamical systems), 37C25. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A diffeomorphism or flow satisfies the C<sup>r</sup> closing property if for every nonwandering point x there is an arbitrarily C<sup>r-close</sup> system for which x is periodic.

**Problem.** By Pugh's C¹ closing lemma, any nonwandering point of a C¹ diffeomorphism or flow on a compact manifold can be made periodic by an arbitrarily C¹-small perturbation; hence C¹-generic diffeomorphisms have periodic points dense in Ω(f).

**How the definition helps.** Working in the C¹ topology lets tiny localized linear shears redirect a returning trajectory onto its starting point in a finite number of steps without blowing up first derivatives (our own). Selecting a non-interfering sequence of return segments is Pugh's delicate linear-algebraic construction; the C² closing lemma remains a famous open problem (our own).

**Wikipedia:** [Pugh's closing lemma](https://en.wikipedia.org/wiki/Pugh%27s_closing_lemma). It says: “Broadly, the lemma states that any point that is "nonwandering" within a system can be turned into a periodic (or repeating) point by making a very small, carefully chosen change to the system's rules.”

**Sources:**

- C. C. Pugh, The closing lemma, Amer. J. Math. 89 (1967)
- C. C. Pugh and C. Robinson, The C¹ closing lemma, including Hamiltonians, Ergodic Theory Dynam. Systems 3 (1983)

### Higher-rank lattice rigidity forbids smooth actions on low-dimensional manifolds

**Remember:** Higher-rank lattices lack low-dimensional linear representations, forcing smooth actions to factor finitely.

*Rules out counterexamples.* Rank \#10027. MSC 37C85 (Dynamics induced by group actions other than ℤ and ℝ, and ℂ), 22E40, 37D25. arXiv math.DS, math.GR. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A higher-rank lattice is a discrete subgroup Γ of finite covolume in a semisimple Lie group G of real rank at least 2 (such as SL(n, ℤ) in SL(n, ℝ) for n ≥ 3). A smooth action is a homomorphism Γ → Diff(M).

**Problem.** By Zimmer's conjecture (proved by Brown–Fisher–Hurtado for cocompact and SL(n, ℤ) lattices), every volume-preserving C² action of SL(n, ℤ) on a compact manifold of dimension less than n − 1 has finite image.

**How the definition helps.** Zimmer's cocycle superrigidity theorem forces the derivative cocycle of a smooth action to look like a finite-dimensional linear representation of G, which must be trivial below the minimal representation dimension (our own). Upgrading measurable cocycle triviality to zero Lyapunov exponents and an invariant Riemannian metric uses invariance principles and Kazhdan's property (T) (our own).

**Wikipedia:** [Zimmer's conjecture](https://en.wikipedia.org/wiki/Zimmer%27s_conjecture). It says: “The conjecture states that there can exist symmetries (specifically higher-rank lattices) in a higher dimension that cannot exist in lower dimensions.”

**Sources:**

- A. Brown, D. Fisher, and S. Hurtado, Zimmer's conjecture: subexponential growth, measure rigidity, and strong property (T), Ann. of Math. 196 (2022)

### The Ruelle zeta function links weighted periodic orbits to transfer-operator poles

**Remember:** Weighting periodic orbits by matrix cocycle traces generalizes Artin–Mazur so poles expose transfer-operator eigenvalues.

*Makes the theorem clean to state or prove.* Rank \#7936. MSC 37C30 (Functional analytic techniques in dynamical systems; zeta functions, (Ruelle-Frobenius) transfer operators, etc.), 37D35. arXiv math.DS. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Given a map f with finite Fix(fᵐ) and a matrix weight φ, the Ruelle zeta function is ζ(z) = exp(∑<sub>m≥1</sub> (zᵐ/m) ∑<sub>x ∈ Fix(fᵐ)</sub> Tr(∏<sub>k=0</sub><sup>m−1</sup> φ(fᵏ(x)))), reducing to the Artin–Mazur zeta function when φ ≡ 1.

**Problem.** For Axiom A and uniformly expanding maps with Hölder weights, the Ruelle zeta function extends meromorphically beyond its disk of convergence, with poles determined by the isolated eigenvalues (Ruelle resonances) of the weighted transfer operator.

**How the definition helps.** Inserting the weight φ(x) (such as \|det Df\|⁻¹ or e<sup>ψ(x)</sup>) into the orbit trace series lets the zeta function encode thermodynamic pressure and decay of correlations alongside orbit counts (our own). Proving meromorphic extension requires showing the transfer operator is quasi-compact or nuclear on anisotropic Banach spaces (our own).

**Wikipedia:** [Ruelle zeta function](https://en.wikipedia.org/wiki/Ruelle_zeta_function). It says: “In the special case d = 1, φ = 1, we have ζ(z) = exp(∑<sub>m≥1</sub> (zᵐ/m) \|Fix(fᵐ)\|) which is the Artin–Mazur zeta function.”

**Sources:**

- D. Ruelle, Zeta-functions for expanding maps and Anosov flows, Invent. Math. 34 (1976)
- V. Baladi, Positive Transfer Operators and Decay of Correlations (2000)

### Isomorphic equivariant vector fields share the same stable relative equilibria

**Remember:** Equivariant fields differing only along group orbits induce the exact same flow on M/G, preserving orbital stability.

*Makes the theorem clean to state or prove.* Rank \#13357. MSC 37C81 (Equivariant dynamical systems), 37C75. arXiv math.DS. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Two equivariant vector fields X and Y are isomorphic if they differ only by motion along group orbits. Precisely, Y(x) − X(x) is the velocity at t = 0 of exp(tψ(x))x, for a smooth map ψ to the Lie algebra with ψ(gx) = Ad(g)ψ(x).

**Problem.** Under a proper Lie group action, isomorphic equivariant vector fields have the same stable relative equilibria, points whose trajectories stay in their group orbits. Stable means that nearby trajectories stay near the group orbit.

**How the definition helps.** The fields differ only along group orbits, so they induce the same flow on the orbit space M/G. Stability of a relative equilibrium depends only on this orbit-space flow (our own).

**Paper or page:** [Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields](https://arxiv.org/abs/1707.02828v4), [Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields](https://arxiv.org/abs/1707.02828v4). It says: “and induce the same abstract flow on the orbit space M/G.”

**Sources:**

- [Stefan Klajbor-Goderich, Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields, arXiv:1707.02828 (2018)](https://arxiv.org/abs/1707.02828v4)

### Pesin theory builds smooth invariant manifolds from nonzero Lyapunov exponents

**Remember:** Allowing hyperbolicity constants to vary along orbits builds smooth invariant manifolds for nonzero exponents.

*Makes the theorem clean to state or prove.* Rank \#5968. MSC 37D25 (Nonuniformly hyperbolic systems (Lyapunov exponents, Pesin theory, etc.)), 37D10. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An invariant measure μ of a C<sup>1+α</sup> diffeomorphism is hyperbolic (nonuniformly hyperbolic) if all its Lyapunov exponents are nonzero almost everywhere, allowing contraction constants and cone sizes to vary slowly along each orbit (Pesin blocks).

**Problem.** By Pesin's stable manifold theorem, at μ-almost every point of a hyperbolic measure there exist smooth local stable and unstable manifolds tangent to the Oseledets subspaces, and their holonomies are absolutely continuous.

**How the definition helps.** Relaxing uniform constants C, λ to tempered functions C\_ε(x) growing subexponentially along orbits lets the classical graph-transform proof run on nested compact Pesin blocks whose union has full measure (our own). Proving absolute continuity of Pesin holonomies is the key engine behind Pesin's entropy formula and Katok's horseshoe theorem (our own).

**Wikipedia:** [Yakov Pesin](https://en.wikipedia.org/wiki/Yakov_Pesin). It says: “Pesin's greatest contribution to dynamics is creation of non-uniform hyperbolicity theory, which is commonly known as Pesin Theory.”

**Sources:**

- Ya. B. Pesin, Families of invariant manifolds corresponding to nonzero characteristic exponents, Math. USSR Izv. 10 (1976)
- L. Barreira and Ya. B. Pesin, Nonuniform Hyperbolicity (2007)

### SRB measures capture physical time averages on positive-volume basins

**Remember:** Smooth conditional densities along unstable leaves let a zero-volume attractor's measure govern positive volume.

*Makes the theorem clean to state or prove.* Rank \#8467. MSC 37D25 (Nonuniformly hyperbolic systems (Lyapunov exponents, Pesin theory, etc.)), 37C40, 37D45. arXiv math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An invariant probability measure μ of a smooth diffeomorphism f is a Sinai–Ruelle–Bowen (SRB) measure if it has positive Lyapunov exponents and smooth (absolutely continuous) conditional measures along unstable manifolds.

**Problem.** Every ergodic hyperbolic SRB measure is a physical measure: its Birkhoff time averages equal its space averages for a set of initial points B(μ) of positive ambient Lebesgue measure, even when the attractor itself has zero volume.

**How the definition helps.** Absolute continuity along unstable leaves gives full unstable-leaf sets of typical points, and absolute continuity of the stable holonomy spreads those same forward time averages along stable manifolds into a positive-Lebesgue-measure basin (our own).

**Wikipedia:** [Sinai–Ruelle–Bowen measure](https://en.wikipedia.org/wiki/Sinai%E2%80%93Ruelle%E2%80%93Bowen_measure). It says: “For an SRB measure μ, it suffices that the ergodicity condition be valid for initial states in a set B(μ) of positive Lebesgue measure. The initial ideas pertaining to SRB measures were introduced by Yakov Sinai, David Ruelle and Rufus Bowen”

**Sources:**

- Ya. G. Sinai, Gibbs measures in ergodic theory, Russian Math. Surveys 27 (1972) 21–69
- L.-S. Young, What are SRB measures, and which dynamical systems have them?, J. Stat. Phys. 108 (2002) 733–754

### Partial hyperbolicity extends robust ergodicity beyond Anosov via a center bundle

**Remember:** Splitting TM = Eˢ ⊕ Eᶜ ⊕ Eᵘ with extreme contraction/expansion dominating Eᶜ keeps a C¹-open class including frame flows.

*Makes the theorem clean to state or prove.* Rank \#9670. MSC 37D30 (Partially hyperbolic systems and dominated splittings), 37C40. arXiv math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A diffeomorphism f of a compact manifold is partially hyperbolic if TM splits into three Df-invariant subbundles Eˢ ⊕ Eᶜ ⊕ Eᵘ (at least two nontrivial) where Df uniformly contracts Eˢ, uniformly expands Eᵘ, and both rates dominate Df on the neutral center bundle Eᶜ.

**Problem.** Partial hyperbolicity is C¹-open, captures Anosov flows and frame flows on negatively curved manifolds (Brin–Pesin), admits Pesin–Sinai u-Gibbs measures, and under accessibility yields stable ergodicity (Grayson–Pugh–Shub, Burns–Wilkinson).

**How the definition helps.** Adding a dominated center bundle Eᶜ accommodates neutral directions like flow lines or isometric group fibers while preserving strong stable and unstable foliations Wˢˢ, Wᵘᵘ that still drive mixing and ergodicity (our own). Upgrading accessibility to stable ergodicity requires controlling center-bunching distortion along u-s-u-s loops (our own).

**Wikipedia:** [Yakov Pesin](https://en.wikipedia.org/wiki/Yakov_Pesin). It says: “In a joint work with Michael Brin "Flows of frames on manifolds of negative curvature" (Russian Math. Surveys, 1973), Pesin laid down the foundations of partial hyperbolicity theory.”

**Sources:**

- M. I. Brin and Ya. B. Pesin, Partially hyperbolic dynamical systems, Math. USSR Izv. 8 (1974)
- K. Burns and A. Wilkinson, On the ergodicity of partially hyperbolic systems, Ann. of Math. 171 (2010)

### The Ruelle–Perron–Frobenius operator builds equilibrium states via leading modes

**Remember:** Weighting preimages by e<sup>φ(y)</sup> turns equilibrium states and exponential mixing into a leading spectral gap.

*Makes the theorem clean to state or prove.* Rank \#8128. MSC 37D35 (Thermodynamic formalism, variational principles, equilibrium states for dynamical systems), 37C30. arXiv math.DS. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a potential φ on a one-sided shift or expanding map T, the Ruelle–Perron–Frobenius transfer operator acts by (ℒ\_φ g)(x) = ∑<sub>Ty = x</sub> e<sup>φ(y)</sup> g(y).

**Problem.** For a Hölder potential on a mixing shift of finite type, ℒ\_φ has a simple maximal positive eigenvalue λ = e<sup>P(φ)</sup> separated by a spectral gap from the rest of its spectrum; the product of its positive eigenfunction h and dual eigenmeasure ν is the unique Gibbs equilibrium state.

**How the definition helps.** Just like Perron–Frobenius for positive matrices, the leading eigenpair h, ν normalizes ℒ\_φ into a Markov operator preserving h·ν, while the spectral gap immediately gives exponential decay of correlations for Hölder observables (our own). Establishing quasi-compactness on Hölder functions relies on the Lasota–Yorke contraction inequality (our own).

**Wikipedia:** [Transfer operator](https://en.wikipedia.org/wiki/Transfer_operator). It says: “In all usual cases, the largest eigenvalue is 1, and the corresponding eigenvector is the invariant measure of the system. The transfer operator is sometimes called the Ruelle operator, after David Ruelle, or the Perron–Frobenius operator or Ruelle–Perron–Frobenius operator, in reference to the applicability of the Perron–Frobenius theorem to the determination of the eigenvalues of the operator.”

**Sources:**

- D. Ruelle, Statistical mechanics of a one-dimensional lattice gas, Comm. Math. Phys. 9 (1968)
- W. Parry and M. Pollicott, Zeta Functions and the Periodic Orbit Structure of Hyperbolic Dynamics (1990)

### Bowen–Gibbs bounds pin down unique equilibrium states for Hölder potentials

**Remember:** Scaling cylinder measures like exp(S<sub>n</sub> φ − nP) pins down the unique equilibrium state of a Hölder potential.

*Makes the theorem clean to state or prove.* Rank \#3339. MSC 37D35 (Thermodynamic formalism, variational principles, equilibrium states for dynamical systems), 37D20. arXiv math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a potential φ on a mixing shift of finite type (or hyperbolic basic set), a shift-invariant probability μ is a Bowen–Gibbs measure if there exist P ∈ ℝ and C ≥ 1 such that C⁻¹ ≤ μ(\[x<sub>0</sub>…x<sub>n−1</sub>\]) / exp(∑<sub>k=0</sub><sup>n−1</sup> φ(σᵏx) − nP) ≤ C for every cylinder.

**Problem.** Every Hölder-continuous potential φ on a mixing Axiom A basic set admits a unique Bowen–Gibbs measure, which is the unique equilibrium state maximizing h\_μ + ∫ φ dμ and equals the SRB measure when φ = −log \|det Df\|<sub>Eᵘ</sub>\|.

**How the definition helps.** The uniform two-sided exponential bound directly ties cylinder probabilities to Birkhoff sums of φ, making entropy plus integral equal P and forcing any competing invariant measure to have strictly smaller free energy by Jensen's inequality (our own). Constructing the Gibbs measure uses the Ruelle–Perron–Frobenius transfer operator (our own).

**Wikipedia:** [Gibbs measure](https://en.wikipedia.org/wiki/Gibbs_measure). It says: “A Gibbs measure in a system with local (finite-range) interactions maximizes the entropy density for a given expected energy density; or, equivalently, it minimizes the free energy density.”

**Sources:**

- R. Bowen, Equilibrium States and the Ergodic Theory of Anosov Diffeomorphisms, LNM 470 (1975)
- D. Ruelle, Thermodynamic Formalism (1978)

### Fubini's nightmare exposes singular center foliations in partially hyperbolic maps

**Remember:** Smooth center leaves can fail absolute continuity so a full-measure set meets every leaf in finitely many points.

*Rules out counterexamples.* Rank \#13110. MSC 37D30 (Partially hyperbolic systems and dominated splittings), 37C86. arXiv math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A foliation of a manifold is absolutely continuous if a set meeting almost every leaf in zero leaf-volume must have zero ambient volume. Fubini's nightmare occurs when a smooth-leaved foliation fails absolute continuity, admitting a full-measure set intersecting every leaf in a null (even finite) set.

**Problem.** Shub and Wilkinson constructed C¹-open sets of volume-preserving partially hyperbolic diffeomorphisms on 𝕋³ whose smooth center circle foliations exhibit Fubini's nightmare, with nonzero center Lyapunov exponent and atomic conditional measures.

**How the definition helps.** While strong stable and unstable foliations are always absolutely continuous, the center foliation of a partially hyperbolic map is merely Hölder transversely; perturbing a skew Anosov map pushes the center exponent nonzero and collapses fiber conditionals onto finite point sets (our own). This shows why fiberwise Fubini arguments fail without absolute continuity (our own).

**Wikipedia:** [Fubini's nightmare](https://en.wikipedia.org/wiki/Fubini%27s_nightmare). It says: “Existence of Fubini's nightmare complicates fiber-wise proofs for center foliations of partially hyperbolic dynamical systems: these foliations are typically Hölder but not absolutely continuous.”

**Sources:**

- M. Shub and A. Wilkinson, Pathological foliations and removable zero exponents, Invent. Math. 139 (2000)

### Action-minimizing orbits persist at every rotation number after circles break

**Remember:** Minimizing ∑ h(x<sub>n</sub>, x<sub>n+1</sub>) yields order-preserving Aubry–Mather cantori at every irrational rotation number.

*Makes the theorem clean to state or prove.* Rank \#6227. MSC 37E40 (Dynamical aspects of twist maps), 37J51. arXiv math.DS, math.SG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An area-preserving monotone twist map of the cylinder has a generating function h(x, x′) whose orbits are stationary points of the formal action ∑ h(x<sub>n</sub>, x<sub>n+1</sub>) (as in the Frenkel–Kontorova chain). Globally action-minimizing orbits form Aubry–Mather sets.

**Problem.** By Aubry–Mather theory, for every real rotation number ω—even far beyond the breakup of all KAM invariant circles—there exists an invariant order-preserving minimizing set of rotation number ω, which is either an invariant circle or an invariant Cantor set (cantorus).

**How the definition helps.** Replacing the local perturbative KAM search for smooth curves with global variational minimization guarantees existence of minimizing monotone configurations for every parameter value, and the non-crossing lemma forces them to lie on a Lipschitz graph (our own). Extending this variational framework to higher degrees of freedom produced Mather theory and weak KAM theory (our own).

**Wikipedia:** [John N. Mather](https://en.wikipedia.org/wiki/John_N._Mather). It says: “He developed a variational theory for the globally action minimizing orbits for twist maps (convex Hamiltonian systems of two degrees of freedom), along the line of the work of George David Birkhoff, Marston Morse, Gustav A. Hedlund, et al. This theory is now known as Aubry–Mather theory.”

**Sources:**

- J. N. Mather, Existence of quasi-periodic orbits for twist homeomorphisms of the annulus, Topology 21 (1982)
- S. Aubry and P. Y. Le Daeron, The discrete Frenkel–Kontorova model and its extensions I, Physica D 8 (1983)

### Train tracks encode surface and graph maps without backtracking on iterates

**Remember:** Smooth tangent switches forbid backtracking on iterates so a nonnegative matrix computes surface dilatation.

*Rules out counterexamples.* Rank \#8739. MSC 37E25 (Dynamical systems involving maps of trees and graphs), 37E30, 57K20. arXiv math.DS, math.GT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A train track on a surface is an embedded graph whose edges meet tangentially at smooth switches (so paths pass through switches without sharp reversals). A train-track map sends vertices to vertices and edges to tight paths whose iterates never backtrack.

**Problem.** By the Bestvina–Handel algorithm, every irreducible mapping class of a surface or outer automorphism of a free group is represented by an efficient train-track graph map whose Perron–Frobenius eigenvalue gives its exact topological entropy and stretch factor.

**How the definition helps.** Eliminating backtracking makes edge lengths grow strictly by multiplication with the nonnegative transition matrix under all iterates, turning topological growth of curves into linear matrix algebra (our own). Finding an invariant train track via iterative folding and tightening moves is the Bestvina–Handel theorem (our own).

**Wikipedia:** [Train track (mathematics)](https://en.wikipedia.org/wiki/Train_track_%28mathematics%29). It says: “In the mathematical area of topology, a train track is a family of curves embedded on a surface, meeting the following conditions: The curves meet at a finite set of vertices called switches. Away from the switches, the curves are smooth and do not touch each other.”

**Sources:**

- M. Bestvina and M. Handel, Train-tracks for surface homeomorphisms, Topology 34 (1995)
- R. C. Penner and J. L. Harer, Combinatorics of Train Tracks (1992)

### Braid types of surface periodic orbits encode topological forcing of chaos

**Remember:** Suspending a disk periodic orbit yields a braid whose pseudo-Anosov type forces infinitely many other orbits.

*Makes the theorem clean to state or prove.* Rank \#6687. MSC 37E15 (Combinatorial dynamics (types of periodic orbits)), 37E30, 20F36. arXiv math.DS, math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For an orientation-preserving homeomorphism f of the disk D² with an n-point periodic orbit P, suspending an isotopy from id to f traces P as an n-strand geometric braid in D² × \[0, 1\], determining a conjugacy class in the Artin braid group B<sub>n</sub> (the braid type of P).

**Problem.** By Boyland's and Thurston's forcing theory, if a disk homeomorphism has a periodic orbit with a pseudo-Anosov braid type (such as the 3-strand pigtail braid σ<sub>1</sub> σ<sub>2</sub>⁻¹), then f has positive topological entropy and periodic orbits of infinitely many forced braid types.

**How the definition helps.** Puncturing the disk at the periodic orbit P turns f into a mapping class of the n-punctured disk encoded by the braid; Nielsen–Thurston theory then forces every homeomorphism realizing that braid to have at least the entropy and periodic orbits of the canonical pseudo-Anosov model (our own). Computing the forced order generalizes Sharkovskii's theorem to 2D (our own).

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “In mathematics, the braid group on n strands (denoted B<sub>n</sub>), also known as the Artin braid group, is the group whose elements are equivalence classes of n-braids (e.g. under ambient isotopy), and whose group operation is composition of braids”

**Sources:**

- P. Boyland, Topological methods in surface dynamics, Topology Appl. 58 (1994)
- T. Matsuoka, Braids of periodic points and a 2-dimensional analogue of Sharkovskii's ordering (1986)

### Irreducible permutations exclude interval exchanges that split in two

**Remember:** Forbidding any prefix {1, …, k} from mapping to itself stops an interval exchange from splitting into two.

*Rules out counterexamples.* Rank \#13514. MSC 37E05 (Dynamical systems involving maps of the interval), 37A25, 32G15. arXiv math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An interval exchange transformation cuts the interval \[0, 1) into n pieces of lengths λ<sub>1</sub>, …, λ<sub>n</sub> and puts them back in a new order, given by a permutation π, moving each piece by a translation. The permutation is irreducible if for no k with 0 &lt; k &lt; n it maps the set {1, …, k} to itself.

**Problem.** For every irreducible permutation and almost every choice of lengths, the interval exchange transformation is uniquely ergodic: Lebesgue measure is its only invariant probability measure (Masur, Veech).

**How the definition helps.** If π maps {1, …, k} to itself, the first k pieces only change places among themselves, so their union is an invariant set of measure strictly between 0 and 1; the map is then not even ergodic, since ergodic means that every invariant set has measure 0 or 1 (our own). The irreducible permutations are exactly the ones that do not split in this way. The theorem itself stays hard: the proofs see the map as the first return map of a straight-line flow on a translation surface, and they use the finite Masur–Veech measure on the space of such surfaces (our own).

**Wikipedia:** [Interval exchange transformation](https://en.wikipedia.org/wiki/Interval_exchange_transformation). It says: “If n&gt;2, and provided π satisfies certain non-degeneracy conditions (namely there is no integer 0 &lt; k &lt; n such that π({1,…,k}) = {1,…,k}), a deep theorem which was a conjecture of M.Keane and due independently to William A. Veech and to Howard Masur asserts that for almost all choices of λ in the unit simplex {(t<sub>1</sub>, …, t<sub>n</sub>) : ∑ t<sub>i</sub> = 1} the interval exchange transformation T<sub>π,λ</sub> is again uniquely ergodic.”

**Sources:**

- [M. Keane, Interval exchange transformations, Mathematische Zeitschrift 141 (1975), no. 1, 25–31](https://doi.org/10.1007/BF01236981)
- [H. Masur, Interval exchange transformations and measured foliations, Annals of Mathematics 115 (1982), no. 1, 169–200](https://doi.org/10.2307/1971341)
- [W. A. Veech, Gauss measures for transformations on the space of interval exchange maps, Annals of Mathematics 115 (1982), no. 2, 201–242](https://doi.org/10.2307/1971391)

### Invariant Beltrami coefficients prove Sullivan's no-wandering-domain theorem

**Remember:** A wandering Fatou component gives infinitely many Beltrami deformations, exceeding finite rational-map moduli.

*True by definition. Confidence: medium.* Rank \#6535. MSC 37F31 (Quasiconformal methods in holomorphic dynamics; quasiconformal dynamics), 37F10, 30C62. arXiv math.DS, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Let f be a rational map of the Riemann sphere. An f-invariant Beltrami coefficient is a measurable function μ on the sphere with sup\|μ\| &lt; 1 and μ(f(z))·conj(f′(z))/f′(z) = μ(z) almost everywhere; it is a measurable field of small ellipses that f preserves. The quasiconformal deformation of f by μ is the map φ∘f∘φ<sup>−1</sup>, where φ is the homeomorphism of the sphere that solves the Beltrami equation ∂φ/∂z̄ = μ·∂φ/∂z.

**Problem.** Let f be a rational map of degree at least 2, and let U be a connected component of its Fatou set, the open set on which the iterates of f form a normal family (every sequence of iterates has a locally uniformly convergent subsequence). Then the sequence U, f(U), f(f(U)), … is eventually periodic, so f has no wandering domain.

**How the definition helps.** Each deformation φ∘f∘φ<sup>−1</sup> is holomorphic, so it is again a rational map of the same degree d, and such maps form a space of complex dimension 2d + 1 (our own summary of Sullivan's proof; the article gives only the statement). If U were wandering, its images would be pairwise disjoint, so a Beltrami coefficient chosen freely on one image of U could be spread along the whole orbit of U, forward and backward, to an f-invariant one (our own). This would put an infinite-dimensional family of deformations inside a finite-dimensional space. The work moved to the measurable Riemann mapping theorem, which solves the Beltrami equation with a solution that depends holomorphically on μ, and to the proof that enough of these deformations give different maps, which needs a study of the boundary of U (our own).

**Wikipedia:** [No-wandering-domain theorem](https://en.wikipedia.org/wiki/No-wandering-domain_theorem), [Complex dynamics](https://en.wikipedia.org/wiki/Complex_dynamics). It says: “The theorem states that a rational map f : Ĉ → Ĉ with deg(f) ≥ 2 does not have a wandering domain, where Ĉ denotes the Riemann sphere.”

**Sources:**

- [D. Sullivan, Quasiconformal homeomorphisms and dynamics I. Solution of the Fatou–Julia problem on wandering domains, Annals of Mathematics 122 (1985), 401–418](https://doi.org/10.2307/1971308)

### The Margulis constant isolates short geodesics and cusps in hyperbolic manifolds

**Remember:** A universal Margulis constant forces short-displacement subgroups virtually nilpotent, isolating thin cusps.

*True by definition.* Rank \#6034. MSC 37F40 (Geometric limits in holomorphic dynamics), 53C22, 37F32. arXiv math.GT, math.DG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a complete hyperbolic n-manifold M = ℍ<sup>n</sup>/Γ and ε &gt; 0, the ε-thin part M<sub>(0,ε\]</sub> consists of points with injectivity radius below ε/2, where nontrivial elements of Γ displace lifts by at most ε.

**Problem.** There exists a universal constant ε<sub>n</sub> &gt; 0 such that for every discrete isometry group Γ of ℍ<sup>n</sup>, the subgroup generated by elements moving x by at most ε<sub>n</sub> is virtually nilpotent; hence in dimension 3 every thin component is a solid torus tube around a short geodesic or a cusp neighborhood.

**How the definition helps.** Because the commutator of two tiny displacements is quadratically smaller in a Lie group, iterating commutators drives short elements to commute, classifying all thin parts uniformly independent of the manifold (our own). This thick–thin decomposition gives uniform lower bounds on hyperbolic volume and compactness of geometric limits (our own).

**Wikipedia:** [Margulis lemma](https://en.wikipedia.org/wiki/Margulis_lemma). It says: “within a fixed radius, usually called the Margulis constant, the structure of the orbits of such a group cannot be too complicated.”

**Sources:**

- W. P. Thurston, Three-Dimensional Geometry and Topology, Princeton Univ. Press (1997)

### Polynomial-like renormalization straightens small Mandelbrot copies onto M

**Remember:** A proper degree-2 cover U → V (Ū ⊂ V) straightens quasiconformally to a genuine quadratic z² + c.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5583. MSC 37F25 (Renormalization of holomorphic dynamical systems), 37F46, 37F31. arXiv math.DS, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A quadratic-like mapping is a proper degree-2 holomorphic map g: U → V between topological disks with Ū ⊂ V. A polynomial f is renormalizable if some iterate f<sup>p</sup> restricts to a quadratic-like map around its critical point.

**Problem.** Every quadratic-like map is hybrid-equivalent (quasiconformally conjugate with ∂̄φ = 0 on the filled Julia set) to a quadratic polynomial z² + c, explaining why tiny homeomorphic copies of the Mandelbrot set recur everywhere inside M (Douady–Hubbard straightening theorem).

**How the definition helps.** Because Ū lies strictly inside V, the annulus V \\ Ū provides room to glue the map smoothly to z ↦ z² near infinity and integrate a single invariant Beltrami field by the measurable Riemann mapping theorem (our own). Controlling the moduli of these annuli across infinitely many renormalizations is the engine of Lyubich's rigidity and local-connectivity theorems (our own).

**Wikipedia:** [Mandelbrot set](https://en.wikipedia.org/wiki/Mandelbrot_set). It says: “Images of the Mandelbrot set exhibit an infinitely complicated boundary that reveals progressively ever-finer recursive detail at increasing magnifications”

**Sources:**

- A. Douady and J. H. Hubbard, On the dynamics of polynomial-like mappings, Ann. Sci. Éc. Norm. Supér. 18 (1985) 287–343

### Finitely generated Kleinian groups quotient to finite-type Riemann surfaces

**Remember:** Finite generation of Γ forces Ω(Γ)/Γ to be finitely many punctured compact Riemann surfaces.

*Makes the theorem clean to state or prove.* Rank \#10875. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 30F40. arXiv math.GT, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A finitely generated Kleinian group Γ ⊂ PSL(2, ℂ) acts properly discontinuously on its region of discontinuity Ω(Γ) ⊂ ℂ̂, forming a quotient Riemann surface Ω(Γ)/Γ.

**Problem.** If Γ is a finitely generated Kleinian group, then Ω(Γ)/Γ has finitely many connected components, each conformally a compact Riemann surface with finitely many punctures (Ahlfors finiteness theorem).

**How the definition helps.** Ahlfors compares the finite dimension of the algebraic character variety of Γ with the infinite dimension of holomorphic quadratic differentials that an infinite-type quotient would support, using Bers's Eichler cohomology pairing (our own). This theorem is the Kleinian counterpart of Sullivan's no-wandering-domain theorem in rational dynamics (our own).

**Wikipedia:** [Ahlfors finiteness theorem](https://en.wikipedia.org/wiki/Ahlfors_finiteness_theorem). It says: “if Γ is a finitely-generated Kleinian group with region of discontinuity Ω, then Ω/Γ has a finite number of components, each of which is a compact Riemann surface with a finite number of points removed.”

**Sources:**

- L. V. Ahlfors, Finitely generated Kleinian groups, Amer. J. Math. 86 (1964) 413–429

### Ending laminations classify infinite-volume hyperbolic 3-manifolds uniquely

**Remember:** Recording each degenerate end's geodesic lamination extends Mostow rigidity to infinite-volume 3-manifolds.

*Makes the theorem clean to state or prove.* Rank \#12251. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 57K32. arXiv math.GT, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a geometrically infinite end of a hyperbolic 3-manifold M = ℍ³/Γ, its ending lamination is the unique minimal filling geodesic lamination on the boundary surface approximated by simple closed geodesics exiting the end.

**Problem.** A hyperbolic 3-manifold with finitely generated fundamental group is uniquely determined up to isometry by its homeomorphism type together with the conformal structures on its geometrically finite ends and the ending laminations of its degenerate ends (Brock–Canary–Minsky ending lamination theorem).

**How the definition helps.** When volume is infinite, Mostow rigidity fails because ends can deform freely; packaging each degenerate end's asymptotic curve geometry as a single ending lamination supplies the exact missing boundary invariant (our own). The proof builds a bilipschitz model manifold from hierarchies of tight geodesics in the curve complex (our own).

**Wikipedia:** [Ending lamination theorem](https://en.wikipedia.org/wiki/Ending_lamination_theorem). It says: “hyperbolic 3-manifolds with finitely generated fundamental groups are determined by their topology together with certain "end invariants", which are geodesic laminations on some surfaces in the boundary of the manifold.”

**Sources:**

- J. F. Brock, R. D. Canary, and Y. N. Minsky, The classification of Kleinian surface groups, II: The ending lamination conjecture, Ann. of Math. 176 (2012) 1–149

### Quasi-Fuchsian groups simultaneously uniformize any two Riemann surfaces

**Remember:** An invariant Jordan-curve limit set splits ℂ̂ into two disks, uniformizing any pair of surfaces at once.

*True by definition.* Rank \#8759. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 37F34. arXiv math.GT, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A quasi-Fuchsian group is a Kleinian group Γ whose limit set Λ(Γ) is a Jordan curve (in fact a quasicircle) separating the Riemann sphere into two invariant simply connected components Ω⁺ and Ω⁻.

**Problem.** For any two marked Riemann surfaces X and Y of the same genus g ≥ 2, there is a unique quasi-Fuchsian group Γ (up to Möbius conjugacy) with Ω⁺/Γ ≅ X and Ω⁻/Γ ≅ Ȳ (Bers simultaneous uniformization theorem).

**How the definition helps.** Taking the Beltrami differential of a quasiconformal map X → Y on the upper half-plane and setting μ = 0 on the lower half-plane lets the measurable Riemann mapping theorem deform a Fuchsian group into a quasi-Fuchsian group realizing both conformal structures at once (our own). Studying how quasi-Fuchsian groups degenerate at the boundary of deformation space leads to ending laminations (our own).

**Wikipedia:** [Quasi-Fuchsian group](https://en.wikipedia.org/wiki/Quasi-Fuchsian_group). It says: “a quasi-Fuchsian group is a Kleinian group whose limit set is contained in an invariant Jordan curve.”

**Sources:**

- L. Bers, Simultaneous uniformization, Bull. Amer. Math. Soc. 66 (1960) 94–97

### J-stability makes structurally stable maps open and dense in holomorphic families

**Remember:** Requiring conjugacy only on J(f) makes J-stable maps open and dense in any holomorphic family.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13180. MSC 37F15 (Expanding holomorphic maps; hyperbolicity; structural stability of holomorphic dynamical systems), 37F44. arXiv math.DS, math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In a holomorphic family {f\_λ} of rational maps, a parameter λ₀ is J-stable if the restrictions f\_λ\|<sub>J(f\_λ)</sub> are topologically conjugate to f<sub>λ₀</sub>\|\_{J(f<sub>λ₀</sub>)} via a continuous family of homeomorphisms for all λ near λ₀.

**Problem.** In every holomorphic family of rational maps, the set of J-stable parameters is open and dense (Mañé–Sad–Sullivan theorem).

**How the definition helps.** Restricting structural stability to the Julia set ignores harmless collisions among critical points inside attracting basins, so instability occurs precisely when a periodic cycle changes multiplier across the unit circle, a nowhere-dense condition by Montel's theorem and the λ-lemma (our own). Upgrading J-stability to full hyperbolicity still requires ruling out persistent queer components (our own).

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “structural stability is a fundamental property of a dynamical system which means that the qualitative behavior of the trajectories is unaffected by small perturbations”

**Sources:**

- R. Mañé, P. Sad, and D. Sullivan, On the dynamics of rational maps, Ann. Sci. Éc. Norm. Supér. 16 (1983) 193–217

### Ruelle zeta functions read off hyperbolic Julia dimension from periodic orbits

**Remember:** Encoding periodic multipliers in a Ruelle zeta function gives hyperbolic Julia dimension as a pressure zero.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9921. MSC 37F35 (Conformal densities and Hausdorff dimension for holomorphic dynamical systems), 37C30, 37D35. arXiv math.DS, math.CV. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Ruelle zeta function ζ<sub>t</sub>(z) = exp(∑<sub>n≥1</sub> (z<sup>n</sup>/n) ∑<sub>f<sup>n</sup>(x)=x</sub> \|(f<sup>n</sup>)'(x)\|<sup>-t</sup>) encodes the derivatives along periodic orbits of an expanding holomorphic map f as an Euler product.

**Problem.** For a hyperbolic rational map, the Hausdorff dimension d of J(f) is the unique zero of the topological pressure P(−t log\|f'\|) (Bowen's formula), coinciding with the leading pole of the Ruelle zeta function, and varies real-analytically with f (Ruelle's theorem).

**How the definition helps.** Writing the pressure as the leading eigenvalue of a Ruelle transfer operator whose Fredholm determinant is 1/ζ<sub>t</sub>(z) reduces Hausdorff dimension to solving P(−d log\|f'\|) = 0, so analytic perturbation of the isolated leading eigenvalue gives real-analyticity immediately (our own). Extending thermodynamic formalism beyond hyperbolicity must handle critical points where log\|f'\| blows up (our own).

**Wikipedia:** [Ruelle zeta function](https://en.wikipedia.org/wiki/Ruelle_zeta_function). It says: “the Ruelle zeta function is a zeta function associated with a dynamical system. It is named after mathematical physicist David Ruelle.”

**Sources:**

- D. Ruelle, Repellers for real analytic maps, Ergodic Theory Dynam. Systems 2 (1982) 99–107

### Plurisubharmonic escape rates build invariant Green currents for complex Hénon maps

**Remember:** Taking dd<sup>c</sup> of forward and backward escape rates builds invariant currents whose wedge is maximal entropy.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5839. MSC 37F80 (Higher-dimensional holomorphic and meromorphic dynamics), 32U05. arXiv math.DS, math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a complex Hénon automorphism f(x, y) = (y, p(y) − δx) of ℂ² (deg p = d ≥ 2), the forward and backward escape functions G±(z) = lim<sub>n→∞</sub> d<sup>-n</sup> log⁺‖f<sup>±n</sup>(z)‖ are continuous plurisubharmonic functions whose Laplacians T± = (1/2π) dd<sup>c</sup> G± are closed positive invariant currents.

**Problem.** The wedge product μ = T⁺ ∧ T⁻ is the unique invariant probability measure of maximal entropy log d for a complex Hénon map, supported on the closure of saddle periodic points (Bedford–Lyubich–Smillie theorem).

**How the definition helps.** Plurisubharmonicity makes the escape functions transform cleanly as G± ∘ f<sup>±1</sup> = d G±, so Bedford–Taylor intersection theory multiplies the two invariant currents into an ergodic measure capturing both stable and unstable fractals simultaneously (our own). Proving equidistribution of saddle periodic points and Laminar structure of T± requires Pesin theory and pluripotential estimates (our own).

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “plurisubharmonic functions (sometimes abbreviated as psh, plsh, or plush functions) form an important class of functions used in complex analysis.”

**Sources:**

- E. Bedford, M. Lyubich, and J. Smillie, Polynomial diffeomorphisms of C<sup>2</sup>. IV: The measure of maximal entropy and laminar currents, Invent. Math. 112 (1993) 77–125

### Attracting basins in ℂ<sup>n</sup> produce proper Fatou–Bieberbach domains biholomorphic to ℂ<sup>n</sup>

**Remember:** Pulling back linearization on a ℂ<sup>n</sup> Hénon attracting basin builds a proper subdomain biholomorphic to ℂ<sup>n</sup>.

*Rules out counterexamples.* Rank \#12049. MSC 37F80 (Higher-dimensional holomorphic and meromorphic dynamics), 32H50. arXiv math.CV, math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Fatou–Bieberbach domain is a proper open subset Ω ⊊ ℂ<sup>n</sup> (n ≥ 2) that is biholomorphically equivalent to all of ℂ<sup>n</sup>, showing that Liouville's one-variable rigidity fails in higher dimensions.

**Problem.** Every attracting fixed point of a complex Hénon automorphism of ℂ² has a basin of attraction that is a Fatou–Bieberbach domain—properly omitting a nonempty open set yet biholomorphic to ℂ².

**How the definition helps.** In ℂ² (unlike ℂ), polynomial automorphisms like Hénon maps can have an attracting fixed point while staying globally invertible; pulling back the local Koenigs linearization by f<sup>-n</sup> extends it to a biholomorphism from the entire basin onto ℂ², while a second fixed point or escaping region ensures Ω ≠ ℂ² (our own). Non-resonant or resonant Sternberg–Rosay–Rudin normal forms handle general multipliers (our own).

**Wikipedia:** [Fatou–Bieberbach domain](https://en.wikipedia.org/wiki/Fatou%E2%80%93Bieberbach_domain). It says: “a Fatou–Bieberbach domain is a proper subdomain of ℂn, biholomorphically equivalent to ℂn.”

**Sources:**

- J.-P. Rosay and W. Rudin, Holomorphic maps from C<sup>n</sup> to C<sup>n</sup>, Trans. Amer. Math. Soc. 310 (1988) 47–86

### A conformal density on the limit set gives a Laplacian eigenfunction

**Remember:** Integrating the δ-th Poisson kernel power against a δ-conformal density gives an eigenfunction of value δ(2−δ).

*True by definition. Confidence: medium.* Rank \#13160. MSC 37F32 (Fuchsian and Kleinian groups as dynamical systems), 58J50, 30F40. arXiv math.DS, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Γ be a discrete group of isometries of hyperbolic 3-space ℍ<sup>3</sup> in the unit ball model; it also acts on the boundary sphere. A conformal density of dimension δ for Γ is a finite measure μ on the sphere with μ(γ(A)) = ∫<sub>A</sub> \|γ′\|<sup>δ</sup> dμ for all γ in Γ and all Borel sets A, where \|γ′\| is the factor by which γ stretches the round metric. The Patterson–Sullivan measure is such a μ carried by the limit set of Γ, the set where orbits accumulate, with δ the critical exponent: the infimum of the numbers s for which the sum over γ of e<sup>−s·d(x, γx)</sup> converges.

**Problem.** Let Γ be a finitely generated quasi-Fuchsian group, a discrete group of Möbius maps whose limit set is a Jordan curve, and let d &lt; 2 be the Hausdorff dimension of that curve. Then d(2 − d) is the lowest eigenvalue of the Laplacian on the hyperbolic 3-manifold ℍ<sup>3</sup>/Γ.

**How the definition helps.** For each boundary point ξ, the power P(x, ξ)<sup>δ</sup> of the Poisson kernel P(x, ξ) = (1 − \|x\|<sup>2</sup>)/\|x − ξ\|<sup>2</sup> is an eigenfunction of the hyperbolic Laplacian with eigenvalue δ(2 − δ), and the rule for μ is exactly what makes φ(x) = ∫ P(x, ξ)<sup>δ</sup> dμ(ξ) invariant under Γ (our own; the article states only the result). So φ is a positive eigenfunction on ℍ<sup>3</sup>/Γ with no further calculation, and a positive eigenfunction has eigenvalue at most the bottom of the spectrum, so δ(2 − δ) is at most the lowest eigenvalue (our own). The work moved to Patterson's construction of μ from the series above, to Sullivan's theorem that δ equals the Hausdorff dimension of the limit set for these groups, and to the reverse inequality, which holds because φ is square-integrable on the quotient when δ &gt; 1 (our own).

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “For a quasi-Fuchsian group Bowen (1979) and Sullivan (1982) showed that the Hausdorff dimension d of the limit set is always greater than 1. When d &lt; 2, the quantity λ = d(2 − d) ∈ (0,1) is the lowest eigenvalue of the Laplacian of the corresponding hyperbolic 3-manifold.”

**Sources:**

- [S. J. Patterson, The limit set of a Fuchsian group, Acta Mathematica 136 (1976), 241–273](https://doi.org/10.1007/BF02392046)
- [D. Sullivan, The density at infinity of a discrete group of hyperbolic motions, Publications Mathématiques de l'IHÉS 50 (1979), 171–202](https://doi.org/10.1007/BF02684773)
- [D. Sullivan, Related aspects of positivity in Riemannian geometry, Journal of Differential Geometry 25 (1987), 327–351](https://doi.org/10.4310/jdg/1214440979)

### Geodesic laminations model locally connected Julia sets as circle quotients

**Remember:** Disjoint hyperbolic chords linking co-landing rays model locally connected Julia sets as S¹ quotients.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12556. MSC 37F20 (Combinatorics and topology in relation with holomorphic dynamical systems), 57M50. arXiv math.DS, math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A Thurston invariant lamination for a degree-d polynomial is a closed collection of disjoint hyperbolic geodesics (chords) in the unit disk, preserved under θ ↦ dθ mod 1, whose endpoints identify external rays landing at the same point of J(f).

**Problem.** Every locally connected polynomial Julia set is topologically conjugate on its boundary to the quotient of the unit circle S¹ collapsing each leaf and gap of its invariant geodesic lamination.

**How the definition helps.** Replacing the complicated fractal Julia set by a collection of non-crossing chords inside the disk makes combinatorial invariants—branch points, periodic hubs, and Hubbard trees—purely topological (our own). Passing from an abstract lamination back to a genuine complex polynomial relies on Thurston's realization theorem and avoiding obstructions (our own).

**Wikipedia:** [Lamination (topology)](https://en.wikipedia.org/wiki/Lamination_%28topology%29). It says: “A lamination of a surface is a partition of a closed subset of the surface into smooth curves.”

**Sources:**

- W. P. Thurston, On the geometry and dynamics of iterated rational maps, in Complex Dynamics, A K Peters (2009)

### Brjuno numbers sharply characterize linearizable Siegel disks

**Remember:** Convergence of ∑ (log q<sub>n+1</sub>)/qₙ sharply characterizes analytic linearization of quadratic z² + e<sup>2πiα</sup>z.

*Rules out counterexamples.* Rank \#13247. MSC 37F50 (Small divisors, rotation domains and linearization in holomorphic dynamics). arXiv math.DS, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An irrational number α with continued-fraction convergents pₙ/qₙ is a Brjuno number if the Brjuno sum B(α) = ∑<sub>n≥0</sub> (log q<sub>n+1</sub>)/qₙ converges.

**Problem.** Brjuno–Yoccoz theorem: a holomorphic germ f(z) = e<sup>2πiα</sup>z + O(z²) is analytically conjugate to rotation (has a Siegel disk) whenever α is Brjuno; for quadratic polynomials e<sup>2πiα</sup>z + z², the Brjuno condition is also necessary.

**How the definition helps.** Small denominators e<sup>2πikα</sup> − 1 vanish dangerously at k = qₙ, with size \~ 1/q<sub>n+1</sub>; finiteness of ∑ (log q<sub>n+1</sub>)/qₙ bounds the cumulative loss in the linearization power series (our own). Yoccoz proved that whenever B(α) = ∞, periodic cycles accumulate at zero and destroy any Siegel disk (our own).

**Wikipedia:** [Brjuno number](https://en.wikipedia.org/wiki/Brjuno_number). It says: “Brjuno improved the diophantine condition in Siegel's Theorem by showing that germs of holomorphic functions with linear part e<sup>2πiα</sup> are linearizable if α is a Brjuno number. Jean-Christophe Yoccoz showed in 1987 that Brjuno's condition is sharp”

**Sources:**

- A. D. Brjuno, Analytic form of differential equations, Trans. Moscow Math. Soc. 25 (1971) 131–288
- J.-C. Yoccoz, Théorème de Siegel, nombres de Bruno et polynômes quadratiques, Astérisque 231 (1995) 3–88

### Chabauty topology compactifies sequences of Kleinian groups into geometric limits

**Remember:** Compact Hausdorff closeness on closed subgroups makes Kleinian group sequences compact for geometric limits.

*Makes the theorem clean to state or prove.* Rank \#10395. MSC 37F40 (Geometric limits in holomorphic dynamics), 22E40. arXiv math.GT, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Chabauty topology on the space of closed subgroups of a locally compact group G makes two subgroups close when their intersections with every compact ball are close in the Hausdorff metric.

**Problem.** The space of closed subgroups of PSL(2, ℂ) is compact in the Chabauty topology, so every sequence of Kleinian groups whose quotients avoid collapse has a geometric limit subgroup controlling the Gromov–Hausdorff limit of their hyperbolic 3-manifolds.

**How the definition helps.** Unlike algebraic convergence of generating tuples—which can miss extra limit elements that arise as long words—Chabauty convergence records the full subgroup as a closed set, capturing parabolic cusps and extra accidental generators cleanly (our own). Comparing algebraic and geometric limits is central to understanding wild boundary groups of Bers slices (our own).

**Wikipedia:** [Chabauty topology](https://en.wikipedia.org/wiki/Chabauty_topology). It says: “two closed subgroups of G are close in the Chabauty topology if, within any compact subset of G, every point of one subgroup is close to some point of the other, and vice versa.”

**Sources:**

- R. D. Canary, D. B. A. Epstein, and P. Green, Notes on notes of Thurston, in Analytical and Geometric Aspects of Hyperbolic Space, Cambridge Univ. Press (1987)

### Singular-hyperbolic Lorenz attractors persist robustly across open parameter sets

**Remember:** Singular hyperbolicity lets the Lorenz attractor contain a saddle equilibrium yet persist openly.

*Makes the theorem clean to state or prove.* Rank \#8873. MSC 37G35 (Dynamical aspects of attractors and their bifurcations), 37D45, 37D30. arXiv math.DS, nlin.CD. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Lorenz attractor is a transitive strange attractor containing a hyperbolic saddle equilibrium at the origin whose stable manifold splits the Poincaré return map into two expanding branches.

**Problem.** Because the origin belongs to the attractor, the Lorenz attractor is not uniformly hyperbolic, yet it is singular-hyperbolic (partially hyperbolic with volume-expanding center-unstable bundle) and persists for an open set of flows (Tucker's theorem; Morales–Pacifico–Pujals).

**How the definition helps.** Allowing the flow direction and unstable direction to merge into a 2D area-expanding bundle around the singularity accommodates the zero speed at the equilibrium while preserving cone-field expansion across the return section (our own). Verifying that the classical Lorenz equations (σ = 10, ρ = 28, β = 8/3) actually satisfy these geometric cone bounds required Tucker's rigorous interval-arithmetic proof (our own).

**Wikipedia:** [Lorenz system](https://en.wikipedia.org/wiki/Lorenz_system). It says: “For certain values of its parameters, the system's solutions form a complex, looping pattern known as the Lorenz attractor.”

**Sources:**

- W. Tucker, A rigorous ODE solver and Smale's 14th problem, Found. Comput. Math. 2 (2002) 53–117

### Unfolding a quadratic homoclinic tangency births infinitely many Newhouse sinks

**Remember:** Unfolding a dissipative quadratic homoclinic tangency creates persistent tangencies and Newhouse sinks.

*Rules out counterexamples. Confidence: medium.* Rank \#12109. MSC 37G25 (Bifurcations connected with nontransversal intersection in dynamical systems), 37G30, 37D05. arXiv math.DS, nlin.CD. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A quadratic homoclinic tangency of a dissipative planar diffeomorphism is a point where the stable and unstable manifolds of a saddle fixed point (with \|det Df\| &lt; 1) meet tangentially with nonzero relative curvature.

**Problem.** Near any dissipative homoclinic tangency there exist open parameter intervals (Newhouse regions) in which a residual set of parameters exhibits infinitely many coexisting attracting periodic orbits (Newhouse phenomenon), disproving density of hyperbolicity in C².

**How the definition helps.** Thick Cantor sets of stable and unstable leaves force persistent homoclinic tangencies over an open parameter interval via Newhouse's gap lemma, and each tangency creates a tiny quadratic Hénon-like return map containing a new attracting sink (our own). Controlling Cantor-set thickness across infinitely many renormalizations carries the analytic heart of Newhouse's proof (our own).

**Wikipedia:** [Hénon map](https://en.wikipedia.org/wiki/H%C3%A9non_map). It says: “For other values of a and b, the map may be chaotic, intermittent, or converge to a periodic orbit.”

**Sources:**

- J. Palis and F. Takens, Hyperbolicity and Sensitive Chaotic Dynamics at Homoclinic Bifurcations, Cambridge Univ. Press (1993)

### Positive-measure stochastic parameters arise in unimodal bifurcation cascades

**Remember:** Excluding early critical returns proves chaotic parameters fill positive Lebesgue measure in logistic maps.

*Rules out counterexamples. Confidence: medium.* Rank \#11459. MSC 37G30 (Infinite nonwandering sets arising in bifurcations of dynamical systems), 37E05. arXiv math.DS, nlin.CD. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The logistic family f<sub>r</sub>(x) = r x(1 − x) on \[0, 1\] is the prototypical unimodal bifurcation family whose dynamics transitions through a period-doubling cascade into an intricate mix of periodic windows and chaotic regimes.

**Problem.** Despite periodic windows being open and dense in the logistic family (Lyubich–Graczyk–Świątek), the set of parameters r ∈ \[0, 4\] for which f<sub>r</sub> admits an absolutely continuous invariant probability measure has positive Lebesgue measure (Jakobson's theorem).

**How the definition helps.** Excluding nested parameter intervals where the critical orbit returns too close to 1/2 too soon leaves a fat Cantor set of Collet–Eckmann parameters whose exponential derivative growth builds a smooth invariant density (our own). Proving that periodic windows and stochastic parameters together cover almost all parameters is Lyubich's regular-or-stochastic theorem (our own).

**Wikipedia:** [Logistic map](https://en.wikipedia.org/wiki/Logistic_map). It says: “It is often referred to as an archetypal example of how complex, chaotic behaviour can arise from very simple nonlinear dynamical equations.”

**Sources:**

- M. V. Jakobson, Absolutely continuous invariant measures for one-parameter families of one-dimensional maps, Comm. Math. Phys. 81 (1981) 39–88

### An expanding saddle-focus homoclinic loop spawns infinitely many horseshoes

**Remember:** When a 3D saddle-focus loop has λ<sub>u</sub> &gt; \|Re λ<sub>s</sub>\|, spiraling returns fold into countably many horseshoes.

*True by definition. Confidence: medium.* Rank \#12250. MSC 37G20 (Hyperbolic singular points with homoclinic trajectories in dynamical systems), 37D05. arXiv math.DS, nlin.CD. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Shilnikov saddle-focus homoclinic connection in ℝ³ connects an equilibrium with eigenvalues γ &gt; 0 and −ρ ± iω (ρ, ω &gt; 0) back to itself, with saddle index δ = ρ/γ measuring contraction versus expansion.

**Problem.** Whenever the saddle index satisfies δ = ρ/γ &lt; 1 (so γ &gt; ρ), every neighborhood of the homoclinic orbit contains countably many Smale horseshoes and infinitely many saddle periodic orbits (Shilnikov theorem).

**How the definition helps.** Spiraling around the focal plane wraps a thin transverse rectangle into a logarithmic spiral that stretches by r<sup>−δ</sup> &gt; 1 along the unstable exit, intersecting itself infinitely many times as it returns to the section (our own). When δ &gt; 1, contraction wins and breaking the loop yields only a single stable periodic orbit (our own).

**Wikipedia:** [Homoclinic connection](https://en.wikipedia.org/wiki/Homoclinic_connection). It says: “a homoclinic connection is a structure formed by the stable manifold and unstable manifold of a fixed point.”

**Sources:**

- L. P. Shilnikov, A case of the existence of a denumerable set of periodic motions, Sov. Math. Dokl. 6 (1965) 163–166

### Blue-sky catastrophes let a stable limit cycle vanish with infinite period and length

**Remember:** A saddle-node cycle with spiraled return lets a stable cycle vanish with both period and length → ∞.

*Rules out counterexamples. Confidence: medium.* Rank \#12939. MSC 37G25 (Bifurcations connected with nontransversal intersection in dynamical systems), 37G15. arXiv math.DS, nlin.CD. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A blue-sky catastrophe is a codimension-1 nonlocal bifurcation of flows in dimension ≥ 3 in which a stable periodic orbit disappears as both its period and its arc length diverge to infinity while staying inside a bounded compact region.

**Problem.** Unlike planar homoclinic loops where length stays bounded, Turaev–Shilnikov proved that a saddle-node periodic orbit with non-homoclinic contracting return map produces a structurally stable codimension-1 blue-sky catastrophe.

**How the definition helps.** By winding the unstable manifold of a saddle-node cycle densely around a solid-torus handle before returning, trajectories make unboundedly many turns before closing up as μ → 0⁺, forcing both period and length to blow up smoothly without hitting any equilibrium (our own). Verifying hyperbolicity of the transverse return contraction guarantees codimension-1 robustness (our own).

**Wikipedia:** [Blue sky catastrophe](https://en.wikipedia.org/wiki/Blue_sky_catastrophe). It says: “The blue sky catastrophe is a form of orbital indeterminacy, and an element of bifurcation theory.”

**Sources:**

- D. V. Turaev and L. P. Shilnikov, Blue sky catastrophes, Dokl. Math. 51 (1995) 404–407

### Freidlin–Wentzell action functionals quantify rare noise-driven escapes variationally

**Remember:** The Freidlin–Wentzell action I(φ) = (1/2)∫\|φ′ − b(φ)\|² dt pins down small-noise escapes variationally.

*True by definition.* Rank \#8614. MSC 37H30 (Stability theory for random and stochastic dynamical systems), 60F10, 34F05. arXiv math.PR, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For dX<sub>t</sub><sup>ε</sup> = b(X<sub>t</sub><sup>ε</sup>) dt + √ε dW<sub>t</sub>, the Freidlin–Wentzell action functional is I<sub>T</sub>(φ) = (1/2) ∫₀<sup>T</sup> \|φ′(t) − b(φ(t))\|² dt, and the quasipotential V(x₀, y) = inf<sub>T, φ: x₀→y</sub> I<sub>T</sub>(φ) measures the minimal noise cost to reach y from x₀.

**Problem.** Sample paths satisfy a large deviation principle with rate function I<sub>T</sub>, so as ε → 0 trajectories exiting a domain concentrate around minimizers of I<sub>T</sub> and exit times scale as exp(inf<sub>y∈∂D</sub> V(x₀, y)/ε) (Freidlin–Wentzell theorem).

**How the definition helps.** Replacing probabilistic path-space estimates by a deterministic Lagrangian action I<sub>T</sub> reduces rare stochastic escapes, exit locations, and invariant-measure concentration among multiple attractors to classical calculus of variations (our own). Proving the large deviation upper and lower bounds relies on exponential tightness and Girsanov change of measure (our own).

**Wikipedia:** [Freidlin–Wentzell theorem](https://en.wikipedia.org/wiki/Freidlin%E2%80%93Wentzell_theorem). It says: “the Freidlin–Wentzell theorem gives an estimate for the probability that a (scaled-down) sample path of an Itō diffusion will stray far from the mean path. This statement is made precise using rate functions.”

**Sources:**

- M. I. Freidlin and A. D. Wentzell, Random Perturbations of Dynamical Systems, 3rd ed., Springer (2012)

### Irreducible non-compact random matrix products have positive Lyapunov exponent

**Remember:** Forbidding compact subgroups and invariant subspace unions forces SL(d, ℝ) random products to grow.

*Rules out counterexamples. Confidence: medium.* Rank \#8701. MSC 37H15 (Random dynamical systems aspects of multiplicative ergodic theory, Lyapunov exponents), 60B20. arXiv math.DS, math.PR. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For an i.i.d. sequence of matrices A<sub>n</sub> ∈ SL(d, ℝ) with E\[log⁺‖A₁‖\] &lt; ∞, the top Lyapunov exponent λ₁ = lim<sub>n→∞</sub> (1/n) log ‖A<sub>n</sub> ⋯ A₁‖ measures the exponential growth rate of random matrix products.

**Problem.** If the closed subgroup generated by the support of A₁ is non-compact and strongly irreducible (preserves no finite union of proper subspaces), then λ₁ &gt; 0 strictly (Furstenberg's theorem), powering Anderson localization in 1D.

**How the definition helps.** Expressing λ₁ as an integral over stationary measures ν on projective space ℙ<sup>d−1</sup> (the Furstenberg boundary) shows λ₁ = 0 would force every A in the support to preserve ν, which is impossible once non-compactness and strong irreducibility exclude invariant metrics and finite projective supports (our own). Proving simplicity of the entire Lyapunov spectrum requires Guivarc'h–Raugi contraction (our own).

**Wikipedia:** [Furstenberg boundary](https://en.wikipedia.org/wiki/Furstenberg_boundary). It says: “the Furstenberg boundary is a notion of boundary associated with a group. It is named for Harry Furstenberg, who introduced it in a series of papers beginning in 1963”

**Sources:**

- H. Furstenberg, Noncommuting random products, Trans. Amer. Math. Soc. 108 (1963) 377–428

### Pullback limits freeze the noise path so random attractors stay compact

**Remember:** Rewinding noise to θ<sub>−t</sub>ω and evolving to time 0 freezes the noise path so compact random attractors exist.

*Makes the theorem clean to state or prove.* Rank \#13534. MSC 37H05 (General theory of random and stochastic dynamical systems), 37H30. arXiv math.DS, math.PR. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a random dynamical system φ over a noise flow θₜ, the pullback attractor 𝒜(ω) is a random compact invariant set satisfying φ(t, ω)𝒜(ω) = 𝒜(θₜω) that attracts every bounded set B in the pullback sense: dist(φ(t, θ<sub>−t</sub>ω)B, 𝒜(ω)) → 0 as t → ∞.

**Problem.** Crauel–Flandoli theorem: if a random dynamical system possesses a random compact pullback absorbing set K(ω), then it has a unique random compact pullback attractor 𝒜(ω) = ⋂<sub>s≥0</sub> cl(⋃<sub>t≥s</sub> φ(t, θ<sub>−t</sub>ω)K(θ<sub>−t</sub>ω)).

**How the definition helps.** Forward limits wander forever as new noise arrives, preventing a fixed compact target (our own). Rewinding the start to −t while fixing arrival at time 0 lands every trajectory in the same compact fiber K(ω), so nested closures intersect in a unique random compact attractor matching the deterministic attractor when noise vanishes (our own).

**Wikipedia:** [Pullback attractor](https://en.wikipedia.org/wiki/Pullback_attractor). It says: “instead of looking t seconds into the "future", and considering the limit as t → +∞, one "rewinds" the noise t seconds into the "past", and evolves the system forward to the present time. ... If a random dynamical system has a compact random absorbing set K, then the random global attractor is given by”

**Sources:**

- H. Crauel and F. Flandoli, Attractors for random dynamical systems, Probab. Theory Related Fields 100 (1994) 365–393
- H. Crauel, A. Debussche, and F. Flandoli, Random attractors, J. Dynam. Differential Equations 9 (1997) 307–341

### Diophantine frequencies bound the small divisors, so KAM tori survive

**Remember:** Requiring \|ω · k\| ≥ γ/‖k‖<sup>τ</sup> tames small divisors in Newton iteration, keeping KAM tori under perturbation.

*Rules out counterexamples. Confidence: medium.* Rank \#3461. MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 37C55, 70H08. arXiv math.DS, math.SG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A frequency vector ω in ℝᵈ is Diophantine if it stays quantitatively away from every resonance ω · k = 0. Precisely, some γ, τ &gt; 0 make \|ω · k\| at least γ divided by ‖k‖ to the power τ for every nonzero integer vector k.

**Problem.** Near a regular torus of a real-analytic integrable Hamiltonian, assume the frequency map has invertible derivative and the torus has Diophantine frequency ω. Every sufficiently small analytic Hamiltonian perturbation on a fixed complex neighborhood retains an invariant torus with frequency ω.

**How the definition helps.** Each KAM step divides Fourier coefficients by ω · k, and the bound keeps these small divisors only polynomially small, which analyticity absorbs (our own). The analytic KAM theorem iterates this estimate to get the perturbed torus. At a resonance ω · k = 0, the corresponding Fourier equation can have no solution (our own).

**Wikipedia:** [Kolmogorov–Arnold–Moser theorem](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold%E2%80%93Moser_theorem). It says: “Surviving tori meet the non-resonance condition, i.e., they have sufficiently irrational frequencies.”

**Sources:** none listed.

### Symplectic Floer homology makes periodic Hamiltonian orbits a topological invariant

**Remember:** Counting J-holomorphic cylinders between 1-periodic orbits yields Floer homology isomorphic to H\_\*(M).

*Makes the theorem clean to state or prove.* Rank \#833. MSC 37J12 (Fixed points and periodic points of finite-dimensional Hamiltonian and Lagrangian systems), 53D40, 37J46. arXiv math.SG, math.DS. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Symplectic Floer homology HF\_\*(M, H) is the homology of a chain complex generated by contractible 1-periodic orbits of a nondegenerate Hamiltonian H<sub>t</sub>, with differential counting finite-energy Floer trajectories (perturbed J-holomorphic cylinders) between orbits of Conley–Zehnder index difference 1.

**Problem.** Floer homology is independent of H and J and is isomorphic to the singular homology H\_\*(M), immediately forcing the number of nondegenerate 1-periodic orbits to be at least ∑ b<sub>k</sub>(M).

**How the definition helps.** Although the symplectic action functional has infinite Morse index and coindex (defeating ordinary Morse theory), relative index differences are finite and Floer's elliptic gradient-flow PDE isolates compact moduli spaces of connecting cylinders whose homology matches H\_\*(M) by continuation to a C²-small Morse function (our own). Compactifying sphere bubbling and transversality carries the main analytic load (our own).

**Wikipedia:** [Floer homology](https://en.wikipedia.org/wiki/Floer_homology). It says: “Andreas Floer introduced the first version of Floer homology, now called symplectic Floer homology, in his 1988 proof of the Arnold conjecture in symplectic geometry.”

**Sources:**

- M. Audin and M. Damian, Morse Theory and Floer Homology, Springer (2014)

### Hamiltonian isotopy forces fixed points bounded below by manifold topology

**Remember:** Requiring time-dependent Hamiltonian generation turns fixed points into critical points of loop action.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5175. MSC 37J12 (Fixed points and periodic points of finite-dimensional Hamiltonian and Lagrangian systems), 53D40. arXiv math.SG, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Hamiltonian diffeomorphism of a closed symplectic manifold (M, ω) is the time-1 flow of a smooth 1-periodic Hamiltonian H<sub>t</sub>: M → ℝ, excluding non-Hamiltonian symplectic translations like irrational torus shifts.

**Problem.** Every nondegenerate Hamiltonian diffeomorphism of a closed symplectic manifold (M, ω) has at least as many fixed points as the sum of the Betti numbers of M (Arnold conjecture, proved by Floer, Fukaya–Ono, and Liu–Tian).

**How the definition helps.** General symplectomorphisms (like rotations of T²) need have zero fixed points; restricting to exact Hamiltonian flows puts 1-periodic orbits in bijection with critical points of the symplectic action functional on the loop space, where Morse-type homology gives the topological lower bound (our own). Making that infinite-dimensional Morse theory rigorous required Floer homology and virtual perturbation of J-holomorphic curves (our own).

**Wikipedia:** [Arnold conjecture](https://en.wikipedia.org/wiki/Arnold_conjecture). It says: “The Arnold conjecture, named after mathematician Vladimir Arnold, is a mathematical conjecture in the field of symplectic geometry, a branch of differential geometry.”

**Sources:**

- A. Floer, Symplectic fixed points and holomorphic spheres, Comm. Math. Phys. 120 (1989) 575–611

### Whiskered-torus chains enable Arnold diffusion above two degrees of freedom

**Remember:** Above 2 DOF, N-tori do not separate (2N − 1)-shells, letting orbits drift O(1) along whiskered chains.

*Rules out counterexamples.* Rank \#10162. MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 70H08. arXiv math.DS, math.SG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Arnold diffusion is the O(1) drift of action variables in an arbitrarily small perturbation H(I, θ) = H₀(I) + ε H₁(I, θ) of an integrable Hamiltonian with N ≥ 3 degrees of freedom.

**Problem.** Unlike 2-DOF systems where KAM 2-tori wall off 3D energy shells, for N ≥ 3 there exist arbitrarily small analytic perturbations with orbits whose actions drift by order O(1) along a chain of intersecting hyperbolic (whiskered) tori (Arnold's 1964 mechanism).

**How the definition helps.** In dimension 2N − 1 ≥ 5, N-dimensional KAM tori have codimension ≥ 2 and leave a connected resonant web; linking hyperbolic lower-dimensional tori whose unstable and stable whiskers intersect transversely creates a shadowing highway across actions (our own). Proving that Arnold diffusion occurs for generic perturbations (not just Arnold's a priori unstable model) requires Mather variational methods and intricate resonance-crossing control (our own).

**Wikipedia:** [Arnold diffusion](https://en.wikipedia.org/wiki/Arnold_diffusion). It says: “It occurs in systems with more than N=2 degrees of freedom, since the N-dimensional invariant tori do not separate the 2N-1 dimensional phase space any more.”

**Sources:**

- V. I. Arnold, Instability of dynamical systems with several degrees of freedom, Sov. Math. Dokl. 5 (1964) 581–585

### Non-abelian differential Galois groups obstruct meromorphic Hamiltonian integrability

**Remember:** Linearizing along an orbit gives a differential Galois group that must have abelian G⁰ if integrable.

*Rules out counterexamples.* Rank \#7943. MSC 37J30 (Obstructions to integrability for finite-dimensional Hamiltonian and Lagrangian systems (nonintegrability criteria)), 12H05, 37J35. arXiv math.DS, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Given a particular non-constant solution Γ of a complex Hamiltonian system, its normal variational equation is a linear ODE along Γ whose symmetry group of solution-field automorphisms is an algebraic Lie group, the differential Galois group G.

**Problem.** If a Hamiltonian system is meromorphically completely integrable near Γ, then the identity component G⁰ of the differential Galois group of its variational equation must be abelian (Morales–Ramis theorem, generalizing Ziglin's monodromy criterion).

**How the definition helps.** Commuting first integrals induce commuting symmetries of the linearized variational equation, forcing the Lie algebra of G⁰ to be abelian—so checking non-commutativity of a single explicit hypergeometric ODE (via Kovacic's algorithm) proves nonintegrability of the three-body problem and rigid-body cases systematically (our own). Higher-order variational equations tighten the obstruction when the first-order group happens to be abelian (our own).

**Wikipedia:** [Differential Galois theory](https://en.wikipedia.org/wiki/Differential_Galois_theory). It says: “the Galois group in differential Galois theory is an algebraic group, whereas in algebraic Galois theory, it is a profinite group equipped with the Krull topology.”

**Sources:**

- J. J. Morales-Ruiz, Differential Galois Theory and Non-Integrability of Hamiltonian Systems, Birkhäuser (1999)

### Contact type gives Viterbo's periodic-orbit theorem

**Remember:** A transverse vector field expanding ω at unit rate gives a symplectic condition guaranteeing a closed orbit.

*Rules out counterexamples. Confidence: medium.* Rank \#12532. MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 53D10. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A hypersurface S has contact type when some vector field Y near S crosses S transversally and expands the symplectic form ω at unit rate. Unit rate means that the rate of change of ω along the flow of Y equals ω. Star-shaped hypersurfaces in ℝ²ⁿ have contact type, with Y half the radial vector field.

**Problem.** Every compact hypersurface of contact type in ℝ²ⁿ carries a closed characteristic. This is a periodic orbit of every Hamiltonian flow that has the hypersurface as a regular energy level.

**How the definition helps.** The flow of Y carries S to nearby hypersurfaces with the same characteristic dynamics, so a closed characteristic on any of them gives one on S (our own). Contact type is Weinstein's version of Rabinowitz's star-shaped condition that symplectic maps preserve, and Viterbo's variational proof uses it (our own). Without it the theorem fails: smooth compact energy surfaces in ℝ⁶, and C² ones in ℝ⁴, may lack closed characteristics (our own).

**Wikipedia:** [Weinstein conjecture](https://en.wikipedia.org/wiki/Weinstein_conjecture), [Seifert conjecture](https://en.wikipedia.org/wiki/Seifert_conjecture). It says: “The Weinstein conjecture was first proved for contact hypersurfaces in ℝ²ⁿ in 1986 by Viterbo”

**Sources:**

- [A. Weinstein, On the hypotheses of Rabinowitz' periodic orbit theorems, J. Differential Equations 33 (1979) 353–358](https://doi.org/10.1016/0022-0396(79)90070-6)
- [C. Viterbo, A proof of Weinstein's conjecture in ℝ²ⁿ, Ann. Inst. H. Poincaré Anal. Non Linéaire 4 (1987) 337–356](https://doi.org/10.1016/s0294-1449(16)30363-8)
- [V. L. Ginzburg and B. Z. Gürel, A C²-smooth counterexample to the Hamiltonian Seifert conjecture in ℝ⁴, Ann. of Math. 158 (2003) 953–976](https://doi.org/10.4007/annals.2003.158.953)
- [V. L. Ginzburg, The Hamiltonian Seifert conjecture: examples and open problems, European Congress of Mathematics (2001) 547–555](https://doi.org/10.1007/978-3-0348-8266-8_47)

### Dynamical convexity yields a global surface of section on star-shaped 3-spheres

**Remember:** Conley–Zehnder index ≥ 3 on closed orbits replaces convexity to yield a global disk section in ℝ⁴.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11672. MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 53D10, 37J55. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A star-shaped hypersurface in ℝ⁴ is dynamically convex when every periodic orbit of the Hamiltonian flow on it has Conley–Zehnder index at least 3. This index is an integer that measures how much nearby orbits wind around the orbit. Unlike convexity, the condition is unchanged by symplectomorphisms, the maps that preserve the symplectic form.

**Problem.** Every dynamically convex star-shaped hypersurface in ℝ⁴ has a global surface of section, a disk bounded by one orbit that all others cross repeatedly. So the flow reduces to an area-preserving map of the open disk (Hofer, Wysocki and Zehnder, 1998).

**How the definition helps.** The proof uses convexity only through this index bound, which controls the holomorphic curves, solutions of a Cauchy–Riemann equation, that sweep out the section (our own). A short index estimate shows that strictly convex hypersurfaces are dynamically convex, but the hard work stays in the analysis of the curves (our own).

**Paper or page:** [On closed characteristics of minimal action on a convex three-sphere](https://arxiv.org/abs/2412.01777). It says: “Let X ⊂ ℝ⁴ be a nondegenerate dynamically convex domain and let γ be a simple periodic orbit whose underlying transverse knot type admits a positively immersed symplectic disk. Then γ bounds a global surface of section.”

**Sources:**

- [H. Hofer, K. Wysocki and E. Zehnder, The dynamics on three-dimensional strictly convex energy surfaces, Ann. of Math. 148 (1998) 197–289](https://doi.org/10.2307/120994)
- [On closed characteristics of minimal action on a convex three-sphere, arXiv:2412.01777](https://arxiv.org/abs/2412.01777)

### Casimirs of different brackets in a Poisson pencil automatically commute

**Remember:** In an affine bracket pencil A + λB, Casimirs at two distinct shifts commute for every λ.

*True by definition.* Rank \#11876. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 53D17, 37J37. arXiv math.SG, math.DS. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Poisson pencil is a family of brackets 𝒜 + λℬ in which every member, and ℬ itself, is a Poisson bracket. A Casimir of one member is a function whose bracket with every function vanishes for that member.

**Problem.** Let f be a Casimir of 𝒜 + μℬ and g a Casimir of 𝒜 + νℬ, with μ ≠ ν. Then f and g Poisson-commute for every bracket of the pencil.

**How the definition helps.** The bracket of f and g is affine in λ, and the Casimirs make it vanish at μ and ν, so it vanishes for every λ (our own). For the Lie–Poisson bracket and a constant bracket, this shows that Mishchenko and Fomenko's shifted integrals with different shifts commute (our own). The work moves to Casimirs of one bracket, which need a limit argument and a regular bracket, as in the paper's theorem (our own).

**Paper or page:** [Integrability of bi-Hamiltonian systems using Casimir functions and characteristic polynomials](https://arxiv.org/abs/2410.11032). It says: “are in involution w.r.t. all brackets from the pencil 𝒜\_λ = 𝒜 + λℬ, λ ∈ ℂ̄.”

**Sources:**

- [Integrability of bi-Hamiltonian systems using Casimir functions and characteristic polynomials, arXiv:2410.11032](https://arxiv.org/abs/2410.11032)

### Algebraic complete integrability makes solutions meromorphic in complex time

**Remember:** Affine abelian-variety fibers with linear flows make every coordinate meromorphic in complex time.

*True by definition. Confidence: medium.* Rank \#2514. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J38, 14H70. arXiv math.DS, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex integrable system is algebraically completely integrable when each generic level set is an abelian variety with a divisor, a hypersurface, removed. An abelian variety is a compact complex torus cut out by polynomial equations. The Hamiltonian vector fields must be translation invariant on that torus.

**Problem.** For an algebraically completely integrable system, each coordinate of a generic solution extends to a meromorphic function of complex time. Some coordinate has a pole exactly at the times when the solution meets the removed divisor.

**How the definition helps.** On the torus each flow is a straight line z₀ + tv, and each coordinate is a meromorphic function of the torus point (our own). So each coordinate is meromorphic in t, with poles where the line meets the removed divisor (our own). The work moves into proving that a given system, such as the Kowalevski top, is algebraically completely integrable (our own).

**Wikipedia:** [Integrable system](https://en.wikipedia.org/wiki/Integrable_system). It says: “is an affine part of an abelian variety (usually the jacobian of a spectral curve)”

**Sources:**

- [M. Adler, P. van Moerbeke and P. Vanhaecke, Algebraic Integrability, Painlevé Geometry and Lie Algebras, Springer (2004)](https://doi.org/10.1007/978-3-662-05650-9)

### Nondegenerate singularities split into elliptic, hyperbolic, and focus-focus blocks

**Remember:** Integral Hessians spanning a Cartan subalgebra split singularities into Williamson's three blocks.

*True by definition. Confidence: medium.* Rank \#12145. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J39, 70H06. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point where all n integrals have zero differential is nondegenerate when their Hessians span a Cartan subalgebra of the quadratic forms. These forms make a Lie algebra under the Poisson bracket, and a Cartan subalgebra is a maximal commutative subalgebra of elements diagonalizable over ℂ. Points of higher rank are treated the same way after the regular directions are split off.

**Problem.** At a nondegenerate critical point there are symplectic coordinates in which suitable combinations of the integrals agree, to second order, with standard blocks. Elliptic blocks are x² + ξ², hyperbolic blocks are xξ, and focus-focus pairs are x₁ξ₂ − x₂ξ₁ and x₁ξ₁ + x₂ξ₂.

**How the definition helps.** Williamson's classification of the Cartan subalgebras of the symplectic Lie algebra lists exactly these blocks, so the second-order model is that classification restated (our own). Asking only that the Hessians be independent would allow nilpotent parts such as ξ², which match no block (our own). The hard work moves into Eliasson's theorem and its sequels, which upgrade the model to a smooth symplectic normal form (our own).

**Paper or page:** [Asymptotics of action variables near semi-toric singularities](https://arxiv.org/abs/1412.2414). It says: “The theorem introduces three classes of possible “components” at a critical point (apart from the regular components ξᵢ) : elliptic (the eᵢ's), hyperbolic (the hᵢ's), and focus-focus (the couples fᵢ = (f¹ᵢ,f²ᵢ)).”

**Sources:**

- [J. Williamson, On the algebraic problem concerning the normal forms of linear dynamical systems, Amer. J. Math. 58 (1936) 141](https://doi.org/10.2307/2371062)
- [L. H. Eliasson, Normal forms for Hamiltonian systems with Poisson commuting integrals—elliptic case, Comment. Math. Helv. 65 (1990) 4–35](https://doi.org/10.1007/BF02566590)

### Quasi-convexity gives exponentially long stability of actions

**Remember:** Definiteness of ∇²h orthogonal to ∇h traps resonant action drift by energy conservation for exponential times.

*Rules out counterexamples. Confidence: medium.* Rank \#13495. MSC 37J40 (Perturbations of finite-dimensional Hamiltonian systems, normal forms, small divisors, KAM theory, Arnol'd diffusion), 70H08. arXiv math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Write an integrable Hamiltonian with n degrees of freedom as h(I), a function of the action variables I that label its invariant tori. It is quasi-convex when its Hessian is definite on directions orthogonal to its gradient ∇h, the frequency vector. So h changes quadratically when the actions move orthogonally to the frequencies.

**Problem.** Take h analytic and quasi-convex, and perturb it to h(I) + εf(I, θ) with f analytic and ε small. Every orbit keeps its actions within Cε to the power 1/(2n) of their start for a time exp(cε to the power −1/(2n)).

**How the definition helps.** Near a resonance the actions drift only orthogonally to the frequencies, where quasi-convexity makes h change quadratically, so energy conservation stops them (our own). Without it the estimate fails, for example for (I₁² − I₂²)/2 + ε sin(θ₁ + θ₂) (our own). From I₁ = I₂ and θ₁ + θ₂ = 0, both actions fall at speed ε and move far by time 1/ε (our own).

**Wikipedia:** [Nekhoroshev estimates](https://en.wikipedia.org/wiki/Nekhoroshev_estimates). It says: “The Nekhoroshev estimates tell us that, nonetheless, all solutions stay close to their integrable counterparts for an exponentially long time.”

**Sources:**

- [J. Pöschel, Nekhoroshev estimates for quasi-convex Hamiltonian systems, Math. Z. 213 (1993) 187–216](https://doi.org/10.1007/BF03025718)

### Period lattices make monodromy obstruct global action–angle coordinates

**Remember:** Global action variables fix a 2π-periodic lattice basis, so nontrivial monodromy around a loop forbids them.

*True by definition.* Rank \#12118. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 37J39. arXiv math.DS, math.SG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take a regular value with a compact connected fibre. The times t in ℝⁿ at which the commuting flows return every point of the fibre to itself form the period lattice. Hamiltonian monodromy is the change of basis of the lattice after one trip around a loop of regular values.

**Problem.** If the monodromy around a loop of regular values is not the identity, no action–angle coordinates exist over that loop. Such coordinates would make every motion a uniform rotation on its torus.

**How the definition helps.** The flows of action variables have period 2π, so they would give a basis of the period lattice that returns unchanged around the loop (our own). Nontrivial monodromy rules them out at once, and Duistermaat found a second obstruction, a Chern class of the torus bundle (our own). The work moves into computing the monodromy of a given system, such as the spherical pendulum (our own).

**Wikipedia:** [Hans Duistermaat](https://en.wikipedia.org/wiki/Hans_Duistermaat). It says: “Duistermaat introduced the notion of monodromy in Hamiltonian systems as obstruction to the existence of global action-angle coordinates”

**Sources:**

- [J. J. Duistermaat, On global action-angle coordinates, Comm. Pure Appl. Math. 33 (1980) 687–706](https://doi.org/10.1002/cpa.3160330602)

### Excluding hyperbolic blocks makes every semitoric fiber connected

**Remember:** Excluding hyperbolic singularities in a proper circle-invariant 4D system forces connected fibers.

*Rules out counterexamples. Confidence: medium.* Rank \#12862. MSC 37J35 (Completely integrable finite-dimensional Hamiltonian systems, integration methods, integrability tests), 53D20, 37J39. arXiv math.SG, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A semitoric system on a 4-manifold is an integrable system (J, H) in which J generates a circle action and is proper. Proper means that preimages of compact sets are compact. Every singular point must be nondegenerate with only elliptic or focus-focus blocks, so no hyperbolic block occurs.

**Problem.** Every fibre of a semitoric system is connected (Vũ Ngọc, 2007).

**How the definition helps.** Without hyperbolic blocks, H has no saddles on the surfaces J⁻¹(α)/S¹, and Morse theory there gives connected fibres (our own). On T\*S¹ × S², take J the cylinder momentum p and H a function on S² with two maxima, one saddle and one minimum (our own). Then J is proper, yet for values of H between the saddle and the lower maximum each fibre is two disjoint tori (our own).

**Paper or page:** [Connectedness of fibers beyond semitoric systems I: the non-degenerate case](https://arxiv.org/abs/2402.05814). It says: “Let (M, ω, 𝔱 × ℝ, f = (Φ, g)) be a semitoric system so that Φ is proper. Then the level set f⁻¹(α, c) = Φ⁻¹(α) ∩ g⁻¹(c) is connected for all (α, c) ∈ 𝔱\* × ℝ.”

**Sources:**

- [S. Vũ Ngọc, Moment polytopes for symplectic manifolds with monodromy, Adv. Math. 208 (2007) 909–934](https://doi.org/10.1016/j.aim.2006.04.004)
- [Connectedness of fibers beyond semitoric systems I: the non-degenerate case, arXiv:2402.05814](https://arxiv.org/abs/2402.05814)

### Symplectic asphericity excludes sphere rotations from the Conley conjecture

**Remember:** Vanishing of ω and c₁ on all spheres makes action disk-independent and excludes irrational S² rotations.

*Rules out counterexamples. Confidence: medium.* Rank \#13252. MSC 37J46 (Periodic, homoclinic and heteroclinic orbits of finite-dimensional Hamiltonian systems), 37J12, 53D40. arXiv math.SG, math.DS. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A closed symplectic manifold is symplectically aspherical when the symplectic form and the first Chern class both integrate to zero over every sphere in it. The first Chern class measures how the tangent bundle twists. Tori and surfaces of positive genus qualify, but the two-sphere does not, since its symplectic form gives it positive area.

**Problem.** Every Hamiltonian diffeomorphism, the time-one map of a time-dependent Hamiltonian flow, of a closed symplectically aspherical manifold has infinitely many periodic points (Ginzburg, 2010).

**How the definition helps.** Asphericity makes the action and the index of a contractible periodic orbit independent of the disk it bounds, so both are well-defined numbers (our own). It also excludes the sphere, where an irrational rotation has only its two poles as periodic points. The proof stays hard, and the work lies in Ginzburg's argument with Floer homology (our own).

**Wikipedia:** [Conley conjecture](https://en.wikipedia.org/wiki/Conley_conjecture). It says: “a rotation of a round sphere S² by an angle equal to an irrational multiple of π, which is a Hamiltonian diffeomorphism, has only 2 geometrically different periodic points.”

**Sources:**

- [V. L. Ginzburg, The Conley conjecture, Ann. of Math. 172 (2010) 1129–1183](https://doi.org/10.4007/annals.2010.172.1129)
- [N. Hingston, Subharmonic solutions of Hamiltonian equations on tori, Ann. of Math. 170 (2009) 529–560](https://doi.org/10.4007/annals.2009.170.529)

### Solving the KP equation characterizes Jacobians of curves in the Schottky problem

**Remember:** Shiota's theorem characterizes curve Jacobians by the single condition that 2 ∂<sub>x</sub>² log θ solves KP.

*True by definition.* Rank \#6179. MSC 37K20 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with algebraic geometry, complex analysis, and special functions), 14H42, 14K25. arXiv math.AG, nlin.SI. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The Schottky problem asks which g × g symmetric period matrices Ω with Im Ω &gt; 0 arise as the Jacobian of an algebraic curve of genus g rather than a general principally polarized abelian variety.

**Problem.** An indecomposable principally polarized abelian variety with theta function θ(z; Ω) is the Jacobian of a smooth curve if and only if there exist vectors U, V, W (U ≠ 0) and a constant c such that u(x, y, t) = 2 ∂<sub>x</sub>² log θ(Ux + Vy + Wt + z) + c solves the KP equation (Shiota's theorem).

**How the definition helps.** Krichever's construction shows every smooth curve produces a KP theta solution via its Baker–Akhiezer function, while Shiota inverted the hierarchy to show that the single KP PDE already forces the Kummer variety to admit trisecant lines and hence come from a curve (our own). This solved a century-old problem in algebraic geometry using soliton PDEs (our own).

**Wikipedia:** [Schottky problem](https://en.wikipedia.org/wiki/Schottky_problem). It says: “the Schottky problem, named after Friedrich Schottky, is a classical question of algebraic geometry, asking for a characterisation of Jacobian varieties amongst abelian varieties.”

**Sources:**

- T. Shiota, Characterization of Jacobian varieties in terms of soliton equations, Invent. Math. 83 (1986) 333–382

### Tau-functions turn soliton PDE hierarchies into Hirota bilinear identities

**Remember:** Writing u = 2 ∂<sub>x</sub>² log τ turns KdV and KP hierarchies into quadratic Hirota–Plücker bilinear identities.

*True by definition.* Rank \#3354. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 37K20, 35G55. arXiv nlin.SI, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A tau-function τ(t₁, t₂, …) of an integrable hierarchy is a potential whose second logarithmic derivatives (such as u = 2 ∂<sub>x</sub>² log τ for KdV and KP) solve the nonlinear PDE, while τ itself satisfies Hirota's quadratic bilinear differential equations.

**Problem.** Every multi-soliton, rational, and finite-gap solution of the KP and KdV hierarchies corresponds to an explicit tau-function—a simple exponential sum for N-solitons—satisfying the Plücker relations of the infinite-dimensional Sato Grassmannian (Sato's theorem).

**How the definition helps.** Substituting u = 2 ∂<sub>x</sub>² log τ cancels the moving poles of solutions and replaces nonlinear PDEs by homogeneous quadratic Hirota identities where linear combinations of exponentials truncate automatically into exact N-soliton formulas (our own). Identifying tau-functions with vertex-operator matrix elements links soliton hierarchies to representation theory and moduli spaces of curves (our own).

**Wikipedia:** [Tau function (integrable systems)](https://en.wikipedia.org/wiki/Tau_function_%28integrable_systems%29). It says: “given any τ-function satisfying a Hirota-type system of bilinear equations (see § Hirota bilinear residue relation for KP tau functions below), the corresponding solutions of the equations of the integrable hierarchy are explicitly expressible in terms of it”

**Sources:**

- T. Miwa, M. Jimbo, and E. Date, Solitons: Differential Equations, Symmetries and Infinite Dimensional Algebras, Cambridge Univ. Press (2000)

### Riemann theta functions on spectral curves give explicit finite-gap PDE solutions

**Remember:** Evaluating −2 ∂<sub>x</sub>² log θ on a hyperelliptic Jacobian yields explicit quasi-periodic finite-gap KdV waves.

*True by definition.* Rank \#502. MSC 37K20 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with algebraic geometry, complex analysis, and special functions), 14H70. arXiv nlin.SI, math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A finite-gap (algebro-geometric) potential for KdV is a periodic or quasi-periodic potential whose Hill operator −∂<sub>x</sub>² + u has only finitely many (g) instability gaps, defining a genus-g hyperelliptic spectral curve Σ.

**Problem.** Every g-gap solution of KdV is given explicitly by the Its–Matveev formula u(x, t) = −2 ∂<sub>x</sub>² log θ(Ux + Vt + z₀) + c using the Riemann theta function of Σ, linearizing the nonlinear PDE onto straight lines on the g-torus Jac(Σ) (Novikov–Dubrovin–Its–Matveev–Krichever).

**How the definition helps.** The Baker–Akhiezer eigenfunction has prescribed essential singularity at infinity and g poles whose motion is linearized by the Abel–Jacobi map, so Riemann's theta-divisor theorem expresses u directly as a logarithmic derivative of θ (our own). Approximating arbitrary smooth periodic potentials by finite-gap potentials proves denseness of finite-gap tori in L²(𝕋) (Marchenko–Ostrovskii) (our own).

**Wikipedia:** [Theta function](https://en.wikipedia.org/wiki/Theta_function). It says: “theta functions are special functions of several complex variables. Fundamentally, they are a family of continuous functions which encode the behavior of discrete multi-dimensional periodic systems”

**Sources:**

- E. D. Belokolos, A. I. Bobenko, V. Z. Enol'skii, A. R. Its, and V. B. Matveev, Algebro-Geometric Approach to Nonlinear Integrable Equations, Springer (1994)

### The Virasoro central extension realizes the second KdV bracket as coadjoint flow

**Remember:** Adding the Gelfand–Fuks cocycle turns Diff(S¹) coadjoint flow into Magri's second Hamiltonian KdV bracket.

*True by definition.* Rank \#3814. MSC 37K30 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with infinite-dimensional Lie algebras and other algebraic structures), 17B68, 37K65. arXiv math-ph, nlin.SI. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Virasoro algebra is the unique nontrivial central extension of the Witt algebra of vector fields on S¹ by the Gelfand–Fuks 2-cocycle ∫ (f′g″ − f″g′) dx, with dual space identified with Hill operators c ∂<sub>x</sub>² + u(x).

**Problem.** The Lie–Poisson bracket on the dual of the Virasoro algebra is literally the second Hamiltonian (Magri) bracket of the KdV equation, making KdV an Euler–Arnold geodesic flow on the Bott–Virasoro group (Ovsienko–Khesin).

**How the definition helps.** Without the central extension, the coadjoint flow of Diff(S¹) produces only the dispersionless inviscid Burgers equation; the nontrivial central cocycle inserts the exact dispersive third-derivative term u<sub>xxx</sub> into the Hamiltonian operator c ∂<sub>x</sub>³ + 2u ∂<sub>x</sub> + u<sub>x</sub> (our own). Classifying coadjoint orbits of the Virasoro group reduces to classifying Hill's equations by monodromy (our own).

**Wikipedia:** [Virasoro algebra](https://en.wikipedia.org/wiki/Virasoro_algebra). It says: “the Virasoro algebra is a complex Lie algebra and the unique nontrivial central extension of the Witt algebra.”

**Sources:**

- B. Khesin and R. Wendt, The Geometry of Infinite-Dimensional Groups, Springer (2009)

### Infinite-dimensional KAM theory persists quasi-periodic solutions of Hamiltonian PDEs

**Remember:** Second Melnikov non-resonance on normal modes lets finite-dimensional KAM tori persist in perturbed PDEs.

*Rules out counterexamples. Confidence: medium.* Rank \#6257. MSC 37K55 (Perturbations, KAM theory for infinite-dimensional Hamiltonian and Lagrangian systems), 37J40, 35B15. arXiv math.AP, math.DS. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a perturbed integrable Hamiltonian PDE H = ∑ ω<sub>j</sub> I<sub>j</sub> + ε P(q, p) on a compact domain, infinite-dimensional KAM theory imposes Diophantine non-resonance not only on tangential frequencies k·ω but also on normal-mode combinations k·ω + Ω<sub>i</sub> ± Ω<sub>j</sub> (second Melnikov conditions).

**Problem.** For 1D nonlinear wave, Schrödinger, and KdV perturbations on a circle or interval, a positive-measure Cantor family of finite-dimensional invariant tori—giving genuine time-quasi-periodic PDE solutions—persists for small ε (Kuksin, Wayne, Craig–Wayne–Bourgain, Pöschel).

**How the definition helps.** Controlling the infinitely many normal modes requires bounding small denominators \|k·ω + Ω<sub>i</sub> − Ω<sub>j</sub>\| uniformly across all i, j ∈ ℕ; spectral asymptotics of 1D Sturm–Liouville operators separate normal frequencies linearly or quadratically so a Nash–Moser/KAM iteration converges (our own). In spatial dimension ≥ 2, huge eigenvalue multiplicities force Craig–Wayne–Bourgain multiscale Lyapunov–Schmidt analysis (our own).

**Wikipedia:** [Kolmogorov–Arnold–Moser theorem](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold%E2%80%93Moser_theorem). It says: “The Kolmogorov–Arnold–Moser (KAM) theorem is a result in dynamical systems about the persistence of quasiperiodic motions under small perturbations.”

**Sources:**

- S. B. Kuksin, Nearly Integrable Infinite-Dimensional Hamiltonian Systems, Lecture Notes in Math. 1556, Springer (1993)

### Affine Kac–Moody loop algebras generate Drinfeld–Sokolov integrable PDE hierarchies

**Remember:** Centrally extending loop algebras builds affine Kac–Moody algebras whose reductions yield soliton PDEs.

*True by definition.* Rank \#1972. MSC 37K30 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with infinite-dimensional Lie algebras and other algebraic structures), 17B67, 37K10. arXiv math.RT, nlin.SI. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An affine Lie algebra 𝔤̂ is the universal central extension of the loop algebra L𝔤 = 𝔤 ⊗ ℂ\[λ, λ⁻¹\] of a finite-dimensional simple Lie algebra 𝔤, equipped with a grading derivation d and a spectral parameter λ.

**Problem.** Every affine Kac–Moody algebra generates an entire family of integrable soliton hierarchies (generalized KdV, mKdV, and affine Toda equations) via Drinfeld–Sokolov Hamiltonian reduction of first-order Lax operators ∂<sub>x</sub> + q(x) + Λ.

**How the definition helps.** Introducing the loop parameter λ turns a finite Lie algebra into an infinite-dimensional graded algebra where the spectral parameter of the Lax pair is literally the loop variable, so principal Heisenberg subalgebras generate infinitely many commuting flows automatically (our own). Passing from 𝔤̂ to classical W-algebras captures the full reduced Poisson brackets (our own).

**Wikipedia:** [Affine Lie algebra](https://en.wikipedia.org/wiki/Affine_Lie_algebra). It says: “starting from a simple Lie algebra 𝔤, one considers the loop algebra, L𝔤, formed by the 𝔤-valued functions on a circle (interpreted as the closed string) with pointwise commutator.”

**Sources:**

- V. G. Drinfeld and V. V. Sokolov, Lie algebras and equations of Korteweg–de Vries type, J. Soviet Math. 30 (1985) 1975–2036

### The ADM foliation casts general relativity as a constrained Hamiltonian flow

**Remember:** Slicing spacetime into 3-metrics g<sub>ij</sub> and momenta π<sup>ij</sup> casts Einstein's equations as constrained Hamiltonians.

*Makes the theorem clean to state or prove.* Rank \#9924. MSC 37K65 (Hamiltonian systems on groups of diffeomorphisms and on manifolds of mappings and metrics), 83C05, 37K06. arXiv gr-qc, math.DG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Arnowitt–Deser–Misner (ADM) formalism decomposes a Lorentzian 4-spacetime into a 1-parameter family of spacelike slices with induced Riemannian 3-metric g<sub>ij</sub>, conjugate extrinsic-curvature momentum π<sup>ij</sup>, lapse N, and shift vector N<sup>i</sup>.

**Problem.** Einstein's vacuum equations split cleanly into evolution equations on the phase space T\* Riem(Σ) plus four elliptic Hamiltonian and momentum constraints (generating spacetime diffeomorphisms via N and N<sup>i</sup>), defining the conserved ADM mass of asymptotically flat spacetimes.

**How the definition helps.** Because the lapse N and shift N<sup>i</sup> appear without time derivatives in the Einstein–Hilbert Lagrangian, they act as Lagrange multipliers enforcing four first-class constraints whose Poisson brackets close into the Dirac hypersurface-deformation algebra (our own). Proving positivity of the resulting ADM boundary energy is the celebrated Schoen–Yau and Witten positive mass theorem (our own).

**Wikipedia:** [ADM formalism](https://en.wikipedia.org/wiki/ADM_formalism). It says: “The Arnowitt–Deser–Misner (ADM) formalism (named for its authors Richard Arnowitt, Stanley Deser and Charles W. Misner) is a Hamiltonian formulation of general relativity”

**Sources:**

- R. Arnowitt, S. Deser, and C. W. Misner, Dynamical structure and definition of energy in general relativity, Phys. Rev. 116 (1959) 1322–1330

### Frobenius manifolds encode bi-Hamiltonian hydrodynamic hierarchies via WDVV equations

**Remember:** A flat metric plus potential-derived tangent product turns WDVV associativity into bi-Hamiltonian PDEs.

*True by definition.* Rank \#7459. MSC 37K25 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with topology, geometry and differential geometry), 53D45, 37K10. arXiv math.DG, nlin.SI. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Frobenius manifold is a flat Riemannian manifold (M, η) whose tangent spaces carry a smooth commutative associative Frobenius algebra product c<sub>ij</sub><sup>k</sup> = η<sup>kl</sup> ∂<sub>i</sub> ∂<sub>j</sub> ∂<sub>l</sub> F derived from a single prepotential F.

**Problem.** Associativity of the tangent product is equivalent to the WDVV equations, and every semisimple Frobenius manifold canonically generates a bi-Hamiltonian dispersionless hierarchy and its unique tau-symmetric dispersive Dubrovin–Zhang hierarchy.

**How the definition helps.** Packaging the pencil of flat contravariant metrics (η, g) and structural constants inside one prepotential F makes compatibility of the Dubrovin–Novikov hydrodynamic Poisson brackets follow directly from flatness and associativity (our own). Constructing the higher-genus dispersive corrections links integrable PDEs directly to Gromov–Witten invariants and quantum cohomology (our own).

**Wikipedia:** [Frobenius manifold](https://en.wikipedia.org/wiki/Frobenius_manifold). It says: “a Frobenius manifold, introduced by Dubrovin, is a flat Riemannian manifold with a certain compatible multiplicative structure on the tangent space.”

**Sources:**

- B. Dubrovin, Geometry of 2D topological field theories, Lecture Notes in Math. 1620, Springer (1996) 120–348

### Hyperelliptic spectral curves turn periodic Hill spectra into algebraic geometry

**Remember:** Branching Bloch multipliers over 2g + 1 gap edges builds a hyperelliptic curve linearizing periodic KdV.

*Makes the theorem clean to state or prove.* Rank \#8213. MSC 37K20 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with algebraic geometry, complex analysis, and special functions), 14H70. arXiv math.AG, nlin.SI. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a g-gap periodic potential of the Hill operator −∂<sub>x</sub>² + u, the spectral curve is the hyperelliptic curve y² = ∏<sub>k=0</sub><sup>2g</sup> (λ − λ<sub>k</sub>) branched at the 2g + 1 simple periodic and anti-periodic eigenvalues.

**Problem.** The set of all real periodic potentials sharing the same g-gap periodic spectrum is a real g-dimensional torus (the real part of the Jacobian of the hyperelliptic curve), parameterized by one auxiliary Dirichlet eigenvalue moving in each spectral gap (McKean–van Moerbeke).

**How the definition helps.** Lifting the two-valued Floquet multiplier from the spectral λ-plane onto the double-sheeted hyperelliptic curve resolves the branch cuts at every gap edge, turning the nonlinear inverse periodic problem into linear Abel–Jacobi inversion (our own). Taking g → ∞ yields infinite-genus spectral curves for general smooth periodic KdV data (our own).

**Wikipedia:** [Hyperelliptic curve](https://en.wikipedia.org/wiki/Hyperelliptic_curve). It says: “a hyperelliptic curve is an algebraic curve of genus g &gt; 1, given by an equation of the form y2+h(x)y=f(x) where f(x) is a polynomial of degree n = 2g + 1 &gt; 4 or n = 2g + 2 &gt; 4 with n distinct roots”

**Sources:**

- H. P. McKean and P. van Moerbeke, The spectrum of Hill's equation, Invent. Math. 30 (1975) 217–274

### Birkhoff factorization in loop groups integrates soliton hierarchies by dressing

**Remember:** Factoring loops LG = L⁺G · L⁻G solves Lax flows and harmonic maps algebraically by dressing.

*True by definition.* Rank \#10363. MSC 37K30 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with infinite-dimensional Lie algebras and other algebraic structures), 22E67, 37K15. arXiv math.DG, nlin.SI. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The loop group LG = C<sup>∞</sup>(S¹, G) consists of smooth maps from the circle into a Lie group G, admitting a Birkhoff factorization g(λ) = g\_−(λ) g\_+(λ) on a dense open cell into loops extending holomorphically to \|λ\| &gt; 1 and \|λ\| &lt; 1.

**Problem.** Conjugating a trivial constant-coefficient flow e<sup>tΛ</sup> by a loop group element and applying Birkhoff factorization constructs exact solutions of integrable PDEs (Zakharov–Shabat dressing method) and classifies harmonic tori in symmetric spaces (Pressley–Segal; Terng–Uhlenbeck).

**How the definition helps.** Because the open Birkhoff cell factors every nearby loop uniquely into positive and negative frequency halves, the nonlinear Lax PDE reduces to simple exponential multiplication in LG followed by a linear Riemann–Hilbert splitting (our own). Non-factorizable boundary strata correspond to finite-time poles or blowup of the PDE solutions (our own).

**Wikipedia:** [Loop group](https://en.wikipedia.org/wiki/Loop_group). It says: “a loop group is, in the most common Lie-theoretic sense, the group LG = C∞(S1, G) of smooth maps from the circle S1 to a Lie group G, with multiplication defined pointwise.”

**Sources:**

- A. Pressley and G. Segal, Loop Groups, Oxford Univ. Press (1986)

### Compatible bi-Hamiltonian brackets generate infinite commuting PDE hierarchies

**Remember:** Two compatible Poisson brackets drive the Lenard–Magri ladder P₁δHₙ = P₀δHₙ₊₁ of commuting conservation laws.

*True by definition.* Rank \#13114. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 37K06. arXiv nlin.SI, math.SG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A PDE is bi-Hamiltonian if it can be written as u<sub>t</sub> = P₀ δH₁ = P₁ δH₀ for two compatible Poisson operators P₀, P₁ (meaning every linear combination P₀ + λP₁ satisfies the Jacobi identity). The Lenard–Magri recursion builds Hₙ via P₁ δHₙ = P₀ δHₙ₊₁.

**Problem.** Magri's theorem: the infinite sequence of Hamiltonians H₀, H₁, H₂, … generated by a compatible bi-Hamiltonian pair all Poisson-commute with respect to both brackets, giving an infinite hierarchy of commuting integrable flows (such as the KdV hierarchy).

**How the definition helps.** Skew-symmetry and the ladder relation step the index down and up: {Hₘ, Hₙ}₀ = {Hₘ₊₁, Hₙ₋₁}₀ until m and n meet, where antisymmetry gives zero (our own). Compatibility of P₀ and P₁ ensures the recursion stays Hamiltonian at every rung (our own).

**Wikipedia:** [Korteweg–De Vries hierarchy](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_hierarchy). It says: “In this formulation the conserved quantities are in involution with respect to both Poisson brackets, and the compatibility of P₀ and P₁ implies that the Hamiltonian vector fields commute.”

**Sources:**

- F. Magri, A simple model of the integrable Hamiltonian equation, J. Math. Phys. 19 (1978) 1156–1162
- P. J. Olver, Applications of Lie Groups to Differential Equations (1993)

### Bi-Hamiltonian Camassa–Holm structure admits both integrability and wave breaking

**Remember:** Camassa–Holm's bi-Hamiltonian structure admits both complete integrability and finite-time wave breaking.

*Rules out counterexamples.* Rank \#12406. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 37K40, 35Q53. arXiv nlin.SI, math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Camassa–Holm equation u<sub>t</sub> + 2κ u<sub>x</sub> − u<sub>xxt</sub> + 3u u<sub>x</sub> = 2u<sub>x</sub> u<sub>xx</sub> + u u<sub>xxx</sub> is a bi-Hamiltonian integrable shallow-water equation that, for κ = 0, supports exact peaked solitary waves u(x, t) = c e<sup>−\|x − ct\|</sup> (peakons).

**Problem.** Unlike KdV whose solutions stay smooth forever, Camassa–Holm is completely integrable yet exhibits both peaked multisolitons and finite-time wave breaking (bounded u with u<sub>x</sub> → −∞), showing integrability does not exclude singular weak waves.

**How the definition helps.** Its compatible pair of local and nonlocal Hamiltonian operators generates an infinite commuting hierarchy while keeping the quadratic dispersion term u u<sub>xxx</sub> + 2u<sub>x</sub> u<sub>xx</sub> that allows slopes to steepen vertically in finite time (our own). Continuing solutions uniquely past wave breaking into conservative weak solutions uses Lagrangian characteristic coordinates (our own).

**Wikipedia:** [Camassa–Holm equation](https://en.wikipedia.org/wiki/Camassa%E2%80%93Holm_equation). It says: “In the special case that κ is equal to zero, the Camassa–Holm equation has peakon solutions: solitons with a sharp peak, so with a discontinuity at the peak in the wave slope.”

**Sources:**

- R. Camassa and D. D. Holm, An integrable shallow water equation with peaked solitons, Phys. Rev. Lett. 71 (1993) 1661–1664

### The Hilbert transform makes the nonlocal Benjamin–Ono PDE completely integrable

**Remember:** Nonlocal Hilbert-transform dispersion makes Benjamin–Ono integrable via a Hardy-space Toeplitz Lax pair.

*True by definition.* Rank \#11308. MSC 37K10 (Completely integrable infinite-dimensional Hamiltonian and Lagrangian systems, integration methods, integrability tests, integrable hierarchies (KdV, KP, Toda, etc.)), 35Q53, 45K05. arXiv math.AP, nlin.SI. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Benjamin–Ono equation u<sub>t</sub> + u u<sub>x</sub> + H u<sub>xx</sub> = 0 is a nonlocal Hamiltonian integro-differential PDE modeling deep-water internal waves, where H is the Hilbert transform on ℝ or 𝕋.

**Problem.** Benjamin–Ono is completely integrable with infinitely many conserved quantities, rational (Lorentzian) multi-solitons, and explicit global Birkhoff coordinates constructed from the Lax operator L<sub>u</sub> = D − T<sub>u</sub> on Hardy space (Gérard–Kappeler–Topalov).

**How the definition helps.** Acting on the Hardy space L²\_+(𝕋) of boundary values of holomorphic functions turns the nonlocal Hilbert transform into a simple projection, exposing a clean Toeplitz Lax pair whose eigenvalues and spectral gaps serve as global action–angle variables (our own). Because the dispersion is weaker than KdV, proving sharp L² well-posedness and soliton resolution relies heavily on this Birkhoff map (our own).

**Wikipedia:** [Benjamin–Ono equation](https://en.wikipedia.org/wiki/Benjamin%E2%80%93Ono_equation). It says: “The Benjamin–Ono equation is ut+uux+Huxx=0 where H is the Hilbert transform. It possesses infinitely many conserved densities and symmetries; thus it is a completely integrable system.”

**Sources:**

- P. Gérard, T. Kappeler, and P. Topalov, Sharp well-posedness results of the Benjamin–Ono equation in H<sup>s</sup>(T, R) and qualitative properties of its solutions, Acta Math. 231 (2023) 31–88

### Classical W-algebras encode the nonlinear brackets of Gelfand–Dickey hierarchies

**Remember:** Drinfeld–Sokolov reduction of affine 𝔰𝔩<sub>n</sub> produces W<sub>n</sub> algebras—the second Gelfand–Dickey brackets.

*True by definition. Confidence: medium.* Rank \#9932. MSC 37K30 (Relations of infinite-dimensional Hamiltonian and Lagrangian dynamical systems with infinite-dimensional Lie algebras and other algebraic structures), 17B69. arXiv math-ph, nlin.SI. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A classical W-algebra (such as W<sub>n</sub> for 𝔰𝔩<sub>n</sub>) is a nonlinear Poisson vertex algebra generated by fields of conformal spins 2, 3, …, n obtained via Drinfeld–Sokolov reduction of an affine Lie algebra, generalizing the spin-2 Virasoro algebra.

**Problem.** The W<sub>n</sub> Poisson bracket is identically the second Adler–Gelfand–Dickey Hamiltonian structure on scalar n-th order differential operators L = ∂x<sup>n</sup> + u{n−2} ∂<sub>x</sub><sup>n−2</sup> + ⋯ + u₀, governing the Boussinesq (n = 3) and higher KdV hierarchies.

**How the definition helps.** Eliminating gauge degrees of freedom in an n × n matrix Lax operator via Dirac/Drinfeld–Sokolov reduction collapses matrix commutators into quadratic differential polynomials in the scalar coefficients u<sub>j</sub>, revealing higher-spin nonlinear symmetry algebras (our own). Quantizing W-algebras builds conformal field theories with extended symmetry beyond Virasoro (our own).

**Wikipedia:** [W-algebra](https://en.wikipedia.org/wiki/W-algebra). It says: “a W-algebra is an associative algebra that generalizes the Virasoro algebra.”

**Sources:**

- L. A. Dickey, Soliton Equations and Hamiltonian Systems, 2nd ed., World Scientific (2003)

### Regularity structures make singular stochastic PDEs like KPZ locally well-posed

**Remember:** Replacing Taylor jets with noise-built trees lets singular SPDEs like KPZ close fixed points after renormalization.

*Makes the theorem clean to state or prove.* Rank \#2122. MSC 37L55 (Infinite-dimensional random dynamical systems; stochastic equations), 60H15, 60L30. arXiv math.PR, math.AP. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A regularity structure (A, T, G) replaces classical Taylor polynomials by a graded algebra of formal stochastic symbols (trees built from the noise ξ and heat kernel) together with a structure group G re-centering local expansions around every space–time point.

**Problem.** Hairer's reconstruction and local well-posedness theorem: for subcritical singular SPDEs such as KPZ and Φ<sup>4</sup><sub>3</sub>, lifting the equation to modelled distributions turns ill-defined products of distributions into continuous maps with unique renormalized solutions.

**How the definition helps.** Instead of multiplying rough distributions directly, one multiplies their formal local jets in T and applies Hairer's deterministic reconstruction theorem to recover a unique space–time distribution (our own). All probabilistic difficulty is isolated into finitely many explicit Wick/BPHZ renormalizations of the low-degree noise trees (our own).

**Wikipedia:** [Regularity structure](https://en.wikipedia.org/wiki/Regularity_structure), [Kardar–Parisi–Zhang equation](https://en.wikipedia.org/wiki/Kardar%E2%80%93Parisi%E2%80%93Zhang_equation). It says: “Martin Hairer's theory of regularity structures provides a framework for studying a large class of subcritical parabolic stochastic partial differential equations arising from quantum field theory. The framework covers the Kardar–Parisi–Zhang equation, the Φ34 equation and the parabolic Anderson model, all of which require renormalization in order to have a well-defined notion of solution.”

**Sources:**

- M. Hairer, A theory of regularity structures, Invent. Math. 198 (2014) 269–504
- M. Hairer, Solving the KPZ equation, Ann. of Math. 178 (2013) 559–664

### Strichartz space–time norms tame nonlinearities in noncompact dispersive PDEs

**Remember:** Mixed L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub> Strichartz norms turn dispersive decay into contraction bounds for Duhamel integrals.

*Makes the theorem clean to state or prove.* Rank \#8253. MSC 37L50 (Noncompact semigroups, dispersive equations, perturbations of infinite-dimensional dissipative dynamical systems), 35Q55, 35B45. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Strichartz estimate bounds the mixed space–time norm ‖e<sup>itΔ</sup> u<sub>0</sub>‖<sub>L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub></sub> ≤ C ‖u<sub>0</sub>‖<sub>L<sup>2</sup></sub> (and its inhomogeneous Duhamel analogue) for sharp admissible pairs (q, r) obeying the scaling relation 2/q + d/r = d/2.

**Problem.** Keel–Tao / Strichartz well-posedness theorem: linear dispersive decay implies local well-posedness in L<sup>2</sup> and H<sup>1</sup> for subcritical and critical nonlinear Schrödinger and wave equations, plus small-data scattering to linear flows.

**How the definition helps.** Although dispersive groups e<sup>itΔ</sup> are unitary and never smooth in L<sup>2</sup> alone, trading L<sup>2</sup> integrability for spatial spreading L<sup>r</sup><sub>x</sub> averaged in time L<sup>q</sup><sub>t</sub> lets the Duhamel nonlinear term close a contraction in the mixed-norm Banach space (our own). The hard work is the TT<sup>\*</sup> argument interpolating L<sup>1</sup> → L<sup>∞</sup> dispersive decay with L<sup>2</sup> conservation (our own).

**Wikipedia:** [Strichartz estimate](https://en.wikipedia.org/wiki/Strichartz_estimate). It says: “In mathematical analysis, Strichartz estimates are a family of inequalities for linear dispersive partial differential equations. These inequalities establish size and decay of solutions in mixed norm Lebesgue spaces.”

**Sources:**

- M. Keel and T. Tao, Endpoint Strichartz estimates, Amer. J. Math. 120 (1998) 955–980
- T. Tao, Nonlinear Dispersive Equations: Local and Global Analysis, AMS CBMS 106 (2006)

### Malliavin smoothing and Harris recurrence force unique SPDE invariant measures

**Remember:** Pairing a Lyapunov return set with Malliavin smoothing forces unique SPDE ergodicity under degenerate noise.

*Makes the theorem clean to state or prove.* Rank \#9828. MSC 37L55 (Infinite-dimensional random dynamical systems; stochastic equations), 37L40, 60H07. arXiv math.PR, math.AP. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A Markov process on an infinite-dimensional Hilbert space satisfies Harris-type ergodicity when a Lyapunov function forces repeated visits to a bounded set K (Harris recurrence) and the transition semigroup satisfies an asymptotic strong Feller gradient bound via Malliavin calculus.

**Problem.** Hairer–Mattingly theorem: the 2D stochastic Navier–Stokes equation forced only on a few low Fourier modes admits a unique invariant probability measure with exponential convergence in Wasserstein distance.

**How the definition helps.** Even when noise excites only finitely many modes, Malliavin integration by parts shows that nonlinear mode-coupling spreads randomness enough to smooth the semigroup asymptotically (our own). Together with Harris return bounds, any two trajectories couple in finite time, ruling out multiple ergodic measures (our own).

**Wikipedia:** [Harris chain](https://en.wikipedia.org/wiki/Harris_chain), [Malliavin calculus](https://en.wikipedia.org/wiki/Malliavin_calculus). It says: “The theory of Harris chains and Harris recurrence is useful for treating Markov chains on general (possibly uncountably infinite) state spaces.”

**Sources:**

- M. Hairer and J. C. Mattingly, Ergodicity of the 2D Navier–Stokes equations with degenerate stochastic forcing, Ann. of Math. 164 (2006) 993–1032
- M. Hairer and J. C. Mattingly, Yet another look at Harris' ergodic theorem for Markov chains, Prog. Probab. 63 (2011) 109–117

### Measures of non-compactness extend global attractors to damped wave PDEs

**Remember:** Demanding Kuratowski non-compactness α(S(t)B) → 0 yields global attractors even when S(t) is never compact.

*Rules out counterexamples.* Rank \#13295. MSC 37L30 (Attractors and their dimensions, Lyapunov exponents for infinite-dimensional dissipative dynamical systems), 37L05, 47H08. arXiv math.DS, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Kuratowski measure of non-compactness α(B) is the infimum of ε &gt; 0 such that B can be covered by finitely many sets of diameter ≤ ε; a semigroup S(t) is asymptotically smooth (or an α-contraction) if α(S(t)B) → 0 as t → ∞ for bounded invariant sets.

**Problem.** Hale's theorem: any point-dissipative semigroup on a complete metric space that is asymptotically smooth (in particular, split into a decaying part plus a compact part) possesses a unique compact global attractor.

**How the definition helps.** Replacing finite-time compactness with α(S(t)B) → 0 forces every sequence S(t<sub>n</sub>)x<sub>n</sub> (t<sub>n</sub> → ∞) to have a convergent subsequence, which is all that is needed to show ω(B) is nonempty, compact, and attracting (our own). This covers weakly damped hyperbolic wave equations whose semigroups are invertible and never compact at finite time (our own).

**Wikipedia:** [Measure of non-compactness](https://en.wikipedia.org/wiki/Measure_of_non-compactness). It says: “In functional analysis, two measures of non-compactness are commonly used; these associate numbers to sets in such a way that compact sets all get the measure 0, and other sets get measures that are bigger according to "how far" they are removed from compactness.”

**Sources:**

- J. K. Hale, Asymptotic Behavior of Dissipative Systems, AMS Math. Surveys 25 (1988)
- I. Chueshov, Dynamics of Quasi-Stable Dissipative Systems, Springer (2015)

### Spectral gaps create finite-dimensional inertial manifolds for PDEs

**Remember:** When linear eigenvalue gaps outpace the nonlinearity's Lipschitz bound, a finite-dimensional manifold attracts all.

*Rules out counterexamples.* Rank \#12985. MSC 37L25 (Inertial manifolds and other invariant attracting sets of infinite-dimensional dissipative dynamical systems), 37L30, 35B42. arXiv math.AP, math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An inertial manifold ℳ for a dissipative PDE u<sub>t</sub> + Au = F(u) is a finite-dimensional smooth invariant Lipschitz graph over low eigenmodes of A that contains the global attractor and attracts every solution exponentially fast.

**Problem.** Foias–Sell–Temam theorem: whenever the eigenvalues of A satisfy the spectral gap condition λₘ₊₁ − λₘ ≥ c L (dominating the Lipschitz constant of F), an inertial manifold exists, reducing the infinite-dimensional PDE exactly to a finite-dimensional ODE.

**How the definition helps.** A large spectral gap splits high modes into strong exponential contraction relative to low modes, making the Lyapunov–Perron integral operator a contraction on Lipschitz graphs (our own). The PDE restricted to ℳ is then an exact finite-dimensional inertial ODE capturing all asymptotic dynamics (our own).

**Wikipedia:** [Inertial manifold](https://en.wikipedia.org/wiki/Inertial_manifold). It says: “Inertial manifolds are finite-dimensional, smooth, invariant manifolds that contain the global attractor and attract all solutions exponentially quickly. ... For this graph to exist the most restrictive requirement is the spectral gap condition”

**Sources:**

- C. Foias, G. R. Sell, and R. Temam, Inertial manifolds for nonlinear evolutionary equations, J. Differential Equations 73 (1988) 309–353

### Anisotropic cosmological singularities bounce chaotically via the Gauss map

**Remember:** Expansion-normalized Bianchi IX variables turn Einstein's singularity approach into chaotic Gauss-map bounces.

*Makes the theorem clean to state or prove.* Rank \#9598. MSC 37N20 (Dynamical systems in other branches of physics (quantum mechanics, general relativity, laser physics)), 83F05, 37D45. arXiv gr-qc, math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** In the Belinski–Khalatnikov–Lifshitz (BKL) / Mixmaster model of homogeneous anisotropic vacuum spacetimes (Bianchi IX) approaching a big-bang singularity, the Kasner exponents are parameterized by u ≥ 1 and transition between epochs via u ↦ u − 1 (if u ≥ 2) and u ↦ 1/(u − 1) (if 1 &lt; u &lt; 2).

**Problem.** BKL–Ringström Mixmaster theorem: generic Bianchi IX vacuum spacetimes approach the initial curvature singularity through infinitely many oscillatory Kasner eras governed by the chaotic Gauss continued-fraction map T(x) = {1/x}, exhibiting positive topological entropy and sensitive dependence.

**How the definition helps.** Wainwright–Hsu expansion-normalized variables compactify the singularity onto a finite invariant Kasner circle joined by explicit heteroclinic Taub-bounce arcs (our own). Reading off the sequence of curvature bounces directly recovers the Gauss map, transferring all its known ergodic and mixing theorems to general relativity (our own).

**Wikipedia:** [BKL singularity](https://en.wikipedia.org/wiki/BKL_singularity), [Mixmaster universe](https://en.wikipedia.org/wiki/Mixmaster_universe). It says: “A Belinski–Khalatnikov–Lifshitz (BKL) singularity is a model of the dynamic evolution of the universe near the initial gravitational singularity, described by an anisotropic, chaotic solution of the Einstein field equation of gravitation.”

**Sources:**

- V. A. Belinski, I. M. Khalatnikov, and E. M. Lifshitz, Oscillatory approach to a singular point in the relativistic cosmology, Adv. Phys. 19 (1970) 525–573
- H. Ringström, The Bianchi IX attractor, Ann. Henri Poincaré 2 (2001) 405–500

### Multiplicative seminorms turn totally disconnected p-adic lines into ℝ-trees

**Remember:** Adjoining disk-supremum seminorms turns ℙ<sup>1</sup>(ℂ<sub>p</sub>) into a compact ℝ-tree with a Laplacian and equilibrium measure.

*Makes the theorem clean to state or prove.* Rank \#7727. MSC 37P50 (Dynamical systems on Berkovich spaces), 14G22, 37P40. arXiv math.NT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Berkovich projective line ℙ<sup>1</sup><sub>Berk</sub> over a complete non-Archimedean field K is the space of bounded multiplicative seminorms on K\[z\] extending \|·\|<sub>K</sub> (plus ∞), containing classical points as Type I points and closed disks B(a, r) as Type II/III supremum-norm points.

**Problem.** Berkovich–Baker–Rumely–Favre–Rivera-Letelier theorem: ℙ<sup>1</sup><sub>Berk</sub> is a compact, Hausdorff, uniquely path-connected ℝ-tree, every rational map φ extends continuously with a well-defined Laplacian Δ on ℙ<sup>1</sup><sub>Berk</sub>, and φ admits a unique canonical invariant probability measure μ\_φ with φ<sup>\*</sup> μ\_φ = d μ\_φ.

**How the definition helps.** Adding one point for every nested family of closed disks fills in the continuum of gaps between totally disconnected p-adic balls, turning disk-inclusion order into tree geodesics (our own). Tree structure makes potential theory a 1D second-derivative calculus along segments, effortlessly constructing Green functions and equilibrium measures (our own).

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “In mathematics, a Berkovich space, introduced by Berkovich (1990), is a version of an analytic space over a non-Archimedean field (e.g. p-adic field), refining Tate's notion of a rigid analytic space.”

**Sources:**

- V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, AMS Math. Surveys 33 (1990)
- M. Baker and R. Rumely, Potential Theory and Dynamics on the Berkovich Projective Line, AMS Math. Surveys 159 (2010)

### Small-height subvarieties with dense preperiodic points must be dynamically special

**Remember:** Generalizing Ullmo–Zhang, an irreducible subvariety with Zariski-dense small-height points must be preperiodic.

*Rules out counterexamples.* Rank \#5890. MSC 37P55 (Arithmetic dynamics on general algebraic varieties), 11G50, 14G40. arXiv math.NT, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a polarized endomorphism φ : X → X of a projective variety over a number field with canonical height ĥ\_φ, a subvariety Y ⊂ X has small points if for every ε &gt; 0 the set {P ∈ Y(ℚ̄) : ĥ\_φ(P) &lt; ε} is Zariski-dense in Y.

**Problem.** Zhang's dynamical Bogomolov conjecture (and Ullmo–Zhang theorem for abelian varieties): a subvariety Y ⊂ X contains a Zariski-dense set of points with ĥ\_φ → 0 (in particular, Zariski-dense preperiodic points) if and only if Y itself is preperiodic under φ (or a torsion coset in an abelian variety).

**How the definition helps.** By Arakelov intersection theory, a Zariski-dense sequence of small points forces the canonical height of the subvariety itself to vanish, ĥ\_φ(Y) = 0, and triggers equidistribution of the canonical measure on Y (our own). Comparing positive curvature currents on Y then forces invariance of Y under a power of φ (our own).

**Wikipedia:** [Bogomolov conjecture](https://en.wikipedia.org/wiki/Bogomolov_conjecture), [Arakelov theory](https://en.wikipedia.org/wiki/Arakelov_theory). It says: “In recent years, generalizations and variants of the Bogomolov conjecture have become a central area of research in both arithmetic dynamics and diophantine geometry, motivating many developments in both fields.”

**Sources:**

- S.-W. Zhang, Distributions in algebraic dynamics, in Surveys in Differential Geometry 10, Int. Press (2006) 381–430
- S.-W. Zhang, Equidistribution of small points on abelian varieties, Ann. of Math. 147 (1998) 159–165

### Logarithmic capacity and equilibrium measures govern small-height equidistribution

**Remember:** Minimizing logarithmic energy defines the unique equilibrium measure attracting all small-height Galois orbits.

*Makes the theorem clean to state or prove.* Rank \#4825. MSC 37P30 (Height functions; Green functions; invariant measures in arithmetic and non-Archimedean dynamical systems), 31A15, 11G50. arXiv math.NT, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The logarithmic capacity (transfinite diameter) γ(E) = e<sup>-V(E)</sup> of a compact set E ⊂ ℂ (or adelic filled Julia set) minimizes the logarithmic energy I(μ) = −∬ log\|z − w\| dμ(z) dμ(w) over probability measures μ on E, attained uniquely by the equilibrium measure μ<sub>E</sub>.

**Problem.** Fekete–Szegő and Baker–Rumely / Yuan arithmetic equidistribution theorem: a compact symmetric set contains infinitely many complete Galois orbits of algebraic integers only if γ(E) ≥ 1, and any non-repeating sequence of algebraic points with canonical height ĥ\_φ(x<sub>n</sub>) → 0 equidistributes toward the canonical equilibrium measure μ<sub>φ,v</sub> at every place v.

**How the definition helps.** The discriminant of a monic integer polynomial has \|∏<sub>i≠j</sub>(α<sub>i</sub> − α<sub>j</sub>)\| ≥ 1, so the empirical Galois-orbit measures ν<sub>n</sub> have nonpositive mutual logarithmic energy as ĥ\_φ(x<sub>n</sub>) → 0 (our own). By strict convexity of the energy functional, every weak limit of ν<sub>n</sub> must equal the unique energy minimizer μ<sub>φ,v</sub> (our own).

**Wikipedia:** [Conformal radius](https://en.wikipedia.org/wiki/Conformal_radius), [Potential theory](https://en.wikipedia.org/wiki/Potential_theory). It says: “A closely related notion is the transfinite diameter or (logarithmic) capacity of a compact simply connected set D, which can be considered as the inverse of the conformal radius of the complement E = Dc viewed from infinity.”

**Sources:**

- M. Baker and R. Rumely, Equidistribution of small points, rational dynamics, and potential theory, Ann. Inst. Fourier 56 (2006) 625–688
- X. Yuan, Big line bundles over arithmetic varieties, Invent. Math. 173 (2008) 603–649

### GIT quotients by PGL<sub>2</sub> construct algebraic moduli spaces of rational maps

**Remember:** Discarding unstable maps lets the GIT quotient M<sub>d</sub> = Rat<sub>d</sub> // PGL<sub>2</sub> exist as an algebraic moduli scheme over ℤ.

*Makes the theorem clean to state or prove.* Rank \#2183. MSC 37P45 (Families and moduli spaces in arithmetic and non-Archimedean dynamical systems), 14L24, 37F46. arXiv math.AG, math.DS. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Conjugation by Möbius transformations PGL<sub>2</sub> acts on the affine space Rat<sub>d</sub> ⊂ ℙ<sup>2d+1</sup> of degree-d rational maps; Mumford's geometric invariant theory (GIT) defines the moduli space M<sub>d</sub> = Rat<sub>d</sub> // PGL<sub>2</sub> as Spec(ℤ\[Rat<sub>d</sub>\]<sup>PGL<sub>2</sub></sup>) and compactifies it via semistable maps.

**Problem.** Silverman's dynamical moduli theorem: for every d ≥ 2, the coarse moduli space M<sub>d</sub> of degree-d rational maps exists as an integral geometric quotient scheme over ℤ, and for d = 2 the symmetric functions of the three fixed-point multipliers identify M<sub>2</sub> ≅ 𝔸<sup>2\_ℤ</sup> explicitly.

**How the definition helps.** Naive orbit quotients by non-reductive or non-proper actions fail to be algebraic varieties, whereas GIT discards only unstable maps with high-multiplicity degenerations so invariant polynomials separate all conjugacy classes cleanly (our own). Having M<sub>d</sub> over ℤ allows studying fields of moduli, minimal models, and heights of dynamical families directly (our own).

**Wikipedia:** [Geometric invariant theory](https://en.wikipedia.org/wiki/Geometric_invariant_theory), [Moduli space](https://en.wikipedia.org/wiki/Moduli_space). It says: “In mathematics, geometric invariant theory (or GIT) is a method for constructing quotients by group actions in algebraic geometry, used to construct moduli spaces.”

**Sources:**

- J. H. Silverman, The space of rational maps on ℙ<sup>1</sup>, Duke Math. J. 94 (1998) 41–77
- J. H. Silverman, Moduli Spaces and Arithmetic Dynamics, AMS CRM Monograph 30 (2012)

### Bruhat–Tits trees organize the hyperbolic skeleton of p-adic rational dynamics

**Remember:** Vertices of the PGL<sub>2</sub>(K) Bruhat–Tits tree represent integral models, making reduction a simplicial tree map.

*Makes the theorem clean to state or prove.* Rank \#12220. MSC 37P50 (Dynamical systems on Berkovich spaces), 20E42, 37P20. arXiv math.NT, math.GR. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For a local field K with residue field 𝔽<sub>q</sub>, the Bruhat–Tits tree (1-dimensional affine building) of PGL<sub>2</sub>(K) has vertices equal to homothety classes of 𝒪<sub>K</sub>-lattices in K<sup>2</sup> (equivalently PGL<sub>2</sub>(K)-translates of the Gauss point ζ<sub>G</sub>), forming a (q + 1)-regular simplicial tree inside ℙ<sup>1</sup><sub>Berk</sub>.

**Problem.** Rivera-Letelier / Rumely minimal-resultant theorem: the action of a rational map φ on the Bruhat–Tits tree tracks its reduction across all integral models, and minimizing the resultant-weight function ordRes\_φ on the tree locates the unique minimal-resultant model (or barycenter of bad reduction).

**How the definition helps.** Each vertex of the Bruhat–Tits tree represents a change of coordinates by M ∈ PGL<sub>2</sub>(K) giving an integral model M<sup>-1</sup> ∘ φ ∘ M of φ (our own). Convexity of the resultant valuation along tree geodesics makes finding the best reduction model an exact discrete convex optimization on the building (our own).

**Wikipedia:** [Building (mathematics)](https://en.wikipedia.org/wiki/Building_%28mathematics%29). It says: “The more specialized theory of Bruhat–Tits buildings (named also after François Bruhat) plays a role in the study of p-adic Lie groups analogous to that of the theory of symmetric spaces in the theory of Lie groups.”

**Sources:**

- R. Rumely, The minimal resultant locus, Acta Arith. 169 (2015) 251–290
- J.-P. Serre, Trees, Springer (1980)

### Arboreal Galois representations embed preimage symmetries into tree automorphisms

**Remember:** Since Gal(K̄/K) commutes with φ, it acts on the rooted preimage tree φ<sup>-n</sup>(α) as a subgroup of Aut(T<sub>∞</sub>).

*True by definition.* Rank \#3671. MSC 37P35 (Arithmetic properties of periodic points), 11F80, 20E08. arXiv math.NT, math.DS. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a degree-d rational map φ over a field K and basepoint α ∈ ℙ<sup>1</sup>(K), the iterated preimages T<sub>∞</sub>(φ, α) = ⨆<sub>n≥0</sub> φ<sup>-n</sup>(α) form a d-ary rooted tree, and the arboreal Galois representation ρ : Gal(K̄/K) → Aut(T<sub>∞</sub>) records how Galois automorphisms permute the tree.

**Problem.** Odoni–Jones arboreal density theorem: whenever the image of ρ has finite index in Aut(T<sub>∞</sub>), the proportion of primes p dividing at least one term of the forward orbit φ<sup>n</sup>(β) − α has natural density zero (a dynamical analogue of Serre's open-image theorem).

**How the definition helps.** Because φ has coefficients in K, any σ ∈ Gal(K̄/K) satisfies φ(σ(x)) = σ(φ(x)), automatically preserving parent–child edges in the preimage tree T<sub>∞</sub> (our own). By Chebotarev's density theorem, counting fixed leaves of random tree automorphisms in the image of ρ bounds prime divisors of orbits directly (our own).

**Wikipedia:** [Galois representation](https://en.wikipedia.org/wiki/Galois_representation). It says: “In mathematics, a Galois module is a G-module, with G being the Galois group (named for Évariste Galois) of some extension of fields. The term Galois representation is frequently used when the G-module is a vector space over a field or a free module over a ring”

**Sources:**

- R. W. K. Odoni, The Galois theory of iterates and composites of polynomials, Proc. London Math. Soc. 51 (1985) 385–414
- R. Jones, Galois representations from pre-image trees: an arboreal survey, Publ. Math. Besançon (2013) 107–136

### Equicontinuity splits the Berkovich line into non-Archimedean Fatou and Julia sets

**Remember:** Defining the Berkovich Fatou set by neighborhood stability recovers nonempty Julia dynamics over p-adic fields.

*Makes the theorem clean to state or prove.* Rank \#12379. MSC 37P40 (Non-Archimedean Fatou and Julia sets), 37P50, 37F10. arXiv math.DS, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a rational map φ of degree d ≥ 2 over a complete non-Archimedean field K, the Berkovich Fatou set ℱ<sub>Berk</sub>(φ) consists of points x ∈ ℙ<sup>1</sup><sub>Berk</sub> having a neighborhood U whose forward images ⋃ φ<sup>n</sup>(U) omit infinitely many points (equivalently equicontinuity on classical points), and the Julia set is its complement 𝒥<sub>Berk</sub>(φ).

**Problem.** Hsia–Rivera-Letelier–Benedetto classification theorem: 𝒥<sub>Berk</sub>(φ) is always nonempty and completely invariant, every periodic Fatou component is either an attracting basin or a Rivera domain (disk/annulus/affinoid with finite boundary), and tame maps have no wandering domains (whereas wild p-adic polynomials can have wandering disks!).

**How the definition helps.** On classical ℙ<sup>1</sup>(ℂ<sub>p</sub>) alone, good-reduction maps have empty classical Julia set and disconnected domains; lifting the Fatou/Julia partition to the compact connected Berkovich space ensures 𝒥<sub>Berk</sub>(φ) is always nonempty and mirrors Montel's theorem (our own). The hard work is separating tame from wildly ramified behavior in residue characteristic p (our own).

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set), [Non-Archimedean geometry](https://en.wikipedia.org/wiki/Non-Archimedean_geometry). It says: “the Fatou set of the function consists of values with the property that all nearby values behave similarly under repeated iteration of the function, and the Julia set consists of values such that an arbitrarily small perturbation can cause drastic changes in the sequence of iterated function values.”

**Sources:**

- R. L. Benedetto, Dynamics in One Non-Archimedean Variable, AMS GSM 198 (2019)
- J. Rivera-Letelier, Espace hyperbolique p-adique et dynamique des fonctions rationnelles, Compositio Math. 138 (2003) 199–231

### Dynamical unlikely-intersection principles classify curves rich in PCF parameters

**Remember:** Like André–Oort, a moduli curve containing infinitely many postcritically finite maps must be dynamically special.

*Rules out counterexamples.* Rank \#13068. MSC 37P45 (Families and moduli spaces in arithmetic and non-Archimedean dynamical systems), 11G50, 37P30. arXiv math.NT, math.DS. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** In a family of dynamical systems over a parameter variety S (such as M<sub>d</sub>), a point s ∈ S is special (dynamically postcritically finite, or simultaneously preperiodic for marked critical points) if every critical orbit is finite, analogous to CM points on Shimura varieties.

**Problem.** Baker–DeMarco / Ghioca–Hsia–Tucker dynamical André–Oort theorem: a curve in the moduli space of polynomials or pairs (z<sup>2</sup> + c, a, b) contains infinitely many simultaneously postcritically finite (or preperiodic) parameters if and only if the critical points satisfy a persistent algebraic/dynamical symmetry relation.

**How the definition helps.** Two independent preperiodic conditions impose two simultaneous height-zero equations ĥ<sub>1</sub>(s) = ĥ<sub>2</sub>(s) = 0 on a 1D curve (our own). Arithmetic equidistribution forces the two associated bifurcation measures μ<sub>1</sub> and μ<sub>2</sub> on the curve to coincide, which complex-analytic rigidity translates into an exact symmetry between the marked orbits (our own).

**Wikipedia:** [André–Oort conjecture](https://en.wikipedia.org/wiki/Andr%C3%A9%E2%80%93Oort_conjecture). It says: “the André–Oort conjecture is a problem in Diophantine geometry, a branch of number theory, that can be seen as a non-abelian analogue of the Manin–Mumford conjecture ... The conjecture concerns itself with a characterization of the Zariski closure of sets of special points in Shimura varieties.”

**Sources:**

- M. Baker and L. DeMarco, Preperiodic points and unlikely intersections, Duke Math. J. 159 (2011) 1–29
- D. Ghioca and H. Ye, A dynamical variant of the André–Oort conjecture, Int. Math. Res. Not. 2018 (2018) 2447–2490
