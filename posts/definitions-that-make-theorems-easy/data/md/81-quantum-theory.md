### Density operators give each part of an entangled system its own state

**Remember:** A density operator has trace one and is positive semidefinite; its partial trace over part B matches the whole state's expectations on A alone.

*Makes the theorem clean to state or prove.* MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81S22, 81P40. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A density operator is a positive semidefinite operator of trace one on a system’s Hilbert space, such as the projection onto a unit vector ψ. The partial trace over part B of a composite system sends each density operator of the whole to an operator on part A. It is the operator that gives the same expectation as the whole state for every measurement on A alone.

**Problem.** Every part of a composite quantum system has a density operator that gives the probabilities of all measurements on that part alone. With state vectors only, this fails: for an entangled pure state, no vector describes one part.

**How the definition helps.** The partial trace keeps positivity and trace one, and its defining identity matches every local measurement (our own argument). For the entangled pair (\|R,L⟩ + \|L,R⟩)/√2, each photon gets I/2, which has rank two and so comes from no state vector.

**Wikipedia:** [Density matrix](https://en.wikipedia.org/wiki/Density_matrix). It says: “In contrast, the motivation that inspired Landau was the impossibility of describing a subsystem of a composite quantum system by a state vector.”

**Sources:**

- [J. von Neumann, Wahrscheinlichkeitstheoretischer Aufbau der Quantenmechanik, Göttinger Nachrichten (1927), 245–272](https://eudml.org/doc/59230)
- [U. Fano, Description of States in Quantum Mechanics by Density Matrix and Operator Techniques, Reviews of Modern Physics 29 (1957), 74–93](https://doi.org/10.1103/RevModPhys.29.74)

### Schmidt form matches reduced spectra

**Remember:** A Schmidt form writes a unit vector in a two-factor tensor product as ∑ᵢ sᵢ uᵢ ⊗ vᵢ with sᵢ &gt; 0, orthonormal uᵢ in the first factor, and orthonormal vᵢ in the second.

*True by definition.* MSC 81P40 (Quantum coherence, entanglement, quantum correlations). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Schmidt form of a unit vector in a tensor product of two finite-dimensional spaces writes it as ∑ᵢ sᵢ uᵢ ⊗ vᵢ. Here each sᵢ &gt; 0, the uᵢ are orthonormal in the first space and the vᵢ are orthonormal in the second.

**Problem.** Ignoring either part of a finite-dimensional pure state gives a reduced state that describes the other part. The two reduced states have the same nonzero eigenvalues, with multiplicities, and hence the same entropy.

**How the definition helps.** A Schmidt form pairs the two sides one vector to one vector, so tracing out either side leaves weights sᵢ² on the paired vectors. Both reduced states are therefore ∑ᵢ sᵢ² times projections onto the uᵢ or the vᵢ, and they share the nonzero eigenvalues sᵢ² (our own explanation). The singular value decomposition of the amplitude matrix gives every vector a Schmidt form.

**Wikipedia:** [Schmidt decomposition](https://en.wikipedia.org/wiki/Schmidt_decomposition). It says: “is a diagonal matrix whose non-zero diagonal elements are \|αᵢ\|².”

**Sources:** none listed.

### Partial transpose tests separability

**Remember:** Partial transpose sends A ⊗ B to A ⊗ Bᵀ linearly, while a separable state is a probability mixture of product density matrices A ⊗ B.

*True by definition.* MSC 81P42 (Entanglement measures, concurrencies, separability criteria). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The partial transpose transposes only the second factor: in a fixed basis it sends A ⊗ B to A ⊗ Bᵀ and extends linearly. A separable state is a probability mixture of product states A ⊗ B, with A and B density matrices.

**Problem.** The partial transpose of every separable state is positive semidefinite.

**How the definition helps.** The partial transpose of a separable state is the same mixture of the matrices A ⊗ Bᵀ. Bᵀ has the same eigenvalues as B, so each A ⊗ Bᵀ is positive semidefinite, and so is any probability mixture of them (our own proof).

**Wikipedia:** [Peres–Horodecki criterion](https://en.wikipedia.org/wiki/Peres%E2%80%93Horodecki_criterion). It says: “Note that the partial in the name implies that only part of the state is transposed.”

**Sources:**

- [Asher Peres, Separability Criterion for Density Matrices (1996)](https://doi.org/10.1103/PhysRevLett.77.1413)

### Ladder operators give equal steps

**Remember:** In units m = ω = ℏ = 1, the lowering operator a = (x + ip)/√2 and raising operator a† satisfy aa† − a†a = I with H = a†a + ½I.

*True by definition.* MSC 81Q05 (Closed and approximate solutions to the Schrödinger, Dirac, Klein-Gordon and other equations of quantum mechanics). arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For the harmonic oscillator in units m = ω = ℏ = 1, the lowering operator is a = (x + ip)/√2, and its adjoint a† is the raising operator. They satisfy aa† − a†a = I and factor the Hamiltonian as H = a†a + ½I.

**Problem.** For the one-dimensional quantum harmonic oscillator, applying a† to an energy eigenfunction raises its energy by one unit. The eigenvalues form a single ladder starting at ½.

**How the definition helps.** The commutator gives Ha† = a†(H + I), so a† raises any eigenvalue by one (our own argument). Lowering must stop at a state with aψ = 0, a first-order equation whose only solution is a Gaussian of energy ½. Completeness of the Hermite functions rules out any other ladder.

**Wikipedia:** [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator). It says: “Conceptually, it is important that there is only one solution of this equation”

**Sources:** none listed.

### Normal ordering kills vacuum averages

**Remember:** Normal ordering moves creation operators left of annihilation operators without commutators and adds a minus sign for each fermion swap.

*True by definition.* MSC 81Q12 (Nonselfadjoint operator theory in quantum theory including creation and destruction operators), 81T10. arXiv hep-th, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Normal ordering rewrites a product of creation and annihilation operators with all creation operators to the left of all annihilation operators. It adds no commutator terms, and it puts a minus sign for each exchange of two fermion operators. The vacuum is the state that every annihilation operator sends to zero.

**Problem.** The vacuum expectation of every nonempty normal-ordered word is zero.

**How the definition helps.** A normal-ordered word with an annihilation operator ends in one, which sends the vacuum on the right to zero (our own proof). A word with only creation operators sends the vacuum on the left to zero, since the adjoint of a creation operator is an annihilation operator.

**Wikipedia:** [Normal order](https://en.wikipedia.org/wiki/Normal_order). It says: “The vacuum expectation value of a normal ordered product of creation and annihilation operators is zero.”

**Sources:**

- [G. C. Wick, The Evaluation of the Collision Matrix (1950)](https://doi.org/10.1103/PhysRev.80.268)

### Shared tables give Bell's bound

**Remember:** In a local hidden-variable model, each observer outputs ±1 using only their own 0/1 setting, private randomness, and setting-independent shared randomness.

*Rules out counterexamples.* MSC 81Q65 (Alternative quantum mechanics (including hidden variables, etc.)). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a local hidden-variable model, two observers share randomness that is independent of their settings, and each setting is 0 or 1. Each observer outputs a sign, +1 or −1, that depends only on the shared randomness, their own setting and their own private randomness.

**Problem.** Let E(x,y) be the mean product of the two signs at settings x and y. Every local hidden-variable model satisfies \|E(0,0) + E(0,1) + E(1,0) − E(1,1)\| ≤ 2.

**How the definition helps.** Fix all the randomness, so that one observer has signs A, B for the two settings and the other has C, D (our own). One of C+D and C−D is zero and the other is ±2, so A(C+D) + B(C−D) = ±2. Averaging over the randomness gives the bound. The definition excludes a box whose two signs differ exactly when both settings are 1, which reaches 4.

**Wikipedia:** [CHSH inequality](https://en.wikipedia.org/wiki/CHSH_inequality). It says: “the standard assumption of independence of the two sides, enabling us to obtain the joint probabilities of pairs of outcomes”

**Sources:**

- [John F. Clauser, Michael A. Horne, Abner Shimony and Richard A. Holt, Proposed Experiment to Test Local Hidden-Variable Theories (1969)](https://doi.org/10.1103/PhysRevLett.23.880)
- [Arthur Fine, Hidden Variables, Joint Probability, and the Bell Inequalities (1982)](https://doi.org/10.1103/PhysRevLett.48.291)

### Holonomy sees hidden solenoid flux

**Remember:** The holonomy of charge q around an oriented closed loop C is the phase exp(iq∮<sub>C</sub> A·dℓ/ℏ) of the vector potential A along the loop.

*Makes the theorem clean to state or prove.* MSC 81Q70 (Differential geometric methods, including holonomy, Berry and Hannay phases, Aharonov-Bohm effect, etc. in quantum theory). arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The holonomy of a charge q around an oriented closed loop C is the phase exp(iq∮<sub>C</sub> A·dℓ/ℏ), where A is the magnetic vector potential. It depends on A along the whole loop, not on the magnetic field at the loop.

**Problem.** For a loop going once around an ideal solenoid, the holonomy is exp(iqΦ/ℏ), where Φ is the enclosed magnetic flux. This holds although the magnetic field on the loop can be zero.

**How the definition helps.** Stokes’ theorem turns the loop integral of A into the magnetic flux through a surface bounded by the loop (our own calculation). That surface crosses the solenoid’s interior, where the field is nonzero, so the flux is Φ.

**Wikipedia:** [Aharonov–Bohm effect](https://en.wikipedia.org/wiki/Aharonov%E2%80%93Bohm_effect). It says: “experiences a phase shift as a result of the enclosed magnetic field”

**Sources:**

- [Yakir Aharonov and David Bohm, Significance of Electromagnetic Potentials in the Quantum Theory (1959)](https://doi.org/10.1103/PhysRev.115.485)

### Parity strings give fermion signs

**Remember:** The Jordan–Wigner operator aⱼ multiplies the lowering operator at site j by a diagonal ±1 sign operator at every earlier site.

*Rules out counterexamples.* MSC 81T25 (Quantum field theory on lattices), 81R15. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On an ordered finite chain of two-state spins, the Jordan–Wigner operator aⱼ is a product of operators at site j and at all earlier sites. At site j it is the lowering operator L, which sends the upper state to the lower state and the lower state to zero. At every earlier site it is the diagonal sign operator with entries +1 and −1.

**Problem.** For every pair of sites j and k, the Jordan–Wigner operators satisfy aⱼaₖ + aₖaⱼ = 0 and aⱼaₖ\* + aₖ\*aⱼ = δⱼₖI. Here δⱼₖ is 1 for j = k and 0 otherwise.

**How the definition helps.** For j &lt; k, aₖ contains the sign operator at site j, which anticommutes with the lowering operator there (our own calculation). So swapping aⱼ and aₖ gives one minus sign. Bare lowering operators at different sites would commute instead. For j = k the earlier sign operators square to the identity, leaving L² = 0 and LL\* + L\*L = I.

**Wikipedia:** [Jordan–Wigner transformation](https://en.wikipedia.org/wiki/Jordan%E2%80%93Wigner_transformation). It says: “The transformed spin operators now have the appropriate fermionic canonical anti-commutation relations”

**Sources:**

- [Pascual Jordan and Eugene Wigner, Über das Paulische Äquivalenzverbot (1928)](https://doi.org/10.1007/BF01331938)

### Defined this way, indistinguishable particles can only be bosons or fermions

**Remember:** N particles are indistinguishable when every permutation σ of arguments multiplies their nonzero wavefunction ψ by a phase s(σ) with \|s(σ)\| = 1.

*True by definition. Confidence: medium.* MSC 81V72 (Particle exchange symmetries in quantum theory (general)), 81V73, 81V74. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** N particles are indistinguishable if permuting the arguments of their nonzero wavefunction ψ only multiplies it by a phase. That is, σψ = s(σ)ψ with \|s(σ)\| = 1 for every permutation σ.

**Problem.** Indistinguishable particles in this sense are either bosons, with a symmetric wavefunction, or fermions, with an antisymmetric one.

**How the definition helps.** Permutations compose, so the phases multiply: s(στ) = s(σ)s(τ). A swap done twice is the identity, so its factor is ±1, and all swaps are conjugate, so they share one sign (our own argument). Swaps generate every permutation, so the sign +1 gives a symmetric ψ and −1 an antisymmetric one.

**nLab:** [particle statistics](https://ncatlab.org/nlab/show/particle+statistics). It says: “The wavefunctions of ordinarily indistinguishable particles must, by definition, span 1-dimensional linear representations of the symmetric group and there are exactly two such, up to isomorphism”

**Sources:**

- [Hans Halvorson (with an appendix by Michael Müger), Algebraic Quantum Field Theory, in: Philosophy of Physics, Handbook of the Philosophy of Science (2007), arXiv:math-ph/0602036](https://arxiv.org/abs/math-ph/0602036)

### Antisymmetric fermion states enforce Pauli exclusion

**Remember:** A state of N identical particles is antisymmetric when swapping two basis labels reverses the sign of its coefficient.

*True by definition.* MSC 81V74 (Fermionic systems in quantum theory), 81S05, 15A75. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A state of N identical particles has one coefficient for each list of N one-particle basis labels. The state is antisymmetric if swapping two entries of the list reverses the sign of the coefficient. Identical fermions, such as electrons, have antisymmetric states.

**Problem.** No two identical fermions can occupy the same one-particle state.

**How the definition helps.** A coefficient with two identical labels is unchanged by the swap but must change sign, so it is zero. This works in any one-particle basis, including one that contains the proposed shared state. The spin–statistics theorem of relativistic quantum field theory justifies antisymmetry for half-integer-spin particles.

**Wikipedia:** [Pauli exclusion principle](https://en.wikipedia.org/wiki/Pauli_exclusion_principle). It says: “Antisymmetry under exchange means that A(x, y) = −A(y, x). This implies A(x, y) = 0 when x = y, which is Pauli exclusion.”

**Sources:** none listed.

### Unnormalized measurement maps compose

**Remember:** A finite-outcome quantum instrument gives one completely positive map per outcome summing to trace-preserving, outputting probability times conditional state.

*True by definition.* MSC 81P15 (Quantum measurement theory, state operations, state preparations). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite-outcome quantum instrument gives one completely positive linear map on density matrices per outcome, and these maps sum to a trace-preserving map. Completely positive means positive even when the map acts on part of a larger system. The output of each map is unnormalized: it is the outcome probability times the conditional state.

**Problem.** Suppose two finite-outcome quantum instruments act in order, the second on the output of the first. Then the composed outcome maps give the unnormalized final states, and their traces give the joint probabilities of the outcome pairs.

**How the definition helps.** Because the outputs are unnormalized, linearity of the second map multiplies its conditional probability by the first one. In our own argument, a first outcome of probability p gives p times its conditional state. The second map is linear, so it carries the factor p to its output. An impossible first outcome gives the zero matrix and so zero joint probability.

**Wikipedia:** [Quantum instrument](https://en.wikipedia.org/wiki/Quantum_instrument). It says: “a quantum instrument is a mathematical description of a quantum measurement, capturing both the classical and quantum outputs.”

**Sources:**

- [Masanao Ozawa, Quantum measuring processes of continuous observables (1984)](https://doi.org/10.1063/1.526000)

### Using generalized measurements makes Gleason's theorem hold for qubits too

**Remember:** A discrete POVM is a finite or countable family of effects 0 ≤ E ≤ I summing weakly to I, on which a noncontextual rule assigns fixed probabilities summing to 1.

*Rules out counterexamples.* MSC 81P15 (Quantum measurement theory, state operations, state preparations), 81P16. arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An effect is an operator E with 0 ≤ E ≤ I. A discrete POVM, a generalized measurement, is a finite or countable family of effects that sums weakly to I. A noncontextual probability rule assigns each effect one number in \[0,1\], whatever POVM contains it, and these numbers sum to one on each discrete POVM.

**Problem.** On a separable complex Hilbert space, every noncontextual probability rule has the form p(E) = tr(ρE) for a density operator ρ. Unlike Gleason’s theorem for projections, which needs dimension at least three, this includes dimension two.

**How the definition helps.** Splitting or merging effects across POVMs forces p(E + F) = p(E) + p(F) whenever E + F ≤ I. In our own explanation, positivity then gives linearity, and Busch’s theorem gives the density operator. A qubit rule on projections alone can assign 0 or 1 by hemisphere, which no density operator does, so it cannot extend to all POVMs.

**Wikipedia:** [Gleason's theorem](https://en.wikipedia.org/wiki/Gleason%27s_theorem), [POVM](https://en.wikipedia.org/wiki/POVM). It says: “Unlike the original theorem of Gleason, the generalized version using POVMs also applies to the case of a single qubit.”

**Sources:**

- [A. M. Gleason, Measures on the Closed Subspaces of a Hilbert Space, Journal of Mathematics and Mechanics 6 (1957), 885–893](https://doi.org/10.1512/iumj.1957.6.56050)
- [P. Busch, Quantum States and Generalized Observables: A Simple Proof of Gleason's Theorem, Physical Review Letters 91 (2003), 120403](https://doi.org/10.1103/PhysRevLett.91.120403)

### Treating quantum states as rays allows rotations to act with a sign

**Remember:** Pure states are unit vectors up to phase, so symmetries form a projective unitary representation U(g)U(h) = ω(g,h)U(gh) with \|ω(g,h)\| = 1.

*Makes the theorem clean to state or prove.* MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81R05, 81R25. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A pure state is a ray, a unit vector up to a phase, so a symmetry need only act on vectors up to phases. In a projective unitary representation, U(g)U(h) = ω(g,h)U(gh) with \|ω(g,h)\| = 1 for all g and h.

**Problem.** Each continuous projective unitary representation of SO(3) lifts to an ordinary unitary representation of its double cover SU(2). So the phases can be chosen in {+1, −1}, and a full turn can change the sign of a spin-one-half vector.

**How the definition helps.** A sign change keeps the ray, so the definition allows it. The lifting theorem for projective representations of rotations gives the representation of SU(2) (our own explanation). The two lifts of each rotation differ by the central element −1 of SU(2), which acts as ±1.

**Wikipedia:** [Wigner's theorem](https://en.wikipedia.org/wiki/Wigner%27s_theorem). It says: “In the case of the Lorentz group and its subgroup the rotation group SO(3), phases can, for projective representations, be chosen such that ω(g, h) = ± 1.”

**Sources:**

- [V. Bargmann, On Unitary Ray Representations of Continuous Groups, Annals of Mathematics 59 (1954), 1–46](https://doi.org/10.2307/1969831)

### Entanglement of formation is convex

**Remember:** The entanglement of formation of a finite-dimensional bipartite state is the infimum over pure-state mixtures of the average reduced-state entropy −∑ p log₂ p.

*True by definition.* MSC 81P42 (Entanglement measures, concurrencies, separability criteria). arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A decomposition of a finite-dimensional bipartite state writes it as a probability mixture of pure states. The entanglement of formation of the state is the infimum, over all decompositions, of the average entanglement of the pure states. The entanglement of a pure state is the entropy −∑ p log₂ p of the eigenvalues p of either reduced state.

**Problem.** Mixing two states cannot give more entanglement of formation than the weighted mean of their entanglements of formation.

**How the definition helps.** A mixture of two states can use both their decompositions, scaled by the mixing weights, so its infimum is at most the weighted mean. In our own argument, choose decompositions within ε of each infimum and join the scaled lists. The result exceeds the weighted mean by at most ε, for every ε &gt; 0.

**Wikipedia:** [Entanglement of formation](https://en.wikipedia.org/wiki/Entanglement_of_formation). It says: “This kind of extension of a quantity defined on some set (here the pure states) to its convex hull (here the mixed states) is called a convex roof construction.”

**Sources:**

- [Charles H. Bennett, David P. DiVincenzo, John A. Smolin and William K. Wootters, Mixed-state entanglement and quantum error correction (1996)](https://doi.org/10.1103/PhysRevA.54.3824)

### Separable states are defined as exactly what local operations can prepare

**Remember:** A finite-dimensional bipartite state is separable when it is a finite probability mixture ∑ᵢ pᵢ αᵢ ⊗ βᵢ of product density operators.

*True by definition.* MSC 81P42 (Entanglement measures, concurrencies, separability criteria), 81P48. arXiv quant-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite-dimensional bipartite state ρ is separable if it is a finite mixture of products, ρ = ∑ᵢ pᵢ αᵢ ⊗ βᵢ. Here the pᵢ are probabilities, and αᵢ and βᵢ are density operators of the two parties.

**Problem.** A state can be prepared from a product state by local operations and classical communication (LOCC) exactly when it is separable. So entanglement is the resource that these operations cannot create.

**How the definition helps.** In our own proof, one party draws the index i and sends it, and each party prepares its factor. Conversely, on each branch of a local protocol a product input stays a product, and forgetting the messages averages these products into a separable state.

**Wikipedia:** [Separable state](https://en.wikipedia.org/wiki/Separable_state). It says: “In terms of quantum channels, a separable state can be created from any other state using local actions and classical communication while an entangled state cannot.”

**Sources:**

- [R. F. Werner, Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model, Physical Review A 40 (1989), 4277–4281](https://doi.org/10.1103/PhysRevA.40.4277)

### Partial traces show that local quantum operations cannot signal

**Remember:** The partial trace over Alice of a joint state ρ is Bob's reduced state σ satisfying trace(σY) = trace(ρ(I ⊗ Y)) for every observable Y of Bob.

*True by definition. Confidence: medium.* MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 81P40, 81P16. arXiv quant-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Bob’s reduced state σ is the partial trace of the joint state ρ over Alice’s space. It is the matrix on Bob’s space with trace(σY) = trace(ρ(I ⊗ Y)) for each observable Y of Bob. So σ records only the statistics of operators I ⊗ Y, which act trivially on Alice.

**Problem.** In a finite-dimensional joint system, an operation on Alice’s part alone cannot change Bob’s measurement statistics when all of Alice’s outcomes are included.

**How the definition helps.** It suffices to show that Alice’s operation preserves the expectations of every I ⊗ Y. With all outcomes kept, her operation applies matrices V on her space whose products V†V sum to I. Cyclicity of the trace moves each V next to V†, and the sum gives I for all Y at once (our own).

**Wikipedia:** [No-communication theorem](https://en.wikipedia.org/wiki/No-communication_theorem). It says: “immediately (with no time delay) after Alice performs her measurement, the relative state of Bob's system is given by the partial trace of the overall state with respect to Alice's system.”

**Sources:**

- [Phillippe H. Eberhard, Ronald R. Ross, Quantum field theory cannot provide faster-than-light communication, Foundations of Physics Letters (1989)](https://doi.org/10.1007/BF00696109)

### Diamond norms ignore idle systems

**Remember:** The diamond norm of a linear map Φ on matrices is the supremum of the trace norm of (Φ ⊗ Iₙ)(X) over all idle sizes n and X of trace norm at most 1.

*True by definition.* MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The diamond norm of a linear map Φ on matrices is the supremum of the trace norm of (Φ ⊗ Iₙ)(X). The supremum is over every size n of idle system and every X of trace norm at most one. Here Iₙ is the identity map on n-by-n matrices, and the trace norm is the sum of singular values.

**Problem.** Tensoring a finite-dimensional linear map with an identity map does not change its diamond norm.

**How the definition helps.** An input X for Φ ⊗ Iₘ with idle size n is an input for Φ with idle size mn (our own proof). So the norm cannot grow. Conversely, tensor any input with a fixed pure state on the extra system, which keeps both trace norms.

**Wikipedia:** [Diamond norm](https://en.wikipedia.org/wiki/Diamond_norm). It says: “The diamond norm is the trace norm of the output of a trivial extension of a linear map, maximized over all possible inputs with trace norm at most one.”

**Sources:** none listed.

### Fidelity as the best purification overlap cannot decrease under quantum channels

**Remember:** The fidelity of two states is the maximum overlap \|⟨u, v⟩\| between unit-vector purifications u and v on a larger system reducing to those states.

*True by definition. Confidence: medium.* MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A purification of a state is a unit vector on a larger system whose reduced state is the given state. The fidelity of two states is the largest overlap \|⟨u, v⟩\| between purifications u and v of the two states on one larger system.

**Problem.** A quantum channel between finite-dimensional systems cannot decrease the fidelity of two states.

**How the definition helps.** Every channel is an isometry into the output and an environment, followed by discarding the environment (Stinespring). Applied to purifications of the inputs, the isometry gives purifications of the outputs with the same overlap (our own proof). So the output maximum is at least the input maximum. For states ρ and σ, Uhlmann’s theorem gives the fidelity as the sum of the singular values of √ρ√σ.

**Wikipedia:** [Fidelity of quantum states](https://en.wikipedia.org/wiki/Fidelity_of_quantum_states). It says: “the fidelity is the maximum overlap between purifications.”

**Sources:**

- [Armin Uhlmann, The Transition Probability in the State Space of a ∗-Algebra (1976)](https://doi.org/10.1016/0034-4877(76)90060-4)

### Measure-and-prepare channels break entanglement

**Remember:** A measure-and-prepare channel prepares a state chosen from a measurement outcome; a channel breaks entanglement when its joint output with any reference is a product mixture.

*True by definition.* MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A measure-and-prepare channel measures its input and then prepares an output state chosen only from the recorded classical outcome. A channel breaks entanglement if, for every untouched reference system, the joint output is a mixture of product states.

**Problem.** Every measure-and-prepare channel breaks entanglement.

**How the definition helps.** Given the outcome, the prepared state is fixed, so it is a product with the reference. In our own proof, forgetting the outcome averages these products with their probabilities, which gives a mixture of products.

**Paper or page:** [C\*-extreme entanglement breaking maps on operator systems](https://arxiv.org/abs/2306.07642v3). It says: “a Choi-Kraus decomposition with rank-one Choi-Kraus coefficients”

**Sources:**

- [C\*-extreme entanglement breaking maps on operator systems](https://arxiv.org/abs/2306.07642v3)

### One Choi matrix unifies Kraus lists

**Remember:** The Choi matrix of a map Φ has (i, j) block Φ(\|i⟩⟨j\|), while a Kraus list represents Φ(X) as a finite sum ∑ₖ EₖXEₖ†.

*True by definition.* MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Choi matrix of a linear map Φ on matrices, in a fixed input basis, is the block matrix whose (i, j) block is Φ(\|i⟩⟨j\|). A Kraus list for Φ is a finite list of matrices Eₖ with Φ(X) = ∑ₖ EₖXEₖ† for all X.

**Problem.** Let Eₖ and Fₗ be two Kraus lists for the same finite-dimensional map, with the shorter list padded by zeros to equal length. Then Fₗ = ∑ₖ uₗₖEₖ for some unitary matrix (uₗₖ).

**How the definition helps.** Stacking the columns of each Eₖ into a vector vₖ writes the Choi matrix as ∑ₖ vₖvₖ†. So two Kraus lists give two factorizations of one positive matrix. In our own argument, put the vectors as columns of matrices A and B with AA† = BB†. After zero padding, B = AU for a unitary U, whose entries give the matrix (uₗₖ).

**Paper or page:** [Universal Properties of Partial Quantum Maps](https://arxiv.org/abs/2206.04814v2). It says: “There is a unitary k-by-k matrix U = (uᵢⱼ)”

**Sources:**

- [Universal Properties of Partial Quantum Maps](https://arxiv.org/abs/2206.04814v2)

### Requiring complete positivity gives quantum channels their Kraus form

**Remember:** A matrix-algebra map φ is completely positive when id ⊗ φ preserves positive semidefinite k×k block matrices for every k, and its Choi matrix has (i, j) block φ(Eᵢⱼ).

*Rules out counterexamples.* MSC 81P47 (Quantum channels, fidelity), 46L07. arXiv quant-ph, math.OA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A linear map φ between matrix algebras is completely positive if it stays positive when applied to one part of a larger system. That is, id ⊗ φ sends positive semidefinite k×k block matrices to positive semidefinite ones, for every k. The Choi matrix of φ has (i, j) block φ(Eᵢⱼ), where Eᵢⱼ has entry 1 at (i, j) and 0 elsewhere.

**Problem.** Choi's theorem: a linear map on n×n matrices is completely positive exactly when its Choi matrix is positive semidefinite. Then the map has the Kraus form ρ ↦ Σ Vᵢ ρ Vᵢ\*.

**How the definition helps.** Applying id ⊗ φ to the positive matrix \|Ω⟩⟨Ω\|, with Ω = ∑ⱼ eⱼ ⊗ eⱼ, gives the Choi matrix, so it is positive. Conversely, the rank-one terms of a positive semidefinite Choi matrix reshape into Kraus operators Vᵢ (our own argument). Each map ρ ↦ VᵢρVᵢ\* is completely positive. Transposition is positive but not completely positive, since partially transposing a two-qubit Bell state gives a negative eigenvalue.

**Wikipedia:** [Completely positive map](https://en.wikipedia.org/wiki/Completely_positive_map), [Choi's theorem on completely positive maps](https://en.wikipedia.org/wiki/Choi%27s_theorem_on_completely_positive_maps). It says: “The transposition of matrices is a standard example of a positive map that fails to be 2-positive.”

**Sources:**

- [M.-D. Choi, Completely positive linear maps on complex matrices, Linear Algebra and its Applications 10 (1975), 285–290](https://doi.org/10.1016/0024-3795(75)90075-0)
- [W. F. Stinespring, Positive Functions on C\*-Algebras, Proceedings of the American Mathematical Society 6 (1955), 211–216](https://doi.org/10.2307/2032342)

### Trace distance as best measurement distinction cannot grow under quantum channels

**Remember:** The trace distance of two states is the largest total variation distance between outcome distributions of one measurement, meaning the largest probability gap on one event.

*True by definition. Confidence: medium.* MSC 81P47 (Quantum channels, fidelity), 81P18. arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The trace distance of two quantum states is the largest total variation distance between the outcome distributions of one measurement applied to both. Total variation is the largest difference between the probabilities of one event.

**Problem.** Applying the same quantum channel to two states cannot increase their trace distance.

**How the definition helps.** Any measurement after the channel is a measurement on the original states, so the largest distinction cannot grow (our own argument). The Wikipedia text shows that measuring the signs of the eigenvalues of the difference attains the matrix formula, half the sum of its absolute eigenvalues.

**Wikipedia:** [Trace distance](https://en.wikipedia.org/wiki/Trace_distance). It says: “To understand why this maximum equals the trace distance between the states”

**Sources:** none listed.

### Commuting states can be broadcast

**Remember:** A channel broadcasts a family of states if every ρ in the family yields a two-part output whose two possibly correlated reduced states both equal ρ.

*Rules out counterexamples.* MSC 81P50 (Quantum state estimation, approximate cloning). arXiv quant-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A channel broadcasts a family of states if, for every state ρ in the family, both reduced states of its two-part output equal ρ. The two parts of the output may be correlated.

**Problem.** One channel broadcasts every state in a commuting family of finite-dimensional states.

**How the definition helps.** Commuting states share an eigenbasis, so in our own construction we measure in that basis and prepare the observed basis state at both outputs. Each output then has the eigenvalue distribution of ρ in that basis, which is ρ. Our own counterexample: broadcasting the pure states (1, 0) and (1, 1)⁄√2 forces a product output, which would clone them, contrary to the no-cloning theorem.

**Wikipedia:** [No-broadcasting theorem](https://en.wikipedia.org/wiki/No-broadcasting_theorem). It says: “there is no method capable of taking a single copy of either state and succeeding”

**Sources:**

- [Howard Barnum, Carlton M. Caves, Christopher A. Fuchs, Richard Jozsa and Benjamin Schumacher, Noncommuting Mixed States Cannot Be Broadcast (1996)](https://doi.org/10.1103/PhysRevLett.76.2818)

### Codes defined by stabilizers detect every error that anticommutes with one

**Remember:** A stabilizer code is the n-qubit subspace fixed by every check in a commuting group of ±1, ±i Pauli tensor products excluding −I.

*True by definition.* MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing), 81P70. arXiv quant-ph, cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Pauli operators on n qubits are tensor products of I, X, Y and Z, times ±1 or ±i. A stabilizer code is the space of n-qubit states fixed by every element of a commuting group of Pauli operators that excludes −I. Each element of the group is called a check, and it has value +1 on the code.

**Problem.** If a Pauli error anticommutes with some check, it sends the stabilizer code into a space orthogonal to the code.

**How the definition helps.** If E anticommutes with a check S, then S(Eψ) = −ESψ = −Eψ, so Eψ has check value −1. Eigenspaces of a Hermitian operator for different eigenvalues are orthogonal, so measuring S detects the error. From a list of basis states one would instead compute all the overlaps (our own comparison).

**Wikipedia:** [Stabilizer code](https://en.wikipedia.org/wiki/Stabilizer_code). It says: “E\|ψ⟩ is in the −1-eigenspace of S rather than the +1-eigenspace”

**Sources:** none listed.

### Correctable error spans stay correctable

**Remember:** Errors satisfy the Knill–Laflamme condition for an orthogonal code projection P when PA†BP is a scalar multiple of P for all pairs A, B.

*True by definition.* MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let P be the orthogonal projection onto a code, a subspace of the state space. A list of errors satisfies the Knill–Laflamme condition if PA†BP is a scalar multiple of P for all A, B in the list.

**Problem.** Suppose a list of errors satisfies the Knill–Laflamme condition for a code. Then every channel ρ ↦ ∑ₖ EₖρEₖ† with all Eₖ in the linear span of the list can be recovered on the code.

**How the definition helps.** Expanding PA†BP for two linear combinations gives a sum of scalar multiples of P, so the span satisfies the condition (our own argument). The Knill–Laflamme theorem turns this condition into a recovery channel. Testing each error alone would miss the cross products between different errors.

**Paper or page:** [Kitaev's quantum double model as an error correcting code](https://arxiv.org/abs/1908.02829v3). It says: “A necessary and sufficient condition for the existence of a recovery channel ℛ correcting ℰ on 𝒞 is that P Eᵢ† Eⱼ P = αᵢⱼ P, for some Hermitian matrix α of complex numbers.”

**Sources:**

- [Kitaev's quantum double model as an error correcting code](https://arxiv.org/abs/1908.02829v3)

### Defining the toric code by commuting checks makes its dimension a count of independent checks

**Remember:** The toric code on a d × d torus grid puts qubits on the edges and consists of states fixed by every four-edge vertex X check A<sub>v</sub> and plaquette Z check B<sub>p</sub>.

*True by definition.* MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph, cond-mat.str-el. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Put one qubit on each edge of a d × d square grid drawn on a torus, 2d<sup>2</sup> qubits in all. The vertex check A<sub>v</sub> is the product of the Pauli X operators on the four edges at the vertex v, and the plaquette check B<sub>p</sub> is the product of the Pauli Z operators on the four edges around the face p. The code space is the set of states that every check fixes.

**Problem.** The code space of the toric code has dimension 4 for every grid size d, so it stores two qubits. The same definition on any grid of faces drawn on a closed orientable surface of genus g gives dimension 4<sup>g</sup>.

**How the definition helps.** Defined as the space that commuting checks fix, the code has dimension 2<sup>n−k</sup>, where n is the number of qubits and k the number of independent checks; this is the general count for stabilizer codes (our own). The other definition, as the lowest-energy space of the Hamiltonian −Σ A<sub>v</sub> − Σ B<sub>p</sub>, would need a diagonalization. Here the count needs only the relations between checks. The product of all vertex checks is 1, and so is the product of all plaquette checks. Because the grid is connected, these are the only relations, so k = (V − 1) + (F − 1) for V vertices, F faces and n = E edges (our own). Then n − k = 2 − (V − E + F) = 2g, by Euler's formula V − E + F = 2 − 2g, and the dimension is 2<sup>2g</sup>, which is 4 for the torus (our own).

**Wikipedia:** [Surface code](https://en.wikipedia.org/wiki/Surface_code). It says: “For the toric code, this space is four-dimensional, and so can be used to store two qubits of quantum information.”

**Sources:**

- [A. Yu. Kitaev, Fault-tolerant quantum computation by anyons, Annals of Physics 303 (2003) 2–30](https://doi.org/10.1016/S0003-4916(02)00018-0)

### Valid stabilizers leave nonzero codes

**Remember:** A stabilizer group is a commuting group of n-qubit ±1 or ±i Pauli tensor products excluding −I, and its stabilizer code is the subspace fixed by every element.

*Rules out counterexamples. Confidence: medium.* MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Pauli operators on n qubits are tensor products of I, X, Y and Z, times ±1 or ±i. A stabilizer group is a commuting group of n-qubit Pauli operators that does not contain −I. Its stabilizer code is the space of vectors fixed by every element of the group.

**Problem.** The stabilizer code of every stabilizer group on n qubits is nonzero. Its dimension is 2ⁿ divided by the order of the group.

**How the definition helps.** The average of the group elements is the projection onto the stabilizer code, and the trace of a projection is its dimension (our own argument). Excluding −I also excludes ±iI, so the identity is the only element with nonzero trace (our own). So the trace of the average is 2ⁿ divided by the order of the group. The group {I, −I} shows why −I is excluded, since its only fixed vector is zero.

**Paper or page:** [Stabilizer Formalism for Operator Algebra Quantum Error Correction](https://arxiv.org/abs/2304.11442v2). It says: “Let 𝒮 be an abelian subgroup of 𝒫ₙ that does not contain −I, and let C be its stabilizer subspace.”

**Sources:**

- [Stabilizer Formalism for Operator Algebra Quantum Error Correction](https://arxiv.org/abs/2304.11442v2)

### Antiunitary time reversal squaring to minus identity pairs energy eigenstates

**Remember:** Time reversal is an antiunitary map T, meaning a conjugate-linear bijection of a Hilbert space with ⟨Tu, Tw⟩ = ⟨w, u⟩ for all u and w.

*True by definition.* MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 81S05. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An antiunitary map is a conjugate-linear bijection T of a Hilbert space with ⟨Tu, Tw⟩ = ⟨w, u⟩ for all vectors u and w. Time reversal is an antiunitary map T.

**Problem.** If the energy operator commutes with T and T² = −I, every finite-dimensional energy eigenspace has even dimension. Any eigenvector has an orthogonal partner at the same energy.

**How the definition helps.** Antiunitarity and T² = −I give ⟨Tv, v⟩ = ⟨Tv, T²v⟩ = −⟨Tv, v⟩, so Tv is orthogonal to v. Commutation with the energy operator puts Tv at the same energy as an eigenvector v. In our own proof, the span of v and Tv and its orthogonal complement in the eigenspace are both T-invariant. Repeating the pairing on the complement gives even dimension.

**Wikipedia:** [Kramers' theorem](https://en.wikipedia.org/wiki/Kramers%27_theorem). It says: “If T : H → H is an antiunitary operator acting on a Hilbert space H satisfying T² = −1 and v a vector in H, then T v is orthogonal to v.”

**Sources:** none listed.

### Spectral flattening keeps every symmetry, so gapped Hamiltonians retract onto involutions

**Remember:** Flattening an invertible Hermitian H gives sign(H) = H\|H\|⁻¹, ±1 by eigenvalue sign, and a symmetry class is unitaries or antiunitaries commuting or anticommuting with H.

*True by definition.* MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 55R50. arXiv math-ph, cond-mat.mes-hall. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The flattening of a gapped Hamiltonian, which is an invertible Hermitian matrix H, is sign(H) = H\|H\|⁻¹. It is +1 on eigenvectors with positive eigenvalue and −1 on the others. A symmetry class is a set of unitary or antiunitary operators that commute or anticommute with H.

**Problem.** In each symmetry class, the space of gapped Hamiltonians deformation retracts onto the flat ones, those with H² = 1. For example, in class AI with N bands the flat ones form the union of the real Grassmannians Gr(n, N).

**How the definition helps.** sign is an odd real function, so sign(H) commutes with every operator, unitary or antiunitary, that commutes with H, and anticommutes with every one that anticommutes with H. So the path (1 − t)H + t·sign(H) stays in the class, and it stays gapped because each eigenvalue moves between λ and sign(λ) without crossing 0 (our own). The work that remains is to identify the space of flat Hamiltonians with a classifying space of K-theory.

**Wikipedia:** [Periodic table of topological insulators and topological superconductors](https://en.wikipedia.org/wiki/Periodic_table_of_topological_insulators_and_topological_superconductors). It says: “For each of the symmetry classes, the question can be simplified by deforming the Hamiltonian into a "projective" Hamiltonian”

**Sources:** none listed.

### Connected graphs have unique ground modes

**Remember:** A finite metric graph gives edges positive finite lengths, and its free Laplacian comes from summed ∫\|f′\|² on vertex-consistent functions with square-integrable edge derivatives.

*Rules out counterexamples.* MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q10. arXiv math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite metric graph is a finite graph whose edges are intervals of positive finite length. Its free Laplacian is the operator that comes from the energy ∫\|f′\|², summed over edges. The energy is defined on functions with square-integrable derivatives on each edge and one common value at each vertex.

**Problem.** The free Laplacian on a connected finite metric graph with at least one edge has a simple zero eigenvalue. On two disjoint intervals the zero eigenvalue instead has multiplicity two.

**How the definition helps.** Zero energy forces f′ = 0, so f is constant on each edge (our own proof). The common value at each vertex makes the constant the same on a connected graph. The kernel of the free Laplacian is exactly the zero-energy functions. Two disjoint intervals share no vertex, so two independent constants survive.

**Paper or page:** [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3). It says: “In particular, its spectrum is real and takes the form λ₁ &lt; λ₂ ≤ λ₃ ≤ … → ∞”

**Sources:**

- [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3)

### Energy forms give Kirchhoff conditions

**Remember:** On a finite metric graph, the energy ∑∫\|f′\|² on functions with common vertex values and square-integrable edge derivatives defines A by ⟨Af, g⟩ = ∑∫f′ conj(g′).

*True by definition.* MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q10. arXiv math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a finite metric graph, whose edges are intervals of positive finite length, the energy of f is ∫\|f′\|² summed over edges. The energy is defined on functions with square-integrable derivatives that take one common value at each vertex. The associated operator A is defined by ⟨Af, g⟩ = ∫f′ conj(g′), summed over edges, for every such function g.

**Problem.** The associated operator acts as the negative second derivative on each edge. Its domain consists of the functions above with square-integrable second derivatives and zero sum of outgoing derivatives at each vertex.

**How the definition helps.** Integrating by parts against a test function leaves, at each vertex, its single value times the sum of outgoing derivatives (our own proof). Test values at different vertices are independent, so the boundary terms vanish only when each sum is zero. The theorem associating an operator to the energy makes this the operator’s domain.

**Paper or page:** [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3). It says: “(Aq f)\|ₑ = −f\|ₑ″ + q\|ₑ f\|ₑ”

**Sources:**

- [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3)

### Vertex cuts lower graph eigenvalues

**Remember:** The k-th free graph Laplacian eigenvalue is the min–max of summed ∫\|f′\|² over k-dimensional trial spaces with common vertex values and square-integrable edge derivatives.

*True by definition.* MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q10. arXiv math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Give each edge of a finite graph a positive finite length. A trial function has a square-integrable derivative on each edge and one common value at each vertex. The k-th eigenvalue of the free graph Laplacian is the min–max value of the energy ∫\|f′\|² over k-dimensional spaces of trial functions.

**Problem.** Splitting a vertex into r + 1 vertices cannot raise any eigenvalue of the free graph Laplacian. The new eigenvalue at index k is at least the old one at index k − r when k &gt; r.

**How the definition helps.** Splitting one vertex into r + 1 vertices drops r matching conditions, so the trial space grows and the energy stays the same. A larger trial space with the same energy can only lower each min–max value (our own proof). The old space has codimension r in the new one, so the new eigenvalue k is at least the old eigenvalue k − r.

**Paper or page:** [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3). It says: “Suppose Γ̃ is formed from Γ by making a rank r ≥ 1 cut of a vertex v of Γ, preserving standard conditions at all vertices.”

**Sources:**

- [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3)

### Signed traces cancel excited states

**Remember:** For a self-adjoint operator Q swapping orthogonal even and odd spaces with H = Q², the Witten index at inverse temperature β is the even trace minus odd trace of exp(−βH).

*True by definition.* MSC 81Q60 (Supersymmetry and quantum mechanics). arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In supersymmetric quantum mechanics, the state space splits into orthogonal even and odd parts. A self-adjoint operator Q swaps the two parts, and Q² = H is the energy operator. The Witten index at inverse temperature β is the signed trace: the trace of exp(−βH) on even states minus that on odd states.

**Problem.** Suppose exp(−βH) has finite trace for every β &gt; 0. Then the Witten index does not depend on β, and it equals the number of even zero-energy states minus the number of odd ones.

**How the definition helps.** At energy E &gt; 0, Q/√E pairs even states one to one with odd states, so they cancel in the signed trace (our own proof). Q commutes with H, so it preserves each energy space, and (Q/√E)² is the identity there. Only zero-energy states remain, and their count does not depend on β.

**nLab:** [Witten index](https://ncatlab.org/nlab/show/Witten+index). It says: “The Witten index or supersymmetric index of a supersymmetric quantum field theory is its partition function with the trace-operation replaced by the super-trace.”

**Sources:**

- [Edward Witten, Constraints on supersymmetry breaking (1982)](https://doi.org/10.1016/0550-3213(82)90071-2)

### Berry holonomy makes the closed-loop phase factor gauge invariant

**Remember:** Berry transport moves a unit vector ψ(t) along a closed loop of eigenlines P(t) with P(t)ψ′(t) = 0, and the Berry phase factor is the end-to-start scalar ratio.

*True by definition.* MSC 81Q70 (Differential geometric methods, including holonomy, Berry and Hannay phases, Aharonov-Bohm effect, etc. in quantum theory), 53C05. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a smooth closed loop of lines, each the eigenspace of an isolated simple eigenvalue, with P(t) the projection onto the line at parameter t. Berry transport moves a unit vector ψ(t) in the line so that P(t)ψ′(t) = 0. The Berry phase factor is the scalar by which the vector at the end of the loop differs from the starting vector.

**Problem.** The Berry phase factor does not depend on how one chooses the phases of the eigenstates along the loop. The phase angle itself is only determined modulo 2π.

**How the definition helps.** The definition of Berry transport uses no choice of eigenstate phases. Transport returns to the same line, and the scalar of a linear map on a line does not depend on a basis (our own). In the local integral formula, a phase change adds a derivative to the connection, so the angle shifts only by a multiple of 2π.

**Wikipedia:** [Berry connection and curvature](https://en.wikipedia.org/wiki/Berry_connection_and_curvature), [Geometric phase](https://en.wikipedia.org/wiki/Geometric_phase). It says: “However, its integral along a closed path, the Berry phase γₙ, is gauge-invariant up to an integer multiple of 2π.”

**Sources:**

- [M. V. Berry, Quantal phase factors accompanying adiabatic changes, Proceedings of the Royal Society of London A (1984)](https://doi.org/10.1098/rspa.1984.0023)
- [Barry Simon, Holonomy, the quantum adiabatic theorem, and Berry's phase, Physical Review Letters (1983)](https://doi.org/10.1103/PhysRevLett.51.2167)

### Rotation generators fix the commutators of angular momentum

**Remember:** Angular momentum about an axis, for spin or orbital motion, is iħ times the zero-angle derivative of that axis's unitary rotation operator.

*True by definition.* MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81S05, 22E70. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Angular momentum about an axis is the generator of rotations: iħ times the derivative at zero angle of the unitary rotation operator about that axis. This definition covers spin as well as orbital motion.

**Problem.** On states where all the products are defined, orbital, spin, and total angular momentum satisfy \[J₁, J₂\] = iħJ₃ and the cyclic versions. The commutator \[A, B\] means AB − BA.

**How the definition helps.** Differentiating a rotation representation preserves the Lie brackets, which measure how small rotations fail to commute (our own). For spin, use the double cover of the rotation group, which has the same brackets (our own). With the orbital formula r × p one must instead compute from the position and momentum commutators.

**Wikipedia:** [Angular momentum operator](https://en.wikipedia.org/wiki/Angular_momentum_operator). It says: “The most general and fundamental definition of angular momentum is as the generator of rotations.”

**Sources:** none listed.

### Weyl relations restore uniqueness

**Remember:** The Weyl relations require two vector-continuous one-parameter unitary groups U(s) and V(t) to obey U(s)V(t) = exp(icst)V(t)U(s) for all real s, t and fixed real c ≠ 0.

*Rules out counterexamples.* MSC 81S05 (Commutation relations and statistics as related to quantum mechanics (general)), 81R15. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Weyl relations concern two one-parameter unitary groups U(s) and V(t), for position and momentum, each continuous on every vector. They require U(s)V(t) = exp(icst)V(t)U(s) for all real s and t, with a fixed real c ≠ 0.

**Problem.** Any two irreducible pairs of groups that satisfy the Weyl relations for the same c are unitarily equivalent. A pair is irreducible if its groups have no common closed invariant subspace other than zero and the whole space.

**How the definition helps.** The Weyl relations force V(t) to shift the spectrum of position by every real amount, which the commutation relation alone does not. Position on a bounded interval has bounded spectrum, so it cannot satisfy the Weyl relations. Yet, in our own example, it and periodic momentum satisfy the commutation relation on smooth functions supported inside the interval. The Stone–von Neumann theorem proves uniqueness from the Weyl relations.

**Wikipedia:** [Stone–von Neumann theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93von_Neumann_theorem). It says: “one must require that the operators satisfy the exponentiated form of the canonical commutation relations, known as the Weyl relations.”

**Sources:**

- [Hermann Weyl, Quantenmechanik und Gruppentheorie (1927)](https://doi.org/10.1007/BF02055756)
- [John von Neumann, Die Eindeutigkeit der Schrödingerschen Operatoren (1931)](https://doi.org/10.1007/BF01457956)

### Primitive channels forget their inputs

**Remember:** A completely positive trace-preserving map Φ is a primitive quantum channel when one fixed power Φᴺ makes Φᴺ(ρ) positive definite for every state ρ.

*Rules out counterexamples.* MSC 81S22 (Open systems, reduced dynamics, master equations, decoherence). arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A quantum channel Φ is a completely positive trace-preserving linear map on matrices. It is primitive if one fixed number N of steps sends every state to a full-rank state. That is, Φᴺ(ρ) is positive definite for every state ρ.

**Problem.** Every primitive channel converges under iteration to one fixed full-rank state, regardless of its input.

**How the definition helps.** By the quantum Perron–Frobenius theorem, a primitive channel has a full-rank stationary state with simple eigenvalue one. All its other eigenvalues lie strictly inside the unit circle. Trace preservation then makes every input converge to that state. In our own example, the qubit channel that measures in a basis and prepares the other basis state alternates between the two basis states forever.

**Paper or page:** [Zero-error communication under discrete-time Markovian dynamics](https://arxiv.org/abs/2402.18703v3). It says: “∃ N ∈ ℕ such that ∀ ρ ∈ 𝕊𝒹(ℂ) and n ≥ N, Φⁿ(ρ) is of full rank.”

**Sources:**

- [Zero-error communication under discrete-time Markovian dynamics](https://arxiv.org/abs/2402.18703v3)
- [Mikel Sanz, David Pérez-García, Michael M. Wolf and J. Ignacio Cirac, A Quantum Version of Wielandt’s Inequality (2010)](https://doi.org/10.1109/TIT.2010.2054552)

### Composition makes Moyal products associative

**Remember:** The Moyal product f ⋆ g pulls back operator composition as W⁻¹(W(f)W(g)) under one-to-one Weyl quantization W of smooth rapidly decaying phase-space functions.

*True by definition.* MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Weyl quantization W turns each smooth rapidly decaying function on phase space into an operator on wavefunctions, and W is one to one. The Moyal product of two such functions f and g is the function whose quantization is the composition of theirs. In symbols, f ⋆ g = W⁻¹(W(f)W(g)).

**Problem.** The Moyal product is associative on smooth rapidly decaying functions on phase space.

**How the definition helps.** Both bracketings of three functions give W⁻¹ of the same composition of three operators, because composition is associative (our own explanation). Composition keeps the kernels smooth and rapidly decaying, so W⁻¹ applies. This definition agrees with the Moyal integral formula, and formally with the derivative series, which need not converge.

**Wikipedia:** [Moyal product](https://en.wikipedia.org/wiki/Moyal_product). It says: “It is an associative, non-commutative product”

**Sources:**

- [Hilbrand J. Groenewold, On the Principles of Elementary Quantum Mechanics (1946)](https://doi.org/10.1007/978-94-017-6065-2)

### Rank-one Wigner symbols multiply by overlaps

**Remember:** The Wigner function W(ψ, φ) of square-integrable states on ℝⁿ is (2πℏ)⁻ⁿ times the Weyl symbol of v ↦ ψ⟨φ, v⟩, whose star product mirrors composition.

*True by definition.* MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics). arXiv math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Weyl symbol of an operator on wavefunctions is the function of position and momentum that Weyl quantization turns into that operator. The star product of two Weyl symbols is the symbol of the composition of their operators. The Wigner function W(ψ,φ) of square-integrable ψ and φ on ℝⁿ is (2πℏ)⁻ⁿ times the symbol of the rank-one map v ↦ ψ⟨φ,v⟩.

**Problem.** The star product of W(ψ,φ) and W(ψ′,φ′) equals ⟨φ,ψ′⟩ W(ψ,φ′)/(2πℏ)ⁿ. The inner product is linear in its second argument.

**How the definition helps.** Composing v ↦ ψ⟨φ,v⟩ after v ↦ ψ′⟨φ′,v⟩ gives v ↦ ⟨φ,ψ′⟩ψ⟨φ′,v⟩, so one inner product remains (our own proof). Translating back to symbols leaves one factor 1/(2πℏ)ⁿ. This avoids the integral formula for the star product.

**Paper or page:** [Phase Space Representation of the Density Operator: Bopp Pseudodifferential Calculus and Moyal Product](https://arxiv.org/abs/2411.14391v2). It says: “Let ψ, ψ′, φ, φ′ be in L²(ℝⁿ).”

**Sources:**

- [Phase Space Representation of the Density Operator: Bopp Pseudodifferential Calculus and Moyal Product](https://arxiv.org/abs/2411.14391v2)

### Wigner functions preserve both marginals

**Remember:** The Wigner function of a normalized smooth rapidly decaying ψ on ℝ is W(x,p) = (2π)⁻¹∫ exp(−ipy) ψ(x+y/2) conj(ψ(x−y/2)) dy.

*True by definition.* MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics). arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Wigner function of a normalized smooth rapidly decaying wavefunction ψ on ℝ, in units ℏ = 1, is W(x,p) = (2π)⁻¹∫ exp(−ipy) ψ(x+y/2) conj(ψ(x−y/2)) dy. The two arguments sit symmetrically about x, so one Fourier integral sees both position and momentum.

**Problem.** Integrating the Wigner function over momentum gives the position probability density. Integrating over position gives the momentum probability density.

**How the definition helps.** Integrating over p is Fourier inversion at y = 0, which gives \|ψ(x)\|² (our own derivation). Integrating over x, the change u = x+y/2, v = x−y/2 has Jacobian one and splits the integral into the momentum wavefunction times its conjugate.

**Wikipedia:** [Wigner quasiprobability distribution](https://en.wikipedia.org/wiki/Wigner_quasiprobability_distribution). It says: “Marginal distributions for x and p are recovered by integrating over p and x respectively.”

**Sources:**

- [Eugene Wigner, On the Quantum Correction For Thermodynamic Equilibrium (1932)](https://doi.org/10.1103/PhysRev.40.749)

### Causal propagation gives spacelike commutation

**Remember:** A free scalar field satisfies \[φ(f), φ(g)\] = i⟨f, (Gᵣ − Gₐ)g⟩I on real compactly supported smooth tests, where Gᵣ and Gₐ propagate sources into causal future and past.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T20. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The retarded and advanced propagators Gᵣ and Gₐ of the field equation spread a source only into its causal future and its causal past. The free scalar field is defined to satisfy \[φ(f), φ(g)\] = i⟨f,(Gᵣ−Gₐ)g⟩I, in units ℏ = 1. Here f and g are real smooth compactly supported tests, φ(f) is the field averaged against f, and ⟨,⟩ integrates over spacetime.

**Problem.** On a spacetime with a surface for complete initial data, φ(f) and φ(g) commute when no causal path joins the supports of f and g.

**How the definition helps.** If no causal path joins the supports, (Gᵣ−Gₐ)g vanishes on the support of f, so the commutator is zero (our own proof). This avoids evolving commutators from initial data. One must still construct Gᵣ and Gₐ and show that they match quantization from initial data.

**nLab:** [causal propagator](https://ncatlab.org/nlab/show/causal+propagator). It says: “its support as a distribution, is, for one of the two arguments fixed, the causal cone of that point”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes](https://doi.org/10.1007/s00220-014-2097-7)

### Complement cyclicity forces local faithfulness

**Remember:** A local net assigns bounded-operator algebras to open regions that commute when spacelike, and is locally cyclic if each nonempty algebra applied to the vacuum is dense.

*Rules out counterexamples.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A local net assigns an algebra of bounded operators to each open region of spacetime, and the algebras of spacelike separated regions commute. The net is locally cyclic if the algebra of each nonempty open region, applied to the vacuum vector, gives a dense set of vectors.

**Problem.** In a locally cyclic local net, take a region whose spacelike complement contains a nonempty open set. No nonzero operator in the algebra of that region annihilates the vacuum vector.

**How the definition helps.** If A annihilates the vacuum Ω, then ABΩ = BAΩ = 0 for every B in the algebra of the spacelike complement. Local cyclicity makes the vectors BΩ dense, so the bounded operator A is zero. The Reeh–Schlieder theorem proves local cyclicity from the vacuum field axioms. Cyclicity for the whole algebra is not enough: a product vector is cyclic for all two-qubit matrices, yet a one-qubit projection kills it (our own).

**nLab:** [Reeh-Schlieder theorem](https://ncatlab.org/nlab/show/Reeh-Schlieder+theorem). It says: “there cannot be a nonzero localized observable that annihilates the vacuum.”

**Sources:** none listed.

### Forward spectrum gives imaginary translations

**Remember:** The spectrum condition puts every joint spectral value (E, k) of the translation generators in the forward cone E ≥ ‖k‖.

*Rules out counterexamples.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let U(x) = exp(iP·x) be a strongly continuous unitary representation of spacetime translations, with the pairing (E,k)·(s,v) = Es − ⟨k,v⟩. The spectrum condition requires every joint spectral value p = (E,k) of the generators P to lie in the forward cone E ≥ ‖k‖.

**Problem.** Under the spectrum condition, each coefficient ⟨a,U(x)b⟩ extends continuously from real translations to the tube x+iy, where y = (s,v) and s &gt; ‖v‖. The extension is bounded and holomorphic inside the tube.

**How the definition helps.** In the forward cone p·y ≥ 0 whenever y = (s,v) has s &gt; ‖v‖, so the damping factor exp(−p·y) is at most 1. This bound lets us integrate exp(ip·(x+iy)) against the finite spectral measure of a and b, which gives a bounded holomorphic extension (our own proof). Dominated convergence gives the boundary values. Our own counterexample is the character exp(ix₁), with zero energy and nonzero momentum, whose continuation grows without bound.

**nLab:** [Wightman axioms](https://ncatlab.org/nlab/show/Wightman+axioms). It says: “The spectrum of the energy-momentum operator P is concentrated in the closed upper (forward) light cone V⁺.”

**Sources:** none listed.

### Spectral ground states survive symmetries

**Remember:** A ground state comes from a cyclic unit vector fixed by a unitary group implementing time evolution with nonnegative generator.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A state ω on an algebra is a ground state for the time evolution αₜ if some representation π has two properties. First, a cyclic unit vector Ω gives ω(a) = ⟨Ω,π(a)Ω⟩, where cyclic means that the vectors π(a)Ω are dense. Second, a strongly continuous unitary group U(t) fixes Ω, has nonnegative generator and satisfies U(t)π(a)U(t)\* = π(αₜ(a)).

**Problem.** If an automorphism β of the algebra commutes with every αₜ, then ω ∘ β is a ground state for every ground state ω.

**How the definition helps.** The representation π ∘ β gives the state ω ∘ β with the same vector Ω and the same unitary group (our own proof). Since β is onto, Ω stays cyclic. Since β commutes with αₜ, the group still satisfies U(t)π(β(a))U(t)\* = π(β(αₜ(a))).

**Paper or page:** [Ground state representations of some non-rational conformal nets](https://arxiv.org/abs/1807.11723v2). It says: “If α commutes with Ad U(τ(t)), then ω ∘ α is a ground state.”

**Sources:**

- [Yoh Tanimoto, Ground State Representations of Some Non-Rational Conformal Nets](https://doi.org/10.3390/sym10090415)

### Split inclusions allow independent states

**Remember:** An inclusion M ⊂ N of von Neumann algebras is split when a type I factor F satisfies M ⊂ F ⊂ N.

*Makes the theorem clean to state or prove.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A type I factor acts as all bounded operators on one tensor factor of the Hilbert space and trivially on the other. An inclusion M ⊂ N of von Neumann algebras is split if some type I factor F satisfies M ⊂ F ⊂ N. The commutant N′ is the set of bounded operators commuting with N.

**Problem.** Suppose M ⊂ N is split and φ and ψ are normal states on M and N′. Then their generated von Neumann algebra admits a normal state ω satisfying ω(ab) = φ(a)ψ(b) for a ∈ M and b ∈ N′.

**How the definition helps.** Since M ⊂ F ⊂ N, M acts on the first tensor factor and N′ acts on the second. So the algebra they generate is their spatial tensor product, by the split theorem. A product of the two normal states on this tensor product gives the required ω (our own deduction).

**nLab:** [split inclusion of von Neumann algebras](https://ncatlab.org/nlab/show/split+inclusion+of+von+Neumann+algebras). It says: “extends to a spatial isomorphism, the tensor product used here is the spatial tensor product.”

**Sources:**

- [Vincenzo Morinelli, Yoh Tanimoto and Mihály Weiner, Conformal Covariance and the Split Property](https://doi.org/10.1007/s00220-017-2961-3)

### Reflected covariance tests Gaussian laws

**Remember:** Reflected covariance is 𝔼\[X(f ∘ θ)X(g)\] on positive-time tests, and reflection positivity requires 𝔼\[conj(F ∘ θ)F\] ≥ 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Let X be a centered real Gaussian random distribution whose law is invariant under time reflection θ. Its reflected covariance is B(f,g) = 𝔼\[X(f ∘ θ)X(g)\] for real smooth compactly supported positive-time tests f and g. Reflection positivity asks 𝔼\[conj(F ∘ θ)F\] ≥ 0 for every bounded measurable F of finitely many positive-time evaluations.

**Problem.** The law is reflection positive exactly when B(f,f) ≥ 0 for every such test f.

**How the definition helps.** Divide each exp(iX(f)) by its mean; then the matrix of reflected expectations has entries exp(B(f,g)) (our own argument). If B is positive semidefinite, entrywise products keep this so, hence so does the exponential series, and these exponentials are dense among square-integrable observations. Conversely, truncating a linear evaluation X(f) gives B(f,f) ≥ 0.

**nLab:** [Osterwalder-Schrader theorem](https://ncatlab.org/nlab/show/Osterwalder-Schrader+theorem). It says: “Let θ : (x, t) ↦ (x, −t) be the time reflection. Then the content of the axiom is: 0 ≤ ⟨θA, A⟩\[L₂\].”

**Sources:**

- [Arici, Becker, Ripken, Saueressig and van Suijlekom, Reflection positivity in higher derivative scalar theories (2018)](https://doi.org/10.1063/1.5027231)

### Reflection positivity survives weak limits

**Remember:** A field law invariant under time reversal θ is reflection positive if 𝔼\[conj(F ∘ θ)F\] ≥ 0 for bounded continuous positive-time F.

*True by definition. Confidence: medium.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A random field is a random continuous linear functional on rapidly decreasing smooth test functions on Euclidean space. Let θ reverse time, and let the law of the field be invariant under θ. The law is reflection positive if 𝔼\[conj(F ∘ θ)F\] ≥ 0 for every bounded continuous function F of finitely many field evaluations on positive-time tests.

**Problem.** Any weak limit of such reflection-positive laws is reflection positive. The limit also satisfies the inequality for every bounded measurable function of its positive-time evaluations.

**How the definition helps.** Each product conj(F ∘ θ)F is bounded and continuous, so its expectation passes to a weak limit. Bounded continuous functions F approximate every bounded measurable function of positive-time evaluations in mean square (our own proof). Time symmetry gives the same error after reflection, which extends the inequality to the measurable functions.

**Paper or page:** [Stochastic quantization of two-dimensional P(Φ) Quantum Field Theory](https://arxiv.org/abs/2311.04137). It says: “is invariant under the Euclidean symmetries of the plane and reflection positive.”

**Sources:**

- [Stochastic quantization of two-dimensional P(Φ) Quantum Field Theory](https://arxiv.org/abs/2311.04137)

### Split weights preserve reflection positivity

**Remember:** For a bounded nonnegative positive-time weight w, the split-weighted law under time reversal θ has density w(w ∘ θ)/𝔼\[w(w ∘ θ)\].

*True by definition. Confidence: medium.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let a field law be invariant under time reversal θ, and call a function of the field at positive times a future observation. The law is reflection positive if 𝔼\[conj(F ∘ θ)F\] ≥ 0 for every bounded measurable future observation F. For a bounded nonnegative future observation w with Z = 𝔼\[w(w ∘ θ)\] &gt; 0, the split-weighted law has density w(w ∘ θ)/Z.

**Problem.** If the original law is reflection positive, the split-weighted law is reflection positive.

**How the definition helps.** Since w is real, the new law’s reflected test of F is the old law’s reflected test of wF, divided by Z. In our own proof, wF is still a bounded future observation, so this is nonnegative.

**Wikipedia:** [Schwinger function](https://en.wikipedia.org/wiki/Schwinger_function). It says: “which only depends on φ on the positive half-space (φ₊), and S₋ which only depends upon φ on the negative half-space (φ₋)”

**Sources:** none listed.

### Wick subtraction saves the square

**Remember:** The Wick square of a cutoff Gaussian field φₙ at a point x is φₙ(x)² − 𝔼\[φₙ(x)²\], the pointwise square minus its expectation.

*Rules out counterexamples.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a flat two-dimensional torus, take the centered Gaussian field with covariance (−Δ + m²)⁻¹, m &gt; 0. Let φₙ be this field cut off to Fourier frequencies of length at most n. The Wick square of φₙ at a point x is φₙ(x)² − 𝔼\[φₙ(x)²\], the square minus its mean.

**Problem.** The integrated Wick squares converge in mean square as the cutoff n increases. The integrated plain squares φₙ(x)² diverge to infinity almost surely.

**How the definition helps.** Integrated, the Wick square is a sum of centered squares of independent Gaussian Fourier coefficients (our own proof). In two dimensions the coefficient variances have divergent sum but summable squares, so the centered sum converges in mean square and almost surely. Adding back the divergent means makes the integrated plain squares diverge almost surely.

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420). It says: “For every n ∈ ℕ, we have sup(N ≥ 1) 𝔼\[((1/L²) ∫Λ :φ(GFF,N)ⁿ(x): dx)²\] &lt; ∞.”

**Sources:**

- [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420)

### Charge characters exclude fractional monopoles

**Remember:** A degree-two differential character assigns an additive ℝ/ℤ phase to each 1-cycle that equals normalized magnetic flux mod ℤ on boundaries.

*Rules out counterexamples.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory). arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Away from a magnetic source, a degree-two differential character assigns a phase in ℝ/ℤ to each smooth integral one-cycle, additively in the cycle. On a boundary, the phase must equal the normalized magnetic flux through the spanning chain, modulo integers.

**Problem.** The normalized magnetic flux of such a character is an integer through every closed oriented surface in its domain. A monopole with normalized flux ½ through its surrounding sphere therefore admits no character.

**How the definition helps.** A closed surface spans the zero cycle, whose phase is zero, so its flux is an integer (our own derivation). Half the unit-area form on a sphere has flux ½, so no character carries it (our own example). The comparison theorem identifies these characters with circle bundles with connection.

**nLab:** [Dirac charge quantization](https://ncatlab.org/nlab/show/Dirac+charge+quantization). It says: “the electromagnetic field must be a connection on a principal U(1) bundle whose first Chern class is the discrete measure for the units of magnetic charge.”

**Wikipedia:** [Magnetic monopole](https://en.wikipedia.org/wiki/Magnetic_monopole). It says: “The total magnetic flux is none other than the first Chern number of the principal bundle, and depends only upon the choice of the principal bundle, and not the specific connection over it.”

**Sources:**

- [Daniel S. Freed, Dirac charge quantization and generalized differential cohomology](https://doi.org/10.4310/sdg.2002.v7.n1.a6)
- [Jeff Cheeger and James Simons, Differential characters and geometric invariants](https://doi.org/10.1007/bfb0075216)

### The covariant derivative commutator gives gauge-covariant field strength

**Remember:** Field strength F is the commutator DᵢDⱼ − DⱼDᵢ of covariant derivatives, which conjugate as UDU⁻¹ under a gauge change U.

*True by definition.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 53C05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A gauge change U is a position-dependent change of basis for the internal field values, and a covariant derivative D changes to UDU⁻¹ under it. The field strength F in two coordinate directions is the commutator DᵢDⱼ − DⱼDᵢ, which is a matrix acting at each point.

**Problem.** Under a gauge change, F becomes UFU⁻¹. Therefore the trace of F² does not change.

**How the definition helps.** Conjugation by U carries DᵢDⱼ − DⱼDᵢ to U(DᵢDⱼ − DⱼDᵢ)U⁻¹, so F becomes UFU⁻¹ (our own proof). Then F² becomes UF²U⁻¹, and cyclicity of the trace leaves its trace unchanged.

**Wikipedia:** [Gauge covariant derivative](https://en.wikipedia.org/wiki/Gauge_covariant_derivative). It says: “Unlike the partial derivatives, the gauge covariant derivatives do not commute. However they almost do in the sense that the commutator is not an operator of order 2 but of order 0, i.e. is linear over functions:”

**Sources:** none listed.

### The trace of parallel transport makes Wilson loops gauge invariant

**Remember:** A Wilson loop is the trace, in a chosen representation, of a connection's parallel transport around a closed path.

*True by definition.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 53C05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Parallel transport along a path is the linear map between the internal vector spaces at its ends given by a connection. A Wilson loop is the trace, in a chosen representation, of the parallel transport around a closed path.

**Problem.** A Wilson loop is unchanged by local changes of basis in the internal vector spaces. These are called gauge transformations.

**How the definition helps.** On a closed path the same basis change acts at both ends, so the transport matrix is conjugated and its trace is unchanged. The path-ordered exponential is the same transport, written as the solution of a linear differential equation along the path (our own).

**Wikipedia:** [Wilson loop](https://en.wikipedia.org/wiki/Wilson_loop). It says: “The trace of closed Wilson lines is a gauge invariant quantity known as the Wilson loop”

**Paper or page:** [Four Dimensional Quantum Yang-Mills Theory for Weak Coupling Strength: Mass Gap Implies Quark Confinement](https://arxiv.org/abs/2406.16881v2). It says: “The Wilson loop is gauge invariant, i.e. W\[γᶠ\](𝐀ᶠ) = W\[γ\](𝐀) for all gauge transforms f”

**Sources:**

- [Kenneth G. Wilson, Confinement of quarks, Physical Review D 10 (1974) 2445](https://doi.org/10.1103/PhysRevD.10.2445)

### Differential extensions localize scale changes

**Remember:** The differential extension of \|x\|⁻⁴ at scale μ &gt; 0 in ℝ⁴ is the distributional Laplacian −¼ Δ\[log(μ²\|x\|²)/\|x\|²\].

*True by definition. Confidence: medium.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In four Euclidean dimensions the scalar bubble kernel \|x\|⁻⁴ is not integrable at zero, so it needs an extension to a distribution. The differential extension at scale μ &gt; 0 is T(μ) = −¼ Δ\[log(μ²\|x\|²)/\|x\|²\], the distributional Laplacian of a locally integrable function. Away from zero, T(μ) equals \|x\|⁻⁴.

**Problem.** For any positive scales μ and ν, T(ν) − T(μ) = 2π² log(ν/μ) δ₀, where δ₀ evaluates a test at zero.

**How the definition helps.** Subtracting the logarithms leaves the constant 2 log(ν/μ), so T(ν) − T(μ) = −½ log(ν/μ) Δ\|x\|⁻² (our own calculation). The fundamental solution identity Δ\|x\|⁻² = −4π²δ₀ gives the coefficient.

**nLab:** [differential renormalization](https://ncatlab.org/nlab/show/differential+renormalization). It says: “makes choices for defining time-ordered products/Feynman amplitudes at coincident interaction vertices.”

**Sources:**

- [Daniel Z. Freedman, Kenneth Johnson and José I. Latorre, Differential Regularization and Renormalization (1992)](https://doi.org/10.1016/0550-3213(92)90240-C)

### Automorphisms count Wick pairings

**Remember:** A diagram G is an orbit of pairings under relabellings fixing external labels, and Aut(G) is one pairing's stabilizer.

*True by definition.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The relabelling group permutes identical vertices and the ends at each vertex, and it fixes the external labels. A diagram G is an orbit of this group on pairings of field occurrences, and Aut(G) is the stabilizer of one pairing in G. The formal Gaussian expansion sums over pairings and divides by the order of the relabelling group.

**Problem.** After coupling constants and covariance factors are removed, each diagram has coefficient 1/\|Aut(G)\|, where Aut(G) is its automorphism group.

**How the definition helps.** The coefficient of a diagram is its orbit size divided by the group order, and the orbit–stabilizer formula makes this 1/\|Aut(G)\| (our own proof). The group order is the product of every vertex degree factorial and every identical-vertex multiplicity factorial.

**Wikipedia:** [Feynman diagram](https://en.wikipedia.org/wiki/Feynman_diagram). It says: “the contribution of each Feynman diagram must be divided by the order of its group of automorphisms”

**Sources:** none listed.

### Projective gauges allow partial sums

**Remember:** For f homogeneous of degree −n on positive ℝⁿ, the projective form fω contracts radial x into the first slot of the volume form.

*True by definition.* MSC 81T18 (Feynman diagrams), 81Q30. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let f be homogeneous of degree −n on the positive vectors of ℝⁿ. Let ω be the coordinate volume form with the radial vector x inserted into its first slot. The projective form fω is unchanged by positive scaling and vanishes on radial directions, so it is a form on the space of rays.

**Problem.** Suppose fω has an absolutely convergent integral over the rays, and take the surface where a nonempty subset of the coordinates sums to one. With the orientation induced from the rays, the integral of fω over this surface is the same for every subset.

**How the definition helps.** Each ray meets the surface where a chosen subset of coordinates sums to one in exactly one point (our own proof). So the surface is a copy of the space of rays, and every choice computes the same integral of fω. Taking all coordinates gives the usual simplex formula for Feynman parameters.

**Wikipedia:** [Feynman parametrization](https://en.wikipedia.org/wiki/Feynman_parametrization). It says: “the sum in the Dirac delta function can be reduced to a subset of Feynman parameters.”

**Sources:**

- [Hung Cheng and Tai Tsun Wu, Expanding Protons: Scattering at High Energies](https://openlibrary.org/works/OL5274534W)

### Wick ordering removes self-contractions

**Remember:** The nth Wick power of a centered Gaussian X is n! times the tⁿ coefficient of exp(tX − t² Var(X)/2).

*Rules out counterexamples.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Give each vertex one centered variable, all jointly Gaussian. The nth Wick power of such a variable X is n! times the coefficient of tⁿ in exp(tX − t² Var(X)/2). A pairing groups all the factors of a product into pairs and contributes the product of the covariances of the pairs.

**Problem.** The expectation of a product of Wick powers equals the sum over the pairings in which every pair joins two different vertices. An ordinary square at a single vertex instead has expectation Var(X).

**How the definition helps.** The expectation of exp(∑ tᵢXᵢ) is exp(½ Var(∑ tᵢXᵢ)), and the subtracted terms cancel its diagonal part (our own proof). Only cross terms tᵢtⱼ Cov(Xᵢ,Xⱼ) remain, and these pair different vertices. Comparing coefficients gives the formula, including the quoted two-vertex case.

**Paper or page:** [Renormalising Feynman diagrams with multi-indices](https://arxiv.org/abs/2501.08151v3). It says: “Let X and Y be jointly Gaussian centred random variables. Then for any n,m ≥ 0 one has 𝔼\[Hₙ(X)Hₘ(Y)\] = δₘⁿ n!𝔼\[XY\]ⁿ”

**Sources:**

- [Yvain Bruned and Yingtong Hou, Renormalising Feynman diagrams with multi-indices](https://arxiv.org/abs/2501.08151v3)

### Contractions turn time ordering into multiplication

**Remember:** The time-ordered product sums all disjoint pairwise contractions of F and G with ℏ times the Feynman kernel, matching T = exp(ℏC/2).

*True by definition.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A regular polynomial functional is a polynomial in a field with smooth compactly supported coefficients, where the field need not solve the field equation. The operator C contracts the second functional derivative with the symmetric Feynman kernel, and T = exp(ℏC/2) with ℏ a formal parameter. The time-ordered product of F and G sums over all sets of disjoint pairs, one field from each, contracted with ℏ times the kernel.

**Problem.** For regular polynomial functionals F and G, the time-ordered product of TF and TG equals T(FG). Consequently the time-ordered product is associative.

**How the definition helps.** By the product rule, C acting on FG splits into contractions inside F, inside G, and twice the contraction between them (our own explanation). These operators commute, so the exponential factors, and its cross part is exactly the time-ordered product. The series terminate on polynomials, T has inverse exp(−ℏC/2), and associativity follows from that of the ordinary product.

**nLab:** [Wick algebra](https://ncatlab.org/nlab/show/Wick+algebra). It says: “time-ordered product on regular polynomial observables isomorphic to pointwise product”

**Sources:** none listed.

### Field equations remove commutator degeneracy

**Remember:** A test class labeling a smeared Klein–Gordon field is a smooth compactly supported function f modulo Ph for compactly supported smooth h.

*Rules out counterexamples.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let P be the real Klein–Gordon operator on a globally hyperbolic spacetime without boundary, and let E be its retarded minus advanced solution operator. A test class is a compactly supported smooth real function f, taken up to adding Ph with h compactly supported and smooth. Each test class labels one smeared field.

**Problem.** The integral of f times Eg against spacetime volume gives a well-defined nondegenerate skew bilinear form on test classes.

**How the definition helps.** Since EP = 0 and PE = 0, adding Ph to either test leaves the pairing unchanged, so the form is well defined (our own). Formal self-adjointness makes E skew-adjoint, so f pairs to zero with every g exactly when Ef = 0. The exact sequence for the causal propagator says Ef = 0 only for f = Ph with h compactly supported. So the quotient removes precisely the degenerate tests (our own explanation).

**nLab:** [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation). It says: “the quotient space of the compactly supported dual sections by the image of P:”

**Sources:**

- [Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes](https://doi.org/10.1007/s00220-014-2097-7)

### Hadamard kernels admit powers

**Remember:** A scalar Hadamard two-point function has wave front set (k, −k′) where k is future lightlike and k′ is parallel-transported along the ray.

*Rules out counterexamples.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 35A27. arXiv math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A scalar Hadamard two-point function is a distribution whose singular directions, its wave front set, all point to the future in the first argument. They are exactly the pairs (k, −k′), where k is a future-directed lightlike covector and k′ is its parallel transport along the light ray.

**Problem.** On a globally hyperbolic spacetime without boundary, every positive integer power of a free scalar Hadamard two-point function exists as a distribution.

**How the definition helps.** Sums of future-directed covectors cannot vanish, so Hörmander’s multiplication theorem applies to every finite power (our own argument). The massless causal propagator in four-dimensional flat spacetime has both time orientations. Near a nonzero point on the light cone it contains a delta transverse to the cone, and squaring smooth approximations to that delta gives no distributional limit.

**nLab:** [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution), [wavefront set](https://ncatlab.org/nlab/show/wavefront+set). It says: “the wave front set is one causal half that of the causal propagator:”

**Sources:**

- [Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time](https://doi.org/10.1007/BF02100096)

### Hadamard kernels restrict to Cauchy data

**Remember:** A scalar Hadamard two-point function has wave front set (k, −k′) for nonzero future lightlike k parallel-transported along a light ray to k′.

*Makes the theorem clean to state or prove.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 35A27. arXiv math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A scalar Hadamard two-point function is a distribution whose singular directions, its wave front set, are exactly the pairs (k, −k′) along light rays. Here k is a nonzero future-directed lightlike covector and k′ is its parallel transport along the ray, so both entries are lightlike.

**Problem.** For a free scalar field on a globally hyperbolic spacetime without boundary, let Σ be a smooth spacelike surface meeting every inextendible causal curve exactly once. The Hadamard two-point function and its normal derivatives in either argument restrict to distributions on Σ × Σ.

**How the definition helps.** A covector normal to Σ × Σ has timelike or zero entries, so it is never a singular pair of two nonzero lightlike entries (our own argument). Differentiation adds no singular directions. Hörmander’s restriction theorem then gives the result.

**nLab:** [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “the wave front set is one causal half that of the causal propagator:”

**Sources:**

- [Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time](https://doi.org/10.1007/BF02100096)

### The commutator completes Hadamard directions

**Remember:** A distribution W passes the Hadamard test if its wave front set lies in pairs (k, −k′) of future lightlike k and its ray transport k′.

*True by definition.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 35A27. arXiv math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let C be the set of pairs (k, −k′), where k is a future-directed lightlike covector and k′ is its parallel transport along a light ray. A scalar two-point distribution W passes the Hadamard test if its wave front set, the directions in which it is singular, lies in C.

**Problem.** On a globally hyperbolic spacetime without boundary, let E be the Klein–Gordon causal propagator, retarded minus advanced solution operator. If W passes the test and W minus its transpose equals iE, then the wave front set of W equals C.

**How the definition helps.** The wave front set of E contains every pair in C (our own argument). Subtraction creates no singular directions, and the transpose has only past-pointing first entries, so W must supply all of C. Radzikowski’s theorem connects this directional test to the traditional local expansion.

**nLab:** [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “the wave front set is one causal half that of the causal propagator:”

**Sources:**

- [Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time](https://doi.org/10.1007/BF02100096)

### Adding twisted sectors makes the partition function of an orbifold modular invariant

**Remember:** An orbifold CFT keeps G-fixed states across g-twisted sectors, with torus partition function (1/\|G\|) Σ Z(g, h) over commuting pairs (g, h).

*True by definition. Confidence: medium.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 81T30. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group G act by symmetries on a two-dimensional conformal field theory. The orbifold theory keeps only the states that G fixes, and for each g in G it adds a twisted sector: states of a closed string whose field returns to itself only up to the action of g. Its partition function on the torus is Z = (1/\|G\|) Σ Z(g, h), a sum over the commuting pairs (g, h), where Z(g, h) is the trace over the sector twisted by g with h inserted.

**Problem.** Suppose the modular group SL(2, ℤ) only permutes the terms, with no extra phases: Z(g, h)(τ + 1) = Z(g, gh)(τ) and Z(g, h)(−1/τ) = Z(h, g⁻¹)(τ). Then Z is modular invariant. The sum of the terms Z(1, h) with no twist is, in general, not modular invariant.

**How the definition helps.** The modular group mixes the two directions of the torus, so the transformation τ ↦ −1/τ turns the insertion of h into a twist by h. The older definition keeps only the states that G fixes, with partition function (1/\|G\|) Σ Z(1, h), and this transformation sends it to the sum of the twisted terms Z(h, 1), so it is not invariant. With all commuting pairs in the sum, the two rules map the set of commuting pairs to itself one-to-one, so the sum is invariant by its definition (our own). The work moves into the construction of the twisted sectors and into the check that no phases appear. The check can fail, and the failure is called an anomaly (our own).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold). It says: “However string theory requires us to add new parts of the closed string Hilbert space — namely the twisted sectors where the fields defined on the closed strings are periodic up to an action from G.”

**Sources:**

- [L. Dixon, J. A. Harvey, C. Vafa, E. Witten, Strings on orbifolds, Nuclear Physics B 261 (1985) 678–686](https://doi.org/10.1016/0550-3213(85)90593-0)
- [L. Dixon, J. Harvey, C. Vafa, E. Witten, Strings on orbifolds (II), Nuclear Physics B 274 (1986) 285–314](https://doi.org/10.1016/0550-3213(86)90287-7)

### Sewing gives an annulus semigroup

**Remember:** A Segal theory assigns state spaces to circles and linear operators to conformal annuli so sewing annuli along a circle composes their operators.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics). arXiv math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Segal theory without anomaly gives each parametrized circle a state space. It gives each annulus between two circles, up to conformal equivalence, a linear operator between their state spaces. Its sewing axiom says that sewing two annuli along a matching circle composes their operators.

**Problem.** Let T(t) denote the operator for a round annulus with radii exp(−t) and 1 and standard angular parametrizations. Then T(s + t) = T(s)T(t) for all s,t &gt; 0.

**How the definition helps.** Sewing round annuli with ratios exp(−s) and exp(−t) gives the round annulus with ratio exp(−(s + t)). So the sewing axiom gives T(s + t) = T(s)T(t). Our own calculation rescales the second annulus to match the first along their common boundary.

**nLab:** [conformal cobordism category](https://ncatlab.org/nlab/show/conformal+cobordism+category). It says: “One way to axiomatize conformal field theory (see there) in FQFT-style is as a suitable monoidal functor on a category of conformal cobordisms”

**Sources:**

- [Graeme Segal, The Definition of Conformal Field Theory](https://doi.org/10.1017/CBO9780511526398.019)

### The Sugawara construction turns translation invariance into the KZ equations

**Remember:** The Sugawara translation operator is L₋₁ = (1/(k+h∨)) Σₐ Σₘ≥₀ Jᵃ₋₁₋ₘ Jᵃₘ, and a primary vector is killed by all positive-index modes.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 17B67, 32G34. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Jᵃₘ be the modes of an affine Lie algebra at level k, for an orthonormal basis of 𝔤, and let h∨ be the dual Coxeter number. The Sugawara construction sets L₋₁ = (1/(k+h∨)) Σₐ Σₘ≥₀ Jᵃ₋₁₋ₘ Jᵃₘ, and this L₋₁ is the translation operator. A primary vector is a vector killed by all modes of positive index.

**Problem.** Let Ψ be a genus-zero conformal block of primary fields at points z₁, …, zₙ, at level k ≠ −h∨. Then (k + h∨) ∂Ψ/∂zᵢ = Σⱼ≠ᵢ ΩᵢⱼΨ/(zᵢ − zⱼ), where Ωᵢⱼ is the Casimir tensor on factors i and j, up to a convention-dependent sign.

**How the definition helps.** Because L₋₁ is translation, it acts on the field at zᵢ as ∂/∂zᵢ, and on a primary vector the Sugawara formula leaves only (1/(k+h∨)) Σₐ Jᵃ₋₁Jᵃ₀. The Ward identity, the invariance of blocks under global currents, moves Jᵃ₋₁ from zᵢ to the other points (our own summary). At zⱼ it acts by Jᵃ₀ divided by zᵢ − zⱼ, up to sign, which gives the Casimir terms. The work moves into the Sugawara theorem that this L₋₁ is the translation operator.

**Wikipedia:** [Knizhnik–Zamolodchikov equations](https://en.wikipedia.org/wiki/Knizhnik%E2%80%93Zamolodchikov_equations). It says: “The Knizhnik–Zamolodchikov equations result from the Sugawara construction of the Virasoro algebra from the affine Lie algebra.”

**Sources:**

- [V. G. Knizhnik, A. B. Zamolodchikov, Current algebra and Wess-Zumino model in two dimensions, Nuclear Physics B 247 (1984)](https://doi.org/10.1016/0550-3213(84)90374-2)

### Integer levels preserve Chern–Simons phases

**Remember:** The Chern–Simons action at integer level k is Sₖ(A) = (k/4π)∫tr(A∧dA + ⅔A∧A∧A), with quantum phase exp(iSₖ(A)).

*Rules out counterexamples.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a closed oriented three-manifold, the Chern–Simons action of an SU(2) connection A at level k is Sₖ(A) = (k/4π)∫tr(A∧dA + ⅔A∧A∧A). The quantum phase of A is exp(iSₖ(A)). The theory requires the level k to be an integer.

**Problem.** On a closed oriented three-manifold the phase is invariant under changes of gauge at integer level. On the three-sphere, identified with SU(2), the identity map has degree one and multiplies the phase by −1 at level one-half.

**How the definition helps.** A gauge change g shifts the action by 2πk times its winding number deg(g). So it multiplies the phase by exp(2πik deg(g)), which equals one for every integer level (our own calculation). The identity map of SU(2) has degree one, so level one-half gives the factor −1.

**nLab:** [level (Chern-Simons theory)](https://ncatlab.org/nlab/show/level+%28Chern-Simons+theory%29). It says: “only for certain discrete choices of the scale (a global prefactor) of the Lagrangian.”

**Wikipedia:** [Chern–Simons theory](https://en.wikipedia.org/wiki/Chern%E2%80%93Simons_theory). It says: “The action is gauge dependent, however the partition function of the quantum theory is well-defined when the level is an integer”

**Sources:**

- [Edward Witten, Quantum field theory and the Jones polynomial (1989)](https://doi.org/10.1007/BF01217730)

### Surface integration gives Chern–Simons curvature

**Remember:** The Chern–Simons line is a line bundle with connection over connections on a closed surface, integrating the universal degree-four class.

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a compact simply connected simple gauge group, a nonzero integer level and the normalized invariant inner product. The Chern–Simons line is a line bundle with connection over the space of connections on a closed oriented surface. It is the integral over the surface of the universal degree-four class, whose curvature pairs two curvature forms by the inner product.

**Problem.** The normalized curvature of the Chern–Simons line is the symplectic form on the space of surface connections. On two variations it integrates their wedge product paired by the chosen inner product, with the level normalization.

**How the definition helps.** Integration over the surface takes the universal curvature to the curvature of the line, and the part with two surface directions pairs two variations of the connection. In our own derivation this gives the wedge pairing, which is closed and nondegenerate. Identifying the integrated class with the line defined by the action takes a separate comparison.

**Paper or page:** [Lie groups and Chern-Simons Theory](https://arxiv.org/abs/2207.11062v1). It says: “the Chern-Simons action defines a unitary connection B on the Hermitian line bundle ℒQ → 𝒜Q”

**Sources:**

- [Daniel S. Freed, Classical Chern–Simons theory, 1](https://doi.org/10.1006/aima.1995.1039)

### BV cohomology turns an expectation value into a cohomology class

**Remember:** The BV operator Δ on polyvector fields transports the de Rham differential across contraction with the weighted volume form μ<sub>S</sub> = e<sup>S/ħ</sup>μ.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 58A12. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let X be a closed connected oriented n-manifold with volume form μ<sub>S</sub> = e<sup>S/ħ</sup>μ. Contraction with μ<sub>S</sub> matches k-vector fields with (n − k)-forms. The BV operator Δ on polyvector fields is the de Rham differential moved across this matching.

**Problem.** For a function f, its class in the degree-0 BV cohomology is ⟨f⟩ times the class of 1. Here ⟨f⟩ = ∫ f μ<sub>S</sub> / ∫ μ<sub>S</sub> is the expectation value of f.

**How the definition helps.** Under the matching, functions are top forms, so degree-0 BV cohomology is the top de Rham cohomology Hⁿ(X) ≅ ℝ, detected by integration. So f − ⟨f⟩ is a divergence, because (f − ⟨f⟩)μ<sub>S</sub> has integral zero and is therefore exact (our own). The work moves into Δ being d by construction and into the fact that top cohomology of a closed connected oriented manifold is ℝ.

**nLab:** [BV-BRST formalism](https://ncatlab.org/nlab/show/BV-BRST+formalism). It says: “regard the cochain cohomology of the deformed complex as the definition of quantum expectation values of observables.”

**Sources:** none listed.

### Disjoint intervals make a locally constant prefactorization algebra on ℝ associative

**Remember:** A prefactorization algebra assigns spaces F(U) with composable maps ⊗F(Uᵢ) → F(V) for disjoint opens Uᵢ ⊂ V, locally constant if interval inclusions give isomorphisms.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 18M60. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A prefactorization algebra F on ℝ gives a vector space F(U) for each open set U. It also gives a map F(U₁) ⊗ … ⊗ F(Uₙ) → F(V) whenever the Uᵢ are pairwise disjoint opens inside V, and these maps compose. F is locally constant if F(I) → F(J) is an isomorphism for every inclusion of open intervals I ⊂ J.

**Problem.** For a locally constant prefactorization algebra F on ℝ, the space A = F((0,1)) is a unital associative algebra, with product given by a left and a right subinterval. Every associative algebra arises this way.

**How the definition helps.** Associativity is the composition axiom: the map for (0,⅓), (⅓,⅔), (⅔,1) inside (0,1) factors both through (0,⅔) and through (⅓,1) (our own). Local constancy identifies the values on all intervals, so the product does not depend on the chosen subintervals (our own). Conversely, an associative algebra A gives such an F: every interval gets A, and disjoint intervals multiply in their order on the line (our own). The deeper work is the homotopy version, where locally constant factorization algebras on ℝ correspond to A∞-algebras.

**Wikipedia:** [Factorization algebra](https://en.wikipedia.org/wiki/Factorization_algebra). It says: “Any associative algebra A can be realized as a prefactorization algebra Aᶠ on ℝ.”

**Sources:**

- [Kevin Costello, Owen Gwilliam, Factorization Algebras in Quantum Field Theory, Volume 1, Cambridge University Press (2016)](https://doi.org/10.1017/9781316678626)

### Unitary conjugation preserves spectral actions

**Remember:** The bosonic spectral action of a self-adjoint Dirac operator D at scale Λ &gt; 0 is Tr f(D/Λ) for a bounded Borel f making f(D/Λ) trace class.

*True by definition.* MSC 81T75 (Noncommutative geometry methods in quantum field theory), 58B34. arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The bosonic spectral action of a self-adjoint Dirac operator D at scale Λ &gt; 0 is the trace Tr f(D/Λ) of a function of D. Here f is a bounded Borel function for which f(D/Λ) is trace class, that is, its singular values have finite sum.

**Problem.** Unitary conjugacy of two Dirac operators implies equality of their bosonic spectral actions at each scale where the trace exists.

**How the definition helps.** Applying f commutes with unitary conjugation, so f(UDU\*/Λ) = U f(D/Λ) U\*, and the trace does not change under conjugation (our own argument). Comparing this action with local curvature formulas is the separate work of the asymptotic expansion of the trace.

**nLab:** [spectral action](https://ncatlab.org/nlab/show/spectral+action). It says: “It is essentially a regularized heat kernel expansion of the Dirac operator-like operator in the spectral triple.”

**Sources:**

- [Chamseddine and Connes, The Spectral Action Principle](https://doi.org/10.1007/s002200050126)

### Braids allow arbitrary exchange phases

**Remember:** A braid is a collision-free planar particle motion modulo endpoint-fixing deformation, mapped multiplicatively to unit complex numbers by a scalar exchange rule.

*Makes the theorem clean to state or prove.* MSC 81V27 (Anyons). arXiv quant-ph, hep-th. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A braid is a motion of indistinguishable particles in the plane, up to deformation without collisions and with fixed endpoints. A scalar exchange rule gives each braid a unit complex number and multiplies these numbers when motions follow one another. Unlike a permutation, a braid remembers the direction of each exchange, so an exchange done twice is not undone.

**Problem.** For two or more particles in the plane, every unit complex number gives a consistent scalar exchange phase. A phase descends to a permutation rule only if it is +1 or −1.

**How the definition helps.** A double exchange is not the trivial braid, so the phase z of one basic counterclockwise exchange is free (our own construction). Both sides of every braid relation get the same phase, and the configuration-space braid group theorem identifies these rules with planar exchange rules. A permutation exchange squares to the identity, so descent requires z² = 1.

**nLab:** [braid group statistics](https://ncatlab.org/nlab/show/braid+group+statistics). It says: “which allows one to regard any linear representation of the symmetric group also as a particular braid group representation.”

**Sources:**

- [Frank Wilczek, Quantum Mechanics of Fractional-Spin Particles (1982)](https://doi.org/10.1103/PhysRevLett.49.957)

### Statistics as a representation of the fundamental group of configuration space allows anyons only in the plane

**Remember:** Exchange statistics is a homomorphism from the fundamental group of N-element subsets of ℝ<sup>d</sup> to the unit circle, giving each configuration loop's phase.

*Makes the theorem clean to state or prove.* MSC 81V27 (Anyons), 20F36, 55R80. arXiv math-ph, cond-mat.mes-hall. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The configuration space of N identical particles in ℝ<sup>d</sup> is the set of subsets of ℝ<sup>d</sup> with N elements, so a swap of two particles gives the same point. Its fundamental group is the group of loops of configurations, up to continuous deformation. An exchange statistics is a homomorphism from this group to the unit circle: it gives the phase that the wave function gains along each loop of configurations. The older definition asks how the wave function changes under the permutations in the symmetric group S<sub>N</sub>.

**Problem.** Let N ≥ 2. For d ≥ 3 the fundamental group is S<sub>N</sub>, which has only two one-dimensional representations, so the particles are bosons or fermions. For d = 2 it is the braid group B<sub>N</sub>, and for each angle θ it has a representation that sends every elementary exchange to exp(iθ). Particles with such a phase are called anyons.

**How the definition helps.** With this definition the possible statistics are read from a group, and the dimension of space enters only through that group. For d ≥ 3 the loop of a double exchange can be shrunk to a point, so an exchange squares to the identity; in the plane one particle can wind around the other any number of times. The work moves into the computation of the fundamental groups and into the fact that quantum mechanics on a space that is not simply connected allows one theory for each such representation (our own).

**Wikipedia:** [Anyon](https://en.wikipedia.org/wiki/Anyon), [Indistinguishable particles](https://en.wikipedia.org/wiki/Indistinguishable_particles). It says: “in two dimensions the group of permutations of two particles is no longer the symmetric group S<sub>2</sub> (with two elements) but rather the braid group B<sub>2</sub> (with an infinite number of elements).”

**Sources:**

- [J. M. Leinaas, J. Myrheim, On the theory of identical particles, Il Nuovo Cimento B 37 (1977) 1–23](https://doi.org/10.1007/BF02727953)
- [Frank Wilczek, Quantum mechanics of fractional-spin particles, Physical Review Letters 49 (1982) 957–959](https://doi.org/10.1103/PhysRevLett.49.957)

### Boson Fock spaces factor

**Remember:** Bosonic Fock space is the Hilbert direct sum of symmetric tensor powers including degree zero, with an orthonormal basis of occupation vectors.

*True by definition. Confidence: medium.* MSC 81V73 (Bosonic systems in quantum theory). arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The bosonic Fock space of a one-particle Hilbert space is the Hilbert direct sum of its symmetric tensor powers, including degree zero. For an orthonormal basis of the one-particle space, it has an orthonormal basis of occupation vectors, which record how many particles occupy each basis state.

**Problem.** The bosonic Fock space of a direct sum of two one-particle spaces is naturally unitarily isomorphic to the tensor product of their Fock spaces.

**How the definition helps.** An occupation vector for the union of two orthonormal bases is a pair of occupation vectors, one per summand (our own proof). So matching basis vectors gives a unitary onto the tensor product. Its inverse takes the normalized symmetrized product of the factors, which does not depend on the bases, so the map is natural.

**nLab:** [Fock space](https://ncatlab.org/nlab/show/Fock+space). It says: “In physics the symmetric tensor algebra on a space of quantum states of some quantum mechanical system is called its bosonic Fock space.”

**Sources:** none listed.

### Inside the Bohr topos, Gleason's theorem says quantum states are classical states

**Remember:** The Bohr topos of a C\*-algebra A is the topos of covariant functors on unital commutative subalgebras, where states are restriction-compatible families.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81P10 (Logical foundations of quantum mechanics; quantum logic (quantum-theoretic aspects)), 18B25, 46L30. arXiv quant-ph, math.OA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Bohr topos of a C\*-algebra A is the topos of covariant functors on its contexts, the unital commutative C\*-subalgebras, ordered by inclusion. Its internal commutative algebra gives each context itself, so its states are externally families of states on all contexts that agree under restriction.

**Problem.** Let A = B(H) for a separable Hilbert space H of dimension greater than 2. By Gleason’s theorem, the quantum states on A are exactly the states of its internal commutative algebra in the Bohr topos.

**How the definition helps.** Compatible context states form one assignment that is linear on each commutative subalgebra, hence a finitely additive probability on projections. In our own explanation, the generalized Gleason theorem extends this uniquely to a state on B(H), and spectral approximation shows that the extension agrees on each context. Conversely, every state restricts compatibly.

**nLab:** [Bohr topos](https://ncatlab.org/nlab/show/Bohr+topos). It says: “Hence we have the following direct topos-theoretic equivalent reformulation of Gleason's theorem.”

**Sources:**

- [Chris Heunen, Nicolaas P. Landsman, Bas Spitters, Bohrification of operator algebras and quantum logic, Synthese 186 (2012) 719–752, arXiv:0905.2275](https://arxiv.org/abs/0905.2275)
- [Andrew M. Gleason, Measures on the closed subspaces of a Hilbert space, Journal of Mathematics and Mechanics (Indiana Univ. Math. J.) 6 (1957) 885–893](http://www.iumj.indiana.edu/IUMJ/FULLTEXT/1957/6/56050)

### Kochen–Specker says the spectral presheaf has no global elements

**Remember:** The spectral presheaf assigns each unital commutative von Neumann subalgebra its characters V → ℂ, and a global element picks restriction-compatible choices.

*Makes the theorem clean to state or prove.* MSC 81P10 (Logical foundations of quantum mechanics; quantum logic (quantum-theoretic aspects)), 18B25, 46L05. arXiv quant-ph, math.OA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The spectral presheaf of B(H) gives each unital commutative von Neumann subalgebra V its characters, the nonzero multiplicative linear maps V → ℂ. It restricts characters along inclusions, and a global element chooses one character on every V so that the choices agree under restriction.

**Problem.** For a Hilbert space H of dimension greater than 2, the spectral presheaf of B(H) has no global elements. This is the Kochen–Specker theorem: no assignment of values to all observables keeps the functional relations between commuting observables.

**How the definition helps.** A character assigns each observable in V a value and respects sums and products, so a global element is exactly a value assignment that respects commuting relations. This is a reformulation, and the combinatorial Kochen–Specker argument is still needed to prove that none exists.

**nLab:** [Kochen-Specker theorem](https://ncatlab.org/nlab/show/Kochen-Specker+theorem), [Bohr topos](https://ncatlab.org/nlab/show/Bohr+topos). It says: “it was observed that the Kochen-Specker theorem is equivalent to the statement that the spectral presheaf has no global elements”

**Sources:**

- [C. J. Isham, J. Butterfield, A topos perspective on the Kochen-Specker theorem: I. Quantum states as generalized valuations, International Journal of Theoretical Physics 37 (1998) 2669–2733; arXiv:quant-ph/9803055](https://arxiv.org/abs/quant-ph/9803055)
- [Simon Kochen, Ernst Specker, The problem of hidden variables in quantum mechanics, Journal of Mathematics and Mechanics 17 (1967) 59–87](https://doi.org/10.1512/iumj.1968.17.17004)

### Conditional min-entropy as guessing probability cannot drop when the evidence is processed

**Remember:** Conditional min-entropy Hₘᵢₙ(X\|B) is −log₂ of the best guessing chance max ∑ₓ pₓ tr(Mₓρₓ) over positive operators Mₓ summing to the identity.

*True by definition. Confidence: medium.* MSC 81P17 (Quantum entropies), 81P47. arXiv quant-ph, cs.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Take a finite ensemble in which label x has probability pₓ and system B is then in state ρₓ. The conditional min-entropy Hₘᵢₙ(X\|B) = −log₂ max ∑ₓ pₓ tr(Mₓρₓ) is minus log₂ of the best chance of guessing x by measuring B. The maximum ranges over all families of positive operators Mₓ on B summing to the identity.

**Problem.** A quantum channel applied to the guessing system cannot lower the label's conditional min-entropy.

**How the definition helps.** A measurement after the channel, pulled back through the channel, is a measurement before it, so the best guess cannot improve (our own argument). The source’s theorem of König, Renner and Schaffner shows that this guessing form agrees with the matrix definition.

**Wikipedia:** [Min-entropy](https://en.wikipedia.org/wiki/Min-entropy). It says: “when using an optimal measurement strategy”

**Sources:**

- [Robert König, Renato Renner and Christian Schaffner, The Operational Meaning of Min- and Max-Entropy (2009)](https://doi.org/10.1109/TIT.2009.2025545)

### A graph test for independence that works in cyclic quantum causal models

**Remember:** X and Y are p-separated given Z if replacing cycle-breaking edges u → v by a source s → v and postselection from u, s d-separates them given Z and all postselection nodes.

*Makes the theorem clean to state or prove.* MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 62H22. arXiv quant-ph, cs.AI. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Choose edges whose removal breaks all directed cycles. Replace each chosen edge u → v by a fresh source feeding v and a postselection node receiving inputs from u and that source. X and Y are p-separated given Z if some such expansion d-separates them given Z and all postselection nodes.

**Problem.** For the finite-dimensional causal models in the paper, p-separation characterizes the conditional independences forced by the graph.

**How the definition helps.** The expansion is acyclic, so ordinary d-separation, the standard path-blocking test for conditional independence, applies to it (our own). In our own explanation, including the success events in the conditioning set lets d-separation account for selection. The paper’s soundness and completeness theorem identifies this graph test with conditional independence in every compatible model.

**Paper or page:** [Cyclic quantum causal modelling with a graph separation theorem](https://arxiv.org/abs/2502.04168v2). It says: “We address these challenges by introducing a robust probability rule and a novel graph-separation property, p-separation, which we prove to be sound and complete for all such models.”

**Sources:**

- [Carla Ferradini, Victor Gitton, V. Vilasini, Cyclic quantum causal modelling with a graph separation theorem, arXiv:2502.04168v2 (2025)](https://arxiv.org/abs/2502.04168v2)

### Keeping the prior state makes the Petz recovery map compose correctly

**Remember:** A retrodiction functor maps each channel Φ(ρ) = σ between faithful prior states on finite-dimensional systems to one from σ to ρ, keeping identities and reversing composition.

*Makes the theorem clean to state or prove.* MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 18A22. arXiv quant-ph, math.CT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Objects are finite-dimensional systems with a faithful prior state, and arrows from ρ to σ are quantum channels Φ with Φ(ρ) = σ. A retrodiction functor gives each arrow a reverse arrow from σ to ρ, preserving identities and reversing composition.

**Problem.** The Petz recovery map of an arrow Φ from ρ to σ is X ↦ √ρ Φ\*(σ<sup>(−1/2)</sup>Xσ<sup>(−1/2)</sup>)√ρ, with Φ\* the adjoint of Φ. It defines a retrodiction functor, but averaged rotated Petz maps, including the universal recovery map, do not respect composition.

**How the definition helps.** Each arrow carries its states, so the middle state σ is both the first channel’s output and the second channel’s prior. In our own explanation, the Petz recovery maps then compose correctly, because the square roots of σ cancel. The paper’s functoriality result verifies this and shows that averaged rotated Petz maps can violate composition.

**Paper or page:** [Axioms for retrodiction: achieving time-reversal symmetry with a prior](https://arxiv.org/abs/2210.13531v2). It says: “such works defined time-reversal symmetry on the category of quantum channels alone, whereas we define it on the category of quantum channels and quantum states.”

**Sources:**

- [Arthur J. Parzygnat, Francesco Buscemi, Axioms for retrodiction: achieving time-reversal symmetry with a prior, arXiv:2210.13531v2 (2023), Quantum 7, 1013 (2023)](https://arxiv.org/abs/2210.13531v2)

### Metaplectic generators preserve oscillator levels

**Remember:** The quantum generator of a symplectic generator commuting with oscillator rotation is the self-adjoint generator of its flow lifted to the metaplectic double cover.

*True by definition.* MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81Q05. arXiv math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The metaplectic group is the double cover of the symplectic group, and it acts by unitary operators on wavefunctions. The unitary Lie algebra consists of the symplectic generators X that commute with the isotropic oscillator flow, a scalar rotation of phase space. The quantum generator of X is the self-adjoint generator of the lift of t ↦ exp(tX) to the metaplectic group, starting at the identity.

**Problem.** The quantum generator for an element of the unitary Lie algebra preserves every eigenspace of the isotropic harmonic oscillator.

**How the definition helps.** Lifts of commuting flows commute, because their commutator moves continuously in the discrete covering kernel and starts at the identity (our own proof). So the lifted group preserves each oscillator energy space. Each such space is finite-dimensional, and differentiating there gives the claim.

**Paper or page:** [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2). It says: “is essentially selfadjoint and it strongly commutes with H₀.”

**Sources:**

- [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2)

### Monomials give metaplectic eigenvalues

**Remember:** In the Bargmann Gaussian-norm space of orthogonal monomials, a unitary g has two metaplectic lifts multiplying f(g⁻¹z) by an inverse square root of det g.

*True by definition.* MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81Q10. arXiv math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Bargmann transform turns oscillator wavefunctions into holomorphic functions of z with a Gaussian norm, where the monomials form an orthogonal basis. A unitary matrix g acts by substituting g⁻¹z for z and multiplying by an inverse square root of det g. The two square roots give the two metaplectic lifts of g.

**Problem.** The eigenvalues of the lifted action of g are the chosen determinant factor times products of nonnegative powers of the complex conjugates of the eigenvalues of g.

**How the definition helps.** After a unitary diagonalization of g, inverse substitution multiplies each monomial by one conjugate eigenvalue per variable factor (our own proof). The determinant gives a common scalar, and the monomials form an orthogonal basis, so these are all the eigenvalues. The Bargmann transform carries this back to the operator on wavefunctions.

**Paper or page:** [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2). It says: “Then, the point spectrum of μ(g) is given by”

**Sources:**

- [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2)

### Biunitary averaging preserves trace

**Remember:** A unitary operator matrix U = (Uᵢⱼ) on finite-dimensional K is biunitary when (Uᵢⱼ\*) is unitary, and a state φ averages x to (φ ⊗ id)(U(I ⊗ x)U\*).

*Rules out counterexamples.* MSC 81R50 (Quantum groups and related algebraic methods applied to problems in quantum theory), 81R15. arXiv math-ph, quant-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A unitary matrix U = (Uᵢⱼ) with operator entries on a finite-dimensional space K is biunitary if the matrix of entrywise adjoints (Uᵢⱼ\*) is also unitary. For a state φ on the matrix index, the averaged map sends each x on K to (φ ⊗ id)(U(I ⊗ x)U\*).

**Problem.** If U is biunitary, the averaged map preserves the ordinary trace on K. If U is only unitary, this can fail: the swap of two equal-dimensional factors gives x ↦ φ(x)I.

**How the definition helps.** Taking the trace on K moves factors cyclically and produces sums of entry products in reversed order, which only the second unitarity condition controls (our own proof). That condition reduces the partial trace to the identity matrix times the trace of x. In our own swap example, a state concentrated on one basis vector fails to preserve the trace in dimension two.

**Paper or page:** [Quantum expanders and property (T) discrete quantum groups](https://arxiv.org/abs/2502.01974v1). It says: “If u is a bi-unitary (e.g. if 𝐆 is of Kac type ⇔ Ĝ is unimodular), then Φ is trace-preserving.”

**Sources:**

- [Quantum expanders and property (T) discrete quantum groups](https://arxiv.org/abs/2502.01974v1)

### Canonical split entropy respects symmetry

**Remember:** In a split inclusion N ⊂ M with Ω cyclic and separating for N, M, and A = N ∨ M′, the canonical intermediate type I factor is N ∨ JNJ via the modular conjugation J of A.

*True by definition. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a split inclusion N ⊂ M of factors, a type I factor, a copy of some B(H), lies between N and M. Let a vector Ω be cyclic and separating for N, M and A = N ∨ M′, generated by N and the commutant of M. The canonical intermediate type I factor is F = N ∨ JNJ, where J is the modular conjugation of A for Ω.

**Problem.** Let D be the density matrix of the state of Ω restricted to F. A unitary carrying Ω, N and M to another such triple preserves the entropy −Tr(D log D), including infinite values.

**How the definition helps.** Since F is built from N, M and Ω alone, a unitary carrying this triple to another carries F to its counterpart (our own proof). The restricted density matrices then have identical eigenvalues and multiplicities. To see that J moves along, conjugate the closed map xΩ ↦ x\*Ω and use uniqueness of polar decomposition.

**Paper or page:** [Modular Nuclearity and Entanglement measures](https://arxiv.org/abs/2110.05823v3). It says: “the canonical intermediate type I factors corresponding to the inclusions”

**Sources:**

- [Sergio Doplicher and Roberto Longo, Standard and split inclusions of von Neumann algebras](https://doi.org/10.1007/BF01388641)

### Composition makes sector fusion associative

**Remember:** A localized charge is a unital \*-endomorphism fixing observables spacelike to one double cone, transportable by equivalence to any cone, and fused by composition.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A localized charge is a unital \*-endomorphism of the observable algebra that fixes every observable spacelike separated from some double cone. It is transportable if every double cone has an equivalent charge localized there. Fusion of charges is composition of these maps of one algebra to itself.

**Problem.** On a Haag-dual Minkowski net, fusion of localized, transportable charge endomorphisms is strictly associative. Haag duality means each double-cone algebra contains every bounded operator commuting with its spacelike exterior.

**How the definition helps.** Composition of maps is strictly associative, so both groupings of three charges give the same endomorphism. Representations on separate Hilbert spaces cannot in general be composed (our own comparison). The Doplicher–Haag–Roberts theorem realizes admissible representations as these endomorphisms under Haag duality.

**nLab:** [DHR category](https://ncatlab.org/nlab/show/DHR+category). It says: “left and right unitor and the associator are the identities”

**Sources:**

- [Sergio Doplicher, Rudolf Haag and John E. Roberts, Local observables and particle statistics I](https://doi.org/10.1007/BF01877742)

### Cyclic vacua remove invisible states

**Remember:** A vacuum is cyclic when products of test-function-smeared fields applied to it span a dense subspace, with vacuum expectations giving the correlation functions.

*Rules out counterexamples.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, hep-th. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A smeared field is a field averaged against a smooth test function. The vacuum is cyclic if the vectors obtained by applying products of smeared fields to it span a dense subspace. The vacuum correlation functions are the vacuum expectations of such products.

**Problem.** Within the Wightman axioms, all vacuum correlation functions together determine the theory up to a unitary change of Hilbert space.

**How the definition helps.** The vacuum correlation functions give the inner products of the vectors built from field products, and these vectors span a dense subspace. So matching vectors built from identical field products gives a unitary that respects the fields (our own proof). Our own counterexample adds an orthogonal positive-energy particle space with no invariant vector, on which every field vanishes. The vacuum correlation functions cannot detect this space.

**nLab:** [Wightman axioms](https://ncatlab.org/nlab/show/Wightman+axioms). It says: “and all such Wightman theories are then unitarily equivalent.”

**Sources:**

- [Arthur S. Wightman, Quantum Field Theory in Terms of Vacuum Expectation Values (1956)](https://doi.org/10.1103/PhysRev.101.860)

### Defining temperature by the KMS condition makes the vacuum thermal for an accelerated observer

**Remember:** A state φ is β-KMS for automorphisms α<sub>t</sub> when φ(a α<sub>t</sub>(b)) and φ(α<sub>t</sub>(b) a) are the two boundary values of one analytic function on a width-β strip.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T20, 46L60. arXiv math-ph, gr-qc. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A state φ is a KMS state at inverse temperature β for a one-parameter group of automorphisms α<sub>t</sub> if, for all a and b, the functions t ↦ φ(a α<sub>t</sub>(b)) and t ↦ φ(α<sub>t</sub>(b) a) are the two boundary values of one analytic function on a strip of width β. For a finite quantum system with energy operator H, this holds exactly for the Gibbs state, whose density operator is proportional to exp(−βH). Tomita–Takesaki theory gives each faithful normal state on a von Neumann algebra a one-parameter group, its modular flow.

**Problem.** Let 𝔄(W) be the algebra of observables of a Wightman quantum field in the wedge W of Minkowski space where x<sub>1</sub> &gt; \|x<sub>0</sub>\|. The vacuum state on 𝔄(W) is a KMS state at inverse temperature 2π for the Lorentz boosts that keep W, with the boost parameter as time. So an observer with constant acceleration a, who moves along an orbit of these boosts, finds the temperature a/2π in units with ħ = c = k = 1 (the Unruh effect).

**How the definition helps.** The Gibbs formula needs exp(−βH) to have a finite trace. The generator of the boosts has continuous spectrum, so this fails and the formula gives no state (our own). The KMS condition needs no trace, so the statement makes sense. By the Reeh–Schlieder theorem the vacuum is faithful on 𝔄(W), and by Takesaki and Winnink, as quoted, it is a KMS state for its own modular flow run backwards, at inverse temperature 1. The work moves into the theorem of Bisognano and Wichmann that the modular flow at time t is the boost with parameter −2πt, in the usual sign convention, so the inverse temperature for the boosts is 2π (our own). The proper time of the observer is the boost parameter divided by a, which turns 2π into 2π/a, so the temperature is a/2π (our own).

**Wikipedia:** [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory), [Unruh effect](https://en.wikipedia.org/wiki/Unruh_effect), [KMS state](https://en.wikipedia.org/wiki/KMS_state). It says: “Takesaki and Winnink showed that any (faithful semi finite normal) state φ is a KMS state for the 1-parameter group of modular automorphisms”

**Sources:**

- [Joseph J. Bisognano, Eyvind H. Wichmann, On the duality condition for a Hermitian scalar field, Journal of Mathematical Physics 16 (1975) 985–1007](https://doi.org/10.1063/1.522605)
- [W. G. Unruh, Notes on black-hole evaporation, Physical Review D 14 (1976) 870–892](https://doi.org/10.1103/PhysRevD.14.870)
- [Geoffrey L. Sewell, Quantum fields on manifolds: PCT and gravitationally induced thermal states, Annals of Physics 141 (1982) 201–224](https://doi.org/10.1016/0003-4916(82)90285-8)

### Disjoint unions make observables commute

**Remember:** A symmetric monoidal theory maps spacetimes to unital algebras and embeddings to unital algebra maps functorially, identifying A(M ⊔ N) with A(M) ⊗ A(N) compatibly.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A symmetric monoidal theory assigns unital algebras to spacetimes and unital algebra maps to allowed embeddings, preserving identities and composition. It identifies A(M ⊔ N) with A(M) ⊗ A(N), compatibly with the embeddings of M and N into M ⊔ N.

**Problem.** If two spacetime embeddings combine to an allowed embedding of their disjoint union, their observable images commute in the target algebra.

**How the definition helps.** Under the identification, the two components enter A(M ⊔ N) as a ⊗ 1 and 1 ⊗ b, which commute. Both embeddings factor through the embedding of the disjoint union (our own proof). The algebra map to the target preserves products, so the images still commute.

**nLab:** [causally local net of observables](https://ncatlab.org/nlab/show/causally+local+net+of+observables). It says: “A local net is Einstein local precisely if it is a monoidal functor”

**Sources:** none listed.

### Fixed vectors describe standard real subspaces

**Remember:** Closed real K is standard if K ∩ iK = {0} and K + iK is dense; a closed conjugate-linear involution S is closed, densely defined, maps its domain to itself, and has S² = id.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81R15. arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A closed real subspace K of a complex Hilbert space is standard if K ∩ iK = {0} and K + iK is dense. A closed conjugate-linear involution is a closed, densely defined conjugate-linear map S that preserves its domain and satisfies S²x = x there.

**Problem.** Taking fixed vectors gives a bijection from closed conjugate-linear involutions to standard real subspaces.

**How the definition helps.** Each domain vector splits uniquely as x = u + iv, with fixed vectors u = (x+Sx)/2 and v = (x−Sx)/(2i) (our own proof). So the fixed space K satisfies K + iK = domain and K ∩ iK = {0}, and closedness of S makes K closed. Conversely S(u+iv) = u−iv defines the inverse, and closedness of K makes its graph closed.

**Paper or page:** [The Bisognano-Wichmann property for non-unitary Wightman conformal field theories](https://arxiv.org/abs/2506.10625v1). It says: “induces a bijection between i) standard subspaces K of 𝒟, and 2) closed conjugate-linear involutions S”

**Sources:**

- [The Bisognano-Wichmann property for non-unitary Wightman conformal field theories](https://arxiv.org/abs/2506.10625v1)

### Gaussian states factor across symplectic sums

**Remember:** On the Weyl algebra W(h)W(k) = exp(−iβ(h,k))W(h+k), the centered Gaussian state of positive symmetric α with \|β(h,k)\|² ≤ α(h,h)α(k,k) gives W(h) expectation exp(−α(h,h)/2).

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a real symplectic space with form β, the Weyl algebra is generated by unitaries with W(h)W(k) = exp(−iβ(h,k))W(h+k). The centered Gaussian state with covariance α, a positive symmetric form with \|β(h,k)\|² ≤ α(h,h)α(k,k), is the unique state with expectation exp(−α(h,h)/2) on each W(h).

**Problem.** On a symplectic direct sum with block diagonal covariance, the Gaussian state is the product of the two component Gaussian states.

**How the definition helps.** For h and k in different summands, β(h,k) = 0 gives W(h+k) = W(h)W(k), and block diagonal α splits exp(−α(h+k,h+k)/2) into a product (our own proof). Linear extension and continuity give the product rule on the two algebras. The quoted existence theorem ensures that the formula defines a state.

**Paper or page:** [Modular structure of the Weyl algebra](https://arxiv.org/abs/2111.11266v5). It says: “There exists a unique state $\\varphi \_\\alpha $ on $C<sup>\*</sup>(H)$”

**Sources:**

- [Roberto Longo, Modular Structure of the Weyl Algebra](https://doi.org/10.1007/s00220-022-04344-7)

### Haag duality localizes charge intertwiners

**Remember:** In a local net of spacelike-commuting operator algebras, Haag duality makes each double cone's algebra equal to all bounded operators commuting with its spacelike exterior.

*Rules out counterexamples. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A local net assigns algebras of bounded operators to spacetime regions, with commuting algebras for spacelike separated regions. Haag duality requires each double cone, the region between two timelike separated events, to have as algebra every bounded operator commuting with its spacelike exterior.

**Problem.** Suppose two observable algebra endomorphisms ρ and σ fix the spacelike exterior of the same double cone. Under Haag duality, every bounded T satisfying Tρ(a) = σ(a)T for all observables a belongs to the cone algebra.

**How the definition helps.** If ρ and σ fix every exterior observable a, then Tρ(a) = σ(a)T reads Ta = aT (our own proof). So T commutes with the exterior, and Haag duality puts T in the cone algebra. Our own counterexample assigns only scalars to every region on ℂ², where every matrix intertwines the identity with itself.

**nLab:** [DHR superselection theory](https://ncatlab.org/nlab/show/DHR+superselection+theory). It says: “Conversely, under the assumption of Haag duality every DHR admissible representation ρ comes from an endomorphism this way.”

**Sources:**

- [Sergio Doplicher, Rudolf Haag and John E. Roberts, Local observables and particle statistics I](https://doi.org/10.1007/BF01877742)

### Haag duality localizes purification changes

**Remember:** Two von Neumann algebras, weakly closed unital \*-algebras on one Hilbert space, satisfy Haag duality when each is all bounded operators commuting with the other.

*Rules out counterexamples.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, quant-ph. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Two von Neumann algebras on one Hilbert space satisfy Haag duality when each is exactly the set of bounded operators commuting with the other. Here a von Neumann algebra is a weakly closed unital \*-algebra of bounded operators.

**Problem.** Suppose two unit vectors give the same expectations on the first algebra. Then a partial isometry in the second algebra, an operator that preserves lengths off its kernel, carries one vector to the other.

**How the definition helps.** Equal expectations make Aψ ↦ Aφ, for A in the first algebra, an isometry between the closed spans (our own proof). Extended by zero, it commutes with the first algebra, so Haag duality places it in the second. In our own counterexample, the second algebra is only scalars, which cannot carry a⊗b to a⊗b′.

**Paper or page:** [Uniqueness of purifications is equivalent to Haag duality](https://arxiv.org/abs/2509.12911v1). It says: “has the Uhlmann property if and only if Haag duality holds.”

**Sources:**

- [Uniqueness of purifications is equivalent to Haag duality](https://arxiv.org/abs/2509.12911v1)

### Microcausal observables make the Wick algebra well defined

**Remember:** A microcausal polynomial observable has compactly supported distributional coefficients on Xⁿ whose wave front sets contain no tuple wholly in the closed future or closed past cone.

*Makes the theorem clean to state or prove.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T20, 46F10. arXiv math-ph, math.AP. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A microcausal polynomial field observable has compactly supported distributional coefficients on each spacetime power Xⁿ. The wave front set of each coefficient, its singular directions, contains no tuple whose components all lie in the closed future cone. It also contains none with all components in the closed past cone, zero included.

**Problem.** On microcausal polynomial observables, the star product built from a Hadamard two-point function is well defined and associative. This gives the Wick algebra of a free quantum field.

**How the definition helps.** The exclusions ensure that Hadamard contractions satisfy Hörmander’s criterion for multiplying distributions. In our own explanation, associativity follows by expanding either bracketing into the same contractions among three polynomials. Polynomial degree makes each expansion finite.

**nLab:** [microcausal polynomial observable](https://ncatlab.org/nlab/show/microcausal+polynomial+observable), [Weyl relation](https://ncatlab.org/nlab/show/Weyl+relation). It says: “The condition on the wave front is such that the product of distributions with a Hadamard distribution is well defined, so that the coresponding Moyal star product is well defined, which gives the Wick algebra.”

**Sources:**

- [Romeo Brunetti, Klaus Fredenhagen, Microlocal Analysis and Interacting Quantum Field Theories: Renormalization on Physical Backgrounds, Commun. Math. Phys. 208 (2000) 623–661, arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)
- [Michael Dütsch, Klaus Fredenhagen, Algebraic Quantum Field Theory, Perturbation Theory, and the Loop Expansion, Commun. Math. Phys. 219 (2001) 5–30, arXiv:hep-th/0001129](https://arxiv.org/abs/hep-th/0001129)

### One algebra collects net representations

**Remember:** The universal C\*-algebra of a circle net completes the interval algebras, with their relations and inclusions, under the supremum seminorm over compatible representations.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The universal C\*-algebra of a circle net is generated by its interval algebras, subject only to their own relations and the inclusion relations. Concretely, give each polynomial in the generators the supremum of its norms in all compatible Hilbert space representations, quotient by seminorm zero and complete.

**Problem.** Every compatible family of interval representations on one Hilbert space extends uniquely to a representation of the universal algebra.

**How the definition helps.** Each compatible family represents the generators and is contractive for the supremum seminorm, so it factors through the quotient and extends continuously (our own proof). The triangle inequality bounds each polynomial by a sum of products of generator norms, so the supremum is finite. Generator polynomials are dense, so the extension is unique.

**Paper or page:** [Rotational KMS states and type I conformal nets](https://arxiv.org/abs/1608.08903v2). It says: “of the net 𝒜, there is a representation ρ of the algebra C\*(𝒜) constructed above”

**Sources:**

- [Roberto Longo and Yoh Tanimoto, Rotational KMS States and Type I Conformal Nets](https://doi.org/10.1007/s00220-017-2969-8)

### Perturbative AQFT uses power series and local nets, not a global C\*-algebra

**Remember:** A perturbative local net assigns causal regions unital \*-algebras of formal power series in ℏ and the coupling, with compatible embeddings and spacelike commutation.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T15, 81T20. arXiv math-ph, hep-th. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A perturbative local net assigns each causal region a unital \*-algebra over formal power series in ℏ and the coupling. Inclusions induce compatible unital embeddings, and observables from spacelike separated subregions commute in any common region.

**Problem.** On globally hyperbolic curved spacetimes, including in four dimensions, Epstein–Glaser perturbation theory constructs perturbative local nets for interacting fields. The local construction applies even in the presence of infrared divergences.

**How the definition helps.** Each bounded region needs only an interaction with a compactly supported cutoff, so no global infrared limit is taken. Epstein–Glaser causal factorization and the algebraic adiabatic limit identify the local constructions for different suitable cutoffs.

**nLab:** [perturbative algebraic quantum field theory](https://ncatlab.org/nlab/show/perturbative+algebraic+quantum+field+theory). It says: “considering these local nets instead of their would-be colimiting global algebra serves to define the perturbation theory even in the presence of infrared divergences”

**Sources:**

- [Romeo Brunetti, Klaus Fredenhagen, Microlocal Analysis and Interacting Quantum Field Theories: Renormalization on Physical Backgrounds, Commun. Math. Phys. 208 (2000) 623–661, arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)

### Strong additivity repairs punctured intervals

**Remember:** An inclusion-respecting circle net of interval von Neumann algebras is strongly additive when any interior cut yields two intervals whose algebras generate the whole with weak limits.

*True by definition. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A circle net assigns a von Neumann algebra of bounded operators to each proper open interval, respecting inclusions. It is strongly additive if removing any interior point from an interval leaves two intervals whose algebras generate the original algebra, with weak limits.

**Problem.** Fix a point p on the circle. For a strongly additive net, the interval algebras avoiding p determine every interval algebra on the same Hilbert space.

**How the definition helps.** An interval containing p splits at p into two intervals avoiding p, so strong additivity generates its algebra from two known algebras (our own deduction). Ordinary additivity would not suffice, since the two pieces do not cover p.

**Paper or page:** [Ground state representations of some non-rational conformal nets](https://arxiv.org/abs/1807.11723v2). It says: “Isomorphism classes of strongly additive Möbius covariant nets”

**Sources:** none listed.

### Symplectic complements preserve standardness

**Remember:** A closed real subspace K is standard if K + iK is dense and K ∩ iK = {0}, and its symplectic complement K′ is all vectors whose inner products with K have zero imaginary part.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed real subspace K of a complex Hilbert space is standard if K + iK is dense and K ∩ iK = {0}. Its symplectic complement K′ is the set of vectors whose inner products with K have zero imaginary part. So K′ is the real orthogonal complement of iK.

**Problem.** In a complex Hilbert space, the symplectic complement of every standard closed real subspace is standard.

**How the definition helps.** In our own calculation, K′ ∩ iK′ is the real orthogonal complement of K + iK, so density of K + iK makes the intersection zero. The same identity for K′, with K′′ = K, shows that K′ + iK′ has zero real orthogonal complement, so it is dense.

**Paper or page:** [The Bisognano-Wichmann property for non-unitary Wightman conformal field theories](https://arxiv.org/abs/2506.10625v1). It says: “If K is cyclic then K′ is separating, and if K′ is cyclic then K is separating.”

**Sources:** none listed.

### Symplectic kernels detect central observables

**Remember:** For closed real H, R(H) is the symmetric-Fock von Neumann algebra of Weyl unitaries W(h)W(k) = exp(−i Im ⟨h,k⟩)W(h+k), and H′ is all k with Im ⟨k,h⟩ = 0 for h ∈ H.

*Makes the theorem clean to state or prove.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a closed real subspace H, R(H) is the von Neumann algebra on symmetric Fock space generated by the Weyl unitaries W(h), h ∈ H. These satisfy W(h)W(k) = exp(−i Im ⟨h,k⟩)W(h+k). The symplectic complement H′ is the set of vectors k with Im ⟨k,h⟩ = 0 for all h ∈ H.

**Problem.** The center of R(H) consists only of scalars exactly when H ∩ H′ = {0}.

**How the definition helps.** By the Weyl relation, W(k) commutes with every W(h), h ∈ H, exactly when k lies in H′. Araki’s theorems turn commutants into symplectic complements and intersections of algebras into intersections of subspaces, so the center is R(H ∩ H′) (our own deduction). A nonzero vector there gives a nonscalar Weyl unitary, while the zero subspace generates only scalars.

**Paper or page:** [Modular structure of the Weyl algebra](https://arxiv.org/abs/2111.11266v5). It says: “ker β = H ∩ H′”

**Sources:**

- [Huzihiro Araki, Von Neumann Algebras of Local Observables for Free Scalar Field](https://doi.org/10.1063/1.1704063)

### Taking the algebra of observables as the system keeps inequivalent representations in one theory

**Remember:** An algebraic quantum system is a C\*-algebra 𝔄 of observables, where each state, a norm-1 positive linear functional, induces a Hilbert space representation via GNS.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T05 (Axiomatic quantum field theory; operator algebras), 46L60, 81R15. arXiv math-ph, math.OA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In the algebraic approach, a quantum system is a C\*-algebra 𝔄 of observables, and a state is a positive linear functional of norm 1 on 𝔄. Each state gives a representation of 𝔄 on a Hilbert space by the Gelfand–Naimark–Segal construction, so the Hilbert space is derived and not chosen first. The older definition fixes one Hilbert space and the operators on it.

**Problem.** For a system with infinitely many degrees of freedom, the canonical commutation relations have many irreducible representations that are not unitarily equivalent, so the Stone–von Neumann theorem fails. But any two faithful (that is, injective) representations of 𝔄 are weakly equivalent (Fell): for finitely many observables and any ε &gt; 0, each state given by a density operator in one representation has the same expectation values, up to ε, as some state given by a density operator in the other.

**How the definition helps.** With the algebra as the system, different representations are different families of states of one theory, and the theory does not have to choose one of them. The algebra of the canonical commutation relations in Weyl form is simple, so every nonzero representation of it is faithful (our own). Fell's theorem then says that finitely many measurements of finite accuracy cannot detect the choice (our own). The work moves into the choice of the states of physical interest, such as a vacuum or a thermal state; Fell's theorem itself follows from the Hahn–Banach theorem (our own).

**Wikipedia:** [Haag's theorem](https://en.wikipedia.org/wiki/Haag%27s_theorem), [Algebraic quantum field theory](https://en.wikipedia.org/wiki/Algebraic_quantum_field_theory). It says: “in the latter perspective, the underlying algebra of operators is the same, but different field theories correspond to different (i.e., unitarily inequivalent) representations.”

**Sources:**

- [Rudolf Haag, Daniel Kastler, An algebraic approach to quantum field theory, Journal of Mathematical Physics 5 (1964) 848–861](https://doi.org/10.1063/1.1704187)
- [J. M. G. Fell, The dual spaces of C\*-algebras, Transactions of the American Mathematical Society 94 (1960) 365–403](https://doi.org/10.1090/S0002-9947-1960-0146681-0)

### Wedge intersections preserve local commutation

**Remember:** A Minkowski wedge is a Poincaré image of x₁ &gt; \|t\|, opposite wedges get commutant von Neumann algebras, and a bounded region takes the intersection of containing wedge algebras.

*True by definition.* MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Minkowski wedge is a Poincaré image of the region x₁ &gt; \|t\|, and its opposite wedge is its spacelike complement. Opposite wedges get von Neumann algebras that are each other’s commutants. A bounded region gets the intersection of the algebras of all wedges containing it.

**Problem.** If two bounded regions lie in opposite wedges, their intersection-defined algebras commute.

**How the definition helps.** Each bounded-region algebra lies in the algebra of the wedge that contains the region, and opposite wedge algebras commute (our own deduction). The real work is wedge duality itself, obtained for example from the Bisognano–Wichmann theorem for suitable vacuum fields. Showing that the intersections contain more than scalars is a separate problem (our own point).

**nLab:** [Bisognano-Wichmann theorem](https://ncatlab.org/nlab/show/Bisognano-Wichmann+theorem). It says: “the commutant of the algebra associated to a wedge is the algebra associated to the causal complement of the wedge.”

**Sources:**

- [Joseph J. Bisognano and Eyvind H. Wichmann, On the duality condition for quantum fields](https://doi.org/10.1063/1.522898)

### Double poles fail reflection positivity

**Remember:** A centered stationary real Gaussian field with covariance K is reflection positive if K(s + t) for s, t &gt; 0 forms a nonnegative quadratic form on smooth real tests supported at t &gt; 0.

*Rules out counterexamples.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A centered stationary real Gaussian field on the time line, with covariance kernel K, is reflection positive if the reflected kernel is also positive. Precisely, K(s + t) for s, t &gt; 0 must give a nonnegative quadratic form on real smooth tests supported at positive times.

**Problem.** For m &gt; 0, the covariance with Fourier multiplier 1/(p² + m²)² is positive as an ordinary covariance but fails reflection positivity.

**How the definition helps.** Fourier inversion gives K(t) as a positive multiple of (1+mt)exp(−mt) for t &gt; 0 (our own calculation). For distinct positive s, t, the reflected two-point determinant has the sign of (1+2ms)(1+2mt)−(1+ms+mt)² = −m²(s−t)², so tests concentrated near s and t give a negative form. The multiplier itself is nonnegative, so ordinary covariance positivity holds.

**nLab:** [Osterwalder-Schrader theorem](https://ncatlab.org/nlab/show/Osterwalder-Schrader+theorem). It says: “Let θ : (x, t) ↦ (x, −t) be the time reflection. Then the content of the axiom is: 0 ≤ ⟨θA, A⟩\[L₂\].”

**Sources:**

- [Arici, Becker, Ripken, Saueressig and van Suijlekom, Reflection positivity in higher derivative scalar theories (2018)](https://doi.org/10.1063/1.5027231)

### Mirror parity identifies reflected covariance

**Remember:** For an isometric reflection θ across a fixed boundary and C(x,y) the kernel of (−Δ + m²)⁻¹ with m &gt; 0, the even mirror sum and odd mirror difference are C(x,y) ± C(θx,y).

*Makes the theorem clean to state or prove.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let θ be a distance-preserving reflection of a complete connected Riemannian manifold that swaps two halves and fixes their smooth common boundary pointwise. Let C(x,y) be the kernel of (−Δ + m²)⁻¹ with m &gt; 0. The even mirror sum is C(x,y) + C(θx,y), and the odd mirror difference is C(x,y) − C(θx,y).

**Problem.** For interior points x ≠ y in one half, the Neumann inverse kernel minus the Dirichlet inverse kernel equals 2C(θx,y). The Neumann kernel has zero normal derivative at the boundary, and the Dirichlet kernel has zero boundary value.

**How the definition helps.** Since θ commutes with Δ, the even mirror sum and the odd mirror difference have the same source in the half as C. The even mirror sum has zero normal derivative at the boundary, and the odd mirror difference vanishes there (our own derivation). By uniqueness they are the Neumann and Dirichlet kernels. Subtracting leaves 2C(θx,y).

**nLab:** [Osterwalder-Schrader theorem](https://ncatlab.org/nlab/show/Osterwalder-Schrader+theorem). It says: “Let θ : (x, t) ↦ (x, −t) be the time reflection.”

**Sources:**

- [Jaffe and Ritter, Reflection Positivity and Monotonicity (2008), Lemma 3](https://www.arthurjaffe.com/Assets/pdf/Reflection_Positivity.pdf)

### Reflection positivity gives nonnegative norms

**Remember:** For positive-time observables F, G under time reversal θ, reflection positivity requires the reflected pairing B(F,G) = 𝔼\[conj(F ∘ θ)G\] to satisfy B(F,F) ≥ 0 for all F.

*Rules out counterexamples.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For positive-time observables F, G, the reflected pairing is B(F,G) = 𝔼\[conj(F ∘ θ)G\], where θ reverses time. Reflection positivity requires B(F,F) ≥ 0 for every F in the complex vector space of positive-time observables.

**Problem.** With reflection positivity, the reflected pairing defines a Hilbert space after quotienting its zero-norm vectors and completing.

**How the definition helps.** By Cauchy–Schwarz, zero-norm observables are orthogonal to all observables, so they form a subspace (our own proof). The quotient by this subspace has an inner product, and its completion is a Hilbert space. Our own counterexample uses covariance cos(t−s), whose reflected diagonal cos(2t) equals −1 at t = π/2. Observables that average the field near t = π/2 keep the negative sign.

**nLab:** [reflection positivity](https://ncatlab.org/nlab/show/reflection+positivity). It says: “In quantum field theory reflection positivity is the incarnation of unitarity under Wick rotation via a form of the Osterwalder-Schrader theorem.”

**Sources:**

- [Konrad Osterwalder and Robert Schrader, Axioms for Euclidean Green's functions (1973)](https://doi.org/10.1007/BF01645738)

### Wick squares change field masses

**Remember:** On the flat 2-torus under Gaussian μ(b) of covariance (−Δ+b)⁻¹ for b &gt; 0, the integrated Wick square Q is the mean-square limit of μ(b)-centered truncated square integrals.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** On the flat two-dimensional torus, μ(b) is the centered Gaussian law with covariance (−Δ+b)⁻¹, b &gt; 0. Truncate the field at frequency n, integrate its square over the torus, and subtract the mean under μ(b). The integrated Wick square Q is the mean-square limit of these centered integrals as n grows.

**Problem.** For a,b &gt; 0, the density of μ(a) relative to μ(b) is exp(−(a − b)Q/2) divided by its μ(b) mean.

**How the definition helps.** On finitely many modes, the density of μ(a) relative to μ(b) is the normalized exponential of −(a−b)/2 times the integrated square. In our own extension, take p &gt; 1 with b+p(a−b) &gt; 0. Gaussian integration bounds the log p-th moments of the centered weights by C∑(λ+b)⁻², summed over eigenvalues λ of −Δ. That sum is finite in two dimensions, so uniform integrability gives convergence in mean to the density.

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420). It says: “For $a&gt;0$, let $\\mu(a)$ be the Gaussian measure with covariance
$(-\\Delta<sub>N</sub>+a)<sup>-1</sup>$. Then for any $\\mu(a)$-integrable random variable
$F(\\phi<sub>N</sub>)$ and any $b&gt;0$, one has
\\begin{equation}
{\\mathbb{E} \\rule{0pt}{9pt}}<sup>\\mskip1.5mu \\mu(a)</sup>\\bigl\[F(\\phi<sub>N</sub>) \\bigr\]
= \\sqrt{\\mathfrak{D}N(a-b;b)} \\, \\biggexpecin{\\mu(b)}{\\exp\\biggl \\{-\\frac{a-b}2
\\int{\\Lambda}\\Wick{\\phi<sub>N</sub>(x)<sup>2}\\6x</sup>  \\biggr \\}F(\\phi<sub>N</sub>)}\\;,
\\end{equation}”

**Sources:**

- [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420)

### Chern–Simons theory with ghosts and antifields is the AKSZ model on 𝔤\[1\]

**Remember:** On target 𝔤\[1\] with Chevalley–Eilenberg Q and degree-2 invariant inner product, an AKSZ field on closed oriented 3-manifold M is a total-degree-1 superfield 𝒜 in Ω•(M) ⊗ 𝔤.

*True by definition.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 81T70, 57R56. arXiv math-ph, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a Lie algebra 𝔤 with an invariant inner product, take the graded target 𝔤\[1\], with the Chevalley–Eilenberg differential as Q and the inner product as a symplectic form of degree 2. An AKSZ field on a closed oriented 3-manifold M is a superfield 𝒜 in Ω•(M) ⊗ 𝔤 of total degree 1. It packs the ghost, the connection and their two antifields into one form.

**Problem.** The full BV action of Chern–Simons theory is S(𝒜) = ∫<sub>M</sub> (½⟨𝒜, d𝒜⟩ + ⅙⟨𝒜, \[𝒜, 𝒜\]⟩), the Chern–Simons functional of the superfield, and it satisfies the classical master equation.

**How the definition helps.** The AKSZ recipe gives this formula directly: the kinetic term comes from the symplectic form, and the cubic term comes from the Hamiltonian ⅙⟨c, \[c, c\]⟩ of Q. The master equation then holds by the general AKSZ argument. In the older approach one adds ghosts and antifields by hand and checks the master equation term by term (our own).

**nLab:** [AKSZ sigma-model](https://ncatlab.org/nlab/show/AKSZ+sigma-model). It says: “In (AKSZ) it was already noticed that ordinary Chern-Simons theory is a special case of this for ω of grade 2”

**Sources:**

- [M. Alexandrov, M. Kontsevich, A. Schwarz and O. Zaboronsky, The geometry of the master equation and topological quantum field theory, Int. J. Mod. Phys. A 12 (1997) 1405–1429](https://doi.org/10.1142/S0217751X97001031)

### Heat-kernel weights survive face subdivision

**Remember:** With Haar edge weights on an oriented surface graph in a bi-invariant compact Lie group, the density multiplies each disk face's area-time heat kernel at its boundary product.

*True by definition.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory). arXiv math-ph, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Give a compact connected Lie group a bi-invariant metric, and put independent Haar-random elements on the edges of an oriented surface graph. Each disk face contributes the heat kernel at time equal to its area, evaluated on the ordered boundary product, with inverses for reversed edges. The density relative to product Haar probability is the product of these factors.

**Problem.** Split one disk face into two disks of positive areas by adding an edge between existing vertices. Integrating over the new edge gives exactly the original density on the old edges.

**How the definition helps.** Integrating over the new edge, which occurs once in each direction, convolves the two face kernels, and heat kernels convolve by adding times (our own calculation). The two areas sum to the old area, so the old face factor returns.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The heat kernel K for P is then the kernel of an integral operator representing the heat operator:”

**Sources:**

- [Thierry Lévy, Yang-Mills measure on compact surfaces](https://doi.org/10.1090/memo/0790)

### Torsion flux operators need not commute

**Remember:** On closed oriented 5-manifold M, degree-3 differential cohomology flux shifts Uₐ of flat odd order obey UₐUᵦUₐ⁻¹Uᵦ⁻¹ = exp(2πi∫<sub>M</sub> a∪b) with the integral in ℝ/ℤ.

*Makes the theorem clean to state or prove.* MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a self-dual two-form field on a closed oriented spatial five-manifold M, flux shift operators Uₐ are labelled by degree-three differential cohomology classes a. For flat shifts a and b of odd order, Heisenberg quantization prescribes UₐUᵦUₐ⁻¹Uᵦ⁻¹ = exp(2πi∫<sub>M</sub> a∪b), with the integral in ℝ/ℤ. This integral sees torsion classes, which have finite order, even at zero curvature.

**Problem.** On the product of the lens space L(3,1) and the two-torus, two flat flux shifts have commutator exp(±2πi/3).

**How the definition helps.** The commutator keeps the linking of finite-order classes that have zero curvature. In our own example, a and b multiply the degree-two lens-space generator by the two degree-one torus generators. Their pairing is the lens-space linking number ±⅓ times the torus intersection number one.

**nLab:** [uncertainty of fluxes](https://ncatlab.org/nlab/show/uncertainty+of+fluxes). It says: “this bracket becomes non-vanishing if torsion-components of the fluxes (through their enhancement to ordinary differential cohomology) are retained”

**Sources:**

- [Daniel S. Freed, Gregory W. Moore and Graeme Segal, Heisenberg groups and noncommutative fluxes](https://doi.org/10.1016/j.aop.2006.07.014)

### Action exponentials transport master equations

**Remember:** For action exponential E = exp(I/ℏ) and linear differential D with D² = 0, the exponential quantum master equation is DE = 0, with pairing changes acting linearly on E via R.

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory), 81T70. arXiv hep-th, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The quantum master equation for an interaction I, in exponential form, is DE = 0. Here E = exp(I/ℏ) is the action exponential, and D is a linear differential with D² = 0. A change of pairing acts on E by a linear map R.

**Problem.** If the change replaces D by D′ and D′R = RD, then RE solves the new quantum master equation D′(RE) = 0.

**How the definition helps.** Linearity makes the transport immediate: D′RE = RDE = 0 (our own proof). The work lies in proving D′R = RD for the actual change of pairing and recovering the transformed interaction.

**Paper or page:** [Quantization and Algebraic Index](https://arxiv.org/abs/2511.12875v1). It says: “Then Ĩ ∈ 𝒪(V)\[\[ℏ\]\] satisfies QME”

**Sources:**

- [Quantization and Algebraic Index](https://arxiv.org/abs/2511.12875v1)

### Causal perturbation theory makes causal factorization an axiom of the S-matrix

**Remember:** A perturbative S-matrix maps local interactions to formal observable series, obeying causal factorization S(F+G) = S(F)S(G) when no point of supp F lies in supp G's causal past.

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A perturbative S-matrix maps local interactions to formal series of observables. Its causal factorization axiom requires S(F+G) = S(F)S(G) whenever no point of supp F lies in the causal past of supp G.

**Problem.** Perturbative S-matrices satisfying these axioms exist, and each one factorizes over causally ordered regions.

**How the definition helps.** The axiom directly gives factorization for causally ordered interactions. The Epstein–Glaser existence theorem constructs perturbative S-matrices inductively by extending distributions across coincident points. This extension is the renormalization step.

**nLab:** [A first idea of quantum field theory -- Interacting quantum fields](https://ncatlab.org/nlab/show/A+first+idea+of+quantum+field+theory+--+Interacting+quantum+fields), [causal perturbation theory](https://ncatlab.org/nlab/show/causal+perturbation+theory), [S-matrix](https://ncatlab.org/nlab/show/S-matrix). It says: “the axioms of causal perturbation theory directly prescribe the desired factorization property, without insisting that it derives from an actual integration.”

**Sources:**

- [Henri Epstein, Vladimir Glaser, The role of locality in perturbation theory, Annales de l'Institut Henri Poincaré A 19 (1973) 211](https://www.numdam.org/item/AIHPA_1973__19_3_211_0/)

### Closed pole spaces preserve multiplication

**Remember:** A pole space is a multiplicatively closed complement to power series with projection P along them, and a graph character assigns Laurent series sending disjoint unions to products.

*Rules out counterexamples.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A pole space is a subspace of Laurent series that is complementary to the power series and closed under multiplication. Let P project Laurent series onto the pole space along the power series. A character assigns a Laurent series to each graph and turns disjoint unions into products.

**Problem.** Take a character on a connected graded graph Hopf algebra, graded by loop number with only scalars in degree zero. Recursive subtraction using P gives a counterterm that preserves products.

**How the definition helps.** Both the pole space and the power series are closed under multiplication, so P(x)P(y) = P(P(x)y + xP(y) − xy). This identity is exactly what the product step of the subtraction recursion needs (our own proof). Our own counterexample uses the complement spanned by z⁻¹+1 and the powers z⁻ᵏ for k ≥ 2, which is not closed under multiplication. A primitive graph valued at z⁻¹ has counterterm −(z⁻¹+1), whose square lies outside that complement, while the counterterm of the disjoint square lies inside.

**nLab:** [Rota-Baxter algebra](https://ncatlab.org/nlab/show/Rota-Baxter+algebra), [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “P(x) P(y) = P(P(x) y) + P(x P(y)) + λ P(x y)”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Factorization separates subtraction from evaluation

**Remember:** A minimal-subtraction factorization of a Connes–Kreimer character φ is φ = C⁻¹ ⋆ R, with characters C and R mapping positive-degree graphs to strict pole parts and power series.

*Makes the theorem clean to state or prove.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A character of the connected graded Connes–Kreimer graph Hopf algebra assigns a Laurent series to each graph and turns disjoint unions into products. A minimal-subtraction factorization of a character φ is φ = C⁻¹ ⋆ R, with characters C and R and ⋆ the convolution product. On graphs of positive degree, C takes values in strict pole parts and R takes values in power series.

**Problem.** Each character has a unique such factorization. In minimal subtraction, which removes pole terms, evaluating R at zero gives the renormalized character.

**How the definition helps.** Since R has no poles, it can be evaluated at zero on every graph at once (our own words). The Connes–Kreimer theorem proves that both factors exist and preserve products, and its recursion for C recovers the usual subtraction of divergent subgraphs.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “then the Birkhoff decomposition always exists and is given by the formula”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Graph insertion gives a Lie bracket

**Remember:** On graphs staying connected after any one internal edge cut, insertion x ⊳ y sums type-matched insertions of y into x, and is right pre-Lie if (x⊳y)⊳z − x⊳(y⊳z) is symmetric in y, z.

*Makes the theorem clean to state or prove.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take the span of the graphs that stay connected after cutting any one internal edge. Graph insertion x ⊳ y sums over all insertions of y into x at sites with matching external edge types. The product ⊳ is right pre-Lie if the defect (x⊳y)⊳z − x⊳(y⊳z) is symmetric in y and z.

**Problem.** Graph insertion satisfies the right pre-Lie identity. Consequently the bracket \[x,y\] = x ⊳ y − y ⊳ x satisfies the Jacobi identity.

**How the definition helps.** Nested insertions cancel in the defect, leaving y and z at separate sites of x, so interchanging y and z pairs the terms (our own proof). The symmetry then cancels the cyclic sum of double brackets, which gives the Jacobi identity.

**nLab:** [pre-Lie algebra](https://ncatlab.org/nlab/show/pre-Lie+algebra), [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “It is a fun exercise to derive the Jacobi identity from equation \\eqref{identity}.”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Heat-kernel interval maps compose

**Remember:** For 0 &lt; a &lt; b, Costello's ½-weighted two-field contraction D(a,b) using heat-kernel propagator P(a,b) defines effective interaction W(a,b,I) = ℏ log(exp(ℏD(a,b)) exp(I/ℏ)).

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For 0 &lt; a &lt; b, P(a,b) is Costello’s heat-kernel propagator integrated over times from a to b. D(a,b) contracts two field factors with it, with the usual factor ½. The effective interaction W(a,b,I) = ℏ log(exp(ℏD(a,b)) exp(I/ℏ)) applies the contraction to the exponential of I.

**Problem.** For 0 &lt; a &lt; b &lt; c, Costello’s formal interaction series satisfy W(b,c,W(a,b,I)) = W(a,c,I). The identity extends to a = 0 for his renormalized interactions.

**How the definition helps.** Integrals add over adjacent intervals, so D(a,c) = D(a,b) + D(b,c), and these commuting operators give exp(ℏD(a,c)) = exp(ℏD(b,c)) exp(ℏD(a,b)) (our own proof). Costello’s theorem constructs the renormalized limit and shows that evolution over the outer interval respects it.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “Γᴿ(P(0,T′), I) = Γ(P(T,T′), Γᴿ(P(0,T), I))”

**Sources:**

- [Kevin Costello, Renormalization and Effective Field Theory (2011)](https://doi.org/10.1090/surv/170)

### Hopf ideals preserve gauge identities

**Remember:** In graph Hopf algebra H, a graded ideal I is a Hopf ideal if coproduct, counit, and antipode descend to H/I; a character is a unital multiplicative linear map H → Laurent series.

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let H be a connected graded graph Hopf algebra. A graded Hopf ideal I of H is a graded ideal for which the coproduct, counit and antipode descend to H/I. A character is a linear map from H to Laurent series that preserves products and sends one to one.

**Problem.** If a character kills I, both factors of its minimal-subtraction factorization, a counterterm character and a renormalized character, kill I. This applies to the Slavnov–Taylor relations expressing gauge symmetry when they generate such an ideal.

**How the definition helps.** A character that kills I is a character of H/I, which is again a connected graded Hopf algebra. Factor the induced character on H/I and compose both factors with the quotient map (our own proof). By uniqueness these are the factors on H, and they kill I. Van Suijlekom proves the Hopf ideal property for the gauge identities in his setting.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “the relations between amplitudes to be preserved under renormalization must define a Hopf ideal in the Hopf algebra of graphs.”

**Sources:**

- [Walter van Suijlekom, Renormalization of Gauge Fields using Hopf Algebras](https://doi.org/10.1007/978-3-7643-8736-5_8)

### Largest forest members recover recursion

**Remember:** A proper forest holds nested-or-disjoint proper superficially divergent subgraphs surviving edge cuts; T(γ) is the zero-momentum Taylor polynomial up to γ's superficial divergence.

*True by definition. Confidence: medium.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** In massive Euclidean momentum subtraction, fix a connected graph that stays connected after any single internal edge cut. A proper forest consists of proper superficially divergent subgraphs with that connectivity property, every pair nested or disjoint. T(γ) takes the Taylor polynomial at zero in the external momenta through the superficial degree of divergence of γ.

**Problem.** The recursively prepared integrand is the sum over proper forests, including the empty one, of the product of −T(γ) over the forest, applied innermost first. For an overall divergent graph G, applying 1 − T(G) then gives the renormalized integrand.

**How the definition helps.** Each nonempty forest splits uniquely into its maximal members, which are disjoint, and the forests inside them (our own proof). Summing over the inner forests before each outer subtraction gives exactly the recursive counterterms, and the empty forest gives the original integrand.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “for adding to a given amplitude in a certain recursive fashion further terms”

**Sources:**

- [Wolfhart Zimmermann, Convergence of Bogoliubov’s Method of Renormalization in Momentum Space (1969)](https://doi.org/10.1007/bf01645676)

### Nested contractions make convolution associative

**Remember:** The Connes–Kreimer coproduct sums γ ⊗ G/γ over ∅, G, and admissible divergent one-particle-irreducible unions contracted to residues, and convolution multiplies factor maps.

*Makes the theorem clean to state or prove.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Connes–Kreimer coproduct sends G to the sum of γ ⊗ G/γ over admissible subgraphs γ, including the empty and full ones. A proper admissible γ is a disjoint union of superficially divergent one-particle-irreducible pieces with allowed residues, and G/γ contracts each piece to its residue. Convolution applies one linear rule to each tensor factor and multiplies in order.

**Problem.** This coproduct is coassociative. Consequently convolution is associative for rules valued in an associative algebra.

**How the definition helps.** Both orders of iterating the coproduct list the same nested pairs α ⊂ β of admissible subgraphs, each recording α, β/α and G/β (our own proof). This uses the graph theorem that admissible subgraphs of G/α correspond to admissible subgraphs of G containing α.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “there is secretly a natural Hopf algebra structure on the vector space whose basis consists of graphs”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Orthogonal variables preserve finite-part multiplication

**Remember:** The finite part projects onto holomorphic germs along polar terms with orthogonal numerators over positive powers of independent linear forms, evaluated at zero.

*Rules out counterexamples.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix an inner product on linear forms and consider meromorphic germs at zero with linear poles. A polar term divides a holomorphic numerator by positive powers of independent linear forms, with all numerator variables orthogonal to those forms. The finite part projects onto holomorphic germs along the span of polar terms and evaluates at zero.

**Problem.** This finite part preserves products of germs whose spaces of linear variables are orthogonal. No unital multiplicative map on all these germs can extend evaluation at zero.

**How the definition helps.** With orthogonal variables, every product involving a polar term is again polar, so only the two holomorphic parts reach the evaluation (our own proof). The decomposition theorem supplies the projection and its compatibility with orthogonal variables. In our own counterexample, x has finite part zero although x times 1/x equals one.

**Paper or page:** [Locality Galois groups of meromorphic germs in several variables](https://arxiv.org/abs/2301.02300v1). It says: “{\\mathcal{M}}\_{\\mathbb {K}}= {\\mathcal{M}}\_{\\mathbb {K}+}\\oplus {\\mathcal{M}}<sup>Q\_{\\mathbb</sup> {K}-}.”

**Sources:**

- [Li Guo, Sylvie Paycha and Bin Zhang, Locality Galois groups of meromorphic germs in several variables](https://arxiv.org/abs/2301.02300v1)

### Outer normalization fixes Birkhoff factors

**Remember:** A normalized Birkhoff factorization writes a graph-character loop Φ = C⁻¹ ⋆ R with R holomorphic inside the circle and C holomorphic outside, equaling the identity at ∞.

*Rules out counterexamples.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A graph character assigns a complex number to each Feynman graph, multiplicatively on disjoint unions. A normalized Birkhoff factorization of a loop Φ of graph characters on a circle writes Φ = C⁻¹ ⋆ R under convolution. As characters, R extends holomorphically over the closed inside and C over the closed outside, including infinity, where C must equal the identity character.

**Problem.** Whenever such a factorization exists, it is unique. Without normalization, multiplying both factors on the left by the same constant character preserves Φ.

**How the definition helps.** For another pair D, S, the ratios D ⋆ C⁻¹ = S ⋆ R⁻¹ glue on each graph to a holomorphic function on the sphere (our own proof). Such a function is constant, and at infinity it equals the identity character. So the two factorizations agree.

**nLab:** [Birkhoff decomposition](https://ncatlab.org/nlab/show/Birkhoff+decomposition), [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “a function of a matrix holomorphic on a neighborhood of an exterior of the disk including infinity and the circle itself.”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Scaled prescriptions give a cocycle

**Remember:** The running coupling Z(λ) is the unique local interaction redefinition satisfying λ·S = S ∘ Z(λ) when spacetime scaling transforms a scattering prescription S to λ·S.

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A renormalization prescription S assigns a formal scattering operator to each local interaction, one depending on fields and their derivatives at a point. Scaling spacetime by λ, with masses and inputs transformed to match, gives the prescription λ·S. The running coupling map Z(λ) is the unique local change of interaction with λ·S = S ∘ Z(λ).

**Problem.** Suppose positive scales act on the allowed prescriptions and their changes by conjugation. Then the running coupling map satisfies the cocycle identity Z(λμ) = Z(λ) ∘ (λ·Z(μ)).

**How the definition helps.** Apply λ to μ·S = S ∘ Z(μ) and substitute λ·S = S ∘ Z(λ) (our own derivation). This gives (λμ)·S = S ∘ Z(λ) ∘ (λ·Z(μ)), so uniqueness gives the identity. The main renormalization theorem supplies existence and uniqueness of Z.

**nLab:** [Stückelberg-Petermann renormalization group](https://ncatlab.org/nlab/show/St%C3%BCckelberg-Petermann+renormalization+group). It says: “cocycle property of running coupling constants”

**Sources:**

- [Romeo Brunetti, Michael Dütsch and Klaus Fredenhagen, Perturbative Algebraic Quantum Field Theory and the Renormalization Groups (2009)](https://doi.org/10.4310/atmp.2009.v13.n5.a7)

### Singular complements fix counterterms

**Remember:** In Costello’s heat-kernel scheme, counterterms subtracted in the cutoff ε must lie in a chosen linear complement to functions with a finite limit as ε → 0.

*Rules out counterexamples.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In Costello’s heat-kernel scheme, a counterterm is a function of the cutoff ε, subtracted at each order before ε → 0. Among the allowed functions of ε, choose a linear complement to those with a finite limit at zero. Every counterterm must lie in this purely singular part.

**Problem.** Once lower orders are fixed, exactly one counterterm in the complement makes the next-order coefficient finite. Without this condition, adding any finite local term at that order keeps it finite.

**How the definition helps.** Two such counterterms differ by a function that has a finite limit and also lies in the complement, so they are equal (our own proof). Costello proves that the singular part at each order does come from a local counterterm. Without the condition, a constant shift of a local coupling gives our own example of the ambiguity.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “each counterterm is in the chosen $\\mathcal{A}<sub>\\gt 0</sub>$ as a function of $\\epsilon$;”

**Sources:**

- [Kevin Costello, Renormalization and Effective Field Theory (2011)](https://doi.org/10.1090/surv/170)

### Switching the interaction off far away avoids infrared divergences

**Remember:** An adiabatic switching function is a smooth compactly supported factor multiplying the interaction density, taken equal to 1 near a bounded region’s causal closure.

*Rules out counterexamples. Confidence: medium.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory), 81T05. arXiv math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An adiabatic switching function g is a smooth compactly supported function on spacetime that multiplies the interaction density. Compact support switches the interaction off far away. For a bounded region, take g equal to 1 near its causal closure, so the interaction is fully on wherever the region can be influenced.

**Problem.** The interacting observables of a bounded region can be computed with any switching function g equal to 1 near the causal closure of that region. Changing g away from the region gives an isomorphic algebra, so no limit g → 1 is needed.

**How the definition helps.** Causal factorization shows that changing g away from the region acts by an isomorphism of the local algebras. Compact support avoids the infrared divergences that can block a global limit g → 1 (our own explanation). Brunetti and Fredenhagen use these isomorphisms to construct the algebraic adiabatic limit.

**nLab:** [causal perturbation theory](https://ncatlab.org/nlab/show/causal+perturbation+theory), [S-matrix](https://ncatlab.org/nlab/show/S-matrix), [A first idea of quantum field theory -- Interacting quantum fields](https://ncatlab.org/nlab/show/A+first+idea+of+quantum+field+theory+--+Interacting+quantum+fields). It says: “it was observed that in fact the algebra of observables on any bounded region may be computed with a g whose compact support contains the causal closure of that region.”

**Sources:**

- [V. A. Il'in, D. S. Slavnov, Algebras of observables in the S-matrix approach, Theoretical and Mathematical Physics 36 (1978) 578–585](https://doi.org/10.1007/BF01035870)
- [Romeo Brunetti, Klaus Fredenhagen, Microlocal analysis and interacting quantum field theories: renormalization on physical backgrounds, Communications in Mathematical Physics 208 (2000) 623–661, arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)

### The main theorem of perturbative renormalization says S-matrix schemes form a torsor

**Remember:** A right torsor for a group G is a nonempty set X with a right G-action where each pair x, y in X has a unique g in G with x·g = y.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A right torsor for a group G is a nonempty set X with a right G-action in which each point reaches each other point by exactly one group element. That is, for all x and y in X, exactly one g in G satisfies x·g = y.

**Problem.** Take the S-matrix schemes, the choices of renormalized scattering operator, that satisfy field independence. They form a right torsor for the Stückelberg–Petermann renormalization group of vertex redefinitions, which add higher-order point interactions to the interaction.

**How the definition helps.** The main theorem says that schemes exist and that any two differ by a unique vertex redefinition, which is exactly the torsor condition. In our own explanation, the Epstein–Glaser construction gives existence, and the main theorem gives the unique Stückelberg–Petermann redefinition between two schemes.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “states that any two choices of such (re-)normalizations are uniquely related by a re-definition of the interaction Lagrangian density which introduces further point interactions of higher order ("counter terms")”

**Sources:**

- [G. Popineau, Raymond Stora, A pedagogical remark on the main theorem of perturbative renormalization theory, Nuclear Physics B 912 (2016) 70–78](https://doi.org/10.1016/j.nuclphysb.2016.04.046)
- [Henri Epstein, Vladimir Glaser, The role of locality in perturbation theory, Annales de l'Institut Henri Poincaré A 19 (1973) 211](http://www.numdam.org/item/AIHPA_1973__19_3_211_0/)
- [Romeo Brunetti, Klaus Fredenhagen, Microlocal Analysis and Interacting Quantum Field Theories: Renormalization on Physical Backgrounds, Communications in Mathematical Physics 208 (2000) 623–661, arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)

### The simple pole determines running

**Remember:** For A the convolution inverse of a minimal-subtraction counterterm character in z and θ(t) multiplying loop-n values by exp(tzn), running F(t) is A⁻¹ ⋆ θ(t)A at z = 0 if regular.

*True by definition. Confidence: medium.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be the convolution inverse of a minimal-subtraction counterterm character, whose graph values have only negative powers of the regulator z. Let θ(t) multiply each value on a graph of loop number n by exp(tzn). The running F(t) is A⁻¹ ⋆ θ(t)A evaluated at z = 0, whenever every graph value is regular there.

**Problem.** If these values exist for every real t, then F(t+s) = F(t) ⋆ F(s). On each graph of loop number n, the derivative at t = 0 equals n times the coefficient of z⁻¹ in A.

**How the definition helps.** In our own proof, B(t) = A⁻¹ ⋆ θ(t)A satisfies B(t+s) = B(t) ⋆ θ(t)B(s), and θ(t) acts trivially at z = 0, which gives the group law. Differentiating at t = 0 multiplies each degree-n value of A by zn. Products of strict pole parts keep no constant term after one factor z, so only n times the z⁻¹ coefficient survives.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “its logarithmic derivative”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem II (2001)](https://doi.org/10.1007/PL00005547)

### Vanishing jets erase local counterterms

**Remember:** A smooth compactly supported test on ℝᵈ is flat to order r if derivatives up to order r vanish at zero, and u has scaling degree inf{s : λˢu(λ·) → 0 as λ ↓ 0}.

*True by definition.* MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A smooth compactly supported test function on ℝᵈ is flat to order r if its derivatives of order at most r vanish at zero. The scaling degree of a distribution u is the infimum of the s for which λˢu(λ·) tends to zero as λ decreases to zero.

**Problem.** Let two extensions of one distribution from ℝᵈ ∖ {0} to ℝᵈ both have scaling degree at most d + r. Then they agree on every test function that is flat to order r.

**How the definition helps.** In our own words, two such extensions differ by a distribution supported at zero, which is a finite sum of derivatives of the delta distribution. The scaling bound limits their orders to r. Each such term reads a derivative of order at most r of the test function at zero, which vanishes for a flat test function.

**nLab:** [differential renormalization](https://ncatlab.org/nlab/show/differential+renormalization), [A first idea of quantum field theory -- Renormalization](https://ncatlab.org/nlab/show/A+first+idea+of+quantum+field+theory+--+Renormalization). It says: “Restricted to the image of this projector the relevant time-ordered product Tₖ has a unique extension to the origin”

**Sources:**

- [Romeo Brunetti and Klaus Fredenhagen, Microlocal Analysis and Interacting Quantum Field Theories (2000)](https://doi.org/10.1007/s002200050004)

### Adjoints transport graph subtraction

**Remember:** In the Bruned–Hou algebra, Φ maps diagrams to vertex-degree monomials, and its symmetry-weighted adjoint P sums all labelled edge-end pairings with multiplicities.

*True by definition.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In the Bruned–Hou diagram algebra, Φ sends each diagram to the monomial counting its vertices of each degree. P is the adjoint of Φ for the symmetry-weighted inner products. It sends a monomial to the sum of all diagrams formed by pairing its labelled edge ends, with pairing multiplicities.

**Problem.** For each allowed monomial m, applying P to both factors of its extraction coproduct gives the diagram extraction coproduct of P(m). Each coproduct records an extracted piece in one factor and the contracted remainder in the other.

**How the definition helps.** Extraction is adjoint to insertion, so taking adjoints of the rule that Φ respects insertion gives the rule that P respects extraction (our own proof). The authors prove that Φ respects simultaneous insertion and that the symmetry-weighted inner products make extraction adjoint to insertion. This avoids counting all extractions directly.

**Paper or page:** [Renormalising Feynman diagrams with multi-indices](https://arxiv.org/abs/2501.08151v3). It says: “(𝒫 ⊗ 𝒫) ∘ Δₘ(zᵝ) = Δ𝒻 ∘ 𝒫(zᵝ).”

**Sources:**

- [Yvain Bruned and Yingtong Hou, Renormalising Feynman diagrams with multi-indices](https://arxiv.org/abs/2501.08151v3)

### Affine frames close under coaction

**Remember:** The affine motivic period space of G is spanned by motivic periods pairing the fixed simplex Betti class σ with every de Rham class of G’s affine relative cohomology.

*True by definition.* MSC 81T18 (Feynman diagrams), 14C30. arXiv hep-th, math.NT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A motivic period formally records the integral of a de Rham class ω over a Betti class σ of one cohomology space. For a graph G, fix its affine relative cohomology and the Betti class σ of integration over the simplex. The affine motivic period space of G is spanned by the motivic periods with this σ and any de Rham class of this cohomology.

**Problem.** Consider a scalar graph with logarithmic overall divergence and no divergent proper subgraph. The motivic Galois coaction sends its affine motivic period space into de Rham periods tensored with that same space.

**How the definition helps.** The coaction expands in a basis of de Rham classes and keeps σ fixed, so every new term has frame σ and lies in the space (our own explanation). A space spanned only by the original integrand need not contain these terms.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “The Galois group acts on 𝒫ₐᵐ(G), that is Δ(𝒫ₐᵐ(G)) ⊆ 𝒫ᵈᴿ ⊗ 𝒫ₐᵐ(G).”

**Sources:**

- [Francis Brown, Feynman amplitudes, coaction principle, and cosmic Galois group](https://doi.org/10.4310/cntp.2017.v11.n3.a1)
- [Claudia Rella, An Introduction to Motivic Feynman Integrals](https://doi.org/10.3842/sigma.2021.032)

### Blow-ups frame Feynman periods

**Remember:** A relative period of (X, D) integrates a de Rham class on a chain bounded in D, with X the blow-up off the hypersurface’s strict transform and D coordinate plus exceptional boundary.

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 14C30. arXiv hep-th, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A relative period of a pair (X,D) integrates a relative de Rham class over a chain in X whose boundary lies in D. For the graph blow-up, X is the blown-up space minus the strict transform of the graph hypersurface, where the integrand has poles. D is the rest of the coordinate boundary, exceptional divisors included.

**Problem.** Let a graph have twice as many edges as independent cycles, while each nonempty proper edge subset has more edges than twice its cycle count. Then its projective Feynman integral equals the relative period of the lifted integrand and the lifted simplex.

**How the definition helps.** Rella’s blow-up theorem keeps the lifted simplex away from the transformed pole set, so its boundary lies in D. It also rules out poles of the lifted form along the new divisors. Changing variables on the simplex interior then identifies the two integrals (our own argument).

**nLab:** [period](https://ncatlab.org/nlab/show/period). It says: “The period of a closed differential form”

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “The pulled-back differential ω̂ɢ = π\* ωɢ has no poles along the exceptional divisors associated to the blow ups.”

**Sources:**

- [Claudia Rella, An Introduction to Motivic Feynman Integrals](https://doi.org/10.3842/sigma.2021.032)
- [Francis Brown, Feynman amplitudes, coaction principle, and cosmic Galois group](https://doi.org/10.4310/cntp.2017.v11.n3.a1)

### Completed graphs fix point-count residues

**Remember:** For prime p and ≥ 3 vertices, the c₂ invariant divides the Kirchhoff polynomial’s affine 𝔽<sub>p</sub>-zero count by p² modulo p, where Kirchhoff sums products of edges outside spanning trees.

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 05C31. arXiv hep-th, math.CO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Kirchhoff polynomial of a graph sums, over spanning trees, the product of the edge variables outside the tree. For a prime p and a graph with at least three vertices, count its affine zeros over the field with p elements. The c₂ invariant at p is this count divided by p², reduced modulo p.

**Problem.** Let G be a connected loopless four-regular graph with at least six vertices, and let p be prime. Then the c₂ invariant at p of G ∖ v is the same for every vertex v of G.

**How the definition helps.** The Martin invariant is a number attached to a regular graph as a whole, with no vertex chosen (our own explanation). Panzer and Yeats express the c₂ invariant at p of each deletion through the Martin invariant of a multigraph built from G alone. That multigraph replaces every edge of G by p − 1 parallel copies. So every deletion gives the same value modulo p.

**Paper or page:** [Feynman symmetries of the Martin and c₂ invariants of regular graphs](https://arxiv.org/abs/2304.05299v2), [Feynman symmetries of the Martin and c₂ invariants of regular graphs](https://arxiv.org/abs/2304.05299v2), [Feynman symmetries of the Martin and c₂ invariants of regular graphs](https://arxiv.org/abs/2304.05299v2). It says: “For all primes p and any two vertices v,w of a 4-regular graph G, we have c₂⁽ᵖ⁾(G ∖ v) ≡ c₂⁽ᵖ⁾(G ∖ w) mod p.”

**Sources:**

- [Erik Panzer and Karen Yeats, Feynman symmetries of the Martin and c₂ invariants of regular graphs](https://doi.org/10.5070/c65165021)

### Completion removes the chosen vertex

**Remember:** A primitive φ⁴ graph is connected, degree-4 with 4 external ends, with edges &gt; 2·cycles on every nonempty proper internal subset; completion joins its 4 ends at one new vertex.

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 81Q30. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A primitive φ⁴ graph is a connected graph in which every vertex has degree four, counting four external ends in total. Every nonempty proper subset of its internal edges has more edges than twice its cycle count. Its completion joins the four external ends at one new vertex, so no vertex is marked.

**Problem.** Deleting any vertex of the completion of a primitive φ⁴ graph gives a primitive φ⁴ graph. All these deletions have the same period, the number given by the graph's scale-free Feynman integral.

**How the definition helps.** Completion forgets which vertex was added, so it turns a family of period identities into one statement about an unmarked graph. Inversion of position coordinates changes which vertex lies at infinity (our own explanation). The completion theorem proves that this change preserves the integral.

**Paper or page:** [The Galois coaction on φ⁴ periods](https://arxiv.org/abs/1603.04289v2). It says: “Then Ḡ ∖ v₁ and Ḡ ∖ v₂ are primitive log-divergent φ⁴ graphs with equal period,”

**Sources:**

- [Oliver Schnetz, Quantum periods: A census of φ⁴-transcendentals](https://doi.org/10.4310/cntp.2010.v4.n1.a1)
- [Erik Panzer and Oliver Schnetz, The Galois coaction on φ⁴ periods](https://doi.org/10.4310/cntp.2017.v11.n3.a3)

### Cuts force Dodgson minors to vanish

**Remember:** A Dodgson polynomial is a signed minor of \[diag(xₑ), B; −Bᵀ, 0\], where B drops one vertex column of signed incidence, removing equal edge rows and columns and zeroing some xₑ.

*True by definition.* MSC 81T18 (Feynman diagrams), 05C31. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Orient a connected graph and drop one vertex column from its signed edge-by-vertex incidence matrix B. Form the block matrix with blocks diag(xₑ) and B on top, −Bᵀ and 0 below. A Dodgson polynomial is its signed determinant after deleting equally many edge rows and columns and setting some surviving weights to zero.

**Problem.** If the deleted edge rows index a cut, meaning their removal disconnects the graph, the Dodgson polynomial vanishes.

**How the definition helps.** Suppose the deleted rows form a cut, and pick a remaining component without the omitted vertex. Its vertex columns sum to zero, because every surviving edge has both ends inside it or both outside (our own proof). A spanning-forest expansion hides this dependence, and the all-minors matrix-tree theorem relates the two descriptions.

**Paper or page:** [Geometries in perturbative quantum field theory](https://arxiv.org/abs/1905.08083v3). It says: “If I cuts G or K ∖ IJ contains a cycle”

**Sources:**

- [Oliver Schnetz, Geometries in perturbative quantum field theory](https://doi.org/10.4310/cntp.2021.v15.n4.a2)

### Face tests bound sector denominators

**Remember:** A polynomial is completely nonvanishing on positive inputs when it and every face polynomial, keeping terms on a nonempty Newton-polytope face, never vanish on positive inputs.

*Rules out counterexamples.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A polynomial p is completely nonvanishing on positive inputs if p and each of its face polynomials have no zero there. A face polynomial keeps only the terms whose exponents lie on one nonempty face of the Newton polytope, the convex hull of the exponents. These are the terms that dominate near a boundary (our own gloss).

**Problem.** If p is completely nonvanishing on positive inputs, some constant C &gt; 0 gives \|p(x)\| ≥ C M(x) at every positive input. Here M is the largest value of a monomial appearing in p after its coefficient is removed.

**How the definition helps.** Near each boundary direction the dominant terms of p form a face polynomial, so a zero of it would let p fall far below its largest monomial (our own words). Borinsky proves the resulting uniform lower bound. Our own example 1 + (x − y)² is positive, but its top face polynomial (x − y)² vanishes on x = y. There p stays 1 while M grows quadratically.

**Paper or page:** [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2). It says: “If $p \\in \\mathbb{C} \[x<sub>1</sub>, \\ldots , x<sub>n</sub>\]$ is completely non-vanishing on $\\mathbb{R} <sup>n</sup><sub>&gt;0</sub>$, then there is a constant $C&gt;0$ such that”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2)

### Graph minors inherit Dodgson identities

**Remember:** A Dodgson polynomial is a signed minor of the graph matrix—diagonal weights, zero vertex block, and reduced B, −Bᵀ—deleting equal edge rows and columns and zeroing chosen weights.

*True by definition.* MSC 81T18 (Feynman diagrams), 05C31. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The graph matrix of an oriented graph has diagonal edge weights, a zero vertex block, and incidence blocks B and −Bᵀ, with one vertex omitted. A Dodgson polynomial is a signed minor of this single matrix: delete equally many edge rows and columns and set selected weights to zero.

**Problem.** Let e and f be distinct surviving edges of the Dodgson matrix X, with weights set to zero and placed last in matching order. Then det(X) times the double-deletion minor equals the product of the two principal single-deletion minors minus the product of the two cross minors.

**How the definition helps.** Every Dodgson polynomial is a minor of one matrix, so the identity is the Desnanot–Jacobi identity for X. The remaining work is matching the ordering signs when writing each minor as a Dodgson polynomial (our own explanation). A forest-sum definition would need a separate comparison with determinants.

**Paper or page:** [Geometries in perturbative quantum field theory](https://arxiv.org/abs/1905.08083v3). It says: “where every Dodgson is evaluated at the graph G.”

**Sources:**

- [Oliver Schnetz, Geometries in perturbative quantum field theory](https://doi.org/10.4310/cntp.2021.v15.n4.a2)

### Nonexceptional momenta preserve forest monomials

**Remember:** On a connected graph with ≥ 2 vertices, zero-sum momenta are nonexceptional if every spanning two-forest has nonzero squared tree momentum in the second Symanzik polynomial.

*Rules out counterexamples. Confidence: medium.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Give each vertex of a finite connected massless graph with at least two vertices a Euclidean momentum, with total zero. The second Symanzik polynomial sums, over spanning two-forests, the product of edge variables outside the forest times the squared total momentum in either tree. The momenta are nonexceptional if this squared momentum is nonzero for every spanning two-forest.

**Problem.** For nonexceptional momenta, the monomials of the second Symanzik polynomial are exactly the complements of the spanning two-forests. Their Newton polytope has every edge parallel to a difference of two coordinate vectors.

**How the definition helps.** Nonexceptional momenta give every forest a positive weight, so each forest keeps its own monomial (our own argument). The edge directions follow from the basis polytope theorem for matroids, applied to these complements. In our own triangle example with momenta q, −q and zero, the forest isolating the zero-momentum vertex loses its monomial.

**Paper or page:** [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2). It says: “If we restrict to Euclidean and non-exceptional kinematics, then the Newton polytope of Ψ<sub>G</sub> and Φ<sub>G</sub> are generalized permutahedra.”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2)

### Planar duals keep their periods

**Remember:** The first Symanzik polynomial Ψ sums edge-weight products outside spanning trees; when edges are twice cycles, the period integrates 1/Ψ² over positive weights with one set to 1.

*True by definition.* MSC 81T18 (Feynman diagrams), 81Q30. arXiv hep-th, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a connected graph, the first Symanzik polynomial Ψ sums, over spanning trees, the product of the edge weights outside the tree. When the edge count is twice the cycle count, the period integrates 1/Ψ² over positive weights with one weight fixed at one.

**Problem.** A connected plane graph satisfying this count and having an absolutely convergent period has the same period as its plane dual. The dual has one vertex per face and one edge crossing each original edge.

**How the definition helps.** In a plane graph, complements of spanning trees are exactly dual spanning trees (our own proof). So Ψ at reciprocal weights is the dual Ψ divided by the product of all weights, and x ↦ 1/x turns one period into the other. The Jacobian cancels the square of that product.

**Paper or page:** [Invariant Differential Forms on Complexes of Graphs and Feynman Integrals](https://arxiv.org/abs/2101.04419v4). It says: “where the sum is over all spanning trees T ⊂ G.”

**Sources:**

- [Oliver Schnetz, Quantum periods: A census of φ⁴-transcendentals](https://doi.org/10.4310/cntp.2010.v4.n1.a1)
- [Francis Brown, Invariant Differential Forms on Complexes of Graphs and Feynman Integrals](https://doi.org/10.3842/sigma.2021.103)

### Primitive graphs have convergent periods

**Remember:** A connected graph with ≥ 1 edge and edge count twice its cycle count is primitive if every nonempty proper edge subset has more edges than twice its cycle count.

*Rules out counterexamples.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a connected graph with at least one edge and twice as many edges as independent cycles. It is primitive if no proper subgraph diverges on its own: every nonempty proper edge subset has more edges than twice its cycle count.

**Problem.** For such a graph, let Ψ sum the products of edge variables outside each spanning tree, and integrate 1/Ψ² over positive variables summing to one. This period converges exactly when the graph is primitive.

**How the definition helps.** Each subset inequality is exactly the convergence test at the corner where those edge variables tend to zero together. The analytic work shows that these corner tests control every approach to the boundary. In our own example, a three-vertex chain of two parallel-edge pairs diverges, since each pair has two edges and one cycle.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2). It says: “converges if and only if every proper subgraph $\\varnothing \\ne \\gamma \\subset G$ satisfies the condition $n<sub>\\gamma </sub> &gt; 2 l<sub>\\gamma </sub>$.”

**Sources:**

- [Claudia Rella, An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2)

### Subgraph powers test convergence

**Remember:** With ω(S) the propagator-exponent sum minus D/2·cycles, S has corrected power ω(S) − ω(G) when S contains all massive edges and one component carries all nonzero momenta, else ω(S).

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 81Q30. arXiv hep-th, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For an edge set S of a diagram G, let ω(S) be the sum of its propagator exponents minus D/2 times its cycle count. Here D is the dimension, and the corrected power of S is ω(S) in general. It is ω(S) − ω(G) when S contains every massive edge and one component of S carries every nonzero momentum insertion.

**Problem.** Take a connected scalar diagram with positive real propagator exponents, nonzero second Symanzik polynomial, and Euclidean momenta with no proper nonempty subset of nonzero ones summing to zero. Its projective parameter integral converges if every nonempty proper edge set has positive corrected power.

**How the definition helps.** The corrected power of S is the exponent that governs the corner where the parameters of S tend to zero together. Borinsky’s polynomial bounds and sector decomposition reduce convergence to integrals of tʳ⁻¹ from zero to one (our own explanation). Positive corrected powers r make these integrals finite.

**Paper or page:** [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2), [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2). It says: “A facet presentation of these polytopes is given by the supermodular functions”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://doi.org/10.4171/aihpd/158)

### Tree complements expose leading scaling

**Remember:** A finite connected graph’s first Symanzik polynomial Ψ sums edge-variable products outside spanning trees, while quotient G/γ contracts connected γ to one vertex and drops its edges.

*True by definition.* MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** The first Symanzik polynomial Ψ of a finite connected graph G sums, over all spanning trees, the product of the edge variables outside the tree. For a connected subgraph γ, the quotient G/γ contracts γ to one vertex and discards its edges.

**Problem.** Scale every edge variable of a connected subgraph γ of G by t. Then the lowest power of t in Ψ is the number of independent cycles of γ, and its coefficient is Ψ(γ)Ψ(G/γ).

**How the definition helps.** The power of t in a tree's monomial counts the edges of γ outside the tree (our own proof). A spanning tree omits at least as many edges of γ as γ has independent cycles (our own remark). Equality holds exactly when the tree restricts to a spanning tree of γ, and such trees are pairs of spanning trees of γ and G/γ. Their monomials multiply to give Ψ(γ)Ψ(G/γ).

**Paper or page:** [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2). It says: “z<sub>\\Psi \_G</sub>(\\gamma ) &amp;= \\ell (\\gamma )”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2)
- [Spencer Bloch, Hélène Esnault and Dirk Kreimer, On Motives Associated to Graph Polynomials (2006)](https://doi.org/10.1007/s00220-006-0040-2)

### Triangle cuts factor periods

**Remember:** A completed primitive graph is 4-regular with all vertex deletions primitive φ⁴—edges twice cycles, nonempty proper subsets &gt; 2·cycles—and period any deletion’s scale-free integral.

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 81Q30. arXiv hep-th, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A completed primitive graph is a four-regular graph whose vertex deletions are primitive φ⁴ graphs. Such a deletion has edge count twice its cycle count, and every nonempty proper edge subset has more edges than twice its cycle count. Its period is the scale-free integral of any vertex deletion.

**Problem.** Suppose removing three vertices splits a completed primitive graph into two sides, and give each side those three vertices with a triangle on them. Then the period of the original graph is the product of the periods of the two new graphs.

**How the definition helps.** Fix the three shared positions at zero, a unit vector and infinity, and the remaining variables on each side integrate independently (our own explanation). Adding the triangle makes each side a completed graph whose period is that factor. The cited theorem proves the decomposition and the factorization.

**Paper or page:** [The Galois coaction on φ⁴ periods](https://arxiv.org/abs/1603.04289v2). It says: “Its period is the product”

**Sources:**

- [Oliver Schnetz, Quantum periods: A census of φ⁴-transcendentals](https://doi.org/10.4310/cntp.2010.v4.n1.a1)
- [Erik Panzer and Oliver Schnetz, The Galois coaction on φ⁴ periods](https://doi.org/10.4310/cntp.2017.v11.n3.a3)

### Two-point momenta identify two vertices

**Remember:** The first Symanzik polynomial sums weight products outside spanning trees; the second sums them over spanning two-forests times one tree’s squared Euclidean external momentum.

*True by definition. Confidence: medium.* MSC 81T18 (Feynman diagrams), 05C31. arXiv hep-th, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The second Symanzik polynomial of a massless diagram sums over spanning two-forests, the spanning forests with exactly two trees. Each term is the product of the weights outside the forest times the squared Euclidean norm of the total external momentum in one tree. The first Symanzik polynomial sums, over spanning trees, the product of the weights outside the tree.

**Problem.** Let a connected massless diagram have external momenta p and −p at two distinct vertices and zero elsewhere. Then its second Symanzik polynomial equals ‖p‖² times the first Symanzik polynomial of the graph with those two vertices identified.

**How the definition helps.** Only forests that separate the two vertices carry nonzero momentum, and each carries ‖p‖² (our own proof). Identifying the two vertices turns separating forests bijectively into spanning trees with the same omitted edges. Both sides vanish when p is zero.

**Paper or page:** [Invariant Differential Forms on Complexes of Graphs and Feynman Integrals](https://arxiv.org/abs/2101.04419v4). It says: “the sum is over all spanning trees T ⊂ G.”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://doi.org/10.4171/aihpd/158)

### Weight bounds forbid a final letter

**Remember:** The f-alphabet writes level-6 cyclotomic motivic periods as sums of words in fixed letters with 2πi powers, and the coaction splits each word at every position into prefix and suffix.

*Makes the theorem clean to state or prove.* MSC 81T18 (Feynman diagrams), 11M32. arXiv hep-th, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The f-alphabet representation writes a cyclotomic motivic period of level six as a sum of words in fixed letters, with coefficients involving powers of 2πi. Such periods are formal versions of numbers built from polylogarithms at sixth roots of unity (our own). In this representation the coaction cuts each word at every position into a prefix and a suffix.

**Problem.** Consider a primitive massless φ⁴ period, the scale-free integral of a four-valent graph with no divergent proper subgraph. If its motivic period belongs to the level-six algebra, no word of its f-alphabet representation ends in the weight-two letter f₂⁶.

**How the definition helps.** Cutting just before the last letter makes that letter a coaction component, so a forbidden component forbids the letter (our own explanation). The small graphs theorem excludes the weight-two dilogarithm represented by f₂⁶ from these components.

**Paper or page:** [An Introduction to Motivic Feynman Integrals](https://arxiv.org/abs/2009.00426v2), [The Galois coaction on φ⁴ periods](https://arxiv.org/abs/1603.04289v2). It says: “In other words, f₂⁶ cannot appear as the right-most letter in the f-alphabet representation.”

**Sources:**

- [Francis Brown, Feynman amplitudes, coaction principle, and cosmic Galois group](https://doi.org/10.4310/cntp.2017.v11.n3.a1)
- [Erik Panzer and Oliver Schnetz, The Galois coaction on φ⁴ periods](https://doi.org/10.4310/cntp.2017.v11.n3.a3)

### Causal embeddings preserve Hadamard kernels

**Remember:** A causal embedding is a time-orientation-preserving isometric embedding of boundaryless globally hyperbolic spacetimes with open image keeping all causal curves between its points.

*Makes the theorem clean to state or prove.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A causal embedding is an isometric embedding between time-oriented, globally hyperbolic spacetimes without boundary that preserves time orientation and has open, causally convex image. Causally convex means that every causal curve joining two image points stays inside the image.

**Problem.** Fix a real Klein–Gordon field with the same mass and curvature coupling on both spacetimes of a causal embedding. Pulling back a Hadamard two-point function gives a Hadamard two-point function, one whose singular directions are light-ray pairs, future-directed first.

**How the definition helps.** The Hadamard condition pairs singular directions along light rays, and causal convexity keeps those rays inside the image, so restriction keeps the condition (our own argument). Restriction to an open set keeps exactly the singular directions there. Extending tests by zero preserves positivity, and uniqueness of advanced and retarded solutions identifies the commutator.

**nLab:** [causally local net of observables](https://ncatlab.org/nlab/show/causally+local+net+of+observables), [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “the wave front set is one causal half that of the causal propagator:”

**Sources:**

- [Brunetti, Fredenhagen and Verch, The Generally Covariant Locality Principle](https://doi.org/10.1007/s00220-003-0815-7)
- [Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time](https://doi.org/10.1007/BF02100096)

### Geometric subtraction makes Wick squares covariant

**Remember:** A free real scalar’s Wick square subtracts the local Hadamard parametrix from the point-split product and takes the diagonal, fixing length and curvature terms for all spacetimes.

*Rules out counterexamples.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Wick square of a free real scalar field subtracts the Hadamard parametrix, built only from the local geometry, from the point-split field product. It then takes the diagonal value, with the subtraction length and finite local curvature terms fixed once for all spacetimes.

**Problem.** Consider globally hyperbolic four-dimensional spacetimes with the same mass and curvature coupling. The Wick square commutes with orientation- and time-orientation-preserving isometric embeddings with causally convex image, which contains every causal curve between its points.

**How the definition helps.** Isometric embeddings preserve the local metric, so the geometric subtraction agrees at corresponding points (our own explanation). The analytic work is the construction of the parametrix and of the diagonal value. Subtracting a state’s two-point function instead can fail: shifting the flat vacuum by a classical solution adds its square, which can vary under translations.

**nLab:** [perturbative algebraic quantum field theory](https://ncatlab.org/nlab/show/perturbative+algebraic+quantum+field+theory). It says: “The construction of Wick algebras of quantum observables of free fields on curved spacetimes via Hadamard distributions relies on the results of”

**Sources:**

- [Hollands and Wald, Local Wick Polynomials and Time Ordered Products of Quantum Fields in Curved Spacetime](https://doi.org/10.1007/s002200100540)

### Hadamard differences are smooth

**Remember:** A two-point distribution is Hadamard when its wave front set is all pairs (x, k; y, −l) along a null geodesic from x to y, with k future-directed tangent and l its parallel transport.

*True by definition.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph, hep-th. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A two-point distribution is Hadamard if its wave front set is exactly the pairs (x,k; y,−l) where a null geodesic joins x to y. Here k is future-directed and tangent to it, and l is the parallel transport of k to y. So its singular directions point to the future in the first argument and to the past in the second.

**Problem.** Consider the same free real scalar field on a globally hyperbolic spacetime, where a spatial slice determines evolution. Any two Hadamard two-point functions differ by a smooth function.

**How the definition helps.** Two Hadamard functions have the same antisymmetric part, the commutator, so their difference is symmetric (our own proof). Swapping the arguments turns future-first singular pairs into past-first ones, which the Hadamard condition excludes, so the difference has none. An empty wave front set means the difference is smooth.

**nLab:** [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “the wave front set is one causal half that of the causal propagator”

**Sources:**

- [Marek Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time (1996)](https://doi.org/10.1007/BF02100096)

### Hadamard pairings satisfy the spectrum condition

**Remember:** A centered quasifree state has zero odd and ordered-pair two-point even correlations, and is Hadamard when two-point singularities are future-first, reversed-second light-ray pairs.

*Makes the theorem clean to state or prove.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A centered quasifree state has vanishing odd correlations. Each even correlation is a sum over pairings of its arguments, with one two-point function per pair in order. The state is Hadamard when the singular directions of its two-point function are light-ray pairs, future-directed first and reversed second.

**Problem.** For a free real Klein–Gordon field on a globally hyperbolic spacetime without boundary, every centered quasifree Hadamard state satisfies the microlocal spectrum condition. This condition bounds singular directions at all orders by sums of directed momenta carried by graph edges between arguments.

**How the definition helps.** Each pairing is a graph whose edges each carry a Hadamard pair, already oriented the right way in time (our own explanation). The wave front bound for tensor products puts a permitted pair on each edge and zero directions elsewhere. Summing over pairings adds no new singular directions.

**nLab:** [quasi-free quantum state](https://ncatlab.org/nlab/show/quasi-free+quantum+state), [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “its 2-point function determines all its n-point functions.”

**Sources:**

- [Brunetti, Fredenhagen and Köhler, The microlocal spectrum condition and Wick polynomials of free fields on curved spacetimes](https://doi.org/10.1007/BF02099626)

### Removing Maxwell flux restores injectivity

**Remember:** Source-free Maxwell test classes on a globally hyperbolic 4-spacetime are compactly supported 2-forms modulo dα + δβ, and the reduced space quotients out the skew pairing’s radical.

*Rules out counterexamples.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The test classes of the source-free Maxwell field are the compactly supported smooth two-forms modulo sums dα + δβ of compactly supported forms. The spacetime is oriented, time-oriented, globally hyperbolic and four-dimensional. The reduced space is the quotient of the test classes by the radical, the classes whose skew pairing with every test class is zero.

**Problem.** Consider orientation- and time-orientation-preserving isometric embeddings with open, causally convex image, so causal curves between image points stay inside. The reduced Maxwell theory assigns injective maps to these embeddings, both for classical test classes and for their quantized field algebras.

**How the definition helps.** Embeddings preserve the skew form, so a class sent to zero pairs to zero with every class and already lies in the radical (our own explanation). Fewster and Lang prove that embeddings preserve radicals and that quantization keeps the injections. In the universal theory, a nonzero flux class can vanish in a larger spacetime.

**nLab:** [causally local net of observables](https://ncatlab.org/nlab/show/causally+local+net+of+observables). It says: “A causally local net of observables is a functor”

**Sources:**

- [Fewster and Lang, Dynamical Locality of the Free Maxwell Field](https://link.springer.com/article/10.1007/s00023-015-0398-9)

### Tensorial lapse rotation respects coordinates

**Remember:** For a spacelike slicing with unit normal covector n, the lapse turns coordinate time to normal proper time, and lapse rotation by θ gives the complex metric g + (1 − exp(−2iθ)) n ⊗ n.

*True by definition.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a slicing of spacetime by spacelike hypersurfaces, with unit normal covector n, for a Lorentzian metric g with negative time direction. The lapse is the factor that converts coordinate time to proper time along the normal. The lapse rotation by an angle θ is the complex metric g + (1 − exp(−2iθ)) n ⊗ n.

**Problem.** For a fixed slicing, lapse rotation commutes with coordinate changes when they also transform the normal covector. It need not agree with a new rotation based on another slicing.

**How the definition helps.** The formula uses only the tensors g and n, so a coordinate change that also moves n carries it to the same formula (our own explanation). The paper identifies this tensor with the coordinate formula that rotates the lapse. Two inertial slicings of flat spacetime have different n ⊗ n, so they give different metrics when exp(−2iθ) ≠ 1.

**Paper or page:** [Wick rotation in the lapse, admissible complex metrics, and foliation changing diffeomorphisms](https://arxiv.org/abs/2406.06047), [Wick rotation in the lapse, admissible complex metrics, and foliation changing diffeomorphisms](https://arxiv.org/abs/2406.06047). It says: “It is invariantly defined with respect to passive and active diffeomorphisms but depends on the choice of fiducial foliation.”

**Sources:**

- [Wick rotation in the lapse, admissible complex metrics, and foliation changing diffeomorphisms](https://arxiv.org/abs/2406.06047)

### Time slices compare spacetime dynamics

**Remember:** The time slice axiom makes an inclusion’s observable-algebra map invertible whenever a subregion holds a Cauchy surface of the larger, meeting every inextendible causal path once.

*Makes the theorem clean to state or prove.* MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 81T05. arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Consider a theory that assigns an algebra of observables to each spacetime and a map to each causal inclusion. The time slice axiom makes the inclusion map invertible whenever the smaller region contains a Cauchy surface of the larger. A Cauchy surface meets every inextendible causal path exactly once.

**Problem.** Let a theory on globally hyperbolic spacetimes, those with a Cauchy surface, satisfy the time slice axiom. Then each compactly supported metric change that keeps the spacetime globally hyperbolic gives an automorphism of the original observable algebra.

**How the definition helps.** An unchanged past region and an unchanged future region each contain Cauchy surfaces for both metrics, so their inclusion maps are invertible (our own construction). Passing from the old algebra to the new one through the past region, and back through the future region, gives the automorphism.

**nLab:** [time slice axiom](https://ncatlab.org/nlab/show/time+slice+axiom). It says: “if whenever a causal inclusion of Lorentzian spaces O₁ ↪︎ O₂ is such that O₁ contains a Cauchy surface of O₂ then A(O₁ ↪︎ O₂) is an isomorphism.”

**Sources:**

- [Romeo Brunetti, Klaus Fredenhagen and Rainer Verch, The Generally Covariant Locality Principle (2003)](https://doi.org/10.1007/s00220-003-0815-7)

### Boundary trivializations give open surface phases

**Remember:** A relative Wess–Zumino field is a target gerbe with connection of 3-form curvature H trivialized on the boundary brane, yielding a brane 2-form B with dB equal to H restricted there.

*True by definition. Confidence: medium.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 81T40. arXiv hep-th, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A gerbe with connection is the analogue of a line bundle with connection that gives phases to closed surfaces, with curvature a three-form H. A relative Wess–Zumino field is such a gerbe on the target with a trivialization over the brane, the submanifold where surface boundaries may lie. The trivialization gives a two-form B on the brane with dB equal to the restriction of H.

**Problem.** A relative Wess–Zumino field gives a scalar phase to each map of a compact oriented surface that sends the boundary into the brane. When the surface and a cap D in the brane bound a filling C, the phase in ℝ/ℤ is ∫<sub>C</sub> H − ∫<sub>D</sub> B.

**How the definition helps.** The trivialization turns the gerbe's boundary line into plain numbers, so a surface with boundary on the brane gets a scalar phase. The filling formula follows from the relative Stokes theorem, since dB is the restriction of H (our own derivation).

**nLab:** [Wess-Zumino-Witten model](https://ncatlab.org/nlab/show/Wess-Zumino-Witten+model). It says: “their existence corresponds to a trivialization of the underlying BU(1)-principal 2-bundle (U(1)-bundle gerbe) of the restriction of the B-field to the brane.”

**Sources:**

- [Krzysztof Gawędzki and Nuno Reis, WZW branes and gerbes](https://doi.org/10.1142/s0129055x02001557)
- [Severin Bunk and Konrad Waldorf, Smooth functorial field theories from B-fields and D-branes](https://doi.org/10.1007/s40062-020-00272-2)

### Characters replace global brane potentials

**Remember:** A twisted differential K-character χ maps each compatible geometric K-cycle z—a compact manifold with vector bundle and spacetime map—to ℝ/ℤ, giving Wess–Zumino phase exp(2πiχ(z)).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 19L50. arXiv hep-th, math.KT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A twisted differential K-character χ on a spacetime assigns a value χ(z) in ℝ/ℤ to every geometric K-cycle z compatible with the twist. A geometric K-cycle is a compact manifold with a vector bundle and a map to spacetime, which is how a brane is modelled. The character models the Ramond–Ramond field, and the Wess–Zumino phase of z is exp(2πiχ(z)).

**Problem.** In the twisted K-character model on compact simply connected spacetime, a Ramond–Ramond field assigns a Wess–Zumino phase to every compatible brane cycle. This phase exists even for a field with nonzero topological class.

**How the definition helps.** The character evaluates the field directly on the cycle, so no global potential is needed, even when the field has nonzero class (our own). The substantial theorem identifies the character model with twisted differential K-theory (our own).

**nLab:** [twisted differential K-theory](https://ncatlab.org/nlab/show/twisted+differential+K-theory). It says: “the differential aspect captures the higher gauge field called the RR-field”

**Sources:**

- [Fabio Ferrari Ruffino and Juan Carlos Rocha Barriga, Twisted differential K-characters and D-branes (2020)](https://doi.org/10.1016/j.nuclphysb.2020.115169)

### Cup products detect circle duals

**Remember:** For circle bundles P, Q with connection, a cup-product differential T-duality pair includes a geometric trivialization equating their differential first Chern product to a global 3-form.

*True by definition.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 19L50. arXiv hep-th. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let P and Q be principal circle bundles with connection on one smooth manifold. A differential T-duality pair in the cup-product model includes a geometric trivialization of the product of their differential first Chern classes. This trivialization identifies the product with the class of a global three-form.

**Problem.** Two circle bundles with fixed connections admit a differential T-duality pair exactly when their first Chern classes have zero integral cup product.

**How the definition helps.** In differential cohomology, a class comes from a global form exactly when its integral class vanishes (our own). So a pair exists exactly when the integral cup product is zero (our own). Comparing with the model that uses geometric data on both bundles needs a separate equivalence theorem (our own).

**nLab:** [T-Duality and Differential K-Theory](https://ncatlab.org/nlab/show/T-Duality+and+Differential+K-Theory). It says: “such that the underlying topological class of the cup product (P, θ) ∪ (P̂, θ̂) is trivial;”

**Sources:**

- [Alexander Kahle and Alessandro Valentino, T-duality and Differential K-Theory (2014), §2](https://doi.org/10.1142/S0219199713500144)
- [Konrad Waldorf, Geometric T-duality: Buscher rules in general topology](https://doi.org/10.1007/s00023-023-01295-0)

### Even self-dual lattices ensure modularity

**Remember:** For B((x,y),(u,v)) = x·u − y·v on ℝᵈ × ℝᵈ, a full lattice Λ is even if B(a,a) ∈ 2ℤ and self-dual if Λ = {b : B(a,b) ∈ ℤ for all a ∈ Λ}.

*Rules out counterexamples.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 81T40. arXiv hep-th. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On ℝᵈ × ℝᵈ use the form B((x,y),(u,v)) = x·u − y·v. A full lattice Λ is even if every B(a,a) is an even integer. It is self-dual if Λ is exactly the set of vectors b with B(a,b) ∈ ℤ for all a in Λ.

**Problem.** For Im τ &gt; 0, sum exp(πiτ‖x‖² − πiτ̄‖y‖²) over (x,y) in Λ and divide by \|η(τ)\|²ᵈ, using the Dedekind eta function. For even self-dual Λ this partition function is invariant under τ ↦ τ + 1 and τ ↦ −1/τ.

**How the definition helps.** Under τ ↦ τ + 1 each term gains the phase exp(πiB(a,a)), which evenness makes 1. Under τ ↦ −1/τ, Poisson summation gives the sum over the dual lattice, Λ itself by self-duality, and the eta factors cancel the powers of τ and τ̄. Our own counterexample, the odd lattice with form (1,−1), has a term that changes sign under the shift.

**Paper or page:** [Non-Chiral Vertex Operator Algebra Associated To Lorentzian Lattices And Narain CFTs](https://arxiv.org/abs/2312.16296v2). It says: “is a modular invariant non-chiral CFT.”

**Sources:**

- [Non-Chiral Vertex Operator Algebra Associated To Lorentzian Lattices And Narain CFTs](https://arxiv.org/abs/2312.16296v2)

### Gerbe isomorphisms relate dual fluxes

**Remember:** A geometric T-duality correspondence relates two torus bundles and gerbes with connections via a fiber-product gerbe isomorphism shifting curving by the connection two-form ρ.

*True by definition. Confidence: medium.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 53C08. arXiv hep-th. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A geometric T-duality correspondence includes two torus bundles with connection, a gerbe with connection on each, and a gerbe isomorphism on their fiber product. The isomorphism identifies the first pulled-back gerbe with the second one, with curving shifted by ρ. Here ρ is the two-form on the fiber product built from the two connections, and a curving is the two-form part of a gerbe connection.

**Problem.** In a geometric T-duality correspondence, the pulled-back curvature three-form of the first gerbe minus that of the second equals dρ on the fiber product.

**How the definition helps.** Isomorphic gerbes with connection have equal curvature, and shifting the curving by ρ adds dρ, so the isomorphism gives the flux equation (our own). A description by local fields would instead need a check of their transformation rules (our own).

**Paper or page:** [Geometric T-duality: Buscher rules in general topology](https://arxiv.org/abs/2207.11799). It says: “is a T-duality correspondence with H-flux.”

**Sources:**

- [Konrad Waldorf, Geometric T-duality: Buscher rules in general topology](https://doi.org/10.1007/s00023-023-01295-0)

### Gerbe shifts parametrize circle duals

**Remember:** A differential T-duality pair on two circle bundles with connection trivializes their differential first Chern product by a global three-form, up to connection-preserving automorphisms.

*Makes the theorem clean to state or prove.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 53C08. arXiv hep-th, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Take two circle bundles with connection on one base. A differential T-duality pair is a geometric trivialization identifying the product of their differential first Chern classes with the class of a global three-form. Two pairs are equivalent if connection-preserving automorphisms of the bundles carry one to the other.

**Problem.** Fix two circle bundles with connection admitting a pair on a connected base, and write F and G for their curvatures. Degree-three differential cohomology acts transitively on equivalence classes of pairs, with kernel represented by aF + bG for real constants a and b.

**How the definition helps.** Two trivializations of the same product differ by a degree-three differential class, which gives the action (our own). Bundle automorphisms can identify some of these shifts (our own). Waldorf computes their image, which is exactly the stated kernel.

**Paper or page:** [Geometric T-duality: Buscher rules in general topology](https://arxiv.org/abs/2207.11799). It says: “acts freely and transitively in the fibre over (ξ, ξ̂).”

**Sources:**

- [Konrad Waldorf, Geometric T-duality: Buscher rules in general topology](https://doi.org/10.1007/s00023-023-01295-0)

### Jump factors glue partition functions

**Remember:** The jump line bundle glues admissible sectors Uᵢ via transition functions gᵢⱼ defined on overlaps by Zᵢ = gᵢⱼ Zⱼ for the normalized conifold sector sums.

*True by definition.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 14N35. arXiv math-ph, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** On each admissible sector Uᵢ, let Zᵢ be the normalized sector sum of the resolved conifold partition series. The jump gᵢⱼ on an overlap is defined by Zᵢ = gᵢⱼ Zⱼ. The jump line bundle uses it as transition function, identifying (z,u) in chart j with (z,gᵢⱼ(z)u) in chart i.

**Problem.** Assume Im(v/w) &gt; 0 for the conifold parameters v and w. The normalized sector sums then define a global section of the line bundle determined by the jumps.

**How the definition helps.** With the jumps as transition functions, neighboring sums describe the same section by construction (our own). The analytic work computes the jumps and proves that their products agree on triple overlaps. Gluing the sums as ordinary functions would wrongly need Zᵢ = Zⱼ on every overlap (our own).

**Paper or page:** [Mathematical structures of non-perturbative topological string theory: from GW to DT invariants](https://arxiv.org/abs/2109.06878v2). It says: “glue together into a section of ℒ.”

**Sources:**

- [Mathematical structures of non-perturbative topological string theory: from GW to DT invariants](https://arxiv.org/abs/2109.06878v2)

### One trivialization matches twists

**Remember:** A differential T-duality pair has two dual-group torus bundles with connection plus one geometric trivialization of their characteristic differential cup product by a global three-form.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 19L50. arXiv hep-th, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A differential T-duality pair consists of two torus bundles with connection whose structure groups are dual. It includes one geometric trivialization of the differential cup product of their characteristic classes by a global three-form.

**Problem.** One differential T-duality pair determines a gerbe, a geometric representative of a degree-three class, on each bundle. Their topological twists agree after pullback to the fiber product.

**How the definition helps.** The single trivialization is a common reference from which both twists are built (our own). Pulling each bundle back to itself gives a section and so a second trivialization to compare with (our own). Kahle and Valentino construct the twists and their identification from these choices (our own).

**nLab:** [T-Duality and Differential K-Theory](https://ncatlab.org/nlab/show/T-Duality+and+Differential+K-Theory). It says: “on P and on P̂, respectively, whose pullbacks to the fiber product P ×ₓ P̂ are equivalent there.”

**Sources:**

- [Alexander Kahle and Alessandro Valentino, T-duality and Differential K-Theory (2014), §2](https://doi.org/10.1142/S0219199713500144)

### Orbifold points retain flat gerbes

**Remember:** On the orbifold point for finite group G, composable arrows form Gⁿ with no positive forms, so a gerbe cocycle is a circle-valued ω on G² with ω(a,b)ω(ab,c) = ω(b,c)ω(a,bc).

*True by definition.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 53C08, 57R18. arXiv hep-th. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The orbifold point with finite symmetry group G is a single point on which G acts. Its spaces of n composable arrows are the finite sets Gⁿ, which carry no differential forms of positive degree. A gerbe cocycle there is a circle-valued function ω on G² with ω(a,b)ω(ab,c) = ω(b,c)ω(a,bc) for all a, b, c in G.

**Problem.** Gerbes with connection on this orbifold point are all flat. Their classes form H²(G,U(1)), the group of circle-valued two-cocycles modulo coboundaries.

**How the definition helps.** With no positive-degree forms, a connection carries no data, so every gerbe is flat and only group cochains remain (our own). For two independent symmetries of order two, the cocycle ω((a,b),(c,d)) = (−1)ᵃᵈ gives a nontrivial class (our own). Its values on the two generators change when their order reverses, which a coboundary cannot do (our own).

**nLab:** [discrete torsion](https://ncatlab.org/nlab/show/discrete+torsion). It says: “This gives a classification of discrete torsion in terms of the second group cohomology group H²(G,U(1)).”

**Sources:**

- [Ernesto Lupercio and Bernardo Uribe, An introduction to gerbes on orbifolds (2004), §§3–4](https://doi.org/10.5802/ambp.190)

### Split metrics lift T-duality

**Remember:** A split invariant metric on a principal torus bundle with connection orthogonally pairs a pulled-back base metric horizontally with a smooth Lie-algebra inner product vertically.

*True by definition.* MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 53C08. arXiv hep-th, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Given a connection on a principal torus bundle, a split invariant metric makes horizontal and vertical vectors orthogonal. It is a pulled-back base metric on horizontal vectors and a smoothly varying inner product on the torus Lie algebra on vertical vectors.

**Problem.** Every differential T-duality correspondence between principal torus bundles admits invariant metrics that make it a geometric T-duality correspondence with the original connections. A differential correspondence carries connections and gerbe data, and a geometric one also carries invariant metrics that induce those connections.

**How the definition helps.** In split form, the metric conditions for geometric T-duality become a shared base metric and mutually dual fiber inner products (our own). Choosing these keeps both given connections and the original matching of twists (our own). The classification of invariant metrics justifies passing to the split form (our own).

**Paper or page:** [Geometric T-duality: Buscher rules in general topology](https://arxiv.org/abs/2207.11799). It says: “whose Kaluza-Klein connections are ω and ω̂, respectively, such that 𝒟 is a geometric T-duality correspondence”

**Sources:**

- [Konrad Waldorf, Geometric T-duality: Buscher rules in general topology](https://doi.org/10.1007/s00023-023-01295-0)

### Cutting curves proves fusion associativity

**Remember:** The fusion coefficient N(A,B,C) is the dimension of conformal blocks for simple A, B, and graded dual C at 0, 1, ∞, functionals killing global meromorphic fields regular off the marks.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 17B69. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For simple modules A, B and C, put A at 0, B at 1 and the graded dual of C at ∞ on the sphere. The fusion coefficient N(A,B,C) is the dimension of the space of conformal blocks for these marks. A conformal block is a functional on the tensor product that kills the action of every global meromorphic field regular away from the marks.

**Problem.** Let V be a simple complex vertex operator algebra of CFT type (ℕ-graded, weight zero one-dimensional) and C₂-cofinite (mode −2 products have finite codimension). If V has an invariant nondegenerate pairing and its modules graded compatibly by ℕ are semisimple, the fusion product A·B = ∑ N(A,B,C)·C is associative.

**How the definition helps.** Both bracketings compute the rank of the same bundle of four-point blocks on the sphere (our own explanation). At each of the two nodal degenerations, factorization writes that rank as a sum over intermediate simple labels of products of three-point dimensions. The vector bundle theorem makes the rank constant over the connected family, including both limits.

**Paper or page:** [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1), [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1), [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1). It says: “The multiplication on Fu(V) is associative.”

**Sources:**

- [Xu Gao, Jianqi Liu, Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1)

### Equivariant gerbes permit global gauging

**Remember:** An equivariant Wess–Zumino field for H acting on M is a degree-three differential cohomology class on the differential quotient stack, pulling back to a gerbe with connection.

*Makes the theorem clean to state or prove.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 81T50. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a group H acting on a target M, an equivariant Wess–Zumino field is a degree-three differential cohomology class on the differential quotient stack. On a manifold, the fields of this stack are principal H-bundles with connection plus sections of the associated M-bundle. Pulling back along such a field gives a gerbe with connection there, up to isomorphism.

**Problem.** On a closed oriented surface, an equivariant Wess–Zumino field gives a gauge-invariant phase to each field of the quotient stack. This holds even when the principal H-bundle is nontrivial.

**How the definition helps.** The class lives on the stack, so its pullback is a gerbe on the surface itself, whose holonomy gives the phase (our own explanation). Descent, the theorem that compatible local descriptions glue, is what makes this pullback a global gerbe. Constructing the equivariant class is a separate existence problem.

**nLab:** [gauged WZW model](https://ncatlab.org/nlab/show/gauged+WZW+model). It says: “the action functional of the gauged WZW model is that obtained by refining this circle 2-bundle to the H-equivariant differential cohomology of G”

**Sources:**

- [Krzysztof Gawędzki, Rafał R. Suszek and Konrad Waldorf, Global gauge anomalies in two-dimensional bosonic sigma models](https://doi.org/10.1007/s00220-010-1162-0)

### Kan extension of an open theory makes closed states Hochschild homology

**Remember:** An open TCFT maps D-brane intervals to complexes and open surfaces to chain maps, with universal open–closed extension as homotopy left Kan extension into open–closed bordisms.

*True by definition. Confidence: medium.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 16E40, 18G70. arXiv math.QA, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** An open topological conformal field theory assigns chain complexes to intervals, with boundary labels called D-branes, and chain maps to open surfaces. Costello showed that these are Calabi–Yau A∞-categories. The universal open–closed extension is the homotopy left Kan extension along the inclusion of open into open–closed bordisms.

**Problem.** For every Calabi–Yau A∞-category, the homology of the closed states of its universal open–closed theory is the Hochschild homology of the category (Costello).

**How the definition helps.** The Kan extension computes the circle by gluing intervals around it, so its value is a cyclic tensor product of morphism complexes (our own explanation). That cyclic tensor product is the Hochschild complex. The work moved into Costello's cell decompositions of moduli spaces of Riemann surfaces.

**nLab:** [TCFT](https://ncatlab.org/nlab/show/TCFT). It says: “The homology of the chain complex of closed states of the universal extension of an open TCFT to an open-closed TCFT is the Hochschild homology of the corresponding Calabi-Yau category.”

**Sources:**

- [K. Costello, Topological conformal field theories and Calabi–Yau categories, Advances in Mathematics 210 (2007), 165–214](https://doi.org/10.1016/j.aim.2006.06.004)

### Projectively flat blocks give actions

**Remember:** A modular functor gives a holomorphic bundle of conformal blocks on the surface moduli stack, with a projectively flat connection transporting fiber lines by path homotopy.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 18M20. arXiv math-ph, math.QA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A modular functor gives a holomorphic vector bundle of conformal blocks over the moduli stack of labelled surfaces with parametrized boundary. This stack is a space that also records the symmetries of each surface. A projectively flat connection on the bundle transports the lines in a fiber along paths, depending only on the homotopy class of the path.

**Problem.** For a connected surface with nonempty parametrized boundary and a nonzero block space, its mapping class group acts projectively on that space. This group consists of orientation-preserving diffeomorphisms fixing the boundary pointwise, modulo isotopy fixing the boundary.

**How the definition helps.** Transport of lines around loops gives linear maps up to scalar that respect composition, so the fundamental group of the stack acts projectively (our own argument). That fundamental group is the mapping class group. The real work is the theorem that gives the bundle its projectively flat connection.

**nLab:** [modular functor](https://ncatlab.org/nlab/show/modular+functor). It says: “this bundle carries a canonical projectively flat connection ∇Σ compatible with the sewing operation”

**Sources:**

- [Graeme Segal, The Definition of Conformal Field Theory](https://doi.org/10.1017/CBO9780511526398.019)

### Specialness erases correlator bubbles

**Remember:** A Frobenius algebra with multiplication m and comultiplication Δ is normalized special if a split followed by a merge is the identity, m ∘ Δ = id.

*Rules out counterexamples.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 18M20. arXiv math.QA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** In the ribbon diagrams for rational conformal field theory, a Frobenius algebra labels each merge by its multiplication m and each split by its comultiplication Δ. The Frobenius rule lets a merge slide through a split. The algebra is normalized special if a split followed by a merge is the identity, m ∘ Δ = id.

**Problem.** In the ribbon graph construction with a normalized special symmetric Frobenius algebra, inserting a split immediately followed by a merge preserves the correlator. The correlator is the vector assigned to the labelled surface.

**How the definition helps.** The inserted piece is m ∘ Δ, which normalized specialness makes the identity. Our own counterexample is ℂ\[x\]/(x²) with trace ε(x) = 1 and ε(1) = 0. There Δ(1) = 1 ⊗ x + x ⊗ 1, so m ∘ Δ is multiplication by the nilpotent 2x, and no rescaling makes it the identity.

**nLab:** [FRS-theorem on rational 2d CFT](https://ncatlab.org/nlab/show/FRS-theorem+on+rational+2d+CFT). It says: “triangulating the surface suitably, labelling the triangulation with a Frobenius algebra object internal to the modular tensor category”

**Sources:**

- [Fuchs, Runkel and Schweigert, TFT construction of RCFT correlators I: Partition functions](https://doi.org/10.1016/S0550-3213(02)00744-7)

### Surface holonomy needs no filling

**Remember:** A Wess–Zumino character assigns an additive ℝ/ℤ phase to each smooth two-cycle, matching on boundaries the integral of a curvature three-form over a spanning chain mod ℤ.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Wess–Zumino character assigns an additive phase in ℝ/ℤ to every smooth two-cycle in the target, not only to boundaries. On a boundary, its phase is the integral of a fixed curvature three-form over a spanning chain, modulo integers.

**Problem.** Every smooth map from a closed oriented surface has a phase for a fixed Wess–Zumino character, including maps admitting no filling in the target.

**How the definition helps.** A surface map gets the phase of the image of its fundamental cycle, which needs no filling. Changing that cycle by a boundary within the surface changes nothing, since three-forms vanish on a surface. In our own example, the identity map of the two-sphere has no oriented filling, because its fundamental class is nonzero.

**nLab:** [Wess-Zumino-Witten model](https://ncatlab.org/nlab/show/Wess-Zumino-Witten+model). It says: “this WZW term is the surface holonomy functional of a connection on a bundle gerbe”

**Sources:**

- [Krzysztof Gawędzki and Nuno Reis, WZW branes and gerbes](https://doi.org/10.1142/s0129055x02001557)
- [Jeff Cheeger and James Simons, Differential characters and geometric invariants](https://doi.org/10.1007/bfb0075216)

### Swapping points makes fusion commutative

**Remember:** The fusion coefficient N(A,B,C) is the dimension of conformal blocks for simple A, B, and graded dual C at 0, 1, ∞, functionals killing global meromorphic fields regular off the marks.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 17B69. arXiv math.QA, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For simple modules A, B and C, put A at 0, B at 1 and the graded dual of C at ∞ on the sphere. The fusion coefficient N(A,B,C) is the dimension of the space of conformal blocks for these marks. A conformal block is a functional on the tensor product that kills the action of every global meromorphic field regular away from the marks.

**Problem.** Let V be a simple complex vertex operator algebra of CFT type (ℕ-graded, weight zero one-dimensional) and C₂-cofinite (mode −2 products have finite codimension). If V has an invariant nondegenerate pairing and its modules graded compatibly by ℕ are semisimple, then N(A,B,C) = N(B,A,C).

**How the definition helps.** The map z ↦ 1 − z swaps 0 and 1 and fixes ∞, so it carries blocks for (A,B,C) to blocks for (B,A,C) (our own argument). Transporting the local coordinates along it makes this an isomorphism, so the dimensions agree.

**Paper or page:** [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1), [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1). It says: “The multiplication on Fu(V) is commutative.”

**Sources:**

- [Xu Gao, Jianqi Liu, Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1)

### Trivial turns let conformal nets descend

**Remember:** A conformal net on the line maps intervals to operator algebras with a unitary Möbius-cover action U, obeying scalar full-turn if U(2π-lift) is a scalar multiple of the identity.

*Makes the theorem clean to state or prove.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics). arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A conformal net on the line assigns an algebra of operators to each interval. It carries a unitary representation U of the universal cover of the Möbius group, its lifted symmetries. It satisfies the scalar full-turn condition if U sends the lift of rotation by 2π to a scalar multiple of the identity.

**Problem.** A conformal net on the line that satisfies the scalar full-turn condition extends to a conformal net on the circle.

**How the definition helps.** Two lifts of one circle symmetry differ by whole turns, and a scalar turn cancels under conjugation (our own explanation). So transport of algebras does not depend on the lift. The extension theorem must still check the net axioms for the transported algebras.

**Paper or page:** [Wightman fields for two-dimensional conformal field theories with pointed representation category](https://arxiv.org/abs/2301.12310v3). It says: “that is, the lift of 2π-rotation is trivial.”

**Sources:**

- [Wightman fields for two-dimensional conformal field theories with pointed representation category](https://arxiv.org/abs/2301.12310v3)

### Vacuum insertion gives the fusion unit

**Remember:** The fusion coefficient N(A,B,C) is the dimension of conformal blocks for simple A, B, and graded dual C at 0, 1, ∞, functionals killing global meromorphic fields regular off the marks.

*True by definition.* MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 17B69. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For simple modules A, B and C, put A at 0, B at 1 and the graded dual of C at ∞ on the sphere. The fusion coefficient N(A,B,C) is the dimension of the space of conformal blocks for these marks. A conformal block is a functional on the tensor product that kills the action of every global meromorphic field regular away from the marks.

**Problem.** Let V be a simple complex vertex operator algebra of CFT type (ℕ-graded, weight zero one-dimensional) and C₂-cofinite (mode −2 products have finite codimension). If V has an invariant nondegenerate pairing and its modules graded compatibly by ℕ are semisimple, then the module V is the identity for fusion.

**How the definition helps.** The vacuum insertion theorem lets one remove the point labelled by V, so the block space becomes the space of module maps from B to C. For simple modules this space has dimension one if B ≅ C and zero otherwise (our own argument).

**Paper or page:** [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1), [Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1). It says: “The multiplication on Fu(V) has an identity.”

**Sources:**

- [Xu Gao, Jianqi Liu, Applications of the factorization theorem of conformal blocks to vertex operator algebras](https://arxiv.org/abs/2508.01294v1)

### Boundary lines make flat restrictions isotropic

**Remember:** A horizontal trivialization of a complex line bundle with connection is a nowhere-zero parallel section s with ∇s = 0, used for level-one SU(2) Chern–Simons boundary-line vectors.

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv math-ph, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A horizontal trivialization of a complex line bundle with connection is a nowhere-zero parallel section s, one with ∇s = 0. In level-one SU(2) Chern–Simons theory, the exponentiated action gives each bulk connection a vector in the line over its boundary connection.

**Problem.** On the smooth irreducible loci, restricting flat connections, up to changes of frame, to the boundary pulls the boundary symplectic form back to zero. Irreducible means that only central changes of frame preserve the connection.

**How the definition helps.** Over flat bulk connections the action is a horizontal trivialization of the pulled-back line, so the pulled-back curvature vanishes. By the Chern–Simons variation formula, that curvature is the pulled-back boundary symplectic form (our own comparison).

**Paper or page:** [Lie groups and Chern-Simons Theory](https://arxiv.org/abs/2207.11062). It says: “and therefore the induced symplectic form rₓ\* ω vanishes.”

**Sources:**

- [Daniel S. Freed, Classical Chern-Simons Theory, 1](https://doi.org/10.1006/aima.1995.1039)

### Cardy makes annulus cuts agree

**Remember:** For unital trace algebras A and commutative C with unital i : C → Z(A) and adjoint j, the Cardy condition requires i(j(a)) = ∑ᵣ eʳaeᵣ for all a ∈ A and trace-dual bases (eᵣ), (eʳ).

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics). arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take finite-dimensional unital complex algebras A and C, with C commutative, both with nondegenerate symmetric trace pairings. Let i be a unital homomorphism from C to the center of A, with adjoint j for these pairings. The Cardy condition requires i(j(a)) = ∑ᵣ eʳaeᵣ for every a in A, for any trace-dual bases (eᵣ) and (eʳ) of A.

**Problem.** Under the Cardy condition, the two decompositions of the annulus from an interval to an interval give the same operator on A. One decomposition cuts along a circle, and the other cuts along an interval.

**How the definition helps.** The circle cut of the annulus gives i(j(a)), and the interval cut contracts the two ends with trace-dual bases, which gives the sum (our own explanation). The Cardy condition says exactly that these two operators agree.

**Paper or page:** [Frobenius--Schur indicators for twisted Real representation theory and two dimensional unoriented topological field theory](https://arxiv.org/abs/2310.03566v1). It says: “The oriented Cardy condition”

**Sources:**

- [Frobenius--Schur indicators for twisted Real representation theory and two dimensional unoriented topological field theory](https://arxiv.org/abs/2310.03566v1)

### Chern–Simons characters replace global potentials

**Remember:** A degree-four differential character assigns a bundle with connection an additive ℝ/ℤ phase on three-cycles, equaling the curvature polynomial integral over bounding four-chains mod ℤ.

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a compact gauge group, fix an integral degree-four characteristic class and its curvature polynomial. Its differential character gives each bundle with connection an additive phase in ℝ/ℤ on smooth three-cycles. On the boundary of a smooth four-chain, the phase is the integral of the curvature polynomial over that chain, modulo integers.

**Problem.** On any closed oriented three-manifold the differential character defines a Chern–Simons phase, even for a nontrivial bundle. If the bundle and connection extend over an oriented filling, integrating the curvature polynomial there gives the same phase modulo integers.

**How the definition helps.** Evaluation on a fundamental cycle replaces the integral of a global gauge potential (our own argument). Two fundamental cycles differ by a boundary inside the three-manifold, where the curvature four-form vanishes, and the boundary rule gives the filling formula. A separate theorem constructs the differential character from the characteristic class.

**Paper or page:** [Bordism for the 2-group symmetries of the heterotic and CHL strings](https://arxiv.org/abs/2304.14764v1). It says: “if char: Ĥ∗(–; ℤ) → H∗(–; ℤ) denotes the characteristic class map, then char(č ∘ f) = c(P)”

**Sources:**

- [Arun Debray, Bordism for the 2-group symmetries of the heterotic and CHL strings](https://doi.org/10.1090/conm/802/16079)
- [Alan L. Carey, Stuart Johnson, Michael K. Murray, Danny Stevenson and Bai-Ling Wang, Bundle gerbes for Chern–Simons and Wess–Zumino–Witten theories](https://doi.org/10.1007/s00220-005-1376-8)

### Crosscap squares obstruct unoriented extensions

**Remember:** An unoriented Frobenius algebra is a commutative finite-dimensional complex Frobenius algebra with trace-preserving involution p and element Q obeying p(Qa) = Qa and Q² = ∑ᵢ p(aⁱ)aᵢ.

*Rules out counterexamples.* MSC 81T45 (Topological field theories in quantum mechanics). arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An unoriented Frobenius algebra is a commutative unital finite-dimensional complex algebra with nondegenerate trace ε, a trace-preserving algebra involution p and an element Q. The element Q is the state of the Möbius band, and it satisfies p(Qa) = Qa for every a. It also satisfies the crosscap condition Q² = ∑ᵢ p(aⁱ)aᵢ for trace-dual bases (aᵢ) and (aⁱ).

**Problem.** The algebra ℂ\[x\]/(x²) with trace ε(1) = 0 and ε(x) = 1 admits no involution p and element Q that make it an unoriented Frobenius algebra.

**How the definition helps.** The crosscap condition has no solution in this algebra (our own calculation). Here p preserves the line ℂx and the trace, so p(x) = x, and the dual bases (1,x) and (x,1) give Q² = 2x. A square equal to 2x needs zero constant term, but then it is zero.

**Paper or page:** [Frobenius--Schur indicators for twisted Real representation theory and two dimensional unoriented topological field theory](https://arxiv.org/abs/2310.03566v1). It says: “the equality Q² = ∑ᵢ p(aⁱ) aᵢ holds.”

**Sources:**

- [Frobenius--Schur indicators for twisted Real representation theory and two dimensional unoriented topological field theory](https://arxiv.org/abs/2310.03566v1)

### Cup products polarize abelian Chern–Simons

**Remember:** On a closed oriented three-manifold, the level-two abelian Chern–Simons action S(x) of a degree-two differential class x integrates the cup square x ∪ x modulo integers.

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On a closed oriented three-manifold, the level-two abelian Chern–Simons action S(x) integrates the cup square x ∪ x modulo integers. Here x is a degree-two differential class, such as a circle bundle with connection. The cup product of differential classes is bilinear and commutative in even degree.

**Problem.** For fields x and y, S(x+y) − S(x) − S(y) equals twice the integral of x ∪ y modulo integers.

**How the definition helps.** Expanding (x+y) ∪ (x+y) by bilinearity leaves the mixed terms x ∪ y and y ∪ x, which are equal in even degree. So S(x+y) − S(x) − S(y) is twice ∫ x ∪ y. The differential product extends the formula ∫ A ∧ dA, which needs a global potential A, to nontrivial bundles (our own).

**nLab:** [higher dimensional Chern-Simons theory](https://ncatlab.org/nlab/show/higher+dimensional+Chern-Simons+theory). It says: “the above action functional may be regarded as a quadratic form on the cohomology group”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants](https://doi.org/10.1007/bfb0075216)
- [Michael J. Hopkins and Isadore M. Singer, Quadratic functions in geometry, topology, and M-theory](https://doi.org/10.4310/jdg/1143642908)

### Dual lines glue Chern–Simons actions

**Remember:** In level-one SU(2) Chern–Simons, a boundary connection gives a complex line holding the compact 3-manifold action vector, and reversing boundary orientation dualizes the line.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv math-ph, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In level-one SU(2) Chern–Simons theory, a boundary connection determines a complex line. The exponentiated action of a compact oriented three-manifold with that boundary is a vector in this line. Reversing the boundary orientation gives the dual line, so the two sides of a cut carry vectors that pair to a number.

**Problem.** Cut a closed oriented three-manifold along a separating closed oriented surface and restrict a smooth connection to both pieces. Pairing their two action vectors gives the exponentiated action on the closed manifold.

**How the definition helps.** Gluing pairs the two vectors, and the pairing of a line with its dual needs no boundary frame (our own). With one frame on both sides, the action integrals add, so their exponentials multiply (our own). Freed’s boundary transformation law shows that a change of frame gives inverse factors on the two sides.

**nLab:** [Chern-Simons theory](https://ncatlab.org/nlab/show/Chern-Simons+theory). It says: “take advantage of the higher gluing laws in order to compute geometric quantities.”

**Sources:**

- [Daniel S. Freed, Classical Chern-Simons Theory, 1](https://doi.org/10.1006/aima.1995.1039)

### Flat Chern–Simons detects torsion linking

**Remember:** On a closed oriented 3-manifold, mixed abelian Chern–Simons of two flat circle connections integrates their differential cup product mod ℤ, with H¹(M; ℝ/ℤ) phases giving torsion c₁.

*True by definition. Confidence: medium.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The mixed abelian Chern–Simons action of two flat circle connections on a closed oriented three-manifold integrates their differential cup product modulo integers. A flat connection has zero curvature but still has loop phases, a class in H¹(M; ℝ/ℤ) whose connecting-map image is its torsion first Chern class.

**Problem.** The mixed action equals the torsion linking pairing of the two first Chern classes, the finite-order integral classes of the bundles.

**How the definition helps.** For flat fields the differential product reduces to the cup product of one field’s loop-phase class with the other bundle’s first Chern class (our own). Integrating that product is the torsion linking pairing, with the convention that the connecting map sends loop phases to first Chern classes (our own). Another lift adds a real class, whose product with a torsion class vanishes (our own).

**nLab:** [Cheeger-Simons differential character](https://ncatlab.org/nlab/show/Cheeger-Simons+differential+character). It says: “information beyond the curvature characteristic form which represents the underlying characteristic class in de Rham cohomology”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants](https://doi.org/10.1007/bfb0075216)
- [Michael J. Hopkins and Isadore M. Singer, Quadratic functions in geometry, topology, and M-theory](https://doi.org/10.4310/jdg/1143642908)

### Levels in H⁴(BG; ℤ) make finite-group levels exactly Dijkgraaf–Witten twists

**Remember:** The level of Chern–Simons theory for a compact or finite gauge group G is a degree-four integral cohomology class in H⁴(BG; ℤ) of the classifying space BG.

*True by definition.* MSC 81T45 (Topological field theories in quantum mechanics), 20J06, 55R35. arXiv math-ph, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The level of Chern–Simons theory with compact gauge group G is a class in H⁴(BG; ℤ), the degree-four integral cohomology of the classifying space BG. The same definition applies when G is finite.

**Problem.** For a finite group G, Chern–Simons levels are the same as Dijkgraaf–Witten twists: the Bockstein map gives an isomorphism H³(G; U(1)) ≅ H⁴(BG; ℤ).

**How the definition helps.** The exact sequence ℤ → ℝ → U(1) gives a long exact sequence in cohomology. A finite group has zero real cohomology in positive degrees, so the Bockstein map H³(BG; U(1)) → H⁴(BG; ℤ) is an isomorphism (our own). So one definition of level covers both theories. The work moves into the Lie case, where Chern–Weil theory turns the class into an invariant inner product.

**nLab:** [level (Chern-Simons theory)](https://ncatlab.org/nlab/show/level+%28Chern-Simons+theory%29). It says: “the level is identified with a choice of universal characteristic class, hence an element \[c\] ∈ H⁴(BG, ℤ) in the integral cohomology of the classifying space of G.”

**Sources:**

- [R. Dijkgraaf and E. Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990), 393–429](https://doi.org/10.1007/BF02096988)

### Spin fillings allow odd Chern–Simons levels

**Remember:** A spin filling is a compact spin 4-manifold bounding a spin 3-manifold with extended spin structure, line bundle, and connection, with level-k action ∫ kF ∧ F/2 mod ℤ for c₁-normalized F.

*Rules out counterexamples.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A spin filling of a closed spin three-manifold is a compact spin four-manifold it bounds, with the spin structure, line bundle and connection extended. At integer level k the action integrates kF ∧ F/2 over it modulo integers, with F the curvature normalized to represent the first Chern class.

**Problem.** For a closed spin three-manifold with a circle connection, this action exists and is independent of the spin filling. Allowing arbitrary oriented fillings destroys independence at odd levels.

**How the definition helps.** Two spin fillings glue to a closed spin four-manifold, on which every integral square is even by the Wu formula. So their actions differ by k/2 times an even integer, which is an integer. The quoted bordism calculation guarantees a filling that carries the line bundle. In our own counterexample, adjoining the complex projective plane with its generator line changes the action by k/2.

**nLab:** [abelian Chern-Simons theory](https://ncatlab.org/nlab/show/abelian+Chern-Simons+theory). It says: “the cobordism ring for spin manifolds equipped with complex line bundles is trivial in degree 3”

**Sources:**

- [Robbert Dijkgraaf and Edward Witten, Topological gauge theories and group cohomology, section 5](https://doi.org/10.1007/BF02096988)

### The inertia groupoid gives the simple labels of twisted Dijkgraaf–Witten theory

**Remember:** For ω ∈ H³(G; U(1)), twisted Dijkgraaf–Witten assigns the circle vector bundles on G's inertia groupoid of G-elements and conjugation arrows, twisted by transgressed 2-cocycle τ(ω).

*True by definition. Confidence: medium.* MSC 81T45 (Topological field theories in quantum mechanics), 20C25, 20J06. arXiv math.QA, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Twisted Dijkgraaf–Witten theory with ω ∈ H³(G; U(1)) gives the circle a category of twisted vector bundles on the groupoid of G-bundles on the circle. This is the inertia groupoid: its objects are the elements of G, and conjugation gives its arrows. Transgression turns ω into a 2-cocycle τ(ω) on this groupoid.

**Problem.** The simple objects of the circle category are pairs of a conjugacy class \[g\] and an irreducible τ<sub>g</sub>(ω)-projective representation of the centralizer C<sub>g</sub>. They are also the simple modules of the twisted Drinfeld double D<sup>ω</sup>(G).

**How the definition helps.** The inertia groupoid is equivalent to the disjoint union of the one-object groupoids BC<sub>g</sub> over conjugacy classes. So a twisted vector bundle on it is a twisted representation of each centralizer, with the restricted 2-cocycle (our own). The work moves into Willerton's comparison of this twisted groupoid algebra with the twisted Drinfeld double of Dijkgraaf, Pasquier and Roche.

**nLab:** [transgression in group cohomology](https://ncatlab.org/nlab/show/transgression+in+group+cohomology), [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory). It says: “Since the inertia groupoid of the delooping groupoid is equivalent to a disjoint union over conjugacy classes \[g\] ∈ G<sup>ad</sup>/G of delooping groupoids of centralizer subgroups C<sub>g</sub>, with C<sub>e</sub> = G,”

**Sources:**

- [S. Willerton, The twisted Drinfeld double of a finite group via gerbes and finite groupoids, Algebraic &amp; Geometric Topology 8 (2008), 1419–1457](https://doi.org/10.2140/agt.2008.8.1419)
- [D. S. Freed and F. Quinn, Chern–Simons theory with finite gauge group, Communications in Mathematical Physics 156 (1993), 435–472](https://doi.org/10.1007/BF02096860)

### The pentagon governs tetrahedron moves

**Remember:** In a spherical fusion category over ℂ, the Turaev–Viro tetrahedron weight is a matrix coefficient of the triple-tensor associator, normalized by trace pairings on triangle spaces.

*Makes the theorem clean to state or prove.* MSC 81T45 (Topological field theories in quantum mechanics). arXiv math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Turaev–Viro weight of a tetrahedron is a matrix coefficient of the associator, the map that rebrackets a triple tensor product. The category is spherical fusion over ℂ, with finitely many simple labels, duals and equal left and right traces. Trace pairings on triangle spaces normalize the weights.

**Problem.** Fix the labels and face data on the boundary of a bipyramid in the Turaev–Viro state sum. The two-tetrahedron contraction equals the three-tetrahedron contraction summed over the new edge label with its quantum dimension.

**How the definition helps.** The pentagon identity equates the two ways of rebracketing four tensor factors, and these two routes are the two- and three-tetrahedron contractions (our own). Summing over intermediate labels is matrix multiplication, and the trace pairings give the quantum dimension on the new edge (our own).

**nLab:** [Turaev-Viro model](https://ncatlab.org/nlab/show/Turaev-Viro+model). It says: “is a 3d TQFT construction induced from a spherical category/fusion category C.”

**Sources:**

- [Barrett and Westbury, Invariants of piecewise-linear 3-manifolds](https://doi.org/10.1090/S0002-9947-96-01660-1)

### Unitary surface theories exclude nilpotents

**Remember:** A unitary oriented surface theory gives closed curves finite-dimensional ℂ-Hilbert spaces and surfaces maps whose reversal is adjoint, with pants giving a commutative circle algebra.

*Rules out counterexamples.* MSC 81T45 (Topological field theories in quantum mechanics). arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A unitary oriented surface theory assigns finite-dimensional complex Hilbert spaces to closed curves and linear maps to surfaces, and reversing a surface gives the adjoint. The pair of pants gives the circle space a commutative multiplication, which makes it the circle algebra.

**Problem.** The circle algebra of a unitary oriented surface theory has no nonzero nilpotent element, an element some power of which is zero.

**How the definition helps.** Reversing the pair of pants shows that the adjoint of a multiplication operator is again a multiplication operator (our own). So a nilpotent a gives a nilpotent multiplication operator that is normal, because the algebra is commutative (our own). A normal nilpotent operator is zero by the spectral theorem. Applying it to the unit gives a = 0 (our own).

**nLab:** [unitary functorial field theory](https://ncatlab.org/nlab/show/unitary+functorial+field+theory). It says: “is called "unitary" if it is a dagger functor.”

**Sources:**

- [Zhu, The Hermitian axiom on two-dimensional topological quantum field theories](https://doi.org/10.1063/5.0121440)

### Wu lifts repair half-squares

**Remember:** On a closed oriented 8-manifold, a characteristic lift λ is an integral degree-four class reducing mod 2 to the fourth Wu class, detecting square parity via ∫ x² ≡ ∫ x ∪ λ mod 2.

*Rules out counterexamples.* MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a closed oriented eight-manifold, a characteristic lift λ is an integral degree-four class that reduces modulo two to the fourth Wu class. Then λ detects the parity of squares: ∫ x² ≡ ∫ x ∪ λ modulo two for every integral degree-four class x.

**Problem.** For the seven-dimensional abelian Chern–Simons action, integrating (x² − x ∪ λ)/2 gives the same value modulo integers on compatible fillings. The fillings must glue to a closed oriented eight-manifold carrying the indicated classes and characteristic lift.

**How the definition helps.** The parity rule makes ∫ (x² − x ∪ λ) even on the glued closed manifold, so the two corrected half-integrals differ by an integer. In our own example, a generator on the quaternionic projective plane squares to one, so the uncorrected half-square changes by a half. Constructing an action for fields without chosen fillings takes a separate theorem.

**nLab:** [higher dimensional Chern-Simons theory](https://ncatlab.org/nlab/show/higher+dimensional+Chern-Simons+theory). It says: “the degree-4 Wu class (for k = 1) is refined by the first fractional Pontryagin class”

**Sources:**

- [Michael J. Hopkins and Isadore M. Singer, Quadratic functions in geometry, topology, and M-theory](https://doi.org/10.4310/jdg/1143642908)
- [Samuel Monnier, Topological field theories on manifolds with Wu structures](https://doi.org/10.1142/s0129055x17500155)

### Differential lifts give the Green–Schwarz identity

**Remember:** A twisted differential string structure equates the difference of spin and gauge degree-four classes with connection to the trivial field of a global three-form H of curvature dH.

*True by definition.* MSC 81T50 (Anomalies in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A twisted differential string structure identifies two degree-four fields with connection. One is the difference of the spin and gauge characteristic classes with connection. The other is the trivial field of a global three-form H, whose curvature is dH.

**Problem.** For the heterotic string twist ½p₁ − c₂, a twisted differential string structure gives dH = ½p₁(∇) − c₂(A). The right side uses the normalized Pontryagin and Chern forms of the spin and gauge connections.

**How the definition helps.** Identified fields have equal curvature, which here is the equation dH = ½p₁(∇) − c₂(A). In our own comparison, this recovers the Green–Schwarz equation from a lift that also records integral topology. Constructing the characteristic classes with connection takes separate work.

**Paper or page:** [Bordism for the 2-group symmetries of the heterotic and CHL strings](https://arxiv.org/abs/2304.14764v1). It says: “induces a form H ∈ Ω³(U) such that H and Θ satisfy the twisted Bianchi identity”

**Sources:**

- [Arun Debray, Bordism for the 2-group symmetries of the heterotic and CHL strings](https://doi.org/10.1090/conm/802/16079)
- [Hisham Sati, Urs Schreiber and Jim Stasheff, Twisted differential String and Fivebrane structures](https://doi.org/10.1007/s00220-012-1510-3)

### Flat anomaly lines can change sign

**Remember:** Sign holonomy of a flat real line bundle is its homotopy-invariant loop sign; the Pfaffian real line over gauge fields mod gauge transformations holds the fermion path integral.

*Makes the theorem clean to state or prove.* MSC 81T50 (Anomalies in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The sign holonomy of a flat real line bundle is the sign by which transport around a based loop acts on the base fiber. Flatness makes this sign depend only on the homotopy class of the loop. The Pfaffian line is the real line bundle over gauge fields modulo gauge transformations in which the fermion path integral takes its values.

**Problem.** For one four-dimensional Weyl fermion in the defining SU(2) representation, the flat Pfaffian line has sign holonomy −1 around a gauge loop on the four-sphere. The loop closes by a gauge transformation in the nonidentity component.

**How the definition helps.** Flatness removes the local anomaly but leaves this sign as a global invariant that transport can measure. In our own explanation, the two gauge components match the two homotopy classes of maps from the four-sphere to SU(2). Witten computes the sign from the parity of the spectral crossings along the path.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “the actions of gauge symmetries in the identity component and the disconnected component of the gauge group on a physical state differ by a sign.”

**Sources:**

- [Edward Witten, An SU(2) anomaly](https://doi.org/10.1016/0370-2693(82)90728-6)
- [Xianzhe Dai and Daniel S. Freed, Eta-invariants and determinant lines](https://doi.org/10.1063/1.530747)

### Integral trivializations catch hidden Green–Schwarz obstructions

**Remember:** A geometric Green–Schwarz trivialization writes spin-minus-gauge differential cohomology ½p₁ − c₂ as one global three-form's field, keeping integral class and curvature.

*Rules out counterexamples.* MSC 81T50 (Anomalies in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A geometric Green–Schwarz trivialization writes ½p₁ − c₂, the difference of the spin and gauge characteristic fields, as the field of one global three-form. Here a field is a class in differential cohomology, which has an underlying integral class and a curvature form.

**Problem.** A nonzero finite-order integral class ½p₁ − c₂ obstructs a geometric Green–Schwarz trivialization even when its curvature form is exact.

**How the definition helps.** A field with a nonzero integral class comes from no global three-form, whatever its curvature. Our own example: on L(3,1) × S² with degree-two generators a, b, a line of class a+b plus its inverse has c₂ = −2ab. This class has order three, and the stably trivial tangent bundle has zero spin class, so only this torsion remains.

**nLab:** [differential string structure](https://ncatlab.org/nlab/show/differential+string+structure). It says: “as the homotopy fiber of the difference of differential cocycles”

**Sources:**

- [Hisham Sati, Urs Schreiber and Jim Stasheff, Twisted differential String and Fivebrane structures](https://doi.org/10.1007/s00220-012-1510-3)

### One generator tests global anomalies

**Remember:** For G = (Spin × SU(8))/⟨(−1, −I)⟩, a bordism character is a U(1)-homomorphism from 5D G-bordism, equating closed G-manifolds whose oriented difference bounds a compact G-manifold.

*Makes the theorem clean to state or prove.* MSC 81T50 (Anomalies in quantum field theory), 57R56. arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be the quotient of Spin × SU(8) by the subgroup generated by (−1, −I). A bordism character is a homomorphism to U(1) from five-dimensional G-bordism, where closed G-manifolds are bordant if their oriented difference bounds a compact G-manifold.

**Problem.** Give the Wu manifold SU(3)/SO(3) the G-structure constructed by Debray and Yu. A character of five-dimensional G-bordism is trivial exactly when its value on this manifold is one.

**How the definition helps.** In our own argument, a homomorphism on a cyclic group is trivial exactly when it sends a generator to one. Debray and Yu compute the group as ℤ/2 and identify the indicated Wu manifold as its generator.

**Paper or page:** [What bordism-theoretic anomaly cancellation can do for U](https://arxiv.org/abs/2210.04911v2). It says: “In this group, the anomaly field theory of 4d 𝒩 = 8 supergravity is trivial.”

**Sources:**

- [Arun Debray and Matthew Yu, What Bordism-Theoretic Anomaly Cancellation Can Do for U (2024)](https://link.springer.com/article/10.1007/s00220-024-04937-4)

### Shifted flux allows half periods

**Remember:** In M-theory, the C-field flux is a four-form G on spin spacetime satisfying shifted quantization: \[G\] + λ/2 is integral for the integral spin class λ = p₁/2.

*Rules out counterexamples.* MSC 81T50 (Anomalies in quantum field theory), 81T30. arXiv hep-th, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** In M-theory, the C-field flux is a four-form G on spin spacetime that satisfies a shifted quantization condition. The condition is that the class \[G\] + λ/2 is integral, where λ = p₁/2 is the integral spin characteristic class.

**Problem.** On every closed four-cycle, the C-field flux is integral when λ evaluates evenly and half-integral when it evaluates oddly.

**How the definition helps.** The shift fixes the fractional part of the flux on each cycle to half the value of λ, modulo integers. In our own example, λ is ±1 on the quaternionic projective line in ℍP², so ℍP² × S³ needs half-integral flux through that line. Witten derives the shift from cancellation of the membrane anomaly.

**nLab:** [shifted C-field flux quantization](https://ncatlab.org/nlab/show/shifted+C-field+flux+quantization). It says: “becomes integral after shifted by one quarter of the first Pontryagin class”

**Sources:**

- [Edward Witten, On flux quantization in M-theory and the effective action](https://doi.org/10.1016/s0393-0440(96)00042-3)
- [Michael J. Hopkins and Isadore M. Singer, Quadratic functions in geometry, topology, and M-theory](https://doi.org/10.4310/jdg/1143642908)

### The sewing law reduces filling independence to closed manifolds

**Remember:** For an n-dimensional theory F relative to an invertible (n+1)-theory α, F(M) lies in the line α(M), and a compact filling X with boundary M gives Z<sub>X</sub>(M) = α(X̄)(F(M)).

*True by definition. Confidence: medium.* MSC 81T50 (Anomalies in quantum field theory), 57R56, 58J28. arXiv math-ph, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let α be an invertible (n+1)-dimensional theory, and F an n-dimensional theory relative to it, so F(M) lies in the line α(M). A compact (n+1)-manifold X with boundary M gives the reversed manifold X̄, a bordism from M to the empty set, and so a functional α(X̄) on α(M). The filling turns F(M) into the number Z<sub>X</sub>(M) = α(X̄)(F(M)).

**Problem.** For two fillings X and X′ of M, Z<sub>X</sub>(M)/Z<sub>X</sub>′(M) = α(X′ ∪<sub>M</sub> X̄)/α(X′ ∪<sub>M</sub> X̄′). So if α takes the value 1 on every closed (n+1)-manifold, Z<sub>X</sub>(M) does not depend on the filling.

**How the definition helps.** Since α(M) is a line, the two functionals α(X̄) and α(X̄′) can be compared on any nonzero vector, for example α(X′) instead of F(M) (our own). The sewing law turns each pairing into the value of α on a closed glued manifold (our own). The work moves into constructing α with a sewing law; for fermions this is the Dai–Freed theorem on the exponentiated eta invariant.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “There is also a formulation of both perturbative local and nonperturbative global description of anomaly inflow in terms of Atiyah, Patodi, and Singer eta invariant in one higher dimension.”

**Sources:**

- [Xianzhe Dai and Daniel S. Freed, η-invariants and determinant lines, Journal of Mathematical Physics 35 (1994) 5155–5194](https://doi.org/10.1063/1.530747)
- [Edward Witten and Kazuya Yonekura, Anomaly inflow and the η-invariant, Memorial Volume for Shoucheng Zhang (2021) 283–352](https://doi.org/10.1142/9789811231711_0014)

### The Wess–Zumino consistency condition is the Lie algebra cocycle condition

**Remember:** The anomaly A(X) = X̂W of an effective action W on connections is its change along the bracket-preserving gauge vector field X̂.

*True by definition.* MSC 81T50 (Anomalies in quantum field theory), 17B56, 81T70. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let the gauge Lie algebra 𝔤 act on the space 𝒜 of connections by vector fields X ↦ X̂, with signs chosen to preserve brackets. If W is the effective action, a function on 𝒜, its anomaly is A(X) = X̂W, the change of W under the infinitesimal gauge transformation X.

**Problem.** The anomaly A is a Lie algebra one-cocycle of 𝔤 with values in functions on 𝒜: X̂A(Y) − ŶA(X) = A(\[X, Y\]) for all X and Y in 𝔤. A local counterterm F added to W changes A by the coboundary of F.

**How the definition helps.** A is the coboundary of the zero-cochain W, and the coboundary of a coboundary is zero (our own). Concretely, X̂ŶW − ŶX̂W = \[X̂, Ŷ\]W, and this is A(\[X, Y\]) because X ↦ X̂ preserves brackets (our own). W itself is not local, so A can still be nonzero in the cohomology of local cochains, the degree-one BRST cohomology of the nLab (our own). The work moves into computing this class, by descent from the anomaly polynomial (our own).

**nLab:** [quantum anomaly](https://ncatlab.org/nlab/show/quantum+anomaly). It says: “The fact that the anomaly sits in degree-1 BRST cohomology corresponds to the consistency condition”

**Sources:**

- [Julius Wess and Bruno Zumino, Consequences of anomalous Ward identities, Physics Letters B 37 (1971) 95–97](https://doi.org/10.1016/0370-2693(71)90582-X)

### Twisted spin lifts test brane anomalies

**Remember:** A topological B-twisted spinᶜ structure on an oriented brane M identifies the spinᶜ-obstruction gerbe of TM with the restricted B-field gerbe.

*Rules out counterexamples.* MSC 81T50 (Anomalies in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On an oriented brane M, a topological B-twisted spinᶜ structure identifies the gerbe obstructing a spinᶜ lift of TM with the restricted B-field gerbe. The first gerbe has class W₃, the integral Bockstein of w₂(TM).

**Problem.** An oriented brane M admits a topological B-twisted spinᶜ structure exactly when W₃ plus the restricted integral B-field class vanishes. This is the topological Freed–Witten anomaly test for a single boundary gauge line.

**How the definition helps.** Two gerbes can be identified exactly when their integral degree-three classes agree, and these are W₃ and the restricted B-field class. Since 2W₃ = 0, agreement of the two classes is the same as W₃ plus the B-field class vanishing. In our own example, the Wu manifold SU(3)/SO(3) has nonzero W₃ and fails the test with zero B-field. Freed and Witten identify this obstruction with the open-string anomaly.

**nLab:** [twisted spinᶜ structure](https://ncatlab.org/nlab/show/twisted+spin%E1%B6%9C+structure). It says: “Twisted spinᶜ-structures appear similarly as the conditions for the analogous quantum anomaly cancellation, but now of the open type II superstring ending on a D-brane.”

**Sources:**

- [Daniel S. Freed and Edward Witten, Anomalies in string theory with D-branes](https://doi.org/10.4310/ajm.1999.v3.n4.a6)

### Two cancellations of the same anomaly differ by an invertible theory

**Remember:** A topological anomaly theory for n-dimensional theories is a spectrum map α: MTH → Σⁿ⁺¹ I\_ℂˣ, and a cancellation is a homotopy from α to the constant map.

*True by definition.* MSC 81T50 (Anomalies in quantum field theory), 55P42, 57R56. arXiv math-ph, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In the Freed–Hopkins model, a topological anomaly theory for n-dimensional theories is a map of spectra α: MTH → Σⁿ⁺¹ I\_ℂˣ. Here MTH is the bordism spectrum for the structure H, and I\_ℂˣ is the spectrum with \[X, Σᵏ I\_ℂˣ\] = Hom(πₖX, ℂˣ). A cancellation, or trivialization, of α is a homotopy from α to the constant map.

**Problem.** If α has a trivialization, the homotopy classes of trivializations form a torsor for \[MTH, Σⁿ I\_ℂˣ\] = Hom(Ωᴴₙ, ℂˣ). So two cancellations of the same anomaly differ by stacking with an n-dimensional invertible theory, given by a bordism character.

**How the definition helps.** Homotopy classes of paths from α to 0 in the mapping space form a torsor under its loops at 0, and the loop spectrum of Σⁿ⁺¹ I\_ℂˣ is Σⁿ I\_ℂˣ (our own). The defining property of I\_ℂˣ then gives the characters (our own). The work moves into the model itself: the theorem that topological invertible theories are such maps of spectra.

**nLab:** [invertible field theory](https://ncatlab.org/nlab/show/invertible+field+theory). It says: “The proposal to understand quantum anomalies of lower-dimensional non-invertible (and possibly non-topological) quantum field theories as invertible topological field theories”

**Sources:**

- [Daniel S. Freed, Anomalies and invertible field theories, Proceedings of Symposia in Pure Mathematics 88 (2014) 25–45](https://doi.org/10.1090/pspum/088/01462)
- [Daniel S. Freed and Michael J. Hopkins, Reflection positivity and invertible topological phases, Geometry &amp; Topology 25 (2021) 1165–1330](https://doi.org/10.2140/gt.2021.25.1165)

### Equivariant parameters give the Coulomb branch a map with commuting coordinates

**Remember:** The Coulomb branch is the spectrum of a G(𝒪)-equivariant Borel–Moore homology ring A, where H\*<sub>G</sub>(pt) = ℂ\[𝔱\]<sup>W</sup> sits inside A and gives a map to 𝔱/W.

*True by definition. Confidence: medium.* MSC 81T60 (Supersymmetric field theories in quantum mechanics), 55N91, 53D17. arXiv math.RT, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Coulomb branch of Braverman, Finkelberg and Nakajima is the spectrum of a ring A of G(𝒪)-equivariant Borel–Moore homology, and a quantization A\_ħ gives A a Poisson bracket (our own). The equivariant cohomology of a point, H\*<sub>G</sub>(pt) = ℂ\[𝔱\]<sup>W</sup> for the Cartan subalgebra 𝔱 and Weyl group W, sits inside A and inside A\_ħ. This inclusion gives a map from the Coulomb branch to 𝔱/W.

**Problem.** The coordinate functions of the map from the Coulomb branch to 𝔱/W Poisson-commute. With the dimension count dim = 2 rank G, the map is an integrable system.

**How the definition helps.** ℂ\[𝔱\]<sup>W</sup> is a commutative subalgebra of the quantized algebra A\_ħ, so the Poisson bracket of two of its elements is zero (our own). The work moves into the dimension (our own summary). Localization to the torus shows that the Coulomb branch is birational to (𝔱 × T∨)/W, of dimension 2 rank G.

**nLab:** [Coulomb branch](https://ncatlab.org/nlab/show/Coulomb+branch). It says: “the Coulomb branch is defined as the spectrum of the ring given by equivariant Borel-Moore homology H<sub>•</sub><sup>G\_𝒪</sup>(ℛ) with convolution product.”

**Sources:**

- [A. Braverman, M. Finkelberg, H. Nakajima, Towards a mathematical definition of Coulomb branches of 3-dimensional N = 4 gauge theories, II, Adv. Theor. Math. Phys. 22 (2018) 1071–1147](https://doi.org/10.4310/ATMP.2018.v22.n5.a1)

### The homology definition makes the pure torus Coulomb branch T\*T∨

**Remember:** For complex reductive G and matter N, the Coulomb branch is the spectrum of G(𝒪)-equivariant Borel–Moore homology of triples ℛ under convolution.

*True by definition.* MSC 81T60 (Supersymmetric field theories in quantum mechanics), 55N91, 22E67. arXiv math.RT, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a complex reductive group and N a representation, called the matter. Braverman, Finkelberg and Nakajima define the Coulomb branch as the spectrum of the G(𝒪)-equivariant Borel–Moore homology of a space ℛ of triples, with convolution product. For N = 0, ℛ is the affine Grassmannian of G.

**Problem.** For a complex torus T and no matter, the Coulomb branch is 𝔱 × T∨, the cotangent bundle of the dual torus.

**How the definition helps.** The reduced affine Grassmannian of T is the discrete lattice X\_\*(T), and each point contributes H<sub>T</sub>(pt) = ℂ\[𝔱\] (our own). Convolution adds lattice points, so the ring is ℂ\[𝔱\] ⊗ ℂ\[X\_\*(T)\], and ℂ\[X\_\*(T)\] is the coordinate ring of the dual torus T∨ (our own). For nonabelian G with matter the work returns: Euler classes of the matter enter the products, and one needs commutativity and finite generation (our own).

**nLab:** [Coulomb branch](https://ncatlab.org/nlab/show/Coulomb+branch). It says: “If N=0, this gives the Bezrukavnikov-Finkelberg-Mirkovic (BFM) space for the Langlands dual ᴸG.”

**Sources:**

- [A. Braverman, M. Finkelberg, H. Nakajima, Towards a mathematical definition of Coulomb branches of 3-dimensional N = 4 gauge theories, II, Adv. Theor. Math. Phys. 22 (2018) 1071–1147](https://doi.org/10.4310/ATMP.2018.v22.n5.a1)

### The super semigroup structure forces (1\|1) partition functions to be constant integers

**Remember:** A (1\|1) Euclidean field theory assigns operators on a ℤ/2-graded space to super intervals (t,θ) multiplying by (t + t′ + θθ′, θ + θ′), and Z(t) is its circle supertrace.

*True by definition. Confidence: medium.* MSC 81T60 (Supersymmetric field theories in quantum mechanics), 58J20, 58A50. arXiv math-ph, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A (1\|1)-dimensional Euclidean field theory assigns an operator E(I<sub>t,θ</sub>) on a ℤ/2-graded space to each super interval, with length t &gt; 0 and odd parameter θ. Gluing makes super intervals a super semigroup with product (t,θ)(t′,θ′) = (t + t′ + θθ′, θ + θ′). The partition function Z(t) is the value on the circle of length t, a supertrace.

**Problem.** In a (1\|1)-dimensional Euclidean field theory, E(I<sub>t,θ</sub>) = exp(−tD² + θD) for one odd operator D. If exp(−tD²) is trace class, then Z(t) = str exp(−tD²) does not depend on t and is an integer; for a spin manifold M it is Â(M).

**How the definition helps.** The product rule says that the odd generator squares to the even one. So the generator in the t direction is −D² for an odd operator D (our own). On each nonzero eigenspace of D², D swaps the even and odd parts isomorphically, so they cancel in the supertrace and leave the index of D. The work moves into the analytic conditions and, for a spin manifold, into the Atiyah–Singer index theorem.

**nLab:** [(1\|1)-dimensional Euclidean field theories and K-theory](https://ncatlab.org/nlab/show/%281%7C1%29-dimensional+Euclidean+field+theories+and+K-theory). It says: “So due to supersymmetry, the partition function has two very special properties: it is constant -- in that it does not depend on t, it takes integer values”

**Sources:**

- [Henning Hohnhold, Stephan Stolz and Peter Teichner, From minimal geodesics to supersymmetric field theories, CRM Proceedings and Lecture Notes 50 (2010) 207–274](https://doi.org/10.1090/crmp/050/20)

### Torus partition functions ignore the choice of lattice basis by definition

**Remember:** A (2\|1)-dimensional Euclidean field theory is a smooth symmetric monoidal functor on (2\|1) Euclidean bordisms whose partition function Z(τ) evaluates it on ℂ/(ℤ + ℤτ).

*True by definition. Confidence: medium.* MSC 81T60 (Supersymmetric field theories in quantum mechanics), 11F11, 55N34. arXiv math.AT, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Stolz and Teichner define a (2\|1)-dimensional Euclidean field theory as a smooth symmetric monoidal functor from bordisms of (2\|1)-dimensional Euclidean supermanifolds to topological vector spaces. Its partition function Z(τ) is its value on the flat torus ℂ/(ℤ + ℤτ), a closed bordism. So Z is a function on tori up to isometry.

**Problem.** The partition function of a (2\|1)-dimensional Euclidean field theory of degree zero is an integral weakly holomorphic modular function: SL₂(ℤ)-invariant, holomorphic in τ, with integer q-coefficients. Every such function arises this way (Stolz–Teichner).

**How the definition helps.** For A in SL₂(ℤ), the lattices of τ and Aτ differ only by a change of basis and a complex scale factor (our own). So the definition gives invariance under change of basis for free. The rest is analytic (our own summary): supersymmetry removes the dependence on scale and makes Z holomorphic. The structure of the space of states makes the coefficients integers.

**nLab:** [(2\|1)-dimensional Euclidean field theories and tmf](https://ncatlab.org/nlab/show/%282%7C1%29-dimensional+Euclidean+field+theories+and+tmf). It says: “There is a precise definition of (2\|1)-EFTs E such that the partition function Z<sub>E</sub> is an integral modular function”

**Sources:**

- [Stephan Stolz and Peter Teichner, Supersymmetric field theories and generalized cohomology, in Mathematical Foundations of Quantum Field Theory and Perturbative String Theory, Proc. Sympos. Pure Math. 83 (2011) 279–340](https://doi.org/10.1090/pspum/083/2742432)

### AKSZ actions solve the master equation because their differential squares to zero

**Remember:** For closed oriented (n+1)-manifold Σ and degree-n symplectic X with Q² = 0, the AKSZ action on Maps(T\[1\]Σ, X) is a Hamiltonian for d\_Σ + Q under transgressed ω.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 58A50, 81T45. arXiv math-ph, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let Σ be a closed oriented (n+1)-manifold and X a graded manifold with a symplectic form ω of degree n and a homological vector field Q, one with Q² = 0, that preserves ω. The AKSZ field space is the graded mapping space Maps(T\[1\]Σ, X). Transgressing ω gives it a symplectic form of degree −1, and the AKSZ action S is a Hamiltonian for the vector field d\_Σ + Q.

**Problem.** The AKSZ action satisfies the classical master equation {S, S} = 0, so it defines a classical BV theory.

**How the definition helps.** The bracket {S, S} is a Hamiltonian for the square of d\_Σ + Q, and that square vanishes because d\_Σ² = 0, Q² = 0 and the two act on different factors. A Hamiltonian of the zero vector field is locally constant, and {S, S} has degree 1, so it is zero (our own). The work moves into building the symplectic form on mapping space and showing that d\_Σ + Q is Hamiltonian, which uses that Σ is closed and that the degrees match.

**nLab:** [AKSZ sigma-model](https://ncatlab.org/nlab/show/AKSZ+sigma-model). It says: “One nice aspect of this construction is that it follows immediately that the full Hamiltonian S on mapping space satisfies {S, S} = 0.”

**Sources:**

- [M. Alexandrov, M. Kontsevich, A. Schwarz and O. Zaboronsky, The geometry of the master equation and topological quantum field theory, Int. J. Mod. Phys. A 12 (1997) 1405–1429](https://doi.org/10.1142/S0217751X97001031)

### As a derived critical locus, the classical BV complex carries its antibracket

**Remember:** The classical BV complex for S on X is the algebra of polyvector fields in degrees −k with differential contracting dS, matching T\*\[−1\]X with {S, −}.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 53D17, 14A30. arXiv math-ph, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a function S on a smooth manifold X, the classical BV complex is the algebra of polyvector fields, with k-vector fields in degree −k and differential contraction with dS. These are the functions on the derived critical locus of S, which is the shifted cotangent bundle T\*\[−1\]X with differential {S, −}.

**Problem.** The Schouten bracket makes the classical BV complex a differential graded Poisson 0-algebra. The differential squares to zero and is a derivation of both the product and the bracket.

**How the definition helps.** Contraction with dS equals, up to sign, the Schouten bracket with the function S. So the Jacobi identity of the Schouten bracket makes it a derivation of the bracket, and its square is the bracket with {S, S}, which is zero because the bracket of two functions vanishes (our own). The general version, that a (−1)-shifted symplectic structure induces such a bracket, is the work of Pantev, Toën, Vaquié, Vezzosi and Calaque.

**nLab:** [BV-BRST formalism](https://ncatlab.org/nlab/show/BV-BRST+formalism). It says: “A classical BV complex is a cochain complex equipped with the structure of a Poisson 0-algebra.”

**Sources:** none listed.

### Boundary obstructions live in degree two

**Remember:** For degree-one charge S with {S,S} = 0 and Q = {S, ·}, degree-two local cohomology is Q-closed degree-two local boundary functionals modulo Q of degree-one ones.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods), 81T50. arXiv math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let S be the degree-one charge of an exact degree-zero boundary symplectic structure, with {S,S} = 0, and let Q = {S, ·}. Degree-two local cohomology is the degree-two local boundary functionals killed by Q, modulo Q of degree-one ones.

**Problem.** At each order in perturbative quantization of this boundary charge, the obstruction defines a degree-two local cohomology class. The charge extends through that order exactly when this class vanishes.

**How the definition helps.** The obstruction is the first uncancelled coefficient of the square of the quantum charge, so it has degree two (our own). The graded Jacobi identity makes it Q-closed, and a local correction changes it by a Q-exact term (our own). The boundary quantization theorem supplies the local obstruction complex (our own).

**Paper or page:** [On Quantum Obstruction Spaces and Higher Codimension Gauge Theories](https://arxiv.org/abs/2008.08477v3). It says: “The obstruction space for quantization on the underlying boundary BFV manifold”

**Sources:**

- [Nima Moshayedi, On Quantum Obstruction Spaces and Higher Codimension Gauge Theories](https://arxiv.org/abs/2008.08477v3)

### BRST cohomology detects quantum obstructions

**Remember:** For degree-zero Batalin–Vilkovisky action S with {S,S} = 0 and Q = {S, ·}, degree-one BRST cohomology is Q-closed degree-one local functionals modulo Q of degree-zero ones.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods), 81T50. arXiv math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let S be a degree-zero classical Batalin–Vilkovisky action with {S,S} = 0 for the odd Poisson bracket, and let Q = {S, ·}. Degree-one BRST cohomology is the degree-one local functionals killed by Q, modulo Q of degree-zero ones.

**Problem.** In perturbative Batalin–Vilkovisky quantization, an order-by-order local obstruction lies in degree-one BRST cohomology. A zero class lets a local counterterm remove the obstruction at that order.

**How the definition helps.** A counterterm changes the obstruction by a Q-exact term, so the obstruction is removable exactly when its class is zero (our own). The work is to prove that the obstruction is Q-closed and local (our own).

**Paper or page:** [On Quantum Obstruction Spaces and Higher Codimension Gauge Theories](https://arxiv.org/abs/2008.08477v3). It says: “The obstruction space for a BV theory to be quantizable is given by”

**Sources:**

- [Nima Moshayedi, On Quantum Obstruction Spaces and Higher Codimension Gauge Theories](https://arxiv.org/abs/2008.08477v3)

### Closed half-densities permit gauge changes

**Remember:** A half-density σ scales by the square root of volume change to integrate over oriented Lagrangians, and is closed when Δσ = 0.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A half-density σ is closed when Δσ = 0, where Δ is the canonical operator that sums mixed derivatives in standard paired coordinates. A half-density scales by the square root of the volume change. So it integrates over each oriented Lagrangian, a submanifold equal to its own orthogonal complement for the odd symplectic form.

**Problem.** The integral of a closed half-density stays constant along a smooth Hamiltonian deformation of a compact oriented Lagrangian without boundary. A Hamiltonian deformation moves the surface by the vector field of a generating function.

**How the definition helps.** For closed σ, a Hamiltonian move of the Lagrangian changes the integrand by a Δ-exact term, whose integral vanishes by the Batalin–Vilkovisky Stokes theorem (our own). This uses the identity that Hamiltonian differentiation is the graded commutator of Δ with multiplication by the generator, up to sign (our own).

**Paper or page:** [The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2). It says: “If Δσ = 0 and ℒₜ is a smooth family of Lagrangian submanifolds of ℳ”

**Sources:**

- [Alberto S. Cattaneo, The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2)

### Cumulants make derived morphisms compose

**Remember:** A degree-zero unital chain map of derived BV algebras over formal power series in t is a morphism when each partition-defined n-input cumulant has factor tⁿ⁻¹.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math.QA, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take a degree-zero unital linear map, commuting with the differentials, between derived Batalin–Vilkovisky algebras over formal power series in t over a characteristic-zero field. Its cumulants are defined recursively: its value on each product is the sum over partitions of the inputs of graded-signed products of block cumulants. The map is a morphism when its n-input cumulant is divisible by tⁿ⁻¹ for every n ≥ 1.

**Problem.** The composite of two derived Batalin–Vilkovisky morphisms is again such a morphism.

**How the definition helps.** Under composition the t-exponents add up to n − 1 (our own). A partition into k blocks has inner exponents totaling n − k and outer exponent k − 1 (our own). The partition formula for the cumulants of a composite supplies the substantive identity (our own).

**Paper or page:** [Cumulants, Koszul brackets and homological perturbation theory for commutative BV∞ and IBL∞ algebras](https://arxiv.org/abs/2012.14812v1). It says: “the composition gf: A\[\[t\]\] → C\[\[t\]\] is a morphism of derived BV algebras.”

**Sources:**

- [Ruggero Bandiera, Cumulants, Koszul brackets and homological perturbation theory for commutative BV∞ and IBL∞ algebras](https://arxiv.org/abs/2012.14812v1)

### Disk insertions give commutative multiplication

**Remember:** A locally constant unital prefactorization algebra maps disjoint open inclusions to coherent multilinear maps that are isomorphisms from disks into disks or the plane.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A unital prefactorization algebra gives each open set a vector space, and each finite disjoint family of opens inside a larger one a multilinear map. These maps respect identities, permutations, nesting and empty families. It is locally constant when the map for each inclusion of a disk into a disk, or into the plane, is an isomorphism.

**Problem.** The plane value of a locally constant prefactorization algebra in complex vector spaces is a unital commutative algebra.

**How the definition helps.** Transporting two plane values into disjoint disks and inserting them into the plane gives a product, independent of placement by local constancy (our own). So the disks can swap places, giving commutativity, while three-disk insertions give associativity and the empty insertion gives the unit (our own).

**Paper or page:** [A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2). It says: “the linear space F(ℂ) has the structure of commutative algebra as follows”

**Sources:**

- [Yusuke Nishinaka, A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2)

### Exact half-densities integrate to zero

**Remember:** An exact half-density on an odd symplectic manifold is σ = Δτ, where Δ sums mixed even–odd Darboux derivatives and half-densities integrate on Lagrangians.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On an odd symplectic manifold, a half-density σ is exact if σ = Δτ, where Δ sums mixed even–odd derivatives in paired Darboux coordinates. A half-density scales by the square root of the Berezinian, so it gives an integration density on each oriented Lagrangian.

**Problem.** Let L be an oriented Lagrangian without boundary in an odd symplectic manifold. If τ has compact support meeting L in a compact set, the integral of Δτ over L vanishes.

**How the definition helps.** In coordinates adapted to L, Δτ restricts to a sum of compactly supported total derivatives, so integration by parts makes its integral vanish (our own). Passing from these local integrals to the intrinsic statement gives the Batalin–Vilkovisky Stokes theorem (our own).

**Paper or page:** [The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2). It says: “If σ = Δτ for some τ, then ∫ℒ σ = 0”

**Sources:**

- [Alberto S. Cattaneo, The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2)

### Exact shifts preserve master actions

**Remember:** An exact shift changes an even action S satisfying ΔW = 0 for W = exp(iS/ħ) and odd Δ² = 0 by δS = W⁻¹Δ(FW) for odd F.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The quantum master equation for an even action S is ΔW = 0, where W = exp(iS/ħ) is the weight. Here Δ is an odd operator with Δ² = 0. An exact shift changes S by δS = W⁻¹Δ(FW) for an odd F, with an overall scalar absorbed into F.

**Problem.** If ΔW = 0, replacing S by S + εδS, with δS an exact shift, preserves the quantum master equation modulo ε².

**How the definition helps.** To first order the shift adds a multiple of Δ(FW) to W, and Δ² = 0 makes Δ of that term zero (our own). Constructing Δ on functionals and proving Δ² = 0 is separate work (our own).

**Paper or page:** [The geometry of variations in Batalin-Vilkovisky formalism](https://arxiv.org/abs/1312.1262v1). It says: “the infinitesimal shift of the functional”

**Sources:**

- [Arthemy V. Kiselev, The geometry of variations in Batalin-Vilkovisky formalism](https://arxiv.org/abs/1312.1262v1)

### Factorization algebras localize quantum defects

**Remember:** A defect along D in M is a factorization algebra on M, combining disjoint opens and gluing on finite-subset covers, isomorphic to the original algebra on M ∖ D.

*Makes the theorem clean to state or prove.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A defect along D in M is a factorization algebra on M with an isomorphism to the original algebra on M ∖ D. Such an algebra combines observables from disjoint opens and glues over covers that contain each finite subset in one member.

**Problem.** Consider a classical Batalin–Vilkovisky theory that locally uses differential forms with the exterior derivative in the directions normal to D. If its local boundary condition admits Batalin–Vilkovisky quantization, the resulting quantum observables form a defect along D.

**How the definition helps.** The definition packages agreement of all observable operations away from D into one restriction isomorphism (our own). Constructing the algebra from a quantized boundary condition and proving that its observables glue are the substantive steps (our own).

**Paper or page:** [Defects via Factorization Algebras](https://arxiv.org/abs/2208.01730v1). It says: “the quantum bulk-boundary system determines a factorization algebra”

**Sources:**

- [Ivan Contreras, Chris Elliott, Owen Gwilliam, Defects via Factorization Algebras](https://arxiv.org/abs/2208.01730v1)

### Fiber integrals preserve master solutions

**Remember:** On odd symplectic X × Y, the fiber integral integrates a half-density’s Y factor over an oriented Lagrangian L in Y, while a linear master solution satisfies Δσ = 0.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a product X × Y of odd symplectic manifolds, the fiber integral integrates a half-density’s Y factor over an oriented Lagrangian L in Y. A solution of the linear master equation is a half-density σ with Δσ = 0. Here Δ sums mixed even–odd derivatives in paired Darboux coordinates, so on the product it splits as Δ<sub>X</sub> + Δ<sub>Y</sub> (our own).

**Problem.** Let L be compact and without boundary. Integrating a smooth solution over L gives a half-density on X that solves the linear master equation there.

**How the definition helps.** Δ<sub>X</sub> passes through the integral over L, and the integral of the Δ<sub>Y</sub> term vanishes by the Batalin–Vilkovisky Stokes theorem (our own). So the fiber integral of Δσ is Δ<sub>X</sub> of the fiber integral, and solutions go to solutions (our own).

**Paper or page:** [BV Quantization](https://arxiv.org/abs/2307.07761v1). It says: “The BV fiber integral descends to a map”

**Sources:**

- [Alberto S. Cattaneo, Pavel Mnev, Michele Schiavina, BV Quantization](https://arxiv.org/abs/2307.07761v1)

### Finite subsets determine factorization gluing

**Remember:** A Weiss cover of U contains every finite subset in one member, and a vector-space factorization algebra combines disjoint opens and glues across Weiss covers.

*Rules out counterexamples.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A Weiss cover of U is a cover in which each finite subset of U lies in a single member. A vector-space factorization algebra F combines inputs from disjoint opens and glues across Weiss covers. Gluing takes the direct sum of the cover values and identifies images from pairwise overlaps.

**Problem.** Let B be an open basis whose members inside each open U form a Weiss cover of U. Then F(U) is the colimit of the values F(V) over those members V, which identifies each vector with its images under inclusions.

**How the definition helps.** The basis members inside U form a Weiss cover, so gluing over it and the cosheaf basis theorem compute F(U) as their colimit (our own). An ordinary cover would fail: two disjoint intervals cover their union but miss configurations with one point in each (our own).

**Paper or page:** [A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2). It says: “the family B(U) is a Weiss cover of U.”

**Sources:**

- [Yusuke Nishinaka, A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2)

### Half-densities give a square-zero Laplacian

**Remember:** The canonical Batalin–Vilkovisky operator Δ acts on half-densities by summing mixed derivatives ∂²/∂xᵢ∂θᵢ in paired even–odd coordinates xᵢ and θᵢ.

*Rules out counterexamples.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The canonical Batalin–Vilkovisky operator Δ acts on half-densities, which scale by the square root of the volume change. Take local coordinates pairing each even xᵢ with an odd θᵢ in the standard odd symplectic form. There Δ applies the sum of the mixed derivatives ∂²/∂xᵢ∂θᵢ to the coefficient of the half-density.

**Problem.** The canonical Batalin–Vilkovisky operator squares to zero on half-densities.

**How the definition helps.** The odd derivatives ∂/∂θᵢ anticommute and square to zero, so the square of the mixed sum vanishes (our own). The coordinate-independence theorem makes this a global operator on half-densities. Our own counterexample: on functions with volume exp(x₁θ₁θ₂) times the coordinate volume, half the Hamiltonian divergence squares to a nonzero multiple of ∂/∂x₂.

**Paper or page:** [The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2). It says: “There is a canonical BV operator Δ acting on half-densities”

**Sources:**

- [Alberto S. Cattaneo, The canonical BV Laplacian on half-densities](https://arxiv.org/abs/2212.00451v2)

### Logarithms leave only connected graphs

**Remember:** For a stable quantum master interaction m with 2g − 2 + n &gt; 0 at each vertex, the transferred interaction via Gaussian integration ⟨·⟩ is ħ log ⟨exp(m/ħ)⟩.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods). arXiv math.QA, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Fix a finite-dimensional Batalin–Vilkovisky complex with a contraction onto homology, and let ⟨·⟩ be normalized formal Gaussian integration over the complementary variables. For a stable quantum master interaction m, the transferred interaction is ħ log ⟨exp(m/ħ)⟩. Stable means each genus-g vertex with n ends has 2g − 2 + n &gt; 0.

**Problem.** The transferred interaction equals the sum over connected stable graphs G of the Gaussian contraction for G divided by the order of its automorphism group.

**How the definition helps.** The integral ⟨exp(m/ħ)⟩ is a sum over all stable graphs, and its logarithm keeps only the connected ones (our own). Contraction weights multiply over components, and the exponential formula leaves each connected graph with its own symmetry factor (our own). The formal integration theorem supplies the individual graph weights (our own).

**Paper or page:** [Homotopy transfer for L-infinity structures and the BV-formalism](https://arxiv.org/abs/2408.12461v1). It says: “the combinatorial sum over connected stable graphs”

**Sources:**

- [James Maunder, Homotopy transfer for L-infinity structures and the BV-formalism](https://arxiv.org/abs/2408.12461v1)

### The Beilinson–Drinfeld relation makes the bracket null-homotopic once ħ is inverted

**Remember:** A Beilinson–Drinfeld algebra over ℝ\[\[ħ\]\] has a differential Δ and degree-one Poisson bracket satisfying Δ(ab) = (Δa)b + (−1)<sup>\|a\|</sup>aΔb + ħ{a,b}.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 17B63. arXiv math-ph, math.QA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Beilinson–Drinfeld algebra is a graded commutative algebra over ℝ\[\[ħ\]\] with a differential Δ and a Poisson bracket {−,−} of degree one. They satisfy Δ(ab) = (Δa)b + (−1)<sup>\|a\|</sup>aΔb + ħ{a,b}. Costello and Gwilliam use these algebras for quantum observables in the Batalin–Vilkovisky formalism.

**Problem.** After ħ is inverted, the bracket is chain homotopic to zero as a map A ⊗ A → A. So the bracket of any two Δ-closed elements is Δ-exact: ħ{a,b} = Δ(ab).

**How the definition helps.** The defining relation says that ħ{−,−} is the commutator of Δ with the multiplication map m. A commutator with the differential is null-homotopic, here with homotopy m/ħ (our own). At ħ = 0 this homotopy disappears, so the classical limit keeps a genuine shifted Poisson bracket. The work moves into the quantization itself: building a Beilinson–Drinfeld algebra with a given classical limit.

**nLab:** [Beilinson-Drinfeld algebra](https://ncatlab.org/nlab/show/Beilinson-Drinfeld+algebra). It says: “Accordingly, in the context of BD-algebra then for ħ ≠ 0 the bracket is actually trivial up to homotopy.”

**Sources:**

- [Kevin Costello, Owen Gwilliam, Factorization Algebras in Quantum Field Theory, Volume 2, Cambridge University Press (2021)](https://doi.org/10.1017/9781316678664)

### The master action gives a differential

**Remember:** Given a degree-one odd Poisson bracket and degree-zero action S satisfying the master equation {S,S} = 0, the Batalin–Vilkovisky differential is df = {S,f}.

*True by definition.* MSC 81T70 (Quantization in field theory; cohomological methods), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Take a real or complex graded algebra of classical observables with a degree-one odd Poisson bracket, and a degree-zero action S with {S,S} = 0. The Batalin–Vilkovisky differential d sends each observable f to df = {S,f}, and {S,S} = 0 is called the master equation.

**Problem.** The Batalin–Vilkovisky differential squares to zero on the graded algebra of classical observables.

**How the definition helps.** The graded Jacobi identity gives d²f = {{S,S},f}/2, which vanishes by the master equation (our own). So one identity for the action replaces a check on each observable (our own).

**nLab:** [quantum master equation](https://ncatlab.org/nlab/show/quantum+master+equation). It says: “the classical master equation expresses the nilpotency of the BV-differential before quantization”

**Sources:**

- [Igor Batalin and Grigori Vilkovisky, Gauge algebra and quantization (1981)](https://doi.org/10.1016/0370-2693(81)90205-7)
