### Zero divergence preserves parcel volume

**Remember:** A flow map takes initial positions to time-t positions, and the local volume ratio is the determinant of its derivative in initial position.

*Makes the theorem clean to state or prove.* MSC 76A02 (Foundations of fluid mechanics). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A flow map sends each initial position to its position at time t. The local volume ratio is the determinant of its derivative in the initial position.

**Problem.** A smooth flow preserves volume on every parcel if and only if its velocity has zero divergence.

**How the definition helps.** Integrating the local volume ratio over an initial parcel gives its current volume, so every parcel keeps its volume exactly when the ratio stays one (our own). The ratio changes at a rate equal to itself times the divergence of velocity (our own). It starts at one, so it stays one exactly when the divergence vanishes (our own).

**Wikipedia:** [Incompressible flow](https://en.wikipedia.org/wiki/Incompressible_flow). It says: “Equivalently, the divergence of an incompressible flow velocity is zero.”

**Sources:** none listed.

### Single-valued potentials exclude circulating vortices

**Remember:** A single-valued velocity potential is one scalar on the whole region whose gradient is velocity; loop circulation is velocity’s closed-loop integral.

*Rules out counterexamples.* MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A velocity potential is a scalar function whose gradient is the fluid velocity. It is single-valued if it is one function on the whole fluid region. The circulation around a closed loop is the line integral of velocity around it.

**Problem.** Every closed loop in a flow with a single-valued velocity potential has zero circulation. Zero curl alone does not give this conclusion on an annulus.

**How the definition helps.** The circulation is the change of the potential around the loop, and a single-valued potential returns to its starting value, so the circulation is zero (our own). Counterclockwise circular velocity 1/r on a planar annulus, with r the distance to the center, has zero curl but circulation 2π on centered circles (our own). So zero curl alone does not give a single-valued potential there.

**Wikipedia:** [Vortex](https://en.wikipedia.org/wiki/Vortex). It says: “For an irrotational vortex, the circulation is zero along any closed contour that does not enclose the vortex axis”

**Sources:** none listed.

### Irrotational flow shares Bernoulli’s constant

**Remember:** Irrotational flow has zero curl, and for constant density the Bernoulli quantity sums half the squared speed, pressure over density, and potential energy per unit mass.

*Rules out counterexamples.* MSC 76B99 (Incompressible inviscid fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Irrotational flow means the velocity field has zero curl. For constant density, the Bernoulli quantity is half the squared speed plus pressure over density plus potential energy per unit mass.

**Problem.** Take smooth steady inviscid flow of constant density in a connected region, with a conservative body force. If the flow is irrotational, the Bernoulli quantity is constant throughout, and otherwise it can vary between streamlines, the curves tangent to the velocity.

**How the definition helps.** In steady inviscid flow, the gradient of the Bernoulli quantity equals the velocity crossed with the curl (our own). Zero curl makes the gradient vanish, and connectedness then makes the quantity constant (our own). In solid-body rotation without body force, speed and pressure both grow away from the axis, so different circular streamlines carry different values (our own).

**Wikipedia:** [Bernoulli's principle](https://en.wikipedia.org/wiki/Bernoulli%27s_principle). It says: “If the fluid flow is irrotational, the total pressure is uniform”

**Sources:** none listed.

### Stream functions measure flux

**Remember:** In 2D flow, the stream function ψ is a scalar whose rotated gradient gives the velocity u = (∂ψ/∂y, −∂ψ/∂x).

*True by definition.* MSC 76B99 (Incompressible inviscid fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a two-dimensional flow, the stream function ψ is the scalar whose rotated gradient is the velocity: u = (∂ψ/∂y, −∂ψ/∂x).

**Problem.** Flux is the volume per unit time and unit thickness that crosses an oriented planar curve toward its right. It equals the value of ψ at the end of the curve minus its value at the start.

**How the definition helps.** The derivative of ψ along any curve equals the velocity component crossing the curve toward its right (our own). So flux is the integral of that derivative along the curve, which is the endpoint difference. The real work is existence: smooth incompressible planar flow on a simply connected region has a stream function (our own).

**Wikipedia:** [Stream function](https://en.wikipedia.org/wiki/Stream_function). It says: “In words, the stream function ψ is the volumetric flux through the test surface per unit thickness”

**Sources:** none listed.

### Creeping flow retraces reversed motion

**Remember:** Creeping Stokes flow is incompressible Newtonian flow without inertia: ∇·u = 0 and −∇p + μΔu + f = 0 for velocity u, pressure p, constant viscosity μ, and body force f.

*Rules out counterexamples.* MSC 76D07 (Stokes and related (Oseen, etc.) flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Creeping (Stokes) flow is incompressible Newtonian flow with inertia neglected: ∇·u = 0 and −∇p + μΔu + f = 0 at each instant. Here u is velocity, p pressure, μ constant viscosity and f body force per unit volume.

**Problem.** Consider smooth Stokes flow, steady at each instant, in a bounded vessel with prescribed velocity on the whole boundary and no body force. Reversing the complete boundary motion in time makes fluid particles retrace their paths.

**How the definition helps.** The Stokes equations are linear with no time derivative, so each instant’s flow depends only on that instant’s boundary motion. Reversing the boundary velocity therefore turns the unique Stokes solution u into −u, so particles run backward along the same paths (our own). This uses uniqueness for the Stokes boundary-value problem and for particle paths. With inertia it fails: a decaying periodic shear mode under unforced Navier–Stokes flow would have to grow when replayed backward (our own).

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “a time-reversed Stokes flow solves the same equations as the original Stokes flow.”

**Sources:** none listed.

### Density weighting cancels cross terms

**Remember:** For density ρ with positive mean, the Favre mean velocity is U = E\[ρu\]/E\[ρ\], and the Favre fluctuation is u′ = u − U.

*True by definition.* MSC 76F50 (Compressibility effects in turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For density ρ with positive mean E\[ρ\], the Favre mean velocity is the density-weighted mean U = E\[ρu\]/E\[ρ\]. The Favre fluctuation is u′ = u − U.

**Problem.** For every pair of components i and j, E\[ρuᵢuⱼ\] = E\[ρ\]UᵢUⱼ + E\[ρu′ᵢu′ⱼ\].

**How the definition helps.** The definition gives E\[ρu′\] = E\[ρu\] − E\[ρ\]U = 0, so the density-weighted fluctuation has zero mean. Expanding u = U + u′ then gives two mixed terms, each a constant times E\[ρu′\], which is zero (our own). With the ordinary mean only E\[u′\] vanishes, so E\[ρu′\] survives as an extra term.

**Wikipedia:** [Favre averaging](https://en.wikipedia.org/wiki/Favre_averaging). It says: “Favre averaging is the density-weighted averaging method”

**Sources:**

- [A. J. Favre, The Equations of Compressible Turbulent Gases (1965).](https://doi.org/10.21236/ad0622097)

### Matching Reynolds numbers matches equations

**Remember:** The Reynolds number Re = ρUL/μ is the ratio of inertial to viscous forces for constant density ρ, speed scale U, length scale L, and viscosity μ.

*Makes the theorem clean to state or prove.* MSC 76M55 (Dimensional analysis and similarity applied to problems in fluid mechanics), 76D05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Reynolds number Re = ρUL/μ is the ratio of inertial to viscous forces. Here ρ is the constant density, μ the viscosity, U a speed scale and L a length scale.

**Problem.** For incompressible Newtonian fluids without body forces in geometrically similar domains, equal Reynolds numbers give identical scaled flow equations. Matching scaled boundary and initial data then give matching solutions wherever the scaled problem has a unique solution.

**How the definition helps.** Measure position, velocity, time and pressure in units of L, U, L/U and ρU². The Navier–Stokes equations without body force become ∂u/∂t + (u·∇)u = −∇p + (1/Re)Δu with ∇·u = 0 (our own). Re is the only parameter left, so equal Re gives the same scaled equations (our own). Matching solutions also need matching scaled data and uniqueness of the scaled problem (our own).

**Wikipedia:** [Reynolds number](https://en.wikipedia.org/wiki/Reynolds_number). It says: “the ratio of inertial forces to viscous forces”

**Sources:**

- [O. Reynolds, An experimental investigation of the circumstances which determine whether the motion of water shall be direct or sinuous, and of the law of resistance in parallel channels (1883).](https://doi.org/10.1098/rstl.1883.0029)

### Barotropic pressure preserves circulation

**Remember:** A fluid is barotropic when its pressure p is a differentiable function of its density ρ alone.

*Rules out counterexamples.* MSC 76N15 (Gas dynamics (general theory)), 76B47. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A fluid is barotropic when its pressure p is a differentiable function of density ρ alone.

**Problem.** Consider a smooth inviscid flow with positive density and body forces per unit mass given by a potential. A barotropic pressure law preserves circulation, the line integral of velocity, around every loop carried by the fluid.

**How the definition helps.** For a barotropic fluid the pressure force per unit mass, −∇p/ρ, is the gradient of a function of ρ with derivative −p′(ρ)/ρ. So the rate of change of circulation around a material loop is a loop integral of gradients, which is zero (our own). For gas at rest near the origin with ρ = 1 + x and p = 2 + y, the pressure force has nonzero curl. So circulation around small horizontal loops starts to change (our own).

**Wikipedia:** [Kelvin's circulation theorem](https://en.wikipedia.org/wiki/Kelvin%27s_circulation_theorem). It says: “This theorem does not hold in cases with viscous stresses, nonconservative body forces (for example the Coriolis force) or non-barotropic pressure-density relations.”

**Sources:** none listed.

### Hydraulic head accounts for gravity

**Remember:** For constant density ρ and uniform gravity g, hydraulic head h = z + p/(ρg) adds elevation z and pressure height p/(ρg).

*True by definition.* MSC 76S05 (Flows in porous media; filtration; seepage). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a liquid of constant density ρ under uniform gravity g, hydraulic head h = z + p/(ρg) adds elevation z and pressure height p/(ρg). Its gradient measures the combined push of pressure and gravity (our own).

**Problem.** Under Darcy’s law q = −K∇h with conductivity K &gt; 0, the flux q (volume flow per unit total cross-section) points down the head gradient. Where pressure is hydrostatic, head is constant and the flux is zero.

**How the definition helps.** Where pressure is hydrostatic, pressure height grows with depth exactly as elevation falls, so ∇h = 0 and q = 0 (our own). A law using pressure alone would wrongly predict upward flow, from the higher pressure below (our own).

**Wikipedia:** [Darcy's law](https://en.wikipedia.org/wiki/Darcy%27s_law). It says: “Note that the elevation head must be taken into account if the inlet and outlet are at different elevations.”

**Sources:** none listed.

### Finite speed fixes airfoil circulation

**Remember:** Circulation integrates tangential velocity around a wing section, and the Kutta condition picks the circulation that keeps flow speed finite at its sharp rear tip.

*Rules out counterexamples.* MSC 76B10 (Jets and cavities, cavitation, free-streamline theory, water-entry problems, airfoil and hydrofoil theory, sloshing). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Circulation is the integral of tangential velocity around a wing section. The Kutta condition picks the circulation that keeps the flow speed finite at the section’s sharp rear tip.

**Problem.** A Joukowski airfoil is the image of a circle under the Joukowski map z ↦ z + 1/z, with one rear cusp. For steady incompressible irrotational flow past it with fixed velocity at infinity, exactly one circulation satisfies the Kutta condition.

**How the definition helps.** Airfoil velocity is circle velocity divided by the map derivative, which has a simple zero at the circle point sent to the cusp (our own). So finite speed forces the circle velocity to vanish there. That velocity depends linearly on circulation with nonzero slope, so exactly one circulation works.

**Wikipedia:** [Kutta condition](https://en.wikipedia.org/wiki/Kutta_condition). It says: “Mathematically, the Kutta condition enforces a specific choice among the infinite allowed values of circulation.”

**Sources:** none listed.

### Flux coordinates preserve incompressibility

**Remember:** For a smooth coordinate map F with det DF &gt; 0, the Piola transform of velocity u is det DF(X) · DF(X)⁻¹ u(F(X)), preserving surface flux.

*True by definition.* MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let F be a smooth coordinate change from a flat reference region to the fluid region, with det DF &gt; 0. The Piola transform of a fluid velocity u is the reference field det DF(X) · DF(X)⁻¹ u(F(X)). Its flux through each reference surface equals the flux of u through the image surface (our own).

**Problem.** If a smooth fluid velocity has zero divergence, so does its Piola transform.

**How the definition helps.** Zero divergence means zero net outward flux from every small region, and the Piola transform preserves flux region by region (our own). The divergence theorem then carries zero divergence from fluid to reference region. Transforming velocity by DF⁻¹ alone misses the change in area that the determinant supplies.

**Paper or page:** [Symmetric doubly periodic gravity-capillary waves with small vorticity](https://arxiv.org/abs/2204.13093v3). It says: “In particular, the property of being divergence free is conserved under flattening.”

**Sources:**

- [D. Svensson Seth, K. Varholm and E. Wahlén, Symmetric doubly periodic gravity-capillary waves with small vorticity (2024).](https://doi.org/10.1016/j.aim.2024.109683)

### Wave action survives energy exchange

**Remember:** Wave action density is wave energy density divided by intrinsic angular frequency, the frequency seen by an observer moving with the local mean current.

*Makes the theorem clean to state or prove.* MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Wave action density is wave energy density divided by the intrinsic angular frequency. The intrinsic frequency is the frequency seen by an observer moving with the local mean current.

**Problem.** Consider a small-amplitude wave train with one local frequency on a current that varies slowly over a wavelength and a wave period. Without forcing or damping, wave action density obeys a local conservation law to leading order, where the intrinsic frequency stays away from zero.

**How the definition helps.** Wave energy alone changes as the waves exchange energy with the varying current (our own). Dividing by the intrinsic frequency cancels the leading exchange term, which leaves a conservation law (our own). The work is deriving the averaged wave equations under the slow-variation assumption (our own).

**Wikipedia:** [Wave action (continuum mechanics)](https://en.wikipedia.org/wiki/Wave_action_%28continuum_mechanics%29). It says: “However, wave action is a quantity which is conserved for the wave-part of the motion.”

**Sources:**

- [F. P. Bretherton and C. J. R. Garrett, Wavetrains in inhomogeneous moving media (1968).](https://doi.org/10.1098/rspa.1968.0034)

### Distributional curl locates sheet vorticity

**Remember:** Distributional vorticity ω of locally integrable velocity u satisfies ⟨ω, φ⟩ = ∫ u · curl φ dV for all smooth compactly supported test fields φ.

*True by definition.* MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The distributional vorticity ω of a locally integrable velocity u is its curl taken against test fields. That is, ⟨ω,φ⟩ = ∫u·curl φ dV for every smooth compactly supported field φ. Unlike the pointwise curl, it keeps the boundary terms that integration by parts produces where u jumps.

**Problem.** Let a three-dimensional velocity u be smooth up to each side of a smooth sheet with unit normal n. Its distributional vorticity contains a sheet term of density n × \[u\], where \[u\] is the jump of u in the direction of n.

**How the definition helps.** Integrating by parts on each side leaves boundary integrals over the sheet with opposite outward normals (our own). Their sum is the sheet term n × \[u\].

**Wikipedia:** [Vortex sheet](https://en.wikipedia.org/wiki/Vortex_sheet). It says: “the normal component of the flow velocity is continuous.”

**Sources:** none listed.

### Hodge splitting isolates harmonic flow

**Remember:** On a compact oriented boundaryless Riemannian surface, a smooth tangent field is harmonic when its divergence and curl both vanish.

*Makes the theorem clean to state or prove.* MSC 76B47 (Vortex flows for incompressible inviscid fluids), 58A14. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a compact oriented Riemannian surface without boundary, a smooth tangent field is harmonic if its divergence and curl both vanish. These are exactly the fields that can be added to a velocity without changing its divergence or its vorticity.

**Problem.** Two divergence-free velocities on the same such surface have the same vorticity exactly when their difference is harmonic. Thus vorticity determines the velocity on a sphere, but not on a flat torus.

**How the definition helps.** The difference of two divergence-free fields is divergence-free, and it has zero curl exactly when their vorticities agree (our own). Hodge theory gives no nonzero harmonic fields on the sphere. On a flat torus, nonzero constant fields are harmonic.

**Paper or page:** [On the interplay between vortices and harmonic flows: Hodge decomposition of Euler's equations in 2d](https://arxiv.org/abs/2309.12582v1). It says: “If v is divergence free, then in the Hodge decomposition of ν = v♭ there is no component df.”

**Sources:**

- [C. Grotta-Ragazzo, B. Gustafsson and J. Koiller, On the Interplay Between Vortices and Harmonic Flows: Hodge Decomposition of Euler’s Equations in 2d (2024).](https://doi.org/10.1134/s1560354724020011)

### Velocity one-forms transport vorticity

**Remember:** The vorticity two-form is the exterior derivative dν of the velocity one-form ν, whose integral along any curve gives circulation.

*True by definition.* MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The vorticity two-form is the exterior derivative dν of the velocity one-form ν. The integral of ν along a curve is the circulation of the velocity along that curve.

**Problem.** For smooth constant-density Euler flow without nonconservative forces, the fluid flow preserves the vorticity two-form. Equivalently, vorticity flux through every material surface is constant.

**How the definition helps.** Euler’s equation reads ∂ν/∂t + Lᵤν = db, with Lᵤ the Lie derivative along the velocity and db an exact form. Applying d removes db, since d² = 0, and d commutes with Lᵤ. So ∂(dν)/∂t + Lᵤ(dν) = 0, which says the flow carries the vorticity two-form unchanged. The work is rewriting the vector momentum equation in this one-form form (our own).

**Paper or page:** [On the interplay between vortices and harmonic flows: Hodge decomposition of Euler's equations in 2d](https://arxiv.org/abs/2309.12582v1). It says: “Euler's equations are given by ∂ν/∂t + Lν♯ ν = db”

**Sources:**

- [C. Grotta-Ragazzo, B. Gustafsson and J. Koiller, On the Interplay Between Vortices and Harmonic Flows: Hodge Decomposition of Euler’s Equations in 2d (2024).](https://doi.org/10.1134/s1560354724020011)

### Defining the Stokes operator by its energy form gives an eigenfunction basis

**Remember:** On a bounded domain, the Stokes operator A on the L²-closure H of divergence-free H¹₀ fields V satisfies ⟨Au, v⟩ = ∫ ∇u : ∇v for all v ∈ V.

*True by definition.* MSC 76D07 (Stokes and related (Oseen, etc.) flows), 35P05, 35Q30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a bounded domain, let V be the divergence-free fields in H¹₀, the space of fields with square-integrable gradient and zero boundary values. Let H be the closure of V in L², the square-integrable fields. The Stokes operator A on H is defined by its energy form: ⟨Au, v⟩ = ∫∇u : ∇v for all v in V.

**Problem.** The Stokes operator of a bounded domain is self-adjoint and positive, with compact inverse. So H has an orthonormal basis of Stokes eigenfunctions, with eigenvalues 0 &lt; λ₁ ≤ λ₂ ≤ … tending to infinity.

**How the definition helps.** The form is symmetric and coercive on V by Poincaré's inequality, so Lax–Milgram makes A self-adjoint and positive with bounded inverse (our own). Rellich's theorem makes V embed compactly into H, so the inverse is compact and the spectral theorem gives the basis (our own). The usual definition, minus the projected Laplacian on H² fields, needs a smooth boundary, and Stokes regularity theory shows that the two agree (our own).

**Paper or page:** [Natural convection in the horizontal annulus: critical Rayleigh number for the steady problem](https://arxiv.org/abs/2502.04994). It says: “The Stokes operator is an operator with a pure point spectrum.”

**Sources:** none listed.

### Minimum dissipation gives unique Stokes velocity

**Remember:** Viscous dissipation integrates squared symmetric gradient times positive viscosity, and a Stokes velocity minimizes it among divergence-free fields with equal boundary values.

*True by definition.* MSC 76D07 (Stokes and related (Oseen, etc.) flows), 76M30. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Viscous dissipation of a velocity field is the integral of the squared symmetric part of its gradient, times a constant positive viscosity. For steady flow without body force, a Stokes velocity is a divergence-free field that minimizes dissipation among divergence-free fields with the same boundary values.

**Problem.** On a bounded connected region with sufficiently smooth boundary, there is at most one Stokes velocity with given values on the whole boundary.

**How the definition helps.** Dissipation is a strictly convex function of the symmetric gradient. Two distinct admissible velocities differ by a field vanishing on the boundary, so by Korn’s inequality their symmetric gradients differ (our own). Strict convexity then gives their average strictly less dissipation than the mean of their dissipations (our own). The average is admissible, so both cannot be minimizers.

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “The Stokes solution dissipates less energy than any other solenoidal vector field with the same boundary velocities”

**Sources:** none listed.

### Squire’s rescaling exposes two-dimensional instability

**Remember:** Squire’s transformation maps wave numbers (α &gt; 0, β) to (k, 0) with k = √(α² + β²), keeping complex phase speed and scaling Reynolds number by α/k ≤ 1.

*True by definition.* MSC 76E05 (Parallel shear flows in hydrodynamic stability). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A disturbance mode has wave number α &gt; 0 along the flow and β across it. Squire’s transformation replaces (α, β) by (k, 0), where k = √(α² + β²). It keeps the complex phase speed and multiplies the Reynolds number by α/k ≤ 1.

**Problem.** Consider linear disturbances of a steady viscous incompressible parallel flow between fixed parallel walls. Every growing three-dimensional mode with α &gt; 0 gives a growing two-dimensional mode at a lower Reynolds number.

**How the definition helps.** The transformation keeps k and α times the Reynolds number, the only parameters besides phase speed in the equation for wall-normal velocity (our own). So the three- and two-dimensional modes solve the same equation with the same wall conditions, and growth carries over at the lower Reynolds number (our own). The remaining work is deriving that equation and excluding growing modes with zero wall-normal velocity.

**Wikipedia:** [Squire's theorem](https://en.wikipedia.org/wiki/Squire%27s_theorem). It says: “If we want to decide whether a flow is unstable or not, it suffices to look at two-dimensional perturbations.”

**Sources:**

- [H. B. Squire, On the stability for three-dimensional disturbances of viscous fluid flow between parallel walls (1933).](https://doi.org/10.1098/rspa.1933.0193)

### Geostrophic velocity is constant along rotation axes

**Remember:** Velocity u is in geostrophic balance when Coriolis force balances pressure force everywhere: 2Ω × u = −∇p/ρ for angular velocity Ω, pressure p, and density ρ.

*Makes the theorem clean to state or prove.* MSC 76U05 (General theory of rotating fluids). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A velocity u is in geostrophic balance when the Coriolis force balances the pressure force. In symbols, 2Ω × u = −∇p/ρ at every point, for angular velocity Ω, pressure p and density ρ.

**Problem.** Suppose a smooth divergence-free velocity satisfies geostrophic balance at constant density in a frame with constant nonzero angular velocity. Velocity is constant on each line segment in the fluid parallel to the rotation axis.

**How the definition helps.** At constant density the balance makes Ω × u a gradient, so its curl vanishes (our own). For constant Ω and ∇·u = 0, curl(Ω × u) = −(Ω·∇)u, so (Ω·∇)u = 0 (our own). Hence u does not change along the rotation axis. Applying this to a real flow requires justifying the neglect of inertia and viscosity.

**Wikipedia:** [Taylor–Proudman theorem](https://en.wikipedia.org/wiki/Taylor%E2%80%93Proudman_theorem). It says: “all three components of the velocity vector are uniform along any line parallel to the z-axis.”

**Sources:** none listed.

### Ertel’s vorticity follows compressible air parcels

**Remember:** Ertel’s potential vorticity is ωₐ·∇θ/ρ for density ρ, absolute vorticity ωₐ summing velocity curl and twice frame angular velocity, and conserved potential temperature θ.

*Makes the theorem clean to state or prove.* MSC 76U60 (Geophysical flows). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Ertel’s potential vorticity is ωₐ·∇θ/ρ, for absolute vorticity ωₐ, potential temperature θ and density ρ. Absolute vorticity is the curl of velocity plus twice the frame’s angular velocity. Potential temperature is a function of pressure and density that each parcel keeps without heating.

**Problem.** In smooth dry ideal-gas flow with conservative body forces and no friction or heating, Ertel’s potential vorticity stays constant along parcel paths.

**How the definition helps.** Since θ is a function of pressure p and density ρ, ∇θ is perpendicular to ∇p × ∇ρ, the pressure–density source of vorticity. So dotting with ∇θ removes that source. The stretching terms of the vorticity and ∇θ transport equations cancel in the dot product, and dividing by density cancels compression (our own).

**Wikipedia:** [Potential vorticity](https://en.wikipedia.org/wiki/Potential_vorticity). It says: “its gradient is perpendicular to the cross product of ∇p and ∇ρ”

**Sources:**

- [Wayne Schubert and coauthors, English translations of twenty-one of Ertel’s papers on geophysical fluid dynamics (2004).](https://doi.org/10.1127/0941-2948/2004/0013-0527)

### Tangential fields make helicity gauge independent

**Remember:** Magnetic helicity of B is ∫ A·B over a region for any vector potential A with curl A = B, and B is tangent to the boundary when B·n = 0.

*Rules out counterexamples.* MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The magnetic helicity of a field B on a region is ∫A·B over the region, where A is any vector potential with curl A = B. The field is tangent to the boundary when B·n = 0 there, for the unit normal n.

**Problem.** On a smooth bounded simply connected region, the magnetic helicity of a field tangent to the boundary does not depend on the choice of vector potential.

**How the definition helps.** On a simply connected region two potentials differ by a gradient ∇χ (our own). Since div B = 0, ∫∇χ·B equals the boundary integral of χ B·n, which tangency makes zero (our own). For a unit vertical field in a box, adding the gradient of height changes helicity by the volume.

**Wikipedia:** [Magnetic helicity](https://en.wikipedia.org/wiki/Magnetic_helicity). It says: “Since the magnetic vector potential is not gauge invariant, the magnetic helicity is also not gauge invariant in general.”

**Sources:**

- [Lodewijk Woltjer, A Theorem on Force-Free Magnetic Fields (1958).](https://doi.org/10.1073/pnas.44.6.489)

### Geodesics make pressure a constraint force

**Remember:** A parcel map is a volume-preserving diffeomorphism, and a geodesic path of parcel maps makes the time integral of ½∫\|parcel speed\|² stationary with fixed endpoints.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 76A02 (Foundations of fluid mechanics), 58D05. arXiv physics.flu-dyn. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A parcel map is a volume-preserving diffeomorphism, a smooth map with smooth inverse, that sends each fluid parcel to its current position. A geodesic of parcel maps is a path of them whose action is stationary under variations with fixed endpoints. The action is the time integral of the kinetic energy ½∫\|parcel speed\|².

**Problem.** On a compact space with a smooth metric and no boundary, the velocity of a smooth geodesic of parcel maps satisfies the incompressible Euler equations.

**How the definition helps.** Stationarity means the parcel acceleration is perpendicular to every allowed variation, that is, to every divergence-free field (our own). By the Helmholtz–Hodge decomposition, the fields perpendicular to all divergence-free fields are gradients (our own). So acceleration equals −∇p for some p, which is the incompressible Euler equation.

**nLab:** [diffeomorphism group](https://ncatlab.org/nlab/show/diffeomorphism+group). It says: “one considers groups of diffeomorphisms which are automorphism preserving that extra structure.”

**Sources:**

- [Vladimir Arnold, Sur la géométrie différentielle des groupes de Lie de dimension infinie et ses applications à l’hydrodynamique des fluides parfaits (1966).](https://doi.org/10.5802/aif.233)

### Wave variables separate propagation directions

**Remember:** Wave variables of shallow water are r = (ζ + v)/2 and s = (ζ − v)/2, with scaled height ζ and v = Fμ\[∂ₓψ\] for surface velocity potential ψ and Fourier multiplier Fμ.

*True by definition.* MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction), 76M45. arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The wave variables of a shallow-water state are r = (ζ + v)/2 and s = (ζ − v)/2. Here ζ is the scaled surface height and v = Fμ\[∂ₓψ\], with ψ the surface velocity potential and Fμ the model’s Fourier multiplier.

**Problem.** In the paper’s shallow-water model, the quadratic part of the energy is the integral of r² + s². The linear equations propagate the wave variables r and s independently in opposite directions.

**How the definition helps.** Since ζ = r + s and v = r − s, substituting into the quadratic energy cancels the mixed terms (our own). The paper’s Proposition 3.5 supplies the transformed linear operator, which is diagonal with opposite signs, so r and s propagate independently.

**Paper or page:** [Rigorous derivation of the Whitham equations from the water waves equations in the shallow water regime](https://arxiv.org/abs/2101.02940v1). It says: “Let r and s be defined as r ≔ (ζ + Fμ\[∂ₓψ\])/2, s ≔ (ζ − Fμ\[∂ₓψ\])/2.”

**Sources:** none listed.

### Striated regularity keeps vortex patch boundaries smooth for all time

**Remember:** A vortex patch has indicator vorticity on bounded D(t), and striated regularity means differentiating along tangent Hölder field X yields a negative-order Hölder distribution.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 76B47 (Vortex flows for incompressible inviscid fluids), 35Q31, 76B03. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A vortex patch is a planar Euler flow whose vorticity is the indicator function of a bounded domain D(t). Take a Hölder vector field X tangent to the boundary of D(t). The patch has striated regularity if the derivative of the vorticity along X is a Hölder distribution of negative order.

**Problem.** Suppose the initial boundary of a vortex patch is C¹ with a γ-Hölder derivative, 0 &lt; γ &lt; 1. Then the boundary of D(t) keeps this regularity for all time, with bounds that grow at most double-exponentially in time.

**How the definition helps.** The flow carries the definition: a tangent field pushed by the flow stays tangent, and the vorticity's derivative along it is transported (our own). Chemin bounds max\|∇u\| by max\|ω\| times a logarithm of the striated norm, so Gronwall's inequality closes with a double exponential (our own). Bounded vorticity alone gives only a log-Lipschitz velocity, which cannot guarantee that the boundary stays C¹ (our own).

**Paper or page:** [The global regularity of vortex patches revisited](https://arxiv.org/abs/2110.00561). It says: “Let Γ a Jordan curve of class C¹⁺ᵞ in the plane and τ(x)=(τ₁(x),τ₂(x)), x∈Γ, a tangent vector to Γ at x with τ ∈ Cᵞ(Γ,ℝ²). Then there exists g(x)=(g₁(x),g₂(x))∈ Cᵞ(ℝ²,ℝ²) such that g=τ on Γ”

**Sources:**

- [Jean-Yves Chemin, Persistance de structures géométriques dans les fluides incompressibles bidimensionnels, Annales scientifiques de l'École normale supérieure 26 (1993), 517–542](https://doi.org/10.24033/asens.1679)

### A weighted sum reveals turbulent decay

**Remember:** For kinematic viscosity ν, the weighted sum adds mean vorticity magnitude to mean squared speed divided by √2 ν so viscous decay outpaces vorticity growth.

*Makes the theorem clean to state or prove.* MSC 76F05 (Isotropic turbulence; homogeneous turbulence). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The weighted sum is the mean vorticity magnitude plus the mean squared speed divided by √2 ν, where ν is the kinematic viscosity. The weight is chosen so the viscous loss of energy outpaces the fastest growth of mean vorticity magnitude that vortex stretching allows (our own).

**Problem.** Consider smooth unforced incompressible turbulence whose velocity statistics are unchanged by translations and rotations. The weighted sum cannot increase while the averages and their derivatives exist.

**How the definition helps.** The scaled energy loss covers the largest possible stretching growth of mean vorticity magnitude, so the sum cannot increase (our own). The bound uses an identity relating mean squared deformation to mean squared vorticity, together with the energy balance.

**Paper or page:** [The vortex dynamics in incompressible viscous turbulent flows](https://arxiv.org/abs/2101.00375v2). It says: “is monotonically decreasing.”

**Sources:**

- [Jiawei Li and Zhongmin Qian, The vortex dynamics in incompressible viscous turbulent flows.](https://arxiv.org/abs/2101.00375v2)

### Equilibrium variables preserve steady currents

**Remember:** In 1D shallow water, equilibrium variables are discharge hu and total head b + h + u²/(2g) from depth h, velocity u, bed height b, and gravity g.

*Makes the theorem clean to state or prove.* MSC 76M12 (Finite volume methods applied to problems in fluid mechanics). arXiv math.NA, physics.flu-dyn. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For one-dimensional shallow water, let h be depth, u velocity, b bed height and g gravity. The equilibrium variables are the discharge hu and the total head b + h + u²/(2g). A scheme that reconstructs them rebuilds point values from these two quantities, not from depth and velocity.

**Problem.** Consider the paper’s frictionless one-dimensional shallow-water methods, which reconstruct the equilibrium variables. If discharge and head are each constant at all the discrete locations, both the cell averages and the point values stay fixed.

**How the definition helps.** A frictionless steady current keeps discharge and head constant, even where depth changes with the bed (our own). Reconstructing constant data returns the same constants, so the scheme adds no spurious variation from the varying bed (our own). The proof still checks that transported momentum and the bed force cancel in both the cell-average and point-value updates.

**Paper or page:** [A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations](https://arxiv.org/abs/2304.07809v4). It says: “If the discrete data are at a steady state”

**Sources:**

- [Rémi Abgrall and Yongle Liu, A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations.](https://arxiv.org/abs/2304.07809v4)

### Skew symmetry cancels interior transport

**Remember:** A transport term is in skew-symmetric form when written as ∂ₓ(AU) + Aᵀ∂ₓU for state U and matrix A, paired with quadratic energy ½∫UᵀU.

*True by definition.* MSC 76N06 (Compressible Navier-Stokes equations). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A transport term is in skew-symmetric form when it is written as ∂ₓ(AU) + Aᵀ∂ₓU, for state vector U and coefficient matrix A. The energy is quadratic: half the integral of UᵀU.

**Problem.** Suppose Nordström’s compressible flow equations are in skew-symmetric form and the remaining interior matrix C satisfies Cᵀ = −C. If diffusion dissipates energy and the boundary supplies at most a prescribed energy input, the initial state and external data bound the energy.

**How the definition helps.** A term in skew-symmetric form contributes Uᵀ∂ₓ(AU) + UᵀAᵀ∂ₓU = ∂ₓ(UᵀAU) to the energy rate, a pure derivative (our own). Integration by parts turns it into boundary flux, and C contributes UᵀCU = 0 because Cᵀ = −C (our own). Dissipative diffusion and the boundary condition then bound the energy by the data. The work is finding variables and coefficients that reproduce the original equations.

**Paper or page:** [A Skew-Symmetric Energy Stable Almost Dissipation Free Formulation of the Compressible Navier-Stokes Equations](https://arxiv.org/abs/2401.12038v2). It says: “C + Cᵀ = 0”

**Sources:**

- [Jan Nordström, A Skew-Symmetric Energy Stable Almost Dissipation Free Formulation of the Compressible Navier-Stokes Equations.](https://arxiv.org/abs/2401.12038v2)

### Relative energy blocks branching gas flows

**Remember:** Relative energy between (ρ, u) and (r, v) integrates ρ\|u − v\|²/2 + H(ρ) − H(r) − H′(r)(ρ − r), the gap from internal energy H to its tangent at r.

*Makes the theorem clean to state or prove.* MSC 76N10 (Existence, uniqueness, and regularity theory for compressible fluids and gas dynamics). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The relative energy compares density ρ and velocity u with a comparison pair r, v. It is the integral of ρ\|u − v\|²/2 + H(ρ) − H(r) − H′(r)(ρ − r), with H the internal energy per volume. This adds the kinetic energy of the velocity difference to the gap between H and its tangent line at r.

**Problem.** Take a gas with pressure proportional to a power γ &gt; 1 of density, and a comparison solution with the paper’s regularity and vacuum conditions. Every weak solution that satisfies the energy inequality and has the same initial data has the same density and momentum.

**How the definition helps.** For this gas H is strictly convex, so the tangent gap is zero only when ρ = r (our own). The kinetic term catches velocity errors where density is positive, so zero relative energy means equal density and momentum (our own). The paper’s Theorem 1.4 controls growth near vacuum, so zero initial relative energy stays zero.

**Paper or page:** [Weak-Strong Uniqueness for the Isentropic Euler Equations with Possible Vacuum](https://arxiv.org/abs/2103.16560v1). It says: “ϱ = r and ϱu = rv in \[0, T\] × ℝᴺ.”

**Sources:**

- [Shyam Sundar Ghoshal, Animesh Jana and Emil Wiedemann, Weak-Strong Uniqueness for the Isentropic Euler Equations with Possible Vacuum.](https://arxiv.org/abs/2103.16560v1)

### Subtracting surface motion saves derivatives

**Remember:** The good unknown G = Df − (∂<sub>z</sub> f)Dη corrects the fourth-order tangential derivative Df in flattened coordinates by removing the vertical coordinate map η’s derivative.

*True by definition.* MSC 76N30 (Waves in compressible fluids). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The good unknown G = Df − (∂zf)Dη corrects the fourth-order tangential derivative Df of a field f in flattened coordinates. It removes the part (∂zf)Dη that comes from differentiating the vertical coordinate map η, where ∂zf is the physical vertical derivative.

**Problem.** Assume the map’s vertical derivative stays above a positive constant. Then ‖Df‖₂² ≤ 2‖G‖₂² + 2‖∂zf‖∞²‖Dη‖₂².

**How the definition helps.** Since Df = G + (∂zf)Dη, the inequality (a + b)² ≤ 2a² + 2b² gives the bound (our own). The substantive estimates control G when the fluid equations differentiate it.

**Paper or page:** [Compressible Gravity-Capillary Water Waves with Vorticity: Local Well-Posedness, Incompressible and Zero-Surface-Tension Limits](https://arxiv.org/abs/2211.03600v5). It says: “be the Alinhac good unknowns associated with the smooth function f”

**Sources:**

- [Chenyun Luo and Junyan Zhang, Compressible Gravity-Capillary Water Waves with Vorticity: Local Well-Posedness, Incompressible and Zero-Surface-Tension Limits.](https://arxiv.org/abs/2211.03600v5)

### Pair coordinates isolate collision angles

**Remember:** Pair coordinates of distinct planar velocities v, w are their average (v + w)/2, relative speed \|v − w\|, and the angle θ of v − w.

*Makes the theorem clean to state or prove.* MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The pair coordinates of two distinct planar velocities v, w are their average (v + w)/2, their relative speed \|v − w\| and the angle θ of v − w. Exchanging the particles shifts θ by π.

**Problem.** For a smooth positive symmetric pair density, the angular collision operator contributes a nonpositive rate of change to angular Fisher information. This information measures squared angular derivatives of log density, weighted by density and inverse squared relative speed.

**How the definition helps.** A collision keeps the average and the relative speed, so in pair coordinates the collision operator acts on the angle θ alone (our own). The paper’s Lemma 3.3 pairs each angle with an outgoing angle. This turns the rate of change into minus a squared difference of angular derivatives with nonnegative weights.

**Paper or page:** [On the monotonicity of the Fisher information for the Boltzmann equation](https://arxiv.org/abs/2409.01183v1). It says: “where θ is an angular variable and F is π-periodic with respect to θ”

**Sources:**

- [Cyril Imbert, Luis Silvestre and Cédric Villani, On the monotonicity of the Fisher information for the Boltzmann equation.](https://arxiv.org/abs/2409.01183v1)

### Density sorting measures excess energy

**Remember:** Sorted density rearranges fluid vertically with heaviest at the bottom keeping each density range’s volume, and excess energy is gravitational energy above it.

*Makes the theorem clean to state or prove.* MSC 76S05 (Flows in porous media; filtration; seepage). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The sorted density rearranges the fluid vertically, heaviest at the bottom, keeping the volume of each density range. Excess energy is the gravitational energy above that of the sorted state, the lowest energy any volume-preserving transport can reach (our own).

**Problem.** Consider incompressible porous flow near a density that decreases linearly with height, under the hypotheses of Park’s Theorem 1.1. A constant times the excess energy bounds the integrated squared difference from the sorted density, so decay of excess energy gives convergence to it.

**How the definition helps.** Transport preserves the volume of each density range, so the sorted state is one fixed reference for the whole motion. Proposition 2.5 bounds the integrated squared distance to it by a constant times excess energy for these small perturbations. So excess energy decaying to zero forces convergence (our own).

**Paper or page:** [Stability analysis of the incompressible porous media equation and the Stokes transport system via energy structure](https://arxiv.org/abs/2403.14187v2). It says: “the solution ρ(t) converges to the vertical rearrangement of the initial data”

**Sources:**

- [Jaemin Park, Stability analysis of the incompressible porous media equation and the Stokes transport system via energy structure.](https://arxiv.org/abs/2403.14187v2)

### Relative energy controls the incompressible limit

**Remember:** Relative energy between (ρ, u, φ) and (v, ψ) integrates ρ\|u − v\|²/2 + \|Λˢ(φ − ψ)\|²/2 + Φ(φ) − Φ(ψ) − Φ′(ψ)(φ − ψ) for convex composition energy Φ and frequency-power multiplier Λˢ.

*Makes the theorem clean to state or prove.* MSC 76T06 (Liquid-liquid two component flows), 76D05. arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The relative energy compares a solution with composition φ, density ρ and velocity u to a reference with composition ψ and velocity v. It is ∫ ρ\|u − v\|²/2 + \|Λˢ(φ − ψ)\|²/2 + Φ(φ) − Φ(ψ) − Φ′(ψ)(φ − ψ). Here Λˢ multiplies each Fourier mode by its frequency magnitude to the power s, and Φ is the convex composition energy density.

**Problem.** On a periodic cube, compare the paper’s weak solutions with a smooth incompressible solution on a fixed time interval, as the density contrast vanishes. If the initial data converge in the relative energy’s norms, with bounded energies and equal mean compositions, the relative energy tends uniformly to zero.

**How the definition helps.** One quantity measures velocity and composition errors together, and convexity makes the tangent gap nonnegative (our own). The work is a stability bound: relative energy stays below a constant times the initial relative energy plus the density contrast.

**Paper or page:** [Weak solutions and incompressible limit of a quasi-incompressible Navier--Stokes/Cahn--Hilliard model for viscous two-phase flows](https://arxiv.org/abs/2508.08090v1). It says: “E(φα, uα \| φ, u)(τ) ≔ ∫𝕋³ ½ρα\|u − uα\|²(τ) dx + ∫𝕋³ ½\|Λˢφ − Λˢφα\|²(τ) dx + ∫𝕋³ (Φ(φα) − Φ′(φ)(φα − φ) − Φ(φ))(τ) dx”

**Sources:** none listed.
