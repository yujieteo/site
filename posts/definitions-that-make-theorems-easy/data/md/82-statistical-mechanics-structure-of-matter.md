### Partition function logs make independent free energies add

**Remember:** Defining Z = ∑ exp(−E/(kT)) and F = −kT ln Z makes independent partition functions multiply so free energies add.

*True by definition.* Rank \#685. MSC 82B30 (Statistical thermodynamics), 82B05. arXiv cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** At temperature T &gt; 0, the partition function Z sums exp(−E/(kT)) over states of energy E, with k Boltzmann's constant. The Helmholtz free energy is −kT log Z.

**Problem.** At a common temperature, the Helmholtz free energies of two independent finite systems add when their energies add.

**How the definition helps.** For independent systems the joint states are pairs and energies add, so the weights multiply and Z factors (our own). The logarithm then makes the free energies add (our own).

**nLab:** [partition function](https://ncatlab.org/nlab/show/partition+function). It says: “sum over all states Ψ of the system and weigh each one by its energy EΨ.”

**Wikipedia:** [Partition function (statistical mechanics)](https://en.wikipedia.org/wiki/Partition_function_%28statistical_mechanics%29). It says: “the partition function of the entire system is the product of the individual partition functions”

**Sources:** none listed.

### Boltzmann's logarithm makes microcanonical entropy additive

**Remember:** Defining entropy as S = k ln Ω turns multiplicative microstate counts of independent systems into additive entropy.

*True by definition.* Rank \#853. MSC 82B03 (Foundations of equilibrium statistical mechanics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the microcanonical ensemble at fixed energy, every accessible microstate has equal weight, and Ω is the number of microstates matching a macrostate. Boltzmann's entropy formula defines the entropy of that macrostate as S = k ln Ω, where k is Boltzmann's constant.

**Problem.** For two weakly coupled independent systems with multiplicities Ω<sub>1</sub> and Ω<sub>2</sub>, the composite entropy equals the sum S<sub>1</sub> + S<sub>2</sub>, and equilibrium maximizes total entropy.

**How the definition helps.** Independent subsystems combine multiplicatively (Ω = Ω<sub>1</sub> Ω<sub>2</sub>), so taking the logarithm immediately turns products into sums S = k ln Ω<sub>1</sub> + k ln Ω<sub>2</sub> (our own). Maximizing microstate count among macroscopic partitions then reduces to maximizing S (our own). Defining Ω precisely for continuous phase space requires a phase-space cell scale h (our own).

**Wikipedia:** [Boltzmann's entropy formula](https://en.wikipedia.org/wiki/Boltzmann%27s_entropy_formula). It says: “Boltzmann's entropy formula is a probability equation relating the entropy S of an ideal gas to the multiplicity (commonly denoted as Ω or W), the number of real microstates corresponding to the gas's macrostate”

**Sources:**

- L. Boltzmann, Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung (1877)
- M. Planck, Über das Gesetz der Energieverteilung im Normalspectrum (1901)

### Legendre transforms trade fixed constraints for conjugate fields

**Remember:** Trading an extensive coordinate for its slope turns constrained equilibrium into unconstrained minimization.

*True by definition.* Rank \#1452. MSC 82B30 (Statistical thermodynamics), 82B05. arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a convex function f(x), its Legendre–Fenchel transform f\*(p) = sup<sub>x</sub> (px − f(x)) replaces the extensive coordinate x by its conjugate slope p = ∂f/∂x. In thermodynamics, applying this transform to internal energy U(S, V, N) produces Helmholtz free energy F(T, V, N), enthalpy H(S, P, N), and Gibbs free energy G(T, P, N).

**Problem.** When a system exchanges energy or volume with a reservoir at fixed T or P, equilibrium minimizes the Legendre-transformed potential (F or G) without external constraints, and applying the transform twice recovers any closed convex potential.

**How the definition helps.** Subtracting TS or adding PV absorbs the reservoir's entropy change directly into a single potential of the system alone, trading a constrained maximization of total entropy for unconstrained minimization (our own). Convex duality makes the map involutive on convex hulls, encoding ensemble equivalence as Legendre duality between entropy and free energy (our own). Nonconvex finite-volume entropies flatten onto their convex envelope under double Legendre transform, revealing phase coexistence (our own).

**Wikipedia:** [Legendre transformation](https://en.wikipedia.org/wiki/Legendre_transformation). It says: “In physical problems, the Legendre transform is used to convert functions of one quantity (such as position, pressure, or temperature) into functions of the conjugate quantity (momentum, volume, and entropy, respectively).”

**Sources:**

- H. B. Callen, Thermodynamics and an Introduction to Thermostatistics (1985)
- H. Touchette, Legendre–Fenchel transforms in a nutshell (2005)

### Chemical potential decouples fixed-particle constraints

**Remember:** Weighting particles by fugacity z = exp(βμ) drops fixed-N constraints so noninteracting modes factor cleanly.

*True by definition.* Rank \#1759. MSC 82B05 (Classical equilibrium statistical mechanics (general)), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The grand canonical ensemble lets an open system exchange both energy and particles with a reservoir at inverse temperature β and chemical potential μ. A microstate of energy E and particle number N receives weight exp(−β(E − μN)), summed over all N ≥ 0.

**Problem.** For noninteracting particles occupying independent single-particle modes, the grand partition function factors into a product of single-mode sums, avoiding the hard combinatorial sum over partitions of a fixed total N.

**How the definition helps.** Summing unconstrained occupation numbers independently per mode removes the global constraint ∑ n<sub>i</sub> = N that couples modes in the canonical ensemble (our own). Each mode then contributes a closed-form factor whose logarithm yields its mean occupation by differentiation in μ (our own). Recovering fixed-N thermodynamics requires checking ensemble equivalence in the thermodynamic limit (our own).

**Wikipedia:** [Grand canonical ensemble](https://en.wikipedia.org/wiki/Grand_canonical_ensemble). It says: “The system is said to be open in the sense that the system can exchange energy and particles with a reservoir, so that various possible states of the system can differ in both their total energy and total number of particles.”

**Sources:**

- J. W. Gibbs, Elementary Principles in Statistical Mechanics (1902)
- K. Huang, Statistical Mechanics (1987)

### Pauli exclusion caps mode counts and forms the Fermi sea

**Remember:** Capping each fermion mode occupation at 0 or 1 makes grand factors 1 + exp(−β(ε − μ)) finite for all μ.

*True by definition.* Rank \#2599. MSC 82B10 (Quantum equilibrium statistical mechanics (general)). arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In Fermi–Dirac statistics for noninteracting identical fermions, the Pauli exclusion principle restricts the occupation number n of each single-particle quantum state of energy ε to 0 or 1. Each mode therefore has grand canonical weight 1 + exp(−β(ε − μ)).

**Problem.** Every ideal fermion mode has a well-defined grand canonical law for all real chemical potentials μ, with mean occupation 1 / (exp(β(ε − μ)) + 1), which sharpens to a step function at the Fermi energy as T → 0.

**How the definition helps.** Truncating each mode sum to two terms (n = 0 and n = 1) eliminates convergence restrictions on μ automatically (our own). Differentiating ln(1 + exp(−β(ε − μ))) with respect to βμ yields the Fermi–Dirac occupation formula in one line (our own). Taking β → ∞ sends the occupation to 1 for ε &lt; μ and 0 for ε &gt; μ, producing the degenerate Fermi sea (our own).

**Wikipedia:** [Fermi–Dirac statistics](https://en.wikipedia.org/wiki/Fermi%E2%80%93Dirac_statistics). It says: “A result is the Fermi–Dirac distribution of particles over these states where no two particles can occupy the same state, which has a considerable effect on the properties of the system.”

**Sources:**

- E. Fermi, Sulla quantizzazione del gas perfetto monoatomico (1926)
- P. A. M. Dirac, On the Theory of Quantum Mechanics (1926)

### Counting swapped identical particles once resolves the Gibbs paradox

**Remember:** Identifying permuted states of N identical particles divides phase volume by N!, restoring extensive entropy.

*Rules out counterexamples.* Rank \#9561. MSC 82B03 (Foundations of equilibrium statistical mechanics), 82B05. arXiv cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In correct Boltzmann counting, states of identical particles that differ only by a permutation of the particles count as one state. For N particles, this divides the phase-space volume by N!.

**Problem.** In the thermodynamic limit, the classical ideal-gas entropy with Boltzmann counting is extensive. So two identical boxes at equal density and temperature have twice the entropy of one, and removing the partition leaves it unchanged.

**How the definition helps.** Dividing by N! subtracts k log N!, which by Stirling’s formula cancels the extra kN log N at fixed density (our own). The entropy is then proportional to N to leading order. Counting permutations separately instead gives a mixing term even for identical gases (our own).

**Wikipedia:** [Gibbs paradox](https://en.wikipedia.org/wiki/Gibbs_paradox). It says: “The paradox is averted by assuming the indistinguishability (at least effective indistinguishability) of the particles in the volume.”

**Sources:**

- [Jaynes, E. T. (1992). The Gibbs paradox. In Smith, Erickson and Neudorfer (eds.), Maximum Entropy and Bayesian Methods, Kluwer, 1–22.](https://bayes.wustl.edu/etj/articles/gibbs.paradox.pdf)

### Canonical weights give every quadratic mode (1/2)kT of energy

**Remember:** Integrating canonical Boltzmann weights by parts gives ⟨q ∂H/∂q⟩ = kT, so every quadratic mode averages (1/2)kT.

*True by definition.* Rank \#9608. MSC 82B05 (Classical equilibrium statistical mechanics (general)). arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In classical canonical equilibrium at temperature T, phase-space points x carry density proportional to exp(−H(x)/(kT)). A quadratic degree of freedom enters the Hamiltonian H solely as an additive term c x<sub>i</sub>² with c &gt; 0 over an unbounded coordinate.

**Problem.** In classical thermal equilibrium, every quadratic term in the Hamiltonian has average energy (1/2)kT, independent of mass, spring constant, or the rest of the system.

**How the definition helps.** Differentiating exp(−βH) with respect to x<sub>i</sub> produces −β(∂H/∂x<sub>i</sub>)exp(−βH), so one integration by parts with vanishing boundary terms gives ⟨x<sub>i</sub> ∂H/∂x<sub>i</sub>⟩ = kT (our own). For H containing c x<sub>i</sub>², Euler's relation x<sub>i</sub> ∂H/∂x<sub>i</sub> = 2 c x<sub>i</sub>² immediately yields ⟨c x<sub>i</sub>²⟩ = (1/2)kT (our own). Breakdown at low temperature occurs only when quantum discreteness replaces the classical integral (our own).

**Wikipedia:** [Equipartition theorem](https://en.wikipedia.org/wiki/Equipartition_theorem). It says: “The original idea of equipartition was that, in thermal equilibrium, energy is shared equally among all of its various forms”

**Sources:**

- L. Boltzmann, Einige allgemeine Sätze über Wärmegleichgewicht (1871)
- R. K. Pathria and P. D. Beale, Statistical Mechanics (2011)

### Excluded volume and mean-field attraction yield a minimal liquid–gas critical point

**Remember:** Shifting ideal-gas volume by −b and pressure by +a/v² yields a critical point and universal reduced law.

*True by definition.* Rank \#4075. MSC 82D05 (Statistical mechanics of gases), 82B26. arXiv cond-mat.stat-mech, physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The van der Waals equation of state (P + a/v²)(v − b) = RT corrects the ideal gas law by subtracting molecular excluded volume b per mole and adding a mean-field cohesive pressure a/v² from long-range attraction.

**Problem.** The van der Waals fluid exhibits a unique liquid–gas critical point (P<sub>c</sub>, v<sub>c</sub>, T<sub>c</sub>) where ∂P/∂v = ∂²P/∂v² = 0, and rescaling by critical values collapses every substance onto one parameter-free equation of state.

**How the definition helps.** Solving the cubic inflection condition directly yields T<sub>c</sub> = 8a/(27Rb), v<sub>c</sub> = 3b, P<sub>c</sub> = a/(27b²), and substituting reduced variables cancels both a and b completely (our own). Rigorously deriving the van der Waals equation plus Maxwell plateau requires Lebowitz–Penrose's Kac long-range limit (our own).

**Wikipedia:** [Van der Waals equation](https://en.wikipedia.org/wiki/Van_der_Waals_equation). It says: “It was the first successful thermodynamic model to treat fluids as being composed of molecules with finite size and with intermolecular interactions.”

**Sources:**

- J. D. van der Waals, Over de Continuiteit van den Gas- en Vloeistoftoestand (1873)

### Reciprocal-lattice momentum matching pins down constructive crystal diffraction

**Remember:** Requiring wavevector transfer Δk = G in the reciprocal lattice gives coherent plane-wave sums and Bragg's 2d sin θ = nλ.

*True by definition.* Rank \#4800. MSC 82D25 (Statistical mechanics of crystals), 74E15. arXiv cond-mat.mtrl-sci, physics.optics. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a crystal with lattice planes of spacing d and reciprocal lattice {G}, the Laue–Bragg condition requires the scattered wavevector transfer Δk = k' − k to equal a reciprocal-lattice vector G, equivalently 2d sin θ = nλ.

**Problem.** Coherent X-ray, neutron, or electron waves scattered by a periodic crystal interfere constructively only at discrete angles satisfying 2d sin θ = nλ, directly mapping the reciprocal lattice and crystal symmetry.

**How the definition helps.** The lattice sum ∑<sub>R</sub> e<sup>i Δk·R</sup> vanishes by phase cancellation unless Δk·R ∈ 2πℤ for every Bravais vector R, which is the exact definition of Δk ∈ {G}, and elastic scattering \|k'\| = \|k\| translates this immediately to 2d sin θ = nλ (our own). Solving the phase problem to invert diffracted intensities back to atomic coordinates inside the unit cell is the crystallographic challenge (our own).

**Wikipedia:** [Bragg's law](https://en.wikipedia.org/wiki/Bragg%27s_law). It says: “In many areas of science, Bragg's law – also known as Wulff–Bragg's condition or Laue–Bragg interference – is a special case of Laue diffraction that gives the angles for coherent scattering of waves from a large crystal lattice.”

**Sources:**

- W. H. Bragg and W. L. Bragg, The Reflection of X-rays by Crystals (1913)

### Self-consistent molecular fields produce Curie–Weiss susceptibility divergence

**Remember:** Adding a mean internal field λM to the external field shifts Curie's law M = (C/T)(H + λM), giving χ = C/(T − T<sub>C</sub>).

*True by definition.* Rank \#4862. MSC 82D40 (Statistical mechanics of magnetic materials), 82B26. arXiv cond-mat.stat-mech, cond-mat.mtrl-sci. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Weiss molecular-field theory, each magnetic moment experiences an effective field H<sub>eff</sub> = H + λM consisting of the applied field H plus an internal exchange field proportional to the average magnetization M.

**Problem.** Above the Curie temperature T<sub>C</sub> = λC, a ferromagnet's magnetic susceptibility obeys the Curie–Weiss law χ = C/(T − T<sub>C</sub>), diverging linearly at T<sub>C</sub> where spontaneous magnetization sets in.

**How the definition helps.** Substituting H<sub>eff</sub> = H + λM into the non-interacting Curie law M = (C/T)H<sub>eff</sub> and solving linearly for M/H yields χ = C/(T − λC) in one algebraic line (our own). Replacing mean-field γ = 1 with true 3D critical susceptibility exponents γ ≈ 1.24 requires fluctuation renormalization (our own).

**Wikipedia:** [Curie–Weiss law](https://en.wikipedia.org/wiki/Curie%E2%80%93Weiss_law). It says: “In magnetism, the Curie–Weiss law describes the magnetic susceptibility χ of a ferromagnet in the paramagnetic region above the Curie temperature: χ=CT−TC where C is a material-specific Curie constant, T is the absolute temperature, and TC is the Curie temperature, both measured in kelvin.”

**Sources:**

- P. Weiss, L'hypothèse du champ moléculaire et la propriété ferromagnétique (1907)

### Isotropy and axis independence force Gaussian gas velocities

**Remember:** Requiring a 3D velocity law to be rotation-invariant and factor across orthogonal axes uniquely forces a Gaussian.

*True by definition.* Rank \#6231. MSC 82D05 (Statistical mechanics of gases), 82B05. arXiv cond-mat.stat-mech, math-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Maxwell–Boltzmann velocity model for an ideal gas in equilibrium assumes the probability density f(v<sub>x</sub>, v<sub>y</sub>, v<sub>z</sub>) depends only on the speed squared v² = v<sub>x</sub>² + v<sub>y</sub>² + v<sub>z</sub>² (isotropy) and factors as g(v<sub>x</sub>)g(v<sub>y</sub>)g(v<sub>z</sub>) (independent orthogonal components).

**Problem.** Any continuous integrable velocity density satisfying both rotational invariance and independence of Cartesian components must be a centered Gaussian proportional to exp(−α v²).

**How the definition helps.** Equating φ(v<sub>x</sub>² + v<sub>y</sub>² + v<sub>z</sub>²) = g(v<sub>x</sub>)g(v<sub>y</sub>)g(v<sub>z</sub>) converts sums in the argument into products, which is Cauchy's exponential functional equation for ln g (our own). Continuity and integrability force ln g(u) = c − α u² with α &gt; 0, fixing the speed distribution up to temperature (our own). Relating α to m/(2kT) uses the ideal-gas pressure or canonical energy scale (our own).

**Wikipedia:** [Maxwell–Boltzmann distribution](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution). It says: “Mathematically, the Maxwell–Boltzmann distribution is the chi distribution with three degrees of freedom (the components of the velocity vector in Euclidean space), with a scale parameter measuring speeds in units proportional to the square root of T/m”

**Sources:**

- J. C. Maxwell, Illustrations of the dynamical theory of gases (1860)
- L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen (1872)

### Comparing thermal wavelength to spacing sharply separates classical and quantum gases

**Remember:** Defining λ<sub>th</sub> = h/√(2πmk<sub>B</sub> T) makes the phase-space density n λ<sub>th</sub>³ the exact dimensionless criterion for quantum degeneracy.

*True by definition.* Rank \#7157. MSC 82D05 (Statistical mechanics of gases), 82B10. arXiv cond-mat.stat-mech, cond-mat.quant-gas. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The thermal de Broglie wavelength of an ideal gas particle of mass m at temperature T is λ<sub>th</sub> = h / √(2π m k<sub>B</sub> T), the characteristic quantum wavepacket width at thermal momentum.

**Problem.** A gas obeys classical Maxwell–Boltzmann thermodynamics precisely when its phase-space density satisfies n λ<sub>th</sub>³ ≪ 1, while quantum degeneracy (Fermi pressure or Bose–Einstein condensation) sets in at n λ<sub>th</sub>³ \~ 1.

**How the definition helps.** Evaluating the classical single-particle translational partition function directly yields Z<sub>1</sub> = V / λ<sub>th</sub>³, so the fugacity scales as z ≈ n λ<sub>th</sub>³ and controls every quantum-statistical expansion term cleanly (our own). Computing interaction shifts to the degeneracy threshold n λ<sub>th</sub>³ = ζ(3/2) requires many-body perturbation theory (our own).

**Wikipedia:** [Thermal de Broglie wavelength](https://en.wikipedia.org/wiki/Thermal_de_Broglie_wavelength). It says: “In physics, the thermal de Broglie wavelength (λth, sometimes also denoted by Λ) is a measure of the uncertainty in location of a particle of thermodynamic average momentum in an ideal gas.”

**Sources:**

- R. K. Pathria and P. D. Beale, Statistical Mechanics (2011)

### Non-degenerate Boltzmann statistics make semiconductor carrier products doping-free

**Remember:** Multiplying n = N<sub>c</sub> exp(−(E<sub>c</sub>−μ)/kT) by p = N<sub>v</sub> exp(−(μ−E<sub>v</sub>)/kT) cancels the Fermi level μ identically, fixing n·p = n<sub>i</sub>².

*True by definition.* Rank \#7213. MSC 82D37 (Statistical mechanics of semiconductors), 82B05. arXiv cond-mat.mtrl-sci, cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a non-degenerate semiconductor (where the chemical potential μ lies several k<sub>B</sub> T inside the band gap E<sub>v</sub> &lt; μ &lt; E<sub>c</sub>), conduction electron and valence hole densities follow Boltzmann tails n = N<sub>c</sub> exp(−(E<sub>c</sub> − μ)/k<sub>B</sub> T) and p = N<sub>v</sub> exp(−(μ − E<sub>v</sub>)/k<sub>B</sub> T).

**Problem.** In thermal equilibrium, the product of electron and hole concentrations equals the square of the intrinsic carrier density n·p = n<sub>i</sub>² = N<sub>c</sub> N<sub>v</sub> exp(−E<sub>g</sub>/k<sub>B</sub> T), independent of donor or acceptor doping (semiconductor law of mass action).

**How the definition helps.** Multiplying the two Boltzmann exponentials cancels +μ/k<sub>B</sub> T against −μ/k<sub>B</sub> T immediately, leaving only the band gap E<sub>g</sub> = E<sub>c</sub> − E<sub>v</sub> and temperature T (our own). Combined with charge neutrality, this turns doping calculations into a single quadratic equation, though heavy degenerate doping requires full Fermi–Dirac integrals (our own).

**Wikipedia:** [Mass action law (electronics)](https://en.wikipedia.org/wiki/Mass_action_law_%28electronics%29). It says: “It states that, under thermal equilibrium, the product of the free electron concentration n and the free hole concentration p is equal to a constant square of intrinsic carrier concentration ni.”

**Sources:**

- C. Kittel, Introduction to Solid State Physics (2004)

### Relative entropy selects Boltzmann equilibrium uniquely

**Remember:** Writing F(q) − F(p) = kT ∑ q<sub>i</sub> ln(q<sub>i</sub>/p<sub>i</sub>) turns Gibbs equilibrium into the unique minimizer of free energy.

*True by definition.* Rank \#2306. MSC 82B05 (Classical equilibrium statistical mechanics (general)), 80A05. arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a finite list of energies Eᵢ and T &gt; 0, the Boltzmann probabilities pᵢ are proportional to exp(−Eᵢ/(kT)), with Boltzmann constant k. The free energy of a probability vector q is F(q) = ∑ᵢ qᵢEᵢ + kT∑ᵢ qᵢ ln qᵢ, counting zero terms as zero. Its relative entropy with respect to p is ∑ᵢ qᵢ ln(qᵢ/pᵢ), with the same convention.

**Problem.** At temperature T &gt; 0, the Boltzmann probabilities p uniquely minimize the free energy F over all probability vectors on the given states.

**How the definition helps.** Substituting the Boltzmann weights gives F(q) − F(p) = kT ∑ᵢ qᵢ ln(qᵢ/pᵢ), kT times the relative entropy (our own). Relative entropy is nonnegative and zero only when q = p, so p is the unique minimizer.

**nLab:** [Boltzmann distribution](https://ncatlab.org/nlab/show/Boltzmann+distribution). It says: “which maximizes the entropy subject to the constraint that the expectation value of the energy is fixed.”

**Sources:** none listed.

### Transfer matrices reduce 1D partition sums to eigenvalues

**Remember:** Encoding pair and field weights in a matrix T makes an N-site Ising ring partition function equal Tr(T<sup>N</sup>).

*True by definition.* Rank \#2805. MSC 82B23 (Exactly solvable models; Bethe ansatz), 82B20. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a uniform Ising ring with spins ±1 and inverse temperature β, the transfer matrix has entry T(s,t) = exp(−βE(s,t)). Here E(s,t) is the energy of one neighboring pair with spins s and t: their interaction plus half the field energy of each.

**Problem.** For a ring of N sites, the partition function equals the trace of the Nth power of T.

**How the definition helps.** Each configuration’s weight is a product of one T entry per edge, since each site’s field energy is split between its two edges (our own). Matrix multiplication sums over the interior spins, and the trace closes the ring by matching the first and last spin (our own).

**Wikipedia:** [Ising model](https://en.wikipedia.org/wiki/Ising_model). It says: “Z(β) = Tr(Vᴸ) = λ₁ᴸ + λ₂ᴸ”

**Sources:** none listed.

### Fixed-density infinite volume suppresses global fluctuations

**Remember:** Sending N, V → ∞ at fixed density N/V fixes intensive densities and shrinks global fluctuations as 1/√N.

*Makes the theorem clean to state or prove.* Rank \#3574. MSC 82B03 (Foundations of equilibrium statistical mechanics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The thermodynamic limit sends particle number N → ∞ and volume V → ∞ together with fixed density ρ = N/V, tracking intensive densities such as free energy per volume f = F/V.

**Problem.** In the thermodynamic limit of stable short-range systems, relative fluctuations of extensive observables vanish as O(1/√N), so microcanonical, canonical, and grand canonical ensembles yield identical equations of state.

**How the definition helps.** Scaling N and V proportionally keeps mean energy and entropy proportional to N while variances grow only as N, so standard deviations relative to means decay as 1/√N (our own). This sharp concentration collapses ensemble averages onto their most probable macrostate, making thermodynamics exact (our own). Proving existence of the limit requires stability and tempered decay of interactions (our own).

**Wikipedia:** [Thermodynamic limit](https://en.wikipedia.org/wiki/Thermodynamic_limit). It says: “The thermodynamic limit is defined as the limit of a system with a large volume, with the particle density held fixed: N → ∞, V → ∞, N/V = constant.”

**Sources:**

- D. Ruelle, Statistical Mechanics: Rigorous Results (1969)
- M. E. Fisher, The free energy of a macroscopic system (1964)

### Symmetry-invariant order-parameter expansions classify transitions

**Remember:** Expanding free energy in symmetry-allowed powers of an order parameter yields continuous transitions and exponents.

*True by definition.* Rank \#5097. MSC 82B26 (Phase transitions (general) in equilibrium statistical mechanics), 80A22, 74N10. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Landau theory introduces a macroscopic order parameter m that vanishes in the symmetric high-temperature phase and becomes nonzero when symmetry breaks. Near the transition, the free energy is expanded as a low-degree polynomial in symmetry-invariant powers of m, such as f(m) = a(T − T<sub>c</sub>)m² + b m⁴ with b &gt; 0.

**Problem.** Minimizing the Landau polynomial predicts a continuous transition at T<sub>c</sub> where m ∝ (T<sub>c</sub> − T)<sup>1/2</sup> below T<sub>c</sub>, susceptibility χ ∝ \|T − T<sub>c</sub>\|⁻¹ on both sides, and a first-order jump whenever symmetry permits a cubic term.

**How the definition helps.** Requiring invariance under the high-temperature symmetry group eliminates disallowed powers (such as odd powers for ℤ<sub>2</sub> magnets), leaving just two dominant terms near m = 0 (our own). Setting ∂f/∂m = 0 solves algebraically in one line for universal mean-field exponents β = 1/2, γ = 1, δ = 3 (our own). Accounting for long-wavelength fluctuations below the upper critical dimension requires the renormalization group (our own).

**Wikipedia:** [Landau theory](https://en.wikipedia.org/wiki/Landau_theory). It says: “it remains an exceptionally broad and powerful framework for phase transitions, and the associated concept of the order parameter as a descriptor of the essential character of the transition has proven transformative.”

**Sources:**

- L. D. Landau, On the theory of phase transitions (1937)
- L. D. Landau and E. M. Lifshitz, Statistical Physics, Part 1 (1980)

### Separating the ground mode reveals Bose–Einstein condensation

**Remember:** Splitting out the k = 0 mode before integrating excited states forces excess bosons into the ground state.

*True by definition.* Rank \#7454. MSC 82B10 (Quantum equilibrium statistical mechanics (general)), 82B26. arXiv cond-mat.quant-gas, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a 3D ideal Bose gas with single-particle energies ε<sub>k</sub> = ℏ²k²/(2m) and μ &lt; 0, one splits total particle number into N = N<sub>0</sub> + N<sub>ex</sub>, separating the ground-state occupation N<sub>0</sub> = 1/(exp(−βμ) − 1) from the continuum integral for excited states N<sub>ex</sub>.

**Problem.** Below a critical temperature T<sub>c</sub> determined by the density, a macroscopic fraction 1 − (T/T<sub>c</sub>)<sup>3/2</sup> of all bosons occupies the single ground state k = 0.

**How the definition helps.** Replacing the sum over all modes by an integral misses k = 0 because the 3D density of states √ε vanishes at ε = 0 (our own). Keeping N<sub>0</sub> explicit shows that N<sub>ex</sub>/V has a finite maximum at μ = 0, so any density above that cap must accumulate in N<sub>0</sub> as μ → 0⁻ (our own). Extending condensation to interacting bosons requires tracking off-diagonal long-range order (our own).

**Wikipedia:** [Bose–Einstein condensate](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_condensate). It says: “Under such conditions, a large fraction of bosons occupy the lowest quantum state, at which microscopic quantum-mechanical phenomena, particularly wavefunction interference, become apparent macroscopically.”

**Sources:**

- S. N. Bose, Plancks Gesetz und Lichtquantenhypothese (1924)
- A. Einstein, Quantentheorie des einatomigen idealen Gases (1925)

### Spin reversal pairs Lee–Yang partition polynomial zeros

**Remember:** Writing Z in z = exp(−2h) makes spin-flip symmetry reverse coefficients, pairing zeros as (z, 1/z).

*True by definition.* Rank \#10385. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B26. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For n spins ±1 in a common field h, let aₖ sum the interaction weights over configurations with exactly k down spins. With z = exp(−2h), the field polynomial ∑ₖ aₖzᵏ times exp(nh) is the partition function. Flipping every spin turns k down spins into n − k.

**Problem.** With spin-flip invariant interactions and a common field, the polynomial coefficients read the same in both directions. Thus its zeros occur in reciprocal pairs.

**How the definition helps.** Spin-flip invariance gives aₖ = aₙ₋ₖ, so z is a zero exactly when 1/z is, since a₀ = aₙ is nonzero (our own). For ferromagnetic pair interactions, which favor equal spins, the Lee–Yang theorem gives the stronger fact that every zero has modulus one (our own).

**Wikipedia:** [Lee–Yang theorem](https://en.wikipedia.org/wiki/Lee%E2%80%93Yang_theorem). It says: “With this change of variable the Lee–Yang theorem says that all zeros ρ lie on the unit circle.”

**Sources:**

- [T. D. Lee and C. N. Yang, Statistical Theory of Equations of State and Phase Transitions. II. Lattice Gas and Ising Model (1952)](https://doi.org/10.1103/PhysRev.87.410)

### Quadratic entropy production makes linear steady states minimize dissipation

**Remember:** Defining linear entropy production σ = ∑ L<sub>ij</sub> X<sub>i</sub> X<sub>j</sub> with symmetric positive L makes steady states minimize σ.

*True by definition.* Rank \#10420. MSC 82B35 (Irreversible thermodynamics, including Onsager-Machlup theory), 82C35, 80M30. arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the linear irreversible regime near equilibrium, thermodynamic fluxes J<sub>i</sub> = ∑<sub>j</sub> L<sub>ij</sub> X<sub>j</sub> depend linearly on driving forces X<sub>j</sub> via symmetric positive-definite Onsager coefficients L<sub>ij</sub>. The entropy production rate is the positive quadratic form σ = ∑<sub>i</sub> J<sub>i</sub> X<sub>i</sub> = ∑<sub>i,j</sub> L<sub>ij</sub> X<sub>i</sub> X<sub>j</sub>.

**Problem.** Under fixed external constraints that prevent full equilibrium, a linear irreversible system settles into a stationary state whose entropy production rate is minimal among states compatible with those constraints.

**How the definition helps.** Because L<sub>ij</sub> is symmetric and positive definite, setting the derivative of σ with respect to every unconstrained force X<sub>k</sub> to zero gives 2∑<sub>j</sub> L<sub>kj</sub> X<sub>j</sub> = 2 J<sub>k</sub> = 0, which is precisely the stationary condition of zero unconstrained flux (our own). Establishing Onsager symmetry L<sub>ij</sub> = L<sub>ji</sub> and identifying the linear regime from microscopic reversibility is where the physical work lies (our own).

**Wikipedia:** [Prigogine's theorem](https://en.wikipedia.org/wiki/Prigogine%27s_theorem). It says: “In a stationary state, the production of entropy inside a thermodynamic system with constant external parameters is minimal and constant.”

**Sources:**

- I. Prigogine, Introduction to Thermodynamics of Irreversible Processes (1955)

### Shared edge thresholds order percolation across all p

**Remember:** Assigning each edge one uniform U(0,1) threshold couples all percolation levels p at once, proving monotonicity.

*True by definition.* Rank \#11837. MSC 82B43 (Percolation). arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The standard coupling of bond percolation gives each edge of a finite or countable graph an independent uniform number between zero and one. At level p, the open edges are those whose number is at most p, so all levels use the same numbers.

**Problem.** For independent bond percolation, the probability of any measurable increasing event, one that stays true when more edges open, is nondecreasing in p.

**How the definition helps.** With shared numbers, the open set at level p lies inside the open set at every higher level (our own). So an increasing event that holds at p also holds above it (our own). At each level, edges are still open independently with probability p, so these are the percolation laws (our own).

**Wikipedia:** [Percolation theory](https://en.wikipedia.org/wiki/Percolation_theory). It says: “Since this probability is an increasing function of p (proof via coupling argument)”

**Sources:** none listed.

### Domain walls determine Ising spins up to global reversal

**Remember:** Recording edges where ±1 spins differ determines the spins up to global flip and meets every cycle evenly.

*True by definition. Confidence: medium.* Rank \#12147. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics). arXiv cond-mat.stat-mech, math.PR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The domain walls of an Ising configuration, with spins plus or minus one on the vertices of a graph, are the edges whose two endpoint spins differ.

**Problem.** On a finite connected graph with no fixed spins, an edge set is a set of domain walls exactly when it meets every cycle evenly. Each such set comes from exactly two spin configurations, which have equal probability at zero field.

**How the definition helps.** A closed path flips the spin once per wall, so it crosses walls evenly (our own). Conversely, even parity lets a walk from one vertex define the spins consistently, one configuration per starting sign (our own). Global reversal preserves every pair energy at zero field, so the two have equal probability (our own).

**Paper or page:** [A General Coupling for Ising Models and Beyond](https://arxiv.org/abs/2506.10765v1). It says: “the uniform assignment of a spin configuration consistent with the domain walls η”

**Sources:**

- [Ulrik Thinggaard Hansen, Jianping Jiang, Frederik Ravn Klausen, A General Coupling for Ising Models and Beyond](https://arxiv.org/abs/2506.10765v1)

### Canonical weights force heat capacity to be nonnegative

**Remember:** Exponential weights exp(−E/(kT)) turn d⟨E⟩/dT into Var(E)/(kT²), barring negative heat capacity in a heat bath.

*Rules out counterexamples.* Rank \#12946. MSC 82B05 (Classical equilibrium statistical mechanics (general)), 80A10. arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The canonical distribution describes a system in a heat bath at temperature T. It gives each state of energy E a probability proportional to exp(−E/(kT)), with k the Boltzmann constant.

**Problem.** In the canonical distribution on finitely many states with temperature-independent energies, at T &gt; 0, the heat capacity d⟨E⟩/dT equals the energy variance over kT². So it is nonnegative.

**How the definition helps.** Differentiating the exponential weights in T turns d⟨E⟩/dT into the energy variance over kT², which cannot be negative (our own). An isolated gravitating system can heat up as it loses energy, so its heat capacity can be negative. Its weights are not canonical, since it has no heat bath.

**Wikipedia:** [Heat capacity](https://en.wikipedia.org/wiki/Heat_capacity). It says: “If the system loses energy, for example, by radiating energy into space, the average kinetic energy actually increases.”

**Sources:**

- [D. Lynden-Bell and R. M. Lynden-Bell, On the negative specific heat paradox](https://doi.org/10.1093/mnras/181.3.405)

### Boson mode sums converge only below the ground energy

**Remember:** Ideal boson mode weights form geometric series converging if and only if μ lies below every mode energy.

*Rules out counterexamples.* Rank \#12961. MSC 82B10 (Quantum equilibrium statistical mechanics (general)). arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For finitely many ideal boson modes, a basis state gives each mode a nonnegative integer occupation n. Its grand canonical weight is the product over modes of exp(−β(ε − μ)n), for mode energy ε, inverse temperature β and chemical potential μ. The grand canonical law is the probability law proportional to these weights, which exists when their sum is finite.

**Problem.** For finitely many ideal boson modes at positive temperature, the grand canonical law exists exactly when μ is below the lowest mode energy. Each mode then has a geometric occupation law.

**How the definition helps.** The grand sum factors into one geometric series per mode, with ratio exp(−β(ε − μ)), which is below one exactly when μ &lt; ε (our own). At μ = ε every term is one, and above it the terms grow (our own). Normalizing each factor gives independent geometric occupation laws (our own).

**nLab:** [Fock space](https://ncatlab.org/nlab/show/Fock+space). It says: “its Fock space is the space of quantum states of arbitrarily many such particles.”

**Wikipedia:** [Bose–Einstein statistics](https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics). It says: “the grand partition function for bosons can be considered a geometric series and may be evaluated as such”

**Sources:** none listed.

### Pair distribution g(r) gives fluid thermodynamics by 1D integrals

**Remember:** Normalizing local density at radius r by bulk density turns pair-potential energy and pressure into 1D integrals.

*True by definition.* Rank \#13157. MSC 82B21 (Continuum models (systems of particles, etc.) arising in equilibrium statistical mechanics), 82D15. arXiv cond-mat.stat-mech, cond-mat.soft. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a homogeneous isotropic fluid of number density ρ, the radial distribution function g(r) is the ratio of the mean local particle density at distance r from a reference particle to the bulk density ρ.

**Problem.** For any classical fluid with isotropic pair potential u(r), both the mean internal energy per particle and the virial equation of state for pressure are exact 1D integrals of u(r) and r u'(r) weighted by ρ g(r) 4π r².

**How the definition helps.** Because total interaction energy sums u(\|r<sub>i</sub> − r<sub>j</sub>\|) over identical pairs, averaging collapses the 3N-dimensional integral to the two-particle marginal ρ² g(r) (our own). Applying the same marginalization to the virial ∑ r<sub>ij</sub> · F<sub>ij</sub> yields the exact pressure integral immediately (our own). Finding g(r) itself requires integral-equation closures or simulation (our own).

**Wikipedia:** [Radial distribution function](https://en.wikipedia.org/wiki/Radial_distribution_function). It says: “If a given particle is taken to be at the origin O, and if ρ = N/V is the average number density of particles, then the local time-averaged density at a distance r from O is ρ g(r).”

**Sources:**

- J.-P. Hansen and I. R. McDonald, Theory of Simple Liquids (2013)
- T. L. Hill, Statistical Mechanics (1956)

### Submultiplicativity guarantees a walk's connective constant

**Remember:** Splitting self-avoiding walks gives c<sub>m+n</sub> ≤ c<sub>m</sub> c<sub>n</sub>, so Fekete's lemma guarantees lim c<sub>n</sub><sup>1/n</sup> exists.

*True by definition.* Rank \#13166. MSC 82B41 (Random walks, random surfaces, lattice animals, etc. in equilibrium statistical mechanics), 82D60. arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A self-avoiding walk of length n on a lattice is an n-step lattice path visiting no vertex twice, with c<sub>n</sub> the count of n-step walks from the origin. The connective constant is μ = lim<sub>n→∞</sub> c<sub>n</sub><sup>1/n</sup>.

**Problem.** On any transitive lattice, the exponential growth rate μ = lim<sub>n→∞</sub> c<sub>n</sub><sup>1/n</sup> exists, is finite, and satisfies c<sub>n</sub> ≥ μ<sup>n</sup> for every n ≥ 1.

**How the definition helps.** Splitting any (m + n)-step self-avoiding walk at step m yields an m-step and an n-step self-avoiding walk, so c<sub>m+n</sub> ≤ c<sub>m</sub> c<sub>n</sub> immediately (our own). Taking logarithms makes ln c<sub>n</sub> subadditive, so Fekete's lemma guarantees lim (ln c<sub>n</sub>)/n = inf (ln c<sub>n</sub>)/n exists (our own). Computing the exact value of μ is hard; it is proven rigorously on the honeycomb lattice as √(2 + √2) (our own).

**Wikipedia:** [Self-avoiding walk](https://en.wikipedia.org/wiki/Self-avoiding_walk). It says: “In mathematics, a self-avoiding walk (SAW) is a sequence of moves on a lattice (a lattice path) that does not visit the same point more than once.”

**Sources:**

- J. M. Hammersley and K. W. Morton, Poor man's Monte Carlo (1954)
- H. Duminil-Copin and S. Smirnov, The connective constant of the honeycomb lattice equals √(2 + √2) (2012)

### Symmetric Hebbian weights define a Lyapunov energy ensuring memory convergence

**Remember:** Symmetric zero-diagonal weights make Hopfield E(s) = −(1/2)∑ w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub> a strictly decreasing Lyapunov energy.

*True by definition.* Rank \#4281. MSC 82C32 (Neural nets applied to problems in time-dependent statistical mechanics), 82B44. arXiv cond-mat.dis-nn, q-bio.NC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hopfield network consists of binary spins s<sub>i</sub> ∈ {−1, +1} coupled by symmetric weights w<sub>ij</sub> = w<sub>ji</sub> with zero diagonal w<sub>ii</sub> = 0, updated asynchronously by s<sub>i</sub> ← sgn(∑<sub>j</sub> w<sub>ij</sub> s<sub>j</sub>) with energy E(s) = −(1/2)∑<sub>i,j</sub> w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub>.

**Problem.** Asynchronous updates in a symmetric Hopfield network never cycle and always converge in finitely many steps to a local minimum of E, storing up to α<sub>c</sub> N ≈ 0.138 N uncorrelated binary patterns under Hebbian weights.

**How the definition helps.** When a single spin s<sub>k</sub> flips by Δs<sub>k</sub>, symmetry and w<sub>kk</sub> = 0 give ΔE = −Δs<sub>k</sub> ∑<sub>j</sub> w<sub>kj</sub> s<sub>j</sub> &lt; 0 strictly, so the bounded finite state space forbids limit cycles and forces convergence in one line (our own). Computing the exact critical storage capacity α<sub>c</sub> ≈ 0.138 requires Amit–Gutfreund–Sompolinsky replica-spin-glass analysis (our own).

**Wikipedia:** [Hopfield network](https://en.wikipedia.org/wiki/Hopfield_network). It says: “The Hopfield network, named for John Hopfield, consists of a single layer of neurons, where each neuron is connected to every other neuron except itself. These connections are bidirectional and symmetric”

**Sources:**

- J. J. Hopfield, Neural networks and physical systems with emergent collective computational abilities (1982)

### Pairwise detailed balance eliminates steady probability currents

**Remember:** Requiring equal forward and backward edge flows makes equilibrium reversible with zero entropy production.

*Rules out counterexamples.* Rank \#5149. MSC 82C05 (Classical dynamic and nonequilibrium statistical mechanics (general)), 82C35. arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A stationary state of a Markov chain is in detailed balance if every pair of states exchanges probability at equal rates in both directions. Stationarity alone only balances the total inflow and outflow at each state.

**Problem.** In a finite continuous-time Markov chain, assume positive stationary probabilities and positive rates in both directions on every allowed edge. The entropy production, which sums (a − b)ln(a/b) over edges with opposite stationary flows a and b, vanishes exactly at detailed balance.

**How the definition helps.** Each term is nonnegative and vanishes exactly when a = b, so the sum vanishes exactly at detailed balance (our own). A three-state ring with clockwise rate two and counterclockwise rate one is stationary under the uniform law yet carries a current (our own).

**Paper or page:** [Entropy production rate and time-reversibility for general jump diffusions on ℝⁿ](https://arxiv.org/abs/2506.13135v2). It says: “The entropy production rate vanishes at the stationary measure”

**Sources:**

- [Qi Zhang, Yubin Lu, Entropy production rate and time-reversibility for general jump diffusions on ℝⁿ](https://arxiv.org/abs/2506.13135v2)
- [J. Schnakenberg, Network theory of microscopic and macroscopic behavior of master equation systems](https://doi.org/10.1103/revmodphys.48.571)

### Gain–loss rate matrices turn Markov jump dynamics into linear probability balance

**Remember:** Writing dP<sub>i</sub>/dt = ∑j (W{ij} P<sub>j</sub> − W<sub>ji</sub> P<sub>i</sub>) ensures column sums vanish so probability is conserved and H-theorems follow.

*True by definition.* Rank \#5203. MSC 82C31 (Stochastic methods (Fokker-Planck, Langevin, etc.) applied to problems in time-dependent statistical mechanics), 60J27. arXiv cond-mat.stat-mech, math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The master equation dP<sub>i</sub>/dt = ∑<sub>j≠i</sub> \[W<sub>ij</sub> P<sub>j</sub>(t) − W<sub>ji</sub> P<sub>i</sub>(t)\] evolves the probability P<sub>i</sub>(t) of discrete state i using nonnegative transition rates W<sub>ij</sub> from state j to state i.

**Problem.** Every master equation preserves nonnegativity and total probability ∑<sub>i</sub> P<sub>i</sub>(t) = 1, and on a finite irreducible state space drives every initial distribution monotonically in relative entropy toward a unique stationary law.

**How the definition helps.** Pairing every inflow term W<sub>ij</sub> P<sub>j</sub> with the matching outflow −W<sub>ij</sub> P<sub>j</sub> in row j makes ∑<sub>i</sub> dP<sub>i</sub>/dt = 0 identically, while Perron–Frobenius and convexity of x ln x immediately give uniqueness and monotonic entropy decay (our own). Deriving Markovian rates W<sub>ij</sub> from microscopic Hamiltonian dynamics via weak-coupling limits is the nontrivial physical step (our own).

**Wikipedia:** [Master equation](https://en.wikipedia.org/wiki/Master_equation). It says: “The equations are a set of differential equations – over time – of the probabilities that the system occupies each of the different states.”

**Sources:**

- N. G. van Kampen, Stochastic Processes in Physics and Chemistry (2007)

### Linear damping plus white noise yields the unique stationary Gauss–Markov law

**Remember:** Integrating dv = −γv dt + σ dW gives an explicit Gaussian velocity with exponential autocorrelation (σ²/2γ)exp(−γ\|t\|).

*True by definition.* Rank \#6459. MSC 82C31 (Stochastic methods (Fokker-Planck, Langevin, etc.) applied to problems in time-dependent statistical mechanics), 60J60. arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Ornstein–Uhlenbeck process solves the linear stochastic differential equation dv<sub>t</sub> = −γ v<sub>t</sub> dt + σ dW<sub>t</sub> with damping rate γ &gt; 0 and white-noise amplitude σ &gt; 0, modeling the velocity of a damped Brownian particle.

**Problem.** Up to affine rescaling of space and time, the Ornstein–Uhlenbeck process is the unique nontrivial stationary, Gaussian, Markov process with continuous paths, and its invariant law is the Maxwellian N(0, σ²/(2γ)).

**How the definition helps.** Multiplying by the integrating factor e<sup>γt</sup> integrates the SDE in closed form to v<sub>t</sub> = e<sup>−γt</sup>v<sub>0</sub> + σ ∫<sub>0</sub><sup>t</sup> e<sup>−γ(t−s)</sup> dW<sub>s</sub>, making Gaussianity, exponential covariance decay, and Maxwellian variance immediate from Itô isometry (our own). Proving uniqueness among all stationary Gauss–Markov processes uses the Markov semigroup equation C(t + s) = C(t)C(s) (our own).

**Wikipedia:** [Ornstein–Uhlenbeck process](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Uhlenbeck_process). It says: “The Ornstein–Uhlenbeck process is a stationary Gauss–Markov process, which means that it is a Gaussian process, a Markov process, and is temporally homogeneous.”

**Sources:**

- G. E. Uhlenbeck and L. S. Ornstein, On the Theory of the Brownian Motion (1930)

### Microscopic reversibility symmetrizes linear transport matrices

**Remember:** Microscopic time-reversal symmetry of fluctuations forces coupled linear transport matrices to satisfy L<sub>ij</sub> = L<sub>ji</sub>.

*True by definition.* Rank \#7519. MSC 82C35 (Irreversible thermodynamics, including Onsager-Machlup theory), 82C70, 74A15. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Near equilibrium, thermodynamic fluxes J<sub>i</sub> (rates of extensive variables A<sub>i</sub>) respond linearly to conjugate forces X<sub>j</sub> = ∂S/∂A<sub>j</sub> via J<sub>i</sub> = ∑ L<sub>ij</sub> X<sub>j</sub>. Onsager's regression hypothesis assumes macroscopic decay matches the decay of spontaneous equilibrium fluctuations ⟨A<sub>i</sub>(t) A<sub>j</sub>(0)⟩.

**Problem.** For variables with equal time-reversal parity and zero magnetic field, the transport matrix is symmetric: L<sub>ij</sub> = L<sub>ji</sub> (Onsager reciprocal relations), equating cross-effects such as thermoelectric Seebeck and Peltier coefficients.

**How the definition helps.** Microscopic time reversibility implies ⟨A<sub>i</sub>(t) A<sub>j</sub>(0)⟩ = ⟨A<sub>i</sub>(−t) A<sub>j</sub>(0)⟩ = ⟨A<sub>i</sub>(0) A<sub>j</sub>(t)⟩ by stationarity (our own). Differentiating at t = 0 under the linear regression law immediately equates L<sub>ij</sub> and L<sub>ji</sub> without solving the microscopic dynamics (our own). Under an external magnetic field B, reversing time flips B and gives the Onsager–Casimir symmetry L<sub>ij</sub>(B) = L<sub>ji</sub>(−B) (our own).

**Wikipedia:** [Onsager reciprocal relations](https://en.wikipedia.org/wiki/Onsager_reciprocal_relations). It says: “This equality was shown to be necessary by Lars Onsager using statistical mechanics as a consequence of the time reversibility of microscopic dynamics”

**Sources:**

- L. Onsager, Reciprocal Relations in Irreversible Processes. I (1931)
- S. R. de Groot and P. Mazur, Non-Equilibrium Thermodynamics (1962)

### Thermal balance locks Brownian diffusion to drag via D = kT/γ

**Remember:** Balancing stochastic thermal kicks against linear friction in equilibrium forces the Einstein relation D = μkT.

*True by definition.* Rank \#8371. MSC 82C31 (Stochastic methods (Fokker-Planck, Langevin, etc.) applied to problems in time-dependent statistical mechanics), 82C70. arXiv cond-mat.stat-mech, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Langevin equation models a Brownian particle of mass m, drag γ = 1/μ, and velocity v by m v̇ = −γ v + √(2Γ) η(t), splitting fluid collisions into deterministic friction and white Gaussian noise η. In equilibrium, equipartition requires m⟨v²⟩ = kT.

**Problem.** Stationarity of the Boltzmann kinetic-energy distribution forces the noise strength Γ = γ kT and the Einstein diffusion relation D = μ kT = kT/γ.

**How the definition helps.** Integrating the linear Ornstein–Uhlenbeck SDE gives stationary variance ⟨v²⟩ = Γ/(mγ), so matching equipartition kT/m immediately fixes Γ = γ kT (our own). Integrating velocity correlations then yields spatial diffusivity D = Γ/γ² = kT/γ directly (our own). This is the prototype of the general fluctuation–dissipation theorem linking random kicks to dissipation (our own).

**Wikipedia:** [Einstein relation (kinetic theory)](https://en.wikipedia.org/wiki/Einstein_relation_%28kinetic_theory%29). It says: “The more general form of the equation in the classical case is D = μ k<sub>B</sub> T, where D is the diffusion coefficient; μ is the "mobility", or the ratio of the particle's terminal drift velocity to an applied force”

**Sources:**

- A. Einstein, Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen (1905)
- P. Langevin, Sur la théorie du mouvement brownien (1908)

### Freezing Brownian walkers on contact maps cluster growth to harmonic measure

**Remember:** Letting Brownian particles stick on first hit weights each boundary site by harmonic measure, screening fjords into fractals.

*Makes the theorem clean to state or prove.* Rank \#11100. MSC 82C24 (Interface problems; diffusion-limited aggregation in time-dependent statistical mechanics), 82B24. arXiv cond-mat.stat-mech, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Diffusion-limited aggregation (DLA) grows a cluster one particle at a time by releasing a Brownian walker (or lattice random walk) from far away and permanently attaching it at the first site adjacent to the existing cluster.

**Problem.** Because the attachment probability at each boundary site equals the harmonic measure viewed from infinity, protruding tips absorb incoming flux exponentially more strongly than interior fjords, producing branched fractal clusters.

**How the definition helps.** Hitting probabilities of a random walk are discrete harmonic functions, so DLA growth velocity directly obeys the electrostatic screening of Laplace's equation (a stochastic Hele-Shaw instability) (our own). Proving rigorously the exact 2D fractal dimension ≈ 1.71 remains a notorious open problem (our own).

**Wikipedia:** [Diffusion-limited aggregation](https://en.wikipedia.org/wiki/Diffusion-limited_aggregation). It says: “Diffusion-limited aggregation (DLA) is the process whereby particles undergoing a random walk due to Brownian motion cluster together to form aggregates of such particles.”

**Sources:**

- T. A. Witten and L. M. Sander, Diffusion-Limited Aggregation, a Kinetic Critical Phenomenon (1981)

### Lattice translation symmetry factors crystal eigenstates into Bloch bands

**Remember:** Diagonalizing H with lattice translations T<sub>R</sub> forces ψ<sub>nk</sub>(r) = e<sup>ik·r</sup> u<sub>nk</sub>(r), forming energy bands.

*True by definition.* Rank \#1186. MSC 82D25 (Statistical mechanics of crystals), 82D20. arXiv cond-mat.mtrl-sci, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Bloch function for a crystal with Bravais lattice {R} is an eigenstate of the form ψ<sub>nk</sub>(r) = e<sup>ik·r</sup> u<sub>nk</sub>(r), where u<sub>nk</sub>(r + R) = u<sub>nk</sub>(r) has the lattice periodicity and k lies in the first Brillouin zone.

**Problem.** Every energy eigenstate of an electron in a periodic crystal potential has the Bloch form, organizing the infinite-crystal spectrum into continuous energy bands E<sub>n</sub>(k) separated by band gaps that distinguish metals from insulators (Bloch's theorem).

**How the definition helps.** Because lattice translations T<sub>R</sub> are unitary, mutually commuting, and commute with H, their common eigenstates multiply by phase characters e<sup>ik·R</sup>, so e<sup>−ik·r</sup>ψ(r) is automatically periodic and reduces the infinite-space PDE to one unit cell per k (our own). Computing quantitative band dispersions and topological Chern numbers inside each cell requires solving the reduced eigenvalue problem (our own).

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem). It says: “In condensed matter physics, Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions.”

**Sources:**

- F. Bloch, Über die Quantenmechanik der Elektronen in Kristallgittern (1929)

### Normal-mode quantization reduces crystal vibrations to an ideal Bose gas of phonons

**Remember:** Diagonalizing harmonic lattice couplings into normal-mode bosons decouples crystals into Planck oscillators.

*True by definition.* Rank \#2852. MSC 82D20 (Statistical mechanics of solids), 82B10. arXiv cond-mat.mtrl-sci, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A phonon is a quantized normal mode of harmonic lattice vibrations in a crystal, obtained by Fourier-diagonalizing the quadratic interatomic potential into independent harmonic oscillators of wavevector k, branch s, and frequency ω<sub>s</sub>(k) with zero chemical potential.

**Problem.** The thermal energy, specific heat, and entropy of any harmonic crystal equal the exact sum of Bose–Einstein Planck distributions over all phonon branches, explaining both the high-T Dulong–Petit limit and low-T quantum freeze-out.

**How the definition helps.** Normal-mode coordinates decouple the 3N-atom harmonic Hamiltonian into 3N independent 1D quantum oscillators whose partition function factors completely into geometric series (our own). Accounting for thermal expansion and finite thermal conductivity requires adding cubic anharmonic phonon–phonon scattering (our own).

**Wikipedia:** [Phonon](https://en.wikipedia.org/wiki/Phonon). It says: “A phonon is a quasiparticle of vibrational energy that uniformly oscillates at a single frequency in a medium. They can be thought of as quantized sound waves, similar to the way photons are quantized light waves, but unlike photons, phonons are vibrations in a lattice of atoms.”

**Sources:**

- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Landau's excitation velocity bound guarantees dissipationless superfluid flow

**Remember:** Boosting excitations to ε(p) + p·v forbids dissipation whenever flow speed stays below v<sub>c</sub> = min ε(p)/p.

*True by definition.* Rank \#3627. MSC 82D50 (Statistical mechanics of superfluids), 82B10. arXiv cond-mat.quant-gas, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a quantum fluid with elementary excitation spectrum ε(p), the Landau critical velocity is v<sub>c</sub> = inf<sub>p≠0</sub> ε(p)/\|p\|, the minimum slope of a ray from the origin to the dispersion curve.

**Problem.** A quantum fluid flowing past a capillary wall at speed v &lt; v<sub>c</sub> cannot lose kinetic energy by creating elementary excitations and therefore flows without viscosity (Landau criterion for superfluidity).

**How the definition helps.** Transforming from the fluid rest frame to the wall frame shifts an excitation's energy to ε(p) + p·v; energy conservation permits spontaneous creation only if ε(p) − \|p\|v ≤ 0 for some p, which is impossible whenever v &lt; inf ε(p)/\|p\| (our own). Accounting for quantized vortex nucleation explains why real pipes often dissipate well below the phonon–roton v<sub>c</sub> (our own).

**Wikipedia:** [Superfluidity](https://en.wikipedia.org/wiki/Superfluidity). It says: “Superfluidity is the characteristic property of a fluid with zero viscosity which therefore flows without any loss of kinetic energy.”

**Sources:**

- L. D. Landau, Theory of the Superfluidity of Helium II (1941)

### Macroscopic phase coherence locks tunnel supercurrent to sin φ across weak links

**Remember:** Coupling two condensate phases ψ<sub>1</sub>, ψ<sub>2</sub> by tunneling amplitude K forces I = I<sub>c</sub> sin φ and dφ/dt = 2eV/ℏ directly.

*True by definition.* Rank \#4333. MSC 82D55 (Statistical mechanics of superconductors), 82C10. arXiv cond-mat.supr-con. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Josephson junction couples two macroscopic superconducting condensates ψ<sub>1</sub> = √n<sub>1</sub> e<sup>iθ<sub>1</sub></sup> and ψ<sub>2</sub> = √n<sub>2</sub> e<sup>iθ<sub>2</sub></sup> across a thin insulating barrier via tunneling amplitude K, governed by the gauge-invariant phase difference φ = θ<sub>2</sub> − θ<sub>1</sub>.

**Problem.** A zero-voltage DC supercurrent I = I<sub>c</sub> sin φ flows across the barrier, while applying a constant voltage V drives an AC supercurrent oscillating at the exact fundamental frequency 2eV/h (DC and AC Josephson effects).

**How the definition helps.** Writing the two-mode coupled Schrödinger equation iℏ dψ<sub>1</sub>/dt = μ<sub>1</sub> ψ<sub>1</sub> + K ψ<sub>2</sub> and taking real and imaginary parts immediately yields dn<sub>1</sub>/dt ∝ sin φ and dφ/dt = (μ<sub>1</sub> − μ<sub>2</sub>)/ℏ = 2eV/ℏ in three lines (our own). Computing the critical current I<sub>c</sub>(T) microscopically from BCS Green's functions gives the Ambegaokar–Baratoff relation (our own).

**Wikipedia:** [Josephson effect](https://en.wikipedia.org/wiki/Josephson_effect). It says: “The effect is named after the British physicist Brian Josephson, who predicted in 1962 the mathematical relationships for the current and voltage across the weak link. It is an example of a macroscopic quantum phenomenon, where the effects of quantum mechanics are observable at ordinary, rather than atomic, scale.”

**Sources:**

- B. D. Josephson, Possible new effects in superconductive tunnelling (1962)

### Inverse band curvature replaces crystal potentials with an effective mass tensor

**Remember:** Defining (m\*)<sup>−1</sup><sub>ij</sub> = ℏ<sup>−2</sup> ∂²E/∂k<sub>i</sub>∂k<sub>j</sub> absorbs the crystal lattice force so Bloch wavepackets obey Newton's law.

*True by definition.* Rank \#5787. MSC 82D37 (Statistical mechanics of semiconductors), 82D25. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near a band extremum of dispersion E(k), the inverse effective mass tensor is defined as (m\*)<sup>−1</sup><sub>ij</sub> = ℏ<sup>−2</sup> ∂²E(k)/(∂k<sub>i</sub> ∂k<sub>j</sub>), packaging the periodic lattice potential into a local quadratic dispersion.

**Problem.** Under slowly varying external electric and magnetic fields, crystal electrons and valence-band holes accelerate like free particles with mass tensor m\* (and opposite charge for holes), simplifying semiconductor transport and impurity spectra.

**How the definition helps.** Differentiating the group velocity v<sub>g</sub> = ℏ<sup>−1</sup> ∇<sub>k</sub> E(k) with respect to time and inserting ℏ dk/dt = F<sub>ext</sub> immediately gives dv<sub>g</sub>/dt = (m\*)<sup>−1</sup> F<sub>ext</sub>, eliminating the intricate lattice potential from semiclassical motion (our own). Justifying the one-band semiclassical approximation and accounting for interband Zener tunneling in strong fields requires rigorous Bloch-envelope analysis (our own).

**Wikipedia:** [Effective mass (solid-state physics)](https://en.wikipedia.org/wiki/Effective_mass_%28solid-state_physics%29). It says: “The effective mass is a quantity that is used to simplify band structures by modeling the behavior of a free particle with that mass.”

**Sources:**

- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Taking the convex hull of non-monotone isotherms fixes exact phase coexistence

**Remember:** Replacing a non-convex Helmholtz loop with its lower convex hull yields equal coexistence pressures and the equal-area rule.

*Rules out counterexamples.* Rank \#6524. MSC 82D15 (Statistical mechanics of liquids), 82B26, 74A50. arXiv cond-mat.stat-mech, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a mean-field isotherm P(v) with an unphysical mechanically unstable loop (∂P/∂v &gt; 0), the Maxwell construction replaces the loop between liquid volume v<sub>l</sub> and gas volume v<sub>g</sub> by a flat tie-line P = P<sub>eq</sub> satisfying ∫<sub>v<sub>l</sub></sub><sup>v<sub>g</sub></sup> (P(v) − P<sub>eq</sub>) dv = 0.

**Problem.** The Maxwell equal-area tie-line uniquely restores convexity of the Helmholtz free energy f(v) and guarantees mechanical and chemical equilibrium P(v<sub>l</sub>) = P(v<sub>g</sub>) and μ(v<sub>l</sub>) = μ(v<sub>g</sub>) between coexisting phases.

**How the definition helps.** Since P = −∂f/∂v, the common tangent line of the convex hull of f(v) has slope −P<sub>eq</sub> and requires f(v<sub>g</sub>) − f(v<sub>l</sub>) = −P<sub>eq</sub>(v<sub>g</sub> − v<sub>l</sub>), which rewrites directly as ∫<sub>v<sub>l</sub></sub><sup>v<sub>g</sub></sup> P(v) dv = P<sub>eq</sub>(v<sub>g</sub> − v<sub>l</sub>) (our own). Explaining why true finite-range thermodynamic limits automatically realize the convex hull requires Lebowitz–Penrose stability bounds (our own).

**Wikipedia:** [Maxwell construction](https://en.wikipedia.org/wiki/Maxwell_construction). It says: “In thermodynamics, the Maxwell construction refers to a set of geometrical instructions that modify a given constant temperature curve (isotherm) to produce its experimentally observed vapor–liquid phase transition section.”

**Sources:**

- J. C. Maxwell, On the dynamical evidence of the molecular constitution of bodies (1875)

### Single-electron charging energy suppresses tunneling into discrete Coulomb peaks

**Remember:** Quantized dot charge Q = Ne gives charging energy (Ne − C<sub>g</sub> V<sub>g</sub>)²/(2C), blocking flow off half-integer peaks.

*True by definition.* Rank \#6590. MSC 82D80 (Statistical mechanics of nanostructures and nanoparticles), 82D77, 81V65. arXiv cond-mat.mes-hall. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a nanoscale island (quantum dot) of total capacitance C weakly coupled to leads through tunnel junctions of resistance R<sub>T</sub> ≫ h/e², the charging energy of N electrons at gate voltage V<sub>g</sub> is E(N) = (N e − C<sub>g</sub> V<sub>g</sub>)² / (2C), with single-electron energy scale E<sub>C</sub> = e²/(2C).

**Problem.** When thermal energy k<sub>B</sub> T ≪ E<sub>C</sub>, linear conductance vanishes for generic gate voltages (Coulomb blockade) and exhibits sharp periodic peaks precisely where E(N) = E(N + 1), producing a quantized Coulomb staircase.

**How the definition helps.** Minimizing the quadratic parabola E(N) over integers N locks the island occupancy to a unique integer with an energy gap of order E<sub>C</sub> to add or remove an electron, closing only at the degeneracy points C<sub>g</sub> V<sub>g</sub> / e = N + 1/2 (our own). Accounting for higher-order coherent cotunneling and Kondo screening when R<sub>T</sub> approaches h/e² requires many-body transport theory (our own).

**Wikipedia:** [Coulomb blockade](https://en.wikipedia.org/wiki/Coulomb_blockade). It says: “When the device is small enough, electrons inside the device will create a strong Coulomb repulsion preventing other electrons to flow. Thus, the device will no longer follow Ohm's law and the current-voltage relation of the Coulomb blockade looks like a staircase.”

**Sources:**

- D. V. Averin and K. K. Likharev, Coulomb blockade of single-electron tunneling, and coherent oscillations in small tunnel junctions (1986)

### Shared Fermi-surface carriers fix the metal thermal-to-electrical conductivity ratio

**Remember:** Forming the ratio κ/(σT) cancels the material-dependent elastic scattering time τ(E<sub>F</sub>), leaving the universal Lorenz number.

*True by definition.* Rank \#7581. MSC 82D35 (Statistical mechanics of metals), 82C70. arXiv cond-mat.str-el, cond-mat.mes-hall. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a degenerate metal with elastic scattering time τ(E<sub>F</sub>) at the Fermi surface, electrical conductivity σ and electronic thermal conductivity κ are both governed by the same Boltzmann transport integral weighted by 1 and (E − μ)² respectively.

**Problem.** At temperatures where electron scattering is elastic, the ratio κ/(σT) equals the universal Lorenz number L = (π²/3)(k<sub>B</sub>/e)², independent of band mass, carrier density, and impurity concentration (Wiedemann–Franz law).

**How the definition helps.** Sommerfeld expansion of the transport integrals yields identical factors of n τ(E<sub>F</sub>)/m\* in both σ and κ/T, so dividing κ by σT cancels every microscopic material detail and leaves only the Fermi-integral constant (π²/3)(k<sub>B</sub>/e)² (our own). Accounting for inelastic phonon scattering at intermediate temperatures or non-Fermi-liquid breakdowns explains deviations from L (our own).

**Wikipedia:** [Wiedemann–Franz law](https://en.wikipedia.org/wiki/Wiedemann%E2%80%93Franz_law). It says: “In physics, the Wiedemann–Franz law states that the ratio of the electronic contribution of the thermal conductivity (κ) to the electrical conductivity (σ) of a metal is proportional to the temperature (T).”

**Sources:**

- G. Wiedemann and R. Franz, Ueber die Wärme-Leitungsfähigkeit der Metalle (1853)

### Fourier-transforming pair correlations links scattering directly to compressibility

**Remember:** Defining S(q) = 1 + ρ ∫ (g(r) − 1) e<sup>−iq·r</sup> dr equates zero-angle scattering S(0) directly to isothermal compressibility.

*True by definition.* Rank \#7632. MSC 82D15 (Statistical mechanics of liquids), 82B21. arXiv cond-mat.soft, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The static structure factor of a homogeneous fluid of density ρ is S(q) = N<sup>−1</sup> ⟨\|∑<sub>j</sub> e<sup>−iq·r<sub>j</sub></sup>\|²⟩ = 1 + ρ ∫ (g(r) − 1) e<sup>−iq·r</sup> dr, proportional to elastic radiation scattering intensity at momentum transfer q.

**Problem.** In the long-wavelength limit q → 0, the structure factor obeys the exact compressibility sum rule S(0) = ρ k<sub>B</sub> T κ<sub>T</sub>, directly explaining critical opalescence when κ<sub>T</sub> diverges.

**How the definition helps.** Evaluating S(q) at q → 0 integrates density-density correlations over the whole volume, which equals the grand-canonical particle-number variance ⟨(ΔN)²⟩/⟨N⟩ = ρ k<sub>B</sub> T κ<sub>T</sub> by one derivative of ln Ξ with respect to μ (our own). Predicting S(q) at finite q from interatomic potentials requires integral-equation closures or simulation (our own).

**Wikipedia:** [Structure factor](https://en.wikipedia.org/wiki/Structure_factor). It says: “In condensed matter physics and crystallography, the static structure factor (or structure factor for short) is a mathematical description of how a material scatters incident radiation.”

**Sources:**

- J.-P. Hansen and I. R. McDonald, Theory of Simple Liquids (2013)

### Linearizing electron displacement fixes the universal plasma frequency

**Remember:** Displacing cold electrons against fixed ions induces E = n e x / ε<sub>0</sub>, yielding harmonic oscillations at ω<sub>p</sub> = √(n e²/ε<sub>0</sub> m).

*True by definition.* Rank \#8427. MSC 82D10 (Statistical mechanics of plasmas), 76X05. arXiv physics.plasm-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A plasma oscillation (Langmuir wave) is a collective longitudinal density oscillation of mobile electrons against a neutralizing ion background, characterized by the plasma frequency ω<sub>p</sub> = √(n e² / (ε<sub>0</sub> m)).

**Problem.** In a cold neutral plasma, electrostatic charge oscillations oscillate at the wavelength-independent frequency ω<sub>p</sub>, and the dielectric function ε(ω) = 1 − ω<sub>p</sub>²/ω² reflects electromagnetic waves with ω &lt; ω<sub>p</sub>.

**How the definition helps.** Gauss's law makes the restoring electric field strictly linear in the slab displacement x, turning Newton's equation into d²x/dt² + (n e²/ε<sub>0</sub> m) x = 0 with frequency ω<sub>p</sub> in two lines (our own). Including thermal dispersion (Bohm–Gross correction) and collisionless damping requires kinetic Vlasov analysis (our own).

**Wikipedia:** [Plasma oscillation](https://en.wikipedia.org/wiki/Plasma_oscillation). It says: “Plasma oscillations, also known as Langmuir waves (eponymously after Irving Langmuir), are rapid oscillations of the electron density in conductive media, most notably plasmas as well as metals, at frequencies typically corresponding to the ultraviolet band of the electromagnetic spectrum.”

**Sources:**

- L. Tonks and I. Langmuir, Oscillations in Ionized Gases (1929)

### Nanoscale 3D confinement quantizes semiconductor bands into atom-like discrete levels

**Remember:** Confining carriers in radius R below the exciton Bohr radius shifts the gap by π²ℏ²/(2μR²), quantizing bands.

*True by definition.* Rank \#8938. MSC 82D80 (Statistical mechanics of nanostructures and nanoparticles), 82D37. arXiv cond-mat.mes-hall. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A quantum dot is a semiconductor nanocrystal of radius R comparable to or smaller than the bulk exciton Bohr radius, confining electrons and holes in all three spatial dimensions with effective reduced mass μ.

**Problem.** Three-dimensional quantum confinement replaces continuous bulk semiconductor bands with discrete atom-like energy levels whose optical emission gap increases as ΔE<sub>g</sub> ≈ ℏ²π²/(2μR²) − 1.8 e²/(4πε R) (Brus equation).

**How the definition helps.** Replacing infinite-crystal Bloch momentum k by quantized standing-wave eigenvalues k<sub>n</sub> \~ nπ/R inside the effective-mass envelope Hamiltonian immediately produces discrete 1/R² kinetic levels dominating the −1/R Coulomb attraction at small R (our own). Including finite barrier height, band mixing, and surface trap states refines quantitative nanocrystal spectra (our own).

**Wikipedia:** [Quantum dot](https://en.wikipedia.org/wiki/Quantum_dot). It says: “Quantum dots (QDs) or semiconductor nanocrystals are semiconductor particles a few nanometres in size with optical and electronic properties that differ from those of larger particles via quantum mechanical effects.”

**Sources:**

- L. E. Brus, Electron–electron and electron-hole interactions in small semiconductor crystallites (1984)

### Bogoliubov's inequality bounds free energy via mean-field trials

**Remember:** Convexity of −ln Z gives F ≤ F<sub>0</sub> + ⟨H − H<sub>0</sub>⟩<sub>0</sub>, turning tractable mean-field trials into rigorous upper bounds.

*True by definition.* Rank \#9810. MSC 82D40 (Statistical mechanics of magnetic materials), 82M30, 82B20. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a true Hamiltonian H and a tractable reference Hamiltonian H<sub>0</sub> with free energy F<sub>0</sub> and thermal average ⟨·⟩<sub>0</sub>, the variational mean-field free energy is F<sub>var</sub>(H<sub>0</sub>) = F<sub>0</sub> + ⟨H − H<sub>0</sub>⟩<sub>0</sub>. For a ferromagnet, taking H<sub>0</sub> = −h<sub>eff</sub> ∑ σ<sub>i</sub> replaces neighbor interactions by an adjustable molecular field h<sub>eff</sub>.

**Problem.** For any reference Hamiltonian H<sub>0</sub>, the true free energy satisfies the Bogoliubov inequality F ≤ F<sub>0</sub> + ⟨H − H<sub>0</sub>⟩<sub>0</sub>, and optimizing h<sub>eff</sub> yields the self-consistent Curie–Weiss equation and susceptibility χ ∝ 1/(T − T<sub>c</sub>).

**How the definition helps.** Writing Z = Z<sub>0</sub> ⟨exp(−β(H − H<sub>0</sub>))⟩<sub>0</sub> and applying Jensen's inequality (or Peierls–Bogoliubov convexity in the quantum case) gives the upper bound in one line (our own). Minimizing F<sub>var</sub> over the variational field h<sub>eff</sub> produces the Curie–Weiss self-consistency equation m = tanh(β(h + zJm)) automatically (our own). Because the trial state ignores correlations, mean-field theory overestimates T<sub>c</sub> (our own).

**Wikipedia:** [Mean-field theory](https://en.wikipedia.org/wiki/Mean-field_theory). It says: “The formal basis for mean-field theory is the Bogoliubov inequality.”

**Sources:**

- N. N. Bogoliubov, On a variational principle in the many-body problem (1958)
- R. P. Feynman, Statistical Mechanics: A Set of Lectures (1972)

### Reversible spontaneous polarization governs ferroelectric hysteresis and transitions

**Remember:** Using electric polarization P as a Landau–Devonshire order parameter predicts both first- and second-order hysteresis loops.

*Makes the theorem clean to state or prove.* Rank \#9870. MSC 82D45 (Statistical mechanics of ferroelectrics), 82B26. arXiv cond-mat.mtrl-sci, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A ferroelectric crystal possesses a spontaneous electric polarization P reversible by an external electric field E, modeled by the Landau–Devonshire free energy F(P, E) = (α/2)(T − T<sub>0</sub>)P² + (β/4)P⁴ + (γ/6)P⁶ − E·P.

**Problem.** Minimizing F(P, E) predicts Curie–Weiss divergence of the dielectric permittivity above T<sub>0</sub>, continuous transitions for β &gt; 0, first-order jumps for β &lt; 0 (with γ &gt; 0), and bistable coercive hysteresis loops below T<sub>c</sub>.

**How the definition helps.** Because inversion symmetry forces only even powers of P in F(P, 0), setting ∂F/∂P = 0 yields the equilibrium polarization and inverse susceptibility χ<sup>−1</sup> = ∂²F/∂P² directly, while the sign of β cleanly separates continuous from first-order transitions (our own). Computing microscopic spontaneous polarization from Bloch wavefunctions required the modern Berry-phase theory of polarization (our own).

**Wikipedia:** [Ferroelectricity](https://en.wikipedia.org/wiki/Ferroelectricity). It says: “In physics and materials science, ferroelectricity is the property of certain materials that exhibit a spontaneous electric polarization—an internal electric alignment that arises naturally without an external source. This polarization can be reversed when an external electric field is applied.”

**Sources:**

- A. F. Devonshire, Theory of Barium Titanate (1949)
- M. E. Lines and A. M. Glass, Principles and Applications of Ferroelectrics and Related Materials (1977)

### Continuous bending stiffness defines persistence length and semiflexible elasticity

**Remember:** Bending energy (κ/2)∫\|∂<sub>s</sub> t\|² ds on a curve yields exponential tangent decay with persistence length κ/k<sub>B</sub> T.

*True by definition.* Rank \#11149. MSC 82D60 (Statistical mechanics of polymers), 82B41. arXiv cond-mat.soft, q-bio.BM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The worm-like chain (Kratky–Porod) model represents a semiflexible polymer (such as DNA) as a smooth inextensible curve r(s) with unit tangent t(s) and bending energy E = (κ/2) ∫<sub>0</sub><sup>L</sup> \|∂<sub>s</sub> t(s)\|² ds, defining persistence length l<sub>p</sub> = κ/(k<sub>B</sub> T).

**Problem.** Tangent correlations decay purely exponentially as ⟨t(s)·t(s')⟩ = exp(−\|s − s'\|/l<sub>p</sub>), interpolating smoothly from rigid rods (L ≪ l<sub>p</sub>) to Gaussian coils (L ≫ l<sub>p</sub>) and predicting the exact force-extension divergence F \~ (1 − z/L)<sup>−2</sup>.

**How the definition helps.** Recognizing the Boltzmann path integral over unit tangents t(s) as diffusion on the unit sphere S² with rotational diffusivity (2 l<sub>p</sub>)<sup>−1</sup> yields the exponential l = 1 spherical-harmonic decay immediately (our own). Evaluating the exact force-extension curve under tension reduces to the ground-state eigenvalue of a quantum rigid rotor in a dipole field (our own).

**Wikipedia:** [Worm-like chain](https://en.wikipedia.org/wiki/Worm-like_chain). It says: “The worm-like chain (WLC) model in polymer physics is used to describe the behavior of polymers that are semi-flexible: fairly stiff with successive segments pointing in roughly the same direction, and with persistence length within a few orders of magnitude of the polymer length.”

**Sources:**

- O. Kratky and G. Porod, Röntgenuntersuchung aufgelöster Fadenmoleküle (1949)
- J. F. Marko and E. D. Siggia, Stretching DNA (1995)

### Reciprocal-lattice quotients fold crystal waves into one cell

**Remember:** The first Brillouin zone is the reciprocal lattice's Voronoi cell, indexing every Bloch wave uniquely.

*True by definition.* Rank \#11872. MSC 82D25 (Statistical mechanics of crystals). arXiv cond-mat.mtrl-sci, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Bravais crystal lattice Λ, the reciprocal lattice Λ\* consists of wavevectors G with exp(i G·R) = 1 for all R ∈ Λ. The first Brillouin zone is the Voronoi cell around the origin in Λ\*, containing all wavevectors k closer to 0 than to any other reciprocal lattice vector.

**Problem.** By Bloch's theorem, every eigenstate of a periodic crystal Hamiltonian has wavevector k uniquely represented inside the first Brillouin zone, turning continuum spectra into continuous energy bands E<sub>n</sub>(k) on a compact torus.

**How the definition helps.** Shifting k by any reciprocal vector G leaves the lattice phase exp(i k·R) unchanged, so quotienting momentum space by Λ\* removes all translation-equivalent redundancy (our own). Choosing the symmetric Voronoi cell aligns Bragg diffraction planes with zone boundaries, where band gaps open cleanly (our own). Computing actual band energies still requires solving the cell-periodic Schrödinger equation at each k (our own).

**Wikipedia:** [Brillouin zone](https://en.wikipedia.org/wiki/Brillouin_zone). It says: “The importance of the Brillouin zone stems from the description of waves in a periodic medium given by Bloch's theorem, in which it is found that the solutions can be completely characterized by their behavior in a single Brillouin zone.”

**Sources:**

- L. Brillouin, Les électrons libres dans les métaux et le rôle des réflexions de Bragg (1930)
- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Debye screening tames long-range 1/r plasma forces

**Remember:** Linearizing Boltzmann charge densities in Poisson's equation turns 1/r Coulomb forces into exp(−r/λ<sub>D</sub>)/r screening.

*True by definition.* Rank \#12691. MSC 82D10 (Statistical mechanics of plasmas). arXiv physics.plasm-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a thermal plasma or electrolyte of density n, charge q, and temperature T, the Debye length is λ<sub>D</sub> = √(ε<sub>0</sub> kT / (n q²)). Substituting linearized Boltzmann charge densities n exp(∓qφ/(kT)) ≈ n(1 ∓ qφ/(kT)) into Poisson's equation produces the screened Helmholtz equation (∇² − λ<sub>D</sub>⁻²)φ = −Q δ/ε<sub>0</sub>.

**Problem.** The electrostatic potential of a test charge in a weakly coupled thermal plasma decays exponentially as (Q/(4πε<sub>0</sub> r)) exp(−r/λ<sub>D</sub>), making the total electrostatic energy and correlation integrals convergent.

**How the definition helps.** Linearizing the thermal cloud response adds the mass term −λ<sub>D</sub>⁻² φ to the Laplacian, whose Green's function is the Yukawa potential exp(−r/λ<sub>D</sub>)/(4πr) (our own). Exponential decay at scale λ<sub>D</sub> cures the infrared divergence of bare 1/r Coulomb interactions (our own). Validity requires many particles per Debye sphere so qφ ≪ kT outside short distances (our own).

**Wikipedia:** [Debye length](https://en.wikipedia.org/wiki/Debye_length). It says: “With each Debye length the charges are increasingly electrically screened and the electric potential decreases in magnitude by e.”

**Sources:**

- P. Debye and E. Hückel, Zur Theorie der Elektrolyte (1923)
- D. C. Brydges and P. Federbush, Debye screening (1980)

### Expanding around the Fermi edge yields linear electronic heat

**Remember:** Integrating by parts against the sharp Fermi step confines low-T excitation to a kT shell, giving C<sub>V</sub> ∝ T.

*True by definition.* Rank \#13057. MSC 82D35 (Statistical mechanics of metals), 82B10. arXiv cond-mat.stat-mech, cond-mat.mes-hall. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Sommerfeld expansion evaluates low-temperature integrals ∫ H(ε) f(ε) dε against the Fermi–Dirac factor f(ε) = 1/(exp(β(ε − μ)) + 1) by integrating by parts so −f'(ε), a sharp bell of width kT around μ, multiplies the antiderivative of H.

**Problem.** For a degenerate Fermi gas at kT ≪ ε<sub>F</sub>, the thermal energy rises as O(T²), so the electronic heat capacity is linear in temperature (C<sub>V</sub> ∝ T), far smaller than the classical equipartition value (3/2)Nk.

**How the definition helps.** Because −f'(ε) is symmetric and exponentially localized within O(kT) of μ, Taylor-expanding the smooth integrand around μ kills all odd powers and leaves the leading correction (π²/6)(kT)² H'(μ) (our own). Differentiating energy in T immediately yields linear heat capacity proportional to the density of states at the Fermi surface (our own). The expansion is asymptotic and omits exponentially small terms of order exp(−βε<sub>F</sub>) (our own).

**Wikipedia:** [Sommerfeld expansion](https://en.wikipedia.org/wiki/Sommerfeld_expansion). It says: “A Sommerfeld expansion is an approximation method developed by Arnold Sommerfeld in 1928 for a certain class of integrals which are common in condensed matter and statistical physics.”

**Sources:**

- A. Sommerfeld, Zur Elektronentheorie der Metalle auf Grund der Fermischen Statistik (1928)
- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Acoustic mode cutoffs yield the universal Debye T³ law

**Remember:** Cutting off 3N linear acoustic modes at frequency ω<sub>D</sub> gives Dulong–Petit at high T and T³ heat at low T.

*True by definition.* Rank \#13174. MSC 82D20 (Statistical mechanics of solids), 82B10. arXiv cond-mat.stat-mech, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Debye model approximates the lattice vibrations of an N-atom 3D solid as acoustic phonons with linear dispersion ω = c k and density of states g(ω) ∝ ω², truncated at a Debye cutoff frequency ω<sub>D</sub> chosen so ∫<sub>0</sub><sup>ω<sub>D</sub></sup> g(ω) dω = 3N.

**Problem.** The heat capacity of a 3D crystalline insulator approaches 3Nk at high temperature (Dulong–Petit law) and decays universally as T³ at low temperature.

**How the definition helps.** Rescaling the Bose–Einstein energy integral by x = ℏω/(kT) pulls out a prefactor T⁴ from ω³ dω when the upper limit ℏω<sub>D</sub>/(kT) → ∞ at low T, so C<sub>V</sub> = ∂E/∂T scales as T³ (our own). At high T, the upper limit shrinks to zero, kT cancels ℏω, and the total mode count ∫ g(ω) dω = 3N directly returns 3Nk (our own). Real crystals deviate at intermediate temperatures where dispersion ceases to be linear (our own).

**Wikipedia:** [Debye model](https://en.wikipedia.org/wiki/Debye_model). It says: “The Debye model correctly predicts the low-temperature dependence of the heat capacity of solids, which is proportional to the cube of temperature – the Debye T³ law.”

**Sources:**

- P. Debye, Zur Theorie der spezifischen Wärmen (1912)
- C. Kittel, Introduction to Solid State Physics (2005)

### Lattice chain counting scales polymer mixing entropy by 1/N

**Remember:** Counting N-monomer chains on a lattice cuts polymer mixing entropy by 1/N, driving demixing at tiny χ.

*True by definition.* Rank \#13394. MSC 82D60 (Statistical mechanics of polymers). arXiv cond-mat.soft, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Flory–Huggins theory places chains of N connected monomers and single-site solvent molecules on a lattice at polymer volume fraction φ. Its mixing free energy per lattice site is f<sub>mix</sub>(φ)/(kT) = (φ/N) ln φ + (1 − φ) ln(1 − φ) + χ φ(1 − φ), where χ measures monomer–solvent repulsion.

**Problem.** The critical interaction parameter for polymer–solvent phase separation scales as χ<sub>c</sub> = (1 + 1/√N)²/2 → 1/2 as N → ∞, and the critical concentration shrinks as φ<sub>c</sub> ≈ 1/√N, explaining why long polymers almost always demix.

**How the definition helps.** Bonding N monomers into one chain cuts the number of independent translational centers by 1/N, dividing the polymer entropy term by N while keeping contact energy O(1) (our own). Setting f<sub>mix</sub>''(φ) = f<sub>mix</sub>'''(φ) = 0 then solves algebraically in two lines for χ<sub>c</sub> and φ<sub>c</sub> (our own). Neglecting chain correlations and fluctuations limits quantitative accuracy near the critical point (our own).

**Wikipedia:** [Flory–Huggins solution theory](https://en.wikipedia.org/wiki/Flory%E2%80%93Huggins_solution_theory). It says: “Flory–Huggins solution theory is a lattice model of the thermodynamics of polymer solutions which takes account of the great dissimilarity in molecular sizes in adapting the usual expression for the entropy of mixing.”

**Sources:**

- P. J. Flory, Thermodynamics of High Polymer Solutions (1942)
- M. L. Huggins, Solutions of Long Chain Compounds (1941)

### Dominant eigenvalue k<sub>eff</sub> sharply separates reactor criticality

**Remember:** Defining k<sub>eff</sub> as the leading fission-to-loss eigenvalue lets k<sub>eff</sub> = 1 uniquely divide decay from growth.

*True by definition.* Rank \#13509. MSC 82D75 (Nuclear reactor theory; neutron transport). arXiv math-ph, physics.comp-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In linear neutron transport, the neutron flux φ satisfies Lφ = (1/k<sub>eff</sub>) Fφ, where L encodes streaming, absorption, and scattering losses and F encodes fission production. The effective multiplication factor k<sub>eff</sub> is the largest positive eigenvalue of L⁻¹F.

**Problem.** Under positivity of the transport semigroup, k<sub>eff</sub> is a simple real eigenvalue with a unique strictly positive fundamental flux mode, and the chain reaction decays if k<sub>eff</sub> &lt; 1, sustains steadily if k<sub>eff</sub> = 1, and grows exponentially if k<sub>eff</sub> &gt; 1.

**How the definition helps.** Positivity of neutron scattering and fission makes L⁻¹F a positive compact operator, so the Krein–Rutman (Perron–Frobenius) theorem guarantees a unique positive dominant eigenmode at k<sub>eff</sub> (our own). All higher modes carry strictly smaller eigenvalues and decay relative to the fundamental mode (our own). Computing k<sub>eff</sub> numerically uses power iteration over fission generations (our own).

**Wikipedia:** [Criticality (status)](https://en.wikipedia.org/wiki/Criticality_%28status%29). It says: “In terms of effective neutron multiplication factor (K<sub>eff</sub>), K<sub>eff</sub> is 1 in criticality, less than 1 in subcriticality, greater than 1 in supercriticality.”

**Sources:**

- K. M. Case and P. F. Zweifel, Linear Transport Theory (1967)
- R. Dautray and J.-L. Lions, Mathematical Analysis and Numerical Methods for Science and Technology, Vol. 6 (1993)

### The Metropolis–Hastings rule maximizes reversible acceptance

**Remember:** Taking min(f(x,y), f(y,x)) as the accepted flow matches detailed balance while maximizing every off-diagonal move.

*True by definition.* Rank \#1631. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics). arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** With target probabilities π(x) &gt; 0 and proposal probabilities q(x,y), the proposed flow from x to y is f(x,y) = π(x)q(x,y). Metropolis–Hastings moves from x to a distinct y with probability min(f(x,y), f(y,x))/π(x), using the smaller flow in both directions, and stays at x otherwise.

**Problem.** Fix positive target probabilities on a finite state space. Among rules reversible for this target that accept or reject the same proposal, Metropolis–Hastings maximizes every transition probability between distinct states.

**How the definition helps.** Reversibility needs equal accepted flows both ways, and neither can exceed its proposed flow, so both are at most the smaller one (our own). Metropolis–Hastings attains this bound (our own). Dividing by the forward flow gives the usual acceptance ratio (our own).

**Wikipedia:** [Metropolis–Hastings algorithm](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm). It says: “A(x′, x) = min(1, (P(x′)/P(x))(g(x ∣ x′)/g(x′ ∣ x))).”

**Sources:**

- [Hastings, Monte Carlo sampling methods using Markov chains and their applications (1970)](https://doi.org/10.1093/biomet/57.1.97)

### Adding a nonnegative KL gap turns log-partition sums into variational bounds

**Remember:** Subtracting D<sub>KL</sub>(q ‖ p) ≥ 0 from ln Z gives the variational free-energy bound, avoiding partition sums.

*True by definition.* Rank \#2896. MSC 82M30 (Variational methods applied to problems in statistical mechanics), 82B30. arXiv stat.ML, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given an intractable unnormalized Gibbs model p(x) = Z<sup>−1</sup> exp(−E(x)) and a tractable trial family q(x), the evidence lower bound (ELBO, or negative variational free energy) is L(q) = −E<sub>q</sub>\[E(x)\] + H(q) = ln Z − D<sub>KL</sub>(q ‖ p).

**Problem.** For every trial distribution q, the ELBO lower-bounds the log partition function ln Z (equivalently, variational free energy upper-bounds the true Helmholtz free energy), with equality if and only if q equals the exact Gibbs law p.

**How the definition helps.** Expanding D<sub>KL</sub>(q ‖ p) = E<sub>q</sub>\[ln q + E + ln Z\] ≥ 0 isolates ln Z = L(q) + D<sub>KL</sub>(q ‖ p) in one algebraic line, making maximizing L(q) identical to minimizing KL divergence to the unknown posterior without ever computing Z (our own). Designing expressive yet tractable trial families q with tight bounds is the practical variational art (our own).

**Wikipedia:** [Evidence lower bound](https://en.wikipedia.org/wiki/Evidence_lower_bound). It says: “In variational Bayesian methods, the evidence lower bound (often abbreviated ELBO, also sometimes called the variational lower bound or negative variational free energy) is a useful lower bound on the log-likelihood of some observed data.”

**Sources:**

- M. J. Wainwright and M. I. Jordan, Graphical Models, Exponential Families, and Variational Inference (2008)

### Drawing waiting times from total exit rates simulates jump kinetics rejection-free

**Remember:** Sampling Δt \~ Exp(∑ a\_μ) and next channel μ with weight a\_μ/∑ a\_ν generates exact continuous-time master-equation paths.

*True by definition.* Rank \#5260. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics), 82C31. arXiv physics.comp-ph, q-bio.MN. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Gillespie stochastic simulation algorithm (kinetic Monte Carlo) advances a continuous-time Markov jump process with channel rates {a\_μ} by drawing the waiting time Δt from Exp(a<sub>0</sub>) where a<sub>0</sub> = ∑\_μ a\_μ and selecting the next reaction μ with probability a\_μ / a<sub>0</sub>.

**Problem.** Every simulated trajectory is an exact sample path of the underlying chemical or lattice master equation without time-discretization error or wasted rejected moves, even across huge timescales in rare-event kinetics.

**How the definition helps.** Because the minimum of independent exponential clocks with rates a\_μ is itself exponential with rate a<sub>0</sub> = ∑ a\_μ and is independent of which clock rings first (probability a\_μ/a<sub>0</sub>), the algorithm realizes the exact jump-chain distribution by definition (our own). Accelerating stiff networks with huge rate disparities requires tau-leaping or multiscale approximations (our own).

**Wikipedia:** [Gillespie algorithm](https://en.wikipedia.org/wiki/Gillespie_algorithm). It says: “In probability theory and computational science, the Gillespie algorithm, also known as the stochastic simulation algorithm (SSA), is a method for generating statistically exact sample trajectories of certain continuous-time Markov jump processes.”

**Sources:**

- D. T. Gillespie, Exact stochastic simulation of coupled chemical reactions (1977)

### Detailed-balance temperature swaps let low-T Monte Carlo chains escape energy traps

**Remember:** Swapping replicas at β<sub>1</sub> &lt; … &lt; β<sub>M</sub> with acceptance min(1, exp(Δβ ΔE)) preserves Gibbs laws across barriers.

*True by definition.* Rank \#5315. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics), 82D30. arXiv cond-mat.stat-mech, physics.comp-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Parallel tempering (replica exchange Monte Carlo) simulates M independent copies of a system at a ladder of inverse temperatures β<sub>1</sub> &lt; … &lt; β<sub>M</sub> and proposes swapping configurations (x<sub>i</sub>, x<sub>i+1</sub>) between adjacent temperatures with acceptance probability min(1, exp((β<sub>i+1</sub> − β<sub>i</sub>)(E(x<sub>i+1</sub>) − E(x<sub>i</sub>)))).

**Problem.** The extended product Gibbs distribution ∏<sub>i</sub> exp(−β<sub>i</sub> E(x<sub>i</sub>))/Z(β<sub>i</sub>) is preserved exactly, while configurations diffuse up to high temperatures to cross rugged spin-glass or protein-folding barriers and return to sample low-temperature basins.

**How the definition helps.** The product-measure ratio before and after swapping two replicas is identically exp((β<sub>i+1</sub> − β<sub>i</sub>)(E<sub>i+1</sub> − E<sub>i</sub>)), making detailed balance immediate by Metropolis–Hastings on the joint space (our own). Choosing temperature spacings that maintain healthy histogram overlap across first-order phase transitions requires adaptive tuning (our own).

**Wikipedia:** [Parallel tempering](https://en.wikipedia.org/wiki/Parallel_tempering). It says: “It addresses the problem that at high temperatures, one may have a stable state different from low temperature, whereas simulations at low temperatures may become "stuck" in a metastable state.”

**Sources:**

- R. H. Swendsen and J.-S. Wang, Replica Monte Carlo Simulation of Spin-Glasses (1986)
- K. Hukushima and K. Nemoto, Exchange Monte Carlo Method and Application to Spin Glass Simulations (1996)

### Exponential Boltzmann reweighting yields exact free-energy differences via Zwanzig

**Remember:** Factoring exp(−β E<sub>A</sub>) out of Z<sub>B</sub> turns the partition ratio Z<sub>B</sub>/Z<sub>A</sub> into the single-ensemble average ⟨exp(−β(E<sub>B</sub> − E<sub>A</sub>))⟩<sub>A</sub>.

*True by definition.* Rank \#5833. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics), 82B30. arXiv physics.chem-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Free-energy perturbation (the Zwanzig identity) expresses the Helmholtz free-energy difference between two Hamiltonians E<sub>A</sub> and E<sub>B</sub> at inverse temperature β as ΔF = F<sub>B</sub> − F<sub>A</sub> = −β<sup>−1</sup> ln ⟨exp(−β(E<sub>B</sub> − E<sub>A</sub>))⟩<sub>A</sub>.

**Problem.** Free-energy differences between distinct thermodynamic states or molecular species can be computed directly from equilibrium samples of one reference ensemble without ever evaluating absolute partition functions.

**How the definition helps.** Writing Z<sub>B</sub> / Z<sub>A</sub> = Z<sub>A</sub><sup>−1</sup> ∫ exp(−β(E<sub>B</sub> − E<sub>A</sub>)) exp(−β E<sub>A</sub>) dx immediately equates the ratio to ⟨exp(−β ΔE)⟩<sub>A</sub>, and taking −β<sup>−1</sup> ln gives the exact Zwanzig formula in one line (our own). Ensuring phase-space overlap so rare low-ΔE samples do not ruin statistical variance requires staging intermediate λ-windows or umbrella potentials (our own).

**Wikipedia:** [Free-energy perturbation](https://en.wikipedia.org/wiki/Free-energy_perturbation). It says: “According to the free-energy perturbation method, the free-energy difference for going from state A to state B is obtained from the following equation, known as the Zwanzig equation: ΔF(𝐀→𝐁)=F𝐁−F𝐀=−kBTln⁡⟨exp⁡(−E𝐁−E𝐀kBT)⟩𝐀”

**Sources:**

- R. W. Zwanzig, High-Temperature Equation of State by a Perturbation Method (1954)

### Time-centered implicit differences make diffusion PDEs unconditionally stable

**Remember:** Averaging explicit and implicit diffusion gives amplification (1 − r)/(1 + r) of modulus ≤ 1 for all Δt.

*True by definition.* Rank \#7692. MSC 82M20 (Finite difference methods applied to problems in statistical mechanics), 65M06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Crank–Nicolson finite-difference scheme advances a diffusion or Fokker–Planck PDE ∂<sub>t</sub> u = L u by centering the spatial operator at the midpoint: (u<sup>n+1</sup> − u<sup>n</sup>)/Δt = (1/2)(L<sub>h</sub> u<sup>n+1</sup> + L<sub>h</sub> u<sup>n</sup>).

**Problem.** For parabolic diffusion equations, Crank–Nicolson is second-order accurate in both space and time and unconditionally von Neumann stable for arbitrary Δt/Δx², avoiding the severe explicit Δt ≤ Δx²/(2D) step restriction.

**How the definition helps.** Applying Fourier analysis to a nonpositive discrete Laplacian eigenvalue −λ ≤ 0 yields amplification factor (1 − λΔt/2)/(1 + λΔt/2), whose magnitude never exceeds 1 for any Δt &gt; 0 while time-symmetry cancels first-order truncation error (our own). Avoiding decaying high-frequency oscillations when Δt is very large requires Rannacher startup damping (our own).

**Wikipedia:** [Crank–Nicolson method](https://en.wikipedia.org/wiki/Crank%E2%80%93Nicolson_method). It says: “For diffusion equations (and many other equations), it can be shown the Crank–Nicolson method is unconditionally stable.”

**Sources:**

- J. Crank and P. Nicolson, A practical method for numerical evaluation of solutions of partial differential equations of the heat-conduction type (1947)

### Renormalization fixed points explain universality and exponents

**Remember:** Linearizing coarse-graining flow at a fixed point splits relevant from irrelevant couplings, proving universality.

*True by definition.* Rank \#1354. MSC 82B28 (Renormalization group methods in equilibrium statistical mechanics), 82B27. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A renormalization group (RG) transformation R<sub>b</sub> coarse-grains short-distance degrees of freedom by a length factor b &gt; 1 and rescales couplings K ↦ R<sub>b</sub>(K). A fixed point K\* satisfies R<sub>b</sub>(K\*) = K\*, and the eigenvalues b<sup>y<sub>i</sub></sup> of its linearization classify perturbations as relevant (y<sub>i</sub> &gt; 0), marginal (y<sub>i</sub> = 0), or irrelevant (y<sub>i</sub> &lt; 0).

**Problem.** Microscopically different models whose couplings flow into the same RG fixed point share identical critical exponents, determined solely by the few relevant eigenvalues y<sub>i</sub> at K\*, establishing universality classes and Widom scaling.

**How the definition helps.** Iterating R<sub>b</sub> shrinks every irrelevant coupling to zero while amplifying only the relevant directions, erasing microscopic lattice details on the critical surface (our own). Transforming the free energy density f(K) = b<sup>-d</sup> f(R<sub>b</sub>(K)) plus an analytic part yields generalized homogeneity with exponents y<sub>i</sub> directly from the linearized eigenvalues (our own). Constructing nonperturbative RG maps rigorously in d = 3 remains a major analytical challenge (our own).

**Wikipedia:** [Renormalization group](https://en.wikipedia.org/wiki/Renormalization_group). It says: “the parameters of the model can be assigned to special values, known as a "fixed point", where the field theory is conformally invariant and any running couplings cease to change.”

**Sources:**

- K. G. Wilson, Renormalization Group and Critical Phenomena. I, II (1971)
- J. Cardy, Scaling and Renormalization in Statistical Physics (1996)

### Vortex–antivortex pairing defines topological transitions without local order

**Remember:** Classifying 2D XY phase fields by integer vortex winding turns a symmetry-preserving transition into pair unbinding.

*Makes the theorem clean to state or prove.* Rank \#2060. MSC 82B26 (Phase transitions (general) in equilibrium statistical mechanics), 82B20. arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a two-dimensional XY spin model with planar angle field θ(x), a vortex is a topological point defect around which θ winds by an integer multiple 2πq (q ∈ ℤ \\ {0}). Its isolated energy grows logarithmically as πJ q<sup>2</sup> ln(L/a), matching the logarithmic entropy 2 ln(L/a) of its placement.

**Problem.** Although continuous symmetry cannot break in 2D, the 2D XY model undergoes an infinite-order Berezinskii–Kosterlitz–Thouless phase transition from algebraic quasi-long-range order with bound vortex–antivortex pairs to exponential disorder with free vortices.

**How the definition helps.** Comparing the logarithmic free energy F = (πJ − 2k<sub>B</sub> T) ln(L/a) of an isolated vortex immediately locates the unbinding temperature where entropy beats energy, while neutral pairs cost finite energy below T<sub>BKT</sub> (our own). Renormalization of the spin stiffness by nested pairs is the harder step that yields the universal stiffness jump (our own).

**Wikipedia:** [Berezinskii–Kosterlitz–Thouless transition](https://en.wikipedia.org/wiki/Berezinskii%E2%80%93Kosterlitz%E2%80%93Thouless_transition). It says: “It is a transition from bound vortex-antivortex pairs at low temperatures to unpaired vortices and anti-vortices at some critical temperature.”

**Sources:**

- J. M. Kosterlitz and D. J. Thouless, Ordering, metastability and phase transitions in two-dimensional systems (1973)

### Random-cluster coupling turns Potts spin order into percolation

**Remember:** Opening agreeing Potts edges with probability 1 − exp(−K) turns spin correlation into cluster connectivity.

*True by definition.* Rank \#3144. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B43. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In the q-color Potts model on a finite graph (q ≥ 2), an edge of coupling K ≥ 0 weighs exp(K) when its colors agree, else one. The cluster coupling, given the coloring, opens each agreeing edge independently with probability 1 − exp(−K) and closes the rest.

**Problem.** With free boundary and no external field, two vertices have equal colors with probability 1/q + (1 − 1/q)c. Here c is the probability that a path of open edges connects them.

**How the definition helps.** Open edges join equal colors, so every open cluster has one color (our own). Given the open edges, all colorings constant on clusters have equal weight, since a closed edge contributes one and an open edge exp(K) − 1 (our own). So the clusters take independent uniform colors (our own). Two vertices agree surely when connected and with probability 1/q otherwise, which gives the formula (our own).

**Wikipedia:** [Potts model](https://en.wikipedia.org/wiki/Potts_model). It says: “two neighbouring FK clusters are colored independently.”

**Sources:**

- [Edwards and Sokal, Generalization of the Fortuin-Kasteleyn-Swendsen-Wang representation and Monte Carlo algorithm (1988)](https://doi.org/10.1103/PhysRevD.38.2009)

### Log-supermodularity makes increasing events positively correlated

**Remember:** The FKG lattice condition μ(x∨y)μ(x∧y) ≥ μ(x)μ(y) forces every pair of increasing events to correlate positively.

*True by definition.* Rank \#4572. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B43. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A positive probability measure μ on a finite distributive lattice satisfies the FKG lattice condition (log-supermodularity) if μ(x ∨ y) μ(x ∧ y) ≥ μ(x) μ(y) for all configurations x and y.

**Problem.** Whenever μ satisfies the FKG lattice condition, every pair of increasing functions f and g is positively correlated: 𝔼\[fg\] ≥ 𝔼\[f\]𝔼\[g\], yielding monotonicity in boundary conditions for ferromagnetic Ising, Potts, and random-cluster models.

**How the definition helps.** The FKG condition asserts that joining and meeting configurations never loses weight relative to keeping them apart, which is checked locally on single-site flips for nearest-neighbor ferromagnetic weights (our own). Holley's induction then couples conditioned measures monotonically, forcing positive association for all increasing observables at once (our own). Checking the lattice condition is immediate for ferromagnetic Ising and random-cluster models with q ≥ 1, but fails for antiferromagnets (our own).

**Wikipedia:** [FKG inequality](https://en.wikipedia.org/wiki/FKG_inequality). It says: “Informally, it says that in many random systems, increasing events are positively correlated, while an increasing and a decreasing event are negatively correlated.”

**Sources:**

- C. M. Fortuin, P. W. Kasteleyn, and J. Ginibre, Correlation inequalities on some partially ordered sets (1971)
- R. Holley, Remarks on the FKG inequalities (1974)

### Kramers–Wannier duality pins down the 2D Ising critical point

**Remember:** Mapping K to dual K\* via exp(−2K\*) = tanh K pairs singularities, fixing a unique critical point at sinh(2K) = 1.

*True by definition.* Rank \#4629. MSC 82B23 (Exactly solvable models; Bethe ansatz), 82B20. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the zero-field square-lattice Ising model, both directions have the same coupling K &gt; 0, the interaction strength times inverse temperature. The dual coupling K\* is the positive number with exp(−2K\*) = tanh K. Large K gives small K\*, so duality swaps low and high temperature.

**Problem.** Suppose the free energy has exactly one singularity at a positive real coupling. That coupling satisfies sinh(2K) = 1.

**How the definition helps.** The high-temperature expansion at K has the same weights as the low-temperature expansion at K\*, so the two free energies differ by an analytic term (our own). Singularities therefore come in pairs K and K\*, so a unique positive singularity must satisfy K = K\*. Then exp(−2K) = tanh K, which is equivalent to sinh(2K) = 1. The hard step carries the relation between the two expansions to the infinite-volume free energies (our own).

**Wikipedia:** [Kramers–Wannier duality](https://en.wikipedia.org/wiki/Kramers%E2%80%93Wannier_duality). It says: “in the case of there being a unique critical point, it would be located at K = K\*”

**Sources:**

- [Kramers and Wannier, Statistics of the Two-Dimensional Ferromagnet. Part I (1941)](https://doi.org/10.1103/PhysRev.60.252)

### Analytic continuation across the thermal strip forces stationarity

**Remember:** Continuing ω(AB(t)) analytically across 0 ≤ Im z ≤ β to ω(B(t)A) forces time invariance via Liouville's theorem.

*True by definition.* Rank \#4691. MSC 82B10 (Quantum equilibrium statistical mechanics (general)). arXiv math-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Kubo–Martin–Schwinger state at inverse temperature β &gt; 0 is a state ω on a unital observable algebra with a time evolution. For each pair A, B it has a bounded continuous function F on the strip 0 ≤ Im z ≤ β, analytic inside. The edges of F are F(t) = ω(AB(t)) and F(t + iβ) = ω(B(t)A) for real t, where B(t) is B evolved in time.

**Problem.** Every Kubo–Martin–Schwinger state at positive inverse temperature is invariant under real-time evolution.

**How the definition helps.** With A the identity, both strip edges equal ω(B(t)), so translated strips glue, analytically by Morera’s theorem (our own). The union is a bounded entire function, constant by Liouville’s theorem, so ω(B(t)) = ω(B) (our own).

**Wikipedia:** [KMS state](https://en.wikipedia.org/wiki/KMS_state). It says: “a state satisfying the KMS condition”

**Sources:**

- [Haag, Hugenholtz and Winnink, On the equilibrium states in quantum statistical mechanics (1967)](https://doi.org/10.1007/BF01646342)

### Mayer weights collapse log grand sums to connected clusters

**Remember:** Setting f = exp(−βu) − 1 expands Ξ over Mayer graphs whose logarithm retains only connected clusters.

*True by definition.* Rank \#6077. MSC 82B21 (Continuum models (systems of particles, etc.) arising in equilibrium statistical mechanics). arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Take a classical gas in finite volume whose energy is a sum of pair energies. The Mayer weight of a pair with energy u is f = exp(−βu) − 1, with β the inverse temperature. A Mayer graph joins some pairs of particles by edges, and its weight is the product of f over its edges.

**Problem.** Assume all graph integrals at each fixed particle count exist. In the formal series for the logarithm of the grand partition function, only connected Mayer graphs contribute.

**How the definition helps.** Each pair has Boltzmann factor 1 + f, so the product over pairs expands into the sum of all Mayer graph weights (our own). Each graph splits uniquely into connected components, so the grand partition function sums over sets of connected clusters (our own). With the factorial for labeled particles, a sum over sets of clusters is the exponential of the sum over single clusters (our own). The argument is formal, and convergence at nonzero activity needs a separate estimate (our own).

**Wikipedia:** [Cluster expansion](https://en.wikipedia.org/wiki/Cluster_expansion). It says: “Next, define the Mayer function fᵢⱼ by exp\[−βu₂(rᵢⱼ)\] = 1 + fᵢⱼ.”

**Paper or page:** [An inverse cluster expansion or the chemical potential](https://arxiv.org/abs/2312.13144v3). It says: “denotes the set of partitions of η into k non-empty sets”

**Sources:**

- [Fabio Frommer, An inverse cluster expansion or the chemical potential](https://arxiv.org/abs/2312.13144v3)

### Non-analytic phase transitions require the thermodynamic limit

**Remember:** Defining transitions as free-energy non-analyticities bars them in finite systems, where Z is analytic.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6805. MSC 82B26 (Phase transitions (general) in equilibrium statistical mechanics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A phase transition is a point where the free energy is not analytic in a thermodynamic variable such as temperature. Not analytic means not locally equal to a convergent power series.

**Problem.** For a finite system with finitely many states and fixed finite energies, the free energy is analytic at every positive temperature. So a phase transition in this class needs a thermodynamic limit, the limit of infinitely many particles.

**How the definition helps.** A finite sum of positive analytic Boltzmann weights is positive and analytic at positive temperature (our own). Its logarithm times minus the thermal energy is then analytic, so no transition can occur (our own).

**Wikipedia:** [Phase transition](https://en.wikipedia.org/wiki/Phase_transition). It says: “Phase transitions occur when the thermodynamic free energy of a system is non-analytic for some choice of thermodynamic variables”

**Sources:**

- [Yang, C. N.; Lee, T. D. (1952). Statistical theory of equations of state and phase transitions. I. Theory of condensation. Physical Review 87(3), 404–409.](https://doi.org/10.1103/PhysRev.87.404)

### Dirichlet-energy heights have Green's-function covariance

**Remember:** Weighting height fields by Dirichlet energy ∑ (∇h)² makes covariances equal the Laplacian Green's function.

*True by definition.* Rank \#8656. MSC 82B31 (Stochastic methods applied to problems in equilibrium statistical mechanics), 82B41. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The discrete Gaussian free field on a graph with zero boundary values weights height configurations h by exp(−(1/2) ∑<sub>x∼y</sub> (h(x) − h(y))²) = exp(−(1/2) ⟨h, (−Δ)h⟩), where −Δ is the graph Laplacian.

**Problem.** The covariance ⟨h(x) h(y)⟩ equals the Green's function G(x, y) = (−Δ)⁻¹(x, y), and conditioning on boundary values decomposes h into the harmonic extension of the boundary plus an independent zero-boundary field (domain Markov property).

**How the definition helps.** The Gaussian precision matrix is literally the graph Laplacian −Δ, so inverting it gives covariance (−Δ)⁻¹ immediately (our own). Orthogonality of harmonic functions and zero-boundary functions under the Dirichlet inner product ⟨∇u, ∇v⟩ factors the density into an independent harmonic shift plus interior fluctuations (our own). In 2D, conformal invariance of Dirichlet energy carries the field to a conformally invariant continuum limit (our own).

**Wikipedia:** [Gaussian free field](https://en.wikipedia.org/wiki/Gaussian_free_field). It says: “In probability theory and statistical mechanics, the Gaussian free field (GFF) is a Gaussian random field, a central model of random surfaces (random height functions).”

**Sources:**

- S. Sheffield, Gaussian free fields for mathematicians (2007)
- S. Friedli and Y. Velenik, Statistical Mechanics of Lattice Systems (2017)

### Kasteleyn face signs turn planar dimer counts into determinants

**Remember:** Signing planar bipartite edges so 2k-faces multiply to (−1)<sup>k+1</sup> aligns matching signs so \|det K\| counts dimers.

*Rules out counterexamples.* Rank \#9161. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 05C70. arXiv math-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Kasteleyn matrix of a finite connected bipartite plane graph has rows for black vertices and columns for white ones. Each entry is a nonnegative edge weight with a chosen sign, or zero at a missing edge. The sign product around each bounded face of length 2k, counting repeated edges, is (−1)ᵏ⁺¹.

**Problem.** Assume the graph is simple and has a perfect matching, a set of edges covering each vertex exactly once. Then the absolute value of the determinant of a Kasteleyn matrix is the sum over perfect matchings of the products of their edge weights.

**How the definition helps.** The face rule makes the determinant terms of all perfect matchings carry the same sign, so none cancel (our own). With unsigned unit weights on a square, the two matchings cancel to zero (our own). The work is to construct the signs and extend the face rule to cycles along which two matchings differ (our own).

**Wikipedia:** [Pfaffian orientation](https://en.wikipedia.org/wiki/Pfaffian_orientation). It says: “the choice of a Pfaffian orientation ensures that these contributions all have the same sign”

**Paper or page:** [Rank-N Dimer Models on Surfaces](https://arxiv.org/abs/2408.12066v1). It says: “Let the reference matching ℛ and Kasteleyn signs ε correspond to a spin structure η.”

**Sources:**

- [Sri Tata, Rank-N Dimer Models on Surfaces](https://arxiv.org/abs/2408.12066v1)
- [P. W. Kasteleyn, The statistics of dimers on a lattice (1961)](https://doi.org/10.1016/0031-8914(61)90063-5)

### Exponentially localized eigenstates halt wave diffusion in disorder

**Remember:** Exponentially decaying Green's functions and eigenstates formalize wave trapping in disordered media.

*Makes the theorem clean to state or prove.* Rank \#9219. MSC 82B44 (Disordered systems (random Ising models, random Schrödinger operators, etc.) in equilibrium statistical mechanics). arXiv math-ph, cond-mat.dis-nn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Anderson tight-binding model is a random lattice Schrödinger operator H = −Δ + λ V\_ω with i.i.d. random on-site potentials V\_ω(x). It exhibits Anderson (dynamical) localization in an energy interval if Green's functions and eigenfunctions decay exponentially in space with pure point spectrum.

**Problem.** In 1D for any nonzero disorder λ &gt; 0, and in any dimension at strong disorder or band edges, wave packets stay exponentially confined for all time, giving zero diffusion and an insulating phase.

**How the definition helps.** Exponential decay of the fractional-moment Green's function 𝔼\[\|G(x, y; E)\|<sup>s</sup>\] ≤ C exp(−μ\|x − y\|) implies by RAGE and Simon–Wolff criteria that the spectrum is pure point with exponentially localized eigenstates (our own). Once eigenstates are exponentially trapped, no wave packet can spread ballistically or diffusively (our own). Proving localization rigorously in d ≥ 2 uses multiscale analysis or the Aizenman–Molchanov fractional-moment method (our own).

**Wikipedia:** [Anderson localization](https://en.wikipedia.org/wiki/Anderson_localization). It says: “Anderson localization (also known as strong localization) is the absence of diffusion of waves in a disordered medium. In other words, disordered media are good at trapping waves.”

**Sources:**

- P. W. Anderson, Absence of Diffusion in Certain Random Lattices (1958)
- M. Aizenman and S. Molchanov, Localization at large disorder and at extreme energies: an elementary derivation (1993)

### Ferromagnetic couplings make spin correlations positive and monotone

**Remember:** Nonnegative couplings J<sub>A</sub> ≥ 0 make every Ising spin monomial average ⟨σ<sub>A</sub>⟩ ≥ 0 and nondecreasing in every coupling.

*True by definition.* Rank \#11309. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics). arXiv math-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A ferromagnetic Ising Hamiltonian on ±1 spins takes the form H(σ) = −∑<sub>A</sub> J<sub>A</sub> σ<sub>A</sub> with every coupling J<sub>A</sub> ≥ 0, where σ<sub>A</sub> = ∏<sub>i∈A</sub> σ<sub>i</sub>.

**Problem.** Every spin-monomial expectation is nonnegative (⟨σ<sub>A</sub>⟩ ≥ 0, first Griffiths inequality) and increases with every coupling (∂⟨σ<sub>A</sub>⟩/∂J<sub>B</sub> = ⟨σ<sub>A</sub> σ<sub>B</sub>⟩ − ⟨σ<sub>A</sub>⟩⟨σ<sub>B</sub>⟩ ≥ 0, second Griffiths inequality), guaranteeing monotone thermodynamic limits.

**How the definition helps.** Expanding exp(β ∑ J<sub>A</sub> σ<sub>A</sub>) in power series produces only nonnegative coefficients, and spin-flip summation over ±1 kills odd powers while leaving positive even terms, proving ⟨σ<sub>A</sub>⟩ ≥ 0 directly (our own). Duplicating the spins into two copies and rotating variables proves ⟨σ<sub>A</sub> σ<sub>B</sub>⟩ − ⟨σ<sub>A</sub>⟩⟨σ<sub>B</sub>⟩ ≥ 0 by the same positive expansion (our own). Monotonicity in couplings lets one enlarge finite volumes monotonically to construct infinite-volume Gibbs states (our own).

**Wikipedia:** [Griffiths inequality](https://en.wikipedia.org/wiki/Griffiths_inequality). It says: “Informally, it says that in ferromagnetic spin systems, if the a-priori distribution of the spin is invariant under spin flipping, the correlation of any monomial of the spins is non-negative; and the two point correlation of two monomial of the spins is non-negative.”

**Sources:**

- R. B. Griffiths, Correlations in Ising Ferromagnets. I, II (1967)
- D. G. Kelly and S. Sherman, General Griffiths' inequalities on correlations in Ising ferromagnets (1968)

### Hubbard–Stratonovich auxiliary fields decouple mean-field spins

**Remember:** Introducing one Gaussian field y turns quadratic mean-field spin couplings into conditionally independent spins.

*True by definition.* Rank \#11351. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B26. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Take n spins sᵢ ∈ {−1,1} with mean-field coupling a &gt; 0, where every pair interacts equally, and fixed site fields hᵢ. The shared field is one extra real variable y with joint density proportional to exp(−ny²/(2a) + ∑ᵢ(hᵢ + y)sᵢ) (our own). Each spin then feels only its own field hᵢ plus the shared field y (our own).

**Problem.** Given the shared field y, all spins are independent. If y concentrates at y₀ as n grows, any fixed set of spins tends in law to independent spins with fields hᵢ + y₀.

**How the definition helps.** Fixing y makes the weight a product of one-spin factors, and integrating y out recovers the mean-field interaction exactly (our own). Each one-spin probability is continuous in y, so concentration of y gives the product limit (our own). The hard step in the cited model is proving that concentration for almost every choice of site fields (our own).

**Paper or page:** [Propagation of chaos in the Random field Curie-Weiss model](https://arxiv.org/abs/2312.01866v1). It says: “Assume that the function G(y) has a unique, non-degenerate global maximum in some point y₀.”

**Sources:**

- [Matthias Löwe, Zakhar Kabluchko, Propagation of chaos in the Random field Curie-Weiss model](https://arxiv.org/abs/2312.01866v1)

### Widom homogeneity locks critical exponents into scaling laws

**Remember:** Generalized homogeneity of singular free energy near T<sub>c</sub> determines all critical exponents from two numbers.

*True by definition.* Rank \#11399. MSC 82B27 (Critical phenomena in equilibrium statistical mechanics). arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Widom scaling hypothesis posits that near a critical point (t = (T − T<sub>c</sub>)/T<sub>c</sub>, h = 0), the singular part of the free energy density is generalized homogeneous: f<sub>s</sub>(λ<sup>y<sub>t</sub></sup> t, λ<sup>y<sub>h</sub></sup> h) = λ<sup>d</sup> f<sub>s</sub>(t, h) for all λ &gt; 0.

**Problem.** All thermodynamic critical exponents (α, β, γ, δ) follow from just the two scaling exponents y<sub>t</sub> and y<sub>h</sub>, forcing the Rushbrooke identity α + 2β + γ = 2 and the Widom identity γ = β(δ − 1).

**How the definition helps.** Setting λ = \|t\|<sup>-1/y<sub>t</sub></sup> collapses the two-variable function f<sub>s</sub>(t, h) to \|t\|<sup>d/y<sub>t</sub></sup> Φ(h/\|t\|<sup>y<sub>h</sub>/y<sub>t</sub></sup>) (our own). Differentiating once or twice in t and h reads off α, β, γ, δ directly as linear combinations of d/y<sub>t</sub> and y<sub>h</sub>/y<sub>t</sub>, so eliminating those two ratios yields the scaling identities immediately (our own). Deriving homogeneity itself from microscopic models is the achievement of the renormalization group (our own).

**Wikipedia:** [Widom scaling](https://en.wikipedia.org/wiki/Widom_scaling). It says: “Widom scaling (after Benjamin Widom) is a hypothesis in statistical mechanics regarding the free energy of a magnetic system near its critical point which leads to the critical exponents becoming no longer independent so that they can be parameterized in terms of two values.”

**Sources:**

- B. Widom, Equation of State in the Neighborhood of the Critical Point (1965)
- L. P. Kadanoff, Scaling laws for Ising models near T<sub>c</sub> (1966)

### Replicating n copies turns quenched log averages into moments

**Remember:** Writing 𝔼\[ln Z\] = lim<sub>n→0</sub> (𝔼\[Z<sup>n</sup>\] − 1)/n trades a hard log average for integer moments of n coupled replicas.

*True by definition.* Rank \#11437. MSC 82B44 (Disordered systems (random Ising models, random Schrödinger operators, etc.) in equilibrium statistical mechanics), 82D30. arXiv cond-mat.dis-nn, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a disordered system with random partition function Z, the quenched free energy averages ln Z over disorder. The replica trick writes 𝔼\[ln Z\] = lim<sub>n→0</sub> (𝔼\[Z<sup>n</sup>\] − 1)/n, computing 𝔼\[Z<sup>n</sup>\] for positive integers n by introducing n identical copies (replicas) sharing the same disorder and then analytically continuing n → 0.

**Problem.** Averaging over quenched disorder first eliminates the random couplings in favor of deterministic interactions among n replicas, reducing spin-glass thermodynamics to saddle-point equations in the n × n overlap matrix.

**How the definition helps.** While averaging ln Z directly mixes the denominator Z with random couplings, Z<sup>n</sup> is a polynomial sum over n copies whose disorder average is an explicit Gaussian integral (our own). Taking the n → 0 limit of the resulting saddle point predicts both replica-symmetric and Parisi replica-symmetry-broken phases (our own). Rigorously justifying the analytic continuation from integer n to n → 0 requires separate proofs like Guerra interpolation and Talagrand's theorem (our own).

**Wikipedia:** [Replica trick](https://en.wikipedia.org/wiki/Replica_trick). It says: “It is typically used to simplify the calculation of 𝔼\[ln Z\], the expected value of ln Z, reducing the problem to calculating the disorder average 𝔼\[Z<sup>n</sup>\] where n is assumed to be an integer.”

**Sources:**

- S. F. Edwards and P. W. Anderson, Theory of spin glasses (1975)
- M. Mézard, G. Parisi, and M. A. Virasoro, Spin Glass Theory and Beyond (1987)

### Positivity guarantees Markov fields factorize over cliques

**Remember:** Requiring strictly positive probabilities expands log-weights into clique factors, barring hidden zeros.

*Rules out counterexamples.* Rank \#11705. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 60G60. arXiv math-ph, math.PR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A positive Markov random field on a finite graph with finite spin spaces gives every configuration positive probability. It makes each spin conditionally independent of its non-neighbors given its neighbors.

**Problem.** A positive finite-state Markov random field is a product of weights on cliques, sets of pairwise adjacent vertices. Without positivity, the local conditional independence rule does not imply that product form.

**How the definition helps.** Positivity lets the Hammersley–Clifford proof expand log probabilities into clique contributions (our own). Our own counterexample is a four-cycle with equal mass on 0011, 0100, 0101 and 1000 in cyclic order, which satisfies the local rule. Every edge allows 00, yet 0000 has zero mass, so no nonnegative clique factors give this law (our own).

**Wikipedia:** [Gibbs measure](https://en.wikipedia.org/wiki/Gibbs_measure). It says: “any positive probability distribution (nonzero density everywhere) having the Markov property can be represented as a Gibbs measure for an appropriate energy function.”

**Sources:**

- [C. J. Preston, Generalized Gibbs states and Markov random fields (1973)](https://doi.org/10.2307/1426035)

### Log-generating derivatives vanish across independent spin blocks

**Remember:** Defining connected correlations as mixed derivatives of ln 𝔼\[exp(∑ t<sub>i</sub> X<sub>i</sub>)\] kills them across independent groups.

*True by definition.* Rank \#11736. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 60E10. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For bounded real random variables X₁,…,Xₙ, the joint connected correlation is the mixed derivative at zero, once in each tᵢ, of log 𝔼\[exp(∑ᵢ tᵢXᵢ)\].

**Problem.** The connected correlation vanishes when the variables split into two nonempty independent groups. For independent lattice spins, products involving disjoint groups of sites give an example.

**How the definition helps.** Independence of two groups factors the expectation, so its log is a sum of two functions, each free of one group’s parameters (our own). A derivative taken once in every parameter kills both terms (our own).

**Paper or page:** [The Strong Gauss Lucas Theorem and Analyticity of Correlation Functions via the Lee-Yang Theorem](https://arxiv.org/abs/2111.00650v1). It says: “Then the Ursell function u<sub>k+2</sub>(σ<sub>p</sub>, σ\_ℓ, σ<sup>A<sub>1</sub></sup>, …, σ<sup>A<sub>k</sub></sup>) = 0.”

**Sources:**

- [Barry Simon, The Strong Gauss Lucas Theorem and Analyticity of Correlation Functions via the Lee-Yang Theorem](https://arxiv.org/abs/2111.00650v1)

### Expected pivotal edges equal the exact percolation slope dP/dp

**Remember:** Calling an edge pivotal when flipping it toggles an increasing event makes dP(A)/dp equal expected pivotals.

*True by definition.* Rank \#12029. MSC 82B43 (Percolation), 60K35. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In independent bond percolation on a finite graph, an edge e is pivotal for an event A in configuration ω if toggling e between open and closed changes whether ω belongs to A.

**Problem.** For any increasing event A depending on finitely many edges, Russo–Margulis's formula gives dP<sub>p</sub>(A)/dp = ∑<sub>e</sub> P<sub>p</sub>(e is pivotal for A), the expected number of pivotal edges, driving sharp-threshold theorems.

**How the definition helps.** Giving each edge its own parameter p<sub>e</sub> makes P(A) multilinear in the p<sub>e</sub>; differentiating in p<sub>e</sub> subtracts the probability with e closed from that with e open, which for increasing A equals P(e is pivotal) (our own). Applying the chain rule with all p<sub>e</sub> = p sums over edges in one line (our own). Proving sharp transitions then reduces to lower-bounding the expected number of pivotals (our own).

**Wikipedia:** [Analysis of Boolean functions](https://en.wikipedia.org/wiki/Analysis_of_Boolean_functions). It says: “The Russo–Margulis formula is key for proving sharp threshold theorems such as Friedgut's.”

**Sources:**

- L. Russo, On the critical percolation probabilities (1981)
- G. A. Margulis, Probabilistic characteristics of graphs with large connectivity (1974)

### Disjoint edge witnesses bound joint percolation probabilities

**Remember:** Requiring disjoint open edge sets to certify two increasing events yields the BK upper bound P(A ∘ B) ≤ P(A)P(B).

*Rules out counterexamples.* Rank \#12397. MSC 82B43 (Percolation), 60K35. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An increasing event is one that stays true when more edges open. Two increasing events occur disjointly if two disjoint sets of open edges certify them, each set forcing its own event.

**Problem.** Open the edges of a finite graph independently. The probability that two increasing events occur disjointly is at most the product of their probabilities.

**How the definition helps.** Disjoint witnesses stop one open edge from counting for both events, which can make a plain intersection too likely (our own). Let both events be that one edge is open, with probability p strictly between 0 and 1 (our own). The intersection has probability p &gt; p², disjoint occurrence is impossible, and the van den Berg–Kesten theorem proves the bound in general (our own).

**Wikipedia:** [Van den Berg–Kesten inequality](https://en.wikipedia.org/wiki/Van_den_Berg%E2%80%93Kesten_inequality). It says: “whose memberships in A and in B can be verified on disjoint subsets of indices.”

**Sources:**

- [J. van den Berg and H. Kesten, Inequalities with applications to percolation and reliability (1985)](https://doi.org/10.2307/3213860)

### Local stability keeps continuum grand partition sums finite

**Remember:** Bounding the energy drop from adding one particle by C bounds n-particle weights by exp(Cn), ensuring finite Ξ.

*Rules out counterexamples.* Rank \#13312. MSC 82B21 (Continuum models (systems of particles, etc.) arising in equilibrium statistical mechanics). arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A particle interaction is locally stable if adding one particle lowers the energy by at most a fixed constant C, in units of thermal energy. This holds for every allowed configuration, fixed exterior particles included.

**Problem.** Fix an allowed exterior around a bounded region of finite volume. At any finite nonnegative activity, the grand partition function, the sum of the weights of all particle counts with one activity factor per particle, is finite.

**How the definition helps.** Each particle multiplies the weight by at most exp(C), so n particles in volume V at activity z contribute at most (zV exp(C))ⁿ/n! (our own). The sum is therefore at most exp(zV exp(C)) (our own). With empty exterior, a constant negative pair energy lowers the energy quadratically in n, and the sum diverges for every z, V &gt; 0 (our own).

**Paper or page:** [Uniqueness of locally stable Gibbs point processes via spatial birth-death dynamics](https://arxiv.org/abs/2407.01321v1). It says: “In particular, μ₍Λ∣ξ₎ is well-defined.”

**Sources:**

- [Samuel Baguley, Andreas Göbel, Marcus Pappik, Uniqueness of locally stable Gibbs point processes via spatial birth-death dynamics](https://arxiv.org/abs/2407.01321v1)

### Detailed balance locks equilibrium fluctuation spectra to linear dissipative response

**Remember:** Perturbing a canonical state by −f A pairs Boltzmann weights with response, forcing Im χ(ω) = (ω/2k<sub>B</sub> T) S<sub>AA</sub>(ω).

*True by definition.* Rank \#1387. MSC 82C35 (Irreversible thermodynamics, including Onsager-Machlup theory), 82C05, 80M60. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an observable A in thermal equilibrium at temperature T, the linear susceptibility χ(t) measures ⟨ΔA(t)⟩ per unit impulsive force coupled to A, while S<sub>AA</sub>(ω) is the Fourier transform of the equilibrium autocorrelation ⟨A(t)A(0)⟩.

**Problem.** The dissipative imaginary part of the linear response function is universally fixed by the equilibrium fluctuation spectrum: Im χ(ω) = (1/2ℏ) tanh(βℏω/2) S<sub>AA</sub>(ω), reducing classically to (ω/2k<sub>B</sub> T) S<sub>AA</sub>(ω) (Callen–Welton / fluctuation–dissipation theorem).

**How the definition helps.** In the energy eigenbasis (or classical Gibbs state), the commutator response ⟨\[A(t), A(0)\]⟩ and anticommutator correlation ⟨{A(t), A(0)}⟩ share identical matrix elements weighted by e<sup>−βE<sub>n</sub></sup> ± e<sup>−βE<sub>m</sub></sup>, whose ratio is identically tanh(βℏω/2) (our own). Extending the relation to aging or nonequilibrium steady states breaks this balance and requires extra frenetic terms (our own).

**Wikipedia:** [Fluctuation–dissipation theorem](https://en.wikipedia.org/wiki/Fluctuation%E2%80%93dissipation_theorem). It says: “Given that a system obeys detailed balance, the theorem is a proof that thermodynamic fluctuations in a physical variable predict the response quantified by the admittance or impedance (in their general sense, not only in electromagnetic terms) of the same physical variable (like voltage, temperature difference, etc.), and vice versa.”

**Sources:**

- H. B. Callen and T. A. Welton, Irreversibility and Generalized Noise (1951)
- R. Kubo, The fluctuation-dissipation theorem (1966)

### Pre-collision independence drives Boltzmann's H-theorem

**Remember:** Factoring pre-collision pair densities into one-particle products drives Boltzmann's H-theorem and breaks reversal.

*Rules out counterexamples.* Rank \#3836. MSC 82C40 (Kinetic theory of gases in time-dependent statistical mechanics). arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Molecular chaos assumes that two particles about to collide are independent: their joint velocity density is the product of their one-particle velocity densities.

**Problem.** The spatially homogeneous Boltzmann equation evolves a gas’s velocity density under molecular chaos, and H is the integral of that density times its logarithm. For a smooth positive solution with an elastic, reversal-invariant collision kernel, finite H and enough integrability, H cannot increase.

**How the definition helps.** With the product assumption, collision symmetry pairs the gain and loss terms in the derivative of H (our own). With x and y the density products before and after collision, that derivative integrates −(x − y)(ln x − ln y) ≤ 0 against nonnegative weights (our own). Time reversal makes correlated outgoing partners incoming, which violates molecular chaos (our own).

**Wikipedia:** [H-theorem](https://en.wikipedia.org/wiki/H-theorem). It says: “there must be a matching reversed state where H increases over time”

**Sources:**

- [Boltzmann, Further Studies on the Thermal Equilibrium of Gas Molecules (1872, English translation 2003)](https://doi.org/10.1142/9781848161337_0015)

### Biased hard-core hopping yields exact nonequilibrium current-density phases

**Remember:** Single-occupancy biased 1D hopping yields Bernoulli invariants on ℤ and exact Burgers hydrodynamic shocks.

*Makes the theorem clean to state or prove.* Rank \#3912. MSC 82C22 (Interacting particle systems in time-dependent statistical mechanics), 82C23. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The asymmetric simple exclusion process (ASEP) places at most one particle per site on ℤ (or a finite chain with boundary reservoirs); each particle jumps right at rate p and left at rate q if the target site is empty.

**Problem.** On ℤ, every homogeneous Bernoulli product measure is stationary with exact current J(ρ) = (p − q)ρ(1 − ρ), whose macroscopic density obeys the inviscid Burgers equation with shocks and rarefaction fans.

**How the definition helps.** Single-site exclusion makes the jump rate between adjacent sites depend solely on the local pair (1,0) vs (0,1), so product weights cancel pairwise in the infinite-line generator and open-boundary steady states reduce to a quadratic matrix-product algebra (our own). Deriving the exact Tracy–Widom current fluctuations requires Bethe ansatz or determinantal techniques (our own).

**Wikipedia:** [Asymmetric simple exclusion process](https://en.wikipedia.org/wiki/Asymmetric_simple_exclusion_process). It says: “The process with parameters p,q⩾0,p+q=1 is a continuous-time Markov process on S={0,1}ℤ, the 1s being thought of as particles and the 0s as empty sites.”

**Sources:**

- F. Spitzer, Interaction of Markov Processes (1970)
- B. Derrida, M. R. Evans, V. Hakim, and V. Pasquier, Exact solution of a 1D asymmetric exclusion model using a matrix formulation (1993)

### Knudsen-number expansion around local Maxwellians derives Navier–Stokes kinetics

**Remember:** Expanding f = f<sup>(0)</sup> + ε f<sup>(1)</sup> + … around local Maxwellians turns Boltzmann's nullspace into Euler and Navier–Stokes PDEs.

*Makes the theorem clean to state or prove.* Rank \#4743. MSC 82C40 (Kinetic theory of gases in time-dependent statistical mechanics), 76P05, 35Q20. arXiv math.AP, cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Chapman–Enskog expansion expands the Boltzmann distribution f = f<sup>(0)</sup> + ε f<sup>(1)</sup> + ε² f<sup>(2)</sup> + … in the small Knudsen number ε (mean free path over macroscopic length), where f<sup>(0)</sup> is the local Maxwellian parameterized solely by density, velocity, and temperature.

**Problem.** At order ε<sup>0</sup>, the Boltzmann equation yields the compressible Euler equations; at order ε<sup>1</sup>, solvability of the linearized collision equation yields the Navier–Stokes–Fourier equations with explicit microscopic formulas for viscosity and thermal conductivity.

**How the definition helps.** Because local Maxwellians span the exact kernel of the collision operator while collisional invariants (1, v, \|v\|²) span its cokernel, Fredholm solvability at each order in ε automatically produces hydrodynamic balance laws and linear constitutive fluxes (our own). Proving rigorous convergence of the expansion from Boltzmann to Navier–Stokes globally in time is a landmark PDE challenge (our own).

**Wikipedia:** [Chapman–Enskog theory](https://en.wikipedia.org/wiki/Chapman%E2%80%93Enskog_theory). It says: “Chapman–Enskog theory provides a framework in which equations of hydrodynamics for a gas can be derived from the Boltzmann equation.”

**Sources:**

- S. Chapman and T. G. Cowling, The Mathematical Theory of Non-Uniform Gases (1939)

### Equilibrium current autocorrelations yield transport coefficients

**Remember:** Integrating equilibrium flux time-autocorrelations gives exact diffusivity, viscosity, and conductivity.

*True by definition.* Rank \#5541. MSC 82C70 (Transport processes in time-dependent statistical mechanics), 82C35. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In linear response around thermal equilibrium, a macroscopic transport coefficient γ is defined by the Green–Kubo integral γ = ∫<sub>0</sub><sup>∞</sup> ⟨J(t) J(0)⟩<sub>eq</sub> dt (up to volume and kT factors), where J(t) is the microscopic flux of the conserved quantity.

**Problem.** Macroscopic irreversible transport coefficients—such as self-diffusion, shear viscosity, thermal conductivity, and electrical conductivity—equal integrals of spontaneous equilibrium flux autocorrelations, with no external driving required.

**How the definition helps.** Perturbing equilibrium weakly and integrating the linearized Liouville or von Neumann equation expresses the induced flux directly as the time integral of equilibrium flux–flux correlations (our own). For diffusion, integrating velocity autocorrelation ⟨v(t)·v(0)⟩ immediately recovers Einstein's mean-squared displacement rate lim ⟨\|x(t)−x(0)\|²⟩/(2dt) (our own). Proving convergence of the time integral in interacting models is hard, and long-time tails can even make it diverge in low dimensions (our own).

**Wikipedia:** [Green–Kubo relations](https://en.wikipedia.org/wiki/Green%E2%80%93Kubo_relations). It says: “Green-Kubo relations are important because they relate a macroscopic transport coefficient to the correlation function of a microscopic variable.”

**Sources:**

- M. S. Green, Markoff Random Processes and the Statistical Mechanics of Time-Dependent Phenomena. II (1954)
- R. Kubo, Statistical-Mechanical Theory of Irreversible Processes. I (1957)

### Projection operators split exact dynamics into drift, memory, and noise

**Remember:** Splitting Liouville flow with projectors P and Q = 1 − P turns exact dynamics into a generalized Langevin PDE.

*True by definition.* Rank \#6864. MSC 82C05 (Classical dynamic and nonequilibrium statistical mechanics (general)), 82C31, 70L05. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a subspace of slow observables and an inner product on phase-space functions, the Mori–Zwanzig projector P projects any observable onto the slow subspace while Q = 1 − P projects onto the orthogonal fast complement.

**Problem.** Every exact autonomous Hamiltonian evolution of slow variables A(t) satisfies the closed generalized Langevin equation dA/dt = iΩ A(t) − ∫<sub>0</sub><sup>t</sup> K(t − s) A(s) ds + F(t), with noise F(t) orthogonal to A(0) and memory K tied to F.

**How the definition helps.** Applying Dyson's operator identity to exp(iLt) with L = P L + Q L decomposes the Liouville propagator algebraically into streaming, projected memory convolution, and orthogonal dynamics exp(iQLt) (our own). Computing or approximating the projected memory kernel K(t) without solving the full many-body problem is the practical bottleneck (our own).

**Wikipedia:** [Mori–Zwanzig formalism](https://en.wikipedia.org/wiki/Mori%E2%80%93Zwanzig_formalism). It says: “It allows the splitting of the dynamics of a system into a relevant and an irrelevant part using projection operators, which helps to find closed equations of motion for the relevant part.”

**Sources:**

- H. Mori, Transport, Collective Motion, and Brownian Motion (1965)
- R. Zwanzig, Nonequilibrium Statistical Mechanics (2001)

### Time-oriented bond survival defines the minimal absorbing universality class

**Remember:** Orienting open bonds forward in time turns survival from an origin into the canonical directed-percolation phase transition.

*Makes the theorem clean to state or prove.* Rank \#6923. MSC 82C43 (Time-dependent percolation in statistical mechanics), 82C26. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Directed percolation (DP) opens each oriented edge of a space-time lattice independently with probability p, where paths may traverse open edges only along the positive time direction and the empty state acts as an absorbing trap.

**Problem.** Directed percolation undergoes a continuous nonequilibrium phase transition at a sharp threshold p<sub>c</sub> separating sure extinction from a positive survival probability, defining the universal DP class for scalar absorbing-state models (Janssen–Grassberger conjecture).

**How the definition helps.** Separating space and directed time makes time-reversal swap survival from one site with reaching one site from all sites, giving exact self-duality and anisotropic scaling ξ\_∥ \~ ξ\_⊥<sup>z</sup> cleanly (our own). Computing DP exponents exactly in 1+1D remains unsolved despite its simple definition (our own).

**Wikipedia:** [Directed percolation](https://en.wikipedia.org/wiki/Directed_percolation). It says: “More generally, the term directed percolation stands for a universality class of continuous phase transitions which are characterized by the same type of collective behavior on large scales. Directed percolation is probably the simplest universality class of transitions out of thermal equilibrium.”

**Sources:**

- H. Hinrichsen, Non-equilibrium critical phenomena and phase transitions into absorbing states (2000)

### Strong mixing drives weak relaxation of every ensemble to equilibrium

**Remember:** Requiring μ(T<sup>−n</sup>A ∩ B) → μ(A)μ(B) directly forces every smooth observable average to relax to equilibrium.

*True by definition.* Rank \#7926. MSC 82C03 (Foundations of time-dependent statistical mechanics), 37A25. arXiv math-ph, math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A measure-preserving flow T<sub>t</sub> on a probability space (X, μ) is strongly mixing if μ(T<sub>t</sub><sup>−1</sup>A ∩ B) → μ(A)μ(B) as t → ∞ for all measurable sets A and B, making events asymptotically independent.

**Problem.** If a Hamiltonian flow is strongly mixing on the energy shell, then any initial phase-space density ρ<sub>0</sub> dμ evolves weakly to the microcanonical equilibrium measure μ as t → ∞.

**How the definition helps.** Testing against indicator functions turns ∫ f(T<sub>t</sub> x) ρ<sub>0</sub>(x) dμ → (∫ f dμ)(∫ ρ<sub>0</sub> dμ) into a direct linear extension of μ(T<sub>t</sub><sup>−1</sup>A ∩ B) → μ(A)μ(B) from indicators to L² observables (our own). Proving that concrete physical billiard or many-body flows are actually mixing is the deep dynamical challenge (our own).

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Several different definitions for mixing exist, including strong mixing, weak mixing and topological mixing, with the last not requiring a measure to be defined.”

**Sources:**

- V. I. Arnold and A. Avez, Ergodic Problems of Classical Mechanics (1968)

### Gibbs spin weights turn log-likelihood gradients into clamped minus free correlations

**Remember:** Gibbs weights exp(∑ w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub>) make log-likelihood gradients equal clamped minus free spin correlations.

*True by definition.* Rank \#7990. MSC 82C32 (Neural nets applied to problems in time-dependent statistical mechanics), 82B20. arXiv cond-mat.dis-nn, cs.LG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Boltzmann machine defines a Gibbs distribution P(s) = Z<sup>−1</sup> exp(−E(s)) over visible and hidden binary units with Ising-type energy E(s) = −(1/2)∑<sub>i,j</sub> w<sub>ij</sub> s<sub>i</sub> s<sub>j</sub> − ∑<sub>i</sub> b<sub>i</sub> s<sub>i</sub>.

**Problem.** The gradient of the visible data log-likelihood with respect to every coupling w<sub>ij</sub> depends only on local pairwise correlations: ∂L/∂w<sub>ij</sub> = ⟨s<sub>i</sub> s<sub>j</sub>⟩<sub>clamped</sub> − ⟨s<sub>i</sub> s<sub>j</sub>⟩<sub>free</sub>.

**How the definition helps.** Because w<sub>ij</sub> enters linearly in the exponential family exponent, differentiating ln P(v) = ln Z<sub>v</sub> − ln Z immediately turns both log-partition derivatives into expectations of s<sub>i</sub> s<sub>j</sub> under clamped and free Gibbs ensembles (our own). Sampling the free-running term ⟨s<sub>i</sub> s<sub>j</sub>⟩<sub>free</sub> accurately in frustrated networks is the hard computational step (our own).

**Wikipedia:** [Boltzmann machine](https://en.wikipedia.org/wiki/Boltzmann_machine). It says: “In "learning" mode, it takes a dataset of on/off patterns (binary vectors) and gradually adjusts its weights and biases until the patterns it produces when left to run freely occur about as often as they do in the data.”

**Sources:**

- D. H. Ackley, G. E. Hinton, and T. J. Sejnowski, A Learning Algorithm for Boltzmann Machines (1985)

### Forward-to-reverse path log-ratios yield fluctuation theorems

**Remember:** Defining path entropy production S = ln(dP/dQ) makes ⟨exp(−S)⟩ = 1 and P(S = s)/Q(S = s) = exp(s) immediate.

*True by definition.* Rank \#8719. MSC 82C35 (Irreversible thermodynamics, including Onsager-Machlup theory), 82C05. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let P be the law of forward paths and Q the law of reversed paths from the reverse experiment. Path entropy production is S = ln(dP/dQ), the log density of P relative to Q. It requires P and Q to have the same null events.

**Problem.** The forward expectation of exp(−S) is one. The forward weight of paths with S = s is exp(s) times their weight under Q.

**How the definition helps.** Multiplying dP by exp(−S) gives dQ, whose total mass is one (our own). On the event S = s, the density dP/dQ equals exp(s) (our own). Identifying S with physical entropy production requires a model of the dynamics (our own).

**Wikipedia:** [Crooks fluctuation theorem](https://en.wikipedia.org/wiki/Crooks_fluctuation_theorem). It says: “The most general statement of the CFT relates the probability of a space-time trajectory x(t) to the time-reversal of the trajectory x̃(t).”

**Sources:**

- [Gavin E. Crooks, Entropy production fluctuation theorem and the nonequilibrium work relation for free energy differences (1999)](https://doi.org/10.1103/PhysRevE.60.2721)

### Random neighbor copying dualizes opinion consensus to coalescing walks

**Remember:** Tracing a voter's copied opinion backward in time gives coalescing random walks, turning consensus into walk recurrence.

*True by definition.* Rank \#9279. MSC 82C22 (Interacting particle systems in time-dependent statistical mechanics), 60K35, 91D15. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In the voter model on a graph, each vertex holds opinion 0 or 1 and independently adopts the opinion of a uniformly random neighbor at rate 1.

**Problem.** On ℤ<sup>d</sup>, the voter model reaches global consensus (only all-0 and all-1 are extremal invariant laws) in dimensions d ≤ 2, whereas non-trivial coexisting stationary distributions exist for all d ≥ 3.

**How the definition helps.** Tracing the ancestral lineage of each site's opinion backward in time yields random walks that merge whenever two lineages copy the same neighbor, so k sites agree at time t exactly when k coalescing walks have merged (our own). Consensus in d ≤ 2 and coexistence in d ≥ 3 then follow immediately from Pólya's recurrence theorem for the difference walk (our own).

**Wikipedia:** [Voter model](https://en.wikipedia.org/wiki/Voter_model). It says: “Specifically, one of the chosen voter's neighbors is chosen according to a given set of probabilities and that neighbor’s opinion is transferred to the chosen voter.”

**Sources:**

- R. A. Holley and T. M. Liggett, Ergodic Theorems for Weakly Interacting Infinite Systems and the Voter Model (1975)

### Rescaling time by correlation length to power z collapses critical relaxation

**Remember:** Positing characteristic time τ \~ ξ<sup>z</sup> collapses time-dependent critical correlations into one scaling function φ(x / t<sup>1/z</sup>).

*True by definition.* Rank \#9338. MSC 82C27 (Dynamic critical phenomena in statistical mechanics), 82B27. arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The dynamic scaling hypothesis states that near a continuous phase transition, the relaxation time scales with correlation length as τ \~ ξ<sup>z</sup>, defining the dynamic critical exponent z, so correlation functions take the scaling form f(x, t) \~ t<sup>θ</sup> φ(x / t<sup>1/z</sup>).

**Problem.** Systems with identical static equilibrium exponents split into distinct dynamic universality classes (such as Hohenberg–Halperin Models A, B, and H) determined solely by conservation laws and mode couplings through z.

**How the definition helps.** Matching the single diverging spatial scale ξ to a single diverging timescale τ \~ ξ<sup>z</sup> eliminates independent space and time variables, reducing two-variable dynamic correlators to universal one-variable scaling functions (our own). Computing z perturbatively beyond mean field requires dynamic renormalization group calculations (our own).

**Wikipedia:** [Dynamic scaling](https://en.wikipedia.org/wiki/Dynamic_scaling). It says: “In general a function is said to exhibit dynamic scaling if it satisfies: f(x,t)∼tθφ(xtz).”

**Sources:**

- P. C. Hohenberg and B. I. Halperin, Theory of dynamic critical phenomena (1977)

### Random edge travel times turn shortest-path growth into a subadditive limit shape

**Remember:** Defining passage time T(x,y) as the infimum of edge-weight sums enforces T(0,n+m) ≤ T(0,n) + T(n,n+m), giving a limit shape.

*True by definition.* Rank \#9395. MSC 82C43 (Time-dependent percolation in statistical mechanics), 60K35. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In first-passage percolation on ℤ<sup>d</sup>, each edge e carries an i.i.d. nonnegative travel time τ<sub>e</sub>, and the passage time T(x, y) is the infimum of ∑<sub>e∈γ</sub> τ<sub>e</sub> over all lattice paths γ from x to y.

**Problem.** Provided the edge-time distribution satisfies mild moment and atom bounds, the rescaled wet region {x : T(0, x) ≤ t}/t converges almost surely as t → ∞ to a deterministic compact convex limit shape (Cox–Durrett shape theorem).

**How the definition helps.** Concatenating optimal paths immediately gives subadditivity T(0, x + y) ≤ T(0, x) + T(x, x + y), so Kingman's subadditive ergodic theorem yields a deterministic directional time constant μ(x) and a convex norm ball (our own). Determining the fluctuation exponent (1/3 in 2D KPZ) and exact limit shape remains wide open (our own).

**Wikipedia:** [First passage percolation](https://en.wikipedia.org/wiki/First_passage_percolation). It says: “First passage percolation is a mathematical method used to describe the paths reachable in a random medium within a given amount of time.”

**Sources:**

- J. M. Hammersley and D. J. A. Welsh, First-Passage Percolation, Subadditive Processes, Stochastic Networks, and Generalized Renewal Theory (1965)

### Local recovery and neighbor infection define the canonical absorbing lattice process

**Remember:** Encoding rate-1 recovery and rate-λ infection in a space-time percolation graph makes contact duality instant.

*Makes the theorem clean to state or prove.* Rank \#10062. MSC 82C20 (Dynamic lattice systems (kinetic Ising, etc.) and systems on graphs in time-dependent statistical mechanics), 82C22. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The contact process on a graph assigns each site state 0 (healthy) or 1 (infected): infected sites recover at rate 1, and each healthy site becomes infected at rate λ times its number of infected neighbors; the all-zero state is absorbing.

**Problem.** On ℤ<sup>d</sup>, the contact process exhibits a sharp critical infection rate λ<sub>c</sub> ∈ (0, ∞) separating sure extinction from positive survival probability, and is self-dual under time-reversal of its graphical percolation representation.

**How the definition helps.** Representing recoveries as cuts and infections as oriented arrows on a space-time Poisson grid makes survival equivalent to an open path from time 0 to ∞, and reversing the arrows gives self-duality P(ξ<sub>t</sub><sup>A</sup> ∩ B ≠ ∅) = P(ξ<sub>t</sub><sup>B</sup> ∩ A ≠ ∅) immediately (our own). Proving that the critical contact process dies out at λ = λ<sub>c</sub> required Bezuidenhout and Grimmett's block-renormalization argument (our own).

**Wikipedia:** [Contact process (mathematics)](https://en.wikipedia.org/wiki/Contact_process_%28mathematics%29). It says: “The contact process is a stochastic process used to model population growth on the set of sites S of a graph in which occupied sites become vacant at a constant rate, while vacant sites become occupied at a rate proportional to the number of occupied neighboring sites.”

**Sources:**

- T. M. Liggett, Interacting Particle Systems (1985)

### Matching relaxation time to quench rate fixes freeze-out defect density

**Remember:** Equating relaxation time τ(t̂) to remaining quench time \|t̂\| fixes the freeze-out length and defect density.

*Makes the theorem clean to state or prove.* Rank \#10116. MSC 82C27 (Dynamic critical phenomena in statistical mechanics), 82C26. arXiv cond-mat.stat-mech, quant-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** When a control parameter crosses a continuous critical point linearly as ε(t) = t/τ<sub>Q</sub>, the Kibble–Zurek freeze-out time t̂ is defined by matching the equilibrium relaxation time τ(ε(t̂)) = τ<sub>0</sub> \|ε(t̂)\|<sup>−zν</sup> to the time \|t̂\| remaining until the transition.

**Problem.** Driving a system across a continuous phase transition at finite rate 1/τ<sub>Q</sub> inevitably breaks adiabaticity and produces topological defects whose density scales universally as n \~ τ<sub>Q</sub><sup>−dν/(1 + zν)</sup>.

**How the definition helps.** Solving τ<sub>0</sub> (t̂/τ<sub>Q</sub>)<sup>−zν</sup> = t̂ immediately gives t̂ \~ τ<sub>Q</sub><sup>zν/(1+zν)</sup> and frozen domain size ξ̂ \~ τ<sub>Q</sub><sup>ν/(1+zν)</sup>, so placing roughly one defect per ξ̂<sup>d</sup> volume yields the exact power law in three lines of algebra (our own). Verifying post-freeze-out coarsening corrections requires full nonequilibrium dynamics (our own).

**Wikipedia:** [Kibble–Zurek mechanism](https://en.wikipedia.org/wiki/Kibble%E2%80%93Zurek_mechanism). It says: “The Kibble–Zurek mechanism (KZM) describes the non-equilibrium dynamics and the formation of topological defects in a system which is driven through a continuous phase transition at finite rate.”

**Sources:**

- T. W. B. Kibble, Topology of cosmic domains and strings (1976)
- W. H. Zurek, Cosmological experiments in superfluid helium? (1985)

### Grazing-angle Coulomb collisions reduce Boltzmann scattering to velocity diffusion

**Remember:** Expanding Coulomb Boltzmann scattering in grazing transfers gives Landau's velocity-diffusion H-theorem.

*True by definition.* Rank \#10172. MSC 82C40 (Kinetic theory of gases in time-dependent statistical mechanics), 82D10. arXiv math.AP, physics.plasm-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Landau kinetic equation ∂<sub>t</sub> f + v·∇<sub>x</sub> f = Q<sub>L</sub>(f,f) replaces Boltzmann's large-angle scattering integral by the grazing-collision velocity-space Fokker–Planck operator Q<sub>L</sub>(f,f) = ∇v · ∫ a(v − v\*)\[f\_\* ∇<sub>v</sub> f − f ∇<sub>v\_\*</sub> f\_\*\] dv\_\*, with projector a(z) ∝ \|z\|<sup>−3</sup>(\|z\|²I − z⊗z).

**Problem.** For weakly coupled Coulomb plasmas where the Rutherford cross-section diverges at small angles, the Landau operator remains finite (up to the Coulomb logarithm), conserves mass, momentum, and energy, and monotonically dissipates Boltzmann's H-functional.

**How the definition helps.** The projection matrix a(v − v\_\*) annihilates (v − v\_\*), so multiplying by 1, v, \|v\|², or ln f and symmetrizing in (v, v\_\*) makes conservation laws and nonpositive entropy production fall out in two lines (our own). Establishing global-in-time regularity for the spatially inhomogeneous Coulomb Landau equation took decades of hard nonlinear PDE analysis (our own).

**Wikipedia:** [Landau kinetic equation](https://en.wikipedia.org/wiki/Landau_kinetic_equation). It says: “The Landau kinetic equation is a transport equation of weakly coupled charged particles performing Coulomb collisions in a plasma. The equation was derived by Lev Landau in 1936 as an alternative to the Boltzmann equation in the case of Coulomb interaction.”

**Sources:**

- L. D. Landau, Die kinetische Gleichung für den Fall Coulombscher Wechselwirkung (1936)

### Slow driving with threshold avalanches self-tunes systems to criticality

**Remember:** Coupling slow drive to local toppling thresholds and open boundary dissipation drives sandpiles to a scale-free attractor.

*Makes the theorem clean to state or prove.* Rank \#10629. MSC 82C26 (Dynamic and nonequilibrium phase transitions (general) in statistical mechanics), 82C20. arXiv cond-mat.stat-mech, nlin.AO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A system exhibits self-organized criticality (SOC) if slow external driving, threshold-activated local conservative relaxation, and boundary dissipation drive its stationary state to a critical point with power-law avalanche sizes without tuning an external parameter.

**Problem.** In the abelian Bak–Tang–Wiesenfeld sandpile, toppling commutes regardless of update order, making recurrent configurations form a finite abelian group in bijection with spanning trees whose avalanches show scale-free statistics.

**How the definition helps.** Separating the drive and relaxation timescales plus local bulk conservation forces the system to sit right at the dissipation threshold where average branching equals one, while commutativity turns the stationary dynamics into an explicit abelian group (our own). Computing exact avalanche exponents in general dimensions remains much harder than characterizing the recurrent group (our own).

**Wikipedia:** [Self-organized criticality](https://en.wikipedia.org/wiki/Self-organized_criticality). It says: “Self-organized criticality (SOC) is a property of dynamical systems that have a critical point as an attractor.”

**Sources:**

- P. Bak, C. Tang, and K. Wiesenfeld, Self-Organized Criticality (1987)
- D. Dhar, Self-organized critical state of sandpile automaton models (1990)

### Heavy-tailed step distributions produce scale-invariant superdiffusive Lévy flights

**Remember:** Power-law step tails \|x\|<sup>−1−μ</sup> (μ &lt; 2) yield stable characteristic laws exp(−ct\|k\|<sup>μ</sup>) and superdiffusion.

*True by definition.* Rank \#10676. MSC 82C41 (Dynamics of random walks, random surfaces, lattice animals, etc. in time-dependent statistical mechanics), 60G52. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Lévy flight is a random walk whose independent jump vectors follow an isotropic α-stable heavy-tailed distribution with tail decay P(\|X\| &gt; r) \~ r<sup>−μ</sup> for stability index 0 &lt; μ &lt; 2 (hence infinite variance).

**Problem.** Instead of Gaussian diffusive scaling x \~ t<sup>1/2</sup>, sums of heavy-tailed steps converge to symmetric μ-stable laws scaling superdiffusively as x \~ t<sup>1/μ</sup> and solving the space-fractional diffusion equation ∂<sub>t</sub> P = −D (−Δ)<sup>μ/2</sup> P.

**How the definition helps.** By the generalized central limit theorem, raising the step characteristic function 1 − c\|k\|<sup>μ</sup> to the Nth power directly produces exp(−c t\|k\|<sup>μ</sup>), whose inverse Fourier generator is the fractional Laplacian −(−Δ)<sup>μ/2</sup> (our own). Coupling jump duration to jump length (Lévy walks) is needed when finite physical speeds forbid infinite instantaneous variance (our own).

**Wikipedia:** [Lévy flight](https://en.wikipedia.org/wiki/L%C3%A9vy_flight). It says: “A Lévy flight is a random walk in which the step-lengths have a stable distribution, a probability distribution that is heavy-tailed.”

**Sources:**

- M. F. Shlesinger, G. M. Zaslavsky, and J. Klafter, Strange kinetics (1993)

### Insertion energies make continuum particle births reversible

**Remember:** Setting birth density to z exp(−ΔE) and death rate to 1 matches Gibbs ratios so birth-death flow is reversible.

*True by definition.* Rank \#12060. MSC 82C22 (Interacting particle systems in time-dependent statistical mechanics). arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Fix exterior particles around a bounded region and an activity z. The Gibbs density of n particles is proportional to zⁿexp(−E)/n!, with E the energy in thermal units, including exterior interactions. The birth-and-death dynamics removes each particle at rate one and adds one at x at rate density z exp(−ΔE), with ΔE the energy cost.

**Problem.** Assume an allowed exterior, finite nonnegative activity and a uniform lower bound on the energy change from adding a particle. Then the birth-and-death dynamics is reversible under the Gibbs law: its stationary trajectories have the same law backward in time.

**How the definition helps.** The birth rate z exp(−ΔE) is the ratio of the Gibbs weights after and before the birth (our own). So each birth flow equals the reverse removal flow (our own). Summing over which particle is removed cancels the extra factor from the factorial (our own). The energy bound keeps the total birth rate finite (our own).

**Paper or page:** [Uniqueness of locally stable Gibbs point processes via spatial birth-death dynamics](https://arxiv.org/abs/2407.01321v1). It says: “The Markov transition family associated to K₍Λ∣ξ₎ is reversible with respect to μ₍Λ∣ξ₎.”

**Sources:**

- [\[, ', S, a, m, u, e, l,  , B, a, g, u, l, e, y, ', ,,  , ', A, n, d, r, e, a, s,  , G, ö, b, e, l, ', ,,  , ', M, a, r, c, u, s,  , P, a, p, p, i, k, ', \], Uniqueness of locally stable Gibbs point processes via spatial birth-death dynamics](https://arxiv.org/abs/2407.01321v1)

### Random edge swaps give symmetric exclusion self-duality

**Remember:** Swapping endpoint states on edge Poisson clocks traces particles backward identically, giving exclusion duality.

*True by definition.* Rank \#12601. MSC 82C22 (Interacting particle systems in time-dependent statistical mechanics). arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The stirring construction of symmetric exclusion on a finite graph gives each edge an independent Poisson clock of a fixed nonnegative rate. At each ring of a clock, it swaps the occupancies of the two endpoints of that edge. The same swaps move labels attached to the sites, so each site at time t traces back to a unique starting site.

**Problem.** Start symmetric exclusion from an occupied set η and fix a set A of sites. The probability that all of A is occupied at time t equals the probability that exclusion started from A lies inside η at time t.

**How the definition helps.** A set is fully occupied at time t exactly when its traced-back starting sites were all occupied (our own). Running the clock rings backward has the same law as running them forward, so the traced-back set is exclusion started from that set (our own). Swaps of unlike occupancies are exactly the particle jumps, so the swap process is exclusion (our own).

**Paper or page:** [Graphical constructions of simple exclusion processes with applications to random environments](https://arxiv.org/abs/2304.07703v3). It says: “ℒf(η) = ∑₍{x,y}∈ℰₛ₎ cₓᵧ \[f(ηˣʸ) − f(η)\].”

**Sources:**

- [Alessandra Faggionato, Graphical constructions of simple exclusion processes with applications to random environments](https://arxiv.org/abs/2304.07703v3)

### Onsager–Machlup action turns rare fluctuations into least action

**Remember:** Weighting diffusion paths by exp(−∫ \|ẋ − b\|²/(2σ²) dt) turns optimal fluctuations into Euler–Lagrange paths.

*True by definition.* Rank \#12882. MSC 82C35 (Irreversible thermodynamics, including Onsager-Machlup theory), 82C31, 80M60. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a diffusion dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ dW<sub>t</sub>, the Onsager–Machlup Lagrangian is L(x, v) = (1/2) \|(v − b(x))/σ\|² (plus a divergence correction in smooth tube asymptotics), weighting trajectory tubes near a smooth path x(t) by exp(−∫ L(x, ẋ) dt).

**Problem.** In the small-noise limit, the probability of a rare fluctuation or transition path is governed exponentially by the minimum of the Onsager–Machlup action, whose extremals solve classical Euler–Lagrange equations.

**How the definition helps.** Because Gaussian white-noise increments have log-density quadratic in (Δx − bΔt)/σ, summing over time slices turns path probability into an explicit action integral (our own). Minimizing that action immediately selects the optimal fluctuation path—which for reversible diffusions is the exact time reversal of the deterministic relaxation path (our own). Making the path integral rigorous uses Freidlin–Wentzell large-deviation theory (our own).

**Wikipedia:** [Onsager–Machlup function](https://en.wikipedia.org/wiki/Onsager%E2%80%93Machlup_function). It says: “The Onsager–Machlup function is a function that summarizes the dynamics of a continuous stochastic process. It is used to define a probability density for a stochastic process, and it is similar to the Lagrangian of a dynamical system.”

**Sources:**

- L. Onsager and S. Machlup, Fluctuations and Irreversible Processes (1953)
- M. I. Freidlin and A. D. Wentzell, Random Perturbations of Dynamical Systems (1984)

### Single-site heat-bath updates act as orthogonal projections

**Remember:** Resampling one spin from its conditional Gibbs law acts on L²(μ) as an orthogonal projection onto other spins.

*True by definition.* Rank \#13320. MSC 82C20 (Dynamic lattice systems (kinetic Ising, etc.) and systems on graphs in time-dependent statistical mechanics), 82M31. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite spin system with law μ, a heat-bath step at one site redraws that spin from its conditional law given the other spins. The heat-bath operator replaces each function by its conditional expectation given the other spins.

**Problem.** On square-integrable functions of the whole configuration, the heat-bath operator projects orthogonally onto the functions of the other spins.

**How the definition helps.** Conditional expectation onto the functions of the other spins is an orthogonal projection on square-integrable functions (our own). Averaging twice changes nothing, and the residual has conditional mean zero, so it is orthogonal to every function of the other spins (our own).

**Wikipedia:** [Gibbs sampling](https://en.wikipedia.org/wiki/Gibbs_sampling). It says: “The Gibbs sampling algorithm generates an instance from the distribution of each variable in turn, conditional on the current values of the other variables.”

**Sources:** none listed.

### Shrinking rod lengths reduces 1D elastic collisions to free motion

**Remember:** Subtracting iℓ from sorted length-ℓ rods turns 1D elastic collisions into free point crossings solved by sorting.

*True by definition.* Rank \#13463. MSC 82C23 (Exactly solvable dynamic models in time-dependent statistical mechanics), 82C21. arXiv math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Shrink identical elastic hard rods of length ℓ to points by subtracting iℓ from the center of rod i, numbering from 0 at the left. Move these points freely at their initial velocities, and at each time sort them and add iℓ back to the point of rank i.

**Problem.** For almost every allowed initial state, this formula gives the rod positions between collisions. Continuity gives their positions at collisions.

**How the definition helps.** Shrinking turns a contact of two rods into a meeting of two points (our own). An elastic collision of equal masses swaps velocities, which looks the same as two points passing through each other, and sorting restores the labels (our own). Generic data excludes multiple collisions (our own).

**Paper or page:** [Weyl Group Representation of Billiard Trajectories for One-dimensional Hard Sphere Dynamics](https://arxiv.org/abs/2311.00446v1). It says: “the unique momentum- and energy-conserving billiard trajectory”

**Sources:**

- [Mark Wilkinson, Weyl Group Representation of Billiard Trajectories for One-dimensional Hard Sphere Dynamics](https://arxiv.org/abs/2311.00446v1)

### Any weak attraction above a filled Fermi sea binds Cooper pairs

**Remember:** Blocking states below E<sub>F</sub> turns the 2-electron binding integral into a log divergence, forcing a bound pair for any V &gt; 0.

*True by definition.* Rank \#1422. MSC 82D55 (Statistical mechanics of superconductors), 82B10. arXiv cond-mat.supr-con. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Cooper pair is a bound zero-momentum, spin-singlet state of two electrons (k↑, −k↓) interacting via an attractive coupling −V &lt; 0 in a thin shell \[E<sub>F</sub>, E<sub>F</sub> + ℏω<sub>D</sub>\] above a frozen filled Fermi sea.

**Problem.** Unlike in 3D vacuum where binding requires a threshold depth, Pauli blocking of the Fermi sea makes any arbitrarily weak attraction V &gt; 0 form a bound pair with binding energy Δ ≈ 2ℏω<sub>D</sub> exp(−2/(g(E<sub>F</sub>)V)), destabilizing the normal metal into a BCS superconductor.

**How the definition helps.** Solving the two-body Schrödinger equation restricted to \|k\| &gt; k<sub>F</sub> gives 1/V = g(E<sub>F</sub>) ∫<sub>0</sub><sup>ℏω<sub>D</sub></sup> dε/(2ε + \|E<sub>b</sub>\|), which diverges logarithmically as \|E<sub>b</sub>\| → 0 because the Fermi surface has constant density of states g(E<sub>F</sub>) &gt; 0, guaranteeing a bound root for every V &gt; 0 (our own). Constructing the coherent many-pair BCS ground state and self-consistent gap equation is the subsequent triumph (our own).

**Wikipedia:** [Cooper pair](https://en.wikipedia.org/wiki/Cooper_pair). It says: “In condensed matter physics, a Cooper pair or Bardeen–Cooper–Schrieffer (BCS) pair is a pair of electrons (or other fermions) bound together at low temperatures in a certain manner first described in 1956 by American physicist Leon Cooper.”

**Sources:**

- L. N. Cooper, Bound Electron Pairs in a Degenerate Fermi Gas (1956)
- J. Bardeen, L. N. Cooper, and J. R. Schrieffer, Theory of Superconductivity (1957)

### Infrared Goldstone fluctuations forbid continuous symmetry breaking in d ≤ 2

**Remember:** Testing a slow spin twist in Bogoliubov's bound makes ∫ d<sup>d</sup> k / k² diverge for d ≤ 2, killing magnetization.

*Rules out counterexamples.* Rank \#1455. MSC 82D03 (Statistical mechanics in condensed matter (general)), 82B26. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a d-dimensional spin or superfluid system with short-range interactions and continuous symmetry, the Bogoliubov inequality bounds the order parameter squared by the k-space integral of thermal spin-wave fluctuations proportional to T ∫ d<sup>d</sup> k / (k² + h/M).

**Problem.** At any positive temperature T &gt; 0, no short-range system in dimension d = 1 or d = 2 can spontaneously break a continuous symmetry to develop nonzero long-range order (Hohenberg–Mermin–Wagner theorem).

**How the definition helps.** As the symmetry-breaking field h → 0, the infrared fluctuation integral ∫ d<sup>d</sup> k / (k² + h/M) diverges logarithmically in d = 2 and linearly in d = 1, forcing the order parameter M to vanish at any T &gt; 0 (our own). Proving that 2D systems can still host algebraic order and a BKT transition without symmetry breaking is the subtle complement (our own).

**Wikipedia:** [Mermin–Wagner theorem](https://en.wikipedia.org/wiki/Mermin%E2%80%93Wagner_theorem). It says: “In quantum field theory and statistical mechanics, the Hohenberg–Mermin–Wagner theorem or Mermin–Wagner theorem (also known as Mermin–Wagner–Berezinskii theorem or Mermin–Wagner–Coleman theorem) states that continuous symmetries cannot be spontaneously broken at finite temperature in systems with sufficiently short-range interactions in dimensions d ≤ 2.”

**Sources:**

- N. D. Mermin and H. Wagner, Absence of Ferromagnetism or Antiferromagnetism in One- or Two-Dimensional Isotropic Heisenberg Models (1966)

### Adiabatic quasiparticles map interacting metals onto an effective Fermi gas

**Remember:** Labeling low-energy states by bare momentum occupations reduces strong interactions to Landau parameters.

*Makes the theorem clean to state or prove.* Rank \#2507. MSC 82D03 (Statistical mechanics in condensed matter (general)), 82D35, 81V70. arXiv cond-mat.str-el, cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Landau's Fermi liquid theory assumes a one-to-one adiabatic correspondence between low-lying eigenstates of an interacting fermion system and those of a free Fermi gas, defining dressed quasiparticles with effective mass m\* and forward-scattering Landau interaction function f(p, p').

**Problem.** Even under strong repulsive interactions, a normal 3D metal retains a sharp Fermi surface, linear-in-T specific heat C<sub>V</sub> ∝ m\* T, constant Pauli susceptibility, and T² resistivity from Pauli-blocked quasiparticle scattering.

**How the definition helps.** Expanding the total energy functional to second order in quasiparticle occupation changes δn<sub>p</sub> immediately expresses compressibility, spin susceptibility, and zero sound in terms of a handful of angular Landau parameters F<sub>l</sub><sup>s,a</sup> (our own). Determining when strong correlations destroy the quasiparticle residue Z → 0 and produce non-Fermi liquids is the deep open frontier (our own).

**Wikipedia:** [Fermi liquid theory](https://en.wikipedia.org/wiki/Fermi_liquid_theory). It says: “The theory explains why some of the properties of an interacting fermion system are very similar to those of the ideal Fermi gas (collection of non-interacting fermions), and why other properties differ.”

**Sources:**

- L. D. Landau, The Theory of a Fermi Liquid (1956)
- P. Nozières, Theory of Interacting Fermi Systems (1964)

### Canonical operator mixing diagonalizes interacting Bose condensates into phonons

**Remember:** Hyperbolic mixing u<sub>k</sub>² − v<sub>k</sub>² = 1 of a<sub>k</sub> and a†<sub>−k</sub> diagonalizes paired bosons into linear-spectrum phonons.

*True by definition.* Rank \#3188. MSC 82D50 (Statistical mechanics of superfluids), 82B10. arXiv cond-mat.quant-gas, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A bosonic Bogoliubov transformation defines quasiparticle operators b<sub>k</sub> = u<sub>k</sub> a<sub>k</sub> + v<sub>k</sub> a†<sub>−k</sub> with real u<sub>k</sub>² − v<sub>k</sub>² = 1, preserving canonical commutation relations \[b<sub>k</sub>, b†<sub>k'</sub>\] = δ<sub>kk'</sub>.

**Problem.** In a weakly interacting Bose–Einstein condensate, Bogoliubov's transformation diagonalizes the quadratic Hamiltonian into gapless quasiparticles with linear phonon dispersion E<sub>k</sub> = √(ε<sub>k</sub>(ε<sub>k</sub> + 2g n<sub>0</sub>)) ≈ c\|k\|, giving a nonzero Landau critical velocity.

**How the definition helps.** Replacing condensed k = 0 operators by √N<sub>0</sub> leaves quadratic anomalous terms a<sub>k</sub> a<sub>−k</sub> + a†<sub>k</sub> a†<sub>−k</sub>; choosing tanh(2θ<sub>k</sub>) to cancel the off-diagonal coefficient diagonalizes the 2×2 matrix algebraically while keeping bosonic commutators exact (our own). Proving that Bogoliubov's ground-state energy expansion (Lee–Huang–Yang) is asymptotically exact in the dilute limit took rigorous many-body analysis (our own).

**Wikipedia:** [Bogoliubov transformation](https://en.wikipedia.org/wiki/Bogoliubov_transformation). It says: “The Bogoliubov transformation is an isomorphism of either the canonical commutation relation algebra or canonical anticommutation relation algebra.”

**Sources:**

- N. N. Bogoliubov, On the theory of superfluidity (1947)

### Large random symmetric Hamiltonians collapse onto the Wigner semicircle law

**Remember:** Tracing powers of an i.i.d. random matrix counts non-crossing Catalan pairings, fixing the semicircle eigenvalue density.

*Makes the theorem clean to state or prove.* Rank \#3229. MSC 82D30 (Statistical mechanics of random media, disordered materials (including liquid crystals and spin glasses)), 15B52. arXiv math-ph, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an N×N real symmetric Wigner matrix H<sub>N</sub> with independent centered entries of variance σ²/N, the empirical spectral measure μ<sub>N</sub> = N<sup>−1</sup> ∑<sub>i=1</sub><sup>N</sup> δ<sub>λ<sub>i</sub></sub> records the distribution of its N eigenvalues.

**Problem.** As N → ∞, the empirical spectral measure of every Wigner matrix converges to the universal Wigner semicircle distribution ρ(x) = (2/(πR²))√(R² − x²) on \[−R, R\] with R = 2σ, independent of the entry distribution.

**How the definition helps.** Evaluating N<sup>−1</sup> E\[tr(H<sub>N</sub><sup>2k</sup>)\] retains only pair-matched index loops forming planar trees, whose exact count is the kth Catalan number C<sub>k</sub> — the exact 2kth moment of the semicircle law (our own). Proving universal local eigenvalue-spacing repulsion (Wigner–Dyson bulk universality) requires much deeper resolvent and Dyson-Brownian-motion analysis (our own).

**Wikipedia:** [Wigner semicircle distribution](https://en.wikipedia.org/wiki/Wigner_semicircle_distribution). It says: “The distribution arises as the limiting distribution of the eigenvalues of many random symmetric matrices, that is, as the dimensions of the random matrix approach infinity.”

**Sources:**

- E. P. Wigner, On the Distribution of the Roots of Certain Symmetric Matrices (1958)

### Channel transmission sums yield quantized conductance in ballistic quantum waveguides

**Remember:** Canceling 1D speed v(k) against density of states 1/(πℏv(k)) gives every open mode exact conductance 2e²/h.

*True by definition.* Rank \#3972. MSC 82D77 (Quantum waveguides, quantum wires), 82C70. arXiv cond-mat.mes-hall. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In the Landauer–Büttiker scattering formalism, a phase-coherent quantum waveguide connecting two reservoirs is characterized by the transmission eigenvalues T<sub>n</sub> ∈ \[0, 1\] of its transverse propagating channels at the Fermi energy.

**Problem.** The zero-temperature two-terminal conductance equals G = (2e²/h) ∑<sub>n</sub> T<sub>n</sub>, producing universal quantized conductance steps in integer multiples of 2e²/h as transverse modes open in a ballistic quantum point contact.

**How the definition helps.** In every 1D waveguide subband, the carrier group velocity v<sub>n</sub>(k) = ℏ<sup>−1</sup> dE/dk cancels identically against the 1D density of states (π dE/dk)<sup>−1</sup>, so each fully transmitting spin-degenerate channel carries current (2e²/h)V regardless of band shape (our own). Computing T<sub>n</sub> through disordered or multi-terminal geometries requires full scattering-matrix theory (our own).

**Wikipedia:** [Landauer formula](https://en.wikipedia.org/wiki/Landauer_formula). It says: “In mesoscopic physics, the Landauer formula—named after Rolf Landauer, who first suggested its prototype in 1957—is a formula relating the electrical resistance of a quantum conductor to the scattering properties of the conductor.”

**Sources:**

- R. Landauer, Spatial Variation of Currents and Fields Due to Localized Scatterers in Metallic Conduction (1957)
- S. Datta, Electronic Transport in Mesoscopic Systems (1995)

### Magnetic impurity spin-flip scattering drives a logarithmic low-T resistance minimum

**Remember:** Noncommuting impurity spin flips in a sharp Fermi sea produce a −ln T resistivity rise and an emergent screening scale T<sub>K</sub>.

*Makes the theorem clean to state or prove.* Rank \#6131. MSC 82D35 (Statistical mechanics of metals), 82B28. arXiv cond-mat.str-el. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Kondo model couples a conduction-electron Fermi sea antiferromagnetically with coupling J &gt; 0 to a single localized spin S via H<sub>K</sub> = J S·s(0), where spin-flip processes do not commute.

**Problem.** Third-order perturbation theory yields a logarithmic resistivity rise ρ(T) \~ −J³ ln(T/D) that creates a low-temperature resistance minimum, and nonperturbative RG flow drives the coupling to strong screening below the Kondo temperature T<sub>K</sub> \~ D exp(−1/(2ρ<sub>0</sub> J)).

**How the definition helps.** Because impurity spin operators fail to commute, intermediate-state Pauli blocking no longer cancels between particle and hole channels, leaving the logarithmic Fermi-edge integral ∫ dE/E = ln(D/T) directly (our own). Solving the strong-coupling singlet ground state below T<sub>K</sub> required Wilson's numerical renormalization group and exact Bethe ansatz (our own).

**Wikipedia:** [Kondo effect](https://en.wikipedia.org/wiki/Kondo_effect). It says: “In physics, the Kondo effect describes the scattering of conduction electrons in a metal due to magnetic impurities, resulting in a characteristic change i.e. a minimum in electrical resistivity with temperature.”

**Sources:**

- J. Kondo, Resistance Minimum in Dilute Magnetic Alloys (1964)
- K. G. Wilson, The renormalization group: Critical phenomena and the Kondo problem (1975)

### Quantized transverse spin waves yield Bloch's T<sup>3/2</sup> magnetization law

**Remember:** Mapping small spin deviations via Holstein–Primakoff bosons gives quadratic magnons ω \~ Dk² and ΔM \~ T<sup>3/2</sup> in 3D.

*True by definition.* Rank \#6977. MSC 82D40 (Statistical mechanics of magnetic materials), 82B10. arXiv cond-mat.str-el, cond-mat.stat-mech. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A spin wave (quantized as a magnon) is a collective small-amplitude precession of ordered spins in a ferromagnet; via the Holstein–Primakoff boson representation, long-wavelength ferromagnetic magnons obey a quadratic dispersion ω(k) = D k².

**Problem.** At low temperatures in 3D isotropic ferromagnets, thermal excitation of magnons reduces spontaneous magnetization as M(0) − M(T) ∝ T<sup>3/2</sup> (Bloch's T<sup>3/2</sup> law), much faster than the exponential decay of Ising models.

**How the definition helps.** Because each magnon lowers total spin S<sup>z</sup> by 1, the magnetization drop is simply the 3D Bose integral ∫ d³k / (exp(β D k²) − 1), which rescales immediately by k = q T<sup>1/2</sup> to yield T<sup>3/2</sup> (our own). Accounting for magnon–magnon scattering interactions at higher T requires Dyson's spin-wave expansion (our own).

**Wikipedia:** [Spin wave](https://en.wikipedia.org/wiki/Spin_wave). It says: “From the equivalent quasiparticle point of view, spin waves are known as magnons, which are bosonic modes of the spin lattice that correspond roughly to the phonon excitations of the nuclear lattice. As temperature is increased, the thermal excitation of spin waves reduces a ferromagnet's spontaneous magnetization.”

**Sources:**

- F. Bloch, Zur Theorie des Ferromagnetismus (1930)

### Brillouin-zone Fourier transforms turn Bloch bands into localized Wannier orbitals

**Remember:** Fourier-transforming Bloch waves over the Brillouin zone yields orthonormal, exponentially local orbitals.

*True by definition.* Rank \#8046. MSC 82D25 (Statistical mechanics of crystals), 82D35. arXiv cond-mat.mtrl-sci, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wannier function of band n centered at lattice vector R is the Brillouin-zone Fourier transform w<sub>n</sub>(r − R) = V<sub>BZ</sub><sup>−1</sup> ∫<sub>BZ</sub> e<sup>−ik·R</sup> ψ<sub>nk</sub>(r) dk of the Bloch states ψ<sub>nk</sub>(r).

**Problem.** Wannier functions form a complete orthonormal tight-binding basis of the band subspace, and for an isolated topologically trivial band admit a smooth gauge making them decay exponentially in real space.

**How the definition helps.** Orthonormality of Bloch states in k immediately transforms via Parseval's theorem into real-space orthonormality ⟨w<sub>nR</sub>\|w<sub>mR'</sub>⟩ = δ<sub>nm</sub>δ<sub>RR'</sub>, while Paley–Wiener links analyticity in k directly to exponential localization in r (our own). Proving that nonzero Chern numbers obstruct smooth periodic gauges is the topological heart of modern band theory (our own).

**Wikipedia:** [Wannier function](https://en.wikipedia.org/wiki/Wannier_function). It says: “The Wannier functions are a complete set of orthogonal functions used in solid-state physics. They were introduced by Gregory Wannier in 1937. Wannier functions are the localized molecular orbitals of crystalline systems.”

**Sources:**

- G. H. Wannier, The Structure of Electronic Excitation Levels in Insulating Crystals (1937)

### Confining entangled polymers to a topological tube predicts melt viscosity scaling

**Remember:** Confining an N-chain to diffuse 1D along a tube of length L \~ N yields escape time τ<sub>d</sub> \~ N³ and D \~ N<sup>−2</sup>.

*Makes the theorem clean to state or prove.* Rank \#8105. MSC 82D60 (Statistical mechanics of polymers), 82C41. arXiv cond-mat.soft. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In de Gennes's reptation model, surrounding entangled chains confine a test polymer of N monomers to slither back and forth like a snake inside an effective 1D curvilinear tube of contour length L ∝ N with curvilinear Rouse diffusivity D<sub>c</sub> ∝ N<sup>−1</sup>.

**Problem.** An entangled polymer chain escapes its initial tube in time τ<sub>d</sub> \~ L²/D<sub>c</sub> \~ N³, predicting center-of-mass diffusivity D \~ R²/τ<sub>d</sub> \~ N<sup>−2</sup> and zero-shear melt viscosity η \~ G<sub>0</sub> τ<sub>d</sub> \~ N³.

**How the definition helps.** Reducing 3D many-chain topological entanglement to 1D diffusion along a random-walk tube of length L \~ N gives τ<sub>d</sub> \~ N²/N<sup>−1</sup> = N³ and D \~ N/N³ = N<sup>−2</sup> by dimensional scaling in two lines (our own). Explaining the observed η \~ N<sup>3.4</sup> requires adding contour-length fluctuations and constraint release beyond pure reptation (our own).

**Wikipedia:** [Reptation](https://en.wikipedia.org/wiki/Reptation). It says: “Pierre-Gilles de Gennes introduced (and named) the concept of reptation into polymer physics in 1971 to explain the dependence of the mobility of a macromolecule on its length.”

**Sources:**

- P.-G. de Gennes, Reptation of a Polymer Chain in the Presence of Fixed Obstacles (1971)
- M. Doi and S. F. Edwards, The Theory of Polymer Dynamics (1986)

### Gauge-invariant order parameters produce Meissner screening

**Remember:** Minimally coupling a complex superconducting order parameter ψ to magnetic potential A yields Meissner screening.

*True by definition.* Rank \#9448. MSC 82D55 (Statistical mechanics of superconductors), 82B26. arXiv cond-mat.supr-con, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Ginzburg–Landau theory assigns a complex order parameter ψ(x) coupled to the magnetic vector potential A(x) via the gauge-invariant free energy ∫ (α\|ψ\|² + (β/2)\|ψ\|⁴ + \|(−iℏ∇ − e\*A)ψ\|²/(2m\*) + \|∇ × A\|²/(2μ<sub>0</sub>)) dx.

**Problem.** Varying the functional with respect to A yields a supercurrent proportional to −\|ψ\|² A in the London gauge, forcing magnetic fields to decay exponentially inside a superconductor (Meissner effect) and quantizing trapped vortex flux.

**How the definition helps.** Minimal coupling turns the gradient energy into a mass term (e\*²\|ψ\|²/m\*) \|A\|² whenever \|ψ\| &gt; 0, so Ampère's law becomes ∇² B = B/λ² with penetration depth λ (our own). Single-valuedness of the phase of ψ around a nonsuperconducting hole quantizes enclosed magnetic flux in multiples of h/(2e) (our own). The ratio κ = λ/ξ of magnetic to coherence length cleanly splits Type-I from Type-II vortex-lattice superconductors (our own).

**Wikipedia:** [Ginzburg–Landau theory](https://en.wikipedia.org/wiki/Ginzburg%E2%80%93Landau_theory). It says: “In its initial form, it was postulated as a phenomenological model which could describe type-I superconductors without examining their microscopic properties. Alexei Abrikosov later used the theory to describe type-II superconductors as well.”

**Sources:**

- V. L. Ginzburg and L. D. Landau, On the theory of superconductivity (1950)
- A. A. Abrikosov, On the magnetic properties of superconductors of the second group (1957)

### Balancing exchange gain against Fermi kinetic cost yields the Stoner criterion

**Remember:** Balancing Fermi kinetic cost δn²/g(E<sub>F</sub>) against exchange gain −I δn² pins down ferromagnetism at I g(E<sub>F</sub>) &gt; 1.

*True by definition.* Rank \#9499. MSC 82D40 (Statistical mechanics of magnetic materials), 82D35. arXiv cond-mat.str-el. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Stoner model of itinerant electrons with Fermi-level density of states g(E<sub>F</sub>) (per spin) and local Coulomb exchange parameter I, transferring δn electrons from spin-down to spin-up changes total energy by ΔE = \[1/g(E<sub>F</sub>) − I\] (δn)².

**Problem.** A paramagnetic metal becomes unstable to spontaneous itinerant ferromagnetism if and only if the Stoner criterion I g(E<sub>F</sub>) &gt; 1 holds, while below threshold the spin susceptibility is enhanced by \[1 − I g(E<sub>F</sub>)\]<sup>−1</sup>.

**How the definition helps.** Shifting δn electrons across a band slice of width δE = δn / g(E<sub>F</sub>) costs kinetic energy δn · δE = (δn)²/g(E<sub>F</sub>) while lowering Hartree–Fock repulsion by −I (δn)², so the quadratic stability sign flips cleanly at I g(E<sub>F</sub>) = 1 (our own). Incorporating spin fluctuations beyond static mean field is essential for quantitative Curie temperatures in real metals (our own).

**Wikipedia:** [Stoner criterion](https://en.wikipedia.org/wiki/Stoner_criterion). It says: “The Stoner criterion is a condition to be fulfilled for the ferromagnetic order to arise in a simplified model of a solid.”

**Sources:**

- E. C. Stoner, Collective Electron Ferromagnetism (1938)

### Softening transverse optical phonons drive ferroelectric dielectric divergence

**Remember:** Linking ε<sub>0</sub>/ε<sub>∞</sub> = ω<sub>LO</sub>²/ω<sub>TO</sub>² means a softening zone-center phonon ω<sub>TO</sub>² ∝ (T − T<sub>c</sub>) directly forces Curie–Weiss divergence.

*True by definition.* Rank \#10727. MSC 82D45 (Statistical mechanics of ferroelectrics), 82D20. arXiv cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Lyddane–Sachs–Teller (LST) relation equates the ratio of static to high-frequency dielectric constants of an ionic crystal to the squared ratio of long-wavelength longitudinal and transverse optical phonon frequencies: ε<sub>0</sub> / ε<sub>∞</sub> = ω<sub>LO</sub>² / ω<sub>TO</sub>².

**Problem.** In a displacive ferroelectric, when a transverse optical soft mode freezes out as ω<sub>TO</sub>² ∝ (T − T<sub>c</sub>), the static dielectric constant ε<sub>0</sub> automatically diverges with the Curie–Weiss law (T − T<sub>c</sub>)<sup>−1</sup> as the lattice distorts into the polar phase.

**How the definition helps.** Writing the coupled lattice-polarization equations gives ε(ω) = ε<sub>∞</sub> (ω<sub>LO</sub>² − ω²)/(ω<sub>TO</sub>² − ω²) because longitudinal modes satisfy ε(ω<sub>LO</sub>) = 0 and transverse modes sit at the pole ω = ω<sub>TO</sub>; setting ω = 0 yields the LST identity in one line (our own). Determining microscopically why anharmonicity drives ω<sub>TO</sub>² → 0 at T<sub>c</sub> requires self-consistent phonon theory (our own).

**Wikipedia:** [Lyddane–Sachs–Teller relation](https://en.wikipedia.org/wiki/Lyddane%E2%80%93Sachs%E2%80%93Teller_relation). It says: “In condensed matter physics, the Lyddane–Sachs–Teller relation (or LST relation) determines the ratio of the natural frequency of longitudinal optic lattice vibrations (phonons) (ωLO) of an ionic crystal to the natural frequency of the transverse optical lattice vibration (ωTO) for long wavelengths (zero wavevector).”

**Sources:**

- R. H. Lyddane, R. G. Sachs, and E. Teller, On the Polar Vibrations of Alkali Halides (1941)
- W. Cochran, Crystal stability and the theory of ferroelectricity (1960)

### Angular phase-space balance formulates linear neutron transport and diffusion limits

**Remember:** Balancing streaming Ω·∇ψ, collisions, and fission gives linear transport whose P<sub>1</sub> closure yields diffusion.

*True by definition.* Rank \#10774. MSC 82D75 (Nuclear reactor theory; neutron transport), 82C70. arXiv math.AP, nucl-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The linear Boltzmann neutron transport equation ∂<sub>t</sub> ψ/v + Ω·∇ψ + Σ<sub>t</sub> ψ = ∫ Σ<sub>s</sub>(Ω'→Ω) ψ(Ω') dΩ' + Q balances the angular neutron flux ψ(r, Ω, E, t) across streaming, total collision removal, scattering, and fission sources.

**Problem.** Because neutrons interact with nuclei rather than each other, neutron transport is strictly linear, admits positive semigroup evolution, and reduces in the optically thick, weakly anisotropic limit to the Helmholtz neutron diffusion PDE.

**How the definition helps.** Neglecting neutron–neutron collisions makes the collision operator linear and positivity-preserving, so integrating over solid angle Ω and truncating at the first spherical harmonic (P<sub>1</sub> approximation) immediately recovers Fick's law and scalar flux diffusion (our own). Rigorous boundary-layer matching (Milne problem) is needed near vacuum boundaries where angular flux is strongly anisotropic (our own).

**Wikipedia:** [Neutron transport](https://en.wikipedia.org/wiki/Neutron_transport). It says: “The neutron transport equation models the radiative transfer of neutrons and is commonly used to determine the behavior of nuclear reactor cores and experimental or industrial neutron beams.”

**Sources:**

- K. M. Case and P. F. Zweifel, Linear Transport Theory (1967)

### Frank–Oseen director invariants express liquid-crystal elasticity in three modes

**Remember:** Enforcing rotation and head-tail n ↔︎ −n symmetry restricts nematic distortion energy to splay, twist, and bend invariants.

*True by definition.* Rank \#10823. MSC 82D30 (Statistical mechanics of random media, disordered materials (including liquid crystals and spin glasses)), 76A15. arXiv cond-mat.soft. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a nematic or cholesteric liquid crystal described by a unit director field n(r), the Frank–Oseen elastic free energy density is f<sub>FO</sub> = (1/2)\[K<sub>1</sub>(div n)² + K<sub>2</sub>(n·curl n + q)² + K<sub>3</sub>(n × curl n)²\], parameterized by splay, twist, and bend moduli K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub> and chiral pitch q.

**Problem.** Every smooth equilibrium director texture minimizes ∫ f<sub>FO</sub> d³r, producing a uniform nematic when q = 0, a spontaneous helical cholesteric pitch 2π/q when q ≠ 0, and sharp Fréedericksz field-switching thresholds.

**How the definition helps.** Requiring quadratic gradient invariance under global rotations and n → −n eliminates all other first-derivative terms (up to a surface divergence), collapsing continuum liquid-crystal elasticity to three geometric invariants (our own). Resolving singular disclination cores where \|n\| breaks down requires lifting to the traceless Q-tensor theory (our own).

**Wikipedia:** [Cholesteric liquid crystal](https://en.wikipedia.org/wiki/Cholesteric_liquid_crystal). It says: “Contrary to achiral liquid crystals, the common orientational direction of ChLCs (known as the director) is arranged in a helix whose axis of rotation is perpendicular to the director in each layer.”

**Sources:**

- P.-G. de Gennes and J. Prost, The Physics of Liquid Crystals (1993)

### Replica overlap detects frozen spin-glass order with zero net spin

**Remember:** Overlap q = (1/N)∑ σ<sub>i</sub><sup>a</sup> σ<sub>i</sub><sup>b</sup> between two replicas detects frozen spin-glass order even at zero net spin.

*Makes the theorem clean to state or prove.* Rank \#12421. MSC 82D30 (Statistical mechanics of random media, disordered materials (including liquid crystals and spin glasses)), 82B44. arXiv cond-mat.dis-nn, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In a spin glass with random frustrated couplings J<sub>ij</sub>, the overlap between two independent configurations σ<sup>a</sup> and σ<sup>b</sup> drawn from the same Gibbs measure is q<sub>ab</sub> = (1/N) ∑<sub>i</sub> σ<sub>i</sub><sup>a</sup> σ<sub>i</sub><sup>b</sup>. Its disorder-averaged self-overlap is the Edwards–Anderson order parameter q<sub>EA</sub> = 𝔼\[⟨σ<sub>i</sub>⟩²\].

**Problem.** Even though spatial magnetization (1/N)∑ ⟨σ<sub>i</sub>⟩ vanishes in a spin glass, a nonzero overlap distribution P(q) sharply distinguishes the frozen spin-glass phase from the paramagnet, and its multi-peaked structure characterizes Parisi replica symmetry breaking.

**How the definition helps.** Because local fields point in random directions, linear averages cancel out, whereas squaring local magnetizations or comparing two independent replicas in the same disorder adds constructively (our own). In the Sherrington–Kirkpatrick model, the distribution of overlaps P(q) becomes the functional order parameter of the exact Parisi free-energy formula (our own). Proving ultrametricity of the overlap distribution is a deep theorem of Panchenko (our own).

**Wikipedia:** [Spin glass](https://en.wikipedia.org/wiki/Spin_glass). It says: “the low-temperature broken symmetry in the SK model cannot be purely characterized by the Edwards-Anderson order parameter. Instead, further order parameters are necessary, which leads to replica breaking ansatz of Giorgio Parisi.”

**Sources:**

- S. F. Edwards and P. W. Anderson, Theory of spin glasses (1975)
- G. Parisi, Order parameter for spin-glasses (1983)

### A macroscopic density-matrix eigenvalue defines superfluid order

**Remember:** Defining condensation by an O(N) eigenvalue of the reduced density matrix extends BEC to interacting superfluids.

*Makes the theorem clean to state or prove.* Rank \#12759. MSC 82D50 (Statistical mechanics of superfluids), 82B10. arXiv cond-mat.quant-gas, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A many-body bosonic state exhibits off-diagonal long-range order (ODLRO) if its one-particle reduced density matrix ρ<sub>1</sub>(x, y) = ⟨ψ†(x) ψ(y)⟩ has a largest eigenvalue proportional to total particle number N (or stays nonzero as \|x − y\| → ∞).

**Problem.** ODLRO defines Bose–Einstein condensation rigorously for strongly interacting systems like liquid helium-4, where single-particle momentum states are not eigenstates, and generalizes via two-particle ρ<sub>2</sub> to BCS superconductors.

**How the definition helps.** Diagonalizing ρ<sub>1</sub> replaces bare plane-wave occupations by natural orbitals whose eigenvalues sum to N, so a macroscopic eigenvalue O(N) is basis-independent and remains sharp under interactions (our own). Factoring out that dominant eigenfunction φ<sub>0</sub>(x) immediately identifies the macroscopic condensate wavefunction and superfluid phase (our own). Proving ODLRO rigorously for realistic continuous interacting Bose gases remains open in 3D (our own).

**Wikipedia:** [Off-diagonal long-range order](https://en.wikipedia.org/wiki/Off-diagonal_long-range_order). It says: “The concept was first introduced by Oliver Penrose in 1951, and by Penrose and Lars Onsager in 1956, to study superfluidity and Bose–Einstein condensates. Its mathematical definition in terms of density matrices was done by C.N. Yang in 1962”

**Sources:**

- O. Penrose and L. Onsager, Bose–Einstein Condensation and Liquid Helium (1956)
- C. N. Yang, Concept of Off-Diagonal Long-Range Order and the Quantum Phases of Liquid He and of Superconductors (1962)

### Direct correlation c(r) splits liquid structure into a convolution

**Remember:** Splitting h(r) into short-range direct c(r) plus indirect chains turns liquid structure into k-space algebra.

*True by definition.* Rank \#13110. MSC 82D15 (Statistical mechanics of liquids), 82B21. arXiv cond-mat.soft, cond-mat.stat-mech. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a homogeneous fluid of density ρ with total pair correlation h(r) = g(r) − 1, the Ornstein–Zernike equation defines the direct correlation function c(r) implicitly by h(r) = c(r) + ρ (c \* h)(r).

**Problem.** In Fourier space the convolution becomes algebraic, giving ĥ(k) = ĉ(k)/(1 − ρ ĉ(k)) and expressing the static structure factor S(k) = 1/(1 − ρ ĉ(k)), so compressibility diverges precisely when ρ ĉ(0) → 1.

**How the definition helps.** Separating direct pair influence from multi-particle chains turns a geometric series of convolutions into a single rational function in Fourier space (our own). Because c(r) stays as short-ranged as the pair potential even when h(r) becomes long-ranged near criticality, c(r) is far easier to approximate (our own). Predicting h(r) from a given pair potential still requires a closure relation linking c and h (our own).

**Wikipedia:** [Ornstein–Zernike equation](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Zernike_equation). It says: “By eliminating the indirect influence, c(r) is shorter-ranged than h(r) and can be more easily modelled and approximated.”

**Sources:**

- L. S. Ornstein and F. Zernike, Accidental deviations of density and opalescence at the critical point of a single substance (1914)
- J.-P. Hansen and I. R. McDonald, Theory of Simple Liquids (2013)

### Traceless symmetric Q-tensors capture head-tail nematic symmetry

**Remember:** Using a traceless symmetric rank-2 tensor Q<sub>ij</sub> respects n ≡ −n rod symmetry and allows a cubic Landau invariant.

*True by definition.* Rank \#13414. MSC 82D30 (Statistical mechanics of random media, disordered materials (including liquid crystals and spin glasses)). arXiv cond-mat.soft, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For rod-like nematic liquid crystals whose molecules are invariant under flipping n ↦ −n, the Landau–de Gennes order parameter is the symmetric traceless 3×3 tensor Q<sub>ij</sub> = ⟨n<sub>i</sub> n<sub>j</sub> − (1/3) δ<sub>ij</sub>⟩.

**Problem.** The tensor Q vanishes in the isotropic liquid, distinguishes uniaxial from biaxial alignment, and permits a cubic rotational invariant Tr(Q³) in the free energy, generically making the isotropic–nematic transition first-order.

**How the definition helps.** A vector order parameter ⟨n⟩ vanishes by head-tail symmetry, whereas the quadratic outer product n<sub>i</sub> n<sub>j</sub> is even in n and subtracting (1/3)δ<sub>ij</sub> makes it zero in the isotropic phase (our own). Unlike a magnet where m³ is forbidden, Tr(Q³) is rotationally invariant and nonzero, immediately breaking continuous Landau behavior into a first-order jump (our own). The full Landau–de Gennes elastic theory also classifies half-integer disclination defects (our own).

**Wikipedia:** [Liquid crystal](https://en.wikipedia.org/wiki/Liquid_crystal). It says: “A second rank symmetric traceless tensor order parameter, the Q tensor is used to describe the orientational order of the most general biaxial nematic liquid crystal.”

**Sources:**

- P.-G. de Gennes, Short range order effects in the isotropic phase of nematics and cholesterics (1971)
- P.-G. de Gennes and J. Prost, The Physics of Liquid Crystals (1993)

### Normalized directed-polymer weights form a convergent martingale

**Remember:** Dividing directed-polymer weights by their annealed mean forms a nonnegative martingale converging almost surely.

*True by definition.* Rank \#13439. MSC 82D60 (Statistical mechanics of polymers), 82B44. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Give each site at each time an independent, identically distributed energy ξ with finite m = 𝔼\[exp(βξ)\]. The normalized polymer partition function averages, over an independent random walk, the product of exp(βξ)/m over the sites visited at times 1 to n. Each new time layer thus has mean weight one (our own).

**Problem.** The normalized partition functions form a nonnegative martingale of mean one: given all energies through today, the expected next value is today’s value. Hence they converge with probability one to a finite limit.

**How the definition helps.** Averaging the new independent layer replaces each normalized last-step weight by one, and the walk’s step probabilities sum to one (our own). The martingale convergence theorem then gives the limit (our own). Whether the limit is positive is a separate question that needs disorder estimates (our own).

**Paper or page:** [Positive and negative moments for directed polymers in random environment in weak disorder](https://arxiv.org/abs/2212.06029v1), [Directed polymers in a random environment: a review of the phase transitions](https://arxiv.org/abs/2401.01757v4). It says: “the martingale (Wₙ)ₙ≥₀ is Lᵖ(P)-bounded”

**Sources:**

- [Nikos Zygouras, Directed polymers in a random environment: a review of the phase transitions](https://arxiv.org/abs/2401.01757v4)

### Ground-state electron density uniquely fixes the potential, reducing 3N bodies to 3D

**Remember:** Defining F\[n\] = inf<sub>Ψ↦n</sub>⟨Ψ\|T+V<sub>ee</sub>\|Ψ⟩ reduces 3N-electron ground states to minimizing F\[n\] + ∫ vn over 3D n.

*True by definition.* Rank \#1083. MSC 82M36 (Computational density functional analysis in statistical mechanics), 81V70, 58E50. arXiv cond-mat.mtrl-sci, physics.chem-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In density functional theory (DFT), the universal Levy–Lieb functional F\[n\] = inf<sub>Ψ↦n</sub> ⟨Ψ\|T + V<sub>ee</sub>\|Ψ⟩ minimizes internal kinetic and interaction energy over all antisymmetric N-electron states yielding the 3D spatial density n(r).

**Problem.** The ground-state electron density n<sub>0</sub>(r) uniquely determines the external potential v(r) (up to a constant) and therefore all ground-state properties, and minimizing F\[n\] + ∫ v(r) n(r) d³r yields the exact ground-state energy (Hohenberg–Kohn theorems).

**How the definition helps.** Splitting the Rayleigh–Ritz minimization inf\_Ψ = inf<sub>n</sub> (inf<sub>Ψ↦n</sub>) immediately gives E<sub>0</sub> = inf<sub>n</sub> (F\[n\] + ∫ v n) in one line, while strict variational inequality forbids two distinct potentials from sharing a non-degenerate ground state (our own). Approximating the unknown universal functional F\[n\] accurately across chemical bonds is the central challenge of modern DFT (our own).

**Wikipedia:** [Density functional theory](https://en.wikipedia.org/wiki/Density_functional_theory). It says: “Using this theory, the properties of a many-electron system can be determined by using functionals – that is, functions that accept a function as input and output a single real number. In the case of DFT, these are functionals of the spatially dependent electron density.”

**Sources:**

- P. Hohenberg and W. Kohn, Inhomogeneous Electron Gas (1964)
- E. H. Lieb, Density Functionals for Coulomb Systems (1983)

### Retaining quadratic variation (dW)² = dt maps Langevin SDEs to Fokker–Planck PDEs

**Remember:** Keeping the second-order (dW<sub>t</sub>)² = dt term in df(X<sub>t</sub>) immediately exposes the exact second-order Fokker–Planck generator L.

*True by definition.* Rank \#2103. MSC 82M60 (Stochastic analysis in statistical mechanics), 60H05. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an Itô diffusion dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ(X<sub>t</sub>) dW<sub>t</sub> and smooth observable f, Itô's lemma sets df(X<sub>t</sub>) = \[b·∇f + (1/2)Tr(σσ<sup>T</sup> ∇²f)\] dt + ∇f·σ dW<sub>t</sub>, retaining the non-vanishing quadratic variation (dW<sub>t</sub>)² = dt.

**Problem.** Itô's lemma closes stochastic calculus on Langevin trajectories and directly proves that expected observables evolve via ∂<sub>t</sub> E\[f(X<sub>t</sub>)\] = E\[(Lf)(X<sub>t</sub>)\], whose L²-adjoint is the exact Fokker–Planck PDE for the probability density.

**How the definition helps.** Taking expectations kills the zero-mean martingale term ∫ ∇f·σ dW<sub>t</sub> instantly, leaving dE\[f(X<sub>t</sub>)\]/dt = E\[b·∇f + (1/2)Tr(σσ<sup>T</sup> ∇²f)\] and yielding the Fokker–Planck equation by one integration by parts (our own). Distinguishing Itô from Stratonovich conventions for multiplicative noise requires tracking the physical correlation time of the thermal bath (our own).

**Wikipedia:** [Itô's lemma](https://en.wikipedia.org/wiki/It%C3%B4%27s_lemma). It says: “It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment.”

**Sources:**

- K. Itô, On a formula concerning stochastic differentials (1951)
- C. W. Gardiner, Stochastic Methods (2009)

### Matrix product states turn 1D quantum ground-state search into local sweeps

**Remember:** Factoring 1D states into D×D site tensors captures area-law entanglement in O(ND²) weights for DMRG sweeps.

*Makes the theorem clean to state or prove.* Rank \#2140. MSC 82M30 (Variational methods applied to problems in statistical mechanics), 82B10. arXiv cond-mat.str-el, quant-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A matrix product state (MPS) represents an N-site quantum spin wavefunction by contracting a chain of site-dependent D×D matrices A<sup>\[i\]</sup>(s<sub>i</sub>), where the bond dimension D caps bipartite entanglement entropy at ln D; DMRG variationally minimizes ⟨Ψ\|H\|Ψ⟩ over this manifold.

**Problem.** Because ground states of gapped 1D local Hamiltonians obey an entanglement area law, they are approximated to exponential accuracy by small-D matrix product states, allowing DMRG to solve exponentially large Hilbert spaces in polynomial time.

**How the definition helps.** Holding all tensors except one site fixed turns the variational energy minimization into an exact small linear eigenvalue problem in the local tensor A<sup>\[i\]</sup>, and sweeping left-to-right monotonically lowers the energy (our own). Proving that 1D gapped Hamiltonians always obey an area law and admit polynomial-D MPS approximations was Hastings's landmark theorem (our own).

**Wikipedia:** [Density matrix renormalization group](https://en.wikipedia.org/wiki/Density_matrix_renormalization_group). It says: “The DMRG algorithm attempts to find the lowest-energy matrix product state wavefunction of a Hamiltonian. It was invented in 1992 by Steven R. White and it is nowadays the most efficient method for 1-dimensional systems.”

**Sources:**

- S. R. White, Density matrix formulation for quantum renormalization groups (1992)
- U. Schollwöck, The density-matrix renormalization group in the age of matrix product states (2011)

### Large-deviation rate functions unify thermodynamics and tail laws

**Remember:** Encoding exponential tail decay P<sub>N</sub>(A) ≈ exp(−N inf<sub>A</sub> I) turns partition integrals into Legendre-dual suprema.

*True by definition.* Rank \#2552. MSC 82M60 (Stochastic analysis in statistical mechanics), 82B05. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A sequence of probability laws P<sub>N</sub> satisfies a large deviation principle with speed N and lower semicontinuous rate function I(x) ≥ 0 if −inf<sub>A°</sub> I ≤ liminf (1/N) ln P<sub>N</sub>(A) ≤ limsup (1/N) ln P<sub>N</sub>(A) ≤ −inf<sub>Ā</sub> I.

**Problem.** By Varadhan's lemma, exponential partition integrals converge to sup<sub>x</sub> (φ(x) − I(x)), identifying microcanonical entropy as minus a rate function and equilibrium free energy as its Legendre–Fenchel dual.

**How the definition helps.** Packaging exponential decay into a single rate function I lets Laplace's method operate on arbitrary infinite-dimensional spaces (our own). Equilibrium states immediately become the zeros of the tilted rate function I(x) − φ(x) + c, unifying ensemble equivalence with Cramér–Varadhan duality (our own). Proving a large deviation principle for interacting systems still requires exponential tightness and local estimates (our own).

**Wikipedia:** [Large deviations theory](https://en.wikipedia.org/wiki/Large_deviations_theory). It says: “The large deviation theory is simply a generalization of the Einstein fluctuation theory, first proposed by Albert Einstein in 1907... A unified formalization of large deviation theory was developed in 1966, in a paper by S. R. Srinivasa Varadhan.”

**Sources:**

- S. R. S. Varadhan, Asymptotic probabilities and differential equations (1966)
- R. S. Ellis, Entropy, Large Deviations, and Statistical Mechanics (1985)

### Flipping Fortuin–Kasteleyn clusters in bulk defeats critical slowing down

**Remember:** Alternating bond activation p = 1 − e<sup>−βJ</sup> and cluster flips preserves Potts Gibbs laws while slashing τ.

*True by definition.* Rank \#3278. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics), 82B20. arXiv cond-mat.stat-mech, physics.comp-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Swendsen–Wang cluster algorithm alternates two exact conditional steps on the Edwards–Sokal joint spin-bond coupling: activate each satisfied edge independently with probability p = 1 − exp(−βJ), then assign each connected cluster an independent uniform spin color.

**Problem.** Swendsen–Wang is exact and reversible for the ferromagnetic Ising and q-state Potts Gibbs measures while updating system-spanning critical domains in one step, drastically reducing the dynamic critical exponent z compared to single-spin Metropolis.

**How the definition helps.** Because both steps draw exact conditionals of the joint Fortuin–Kasteleyn spin-bond measure, detailed balance and stationarity hold automatically with acceptance probability 1 (no rejections!) (our own). Bounding the exact mixing-time exponent z rigorously at criticality remains subtle and breaks down for frustrated spin glasses (our own).

**Wikipedia:** [Swendsen–Wang algorithm](https://en.wikipedia.org/wiki/Swendsen%E2%80%93Wang_algorithm). It says: “The Swendsen–Wang algorithm is the first non-local or cluster algorithm for Monte Carlo simulation for large systems near criticality.”

**Sources:**

- R. H. Swendsen and J.-S. Wang, Nonuniversal critical dynamics in Monte Carlo simulations (1987)

### Hierarchical multipole trees reduce N-body long-range force sums from O(N²) to O(N)

**Remember:** Translating far-field multipole expansions into local box series evaluates N-body Coulomb sums to ε in O(N).

*Makes the theorem clean to state or prove.* Rank \#4035. MSC 82M15 (Boundary element methods applied to problems in statistical mechanics), 82M37. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The fast multipole method (FMM) partitions N sources into an octree, compresses each distant box's Green's-function potential into a p-term multipole expansion, translates well-separated multipoles into target local expansions, and computes only neighboring boxes directly.

**Problem.** All pairwise long-range Coulomb, gravitational, or boundary-element interactions among N particles can be evaluated to prescribed relative accuracy ε in O(N log(1/ε)) operations instead of O(N²).

**How the definition helps.** Because the error of a p-term expansion over well-separated boxes decays geometrically as c<sup>p</sup> (c &lt; 1), choosing p = O(log(1/ε)) keeps each tree node's work O(1) while upward/downward tree passes touch every particle only once (our own). Designing kernel-independent or diagonal translation operators for oscillatory Helmholtz kernels is the harder extension (our own).

**Wikipedia:** [Fast multipole method](https://en.wikipedia.org/wiki/Fast_multipole_method). It says: “If the FMM is then applied in a hierarchical manner, it can improve the complexity of matrix-vector products in an iterative solver from 𝒪(N2) to 𝒪(N) in finite arithmetic, i.e., given a tolerance ε, the matrix-vector product is guaranteed to be within a tolerance ε.”

**Sources:**

- L. Greengard and V. Rokhlin, A Fast Algorithm for Particle Simulations (1987)

### Extended feedback friction samples canonical ensembles deterministically

**Remember:** Coupling momenta to one feedback friction variable ζ with dζ/dt ∝ K − K<sub>target</sub> makes Gibbs states stationary.

*True by definition.* Rank \#7034. MSC 82M37 (Computational molecular dynamics in statistical mechanics), 82C05. arXiv physics.comp-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Nosé–Hoover thermostat augments Hamiltonian equations of motion with one dynamical friction variable ζ obeying dp/dt = −∇V(q) − ζ p and dζ/dt = Q<sup>−1</sup>(∑ p<sub>i</sub>²/m<sub>i</sub> − g k<sub>B</sub> T), where g is the number of degrees of freedom and Q is a thermostat inertia.

**Problem.** Although deterministic and time-reversible, the Nosé–Hoover flow preserves the extended density exp(−β\[H(q,p) + (1/2)Q ζ²\]) exactly, so marginalizing over ζ yields the canonical Gibbs distribution whenever the dynamics is ergodic.

**How the definition helps.** Computing the extended Liouville equation div(ρ v) = 0 shows that the phase-space compression −g ζ from friction cancels identically against d/dt(−β\[H + (1/2)Q ζ²\]) = +β ζ g k<sub>B</sub> T = +g ζ, proving canonical invariance in two lines (our own). Avoiding non-ergodic invariant tori in small or harmonic systems requires chaining multiple thermostats (Nosé–Hoover chains) (our own).

**Wikipedia:** [Nosé–Hoover thermostat](https://en.wikipedia.org/wiki/Nos%C3%A9%E2%80%93Hoover_thermostat). It says: “Although the heat bath of Nosé–Hoover thermostat consists of only one imaginary particle, simulation systems achieve realistic constant-temperature condition (canonical ensemble).”

**Sources:**

- S. Nosé, A unified formulation of the constant temperature molecular dynamics methods (1984)
- W. G. Hoover, Canonical dynamics: Equilibrium phase-space distributions (1985)

### Dynamically flattening energy histograms directly computes the density of states

**Remember:** Accepting moves with probability min(1, g(E<sub>1</sub>)/g(E<sub>2</sub>)) while raising visited g(E) flattens the energy walk and outputs g(E).

*Makes the theorem clean to state or prove.* Rank \#8149. MSC 82M31 (Monte Carlo methods applied to problems in statistical mechanics), 82B30. arXiv cond-mat.stat-mech, physics.comp-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Wang–Landau algorithm performs a random walk in energy space with acceptance ratio min(1, g(E<sub>old</sub>)/g(E<sub>new</sub>)), multiplying the estimated density of states g(E) by a shrinking modification factor f &gt; 1 at each visit until the visited energy histogram is flat.

**Problem.** Because weighting by 1/g(E) eliminates Boltzmann free-energy barriers across all temperatures simultaneously, a single Wang–Landau run recovers g(E) and therefore the canonical partition function Z(β) = ∑ g(E) e<sup>−βE</sup> at every temperature.

**How the definition helps.** At the exact density of states g(E), the probability of visiting energy E is proportional to g(E)·(1/g(E)) = constant, so driving the visit histogram to flatness pushes the running estimate directly to g(E) up to an overall factor (our own). Designing the shrinking schedule of ln f → 0 (such as 1/t) to avoid error saturation is the key convergence subtlety (our own).

**Wikipedia:** [Wang and Landau algorithm](https://en.wikipedia.org/wiki/Wang_and_Landau_algorithm). It says: “The Wang and Landau algorithm, proposed by Fugao Wang and David P. Landau, is a Monte Carlo method designed to estimate the density of states of a system.”

**Sources:**

- F. Wang and D. P. Landau, Efficient, Multiple-Range Random Walk Algorithm to Calculate the Density of States (2001)

### Symmetric operator splitting gives second-order accuracy for multi-scale kinetics

**Remember:** Palindromic steps exp(Δt A/2)exp(Δt B)exp(Δt A/2) cancel the leading commutator \[A, B\], giving O(Δt²) order.

*True by definition.* Rank \#8783. MSC 82M20 (Finite difference methods applied to problems in statistical mechanics), 82M37. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an evolution equation ∂<sub>t</sub> u = (A + B)u split into two simpler sub-flows (such as kinetic streaming and collision, or position drift and momentum kick), Strang splitting advances one step by S(Δt) = exp((Δt/2)A) exp(Δt B) exp((Δt/2)A).

**Problem.** Strang splitting is second-order accurate with local error O(Δt³) and preserves structural invariants (such as symplecticity, positivity, or unitarity) shared by both sub-flows.

**How the definition helps.** Because the composition is time-reversible S(−Δt) S(Δt) = I, every even-order term in the Baker–Campbell–Hausdorff expansion of ln S(Δt) vanishes identically, automatically killing the O(Δt²)\[A, B\] error of Lie–Trotter splitting (our own). Proving sharp error bounds when A and B are unbounded stiff PDE operators requires semigroup regularity estimates (our own).

**Wikipedia:** [Strang splitting](https://en.wikipedia.org/wiki/Strang_splitting). It says: “In applied mathematics Strang splitting is a numerical method for solving differential equations that are decomposable into a sum of differential operators.”

**Sources:**

- G. Strang, On the construction and comparison of difference schemes (1968)

### Kernel-weighted particles turn continuum fluid PDEs into meshless interactions

**Remember:** Kernel sums A(r) ≈ ∑ m<sub>j</sub>(A<sub>j</sub>/ρ<sub>j</sub>)W(r−r<sub>j</sub>) replace fluid meshes with momentum-conserving particle forces.

*True by definition.* Rank \#10888. MSC 82M22 (Spectral, collocation and related (meshless) methods applied to problems in statistical mechanics), 76M28. arXiv physics.comp-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Smoothed-particle hydrodynamics (SPH) discretizes a continuum fluid into Lagrangian particles carrying mass m<sub>j</sub> and interpolates any field and its gradient via a normalized radial smoothing kernel W(r − r<sub>j</sub>, h).

**Problem.** Symmetrizing the pairwise pressure gradient between particles turns continuum Euler/Navier–Stokes PDEs into a meshless N-body system that conserves mass, linear momentum, and angular momentum exactly, even across free surfaces and violent fragmentation.

**How the definition helps.** Because the radial kernel gradient ∇W(\|r<sub>i</sub> − r<sub>j</sub>\|, h) is antisymmetric and directed along r<sub>i</sub> − r<sub>j</sub>, symmetrized pairwise pressure forces obey Newton's third law identically, guaranteeing exact discrete momentum and angular-momentum conservation without a grid (our own). Controlling kernel tensile instability and achieving strict boundary consistency are the main practical subtleties (our own).

**Wikipedia:** [Smoothed-particle hydrodynamics](https://en.wikipedia.org/wiki/Smoothed-particle_hydrodynamics). It says: “Smoothed-particle hydrodynamics (SPH) is a computational method used for simulating the mechanics of continuum media, such as solid mechanics and fluid flows.”

**Sources:**

- R. A. Gingold and J. J. Monaghan, Smoothed particle hydrodynamics: theory and application to non-spherical stars (1977)

### Local message passing computes exact tree marginals in linear time

**Remember:** Passing edge messages on trees yields exact Gibbs marginals and matches stationary points of Bethe free energy.

*True by definition.* Rank \#12625. MSC 82M30 (Variational methods applied to problems in statistical mechanics), 82B20. arXiv cond-mat.dis-nn, cs.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a graphical spin model, belief propagation assigns each directed edge i → j a message m<sub>i→j</sub>(x<sub>j</sub>) updated by summing the local edge weight times the product of incoming messages from i's other neighbors. The Bethe free energy approximates the Gibbs variational entropy using only single-site and pairwise edge marginals.

**Problem.** On any tree, belief propagation converges in diameter steps to the exact single-site marginals and partition function, and on general graphs its fixed points coincide with stationary points of the Bethe free energy.

**How the definition helps.** Deleting any edge splits a tree into independent subtrees, so each message is literally the summed partition weight of its subtree and distributive factoring replaces an exponential sum by linear-time updates (our own). Introducing Lagrange multipliers for edge-to-node marginal consistency turns Bethe free-energy stationarity directly into the message-passing equations (our own). On graphs with cycles, convergence and accuracy depend on decay of correlations (our own).

**Wikipedia:** [Belief propagation](https://en.wikipedia.org/wiki/Belief_propagation). It says: “The algorithm was first proposed by Judea Pearl in 1982, who formulated it as an exact inference algorithm on trees, later extended to polytrees.”

**Sources:**

- J. Pearl, Reverend Bayes on inference engines: A distributed hierarchical approach (1982)
- J. S. Yedidia, W. T. Freeman, and Y. Weiss, Constructing free-energy approximations and generalized belief propagation algorithms (2005)

### Local Yang–Baxter intertwining commutes row transfer matrices

**Remember:** A local intertwiner R L<sub>aj</sub> M<sub>bj</sub> = M<sub>bj</sub> L<sub>aj</sub> R slides across columns so periodic row transfer matrices commute.

*True by definition.* Rank \#9803. MSC 82B23 (Exactly solvable models; Bethe ansatz). arXiv math-ph, cond-mat.stat-mech. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A periodic six-vertex transfer matrix is the trace, over the horizontal arrow space, of the ordered product of one row’s vertex weights. Write L<sub>aj</sub> and M<sub>bj</sub> for the weights of two rows at column j, with horizontal spaces a and b. An invertible crossing operator R on these spaces satisfies the local swapping rule if R L<sub>aj</sub> M<sub>bj</sub> = M<sub>bj</sub> L<sub>aj</sub> R at every column (our own).

**Problem.** Two periodic six-vertex transfer matrices commute if an invertible crossing operator satisfies the local swapping rule with their vertex weights.

**How the definition helps.** The rule lets R slide past one column while swapping the two rows’ weights (our own). Slide R across the row one column at a time, then take the trace around both closed rows, where cyclicity cancels R against its inverse (our own). This replaces multiplying large matrices with checking one local identity (our own).

**Paper or page:** [Switch Operators for the Six-Vertex Model](https://arxiv.org/abs/2302.08089v3). It says: “Consider a six-vertex model and attach a cross vertex. Then the following relationship between partition functions holds.”

**Sources:**

- [Evelyn Choi, Jadon Geathers, Slava Naprienko, Switch Operators for the Six-Vertex Model](https://arxiv.org/abs/2302.08089v3)

### Reflection positivity yields chessboard and infrared spin bounds

**Remember:** Requiring ⟨F · θF⟩ ≥ 0 across mirror planes turns Cauchy–Schwarz into chessboard and infrared spin bounds.

*True by definition.* Rank \#11136. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B26. arXiv math-ph, cond-mat.stat-mech. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice spin measure or Euclidean field theory satisfies reflection positivity across a reflection plane θ splitting the lattice into halves Λ\_+ and Λ\_− if ⟨F · θF⟩ ≥ 0 for every observable F supported in Λ\_+.

**Problem.** Reflection positivity yields the chessboard estimate and Gaussian domination (infrared bound), providing the main rigorous proof of continuous symmetry breaking in classical and quantum O(N) spin models for d ≥ 3.

**How the definition helps.** Because ⟨F, G⟩ := ⟨F · θG⟩ is a positive semidefinite inner product, Cauchy–Schwarz lets one reflect and tile local events across the whole torus (chessboard estimate) or compare spin fluctuations directly to a Gaussian free field (our own). In d ≥ 3, integrability of the resulting 1/k² infrared bound forces a macroscopic zero-mode condensate at low temperature (our own). The requirement restricts interactions to symmetric reflection-positive couplings (our own).

**Wikipedia:** [Schwinger function](https://en.wikipedia.org/wiki/Schwinger_function). It says: “Reflection positivity. Take a finite sequence of test functions f<sub>i</sub> supported in the upper half-space... This axiom says that the matrix M<sub>ij</sub> = S(f<sub>i</sub> + θf<sub>j</sub>) has to be positive semidefinite.”

**Sources:**

- J. Fröhlich, B. Simon, and T. Spencer, Infrared bounds, phase transitions and continuous symmetry breaking (1976)
- M. Biskup, Reflection positivity and phase transitions in lattice spin models (2009)

### Random current recoloring switches Ising correlation sources

**Remember:** Recoloring a path of edge copies swaps odd-degree sources between two currents, yielding the Ising switching lemma.

*True by definition.* Rank \#12353. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics), 82B26. arXiv cond-mat.stat-mech, math.PR. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A current puts a nonnegative integer on each edge of a finite graph, read as that many copies of the edge. Each copy is colored red or blue. The sources of a color are the vertices that meet an odd number of copy ends of that color.

**Problem.** Fix the copies and distinct vertices x and y joined by a path of copies. Equally many colorings have source sets (A, {x,y}) as (A △ {x,y}, ∅), where △ denotes symmetric difference.

**How the definition helps.** Swapping the colors along one fixed simple path from x to y changes both colors’ parities exactly at x and y (our own). Swapping again restores the coloring, so the swap pairs the two sets of colorings (our own). Using this count for Ising spins needs the expansion of the interaction weights into currents (our own).

**Paper or page:** [A geometric perspective on the scaling limits of critical Ising and φ⁴ models in dimension d](https://arxiv.org/abs/2112.04248v3). It says: “for which there exists a sub-current n' ≤ m supported on E<sub>2</sub> with ∂n' = B”

**Sources:**

- [Michael Aizenman, A geometric perspective on the scaling limits of critical Ising and φ⁴ models in dimension d](https://arxiv.org/abs/2112.04248v3)

### Quasi-free fermion states reduce all correlations to signed pairs

**Remember:** In an even quasi-free fermion state, odd moments vanish and even moments equal Pfaffian sums of signed pairings.

*True by definition.* Rank \#13296. MSC 82B10 (Quantum equilibrium statistical mechanics (general)). arXiv math-ph, cond-mat.stat-mech. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** An even quasi-free fermion state is a fermionic Gaussian (our own): all odd moments of fields linear in creation and annihilation operators vanish. Each even moment is the sum, over pairings of its ordered fields, of the product of the paired two-field moments. Each pairing gets a factor −1 for each crossing of its arcs.

**Problem.** For a free fermion thermal state of the cited model with finite normalizing trace, the four-field moment has three terms. Pairings (12)(34), (13)(24), and (14)(23) have signs +, −, and +, respectively.

**How the definition helps.** The definition gives the four-field moment as the three pairings directly, with no new thermal trace (our own). Only (13)(24) has crossing arcs, so it alone gets the minus sign (our own). The cited result does the hard step: it proves that the thermal state is quasi-free.

**Paper or page:** [On the semiclassical regularity of thermal equilibria](https://arxiv.org/abs/2208.07911v1). It says: “is quasi-free and its one-particle reduced density matrix operator is given”

**Sources:**

- [Jacky J. Chong, Laurent Lafleche, Chiara Saffirio, On the semiclassical regularity of thermal equilibria](https://arxiv.org/abs/2208.07911v1)

### Quasilocality rules out decimated low-temperature Ising laws

**Remember:** Requiring finite-region conditionals to depend continuously on exteriors separates Gibbs from decimated laws.

*Rules out counterexamples.* Rank \#13480. MSC 82B20 (Lattice systems (Ising, dimer, Potts, etc.) and systems on graphs arising in equilibrium statistical mechanics). arXiv math.PR, cond-mat.stat-mech. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A law on a finite-spin lattice is quasilocal if each finite-region event has a version of its conditional probability continuous in the exterior configuration. That is, for every ε &gt; 0, two exteriors that agree on a large enough finite neighborhood give probabilities within ε.

**Problem.** Take the cited square-lattice Ising model, with nearest-neighbor coupling on one axis and power-law coupling of exponent 1 &lt; α ≤ 2 on the other. In its plus state at sufficiently low temperature, keeping only the sites with both coordinates even destroys quasilocality.

**How the definition helps.** A jump in a conditional probability that no version can remove rules out quasilocality, and hence any Gibbs description (our own). Fixing the kept spins in an alternating pattern lets distant boundary choices select different phases of the removed spins (our own). The hard estimate shows a lasting gap in the expected central spin over exterior events of positive probability (our own).

**Paper or page:** [Decimations for Two-dimensional Ising and Rotator Models I](https://arxiv.org/abs/2105.07950v1), [Decimations for Two-dimensional Ising and Rotator Models I](https://arxiv.org/abs/2105.07950v1). It says: “is non-quasilocal, hence non-Gibbs, and so are all decimated Gibbs measures.”

**Sources:**

- [Matteo D'Achille, Aernout C. D. van Enter, Arnaud Le Ny, Decimations for Two-dimensional Ising and Rotator Models I](https://arxiv.org/abs/2105.07950v1)

### The Cole–Hopf transform linearizes KPZ interface growth to stochastic heat

**Remember:** Setting Z = exp(λh/(2ν)) converts the nonlinear KPZ slope term (∇h)² into the linear multiplicative stochastic heat equation.

*True by definition.* Rank \#2862. MSC 82C24 (Interface problems; diffusion-limited aggregation in time-dependent statistical mechanics), 60H15, 35Q82. arXiv math.PR, cond-mat.stat-mech. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Kardar–Parisi–Zhang (KPZ) equation ∂<sub>t</sub> h = ν ∇²h + (λ/2)(∇h)² + η models stochastically growing interfaces driven by space-time white noise η, with lateral growth proportional to squared slope.

**Problem.** In 1D, the Cole–Hopf transform Z(x,t) = exp(λ h(x,t)/(2ν)) maps KPZ formally to the linear multiplicative stochastic heat equation ∂<sub>t</sub> Z = ν ∂<sub>x</sub>² Z + (λ/(2ν)) η Z, identifying h with the free energy of a continuum directed polymer and fixing the 1:2:3 scaling exponents.

**How the definition helps.** Differentiating Z = exp(λh/(2ν)) generates exactly (∇h)² from the Laplacian chain rule, canceling the quadratic nonlinearity and giving a rigorous notion of Cole–Hopf solution even though ∂<sub>x</sub> h is too rough to square directly (our own). Constructing intrinsic pathwise renormalization (regularity structures) and proving Tracy–Widom fluctuations are the deep theorems (our own).

**Wikipedia:** [Kardar–Parisi–Zhang equation](https://en.wikipedia.org/wiki/Kardar%E2%80%93Parisi%E2%80%93Zhang_equation). It says: “It describes the temporal change of a height field h(x→,t) with spatial coordinate x→ and time coordinate t: ∂h(x→,t)∂t=ν∇2h+λ2(∇h)2+η(x→,t).”

**Sources:**

- M. Kardar, G. Parisi, and Y.-C. Zhang, Dynamic Scaling of Growing Interfaces (1986)

### Local commutator bounds create an emergent light cone in quantum lattices

**Remember:** Bounding commutators ‖\[A(t), B\]‖ ≤ C exp(−μ(d − v\|t\|)) proves non-relativistic locality and clustering.

*Makes the theorem clean to state or prove.* Rank \#3635. MSC 82C10 (Quantum dynamics and nonequilibrium statistical mechanics (general)), 82B10. arXiv math-ph, quant-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a quantum spin lattice with finite-range or exponentially decaying interactions, a Lieb–Robinson velocity v &gt; 0 is an upper bound on information propagation defined by ‖\[A<sub>X</sub>(t), B<sub>Y</sub>\]‖ ≤ C ‖A<sub>X</sub>‖ ‖B<sub>Y</sub>‖ exp(−μ(dist(X,Y) − v\|t\|)) for observables supported on disjoint sets X, Y.

**Problem.** Despite having no relativistic speed limit, local non-relativistic quantum lattice dynamics propagates correlations effectively inside a linear light cone dist(X,Y) ≤ v\|t\|, implying exponential decay of ground-state correlations in gapped systems.

**How the definition helps.** Once the commutator norm is exponentially small outside dist(X,Y) ≤ v\|t\|, approximating Heisenberg evolution A<sub>X</sub>(t) by a strictly local operator inside the cone is immediate, and Fourier-filtering against a spectral gap turns the commutator bound into exponential clustering (our own). Bounding the iterated Dyson series of nested commutators on the graph is where the proof work lies (our own).

**Wikipedia:** [Lieb–Robinson bounds](https://en.wikipedia.org/wiki/Lieb%E2%80%93Robinson_bounds). It says: “The Lieb–Robinson bound is a theoretical upper limit on the speed at which information can propagate in non-relativistic quantum systems.”

**Sources:**

- E. H. Lieb and D. W. Robinson, The finite group velocity of quantum spin systems (1972)

### Smooth eigenbasis matrix elements make isolated quantum states look thermal

**Remember:** Stipulating smooth diagonal O<sub>nn</sub>(E) and exponentially small off-diagonal O<sub>mn</sub> makes any narrow-energy pure state thermalize.

*Makes the theorem clean to state or prove.* Rank \#5889. MSC 82C03 (Foundations of time-dependent statistical mechanics), 82C10. arXiv cond-mat.stat-mech, quant-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The eigenstate thermalization hypothesis (ETH) posits that in the energy eigenbasis of a chaotic many-body Hamiltonian, a local observable satisfies O<sub>mn</sub> = O(Ē)δ<sub>mn</sub> + e<sup>−S(Ē)/2</sup> f<sub>O</sub>(Ē, ω) R<sub>mn</sub>, with smooth microcanonical value O(Ē) and random-like O(1) entries R<sub>mn</sub>.

**Problem.** An isolated many-body quantum system prepared in an arbitrary non-equilibrium pure state with small energy variance relaxes so that local observables match the microcanonical thermal expectation value at almost all late times.

**How the definition helps.** Once O<sub>nn</sub> varies smoothly with energy, the diagonal ensemble average ∑ \|c<sub>n</sub>\|² O<sub>nn</sub> immediately collapses to O(⟨E⟩) without any time-averaging over initial phases, while exponentially suppressed off-diagonals damp temporal fluctuations (our own). Verifying ETH rigorously for deterministic local Hamiltonians remains a major open problem (our own).

**Wikipedia:** [Eigenstate thermalization hypothesis](https://en.wikipedia.org/wiki/Eigenstate_thermalization_hypothesis). It says: “The principal philosophy underlying the eigenstate thermalization hypothesis is that instead of explaining the ergodicity of a thermodynamic system through the mechanism of dynamical chaos, as is done in classical mechanics, one should instead examine the properties of matrix elements of observable quantities in individual energy eigenstates of the system.”

**Sources:**

- J. M. Deutsch, Quantum statistical mechanics in a closed system (1991)
- M. Srednicki, Chaos and quantum thermalization (1994)

### Closed time contours remove unknown final states from quantum perturbation theory

**Remember:** Doubling time into a forward-backward Keldysh contour cancels final-state overlaps so Wick diagrams work out of equilibrium.

*Makes the theorem clean to state or prove.* Rank \#6460. MSC 82C10 (Quantum dynamics and nonequilibrium statistical mechanics (general)), 81T18. arXiv cond-mat.stat-mech, hep-th. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Schwinger–Keldysh closed time contour runs forward from an initial time t<sub>0</sub> to +∞ and back from +∞ to t<sub>0</sub>, ordering operators along both branches to define a 2×2 matrix Green's function (retarded, advanced, and Keldysh components).

**Problem.** Expectation values of driven, nonequilibrium quantum many-body systems admit exact Feynman–Dyson diagrammatic expansions and quantum kinetic equations without assuming the final state returns to the initial vacuum.

**How the definition helps.** Because the backward branch U†(∞, t<sub>0</sub>) exactly undoes the unknown evolution after measurement, the contour partition function is identically Z = tr(ρ<sub>0</sub> U† U) = 1, eliminating vacuum-bubble denominators and restoring Wick's theorem directly in the initial state ρ<sub>0</sub> (our own). Performing the Keldysh rotation and resummed self-energy approximations is the main technical effort (our own).

**Wikipedia:** [Keldysh formalism](https://en.wikipedia.org/wiki/Keldysh_formalism). It says: “In non-equilibrium physics, the Keldysh formalism or Keldysh–Schwinger formalism is a general framework for describing the quantum mechanical evolution of a system in a non-equilibrium state or systems subject to time varying external fields (electrical field, magnetic field etc.).”

**Sources:**

- L. V. Keldysh, Diagram technique for nonequilibrium processes (1964)
- A. Kamenev, Field Theory of Non-Equilibrium Systems (2011)

### Emergent local integrals of motion halt quantum thermalization in disorder

**Remember:** Commuting quasilocal l-bits τ<sub>i</sub><sup>z</sup> diagonalize disordered chains, locking initial local memory forever.

*Makes the theorem clean to state or prove.* Rank \#7385. MSC 82C44 (Dynamics of disordered systems (random Ising systems, etc.) in time-dependent statistical mechanics), 82C10. arXiv cond-mat.dis-nn, quant-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A many-body localized (MBL) quantum spin chain admits a complete set of mutually commuting, exponentially localized binary operators (l-bits) τ<sub>i</sub><sup>z</sup> such that the Hamiltonian depends only on products of τ<sub>i</sub><sup>z</sup> with exponentially decaying couplings.

**Problem.** Unlike thermalizing chaotic systems, a strongly disordered interacting MBL system retains local memory of arbitrary initial states at all times, exhibits zero DC transport, and obeys area-law entanglement even in highly excited eigenstates.

**How the definition helps.** Because every τ<sub>i</sub><sup>z</sup> commutes with H and overlaps strongly with physical site spins, diagonalizing H in the l-bit basis immediately forbids energy transport and forces persistent local memory while generating logarithmic dephasing entanglement growth (our own). Proving stability of MBL against rare thermalizing bubbles (avalanches) in the thermodynamic limit is the hardest step (our own).

**Wikipedia:** [Many-body localization](https://en.wikipedia.org/wiki/Many-body_localization). It says: “Many-body localization (MBL) is a dynamical phenomenon occurring in isolated many-body quantum systems. It is characterized by the system failing to reach thermal equilibrium, and retaining a memory of its initial condition in local observables for infinite times.”

**Sources:**

- D. M. Basko, I. L. Aleiner, and B. L. Altshuler, Metal–insulator transition in a weakly interacting many-electron system with localized single-particle states (2006)

### Response fields turn stochastic Langevin dynamics into field path integrals

**Remember:** Enforcing a Langevin SDE via an imaginary response field φ̃ turns noise averages into a field action ready for dynamic RG.

*Makes the theorem clean to state or prove.* Rank \#8487. MSC 82C28 (Dynamic renormalization group methods applied to problems in time-dependent statistical mechanics), 82C31. arXiv cond-mat.stat-mech, hep-th. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In the Martin–Siggia–Rose–Janssen–De Dominicis formalism, an auxiliary response field φ̃ enforces a stochastic Langevin equation ∂<sub>t</sub> φ = F\[φ\] + η via a functional delta ∫ Dφ̃ exp(−∫ φ̃(∂<sub>t</sub> φ − F\[φ\] − η)), and integrating out Gaussian noise η yields an effective dynamic action S\[φ, φ̃\].

**Problem.** Correlation and linear response functions of nonlinear stochastic PDEs can be computed systematically by Feynman diagrams and dynamic renormalization group flows on the action S\[φ, φ̃\], yielding dynamic critical exponents z.

**How the definition helps.** Lifting the SDE into the doubled (φ, φ̃) path integral reduces Gaussian noise averaging to completing a square and makes linear response simply the mixed propagator ⟨φ φ̃⟩, bringing all perturbative RG machinery to bear (our own). Handling Jacobian determinants and UV renormalization of composite vertices carries the technical load (our own).

**Wikipedia:** [Langevin equation](https://en.wikipedia.org/wiki/Langevin_equation). It says: “In physics, a Langevin equation (named after Paul Langevin) is a stochastic differential equation describing how a system evolves when subjected to a combination of deterministic and fluctuating ("random") forces.”

**Sources:**

- P. C. Martin, E. D. Siggia, and H. A. Rose, Statistical Dynamics of Classical Systems (1973)
- U. C. Täuber, Critical Dynamics (2014)

### Including all local conserved charges fixes integrable steady states

**Remember:** Maximizing entropy under all conserved charges Q<sub>k</sub> fixes ρ<sub>GGE</sub> ∝ exp(−∑ λ<sub>k</sub> Q<sub>k</sub>) as the integrable steady state.

*True by definition.* Rank \#10452. MSC 82C23 (Exactly solvable dynamic models in time-dependent statistical mechanics), 82C10. arXiv cond-mat.stat-mech, quant-ph. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For an integrable many-body system with an extensive set of mutually commuting local or quasilocal conserved charges {Q<sub>k</sub>}, the generalized Gibbs ensemble (GGE) is the density matrix ρ<sub>GGE</sub> = Z<sup>−1</sup> exp(−∑<sub>k</sub> λ<sub>k</sub> Q<sub>k</sub>), with Lagrange multipliers λ<sub>k</sub> fixed by initial expectation values ⟨Q<sub>k</sub>⟩<sub>0</sub>.

**Problem.** After a global quench, an isolated integrable quantum system fails to reach a standard thermal Gibbs state but relaxes locally to expectation values predicted by the generalized Gibbs ensemble.

**How the definition helps.** By Jaynes's maximum-entropy principle, maximizing −tr(ρ ln ρ) under all conserved constraints ⟨Q<sub>k</sub>⟩ = ⟨Q<sub>k</sub>⟩<sub>0</sub> immediately produces the exponential form ρ<sub>GGE</sub>, while thermal Gibbs ignores the extra constants of motion (our own). Identifying the complete set of quasilocal charges needed for interacting spin chains was the major breakthrough (our own).

**Wikipedia:** [Thermalisation](https://en.wikipedia.org/wiki/Thermalisation). It says: “The process of thermalisation erases local memory of the initial conditions.”

**Sources:**

- M. Rigol, V. Dunjko, V. Yurovsky, and M. Olshanii, Relaxation in a Completely Integrable Many-Body Quantum System (2007)

### Nonlinear density-feedback memory kernels predict kinetic arrest at glass transitions

**Remember:** Closing the Mori–Zwanzig memory kernel polynomially in φ(t) yields a sharp bifurcation into glassy arrest.

*Makes the theorem clean to state or prove.* Rank \#11192. MSC 82C44 (Dynamics of disordered systems (random Ising systems, etc.) in time-dependent statistical mechanics), 82D15. arXiv cond-mat.soft, cond-mat.dis-nn. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** In mode-coupling theory (MCT) of supercooled liquids, the memory kernel M(t) in the Mori–Zwanzig equation for the density autocorrelation function φ<sub>q</sub>(t) is approximated self-consistently as a quadratic functional of φ<sub>k</sub>(t) weighted by the static structure factor S(k).

**Problem.** As temperature drops or density rises past a critical threshold, the closed nonlinear integro-differential MCT equation undergoes a fold bifurcation where the long-time limit f<sub>q</sub> = lim<sub>t→∞</sub> φ<sub>q</sub>(t) jumps from zero to positive, predicting two-step cage relaxation and kinetic arrest.

**How the definition helps.** Expressing the memory kernel directly in terms of φ<sub>q</sub>(t) converts the long-time limit into an algebraic fixed-point equation f<sub>q</sub>/(1 − f<sub>q</sub>) = M<sub>q</sub>\[f\], whose tangent bifurcation generates exact two-step power-law β- and α-relaxation scalings (our own). Incorporating thermally activated hopping that rounds the sharp MCT singularity into a crossover is the main challenge beyond ideal MCT (our own).

**Wikipedia:** [Mode-coupling theory](https://en.wikipedia.org/wiki/Mode-coupling_theory). It says: “In MCT, a relaxation rate or transport coefficient is expressed through the nonlinear coupling of a few slow collective variables ("modes"), and the resulting equations are closed self-consistently.”

**Sources:**

- W. Götze, Complex Dynamics of Glass-Forming Liquids: A Mode-Coupling Theory (2009)

### Path support equivalence restores integral fluctuation equalities

**Remember:** Requiring forward-impossible paths to stay reverse-impossible eliminates missing mass so ⟨exp(−σ)⟩ = 1 holds.

*Rules out counterexamples.* Rank \#11664. MSC 82C05 (Classical dynamic and nonequilibrium statistical mechanics (general)). arXiv cond-mat.stat-mech. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let p and r be densities, against one common measure, of forward paths and of reversed paths from the reverse experiment. Absolute continuity requires every event impossible forward to be impossible under the reversed law. On forward paths set σ = ln(p/r), with σ = +∞ when r = 0 &lt; p.

**Problem.** Under this condition the forward mean of exp(−σ) equals one. In general it equals one minus the reverse probability of the set where p vanishes.

**How the definition helps.** Averaging exp(−σ) under p integrates r over the set where p &gt; 0 (our own). The missing mass is the reverse probability of the set where p = 0, which absolute continuity makes zero (our own). After free expansion from half a box, a reverse path can end in the initially empty half, so its reversal starts where the forward law vanishes (our own).

**Wikipedia:** [Fluctuation theorem](https://en.wikipedia.org/wiki/Fluctuation_theorem). It says: “This condition is known as the condition of ergodic consistency.”

**Sources:**

- [Yûto Murashita, Ken Funo, and Masahito Ueda, Nonequilibrium equalities in absolutely irreversible processes](https://doi.org/10.1103/physreve.90.042110)

### Subtracting steady heat makes driven excess heat finite

**Remember:** Centering heat flow by subtracting its steady mean removes linear drift so excess heat solves LV = −f uniquely.

*Rules out counterexamples.* Rank \#12572. MSC 82C05 (Classical dynamic and nonequilibrium statistical mechanics (general)). arXiv cond-mat.stat-mech. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a finite continuous-time ring chain with stationary law π and heat flow h(x) at state x. The centered flow f = h − ∑ᵧπ(y)h(y) removes the steady heat rate. The excess heat from x is V(x) = ∫₀∞ 𝔼ₓ\[f(Xₜ)\] dt, when this converges.

**Problem.** For a chain that can reach every state from every other state, V is the unique solution of LV = −f with stationary mean zero. Here the generator L gives the initial rate of change of an expected observable.

**How the definition helps.** Centering removes the steady heat rate, whose time integral diverges on a driven ring with nonzero mean heat flow (our own). Irreducibility makes the centered expectation decay exponentially, so the integral converges, and integrating its time derivative gives LV = −f (our own). Two solutions differ by a harmonic function, which is constant on a finite irreducible chain, so mean zero fixes V (our own).

**Paper or page:** [Drazin-Inverse and heat capacity for driven random walks on the ring](https://arxiv.org/abs/2204.04974v4). It says: “for a function f having ⟨f⟩ˢ = 0, then V₍f₎ = −Lᴰ⁻¹f.”

**Sources:**

- [Faezeh Khodabandehlou, Irene Maes, Drazin-Inverse and heat capacity for driven random walks on the ring](https://arxiv.org/abs/2204.04974v4)

### Moment-matched relaxation operators conserve energy and momentum

**Remember:** Choosing relaxation targets G<sub>i</sub> to match species density, momentum, and energy forces collision moments to vanish.

*True by definition.* Rank \#12860. MSC 82C40 (Kinetic theory of gases in time-dependent statistical mechanics), 35Q20. arXiv math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A relaxation collision term νᵢ(Gᵢ − fᵢ) pushes the distribution fᵢ of species i toward a target Gᵢ at rate νᵢ. Choose the targets so that this term has zero particle-number moment for each species. Its energy and momentum moments, summed over species with each species’ own measure, must also vanish.

**Problem.** Assume each species has a nonzero, nonnegative integrable distribution with finite particle, energy, and momentum moments. The collision term preserves each species’ particle number and the mixture’s total energy and momentum.

**How the definition helps.** The conserved quantities are exactly these moments of the collision term, so they vanish by construction, without tracking individual collisions (our own). The real work is proving that targets with a common temperature and bulk velocity exist (our own).

**Paper or page:** [Relativistic BGK model for gas mixtures](https://arxiv.org/abs/2306.05349v1). It says: “Thus, the partial particle four-flow and the energy-momentum tensor of gas mixtures are conserved”

**Sources:**

- [Byung-Hoon Hwang, Myeong-Su Lee, Seok-Bae Yun, Relativistic BGK model for gas mixtures](https://arxiv.org/abs/2306.05349v1)

### Wasserstein-2 transport distance bounds finite-time lost work

**Remember:** Minimizing kinetic transport cost ∫∫ ρ\|v\|² dx dt over continuity paths lower-bounds dissipated work by γ W<sub>2</sub>²/τ.

*True by definition.* Rank \#13400. MSC 82C35 (Irreversible thermodynamics, including Onsager-Machlup theory). arXiv cond-mat.stat-mech. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The squared transport distance between two densities of finite second moment is the least kinetic cost of moving one into the other in unit time. The cost is ∫₀¹∫ρ\|v\|² dx dt, minimized over paths of densities ρ and velocity fields v that solve ∂ₜρ + div(ρv) = 0 weakly.

**Problem.** Consider particles in a changing potential at fixed temperature, with negligible inertia and constant positive friction. Mean work minus free energy change is at least friction times the squared transport distance between initial and final densities, divided by the duration.

**How the definition helps.** The observed motion is one admissible path, so after rescaling to unit time its cost bounds the minimum, which gives the inverse duration factor (our own). The paper’s work balance identifies friction times this cost with mean work minus free energy change. The dynamic transport theorem identifies the minimum with the least mean squared displacement over endpoint couplings (our own).

**Paper or page:** [On the relation between information and power in stochastic thermodynamic engines](https://arxiv.org/abs/2103.03986v1). It says: “𝒲 ≥ Δℱ + (γ/t𝒻) W₂²(p(0, ·), p(t𝒻, ·))”

**Sources:**

- [Amirhossein Taghvaei, Olga Movilla Miangolarra, Rui Fu, Yongxin Chen and Tryphon T. Georgiou, On the relation between information and power in stochastic thermodynamic engines](https://arxiv.org/abs/2103.03986v1)

### Linearizing 1D dispersion bosonizes interacting quantum wires into collective modes

**Remember:** Rewriting linearized 1D fermion densities as bosonic sound waves diagonalizes quartic interactions exactly with parameter K.

*Makes the theorem clean to state or prove.* Rank \#5101. MSC 82D77 (Quantum waveguides, quantum wires), 82D03. arXiv cond-mat.str-el, cond-mat.mes-hall. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Tomonaga–Luttinger liquid replaces a 1D conductor's dispersion near ±k<sub>F</sub> by linear left- and right-moving branches whose particle–hole density fluctuations ρ\_±(q) obey canonical bosonic commutation relations, parameterized by velocity u and Luttinger parameter K.

**Problem.** In 1D, arbitrarily weak electron–electron interactions destroy Fermi-liquid quasiparticles completely, replacing them with exactly solvable collective charge and spin bosonic waves that travel at different speeds (spin–charge separation) with interaction-dependent power-law correlations.

**How the definition helps.** Because 1D kinematics makes a particle–hole pair of momentum q have fixed energy v<sub>F</sub>\|q\|, both kinetic energy and quartic density interactions become purely quadratic in the bosonic density fields, diagonalizing by a single Bogoliubov rotation (our own). Reconstructing fermionic Green's functions via vertex operators e<sup>iφ</sup> yields the non-universal K-dependent power laws cleanly (our own).

**Wikipedia:** [Luttinger liquid](https://en.wikipedia.org/wiki/Luttinger_liquid). It says: “A Luttinger liquid, or Tomonaga–Luttinger liquid, is a theoretical model describing interacting electrons (or other fermions) in a one-dimensional conductor (e.g. quantum wires such as carbon nanotubes). Such a model is necessary as the commonly used Fermi liquid model breaks down for one dimension.”

**Sources:**

- F. D. M. Haldane, 'Luttinger liquid theory' of one-dimensional quantum fluids (1981)
- T. Giamarchi, Quantum Physics in One Dimension (2003)

### Adiabatic continuity locks the interacting Fermi-surface volume to particle density

**Remember:** Defining the Fermi surface by Re G(k, 0) &gt; 0 turns the Luttinger–Ward functional into an exact density–volume identity.

*True by definition.* Rank \#6525. MSC 82D35 (Statistical mechanics of metals), 82D03. arXiv cond-mat.str-el. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In an interacting metal at T = 0, the Fermi surface encloses all crystal momenta k where the exact single-particle Green's function satisfies Re G(k, ω = 0) &gt; 0, changing sign across a pole of G.

**Problem.** Regardless of interaction strength, as long as the system remains a Fermi liquid, the volume enclosed by the Fermi surface (modulo Brillouin-zone volume) is strictly proportional to the total electron density (Luttinger's theorem).

**How the definition helps.** Writing the self-energy as a functional derivative Σ = δΦ/δG of the Luttinger–Ward functional makes the frequency integral of G ∂\_ω Σ vanish identically by U(1) phase symmetry, leaving only the topological winding count of Re G(k,0) &gt; 0 (our own). Understanding violations of Luttinger's theorem in fractionalized or pseudogap phases with Green's-function zeros is active research (our own).

**Wikipedia:** [Luttinger's theorem](https://en.wikipedia.org/wiki/Luttinger%27s_theorem). It says: “In condensed matter physics, Luttinger's theorem is a result derived by J. M. Luttinger and J. C. Ward in 1960 that has broad implications in the field of electron transport.”

**Sources:**

- J. M. Luttinger and J. C. Ward, Ground-State Energy of a Many-Fermion System II (1960)

### Bounding relative entropy by Fisher information guarantees dimension-free mixing

**Remember:** Enforcing Ent\_μ(f²) ≤ (2/ρ)∫\|∇f\|² dμ gives dH/dt ≤ −2ρ H, proving dimension-free exponential mixing.

*True by definition.* Rank \#3686. MSC 82M60 (Stochastic analysis in statistical mechanics), 82C20. arXiv math.PR, math-ph. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A probability measure μ satisfies a logarithmic Sobolev inequality (LSI) with constant ρ &gt; 0 if for every smooth test function f, the entropy functional Ent\_μ(f²) = ∫ f² ln(f²/‖f‖<sub>2</sub>²) dμ is bounded by (2/ρ) times the Dirichlet energy ∫ \|∇f\|² dμ.

**Problem.** Whenever a reversible Gibbs measure satisfies an LSI with uniform constant ρ &gt; 0, its Langevin or Glauber dynamics converges exponentially fast in relative entropy H(μ<sub>t</sub> ‖ μ) ≤ e<sup>−2ρt</sup> H(μ<sub>0</sub> ‖ μ) and obeys Gaussian concentration, completely independent of system dimension.

**How the definition helps.** Differentiating relative entropy H(t) = ∫ h<sub>t</sub> ln h<sub>t</sub> dμ along the Markov semigroup yields dH/dt = −4 ∫ \|∇√h<sub>t</sub>\|² dμ, so substituting the LSI with f = √h<sub>t</sub> gives dH/dt ≤ −2ρ H and exponential decay by Grönwall's lemma in two lines (our own). Proving a dimension-independent LSI constant ρ &gt; 0 for interacting lattice spin systems above T<sub>c</sub> (via Bakry–Émery curvature or Dobrushin mixing) is the deep analytical step (our own).

**Wikipedia:** [Logarithmic Sobolev inequalities](https://en.wikipedia.org/wiki/Logarithmic_Sobolev_inequalities). It says: “Unlike classical Sobolev inequalities, Gross's log-Sobolev inequality does not have any dimension-dependent constant, which makes it applicable in the infinite-dimensional limit.”

**Sources:**

- L. Gross, Logarithmic Sobolev inequalities (1975)
- A. Guionnet and B. Zegarlinski, Lectures on Logarithmic Sobolev Inequalities (2003)

### Exponential martingales reweight diffusion drifts into exact path-space laws

**Remember:** Reweighting Wiener paths by exp(∫ u·dW − (1/2)∫ \|u\|² dt) shifts drift by u, yielding exact Radon–Nikodym action ratios.

*True by definition.* Rank \#4344. MSC 82M60 (Stochastic analysis in statistical mechanics), 82C31. arXiv math.PR, cond-mat.stat-mech. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Girsanov's theorem defines a tilted path-space measure dQ/dP = exp(∫<sub>0</sub><sup>T</sup> u<sub>t</sub>·dW<sub>t</sub> − (1/2)∫<sub>0</sub><sup>T</sup> \|u<sub>t</sub>\|² dt) via the Doléans-Dade stochastic exponential martingale, under which W̃<sub>t</sub> = W<sub>t</sub> − ∫<sub>0</sub><sup>t</sup> u<sub>s</sub> ds is a standard Brownian motion.

**Problem.** Comparing two Langevin diffusions with equal noise covariance yields an explicit path-space Radon–Nikodym derivative, directly deriving Onsager–Machlup weights, fluctuation-theorem entropy production, and rare-event importance-sampling tilts.

**How the definition helps.** Because the exponential density cancels the drift difference in the stochastic integral, computing the log-ratio of forward to time-reversed driven Langevin path laws collapses directly to the Stratonovich work/heat integral along the trajectory (our own). Verifying Novikov's integrability condition so the local martingale is a true probability density is the analytic check (our own).

**Wikipedia:** [Girsanov theorem](https://en.wikipedia.org/wiki/Girsanov_theorem). It says: “In probability theory, Girsanov's theorem or the Cameron-Martin-Girsanov theorem explains how stochastic processes change under changes in measure.”

**Sources:**

- I. V. Girsanov, On transforming a certain class of stochastic processes by absolutely continuous substitution of measures (1960)

### The Donsker–Varadhan formula casts principal Markov eigenvalues as sup-inf bounds

**Remember:** Casting the Perron root as sup<sub>p</sub> inf<sub>x&gt;0</sub> ∑ p<sub>i</sub>(Ax)<sub>i</sub>/x<sub>i</sub> turns Markov large deviations into optimization.

*True by definition.* Rank \#7452. MSC 82M30 (Variational methods applied to problems in statistical mechanics), 82M60. arXiv math.PR, cond-mat.stat-mech. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a nonnegative irreducible matrix or Markov generator A, the Donsker–Varadhan variational formula characterizes its principal Perron–Frobenius eigenvalue r as r = sup<sub>p</sub> inf<sub>x&gt;0</sub> ∑<sub>i</sub> p<sub>i</sub> (Ax)<sub>i</sub> / x<sub>i</sub> over probability vectors p and strictly positive test vectors x.

**Problem.** The scaled cumulant generating function (principal tilted eigenvalue) and occupation-measure large-deviation rate function of a Markov process are exact Legendre duals determined by a single saddle-point variational principle.

**How the definition helps.** Testing against the positive right Perron eigenvector u makes (Au)<sub>i</sub>/u<sub>i</sub> = r identically for every i, giving the upper bound immediately, while testing against the left eigenvector achieves equality for every x &gt; 0 (our own). Extending the finite-matrix formula to infinite-dimensional diffusions requires careful domain and tightness estimates (our own).

**Wikipedia:** [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “In matrix theory, the Perron–Frobenius theorem, proved in its first part by Oskar Perron (1907) and extended by Georg Frobenius (1912), asserts that a real square matrix with positive entries has a unique eigenvalue of largest magnitude and that eigenvalue is real.”

**Sources:**

- M. D. Donsker and S. R. S. Varadhan, On a Variational Formula for the Principal Eigenvalue for Operators with Maximum Principle (1975)
