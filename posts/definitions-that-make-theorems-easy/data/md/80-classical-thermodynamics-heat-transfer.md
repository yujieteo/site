### Kelvin's temperature scale makes the Carnot efficiency universal

**Remember:** Kelvin’s thermodynamic temperature sets T₁/T₂ = Q₁/Q₂ from heats exchanged by a reversible engine, with one reference point fixing the unit.

*True by definition.* MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Kelvin’s thermodynamic temperature is defined by reversible engines: if one takes heat Q₁ from a reservoir and gives heat Q₂ to another, then T₁/T₂ = Q₁/Q₂. One reference point fixes the unit.

**Problem.** This temperature does not depend on any particular substance. Every reversible engine between two reservoirs has efficiency 1 − T(cold)/T(hot).

**How the definition helps.** The efficiency is 1 − Q(cold)/Q(hot), and the definition sets this ratio equal to T(cold)/T(hot). Carnot’s theorem, that all reversible engines between the same reservoirs have the same efficiency, makes the ratio depend only on the reservoirs. So the scale is well defined and uses no particular substance.

**Wikipedia:** [Thermodynamic temperature](https://en.wikipedia.org/wiki/Thermodynamic_temperature). It says: “it is this definition of the thermodynamic temperature that enables us to represent the Carnot efficiency in terms of T(H) and T(C)”

**Sources:**

- [Thomson, W. (Lord Kelvin) (1848). On an absolute thermometric scale founded on Carnot's theory of the motive power of heat. Philosophical Magazine, October 1848.](https://zapatopi.net/kelvin/papers/on_an_absolute_thermometric_scale.html)

### The zeroth law of thermodynamics makes temperature well defined

**Remember:** Thermal equilibrium is an equivalence relation on states by the zeroth law, and a state’s temperature is its equivalence class.

*True by definition.* MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Thermal equilibrium is an equivalence relation on equilibrium states: reflexive, symmetric, and transitive by the zeroth law. The temperature of a state is its equivalence class, the set of all states in equilibrium with it.

**Problem.** There is a quantity, temperature, that is equal for two systems exactly when they are in thermal equilibrium.

**How the definition helps.** Two states lie in the same class exactly when they are in equilibrium, so any label for the classes is such a quantity. A thermometer reads the class of the system it touches. The law gives no order of hotness and no numerical scale.

**Wikipedia:** [Zeroth law of thermodynamics](https://en.wikipedia.org/wiki/Zeroth_law_of_thermodynamics). It says: “It makes the relation of thermal equilibrium between systems an equivalence relation, which can represent equality of some quantity associated with each system.”

**Sources:**

- [Carathéodory, C. (1909). Untersuchungen über die Grundlagen der Thermodynamik. Mathematische Annalen 67, 355–386.](https://doi.org/10.1007/BF01450409)

### Enthalpy gives heat at constant pressure

**Remember:** Enthalpy H = U + PV is a system’s internal energy U plus pressure P times volume V.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Enthalpy H = U + PV is internal energy U plus pressure P times volume V.

**Problem.** Consider a closed system whose only work is expansion against a constant pressure equal to the system pressure. The heat supplied equals its enthalpy increase when bulk kinetic and potential energies stay fixed.

**How the definition helps.** At constant pressure the expansion work is PΔV, which is exactly the change in PV (our own calculation). The first law, Q = ΔU + PΔV, then gives Q = ΔH.

**Wikipedia:** [Enthalpy](https://en.wikipedia.org/wiki/Enthalpy). It says: “at constant pressure the enthalpy change equals the energy exchanged with the environment by heat.”

**Sources:** none listed.

### Thermal resistances add in series

**Remember:** Thermal resistance of a layer is its steady temperature drop divided by the heat flow rate through it, analogous to electrical resistance.

*True by definition.* MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A layer’s thermal resistance is its temperature drop divided by the heat flow rate through it, for nonzero steady flow. It is the analogue of voltage over current for an electrical resistor. For a uniform flat layer of thickness L, area A and constant conductivity k, it is L/(kA), a value also used at zero flow.

**Problem.** In steady one-dimensional conduction with no internal heat sources, the total resistance of layers in series equals the sum of their resistances. Perfect contact introduces no extra resistance.

**How the definition helps.** In steady flow without sources the same heat flow crosses every layer, so the temperature drops add, and dividing by the common flow adds the resistances (our own calculation). Fourier’s law gives each layer’s resistance L/(kA) (our own account).

**Wikipedia:** [Thermal conductance and resistance](https://en.wikipedia.org/wiki/Thermal_conductance_and_resistance). It says: “When resistances are in series, the total resistance is the sum of the resistances:”

**Sources:** none listed.

### Bit reset costs heat

**Remember:** A perfect bit reset maps both bit values to one fixed value, removing entropy k ln 2 when the two values are equally likely.

*Rules out counterexamples.* MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A perfect reset sends both values of a bit to one fixed value. When the two values are equally likely, it removes entropy k ln 2, where k is Boltzmann’s constant (our own). We assume the values have equal internal entropy, kept by the final state, and no correlations with other systems.

**Problem.** Let the controller return to its initial state, with a single bath at absolute temperature T taking up all exported entropy. A perfect reset of the bit sends at least kT ln 2 of heat to the bath.

**How the definition helps.** The second law makes the bath gain at least the entropy k ln 2 that the memory loses. Heat Q into a bath at temperature T carries entropy Q/T, so Q ≥ kT ln 2 (our own entropy balance). Requiring the bath to take all exported entropy excludes a reversible swap into a blank bit, which would keep the information instead.

**Wikipedia:** [Landauer's principle](https://en.wikipedia.org/wiki/Landauer%27s_principle). It says: “erasure resets a memory that may be in either of two distinguishable physical states into a fixed state”

**Sources:**

- [Rolf Landauer, Irreversibility and Heat Generation in the Computing Process](https://doi.org/10.1147/rd.53.0183)

### Energy potentials yield Maxwell relations

**Remember:** A thermodynamic potential of a simple compressible system is an energy function whose first derivatives in its own variables are measurable.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A thermodynamic potential of a simple compressible system of fixed composition is an energy function whose first derivatives in its own variables are measurable. For example, internal energy U(S,V) has derivatives T and −P, and F = U − TS has dF = −S dT − P dV. Enthalpy H = U + PV and Gibbs energy G = H − TS do the same for the pairs (S,P) and (T,P).

**Problem.** If a potential has continuous second derivatives in its own variables, it gives one Maxwell relation between measurable derivatives. For F(T,V), this says that (∂S/∂V) at fixed T equals (∂P/∂T) at fixed V.

**How the definition helps.** Mixed second partial derivatives agree, and for a potential they are derivatives of two measurable quantities. For F, the mixed derivative ∂²F/∂V∂T is −(∂S/∂V) one way and −(∂P/∂T) the other (our own example).

**Wikipedia:** [Maxwell relations](https://en.wikipedia.org/wiki/Maxwell_relations). It says: “the order of differentiation of an analytic function of two variables is irrelevant”

**Sources:** none listed.

### Enthalpy survives insulated throttling

**Remember:** Specific enthalpy h = u + Pv adds internal energy u to the flow work Pv needed to push a unit mass at pressure P.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Specific enthalpy is h = u + Pv, for internal energy u and volume v per unit mass and pressure P. The term Pv is the flow work, the work needed to push a unit mass into or out of a region at pressure P. So h is the energy a unit mass carries through a valve, counting the push from the fluid behind it (our own balance).

**Problem.** In the steady, insulated valve model with unchanged kinetic and gravitational energy and only pressure work, specific enthalpy is the same on both sides. An ideal gas of fixed composition with positive heat capacity therefore also keeps its temperature.

**How the definition helps.** Steady insulated flow carries out the same energy it carries in, flow work included, and that energy per unit mass is h (our own balance). For an ideal gas, h depends only on temperature and increases with it, so the temperature is unchanged too.

**Wikipedia:** [Joule–Thomson effect](https://en.wikipedia.org/wiki/Joule%E2%80%93Thomson_effect). It says: “In a Joule–Thomson expansion the enthalpy remains constant.”

**Sources:** none listed.

### Gibbs energy tracks total entropy

**Remember:** Gibbs energy is G = U + PV − TS for a closed system at the temperature T and pressure P of its surroundings.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Gibbs energy G = U + PV − TS is defined for a closed system at the same temperature T and pressure P as its surroundings. Here U is internal energy, V volume and S entropy.

**Problem.** Suppose the system exchanges heat with one reservoir at T and does only expansion work against the fixed external pressure P. Gibbs energy cannot increase in a spontaneous change between two states at this T and P.

**How the definition helps.** The reservoir loses the heat ΔU + PΔV that the system gains, so the total entropy change is ΔS − (ΔU + PΔV)/T = −ΔG/T (our own calculation). The second law, that total entropy never decreases, then gives ΔG ≤ 0.

**Wikipedia:** [Gibbs free energy](https://en.wikipedia.org/wiki/Gibbs_free_energy). It says: “The equation can be also seen from the perspective of the system taken together with its surroundings”

**Sources:** none listed.

### Grand potential gives bulk pressure

**Remember:** The grand potential for one species in equilibrium is Ω = U − TS − μN, subtracting TS and μN from internal energy U.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For one species in equilibrium, the grand potential is Ω = U − TS − μN. Here U is internal energy, T temperature, S entropy, μ chemical potential and N particle number.

**Problem.** Suppose internal energy U is differentiable and scales linearly when entropy, volume and particle number all scale together. For this homogeneous bulk system, Ω = −PV, where P is pressure.

**How the definition helps.** Euler’s theorem for functions that scale linearly gives U = TS − PV + μN, and subtracting TS and μN leaves −PV (our own). The scaling assumption ignores surface and other finite-size effects (our own).

**nLab:** [Legendre transformation](https://ncatlab.org/nlab/show/Legendre+transformation). It says: “Some of the standard choices are enthalpy H, Helmholtz free energy F, Gibbs free energy G, internal energy U, etc.”

**Wikipedia:** [Grand potential](https://en.wikipedia.org/wiki/Grand_potential). It says: “all extensive quantities (particle number, energy, entropy, potentials, ...) must grow linearly with volume”

**Sources:** none listed.

### Helmholtz energy bounds work

**Remember:** Helmholtz energy is F = U − TS for a closed system at equilibrium exchanging heat with one bath at temperature T.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Helmholtz energy F = U − TS is internal energy U minus temperature T times entropy S. Here it is taken at equilibrium states of a closed system that exchanges heat with one bath at T. The term TS reflects the bound TΔS that the second law puts on heat drawn from the bath (our own).

**Problem.** Between equilibrium states of a closed system in one heat bath at fixed temperature, delivered work is at most −ΔF. A reversible path, when available under the same constraints, achieves the bound.

**How the definition helps.** Energy conservation gives delivered work Q − ΔU, where Q is heat input, and the second law for system and bath gives Q ≤ TΔS (our own calculation). So the work is at most TΔS − ΔU = −ΔF, with equality on a reversible path (our own derivation).

**Wikipedia:** [Helmholtz free energy](https://en.wikipedia.org/wiki/Helmholtz_free_energy). It says: “the total amount of work that can be extracted in an isothermal process is limited by the free-energy decrease”

**Sources:** none listed.

### Homogeneity of the energy turns Euler's theorem into the Gibbs–Duhem equation

**Remember:** Internal energy U(S,V,N) is homogeneous of degree one when scaling entropy S, volume V, and particle numbers N by λ &gt; 0 scales U by λ.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Internal energy U(S,V,N) is homogeneous of degree one if scaling the whole system scales its energy by the same factor. In symbols, U(λS,λV,λN) = λU(S,V,N) for every λ &gt; 0 and every admissible state. Here S is entropy, V volume and N the vector of particle numbers.

**Problem.** For a homogeneous equilibrium system with twice differentiable internal energy, the intensive variables satisfy S dT − V dP + ∑ᵢ Nᵢ dμᵢ = 0. Temperature T, pressure P and chemical potentials μᵢ therefore cannot all vary independently.

**How the definition helps.** Euler’s theorem turns homogeneity into U = TS − PV + ∑ᵢ μᵢNᵢ. Subtracting dU = T dS − P dV + ∑ᵢ μᵢ dNᵢ from its differential leaves S dT − V dP + ∑ᵢ Nᵢ dμᵢ = 0.

**Wikipedia:** [Gibbs–Duhem equation](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Duhem_equation). It says: “The Gibbs−Duhem equation applies to homogeneous thermodynamic systems. It does not apply to inhomogeneous systems such as small thermodynamic systems”

**Sources:** none listed.

### Measuring hotness by β = 1/kT puts negative temperatures above infinite ones

**Remember:** Coldness β = (1/k)∂S/∂E is entropy gained per unit energy absorbed at fixed volume and particle numbers, equaling 1/(kT) for finite nonzero T.

*Makes the theorem clean to state or prove.* MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Coldness β = (1/k)∂S/∂E is the entropy a system gains per unit of energy it absorbs, with volume, particle numbers and other external parameters fixed. Here S is entropy, E energy and k Boltzmann’s constant, and β = 1/(kT) wherever temperature T is finite and nonzero.

**Problem.** Take two systems in internal equilibrium with unequal β, coupled weakly so that their entropies add, exchanging only heat. The entropy-increasing heat transfer goes from the smaller β to the larger β, so a negative-temperature system is hotter than every positive-temperature system.

**How the definition helps.** Moving energy dE from system 1 to system 2 changes total entropy by k(β₂ − β₁)dE, which is positive exactly when β₂ &gt; β₁ (our own derivation). Every negative β lies below every positive β, with β = 0 at infinite temperature, so there is no jump from +∞ to −∞.

**Wikipedia:** [Negative temperature](https://en.wikipedia.org/wiki/Negative_temperature). It says: “Because it avoids the abrupt jump from +∞ to −∞, β is considered more natural than T.”

**Sources:**

- [N. F. Ramsey, Thermodynamics and Statistical Mechanics at Negative Absolute Temperatures, Physical Review 103 (1956), 20–28](https://doi.org/10.1103/PhysRev.103.20)
- [E. M. Purcell and R. V. Pound, A nuclear spin system at negative temperature, Physical Review 81 (1951), 279–280](https://doi.org/10.1103/PhysRev.81.279)

### Reduced Gibbs energy reveals enthalpy

**Remember:** Reduced Gibbs energy is G/T = H/T − S, the Gibbs energy divided by positive absolute temperature T.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Reduced Gibbs energy is G/T, the Gibbs energy divided by positive absolute temperature T. Since G = H − TS, with enthalpy H and entropy S, it equals H/T − S.

**Problem.** At fixed pressure and composition, the temperature derivative of G/T is −H/T² in a smooth equilibrium phase.

**How the definition helps.** By the quotient rule, d(G/T)/dT = (T dG/dT − G)/T², and dG/dT = −S at fixed pressure and composition (our own calculation). The numerator is −TS − G = −H, so the entropy terms cancel and the derivative is −H/T².

**Wikipedia:** [Gibbs–Helmholtz equation](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Helmholtz_equation). It says: “The Gibbs–Helmholtz equation can be derived by this second master equation”

**Sources:** none listed.

### Restricting the third law to perfect crystals excludes residual entropy

**Remember:** A perfect crystal is an ordered, defect-free lattice with a nondegenerate ground state, having only one lowest-energy state.

*Rules out counterexamples.* MSC 80A10 (Classical and relativistic thermodynamics), 82B30. arXiv cond-mat.stat-mech, math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A perfect crystal, for the third law, is an ordered, defect-free lattice with a nondegenerate ground state, meaning exactly one quantum state has the lowest energy.

**Problem.** For a pure perfect crystal in equilibrium with a gap to excitations, entropy tends to zero as temperature approaches zero. Glasses and crystals with frozen disorder keep residual entropy when several configurations keep nonzero limiting probabilities.

**How the definition helps.** A perfect crystal has one ground state, so with a gap to excitations its equilibrium occupation concentrates there as temperature falls. Its entropy therefore tends to k ln 1 = 0, with k Boltzmann’s constant (our own argument). Frozen disorder keeps several configurations with nonzero probability, as in Pauling’s count of hydrogen arrangements in ice.

**Wikipedia:** [Third law of thermodynamics](https://en.wikipedia.org/wiki/Third_law_of_thermodynamics). It says: “Some crystals form defects which cause a residual entropy. This residual entropy disappears when the kinetic barriers to transitioning to one ground state are overcome.”

**Sources:**

- [L. Pauling, The Structure and Entropy of Ice and of Other Crystals with Some Randomness of Atomic Arrangement, Journal of the American Chemical Society 57 (1935), 2680–2684](https://doi.org/10.1021/ja01315a102)

### A logarithmic mean gives heat flow

**Remember:** The logarithmic mean of positive gaps a and b is (a − b)/ln(a/b), or a when a = b, averaging an exponentially changing gap.

*Makes the theorem clean to state or prove.* MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The logarithmic mean of the positive end temperature gaps a and b of a heat exchanger is (a − b)/ln(a/b), or a when a = b. It is the exact average of a gap that changes exponentially along the exchanger (our own).

**Problem.** Take steady parallel flow or counterflow, with no heat loss or conduction along the streams and constant transfer coefficient and stream heat capacity rates. Then the heat transfer rate equals the coefficient times the exchange area times the logarithmic mean.

**How the definition helps.** The stream energy balances make the gap change exponentially with exchanged area, and the heat rate is the coefficient times the integral of the gap over area (our own derivation). The logarithmic mean is exactly the area average of that exponential, with equal gaps as the limit.

**Wikipedia:** [Logarithmic mean temperature difference](https://en.wikipedia.org/wiki/Logarithmic_mean_temperature_difference). It says: “When the two temperature differences are equal, this formula does not directly resolve, so the LMTD is conventionally taken to equal its limit value”

**Sources:** none listed.

### Effusivity weights contact temperature

**Remember:** Thermal effusivity is e = √(kc) from conductivity k and volumetric heat capacity c, measuring how readily a surface exchanges heat.

*Makes the theorem clean to state or prove.* MSC 80A19 (Diffusive and convective heat and mass transfer, heat flow). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Thermal effusivity is e = √(kc), for conductivity k and heat capacity per unit volume c. It measures how readily a material takes in or gives out heat at its surface.

**Problem.** Consider two homogeneous half-spaces with uniform initial temperatures and constant material properties in perfect planar contact, exchanging energy only by heat conduction. Their interface temperature stays constant at the mean of their initial temperatures weighted by their respective effusivities.

**How the definition helps.** After a sudden surface temperature change ΔT, the heat equation gives a half-space the surface heat flux eΔT/√(πt) at time t (our own derivation). Matching the two fluxes at the interface cancels √(πt), so the contact temperature is the effusivity-weighted mean.

**Wikipedia:** [Thermal effusivity](https://en.wikipedia.org/wiki/Thermal_effusivity). It says: “the temperature at the contact surface Tₘ will be a weighted mean based on their relative effusivities.”

**Sources:** none listed.

### Area weighting makes view factors reciprocal

**Remember:** The view factor from surface 1 to 2 is the fraction of uniform cosine-law diffuse power emitted by 1 that reaches 2 directly through transparent space.

*True by definition.* MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The view factor from surface 1 to surface 2 is the fraction of the power emitted by surface 1 that reaches surface 2 directly. Surface 1 emits diffusely: equally per unit area, with cosine-law intensity, into transparent space.

**Problem.** For two diffusely emitting surfaces, each view factor times its emitting area is unchanged when the surfaces swap roles.

**How the definition helps.** The view factor times the emitting area is a double integral of cos θ₁ cos θ₂/(πr²) over mutually visible point pairs (our own calculation). Here r is the distance between the points, and θ₁, θ₂ are the angles from the surface normals to the line joining them. This kernel is symmetric in the two points, so swapping the surfaces leaves area times view factor unchanged (our own proof). The physical step derives the kernel from diffuse emission and straight rays.

**Wikipedia:** [View factor](https://en.wikipedia.org/wiki/View_factor). It says: “Aᵢ Fᵢ→ⱼ = Aⱼ Fⱼ→ᵢ”

**Sources:** none listed.

### Radiosity linearizes enclosure radiation

**Remember:** Radiosity is the total radiant power leaving a surface per unit area, counting both emitted and reflected radiation.

*Makes the theorem clean to state or prove.* MSC 80A21 (Radiative heat transfer). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Radiosity is all radiant power leaving a surface per unit area, emitted plus reflected. A diffuse surface sends out radiation equally bright in every direction, whatever direction the incoming radiation came from.

**Problem.** Consider an enclosure of opaque surfaces at known temperatures in a transparent medium, each emitting and reflecting diffusely with wavelength-independent properties and uniform radiosity. Then the unknown radiosities satisfy a linear system.

**How the definition helps.** Diffuse surfaces send out radiosity equally in every direction, so each surface receives a sum of radiosities weighted by view factors (our own explanation). A view factor is the fraction of power leaving one surface that reaches another. Each radiosity is the surface’s emission plus a fixed fraction of that sum, so each equation is linear (our own).

**Wikipedia:** [Radiosity (radiometry)](https://en.wikipedia.org/wiki/Radiosity_%28radiometry%29). It says: “this summation for each surface will generate N linear equations with N unknown radiosities”

**Sources:** none listed.

### Gibbs energy gives coexistence slopes

**Remember:** Molar Gibbs energy is g = u + Pv − Ts, satisfying dg = v dP − s dT, and two phases coexist when their molar Gibbs energies match.

*True by definition.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The molar Gibbs energy of a pure substance is g = u + Pv − Ts, with energy u, volume v and entropy s per mole. As a function of temperature T and pressure P it satisfies dg = v dP − s dT. Two phases coexist when their molar Gibbs energies are equal (our own account).

**Problem.** Suppose two phases coexist along a smooth pressure curve P(T). Wherever their molar volumes differ, its slope is Δs/Δv, with both differences taken in the same phase order.

**How the definition helps.** Equal Gibbs energies change at the same rate along the curve, so v₁ dP − s₁ dT = v₂ dP − s₂ dT (our own argument). Rearranging gives Δv dP = Δs dT (our own calculation).

**Wikipedia:** [Clausius–Clapeyron relation](https://en.wikipedia.org/wiki/Clausius%E2%80%93Clapeyron_relation). It says: “Their chemical potentials are related by μα = μβ.”

**Sources:** none listed.

### Energy change minus work defines heat

**Remember:** Heat into a closed body at rest is Q = ΔU − W, the internal energy change ΔU minus the work W done on the body.

*True by definition. Confidence: medium.* MSC 80A05 (Foundations of thermodynamics and heat transfer), 80A10. arXiv physics.class-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Heat into a closed body at rest is the energy change that work does not explain: Q = ΔU − W. Here W is the work done on the body in the actual process. The internal energy change ΔU between two equilibrium states is the work of any adiabatic process between them.

**Problem.** For every process of a closed body at rest between equilibrium states, the first law ΔU = Q + W holds. Heat is not taken as a primitive quantity.

**How the definition helps.** Rearranging the definition gives ΔU = Q + W. The physical input is that all adiabatic processes between the same states take the same work, so ΔU is well defined (our own reading).

**Wikipedia:** [Heat](https://en.wikipedia.org/wiki/Heat). It says: “Although Carathéodory himself did not state such a definition, following his work it is customary in theoretical studies to define heat”

**Sources:**

- [Carathéodory, C. (1909). Untersuchungen über die Grundlagen der Thermodynamik. Mathematische Annalen 67, 355–386.](https://doi.org/10.1007/BF01450409)

### Entropy inversion preserves stability

**Remember:** When entropy S(E,x) increases strictly with energy E, the inverse energy function E(S,x) gives the energy where entropy equals S.

*Makes the theorem clean to state or prove.* MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let equilibrium entropy S(E,x) increase strictly with energy E, with x the other variables. The inverse energy function E(S,x) is the energy at which the entropy equals S. Its graph is the entropy graph with the roles of energy and entropy swapped (our own).

**Problem.** Suppose S is continuously differentiable and concave on an open convex domain, with positive energy derivative. Its inverse energy function is convex on every convex subset of its domain.

**How the definition helps.** Take a chord between two points of the graph; concavity puts the entropy graph above it (our own proof). Because entropy increases with energy, reaching the chord’s entropy needs at most the chord’s energy, which is convexity of the energy function (our own argument).

**Paper or page:** [A note on relations between convexity and concavity of thermodynamic functions](https://arxiv.org/abs/2510.24440v1). It says: “If ϕᵤ₁(u)&gt;0 for all u∈D, then we can use the same transformation but the properties are switched,”

**Sources:**

- [Mária Lukáčová-Medvid’ová, Ferdinand Thein, Gerald Warnecke and Yuhuan Yuan, A note on relations between convexity and concavity of thermodynamic functions](https://arxiv.org/abs/2510.24440v1)

### Exergy measures lost useful work

**Remember:** Exergy of a closed, fixed-composition system at rest is U + P₀V − T₀S minus its equilibrium value with surroundings at P₀ and T₀.

*True by definition.* MSC 80A10 (Classical and relativistic thermodynamics). arXiv physics.class-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Exergy of a closed system at rest, of fixed composition, is U + P₀V − T₀S minus its value at equilibrium with the surroundings. Here U, V and S are internal energy, volume and entropy, and T₀ and P₀ are the temperature and pressure of the surroundings. The term P₀V accounts for work against the surroundings, and T₀S for heat exchanged with them (our own).

**Problem.** When heat exchange is only with the surroundings at T₀, the exergy drop equals the useful work delivered plus T₀ times the entropy generated. Useful work excludes the work against the pressure of the surroundings.

**How the definition helps.** The energy balance gives useful work −ΔU − P₀ΔV + Q, for heat Q from the surroundings (our own calculation). The entropy balance gives Q = T₀(ΔS − S<sub>gen</sub>), with S<sub>gen</sub> the entropy generated (our own calculation). Combining them, the exergy drop is useful work plus T₀S<sub>gen</sub>, and the second law makes S<sub>gen</sub> ≥ 0.

**Wikipedia:** [Exergy](https://en.wikipedia.org/wiki/Exergy). It says: “exergy is always destroyed when a process is non-ideal or irreversible”

**Sources:**

- [Joaquim Anacleto, Lost work and exergy: two views of the same concept](https://doi.org/10.1088/1361-6404/ad2101)

### Entropy forces give transport positivity

**Remember:** For a conserved flux crossing unit area per time, its thermodynamic force is the gradient of entropy density's derivative with respect to its density.

*True by definition.* MSC 80A17 (Thermodynamics of continua). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A flux is the amount of a conserved quantity crossing unit area per unit time. Its thermodynamic force is the gradient of the derivative of entropy density with respect to that quantity’s density. For energy, the force is the gradient of 1/T, with T the temperature.

**Problem.** Near equilibrium, suppose fluxes depend linearly on independently variable thermodynamic forces through a matrix L. The second law requires that the symmetric part of L have a nonnegative quadratic form.

**How the definition helps.** With these forces, entropy production is the sum of fluxes times forces. For linear fluxes J = LX it is the quadratic form XᵀLX, which the second law makes nonnegative for every choice of forces (our own explanation). The antisymmetric part of L contributes zero, so the condition falls on the symmetric part (our own).

**Wikipedia:** [Onsager reciprocal relations](https://en.wikipedia.org/wiki/Onsager_reciprocal_relations). It says: “since the entropy production must be non-negative, the Onsager matrix of phenomenological coefficients L₍αβ₎ is a positive semi-definite matrix.”

**Sources:**

- [Lars Onsager, Reciprocal Relations in Irreversible Processes. I.](https://doi.org/10.1103/physrev.37.405)

### A common tangent gives equal areas

**Remember:** The convex envelope of molar Helmholtz energy f(v) is the largest convex function below f(v), giving a straight tangent segment across coexistence.

*True by definition.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** At fixed temperature, the convex envelope of the molar Helmholtz free energy f(v) is the largest convex function below its graph. It is the free energy when mixtures of phases are allowed. On a coexistence interval the envelope is a straight line that touches the graph at the two pure phases.

**Problem.** If that line touches the graph at two smooth points, its negative slope is the coexistence pressure. The signed areas between the original pressure curve −f′(v) and this pressure cancel on the interval.

**How the definition helps.** Between the two touching points, the free energy difference is minus the coexistence pressure times the volume change (our own proof). It is also minus the integral of the pressure curve, since pressure is minus the volume derivative of f (our own proof). Equating these gives zero signed area (our own). The straight line is justified by mixing bulk phases with negligible interface energy (our own).

**Wikipedia:** [Maxwell construction](https://en.wikipedia.org/wiki/Maxwell_construction). It says: “This line is the one for which the two areas, I and II, shown in the figure, are equal.”

**Sources:** none listed.

### Chemical potential drives phase separation

**Remember:** For free energy E(c) = ∫\[f(c) + κ\|∇c\|²/2\] dV of a periodic concentration c, chemical potential μ = f′(c) − κΔc gives first-order change ∫μh dV.

*True by definition.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The free energy of a periodic concentration c is E(c) = ∫\[f(c) + κ\|∇c\|²/2\] dV, with differentiable f and constant κ &gt; 0. The chemical potential μ is the derivative of E: changing c by a small periodic h changes E by ∫μh dV to first order. Integration by parts gives μ = f′(c) − κΔc.

**Problem.** Suppose concentration changes only by flow with flux −M∇μ, where M is a nonnegative coefficient measuring mobility. For a smooth solution with periodic boundaries, E cannot increase.

**How the definition helps.** The rate of change of E is ∫μ ∂ₜc dV, and the flux law with periodic boundaries turns this into −∫M\|∇μ\|² dV, which is at most zero (our own calculation). So the flow moves concentration downhill in free energy.

**Wikipedia:** [Cahn–Hilliard equation](https://en.wikipedia.org/wiki/Cahn%E2%80%93Hilliard_equation). It says: “The proof relies essentially on the existence of a Lyapunov functional.”

**Sources:**

- [John W. Cahn and John E. Hilliard, Free Energy of a Nonuniform System. I. Interfacial Free Energy](https://doi.org/10.1063/1.1744102)

### Independent components fix phase counts

**Remember:** The number of components C is the fewest independent constituents expressing every phase's composition, equaling S − R for S species and R independent reactions.

*Rules out counterexamples.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv cond-mat.stat-mech. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The number of components C is the fewest independent chemical constituents that can express every phase’s composition. With S species, R independent reactions and no other composition constraints, C = S − R.

**Problem.** At regular equilibrium with temperature and pressure as the only external controls, F = C − P + 2, where P counts phases. F counts the freely variable properties that do not depend on system size, such as temperature or composition.

**How the definition helps.** There are P(C − 1) composition variables and two controls, against C(P − 1) equilibrium conditions, which gives F = C − P + 2 (our own count). For calcium carbonate, calcium oxide and carbon dioxide, one reaction leaves two components and one freedom; counting three species would wrongly give two.

**Wikipedia:** [Phase rule](https://en.wikipedia.org/wiki/Phase_rule). It says: “the minimum number of independent species necessary to define the composition of all phases of the system.”

**Sources:** none listed.

### Stored latent heat gives the interface law

**Remember:** Enthalpy per unit volume is the conserved energy density of a melting material, jumping by the latent heat L from solid to liquid at the melting temperature.

*True by definition.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv physics.class-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The enthalpy per unit volume is the conserved energy density of a melting material. At the melting temperature its liquid value exceeds its solid value by the latent heat L per unit volume. So melting a region costs L per unit volume even though its temperature does not change (our own).

**Problem.** For smooth phases and a smooth melting front at the melting temperature, conservation of enthalpy in integral form gives the Stefan condition. It says that the heat flux jump across the front equals L times the front’s normal speed.

**How the definition helps.** Crossing the front changes enthalpy by L per unit volume, so a front that moves at normal speed V absorbs LV per unit area and time. Energy conservation across a thin layer around the front makes the net heat flux into the front equal that rate (our own derivation). That is the Stefan condition, so no separate boundary law is needed (our own).

**Wikipedia:** [Stefan problem](https://en.wikipedia.org/wiki/Stefan_problem). It says: “the discontinuity of heat flux at the boundary must be accounted for by the rate of latent heat release”

**Sources:** none listed.

### Heat polynomials satisfy diffusion automatically

**Remember:** The nth heat polynomial is n! times the coefficient of zⁿ in the power series expansion of exp(zx + z²t).

*True by definition.* MSC 80A23 (Inverse problems in thermodynamics and heat transfer). arXiv math.NA, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The nth heat polynomial is n factorial times the coefficient of zⁿ in the power series of exp(zx + z²t).

**Problem.** Every finite linear combination of heat polynomials solves the heat equation ∂ₜu = ∂ₓ²u.

**How the definition helps.** Both ∂ₜ and ∂ₓ² multiply exp(zx + z²t) by z², so it solves the heat equation, and comparing coefficients of zⁿ gives the same for each heat polynomial (our own calculation). Linearity extends this to every finite linear combination.

**Paper or page:** [A collocation heat polynomials method for one-dimensional inverse Stefan problems](https://arxiv.org/abs/2410.19397v1). It says: “This method constructs an approximate solution as a linear combination of heat polynomials, which satisfies the heat equation, with the coefficients determined using the collocation method.”

**Sources:**

- [Orazbek Narbek, Samat A. Kassabek, Targyn Nauryz, A collocation heat polynomials method for one-dimensional inverse Stefan problems](https://arxiv.org/abs/2410.19397v1)
- [P. C. Rosenbloom and D. V. Widder, Expansions in terms of heat polynomials and associated functions](https://doi.org/10.1090/s0002-9947-1959-0107118-2)

### Adiabatic comparisons calibrate entropy

**Remember:** Using adiabatic weight-only reachability X ≺ Y and reference states A ≺ B, entropy S(X) is the supremum of λ where (1 − λ)A + λB can reach X.

*Makes the theorem clean to state or prove.* MSC 80A05 (Foundations of thermodynamics and heat transfer). arXiv cond-mat.stat-mech. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Write X ≺ Y when state X can reach state Y adiabatically, by a process whose only external change is a weight displacement. Fix reference states A ≺ B such that B cannot reach A. For X between them, the entropy S(X) is the least upper bound of fractions λ such that (1 − λ) of A plus λ of B can reach X.

**Problem.** Assume the Lieb–Yngvason axioms for accessible processes and comparability of states in the relevant scaled and combined systems. On the calibrated interval, X ≺ Y exactly when S(X) ≤ S(Y).

**How the definition helps.** Entropy measures how much of the higher reference a state can be made from, so accessibility becomes a comparison of numbers (our own explanation). If X ≺ Y, any mixture that reaches X also reaches Y, so S(X) ≤ S(Y). The converse needs the axioms for splitting, scaling, combining and comparability.

**Wikipedia:** [Adiabatic accessibility](https://en.wikipedia.org/wiki/Adiabatic_accessibility). It says: “The entropy has the property that S(X) ≤ S(Y) if and only if X ≺ Y”

**Sources:**

- [Elliott H. Lieb and Jakob Yngvason, The physics and mathematics of the second law of thermodynamics](https://doi.org/10.1016/s0370-1573(98)00082-9)

### Freezing time smooths front jumps

**Remember:** The freezing time s(x) is the first time the freezing front reaches or passes position x, turning front jumps into flat stretches.

*Makes the theorem clean to state or prove.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv math.AP, math.PR. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The freezing time s(x) is the first time the freezing front reaches or passes position x. It describes the front in place of the front position as a function of time. A jump of the front becomes a flat stretch of positions with the same freezing time, so s stays an ordinary function.

**Problem.** Take the paper’s physical front, whose initial profile is a probability density on the nonnegative half-line. Its freezing time has a continuous derivative between the initial and limiting front positions, and derivatives of all orders outside a countable relatively closed set.

**How the definition helps.** Positions swallowed in a jump get the same freezing time, so jumps no longer break the description (our own explanation). The hard part is regularity at the ends of flat stretches and other singular points (our own). The proof uses an obstacle problem, an equation with a nonnegativity constraint on integrated temperature (our own).

**Paper or page:** [Free boundary regularity and well-posedness of physical solutions to the supercooled Stefan problem](https://arxiv.org/abs/2506.18741v1). It says: “(Λ₀, α) ∖ R is countable, with s ∈ C∞(R).”

**Sources:**

- [Sebastian Munoz, Free boundary regularity and well-posedness of physical solutions to the supercooled Stefan problem](https://arxiv.org/abs/2506.18741v1)

### Integrated heat reveals melting regions

**Remember:** The integrated temperature w(t,x) integrates temperature above melting at x from time 0 to t, making the melted region the set w &gt; 0.

*Makes the theorem clean to state or prove.* MSC 80A22 (Stefan problems, phase changes, etc.). arXiv math.AP, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The integrated temperature w(t,x) of the paper’s melting solution is the temperature above melting at position x, integrated from time zero to t. It is positive exactly where melting has happened by time t, so the melted region is the set where w &gt; 0.

**Problem.** Assume unit latent heat, initial enthalpy μ bounded, compactly supported and above one on its support, and spatial heat operator D, a fractional Laplacian. Then the integrated temperature satisfies min(∂ₜw + Dw + 1 − μ, w) = 0, with w initially zero.

**How the definition helps.** The equation says that w ≥ 0, that the integrated heat balance ∂ₜw + Dw + 1 − μ is at least zero, and that it is zero where w &gt; 0 (our own explanation). So the moving boundary needs no separate tracking. The authors prove this equation for the evolution they construct.

**Paper or page:** [The Nonlocal Stefan Problem via a Martingale Transport](https://arxiv.org/abs/2310.04640v3). It says: “w(t,x) ≔ ∫₀ᵗ η(s,x) ds solves the parabolic obstacle problem”

**Sources:**

- [Raymond Chu, Inwon Kim, Young-Heon Kim, Kyeongsik Nam, The Nonlocal Stefan Problem via a Martingale Transport](https://arxiv.org/abs/2310.04640v3)
