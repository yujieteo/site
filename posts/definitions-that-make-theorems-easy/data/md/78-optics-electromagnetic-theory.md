### Electrostatic potential reduces static fields to scalar PDEs

**Remember:** Writing static E = −∇φ makes work path-independent and reduces electrostatics to scalar Poisson PDEs.

*True by definition.* Rank \#683. MSC 78A30 (Electro- and magnetostatics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The electrostatic potential φ is a scalar field giving potential energy per unit test charge, so the static electric field satisfies E = −∇φ.

**Problem.** Work done by a static electric field depends only on endpoints, and in charge-free regions φ is harmonic, ruling out strict interior minima (Earnshaw's theorem).

**How the definition helps.** Because E is a gradient, line integrals evaluate by the fundamental theorem of calculus to φ(A) − φ(B), making closed-loop work zero automatically (our own). Substituting E = −∇φ into Gauss's law gives −∇²φ = ρ/ε₀, so charge-free regions satisfy ∇²φ = 0 and inherit the maximum principle (our own). The physical work is verifying ∇×E = 0 in electrostatics.

**Wikipedia:** [Electric potential](https://en.wikipedia.org/wiki/Electric_potential). It says: “The difference in electric potential energy U, ΔU = U<sub>B</sub> − U<sub>A</sub>, that a charged particle of charge q would have between two points A and B in a static electric field, equals q times the difference V<sub>B</sub> − V<sub>A</sub> of the electric potentials at A and B”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)

### The Poynting vector turns Maxwell curls into energy balance

**Remember:** Defining electromagnetic power flux as S = E × H turns Maxwell's curl laws directly into local energy conservation.

*True by definition.* Rank \#872. MSC 78A25 (Electromagnetic theory (general)). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Poynting vector S = E × H gives the directional energy flux density (power per unit area) carried by electric field E and magnetic field H.

**Problem.** In a linear nondispersive medium, the rate of decrease of stored electromagnetic energy equals the outgoing flux ∇·S plus the Joule work E·J done on currents (Poynting's theorem).

**How the definition helps.** The vector identity ∇·(E × H) = H·(∇×E) − E·(∇×H) substitutes Maxwell's two curl equations in one line, producing −(H·∂B/∂t + E·∂D/∂t) − E·J (our own). Interpreting the time-derivative terms as energy density gives local energy conservation immediately (our own).

**Wikipedia:** [Poynting vector](https://en.wikipedia.org/wiki/Poynting_vector). It says: “The Poynting vector is used throughout electromagnetics in conjunction with Poynting's theorem, the continuity equation expressing conservation of electromagnetic energy, to calculate the power flow in electromagnetic fields.”

**Sources:**

- J. H. Poynting, On the Transfer of Energy in the Electromagnetic Field (1884)

### Displacement current restores charge conservation and waves

**Remember:** Adding displacement current ∂D/∂t to Ampère's law restores charge conservation and creates light waves.

*Makes the theorem clean to state or prove.* Rank \#1394. MSC 78A25 (Electromagnetic theory (general)), 78A40. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The displacement current density is ∂D/∂t, the time rate of change of the electric displacement field added to conduction current J in the Ampère–Maxwell law ∇×H = J + ∂D/∂t.

**Problem.** The amended Ampère–Maxwell law is consistent with local charge conservation ∂ρ/∂t + ∇·J = 0 and implies that source-free E and B satisfy the wave equation at speed c = 1/√(ε₀μ₀).

**How the definition helps.** Taking the divergence of ∇×H = J + ∂D/∂t yields 0 = ∇·J + ∂(∇·D)/∂t = ∇·J + ∂ρ/∂t by Gauss's law, fixing Ampère's inconsistency for changing charges (our own). In vacuum, taking the curl of Faraday's and Ampère–Maxwell's laws couples ∂E/∂t and ∂B/∂t directly into the wave equation (our own).

**Wikipedia:** [Displacement current density](https://en.wikipedia.org/wiki/Displacement_current_density). It says: “In his 1865 paper A Dynamical Theory of the Electromagnetic Field Maxwell used this amended version of Ampère's circuital law to derive the electromagnetic wave equation.”

**Sources:**

- J. C. Maxwell, A Dynamical Theory of the Electromagnetic Field (1865)

### Stationary travel time includes nonminimal rays

**Remember:** Defining rays by stationary rather than least travel time yields equal-angle reflection even on concave mirrors.

*Makes the theorem clean to state or prove.* Rank \#1449. MSC 78A05 (Geometric optics), 49S05. arXiv physics.optics, math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A geometric ray is a path whose travel time is stationary, meaning its first-order change vanishes under small path changes with fixed endpoints. This replaces the least-time rule, so it also covers rays whose time is not a minimum.

**Problem.** At a smooth mirror in a uniform medium, a reflected ray makes equal angles with the surface normal, even when nearby paths take less time.

**How the definition helps.** Moving the reflection point along the mirror changes travel time by the difference of the two rays’ tangential direction components, so stationarity makes the angles equal (our own). On a strongly concave mirror nearby paths can take less time, yet the stationary rule still gives the ray.

**Wikipedia:** [Fermat's principle](https://en.wikipedia.org/wiki/Fermat%27s_principle). It says: “In order to be true in all cases, this statement must be weakened by replacing the "least" time with a time that is "stationary”

**Sources:** none listed.

### Phasors turn time-harmonic wave PDEs into Helmholtz algebra

**Remember:** Encoding a sinusoid as a complex amplitude times exp(−iωt) replaces every time derivative ∂/∂t with −iω.

*True by definition.* Rank \#1732. MSC 78A40 (Waves and radiation in optics and electromagnetic theory), 78A55. arXiv physics.class-ph, physics.optics. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A phasor is the complex amplitude E₀ of a single-frequency sinusoidal field E(r, t) = Re(E₀(r) exp(−iωt)), encoding both peak amplitude and initial phase in one complex quantity.

**Problem.** For any linear time-invariant medium at fixed angular frequency ω, Maxwell's time-dependent PDEs reduce to time-independent algebraic/Helmholtz equations in the phasors.

**How the definition helps.** Differentiating exp(−iωt) simply multiplies by −iω, and linearity lets the common time factor cancel before taking real parts at the end (our own). All time evolution disappears, reducing wave and network analysis to complex linear algebra.

**Wikipedia:** [Phasor](https://en.wikipedia.org/wiki/Phasor). It says: “A linear combination of such functions can be represented as a linear combination of phasors (known as phasor arithmetic or phasor algebra) and the time/frequency dependent factor that they all have in common.”

**Sources:**

- C. P. Steinmetz, Complex Quantities and Their Use in Electrical Engineering (1893)

### Electric displacement absorbs bound charges from Gauss's law

**Remember:** Combining field and polarization into D = ε₀E + P cancels bound charges so Gauss's law sees only free charge.

*True by definition.* Rank \#2831. MSC 78A25 (Electromagnetic theory (general)), 78A30. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The electric displacement field D = ε₀E + P adds the polarization density P to the vacuum electric flux ε₀E.

**Problem.** In any dielectric medium, the divergence of D equals the free charge density ρ<sub>free</sub> alone, with bound polarization charge eliminated.

**How the definition helps.** Since bound charge density equals −∇·P, adding P to ε₀E cancels the bound term from ε₀∇·E = ρ<sub>free</sub> + ρ<sub>bound</sub> identically, leaving ∇·D = ρ<sub>free</sub> (our own). The material physics moves into the constitutive relation linking P to E.

**Wikipedia:** [Electric displacement field](https://en.wikipedia.org/wiki/Electric_displacement_field). It says: “It accounts for the electromagnetic effects of polarization and that of an electric field, combining the two in an auxiliary field.”

**Sources:**

- J. C. Maxwell, A Treatise on Electricity and Magnetism (1873)

### Wave impedance unifies reflection and impedance matching

**Remember:** Defining wave impedance Z = E\_⊥/H\_⊥ gives universal reflection (Z₂ − Z₁)/(Z₂ + Z₁), vanishing when Z₁ = Z₂.

*True by definition.* Rank \#3921. MSC 78A40 (Waves and radiation in optics and electromagnetic theory), 78A50. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The wave impedance Z of an electromagnetic wave is the ratio of its transverse electric field to its transverse magnetic field; for a plane wave in a homogeneous medium, Z = √(μ/ε).

**Problem.** At normal incidence between two media of wave impedances Z₁ and Z₂, the reflection amplitude is (Z₂ − Z₁)/(Z₂ + Z₁), so matching Z₁ = Z₂ eliminates reflection completely.

**How the definition helps.** Writing tangential H as ±E/Z turns continuity of tangential E and H across the interface into two scalar equations E<sub>i</sub> + E<sub>r</sub> = E<sub>t</sub> and (E<sub>i</sub> − E<sub>r</sub>)/Z₁ = E<sub>t</sub>/Z₂ (our own). Solving gives E<sub>r</sub>/E<sub>i</sub> = (Z₂ − Z₁)/(Z₂ + Z₁) identically across plane waves, waveguides, and transmission lines (our own).

**Wikipedia:** [Wave impedance](https://en.wikipedia.org/wiki/Wave_impedance). It says: “The wave impedance of an electromagnetic wave is the ratio of the transverse components of the electric and magnetic fields (the transverse components being those at right angles to the direction of propagation).”

**Sources:**

- S. A. Schelkunoff, The Impedance Concept and Its Application to Problems of Reflection, Refraction, Shielding and Power Absorption (1938)

### Group velocity tracks wave-packet envelopes directly

**Remember:** Defining group velocity as v<sub>g</sub> = dω/dk makes the envelope of a narrowband wave packet move rigidly at speed v<sub>g</sub>.

*True by definition.* Rank \#4019. MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics, physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The group velocity of a dispersive wave with dispersion relation ω(k) is the derivative v<sub>g</sub> = dω/dk (or gradient ∇<sub>k</sub> ω in higher dimensions).

**Problem.** To first order in bandwidth, the modulation envelope of a narrowband wave packet in a dispersive medium travels without distortion at velocity v<sub>g</sub>.

**How the definition helps.** Expanding ω(k) ≈ ω₀ + v<sub>g</sub>(k − k₀) turns the Fourier superposition integral into the carrier wave times an envelope evaluated at x − v<sub>g</sub> t (our own). All higher dispersion effects move into the quadratic term d²ω/dk², which governs pulse spreading (our own).

**Wikipedia:** [Group velocity](https://en.wikipedia.org/wiki/Group_velocity). It says: “The group velocity of a wave is the velocity with which the overall envelope shape of the wave's amplitudes—known as the modulation or envelope of the wave—propagates through space.”

**Sources:**

- L. Brillouin, Wave Propagation and Group Velocity (1960)

### Image charges solve conductor boundaries by uniqueness

**Remember:** Placing fictitious charges outside the domain to match boundary potentials solves conductor PDEs by uniqueness.

*True by definition.* Rank \#7345. MSC 78A30 (Electro- and magnetostatics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The method of image charges replaces conducting boundaries with fictitious point or line charges placed outside the region of interest so their combined free-space potential matches the boundary conditions.

**Problem.** Whenever the image potential satisfies Poisson's equation with the true interior charges and matches the prescribed conductor potentials on all boundaries, it is the exact electrostatic potential throughout the region.

**How the definition helps.** By the uniqueness theorem for Poisson's equation, matching both interior charge density and boundary potentials leaves only one possible solution, so any explicit image superposition that hits the boundary values is automatically exact (our own). All the work moves to choosing symmetric image positions and strengths outside the physical region.

**Wikipedia:** [Method of image charges](https://en.wikipedia.org/wiki/Method_of_image_charges). It says: “The validity of the method of image charges rests upon a corollary of the uniqueness theorem, which states that the electric potential in a volume V is uniquely determined if both the charge density throughout the region and the value of the electric potential on all boundaries are specified.”

**Sources:**

- D. J. Griffiths, Introduction to Electrodynamics, 4th ed. (2013)

### Complementary screens equate diffraction patterns by superposition

**Remember:** Pairing complementary screens whose openings sum to an open plane equates their off-axis diffraction.

*True by definition.* Rank \#9976. MSC 78A45 (Diffraction, scattering), 78A10. arXiv physics.optics. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two flat diffracting screens are complementary if the open apertures of one coincide exactly with the opaque regions of the other.

**Problem.** Away from the unobstructed forward beam, two complementary screens produce identical scalar diffraction intensity patterns (Babinet's principle).

**How the definition helps.** By linearity of the wave equation, the diffracted fields of the two complementary screens add to the unobstructed field U₀: U₁ + U₂ = U₀ (our own). Everywhere outside the forward beam where U₀ = 0, U₁ = −U₂, so their squared magnitudes \|U₁\|² and \|U₂\|² are identical (our own).

**Wikipedia:** [Babinet's principle](https://en.wikipedia.org/wiki/Babinet%27s_principle). It says: “Babinet's principle states that the diffraction pattern from an opaque body is identical to that from an aperture (a hole in a screen) of the same size and shape except for the overall forward beam intensity.”

**Sources:**

- J. Babinet, Mémoires d'optique météorologique (1837)

### Principal planes collapse thick optics to the thin-lens law

**Remember:** Measuring distances from unit-magnification principal planes reduces any lens stack to the thin-lens law.

*True by definition.* Rank \#11450. MSC 78A05 (Geometric optics). arXiv physics.optics. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In Gaussian optics, the two principal planes of a centered optical system are the pair of conjugate transverse planes with unit lateral magnification, and the focal points are where parallel rays focus.

**Problem.** Measured from the front and back principal planes, object distance s<sub>o</sub> and image distance s<sub>i</sub> of any multi-element centered lens system in air obey the thin-lens equation 1/s<sub>o</sub> + 1/s<sub>i</sub> = 1/f.

**How the definition helps.** Because every ray entering the first principal plane at height h exits the second at the exact same height h, the entire interior space between the principal planes acts like zero thickness (our own). Geometric ray construction then mirrors a single thin lens identically (our own).

**Wikipedia:** [Cardinal point (optics)](https://en.wikipedia.org/wiki/Cardinal_point_%28optics%29). It says: “For ideal systems, the basic imaging properties such as image size, location, and orientation are completely determined by the locations of the cardinal points.”

**Sources:**

- C. F. Gauss, Dioptrische Untersuchungen (1841)

### Fresnel zones turn aperture diffraction into an alternating sum

**Remember:** Slicing a wavefront into half-wavelength Fresnel zones makes adjacent rings cancel to half the first zone.

*True by definition.* Rank \#11500. MSC 78A10 (Physical optics), 78A45. arXiv physics.optics. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fresnel zones partition a wavefront into concentric annular regions whose optical path length from source to receiver increases by half a wavelength λ/2 from each zone to the next.

**Problem.** Adjacent Fresnel zones arrive 180° out of phase with slowly decreasing amplitudes, so an unobstructed wave equals half the first zone's amplitude while blocking alternate zones focuses light constructively.

**How the definition helps.** Each half-wavelength step flips the phase sign, turning the diffraction integral into an alternating series A₁ − A₂ + A₃ − ⋯ whose sum pairs to A₁/2 when amplitudes taper smoothly (our own). Masking even or odd zones removes the negative terms, creating a Fresnel zone plate that focuses light (our own).

**Wikipedia:** [Fresnel zone](https://en.wikipedia.org/wiki/Fresnel_zone). It says: “The size of the calculated Fresnel zone at any particular distance from the transmitter and receiver predicts whether obstructions or discontinuities along the path will cause significant interference.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics, 7th ed. (1999)

### The Smith chart turns line propagation into pure rotation

**Remember:** Mapping impedance z to reflection Γ = (z−1)/(z+1) maps passive lines to a disk where propagation rotates.

*True by definition.* Rank \#12176. MSC 78A55 (Technical applications of optics and electromagnetic theory). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Smith chart maps the complex normalized impedance z (with Re z ≥ 0) onto the closed unit disk via the Möbius transformation Γ = (z − 1)/(z + 1), the complex reflection coefficient.

**Problem.** Moving distance d along a lossless transmission line rotates Γ by angle −2βd at constant radius \|Γ\|, mapping constant-resistance and constant-reactance lines to orthogonal circular arcs.

**How the definition helps.** In reflection coordinates, forward and backward waves pick up opposite phases exp(±iβd), so their ratio Γ simply multiplies by exp(−2iβd) instead of following a complicated tangent formula (our own). As a Möbius map, Γ sends the right half-plane onto the unit disk and lines to circles (our own).

**Wikipedia:** [Smith chart](https://en.wikipedia.org/wiki/Smith_chart). It says: “It plots a complex reflection coefficient (Γ) on a grid of normalized electrical impedance (z).”

**Sources:**

- P. H. Smith, Transmission Line Calculator, Electronics 12 (1939) 29–31

### Normal power fractions sum to one

**Remember:** Defining reflectance and transmittance as normal energy-flux fractions makes energy conservation read R + T = 1.

*True by definition.* Rank \#12909. MSC 78A10 (Physical optics). arXiv physics.optics. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Reflectance and transmittance are the fractions of incident power that the interface reflects and transmits. Power here is normal power, the normal component of a wave’s time-averaged energy flow per unit area. Counting normal power, not field amplitude, includes the impedance and angle factors.

**Problem.** Consider one plane wave striking a flat boundary between lossless homogeneous dielectrics, with nonzero incident power across it. With no surface sources, reflectance plus transmittance equals one.

**How the definition helps.** At a source-free lossless interface, energy conservation makes the incident normal power equal the reflected plus the transmitted normal power (our own). Dividing by the incident power gives the sum. Squared field ratios alone omit the impedance and angle factors.

**Wikipedia:** [Fresnel equations](https://en.wikipedia.org/wiki/Fresnel_equations). It says: “the ratio of transmitted power to incident power in the direction normal to the interface”

**Sources:** none listed.

### Electromagnetic potentials satisfy homogeneous Maxwell equations

**Remember:** Defining the field two-form as F = dA makes both homogeneous Maxwell equations hold automatically via d² = 0.

*True by definition.* Rank \#1195. MSC 78A25 (Electromagnetic theory (general)), 35Q61, 58A10. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The field strength of a smooth electromagnetic potential one-form A on spacetime is its exterior derivative F = dA.

**Problem.** Every field strength F = dA satisfies the homogeneous Maxwell equations dF = 0. In vector form, magnetic fields have zero divergence, and a changing magnetic field induces electric circulation.

**How the definition helps.** Applying d twice gives zero, so dF = d(dA) = 0 and both equations hold automatically. The converse uses the Poincaré lemma, which gives a potential for a closed form on a contractible region (our own). A global potential can fail to exist when magnetic flux through a closed surface is nonzero (our own).

**nLab:** [electromagnetic field](https://ncatlab.org/nlab/show/electromagnetic+field). It says: “Maxwell's equations say that (using the experimentally observed absence of net magnetic charge) the field strength of electromagnetism is a closed differential 2-form on spacetime;”

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “Faraday's law and Gauss's law for magnetism (the homogeneous equations) turn out to be identically true for any potentials.”

**Sources:** none listed.

### The electromagnetic tensor makes Maxwell's equations Lorentz covariant

**Remember:** Packing E and B into one antisymmetric spacetime tensor F makes Maxwell's equations visibly Lorentz covariant.

*True by definition.* Rank \#1241. MSC 78A25 (Electromagnetic theory (general)), 83A05. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The electromagnetic tensor F is the antisymmetric tensor that holds the electric field E and the magnetic field B. In inertial coordinates with x⁰ = ct, F⁰ⁱ = Eᵢ/c and (F²³, F³¹, F¹²) = B. The four-current (cρ, j) holds the charge density ρ and the current density j.

**Problem.** If the fields and sources satisfy Maxwell’s equations in one inertial frame, the transformed ones satisfy them in every inertial frame. Lorentz transformations relate these frames and preserve the spacetime interval.

**How the definition helps.** In F and the four-current, Maxwell’s equations are tensor equations, and a Lorentz transformation changes both sides by the same rule. So a tensor equation that holds in one frame holds in all. With separate electric and magnetic vectors one must check by hand how they mix. The work is checking that the tensor equations reproduce the four vector equations (our own).

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field), [Covariant formulation of classical electromagnetism](https://en.wikipedia.org/wiki/Covariant_formulation_of_classical_electromagnetism). It says: “Maxwell's equations are exactly consistent with special relativity—i.e., if they are valid in one inertial reference frame, then they are automatically valid in every other inertial reference frame.”

**Sources:** none listed.

### Lorenz gauge decouples Maxwell potential equations into waves

**Remember:** Fixing zero four-divergence ∇·A + (1/c²)∂φ/∂t = 0 decouples Maxwell's potential equations into covariant wave PDEs.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2150. MSC 78A25 (Electromagnetic theory (general)), 78A40. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Lorenz gauge requires the four-potential to have zero four-divergence, ∇·A + (1/c²)∂φ/∂t = 0, for scalar potential φ and vector potential A.

**Problem.** In the Lorenz gauge, Maxwell's equations for the potentials become separate inhomogeneous wave equations, one for φ and one for each component of A. Their sources are the charge density and the components of the current density, and the form is visibly Lorentz invariant.

**How the definition helps.** The combination ∇·A + (1/c²)∂φ/∂t is exactly the one whose gradient and time derivative couple φ and A in Maxwell’s equations for the potentials (our own). Setting it to zero leaves one wave equation for φ, with source ρ/ε₀ (our own). It leaves one for each component of A, with source μ₀ times the current density (our own). The gauge condition and the wave operator are Lorentz invariant, so the form is visibly invariant.

**Wikipedia:** [Gauge fixing](https://en.wikipedia.org/wiki/Gauge_fixing). It says: “It is unique among the constraint gauges in retaining manifest Lorentz invariance.”

**Sources:**

- [L. Lorenz, On the identity of the vibrations of light with electrical currents, Philosophical Magazine 34 (1867) 287–301](https://doi.org/10.1080/14786446708639882)

### Maxwell's stress tensor turns volume forces into surface flux

**Remember:** Packing quadratic E and B terms into Maxwell's stress tensor turns total Lorentz force into a surface flux.

*True by definition.* Rank \#2497. MSC 78A25 (Electromagnetic theory (general)), 74F15. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Maxwell stress tensor σ<sub>ij</sub> = ε₀E<sub>iE</sub><sub>j</sub> + (1/μ₀)B<sub>iB</sub><sub>j</sub> − ½(ε₀E² + B²/μ₀)δ<sub>ij</sub> encodes electromagnetic momentum flux and stress per unit area.

**Problem.** The total electromagnetic force on all charges and currents inside any volume V equals the surface integral of σ over ∂V minus the time rate of change of field momentum ∫ ε₀(E × B) dV.

**How the definition helps.** Eliminating ρ and J from the Lorentz force density ρE + J × B via Maxwell's equations yields a quadratic expression in E and B that collapses identically into ∇·σ − ε₀ ∂(E × B)/∂t (our own). The divergence theorem then converts the volume force directly into a boundary stress integral (our own).

**Wikipedia:** [Maxwell stress tensor](https://en.wikipedia.org/wiki/Maxwell_stress_tensor). It says: “The elements ij have units of force per unit of area (negative pressure), denoting the force parallel to the ith axis suffered by a surface normal to the jth axis per unit of area.”

**Sources:**

- J. C. Maxwell, A Treatise on Electricity and Magnetism (1873)

### Retarded potentials solve the inhomogeneous wave equation causally

**Remember:** Evaluating sources at retarded time t<sub>r</sub> = t − \|r − r′\|/c writes the exact causal wave-equation solution.

*True by definition.* Rank \#3091. MSC 78A40 (Waves and radiation in optics and electromagnetic theory), 78A25. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The retarded scalar and vector potentials integrate source densities ρ(r′, t<sub>r</sub>) and J(r′, t<sub>r</sub>) divided by 4π\|r − r′\| at the retarded time t<sub>r</sub> = t − \|r − r′\|/c.

**Problem.** In the Lorenz gauge in three spatial dimensions, the retarded potentials satisfy the inhomogeneous electromagnetic wave equations identically and depend solely on sources inside the past light cone.

**How the definition helps.** Shifting time by the light travel delay \|r − r′\|/c matches the causal Green's function δ(t − t′ − \|r − r′\|/c)/(4π\|r − r′\|) of the 3D wave operator (our own). Convolving the source with this Green's function gives both exact PDE satisfaction and strict speed-c causality at once (our own).

**Wikipedia:** [Retarded potential](https://en.wikipedia.org/wiki/Retarded_potential). It says: “The fields propagate at the speed of light c, so the delay of the fields connecting cause and effect at earlier and later times is an important factor”

**Sources:**

- L. Lorenz, On the identity of the vibrations of light with electrical currents (1867)

### Multipole moments separate source shape from far-field decay

**Remember:** Expanding 1/\|r − r′\| in spherical harmonics separates source moments from exact far-field decay r⁻⁽ℓ⁺¹⁾.

*True by definition.* Rank \#3442. MSC 78A30 (Electro- and magnetostatics), 78A25. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The multipole expansion decomposes the potential of a localized charge or current distribution outside a bounding sphere into spherical harmonic terms weighted by multipole moments q<sub>ℓm</sub> integrated over the source.

**Problem.** Outside any sphere enclosing the source, the electrostatic potential converges uniformly to a sum whose ℓ-th angular harmonic decays strictly as r⁻⁽ℓ⁺¹⁾.

**How the definition helps.** Expanding the Green's function 1/\|r − r′\| = ∑ (r′<sup>ℓ</sup> / r<sup>ℓ+1</sup>) P\_ℓ(cos γ) factors source coordinates r′ completely from observation coordinates r (our own). Integrating against ρ(r′) leaves pure numbers q<sub>ℓm</sub> multiplying r⁻⁽ℓ⁺¹⁾ Y<sub>ℓm</sub>(θ, φ), so distant fields depend only on the lowest nonzero moments (our own).

**Wikipedia:** [Multipole expansion](https://en.wikipedia.org/wiki/Multipole_expansion). It says: “Multipole expansions are used frequently in the study of electromagnetic and gravitational fields, where the fields at distant points are given in terms of sources in a small region.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)

### The eikonal function makes rays orthogonal to wavefronts

**Remember:** Defining wavefronts as level sets of S solving \|∇S\| = n makes rays orthogonal trajectories obeying the ray ODE.

*True by definition.* Rank \#3543. MSC 78A05 (Geometric optics), 78M35. arXiv physics.optics, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An eikonal function S(r) in an isotropic medium of refractive index n(r) is a solution to the first-order nonlinear PDE \|∇S(r)\| = n(r), whose level sets are geometric wavefronts.

**Problem.** Curves tangent to ∇S satisfy the geometric ray equation d/ds(n dr/ds) = ∇n and remain orthogonal to every wavefront after arbitrary smooth propagation or refraction (Malus–Dupin theorem).

**How the definition helps.** Since \|∇S\| = n, the unit ray tangent is dr/ds = ∇S/n, automatically perpendicular to the level surfaces of S (our own). Differentiating n dr/ds = ∇S along s gives (dr/ds · ∇)∇S = (∇S · ∇)∇S/n = ∇(\|∇S\|²)/(2n) = ∇n in two lines (our own).

**Wikipedia:** [Eikonal equation](https://en.wikipedia.org/wiki/Eikonal_equation). It says: “Eikonal equations provide a link between physical (wave) optics and geometric (ray) optics.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics, 7th ed. (1999)

### Bilinear source-field reaction makes Lorentz reciprocity immediate

**Remember:** Pairing one source with another's field in ∫ E₁·J₂ dV yields symmetry ∫ E₁·J₂ = ∫ E₂·J₁ for symmetric linear media.

*True by definition.* Rank \#4723. MSC 78A25 (Electromagnetic theory (general)), 78A50. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For two time-harmonic current distributions J₁, J₂ producing fields (E₁, H₁) and (E₂, H₂) in a linear medium with symmetric permittivity and permeability tensors, their reaction is the bilinear integral ∫ E₁·J₂ dV.

**Problem.** In a source-bounded region with symmetric linear tensors, ∫ E₁·J₂ dV = ∫ E₂·J₁ dV (Lorentz reciprocity), forcing mutual impedance matrices to be symmetric and transmit/receive antenna patterns to coincide.

**How the definition helps.** Computing ∇·(E₁ × H₂ − E₂ × H₁) via Maxwell's curl equations cancels all symmetric ε and μ terms identically, leaving E₂·J₁ − E₁·J₂ (our own). Integrating over space where the radiation surface term vanishes yields symmetry of the reaction in one step (our own).

**Wikipedia:** [Reciprocity (electromagnetism)](https://en.wikipedia.org/wiki/Reciprocity_%28electromagnetism%29). It says: “Loosely, it states that the relationship between an oscillating current and the resulting electric field is unchanged if one interchanges the points where the current is placed and where the field is measured.”

**Sources:**

- H. A. Lorentz, Het theorema van Poynting over de energie in het electromagnetisch veld (1896)

### Forward scattering amplitude gives total extinction via interference

**Remember:** Defining the forward scattering amplitude f(0) lets energy conservation equate total extinction to (4π/k) Im f(0).

*True by definition.* Rank \#4819. MSC 78A45 (Diffraction, scattering), 74J20. arXiv physics.optics, physics.class-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The scattering amplitude f(r̂) is the directional complex coefficient of the outgoing spherical wave exp(ikr)/r produced by a unit incident plane wave; f(0) is its value in the exact forward direction.

**Problem.** The total extinction cross section σ<sub>ext</sub> (scattering plus absorption) of any localized obstacle equals (4π/k) Im f(0) (the optical theorem).

**How the definition helps.** Integrating the Poynting flux of incident plus scattered waves over a large sphere leaves an interference cross-term whose oscillatory phase localizes by stationary phase strictly at the forward direction θ = 0 (our own). Energy balance equates power removed from the beam to this forward interference term (our own).

**Wikipedia:** [Optical theorem](https://en.wikipedia.org/wiki/Optical_theorem). It says: “the optical theorem is a general law of wave scattering theory, which relates the zero-angle scattering amplitude to the total cross section of the scatterer.”

**Sources:**

- R. G. Newton, Optical Theorem and Beyond, Am. J. Phys. 44 (1976) 639–642

### Huygens–Fresnel wavelets turn wavefront propagation into linear superposition

**Remember:** Treating each wavefront point as a coherent spherical wavelet turns diffraction and refraction into superposition.

*Makes the theorem clean to state or prove.* Rank \#5773. MSC 78A97 (Mathematically heuristic optics and electromagnetic theory (must also be assigned at least one other classification number in Section 78-XX)), 78A10, 74J20. arXiv physics.optics, physics.class-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Huygens–Fresnel principle models every point on an advancing optical wavefront as a coherent secondary source emitting spherical wavelets weighted by an obliquity factor, whose linear superposition forms the field ahead.

**Problem.** Both the laws of reflection and refraction and the near- and far-field diffraction patterns of apertures follow directly by summing secondary spherical wavelets over the illuminated wavefront.

**How the definition helps.** Decomposing an arbitrary wavefront into elementary spherical Green's-function sources turns wave propagation through apertures into a single linear integral over the opening (our own). Rigorous justification later requires Green's theorem and Kirchhoff–Rayleigh–Sommerfeld boundary conditions to fix the obliquity factor and exclude backward waves (our own).

**Wikipedia:** [Huygens–Fresnel principle](https://en.wikipedia.org/wiki/Huygens%E2%80%93Fresnel_principle). It says: “The Huygens–Fresnel principle (named after Dutch physicist Christiaan Huygens and French physicist Augustin-Jean Fresnel) states that every point on a wavefront is itself the source of spherical wavelets and that the secondary wavelets emanating from different points mutually interfere.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics, 7th ed. (1999)
- J. W. Goodman, Introduction to Fourier Optics, 4th ed. (2017)

### Jones matrices compose optical elements by multiplication

**Remember:** Representing polarization elements as 2×2 Jones matrices turns any cascade of optics into matrix multiplication.

*True by definition.* Rank \#7629. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Jones vector records the two complex transverse electric field amplitudes of a fully polarized beam at one frequency. A linear element that preserves full polarization acts on this vector as a 2 × 2 Jones matrix, that is, as a linear map.

**Problem.** For linear elements represented by Jones matrices in matching bases, the chain’s matrix is their product, with the first element on the right.

**How the definition helps.** Passing through elements in turn composes their linear maps, which is matrix multiplication with the first map on the right (our own). Adjacent elements must use matching bases (our own).

**Wikipedia:** [Jones calculus](https://en.wikipedia.org/wiki/Jones_calculus). It says: “Polarized light is represented by a Jones vector, and linear optical elements are represented by Jones matrices.”

**Sources:**

- [R. Clark Jones, A New Calculus for the Treatment of Optical Systems. I. Description and Discussion of the Calculus (1941)](https://doi.org/10.1364/JOSA.31.000488)

### The coherency matrix bounds the Stokes parameters

**Remember:** Averaging EE† into a positive semidefinite coherency matrix makes det C ≥ 0 enforce the Stokes bound.

*Rules out counterexamples.* Rank \#8367. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The polarization matrix C is the average of EE† over the complex transverse field E, so it is positive semidefinite with trace equal to intensity. Its Stokes parameters are tr C, C₁₁ − C₂₂, 2 Re C₁₂ and 2 Im C₁₂, in one sign convention.

**Problem.** The length of the last three Stokes parameters cannot exceed total intensity. Every four-tuple with nonnegative intensity that meets this bound is realizable as a mixture of polarized beams.

**How the definition helps.** Positivity gives det C ≥ 0, and 4 det C is intensity squared minus the squared length of the last three parameters (our own). The tuple (1, 2, 0, 0) violates the bound and gives a negative intensity in one direction (our own). Conversely, the eigenvectors of C are polarized beams with the nonnegative eigenvalues as intensities (our own).

**Wikipedia:** [Stokes parameters](https://en.wikipedia.org/wiki/Stokes_parameters). It says: “whereas for the whole (non-coherent) beam radiation, the Stokes parameters are defined as averaged quantities, and the previous equation becomes an inequality”

**Sources:** none listed.

### TE and TM modes collapse waveguides to scalar Helmholtz PDEs

**Remember:** Splitting waveguide fields into E<sub>z</sub> = 0 (TE) and H<sub>z</sub> = 0 (TM) collapses Maxwell to 2D scalar Helmholtz PDEs.

*True by definition.* Rank \#8458. MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.class-ph, physics.optics. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a uniform straight waveguide along z, a transverse electric (TE) mode has E<sub>z</sub> = 0 and a transverse magnetic (TM) mode has H<sub>z</sub> = 0, with all fields varying axially as exp(iβz).

**Problem.** Every propagating mode of a homogeneous hollow metal waveguide decomposes into TE and TM modes determined completely by a single scalar eigenfunction of the 2D cross-sectional Laplacian with Neumann (TE) or Dirichlet (TM) boundary conditions.

**How the definition helps.** Substituting exp(iβz − iωt) into Maxwell's curl equations expresses all four transverse field components algebraically as transverse gradients of E<sub>z</sub> and H<sub>z</sub> (our own). Setting E<sub>z</sub> = 0 or H<sub>z</sub> = 0 decouples the two scalar Helmholtz equations with boundary conditions fixed by the conducting wall (our own).

**Wikipedia:** [Transverse mode](https://en.wikipedia.org/wiki/Transverse_mode). It says: “For example, a radio wave in a hollow metal waveguide must have zero tangential electric field amplitude at the walls of the waveguide, so the transverse pattern of the electric field of waves is restricted to those that fit between the walls.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)

### Surface equivalence replaces interior sources by boundary currents

**Remember:** Placing surface currents n̂ × H and E × n̂ on a shell reproduces exact exterior fields with zero inside.

*True by definition.* Rank \#9277. MSC 78A45 (Diffraction, scattering), 78A50. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an electromagnetic field (E, H) outside a closed surface S with outward normal n̂, the equivalent electric and magnetic surface currents on S are J<sub>s</sub> = n̂ × H and M<sub>s</sub> = E × n̂.

**Problem.** Removing all interior sources and placing (J<sub>s</sub>, M<sub>s</sub>) on S produces the exact original field (E, H) outside S and identically zero field inside S (Love's equivalence principle).

**How the definition helps.** By Maxwell's boundary jump conditions, tangential jumps of H and E across S are supported precisely by surface currents J<sub>s</sub> = n̂ × ΔH and M<sub>s</sub> = −n̂ × ΔE (our own). Choosing zero field inside makes the jump equal the exterior boundary trace, so uniqueness guarantees exact exterior reconstruction (our own).

**Wikipedia:** [Surface equivalence principle](https://en.wikipedia.org/wiki/Surface_equivalence_principle). It says: “surface equivalence principle or surface equivalence theorem relates an arbitrary current distribution within an imaginary closed surface with an equivalent source on the surface.”

**Sources:**

- S. A. Schelkunoff, Some Equivalence Theorems of Electromagnetics and Their Application to Radiation Problems (1936)

### Complex beam parameters turn Gaussian propagation into addition

**Remember:** Packing curvature and spot size into 1/q = 1/R − iλ/(πw²) turns free-space Gaussian propagation into q ↦ q + d.

*True by definition.* Rank \#10532. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The complex beam parameter q of a Gaussian beam is defined by 1/q = 1/R − iλ/(πw²). Here w is the beam radius (intensity exp(−2) of the peak), R the wavefront curvature radius and λ the wavelength in the medium. Equivalently q = z + i z<sub>R</sub>, where z is the distance from the beam waist and z<sub>R</sub> is the fixed Rayleigh range.

**Problem.** In a uniform medium, the small-angle wave model sends q to q + d after propagation through distance d.

**How the definition helps.** Since q = z + i z<sub>R</sub>, moving a distance d changes z to z + d and leaves z<sub>R</sub> fixed, so q becomes q + d (our own). This form of q comes from the Gaussian solution of the small-angle wave equation.

**Wikipedia:** [Ray transfer matrix analysis](https://en.wikipedia.org/wiki/Ray_transfer_matrix_analysis), [Gaussian beam](https://en.wikipedia.org/wiki/Gaussian_beam). It says: “consistent with the expression above for ordinary Gaussian beam propagation”

**Sources:**

- [H. Kogelnik and T. Li, Laser Beams and Resonators (1966)](https://doi.org/10.1364/AO.5.001550)

### Basic radiance L/n² stays constant along lossless optical rays

**Remember:** Dividing radiance by squared refractive index n² gives power per unit étendue, invariant along lossless rays.

*True by definition.* Rank \#10623. MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Reduced radiance is radiance (power per projected area per solid angle) divided by the squared refractive index. This makes it power per unit étendue, the weighted size of a ray bundle.

**Problem.** Reduced radiance is constant along a ray in lossless geometric optics with no ray splitting or scattering.

**How the definition helps.** A narrow bundle keeps both its power and its étendue, so their ratio is constant (our own). The work is showing that ray propagation conserves étendue, even as area and angular spread change separately (our own).

**Wikipedia:** [Radiance](https://en.wikipedia.org/wiki/Radiance), [Etendue](https://en.wikipedia.org/wiki/Etendue). It says: “The radiance divided by the index of refraction squared is invariant in geometric optics.”

**Sources:** none listed.

### Perveance reduces space-charge-limited current to a geometric constant

**Remember:** Defining perveance P = I / V<sup>3/2</sup> scales voltage out of space-charge flow, reducing Child–Langmuir to geometry.

*True by definition.* Rank \#10702. MSC 78A20 (Space charge waves), 78A35. arXiv physics.acc-ph, physics.plasm-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The perveance of a nonrelativistic charged-particle diode or electron gun is the ratio P = I / V<sup>3/2</sup> of space-charge-limited beam current I to the three-halves power of the accelerating anode voltage V.

**Problem.** In any vacuum diode geometry operating under steady space-charge-limited emission with zero initial velocity, the emitted current satisfies the Child–Langmuir scaling I = P V<sup>3/2</sup>, where P depends solely on electrode geometry and charge-to-mass ratio.

**How the definition helps.** Rescaling potential by V and current density by V<sup>3/2</sup> eliminates V completely from the coupled Poisson and energy-conservation equations, leaving P as a dimensionless geometric invariant (our own). The analytical work is solving the normalized nonlinear Poisson boundary-value problem to obtain the numerical prefactor for a given electrode shape (our own).

**Wikipedia:** [Perveance](https://en.wikipedia.org/wiki/Perveance). It says: “For an electron gun, the gun perveance P is determined as a coefficient of proportionality between a space-charge limited current, I, and the gun anode voltage, Ua, in three-half power in the Child-Langmuir law”

**Sources:**

- M. Reiser, Theory and Design of Charged Particle Beams (2008)
- P. T. Kirstein, G. S. Kino, and W. E. Waters, Space-Charge Flow (1967)

### Power-wave amplitudes make lossless scattering matrices unitary

**Remember:** Scaling port wave amplitudes so squared modulus equals power makes every lossless scattering matrix unitary.

*True by definition.* Rank \#10779. MSC 78A55 (Technical applications of optics and electromagnetic theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Power amplitudes are the incoming and outgoing wave amplitudes at each port, scaled so that the squared magnitude of each is its power. The scattering matrix maps the vector of incoming power amplitudes to the vector of outgoing ones.

**Problem.** Suppose a linear lossless network has finitely many incoming channels and equally many outgoing channels, all independent, with powers that add. Then its scattering matrix in power amplitudes is unitary.

**How the definition helps.** In power amplitudes, total power in or out is the squared length of a vector. Losslessness says outgoing power equals incoming power for every input, so the square scattering matrix preserves vector length and is unitary (our own). This uses independent channels whose powers add.

**Wikipedia:** [Scattering parameters](https://en.wikipedia.org/wiki/Scattering_parameters). It says: “This implies that the S-parameter matrix is unitary”

**Sources:**

- [K. Kurokawa, Power Waves and the Scattering Matrix (1965)](https://doi.org/10.1109/TMTT.1965.1125964)

### The electrotonic length constant collapses passive cable decay to e<sup>−x/λ</sup>

**Remember:** Scaling distance by λ = √(r<sub>m</sub>/r<sub>i</sub>) turns steady cable equations into V<sub>XX</sub> = V, making exponential decay immediate.

*True by definition.* Rank \#11162. MSC 78A70 (Biological applications of optics and electromagnetic theory), 92C20, 92C05. arXiv physics.bio-ph, q-bio.NC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In passive bioelectric cable theory, the electrotonic length constant is λ = √(r<sub>m</sub> / r<sub>i</sub>), where r<sub>m</sub> is membrane resistance times unit length and r<sub>i</sub> is axial intracellular resistance per unit length.

**Problem.** Along a uniform passive cylindrical axon or dendrite driven by a steady current injection at x = 0, the transmembrane voltage decays exponentially as V(x) = V(0) exp(−\|x\|/λ).

**How the definition helps.** Introducing dimensionless distance X = x/λ removes both membrane and axial resistances from the steady-state cable equation r<sub>m</sub>/r<sub>i</sub> V<sub>xx</sub> = V, reducing it to V<sub>XX</sub> = V whose bounded solutions are pure exponentials e<sup>−\|X\|</sup> (our own). Modeling the physical work goes into justifying the 1D core-conductor approximation for thin lipid bilayers in extracellular fluid (our own).

**Wikipedia:** [Cable theory](https://en.wikipedia.org/wiki/Cable_theory). It says: “The length constant, λ (lambda), is a parameter that indicates how far a stationary current will influence the voltage along the cable. The larger the value of λ, the farther the charge will flow.”

**Sources:**

- J. Keener and J. Sneyd, Mathematical Physiology (2009)
- R. Plonsey and R. C. Barr, Bioelectricity: A Quantitative Approach (2007)

### Debye length isolates exponential electrostatic screening

**Remember:** Scaling by Debye length λ<sub>D</sub> turns linearized Poisson–Boltzmann into (∇² − λ<sub>D</sub>⁻²)φ = 0, proving screening.

*True by definition.* Rank \#11679. MSC 78A57 (Electrochemistry), 78A30. arXiv physics.plasm-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Debye length λ<sub>D</sub> = √(ε₀k<sub>BT</sub>/(nq²)) is the characteristic length scale formed from permittivity ε₀, thermal energy k<sub>BT</sub>, carrier density n, and charge q in a plasma or electrolyte.

**Problem.** In the weak-potential (linearized) regime, the electrostatic potential of a point charge in a neutral plasma or electrolyte decays as exp(−r/λ<sub>D</sub>)/r rather than 1/r.

**How the definition helps.** Linearizing Boltzmann charge densities puts a linear restoring term −φ/λ<sub>D</sub>² into Poisson's equation, yielding the screened Helmholtz equation (∇² − λ<sub>D</sub>⁻²)φ = −(q/ε₀)δ(r) (our own). Its radial Green's function is immediately the Yukawa potential exp(−r/λ<sub>D</sub>)/(4πε₀r), confining electrostatic influence to a Debye sphere (our own).

**Wikipedia:** [Debye length](https://en.wikipedia.org/wiki/Debye_length). It says: “With each Debye length the charges are increasingly electrically screened and the electric potential decreases in magnitude by e.”

**Sources:**

- P. Debye and E. Hückel, Zur Theorie der Elektrolyte (1923)

### Reduced ray angles give unit-determinant transfer matrices

**Remember:** Pairing height y with reduced angle nθ gives every paraxial optical element a determinant-one transfer matrix.

*True by definition.* Rank \#11908. MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The reduced angle of a paraxial ray is nθ, the small angle θ to the axis times the refractive index n. Paraxial optics then describes the ray by its height and its reduced angle.

**Problem.** In centered paraxial optics, propagation and refraction in one meridian give a ray transfer matrix of determinant one in the coordinates height and reduced angle.

**How the definition helps.** The small-angle refraction law n₁θ₁ = n₂θ₂ leaves the reduced angle unchanged at a flat boundary (our own). Propagation and refraction each give a determinant-one matrix in these coordinates, and determinants multiply along the system (our own). With the plain angle, refraction at a flat boundary gives determinant n₁/n₂ instead.

**Wikipedia:** [Ray transfer matrix analysis](https://en.wikipedia.org/wiki/Ray_transfer_matrix_analysis). It says: “the second element of the ray vector is n sin θ”

**Sources:** none listed.

### Normalized coherence gives interference fringe visibility

**Remember:** Normalizing correlation as γ = ⟨E₁E₂\*⟩/√(I₁I₂) makes equal-intensity fringe visibility equal \|γ\|.

*True by definition.* Rank \#11971. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The degree of coherence γ of two complex fields is their averaged correlation ⟨E₁E₂\*⟩ divided by √(I₁I₂), for average intensities I₁ and I₂. Fringe visibility is (Iₘₐₓ − Iₘᵢₙ)/(Iₘₐₓ + Iₘᵢₙ), for the largest and smallest detected intensities as the relative phase varies.

**Problem.** For two scalar beams of equal nonzero average intensity at the detector, fringe visibility equals the magnitude of their degree of coherence.

**How the definition helps.** The detected intensity is I₁ + I₂ plus an interference term that swings between ±2√(I₁I₂)\|γ\| as the relative phase varies (our own). With I₁ = I₂ = I, the extremes are 2I(1 ± \|γ\|), so visibility is \|γ\| (our own).

**Wikipedia:** [Coherence (physics)](https://en.wikipedia.org/wiki/Coherence_%28physics%29). It says: “The resulting visibility of the interference pattern (e.g. see Figure 4) gives the temporal coherence at delay τ.”

**Sources:** none listed.

### Zernike polynomials decouple circular wavefront aberration error

**Remember:** Expanding aberrations in polynomials orthogonal on the unit disk makes RMS error sum squared mode weights.

*True by definition.* Rank \#12030. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Zernike polynomials are a complete sequence of polynomials in polar coordinates (ρ, φ) orthogonal with respect to area measure on the unit disk.

**Problem.** Every circular-pupil wavefront aberration expands uniquely in Zernike modes whose mean-square wavefront error equals the sum of squared mode coefficients, so each higher aberration is already optimally balanced against lower ones.

**How the definition helps.** Orthogonality on the circular aperture kills all cross terms in the variance integral by Parseval's identity (our own). Consequently, adding defocus or tilt to minimize the RMS error of spherical aberration or coma cannot lower the variance of a pure Zernike polynomial (our own).

**Wikipedia:** [Zernike polynomials](https://en.wikipedia.org/wiki/Zernike_polynomials). It says: “In mathematics, the Zernike polynomials are a sequence of polynomials that are orthogonal on the unit disk.”

**Sources:**

- F. Zernike, Beugungstheorie des Schneidenverfahrens und seiner verbesserten Form, der Phasenkontrastmethode (1934)

### Slowly varying envelopes reduce wave PDEs to first-order evolution

**Remember:** Factoring out exp(ikz) and dropping ∂²A/∂z² cuts the wave PDE to first order, giving paraxial and NLS laws.

*Makes the theorem clean to state or prove.* Rank \#12075. MSC 78A60 (Lasers, masers, optical bistability, nonlinear optics), 78A40. arXiv physics.optics. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The slowly varying envelope approximation writes a narrowband beam or pulse as A(r, t) exp(i(kz − ωt)) and neglects second-order envelope derivatives \|∂²A/∂z²\| ≪ k\|∂A/∂z\|.

**Problem.** Under this approximation, the second-order electromagnetic wave equation reduces to the first-order paraxial wave equation in linear optics and the nonlinear Schrödinger equation in Kerr media.

**How the definition helps.** Pulling out the fast carrier cancels the leading k² term against ω²/c², while dropping the small second axial derivative leaves a Schrödinger-type first-order equation in propagation distance z (our own). The analytical work lies in bounding the neglected backward-wave and high-angle terms (our own).

**Wikipedia:** [Slowly varying envelope approximation](https://en.wikipedia.org/wiki/Slowly_varying_envelope_approximation). It says: “The slowly varying envelope approximation is often used because the resulting equations are in many cases easier to solve than the original equations, reducing the order of—all or some of—the highest-order partial derivatives.”

**Sources:**

- R. W. Boyd, Nonlinear Optics, 4th ed. (2020)

### Mueller matrices discard global optical phase

**Remember:** Expressing C ↦ JCJ† in real Stokes coordinates defines the Mueller matrix, canceling any global phase factor on J.

*True by definition.* Rank \#12499. MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The coherency matrix C of a field E is the average of EE†, which pairs each field component with a conjugated one. A Jones matrix J acts on the field amplitudes, and it changes C by C ↦ JCJ† (our own). The Mueller matrix of J is this map written in the four real coordinates of C.

**Problem.** Multiplying a Jones matrix by a common phase leaves its Mueller matrix unchanged.

**How the definition helps.** Replacing J by exp(iα)J multiplies JCJ† by exp(iα)exp(−iα) = 1, so the Mueller matrix is unchanged (our own). The work is deriving the update C ↦ JCJ† and converting it to the four real coordinates (our own).

**Wikipedia:** [Mueller calculus](https://en.wikipedia.org/wiki/Mueller_calculus). It says: “the absolute phase information is lost”

**Sources:**

- [Nathan Grieb Parke, Optical Algebra (1949)](https://doi.org/10.1002/sapm1949281131)

### Adiabatic magnetic moment creates a repulsive mirror potential

**Remember:** Defining magnetic moment μ = mv\_⊥²/(2B) turns rising B into an effective barrier μB, giving the mirror cone.

*True by definition.* Rank \#12653. MSC 78A35 (Motion of charged particles), 78A15. arXiv physics.plasm-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The magnetic moment of a charged particle gyrating in a slowly varying magnetic field B is μ = mv\_⊥²/(2B), where v\_⊥ is its speed perpendicular to the field lines.

**Problem.** When μ is adiabatically conserved alongside total kinetic energy E, a particle reverses (mirrors) before reaching field strength B<sub>max</sub> whenever its initial pitch angle satisfies sin²α₀ &gt; B₀/B<sub>max</sub>.

**How the definition helps.** Because magnetic forces do no work, parallel kinetic energy satisfies ½mv\_∥² = E − μB, so a growing field B acts like a one-dimensional potential barrier μB (our own). Reflection occurs where E = μB, yielding the pitch-angle trapping threshold immediately independent of mass or charge (our own).

**Wikipedia:** [Magnetic mirror](https://en.wikipedia.org/wiki/Magnetic_mirror). It says: “The properties of magnetic mirrors can be derived using the adiabatic invariance of magnetic flux under changes in magnetic field strength.”

**Sources:**

- H. Alfvén, Cosmical Electrodynamics (1950)

### The Abbe sine condition eliminates coma across wide apertures

**Remember:** Requiring n<sub>o</sub> sin α<sub>o</sub> = \|M\| n<sub>i</sub> sin α<sub>i</sub> across all aperture angles eliminates off-axis coma in sharp lenses.

*Rules out counterexamples.* Rank \#12684. MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An optical system imaging an axial point sharply satisfies the Abbe sine condition when the ratio sin α<sub>o</sub> / sin α<sub>i</sub> of object- to image-space ray angle sines equals the constant (n<sub>i</sub>/n<sub>o</sub>)\|M\| for all aperture angles.

**Problem.** A centered optical system with zero on-axis spherical aberration is free of linear off-axis coma (aplanatic) if and only if it obeys the Abbe sine condition.

**How the definition helps.** By Fermat's principle, shifting the object point sideways by δy changes each ray's optical path length by (n<sub>i</sub> y<sub>i</sub> sin α<sub>i</sub> − n<sub>o</sub> y<sub>o</sub> sin α<sub>o</sub>) to first order (our own). Requiring this shift to vanish identically for every aperture angle α<sub>o</sub> yields the constant sine ratio immediately (our own).

**Wikipedia:** [Abbe sine condition](https://en.wikipedia.org/wiki/Abbe_sine_condition). It says: “The Abbe sine condition says that the sine of the object-space angle α<sub>o</sub> should be proportional to the sine of the image space angle α<sub>i</sub>”

**Sources:**

- E. Abbe, Beiträge zur Theorie des Mikroskops und der mikroskopischen Wahrnehmung (1873)

### Resonator g-parameters compress cavity stability to 0 ≤ g₁g₂ ≤ 1

**Remember:** Defining g<sub>i</sub> = 1 − L/R<sub>i</sub> for two cavity mirrors compresses infinite-bounce paraxial stability into 0 ≤ g₁g₂ ≤ 1.

*True by definition.* Rank \#12723. MSC 78A60 (Lasers, masers, optical bistability, nonlinear optics), 78A05. arXiv physics.optics. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a two-mirror optical cavity of length L and mirror radii of curvature R₁ and R₂, the resonator stability parameters are g₁ = 1 − L/R₁ and g₂ = 1 − L/R₂.

**Problem.** Paraxial rays remain bounded after infinitely many round trips inside the cavity if and only if 0 ≤ g₁g₂ ≤ 1.

**How the definition helps.** The round-trip ray transfer matrix M has determinant one and trace 2(2g₁g₂ − 1) in these parameters (our own). Powers M<sup>N</sup> stay bounded precisely when \|tr M\| ≤ 2, which simplifies immediately to 0 ≤ g₁g₂ ≤ 1 (our own).

**Wikipedia:** [Optical cavity](https://en.wikipedia.org/wiki/Optical_cavity). It says: “The stability can be shown graphically by defining a stability parameter, g for each mirror: g₁ = 1 − L/R₁, g₂ = 1 − L/R₂, and plotting g₁ against g₂ as shown. Areas bounded by the line g₁ g₂ = 1 and the axes are stable.”

**Sources:**

- H. Kogelnik and T. Li, Laser Beams and Resonators, Applied Optics 5 (1966) 1550–1567

### The array factor turns beam steering into Fourier synthesis

**Remember:** Factoring antenna far fields into element pattern times array factor turns beam steering into Fourier sums.

*True by definition.* Rank \#12827. MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The array factor of an array of identically oriented antennas at positions r<sub>n</sub> with complex excitation weights w<sub>n</sub> is the trigonometric sum AF(r̂) = ∑ w<sub>n</sub> exp(−i k r̂·r<sub>n</sub>).

**Problem.** The far-field radiation pattern of the entire array equals the single-element radiation pattern multiplied by the array factor (pattern multiplication theorem).

**How the definition helps.** In the far field, every element shares the same directional factor while its position contributes only a phase shift exp(−i k r̂·r<sub>n</sub>) (our own). Linearity pulls the common element pattern outside the sum, reducing beam steering and sidelobe shaping to choosing complex Fourier weights w<sub>n</sub> (our own).

**Wikipedia:** [Array factor](https://en.wikipedia.org/wiki/Array_factor). It says: “More precisely, the array factor is multiplied by the radiation pattern of an individual antenna to produce the pattern of the entire array.”

**Sources:**

- C. A. Balanis, Antenna Theory: Analysis and Design, 4th ed. (2016)

### Ponderomotive potential traps ions past Earnshaw's theorem

**Remember:** Time-averaging RF quiver defines the ponderomotive potential Φ<sub>p</sub> ∝ \|E\|²/ω², trapping ions past Earnshaw.

*True by definition.* Rank \#12979. MSC 78A37 (Ion traps), 78A35. arXiv physics.class-ph, physics.atom-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The ponderomotive potential Φ<sub>p</sub> = q²\|E₀(r)\|²/(4mω²) is the cycle-averaged kinetic energy of a particle of charge q and mass m oscillating in an inhomogeneous field E₀(r)cos(ωt).

**Problem.** The cycle-averaged motion of a charged particle obeys F<sub>p</sub> = −∇Φ<sub>p</sub>, driving particles toward field-amplitude minima and allowing stable 3D Paul ion traps even though static fields have no minima.

**How the definition helps.** Splitting position into slow drift plus rapid quiver x₁ = −(q/mω²)E₀cos(ωt) and Taylor-expanding the force averages out the oscillating linear term while leaving a nonzero gradient force −(q²/4mω²)∇\|E₀\|² (our own). Because \|E₀\|² can vanish at a saddle point of φ, Φ<sub>p</sub> attains a strict 3D minimum (our own).

**Wikipedia:** [Ponderomotive force](https://en.wikipedia.org/wiki/Ponderomotive_force). It says: “The net force during its period in the weaker area in the second half of the oscillation does not offset the net force of the first half, and so over a complete cycle this makes the particle accelerate towards the area of lesser force.”

**Sources:**

- W. Paul, Electromagnetic Traps for Charged and Neutral Particles, Rev. Mod. Phys. 62 (1990) 531–540

### One conducting wall rules out TEM waveguide modes

**Remember:** Requiring transverse E and H forces a harmonic cross-section potential, banning TEM in single-wall pipes.

*Rules out counterexamples.* Rank \#13000. MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A transverse electromagnetic (TEM) mode of a waveguide is a wave whose electric and magnetic fields are both perpendicular to the guide axis.

**Problem.** Consider a straight uniform hollow guide with a bounded simply connected cross-section, one perfectly conducting wall and a homogeneous isotropic dielectric filling. At positive frequency it supports no nonzero TEM mode.

**How the definition helps.** In a TEM mode the electric field is the gradient of a potential, harmonic on the cross-section and constant on each conducting wall. A harmonic function that is constant on the single boundary is constant inside, by uniqueness for Laplace’s equation. So the electric field vanishes, and then the magnetic field does too (our own). A coaxial guide has two walls at different potentials and does support TEM.

**Wikipedia:** [Waveguide (radio frequency)](https://en.wikipedia.org/wiki/Waveguide_%28radio_frequency%29), [Transverse mode](https://en.wikipedia.org/wiki/Transverse_mode). It says: “In hollow, single conductor waveguides, TEM waves are not possible.”

**Sources:** none listed.

### Double-negative constitutive parameters reverse refraction

**Remember:** Making ε &lt; 0 and μ &lt; 0 flips (E, H, k) left-handed so energy opposes phase velocity, forcing negative index.

*True by definition.* Rank \#13127. MSC 78A48 (Composite media; random media in optics and electromagnetic theory), 78A40. arXiv physics.optics. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A left-handed (negative-index) medium is a material with simultaneously negative effective permittivity ε &lt; 0 and effective permeability μ &lt; 0 over a frequency band.

**Problem.** In a lossless left-handed medium, a plane wave's Poynting vector S = E × H points opposite to its wave vector k, yielding a negative refractive index n = −√(εμ/(ε₀μ₀)) and negative refraction at an interface.

**How the definition helps.** With ε &lt; 0 and μ &lt; 0, Maxwell's plane-wave curl laws k × E = ωμH and k × H = −ωεE reverse the handedness of (E, H, k) while leaving S = E × H right-handed, so k·S &lt; 0 (our own). Causal transmission away from the interface then selects the negative branch of Snell's law (our own).

**Wikipedia:** [Negative-index metamaterial](https://en.wikipedia.org/wiki/Negative-index_metamaterial). It says: “It is a material which exhibits simultaneous negative values for permittivity, ε, and permeability, μ, in an overlapping frequency region.”

**Sources:**

- V. G. Veselago, The Electrodynamics of Substances with Simultaneously Negative Values of ε and μ, Sov. Phys. Usp. 10 (1968) 509–514

### Normalized fiber frequency V certifies single-mode guidance

**Remember:** Packing core radius, wavelength, and NA into V = (2πa/λ)NA certifies single-mode fiber when V &lt; 2.405.

*True by definition.* Rank \#13408. MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The normalized frequency (V-number) of a step-index optical fiber of core radius a, wavelength λ, and numerical aperture NA = √(n₁² − n₂²) is the dimensionless parameter V = (2πa/λ) NA.

**Problem.** A step-index optical fiber supports strictly one guided spatial mode (single-mode operation) if and only if V &lt; 2.4048, the first positive root of the Bessel function J₀.

**How the definition helps.** Rescaling radial wavenumbers by the core radius combines core and cladding propagation constants into the single circle constraint u² + w² = V² (our own). Higher-order guided modes cut off at w = 0, where the characteristic Bessel equation hits the roots of J₀, making V = 2.4048 the exact universal threshold (our own).

**Wikipedia:** [Normalized frequency (fiber optics)](https://en.wikipedia.org/wiki/Normalized_frequency_%28fiber_optics%29). It says: “For single-mode operation, it is required that V &lt; 2.4048, the first root of the Bessel function J₀.”

**Sources:**

- A. W. Snyder and J. D. Love, Optical Waveguide Theory (1983)

### The CFL condition fixes the exact time-step ceiling for explicit FDTD

**Remember:** Requiring the grid stencil to enclose the physical light cone gives the exact explicit FDTD time-step ceiling.

*Rules out counterexamples.* Rank \#3630. MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory), 65M12. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Courant–Friedrichs–Lewy (CFL) condition requires the discrete Courant number to satisfy c Δt √(Δx⁻² + Δy⁻² + Δz⁻²) ≤ 1 so that physical light rays cannot outrun information propagating across Yee grid cells.

**Problem.** An explicit Yee FDTD leapfrog discretization of vacuum Maxwell equations is von Neumann stable for all spatial frequencies if and only if the time step Δt satisfies the CFL inequality.

**How the definition helps.** If a physical wave arrives from outside the grid's numerical stencil, no linear combination of grid data can capture it, forcing exponential blowup; conversely, under the CFL bound the Fourier amplification eigenvalues lie strictly on the unit circle (our own). The proof evaluates the worst-case Nyquist grid wavevector k<sub>i</sub> = π/Δx<sub>i</sub> in the discrete dispersion relation (our own).

**Wikipedia:** [Courant–Friedrichs–Lewy condition](https://en.wikipedia.org/wiki/Courant%E2%80%93Friedrichs%E2%80%93Lewy_condition). It says: “As a consequence, the time step must be less than a certain upper bound, given a fixed spatial increment, in many explicit time-marching computer simulations; otherwise, the simulation produces incorrect or unstable results.”

**Sources:**

- R. Courant, K. Friedrichs, and H. Lewy, Math. Ann. 100 (1928)
- A. Taflove and S. C. Hagness, Computational Electrodynamics: The Finite-Difference Time-Domain Method, 3rd ed. (2005)

### The Maxwell Rayleigh quotient makes cavity frequencies second-order accurate

**Remember:** Writing ω² as the stationary ratio ∫\|∇×E\|²/∫εμ\|E\|² turns O(δ) trial-field errors into O(δ²) frequency error.

*True by definition.* Rank \#4257. MSC 78M30 (Variational methods applied to problems in optics and electromagnetic theory), 78A50. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a lossless electromagnetic cavity, the Rayleigh quotient is the scale-invariant functional R(E) = (∫ μ⁻¹ \|∇ × E\|² dV) / (∫ ε \|E\|² dV) evaluated on admissible divergence-free trial fields E satisfying the cavity boundary conditions.

**Problem.** Every resonant frequency squared ω<sub>n</sub>² is a stationary value of R(E), the fundamental mode minimizes R(E), and any O(δ) perturbation of an eigenmode shifts R(E) by only O(δ²).

**How the definition helps.** Symmetry of the curl–curl operator makes the first variation δR vanish identically at every eigenmode, so first-order trial-field errors cancel and leave only quadratic errors; moreover, any trial field gives a rigorous upper bound on the lowest nonzero cavity frequency (our own). Ensuring the trial space excludes curl-free gradients avoids collapsing the minimum onto zero-frequency static modes (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “It can be shown that, for a given matrix, the Rayleigh quotient reaches its minimum value λmin (the smallest eigenvalue of M) when x is vmin (the corresponding eigenvector).”

**Sources:**

- R. F. Harrington, Time-Harmonic Electromagnetic Fields (2001)
- R. E. Collin, Field Theory of Guided Waves, 2nd ed. (1991)

### Dirichlet's electrostatic energy principle yields rigorous capacitance bounds

**Remember:** Minimizing (1/2)∫ε\|∇φ\|² over voltage-matching potentials turns any test φ into an upper capacitance bound.

*True by definition.* Rank \#4915. MSC 78M30 (Variational methods applied to problems in optics and electromagnetic theory), 78A30. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Dirichlet's principle characterizes the equilibrium electrostatic potential φ between conductors at fixed voltages as the unique minimizer of the electrostatic field energy E\[φ\] = (1/2) ∫ ε \|∇φ\|² dV over all smooth trial potentials matching the conductor voltages.

**Problem.** For any two-conductor capacitor at unit voltage difference, the exact capacitance C = 2 E\[φ<sub>eq</sub>\] is bounded above by ∫ ε \|∇φ\|² dV for every admissible trial potential φ.

**How the definition helps.** Expanding E\[φ<sub>eq</sub> + η\] = E\[φ<sub>eq</sub>\] + ∫ ε ∇φ<sub>eq</sub> · ∇η dV + E\[η\] kills the cross term via integration by parts since ∇ · (ε∇φ<sub>eq</sub>) = 0 and η = 0 on the conductors, leaving strictly positive E\[η\] ≥ 0 (our own). Proving existence of the minimizer in general domains requires completing the trial space to the Sobolev space H¹ (our own).

**Wikipedia:** [Dirichlet's principle](https://en.wikipedia.org/wiki/Dirichlet%27s_principle). It says: “In mathematics, and particularly in potential theory, Dirichlet's principle is the assumption that the minimizer of a certain energy functional is a solution to Poisson's equation.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)
- G. Pólya and G. Szegő, Isoperimetric Inequalities in Mathematical Physics (1951)

### Clausius–Mossotti local fields turn polarizability into effective permittivity

**Remember:** Adding the spherical-cavity Lorentz field P/(3ε₀) to E turns microscopic polarizability into a closed-form ε<sub>r</sub>.

*True by definition.* Rank \#5289. MSC 78M40 (Homogenization in optics and electromagnetic theory), 78A48. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Clausius–Mossotti (and Maxwell Garnett) relation defines the local electric field acting on each polarizable atom or spherical inclusion as E<sub>loc</sub> = E + P/(3ε₀), adding the depolarizing field of a small spherical cavity to the macroscopic field E.

**Problem.** In isotropic dielectrics and dilute spherical-inclusion composites, the macroscopic relative permittivity ε<sub>r</sub> obeys the closed algebraic formula (ε<sub>r</sub> − 1)/(ε<sub>r</sub> + 2) = Nα/(3ε₀).

**How the definition helps.** Substituting E<sub>loc</sub> = E + P/(3ε₀) into P = Nα E<sub>loc</sub> and P = ε₀(ε<sub>r</sub> − 1)E eliminates both P and E in two lines of algebra to solve directly for ε<sub>r</sub> (our own). The physical work is proving that dipole fields inside a symmetric cubic or random spherical cavity sum to zero, and bounding breakdown at high volume fractions (our own).

**Wikipedia:** [Clausius–Mossotti relation](https://en.wikipedia.org/wiki/Clausius%E2%80%93Mossotti_relation). It says: “In electromagnetism, the Clausius–Mossotti relation, named for O. F. Mossotti and Rudolf Clausius, expresses the dielectric constant (relative permittivity εr) of a material in terms of the atomic polarizability α of the material's constituent atoms and/or molecules, or a homogeneous mixture thereof.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)
- A. Sihvola, Electromagnetic Mixing Formulas and Applications (1999)

### Boundary integral reformulation drops exterior scattering dimension by one

**Remember:** Convolving surface densities with the radiating Green's function solves unbounded exterior PDEs on the boundary.

*Makes the theorem clean to state or prove.* Rank \#5384. MSC 78M15 (Boundary element methods applied to problems in optics and electromagnetic theory), 65N38, 82M15. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The boundary element method (BEM) rewrites a linear constant-coefficient exterior wave or Laplace PDE as an integral equation over the scatterer's boundary alone by pairing the field with the outgoing free-space Green's function.

**Problem.** Exterior 3D electromagnetic and acoustic scattering in an unbounded domain reduces to finding unknown densities on a bounded 2D surface while satisfying the Sommerfeld radiation condition automatically.

**How the definition helps.** Because the fundamental solution already solves the homogeneous PDE everywhere outside the scatterer and decays properly at infinity, Green's identity collapses all volume unknowns onto the boundary (our own). The hard work is handling singular kernel quadrature, dense matrices, and spurious interior resonance frequencies (our own).

**Wikipedia:** [Boundary element method](https://en.wikipedia.org/wiki/Boundary_element_method). It says: “This is accomplished by re-formulating the PDEs as integral equations (i.e. in boundary integral form). This reduces the calculation of the larger volume to calculations based on the solutions at the boundary, which greatly reduces the total amount of calculations that need to be solved.”

**Sources:**

- J.-C. Nédélec, Acoustic and Electromagnetic Equations (2001)
- W. C. Chew, Waves and Fields in Inhomogeneous Media (1995)

### Rayleigh's plane-wave expansion matches plane waves to spherical multipoles

**Remember:** Expanding e<sup>ik·r</sup> as ∑ (2ℓ+1)i<sup>ℓ</sup> j\_ℓ(kr) P\_ℓ(k̂·r̂) decouples plane-wave scattering mode by spherical mode.

*Makes the theorem clean to state or prove.* Rank \#6767. MSC 78M16 (Multipole methods applied to problems in optics and electromagnetic theory), 78A45. arXiv physics.optics, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Rayleigh plane-wave expansion decomposes a plane wave e<sup>ik·r</sup> into an orthogonal sum of regular spherical waves ∑<sub>ℓ=0</sub><sup>∞</sup> (2ℓ+1) i<sup>ℓ</sup> j\_ℓ(kr) P\_ℓ(k̂·r̂) built from spherical Bessel functions j\_ℓ and Legendre polynomials P\_ℓ.

**Problem.** Substituting the plane-wave expansion into spherical-boundary or multipole scattering decouples the boundary conditions into independent scalar algebraic equations for each angular order ℓ.

**How the definition helps.** Because Legendre polynomials (and spherical harmonics) are mutually orthogonal on the unit sphere, matching an incident plane wave to scattered spherical Hankel modes becomes diagonal in ℓ (our own). The derivation uses Rodrigues' formula or the Helmholtz separation of variables to evaluate the overlap integrals of e<sup>ikr cos θ</sup> against P\_ℓ(cos θ) (our own).

**Wikipedia:** [Plane-wave expansion](https://en.wikipedia.org/wiki/Plane-wave_expansion). It says: “In physics, the plane-wave expansion or Rayleigh expansion expresses a plane wave as a linear combination of spherical waves: ei𝐤⋅𝐫=∑ℓ=0∞(2ℓ+1)iℓjℓ(kr)Pℓ(𝐤̂⋅𝐫̂)”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)
- D. Colton and R. Kress, Inverse Acoustic and Electromagnetic Scattering Theory (2019)

### Monte Carlo photon transport solves radiative transfer without 6D grids

**Remember:** Sampling random free paths and scatter angles for photon packets solves radiative transfer without 6D grids.

*Makes the theorem clean to state or prove.* Rank \#9373. MSC 78M31 (Monte Carlo methods applied to problems in optics and electromagnetic theory), 78A70. arXiv physics.optics, physics.bio-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Monte Carlo photon transport models light in absorbing, scattering media by tracing stochastic photon packets whose step lengths follow the Beer–Lambert exponential distribution and whose scattering angles follow the medium's phase function.

**Problem.** In arbitrarily layered turbid or biological media where the diffusion approximation fails near sources and boundaries, Monte Carlo photon tallies converge to the exact solution of the 6D radiative transfer equation.

**How the definition helps.** Replacing deterministic discretization of position, angle, and time by direct probabilistic sampling of local absorption and scattering laws avoids the curse of dimensionality while remaining exact near sharp boundaries (our own). Convergence scales as N<sup>−1/2</sup> in packet count, so variance-reduction rules like continuous packet weighting and Russian roulette carry the practical efficiency work (our own).

**Wikipedia:** [Monte Carlo method for photon transport](https://en.wikipedia.org/wiki/Monte_Carlo_method_for_photon_transport). It says: “In the method, local rules of photon transport are expressed as probability distributions which describe the step size of photon movement between sites of photon-matter interaction and the angles of deflection in a photon's trajectory when a scattering event occurs. This is equivalent to modeling photon transport analytically by the radiative transfer equation (RTE)”

**Sources:**

- L. Wang, S. L. Jacques, and L. Zheng, Comput. Methods Programs Biomed. 47 (1995)
- A. Ishimaru, Wave Propagation and Scattering in Random Media (1978)

### Dolph–Chebyshev weighting minimizes antenna beamwidth at fixed sidelobes

**Remember:** Equating an array factor to a Chebyshev polynomial T<sub>N−1</sub> makes all sidelobes equal and minimizes main-lobe width.

*True by definition.* Rank \#9455. MSC 78M50 (Optimization problems in optics and electromagnetic theory), 78A50. arXiv physics.class-ph, eess.SP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Dolph–Chebyshev antenna array weighting chooses the N symmetric element excitations so that the array factor polynomial matches the scaled Chebyshev polynomial T<sub>N−1</sub>(x₀ cos(ψ/2)), mapping all sidelobes onto the equiripple interval \[−1, 1\].

**Problem.** Among all symmetric N-element uniformly spaced linear arrays with a prescribed maximum sidelobe level, Dolph–Chebyshev weights uniquely minimize the first-null main-beam width (and conversely minimize peak sidelobe height for fixed beamwidth).

**How the definition helps.** Chebyshev polynomials have the steepest possible growth outside \[−1, 1\] among bounded-oscillation polynomials of degree N − 1, so mapping the visible sidelobe region onto \[−1, 1\] makes equiripple optimality follow straight from Chebyshev's alternation theorem (our own). Computing the excitations only requires inverse Fourier transformation of the sampled polynomial values (our own).

**Wikipedia:** [Window function](https://en.wikipedia.org/wiki/Window_function). It says: “Minimizes the Chebyshev norm of the side-lobes for a given main lobe width.”

**Sources:**

- C. L. Dolph, Proc. IRE 34 (1946)
- C. A. Balanis, Antenna Theory: Analysis and Design, 4th ed. (2016)

### Chromosomal fitness encoding navigates nonconvex antenna design spaces

**Remember:** Encoding antenna geometries as chromosomes evolved by radiation fitness searches nonconvex optima derivative-free.

*Makes the theorem clean to state or prove.* Rank \#12289. MSC 78M32 (Neural and heuristic methods applied to problems in optics and electromagnetic theory), 78A50, 68W50. arXiv physics.comp-ph, cs.NE. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A genetic algorithm for electromagnetic synthesis encodes discrete or continuous geometry parameters—such as wire-segment bends, array thinning masks, or layered-coating materials—as chromosomes updated across generations by fitness-proportionate selection, crossover, and mutation.

**Problem.** Global antenna, frequency-selective surface, and thin-film design problems with multimodal sidelobe landscapes and discrete parameter choices can be optimized without requiring objective derivatives or convex relaxations.

**How the definition helps.** Maintaining a diverse population of candidate geometries and recombining high-fitness building blocks escapes the local minima that trap gradient methods on oscillatory radiation-pattern objectives (our own). The engineering work lies in choosing compact parameter encodings and keeping full-wave fitness evaluations affordable (our own).

**Wikipedia:** [Genetic algorithm](https://en.wikipedia.org/wiki/Genetic_algorithm). It says: “Genetic algorithms are commonly used to generate high-quality solutions to optimization and search problems via biologically inspired operators such as selection, crossover, and mutation.”

**Sources:**

- Y. Rahmat-Samii and E. Michielssen, Electromagnetic Optimization by Genetic Algorithms (1999)
- R. L. Haupt and D. H. Werner, Genetic Algorithms in Electromagnetics (2007)

### The Maxwell action derives inhomogeneous field equations and charge conservation

**Remember:** Defining the Maxwell action from F ∧ ⋆F and A ∧ ⋆J yields inhomogeneous field equations and charge conservation.

*True by definition.* Rank \#2723. MSC 78A02 (Foundations in optics and electromagnetic theory), 78A25. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The electromagnetic action functional integrates the gauge-invariant field Lagrangian −(1/2) F ∧ ⋆F minus the source coupling A ∧ ⋆J over spacetime, where F = dA is the field-strength 2-form and ⋆ is the Hodge star.

**Problem.** Stationarity of the Maxwell action with respect to variations of the 4-potential A is equivalent to the inhomogeneous Maxwell equations d⋆F = ⋆J, and gauge invariance A → A + dχ forces charge conservation d⋆J = 0.

**How the definition helps.** Packaging fields into F = dA makes the action manifestly Lorentz and gauge invariant, so Euler–Lagrange variation immediately produces d⋆F = ⋆J while varying along a pure gauge shift δA = dχ integrates by parts to d⋆J = 0 (our own). The underlying work is verifying that the Hodge dual captures the spacetime metric and that boundary variations vanish (our own).

**Wikipedia:** [Lagrangian (field theory)](https://en.wikipedia.org/wiki/Lagrangian_%28field_theory%29). It says: “Here, A stands for the electromagnetic potential 1-form, J is the current 1-form, F is the field strength 2-form and the star denotes the Hodge star operator.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics, 3rd ed. (1999)
- L. D. Landau and E. M. Lifshitz, The Classical Theory of Fields (1975)

### Maxwell's current 3-form makes charge conservation automatic

**Remember:** Packing ρ and j into the current 3-form J = d⋆F makes local charge conservation dJ = 0 follow from d² = 0.

*True by definition.* Rank \#6032. MSC 78A25 (Electromagnetic theory (general)), 35Q61. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The current three-form is J = ρ dx∧dy∧dz − dt∧(jₓ dy∧dz + jᵧ dz∧dx + j<sub>z</sub> dx∧dy). It packs the charge density ρ and the current density j into one form.

**Problem.** Maxwell’s source equation is J = d⋆F in suitable units, where ⋆F is the Hodge dual of the field two-form F. It implies local charge conservation, which is dJ = 0.

**How the definition helps.** The source equation makes J an exterior derivative, so dJ = d(d⋆F) = 0 because d² = 0. Here dJ = 0 is the continuity equation ∂ρ/∂t + ∇·j = 0. In vector form one takes the divergence of the Ampère–Maxwell law and uses Gauss’s law instead (our own).

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “Since d² = 0, the 3-form J satisfies the conservation of current (continuity equation):”

**Sources:** none listed.

### Étendue measures conserved optical phase-space volume

**Remember:** Defining étendue as ∫n²\|cos θ\| dA dΩ makes optical bundle conservation follow directly from Liouville's theorem.

*True by definition.* Rank \#6126. MSC 78A05 (Geometric optics). arXiv physics.optics. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The étendue of a ray bundle crossing a surface is ∫n²\|cos θ\| dA dΩ over its rays. Here n is the refractive index, dA area, dΩ solid angle and θ the angle to the normal. It equals the bundle’s volume in the phase space of ray positions and optical direction vectors (our own).

**Problem.** At fixed frequency, lossless reversible propagation in isotropic geometric optics preserves the étendue of a ray bundle between transverse sections without clipping or splitting.

**How the definition helps.** Ray propagation is a Hamiltonian flow, so Liouville’s theorem preserves phase-space volume, and hence étendue (our own). The optical work is showing that propagation and ideal interfaces preserve this Hamiltonian structure.

**Wikipedia:** [Etendue](https://en.wikipedia.org/wiki/Etendue). It says: “Conservation of etendue can be derived in different contexts, such as from optical first principles, from Hamiltonian optics”

**Sources:** none listed.

### Hodge star duality preserves vacuum Maxwell fields

**Remember:** Defining the 4D Lorentzian Hodge star ⋆ with ⋆⋆ = −1 swaps dF = 0 and d⋆F = 0, proving vacuum duality instantly.

*True by definition.* Rank \#7035. MSC 78A25 (Electromagnetic theory (general)). arXiv physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On oriented four-dimensional Lorentzian spacetime, the Hodge star sends each two-form F to another two-form ⋆F. It is fixed by α ∧ ⋆F = ⟨α,F⟩ vol for every two-form α, with vol the volume form. The source-free Maxwell equations are dF = 0 and d⋆F = 0.

**Problem.** If F solves the source-free Maxwell equations, so does ⋆F.

**How the definition helps.** On two-forms in Lorentzian signature ⋆⋆F = −F, so the star swaps the two equations (our own). If dF = 0 and d⋆F = 0, then d(⋆F) = 0 and d⋆(⋆F) = −dF = 0 (our own). The work lies in identifying these two equations with Maxwell’s component equations.

**nLab:** [electric-magnetic duality](https://ncatlab.org/nlab/show/electric-magnetic+duality). It says: “under the Hodge star operator is itself closed”

**Sources:** none listed.

### Angular spectra propagate by plane-wave multiplication

**Remember:** Taking the 2D transverse Fourier transform reduces free-space propagation over z to multiplying by exp(iκz).

*True by definition.* Rank \#9682. MSC 78A45 (Diffraction, scattering). arXiv physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The angular spectrum of a scalar field on a plane is its two-dimensional Fourier transform. It writes the field as a sum of plane waves, one for each transverse spatial frequency.

**Problem.** In a uniform half-space, propagating a forward-travelling field through distance z multiplies each coefficient of its angular spectrum by exp(iκz). Here κ is the normal wave number of that plane wave, with positive imaginary part for components that decay.

**How the definition helps.** Each plane wave solves the Helmholtz equation on its own, so it travels without mixing with the others. In Fourier coordinates the equation becomes one ordinary differential equation in z for each coefficient. Choosing the forward or decaying solution of each one gives the factor exp(iκz) (our own explanation).

**Wikipedia:** [Angular spectrum method](https://en.wikipedia.org/wiki/Angular_spectrum_method). It says: “Multiplying each point in the 2D-FFT by a propagation term which accounts for the phase change that each plane wave will undergo”

**Sources:** none listed.

### Optical transfer functions equal pupil autocorrelations

**Remember:** Normalizing the Fourier transform of point intensity turns image contrast into pupil autocorrelation.

*True by definition.* Rank \#10363. MSC 78A10 (Physical optics). arXiv physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The optical transfer function of incoherent imaging is the Fourier transform of the nonzero integrable point intensity response, divided by its value at zero frequency. The point intensity is the squared magnitude of the point amplitude, and the pupil function gives amplitude and phase across the aperture.

**Problem.** In scalar imaging with the same point response everywhere, assume the point amplitude is the inverse Fourier transform of the pupil in scaled coordinates. Then the transfer function equals the pupil’s correlation with a shifted copy, divided by its squared norm.

**How the definition helps.** By the convolution theorem (our own explanation), the Fourier transform of a squared magnitude is the autocorrelation of the amplitude’s transform, which here is the pupil. Normalizing at zero frequency divides by the pupil’s squared norm. The optical work lies in relating the point amplitude to the pupil.

**Wikipedia:** [Optical transfer function](https://en.wikipedia.org/wiki/Optical_transfer_function). It says: “From the convolution theorem it can be seen that the optical transfer function is in fact the autocorrelation of the pupil function.”

**Sources:** none listed.

### Vector spherical harmonics diagonalize Mie sphere scattering

**Remember:** Expanding fields in divergence-free vector spherical harmonics decouples sphere scattering mode by mode.

*True by definition.* Rank \#11001. MSC 78A45 (Diffraction, scattering). arXiv physics.optics, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Vector spherical harmonics M<sub>ℓm</sub> and N<sub>ℓm</sub> are orthogonal divergence-free vector solutions of the vector Helmholtz equation built from spherical Bessel functions and spherical harmonics.

**Problem.** Expanding incident, interior, and scattered fields in vector spherical harmonics reduces exact 3D Maxwell scattering by a homogeneous sphere to independent 2×2 algebraic equations for each mode (ℓ, m) (Mie solution).

**How the definition helps.** Because the sphere is rotationally invariant and the harmonics are orthogonal on every concentric sphere, tangential boundary matching at r = a never mixes different angular indices (ℓ, m) or TE/TM types (our own). Each multipole coefficient solves a closed algebraic formula immediately (our own).

**Wikipedia:** [Mie scattering](https://en.wikipedia.org/wiki/Mie_scattering). It says: “the Mie solution to Maxwell's equations (also known as the Lorenz–Mie solution, the Lorenz–Mie–Debye solution or Mie scattering) describes the scattering of an electromagnetic plane wave by a homogeneous sphere. The solution takes the form of an infinite series of spherical multipole partial waves.”

**Sources:**

- G. Mie, Beiträge zur Optik trüber Medien, speziell kolloidaler Metallösungen, Ann. Phys. 330 (1908) 377–445

### Transfer-matrix traces detect photonic band gaps

**Remember:** Packing one-period field and slope evolution into a determinant-one matrix T makes \|tr T\| &gt; 2 mark every band gap.

*Makes the theorem clean to state or prove.* Rank \#11341. MSC 78A48 (Composite media; random media in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The transfer matrix T of a periodic scalar wave equation maps the field and its slope across one period. Its eigenvalues are the growth factors per period. We assume T is real with determinant one.

**Problem.** At a real frequency, the repeated medium has an exponentially growing and an exponentially decaying mode exactly when \|tr T\| &gt; 2.

**How the definition helps.** The eigenvalues are the roots of λ² − (tr T)λ + 1, so they multiply to one (our own derivation). They are real, with magnitudes on opposite sides of one, exactly when \|tr T\| &gt; 2. Otherwise they have magnitude one and no mode grows exponentially.

**Paper or page:** [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1), [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1). It says: “In this case, \|tr(T)\| &gt; 2 and T is said to be hyperbolic.”

**Sources:**

- [Bryn Davies, Richard V Craster — Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1)

### Bloch modes reduce photonic crystals to unit-cell eigenproblems

**Remember:** Writing periodic fields as exp(ik·r) u<sub>k</sub>(r) reduces photonic crystals to Hermitian unit-cell eigenproblems.

*True by definition.* Rank \#11416. MSC 78A48 (Composite media; random media in optics and electromagnetic theory). arXiv physics.optics, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a medium with lattice-periodic permittivity ε(r + R) = ε(r), a Bloch mode is a field of the form H<sub>k</sub>(r) = exp(ik·r) u<sub>k</sub>(r) where u<sub>k</sub>(r) shares the crystal periodicity and k lies in the Brillouin zone.

**Problem.** For each Bloch wavevector k, Maxwell's equations in a lossless periodic dielectric reduce to a compact Hermitian eigenvalue problem on one unit cell, yielding discrete photonic frequency bands ω<sub>n</sub>(k).

**How the definition helps.** Lattice translations commute with the periodic Maxwell curl operator ∇×(ε⁻¹∇×), so simultaneous eigenfunctions pick up a pure phase exp(ik·R) per lattice step (our own). Factoring out exp(ik·r) confines the PDE to a single periodic cell with discrete spectrum (our own).

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem), [Photonic crystal](https://en.wikipedia.org/wiki/Photonic_crystal). It says: “Functions of this form are known as Bloch functions or Bloch states, and serve as a suitable basis for the wave functions or states of electrons in crystalline solids.”

**Sources:**

- J. D. Joannopoulos, S. G. Johnson, J. N. Winn, and R. D. Meade, Photonic Crystals: Molding the Flow of Light, 2nd ed. (2008)

### The Riemann–Silberstein vector halves Maxwell's equations

**Remember:** Packing F = E + icB collapses vacuum Maxwell to i∂<sub>t</sub> F = c∇×F and ∇·F = 0, making duality a phase shift.

*True by definition.* Rank \#13218. MSC 78A25 (Electromagnetic theory (general)). arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Riemann–Silberstein vector is the complex three-dimensional vector field F = E + icB combining the electric field E and magnetic field B.

**Problem.** All four source-free Maxwell equations in vacuum collapse into the single evolution equation i∂<sub>t</sub> F = c∇×F with constraint ∇·F = 0, and electric-magnetic duality is simply multiplication by exp(iθ).

**How the definition helps.** Taking real and imaginary parts of i∂<sub>t</sub>(E + icB) = c∇×(E + icB) recovers Faraday's law and the Ampère–Maxwell law simultaneously, while ∇·F = 0 combines both Gauss laws (our own). Multiplying F by exp(iθ) commutes with the linear equation, generating continuous duality rotations instantly (our own).

**Wikipedia:** [Riemann–Silberstein vector](https://en.wikipedia.org/wiki/Riemann%E2%80%93Silberstein_vector). It says: “In mathematical physics, in particular electromagnetism, the Riemann–Silberstein vector or Weber vector named after Bernhard Riemann, Heinrich Martin Weber and Ludwik Silberstein, (or sometimes ambiguously called the "electromagnetic field") is a complex vector that combines the electric field E and the magnetic field B.”

**Sources:**

- L. Silberstein, Elektromagnetische Grundgleichungen in bivectorieller Behandlung, Ann. Phys. 327 (1907) 579–586

### The null-wavevector polarization quotient leaves two modes

**Remember:** Quotienting transverse amplitudes k·a = 0 by gauge multiples of null k cuts four components to two polarizations.

*True by definition.* Rank \#13299. MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let k be a nonzero lightlike wave vector in four-dimensional spacetime, so k·k = 0. A physical polarization at k is a complex four-vector amplitude a with k·a = 0. Two amplitudes that differ by a complex multiple of k count as the same polarization.

**Problem.** At each nonzero lightlike wave vector, the complex space of physical polarizations has dimension two.

**How the definition helps.** The constraint k·a = 0 cuts four dimensions to three. Since k·k = 0, k itself meets the constraint, so identifying multiples of k removes one more dimension (our own). Maxwell’s equations justify the constraint, and the freedom to change the potential justifies the identification.

**nLab:** [wave polarization](https://ncatlab.org/nlab/show/wave+polarization). It says: “Therefore in this case the space of physically distinguishable polarizations for given wave vector k is the quotient space”

**Sources:** none listed.

### Zero far-field pattern forces exterior silence

**Remember:** Defining an outgoing wave's far-field pattern E∞(ŝ) lets Rellich's theorem prove zero far field means silence.

*Rules out counterexamples.* Rank \#13313. MSC 78A40 (Waves and radiation in optics and electromagnetic theory), 78A46. arXiv physics.optics. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A field is outgoing if it radiates away from its source in the following sense. Outside the source, E(rŝ) = exp(ikr)E∞(ŝ)/r + O(r⁻²) uniformly over unit directions ŝ, with time factor exp(−iωt) and wave number k &gt; 0. Its far-field pattern E∞(ŝ) is the amplitude it carries to infinity in direction ŝ.

**Problem.** For a smooth current supported inside a ball, the outgoing field has zero far-field pattern exactly when the field vanishes outside the ball.

**How the definition helps.** By Rellich’s uniqueness theorem, an outgoing field outside the ball is fixed by its far-field pattern, so a zero pattern forces a zero field (our own explanation). Without the outgoing condition this fails: an incoming spherical wave has no outgoing amplitude but is not zero (our own counterexample).

**Paper or page:** [Nonradiating sources of Maxwell's equations](https://arxiv.org/abs/2402.10407v1). It says: “is nonradiating if and only if E∞(x̂) = 0.”

**Sources:**

- [Peijun Li and Jue Wang, Nonradiating sources of Maxwell's equations](https://arxiv.org/abs/2402.10407v1)

### Optical caustics locate ray singularities as wavefront envelopes

**Remember:** Defining a caustic as the ray family's envelope pinpoints where ray count jumps and intensity diverges.

*True by definition.* Rank \#13366. MSC 78A05 (Geometric optics). arXiv physics.optics, math.SG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An optical caustic is the envelope curve or surface tangent to a family of reflected or refracted rays, equivalently the critical-value locus of the projection from the Lagrangian ray manifold to space.

**Problem.** Across a smooth fold caustic the number of geometric rays reaching a point jumps by two, and geometric-optics intensity diverges along the caustic locus.

**How the definition helps.** At envelope points the Jacobian determinant of the ray map from initial wavefront coordinates to position vanishes, forcing the cross-sectional area of a ray tube to collapse to zero and intensity to blow up (our own). Singularity theory then classifies generic stable caustics into folds, cusps, and higher catastrophes (our own).

**Wikipedia:** [Caustic (optics)](https://en.wikipedia.org/wiki/Caustic_%28optics%29). It says: “The caustic is a curve or surface to which each of the light rays is tangent, defining a boundary of an envelope of rays as a curve of concentrated light.”

**Sources:**

- M. V. Berry and C. Upstill, Catastrophe Optics: Morphologies of Caustics and Their Diffraction Patterns (1980)

### Fixed cycle fluxes remove harmonic ambiguity in Maxwell fields

**Remember:** Specifying cycle integrals fixes the cohomology class, leaving a unique closed form F solving d⋆F = j.

*Rules out counterexamples.* Rank \#13446. MSC 78A25 (Electromagnetic theory (general)). arXiv math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed form F is one with dF = 0. On a compact oriented Riemannian manifold without boundary, its fluxes are its integrals over all closed cycles of its degree.

**Problem.** Let j be an exact (n − k + 1)-form in dimension n, and let ⋆ be the Hodge star. Among the closed k-forms with the same fluxes as a given one, exactly one F satisfies d⋆F = j.

**How the definition helps.** Two solutions with the same fluxes differ by a harmonic form with zero fluxes. Such a form is exact by de Rham’s theorem, and a harmonic exact form is zero. The Hodge decomposition gives existence. Without fixed fluxes, a constant area form on a flat torus with zero current shows the ambiguity (our own).

**nLab:** [Hodge-Maxwell theorem](https://ncatlab.org/nlab/show/Hodge-Maxwell+theorem). It says: “there is in each de Rham cohomology class of degree k a unique representative closed k-form F”

**Sources:** none listed.

### Hierarchical multipole-to-local translation accelerates N-body EM to O(N)

**Remember:** Translating octree multipole expansions to local expansions drops dense N-body EM products from O(N²) to O(N).

*Makes the theorem clean to state or prove.* Rank \#2808. MSC 78M16 (Multipole methods applied to problems in optics and electromagnetic theory), 78M05. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Fast Multipole Method (FMM) partitions sources into a spatial hierarchy of boxes, compresses each box's far field into a truncated multipole expansion, translates expansions between well-separated boxes into local expansions, and evaluates nearby pairs directly.

**Problem.** For N electrostatic charges or surface-current basis functions at prescribed accuracy ε, each iterative matrix-vector product runs in O(N) (or O(N log N) at high frequency) time and memory instead of O(N²).

**How the definition helps.** Because well-separated boxes interact solely through fixed-rank multipole-to-local translations independent of how many points sit inside each box, every box touches only O(1) interaction-list neighbors per tree level (our own). The analytical work is proving exponential truncation bounds via addition theorems and diagonalizing Helmholtz translations (our own).

**Wikipedia:** [Fast multipole method](https://en.wikipedia.org/wiki/Fast_multipole_method). It says: “If the FMM is then applied in a hierarchical manner, it can improve the complexity of matrix-vector products in an iterative solver from 𝒪(N2) to 𝒪(N) in finite arithmetic, i.e., given a tolerance ε, the matrix-vector product is guaranteed to be within a tolerance ε.”

**Sources:**

- L. Greengard and V. Rokhlin, J. Comput. Phys. 73 (1987)
- W. C. Chew et al., Fast and Efficient Algorithms in Computational Electromagnetics (2001)

### The WKB phase-amplitude ansatz solves graded-index wave equations asymptotically

**Remember:** Separating rapid phase e<sup>±ik₀∫n dz</sup> from slow amplitude n<sup>-1/2</sup> solves graded-index wave ODEs asymptotically.

*Makes the theorem clean to state or prove.* Rank \#3880. MSC 78M35 (Asymptotic analysis in optics and electromagnetic theory), 78A40. arXiv math-ph, physics.optics. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The WKB (Liouville–Green) ansatz writes a short-wavelength field in a slowly varying refractive profile n(z) as u(z) = A(z) exp(i k₀ S(z)) and expands the phase S and amplitude A in inverse powers of the wavenumber k₀.

**Problem.** Away from turning points where the local axial wavenumber vanishes, 1D graded-index waveguide and stratified-atmosphere Helmholtz equations integrate in closed form to u(z) \~ n(z)<sup>−1/2</sup> exp(±i k₀ ∫ n(z) dz), conserving wave energy flux.

**How the definition helps.** Substituting the exponential ansatz decouples the leading O(k₀²) eikonal equation (S')² = n² from the O(k₀) transport equation (A² S')' = 0, which integrates immediately to A ∝ (S')<sup>−1/2</sup> (our own). Connecting oscillatory and evanescent regions across turning points where S' = 0 requires matching to Airy functions (our own).

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “In mathematical physics, the WKB approximation or WKB method is a technique for finding approximate solutions to linear differential equations with spatially varying coefficients.”

**Sources:**

- C. M. Bender and S. A. Orszag, Advanced Mathematical Methods for Scientists and Engineers (1999)
- L. M. Brekhovskikh, Waves in Layered Media (1980)

### Stationary-phase localization extracts high-frequency ray fields from integrals

**Remember:** Localizing oscillatory integrals ∫a(x)e<sup>ikφ(x)</sup>dx where ∇φ = 0 extracts ray amplitudes and caustic phase shifts.

*Makes the theorem clean to state or prove.* Rank \#4518. MSC 78M35 (Asymptotic analysis in optics and electromagnetic theory), 41A60. arXiv math.CA, physics.optics. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The stationary-phase approximation evaluates an oscillatory diffraction integral ∫ a(x) e<sup>ikφ(x)</sup> dx as k → ∞ by expanding the phase φ(x) to quadratic order solely around its critical points where ∇φ(x₀) = 0.

**Problem.** In the short-wavelength limit, Kirchhoff and angular-spectrum diffraction integrals collapse to explicit algebraic sums over Fermat stationary rays, automatically giving geometric spreading and the π/2 Maslov phase jump past foci.

**How the definition helps.** Away from critical points, rapid oscillation cancels by integration by parts at O(k<sup>−∞</sup>), leaving only Gaussian Fresnel integrals at each nondegenerate stationary point whose Hessian determinant supplies both amplitude spreading and signature phase (our own). Degenerate caustics where det(Hess φ) = 0 require higher-order catastrophe integrals such as Airy or Pearcey functions (our own).

**Wikipedia:** [Stationary phase approximation](https://en.wikipedia.org/wiki/Stationary_phase_approximation). It says: “In mathematics, the stationary phase approximation is a basic principle of asymptotic analysis, applying to functions given by integration against a rapidly-varying complex exponential.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics, 7th ed. (1999)
- N. Bleistein and R. A. Handelsman, Asymptotic Expansions of Integrals (1986)

### Commuting de Rham subcomplexes eliminate spurious Maxwell modes

**Remember:** Choosing finite elements forming a commuting de Rham subcomplex guarantees Maxwell stability without fake modes.

*True by definition.* Rank \#6202. MSC 78M10 (Finite element, Galerkin and related methods applied to problems in optics and electromagnetic theory). arXiv math.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Finite element exterior calculus chooses discrete finite-element spaces (such as Nédélec curl-conforming edge elements) forming a subcomplex of the de Rham complex connected by bounded commuting projections.

**Problem.** Discretizing Maxwell's curl-curl eigenproblem on a commuting de Rham subcomplex is spectrally stable and free of spurious nonzero-frequency eigenmodes.

**How the definition helps.** Because the discrete gradient maps exactly onto the kernel of the discrete curl (preserving cohomology), zero-frequency gradient modes stay strictly separated from physical transverse modes (our own). Standard nodal finite elements break this exactness and pollute spectra with fake modes (our own).

**Wikipedia:** [Finite element exterior calculus](https://en.wikipedia.org/wiki/Finite_element_exterior_calculus). It says: “Discretization to a mesh-related subcomplex is done requiring a collection of projection operators which commute with the differential operators.”

**Sources:**

- D. N. Arnold, R. S. Falk, and R. Winther, Finite Element Exterior Calculus, Homological Techniques, and Applications, Acta Numerica 15 (2006) 1–155

### Mixed Lagrange-multiplier FEM stabilizes zero-frequency Maxwell curl–curl

**Remember:** Adding a scalar Lagrange multiplier enforces Gauss's law weakly, making the singular curl–curl system well-posed.

*Rules out counterexamples.* Rank \#6292. MSC 78M10 (Finite element, Galerkin and related methods applied to problems in optics and electromagnetic theory), 65N30. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The mixed finite element formulation of Maxwell's equations pairs the vector electric field in H(curl) with an auxiliary scalar Lagrange multiplier p in H¹ that enforces the weak divergence constraint ∇ · (εE) = ρ.

**Problem.** Introducing the multiplier removes the infinite-dimensional gradient kernel of the curl–curl operator at zero or low frequency, yielding a uniquely solvable saddle-point system.

**How the definition helps.** Because gradient fields lie in the nullspace of curl, pairing E with p couples the gradient subspace bijectively to the multiplier equation so the block saddle-point matrix is invertible (our own). The hard work is verifying the discrete Babuška–Brezzi inf-sup compatibility condition between the vector and scalar finite-element spaces (our own).

**Wikipedia:** [Mixed finite element method](https://en.wikipedia.org/wiki/Mixed_finite_element_method). It says: “In numerical analysis, a mixed finite element method, is a variant of the finite element method in which extra fields to be solved are introduced during the posing a partial differential equation problem.”

**Sources:**

- P. Monk, Finite Element Methods for Maxwell's Equations (2003)
- D. Boffi, F. Brezzi, and M. Fortin, Mixed Finite Element Methods and Applications (2013)

### Finite Integration Technique encodes Maxwell's laws as exact grid algebra

**Remember:** Defining primal edge voltages and dual face fluxes turns Maxwell's integral laws into exact SC = 0 grid algebra.

*True by definition.* Rank \#6379. MSC 78M12 (Finite volume methods, finite integration techniques applied to problems in optics and electromagnetic theory), 78M20. arXiv physics.comp-ph, math.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Finite Integration Technique (FIT) replaces pointwise fields by exact line integrals (electric and magnetic grid voltages) and surface integrals (magnetic and electric fluxes) allocated on a primal-dual cell complex, linked by material matrices.

**Problem.** Maxwell's grid equations preserve discrete Gauss's laws, charge conservation, and Poynting energy conservation algebraically on arbitrary conforming cell complexes.

**How the definition helps.** Because the discrete divergence matrix S and curl matrix C encode pure incidence topology of faces and edges, the identities SC = 0 and C̃ = Cᵀ hold identically independent of mesh geometry or material inhomogeneity (our own). The modeling work lies in constructing symmetric positive-definite constitutive matrices linking primal and dual complexes (our own).

**Wikipedia:** [Computational electromagnetics](https://en.wikipedia.org/wiki/Computational_electromagnetics). It says: “The finite integration technique (FIT) is a spatial discretization scheme to numerically solve electromagnetic field problems in time and frequency domain. It preserves basic topological properties of the continuous equations such as conservation of charge and energy.”

**Sources:**

- T. Weiland, Int. J. Numer. Model. 9 (1996)
- M. Clemens and T. Weiland, Prog. Electromagn. Res. 32 (2001)

### Plane-wave expansion converts photonic band gaps to Hermitian eigenproblems

**Remember:** Expanding periodic H-fields and ε⁻¹(r) in reciprocal plane waves turns photonic bands into Hermitian eigenproblems.

*True by definition.* Rank \#6467. MSC 78M22 (Spectral, collocation and related methods applied to problems in optics and electromagnetic theory), 78A48. arXiv physics.optics, physics.comp-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The plane-wave expansion method (PWEM) expresses the Bloch-periodic magnetic field H<sub>k</sub>(r) and inverse permittivity ε⁻¹(r) of a photonic crystal as truncated Fourier series over reciprocal lattice vectors G.

**Problem.** Computing the dispersion relation ω<sub>n</sub>(k) and photonic band gaps of any periodic lossless dielectric reduces to a finite-dimensional Hermitian matrix eigenvalue problem for each Bloch wavevector k.

**How the definition helps.** Writing the master equation in H makes the operator ∇ × (ε⁻¹ ∇ × ·) Hermitian and transverse (k + G) · H<sub>G</sub> = 0 algebraic, so truncating to N reciprocal vectors immediately yields a Hermitian eigenproblem with real frequencies (our own). Convergence for discontinuous dielectric interfaces requires careful Fourier factorization of ε⁻¹ (our own).

**Wikipedia:** [Plane wave expansion method](https://en.wikipedia.org/wiki/Plane_wave_expansion_method). It says: “Plane wave expansion method (PWE) refers to a computational technique in electromagnetics to solve the Maxwell's equations by formulating an eigenvalue problem out of the equation. This method is popular among the photonic crystal community as a method of solving for the band structure (dispersion relation) of specific photonic crystal geometries.”

**Sources:**

- J. D. Joannopoulos et al., Photonic Crystals: Molding the Flow of Light, 2nd ed. (2008)
- S. G. Johnson and J. D. Joannopoulos, Opt. Express 8 (2001)

### Arnoldi Krylov projection builds passive reduced electromagnetic macromodels

**Remember:** Congruence-projecting Maxwell or RLC matrices onto an Arnoldi Krylov basis preserves both moments and passivity.

*True by definition.* Rank \#6570. MSC 78M34 (Model reduction in optics and electromagnetic theory), 78A55. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Krylov-subspace model order reduction (such as PRIMA) constructs an orthonormal basis Q of the order-q Krylov subspace K<sub>q</sub>(A⁻¹, b) via the Arnoldi iteration and forms the reduced system by congruence transformation Qᵀ C Q and Qᵀ G Q.

**Problem.** The q-dimensional reduced electromagnetic or interconnect macromodel matches the first q frequency moments of the full system while automatically preserving passivity (positive-realness) and stability.

**How the definition helps.** Orthonormalizing via Arnoldi avoids the exponential ill-conditioning of explicit Padé moments, while congruence projection Qᵀ M Q preserves positive-semidefiniteness of the symmetric energy and loss matrices by elementary linear algebra (our own). Choosing expansion frequencies and truncation order q to meet a broadband error tolerance requires adaptive interpolation analysis (our own).

**Wikipedia:** [Arnoldi iteration](https://en.wikipedia.org/wiki/Arnoldi_iteration). It says: “Arnoldi finds an approximation to the eigenvalues and eigenvectors of general (possibly non-Hermitian) matrices by constructing an orthonormal basis of the Krylov subspace, which makes it particularly useful when dealing with large sparse matrices.”

**Sources:**

- A. Odabasioglu, M. Celik, and L. T. Pileggi, IEEE Trans. Comput.-Aided Des. 17 (1998)
- A. C. Antoulas, Approximation of Large-Scale Dynamical Systems (2005)

### Raviart–Thomas (RWG) basis functions eliminate spurious edge line charges

**Remember:** Choosing surface current bases with continuous normal flow across edges keeps surface divergence finite everywhere.

*Rules out counterexamples.* Rank \#7128. MSC 78M05 (Method of moments applied to problems in optics and electromagnetic theory), 78M10. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Raviart–Thomas (and on triangulated surfaces, Rao–Wilton–Glisson) basis functions are piecewise-polynomial vector fields attached to mesh edges whose normal component is continuous across every shared edge and vanishes on boundary edges.

**Problem.** Expanding surface electric currents in RWG basis functions yields bounded piecewise-constant surface charge densities via ∇<sub>s</sub> · J = −iωρ, preventing nonphysical singular line charges along triangle edges in Method of Moments.

**How the definition helps.** Normal continuity across each shared edge cancels jump singularities in the surface divergence, ensuring that divergence maps the current space cleanly onto piecewise polynomials (our own). The analytical work is proving inf-sup stability and accurate integration of the singular self-patch EFIE matrix entries (our own).

**Wikipedia:** [Raviart–Thomas basis functions](https://en.wikipedia.org/wiki/Raviart%E2%80%93Thomas_basis_functions). It says: “The space RTq spanned by the Raviart–Thomas basis functions of order q is the smallest polynomial space such that the divergence maps RTq onto Pq, the space of piecewise polynomials of order q.”

**Sources:**

- S. M. Rao, D. R. Wilton, and A. W. Glisson, IEEE Trans. Antennas Propag. 30 (1982)
- W. C. Gibson, The Method of Moments in Electromagnetics (2014)

### Schwinger's stationary functional yields second-order scattering amplitudes

**Remember:** Dividing squared source projections by the bilinear form makes scattering amplitudes scale-free and stationary.

*True by definition.* Rank \#7220. MSC 78M30 (Variational methods applied to problems in optics and electromagnetic theory), 78A45. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Schwinger variational principle expresses a scattering amplitude or waveguide-discontinuity admittance as the homogeneous ratio ⟨u<sub>in</sub>, J⟩ ⟨J̃, u<sub>out</sub>⟩ / ⟨J̃, L J⟩ of linear source projections to the integral-operator bilinear form.

**Problem.** The Schwinger functional is invariant under rescaling the trial currents J and J̃ and is stationary at the exact Lippmann–Schwinger or aperture-integral solution, yielding O(δ²)-accurate scattering parameters from rough O(δ) trial fields.

**How the definition helps.** Forming the ratio of squared linear functionals to the quadratic operator pairing cancels unknown amplitude scaling automatically and makes the first variation vanish precisely when L J = u<sub>in</sub> and Lᵀ J̃ = u<sub>out</sub> (our own). Computing accurate bounds still requires evaluating the double Green's-function integral ⟨J̃, L J⟩ for the chosen trial basis (our own).

**Wikipedia:** [Schwinger variational principle](https://en.wikipedia.org/wiki/Schwinger_variational_principle). It says: “Schwinger variational principle is a variational principle which expresses the scattering T-matrix as a functional depending on two unknown wave functions. The functional attains stationary value equal to actual scattering T-matrix.”

**Sources:**

- J. Schwinger and D. S. Saxon, Discontinuities in Waveguides (1968)
- R. E. Collin, Field Theory of Guided Waves, 2nd ed. (1991)

### Uniform theory of diffraction heals shadow singularities via canonical edge rays

**Remember:** Weighting Keller's edge diffraction coefficients by Fresnel transition functions keeps shadow-boundary rays smooth.

*Rules out counterexamples.* Rank \#7309. MSC 78M35 (Asymptotic analysis in optics and electromagnetic theory), 78A45. arXiv physics.optics, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The uniform theory of diffraction (UTD) augments geometric optics with edge- and vertex-diffracted rays weighted by canonical wedge diffraction coefficients multiplied by Fresnel transition functions F(X).

**Problem.** High-frequency electromagnetic scattering around electrically large conductors reduces to a finite sum of incident, reflected, and diffracted rays that remains continuous and finite directly across light-shadow boundaries.

**How the definition helps.** Because high-frequency diffraction is purely local to edges and wedges, matching the exact Sommerfeld half-plane solution supplies universal Fresnel transition factors whose jump exactly cancels the step discontinuity of geometric optics (our own). Extending UTD to curved surfaces, double diffraction, and impedance wedges requires careful asymptotic matching of creeping waves (our own).

**Wikipedia:** [Uniform theory of diffraction](https://en.wikipedia.org/wiki/Uniform_theory_of_diffraction). It says: “The uniform theory of diffraction approximates near field electromagnetic fields as quasi optical and uses knife-edge diffraction to determine diffraction coefficients for each diffracting object-source combination.”

**Sources:**

- J. B. Keller, J. Opt. Soc. Am. 52 (1962)
- R. G. Kouyoumjian and P. H. Pathak, Proc. IEEE 62 (1974)

### Mixed-potential EFIE reduces the hypersingular dyadic kernel to 1/R

**Remember:** Splitting E = −iωA − ∇Φ in Lorenz gauge lets integration by parts shift derivatives, lowering the kernel to 1/R.

*Makes the theorem clean to state or prove.* Rank \#7898. MSC 78M05 (Method of moments applied to problems in optics and electromagnetic theory), 78A45. arXiv physics.comp-ph, math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The mixed-potential electric-field integral equation expresses the scattered electric field from surface current J through Lorenz-gauge vector and scalar potentials, E<sub>s</sub> = −iωA(J) − ∇Φ(∇<sub>s</sub> · J), each convolved with the 1/R Green's function.

**Problem.** When tested against div-conforming vector basis functions, the mixed-potential EFIE replaces the non-integrable 1/R³ dyadic Green's singularity with weakly integrable 1/R surface integrals.

**How the definition helps.** Testing the gradient term −∇Φ against a div-conforming function T integrates by parts to transfer ∇ onto T as ∇<sub>s</sub> · T, leaving only the scalar 1/R Helmholtz kernel acting on J and ∇<sub>s</sub> · J (our own). The remaining work is evaluating the weakly singular self-element integrals accurately and handling low-frequency breakdown between A and Φ (our own).

**Wikipedia:** [Electric-field integral equation](https://en.wikipedia.org/wiki/Electric-field_integral_equation). It says: “By combining the above definitions of the electric scalar potential and the Lorenz gauge, we can now write what is called the electric field integral equation (EFIE), relating the electric field E to the vector potential A”

**Sources:**

- R. F. Harrington, Field Computation by Moment Methods (1968)
- A. F. Peterson, S. L. Ray, and R. Mittra, Computational Methods for Electromagnetics (1998)

### Waterman's T-matrix turns nonspherical particle scattering into matrix algebra

**Remember:** Mapping incident to scattered spherical-wave modes by one matrix T makes multi-angle scattering pure algebra.

*True by definition.* Rank \#7993. MSC 78M16 (Multipole methods applied to problems in optics and electromagnetic theory), 78A45. arXiv physics.optics, physics.comp-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Waterman's transition matrix (T-matrix) is the linear operator mapping the vector spherical-harmonic expansion coefficients of any incident electromagnetic wave to those of the scattered wave outside the particle's circumscribing sphere.

**Problem.** Once computed from the particle's shape and permittivity alone, the T-matrix yields scattered fields for every illumination direction and enables exact analytic orientational averaging via Wigner rotation matrices.

**How the definition helps.** Because the T-matrix depends strictly on the scatterer and not on the incident field, rotating the particle merely conjugates T by unitary Wigner D-matrices, turning orientation averages into closed-form traces (our own). The computational work is assembling well-conditioned surface integrals via the extended boundary condition without ill-conditioning for extreme aspect ratios (our own).

**Wikipedia:** [T-matrix method](https://en.wikipedia.org/wiki/T-matrix_method). It says: “The transition matrix method (T-matrix method or TMM) is a computational technique of light scattering by nonspherical particles originally formulated by Peter C. Waterman in 1965. The technique is also known as null field method and extended boundary condition method (EBCM).”

**Sources:**

- P. C. Waterman, Proc. IEEE 53 (1965)
- M. I. Mishchenko, L. D. Travis, and A. A. Lacis, Scattering, Absorption, and Emission of Light by Small Particles (2002)

### Walk-on-spheres computes 3D electrostatic potentials without meshing space

**Remember:** Jumping uniformly to the largest inscribed sphere uses harmonic mean values to solve Laplace's equation grid-free.

*Makes the theorem clean to state or prove.* Rank \#8090. MSC 78M31 (Monte Carlo methods applied to problems in optics and electromagnetic theory), 65C05. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The walk-on-spheres (WoS) algorithm evaluates the solution of Laplace's equation at a point x by repeatedly jumping to a uniformly random point on the largest sphere centered at x contained inside the domain until reaching an ε-shell around the boundary.

**Problem.** Averaging boundary potentials at the stopping points of independent WoS trajectories gives an unbiased grid-free estimator for 3D electrostatic potentials and mutual capacitances in O(log(1/ε)) expected steps per walk.

**How the definition helps.** Rotational symmetry of Brownian motion guarantees that its first exit from any inscribed sphere is exactly uniform, matching the spherical mean-value theorem for harmonic potentials without simulating tiny Brownian steps (our own). The probabilistic work is proving logarithmic step-count bounds near complex conductor corners and reducing Monte Carlo variance (our own).

**Wikipedia:** [Walk-on-spheres method](https://en.wikipedia.org/wiki/Walk-on-spheres_method). It says: “It relies on probabilistic interpretations of PDEs, and simulates paths of Brownian motion (or for some more general variants, diffusion processes), by sampling only the exit-points out of successive spheres, rather than simulating in detail the path of the process.”

**Sources:**

- M. E. Muller, Ann. Math. Stat. 27 (1956)
- Y. L. Le Coz and R. B. Iverson, Solid-State Electron. 35 (1992)

### Padé moment matching recovers broadband frequency sweeps from one solve

**Remember:** Matching frequency moments to a rational Padé function captures resonant poles across a band from one solve.

*Makes the theorem clean to state or prove.* Rank \#8164. MSC 78M34 (Model reduction in optics and electromagnetic theory), 41A21. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Padé-based asymptotic waveform evaluation (AWE) expands an electromagnetic system's frequency-domain transfer function around a reference frequency s₀ in power-series moments and fits a low-order rational function P<sub>L</sub>(s)/Q<sub>M</sub>(s) matching the first L + M + 1 moments.

**Problem.** Broadband scattering, waveguide, and interconnect frequency responses with sharp resonant poles are reconstructed accurately from a single matrix factorization instead of solving large linear systems at every frequency.

**How the definition helps.** Because rational functions possess poles, a Padé approximant reproduces resonant peaks far outside the radius of convergence of a truncated Taylor polynomial while computing each moment only via cheap back-substitutions (our own). The numerical hazard is ill-conditioning of explicit high-order moment matrices, which motivates orthogonal Krylov methods (our own).

**Wikipedia:** [Padé approximant](https://en.wikipedia.org/wiki/Pad%C3%A9_approximant). It says: “The Padé approximant often gives better approximation of the function than truncating its Taylor series, and it may still work where the Taylor series does not converge.”

**Sources:**

- L. T. Pillage and R. A. Rohrer, IEEE Trans. Comput.-Aided Des. 9 (1990)
- C. J. Reddy et al., IEEE Trans. Antennas Propag. 46 (1998)

### The Leontovich impedance boundary condition eliminates conductor interiors

**Remember:** Enforcing E<sub>t</sub> = Z<sub>s</sub>(n̂ × H<sub>t</sub>) on a conductor collapses skin-depth eddy currents into a local Robin condition.

*Makes the theorem clean to state or prove.* Rank \#8725. MSC 78M15 (Boundary element methods applied to problems in optics and electromagnetic theory), 78A45. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Leontovich (Robin-type) surface impedance boundary condition constrains tangential fields on the surface of a good conductor by n̂ × (n̂ × E) = −Z<sub>s</sub> (n̂ × H), where Z<sub>s</sub> = √(iωμ/σ) is the surface impedance.

**Problem.** When the electromagnetic skin depth is much smaller than the scatterer's radius of curvature, the coupled interior-exterior scattering problem reduces to a single exterior boundary-value problem without meshing the conductor interior.

**How the definition helps.** Replacing the thin skin-depth penetration layer by a local linear Robin coupling between E<sub>t</sub> and H<sub>t</sub> removes all interior degrees of freedom while preserving ohmic power dissipation Re(Z<sub>s</sub>) &gt; 0 (our own). Asymptotic boundary-layer analysis is needed to prove error bounds in powers of the skin depth to curvature ratio (our own).

**Wikipedia:** [Robin boundary condition](https://en.wikipedia.org/wiki/Robin_boundary_condition). It says: “The Robin boundary condition specifies a linear combination of the value of a function and the value of its derivative at the boundary of a given domain.”

**Sources:**

- T. B. A. Senior and J. L. Volakis, Approximate Boundary Conditions in Electromagnetics (1995)
- L. D. Landau, E. M. Lifshitz, and L. P. Pitaevskii, Electrodynamics of Continuous Media (1984)

### Paraxial one-way beam propagation turns 3D waveguide PDEs into z-marching

**Remember:** Factoring out e<sup>ik<sub>0</sub> n<sub>0</sub> z</sup> and dropping ∂²/∂z² turns a 3D elliptic waveguide PDE into a 2D initial-value march.

*Makes the theorem clean to state or prove.* Rank \#8817. MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory), 78A50. arXiv physics.optics, physics.comp-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The beam propagation method (BPM) extracts a reference axial carrier e<sup>ik₀n₀z</sup> from a guided optical field and replaces the second-order Helmholtz operator with a first-order paraxial (or Padé wide-angle) one-way equation in the propagation coordinate z.

**Problem.** Simulating light propagation through slowly varying optical waveguides hundreds of wavelengths long reduces from a global 3D boundary-value solve to a sequence of 2D transverse updates marching forward in z.

**How the definition helps.** Neglecting backward reflections reduces the axial order from two to one, converting an elliptic Helmholtz problem into a Schrödinger-like evolutionary PDE solvable step-by-step via Crank–Nicolson or split-step schemes (our own). Extending beyond narrow angles requires rational Padé approximations to the square-root propagator √(1 + P) (our own).

**Wikipedia:** [Beam propagation method](https://en.wikipedia.org/wiki/Beam_propagation_method). It says: “These one-way models involve only a first order derivative in the variable z (for the waveguide axis) and they can be solved as "initial" value problem.”

**Sources:**

- M. D. Feit and J. A. Fleck, Appl. Opt. 17 (1978)
- K. Okamoto, Fundamentals of Optical Waveguides (2021)

### Pseudospectral FFT curls reach spectral accuracy at two cells per wavelength

**Remember:** Evaluating spatial curls via FFT multiplication by ik while applying ε(x) on the grid removes grid dispersion.

*Makes the theorem clean to state or prove.* Rank \#8890. MSC 78M22 (Spectral, collocation and related methods applied to problems in optics and electromagnetic theory), 65M70. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudospectral time-domain (PSTD) Maxwell solver stores fields on a spatial quadrature grid, evaluates spatial derivatives globally via fast Fourier transforms (multiplying by ik in wavenumber space), and multiplies spatially varying constitutive parameters pointwise on the grid.

**Problem.** For smooth electromagnetic waves in electrically large domains, FFT pseudospectral differentiation achieves spectral accuracy and negligible numerical dispersion down to the Nyquist limit of two grid cells per wavelength.

**How the definition helps.** Because Fourier differentiation is exact for every band-limited plane wave up to the Nyquist frequency, phase-velocity error vanishes spatially instead of shrinking only as O(Δx²), while alternating FFT and real-space products costs O(N log N) (our own). Wrap-around periodicity must be suppressed using absorbing PML boundaries, and sharp material jumps suffer Gibbs oscillations (our own).

**Wikipedia:** [Pseudo-spectral method](https://en.wikipedia.org/wiki/Pseudo-spectral_method). It says: “They are closely related to spectral methods, but complement the basis by an additional pseudo-spectral basis, which allows representation of functions on a quadrature grid. This simplifies the evaluation of certain operators, and can considerably speed up the calculation when using fast algorithms such as the fast Fourier transform.”

**Sources:**

- Q. H. Liu, Microw. Opt. Technol. Lett. 15 (1997)
- L. N. Trefethen, Spectral Methods in MATLAB (2000)

### Proper orthogonal decomposition extracts the L²-optimal field snapshot basis

**Remember:** Taking leading singular vectors of field snapshots yields the L²-optimal low-rank Galerkin basis for EM sweeps.

*True by definition.* Rank \#8967. MSC 78M34 (Model reduction in optics and electromagnetic theory), 65N30. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Proper orthogonal decomposition (POD) forms a snapshot matrix of full-wave electromagnetic solutions sampled across time or design parameters and defines a reduced orthonormal basis from its leading r left singular vectors.

**Problem.** Among all r-dimensional linear subspaces, the POD basis minimizes the mean-squared projection error of the snapshot ensemble, compressing parameterized Maxwell Galerkin systems by orders of magnitude.

**How the definition helps.** By the Eckart–Young–Mirsky theorem, truncating the singular value decomposition captures the maximum possible field energy in r modes, whose neglected tail sum ∑<sub>j&gt;r</sub> σ<sub>j</sub>² directly bounds the projection error (our own). The offline cost is generating representative training snapshots and stabilizing the reduced Galerkin projection across unseen parameters (our own).

**Wikipedia:** [Proper orthogonal decomposition](https://en.wikipedia.org/wiki/Proper_orthogonal_decomposition). It says: “The proper orthogonal decomposition is a numerical method that enables a reduction in the complexity of computer intensive simulations”

**Sources:**

- J. S. Hesthaven, G. Rozza, and B. Stamm, Certified Reduced Basis Methods for Parametrized Partial Differential Equations (2016)
- M. W. Hess and P. Benner, IEEE Trans. Microw. Theory Tech. 61 (2013)

### Bruggeman's self-consistent medium predicts the percolation threshold

**Remember:** Embedding every phase symmetrically in ε<sub>eff</sub> makes mean dipole polarization vanish and predicts percolation.

*True by definition.* Rank \#9062. MSC 78M40 (Homogenization in optics and electromagnetic theory), 78A48, 74Q15. arXiv cond-mat.mtrl-sci, physics.optics. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Bruggeman's effective medium approximation embeds spheres of every constituent phase symmetrically in the unknown effective background ε<sub>eff</sub> and defines ε<sub>eff</sub> by requiring the volume-weighted average induced dipole polarization ∑ f<sub>i</sub> (ε<sub>i</sub> − ε<sub>eff</sub>)/(ε<sub>i</sub> + 2ε<sub>eff</sub>) = 0.

**Problem.** Unlike asymmetric host-inclusion mixing laws, Bruggeman's symmetric equation predicts a sharp conductor–insulator percolation threshold at volume fraction f<sub>c</sub> = 1/3 in three dimensions (1/2 in two dimensions).

**How the definition helps.** Treating host and inclusion on equal footing makes the self-consistency equation quadratic in ε<sub>eff</sub>; setting one phase's conductivity to zero immediately gives a piecewise-linear root that vanishes below f<sub>c</sub> = 1/3 (our own). Capturing true fractal critical exponents near percolation requires going beyond mean-field single-sphere embedding (our own).

**Wikipedia:** [Effective medium approximations](https://en.wikipedia.org/wiki/Effective_medium_approximations). It says: “Indeed, among the numerous effective medium approximations, only Bruggeman's symmetrical theory is able to predict a threshold.”

**Sources:**

- D. A. G. Bruggeman, Ann. Phys. 416 (1935)
- G. W. Milton, The Theory of Composites (2002)

### Godunov upwind Riemann fluxes stabilize hyperbolic finite-volume Maxwell schemes

**Remember:** Solving the local 1D Maxwell Riemann problem at each face splits incoming and outgoing waves for upwind stability.

*True by definition.* Rank \#9768. MSC 78M12 (Finite volume methods, finite integration techniques applied to problems in optics and electromagnetic theory), 65M08. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Godunov's scheme for hyperbolic time-domain Maxwell equations defines the numerical flux across each cell interface as the exact solution of the 1D Riemann jump problem normal to that face using the characteristic wave speeds ±c.

**Problem.** Upwind Riemann-flux finite-volume Maxwell updates automatically respect wave causality across dielectric interfaces and guarantee L² energy stability under the CFL time-step bound.

**How the definition helps.** Decomposing tangential jump fields into left- and right-going impedance-weighted Riemann invariants E<sub>t</sub> ± Z(n̂ × H<sub>t</sub>) selects only information propagating into each cell, introducing strictly dissipative jump terms (our own). Higher-order accuracy then requires slope-limited reconstructions to maintain monotonicity without excessive numerical damping (our own).

**Wikipedia:** [Godunov's scheme](https://en.wikipedia.org/wiki/Godunov%27s_scheme). It says: “One can think of this method as a conservative finite volume method which solves exact, or approximate Riemann problems at each inter-cell boundary.”

**Sources:**

- C. D. Munz, P. Omnes, and R. Schneider, J. Comput. Phys. 161 (2000)
- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Finite-difference frequency-domain reduces harmonic Maxwell to sparse Ax = b

**Remember:** Replacing ∂/∂t by −iω on a Yee grid turns dispersive harmonic scattering into one sparse linear solve Ax = b.

*True by definition.* Rank \#9855. MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory), 65N06. arXiv physics.comp-ph, physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The finite-difference frequency-domain (FDFD) method discretizes the time-harmonic curl operators ∇ × E = iωμH and ∇ × H = −iωε(ω)E on a staggered Yee grid, assembling a single sparse linear system Ax = b at fixed frequency ω.

**Problem.** Steady-state electromagnetic scattering in arbitrarily dispersive, anisotropic, or high-Q resonant media can be solved directly without time-stepping transients or CFL stability restrictions.

**How the definition helps.** Eliminating time via phasors converts dispersive material convolutions into pointwise multiplication by ε(ω) on the matrix diagonal, while nearest-neighbor Yee stencils keep A sparse (our own). The computational bottleneck shifts from time-step count to sparse direct factorization or preconditioned iterative solving of the indefinite Helmholtz-like matrix (our own).

**Wikipedia:** [Finite-difference frequency-domain method](https://en.wikipedia.org/wiki/Finite-difference_frequency-domain_method). It says: “The method works by transforming Maxwell's equations (or other partial differential equation) for sources and fields at a constant frequency into matrix form Ax=b. The matrix A is derived from the wave equation operator, the column vector x contains the field components, and the column vector b describes the source.”

**Sources:**

- R. C. Rumpf, Electromagnetic and Photonic Simulation for the Beginner: Finite-Difference Frequency-Domain in MATLAB (2022)
- W. Shin and S. Fan, J. Comput. Phys. 231 (2012)

### Physics-informed neural losses enforce Maxwell PDEs without interior grids

**Remember:** Penalizing automatic-differentiation Maxwell PDE residuals in the training loss enforces field laws mesh-free.

*Makes the theorem clean to state or prove.* Rank \#9934. MSC 78M32 (Neural and heuristic methods applied to problems in optics and electromagnetic theory), 68T07. arXiv physics.comp-ph, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A physics-informed neural network (PINN) parameterizes electromagnetic fields as a smooth neural network of spacetime coordinates and minimizes a composite loss summing squared Maxwell PDE residuals (computed via automatic differentiation) with boundary and sensor data terms.

**Problem.** Forward and inverse electromagnetic field problems in complex geometries can be solved directly from sparse boundary or scattered-field measurements without building a volumetric mesh or labeled interior training set.

**How the definition helps.** Differentiating the network analytically with respect to its input coordinates turns Maxwell's differential laws into a direct regularization penalty that restricts weights to physically admissible fields (our own). The practical work is balancing multi-term loss weights and mitigating spectral bias when learning high-frequency oscillatory wave fields (our own).

**Wikipedia:** [Physics-informed neural networks](https://en.wikipedia.org/wiki/Physics-informed_neural_networks). It says: “The prior knowledge of general physical laws acts in the training of neural networks (NNs) as a regularization agent that limits the space of admissible solutions, increasing the generalizability of the function approximation.”

**Sources:**

- M. Raissi, P. Perdikaris, and G. E. Karniadakis, J. Comput. Phys. 378 (2019)
- Y. Chen et al., Opt. Express 28 (2020)

### Method of moments projects open scattering onto 2D surfaces

**Remember:** Testing surface-current integral equations against basis functions reduces 3D scattering to a 2D matrix.

*True by definition.* Rank \#12401. MSC 78M05 (Method of moments applied to problems in optics and electromagnetic theory), 78M15. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The method of moments expands unknown surface currents on a scatterer in boundary basis functions and tests the resulting electromagnetic integral equation against weighting functions via an inner product.

**Problem.** Open-region 3D scattering and radiation problems reduce to a finite-dimensional linear system supported solely on the 2D scatterer surface, automatically honoring the radiation condition at infinity.

**How the definition helps.** The free-space Green's function already embeds wave propagation and outgoing radiation throughout unbounded space, so only surface currents remain unknown (our own). Testing against weighting functions turns the operator equation into a matrix equation Z I = V without meshing surrounding space (our own).

**Wikipedia:** [Method of moments (electromagnetics)](https://en.wikipedia.org/wiki/Method_of_moments_%28electromagnetics%29). It says: “The method of moments (MoM), also known as the moment method and method of weighted residuals, is a numerical method in computational electromagnetics.”

**Sources:**

- R. F. Harrington, Field Computation by Moment Methods (1968)

### Spatial harmonics turn grating diffraction into layer eigenproblems

**Remember:** Expanding periodic grating fields in spatial harmonics turns each uniform layer into a matrix eigenproblem.

*True by definition.* Rank \#13375. MSC 78M22 (Spectral, collocation and related methods applied to problems in optics and electromagnetic theory), 78A45. arXiv physics.optics, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Rigorous coupled-wave analysis (the Fourier modal method) expands electromagnetic fields and periodic permittivity inside each z-invariant grating layer into truncated spatial Fourier harmonics.

**Problem.** Maxwell's PDEs in each periodic layer reduce to a finite algebraic matrix eigenvalue problem whose eigenmodes propagate analytically in z and match across layer interfaces via scattering matrices.

**How the definition helps.** In Fourier space, transverse derivatives become diagonal matrices and multiplication by periodic permittivity becomes a Toeplitz convolution matrix, eliminating transverse coordinates completely (our own). Solving the resulting constant-coefficient ODE in z reduces propagation to matrix exponentials (our own).

**Wikipedia:** [Rigorous coupled-wave analysis](https://en.wikipedia.org/wiki/Rigorous_coupled-wave_analysis). It says: “It is a Fourier-space method so devices and fields are represented as a sum of spatial harmonics.”

**Sources:**

- M. G. Moharam and T. K. Gaylord, Rigorous Coupled-Wave Analysis of Planar-Grating Diffraction, JOSA 71 (1981) 811–818

### Born fields reveal shifted Fourier arcs of contrast

**Remember:** Replacing interior fields by the incident wave linearizes scattering so detector spectra sample Fourier arcs.

*Makes the theorem clean to state or prove.* Rank \#13139. MSC 78A46 (Inverse problems (including inverse scattering) in optics and electromagnetic theory). arXiv physics.optics. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Born approximation replaces the unknown total field inside the object by the known incoming plane wave. The resulting scattered field, the Born field, depends linearly on the contrast, the object’s departure from the background.

**Problem.** In two dimensions, take the Born field of a bounded, compactly supported contrast on a line beyond the object, perpendicular to the beam. Its propagating Fourier components along the line give the Fourier transform of the contrast on a shifted circular arc, up to a known factor.

**How the definition helps.** Multiplying the contrast by a plane wave shifts its Fourier transform, and the outgoing point-source response picks out the arc of propagating frequencies (our own explanation). The theorem concerns the approximate field itself, not the exact one.

**Paper or page:** [Diffraction Tomography, Fourier Reconstruction, and Full Waveform Inversion](https://arxiv.org/abs/2110.07921v2). It says: “\\mathcal{F}<sub>1</sub>u<sup>{\\mathrm{Born}}</sup>(k<sub>1</sub>, r\_{\\mathrm{M}}) = \\sqrt{2 \\pi } \\frac{\\i \\mathrm e<sup>{\\i</sup> \\kappa r\_{\\mathrm{M}}}}{2 \\kappa } \\mathcal{F}f\\left(k<sub>1</sub>, \\kappa -k<sub>0</sub> \\right).”

**Sources:**

- [Florian Faucher, Clemens Kirisits, Michael Quellmalz, Otmar Scherzer, Eric Setterqvist — Diffraction Tomography, Fourier Reconstruction, and Full Waveform Inversion](https://arxiv.org/abs/2110.07921v2)

### Transparent boundary maps reduce exterior scattering to a ball

**Remember:** Mapping sphere tangential E to outgoing tangential H truncates exterior Maxwell scattering exactly.

*True by definition.* Rank \#13283. MSC 78A45 (Diffraction, scattering), 78M10. arXiv math.NA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The transparent boundary map acts on tangential electric fields on a sphere. Given such a field, take the outgoing Maxwell field outside the sphere with that tangential electric trace, at the given frequency. The map returns the tangential magnetic trace of this outgoing field.

**Problem.** Consider time-harmonic Maxwell scattering with the transparent boundary map imposed as a boundary condition on the scattered field at the sphere. The resulting problem inside the sphere has the restriction of the full solution as its solution.

**How the definition helps.** A field inside meets the condition exactly when it extends to an outgoing field outside. So the restricted full solution satisfies the bounded problem and no solution is lost (our own explanation). The hard part is solving the exterior problem uniquely and writing the map as an infinite series.

**Paper or page:** [An Adaptive Finite Element DtN Method for Maxwell's Equations](https://arxiv.org/abs/2202.09203v1). It says: “an exact transparent boundary condition is introduced and the scattering problem is reduced equivalently into a bounded domain.”

**Sources:**

- [Gang Bao, Mingming Zhang, Xue Jiang, Peijun Li, Xiaokai Yuan — An Adaptive Finite Element DtN Method for Maxwell's Equations](https://arxiv.org/abs/2202.09203v1)

### A discrete cup product preserves grid Poynting energy balance

**Remember:** A grid cup product obeying the Leibniz rule turns discrete Maxwell equations into exact energy balance.

*True by definition.* Rank \#13528. MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory). arXiv physics.class-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A cochain assigns a number to each vertex, edge, face or cell of an oriented cubical grid. The discrete cup product ∪ multiplies cochains so that the grid derivative d obeys a product rule, d(a ∪ b) = da ∪ b ± a ∪ db (our own). Its exact formula, built from endpoint values on each edge and tensor products on cubes, is omitted here.

**Problem.** Consider the paper’s spatially discrete Maxwell system in a vacuum with electric field E, magnetic field H and current J. The rate of energy loss equals the outgoing flux d(E ∪ H) plus the work E ∪ J on the current.

**How the definition helps.** The product rule expands d(E ∪ H) into terms with dE and dH (our own explanation). The discrete Maxwell equations turn these into time derivatives and a current term (our own explanation). The model’s relations between fields then make the result the rate of energy loss minus E ∪ J.

**Paper or page:** [On a semi-discrete model of Maxwell's equations in three and two dimensions](https://arxiv.org/abs/2510.26427v1). It says: “dᶜ(E∪H) = −½ d/dt(E∪D+B∪H) − E∪J.”

**Sources:**

- [Volodymyr Sushch, On a semi-discrete model of Maxwell's equations in three and two dimensions](https://arxiv.org/abs/2510.26427v1)
