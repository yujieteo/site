### Dividing reversible heat by T makes entropy a state function

**Remember:** Using 1/T as an integrating factor sets dS = δQ<sub>rev</sub>/T, making entropy a state function that rises in isolation.

*True by definition.* Rank \#2010. MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph, cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Clausius entropy S is a state function whose change between equilibrium states is ΔS = ∫ δQ<sub>rev</sub>/T along any reversible path connecting them, where T is absolute temperature and δQ<sub>rev</sub> is infinitesimal reversible heat.

**Problem.** Around every closed reversible cycle ∮ δQ<sub>rev</sub>/T = 0, and for any spontaneous process in an isolated system the final entropy satisfies S₂ ≥ S₁, independent of the irreversible path taken.

**How the definition helps.** Dividing path-dependent heat δQ<sub>rev</sub> by T turns it into an exact differential dS, so entropy changes depend only on endpoints and can be computed along any convenient reversible path. The second law (Clausius's inequality) guarantees that ∮ δQ<sub>rev</sub>/T = 0 for reversible cycles and that internal entropy production S₂ − S₁ is nonnegative in isolation.

**Wikipedia:** [Entropy (classical thermodynamics)](https://en.wikipedia.org/wiki/Entropy_%28classical_thermodynamics%29). It says: “A state function S, called entropy, may be defined which satisfies dS = δQ/T.”

**Sources:**

- R. Clausius, Ueber verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie (1865)
- H. B. Callen, Thermodynamics and an Introduction to Thermostatistics (1985)

### Kelvin's temperature scale makes Carnot efficiency universal

**Remember:** Setting T₁/T₂ = Q₁/Q₂ from reversible-engine heats makes Carnot efficiency 1 − T<sub>C</sub>/T<sub>H</sub> substance-independent.

*True by definition.* Rank \#1379. MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Kelvin’s thermodynamic temperature is defined by reversible engines: if one takes heat Q₁ from a reservoir and gives heat Q₂ to another, then T₁/T₂ = Q₁/Q₂. One reference point fixes the unit.

**Problem.** This temperature does not depend on any particular substance. Every reversible engine between two reservoirs has efficiency 1 − T(cold)/T(hot).

**How the definition helps.** The efficiency is 1 − Q(cold)/Q(hot), and the definition sets this ratio equal to T(cold)/T(hot). Carnot’s theorem, that all reversible engines between the same reservoirs have the same efficiency, makes the ratio depend only on the reservoirs. So the scale is well defined and uses no particular substance.

**Wikipedia:** [Thermodynamic temperature](https://en.wikipedia.org/wiki/Thermodynamic_temperature). It says: “it is this definition of the thermodynamic temperature that enables us to represent the Carnot efficiency in terms of T(H) and T(C)”

**Sources:**

- [Thomson, W. (Lord Kelvin) (1848). On an absolute thermometric scale founded on Carnot's theory of the motive power of heat. Philosophical Magazine, October 1848.](https://zapatopi.net/kelvin/papers/on_an_absolute_thermometric_scale.html)

### The zeroth law makes temperature well defined

**Remember:** Thermal equilibrium is an equivalence relation by the zeroth law, so temperature is simply its equivalence class.

*True by definition.* Rank \#1820. MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Thermal equilibrium is an equivalence relation on equilibrium states: reflexive, symmetric, and transitive by the zeroth law. The temperature of a state is its equivalence class, the set of all states in equilibrium with it.

**Problem.** There is a quantity, temperature, that is equal for two systems exactly when they are in thermal equilibrium.

**How the definition helps.** Two states lie in the same class exactly when they are in equilibrium, so any label for the classes is such a quantity. A thermometer reads the class of the system it touches. The law gives no order of hotness and no numerical scale.

**Wikipedia:** [Zeroth law of thermodynamics](https://en.wikipedia.org/wiki/Zeroth_law_of_thermodynamics). It says: “It makes the relation of thermal equilibrium between systems an equivalence relation, which can represent equality of some quantity associated with each system.”

**Sources:**

- [Carathéodory, C. (1909). Untersuchungen über die Grundlagen der Thermodynamik. Mathematische Annalen 67, 355–386.](https://doi.org/10.1007/BF01450409)

### Enthalpy gives heat at constant pressure

**Remember:** Enthalpy H = U + PV folds expansion work into energy, making constant-pressure heat equal ΔH.

*True by definition.* Rank \#1656. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Enthalpy H = U + PV is internal energy U plus pressure P times volume V.

**Problem.** Consider a closed system whose only work is expansion against a constant pressure equal to the system pressure. The heat supplied equals its enthalpy increase when bulk kinetic and potential energies stay fixed.

**How the definition helps.** At constant pressure the expansion work is PΔV, which is exactly the change in PV. The first law, Q = ΔU + PΔV, then gives Q = ΔH.

**Wikipedia:** [Enthalpy](https://en.wikipedia.org/wiki/Enthalpy). It says: “at constant pressure the enthalpy change equals the energy exchanged with the environment by heat.”

**Sources:** none listed.

### Thermal diffusivity α reduces heat conduction to one parameter

**Remember:** Combining conductivity, density, and specific heat into α = k/(ρc<sub>p</sub>) reduces conduction to ∂<sub>t</sub> T = α∇²T.

*Makes the theorem clean to state or prove.* Rank \#1495. MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Thermal diffusivity is α = k/(ρc<sub>p</sub>), the ratio of thermal conductivity k to volumetric heat capacity ρc<sub>p</sub>.

**Problem.** In any homogeneous isotropic solid with constant properties and no internal heat sources, temperature evolves by the single-parameter heat equation ∂<sub>t</sub> T = α∇²T, with characteristic diffusion distance √(αt).

**How the definition helps.** Combining Fourier's law q = −k∇T with energy balance ρc<sub>p</sub> ∂<sub>t</sub> T = −∇·q puts k, ρ, and c<sub>p</sub> solely into the ratio α = k/(ρc<sub>p</sub>). Every uniform material therefore shares the same dimensionless diffusion law once time is scaled by L²/α.

**Wikipedia:** [Thermal diffusivity](https://en.wikipedia.org/wiki/Thermal_diffusivity). It says: “Thermal diffusivity is a positive coefficient in the heat equation: ∂T/∂t = α∇²T.”

**Sources:**

- H. S. Carslaw and J. C. Jaeger, Conduction of Heat in Solids (1959)

### Ideal blackbodies force emissivity to equal absorptivity

**Remember:** Defining a blackbody as a perfect absorber (α\_λ = 1) forces ε\_λ = α\_λ for every body in radiative equilibrium.

*True by definition.* Rank \#3177. MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A blackbody is an idealized body that absorbs all incident electromagnetic radiation at every wavelength and angle (absorptivity α\_λ = 1). A real body's spectral emissivity ε\_λ is its emitted power divided by that of a blackbody at the same temperature.

**Problem.** For any body in thermal and radiative equilibrium at temperature T, Kirchhoff's law states that spectral emissivity equals spectral absorptivity at every wavelength: ε\_λ = α\_λ ≤ 1.

**How the definition helps.** Placing the body inside an isothermal blackbody cavity exposes it to the universal equilibrium flux E<sub>bλ</sub>(T). Because it absorbs α\_λ E<sub>bλ</sub> and emits ε\_λ E<sub>bλ</sub> with zero net transfer at every wavelength by the second law, ε\_λ must equal α\_λ, capping thermal emission at the blackbody maximum.

**Wikipedia:** [Kirchhoff's law of thermal radiation](https://en.wikipedia.org/wiki/Kirchhoff%27s_law_of_thermal_radiation). It says: “In the second system, therefore, at each frequency, the walls must absorb and emit energy in such a way as to maintain the black body distribution. Hence absorptivity and emissivity must be equal.”

**Sources:**

- G. Kirchhoff, Ueber das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht (1860)

### Thermal resistances add in series

**Remember:** Defining thermal resistance as ΔT/Q̇ makes steady series layers add like electrical resistors.

*True by definition.* Rank \#4132. MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A layer’s thermal resistance is its temperature drop divided by the heat flow rate through it, for nonzero steady flow. It is the analogue of voltage over current for an electrical resistor. For a uniform flat layer of thickness L, area A and constant conductivity k, it is L/(kA), a value also used at zero flow.

**Problem.** In steady one-dimensional conduction with no internal heat sources, the total resistance of layers in series equals the sum of their resistances. Perfect contact introduces no extra resistance.

**How the definition helps.** In steady flow without sources the same heat flow crosses every layer, so the temperature drops add, and dividing by the common flow adds the resistances. Fourier’s law gives each layer’s resistance L/(kA).

**Wikipedia:** [Thermal conductance and resistance](https://en.wikipedia.org/wiki/Thermal_conductance_and_resistance). It says: “When resistances are in series, the total resistance is the sum of the resistances:”

**Sources:** none listed.

### Heat capacity ratio γ turns ideal adiabats into PV<sup>γ</sup> = const

**Remember:** Defining γ = C<sub>P</sub>/C<sub>V</sub> collapses reversible ideal-gas adiabats to the single power law PV<sup>γ</sup> = const.

*Makes the theorem clean to state or prove.* Rank \#4516. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The heat capacity ratio (adiabatic index) of a gas is γ = C<sub>P</sub>/C<sub>V</sub>, the ratio of its constant-pressure heat capacity C<sub>P</sub> to its constant-volume heat capacity C<sub>V</sub>.

**Problem.** For a calorically perfect ideal gas undergoing a reversible adiabatic process, PV<sup>γ</sup> remains constant, and small isentropic sound waves travel at speed √(γP/ρ).

**How the definition helps.** Using Mayer's relation C<sub>P</sub> − C<sub>V</sub> = nR together with γ = C<sub>P</sub>/C<sub>V</sub> expresses C<sub>V</sub>/nR = 1/(γ − 1), so the adiabatic balance C<sub>V</sub> dT + P dV = 0 integrates directly to d(ln P) + γ d(ln V) = 0. Differentiating PV<sup>γ</sup> = const at constant entropy immediately gives the bulk modulus γP and sound speed √(γP/ρ).

**Wikipedia:** [Heat capacity ratio](https://en.wikipedia.org/wiki/Heat_capacity_ratio). It says: “The heat capacity ratio is important for its applications in thermodynamical reversible processes, especially involving ideal gases; the speed of sound depends on this factor.”

**Sources:**

- E. Fermi, Thermodynamics (1937)

### Small Biot number collapses spatial heat conduction to an ODE

**Remember:** Biot number Bi = hL/k ratios internal to surface resistance; Bi ≪ 1 makes interior temperature uniform.

*Makes the theorem clean to state or prove.* Rank \#5312. MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Biot number Bi = hL/k is the ratio of internal conductive resistance L/k to external convective resistance 1/h for a body of characteristic length L, conductivity k, and surface heat-transfer coefficient h.

**Problem.** When Bi ≪ 1 in transient convective cooling or heating, spatial temperature gradients inside the body are negligible and temperature decays exponentially by Newton's lumped-capacitance ODE.

**How the definition helps.** Balancing interior flux kΔT<sub>in</sub>/L against surface flux hΔT<sub>surf</sub> shows ΔT<sub>in</sub>/ΔT<sub>surf</sub> \~ Bi. Thus small Bi guarantees the interior stays nearly isothermal while the surface controls heat loss, eliminating spatial derivatives from the heat equation.

**Wikipedia:** [Biot number](https://en.wikipedia.org/wiki/Biot_number). It says: “In general, problems involving small Biot numbers (much smaller than 1) are analytically simple, as a result of nearly uniform temperature fields inside the body.”

**Sources:**

- F. P. Incropera and D. P. DeWitt, Fundamentals of Heat and Mass Transfer (2002)

### Gibbs energy tracks total entropy at fixed T and P

**Remember:** Gibbs energy G = U + PV − TS turns total entropy increase at fixed T and P into ΔG ≤ 0.

*True by definition.* Rank \#1912. MSC 80A10 (Classical and relativistic thermodynamics). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Gibbs energy G = U + PV − TS is defined for a closed system at the same temperature T and pressure P as its surroundings. Here U is internal energy, V volume and S entropy.

**Problem.** Suppose the system exchanges heat with one reservoir at T and does only expansion work against the fixed external pressure P. Gibbs energy cannot increase in a spontaneous change between two states at this T and P.

**How the definition helps.** The reservoir loses the heat ΔU + PΔV that the system gains, so the total entropy change is ΔS − (ΔU + PΔV)/T = −ΔG/T. The second law, that total entropy never decreases, then gives ΔG ≤ 0.

**Wikipedia:** [Gibbs free energy](https://en.wikipedia.org/wiki/Gibbs_free_energy). It says: “The equation can be also seen from the perspective of the system taken together with its surroundings”

**Sources:** none listed.

### Helmholtz energy bounds isothermal work

**Remember:** Helmholtz energy F = U − TS subtracts bath-heat entropy TΔS, capping isothermal delivered work at −ΔF.

*True by definition.* Rank \#2300. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Helmholtz energy F = U − TS is internal energy U minus temperature T times entropy S. Here it is taken at equilibrium states of a closed system that exchanges heat with one bath at T. The term TS reflects the bound TΔS that the second law puts on heat drawn from the bath.

**Problem.** Between equilibrium states of a closed system in one heat bath at fixed temperature, delivered work is at most −ΔF. A reversible path, when available under the same constraints, achieves the bound.

**How the definition helps.** Energy conservation gives delivered work Q − ΔU, where Q is heat input, and the second law for system and bath gives Q ≤ TΔS. So the work is at most TΔS − ΔU = −ΔF, with equality on a reversible path.

**Wikipedia:** [Helmholtz free energy](https://en.wikipedia.org/wiki/Helmholtz_free_energy). It says: “the total amount of work that can be extracted in an isothermal process is limited by the free-energy decrease”

**Sources:** none listed.

### Thermodynamic potentials yield Maxwell relations

**Remember:** Legendre-transforming energy into natural variables turns equality of mixed partials into Maxwell relations.

*True by definition.* Rank \#1733. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A thermodynamic potential of a simple compressible system of fixed composition is an energy function whose first derivatives in its own variables are measurable. For example, internal energy U(S,V) has derivatives T and −P, and F = U − TS has dF = −S dT − P dV. Enthalpy H = U + PV and Gibbs energy G = H − TS do the same for the pairs (S,P) and (T,P).

**Problem.** If a potential has continuous second derivatives in its own variables, it gives one Maxwell relation between measurable derivatives. For F(T,V), this says that (∂S/∂V) at fixed T equals (∂P/∂T) at fixed V.

**How the definition helps.** Mixed second partial derivatives agree, and for a potential they are derivatives of two measurable quantities. For F, the mixed derivative ∂²F/∂V∂T is −(∂S/∂V) one way and −(∂P/∂T) the other.

**Wikipedia:** [Maxwell relations](https://en.wikipedia.org/wiki/Maxwell_relations). It says: “the order of differentiation of an analytic function of two variables is irrelevant”

**Sources:** none listed.

### Energy homogeneity turns Euler's theorem into Gibbs–Duhem

**Remember:** Degree-one scaling of U(S,V,N) lets Euler's theorem force S dT − V dP + ∑ Nᵢ dμᵢ = 0.

*True by definition.* Rank \#3285. MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Internal energy U(S,V,N) is homogeneous of degree one if scaling the whole system scales its energy by the same factor. In symbols, U(λS,λV,λN) = λU(S,V,N) for every λ &gt; 0 and every admissible state. Here S is entropy, V volume and N the vector of particle numbers.

**Problem.** For a homogeneous equilibrium system with twice differentiable internal energy, the intensive variables satisfy S dT − V dP + ∑ᵢ Nᵢ dμᵢ = 0. Temperature T, pressure P and chemical potentials μᵢ therefore cannot all vary independently.

**How the definition helps.** Euler’s theorem turns homogeneity into U = TS − PV + ∑ᵢ μᵢNᵢ. Subtracting dU = T dS − P dV + ∑ᵢ μᵢ dNᵢ from its differential leaves S dT − V dP + ∑ᵢ Nᵢ dμᵢ = 0.

**Wikipedia:** [Gibbs–Duhem equation](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Duhem_equation). It says: “The Gibbs−Duhem equation applies to homogeneous thermodynamic systems. It does not apply to inhomogeneous systems such as small thermodynamic systems”

**Sources:** none listed.

### Matching molar Gibbs energies gives coexistence slopes

**Remember:** Equating molar Gibbs energies g₁ = g₂ along a phase curve yields Clausius–Clapeyron dP/dT = Δs/Δv at once.

*True by definition.* Rank \#2736. MSC 80A22 (Stefan problems, phase changes, etc.), 74A15. arXiv cond-mat.stat-mech, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The molar Gibbs energy of a pure substance is g = u + Pv − Ts, with energy u, volume v and entropy s per mole. As a function of temperature T and pressure P it satisfies dg = v dP − s dT. Two phases coexist when their molar Gibbs energies are equal.

**Problem.** Suppose two phases coexist along a smooth pressure curve P(T). Wherever their molar volumes differ, its slope is Δs/Δv, with both differences taken in the same phase order.

**How the definition helps.** Equal Gibbs energies change at the same rate along the curve, so v₁ dP − s₁ dT = v₂ dP − s₂ dT. Rearranging gives Δv dP = Δs dT.

**Wikipedia:** [Clausius–Clapeyron relation](https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation). It says: “Their chemical potentials are related by μα = μβ.”

**Sources:** none listed.

### Grand potential gives bulk pressure directly

**Remember:** Subtracting TS + μN from internal energy leaves Ω = U − TS − μN = −PV for any homogeneous bulk system.

*True by definition.* Rank \#3914. MSC 80A10 (Classical and relativistic thermodynamics). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For one species in equilibrium, the grand potential is Ω = U − TS − μN. Here U is internal energy, T temperature, S entropy, μ chemical potential and N particle number.

**Problem.** Suppose internal energy U is differentiable and scales linearly when entropy, volume and particle number all scale together. For this homogeneous bulk system, Ω = −PV, where P is pressure.

**How the definition helps.** Euler’s theorem for functions that scale linearly gives U = TS − PV + μN, and subtracting TS and μN leaves −PV. The scaling assumption ignores surface and other finite-size effects.

**nLab:** [Legendre transformation](https://ncatlab.org/nlab/show/Legendre+transformation). It says: “Some of the standard choices are enthalpy H, Helmholtz free energy F, Gibbs free energy G, internal energy U, etc.”

**Wikipedia:** [Grand potential](https://en.wikipedia.org/wiki/Grand_potential). It says: “all extensive quantities (particle number, energy, entropy, potentials, ...) must grow linearly with volume”

**Sources:** none listed.

### Equilibrium constant turns chemical balance algebraic

**Remember:** Packaging standard Gibbs energy into K = exp(−ΔG°/RT) turns chemical equilibrium into ∏ aᵢ<sup>νᵢ</sup> = K.

*True by definition.* Rank \#2513. MSC 80A50 (Chemistry (general) in thermodynamics and heat transfer), 80A10. arXiv physics.chem-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a reaction with stoichiometric coefficients νᵢ and standard Gibbs energy change ΔG°(T), the equilibrium constant is K(T) = exp(−ΔG°/(RT)), matching the reaction quotient Q = ∏ᵢ aᵢ<sup>νᵢ</sup> at equilibrium.

**Problem.** At fixed temperature and pressure, equilibrium composition depends only on the single number K(T) via ∏ᵢ aᵢ<sup>νᵢ</sup> = K(T), independent of initial amounts, and its temperature slope obeys the van 't Hoff equation d(ln K)/dT = ΔH°/(RT²).

**How the definition helps.** Substituting μᵢ = μᵢ° + RT ln aᵢ into the equilibrium condition ∑ᵢ νᵢ μᵢ = 0 yields ΔG° + RT ln(∏ᵢ aᵢ<sup>νᵢ</sup>) = 0, so exponentiating gives ∏ᵢ aᵢ<sup>νᵢ</sup> = K immediately. Differentiating ln K = −ΔG°/(RT) via Gibbs–Helmholtz yields the van 't Hoff relation in one step.

**Wikipedia:** [Equilibrium constant](https://en.wikipedia.org/wiki/Equilibrium_constant). It says: “For a given set of reaction conditions, the equilibrium constant is independent of the initial analytical concentrations of the reactant and product species in the mixture.”

**Sources:**

- J. H. van 't Hoff, Études de dynamique chimique (1884)

### Bit reset costs at least kT ln 2 of heat

**Remember:** A logical reset maps two equally likely states to one, exporting entropy k ln 2 as at least kT ln 2 heat.

*Rules out counterexamples.* Rank \#5057. MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A perfect reset sends both values of a bit to one fixed value. When the two values are equally likely, it removes entropy k ln 2, where k is Boltzmann’s constant. We assume the values have equal internal entropy, kept by the final state, and no correlations with other systems.

**Problem.** Let the controller return to its initial state, with a single bath at absolute temperature T taking up all exported entropy. A perfect reset of the bit sends at least kT ln 2 of heat to the bath.

**How the definition helps.** The second law makes the bath gain at least the entropy k ln 2 that the memory loses. Heat Q into a bath at temperature T carries entropy Q/T, so Q ≥ kT ln 2. Requiring the bath to take all exported entropy excludes a reversible swap into a blank bit, which would keep the information instead.

**Wikipedia:** [Landauer's principle](https://en.wikipedia.org/wiki/Landauer%27s_principle). It says: “erasure resets a memory that may be in either of two distinguishable physical states into a fixed state”

**Sources:**

- [Rolf Landauer, Irreversibility and Heat Generation in the Computing Process](https://doi.org/10.1147/rd.53.0183)

### Extent of reaction ξ reduces coupled species changes to one variable

**Remember:** Setting dnᵢ = νᵢ dξ puts all stoichiometric mole changes on one coordinate, making equilibrium simply ∂G/∂ξ = 0.

*Makes the theorem clean to state or prove.* Rank \#5477. MSC 80A30 (Chemical kinetics in thermodynamics and heat transfer), 80A50. arXiv physics.chem-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The extent of reaction ξ (De Donder) is a single progress variable such that every species' mole number changes by dnᵢ = νᵢ dξ, where νᵢ is its signed stoichiometric coefficient.

**Problem.** In a closed system at fixed temperature and pressure undergoing one reaction, the reaction Gibbs energy is the scalar derivative (∂G/∂ξ)<sub>T,P</sub> = ∑ᵢ νᵢ μᵢ, which vanishes at chemical equilibrium and has opposite sign to spontaneous progress dξ.

**How the definition helps.** Because stoichiometry constrains all dnᵢ to move along the single ray ν dξ, the multi-species differential dG = ∑ᵢ μᵢ dnᵢ collapses to (∑ᵢ νᵢ μᵢ) dξ. Chemical spontaneity ΔG ≤ 0 then reduces to a one-dimensional downhill condition along ξ.

**Wikipedia:** [Extent of reaction](https://en.wikipedia.org/wiki/Extent_of_reaction). It says: “The relation between the change in Gibbs reaction energy and Gibbs energy can be defined as the slope of the Gibbs energy plotted against the extent of reaction at constant pressure and temperature.”

**Sources:**

- T. De Donder, Leçons de thermodynamique et de chimie-physique (1920)

### Critical-point reduced variables eliminate substance constants

**Remember:** Scaling P, V, and T by critical values collapses two-parameter equations of state into one universal law.

*Makes the theorem clean to state or prove.* Rank \#5058. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The reduced pressure, volume, and temperature of a fluid are P<sub>r</sub> = P/P<sub>c</sub>, V<sub>r</sub> = V/V<sub>c</sub>, and T<sub>r</sub> = T/T<sub>c</sub>, obtained by dividing each state variable by its value at the liquid–vapor critical point.

**Problem.** Every fluid obeying a two-parameter equation of state such as van der Waals satisfies the exact same dimensionless reduced equation with no substance-specific constants, including a universal critical compressibility factor Z<sub>c</sub> = 3/8.

**How the definition helps.** At the critical isotherm inflection point (∂P/∂V = ∂²P/∂V² = 0), the two substance parameters express algebraically in terms of (P<sub>c</sub>, V<sub>c</sub>, T<sub>c</sub>). Substituting reduced variables cancels both constants identically, yielding van der Waals's theorem of corresponding states.

**Wikipedia:** [Theorem of corresponding states](https://en.wikipedia.org/wiki/Theorem_of_corresponding_states). It says: “Material constants that vary for each type of material are eliminated, in a recast reduced form of a constitutive equation. The reduced variables are defined in terms of critical variables.”

**Sources:**

- J. D. van der Waals, Over de Continuïteit van den Gas- en Vloeistoftoestand (1873)
- E. A. Guggenheim, The Principle of Corresponding States, J. Chem. Phys. 13 (1945), 253–261

### Perfect crystals exclude residual entropy in the third law

**Remember:** Requiring a unique nondegenerate ground state forces equilibrium entropy to k ln 1 = 0 as T → 0.

*Rules out counterexamples.* Rank \#3915. MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A perfect crystal, for the third law, is an ordered, defect-free lattice with a nondegenerate ground state, meaning exactly one quantum state has the lowest energy.

**Problem.** For a pure perfect crystal in equilibrium with a gap to excitations, entropy tends to zero as temperature approaches zero. Glasses and crystals with frozen disorder keep residual entropy when several configurations keep nonzero limiting probabilities.

**How the definition helps.** A perfect crystal has one ground state, so with a gap to excitations its equilibrium occupation concentrates there as temperature falls. Its entropy therefore tends to k ln 1 = 0, with k Boltzmann’s constant. Frozen disorder keeps several configurations with nonzero probability, as in Pauling’s count of hydrogen arrangements in ice.

**Wikipedia:** [Third law of thermodynamics](https://en.wikipedia.org/wiki/Third_law_of_thermodynamics). It says: “Some crystals form defects which cause a residual entropy. This residual entropy disappears when the kinetic barriers to transitioning to one ground state are overcome.”

**Sources:**

- [L. Pauling, The Structure and Entropy of Ice and of Other Crystals with Some Randomness of Atomic Arrangement, Journal of the American Chemical Society 57 (1935), 2680–2684](https://doi.org/10.1021/ja01315a102)

### Activity preserves ideal-solution laws for non-ideal mixtures

**Remember:** Effective concentration aᵢ with μᵢ = μᵢ° + RT ln aᵢ keeps ideal chemical-potential laws exact in real mixtures.

*True by definition.* Rank \#4651. MSC 80A50 (Chemistry (general) in thermodynamics and heat transfer), 80A10. arXiv physics.chem-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The thermodynamic activity aᵢ of species i in a mixture is the dimensionless effective concentration defined by μᵢ = μᵢ° + RT ln aᵢ relative to a chosen standard state μᵢ° (with fugacity playing the same role as effective pressure for real gases).

**Problem.** Every formula derived from the logarithmic ideal chemical potential—including the mass-action equilibrium law and phase-partition relations—holds exactly for non-ideal mixtures when concentrations are replaced by activities.

**How the definition helps.** All molecular interaction effects are absorbed into the dimensionless activity aᵢ (or activity coefficient γᵢ = aᵢ/xᵢ) by definition. Because μᵢ keeps the exact functional form μᵢ° + RT ln aᵢ, minimizing Gibbs energy reproduces every ideal-mixture algebraic relation verbatim.

**Wikipedia:** [Thermodynamic activity](https://en.wikipedia.org/wiki/Thermodynamic_activity). It says: “In thermodynamics, activity (symbol a) is a measure of the "effective concentration" of a species in a mixture, in the sense that the species' chemical potential depends on the activity of a real solution in the same way that it would depend on concentration for an ideal solution.”

**Sources:**

- G. N. Lewis, Outlines of a New System of Thermodynamic Chemistry, Proc. Am. Acad. Arts Sci. 43 (1907), 259–293

### Coldness β = 1/(kT) orders negative temperatures above infinity

**Remember:** Using β = (1/k)∂S/∂E orders hotness smoothly across β = 0, placing negative T above all positive T.

*Makes the theorem clean to state or prove.* Rank \#4652. MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Coldness β = (1/k)∂S/∂E is the entropy a system gains per unit of energy it absorbs, with volume, particle numbers and other external parameters fixed. Here S is entropy, E energy and k Boltzmann’s constant, and β = 1/(kT) wherever temperature T is finite and nonzero.

**Problem.** Take two systems in internal equilibrium with unequal β, coupled weakly so that their entropies add, exchanging only heat. The entropy-increasing heat transfer goes from the smaller β to the larger β, so a negative-temperature system is hotter than every positive-temperature system.

**How the definition helps.** Moving energy dE from system 1 to system 2 changes total entropy by k(β₂ − β₁)dE, which is positive exactly when β₂ &gt; β₁. Every negative β lies below every positive β, with β = 0 at infinite temperature, so there is no jump from +∞ to −∞.

**Wikipedia:** [Negative temperature](https://en.wikipedia.org/wiki/Negative_temperature). It says: “Because it avoids the abrupt jump from +∞ to −∞, β is considered more natural than T.”

**Sources:**

- [N. F. Ramsey, Thermodynamics and Statistical Mechanics at Negative Absolute Temperatures, Physical Review 103 (1956), 20–28](https://doi.org/10.1103/PhysRev.103.20)
- [E. M. Purcell and R. V. Pound, A nuclear spin system at negative temperature, Physical Review 81 (1951), 279–280](https://doi.org/10.1103/PhysRev.81.279)

### Partial molar derivatives make mixture properties additive

**Remember:** Partial molar X̄ᵢ = (∂X/∂nᵢ)<sub>T,P</sub> lets Euler's theorem decompose any extensive mixture property as X = ∑ nᵢ X̄ᵢ.

*True by definition.* Rank \#5917. MSC 80A50 (Chemistry (general) in thermodynamics and heat transfer), 80A10. arXiv physics.chem-ph, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For any extensive property X(T, P, n₁,..., n<sub>k</sub>) of a mixture, the partial molar property of species i is X̄ᵢ = (∂X/∂nᵢ) at constant temperature T, pressure P, and all other mole numbers n<sub>j</sub>.

**Problem.** Even in strongly non-ideal solutions where pure-component properties do not add, every extensive property equals the exact linear sum X = ∑ᵢ nᵢ X̄ᵢ, and changes at fixed T and P satisfy ∑ᵢ nᵢ dX̄ᵢ = 0.

**How the definition helps.** At fixed T and P, any extensive property X is homogeneous of degree one in the mole numbers (n₁,..., n<sub>k</sub>), so Euler's theorem directly gives X = ∑ᵢ nᵢ X̄ᵢ. Subtracting dX = ∑ᵢ X̄ᵢ dnᵢ from the differential of that sum yields the general Gibbs–Duhem identity ∑ᵢ nᵢ dX̄ᵢ = 0.

**Wikipedia:** [Partial molar property](https://en.wikipedia.org/wiki/Partial_molar_property). It says: “It is the partial derivative of the extensive property with respect to the amount (expressed in number of moles) of the component of interest. Every extensive property of a mixture has a corresponding partial molar property.”

**Sources:**

- G. N. Lewis and M. Randall, Thermodynamics and the Free Energy of Chemical Substances (1923)

### Reduced Gibbs energy G/T reveals enthalpy

**Remember:** Dividing Gibbs energy by T makes ∂(G/T)/∂T = −H/T², canceling entropy cleanly in Gibbs–Helmholtz.

*True by definition.* Rank \#6408. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Reduced Gibbs energy is G/T, the Gibbs energy divided by positive absolute temperature T. Since G = H − TS, with enthalpy H and entropy S, it equals H/T − S.

**Problem.** At fixed pressure and composition, the temperature derivative of G/T is −H/T² in a smooth equilibrium phase.

**How the definition helps.** By the quotient rule, d(G/T)/dT = (T dG/dT − G)/T², and dG/dT = −S at fixed pressure and composition. The numerator is −TS − G = −H, so the entropy terms cancel and the derivative is −H/T².

**Wikipedia:** [Gibbs–Helmholtz equation](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Helmholtz_equation). It says: “The Gibbs–Helmholtz equation can be derived by this second master equation”

**Sources:** none listed.

### Area weighting makes radiative view factors reciprocal

**Remember:** Weighting diffuse view factor F₁→₂ by emitting area A₁ yields a symmetric integral, forcing A₁F₁→₂ = A₂F₂→₁.

*True by definition.* Rank \#7843. MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The view factor from surface 1 to surface 2 is the fraction of the power emitted by surface 1 that reaches surface 2 directly. Surface 1 emits diffusely: equally per unit area, with cosine-law intensity, into transparent space.

**Problem.** For two diffusely emitting surfaces, each view factor times its emitting area is unchanged when the surfaces swap roles.

**How the definition helps.** The view factor times the emitting area is a double integral of cos θ₁ cos θ₂/(πr²) over mutually visible point pairs. Here r is the distance between the points, and θ₁, θ₂ are the angles from the surface normals to the line joining them. This kernel is symmetric in the two points, so swapping the surfaces leaves area times view factor unchanged. The physical step derives the kernel from diffuse emission and straight rays.

**Wikipedia:** [View factor](https://en.wikipedia.org/wiki/View_factor). It says: “Aᵢ Fᵢ→ⱼ = Aⱼ Fⱼ→ᵢ”

**Sources:** none listed.

### Radiosity linearizes diffuse enclosure radiation

**Remember:** Lumping emitted and reflected flux into radiosity J turns diffuse enclosure radiation into an N×N linear system.

*Makes the theorem clean to state or prove.* Rank \#7844. MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Radiosity is all radiant power leaving a surface per unit area, emitted plus reflected. A diffuse surface sends out radiation equally bright in every direction, whatever direction the incoming radiation came from.

**Problem.** Consider an enclosure of opaque surfaces at known temperatures in a transparent medium, each emitting and reflecting diffusely with wavelength-independent properties and uniform radiosity. Then the unknown radiosities satisfy a linear system.

**How the definition helps.** Diffuse surfaces send out radiosity equally in every direction, so each surface receives a sum of radiosities weighted by view factors. A view factor is the fraction of power leaving one surface that reaches another. Each radiosity is the surface’s emission plus a fixed fraction of that sum, so each equation is linear.

**Wikipedia:** [Radiosity (radiometry)](https://en.wikipedia.org/wiki/Radiosity_%28radiometry%29). It says: “this summation for each surface will generate N linear equations with N unknown radiosities”

**Sources:** none listed.

### Small Stefan number reduces melting to a quasi-steady problem

**Remember:** Stefan number Ste = c<sub>p</sub>ΔT/L ratios sensible to latent heat; Ste ≪ 1 makes melting temperature quasi-steady.

*Makes the theorem clean to state or prove.* Rank \#7845. MSC 80A22 (Stefan problems, phase changes, etc.). arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Stefan number Ste = c<sub>p</sub> ΔT / L is the dimensionless ratio of sensible heat c<sub>p</sub> ΔT across a phase to the latent heat of fusion L.

**Problem.** When Ste ≪ 1 in a melting or freezing Stefan problem, heat storage in the bulk phase is negligible on the front-motion timescale, so the temperature satisfies Laplace's equation at each instant and front speed follows directly from steady flux.

**How the definition helps.** Scaling time by the melting front timescale puts Ste in front of ∂<sub>t</sub> T in the heat equation while leaving the Stefan flux jump O(1). Setting Ste → 0 drops ∂<sub>t</sub> T, turning the coupled parabolic free-boundary PDE into a sequence of elliptic problems.

**Wikipedia:** [Stefan number](https://en.wikipedia.org/wiki/Stefan_number). It says: “The Stefan number (St or Ste) is defined as the ratio of sensible heat to latent heat. ... It is a dimensionless parameter that is useful in analyzing a Stefan problem.”

**Sources:**

- J. Stefan, Über die Theorie der Eisbildung, insbesondere über die Eisbildung im Polarmeere (1891)
- L. I. Rubinstein, The Stefan Problem (1971)

### Logarithmic mean temperature difference gives exchanger heat flow

**Remember:** The log mean (a − b)/ln(a/b) averages exponential temperature gaps, turning exchanger flow into UA times LMTD.

*Makes the theorem clean to state or prove.* Rank \#8807. MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The logarithmic mean of the positive end temperature gaps a and b of a heat exchanger is (a − b)/ln(a/b), or a when a = b. It is the exact average of a gap that changes exponentially along the exchanger.

**Problem.** Take steady parallel flow or counterflow, with no heat loss or conduction along the streams and constant transfer coefficient and stream heat capacity rates. Then the heat transfer rate equals the coefficient times the exchange area times the logarithmic mean.

**How the definition helps.** The stream energy balances make the gap change exponentially with exchanged area, and the heat rate is the coefficient times the integral of the gap over area. The logarithmic mean is exactly the area average of that exponential, with equal gaps as the limit.

**Wikipedia:** [Logarithmic mean temperature difference](https://en.wikipedia.org/wiki/Logarithmic_mean_temperature_difference). It says: “When the two temperature differences are equal, this formula does not directly resolve, so the LMTD is conventionally taken to equal its limit value”

**Sources:** none listed.

### Thermal effusivity weights interface contact temperature

**Remember:** Effusivity e = √(kc) cancels √(πt) in half-space flux matching, setting contact T as an e-weighted mean.

*Makes the theorem clean to state or prove.* Rank \#9293. MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Thermal effusivity is e = √(kc), for conductivity k and heat capacity per unit volume c. It measures how readily a material takes in or gives out heat at its surface.

**Problem.** Consider two homogeneous half-spaces with uniform initial temperatures and constant material properties in perfect planar contact, exchanging energy only by heat conduction. Their interface temperature stays constant at the mean of their initial temperatures weighted by their respective effusivities.

**How the definition helps.** After a sudden surface temperature change ΔT, the heat equation gives a half-space the surface heat flux eΔT/√(πt) at time t. Matching the two fluxes at the interface cancels √(πt), so the contact temperature is the effusivity-weighted mean.

**Wikipedia:** [Thermal effusivity](https://en.wikipedia.org/wiki/Thermal_effusivity). It says: “the temperature at the contact surface Tₘ will be a weighted mean based on their relative effusivities.”

**Sources:** none listed.

### Laplacian eigenfunctions diagonalize the heat equation

**Remember:** Expanding temperature in Laplacian eigenfunctions turns ∂<sub>t</sub> u = αΔu into decoupled exponentials e^(−αλ<sub>n</sub> t).

*Makes the theorem clean to state or prove.* Rank \#708. MSC 80M22 (Spectral, collocation and related (meshless) methods applied to problems in thermodynamics and heat transfer), 80A19. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The eigenfunctions e<sub>n</sub> of the Laplacian on a domain Ω with homogeneous boundary conditions satisfy −Δe<sub>n</sub> = λ<sub>n</sub> e<sub>n</sub> and form an orthonormal basis for L²(Ω), generalizing Fourier's sine series on a rod.

**Problem.** Expanding initial temperature u(x,0) = ∑ c<sub>n</sub> e<sub>n</sub>(x) solves the heat equation explicitly as u(x,t) = ∑ c<sub>n</sub> e^(−αλ<sub>n</sub> t) e<sub>n</sub>(x), giving instant smoothing for t &gt; 0 and exponential decay at rate αλ₁.

**How the definition helps.** Because −Δ acts on each basis function e<sub>n</sub> simply as scalar multiplication by λ<sub>n</sub>, projecting the PDE onto e<sub>n</sub> decouples it into independent scalar ODEs c'<sub>n</sub> = −αλ<sub>n</sub> c<sub>n</sub>. Rapid decay of high-λ<sub>n</sub> modes immediately yields both smoothing and long-time asymptotics.

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “The idea is that the operator u<sub>xx</sub> with the zero boundary conditions can be represented in terms of its eigenfunctions. This leads naturally to one of the basic ideas of the spectral theory of linear self-adjoint operators.”

**Sources:**

- J. Fourier, Théorie analytique de la chaleur (1822)

### Upwind face enthalpy keeps convective heat matrices diagonally dominant

**Remember:** Evaluating convected face temperature upstream guarantees positive weights and no wiggles at any Péclet number.

*Rules out counterexamples.* Rank \#8808. MSC 80M12 (Finite volume methods applied to problems in thermodynamics and heat transfer), 80A19, 65M08. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a finite-volume discretization of steady convective-diffusive heat transfer, the upwind differencing scheme sets the advected enthalpy at each cell face equal to the value in the cell immediately upstream of the local flow direction.

**Problem.** Whereas central differencing loses positivity and oscillates whenever the cell Péclet number satisfies \|Pe\| &gt; 2, upwind differencing produces a diagonally dominant matrix with strictly positive neighbor coefficients and bounded, wiggle-free temperatures at arbitrarily large Pe.

**How the definition helps.** Biasing the convective flux upstream makes every off-diagonal matrix entry non-negative regardless of flow speed, so each cell temperature is a convex combination of its neighbors plus heat sources. Accuracy is traded down to first order through numerical diffusion, motivating higher-order limited schemes.

**Wikipedia:** [Upwind differencing scheme for convection](https://en.wikipedia.org/wiki/Upwind_differencing_scheme_for_convection). It says: “For a Peclet number of lower value (\|Pe\| &lt; 2), diffusion is dominant and for this the central difference scheme is used. For other values of the Peclet number, the upwind scheme is used for convection-dominated flows with Peclet number (\|Pe\| &gt; 2). ... As the coefficients of the discretised equation are always positive hence satisfying the requirements for boundedness and also the coefficient matrix is diagonally dominant therefore no irregularities occur in the solution.”

**Sources:**

- S. V. Patankar, Numerical Heat Transfer and Fluid Flow (1980)
- H. K. Versteeg and W. Malalasekera, An Introduction to Computational Fluid Dynamics (2007)

### Boltzmann–Matano similarity collapses 1D nonlinear diffusion into an ODE

**Remember:** Combining space and time into η = x/√t reduces nonlinear 1D diffusion to an ODE that reads off D(c) directly.

*Makes the theorem clean to state or prove.* Rank \#8306. MSC 80M35 (Asymptotic analysis for problems in thermodynamics and heat transfer), 80A19, 80A23. arXiv math-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Boltzmann–Matano transformation introduces the self-similar coordinate η = x / √t (centered at the mass-conserving Matano interface) for 1D diffusion ∂<sub>t</sub> c = ∂<sub>x</sub>(D(c) ∂<sub>x</sub> c) in a semi-infinite couple with step initial data.

**Problem.** Because the PDE collapses to the ordinary differential equation −(η/2) dc/dη = d/dη (D(c) dc/dη), integrating once expresses the unknown nonlinear diffusivity D(c) explicitly as an integral over a single measured concentration–distance profile.

**How the definition helps.** Scaling invariance (x, t) → (λx, λ²t) of both the diffusion equation and step initial condition guarantees that c depends only on the quotient x/√t, eliminating one independent variable and turning the inverse diffusivity problem into quadrature. The method breaks down once finite boundaries or non-step initial data destroy scale invariance.

**Wikipedia:** [Boltzmann–Matano analysis](https://en.wikipedia.org/wiki/Boltzmann%E2%80%93Matano_analysis). It says: “The Boltzmann–Matano method is used to convert the partial differential equation resulting from Fick's law of diffusion into a more easily solved ordinary differential equation, which can then be applied to calculate the diffusion coefficient as a function of concentration.”

**Sources:**

- L. Boltzmann, Zur Integration der Diffusionsgleichung bei variabeln Diffusionscoefficienten, Ann. Phys. 289 (1894), 959–964
- C. Matano, On the relation between the diffusion-coefficients and concentrations of solid metals, Jpn. J. Phys. 8 (1933), 109–113

### Composite enthalpy curves fix minimum utility heat loads at the pinch point

**Remember:** Summing hot and cold streams into enthalpy curves locates the pinch bottleneck and fixes minimum utility heating.

*Makes the theorem clean to state or prove.* Rank \#6409. MSC 80M50 (Optimization problems in thermodynamics and heat transfer), 80A10. arXiv physics.class-ph, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Pinch analysis aggregates all process streams releasing heat into one hot composite enthalpy–temperature curve and all streams requiring heat into one cold composite curve, shifted horizontally until their closest vertical approach equals the minimum temperature difference ΔT<sub>min</sub>.

**Problem.** The horizontal overhangs immediately give the exact thermodynamically minimum external heating and cooling duties achievable by any heat-exchanger network, and any heat transferred across the pinch temperature penalizes both utilities one-for-one.

**How the definition helps.** Aggregating streams by temperature intervals enforces the first and second laws simultaneously without specifying network topology, splitting the plant at the pinch into a heat sink above and a heat source below where cross-pinch transfer strictly wastes utility duty. Achieving the target in practice still requires matching individual streams to minimize exchanger count and area.

**Wikipedia:** [Pinch analysis](https://en.wikipedia.org/wiki/Pinch_analysis). It says: “These data are combined for all the streams in the plant to give composite curves, one for all hot streams (releasing heat) and one for all cold streams (requiring heat). The point of closest approach between the hot and cold composite curves is the pinch point (or just pinch) ... Hence, by finding this point and starting the design there, the energy targets can be achieved using heat exchangers to recover heat between hot and cold streams in two separate systems”

**Sources:**

- B. Linnhoff and J. R. Flower, Synthesis of heat exchanger networks, AIChE J. 24 (1978), 633–642
- I. C. Kemp, Pinch Analysis and Process Integration (2007)

### Grid Fourier bound αΔt/h² ≤ 1/(2d) ensures explicit heat stability

**Remember:** Bounding grid Fourier number αΔt/h² ≤ 1/(2d) makes explicit FTCS updates convex averages, guaranteeing stability.

*Rules out counterexamples.* Rank \#7846. MSC 80M20 (Finite difference methods applied to problems in thermodynamics and heat transfer), 80A19. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the forward-time centered-space (FTCS) finite-difference discretization of ∂<sub>t</sub> T = αΔT on a d-dimensional grid of spacing h, the mesh Fourier number is r = αΔt/h², updating each node by (1 − 2dr)T<sub>i</sub> + r ∑<sub>j\~i</sub> T<sub>j</sub>.

**Problem.** The explicit FTCS heat scheme is stable and obeys the discrete maximum principle (no unphysical oscillations or hot spots) if and only if r ≤ 1/(2d), i.e., Δt ≤ h²/(2dα).

**How the definition helps.** When 1 − 2dr ≥ 0, all stencil weights are nonnegative and sum to one, so each updated temperature is a convex combination of current neighbor values. That immediately bounds the discrete maximum norm by the initial data, whereas r &gt; 1/(2d) makes checkerboard Fourier modes amplify exponentially.

**Wikipedia:** [FTCS scheme](https://en.wikipedia.org/wiki/FTCS_scheme). It says: “If we choose h = Δx = Δy = Δz, then the stability conditions become Δt ≤ h²/(2α), Δt ≤ h²/(4α), and Δt ≤ h²/(6α) for one-, two-, and three-dimensional applications, respectively.”

**Sources:**

- R. D. Richtmyer and K. W. Morton, Difference Methods for Initial-Value Problems (1967)

### Endoreversible heat leaks fix efficiency at maximum power

**Remember:** An internally reversible engine with finite heat leaks attains Curzon–Ahlborn efficiency 1 − √(T<sub>L</sub>/T<sub>H</sub>) at max power.

*Makes the theorem clean to state or prove.* Rank \#9294. MSC 80M50 (Optimization problems in thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An endoreversible heat engine operates internally as a reversible Carnot cycle between working temperatures T'<sub>H</sub> and T'<sub>L</sub>, while irreversibility enters solely through finite-conductance heat transfers proportional to T<sub>H</sub> − T'<sub>H</sub> and T'<sub>L</sub> − T<sub>L</sub>.

**Problem.** When the internal working temperatures are chosen to maximize delivered power output between reservoirs at T<sub>H</sub> and T<sub>L</sub>, the efficiency equals 1 − √(T<sub>L</sub>/T<sub>H</sub>), independent of the heat-transfer conductances.

**How the definition helps.** Because internal entropy generation vanishes, power Ẇ = Q̇<sub>H</sub>(1 − T'<sub>L</sub>/T'<sub>H</sub>) is an explicit smooth function of the ratio T'<sub>L</sub>/T'<sub>H</sub> alone after eliminating the heat-flux balance. Setting its derivative to zero cancels the conductances k<sub>H</sub>, k<sub>L</sub> and leaves efficiency 1 − √(T<sub>L</sub>/T<sub>H</sub>).

**Wikipedia:** [Endoreversible thermodynamics](https://en.wikipedia.org/wiki/Endoreversible_thermodynamics). It says: “This can be solved by typical methods, such as Lagrange multipliers, giving us ... at which point the engine is operating at efficiency η = 1 − √(T<sub>L</sub>/T<sub>H</sub>).”

**Sources:**

- F. L. Curzon and B. Ahlborn, Efficiency of a Carnot engine at maximum power output, Am. J. Phys. 43 (1975), 22–24

### Thermodynamic forces make linear transport matrices positive

**Remember:** Choosing forces as gradients of ∂s/∂ρ writes entropy production as XᵀLX ≥ 0, making L's symmetric part positive.

*True by definition.* Rank \#5680. MSC 80A17 (Thermodynamics of continua). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A flux is the amount of a conserved quantity crossing unit area per unit time. Its thermodynamic force is the gradient of the derivative of entropy density with respect to that quantity’s density. For energy, the force is the gradient of 1/T, with T the temperature.

**Problem.** Near equilibrium, suppose fluxes depend linearly on independently variable thermodynamic forces through a matrix L. The second law requires that the symmetric part of L have a nonnegative quadratic form.

**How the definition helps.** With these forces, entropy production is the sum of fluxes times forces. For linear fluxes J = LX it is the quadratic form XᵀLX, which the second law makes nonnegative for every choice of forces. The antisymmetric part of L contributes zero, so the condition falls on the symmetric part.

**Wikipedia:** [Onsager reciprocal relations](https://en.wikipedia.org/wiki/Onsager_reciprocal_relations). It says: “since the entropy production must be non-negative, the Onsager matrix of phenomenological coefficients L₍αβ₎ is a positive semi-definite matrix.”

**Sources:**

- [Lars Onsager, Reciprocal Relations in Irreversible Processes. I.](https://doi.org/10.1103/physrev.37.405)

### Carathéodory's inaccessible states yield entropy without heat engines

**Remember:** Arbitrarily close adiabatically inaccessible states force the heat 1-form δQ to admit an integrating factor 1/T.

*Makes the theorem clean to state or prove.* Rank \#3716. MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Carathéodory's principle states that in every neighborhood of any equilibrium state of an adiabatically enclosed system, there exist states inaccessible from it by any adiabatic process.

**Problem.** For a simple thermodynamic system with smooth quasistatic heat 1-form δQ, Carathéodory's principle implies that δQ is holonomic (integrable): there exist smooth state functions T and S such that δQ = T dS, constructing entropy purely geometrically.

**How the definition helps.** Carathéodory's theorem on Pfaffian differential equations proves that a 1-form ω admits an integrating factor precisely when every neighborhood of every point contains points unreachable by paths with ω = 0. Adiabatic inaccessibility therefore supplies entropy directly without invoking Carnot cycles or ideal gases.

**Wikipedia:** [Second law of thermodynamics](https://en.wikipedia.org/wiki/Second_law_of_thermodynamics). It says: “In every neighborhood of any state S of an adiabatically enclosed system there are states inaccessible from S. ... It follows from Carathéodory's principle that quantity of energy quasi-statically transferred as heat is a holonomic process function, in other words, δQ = T dS.”

**Sources:**

- C. Carathéodory, Untersuchungen über die Grundlagen der Thermodynamik, Math. Ann. 67 (1909), 355–386

### Material frame-indifference reduces constitutive laws to invariants

**Remember:** Requiring observer-independent free energy forces isotropic continuum laws to depend only on invariants of C = FᵀF.

*True by definition.* Rank \#8153. MSC 80A17 (Thermodynamics of continua). arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Material frame-indifference (objectivity) requires a continuum material's constitutive response—such as stored free energy W(F) under deformation gradient F—to remain unchanged under arbitrary superimposed rigid-body rotations Q: W(QF) = W(F).

**Problem.** For any frame-indifferent elastic solid, W(F) depends on F only through the symmetric right Cauchy–Green tensor C = FᵀF; if the material is also isotropic, W reduces to a function of the three principal invariants of C alone.

**How the definition helps.** Choosing Q = Rᵀ from the polar decomposition F = RU eliminates the rotation factor immediately, leaving W(F) = W(U) = Ŵ(C) since U = C<sup>(1/2)</sup>. Isotropy then requires invariance under orthogonal conjugation of C, which by the spectral theorem reduces W to symmetric functions of C's eigenvalues.

**Wikipedia:** [Strain energy density function](https://en.wikipedia.org/wiki/Strain_energy_density_function). It says: “For an isotropic material, consideration of the principle of material frame indifference leads to the conclusion that the strain energy density function depends only on the invariants of C.”

**Sources:**

- C. Truesdell and W. Noll, The Non-Linear Field Theories of Mechanics (1965)

### Independent components fix the Gibbs phase rule

**Remember:** Independent components C = S − R remove reaction redundancies, yielding Gibbs's phase rule F = C − P + 2.

*Rules out counterexamples.* Rank \#6670. MSC 80A22 (Stefan problems, phase changes, etc.). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The number of components C is the fewest independent chemical constituents that can express every phase’s composition. With S species, R independent reactions and no other composition constraints, C = S − R.

**Problem.** At regular equilibrium with temperature and pressure as the only external controls, F = C − P + 2, where P counts phases. F counts the freely variable properties that do not depend on system size, such as temperature or composition.

**How the definition helps.** There are P(C − 1) composition variables and two controls, against C(P − 1) equilibrium conditions, which gives F = C − P + 2. For calcium carbonate, calcium oxide and carbon dioxide, one reaction leaves two components and one freedom; counting three species would wrongly give two.

**Wikipedia:** [Phase rule](https://en.wikipedia.org/wiki/Phase_rule). It says: “the minimum number of independent species necessary to define the composition of all phases of the system.”

**Sources:** none listed.

### Entropy inversion preserves thermodynamic stability

**Remember:** Inverting strictly increasing concave S(E,x) swaps axes, turning entropy concavity into convexity of energy E(S,x).

*Makes the theorem clean to state or prove.* Rank \#9643. MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let equilibrium entropy S(E,x) increase strictly with energy E, with x the other variables. The inverse energy function E(S,x) is the energy at which the entropy equals S. Its graph is the entropy graph with the roles of energy and entropy swapped.

**Problem.** Suppose S is continuously differentiable and concave on an open convex domain, with positive energy derivative. Its inverse energy function is convex on every convex subset of its domain.

**How the definition helps.** Take a chord between two points of the graph; concavity puts the entropy graph above it. Because entropy increases with energy, reaching the chord’s entropy needs at most the chord’s energy, which is convexity of the energy function.

**Paper or page:** [A note on relations between convexity and concavity of thermodynamic functions](https://arxiv.org/abs/2510.24440v1). It says: “If ϕᵤ₁(u)&gt;0 for all u∈D, then we can use the same transformation but the properties are switched,”

**Sources:**

- [Mária Lukáčová-Medvid’ová, Ferdinand Thein, Gerald Warnecke and Yuhuan Yuan, A note on relations between convexity and concavity of thermodynamic functions](https://arxiv.org/abs/2510.24440v1)

### Exergy measures lost useful work

**Remember:** Shifting U + P₀V − T₀S by its ambient equilibrium turns lost useful work directly into T₀ times entropy generated.

*True by definition.* Rank \#7163. MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Exergy of a closed system at rest, of fixed composition, is U + P₀V − T₀S minus its value at equilibrium with the surroundings. Here U, V and S are internal energy, volume and entropy, and T₀ and P₀ are the temperature and pressure of the surroundings. The term P₀V accounts for work against the surroundings, and T₀S for heat exchanged with them.

**Problem.** When heat exchange is only with the surroundings at T₀, the exergy drop equals the useful work delivered plus T₀ times the entropy generated. Useful work excludes the work against the pressure of the surroundings.

**How the definition helps.** The energy balance gives useful work −ΔU − P₀ΔV + Q, for heat Q from the surroundings. The entropy balance gives Q = T₀(ΔS − S<sub>gen</sub>), with S<sub>gen</sub> the entropy generated. Combining them, the exergy drop is useful work plus T₀S<sub>gen</sub>, and the second law makes S<sub>gen</sub> ≥ 0.

**Wikipedia:** [Exergy](https://en.wikipedia.org/wiki/Exergy). It says: “exergy is always destroyed when a process is non-ideal or irreversible”

**Sources:**

- [Joaquim Anacleto, Lost work and exergy: two views of the same concept](https://doi.org/10.1088/1361-6404/ad2101)

### Conserved Shvab–Zeldovich scalars eliminate nonlinear flame sources

**Remember:** Stoichiometric fuel–oxidizer combinations cancel reaction sources, placing diffusion flames on Z = Z<sub>s</sub>.

*Makes the theorem clean to state or prove.* Rank \#10051. MSC 80A25 (Combustion), 80A32. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Shvab–Zeldovich conserved scalars (such as the normalized mixture fraction Z) are stoichiometric linear combinations of fuel mass fraction, oxidizer mass fraction, and enthalpy chosen so that their chemical production terms cancel identically.

**Problem.** For single-step combustion with equal diffusivities, Z obeys a source-free advection–diffusion equation; in the infinitely fast chemistry limit (Burke–Schumann), the entire flame sheet sits on the level surface Z(x,t) = Z<sub>s</sub>.

**How the definition helps.** Because fuel and oxidizer are consumed in a fixed stoichiometric ratio while releasing fixed heat per unit fuel, subtracting weighted transport equations eliminates the stiff nonlinear Arrhenius source term completely. One passive scalar solve then yields flame shape, species, and temperature.

**Wikipedia:** [Shvab–Zeldovich formulation](https://en.wikipedia.org/wiki/Shvab%E2%80%93Zeldovich_formulation). It says: “The Shvab–Zeldovich formulation is an approach to remove the chemical-source terms from the conservation equations for energy and chemical species by linear combinations of independent variables.”

**Sources:**

- Y. B. Zeldovich, On the theory of combustion of initially unmixed gases, Zh. Tekh. Fiz. 19 (1949), 1199–1210
- F. A. Williams, Combustion Theory (1985)

### Rosseland mean opacity reduces thick radiation to heat diffusion

**Remember:** Weighting inverse opacity κ\_ν<sup>(−1)</sup> by ∂B\_ν/∂T turns optically thick radiative transfer into Fourier heat diffusion.

*Makes the theorem clean to state or prove.* Rank \#8651. MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Rosseland mean opacity κ<sub>R</sub> is the harmonic average of spectral opacity κ\_ν weighted by the temperature derivative of the Planck distribution ∂B\_ν(T)/∂T: 1/κ<sub>R</sub> = \[∫ κ\_ν<sup>(−1)</sup> (∂B\_ν/∂T) dν\] / \[∫ (∂B\_ν/∂T) dν\].

**Problem.** In an optically thick medium in local thermal equilibrium, total radiative heat flux reduces to Fourier's law q<sub>rad</sub> = −(16σT³/(3ρκ<sub>R</sub>))∇T, collapsing angular and spectral transport into one nonlinear diffusion equation.

**How the definition helps.** In the optically thick diffusion limit, spectral flux at frequency ν is proportional to −(1/κ\_ν)(∂B\_ν/∂T)∇T. Integrating over frequency automatically produces the ∂B\_ν/∂T-weighted harmonic average 1/κ<sub>R</sub>, yielding a single effective radiative conductivity.

**Wikipedia:** [Opacity](https://en.wikipedia.org/wiki/Opacity). It says: “Rosseland opacity (after Svein Rosseland), on the other hand, uses a temperature derivative of the Planck distribution, u(ν,T) = ∂B\_ν(T)/∂T, as the weighting function, and averages κ\_ν<sup>(−1)</sup> ... derived in the diffusion approximation to the radiative transport equation.”

**Sources:**

- S. Rosseland, Note on the Absorption of Radiation within a Star, Mon. Not. R. Astron. Soc. 84 (1924), 525–528

### Redshifted temperature T‖ξ‖ stays constant in gravity

**Remember:** Weighting local T by the timelike Killing norm ‖ξ‖ keeps T‖ξ‖ constant in relativistic thermal equilibrium.

*Makes the theorem clean to state or prove.* Rank \#10405. MSC 80A10 (Classical and relativistic thermodynamics). arXiv gr-qc, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a stationary curved spacetime with timelike Killing vector field ξ (norm ‖ξ‖ = √(−g<sub>ab</sub> ξ<sup>a</sup> ξ<sup>b</sup>)), the redshifted temperature is T<sub>∞</sub> = T‖ξ‖, multiplying local proper temperature T by the gravitational redshift factor.

**Problem.** For a fluid or radiation field in thermal equilibrium in a stationary gravitational field, local temperature T is not spatially uniform; instead, the Tolman–Ehrenfest relation requires T‖ξ‖ = const everywhere.

**How the definition helps.** Because heat carries mass-energy, moving heat downward in a gravitational potential redshifts its energy by the factor ‖ξ‖. Equilibrium without net work extraction by a Carnot cycle between two heights therefore holds if and only if T‖ξ‖ is identical at both points.

**Wikipedia:** [Ehrenfest–Tolman effect](https://en.wikipedia.org/wiki/Ehrenfest%E2%80%93Tolman_effect). It says: “In a stationary spacetime with timelike Killing vector field ξ, the temperature T satisfies instead the Tolman–Ehrenfest relation: T‖ξ‖ = constant.”

**Sources:**

- R. C. Tolman and P. Ehrenfest, Temperature Equilibrium in a Static Gravitational Field, Phys. Rev. 36 (1930), 1791–1798

### Heat polynomials solve diffusion automatically

**Remember:** Extracting zⁿ coefficients of exp(zx + z²t) produces a polynomial basis satisfying ∂ₜu = ∂ₓ²u identically.

*True by definition.* Rank \#10728. MSC 80A23 (Inverse problems in thermodynamics and heat transfer). arXiv math.NA, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The nth heat polynomial is n factorial times the coefficient of zⁿ in the power series of exp(zx + z²t).

**Problem.** Every finite linear combination of heat polynomials solves the heat equation ∂ₜu = ∂ₓ²u.

**How the definition helps.** Both ∂ₜ and ∂ₓ² multiply exp(zx + z²t) by z², so it solves the heat equation, and comparing coefficients of zⁿ gives the same for each heat polynomial. Linearity extends this to every finite linear combination.

**Paper or page:** [A collocation heat polynomials method for one-dimensional inverse Stefan problems](https://arxiv.org/abs/2410.19397v1). It says: “This method constructs an approximate solution as a linear combination of heat polynomials, which satisfies the heat equation, with the coefficients determined using the collocation method.”

**Sources:**

- [Orazbek Narbek, Samat A. Kassabek, Targyn Nauryz, A collocation heat polynomials method for one-dimensional inverse Stefan problems](https://arxiv.org/abs/2410.19397v1)
- [P. C. Rosenbloom and D. V. Widder, Expansions in terms of heat polynomials and associated functions](https://doi.org/10.1090/s0002-9947-1959-0107118-2)

### Fokker–Planck PDE makes Boltzmann weights exact zero-current equilibria

**Remember:** Recasting Langevin noise as a probability-flux PDE makes e<sup>−U/(kT)</sup> its exact zero-current equilibrium.

*Makes the theorem clean to state or prove.* Rank \#989. MSC 80M60 (Stochastic analysis in thermodynamics and heat transfer), 82C31. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Fokker–Planck equation ∂<sub>t</sub> p = −∇·(μ p − D∇p) governs the deterministic evolution of the probability density p(x, t) of a thermally fluctuating system driven by potential drift and white noise.

**Problem.** For overdamped thermal motion in a confining potential U(x) with Einstein diffusivity D = k<sub>B</sub> T / γ, the Boltzmann distribution p<sub>eq</sub> ∝ e<sup>−U/(k<sub>B</sub> T)</sup> is immediately verified to be the unique stationary zero-current equilibrium, and relative entropy decays monotonically toward it.

**How the definition helps.** Writing the probability evolution in conservation-flux form J = −γ<sup>−1</sup>(p∇U + k<sub>B</sub> T ∇p) lets one factor J = −(k<sub>B</sub> T / γ) e<sup>−U/(k<sub>B</sub> T)</sup> ∇(p e<sup>U/(k<sub>B</sub> T)</sup>), which vanishes identically if and only if p ∝ e<sup>−U/(k<sub>B</sub> T)</sup>. Proving quantitative relaxation rates requires spectral-gap or logarithmic Sobolev inequalities.

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “The overdamped Langevin equation ... gives ∂tp=γ∇⋅(pkBT∇U+∇p), where kB is the Boltzmann constant, T is the temperature, and γ is the noise strength. The Boltzmann distribution p(x)∝e−U(x)/kBT is an equilibrium distribution, and assuming U grows sufficiently rapidly ... the Boltzmann distribution is the unique equilibrium”

**Sources:**

- H. Risken, The Fokker–Planck Equation (1989)
- N. G. van Kampen, Stochastic Processes in Physics and Chemistry (2007)

### Exponential work averaging recovers equilibrium free energy from arbitrary driving

**Remember:** Averaging e<sup>−βW</sup> over arbitrary driven protocols equals e<sup>−βΔF</sup>, making ⟨W⟩ ≥ ΔF immediate via Jensen.

*Makes the theorem clean to state or prove.* Rank \#5681. MSC 80M60 (Stochastic analysis in thermodynamics and heat transfer), 80A10, 82C35. arXiv cond-mat.stat-mech, physics.chem-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Jarzynski's nonequilibrium work relation considers the Boltzmann-weighted exponential average ⟨e<sup>−βW</sup>⟩ over all stochastic realizations of an arbitrary finite-speed protocol driving a system initially in thermal equilibrium at inverse temperature β.

**Problem.** Regardless of how fast or far from equilibrium the system is driven, ⟨e<sup>−βW</sup>⟩ = e<sup>−βΔF</sup> recovers the exact equilibrium free-energy difference ΔF, and applying Jensen's inequality to the convex exponential instantly yields the macroscopic second law ⟨W⟩ ≥ ΔF.

**How the definition helps.** Replacing the linear mean ⟨W⟩ with the exponential generating average ⟨e<sup>−βW</sup>⟩ lets the time-ordered Boltzmann weights telescope along trajectories into the ratio of final to initial partition functions Z<sub>B</sub> / Z<sub>A</sub> = e<sup>−βΔF</sup>. In practice, sampling accuracy is dominated by exponentially rare trajectories with W &lt; ΔF.

**Wikipedia:** [Jarzynski equality](https://en.wikipedia.org/wiki/Jarzynski_equality). It says: “The Jarzynski equality (JE) is an equation in statistical mechanics that relates free energy differences between two states and the irreversible work along an ensemble of trajectories joining the same states. ... Taking the log of E\[e−βW\]=e−βΔF, and use the cumulant expansion up to the second cumulant, we obtain E\[W\]−ΔF≈12βσW2.”

**Sources:**

- C. Jarzynski, Nonequilibrium equality for free energy differences, Phys. Rev. Lett. 78 (1997), 2690–2693

### Forward-to-reverse path ratios turn microscopic reversibility into irreversibility

**Remember:** Comparing forward and time-reversed path probabilities yields P(σ)/P(−σ) = e<sup>σ</sup> straight from microreversibility.

*Makes the theorem clean to state or prove.* Rank \#7164. MSC 80M60 (Stochastic analysis in thermodynamics and heat transfer), 82C35. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In stochastic thermodynamics, the Crooks fluctuation theorem defines trajectory entropy production σ\[x(t)\] = ln(P<sub>F</sub>\[x(t)\] / P<sub>R</sub>\[x̃(t)\]) as the log-ratio of the probability of a forward driven trajectory to its time-reversed conjugate under the reversed protocol.

**Problem.** Under microscopic reversibility with an equilibrium heat bath, entropy-increasing trajectories are exponentially more probable than entropy-decreasing ones, P<sub>F</sub>(σ)/P<sub>R</sub>(−σ) = e<sup>σ</sup>, immediately implying non-negative mean entropy production and the Jarzynski equality.

**How the definition helps.** Because the log-likelihood ratio between forward and reverse path measures equals the dissipated work β(W − ΔF) for microscopically reversible Markov dynamics, integrating P<sub>F</sub>(σ) e<sup>−σ</sup> = P<sub>R</sub>(−σ) collapses to 1 in one line and Kullback–Leibler non-negativity gives ⟨σ⟩ ≥ 0. Verifying local detailed balance for the bath coupling carries the physical modeling load.

**Wikipedia:** [Crooks fluctuation theorem](https://en.wikipedia.org/wiki/Crooks_fluctuation_theorem). It says: “The theorem says if the dynamics of the system satisfies microscopic reversibility, then the probability distribution of entropy production in the forward time trajectory is exponentially greater than entropy production in the reverse trajectory, given that it increases, P\[σ(x(t))\]P\[σ(x\~(t))\]=eσ\[x(t)\].”

**Sources:**

- G. E. Crooks, Entropy production fluctuation theorem and the nonequilibrium work relation for free energy differences, Phys. Rev. E 60 (1999), 2721–2726
- U. Seifert, Stochastic thermodynamics, fluctuation theorems and molecular machines, Rep. Prog. Phys. 75 (2012), 126001

### Radial basis kernels enable mesh-free heat collocation on arbitrary domains

**Remember:** Expanding temperature in distance-only kernels φ(‖x − x<sub>k</sub>‖) at scattered points solves conduction without a mesh.

*Makes the theorem clean to state or prove.* Rank \#10406. MSC 80M22 (Spectral, collocation and related (meshless) methods applied to problems in thermodynamics and heat transfer), 80A19, 65M70. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Radial basis function (RBF) collocation approximates a temperature field as a linear combination T(x) = ∑ c<sub>k</sub> φ(‖x − x<sub>k</sub>‖) of radially symmetric kernels centered at unstructured scattered nodes x<sub>k</sub> in ℝ<sup>d</sup>.

**Problem.** Unlike multivariate polynomial bases that can fail to be unisolvent on arbitrary 2D/3D point clouds, strictly positive-definite radial kernels guarantee an invertible collocation matrix on any set of distinct scattered nodes without generating a mesh.

**How the definition helps.** Making each basis function depend on the data centers x<sub>k</sub> purely through Euclidean distance bypasses the Mairhuber–Curtis obstruction to fixed-basis multivariate interpolation, and Bochner's theorem yields positive-definite Gram matrices automatically. The trade-off is tuning the shape parameter ε to balance accuracy against ill-conditioning.

**Wikipedia:** [Radial basis function interpolation](https://en.wikipedia.org/wiki/Radial_basis_function_interpolation). It says: “The interpolant takes the form of a weighted sum of radial basis functions. RBF interpolation is a mesh-free method, meaning the nodes (points in the domain) need not lie on a structured grid ... if one wishes to have a general interpolation algorithm, one must choose the basis functions to depend on the interpolation points.”

**Sources:**

- M. D. Buhmann, Radial Basis Functions: Theory and Implementations (2003)
- E. J. Kansa, Multiquadrics—A scattered data approximation scheme with applications to computational fluid-dynamics, Comput. Math. Appl. 19 (1990), 127–161

### Adiabatic accessibility calibrates entropy without heat engines

**Remember:** Defining S(X) as the supremum λ with (1 − λ)A + λB ≺ X turns adiabatic reachability into S(X) ≤ S(Y).

*Makes the theorem clean to state or prove.* Rank \#10142. MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Write X ≺ Y when state X can reach state Y adiabatically, by a process whose only external change is a weight displacement. Fix reference states A ≺ B such that B cannot reach A. For X between them, the entropy S(X) is the least upper bound of fractions λ such that (1 − λ) of A plus λ of B can reach X.

**Problem.** Assume the Lieb–Yngvason axioms for accessible processes and comparability of states in the relevant scaled and combined systems. On the calibrated interval, X ≺ Y exactly when S(X) ≤ S(Y).

**How the definition helps.** Entropy measures how much of the higher reference a state can be made from, so accessibility becomes a comparison of numbers. If X ≺ Y, any mixture that reaches X also reaches Y, so S(X) ≤ S(Y). The converse needs the axioms for splitting, scaling, combining and comparability.

**Wikipedia:** [Adiabatic accessibility](https://en.wikipedia.org/wiki/Adiabatic_accessibility). It says: “The entropy has the property that S(X) ≤ S(Y) if and only if X ≺ Y”

**Sources:**

- [Elliott H. Lieb and Jakob Yngvason, The physics and mathematics of the second law of thermodynamics](https://doi.org/10.1016/s0370-1573(98)00082-9)

### Zero network deficiency guarantees a global free-energy Lyapunov function

**Remember:** Zero deficiency δ = n − l − s plus weak reversibility gives a global free-energy Lyapunov function for all rates.

*Makes the theorem clean to state or prove.* Rank \#10837. MSC 80A30 (Chemical kinetics in thermodynamics and heat transfer). arXiv math.DS, physics.chem-ph. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The deficiency of a chemical reaction network is the nonnegative integer δ = n − l − s, where n is the number of distinct reaction complexes, l is the number of connected linkage classes, and s is the dimension of the stoichiometric subspace.

**Problem.** The Feinberg–Horn–Jackson Deficiency Zero Theorem states that for any weakly reversible mass-action network with δ = 0, every positive stoichiometric compatibility class has a unique equilibrium that is locally asymptotically stable for all choices of positive rate constants.

**How the definition helps.** Zero deficiency forces every equilibrium to be complex-balanced independently of rate constants, which makes the classical free energy G(c) = ∑ᵢ cᵢ(ln(cᵢ/cᵢ\*) − 1) an explicit strict Lyapunov function along all trajectories. Network topology alone therefore rules out oscillations and multistability.

**Wikipedia:** [Chemical reaction network theory](https://en.wikipedia.org/wiki/Chemical_reaction_network_theory). It says: “The deficiency zero theorem gives sufficient conditions for the existence of the Lyapunov function in the classical free energy form G(c) = ∑ᵢ cᵢ(ln(cᵢ/cᵢ\*) − 1).”

**Sources:**

- M. Feinberg, Complex balancing in general kinetic systems, Arch. Ration. Mech. Anal. 49 (1972), 187–194
- F. Horn and R. Jackson, General mass action kinetics, Arch. Ration. Mech. Anal. 47 (1972), 81–116
