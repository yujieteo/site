### Parallel chief rays stabilize magnification

**Remember:** An object-space telecentric lens makes chief rays, the rays through the aperture stop’s center, parallel to the optical axis on the object side.

*True by definition.* MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An object-space telecentric lens makes chief rays, the rays through the center of the aperture stop, parallel to the optical axis on the object side.

**Problem.** In the small-angle ray model, hold the lens and detector fixed. Moving an object along the axis preserves the magnification measured by chief-ray positions on the detector.

**How the definition helps.** Incoming chief rays are parallel to the axis, so points at the same height but different depths lie on one chief ray (our own). The lens sends that ray to one detector point. So depth changes focus but not chief-ray image position.

**Wikipedia:** [Telecentric lens](https://en.wikipedia.org/wiki/Telecentric_lens). It says: “The entrance pupil is located at infinity, and chief rays before the objective are parallel to the optical axis.”

**Sources:** none listed.

### Reduced radiance stays constant

**Remember:** Reduced radiance is radiance, power per projected area per solid angle, divided by the squared refractive index, or power per unit étendue.

*True by definition.* MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Reduced radiance is radiance (power per projected area per solid angle) divided by the squared refractive index. This makes it power per unit étendue, the weighted size of a ray bundle.

**Problem.** Reduced radiance is constant along a ray in lossless geometric optics with no ray splitting or scattering.

**How the definition helps.** A narrow bundle keeps both its power and its étendue, so their ratio is constant (our own). The work is showing that ray propagation conserves étendue, even as area and angular spread change separately (our own).

**Wikipedia:** [Radiance](https://en.wikipedia.org/wiki/Radiance), [Etendue](https://en.wikipedia.org/wiki/Etendue). It says: “The radiance divided by the index of refraction squared is invariant in geometric optics.”

**Sources:** none listed.

### Reduced ray angles give unit determinants

**Remember:** The reduced angle of a paraxial ray is nθ, its small angle θ to the axis times the refractive index n, pairing with height to describe the ray.

*True by definition.* MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The reduced angle of a paraxial ray is nθ, the small angle θ to the axis times the refractive index n. Paraxial optics then describes the ray by its height and its reduced angle.

**Problem.** In centered paraxial optics, propagation and refraction in one meridian give a ray transfer matrix of determinant one in the coordinates height and reduced angle.

**How the definition helps.** The small-angle refraction law n₁θ₁ = n₂θ₂ leaves the reduced angle unchanged at a flat boundary (our own). Propagation and refraction each give a determinant-one matrix in these coordinates, and determinants multiply along the system (our own). With the plain angle, refraction at a flat boundary gives determinant n₁/n₂ instead.

**Wikipedia:** [Ray transfer matrix analysis](https://en.wikipedia.org/wiki/Ray_transfer_matrix_analysis). It says: “the second element of the ray vector is n sin θ”

**Sources:** none listed.

### Stationary travel time includes nonminimal rays

**Remember:** A geometric ray is a path whose travel time is stationary, having zero first-order change under small path variations with fixed endpoints.

*Makes the theorem clean to state or prove.* MSC 78A05 (Geometric optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A geometric ray is a path whose travel time is stationary, meaning its first-order change vanishes under small path changes with fixed endpoints. This replaces the least-time rule, so it also covers rays whose time is not a minimum.

**Problem.** At a smooth mirror in a uniform medium, a reflected ray makes equal angles with the surface normal, even when nearby paths take less time.

**How the definition helps.** Moving the reflection point along the mirror changes travel time by the difference of the two rays’ tangential direction components, so stationarity makes the angles equal (our own). On a strongly concave mirror nearby paths can take less time, yet the stationary rule still gives the ray.

**Wikipedia:** [Fermat's principle](https://en.wikipedia.org/wiki/Fermat%27s_principle). It says: “In order to be true in all cases, this statement must be weakened by replacing the "least" time with a time that is "stationary”

**Sources:** none listed.

### Complex beam parameters add distance

**Remember:** The complex beam parameter q = z + iz<sub>R</sub> of a Gaussian beam satisfies 1/q = 1/R − iλ/(πw²) for waist distance z and Rayleigh range z<sub>R</sub>.

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The complex beam parameter q of a Gaussian beam is defined by 1/q = 1/R − iλ/(πw²). Here w is the beam radius (intensity exp(−2) of the peak), R the wavefront curvature radius and λ the wavelength in the medium. Equivalently q = z + i z<sub>R</sub>, where z is the distance from the beam waist and z<sub>R</sub> is the fixed Rayleigh range.

**Problem.** In a uniform medium, the small-angle wave model sends q to q + d after propagation through distance d.

**How the definition helps.** Since q = z + i z<sub>R</sub>, moving a distance d changes z to z + d and leaves z<sub>R</sub> fixed, so q becomes q + d (our own). This form of q comes from the Gaussian solution of the small-angle wave equation.

**Wikipedia:** [Ray transfer matrix analysis](https://en.wikipedia.org/wiki/Ray_transfer_matrix_analysis), [Gaussian beam](https://en.wikipedia.org/wiki/Gaussian_beam). It says: “consistent with the expression above for ordinary Gaussian beam propagation”

**Sources:**

- [H. Kogelnik and T. Li, Laser Beams and Resonators (1966)](https://doi.org/10.1364/AO.5.001550)

### Jones matrices compose by multiplication

**Remember:** A Jones matrix is a 2×2 linear map acting on the two complex transverse field amplitudes of a polarized beam.

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Jones vector records the two complex transverse electric field amplitudes of a fully polarized beam at one frequency. A linear element that preserves full polarization acts on this vector as a 2 × 2 Jones matrix, that is, as a linear map.

**Problem.** For linear elements represented by Jones matrices in matching bases, the chain’s matrix is their product, with the first element on the right.

**How the definition helps.** Passing through elements in turn composes their linear maps, which is matrix multiplication with the first map on the right (our own). Adjacent elements must use matching bases (our own).

**Wikipedia:** [Jones calculus](https://en.wikipedia.org/wiki/Jones_calculus). It says: “Polarized light is represented by a Jones vector, and linear optical elements are represented by Jones matrices.”

**Sources:**

- [R. Clark Jones, A New Calculus for the Treatment of Optical Systems. I. Description and Discussion of the Calculus (1941)](https://doi.org/10.1364/JOSA.31.000488)

### Mueller matrices discard global phase

**Remember:** The Mueller matrix of a Jones matrix J expresses the map C ↦ JCJ† in the four real coordinates of the coherency matrix C.

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The coherency matrix C of a field E is the average of EE†, which pairs each field component with a conjugated one. A Jones matrix J acts on the field amplitudes, and it changes C by C ↦ JCJ† (our own). The Mueller matrix of J is this map written in the four real coordinates of C.

**Problem.** Multiplying a Jones matrix by a common phase leaves its Mueller matrix unchanged.

**How the definition helps.** Replacing J by exp(iα)J multiplies JCJ† by exp(iα)exp(−iα) = 1, so the Mueller matrix is unchanged (our own). The work is deriving the update C ↦ JCJ† and converting it to the four real coordinates (our own).

**Wikipedia:** [Mueller calculus](https://en.wikipedia.org/wiki/Mueller_calculus). It says: “the absolute phase information is lost”

**Sources:**

- [Nathan Grieb Parke, Optical Algebra (1949)](https://doi.org/10.1002/sapm1949281131)

### Normal power fractions sum to one

**Remember:** Reflectance and transmittance are the reflected and transmitted fractions of normal power, the time-averaged normal energy flux.

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Reflectance and transmittance are the fractions of incident power that the interface reflects and transmits. Power here is normal power, the normal component of a wave’s time-averaged energy flow per unit area. Counting normal power, not field amplitude, includes the impedance and angle factors.

**Problem.** Consider one plane wave striking a flat boundary between lossless homogeneous dielectrics, with nonzero incident power across it. With no surface sources, reflectance plus transmittance equals one.

**How the definition helps.** At a source-free lossless interface, energy conservation makes the incident normal power equal the reflected plus the transmitted normal power (our own). Dividing by the incident power gives the sum. Squared field ratios alone omit the impedance and angle factors.

**Wikipedia:** [Fresnel equations](https://en.wikipedia.org/wiki/Fresnel_equations). It says: “the ratio of transmitted power to incident power in the direction normal to the interface”

**Sources:** none listed.

### Normalized coherence gives fringe visibility

**Remember:** The degree of coherence γ = ⟨E₁E₂\*⟩/√(I₁I₂) normalizes field correlation by intensities I₁, I₂, while fringe visibility is (Iₘₐₓ − Iₘᵢₙ)/(Iₘₐₓ + Iₘᵢₙ).

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The degree of coherence γ of two complex fields is their averaged correlation ⟨E₁E₂\*⟩ divided by √(I₁I₂), for average intensities I₁ and I₂. Fringe visibility is (Iₘₐₓ − Iₘᵢₙ)/(Iₘₐₓ + Iₘᵢₙ), for the largest and smallest detected intensities as the relative phase varies.

**Problem.** For two scalar beams of equal nonzero average intensity at the detector, fringe visibility equals the magnitude of their degree of coherence.

**How the definition helps.** The detected intensity is I₁ + I₂ plus an interference term that swings between ±2√(I₁I₂)\|γ\| as the relative phase varies (our own). With I₁ = I₂ = I, the extremes are 2I(1 ± \|γ\|), so visibility is \|γ\| (our own).

**Wikipedia:** [Coherence (physics)](https://en.wikipedia.org/wiki/Coherence_%28physics%29). It says: “The resulting visibility of the interference pattern (e.g. see Figure 4) gives the temporal coherence at delay τ.”

**Sources:** none listed.

### The polarization matrix bounds the Stokes parameters

**Remember:** The polarization matrix C averages EE† over transverse fields E, and its Stokes parameters are tr C, C₁₁ − C₂₂, 2 Re C₁₂, 2 Im C₁₂.

*Rules out counterexamples.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The polarization matrix C is the average of EE† over the complex transverse field E, so it is positive semidefinite with trace equal to intensity. Its Stokes parameters are tr C, C₁₁ − C₂₂, 2 Re C₁₂ and 2 Im C₁₂, in one sign convention.

**Problem.** The length of the last three Stokes parameters cannot exceed total intensity. Every four-tuple with nonnegative intensity that meets this bound is realizable as a mixture of polarized beams.

**How the definition helps.** Positivity gives det C ≥ 0, and 4 det C is intensity squared minus the squared length of the last three parameters (our own). The tuple (1, 2, 0, 0) violates the bound and gives a negative intensity in one direction (our own). Conversely, the eigenvectors of C are polarized beams with the nonnegative eigenvalues as intensities (our own).

**Wikipedia:** [Stokes parameters](https://en.wikipedia.org/wiki/Stokes_parameters). It says: “whereas for the whole (non-coherent) beam radiation, the Stokes parameters are defined as averaged quantities, and the previous equation becomes an inequality”

**Sources:** none listed.

### Electromagnetic potentials satisfy the homogeneous Maxwell equations

**Remember:** The electromagnetic field strength of a smooth potential one-form A on spacetime is its exterior derivative F = dA.

*True by definition.* MSC 78A25 (Electromagnetic theory (general)), 35Q61, 58A10. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The field strength of a smooth electromagnetic potential one-form A on spacetime is its exterior derivative F = dA.

**Problem.** Every field strength F = dA satisfies the homogeneous Maxwell equations dF = 0. In vector form, magnetic fields have zero divergence, and a changing magnetic field induces electric circulation.

**How the definition helps.** Applying d twice gives zero, so dF = d(dA) = 0 and both equations hold automatically. The converse uses the Poincaré lemma, which gives a potential for a closed form on a contractible region (our own). A global potential can fail to exist when magnetic flux through a closed surface is nonzero (our own).

**nLab:** [electromagnetic field](https://ncatlab.org/nlab/show/electromagnetic+field). It says: “Maxwell's equations say that (using the experimentally observed absence of net magnetic charge) the field strength of electromagnetism is a closed differential 2-form on spacetime;”

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “Faraday's law and Gauss's law for magnetism (the homogeneous equations) turn out to be identically true for any potentials.”

**Sources:** none listed.

### The electromagnetic tensor makes Maxwell’s equations Lorentz covariant

**Remember:** The antisymmetric electromagnetic tensor F holds F⁰ⁱ = Eᵢ/c and (F²³, F³¹, F¹²) = B in inertial coordinates, with four-current (cρ, j).

*True by definition.* MSC 78A25 (Electromagnetic theory (general)), 83A05. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The electromagnetic tensor F is the antisymmetric tensor that holds the electric field E and the magnetic field B. In inertial coordinates with x⁰ = ct, F⁰ⁱ = Eᵢ/c and (F²³, F³¹, F¹²) = B. The four-current (cρ, j) holds the charge density ρ and the current density j.

**Problem.** If the fields and sources satisfy Maxwell’s equations in one inertial frame, the transformed ones satisfy them in every inertial frame. Lorentz transformations relate these frames and preserve the spacetime interval.

**How the definition helps.** In F and the four-current, Maxwell’s equations are tensor equations, and a Lorentz transformation changes both sides by the same rule. So a tensor equation that holds in one frame holds in all. With separate electric and magnetic vectors one must check by hand how they mix. The work is checking that the tensor equations reproduce the four vector equations (our own).

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field), [Covariant formulation of classical electromagnetism](https://en.wikipedia.org/wiki/Covariant_formulation_of_classical_electromagnetism). It says: “Maxwell's equations are exactly consistent with special relativity—i.e., if they are valid in one inertial reference frame, then they are automatically valid in every other inertial reference frame.”

**Sources:** none listed.

### The Lorenz gauge turns Maxwell's equations into wave equations

**Remember:** The Lorenz gauge requires the four-potential (φ, A) to have zero four-divergence: ∇·A + (1/c²)∂φ/∂t = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 78A25 (Electromagnetic theory (general)), 78A40. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Lorenz gauge requires the four-potential to have zero four-divergence, ∇·A + (1/c²)∂φ/∂t = 0, for scalar potential φ and vector potential A.

**Problem.** In the Lorenz gauge, Maxwell's equations for the potentials become separate inhomogeneous wave equations, one for φ and one for each component of A. Their sources are the charge density and the components of the current density, and the form is visibly Lorentz invariant.

**How the definition helps.** The combination ∇·A + (1/c²)∂φ/∂t is exactly the one whose gradient and time derivative couple φ and A in Maxwell’s equations for the potentials (our own). Setting it to zero leaves one wave equation for φ, with source ρ/ε₀ (our own). It leaves one for each component of A, with source μ₀ times the current density (our own). The gauge condition and the wave operator are Lorentz invariant, so the form is visibly invariant.

**Wikipedia:** [Gauge fixing](https://en.wikipedia.org/wiki/Gauge_fixing). It says: “It is unique among the constraint gauges in retaining manifest Lorentz invariance.”

**Sources:**

- [L. Lorenz, On the identity of the vibrations of light with electrical currents, Philosophical Magazine 34 (1867) 287–301](https://doi.org/10.1080/14786446708639882)

### One conducting wall rules out TEM

**Remember:** A transverse electromagnetic mode, or TEM mode, of a waveguide has electric and magnetic fields perpendicular to the guide axis.

*Rules out counterexamples.* MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A transverse electromagnetic (TEM) mode of a waveguide is a wave whose electric and magnetic fields are both perpendicular to the guide axis.

**Problem.** Consider a straight uniform hollow guide with a bounded simply connected cross-section, one perfectly conducting wall and a homogeneous isotropic dielectric filling. At positive frequency it supports no nonzero TEM mode.

**How the definition helps.** In a TEM mode the electric field is the gradient of a potential, harmonic on the cross-section and constant on each conducting wall. A harmonic function that is constant on the single boundary is constant inside, by uniqueness for Laplace’s equation. So the electric field vanishes, and then the magnetic field does too (our own). A coaxial guide has two walls at different potentials and does support TEM.

**Wikipedia:** [Waveguide (radio frequency)](https://en.wikipedia.org/wiki/Waveguide_%28radio_frequency%29), [Transverse mode](https://en.wikipedia.org/wiki/Transverse_mode). It says: “In hollow, single conductor waveguides, TEM waves are not possible.”

**Sources:** none listed.

### Power amplitudes make scattering unitary

**Remember:** The scattering matrix maps incoming to outgoing port power amplitudes, wave amplitudes scaled so squared magnitude equals power.

*True by definition.* MSC 78A55 (Technical applications of optics and electromagnetic theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Power amplitudes are the incoming and outgoing wave amplitudes at each port, scaled so that the squared magnitude of each is its power. The scattering matrix maps the vector of incoming power amplitudes to the vector of outgoing ones.

**Problem.** Suppose a linear lossless network has finitely many incoming channels and equally many outgoing channels, all independent, with powers that add. Then its scattering matrix in power amplitudes is unitary.

**How the definition helps.** In power amplitudes, total power in or out is the squared length of a vector. Losslessness says outgoing power equals incoming power for every input, so the square scattering matrix preserves vector length and is unitary (our own). This uses independent channels whose powers add.

**Wikipedia:** [Scattering parameters](https://en.wikipedia.org/wiki/Scattering_parameters). It says: “This implies that the S-parameter matrix is unitary”

**Sources:**

- [K. Kurokawa, Power Waves and the Scattering Matrix (1965)](https://doi.org/10.1109/TMTT.1965.1125964)

### Étendue measures conserved ray volume

**Remember:** The étendue of a ray bundle crossing a surface is ∫n²\|cos θ\| dA dΩ, its phase-space volume in position and optical direction.

*True by definition.* MSC 78A05 (Geometric optics). arXiv physics.optics. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The étendue of a ray bundle crossing a surface is ∫n²\|cos θ\| dA dΩ over its rays. Here n is the refractive index, dA area, dΩ solid angle and θ the angle to the normal. It equals the bundle’s volume in the phase space of ray positions and optical direction vectors (our own).

**Problem.** At fixed frequency, lossless reversible propagation in isotropic geometric optics preserves the étendue of a ray bundle between transverse sections without clipping or splitting.

**How the definition helps.** Ray propagation is a Hamiltonian flow, so Liouville’s theorem preserves phase-space volume, and hence étendue (our own). The optical work is showing that propagation and ideal interfaces preserve this Hamiltonian structure.

**Wikipedia:** [Etendue](https://en.wikipedia.org/wiki/Etendue). It says: “Conservation of etendue can be derived in different contexts, such as from optical first principles, from Hamiltonian optics”

**Sources:** none listed.

### Pupil overlaps give image contrast

**Remember:** In incoherent imaging, the optical transfer function is the Fourier transform of point intensity divided by its zero-frequency value.

*True by definition.* MSC 78A10 (Physical optics). arXiv physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The optical transfer function of incoherent imaging is the Fourier transform of the nonzero integrable point intensity response, divided by its value at zero frequency. The point intensity is the squared magnitude of the point amplitude, and the pupil function gives amplitude and phase across the aperture.

**Problem.** In scalar imaging with the same point response everywhere, assume the point amplitude is the inverse Fourier transform of the pupil in scaled coordinates. Then the transfer function equals the pupil’s correlation with a shifted copy, divided by its squared norm.

**How the definition helps.** By the convolution theorem (our own explanation), the Fourier transform of a squared magnitude is the autocorrelation of the amplitude’s transform, which here is the pupil. Normalizing at zero frequency divides by the pupil’s squared norm. The optical work lies in relating the point amplitude to the pupil.

**Wikipedia:** [Optical transfer function](https://en.wikipedia.org/wiki/Optical_transfer_function). It says: “From the convolution theorem it can be seen that the optical transfer function is in fact the autocorrelation of the pupil function.”

**Sources:** none listed.

### Duality preserves vacuum Maxwell fields

**Remember:** On oriented four-dimensional Lorentzian spacetime, α ∧ ⋆F = ⟨α, F⟩ vol defines the Hodge star ⋆F for Maxwell fields dF = 0, d⋆F = 0.

*True by definition.* MSC 78A25 (Electromagnetic theory (general)). arXiv physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On oriented four-dimensional Lorentzian spacetime, the Hodge star sends each two-form F to another two-form ⋆F. It is fixed by α ∧ ⋆F = ⟨α,F⟩ vol for every two-form α, with vol the volume form. The source-free Maxwell equations are dF = 0 and d⋆F = 0.

**Problem.** If F solves the source-free Maxwell equations, so does ⋆F.

**How the definition helps.** On two-forms in Lorentzian signature ⋆⋆F = −F, so the star swaps the two equations (our own). If dF = 0 and d⋆F = 0, then d(⋆F) = 0 and d⋆(⋆F) = −dF = 0 (our own). The work lies in identifying these two equations with Maxwell’s component equations.

**nLab:** [electric-magnetic duality](https://ncatlab.org/nlab/show/electric-magnetic+duality). It says: “under the Hodge star operator is itself closed”

**Sources:** none listed.

### Fixed fluxes remove harmonic ambiguity

**Remember:** A closed form F obeys dF = 0, and its fluxes on a compact oriented Riemannian manifold without boundary are its integrals over closed cycles.

*Rules out counterexamples.* MSC 78A25 (Electromagnetic theory (general)). arXiv math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A closed form F is one with dF = 0. On a compact oriented Riemannian manifold without boundary, its fluxes are its integrals over all closed cycles of its degree.

**Problem.** Let j be an exact (n − k + 1)-form in dimension n, and let ⋆ be the Hodge star. Among the closed k-forms with the same fluxes as a given one, exactly one F satisfies d⋆F = j.

**How the definition helps.** Two solutions with the same fluxes differ by a harmonic form with zero fluxes. Such a form is exact by de Rham’s theorem, and a harmonic exact form is zero. The Hodge decomposition gives existence. Without fixed fluxes, a constant area form on a flat torus with zero current shows the ambiguity (our own).

**nLab:** [Hodge-Maxwell theorem](https://ncatlab.org/nlab/show/Hodge-Maxwell+theorem). It says: “there is in each de Rham cohomology class of degree k a unique representative closed k-form F”

**Sources:** none listed.

### Maxwell’s current 3-form makes charge conservation automatic

**Remember:** The current three-form J = ρ dx∧dy∧dz − dt∧(jₓ dy∧dz + jᵧ dz∧dx + j<sub>z</sub> dx∧dy) combines charge density ρ and current j.

*True by definition.* MSC 78A25 (Electromagnetic theory (general)), 35Q61. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The current three-form is J = ρ dx∧dy∧dz − dt∧(jₓ dy∧dz + jᵧ dz∧dx + j<sub>z</sub> dx∧dy). It packs the charge density ρ and the current density j into one form.

**Problem.** Maxwell’s source equation is J = d⋆F in suitable units, where ⋆F is the Hodge dual of the field two-form F. It implies local charge conservation, which is dJ = 0.

**How the definition helps.** The source equation makes J an exterior derivative, so dJ = d(d⋆F) = 0 because d² = 0. Here dJ = 0 is the continuity equation ∂ρ/∂t + ∇·j = 0. In vector form one takes the divergence of the Ampère–Maxwell law and uses Gauss’s law instead (our own).

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “Since d² = 0, the 3-form J satisfies the conservation of current (continuity equation):”

**Sources:** none listed.

### Causal susceptibility links dispersion and absorption

**Remember:** Susceptibility χ(ω) Fourier-transforms a causal linear polarization kernel vanishing for t &lt; 0, separating dispersion and absorption.

*Makes the theorem clean to state or prove.* MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A causal response kernel gives the linear polarization response to an electric field and vanishes at negative times. The susceptibility χ(ω) is its Fourier transform, the integral of the kernel times exp(iωt). The real and imaginary parts of χ describe dispersion and absorption.

**Problem.** Assume χ is analytic in the upper half-plane, extends smoothly to the real axis, and decays uniformly at infinity there. On the real axis, each of its real and imaginary parts then determines the other by a signed Hilbert transform, a principal value integral.

**How the definition helps.** Causality lets χ extend to the upper half-plane, because exp(iωt) decays there for positive times (our own). For a function analytic in the upper half-plane and decaying there, Cauchy’s integral formula recovers each boundary part from the other (our own). Causality alone does not give the decay, so the theorem assumes it.

**Wikipedia:** [Kramers–Kronig relations](https://en.wikipedia.org/wiki/Kramers%E2%80%93Kronig_relations). It says: “The real and imaginary parts of such a function are not independent, allowing the full function to be reconstructed given just one of its parts.”

**Sources:**

- [John S. Toll, Causality and the Dispersion Relation: Logical Foundations (1956)](https://doi.org/10.1103/PhysRev.104.1760)

### Complex stretching absorbs without reflection

**Remember:** A perfectly matched layer transforms Maxwell’s equations by continuing the normal coordinate into the complex plane with growing imaginary part.

*True by definition.* MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A perfectly matched layer continues the coordinate normal to a plane interface into the complex plane. The new coordinate equals the real coordinate at the interface and gains an increasing imaginary part inside the layer. Maxwell’s equations are transformed by this coordinate change, so the outgoing wave is the same analytic function evaluated at complex points.

**Problem.** With time dependence exp(−iωt), a plane wave with positive normal wave number decays inside this ideal layer. It produces no reflection at the interface.

**How the definition helps.** With exp(−iωt) and positive normal wave number, the wave exp(ikx) decays where x has a positive imaginary part (our own). At the interface the coordinate is unchanged, so the tangential fields match and nothing reflects. An ordinary absorbing medium can reflect at its entrance.

**Wikipedia:** [Perfectly matched layer](https://en.wikipedia.org/wiki/Perfectly_matched_layer). It says: “The same coordinate transformation causes waves to attenuate”

**Sources:**

- [Jean-Pierre Berenger, A perfectly matched layer for the absorption of electromagnetic waves (1994)](https://doi.org/10.1006/jcph.1994.1159)
- [Weng Cho Chew and William H. Weedon, A 3D perfectly matched medium from modified Maxwell’s equations with stretched coordinates (1994)](https://doi.org/10.1002/mop.4650071304)

### The polarization quotient leaves two modes

**Remember:** For nonzero k with k·k = 0 in four-dimensional spacetime, a physical polarization is a complex amplitude a with k·a = 0 modulo multiples of k.

*True by definition.* MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let k be a nonzero lightlike wave vector in four-dimensional spacetime, so k·k = 0. A physical polarization at k is a complex four-vector amplitude a with k·a = 0. Two amplitudes that differ by a complex multiple of k count as the same polarization.

**Problem.** At each nonzero lightlike wave vector, the complex space of physical polarizations has dimension two.

**How the definition helps.** The constraint k·a = 0 cuts four dimensions to three. Since k·k = 0, k itself meets the constraint, so identifying multiples of k removes one more dimension (our own). Maxwell’s equations justify the constraint, and the freedom to change the potential justifies the identification.

**nLab:** [wave polarization](https://ncatlab.org/nlab/show/wave+polarization). It says: “Therefore in this case the space of physically distinguishable polarizations for given wave vector k is the quotient space”

**Sources:** none listed.

### Zero far field means exterior silence

**Remember:** An outgoing field with k &gt; 0 obeys E(rŝ) = exp(ikr)E∞(ŝ)/r + O(r⁻²) uniformly outside the source, defining its far-field pattern E∞(ŝ).

*Rules out counterexamples.* MSC 78A40 (Waves and radiation in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field is outgoing if it radiates away from its source in the following sense. Outside the source, E(rŝ) = exp(ikr)E∞(ŝ)/r + O(r⁻²) uniformly over unit directions ŝ, with time factor exp(−iωt) and wave number k &gt; 0. Its far-field pattern E∞(ŝ) is the amplitude it carries to infinity in direction ŝ.

**Problem.** For a smooth current supported inside a ball, the outgoing field has zero far-field pattern exactly when the field vanishes outside the ball.

**How the definition helps.** By Rellich’s uniqueness theorem, an outgoing field outside the ball is fixed by its far-field pattern, so a zero pattern forces a zero field (our own explanation). Without the outgoing condition this fails: an incoming spherical wave has no outgoing amplitude but is not zero (our own counterexample).

**Paper or page:** [Nonradiating sources of Maxwell's equations](https://arxiv.org/abs/2402.10407v1). It says: “is nonradiating if and only if E∞(x̂) = 0.”

**Sources:**

- [Peijun Li and Jue Wang, Nonradiating sources of Maxwell's equations](https://arxiv.org/abs/2402.10407v1)

### Angular spectra propagate by multiplication

**Remember:** The angular spectrum of a scalar field on a plane is its 2D Fourier transform, decomposing it into plane waves by transverse frequency.

*True by definition.* MSC 78A45 (Diffraction, scattering). arXiv physics.optics. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The angular spectrum of a scalar field on a plane is its two-dimensional Fourier transform. It writes the field as a sum of plane waves, one for each transverse spatial frequency.

**Problem.** In a uniform half-space, propagating a forward-travelling field through distance z multiplies each coefficient of its angular spectrum by exp(iκz). Here κ is the normal wave number of that plane wave, with positive imaginary part for components that decay.

**How the definition helps.** Each plane wave solves the Helmholtz equation on its own, so it travels without mixing with the others. In Fourier coordinates the equation becomes one ordinary differential equation in z for each coefficient. Choosing the forward or decaying solution of each one gives the factor exp(iκz) (our own explanation).

**Wikipedia:** [Angular spectrum method](https://en.wikipedia.org/wiki/Angular_spectrum_method). It says: “Multiplying each point in the 2D-FFT by a propagation term which accounts for the phase change that each plane wave will undergo”

**Sources:** none listed.

### Fibonacci layer traces obey a recurrence

**Remember:** A Fibonacci stack multiplies the two previous 2×2 determinant-one transfer matrices, most recent first, with xₙ the nth trace.

*Makes the theorem clean to state or prove.* MSC 78A48 (Composite media; random media in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Fibonacci stack is built by joining the two previous stacks, most recent first, starting from two stacks whose 2×2 transfer matrices have determinant one. So each transfer matrix is the product of the previous two, and xₙ is the trace of the matrix of stack n.

**Problem.** The trace obeys xₙ₊₁ = xₙxₙ₋₁ − xₙ₋₂ for n ≥ 3.

**How the definition helps.** Taking traces turns a growing product of matrices into a recurrence for numbers. Our own derivation uses tr(AB) + tr(AB⁻¹) = tr(A)tr(B) for determinant-one matrices, with A and B the matrices of stacks n and n − 1. Then AB⁻¹ is similar to the matrix of stack n − 2, so its trace is xₙ₋₂.

**Paper or page:** [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1). It says: “xₙ₊₁ = xₙxₙ₋₁ − xₙ₋₂”

**Sources:**

- [Bryn Davies, Richard V Craster — Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1)

### Mirror symmetry reverses transfer matrices

**Remember:** Transfer matrix T maps a wave’s value and derivative from left to right end, while reflection swaps ends and applies S = diag(1, −1).

*True by definition.* MSC 78A48 (Composite media; random media in optics and electromagnetic theory). arXiv math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The transfer matrix T of a layer maps the value and derivative of a scalar wave at the left end to those at the right end. Mirror reflection of the layer swaps the two ends and changes the sign of the derivative, which is the matrix S = diag(1, −1).

**Problem.** Consider the scalar Helmholtz equation u″ + (ω/c)²u = 0 in a layer with positive speed c symmetric about its midpoint. Then T⁻¹ = STS, where S changes the sign of the derivative.

**How the definition helps.** In a symmetric layer the reflected solution is again a solution, so reflection turns left-to-right transfer into right-to-left transfer. Applying T to the reflected solution gives TST = S, which is T⁻¹ = STS because S² = I (our own proof). Uniqueness of solutions with given end data makes T well defined.

**Paper or page:** [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1). It says: “T(ω)⁻¹ = ST(ω)S”

**Sources:**

- [Bryn Davies, Richard V Craster — Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1)

### Transfer traces detect band gaps

**Remember:** The real determinant-one transfer matrix T maps field and slope across one period, and its eigenvalues are the per-period growth factors.

*Makes the theorem clean to state or prove.* MSC 78A48 (Composite media; random media in optics and electromagnetic theory). arXiv physics.optics. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The transfer matrix T of a periodic scalar wave equation maps the field and its slope across one period. Its eigenvalues are the growth factors per period. We assume T is real with determinant one.

**Problem.** At a real frequency, the repeated medium has an exponentially growing and an exponentially decaying mode exactly when \|tr T\| &gt; 2.

**How the definition helps.** The eigenvalues are the roots of λ² − (tr T)λ + 1, so they multiply to one (our own derivation). They are real, with magnitudes on opposite sides of one, exactly when \|tr T\| &gt; 2. Otherwise they have magnitude one and no mode grows exponentially.

**Paper or page:** [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1), [Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1). It says: “In this case, \|tr(T)\| &gt; 2 and T is said to be hyperbolic.”

**Sources:**

- [Bryn Davies, Richard V Craster — Symmetry-induced quasicrystalline waveguides](https://arxiv.org/abs/2208.14906v1)

### Envelope extraction preserves waveguide stability

**Remember:** The field envelope Mu = exp(ikz)u shifts away axial oscillation for real k, turning an operator A into the envelope operator MAM⁻¹.

*True by definition.* MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The envelope of a field u removes a fixed oscillation along the axis: Mu = exp(ikz)u, for axial coordinate z and real wave number k. For an operator A on fields, the envelope operator is MAM⁻¹, with domain M applied to the domain of A.

**Problem.** If A satisfies ‖Au‖ ≥ α‖u‖ on its domain in the paper’s integral square norms, the envelope operator satisfies the same bound with the same α, and conversely.

**How the definition helps.** Multiplying by exp(ikz) changes no absolute value, so M and M⁻¹ preserve both norms and the bound passes through unchanged (our own explanation). For v in the new domain, ‖MAM⁻¹v‖ = ‖AM⁻¹v‖ ≥ α‖M⁻¹v‖ = α‖v‖. The converse is the same argument with M⁻¹ in place of M.

**Paper or page:** [Stability Analysis for Electromagnetic Waveguides. Part 1: Acoustic and Homogeneous Electromagnetic Waveguides](https://arxiv.org/abs/2307.04521v2). It says: “bounded below if and only if operator A is bounded below, and the corresponding boundedness below constants are identical”

**Sources:**

- [Jens Markus Melenk, Leszek Demkowicz, Stefan Henneking — Stability Analysis for Electromagnetic Waveguides. Part 1: Acoustic and Homogeneous Electromagnetic Waveguides](https://arxiv.org/abs/2307.04521v2)

### Transparent boundaries preserve exterior solutions

**Remember:** The transparent boundary map takes a sphere’s tangential electric trace to the tangential magnetic trace of the matching outgoing Maxwell field.

*True by definition.* MSC 78A45 (Diffraction, scattering), 78M10. arXiv math.NA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The transparent boundary map acts on tangential electric fields on a sphere. Given such a field, take the outgoing Maxwell field outside the sphere with that tangential electric trace, at the given frequency. The map returns the tangential magnetic trace of this outgoing field.

**Problem.** Consider time-harmonic Maxwell scattering with the transparent boundary map imposed as a boundary condition on the scattered field at the sphere. The resulting problem inside the sphere has the restriction of the full solution as its solution.

**How the definition helps.** A field inside meets the condition exactly when it extends to an outgoing field outside. So the restricted full solution satisfies the bounded problem and no solution is lost (our own explanation). The hard part is solving the exterior problem uniquely and writing the map as an infinite series.

**Paper or page:** [An Adaptive Finite Element DtN Method for Maxwell's Equations](https://arxiv.org/abs/2202.09203v1). It says: “an exact transparent boundary condition is introduced and the scattering problem is reduced equivalently into a bounded domain.”

**Sources:**

- [Gang Bao, Mingming Zhang, Xue Jiang, Peijun Li, Xiaokai Yuan — An Adaptive Finite Element DtN Method for Maxwell's Equations](https://arxiv.org/abs/2202.09203v1)

### Born fields reveal Fourier arcs

**Remember:** The Born approximation replaces the total interior field by the incoming plane wave, yielding a Born field linear in the contrast.

*Makes the theorem clean to state or prove.* MSC 78A46 (Inverse problems (including inverse scattering) in optics and electromagnetic theory). arXiv physics.optics. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Born approximation replaces the unknown total field inside the object by the known incoming plane wave. The resulting scattered field, the Born field, depends linearly on the contrast, the object’s departure from the background.

**Problem.** In two dimensions, take the Born field of a bounded, compactly supported contrast on a line beyond the object, perpendicular to the beam. Its propagating Fourier components along the line give the Fourier transform of the contrast on a shifted circular arc, up to a known factor.

**How the definition helps.** Multiplying the contrast by a plane wave shifts its Fourier transform, and the outgoing point-source response picks out the arc of propagating frequencies (our own explanation). The theorem concerns the approximate field itself, not the exact one.

**Paper or page:** [Diffraction Tomography, Fourier Reconstruction, and Full Waveform Inversion](https://arxiv.org/abs/2110.07921v2). It says: “\\mathcal{F}<sub>1</sub>u<sup>{\\mathrm{Born}}</sup>(k<sub>1</sub>, r\_{\\mathrm{M}}) = \\sqrt{2 \\pi } \\frac{\\i \\mathrm e<sup>{\\i</sup> \\kappa r\_{\\mathrm{M}}}}{2 \\kappa } \\mathcal{F}f\\left(k<sub>1</sub>, \\kappa -k<sub>0</sub> \\right).”

**Sources:**

- [Florian Faucher, Clemens Kirisits, Michael Quellmalz, Otmar Scherzer, Eric Setterqvist — Diffraction Tomography, Fourier Reconstruction, and Full Waveform Inversion](https://arxiv.org/abs/2110.07921v2)

### Untwisting reduces helical mode dimension

**Remember:** In helix-following coordinates, a helical mode is a fixed cross-sectional shape times a phase advancing at propagation constant β.

*Makes the theorem clean to state or prove.* MSC 78A50 (Antennas, waveguides in optics and electromagnetic theory). arXiv physics.optics. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A helical mode is described in coordinates that follow the bending and twisting of the helix. In them it is a fixed cross-sectional shape times a phase that advances at a constant rate β along the guide. The rate β is the propagation constant.

**Problem.** For the paper’s scalar wave equation with zero boundary values, finding helical modes with real β reduces to an equation on the cross section. In that equation β enters at most quadratically.

**How the definition helps.** When the cross section and index profile are fixed in these coordinates, the wave equation’s coefficients do not depend on distance along the guide (our own explanation). So each derivative along the guide just multiplies the mode by a factor proportional to β (our own explanation). A second-order equation has at most two such derivatives, so β appears at most squared. The paper derives the transformed equation and proves the two problems equivalent.

**Paper or page:** [Guided modes of helical waveguides](https://arxiv.org/abs/2506.03276v1). It says: “Next, exploiting the constant torsion and curvature of the Frenet frame of a circular helix, the 3D eigenproblem is further reduced to a two-dimensional (2D) eigenproblem on the waveguide cross section.”

**Sources:**

- [Jay Gopalakrishnan and Michael Neunteufel, Guided modes of helical waveguides](https://arxiv.org/abs/2506.03276v1)

### Compatible derivatives preserve Gauss’s law

**Remember:** Compatible mesh derivatives satisfy CG = 0 with divergence D = −G\*, and mesh charge is ρ(t) = DE(0) − ∫₀ᵗ DJ(s) ds.

*True by definition.* MSC 78M10 (Finite element, Galerkin and related methods applied to problems in optics and electromagnetic theory). arXiv math.NA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Mesh derivatives are compatible when the mesh gradient G and mesh curl C satisfy CG = 0, just as curl grad = 0. The mesh divergence is D = −G\*, minus the adjoint of G in the mesh inner products. The mesh charge is ρ(t) = DE(0) − ∫₀ᵗ DJ(s) ds, with E the mesh electric field and J the projected current.

**Problem.** For the paper’s scheme on a closed surface, continuous in time, with compatible mesh derivatives, the mesh electric field satisfies Gauss’s law. That is, its mesh divergence DE(t) equals the mesh charge ρ(t) at each time.

**How the definition helps.** Applying D to the update of E removes the curl term, since DC\* = −(CG)\* = 0 (our own explanation). It leaves the rate of change −DJ, with the same projected current in both updates (our own explanation). Integrating in time gives DE(t) = ρ(t). The paper’s Lemma 13 supplies CG = 0 for its mesh spaces.

**Paper or page:** [A polytopal discrete de Rham complex on manifolds, with application to the Maxwell equations](https://arxiv.org/abs/2401.16130v3), [A polytopal discrete de Rham complex on manifolds, with application to the Maxwell equations](https://arxiv.org/abs/2401.16130v3). It says: “\\langle \\underline{E}<sub>h</sub>(t),\\underline{{\\mathrm{d}}}<sup>0</sup><sub>r,h</sub>\\underline{{v}}<sub>h</sub><sup>0\\rangle</sup> = -\\langle \\rho \_h(t),\\underline{{v}}<sub>h</sub><sup>0\\rangle</sup>”

**Sources:**

- [Jérôme Droniou, Marien Hanot, Todd Oliynyk — A polytopal discrete de Rham complex on manifolds, with application to the Maxwell equations](https://arxiv.org/abs/2401.16130v3)

### Vertex quadrature gives local mass solves

**Remember:** Vertex quadrature approximates mass-matrix integrals by weighted sums at mesh vertices, where each basis field is nonzero at only one vertex.

*True by definition.* MSC 78M10 (Finite element, Galerkin and related methods applied to problems in optics and electromagnetic theory). arXiv math.NA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Vertex quadrature computes each mass-matrix entry, the integral of a product of two basis fields, by a weighted sum of values at mesh vertices. Each of the paper’s basis fields is nonzero at just one of these vertices.

**Problem.** With vertex quadrature, the mass matrix in the paper’s Maxwell time step is block diagonal, with one block for each vertex.

**How the definition helps.** Fields attached to different vertices have zero product at every sample point, so their entries are sums of zeros. Only fields that share a vertex couple, which gives one block per vertex (our own explanation). The remaining work is to show that the sampled product gives a norm comparable to the exact one.

**Paper or page:** [A Yee-like finite-element scheme for Maxwell's equations on unstructured grids](https://arxiv.org/abs/2306.01182v1). It says: “with one block per vertex of the mesh coupling all degrees of freedom not vanishing at this vertex”

**Sources:**

- [Herbert Egger, Bogdan Radu — A Yee-like finite-element scheme for Maxwell's equations on unstructured grids](https://arxiv.org/abs/2306.01182v1)

### A discrete product preserves energy balance

**Remember:** The discrete cup product ∪ multiplies cubical-grid cochains so the grid derivative obeys d(a ∪ b) = da ∪ b ± a ∪ db.

*True by definition.* MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory). arXiv physics.class-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A cochain assigns a number to each vertex, edge, face or cell of an oriented cubical grid. The discrete cup product ∪ multiplies cochains so that the grid derivative d obeys a product rule, d(a ∪ b) = da ∪ b ± a ∪ db (our own). Its exact formula, built from endpoint values on each edge and tensor products on cubes, is omitted here.

**Problem.** Consider the paper’s spatially discrete Maxwell system in a vacuum with electric field E, magnetic field H and current J. The rate of energy loss equals the outgoing flux d(E ∪ H) plus the work E ∪ J on the current.

**How the definition helps.** The product rule expands d(E ∪ H) into terms with dE and dH (our own explanation). The discrete Maxwell equations turn these into time derivatives and a current term (our own explanation). The model’s relations between fields then make the result the rate of energy loss minus E ∪ J.

**Paper or page:** [On a semi-discrete model of Maxwell's equations in three and two dimensions](https://arxiv.org/abs/2510.26427v1). It says: “dᶜ(E∪H) = −½ d/dt(E∪D+B∪H) − E∪J.”

**Sources:**

- [Volodymyr Sushch, On a semi-discrete model of Maxwell's equations in three and two dimensions](https://arxiv.org/abs/2510.26427v1)

### Compatible differences enforce zero divergence

**Remember:** Discrete curl C and divergence D on a grid are compatible when DC = 0 holds exactly.

*True by definition.* MSC 78M20 (Finite difference methods applied to problems in optics and electromagnetic theory). arXiv math.NA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The discrete curl C and the discrete divergence D on a grid are compatible when DC = 0 holds exactly, as div curl = 0 does in the continuum.

**Problem.** Let C and D be compatible, and let L = CMCᵀ be the paper’s matrix for applying curl twice with a weight matrix M. Every eigenvector of L with nonzero eigenvalue has zero discrete divergence.

**How the definition helps.** Since DC = 0, also DL = DCMCᵀ = 0 (our own proof). Applying D to Lv = λv gives λDv = 0, so Dv = 0 whenever λ ≠ 0.

**Paper or page:** [Kernel compensation method for Maxwell eigenproblem with mimetic finite difference discretization](https://arxiv.org/abs/2503.19379v1). It says: “then discrete divergence-free condition Bvₕ = 0 holds.”

**Sources:**

- [Chenhao Jin, Yinhua Xia, Yan Xu — Kernel compensation method for Maxwell eigenproblem with mimetic finite difference discretization](https://arxiv.org/abs/2503.19379v1)
