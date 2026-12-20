### The Born rule makes unitary maps preserve total probability

**Remember:** Pure states are unit vectors with probabilities \|⟨φ, ψ⟩\|², so unitaries conserve total probability.

*True by definition.* Rank \#648. MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81P15. arXiv quant-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pure quantum state is a unit vector ψ in a complex Hilbert space. Under the Born rule, measuring in an orthonormal basis {e<sub>k</sub>} yields outcome k with probability \|⟨e<sub>k</sub>, ψ⟩\|².

**Problem.** Any unitary evolution U preserves total measurement probability and leaves transition probabilities \|⟨φ, ψ⟩\|² unchanged.

**How the definition helps.** Unitary operators preserve inner products and norms by definition, so ∑<sub>k</sub> \|⟨e<sub>k</sub>, Uψ⟩\|² = ‖Uψ‖² = ‖ψ‖² = 1 immediately (our own). The hard physics moves into identifying the right Hilbert space and Hamiltonian generating U.

**Wikipedia:** [Born rule](https://en.wikipedia.org/wiki/Born_rule). It says: “The Born rule is a postulate of quantum mechanics that gives the probability that a measurement of a quantum system will yield a given result.”

**Sources:**

- Max Born, Zur Quantenmechanik der Stoßvorgänge, Zeitschrift für Physik 37 (1926), 863–867
- John von Neumann, Mathematical Foundations of Quantum Mechanics (1932)

### Unitary evolution forbids cloning non-orthogonal quantum states

**Remember:** A unitary cloner preserves overlaps, forcing ⟨ψ, φ⟩ = ⟨ψ, φ⟩², so only equal or orthogonal states copy.

*True by definition.* Rank \#1043. MSC 81P50 (Quantum state estimation, approximate cloning), 81P45. arXiv quant-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A quantum cloner is a unitary operator U mapping \|ψ⟩ ⊗ \|e⟩ to \|ψ⟩ ⊗ \|ψ⟩ for every state \|ψ⟩ in a target set, using a fixed blank ancilla \|e⟩.

**Problem.** No unitary operator can clone two distinct non-orthogonal pure states.

**How the definition helps.** Taking the inner product of U(\|ψ⟩ ⊗ \|e⟩) and U(\|φ⟩ ⊗ \|e⟩) gives ⟨ψ, φ⟩ = ⟨ψ, φ⟩² because U is unitary (our own). That equation forces ⟨ψ, φ⟩ to be 0 or 1, ruling out copying any non-orthogonal pair.

**Wikipedia:** [No-cloning theorem](https://en.wikipedia.org/wiki/No-cloning_theorem). It says: “In physics, the no-cloning theorem states that it is impossible to create an independent and identical copy of an arbitrary unknown quantum state, a statement which has profound implications in the field of quantum computing among others.”

**Sources:**

- W. K. Wootters and W. H. Zurek, A single quantum cannot be cloned, Nature 299 (1982), 802–803
- D. Dieks, Communication by EPR devices, Physics Letters A 92 (1982), 271–272

### Bloch vectors turn qubit positivity into the Euclidean unit ball

**Remember:** Writing ρ = (I + r·σ)/2 gives eigenvalues (1 ± ‖r‖)/2, making states the unit ball and unitaries SO(3) rotations.

*True by definition.* Rank \#2897. MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81P65. arXiv quant-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Bloch representation expands any 2×2 Hermitian trace-one matrix ρ as ρ = ½(I + r<sub>x</sub> σ<sub>x</sub> + r<sub>y</sub> σ<sub>y</sub> + r<sub>z</sub> σ<sub>z</sub>) with Bloch vector r ∈ ℝ³ and Pauli matrices σ.

**Problem.** A Hermitian trace-one qubit matrix is a valid density operator if and only if ‖r‖ ≤ 1, pure if and only if ‖r‖ = 1, and every SU(2) gate rotates r rigidly in SO(3).

**How the definition helps.** Because (r·σ)² = ‖r‖² I, the eigenvalues of ρ are (1 ± ‖r‖)/2 immediately, so positivity is ‖r‖ ≤ 1 and purity Tr(ρ²) = (1 + ‖r‖²)/2 = 1 is the unit sphere (our own). The deeper group geometry lies in the 2-to-1 double cover SU(2) → SO(3).

**Wikipedia:** [Bloch sphere](https://en.wikipedia.org/wiki/Bloch_sphere). It says: “The Bloch sphere is a unit 2-sphere, with antipodal points corresponding to a pair of mutually orthogonal state vectors.”

**Sources:**

- M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (2010)

### Bell states form an entangled basis permuted by local Paulis

**Remember:** Joint ±1 eigenstates of X⊗X and Z⊗Z form an orthonormal Bell basis permuted transitively by local Paulis.

*True by definition.* Rank \#4169. MSC 81P55 (Special bases (entangled, mutual unbiased, etc.)), 81P40. arXiv quant-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The four Bell states \|Φ<sup>±⟩</sup> = (\|00⟩ ± \|11⟩)/√2 and \|Ψ<sup>±⟩</sup> = (\|01⟩ ± \|10⟩)/√2 are the four simultaneous ±1 eigenstates of the commuting two-qubit Pauli operators X ⊗ X and Z ⊗ Z.

**Problem.** The four Bell states form an orthonormal maximally entangled basis of ℂ² ⊗ ℂ², and single-qubit Pauli gates on the first qubit map \|Φ<sup>+⟩</sup> bijectively onto all four basis states.

**How the definition helps.** Because X ⊗ X and Z ⊗ Z commute and have distinct joint eigenvalue pairs (±1, ±1), their eigenstates are automatically orthogonal, and single-qubit Paulis flip those eigenvalues predictably by anticommutation (our own). This algebraic symmetry underlies teleportation, superdense coding, and entanglement swapping.

**Wikipedia:** [Bell state](https://en.wikipedia.org/wiki/Bell_state). It says: “The Bell's states are a form of entangled and normalized basis vectors. Understanding of Bell's states is useful in analysis of quantum communication, such as superdense coding and quantum teleportation.”

**Sources:**

- M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (2010)

### Self-adjoint observables have real eigenvalues and orthogonal states

**Remember:** An observable satisfies ⟨Aψ, φ⟩ = ⟨ψ, Aφ⟩, forcing real eigenvalues and orthogonal eigenstates in one line.

*True by definition.* Rank \#428. MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 81P15. arXiv quant-ph, math-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linear observable A on a Hilbert space is symmetric (and Hermitian in finite dimensions) when ⟨Aψ, φ⟩ = ⟨ψ, Aφ⟩ for all vectors ψ, φ in its domain. On infinite-dimensional spaces, self-adjointness further requires the domains of A and A\* to match.

**Problem.** Every eigenvalue of a symmetric operator is real, and eigenvectors for distinct eigenvalues are orthogonal.

**How the definition helps.** For Aψ = λψ, λ⟨ψ, ψ⟩ = ⟨ψ, Aψ⟩ = ⟨Aψ, ψ⟩ = conj(λ)⟨ψ, ψ⟩ forces λ ∈ ℝ; similarly (λ − μ)⟨ψ, φ⟩ = 0 forces orthogonality when λ ≠ μ (our own). In infinite dimensions, proving the spectral resolution moves all the analytic work into verifying equal domains.

**Wikipedia:** [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator). It says: “In quantum mechanics their importance lies in the Dirac–von Neumann formulation of quantum mechanics, in which physical observables such as position, momentum, angular momentum and spin are represented by self-adjoint operators on a Hilbert space.”

**Sources:**

- John von Neumann, Mathematical Foundations of Quantum Mechanics (1932)
- P. A. M. Dirac, The Principles of Quantum Mechanics (1930)

### Ladder operators factor the oscillator into equal energy steps

**Remember:** Defining a = (x + ip)/√2 gives \[a, a†\] = I and H = a†a + ½I, turning the oscillator spectrum into a unit ladder.

*True by definition.* Rank \#2050. MSC 81Q05 (Closed and approximate solutions to the Schrödinger, Dirac, Klein-Gordon and other equations of quantum mechanics). arXiv quant-ph, math-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For the harmonic oscillator in units m = ω = ℏ = 1, the lowering operator is a = (x + ip)/√2, and its adjoint a† is the raising operator. They satisfy aa† − a†a = I and factor the Hamiltonian as H = a†a + ½I.

**Problem.** For the one-dimensional quantum harmonic oscillator, applying a† to an energy eigenfunction raises its energy by one unit. The eigenvalues form a single ladder starting at ½.

**How the definition helps.** The commutator gives Ha† = a†(H + I), so a† raises any eigenvalue by one (our own argument). Lowering must stop at a state with aψ = 0, a first-order equation whose only solution is a Gaussian of energy ½. Completeness of the Hermite functions rules out any other ladder.

**Wikipedia:** [Quantum harmonic oscillator](https://en.wikipedia.org/wiki/Quantum_harmonic_oscillator). It says: “Conceptually, it is important that there is only one solution of this equation”

**Sources:** none listed.

### The canonical commutator \[x, p\] = iℏ rules out finite matrices

**Remember:** Imposing \[x, p\] = iℏI rules out finite matrices immediately because every matrix commutator has trace zero.

*True by definition.* Rank \#1002. MSC 81S05 (Commutation relations and statistics as related to quantum mechanics (general)). arXiv quant-ph, math-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The canonical commutation relation requires position x and momentum p to obey \[x, p\] = xp − px = iℏI, where ℏ &gt; 0 is the reduced Planck constant and I is the identity operator.

**Problem.** No pair of finite-dimensional matrices (and no pair of bounded Hilbert-space operators) can satisfy \[x, p\] = iℏI.

**How the definition helps.** In finite dimensions, Tr(xp − px) = 0 while Tr(iℏI) = iℏn ≠ 0, an immediate contradiction (our own). Wielandt's norm estimate on \[x, p<sup>n</sup>\] = inℏp<sup>n−1</sup> extends the obstruction to all bounded operators on any Banach space.

**Wikipedia:** [Canonical commutation relation](https://en.wikipedia.org/wiki/Canonical_commutation_relation). It says: “For example, \[x̂, p̂<sub>x</sub>\] = iℏI between the position operator x and momentum operator p<sub>x</sub> in the x direction of a point particle in one dimension.”

**Sources:**

- M. Born and P. Jordan, Zur Quantenmechanik, Zeitschrift für Physik 34 (1925), 858–888
- H. Wielandt, Über die Unbeschränktheit der Operatoren der Quantenmechanik, Mathematische Annalen 121 (1949), 21

### Operator variance turns Heisenberg uncertainty into Cauchy–Schwarz

**Remember:** Defining ΔA = ‖(A − ⟨A⟩)ψ‖ turns ΔA ΔB ≥ ½\|⟨\[A, B\]⟩\| into one line of Cauchy–Schwarz on two centered vectors.

*True by definition.* Rank \#872. MSC 81S07 (Uncertainty relations, also entropic), 81P15, 42A38. arXiv quant-ph, math-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a symmetric observable A and unit state ψ, the standard deviation is ΔA = ‖(A − ⟨A⟩I)ψ‖, where ⟨A⟩ = ⟨ψ, Aψ⟩ is the expectation value.

**Problem.** Every pair of symmetric observables A, B satisfies the Robertson uncertainty bound ΔA ΔB ≥ ½\|⟨ψ, \[A, B\]ψ⟩\|, giving Δx Δp ≥ ℏ/2.

**How the definition helps.** Put u = (A − ⟨A⟩)ψ and v = (B − ⟨B⟩)ψ; Cauchy–Schwarz gives ‖u‖‖v‖ ≥ \|⟨u, v⟩\| ≥ \|Im ⟨u, v⟩\| = ½\|⟨ψ, \[A, B\]ψ⟩\| (our own). Defining uncertainty via Hilbert-space norm replaces wavepacket Fourier estimates with pure inner-product geometry.

**Wikipedia:** [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle). It says: “Starting with Kennard's derivation of position-momentum uncertainty, Howard Percy Robertson developed a formulation for arbitrary Hermitian operators expressed in terms of their standard deviation.”

**Sources:**

- H. P. Robertson, The Uncertainty Principle, Physical Review 34 (1929), 163–164
- W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik (1927)

### Density operators give every entangled subsystem its own state

**Remember:** Positive trace-one operators close states under partial trace, giving every entangled subsystem its own state.

*Makes the theorem clean to state or prove.* Rank \#922. MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81S22, 81P40. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A density operator is a positive semidefinite operator of trace one on a system’s Hilbert space, such as the projection onto a unit vector ψ. The partial trace over part B of a composite system sends each density operator of the whole to an operator on part A. It is the operator that gives the same expectation as the whole state for every measurement on A alone.

**Problem.** Every part of a composite quantum system has a density operator that gives the probabilities of all measurements on that part alone. With state vectors only, this fails: for an entangled pure state, no vector describes one part.

**How the definition helps.** The partial trace keeps positivity and trace one, and its defining identity matches every local measurement (our own argument). For the entangled pair (\|R,L⟩ + \|L,R⟩)/√2, each photon gets I/2, which has rank two and so comes from no state vector.

**Wikipedia:** [Density matrix](https://en.wikipedia.org/wiki/Density_matrix). It says: “In contrast, the motivation that inspired Landau was the impossibility of describing a subsystem of a composite quantum system by a state vector.”

**Sources:**

- [J. von Neumann, Wahrscheinlichkeitstheoretischer Aufbau der Quantenmechanik, Göttinger Nachrichten (1927), 245–272](https://eudml.org/doc/59230)
- [U. Fano, Description of States in Quantum Mechanics by Density Matrix and Operator Techniques, Reviews of Modern Physics 29 (1957), 74–93](https://doi.org/10.1103/RevModPhys.29.74)

### Von Neumann entropy measures mixedness invariantly via eigenvalues

**Remember:** Defining S(ρ) = −Tr(ρ ln ρ) makes entropy unitarily invariant and zero precisely when ρ is a pure state.

*True by definition.* Rank \#1328. MSC 81P17 (Quantum entropies), 81P45. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a density operator ρ on a Hilbert space, the von Neumann entropy is S(ρ) = −Tr(ρ ln ρ), evaluated via the spectral decomposition as −∑<sub>j</sub> η<sub>j</sub> ln η<sub>j</sub> with 0 ln 0 = 0.

**Problem.** S(ρ) is invariant under unitary evolution, nonnegative, and vanishes if and only if ρ is a pure state.

**How the definition helps.** Conjugating ρ by a unitary U leaves its eigenvalues η<sub>j</sub> unchanged, so S(UρU†) = S(ρ) immediately; since η<sub>j</sub> ∈ \[0, 1\] sum to 1, −∑ η<sub>j</sub> ln η<sub>j</sub> = 0 iff one eigenvalue is 1 and the rest are 0 (our own). Deep inequalities like strong subadditivity still require operator-convexity proofs.

**Wikipedia:** [Von Neumann entropy](https://en.wikipedia.org/wiki/Von_Neumann_entropy). It says: “In this form, S can be seen as the Shannon entropy of the eigenvalues, reinterpreted as probabilities.”

**Sources:**

- John von Neumann, Thermodynamik quantenmechanischer Gesamtheiten, Göttinger Nachrichten (1927), 273–291
- M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (2000)

### Wigner's theorem lifts ray symmetries to unitaries or antiunitaries

**Remember:** Defining a symmetry as a bijection on rays preserving \|⟨φ, ψ⟩\| forces a unitary or antiunitary lift.

*Makes the theorem clean to state or prove.* Rank \#2652. MSC 81P05 (General and philosophical questions in quantum theory), 81P16, 81R05. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Wigner symmetry is a bijection on the projective Hilbert space of pure-state rays that preserves transition probabilities \|⟨φ, ψ⟩\|² for all pairs of unit vectors.

**Problem.** Every Wigner symmetry on a complex Hilbert space is induced by a linear unitary or antilinear antiunitary operator, unique up to a global phase.

**How the definition helps.** Framing symmetries directly on rays via transition probabilities pins down both orthogonality and phase-difference coherence across an orthonormal basis, so choosing one reference phase fixes the map linearly or antilinearly (our own). The real work lies in proving additivity and showing the phase choice is globally consistent.

**Wikipedia:** [Wigner's theorem](https://en.wikipedia.org/wiki/Wigner%27s_theorem). It says: “By Wigner's theorem, any transformation of ray space that preserves the absolute value of the inner products can be represented by a unitary or antiunitary transformation of Hilbert space, which is unique up to a phase factor.”

**Sources:**

- E. P. Wigner, Gruppentheorie und ihre Anwendung auf die Quantenmechanik der Atomspektren (1931)
- V. Bargmann, Note on Wigner's theorem on symmetry operations, J. Math. Phys. 5 (1964), 862–868

### States as rays let rotations act with a projective sign

**Remember:** Pure states are Hilbert rays modulo phase, so symmetries act projectively and allow spin-½ sign flips after 2π.

*Makes the theorem clean to state or prove.* Rank \#4025. MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81R05, 81R25. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A pure state is a ray, a unit vector up to a phase, so a symmetry need only act on vectors up to phases. In a projective unitary representation, U(g)U(h) = ω(g,h)U(gh) with \|ω(g,h)\| = 1 for all g and h.

**Problem.** Each continuous projective unitary representation of SO(3) lifts to an ordinary unitary representation of its double cover SU(2). So the phases can be chosen in {+1, −1}, and a full turn can change the sign of a spin-one-half vector.

**How the definition helps.** A sign change keeps the ray, so the definition allows it. The lifting theorem for projective representations of rotations gives the representation of SU(2) (our own explanation). The two lifts of each rotation differ by the central element −1 of SU(2), which acts as ±1.

**Wikipedia:** [Wigner's theorem](https://en.wikipedia.org/wiki/Wigner%27s_theorem). It says: “In the case of the Lorentz group and its subgroup the rotation group SO(3), phases can, for projective representations, be chosen such that ω(g, h) = ± 1.”

**Sources:**

- [V. Bargmann, On Unitary Ray Representations of Continuous Groups, Annals of Mathematics 59 (1954), 1–46](https://doi.org/10.2307/1969831)

### Schmidt decomposition matches both reduced spectra

**Remember:** Writing a bipartite pure state as ∑ s<sub>i</sub> u<sub>i</sub> ⊗ v<sub>i</sub> pairs orthonormal bases, giving both halves equal spectra s<sub>i</sub>².

*True by definition.* Rank \#4123. MSC 81P40 (Quantum coherence, entanglement, quantum correlations). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Schmidt form of a unit vector in a tensor product of two finite-dimensional spaces writes it as ∑ᵢ sᵢ uᵢ ⊗ vᵢ. Here each sᵢ &gt; 0, the uᵢ are orthonormal in the first space and the vᵢ are orthonormal in the second.

**Problem.** Ignoring either part of a finite-dimensional pure state gives a reduced state that describes the other part. The two reduced states have the same nonzero eigenvalues, with multiplicities, and hence the same entropy.

**How the definition helps.** A Schmidt form pairs the two sides one vector to one vector, so tracing out either side leaves weights sᵢ² on the paired vectors. Both reduced states are therefore ∑ᵢ sᵢ² times projections onto the uᵢ or the vᵢ, and they share the nonzero eigenvalues sᵢ² (our own explanation). The singular value decomposition of the amplitude matrix gives every vector a Schmidt form.

**Wikipedia:** [Schmidt decomposition](https://en.wikipedia.org/wiki/Schmidt_decomposition). It says: “is a diagonal matrix whose non-zero diagonal elements are \|αᵢ\|².”

**Sources:** none listed.

### Squaring the CHSH operator proves Tsirelson's 2√2 bound directly

**Remember:** Squaring B = A<sub>0</sub>(B<sub>0</sub>+B<sub>1</sub>) + A<sub>1</sub>(B<sub>0</sub>−B<sub>1</sub>) yields B² = 4I − \[A<sub>0</sub>, A<sub>1</sub>\]\[B<sub>0</sub>, B<sub>1</sub>\], capping ‖B‖ at 2√2.

*Makes the theorem clean to state or prove.* Rank \#5957. MSC 81P40 (Quantum coherence, entanglement, quantum correlations), 81P13. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For commuting ±1-valued Hermitian observables A<sub>0</sub>, A<sub>1</sub> on Alice and B<sub>0</sub>, B<sub>1</sub> on Bob (A<sub>i</sub>² = B<sub>j</sub>² = I), the CHSH Bell operator is B = A<sub>0</sub>(B<sub>0</sub> + B<sub>1</sub>) + A<sub>1</sub>(B<sub>0</sub> − B<sub>1</sub>).

**Problem.** Every quantum state obeys Tsirelson's bound \|⟨ψ\|B\|ψ⟩\| ≤ 2√2, strictly below the algebraic no-signaling maximum of 4.

**How the definition helps.** Direct algebra gives B² = 4I − \[A<sub>0</sub>, A<sub>1</sub>\]\[B<sub>0</sub>, B<sub>1</sub>\]; since each commutator has norm at most 2, ‖B²‖ ≤ 4 + 4 = 8, so ‖B‖ ≤ 2√2 in two lines (our own). Characterizing the full convex set of quantum correlations beyond CHSH moves the hard work into semidefinite hierarchies.

**Wikipedia:** [Tsirelson's bound](https://en.wikipedia.org/wiki/Tsirelson%27s_bound). It says: “A Tsirelson bound is an upper limit to quantum mechanical correlations between distant events. Given that quantum mechanics violates Bell inequalities (i.e., it cannot be described by a local hidden-variable theory), a natural question to ask is how large can the violation be.”

**Sources:**

- B. S. Cirel'son, Quantum generalizations of Bell's inequality, Lett. Math. Phys. 4 (1980), 93–100

### Grover's two reflections rotate search to the target in O(√N)

**Remember:** Composing oracle and mean reflections preserves a 2D plane and rotates the state by 2θ ≈ 2/√N each step.

*True by definition.* Rank \#2096. MSC 81P68 (Quantum computation). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Grover's search over N items with one marked state \|w⟩ and uniform superposition \|s⟩, the Grover iterate is G = (2\|s⟩⟨s\| − I)(I − 2\|w⟩⟨w\|), a product of two reflections.

**Problem.** Starting from \|s⟩, applying G approximately (π/4)√N times yields the marked item \|w⟩ with probability 1 − O(1/N).

**How the definition helps.** Both reflections preserve the 2D plane spanned by \|w⟩ and its orthogonal component in \|s⟩, and two reflections in a plane equal a rotation by twice the angle θ = arcsin(1/√N) between them (our own). Proving Ω(√N) optimality for all quantum query algorithms requires the separate hybrid adversary argument.

**Wikipedia:** [Grover's algorithm](https://en.wikipedia.org/wiki/Grover%27s_algorithm). It says: “Grover's algorithm, also known as the quantum search algorithm, is a quantum algorithm for unstructured search that finds with high probability the unique input to a black box function that produces a particular output value, using just O(N) evaluations of the function, where N is the size of the function's domain.”

**Sources:**

- L. K. Grover, A fast quantum mechanical algorithm for database search, Proc. 28th ACM STOC (1996), 212–219

### Bell-basis expansion makes quantum teleportation a one-line identity

**Remember:** Rewriting \|ψ⟩\|Φ<sup>+⟩</sup> in the four Bell states puts four Pauli-rotated copies of \|ψ⟩ on Bob's qubit directly.

*True by definition.* Rank \#1976. MSC 81P48 (LOCC, teleportation, dense coding, remote state operations, distillation), 81P45. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Quantum teleportation combines an unknown qubit \|ψ⟩<sub>A</sub> with a shared Bell pair \|Φ<sup>+⟩</sup><sub>A'B</sub> = (\|00⟩ + \|11⟩)/√2, measures AA' in the Bell basis {\|Φ<sup>±⟩</sup>, \|Ψ<sup>±⟩}</sup>, and sends the two classical outcome bits to Bob.

**Problem.** After Bob applies the Pauli correction {I, Z, X, XZ} matching Alice's two classical bits, his qubit equals \|ψ⟩ identically with probability 1, without transmitting \|ψ⟩ directly.

**How the definition helps.** Expanding \|ψ⟩<sub>A</sub> ⊗ \|Φ<sup>+⟩</sup><sub>A'B</sub> = ½(\|Φ<sup>+⟩\|ψ⟩</sup> + \|Φ<sup>−⟩Z\|ψ⟩</sup> + \|Ψ<sup>+⟩X\|ψ⟩</sup> + \|Ψ<sup>−⟩XZ\|ψ⟩</sup>) exhibits all four post-measurement states by inspection (our own). The protocol's no-signaling consistency follows because each outcome occurs with probability 1/4 independently of \|ψ⟩.

**Wikipedia:** [Quantum teleportation](https://en.wikipedia.org/wiki/Quantum_teleportation). It says: “Quantum teleportation is a technique for transferring quantum information from a sender at one location to a receiver some distance away. The sender does not have to know the particular quantum state being transferred.”

**Sources:**

- C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, and W. K. Wootters, Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels, Phys. Rev. Lett. 70 (1993), 1895–1899

### Purification makes all ancilla extensions unitarily equivalent

**Remember:** Lifting ρ = ∑ p<sub>i</sub> \|i⟩⟨i\| to \|ψ⟩ = ∑ √p<sub>i</sub> \|i⟩\|i⟩<sub>E</sub> fixes every other purification up to an ancilla isometry.

*Makes the theorem clean to state or prove.* Rank \#7628. MSC 81P16 (Quantum state spaces, operational and probabilistic concepts), 81P40. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A purification of a mixed density operator ρ on H<sub>A</sub> is a pure state \|ψ⟩ on H<sub>A</sub> ⊗ H<sub>E</sub> whose partial trace over the reference system E equals ρ: Tr<sub>E</sub> \|ψ⟩⟨ψ\| = ρ.

**Problem.** Every density operator admits a purification, and any two purifications of the same ρ on H<sub>A</sub> ⊗ H<sub>E</sub> are related by a unitary (or isometry) acting solely on E.

**How the definition helps.** By the Schmidt decomposition, any purification of ρ = ∑ p<sub>i</sub> \|i⟩⟨i\| must take the form ∑ √p<sub>i</sub> \|i⟩ ⊗ \|e<sub>i</sub>⟩ for orthonormal reference vectors \|e<sub>i</sub>⟩, which map into one another by a unitary on E (our own). This freedom directly powers Uhlmann's fidelity theorem and the HJW ensemble classification.

**Wikipedia:** [Quantum state purification](https://en.wikipedia.org/wiki/Quantum_state_purification). It says: “In quantum information theory, quantum state purification refers to the process of representing a mixed state as a pure quantum state of higher-dimensional Hilbert space. The purification allows the original mixed state to be recovered by taking the partial trace over the additional degrees of freedom.”

**Sources:**

- L. P. Hughston, R. Jozsa, and W. K. Wootters, A complete classification of quantum ensembles having a given density matrix, Phys. Lett. A 183 (1993), 14–18

### Conjugate bases in BB84 turn eavesdropping into a 25% error rate

**Remember:** Encoding bits randomly in unbiased Z and X bases makes any intercept-resend eavesdropper guess wrong half the time.

*True by definition.* Rank \#3945. MSC 81P94 (Quantum cryptography (quantum-theoretic aspects)), 81P55. arXiv quant-ph, cs.CR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the BB84 protocol, Alice encodes each random bit in either the computational Z basis {\|0⟩, \|1⟩} or the Hadamard X basis {\|+⟩, \|−⟩}, Bob measures each qubit in a random basis, and they sift to matching bases over an authenticated channel.

**Problem.** Any intercept-resend eavesdropper induces a 25% bit-error rate on sifted key bits, revealing eavesdropping with probability 1 − (3/4)<sup>m</sup> on m test bits.

**How the definition helps.** Because the Z and X bases are mutually unbiased, Eve picks the wrong basis with probability 1/2 and resends a state that matches Bob's basis outcome only half the time, yielding error rate (1/2)(1/2) = 1/4 immediately (our own). Proving unconditional security against general coherent attacks moves the hard work into CSS error correction and privacy amplification.

**Wikipedia:** [BB84](https://en.wikipedia.org/wiki/BB84). It says: “As such, the security of the BB84 protocol is fundamentally based on the principle that two non-orthogonal quantum states cannot be perfectly distinguished.”

**Sources:**

- C. H. Bennett and G. Brassard, Quantum cryptography: public key distribution and coin tossing, Proc. IEEE Int. Conf. Computers, Systems and Signal Processing (1984), 175–179
- P. W. Shor and J. Preskill, Simple proof of security of the BB84 quantum key distribution protocol, Phys. Rev. Lett. 85 (2000), 441–444

### Partial trace makes local quantum operations no-signaling

**Remember:** Bob's reduced state satisfies tr(σY) = tr(ρ(I ⊗ Y)), so any trace-preserving operation on Alice leaves σ fixed.

*True by definition. Confidence: medium.* Rank \#5604. MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 81P40, 81P16. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Bob’s reduced state σ is the partial trace of the joint state ρ over Alice’s space. It is the matrix on Bob’s space with trace(σY) = trace(ρ(I ⊗ Y)) for each observable Y of Bob. So σ records only the statistics of operators I ⊗ Y, which act trivially on Alice.

**Problem.** In a finite-dimensional joint system, an operation on Alice’s part alone cannot change Bob’s measurement statistics when all of Alice’s outcomes are included.

**How the definition helps.** It suffices to show that Alice’s operation preserves the expectations of every I ⊗ Y. With all outcomes kept, her operation applies matrices V on her space whose products V†V sum to I. Cyclicity of the trace moves each V next to V†, and the sum gives I for all Y at once (our own).

**Wikipedia:** [No-communication theorem](https://en.wikipedia.org/wiki/No-communication_theorem). It says: “immediately (with no time delay) after Alice performs her measurement, the relative state of Bob's system is given by the partial trace of the overall state with respect to Alice's system.”

**Sources:**

- [Phillippe H. Eberhard, Ronald R. Ross, Quantum field theory cannot provide faster-than-light communication, Foundations of Physics Letters (1989)](https://doi.org/10.1007/BF00696109)

### The quantum Fourier transform maps periodicity to phase peaks

**Remember:** The unitary DFT on 2ⁿ amplitudes factors into O(n²) gates and turns periodic states into sharp frequency peaks.

*True by definition.* Rank \#2925. MSC 81P68 (Quantum computation), 81P65. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** On n qubits with N = 2ⁿ, the quantum Fourier transform is the unitary map sending basis state \|x⟩ to N<sup>−1/2</sup> ∑<sub>y=0</sub><sup>N−1</sup> exp(2πixy/N) \|y⟩.

**Problem.** The quantum Fourier transform on 2ⁿ amplitudes is implemented by O(n²) one- and two-qubit gates and converts hidden periods into measurable frequency multiples of N/r.

**How the definition helps.** Writing the phase binary-digit by binary-digit factors the output into a tensor product of single-qubit states, yielding an O(n²) circuit of Hadamard and controlled-phase gates directly from the definition (our own). Extracting the period r still uses continued fractions on the sampled peak.

**Wikipedia:** [Quantum Fourier transform](https://en.wikipedia.org/wiki/Quantum_Fourier_transform). It says: “The discrete Fourier transform on 2<sup>n</sup> amplitudes can be implemented as a quantum circuit consisting of only O(n<sup>2</sup>) Hadamard gates and controlled phase shift gates, where n is the number of qubits.”

**Sources:**

- P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, SIAM J. Comput. 26 (1997), 1484–1509
- D. Coppersmith, An approximate Fourier transform useful in quantum factoring, IBM Research Report RC 19642 (1994)

### GHZ eigenstates refute local realism by a single parity flip

**Remember:** The GHZ state has XYY = YXY = YYX = −1 yet XXX = +1, forcing (+1) = (−1)³ on any local ±1 model.

*Rules out counterexamples.* Rank \#5419. MSC 81P40 (Quantum coherence, entanglement, quantum correlations), 81P05. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The three-qubit Greenberger–Horne–Zeilinger state \|GHZ⟩ = (\|000⟩ + \|111⟩)/√2 is the unique common eigenstate of the four commuting Pauli products XYY, YXY, YYX (eigenvalue −1) and XXX (eigenvalue +1).

**Problem.** No local deterministic hidden-variable model can reproduce even the perfect-correlation outcomes of the GHZ state.

**How the definition helps.** Multiplying the three local assignments x<sub>1</sub> y<sub>2</sub> y<sub>3</sub> = −1, y<sub>1</sub> x<sub>2</sub> y<sub>3</sub> = −1, y<sub>1</sub> y<sub>2</sub> x<sub>3</sub> = −1 squares away every y<sub>i</sub>² = 1 to force x<sub>1</sub> x<sub>2</sub> x<sub>3</sub> = −1, contradicting XXX = +1 without needing statistical inequalities (our own). Experimental tests move the hard work into closing detection and locality loopholes with noisy three-photon states.

**Wikipedia:** [Greenberger–Horne–Zeilinger state](https://en.wikipedia.org/wiki/Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state). It says: “Named for the three authors that first described this state, the GHZ state predicts outcomes from experiments that directly contradict predictions by every classical local hidden-variable theory.”

**Sources:**

- D. M. Greenberger, M. A. Horne, A. Shimony, and A. Zeilinger, Bell's theorem without inequalities, Amer. J. Phys. 58 (1990), 1131–1143

### Controlled U<sup>2<sup>k</sup></sup> powers feed eigenphases straight into inverse QFT

**Remember:** Phase kickback from controlled U<sup>2<sup>k</sup></sup> prepares the Fourier state of φ, so inverse QFT reads φ directly.

*True by definition.* Rank \#5231. MSC 81P68 (Quantum computation), 81P65. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given a unitary U with eigenstate U\|u⟩ = e<sup>2πiφ</sup>\|u⟩, quantum phase estimation applies controlled-U<sup>2<sup>k</sup></sup> from the k-th Hadamard-prepared ancilla qubit onto \|u⟩, followed by the inverse quantum Fourier transform on the ancilla register.

**Problem.** Quantum phase estimation outputs an n-bit approximation to the eigenphase φ with high probability using O(n²) gates and one call each to controlled-U<sup>2<sup>k</sup></sup>.

**How the definition helps.** Phase kickback puts e<sup>2πi 2<sup>k</sup> φ</sup> onto the \|1⟩ branch of qubit k, creating the exact product state ∑<sub>y</sub> e<sup>2πi φ y</sup>\|y⟩ that the inverse QFT maps onto \|2<sup>n</sup> φ⟩ (our own). The hard algorithmic work moves into implementing fast modular exponentiation U<sup>2<sup>k</sup></sup> in applications like Shor's algorithm.

**Wikipedia:** [Quantum phase estimation algorithm](https://en.wikipedia.org/wiki/Quantum_phase_estimation_algorithm). It says: “In quantum computing, the quantum phase estimation algorithm is a quantum algorithm to estimate the phase corresponding to an eigenvalue of a given unitary operator.”

**Sources:**

- A. Yu. Kitaev, Quantum measurements and the Abelian stabilizer problem, arXiv:quant-ph/9511026 (1995)

### Superselection sectors forbid observable phase coherence

**Remember:** Splitting Hilbert space into observable-invariant sectors zeroes all cross-terms, hiding relative phases.

*True by definition.* Rank \#6742. MSC 81P05 (General and philosophical questions in quantum theory), 81R15. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Two orthogonal subspaces of a Hilbert space are separated by a superselection rule when ⟨ψ<sub>1</sub>\|A\|ψ<sub>2</sub>⟩ = 0 for every physical observable A. The irreducible invariant subspaces of the observable algebra are called superselection sectors.

**Problem.** No physical observable can distinguish a coherent superposition α\|ψ<sub>1</sub>⟩ + β\|ψ<sub>2</sub>⟩ across distinct superselection sectors from the classical mixture \|α\|²\|ψ<sub>1</sub>⟩⟨ψ<sub>1</sub>\| + \|β\|²\|ψ<sub>2</sub>⟩⟨ψ<sub>2</sub>\|.

**How the definition helps.** Expanding ⟨αψ<sub>1</sub> + βψ<sub>2</sub>\|A\|αψ<sub>1</sub> + βψ<sub>2</sub>⟩ drops the cross-terms ⟨ψ<sub>1</sub>\|A\|ψ<sub>2</sub>⟩ immediately by definition, leaving \|α\|²⟨ψ<sub>1</sub>\|A\|ψ<sub>1</sub>⟩ + \|β\|²⟨ψ<sub>2</sub>\|A\|ψ<sub>2</sub>⟩ (our own). The hard physics moves into determining which charges, such as electric charge or fermion parity, commute with every physical observable.

**Wikipedia:** [Superselection](https://en.wikipedia.org/wiki/Superselection). It says: “Mathematically speaking, two quantum states ψ1 and ψ2 are separated by a selection rule if ⟨ψ1\|H\|ψ2⟩=0 for the given Hamiltonian H, while they are separated by a superselection rule if ⟨ψ1\|A\|ψ2⟩=0 for all physical observables A.”

**Sources:**

- G. C. Wick, A. S. Wightman, and E. P. Wigner, The intrinsic parity of elementary particles, Phys. Rev. 88 (1952), 101–105

### Local Pauli gates on a Bell pair double classical qubit capacity

**Remember:** Acting with {I, X, Y, Z} on one half of \|Φ<sup>+⟩</sup> cycles through all four orthogonal Bell states, sending two bits.

*True by definition.* Rank \#6214. MSC 81P48 (LOCC, teleportation, dense coding, remote state operations, distillation), 81P45. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In superdense coding, Alice applies one of the four local Pauli gates {I, X, Z, iY} to her half of a shared Bell pair \|Φ<sup>+⟩</sup> and transmits that single qubit to Bob, who performs a joint Bell-basis measurement.

**Problem.** Sending a single qubit across a noiseless channel conveys two deterministic classical bits whenever sender and receiver pre-share one maximally entangled pair.

**How the definition helps.** Because (P ⊗ I)\|Φ<sup>+⟩</sup> maps the four Pauli operators onto the four mutually orthogonal Bell states, Bob's projective Bell measurement distinguishes all four messages with zero error (our own). Optimality of 2 bits per qubit follows from Holevo's bound on the joint two-qubit system.

**Wikipedia:** [Superdense coding](https://en.wikipedia.org/wiki/Superdense_coding). It says: “In its simplest form, the protocol involves two parties, often referred to as Alice and Bob in this context, which share a pair of maximally entangled qubits, and allows Alice to transmit two bits (i.e., one of 00, 01, 10 or 11) to Bob by sending only one qubit.”

**Sources:**

- C. H. Bennett and S. J. Wiesner, Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states, Phys. Rev. Lett. 69 (1992), 2881–2884

### Partial transpose gives a one-line test for separability

**Remember:** Transposing only the second factor keeps every product A ⊗ Bᵀ positive, so negative eigenvalues witness entanglement.

*True by definition.* Rank \#8275. MSC 81P42 (Entanglement measures, concurrencies, separability criteria). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The partial transpose transposes only the second factor: in a fixed basis it sends A ⊗ B to A ⊗ Bᵀ and extends linearly. A separable state is a probability mixture of product states A ⊗ B, with A and B density matrices.

**Problem.** The partial transpose of every separable state is positive semidefinite.

**How the definition helps.** The partial transpose of a separable state is the same mixture of the matrices A ⊗ Bᵀ. Bᵀ has the same eigenvalues as B, so each A ⊗ Bᵀ is positive semidefinite, and so is any probability mixture of them (our own proof).

**Wikipedia:** [Peres–Horodecki criterion](https://en.wikipedia.org/wiki/Peres%E2%80%93Horodecki_criterion). It says: “Note that the partial in the name implies that only part of the state is transposed.”

**Sources:**

- [Asher Peres, Separability Criterion for Density Matrices (1996)](https://doi.org/10.1103/PhysRevLett.77.1413)

### Frequent projective checks freeze evolution via the Zeno effect

**Remember:** Unitary survival drops quadratically as 1 − (ΔH)²t²/ℏ², so N checks in time T raise survival to 1 − O(T²/N).

*True by definition.* Rank \#7236. MSC 81P15 (Quantum measurement theory, state operations, state preparations), 81P05. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Under unitary evolution U(t) = e<sup>−iHt/ℏ</sup> from an initial state \|ψ⟩ with finite energy variance (ΔH)², the short-time survival probability after a projective check onto \|ψ⟩ is P(t) = \|⟨ψ\|U(t)\|ψ⟩\|² = 1 − (ΔH)² t²/ℏ² + O(t⁴).

**Problem.** Performing N equally spaced projective measurements onto \|ψ⟩ during total time T drives the probability of remaining in \|ψ⟩ to 1 as N → ∞.

**How the definition helps.** Because the linear term in t cancels in \|⟨ψ\|e<sup>−iHt/ℏ</sup>\|ψ⟩\|², each interval loses only O(T²/N²), so N independent checks survive with probability (1 − O(T²/N²))<sup>N</sup> → 1 (our own). The analytic work moves into handling unbounded Hamiltonians where ΔH can diverge.

**Wikipedia:** [Quantum Zeno effect](https://en.wikipedia.org/wiki/Quantum_Zeno_effect). It says: “In quantum mechanics, frequent measurements cause the quantum Zeno effect, a reduction in transitions away from the system's initial state, slowing a system's time evolution.”

**Sources:**

- B. Misra and E. C. G. Sudarshan, The Zeno's paradox in quantum theory, J. Math. Phys. 18 (1977), 756–763

### Mutually unbiased bases cap maximal complementarity at d + 1

**Remember:** Requiring \|⟨e<sub>i</sub>, f<sub>j</sub>⟩\|² = 1/d makes traceless projectors Hilbert–Schmidt orthogonal, capping MUBs at d + 1.

*True by definition.* Rank \#7313. MSC 81P55 (Special bases (entangled, mutual unbiased, etc.)), 81P16. arXiv quant-ph, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Orthonormal bases {\|e<sub>i</sub>⟩} and {\|f<sub>j</sub>⟩} of ℂ<sup>d</sup> are mutually unbiased if \|⟨e<sub>i</sub>, f<sub>j</sub>⟩\|² = 1/d for all i, j, so preparing an eigenstate of one basis yields uniform outcomes in the other.

**Problem.** In dimension d there can be at most d + 1 pairwise mutually unbiased bases, with equality achieved whenever d is a prime power.

**How the definition helps.** Shifting each rank-one projector to the traceless operator P<sub>i</sub> − I/d makes projectors from distinct unbiased bases Hilbert–Schmidt orthogonal; each basis spans a (d − 1)-dimensional subspace inside the (d² − 1)-dimensional traceless space, forcing at most (d² − 1)/(d − 1) = d + 1 bases (our own). Determining the exact maximum in composite dimensions like d = 6 remains open.

**Wikipedia:** [Mutually unbiased bases](https://en.wikipedia.org/wiki/Mutually_unbiased_bases). It says: “In quantum information theory, a set of bases in Hilbert space Cd are said to be mutually unbiased if when a system is prepared in an eigenstate of one of the bases, then all outcomes of the measurement with respect to the other basis are predicted to occur with an equal probability of 1/d.”

**Sources:**

- W. K. Wootters and B. D. Fields, Optimal state-determination by mutually unbiased measurements, Ann. Physics 191 (1989), 363–381

### Separable states are exactly what local operations can prepare

**Remember:** Defining separable states as mixtures ∑ p<sub>i</sub> α<sub>i</sub> ⊗ β<sub>i</sub> matches local preparation using shared classical randomness.

*True by definition.* Rank \#8980. MSC 81P42 (Entanglement measures, concurrencies, separability criteria), 81P48. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite-dimensional bipartite state ρ is separable if it is a finite mixture of products, ρ = ∑ᵢ pᵢ αᵢ ⊗ βᵢ. Here the pᵢ are probabilities, and αᵢ and βᵢ are density operators of the two parties.

**Problem.** A state can be prepared from a product state by local operations and classical communication (LOCC) exactly when it is separable. So entanglement is the resource that these operations cannot create.

**How the definition helps.** In our own proof, one party draws the index i and sends it, and each party prepares its factor. Conversely, on each branch of a local protocol a product input stays a product, and forgetting the messages averages these products into a separable state.

**Wikipedia:** [Separable state](https://en.wikipedia.org/wiki/Separable_state). It says: “In terms of quantum channels, a separable state can be created from any other state using local actions and classical communication while an entangled state cannot.”

**Sources:**

- [R. F. Werner, Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model, Physical Review A 40 (1989), 4277–4281](https://doi.org/10.1103/PhysRevA.40.4277)

### The Rayleigh quotient makes every trial state an energy upper bound

**Remember:** Characterizing the ground energy as inf ⟨ψ, Hψ⟩/⟨ψ, ψ⟩ makes every trial wavefunction an exact upper bound.

*True by definition.* Rank \#2841. MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 81Q15. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a lower-bounded self-adjoint Hamiltonian H, the Rayleigh quotient of a nonzero trial vector ψ in its form domain is R(ψ) = ⟨ψ, Hψ⟩/⟨ψ, ψ⟩, and the ground-state energy is E<sub>0</sub> = inf<sub>ψ ≠ 0</sub> R(ψ).

**Problem.** Every nonzero trial vector ψ satisfies ⟨ψ, Hψ⟩/⟨ψ, ψ⟩ ≥ E<sub>0</sub>, with equality precisely on ground-state eigenvectors.

**How the definition helps.** Expanding ψ in the spectral measure of H makes R(ψ) a weighted average of energies ≥ E<sub>0</sub>, so the bound is immediate from the infimum definition (our own). The work shifts to choosing clever trial families that capture the ground state closely.

**Wikipedia:** [Rayleigh–Ritz method](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Ritz_method). It says: “In quantum mechanics, where a system of particles is described using a Hamiltonian, it uses trial wave functions to approximate the ground-state eigenfunction.”

**Sources:**

- W. Ritz, Über eine neue Methode zur Lösung gewisser Variationsprobleme der mathematischen Physik (1909)
- M. Reed and B. Simon, Methods of Modern Mathematical Physics IV: Analysis of Operators (1978)

### Local hidden-variable tables enforce the Bell–CHSH bound

**Remember:** Setting-independent randomness fixes ±1 tables A, B, C, D with A(C+D) + B(C−D) = ±2, forcing CHSH ≤ 2.

*Rules out counterexamples.* Rank \#3290. MSC 81Q65 (Alternative quantum mechanics (including hidden variables, etc.)). arXiv quant-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a local hidden-variable model, two observers share randomness that is independent of their settings, and each setting is 0 or 1. Each observer outputs a sign, +1 or −1, that depends only on the shared randomness, their own setting and their own private randomness.

**Problem.** Let E(x,y) be the mean product of the two signs at settings x and y. Every local hidden-variable model satisfies \|E(0,0) + E(0,1) + E(1,0) − E(1,1)\| ≤ 2.

**How the definition helps.** Fix all the randomness, so that one observer has signs A, B for the two settings and the other has C, D (our own). One of C+D and C−D is zero and the other is ±2, so A(C+D) + B(C−D) = ±2. Averaging over the randomness gives the bound. The definition excludes a box whose two signs differ exactly when both settings are 1, which reaches 4.

**Wikipedia:** [CHSH inequality](https://en.wikipedia.org/wiki/CHSH_inequality). It says: “the standard assumption of independence of the two sides, enabling us to obtain the joint probabilities of pairs of outcomes”

**Sources:**

- [John F. Clauser, Michael A. Horne, Abner Shimony and Richard A. Holt, Proposed Experiment to Test Local Hidden-Variable Theories (1969)](https://doi.org/10.1103/PhysRevLett.23.880)
- [Arthur Fine, Hidden Variables, Joint Probability, and the Bell Inequalities (1982)](https://doi.org/10.1103/PhysRevLett.48.291)

### Bloch states fiber periodic Hamiltonians into band spectra

**Remember:** Diagonalizing commuting lattice translations splits H into compact-resolvent fibers H(k) over the Brillouin torus.

*True by definition.* Rank \#4996. MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q10. arXiv cond-mat.mtrl-sci, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a Hamiltonian H = −Δ + V(x) invariant under a Bravais lattice Λ, a Bloch state is a joint eigenfunction ψ<sub>n,k</sub>(x) = e<sup>ik·x</sup> u<sub>n,k</sub>(x) with u<sub>n,k</sub> Λ-periodic and crystal momentum k in the Brillouin zone torus.

**Problem.** The spectrum of any periodic Schrödinger operator is a union of continuous energy bands E<sub>n</sub>(k) traced out as k varies across the Brillouin zone (Bloch's theorem).

**How the definition helps.** Because lattice translations commute with H and form an abelian group, the Floquet–Bloch Fourier transform turns H into a direct integral of elliptic operators H(k) = (−i∇ + k)² + V on one compact unit cell, each having purely discrete eigenvalues E<sub>n</sub>(k) (our own). Determining whether band gaps open or close moves into perturbation and inverse spectral theory.

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem). It says: “In condensed matter physics, Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions.”

**Sources:**

- F. Bloch, Über die Quantenmechanik der Elektronen in Kristallgittern, Z. Phys. 52 (1929), 555–600
- M. Reed and B. Simon, Methods of Modern Mathematical Physics IV (1978)

### Wick rotation turns oscillatory Minkowski propagators Euclidean

**Remember:** Continuing t = −iτ and k<sup>0</sup> = i k<sub>E</sub><sup>0</sup> turns −k² + m² − iε into positive k<sub>E</sub>² + m² with O(d) symmetry.

*Makes the theorem clean to state or prove.* Rank \#2194. MSC 81Q30 (Feynman integrals and graphs; applications of algebraic topology and algebraic geometry), 81S40, 81T08. arXiv hep-th, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Wick rotation analytically continues real time t = −iτ (and energy k<sup>0</sup> = i k<sub>E</sub><sup>0</sup>) by 90 degrees in the complex plane, bypassing the Feynman iε poles located in the second and fourth quadrants.

**Problem.** Every Feynman propagator and time-evolution weight e<sup>−iHt/ℏ</sup> transforms into a positive-definite Euclidean denominator (k<sub>E</sub>² + m²)⁻¹ or Gibbs damping factor e<sup>−Hτ/ℏ</sup> with full O(d) rotational symmetry.

**How the definition helps.** The Feynman iε prescription places the poles so the quarter-circle contour encloses no singularities, turning indefinite Minkowski squares into positive Euclidean norms by Cauchy's theorem (our own). Reconstructing Minkowski QFT back from Euclidean Schwinger functions moves the hard work into Osterwalder–Schrader reflection positivity.

**Wikipedia:** [Wick rotation](https://en.wikipedia.org/wiki/Wick_rotation). It says: “In physics, Wick rotation, named after Italian physicist Gian Carlo Wick, is a method of finding a solution to a mathematical problem in Minkowski space from a solution to a related problem in Euclidean space by means of a transformation that substitutes an imaginary-number variable for a real-number variable.”

**Sources:**

- G. C. Wick, Properties of Bethe-Salpeter wave functions, Phys. Rev. 96 (1954), 1124–1134

### Kinetic-momentum commutators turn magnetic orbits into Landau oscillators

**Remember:** Kinetic momenta Π<sub>j</sub> = p<sub>j</sub> − qA<sub>j</sub> obey \[Π<sub>x</sub>, Π<sub>y</sub>\] = iℏqB, turning H = (Π<sub>x</sub>² + Π<sub>y</sub>²)/2m into an oscillator.

*True by definition.* Rank \#3937. MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q05, 81V70. arXiv quant-ph, cond-mat.mes-hall. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a charged particle in a uniform 2D magnetic field B = ∂<sub>x</sub> A<sub>y</sub> − ∂<sub>y</sub> A<sub>x</sub>, the gauge-covariant kinetic momenta are Π<sub>x</sub> = p<sub>x</sub> − q A<sub>x</sub> and Π<sub>y</sub> = p<sub>y</sub> − q A<sub>y</sub>, with Hamiltonian H = (Π<sub>x</sub>² + Π<sub>y</sub>²)/(2m).

**Problem.** The energy spectrum of a 2D charged particle in a uniform magnetic field consists of infinitely degenerate Landau levels E<sub>n</sub> = ℏω<sub>c</sub>(n + ½) with ω<sub>c</sub> = \|qB\|/m.

**How the definition helps.** Because \[Π<sub>x</sub>, Π<sub>y</sub>\] = iℏqB is a nonzero constant independent of gauge, rescaling (Π<sub>x</sub> ± iΠ<sub>y</sub>)/√(2mℏω<sub>c</sub>) yields canonical ladder operators a, a† with H = ℏω<sub>c</sub>(a†a + ½) immediately (our own). The infinite degeneracy comes from the independent guiding-center coordinates that commute with both Π<sub>x</sub> and Π<sub>y</sub>.

**Wikipedia:** [Landau levels](https://en.wikipedia.org/wiki/Landau_levels). It says: “In quantum mechanics, the energies of cyclotron orbits of charged particles in a uniform magnetic field are quantized to discrete values, thus known as Landau levels. These levels are degenerate, with the number of electrons per level directly proportional to the strength of the applied magnetic field.”

**Sources:**

- L. D. Landau, Diamagnetismus der Metalle, Z. Phys. 64 (1930), 629–637

### Quantized Runge–Lenz vectors fix hydrogen's 1/n² spectrum algebraically

**Remember:** Rescaling the conserved Runge–Lenz vector M enlarges rotation symmetry to SO(4), fixing E<sub>n</sub> ∝ −1/n² by spin irreps.

*Makes the theorem clean to state or prove.* Rank \#3378. MSC 81Q05 (Closed and approximate solutions to the Schrödinger, Dirac, Klein-Gordon and other equations of quantum mechanics), 81R05. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the quantum Coulomb problem H = p²/2m − κ/r, the symmetrized Laplace–Runge–Lenz vector is M = ½(p × L − L × p) − mκ r/r, which commutes with H.

**Problem.** The bound-state energies of the hydrogen atom are E<sub>n</sub> = −mκ²/(2ℏ² n²) for positive integers n, each with orbital degeneracy n².

**How the definition helps.** On each negative-energy eigenspace E &lt; 0, rescaling A = M/√(−2mE) makes J\_± = (L ± A)/2 two commuting su(2) algebras with equal spin j = (n − 1)/2, whose Casimir identity directly fixes E<sub>n</sub> and dimension (2j + 1)² = n² (our own). The algebraic work goes into symmetrizing M so \[H, M\] = 0 holds quantum-mechanically.

**Wikipedia:** [Laplace–Runge–Lenz vector](https://en.wikipedia.org/wiki/Laplace%E2%80%93Runge%E2%80%93Lenz_vector). It says: “The LRL vector was essential in the first quantum mechanical derivation of the spectrum of the hydrogen atom, before the development of the Schrödinger equation.”

**Sources:**

- W. Pauli, Über das Wasserstoffspektrum vom Standpunkt der neuen Quantenmechanik, Z. Phys. 36 (1926), 336–363

### WKB phase matching yields Bohr–Sommerfeld quantization directly

**Remember:** Writing ψ = A e<sup>iS/ℏ</sup> splits Schrödinger into Hamilton–Jacobi and transport, fixing actions at 2πℏ(n + 1/2).

*Makes the theorem clean to state or prove.* Rank \#4594. MSC 81Q20 (Semiclassical techniques, including WKB and Maslov methods applied to problems in quantum theory), 34E20. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The WKB ansatz writes a 1D wave function as ψ(x) = A(x) e<sup>i S(x)/ℏ</sup> and expands in powers of ℏ, yielding the eikonal equation (S′)² = 2m(E − V) and amplitude A ∝ \|S′\|<sup>−1/2</sup>.

**Problem.** Matching WKB waves across two simple classical turning points quantizes semiclassical bound energies by the Bohr–Sommerfeld rule ∮ √(2m(E − V(x))) dx = 2πℏ(n + 1/2).

**How the definition helps.** Away from turning points the ansatz integrates the ODE explicitly, and connecting through Airy functions adds a −π/4 phase at each turning point so single-valuedness across a full cycle immediately forces ∮ p dx = 2πℏ(n + 1/2) (our own). Rigorous error control and higher-order tunneling move into exact complex-WKB and resurgence theory.

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “It is typically used for a semiclassical calculation in quantum mechanics in which the wave function is recast as an exponential function, semiclassically expanded, and then either the amplitude or the phase is taken to be changing slowly.”

**Sources:**

- M. V. Berry and K. E. Mount, Semiclassical approximations in wave mechanics, Rep. Prog. Phys. 35 (1972), 315–397

### Energy variance caps orthogonalization speed in Mandelstam–Tamm

**Remember:** The Fubini–Study speed ds/dt equals ΔE/ℏ, so reaching an orthogonal state at angle π/2 takes at least πℏ/(2ΔE).

*True by definition.* Rank \#7845. MSC 81Q93 (Quantum control), 81S07. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Along unitary evolution \|ψ(t)⟩ = e<sup>−iHt/ℏ</sup>\|ψ(0)⟩, the Bures–Fubini–Study angle from the initial state is θ(t) = arccos\|⟨ψ(0)\|ψ(t)⟩\| ∈ \[0, π/2\], and the energy spread is ΔE = √(⟨H²⟩ − ⟨H⟩²).

**Problem.** The minimum time T for a quantum state to evolve to an orthogonal state satisfies the Mandelstam–Tamm quantum speed limit T ≥ πℏ/(2ΔE).

**How the definition helps.** Applying Robertson's uncertainty inequality to H and the projector \|ψ(0)⟩⟨ψ(0)\| gives \|dθ/dt\| ≤ ΔE/ℏ immediately; integrating from θ = 0 to θ = π/2 yields T ≥ πℏ/(2ΔE) in two lines (our own). Sharper bounds for mixed states and open channels shift the work into generalized Bures and Fisher metrics.

**Wikipedia:** [Quantum speed limit](https://en.wikipedia.org/wiki/Quantum_speed_limit). It says: “In 1945, Leonid Mandelstam and Igor Tamm derived a time-energy uncertainty relation that bounds the speed of evolution in terms of the energy dispersion.”

**Sources:**

- L. Mandelstam and I. Tamm, The uncertainty relation between energy and time in nonrelativistic quantum mechanics, J. Phys. USSR 9 (1945), 249–254

### Gauge holonomy detects enclosed magnetic flux in field-free space

**Remember:** Loop holonomy exp(iq∮ A·dℓ/ℏ) sees enclosed magnetic flux by Stokes's theorem even where B vanishes locally.

*Makes the theorem clean to state or prove.* Rank \#4656. MSC 81Q70 (Differential geometric methods, including holonomy, Berry and Hannay phases, Aharonov-Bohm effect, etc. in quantum theory). arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The holonomy of a charge q around an oriented closed loop C is the phase exp(iq∮<sub>C</sub> A·dℓ/ℏ), where A is the magnetic vector potential. It depends on A along the whole loop, not on the magnetic field at the loop.

**Problem.** For a loop going once around an ideal solenoid, the holonomy is exp(iqΦ/ℏ), where Φ is the enclosed magnetic flux. This holds although the magnetic field on the loop can be zero.

**How the definition helps.** Stokes’ theorem turns the loop integral of A into the magnetic flux through a surface bounded by the loop (our own calculation). That surface crosses the solenoid’s interior, where the field is nonzero, so the flux is Φ.

**Wikipedia:** [Aharonov–Bohm effect](https://en.wikipedia.org/wiki/Aharonov%E2%80%93Bohm_effect). It says: “experiences a phase shift as a result of the enclosed magnetic field”

**Sources:**

- [Yakir Aharonov and David Bohm, Significance of Electromagnetic Potentials in the Quantum Theory (1959)](https://doi.org/10.1103/PhysRev.115.485)

### Unit-norm eigenstates differentiate energy without wave derivatives

**Remember:** For unit eigenstates H(λ)ψ = Eψ, differentiating ⟨ψ, Hψ⟩ cancels ψ′ terms, giving dE/dλ = ⟨ψ, (∂H/∂λ)ψ⟩.

*True by definition.* Rank \#7732. MSC 81Q15 (Perturbation theories for operators and differential equations in quantum theory), 81V55. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Consider a smooth family of self-adjoint Hamiltonians H(λ) with a smooth normalized eigenvector branch ψ(λ) satisfying H(λ)ψ(λ) = E(λ)ψ(λ) and ⟨ψ(λ), ψ(λ)⟩ = 1.

**Problem.** The energy derivative equals the expectation value of the Hamiltonian derivative: dE/dλ = ⟨ψ(λ), (∂H/∂λ)ψ(λ)⟩ (the Hellmann–Feynman theorem).

**How the definition helps.** Differentiating E = ⟨ψ, Hψ⟩ gives ⟨ψ′, Hψ⟩ + ⟨ψ, Hψ′⟩ + ⟨ψ, (∂H/∂λ)ψ⟩, and the first two terms equal E(d/dλ)⟨ψ, ψ⟩ = 0 by unit norm and self-adjointness (our own). Analytic perturbation theory is still needed to ensure a smooth branch at degeneracies.

**Wikipedia:** [Hellmann–Feynman theorem](https://en.wikipedia.org/wiki/Hellmann%E2%80%93Feynman_theorem). It says: “In quantum mechanics, the Hellmann–Feynman theorem relates the derivative of the total energy with respect to a parameter to the expectation value of the derivative of the Hamiltonian with respect to that same parameter.”

**Sources:**

- R. P. Feynman, Forces in Molecules, Physical Review 56 (1939), 340–343
- H. Hellmann, Einführung in die Quantenchemie (1937)

### Bohm's phase-gradient guidance makes \|ψ\|² equivariant along trajectories

**Remember:** Setting velocity v = (ℏ/m) Im(∇ψ/ψ) matches the Schrödinger probability current, preserving \|ψ\|² forever.

*True by definition.* Rank \#6007. MSC 81Q65 (Alternative quantum mechanics (including hidden variables, etc.)), 81P05. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In de Broglie–Bohm mechanics, N particles follow the deterministic guidance equation dq<sub>k</sub>/dt = (ℏ/m<sub>k</sub>) Im(∇<sub>k</sub> ψ / ψ) = ∇<sub>k</sub> S / m<sub>k</sub> driven by the wave function ψ = R e<sup>iS/ℏ</sup>.

**Problem.** If initial particle positions are distributed according to the Born density \|ψ(q, 0)\|², then their positions at every later time t remain distributed as \|ψ(q, t)\|² (quantum equivariance).

**How the definition helps.** Because the guidance velocity v = J/\|ψ\|² is defined directly as the quantum probability current divided by \|ψ\|², the classical transport equation ∂<sub>t</sub> ρ + ∇·(ρ v) = 0 coincides identically with the Schrödinger continuity equation for \|ψ\|² (our own). Global existence of trajectories avoiding wave-function nodes carries the rigorous PDE work.

**Wikipedia:** [De Broglie–Bohm theory](https://en.wikipedia.org/wiki/De_Broglie%E2%80%93Bohm_theory). It says: “The evolution over time of the configuration of all particles is defined by a guiding equation. The evolution of the wave function over time is given by the Schrödinger equation.”

**Sources:**

- D. Bohm, A suggested interpretation of the quantum theory in terms of 'hidden' variables I &amp; II, Phys. Rev. 85 (1952), 166–193
- D. Dürr, S. Goldstein, and N. Zanghì, Quantum equilibrium and the origin of absolute uncertainty, J. Stat. Phys. 67 (1992), 843–907

### Bounded 3D confinement gives quantum dots purely discrete spectra

**Remember:** Confining a particle to bounded 3D Ω makes the Dirichlet resolvent compact, forcing discrete energy levels.

*True by definition.* Rank \#4527. MSC 81Q37 (Quantum dots, waveguides, ratchets, etc.), 81Q10. arXiv cond-mat.mes-hall, quant-ph. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A quantum dot is modeled by the Dirichlet (or confining-potential) Schrödinger operator H = −(ℏ²/2m)Δ + V on a bounded three-dimensional region Ω ⊂ ℝ³.

**Problem.** Every bounded 3D quantum dot has purely discrete energy levels E<sub>1</sub> ≤ E<sub>2</sub> ≤ ⋯ → ∞ of finite multiplicity, behaving as an artificial atom whose optical gaps scale inversely with size squared.

**How the definition helps.** By the Rellich–Kondrachov theorem, the Sobolev form domain H<sub>0</sub>¹(Ω) embeds compactly into L²(Ω), so (H + 1)⁻¹ is a compact self-adjoint operator whose spectrum is automatically discrete (our own). Including electron-electron Coulomb interactions and realistic band mixing moves the work into few-body numerical diagonalization.

**Wikipedia:** [Quantum dot](https://en.wikipedia.org/wiki/Quantum_dot). It says: “In other words, a quantum dot can be defined as a structure on a semiconductor which is capable of confining electrons in three dimensions, enabling the ability to define discrete energy levels.”

**Sources:**

- L. Jacak, P. Hawrylak, and A. Wójs, Quantum Dots (1998)

### Partner Hamiltonians H\_− = A†A and H\_+ = AA† share positive spectra

**Remember:** Factoring H\_− = A†A and H\_+ = AA† gives AH\_− = H\_+A, pairing every positive eigenvalue of H\_− and H\_+.

*True by definition.* Rank \#8242. MSC 81Q60 (Supersymmetry and quantum mechanics), 81Q05. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In supersymmetric quantum mechanics, a pair of partner Hamiltonians is defined from a single operator A = d/dx + W(x) (with superpotential W) as H\_− = A†A and H\_+ = AA†.

**Problem.** The partner Hamiltonians H\_− and H\_+ have identical positive eigenvalues, with eigenstates paired by A and A†.

**How the definition helps.** If H\_−ψ = Eψ with E &gt; 0, then Aψ ≠ 0 (since ‖Aψ‖² = E‖ψ‖²) and H\_+(Aψ) = AA†Aψ = A(H\_−ψ) = E(Aψ); symmetrically A† maps back (our own). Only zero-energy states killed by A or A† can be unpaired.

**Wikipedia:** [Supersymmetric quantum mechanics](https://en.wikipedia.org/wiki/Supersymmetric_quantum_mechanics). It says: “An introductory theorem shows that for every eigenstate of one Hamiltonian, its partner Hamiltonian has a corresponding eigenstate with the same energy.”

**Sources:**

- E. Witten, Dynamical breaking of supersymmetry, Nuclear Physics B 188 (1981), 513–554
- F. Cooper, A. Khare, and U. Sukhatme, Supersymmetry and quantum mechanics, Physics Reports 251 (1995), 267–385

### Normal ordering kills every nonempty vacuum expectation

**Remember:** Putting creation left of annihilation operators makes every nonempty word annihilate the vacuum on one side.

*True by definition.* Rank \#4075. MSC 81Q12 (Nonselfadjoint operator theory in quantum theory including creation and destruction operators), 81T10. arXiv hep-th, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Normal ordering rewrites a product of creation and annihilation operators with all creation operators to the left of all annihilation operators. It adds no commutator terms, and it puts a minus sign for each exchange of two fermion operators. The vacuum is the state that every annihilation operator sends to zero.

**Problem.** The vacuum expectation of every nonempty normal-ordered word is zero.

**How the definition helps.** A normal-ordered word with an annihilation operator ends in one, which sends the vacuum on the right to zero (our own proof). A word with only creation operators sends the vacuum on the left to zero, since the adjoint of a creation operator is an annihilation operator.

**Wikipedia:** [Normal order](https://en.wikipedia.org/wiki/Normal_order). It says: “The vacuum expectation value of a normal ordered product of creation and annihilation operators is zero.”

**Sources:**

- [G. C. Wick, The Evaluation of the Collision Matrix (1950)](https://doi.org/10.1103/PhysRev.80.268)

### Clifford gamma matrices take the square root of Klein–Gordon

**Remember:** Requiring {γ<sup>μ</sup>, γ<sup>ν}</sup> = 2η<sup>μν</sup>I makes the first-order Dirac operator square directly to Klein–Gordon.

*True by definition.* Rank \#373. MSC 81R20 (Covariant wave equations in quantum theory, relativistic quantum mechanics), 81R25, 15A66. arXiv hep-th, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Dirac gamma matrices γ⁰, γ¹, γ², γ³ are 4×4 matrices generating the Clifford algebra Cl<sub>1,3</sub>(ℝ) via the anticommutation relation γ<sup>μ</sup> γ<sup>ν</sup> + γ<sup>ν</sup> γ<sup>μ</sup> = 2η<sup>μν</sup>I. The free Dirac equation is (iγ<sup>μ</sup> ∂\_μ − m)ψ = 0.

**Problem.** Every component of a solution to the first-order Dirac equation automatically solves the relativistic Klein–Gordon equation (□ + m²)ψ = 0.

**How the definition helps.** Multiplying by (−iγ<sup>ν</sup> ∂\_ν − m) gives (γ<sup>μ</sup> γ<sup>ν</sup> ∂\_μ ∂\_ν + m²)ψ = (½{γ<sup>μ</sup>, γ<sup>ν}∂\_μ</sup> ∂\_ν + m²)ψ = (□ + m²)ψ immediately (our own). Minimal 4×4 representation theory then forces four-component spinors with spin-½ and antimatter.

**Wikipedia:** [Dirac equation](https://en.wikipedia.org/wiki/Dirac_equation), [Gamma matrices](https://en.wikipedia.org/wiki/Gamma_matrices). It says: “By squaring this operator and demanding that it reduces to the Klein–Gordon equation, Dirac found that the variables must satisfy α<sub>i</sub>² = 1 and α<sub>i</sub> α<sub>j</sub> + α<sub>j</sub> α<sub>i</sub> = 0 if i ≠ j.”

**Sources:**

- P. A. M. Dirac, The Quantum Theory of the Electron, Proc. R. Soc. Lond. A 117 (1928), 610–624

### Spherical tensor operators factor matrix elements via Wigner–Eckart

**Remember:** Defining T<sub>q</sub><sup>(k)</sup> by SU(2) commutators makes T<sub>q</sub><sup>(k)</sup>\|j'm'⟩ an intertwiner, factoring Clebsch–Gordan out.

*True by definition.* Rank \#2737. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 22E70, 81V60. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A spherical tensor operator of rank k is a (2k + 1)-tuple {T<sub>q</sub><sup>(k)</sup>} satisfying the same su(2) commutation relations \[J<sub>z</sub>, T<sub>q</sub><sup>(k)</sup>\] = q T<sub>q</sub><sup>(k)</sup> and \[J\_±, T<sub>q</sub><sup>(k)</sup>\] = √(k(k+1) − q(q±1)) T<sub>q±1</sub><sup>(k)</sup> as angular-momentum states.

**Problem.** Every matrix element factors as ⟨j m\|T<sub>q</sub><sup>(k)</sup>\|j′ m′⟩ = ⟨j′ m′; k q\|j m⟩ ⟨j‖T<sup>(k)</sup>‖j′⟩, separating orientation-dependent Clebsch–Gordan geometry from one reduced scalar (the Wigner–Eckart theorem).

**How the definition helps.** The defining commutators make \|k q⟩ ⊗ \|j′ m′⟩ ↦ T<sub>q</sub><sup>(k)</sup>\|j′ m′⟩ an SU(2)-equivariant map; since V<sub>j</sub> appears at most once in V<sub>k</sub> ⊗ V<sub>j′</sub>, Schur's lemma forces it to be a scalar multiple of the Clebsch–Gordan projection (our own). All dynamics concentrates into computing the single reduced matrix element ⟨j‖T<sup>(k)</sup>‖j′⟩.

**Wikipedia:** [Wigner–Eckart theorem](https://en.wikipedia.org/wiki/Wigner%E2%80%93Eckart_theorem). It says: “It states that matrix elements of spherical tensor operators in the basis of angular momentum eigenstates can be expressed as the product of two factors, one of which is independent of angular momentum orientation, and the other a Clebsch–Gordan coefficient.”

**Sources:**

- E. P. Wigner, Group Theory and Its Application to the Quantum Mechanics of Atomic Spectra (1959)

### Central Casimir operators label irreducible multiplets by scalars

**Remember:** Contracting generators with the inverse Killing form puts C = ∑ g<sup>ab</sup> T<sub>a</sub> T<sub>b</sub> in the center for Schur.

*True by definition.* Rank \#1142. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 17B35, 22E30. arXiv math-ph, math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a semisimple Lie algebra g with Killing form g<sub>ab</sub> and basis {T<sub>a</sub>}, the quadratic Casimir element is C = ∑ g<sup>ab</sup> T<sub>a</sub> T<sub>b</sub> in the center of the universal enveloping algebra U(g).

**Problem.** Every Casimir operator commutes with all symmetry generators and acts as a single invariant scalar (such as j(j + 1) for J² or mass squared P\_μ P<sup>μ</sup>) on every irreducible multiplet.

**How the definition helps.** Because the Killing form is ad-invariant, \[T<sub>c</sub>, C\] = 0 holds algebraically, and Schur's lemma immediately forces any central operator on an irreducible representation to be scalar multiplication (our own). Computing all higher Casimir invariants and their exact eigenvalues moves into the Harish-Chandra isomorphism.

**Wikipedia:** [Casimir element](https://en.wikipedia.org/wiki/Casimir_element). It says: “In mathematics, a Casimir element (also known as a Casimir invariant or Casimir operator) is a distinguished element of the center of the universal enveloping algebra of a Lie algebra. A prototypical example is the squared angular momentum operator, which is a Casimir element of the three-dimensional rotation group.”

**Sources:**

- H. B. G. Casimir, Über die Konstruktion einer zu den irreduziblen Darstellungen halbeinfacher kontinuierlicher Gruppen gehörigen Differentialgleichung, Proc. Roy. Acad. Amsterdam 34 (1931), 844–846

### The Dirac adjoint ψ̄ = ψ†γ<sup>0</sup> yields a positive conserved current

**Remember:** Setting ψ̄ = ψ†γ<sup>0</sup> cancels non-unitary Lorentz boosts so j<sup>μ</sup> = ψ̄ γ<sup>μ</sup> ψ is covariant with j<sup>0</sup> = ψ†ψ ≥ 0.

*True by definition.* Rank \#1315. MSC 81R20 (Covariant wave equations in quantum theory, relativistic quantum mechanics), 81R25. arXiv hep-th, quant-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a four-component Dirac spinor solving (iγ<sup>μ</sup> ∂\_μ − m)ψ = 0, the Dirac adjoint is ψ̄ = ψ† γ<sup>0</sup>, and the Dirac four-current is j<sup>μ</sup> = ψ̄ γ<sup>μ</sup> ψ.

**Problem.** The bilinear ψ̄ ψ is a Lorentz scalar, j<sup>μ</sup> is a Lorentz four-vector satisfying ∂\_μ j<sup>μ</sup> = 0, and its time component j<sup>0</sup> = ψ† ψ is strictly nonnegative.

**How the definition helps.** Because finite-dimensional spinor Lorentz boosts S(Λ) satisfy S† γ<sup>0</sup> = γ<sup>0</sup> S⁻¹, multiplying by γ<sup>0</sup> cancels the non-unitary boost factor while (γ<sup>0</sup>)² = I keeps j<sup>0</sup> = ψ† ψ ≥ 0, and combining the Dirac equation with its adjoint proves ∂\_μ j<sup>μ</sup> = 0 in two lines (our own). Handling negative-energy solutions moves into second quantization and antiparticles.

**Wikipedia:** [Dirac equation](https://en.wikipedia.org/wiki/Dirac_equation). It says: “In particle physics, the Dirac equation is a relativistic wave equation derived by British physicist Paul Dirac in 1928. The equation also implied the existence of a new form of matter, antimatter, previously unsuspected and unobserved.”

**Sources:**

- P. A. M. Dirac, The quantum theory of the electron, Proc. Roy. Soc. A 117 (1928), 610–624

### Rotation generators fix angular momentum commutators

**Remember:** Defining angular momentum J<sub>k</sub> as iℏ times the infinitesimal rotation generator forces \[J<sub>i</sub>, J<sub>j</sub>\] = iℏε<sub>ijk</sub>J<sub>k</sub>.

*True by definition.* Rank \#3246. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81S05, 22E70. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Angular momentum about an axis is the generator of rotations: iħ times the derivative at zero angle of the unitary rotation operator about that axis. This definition covers spin as well as orbital motion.

**Problem.** On states where all the products are defined, orbital, spin, and total angular momentum satisfy \[J₁, J₂\] = iħJ₃ and the cyclic versions. The commutator \[A, B\] means AB − BA.

**How the definition helps.** Differentiating a rotation representation preserves the Lie brackets, which measure how small rotations fail to commute (our own). For spin, use the double cover of the rotation group, which has the same brackets (our own). With the orbital formula r × p one must instead compute from the position and momentum commutators.

**Wikipedia:** [Angular momentum operator](https://en.wikipedia.org/wiki/Angular_momentum_operator). It says: “The most general and fundamental definition of angular momentum is as the generator of rotations.”

**Sources:** none listed.

### Highest-weight coupling decomposes tensor products of SU(2) spins

**Remember:** Counting total J<sub>z</sub> weights in V<sub>j<sub>1</sub></sub> ⊗ V<sub>j<sub>2</sub></sub> peels off highest weights to give ⊕ V<sub>j</sub> cleanly.

*Makes the theorem clean to state or prove.* Rank \#3804. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 22E70. arXiv quant-ph, math.RT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Clebsch–Gordan coefficients ⟨j<sub>1</sub> m<sub>1</sub>; j<sub>2</sub> m<sub>2</sub>\|j m⟩ are the entries of the unitary change of basis between the uncoupled product basis \|j<sub>1</sub> m<sub>1</sub>⟩ ⊗ \|j<sub>2</sub> m<sub>2</sub>⟩ and the coupled eigenstates of total J² and J<sub>z</sub> = J<sub>1z</sub> + J<sub>2z</sub>.

**Problem.** The tensor product of two irreducible SU(2) spin multiplets decomposes multiplicity-free as V<sub>j<sub>1</sub></sub> ⊗ V<sub>j<sub>2</sub></sub> ≅ ⊕<sub>j=\|j<sub>1</sub> − j<sub>2</sub>\|</sub><sup>j<sub>1</sub> + j<sub>2</sub></sup> V<sub>j</sub>.

**How the definition helps.** Because total J<sub>z</sub> adds eigenvalues m = m<sub>1</sub> + m<sub>2</sub>, the multiplicity of each m counts diagonals of a (2j<sub>1</sub> + 1) × (2j<sub>2</sub> + 1) rectangle, which peels off one highest-weight ladder V<sub>j</sub> for each integer j from j<sub>1</sub> + j<sub>2</sub> down to \|j<sub>1</sub> − j<sub>2</sub>\| (our own). Computing closed-form 3j and 6j recoupling formulas carries the combinatorial work.

**Wikipedia:** [Clebsch–Gordan coefficients](https://en.wikipedia.org/wiki/Clebsch%E2%80%93Gordan_coefficients). It says: “In physics, the Clebsch–Gordan (CG) coefficients are numbers that arise in angular momentum coupling in quantum mechanics. They appear as the expansion coefficients of total angular momentum eigenstates in an uncoupled tensor product basis.”

**Sources:**

- A. R. Edmonds, Angular Momentum in Quantum Mechanics (1957)

### Annihilation eigenstates stay coherent and saturate uncertainty

**Remember:** Defining coherent states by a\|α⟩ = α\|α⟩ saturates uncertainty and orbits classically as α e<sup>−iωt</sup>.

*True by definition.* Rank \#5216. MSC 81R30 (Coherent states), 81V80. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A canonical coherent state \|α⟩ (for α ∈ ℂ) is a normalized eigenstate of the harmonic oscillator lowering operator: a\|α⟩ = α\|α⟩.

**Problem.** Every coherent state achieves minimum uncertainty Δx Δp = ℏ/2 and evolves under H = ℏω(a†a + ½) simply by rotating α to α e<sup>−iωt</sup>.

**How the definition helps.** Because (a − α)\|α⟩ = 0, the Cauchy–Schwarz bound in the uncertainty proof becomes an equality automatically, and e<sup>−iωta†a</sup> a e<sup>iωta†a</sup> = e<sup>iωt</sup>a shows e<sup>−iωta†a</sup>\|α⟩ is still an a-eigenstate with eigenvalue α e<sup>−iωt</sup> (our own). Overcompleteness and completeness of the family follow from their Poisson Fock expansion.

**Wikipedia:** [Coherent state](https://en.wikipedia.org/wiki/Coherent_state). It says: “These states, expressed as eigenvectors of the lowering operator and forming an overcomplete family, were introduced in the early papers of John R. Klauder.”

**Sources:**

- R. J. Glauber, Coherent and Incoherent States of the Radiation Field, Physical Review 131 (1963), 2766–2788
- E. Schrödinger, Der stetige Übergang von der Mikro- zur Makromechanik (1926)

### Defining c-number contractions turns operator products into Wick's sum

**Remember:** Defining contraction A•B = T(AB) − :AB: as a scalar reduces any time-ordered product to pairwise sums by induction.

*True by definition.* Rank \#3583. MSC 81S05 (Commutation relations and statistics as related to quantum mechanics (general)), 81T18. arXiv hep-th, quant-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For free linear field operators (creation plus annihilation parts), the Wick contraction of two operators is the c-number difference A•B = T(AB) − :AB: between their time-ordered and normal-ordered products.

**Problem.** Every time-ordered product of free fields equals the sum of normal-ordered products over all partial and full pairwise contractions, so vacuum expectations reduce purely to full pairings (Wick's theorem).

**How the definition helps.** Because moving an annihilation operator past a creation operator produces a scalar commutator or anticommutator, one-step induction pulls out each contraction cleanly while vacuum expectations kill every uncontracted normal-ordered term (our own). Turning these pairings into renormalized amplitudes for interacting fields moves into perturbation theory.

**Wikipedia:** [Wick's theorem](https://en.wikipedia.org/wiki/Wick%27s_theorem). It says: “In perturbative quantum field theory, Wick's theorem is used to quickly rewrite each time ordered summand in the Dyson series as a sum of normal ordered terms.”

**Sources:**

- G. C. Wick, The evaluation of the collision matrix, Phys. Rev. 80 (1950), 268–272

### Action-weighted path sums recover classical trajectories by stationary phase

**Remember:** Weighting every path by e<sup>i S\[q\]/ℏ</sup> cancels non-stationary oscillations as ℏ → 0, leaving Hamilton's δS = 0 paths.

*Makes the theorem clean to state or prove.* Rank \#3069. MSC 81S40 (Path integrals in quantum mechanics), 81Q20. arXiv quant-ph, hep-th. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Feynman's path-integral formulation, the transition amplitude from q<sub>i</sub> to q<sub>f</sub> is the sum over all histories weighted by e<sup>i S\[q\]/ℏ</sup>, where S\[q\] = ∫ L(q, q̇) dt is the classical action.

**Problem.** In the semiclassical limit ℏ → 0, the path integral concentrates around paths satisfying Hamilton's principle of stationary action δS = 0, recovering Euler–Lagrange classical mechanics directly.

**How the definition helps.** Whenever δS ≠ 0, neighboring paths differ in phase S/ℏ rapidly as ℏ → 0 and interfere destructively, whereas paths near δS = 0 add coherently with quadratic Van Vleck fluctuation prefactor (our own). Turning the oscillatory formal sum into rigorous infinite-dimensional analysis remains subtle outside Euclidean Feynman–Kac or finite-dimensional stationary phase.

**Wikipedia:** [Path-integral formulation](https://en.wikipedia.org/wiki/Path-integral_formulation). It says: “The path-integral formulation of quantum mechanics generalizes the action principle of classical mechanics. It replaces the classical notion of a single, unique classical trajectory for a system with a sum, or functional integral, over an infinity of quantum-mechanically possible trajectories to compute a quantum amplitude.”

**Sources:**

- R. P. Feynman, Space-time approach to non-relativistic quantum mechanics, Rev. Mod. Phys. 20 (1948), 367–387
- R. P. Feynman and A. R. Hibbs, Quantum Mechanics and Path Integrals (1965)

### Heisenberg evolution makes expectation values obey Hamilton's equations

**Remember:** Defining dA/dt = (iℏ)⁻¹\[A, H\] makes Ehrenfest's theorem d⟨A⟩/dt = (iℏ)⁻¹⟨\[A, H\]⟩ mirror classical Poisson brackets.

*True by definition.* Rank \#3540. MSC 81S08 (Canonical quantization), 81Q05. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the Heisenberg picture, an observable A evolves by A(t) = e<sup>itH/ℏ</sup> A e<sup>−itH/ℏ</sup>, satisfying the Heisenberg equation of motion dA/dt = (iℏ)⁻¹\[A, H\] + ∂A/∂t.

**Problem.** Expectation values obey Ehrenfest's theorem: d⟨x⟩/dt = ⟨p⟩/m and d⟨p⟩/dt = −⟨V′(x)⟩ for H = p²/2m + V(x).

**How the definition helps.** Taking the expectation of the Heisenberg equation immediately gives d⟨A⟩/dt = (iℏ)⁻¹⟨\[A, H\]⟩, and the canonical commutator \[x, p\] = iℏ turns \[x, H\] and \[p, H\] directly into p/m and −V′(x) (our own). Classical trajectories still diverge from ⟨x⟩ unless V is quadratic or the wavepacket stays narrow.

**Wikipedia:** [Ehrenfest theorem](https://en.wikipedia.org/wiki/Ehrenfest_theorem). It says: “It is most apparent in the Heisenberg picture of quantum mechanics, where it amounts to just the expectation value of the Heisenberg equation of motion.”

**Sources:**

- P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik (1927)

### Occupation-number operators turn many-body systems into mode algebras

**Remember:** Building N-body Fock states via a<sub>k</sub>† makes one-body operators ∑ h<sub>ij</sub> a<sub>i</sub>† a<sub>j</sub> and conserves N visibly.

*Makes the theorem clean to state or prove.* Rank \#2494. MSC 81S05 (Commutation relations and statistics as related to quantum mechanics (general)), 81V70. arXiv quant-ph, cond-mat.str-el. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Second quantization represents indistinguishable many-body states in Fock space by applying mode creation operators a<sub>k</sub>† to the vacuum \|0⟩, lifting one-body operators to ∑ h<sub>ij</sub> a<sub>i</sub>† a<sub>j</sub> and pair interactions to ½ ∑ V<sub>ijkl</sub> a<sub>i</sub>† a<sub>j</sub>† a<sub>l</sub> a<sub>k</sub>.

**Problem.** Exchange symmetry is built automatically into the commutation or anticommutation relations of a<sub>k</sub>, a<sub>k</sub>†, and particle-number conservation reduces to matching creation and annihilation counts.

**How the definition helps.** Because N = ∑ a<sub>k</sub>† a<sub>k</sub> satisfies \[N, a<sub>i</sub>† a<sub>j</sub>\] = 0 directly from the CCR/CAR relations, every Hamiltonian with equal numbers of creation and annihilation operators conserves total particle number in one line (our own). Diagonalizing interacting pair terms moves into Bogoliubov, Hartree–Fock, or Bethe methods.

**Wikipedia:** [Second quantization](https://en.wikipedia.org/wiki/Second_quantization). It says: “The second quantization formalism introduces the creation and annihilation operators to construct and handle the Fock states, providing useful tools to the study of the quantum many-body theory.”

**Sources:**

- P. A. M. Dirac, The quantum theory of the emission and absorption of radiation, Proc. Roy. Soc. A 114 (1927), 243–265

### Anticommutator covariance tightens uncertainty to Robertson–Schrödinger

**Remember:** Splitting ⟨ΔA ψ, ΔB ψ⟩ into real anticommutator and imaginary commutator sharpens Cauchy–Schwarz cleanly.

*True by definition.* Rank \#6439. MSC 81S07 (Uncertainty relations, also entropic), 81S30. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For centered observables ΔA = A − ⟨A⟩ and ΔB = B − ⟨B⟩, their symmetrized covariance is Cov(A, B) = ½⟨{ΔA, ΔB}⟩, the real part of the complex inner product ⟨ΔA ψ, ΔB ψ⟩.

**Problem.** Every quantum state satisfies the Robertson–Schrödinger uncertainty inequality (ΔA)²(ΔB)² ≥ \|½⟨\[A, B\]⟩\|² + \|½⟨{ΔA, ΔB}⟩\|², which is invariant under linear symplectic canonical transformations.

**How the definition helps.** Decomposing \|⟨ΔA ψ, ΔB ψ⟩\|² = (Re ⟨ΔA ψ, ΔB ψ⟩)² + (Im ⟨ΔA ψ, ΔB ψ⟩)² keeps both the real covariance and imaginary commutator parts of Cauchy–Schwarz instead of discarding the real part (our own). Saturating the tightened inequality characterizes squeezed Gaussian states cleanly.

**Wikipedia:** [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle). It says: “More formally, the uncertainty principle is any of a variety of mathematical inequalities asserting a fundamental limit to the product of the accuracy of certain related pairs of measurements on a quantum system, such as position, x, and momentum, p.”

**Sources:**

- E. Schrödinger, Zum Heisenbergschen Unschärfeprinzip, Sitzungsber. Preuss. Akad. Wiss. 19 (1930), 296–303

### Coherent-state expectation makes the Husimi Q function nonnegative

**Remember:** Defining Q(α) = π⁻¹ ⟨α\|ρ\|α⟩ directly as a coherent-state expectation guarantees Q(α) ≥ 0 everywhere on phase space.

*True by definition.* Rank \#9233. MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics), 81R30. arXiv quant-ph, physics.optics. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Husimi Q representation of a bosonic density operator ρ is the phase-space function Q(α) = π⁻¹ ⟨α\|ρ\|α⟩ evaluated on canonical coherent states \|α⟩.

**Problem.** Unlike the Wigner function, the Husimi Q function is everywhere nonnegative, bounded by 1/π, integrates to 1, and computes anti-normally ordered operator expectations as ordinary integrals.

**How the definition helps.** Because ρ ≥ 0 is positive semidefinite, ⟨α\|ρ\|α⟩ ≥ 0 holds immediately by definition, while completeness π⁻¹ ∫ \|α⟩⟨α\| d²α = I guarantees ∫ Q(α) d²α = Tr(ρ) = 1 (our own). Expressing Q as a Gaussian Weierstrass smoothing of the Wigner function connects it directly to Wehrl entropy bounds.

**Wikipedia:** [Husimi Q representation](https://en.wikipedia.org/wiki/Husimi_Q_representation). It says: “The Husimi Q representation, introduced by Kôdi Husimi in 1940, is a quasiprobability distribution commonly used in quantum mechanics to represent the phase space distribution of a quantum state such as light in the phase space formulation.”

**Sources:**

- K. Husimi, Some formal properties of the density matrix, Proc. Phys.-Math. Soc. Japan 22 (1940), 264–314

### Jordan–Wigner parity strings turn 1D spins into fermions

**Remember:** Multiplying site j's lowering operator by earlier ±1 parity signs turns distant spin commutators into anticommutators.

*Rules out counterexamples.* Rank \#7974. MSC 81T25 (Quantum field theory on lattices), 81R15, 82B23. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On an ordered finite chain of two-state spins, the Jordan–Wigner operator aⱼ is a product of operators at site j and at all earlier sites. At site j it is the lowering operator L, which sends the upper state to the lower state and the lower state to zero. At every earlier site it is the diagonal sign operator with entries +1 and −1.

**Problem.** For every pair of sites j and k, the Jordan–Wigner operators satisfy aⱼaₖ + aₖaⱼ = 0 and aⱼaₖ\* + aₖ\*aⱼ = δⱼₖI. Here δⱼₖ is 1 for j = k and 0 otherwise.

**How the definition helps.** For j &lt; k, aₖ contains the sign operator at site j, which anticommutes with the lowering operator there (our own calculation). So swapping aⱼ and aₖ gives one minus sign. Bare lowering operators at different sites would commute instead. For j = k the earlier sign operators square to the identity, leaving L² = 0 and LL\* + L\*L = I.

**Wikipedia:** [Jordan–Wigner transformation](https://en.wikipedia.org/wiki/Jordan%E2%80%93Wigner_transformation). It says: “The transformed spin operators now have the appropriate fermionic canonical anti-commutation relations”

**Sources:**

- [Pascual Jordan and Eugene Wigner, Über das Paulische Äquivalenzverbot (1928)](https://doi.org/10.1007/BF01331938)

### Fermi's golden rule turns weak continuum transitions into a constant decay rate

**Remember:** Taking the long-time sinc² limit over a continuum of final states reduces decay rates directly to (2π/ℏ)\|⟨f\|V\|i⟩\|² ρ(E<sub>f</sub>).

*Makes the theorem clean to state or prove.* Rank \#2565. MSC 81U90 (Particle decays), 81Q15. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In first-order time-dependent perturbation theory for a discrete state \|i⟩ weakly coupled by V to a continuum of final states with density ρ(E), Fermi's golden rule defines the transition rate as the long-time limit of P<sub>i→f</sub>(t)/t.

**Problem.** Because the sinc² energy kernel sharpens into a Dirac delta 2πt δ(E<sub>f</sub> − E<sub>i</sub>)/ℏ, the transition probability grows linearly in time with constant decay rate Γ = (2π/ℏ) \|⟨f\|V\|i⟩\|² ρ(E<sub>f</sub>).

**How the definition helps.** Squaring the first-order amplitude ∫<sub>0</sub><sup>t</sup> e<sup>iωs</sup> ds produces 4 sin²(ωt/2)/ω² → 2πt δ(ω), so integrating over the smooth continuum density ρ(E) replaces t-oscillations by a constant rate immediately (our own). Justifying exponential decay beyond short-to-intermediate times requires complex resonance analysis.

**Wikipedia:** [Fermi's golden rule](https://en.wikipedia.org/wiki/Fermi%27s_golden_rule). It says: “In quantum physics, Fermi's golden rule is a formula that describes the transition rate (the probability of a transition per unit time) from one energy eigenstate of a quantum system to a group of energy eigenstates in a continuum, as a result of a weak perturbation.”

**Sources:**

- P. A. M. Dirac, The Quantum Theory of the Emission and Absorption of Radiation, Proc. R. Soc. Lond. A 114 (1927), 243–265

### The WKB exponential phase turns barrier tunneling into an action integral

**Remember:** Writing ψ = exp(iS/ℏ) makes classically forbidden barriers exponentially damped with transmission T ≈ exp(−2∫κ dx).

*Makes the theorem clean to state or prove.* Rank \#6365. MSC 81U26 (Tunneling in quantum theory), 81Q20. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The WKB approximation represents the 1D Schrödinger wavefunction in exponential phase-amplitude form ψ(x) = exp(i S(x)/ℏ) and expands S(x) = S<sub>0</sub> + ℏ S<sub>1</sub> + ⋯ in powers of ℏ.

**Problem.** Across a classically forbidden potential barrier V(x) &gt; E between turning points x<sub>1</sub> and x<sub>2</sub>, the tunneling probability is governed immediately by the Gamow factor T ≈ exp(−(2/ℏ) ∫<sub>x<sub>1</sub></sub><sup>x<sub>2</sub></sup> √(2m(V(x) − E)) dx).

**How the definition helps.** Substituting ψ = exp(iS/ℏ) turns the Schrödinger ODE into a Riccati equation whose leading term gives (S<sub>0</sub>′)² = 2m(E − V), making the exponent purely real and decaying inside the barrier (our own). Connecting oscillatory and decaying branches across turning points requires Airy-function connection formulas.

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “It is typically used for a semiclassical calculation in quantum mechanics in which the wave function is recast as an exponential function, semiclassically expanded, and then either the amplitude or the phase is taken to be changing slowly.”

**Sources:**

- G. Wentzel, Eine Verallgemeinerung der Quantenbedingungen für die Zwecke der Wellenmechanik, Z. Phys. 38 (1926), 518–529

### Scattering length collapses universal low-energy scattering into one parameter

**Remember:** Defining a by lim<sub>k→0</sub> k cot δ<sub>0</sub> = −1/a fixes the universal low-energy cross section σ = 4πa².

*Makes the theorem clean to state or prove.* Rank \#7573. MSC 81U05 (2-body potential quantum scattering theory), 81V73. arXiv quant-ph, cond-mat.quant-gas. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a short-range central potential decaying faster than r<sup>−3</sup>, the s-wave scattering length a is defined by the zero-energy limit −1/a = lim<sub>k→0</sub> k cot δ<sub>0</sub>(k) of the l = 0 phase shift.

**Problem.** As k → 0, the total elastic cross section converges to σ<sub>e</sub> = 4πa² independent of microscopic potential details, and a large positive scattering length a ≫ r<sub>0</sub> forces a universal shallow bound state at E<sub>b</sub> = −ℏ²/(2ma²).

**How the definition helps.** Because higher partial waves vanish as k<sup>2l+1</sup> and s-wave amplitude f<sub>0</sub> = (k cot δ<sub>0</sub> − ik)⁻¹ reduces to −a as k → 0, all microscopic details collapse into one pole position k = i/a (our own). Extracting next-order effective range corrections uses the Bethe–Schwinger expansion.

**Wikipedia:** [Scattering length](https://en.wikipedia.org/wiki/Scattering_length). It says: “The scattering length in quantum mechanics describes low-energy scattering. The elastic cross section, σe, at low energies is determined solely by the scattering length: limk→0σe=4πa2.”

**Sources:**

- H. A. Bethe, Theory of the Effective Range in Nuclear Scattering, Phys. Rev. 76 (1949), 38–50

### The Born approximation turns weak scattering into the potential's Fourier transform

**Remember:** Substituting the free incident wave into Lippmann–Schwinger makes f(k′, k) proportional to the Fourier transform of V.

*True by definition.* Rank \#3955. MSC 81U05 (2-body potential quantum scattering theory), 74J20. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The first Born approximation replaces the unknown exact scattering state ψ(r) inside the Lippmann–Schwinger integral equation by the known incident plane wave e<sup>ik·r</sup>.

**Problem.** For weak or high-energy scattering, the scattering amplitude f(k′, k) = −(m/(2πℏ²)) ∫ e<sup>−i(k′−k)·r</sup> V(r) d³r is directly proportional to the Fourier transform of the potential at momentum transfer q = k′ − k.

**How the definition helps.** Replacing ψ with e<sup>ik·r</sup> removes the unknown state from the integrand immediately, turning the integral equation into a single Fourier integral of V(r) (our own). Bounding the remainder and proving convergence of the full Born series uses operator norms of the free resolvent.

**Wikipedia:** [Born approximation](https://en.wikipedia.org/wiki/Born_approximation). It says: “Generally in scattering theory and in particular in quantum mechanics, the Born approximation consists of taking the incident field in place of the total field as the driving field at each point in the scatterer.”

**Sources:**

- M. Born, Quantenmechanik der Stoßvorgänge, Z. Phys. 38 (1926), 803–827

### Quadratic short-time survival lets frequent measurements freeze quantum decay

**Remember:** Because unitary survival starts as 1 − (ΔE·t/ℏ)², N projective checks over time T keep survival at (1 − O(1/N²))<sup>N</sup> → 1.

*True by definition.* Rank \#5899. MSC 81U90 (Particle decays), 81P15. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For an unstable state \|ψ<sub>0</sub>⟩ in the domain of a self-adjoint Hamiltonian H, the unitary survival probability is P(t) = \|⟨ψ<sub>0</sub>\|e<sup>−iHt/ℏ</sup>\|ψ<sub>0</sub>⟩\|², subjected to N repeated projective survival measurements at intervals τ = T/N.

**Problem.** In the quantum Zeno effect, repeated projective measurements suppress decay completely: as N → ∞, the probability of remaining in \|ψ<sub>0</sub>⟩ at fixed time T converges to 1.

**How the definition helps.** Expanding e<sup>−iHτ/ℏ</sup> to second order yields P(τ) = 1 − (ΔE/ℏ)² τ² + o(τ²) with zero linear term by hermiticity of H, so raising P(T/N) to the N-th power approaches 1 immediately (our own). Realizing the effect physically requires measurement intervals shorter than the Zeno time τ<sub>Z</sub> = ℏ/ΔE.

**Wikipedia:** [Quantum Zeno effect](https://en.wikipedia.org/wiki/Quantum_Zeno_effect). It says: “In quantum mechanics, frequent measurements cause the quantum Zeno effect, a reduction in transitions away from the system's initial state, slowing a system's time evolution. One can "freeze" the evolution of the system by measuring it frequently enough in its known initial state.”

**Sources:**

- B. Misra and E. C. G. Sudarshan, The Zeno's paradox in quantum theory, J. Math. Phys. 18 (1977), 756–763

### Jacobi coordinates decouple center of mass and diagonalize N-body kinetic energy

**Remember:** Replacing particle positions by hierarchical cluster-relative vectors eliminates cross-derivatives in the N-body Laplacian.

*True by definition.* Rank \#5896. MSC 81U10 (n-body potential quantum scattering theory), 70F10. arXiv math-ph, quant-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Jacobi coordinates for N particles replace individual positions x<sub>1</sub>, …, x<sub>N</sub> with the total center of mass R together with N − 1 translation-invariant relative vectors joining successive subcluster centers of mass.

**Problem.** In Jacobi coordinates, the N-body kinetic energy splits orthogonally into the free center-of-mass Laplacian plus a diagonal sum of reduced-mass internal Laplacians, isolating the internal scattering spectrum cleanly.

**How the definition helps.** Because each successive relative coordinate is orthogonal to the earlier subcluster center of mass under the mass inner product, all cross-derivative terms vanish identically (our own). Comparing different clusterings in N-body scattering shifts the work to orthogonal transformations between Jacobi trees.

**Wikipedia:** [Jacobi coordinates](https://en.wikipedia.org/wiki/Jacobi_coordinates). It says: “The result one is left with is thus a system of N-1 translationally invariant coordinates r1,…,rN−1 and a center of mass coordinate rN, from iteratively reducing two-body systems within the N-body system.”

**Sources:**

- M. Reed and B. Simon, Methods of Modern Mathematical Physics III: Scattering Theory (1979)

### Lippmann–Schwinger bakes scattering boundary conditions into one integral

**Remember:** Rewriting Schrödinger as \|ψ±⟩ = \|φ⟩ + (E − H<sub>0</sub> ± iε)⁻¹V\|ψ±⟩ encodes outgoing waves and generates Born series.

*Makes the theorem clean to state or prove.* Rank \#7191. MSC 81U05 (2-body potential quantum scattering theory). arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a Hamiltonian H = H<sub>0</sub> + V and free eigenstate H<sub>0</sub>\|φ⟩ = E\|φ⟩, the Lippmann–Schwinger equation is the integral equation \|ψ±⟩ = \|φ⟩ + (E − H<sub>0</sub> ± iε)⁻¹ V \|ψ±⟩ as ε ↓ 0.

**Problem.** Solutions \|ψ±⟩ simultaneously solve (H<sub>0</sub> + V)\|ψ±⟩ = E\|ψ±⟩ and automatically satisfy outgoing (+) or incoming (−) spherical-wave boundary conditions at infinity.

**How the definition helps.** Applying (E − H<sub>0</sub>) recovers the Schrödinger equation directly, while the ±iε pole shift selects the outgoing or incoming Green's function automatically (our own). Iterating the integral equation produces the Born series, while proving convergence uses Fredholm theory.

**Wikipedia:** [Lippmann–Schwinger equation](https://en.wikipedia.org/wiki/Lippmann%E2%80%93Schwinger_equation). It says: “The Lippmann–Schwinger equation is equivalent to the Schrödinger equation plus the typical boundary conditions for scattering problems.”

**Sources:**

- B. A. Lippmann and J. Schwinger, Variational Principles for Scattering Processes I, Physical Review 79 (1950), 469–480

### Partial-wave phase shifts diagonalize central potential scattering

**Remember:** Each radial l-wave phase shift δ<sub>l</sub> makes S<sub>l</sub> = e<sup>2iδ<sub>l</sub></sup> unitary and bounds σ<sub>l</sub> ≤ 4π(2l + 1)/k².

*True by definition.* Rank \#8020. MSC 81U05 (2-body potential quantum scattering theory). arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In central-potential scattering at wavenumber k, expanding the wave in spherical harmonics assigns each angular momentum l a real phase shift δ<sub>l</sub> via the asymptotic radial wave sin(kr − lπ/2 + δ<sub>l</sub>).

**Problem.** Each partial-wave cross section is σ<sub>l</sub> = 4π(2l + 1)k⁻² sin² δ<sub>l</sub>, immediately obeying the unitarity bound σ<sub>l</sub> ≤ 4π(2l + 1)/k².

**How the definition helps.** Rotational symmetry decouples angular-momentum channels, and probability conservation fixes the outgoing amplitude to e<sup>2iδ<sub>l</sub></sup>, so \|e<sup>2iδ<sub>l</sub></sup> − 1\|² = 4 sin² δ<sub>l</sub> ≤ 4 gives the bound directly (our own). Computing δ<sub>l</sub> moves the work to solving one-dimensional radial ODEs.

**Wikipedia:** [Partial-wave analysis](https://en.wikipedia.org/wiki/Partial-wave_analysis). It says: “Partial-wave analysis, in the context of quantum mechanics, refers to a technique for solving scattering problems by decomposing each wave into its constituent angular-momentum components and solving using boundary conditions.”

**Sources:**

- J. R. Taylor, Scattering Theory: The Quantum Theory of Nonrelativistic Collisions (1972)

### Antisymmetric fermion states enforce Pauli exclusion

**Remember:** Swapping two identical fermions negates the wavefunction, so any state with two equal orbitals must vanish.

*True by definition.* Rank \#1345. MSC 81V74 (Fermionic systems in quantum theory), 81S05, 15A75. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A state of N identical particles has one coefficient for each list of N one-particle basis labels. The state is antisymmetric if swapping two entries of the list reverses the sign of the coefficient. Identical fermions, such as electrons, have antisymmetric states.

**Problem.** No two identical fermions can occupy the same one-particle state.

**How the definition helps.** A coefficient with two identical labels is unchanged by the swap but must change sign, so it is zero. This works in any one-particle basis, including one that contains the proposed shared state. The spin–statistics theorem of relativistic quantum field theory justifies antisymmetry for half-integer-spin particles.

**Wikipedia:** [Pauli exclusion principle](https://en.wikipedia.org/wiki/Pauli_exclusion_principle). It says: “Antisymmetry under exchange means that A(x, y) = −A(y, x). This implies A(x, y) = 0 when x = y, which is Pauli exclusion.”

**Sources:** none listed.

### Minimal coupling fixes electromagnetic interactions uniquely from U(1) invariance

**Remember:** Replacing ∂\_μ with D\_μ = ∂\_μ + iqA\_μ builds the exact QED vertex and gauge-invariant currents with zero free couplings.

*True by definition.* Rank \#2751. MSC 81V10 (Electromagnetic interaction; quantum electrodynamics), 81T13. arXiv hep-th, quant-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Minimal coupling inserts the electromagnetic four-potential A\_μ into a free matter Lagrangian solely by replacing every spacetime derivative ∂\_μ with the U(1) gauge-covariant derivative D\_μ = ∂\_μ + iqA\_μ.

**Problem.** Local U(1) phase invariance ψ → e<sup>−iqα(x)</sup> ψ, A\_μ → A\_μ + ∂\_μ α holds automatically, uniquely fixing the renormalizable QED photon-fermion vertex −q ψ̄ γ<sup>μ</sup> ψ A\_μ and giving the tree-level Dirac magnetic moment g = 2.

**How the definition helps.** Because D\_μ ψ transforms covariantly with the same local phase as ψ, any globally invariant free Lagrangian becomes locally gauge invariant on the nose without extra multipole parameters (our own). Proving that non-minimal Pauli terms are non-renormalizable comes from power counting.

**Wikipedia:** [Minimal coupling](https://en.wikipedia.org/wiki/Minimal_coupling). It says: “In analytical mechanics and quantum field theory, minimal coupling refers to a coupling between fields which involves only the charge distribution and not higher multipole moments of the charge distribution.”

**Sources:**

- H. Weyl, Elektron und Gravitation I, Z. Phys. 56 (1929), 330–352

### Slater determinants enforce antisymmetry and yield Hartree–Fock equations

**Remember:** Restricting N-fermion trial states to determinants det\[χ<sub>i</sub>(x<sub>j</sub>)\] enforces Pauli exclusion and exchange automatically.

*True by definition.* Rank \#3488. MSC 81V45 (Atomic physics), 81V55, 81V74. arXiv physics.atom-ph, quant-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Slater determinant Ψ(x<sub>1</sub>, …, x<sub>N</sub>) = (N!)⁻¹/² det\[χ<sub>i</sub>(x<sub>j</sub>)\] constructs an antisymmetric N-fermion trial wavefunction from N orthonormal single-particle spin-orbitals χ<sub>1</sub>, …, χ<sub>N</sub>.

**Problem.** Minimizing the exact many-electron energy over single Slater determinants yields an automatic variational upper bound obeying Pauli exclusion, generating the nonlocal Fock exchange term and Koopmans's ionization theorem.

**How the definition helps.** Swapping two particle coordinates swaps two columns of the determinant and flips its sign identically, while equal orbitals make two rows coincide so Ψ = 0 on the nose (our own). Capturing electron correlation beyond a single determinant requires configuration interaction or coupled-cluster expansions.

**Wikipedia:** [Slater determinant](https://en.wikipedia.org/wiki/Slater_determinant). It says: “In quantum mechanics, a Slater determinant is an expression that describes the wave function of a multi-fermionic system. It satisfies anti-symmetry requirements, and consequently the Pauli principle, by changing sign upon exchange of two fermions.”

**Sources:**

- J. C. Slater, The Theory of Complex Spectra, Phys. Rev. 34 (1929), 1293–1322

### Born–Oppenheimer clamping splits molecules into electronic energy surfaces

**Remember:** Clamping heavy nuclear coordinates R turns electronic eigenvalues E<sub>n</sub>(R) into effective potentials for nuclear motion.

*Makes the theorem clean to state or prove.* Rank \#3260. MSC 81V55 (Molecular physics). arXiv physics.chem-ph, math-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Born–Oppenheimer approximation factors a molecular wavefunction as Ψ(r, R) = χ(R) φ<sub>n</sub>(r; R), where φ<sub>n</sub>(r; R) is an eigenstate of the clamped-nuclei electronic Hamiltonian at fixed nuclear geometry R with energy E<sub>n</sub>(R).

**Problem.** Nuclear motion decouples into an effective Schrödinger equation governed by the potential energy surface E<sub>n</sub>(R), defining molecular equilibrium shapes, chemical bonds, and vibrational/rotational spectra cleanly.

**How the definition helps.** Because the electron-to-nucleus mass ratio m/M \~ 10<sup>−4</sup> suppresses nuclear derivative couplings by O((m/M)<sup>1/4</sup>), the clamped electronic energy E<sub>n</sub>(R) serves directly as the adiabatic potential for χ(R) (our own). Controlling nonadiabatic transitions near conical intersections requires Berry-phase and semiclassical surface-hopping analysis.

**Wikipedia:** [Born–Oppenheimer approximation](https://en.wikipedia.org/wiki/Born%E2%80%93Oppenheimer_approximation). It says: “In quantum chemistry and molecular physics, the Born–Oppenheimer (BO) approximation is the assumption that the wave functions of atomic nucleus and electrons in a molecule can be treated separately, based on the fact that the nucleus are much heavier than the electrons.”

**Sources:**

- M. Born and R. Oppenheimer, Zur Quantentheorie der Molekeln, Ann. Phys. 389 (1927), 457–484

### Permutation exchange phases force identical particles to be bosons or fermions

**Remember:** Requiring permutations to act by phases forces swap signs to square to 1 and be conjugate, leaving ±1.

*True by definition. Confidence: medium.* Rank \#4637. MSC 81V72 (Particle exchange symmetries in quantum theory (general)), 81V73, 81V74. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** N particles are indistinguishable if permuting the arguments of their nonzero wavefunction ψ only multiplies it by a phase. That is, σψ = s(σ)ψ with \|s(σ)\| = 1 for every permutation σ.

**Problem.** Indistinguishable particles in this sense are either bosons, with a symmetric wavefunction, or fermions, with an antisymmetric one.

**How the definition helps.** Permutations compose, so the phases multiply: s(στ) = s(σ)s(τ). A swap done twice is the identity, so its factor is ±1, and all swaps are conjugate, so they share one sign (our own argument). Swaps generate every permutation, so the sign +1 gives a symmetric ψ and −1 an antisymmetric one.

**nLab:** [particle statistics](https://ncatlab.org/nlab/show/particle+statistics). It says: “The wavefunctions of ordinarily indistinguishable particles must, by definition, span 1-dimensional linear representations of the symmetric group and there are exactly two such, up to isomorphism”

**Sources:**

- [Hans Halvorson (with an appendix by Michael Müger), Algebraic Quantum Field Theory, in: Philosophy of Physics, Handbook of the Philosophy of Science (2007), arXiv:math-ph/0602036](https://arxiv.org/abs/math-ph/0602036)

### Treating proton and neutron as an SU(2) isospin doublet fixes nuclear selection rules

**Remember:** Treating proton and neutron as an internal SU(2) doublet lets Clebsch–Gordan algebra predict mirror nuclei and ratios.

*True by definition.* Rank \#3793. MSC 81V35 (Nuclear physics), 81R05. arXiv nucl-th, hep-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Heisenberg's isospin formalism models the proton and neutron as the I<sub>3</sub> = +½ and I<sub>3</sub> = −½ states of a single nucleon doublet transforming under an internal SU(2) symmetry preserved by the strong nuclear force.

**Problem.** Mirror nuclei share nearly identical energy spectra, the deuteron's antisymmetric ground state must have I = 0, and strong-interaction branching ratios (such as πN scattering) are fixed purely by SU(2) Clebsch–Gordan coefficients.

**How the definition helps.** Treating charge states as an SU(2) multiplet imports the entire angular-momentum algebra verbatim: generalized Pauli exclusion applies to space × spin × isospin, and isospin invariance equates amplitudes within each total-I channel immediately (our own). Accounting for small electromagnetic and quark-mass splittings treats isospin breaking perturbatively.

**Wikipedia:** [Isospin](https://en.wikipedia.org/wiki/Isospin). It says: “Before the concept of quarks was introduced, particles that are affected equally by the strong force but had different charges (e.g. protons and neutrons) were considered different states of the same particle, but having isospin values related to the number of charge states.”

**Sources:**

- W. Heisenberg, Über den Bau der Atomkerne I, Z. Phys. 77 (1932), 1–11

### Defining the gyromagnetic g-factor isolates Dirac's exact tree-level g = 2

**Remember:** Normalizing magnetism by orbital ratio μ = g(q/2m)S exposes g = 2 straight from squaring the minimal Dirac operator.

*True by definition.* Rank \#5104. MSC 81V60 (Mono-, di- and multipole moments (EM and other), gyromagnetic relations), 81V10. arXiv quant-ph, hep-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The dimensionless g-factor characterizes a particle's magnetic dipole moment μ = g (q/(2m)) S relative to the classical orbital magneton q/(2m) associated with its angular momentum S.

**Problem.** Whereas classical orbital motion has g<sub>L</sub> = 1, minimal electromagnetic coupling in the relativistic Dirac equation fixes the intrinsic spin gyromagnetic ratio of any pointlike spin-1/2 fermion to g = 2 exactly at tree level.

**How the definition helps.** Squaring the Pauli–Dirac operator σ·(p − qA) via (σ·a)(σ·b) = a·b + iσ·(a×b) generates −qℏ σ·B = −2(q/2m)(ℏσ/2)·B directly from the canonical commutator \[p − qA, p − qA\] = iqℏB, fixing g = 2 in one algebraic line (our own). Computing loop deviations g − 2 moves into perturbative QED.

**Wikipedia:** [G-factor (physics)](https://en.wikipedia.org/wiki/G-factor_%28physics%29). It says: “A g-factor (also called g value) is a dimensionless quantity that characterizes the magnetic moment and angular momentum of a whole atom, a particle, or a nucleus. It is the ratio of the magnetic moment (or, equivalently, the gyromagnetic ratio) of a particle to that expected of a classical particle of the same charge and angular momentum.”

**Sources:**

- P. A. M. Dirac, The Quantum Theory of the Electron, Proc. R. Soc. Lond. A 117 (1928), 610–624

### Rotating-wave conservation solves the Jaynes–Cummings cavity-atom model in 2×2 blocks

**Remember:** Dropping counter-rotating terms conserves N = a†a + σ\_+σ\_−, splitting cavity QED into exact 2×2 Rabi-splitting blocks.

*Makes the theorem clean to state or prove.* Rank \#6410. MSC 81V80 (Quantum optics). arXiv quant-ph, physics.optics. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Jaynes–Cummings Hamiltonian H = ℏω a†a + ½ℏω<sub>0</sub> σ<sub>z</sub> + ℏg(a† σ\_− + a σ\_+) couples a two-level atom to a single quantized cavity mode under the rotating-wave approximation.

**Problem.** The Hamiltonian decomposes into decoupled 2×2 invariant subspaces {\|g, n+1⟩, \|e, n⟩}, yielding exact dressed-state vacuum Rabi splitting 2g√(n+1) and quantum collapses and revivals for coherent cavity light.

**How the definition helps.** Keeping only energy-conserving excitation-exchange terms a† σ\_− + a σ\_+ makes the total excitation number N = a†a + σ\_+σ\_− commute with H, reducing an infinite-dimensional boson–spin problem to elementary 2×2 matrices immediately (our own). Including counter-rotating terms leads to the far harder quantum Rabi model.

**Wikipedia:** [Jaynes–Cummings model](https://en.wikipedia.org/wiki/Jaynes%E2%80%93Cummings_model). It says: “In quantum optics, the Jaynes–Cummings model (sometimes abbreviated JCM) is a theoretical model that describes the system of a two-level atom interacting with a quantized mode of an optical cavity (or a bosonic field). The model assumes the rotating-wave approximation”

**Sources:**

- E. T. Jaynes and F. W. Cummings, Comparison of quantum and semiclassical radiation theories with application to the beam maser, Proc. IEEE 51 (1963), 89–109

### Strong spin–orbit splitting in the nuclear shell model explains all magic numbers

**Remember:** Strong attractive −f(r) L·S coupling lowers high-j = l + ½ orbitals across shells, generating magic numbers 28–126.

*Makes the theorem clean to state or prove.* Rank \#5394. MSC 81V35 (Nuclear physics). arXiv nucl-th. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The nuclear shell model treats nucleons as independent fermions moving in a central mean-field potential (such as Woods–Saxon) augmented by a strong attractive spin–orbit interaction −V<sub>so</sub>(r) L·S.

**Problem.** Filling the spin–orbit-split j = l ± ½ subshells by Pauli exclusion reproduces every empirical nuclear magic number (2, 8, 20, 28, 50, 82, 126) and predicts ground-state spins and parities of odd-A nuclei.

**How the definition helps.** Because L·S splitting grows linearly with l as (2l + 1)/2, the highest-j intruder orbital j = l + ½ drops into the major harmonic-oscillator shell below, shifting closures from 40, 70, 112 directly to 28, 50, 82, 126 (our own). Explaining collective rotational bands requires residual pairing and quadrupole interactions.

**Wikipedia:** [Nuclear shell model](https://en.wikipedia.org/wiki/Nuclear_shell_model). It says: “The model combines a spherically symmetric, independent particle model with spin-orbit coupling for the nucleon energy levels with the Pauli exclusion principle to fill the levels.”

**Sources:**

- M. Goeppert Mayer, On Closed Shells in Nuclei II, Phys. Rev. 75 (1949), 1969–1970

### Effective-mass electron–hole pairing reduces crystal excitons to rescaled hydrogen

**Remember:** Absorbing crystal bands into effective masses m<sub>e</sub>\*, m<sub>h</sub>\* and ε turns Wannier excitons into a rescaled hydrogen atom.

*Makes the theorem clean to state or prove.* Rank \#5199. MSC 81V65 (Quantum dots as quasi particles), 81V70. arXiv cond-mat.mes-hall, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Wannier–Mott exciton is an electrically neutral bound quasiparticle formed by a conduction-band electron of effective mass m<sub>e</sub>\* and a valence-band hole of effective mass m<sub>h</sub>\* interacting through a dielectric-screened Coulomb potential −e²/(4πεr).

**Problem.** Separating center-of-mass and relative coordinates yields a hydrogenic Rydberg series of sub-bandgap optical absorption lines E<sub>n</sub> = E<sub>g</sub> − R<sub>X</sub> / n² with rescaled binding energy R<sub>X</sub> = (μ\*/(m<sub>0</sub> ε<sub>r</sub>²)) R<sub>H</sub> and large Bohr radius.

**How the definition helps.** Absorbing the periodic crystal potential into effective masses m<sub>e</sub>\*, m<sub>h</sub>\* and screening ε reduces the many-electron crystal excitation directly to the solvable two-body Coulomb Schrödinger equation (our own). Describing tightly bound Frenkel excitons or valley-coupled 2D excitons requires Bethe–Salpeter equations.

**Wikipedia:** [Exciton](https://en.wikipedia.org/wiki/Exciton). It says: “An exciton is a bound state of an electron and an electron hole which are attracted to each other by the electrostatic Coulomb force resulting from their opposite charges. Because of the attractive Coulomb force between the electron and the hole, a bound state is formed, akin to that of the electron and proton in a hydrogen atom”

**Sources:**

- G. H. Wannier, The Structure of Electronic Excitation Levels in Insulating Crystals, Phys. Rev. 52 (1937), 191–197

### 3D confinement turns semiconductor quantum dots into tunable artificial atoms

**Remember:** Confining carriers in all 3D makes the resolvent compact, replacing continuous bands with size-tunable atomic shells.

*True by definition.* Rank \#3243. MSC 81V65 (Quantum dots as quasi particles). arXiv cond-mat.mes-hall, quant-ph. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A quantum dot is a nanoscale semiconductor structure confining conduction electrons and valence holes in all three spatial dimensions on scales comparable to their de Broglie wavelength.

**Problem.** Three-dimensional confinement discretizes the continuous crystal energy bands into sharp atomic-like shells with spacing scaling as 1/R², making optical emission color and shell filling directly tunable by dot radius R.

**How the definition helps.** Confining a Schrödinger operator to a bounded 3D domain (or parabolic potential) gives it compact resolvent and purely discrete spectrum, turning bulk band continua into discrete artificial-atom levels immediately (our own). Modeling many-electron Hund's-rule fillings requires interacting configuration calculations.

**Wikipedia:** [Quantum dot](https://en.wikipedia.org/wiki/Quantum_dot). It says: “In other words, a quantum dot can be defined as a structure on a semiconductor which is capable of confining electrons in three dimensions, enabling the ability to define discrete energy levels. The quantum dots are tiny crystals that can behave as individual atoms”

**Sources:**

- L. E. Brus, Electron–electron and electron-hole interactions in small semiconductor crystallites, J. Chem. Phys. 80 (1984), 4403–4409

### Squeezing operators scale one quadrature below vacuum noise

**Remember:** Conjugating by S(r) = exp(r(a² − a†²)/2) scales X by e<sup>−r</sup> and Y by e<sup>r</sup>, beating shot noise at constant area.

*True by definition.* Rank \#7779. MSC 81V80 (Quantum optics), 81R30. arXiv quant-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For quadratures X = (a + a†)/2 and Y = (a − a†)/(2i), the real squeezing operator is S(r) = exp(r(a² − a†²)/2), and S(r)\|α⟩ is a squeezed coherent state.

**Problem.** A squeezed coherent state reduces one quadrature variance to ΔX = ½ e<sup>−r</sup> below the vacuum level ½ while preserving the minimum uncertainty product ΔX ΔY = ¼.

**How the definition helps.** Baker–Campbell–Hausdorff gives S(r)† X S(r) = e<sup>−r</sup>X and S(r)† Y S(r) = e<sup>r</sup>Y, so the standard deviations scale reciprocally while their product stays ¼ (our own). Generating high squeezing in optical cavities moves the work into nonlinear optics and loss control.

**Wikipedia:** [Squeezed coherent state](https://en.wikipedia.org/wiki/Squeezed_coherent_state). It says: “The idea behind this is that the circle denoting the uncertainty of a coherent state in the quadrature phase space has been "squeezed" to an ellipse of the same area.”

**Sources:**

- C. M. Caves, Quantum-mechanical noise in an interferometer, Physical Review D 23 (1981), 1693–1708

### Complete positivity forces quantum channels into Kraus form

**Remember:** Requiring id<sub>k</sub> ⊗ Φ to preserve positivity for all ancillas makes the Choi matrix positive, giving ∑ E<sub>i</sub> X E<sub>i</sub>†.

*Rules out counterexamples.* Rank \#3971. MSC 81P47 (Quantum channels, fidelity), 46L07, 15B48. arXiv quant-ph, math.OA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A linear map φ between matrix algebras is completely positive if it stays positive when applied to one part of a larger system. That is, id ⊗ φ sends positive semidefinite k×k block matrices to positive semidefinite ones, for every k. The Choi matrix of φ has (i, j) block φ(Eᵢⱼ), where Eᵢⱼ has entry 1 at (i, j) and 0 elsewhere.

**Problem.** Choi's theorem: a linear map on n×n matrices is completely positive exactly when its Choi matrix is positive semidefinite. Then the map has the Kraus form ρ ↦ Σ Vᵢ ρ Vᵢ\*.

**How the definition helps.** Applying id ⊗ φ to the positive matrix \|Ω⟩⟨Ω\|, with Ω = ∑ⱼ eⱼ ⊗ eⱼ, gives the Choi matrix, so it is positive. Conversely, the rank-one terms of a positive semidefinite Choi matrix reshape into Kraus operators Vᵢ (our own argument). Each map ρ ↦ VᵢρVᵢ\* is completely positive. Transposition is positive but not completely positive, since partially transposing a two-qubit Bell state gives a negative eigenvalue.

**Wikipedia:** [Completely positive map](https://en.wikipedia.org/wiki/Completely_positive_map), [Choi's theorem on completely positive maps](https://en.wikipedia.org/wiki/Choi%27s_theorem_on_completely_positive_maps). It says: “The transposition of matrices is a standard example of a positive map that fails to be 2-positive.”

**Sources:**

- [M.-D. Choi, Completely positive linear maps on complex matrices, Linear Algebra and its Applications 10 (1975), 285–290](https://doi.org/10.1016/0024-3795(75)90075-0)
- [W. F. Stinespring, Positive Functions on C\*-Algebras, Proceedings of the American Mathematical Society 6 (1955), 211–216](https://doi.org/10.2307/2032342)

### Stinespring dilation turns every quantum channel into unitary dynamics

**Remember:** Every completely positive channel lifts to an isometry V into system plus environment, followed by partial trace.

*Makes the theorem clean to state or prove.* Rank \#5759. MSC 81P47 (Quantum channels, fidelity), 81R15. arXiv quant-ph, math.OA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Stinespring dilation of a completely positive trace-preserving map Φ on system A consists of an environment Hilbert space E and an isometry V : H<sub>A</sub> → H<sub>B</sub> ⊗ H<sub>E</sub> such that Φ(ρ) = Tr<sub>E</sub>(V ρ V†).

**Problem.** Every quantum channel admits a Stinespring dilation, unique up to a partial isometry on the environment.

**How the definition helps.** Once a noisy map is written as an isometry followed by discarding E, data-processing inequalities and channel compositions become immediate properties of partial trace (our own). Constructing V uses a GNS-like inner product built from complete positivity.

**Wikipedia:** [Stinespring dilation theorem](https://en.wikipedia.org/wiki/Stinespring_dilation_theorem). It says: “Completely positive maps are shown to be simple modifications of \*-representations, or sometimes called \*-homomorphisms.”

**Sources:**

- W. F. Stinespring, Positive functions on C\*-algebras, Proc. Amer. Math. Soc. 6 (1955), 211–216

### Quantum relative entropy unifies nonnegativity and data processing

**Remember:** Defining D(ρ‖σ) = Tr(ρ(log ρ − log σ)) makes subadditivity and Holevo's bound instant cases of monotonicity.

*Makes the theorem clean to state or prove.* Rank \#6251. MSC 81P17 (Quantum entropies), 81P45. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The quantum relative entropy (Umegaki divergence) between density operators ρ and σ is D(ρ‖σ) = Tr(ρ(log ρ − log σ)) when supp(ρ) ⊂ supp(σ), and +∞ otherwise.

**Problem.** Quantum relative entropy is nonnegative (Klein's inequality) and never increases under any quantum channel: D(Φ(ρ)‖Φ(σ)) ≤ D(ρ‖σ).

**How the definition helps.** Writing mutual information as I(A:B) = D(ρ<sub>AB</sub> ‖ ρ<sub>A</sub> ⊗ ρ<sub>B</sub>) turns subadditivity into D ≥ 0 and strong subadditivity into monotonicity under partial trace immediately (our own). All the deep matrix analysis concentrates into proving joint convexity of D(ρ‖σ) via Lieb's concavity theorem.

**Wikipedia:** [Quantum relative entropy](https://en.wikipedia.org/wiki/Quantum_relative_entropy). It says: “In quantum information theory, quantum relative entropy is a measure of distinguishability between two quantum states. It is the quantum mechanical analog of relative entropy.”

**Sources:**

- H. Umegaki, Conditional expectation in an operator algebra IV, Kodai Math. Sem. Rep. 14 (1962), 59–85
- G. Lindblad, Completely positive maps and entropy inequalities, Comm. Math. Phys. 40 (1975), 147–151

### Strong subadditivity keeps conditional mutual information nonnegative

**Remember:** Writing I(A:C\|B) = S(AB) + S(BC) − S(B) − S(ABC) shows discarding C cannot raise mutual information.

*Makes the theorem clean to state or prove.* Rank \#7981. MSC 81P17 (Quantum entropies), 81P45. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a tripartite quantum state ρ<sub>ABC</sub>, the quantum conditional mutual information is I(A:C\|B) = S(AB) + S(BC) − S(B) − S(ABC), where S is the von Neumann entropy.

**Problem.** Every tripartite quantum state satisfies strong subadditivity: S(AB) + S(BC) ≥ S(B) + S(ABC), i.e., I(A:C\|B) ≥ 0.

**How the definition helps.** Rewriting the inequality as I(A:BC) ≥ I(A:B) reveals it as data processing of relative entropy under tracing out C, immediately implying conditioning reduces entropy S(A\|BC) ≤ S(A\|B) (our own). The noncommuting operator work rests in Lieb and Ruskai's proof via operator concavity.

**Wikipedia:** [Strong subadditivity of quantum entropy](https://en.wikipedia.org/wiki/Strong_subadditivity_of_quantum_entropy). It says: “In quantum information theory, strong subadditivity of quantum entropy (SSA) is the relation among the von Neumann entropies of various quantum subsystems of a larger quantum system consisting of three subsystems (or of one quantum system with three degrees of freedom).”

**Sources:**

- E. H. Lieb and M. B. Ruskai, Proof of the strong subadditivity of quantum-mechanical entropy, J. Math. Phys. 14 (1973), 1938–1941

### One Choi matrix unifies Kraus lists up to unitaries

**Remember:** Stacking Kraus matrices factors the single Choi matrix as AA† = BB†, relating Kraus lists by a unitary.

*True by definition.* Rank \#5076. MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Choi matrix of a linear map Φ on matrices, in a fixed input basis, is the block matrix whose (i, j) block is Φ(\|i⟩⟨j\|). A Kraus list for Φ is a finite list of matrices Eₖ with Φ(X) = ∑ₖ EₖXEₖ† for all X.

**Problem.** Let Eₖ and Fₗ be two Kraus lists for the same finite-dimensional map, with the shorter list padded by zeros to equal length. Then Fₗ = ∑ₖ uₗₖEₖ for some unitary matrix (uₗₖ).

**How the definition helps.** Stacking the columns of each Eₖ into a vector vₖ writes the Choi matrix as ∑ₖ vₖvₖ†. So two Kraus lists give two factorizations of one positive matrix. In our own argument, put the vectors as columns of matrices A and B with AA† = BB†. After zero padding, B = AU for a unitary U, whose entries give the matrix (uₗₖ).

**Paper or page:** [Universal Properties of Partial Quantum Maps](https://arxiv.org/abs/2206.04814v2). It says: “There is a unitary k-by-k matrix U = (uᵢⱼ)”

**Sources:**

- [Universal Properties of Partial Quantum Maps](https://arxiv.org/abs/2206.04814v2)

### Stabilizer codes detect every error anticommuting with a check

**Remember:** Fixing a subspace by commuting Pauli checks makes any anticommuting error flip a check eigenvalue to −1.

*True by definition.* Rank \#7162. MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing), 81P70. arXiv quant-ph, cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Pauli operators on n qubits are tensor products of I, X, Y and Z, times ±1 or ±i. A stabilizer code is the space of n-qubit states fixed by every element of a commuting group of Pauli operators that excludes −I. Each element of the group is called a check, and it has value +1 on the code.

**Problem.** If a Pauli error anticommutes with some check, it sends the stabilizer code into a space orthogonal to the code.

**How the definition helps.** If E anticommutes with a check S, then S(Eψ) = −ESψ = −Eψ, so Eψ has check value −1. Eigenspaces of a Hermitian operator for different eigenvalues are orthogonal, so measuring S detects the error. From a list of basis states one would instead compute all the overlaps (our own comparison).

**Wikipedia:** [Stabilizer code](https://en.wikipedia.org/wiki/Stabilizer_code). It says: “E\|ψ⟩ is in the −1-eigenspace of S rather than the +1-eigenspace”

**Sources:** none listed.

### Clifford normalizers make stabilizer circuits classically simulable

**Remember:** Defining Clifford gates as the Pauli-group normalizer lets classical code track n stabilizer generators in poly(n).

*True by definition.* Rank \#8261. MSC 81P65 (Quantum gates), 81P68. arXiv quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The n-qubit Clifford group is the normalizer of the n-qubit Pauli group inside U(2<sup>n</sup>), generated by Hadamard (H), phase (S), and CNOT gates. A stabilizer circuit applies Clifford gates and Pauli measurements to computational basis inputs.

**Problem.** Every stabilizer circuit on n qubits can be simulated exactly in polynomial time on a classical probabilistic computer (the Gottesman–Knill theorem).

**How the definition helps.** Because each Clifford gate conjugates every Pauli operator into another Pauli operator, updating a stabilizer state needs only rewriting n Pauli generators of size O(n) rather than 2<sup>n</sup> amplitudes (our own). Achieving quantum universality requires adding just one non-Clifford gate such as the T gate.

**Wikipedia:** [Gottesman–Knill theorem](https://en.wikipedia.org/wiki/Gottesman%E2%80%93Knill_theorem). It says: “the Gottesman–Knill theorem is a theoretical result by Daniel Gottesman and Emanuel Knill that states that stabilizer circuits—circuits that only consist of gates from the normalizer of the qubit Pauli group, also called Clifford group—can be perfectly simulated in polynomial time on a probabilistic classical computer.”

**Sources:**

- D. Gottesman, The Heisenberg representation of quantum computers, Proc. XXII Int. Colloq. Group Theor. Methods in Physics (1998), 32–43
- S. Aaronson and D. Gottesman, Improved simulation of stabilizer circuits, Phys. Rev. A 70 (2004), 052328

### Noncontextual value assignments fail on finite orthogonal grids

**Remember:** Requiring commuting observables to satisfy functional identities lets a finite orthogonal set yield a parity clash.

*Rules out counterexamples.* Rank \#8181. MSC 81P13 (Contextuality in quantum theory), 81P10. arXiv quant-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A noncontextual hidden-variable assignment assigns each observable A a definite eigenvalue v(A) independently of which commuting observables are measured alongside it, preserving algebraic relations among commuting observables.

**Problem.** On any Hilbert space of dimension at least 3, no noncontextual value assignment exists for all quantum observables (the Kochen–Specker theorem).

**How the definition helps.** Encoding noncontextuality as 0–1 colorings where every orthonormal basis has exactly one 1—or ±1 grids like the Peres–Mermin square whose rows multiply to +I and columns to +I, +I, −I—turns the impossibility into finite parity counting (our own). The hard work moves into constructing small uncolorable vector sets in dimension 3 or 4.

**Wikipedia:** [Kochen–Specker theorem](https://en.wikipedia.org/wiki/Kochen%E2%80%93Specker_theorem). It says: “The theorem proves that there is a contradiction between two basic assumptions of the hidden-variable theories intended to reproduce the results of quantum mechanics: that all hidden variables corresponding to quantum-mechanical observables have definite values at any given time, and that the values of those variables are intrinsic and independent of the device used to measure”

**Sources:**

- S. Kochen and E. P. Specker, The problem of hidden variables in quantum mechanics, J. Math. Mech. 17 (1967), 59–87
- A. Peres, Incompatible results of quantum measurements, Phys. Lett. A 151 (1990), 107–108

### Dense SU(2) gate sets compile any unitary with polylog overhead

**Remember:** Group commutators shrink error ε to O(ε<sup>3/2</sup>), so any inverse-closed dense SU(2) gate set hits ε in O(log<sup>c</sup>(1/ε)).

*Makes the theorem clean to state or prove.* Rank \#9639. MSC 81P65 (Quantum gates), 81P68. arXiv quant-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite inverse-closed subset G ⊂ SU(2) is universal if the subgroup it generates is dense in SU(2). A balanced group commutator of ε-close gates U, V is U V U† V†.

**Problem.** Any target gate in SU(2) can be approximated within operator-norm error ε using O(log<sup>c</sup>(1/ε)) gates from G, found in polynomial time (the Solovay–Kitaev theorem).

**How the definition helps.** Factoring an O(ε) residual into a group commutator U V U† V† of O(√ε)-scale rotations cuts the error superlinearly at each recursive level, giving logarithmic depth in log(1/ε) (our own). The Lie-group geometry work lies in proving balanced commutator factorization on SU(d).

**Wikipedia:** [Solovay–Kitaev theorem](https://en.wikipedia.org/wiki/Solovay%E2%80%93Kitaev_theorem). It says: “the Solovay–Kitaev theorem says that if a set of single-qubit quantum gates generates a dense subgroup of SU(2), then that set can be used to approximate any desired quantum gate with a short sequence of gates that can also be found efficiently.”

**Sources:**

- A. Yu. Kitaev, Quantum computations: algorithms and error correction, Russian Math. Surveys 52 (1997), 1191–1249
- C. M. Dawson and M. A. Nielsen, The Solovay–Kitaev algorithm, Quantum Inf. Comput. 6 (2006), 81–95

### Typical subspaces compress i.i.d. quantum sources to n S(ρ) qubits

**Remember:** Projecting ρ<sup>⊗n</sup> onto eigenstates near weight 2<sup>−nS(ρ)</sup> captures probability 1 − δ in 2<sup>n(S+ε)</sup> dimensions.

*Makes the theorem clean to state or prove.* Rank \#10702. MSC 81P70 (Quantum coding (general)), 81P17. arXiv quant-ph, math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a density operator ρ = ∑ λ<sub>x</sub> \|x⟩⟨x\|, the ε-typical subspace T<sub>n,ε</sub> of H<sup>⊗n</sup> is spanned by eigenbasis strings \|x<sub>1</sub>⋯x<sub>n</sub>⟩ whose product probability λ<sub>x<sub>1</sub></sub>⋯λ<sub>x<sub>n</sub></sub> lies between 2<sup>−n(S(ρ)+ε)</sup> and 2<sup>−n(S(ρ)−ε)</sup>.

**Problem.** An i.i.d. quantum source ρ<sup>⊗n</sup> can be compressed faithfully into n(S(ρ) + ε) qubits as n → ∞, and no compression below n S(ρ) succeeds (Schumacher's noiseless coding theorem).

**How the definition helps.** By the weak law of large numbers, the eigenvalues of ρ<sup>⊗n</sup> concentrate on T<sub>n,ε</sub> with total probability → 1, and each typical eigenvalue is at least 2<sup>−n(S+ε)</sup>, immediately bounding dim T<sub>n,ε</sub> ≤ 2<sup>n(S+ε)</sup> (our own). The converse uses the opposite typicality bound to rule out smaller subspaces.

**Wikipedia:** [Typical set](https://en.wikipedia.org/wiki/Typical_set). It says: “In information theory, the typical set is a set of sequences whose probability is approximately 2−nH(X), where H(X) is the entropy of the source and n is the sequence length.”

**Sources:**

- B. Schumacher, Quantum coding, Phys. Rev. A 51 (1995), 2738–2747

### Nested classical codes decouple X and Z checks in CSS codes

**Remember:** Choosing classical codes C<sub>2</sub> ⊂ C<sub>1</sub> makes X-checks from C<sub>2</sub> and Z-checks from C<sub>1</sub>⊥ automatically commute.

*True by definition.* Rank \#9309. MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing), 81P70, 94B05. arXiv quant-ph, cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given binary linear codes C<sub>2</sub> ⊂ C<sub>1</sub> ⊂ 𝔽<sub>2</sub><sup>n</sup> (equivalently C<sub>1</sub>⊥ ⊂ C<sub>2</sub>⊥), the Calderbank–Shor–Steane (CSS) code is the stabilizer code with Z-checks from rows of H(C<sub>1</sub>) and X-checks from rows of H(C<sub>2</sub>⊥).

**Problem.** Every pair C<sub>2</sub> ⊂ C<sub>1</sub> yields a valid \[\[n, dim C<sub>1</sub> − dim C<sub>2</sub>, d\]\] quantum error-correcting code whose distance is at least min(d(C<sub>1</sub> \\ C<sub>2</sub>), d(C<sub>2</sub>⊥ \\ C<sub>1</sub>⊥)).

**How the definition helps.** Orthogonality H(C<sub>1</sub>) H(C<sub>2</sub>⊥)<sup>T</sup> = 0 is literally C<sub>1</sub>⊥ ⊂ C<sub>2</sub>⊥, so every X-check and Z-check overlap on an even number of qubits and commute automatically (our own). Constructing high-rate good quantum LDPC codes then transfers into finding sparse dual-containing classical codes.

**Wikipedia:** [CSS code](https://en.wikipedia.org/wiki/CSS_code). It says: “In quantum error correction, Calderbank–Shor–Steane (CSS) codes, named after their inventors, Robert Calderbank, Peter Shor and Andrew Steane, are a special type of stabilizer code constructed from classical linear codes which satisfy the dual-orthogonality condition.”

**Sources:**

- A. R. Calderbank and P. W. Shor, Good quantum error-correcting codes exist, Phys. Rev. A 54 (1996), 1098–1105
- A. M. Steane, Error correcting codes in quantum theory, Phys. Rev. Lett. 77 (1996), 793–797

### Monogamy of entanglement decouples Bell pairs from any eavesdropper

**Remember:** A pure bipartite state \|Φ⟩⟨Φ\|<sub>AB</sub> forces every extension to factor as \|Φ⟩⟨Φ\| ⊗ ρ<sub>E</sub>, locking out Eve.

*True by definition.* Rank \#10090. MSC 81P94 (Quantum cryptography (quantum-theoretic aspects)), 81P40, 81P42. arXiv quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Entanglement monogamy restricts how entanglement is shared across subsystems: for three qubits, the Coffman–Kundu–Wootters tangle obeys τ(A:B) + τ(A:C) ≤ τ(A:BC), and maximally entangled pairs cannot share correlations with a third system.

**Problem.** If Alice and Bob verify that their shared state is a pure Bell pair (for example by saturating CHSH), their state must factor as \|Φ<sup>+⟩⟨Φ^+\|</sup><sub>AB</sub> ⊗ ρ<sub>E</sub>, giving any eavesdropper Eve zero information.

**How the definition helps.** Because \|Φ<sup>+⟩⟨Φ^+\|</sup><sub>AB</sub> is pure (rank one), any purification \|Ψ⟩<sub>ABE'</sub> must have Schmidt rank 1 across the AB\|E' cut, forcing ρ<sub>ABE</sub> = \|Φ<sup>+⟩⟨Φ^+\|</sup><sub>AB</sub> ⊗ ρ<sub>E</sub> in one line (our own). Turning this exact decoupling into noise-tolerant device-independent QKD moves the hard work into quantitative entropy accumulation bounds.

**Wikipedia:** [Monogamy of entanglement](https://en.wikipedia.org/wiki/Monogamy_of_entanglement). It says: “In order for two qubits A and B to be maximally entangled, they must not be entangled with any third qubit C whatsoever.”

**Sources:**

- V. Coffman, J. Kundu, and W. K. Wootters, Distributed entanglement, Phys. Rev. A 61 (2000), 052306
- A. K. Ekert, Quantum cryptography based on Bell's theorem, Phys. Rev. Lett. 67 (1991), 661–663

### Generalized POVM effects make Gleason's theorem hold for qubits

**Remember:** Extending noncontextual probabilities from projections to all effects 0 ≤ E ≤ I forces trace form even for qubits.

*Rules out counterexamples.* Rank \#4831. MSC 81P15 (Quantum measurement theory, state operations, state preparations), 81P16. arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An effect is an operator E with 0 ≤ E ≤ I. A discrete POVM, a generalized measurement, is a finite or countable family of effects that sums weakly to I. A noncontextual probability rule assigns each effect one number in \[0,1\], whatever POVM contains it, and these numbers sum to one on each discrete POVM.

**Problem.** On a separable complex Hilbert space, every noncontextual probability rule has the form p(E) = tr(ρE) for a density operator ρ. Unlike Gleason’s theorem for projections, which needs dimension at least three, this includes dimension two.

**How the definition helps.** Splitting or merging effects across POVMs forces p(E + F) = p(E) + p(F) whenever E + F ≤ I. In our own explanation, positivity then gives linearity, and Busch’s theorem gives the density operator. A qubit rule on projections alone can assign 0 or 1 by hemisphere, which no density operator does, so it cannot extend to all POVMs.

**Wikipedia:** [Gleason's theorem](https://en.wikipedia.org/wiki/Gleason%27s_theorem), [POVM](https://en.wikipedia.org/wiki/POVM). It says: “Unlike the original theorem of Gleason, the generalized version using POVMs also applies to the case of a single qubit.”

**Sources:**

- [A. M. Gleason, Measures on the Closed Subspaces of a Hilbert Space, Journal of Mathematics and Mechanics 6 (1957), 885–893](https://doi.org/10.1512/iumj.1957.6.56050)
- [P. Busch, Quantum States and Generalized Observables: A Simple Proof of Gleason's Theorem, Physical Review Letters 91 (2003), 120403](https://doi.org/10.1103/PhysRevLett.91.120403)

### The Knill–Laflamme condition makes correctable error spans correctable

**Remember:** Requiring PA†BP = c<sub>AB</sub>P for code projector P is bilinear in A and B, so correcting basis errors corrects their span.

*True by definition.* Rank \#9276. MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let P be the orthogonal projection onto a code, a subspace of the state space. A list of errors satisfies the Knill–Laflamme condition if PA†BP is a scalar multiple of P for all A, B in the list.

**Problem.** Suppose a list of errors satisfies the Knill–Laflamme condition for a code. Then every channel ρ ↦ ∑ₖ EₖρEₖ† with all Eₖ in the linear span of the list can be recovered on the code.

**How the definition helps.** Expanding PA†BP for two linear combinations gives a sum of scalar multiples of P, so the span satisfies the condition (our own argument). The Knill–Laflamme theorem turns this condition into a recovery channel. Testing each error alone would miss the cross products between different errors.

**Paper or page:** [Kitaev's quantum double model as an error correcting code](https://arxiv.org/abs/1908.02829v3). It says: “A necessary and sufficient condition for the existence of a recovery channel ℛ correcting ℰ on 𝒞 is that P Eᵢ† Eⱼ P = αᵢⱼ P, for some Hermitian matrix α of complex numbers.”

**Sources:**

- [Kitaev's quantum double model as an error correcting code](https://arxiv.org/abs/1908.02829v3)

### Toric code checks fix its topological dimension by simple counting

**Remember:** Commuting vertex X and plaquette Z checks on a torus obey two global constraints, leaving 4 ground states.

*True by definition.* Rank \#8808. MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph, cond-mat.str-el. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Put one qubit on each edge of a d × d square grid drawn on a torus, 2d<sup>2</sup> qubits in all. The vertex check A<sub>v</sub> is the product of the Pauli X operators on the four edges at the vertex v, and the plaquette check B<sub>p</sub> is the product of the Pauli Z operators on the four edges around the face p. The code space is the set of states that every check fixes.

**Problem.** The code space of the toric code has dimension 4 for every grid size d, so it stores two qubits. The same definition on any grid of faces drawn on a closed orientable surface of genus g gives dimension 4<sup>g</sup>.

**How the definition helps.** Defined as the space that commuting checks fix, the code has dimension 2<sup>n−k</sup>, where n is the number of qubits and k the number of independent checks; this is the general count for stabilizer codes (our own). The other definition, as the lowest-energy space of the Hamiltonian −Σ A<sub>v</sub> − Σ B<sub>p</sub>, would need a diagonalization. Here the count needs only the relations between checks. The product of all vertex checks is 1, and so is the product of all plaquette checks. Because the grid is connected, these are the only relations, so k = (V − 1) + (F − 1) for V vertices, F faces and n = E edges (our own). Then n − k = 2 − (V − E + F) = 2g, by Euler's formula V − E + F = 2 − 2g, and the dimension is 2<sup>2g</sup>, which is 4 for the torus (our own).

**Wikipedia:** [Surface code](https://en.wikipedia.org/wiki/Surface_code). It says: “For the toric code, this space is four-dimensional, and so can be used to store two qubits of quantum information.”

**Sources:**

- [A. Yu. Kitaev, Fault-tolerant quantum computation by anyons, Annals of Physics 303 (2003) 2–30](https://doi.org/10.1016/S0003-4916(02)00018-0)

### Naimark dilation turns every POVM into a projective measurement

**Remember:** Lifting POVM effects E<sub>k</sub> = V† P<sub>k</sub> V via an isometry V reduces any generalized measurement to projections.

*Makes the theorem clean to state or prove.* Rank \#9895. MSC 81P15 (Quantum measurement theory, state operations, state preparations), 47A20. arXiv quant-ph, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A positive operator-valued measure (POVM) is a family of positive operators {E<sub>k</sub>} on H summing to I. A Naimark dilation embeds H via an isometry V: H → K into a larger Hilbert space K carrying orthogonal projections {P<sub>k</sub>} with ∑ P<sub>k</sub> = I and E<sub>k</sub> = V† P<sub>k</sub> V.

**Problem.** Every POVM on a Hilbert space arises from a projective measurement on an enlarged Hilbert space with a fixed ancilla state.

**How the definition helps.** For discrete POVMs, defining V\|ψ⟩ = ∑<sub>k</sub> (√E<sub>k</sub> \|ψ⟩) ⊗ \|k⟩ makes V†V = ∑ E<sub>k</sub> = I immediately and yields E<sub>k</sub> = V†(I ⊗ \|k⟩⟨k\|)V in one line (our own). Extending the dilation to general measurable outcome spaces moves the hard work into Stinespring's theorem.

**Wikipedia:** [Naimark's dilation theorem](https://en.wikipedia.org/wiki/Naimark%27s_dilation_theorem). It says: “In operator theory, Naimark's dilation theorem is a result that characterizes positive operator valued measures. It is named after Mark Naimark from his 1943 work. It can be viewed as a consequence of the Stinespring dilation theorem.”

**Sources:**

- M. A. Naimark, Spectral functions of a symmetric operator, Izv. Akad. Nauk SSSR 4 (1940), 277–318
- V. Paulsen, Completely Bounded Maps and Operator Algebras (2002)

### Schmidt majorization characterizes pure-state LOCC conversion

**Remember:** Ordering sorted Schmidt weights by partial-sum majorization λ(ψ) ≺ λ(φ) decides arbitrary multi-round LOCC.

*Makes the theorem clean to state or prove.* Rank \#8945. MSC 81P48 (LOCC, teleportation, dense coding, remote state operations, distillation), 81P40. arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Local operations and classical communication (LOCC) allow two parties to perform arbitrary sequences of local quantum measurements conditioned on classical messages. A sorted probability vector x is majorized by y (x ≺ y) if every leading partial sum of x is at most that of y.

**Problem.** A pure bipartite state \|ψ⟩ can be deterministically transformed into \|φ⟩ by LOCC if and only if its sorted Schmidt-eigenvalue vector λ(ψ) is majorized by λ(φ) (Nielsen's theorem).

**How the definition helps.** Majorization captures doubly stochastic mixing of eigenvalues via Uhlmann's theorem, collapsing arbitrarily many classical-communication rounds into a finite list of d − 1 partial-sum inequalities (our own). The hard work goes into constructing the explicit one-way Kraus protocol achieving conversion when λ(ψ) ≺ λ(φ).

**Wikipedia:** [LOCC](https://en.wikipedia.org/wiki/LOCC). It says: “LOCC, or local operations and classical communication, is a method in quantum information theory where a local (product) operation is performed on part of the system, and where the result of that operation is "communicated" classically to another part where usually another local operation is performed conditioned on the information received.”

**Sources:**

- M. A. Nielsen, Conditions for a class of entanglement transformations, Phys. Rev. Lett. 83 (1999), 436–439

### Symmetric logarithmic derivatives yield the quantum Cramér–Rao bound

**Remember:** Solving ∂\_θ ρ = (Lρ + ρL)/2 defines F<sub>Q</sub> = Tr(ρ L²), bounding every estimator variance by Cauchy–Schwarz.

*Makes the theorem clean to state or prove.* Rank \#11062. MSC 81P50 (Quantum state estimation, approximate cloning), 81P15. arXiv quant-ph, math.ST. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a smooth one-parameter family of states ρ(θ), the symmetric logarithmic derivative L is the Hermitian operator solving ∂\_θ ρ = ½(Lρ + ρL), and the quantum Fisher information is F<sub>Q</sub>(θ) = Tr(ρ L²).

**Problem.** Any unbiased estimator θ̂ from m independent copies satisfies the quantum Cramér–Rao bound Var(θ̂) ≥ 1/(m F<sub>Q</sub>(θ)), saturated asymptotically by measuring in the eigenbasis of L.

**How the definition helps.** Differentiating the unbiasedness identity Tr(ρ X) = θ gives 1 = Re Tr(ρ L X), so Cauchy–Schwarz in the symmetrized inner product yields 1 ≤ Tr(ρ L²) Tr(ρ X²) = F<sub>Q</sub> Var(θ̂) in one line (our own). Extending the bound to multi-parameter families hits noncommutativity when the SLDs fail to commute.

**Wikipedia:** [Quantum Fisher information](https://en.wikipedia.org/wiki/Quantum_Fisher_information). It says: “the quantum Fisher information constrains the achievable precision in statistical estimation of the parameter θ via the quantum Cramér–Rao bound as (Δθ)2≥1mFQ\[ϱ,A\], where m is the number of independent repetitions.”

**Sources:**

- S. L. Braunstein and C. M. Caves, Statistical distance and the geometry of quantum states, Phys. Rev. Lett. 72 (1994), 3439–3443

### Coherent information governs asymptotic quantum channel capacity

**Remember:** Defining I<sub>c</sub>(ρ, N) = S(N(ρ)) − S((N⊗id)ψ\_ρ) gives the converse by data processing and pins capacity.

*Makes the theorem clean to state or prove.* Rank \#10128. MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 81P47. arXiv quant-ph, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The coherent information of a state ρ through a quantum channel N is I<sub>c</sub>(ρ, N) = S(N(ρ)) − S((N ⊗ id)(\|ψ\_ρ⟩⟨ψ\_ρ\|)), where \|ψ\_ρ⟩ purifies ρ and the second term is the entropy exchange with the environment.

**Problem.** The quantum capacity Q(N) of a noisy channel equals the regularized maximum coherent information lim<sub>n→∞</sub> (1/n) max\_ρ I<sub>c</sub>(ρ, N<sup>⊗n</sup>) (the Lloyd–Shor–Devetak theorem).

**How the definition helps.** Because coherent information obeys the quantum data-processing inequality, any faithful decoding map bounds the rate above by I<sub>c</sub> in a few lines (our own). Achieving this rate—and grappling with non-additivity of single-letter I<sub>c</sub>—carries all the deep random-coding work.

**Wikipedia:** [Quantum capacity](https://en.wikipedia.org/wiki/Quantum_capacity). It says: “In the theory of quantum communication, the quantum capacity is the highest rate at which quantum information can be communicated over many independent uses of a noisy quantum channel from a sender to a receiver.”

**Sources:**

- S. Lloyd, Capacity of the noisy quantum channel, Phys. Rev. A 55 (1997), 1613–1622
- I. Devetak, The private classical capacity and quantum capacity of a quantum channel, IEEE Trans. Inform. Theory 51 (2005), 44–55

### Orthomodular lattices keep Boolean logic on compatible tests

**Remember:** Replacing distributivity by b = a ∨ (b ∧ a⊥) for a ≤ b fits Hilbert space while keeping commuting tests Boolean.

*Makes the theorem clean to state or prove.* Rank \#2712. MSC 81P10 (Logical foundations of quantum mechanics; quantum logic (quantum-theoretic aspects)), 06C15, 03G12. arXiv quant-ph, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An orthomodular lattice is an orthocomplemented lattice satisfying the orthomodular law: whenever a ≤ b, b = a ∨ (b ∧ a⊥). In Birkhoff–von Neumann quantum logic, propositions are closed subspaces of a Hilbert space ordered by inclusion.

**Problem.** The closed subspaces of any Hilbert space form an orthomodular lattice in which every pairwise compatible family of projections generates a classical Boolean subalgebra.

**How the definition helps.** Dropping full distributivity removes the law violated by incompatible spin directions, while orthomodularity reflects orthogonal decomposition b = a ⊕ (b ∩ a⊥) directly in Hilbert space (our own). Recovering Hilbert space over ℝ, ℂ, or ℍ from abstract lattice axioms moves all the hard work into Piron's and Solèr's representation theorems.

**Wikipedia:** [Quantum logic](https://en.wikipedia.org/wiki/Quantum_logic). It says: “The formal system takes as its starting point an observation of Garrett Birkhoff and John von Neumann, that the structure of experimental tests in classical mechanics forms a Boolean algebra, but the structure of experimental tests in quantum mechanics forms a much more complicated structure.”

**Sources:**

- G. Birkhoff and J. von Neumann, The logic of quantum mechanics, Ann. of Math. 37 (1936), 823–843

### Entanglement witnesses turn Hahn–Banach into a linear test

**Remember:** Separable states form a compact convex set, so Hahn–Banach gives a Hermitian W with Tr(Wσ) ≥ 0 &gt; Tr(Wρ).

*True by definition.* Rank \#9806. MSC 81P42 (Entanglement measures, concurrencies, separability criteria), 46N50. arXiv quant-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An entanglement witness is a Hermitian operator W on H<sub>A</sub> ⊗ H<sub>B</sub> such that Tr(Wσ) ≥ 0 for every separable state σ, while Tr(Wρ) &lt; 0 for at least one entangled state ρ.

**Problem.** A bipartite state ρ is entangled if and only if there exists an entanglement witness W detecting it with Tr(Wρ) &lt; 0.

**How the definition helps.** Because the separable states form a closed convex set, Hahn–Banach hyperplane separation immediately produces a separating linear functional Tr(W·) for every point outside it (our own). The hard work moves into constructing decomposable or optimal witnesses and checking positivity on all product vectors.

**Wikipedia:** [Entanglement witness](https://en.wikipedia.org/wiki/Entanglement_witness). It says: “If linear, then they can also be viewed as observables for which the expectation value of the entangled state is strictly outside the range of possible expectation values of any separable state.”

**Sources:**

- M. Horodecki, P. Horodecki, and R. Horodecki, Separability of mixed states: necessary and sufficient conditions, Phys. Lett. A 223 (1996), 1–8
- B. M. Terhal, Bell inequalities and the separability criterion, Phys. Lett. A 271 (2000), 319–326

### Trace distance as best measurement gap contracts under channels

**Remember:** Defining trace distance as max measurement bias makes channels shrink it because pulled-back tests stay valid.

*True by definition. Confidence: medium.* Rank \#12447. MSC 81P47 (Quantum channels, fidelity), 81P18. arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The trace distance of two quantum states is the largest total variation distance between the outcome distributions of one measurement applied to both. Total variation is the largest difference between the probabilities of one event.

**Problem.** Applying the same quantum channel to two states cannot increase their trace distance.

**How the definition helps.** Any measurement after the channel is a measurement on the original states, so the largest distinction cannot grow (our own argument). The Wikipedia text shows that measuring the signs of the eigenvalues of the difference attains the matrix formula, half the sum of its absolute eigenvalues.

**Wikipedia:** [Trace distance](https://en.wikipedia.org/wiki/Trace_distance). It says: “To understand why this maximum equals the trace distance between the states”

**Sources:** none listed.

### Commuting density matrices can always be broadcast

**Remember:** Broadcasting matches both marginals via correlations, so commuting states copy in their shared eigenbasis.

*Rules out counterexamples.* Rank \#12015. MSC 81P50 (Quantum state estimation, approximate cloning). arXiv quant-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A channel broadcasts a family of states if, for every state ρ in the family, both reduced states of its two-part output equal ρ. The two parts of the output may be correlated.

**Problem.** One channel broadcasts every state in a commuting family of finite-dimensional states.

**How the definition helps.** Commuting states share an eigenbasis, so in our own construction we measure in that basis and prepare the observed basis state at both outputs. Each output then has the eigenvalue distribution of ρ in that basis, which is ρ. Our own counterexample: broadcasting the pure states (1, 0) and (1, 1)⁄√2 forces a product output, which would clone them, contrary to the no-cloning theorem.

**Wikipedia:** [No-broadcasting theorem](https://en.wikipedia.org/wiki/No-broadcasting_theorem). It says: “there is no method capable of taking a single copy of either state and succeeding”

**Sources:**

- [Howard Barnum, Carlton M. Caves, Christopher A. Fuchs, Richard Jozsa and Benjamin Schumacher, Noncommuting Mixed States Cannot Be Broadcast (1996)](https://doi.org/10.1103/PhysRevLett.76.2818)

### Informationally complete POVMs reconstruct every state linearly

**Remember:** Requiring POVM effects {E<sub>k</sub>} to span End(H) makes the linear map ρ ↦ (Tr(E<sub>k</sub> ρ)) injective, enabling tomography.

*True by definition.* Rank \#11710. MSC 81P18 (Quantum state tomography, quantum state discrimination), 81P15. arXiv quant-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A POVM {E<sub>k</sub>} on a d-dimensional Hilbert space is informationally complete (IC) if its effects span the d²-dimensional space of all linear operators. A SIC-POVM is a minimal symmetric IC-POVM of d² rank-one effects with equal pairwise overlaps.

**Problem.** The outcome probability distribution p<sub>k</sub> = Tr(E<sub>k</sub> ρ) of an informationally complete POVM uniquely determines every quantum state ρ via linear inversion.

**How the definition helps.** Because the Hilbert–Schmidt inner product is nondegenerate, spanning End(H) makes ρ ↦ (Tr(E<sub>k</sub> ρ)) injective by linear algebra alone, and for a SIC-POVM the dual frame gives an explicit linear formula for ρ (our own). The open research problem moves into proving SIC-POVMs exist in every finite dimension d.

**Wikipedia:** [SIC-POVM](https://en.wikipedia.org/wiki/SIC-POVM). It says: “In this context, informational completeness is the property of a POVM of allowing to fully reconstruct input states from measurement data.”

**Sources:**

- J. M. Renes, R. Blume-Kohout, A. J. Scott, and C. M. Caves, Symmetric informationally complete quantum measurements, J. Math. Phys. 45 (2004), 2171–2180

### Excluding −I guarantees a nonzero stabilizer codespace

**Remember:** Banning −I leaves only I with nonzero trace, so averaging the Pauli stabilizer group traces to 2<sup>n</sup>/\|S\|.

*Rules out counterexamples. Confidence: medium.* Rank \#11902. MSC 81P73 (Computational stability and error-correcting codes for quantum computation and communication processing). arXiv quant-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Pauli operators on n qubits are tensor products of I, X, Y and Z, times ±1 or ±i. A stabilizer group is a commuting group of n-qubit Pauli operators that does not contain −I. Its stabilizer code is the space of vectors fixed by every element of the group.

**Problem.** The stabilizer code of every stabilizer group on n qubits is nonzero. Its dimension is 2ⁿ divided by the order of the group.

**How the definition helps.** The average of the group elements is the projection onto the stabilizer code, and the trace of a projection is its dimension (our own argument). Excluding −I also excludes ±iI, so the identity is the only element with nonzero trace (our own). So the trace of the average is 2ⁿ divided by the order of the group. The group {I, −I} shows why −I is excluded, since its only fixed vector is zero.

**Paper or page:** [Stabilizer Formalism for Operator Algebra Quantum Error Correction](https://arxiv.org/abs/2304.11442v2). It says: “Let 𝒮 be an abelian subgroup of 𝒫ₙ that does not contain −I, and let C be its stabilizer subspace.”

**Sources:**

- [Stabilizer Formalism for Operator Algebra Quantum Error Correction](https://arxiv.org/abs/2304.11442v2)

### Fidelity as best purification overlap cannot drop under channels

**Remember:** Defining fidelity as max \|⟨u, v⟩\| over purifications lets Stinespring isometries preserve or raise overlap.

*True by definition. Confidence: medium.* Rank \#10595. MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A purification of a state is a unit vector on a larger system whose reduced state is the given state. The fidelity of two states is the largest overlap \|⟨u, v⟩\| between purifications u and v of the two states on one larger system.

**Problem.** A quantum channel between finite-dimensional systems cannot decrease the fidelity of two states.

**How the definition helps.** Every channel is an isometry into the output and an environment, followed by discarding the environment (Stinespring). Applied to purifications of the inputs, the isometry gives purifications of the outputs with the same overlap (our own proof). So the output maximum is at least the input maximum. For states ρ and σ, Uhlmann’s theorem gives the fidelity as the sum of the singular values of √ρ√σ.

**Wikipedia:** [Fidelity of quantum states](https://en.wikipedia.org/wiki/Fidelity_of_quantum_states). It says: “the fidelity is the maximum overlap between purifications.”

**Sources:**

- [Armin Uhlmann, The Transition Probability in the State Space of a ∗-Algebra (1976)](https://doi.org/10.1016/0034-4877(76)90060-4)

### Partial-transpose negativity yields a computable entanglement monotone

**Remember:** Defining N(ρ) = (‖ρ<sup>T<sub>B</sub></sup>‖<sub>1</sub> − 1)/2 measures PPT violation by one trace norm and cannot rise under LOCC.

*True by definition.* Rank \#12193. MSC 81P42 (Entanglement measures, concurrencies, separability criteria). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The negativity of a bipartite state ρ is N(ρ) = (‖ρ<sup>T<sub>B</sub></sup>‖<sub>1</sub> − 1)/2, equal to the sum of magnitudes of the negative eigenvalues of its partial transpose ρ<sup>T<sub>B</sub></sup>.

**Problem.** Negativity vanishes on all separable (and PPT) states, is strictly positive whenever the Peres–Horodecki criterion detects entanglement, and is convex and nonincreasing under LOCC.

**How the definition helps.** Because Tr(ρ<sup>T<sub>B</sub></sup>) = 1, ‖ρ<sup>T<sub>B</sub></sup>‖<sub>1</sub> exceeds 1 if and only if ρ<sup>T<sub>B</sub></sup> has a negative eigenvalue, and convexity follows directly from the triangle inequality for the trace norm (our own). Proving full LOCC monotonicity moves the work into tracking Kraus decompositions under partial transpose.

**Wikipedia:** [Negativity (quantum mechanics)](https://en.wikipedia.org/wiki/Negativity_%28quantum_mechanics%29). It says: “In quantum mechanics, negativity is a measure of quantum entanglement which is easy to compute. It is a measure deriving from the PPT criterion for separability. It has been shown to be an entanglement monotone and hence a proper measure of entanglement.”

**Sources:**

- G. Vidal and R. F. Werner, Computable measure of entanglement, Phys. Rev. A 65 (2002), 032314

### Measure-and-prepare channels break all entanglement

**Remember:** Preparing states solely from measurement outcomes makes every reference-coupled output a product mixture.

*True by definition.* Rank \#11887. MSC 81P47 (Quantum channels, fidelity). arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A measure-and-prepare channel measures its input and then prepares an output state chosen only from the recorded classical outcome. A channel breaks entanglement if, for every untouched reference system, the joint output is a mixture of product states.

**Problem.** Every measure-and-prepare channel breaks entanglement.

**How the definition helps.** Given the outcome, the prepared state is fixed, so it is a product with the reference. In our own proof, forgetting the outcome averages these products with their probabilities, which gives a mixture of products.

**Paper or page:** [C\*-extreme entanglement breaking maps on operator systems](https://arxiv.org/abs/2306.07642v3). It says: “a Choi-Kraus decomposition with rank-one Choi-Kraus coefficients”

**Sources:**

- [C\*-extreme entanglement breaking maps on operator systems](https://arxiv.org/abs/2306.07642v3)

### Diamond norms stabilize channel distance against idle ancillas

**Remember:** Taking sup ‖(Φ ⊗ I<sub>n</sub>)(X)‖<sub>1</sub> over all idle sizes n makes channel distinguishability invariant under ancillas.

*True by definition.* Rank \#11776. MSC 81P47 (Quantum channels, fidelity), 47L25. arXiv quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The diamond norm of a linear map Φ on matrices is the supremum of the trace norm of (Φ ⊗ Iₙ)(X). The supremum is over every size n of idle system and every X of trace norm at most one. Here Iₙ is the identity map on n-by-n matrices, and the trace norm is the sum of singular values.

**Problem.** Tensoring a finite-dimensional linear map with an identity map does not change its diamond norm.

**How the definition helps.** An input X for Φ ⊗ Iₘ with idle size n is an input for Φ with idle size mn (our own proof). So the norm cannot grow. Conversely, tensor any input with a fixed pure state on the extra system, which keeps both trace norms.

**Wikipedia:** [Diamond norm](https://en.wikipedia.org/wiki/Diamond_norm). It says: “The diamond norm is the trace norm of the output of a trivial extension of a linear map, maximized over all possible inputs with trace norm at most one.”

**Sources:** none listed.

### Quantum discord isolates nonclassical correlation in separable states

**Remember:** Subtracting measurement info J(A\|B) from I(A:B) vanishes iff ρ is classical-quantum, not merely separable.

*True by definition.* Rank \#11618. MSC 81P43 (Quantum discord), 81P17. arXiv quant-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The quantum discord D(A\|B) = I(A:B) − max<sub>Π<sub>B</sub></sub> J(A\|Π<sub>B</sub>) is the gap between total quantum mutual information and the maximum classical information gained about A by a projective measurement on B.

**Problem.** Quantum discord is always nonnegative and vanishes if and only if ρ<sub>AB</sub> is diagonal in some orthonormal basis on B, so separable mixed states can still have strictly positive discord.

**How the definition helps.** Nonnegativity follows directly from strong subadditivity applied to the post-measurement state, and equality forces a basis on B commuting with ρ<sub>AB</sub> (our own). Computing discord in general shifts the difficulty into optimizing over all local measurements on B.

**Wikipedia:** [Quantum discord](https://en.wikipedia.org/wiki/Quantum_discord). It says: “From the work of these two research groups it follows that quantum correlations can be present in certain mixed separable states; In other words, separability alone does not imply the absence of quantum correlations.”

**Sources:**

- H. Ollivier and W. H. Zurek, Quantum discord: a measure of the quantumness of correlations, Phys. Rev. Lett. 88 (2001), 017901

### Nelson's current and osmotic velocities turn diffusion into Schrödinger

**Remember:** Splitting forward and backward drifts into current v and osmotic u velocities turns diffusion into ψ = √ρ e<sup>iS/ℏ</sup>.

*Makes the theorem clean to state or prove.* Rank \#9751. MSC 81P20 (Stochastic mechanics (including stochastic electrodynamics)), 60J60. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Nelson's stochastic mechanics, a diffusion process with forward drift b\_+ and backward drift b\_− has current velocity v = (b\_+ + b\_−)/2 and osmotic velocity u = (b\_+ − b\_−)/2 = (ℏ/2m) ∇ log ρ.

**Problem.** If the stochastic mean acceleration satisfies Newton's law m a = −∇V and v = ∇S/m is a gradient, then ψ = √ρ e<sup>iS/ℏ</sup> solves the time-dependent Schrödinger equation.

**How the definition helps.** Combining the continuity equation ∂<sub>t</sub> ρ + ∇·(ρ v) = 0 with the osmotic-current acceleration identity yields the exact Madelung equations, which assemble into iℏ ∂<sub>t</sub> ψ = (−ℏ²/2m Δ + V)ψ in two lines (our own). The analytical difficulty moves into controlling diffusion near nodes where ρ = 0.

**Wikipedia:** [Stochastic quantum mechanics](https://en.wikipedia.org/wiki/Stochastic_quantum_mechanics). It says: “It is best known for its derivation of the Schrödinger equation as the Kolmogorov equation for a certain type of conservative (or unitary) diffusion.”

**Sources:**

- E. Nelson, Derivation of the Schrödinger equation from Newtonian mechanics, Phys. Rev. 150 (1966), 1079–1085

### Unnormalized quantum instruments compose sequentially by linearity

**Remember:** Giving each outcome a CP map outputting probability times conditional state makes sequential measurements compose.

*True by definition.* Rank \#12566. MSC 81P15 (Quantum measurement theory, state operations, state preparations). arXiv quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite-outcome quantum instrument gives one completely positive linear map on density matrices per outcome, and these maps sum to a trace-preserving map. Completely positive means positive even when the map acts on part of a larger system. The output of each map is unnormalized: it is the outcome probability times the conditional state.

**Problem.** Suppose two finite-outcome quantum instruments act in order, the second on the output of the first. Then the composed outcome maps give the unnormalized final states, and their traces give the joint probabilities of the outcome pairs.

**How the definition helps.** Because the outputs are unnormalized, linearity of the second map multiplies its conditional probability by the first one. In our own argument, a first outcome of probability p gives p times its conditional state. The second map is linear, so it carries the factor p to its output. An impossible first outcome gives the zero matrix and so zero joint probability.

**Wikipedia:** [Quantum instrument](https://en.wikipedia.org/wiki/Quantum_instrument). It says: “a quantum instrument is a mathematical description of a quantum measurement, capturing both the classical and quantum outputs.”

**Sources:**

- [Masanao Ozawa, Quantum measuring processes of continuous observables (1984)](https://doi.org/10.1063/1.526000)

### Convex-roof entanglement of formation is automatically convex

**Remember:** Taking the infimum of average pure-state entropy over all decompositions guarantees mixing never raises entanglement.

*True by definition.* Rank \#13164. MSC 81P42 (Entanglement measures, concurrencies, separability criteria). arXiv quant-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A decomposition of a finite-dimensional bipartite state writes it as a probability mixture of pure states. The entanglement of formation of the state is the infimum, over all decompositions, of the average entanglement of the pure states. The entanglement of a pure state is the entropy −∑ p log₂ p of the eigenvalues p of either reduced state.

**Problem.** Mixing two states cannot give more entanglement of formation than the weighted mean of their entanglements of formation.

**How the definition helps.** A mixture of two states can use both their decompositions, scaled by the mixing weights, so its infimum is at most the weighted mean. In our own argument, choose decompositions within ε of each infimum and join the scaled lists. The result exceeds the weighted mean by at most ε, for every ε &gt; 0.

**Wikipedia:** [Entanglement of formation](https://en.wikipedia.org/wiki/Entanglement_of_formation). It says: “This kind of extension of a quantity defined on some set (here the pure states) to its convex hull (here the mixed states) is called a convex roof construction.”

**Sources:**

- [Charles H. Bennett, David P. DiVincenzo, John A. Smolin and William K. Wootters, Mixed-state entanglement and quantum error correction (1996)](https://doi.org/10.1103/PhysRevA.54.3824)

### Berry holonomy makes the closed-loop geometric phase gauge invariant

**Remember:** Parallel transport P(t)ψ′(t) = 0 around a loop of eigenlines gives a phase independent of local gauge choices.

*True by definition.* Rank \#1570. MSC 81Q70 (Differential geometric methods, including holonomy, Berry and Hannay phases, Aharonov-Bohm effect, etc. in quantum theory), 53C05, 53C80. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a smooth closed loop of lines, each the eigenspace of an isolated simple eigenvalue, with P(t) the projection onto the line at parameter t. Berry transport moves a unit vector ψ(t) in the line so that P(t)ψ′(t) = 0. The Berry phase factor is the scalar by which the vector at the end of the loop differs from the starting vector.

**Problem.** The Berry phase factor does not depend on how one chooses the phases of the eigenstates along the loop. The phase angle itself is only determined modulo 2π.

**How the definition helps.** The definition of Berry transport uses no choice of eigenstate phases. Transport returns to the same line, and the scalar of a linear map on a line does not depend on a basis (our own). In the local integral formula, a phase change adds a derivative to the connection, so the angle shifts only by a multiple of 2π.

**Wikipedia:** [Berry connection and curvature](https://en.wikipedia.org/wiki/Berry_connection_and_curvature), [Geometric phase](https://en.wikipedia.org/wiki/Geometric_phase). It says: “However, its integral along a closed path, the Berry phase γₙ, is gauge-invariant up to an integer multiple of 2π.”

**Sources:**

- [M. V. Berry, Quantal phase factors accompanying adiabatic changes, Proceedings of the Royal Society of London A (1984)](https://doi.org/10.1098/rspa.1984.0023)
- [Barry Simon, Holonomy, the quantum adiabatic theorem, and Berry's phase, Physical Review Letters (1983)](https://doi.org/10.1103/PhysRevLett.51.2167)

### A spectral gap keeps adiabatic evolution inside its eigenspace

**Remember:** Defining the Kato adiabatic generator by \[P′, P\] intertwines instantaneous eigenspaces up to O(1/(T Δ²)) leakage.

*Makes the theorem clean to state or prove.* Rank \#6157. MSC 81Q15 (Perturbation theories for operators and differential equations in quantum theory), 81Q70. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth time-dependent Hamiltonian H(s) (s = t/T) with spectral projection P(s) separated by gap Δ &gt; 0, the Kato adiabatic generator is H<sub>ad</sub>(s) = T H(s) + i\[P′(s), P(s)\], which evolves P(0) exactly to P(s).

**Problem.** Under physical evolution i ∂<sub>s</sub> U<sub>T</sub> = T H(s) U<sub>T</sub>, an initial state in Ran P(0) remains in Ran P(s) up to error O(1/(T Δ²)) as T → ∞ (the quantum adiabatic theorem).

**How the definition helps.** Comparing U<sub>T</sub> with the exact intertwining flow generated by H<sub>ad</sub> isolates the mismatch as the off-diagonal term \[P′, P\], which integrates by parts against the rapid phase factor e<sup>iT Δ s</sup> using the reduced resolvent (H − E)⁻¹(1 − P) (our own). Treating gapless spectra or non-unitary open systems requires far deeper spectral estimates.

**Wikipedia:** [Adiabatic theorem](https://en.wikipedia.org/wiki/Adiabatic_theorem). It says: “In simpler terms, a quantum mechanical system subjected to gradually changing external conditions adapts its functional form, but when subjected to rapidly varying conditions there is insufficient time for the functional form to adapt, so the spatial probability density remains unchanged.”

**Sources:**

- M. Born and V. Fock, Beweis des Adiabatensatzes, Z. Phys. 51 (1928), 165–180
- T. Kato, On the adiabatic theorem of quantum mechanics, J. Phys. Soc. Japan 5 (1950), 435–439

### Riesz contour projections make isolated eigenvalues analytic in λ

**Remember:** Writing P(λ) = −(2πi)⁻¹ ∮ (H(λ) − z)⁻¹ dz keeps rank P(λ) constant and makes Rayleigh–Schrödinger series converge.

*Makes the theorem clean to state or prove.* Rank \#7472. MSC 81Q15 (Perturbation theories for operators and differential equations in quantum theory), 47A55. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an isolated spectral subset separated by a closed contour Γ from the rest of σ(H(λ)), the Riesz spectral projection is the holomorphic functional calculus integral P(λ) = −(2πi)⁻¹ ∮\_Γ (H(λ) − z)⁻¹ dz.

**Problem.** For an analytic family H(λ) = H<sub>0</sub> + λV with a simple isolated eigenvalue E<sub>0</sub>, both E(λ) and P(λ) are analytic near λ = 0, guaranteeing a positive radius of convergence for perturbation theory.

**How the definition helps.** Because the resolvent (H(λ) − z)⁻¹ is holomorphic in λ uniformly on Γ, the contour integral P(λ) is holomorphic and continuous in norm, forcing its finite rank to stay constant and reducing H(λ) to a 1×1 analytic matrix Tr(H(λ)P(λ)) (our own). Estimating the exact convergence radius moves the work into controlling resolvent bounds along Γ.

**Wikipedia:** [Holomorphic functional calculus](https://en.wikipedia.org/wiki/Holomorphic_functional_calculus). It says: “More precisely, the functional calculus defines a continuous algebra homomorphism from the holomorphic functions on a neighbourhood of the spectrum of T to the bounded operators.”

**Sources:**

- T. Kato, Perturbation Theory for Linear Operators (1995)

### Random-matrix Vandermonde Jacobians enforce chaotic level repulsion

**Remember:** Diagonalizing invariant ensembles inserts the Vandermonde factor ∏ \|λ<sub>i</sub> − λ<sub>j</sub>\|<sup>β</sup>, forcing level repulsion.

*True by definition.* Rank \#892. MSC 81Q50 (Quantum chaos), 15B52. arXiv math-ph, nlin.CD. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Gaussian invariant random-matrix ensemble (GOE, GUE, GSE with Dyson index β = 1, 2, 4) assigns probability density proportional to exp(−c Tr H²) on real symmetric, complex Hermitian, or quaternionic self-dual matrices.

**Problem.** Eigenvalues of invariant random matrices repel with joint density proportional to ∏<sub>i&lt;j</sub> \|λ<sub>i</sub> − λ<sub>j</sub>\|<sup>β</sup> exp(−c ∑ λ<sub>i</sub>²), vanishing as s<sup>β</sup> at small level spacing s (matching Bohigas–Giannoni–Schmit quantum chaos).

**How the definition helps.** Diagonalizing H = U Λ U† yields the Jacobian ∏<sub>i&lt;j</sub> \|λ<sub>i</sub> − λ<sub>j</sub>\|<sup>β</sup> directly from the codimension of degenerate matrices, forcing level crossings to have probability zero (our own). Proving that deterministic chaotic Hamiltonians share this local spacing universality remains one of the deepest open problems in mathematical physics.

**Wikipedia:** [Random matrix](https://en.wikipedia.org/wiki/Random_matrix). It says: “Many physical phenomena, such as the spectrum of nuclei of heavy atoms, the thermal conductivity of a lattice, or the emergence of quantum chaos, can be modeled mathematically as problems concerning large, random matrices.”

**Sources:**

- M. L. Mehta, Random Matrices (2004)
- O. Bohigas, M. J. Giannoni, and C. Schmit, Characterization of chaotic quantum spectra and universality of level fluctuation laws, Phys. Rev. Lett. 52 (1984), 1–4

### Feynman parameters merge loop denominators into one quadratic square

**Remember:** Simplex-averaging 1/(A<sub>1</sub>⋯A<sub>n</sub>) into (n−1)! ∫ (∑ α<sub>i</sub> A<sub>i</sub>)<sup>−n</sup> dα collapses loop momenta into one shifted square.

*Makes the theorem clean to state or prove.* Rank \#9409. MSC 81Q30 (Feynman integrals and graphs; applications of algebraic topology and algebraic geometry), 81T18. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Feynman parametrization rewrites a product of propagator denominators as 1/(A<sub>1</sub>⋯A<sub>n</sub>) = (n − 1)! ∫<sub>Δ</sub> dα<sub>1</sub>⋯dα<sub>n</sub> δ(1 − ∑ α<sub>i</sub>) (∑ α<sub>i</sub> A<sub>i</sub>)<sup>−n</sup> over the standard simplex.

**Problem.** Every one-loop Feynman momentum integral reduces after completing the square in the loop momentum to a spherically symmetric radial integral plus a finite simplex integral.

**How the definition helps.** Replacing a product of shifted quadratics by a single convex combination ∑ α<sub>i</sub> A<sub>i</sub> lets one linear shift ℓ = k + q(α) eliminate all cross-terms so angular integration is trivial (our own). Evaluating the remaining parameter integrals on multi-loop graphs moves into algebraic geometry and periods.

**Wikipedia:** [Feynman parametrization](https://en.wikipedia.org/wiki/Feynman_parametrization). It says: “Feynman parametrization is a technique for evaluating loop integrals which arise from Feynman diagrams with one or more loops. It was introduced by Julian Schwinger and Richard Feynman in 1949 to perform calculations in quantum electrodynamics.”

**Sources:**

- R. P. Feynman, Space-time approach to quantum electrodynamics, Phys. Rev. 76 (1949), 769–789
- M. E. Peskin and D. V. Schroeder, An Introduction to Quantum Field Theory (1995)

### The Witten index cancels paired excited states by a signed trace

**Remember:** Weighting Tr(e<sup>−βH</sup>) by (−1)<sup>F</sup> cancels all excited boson–fermion pairs, leaving a β-invariant ground index.

*True by definition.* Rank \#9195. MSC 81Q60 (Supersymmetry and quantum mechanics). arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In supersymmetric quantum mechanics, the state space splits into orthogonal even and odd parts. A self-adjoint operator Q swaps the two parts, and Q² = H is the energy operator. The Witten index at inverse temperature β is the signed trace: the trace of exp(−βH) on even states minus that on odd states.

**Problem.** Suppose exp(−βH) has finite trace for every β &gt; 0. Then the Witten index does not depend on β, and it equals the number of even zero-energy states minus the number of odd ones.

**How the definition helps.** At energy E &gt; 0, Q/√E pairs even states one to one with odd states, so they cancel in the signed trace (our own proof). Q commutes with H, so it preserves each energy space, and (Q/√E)² is the identity there. Only zero-energy states remain, and their count does not depend on β.

**nLab:** [Witten index](https://ncatlab.org/nlab/show/Witten+index). It says: “The Witten index or supersymmetric index of a supersymmetric quantum field theory is its partition function with the trace-operation replaced by the super-trace.”

**Sources:**

- [Edward Witten, Constraints on supersymmetry breaking (1982)](https://doi.org/10.1016/0550-3213(82)90071-2)

### The Fubini–Study metric pairs ray distance with Berry curvature

**Remember:** Projecting ⟨dψ\|(1 − \|ψ⟩⟨ψ\|)\|dψ⟩ kills phase gauge shifts and unifies ray distance with Berry curvature.

*True by definition.* Rank \#3388. MSC 81Q70 (Differential geometric methods, including holonomy, Berry and Hannay phases, Aharonov-Bohm effect, etc. in quantum theory), 53C55. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On projective ray space ℂℙ<sup>n</sup>, the quantum geometric tensor Q<sub>ij</sub> = ⟨∂<sub>i</sub> ψ\|(I − \|ψ⟩⟨ψ\|)\|∂j ψ⟩ is a Hermitian positive-semidefinite form whose real part is the Fubini–Study metric g{ij} and whose imaginary part is −½ times the Berry curvature Ω<sub>ij</sub>.

**Problem.** Both the Fubini–Study distance and the Berry curvature are manifestly phase-gauge invariant, and positivity of Q immediately bounds curvature by the metric: Tr g ≥ \|Ω\|.

**How the definition helps.** Inserting the orthogonal projector I − \|ψ⟩⟨ψ\| annihilates any local phase shift \|ψ⟩ → e<sup>iα</sup>\|ψ⟩ in one line, while Cauchy–Schwarz on the Hermitian tensor Q = g − (i/2)Ω forces det g ≥ (Ω/2)² (our own). Integrating this trace inequality over the Brillouin zone yields lower bounds on superfluid weight in flat-band materials.

**Wikipedia:** [Fubini–Study metric](https://en.wikipedia.org/wiki/Fubini%E2%80%93Study_metric). It says: “In mathematics, the Fubini–Study metric is a Kähler metric on a complex projective space CPn endowed with a Hermitian form. A Fubini–Study metric is determined up to homothety (overall scaling) by invariance under such a U(n + 1) action; thus it is homogeneous.”

**Sources:**

- J. P. Provost and G. Vallee, Riemannian structure on manifolds of quantum states, Comm. Math. Phys. 76 (1980), 289–301

### Transmission eigenvalues quantize ballistic conductance in Landauer's formula

**Remember:** Expressing lead current through the transmission block t of S quantizes ballistic conductance as (2e²/h) Tr(t†t).

*Makes the theorem clean to state or prove.* Rank \#11453. MSC 81Q37 (Quantum dots, waveguides, ratchets, etc.), 81U05. arXiv cond-mat.mes-hall, quant-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a coherent two-terminal mesoscopic waveguide with scattering matrix S = \[\[r, t′\], \[t, r′\]\], the transmission eigenvalues T<sub>n</sub> ∈ \[0, 1\] are the eigenvalues of t†t.

**Problem.** At zero temperature and small bias, the two-terminal conductance equals G = (2e²/h) ∑<sub>n</sub> T<sub>n</sub>, producing quantized conductance plateaus in integer multiples of 2e²/h for clean ballistic channels.

**How the definition helps.** In each transverse waveguide mode, the 1D density of states (πℏ v<sub>n</sub>)⁻¹ cancels the group velocity v<sub>n</sub> exactly, leaving a universal conductance quantum e²/h per spin times the transmission probability T<sub>n</sub> (our own). Computing T<sub>n</sub> in disordered or interacting conductors moves into random-matrix transport theory.

**Wikipedia:** [Landauer formula](https://en.wikipedia.org/wiki/Landauer_formula). It says: “In mesoscopic physics, the Landauer formula—named after Rolf Landauer, who first suggested its prototype in 1957—is a formula relating the electrical resistance of a quantum conductor to the scattering properties of the conductor.”

**Sources:**

- R. Landauer, Spatial variation of currents and fields due to localized scatterers in metallic conduction, IBM J. Res. Dev. 1 (1957), 223–231
- M. Büttiker, Four-terminal phase-coherent conductance, Phys. Rev. Lett. 57 (1986), 1761–1764

### Antiunitary time reversal with T² = −I enforces Kramers pairs

**Remember:** Antiunitary T with T² = −I gives ⟨Tψ, ψ⟩ = −⟨Tψ, ψ⟩ = 0, pairing every eigenstate with an orthogonal partner.

*True by definition.* Rank \#10440. MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 81S05. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An antiunitary map is a conjugate-linear bijection T of a Hilbert space with ⟨Tu, Tw⟩ = ⟨w, u⟩ for all vectors u and w. Time reversal is an antiunitary map T.

**Problem.** If the energy operator commutes with T and T² = −I, every finite-dimensional energy eigenspace has even dimension. Any eigenvector has an orthogonal partner at the same energy.

**How the definition helps.** Antiunitarity and T² = −I give ⟨Tv, v⟩ = ⟨Tv, T²v⟩ = −⟨Tv, v⟩, so Tv is orthogonal to v. Commutation with the energy operator puts Tv at the same energy as an eigenvector v. In our own proof, the span of v and Tv and its orthogonal complement in the eigenspace are both T-invariant. Repeating the pairing on the complement gives even dimension.

**Wikipedia:** [Kramers' theorem](https://en.wikipedia.org/wiki/Kramers%27_theorem). It says: “If T : H → H is an antiunitary operator acting on a Hilbert space H satisfying T² = −1 and v a vector in H, then T v is orthogonal to v.”

**Sources:** none listed.

### Dynamical Lie algebras reduce quantum controllability to generation

**Remember:** Nested commutators of iH<sub>0</sub> and iH<sub>k</sub> span the dynamical Lie algebra, making SU(d) control a rank test.

*Makes the theorem clean to state or prove.* Rank \#9460. MSC 81Q93 (Quantum control), 93B05. arXiv quant-ph, math.OC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** For a controlled quantum system H(t) = H<sub>0</sub> + ∑<sub>k</sub> u<sub>k</sub>(t) H<sub>k</sub> on ℂ<sup>d</sup>, the dynamical Lie algebra g is the real Lie subalgebra of u(d) generated by {iH<sub>0</sub>, iH<sub>1</sub>, …, iH<sub>m</sub>} under nested commutators.

**Problem.** Every unitary gate in SU(d) is reachable by piecewise-constant control pulses u<sub>k</sub>(t) if and only if the dynamical Lie algebra contains su(d) (Lie-algebraic controllability).

**How the definition helps.** By the Baker–Campbell–Hausdorff formula, alternating short pulses of H<sub>a</sub> and H<sub>b</sub> generates their commutator \[H<sub>a</sub>, H<sub>b</sub>\], so the connected closure of reachable unitaries is the Lie group exp(g) (our own). Finding time-optimal smooth pulses minimizing decoherence moves the hard work into Pontryagin optimal control.

**Wikipedia:** [Coherent control](https://en.wikipedia.org/wiki/Coherent_control). It says: “Coherent control is a quantum mechanics-based method for controlling dynamic processes by light. The basic principle is to control quantum interference phenomena, typically by shaping the phase of laser pulses.”

**Sources:**

- D. D'Alessandro, Introduction to Quantum Control and Dynamics (2007)
- V. Jurdjevic and H. J. Sussmann, Control systems on Lie groups, J. Differential Equations 12 (1972), 313–329

### Resolvent-norm pseudospectra expose non-normal spectral instability

**Remember:** Defining σ\_ε(A) by ‖(A − z)⁻¹‖ ≥ 1/ε equals the exact union of spectra of all ε-perturbations A + E.

*True by definition.* Rank \#12656. MSC 81Q12 (Nonselfadjoint operator theory in quantum theory including creation and destruction operators), 47A10. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The ε-pseudospectrum of a closed operator A is the set σ\_ε(A) = {z ∈ ℂ : ‖(A − zI)⁻¹‖ ≥ 1/ε} (taking the norm to be ∞ on the spectrum σ(A)).

**Problem.** A point z lies in σ\_ε(A) if and only if z is an exact eigenvalue of A + E for some perturbation E with ‖E‖ ≤ ε, explaining why non-normal quantum operators exhibit huge spectral drift.

**How the definition helps.** If ‖(A − zI)⁻¹‖ ≥ 1/ε, picking a unit vector with ‖(A − zI)v‖ ≤ ε lets a rank-one perturbation E of norm ≤ ε annihilate (A + E − zI)v in one step, and the converse follows by Neumann series (our own). Computing tight resolvent contours for non-self-adjoint differential operators carries the real semiclassical work.

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “The ε-pseudospectrum of a matrix A consists of all eigenvalues of matrices which are ε-close to A: Λϵ(A)={λ∈ℂ∣∃x∈ℂn∖{0},∃E∈ℂn×n:(A+E)x=λx,‖E‖≤ϵ}.”

**Sources:**

- L. N. Trefethen and M. Embree, Spectra and Pseudospectra: The Behavior of Nonnormal Matrices and Operators (2005)

### The Bethe–Salpeter kernel resums ladders into relativistic bound states

**Remember:** Isolating the two-particle irreducible kernel K resums all ladder exchanges into one integral equation.

*Makes the theorem clean to state or prove.* Rank \#9665. MSC 81Q40 (Bethe-Salpeter and other integral equations arising in quantum theory), 81T18. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The Bethe–Salpeter equation writes the relativistic two-body bound-state amplitude Γ(P, p) as Γ(P, p) = ∫ (d⁴k/(2π)⁴) K(P, p, k) S<sub>1</sub>(k + P/2) Γ(P, k) S<sub>2</sub>(k − P/2), where K is the sum of two-particle irreducible interaction graphs.

**Problem.** Relativistic bound states appear as poles of the four-point Green function solved nonperturbatively by the homogeneous Bethe–Salpeter eigenvalue equation, whereas any finite perturbation order misses bound poles.

**How the definition helps.** Grouping diagrams by two-particle irreducibility turns the infinite geometric sum G = G<sub>0</sub> + G<sub>0</sub> K G into a single closed integral equation whose homogeneous solutions pick out the exact bound-state masses P² = M² (our own). Computing K beyond ladder truncation and controlling Wick-rotated singularities carry the hard QFT work.

**Wikipedia:** [Bethe–Salpeter equation](https://en.wikipedia.org/wiki/Bethe%E2%80%93Salpeter_equation). It says: “The Bethe–Salpeter equation (BSE, named after Hans Bethe and Edwin Salpeter) is an integral equation, the solution of which describes the structure of a relativistic two-body (particles) bound state in a covariant formalism quantum field theory (QFT).”

**Sources:**

- E. E. Salpeter and H. A. Bethe, A relativistic equation for bound-state problems, Phys. Rev. 84 (1951), 1232–1242

### Shape-invariant SUSY partners generate exact spectra by recursion

**Remember:** When partner potentials satisfy V\_+(x; a<sub>0</sub>) = V\_−(x; a<sub>1</sub>) + R(a<sub>1</sub>), every excited energy is simply ∑ R(a<sub>k</sub>).

*True by definition.* Rank \#11245. MSC 81Q60 (Supersymmetry and quantum mechanics), 81Q05. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A family of supersymmetric partner potentials V\_±(x; a) = W(x; a)² ± W′(x; a) is shape invariant if V\_+(x; a<sub>0</sub>) = V\_−(x; a<sub>1</sub>) + R(a<sub>1</sub>) for a shifted parameter a<sub>1</sub> = f(a<sub>0</sub>) and x-independent constant R(a<sub>1</sub>).

**Problem.** Every shape-invariant 1D potential (harmonic, Coulomb, Morse, Pöschl–Teller) has closed-form energy levels E<sub>n</sub> = ∑<sub>k=1</sub><sup>n</sup> R(a<sub>k</sub>) obtained purely algebraically without solving differential equations.

**How the definition helps.** Because H\_+(a<sub>0</sub>) and H\_−(a<sub>0</sub>) share all excited levels while H\_+(a<sub>0</sub>) = H\_−(a<sub>1</sub>) + R(a<sub>1</sub>) has ground energy R(a<sub>1</sub>), iterating the shift peels off every eigenvalue one by one as a telescoping sum (our own). Classifying all possible shape-invariant superpotentials W(x; a) moves into special-function algebra.

**Wikipedia:** [Supersymmetric quantum mechanics](https://en.wikipedia.org/wiki/Supersymmetric_quantum_mechanics). It says: “Supersymmetric quantum mechanics has found applications outside of high-energy physics, such as providing new methods to solve quantum mechanical problems, providing useful extensions to the WKB approximation, and statistical mechanics.”

**Sources:**

- L. E. Gendenshtein, Derivation of exact spectra of the Schrödinger equation by means of supersymmetry, JETP Lett. 38 (1983), 356–359
- F. Cooper, A. Khare, and U. Sukhatme, Supersymmetry and quantum mechanics, Phys. Rep. 251 (1995), 267–385

### Unbroken PT symmetry gives non-Hermitian Hamiltonians real spectra

**Remember:** When antilinear PT commutes with H and shares its eigenstate ψ, PT(Hψ) = λ\* PTψ = λ PTψ forces λ to be real.

*True by definition.* Rank \#12780. MSC 81Q12 (Nonselfadjoint operator theory in quantum theory including creation and destruction operators), 81Q10. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A non-Hermitian Hamiltonian H is PT-symmetric if it commutes with the antilinear combined parity–time involution PT. Its PT symmetry is unbroken when every eigenstate ψ of H is simultaneously an eigenstate of PT.

**Problem.** Every eigenvalue of a PT-symmetric Hamiltonian with unbroken PT symmetry is strictly real.

**How the definition helps.** Applying antilinear PT to Hψ = λψ yields H(PTψ) = PT(Hψ) = λ\*(PTψ); since PTψ = μψ is a nonzero multiple of ψ, comparing eigenvalues gives λ = λ\* in one line (our own). Proving that PT symmetry is unbroken and constructing a positive-definite metric operator C moves all the hard analysis into spectral perturbation.

**Wikipedia:** [Non-Hermitian quantum mechanics](https://en.wikipedia.org/wiki/Non-Hermitian_quantum_mechanics). It says: “In physics, non-Hermitian quantum mechanics describes quantum mechanical systems where Hamiltonians are not Hermitian. These Hamiltonians are typically characterized by complex energies indicative of underlying interactions of the system with an environment through gain and loss channels.”

**Sources:**

- C. M. Bender and S. Boettcher, Real spectra in non-Hermitian Hamiltonians having PT symmetry, Phys. Rev. Lett. 80 (1998), 5243–5246

### Metric-graph energy forms force Kirchhoff vertex conditions

**Remember:** Defining the graph Laplacian via ∑∫\|f′\|² on vertex-continuous functions forces outgoing slopes to sum to 0.

*True by definition.* Rank \#11794. MSC 81Q35 (Quantum mechanics on special spaces: manifolds, fractals, graphs, lattices), 81Q10. arXiv math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a finite metric graph, whose edges are intervals of positive finite length, the energy of f is ∫\|f′\|² summed over edges. The energy is defined on functions with square-integrable derivatives that take one common value at each vertex. The associated operator A is defined by ⟨Af, g⟩ = ∫f′ conj(g′), summed over edges, for every such function g.

**Problem.** The associated operator acts as the negative second derivative on each edge. Its domain consists of the functions above with square-integrable second derivatives and zero sum of outgoing derivatives at each vertex.

**How the definition helps.** Integrating by parts against a test function leaves, at each vertex, its single value times the sum of outgoing derivatives (our own proof). Test values at different vertices are independent, so the boundary terms vanish only when each sum is zero. The theorem associating an operator to the energy makes this the operator’s domain.

**Paper or page:** [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3). It says: “(Aq f)\|ₑ = −f\|ₑ″ + q\|ₑ f\|ₑ”

**Sources:**

- [Geometric spectral theory of quantum graphs](https://arxiv.org/abs/2310.02707v3)

### Spectral flattening retracts gapped Hamiltonians onto involutions

**Remember:** Replacing invertible H by sign(H) = H\|H\|⁻¹ keeps every symmetry and deforms gapped phases to ±1 involutions.

*True by definition.* Rank \#12178. MSC 81Q10 (Selfadjoint operator theory in quantum theory, including spectral analysis), 55R50. arXiv math-ph, cond-mat.mes-hall. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The flattening of a gapped Hamiltonian, which is an invertible Hermitian matrix H, is sign(H) = H\|H\|⁻¹. It is +1 on eigenvectors with positive eigenvalue and −1 on the others. A symmetry class is a set of unitary or antiunitary operators that commute or anticommute with H.

**Problem.** In each symmetry class, the space of gapped Hamiltonians deformation retracts onto the flat ones, those with H² = 1. For example, in class AI with N bands the flat ones form the union of the real Grassmannians Gr(n, N).

**How the definition helps.** sign is an odd real function, so sign(H) commutes with every operator, unitary or antiunitary, that commutes with H, and anticommutes with every one that anticommutes with H. So the path (1 − t)H + t·sign(H) stays in the class, and it stays gapped because each eigenvalue moves between λ and sign(λ) without crossing 0 (our own). The work that remains is to identify the space of flat Hamiltonians with a classifying space of K-theory.

**Wikipedia:** [Periodic table of topological insulators and topological superconductors](https://en.wikipedia.org/wiki/Periodic_table_of_topological_insulators_and_topological_superconductors). It says: “For each of the symmetry classes, the question can be simplified by deforming the Hamiltonian into a "projective" Hamiltonian”

**Sources:** none listed.

### The Maslov index fixes semiclassical quantization across caustics

**Remember:** Counting caustic windings via the Maslov index μ shifts Bohr–Sommerfeld loops to ∮ p·dq = 2πℏ(n + μ/4).

*Makes the theorem clean to state or prove.* Rank \#10201. MSC 81Q20 (Semiclassical techniques, including WKB and Maslov methods applied to problems in quantum theory), 81S10. arXiv math-ph, math.SG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Maslov index μ(γ) of a closed loop γ on a Lagrangian torus in phase space is the signed intersection count of its tangent Lagrangian planes with the caustic hypersurface where position projection drops rank.

**Problem.** Single-valued global WKB wavefunctions on an integrable torus satisfy the EBK quantization condition ∮\_γ p·dq = 2πℏ(n + μ(γ)/4), automatically giving the ½ zero-point shift for oscillators.

**How the definition helps.** Each fold caustic introduces a −π/2 phase shift in the stationary-phase connection formula; recording the net winding as an integer topological invariant makes global phase matching single-valued (our own). Proving asymptotic accuracy as ℏ → 0 requires microlocal analysis of Fourier integral operators.

**Wikipedia:** [Maslov index](https://en.wikipedia.org/wiki/Maslov_index). It says: “Informally, it records the winding of a family of Lagrangian subspaces relative to the locus of subspaces that fail to be transverse to a chosen reference Lagrangian.”

**Sources:**

- V. P. Maslov, Theory of Perturbations and Asymptotic Methods (1965)
- J. B. Keller, Corrected Bohr–Sommerfeld quantum conditions for nonseparable systems, Annals of Physics 4 (1958), 180–188

### Poincaré irreps classify elementary particles by mass and spin

**Remember:** Defining a particle as a unitary Poincaré irrep classifies it by momentum orbit (mass) and little group (spin).

*Makes the theorem clean to state or prove.* Rank \#3732. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81V25, 20C35. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Wigner's classification, an elementary relativistic particle is a positive-energy irreducible unitary projective representation of the Poincaré group, induced from a momentum orbit and an irreducible representation of its stabilizer (little group).

**Problem.** Positive-energy elementary particles fall cleanly into massive particles labeled by mass m &gt; 0 and spin s ∈ ½ℕ (from SU(2)), and massless particles labeled by half-integer helicity (from ISO(2)).

**How the definition helps.** Mackey's induced-representation theory reduces Poincaré irreps directly to classifying Lorentz orbits in momentum space and representations of each orbit's stabilizer subgroup (our own). The hard step is verifying that every irreducible representation comes from this induction.

**Wikipedia:** [Wigner's classification](https://en.wikipedia.org/wiki/Wigner%27s_classification). It says: “In mathematics and theoretical physics, Wigner's classification is a classification of the nonnegative energy irreducible unitary representations of the Poincaré group which have either finite or zero mass eigenvalues.”

**Sources:**

- E. P. Wigner, On Unitary Representations of the Inhomogeneous Lorentz Group, Annals of Mathematics 40 (1939), 149–204

### The GNS quotient turns every C\*-algebra state into a Hilbert vector

**Remember:** Quotienting A by null ideal {a : ω(a\*a) = 0} turns any algebraic state ω into a cyclic vector ⟨Ω, π(a)Ω⟩.

*True by definition.* Rank \#4204. MSC 81R15 (Operator algebra methods applied to problems in quantum theory), 46L05, 81T05. arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a positive normalized linear functional (state) ω on a C\*-algebra A, the Gelfand–Naimark–Segal (GNS) Hilbert space H\_ω is the completion of A / N\_ω with inner product ⟨\[a\], \[b\]⟩ = ω(a\*b), where N\_ω = {a ∈ A : ω(a\*a) = 0}.

**Problem.** Every state ω on an abstract observable C\*-algebra is realized as a vector expectation ω(a) = ⟨Ω, π(a)Ω⟩ in a unique cyclic \*-representation, proving every C\*-algebra embeds in B(H).

**How the definition helps.** Cauchy–Schwarz makes N\_ω a left ideal so left multiplication passes to A / N\_ω, and positivity of ω(a\*b\*ba) ≤ ‖b‖² ω(a\*a) makes π(b) bounded automatically (our own). Summing GNS representations over all pure states gives the faithful Gelfand–Naimark embedding.

**Wikipedia:** [Gelfand–Naimark–Segal construction](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Naimark%E2%80%93Segal_construction). It says: “given a C∗-algebra A, the Gelfand–Naimark–Segal construction establishes a correspondence between cyclic ∗-representations of A and certain linear functionals on A (called states).”

**Sources:**

- I. M. Gelfand and M. A. Naimark, On the imbedding of normed rings into the ring of operators in Hilbert space, Mat. Sb. 12 (1943), 197–213
- I. E. Segal, Irreducible representations of operator algebras, Bull. Amer. Math. Soc. 53 (1947), 73–88

### The Yang–Baxter relation makes row transfer matrices commute

**Remember:** Requiring R<sub>12</sub>R<sub>13</sub>R<sub>23</sub> = R<sub>23</sub>R<sub>13</sub>R<sub>12</sub> zips transfer matrices past each other, yielding commuting charges.

*True by definition.* Rank \#2559. MSC 81R12 (Groups and algebras in quantum theory and relations with integrable systems), 81R50. arXiv math-ph, nlin.SI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An operator R(u) on V ⊗ V satisfies the Yang–Baxter equation when R<sub>12</sub>(u − v) R<sub>13</sub>(u) R<sub>23</sub>(v) = R<sub>23</sub>(v) R<sub>13</sub>(u) R<sub>12</sub>(u − v) on V ⊗ V ⊗ V.

**Problem.** Transfer matrices T(u) = Tr<sub>a</sub>(R<sub>a1</sub>(u)⋯R<sub>aN</sub>(u)) built from a Yang–Baxter R-matrix commute for all spectral parameters: \[T(u), T(v)\] = 0.

**How the definition helps.** Inserting R<sub>ab</sub>(u − v) and its inverse inside the trace zips R<sub>ab</sub> sequentially across all N lattice sites by the Yang–Baxter move, immediately swapping T(u) and T(v) (our own). Expanding ln T(u) in u then generates a full family of commuting quantum Hamiltonians.

**Wikipedia:** [Yang–Baxter equation](https://en.wikipedia.org/wiki/Yang%E2%80%93Baxter_equation). It says: “In quantum integrable models, the Yang–Baxter equation ensures that multi-particle scattering processes can be factorized into a sequence of two-body interactions, preserving exact solvability.”

**Sources:**

- R. J. Baxter, Exactly Solved Models in Statistical Mechanics (1982)
- C. N. Yang, Some Exact Results for the Many-Body Problem in one Dimension with Repulsive Delta-Function Interaction (1967)

### Shifting a gauge-coupled scalar gives gauge bosons mass via Higgs

**Remember:** Expanding φ = (v + h)e<sup>iθ</sup> in unitary gauge turns \|D\_μ φ\|² directly into the gauge boson mass ½g²v²A².

*True by definition.* Rank \#4971. MSC 81R40 (Symmetry breaking in quantum theory), 81T13. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Higgs mechanism, a scalar field φ with gauge-covariant derivative D\_μ φ = (∂\_μ − ig A\_μ)φ minimizes a gauge-invariant potential at a nonzero vacuum expectation value \|⟨φ⟩\| = v &gt; 0.

**Problem.** Gauge bosons associated with broken generators acquire exact tree-level masses m<sub>A</sub> = gv without breaking gauge invariance, while the would-be Goldstone bosons become their longitudinal polarizations.

**How the definition helps.** Absorbing the Goldstone phase θ(x) into A\_μ via a local gauge transformation (unitary gauge) puts φ = (v + h)/√2, so \|D\_μ φ\|² immediately expands to ½(∂h)² + ½g²v² A\_μ A<sup>μ</sup> (our own). Proving renormalizability of massive Yang–Mills theories in general R\_ξ gauges moves all the hard work into the 't Hooft–Veltman Slavnov–Taylor identities.

**Wikipedia:** [Higgs mechanism](https://en.wikipedia.org/wiki/Higgs_mechanism). It says: “Below some extremely high temperature, the field causes spontaneous symmetry breaking during interactions. The breaking of symmetry triggers the Higgs mechanism, causing the bosons with which it interacts to have mass.”

**Sources:**

- P. W. Higgs, Broken symmetries and the masses of gauge bosons, Phys. Rev. Lett. 13 (1964), 508–509
- F. Englert and R. Brout, Broken symmetry and the mass of gauge vector mesons, Phys. Rev. Lett. 13 (1964), 321–323

### The Virasoro central extension captures 2D conformal anomalies

**Remember:** Centrally extending Witt algebra with (c/12)m(m² − 1)δ<sub>m+n,0</sub> linearizes projective 2D conformal symmetries.

*True by definition.* Rank \#2644. MSC 81R10 (Infinite-dimensional groups and algebras motivated by physics, including Virasoro, Kac-Moody, W-algebras and other current algebras and their representations), 81T40, 17B68. arXiv hep-th, math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Virasoro algebra is the unique nontrivial central extension of the Witt algebra of circle vector fields, with generators L<sub>m</sub> and central element c obeying \[L<sub>m</sub>, L<sub>n</sub>\] = (m − n)L<sub>m+n</sub> + (c/12)m(m² − 1)δ<sub>m+n,0</sub>.

**Problem.** Every projective unitary representation of circle diffeomorphisms lifts to a genuine representation of the Virasoro algebra, with c = 0 on the Möbius subalgebra L<sub>−1</sub>, L<sub>0</sub>, L<sub>1</sub>.

**How the definition helps.** Because H²(Witt, ℂ) is one-dimensional, all quantum phase anomalies in 2D conformal transformations collapse into one scalar number c (the central charge), while m(m² − 1) vanishes for m ∈ {−1, 0, 1} so global Möbius invariance remains unbroken (our own).

**Wikipedia:** [Virasoro algebra](https://en.wikipedia.org/wiki/Virasoro_algebra). It says: “In mathematics, the Virasoro algebra is a complex Lie algebra and the unique nontrivial central extension of the Witt algebra.”

**Sources:**

- M. A. Virasoro, Subsidiary Conditions and Ghosts in Dual-Resonance Models, Physical Review D 1 (1970), 2933–2936
- V. G. Kac and A. K. Raina, Bombay Lectures on Highest Weight Representations of Infinite Dimensional Lie Algebras (1987)

### Hopf coproduct and antipode make quantum-group modules a rigid category

**Remember:** Adding coproduct Δ, counit ε, and antipode S automatically defines tensor, trivial, and dual modules.

*True by definition.* Rank \#1995. MSC 81R50 (Quantum groups and related algebraic methods applied to problems in quantum theory), 16T05. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Hopf algebra is a unital associative algebra equipped with algebra homomorphisms Δ: H → H ⊗ H (coproduct) and ε: H → k (counit), plus an anti-homomorphism S: H → H (antipode) obeying m(S ⊗ id)Δ = ηε = m(id ⊗ S)Δ.

**Problem.** Representations of any Hopf algebra (including deformed quantum groups U<sub>q</sub>(g)) form a monoidal category with tensor products via Δ, a trivial unit via ε, and duals via S.

**How the definition helps.** Acting on V ⊗ W by Δ(h), on the base field by ε(h), and on V\* by (h·f)(v) = f(S(h)v) turns the Hopf axioms directly into associativity, unit, and evaluation-coevaluation laws (our own). Proving that q-deformed quantum groups remain semisimple at generic q moves into Lusztig's representation theory.

**Wikipedia:** [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “The representation theory of a Hopf algebra is particularly nice, since the existence of compatible comultiplication, counit, and antipode allows for the construction of tensor products of representations, trivial representations, and dual representations.”

**Sources:**

- V. G. Drinfeld, Quantum groups, Proc. ICM Berkeley (1986), 798–820
- C. Kassel, Quantum Groups (1995)

### Broken continuous symmetries force gapless Goldstone modes

**Remember:** When a continuous symmetry fixes H but rotates the vacuum, moving slowly along the vacuum orbit costs zero energy.

*True by definition.* Rank \#5274. MSC 81R40 (Symmetry breaking in quantum theory), 81T10, 82D03. arXiv hep-th, cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A continuous global symmetry group G of a Hamiltonian or action is spontaneously broken when the ground state (vacuum) is invariant only under a proper subgroup H ⊂ G.

**Problem.** Every broken continuous symmetry generator produces a massless (gapless) Goldstone excitation whose energy vanishes as momentum approaches zero.

**How the definition helps.** Because the symmetry commutes with H, rotating the vacuum globally costs zero energy; slowly varying the rotation angle in space therefore produces arbitrarily low-energy excitations tangent to the vacuum manifold G/H (our own). Rigorous proofs track the commutator of the conserved current with a local order parameter.

**Wikipedia:** [Goldstone boson](https://en.wikipedia.org/wiki/Goldstone_boson). It says: “In physics, Goldstone bosons or Nambu–Goldstone bosons are bosons that appear necessarily in models exhibiting spontaneous breakdown of continuous symmetries.”

**Sources:**

- J. Goldstone, Field theories with superconductor solutions, Nuovo Cimento 19 (1961), 154–164
- J. Goldstone, A. Salam, and S. Weinberg, Broken Symmetries, Physical Review 127 (1962), 965–970

### Chirality projectors split massless Dirac fields into Weyl spinors

**Remember:** Defining γ<sup>5</sup> = iγ<sup>0γ^1γ^2γ^3</sup> anticommutes with every γ<sup>μ</sup>, decoupling massless Dirac spinors via P\_± = (1 ± γ<sup>5</sup>)/2.

*True by definition.* Rank \#7527. MSC 81R20 (Covariant wave equations in quantum theory, relativistic quantum mechanics), 81R25. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The chirality operator γ<sup>5</sup> = i γ<sup>0</sup> γ<sup>1</sup> γ<sup>2</sup> γ<sup>3</sup> squares to I and anticommutes with every γ<sup>μ</sup>, defining orthogonal chirality projectors P<sub>L</sub> = ½(I − γ<sup>5</sup>) and P<sub>R</sub> = ½(I + γ<sup>5</sup>).

**Problem.** When m = 0, the four-component Dirac equation decouples into two independent two-component Lorentz-covariant Weyl equations of definite handedness.

**How the definition helps.** Because γ<sup>5</sup> anticommutes with γ<sup>μ</sup>, it commutes with all Lorentz generators σ<sup>μν</sup> = (i/4)\[γ<sup>μ</sup>, γ<sup>ν</sup>\] and intertwines P<sub>L</sub> with P<sub>R</sub> across γ<sup>μ</sup> ∂\_μ, so the kinetic term splits cleanly while only the mass term m(ψ̄<sub>L</sub> ψ<sub>R</sub> + ψ̄<sub>R</sub> ψ<sub>L</sub>) couples them (our own). Checking whether chiral gauge couplings survive quantization moves into chiral anomaly cancellation.

**Wikipedia:** [Weyl equation](https://en.wikipedia.org/wiki/Weyl_equation). It says: “Mathematically, any Dirac fermion can be decomposed as two Weyl fermions of opposite chirality coupled by the mass term.”

**Sources:**

- H. Weyl, Elektron und Gravitation I, Z. Phys. 56 (1929), 330–352

### The RTT relation generates commuting quantum transfer matrices

**Remember:** Requiring R<sub>12</sub> T<sub>1</sub>(u) T<sub>2</sub>(v) = T<sub>2</sub>(v) T<sub>1</sub>(u) R<sub>12</sub> makes tracing auxiliary spaces prove \[t(u), t(v)\] = 0.

*True by definition.* Rank \#9716. MSC 81R12 (Groups and algebras in quantum theory and relations with integrable systems), 81R50. arXiv math-ph, nlin.SI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the quantum inverse scattering method, a monodromy matrix T(u) acting on auxiliary × quantum space obeys the RTT relation R<sub>12</sub>(u − v) T<sub>1</sub>(u) T<sub>2</sub>(v) = T<sub>2</sub>(v) T<sub>1</sub>(u) R<sub>12</sub>(u − v) for an invertible Yang–Baxter R-matrix.

**Problem.** The transfer matrices t(u) = Tr<sub>aux</sub> T(u) commute for all spectral parameters u and v, generating a full family of commuting quantum Hamiltonians and algebraic Bethe creation operators.

**How the definition helps.** Multiplying on the right by R<sub>12</sub>⁻¹ and taking the trace over both auxiliary spaces cancels R<sub>12</sub> by cyclicity of trace, giving t(u)t(v) = t(v)t(u) in two lines (our own). Diagonalizing t(u) via the off-diagonal B(u) entries produces the algebraic Bethe ansatz equations.

**Wikipedia:** [Quantum inverse scattering method](https://en.wikipedia.org/wiki/Quantum_inverse_scattering_method). It says: “In quantum physics, the quantum inverse scattering method, similar to the closely related algebraic Bethe ansatz, is a method for solving integrable models in 1+1 dimensions, introduced by Leon Takhtajan and L. D. Faddeev in 1979.”

**Sources:**

- L. D. Faddeev, How algebraic Bethe ansatz works for integrable model, Les Houches Lectures (1996)

### CAR anticommutation relations bound fermionic fields by norm

**Remember:** Requiring {a(f), a\*(g)} = ⟨f, g⟩ gives a\*(f)a(f) ≤ ‖f‖² I, forcing every fermionic field operator to be bounded.

*True by definition.* Rank \#9928. MSC 81R15 (Operator algebra methods applied to problems in quantum theory), 81S05, 46L60. arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The canonical anticommutation relations (CAR) C\*-algebra over a Hilbert space H is generated by operators a(f) (antilinear in f) satisfying {a(f), a(g)} = 0 and {a(f), a\*(g)} = ⟨f, g⟩ I.

**Problem.** Unlike unbounded bosonic CCR operators, every fermionic creation and annihilation operator is automatically bounded with exact norm ‖a(f)‖ = ‖f‖, giving a unique C\*-norm.

**How the definition helps.** For a unit vector f, N = a\*(f)a(f) obeys N² = a\*(f)(I − a\*(f)a(f))a(f) = N since a(f)² = 0, so N is a projection with ‖a(f)‖² = ‖N‖ = 1 immediately (our own). Classifying inequivalent quasi-free representations of the infinite-mode CAR algebra moves into Bogoliubov Hilbert–Schmidt criteria.

**Wikipedia:** [CCR and CAR algebras](https://en.wikipedia.org/wiki/CCR_and_CAR_algebras). It says: “In mathematics and physics CCR algebras (after canonical commutation relations) and CAR algebras (after canonical anticommutation relations) arise from the quantum mechanical study of bosons and fermions, respectively.”

**Sources:**

- O. Bratteli and D. W. Robinson, Operator Algebras and Quantum Statistical Mechanics 2 (1997)

### Coherent-state group orbits resolve the identity via Schur's lemma

**Remember:** Integrating projectors U(g)\|ψ<sub>0</sub>⟩⟨ψ<sub>0</sub>\|U(g)† over an irrep's group orbit commutes with U(G), forcing a multiple of I.

*Makes the theorem clean to state or prove.* Rank \#8779. MSC 81R30 (Coherent states), 22E70. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a square-integrable unitary irreducible representation U of a Lie group G, Perelomov generalized coherent states are the orbit states \|g⟩ = U(g)\|ψ<sub>0</sub>⟩ modulo the stabilizer phase of a fiducial vector \|ψ<sub>0</sub>⟩.

**Problem.** Generalized coherent states automatically form an overcomplete frame satisfying the resolution of the identity c⁻¹ ∫<sub>G/H</sub> \|g⟩⟨g\| dμ(g) = I.

**How the definition helps.** Left-invariance of the measure dμ makes the integrated operator ∫ \|g⟩⟨g\| dμ commute with every U(h), so Schur's lemma forces it to be a nonzero scalar multiple of the identity in one line (our own). Computing the exact normalization constant c and verifying square-integrability carries the representation-theoretic work.

**Wikipedia:** [Coherent state](https://en.wikipedia.org/wiki/Coherent_state). It says: “These states, expressed as eigenvectors of the lowering operator and forming an overcomplete family, were introduced in the early papers of John R. Klauder”

**Sources:**

- A. M. Perelomov, Coherent states for arbitrary Lie group, Comm. Math. Phys. 26 (1972), 222–236

### Planar Temperley–Lieb tangles turn braid relations into diagram isotopy

**Remember:** Drawing e<sub>i</sub> as non-crossing cup-cap tangles with loop factor δ makes e<sub>i</sub> e<sub>i±1</sub> e<sub>i</sub> = e<sub>i</sub> a string pull.

*Makes the theorem clean to state or prove.* Rank \#9549. MSC 81R50 (Quantum groups and related algebraic methods applied to problems in quantum theory), 57K10, 82B23. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Temperley–Lieb algebra TL<sub>n</sub>(δ) is generated by e<sub>1</sub>, …, e<sub>n−1</sub> with relations e<sub>i</sub>² = δ e<sub>i</sub>, e<sub>i</sub> e<sub>i±1</sub> e<sub>i</sub> = e<sub>i</sub>, and e<sub>i</sub> e<sub>j</sub> = e<sub>j</sub> e<sub>i</sub> for \|i − j\| ≥ 2, realized diagrammatically by planar non-crossing matchings.

**Problem.** The linear combination σ<sub>i</sub> = A + A⁻¹ e<sub>i</sub> with δ = −A² − A⁻² automatically satisfies the Artin braid group and Yang–Baxter relations, yielding the Jones knot polynomial via Markov traces.

**How the definition helps.** In Kauffman's diagram basis, straightening an S-bend proves e<sub>i</sub> e<sub>i±1</sub> e<sub>i</sub> = e<sub>i</sub> visually and expands Reidemeister moves by pure planar isotopy (our own). Building positive-definite subfactor towers and proving Jones's discrete index spectrum {4 cos²(π/n)} carries the deep operator-algebra work.

**Wikipedia:** [Temperley–Lieb algebra](https://en.wikipedia.org/wiki/Temperley%E2%80%93Lieb_algebra). It says: “In statistical mechanics, the Temperley–Lieb algebra is an algebra from which are built certain transfer matrices, invented by Neville Temperley and Elliott Lieb. It is also related to integrable models, knot theory and the braid groups, quantum groups and subfactors of von Neumann algebras.”

**Sources:**

- H. N. V. Temperley and E. H. Lieb, Relations between the 'percolation' and 'colouring' problem and other graph-theoretical problems associated with regular planar lattices, Proc. Roy. Soc. A 322 (1971), 251–280
- V. F. R. Jones, Hecke algebra representations of braid groups and link polynomials, Ann. of Math. 126 (1987), 335–388

### Charge-conjugation reality defines self-conjugate Majorana fermions

**Remember:** Imaginary gamma matrices make iγ<sup>μ</sup> ∂\_μ − m real, admitting self-conjugate Majorana spinors ψ = ψ\*.

*True by definition.* Rank \#8433. MSC 81R20 (Covariant wave equations in quantum theory, relativistic quantum mechanics), 81R25. arXiv hep-th, cond-mat.supr-con. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Majorana spinor obeys the Lorentz-covariant reality constraint ψ = ψ<sup>c</sup> = C ψ̄<sup>T</sup> under charge conjugation; in a Majorana basis where all γ<sup>μ</sup> are purely imaginary, this simplifies to ψ = ψ\*.

**Problem.** Massive spin-1/2 fermions can be strictly neutral and identical to their own antiparticles, halving the complex degrees of freedom of a Dirac field.

**How the definition helps.** In a basis with imaginary γ<sup>μ</sup>, the operator iγ<sup>μ</sup> ∂\_μ − m has purely real matrix entries, so real solutions remain real under both time evolution and Lorentz boosts immediately (our own). Determining in which spacetime dimensions a real Majorana basis exists moves into Bott periodicity of real Clifford algebras.

**Wikipedia:** [Majorana equation](https://en.wikipedia.org/wiki/Majorana_equation). It says: “In physics, the Majorana equation is a relativistic wave equation. It is named after the Italian physicist Ettore Majorana, who proposed it in 1937 as a means of describing fermions that are their own antiparticle.”

**Sources:**

- E. Majorana, Teoria simmetrica dell'elettrone e del positrone, Nuovo Cimento 14 (1937), 171–184

### Affine Lie algebras lift loop symmetries to integrable current modules

**Remember:** Extending the loop algebra 𝔤\[t, t⁻¹\] by a central level k enables positive-energy modules for 2D current algebras.

*True by definition.* Rank \#4962. MSC 81R10 (Infinite-dimensional groups and algebras motivated by physics, including Virasoro, Kac-Moody, W-algebras and other current algebras and their representations), 81T40. arXiv math.RT, hep-th. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a finite-dimensional simple Lie algebra 𝔤 with invariant form (·,·), its affine Lie algebra 𝔤̂ is the central extension of the loop algebra 𝔤 ⊗ ℂ\[t, t⁻¹\] with bracket \[X t<sup>m</sup>, Y t<sup>n</sup>\] = \[X, Y\] t<sup>m+n</sup> + m(X, Y)δ<sub>m+n,0</sub> k.

**Problem.** Nonzero positive integer levels k admit nontrivial integrable highest-weight representations whose characters satisfy modular transformation laws and Macdonald identities.

**How the definition helps.** Without the central term k, positive-energy unitary loop representations would be trivial; adding the canonical 2-cocycle m(X, Y)δ<sub>m+n,0</sub> produces an affine root system with a Weyl–Kac character formula (our own).

**Wikipedia:** [Affine Lie algebra](https://en.wikipedia.org/wiki/Affine_Lie_algebra). It says: “The affine Lie algebra 𝔤̂ is obtained by adding one extra dimension to the loop algebra and modifying the commutator in a non-trivial way, which physicists call a quantum anomaly.”

**Sources:**

- V. G. Kac, Infinite-Dimensional Lie Algebras (1983)

### Feynman–Kac turns Euclidean path integrals into Wiener expectations

**Remember:** Imaginary time swaps oscillatory phases for Brownian motion, expressing e<sup>−tH</sup> rigorously as a Wiener expectation.

*Makes the theorem clean to state or prove.* Rank \#1865. MSC 81S40 (Path integrals in quantum mechanics), 81Q10, 47N50. arXiv math-ph, math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For H = −½Δ + V on L²(ℝ<sup>d</sup>), the Feynman–Kac formula defines the Euclidean propagator as (e<sup>−tH</sup>f)(x) = 𝔼<sub>x</sub>\[exp(−∫<sub>0</sub><sup>t</sup> V(B<sub>s</sub>) ds) f(B<sub>t</sub>)\], averaging over Brownian paths B<sub>s</sub> starting at x.

**Problem.** For bounded-below potentials V, the Brownian expectation rigorously equals the heat semigroup e<sup>−tH</sup>, immediately proving positivity-improving ground states and diamagnetic bounds.

**How the definition helps.** Replacing e<sup>iS/ℏ</sup> with the real damping weight exp(−∫ V ds) against genuine Wiener measure avoids the nonexistence of complex Feynman measure, while Trotter's product formula links discrete Brownian steps to e<sup>−t(−½Δ+V)</sup> (our own).

**Wikipedia:** [Feynman–Kac formula](https://en.wikipedia.org/wiki/Feynman%E2%80%93Kac_formula). It says: “The Feynman–Kac formula resulted, which proves rigorously a real-valued analogy to Feynman's path integrals.”

**Sources:**

- M. Kac, On distributions of certain Wiener functionals, Trans. Amer. Math. Soc. 65 (1949), 1–13
- B. Simon, Functional Integration and Quantum Physics (1979)

### Exponentiated Weyl relations restore Stone–von Neumann uniqueness

**Remember:** Requiring bounded unitaries U(s)V(t) = e<sup>icst</sup>V(t)U(s) excludes domain pathologies and gives a unique irrep.

*Rules out counterexamples.* Rank \#7271. MSC 81S05 (Commutation relations and statistics as related to quantum mechanics (general)), 81R15, 43A80. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Weyl relations concern two one-parameter unitary groups U(s) and V(t), for position and momentum, each continuous on every vector. They require U(s)V(t) = exp(icst)V(t)U(s) for all real s and t, with a fixed real c ≠ 0.

**Problem.** Any two irreducible pairs of groups that satisfy the Weyl relations for the same c are unitarily equivalent. A pair is irreducible if its groups have no common closed invariant subspace other than zero and the whole space.

**How the definition helps.** The Weyl relations force V(t) to shift the spectrum of position by every real amount, which the commutation relation alone does not. Position on a bounded interval has bounded spectrum, so it cannot satisfy the Weyl relations. Yet, in our own example, it and periodic momentum satisfy the commutation relation on smooth functions supported inside the interval. The Stone–von Neumann theorem proves uniqueness from the Weyl relations.

**Wikipedia:** [Stone–von Neumann theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93von_Neumann_theorem). It says: “one must require that the operators satisfy the exponentiated form of the canonical commutation relations, known as the Weyl relations.”

**Sources:**

- [Hermann Weyl, Quantenmechanik und Gruppentheorie (1927)](https://doi.org/10.1007/BF02055756)
- [John von Neumann, Die Eindeutigkeit der Schrödingerschen Operatoren (1931)](https://doi.org/10.1007/BF01457956)

### Lie–Trotter time slicing turns unitary propagators into path sums

**Remember:** Slicing e<sup>−it(T+V)/ℏ</sup> as lim (e<sup>−i(t/N)T/ℏ</sup> e<sup>−i(t/N)V/ℏ</sup>)<sup>N</sup> inserts position bases to build Feynman's path sum.

*Makes the theorem clean to state or prove.* Rank \#5576. MSC 81S40 (Path integrals in quantum mechanics), 47D03. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Lie–Trotter product formula expresses the exponential of a sum of two operators as e<sup>t(A+B)</sup> = lim<sub>N→∞</sub> (e<sup>(t/N)A</sup> e<sup>(t/N)B</sup>)<sup>N</sup>, applied to H = T + V in quantum mechanics.

**Problem.** Splitting kinetic and potential evolution over N infinitesimal slices and inserting N − 1 position resolutions directly turns the quantum propagator ⟨x<sub>f</sub>\|e<sup>−itH/ℏ</sup>\|x<sub>i</sub>⟩ into Feynman's action-weighted path integral.

**How the definition helps.** On each slice, e<sup>−iΔt V(x)/ℏ</sup> is diagonal in position while e<sup>−iΔt p²/(2mℏ)</sup> has an explicit Gaussian kernel exp(im(x<sub>k+1</sub> − x<sub>k</sub>)²/(2ℏΔt)), whose product over k sums directly into exp(i S<sub>N</sub> / ℏ) (our own). Proving strong operator convergence for unbounded T + V moves into the Trotter–Kato theorem.

**Wikipedia:** [Lie product formula](https://en.wikipedia.org/wiki/Lie_product_formula). It says: “The Lie–Trotter product formula and the Trotter–Kato theorem extend this to certain unbounded linear operators A and B. The formula has applications, for example, in the path integral formulation of quantum mechanics.”

**Sources:**

- H. F. Trotter, On the product of semi-groups of operators, Proc. Amer. Math. Soc. 10 (1959), 545–551
- E. Nelson, Feynman integrals and the Schrödinger equation, J. Math. Phys. 5 (1964), 332–343

### Lindblad form guarantees completely positive Markovian open dynamics

**Remember:** Generators −i\[H, ρ\] + ∑(L<sub>k</sub> ρ L<sub>k</sub>† − ½{L<sub>k</sub>†L<sub>k</sub>, ρ}) characterize every CPTP quantum dynamical semigroup.

*Rules out counterexamples.* Rank \#5477. MSC 81S22 (Open systems, reduced dynamics, master equations, decoherence), 81P47, 47N60. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Lindbladian (GKSL generator) on density matrices has the form ℒ(ρ) = −(i/ℏ)\[H, ρ\] + ∑<sub>k</sub> (L<sub>k</sub> ρ L<sub>k</sub>† − ½ L<sub>k</sub>†L<sub>k</sub> ρ − ½ ρ L<sub>k</sub>†L<sub>k</sub>) for self-adjoint H and jump operators L<sub>k</sub>.

**Problem.** A linear generator ℒ produces a continuous semigroup e<sup>tℒ</sup> of completely positive trace-preserving maps for all t ≥ 0 if and only if ℒ has Lindblad form.

**How the definition helps.** The cyclic trace cancels each jump term to keep Tr(ℒ(ρ)) = 0, while the sandwich L<sub>k</sub> ρ L<sub>k</sub>† ensures complete positivity for small t (our own). The converse uses the Choi matrix of e<sup>tℒ</sup> differentiated at t = 0.

**Wikipedia:** [Lindbladian](https://en.wikipedia.org/wiki/Lindbladian). It says: “The resulting dynamics are no longer unitary, but still satisfy the property of being trace-preserving and completely positive for any initial condition.”

**Sources:**

- G. Lindblad, On the generators of quantum dynamical semigroups, Comm. Math. Phys. 48 (1976), 119–130
- V. Gorini, A. Kossakowski, and E. C. G. Sudarshan, Completely positive dynamical semigroups of N-level systems, J. Math. Phys. 17 (1976), 821–825

### Grassmann Berezin integration turns fermionic Gaussians into determinants

**Remember:** Setting ∫ dθ = 0 and ∫ θ dθ = 1 on anticommuting Grassmann variables makes ∫ e<sup>−θ̄ M θ</sup> dθ̄ dθ equal det(M).

*True by definition.* Rank \#6352. MSC 81S40 (Path integrals in quantum mechanics), 81T18, 15A75. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For anticommuting Grassmann generators θ<sub>i</sub> θ<sub>j</sub> = −θ<sub>j</sub> θ<sub>i</sub> (so θ<sub>i</sub>² = 0), the Berezin integral is the linear functional defined on each generator by ∫ dθ<sub>i</sub> = 0 and ∫ θ<sub>i</sub> dθ<sub>i</sub> = 1.

**Problem.** Fermionic Gaussian path integrals evaluate directly to det(M) (and Pf(A) for real skew-symmetric A), putting fermionic loops in the numerator with an automatic minus sign.

**How the definition helps.** Because θ<sub>i</sub>² = 0 truncates e<sup>−θ̄ M θ</sup> at the top-degree term (−1)<sup>n</sup> (θ̄ M θ)<sup>n</sup> / n!, picking out the coefficient of θ̄<sub>1</sub> θ<sub>1</sub> ⋯ θ̄<sub>n</sub> θ<sub>n</sub> sums over permutations with Grassmann signs, yielding det(M) in two lines (our own). Defining regularized functional determinants det(i∂̸ − m) in infinite dimensions carries the QFT renormalization work.

**Wikipedia:** [Berezin integral](https://en.wikipedia.org/wiki/Berezin_integral). It says: “the Berezin integral, named after Felix Berezin (also known as Grassmann integral, after Hermann Grassmann) is a way to define integration for functions of Grassmann variables (elements of the exterior algebra).”

**Sources:**

- F. A. Berezin, The Method of Second Quantization (1966)

### Entropic uncertainty bounds conjugate spreads without vanishing floors

**Remember:** Bounding H(\|ψ\|²) + H(\|ψ̂\|²) ≥ 1 + log π via Hausdorff–Young avoids state-dependent vanishing commutators.

*Rules out counterexamples.* Rank \#10259. MSC 81S07 (Uncertainty relations, also entropic), 81P17, 42A38. arXiv quant-ph, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Entropic uncertainty replaces variance products by the sum of differential Shannon entropies H(\|ψ\|²) + H(\|ψ̂\|²) of position and momentum densities (or discrete outcome entropies H(X) + H(Z) for two orthonormal bases).

**Problem.** Every normalized wave function obeys the Białynicki-Birula–Mycielski bound H(\|ψ\|²) + H(\|ψ̂\|²) ≥ d(1 + log π), and every finite-dimensional pair of bases obeys Maassen–Uffink H(X) + H(Z) ≥ −2 log max<sub>j,k</sub> \|⟨x<sub>j</sub>\|z<sub>k</sub>⟩\|.

**How the definition helps.** Unlike ⟨\[A, B\]⟩, which can vanish on an eigenstate of A even when A and B do not commute, the maximum overlap c = max \|⟨x<sub>j</sub>\|z<sub>k</sub>⟩\| is strictly state-independent, and differentiating Beckner's sharp Hausdorff–Young norm inequality at p = 2 yields the exact Gaussian entropy floor (our own). Proving the sharp Hausdorff–Young constant carries the deep harmonic analysis.

**Wikipedia:** [Entropic uncertainty](https://en.wikipedia.org/wiki/Entropic_uncertainty). It says: “It turns out that Heisenberg's uncertainty principle can be expressed as a lower bound on the sum of these entropies. This is stronger than the usual statement of the uncertainty principle in terms of the product of standard deviations.”

**Sources:**

- I. Białynicki-Birula and J. Mycielski, Uncertainty relations for information entropy in wave mechanics, Comm. Math. Phys. 44 (1975), 129–132
- H. Maassen and J. B. M. Uffink, Generalized entropic uncertainty relations, Phys. Rev. Lett. 60 (1988), 1103–1106

### Groenewold's no-go theorem rules out exact polynomial quantization

**Remember:** Quantizing two classical Poisson forms of q²p² differs by −ℏ²/3, blocking exact polynomial quantization.

*Rules out counterexamples.* Rank \#8189. MSC 81S08 (Canonical quantization), 81S10. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An exact canonical quantization would be a linear map Q from phase-space polynomials to operators sending q ↦ x, p ↦ p̂ irreducibly and obeying Q({f, g}) = (iℏ)⁻¹\[Q(f), Q(g)\] for all polynomials f, g.

**Problem.** No linear quantization map can preserve the Poisson-to-commutator homomorphism on all polynomials of degree at most 4 (the Groenewold–van Hove theorem).

**How the definition helps.** Writing q²p² in two classically identical Poisson-bracket ways, (1/9){q³, p³} = (1/3){q²p, qp²}, forces Q(q³) and Q(p³) from degree-2 brackets and yields a nonzero discrepancy −ℏ²/3 between the two operator commutators (our own). Evading this obstruction motivates both geometric polarization and formal deformation quantization.

**Wikipedia:** [Canonical quantization](https://en.wikipedia.org/wiki/Canonical_quantization). It says: “The word canonical arises from the Hamiltonian approach to classical mechanics, in which a system's dynamics is generated via canonical Poisson brackets, a structure which is only partially preserved in canonical quantization.”

**Sources:**

- H. J. Groenewold, On the principles of elementary quantum mechanics, Physica 12 (1946), 405–460
- M. J. Gotay, Obstructions to quantization, Mechanics: From Theory to Computation (2000), 171–216

### Projection operators split open dynamics into the Nakajima–Zwanzig equation

**Remember:** Projecting ρ onto Pρ = (Tr<sub>B</sub> ρ) ⊗ ρ<sub>B</sub> eliminates bath modes into one exact memory-kernel master equation.

*Makes the theorem clean to state or prove.* Rank \#10546. MSC 81S22 (Open systems, reduced dynamics, master equations, decoherence), 82C10. arXiv quant-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a system–bath Liouvillian L and an idempotent projection Pρ = (Tr<sub>B</sub> ρ) ⊗ ρ<sub>B</sub> onto product states with a fixed reference bath state ρ<sub>B</sub> (and complement Q = I − P), the Nakajima–Zwanzig equation solves for Qρ in terms of Pρ.

**Problem.** For factorized initial conditions Qρ(0) = 0, the reduced density matrix obeys the exact closed integro-differential master equation ∂<sub>t</sub> Pρ(t) = P L P ρ(t) + ∫<sub>0</sub><sup>t</sup> P L e<sup>Q L (t − s)</sup> Q L P ρ(s) ds.

**How the definition helps.** Splitting ∂<sub>t</sub> ρ = L(P + Q)ρ into coupled equations for Pρ and Qρ and applying Duhamel's variation of constants to the Qρ equation eliminates the irrelevant bath component in three algebraic lines (our own). Approximating the memory kernel K(t − s) to obtain positive Markovian Lindblad generators carries the real open-systems work.

**Wikipedia:** [Nakajima–Zwanzig equation](https://en.wikipedia.org/wiki/Nakajima%E2%80%93Zwanzig_equation). It says: “By means of a projection operator, the dynamics is split into a slow, collective part (relevant part) and a rapidly fluctuating irrelevant part. The goal is to develop dynamical equations for the collective part.”

**Sources:**

- S. Nakajima, On quantum theory of transport phenomena, Prog. Theor. Phys. 20 (1958), 948–959
- R. Zwanzig, Ensemble method in the theory of irreversibility, J. Chem. Phys. 33 (1960), 1338–1341

### Diagonal coherent-state P weights reduce normal averages to integrals

**Remember:** Expanding ρ = ∫ P(α)\|α⟩⟨α\| d²α turns ⟨(a†)<sup>m</sup> a<sup>n⟩</sup> into classical integrals ∫ (α\*)<sup>m</sup> α<sup>n</sup> P(α) d²α in one line.

*True by definition.* Rank \#11899. MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics), 81V80. arXiv quant-ph, physics.optics. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Glauber–Sudarshan P representation expands a bosonic density operator diagonally in coherent-state projectors as ρ = ∫ P(α) \|α⟩⟨α\| d²α.

**Problem.** Every normally ordered expectation value equals a classical phase-space moment ⟨(a†)<sup>m</sup> a<sup>n⟩</sup> = ∫ (α\*)<sup>m</sup> α<sup>n</sup> P(α) d²α, making failure of P(α) ≥ 0 the standard criterion for nonclassical light.

**How the definition helps.** Because a\|α⟩ = α\|α⟩ and ⟨α\|a† = α\*⟨α\|, evaluating Tr((a†)<sup>m</sup> a<sup>n</sup> \|α⟩⟨α\|) pulls out (α\*)<sup>m</sup> α<sup>n</sup> immediately inside the integral (our own). Handling highly singular distributions P(α) for Fock and squeezed states moves into tempered-distribution analysis.

**Wikipedia:** [Glauber–Sudarshan P representation](https://en.wikipedia.org/wiki/Glauber%E2%80%93Sudarshan_P_representation). It says: “The P representation is the quasiprobability distribution in which observables are expressed in normal order. Despite many useful applications in laser theory and coherence theory, the Sudarshan–Glauber P representation has the peculiarity that it is not always positive, and is not a bona-fide probability function.”

**Sources:**

- R. J. Glauber, Coherent and incoherent states of the radiation field, Phys. Rev. 131 (1963), 2766–2788
- E. C. G. Sudarshan, Equivalence of semiclassical and quantum mechanical descriptions of statistical light beams, Phys. Rev. Lett. 10 (1963), 277–279

### Wigner functions reproduce both position and momentum marginals

**Remember:** Integrating the symmetrized Fourier transform W(x, p) over p or x recovers \|ψ(x)\|² or \|ψ̂(p)\|² exactly.

*True by definition.* Rank \#10278. MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics). arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Wigner function of a normalized smooth rapidly decaying wavefunction ψ on ℝ, in units ℏ = 1, is W(x,p) = (2π)⁻¹∫ exp(−ipy) ψ(x+y/2) conj(ψ(x−y/2)) dy. The two arguments sit symmetrically about x, so one Fourier integral sees both position and momentum.

**Problem.** Integrating the Wigner function over momentum gives the position probability density. Integrating over position gives the momentum probability density.

**How the definition helps.** Integrating over p is Fourier inversion at y = 0, which gives \|ψ(x)\|² (our own derivation). Integrating over x, the change u = x+y/2, v = x−y/2 has Jacobian one and splits the integral into the momentum wavefunction times its conjugate.

**Wikipedia:** [Wigner quasiprobability distribution](https://en.wikipedia.org/wiki/Wigner_quasiprobability_distribution). It says: “Marginal distributions for x and p are recovered by integrating over p and x respectively.”

**Sources:**

- [Eugene Wigner, On the Quantum Correction For Thermodynamic Equilibrium (1932)](https://doi.org/10.1103/PhysRev.40.749)

### Primitive Markovian channels forget every initial state

**Remember:** Requiring some power Φ<sup>N</sup> to send all states to full rank gives a unique fixed point via Perron–Frobenius.

*Rules out counterexamples.* Rank \#11835. MSC 81S22 (Open systems, reduced dynamics, master equations, decoherence). arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A quantum channel Φ is a completely positive trace-preserving linear map on matrices. It is primitive if one fixed number N of steps sends every state to a full-rank state. That is, Φᴺ(ρ) is positive definite for every state ρ.

**Problem.** Every primitive channel converges under iteration to one fixed full-rank state, regardless of its input.

**How the definition helps.** By the quantum Perron–Frobenius theorem, a primitive channel has a full-rank stationary state with simple eigenvalue one. All its other eigenvalues lie strictly inside the unit circle. Trace preservation then makes every input converge to that state. In our own example, the qubit channel that measures in a basis and prepares the other basis state alternates between the two basis states forever.

**Paper or page:** [Zero-error communication under discrete-time Markovian dynamics](https://arxiv.org/abs/2402.18703v3). It says: “∃ N ∈ ℕ such that ∀ ρ ∈ 𝕊𝒹(ℂ) and n ≥ N, Φⁿ(ρ) is of full rank.”

**Sources:**

- [Zero-error communication under discrete-time Markovian dynamics](https://arxiv.org/abs/2402.18703v3)
- [Mikel Sanz, David Pérez-García, Michael M. Wolf and J. Ignacio Cirac, A Quantum Version of Wielandt’s Inequality (2010)](https://doi.org/10.1109/TIT.2010.2054552)

### Pulling back operator products makes the Moyal star associative

**Remember:** Defining f ⋆ g = W⁻¹(W(f)W(g)) under invertible Weyl quantization inherits associativity from operators.

*True by definition.* Rank \#8531. MSC 81S30 (Phase-space methods including Wigner distributions, etc. applied to problems in quantum mechanics). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Weyl quantization W turns each smooth rapidly decaying function on phase space into an operator on wavefunctions, and W is one to one. The Moyal product of two such functions f and g is the function whose quantization is the composition of theirs. In symbols, f ⋆ g = W⁻¹(W(f)W(g)).

**Problem.** The Moyal product is associative on smooth rapidly decaying functions on phase space.

**How the definition helps.** Both bracketings of three functions give W⁻¹ of the same composition of three operators, because composition is associative (our own explanation). Composition keeps the kernels smooth and rapidly decaying, so W⁻¹ applies. This definition agrees with the Moyal integral formula, and formally with the derivative series, which need not converge.

**Wikipedia:** [Moyal product](https://en.wikipedia.org/wiki/Moyal_product). It says: “It is an associative, non-commutative product”

**Sources:**

- [Hilbrand J. Groenewold, On the Principles of Elementary Quantum Mechanics (1946)](https://doi.org/10.1007/978-94-017-6065-2)

### The Higgs mechanism gives gauge bosons mass without breaking gauge invariance

**Remember:** Expanding a gauge-coupled scalar around a nonzero vacuum converts Goldstone modes into massive boson polarizations.

*Makes the theorem clean to state or prove.* Rank \#2008. MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 81V15, 70S20. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Higgs mechanism, a scalar field coupled to a gauge field via covariant derivatives D\_μ φ acquires a nonzero vacuum expectation value v that spontaneously breaks part of the gauge symmetry.

**Problem.** Expanding \|D\_μ φ\|² around ⟨φ⟩ = v generates gauge-boson mass terms m<sub>A</sub> ∝ gv while absorbing the would-be massless Goldstone bosons as longitudinal spin-0 polarizations, preserving renormalizability and unitarity.

**How the definition helps.** In unitary gauge the Goldstone phase is gauged away completely, leaving a quadratic mass term g²v²A\_μA<sup>μ</sup> directly inside \|D\_μ φ\|² without any explicit symmetry-breaking mass term (our own). Proving perturbative renormalizability of massive non-abelian gauge theories to all orders required the 't Hooft–Veltman R\_ξ gauges.

**Wikipedia:** [Higgs mechanism](https://en.wikipedia.org/wiki/Higgs_mechanism). It says: “Below some extremely high temperature, the field causes spontaneous symmetry breaking during interactions. The breaking of symmetry triggers the Higgs mechanism, causing the bosons with which it interacts to have mass.”

**Sources:**

- P. W. Higgs, Broken Symmetries and the Masses of Gauge Bosons, Phys. Rev. Lett. 13 (1964), 508–509

### Covariant derivative commutators yield gauge-covariant field strength

**Remember:** Defining field strength as F<sub>ij</sub> = \[D<sub>i</sub>, D<sub>j</sub>\] makes it conjugate automatically as UFU⁻¹ under gauge changes.

*True by definition.* Rank \#4207. MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 53C05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A gauge change U is a position-dependent change of basis for the internal field values, and a covariant derivative D changes to UDU⁻¹ under it. The field strength F in two coordinate directions is the commutator DᵢDⱼ − DⱼDᵢ, which is a matrix acting at each point.

**Problem.** Under a gauge change, F becomes UFU⁻¹. Therefore the trace of F² does not change.

**How the definition helps.** Conjugation by U carries DᵢDⱼ − DⱼDᵢ to U(DᵢDⱼ − DⱼDᵢ)U⁻¹, so F becomes UFU⁻¹ (our own proof). Then F² becomes UF²U⁻¹, and cyclicity of the trace leaves its trace unchanged.

**Wikipedia:** [Gauge covariant derivative](https://en.wikipedia.org/wiki/Gauge_covariant_derivative). It says: “Unlike the partial derivatives, the gauge covariant derivatives do not commute. However they almost do in the sense that the commutator is not an operator of order 2 but of order 0, i.e. is linear over functions:”

**Sources:** none listed.

### Atiyah's cobordism functor classifies 2D TQFTs as Frobenius algebras

**Remember:** Defining TQFT as a symmetric monoidal cobordism functor turns 2D surface gluings into Frobenius algebra axioms.

*True by definition.* Rank \#1055. MSC 81T45 (Topological field theories in quantum mechanics), 58Z05, 18M30. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In Atiyah's axioms, an n-dimensional TQFT is a symmetric monoidal functor Z from the category of oriented n-dimensional cobordisms to vector spaces, sending disjoint unions to tensor products and gluing to composition.

**Problem.** Two-dimensional oriented TQFTs are classified up to isomorphism by finite-dimensional commutative Frobenius algebras via A = Z(S¹).

**How the definition helps.** Every oriented 2D cobordism decomposes into caps, cups, and pairs of pants, and the topological diffeomorphisms between gluings translate directly into associativity, commutativity, unit, and nondegenerate Frobenius pairing on Z(S¹) (our own). Checking the sufficiency of Morse relations on surfaces completes the classification.

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory), [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “Now, topological field theory is viewed as a functor, not on a fixed dimension but on all dimensions at the same time.”

**Sources:**

- M. F. Atiyah, Topological quantum field theories, Publ. Math. IHÉS 68 (1988), 175–186
- J. Kock, Frobenius Algebras and 2D Topological Quantum Field Theories (2004)

### The Callan–Symanzik equation turns cutoff invariance into coupling flow

**Remember:** Setting μ d/dμ of bare correlators to zero produces a first-order PDE whose beta function governs running couplings.

*True by definition.* Rank \#4002. MSC 81T17 (Renormalization group methods applied to problems in quantum field theory), 81T15. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The renormalization-group beta function β(g) = μ ∂g/∂μ and anomalous dimension γ(g) = (μ/2) ∂ ln Z/∂μ encode how renormalized couplings and field normalizations compensate an arbitrary shift in the renormalization scale μ.

**Problem.** Because bare correlation functions are independent of μ, renormalized n-point functions obey the linear Callan–Symanzik PDE \[μ ∂/∂μ + β(g) ∂/∂g + n γ(g)\] G<sup>(n)</sup> = 0, whose characteristics determine high-energy scaling.

**How the definition helps.** Differentiating G<sub>R</sub><sup>(n)</sup> = Z<sup>−n/2</sup> G<sub>B</sub><sup>(n)</sup> with respect to μ annihilates G<sub>B</sub><sup>(n)</sup> by definition, yielding the Callan–Symanzik equation in one application of the chain rule (our own). Computing β(g) and γ(g) shifts the work to perturbative loop integrals or lattice simulations.

**Wikipedia:** [Callan–Symanzik equation](https://en.wikipedia.org/wiki/Callan%E2%80%93Symanzik_equation). It says: “In physics, the Callan–Symanzik equation is a differential equation describing the evolution of the n-point correlation functions under variation of the energy scale at which the theory is defined and involves the beta function of the theory and the anomalous dimensions.”

**Sources:**

- C. G. Callan, Broken Scale Invariance in Scalar Field Theory, Phys. Rev. D 2 (1970), 1541–1547

### Effective field theory separates infrared physics from UV microphysics

**Remember:** Organizing local operators by scaling dimension in powers of E/Λ decouples heavy UV modes to any desired order.

*Makes the theorem clean to state or prove.* Rank \#3915. MSC 81T12 (Effective quantum field theories), 81T17. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An effective field theory (EFT) at energy scale E ≪ Λ keeps only light degrees of freedom and includes all symmetry-allowed local operators weighted by inverse powers of the UV cutoff Λ according to their scaling dimension.

**Problem.** At any fixed accuracy (E/Λ)<sup>n</sup>, only finitely many local operators contribute to low-energy observables, so the theory is predictive and renormalizable order by order without knowing the short-distance completion.

**How the definition helps.** Dimensional power counting suppresses operators of dimension d &gt; 4 by (E/Λ)<sup>d−4</sup>, isolating all short-distance physics inside a finite list of Wilson coefficients (our own). Matching those coefficients to a microscopic UV theory requires integrating out heavy states loop by loop.

**Wikipedia:** [Effective field theory](https://en.wikipedia.org/wiki/Effective_field_theory). It says: “An effective field theory includes the appropriate degrees of freedom to describe physical phenomena occurring at a chosen length scale or energy scale, while ignoring substructure and degrees of freedom at shorter distances (or, equivalently, at higher energies).”

**Sources:**

- S. Weinberg, Phenomenological Lagrangians, Physica A 96 (1979), 327–340

### Horizon Bogoliubov mixing forces black holes to emit thermal Hawking radiation

**Remember:** Matching modes across a collapsing horizon mixes creation and annihilation operators into a Planck spectrum.

*Makes the theorem clean to state or prove.* Rank \#2378. MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 83C57. arXiv hep-th, gr-qc. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In curved-spacetime QFT on a collapsing black hole background, the late-time outgoing field modes are related to the early-time free-falling vacuum modes by a linear Bogoliubov transformation mixing positive and negative frequencies.

**Problem.** Because gravitational redshift exponentially peels outgoing waves across the event horizon, the early-time vacuum contains an exact thermal Planck distribution of outgoing particles at temperature T<sub>H</sub> = ℏκ/(2πk<sub>B</sub>).

**How the definition helps.** Tracing an outgoing wave packet backward near the horizon produces an exponential logarithmic phase ω ln(u<sub>0</sub> − u)/κ whose Fourier transform fixes \|β\_ω\|²/\|α\_ω\|² = exp(−2πω/κ) directly, giving a thermal spectrum (our own). Accounting for backreaction and information recovery moves into quantum gravity.

**Wikipedia:** [Hawking radiation](https://en.wikipedia.org/wiki/Hawking_radiation). It says: “Hawking radiation is radiation released outside a black hole's event horizon due to quantum effects according to a model developed by Stephen Hawking in 1974. The radiation temperature, called Hawking temperature, is inversely proportional to the black hole's mass”

**Sources:**

- S. W. Hawking, Particle Creation by Black Holes, Commun. Math. Phys. 43 (1975), 199–220

### Nilpotent BRST cohomology isolates physical gauge-invariant quantum states

**Remember:** Replacing gauge parameters by anticommuting ghosts with Q² = 0 defines physical states cleanly as ker Q / im Q.

*Makes the theorem clean to state or prove.* Rank \#3922. MSC 81T70 (Quantization in field theory; cohomological methods), 81T13, 58Z05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** BRST quantization replaces local gauge symmetry in a gauge-fixed Yang–Mills theory with a global fermionic symmetry generated by a nilpotent charge Q (Q² = 0) acting on gauge fields, auxiliary fields, and anticommuting Faddeev–Popov ghosts.

**Problem.** Physical states are defined as cohomology classes ker Q / im Q of ghost number zero, automatically ensuring positive-norm unitarity, decoupling of unphysical polarizations and ghosts, and gauge-fixing independence of the S-matrix.

**How the definition helps.** Because the gauge-fixing term is BRST-exact ({Q, Ψ}), varying the gauge choice changes the action by an exact term that decouples between Q-closed physical states immediately (our own). Proving that the physical cohomology has positive definite norm uses the Kugo–Ojima quartet mechanism.

**Wikipedia:** [BRST quantization](https://en.wikipedia.org/wiki/BRST_quantization). It says: “The BRST global supersymmetry introduced in the mid-1970s was quickly understood to rationalize the introduction of these Faddeev–Popov ghosts and their exclusion from "physical" asymptotic states when performing QFT calculations. Crucially, this symmetry of the path integral is preserved in loop order”

**Sources:**

- C. Becchi, A. Rouet, and R. Stora, Renormalization of gauge theories, Ann. Phys. 98 (1976), 287–321

### Tracing parallel transport makes Wilson loops gauge invariant

**Remember:** Gauge transformations conjugate closed-loop holonomy at the basepoint, so taking its trace makes it invariant.

*True by definition.* Rank \#3087. MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory), 53C05, 70S15. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Parallel transport along a path is the linear map between the internal vector spaces at its ends given by a connection. A Wilson loop is the trace, in a chosen representation, of the parallel transport around a closed path.

**Problem.** A Wilson loop is unchanged by local changes of basis in the internal vector spaces. These are called gauge transformations.

**How the definition helps.** On a closed path the same basis change acts at both ends, so the transport matrix is conjugated and its trace is unchanged. The path-ordered exponential is the same transport, written as the solution of a linear differential equation along the path (our own).

**Wikipedia:** [Wilson loop](https://en.wikipedia.org/wiki/Wilson_loop). It says: “The trace of closed Wilson lines is a gauge invariant quantity known as the Wilson loop”

**Paper or page:** [Four Dimensional Quantum Yang-Mills Theory for Weak Coupling Strength: Mass Gap Implies Quark Confinement](https://arxiv.org/abs/2406.16881v2). It says: “The Wilson loop is gauge invariant, i.e. W\[γᶠ\](𝐀ᶠ) = W\[γ\](𝐀) for all gauge transforms f”

**Sources:**

- [Kenneth G. Wilson, Confinement of quarks, Physical Review D 10 (1974) 2445](https://doi.org/10.1103/PhysRevD.10.2445)

### Dimensional regularization isolates UV poles while preserving gauge symmetry

**Remember:** Continuing Feynman integrals to complex d = 4 − ε exposes UV 1/ε poles while keeping gauge Ward identities.

*Makes the theorem clean to state or prove.* Rank \#5809. MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory), 81T13. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Dimensional regularization evaluates divergent Feynman loop integrals as meromorphic functions of a complex spacetime dimension d, converging for sufficiently small Re(d) and continued back toward d = 4.

**Problem.** Every logarithmically divergent loop integral becomes a Laurent series in ε = 4 − d whose poles are subtracted by local counterterms while preserving shift invariance and non-abelian gauge Ward identities automatically.

**How the definition helps.** Unlike a hard momentum cutoff, analytic continuation in d respects translation invariance in loop momentum and gauge covariance of the action, so no gauge-violating counterterms are generated (our own). Handling chiral γ<sub>5</sub> matrices in non-integer dimensions still demands careful prescriptions like 't Hooft–Veltman.

**Wikipedia:** [Dimensional regularization](https://en.wikipedia.org/wiki/Dimensional_regularization). It says: “In theoretical physics, dimensional regularization is a method for regularizing integrals in the evaluation of Feynman diagrams; in other words, assigning values to them that are meromorphic functions of a complex parameter d, the analytic continuation of the number of spacetime dimensions.”

**Sources:**

- G. 't Hooft and M. Veltman, Regularization and renormalization of gauge fields, Nucl. Phys. B 44 (1972), 189–213

### Compact group link variables make lattice gauge path integrals manifestly finite

**Remember:** Placing compact group matrices U\_μ ∈ G on lattice edges makes Wilson plaquette actions gauge invariant without fixing.

*Makes the theorem clean to state or prove.* Rank \#5554. MSC 81T25 (Quantum field theory on lattices), 81T13. arXiv hep-lat, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Wilson's lattice gauge theory, gauge fields are discretized as compact Lie-group elements U<sub>e</sub> ∈ G assigned to directed lattice edges, integrated against normalized Haar measure with action summed over traces of elementary square plaquettes.

**Problem.** Every correlation function on a finite lattice is a well-defined finite-dimensional integral requiring no gauge fixing, and strong-coupling expansion yields Wilson's area law for quark confinement directly.

**How the definition helps.** Because the compact Haar measure has finite volume and plaquette traces transform by conjugation, gauge invariance is exact at every lattice spacing and no Faddeev–Popov ghosts are needed (our own). Reaching continuum physics shifts the work to taking the critical scaling limit a → 0.

**Wikipedia:** [Lattice gauge theory](https://en.wikipedia.org/wiki/Lattice_gauge_theory). It says: “Non-perturbative gauge theory calculations in continuous spacetime formally involve evaluating an infinite-dimensional path integral, which is computationally intractable. By working on a discrete spacetime, the path integral becomes finite-dimensional, and can be evaluated by stochastic simulation techniques such as the Monte Carlo method.”

**Sources:**

- K. G. Wilson, Confinement of quarks, Phys. Rev. D 10 (1974), 2445–2459

### Legendre transforming ln Z\[J\] isolates 1PI vertices in the effective action

**Remember:** Taking W\[J\] = −i ln Z\[J\] drops disconnected graphs, and its Legendre transform Γ\[φ\] drops all 1-particle-reducible graphs.

*True by definition.* Rank \#6811. MSC 81T18 (Feynman diagrams), 81T15. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given the path-integral partition function Z\[J\] with external source J, the connected generator is W\[J\] = −i ln Z\[J\], and the quantum effective action is its Legendre transform Γ\[φ\] = W\[J\] − ∫ J(x)φ(x) dx with φ = δW/δJ.

**Problem.** The exact vacuum expectation value ⟨φ⟩ extremizes Γ\[φ\] via δΓ/δφ = 0, and functional derivatives of Γ\[φ\] generate solely one-particle-irreducible (1PI) vertex functions, making tree diagrams of Γ equal the full quantum theory.

**How the definition helps.** Taking the logarithm eliminates disconnected graphs by the exponential formula, and inverting δ²W/δJ² = −(δ²Γ/δφ²)⁻¹ expresses full connected correlators as trees glued from 1PI vertices (our own). Evaluating Γ\[φ\] explicitly requires summing loop diagrams or background-field determinants.

**Wikipedia:** [Effective action](https://en.wikipedia.org/wiki/Effective_action). It says: “In quantum field theory, the quantum effective action is a modified expression for the classical action taking into account quantum corrections while ensuring that the principle of least action applies, meaning that extremizing the effective action yields the equations of motion for the vacuum expectation values of the quantum fields. The effective action also acts as a generating functional for one-particle irreducible correlation functions.”

**Sources:**

- G. Jona-Lasinio, Relativistic field theories with symmetry-breaking solutions, Nuovo Cimento 34 (1964), 1790–1795

### Abstract observable C\*-algebras keep inequivalent sectors in one theory

**Remember:** Taking a C\*-algebra as primary lets states build distinct GNS spaces, keeping inequivalent phases in one theory.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5851. MSC 81T05 (Axiomatic quantum field theory; operator algebras), 46L60, 81R15. arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In the algebraic approach, a quantum system is a C\*-algebra 𝔄 of observables, and a state is a positive linear functional of norm 1 on 𝔄. Each state gives a representation of 𝔄 on a Hilbert space by the Gelfand–Naimark–Segal construction, so the Hilbert space is derived and not chosen first. The older definition fixes one Hilbert space and the operators on it.

**Problem.** For a system with infinitely many degrees of freedom, the canonical commutation relations have many irreducible representations that are not unitarily equivalent, so the Stone–von Neumann theorem fails. But any two faithful (that is, injective) representations of 𝔄 are weakly equivalent (Fell): for finitely many observables and any ε &gt; 0, each state given by a density operator in one representation has the same expectation values, up to ε, as some state given by a density operator in the other.

**How the definition helps.** With the algebra as the system, different representations are different families of states of one theory, and the theory does not have to choose one of them. The algebra of the canonical commutation relations in Weyl form is simple, so every nonzero representation of it is faithful (our own). Fell's theorem then says that finitely many measurements of finite accuracy cannot detect the choice (our own). The work moves into the choice of the states of physical interest, such as a vacuum or a thermal state; Fell's theorem itself follows from the Hahn–Banach theorem (our own).

**Wikipedia:** [Haag's theorem](https://en.wikipedia.org/wiki/Haag%27s_theorem), [Algebraic quantum field theory](https://en.wikipedia.org/wiki/Algebraic_quantum_field_theory). It says: “in the latter perspective, the underlying algebra of operators is the same, but different field theories correspond to different (i.e., unitarily inequivalent) representations.”

**Sources:**

- [Rudolf Haag, Daniel Kastler, An algebraic approach to quantum field theory, Journal of Mathematical Physics 5 (1964) 848–861](https://doi.org/10.1063/1.1704187)
- [J. M. G. Fell, The dual spaces of C\*-algebras, Transactions of the American Mathematical Society 94 (1960) 365–403](https://doi.org/10.1090/S0002-9947-1960-0146681-0)

### The operator product expansion turns short-distance singularities into algebra

**Remember:** Expanding O<sub>i</sub>(x)O<sub>j</sub>(0) = ∑ C<sub>ij</sub><sup>k</sup>(x) O<sub>k</sub>(0) replaces colliding field singularities by algebraic structure constants.

*Makes the theorem clean to state or prove.* Rank \#6555. MSC 81T17 (Renormalization group methods applied to problems in quantum field theory), 81T40. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The operator product expansion (OPE) expresses the product of two local quantum fields at nearby points x and 0 inside correlation functions as an asymptotic (or convergent, in CFT) series ∑k C{ij}<sup>k</sup>(x) O<sub>k</sub>(0) of local operators weighted by c-number coefficient functions.

**Problem.** The short-distance singularities of every n-point function are universally fixed by the singular scaling powers of the Wilson coefficients C<sub>ij</sub><sup>k</sup>(x), separating perturbative short-distance physics from nonperturbative condensates.

**How the definition helps.** Because the Wilson coefficients C<sub>ij</sub><sup>k</sup>(x) are state-independent, their RG scaling is fixed purely by anomalous dimensions of O<sub>i</sub>, O<sub>j</sub>, and O<sub>k</sub>, reducing deep-inelastic and CFT correlators to algebraic multiplication (our own). Proving OPE convergence beyond CFT and perturbation theory remains open in general QFT.

**Wikipedia:** [Operator product expansion](https://en.wikipedia.org/wiki/Operator_product_expansion). It says: “In quantum field theory, the operator product expansion (OPE) is used as an axiom to define the product of fields as a sum over the same fields.”

**Sources:**

- K. G. Wilson, Non-Lagrangian Models of Current Algebra, Phys. Rev. 179 (1969), 1499–1512

### The 't Hooft 1/N expansion sorts matrix Feynman graphs by surface genus

**Remember:** Holding λ = g²N fixed weights every double-line ribbon graph by N<sup>2−2g</sup>, isolating planar diagrams as N → ∞.

*Makes the theorem clean to state or prove.* Rank \#7041. MSC 81T32 (Matrix models and tensor models for quantum field theory), 81T13, 81T35. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In 't Hooft's 1/N expansion for SU(N) gauge or N×N matrix models, fields are drawn in double-line ribbon notation while N → ∞ with the 't Hooft coupling λ = g²N held fixed.

**Problem.** Every connected vacuum ribbon diagram carries exact weight N<sup>χ</sup> = N<sup>2−2g</sup> determined solely by the Euler characteristic χ = V − E + F of the surface it triangulates, so planar (genus-0) diagrams dominate at large N.

**How the definition helps.** Each vertex supplies N/λ, each propagator λ/N, and each closed color index loop a factor of N, combining into N<sup>V−E+F</sup> = N<sup>2−2g</sup> immediately by Euler's formula (our own). Summing even the planar diagrams in 4D QCD remains an open problem, though 1-matrix models are exactly solvable.

**Wikipedia:** [1/N expansion](https://en.wikipedia.org/wiki/1/N_expansion). It says: “This expansion technique was first introduced by Gerard 't Hooft in 1974 in an attempt to recast quantum chromodynamics as a string theory.”

**Sources:**

- G. 't Hooft, A planar diagram theory for strong interactions, Nucl. Phys. B 72 (1974), 461–473

### Källén–Lehmann spectral density constrains exact propagators nonperturbatively

**Remember:** Writing the full propagator as ∫ ρ(μ²)/(p² − μ² + iε) dμ² with ρ ≥ 0 forces field strength Z ≤ 1.

*True by definition.* Rank \#6983. MSC 81T16 (Nonperturbative methods of renormalization applied to problems in quantum field theory), 81T05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Källén–Lehmann spectral representation expresses the exact interacting time-ordered two-point function Δ(p) of a relativistic scalar field as an integral ∫<sub>0</sub><sup>∞</sup> dμ² ρ(μ²)/(p² − μ² + iε) weighted by the nonnegative spectral density ρ(μ²) ≥ 0.

**Problem.** Unitarity and Lorentz invariance force Δ(p) to have isolated poles at physical particle masses, branch cuts at multi-particle thresholds, and a wave-function renormalization residue 0 ≤ Z ≤ 1.

**How the definition helps.** Inserting a complete basis of physical Poincaré eigenstates between the two field operators makes ρ(μ²) a sum of squared matrix elements, so positivity and the canonical commutator sum rule ∫ ρ(μ²) dμ² = 1 give Z ≤ 1 immediately (our own). Computing ρ(μ²) explicitly in interacting theories remains a nonperturbative challenge.

**Wikipedia:** [Källén–Lehmann spectral representation](https://en.wikipedia.org/wiki/K%C3%A4ll%C3%A9n%E2%80%93Lehmann_spectral_representation). It says: “The Källén–Lehmann spectral representation, or simply Lehmann representation, gives a general expression for the (time ordered) two-point function of an interacting quantum field theory as a sum of free propagators.”

**Sources:**

- H. Lehmann, Über Eigenschaften von Ausbreitungsfunktionen und Renormierungskonstanten quantisierter Felder, Nuovo Cimento 11 (1954), 342–357

### Dirichlet string boundary conditions define dynamical D-branes carrying gauge fields

**Remember:** Pinning open-string ends to a p-submanifold makes T-duality swap Dp/D(p±1)-branes and yields U(N) gauge fields.

*Makes the theorem clean to state or prove.* Rank \#5614. MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 83E30. arXiv hep-th. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Dp-brane in string theory is a (p+1)-dimensional hypersurface on which open strings end with Dirichlet boundary conditions transverse to the brane and Neumann conditions along it.

**Problem.** Open strings attached to a stack of N coincident Dp-branes have massless fluctuations realizing a U(N) Yang–Mills gauge theory on the brane worldvolume, and T-duality exchanges Neumann and Dirichlet conditions cleanly.

**How the definition helps.** T-duality along a circle replaces ∂\_σ X with ∂\_τ X, swapping Neumann and Dirichlet boundary conditions on the nose so D-branes arise inevitably as dynamical Ramond–Ramond charged solitons (our own). Computing their tension and Ramond–Ramond charge uses one-loop open-closed cylinder duality.

**Wikipedia:** [D-brane](https://en.wikipedia.org/wiki/D-brane). It says: “In string theory, D-branes, short for Dirichlet membrane, are a class of extended objects upon which open strings can end with Dirichlet boundary conditions, after which they are named.”

**Sources:**

- J. Polchinski, Dirichlet-Branes and Ramond-Ramond Charges, Phys. Rev. Lett. 75 (1995), 4724–4727

### Fujikawa's path-integral Jacobian equates the chiral anomaly to the Dirac index

**Remember:** Regularizing the chiral Jacobian of the fermion path-integral measure reads the ABJ anomaly directly off Tr(γ<sub>5</sub> e<sup>−D²/M²</sup>).

*True by definition.* Rank \#9277. MSC 81T50 (Anomalies in quantum field theory), 58J20, 58Z05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Fujikawa's method, a local chiral rotation ψ → e<sup>iα(x)γ<sub>5</sub></sup> ψ leaves the classical massless Dirac action invariant up to ∂\_μ α J<sub>5</sub><sup>μ</sup>, but transforms the Grassmann path-integral measure Dψ Dψ̄ by a regularized functional determinant Jacobian.

**Problem.** Evaluating the gauge-invariant heat-kernel trace Tr(γ<sub>5</sub> e<sup>−D²/M²</sup>) yields the exact Adler–Bell–Jackiw anomaly ∂\_μ J<sub>5</sub><sup>μ</sup> = (g²/16π²) tr(F<sub>μν</sub> F̃<sup>μν</sup>), whose spacetime integral equals twice the Atiyah–Singer index of the Dirac operator.

**How the definition helps.** Expanding the measure in eigenmodes of the gauge-covariant Dirac operator pairs all nonzero eigenvalues λ and −λ with cancelling γ<sub>5</sub> traces, leaving only chiral zero modes (our own). Computing the local density shifts the work to the heat-kernel asymptotic expansion.

**Wikipedia:** [Fujikawa method](https://en.wikipedia.org/wiki/Fujikawa_method). It says: “In physics, Fujikawa's method is a way of deriving the chiral anomaly in quantum field theory. It uses the correspondence between functional determinants and the partition function, effectively making use of the Atiyah–Singer index theorem.”

**Sources:**

- K. Fujikawa, Path-Integral Measure for Gauge-Invariant Fermion Theories, Phys. Rev. Lett. 42 (1979), 1195–1198

### Integer levels keep Chern–Simons quantum phases gauge invariant

**Remember:** Large gauge shifts change the Chern–Simons action by 2πk, so integer level k leaves exp(iS<sub>k</sub>(A)) invariant.

*Rules out counterexamples.* Rank \#5943. MSC 81T45 (Topological field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a closed oriented three-manifold, the Chern–Simons action of an SU(2) connection A at level k is Sₖ(A) = (k/4π)∫tr(A∧dA + ⅔A∧A∧A). The quantum phase of A is exp(iSₖ(A)). The theory requires the level k to be an integer.

**Problem.** On a closed oriented three-manifold the phase is invariant under changes of gauge at integer level. On the three-sphere, identified with SU(2), the identity map has degree one and multiplies the phase by −1 at level one-half.

**How the definition helps.** A gauge change g shifts the action by 2πk times its winding number deg(g). So it multiplies the phase by exp(2πik deg(g)), which equals one for every integer level (our own calculation). The identity map of SU(2) has degree one, so level one-half gives the factor −1.

**nLab:** [level (Chern-Simons theory)](https://ncatlab.org/nlab/show/level+%28Chern-Simons+theory%29). It says: “only for certain discrete choices of the scale (a global prefactor) of the Lagrangian.”

**Wikipedia:** [Chern–Simons theory](https://en.wikipedia.org/wiki/Chern%E2%80%93Simons_theory). It says: “The action is gauge dependent, however the partition function of the quantum theory is well-defined when the level is an integer”

**Sources:**

- [Edward Witten, Quantum field theory and the Jones polynomial (1989)](https://doi.org/10.1007/BF01217730)

### Dimensional transmutation trades a dimensionless coupling for a physical mass scale

**Remember:** Inverting the running coupling g(μ) into an RG-invariant scale Λ = μ exp(−1/(2b<sub>0</sub> g²)) generates mass dynamically.

*Makes the theorem clean to state or prove.* Rank \#9753. MSC 81T27 (Continuum limits in quantum field theory), 81T17, 81V05. arXiv hep-th, hep-lat. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Dimensional transmutation replaces the classically dimensionless running coupling g(μ) of a scale-invariant 4D gauge theory by the renormalization-group-invariant mass scale Λ where the perturbative running coupling diverges.

**Problem.** In the continuum limit a → 0 of asymptotically free theories such as pure Yang–Mills, all physical hadron masses and string tensions are pure dimensionless numbers times Λ, generating mass without any bare mass parameter.

**How the definition helps.** Integrating μ dg/dμ = −b<sub>0</sub> g³ fixes the integration constant Λ = μ exp(−1/(2b<sub>0</sub> g(μ)²)) as an exact RG invariant, so every physical mass ratio becomes independent of the bare lattice coupling (our own). Proving a strictly positive mass gap m/Λ &gt; 0 in 4D Yang–Mills remains an open Clay problem.

**Wikipedia:** [Dimensional transmutation](https://en.wikipedia.org/wiki/Dimensional_transmutation). It says: “In particle physics, dimensional transmutation is a physical mechanism providing a linkage between a dimensionless parameter and a dimensionful parameter. Consequently, the interaction may be characterised by a dimensionful parameter Λ, namely the value of the RG scale at which the coupling constant diverges.”

**Sources:**

- S. Coleman and E. Weinberg, Radiative Corrections as the Origin of Spontaneous Symmetry Breaking, Phys. Rev. D 7 (1973), 1888–1910

### Compactifying Euclidean time turns thermal traces into periodic path integrals

**Remember:** Wick-rotating to a thermal circle τ ∈ \[0, β\] turns Tr(e<sup>−βH</sup>) into a Euclidean path integral over discrete Matsubara modes.

*True by definition.* Rank \#7293. MSC 81T28 (Thermal quantum field theory), 82B10. arXiv hep-th, cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Matsubara formalism of thermal quantum field theory, the canonical partition function Z(β) = Tr(e<sup>−βH</sup>) is represented as a Euclidean path integral over imaginary time τ ∈ \[0, β\] with periodic boundary conditions for bosons and antiperiodic ones for fermions.

**Problem.** Thermal correlation functions automatically satisfy the KMS periodicity relation and expand in discrete Matsubara frequencies ω<sub>n</sub> = 2πn/β (bosons) or (2n+1)π/β (fermions), turning thermal loops into frequency sums.

**How the definition helps.** Replacing e<sup>−itH</sup> by e<sup>−βH</sup> turns the trace over field eigenstates into gluing τ = 0 to τ = β, with the minus sign for Grassmann variables giving antiperiodicity for fermions immediately (our own). Analytically continuing Matsubara correlators back to real-time transport coefficients remains ill-posed numerically.

**Wikipedia:** [Thermal quantum field theory](https://en.wikipedia.org/wiki/Thermal_quantum_field_theory). It says: “In theoretical physics, thermal quantum field theory (thermal field theory for short) or finite temperature field theory is a set of methods to calculate expectation values of physical observables of a quantum field theory at finite temperature. There are three main formalisms used to describe finite-temperature states: Matsubara formalism, based on evolving the system in imaginary time.”

**Sources:**

- T. Matsubara, A New Approach to Quantum-Statistical Mechanics, Prog. Theor. Phys. 14 (1955), 351–378

### Superspace turns supersymmetry into geometric shifts on Grassmann coordinates

**Remember:** Adjoining Grassmann coordinates θ turns superfields into short polynomials whose ∫ dθ integrals are SUSY invariant.

*Makes the theorem clean to state or prove.* Rank \#7549. MSC 81T60 (Supersymmetric field theories in quantum mechanics), 58A50. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Superspace extends spacetime coordinates x<sup>μ</sup> by anticommuting Grassmann spinor coordinates θ<sup>α</sup>, θ̄<sup>α̇</sup>, assembling bosonic and fermionic partner fields into the finite Taylor expansion of a single superfield Φ(x, θ, θ̄).

**Problem.** Any action built as a superspace integral ∫ d⁴x d⁴θ K(Φ, Φ†) or chiral integral ∫ d⁴x d²θ W(Φ) is automatically invariant under supersymmetry and obeys holomorphic non-renormalization theorems.

**How the definition helps.** Because supersymmetry acts as a translation plus shift on (x, θ), the top θ-component transforms by a total spacetime derivative, making its superspace integral invariant by inspection (our own). Quantizing gauge superfields moves the work to supergraph Feynman rules and auxiliary-field elimination.

**Wikipedia:** [Superspace](https://en.wikipedia.org/wiki/Superspace). It says: “Superspace is the coordinate space of a theory exhibiting supersymmetry. In such a formulation, along with ordinary space dimensions x,y,z,…, there are also "anticommuting" dimensions whose coordinates are labeled in Grassmann numbers rather than real numbers.”

**Sources:**

- A. Salam and J. Strathdee, Super-gauge transformations, Nucl. Phys. B 76 (1974), 477–482

### Supersymmetry positivity enforces the BPS mass-charge lower bound

**Remember:** Positivity {Q, Q†} ≥ 0 in extended SUSY forces M ≥ \|Z\| and locks saturated BPS states into short multiplets.

*True by definition.* Rank \#7742. MSC 81T60 (Supersymmetric field theories in quantum mechanics), 81T13. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In extended supersymmetry with central charge Z, a BPS state is a state annihilated by a fraction of the supercharges, saturating the Bogomol'nyi–Prasad–Sommerfield bound M = \|Z\|.

**Problem.** Every physical state satisfies M ≥ \|Z\|, and BPS states saturating equality solve first-order Bogomol'nyi equations and retain exact masses under smooth coupling changes.

**How the definition helps.** The anticommutator of suitable supercharge combinations equals M − \|Z\| = Q̃†Q̃ + Q̃Q̃† ≥ 0 on a positive-definite Hilbert space, making M ≥ \|Z\| immediate and equating M = \|Z\| to Q̃\|ψ⟩ = 0 (our own). Shortened multiplet dimension then protects BPS states from gaining mass continuously.

**Wikipedia:** [Bogomol'nyi–Prasad–Sommerfield bound](https://en.wikipedia.org/wiki/Bogomol%27nyi%E2%80%93Prasad%E2%80%93Sommerfield_bound). It says: “Saturating this bound, meaning the energy of the configuration equals the bound, leads to a simplified set of first-order partial differential equations known as the Bogomolny equations.”

**Sources:**

- E. B. Bogomol'nyi, Stability of Classical Solutions, Sov. J. Nucl. Phys. 24 (1976), 449
- E. Witten and D. Olive, Supersymmetry algebras that include topological charges, Phys. Lett. B 78 (1978), 97–101

### Circle compactification turns 5D gravity into 4D gravity, U(1), and KK modes

**Remember:** Fourier-expanding 5D fields on a circle S¹ turns extra shifts into U(1) gauge symmetry and Kaluza–Klein masses.

*True by definition.* Rank \#5654. MSC 81T33 (Dimensional compactification in quantum field theory), 83E15. arXiv hep-th, gr-qc. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Kaluza–Klein compactification formulates field theory or gravity on M<sub>4</sub> × S¹ with a tiny circle of radius R, expanding all fields into discrete Fourier modes e<sup>in y/R</sup> along the periodic fifth coordinate y.

**Problem.** The zero modes of the 5D metric split into 4D Einstein gravity, a Maxwell U(1) gauge field A\_μ from mixed components g<sub>μ5</sub>, and a dilaton scalar, while higher modes form a quantized mass tower m<sub>n</sub> = \|n\|/R.

**How the definition helps.** Coordinate shifts y → y + ξ(x) along the circle transform g<sub>μ5</sub> exactly like an abelian gauge potential A\_μ → A\_μ + ∂\_μ ξ, and the 5D Laplacian decomposes into □<sub>4</sub> − (n/R)² by Fourier separation (our own). Stabilizing the radius modulus R dynamically requires additional fluxes or quantum potentials.

**Wikipedia:** [Kaluza–Klein theory](https://en.wikipedia.org/wiki/Kaluza%E2%80%93Klein_theory). It says: “In physics, Kaluza–Klein theory (KK theory) is an attempt at creating a unified field theory of gravitation and electromagnetism based on the idea of a fifth dimension of space beyond the conventional four-dimensional spacetime of general relativity. According to this proposal, there are three dimensions of space and one of time but with an additional spatial dimension in the shape of a tiny circle.”

**Sources:**

- T. Kaluza, Zum Unitätsproblem der Physik, Sitzungsber. Preuss. Akad. Wiss. (1921), 966–972

### The Wess–Zumino 3-form lifts 2D sigma models to affine symmetry

**Remember:** Adding a quantized 3-form Wess–Zumino term cancels beta running and turns group sigma models into affine CFTs.

*Makes the theorem clean to state or prove.* Rank \#9682. MSC 81T10 (Model quantum field theories), 81T40, 81R10. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Wess–Zumino–Witten (WZW) model is a 2D nonlinear sigma model into a Lie group G whose action combines the kinetic term with an integer-level topological 3-form integrated over a 3-manifold bounding the worldsheet.

**Problem.** At the critical coupling fixed by the integer level k, the WZW model is exactly conformally invariant and its conserved chiral currents generate an affine Kac–Moody Lie algebra at level k.

**How the definition helps.** Because the topological Wess–Zumino variation combines with the kinetic term to split the equations of motion into purely holomorphic and antiholomorphic currents, affine symmetry and conformal invariance emerge algebraically (our own). Proving unitarity and classifying integrable representations moves into affine Lie algebra representation theory.

**Wikipedia:** [Wess–Zumino–Witten model](https://en.wikipedia.org/wiki/Wess%E2%80%93Zumino%E2%80%93Witten_model). It says: “A WZW model is associated to a Lie group (or supergroup), and its symmetry algebra is the affine Lie algebra built from the corresponding Lie algebra (or Lie superalgebra).”

**Sources:**

- E. Witten, Non-abelian bosonization in two dimensions, Commun. Math. Phys. 92 (1984), 455–472

### Local cyclicity prevents any local observable from killing the vacuum

**Remember:** If local A kills Ω, it commutes with dense spacelike BΩ (Reeh–Schlieder), forcing A = 0 immediately.

*Rules out counterexamples.* Rank \#10402. MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A local net assigns an algebra of bounded operators to each open region of spacetime, and the algebras of spacelike separated regions commute. The net is locally cyclic if the algebra of each nonempty open region, applied to the vacuum vector, gives a dense set of vectors.

**Problem.** In a locally cyclic local net, take a region whose spacelike complement contains a nonempty open set. No nonzero operator in the algebra of that region annihilates the vacuum vector.

**How the definition helps.** If A annihilates the vacuum Ω, then ABΩ = BAΩ = 0 for every B in the algebra of the spacelike complement. Local cyclicity makes the vectors BΩ dense, so the bounded operator A is zero. The Reeh–Schlieder theorem proves local cyclicity from the vacuum field axioms. Cyclicity for the whole algebra is not enough: a product vector is cyclic for all two-qubit matrices, yet a one-qubit projection kills it (our own).

**nLab:** [Reeh-Schlieder theorem](https://ncatlab.org/nlab/show/Reeh-Schlieder+theorem). It says: “there cannot be a nonzero localized observable that annihilates the vacuum.”

**Sources:** none listed.

### Chiral perturbation theory organizes low-energy QCD in momentum powers

**Remember:** Encoding pions as Goldstone coset fields U(x) ∈ SU(N) makes soft-pion derivative suppression automatic.

*Makes the theorem clean to state or prove.* Rank \#10502. MSC 81T12 (Effective quantum field theories), 81V05. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Chiral perturbation theory is the low-energy effective field theory of QCD built from a unitary matrix field U(x) parametrizing the Goldstone coset of broken chiral symmetry, expanded systematically in derivatives and light quark masses.

**Problem.** Because every Goldstone interaction carries derivatives or explicit quark-mass insertions, pion scattering amplitudes vanish in the chiral soft-momentum limit and obey Weinberg's power-counting expansion.

**How the definition helps.** Nonlinear realization of chiral symmetry on U = exp(iπ/f\_π) forbids non-derivative mass terms in the chiral limit, so higher-loop diagrams are suppressed by powers of p²/(4πf\_π)² (our own). Fixing higher-order low-energy constants requires matching to experiment or lattice QCD.

**Wikipedia:** [Chiral perturbation theory](https://en.wikipedia.org/wiki/Chiral_perturbation_theory). It says: “Chiral perturbation theory (ChPT) is an effective field theory constructed with a Lagrangian consistent with the (approximate) chiral symmetry of quantum chromodynamics (QCD), as well as the other symmetries of parity and charge conjugation.”

**Sources:**

- J. Gasser and H. Leutwyler, Chiral perturbation theory to one loop, Ann. Phys. 158 (1984), 142–210

### Boundary mode regularization turns divergent vacuum energy into the Casimir force

**Remember:** Subtracting free-space zero-point energy via zeta regularization leaves a finite attractive plate pressure −π²ℏc/(240a⁴).

*Makes the theorem clean to state or prove.* Rank \#6861. MSC 81T55 (Casimir effect in quantum field theory), 81T20. arXiv hep-th, quant-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Casimir energy of a quantum field confined between macroscopic boundaries is the regularized difference between the zero-point vacuum energy ½ ∑ ℏω<sub>n</sub> with boundary conditions and the continuous free-space vacuum energy.

**Problem.** Although both vacuum sums diverge quartically, the Euler–Maclaurin difference or zeta-function value ζ(−3) = 1/120 yields a finite, cutoff-independent attractive pressure P = −π²ℏc/(240 a⁴) between parallel conducting plates.

**How the definition helps.** High-frequency modes with wavelengths far shorter than the plate separation a barely feel the boundary shift, so subtracting the continuum integral cancels all UV divergences and leaves only the finite Bernoulli boundary term (our own). Computing Casimir forces for curved geometries requires spectral zeta functions or scattering determinants.

**Wikipedia:** [Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect). It says: “In quantum field theory, the Casimir effect (or Casimir force) is a physical force acting on the macroscopic boundaries of a confined space which arises from the quantum fluctuations of a field.”

**Sources:**

- H. B. G. Casimir, On the attraction between two perfectly conducting plates, Proc. Kon. Ned. Akad. Wetensch. 51 (1948), 793–795

### The Polyakov metric removes the string square root and exposes Weyl symmetry

**Remember:** Adding an auxiliary worldsheet metric h<sub>ab</sub> turns string area into a quadratic, Weyl-invariant 2D action.

*Makes the theorem clean to state or prove.* Rank \#9611. MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 81T40, 83E30. arXiv hep-th. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Polyakov action for a string embedding X<sup>μ</sup>(σ) introduces an independent worldsheet metric h<sub>ab</sub> and sets S = (T/2) ∫ d²σ √(−h) h<sup>ab</sup> g<sub>μν</sub>(X) ∂<sub>a</sub> X<sup>μ</sup> ∂<sub>b</sub> X<sup>ν</sup>.

**Problem.** Eliminating h<sub>ab</sub> via its algebraic equation of motion recovers the Nambu–Goto area action, while keeping h<sub>ab</sub> makes the action quadratic in X and invariant under 2D Weyl rescalings h<sub>ab</sub> ↦ Ω² h<sub>ab</sub>.

**How the definition helps.** In two dimensions √(−h) scales by Ω² while h<sup>ab</sup> scales by Ω⁻², cancelling identically so Weyl invariance is manifest; varying h<sub>ab</sub> sets it proportional to the induced metric and recovers √(−det ∂X·∂X) (our own). Quantization then reduces to tracking the Weyl anomaly in d = 26.

**Wikipedia:** [Polyakov action](https://en.wikipedia.org/wiki/Polyakov_action). It says: “In physics, the Polyakov action is an action of the two-dimensional conformal field theory describing the worldsheet of a string in string theory.”

**Sources:**

- A. M. Polyakov, Quantum geometry of bosonic strings, Phys. Lett. B 103 (1981), 207–210
- S. Deser and B. Zumino, A complete action for the spinning string, Phys. Lett. B 65 (1976), 369–373

### Split inclusions of local algebras allow independent state preparation

**Remember:** Inserting a type I factor M ⊂ F ⊂ N splits space into tensor factors, giving uncorrelated product states.

*Makes the theorem clean to state or prove.* Rank \#10741. MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A type I factor acts as all bounded operators on one tensor factor of the Hilbert space and trivially on the other. An inclusion M ⊂ N of von Neumann algebras is split if some type I factor F satisfies M ⊂ F ⊂ N. The commutant N′ is the set of bounded operators commuting with N.

**Problem.** Suppose M ⊂ N is split and φ and ψ are normal states on M and N′. Then their generated von Neumann algebra admits a normal state ω satisfying ω(ab) = φ(a)ψ(b) for a ∈ M and b ∈ N′.

**How the definition helps.** Since M ⊂ F ⊂ N, M acts on the first tensor factor and N′ acts on the second. So the algebra they generate is their spatial tensor product, by the split theorem. A product of the two normal states on this tensor product gives the required ω (our own deduction).

**nLab:** [split inclusion of von Neumann algebras](https://ncatlab.org/nlab/show/split+inclusion+of+von+Neumann+algebras). It says: “extends to a spatial isomorphism, the tensor product used here is the spatial tensor product.”

**Sources:**

- [Vincenzo Morinelli, Yoh Tanimoto and Mihály Weiner, Conformal Covariance and the Split Property](https://doi.org/10.1007/s00220-017-2961-3)

### The forward spectrum condition yields holomorphic continuation

**Remember:** Confining momentum to the forward cone E ≥ ‖k‖ damps e<sup>ip·(x+iy)</sup>, giving analyticity on the forward tube.

*Rules out counterexamples.* Rank \#11123. MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let U(x) = exp(iP·x) be a strongly continuous unitary representation of spacetime translations, with the pairing (E,k)·(s,v) = Es − ⟨k,v⟩. The spectrum condition requires every joint spectral value p = (E,k) of the generators P to lie in the forward cone E ≥ ‖k‖.

**Problem.** Under the spectrum condition, each coefficient ⟨a,U(x)b⟩ extends continuously from real translations to the tube x+iy, where y = (s,v) and s &gt; ‖v‖. The extension is bounded and holomorphic inside the tube.

**How the definition helps.** In the forward cone p·y ≥ 0 whenever y = (s,v) has s &gt; ‖v‖, so the damping factor exp(−p·y) is at most 1. This bound lets us integrate exp(ip·(x+iy)) against the finite spectral measure of a and b, which gives a bounded holomorphic extension (our own proof). Dominated convergence gives the boundary values. Our own counterexample is the character exp(ix₁), with zero energy and nonzero momentum, whose continuation grows without bound.

**nLab:** [Wightman axioms](https://ncatlab.org/nlab/show/Wightman+axioms). It says: “The spectrum of the energy-momentum operator P is concentrated in the closed upper (forward) light cone V⁺.”

**Sources:** none listed.

### Segal's sewing axioms make conformal annuli an operator semigroup

**Remember:** Assigning operators to conformal annuli so gluing along circles composes maps turns 2D CFT into a semigroup.

*True by definition.* Rank \#11520. MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics). arXiv math-ph. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Segal theory without anomaly gives each parametrized circle a state space. It gives each annulus between two circles, up to conformal equivalence, a linear operator between their state spaces. Its sewing axiom says that sewing two annuli along a matching circle composes their operators.

**Problem.** Let T(t) denote the operator for a round annulus with radii exp(−t) and 1 and standard angular parametrizations. Then T(s + t) = T(s)T(t) for all s,t &gt; 0.

**How the definition helps.** Sewing round annuli with ratios exp(−s) and exp(−t) gives the round annulus with ratio exp(−(s + t)). So the sewing axiom gives T(s + t) = T(s)T(t). Our own calculation rescales the second annulus to match the first along their common boundary.

**nLab:** [conformal cobordism category](https://ncatlab.org/nlab/show/conformal+cobordism+category). It says: “One way to axiomatize conformal field theory (see there) in FQFT-style is as a suitable monoidal functor on a category of conformal cobordisms”

**Sources:**

- [Graeme Segal, The Definition of Conformal Field Theory](https://doi.org/10.1017/CBO9780511526398.019)

### Causal propagators make spacelike field commutation immediate

**Remember:** Setting \[φ(f), φ(g)\] = i⟨f, (G<sub>r</sub> − G<sub>a</sub>)g⟩I forces fields to commute whenever supports are causally separated.

*True by definition.* Rank \#8724. MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T20. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The retarded and advanced propagators Gᵣ and Gₐ of the field equation spread a source only into its causal future and its causal past. The free scalar field is defined to satisfy \[φ(f), φ(g)\] = i⟨f,(Gᵣ−Gₐ)g⟩I, in units ℏ = 1. Here f and g are real smooth compactly supported tests, φ(f) is the field averaged against f, and ⟨,⟩ integrates over spacetime.

**Problem.** On a spacetime with a surface for complete initial data, φ(f) and φ(g) commute when no causal path joins the supports of f and g.

**How the definition helps.** If no causal path joins the supports, (Gᵣ−Gₐ)g vanishes on the support of f, so the commutator is zero (our own proof). This avoids evolving commutators from initial data. One must still construct Gᵣ and Gₐ and show that they match quantization from initial data.

**nLab:** [causal propagator](https://ncatlab.org/nlab/show/causal+propagator). It says: “its support as a distribution, is, for one of the two arguments fixed, the causal cone of that point”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes](https://doi.org/10.1007/s00220-014-2097-7)

### Differential characters quantize magnetic monopole charge

**Remember:** An ℝ/ℤ loop phase matching magnetic flux mod ℤ on bounding surfaces forces closed-sphere flux to be integral.

*Rules out counterexamples.* Rank \#8148. MSC 81T13 (Yang-Mills and other gauge theories in quantum field theory). arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Away from a magnetic source, a degree-two differential character assigns a phase in ℝ/ℤ to each smooth integral one-cycle, additively in the cycle. On a boundary, the phase must equal the normalized magnetic flux through the spanning chain, modulo integers.

**Problem.** The normalized magnetic flux of such a character is an integer through every closed oriented surface in its domain. A monopole with normalized flux ½ through its surrounding sphere therefore admits no character.

**How the definition helps.** A closed surface spans the zero cycle, whose phase is zero, so its flux is an integer (our own derivation). Half the unit-area form on a sphere has flux ½, so no character carries it (our own example). The comparison theorem identifies these characters with circle bundles with connection.

**nLab:** [Dirac charge quantization](https://ncatlab.org/nlab/show/Dirac+charge+quantization). It says: “the electromagnetic field must be a connection on a principal U(1) bundle whose first Chern class is the discrete measure for the units of magnetic charge.”

**Wikipedia:** [Magnetic monopole](https://en.wikipedia.org/wiki/Magnetic_monopole). It says: “The total magnetic flux is none other than the first Chern number of the principal bundle, and depends only upon the choice of the principal bundle, and not the specific connection over it.”

**Sources:**

- [Daniel S. Freed, Dirac charge quantization and generalized differential cohomology](https://doi.org/10.4310/sdg.2002.v7.n1.a6)
- [Jeff Cheeger and James Simons, Differential characters and geometric invariants](https://doi.org/10.1007/bfb0075216)

### The fuzzy sphere truncates field modes into finite matrices preserving exact SU(2)

**Remember:** Replacing sphere coordinates by j-dimensional su(2) generators gives a finite UV regulator that keeps exact SO(3) symmetry.

*Makes the theorem clean to state or prove.* Rank \#8919. MSC 81T75 (Noncommutative geometry methods in quantum field theory), 58B34. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The fuzzy sphere S²<sub>F</sub> is the noncommutative matrix algebra M<sub>j</sub>(ℂ) generated by the three spin-(j−1)/2 irreducible representation matrices J<sub>a</sub> of su(2), rescaled so J<sub>1</sub>² + J<sub>2</sub>² + J<sub>3</sub>² = R² I, truncating spherical harmonics at angular momentum l &lt; j.

**Problem.** Scalar and gauge field theories on the fuzzy sphere have only finitely many degrees of freedom (no UV divergences) while preserving exact continuous SO(3) rotational symmetry, recovering the classical sphere as j → ∞.

**How the definition helps.** Unlike a triangulated mesh that breaks rotational invariance to a finite point group, conjugating matrices in M<sub>j</sub>(ℂ) by SU(2) decomposes them into exact spin-l multiplets up to l = j − 1 (our own). Controlling UV/IR mixing when taking the commutative limit j → ∞ requires careful renormalization.

**Wikipedia:** [Fuzzy sphere](https://en.wikipedia.org/wiki/Fuzzy_sphere). It says: “A fuzzy sphere differs from an ordinary sphere because the algebra of functions on it is not commutative. It is generated by spherical harmonics whose spin l is at most equal to some j. This truncation replaces an infinite-dimensional commutative algebra by a j2-dimensional non-commutative algebra.”

**Sources:**

- J. Madore, The fuzzy sphere, Class. Quant. Grav. 9 (1992), 69–87

### The Sugawara construction turns current symmetry into KZ equations

**Remember:** Building L<sub>−1</sub> quadratically from affine currents turns translation Ward identities into the KZ equations.

*True by definition.* Rank \#10410. MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 17B67, 32G34. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Jᵃₘ be the modes of an affine Lie algebra at level k, for an orthonormal basis of 𝔤, and let h∨ be the dual Coxeter number. The Sugawara construction sets L₋₁ = (1/(k+h∨)) Σₐ Σₘ≥₀ Jᵃ₋₁₋ₘ Jᵃₘ, and this L₋₁ is the translation operator. A primary vector is a vector killed by all modes of positive index.

**Problem.** Let Ψ be a genus-zero conformal block of primary fields at points z₁, …, zₙ, at level k ≠ −h∨. Then (k + h∨) ∂Ψ/∂zᵢ = Σⱼ≠ᵢ ΩᵢⱼΨ/(zᵢ − zⱼ), where Ωᵢⱼ is the Casimir tensor on factors i and j, up to a convention-dependent sign.

**How the definition helps.** Because L₋₁ is translation, it acts on the field at zᵢ as ∂/∂zᵢ, and on a primary vector the Sugawara formula leaves only (1/(k+h∨)) Σₐ Jᵃ₋₁Jᵃ₀. The Ward identity, the invariance of blocks under global currents, moves Jᵃ₋₁ from zᵢ to the other points (our own summary). At zⱼ it acts by Jᵃ₀ divided by zᵢ − zⱼ, up to sign, which gives the Casimir terms. The work moves into the Sugawara theorem that this L₋₁ is the translation operator.

**Wikipedia:** [Knizhnik–Zamolodchikov equations](https://en.wikipedia.org/wiki/Knizhnik%E2%80%93Zamolodchikov_equations). It says: “The Knizhnik–Zamolodchikov equations result from the Sugawara construction of the Virasoro algebra from the affine Lie algebra.”

**Sources:**

- [V. G. Knizhnik, A. B. Zamolodchikov, Current algebra and Wess-Zumino model in two dimensions, Nuclear Physics B 247 (1984)](https://doi.org/10.1016/0550-3213(84)90374-2)

### Twisted sectors make orbifold torus partition functions modular invariant

**Remember:** Summing Z(g, h) over all commuting pairs (g, h) closes the torus sum under SL(2, ℤ) swaps, fixing modularity.

*True by definition. Confidence: medium.* Rank \#12901. MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 81T30. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group G act by symmetries on a two-dimensional conformal field theory. The orbifold theory keeps only the states that G fixes, and for each g in G it adds a twisted sector: states of a closed string whose field returns to itself only up to the action of g. Its partition function on the torus is Z = (1/\|G\|) Σ Z(g, h), a sum over the commuting pairs (g, h), where Z(g, h) is the trace over the sector twisted by g with h inserted.

**Problem.** Suppose the modular group SL(2, ℤ) only permutes the terms, with no extra phases: Z(g, h)(τ + 1) = Z(g, gh)(τ) and Z(g, h)(−1/τ) = Z(h, g⁻¹)(τ). Then Z is modular invariant. The sum of the terms Z(1, h) with no twist is, in general, not modular invariant.

**How the definition helps.** The modular group mixes the two directions of the torus, so the transformation τ ↦ −1/τ turns the insertion of h into a twist by h. The older definition keeps only the states that G fixes, with partition function (1/\|G\|) Σ Z(1, h), and this transformation sends it to the sum of the twisted terms Z(h, 1), so it is not invariant. With all commuting pairs in the sum, the two rules map the set of commuting pairs to itself one-to-one, so the sum is invariant by its definition (our own). The work moves into the construction of the twisted sectors and into the check that no phases appear. The check can fail, and the failure is called an anomaly (our own).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold). It says: “However string theory requires us to add new parts of the closed string Hilbert space — namely the twisted sectors where the fields defined on the closed strings are periodic up to an action from G.”

**Sources:**

- [L. Dixon, J. A. Harvey, C. Vafa, E. Witten, Strings on orbifolds, Nuclear Physics B 261 (1985) 678–686](https://doi.org/10.1016/0550-3213(85)90593-0)
- [L. Dixon, J. Harvey, C. Vafa, E. Witten, Strings on orbifolds (II), Nuclear Physics B 274 (1986) 285–314](https://doi.org/10.1016/0550-3213(86)90287-7)

### Wick subtraction tames divergent field squares in 2D

**Remember:** Subtracting the divergent mean from φ<sub>n</sub>(x)² cancels diagonal blow-up so integrated Wick squares converge in L².

*Rules out counterexamples.* Rank \#12631. MSC 81T08 (Constructive quantum field theory). arXiv math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a flat two-dimensional torus, take the centered Gaussian field with covariance (−Δ + m²)⁻¹, m &gt; 0. Let φₙ be this field cut off to Fourier frequencies of length at most n. The Wick square of φₙ at a point x is φₙ(x)² − 𝔼\[φₙ(x)²\], the square minus its mean.

**Problem.** The integrated Wick squares converge in mean square as the cutoff n increases. The integrated plain squares φₙ(x)² diverge to infinity almost surely.

**How the definition helps.** Integrated, the Wick square is a sum of centered squares of independent Gaussian Fourier coefficients (our own proof). In two dimensions the coefficient variances have divergent sum but summable squares, so the centered sum converges in mean square and almost surely. Adding back the divergent means makes the integrated plain squares diverge almost surely.

**Paper or page:** [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420). It says: “For every n ∈ ℕ, we have sup(N ≥ 1) 𝔼\[((1/L²) ∫Λ :φ(GFF,N)ⁿ(x): dx)²\] &lt; ∞.”

**Sources:**

- [An introduction to singular stochastic PDEs: Allen-Cahn equations, metastability and regularity structures](https://arxiv.org/abs/1901.07420)

### Graph automorphisms count Feynman diagram symmetry factors

**Remember:** Viewing a diagram G as a pairing orbit makes orbit-stabilizer count its exact Wick weight as 1/\|Aut(G)\|.

*True by definition.* Rank \#5051. MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The relabelling group permutes identical vertices and the ends at each vertex, and it fixes the external labels. A diagram G is an orbit of this group on pairings of field occurrences, and Aut(G) is the stabilizer of one pairing in G. The formal Gaussian expansion sums over pairings and divides by the order of the relabelling group.

**Problem.** After coupling constants and covariance factors are removed, each diagram has coefficient 1/\|Aut(G)\|, where Aut(G) is its automorphism group.

**How the definition helps.** The coefficient of a diagram is its orbit size divided by the group order, and the orbit–stabilizer formula makes this 1/\|Aut(G)\| (our own proof). The group order is the product of every vertex degree factorial and every identical-vertex multiplicity factorial.

**Wikipedia:** [Feynman diagram](https://en.wikipedia.org/wiki/Feynman_diagram). It says: “the contribution of each Feynman diagram must be divided by the order of its group of automorphisms”

**Sources:** none listed.

### Spectral actions Tr f(D/Λ) are manifestly gauge invariant

**Remember:** Defining the action via Tr f(D/Λ) from the spectrum of a Dirac operator D makes unitary conjugation leave it fixed.

*True by definition.* Rank \#8914. MSC 81T75 (Noncommutative geometry methods in quantum field theory), 58B34. arXiv math-ph, math.OA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The bosonic spectral action of a self-adjoint Dirac operator D at scale Λ &gt; 0 is the trace Tr f(D/Λ) of a function of D. Here f is a bounded Borel function for which f(D/Λ) is trace class, that is, its singular values have finite sum.

**Problem.** Unitary conjugacy of two Dirac operators implies equality of their bosonic spectral actions at each scale where the trace exists.

**How the definition helps.** Applying f commutes with unitary conjugation, so f(UDU\*/Λ) = U f(D/Λ) U\*, and the trace does not change under conjugation (our own argument). Comparing this action with local curvature formulas is the separate work of the asymptotic expansion of the trace.

**nLab:** [spectral action](https://ncatlab.org/nlab/show/spectral+action). It says: “It is essentially a regularized heat kernel expansion of the Dirac operator-like operator in the spectral triple.”

**Sources:**

- [Chamseddine and Connes, The Spectral Action Principle](https://doi.org/10.1007/s002200050126)

### The Bethe ansatz reduces 1D many-body eigenstates to N algebraic equations

**Remember:** Superposing permuted plane waves tied by two-body S-matrices collapses exponential 1D diagonalization into N Bethe equations.

*Makes the theorem clean to state or prove.* Rank \#1596. MSC 81U15 (Exactly and quasi-solvable systems arising in quantum theory), 82B23, 81Q80. arXiv math-ph, cond-mat.str-el. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The coordinate Bethe ansatz seeks N-particle eigenstates of an integrable 1D quantum system as a sum over all N! permutations P of quasimomenta k<sub>1</sub>, …, k<sub>N</sub> of plane waves exp(i ∑ k<sub>P(j)</sub> x<sub>j</sub>), with amplitudes related by exact two-body scattering phases.

**Problem.** Periodic boundary conditions on a ring of length L reduce the exponentially large Hilbert-space eigenvalue problem to N coupled algebraic Bethe equations exp(i k<sub>j</sub> L) = ∏<sub>m≠j</sub> S(k<sub>j</sub>, k<sub>m</sub>), giving exact spectra of the Heisenberg spin chain and Lieb–Liniger Bose gas.

**How the definition helps.** Because multiparticle scattering factorizes into elastic two-body exchanges without diffraction, no new momenta are generated and cycling one particle around the ring multiplies its phase solely by two-body S-matrices (our own). Proving completeness of Bethe solutions and computing correlation functions requires algebraic Bethe ansatz methods.

**Wikipedia:** [Bethe ansatz](https://en.wikipedia.org/wiki/Bethe_ansatz). It says: “In physics, the Bethe ansatz is used to calculate the exact wave functions of certain quantum-mechanical many-body systems, most commonly in one spatial dimension. This ansatz was introduced by Hans Bethe in 1931 to obtain the exact eigenvalues and eigenvectors of the one-dimensional antiferromagnetic isotropic (XXX) Heisenberg model.”

**Sources:**

- H. Bethe, Zur Theorie der Metalle. I. Eigenwerte und Eigenfunktionen der linearen Atomkette, Z. Phys. 71 (1931), 205–226

### The LSZ reduction formula reads S-matrix amplitudes off Green's function poles

**Remember:** Amputating external propagators on mass shell turns time-ordered Green's functions straight into physical S-matrix elements.

*Makes the theorem clean to state or prove.* Rank \#5770. MSC 81U20 (S-matrix theory, etc. in quantum theory), 81T15. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Lehmann–Symanzik–Zimmermann (LSZ) reduction formula expresses every S-matrix element between asymptotic particle states as the on-shell residue of the Fourier-transformed time-ordered correlation function multiplied by inverse Klein–Gordon operators (p<sub>i</sub>² − m²)/√Z.

**Problem.** Perturbative Feynman diagrams for off-shell correlation functions yield physical on-shell scattering amplitudes directly by truncating external propagator legs and taking p<sub>i</sub>² → m².

**How the definition helps.** Writing asymptotic creation operators as t → ±∞ limits of interpolating fields turns S-matrix elements into spacetime integrals of (□ + m²) acting on time-ordered products, whose Fourier transform cancels external 1/(p² − m²) poles automatically (our own). Proving asymptotic convergence rigorously requires Haag–Ruelle scattering theory.

**Wikipedia:** [LSZ reduction formula](https://en.wikipedia.org/wiki/LSZ_reduction_formula). It says: “In quantum field theory, the Lehmann–Symanzik–Zimmermann (LSZ) reduction formula is a method to calculate S-matrix elements (the scattering amplitudes) from the time-ordered correlation functions of a quantum field theory.”

**Sources:**

- H. Lehmann, K. Symanzik, and W. Zimmermann, Zur Formulierung quantisierter Feldtheorien, Nuovo Cimento 1 (1955), 205–225

### Unitarity of the S-matrix immediately implies the optical theorem

**Remember:** Writing S = I + iT for unitary scattering gives i(T† − T) = T†T, yielding the optical theorem in one line.

*True by definition.* Rank \#1790. MSC 81U20 (S-matrix theory, etc. in quantum theory), 81U05. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The scattering matrix S is the unitary operator mapping asymptotically free incoming states at t → −∞ to outgoing states at t → +∞, split as S = I + iT where T is the transition amplitude.

**Problem.** Unitarity S†S = I implies the optical theorem: the total cross section equals (4π/k) Im f(0), proportional to the imaginary part of the forward scattering amplitude.

**How the definition helps.** Expanding (I − iT†)(I + iT) = I yields −i(T − T†) = T†T directly; taking diagonal matrix elements turns the left side into 2 Im f(0) and the right side into the summed cross section over all final states (our own). Proving S is unitary for a given potential still requires asymptotic completeness.

**Wikipedia:** [S-matrix](https://en.wikipedia.org/wiki/S-matrix), [Optical theorem](https://en.wikipedia.org/wiki/Optical_theorem). It says: “As a physical requirement, S must be a unitary operator. This is a statement of conservation of probability in quantum field theory.”

**Sources:**

- J. A. Wheeler, On the Mathematical Description of Light Nuclei by the Method of Resonating Group Structure (1937)
- M. Reed and B. Simon, Methods of Modern Mathematical Physics III: Scattering Theory (1979)

### Causal upper-half-plane analyticity yields Kramers–Kronig dispersion relations

**Remember:** Vanishing response for t &lt; 0 makes f(ω) analytic in Im ω &gt; 0, so Cauchy's integral fixes Re f(ω) directly from Im f(ω).

*True by definition.* Rank \#4309. MSC 81U30 (Dispersion theory, dispersion relations arising in quantum theory), 30E20, 82C05. arXiv math-ph, hep-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A causal linear response or forward scattering amplitude f(ω) is the Fourier transform of a retarded response kernel supported strictly on t ≥ 0, hence holomorphic in the upper complex frequency half-plane Im ω &gt; 0.

**Problem.** The real dispersive part and imaginary absorptive part of f(ω) are Hilbert transforms of each other via the Kramers–Kronig dispersion relations, linking forward scattering amplitudes directly to total cross sections through the optical theorem.

**How the definition helps.** Integrating f(ω′)/(ω′ − ω) around the closed upper semicircle vanishes by Cauchy's theorem, and indenting around ω splits the real-axis integral into iπ f(ω) plus the principal value immediately (our own). Handling polynomially growing amplitudes requires subtractions at a reference energy.

**Wikipedia:** [Kramers–Kronig relations](https://en.wikipedia.org/wiki/Kramers%E2%80%93Kronig_relations). It says: “The Kramers–Kronig relations, sometimes abbreviated as KK relations, are bidirectional mathematical relations, connecting the real and imaginary parts of any complex function that is analytic in the upper half-plane. For stable systems, causality implies the condition of analyticity”

**Sources:**

- R. de L. Kronig, On the theory of dispersion of X-rays, J. Opt. Soc. Am. 12 (1926), 547–557

### Faddeev's three-component split restores compactness to three-body scattering

**Remember:** Splitting ψ = ψ<sub>1</sub> + ψ<sub>2</sub> + ψ<sub>3</sub> by pair removes disconnected delta kernels so the squared Faddeev kernel is compact.

*Rules out counterexamples.* Rank \#7568. MSC 81U10 (n-body potential quantum scattering theory), 47A40, 81Q40. arXiv math-ph, nucl-th. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a three-body Hamiltonian H = H<sub>0</sub> + V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub>, the Faddeev equations decompose the scattering state into three components ψ<sub>i</sub> = G<sub>0</sub>(z) V<sub>i</sub> ψ and rewrite the coupled integral system in terms of two-body transition operators T<sub>i</sub>(z) with zeros on the diagonal.

**Problem.** Whereas the three-body Lippmann–Schwinger kernel fails compactness due to disconnected spectator delta functions, the square of the Faddeev kernel is connected and compact, yielding unique Fredholm solutions and asymptotic completeness.

**How the definition helps.** Because the diagonal entries of the Faddeev matrix are zero, squaring the kernel multiplies distinct pair operators T<sub>i</sub> G<sub>0</sub> T<sub>j</sub> (i ≠ j), tying all three particles together and eliminating spectator delta functions immediately (our own). Proving Hölder regularity across two-body thresholds requires Faddeev's Banach-space estimates.

**Wikipedia:** [Faddeev equations](https://en.wikipedia.org/wiki/Faddeev_equations). It says: “The Faddeev equations, named after their discoverer Ludvig Faddeev, describe, at once, all the possible exchanges/interactions in a system of three particles in a fully quantum mechanical formulation. The Faddeev equations are the most often used non-perturbative formulations of the quantum-mechanical three-body problem.”

**Sources:**

- L. D. Faddeev, Scattering theory for a three-particle system, Sov. Phys. JETP 12 (1961), 1014–1019

### Mandelstam invariants s, t, u place all three 2→2 channels in one kinematic plane

**Remember:** Using Lorentz invariants s = (p<sub>1</sub>+p<sub>2</sub>)², t = (p<sub>1</sub>−p<sub>3</sub>)², u = (p<sub>1</sub>−p<sub>4</sub>)² turns channel crossing into simple coordinate swaps.

*Makes the theorem clean to state or prove.* Rank \#8441. MSC 81U20 (S-matrix theory, etc. in quantum theory), 81T18. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For relativistic 2→2 scattering with incoming momenta p<sub>1</sub>, p<sub>2</sub> and outgoing p<sub>3</sub>, p<sub>4</sub>, the Mandelstam variables are the three Lorentz scalars s = (p<sub>1</sub> + p<sub>2</sub>)², t = (p<sub>1</sub> − p<sub>3</sub>)², and u = (p<sub>1</sub> − p<sub>4</sub>)², constrained by s + t + u = ∑ m<sub>i</sub>².

**Problem.** Any Lorentz-invariant scalar 2→2 scattering amplitude depends on only two independent variables in the (s, t, u) plane, where the physical regions of the s-, t-, and u-channel reactions appear symmetrically as disjoint domains.

**How the definition helps.** Encoding all energies and angles into manifest Lorentz scalars removes frame dependence completely and makes crossing between channels a permutation of (s, t, u) (our own). Establishing the exact domain of double-variable analyticity (Mandelstam representation) remains deep in S-matrix theory.

**Wikipedia:** [Mandelstam variables](https://en.wikipedia.org/wiki/Mandelstam_variables). It says: “In theoretical physics, the Mandelstam variables are numerical quantities that encode the energy, momentum, and angles of particles in a scattering process in a Lorentz-invariant fashion. They are used for scattering processes of two particles to two particles.”

**Sources:**

- S. Mandelstam, Determination of the Pion-Nucleon Scattering Amplitude from Dispersion Relations and Unitarity, Phys. Rev. 112 (1958), 1344–1360

### The Birman–Schwinger operator turns bound-state counting into compact eigenvalues

**Remember:** Rewriting (H<sub>0</sub> − V)ψ = −Eψ as a compact operator K<sub>E</sub> φ = φ counts negative eigenvalues ≤ −E by eigenvalues ≥ 1 of K<sub>E</sub>.

*Makes the theorem clean to state or prove.* Rank \#10329. MSC 81U05 (2-body potential quantum scattering theory), 81Q10, 47A75. arXiv math-ph, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a Schrödinger operator H = −Δ − V with V ≥ 0 and E &gt; 0, the Birman–Schwinger operator is the compact positive integral operator K<sub>E</sub> = V<sup>1/2</sup> (−Δ + E)⁻¹ V<sup>1/2</sup>.

**Problem.** The number of eigenvalues of −Δ − V strictly below −E equals the number of eigenvalues of K<sub>E</sub> strictly greater than 1, immediately yielding the Birman–Schwinger bound and the Lieb–Thirring inequalities.

**How the definition helps.** Setting φ = V<sup>1/2</sup> ψ converts (−Δ + E)ψ = Vψ into K<sub>E</sub> φ = φ algebraically, and monotonicity of K<sub>E</sub> in E lets trace or Hilbert–Schmidt norms Tr(K<sub>E</sub><sup>p</sup>) upper-bound the number of eigenvalues ≥ 1 in one line (our own). Controlling the singular E ↓ 0 threshold in d = 3 yields the Cwikel–Lieb–Rozenblum bound.

**Wikipedia:** [Birman–Schwinger principle](https://en.wikipedia.org/wiki/Birman%E2%80%93Schwinger_principle). It says: “In mathematics the Birman–Schwinger principle is a useful technique to reduce the eigenvalue problem for an unbounded differential operator (such as a Schrödinger operator) to an eigenvalue problem for a bounded integral operator.”

**Sources:**

- J. Schwinger, On the bound states of a given potential, Proc. Nat. Acad. Sci. 47 (1961), 122–129

### Crossing symmetry unifies particle and antiparticle channels as one amplitude

**Remember:** Analytically continuing one amplitude M(s, t, u) to negative energy turns incoming particles into outgoing antiparticles.

*Makes the theorem clean to state or prove.* Rank \#10643. MSC 81U20 (S-matrix theory, etc. in quantum theory), 81U30. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Crossing symmetry defines the scattering amplitudes for A + B → C + D and its crossed antiparticle reactions such as A + C̄ → B̄ + D as boundary values of a single analytic function M(s, t, u) evaluated in different physical kinematic domains.

**Problem.** Knowing the analytic scattering amplitude in one channel determines all crossed particle–antiparticle processes (such as Compton scattering and pair annihilation) by analytic continuation without recomputing dynamics.

**How the definition helps.** Moving a particle from the initial to final state negates its four-momentum p → −p, swapping s and t inside the same Lorentz-invariant function M(s, t, u) (our own). Proving crossing nonperturbatively from Wightman/Haag–Kastler axioms required Bros–Epstein–Glaser analyticity.

**Wikipedia:** [Crossing (physics)](https://en.wikipedia.org/wiki/Crossing_%28physics%29). It says: “The formal way to state this property is that the antiparticle scattering amplitudes are the analytic continuation of particle scattering amplitudes to negative energies.”

**Sources:**

- J. Bros, H. Epstein, and V. Glaser, A proof of the crossing property for two-particle amplitudes in general quantum field theory, Commun. Math. Phys. 1 (1965), 240–264

### Feshbach–Fano projection isolates resonances in an energy-dependent optical potential

**Remember:** Splitting space into open P and closed Q channels eliminates Q into PHP + PHQ(E − QHQ)⁻¹QHP with explicit poles.

*Makes the theorem clean to state or prove.* Rank \#11626. MSC 81U24 (Resonances in quantum scattering theory), 81U35. arXiv math-ph, nucl-th. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Feshbach–Fano partitioning decomposes the scattering Hilbert space via complementary orthogonal projections P + Q = I onto open continuum channels P and closed bound-state channels Q, eliminating Qψ via the Schur complement.

**Problem.** The projected open-channel state obeys an exact reduced equation with the energy-dependent effective optical potential H<sub>eff</sub>(E) = PHP + PHQ(E − QHQ)⁻¹QHP, whose complex poles in QHQ + QHP(E − PHP + i0)⁻¹PHQ define scattering resonances rigorously.

**How the definition helps.** Solving the Q-block equation algebraically for Qψ = (E − QHQ)⁻¹ QHP ψ and substituting into the P-block folds all closed-channel dynamics into one meromorphic potential whose poles sit at embedded bound states (our own). Proving that the complex-shifted poles match S-matrix poles uses analytic continuation.

**Wikipedia:** [Feshbach–Fano partitioning](https://en.wikipedia.org/wiki/Feshbach%E2%80%93Fano_partitioning). It says: “In general, the partitioning formalism is based on the definition of two complementary projectors P and Q such that P + Q = 1. The subspaces onto which P and Q project are sets of states obeying the continuum and the bound state boundary conditions respectively.”

**Sources:**

- H. Feshbach, Unified theory of nuclear reactions, Ann. Phys. 5 (1958), 357–390

### Linearizing avoided crossings yields the exact Landau–Zener tunneling probability

**Remember:** Modeling a swept two-level crossing by H(t) = (vt/2)σ<sub>z</sub> + Δσ<sub>x</sub> yields exact diabatic transition probability exp(−2πΔ²/(ℏv)).

*Makes the theorem clean to state or prove.* Rank \#9337. MSC 81U26 (Tunneling in quantum theory), 81Q20. arXiv quant-ph, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Landau–Zener model describes a two-state quantum system with constant off-diagonal coupling Δ and diabatic energy splitting swept linearly in time, H(t) = (αt/2) σ<sub>z</sub> + Δ σ<sub>x</sub>.

**Problem.** Starting in the lower adiabatic eigenstate at t → −∞, the exact probability of nonadiabatically tunneling across the avoided gap 2Δ into the upper state at t → +∞ is P<sub>LZ</sub> = exp(−2π Δ² / (ℏ\|α\|)).

**How the definition helps.** Eliminating one component converts the coupled 2×2 ODE into Weber's parabolic cylinder equation, whose asymptotic Stokes multiplier between t → −∞ and t → +∞ produces the closed exponential formula directly (our own). Extending the bound to nonlinear sweeps or multilevel crossings uses complex-time Dykhne–Davis–Pechukas analysis.

**Wikipedia:** [Landau–Zener formula](https://en.wikipedia.org/wiki/Landau%E2%80%93Zener_formula). It says: “The Landau–Zener formula is an analytic solution to the equations of motion governing the transition dynamics of a two-state quantum system, with a time-dependent semi-classical Hamiltonian varying such that the energy separation of the two states is a linear function of time.”

**Sources:**

- C. Zener, Non-Adiabatic Crossing of Energy Levels, Proc. R. Soc. Lond. A 137 (1932), 696–702

### Inverse-square Calogero–Moser–Sutherland interactions yield exact Lax integrability

**Remember:** Encoding 1/(x<sub>i</sub> − x<sub>j</sub>)² interactions in Lax or Dunkl operators yields N commuting charges and exact factorized spectra.

*Makes the theorem clean to state or prove.* Rank \#10468. MSC 81U15 (Exactly and quasi-solvable systems arising in quantum theory), 37J35. arXiv math-ph, nlin.SI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Calogero–Moser–Sutherland (CMS) model describes N quantum particles on a line or circle interacting via pairwise inverse-square (or inverse-sine-square) potentials g(g − 1)/(x<sub>i</sub> − x<sub>j</sub>)².

**Problem.** CMS Hamiltonians admit a complete set of N commuting conserved operators, explicit eigenfunctions given by Jack polynomials times a Jastrow ground state, and purely elastic scattering whose N-body phase shift is a sum of two-body shifts.

**How the definition helps.** Conjugating by the Jastrow factor ∏ \|x<sub>i</sub> − x<sub>j</sub>\|<sup>g</sup> or realizing H as a sum of squared commuting Dunkl operators diagonalizes the interacting Hamiltonian triangularly on symmetric polynomials (our own). Extending the construction to elliptic Weierstrass potentials requires higher-genus algebraic geometry.

**Wikipedia:** [Calogero–Moser–Sutherland model](https://en.wikipedia.org/wiki/Calogero%E2%80%93Moser%E2%80%93Sutherland_model). It says: “Calogero–Moser–Sutherland models (short CMS models) are a type of integrable one-dimensional many-body systems, which can be studied with exact results both from the classical and quantum perspective. Such models describe pointlike particles on a line or a circle with quadratic or inverse quadratic interactions between them.”

**Sources:**

- F. Calogero, Solution of the One-Dimensional N-Body Problems with Quadratic and/or Inversely Quadratic Pair Potentials, J. Math. Phys. 12 (1971), 419–436

### Levinson's theorem counts bound states from total scattering phase-shift winding

**Remember:** Applying the argument principle to the analytic Jost function equates δ<sub>l</sub>(0) − δ<sub>l</sub>(∞) to π times the bound-state count.

*Makes the theorem clean to state or prove.* Rank \#7858. MSC 81U05 (2-body potential quantum scattering theory), 34L25. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The continuous l-th partial-wave phase shift δ<sub>l</sub>(k) is minus the argument of the analytic Jost function f<sub>l</sub>(k) along the positive real momentum axis k ∈ (0, ∞), normalized to vanish as k → ∞.

**Problem.** For a sufficiently short-range central potential without a zero-energy resonance, Levinson's theorem states that δ<sub>l</sub>(0) − δ<sub>l</sub>(∞) = n<sub>l</sub> π, where n<sub>l</sub> is the exact number of bound states of angular momentum l.

**How the definition helps.** Integrating d ln f<sub>l</sub>(k) around a closed semicircle in the upper half-plane counts the zeros of f<sub>l</sub> (the bound states) by the argument principle, while the real-axis integral measures the total phase change of f<sub>l</sub>(k) = \|f<sub>l</sub>\| e<sup>−iδ<sub>l</sub></sup> directly (our own). Handling zero-energy s-wave resonances adds a half-integer π/2 correction.

**Wikipedia:** [Levinson's theorem](https://en.wikipedia.org/wiki/Levinson%27s_theorem). It says: “Levinson's theorem is an important theorem of scattering theory. In non-relativistic quantum mechanics, it relates the number of bound states in channels with a definite orbital momentum to the difference in phase of a scattered wave at infinite and zero momenta.”

**Sources:**

- N. Levinson, On the uniqueness of the potential in a Schrödinger equation for a given asymptotic phase, Kgl. Danske Videnskab. Selskab 25 (1949), 1–29

### Closed-channel bound states tune scattering length across a Feshbach resonance

**Remember:** Tuning a closed-channel bound state across an open threshold drives scattering length through a pole a<sub>bg</sub>(1 − Δ/(B−B<sub>0</sub>)).

*Makes the theorem clean to state or prove.* Rank \#8522. MSC 81U35 (Inelastic and multichannel quantum scattering), 81V73. arXiv cond-mat.quant-gas, quant-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A multichannel Feshbach resonance occurs when two colliding particles in an open entrance channel couple weakly to a discrete bound state in an energetically closed internal spin channel whose detuning is controlled by an external field B.

**Problem.** Near the resonance field B<sub>0</sub> where the closed-channel bound state crosses the open threshold, the effective s-wave scattering length obeys the dispersive pole formula a(B) = a<sub>bg</sub> (1 − Δ/(B − B<sub>0</sub>)), continuously tuning interactions from attractive to repulsive and unitarity.

**How the definition helps.** Eliminating the single near-threshold closed-channel state via Feshbach projection adds a rank-one pole term ∝ (E − E<sub>res</sub>(B))⁻¹ to the open-channel T-matrix, directly generating the 1/(B − B<sub>0</sub>) pole in a(B) (our own). Computing precise resonance widths Δ and loss rates requires coupled-channel molecular potentials.

**Wikipedia:** [Feshbach resonance](https://en.wikipedia.org/wiki/Feshbach_resonance). It says: “In physics, a Feshbach resonance is a type of scattering resonance in which two slow or cold particles, typically atoms or molecules, couple to a two-body bound state in a more energetic scattering channel.”

**Sources:**

- C. Chin, R. Grimm, P. Julienne, and E. Tiesinga, Feshbach resonances in ultracold gases, Rev. Mod. Phys. 82 (2010), 1225–1286

### Euclidean bounce solutions compute false-vacuum tunneling rates semiclassically

**Remember:** Wick-rotating t → −iτ flips V → −V so quantum barrier tunneling becomes a classical bounce trajectory with rate ∝ e<sup>−S<sub>E</sub>/ℏ</sup>.

*Makes the theorem clean to state or prove.* Rank \#7517. MSC 81U26 (Tunneling in quantum theory), 81T13. arXiv hep-th, quant-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Coleman's Euclidean bounce formalism, metastable false-vacuum decay is evaluated by Wick-rotating to imaginary time τ = it, where a bounce is a finite-action classical O(4)-symmetric solution of the inverted-potential equations starting and ending at the false vacuum.

**Problem.** The semiclassical decay rate per unit volume of a metastable false vacuum is exponentially suppressed by the Euclidean bounce action, Γ/V = A exp(−S<sub>E</sub>\[φ<sub>bounce</sub>\]/ℏ), with an imaginary fluctuation determinant supplied by the bounce's single negative mode.

**How the definition helps.** Imaginary time flips the sign of the potential energy V → −V, converting classically forbidden barrier penetration into an allowed classical rolling trajectory whose minimal action selects the dominant tunneling path (our own). Computing the prefactor A requires evaluating functional determinants with zero-mode collective coordinates.

**Wikipedia:** [False vacuum](https://en.wikipedia.org/wiki/False_vacuum). It says: “The most common suggestion of how such a decay might happen in our universe is called bubble nucleation—if a small region of the universe by chance reached a more stable vacuum, this "bubble" (also called "bounce") would spread.”

**Sources:**

- S. Coleman, Fate of the false vacuum: Semiclassical theory, Phys. Rev. D 15 (1977), 2929–2936

### Jost functions encode bound states as upper-half-plane zeros of an analytic Wronskian

**Remember:** Taking the Wronskian of regular and e<sup>ikr</sup>-asymptotic Jost solutions makes S(k) = f(−k)/f(k) with bound states at f(iκ) = 0.

*Makes the theorem clean to state or prove.* Rank \#10624. MSC 81U05 (2-body potential quantum scattering theory), 34L25, 37K15. arXiv math-ph, math.SP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a radial Schrödinger equation −ψ″ + V(r)ψ = k²ψ, the Jost solution f\_+(k, r) is the unique solution asymptotic to e<sup>ikr</sup> as r → ∞, and the Jost function f(k) is the Wronskian of f\_+(k, r) with the regular solution vanishing at r = 0.

**Problem.** For short-range potentials, f(k) is analytic in the upper half-plane Im k &gt; 0, the S-matrix factors as S(k) = f(−k)/f(k), and simple zeros of f(k) on the positive imaginary axis k = iκ correspond bijectively to L² bound states.

**How the definition helps.** When f(iκ) = 0, the Wronskian vanishes so the regular solution at r = 0 is proportional to the exponentially decaying solution e<sup>−κr</sup> at r → ∞, giving an L² eigenfunction immediately (our own). Proving analyticity in Im k &gt; 0 uses Volterra integral iteration.

**Wikipedia:** [Jost function](https://en.wikipedia.org/wiki/Jost_function). It says: “In scattering theory, the Jost function is the Wronskian of the regular solution and the (irregular) Jost solution to the differential equation −ψ″+Vψ=k2ψ. It was introduced by Res Jost.”

**Sources:**

- R. Jost, Über die falschen Nullstellen der Eigenwerte der S-Matrix, Helv. Phys. Acta 20 (1947), 256–266

### Scale-invariant 1/R² hyperspherical attraction creates an infinite Efimov tower

**Remember:** At resonant \|a\| = ∞, hyperspherical radius R sees an exact −(s<sub>0</sub>² + 1/4)/R² potential yielding geometric bound states.

*Makes the theorem clean to state or prove.* Rank \#9857. MSC 81U10 (n-body potential quantum scattering theory), 81V73. arXiv quant-ph, cond-mat.quant-gas. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In three-body hyperspherical coordinates with hyperradius R = √(ρ² + λ²), three identical bosons at infinite two-body scattering length (a → ±∞) experience an effective scale-invariant inverse-square radial potential −(s<sub>0</sub>² + 1/4)/R² with s<sub>0</sub> ≈ 1.00624.

**Problem.** Even when no two bosons can bind, the three-boson system supports an infinite geometric tower of Borromean bound states accumulating at threshold with universal energy ratio E<sub>n+1</sub>/E<sub>n</sub> = exp(−2π/s<sub>0</sub>) ≈ 1/515.

**How the definition helps.** Discrete scale invariance of the critical −(s<sub>0</sub>² + 1/4)/R² Schrödinger equation under R → e<sup>π/s<sub>0</sub></sup> R maps every eigenfunction to a shallower one with energy scaled by e<sup>−2π/s<sub>0</sub></sup> directly (our own). Fixing the absolute ground-state scale requires a short-range three-body boundary parameter.

**Wikipedia:** [Efimov state](https://en.wikipedia.org/wiki/Efimov_state). It says: “Efimov's effect is where three identical bosons interact, with the prediction of an infinite series of excited three-body energy levels when a two-body state is exactly at the dissociation threshold. One corollary is that there exist bound states (called Efimov states) of three bosons even if the two-particle attraction is too weak to allow two bosons to form a pair.”

**Sources:**

- V. Efimov, Energy levels arising from resonant two-body forces in a three-body system, Phys. Lett. B 33 (1970), 563–564

### Fano's asymmetry parameter encodes discrete–continuum interference line shapes

**Remember:** Encoding resonant-to-background ratio in q turns asymmetric interference cross sections into (q + ε)²/(1 + ε²).

*Makes the theorem clean to state or prove.* Rank \#9621. MSC 81U24 (Resonances in quantum scattering theory), 81U35. arXiv quant-ph, physics.atom-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a Fano resonance, a discrete bound state couples to an overlapping scattering continuum, characterized by the reduced energy ε = 2(E − E<sub>0</sub>)/Γ and the Fano asymmetry parameter q measuring the ratio of resonant to direct background transition amplitudes.

**Problem.** The scattering cross section takes the universal asymmetric Fano profile σ(ε) ∝ (q + ε)²/(1 + ε²), exhibiting both an enhanced peak and an exact destructive-interference zero at ε = −q.

**How the definition helps.** Diagonalizing the coupled discrete-plus-continuum Hamiltonian shifts the continuum phase smoothly by δ<sub>res</sub> = −arctan(1/ε), so adding background and resonant amplitudes produces (q + ε)²/(1 + ε²) directly (our own). Computing E<sub>0</sub>, Γ, and q in real atoms requires multichannel configuration interaction.

**Wikipedia:** [Fano resonance](https://en.wikipedia.org/wiki/Fano_resonance). It says: “In physics, a Fano resonance is a type of resonant scattering phenomenon that gives rise to an asymmetric line-shape. Interference between a background and a resonant scattering process produces the asymmetric line-shape.”

**Sources:**

- U. Fano, Effects of Configuration Interaction on Intensities and Phase Shifts, Phys. Rev. 124 (1961), 1866–1878

### Complex angular momentum turns high-energy scattering into moving Regge poles

**Remember:** Continuing partial waves a<sub>l</sub>(t) to complex l turns the partial-wave sum into a contour integral dominated by s<sup>α(t)</sup> poles.

*Makes the theorem clean to state or prove.* Rank \#9879. MSC 81U20 (S-matrix theory, etc. in quantum theory), 81U30. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Regge theory analytically continues the partial-wave scattering amplitudes a<sub>l</sub>(t) from nonnegative integers l ∈ ℕ to complex angular momentum l ∈ ℂ using the Sommerfeld–Watson contour transformation.

**Problem.** Moving simple poles l = α(t) (Regge trajectories) unify families of bound states and resonances at positive t with high-energy forward power-law scattering M(s, t) \~ s<sup>α(t)</sup> at negative t.

**How the definition helps.** Deforming the discrete sum over integer l into a contour integral in the complex l-plane picks up pole residues at l = α(t) immediately, replacing an infinite slowly converging sum with the leading rightmost trajectory (our own). Justifying the contour shift at infinity requires Carlson's theorem bounds.

**Wikipedia:** [Regge theory](https://en.wikipedia.org/wiki/Regge_theory). It says: “In quantum physics, Regge theory is the study of the analytic properties of scattering as a function of angular momentum, where the angular momentum is not restricted to be an integer multiple of ħ but is allowed to take any complex value.”

**Sources:**

- T. Regge, Introduction to complex orbital momenta, Nuovo Cimento 14 (1959), 951–976

### Integer Pöschl–Teller potentials are reflectionless and yield exact N-solitons

**Remember:** Setting r(k) = 0 collapses Marchenko's integral to a finite matrix, yielding reflectionless −n(n+1)sech²(x) potentials.

*True by definition.* Rank \#10153. MSC 81U40 (Inverse scattering problems in quantum theory), 81U15, 37K15. arXiv math-ph, nlin.SI. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The symmetric Pöschl–Teller potential V\_λ(x) = −λ(λ + 1) sech²(x) is a 1D Schrödinger potential whose scattering reflection coefficient vanishes identically whenever λ = n is a positive integer.

**Problem.** Because its reflection coefficient is zero, the Gelfand–Levitan–Marchenko inverse scattering kernel degenerates to a rank-n separable kernel whose determinant recovers the exact n-bound-state potential and n-soliton KdV wave.

**How the definition helps.** Factorizing −d²/dx² − n(n+1) sech²(x) through n successive Darboux steps maps the free particle (r = 0) directly to V<sub>n</sub> without introducing reflection, so the inverse scattering integral collapses to an n×n linear system (our own). Generalizing to periodic potentials leads to finite-gap theta functions.

**Wikipedia:** [Pöschl–Teller potential](https://en.wikipedia.org/wiki/P%C3%B6schl%E2%80%93Teller_potential). It says: “In mathematical physics, a Pöschl–Teller potential is a special class of potentials for which the one-dimensional Schrödinger equation can be solved in terms of special functions.”

**Sources:**

- G. Pöschl and E. Teller, Bemerkungen zur Quantenmechanik des anharmonischen Oszillators, Z. Phys. 83 (1933), 143–151

### Lie-algebraic sl(2) forms carve out finite solvable subspaces in QES Hamiltonians

**Remember:** Writing a gauge-transformed Hamiltonian in sl(2) differential generators isolates a finite invariant polynomial subspace.

*True by definition.* Rank \#12820. MSC 81U15 (Exactly and quasi-solvable systems arising in quantum theory), 81R05. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear Schrödinger operator H is quasi-exactly solvable (QES) if, after a gauge transformation, it preserves a finite-dimensional subspace V<sub>n</sub> of polynomials — typically because it is a polynomial in first-order differential generators of a finite-dimensional representation of sl(2).

**Problem.** Even when the full spectrum of a non-integrable potential like the sextic anharmonic oscillator has no closed form, its lowest n + 1 eigenvalues and eigenfunctions are computed algebraically by diagonalizing an (n + 1)×(n + 1) matrix.

**How the definition helps.** Because the finite-dimensional sl(2) generators map polynomials of degree ≤ n into themselves, any quadratic expression in them restricts to a finite matrix on V<sub>n</sub> automatically (our own). Classifying all multi-dimensional Lie-algebraic QES operators moves into representation theory of differential operators.

**Wikipedia:** [Quasi-exact solvability](https://en.wikipedia.org/wiki/Quasi-exact_solvability). It says: “A linear differential operator L is called quasi-exactly-solvable (QES) if it has a finite-dimensional invariant subspace of functions Vn such that L:Vn→Vn, where n is a dimension of Vn.”

**Sources:**

- A. V. Turbiner, Quasi-exactly-solvable problems and sl(2) algebra, Commun. Math. Phys. 118 (1988), 467–474

### Complex S-matrix poles link resonance width directly to decay lifetime

**Remember:** A simple S-matrix pole at E<sub>0</sub> − iΓ/2 gives both the Breit–Wigner peak and exponential decay with τ = ℏ/Γ.

*Makes the theorem clean to state or prove.* Rank \#9462. MSC 81U24 (Resonances in quantum scattering theory), 81U90. arXiv math-ph, hep-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A quantum scattering resonance is a pole of the meromorphically continued S-matrix or resolvent at a complex energy E<sub>res</sub> = E<sub>0</sub> − iΓ/2 in the lower half of the second sheet, with width Γ &gt; 0.

**Problem.** Near an isolated resonance, the scattering cross section takes the Lorentzian Breit–Wigner shape proportional to ((E − E<sub>0</sub>)² + Γ²/4)⁻¹, and the state decays with lifetime τ = ℏ/Γ.

**How the definition helps.** Factoring out the simple pole (E − E<sub>0</sub> + iΓ/2)⁻¹ immediately yields the Breit–Wigner amplitude, while Fourier-transforming to time gives e<sup>−iE<sub>0</sub> t/ℏ</sup> e<sup>−Γt/2ℏ</sup>, whose squared norm decays at rate Γ/ℏ (our own). Locating poles rigorously uses complex scaling or Jost-function zeros.

**Wikipedia:** [Resonance (particle physics)](https://en.wikipedia.org/wiki/Resonance_%28particle_physics%29), [Relativistic Breit–Wigner distribution](https://en.wikipedia.org/wiki/Relativistic_Breit%E2%80%93Wigner_distribution). It says: “Thus, the lifetime of the resonance is the direct inverse of the resonance's width.”

**Sources:**

- G. Breit and E. Wigner, Capture of Slow Neutrons, Physical Review 49 (1936), 519–531
- E. Balslev and J. M. Combes, Spectral properties of many-body Schrödinger operators with dilatation-analytic interactions (1971)

### Relativistic locality and positive energy force the spin–statistics connection

**Remember:** Spacelike locality, positive norm, and complex Lorentz boosts force integer spins to be bosons and half-integers fermions.

*Rules out counterexamples.* Rank \#2641. MSC 81V72 (Particle exchange symmetries in quantum theory (general)), 81T05, 81S05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In relativistic quantum field theory, a local covariant field transforms in a finite-dimensional representation of SL(2, ℂ) and either commutes or anticommutes at spacelike separation on a positive-definite Hilbert space with energy bounded below.

**Problem.** The spin–statistics theorem proves that integer-spin fields must obey Bose–Einstein commutation relations and half-integer-spin fields must obey Fermi–Dirac anticommutation relations; the opposite choice collapses the field to zero.

**How the definition helps.** Analytically continuing a 2π spatial rotation in complexified Lorentz space exchanges two spacelike points while multiplying a spin-s field by (−1)<sup>2s</sup>, so the wrong statistics gives ⟨0\|φ(x)φ(x)†\|0⟩ = −⟨0\|φ(x)†φ(x)\|0⟩ = 0 by positivity, killing the state (our own). Proving the analytic continuation uses the Wightman axioms.

**Wikipedia:** [Spin–statistics theorem](https://en.wikipedia.org/wiki/Spin%E2%80%93statistics_theorem). It says: “According to the theorem, the many-body wave function for elementary particles with integer spin (bosons) is symmetric under the exchange of any two particles, whereas for particles with half-integer spin (fermions), the wave function is antisymmetric under such an exchange.”

**Sources:**

- W. Pauli, The Connection Between Spin and Statistics, Phys. Rev. 58 (1940), 716–722

### Negative QCD beta functions make non-abelian interactions asymptotically free

**Remember:** Gluon antiscreening gives β(g) = −b<sub>0</sub> g³ &lt; 0 for N<sub>f</sub> &lt; 11N<sub>c</sub>/2, driving α<sub>s</sub>(Q²) → 0 at high energy.

*True by definition.* Rank \#2866. MSC 81V05 (Strong interaction, including quantum chromodynamics), 81T17. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A four-dimensional quantum field theory is asymptotically free if its renormalization-group beta function β(g) = μ ∂g/∂μ is negative for small positive coupling g, making g = 0 an ultraviolet-stable fixed point.

**Problem.** In SU(N<sub>c</sub>) Yang–Mills theory with N<sub>f</sub> quark flavors, β(g) = −(g³/(16π²))((11/3)N<sub>c</sub> − (2/3)N<sub>f</sub>) is negative whenever N<sub>f</sub> &lt; (11/2)N<sub>c</sub>, so QCD interactions weaken logarithmically at short distances and justify perturbative collider predictions.

**How the definition helps.** Integrating μ dg/dμ = −b<sub>0</sub> g³ yields α<sub>s</sub>(Q²) = 4π/(b<sub>0</sub> ln(Q²/Λ²)) → 0 immediately whenever b<sub>0</sub> &gt; 0, with non-abelian gluon self-coupling supplying the decisive negative term (our own). Computing the coefficient 11N<sub>c</sub>/3 − 2N<sub>f</sub>/3 requires one-loop gauge-boson and ghost vacuum polarization.

**Wikipedia:** [Asymptotic freedom](https://en.wikipedia.org/wiki/Asymptotic_freedom). It says: “In quantum field theory, asymptotic freedom is a property of some gauge theories that causes interactions between particles to become weaker as the energy scale increases and the corresponding length scale decreases. Quarks interact weakly at high energies, allowing perturbative calculations.”

**Sources:**

- D. J. Gross and F. Wilczek, Ultraviolet Behavior of Non-Abelian Gauge Theories, Phys. Rev. Lett. 30 (1973), 1343–1346

### The BCS Cooper-pair condensate opens a superconducting gap for any attraction

**Remember:** Taking \|BCS⟩ = ∏<sub>k</sub>(u<sub>k</sub> + v<sub>k</sub> c†<sub>k↑</sub> c†<sub>−k↓</sub>)\|0⟩ yields a gap Δ \~ ω<sub>D</sub> e<sup>−1/(N(0)V)</sup> for any weak attraction.

*Makes the theorem clean to state or prove.* Rank \#2355. MSC 81V70 (Many-body theory; quantum Hall effect), 82D55. arXiv cond-mat.supr-con, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Bardeen–Cooper–Schrieffer (BCS) variational ground state \|Ψ<sub>BCS</sub>⟩ = ∏<sub>k</sub> (u<sub>k</sub> + v<sub>k</sub> c†<sub>k↑</sub> c†<sub>−k↓</sub>) \|0⟩ is a coherent product over time-reversed momentum–spin electron pairs (Cooper pairs) with \|u<sub>k</sub>\|² + \|v<sub>k</sub>\|² = 1.

**Problem.** Minimizing the reduced pairing Hamiltonian energy produces a nonzero excitation gap Δ &gt; 0 for arbitrarily weak attractive coupling V &gt; 0, with universal ratio 2Δ(0)/(k<sub>B</sub> T<sub>c</sub>) ≈ 3.53, Meissner flux expulsion, and zero electrical resistance.

**How the definition helps.** Allowing indefinite particle number in a coherent product state turns the four-fermion pairing term into a factorizable mean-field expectation ⟨c<sub>−k↓</sub> c<sub>k↑</sub>⟩, whose logarithmic integral over the Fermi surface guarantees a nontrivial gap solution for any V &gt; 0 (our own). Extending BCS to strong coupling uses Eliashberg theory.

**Wikipedia:** [BCS theory](https://en.wikipedia.org/wiki/BCS_theory). It says: “The theory describes superconductivity as a microscopic effect caused by a condensation of pairs of electrons known as Cooper pairs. The theory predicts many properties of superconductors such as the energy gap, the isotope effect, and the Meissner effect.”

**Sources:**

- J. Bardeen, L. N. Cooper, and J. R. Schrieffer, Theory of Superconductivity, Phys. Rev. 108 (1957), 1175–1204

### Complex Lorentz invariance forces CPT symmetry and equal particle–antiparticle masses

**Remember:** Analytically continuing SO⁺(1,3) to SO(4, ℂ) connects the identity to spacetime reflection −I, making CPT exact in local QFT.

*True by definition.* Rank \#1822. MSC 81V25 (Other elementary particle theory in quantum theory), 81T05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** CPT symmetry is the combined antiunitary transformation of charge conjugation (C), spatial parity (P), and time reversal (T) acting on a Lorentz-invariant local quantum field theory with positive-energy spectrum.

**Problem.** Every local, Lorentz-invariant QFT with a Hermitian Hamiltonian is strictly CPT invariant, forcing every particle and its antiparticle to have identical mass, lifetime, and opposite electric charge and magnetic moment.

**How the definition helps.** In complexified Lorentz group SO(4, ℂ), total spacetime inversion x → −x lies in the connected component of the identity, so Wightman analyticity plus locality analytically continues Lorentz invariance directly into CPT invariance (our own). Proving the Bargmann–Hall–Wightman analytic continuation carries the technical work.

**Wikipedia:** [CPT symmetry](https://en.wikipedia.org/wiki/CPT_symmetry). It says: “The CPT theorem says that CPT symmetry holds for all physical phenomena, or more precisely, that any Lorentz invariant local quantum field theory with a Hermitian Hamiltonian must have CPT symmetry.”

**Sources:**

- R. Jost, Eine Bemerkung zum CPT Theorem, Helv. Phys. Acta 30 (1957), 409–416

### Chiral SU(2)<sub>L</sub> × U(1)<sub>Y</sub> assignments unify weak and EM forces and fix m<sub>W</sub>/m<sub>Z</sub>

**Remember:** Putting left fermions in SU(2)<sub>L</sub> doublets and right fermions in singlets yields parity violation and m<sub>W</sub> = m<sub>Z</sub> cos θ<sub>W</sub>.

*Makes the theorem clean to state or prove.* Rank \#2993. MSC 81V15 (Weak interaction in quantum theory), 81T13. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Glashow–Weinberg–Salam electroweak theory gauges SU(2)<sub>L</sub> × U(1)<sub>Y</sub> with left-handed fermions in weak-isospin doublets and right-handed fermions in singlets, broken to U(1)<sub>EM</sub> by a complex Higgs doublet.

**Problem.** The gauge boson mass matrix automatically leaves one massless photon orthogonal to the massive Z⁰ boson, predicts the tree-level mass ratio m<sub>W</sub> = m<sub>Z</sub> cos θ<sub>W</sub>, and enforces purely left-handed V − A charged weak currents.

**How the definition helps.** Evaluating \|D\_μ Φ\|² on the Higgs vacuum (0, v/√2) yields a rank-1 neutral mass matrix in (W<sub>3</sub>, B) space whose null vector is the photon A\_μ and whose nonzero eigenvalue is m<sub>Z</sub> = m<sub>W</sub> / cos θ<sub>W</sub> directly (our own). Verifying anomaly cancellation between quarks and leptons requires summing Y³ across each generation.

**Wikipedia:** [Electroweak interaction](https://en.wikipedia.org/wiki/Electroweak_interaction). It says: “In particle physics, the electroweak interaction or electroweak force is the unified description of two of the fundamental interactions of nature: electromagnetism (electromagnetic interaction), and the weak interaction.”

**Sources:**

- S. Weinberg, A Model of Leptons, Phys. Rev. Lett. 19 (1967), 1264–1266

### Laughlin's holomorphic Jastrow ansatz yields fractionally charged Hall quasiparticles

**Remember:** Writing Ψ<sub>m</sub> = ∏(z<sub>i</sub> − z<sub>j</sub>)<sup>m</sup> e<sup>−∑\|z<sub>k</sub>\|²/4ℓ²</sup> forces odd-m antisymmetry and maps \|Ψ<sub>m</sub>\|² to a plasma with e/m charges.

*Makes the theorem clean to state or prove.* Rank \#5525. MSC 81V70 (Many-body theory; quantum Hall effect), 81V27. arXiv cond-mat.mes-hall, cond-mat.str-el. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For odd integer m, the Laughlin wavefunction Ψ<sub>m</sub>(z<sub>1</sub>, …, z<sub>N</sub>) = ∏<sub>i&lt;j</sub> (z<sub>i</sub> − z<sub>j</sub>)<sup>m</sup> exp(−∑<sub>k</sub> \|z<sub>k</sub>\|² / (4ℓ<sub>B</sub>²)) is a lowest-Landau-level trial ground state at filling fraction ν = 1/m.

**Problem.** Ψ<sub>m</sub> is the exact zero-energy ground state for short-range Haldane pseudopotentials, exhibits an incompressibility gap, and piercing one flux quantum ∏<sub>i</sub> (z<sub>i</sub> − z<sub>0</sub>) creates a quasihole carrying exact fractional charge e/m and fractional exchange statistics.

**How the definition helps.** Interpreting \|Ψ<sub>m</sub>\|² = exp(−β U<sub>plasma</sub>) as a classical 2D one-component plasma of charge-m particles makes charge neutrality fix the uniform density at ν = 1/m and forces the screening cloud around a unit vortex z<sub>0</sub> to carry exactly −1/m of an electron immediately (our own). Rigorously proving the spectral gap for Coulomb repulsion remains open.

**Wikipedia:** [Laughlin wavefunction](https://en.wikipedia.org/wiki/Laughlin_wavefunction). It says: “It was constructed to explain the observation of the ν=1/3 fractional quantum Hall effect (FQHE), and predicted the existence of additional ν=1/n states as well as quasiparticle excitations with fractional electric charge e/n, both of which were later experimentally observed.”

**Sources:**

- R. B. Laughlin, Anomalous Quantum Hall Effect: An Incompressible Quantum Fluid with Fractionally Charged Excitations, Phys. Rev. Lett. 50 (1983), 1395–1398

### Defining black hole entropy by horizon area unifies relativity with thermodynamics

**Remember:** Identifying horizon entropy S = k<sub>B</sub> A/(4ℓ<sub>P</sub>²) and temperature T = ℏκ/(2πk<sub>B</sub>) turns black hole mechanics into thermodynamics.

*True by definition.* Rank \#3026. MSC 81V17 (Gravitational interaction in quantum theory), 83C57. arXiv gr-qc, hep-th. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Black hole thermodynamics identifies the entropy of an event horizon of area A as S<sub>BH</sub> = k<sub>B</sub> c³ A / (4 G ℏ) and its temperature as T<sub>H</sub> = ℏκ / (2π k<sub>B</sub> c) in terms of the horizon surface gravity κ.

**Problem.** The classical laws of black hole mechanics — constant surface gravity, dM = (κ/8πG) dA + Ω dJ + Φ dQ, and Hawking's area monotonicity dA ≥ 0 — become exact physical laws of thermodynamics, inspiring the holographic principle.

**How the definition helps.** Setting S ∝ A and T ∝ κ translates the geometric Smarr and first-variation identities of Einstein's equations straight into dE = T dS + work, with Hawking's quantum temperature fixing the exact factor 1/4 (our own). Accounting microscopically for the exp(S<sub>BH</sub>) microstates moves into string theory and quantum gravity.

**Wikipedia:** [Black hole thermodynamics](https://en.wikipedia.org/wiki/Black_hole_thermodynamics). It says: “In physics, black hole thermodynamics is a set of physical relationships between the properties of black holes that stands in direct relationship to classical laws of thermodynamics. The equivalence is developed by replacing entropy with black hole horizon area and replacing temperature with black hole horizon surface gravity.”

**Sources:**

- J. D. Bekenstein, Black Holes and Entropy, Phys. Rev. D 7 (1973), 2333–2346

### The first Chern number quantizes integer quantum Hall conductance

**Remember:** Integrating Berry curvature over the Brillouin torus expresses Hall conductance as (e²/h) times an integer.

*Makes the theorem clean to state or prove.* Rank \#3598. MSC 81V70 (Many-body theory; quantum Hall effect), 81Q70. arXiv cond-mat.mes-hall, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an occupied gapped Bloch band over the 2D Brillouin torus T², the first Chern number is C = (1/2π) ∫<sub>T²</sub> Ω(k) d²k, where Ω is the Berry curvature 2-form of the eigenbundle.

**Problem.** In the TKNN formula, the Hall conductance σ<sub>xy</sub> = (e²/h) ∑ C<sub>n</sub> is quantized to exact integer multiples of e²/h, stable against smooth perturbations that keep the spectral gap open.

**How the definition helps.** Because the Chern number is the integer topological degree of a complex line bundle over the closed torus T², it cannot change continuously as long as the gap stays open (our own). Linking Kubo's linear-response formula to Berry curvature supplies the bridge from physics to topology.

**Wikipedia:** [Quantum Hall effect](https://en.wikipedia.org/wiki/Quantum_Hall_effect). It says: “The integers that appear in the Hall effect are examples of topological quantum numbers. They are known in mathematics as the first Chern numbers and are closely related to Berry's phase.”

**Sources:**

- D. J. Thouless, M. Kohmoto, M. P. Nightingale, and M. den Nijs, Quantized Hall Conductance in a Two-Dimensional Periodic Potential, Phys. Rev. Lett. 49 (1982), 405–408

### The Ward–Takahashi identity forces Z<sub>1</sub> = Z<sub>2</sub> and protects charge universality

**Remember:** Encoding U(1) current conservation into Green's functions gives k\_μ Γ<sup>μ</sup> = S⁻¹(p+k) − S⁻¹(p), forcing Z<sub>1</sub> = Z<sub>2</sub> to all orders.

*True by definition.* Rank \#4871. MSC 81V10 (Electromagnetic interaction; quantum electrodynamics), 81T15. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Ward–Takahashi identity is the exact quantum relation k\_μ Γ<sup>μ</sup>(p + k, p) = S⁻¹(p + k) − S⁻¹(p) expressing U(1) gauge current conservation at the level of renormalized QED correlation functions.

**Problem.** The electron vertex renormalization Z<sub>1</sub> equals its wave-function renormalization Z<sub>2</sub> to all orders in perturbation theory, guaranteeing that electric charge renormalization depends solely on the photon vacuum polarization Z<sub>3</sub> and stays universal across all species.

**How the definition helps.** Differentiating the identity as k → 0 gives Γ<sup>μ</sup>(p, p) = ∂S⁻¹(p)/∂p\_μ immediately, so the multiplicative counterterms of vertex and inverse propagator cancel identically in Z<sub>1</sub>⁻¹ Z<sub>2</sub> = 1 (our own). Preserving the identity during regularization requires gauge-invariant regulators such as dimensional regularization.

**Wikipedia:** [Ward–Takahashi identity](https://en.wikipedia.org/wiki/Ward%E2%80%93Takahashi_identity). It says: “The Ward–Takahashi identity of quantum electrodynamics (QED) was originally used by John Clive Ward and Yasushi Takahashi to relate the wave function renormalization of the electron to its vertex renormalization factor, guaranteeing the cancellation of the ultraviolet divergence to all orders of perturbation theory.”

**Sources:**

- J. C. Ward, An Identity in Quantum Electrodynamics, Phys. Rev. 78 (1950), 182

### Lieb–Thirring inequalities bound kinetic energy and prove stability of matter

**Remember:** Bounding ∑ \|E<sub>j</sub>\| by L ∫ V\_−<sup>5/2</sup> dualizes directly into the Thomas–Fermi kinetic lower bound T ≥ K ∫ ρ<sup>5/3</sup> for fermions.

*Makes the theorem clean to state or prove.* Rank \#5068. MSC 81V45 (Atomic physics), 81V70, 81Q10. arXiv math-ph, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lieb–Thirring inequality bounds the sum of γ-th powers of the negative eigenvalues of a d-dimensional Schrödinger operator −Δ + V by ∑ \|E<sub>j</sub>\|<sup>γ</sup> ≤ L<sub>γ,d</sub> ∫ V\_−(x)<sup>γ + d/2</sup> dx.

**Problem.** For γ = 1 in d = 3, Legendre duality immediately turns the eigenvalue bound into a universal fermionic kinetic-energy lower bound T\_Ψ ≥ K ∫ ρ\_Ψ(x)<sup>5/3</sup> dx, giving a short proof of the Dyson–Lenard stability of matter E<sub>0</sub> ≥ −C(N + K).

**How the definition helps.** Minimizing T\_Ψ − ∫ V ρ\_Ψ over antisymmetric N-fermion states equals the sum of the N lowest eigenvalues of −Δ − V; applying Lieb–Thirring and optimizing over V ≥ 0 yields ∫ ρ<sup>5/3</sup> in two lines, reducing stability of matter to the classical Teller no-binding theorem (our own). Proving the optimal constant L<sub>γ,d</sub> remains open in d = 3.

**Wikipedia:** [Lieb–Thirring inequality](https://en.wikipedia.org/wiki/Lieb%E2%80%93Thirring_inequality). It says: “In mathematics and physics, Lieb–Thirring inequalities provide an upper bound on the sums of powers of the negative eigenvalues of a Schrödinger operator in terms of integrals of the potential. The inequalities are useful in studies of quantum mechanics and differential equations and imply, as a corollary, a lower bound on the kinetic energy of N quantum mechanical particles that plays an important role in the proof of stability of matter.”

**Sources:**

- E. H. Lieb and W. E. Thirring, Bound for the Kinetic Energy of Fermions which Proves the Stability of Matter, Phys. Rev. Lett. 35 (1975), 687–689

### Color-singlet confinement restricts observable hadrons to mesons and baryons

**Remember:** Requiring asymptotic QCD states to be SU(3)<sub>c</sub> color singlets forbids free quarks and selects q q̄ mesons and qqq baryons.

*Rules out counterexamples.* Rank \#4648. MSC 81V05 (Strong interaction, including quantum chromodynamics), 81T13. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Color confinement in quantum chromodynamics (QCD) posits that every finite-energy asymptotic physical state transforms in the trivial (color-singlet) representation of the local SU(3)<sub>c</sub> color gauge group.

**Problem.** Isolated quarks (in the fundamental 3) and gluons (in the adjoint 8) cannot appear as free asymptotic particles; the simplest allowed color-singlet composites are quark–antiquark mesons (3 ⊗ 3̄ ⊃ 1) and three-quark baryons (3 ⊗ 3 ⊗ 3 ⊃ 1).

**How the definition helps.** Tensor-product decomposition of SU(3) representations immediately tells which quark combinations contain a singlet invariant (δ<sub>i</sub><sup>j</sup> or ε<sub>ijk</sub>), explaining hadron quantum numbers algebraically (our own). Proving dynamically that the QCD vacuum enforces an area-law confining potential remains a major open problem.

**Wikipedia:** [Color confinement](https://en.wikipedia.org/wiki/Color_confinement). It says: “In quantum chromodynamics (QCD), color confinement or infrared slavery, is the phenomenon that color-charged particles (such as quarks and gluons) cannot be isolated, and therefore cannot be directly observed in normal conditions”

**Sources:**

- H. Fritzsch, M. Gell-Mann, and H. Leutwyler, Advantages of the color octet gluon picture, Phys. Lett. B 47 (1973), 365–368

### A 3×3 unitary CKM matrix leaves one irreducible phase explaining CP violation

**Remember:** Modding 2N − 1 quark phases out of an N×N unitary matrix leaves (N−1)(N−2)/2 CP phases: 0 for N=2, 1 for N=3.

*True by definition.* Rank \#5534. MSC 81V15 (Weak interaction in quantum theory), 81V25. arXiv hep-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Cabibbo–Kobayashi–Maskawa (CKM) matrix is the N×N unitary matrix V = U<sub>u</sub>† U<sub>d</sub> measuring the basis mismatch between the mass eigenstates and weak-interaction eigenstates of N quark generations.

**Problem.** Because rephasing 2N quark fields removes only 2N − 1 relative phases from V ∈ U(N), two generations allow only a real rotation (no CP violation), whereas three generations leave exactly one irreducible complex phase driving weak CP violation.

**How the definition helps.** Simple parameter counting gives N² − N(N−1)/2 − (2N−1) = (N−1)(N−2)/2 physical phases immediately, explaining Kobayashi and Maskawa's 1973 prediction of a third quark family (our own). Measuring all CKM elements and verifying unitarity triangle closure requires precision meson-decay experiments.

**Wikipedia:** [Cabibbo–Kobayashi–Maskawa matrix](https://en.wikipedia.org/wiki/Cabibbo%E2%80%93Kobayashi%E2%80%93Maskawa_matrix). It says: “In the Standard Model of particle physics, the Cabibbo–Kobayashi–Maskawa matrix, CKM matrix, quark mixing matrix, or KM matrix is a unitary matrix that contains information on the strength of the flavour-changing weak interaction. Technically, it specifies the mismatch of quantum states of quarks when they propagate freely and when they take part in the weak interactions.”

**Sources:**

- M. Kobayashi and T. Maskawa, CP-Violation in the Renormalizable Theory of Weak Interaction, Prog. Theor. Phys. 49 (1973), 652–657

### A nonzero quark condensate explains light pions via chiral symmetry breaking

**Remember:** A nonzero condensate ⟨q̄q⟩ breaks SU(2)<sub>L</sub> × SU(2)<sub>R</sub> → SU(2)<sub>V</sub>, identifying pions as light pseudo-Goldstone bosons.

*Makes the theorem clean to state or prove.* Rank \#7587. MSC 81V05 (Strong interaction, including quantum chromodynamics), 81R40. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spontaneous chiral symmetry breaking in QCD occurs when the strong vacuum acquires a nonzero scalar quark condensate ⟨0\|q̄<sub>L</sub> q<sub>R</sub> + q̄<sub>R</sub> q<sub>L</sub>\|0⟩ ≠ 0, breaking approximate SU(N<sub>f</sub>)<sub>L</sub> × SU(N<sub>f</sub>)<sub>R</sub> flavor symmetry down to its diagonal vector subgroup SU(N<sub>f</sub>)<sub>V</sub>.

**Problem.** Three pions emerge as nearly massless pseudo-Goldstone bosons obeying the Gell-Mann–Oakes–Renner relation f\_π² m\_π² = −(m<sub>u</sub> + m<sub>d</sub>)⟨q̄q⟩, while constituent nucleons acquire most of their \~1 GeV mass dynamically.

**How the definition helps.** Because the axial charges fail to annihilate a vacuum with ⟨q̄q⟩ ≠ 0, Goldstone's theorem guarantees light pseudoscalar modes whose squared mass vanishes linearly with bare quark masses m<sub>q</sub> (our own). Demonstrating dynamically why the QCD vacuum condenses relies on lattice QCD or Nambu–Jona-Lasinio models.

**Wikipedia:** [Chiral symmetry breaking](https://en.wikipedia.org/wiki/Chiral_symmetry_breaking). It says: “In particle physics, chiral symmetry breaking generally refers to the dynamical spontaneous breaking of a chiral symmetry associated with massless fermions. This is usually associated with a gauge theory such as quantum chromodynamics, the quantum field theory of the strong interaction”

**Sources:**

- Y. Nambu and G. Jona-Lasinio, Dynamical Model of Elementary Particles Based on an Analogy with Superconductivity I, Phys. Rev. 122 (1961), 345–358

### SU(3) flavor multiplets predict the Gell-Mann–Okubo mass formula and the Ω⁻

**Remember:** Grouping hadrons in SU(3) octets and decuplets with octet mass breaking predicts equal spacing and the Ω⁻ baryon.

*Makes the theorem clean to state or prove.* Rank \#6725. MSC 81V25 (Other elementary particle theory in quantum theory), 81R05. arXiv hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Gell-Mann and Ne'eman's eightfold way classifies light mesons and baryons into irreducible representations (octets 8 and decuplets 10) of approximate SU(3) flavor symmetry, with symmetry breaking transforming as the hypercharge component of an octet.

**Problem.** First-order perturbation theory yields the Gell-Mann–Okubo mass relation — equal mass spacing across the baryon decuplet — which accurately predicted the mass and strangeness of the previously unseen Ω⁻ baryon.

**How the definition helps.** By the SU(3) Wigner–Eckart theorem, an octet mass-breaking perturbation has at most two reduced matrix elements on the octet and one on the decuplet, forcing linear equal-spacing mass rules algebraically (our own). Explaining why only 1, 8, and 10 appear led directly to the quark model.

**Wikipedia:** [Eightfold way (physics)](https://en.wikipedia.org/wiki/Eightfold_way_%28physics%29). It says: “In physics, the eightfold way is an organizational scheme for a class of subatomic particles known as hadrons that led to the development of the quark model.”

**Sources:**

- M. Gell-Mann, Symmetries of Baryons and Mesons, Phys. Rev. 125 (1962), 1067–1084

### Braid group statistics allow arbitrary exchange phases in 2D

**Remember:** Defining exchange statistics as characters of planar braid loops B<sub>N</sub> permits any phase e<sup>iθ</sup>, unlike S<sub>N</sub> in 3D.

*Makes the theorem clean to state or prove.* Rank \#7212. MSC 81V27 (Anyons). arXiv quant-ph, hep-th. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A braid is a motion of indistinguishable particles in the plane, up to deformation without collisions and with fixed endpoints. A scalar exchange rule gives each braid a unit complex number and multiplies these numbers when motions follow one another. Unlike a permutation, a braid remembers the direction of each exchange, so an exchange done twice is not undone.

**Problem.** For two or more particles in the plane, every unit complex number gives a consistent scalar exchange phase. A phase descends to a permutation rule only if it is +1 or −1.

**How the definition helps.** A double exchange is not the trivial braid, so the phase z of one basic counterclockwise exchange is free (our own construction). Both sides of every braid relation get the same phase, and the configuration-space braid group theorem identifies these rules with planar exchange rules. A permutation exchange squares to the identity, so descent requires z² = 1.

**nLab:** [braid group statistics](https://ncatlab.org/nlab/show/braid+group+statistics). It says: “which allows one to regard any linear representation of the symmetric group also as a particular braid group representation.”

**Sources:**

- [Frank Wilczek, Quantum Mechanics of Fractional-Spin Particles (1982)](https://doi.org/10.1103/PhysRevLett.49.957)

### Flux-attached composite fermions turn fractional Hall states into integer levels

**Remember:** Attaching 2p magnetic flux quanta to each 2D electron cancels part of B, turning ν = n/(2pn ± 1) FQHE into integer QHE.

*Makes the theorem clean to state or prove.* Rank \#8119. MSC 81V27 (Anyons), 81V70. arXiv cond-mat.mes-hall, cond-mat.str-el. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A composite fermion is a 2D electron bound to an even number 2p of magnetic flux quanta (quantum vortices) via a singular Chern–Simons gauge transformation, preserving fermionic exchange statistics.

**Problem.** In mean-field theory, the attached flux partially cancels the external magnetic field to an effective field B\* = B − 2p φ<sub>0</sub> ρ, immediately explaining the entire Jain hierarchy of fractional quantum Hall plateaus ν = n/(2pn ± 1) as integer Landau fillings n of composite fermions.

**How the definition helps.** Because attaching 2p flux quanta adds an even multiple of π to every exchange phase, the composite particles remain fermions seeing reduced field B\*, converting strongly correlated fractional fillings into gapped integer Landau levels directly (our own). Accounting for gauge fluctuations beyond mean-field uses Chern–Simons RPA.

**Wikipedia:** [Composite fermion](https://en.wikipedia.org/wiki/Composite_fermion). It says: “Composite fermions are electrons dressed with an even number of quantum vortices, often pictured as electrons dressed with an even number of magnetic flux quanta. An important prediction is fractional quantum Hall effect (FQHE) of electrons at ν=n/(2pn±1), known as the Jain sequences, which represent the integer quantum Hall effect of composite fermions.”

**Sources:**

- J. K. Jain, Composite-fermion approach for the fractional quantum Hall effect, Phys. Rev. Lett. 63 (1989), 199–202

### Embedding the Standard Model in SU(5) quantizes electric charge by tracelessness

**Remember:** Putting SU(3)×SU(2)×U(1) inside simple SU(5) makes the electric charge generator traceless, forcing 3 Q<sub>d</sub> + Q<sub>e</sub> = 0.

*True by definition.* Rank \#7690. MSC 81V22 (Unified quantum theories), 81R05. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Georgi–Glashow model embeds the Standard Model gauge group SU(3)×SU(2)×U(1) into the simple Lie group SU(5), assembling each fermion generation into the reducible representation 5̄ ⊕ 10.

**Problem.** Because every generator of SU(5) is traceless on every representation, the electric charges of quarks and leptons in the 5̄ multiplet (d̄<sub>r</sub>, d̄<sub>g</sub>, d̄<sub>b</sub>, e⁻, ν<sub>e</sub>) must satisfy 3(−Q<sub>d</sub>) + Q<sub>e</sub> = 0, deriving Q<sub>d</sub> = −1/3 and charge quantization immediately.

**How the definition helps.** Taking the trace of Q = T<sub>3</sub> + Y over the 5̄ representation gives 0 directly from su(5) tracelessness, tying quark fractional charges to the three colors (our own). Predicting the unification scale and proton decay lifetime moves into two-loop RG running.

**Wikipedia:** [Georgi–Glashow model](https://en.wikipedia.org/wiki/Georgi%E2%80%93Glashow_model). It says: “In this model, the Standard Model gauge groups SU(3) × SU(2) × U(1) are combined into a single simple gauge group SU(5). Since the Georgi–Glashow model combines leptons and quarks into single irreducible representations, there exist interactions which do not conserve baryon number”

**Sources:**

- H. Georgi and S. L. Glashow, Unity of All Elementary-Particle Forces, Phys. Rev. Lett. 32 (1974), 438–441

### The Thomas–Fermi density functional captures exact Z<sup>7/3</sup> heavy-atom binding energy

**Remember:** Approximating kinetic energy by ∫ c<sub>TF</sub> ρ<sup>5/3</sup> gives a convex functional yielding exact Z<sup>7/3</sup> energy as Z → ∞.

*Makes the theorem clean to state or prove.* Rank \#7931. MSC 81V45 (Atomic physics), 81V70. arXiv math-ph, physics.atom-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Thomas–Fermi functional expresses the ground-state energy of an atom of nuclear charge Z solely in terms of its electron density ρ(r) ≥ 0 as E<sub>TF</sub>\[ρ\] = c<sub>TF</sub> ∫ ρ<sup>5/3</sup> − Z ∫ ρ/\|r\| + ½ ∬ ρ(r)ρ(r′)/\|r − r′\|.

**Problem.** E<sub>TF</sub>\[ρ\] is strictly convex with a unique minimizer scaling cleanly in Z, and the Lieb–Simon theorem proves E<sub>QM</sub>(Z)/E<sub>TF</sub>(Z) → 1 as Z → ∞, capturing the exact leading −c Z<sup>7/3</sup> atomic binding energy.

**How the definition helps.** Replacing the 3N-dimensional wavefunction by a single 3D density ρ makes the variational functional strictly convex and scale-homogeneous, reducing heavy-atom scaling to one universal ODE (our own). Proving asymptotic exactness against the true quantum Hamiltonian was the Lieb–Simon theorem.

**Wikipedia:** [Thomas–Fermi model](https://en.wikipedia.org/wiki/Thomas%E2%80%93Fermi_model). It says: “It stands separate from wave function theory as being formulated in terms of the electronic density alone and as such is viewed as a precursor to modern density functional theory. The Thomas–Fermi model is correct only in the limit of an infinite nuclear charge.”

**Sources:**

- E. H. Lieb and B. Simon, The Thomas–Fermi theory of atoms, molecules and solids, Adv. Math. 23 (1977), 22–116

### Transverse vacuum polarization keeps photons massless while screening electric charge

**Remember:** Gauge transversality q\_μ Π<sup>μν</sup> = 0 factors out (q²g<sup>μν</sup> − q<sup>μq^ν</sup>)Π(q²), protecting m\_γ = 0 and yielding running α(q²).

*True by definition.* Rank \#7109. MSC 81V10 (Electromagnetic interaction; quantum electrodynamics), 81T15. arXiv hep-th, hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In QED, vacuum polarization is the 1PI photon self-energy tensor Π<sup>μν</sup>(q) arising from virtual charged particle–antiparticle loops, constrained by the Ward identity to the transverse form Π<sup>μν</sup>(q) = (q² g<sup>μν</sup> − q<sup>μ</sup> q<sup>ν</sup>) Π(q²).

**Problem.** Unless Π(q²) itself has a pole at q² = 0, the dressed photon propagator keeps its exact pole at q² = 0 (strictly zero photon mass), while Π(q²) produces dielectric charge screening, the Uehling Lamb-shift correction, and running fine-structure constant α(q²).

**How the definition helps.** Factoring out q² g<sup>μν</sup> − q<sup>μ</sup> q<sup>ν</sup> lets the geometric Dyson series resum cleanly into (q²(1 − Π(q²)))⁻¹, shifting the residue without shifting the massless pole (our own). Evaluating Π(q²) explicitly gives the logarithmic QED Landau pole.

**Wikipedia:** [Vacuum polarization](https://en.wikipedia.org/wiki/Vacuum_polarization). It says: “In quantum field theory, and specifically quantum electrodynamics, vacuum polarization describes a process in which a background electromagnetic field produces virtual electron–positron pairs that change the distribution of charges and currents that generated the original electromagnetic field. It is also sometimes referred to as the self-energy of the gauge boson (photon).”

**Sources:**

- E. A. Uehling, Polarization Effects in the Positron Theory, Phys. Rev. 48 (1935), 55–63

### One 16-dimensional Spin(10) spinor unifies a generation and cancels anomalies

**Remember:** Packing all 15 Standard Model chiral fermions plus ν<sub>R</sub> into one Spin(10) 16-spinor cancels all gauge anomalies.

*True by definition.* Rank \#9765. MSC 81V22 (Unified quantum theories), 81T50. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** SO(10) grand unification embeds the Standard Model gauge group into Spin(10) and places all 15 Weyl fermions of one generation plus a right-handed neutrino into a single irreducible 16-dimensional chiral spinor representation.

**Problem.** All perturbative gauge anomalies of the Standard Model vanish automatically because Spin(10) is anomaly-free (no totally symmetric cubic invariant d<sub>abc</sub>), and a right-handed neutrino for the seesaw mechanism is required by representation theory.

**How the definition helps.** Under SU(5) ⊂ Spin(10), the 16 splits cleanly as 10 ⊕ 5̄ ⊕ 1, while the absence of a cubic Casimir in so(10) guarantees Tr({T<sup>a</sup>, T<sup>b}</sup> T<sup>c</sup>) = 0 on the nose without accidental cancellations (our own). Breaking Spin(10) realistically to the Standard Model requires intricate Higgs representations.

**Wikipedia:** [SO(10)](https://en.wikipedia.org/wiki/SO%2810%29). It says: “In particle physics, SO(10) refers to a Grand Unified Theory (GUT) based on the spin group Spin(10). SO(10) subsumes the 1974 Georgi–Glashow and Pati–Salam models, and unifies all fermions in a generation into a single field.”

**Sources:**

- H. Fritzsch and P. Minkowski, Unified interactions of leptons and hadrons, Ann. Phys. 93 (1975), 193–266

### Quark mixing unitarity cancels flavor-changing neutral currents via GIM

**Remember:** Unitarity V†V = I kills tree-level flavor-changing neutral currents and suppresses ΔS = 2 loops by Δm²/m<sub>W</sub>².

*True by definition.* Rank \#9531. MSC 81V15 (Weak interaction in quantum theory). arXiv hep-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the Glashow–Iliopoulos–Maiani (GIM) mechanism, down-type and up-type quarks form complete SU(2)<sub>L</sub> weak doublets rotated into mass eigenstates by a unitary mixing matrix V satisfying V†V = I.

**Problem.** Tree-level Z⁰ couplings remain strictly flavor-diagonal, and one-loop flavor-changing neutral transitions such as K⁰–K̄⁰ mixing cancel identically for degenerate quark masses, predicting a light charm quark to suppress ΔS = 2 decays.

**How the definition helps.** Rotating the neutral current d̄<sub>L</sub> γ<sup>μ</sup> d<sub>L</sub> into the mass basis inserts V†V = I on the nose, killing off-diagonal tree couplings, while mass-independent pieces of box loops vanish by ∑i V{id}\* V<sub>is</sub> = 0 (our own). Evaluating the exact mass-dependent loop suppression yields the charm mass bound.

**Wikipedia:** [GIM mechanism](https://en.wikipedia.org/wiki/GIM_mechanism). It says: “In particle physics, the Glashow–Iliopoulos–Maiani (GIM) mechanism is the mechanism through which flavour-changing neutral currents (FCNCs) are suppressed in loop diagrams. It also explains why weak interactions that change strangeness by 2 (ΔS = 2 transitions) are suppressed”

**Sources:**

- S. L. Glashow, J. Iliopoulos, and L. Maiani, Weak Interactions with Lepton-Hadron Symmetry, Phys. Rev. D 2 (1970), 1285–1292

### Failure of a positive Glauber–Sudarshan P-function cleanly defines nonclassical light

**Remember:** Expanding ρ = ∫ P(α)\|α⟩⟨α\| d²α makes normal-ordered counts classical averages, flagging nonclassical light when P &lt; 0.

*True by definition.* Rank \#10729. MSC 81V80 (Quantum optics), 81S30. arXiv quant-ph, physics.optics. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Glauber–Sudarshan P representation expands a quantized optical field's density operator diagonally over coherent-state projectors as ρ = ∫ P(α) \|α⟩⟨α\| d²α.

**Problem.** Every normal-ordered photodetection correlation ⟨(a†)<sup>m</sup> a<sup>n⟩</sup> reduces to the classical phase-space moment ∫ (α\*)<sup>m</sup> α<sup>n</sup> P(α) d²α, so states whose P(α) takes negative values or is more singular than a delta function are rigorously nonclassical (showing antibunching or squeezing).

**How the definition helps.** Because a\|α⟩ = α\|α⟩ acts by scalar multiplication on coherent states, taking Tr(ρ (a†)<sup>m</sup> a<sup>n</sup>) pulls (α\*)<sup>m</sup> α<sup>n</sup> straight outside the trace immediately, so any classical mixture (P ≥ 0) must obey all Cauchy–Schwarz inequalities for photon counts (our own). Reconstructing singular P-functions experimentally uses smoothed Husimi Q or Wigner tomography.

**Wikipedia:** [Glauber–Sudarshan P representation](https://en.wikipedia.org/wiki/Glauber%E2%80%93Sudarshan_P_representation). It says: “The P representation is the quasiprobability distribution in which observables are expressed in normal order. Despite many useful applications in laser theory and coherence theory, the Sudarshan–Glauber P representation has the peculiarity that it is not always positive, and is not a bona-fide probability function.”

**Sources:**

- R. J. Glauber, Coherent and Incoherent States of the Radiation Field, Phys. Rev. 131 (1963), 2766–2788

### Green's-function poles keep the Fermi surface volume invariant under interactions

**Remember:** Defining the interacting Fermi surface by Re G⁻¹(k, 0) = 0 turns total density into a topological phase winding invariant.

*Makes the theorem clean to state or prove.* Rank \#10095. MSC 81V74 (Fermionic systems in quantum theory), 81V70. arXiv cond-mat.str-el, math-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an interacting translation-invariant Fermi liquid at T = 0, the Fermi surface is defined as the momentum-space locus where the inverse zero-frequency interacting single-particle Green's function changes sign, Re G⁻¹(k, 0) = 0.

**Problem.** Luttinger's theorem proves that the k-space volume enclosed by the interacting Fermi surface equals the exact particle density (up to spin degeneracy and (2π)<sup>d</sup>), remaining strictly invariant as interactions are turned on.

**How the definition helps.** Writing density via ∂\_ω ln G(k, iω) and using the Luttinger–Ward functional Φ\[G\] makes the self-energy integral ∫ G ∂\_ω Σ dω vanish identically, leaving only the step-function winding of arg G(k, 0) across the Fermi surface (our own). Extending the proof nonperturbatively uses Oshikawa's flux-threading topological argument.

**Wikipedia:** [Luttinger's theorem](https://en.wikipedia.org/wiki/Luttinger%27s_theorem). It says: “In condensed matter physics, Luttinger's theorem is a result derived by J. M. Luttinger and J. C. Ward in 1960 that has broad implications in the field of electron transport. It arises frequently in theoretical models of correlated electrons, such as the high-temperature superconductors, and in photoemission, where a metal's Fermi surface can be directly observed.”

**Sources:**

- J. M. Luttinger, Fermi Surface and Some Simple Equilibrium Properties of a System of Interacting Fermions, Phys. Rev. 119 (1960), 1153–1163

### Matrix product states obey the 1D entanglement area law by construction

**Remember:** Contracting D×D tensors along a 1D chain caps Schmidt rank at D across every cut, bounding entanglement S ≤ ln D.

*True by definition.* Rank \#7304. MSC 81V70 (Many-body theory; quantum Hall effect), 81P40. arXiv quant-ph, cond-mat.str-el. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An open-boundary matrix product state (MPS) of bond dimension D on N spins has amplitudes ⟨s<sub>1</sub>…s<sub>N</sub>\|Ψ⟩ = A<sub>1</sub>(s<sub>1</sub>)A<sub>2</sub>(s<sub>2</sub>)⋯A<sub>N</sub>(s<sub>N</sub>), where each A<sub>i</sub>(s<sub>i</sub>) is a matrix of size at most D × D.

**Problem.** Across any bipartition of the chain into left and right blocks, the entanglement entropy of an MPS is bounded by ln D, independent of system size N.

**How the definition helps.** Splitting the matrix product at bond k writes \|Ψ⟩ as a sum over at most D virtual indices linking left vectors to right vectors, capping the Schmidt rank at D and therefore the entropy at ln D immediately (our own). Proving that gapped 1D ground states admit low-D MPS approximations is Hastings's area-law theorem.

**Wikipedia:** [Matrix product state](https://en.wikipedia.org/wiki/Matrix_product_state). It says: “The parameter D is related to the entanglement between particles. In particular, if the state is a product state, it can be described as a matrix product state with D = 1.”

**Sources:**

- M. Fannes, B. Nachtergaele, and R. F. Werner, Finitely correlated states on quantum spin chains, Comm. Math. Phys. 144 (1992), 443–490
- D. Perez-Garcia, F. Verstraete, M. M. Wolf, and J. I. Cirac, Matrix Product State Representations, Quantum Inf. Comput. 7 (2007), 401–430

### Isolating a = (g − 2)/2 turns radiative loop corrections into QED's sharpest test

**Remember:** Subtracting the Dirac tree value via a = (g − 2)/2 isolates a pure UV-finite loop series starting at Schwinger's α/(2π).

*Makes the theorem clean to state or prove.* Rank \#8339. MSC 81V60 (Mono-, di- and multipole moments (EM and other), gyromagnetic relations), 81V10. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The anomalous magnetic dipole moment a = (g − 2)/2 is the fractional shift of a spin-1/2 particle's gyromagnetic ratio away from the tree-level Dirac value g = 2, encoded by the Pauli form factor F<sub>2</sub>(0) in the electromagnetic vertex.

**Problem.** Because no renormalizable local counterterm has the Pauli tensor structure σ<sup>μν</sup> q\_ν, every loop contribution to a = (g − 2)/2 is strictly ultraviolet-finite and calculable, starting with Schwinger's exact one-loop value α/(2π) and matching experiment to 12 digits.

**How the definition helps.** Splitting the Gordon-decomposed vertex into Dirac F<sub>1</sub>(q²) and Pauli F<sub>2</sub>(q²) form factors guarantees that F<sub>2</sub>(0) requires no renormalization subtraction, turning a into a pure predictive power series in α/π (our own). Evaluating fifth-order (five-loop) Feynman integrals requires massive symbolic and numerical automation.

**Wikipedia:** [Anomalous magnetic dipole moment](https://en.wikipedia.org/wiki/Anomalous_magnetic_dipole_moment). It says: “It is usually expressed in terms of the g-factor; the Dirac equation predicts g=2. For particles such as the electron, this classical result differs from the observed value by a small fraction of a percent. The difference is the anomalous magnetic moment, denoted a and defined as a=(g−2)/2”

**Sources:**

- J. Schwinger, On Quantum-Electrodynamics and the Magnetic Moment of the Electron, Phys. Rev. 73 (1948), 416–417

### A heavy Majorana mass matrix drives light neutrino masses down via the seesaw

**Remember:** Pairing Dirac mass m<sub>D</sub> with heavy Majorana mass M<sub>R</sub> in \[\[0, m<sub>D</sub>\], \[m<sub>D</sub>, M<sub>R</sub>\]\] gives light eigenvalue −m<sub>D</sub>²/M<sub>R</sub>.

*True by definition.* Rank \#8831. MSC 81V19 (Other fundamental interactions in quantum theory), 81V15. arXiv hep-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Type-I seesaw mechanism couples left-handed active neutrinos to gauge-singlet right-handed neutrinos via a Dirac mass m<sub>D</sub> alongside a large Majorana mass M<sub>R</sub> ≫ m<sub>D</sub>, forming the 2×2 mass matrix \[\[0, m<sub>D</sub>\], \[m<sub>D</sub>, M<sub>R</sub>\]\].

**Problem.** Diagonalizing the matrix automatically produces one ultra-heavy state of mass ≈ M<sub>R</sub> and one naturally tiny light Majorana neutrino of mass m\_ν ≈ m<sub>D</sub>²/M<sub>R</sub>, explaining sub-eV neutrino masses without tiny Yukawa couplings.

**How the definition helps.** The characteristic polynomial λ² − M<sub>R</sub> λ − m<sub>D</sub>² = 0 has determinant −m<sub>D</sub>² and trace M<sub>R</sub>, so when M<sub>R</sub> ≫ m<sub>D</sub> the small eigenvalue is −m<sub>D</sub>²/M<sub>R</sub> by elementary 2×2 algebra (our own). Determining the true scale M<sub>R</sub> and testing Majorana neutrinoless double-beta decay remain experimental frontiers.

**Wikipedia:** [Seesaw mechanism](https://en.wikipedia.org/wiki/Seesaw_mechanism). It says: “The simplest version, "Type 1", extends the Standard Model by assuming two or more additional right-handed neutrino fields inert under the electroweak interaction, and the existence of a very large mass scale.”

**Sources:**

- P. Minkowski, μ → eγ at a rate of one out of 10⁹ muon decays?, Phys. Lett. B 67 (1977), 421–428

### Bogoliubov transformations diagonalize quadratic pairing Hamiltonians

**Remember:** Canonical mixing b = ua + va† keeping \[b, b†\] = 1 cancels anomalous a² terms to diagonalize pairing Hamiltonians.

*True by definition.* Rank \#11824. MSC 81V73 (Bosonic systems in quantum theory), 81V74. arXiv cond-mat.supr-con, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Bogoliubov transformation is a linear map b<sub>k</sub> = u<sub>k</sub> a<sub>k</sub> + v<sub>k</sub> a<sub>−k</sub>† mixing creation and annihilation operators while preserving canonical commutation (\|u<sub>k</sub>\|² − \|v<sub>k</sub>\|² = 1) or anticommutation (\|u<sub>k</sub>\|² + \|v<sub>k</sub>\|² = 1) relations.

**Problem.** Any stable quadratic bosonic or fermionic Hamiltonian with pairing terms a<sub>k</sub> a<sub>−k</sub> + a<sub>k</sub>† a<sub>−k</sub>† reduces to free quasiparticles ∑ E<sub>k</sub> b<sub>k</sub>† b<sub>k</sub> + const.

**How the definition helps.** Because the new operators obey the exact same canonical algebra, choosing u<sub>k</sub>, v<sub>k</sub> to zero the off-diagonal b<sub>k</sub> b<sub>−k</sub> coefficient immediately leaves a number-operator sum with an explicit quasiparticle spectrum (our own). In infinite volume, checking unitary implementability requires the Shale–Stinespring Hilbert–Schmidt condition.

**Wikipedia:** [Bogoliubov transformation](https://en.wikipedia.org/wiki/Bogoliubov_transformation). It says: “The Bogoliubov transformation is an isomorphism of either the canonical commutation relation algebra or canonical anticommutation relation algebra.”

**Sources:**

- N. N. Bogolyubov, On a new method in the theory of superconductivity, Nuovo Cimento 7 (1958), 794–805

### Peccei–Quinn symmetry promotes the QCD θ-angle to a relaxing axion field

**Remember:** Promoting the static CP-violating QCD θ parameter to a broken U(1)<sub>PQ</sub> Goldstone field lets vacuum energy relax θ<sub>eff</sub> to 0.

*Makes the theorem clean to state or prove.* Rank \#9536. MSC 81V19 (Other fundamental interactions in quantum theory), 81V05. arXiv hep-ph, hep-th. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Peccei–Quinn mechanism introduces a global chiral U(1)<sub>PQ</sub> symmetry anomalous under QCD whose spontaneous breaking yields a pseudo-Goldstone boson — the axion a(x) — shifting the effective QCD vacuum angle θ<sub>eff</sub> = θ + a/f<sub>a</sub>.

**Problem.** Because QCD instanton dynamics generate a periodic axion potential minimized strictly at θ<sub>eff</sub> = 0 (Vafa–Witten), the axion rolls dynamically to zero CP violation, solving the strong CP problem without fine-tuning.

**How the definition helps.** Making θ dynamical converts an unexplained bare constant θ &lt; 10<sup>−10</sup> into a field value selected by minimizing the positive-measure Euclidean QCD free energy, where cos(θ<sub>eff</sub>) achieves its unique minimum at θ<sub>eff</sub> = 0 (our own). Constraining the axion decay constant f<sub>a</sub> relies on astrophysics and dark-matter searches.

**Wikipedia:** [Peccei–Quinn theory](https://en.wikipedia.org/wiki/Peccei%E2%80%93Quinn_theory). It says: “The theory introduces a new anomalous symmetry to the Standard Model along with a new scalar field which spontaneously breaks the symmetry at low energies, giving rise to an axion that suppresses the problematic CP violation.”

**Sources:**

- R. D. Peccei and H. R. Quinn, CP Conservation in the Presence of Pseudoparticles, Phys. Rev. Lett. 38 (1977), 1440–1443

### Bosonic Fock spaces turn mode direct sums into tensor products

**Remember:** Occupation numbers on a union of bases split as pairs, naturally identifying Fock(H<sub>1</sub> ⊕ H<sub>2</sub>) ≅ Fock(H<sub>1</sub>) ⊗ Fock(H<sub>2</sub>).

*True by definition. Confidence: medium.* Rank \#3926. MSC 81V73 (Bosonic systems in quantum theory). arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The bosonic Fock space of a one-particle Hilbert space is the Hilbert direct sum of its symmetric tensor powers, including degree zero. For an orthonormal basis of the one-particle space, it has an orthonormal basis of occupation vectors, which record how many particles occupy each basis state.

**Problem.** The bosonic Fock space of a direct sum of two one-particle spaces is naturally unitarily isomorphic to the tensor product of their Fock spaces.

**How the definition helps.** An occupation vector for the union of two orthonormal bases is a pair of occupation vectors, one per summand (our own proof). So matching basis vectors gives a unitary onto the tensor product. Its inverse takes the normalized symmetrized product of the factors, which does not depend on the bases, so the map is natural.

**nLab:** [Fock space](https://ncatlab.org/nlab/show/Fock+space). It says: “In physics the symmetric tensor algebra on a space of quantum states of some quantum mechanical system is called its bosonic Fock space.”

**Sources:** none listed.

### Conditional min-entropy as guessing chance obeys data processing

**Remember:** Defining H<sub>min</sub>(X\|B) via best guessing probability means pulling measurements back through channels lowers it.

*True by definition. Confidence: medium.* Rank \#12836. MSC 81P17 (Quantum entropies), 81P47. arXiv quant-ph, cs.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Take a finite ensemble in which label x has probability pₓ and system B is then in state ρₓ. The conditional min-entropy Hₘᵢₙ(X\|B) = −log₂ max ∑ₓ pₓ tr(Mₓρₓ) is minus log₂ of the best chance of guessing x by measuring B. The maximum ranges over all families of positive operators Mₓ on B summing to the identity.

**Problem.** A quantum channel applied to the guessing system cannot lower the label's conditional min-entropy.

**How the definition helps.** A measurement after the channel, pulled back through the channel, is a measurement before it, so the best guess cannot improve (our own argument). The source’s theorem of König, Renner and Schaffner shows that this guessing form agrees with the matrix definition.

**Wikipedia:** [Min-entropy](https://en.wikipedia.org/wiki/Min-entropy). It says: “when using an optimal measurement strategy”

**Sources:**

- [Robert König, Renato Renner and Christian Schaffner, The Operational Meaning of Min- and Max-Entropy (2009)](https://doi.org/10.1109/TIT.2009.2025545)

### Tracking the prior makes Petz recovery functorial

**Remember:** Pairing channels with their prior and output states cancels intermediate √σ factors in Petz composition.

*Makes the theorem clean to state or prove.* Rank \#12983. MSC 81P45 (Quantum information, communication, networks (quantum-theoretic aspects)), 18A22. arXiv quant-ph, math.CT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Objects are finite-dimensional systems with a faithful prior state, and arrows from ρ to σ are quantum channels Φ with Φ(ρ) = σ. A retrodiction functor gives each arrow a reverse arrow from σ to ρ, preserving identities and reversing composition.

**Problem.** The Petz recovery map of an arrow Φ from ρ to σ is X ↦ √ρ Φ\*(σ<sup>(−1/2)</sup>Xσ<sup>(−1/2)</sup>)√ρ, with Φ\* the adjoint of Φ. It defines a retrodiction functor, but averaged rotated Petz maps, including the universal recovery map, do not respect composition.

**How the definition helps.** Each arrow carries its states, so the middle state σ is both the first channel’s output and the second channel’s prior. In our own explanation, the Petz recovery maps then compose correctly, because the square roots of σ cancel. The paper’s functoriality result verifies this and shows that averaged rotated Petz maps can violate composition.

**Paper or page:** [Axioms for retrodiction: achieving time-reversal symmetry with a prior](https://arxiv.org/abs/2210.13531v2). It says: “such works defined time-reversal symmetry on the category of quantum channels alone, whereas we define it on the category of quantum channels and quantum states.”

**Sources:**

- [Arthur J. Parzygnat, Francesco Buscemi, Axioms for retrodiction: achieving time-reversal symmetry with a prior, arXiv:2210.13531v2 (2023), Quantum 7, 1013 (2023)](https://arxiv.org/abs/2210.13531v2)

### Kochen–Specker says the spectral presheaf has no global elements

**Remember:** Mapping commutative subalgebras to their characters recasts noncontextual valuations as global sections—none exist.

*Makes the theorem clean to state or prove.* Rank \#12769. MSC 81P10 (Logical foundations of quantum mechanics; quantum logic (quantum-theoretic aspects)), 18B25, 46L05. arXiv quant-ph, math.OA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The spectral presheaf of B(H) gives each unital commutative von Neumann subalgebra V its characters, the nonzero multiplicative linear maps V → ℂ. It restricts characters along inclusions, and a global element chooses one character on every V so that the choices agree under restriction.

**Problem.** For a Hilbert space H of dimension greater than 2, the spectral presheaf of B(H) has no global elements. This is the Kochen–Specker theorem: no assignment of values to all observables keeps the functional relations between commuting observables.

**How the definition helps.** A character assigns each observable in V a value and respects sums and products, so a global element is exactly a value assignment that respects commuting relations. This is a reformulation, and the combinatorial Kochen–Specker argument is still needed to prove that none exists.

**nLab:** [Kochen-Specker theorem](https://ncatlab.org/nlab/show/Kochen-Specker+theorem), [Bohr topos](https://ncatlab.org/nlab/show/Bohr+topos). It says: “it was observed that the Kochen-Specker theorem is equivalent to the statement that the spectral presheaf has no global elements”

**Sources:**

- [C. J. Isham, J. Butterfield, A topos perspective on the Kochen-Specker theorem: I. Quantum states as generalized valuations, International Journal of Theoretical Physics 37 (1998) 2669–2733; arXiv:quant-ph/9803055](https://arxiv.org/abs/quant-ph/9803055)
- [Simon Kochen, Ernst Specker, The problem of hidden variables in quantum mechanics, Journal of Mathematics and Mechanics 17 (1967) 59–87](https://doi.org/10.1512/iumj.1968.17.17004)

### Classical ergodicity forces high-energy eigenfunctions to equidistribute

**Remember:** Testing eigenfunctions via pseudodifferential symbols turns Egorov flow invariance into Liouville equidistribution.

*Makes the theorem clean to state or prove.* Rank \#12969. MSC 81Q50 (Quantum chaos), 58J51. arXiv math.AP, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A sequence of normalized Laplacian eigenfunctions {φ<sub>j</sub>} on a compact Riemannian manifold M is quantum ergodic if, for every zeroth-order pseudodifferential observable A, the matrix elements ⟨φ<sub>j</sub>, A φ<sub>j</sub>⟩ converge along a density-one subsequence to the Liouville phase-space average of its principal symbol.

**Problem.** Whenever the classical geodesic flow on the unit cotangent bundle S\*M is ergodic, every orthonormal eigenbasis of the Laplacian is quantum ergodic (Shnirelman–Zelditch–Colin de Verdière theorem).

**How the definition helps.** By Egorov's theorem, ⟨φ<sub>j</sub>, A φ<sub>j</sub>⟩ equals the time-averaged observable ⟨φ<sub>j</sub>, A<sub>T</sub> φ<sub>j</sub>⟩; ergodic von Neumann mean convergence drives the variance of A<sub>T</sub> to zero, and Weyl's law transfers that vanishing variance to a density-one eigenfunction sequence (our own). Upgrading density-one convergence to ALL eigenfunctions (quantum unique ergodicity) requires far deeper arithmetic or dynamical inputs.

**Wikipedia:** [Quantum ergodicity](https://en.wikipedia.org/wiki/Quantum_ergodicity). It says: “Quantum ergodicity states, roughly, that in the high-energy limit, the probability distributions associated to energy eigenstates of a quantized ergodic Hamiltonian tend to a uniform distribution in the classical phase space.”

**Sources:**

- A. I. Shnirelman, Ergodic properties of eigenfunctions, Uspekhi Mat. Nauk 29 (1974), 181–182
- S. Zelditch, Uniform distribution of eigenfunctions on compact hyperbolic surfaces, Duke Math. J. 55 (1987), 919–941

### Commuting Dunkl operators diagonalize inverse-square many-body models

**Remember:** Adding root reflections to ∂<sub>i</sub> builds commuting Dunkl operators T<sub>i</sub> whose square ∑ T<sub>i</sub>² is Calogero–Moser.

*Makes the theorem clean to state or prove.* Rank \#13061. MSC 81Q80 (Special quantum systems, such as solvable systems), 33C52, 81R12. arXiv math-ph, math.RT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a Coxeter root system R with multiplicity k<sub>v</sub>, the Dunkl operator is T<sub>i</sub> f(x) = ∂<sub>i</sub> f(x) + ∑<sub>v ∈ R\_+</sub> k<sub>v</sub> (f(x) − f(x σ<sub>v</sub>))/⟨x, v⟩ v<sub>i</sub>, mixing differentiation with root reflections σ<sub>v</sub>.

**Problem.** The Dunkl operators pairwise commute (\[T<sub>i</sub>, T<sub>j</sub>\] = 0), so symmetric power sums ∑ T<sub>i</sub><sup>2m</sup> restricted to symmetric functions immediately furnish N independent commuting integrals for the Calogero–Moser–Sutherland Hamiltonian.

**How the definition helps.** Once \[T<sub>i</sub>, T<sub>j</sub>\] = 0 is established, every symmetric polynomial in T<sub>1</sub>, …, T<sub>N</sub> automatically commutes with the Dunkl Laplacian ∑ T<sub>i</sub>², which restricts on symmetric wave functions to the inverse-square many-body Hamiltonian (our own). The algebraic work lies in verifying the Coxeter-braid cancellations that make \[T<sub>i</sub>, T<sub>j</sub>\] vanish.

**Wikipedia:** [Dunkl operator](https://en.wikipedia.org/wiki/Dunkl_operator). It says: “One of Dunkl's major results was that Dunkl operators "commute," that is, they satisfy Ti(Tjf(x))=Tj(Tif(x)) just as partial derivatives do. Thus Dunkl operators represent a meaningful generalization of partial derivatives.”

**Sources:**

- C. F. Dunkl, Differential-difference operators associated to reflection groups, Trans. Amer. Math. Soc. 311 (1989), 167–183

### Noncommutative tori encode magnetic translations and quantized Hall traces

**Remember:** Generating A\_θ by unitaries UV = e<sup>2πiθ</sup>VU models magnetic flux θ and ties projection traces to Z + θZ in K<sub>0</sub>.

*Makes the theorem clean to state or prove.* Rank \#11103. MSC 81R60 (Noncommutative geometry in quantum theory), 46L87, 81V70. arXiv math.OA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The noncommutative torus (irrational rotation C\*-algebra) A\_θ is the universal C\*-algebra generated by two unitaries U, V obeying the Weyl magnetic-translation relation UV = e<sup>2πiθ</sup> VU.

**Problem.** For irrational θ, A\_θ is simple with a unique tracial state τ, and the traces of all projections in A\_θ lie in (ℤ + θℤ) ∩ \[0, 1\], explaining quantized Hall gaps via noncommutative Chern numbers.

**How the definition helps.** The single phase relation UV = e<sup>2πiθ</sup> VU mirrors magnetic translations enclosing flux θ per plaquette, so the Hofstadter Hamiltonian sits inside A\_θ directly (our own). Computing K<sub>0</sub>(A\_θ) ≅ ℤ² and the exact range of the trace moves the hard work into the Pimsner–Voiculescu six-term exact sequence and Rieffel projections.

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “In mathematics, and more specifically in the theory of C\*-algebras, the noncommutative tori Aθ, also known as irrational rotation algebras for irrational values of θ, form a family of noncommutative C\*-algebras which generalize the algebra of continuous functions on the 2-torus.”

**Sources:**

- M. A. Rieffel, C\*-algebras associated with irrational rotations, Pacific J. Math. 93 (1981), 415–429
- J. Bellissard, A. van Elst, and H. Schulz-Baldes, The noncommutative geometry of the quantum Hall effect, J. Math. Phys. 35 (1994), 5373–5451

### W-algebras close higher-spin conformal currents into nonlinear algebras

**Remember:** Allowing normal-ordered composite fields in operator products lets spin-s currents extend Virasoro consistently.

*Makes the theorem clean to state or prove.* Rank \#11452. MSC 81R10 (Infinite-dimensional groups and algebras motivated by physics, including Virasoro, Kac-Moody, W-algebras and other current algebras and their representations), 81T40, 17B69. arXiv hep-th, math.QA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A W-algebra is an associative vertex/chiral algebra extending the Virasoro stress tensor T(z) by higher-spin primary currents W<sup>(s)</sup>(z) whose operator product expansions close on normal-ordered polynomials in the currents.

**Problem.** Nonlinear W-algebras organize Toda CFTs and higher-spin 2D critical models into rational minimal series whose characters and fusion rules are governed by Drinfeld–Sokolov reduction.

**How the definition helps.** Relaxing linear Lie-algebra closure to polynomial normal-ordered closure resolves the spin-3 Jacobi obstruction discovered by Zamolodchikov, making higher-spin conformal symmetry self-consistent (our own). Constructing W-algebras uniformly for arbitrary Lie algebras moves the hard work into BRST quantum Drinfeld–Sokolov cohomology.

**Wikipedia:** [W-algebra](https://en.wikipedia.org/wiki/W-algebra). It says: “In conformal field theory and representation theory, a W-algebra is an associative algebra that generalizes the Virasoro algebra. W-algebras were introduced by Alexander Zamolodchikov, and the name "W-algebra" comes from the fact that Zamolodchikov used the letter W for one of the elements of one of his examples.”

**Sources:**

- A. B. Zamolodchikov, Infinite additional symmetries in two-dimensional conformal quantum field theory, Theor. Math. Phys. 65 (1985), 1205–1213
- P. Bouwknegt and K. Schoutens, W-symmetry in conformal field theory, Phys. Rep. 223 (1993), 183–276

### Bargmann monomials diagonalize unitary metaplectic lifts

**Remember:** In Bargmann space, unitary metaplectic lifts act on orthogonal monomials by scaling each variable factor.

*True by definition.* Rank \#13142. MSC 81R05 (Finite-dimensional groups and algebras motivated by physics and their representations), 81Q10. arXiv math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Bargmann transform turns oscillator wavefunctions into holomorphic functions of z with a Gaussian norm, where the monomials form an orthogonal basis. A unitary matrix g acts by substituting g⁻¹z for z and multiplying by an inverse square root of det g. The two square roots give the two metaplectic lifts of g.

**Problem.** The eigenvalues of the lifted action of g are the chosen determinant factor times products of nonnegative powers of the complex conjugates of the eigenvalues of g.

**How the definition helps.** After a unitary diagonalization of g, inverse substitution multiplies each monomial by one conjugate eigenvalue per variable factor (our own proof). The determinant gives a common scalar, and the monomials form an orthogonal basis, so these are all the eigenvalues. The Bargmann transform carries this back to the operator on wavefunctions.

**Paper or page:** [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2). It says: “Then, the point spectrum of μ(g) is given by”

**Sources:**

- [Explicit Spectral Analysis for Operators Representing the unitary group 𝕌(d) and its Lie algebra 𝔲(d) through the Metaplectic Representation and Weyl Quantization](https://arxiv.org/abs/2412.18728v2)

### Formal star products quantize any Poisson manifold algebraically

**Remember:** Deforming fg into associative f ⋆ g = fg + (iℏ/2){f,g} + O(ℏ²) quantizes Poisson manifolds algebraically.

*Makes the theorem clean to state or prove.* Rank \#12014. MSC 81S10 (Geometry and quantization, symplectic methods), 53D55. arXiv math.QA, math.SG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A formal star product on a Poisson manifold (M, {·, ·}) is an associative ℂ\[\[ℏ\]\]-bilinear product f ⋆ g = fg + ∑<sub>k≥1</sub> B<sub>k</sub>(f, g) ℏ<sup>k</sup> on C<sup>∞</sup>(M)\[\[ℏ\]\] with bidifferential operators B<sub>k</sub> satisfying (f ⋆ g − g ⋆ f)/(iℏ) = {f, g} + O(ℏ).

**Problem.** Every finite-dimensional Poisson manifold admits an associative deformation quantization, classified up to gauge equivalence by formal deformations of the Poisson bivector (Kontsevich's formality theorem).

**How the definition helps.** Dropping the demand for an irreducible Hilbert-space representation bypasses Groenewold's obstruction and turns quantization into a deformation problem controlled by Hochschild cohomology (our own). Proving that the obstruction classes vanish on arbitrary Poisson manifolds carries Kontsevich's formidable formality construction.

**Wikipedia:** [Deformation quantization](https://en.wikipedia.org/wiki/Deformation_quantization). It says: “In mathematics and physics, deformation quantization roughly amounts to finding a (quantum) algebra whose classical limit is a given (classical) algebra such as a Lie algebra or a Poisson algebra.”

**Sources:**

- F. Bayen, M. Flato, C. Fronsdal, A. Lichnerowicz, and D. Sternheimer, Deformation theory and quantization I &amp; II, Ann. Physics 111 (1978), 61–151
- M. Kontsevich, Deformation quantization of Poisson manifolds, Lett. Math. Phys. 66 (2003), 157–216

### Prequantum line bundles enforce integrality of symplectic curvature

**Remember:** Requiring a Hermitian bundle with curvature −iω/ℏ forces \[ω/(2πℏ)\] ∈ H²(M, ℤ) and lifts every bracket exactly.

*Makes the theorem clean to state or prove.* Rank \#12581. MSC 81S10 (Geometry and quantization, symplectic methods), 53D50. arXiv math.SG, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A prequantum line bundle over a symplectic manifold (M, ω) is a complex Hermitian line bundle L → M with a unitary connection ∇ whose curvature equals −iω/ℏ. Each classical f lifts to Q(f) = −iℏ ∇<sub>X<sub>f</sub></sub> + f.

**Problem.** A prequantum line bundle exists if and only if the cohomology class \[ω/(2πℏ)\] is integral (generalizing Dirac monopole and Bohr–Sommerfeld quantization), and Q({f, g}) = (iℏ)⁻¹\[Q(f), Q(g)\] holds on all smooth functions.

**How the definition helps.** Because the curvature of a line bundle represents 2πi times its first Chern class in H²(M, ℤ), integrality of \[ω/(2πℏ)\] is immediate, and the curvature identity \[∇<sub>X<sub>f</sub></sub>, ∇<sub>X<sub>g</sub></sub>\] − ∇<sub>\[X<sub>f</sub>, X<sub>g</sub>\]</sub> = −(i/ℏ)ω(X<sub>f</sub>, X<sub>g</sub>) proves the bracket homomorphism in two lines (our own). Cutting the Hilbert space in half to restore irreducibility moves the hard work into choosing a polarization.

**Wikipedia:** [Geometric quantization](https://en.wikipedia.org/wiki/Geometric_quantization). It says: “In mathematical physics, geometric quantization is a mathematical approach to defining a quantum theory corresponding to a given classical theory.”

**Sources:**

- B. Kostant, Quantization and unitary representations, Lecture Notes in Math. 170 (1970), 87–208
- N. M. J. Woodhouse, Geometric Quantization (1992)

### Quantum Itô rules dA dA† = dt dilate Lindblad equations unitarily

**Remember:** Equipping Fock noise increments with Itô rule dA dA† = dt dilates Lindblad master equations unitarily.

*True by definition.* Rank \#10436. MSC 81S25 (Quantum stochastic calculus), 81S22. arXiv quant-ph, math.PR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** In Hudson–Parthasarathy quantum stochastic calculus on H<sub>S</sub> ⊗ Γ(L²(ℝ\_+)), creation, annihilation, and gauge increments satisfy the quantum Itô table dA dA† = dt, dA dΛ = dA, dΛ dA† = dA†, dΛ dΛ = dΛ, with all other products zero.

**Problem.** A quantum stochastic differential equation dU = (L dA† − L† S dA + (S − I) dΛ − (iH + ½L†L)dt) U defines a unitary cocycle whose vacuum partial trace solves the exact GKSL/Lindblad master equation.

**How the definition helps.** Expanding d(U† U) = dU† U + U† dU + dU† dU via the quantum Itô table cancels every noise term identically to verify unitarity, and taking vacuum expectation of d(U† X U) immediately outputs the Lindblad dissipator L† X L − ½{L†L, X} (our own). Extending the construction to unbounded generators L, H carries the deep stochastic analysis.

**Wikipedia:** [Quantum stochastic calculus](https://en.wikipedia.org/wiki/Quantum_stochastic_calculus). It says: “Just as the Lindblad master equation provides a quantum generalization to the Fokker–Planck equation, quantum stochastic calculus allows for the derivation of quantum stochastic differential equations (QSDE) that are analogous to classical Langevin equations.”

**Sources:**

- R. L. Hudson and K. R. Parthasarathy, Quantum Itô's formula and stochastic evolutions, Comm. Math. Phys. 93 (1984), 301–323

### Toeplitz compression onto holomorphic sections preserves positivity

**Remember:** Sandwiching multiplication f by the Bergman projector T<sub>f</sub> = Π M<sub>f</sub> Π makes f ≥ 0 imply T<sub>f</sub> ≥ 0 automatically.

*True by definition.* Rank \#8897. MSC 81S10 (Geometry and quantization, symplectic methods), 47B35, 32Q15. arXiv math.SG, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In Berezin–Toeplitz quantization on a Kähler manifold (or Hardy space), the Toeplitz operator of a classical observable f is T<sub>f</sub> = Π M<sub>f</sub> Π, compressing multiplication by f via the orthogonal projector Π onto holomorphic sections.

**Problem.** Unlike Weyl quantization, Berezin–Toeplitz quantization maps every nonnegative function f ≥ 0 to a positive operator T<sub>f</sub> ≥ 0 while still recovering the Poisson bracket \[T<sub>f</sub>, T<sub>g</sub>\] = −(i/k) T\_{{f, g}} + O(k⁻²) as k → ∞.

**How the definition helps.** For every holomorphic section s, ⟨s, T<sub>f</sub> s⟩ = ⟨s, f s⟩ = ∫ f \|s\|² ≥ 0 holds in one line by compression, and ‖T<sub>f</sub>‖ ≤ ‖f‖<sub>∞</sub> immediately (our own). Extracting the full semiclassical asymptotic expansion of T<sub>f</sub> T<sub>g</sub> moves into Boutet de Monvel–Guillemin microlocal Bergman-kernel asymptotics.

**Wikipedia:** [Toeplitz operator](https://en.wikipedia.org/wiki/Toeplitz_operator). It says: “In operator theory, a Toeplitz operator is the compression of a multiplication operator on the circle to the Hardy space.”

**Sources:**

- F. A. Berezin, Quantization, Math. USSR Izv. 8 (1974), 1109–1165
- M. Bordemann, E. Meinrenken, and M. Schlichenmaier, Toeplitz quantization of Kähler manifolds and gl(N), N → ∞ limits, Comm. Math. Phys. 165 (1994), 281–296

### Langevin flow in fictitious time samples Euclidean weights without gauge fixing

**Remember:** Evolving ∂\_τ φ = −δS/δφ + η drives its Fokker–Planck equilibrium directly to e<sup>−S\[φ\]</sup> without fixing gauge.

*Makes the theorem clean to state or prove.* Rank \#9905. MSC 81S20 (Stochastic quantization), 60H15. arXiv hep-th, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Parisi–Wu stochastic quantization adds a fictitious time τ and evolves fields by the Langevin equation ∂\_τ φ(x, τ) = −δS\[φ\]/δφ(x, τ) + η(x, τ), driven by white Gaussian noise ⟨η(x, τ)η(x′, τ′)⟩ = 2 δ(x − x′) δ(τ − τ′).

**Problem.** As τ → ∞, equal-τ correlation functions of the Langevin process converge to Euclidean path-integral expectations weighted by e<sup>−S\[φ\]</sup>, reproducing gauge-invariant observables without Faddeev–Popov ghosts.

**How the definition helps.** The Fokker–Planck operator ∂\_φ(∂\_φ + δS/δφ) annihilates P<sub>eq</sub>\[φ\] ∝ e<sup>−S\[φ\]</sup> in one line, making the Gibbs weight an exact stationary distribution (our own). Controlling UV divergences and constructing continuum interacting SPDEs moves into regularity structures and paracontrolled calculus.

**Wikipedia:** [Stochastic quantization](https://en.wikipedia.org/wiki/Stochastic_quantization). It says: “In theoretical physics, stochastic quantization is a method for modelling quantum mechanics, introduced by Edward Nelson in 1966, and streamlined by Giorgio Parisi and Yong-Shi Wu.”

**Sources:**

- G. Parisi and Y. S. Wu, Perturbation theory without gauge fixing, Sci. Sinica 24 (1981), 483–496

### The AdS/CFT holographic dictionary maps strong-coupling CFT to classical gravity

**Remember:** Equating the bulk AdS partition function at boundary φ<sub>0</sub> to ⟨exp ∫ φ<sub>0</sub> O⟩ maps strong CFT correlators to gravity.

*Makes the theorem clean to state or prove.* Rank \#3219. MSC 81T35 (Correspondence, duality, holography (AdS/CFT, gauge/gravity, etc.)), 81T30, 83E05. arXiv hep-th. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Gubser–Klebanov–Polyakov–Witten AdS/CFT dictionary identifies the gravitational partition function Z<sub>AdS</sub>\[φ<sub>0</sub>\] on asymptotically anti-de Sitter space with prescribed boundary values φ<sub>0</sub> with the generating functional ⟨exp(∫ φ<sub>0</sub> O)⟩ of a dual conformal field theory on the conformal boundary.

**Problem.** In the large-N, strong-'t Hooft-coupling limit, nonperturbative CFT correlation functions, operator dimensions, and thermal transport coefficients follow directly from evaluating the classical on-shell supergravity action in AdS.

**How the definition helps.** Matching bulk isometries SO(d, 2) to boundary conformal symmetries fixes the mass-dimension relation Δ(Δ − d) = m²L², while saddle-point dominance at large N turns intractable strong-coupling path integrals into classical boundary-value PDEs (our own). Proving the duality nonperturbatively at finite N remains open.

**Wikipedia:** [AdS/CFT correspondence](https://en.wikipedia.org/wiki/AdS/CFT_correspondence). It says: “Much of the usefulness of the duality results from the fact that it is a strong–weak duality: when the fields of the quantum field theory are strongly interacting, the ones in the gravitational theory are weakly interacting and thus more mathematically tractable.”

**Sources:**

- J. M. Maldacena, The Large N Limit of Superconformal Field Theories and Supergravity, Adv. Theor. Math. Phys. 2 (1998), 231–252

### The Seiberg–Witten curve determines exact nonperturbative N = 2 gauge vacua

**Remember:** Encoding the N = 2 prepotential in periods of a family of elliptic curves gives exact instanton-summed BPS masses.

*Makes the theorem clean to state or prove.* Rank \#7914. MSC 81T60 (Supersymmetric field theories in quantum mechanics), 81T13, 14H70. arXiv hep-th, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In Seiberg–Witten theory, the exact low-energy effective action of 4D N = 2 SU(2) supersymmetric Yang–Mills on its Coulomb branch is determined by a holomorphic prepotential F(a) whose dual variables (a, a<sub>D</sub> = ∂F/∂a) are periods of a meromorphic 1-form on a family of elliptic curves.

**Problem.** Electromagnetic SL(2, ℤ) duality and monodromy around massless monopole and dyon singularities uniquely determine F(a) to all instanton orders and reveal confinement via monopole condensation upon breaking to N = 1.

**How the definition helps.** Holomorphy of N = 2 supersymmetry plus positivity Im(∂²F/∂a²) &gt; 0 makes the effective gauge coupling τ(u) the period ratio of an elliptic curve fixed completely by its three singular fibers (our own). Verifying the predicted multi-instanton coefficients directly required Nekrasov's equivariant localization.

**Wikipedia:** [Seiberg–Witten theory](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_theory). It says: “In theoretical physics, Seiberg–Witten theory is an N=2 supersymmetric gauge theory with an exact low-energy effective action (for massless degrees of freedom), of which the kinetic part coincides with the Kähler potential of the moduli space of vacua.”

**Sources:**

- N. Seiberg and E. Witten, Electric-Magnetic Duality, Monopole Condensation, and Confinement in N=2 Supersymmetric Yang-Mills Theory, Nucl. Phys. B 426 (1994), 19–52

### Reflection positivity builds a physical Hilbert space from Euclidean QFT

**Remember:** Requiring 𝔼\[conj(F ∘ θ)F\] ≥ 0 under time reflection θ creates a positive inner product whose quotient is Hilbert.

*Rules out counterexamples.* Rank \#5591. MSC 81T08 (Constructive quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For positive-time observables F, G, the reflected pairing is B(F,G) = 𝔼\[conj(F ∘ θ)G\], where θ reverses time. Reflection positivity requires B(F,F) ≥ 0 for every F in the complex vector space of positive-time observables.

**Problem.** With reflection positivity, the reflected pairing defines a Hilbert space after quotienting its zero-norm vectors and completing.

**How the definition helps.** By Cauchy–Schwarz, zero-norm observables are orthogonal to all observables, so they form a subspace (our own proof). The quotient by this subspace has an inner product, and its completion is a Hilbert space. Our own counterexample uses covariance cos(t−s), whose reflected diagonal cos(2t) equals −1 at t = π/2. Observables that average the field near t = π/2 keep the negative sign.

**nLab:** [reflection positivity](https://ncatlab.org/nlab/show/reflection+positivity). It says: “In quantum field theory reflection positivity is the incarnation of unitarity under Wick rotation via a form of the Osterwalder-Schrader theorem.”

**Sources:**

- [Konrad Osterwalder and Robert Schrader, Axioms for Euclidean Green's functions (1973)](https://doi.org/10.1007/BF01645738)

### The conformal bootstrap bounds CFT spectra by four-point crossing symmetry

**Remember:** Equating s- and t-channel OPE blocks with positive squared coefficients carves exact islands for CFT dimensions.

*Makes the theorem clean to state or prove.* Rank \#11747. MSC 81T40 (Two-dimensional field theories, conformal field theories, etc. in quantum mechanics), 81T05. arXiv hep-th, cond-mat.stat-mech. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The conformal bootstrap defines a conformal field theory nonperturbatively by its list of primary operator dimensions Δ<sub>i</sub>, spins ℓ<sub>i</sub>, and OPE coefficients λ<sub>ijk</sub> satisfying associativity (crossing symmetry) of four-point functions and unitarity positivity λ<sub>ijk</sub>² ≥ 0.

**Problem.** Demanding that s-channel and t-channel conformal block decompositions agree rules out inconsistent spectra via linear or semidefinite functionals, pinning down critical exponents such as the 3D Ising model to world-record precision.

**How the definition helps.** Because unitary OPE coefficients enter four-point crossing equations as nonnegative squares, any linear functional positive on all blocks above a trial gap Δ\_\* immediately proves a rigorous upper bound on the lightest operator dimension (our own). Computing high-dimensional conformal blocks and solving large semidefinite programs carries the technical load.

**Wikipedia:** [Conformal bootstrap](https://en.wikipedia.org/wiki/Conformal_bootstrap). It says: “The conformal bootstrap is a non-perturbative mathematical method to constrain and solve conformal field theories, i.e. models of particle physics or statistical physics that exhibit similar properties at different levels of resolution.”

**Sources:**

- R. Rattazzi, V. S. Rychkov, E. Tonni, and A. Vichi, Bounding scalar operator dimensions in 4D CFT, JHEP 12 (2008), 031

### The KMS strip condition makes the Rindler vacuum thermal

**Remember:** Defining β-equilibrium by analyticity of φ(aα<sub>t</sub>(b)) on a width-β strip makes the boosted vacuum thermal.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6942. MSC 81T05 (Axiomatic quantum field theory; operator algebras), 81T20, 46L60. arXiv math-ph, gr-qc. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A state φ is a KMS state at inverse temperature β for a one-parameter group of automorphisms α<sub>t</sub> if, for all a and b, the functions t ↦ φ(a α<sub>t</sub>(b)) and t ↦ φ(α<sub>t</sub>(b) a) are the two boundary values of one analytic function on a strip of width β. For a finite quantum system with energy operator H, this holds exactly for the Gibbs state, whose density operator is proportional to exp(−βH). Tomita–Takesaki theory gives each faithful normal state on a von Neumann algebra a one-parameter group, its modular flow.

**Problem.** Let 𝔄(W) be the algebra of observables of a Wightman quantum field in the wedge W of Minkowski space where x<sub>1</sub> &gt; \|x<sub>0</sub>\|. The vacuum state on 𝔄(W) is a KMS state at inverse temperature 2π for the Lorentz boosts that keep W, with the boost parameter as time. So an observer with constant acceleration a, who moves along an orbit of these boosts, finds the temperature a/2π in units with ħ = c = k = 1 (the Unruh effect).

**How the definition helps.** The Gibbs formula needs exp(−βH) to have a finite trace. The generator of the boosts has continuous spectrum, so this fails and the formula gives no state (our own). The KMS condition needs no trace, so the statement makes sense. By the Reeh–Schlieder theorem the vacuum is faithful on 𝔄(W), and by Takesaki and Winnink, as quoted, it is a KMS state for its own modular flow run backwards, at inverse temperature 1. The work moves into the theorem of Bisognano and Wichmann that the modular flow at time t is the boost with parameter −2πt, in the usual sign convention, so the inverse temperature for the boosts is 2π (our own). The proper time of the observer is the boost parameter divided by a, which turns 2π into 2π/a, so the temperature is a/2π (our own).

**Wikipedia:** [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory), [Unruh effect](https://en.wikipedia.org/wiki/Unruh_effect), [KMS state](https://en.wikipedia.org/wiki/KMS_state). It says: “Takesaki and Winnink showed that any (faithful semi finite normal) state φ is a KMS state for the 1-parameter group of modular automorphisms”

**Sources:**

- [Joseph J. Bisognano, Eyvind H. Wichmann, On the duality condition for a Hermitian scalar field, Journal of Mathematical Physics 16 (1975) 985–1007](https://doi.org/10.1063/1.522605)
- [W. G. Unruh, Notes on black-hole evaporation, Physical Review D 14 (1976) 870–892](https://doi.org/10.1103/PhysRevD.14.870)
- [Geoffrey L. Sewell, Quantum fields on manifolds: PCT and gravitationally induced thermal states, Annals of Physics 141 (1982) 201–224](https://doi.org/10.1016/0003-4916(82)90285-8)

### AKSZ transgression automatically solves the classical BV master equation

**Remember:** Defining the AKSZ action as Hamiltonian for d\_Σ + Q gives {S, S} = 0 straight from (d\_Σ + Q)² = 0.

*True by definition.* Rank \#8976. MSC 81T70 (Quantization in field theory; cohomological methods), 58A50, 81T45. arXiv math-ph, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let Σ be a closed oriented (n+1)-manifold and X a graded manifold with a symplectic form ω of degree n and a homological vector field Q, one with Q² = 0, that preserves ω. The AKSZ field space is the graded mapping space Maps(T\[1\]Σ, X). Transgressing ω gives it a symplectic form of degree −1, and the AKSZ action S is a Hamiltonian for the vector field d\_Σ + Q.

**Problem.** The AKSZ action satisfies the classical master equation {S, S} = 0, so it defines a classical BV theory.

**How the definition helps.** The bracket {S, S} is a Hamiltonian for the square of d\_Σ + Q, and that square vanishes because d\_Σ² = 0, Q² = 0 and the two act on different factors. A Hamiltonian of the zero vector field is locally constant, and {S, S} has degree 1, so it is zero (our own). The work moves into building the symplectic form on mapping space and showing that d\_Σ + Q is Hamiltonian, which uses that Σ is closed and that the degrees match.

**nLab:** [AKSZ sigma-model](https://ncatlab.org/nlab/show/AKSZ+sigma-model). It says: “One nice aspect of this construction is that it follows immediately that the full Hamiltonian S on mapping space satisfies {S, S} = 0.”

**Sources:**

- [M. Alexandrov, M. Kontsevich, A. Schwarz and O. Zaboronsky, The geometry of the master equation and topological quantum field theory, Int. J. Mod. Phys. A 12 (1997) 1405–1429](https://doi.org/10.1142/S0217751X97001031)

### Ryu–Takayanagi minimal surfaces prove strong subadditivity by cut-and-paste

**Remember:** Equating holographic entropy to minimal bulk area Area(γ<sub>A</sub>)/4G<sub>N</sub> proves strong subadditivity by cutting surfaces.

*True by definition.* Rank \#11215. MSC 81T35 (Correspondence, duality, holography (AdS/CFT, gauge/gravity, etc.)), 81P17, 83E05. arXiv hep-th, quant-ph. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** In AdS/CFT holography, the Ryu–Takayanagi formula defines the entanglement entropy of a static boundary region A as S(A) = Area(γ<sub>A</sub>)/(4G<sub>N</sub>), where γ<sub>A</sub> is the minimal-area bulk surface homologous to A.

**Problem.** Holographic entanglement entropy obeys strong subadditivity S(AB) + S(BC) ≥ S(B) + S(ABC) for any boundary regions A, B, C.

**How the definition helps.** Cutting and reconnecting the minimal surfaces γ<sub>AB</sub> and γ<sub>BC</sub> along their intersection produces two valid bulk surfaces homologous to B and ABC with the exact same total area, which must therefore be at least Area(γ<sub>B</sub>) + Area(γ<sub>ABC</sub>) by minimality (our own). Deriving the area formula itself from gravitational path integrals uses the replica trick.

**Wikipedia:** [Ryu–Takayanagi conjecture](https://en.wikipedia.org/wiki/Ryu%E2%80%93Takayanagi_conjecture). It says: “γ<sub>A</sub> extremizes the area. If there are multiple extremal surfaces, γ<sub>A</sub> is the one with the least area.”

**Sources:**

- S. Ryu and T. Takayanagi, Holographic Derivation of Entanglement Entropy from the anti–de Sitter Space/Conformal Field Theory Correspondence, Phys. Rev. Lett. 96 (2006), 181602
- M. Headrick and T. Takayanagi, A holographic proof of the strong subadditivity of entanglement entropy, Phys. Rev. D 76 (2007), 106013

### Wess–Zumino consistency is the Lie algebra 1-cocycle condition

**Remember:** Defining the gauge anomaly by A(X) = X̂W makes \[X̂, Ŷ\]W = \[X, Y\]̂W directly turn consistency into a Lie 1-cocycle.

*True by definition.* Rank \#10591. MSC 81T50 (Anomalies in quantum field theory), 17B56, 81T70. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let the gauge Lie algebra 𝔤 act on the space 𝒜 of connections by vector fields X ↦ X̂, with signs chosen to preserve brackets. If W is the effective action, a function on 𝒜, its anomaly is A(X) = X̂W, the change of W under the infinitesimal gauge transformation X.

**Problem.** The anomaly A is a Lie algebra one-cocycle of 𝔤 with values in functions on 𝒜: X̂A(Y) − ŶA(X) = A(\[X, Y\]) for all X and Y in 𝔤. A local counterterm F added to W changes A by the coboundary of F.

**How the definition helps.** A is the coboundary of the zero-cochain W, and the coboundary of a coboundary is zero (our own). Concretely, X̂ŶW − ŶX̂W = \[X̂, Ŷ\]W, and this is A(\[X, Y\]) because X ↦ X̂ preserves brackets (our own). W itself is not local, so A can still be nonzero in the cohomology of local cochains, the degree-one BRST cohomology of the nLab (our own). The work moves into computing this class, by descent from the anomaly polynomial (our own).

**nLab:** [quantum anomaly](https://ncatlab.org/nlab/show/quantum+anomaly). It says: “The fact that the anomaly sits in degree-1 BRST cohomology corresponds to the consistency condition”

**Sources:**

- [Julius Wess and Bruno Zumino, Consequences of anomalous Ward identities, Physics Letters B 37 (1971) 95–97](https://doi.org/10.1016/0370-2693(71)90582-X)

### The Wetterich FRG turns nonperturbative scale flow into an exact one-loop trace

**Remember:** Adding a quadratic IR regulator R<sub>k</sub> to the action makes ∂<sub>k</sub> Γ<sub>k</sub> equal an exact one-loop trace of (Γ<sub>k</sub><sup>(2)</sup> + R<sub>k</sub>)⁻¹.

*Makes the theorem clean to state or prove.* Rank \#12810. MSC 81T16 (Nonperturbative methods of renormalization applied to problems in quantum field theory), 81T17, 82C28. arXiv hep-th, cond-mat.stat-mech. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the functional renormalization group, the effective average action Γ<sub>k</sub>\[φ\] is the modified Legendre transform of the generating functional augmented by a momentum-dependent quadratic infrared regulator ½ ∫ φ R<sub>k</sub> φ that suppresses modes with p &lt; k.

**Problem.** As k runs from the UV cutoff Λ to 0, Γ<sub>k</sub> interpolates smoothly from the bare action S to the full quantum effective action Γ and obeys the exact Wetterich flow equation ∂<sub>k</sub> Γ<sub>k</sub> = ½ Tr\[(Γ<sub>k</sub><sup>(2)</sup> + R<sub>k</sub>)⁻¹ ∂<sub>k</sub> R<sub>k</sub>\].

**How the definition helps.** Because the regulator R<sub>k</sub> enters quadratically in the bare action, differentiating W<sub>k</sub> with respect to k pulls down only the exact two-point propagator (Γ<sub>k</sub><sup>(2)</sup> + R<sub>k</sub>)⁻¹, giving a closed one-loop structure with no coupling expansion (our own). Solving the functional PDE in practice requires truncating field-space Ansätze.

**Wikipedia:** [Functional renormalization group](https://en.wikipedia.org/wiki/Functional_renormalization_group). It says: “The method is nonperturbative, meaning that it does not rely on an expansion in a small coupling constant. Mathematically, FRG is based on an exact functional differential equation for a scale-dependent effective action.”

**Sources:**

- C. Wetterich, Exact evolution equation for the effective potential, Phys. Lett. B 301 (1993), 90–94

### Levels in H⁴(BG; ℤ) unify Chern–Simons and Dijkgraaf–Witten twists

**Remember:** Defining gauge level in H⁴(BG; ℤ) matches finite-group levels to H³(G; U(1)) twists via the Bockstein map.

*True by definition.* Rank \#10150. MSC 81T45 (Topological field theories in quantum mechanics), 20J06, 55R35. arXiv math-ph, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The level of Chern–Simons theory with compact gauge group G is a class in H⁴(BG; ℤ), the degree-four integral cohomology of the classifying space BG. The same definition applies when G is finite.

**Problem.** For a finite group G, Chern–Simons levels are the same as Dijkgraaf–Witten twists: the Bockstein map gives an isomorphism H³(G; U(1)) ≅ H⁴(BG; ℤ).

**How the definition helps.** The exact sequence ℤ → ℝ → U(1) gives a long exact sequence in cohomology. A finite group has zero real cohomology in positive degrees, so the Bockstein map H³(BG; U(1)) → H⁴(BG; ℤ) is an isomorphism (our own). So one definition of level covers both theories. The work moves into the Lie case, where Chern–Weil theory turns the class into an invariant inner product.

**nLab:** [level (Chern-Simons theory)](https://ncatlab.org/nlab/show/level+%28Chern-Simons+theory%29). It says: “the level is identified with a choice of universal characteristic class, hence an element \[c\] ∈ H⁴(BG, ℤ) in the integral cohomology of the classifying space of G.”

**Sources:**

- [R. Dijkgraaf and E. Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990), 393–429](https://doi.org/10.1007/BF02096988)

### The classical BV master equation makes {S, −} square to zero

**Remember:** For odd bracket {S, S} = 0, graded Jacobi gives d²f = ½{{S, S}, f} = 0 for the BV differential d = {S, −}.

*True by definition.* Rank \#11789. MSC 81T70 (Quantization in field theory; cohomological methods), 81T13. arXiv hep-th, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Take a real or complex graded algebra of classical observables with a degree-one odd Poisson bracket, and a degree-zero action S with {S,S} = 0. The Batalin–Vilkovisky differential d sends each observable f to df = {S,f}, and {S,S} = 0 is called the master equation.

**Problem.** The Batalin–Vilkovisky differential squares to zero on the graded algebra of classical observables.

**How the definition helps.** The graded Jacobi identity gives d²f = {{S,S},f}/2, which vanishes by the master equation (our own). So one identity for the action replaces a check on each observable (our own).

**nLab:** [quantum master equation](https://ncatlab.org/nlab/show/quantum+master+equation). It says: “the classical master equation expresses the nilpotency of the BV-differential before quantization”

**Sources:**

- [Igor Batalin and Grigori Vilkovisky, Gauge algebra and quantization (1981)](https://doi.org/10.1016/0370-2693(81)90205-7)

### Anomaly trivializations form a torsor under invertible field theories

**Remember:** Treating anomaly cancellation as a null-homotopy makes any two choices differ by a bordism-character theory.

*True by definition.* Rank \#10755. MSC 81T50 (Anomalies in quantum field theory), 55P42, 57R56. arXiv math-ph, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In the Freed–Hopkins model, a topological anomaly theory for n-dimensional theories is a map of spectra α: MTH → Σⁿ⁺¹ I\_ℂˣ. Here MTH is the bordism spectrum for the structure H, and I\_ℂˣ is the spectrum with \[X, Σᵏ I\_ℂˣ\] = Hom(πₖX, ℂˣ). A cancellation, or trivialization, of α is a homotopy from α to the constant map.

**Problem.** If α has a trivialization, the homotopy classes of trivializations form a torsor for \[MTH, Σⁿ I\_ℂˣ\] = Hom(Ωᴴₙ, ℂˣ). So two cancellations of the same anomaly differ by stacking with an n-dimensional invertible theory, given by a bordism character.

**How the definition helps.** Homotopy classes of paths from α to 0 in the mapping space form a torsor under its loops at 0, and the loop spectrum of Σⁿ⁺¹ I\_ℂˣ is Σⁿ I\_ℂˣ (our own). The defining property of I\_ℂˣ then gives the characters (our own). The work moves into the model itself: the theorem that topological invertible theories are such maps of spectra.

**nLab:** [invertible field theory](https://ncatlab.org/nlab/show/invertible+field+theory). It says: “The proposal to understand quantum anomalies of lower-dimensional non-invertible (and possibly non-topological) quantum field theories as invertible topological field theories”

**Sources:**

- [Daniel S. Freed, Anomalies and invertible field theories, Proceedings of Symposia in Pure Mathematics 88 (2014) 25–45](https://doi.org/10.1090/pspum/088/01462)
- [Daniel S. Freed and Michael J. Hopkins, Reflection positivity and invertible topological phases, Geometry &amp; Topology 25 (2021) 1165–1330](https://doi.org/10.2140/gt.2021.25.1165)

### Renormalization schemes form a torsor under local vertex redefinitions

**Remember:** Defining a torsor by unique group transitions frames Epstein–Glaser renormalization freedom in one stroke.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12386. MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A right torsor for a group G is a nonempty set X with a right G-action in which each point reaches each other point by exactly one group element. That is, for all x and y in X, exactly one g in G satisfies x·g = y.

**Problem.** Take the S-matrix schemes, the choices of renormalized scattering operator, that satisfy field independence. They form a right torsor for the Stückelberg–Petermann renormalization group of vertex redefinitions, which add higher-order point interactions to the interaction.

**How the definition helps.** The main theorem says that schemes exist and that any two differ by a unique vertex redefinition, which is exactly the torsor condition. In our own explanation, the Epstein–Glaser construction gives existence, and the main theorem gives the unique Stückelberg–Petermann redefinition between two schemes.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “states that any two choices of such (re-)normalizations are uniquely related by a re-definition of the interaction Lagrangian density which introduces further point interactions of higher order ("counter terms")”

**Sources:**

- [G. Popineau, Raymond Stora, A pedagogical remark on the main theorem of perturbative renormalization theory, Nuclear Physics B 912 (2016) 70–78](https://doi.org/10.1016/j.nuclphysb.2016.04.046)
- [Henri Epstein, Vladimir Glaser, The role of locality in perturbation theory, Annales de l'Institut Henri Poincaré A 19 (1973) 211](http://www.numdam.org/item/AIHPA_1973__19_3_211_0/)
- [Romeo Brunetti, Klaus Fredenhagen, Microlocal Analysis and Interacting Quantum Field Theories: Renormalization on Physical Backgrounds, Communications in Mathematical Physics 208 (2000) 623–661, arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)

### Connes–Kreimer Birkhoff factorization separates poles from finite parts

**Remember:** Factoring a graph Hopf character as φ = C⁻¹ ⋆ R cleanly splits UV counterterms C from finite values R(0).

*Makes the theorem clean to state or prove.* Rank \#12591. MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A character of the connected graded Connes–Kreimer graph Hopf algebra assigns a Laurent series to each graph and turns disjoint unions into products. A minimal-subtraction factorization of a character φ is φ = C⁻¹ ⋆ R, with characters C and R and ⋆ the convolution product. On graphs of positive degree, C takes values in strict pole parts and R takes values in power series.

**Problem.** Each character has a unique such factorization. In minimal subtraction, which removes pole terms, evaluating R at zero gives the renormalized character.

**How the definition helps.** Since R has no poles, it can be evaluated at zero on every graph at once (our own words). The Connes–Kreimer theorem proves that both factors exist and preserve products, and its recursion for C recovers the usual subtraction of divergent subgraphs.

**nLab:** [renormalization](https://ncatlab.org/nlab/show/renormalization). It says: “then the Birkhoff decomposition always exists and is given by the formula”

**Sources:**

- [Alain Connes and Dirk Kreimer, Renormalization in Quantum Field Theory and the Riemann-Hilbert Problem I (2000)](https://doi.org/10.1007/s002200050779)

### Closed time-path contours evaluate nonequilibrium QFT without a future vacuum

**Remember:** Folding the time contour forward and back from ρ(t<sub>0</sub>) puts nonequilibrium expectation values into one path integral.

*Makes the theorem clean to state or prove.* Rank \#12274. MSC 81T28 (Thermal quantum field theory), 82C10. arXiv hep-th, cond-mat.stat-mech. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Schwinger–Keldysh (in–in) formalism doubles the field variables along a closed time contour running forward from t<sub>0</sub> to +∞ and backward to t<sub>0</sub>, weighting the initial state by a general density matrix ρ(t<sub>0</sub>).

**Problem.** Real-time expectation values Tr\[ρ(t<sub>0</sub>) O(t)\] of arbitrary driven or out-of-equilibrium systems obey standard Wick contractions and Dyson equations with a 2×2 Keldysh matrix propagator, without assuming asymptotic adiabatic vacua.

**How the definition helps.** Because the backward branch represents U†(t, t<sub>0</sub>) while the forward branch represents U(t, t<sub>0</sub>), every causal expectation value is a single contour-ordered generating functional with Z\[0\] = Tr ρ = 1 automatically (our own). Extracting kinetic transport equations requires the Wigner gradient expansion.

**Wikipedia:** [Keldysh formalism](https://en.wikipedia.org/wiki/Keldysh_formalism). It says: “In non-equilibrium physics, the Keldysh formalism or Keldysh–Schwinger formalism is a general framework for describing the quantum mechanical evolution of a system in a non-equilibrium state or systems subject to time varying external fields”

**Sources:**

- L. V. Keldysh, Diagram technique for nonequilibrium processes, Sov. Phys. JETP 20 (1965), 1018–1026

### The Hadamard microlocal condition makes two-point differences smooth

**Remember:** Confining two-point singularities to future null-geodesic pairs cancels singularities in state differences.

*True by definition.* Rank \#12873. MSC 81T20 (Quantum field theory on curved space or space-time backgrounds). arXiv math-ph, hep-th. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A two-point distribution is Hadamard if its wave front set is exactly the pairs (x,k; y,−l) where a null geodesic joins x to y. Here k is future-directed and tangent to it, and l is the parallel transport of k to y. So its singular directions point to the future in the first argument and to the past in the second.

**Problem.** Consider the same free real scalar field on a globally hyperbolic spacetime, where a spatial slice determines evolution. Any two Hadamard two-point functions differ by a smooth function.

**How the definition helps.** Two Hadamard functions have the same antisymmetric part, the commutator, so their difference is symmetric (our own proof). Swapping the arguments turns future-first singular pairs into past-first ones, which the Hadamard condition excludes, so the difference has none. An empty wave front set means the difference is smooth.

**nLab:** [Hadamard distribution](https://ncatlab.org/nlab/show/Hadamard+distribution). It says: “the wave front set is one causal half that of the causal propagator”

**Sources:**

- [Marek Radzikowski, Micro-local approach to the Hadamard condition in quantum field theory on curved space-time (1996)](https://doi.org/10.1007/BF02100096)

### Higher-spin gauge symmetries nearly fix AdS higher-spin interactions

**Remember:** Treating massless spin s &gt; 2 fields as gauge fields of an infinite symmetry algebra fixes AdS dynamics tightly.

*Makes the theorem clean to state or prove.* Rank \#13289. MSC 81T11 (Higher spin theories), 81T35. arXiv hep-th. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A higher-spin theory is a relativistic field theory containing massless gauge fields of spin greater than two alongside a spin-two graviton, governed by an infinite-dimensional higher-spin gauge algebra.

**Problem.** While flat-space S-matrix no-go theorems obstruct interacting massless higher-spin fields, on anti-de Sitter backgrounds the infinite gauge symmetry constrains the consistent interacting equations almost uniquely.

**How the definition helps.** Making every massless spin s &gt; 2 a gauge field forces the symmetry algebra to close only with an infinite tower of spins and a nonzero cosmological constant, turning consistency into an algebraic representation problem (our own). Constructing nonlinear field equations and boundary duals requires Vasiliev's unfolded formalism and AdS/CFT matching.

**Wikipedia:** [Higher-spin theory](https://en.wikipedia.org/wiki/Higher-spin_theory). It says: “Higher-spin theory or higher-spin gravity is a common name for field theories that contain massless fields of spin greater than two. Massless fields are gauge fields and the theories should be (almost) completely fixed by these higher-spin symmetries.”

**Sources:**

- M. A. Vasiliev, Consistent equation for interacting gauge fields of all spins in (3+1)-dimensions, Phys. Lett. B 243 (1990), 378–382

### Flat Pfaffian line holonomy detects global gauge anomalies

**Remember:** When local anomalies vanish, −1 holonomy of the flat fermion Pfaffian line around gauge loops flags global anomalies.

*Makes the theorem clean to state or prove.* Rank \#12543. MSC 81T50 (Anomalies in quantum field theory). arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The sign holonomy of a flat real line bundle is the sign by which transport around a based loop acts on the base fiber. Flatness makes this sign depend only on the homotopy class of the loop. The Pfaffian line is the real line bundle over gauge fields modulo gauge transformations in which the fermion path integral takes its values.

**Problem.** For one four-dimensional Weyl fermion in the defining SU(2) representation, the flat Pfaffian line has sign holonomy −1 around a gauge loop on the four-sphere. The loop closes by a gauge transformation in the nonidentity component.

**How the definition helps.** Flatness removes the local anomaly but leaves this sign as a global invariant that transport can measure. In our own explanation, the two gauge components match the two homotopy classes of maps from the four-sphere to SU(2). Witten computes the sign from the parity of the spectral crossings along the path.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “the actions of gauge symmetries in the identity component and the disconnected component of the gauge group on a physical state differ by a sign.”

**Sources:**

- [Edward Witten, An SU(2) anomaly](https://doi.org/10.1016/0370-2693(82)90728-6)
- [Xianzhe Dai and Daniel S. Freed, Eta-invariants and determinant lines](https://doi.org/10.1063/1.530747)

### Locally constant prefactorization algebras on ℝ are associative algebras

**Remember:** Nested interval isomorphisms plus coherent disjoint-interval multiplications yield an associative algebra on ℝ.

*True by definition.* Rank \#13008. MSC 81T70 (Quantization in field theory; cohomological methods), 18M60. arXiv math.QA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A prefactorization algebra F on ℝ gives a vector space F(U) for each open set U. It also gives a map F(U₁) ⊗ … ⊗ F(Uₙ) → F(V) whenever the Uᵢ are pairwise disjoint opens inside V, and these maps compose. F is locally constant if F(I) → F(J) is an isomorphism for every inclusion of open intervals I ⊂ J.

**Problem.** For a locally constant prefactorization algebra F on ℝ, the space A = F((0,1)) is a unital associative algebra, with product given by a left and a right subinterval. Every associative algebra arises this way.

**How the definition helps.** Associativity is the composition axiom: the map for (0,⅓), (⅓,⅔), (⅔,1) inside (0,1) factors both through (0,⅔) and through (⅓,1) (our own). Local constancy identifies the values on all intervals, so the product does not depend on the chosen subintervals (our own). Conversely, an associative algebra A gives such an F: every interval gets A, and disjoint intervals multiply in their order on the line (our own). The deeper work is the homotopy version, where locally constant factorization algebras on ℝ correspond to A∞-algebras.

**Wikipedia:** [Factorization algebra](https://en.wikipedia.org/wiki/Factorization_algebra). It says: “Any associative algebra A can be realized as a prefactorization algebra Aᶠ on ℝ.”

**Sources:**

- [Kevin Costello, Owen Gwilliam, Factorization Algebras in Quantum Field Theory, Volume 1, Cambridge University Press (2016)](https://doi.org/10.1017/9781316678626)

### Causal perturbation theory bakes causal factorization into the S-matrix

**Remember:** Axiomatizing S(F + G) = S(F)S(G) on causally ordered supports builds renormalized products inductively.

*True by definition.* Rank \#6780. MSC 81T15 (Perturbative methods of renormalization applied to problems in quantum field theory). arXiv math-ph, hep-th. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A perturbative S-matrix maps local interactions to formal series of observables. Its causal factorization axiom requires S(F+G) = S(F)S(G) whenever no point of supp F lies in the causal past of supp G.

**Problem.** Perturbative S-matrices satisfying these axioms exist, and each one factorizes over causally ordered regions.

**How the definition helps.** The axiom directly gives factorization for causally ordered interactions. The Epstein–Glaser existence theorem constructs perturbative S-matrices inductively by extending distributions across coincident points. This extension is the renormalization step.

**nLab:** [A first idea of quantum field theory -- Interacting quantum fields](https://ncatlab.org/nlab/show/A+first+idea+of+quantum+field+theory+--+Interacting+quantum+fields), [causal perturbation theory](https://ncatlab.org/nlab/show/causal+perturbation+theory), [S-matrix](https://ncatlab.org/nlab/show/S-matrix). It says: “the axioms of causal perturbation theory directly prescribe the desired factorization property, without insisting that it derives from an actual integration.”

**Sources:**

- [Henri Epstein, Vladimir Glaser, The role of locality in perturbation theory, Annales de l'Institut Henri Poincaré A 19 (1973) 211](https://www.numdam.org/item/AIHPA_1973__19_3_211_0/)

### Localized DHR endomorphisms make superselection fusion associative

**Remember:** Representing charges as localized endomorphisms fuses them by ordinary composition, which is associative.

*True by definition.* Rank \#13096. MSC 81T05 (Axiomatic quantum field theory; operator algebras). arXiv math-ph, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A localized charge is a unital \*-endomorphism of the observable algebra that fixes every observable spacelike separated from some double cone. It is transportable if every double cone has an equivalent charge localized there. Fusion of charges is composition of these maps of one algebra to itself.

**Problem.** On a Haag-dual Minkowski net, fusion of localized, transportable charge endomorphisms is strictly associative. Haag duality means each double-cone algebra contains every bounded operator commuting with its spacelike exterior.

**How the definition helps.** Composition of maps is strictly associative, so both groupings of three charges give the same endomorphism. Representations on separate Hilbert spaces cannot in general be composed (our own comparison). The Doplicher–Haag–Roberts theorem realizes admissible representations as these endomorphisms under Haag duality.

**nLab:** [DHR category](https://ncatlab.org/nlab/show/DHR+category). It says: “left and right unitor and the associator are the identities”

**Sources:**

- [Sergio Doplicher, Rudolf Haag and John E. Roberts, Local observables and particle statistics I](https://doi.org/10.1007/BF01877742)

### Even self-dual lattices guarantee modular invariance of string vacua

**Remember:** Evenness fixes T-invariance and self-duality fixes S-invariance via Poisson summation, making torus sums modular.

*Rules out counterexamples.* Rank \#13422. MSC 81T30 (String and superstring theories; other extended objects (e.g., branes) in quantum field theory), 81T40. arXiv hep-th. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On ℝᵈ × ℝᵈ use the form B((x,y),(u,v)) = x·u − y·v. A full lattice Λ is even if every B(a,a) is an even integer. It is self-dual if Λ is exactly the set of vectors b with B(a,b) ∈ ℤ for all a in Λ.

**Problem.** For Im τ &gt; 0, sum exp(πiτ‖x‖² − πiτ̄‖y‖²) over (x,y) in Λ and divide by \|η(τ)\|²ᵈ, using the Dedekind eta function. For even self-dual Λ this partition function is invariant under τ ↦ τ + 1 and τ ↦ −1/τ.

**How the definition helps.** Under τ ↦ τ + 1 each term gains the phase exp(πiB(a,a)), which evenness makes 1. Under τ ↦ −1/τ, Poisson summation gives the sum over the dual lattice, Λ itself by self-duality, and the eta factors cancel the powers of τ and τ̄. Our own counterexample, the odd lattice with form (1,−1), has a term that changes sign under the shift.

**Paper or page:** [Non-Chiral Vertex Operator Algebra Associated To Lorentzian Lattices And Narain CFTs](https://arxiv.org/abs/2312.16296v2). It says: “is a modular invariant non-chiral CFT.”

**Sources:**

- [Non-Chiral Vertex Operator Algebra Associated To Lorentzian Lattices And Narain CFTs](https://arxiv.org/abs/2312.16296v2)

### Quantum BV cohomology turns expectation values into cohomology classes

**Remember:** Transporting d across contraction with e<sup>S/ℏ</sup>μ identifies degree-0 BV cohomology with top de Rham integration ⟨f⟩.

*True by definition.* Rank \#12805. MSC 81T70 (Quantization in field theory; cohomological methods), 58A12. arXiv math-ph, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let X be a closed connected oriented n-manifold with volume form μ<sub>S</sub> = e<sup>S/ħ</sup>μ. Contraction with μ<sub>S</sub> matches k-vector fields with (n − k)-forms. The BV operator Δ on polyvector fields is the de Rham differential moved across this matching.

**Problem.** For a function f, its class in the degree-0 BV cohomology is ⟨f⟩ times the class of 1. Here ⟨f⟩ = ∫ f μ<sub>S</sub> / ∫ μ<sub>S</sub> is the expectation value of f.

**How the definition helps.** Under the matching, functions are top forms, so degree-0 BV cohomology is the top de Rham cohomology Hⁿ(X) ≅ ℝ, detected by integration. So f − ⟨f⟩ is a divergence, because (f − ⟨f⟩)μ<sub>S</sub> has integral zero and is therefore exact (our own). The work moves into Δ being d by construction and into the fact that top cohomology of a closed connected oriented manifold is ℝ.

**nLab:** [BV-BRST formalism](https://ncatlab.org/nlab/show/BV-BRST+formalism). It says: “regard the cochain cohomology of the deformed complex as the definition of quantum expectation values of observables.”

**Sources:** none listed.

### The pentagon axiom makes Turaev–Viro 3-manifold sums triangulation-free

**Remember:** Assigning fusion associator entries to tetrahedra makes the pentagon identity enforce the 2–3 Pachner move.

*Makes the theorem clean to state or prove.* Rank \#13354. MSC 81T45 (Topological field theories in quantum mechanics). arXiv math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Turaev–Viro weight of a tetrahedron is a matrix coefficient of the associator, the map that rebrackets a triple tensor product. The category is spherical fusion over ℂ, with finitely many simple labels, duals and equal left and right traces. Trace pairings on triangle spaces normalize the weights.

**Problem.** Fix the labels and face data on the boundary of a bipyramid in the Turaev–Viro state sum. The two-tetrahedron contraction equals the three-tetrahedron contraction summed over the new edge label with its quantum dimension.

**How the definition helps.** The pentagon identity equates the two ways of rebracketing four tensor factors, and these two routes are the two- and three-tetrahedron contractions (our own). Summing over intermediate labels is matrix multiplication, and the trace pairings give the quantum dimension on the new edge (our own).

**nLab:** [Turaev-Viro model](https://ncatlab.org/nlab/show/Turaev-Viro+model). It says: “is a 3d TQFT construction induced from a spherical category/fusion category C.”

**Sources:**

- [Barrett and Westbury, Invariants of piecewise-linear 3-manifolds](https://doi.org/10.1090/S0002-9947-96-01660-1)

### The time-slice axiom lets Cauchy inclusions compare spacetime dynamics

**Remember:** Requiring any Cauchy-surface neighborhood to generate the full algebra turns causal evolution into isomorphisms.

*Makes the theorem clean to state or prove.* Rank \#13367. MSC 81T20 (Quantum field theory on curved space or space-time backgrounds), 81T05. arXiv math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Consider a theory that assigns an algebra of observables to each spacetime and a map to each causal inclusion. The time slice axiom makes the inclusion map invertible whenever the smaller region contains a Cauchy surface of the larger. A Cauchy surface meets every inextendible causal path exactly once.

**Problem.** Let a theory on globally hyperbolic spacetimes, those with a Cauchy surface, satisfy the time slice axiom. Then each compactly supported metric change that keeps the spacetime globally hyperbolic gives an automorphism of the original observable algebra.

**How the definition helps.** An unchanged past region and an unchanged future region each contain Cauchy surfaces for both metrics, so their inclusion maps are invertible (our own construction). Passing from the old algebra to the new one through the past region, and back through the future region, gives the automorphism.

**nLab:** [time slice axiom](https://ncatlab.org/nlab/show/time+slice+axiom). It says: “if whenever a causal inclusion of Lorentzian spaces O₁ ↪︎ O₂ is such that O₁ contains a Cauchy surface of O₂ then A(O₁ ↪︎ O₂) is an isomorphism.”

**Sources:**

- [Romeo Brunetti, Klaus Fredenhagen and Rainer Verch, The Generally Covariant Locality Principle (2003)](https://doi.org/10.1007/s00220-003-0815-7)

### Equivariant Borel–Moore homology defines the SUSY Coulomb branch

**Remember:** Spec of G(𝒪)-equivariant Borel–Moore homology of BFN triples computes pure torus Coulomb branches directly as T\*T∨.

*True by definition.* Rank \#12675. MSC 81T60 (Supersymmetric field theories in quantum mechanics), 55N91, 22E67. arXiv math.RT, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let G be a complex reductive group and N a representation, called the matter. Braverman, Finkelberg and Nakajima define the Coulomb branch as the spectrum of the G(𝒪)-equivariant Borel–Moore homology of a space ℛ of triples, with convolution product. For N = 0, ℛ is the affine Grassmannian of G.

**Problem.** For a complex torus T and no matter, the Coulomb branch is 𝔱 × T∨, the cotangent bundle of the dual torus.

**How the definition helps.** The reduced affine Grassmannian of T is the discrete lattice X\_\*(T), and each point contributes H<sub>T</sub>(pt) = ℂ\[𝔱\] (our own). Convolution adds lattice points, so the ring is ℂ\[𝔱\] ⊗ ℂ\[X\_\*(T)\], and ℂ\[X\_\*(T)\] is the coordinate ring of the dual torus T∨ (our own). For nonabelian G with matter the work returns: Euler classes of the matter enter the products, and one needs commutativity and finite generation (our own).

**nLab:** [Coulomb branch](https://ncatlab.org/nlab/show/Coulomb+branch). It says: “If N=0, this gives the Bezrukavnikov-Finkelberg-Mirkovic (BFM) space for the Langlands dual ᴸG.”

**Sources:**

- [A. Braverman, M. Finkelberg, H. Nakajima, Towards a mathematical definition of Coulomb branches of 3-dimensional N = 4 gauge theories, II, Adv. Theor. Math. Phys. 22 (2018) 1071–1147](https://doi.org/10.4310/ATMP.2018.v22.n5.a1)

### First Symanzik polynomials expose leading subgraph UV scaling

**Remember:** Summing edge products outside spanning trees makes scaling subgraph γ by t factor out t<sup>loops(γ)</sup> Ψ(γ)Ψ(G/γ).

*True by definition.* Rank \#13324. MSC 81T18 (Feynman diagrams). arXiv math-ph, hep-th. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** The first Symanzik polynomial Ψ of a finite connected graph G sums, over all spanning trees, the product of the edge variables outside the tree. For a connected subgraph γ, the quotient G/γ contracts γ to one vertex and discards its edges.

**Problem.** Scale every edge variable of a connected subgraph γ of G by t. Then the lowest power of t in Ψ is the number of independent cycles of γ, and its coefficient is Ψ(γ)Ψ(G/γ).

**How the definition helps.** The power of t in a tree's monomial counts the edges of γ outside the tree (our own proof). A spanning tree omits at least as many edges of γ as γ has independent cycles (our own remark). Equality holds exactly when the tree restricts to a spanning tree of γ, and such trees are pairs of spanning trees of γ and G/γ. Their monomials multiply to give Ψ(γ)Ψ(G/γ).

**Paper or page:** [Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2). It says: “z<sub>\\Psi \_G</sub>(\\gamma ) &amp;= \\ell (\\gamma )”

**Sources:**

- [Michael Borinsky, Tropical Monte Carlo quadrature for Feynman integrals](https://arxiv.org/abs/2008.12310v2)
- [Spencer Bloch, Hélène Esnault and Dirk Kreimer, On Motives Associated to Graph Polynomials (2006)](https://doi.org/10.1007/s00220-006-0040-2)

### Unitarity plus Lehmann-ellipse analyticity caps cross sections by the Froissart bound

**Remember:** Analyticity in the t-plane up to 4m\_π² forces high partial waves to decay exponentially, capping σ<sub>tot</sub>(s) ≤ C (ln s)².

*Makes the theorem clean to state or prove.* Rank \#12788. MSC 81U30 (Dispersion theory, dispersion relations arising in quantum theory), 81U20. arXiv hep-th, math-ph. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** In massive relativistic scattering theory, Martin–Lehmann analyticity states that the scattering amplitude A(s, t) is holomorphic in the momentum-transfer variable t inside an ellipse extending to the lightest two-particle threshold t = 4m\_π².

**Problem.** Combining this analyticity with polynomial boundedness and partial-wave unitarity \|a<sub>l</sub>(s)\| ≤ 1 proves the Froissart–Martin bound: total cross sections cannot grow faster than σ<sub>tot</sub>(s) ≤ (π/m\_π²) (ln(s/s<sub>0</sub>))² as s → ∞.

**How the definition helps.** Exponential decay of Legendre coefficients outside the analyticity ellipse truncates effective angular momenta at L<sub>max</sub> \~ (√s / 2m\_π) ln s, and summing the unitarity bound 2l + 1 up to L<sub>max</sub> gives (ln s)² directly (our own). Deriving the analyticity ellipse from local QFT axioms was Martin's breakthrough.

**Wikipedia:** [Froissart bound](https://en.wikipedia.org/wiki/Froissart_bound). It says: “In particle physics the Froissart bound, or Froissart limit, is a generic constraint that the total scattering cross section of two colliding high-energy particles cannot increase faster than c ln²(s), with c a normalization constant and s the square of the center-of-mass energy”

**Sources:**

- M. Froissart, Asymptotic Behavior and Subtractions in the Mandelstam Representation, Phys. Rev. 123 (1961), 1053–1057

### Ashtekar connection variables recast canonical gravity in Yang–Mills phase space

**Remember:** Trading the 3-metric and curvature for an SU(2) connection and densitized triad turns gravity constraints polynomial.

*Makes the theorem clean to state or prove.* Rank \#9916. MSC 81V17 (Gravitational interaction in quantum theory), 83C45. arXiv gr-qc, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Ashtekar's canonical variables replace the spatial 3-metric q<sub>ab</sub> and conjugate extrinsic curvature K<sub>ab</sub> of ADM gravity with an SU(2) gauge connection A<sub>a</sub><sup>i</sup> and its canonically conjugate densitized triad E<sub>i</sub><sup>a</sup>.

**Problem.** In Ashtekar variables, general relativity's phase space embeds directly into SU(2) Yang–Mills theory and all gravitational constraints become low-order polynomials, enabling background-independent loop quantization.

**How the definition helps.** Expressing curvature through a self-dual spin connection eliminates the non-polynomial √det(q) and inverse-metric factors from the ADM Hamiltonian constraint immediately (our own). Imposing reality conditions (or working with real Barbero–Immirzi variables) carries the remaining analytic work.

**Wikipedia:** [Ashtekar variables](https://en.wikipedia.org/wiki/Ashtekar_variables). It says: “In 1986 Abhay Ashtekar introduced a new set of canonical variables, Ashtekar (new) variables to represent an unusual way of rewriting the metric canonical variables on the three-dimensional spatial slices in terms of an SU(2) gauge field and its complementary variable.”

**Sources:**

- A. Ashtekar, New Variables for Classical and Quantum Gravity, Phys. Rev. Lett. 57 (1986), 2244–2247

### The Wheeler–DeWitt constraint encodes quantum diffeomorphism invariance as H\|Ψ⟩ = 0

**Remember:** Promoting the ADM Hamiltonian constraint to H\|Ψ\[g\]⟩ = 0 turns canonical quantum gravity into a timeless wave equation.

*Makes the theorem clean to state or prove.* Rank \#10386. MSC 81V17 (Gravitational interaction in quantum theory), 83C45. arXiv gr-qc, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In canonical quantum gravity, the Wheeler–DeWitt equation Ĥ Ψ\[q<sub>ab</sub>\] = 0 imposes Dirac quantization of general relativity's ADM Hamiltonian constraint on wave functionals of the 3-dimensional spatial metric q<sub>ab</sub>.

**Problem.** Because time reparametrization is a gauge symmetry of general relativity, physical gravitational wave functionals are annihilated by Ĥ and depend solely on 3-geometry rather than an external coordinate time.

**How the definition helps.** Dirac's constraint quantization turns first-class classical constraints H = 0 directly into operator conditions Ĥ\|Ψ⟩ = 0 on physical states, making diffeomorphism invariance manifest (our own). Defining operator ordering, regularization, and a physical inner product on superspace remains a central open problem.

**Wikipedia:** [Wheeler–DeWitt equation](https://en.wikipedia.org/wiki/Wheeler%E2%80%93DeWitt_equation). It says: “In this approach, time plays a role different from what it does in non-relativistic quantum mechanics, leading to the so-called "problem of time". More specifically, the equation describes the quantum version of the Hamiltonian constraint using metric variables.”

**Sources:**

- B. S. DeWitt, Quantum Theory of Gravity. I. The Canonical Theory, Phys. Rev. 160 (1967), 1113–1148

### Spin networks form a gauge-invariant basis diagonalizing quantum area and volume

**Remember:** Labeling graph edges by SU(2) spins j<sub>e</sub> and vertices by intertwiners builds LQG states with discrete area √(j(j+1)).

*Makes the theorem clean to state or prove.* Rank \#9365. MSC 81V17 (Gravitational interaction in quantum theory), 83C45. arXiv gr-qc, math-ph. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A spin network state in loop quantum gravity is a gauge-invariant functional of an SU(2) connection defined by an embedded graph whose edges carry irreducible SU(2) spin representations j<sub>e</sub> and whose vertices carry invariant intertwiners.

**Problem.** Spin networks form an orthonormal basis of the kinematical Hilbert space of loop quantum gravity in which geometric area operators are diagonal with discrete spectra proportional to ∑ √(j<sub>e</sub>(j<sub>e</sub> + 1)) ℓ<sub>P</sub>².

**How the definition helps.** By the Peter–Weyl theorem on SU(2), spin-labeled edge holonomies contracted with vertex intertwiners span all gauge-invariant cylindrical functions orthogonally, and the flux-squared area operator acts directly as the SU(2) Casimir j(j+1) on each pierced edge (our own). Solving the Hamiltonian dynamics on spin networks remains open.

**Wikipedia:** [Spin network](https://en.wikipedia.org/wiki/Spin_network). It says: “Spin networks have since been applied to the theory of quantum gravity by Carlo Rovelli, Lee Smolin, Jorge Pullin, Rodolfo Gambini and others. Spin networks can also be used to construct a particular functional on the space of connections which is invariant under local gauge transformations.”

**Sources:**

- C. Rovelli and L. Smolin, Spin networks and quantum gravity, Phys. Rev. D 52 (1995), 5743–5759
