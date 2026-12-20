### Material derivative links parcel rates to field PDEs

**Remember:** Defining D/Dt = ∂/∂t + u·∇ tracks a moving fluid parcel directly in fixed coordinates, yielding Euler's PDE.

*True by definition.* Rank \#846. MSC 76A02 (Foundations of fluid mechanics), 74A05. arXiv physics.flu-dyn, physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a fluid field f(x, t) carried by velocity u(x, t), the material derivative is Df/Dt = ∂f/∂t + (u·∇)f. It is the time rate of change of f seen by an observer moving along a fluid parcel's trajectory.

**Problem.** Newton's second law applied to an infinitesimal inviscid fluid parcel immediately produces the Euler momentum equation ρ(∂u/∂t + (u·∇)u) = −∇p + ρg in fixed spatial coordinates.

**How the definition helps.** Evaluating d/dt f(X(t), t) along a parcel path X′(t) = u(X(t), t) gives ∂f/∂t + (u·∇)f by the chain rule (our own). Replacing particle acceleration d²X/dt² with Du/Dt translates Lagrangian mechanics into a fixed-frame PDE in one step (our own).

**Wikipedia:** [Material derivative](https://en.wikipedia.org/wiki/Material_derivative). It says: “The material derivative can serve as a link between Eulerian and Lagrangian descriptions of continuum deformation.”

**Sources:**

- G. K. Batchelor, An Introduction to Fluid Dynamics (1967).

### Zero divergence preserves parcel volume

**Remember:** A flow map's Jacobian determinant tracks parcel volume; its rate equals divergence, so ∇·u = 0 fixes volume.

*Makes the theorem clean to state or prove.* Rank \#860. MSC 76A02 (Foundations of fluid mechanics). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A flow map sends each initial position to its position at time t. The local volume ratio is the determinant of its derivative in the initial position.

**Problem.** A smooth flow preserves volume on every parcel if and only if its velocity has zero divergence.

**How the definition helps.** Integrating the local volume ratio over an initial parcel gives its current volume, so every parcel keeps its volume exactly when the ratio stays one (our own). The ratio changes at a rate equal to itself times the divergence of velocity (our own). It starts at one, so it stays one exactly when the divergence vanishes (our own).

**Wikipedia:** [Incompressible flow](https://en.wikipedia.org/wiki/Incompressible_flow). It says: “Equivalently, the divergence of an incompressible flow velocity is zero.”

**Sources:** none listed.

### Newtonian isotropy reduces viscosity to two scalars

**Remember:** Requiring viscous stress to be linear and rotation-invariant in strain rate collapses 81 constants to just 2.

*Makes the theorem clean to state or prove.* Rank \#1261. MSC 76A02 (Foundations of fluid mechanics), 76D05. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An isotropic Newtonian fluid is one whose viscous stress tensor τ depends linearly on the symmetric rate-of-strain tensor E = ½(∇u + (∇u)ᵀ) with coefficients invariant under all spatial rotations.

**Problem.** In three dimensions, the viscous stress of any isotropic Newtonian fluid takes the exact form τ = 2μE + λ(∇·u)I, reducing momentum balance directly to the Navier–Stokes equations.

**How the definition helps.** Frame indifference removes the antisymmetric spin part of ∇u, and rotational invariance forces any linear map on symmetric 3×3 tensors to be a linear combination of the identity and the trace (our own). Only two scalar viscosities, μ and λ, survive out of 81 general tensor entries (our own).

**Wikipedia:** [Newtonian fluid](https://en.wikipedia.org/wiki/Newtonian_fluid). It says: “If the fluid is also isotropic (i.e., its mechanical properties are the same along any direction), the viscosity tensor reduces to two real coefficients, describing the fluid's resistance to continuous shear deformation and continuous compression or expansion, respectively.”

**Sources:**

- G. G. Stokes, On the Theories of the Internal Friction of Fluids in Motion (1845).

### Reynolds transport theorem converts moving-parcel laws to fixed volumes

**Remember:** Splitting d/dt ∫<sub>Ω(t)</sub> f dV into local change plus boundary flux turns parcel laws into fixed-volume PDEs.

*True by definition.* Rank \#1282. MSC 76A02 (Foundations of fluid mechanics), 74A05, 00A69. arXiv physics.flu-dyn, physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a fluid field f(x, t) integrated over a material volume Ω(t) moving with velocity u, the Reynolds transport theorem sets d/dt ∫<sub>Ω(t)</sub> f dV = ∫<sub>Ω(t)</sub> (∂f/∂t) dV + ∫<sub>∂Ω(t)</sub> f (u·n) dS.

**Problem.** Applying conservation of mass, momentum, or energy to any moving fluid parcel immediately produces the corresponding fixed control-volume balance law and local continuity PDE.

**How the definition helps.** By separating interior time variation from advection across the moving boundary, the divergence theorem converts the surface flux into ∇·(fu) so the integral holds on arbitrary regions (our own). The analytical work lies in smoothness of the flow map and justifying differentiation under the moving integral sign (our own).

**Wikipedia:** [Reynolds transport theorem](https://en.wikipedia.org/wiki/Reynolds_transport_theorem). It says: “It is used to recast time derivatives of integrated quantities and is useful in formulating the basic equations of continuum mechanics.”

**Sources:**

- G. K. Batchelor, An Introduction to Fluid Dynamics (1967).

### Stream functions measure planar flux

**Remember:** Writing 2D velocity as u = (∂ψ/∂y, −∂ψ/∂x) turns flux across any curve into the endpoint difference Δψ.

*True by definition.* Rank \#1564. MSC 76B99 (Incompressible inviscid fluids). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a two-dimensional flow, the stream function ψ is the scalar whose rotated gradient is the velocity: u = (∂ψ/∂y, −∂ψ/∂x).

**Problem.** Flux is the volume per unit time and unit thickness that crosses an oriented planar curve toward its right. It equals the value of ψ at the end of the curve minus its value at the start.

**How the definition helps.** The derivative of ψ along any curve equals the velocity component crossing the curve toward its right (our own). So flux is the integral of that derivative along the curve, which is the endpoint difference. The real work is existence: smooth incompressible planar flow on a simply connected region has a stream function (our own).

**Wikipedia:** [Stream function](https://en.wikipedia.org/wiki/Stream_function). It says: “In words, the stream function ψ is the volumetric flux through the test surface per unit thickness”

**Sources:** none listed.

### Irrotational flow shares Bernoulli’s constant

**Remember:** Zero curl kills the cross-stream gradient u × (∇×u) of Bernoulli's sum, making it uniform everywhere.

*Rules out counterexamples.* Rank \#1585. MSC 76B99 (Incompressible inviscid fluids). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Irrotational flow means the velocity field has zero curl. For constant density, the Bernoulli quantity is half the squared speed plus pressure over density plus potential energy per unit mass.

**Problem.** Take smooth steady inviscid flow of constant density in a connected region, with a conservative body force. If the flow is irrotational, the Bernoulli quantity is constant throughout, and otherwise it can vary between streamlines, the curves tangent to the velocity.

**How the definition helps.** In steady inviscid flow, the gradient of the Bernoulli quantity equals the velocity crossed with the curl (our own). Zero curl makes the gradient vanish, and connectedness then makes the quantity constant (our own). In solid-body rotation without body force, speed and pressure both grow away from the axis, so different circular streamlines carry different values (our own).

**Wikipedia:** [Bernoulli's principle](https://en.wikipedia.org/wiki/Bernoulli%27s_principle). It says: “If the fluid flow is irrotational, the total pressure is uniform”

**Sources:** none listed.

### Froude number separates subcritical and supercritical free-surface flow

**Remember:** Comparing flow speed to gravity-wave speed, Fr = u/√(gL), decides whether surface ripples can travel upstream.

*True by definition.* Rank \#1899. MSC 76B07 (Free-surface potential flows for incompressible inviscid fluids), 76B20, 86A05. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Froude number Fr = u/√(gL) is the dimensionless ratio of fluid inertia to gravitational restoring force, comparing flow speed u against the gravity-wave phase speed √(gL).

**Problem.** Open-channel and free-surface flows split sharply at Fr = 1: subcritical flow (Fr &lt; 1) transmits disturbances upstream, while supercritical flow (Fr &gt; 1) sweeps all waves downstream and forms hydraulic jumps.

**How the definition helps.** Nondimensionalizing the free-surface Euler equations by √(gL) makes Fr the exact analog of Mach number for shallow-water characteristics (our own). Matching Froude numbers in naval scale models isolates wave-making drag, while simultaneously matching viscous Reynolds numbers remains impossible in one fluid (our own).

**Wikipedia:** [Froude number](https://en.wikipedia.org/wiki/Froude_number). It says: “In continuum mechanics, the Froude number (Fr, after William Froude, ) is a dimensionless number defined as the ratio of the flow inertia to the external force field (the latter in many applications simply due to gravity).”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves (1974).

### Zero-shear free surface fixes dynamic and kinematic wave boundary laws

**Remember:** Zero parallel shear and constant pressure on z = η(x, t) close free-surface potential flow as a moving-boundary PDE.

*True by definition.* Rank \#5151. MSC 76B07 (Free-surface potential flows for incompressible inviscid fluids), 76B15. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A free surface is a fluid boundary supporting zero tangential shear stress whose unknown shape z = η(x, t) moves with the fluid (kinematic condition D(z − η)/Dt = 0) while matching ambient atmospheric pressure plus surface tension.

**Problem.** Equilibrium liquids must align perpendicular to effective gravity, and unsteady water waves are governed completely by Laplace's equation inside the fluid coupled to the two nonlinear free-surface conditions.

**How the definition helps.** Treating the interface as a material zero-shear surface supplies both the evolution law for η and the Bernoulli boundary condition for the velocity potential φ (our own). Proving local well-posedness of the moving free-boundary Euler problem requires the Taylor sign condition −∂p/∂n &gt; 0 (our own).

**Wikipedia:** [Free surface](https://en.wikipedia.org/wiki/Free_surface). It says: “In physics, a free surface is the surface of a fluid that is subject to zero parallel shear stress, such as the interface between two homogeneous fluids.”

**Sources:**

- D. Lannes, The Water Waves Problem: Mathematical Analysis and Asymptotics (2013).

### No-slip boundary condition closes viscous Navier–Stokes well-posedness

**Remember:** Fixing u = u<sub>wall</sub> at solid boundaries supplies the extra Dirichlet data required by the viscous Laplacian νΔu.

*Rules out counterexamples.* Rank \#1915. MSC 76D03 (Existence, uniqueness, and regularity theory for incompressible viscous fluids), 76D05. arXiv physics.flu-dyn, math.AP. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The no-slip condition requires that at every solid boundary a viscous fluid matches the boundary's full velocity vector (both normal and tangential components), rather than only zero normal penetration.

**Problem.** Imposing no-slip turns the elliptic Stokes and parabolic Navier–Stokes operators into well-posed Dirichlet boundary-value problems and forces thin high-shear boundary layers as viscosity ν → 0.

**How the definition helps.** Because viscosity raises the spatial order of Euler's equation from first to second order via νΔu, fixing tangential velocity at walls supplies the exact boundary condition needed for uniqueness and energy dissipation bounds (our own). Reconciling no-slip with moving three-phase contact lines or rarefied microflows requires Navier slip lengths (our own).

**Wikipedia:** [No-slip condition](https://en.wikipedia.org/wiki/No-slip_condition). It says: “In fluid dynamics, the no-slip condition is a boundary condition which enforces that at a solid boundary, a viscous fluid attains zero bulk velocity.”

**Sources:**

- G. K. Batchelor, An Introduction to Fluid Dynamics (1967).

### Drag coefficient collapses bluff-body resistance onto dynamic pressure

**Remember:** Dividing drag by ½ρU²A removes speed and density scaling, reducing high-Re wake resistance to one shape constant C<sub>D</sub>.

*True by definition.* Rank \#3613. MSC 76D25 (Wakes and jets), 76D05. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The drag coefficient C<sub>D</sub> = F<sub>D</sub> / (½ρU²A) normalizes total fluid drag force F<sub>D</sub> by dynamic pressure ½ρU² and a reference area A.

**Problem.** At high Reynolds numbers, separated bluff-body wakes yield an approximately constant C<sub>D</sub>(shape), whereas at low Re Stokes scaling gives C<sub>D</sub> = 24/Re for a sphere.

**How the definition helps.** Factoring out dynamic pressure and area reduces drag measurement and wind-tunnel scaling to a single dimensionless function of Reynolds number and geometry (our own). Explaining abrupt drops like the drag crisis requires boundary-layer transition that delays turbulent wake separation (our own).

**Wikipedia:** [Drag coefficient](https://en.wikipedia.org/wiki/Drag_coefficient). It says: “The drag coefficient of any object comprises the effects of the two basic contributors to fluid dynamic drag: skin friction and form drag.”

**Sources:**

- S. F. Hoerner, Fluid-Dynamic Drag (1965).

### Couette parallel-plate symmetry linearizes steady viscous shear flow

**Remember:** Tangential motion between parallel plates kills advection and pressure gradients, leaving d²u/dy² = 0 and linear shear.

*True by definition.* Rank \#4242. MSC 76D05 (Navier-Stokes equations for incompressible viscous fluids). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Plane Couette flow is steady laminar flow of a viscous incompressible fluid confined between two infinite parallel plates moving tangentially relative to one another with zero imposed pressure gradient.

**Problem.** Navier–Stokes collapses to the exact linear velocity profile u(y) = U y/h with spatially uniform shear stress τ = μU/h, providing the cleanest exact baseline for viscometry and shear-stability theory.

**How the definition helps.** Parallel translational symmetry sets (u·∇)u = 0 identically, reducing the full nonlinear PDE to u″(y) = 0 whose unique solution interpolates linearly between the two wall speeds (our own). Proving linear stability at all Reynolds numbers while explaining observed subcritical transition carries the deep stability challenge (our own).

**Wikipedia:** [Couette flow](https://en.wikipedia.org/wiki/Couette_flow). It says: “In fluid dynamics, Couette flow is the flow of a viscous fluid in the space between two surfaces, one of which is moving tangentially relative to the other.”

**Sources:**

- P. G. Drazin and N. Riley, The Navier–Stokes Equations: A Classification of Flows and Exact Solutions (2006).

### Darcy–Weisbach friction factor collapses turbulent pipe head loss to one law

**Remember:** Defining f<sub>D</sub> = Δp / ((L/D) ½ρV²) collapses all turbulent pipe pressure drops onto the universal Moody chart in (Re, ε/D).

*True by definition.* Rank \#5172. MSC 76F40 (Turbulent boundary layers). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Darcy–Weisbach friction factor f<sub>D</sub> relates pressure drop Δp along a pipe of length L and diameter D to mean velocity V via Δp/L = f<sub>D</sub> (ρV²)/(2D).

**Problem.** For every Newtonian fluid and pipe diameter, f<sub>D</sub> equals exactly 64/Re in laminar Poiseuille flow and follows the universal logarithmic Prandtl–Colebrook law in turbulent pipe flow as a function solely of Reynolds number and relative wall roughness ε/D.

**How the definition helps.** Factoring out dynamic pressure ½ρV² and pipe aspect ratio L/D reduces engineering pipe-loss prediction to one universal friction surface derived by integrating the log law of the wall over a circular cross-section (our own). Predicting drag in non-circular ducts, rough-to-smooth transitions, or polymer-laden pipes requires empirical or direct-simulation corrections (our own).

**Wikipedia:** [Darcy–Weisbach equation](https://en.wikipedia.org/wiki/Darcy%E2%80%93Weisbach_equation). It says: “Currently, there is no formula more accurate or universally applicable than the Darcy–Weisbach supplemented by the Moody diagram or Colebrook equation.”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017).

### Mach cone bounds the domain of supersonic influence

**Remember:** The Mach cone of half-angle μ = arcsin(1/M) encloses all emitted sound spheres, leaving upstream flow untouched.

*True by definition.* Rank \#12373. MSC 76J20 (Supersonic flows). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a small disturbance moving at supersonic Mach number M &gt; 1, the Mach cone is the trailing conical envelope of emitted acoustic wavefronts, with half-angle μ = arcsin(1/M) relative to the velocity vector.

**Problem.** In linearized steady supersonic flow, any disturbance at a point influences the fluid strictly inside its downstream Mach cone and produces zero perturbation everywhere outside that cone.

**How the definition helps.** In time t, a sound sphere grows to radius ct while the source advances by ut = Mct &gt; ct, so every emitted sphere lies strictly tangent inside the cone of sine c/u = 1/M (our own). The upstream exterior is a strict zone of silence (our own).

**Wikipedia:** [Mach wave](https://en.wikipedia.org/wiki/Mach_wave). It says: “If the size of the object moving at the speed of sound is near 0, then this domain of influence of the wave is called a Mach cone.”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957).

### Matching Reynolds numbers matches viscous equations

**Remember:** Rescaling Navier–Stokes leaves only Re = ρUL/μ, so equal Reynolds numbers give identical scaled flows.

*Makes the theorem clean to state or prove.* Rank \#682. MSC 76M55 (Dimensional analysis and similarity applied to problems in fluid mechanics), 76D05. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Reynolds number Re = ρUL/μ is the ratio of inertial to viscous forces. Here ρ is the constant density, μ the viscosity, U a speed scale and L a length scale.

**Problem.** For incompressible Newtonian fluids without body forces in geometrically similar domains, equal Reynolds numbers give identical scaled flow equations. Matching scaled boundary and initial data then give matching solutions wherever the scaled problem has a unique solution.

**How the definition helps.** Measure position, velocity, time and pressure in units of L, U, L/U and ρU². The Navier–Stokes equations without body force become ∂u/∂t + (u·∇)u = −∇p + (1/Re)Δu with ∇·u = 0 (our own). Re is the only parameter left, so equal Re gives the same scaled equations (our own). Matching solutions also need matching scaled data and uniqueness of the scaled problem (our own).

**Wikipedia:** [Reynolds number](https://en.wikipedia.org/wiki/Reynolds_number). It says: “the ratio of inertial forces to viscous forces”

**Sources:**

- [O. Reynolds, An experimental investigation of the circumstances which determine whether the motion of water shall be direct or sinuous, and of the law of resistance in parallel channels (1883).](https://doi.org/10.1098/rstl.1883.0029)

### Buckingham π groups collapse dimensional laws onto invariant manifolds

**Remember:** Replacing n physical variables spanning k units with n − k dimensionless π-groups cuts problem dimension by k.

*True by definition.* Rank \#1610. MSC 76M55 (Dimensional analysis and similarity applied to problems in fluid mechanics), 97M10, 70A05. arXiv physics.flu-dyn, math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Buckingham π theorem states that any unit-invariant physical relation among n dimensional variables whose units span k independent base dimensions reduces to a relation among p = n − k independent dimensionless products π<sub>1</sub>, …, π<sub>p</sub>.

**Problem.** Dimensional homogeneity immediately collapses drag, heat transfer, and wave-speed laws onto fewer dimensionless groups (like Re, Ma, Fr) and fixes scaling exponents whenever p = 1.

**How the definition helps.** Unit-rescaling symmetry acts as a k-dimensional group on variable space, so quotienting by its orbits leaves an (n − k)-dimensional space of dimensionless invariants computed by a matrix nullspace (our own). Determining the actual nonlinear function of the remaining π-groups still requires experiment or PDE solution.

**Wikipedia:** [Buckingham pi theorem](https://en.wikipedia.org/wiki/Buckingham_pi_theorem). It says: “Loosely, the theorem states that if there is a physically meaningful equation involving a certain number n of physical variables, then the original equation can be rewritten in terms of a set of p = n − k dimensionless parameters”

**Sources:**

- G. I. Barenblatt, Scaling, Self-Similarity, and Intermediate Asymptotics (1996)
- E. Buckingham, On Physically Similar Systems (1914)

### Mach number splits subsonic and supersonic PDE types

**Remember:** Comparing flow speed to sound speed via M = u/c immediately classifies steady gas PDEs as elliptic or hyperbolic.

*Makes the theorem clean to state or prove.* Rank \#1301. MSC 76N15 (Gas dynamics (general theory)), 76G25. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The local Mach number M = u/c is the ratio of local flow speed u to the local speed of sound c in the fluid.

**Problem.** In steady inviscid irrotational compressible flow, the velocity-potential PDE is elliptic wherever M &lt; 1 (subsonic) and hyperbolic wherever M &gt; 1 (supersonic), with compressibility negligible for M² ≪ 1.

**How the definition helps.** In local streamline coordinates, the leading principal part of the steady potential equation is (1 − M²)φ<sub>ss</sub> + φ<sub>nn</sub> = 0 (our own). The sign of 1 − M² flips at M = 1, directly switching between smooth elliptic propagation and characteristic-guided hyperbolic waves (our own).

**Wikipedia:** [Mach number](https://en.wikipedia.org/wiki/Mach_number). It says: “The Mach number (M or Ma), often only Mach, is a dimensionless quantity in fluid dynamics representing the ratio of flow velocity past a boundary to the local speed of sound.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Fluid Mechanics (1987).

### Isentropic sound speed fixes characteristic wave speeds in any medium

**Remember:** Defining c = √(∂p/∂ρ)<sub>s</sub> pins down acoustic wave speed and the Euler eigenvalues u, u ± c for any fluid.

*True by definition.* Rank \#2928. MSC 76N15 (Gas dynamics (general theory)), 76Q05. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The thermodynamic speed of sound c = √\[(∂p/∂ρ)<sub>s</sub>\] is the square root of the isentropic derivative of pressure with respect to density.

**Problem.** Small pressure perturbations propagate at speed c relative to the fluid, fixing the characteristic speeds of 1D compressible Euler flow at u − c, u, and u + c (and c = √(γRT) in an ideal gas).

**How the definition helps.** Linearizing continuity and Euler momentum around uniform rest eliminates velocity in two lines to yield ∂<sup>2ρ′</sup>/∂t<sup>2</sup> = (∂p/∂ρ)<sub>s</sub> ∇<sup>2ρ′</sup>, identifying c directly (our own). Laplace’s adiabatic correction (using isentropic rather than Newton’s isothermal compressibility) resolved the historical 18% discrepancy in air.

**Wikipedia:** [Speed of sound](https://en.wikipedia.org/wiki/Speed_of_sound). It says: “The speed of sound is the distance travelled per unit of time by a sound wave as it propagates through an elastic medium.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Fluid Mechanics (1987)
- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)

### Knudsen number partitions continuum, slip, transition, and kinetic regimes

**Remember:** Taking Kn = λ/L (mean free path over body size) cleanly decides when Navier–Stokes fails and Boltzmann rules.

*True by definition.* Rank \#1932. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 76M55. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Knudsen number Kn = λ/L is the dimensionless ratio of the molecular mean free path λ to a characteristic macroscopic length scale L.

**Problem.** Continuum Navier–Stokes equations hold for Kn ≲ 0.01, require wall slip corrections for 0.01 ≲ Kn ≲ 0.1, and give way to the full Boltzmann equation and free-molecular ballistics as Kn approaches and exceeds 1.

**How the definition helps.** Nondimensionalizing the Boltzmann equation puts 1/Kn directly in front of the collision integral, making small-Kn Hilbert/Chapman–Enskog asymptotics and large-Kn collisionless limits transparent (our own). Bridging the transition regime 0.1 &lt; Kn &lt; 10 still demands full kinetic computation.

**Wikipedia:** [Knudsen number](https://en.wikipedia.org/wiki/Knudsen_number). It says: “The Knudsen number (Kn) is a dimensionless number defined as the ratio of the molecular mean free path length to a representative physical length scale.”

**Sources:**

- C. Cercignani, The Boltzmann Equation and Its Applications (1988)
- Y. Sone, Molecular Gas Dynamics (2007)

### Linearized acoustic wave equation collapses small fluid oscillations to one PDE

**Remember:** Linearizing isentropic Euler flow around uniform rest reduces sound propagation to ∂<sup>2p</sup>/∂t<sup>2</sup> = c<sup>2</sup> ∇<sup>2p</sup>.

*True by definition.* Rank \#1948. MSC 76Q05 (Hydro- and aero-acoustics), 35L05. arXiv physics.flu-dyn, physics.class-ph. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The linear acoustic wave equation ∂<sup>2p</sup>/∂t<sup>2</sup> = c<sup>2</sup> ∇<sup>2p</sup> (equivalently for velocity potential φ) governs infinitesimal adiabatic pressure and velocity fluctuations around a quiescent uniform fluid.

**Problem.** Small-amplitude sound waves obey exact linear superposition, propagate isotropically at constant speed c, and admit exact d’Alembert and Kirchhoff spherical-mean solutions.

**How the definition helps.** Dropping quadratic convective terms and inserting dp = c<sup>2</sup> dρ lets time-differentiating continuity eliminate velocity via linearized momentum in two lines (our own). Strong amplitudes, mean shear flows, and viscous losses still require nonlinear or convected acoustic equations.

**Wikipedia:** [Acoustic wave equation](https://en.wikipedia.org/wiki/Acoustic_wave_equation). It says: “In physics, the acoustic wave equation is a second-order partial differential equation that governs the propagation of acoustic waves through a material medium resp. a standing wavefield.”

**Sources:**

- A. D. Pierce, Acoustics: An Introduction to Its Physical Principles and Applications (2019)
- P. M. Morse and K. U. Ingard, Theoretical Acoustics (1968)

### Fick’s gradient flux turns mass balance into the parabolic diffusion PDE

**Remember:** Setting diffusive flux J = −D ∇c converts mass conservation into ∂c/∂t = D ∇<sup>2</sup> c with instant Gaussian smoothing.

*True by definition.* Rank \#1321. MSC 76R50 (Diffusion), 35K05, 82C70. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 1: early undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fick’s first law posits that diffusive mass flux is proportional to the negative concentration gradient J = −D ∇c; substituting into continuity ∂c/∂t + ∇·J = 0 yields Fick’s second law ∂c/∂t = D ∇<sup>2</sup> c.

**Problem.** Fickian diffusion obeys a strict maximum principle, dissipates concentration variance monotonically, and spreads any localized pulse into a self-similar Gaussian of width √(2Dt).

**How the definition helps.** Postulating a linear isotropic flux–gradient relation closes mass conservation directly into the linear heat operator, importing Green’s functions and similarity solutions immediately (our own). Multicomponent cross-diffusion and anomalous porous transport still require Maxwell–Stefan or fractional extensions.

**Wikipedia:** [Fick's laws of diffusion](https://en.wikipedia.org/wiki/Fick%27s_laws_of_diffusion). It says: “Fick's first law can be used to derive his second law, which in turn is identical to the diffusion equation.”

**Sources:**

- J. Crank, The Mathematics of Diffusion (1975)
- R. B. Bird, W. E. Stewart, and E. N. Lightfoot, Transport Phenomena (2007)

### Prandtl number fixes the thickness ratio of velocity and thermal layers

**Remember:** Taking Pr = ν/α (momentum over thermal diffusivity) sets thermal-to-viscous boundary-layer thickness as Pr<sup>−1/3</sup>.

*True by definition.* Rank \#2372. MSC 76R05 (Forced convection), 76D10, 80A19. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Prandtl number Pr = ν/α = c<sub>p</sub> μ/k is the dimensionless fluid-property ratio of kinematic viscosity (momentum diffusivity) to thermal diffusivity.

**Problem.** Depending purely on the fluid rather than flow geometry, Pr determines whether heat diffuses faster than momentum (Pr ≪ 1, liquid metals) or slower (Pr ≫ 1, oils), fixing laminar δ<sub>T</sub>/δ \~ Pr<sup>−1/3</sup> for Pr ≳ 1.

**How the definition helps.** Comparing the diffusive widths √(ν t) and √(α t) of vorticity and heat makes Pr the exact ratio of their diffusion rates, unifying thermal boundary layers across all fluids (our own). Evaluating the exact Pr<sup>−1/3</sup> vs. Pr<sup>−1/2</sup> exponent still matches advection velocity inside or outside the viscous layer.

**Wikipedia:** [Prandtl number](https://en.wikipedia.org/wiki/Prandtl_number). It says: “The Prandtl number (Pr) is a dimensionless number, named for the German fluid dynamicist Ludwig Prandtl. It is defined as the ratio of momentum diffusivity to thermal diffusivity.”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)
- A. Bejan, Convection Heat Transfer (2013)

### Péclet number weighs advection against diffusion

**Remember:** Rescaling advection-diffusion leaves Pe = UL/D, cleanly separating streamline transport from isotropic spreading.

*Makes the theorem clean to state or prove.* Rank \#12383. MSC 76R05 (Forced convection), 76R50, 80A19. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Péclet number Pe = UL/D is the dimensionless ratio of the advective transport rate to the diffusive transport rate for a scalar with diffusivity D in a flow of speed U and length scale L.

**Problem.** In dimensionless coordinates, the steady advection-diffusion equation reduces to u·∇c = (1/Pe)Δc, so concentration stays nearly constant along streamlines when Pe ≫ 1 and obeys Laplace's equation when Pe ≪ 1.

**How the definition helps.** Scaling length by L and velocity by U collapses all dimensional parameters into the single inverse diffusion coefficient 1/Pe (our own). Large Pe creates a singular perturbation with thin concentration boundary layers of width Pe⁻¹/² (our own).

**Wikipedia:** [Péclet number](https://en.wikipedia.org/wiki/P%C3%A9clet_number). It says: “It is defined to be the ratio of the rate of advection of a physical quantity by the flow to the rate of diffusion of the same quantity driven by an appropriate gradient.”

**Sources:**

- L. G. Leal, Advanced Transport Phenomena (2007).

### Hydraulic head combines pressure and gravity for Darcy flow

**Remember:** Adding elevation to pressure height in h = z + p/(ρg) makes hydrostatic head constant, giving zero seepage.

*True by definition.* Rank \#6026. MSC 76S05 (Flows in porous media; filtration; seepage). arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a liquid of constant density ρ under uniform gravity g, hydraulic head h = z + p/(ρg) adds elevation z and pressure height p/(ρg). Its gradient measures the combined push of pressure and gravity (our own).

**Problem.** Under Darcy’s law q = −K∇h with conductivity K &gt; 0, the flux q (volume flow per unit total cross-section) points down the head gradient. Where pressure is hydrostatic, head is constant and the flux is zero.

**How the definition helps.** Where pressure is hydrostatic, pressure height grows with depth exactly as elevation falls, so ∇h = 0 and q = 0 (our own). A law using pressure alone would wrongly predict upward flow, from the higher pressure below (our own).

**Wikipedia:** [Darcy's law](https://en.wikipedia.org/wiki/Darcy%27s_law). It says: “Note that the elevation head must be taken into account if the inlet and outlet are at different elevations.”

**Sources:** none listed.

### Stokes’s drag law fixes creeping settling speed of spheres

**Remember:** Solving axisymmetric creeping flow fixes sphere drag F = 6πμaU, immediately giving terminal settling speed U ∝ a².

*Makes the theorem clean to state or prove.* Rank \#2954. MSC 76T20 (Suspensions), 76D07. arXiv physics.flu-dyn. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Stokes's law gives the linear viscous drag force F = 6πμaU on a sphere of radius a moving at speed U through a quiescent Newtonian fluid of viscosity μ at vanishing Reynolds number.

**Problem.** Equating Stokes drag to submerged weight fixes the terminal settling velocity of dilute suspended spheres as U<sub>s</sub> = 2(ρ<sub>p</sub> − ρ)g a²/(9μ), enabling centrifugal size separation and viscometry.

**How the definition helps.** Axisymmetric Stokes streamfunctions solve the biharmonic equation in closed polynomial form, integrating surface pressure and shear stresses directly to 6πμaU (our own). The hard work is computing O(Re) Oseen inertial corrections and O(φ) Batchelor hindered-settling interactions in nondilute suspensions (our own).

**Wikipedia:** [Stokes's law](https://en.wikipedia.org/wiki/Stokes%27s_law). It says: “In fluid dynamics, Stokes's law gives the frictional force – also called drag force – exerted on spherical objects moving at very small Reynolds numbers in a viscous fluid.”

**Sources:**

- G. G. Stokes, On the effect of the internal friction of fluids on the motion of pendulums (1851)

### Hagen–Poiseuille resistance scales as inverse fourth vessel radius

**Remember:** Axisymmetric laminar pipe flow gives Q = π R⁴ ΔP/(8μL), so small arteriolar radius shifts control blood flow.

*Makes the theorem clean to state or prove.* Rank \#1965. MSC 76Z05 (Physiological flows), 76D05. arXiv physics.flu-dyn, physics.bio-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Hagen–Poiseuille law relates volumetric flow rate Q to pressure drop ΔP along a rigid circular vessel of radius R and length L in steady laminar Newtonian flow: Q = π R⁴ ΔP / (8μL).

**Problem.** Hydraulic resistance scales inversely as the fourth power of vessel radius (R<sup>−4</sup>), explaining why modest smooth-muscle constriction of arterioles or bronchial airways alters physiological flow dramatically.

**How the definition helps.** Cylindrical symmetry and constant axial pressure gradient eliminate all nonlinear Navier–Stokes convection identically, letting one integrate (1/r) d(r du/dr)/dr = const twice to a parabola (our own). The hard work is correcting for pulsatile Womersley inertia, vessel compliance, and non-Newtonian red-blood-cell rheology (our own).

**Wikipedia:** [Hagen–Poiseuille equation](https://en.wikipedia.org/wiki/Hagen%E2%80%93Poiseuille_equation). It says: “In fluid dynamics, the Hagen–Poiseuille equation, also known as the Hagen–Poiseuille law, Poiseuille law or Poiseuille equation, is a physical law that gives the pressure drop in an incompressible and Newtonian fluid in laminar flow flowing through a long cylindrical pipe of constant cross section.”

**Sources:**

- T. J. Pedley, The Fluid Mechanics of Large Blood Vessels (1980)

### Maxwell relaxation law interpolates elastic solids and viscous fluids

**Remember:** Combining spring and dashpot rates into τ + λ ∂τ/∂t = 2μD yields exponential stress decay and fast elasticity.

*Makes the theorem clean to state or prove.* Rank \#5372. MSC 76A10 (Viscoelastic fluids). arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Maxwell viscoelastic model relates stress τ and strain rate D by τ + λ (dτ/dt) = 2μ D, corresponding mechanically to an elastic spring and viscous dashpot connected in series with relaxation time λ = μ/G.

**Problem.** Under a sudden fixed strain, a Maxwell fluid's stress relaxes exponentially as exp(−t/λ), while under rapid oscillatory strain (ωλ ≫ 1) it responds elastically with modulus G.

**How the definition helps.** Putting elastic and viscous strain rates in series yields a linear first-order ODE whose Green's function is an exponential memory kernel (our own). Extending the scalar law to 3D flows without breaking frame indifference requires replacing ∂/∂t with an objective convected derivative (our own).

**Wikipedia:** [Maxwell model](https://en.wikipedia.org/wiki/Maxwell_model). It says: “In fluid mechanics, a Maxwell model is the simplest model viscoelastic material showing properties of a typical liquid. It shows viscous flow on the long timescale, but additional elastic resistance to fast deformations.”

**Sources:**

- J. C. Maxwell, On the dynamical theory of gases, Phil. Trans. R. Soc. (1867).

### Deborah number classifies solid-like versus fluid-like viscoelastic response

**Remember:** Comparing material relaxation time to observation time, De = t<sub>c</sub>/t<sub>p</sub>, separates elastic solids from flowing liquids.

*True by definition.* Rank \#6219. MSC 76A10 (Viscoelastic fluids), 86A60. arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Deborah number De = t<sub>c</sub>/t<sub>p</sub> is the dimensionless ratio of a material's intrinsic stress-relaxation time t<sub>c</sub> to the characteristic time scale t<sub>p</sub> of the deformation or observation process.

**Problem.** Any viscoelastic medium behaves like a viscous fluid when De ≪ 1 and like an elastic solid when De ≫ 1, unifying creeping solids and bouncing liquids under one timescale ratio.

**How the definition helps.** Nondimensionalizing the viscoelastic stress evolution equation by the observation time puts De directly in front of the stress time derivative, cleanly separating the viscous and elastic asymptotic limits (our own). Measuring a material's full relaxation spectrum when multiple timescales coexist requires deeper rheological characterization (our own).

**Wikipedia:** [Deborah number](https://en.wikipedia.org/wiki/Deborah_number). It says: “It quantifies the observation that given enough time even a solid-like material might flow, or a fluid-like material can act solid when it is deformed rapidly enough.”

**Sources:**

- M. Reiner, The Deborah Number, Physics Today (1964).

### Fundamental diagram closes highway conservation into shock-wave traffic PDEs

**Remember:** Specifying vehicle flux q = Q(ρ) as a concave function of density turns car conservation into a scalar hyperbolic PDE.

*Makes the theorem clean to state or prove.* Rank \#7107. MSC 76A30 (Traffic and pedestrian flow models), 35L65, 90B20. arXiv physics.soc-ph, math.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The fundamental diagram of traffic flow prescribes macroscopic road flux q = Q(ρ) = ρ V(ρ) as a concave constitutive function of vehicle density ρ, closing the 1D conservation law ∂ρ/∂t + ∂Q(ρ)/∂x = 0 (the Lighthill–Whitham–Richards model).

**Problem.** Traffic jams propagate as kinematic shock waves whose speed equals the chord slope (Q(ρ<sub>R</sub>) − Q(ρ<sub>L</sub>))/(ρ<sub>R</sub> − ρ<sub>L</sub>) on the fundamental diagram, moving backward whenever congested density exceeds capacity.

**How the definition helps.** Closing velocity as a pure function of density immediately reduces traffic dynamics to a scalar conservation law solvable by characteristics and Rankine–Hugoniot jump conditions (our own). Capturing stop-and-go phantom jams and multi-lane anticipation requires non-equilibrium second-order traffic models (our own).

**Wikipedia:** [Fundamental diagram of traffic flow](https://en.wikipedia.org/wiki/Fundamental_diagram_of_traffic_flow). It says: “The fundamental diagram of traffic flow is a diagram that gives a relation between road traffic flux (vehicles/hour) and the traffic density (vehicles/km).”

**Sources:**

- M. J. Lighthill and G. B. Whitham, On kinematic waves II: A theory of traffic flow on long crowded roads, Proc. R. Soc. A (1955).

### Bingham yield stress splits viscoplastic flow into rigid plugs and shear zones

**Remember:** Requiring \|τ\| ≤ τ<sub>0</sub> for zero strain rate turns viscoplastic flow into a convex variational inequality with plug zones.

*Makes the theorem clean to state or prove.* Rank \#8288. MSC 76A05 (Non-Newtonian fluids), 49J40, 74C10. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Bingham plastic is a viscoplastic medium that behaves as a rigid solid wherever the deviatoric stress norm stays below a yield stress τ<sub>0</sub> and flows linearly as τ = (τ<sub>0</sub>/\|D\| + 2μ) D once \|τ\| &gt; τ<sub>0</sub>.

**Problem.** Steady Bingham flow in a pipe exhibits a rigid central plug moving at uniform speed whenever the pressure gradient exceeds the yield threshold, and is governed by a unique minimizer of a convex dissipation functional.

**How the definition helps.** Because the nondifferentiable yield term τ<sub>0</sub> \|D\| is convex, Duvaut and Lions reformulated the free-boundary plug problem as a single variational inequality whose existence and uniqueness follow directly from convexity (our own). Locating the exact yield surface separating rigid and flowing regions carries the geometric work (our own).

**Wikipedia:** [Bingham plastic](https://en.wikipedia.org/wiki/Bingham_plastic). It says: “In materials science, a Bingham plastic is a viscoplastic material that behaves as a rigid body at low stresses but flows as a viscous fluid at high stress.”

**Sources:**

- G. Duvaut and J.-L. Lions, Inequalities in Mechanics and Physics (1976).

### Unit director field captures long-range orientation in nematic liquids

**Remember:** Representing rod alignment by a headless unit vector n ≡ −n reduces nematic elasticity to splay, twist, and bend.

*Makes the theorem clean to state or prove.* Rank \#8315. MSC 76A15 (Liquid crystals), 82D30. arXiv cond-mat.soft, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a uniaxial nematic liquid crystal, the director n(x, t) is a unit vector field (with n and −n identified) specifying the local preferred alignment axis of rod-like molecules.

**Problem.** Because head-to-tail symmetry identifies n with −n, any quadratic distortion energy of a nematic reduces to the Oseen–Frank energy with three bulk elastic constants (splay, twist, bend) and allows half-integer disclination defects.

**How the definition helps.** Quotienting the unit sphere S² by antipodal identification S²/{±1} = ℝP² immediately explains why π<sub>1</sub>(ℝP²) = ℤ/2 admits stable half-charge line defects and constrains invariant gradient terms (our own). Coupling director evolution to viscous flow in the Ericksen–Leslie equations brings nonlinear harmonic-map analysis into fluid dynamics (our own).

**Wikipedia:** [Liquid crystal](https://en.wikipedia.org/wiki/Liquid_crystal). It says: “Because there is no physical polarity along the director axis, n and -n are fully equivalent.”

**Sources:**

- P.-G. de Gennes and J. Prost, The Physics of Liquid Crystals (1993).

### Weissenberg number measures elastic-to-viscous stress ratios in steady shear

**Remember:** Setting Wi = λγ̇ compares polymer relaxation to shear rate, fixing normal-to-shear stress ratios directly.

*True by definition.* Rank \#9184. MSC 76A10 (Viscoelastic fluids). arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Weissenberg number Wi = λγ̇ is the product of a viscoelastic fluid's stress relaxation time λ and the characteristic shear or deformation rate γ̇.

**Problem.** In steady simple shear of Maxwell or Oldroyd-B fluids, the ratio of first normal stress difference to shear stress equals 2 Wi, and high Wi triggers purely elastic instabilities even at vanishing Reynolds number.

**How the definition helps.** Scaling the upper-convected stress law by shear rate makes Wi the sole dimensionless weight on nonlinear elastic stretching terms (our own). Controlling numerical and analytic breakdown at high Weissenberg number remains a central challenge in computational rheology (our own).

**Wikipedia:** [Weissenberg number](https://en.wikipedia.org/wiki/Weissenberg_number). It says: “For instance, in simple steady shear, the Weissenberg number, often abbreviated as Wi or We, is defined as the shear rate γ˙ times the relaxation time λ.”

**Sources:**

- R. G. Owens and T. N. Phillips, Computational Rheology (2002).

### Zero-point energy keeps liquid helium-4 fluid down to superfluid transition

**Remember:** Large quantum zero-point motion prevents helium-4 freezing at low pressure, unlocking macroscopic inviscid superflow.

*Makes the theorem clean to state or prove.* Rank \#9204. MSC 76A25 (Superfluids (classical aspects)), 82D50. arXiv cond-mat.quant-gas, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Superfluid helium-4 (helium II) is the macroscopic quantum liquid phase formed below 2.17 K where zero-point energy suppresses crystallization and Bose condensation produces frictionless irrotational superflow.

**Problem.** Below the lambda transition, helium-4 sustains persistent zero-viscosity flow through submicron pores and obeys Landau's critical velocity bound v<sub>c</sub> = min(E(p)/p) before elementary roton excitations dissipate energy.

**How the definition helps.** Treating the condensate as a coherent macroscopic phase field immediately yields irrotational velocity v<sub>s</sub> = (ℏ/m)∇θ with zero shear viscosity until flow speed exceeds Landau's excitation slope (our own). Deriving the roton minimum in the dispersion spectrum and modeling tangled quantum vortex friction require microscopic many-body physics (our own).

**Wikipedia:** [Superfluid helium-4](https://en.wikipedia.org/wiki/Superfluid_helium-4). It says: “It is this anomalously-high zero point energy that prevents all isotopes of helium from solidifying into a crystal lattice at low temperatures (until subjected to pressures some 25 times ambient), and so permits their descent into superfluid temperatures.”

**Sources:**

- R. J. Donnelly, Quantized Vortices in Helium II (1991).

### Power-law viscosity generalizes Newtonian pipe profiles to shear thinning

**Remember:** Setting shear stress τ = K \|γ̇\|<sup>n−1</sup> γ̇ replaces constant viscosity with one exponent n, yielding exact pipe profiles.

*Makes the theorem clean to state or prove.* Rank \#10102. MSC 76A05 (Non-Newtonian fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A power-law (Ostwald–de Waele) fluid is a generalized Newtonian fluid whose shear stress scales as τ = K \|γ̇\|<sup>n−1</sup> γ̇, with consistency K &gt; 0 and flow-behavior index n classifying shear-thinning (n &lt; 1), Newtonian (n = 1), and shear-thickening (n &gt; 1) response.

**Problem.** Steady laminar flow of a power-law fluid in a circular pipe integrates explicitly to a radial power-law velocity profile whose flatness increases continuously as n decreases.

**How the definition helps.** Keeping the stress purely algebraic in the local shear rate lets radial momentum balance integrate directly once and invert via a fractional power (our own). At zero shear rate, the apparent viscosity diverges or vanishes for n ≠ 1, requiring p-Laplacian regularity analysis (our own).

**Wikipedia:** [Power-law fluid](https://en.wikipedia.org/wiki/Power-law_fluid). It says: “As a Newtonian fluid in a circular pipe has a quadratic velocity profile, a power-law fluid will result in a power-law velocity profile.”

**Sources:**

- R. B. Bird, R. C. Armstrong, and O. Hassager, Dynamics of Polymeric Liquids, Vol. 1 (1987).

### First normal stress difference explains elastic rod climbing

**Remember:** Defining N<sub>1</sub> = τ<sub>xx</sub> − τ<sub>yy</sub> isolates hoop tension along curved streamlines, making rod climbing immediate.

*Makes the theorem clean to state or prove.* Rank \#10895. MSC 76A05 (Non-Newtonian fluids), 76A10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In simple shear flow with flow direction x and velocity-gradient direction y, the first normal stress difference is N<sub>1</sub> = τ<sub>xx</sub> − τ<sub>yy</sub>, which vanishes identically for Newtonian fluids but is positive for elastic polymer liquids.

**Problem.** When a rotating rod stirs a viscoelastic liquid with positive N<sub>1</sub>, tensile hoop stresses along circular streamlines pull fluid inward and upward around the rod instead of flinging it outward.

**How the definition helps.** Because pressure is isotropic, subtracting diagonal stress components eliminates arbitrary hydrostatic pressure and isolates the exact inward radial force N<sub>1</sub>/r in cylindrical momentum balance (our own). Computing N<sub>1</sub> from molecular chain statistics or measuring free-surface height profiles carries the constitutive work (our own).

**Wikipedia:** [Weissenberg effect](https://en.wikipedia.org/wiki/Weissenberg_effect). It says: “Instead of being thrown outward, the solution is drawn towards the rod and rises up around it. This is a direct consequence of the normal stress that acts like a hoop stress around the rod.”

**Sources:**

- R. B. Bird, R. C. Armstrong, and O. Hassager, Dynamics of Polymeric Liquids, Vol. 1 (1987).

### Herschel–Bulkley law unifies yield stress with power-law shear rheology

**Remember:** Combining yield stress τ<sub>0</sub> with power-law τ = τ<sub>0</sub> + kγ̇<sup>n</sup> unifies Newtonian, Bingham, and shear-thinning slurries.

*Makes the theorem clean to state or prove.* Rank \#11539. MSC 76A05 (Non-Newtonian fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Herschel–Bulkley fluid is a three-parameter generalized non-Newtonian constitutive model satisfying \|τ\| = τ<sub>0</sub> + k \|γ̇\|<sup>n</sup> above the yield stress τ<sub>0</sub> and zero shear rate below it.

**Problem.** All steady viscometric duct and Couette flows of yield-stress slurries and paints integrate into one parametric family reducing to Newtonian (τ<sub>0</sub> = 0, n = 1), power-law (τ<sub>0</sub> = 0), and Bingham (n = 1) fluids.

**How the definition helps.** Adding a yield threshold directly onto a power-law viscosity preserves convexity of the dissipation potential while capturing post-yield shear thinning or thickening (our own). Computing moving yield-surface shapes in multidimensional ducts requires regularized Papanastasiou or augmented-Lagrangian solvers (our own).

**Wikipedia:** [Herschel–Bulkley fluid](https://en.wikipedia.org/wiki/Herschel%E2%80%93Bulkley_fluid). It says: “Three parameters characterize this relationship: the consistency k, the flow index n, and the yield shear stress τ0.”

**Sources:**

- W. H. Herschel and R. Bulkley, Konsistenzmessungen von Gummi-Benzollösungen, Kolloid-Z. (1926).

### Shallow-water depth averaging reduces long waves to a 2D hyperbolic PDE

**Remember:** Hydrostatic pressure p = ρg(η − z) eliminates vertical structure, turning long-wave water flow into a 2D hyperbolic system.

*Makes the theorem clean to state or prove.* Rank \#2105. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction), 35L65, 35Q35. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The shallow-water (Saint-Venant) equations are the depth-averaged mass and horizontal momentum equations obtained when wavelength greatly exceeds fluid depth so vertical acceleration is negligible and pressure is hydrostatic.

**Problem.** Tsunamis, tides, and river bores obey a strictly hyperbolic system with characteristic wave speeds u ± √(gh), analogous to 2D isentropic gas dynamics with adiabatic index γ = 2.

**How the definition helps.** Replacing vertical momentum by hydrostatics makes horizontal pressure gradients independent of depth, allowing exact vertical integration to eliminate the vertical coordinate entirely (our own). Resolving breaking bores and retaining weak dispersion requires jump conditions or Boussinesq corrections (our own).

**Wikipedia:** [Shallow water equations](https://en.wikipedia.org/wiki/Shallow_water_equations). It says: “Vertically integrating allows the vertical velocity to be removed from the equations. The shallow-water equations are thus derived.”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves (1974).

### Helmholtz's theorems freeze inviscid vortex tubes into material fluid

**Remember:** Zero divergence of ω = ∇×u keeps vortex tube strength constant along its length, and Euler transport freezes it in.

*True by definition.* Rank \#2121. MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A vortex tube is the bundle of integral curves (vortex lines) of the vorticity field ω = ∇×u passing through a closed loop, with strength defined as the vorticity flux ∫ ω·n dS across any cross-section.

**Problem.** In barotropic inviscid flow under conservative forces, vortex tubes cannot terminate inside the fluid, move as material fluid filaments, and keep constant strength for all time.

**How the definition helps.** Applying the divergence theorem to ∇·ω = 0 immediately forces equal flux through every cross-section of a tube, while Kelvin's circulation theorem on a material loop encircling the tube freezes its strength in time (our own). Once viscosity enters, vortex lines diffuse and reconnect, breaking topological freezing (our own).

**Wikipedia:** [Helmholtz's theorems](https://en.wikipedia.org/wiki/Helmholtz%27s_theorems). It says: “Fluid elements lying on a vortex line at some instant continue to lie on that vortex line. More simply, vortex lines move with the fluid. Also vortex lines and tubes must appear as a closed loop, extend to infinity or start/end at solid boundaries.”

**Sources:**

- H. von Helmholtz, Über Integrale der hydrodynamischen Gleichungen, welche den Wirbelbewegungen entsprechen, J. Reine Angew. Math. (1858).

### Solenoidal vorticity reduces 2D Euler flow to scalar advection

**Remember:** Defining ω = ∇×u kills pressure via curl(∇p) = 0 and in 2D conserves scalar vorticity along particle paths.

*Makes the theorem clean to state or prove.* Rank \#2532. MSC 76B03 (Existence, uniqueness, and regularity theory for incompressible inviscid fluids), 76B47. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The vorticity ω = ∇×u is the curl of the velocity field, automatically divergence-free (∇·ω = 0) and reducing in planar two-dimensional flows to a single scalar perpendicular to the flow plane.

**Problem.** Smooth two-dimensional incompressible Euler solutions conserve every L<sup>p</sup> norm of scalar vorticity along particle trajectories, preventing finite-time blow-up and yielding Yudovich global uniqueness for bounded vorticity.

**How the definition helps.** Because the vortex-stretching term (ω·∇)u vanishes identically in 2D, taking the curl of Euler's equation produces pure transport Dω/Dt = 0 whose maximum norm never grows (our own). Reconstructing velocity regularity from L<sup>∞</sup> vorticity via Biot–Savart log-Lipschitz estimates carries the analytic proof of global uniqueness (our own).

**Wikipedia:** [Vorticity](https://en.wikipedia.org/wiki/Vorticity). It says: “In a two-dimensional flow, ω is always perpendicular to the plane of the flow, and can therefore be considered a scalar field.”

**Sources:**

- A. J. Majda and A. L. Bertozzi, Vorticity and Incompressible Flow (2002).

### Airy linear wave theory derives the surface gravity-wave dispersion law

**Remember:** Linearizing free-surface boundary conditions at z = 0 diagonalizes water waves into ω² = gk tanh(kh).

*Makes the theorem clean to state or prove.* Rank \#3162. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Airy wave theory linearizes the incompressible irrotational free-surface Euler equations for small wave steepness around a flat equilibrium surface of uniform depth h.

**Problem.** Sinusoidal gravity waves of wavenumber k obey the exact dispersion relation ω² = gk tanh(kh), which smoothly bridges nondispersive shallow-water speed √(gh) and dispersive deep-water speed √(g/k).

**How the definition helps.** Flattening the moving free boundary onto z = 0 turns Laplace's equation into a separable eigenvalue problem whose vertical hyperbolic-cosine profile immediately yields ω² = gk tanh(kh) (our own). Capturing wave steepening, breaking, and resonant wave–wave interactions requires nonlinear Stokes or Zakharov expansions (our own).

**Wikipedia:** [Airy wave theory](https://en.wikipedia.org/wiki/Airy_wave_theory). It says: “In fluid dynamics, Airy wave theory (often referred to as linear wave theory) gives a linearised description of the propagation of gravity waves on the surface of a homogeneous fluid layer.”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves (1974).

### Single-valued potentials exclude circulating vortices

**Remember:** A global potential φ with u = ∇φ returns to its value around every loop, forcing zero circulation.

*Rules out counterexamples.* Rank \#4438. MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A velocity potential is a scalar function whose gradient is the fluid velocity. It is single-valued if it is one function on the whole fluid region. The circulation around a closed loop is the line integral of velocity around it.

**Problem.** Every closed loop in a flow with a single-valued velocity potential has zero circulation. Zero curl alone does not give this conclusion on an annulus.

**How the definition helps.** The circulation is the change of the potential around the loop, and a single-valued potential returns to its starting value, so the circulation is zero (our own). Counterclockwise circular velocity 1/r on a planar annulus, with r the distance to the center, has zero curl but circulation 2π on centered circles (our own). So zero curl alone does not give a single-valued potential there.

**Wikipedia:** [Vortex](https://en.wikipedia.org/wiki/Vortex). It says: “For an irrotational vortex, the circulation is zero along any closed contour that does not enclose the vortex axis”

**Sources:** none listed.

### Kelvin wake stationary-phase envelope locks ship wakes inside 19.47°

**Remember:** Applying stationary phase to deep-water dispersion ω = √(gk) bounds every steady ship wake to half-angle arcsin(1/3).

*Makes the theorem clean to state or prove.* Rank \#4461. MSC 76B20 (Ship waves), 76B15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Kelvin wake pattern is the steady V-shaped wave envelope generated by a moving source on deep water, formed by the caustic of transverse and divergent gravity waves satisfying the steady phase condition ω(k) = k·U.

**Problem.** Regardless of ship speed or size (at moderate Froude numbers), the outer cusp of a deep-water ship wake always lies at the universal half-angle arcsin(1/3) ≈ 19.47° behind the vessel's track.

**How the definition helps.** Because deep-water group velocity equals exactly half the phase velocity, maximizing the angle of stationary-phase rays reduces to maximizing sin θ cos θ / (1 + sin²θ), giving 1/3 identically (our own). In finite depth or very high Froude numbers, shallow-water dispersion and hull-length interference narrow the apparent wake angle (our own).

**Wikipedia:** [Kelvin wake pattern](https://en.wikipedia.org/wiki/Kelvin_wake_pattern). It says: “For sufficiently slow motion, each wake line is offset from the path of the wake source by around arcsin(1/3) = 19.47° and is made up of feathery wavelets angled at roughly 53° to the path.”

**Sources:**

- J. Lighthill, Waves in Fluids (1978).

### Biot–Savart inversion recovers velocity from vorticity

**Remember:** Convolving vorticity with the Biot–Savart kernel builds a divergence-free velocity, closing the vorticity PDE.

*True by definition.* Rank \#5395. MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a rapidly decaying vorticity field ω = ∇ × u in ℝ³, the Biot–Savart law defines the induced velocity u(x) = (1/4π) ∫ ω(y) × (x − y)/\|x − y\|³ dy, superposing the circular flow of every vortex element.

**Problem.** Every smooth, rapidly decaying divergence-free velocity field on ℝ³ is uniquely recovered from its vorticity by the Biot–Savart integral, eliminating pressure from the incompressible Euler equations.

**How the definition helps.** Writing u = ∇ × A with ΔA = −ω automatically makes ∇·u = 0, and convolving −ω with the Newtonian Green's function 1/(4π\|x\|) gives the Biot–Savart kernel after taking the curl (our own). The hard analytic work is bounding this singular integral in Hölder or Sobolev spaces (our own).

**Wikipedia:** [Biot–Savart law](https://en.wikipedia.org/wiki/Biot%E2%80%93Savart_law). It says: “In electromagnetism the B lines form solenoidal rings around the source electric current, whereas in aerodynamics, the air currents (velocity) form solenoidal rings around the source vortex axis.”

**Sources:**

- A. J. Majda and A. L. Bertozzi, Vorticity and Incompressible Flow (2002).

### Magnus spin circulation controls side lift on rotating cylinders and balls

**Remember:** Imposing body spin generates circulation Γ around a cylinder, yielding controllable transverse lift L = ρUΓ.

*True by definition.* Rank \#5412. MSC 76B75 (Flow control and optimization for incompressible inviscid fluids), 76B10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Magnus effect is the transverse aerodynamic lift force generated on a spinning cylinder or sphere translating through a fluid, produced by the circulation Γ induced around the body by its surface rotation.

**Problem.** Superposing a point vortex of strength Γ onto potential flow past a cylinder immediately breaks top–bottom Bernoulli pressure symmetry and yields a controllable side force proportional to spin rate, powering Flettner rotor ships.

**How the definition helps.** Using surface rotation as an active circulation actuator lets Kutta–Joukowski lift scale directly with angular velocity without changing body geometry (our own). Predicting the actual circulation ratio and inverse Magnus effect at transitional Reynolds numbers requires boundary-layer separation physics (our own).

**Wikipedia:** [Magnus effect](https://en.wikipedia.org/wiki/Magnus_effect). It says: “The strength and direction of the Magnus force is dependent on the speed and direction of the rotation of the object. The force on a rotating cylinder is an example of Kutta–Joukowski lift.”

**Sources:**

- L. Prandtl, Applications of the Magnus effect to wind propulsion of ships, Naturwissenschaften (1925).

### Hydraulic jumps conserve momentum flux across abrupt depth shocks

**Remember:** Balancing depth-integrated momentum flux ρhu² + ½ρgh² across a jump fixes downstream depth h<sub>2</sub> from Fr<sub>1</sub> alone.

*Makes the theorem clean to state or prove.* Rank \#6237. MSC 76B07 (Free-surface potential flows for incompressible inviscid fluids), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A hydraulic jump is a stationary or moving shock discontinuity in open-channel depth where supercritical flow (Fr<sub>1</sub> &gt; 1) transitions abruptly to subcritical flow (Fr<sub>2</sub> &lt; 1) with turbulent energy dissipation.

**Problem.** Even though mechanical energy is lost inside the turbulent roller, conserving mass and momentum flux across the jump fixes the exact Bélanger conjugate depth ratio h<sub>2</sub>/h<sub>1</sub> = ½(√(1 + 8 Fr<sub>1</sub>²) − 1).

**How the definition helps.** Writing the shallow-water momentum balance in conservation form lets the jump integral bypass all messy interior turbulence and solve algebraically for h<sub>2</sub> (our own). The entropy condition that energy must dissipate (not be created) selects only jumps from Fr<sub>1</sub> &gt; 1 to Fr<sub>2</sub> &lt; 1 (our own).

**Wikipedia:** [Hydraulic jump](https://en.wikipedia.org/wiki/Hydraulic_jump). It says: “A hydraulic jump can form only when the upstream flow moves faster than shallow-water waves, so that small disturbances to the flow cannot travel upstream.”

**Sources:**

- J. Lighthill, Waves in Fluids (1978).

### Stratified dispersion makes internal-wave energy flow perpendicular to crests

**Remember:** With dispersion ω = N cos θ depending only on wave angle, group velocity ∇<sub>k</sub> ω is strictly orthogonal to k.

*Makes the theorem clean to state or prove.* Rank \#6259. MSC 76B55 (Internal waves for incompressible inviscid fluids), 76B70. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Internal gravity waves are buoyancy oscillations inside a continuously density-stratified fluid with Brunt–Väisälä frequency N, obeying the anisotropic dispersion law ω = N \|k<sub>h</sub>\|/\|k\| = N cos θ.

**Problem.** Because frequency depends only on wavevector direction θ and not magnitude \|k\|, internal-wave energy packets propagate along wave beams strictly perpendicular to the phase-velocity vector.

**How the definition helps.** By Euler's homogeneous-function theorem, a degree-zero dispersion relation ω(k) automatically satisfies k·∇<sub>k</sub> ω = 0, making group velocity orthogonal to wavevector k in one line (our own). Computing wave reflection from sloping ocean topography and nonlinear wave breaking carries the deeper geophysical analysis (our own).

**Wikipedia:** [Internal wave](https://en.wikipedia.org/wiki/Internal_wave). It says: “If the density changes continuously, the waves can propagate vertically as well as horizontally through the fluid.”

**Sources:**

- J. Lighthill, Waves in Fluids (1978).

### Capillary length separates gravity waves from surface-tension ripples

**Remember:** Equating hydrostatic pressure ρgℓ to Laplace tension γ/ℓ defines ℓ<sub>c</sub> = √(γ/ρg), setting the minimum wave speed scale.

*True by definition.* Rank \#7125. MSC 76B45 (Capillarity (surface tension) for incompressible inviscid fluids), 76B15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The capillary length ℓ<sub>c</sub> = √(γ/(ρg)) is the characteristic length scale at which Laplace surface-tension pressure balances gravitational hydrostatic pressure across a curved fluid interface.

**Problem.** Menisci decay exponentially over length ℓ<sub>c</sub>, droplets smaller than ℓ<sub>c</sub> stay spherical, and gravity–capillary water waves achieve their universal minimum phase speed precisely at wavelength 2π ℓ<sub>c</sub>.

**How the definition helps.** Balancing the two restoring terms gk and (γ/ρ)k³ in the surface-wave dispersion relation yields k<sub>min</sub> = 1/ℓ<sub>c</sub> in one line of algebra (our own). Computing exact nonlinear meniscus shapes near curved walls or moving contact lines still requires solving the nonlinear Young–Laplace ODE (our own).

**Wikipedia:** [Capillary length](https://en.wikipedia.org/wiki/Capillary_length). It says: “The capillary length or capillary constant is a length scaling factor that relates gravity and surface tension. It is a fundamental physical property that governs the behavior of menisci, and is found when body forces (gravity) and surface forces (Laplace pressure) are in equilibrium.”

**Sources:**

- P.-G. de Gennes, F. Brochard-Wyart, and D. Quéré, Capillarity and Wetting Phenomena (2004).

### Stokes drift separates Lagrangian parcel transport from Eulerian mean

**Remember:** Subtracting Eulerian average from Lagrangian parcel velocity exposes net O(a²k²) mass transport by periodic waves.

*True by definition.* Rank \#8338. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction), 76B07. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Stokes drift velocity is the difference between the time-averaged Lagrangian velocity of a fluid parcel and the time-averaged Eulerian velocity at a fixed point over one wave period.

**Problem.** Even in an irrotational periodic surface wave whose Eulerian mean velocity vanishes identically, fluid parcels execute open loops with a net forward drift proportional to wave amplitude squared.

**How the definition helps.** Taylor-expanding u(x<sub>0</sub> + ξ(t), t) along the parcel displacement ξ reveals the second-order correlation ⟨(ξ·∇)u⟩ that stays positive because parcels move faster forward at wave crests than backward in troughs (our own). Extending the drift calculation to sheared currents and rotational Langmuir circulations introduces Craik–Leibovich vortex forces (our own).

**Wikipedia:** [Stokes drift](https://en.wikipedia.org/wiki/Stokes_drift). It says: “More generally, the Stokes drift velocity is the difference between the average Lagrangian flow velocity of a fluid parcel, and the average Eulerian flow velocity of the fluid at a fixed position.”

**Sources:**

- G. G. Stokes, On the theory of oscillatory waves, Trans. Camb. Phil. Soc. (1847).

### Finite trailing-edge speed fixes airfoil circulation

**Remember:** Demanding finite speed at a sharp trailing cusp cancels the map-derivative zero, fixing a unique circulation.

*Rules out counterexamples.* Rank \#9226. MSC 76B10 (Jets and cavities, cavitation, free-streamline theory, water-entry problems, airfoil and hydrofoil theory, sloshing), 76G25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Circulation is the integral of tangential velocity around a wing section. The Kutta condition picks the circulation that keeps the flow speed finite at the section’s sharp rear tip.

**Problem.** A Joukowski airfoil is the image of a circle under the Joukowski map z ↦ z + 1/z, with one rear cusp. For steady incompressible irrotational flow past it with fixed velocity at infinity, exactly one circulation satisfies the Kutta condition.

**How the definition helps.** Airfoil velocity is circle velocity divided by the map derivative, which has a simple zero at the circle point sent to the cusp (our own). So finite speed forces the circle velocity to vanish there. That velocity depends linearly on circulation with nonzero slope, so exactly one circulation works.

**Wikipedia:** [Kutta condition](https://en.wikipedia.org/wiki/Kutta_condition). It says: “Mathematically, the Kutta condition enforces a specific choice among the infinite allowed values of circulation.”

**Sources:** none listed.

### Capillary dispersion makes short ripples outrun long waves with c<sub>g</sub> = 3c/2

**Remember:** Surface-tension curvature gives ω² = (γ/ρ)k³, reversing gravity dispersion so ripples appear ahead of moving obstacles.

*True by definition.* Rank \#9249. MSC 76B45 (Capillarity (surface tension) for incompressible inviscid fluids), 76B15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A capillary wave is a short-wavelength surface wave whose restoring force is dominated by surface tension γ rather than gravity, obeying the anomalous dispersion relation ω² = (γ/ρ)k³.

**Problem.** Because capillary group velocity c<sub>g</sub> = (3/2) c exceeds phase velocity, capillary ripples race ahead of a moving obstacle (such as a fishing line or insect leg), opposite to trailing gravity wakes.

**How the definition helps.** Replacing hydrostatic pressure ρgη by Laplace curvature pressure −γ η<sub>xx</sub> turns linear free-surface dispersion from k to k³, flipping d(ω/k)/dk positive in one line (our own). Nonlinear Crapper exact solutions show sharp downward troughs rather than sharp Stokes crests (our own).

**Wikipedia:** [Capillary wave](https://en.wikipedia.org/wiki/Capillary_wave). It says: “A capillary wave is a wave traveling along the phase boundary of a fluid, whose dynamics and phase velocity are dominated by the effects of surface tension.”

**Sources:**

- J. Lighthill, Waves in Fluids (1978).

### Young–Laplace pressure balances tension against curvature

**Remember:** Setting capillary jump Δp = −2γH equates static equilibrium interfaces to constant-mean-curvature surfaces.

*True by definition.* Rank \#10122. MSC 76B45 (Capillarity (surface tension) for incompressible inviscid fluids). arXiv physics.flu-dyn, math.DG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Across a smooth interface between two static immiscible fluids with surface tension γ, the Young–Laplace law defines the capillary pressure jump as Δp = −2γH = −γ(1/R₁ + 1/R₂), where H is the mean curvature.

**Problem.** Without gravity, a free fluid droplet of fixed volume is in static mechanical equilibrium if and only if its surface has constant mean curvature, making a sphere the unique closed embedded equilibrium.

**How the definition helps.** Varying surface energy γ·Area minus pressure-volume work p·Vol sets the first variation of area proportional to volume variation, which equals 2H (our own). With uniform interior and exterior pressures, Δp is constant so H is constant, and Alexandrov's theorem forces a sphere (our own).

**Wikipedia:** [Young–Laplace equation](https://en.wikipedia.org/wiki/Young%E2%80%93Laplace_equation). It says: “It is a statement of normal stress balance for static fluids meeting at an interface, where the interface is treated as a surface (zero thickness): Δp = −γ∇·n̂ = −2γHf = −γ(1/R1 + 1/R2)”

**Sources:**

- R. Finn, Equilibrium Capillary Surfaces (1986).

### Vapor-pressure cavitation threshold triggers free-streamline cavity formation

**Remember:** When Bernoulli pressure drops below vapor pressure p<sub>v</sub>, liquid ruptures into constant-pressure vapor cavities.

*Rules out counterexamples.* Rank \#10147. MSC 76B10 (Jets and cavities, cavitation, free-streamline theory, water-entry problems, airfoil and hydrofoil theory, sloshing). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Cavitation is the nucleation of vapor-filled cavities inside a liquid whenever local static pressure falls below vapor pressure p<sub>v</sub>, governed by the dimensionless cavitation number σ = (p<sub>∞</sub> − p<sub>v</sub>)/(½ρU²).

**Problem.** High-speed hydrofoils and propellers develop steady constant-pressure free-streamline cavities once σ drops below the minimum suction coefficient −C<sub>p,min</sub>, and downstream collapse generates erosive shock waves.

**How the definition helps.** Imposing p = p<sub>v</sub> along the detached cavity wall converts unphysical negative Bernoulli pressures into a well-posed Helmholtz–Kirchhoff free-streamline boundary-value problem (our own). Predicting violent asymmetric microjet collapse near solid walls requires coupled compressible bubble dynamics (our own).

**Wikipedia:** [Cavitation](https://en.wikipedia.org/wiki/Cavitation). It says: “Cavitation in fluid mechanics and engineering normally is the phenomenon in which the static pressure of a liquid reduces to below the liquid's vapor pressure, leading to the formation of small vapor-filled cavities in the liquid.”

**Sources:**

- C. E. Brennen, Cavitation and Bubble Dynamics (1995).

### Wave-making resistance ties ship drag humps to radiated wake energy

**Remember:** Equating work done by ship drag to energy radiated in its Kelvin wake fixes hull-speed resistance peaks near Fr ≈ 0.4.

*Makes the theorem clean to state or prove.* Rank \#10913. MSC 76B20 (Ship waves), 76B07. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Wave-making resistance is the inviscid drag force exerted on a surface vessel equal to the rate at which kinetic and potential energy is continuously radiated away into its trailing gravity-wave wake.

**Problem.** Constructive and destructive interference between bow and stern wave systems creates sharp drag humps and hollows controlled by hull Froude number, explaining the steep hull-speed barrier near Fr = U/√(gL) ≈ 0.4 and how bulbous bows cancel bow waves.

**How the definition helps.** By Michell's thin-ship energy integral, radiated wave power is a nonnegative Fourier quadratic form of hull slope, directly yielding wave drag without integrating pressure over the moving waterline (our own). Accounting for finite beam, sinkage, trim, and breaking bow waves requires nonlinear free-surface solvers (our own).

**Wikipedia:** [Wave-making resistance](https://en.wikipedia.org/wiki/Wave-making_resistance). It says: “For example, the hull of a moving watercraft creates waves (a wake) which carry energy away and resist the motion of the watercraft.”

**Sources:**

- J. N. Newman, Marine Hydrodynamics (1977).

### Buoyancy frequency classifies internal waves and overturning

**Remember:** Defining N² = −(g/ρ₀)dρ₀/dz splits stratification cleanly: N² &gt; 0 gives internal oscillations, N² &lt; 0 overturns.

*Makes the theorem clean to state or prove.* Rank \#12468. MSC 76B70 (Stratification effects in inviscid fluids), 76B55. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a resting Boussinesq fluid with background density profile ρ₀(z), the squared Brunt–Väisälä (buoyancy) frequency is N² = −(g/ρ₀) dρ₀/dz, where g is gravity and z points upward.

**Problem.** A vertically displaced fluid parcel oscillates stably at angular frequency N when N² &gt; 0, supports oblique internal gravity waves with frequency ω = N cos θ ≤ N, and grows exponentially unstable whenever N² &lt; 0.

**How the definition helps.** Displacing a parcel vertically by ζ changes ambient density by ζ dρ₀/dz, creating restoring acceleration d²ζ/dt² + N²ζ = 0 directly (our own). The sign of N² immediately determines harmonic oscillation versus exponential convective overturning (our own).

**Wikipedia:** [Brunt–Väisälä frequency](https://en.wikipedia.org/wiki/Brunt%E2%80%93V%C3%A4is%C3%A4l%C3%A4_frequency). It says: “More precisely it is the frequency at which a vertically displaced parcel will oscillate within a statically stable environment.”

**Sources:**

- A. E. Gill, Atmosphere-Ocean Dynamics (1982).

### Boundary-layer scaling makes viscous wall flow parabolic

**Remember:** Stretching wall distance by Re¹/² drops x-diffusion and fixes pressure across the layer, giving parabolic PDEs.

*Makes the theorem clean to state or prove.* Rank \#2135. MSC 76D10 (Boundary-layer theory, separation and reattachment, higher-order effects). arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Prandtl's boundary layer is the thin near-wall region of thickness δ \~ L Re⁻¹/² where normal coordinate Y = y Re¹/² and normal velocity V = v Re¹/² are rescaled so viscous shear matches inertia.

**Problem.** At high Reynolds number before separation, the steady elliptic Navier–Stokes system reduces inside the boundary layer to Prandtl's parabolic equation with pressure fixed by the outer inviscid flow.

**How the definition helps.** Rescaling y by Re⁻¹/² makes ∂²u/∂x² smaller than ∂²u/∂y² by a factor of 1/Re and shrinks the wall-normal momentum balance to ∂p/∂Y = 0 (our own). Pressure then passes straight from the outer Euler flow, allowing downstream marching (our own).

**Wikipedia:** [Blasius boundary layer](https://en.wikipedia.org/wiki/Blasius_boundary_layer). It says: “Using scaling arguments, Ludwig Prandtl argued that about half of the terms in the Navier-Stokes equations are negligible in boundary layer flows (except in a small region near the leading edge of the plate).”

**Sources:**

- L. Prandtl, Über Flüssigkeitsbewegung bei sehr kleiner Reibung (1904).

### Vorticity transport equation eliminates pressure from Navier–Stokes

**Remember:** Taking the curl of Navier–Stokes annihilates ∇p identically, yielding Dω/Dt = (ω·∇)u + νΔω.

*True by definition.* Rank \#2558. MSC 76D05 (Navier-Stokes equations for incompressible viscous fluids), 76B47. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The incompressible vorticity transport equation is Dω/Dt = (ω·∇)u + νΔω, obtained by taking the curl of the Navier–Stokes momentum equation for constant density and conservative body forces.

**Problem.** Pressure disappears completely from the evolution, showing that vorticity in viscous flow can only be advected, stretched in 3D, or diffused by viscosity—and in 2D obeys pure advection–diffusion Dω/Dt = νΔω.

**How the definition helps.** Because curl(∇p) = 0 identically, switching dependent variable from velocity to vorticity factors out the nonlocal pressure constraint in one vector identity (our own). Translating physical no-slip wall boundary conditions into boundary values for vorticity remains a subtle point in both analysis and numerics (our own).

**Wikipedia:** [Vorticity equation](https://en.wikipedia.org/wiki/Vorticity_equation). It says: “In the case of incompressible flow (i.e., low Mach number) and isotropic fluids, with conservative body forces, the equation simplifies to the vorticity transport equation: Dω/Dt=(ω·∇)u+ν∇²ω”

**Sources:**

- A. J. Majda and A. L. Bertozzi, Vorticity and Incompressible Flow (2002).

### Kármán vortex street organizes periodic bluff-body wake shedding

**Remember:** Staggering counter-rotating wake vortices at spacing ratio h/a ≈ 0.281 makes the street linearly stable and fixes wake drag.

*Makes the theorem clean to state or prove.* Rank \#3794. MSC 76D25 (Wakes and jets), 76D17. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Kármán vortex street is the repeating staggered double row of alternating counter-rotating vortices shed into the wake behind a bluff body once Reynolds number exceeds the primary Hopf bifurcation threshold.

**Problem.** Von Kármán proved that two parallel staggered rows of point vortices are linearly stable only at the unique aspect ratio sinh(πh/a) = 1 (h/a ≈ 0.281), directly linking bluff-body drag and oscillating lift to shed vortex strength and spacing.

**How the definition helps.** Idealizing the separated viscous wake as a staggered array of point vortices reduces complex bluff-body unsteady flow to a discrete stability and momentum-balance calculation (our own). Capturing viscous core diffusion and 3D wake modes beyond Re ≈ 190 requires solving the full unsteady Navier–Stokes equations (our own).

**Wikipedia:** [Kármán vortex street](https://en.wikipedia.org/wiki/K%C3%A1rm%C3%A1n_vortex_street). It says: “In fluid dynamics, a Kármán vortex street (or a von Kármán vortex street) is a repeating pattern of swirling vortices, caused by a process known as vortex shedding, which is responsible for the unsteady separation of flow of a fluid around blunt bodies.”

**Sources:**

- T. von Kármán, Über den Mechanismus des Widerstandes, den ein bewegter Körper in einer Flüssigkeit erfährt, Nachr. Ges. Wiss. Göttingen (1911).

### Creeping Stokes flow retraces reversed motion

**Remember:** Dropping inertia leaves linear time-free Stokes equations, so reversing boundary motion reverses every path.

*Rules out counterexamples.* Rank \#4486. MSC 76D07 (Stokes and related (Oseen, etc.) flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Creeping (Stokes) flow is incompressible Newtonian flow with inertia neglected: ∇·u = 0 and −∇p + μΔu + f = 0 at each instant. Here u is velocity, p pressure, μ constant viscosity and f body force per unit volume.

**Problem.** Consider smooth Stokes flow, steady at each instant, in a bounded vessel with prescribed velocity on the whole boundary and no body force. Reversing the complete boundary motion in time makes fluid particles retrace their paths.

**How the definition helps.** The Stokes equations are linear with no time derivative, so each instant’s flow depends only on that instant’s boundary motion. Reversing the boundary velocity therefore turns the unique Stokes solution u into −u, so particles run backward along the same paths (our own). This uses uniqueness for the Stokes boundary-value problem and for particle paths. With inertia it fails: a decaying periodic shear mode under unforced Navier–Stokes flow would have to grow when replayed backward (our own).

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “a time-reversed Stokes flow solves the same equations as the original Stokes flow.”

**Sources:** none listed.

### Adverse pressure gradients reverse wall shear to trigger flow separation

**Remember:** Evaluating Prandtl's PDE at the wall gives μ u<sub>yy</sub>\|<sub>0</sub> = dp/dx, so dp/dx &gt; 0 forces an inflection and shear reversal.

*Rules out counterexamples.* Rank \#4504. MSC 76D10 (Boundary-layer theory, separation and reattachment, higher-order effects). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Boundary-layer flow separation is the detachment of near-wall fluid from a solid surface into a recirculating wake, marked in steady 2D flow by vanishing wall shear stress ∂u/∂y\|<sub>y=0</sub> = 0.

**Problem.** A steady attached boundary layer can separate only in an adverse pressure gradient (dp/dx &gt; 0), explaining why bluff bodies suffer huge pressure drag while streamlined shapes delay stall.

**How the definition helps.** Setting u = v = 0 at the wall in Prandtl's equation yields μ ∂²u/∂y²\|<sub>0</sub> = dp/dx directly: positive dp/dx makes the profile concave-up at the wall, forcing an inflection point and eventual reversal of wall slope (our own). Predicting the exact separation point in unsteady or 3D flows requires Lagrangian or Moore–Rott–Sears criteria (our own).

**Wikipedia:** [Flow separation](https://en.wikipedia.org/wiki/Flow_separation). It says: “The boundary layer separates when it has travelled far enough in an adverse pressure gradient that the speed of the boundary layer relative to the surface has stopped and reversed direction.”

**Sources:**

- L. Prandtl, Über Flüssigkeitsbewegung bei sehr kleiner Reibung, Verh. III Int. Math.-Kongr. (1904).

### Marangoni surface-tension gradients drive tangential viscous flow

**Remember:** Balancing tangential shear stress μ ∂u/∂n = ∇<sub>s</sub> γ turns temperature or surfactant gradients directly into fluid motion.

*True by definition.* Rank \#6288. MSC 76D45 (Capillarity (surface tension) for incompressible viscous fluids), 76A20. arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Marangoni effect is fluid motion along a liquid interface driven by tangential surface-tension gradients ∇<sub>s</sub> γ induced by variations in temperature or surfactant concentration.

**Problem.** Even in zero gravity or flat interfaces, any spatial variation of surface tension forces a nonzero tangential viscous stress jump μ ∂u/∂n = ∇<sub>s</sub> γ, producing wine tears, droplet propulsion, and surfactant spreading.

**How the definition helps.** Including the tangential gradient of surface tension in the interfacial stress boundary condition immediately converts scalar chemical or thermal inhomogeneity into a momentum source (our own). Coupling surface surfactant transport back to bulk flow yields nonlinear lubrication PDEs with shock-like spreading fronts (our own).

**Wikipedia:** [Marangoni effect](https://en.wikipedia.org/wiki/Marangoni_effect). It says: “The Marangoni effect (also called the Gibbs–Marangoni effect) is the mass transfer along an interface between two phases due to a gradient of the surface tension.”

**Sources:**

- L. E. Scriven and C. V. Sternling, The Marangoni effects, Nature (1960).

### Falkner–Skan similarity reduces wedge boundary layers to one ODE

**Remember:** Rescaling power-law edge speed u<sub>e</sub> \~ x<sup>m</sup> collapses Prandtl's PDE into f‴ + ff″ + β(1 − f′²) = 0.

*Makes the theorem clean to state or prove.* Rank \#7150. MSC 76D10 (Boundary-layer theory, separation and reattachment, higher-order effects). arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Falkner–Skan boundary layer is the family of self-similar laminar boundary-layer solutions for power-law outer speeds u<sub>e</sub>(x) = C x<sup>m</sup>, governed by the third-order ODE f‴ + ff″ + β(1 − f′²) = 0 with wedge parameter β = 2m/(m + 1).

**Problem.** Varying the single pressure-gradient parameter β smoothly covers stagnation flow (β = 1), Blasius flat-plate flow (β = 0), and incipient boundary-layer separation at the exact threshold β ≈ −0.1988.

**How the definition helps.** Because power-law outer velocity shares the scaling symmetry of Prandtl's parabolic PDE, combining x and y into one similarity coordinate η collapses the 2D PDE to a single boundary-value ODE (our own). Proving existence and uniqueness of physically monotone profiles for decelerating β &lt; 0 flows requires shooting arguments (our own).

**Wikipedia:** [Falkner–Skan boundary layer](https://en.wikipedia.org/wiki/Falkner%E2%80%93Skan_boundary_layer). It says: “It is also representative of flow on a flat plate with an imposed pressure gradient along the plate length, a situation often encountered in wind tunnel flow. It is a generalization of the flat plate Blasius boundary layer in which the pressure gradient along the plate is zero.”

**Sources:**

- V. M. Falkner and S. W. Skan, Solutions of the boundary-layer equations, Phil. Mag. (1931).

### Stokes penetration depth solves viscous shear waves from oscillating walls

**Remember:** Balancing ∂u/∂t = ν ∂²u/∂y² at frequency ω fixes viscous wave decay to depth δ = √(2ν/ω) in exact closed form.

*True by definition.* Rank \#7177. MSC 76D33 (Waves for incompressible viscous fluids), 76D10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Stokes's second problem considers an infinite viscous fluid above a flat plate oscillating harmonically at frequency ω, whose exact Navier–Stokes solution decays exponentially over the Stokes boundary-layer thickness δ = √(2ν/ω).

**Problem.** Transverse viscous shear waves propagate away from an oscillating wall as u(y, t) = U exp(−y/δ) cos(ωt − y/δ), attenuating by a factor of e<sup>−2π</sup> within a single wavelength.

**How the definition helps.** Parallel wall symmetry kills nonlinear advection identically, turning unsteady Navier–Stokes into the 1D diffusion equation whose harmonic ansatz exp(iωt − ky) solves algebraically for k = (1 + i)/δ (our own). Accounting for nonlinear acoustic streaming when wall amplitude varies along the surface requires second-order Reynolds stress averaging (our own).

**Wikipedia:** [Stokes problem](https://en.wikipedia.org/wiki/Stokes_problem). It says: “In fluid dynamics, the Stokes problem also known as Stokes second problem or sometimes referred to as Stokes boundary layer or Oscillating boundary layer is a problem of determining the flow created by an oscillating solid surface, named after Sir George Stokes.”

**Sources:**

- G. G. Stokes, On the effect of the internal friction of fluids on the motion of pendulums, Trans. Camb. Phil. Soc. (1851).

### Hydrostatic gravity-current scaling governs viscous and inertial spreading

**Remember:** Balancing hydrostatic buoyancy g′h<sub>x</sub> against viscous shear gives Huppert's exact t<sup>1/5</sup> spreading law for dense currents.

*Makes the theorem clean to state or prove.* Rank \#7198. MSC 76D50 (Stratification effects in viscous fluids), 76B70. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A gravity (density) current is a primarily horizontal stratified flow driven by a density contrast Δρ along a floor or ceiling, obeying shallow hydrostatic pressure gradients balanced by inertia or viscous drag.

**Problem.** A fixed-volume viscous gravity current spreading over a horizontal boundary satisfies a nonlinear porous-medium diffusion PDE whose exact similarity solution spreads as radius R(t) \~ (g′ V³ / ν)<sup>1/5</sup> t<sup>1/5</sup>.

**How the definition helps.** Because length greatly exceeds thickness, hydrostatic pressure eliminates vertical momentum and reduces viscous momentum balance to a Poiseuille flux proportional to h³∇h whose self-similar spreading exponent follows directly from volume conservation (our own). Resolving turbulent head-vortex mixing at high Reynolds numbers requires Benjamin's front Froude condition (our own).

**Wikipedia:** [Gravity current](https://en.wikipedia.org/wiki/Gravity_current). It says: “In fluid dynamics, a gravity current or density current is a primarily horizontal flow in a gravitational field that is driven by a density difference in a fluid or fluids.”

**Sources:**

- H. E. Huppert, The propagation of two-dimensional and axisymmetric viscous gravity currents over a rigid horizontal surface, J. Fluid Mech. (1982).

### Ohnesorge number removes velocity to classify viscous droplet pinch-off

**Remember:** Eliminating speed via Oh = √We/Re = μ/√(ρσL) separates inviscid capillary pinch-off from viscous thread thinning.

*True by definition.* Rank \#8361. MSC 76D45 (Capillarity (surface tension) for incompressible viscous fluids). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Ohnesorge number Oh = μ/√(ρσL) = √We/Re is the velocity-independent dimensionless ratio comparing viscous forces to the geometric mean of inertial and surface-tension forces for a drop or jet of size L.

**Problem.** Liquid jet breakup and droplet pinch-off are governed purely by fluid properties and scale via Oh: inviscid inertial thinning dominates for Oh ≪ 1, while viscous Stokes thinning dominates for Oh ≫ 1.

**How the definition helps.** Taking the unique velocity-free combination of Reynolds and Weber numbers isolates the intrinsic capillary-viscous timescale ratio of self-driven free-surface breakup (our own). Finding the universal self-similar neck profile as radius h → 0 requires matching Eggers's nonlinear similarity ODEs across regimes (our own).

**Wikipedia:** [Ohnesorge number](https://en.wikipedia.org/wiki/Ohnesorge_number). It says: “The Ohnesorge number (Oh) is a dimensionless number that relates the viscous forces to inertial and surface tension forces.”

**Sources:**

- J. Eggers, Nonlinear dynamics and breakup of free-surface flows, Rev. Mod. Phys. (1997).

### Viscous entrainment governs spreading and mass growth of free jets

**Remember:** Conserving axial momentum flux J while ambient fluid is entrained forces a round jet to spread linearly and slow as 1/x.

*Makes the theorem clean to state or prove.* Rank \#10168. MSC 76D25 (Wakes and jets). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A free fluid jet is a momentum-driven stream injected from a nozzle into a quiescent ambient fluid of the same density, growing downstream by viscous or turbulent entrainment across its shear edges.

**Problem.** Because pressure is uniform in an unbounded ambient fluid, axial momentum flux J = ∫ ρu² dA is strictly conserved downstream, forcing a round jet's centerline velocity to decay as 1/x while its volume flux grows linearly with distance x.

**How the definition helps.** Combining exact axial momentum conservation with self-similar boundary-layer scaling immediately fixes spreading widths and decay exponents for both laminar (Schlichting) and turbulent jets (our own). Determining the exact entrainment constant requires resolving Kelvin–Helmholtz rollup along the jet shear layer (our own).

**Wikipedia:** [Jet (fluid)](https://en.wikipedia.org/wiki/Jet_%28fluid%29). It says: “In the case that the surrounding medium is assumed to be made up of the same fluid as the jet, and this fluid has viscosity, some of the surrounding fluid is carried along with the jet in a process called entrainment.”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017).

### Zero-net-mass-flux synthetic jets inject momentum via vortex expulsion

**Remember:** Asymmetric vortex-ring ejection versus radial suction turns zero-net-mass oscillation into steady flow-control thrust.

*Makes the theorem clean to state or prove.* Rank \#10932. MSC 76D55 (Flow control and optimization for incompressible viscous fluids), 76D25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A synthetic jet is a zero-net-mass-flux fluid actuator formed by oscillating a diaphragm across an orifice so that each blowing stroke rolls up a self-propelling vortex ring while suction draws fluid radially from all sides.

**Problem.** Even though time-averaged mass flow through the orifice is identically zero, breaking ejection–suction symmetry injects nonzero net momentum flux into a boundary layer to suppress stall without external plumbing.

**How the definition helps.** Because ejected vortices self-advect beyond the suction capture radius whenever the stroke length exceeds a critical Strouhal threshold, cycle-averaged momentum flux stays strictly positive despite zero net mass flux (our own). Predicting optimal actuation frequency and phase for nonlinear separated wakes requires unsteady flow-control analysis (our own).

**Wikipedia:** [Synthetic jet](https://en.wikipedia.org/wiki/Synthetic_jet). It says: “Synthetic jets are produced by periodic ejection and suction of fluid from an opening. A synthetic jet flow was so named by Ari Glezer since the flow is "synthesized" from the surrounding or ambient fluid.”

**Sources:**

- A. Glezer and M. Amitay, Synthetic jets, Annu. Rev. Fluid Mech. (2002).

### Sommerfeld number collapses journal-bearing lubrication to one curve

**Remember:** Grouping viscosity, speed, clearance, and load into S = (r/c)² μN/P collapses bearing lubrication onto one curve.

*True by definition.* Rank \#11555. MSC 76D08 (Lubrication theory). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Sommerfeld number S = (r/c)² (μN/P) is the dimensionless bearing characteristic combining journal radius r, radial clearance c, dynamic viscosity μ, rotational speed N, and specific load P.

**Problem.** Eccentricity ratio, minimum film thickness, and friction coefficient of any geometrically similar hydrodynamic journal bearing depend solely on the Sommerfeld number.

**How the definition helps.** Nondimensionalizing Reynolds's thin-film lubrication PDE by the clearance ratio c/r absorbs viscosity, speed, and load into the single parameter S (our own). Predicting oil-film cavitation in the diverging gap requires free-boundary Reynolds or Elrod–Adams complementarity conditions (our own).

**Wikipedia:** [Sommerfeld number](https://en.wikipedia.org/wiki/Sommerfeld_number). It says: “The Sommerfeld number is very important in lubrication analysis because it contains all the variables normally specified by the designer.”

**Sources:**

- A. Sommerfeld, Zur hydrodynamischen Theorie der Schmiermittelreibung, Z. Math. Phys. (1904).

### Thin-film lubrication reduces gap flow to Reynolds’s PDE

**Remember:** In a thin gap h ≪ L, pressure is uniform across thickness and velocity is parabolic, yielding one 2D PDE for p.

*Makes the theorem clean to state or prove.* Rank \#12996. MSC 76D08 (Lubrication theory). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The lubrication approximation rescales a thin viscous film of height h(x, y) ≪ L so cross-gap pressure gradients vanish and velocity reduces to a quadratic Poiseuille-Couette profile driven by wall sliding and ∇p.

**Problem.** Integrating mass conservation across the film thickness collapses 3D Stokes flow in a bearing into Reynolds's single 2D elliptic equation ∇·(h³∇p) = 6μU·∇h, proving that a converging wedge generates load-bearing pressure.

**How the definition helps.** Because h/L ≪ 1, cross-film shear μ∂²u/∂z² dominates, allowing explicit double integration in z to express flux directly in terms of ∇p and wall speed U (our own). Substituting that flux into depth-averaged continuity eliminates velocity completely (our own).

**Wikipedia:** [Reynolds equation](https://en.wikipedia.org/wiki/Reynolds_equation). It says: “In fluid mechanics (specifically lubrication theory), the Reynolds equation is a partial differential equation governing the pressure distribution of thin viscous fluid films.”

**Sources:**

- O. Reynolds, On the Theory of Lubrication (1886).

### Narrow parallel plates turn viscous flow into potential flow

**Remember:** Averaging creeping flow between plates spaced by h gives ū = −(h²/12μ)∇p, so viscous flow obeys Laplace's PDE.

*Makes the theorem clean to state or prove.* Rank \#13001. MSC 76D27 (Other free boundary flows; Hele-Shaw flows). arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Hele-Shaw flow is low-inertia viscous flow confined between two flat parallel plates separated by a narrow gap h ≪ l with Re(h/l) ≪ 1, whose gap-averaged velocity satisfies ū = −(h²/12μ)∇p.

**Problem.** The gap-averaged velocity in a Hele-Shaw cell is both divergence-free and a pressure gradient, so pressure is harmonic (Δp = 0) and streamlines reproduce 2D inviscid potential flow.

**How the definition helps.** The narrow gap enforces a parabolic Poiseuille profile across the thickness whose average is strictly proportional to −∇p (our own). Taking the divergence of ū = −(h²/12μ)∇p immediately gives Δp = 0, linking viscous cells to harmonic analysis and Darcy flow (our own).

**Wikipedia:** [Hele-Shaw flow](https://en.wikipedia.org/wiki/Hele-Shaw_flow). It says: “The governing equation of Hele-Shaw flows is identical to that of the inviscid potential flow and to the flow of fluid through a porous medium (Darcy's law).”

**Sources:**

- H. S. Hele-Shaw, The Flow of Water (1898).

### Kelvin–Helmholtz velocity jump destabilizes sheared fluid interfaces

**Remember:** Matching potential-flow pressures across a vortex sheet gives σ \~ k\|ΔU\|, destabilizing all short waves without tension.

*Makes the theorem clean to state or prove.* Rank \#1144. MSC 76E17 (Interfacial stability and instability in hydrodynamic stability), 76E05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Kelvin–Helmholtz instability is the shear instability of an interface separating two fluid layers moving at different tangential velocities U<sub>1</sub> ≠ U<sub>2</sub> (or a continuous shear layer).

**Problem.** In the absence of surface tension, any nonzero velocity jump ΔU across a vortex sheet amplifies short wavelengths exponentially at rate σ ∝ k\|ΔU\|, making the pure vortex-sheet initial-value problem ill-posed until surface tension or finite layer thickness cuts off high k.

**How the definition helps.** Assuming potential flow on each side of the perturbed interface reduces normal-mode matching to a quadratic algebraic dispersion equation in ω, immediately revealing complex conjugate unstable roots whenever shear overcomes gravity and tension (our own). Tracking nonlinear spiral roll-up into Kelvin–Helmholtz billows requires regularized Birkhoff–Rott vortex-sheet equations (our own).

**Wikipedia:** [Kelvin–Helmholtz instability](https://en.wikipedia.org/wiki/Kelvin%E2%80%93Helmholtz_instability). It says: “The Kelvin–Helmholtz instability (after Lord Kelvin and Hermann von Helmholtz) is a fluid instability that occurs when there is velocity shear in a single continuous fluid or a velocity difference across the interface between two fluids.”

**Sources:**

- S. Chandrasekhar, Hydrodynamic and Hydromagnetic Stability (1961).

### Rayleigh–Taylor buoyancy destabilizes heavy fluid accelerated by light fluid

**Remember:** With Atwood number A = (ρ<sub>1</sub> − ρ<sub>2</sub>)/(ρ<sub>1</sub> + ρ<sub>2</sub>), inverted density interfaces grow exponentially at rate σ = √(Agk).

*Makes the theorem clean to state or prove.* Rank \#1166. MSC 76E17 (Interfacial stability and instability in hydrodynamic stability). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Rayleigh–Taylor instability is the interfacial instability that arises whenever a denser fluid (ρ<sub>1</sub>) is supported or accelerated by a lighter fluid (ρ<sub>2</sub> &lt; ρ<sub>1</sub>), governed by the dimensionless Atwood density ratio A = (ρ<sub>1</sub> − ρ<sub>2</sub>)/(ρ<sub>1</sub> + ρ<sub>2</sub>).

**Problem.** Small sinusoidal ripples of wavenumber k on an inviscid heavy-over-light interface grow exponentially at rate σ = √(Agk), rolling up into rising bubbles of light fluid and falling spikes of heavy fluid.

**How the definition helps.** Linearizing potential flow above and below the interface gives ω² = −Agk directly, showing immediate exponential growth for every wavelength longer than the surface-tension cutoff 2π√(γ/(gΔρ)) (our own). Modeling the late-stage self-similar mixing zone width h \~ α A g t² involves nonlinear bubble merger and turbulent entrainment (our own).

**Wikipedia:** [Rayleigh–Taylor instability](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Taylor_instability). It says: “The Rayleigh–Taylor instability, or RT instability (after Lord Rayleigh and G. I. Taylor), is an instability of an interface between two fluids of different densities which occurs when the lighter fluid is pushing the heavier fluid.”

**Sources:**

- G. I. Taylor, The instability of liquid surfaces when accelerated in a direction perpendicular to their planes, Proc. R. Soc. A (1950).

### Rayleigh–Bénard symmetry breaks into self-organized convection cells

**Remember:** Horizontal layer symmetry makes the Boussinesq onset operator self-adjoint, selecting finite-wavelength Bénard cells.

*Makes the theorem clean to state or prove.* Rank \#2579. MSC 76E06 (Convection in hydrodynamic stability). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Rayleigh–Bénard convection is buoyancy-driven instability in a planar horizontal fluid layer heated uniformly from below, where the motionless conductive state bifurcates into spatially periodic convection rolls or hexagonal cells.

**Problem.** Because the linearized Boussinesq operator is self-adjoint, the principle of exchange of stabilities holds (onset eigenvalues are strictly real), and minimizing Ra(k) over horizontal wavenumber k fixes the exact roll aspect ratio.

**How the definition helps.** Self-adjointness rules out oscillatory onset and turns the critical threshold into a variational minimum over horizontal Fourier modes, yielding universal roll spacing k<sub>c</sub> \~ π/L (our own). Predicting transitions from parallel rolls to Busse-balloon wavy, skewed-varicose, and spiral-defect chaos requires 3D nonlinear pattern theory (our own).

**Wikipedia:** [Rayleigh–Bénard convection](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93B%C3%A9nard_convection). It says: “In fluid thermodynamics, Rayleigh–Bénard convection is a type of natural convection, occurring in a planar horizontal layer of fluid heated from below, in which the fluid develops a regular pattern of convection cells known as Bénard cells.”

**Sources:**

- E. Bodenschatz, W. Pesch, and G. Ahlers, Recent developments in Rayleigh–Bénard convection, Annu. Rev. Fluid Mech. (2000).

### Jeans collapse criterion balances gas pressure against self-gravity

**Remember:** Linearizing Euler–Poisson yields ω² = c<sub>s</sub>² k² − 4πGρ<sub>0</sub>, triggering gravitational collapse above the Jeans wavelength.

*Makes the theorem clean to state or prove.* Rank \#3179. MSC 76E20 (Stability and instability of geophysical and astrophysical flows), 85A30. arXiv astro-ph.SR, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Jeans instability is the gravitational collapse instability of a self-gravitating compressible gas cloud governed by the Euler–Poisson equations, controlled by the Jeans length λ<sub>J</sub> = c<sub>s</sub> √(π/(Gρ<sub>0</sub>)).

**Problem.** Acoustic pressure stabilizes perturbations shorter than λ<sub>J</sub> into sound waves, while any perturbation longer than λ<sub>J</sub> (or heavier than the Jeans mass) has negative ω² and collapses exponentially to form stars.

**How the definition helps.** Fourier-transforming the linearized Euler equations coupled to Poisson's gravity equation ΔΦ = 4πGρ gives the algebraic dispersion relation ω² = c<sub>s</sub>² k² − 4πGρ<sub>0</sub> in two lines (our own). Accounting for rotation, magnetic pressure, and Jeans's swindle on an infinite homogeneous background requires cylindrical disk or Toomre-Q stability theory (our own).

**Wikipedia:** [Jeans instability](https://en.wikipedia.org/wiki/Jeans_instability). It says: “In general, the cloud is unstable if it is either very massive at a given temperature or very cool at a given mass; under these circumstances, the gas pressure gradient cannot overcome gravitational force, and the cloud will collapse. This is called the "Jeans collapse criterion".”

**Sources:**

- J. H. Jeans, The stability of a spherical nebula, Phil. Trans. R. Soc. A (1902).

### Taylor number fixes the viscous threshold for centrifugal Taylor vortices

**Remember:** Weighing centrifugal inertia against viscosity gives Ta = 4Ω²d⁴/ν², matching Rayleigh–Bénard onset at Ta<sub>c</sub> ≈ 1708.

*True by definition.* Rank \#5431. MSC 76E07 (Rotation in hydrodynamic stability). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Taylor number Ta measures the ratio of centrifugal inertial forces due to differential fluid rotation to viscous damping across a gap of width d between concentric cylinders.

**Problem.** When an inner cylinder rotates faster than Rayleigh's inviscid stability bound, viscosity stabilizes circular Couette flow until Ta exceeds a critical threshold (Ta<sub>c</sub> ≈ 1708 in the narrow-gap limit), where steady toroidal Taylor vortices bifurcate.

**How the definition helps.** In the narrow-gap approximation, the linearized axisymmetric Taylor–Couette equations map identically onto the Rayleigh–Bénard convection eigenvalue problem with Ta playing the exact role of Ra (our own). Tracking secondary bifurcations from Taylor vortices to wavy vortices and turbulent spirals requires equivariant bifurcation theory (our own).

**Wikipedia:** [Taylor number](https://en.wikipedia.org/wiki/Taylor_number). It says: “In fluid dynamics, the Taylor number (Ta) is a dimensionless quantity that characterizes the importance of centrifugal "forces" or so-called inertial forces due to rotation of a fluid about an axis, relative to viscous forces.”

**Sources:**

- G. I. Taylor, Stability of a viscous liquid contained between two rotating cylinders, Phil. Trans. R. Soc. A (1923).

### Dean number governs centrifugal vortex instability in curved pipes

**Remember:** Rescaling curved-pipe Navier–Stokes collapses curvature and viscosity into De = Re √(a/R), triggering secondary Dean cells.

*True by definition.* Rank \#9271. MSC 76E09 (Stability and instability of nonparallel flows in hydrodynamic stability), 76E07. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Dean number De = Re √(a/R) combines the pipe Reynolds number Re with the square root of the curvature ratio a/R of pipe radius a to bend radius R.

**Problem.** Flow through a curved pipe or channel develops counter-rotating secondary Dean vortices that shift peak axial velocity toward the outer wall and bifurcate into multi-vortex states above critical De.

**How the definition helps.** Perturbing Poiseuille flow in toroidal coordinates shows that leading-order centrifugal forcing depends on Reynolds number and curvature solely through the single product De (our own). Computing high-De friction-factor scaling and secondary-cell bifurcations requires solving the full nonlinear curved-duct PDEs (our own).

**Wikipedia:** [Dean number](https://en.wikipedia.org/wiki/Dean_number). It says: “The Dean number (De) is a dimensionless group in fluid mechanics, which occurs in the study of flow in curved pipes and channels.”

**Sources:**

- W. R. Dean, Fluid motion in a curved channel, Proc. R. Soc. A (1928).

### Squared angular momentum decides inviscid swirling stability

**Remember:** Tracking conserved angular momentum L = rv\_θ makes centrifugal stability one sign check: d(L²)/dr ≥ 0 everywhere.

*Makes the theorem clean to state or prove.* Rank \#11573. MSC 76E07 (Rotation in hydrodynamic stability). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For axisymmetric circular flow with azimuthal velocity v\_θ(r) at radius r, the Rayleigh discriminant is Φ(r) = (1/r³) d/dr((r v\_θ(r))²), measuring the outward radial gradient of squared specific angular momentum.

**Problem.** By Rayleigh's circulation criterion, an inviscid incompressible axisymmetric swirling flow is linearly stable to axisymmetric perturbations if and only if (r v\_θ)² increases monotonically outward everywhere.

**How the definition helps.** Each ring preserves its circulation L = rv\_θ during an axisymmetric swap, so exchanging two rings at r₁ &lt; r₂ changes kinetic energy in proportion to (L₂² − L₁²)(r₁⁻² − r₂⁻²) (our own). Monotone increase of L² makes every swap cost energy, preventing instability (our own).

**Wikipedia:** [Taylor–Couette flow](https://en.wikipedia.org/wiki/Taylor%E2%80%93Couette_flow). It says: “a stratification of angular momentum about an axis is stable if and if only it increases monotonically outward.”

**Sources:**

- Lord Rayleigh, On the Dynamics of Revolving Fluids (1917).

### Kolmogorov's −5/3 spectrum fixes inertial-range scaling from ε alone

**Remember:** Assuming inertial-range eddies depend only on wavenumber k and dissipation ε uniquely forces E(k) = C ε<sup>2/3</sup> k<sup>−5/3</sup>.

*True by definition.* Rank \#790. MSC 76F05 (Isotropic turbulence; homogeneous turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Kolmogorov's 1941 second similarity hypothesis posits that in the inertial subrange (1/L ≪ k ≪ 1/η) of high-Reynolds-number turbulence, statistical energy distribution depends solely on wavenumber k and mean energy dissipation rate ε.

**Problem.** Dimensional analysis uniquely determines the universal energy spectrum E(k) = C<sub>K</sub> ε<sup>2/3</sup> k<sup>−5/3</sup> and second-order velocity structure function ⟨(δu<sub>r</sub>)²⟩ ∝ (ε r)<sup>2/3</sup> observed across atmospheric, oceanic, and wind-tunnel turbulence.

**How the definition helps.** Once viscosity ν and outer scale L drop out of the inertial range, only one monomial combination of ε (dimensions L²T<sup>−3</sup>) and k (L<sup>−1</sup>) matches the units L³T<sup>−2</sup> of spectral density E(k) (our own). Accounting for small intermittency corrections to higher-order structure functions beyond 1941 monofractal scaling remains a central open problem (our own).

**Wikipedia:** [Turbulence](https://en.wikipedia.org/wiki/Turbulence). It says: “Thus the "Kolmogorov −5/3 spectrum" is generally observed in turbulence.”

**Sources:**

- A. N. Kolmogorov, The local structure of turbulence in incompressible viscous fluid for very large Reynolds numbers, Dokl. Akad. Nauk SSSR (1941).

### Richardson energy cascade transfers turbulent energy locally across scales

**Remember:** Scale-local transfer passes energy from forcing L to viscous scale η at constant flux ε \~ U³/L independent of ν.

*Makes the theorem clean to state or prove.* Rank \#1450. MSC 76F02 (Fundamentals of turbulence), 76F05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Richardson energy cascade is the scale-by-scale nonlinear transfer of kinetic energy from large energy-containing eddies down through an inviscid inertial range to tiny viscous Kolmogorov eddies at a constant mean flux rate ε.

**Problem.** Because viscosity only removes energy at the bottom of the cascade while large eddies set the flux rate ε \~ U³/L, turbulent energy dissipation remains finite even in the vanishing-viscosity limit ν → 0 (the zeroth law of turbulence).

**How the definition helps.** Stratifying velocity fluctuations by eddy scale separates large-scale geometric forcing from small-scale viscous dissipation, forcing a scale-invariant constant-flux inertial range in between (our own). Proving anomalous dissipation rigorously from the 3D Navier–Stokes or Euler equations (Onsager's conjecture) carries the monumental analytic difficulty (our own).

**Wikipedia:** [Energy cascade](https://en.wikipedia.org/wiki/Energy_cascade). It says: “Strictly speaking, a cascade requires the energy transfer to be local in scale (only between fluctuations of nearly the same size), evoking a cascading waterfall from pool to pool without long-range transfers across the scale domain.”

**Sources:**

- U. Frisch, Turbulence: The Legacy of A. N. Kolmogorov (1995).

### Lorenz three-mode convection model reveals deterministic strange-attractor chaos

**Remember:** Truncating Rayleigh–Bénard convection to three Fourier modes proves deterministic fluid ODEs generate aperiodic chaos.

*Makes the theorem clean to state or prove.* Rank \#1465. MSC 76F20 (Dynamical systems approach to turbulence), 37D45. arXiv nlin.CD, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Lorenz system is the three-mode Galerkin truncation of 2D Rayleigh–Bénard convection, dx/dt = σ(y − x), dy/dt = x(ρ − z) − y, dz/dt = xy − βz, tracking convection roll intensity and vertical thermal stratification.

**Problem.** With only three smooth deterministic variables and constant dissipation (divergence −(σ + 1 + β) &lt; 0), trajectories collapse onto a zero-volume fractal strange attractor exhibiting exponential sensitivity to initial conditions and finite predictability horizons.

**How the definition helps.** Truncating the infinite-dimensional Boussinesq PDE to the minimal quadratic triad needed for roll–stratification feedback exposes deterministic chaos without needing random forcing or infinitely many modes (our own). Rigorously proving that the Lorenz equations genuinely possess a robust singular-hyperbolic strange attractor took Tucker's computer-assisted proof (our own).

**Wikipedia:** [Lorenz system](https://en.wikipedia.org/wiki/Lorenz_system). It says: “The Lorenz system is a set of three ordinary differential equations, first developed by the meteorologist Edward Lorenz while studying atmospheric convection. It is a classic example of a system that can exhibit chaotic behavior.”

**Sources:**

- E. N. Lorenz, Deterministic nonperiodic flow, J. Atmos. Sci. (1963).

### RANS equations isolate the turbulence closure problem in one stress term

**Remember:** Time-averaging Navier–Stokes yields mean-flow PDEs differing from laminar flow solely by unclosed stress −ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩.

*Makes the theorem clean to state or prove.* Rank \#2155. MSC 76F55 (Statistical turbulence modeling). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Reynolds-averaged Navier–Stokes (RANS) equations are the ensemble- or time-averaged momentum and continuity equations for mean velocity U and mean pressure P, containing the apparent Reynolds stress tensor −ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩.

**Problem.** Every statistical turbulence model reduces to closing the six independent components of the Reynolds stress tensor in terms of mean flow quantities without resolving unsteady small-scale eddies.

**How the definition helps.** Linearity of averaging passes straight through time derivatives, pressure, and viscosity while pushing all chaotic multiscale nonlinearity into the single quadratic covariance −ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩ (our own). Deriving higher-moment equations always introduces even higher-order correlations, creating the fundamental hierarchy of the turbulence closure problem (our own).

**Wikipedia:** [Reynolds-averaged Navier–Stokes equations](https://en.wikipedia.org/wiki/Reynolds-averaged_Navier%E2%80%93Stokes_equations). It says: “This change is balanced by the mean body force, the isotropic stress owing to the mean pressure field, the viscous stresses, and apparent stress (−ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩) owing to the fluctuating velocity field, generally referred to as the Reynolds stress.”

**Sources:**

- D. C. Wilcox, Turbulence Modeling for CFD (2006).

### Kolmogorov microscales mark where viscosity halts the cascade

**Remember:** Combining viscosity ν and dissipation ε fixes unique length η = (ν³/ε)<sup>1/4</sup> where local Re = 1 ends the cascade.

*Makes the theorem clean to state or prove.* Rank \#2596. MSC 76F05 (Isotropic turbulence; homogeneous turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Kolmogorov microscales are the unique length η = (ν³/ε)<sup>1/4</sup>, time τ\_η = (ν/ε)<sup>1/2</sup>, and velocity u\_η = (νε)<sup>1/4</sup> formed from kinematic viscosity ν and mean energy dissipation rate ε.

**Problem.** Under Kolmogorov's 1941 similarity hypothesis, small-scale turbulent statistics become universal in units of (η, u\_η), where the local Reynolds number ηu\_η/ν equals 1 and scale separation grows as L/η \~ Re<sup>3/4</sup>.

**How the definition helps.** Dimensional analysis leaves only one combination of ν (L²/T) and ε (L²/T³) with units of length, time, or speed (our own). Their product ηu\_η/ν = 1 identically pins down where viscous dissipation overtakes inertial transfer (our own).

**Wikipedia:** [Kolmogorov microscales](https://en.wikipedia.org/wiki/Kolmogorov_microscales). It says: “In 1941, Andrey Kolmogorov introduced the hypothesis that the smallest scales of turbulence are universal (similar for every turbulent flow) and that they depend only on ε and ν.”

**Sources:**

- A. N. Kolmogorov, The Local Structure of Turbulence in Incompressible Viscous Fluid for Very Large Reynolds Numbers (1941).

### Vortex stretching drives 3D turbulent energy transfer to small scales

**Remember:** Angular momentum conservation in (ω·∇)u spins stretched 3D vortex tubes faster and thinner, powering the forward cascade.

*True by definition.* Rank \#2618. MSC 76F02 (Fundamentals of turbulence), 76B03. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Vortex stretching is the three-dimensional bilinear source term (ω·∇)u in the vorticity transport equation that elongates vortex filaments along positive strain directions while thinning their cores to preserve volume.

**Problem.** Predominant vortex stretching over compression amplifies 3D enstrophy and drives kinetic energy down to dissipative scales, explaining why 3D turbulence cascades forward whereas 2D flow (where (ω·∇)u ≡ 0) cannot.

**How the definition helps.** Incompressibility forces a stretched fluid filament of length ℓ to shrink in cross-sectional area like 1/ℓ, so conservation of circulation immediately amplifies spin rate ω proportionally to ℓ (our own). Explaining the observed statistical alignment of vorticity with the intermediate strain eigenvector and ruling out finite-time 3D Euler blow-up remain open challenges (our own).

**Wikipedia:** [Vortex stretching](https://en.wikipedia.org/wiki/Vortex_stretching). It says: “Vortex stretching is at the core of the description of the turbulence energy cascade from the large scales to the small scales in turbulence.”

**Sources:**

- H. Tennekes and J. L. Lumley, A First Course in Turbulence (1972).

### Two-equation k–ε closure determines eddy viscosity without hand-tuned lengths

**Remember:** Transporting energy k and dissipation ε fixes local scales √k and k<sup>3/2</sup>/ε, closing ν<sub>t</sub> = C\_μ k²/ε automatically.

*Makes the theorem clean to state or prove.* Rank \#2633. MSC 76F60 (k-ε modeling in turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The k–ε turbulence model is a two-equation RANS closure that solves coupled transport PDEs for turbulence kinetic energy k and its dissipation rate ε, setting eddy viscosity via the unique dimensional combination ν<sub>t</sub> = C\_μ k²/ε.

**Problem.** Unlike algebraic mixing-length closures, the k–ε model computes both turbulent velocity and length scales locally everywhere in complex 3D geometries, making it the foundational workhorse of industrial computational fluid dynamics.

**How the definition helps.** Dimensional analysis on k (L²T<sup>−2</sup>) and ε (L²T<sup>−3</sup>) uniquely forces ν<sub>t</sub> ∝ k²/ε, closing the RANS equations completely once model constants are matched to decaying grid turbulence and log-layer equilibrium (our own). Because ε stays finite at solid walls while k vanishes, integrating through the viscous sublayer requires wall functions or low-Re damping (our own).

**Wikipedia:** [K-epsilon turbulence model](https://en.wikipedia.org/wiki/K-epsilon_turbulence_model). It says: “The original impetus for the k-epsilon model was to improve the mixing-length model, as well as to find an alternative to algebraically prescribing turbulent length scales in moderate- to high-complexity flows.”

**Sources:**

- B. E. Launder and D. B. Spalding, The numerical computation of turbulent flows, Comput. Methods Appl. Mech. Engrg. (1974).

### Spatial low-pass filtering splits LES into resolved eddies and subgrid stress

**Remember:** Convolving Navier–Stokes with a width-Δ filter resolves large eddies directly and models only subgrid stress τ<sub>ij</sub>.

*Makes the theorem clean to state or prove.* Rank \#2654. MSC 76F65 (Direct numerical and large eddy simulation of turbulence). arXiv physics.flu-dyn, physics.comp-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Large eddy simulation (LES) applies a spatial low-pass convolution filter of cutoff width Δ to the Navier–Stokes equations, computing large energy-carrying eddies directly while modeling the unresolved subgrid-scale (SGS) stress τ<sub>ij</sub> = ⟨u<sub>i</sub> u<sub>j</sub>⟩\_Δ − ū<sub>i</sub> ū<sub>j</sub>.

**Problem.** By restricting modeling to nearly isotropic small scales below Δ (such as Smagorinsky's eddy viscosity ν<sub>sgs</sub> = (C<sub>s</sub> Δ)² \|S̄\|), LES bypasses the Re<sup>9/4</sup> DNS bottleneck while capturing unsteady large-scale mixing and separation far better than RANS.

**How the definition helps.** Commuting a linear convolution filter with spatial derivatives leaves the filtered Navier–Stokes equations exact except for the single subgrid commutator stress τ<sub>ij</sub> draining energy at scale Δ (our own). Resolving tiny near-wall eddies without wall models and handling non-commuting stretched grids carry the main practical difficulties (our own).

**Wikipedia:** [Large eddy simulation](https://en.wikipedia.org/wiki/Large_eddy_simulation). It says: “The principal idea behind LES is to reduce the computational cost by ignoring the smallest length scales, which are the most computationally expensive to resolve, via low-pass filtering of the Navier–Stokes equations.”

**Sources:**

- J. Smagorinsky, General circulation experiments with the primitive equations, Mon. Weather Rev. (1963).

### Reynolds decomposition isolates turbulence in one stress tensor

**Remember:** Splitting u = ū + u′ with zero-mean u′ averages Navier–Stokes cleanly except for one Reynolds stress −ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩.

*True by definition.* Rank \#3198. MSC 76F02 (Fundamentals of turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Reynolds decomposition splits a turbulent velocity field into its ensemble or time mean plus a zero-mean fluctuation, u = ū + u′, and defines the Reynolds stress tensor as R<sub>ij</sub> = ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩.

**Problem.** Averaging the incompressible Navier–Stokes equations gives the exact same momentum equation for the mean flow ū, altered solely by adding the divergence of the symmetric Reynolds stress tensor −∇·R.

**How the definition helps.** Because ⟨u′⟩ = 0, all linear terms and mean-fluctuation cross products vanish identically under averaging (our own). The sole surviving nonlinear effect of turbulence is the quadratic covariance tensor ρ⟨u′<sub>i</sub> u′<sub>j</sub>⟩, isolating the entire closure problem in one term (our own).

**Wikipedia:** [Reynolds stress](https://en.wikipedia.org/wiki/Reynolds_stress). It says: “One finds that upon averaging the fluid equations, a stress on the right hand side appears of the form ρ⟨u′iu′j⟩. This is the Reynolds stress, conventionally written Rij”

**Sources:**

- O. Reynolds, On the Dynamical Theory of Incompressible Viscous Fluids and the Determination of the Criterion (1895).

### Turbulence kinetic energy budget balances shear production against dissipation

**Remember:** Contracting fluctuating momentum with u′ collapses Reynolds stresses into one scalar PDE: Dk/Dt + ∇·T′ = P − ε.

*True by definition.* Rank \#3213. MSC 76F02 (Fundamentals of turbulence), 76F55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Turbulence kinetic energy (TKE) is half the mean squared velocity fluctuation, k = ½⟨u′·u′⟩, obeying the exact transport budget Dk/Dt + ∇·T′ = P − ε linking spatial transport T′, shear production P = −⟨u′<sub>i</sub> u′<sub>j</sub>⟩ ∂U<sub>i</sub>/∂x<sub>j</sub>, and viscous dissipation ε.

**Problem.** In statistically homogeneous or log-layer shear turbulence, production directly equals dissipation (P ≈ ε), providing the exact energy foundation for one- and two-equation turbulence closures.

**How the definition helps.** Dotting the fluctuating Navier–Stokes equation with u′ and averaging kills the fluctuating pressure-work inside incompressible interiors (leaving only transport divergence) and isolates the exact shear-production source term P (our own). Modeling the triple-velocity transport T′ and dissipation rate ε remains the central closure task (our own).

**Wikipedia:** [Turbulence kinetic energy](https://en.wikipedia.org/wiki/Turbulence_kinetic_energy). It says: “This process of production, transport and dissipation can be expressed as: Dk/Dt+∇⋅T′=P−ε.”

**Sources:**

- S. B. Pope, Turbulent Flows (2000).

### Boussinesq eddy-viscosity hypothesis closes shear stress via mean strain

**Remember:** Modeling −⟨u′<sub>i</sub> u′<sub>j</sub>⟩ = 2ν<sub>t</sub> S<sub>ij</sub> − (2/3)kδ<sub>ij</sub> collapses six Reynolds stresses into one scalar eddy viscosity ν<sub>t</sub>.

*Makes the theorem clean to state or prove.* Rank \#3230. MSC 76F10 (Shear flows and turbulence), 76F55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Boussinesq eddy-viscosity hypothesis models the deviatoric Reynolds stress tensor as linearly proportional to the mean rate-of-strain tensor S<sub>ij</sub> through a flow-dependent scalar turbulent (eddy) viscosity ν<sub>t</sub>.

**Problem.** Substituting eddy viscosity into the Reynolds-averaged Navier–Stokes equations restores the exact algebraic structure of laminar Navier–Stokes with effective viscosity ν + ν<sub>t</sub>, enabling practical engineering closures of turbulent shear flows.

**How the definition helps.** Replacing an unknown symmetric tensor with one scalar multiple of S<sub>ij</sub> reduces six unclosed stress fields to a single positive scalar while guaranteeing nonnegative turbulent shear production 2ν<sub>t</sub> S:S (our own). In swirling, strongly curved, or secondary-flow ducts where stress and strain eigenvectors misalign, linear eddy viscosity fails and full Reynolds-stress transport is needed (our own).

**Wikipedia:** [Boussinesq approximation](https://en.wikipedia.org/wiki/Boussinesq_approximation). It says: “Turbulence modeling and eddy viscosity: in modelling the turbulence Reynolds stresses, the Boussinesq approximation results in the use of an eddy viscosity concept.”

**Sources:**

- S. B. Pope, Turbulent Flows (2000).

### Monin–Obukhov length collapses stratified boundary layers onto z/L

**Remember:** Obukhov length L = −u\_\*³/(κg⟨w′θ′⟩/θ) collapses stratified surface wind and heat gradients onto functions of z/L.

*Makes the theorem clean to state or prove.* Rank \#3248. MSC 76F45 (Stratification effects in turbulence), 76F40. arXiv physics.ao-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Monin–Obukhov similarity theory nondimensionalizes height z in a stratified turbulent surface layer by the Obukhov length L, the height where buoyant TKE production equals mechanical shear production.

**Problem.** Dimensionless mean wind shear (κz/u\_\*) dU/dz and temperature gradient collapse onto universal functions φ<sub>m</sub>(z/L) and φ<sub>h</sub>(z/L), recovering the neutral log law as z/L → 0 and distinguishing unstable convection (L &lt; 0) from stably stratified layers (L &gt; 0).

**How the definition helps.** Applying Buckingham's Π theorem to the surface fluxes u\_\*, ⟨w′θ′⟩, and buoyancy g/θ yields z/L as the unique dimensionless stability coordinate governing the constant-flux surface layer (our own). Determining exact empirical shapes of φ<sub>m</sub>(z/L) and handling very stable nighttime regimes where turbulence collapses intermittently remain challenging (our own).

**Wikipedia:** [Monin–Obukhov similarity theory](https://en.wikipedia.org/wiki/Monin%E2%80%93Obukhov_similarity_theory). It says: “The Obukhov length L is a length parameter for the surface layer in the boundary layer, which characterizes the relative contributions to turbulent kinetic energy from buoyant production and shear production.”

**Sources:**

- A. S. Monin and A. M. Obukhov, Basic laws of turbulent mixing in the surface layer of the atmosphere, Tr. Geofiz. Inst. Akad. Nauk SSSR (1954).

### Direct numerical simulation grid counts scale as Re<sup>9/4</sup> in three dimensions

**Remember:** Resolving down to Kolmogorov scale η \~ L Re<sup>−3/4</sup> in each direction forces 3D DNS grid size N³ \~ (L/η)³ \~ Re<sup>9/4</sup>.

*True by definition.* Rank \#3819. MSC 76F65 (Direct numerical and large eddy simulation of turbulence), 76M22. arXiv physics.flu-dyn, physics.comp-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Direct numerical simulation (DNS) numerically integrates the unfiltered Navier–Stokes equations resolving every spatial and temporal turbulent scale from the outer integral length L down to the Kolmogorov microscale η = (ν³/ε)<sup>1/4</sup>.

**Problem.** Because the scale separation ratio L/η grows as Re<sup>3/4</sup>, a 3D DNS requires at least N³ \~ Re<sup>9/4</sup> spatial degrees of freedom (and \~Re³ space-time operations), proving quantitatively why model-free turbulence simulation hits a hard complexity wall at high Re.

**How the definition helps.** Substituting the cascade scaling ε \~ u′³/L into η = (ν³/ε)<sup>1/4</sup> immediately gives L/η \~ Re<sup>3/4</sup>, whose cube Re<sup>9/4</sup> counts the minimal 3D resolution cells needed (our own). Capturing near-wall streaks in bounded flows adds an extra Re scaling penalty, motivating filtered LES and hybrid RANS–LES methods (our own).

**Wikipedia:** [Direct numerical simulation](https://en.wikipedia.org/wiki/Direct_numerical_simulation). It says: “Since ε≈u′³/L, where u′ is the root mean square (RMS) of the velocity, the previous relations imply that a three-dimensional DNS requires a number of mesh points N³ satisfying N³≥Re<sup>9/4</sup>.”

**Sources:**

- P. Moin and K. Mahesh, Direct numerical simulation: a tool in turbulence research, Annu. Rev. Fluid Mech. (1998).

### Tollmien–Schlichting waves initiate boundary-layer transition to turbulence

**Remember:** Viscosity shifts wall-layer phase to destabilize Blasius flow into traveling Orr–Sommerfeld eigenmodes above Re<sub>c</sub>.

*Makes the theorem clean to state or prove.* Rank \#4531. MSC 76F06 (Transition to turbulence), 76E05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Tollmien–Schlichting (T–S) wave is the primary unstable two-dimensional streamwise traveling eigenmode of the Orr–Sommerfeld equation inside a laminar boundary layer or channel flow.

**Problem.** Even though a Blasius boundary layer has no inflection point and is inviscidly stable by Rayleigh's theorem, viscosity paradoxically creates a finite loop of unstable T–S waves that amplify downstream until 3D secondary instabilities break the layer into turbulence.

**How the definition helps.** Viscosity introduces a phase shift between streamwise and wall-normal velocity fluctuations inside the thin wall layer, turning Reynolds stress production −⟨u′v′⟩ dU/dy positive over a narrow band of wavenumbers (our own). Tracing receptivity from freestream noise to secondary Λ-vortex breakdown requires nonlinear parabolized stability equations (our own).

**Wikipedia:** [Tollmien–Schlichting wave](https://en.wikipedia.org/wiki/Tollmien%E2%80%93Schlichting_wave). It says: “Also, the T-S wave is defined as the most unstable eigen-mode of Orr–Sommerfeld equations.”

**Sources:**

- P. J. Schmid and D. S. Henningson, Stability and Transition in Shear Flows (2001).

### Prandtl's mixing length ties turbulent shear viscosity to local geometry

**Remember:** Setting ν<sub>t</sub> = ℓ<sub>m</sub>² \|dU/dy\| with wall distance ℓ<sub>m</sub> = κy directly integrates constant shear stress to the logarithmic wall law.

*Makes the theorem clean to state or prove.* Rank \#5455. MSC 76F10 (Shear flows and turbulence), 76F40. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Prandtl's mixing-length model expresses turbulent eddy viscosity in a shear layer as ν<sub>t</sub> = ℓ<sub>m</sub>² \|∂U/∂y\|, where the mixing length ℓ<sub>m</sub> is the typical transverse distance a fluid lump travels before blending with its surroundings.

**Problem.** Taking ℓ<sub>m</sub> = κy near a solid wall integrates constant wall shear τ<sub>w</sub> = ρ(κy dU/dy)² directly into von Kármán's logarithmic law of the wall, and constant ℓ<sub>m</sub> across free jets and wakes reproduces their exact self-similar spreading rates.

**How the definition helps.** Dimensionally matching eddy velocity u′ \~ ℓ<sub>m</sub> \|dU/dy\| removes velocity unknowns completely, leaving one algebraic closure that integrates by elementary calculus in canonical shear layers (our own). Because ℓ<sub>m</sub> must be prescribed by hand and vanishes where dU/dy = 0 (like pipe centerlines), general geometries require transport equations for k and ε (our own).

**Wikipedia:** [Mixing length model](https://en.wikipedia.org/wiki/Mixing_length_model). It says: “In fluid dynamics, the mixing length model is a method attempting to describe momentum transfer by turbulence Reynolds stresses within a Newtonian fluid boundary layer by means of an eddy viscosity.”

**Sources:**

- L. Prandtl, Bericht über Untersuchungen zur ausgebildeten Turbulenz, ZAMM (1925).

### Conserved buoyancy flux fixes turbulent convective plume rise and dilution

**Remember:** Conserving vertical buoyancy flux B<sub>0</sub> fixes turbulent plume width \~ z, speed \~ B<sub>0</sub><sup>1/3</sup> z<sup>−1/3</sup>, and rise height.

*Makes the theorem clean to state or prove.* Rank \#5478. MSC 76F35 (Convective turbulence), 76F25. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pure turbulent plume is a vertical convective flow driven solely by a steady source of buoyancy flux B<sub>0</sub> (such as a fire, hydrothermal vent, or volcanic eruption) entraining ambient fluid as it rises.

**Problem.** In an unstratified environment, conserving B<sub>0</sub> fixes plume radius linearly in height z and centerline velocity as B<sub>0</sub><sup>1/3</sup> z<sup>−1/3</sup>; in stable stratification N, Morton–Taylor–Turner scaling fixes maximum rise height universally as z<sub>max</sub> ∝ B<sub>0</sub><sup>1/4</sup> N<sup>−3/4</sup>.

**How the definition helps.** Once buoyancy flux B<sub>0</sub> replaces momentum flux as the conserved invariant, dimensional analysis with Taylor's entrainment law immediately solves the plume ODEs in exact power-law form (our own). Predicting turbulent plume bending in crosswinds and fountain collapse for negatively buoyant releases requires coupled 3D integral models (our own).

**Wikipedia:** [Plume (fluid dynamics)](https://en.wikipedia.org/wiki/Plume_%28fluid_dynamics%29). It says: “Jets and plumes deemed "pure" represent flows that are driven entirely by momentum and buoyancy, respectively.”

**Sources:**

- B. R. Morton, G. I. Taylor, and J. S. Turner, Turbulent gravitational convection from maintained and instantaneous sources, Proc. R. Soc. A (1956).

### Turbulent diffusion accelerates scalar mixing via super-molecular eddy stirring

**Remember:** Integrating Lagrangian velocity correlations gives Taylor dispersion \~ 2K<sub>T</sub> t and Richardson pair separation \~ εt³.

*Makes the theorem clean to state or prove.* Rank \#6306. MSC 76F25 (Turbulent transport, mixing). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Turbulent diffusion is the rapid transport of passive scalars, heat, or momentum by chaotic multiscale velocity fluctuations, governed on large times by Taylor's integral diffusivity K<sub>T</sub> = ∫<sub>0</sub><sup>∞</sup> ⟨v(0)v(t)⟩ dt and inside the inertial range by Richardson's pair-dispersion law ⟨r²⟩ ∝ ε t³.

**Problem.** Because eddies stretch tracer blobs exponentially across scales down to molecular diffusion, turbulent mixing proceeds orders of magnitude faster than molecular Brownian motion and grows super-diffusively as t³ during inertial pair separation.

**How the definition helps.** Shifting from instantaneous velocity fields to Lagrangian trajectory autocorrelations yields exact short-time ballistic (t²) and long-time diffusive (t) limits in one integral identity (our own). Closing nonlocal non-Fickian fluxes when eddy sizes match plume widths remains an active stochastic modeling problem (our own).

**Wikipedia:** [Turbulent diffusion](https://en.wikipedia.org/wiki/Turbulent_diffusion). It says: “Turbulent diffusion is the transport of mass, heat, or momentum within a system due to random and chaotic time dependent motions. It occurs much more rapidly than molecular diffusion.”

**Sources:**

- G. I. Taylor, Diffusion by continuous movements, Proc. London Math. Soc. (1921).

### Two-equation k–ω closure replaces dissipation by specific rate ω near walls

**Remember:** Swapping dissipation ε for inverse timescale ω \~ ε/k lets ν<sub>t</sub> = k/ω integrate straight through the viscous sublayer.

*Makes the theorem clean to state or prove.* Rank \#6332. MSC 76F60 (k-ε modeling in turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The k–ω turbulence model is a two-equation RANS closure solving transport PDEs for turbulence kinetic energy k and specific dissipation rate ω ∝ ε/k (having dimensions of inverse time), with eddy viscosity ν<sub>t</sub> = k/ω.

**Problem.** Integrating cleanly down to solid walls without empirical viscous damping functions gives substantially better predictions of adverse pressure gradients and boundary-layer separation than standard k–ε.

**How the definition helps.** Changing variables from ε to ω = ε/(β\* k) converts the wall-layer balance into an exact asymptotic solution ω \~ 6ν/(β y²) that recovers the viscous sublayer naturally (our own). Because pure k–ω is overly sensitive to freestream ω values, Menter's SST blend switches to k–ε away from walls (our own).

**Wikipedia:** [K–omega turbulence model](https://en.wikipedia.org/wiki/K%E2%80%93omega_turbulence_model). It says: “The model attempts to predict turbulence by two partial differential equations for two variables, k and ω, with the first variable being the turbulence kinetic energy (k) while the second (ω) is the specific rate of dissipation.”

**Sources:**

- D. C. Wilcox, Reassessment of the scale-determining equation for advanced turbulence models, AIAA J. (1988).

### Taylor microscale links viscous dissipation directly to velocity gradients

**Remember:** Fitting an osculating parabola to the correlation peak defines λ, yielding exact isotropic dissipation ε = 15ν u′²/λ².

*True by definition.* Rank \#7219. MSC 76F05 (Isotropic turbulence; homogeneous turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Taylor microscale λ is the intermediate turbulent length scale defined by the curvature of the longitudinal velocity autocorrelation f(r) at r = 0 via f″(0) = −1/λ², scaling as λ/L \~ Re<sup>−1/2</sup>.

**Problem.** In homogeneous isotropic turbulence, the Taylor microscale directly relates rms velocity fluctuation u′ to exact energy dissipation ε = 15ν u′²/λ² and defines the universal Taylor-scale Reynolds number Re\_λ = u′λ/ν.

**How the definition helps.** Expanding the two-point correlation ⟨u(x)u(x + r)⟩ to second order equates its curvature at zero separation to the mean-square gradient ⟨(∂u/∂x)²⟩, which isotropic tensor symmetry ties directly to dissipation ε (our own). Unlike the Kolmogorov scale η, λ is not a single eddy size but an intermediate gradient scale blending inertial and dissipative ranges (our own).

**Wikipedia:** [Taylor microscale](https://en.wikipedia.org/wiki/Taylor_microscale). It says: “Calculation of the Taylor microscale is not entirely straightforward, requiring formation of certain flow correlation function(s), then expanding in a Taylor series and using the first non-zero term to characterize an osculating parabola.”

**Sources:**

- G. I. Taylor, Statistical theory of turbulence, Proc. R. Soc. A (1935).

### Laminar flame speed anchors turbulent premixed burning velocity scaling

**Remember:** Balancing thermal diffusion α against reaction rate ω̇ fixes intrinsic flame speed s<sub>L</sub> \~ √(αω̇) to scale turbulent burning.

*Makes the theorem clean to state or prove.* Rank \#7241. MSC 76F80 (Turbulent combustion; reactive turbulence), 80A25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The laminar flame speed s<sub>L</sub> is the intrinsic speed at which an unstretched planar premixed flame propagates into quiescent reactants, scaling with thermal diffusivity α and reaction rate ω̇ as s<sub>L</sub> \~ √(α ω̇).

**Problem.** Normalizing turbulent velocity fluctuation u′ by s<sub>L</sub> gives Damköhler's wrinkled-flame burning law s<sub>T</sub> / s<sub>L</sub> ≈ 1 + A<sub>T</sub>/A<sub>0</sub> (growing with flame surface wrinkling area) and anchors every premixed combustion regime diagram.

**How the definition helps.** Solving the 1D convection–diffusion–reaction eigenvalue problem fixes s<sub>L</sub> as a pure mixture property independent of flow geometry, providing the canonical speed scale for turbulent flame propagation (our own). Capturing flame-stretch Markstein lengths and Darrieus–Landau hydrodynamic flame instabilities requires coupling s<sub>L</sub> to front curvature and thermal expansion (our own).

**Wikipedia:** [Laminar flame speed](https://en.wikipedia.org/wiki/Laminar_flame_speed). It says: “Laminar flame speed is an intrinsic characteristic of premixed combustible mixtures. It is the speed at which an un-stretched laminar flame will propagate through a quiescent mixture of unburned reactants.”

**Sources:**

- F. A. Williams, Combustion Theory (1985).

### Turbulent entrainment closes shear-edge inflow proportionally to stream speed

**Remember:** Taylor's entrainment assumption u<sub>e</sub> = α U closes turbulent jet, plume, and gravity-current dilution in one scalar constant.

*Makes the theorem clean to state or prove.* Rank \#8386. MSC 76F25 (Turbulent transport, mixing), 76F10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Turbulent entrainment is the transport of ambient irrotational fluid across a turbulent/non-turbulent interface into a jet, plume, or gravity current, parameterized by Taylor's entrainment velocity u<sub>e</sub> = α U proportional to the local mean velocity U.

**Problem.** Assuming constant entrainment coefficient α immediately turns integral mass, momentum, and buoyancy conservation into closed power-law ODEs that predict exact linear width growth and dilution rates of turbulent jets and plumes.

**How the definition helps.** Collapsing intricate engulfment and nibbling across the fractal shear interface into one dimensionless ratio α = u<sub>e</sub>/U reduces 3D turbulent mixing zones to elementary 1D ODEs (our own). Explaining how α depends on local Richardson number in stratified oceans and atmospheres requires resolving small-scale interfacial mixing (our own).

**Wikipedia:** [Entrainment (hydrodynamics)](https://en.wikipedia.org/wiki/Entrainment_%28hydrodynamics%29). It says: “In hydrodynamics, entrainment is the transport of fluid across an interface between two bodies by a shear-induced turbulent flow. Entrainment is important in turbulent jets, plumes, and gravity currents.”

**Sources:**

- B. R. Morton, G. I. Taylor, and J. S. Turner, Turbulent gravitational convection from maintained and instantaneous sources, Proc. R. Soc. A (1956).

### Thin premixed flame interfaces collapse reactive turbulence to front tracking

**Remember:** Confining exothermic chemistry to a thin propagating surface reduces turbulent premixed combustion to the G-equation.

*Makes the theorem clean to state or prove.* Rank \#8405. MSC 76F80 (Turbulent combustion; reactive turbulence), 80A25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A premixed flame is a self-sustaining exothermic reaction wave propagating through a homogeneous fuel–oxidizer mixture, whose chemistry concentrates in a thin interfacial front separating unburned reactants from hot products.

**Problem.** In the thin-flamelet regime, turbulent premixed combustion collapses from dozens of stiff species PDEs to a single Hamilton–Jacobi level-set PDE (the G-equation ∂G/∂t + u·∇G = s<sub>L</sub> \|∇G\|) tracking the corrugated flame front.

**How the definition helps.** Exploiting the thinness of the reaction zone turns multi-species reaction–diffusion into normal-front propagation at speed s<sub>L</sub> advected by turbulent velocity u (our own). Accounting for thermal expansion across the front and flame-cusp extinction at high turbulence intensity requires coupling the G-equation back to variable-density Navier–Stokes (our own).

**Wikipedia:** [Premixed flame](https://en.wikipedia.org/wiki/Premixed_flame). It says: “The majority of the chemical transformation in such a combustion process occurs primarily in a thin interfacial region which separates the unburned and the burned gases.”

**Sources:**

- N. Peters, Turbulent Combustion (2000).

### Trace polymer additives suppress near-wall turbulence up to Virk's asymptote

**Remember:** Stretching dilute long-chain polymers absorbs near-wall vortex energy, cutting turbulent pipe drag by up to 80%.

*Makes the theorem clean to state or prove.* Rank \#9299. MSC 76F70 (Control of turbulent flows), 76A10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Toms effect (polymer drag reduction) is the dramatic suppression of turbulent skin-friction drag in pipe and boundary-layer flows achieved by adding parts-per-million concentrations of high-molecular-weight flexible polymers.

**Problem.** Trace elastic additives thicken the buffer layer and push the mean velocity profile upward toward Virk's universal maximum drag-reduction asymptote without noticeably increasing bulk shear viscosity.

**How the definition helps.** In extensional regions between near-wall streamwise vortices, polymers uncoil once local Weissenberg number exceeds O(1), converting vortex-stretching kinetic energy into elastic tension and damping turbulent bursts (our own). Deriving Virk's universal asymptotic slope from viscoelastic Navier–Stokes equations (FENE-P / elastoinertial turbulence) remains an active research frontier (our own).

**Wikipedia:** [Drag reducing agent](https://en.wikipedia.org/wiki/Drag_reducing_agent). It says: “Drag-reducing agents (DRA) or drag-reducing polymers (DRP) are additives in pipelines that reduce turbulence in a pipe. Usually used in petroleum pipelines, they increase the pipeline capacity by reducing turbulency and increasing laminar flow.”

**Sources:**

- P. S. Virk, Drag reduction fundamentals, AIChE J. (1975).

### Turbulent Prandtl number compares eddy momentum to eddy heat diffusivity

**Remember:** Defining Pr<sub>t</sub> = ν<sub>t</sub>/α<sub>t</sub> decouples turbulent thermal transport from molecular Pr, collapsing boundary layers near Pr<sub>t</sub> ≈ 0.85.

*True by definition.* Rank \#10194. MSC 76F25 (Turbulent transport, mixing), 76F55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The turbulent Prandtl number Pr<sub>t</sub> = ν<sub>t</sub> / α<sub>t</sub> is the dimensionless ratio of turbulent eddy viscosity (momentum eddy diffusivity) to turbulent thermal eddy diffusivity.

**Problem.** Whereas molecular Prandtl numbers vary by six orders of magnitude from liquid metals to oils, the turbulent Prandtl number stays near 0.85 in wall-bounded flows, immediately closing mean energy equations once eddy viscosity ν<sub>t</sub> is known.

**How the definition helps.** Dividing momentum and heat eddy diffusivities cancels their common dependence on turbulent eddy size and velocity scale, leaving an O(1) structural ratio (our own). In strongly stratified flows or liquid metals at very low Peclet numbers, buoyancy and molecular conduction cause Pr<sub>t</sub> to vary substantially with Richardson number (our own).

**Wikipedia:** [Turbulent Prandtl number](https://en.wikipedia.org/wiki/Turbulent_Prandtl_number). It says: “The turbulent Prandtl number (Prt) is a non-dimensional term defined as the ratio between the momentum eddy diffusivity and the heat transfer eddy diffusivity.”

**Sources:**

- W. M. Kays, Turbulent Prandtl number—where are we?, J. Heat Transfer (1994).

### Streamwise vortex generators mix outer momentum down to delay turbulent stall

**Remember:** Small wall vanes shed streamwise vortices that pull high-speed outer air into the boundary layer to prevent separation.

*Makes the theorem clean to state or prove.* Rank \#10950. MSC 76F70 (Control of turbulent flows), 76D55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A vortex generator is a small passive aerodynamic vane mounted inside a turbulent boundary layer to shed coherent streamwise vortices that enhance wall-normal momentum exchange.

**Problem.** Replenishing depleted near-wall momentum keeps wall shear positive far longer into an adverse pressure gradient, raising maximum airfoil lift and delaying turbulent stall at a tiny parasitic drag penalty.

**How the definition helps.** Embedding longitudinal swirl inside the outer half of the boundary layer converts tiny vane lift into persistent large-scale cross-stream mixing that re-energizes the wall layer downstream (our own). Optimizing vane height below boundary-layer thickness δ (sub-boundary-layer micro-vortex generators) minimizes cruise drag while retaining stall suppression (our own).

**Wikipedia:** [Vortex generator](https://en.wikipedia.org/wiki/Vortex_generator). It says: “When the airfoil or the body is in motion relative to the air, the VG creates a vortex, which, by removing some part of the slow-moving boundary layer in contact with the airfoil surface, delays local flow separation and aerodynamic stalling.”

**Sources:**

- J. C. Lin, Review of research on low-profile vortex generators to control boundary-layer separation, Prog. Aerosp. Sci. (2002).

### Wall units collapse turbulent wall profiles to a logarithm

**Remember:** Scaling velocity by friction speed u\_τ = √(τ<sub>w</sub>/ρ) and distance by ν/u\_τ forces the overlap layer to be logarithmic.

*Makes the theorem clean to state or prove.* Rank \#12480. MSC 76F40 (Turbulent boundary layers). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Near a solid wall with shear stress τ<sub>w</sub>, friction velocity is u\_τ = √(τ<sub>w</sub>/ρ), dimensionless wall distance is y⁺ = y u\_τ/ν, and dimensionless mean speed is u⁺ = U/u\_τ.

**Problem.** In the overlap region of a high-Reynolds-number turbulent boundary layer (y⁺ ≫ 1, y/δ ≪ 1), dimensionless velocity obeys the universal logarithmic law of the wall u⁺ = (1/κ) ln y⁺ + B.

**How the definition helps.** Matching the inner law u⁺ = f(y⁺) to the outer velocity-defect law (U<sub>∞</sub> − U)/u\_τ = g(y/δ) requires y⁺ f′(y⁺) to be constant independent of both scales (our own). Integrating f′(y⁺) = 1/(κ y⁺) immediately yields the universal logarithm (our own).

**Wikipedia:** [Law of the wall](https://en.wikipedia.org/wiki/Law_of_the_wall). It says: “the law of the wall (also known as the logarithmic law of the wall) states that the average velocity of a turbulent flow at a certain point is proportional to the logarithm of the distance from that point to the "wall”

**Sources:**

- T. von Kármán, Mechanische Ähnlichkeit und Turbulenz (1930).

### Density weighting cancels compressible turbulence cross terms

**Remember:** Favre mean U = E\[ρu\]/E\[ρ\] makes E\[ρu′\] = 0, eliminating messy density-velocity cross terms in averages.

*True by definition.* Rank \#13010. MSC 76F50 (Compressibility effects in turbulence). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For density ρ with positive mean E\[ρ\], the Favre mean velocity is the density-weighted mean U = E\[ρu\]/E\[ρ\]. The Favre fluctuation is u′ = u − U.

**Problem.** For every pair of components i and j, E\[ρuᵢuⱼ\] = E\[ρ\]UᵢUⱼ + E\[ρu′ᵢu′ⱼ\].

**How the definition helps.** The definition gives E\[ρu′\] = E\[ρu\] − E\[ρ\]U = 0, so the density-weighted fluctuation has zero mean. Expanding u = U + u′ then gives two mixed terms, each a constant times E\[ρu′\], which is zero (our own). With the ordinary mean only E\[u′\] vanishes, so E\[ρu′\] survives as an extra term.

**Wikipedia:** [Favre averaging](https://en.wikipedia.org/wiki/Favre_averaging). It says: “Favre averaging is the density-weighted averaging method”

**Sources:**

- [A. J. Favre, The Equations of Compressible Turbulent Gases (1965).](https://doi.org/10.21236/ad0622097)

### Circulation fixes 2D inviscid lift independent of airfoil shape

**Remember:** Defining circulation Γ = ∮ u·dl around any enclosing loop fixes steady 2D inviscid lift as L′ = ρ U<sub>∞</sub> Γ.

*True by definition.* Rank \#2672. MSC 76G25 (General aerodynamics and subsonic flows), 76B10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The circulation around a two-dimensional body is the line integral Γ = ∮ u · dl of the fluid velocity along any closed contour enclosing the body.

**Problem.** In steady, unseparated, incompressible inviscid flow around a two-dimensional body moving at uniform speed U<sub>∞</sub>, the lift per unit span equals ρ U<sub>∞</sub> Γ regardless of cross-sectional shape.

**How the definition helps.** By Kelvin’s circulation invariance, any outer contour gives the same Γ, so moving the momentum-balance contour to infinity turns the surface pressure integral directly into ρ U<sub>∞</sub> Γ (our own). The hard work is showing the far-field multipole expansion decays fast enough that only the vortex dipole term survives.

**Wikipedia:** [Kutta–Joukowski theorem](https://en.wikipedia.org/wiki/Kutta%E2%80%93Joukowski_theorem). It says: “The Kutta–Joukowski theorem is a fundamental theorem in aerodynamics that relates the lift per unit span of an airfoil (and any two-dimensional body, including circular cylinders) translating in a uniform fluid at constant speed to the circulation of the velocity field, under conditions where the flow in the body-fixed frame is steady and unseparated.”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)

### Inviscid potential reversibility forces zero steady body drag

**Remember:** Steady incompressible irrotational flow without wake shedding has time-reversal symmetry, forcing zero drag.

*Rules out counterexamples.* Rank \#3839. MSC 76G25 (General aerodynamics and subsonic flows), 76B99. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Inviscid potential flow assumes zero viscosity and zero vorticity everywhere outside a closed body moving steadily through an unbounded incompressible fluid.

**Problem.** Under steady, incompressible, inviscid, irrotational flow without circulation or separation, the total drag force on any closed body is identically zero (d’Alembert’s paradox).

**How the definition helps.** Because Laplace’s equation and Bernoulli’s pressure formula are invariant under velocity reversal u ↦ −u, no net energy can be dissipated into the fluid, forcing drag to vanish (our own). Resolving the paradox requires introducing viscosity and thin boundary layers that shed wakes.

**Wikipedia:** [D'Alembert's paradox](https://en.wikipedia.org/wiki/D%27Alembert%27s_paradox). It says: “D'Alembert proved that – for incompressible and inviscid potential flow – the drag force is zero on a body moving with constant velocity relative to (and simultaneously through) the fluid.”

**Sources:**

- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)
- L. Prandtl, Essentials of Fluid Dynamics (1952)

### Joukowsky conformal map reduces airfoil flow to a cylinder

**Remember:** The conformal map z = ζ + c<sup>2</sup>/ζ turns an off-center circle into a cambered airfoil with cylinder potential flow.

*True by definition.* Rank \#5498. MSC 76G25 (General aerodynamics and subsonic flows), 76M40. arXiv physics.flu-dyn, math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Joukowsky transform is the conformal map z = ζ + c<sup>2</sup>/ζ sending the exterior of a circle passing through ζ = c and enclosing ζ = −c onto the exterior of a cambered airfoil with a cusped trailing edge.

**Problem.** Exact two-dimensional incompressible potential flow, circulation, and lift around any Joukowsky airfoil follow in closed form from elementary flow past a circular cylinder.

**How the definition helps.** Because conformal maps preserve harmonic functions and tangency at boundaries, pulling back the known cylinder complex potential immediately solves Laplace’s equation outside the airfoil (our own). The remaining work is setting cylinder circulation to keep velocity finite at the critical point ζ = c.

**Wikipedia:** [Joukowsky transform](https://en.wikipedia.org/wiki/Joukowsky_transform). It says: “In applied mathematics, the Joukowsky transform (sometimes transliterated Joukovsky, Joukowski or Zhukovsky) is a conformal map historically used to understand some principles of airfoil design.”

**Sources:**

- L. M. Milne-Thomson, Theoretical Aerodynamics (1958)
- J. D. Anderson, Fundamentals of Aerodynamics (2017)

### Added-mass tensor packs unsteady fluid reaction into inertia

**Remember:** Defining the added-mass tensor from unit-speed potentials turns unsteady inviscid fluid forces into kinetic energy.

*True by definition.* Rank \#7263. MSC 76G25 (General aerodynamics and subsonic flows), 76B99, 74F10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The added-mass (virtual-mass) tensor M<sub>ij</sub> = −ρ ∫ φ<sub>i</sub> (∂φ<sub>j</sub>/∂n) dS assigns an effective inertia matrix to a rigid body accelerating through an inviscid fluid via the unit-velocity potential fields φ<sub>i</sub>.

**Problem.** The net hydrodynamic force on a rigid body accelerating in an unbounded inviscid fluid equals −M a, governed by a symmetric positive-definite kinetic-energy quadratic form.

**How the definition helps.** Green’s second identity makes M<sub>ij</sub> symmetric immediately, collapsing unsteady surface pressure integrals into Lagrangian mechanics with total mass m I + M (our own). The computational work is solving the exterior Neumann Laplace problem for each unit translation and rotation mode.

**Wikipedia:** [Added mass](https://en.wikipedia.org/wiki/Added_mass). It says: “In general, the added mass is a second-order tensor, relating the fluid acceleration vector to the resulting force vector on the body.”

**Sources:**

- J. N. Newman, Marine Hydrodynamics (1977)
- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)

### Actuator-disk pressure jump fixes Betz’s 16/27 wind power limit

**Remember:** Idealizing a rotor as a zero-thickness actuator disk caps open-flow wind power extraction at 16/27.

*True by definition.* Rank \#9325. MSC 76G25 (General aerodynamics and subsonic flows), 76B99. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An actuator disk models a rotor or propeller as an infinitesimally thin permeable surface across which pressure jumps discontinuously while axial velocity remains continuous.

**Problem.** No open-flow wind turbine, regardless of blade geometry, can extract more than 16/27 (about 59.3%) of the kinetic energy flux passing through its swept disk area.

**How the definition helps.** Replacing blade details with a single pressure-jump disk reduces 3D rotor aerodynamics to 1D mass, momentum, and Bernoulli conservation, yielding power proportional to a(1−a)<sup>2</sup> whose maximum is 16/27 at a = 1/3 (our own). The subtle step is matching thrust from the pressure jump to the far-wake momentum deficit.

**Wikipedia:** [Betz's law](https://en.wikipedia.org/wiki/Betz%27s_law). It says: “The law is derived from the principles of conservation of mass and momentum of the air stream flowing through an idealized "actuator disk" that extracts energy from the wind stream. According to Betz's law, no wind turbine of any mechanism can capture more than 16/27 (59.3%) of the kinetic energy in wind.”

**Sources:**

- A. Betz, Introduction to the Theory of Flow Machines (1966)
- M. O. L. Hansen, Aerodynamics of Wind Turbines (2015)

### Aerodynamic center keeps airfoil pitching moment invariant

**Remember:** Choosing the reference point where dC<sub>m</sub>/dC<sub>L</sub> = 0 decouples pitching moment from angle-of-attack changes.

*True by definition.* Rank \#10220. MSC 76G25 (General aerodynamics and subsonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The aerodynamic center of an airfoil is the chordwise reference point about which the pitching moment coefficient C<sub>m</sub> has zero derivative with respect to the lift coefficient C<sub>L</sub> (equivalently, angle of attack).

**Problem.** In thin-airfoil subsonic theory, every airfoil has its aerodynamic center fixed at the quarter-chord point, so incremental lift from changing angle of attack acts there without shifting the pitching moment.

**How the definition helps.** Shifting the moment origin cancels the linear α-dependence of the moment arm, avoiding the singular travel of the center of pressure as lift crosses zero (our own). The analytical work is evaluating Glauert’s Fourier moments to locate the invariant point at c/4.

**Wikipedia:** [Aerodynamic center](https://en.wikipedia.org/wiki/Aerodynamic_center). It says: “The aerodynamic center is the point at which the pitching moment coefficient for the airfoil does not vary with lift coefficient (i.e. angle of attack), making analysis simpler.”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- I. H. Abbott and A. E. von Doenhoff, Theory of Wing Sections (1959)

### Oswald span efficiency proves elliptic lift minimizes induced drag

**Remember:** Defining span efficiency e relative to elliptic lift makes C<sub>Di</sub> = C<sub>L</sub><sup>2</sup>/(π e AR) minimal at e = 1.

*True by definition.* Rank \#10967. MSC 76G25 (General aerodynamics and subsonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Oswald efficiency number e is the dimensionless ratio comparing the lift-induced drag of an elliptic spanwise lift distribution to that of a given finite wing of the same lift and aspect ratio AR.

**Problem.** Among all planar finite wings of fixed span and total lift, the elliptic circulation distribution uniquely minimizes induced drag with e = 1, giving C<sub>Di</sub> = C<sub>L</sub><sup>2</sup>/(π AR).

**How the definition helps.** Expanding spanwise circulation in a Fourier sine series puts total lift into the first mode A<sub>1</sub> alone while induced drag sums n A<sub>n</sub><sup>2</sup>, so e = \[1 + ∑<sub>n≥2</sub> n(A<sub>n</sub>/A<sub>1</sub>)<sup>2</sup>\]<sup>−1</sup> ≤ 1 by inspection (our own). The setup work is writing Prandtl’s lifting-line downwash integral in angular span coordinates.

**Wikipedia:** [Oswald efficiency number](https://en.wikipedia.org/wiki/Oswald_efficiency_number). It says: “The Oswald efficiency, similar to the span efficiency, is a correction factor that represents the change in drag with lift of a three-dimensional wing or airplane, as compared with an ideal wing having the same aspect ratio and an elliptical lift distribution.”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- H. Glauert, The Elements of Aerofoil and Airscrew Theory (1926)

### Prandtl–Glauert scaling maps subsonic flow to Laplace’s PDE

**Remember:** Stretching streamwise x by 1/√(1 − M<sub>∞</sub>²) turns linearized subsonic compressible flow back into Laplace's PDE.

*True by definition.* Rank \#11584. MSC 76G25 (General aerodynamics and subsonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For subsonic freestream Mach number M<sub>∞</sub> &lt; 1, the Prandtl–Glauert transformation defines β = √(1 − M<sub>∞</sub>²) and rescales streamwise position to x̄ = x/β (with ȳ = y, z̄ = z) and perturbation potential accordingly.

**Problem.** Every linearized steady subsonic compressible potential flow around a thin airfoil maps to an incompressible Laplace flow, amplifying pressure and lift coefficients by the exact factor 1/√(1 − M<sub>∞</sub>²).

**How the definition helps.** The linearized subsonic potential equation is β²φ<sub>xx</sub> + φ<sub>yy</sub> + φ<sub>zz</sub> = 0, so setting x̄ = x/β absorbs β² directly into ∂²/∂x̄² and yields Δφ = 0 (our own). Differentiating back in x brings out the 1/β compressibility factor automatically (our own).

**Wikipedia:** [Prandtl–Glauert transformation](https://en.wikipedia.org/wiki/Prandtl%E2%80%93Glauert_transformation). It says: “The small-disturbance potential equation then transforms to the Laplace equation”

**Sources:**

- H. Glauert, The Effect of Compressibility on the Lift of an Aerofoil (1928).

### Critical Mach number locates transonic onset from subsonic pressure

**Remember:** Defining M<sub>cr</sub> where peak airfoil suction first hits local Mach 1 predicts shock onset from subsonic C<sub>p,min</sub>.

*True by definition.* Rank \#11605. MSC 76G25 (General aerodynamics and subsonic flows), 76H05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The critical Mach number M<sub>cr</sub> of an airfoil or wing is the lowest freestream Mach number at which the local flow speed first reaches Mach 1 at some point on the surface.

**Problem.** Intersecting the Prandtl–Glauert compressibility curve for minimum surface pressure coefficient C<sub>p,min</sub>(M<sub>∞</sub>) with the sonic pressure coefficient C<sub>p,cr</sub>(M<sub>∞</sub>) determines M<sub>cr</sub> before any shock forms.

**How the definition helps.** Because the flow remains completely subsonic and isentropic up to M<sub>cr</sub>, purely subsonic potential calculations pinpoint the exact boundary of shock-free flight (our own). Above M<sub>cr</sub>, supersonic pockets appear and nonlinear transonic equations become unavoidable.

**Wikipedia:** [Critical Mach number](https://en.wikipedia.org/wiki/Critical_Mach_number). It says: “An important speed which the aircraft flies through just before reaching cruising speed occurs when the air flowing over the wing reaches the speed of sound. It is known as the critical Mach number (Mcr).”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)

### Horseshoe vortex skeleton captures finite-wing downwash algebraically

**Remember:** Replacing a finite wing by one bound filament plus two trailing tip vortices yields 3D downwash directly.

*True by definition.* Rank \#12258. MSC 76G25 (General aerodynamics and subsonic flows), 76B47. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A horseshoe vortex consists of a straight bound vortex filament along the wing span joined at both tips to two semi-infinite trailing vortex filaments extending downstream.

**Problem.** By Helmholtz’s vortex theorems, a lifting finite wing must shed trailing vorticity whose induced downwash tilts the local flow and generates lift-induced drag.

**How the definition helps.** Superposing Biot–Savart fields of three straight filaments avoids solving a 3D PDE while automatically respecting zero vortex divergence at the wingtips (our own). Refining the approximation distributes many nested horseshoe vortices across the span.

**Wikipedia:** [Horseshoe vortex](https://en.wikipedia.org/wiki/Horseshoe_vortex). It says: “The horseshoe vortex model is a simplified representation of the vortex system present in the flow of air around a wing. This vortex system is modelled by the bound vortex (bound to the wing) and two trailing vortices, therefore having a shape vaguely reminiscent of a horseshoe.”

**Sources:**

- J. Katz and A. Plotkin, Low-Speed Aerodynamics (2001)
- J. D. Anderson, Fundamentals of Aerodynamics (2017)

### Converging–diverging throat enables smooth sonic transition

**Remember:** The area–velocity law dA/A = (M<sup>2</sup> − 1) du/u forces smooth sonic acceleration to occur at a minimum throat.

*True by definition.* Rank \#6352. MSC 76H05 (Transonic flows), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A de Laval nozzle is a converging–diverging duct whose cross-sectional area A(x) reaches a strict minimum (the throat) between an intake and an expanding exhaust.

**Problem.** For steady quasi-one-dimensional isentropic gas flow, accelerating continuously from subsonic (M &lt; 1) to supersonic (M &gt; 1) is impossible without a sonic throat where dA = 0 and M = 1.

**How the definition helps.** Combining mass conservation d(ρuA)=0 with Euler momentum and sound speed yields dA/A = (M<sup>2−1</sup>) du/u, whose sign flips at M = 1 so du &gt; 0 demands dA &lt; 0 upstream and dA &gt; 0 downstream (our own). Real design work adjusts wall contours to avoid oblique shocks in the diverging section.

**Wikipedia:** [De Laval nozzle](https://en.wikipedia.org/wiki/De_Laval_nozzle). It says: “A de Laval nozzle (or convergent–divergent nozzle, CD nozzle or con–di nozzle) is a tube that is pinched in the middle with a rapid convergence and gradual divergence. It is used to accelerate a compressible fluid to supersonic speeds in the axial (thrust) direction, by converting the thermal energy of the flow into kinetic energy.”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)

### Whitcomb area rule maps 3D transonic drag to axial area A(x)

**Remember:** Equating a 3D wing-body to a body of revolution with the same area distribution A(x) collapses transonic wave drag.

*True by definition.* Rank \#8426. MSC 76H05 (Transonic flows), 76J20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Whitcomb transonic area rule characterizes a slender three-dimensional aircraft near Mach 1 by its axial cross-sectional area distribution A(x) normal to the flight direction.

**Problem.** Two slender configurations with identical smooth axial area distributions A(x) experience the same far-field transonic wave drag, so waisting the fuselage where wings attach sharply cuts peak drag.

**How the definition helps.** In the transonic far field, cross-flow multipoles decay rapidly leaving only the axisymmetric line-source strength proportional to A′(x), quotienting out transverse geometry (our own). Finding the optimal A(x) then becomes a 1D variational problem.

**Wikipedia:** [Area rule](https://en.wikipedia.org/wiki/Area_rule). It says: “The Whitcomb area rule, named after a US National Advisory Committee for Aeronautics (NACA) engineer Richard Whitcomb and also called the transonic area rule, is a design procedure used to reduce an aircraft's drag at transonic speeds which occur between about Mach 0.75 and 1.2.”

**Sources:**

- R. T. Whitcomb, A Study of the Zero-Lift Drag-Rise Characteristics of Wing-Body Combinations Near the Speed of Sound (1956)
- J. D. Cole and L. P. Cook, Transonic Aerodynamics (1986)

### Sonic choking caps duct mass flux independent of back pressure

**Remember:** Reaching M = 1 at a throat blocks upstream acoustic signals and locks mass flow at its maximum value.

*True by definition.* Rank \#9344. MSC 76H05 (Transonic flows), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Choked flow is the limiting compressible duct regime in which the fluid reaches local sonic velocity (M = 1) at the minimum-area constriction.

**Problem.** Once a constriction is choked, lowering downstream back pressure cannot increase the mass flow rate for fixed upstream stagnation pressure and temperature.

**How the definition helps.** At M = 1 the upstream-propagating acoustic speed u − c vanishes, cutting off information from downstream pressure drops so throat density and speed stay frozen (our own). The algebra evaluates maximum ρ u at M = 1 from isentropic stagnation relations.

**Wikipedia:** [Choked flow](https://en.wikipedia.org/wiki/Choked_flow). It says: “Choked flow is a limiting condition where the mass flow cannot increase with a further decrease in the downstream pressure environment for a fixed upstream pressure and temperature.”

**Sources:**

- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)
- J. D. Anderson, Modern Compressible Flow (2003)

### Wing sweep scales effective transonic Mach number by cos Λ

**Remember:** Splitting freestream velocity into spanwise and normal parts lowers an infinite swept wing’s Mach number by cos Λ.

*True by definition.* Rank \#10248. MSC 76H05 (Transonic flows), 76G25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Sweeping a wing backward or forward by angle Λ decomposes the freestream Mach number M<sub>∞</sub> into a spanwise component M<sub>∞</sub> sin Λ and a chordwise normal component M<sub>n</sub> = M<sub>∞</sub> cos Λ.

**Problem.** In inviscid flow past an infinite constant-chord swept wing, the pressure distribution and shock onset depend only on the reduced normal Mach number M<sub>∞</sub> cos Λ, delaying transonic drag rise by sec Λ.

**How the definition helps.** Translation invariance along the span makes spanwise velocity uniform and decoupled from pressure, reducing the 3D compressible equations to 2D flow at M<sub>∞</sub> cos Λ (our own). Practical design still handles root and tip junctions where spanwise symmetry breaks.

**Wikipedia:** [Swept wing](https://en.wikipedia.org/wiki/Swept_wing). It says: “Wing sweep at high speeds was first investigated in Germany as early as 1935 by Albert Betz and Adolph Busemann, finding application just before the end of the Second World War. It has the effect of delaying the shock waves and accompanying aerodynamic drag rise caused by fluid compressibility near the speed of sound, improving performance.”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- D. Küchemann, The Aerodynamic Design of Aircraft (1978)

### Wave drag isolates inviscid shock-entropy loss from skin friction

**Remember:** Separating shock-induced wave drag from viscous friction explains why inviscid supersonic bodies feel drag.

*True by definition.* Rank \#10980. MSC 76H05 (Transonic flows), 76J20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Wave drag is the inviscid component of aerodynamic pressure drag generated by shock waves and irreversible entropy production (or radiated acoustic energy) in transonic and supersonic flows.

**Problem.** Unlike subsonic inviscid flow where d’Alembert’s paradox gives zero drag, steady inviscid transonic and supersonic flows produce strictly positive wave drag proportional to shock entropy increase.

**How the definition helps.** Splitting total drag into viscous friction, vortex induced drag, and wave drag links wave drag directly to the far-field momentum flux of radiated waves and Oswatitsch’s shock-entropy integral (our own). Computing wave drag still requires tracking shock geometry or linearized wave fields.

**Wikipedia:** [Wave drag](https://en.wikipedia.org/wiki/Wave_drag). It says: “In aeronautics, wave drag is a component of the aerodynamic drag on aircraft wings and fuselage, propeller blade tips and projectiles moving at transonic and supersonic speeds, due to the presence of shock waves. Wave drag is independent of viscous effects”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- J. D. Anderson, Modern Compressible Flow (2003)

### Prandtl–Glauert sonic blow-up proves transonic flow is nonlinear

**Remember:** The (1 − M<sup>2</sup>)<sup>−1/2</sup> blow-up at M = 1 proves linear potential scaling breaks down and nonlinear terms dominate.

*Rules out counterexamples.* Rank \#11960. MSC 76H05 (Transonic flows), 76G25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Prandtl–Glauert singularity is the divergence of linearized compressible pressure scaling C<sub>p</sub> = C<sub>p0</sub>/√(1 − M<sub>∞</sub><sup>2</sup>) as the freestream Mach number M<sub>∞</sub> approaches 1.

**Problem.** Because linear perturbation pressure blows up at M<sub>∞</sub> = 1, steady transonic flow cannot be linearized around M<sub>∞</sub> = 1 and must retain the nonlinear streamwise term (γ+1) φ<sub>x</sub> φ<sub>xx</sub>.

**How the definition helps.** Checking the order of dropped nonlinear terms against the vanishing coefficient (1 − M<sub>∞</sub><sup>2</sup>) shows they become dominant as M<sub>∞</sub> → 1, immediately ruling out linear perturbation theory (our own). Rescaling lateral coordinates then yields the nonlinear Kármán–Guderley transonic small-disturbance PDE.

**Wikipedia:** [Prandtl–Glauert singularity](https://en.wikipedia.org/wiki/Prandtl%E2%80%93Glauert_singularity). It says: “It is the prediction by the Prandtl–Glauert transformation that infinite pressures would be experienced by an aircraft as it approaches the speed of sound.”

**Sources:**

- J. D. Cole and L. P. Cook, Transonic Aerodynamics (1986)
- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)

### Drag-divergence Mach number marks the transonic shock barrier

**Remember:** Defining M<sub>dd</sub> where dC<sub>D</sub>/dM surges sharply separates efficient subsonic cruise from shock-dominated drag.

*True by definition.* Rank \#12263. MSC 76H05 (Transonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The drag-divergence Mach number M<sub>dd</sub> is the freestream Mach number above M<sub>cr</sub> at which an airfoil’s drag coefficient begins its steep transonic rise (conventionally dC<sub>D</sub>/dM = 0.1).

**Problem.** Always strictly greater than M<sub>cr</sub>, M<sub>dd</sub> marks where the upper-surface terminating shock grows strong enough to thicken or separate the boundary layer and multiply drag.

**How the definition helps.** Pinning a clean threshold on the drag-rise slope separates benign weak supersonic pockets from runaway wave and separation drag (our own). Predicting M<sub>dd</sub> accurately still requires solving coupled transonic shock–boundary-layer equations.

**Wikipedia:** [Drag-divergence Mach number](https://en.wikipedia.org/wiki/Drag-divergence_Mach_number). It says: “The drag-divergence Mach number (not to be confused with critical Mach number) is the Mach number at which the aerodynamic drag on an airfoil begins to increase rapidly as the Mach number continues to increase.”

**Sources:**

- J. D. Anderson, Fundamentals of Aerodynamics (2017)
- E. Torenbeek, Synthesis of Subsonic Airplane Design (1982)

### Flat-topped supercritical curvature weakens transonic normal shocks

**Remember:** Flattening upper-surface curvature and adding aft camber weakens the terminating shock and raises M<sub>dd</sub>.

*True by definition.* Rank \#12641. MSC 76H05 (Transonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A supercritical airfoil pairs a flattened upper surface (minimizing supersonic acceleration) with a downward-cambered aft section that restores lift near the trailing edge.

**Problem.** Compared to conventional sections of equal thickness and lift, a supercritical profile sustains extensive shock-free or weak-shock recompression and substantially delays transonic drag divergence.

**How the definition helps.** Reducing upper curvature caps peak local Mach number before the shock so entropy jump (scaling as (M<sub>1</sub>−1)<sup>3</sup>) drops dramatically, while aft camber compensates for the lost forward lift (our own). Computing shock-free shapes requires solving nonlinear mixed elliptic–hyperbolic inverse problems.

**Wikipedia:** [Supercritical airfoil](https://en.wikipedia.org/wiki/Supercritical_airfoil). It says: “A supercritical airfoil (supercritical aerofoil in British English) is an airfoil designed primarily to delay the onset of wave drag in the transonic speed range. Supercritical airfoils are characterized by their flattened upper surface, highly cambered ("downward-curved") aft section, and larger leading-edge radius”

**Sources:**

- R. T. Whitcomb, Review of NASA Supercritical Airfoils (1974)
- J. D. Cole and L. P. Cook, Transonic Aerodynamics (1986)

### Characteristic Mach lines turn 2D supersonic PDEs into ODEs

**Remember:** Tracing left- and right-running Mach lines reduces steady 2D supersonic Euler PDEs to algebraic compatibility.

*True by definition.* Rank \#7282. MSC 76J20 (Supersonic flows), 76N30. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For steady two-dimensional supersonic irrotational flow, the characteristic curves (Mach lines) have slopes dy/dx = tan(θ ± μ), where θ is flow deflection and μ = arcsin(1/M) is the Mach angle.

**Problem.** Along the two families of Mach lines, the hyperbolic potential PDE reduces to ordinary compatibility equations θ ∓ ν(M) = const, allowing exact marching solutions of nozzles and airfoils.

**How the definition helps.** Choosing characteristic coordinates eliminates cross-derivatives so the nonlinear PDE collapses into algebraic invariants carried along intersecting curves (our own). The practical work is constructing the characteristic net and detecting where same-family lines cross to form shocks.

**Wikipedia:** [Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics). It says: “Typically, it applies to first-order equations, though in general characteristic curves can also be found for hyperbolic and parabolic partial differential equations. The method is to reduce a partial differential equation (PDE) to a family of ordinary differential equations (ODEs)”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)
- J. D. Anderson, Modern Compressible Flow (2003)

### Fanno line proves wall friction drives duct flow toward Mach 1

**Remember:** Fixing mass flux and stagnation enthalpy on the Fanno curve puts maximum entropy at M = 1, choking rough ducts.

*True by definition.* Rank \#9368. MSC 76J20 (Supersonic flows), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fanno flow models steady adiabatic compressible flow in a constant-area duct with wall friction, constraining all thermodynamic states to the Fanno curve of fixed mass flux and total enthalpy.

**Problem.** By the second law of thermodynamics, friction always accelerates subsonic Fanno flow and decelerates supersonic Fanno flow monotonically toward M = 1, where entropy attains its maximum.

**How the definition helps.** Plotting enthalpy against entropy along the Fanno locus makes ds/dM vanish at M = 1 and have opposite signs on each branch, so irreversible entropy growth ds &gt; 0 forces M toward 1 immediately (our own). Computing friction length still integrates the Darcy friction factor along the duct.

**Wikipedia:** [Fanno flow](https://en.wikipedia.org/wiki/Fanno_flow). It says: “In fluid dynamics, Fanno flow (after Italian engineer Gino Girolamo Fanno) is the adiabatic flow through a constant area duct where the effect of friction is considered.”

**Sources:**

- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)
- J. D. Anderson, Modern Compressible Flow (2003)

### Rayleigh line proves heat addition chokes frictionless duct flow

**Remember:** Fixing mass flux and momentum impulse on the Rayleigh curve peaks entropy at M = 1, choking heated ducts.

*True by definition.* Rank \#9390. MSC 76J20 (Supersonic flows), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Rayleigh flow models steady frictionless compressible flow in a constant-area duct with heat transfer, restricting states to the Rayleigh curve of fixed mass flux and stream thrust p + ρ u<sup>2</sup>.

**Problem.** Heat addition always drives both subsonic and supersonic Rayleigh flows toward Mach 1 (thermal choking), and maximum static temperature occurs before M = 1 at M = 1/√γ.

**How the definition helps.** Along the Rayleigh locus in the T–s diagram, entropy maximizes strictly at M = 1, so heating (ds &gt; 0) pushes both branches toward sonic choking while cooling drives them away (our own). Matching heat input to exit state still solves the algebraic total-temperature ratio.

**Wikipedia:** [Rayleigh flow](https://en.wikipedia.org/wiki/Rayleigh_flow). It says: “In fluid dynamics, Rayleigh flow (after English physicist Lord Rayleigh) refers to frictionless, non-adiabatic fluid flow through a constant-area duct where the effect of heat transfer is considered.”

**Sources:**

- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)
- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)

### Area–Mach relation solves quasi-1D isentropic nozzles algebraically

**Remember:** Referencing duct area to the sonic throat area A\* makes A/A\* an explicit algebraic function of Mach number M.

*True by definition.* Rank \#10269. MSC 76J20 (Supersonic flows), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Isentropic quasi-one-dimensional nozzle flow assumes frictionless, adiabatic, uniform cross-section flow whose local area A is normalized by the sonic throat area A\*.

**Problem.** Every cross-section ratio A/A\* &gt; 1 determines exactly two isentropic Mach numbers—one subsonic and one supersonic—via an explicit algebraic formula of M and γ.

**How the definition helps.** Normalizing by the sonic reference state A\* absorbs all upstream reservoir constants into one universal curve A/A\* = f(M, γ), turning nozzle design into root-finding (our own). Choosing between the subsonic and supersonic branches still depends on back pressure and possible interior shocks.

**Wikipedia:** [Isentropic nozzle flow](https://en.wikipedia.org/wiki/Isentropic_nozzle_flow). It says: “In fluid mechanics, isentropic nozzle flow describes the movement of a fluid through a narrow opening without an increase in entropy (an isentropic process).”

**Sources:**

- J. D. Anderson, Modern Compressible Flow (2003)
- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)

### Far-field wave steepening turns supersonic booms into universal N-waves

**Remember:** Nonlinear wave speed variation merges supersonic aircraft disturbances into a bow-and-tail two-shock N-wave.

*True by definition.* Rank \#11975. MSC 76J20 (Supersonic flows), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sonic boom is the coalesced acoustic shock-wave signature swept along the Mach cone of a body moving faster than the local speed of sound.

**Problem.** At large radial distance r from a supersonic aircraft, nonlinear steepening erases fine geometric details and collapses the overpressure profile into a universal N-wave decaying as r<sup>−3/4</sup>.

**How the definition helps.** Because higher-pressure crests propagate faster than low-pressure troughs, all intermediate compressions overtake the leading shock and trailing compressions coalesce at the tail shock (our own). Computing the exact boom amplitude uses Whitham’s F-function area integral.

**Wikipedia:** [Sonic boom](https://en.wikipedia.org/wiki/Sonic_boom). It says: “A sonic boom is a sound associated with shock waves created when an object travels through the air faster than the speed of sound.”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves (1974)
- J. D. Anderson, Modern Compressible Flow (2003)

### Kantrowitz area limit bounds self-starting supersonic diffusers

**Remember:** Balancing normal-shock stagnation pressure loss at the inlet fixes the smallest throat that swallows the shock.

*True by definition.* Rank \#12491. MSC 76J20 (Supersonic flows), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Kantrowitz limit is the minimum throat-to-capture area ratio A<sub>t</sub>/A<sub>1</sub> that permits a supersonic internal-compression inlet to swallow a detached normal shock and establish supersonic flow.

**Problem.** A fixed-geometry supersonic diffuser cannot self-start if contracted below the Kantrowitz limit, even though isentropic theory permits far smaller throats once started.

**How the definition helps.** Requiring the throat to pass the entire mass flux after an inlet normal shock reduces starting to the ratio of sonic areas before and after the shock, which equals the stagnation pressure ratio p<sub>01</sub>/p<sub>02</sub> (our own). Overcoming this bound requires variable geometry or bleed.

**Wikipedia:** [Kantrowitz limit](https://en.wikipedia.org/wiki/Kantrowitz_limit). It says: “In gas dynamics, the Kantrowitz limit refers to a theoretical concept describing choked flow at supersonic or near-supersonic velocities.”

**Sources:**

- A. Kantrowitz and C. duP. Donaldson, Preliminary Investigation of Supersonic Diffusers (1945)
- J. D. Anderson, Modern Compressible Flow (2003)

### Pressure mismatch traps periodic shock-diamond cells in supersonic jets

**Remember:** Free-jet constant-pressure boundaries reflect oblique shocks as expansion fans, forming periodic Mach diamonds.

*True by definition.* Rank \#12648. MSC 76J20 (Supersonic flows), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Shock diamonds (Mach diamonds) are standing periodic patterns of oblique shock waves and Prandtl–Meyer expansion fans formed inside an over- or under-expanded supersonic exhaust plume.

**Problem.** Because a free jet boundary must remain at ambient pressure, oblique compression waves reflect as expansion waves and vice versa, setting a periodic cell spacing proportional to D √(M<sub>j</sub><sup>2</sup> − 1).

**How the definition helps.** Constant ambient pressure on the jet boundary reverses the sign of every incident wave upon reflection, creating a standing wave train along the plume (our own). Viscous mixing layers eventually smear out the cells downstream.

**Wikipedia:** [Shock diamond](https://en.wikipedia.org/wiki/Shock_diamond). It says: “Shock diamonds (also known as Mach diamonds or thrust diamonds, and less commonly Mach disks) are a formation of standing wave patterns that appear in the supersonic exhaust plume of an aerospace propulsion system”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- G. P. Sutton and O. Biblarz, Rocket Propulsion Elements (2016)

### Mach-cone sweep classification decouples supersonic delta-wing surfaces

**Remember:** Comparing delta sweep to the Mach cone separates subsonic vortex-lift edges from decoupled supersonic edges.

*True by definition.* Rank \#12763. MSC 76J20 (Supersonic flows), 76G25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A supersonic delta wing has a subsonic leading edge when it lies inside the apex Mach cone (M<sub>∞</sub> cos Λ &lt; 1) and a supersonic leading edge when it protrudes outside (M<sub>∞</sub> cos Λ &gt; 1).

**Problem.** When a delta wing’s leading edge is supersonic, disturbances cannot communicate around the edge, completely decoupling upper- and lower-surface pressures and eliminating leading-edge suction.

**How the definition helps.** Because supersonic signals stay confined within the downstream Mach cone, an edge outside the cone forms a domain-of-dependence wall splitting the flow into independent upper and lower problems (our own). Computing lift on subsonic-edge deltas still requires modeling rolled-up leading-edge vortices.

**Wikipedia:** [Delta wing](https://en.wikipedia.org/wiki/Delta_wing). It says: “A delta wing is a wing shaped in the form of a triangle. It is named for its similarity in shape to the Greek uppercase letter delta (Δ).”

**Sources:**

- R. T. Jones, Properties of Low-Aspect-Ratio Pointed Wings at Speeds Below and Above the Speed of Sound (1946)
- J. D. Anderson, Fundamentals of Aerodynamics (2017)

### Prandtl–Meyer angle turns supersonic corner flow into subtraction

**Remember:** Integrating Mach-wave turning into ν(M) solves any supersonic convex-corner expansion via ν(M₂) − ν(M₁) = Δθ.

*True by definition.* Rank \#12904. MSC 76J20 (Supersonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Prandtl–Meyer function ν(M) = ∫₁ᴹ √(m² − 1) / (1 + ½(γ − 1)m²) dm/m measures the total angle through which a sonic flow expands isentropically to supersonic Mach number M.

**Problem.** Across any steady 2D isentropic supersonic expansion fan around a convex corner of angle Δθ, the downstream Mach number M₂ is uniquely fixed by the algebraic difference ν(M₂) − ν(M₁) = Δθ.

**How the definition helps.** Across each infinitesimal Mach wave in the centered fan, streamline deflection satisfies dθ = √(M² − 1) dM / (M(1 + ½(γ − 1)M²)) (our own). Defining ν(M) as its antiderivative turns the nonlinear 2D compressible PDE into exact subtraction (our own).

**Wikipedia:** [Prandtl–Meyer expansion fan](https://en.wikipedia.org/wiki/Prandtl%E2%80%93Meyer_expansion_fan). It says: “A Prandtl-Meyer expansion fan is a two-dimensional simple wave that occurs when a supersonic flow turns around a sharp convex corner.”

**Sources:**

- T. Meyer, Über zweidimensionale Bewegungsvorgänge in einem Gas, das mit Überschallgeschwindigkeit strömt (1908).

### Reynolds analogy ties hypersonic wall heating directly to skin friction

**Remember:** Equating momentum and heat eddy transport makes Stanton number equal half the skin-friction coefficient.

*True by definition.* Rank \#9410. MSC 76K05 (Hypersonic flows), 76R05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Reynolds analogy identifies identical governing boundary-layer equations for streamwise momentum and stagnation enthalpy when Pr = 1 and pressure gradients vanish.

**Problem.** Under the Reynolds analogy (and its Chilton–Colburn Pr<sup>−2/3</sup> extension), convective surface heat transfer follows algebraically from skin friction via St = C<sub>f</sub>/2.

**How the definition helps.** When momentum and thermal diffusivities match, velocity and enthalpy satisfy the exact same linear differential operator and boundary conditions, forcing their wall gradients to coincide (our own). Strong pressure gradients and real-gas dissociation introduce corrections to the analogy factor.

**Wikipedia:** [Reynolds analogy](https://en.wikipedia.org/wiki/Reynolds_analogy). It says: “The Reynolds Analogy is popularly known to relate turbulent momentum and heat transfer. That is because in a turbulent flow (in a pipe or in a boundary layer) the transport of momentum and the transport of heat largely depends on the same turbulent eddies”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)
- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)

### Maximum oblique deflection forces a detached curved bow shock

**Remember:** When body turn angle exceeds θ<sub>max</sub>, no attached oblique shock exists and a detached bow shock forms ahead.

*Rules out counterexamples.* Rank \#10286. MSC 76K05 (Hypersonic flows), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A bow shock is a curved, detached shock wave standing ahead of a blunt body or large-angle wedge whose required flow deflection exceeds the maximum attached oblique-shock turn angle θ<sub>max</sub>.

**Problem.** Every blunt body in supersonic or hypersonic flow generates a detached bow shock enclosing a subsonic stagnation pocket that re-accelerates smoothly to supersonic flow around the shoulders.

**How the definition helps.** Since the oblique θ–β–M curve is bounded above by θ<sub>max</sub>, larger deflections leave no attached weak/strong shock solution, forcing a curved shock that is normal on the stagnation streamline (our own). Computing shock standoff distance Δ/R still requires solving the mixed subsonic–supersonic shock layer.

**Wikipedia:** [Bow shock (aerodynamics)](https://en.wikipedia.org/wiki/Bow_shock_%28aerodynamics%29). It says: “It occurs when a supersonic flow encounters a body, around which the necessary deviation angle of the flow is higher than the maximum achievable deviation angle for an attached oblique shock. Then, the oblique shock transforms in a curved detached shock wave.”

**Sources:**

- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)
- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)

### Stanton number normalizes surface heat flux by stream enthalpy flux

**Remember:** Defining St = h/(ρ c<sub>p</sub> U) compares wall heat transfer directly to convective enthalpy capacity of the stream.

*True by definition.* Rank \#10997. MSC 76K05 (Hypersonic flows), 76R05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Stanton number St = h/(ρ c<sub>p</sub> U) = Nu/(Re Pr) is the dimensionless ratio of heat transferred into a fluid at a wall to the thermal capacity flux of the oncoming flow.

**Problem.** In high-speed boundary layers, normalizing heat flux via Stanton number makes wall heating directly comparable to the dimensionless skin-friction coefficient C<sub>f</sub>.

**How the definition helps.** Because both St and C<sub>f</sub>/2 normalize a wall flux by the corresponding freestream convective flux, their ratio becomes an O(1) function of Prandtl number alone (our own). Computing St on blunt hypersonic bodies still accounts for dissociation and variable properties.

**Wikipedia:** [Stanton number](https://en.wikipedia.org/wiki/Stanton_number). It says: “The Stanton number (St), is a dimensionless number that measures the ratio of heat transferred into a fluid to the thermal capacity of fluid.”

**Sources:**

- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)
- F. M. White, Viscous Fluid Flow (2006)

### Blunt-body aerodynamic heating scales inversely with square-root radius

**Remember:** Blunting a hypersonic nose pushes the bow shock outward, cutting stagnation heat flux as R<sup>−1/2</sup>.

*True by definition.* Rank \#11008. MSC 76K05 (Hypersonic flows), 76N20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Aerodynamic heating is the conversion of high-speed freestream kinetic energy into thermal energy via shock compression and boundary-layer friction, quantified at a blunt stagnation point by heat flux q<sub>w</sub>.

**Problem.** Because stagnation convective heating scales as q<sub>w</sub> ∝ R<sup>−1/2</sup> while drag rises with bluntness, a blunt nose survives atmospheric reentry far better than a needle-sharp tip (Allen–Eggers blunt-body principle).

**How the definition helps.** A strong detached bow shock dumps most kinetic energy as wave drag into the ambient wake rather than skin friction at the wall, while larger nose radius R weakens the velocity gradient du<sub>e</sub>/dx ∝ 1/R and thickens the thermal boundary layer (our own). Computing exact stagnation flux still uses the Fay–Riddell boundary-layer correlation.

**Wikipedia:** [Aerodynamic heating](https://en.wikipedia.org/wiki/Aerodynamic_heating). It says: “For high speed aircraft and missiles aerodynamic heating is the conversion of kinetic energy into heat energy as a result of their relative motion in stationary air and the subsequent transfer through the skin into the structure and interior of the vehicle.”

**Sources:**

- J. A. Fay and F. R. Riddell, Theory of Stagnation Point Heat Transfer in Dissociated Air (1958)
- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)

### Ballistic coefficient collapses hypersonic reentry deceleration curves

**Remember:** Grouping mass, drag, and area into β = m/(C<sub>D</sub> A) collapses hypersonic reentry trajectories onto one curve.

*True by definition.* Rank \#11618. MSC 76K05 (Hypersonic flows), 76M55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The ballistic coefficient β = m/(C<sub>D</sub> A) measures a vehicle’s mass per unit effective drag area, quantifying its resistance to aerodynamic deceleration.

**Problem.** In Allen–Eggers ballistic atmospheric entry, vehicles with different masses and sizes share the same peak deceleration independent of β, while altitude of peak load scales logarithmically with β.

**How the definition helps.** Dividing drag force ½ ρ V<sup>2</sup> C<sub>D</sub> A by mass m collapses three vehicle parameters into the single ratio β, making the exponential-atmosphere velocity ODE integrable in closed form (our own). Peak heating still varies with β through the air density at maximum deceleration.

**Wikipedia:** [Ballistic coefficient](https://en.wikipedia.org/wiki/Ballistic_coefficient). It says: “In ballistics, the ballistic coefficient (BC, Cb) of a body is a measure of its ability to overcome air resistance in flight. It is inversely proportional to the negative acceleration”

**Sources:**

- H. J. Allen and A. J. Eggers, A Study of the Motion and Aerodynamic Heating of Ballistic Missiles Entering the Earth's Atmosphere at High Supersonic Speeds (1958)
- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)

### Eckert number detects when viscous dissipation dominates wall heating

**Remember:** Weighing kinetic energy against enthalpy gap via Ec = u<sup>2</sup>/(c<sub>p</sub> ΔT) flags when frictional heating takes over.

*True by definition.* Rank \#11992. MSC 76K05 (Hypersonic flows), 76N20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Eckert number Ec = u<sup>2</sup>/(c<sub>p</sub> ΔT) is the dimensionless ratio of a flow’s kinetic energy to the characteristic enthalpy difference across a boundary layer.

**Problem.** In high-speed compressible and hypersonic flows where Ec ≥ O(1) (scaling as (γ−1)M<sup>2</sup>), viscous dissipation inside the boundary layer becomes a leading heat source even for cooled walls.

**How the definition helps.** Nondimensionalizing the compressible energy equation places Ec directly in front of the viscous dissipation term, immediately signaling when low-speed conduction models fail (our own). Evaluating recovery temperature still requires coupling Ec with the Prandtl number.

**Wikipedia:** [Eckert number](https://en.wikipedia.org/wiki/Eckert_number). It says: “The Eckert number (Ec) is a dimensionless number used in continuum mechanics. It expresses the relationship between a flow's kinetic energy and the boundary layer enthalpy difference, and is used to characterize heat transfer dissipation.”

**Sources:**

- F. M. White, Viscous Fluid Flow (2006)
- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)

### Waverider inverse stream-surface carving yields exact hypersonic lift

**Remember:** Carving a wing directly from stream surfaces behind a known shock traps high-pressure compression lift exactly.

*True by definition.* Rank \#12272. MSC 76K05 (Hypersonic flows), 76J20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A waverider is a hypersonic lifting body constructed inversely by choosing a closed trailing-edge curve in a known analytical shock flow (such as wedge or conical flow) and tracing streamlines forward to the shock.

**Problem.** At its design Mach number, a waverider rides cleanly atop its own attached shock wave with zero spanwise pressure leakage and an exact known inviscid lift-to-drag ratio.

**How the definition helps.** Because every stream surface of an inviscid flow automatically satisfies the no-penetration wall condition, replacing a streamtube by a solid wall preserves the exact parent flow field without solving a new 3D PDE (our own). Real design must still account for viscous drag and leading-edge blunting.

**Wikipedia:** [Waverider](https://en.wikipedia.org/wiki/Waverider). It says: “A waverider is a hypersonic aircraft design that improves its supersonic lift-to-drag ratio by using the shock waves being generated by its own flight as a lifting surface, a phenomenon known as compression lift.”

**Sources:**

- T. R. F. Nonweiler, Aerodynamic Problems of Manned Space Vehicles (1959)
- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)

### Reentry kinetic-energy dissipation splits drag work from heat load

**Remember:** Partitioning orbital kinetic energy into shock wave drag vs. wall friction bounds total reentry thermal load.

*True by definition.* Rank \#12504. MSC 76K05 (Hypersonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Atmospheric entry is the hypersonic deceleration of an orbital or interplanetary body through a planetary atmosphere, converting initial kinetic energy ½ m V<sub>0</sub><sup>2</sup> into air heating and surface heat flux.

**Problem.** The fraction of total orbital kinetic energy absorbed by the vehicle scales as C<sub>f</sub> / (2 C<sub>D</sub>), proving that maximizing pressure drag relative to skin friction minimizes total heat load.

**How the definition helps.** Comparing wall heating rate (proportional to skin friction C<sub>f</sub> via Reynolds analogy) against deceleration power (proportional to total drag C<sub>D</sub>) yields the energy partition ratio in two lines (our own). Detailed trajectory design still balances peak g-load against radiative and convective heating.

**Wikipedia:** [Atmospheric entry](https://en.wikipedia.org/wiki/Atmospheric_entry). It says: “Objects entering an atmosphere experience atmospheric drag, which puts mechanical stress on the object, and aerodynamic heating — caused mostly by compression of the air in front of the object, but also by drag.”

**Sources:**

- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)
- H. J. Allen and A. J. Eggers, A Study of the Motion and Aerodynamic Heating of Ballistic Missiles (1958)

### Newtonian impact law reduces hypersonic pressure to sine squared

**Remember:** Taking M<sub>∞</sub> → ∞ and γ → 1 collapses the shock layer onto the body, fixing pressure Cp = 2 sin²θ from slope.

*Makes the theorem clean to state or prove.* Rank \#13508. MSC 76K05 (Hypersonic flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Newtonian hypersonic impact theory models fluid particles hitting a surface inclined at angle θ to the freestream as losing all normal momentum on contact while keeping tangential momentum unchanged.

**Problem.** In the extreme hypersonic limit (M<sub>∞</sub> → ∞, γ → 1), the dimensionless pressure coefficient on a windward surface depends solely on local inclination angle via Cp = 2 sin²θ.

**How the definition helps.** The mass flux striking unit area is ρ<sub>∞</sub> V<sub>∞</sub> sin θ and the normal velocity jump is V<sub>∞</sub> sin θ, giving normal stress ρ<sub>∞</sub> V<sub>∞</sub>² sin²θ and Cp = 2 sin²θ directly (our own). Oblique-shock relations converge to this exact law as M<sub>∞</sub> → ∞ and γ → 1 (our own).

**Wikipedia:** [Pressure coefficient](https://en.wikipedia.org/wiki/Pressure_coefficient). It says: “The last equation may be identified as the pressure coefficient, meaning that Newtonian theory predicts that the pressure coefficient in hypersonic flow is: Cp = 2 sin²θ”

**Sources:**

- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006).

### Traveling-wave frame gives Burgers’s exact viscous shock profile

**Remember:** Balancing u u<sub>x</sub> steepening against ν u<sub>xx</sub> in ξ = x − s t gives an exact tanh shock profile converging as ν → 0.

*True by definition.* Rank \#3264. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 35L67. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Viscous Burgers’ equation ∂u/∂t + ∂(u<sup>2</sup>/2)/∂x = ν ∂<sup>2u</sup>/∂x<sup>2</sup> is the canonical scalar conservation law combining quadratic convective steepening with linear viscous dissipation.

**Problem.** Every compressive jump u<sub>L</sub> &gt; u<sub>R</sub> admits a unique smooth traveling shock profile u(ξ) = ½(u<sub>L</sub>+u<sub>R</sub>) − ½(u<sub>L</sub>−u<sub>R</sub>) tanh\[(u<sub>L</sub>−u<sub>R</sub>)ξ/(4ν)\] moving at Rankine–Hugoniot speed s = ½(u<sub>L</sub>+u<sub>R</sub>).

**How the definition helps.** Switching to the moving coordinate ξ = x − s t integrates the PDE once to an elementary Riccati ODE whose tanh orbit yields both shock thickness O(ν/(u<sub>L</sub>−u<sub>R</sub>)) and the inviscid entropy-shock limit (our own). The Cole–Hopf transformation even linearizes arbitrary initial data to the heat equation.

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “Burgers' equation or Bateman–Burgers equation is a fundamental partial differential equation and convection–diffusion equation occurring in various areas of applied mathematics, such as fluid mechanics, nonlinear acoustics, gas dynamics, traffic flow, and mathematical physics.”

**Sources:**

- G. B. Whitham, Linear and Nonlinear Waves (1974)
- L. C. Evans, Partial Differential Equations (2010)

### Piecewise-constant Riemann data decompose 1D gas flow into wave fans

**Remember:** Starting from one jump between constant states solves 1D Euler via scale-invariant fans of shocks and rarefactions.

*True by definition.* Rank \#3863. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76N15, 35L65. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Riemann problem is the initial-value problem for a hyperbolic conservation law with piecewise-constant initial data separated by a single jump discontinuity at x = 0.

**Problem.** Because both the PDE and step initial data are invariant under (x, t) ↦ (λx, λt), the solution depends only on x/t and splits into self-similar elementary waves (shocks, contacts, and rarefactions).

**How the definition helps.** Scale invariance reduces a nonlinear PDE initial-value problem to algebraic matching of wave curves across intermediate constant states (our own). Connecting arbitrary left and right states in Euler gas dynamics still solves a monotonic scalar pressure equation across the contact.

**Wikipedia:** [Riemann problem](https://en.wikipedia.org/wiki/Riemann_problem). It says: “A Riemann problem, named after Bernhard Riemann, is a specific initial value problem composed of a conservation equation together with piecewise constant initial data which has a single discontinuity in the domain of interest.”

**Sources:**

- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)
- E. F. Toro, Riemann Solvers and Numerical Methods for Fluid Dynamics (2009)

### Normal–tangential decomposition yields the oblique θ–β–M shock curve

**Remember:** Decomposing velocity normal and tangent to an oblique shock turns 2D compression into the algebraic θ–β–M law.

*True by definition.* Rank \#5522. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76J20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An oblique shock is a stationary discontinuity inclined at angle β to an incoming supersonic stream of Mach number M<sub>1</sub>, deflecting streamlines uniformly by angle θ.

**Problem.** Tangential velocity is continuous across an oblique shock while normal velocity obeys normal-shock jump relations at M<sub>n1</sub> = M<sub>1</sub> sin β, yielding an explicit relation tan θ = f(β, M<sub>1</sub>) with a maximum turn angle θ<sub>max</sub>.

**How the definition helps.** Galilean invariance along the shock front reduces any oblique shock to a normal shock superposed on uniform tangential drift, making every downstream ratio immediate from M<sub>1</sub> sin β (our own). Choosing between weak and strong shock roots still depends on downstream back pressure.

**Wikipedia:** [Oblique shock](https://en.wikipedia.org/wiki/Oblique_shock). It says: “An oblique shock wave is a shock wave that, unlike a normal shock, is inclined with respect to the direction of incoming air. It occurs when a supersonic flow encounters a corner that effectively turns the flow into itself and compresses.”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- J. D. Anderson, Modern Compressible Flow (2003)

### Normal-shock Mach ratios solve stationary jumps algebraically

**Remember:** Parametrizing normal-shock conservation by upstream M<sub>1</sub> fixes M<sub>2</sub> &lt; 1 and all jump ratios in closed form.

*True by definition.* Rank \#10309. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Normal-shock relations rewrite mass, momentum, and energy conservation across a perpendicular shock in an ideal gas purely as explicit algebraic functions of upstream Mach number M<sub>1</sub> and specific-heat ratio γ.

**Problem.** Every stationary normal shock with M<sub>1</sub> &gt; 1 produces a strictly subsonic downstream Mach number M<sub>2</sub> &lt; 1, higher static pressure and temperature, and strictly lower stagnation pressure.

**How the definition helps.** Dividing out dimensional upstream density and sound speed collapses all four Rankine–Hugoniot equations into one-parameter formulas (with Prandtl’s identity M<sub>1</sub>\* M<sub>2</sub>\* = 1 forcing supersonic-to-subsonic jump) (our own). Real-gas dissociation at high Mach numbers still breaks constant-γ tabulations.

**Wikipedia:** [Normal shock tables](https://en.wikipedia.org/wiki/Normal_shock_tables). It says: “With a given upstream Mach number, the post-shock Mach number can be calculated along with the pressure, density, temperature, and stagnation pressure ratios.”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- J. D. Anderson, Modern Compressible Flow (2003)

### Sod shock-tube benchmark isolates all three Euler wave families

**Remember:** Bursting a 1D tube diaphragm exposes shock, contact discontinuity, and rarefaction simultaneously in closed form.

*True by definition.* Rank \#11020. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76M12. arXiv physics.flu-dyn, math.NA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Sod shock tube is a canonical one-dimensional ideal-gas Riemann problem initialized at rest with higher pressure and density on the left than on the right.

**Problem.** Its exact analytical evolution simultaneously displays a right-moving shock, a middle contact discontinuity where density jumps across continuous pressure and velocity, and a left-moving rarefaction fan.

**How the definition helps.** Having all three distinct nonlinear and linearly degenerate wave families appear cleanly separated makes Sod’s solution an immediate litmus test for shock-capturing schemes (our own). Computing the star-region pressure still requires one scalar nonlinear root-find.

**Wikipedia:** [Sod shock tube](https://en.wikipedia.org/wiki/Sod_shock_tube). It says: “The time evolution of this problem can be described by solving the Euler equations, which leads to three characteristics, describing the propagation speed of the various regions of the system. Namely the rarefaction wave, the contact discontinuity and the shock discontinuity.”

**Sources:**

- G. A. Sod, A Survey of Several Finite Difference Methods for Systems of Nonlinear Hyperbolic Conservation Laws (1978)
- E. F. Toro, Riemann Solvers and Numerical Methods for Fluid Dynamics (2009)

### Blast similarity fixes strong shock radius as t<sup>2/5</sup>

**Remember:** Grouping r, t, energy E, and density ρ₀ into ξ = r(ρ₀/(Et²))<sup>1/5</sup> fixes a strong blast radius as R(t) ∝ t<sup>2/5</sup>.

*Makes the theorem clean to state or prove.* Rank \#12004. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76M55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a strong point explosion releasing energy E into uniform gas of density ρ₀ (with ambient pressure negligible), the Sedov–Taylor similarity variable is ξ = r (ρ₀ / (E t²))<sup>1/5</sup>.

**Problem.** The spherical shock front of a strong point blast expands strictly as R(t) = β(γ)(E/ρ₀)<sup>1/5</sup> t<sup>2/5</sup>, and the compressible Euler PDEs behind it collapse to ordinary differential equations in ξ.

**How the definition helps.** Neglecting ambient pressure leaves only E and ρ₀ as dimensional parameters, so ξ is the unique dimensionless combination of r and t (our own). The shock must sit at a constant value ξ = β(γ), fixing R(t) up to one dimensionless constant (our own).

**Wikipedia:** [Taylor–von Neumann–Sedov blast wave](https://en.wikipedia.org/wiki/Taylor%E2%80%93von_Neumann%E2%80%93Sedov_blast_wave). It says: “The only parameters available at our disposal are the energy E and the undisturbed gas density ρ0.”

**Sources:**

- G. I. Taylor, The Formation of a Blast Wave by a Very Intense Explosion (1950).

### CFL number requires numerical cones to enclose physical waves

**Remember:** Requiring Courant number C = cΔt/Δx ≤ 1 ensures an explicit stencil sees every physical wave reaching a node.

*Rules out counterexamples.* Rank \#3896. MSC 76M20 (Finite difference methods applied to problems in fluid mechanics), 76M12, 74H15. arXiv math.NA, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an explicit finite-difference or finite-volume scheme with grid spacing Δx and time step Δt solving a wave PDE of speed c, the Courant–Friedrichs–Lewy (CFL) number is C = c Δt / Δx.

**Problem.** An explicit numerical scheme for a hyperbolic fluid equation cannot converge as Δx, Δt → 0 unless the numerical domain of dependence contains the physical domain of dependence (typically C ≤ 1).

**How the definition helps.** If C &gt; 1, one can perturb initial data inside the physical characteristic cone yet completely outside the grid stencil seen by the scheme (our own). That perturbation changes the exact solution while leaving the numerical value untouched, blocking convergence (our own).

**Wikipedia:** [Courant–Friedrichs–Lewy condition](https://en.wikipedia.org/wiki/Courant%E2%80%93Friedrichs%E2%80%93Lewy_condition). It says: “In mathematics, the convergence condition by Courant–Friedrichs–Lewy (CFL) is a necessary condition for convergence while solving certain partial differential equations (usually hyperbolic PDEs) numerically.”

**Sources:**

- R. Courant, K. Friedrichs and H. Lewy, Über die partiellen Differenzengleichungen der mathematischen Physik (1928).

### Complex velocity potential turns body forces into residues

**Remember:** Pairing potential φ and stream function ψ into holomorphic w(z) = φ + iψ reduces 2D lift and drag to residues.

*True by definition.* Rank \#4557. MSC 76M40 (Complex variables methods applied to problems in fluid mechanics), 76B99. arXiv physics.flu-dyn, math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In steady 2D incompressible irrotational flow, the complex potential w(z) = φ(x, y) + iψ(x, y) combines velocity potential φ and stream function ψ into a holomorphic function whose derivative is dw/dz = u<sub>x</sub> − iu<sub>y</sub>.

**Problem.** By Blasius's theorem, the net hydrodynamic force on any fixed 2D body equals F<sub>x</sub> − iF<sub>y</sub> = (iρ/2) ∮<sub>C</sub> (dw/dz)² dz, immediately yielding the Kutta–Joukowski lift formula from a single residue at infinity.

**How the definition helps.** The Cauchy–Riemann equations for w(z) are identical to ∇·u = 0 and ∇ × u = 0, while Bernoulli's pressure integrated along a streamline body boundary turns into (dw/dz)² dz (our own). Cauchy's theorem then deforms the contour to infinity, where the 1/z circulation term fixes lift in one line (our own).

**Wikipedia:** [Blasius theorem](https://en.wikipedia.org/wiki/Blasius_theorem). It says: “In fluid dynamics, Blasius theorem states that the force experienced by a two-dimensional fixed body in a steady irrotational flow is given by Fx − iFy = (iρ/2) ∮C (dw/dz)² dz”

**Sources:**

- H. Blasius, Funktionentheoretische Methoden in der Hydrodynamik (1910).

### Self-similar scaling variables collapse fluid PDEs into single ODEs

**Remember:** Combining space and time into one similarity variable η = x/t<sup>α</sup> collapses scale-free fluid PDEs into an ODE.

*True by definition.* Rank \#6374. MSC 76M55 (Dimensional analysis and similarity applied to problems in fluid mechanics), 76D10. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A fluid flow is self-similar when spatial profiles at different times or downstream stations collapse onto a single master profile under rescaling of coordinates and amplitudes.

**Problem.** Whenever boundary and initial conditions introduce no intrinsic length scale (such as Blasius boundary layers, jets, wakes, and blast waves), self-similarity reduces two-variable PDEs exactly to ordinary differential equations.

**How the definition helps.** Restricting to functions of the single invariant ratio η = x/t<sup>α</sup> turns partial derivatives into ordinary derivatives in η, leaving a boundary-value ODE for the universal shape (our own). In self-similarity of the second kind, the exponent α cannot be fixed by dimensional analysis and emerges as a nonlinear eigenvalue.

**Wikipedia:** [Self-similarity](https://en.wikipedia.org/wiki/Self-similarity). It says: “In mathematics, a self-similar object is exactly or approximately similar to a part of itself (i.e., the whole has the same shape as one or more of the parts).”

**Sources:**

- G. I. Barenblatt, Scaling, Self-Similarity, and Intermediate Asymptotics (1996)
- L. I. Sedov, Similarity and Dimensional Methods in Mechanics (1959)

### Schwarz–Christoffel conformal map solves polygonal jets and channels

**Remember:** Mapping the upper half-plane onto any polygon solves 2D potential corner, channel, and free-jet flows explicitly.

*True by definition.* Rank \#7308. MSC 76M40 (Complex variables methods applied to problems in fluid mechanics), 30C20. arXiv math.CV, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Schwarz–Christoffel formula constructs an explicit conformal map from the upper half-plane onto the interior of a simple polygon by integrating a product of power singularities matching the vertex turning angles.

**Problem.** Steady 2D inviscid flow through polygonal ducts, around sharp corners, or out of slot orifices (including Kirchhoff’s exact π/(π+2) vena-contracta jet contraction) reduces to explicit complex integrals.

**How the definition helps.** Aligning polygonal walls with the real axis turns boundary tangency into trivial uniform half-plane flow, while applying the map in the hodograph plane handles constant-speed free streamlines (our own). Determining prevertex locations (the parameter problem) still requires nonlinear numerical inversion for polygons with more than three vertices.

**Wikipedia:** [Schwarz–Christoffel mapping](https://en.wikipedia.org/wiki/Schwarz%E2%80%93Christoffel_mapping). It says: “In complex analysis, a Schwarz–Christoffel mapping is a conformal map of the upper half-plane or the complex unit disk onto the interior of a simple polygon.”

**Sources:**

- T. A. Driscoll and L. N. Trefethen, Schwarz–Christoffel Mapping (2002)
- L. M. Milne-Thomson, Theoretical Hydrodynamics (1968)

### Milne-Thomson reflection inserts a circular cylinder in one algebraic line

**Remember:** Adding f̄(a<sup>2</sup>/z) to any ambient complex potential f(z) makes the circle \|z\| = a an exact streamline immediately.

*True by definition.* Rank \#8453. MSC 76M40 (Complex variables methods applied to problems in fluid mechanics), 76B99. arXiv physics.flu-dyn, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given any 2D incompressible irrotational complex potential f(z) whose singularities lie strictly outside \|z\| = a, the Milne-Thomson circle theorem forms the modified potential w(z) = f(z) + f̄(a<sup>2</sup>/z).

**Problem.** Inserting a solid circular cylinder of radius a into an arbitrary ambient potential flow requires no PDE solving: w(z) automatically preserves all outer singularities and makes \|z\| = a an impermeable streamline.

**How the definition helps.** On the circle \|z\| = a we have a<sup>2</sup>/z = z̄, so w(z) = f(z) + f̄(z̄) is purely real there, forcing the stream function Im w to vanish identically while the added term is analytic outside the circle (our own). Adding circulation still appends an independent logarithmic vortex term.

**Wikipedia:** [Milne-Thomson circle theorem](https://en.wikipedia.org/wiki/Milne-Thomson_circle_theorem). It says: “In fluid dynamics the Milne-Thomson circle theorem or the circle theorem is a statement giving a new stream function for a fluid flow when a cylinder is placed into that flow.”

**Sources:**

- L. M. Milne-Thomson, Theoretical Hydrodynamics (1968)
- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)

### Upwind differencing aligns stencils with characteristic wave direction

**Remember:** Biasing spatial differences toward the upstream side of wave speed stabilizes hyperbolic advection under CFL.

*True by definition.* Rank \#8480. MSC 76M20 (Finite difference methods applied to problems in fluid mechanics), 76M12. arXiv math.NA, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An upwind finite-difference scheme approximates spatial advection derivatives using grid values biased to the upstream side from which characteristic information arrives.

**Problem.** For linear advection ∂u/∂t + a ∂u/∂x = 0, explicit forward-time centered-space differencing is unconditionally unstable, whereas one-sided upwind differencing is stable whenever \|a\| Δt/Δx ≤ 1.

**How the definition helps.** Respecting the physical domain of dependence adds positive implicit numerical viscosity proportional to \|a\| Δx/2, damping high-frequency oscillations instead of amplifying them (our own). Achieving second-order accuracy without excessive diffusion still requires higher-order upwind or limiter schemes.

**Wikipedia:** [Upwind scheme](https://en.wikipedia.org/wiki/Upwind_scheme). It says: “In the so-called upwind schemes typically, the so-called upstream variables are used to calculate the derivatives in a flow field. That is, derivatives are estimated using a set of data points biased to be more "upwind" of the query point, with respect to the direction of the flow.”

**Sources:**

- R. Courant, E. Isaacson, and M. Rees, On the Solution of Nonlinear Hyperbolic Differential Equations by Finite Differences (1952)
- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Eddy diffusivity homogenizes fine-scale stirring into macroscopic mixing

**Remember:** Averaging unresolved eddies into an effective tensor K<sub>e</sub> turns chaotic stirring into macroscopic diffusion.

*True by definition.* Rank \#9428. MSC 76M50 (Homogenization applied to problems in fluid mechanics), 76R50, 76F25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Eddy diffusion models the net macroscopic mixing of a scalar (heat, salt, pollutant) by small-scale turbulent or cellular eddies as a down-gradient flux −K<sub>e</sub> ∇c̄ governed by an effective eddy diffusivity tensor K<sub>e</sub>.

**Problem.** On spatial scales much larger than the eddy correlation length, multiscale homogenization reduces passive-scalar advection by periodic or random zero-mean flows to an effective diffusion equation with K<sub>e</sub> ≫ D.

**How the definition helps.** Replacing unresolved small-scale advective fluctuations with a homogenized effective tensor eliminates the microscale velocity field from the coarse conservation law (our own). Computing K<sub>e</sub> accurately requires solving the cell problem or knowing the turbulent velocity-length correlation scale.

**Wikipedia:** [Eddy diffusion](https://en.wikipedia.org/wiki/Eddy_diffusion). It says: “In fluid dynamics, eddy diffusion, eddy dispersion, or turbulent diffusion is a process by which fluid substances mix together due to eddy motion.”

**Sources:**

- A. J. Majda and P. R. Kramer, Simplified Models for Turbulent Diffusion: Theory, Numerical Modelling, and Physical Phenomena (1999)
- H. Tennekes and J. L. Lumley, A First Course in Turbulence (1972)

### Vortex lattice panels reduce 3D lifting surfaces to linear algebra

**Remember:** Tiling a thin wing with discrete horseshoe vortices turns 3D inviscid lift and induced drag into A Γ = b.

*True by definition.* Rank \#11038. MSC 76M23 (Vortex methods applied to problems in fluid mechanics), 76G25. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The vortex lattice method (VLM) discretizes a thin three-dimensional wing surface into panels, placing a horseshoe or vortex ring of unknown strength Γ<sub>j</sub> on each panel and enforcing no-penetration at control points.

**Problem.** Enforcing tangency at one collocation point per panel yields a linear algebraic system for all panel circulations, directly giving 3D lift, pitching moment, and induced drag for arbitrary planforms.

**How the definition helps.** Using divergence-free vortex rings satisfies Laplace’s equation and the far-field decay identically while collapsing the 3D aerodynamic problem to a surface linear system (our own). Viscous stall and thickness effects still lie outside thin-surface potential VLM.

**Wikipedia:** [Vortex lattice method](https://en.wikipedia.org/wiki/Vortex_lattice_method). It says: “The VLM models the lifting surfaces, such as a wing, of an aircraft as an infinitely thin sheet of discrete vortices to compute lift and induced drag.”

**Sources:**

- J. Katz and A. Plotkin, Low-Speed Aerodynamics (2001)
- J. D. Anderson, Fundamentals of Aerodynamics (2017)

### Lamb–Oseen Gaussian core regularizes point vortices and viscous decay

**Remember:** Spreading a singular line vortex into a Gaussian core r<sub>c</sub>(t) = √(4νt) removes blow-up and builds vortex blobs.

*True by definition.* Rank \#11639. MSC 76M23 (Vortex methods applied to problems in fluid mechanics), 76B47. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Lamb–Oseen vortex is the exact axisymmetric Navier–Stokes solution for a line vortex of circulation Γ diffusing into a Gaussian vorticity core ω(r, t) = \[Γ/(4πνt)\] exp(−r<sup>2</sup>/(4νt)).

**Problem.** Its tangential velocity u\_θ = \[Γ/(2πr)\]\[1 − exp(−r<sup>2</sup>/(4νt))\] remains smooth and finite at r = 0, providing both the exact viscous decay law and the canonical smoothing kernel for Lagrangian vortex-blob methods.

**How the definition helps.** Because axisymmetric swirling flow eliminates nonlinear vortex advection, the 2D Navier–Stokes vorticity equation collapses to the linear heat equation whose Gaussian kernel regularizes the 1/r Biot–Savart singularity (our own). Proving convergence of interacting regularized blobs in 2D/3D Euler still requires tracking core overlap.

**Wikipedia:** [Lamb–Oseen vortex](https://en.wikipedia.org/wiki/Lamb%E2%80%93Oseen_vortex). It says: “In fluid dynamics, the Lamb–Oseen vortex models a line vortex that decays due to viscosity. This vortex is named after Horace Lamb and Carl Wilhelm Oseen.”

**Sources:**

- P. G. Saffman, Vortex Dynamics (1992)
- G.-H. Cottet and P. D. Koumoutsakos, Vortex Methods (2000)

### Barotropic pressure preserves loop circulation

**Remember:** When pressure depends only on density, −∇p/ρ is a gradient, so its loop integral vanishes in Kelvin's law.

*Rules out counterexamples.* Rank \#2688. MSC 76N15 (Gas dynamics (general theory)), 76B47. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A fluid is barotropic when its pressure p is a differentiable function of density ρ alone.

**Problem.** Consider a smooth inviscid flow with positive density and body forces per unit mass given by a potential. A barotropic pressure law preserves circulation, the line integral of velocity, around every loop carried by the fluid.

**How the definition helps.** For a barotropic fluid the pressure force per unit mass, −∇p/ρ, is the gradient of a function of ρ with derivative −p′(ρ)/ρ. So the rate of change of circulation around a material loop is a loop integral of gradients, which is zero (our own). For gas at rest near the origin with ρ = 1 + x and p = 2 + y, the pressure force has nonzero curl. So circulation around small horizontal loops starts to change (our own).

**Wikipedia:** [Kelvin's circulation theorem](https://en.wikipedia.org/wiki/Kelvin%27s_circulation_theorem). It says: “This theorem does not hold in cases with viscous stresses, nonconservative body forces (for example the Coriolis force) or non-barotropic pressure-density relations.”

**Sources:** none listed.

### Divergence-form compressible Navier–Stokes exposes exact total conservation

**Remember:** Writing compressible viscous mass, momentum, and total energy in divergence form guarantees global conservation.

*True by definition.* Rank \#2707. MSC 76N06 (Compressible Navier-Stokes equations), 76N15. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The conservative compressible Navier–Stokes equations express the time rates of density ρ, momentum ρu, and total energy ρE as divergences of convective, pressure, viscous stress, and heat-conduction fluxes.

**Problem.** Integrating over any control volume turns interior dynamics into pure surface fluxes, ensuring exact conservation of total mass, momentum, and energy even across steep viscous shock layers.

**How the definition helps.** Grouping nonlinear advection and viscous stresses inside a single divergence operator lets Gauss’s theorem cancel all interior exchanges identically (our own). Proving global weak-solution existence for finite-energy compressible data still requires Lions–Feireisl compactness tools.

**Wikipedia:** [Navier–Stokes equations](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations). It says: “The Navier–Stokes equations ( nav-YAY STOHKS) describe the motion of viscous fluids.”

**Sources:**

- E. Feireisl, Dynamics of Viscous Compressible Fluids (2004)
- L. D. Landau and E. M. Lifshitz, Fluid Mechanics (1987)

### Riemann invariants decouple 1D gas flow along characteristics

**Remember:** Combining speed and sound speed as u ± 2c/(γ − 1) diagonalizes 1D gas dynamics into constant wave invariants.

*True by definition.* Rank \#3286. MSC 76N15 (Gas dynamics (general theory)), 76N30. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For 1D isentropic polytropic gas flow with velocity u, sound speed c, and adiabatic index γ &gt; 1, the Riemann invariants are R\_± = u ± 2c/(γ − 1).

**Problem.** Along the two characteristic families dx/dt = u ± c, the Riemann invariants R\_± stay strictly constant, solving any 1D simple wave explicitly and diagnosing shock formation when characteristics cross.

**How the definition helps.** Adding and subtracting the 1D mass and momentum equations with dc/dρ = (γ − 1)c/(2ρ) produces (∂<sub>t</sub> + (u ± c)∂x)R± = 0 directly (our own). In a simple wave adjacent to a uniform state, one invariant is globally constant, making the other propagate along straight lines (our own).

**Wikipedia:** [Riemann invariant](https://en.wikipedia.org/wiki/Riemann_invariant). It says: “Riemann invariants are constant along the characteristic curves of the partial differential equations where they obtain the name invariant.”

**Sources:**

- B. Riemann, Über die Fortpflanzung ebener Luftwellen von endlicher Schwingungsweite (1860).

### Stagnation enthalpy is a streamline invariant of steady adiabatic gas flow

**Remember:** Combining static enthalpy and kinetic energy into h<sub>0</sub> = h + u<sup>2</sup>/2 stays constant across steady adiabatic shocks.

*True by definition.* Rank \#3923. MSC 76N15 (Gas dynamics (general theory)). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The stagnation (total) enthalpy h<sub>0</sub> = h + ½ V<sup>2</sup> is the specific enthalpy a flowing gas would attain if brought to rest adiabatically without shaft work.

**Problem.** In steady inviscid adiabatic compressible flow (even across strong stationary shock waves), h<sub>0</sub> remains strictly constant along every streamline.

**How the definition helps.** Folding kinetic energy into enthalpy converts the steady energy equation directly into u·∇h<sub>0</sub> = 0, eliminating pressure and velocity coupling in one line (our own). For calorically perfect gases this immediately makes stagnation temperature T<sub>0</sub> constant across shocks.

**Wikipedia:** [Stagnation enthalpy](https://en.wikipedia.org/wiki/Stagnation_enthalpy). It says: “When the potential energy of the fluid is negligible, the mass-specific stagnation enthalpy represents the total energy of a flowing fluid stream per unit mass. Stagnation enthalpy, or total enthalpy, is the sum of the static enthalpy”

**Sources:**

- H. W. Liepmann and A. Roshko, Elements of Gasdynamics (1957)
- J. D. Anderson, Modern Compressible Flow (2003)

### Lagrangian mass coordinates freeze contact waves and yield the p-system

**Remember:** Labeling 1D gas parcels by mass dm = ρ dx freezes contact waves and reduces Euler to the 2×2 p-system.

*True by definition.* Rank \#6391. MSC 76N15 (Gas dynamics (general theory)), 76N30. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lagrangian specification tracks individual fluid parcels; in 1D compressible gas dynamics, the Lagrangian mass coordinate m = ∫ ρ dx labels each parcel by the fluid mass to its left.

**Problem.** In mass coordinates, 1D barotropic Euler collapses to the clean 2×2 p-system ∂<sub>t</sub> v − ∂<sub>m</sub> u = 0, ∂<sub>t</sub> u + ∂<sub>m</sub> p(v) = 0 for specific volume v = 1/ρ, with material interfaces frozen at fixed m.

**How the definition helps.** Moving with the fluid eliminates nonlinear convective transport u ∂<sub>x</sub> entirely and pins entropy/contact jumps to stationary lines m = const (our own). In higher dimensions, Lagrangian coordinate distortion can still tangle unless remapped.

**Wikipedia:** [Lagrangian and Eulerian specification of the flow field](https://en.wikipedia.org/wiki/Lagrangian_and_Eulerian_specification_of_the_flow_field). It says: “In classical field theories, the Lagrangian specification of the flow field is a way of looking at fluid motion where the observer follows an individual fluid parcel as it moves through space and time.”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)
- J. Smoller, Shock Waves and Reaction–Diffusion Equations (1994)

### Stagnation pressure measures irreversible entropy rise in compressible flow

**Remember:** Referencing flow to its reversible rest pressure p<sub>0</sub> turns entropy gain directly into p<sub>02</sub>/p<sub>01</sub> = e<sup>−Δs/R</sup>.

*True by definition.* Rank \#7332. MSC 76N15 (Gas dynamics (general theory)), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Stagnation (total) pressure p<sub>0</sub> is the pressure a compressible fluid parcel would reach if decelerated smoothly to zero speed through a reversible isentropic process.

**Problem.** In adiabatic ideal-gas flow, p<sub>0</sub> stays constant in isentropic regions and drops exponentially with entropy production across shocks or friction via p<sub>02</sub>/p<sub>01</sub> = exp(−Δs/R).

**How the definition helps.** Because stagnation temperature T<sub>0</sub> is fixed in adiabatic flow, Gibbs’s thermodynamic identity reduces entropy change solely to −R ln(p<sub>02</sub>/p<sub>01</sub>), making total-pressure loss an immediate efficiency meter (our own). Relating static pressure p to p<sub>0</sub> still uses the isentropic Mach formula.

**Wikipedia:** [Stagnation pressure](https://en.wikipedia.org/wiki/Stagnation_pressure). It says: “In compressible flows, stagnation pressure is also equal to total pressure as well, provided that the fluid entering the stagnation point is brought to rest isentropically.”

**Sources:**

- J. D. Anderson, Modern Compressible Flow (2003)
- A. H. Shapiro, The Dynamics and Thermodynamics of Compressible Fluid Flow (1953)

### Displacement thickness couples viscous boundary layers to outer inviscid flow

**Remember:** Shifting the body wall outward by the mass-flux deficit δ\* lets outer inviscid flow feel viscous blockage cleanly.

*True by definition.* Rank \#7348. MSC 76N17 (Viscous-inviscid interaction for compressible fluids and gas dynamics), 76D10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The boundary-layer displacement thickness δ\* = ∫<sub>0</sub><sup>∞</sup> \[1 − (ρ u)/(ρ<sub>e</sub> u<sub>e</sub>)\] dy is the distance by which an impermeable wall must be displaced into an inviscid stream to produce the same mass-flux deficit as the viscous layer.

**Problem.** To leading order in viscous–inviscid interaction, the outer inviscid compressible flow behaves as if flowing around the body thickened by δ\*(x), generating induced pressure gradients that feed back on the boundary layer.

**How the definition helps.** Integrating continuity across the thin layer converts wall shear retardation into an equivalent outer transpiration velocity v<sub>e</sub> ∝ d(ρ<sub>e</sub> u<sub>e</sub> δ\*)/dx, decoupling inner and outer domains iteratively (our own). Strong shock-induced separation still breaks weak-interaction marching and demands triple-deck coupling.

**Wikipedia:** [Boundary layer thickness](https://en.wikipedia.org/wiki/Boundary_layer_thickness). It says: “The boundary layer refers to the thin transition layer between the wall and the bulk fluid flow. The boundary layer concept was originally developed by Ludwig Prandtl”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)
- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)

### Stagnation temperature sets the adiabatic wall-heating baseline at high Mach

**Remember:** Referencing insulated wall temperature to T<sub>0</sub> = T<sub>e</sub>\[1 + ½(γ−1)M<sub>e</sub><sup>2</sup>\] bounds compressible frictional heating.

*True by definition.* Rank \#9453. MSC 76N20 (Boundary-layer theory for compressible fluids and gas dynamics), 76K05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Stagnation (total) temperature T<sub>0</sub> is the temperature attained when a moving compressible fluid is brought to rest adiabatically, converting all kinetic energy into internal enthalpy.

**Problem.** In a compressible laminar boundary layer with unit Prandtl number, an insulated wall reaches exactly T<sub>0</sub> (and T<sub>aw</sub> = T<sub>e</sub>\[1 + r·½(γ−1)M<sub>e</sub><sup>2</sup>\] with recovery factor r ≈ √Pr for general Pr), independently of Reynolds number.

**How the definition helps.** For Pr = 1, the Crocco–Busemann integral makes total enthalpy h<sub>0</sub> = c<sub>p</sub> T + ½ u<sup>2</sup> satisfy the same equation as momentum, so zero wall heat flux forces T<sub>w</sub> = T<sub>0</sub> identically (our own). Accounting for Pr ≠ 1 and turbulence still adjusts the recovery factor r.

**Wikipedia:** [Stagnation temperature](https://en.wikipedia.org/wiki/Stagnation_temperature). It says: “At a stagnation point, the speed of the fluid is zero and all of the kinetic energy has been converted to internal energy and is added to the local static enthalpy.”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)
- F. M. White, Viscous Fluid Flow (2006)

### Volume viscosity isolates irreversible compression damping in gas flow

**Remember:** Separating bulk viscosity ζ = λ + 2μ/3 from shear viscosity μ governs compression damping and Stokes’s hypothesis.

*True by definition.* Rank \#10326. MSC 76N06 (Compressible Navier-Stokes equations), 76Q05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Volume (bulk) viscosity ζ = λ + 2μ/3 measures a compressible Newtonian fluid’s irreversible mechanical resistance to pure isotropic expansion or compression (∇·u ≠ 0).

**Problem.** Setting ζ = 0 (Stokes’s hypothesis, exact for monatomic ideal gases) equates mechanical and thermodynamic pressure, whereas nonzero ζ explains excess acoustic attenuation and shock broadening in polyatomic gases.

**How the definition helps.** Decomposing the viscous stress tensor into traceless shear and isotropic dilatational parts isolates bulk dissipation purely into the scalar coefficient ζ(∇·u)<sup>2</sup> (our own). Measuring or deriving ζ still requires kinetic theory of rotational and vibrational relaxation.

**Wikipedia:** [Volume viscosity](https://en.wikipedia.org/wiki/Volume_viscosity). It says: “Physically, volume viscosity represents the irreversible resistance, over and above the reversible resistance caused by isentropic bulk modulus, to a compression or expansion of a fluid.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Fluid Mechanics (1987)
- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)

### Diverging characteristic fans smooth discontinuous expansions into rarefactions

**Remember:** Spreading an expansive jump across diverging x/t rays creates a continuous, isentropic centered rarefaction fan.

*True by definition.* Rank \#10341. MSC 76N30 (Waves in compressible fluids), 76L05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A rarefaction wave is a continuous expanding region of decreasing density and pressure bounded by diverging head and tail characteristic speeds.

**Problem.** Unlike compressive jumps that steepen into entropy-producing shocks, an expansive discontinuity in gas dynamics immediately smooths into a self-similar isentropic centered rarefaction wave.

**How the definition helps.** Because higher-density states propagate faster than lower-density states in genuine nonlinearity, characteristics fan out from the origin as straight rays x/t = u ± c with exact algebraic state variation (our own). Matching the rarefaction tail to an adjacent contact completes the Riemann wave fan.

**Wikipedia:** [Rarefaction](https://en.wikipedia.org/wiki/Rarefaction). It says: “Rarefaction is the reduction of an item's density, the opposite of compression. Like compression, which can travel in waves (sound waves, for instance), rarefaction waves also exist in nature.”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)
- E. F. Toro, Riemann Solvers and Numerical Methods for Fluid Dynamics (2009)

### Crocco’s relation links entropy gradients directly to vorticity

**Remember:** Combining enthalpy and kinetic energy in h₀ = h + ½\|u\|² writes Euler momentum as u × ω = ∇h₀ − T∇s.

*Makes the theorem clean to state or prove.* Rank \#11052. MSC 76N15 (Gas dynamics (general theory)). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The stagnation (total) enthalpy is h₀ = h + ½\|u\|², combining specific enthalpy h and kinetic energy per unit mass, paired with specific entropy s and temperature T via the Gibbs identity dh = T ds + dp/ρ.

**Problem.** In steady inviscid adiabatic compressible flow without body forces, u × ω = ∇h₀ − T∇s, so uniform-energy flow behind a curved shock wave must become rotational wherever the shock creates cross-stream entropy gradients.

**How the definition helps.** Rewriting (u·∇)u = ∇(½\|u\|²) − u × ω and substituting dp/ρ = dh − T ds immediately collapses steady Euler momentum into u × ω = ∇h₀ − T∇s (our own). Across a curved shock h₀ stays uniform while s varies with shock angle, forcing ω ≠ 0 (our own).

**Wikipedia:** [Crocco's theorem](https://en.wikipedia.org/wiki/Crocco%27s_theorem). It says: “In aerodynamics, Crocco's theorem relates the flow velocity, vorticity, and stagnation pressure (or entropy) of a potential flow. This theorem gives the relation between the thermodynamics and fluid kinematics.”

**Sources:**

- L. Crocco, Eine neue Stromfunktion für die Erforschung der Bewegung der Gase mit Rotation (1937).

### Helmholtz splitting separates acoustic waves from rotational shear modes

**Remember:** Splitting velocity into u = ∇φ + ∇×A decouples linear compressible perturbations into acoustic and vorticity modes.

*True by definition.* Rank \#11066. MSC 76N17 (Viscous-inviscid interaction for compressible fluids and gas dynamics), 76Q05. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Helmholtz decomposition resolves a smooth decaying velocity field uniquely into the sum of an irrotational (curl-free) gradient part ∇φ and a solenoidal (divergence-free) rotational part ∇×A.

**Problem.** In linearized uniform compressible flow (Kovasznay decomposition), the curl-free part obeys the scalar acoustic wave equation while the divergence-free vorticity mode simply advects and diffuses independently.

**How the definition helps.** Applying div and curl kills the complementary component identically, decoupling acoustic wave propagation from viscous shear interaction at linear order (our own). Nonlinear quadratic terms and solid walls still couple the modes back together.

**Wikipedia:** [Helmholtz decomposition](https://en.wikipedia.org/wiki/Helmholtz_decomposition). It says: “In physics and mathematics, the Helmholtz decomposition theorem or the fundamental theorem of vector calculus states that certain differentiable vector fields can be resolved into the sum of an irrotational (curl-free) vector field and a solenoidal (divergence-free) vector field.”

**Sources:**

- L. S. G. Kovasznay, Turbulence in Supersonic Flow (1953)
- P. K. Kundu, I. M. Cohen, and D. R. Dowling, Fluid Mechanics (2016)

### Mach 0.3 density threshold demarcates compressible boundary-layer coupling

**Remember:** Scaling fractional density change as Δρ/ρ ≈ M<sup>2</sup>/2 sets M ≈ 0.3 as the threshold where thermal coupling activates.

*True by definition.* Rank \#11086. MSC 76N20 (Boundary-layer theory for compressible fluids and gas dynamics), 76N15. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Compressible flow analysis retains variable density ρ(p, T) coupled to momentum and energy; the standard low-Mach criterion compares fractional density change Δρ/ρ ≈ ½ M<sup>2</sup> against 5% (M ≈ 0.3).

**Problem.** Below M ≈ 0.3 (absent strong heating), momentum decouples from the energy equation in boundary layers, whereas above M ≈ 0.3 density-viscosity variations couple velocity and temperature profiles inextricably.

**How the definition helps.** Expanding the isentropic density-Mach relation ρ<sub>0</sub>/ρ = \[1 + ½(γ−1)M<sup>2</sup>\]<sup>1/(γ−1)</sup> = 1 + ½ M<sup>2</sup> + O(M<sup>4</sup>) makes the 5% cutoff at M ≈ 0.3 an immediate two-term Taylor bound (our own). In strongly heated or stratified low-Mach flows, density still varies thermally even when M ≪ 0.3.

**Wikipedia:** [Compressible flow](https://en.wikipedia.org/wiki/Compressible_flow). It says: “While all flows are compressible, flows are usually treated as being incompressible when the Mach number (the ratio of the speed of the flow to the speed of sound) is smaller than 0.3 (since the density change due to velocity is about 5% in that case).”

**Sources:**

- J. D. Anderson, Modern Compressible Flow (2003)
- F. M. White, Viscous Fluid Flow (2006)

### Uniform wall suction yields an exact separation-resistant exponential layer

**Remember:** Uniform wall suction v<sub>w</sub> &lt; 0 locks boundary-layer thickness to ν/\|v<sub>w</sub>\| and sharply stabilizes laminar flow.

*True by definition.* Rank \#12018. MSC 76N25 (Flow control and optimization for compressible fluids and gas dynamics), 76D10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Boundary-layer suction extracts low-momentum fluid continuously through a porous wall at normal velocity v<sub>w</sub> &lt; 0.

**Problem.** With uniform suction along a flat plate, the Navier–Stokes equations admit an exact asymptotic exponential profile u(y) = U<sub>∞</sub>(1 − e<sup>−\|v<sub>w</sub>\| y/ν</sup>) whose constant thickness raises the critical transition Reynolds number dramatically.

**How the definition helps.** Setting ∂/∂x = 0 balances wall-normal suction advection v<sub>w</sub> u<sub>y</sub> directly against viscous diffusion ν u<sub>yy</sub>, turning the nonlinear boundary-layer PDE into a linear constant-coefficient ODE (our own). Minimizing pump power against drag savings remains the practical optimization trade-off.

**Wikipedia:** [Boundary layer suction](https://en.wikipedia.org/wiki/Boundary_layer_suction). It says: “Boundary layer suction is a boundary layer control technique in which an air pump is used to extract the boundary layer at the wing or the inlet of an aircraft. Improving the air flow can reduce drag.”

**Sources:**

- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)
- M. Gad-el-Hak, Flow Control: Passive, Active, and Reactive Flow Management (2000)

### Boundary-layer momentum injection prevents adverse-pressure separation

**Remember:** Energizing near-wall fluid by blowing or bleed keeps wall shear positive against shock adverse pressure gradients.

*True by definition.* Rank \#12513. MSC 76N25 (Flow control and optimization for compressible fluids and gas dynamics), 76N17. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Boundary-layer control modifies near-wall momentum via tangential blowing, bleed ducts, or vortex generators to prevent boundary-layer separation under adverse pressure gradients.

**Problem.** Raising near-wall momentum prevents the velocity profile from developing an inflection point and reversing (∂u/∂y\|<sub>w</sub> = 0), preserving attached flow in supersonic inlets and high-lift wings.

**How the definition helps.** By Prandtl’s wall momentum balance μ u<sub>yy</sub>\|<sub>w</sub> = dp/dx, removing low-energy fluid or injecting high-speed fluid counters positive dp/dx directly so wall shear stays positive (our own). Tuning actuator placement and mass bleed rate for minimal drag penalty still requires flow optimization.

**Wikipedia:** [Boundary layer control](https://en.wikipedia.org/wiki/Boundary_layer_control). It says: “The low momentum layer at the surface can be sucked away through a perforated surface or bled away when it is in a high pressure duct. It can be scooped off completely by a diverter or internal bleed ducting. Its energy can be increased above that of the free stream by introducing high velocity air.”

**Sources:**

- M. Gad-el-Hak, Flow Control: Passive, Active, and Reactive Flow Management (2000)
- H. Schlichting and K. Gersten, Boundary-Layer Theory (2017)

### Zero collision integral uniquely selects the Maxwell–Boltzmann Gaussian

**Remember:** Setting Boltzmann’s collision integral to zero forces ln f to be an invariant, fixing the Gaussian Maxwellian.

*True by definition.* Rank \#1174. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 82C40. arXiv cond-mat.stat-mech, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Maxwell–Boltzmann distribution f<sub>M</sub>(v) = ρ(2πRT)<sup>−3/2</sup> exp(−\|v − u\|<sup>2</sup>/(2RT)) is the unique velocity distribution parameterized by local density ρ, bulk velocity u, and temperature T.

**Problem.** A nonnegative velocity distribution makes Boltzmann’s binary collision operator Q(f, f) vanish (equivalently maximizes entropy at fixed mass, momentum, and energy) if and only if f is a local Maxwellian.

**How the definition helps.** By Boltzmann’s H-theorem identity, Q(f, f) = 0 forces ln f(v′)+ln f(v\_\*′) = ln f(v)+ln f(v\_\*), so ln f must be a linear combination of the five collision invariants (1, v, \|v\|<sup>2</sup>), immediately giving a Gaussian (our own). Proving that spatial dynamics actually converges to global equilibrium in time is the harder hypocoercivity problem.

**Wikipedia:** [Maxwell–Boltzmann distribution](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution). It says: “It was first defined and used for describing particle speeds in idealized gases, where the particles move freely inside a stationary container without interacting with one another, except for very brief collisions”

**Sources:**

- C. Cercignani, The Boltzmann Equation and Its Applications (1988)
- S. Chapman and T. G. Cowling, The Mathematical Theory of Non-Uniform Gases (1970)

### Boltzmann’s H-functional drives rarefied gases to equilibrium

**Remember:** Symmetrizing dH/dt for H = ∫ f ln f dv yields a nonpositive sign, proving entropy grows until f is Maxwellian.

*Makes the theorem clean to state or prove.* Rank \#2731. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 45K05. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a spatially homogeneous molecular velocity density f(v, t) &gt; 0, Boltzmann's H-functional is H(t) = ∫ f(v, t) ln f(v, t) dv, the negative of kinetic entropy.

**Problem.** Along any smooth positive solution of the spatially homogeneous Boltzmann equation, dH/dt ≤ 0, with equality if and only if f is a local Maxwellian Gaussian equilibrium.

**How the definition helps.** Testing the collision operator against ln f and symmetrizing over pre- and post-collision pairs yields ¼∫(f′f′\_\* − ff\_\*) ln(ff\_\*/(f′f′\_\*)) B dv dv\_\* dσ ≤ 0 because (a − b) ln(b/a) ≤ 0 (our own). Equality forces ln f to be a collision invariant, hence quadratic in v (our own).

**Wikipedia:** [H-theorem](https://en.wikipedia.org/wiki/H-theorem). It says: “the H-theorem, introduced by Ludwig Boltzmann in 1872, describes the tendency of the quantity H (defined below) to decrease in a nearly-ideal gas of molecules.”

**Sources:**

- L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen (1872).

### Collision invariants turn Boltzmann collisions into fluid laws

**Remember:** Testing Boltzmann's PDE against invariants (1, v, \|v\|²) kills the collision term, yielding fluid conservation.

*True by definition.* Rank \#4573. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 82C40. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A collision invariant is a function φ(v) of particle velocity conserved in every elastic binary collision: φ(v) + φ(v\_\*) = φ(v′) + φ(v′\_\*). Every continuous collision invariant is a linear combination of 1, v, and \|v\|².

**Problem.** Integrating the Boltzmann equation against the five collision invariants (1, v, \|v\|²) immediately produces the macroscopic conservation laws of mass, momentum, and energy.

**How the definition helps.** Symmetrizing the collision integral over incoming and outgoing pairs multiplies the integrand by φ(v) + φ(v\_\*) − φ(v′) − φ(v′\_\*), which vanishes identically for every collision invariant (our own). Only the streaming terms ∂<sub>t</sub> f + v·∇<sub>x</sub> f remain, giving exact fluid balances (our own).

**Wikipedia:** [Boltzmann equation](https://en.wikipedia.org/wiki/Boltzmann_equation). It says: “Define A(pi) as some function of momentum pi only, whose total value is conserved in a collision.”

**Sources:**

- C. Cercignani, The Boltzmann Equation and Its Applications (1988).

### Free-molecular limit reduces rarefied transport to straight wall ballistics

**Remember:** Dropping intermolecular collisions when Kn ≫ 1 turns rarefied gas flow into straight-line free-flight kinetics.

*True by definition.* Rank \#9477. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Free-molecular (Knudsen) flow is the ultra-rarefied regime (Kn &gt; 10) in which the molecular mean free path vastly exceeds body or channel dimensions so intermolecular collisions are negligible.

**Problem.** In free-molecular flow, incident molecules strike bodies undisturbed by reflected molecules, allowing exact closed-form integration of drag, heat flux, and orifice effusion from Maxwellian surface fluxes.

**How the definition helps.** Setting the Boltzmann collision integral Q(f, f) = 0 turns the kinetic equation into pure free-streaming ∂<sub>t</sub> f + v·∇f = 0, whose exact solution is constant along straight molecular rays (our own). Specifying accurate gas–surface reflection models (accommodation coefficients) still governs wall forces.

**Wikipedia:** [Free molecular flow](https://en.wikipedia.org/wiki/Free_molecular_flow). It says: “Free molecular flow describes the fluid dynamics of gas where the mean free path of the molecules is larger than the size of the chamber or of the object under test.”

**Sources:**

- G. A. Bird, Molecular Gas Dynamics and the Direct Simulation of Gas Flows (1994)
- M. N. Kogan, Rarefied Gas Dynamics (1969)

### Knudsen wall layer derives Maxwell velocity-slip and temperature-jump laws

**Remember:** Resolving the O(λ) kinetic Knudsen wall layer fixes macroscopic slip boundary conditions for Navier–Stokes.

*True by definition.* Rank \#10357. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 76M45. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Knudsen layer is the thin non-equilibrium kinetic region of thickness comparable to one molecular mean free path λ adjacent to a solid or liquid boundary where gas distribution functions deviate from Chapman–Enskog form.

**Problem.** Matching the inner Knudsen-layer half-space kinetic problem to the outer Navier–Stokes flow yields Maxwell’s slip velocity u<sub>s</sub> ∝ λ ∂u/∂n and Smoluchowski’s temperature jump, extending continuum models up to Kn ≈ 0.1.

**How the definition helps.** Treating the wall layer as a 1D kinetic boundary-layer matching problem isolates non-Maxwellian wall reflections so the outer continuum PDE only sees an effective slip coefficient (our own). Computing exact slip coefficients still requires solving the linearized Boltzmann Kramers half-space problem.

**Wikipedia:** [Knudsen layer](https://en.wikipedia.org/wiki/Knudsen_layer). It says: “The Knudsen layer, also known as evaporation layer, is the thin layer of vapor near a liquid or solid. It is named after Danish physicist Martin Knudsen (1871–1949).”

**Sources:**

- Y. Sone, Molecular Gas Dynamics (2007)
- C. Cercignani, The Boltzmann Equation and Its Applications (1988)

### Knudsen pore diffusivity replaces intermolecular viscosity with wall bounces

**Remember:** When pore diameter falls below mean free path, random wall reflections fix diffusivity D<sub>K</sub> = (d/3)√(8RT/(πM)).

*True by definition.* Rank \#10370. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 76R50. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Knudsen diffusion is mass transport of a rarefied gas inside narrow pores or capillaries whose diameter d is smaller than the molecular mean free path λ (Kn &gt; 1).

**Problem.** Because molecules collide predominantly with pore walls rather than each other, each gas species diffuses independently with diffusivity proportional to pore diameter and inversely to √M (Graham’s law).

**How the definition helps.** Replacing the intermolecular collision mean free path λ with the geometric pore diameter d inside kinetic random-walk diffusivity yields D<sub>K</sub> ∝ d v̄ immediately (our own). In intermediate nanopores, combining Knudsen and Fickian resistances via Bosanquet’s reciprocal formula bridges both regimes.

**Wikipedia:** [Knudsen diffusion](https://en.wikipedia.org/wiki/Knudsen_diffusion). It says: “If the pore diameter is smaller than the mean free path of the diffusing gas molecules, and the density of the gas is low, the gas molecules collide with the pore walls more frequently than with each other, leading to Knudsen diffusion.”

**Sources:**

- R. B. Bird, W. E. Stewart, and E. N. Lightfoot, Transport Phenomena (2007)
- C. Cercignani, Rarefied Gas Dynamics (2000)

### Time-harmonic Helmholtz equation turns acoustics into spatial eigenvalues

**Remember:** Factoring e<sup>−iωt</sup> turns the acoustic wave PDE into the elliptic Helmholtz eigenvalue problem ∇<sup>2</sup> p + k<sup>2</sup> p = 0.

*True by definition.* Rank \#3949. MSC 76Q05 (Hydro- and aero-acoustics), 35J05. arXiv physics.flu-dyn, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Helmholtz equation (∇<sup>2</sup> + k<sup>2</sup>) p̂ = 0 with wavenumber k = ω/c is the spatial elliptic PDE obtained by Fourier-transforming the linear acoustic wave equation in time.

**Problem.** Acoustic duct cutoffs, cavity resonances, and scattering patterns reduce to boundary-value and eigenvalue problems for the Laplacian with wavenumber parameter k.

**How the definition helps.** Separating harmonic time dependence eliminates ∂/∂t completely, turning wave propagation into stationary Green’s functions and orthogonal eigenmodes (our own). High-wavenumber scattering still poses oscillatory pollution challenges numerically.

**Wikipedia:** [Helmholtz equation](https://en.wikipedia.org/wiki/Helmholtz_equation). It says: “In mathematics, the Helmholtz equation is the eigenvalue problem for the Laplace operator. It corresponds to the elliptic partial differential equation”

**Sources:**

- D. Colton and R. Kress, Inverse Acoustic and Electromagnetic Scattering Theory (2019)
- A. D. Pierce, Acoustics (2019)

### Stokes’s attenuation law makes viscous sound damping grow as ω<sup>2</sup>

**Remember:** Retaining Newtonian viscosity in the wave equation yields exponential damping with attenuation α = 2ηω<sup>2</sup>/(3ρc<sup>3</sup>).

*True by definition.* Rank \#7378. MSC 76Q05 (Hydro- and aero-acoustics), 76N06. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Stokes’s law of sound attenuation quantifies the spatial decay rate α of a harmonic plane acoustic wave of angular frequency ω propagating through a viscous Newtonian fluid of viscosity η, density ρ, and sound speed c.

**Problem.** In weakly viscous fluids (ωη/(ρc<sup>2</sup>) ≪ 1), acoustic amplitude decays exponentially as e<sup>−α x</sup> with α proportional to ω<sup>2</sup>, explaining why low-frequency sound travels vastly farther than ultrasound.

**How the definition helps.** Substituting a plane wave e<sup>i(kx−ωt)</sup> into the linearized compressible Navier–Stokes equations yields a complex dispersion relation whose imaginary part expands to α = 2ηω<sup>2</sup>/(3ρc<sup>3</sup>) (our own). Including thermal conduction and bulk viscosity yields the full Stokes–Kirchhoff attenuation coefficient.

**Wikipedia:** [Stokes's law of sound attenuation](https://en.wikipedia.org/wiki/Stokes%27s_law_of_sound_attenuation). It says: “It states that the amplitude of a plane wave decreases exponentially with distance traveled, at a rate α given by”

**Sources:**

- G. G. Stokes, On the Theories of the Internal Friction of Fluids in Motion (1845)
- A. D. Pierce, Acoustics (2019)

### Acoustic intensity I = p′ u′ enforces local sound-energy conservation

**Remember:** Defining sound intensity I = p′ u′ gives an acoustic energy balance that forces 1/r<sup>2</sup> far-field decay.

*True by definition.* Rank \#8497. MSC 76Q05 (Hydro- and aero-acoustics), 74J05. arXiv physics.flu-dyn, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Instantaneous acoustic intensity I = p′ u′ is the vector energy flux (power per unit area) carried by a sound wave with pressure perturbation p′ and particle velocity u′.

**Problem.** In a quiescent lossless fluid, acoustic energy density e = ½ ρ<sub>0</sub> \|u′\|<sup>2</sup> + ½ p′<sup>2</sup>/(ρ<sub>0</sub> c<sup>2</sup>) satisfies exact local conservation ∂e/∂t + ∇·I = 0, forcing time-averaged far-field intensity of a localized source to decay as 1/r<sup>2</sup>.

**How the definition helps.** Dotting linearized momentum with u′ and adding p′/(ρ<sub>0</sub> c<sup>2</sup>) times continuity cancels pressure gradients into a pure divergence ∇·(p′ u′) immediately (our own). In moving shear flows, defining a conserved acoustic energy flux still requires generalized Myers or Blochintsev invariants.

**Wikipedia:** [Sound intensity](https://en.wikipedia.org/wiki/Sound_intensity). It says: “Sound intensity, also known as acoustic intensity, is defined as the power carried by sound waves per unit area in a direction perpendicular to that area”

**Sources:**

- A. D. Pierce, Acoustics (2019)
- P. M. Morse and K. U. Ingard, Theoretical Acoustics (1968)

### Helmholtz lumped resonator collapses cavity acoustics to one oscillator

**Remember:** Modeling a cavity neck as a rigid air slug and its volume as an adiabatic spring gives f = (c/2π)√(A/(VL)).

*True by definition.* Rank \#9494. MSC 76Q05 (Hydro- and aero-acoustics). arXiv physics.flu-dyn, physics.class-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Helmholtz resonator models a compact fluid cavity of volume V connected to the exterior by a narrow neck of area A and effective length L when acoustic wavelength λ greatly exceeds cavity dimensions.

**Problem.** In the compact limit k V<sup>1/3</sup> ≪ 1, the 3D Helmholtz boundary-value problem collapses to a single-degree-of-freedom mass–spring oscillator with resonant frequency f<sub>0</sub> = (c/2π) √(A/(V L<sub>eff</sub>)).

**How the definition helps.** Separating kinetic energy (localized in the fast neck slug) from potential energy (uniform adiabatic compression of the cavity) turns a 3D wave PDE into m ẍ + k x = 0 in two lines (our own). Accurate neck end-corrections and radiation damping still require matching to the exterior acoustic field.

**Wikipedia:** [Helmholtz resonance](https://en.wikipedia.org/wiki/Helmholtz_resonance). It says: “This type of resonance occurs when air is forced in and out of a cavity (the resonance chamber), causing the air inside to vibrate at a specific natural frequency.”

**Sources:**

- L. E. Kinsler et al., Fundamentals of Acoustics (2000)
- Lord Rayleigh, The Theory of Sound (1896)

### Mid-ocean sound-speed minimum traps rays inside the SOFAR waveguide

**Remember:** A depth minimum in ocean sound speed continuously bends rays back toward its axis, forming a basin-scale channel.

*True by definition.* Rank \#9515. MSC 76Q05 (Hydro- and aero-acoustics), 76M45. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The SOFAR (deep sound) channel is the horizontal oceanic waveguide centered at the depth where competing temperature decrease and hydrostatic pressure increase produce a minimum in sound speed c(z).

**Problem.** By Snell’s refraction law cos θ(z)/c(z) = const, acoustic rays launched near the sound-channel axis refract repeatedly back toward the minimum without striking the lossy surface or seabed, enabling trans-oceanic propagation.

**How the definition helps.** Because sound rays always bend toward slower sound speed, a local minimum c(z) acts as a refractive potential well that traps rays in cylindrical 1/r spreading instead of spherical 1/r<sup>2</sup> loss (our own). Full low-frequency prediction still solves the normal-mode Sturm–Liouville problem in depth.

**Wikipedia:** [SOFAR channel](https://en.wikipedia.org/wiki/SOFAR_channel). It says: “The SOFAR channel (short for sound fixing and ranging channel), or deep sound channel (DSC), is a horizontal layer of water in the ocean at which depth the speed of sound is at its minimum. The SOFAR channel acts as a waveguide for sound”

**Sources:**

- F. B. Jensen et al., Computational Ocean Acoustics (2011)
- L. M. Brekhovskikh and Yu. P. Lysanov, Fundamentals of Ocean Acoustics (2003)

### Oberbeck–Boussinesq approximation filters sound while keeping buoyancy

**Remember:** Keeping density constant everywhere except in gravity −ρ<sub>0</sub> α ΔT g filters out acoustics while keeping convection.

*True by definition.* Rank \#1756. MSC 76R10 (Free convection), 76B70, 86A04. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Oberbeck–Boussinesq approximation treats fluid density as constant ρ<sub>0</sub> in inertia and continuity (∇·u = 0) while retaining linear thermal density variations ρ = ρ<sub>0</sub>\[1 − α(T − T<sub>0</sub>)\] solely in the gravitational buoyancy force.

**Problem.** Eliminating acoustic compressibility yields an incompressible Navier–Stokes–advection–diffusion system that accurately governs thermal convection, oceanic plumes, and atmospheric fronts.

**How the definition helps.** Dropping tiny inertia variations O(α ΔT) removes fast sound waves and restores divergence-free velocity while preserving the essential gravitational driving term α g ΔT (our own). The approximation breaks down when layer depth approaches the atmospheric scale height or ΔT/T<sub>0</sub> is large.

**Wikipedia:** [Boussinesq approximation (buoyancy)](https://en.wikipedia.org/wiki/Boussinesq_approximation_%28buoyancy%29). It says: “It ignores density differences except where they appear in terms multiplied by g, the acceleration due to gravity. The essence of the Boussinesq approximation is that the difference in inertia is negligible but gravity is sufficiently strong to make the specific weight appreciably different”

**Sources:**

- S. Chandrasekhar, Hydrodynamic and Hydromagnetic Stability (1961)
- D. J. Tritton, Physical Fluid Dynamics (1988)

### Rayleigh number pins down the critical threshold of free convection

**Remember:** Weighing buoyancy against viscous and thermal damping via Ra = gαΔT L<sup>3</sup>/(να) fixes onset at critical Ra<sub>c</sub>.

*True by definition.* Rank \#2178. MSC 76R10 (Free convection), 76E06, 86A04. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Rayleigh number Ra = g α ΔT L<sup>3</sup>/(ν κ) is the dimensionless ratio comparing buoyant driving against combined viscous and thermal diffusion in a fluid layer heated from below.

**Problem.** A quiescent fluid layer heated from below remains purely conductive until Ra exceeds a universal geometry-dependent threshold Ra<sub>c</sub> (e.g. Ra<sub>c</sub> = 27π<sup>4</sup>/4 ≈ 657.5 for free-slip plates, 1707.8 for rigid plates), where Rayleigh–Bénard rolls bifurcate.

**How the definition helps.** Nondimensionalizing the linearized Boussinesq perturbation equations collapses all physical parameters into the single eigenvalue parameter Ra, making the stability threshold universal across all fluids (our own). Proving that exchange of stabilities (zero imaginary frequency) holds still uses self-adjoint energy symmetry.

**Wikipedia:** [Rayleigh number](https://en.wikipedia.org/wiki/Rayleigh_number). It says: “In fluid mechanics, the Rayleigh number (Ra, after Lord Rayleigh) for a fluid is a dimensionless number associated with buoyancy-driven flow, also known as free (or natural) convection.”

**Sources:**

- S. Chandrasekhar, Hydrodynamic and Hydromagnetic Stability (1961)
- P. G. Drazin and W. H. Reid, Hydrodynamic Stability (2004)

### Nusselt number normalizes convective heat transfer by pure conduction

**Remember:** Defining Nu = hL/k compares total convective heat flux to pure conduction, collapsing heat laws to Nu(Re, Pr, Ra).

*True by definition.* Rank \#3974. MSC 76R05 (Forced convection), 76R10. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Nusselt number Nu = h L/k is the dimensionless ratio of convective-plus-conductive heat transfer across a fluid layer to pure conductive heat transfer across the same thickness L.

**Problem.** Nu = 1 corresponds identically to stagnant conduction, while Nu &gt; 1 quantifies convective enhancement and satisfies universal rigorous upper bounds (such as Nu ≤ c Ra<sup>1/2</sup>) and boundary-layer scaling laws.

**How the definition helps.** Dividing surface heat flux −k(∂T/∂n)\|<sub>w</sub> by k ΔT/L expresses Nu directly as the dimensionless wall temperature gradient, independent of absolute conductivity or temperature difference (our own). Deriving exact variational upper bounds on Nu(Ra) still uses the Doering–Constantin background-field method.

**Wikipedia:** [Nusselt number](https://en.wikipedia.org/wiki/Nusselt_number). It says: “The Nusselt number is a nondimensionalization of the convective heat transfer coefficient. Like the heat transfer coefficient, the Nusselt number may be defined locally, at a single position on a surface, or as an average value”

**Sources:**

- A. Bejan, Convection Heat Transfer (2013)
- C. R. Doering and P. Constantin, Variational Bounds on Energy Dissipation in Incompressible Flows (1996)

### Richardson number separates forced, mixed, and free convection regimes

**Remember:** Weighing buoyancy potential energy against shear via Ri = Gr/Re<sup>2</sup> demarcates forced, mixed, and free convection.

*True by definition.* Rank \#5542. MSC 76R10 (Free convection), 76R05, 76E05. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Richardson number Ri compares buoyancy stratification to shear inertia—globally as Gr/Re<sup>2</sup> = g α ΔT L/U<sup>2</sup> and locally as the gradient Richardson number N<sup>2</sup>/(∂u/∂z)<sup>2</sup>.

**Problem.** Forced convection dominates for Ri ≪ 1, free buoyancy dominates for Ri ≫ 1, and in stably stratified shear flows Miles–Howard’s theorem guarantees linear inviscid stability whenever gradient Ri &gt; 1/4 everywhere.

**How the definition helps.** Taking the ratio of potential energy needed to overturn a stratified layer against available shear kinetic energy collapses mixed convection and shear instability to one O(1) number (our own). Proving the sharp 1/4 bound still uses Howard’s semicircle integral identity on the Taylor–Goldstein equation.

**Wikipedia:** [Richardson number](https://en.wikipedia.org/wiki/Richardson_number). It says: “If Ri ≪ 1, buoyancy can be neglected in the flow. By contrast, if Ri ≫ 1, then buoyancy dominates in the sense that there is insufficient kinetic energy to homogenize the fluid.”

**Sources:**

- J. S. Turner, Buoyancy Effects in Fluids (1973)
- P. G. Drazin and W. H. Reid, Hydrodynamic Stability (2004)

### Grashof number governs buoyancy-to-viscous balance in free convection

**Remember:** Forming Gr = g α ΔT L<sup>3</sup>/ν<sup>2</sup> replaces Re<sup>2</sup> as the similarity parameter governing natural-convection boundary layers.

*True by definition.* Rank \#6416. MSC 76R10 (Free convection), 76M55. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Grashof number Gr = g α ΔT L<sup>3</sup>/ν<sup>2</sup> = Ra/Pr is the dimensionless ratio of buoyancy force to viscous force acting on a fluid in natural convection.

**Problem.** In free convection along vertical heated walls without external wind, Gr plays the exact dynamical role of Re<sup>2</sup>, fixing both similarity boundary-layer thickness δ/x \~ Gr<sub>x</sub><sup>−1/4</sup> and laminar-to-turbulent transition (Gr \~ 10<sup>9</sup>).

**How the definition helps.** Balancing buoyancy acceleration gαΔT against inertial acceleration U<sup>2</sup>/L defines an intrinsic buoyant velocity U<sub>b</sub> = √(gαΔT L) whose squared Reynolds number is literally Gr (our own). Computing actual heat flux still pairs Gr with Pr via the Rayleigh number.

**Wikipedia:** [Grashof number](https://en.wikipedia.org/wiki/Grashof_number). It says: “In fluid mechanics (especially fluid thermodynamics), the Grashof number (Gr, after Franz Grashof) is a dimensionless number which approximates the ratio of the buoyancy to viscous forces acting on a fluid.”

**Sources:**

- F. P. Incropera et al., Fundamentals of Heat and Mass Transfer (2007)
- A. Bejan, Convection Heat Transfer (2013)

### Schmidt number maps convective mass transfer directly onto thermal laws

**Remember:** Comparing viscosity to mass diffusivity via Sc = ν/D makes mass-transfer boundary layers mirror thermal Pr laws.

*True by definition.* Rank \#6434. MSC 76R50 (Diffusion), 76R05. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schmidt number Sc = ν/D = Pe<sub>m</sub>/Re is the dimensionless ratio of momentum diffusivity (kinematic viscosity ν) to molecular mass diffusivity D.

**Problem.** Because dilute passive-scalar mass transport obeys the exact same advection–diffusion PDE as temperature, every forced-convection thermal correlation Nu = f(Re, Pr) translates verbatim into mass transfer Sh = f(Re, Sc).

**How the definition helps.** Replacing thermal diffusivity α with mass diffusivity D preserves the dimensionless governing equations identically, transferring the entire library of boundary-layer heat-transfer solutions to mass transfer for free (our own). Very large Sc (\~10<sup>3</sup> in liquids) still creates ultrathin concentration layers that require special care.

**Wikipedia:** [Schmidt number](https://en.wikipedia.org/wiki/Schmidt_number). It says: “In fluid dynamics, the Schmidt number (denoted Sc) of a fluid is a dimensionless number defined as the ratio of momentum diffusivity (kinematic viscosity) and mass diffusivity”

**Sources:**

- R. B. Bird, W. E. Stewart, and E. N. Lightfoot, Transport Phenomena (2007)
- E. L. Cussler, Diffusion: Mass Transfer in Fluid Systems (2009)

### Graetz number collapses thermally developing pipe convection to eigenmodes

**Remember:** Scaling pipe distance via Gz = (D/L) Re Pr collapses laminar entrance heat transfer onto one Sturm–Liouville curve.

*True by definition.* Rank \#11105. MSC 76R05 (Forced convection). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Graetz number Gz = (D<sub>H</sub>/L) Re Pr = (D<sub>H</sub>/L) Pe measures the ratio of axial convective thermal transport to radial conduction over pipe length L in laminar duct flow.

**Problem.** For thermally developing Poiseuille pipe flow, local Nusselt number depends solely on Gz, decaying monotonically from Lévêque’s Gz<sup>1/3</sup> entrance scaling to the exact asymptotic constant Nu = 3.66 (constant wall T) or 4.36 (constant flux).

**How the definition helps.** Rescaling axial length by Pe D<sub>H</sub> removes velocity and diffusivity from the parabolic advection–diffusion PDE, leaving a single parameter-free radial Sturm–Liouville eigenvalue problem (our own). Computing the exact asymptotic Nu still requires finding the lowest Graetz eigenfunction.

**Wikipedia:** [Graetz number](https://en.wikipedia.org/wiki/Graetz_number). It says: “In fluid dynamics, the Graetz number (Gz) is a dimensionless number that characterizes laminar flow in a conduit.”

**Sources:**

- W. M. Kays, M. E. Crawford, and B. Weigand, Convective Heat and Mass Transfer (2005)
- A. Bejan, Convection Heat Transfer (2013)

### Dupuit–Forchheimer hydrostatic head collapses seepage to 2D

**Remember:** Hydrostatic vertical head ∂h/∂z = 0 makes flux proportional to depth h, collapsing 3D seepage to a 2D PDE.

*Makes the theorem clean to state or prove.* Rank \#9541. MSC 76S05 (Flows in porous media; filtration; seepage), 86A05. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Dupuit–Forchheimer assumption takes unconfined groundwater pressure to be hydrostatic so hydraulic head h(x, y, t) is independent of depth (∂h/∂z = 0) and horizontal discharge scales with saturated thickness h.

**Problem.** Under gentle water-table slopes, three-dimensional free-surface seepage through an unconfined aquifer reduces to the two-dimensional Boussinesq equation ∂h/∂t = (K/S<sub>y</sub>) ∇·(h ∇h), yielding closed-form steady profiles in h².

**How the definition helps.** Eliminating vertical head variation integrates Darcy's law trivially over depth from 0 to h, converting a 3D free-boundary problem into a single 2D nonlinear diffusion PDE for h (our own). The hard work is justifying the shallow-slope asymptotic error near seepage faces and wells (our own).

**Wikipedia:** [Dupuit–Forchheimer assumption](https://en.wikipedia.org/wiki/Dupuit%E2%80%93Forchheimer_assumption). It says: “The Dupuit–Forchheimer assumption holds that groundwater flows horizontally in an unconfined aquifer and that the groundwater discharge is proportional to the saturated aquifer thickness.”

**Sources:**

- J. Bear, Dynamics of Fluids in Porous Media (1972)

### Hydraulic radius links packed-bed permeability directly to porosity

**Remember:** Modeling a packed bed as tortuous Poiseuille tubes fixes permeability k ∝ φ³/(1 − φ)² from grain geometry alone.

*Makes the theorem clean to state or prove.* Rank \#12031. MSC 76S05 (Flows in porous media; filtration; seepage), 76D07. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Kozeny–Carman hydraulic-radius model replaces an irregular packed bed of porosity φ and specific surface area S<sub>0</sub> by a bundle of winding capillary tubes of effective hydraulic radius r<sub>h</sub> = φ/((1 − φ)S<sub>0</sub>).

**Problem.** In creeping laminar flow through a granular bed, Darcy pressure drop and intrinsic permeability scale explicitly as k ∝ φ³ / ((1 − φ)² S<sub>0</sub>²), predicting permeability from grain size and void fraction.

**How the definition helps.** Once pore channels are idealized as parallel laminar pipes, Poiseuille's law immediately gives flux proportional to r<sub>h</sub>² times void fraction φ (our own). The hard work is calibrating the tortuosity and shape prefactor for real irregular packings (our own).

**Wikipedia:** [Kozeny–Carman equation](https://en.wikipedia.org/wiki/Kozeny%E2%80%93Carman_equation). It says: “The equation was derived by Kozeny (1927) and Carman (1937, 1956) from a starting point of (a) modelling fluid flow in a packed bed as laminar fluid flow in a collection of curving passages/tubes crossing the packed bed and (b) Poiseuille's law describing laminar fluid flow in straight, circular section pipes.”

**Sources:**

- P. C. Carman, Fluid flow through granular beds (1937)

### Relative permeability extends Darcy’s law to multiphase seepage

**Remember:** Multiplying rock permeability k by a saturation factor k<sub>r</sub>α(S) extends linear Darcy flux to co-flowing phases.

*Makes the theorem clean to state or prove.* Rank \#12282. MSC 76S05 (Flows in porous media; filtration; seepage), 76T06. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Relative permeability k<sub>r</sub>α(S) ∈ \[0, 1\] is the dimensionless ratio of a fluid phase's effective permeability at saturation S to the rock's single-phase intrinsic permeability k.

**Problem.** Introducing phase-dependent relative permeabilities k<sub>r</sub>α(S) turns immiscible multiphase seepage into coupled Darcy–conservation equations while capturing irreducible residual saturations where k<sub>r</sub>α vanishes.

**How the definition helps.** Factoring pore-obstruction interference into the scalar multiplier k<sub>r</sub>α(S) keeps each phase flux linear in its own pressure gradient (our own). The hard work is measuring hysteretic drainage-imbibition curves and analyzing the resulting degenerate hyperbolic-parabolic PDE system (our own).

**Wikipedia:** [Relative permeability](https://en.wikipedia.org/wiki/Relative_permeability). It says: “In multiphase flow in porous media, the relative permeability of a phase is a dimensionless measure of the effective permeability of that phase. It is the ratio of the effective permeability of that phase to the absolute permeability. It can be viewed as an adaptation of Darcy's law to multiphase flow.”

**Sources:**

- M. Muskat, Physical Principles of Oil Production (1949)

### Leverett J-function collapses porous capillary curves onto one law

**Remember:** Scaling capillary pressure by √(k/φ)/(σ cos θ) cancels pore size, collapsing rocks onto one curve J(S).

*Makes the theorem clean to state or prove.* Rank \#12778. MSC 76S05 (Flows in porous media; filtration; seepage), 76M55. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Leverett J-function normalizes capillary pressure p<sub>c</sub> by interfacial tension σ, wettability cos θ, and the characteristic pore radius √(k/φ): J(S) = (p<sub>c</sub> / (σ cos θ)) √(k/φ).

**Problem.** Geometrically similar porous rocks with different permeabilities k and porosities φ collapse onto a single dimensionless capillary-pressure curve J(S) as a function of wetting-phase saturation S.

**How the definition helps.** Because Young–Laplace pressure scales as σ cos θ / r<sub>pore</sub> and Darcy permeability scales as φ r<sub>pore</sub>², the combination √(k/φ) cancels mean pore size by dimensional analysis (our own). The hard work is identifying which lithological facies share enough pore-size-distribution similarity to share one J-curve (our own).

**Wikipedia:** [Leverett J-function](https://en.wikipedia.org/wiki/Leverett_J-function). It says: “It provides a way to convert complex capillary pressure data from multiple rock types into a single, universal curve for a given reservoir or formation.”

**Sources:**

- M. C. Leverett, Capillary behavior in porous solids (1941)

### Intrinsic permeability separates rock geometry from viscosity

**Remember:** Factoring Darcy conductivity as k/μ isolates pore geometry in k so one rock constant serves every fluid.

*True by definition.* Rank \#13022. MSC 76S05 (Flows in porous media; filtration; seepage). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The intrinsic permeability k of a porous medium (units of area, m²) is the geometric proportionality constant in Darcy's law q = −(k/μ)∇p linking filtration flux q to pressure gradient divided by fluid viscosity μ.

**Problem.** For slow creeping flow of any Newtonian fluid through a rigid porous solid, the volumetric flux scales inversely with viscosity μ with a single fluid-independent permeability tensor k determined solely by pore geometry.

**How the definition helps.** At low pore Reynolds number, micro-scale Stokes equations are linear in ∇p and scale as 1/μ (our own). Homogenizing over a representative pore volume pulls 1/μ outside the linear cell problem, leaving a purely geometric tensor k (our own).

**Wikipedia:** [Permeability (porous media)](https://en.wikipedia.org/wiki/Permeability_%28porous_media%29). It says: “the permeability of porous media (often, a rock or soil) is a measure of the ability for fluids (gas or liquid) to flow through the media; it is commonly symbolized as k.”

**Sources:**

- J. Bear, Dynamics of Fluids in Porous Media (1972).

### Capillary number weighs viscous drag against interfacial tension

**Remember:** Forming Ca = μV/σ compares viscous stress to surface tension, dictating meniscus films and droplet breakup.

*Makes the theorem clean to state or prove.* Rank \#7402. MSC 76T06 (Liquid-liquid two component flows), 76B45. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The capillary number Ca = μV/σ is the dimensionless ratio of viscous drag forces to interfacial surface-tension forces across a fluid-fluid interface moving at speed V.

**Problem.** Small capillary numbers (Ca ≪ 1) keep interfaces nearly spherical and yield Bretherton's Ca<sup>2/3</sup> lubricating film scaling, whereas order-one Ca triggers droplet elongation and breakup.

**How the definition helps.** Balancing viscous stress μV/L against Laplace curvature pressure σ/L cancels the macro length scale L cleanly into Ca = μV/σ (our own). The hard work is asymptotic matching across the dynamic meniscus transition region to extract exact Ca<sup>2/3</sup> prefactors (our own).

**Wikipedia:** [Capillary number](https://en.wikipedia.org/wiki/Capillary_number). It says: “In fluid dynamics, the capillary number (Ca) is a dimensionless quantity representing the relative effect of viscous drag forces versus surface tension forces acting across an interface between a liquid and a gas, or between two immiscible liquids.”

**Sources:**

- F. P. Bretherton, The motion of long bubbles in tubes (1961)

### Added mass packages fluid inertia into an effective body tensor

**Remember:** Absorbing displaced fluid inertia into a symmetric added-mass tensor reduces body acceleration to Newton’s law.

*Makes the theorem clean to state or prove.* Rank \#7428. MSC 76T15 (Dusty-gas two-phase flows), 76B03. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The added-mass (virtual-mass) tensor M<sub>ij</sub> is the symmetric tensor converting a body's acceleration into the inertial force needed to accelerate the surrounding incompressible fluid that must move out of its way.

**Problem.** In potential flow, the kinetic energy of the entire infinite fluid around an accelerating body equals ½ U<sub>i</sub> M<sub>ij</sub> U<sub>j</sub>, so a sphere behaves as if its mass were augmented by half the displaced fluid mass.

**How the definition helps.** Because the velocity potential is linear in the body's velocity U, fluid kinetic energy is a pure quadratic form in U whose Hessian immediately enters Lagrange's equations as extra mass (our own). The hard work is computing M<sub>ij</sub> from Neumann boundary-value problems for nonspherical shapes and accounting for vortex shedding (our own).

**Wikipedia:** [Added mass](https://en.wikipedia.org/wiki/Added_mass). It says: “In general, the added mass is a second-order tensor, relating the fluid acceleration vector to the resulting force vector on the body.”

**Sources:**

- G. K. Batchelor, An Introduction to Fluid Dynamics (1967)

### Atwood number controls density-stratified mixing growth rates

**Remember:** Normalizing density contrast as A = (ρ<sub>1</sub> − ρ<sub>2</sub>)/(ρ<sub>1</sub> + ρ<sub>2</sub>) fixes Rayleigh–Taylor and shock mixing rates.

*Makes the theorem clean to state or prove.* Rank \#8524. MSC 76T17 (Two gas multicomponent flows), 76E17. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Atwood number A = (ρ<sub>1</sub> − ρ<sub>2</sub>) / (ρ<sub>1</sub> + ρ<sub>2</sub>) ∈ \[0, 1\] is the dimensionless density contrast between a heavier fluid ρ<sub>1</sub> and a lighter fluid ρ<sub>2</sub> across an accelerated interface.

**Problem.** A perturbed interface between two gases of different densities under steady acceleration g grows exponentially at rate √(A g k) (Rayleigh–Taylor), and under an impulsive shock jump ΔV grows linearly as k A ΔV (Richtmyer–Meshkov).

**How the definition helps.** Normalizing the buoyant pressure jump (ρ<sub>1</sub> − ρ<sub>2</sub>)g by the combined inertia (ρ<sub>1</sub> + ρ<sub>2</sub>) of both half-spaces isolates the exact prefactor A in the linearized potential-flow dispersion relation (our own). The hard work is predicting late-time bubble-spike asymmetry and turbulent mixing-zone width at large A (our own).

**Wikipedia:** [Atwood number](https://en.wikipedia.org/wiki/Atwood_number). It says: “The Atwood number (A) is a dimensionless number in fluid dynamics used in the study of hydrodynamic instabilities in density stratified flows. It is a dimensionless density ratio defined as A = (ρ<sub>1</sub> − ρ<sub>2</sub>)/(ρ<sub>1</sub> + ρ<sub>2</sub>) where ρ<sub>1</sub> is the density of the heavier fluid and ρ<sub>2</sub> is the density of the lighter fluid.”

**Sources:**

- S. Chandrasekhar, Hydrodynamic and Hydromagnetic Stability (1961)

### Young’s contact angle balances three-phase interfacial tensions

**Remember:** Balancing three tensions at a triple line gives Young’s law γ<sub>SV</sub> = γ<sub>SL</sub> + γ<sub>LV</sub> cos θ<sub>C</sub> and spreading sign.

*Makes the theorem clean to state or prove.* Rank \#8543. MSC 76T30 (Three or more component flows), 76B45. arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The equilibrium contact angle θ<sub>C</sub> is the tangent angle formed at the three-phase contact line where a liquid-vapor interface meets a solid or third immiscible fluid phase.

**Problem.** Minimizing total three-phase surface energy yields Young's equation cos θ<sub>C</sub> = (γ<sub>SV</sub> − γ<sub>SL</sub>)/γ<sub>LV</sub>, uniquely determining partial wetting (\|cos θ<sub>C</sub>\| &lt; 1) versus complete spreading whenever γ<sub>SV</sub> ≥ γ<sub>SL</sub> + γ<sub>LV</sub>.

**How the definition helps.** Varying the triple-line position along the solid substrate sets the tangential energy derivative directly to γ<sub>SL</sub> − γ<sub>SV</sub> + γ<sub>LV</sub> cos θ<sub>C</sub> = 0 (our own). The hard work is regularizing the Huh–Scriven viscous stress singularity at a moving contact line via slip length or precursor films (our own).

**Wikipedia:** [Contact angle](https://en.wikipedia.org/wiki/Contact_angle). It says: “It quantifies the wettability of a solid surface by a liquid via the Young equation. A given system of solid, liquid, and vapor at a given temperature and pressure has a unique equilibrium contact angle.”

**Sources:**

- P.-G. de Gennes, F. Brochard-Wyart, and D. Quéré, Capillarity and Wetting Phenomena (2004)

### Schmidt number links momentum and species boundary-layer widths

**Remember:** Forming Sc = ν/D weighs momentum against mass diffusion, immediately fixing species boundary-layer thickness.

*Makes the theorem clean to state or prove.* Rank \#9557. MSC 76T17 (Two gas multicomponent flows), 76R50. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Schmidt number Sc = ν/D = μ/(ρD) is the dimensionless ratio of kinematic viscosity (momentum diffusivity) to binary molecular mass diffusivity D in a multicomponent fluid.

**Problem.** In laminar binary gas or liquid boundary layers, the ratio of velocity to concentration boundary-layer thickness scales as Sc<sup>1/3</sup>, transferring heat-transfer Nusselt theorems directly to mass transfer.

**How the definition helps.** Because the nondimensional species advection-diffusion equation matches the energy equation with Pr replaced by Sc, every laminar Prandtl scaling law becomes a mass-transfer theorem by substitution (our own). The hard work is solving turbulent Schmidt-number closure when eddies transport mass and momentum at different rates (our own).

**Wikipedia:** [Schmidt number](https://en.wikipedia.org/wiki/Schmidt_number). It says: “In fluid dynamics, the Schmidt number (denoted Sc) of a fluid is a dimensionless number defined as the ratio of momentum diffusivity (kinematic viscosity) and mass diffusivity, and it is used to characterize fluid flows in which there are simultaneous momentum and mass diffusion convection processes.”

**Sources:**

- R. B. Bird, W. E. Stewart, and E. N. Lightfoot, Transport Phenomena (2002)

### Weber number governs inertial shattering of drops and bubbles

**Remember:** Comparing dynamic pressure ρ v² to capillary pressure σ/L in We = ρ v² L/σ marks the critical breakup threshold.

*Makes the theorem clean to state or prove.* Rank \#9576. MSC 76T10 (Liquid-gas two-phase flows, bubbly flows), 76T06. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Weber number We = ρ v² L/σ is the dimensionless ratio of fluid inertia to interfacial surface tension for a bubble, droplet, or curved liquid-gas interface of scale L.

**Problem.** Drops and gas bubbles remain cohesive at low Weber numbers and undergo bag, shear, or catastrophic breakup once We exceeds a critical O(10) threshold.

**How the definition helps.** Ratioing stagnation pressure ρ v² directly against restoring Laplace pressure σ/L immediately spots when aerodynamic pressure overcomes capillary cohesion (our own). The hard work is predicting exact critical thresholds across viscosity ratios and unsteady shock accelerations (our own).

**Wikipedia:** [Weber number](https://en.wikipedia.org/wiki/Weber_number). It says: “It can be thought of as a measure of the relative importance of the fluid's inertia compared to its surface tension. The quantity is useful in analyzing thin film flows and the formation of droplets and bubbles.”

**Sources:**

- C. E. Brennen, Fundamentals of Multiphase Flow (2005)

### Marangoni number sets onset of surface-tension-driven convection

**Remember:** Comparing thermocapillary advection to thermal diffusion in Ma = −(∂σ/∂T)LΔT/(μα) sets Bénard–Marangoni onset.

*Makes the theorem clean to state or prove.* Rank \#10391. MSC 76T06 (Liquid-liquid two component flows), 76E06. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Marangoni number Ma compares the rate of fluid transport driven by surface-tension gradients (thermocapillary or solutocapillary stress) to the diffusive dissipation rate of the temperature or surfactant gradient.

**Problem.** A heated thin liquid layer with a free surface remains quiescent until Ma exceeds a critical threshold (Ma<sub>c</sub> ≈ 80 for a flat conducting plate), beyond which hexagonal Bénard–Marangoni convection cells emerge.

**How the definition helps.** Equating tangential surface-tension gradients to viscous shear stress at the interface produces a Péclet-type stability parameter directly controlling marginal growth (our own). The hard work is solving the coupled fourth-order eigenvalue problem for the critical wavenumber and Ma<sub>c</sub> (our own).

**Wikipedia:** [Marangoni number](https://en.wikipedia.org/wiki/Marangoni_number). It says: “The Marangoni number (Ma) is, as usually defined, the dimensionless number that compares the rate of transport due to Marangoni flows, with the rate of transport of diffusion. Thus as the Marangoni number compares flow and diffusion timescales it is a type of Péclet number.”

**Sources:**

- J. R. A. Pearson, On convection cells induced by surface tension (1958)

### Bagnold number splits viscous from collisional granular shear

**Remember:** Forming Ba = ρ d² λ<sup>1/2</sup> γ̇/μ splits linear viscous grain shear from quadratic Bagnold grain collisions.

*Makes the theorem clean to state or prove.* Rank \#10403. MSC 76T25 (Granular flows), 76T20. arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bagnold number Ba = ρ d² λ<sup>1/2</sup> γ̇ / μ is the ratio of inter-grain collisional momentum transfer to interstitial viscous fluid stress in a sheared grain-fluid mixture.

**Problem.** Granular suspensions transition from linear Newtonian-like stress τ ∝ μ γ̇ in the macro-viscous regime (Ba &lt; 40) to quadratic Bagnold scaling τ ∝ ρ d² γ̇² in the grain-inertia regime (Ba &gt; 450).

**How the definition helps.** Comparing collisional momentum flux per unit area \~ ρ d² γ̇² against viscous shear stress \~ μ γ̇ isolates Ba directly, explaining both the linear and quadratic asymptotes without solving grain collisions (our own). The hard work is capturing the intermediate transition and finite-size boundary effects in dense slurries (our own).

**Wikipedia:** [Bagnold number](https://en.wikipedia.org/wiki/Bagnold_number). It says: “In flows with small Bagnold numbers (Ba &lt; 40), viscous fluid stresses dominate grain collision stresses, and the flow is said to be in the "macro-viscous" regime. Grain collision stresses dominate at large Bagnold number (Ba &gt; 450), which is known as the "grain-inertia" regime.”

**Sources:**

- R. A. Bagnold, Experiments on a gravity-free dispersion of large solid spheres in a Newtonian fluid under shear (1954)

### Eötvös number classifies bubbles by buoyancy versus surface tension

**Remember:** Forming Eo = Δρ g L²/σ weighs buoyancy against Laplace pressure, sorting bubbles from spheres to spherical caps.

*Makes the theorem clean to state or prove.* Rank \#11653. MSC 76T10 (Liquid-gas two-phase flows, bubbly flows), 76B45. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Eötvös number Eo (also called the Bond number Bo) is the dimensionless ratio Δρ g L²/σ of gravitational buoyancy forces to surface-tension forces acting on a bubble or drop of size L.

**Problem.** Together with the Morton number, Eo classifies rising gas bubbles into spherical (Eo ≪ 1), ellipsoidal, and wobbling or spherical-cap regimes (Eo ≫ 1) and predicts when bubbles detach from walls.

**How the definition helps.** Comparing hydrostatic head Δρ g L over the bubble height to capillary pressure σ/L compresses gravity and interfacial tension into one square-length ratio (our own). The hard work is mapping the full free-boundary bubble shape and wake-instability transitions at moderate Eo (our own).

**Wikipedia:** [Eötvös number](https://en.wikipedia.org/wiki/E%C3%B6tv%C3%B6s_number). It says: “In fluid dynamics the Eötvös number (Eo), also called the Bond number (Bo), is a dimensionless number measuring the importance of gravitational forces compared to surface tension forces for the movement of liquid front.”

**Sources:**

- R. Clift, J. R. Grace, and M. E. Weber, Bubbles, Drops, and Particles (1978)

### Shields parameter isolates the threshold of sediment entrainment

**Remember:** Dividing bed shear stress by submerged grain weight in θ = τ/((ρ<sub>s</sub> − ρ)gD) isolates the onset of particle motion.

*Makes the theorem clean to state or prove.* Rank \#11672. MSC 76T15 (Dusty-gas two-phase flows), 76T25, 92F05. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Shields parameter θ = τ / ((ρ<sub>s</sub> − ρ) g D) normalizes fluid bed shear stress τ by the submerged weight per unit area of a sediment grain of diameter D and density ρ<sub>s</sub>.

**Problem.** Incipient motion of loose sediment beds in rivers, pipelines, and aeolian dusty flows occurs whenever θ exceeds a critical curve θ<sub>c</sub>(Re\_\*) depending solely on the grain Reynolds number.

**How the definition helps.** Balancing the overturning hydrodynamic drag force \~ τ D² against the stabilizing submerged grain weight \~ (ρ<sub>s</sub> − ρ) g D³ collapses all grain sizes and densities onto one threshold ratio (our own). The hard work is determining θ<sub>c</sub> across viscous-sublayer and rough-turbulent regimes and modeling bedload flux above threshold (our own).

**Wikipedia:** [Shields parameter](https://en.wikipedia.org/wiki/Shields_parameter). It says: “The Shields parameter, also called the Shields criterion or Shields number, is a nondimensional number used to calculate the initiation of motion of sediment in a fluid flow.”

**Sources:**

- A. Shields, Anwendung der Ähnlichkeitsmechanik und der Turbulenzforschung auf die Geschiebebewegung (1936)

### Random close-packing sets the jamming divergence of suspensions

**Remember:** Bounding disordered hard-sphere volume fraction at φ<sub>m</sub> ≈ 0.64 fixes where suspension viscosity diverges to jamming.

*Makes the theorem clean to state or prove.* Rank \#12047. MSC 76T20 (Suspensions), 76T25. arXiv cond-mat.soft, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Random close-packing (RCP) is the maximal volume fraction φ<sub>m</sub> ≈ 0.64 that disordered identical hard spheres can attain without crystallizing into long-range order.

**Problem.** In Krieger–Dougherty and Maron–Pierce suspension rheology, effective viscosity diverges algebraically as (1 − φ/φ<sub>m</sub>)<sup>−\[η\]φ<sub>m</sub></sup> as particle volume fraction φ approaches the jamming threshold φ<sub>m</sub>.

**How the definition helps.** Identifying the finite geometric ceiling φ<sub>m</sub> &lt; 1 replaces raw volume fraction φ by the remaining free-volume ratio (1 − φ/φ<sub>m</sub>), making viscosity blow-up and shear-jamming transition sharp (our own). The hard work is explaining why friction shifts the jamming fraction below φ<sub>m</sub> ≈ 0.64 and rigorously defining disordered packings (our own).

**Wikipedia:** [Random close pack](https://en.wikipedia.org/wiki/Random_close_pack). It says: “Experiments and computer simulations have shown that the most compact way to pack hard perfect same-size spheres randomly gives a maximum volume fraction of about 64%; that is, approximately 64% of the volume of a container is occupied by the spheres.”

**Sources:**

- É. Guazzelli and J. F. Morris, A Physical Introduction to Suspension Dynamics (2012)

### Spherical symmetry collapses bubble motion to Rayleigh–Plesset

**Remember:** Spherical incompressibility fixes u<sub>r</sub> = R²Ṙ/r², collapsing 3D cavitation bubble flow into one ODE for radius R(t).

*Makes the theorem clean to state or prove.* Rank \#13179. MSC 76T10 (Liquid-gas two-phase flows, bubbly flows). arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Rayleigh–Plesset formulation parametrizes the entire 3D incompressible liquid outside a spherical bubble of radius R(t) by the single radial velocity profile u<sub>r</sub>(r, t) = R(t)² Ṙ(t) / r².

**Problem.** Assuming spherical symmetry reduces the 3D Navier–Stokes free-boundary problem for a cavitation bubble to one scalar ODE, R R̈ + (3/2)Ṙ² = (p<sub>B</sub> − p<sub>∞</sub>)/ρ − 2σ/(ρR) − 4νṘ/R, yielding the exact Rayleigh collapse time.

**How the definition helps.** Radial mass conservation fixes u<sub>r</sub>(r, t) = R²Ṙ/r² everywhere in the liquid without solving any spatial PDE (our own). Integrating the radial momentum equation from r = R to ∞ eliminates spatial dependence and leaves a single ODE in R(t) (our own).

**Wikipedia:** [Rayleigh–Plesset equation](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Plesset_equation). It says: “The Rayleigh–Plesset equation can be derived from the Navier–Stokes equations under the assumption of spherical symmetry.”

**Sources:**

- Lord Rayleigh, On the pressure developed in a liquid during the collapse of a spherical cavity (1917).

### Stokes number separates tracers from inertial particles

**Remember:** Comparing particle lag to flow time via Stk = τ<sub>p</sub> U/L separates streamline tracers from ballistic impacts.

*Makes the theorem clean to state or prove.* Rank \#13378. MSC 76T15 (Dusty-gas two-phase flows), 76T20. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Stokes number Stk = τ<sub>p</sub> U/L is the dimensionless ratio of a suspended particle's viscous momentum relaxation time τ<sub>p</sub> to the characteristic flow advection time L/U.

**Problem.** In the scaled particle-drag ODE Stk dv<sub>p</sub>/dt = u(x<sub>p</sub>) − v<sub>p</sub>, particles with Stk ≪ 1 track fluid streamlines accurately while particles with Stk ≫ 1 detach from curved streamlines and impact obstacles.

**How the definition helps.** Nondimensionalizing Newton's law for Stokes drag puts Stk directly in front of particle acceleration (our own). As Stk → 0, the singular perturbation forces v<sub>p</sub> → u(x<sub>p</sub>) immediately, whereas Stk → ∞ leaves dv<sub>p</sub>/dt ≈ 0 along straight ballistic paths (our own).

**Wikipedia:** [Stokes number](https://en.wikipedia.org/wiki/Stokes_number). It says: “A particle with a low Stokes number follows fluid streamlines (perfect advection), while a particle with a large Stokes number is dominated by its inertia and continues along its initial trajectory.”

**Sources:**

- C. T. Crowe et al., Multiphase Flows with Droplets and Particles (2011).

### Rossby deformation radius balances buoyancy against rotation

**Remember:** Setting L<sub>D</sub> = NH/f marks where gravity waves balance rotation, fixing cyclone size and coastal trapping.

*Makes the theorem clean to state or prove.* Rank \#4597. MSC 76U60 (Geophysical flows), 76U05, 86A10. arXiv physics.ao-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Rossby radius of deformation is the horizontal length scale L<sub>R</sub> = √(gD)/f (barotropic) or L<sub>D</sub> = NH/(π f<sub>0</sub>) (baroclinic) at which planetary rotation matches gravity-wave buoyancy adjustment.

**Problem.** Perturbations smaller than L<sub>D</sub> radiate away as gravity waves, whereas larger perturbations lock into geostrophic balance; L<sub>D</sub> sets the characteristic diameter of weather cyclones (\~1000 km), ocean eddies (\~50 km), and coastal Kelvin-wave trapping width.

**How the definition helps.** Equating the gravity-wave speed c (√(gD) or NH/π) to the rotational velocity scale f L immediately yields L = c/f as the inverse screening length in the Helmholtz PV inversion operator (our own). The hard work is computing vertical eigenmodes and variable-stratification deformation radii across latitudes (our own).

**Wikipedia:** [Rossby radius of deformation](https://en.wikipedia.org/wiki/Rossby_radius_of_deformation). It says: “In atmospheric dynamics and physical oceanography, the Rossby radius of deformation (also Rossby radius or deformation radius) is the length scale at which rotational effects become as important as buoyancy or gravity wave effects in the evolution of the flow about some disturbance.”

**Sources:**

- A. E. Gill, Atmosphere–Ocean Dynamics (1982)

### Ekman number sets rotating boundary-layer thickness and spin-down

**Remember:** Forming Ek = ν/(ΩL²) confines rotating friction to O(√Ek) Ekman layers whose pumping spins down the interior.

*Makes the theorem clean to state or prove.* Rank \#6464. MSC 76U05 (General theory of rotating fluids), 76D10, 86A04. arXiv physics.flu-dyn, physics.ao-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Ekman number Ek = ν / (Ω L²) is the dimensionless ratio of viscous forces to Coriolis forces in a fluid rotating at angular rate Ω.

**Problem.** For Ek ≪ 1, viscous friction is confined to a boundary layer of thickness δ<sub>E</sub> \~ L √Ek whose Ekman pumping velocity drives secondary circulation that spins down the entire inviscid interior on the fast timescale Ek<sup>−1/2</sup> Ω<sup>−1</sup>.

**How the definition helps.** Balancing vertical viscous diffusion ν ∂<sub>z</sub>² u against Coriolis acceleration 2Ω × u produces a linear constant-coefficient spiral ODE whose vertical integral fixes boundary suction directly from interior vorticity (our own). The hard work is matching Ekman pumping to side-wall Stewartson layers and nonlinear Rossby-number corrections (our own).

**Wikipedia:** [Ekman number](https://en.wikipedia.org/wiki/Ekman_number). It says: “The Ekman number also describes the order of magnitude for the thickness of an Ekman layer, a boundary layer in which viscous diffusion is balanced by Coriolis effects, rather than the usual convective inertia.”

**Sources:**

- H. P. Greenspan, The Theory of Rotating Fluids (1968)

### Thermal wind links vertical shear directly to temperature gradients

**Remember:** Cross-differentiating geostrophic and hydrostatic balances turns horizontal ∇<sub>h</sub> T directly into shear ∂<sub>z</sub> u<sub>g</sub>.

*True by definition.* Rank \#6492. MSC 76U60 (Geophysical flows), 86A10. arXiv physics.ao-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The thermal wind is the vertical shear of the geostrophic horizontal wind implied when a stratified rotating fluid simultaneously satisfies horizontal geostrophic balance and vertical hydrostatic balance.

**Problem.** In any hydrostatic geostrophic atmosphere or ocean, vertical wind shear obeys f k̂ × ∂<sub>z</sub> u<sub>g</sub> = (g/T<sub>0</sub>) ∇<sub>h</sub> T, directly explaining mid-latitude westerly jet streams from the equator-to-pole temperature gradient.

**How the definition helps.** Cross-differentiating pressure between the horizontal geostrophic relation and vertical hydrostatic balance cancels pressure identically, leaving an algebraic link between vertical shear and horizontal temperature gradients (our own). The hard work is analyzing baroclinic instability when this vertical shear exceeds critical thresholds (our own).

**Wikipedia:** [Thermal wind](https://en.wikipedia.org/wiki/Thermal_wind). It says: “It is the hypothetical vertical wind shear that would exist if the winds obey geostrophic balance in the horizontal, while pressure obeys hydrostatic balance in the vertical.”

**Sources:**

- J. R. Holton and G. J. Hakim, An Introduction to Dynamic Meteorology (2012)

### Damköhler number separates frozen flow from chemical equilibrium

**Remember:** Ratioing flow time to reaction time in Da = τ<sub>flow</sub>/τ<sub>chem</sub> splits frozen flow (Da ≪ 1) from thin flames (Da ≫ 1).

*Makes the theorem clean to state or prove.* Rank \#4618. MSC 76V05 (Reaction effects in flows), 80A25, 76K05. arXiv physics.flu-dyn, physics.chem-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Damköhler number Da = τ<sub>flow</sub> / τ<sub>chem</sub> is the dimensionless ratio of the characteristic convective or diffusive flow timescale to the chemical reaction timescale.

**Problem.** Reacting flows simplify asymptotically to inert mixing in the frozen limit Da ≪ 1 and to infinitely thin flame-sheet or local-equilibrium limits as Da → ∞, bounding ignition and extinction thresholds.

**How the definition helps.** Putting Da in front of the chemical source term in the species balance equations immediately identifies the singular perturbation parameter controlling chemical stiffness (our own). The hard work is constructing matched inner-outer asymptotics across finite-rate extinction S-curves at moderate Da (our own).

**Wikipedia:** [Damköhler numbers](https://en.wikipedia.org/wiki/Damk%C3%B6hler_numbers). It says: “The Damköhler numbers (Da) are dimensionless numbers that relate the chemical reaction timescale (reaction rate) to the transport phenomena rate occurring in a system.”

**Sources:**

- F. A. Williams, Combustion Theory (1985)

### Lewis number classifies thermo-diffusive flame instabilities

**Remember:** Forming Le = α/D compares heat to mass diffusion, predicting cellular flames (Le &lt; 1) or pulsations (Le &gt; 1).

*Makes the theorem clean to state or prove.* Rank \#7457. MSC 76V05 (Reaction effects in flows), 80A25. arXiv physics.flu-dyn, physics.chem-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Lewis number Le = α/D is the dimensionless ratio of thermal diffusivity α to limiting-reactant mass diffusivity D in a reactive flow.

**Problem.** When Le = 1, enthalpy is conserved uniformly across a premixed flame; when Le &lt; 1, reactant focusing destabilizes curved crests into cellular flames, whereas Le &gt; 1 triggers oscillatory pulsating instabilities.

**How the definition helps.** At Le = 1, temperature and reactant mass fraction obey identical linear diffusion operators so their weighted sum (total enthalpy) stays constant, while deviations Le − 1 = O(1/β) enter directly as the instability coefficient in flame asymptotics (our own). The hard work is solving the coupled diffusive-thermal dispersion relation for critical Lewis thresholds (our own).

**Wikipedia:** [Lewis number](https://en.wikipedia.org/wiki/Lewis_number). It says: “In fluid dynamics and thermodynamics, the Lewis number (denoted Le) is a dimensionless number defined as the ratio of thermal diffusivity to mass diffusivity. It is used to characterize fluid flows where there is simultaneous heat and mass transfer.”

**Sources:**

- C. K. Law, Combustion Physics (2006)

### Karlovitz number separates flamelets from distributed combustion

**Remember:** Comparing flame time to Kolmogorov eddy time in Ka = t<sub>F</sub>/t\_η = (δ<sub>L</sub>/η)² marks when eddies penetrate the flame.

*Makes the theorem clean to state or prove.* Rank \#11121. MSC 76V05 (Reaction effects in flows), 76F65. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Karlovitz number Ka = t<sub>F</sub> / t\_η = (δ<sub>L</sub> / η)² is the dimensionless ratio of the laminar chemical flame timescale to the smallest turbulent Kolmogorov eddy turnover time.

**Problem.** On the Borghi–Peters regime diagram, Ka &lt; 1 guarantees that all turbulent eddies are larger than the flame thickness (preserving laminar flamelet structure), whereas Ka &gt; 1 lets small eddies penetrate and thicken the preheat zone.

**How the definition helps.** Comparing the inner flame width δ<sub>L</sub> directly to the finest viscous turbulence scale η = (ν³/ε)<sup>1/4</sup> yields the Klimov–Williams criterion Ka = 1 in one ratio (our own). The hard work is modeling turbulence-chemistry interaction in the Ka &gt; 1 thin and broken reaction zone regimes (our own).

**Wikipedia:** [Karlovitz number](https://en.wikipedia.org/wiki/Karlovitz_number). It says: “If Ka &lt; 1, the premixed turbulent flame falls into the category of corrugated flamelets and wrinkled flamelets, otherwise into the thin reaction zone or broken reaction zone flames.”

**Sources:**

- N. Peters, Turbulent Combustion (2000)

### Maxwell stress splits Lorentz forces into pressure and tension

**Remember:** Writing J × B as ∇·(B⊗B/μ<sub>0</sub> − (B²/2μ<sub>0</sub>)I) splits Lorentz force into isotropic pressure and field-line tension.

*Makes the theorem clean to state or prove.* Rank \#4001. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 78A25. arXiv physics.flu-dyn, physics.plasm-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Maxwell stress tensor σ<sub>ij</sub> = ε<sub>0</sub> E<sub>i</sub> E<sub>j</sub> + (1/μ<sub>0</sub>) B<sub>i</sub> B<sub>j</sub> − (½ ε<sub>0</sub> E² + B²/(2μ<sub>0</sub>)) δ<sub>ij</sub> expresses electromagnetic body forces as the divergence of a symmetric second-order stress tensor.

**Problem.** Casting the MHD Lorentz force J × B = ∇·σ<sub>M</sub> into divergence form puts ideal MHD in strict conservation-law form and immediately reveals magnetic pressure B²/(2μ<sub>0</sub>) and magnetic tension B²/μ<sub>0</sub> along field lines.

**How the definition helps.** Using Ampère's law and ∇·B = 0 removes current density J algebraically, writing momentum exchange as pure surface flux integrals so global forces follow from boundary fields alone (our own). The hard work is proving hyperbolic symmetrizability and shock jump conditions of the full 8-wave MHD conservation system (our own).

**Wikipedia:** [Maxwell stress tensor](https://en.wikipedia.org/wiki/Maxwell_stress_tensor). It says: “The elements ij have units of force per unit of area (negative pressure), denoting the force parallel to the ith axis suffered by a surface normal to the jth axis per unit of area.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Electrodynamics of Continuous Media (1984)

### Hartmann number controls magnetic damping and wall layers

**Remember:** Forming Ha = BL√(σ/μ) compares Lorentz drag to viscosity, flattening duct flow with O(1/Ha) wall layers.

*Makes the theorem clean to state or prove.* Rank \#7482. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76D10. arXiv physics.flu-dyn, physics.plasm-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Hartmann number Ha = B L √(σ/μ) is the dimensionless square root of the ratio of electromagnetic Lorentz drag to viscous forces in an electrically conducting fluid of conductivity σ.

**Problem.** In pressure-driven MHD channel flow under a transverse magnetic field, the velocity profile flattens into a uniform core with exponential Hartmann boundary layers of thickness L/Ha, and laminar stability rises linearly with Ha.

**How the definition helps.** Combining Ohm's law with the Lorentz force adds a linear damping term −(Ha²/L²) u to Poiseuille flow, turning the profile into exact hyperbolic cosines with boundary scale 1/Ha (our own). The hard work is resolving side-wall Shercliff layers and high-Ha transition to quasi-2D MHD turbulence (our own).

**Wikipedia:** [Hartmann number](https://en.wikipedia.org/wiki/Hartmann_number). It says: “The Hartmann number (Ha) is the ratio of electromagnetic force to the viscous force, first introduced by Julius Hartmann (1881 – 1951) of Denmark. It is frequently encountered in fluid flows through magnetic fields.”

**Sources:**

- P. A. Davidson, An Introduction to Magnetohydrodynamics (2001)

### High magnetic Reynolds number freezes flux into fluid

**Remember:** In the ideal Rm → ∞ limit, ∂<sub>t</sub> B = ∇ × (u × B) locks magnetic flux through every moving fluid loop.

*Makes the theorem clean to state or prove.* Rank \#8563. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics). arXiv physics.flu-dyn, physics.plasm-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The magnetic Reynolds number Rm = UL/η compares magnetic advection to resistive diffusion η, and ideal MHD is the Rm → ∞ limit governed by the induction equation ∂<sub>t</sub> B = ∇ × (u × B).

**Problem.** By Alfvén's frozen-in flux theorem, in smooth ideal MHD the magnetic flux ∫<sub>S</sub> B·n dS through every material surface moving with the fluid stays constant for all time, preserving magnetic field-line topology.

**How the definition helps.** Differentiating the flux through a moving surface yields ∫<sub>S</sub> (∂<sub>t</sub> B − ∇ × (u × B))·n dS plus a divergence term vanishing since ∇·B = 0 (our own). The ideal induction law makes the integrand vanish identically, locking field lines to fluid parcels (our own).

**Wikipedia:** [Alfvén's theorem](https://en.wikipedia.org/wiki/Alfv%C3%A9n%27s_theorem). It says: “In ideal magnetohydrodynamics, Alfvén's theorem, or the frozen-in flux theorem, states that electrically conducting fluids and embedded magnetic fields are constrained to move together in the limit of large magnetic Reynolds numbers.”

**Sources:**

- H. Alfvén, On the existence of electromagnetic-hydrodynamic waves (1942).

### Plasma beta splits pressure-driven from force-free MHD

**Remember:** Forming β = 2μ<sub>0</sub> p/B² compares gas to magnetic pressure, reducing low-β equilibria to force-free J × B = 0.

*Makes the theorem clean to state or prove.* Rank \#8583. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76X05. arXiv physics.plasm-ph, astro-ph.SR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Plasma beta β = p / (B²/(2μ<sub>0</sub>)) is the dimensionless ratio of thermal gas pressure to magnetic pressure in a magnetized conducting fluid.

**Problem.** In low-beta regimes such as the solar corona (β ≪ 1), magnetohydrostatic equilibrium J × B = ∇p reduces to the force-free equation (∇ × B) × B = 0, whereas tokamak fusion requires maximizing β without crossing MHD ballooning limits.

**How the definition helps.** Nondimensionalizing the MHD momentum balance puts β directly in front of the pressure gradient ∇p, so β → 0 decouples magnetic geometry from plasma thermodynamics (our own). The hard work is computing nonlinear force-free fields and the Troyon beta stability limit in toroidal confinement (our own).

**Wikipedia:** [Plasma beta](https://en.wikipedia.org/wiki/Plasma_beta). It says: “The beta of a plasma, symbolized by β, is the ratio of the plasma pressure (p = n k<sub>B</sub> T) to the magnetic pressure (p<sub>mag</sub> = B²/2μ<sub>0</sub>).”

**Sources:**

- J. P. Freidberg, Ideal MHD (2014)

### Electro-osmotic slip drives plug flow independent of channel width

**Remember:** Confining electric forcing to a thin Debye double layer creates uniform Helmholtz–Smoluchowski plug flow.

*Makes the theorem clean to state or prove.* Rank \#11144. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76D07. arXiv physics.flu-dyn, cond-mat.soft. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Electro-osmotic flow is the motion of an electrolyte induced by an applied tangential electric field acting on the net counter-ion charge inside the thin electrical double layer at a charged wall.

**Problem.** When the Debye double layer is much thinner than the channel radius, electro-osmotic flow behaves as an effective wall slip velocity u<sub>eo</sub> = −ε ζ E/μ, producing flat plug flow independent of conduit width.

**How the definition helps.** Substituting Poisson's equation into the Stokes wall-layer balance integrates twice in closed form across the thin double layer, collapsing all electrostatic forcing into a single slip boundary condition for the neutral bulk (our own). The hard work is analyzing overlapping double layers and induced-charge nonlinearities in nanochannels (our own).

**Wikipedia:** [Electro-osmosis](https://en.wikipedia.org/wiki/Electro-osmosis). It says: “Because electro-osmotic velocities are independent of conduit size, as long as the electrical double layer is much smaller than the characteristic length scale of the channel, electro-osmotic flow will have little effect. Electro-osmotic flow is most significant when in small channels.”

**Sources:**

- R. F. Probstein, Physicochemical Hydrodynamics (2003)

### Plasma frequency sets the electrostatic cutoff of ionized gases

**Remember:** Balancing electron inertia and Poisson’s field fixes ω<sub>pe</sub> = √(n<sub>e</sub> e²/(ε<sub>0</sub> m<sub>e</sub>)), reflecting waves with ω &lt; ω<sub>pe</sub>.

*Makes the theorem clean to state or prove.* Rank \#4022. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 78A40. arXiv physics.plasm-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The electron plasma frequency ω<sub>pe</sub> = √(n<sub>e</sub> e² / (ε<sub>0</sub> m<sub>e</sub>)) is the natural electrostatic oscillation frequency of displaced electrons restoring quasi-neutrality against a stationary ion background.

**Problem.** Electromagnetic waves in an unmagnetized plasma obey ω² = ω<sub>pe</sub>² + c² k², so signals below ω<sub>pe</sub> are evanescent and reflect completely (enabling ionospheric radio bounce), while cold Langmuir waves oscillate at ω = ω<sub>pe</sub>.

**How the definition helps.** Combining linearized cold-electron momentum with continuity and Poisson's equation cancels the spatial wavevector k entirely, giving a pure harmonic-oscillator frequency and immediate dielectric cutoff ε(ω) = 1 − ω<sub>pe</sub>²/ω² (our own). The hard work is incorporating thermal Bohm–Gross dispersion and kinetic damping at shorter wavelengths (our own).

**Wikipedia:** [Plasma oscillation](https://en.wikipedia.org/wiki/Plasma_oscillation). It says: “Plasma oscillations, also known as Langmuir waves (eponymously after Irving Langmuir), are rapid oscillations of the electron density in conductive media, most notably plasmas as well as metals.”

**Sources:**

- F. F. Chen, Introduction to Plasma Physics and Controlled Fusion (2016)

### Guiding-center averaging separates fast gyration from slow drifts

**Remember:** Averaging Lorentz orbits over one Larmor period collapses gyration into smooth E × B and gradient-B drifts.

*Makes the theorem clean to state or prove.* Rank \#5566. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 70H05. arXiv physics.plasm-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The guiding center is the instantaneous center of a charged particle's fast circular gyromotion around a magnetic field line, evolving smoothly on timescales much longer than the cyclotron period.

**Problem.** In slowly varying electromagnetic fields (r<sub>L</sub> ≪ L), six-dimensional particle motion reduces to five-dimensional guiding-center drifts—including the universal charge-independent E × B / B² drift—underpinning gyrokinetic plasma theory.

**How the definition helps.** Averaging the Lorentz equation over the fast gyrophase removes rapid cyclotron oscillations so cross-field forces immediately produce perpendicular drift velocities (F × B)/(q B²) (our own). The hard work is preserving exact Hamiltonian structure at higher order in r<sub>L</sub>/L via Littlejohn's noncanonical phase-space Lagrangian (our own).

**Wikipedia:** [Guiding center](https://en.wikipedia.org/wiki/Guiding_center). It says: “In physics, the motion of an electrically charged particle such as an electron or ion in a plasma in a magnetic field can be treated as the superposition of a relatively fast circular motion around a point called the guiding center and a relatively slow drift of this point.”

**Sources:**

- T. G. Northrop, The Adiabatic Motion of Charged Particles (1963)

### Ion acoustic waves couple electron pressure to ion inertia

**Remember:** Pairing massless Boltzmann electrons with fluid ions yields plasma sound waves moving at c<sub>s</sub> = √(k<sub>B</sub> T<sub>e</sub>/m<sub>i</sub>).

*Makes the theorem clean to state or prove.* Rank \#9594. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 76Q05. arXiv physics.plasm-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An ion acoustic wave is a low-frequency longitudinal plasma oscillation in which thermal electron pressure supplies the restoring force via electric fields while heavy ions supply the inertia.

**Problem.** In the long-wavelength quasi-neutral limit (k λ<sub>D</sub> ≪ 1), ion acoustic waves are nondispersive with sound speed c<sub>s</sub> = √((Z k<sub>B</sub> T<sub>e</sub> + γ<sub>i</sub> k<sub>B</sub> T<sub>i</sub>)/m<sub>i</sub>), and weakly nonlinear pulses obey the Korteweg–de Vries soliton equation.

**How the definition helps.** Setting electron inertia to zero turns electron momentum into the algebraic Boltzmann balance n<sub>e</sub> ∝ exp(eφ/(k<sub>B</sub> T<sub>e</sub>)), which links ion density directly to electric pressure gradient in the ion Euler equations (our own). The hard work is capturing strong ion Landau damping when T<sub>i</sub> approaches T<sub>e</sub> (our own).

**Wikipedia:** [Ion acoustic wave](https://en.wikipedia.org/wiki/Ion_acoustic_wave). It says: “For a single ion species plasma and in the long wavelength limit, the waves are dispersionless (ω = v<sub>s</sub> k) with a speed given by v<sub>s</sub> = √((γ<sub>e</sub> Z k<sub>B</sub> T<sub>e</sub> + γ<sub>i</sub> k<sub>B</sub> T<sub>i</sub>)/M).”

**Sources:**

- F. F. Chen, Introduction to Plasma Physics and Controlled Fusion (2016)

### Plasma parameter counts Debye-sphere charges to justify mean fields

**Remember:** Requiring Λ = 4π n<sub>e</sub> λ<sub>D</sub>³ ≫ 1 makes collective fields overwhelm collisions, justifying Vlasov and fluid models.

*Makes the theorem clean to state or prove.* Rank \#10416. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 82D10. arXiv physics.plasm-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The plasma parameter Λ = 4π n<sub>e</sub> λ<sub>D</sub>³ (three times the number of electrons inside a Debye sphere) is the dimensionless ratio of thermal kinetic energy to mean interparticle Coulomb potential energy, raised to the 3/2 power.

**Problem.** Weakly coupled plasmas satisfy Λ ≫ 1, ensuring that the ratio of binary Coulomb collision frequency to plasma frequency scales as (ln Λ)/Λ ≪ 1 and rigorously separating collective Vlasov wave dynamics from slow collisional transport.

**How the definition helps.** Counting particles inside one screening volume λ<sub>D</sub>³ simultaneously measures weak coupling and sets the exact cutoff argument of the Coulomb logarithm ln Λ in Spitzer transport (our own). The hard work is deriving kinetic equations beyond Λ ≫ 1 for strongly coupled dusty and warm-dense plasmas (our own).

**Wikipedia:** [Plasma parameter](https://en.wikipedia.org/wiki/Plasma_parameter). It says: “An alternative definition of this parameter is given by the average number of electrons in a plasma contained within a Debye sphere (a sphere of radius the Debye length).”

**Sources:**

- D. R. Nicholson, Introduction to Plasma Theory (1983)

### Debye screening length justifies quasi-neutral plasma fluids

**Remember:** Debye length λ<sub>D</sub> = √(ε₀k<sub>B</sub> T/(ne²)) screens point charges exponentially, justifying quasi-neutral flow for L ≫ λ<sub>D</sub>.

*Makes the theorem clean to state or prove.* Rank \#11166. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow). arXiv physics.plasm-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a plasma of number density n, charge q, and temperature T, the Debye length λ<sub>D</sub> = √(ε₀ k<sub>B</sub> T / (n q²)) is the characteristic distance over which mobile charges screen a static electric potential.

**Problem.** Linearized Poisson–Boltzmann equilibrium around a test charge yields the exponentially decaying potential φ(r) ∝ (1/r) e<sup>−r/λ<sub>D</sub></sup>, so macroscopic plasma flows on scales L ≫ λ<sub>D</sub> stay quasi-neutral (n<sub>e</sub> ≈ n<sub>i</sub>).

**How the definition helps.** Expanding Boltzmann charge densities in Poisson's equation gives Δφ = φ/λ<sub>D</sub>² (our own). Its Green's function decays as e<sup>−r/λ<sub>D</sub></sup>, confining net charge separation to thin sheaths of thickness λ<sub>D</sub> and simplifying bulk equations to quasi-neutral fluid models (our own).

**Wikipedia:** [Debye length](https://en.wikipedia.org/wiki/Debye_length). It says: “With each Debye length the charges are increasingly electrically screened and the electric potential decreases in magnitude by e.”

**Sources:**

- F. F. Chen, Introduction to Plasma Physics and Controlled Fusion (2016).

### Two-fluid splitting separates inviscid superflow from normal fluid

**Remember:** Splitting helium II into zero-entropy inviscid ρ<sub>s</sub> and viscous normal ρ<sub>n</sub> predicts fountain flow and counterflow.

*Makes the theorem clean to state or prove.* Rank \#4645. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 82D50. arXiv cond-mat.quant-gas, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Tisza–Landau two-fluid model decomposes a superfluid below its lambda transition into two interpenetrating velocity fields: an irrotational zero-entropy superfluid component ρ<sub>s</sub> and a viscous entropy-carrying normal component ρ<sub>n</sub>.

**Problem.** Coupled two-fluid hydrodynamics immediately explains why superfluid helium flows frictionlessly through nanopores while damping oscillating disks, and predicts the thermomechanical fountain pressure ΔP = ρ s ΔT.

**How the definition helps.** Assigning all entropy and viscosity strictly to the normal component lets chemical-potential gradients drive superfluid acceleration ∇μ = 0 independently of viscous normal drag (our own). The hard work is deriving microscopic quasiparticle mutual friction when quantized vortices couple the two components (our own).

**Wikipedia:** [Two-fluid model](https://en.wikipedia.org/wiki/Two-fluid_model). It says: “This model states that there will be two components in liquid helium below its lambda point (the temperature where superfluid forms). These components are a normal fluid and an ideal fluid component. Each liquid has a different density and together their sum makes the total density, which remains constant.”

**Sources:**

- L. D. Landau, Theory of the superfluidity of helium II (1941)

### Perfect-fluid rest-frame scalars make relativistic stress isotropic

**Remember:** Comoving density and isotropic pressure alone fix covariant perfect-fluid stress T<sup>μν</sup> = (ε+p)u<sup>μ</sup> u<sup>ν</sup> + p g<sup>μν</sup>.

*True by definition.* Rank \#6513. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 83C55. arXiv gr-qc, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A relativistic perfect fluid is a continuum completely characterized in its local rest frame by scalar energy density ε (or mass density ρ) and isotropic pressure p, with zero shear stress and heat flux.

**Problem.** Lorentz invariance uniquely forces the stress–energy tensor into T<sup>μν</sup> = (ε + p) u<sup>μ</sup> u<sup>ν</sup> + p g<sup>μν</sup>, closing relativistic cosmology (Friedmann equations), stellar structure, and inviscid quark–gluon plasma flow once an equation of state p(ε) is supplied.

**How the definition helps.** Because the rest-frame tensor is diagonal diag(ε, p, p, p), boosting with the fluid four-velocity u<sup>μ</sup> produces the unique symmetric rank-2 covariant tensor built from u<sup>μ</sup> and g<sup>μν</sup> (our own). The hard work is proving hyperbolic well-posedness and shock formation for relativistic Euler equations with general equations of state (our own).

**Wikipedia:** [Perfect fluid](https://en.wikipedia.org/wiki/Perfect_fluid). It says: “In physics, a perfect fluid or ideal fluid is a fluid that can be completely characterized by its rest frame mass density ρ<sub>m</sub> and isotropic pressure p. Specifically, perfect fluids have no shear stresses, viscosity, or heat conduction.”

**Sources:**

- L. Rezzolla and O. Zanotti, Relativistic Hydrodynamics (2013)

### Scallop theorem forbids reciprocal swimming in Stokes flow

**Remember:** Time-reversibility of inertia-free Stokes flow forces any reciprocal stroke to produce zero net swimming.

*Rules out counterexamples.* Rank \#2197. MSC 76Z10 (Biopropulsion in water and in air), 76D07, 92C10. arXiv physics.flu-dyn, physics.bio-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A reciprocal swimming stroke is a periodic sequence of body shapes that retraces the exact same geometric path in reverse during the second half of the cycle (such as a one-hinge scallop).

**Problem.** Purcell's scallop theorem proves that in inertia-free Newtonian Stokes flow, no swimmer executing a reciprocal stroke can achieve net displacement regardless of how fast or slow it opens and closes.

**How the definition helps.** Because steady Stokes equations have no time derivative and are linear in boundary velocities, displacement depends solely on the oriented curve in shape space, so retracing a 1D curve cancels net motion identically (our own). The hard work is designing optimal non-reciprocal multi-degree-of-freedom strokes (traveling waves, rotating helices) and exploiting non-Newtonian or inertial symmetry breaking (our own).

**Wikipedia:** [Scallop theorem](https://en.wikipedia.org/wiki/Scallop_theorem). It says: “In physics, the scallop theorem states that a swimmer that performs a reciprocal motion cannot achieve net displacement in a low-Reynolds number Newtonian fluid environment, i.e. a fluid that is highly viscous.”

**Sources:**

- E. M. Purcell, Life at low Reynolds number (1977)

### Murray’s cube law minimizes vascular pumping plus metabolic cost

**Remember:** Minimizing Poiseuille power (\~ r<sup>−4</sup>) plus volume cost (\~ r²) forces arterial junctions to obey r<sub>0</sub>³ = r<sub>1</sub>³ + r<sub>2</sub>³.

*Makes the theorem clean to state or prove.* Rank \#6540. MSC 76Z05 (Physiological flows), 92C35. arXiv physics.bio-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Murray's law is the vascular branching relation r<sub>0</sub>³ = r<sub>1</sub>³ + r<sub>2</sub>³ connecting a parent vessel radius r<sub>0</sub> to its daughter radii r<sub>1</sub>, r<sub>2</sub> in an energy-optimal laminar transport network.

**Problem.** Balancing viscous pumping dissipation against the metabolic cost of maintaining blood volume forces volumetric flow Q ∝ r³ in every branch, making wall shear stress uniform throughout the entire vascular tree.

**How the definition helps.** Differentiating total cost P(r) = (8μL/π) Q² r<sup>−4</sup> + c π L r² with respect to radius r sets Q ∝ r³ in one line of calculus, so flow conservation Q<sub>0</sub> = Q<sub>1</sub> + Q<sub>2</sub> instantly yields r<sub>0</sub>³ = r<sub>1</sub>³ + r<sub>2</sub>³ (our own). The hard work is modifying the exponent for turbulent airways, pulsatile arteries, and non-Newtonian microvessels (our own).

**Wikipedia:** [Murray's law](https://en.wikipedia.org/wiki/Murray%27s_law). It says: “Its simplest version proposes that whenever a branch of radius r splits into two branches of radii r<sub>1</sub> and r<sub>2</sub>, then the three radii should obey the equation r³ = r<sub>1</sub>³ + r<sub>2</sub>³.”

**Sources:**

- C. D. Murray, The physiological principle of minimum work (1926)

### Strouhal number collapses flapping propulsion onto one wake band

**Remember:** Forming St = fA/U measures wake vortex spacing, collapsing efficient animal cruise into 0.2 &lt; St &lt; 0.4.

*Makes the theorem clean to state or prove.* Rank \#7508. MSC 76Z10 (Biopropulsion in water and in air), 76B47, 92C10. arXiv physics.flu-dyn, physics.bio-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For flapping wings and undulating tails, the Strouhal number St = f A / U is the dimensionless ratio of stroke frequency f times peak-to-peak excursion amplitude A to forward cruising speed U.

**Problem.** Cruising fish, cetaceans, birds, and insects across eight orders of magnitude in Reynolds number all operate in the narrow band 0.2 &lt; St &lt; 0.4 where reverse-Kármán thrust jets maximize propulsive efficiency.

**How the definition helps.** Because fA/U fixes the geometric wavelength-to-width ratio of alternating vortices shed behind an oscillating foil, wake-stability resonance selects a universal optimal Strouhal window independent of anatomy (our own). The hard work is predicting exact thrust-drag balance and efficiency curves across flexible 3D fins and wings (our own).

**Wikipedia:** [Strouhal number](https://en.wikipedia.org/wiki/Strouhal_number). It says: “The Strouhal number is often given as St = fL/U, where f is the frequency of vortex shedding in Hertz, L is the characteristic length, and U is the average flow speed in meters per second. In certain cases, like heaving (plunging) flight, this characteristic length is the amplitude of oscillation.”

**Sources:**

- G. K. Taylor, R. L. Nudds, and A. L. R. Thomas, Flying and swimming animals cruise at a Strouhal number tuned for high power efficiency (2003)

### Moens–Korteweg speed couples arterial elasticity to blood inertia

**Remember:** Coupling 1D blood momentum to elastic hoop compliance yields arterial pulse waves at speed c = √(Eh/(2ρr)).

*Makes the theorem clean to state or prove.* Rank \#7535. MSC 76Z05 (Physiological flows), 74F10. arXiv physics.bio-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Moens–Korteweg equation c = √(E h / (2 ρ r)) gives the inviscid pulse-wave speed in a fluid-filled thin-walled elastic artery of radius r, wall thickness h, and incremental Young's modulus E.

**Problem.** Heartbeat pressure perturbations propagate down elastic arteries as longitudinal fluid-structure waves whose measured speed directly diagnoses arterial stiffening noninvasively.

**How the definition helps.** Substituting Laplace's hoop-tension law ΔP = (Eh/r²)(Δr) into 1D elastic-tube mass conservation turns coupled blood-wall dynamics into the standard 1D wave equation with wave speed √(Eh/(2ρr)) (our own). The hard work is modeling nonlinear wave steepening, bifurcation reflections, and viscoelastic wall damping (our own).

**Wikipedia:** [Moens–Korteweg equation](https://en.wikipedia.org/wiki/Moens%E2%80%93Korteweg_equation). It says: “In biomechanics, the Moens–Korteweg equation models the relationship between wave speed or pulse wave velocity (PWV) and the incremental elastic modulus of the arterial wall or its distensibility.”

**Sources:**

- W. W. Nichols and M. F. O'Rourke, McDonald's Blood Flow in Arteries (2011)

### Actuator-disk momentum theory bounds ideal propulsive efficiency

**Remember:** Modeling wings or fins as a thin thrust disk bounds hover power P ≥ √(T³/(2ρA)) from momentum balance alone.

*Makes the theorem clean to state or prove.* Rank \#8603. MSC 76Z10 (Biopropulsion in water and in air), 76B99. arXiv physics.flu-dyn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Rankine–Froude actuator-disk momentum theory idealizes a hovering wing, fin, or rotor as an infinitely thin permeable disk of area A imparting a uniform pressure jump and axial jet acceleration to an inviscid streamtube.

**Problem.** Global mass, momentum, and Bernoulli energy conservation prove that hovering thrust T requires at least induced power P = √(T³/(2ρA)), and forward Froude propulsive efficiency is bounded by η = 2 / (1 + u<sub>e</sub>/U).

**How the definition helps.** Replacing complex unsteady blade or wing kinematics by control-volume jump conditions across the swept area A yields an exact lower bound on wasted wake kinetic energy in three lines of algebra (our own). The hard work is adding finite-blade tip-vortex losses, profile drag, and unsteady flapping wake roll-up (our own).

**Wikipedia:** [Momentum theory](https://en.wikipedia.org/wiki/Momentum_theory). It says: “The rotor is modeled as an infinitely thin disc, inducing a constant velocity along the axis of rotation. For a stationary open rotor with no outer duct, such as a helicopter in hover, the power required to produce a given thrust is P = √(T³/(2ρA)).”

**Sources:**

- C. P. Ellington, The aerodynamics of hovering insect flight (1984)

### Windkessel compliance collapses arterial pulse decay to an RC ODE

**Remember:** Lumping aortic compliance C and arteriolar resistance R turns diastolic arterial pressure into e<sup>−t/(RC)</sup> decay.

*Makes the theorem clean to state or prove.* Rank \#10432. MSC 76Z05 (Physiological flows), 92C35. arXiv physics.bio-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Windkessel model lumps the entire arterial tree into an elastic storage capacitor (aortic compliance C = dV/dP) discharging through a peripheral hydraulic resistor R.

**Problem.** During diastole when the aortic valve closes, systemic arterial pressure decays exponentially with time constant τ = RC, converting intermittent cardiac strokes into nearly steady capillary perfusion.

**How the definition helps.** Replacing spatially distributed pulse PDEs by global volume balance Q<sub>in</sub>(t) = C dP/dt + P/R reduces systemic hemodynamics to a single linear first-order RC circuit ODE (our own). The hard work is adding characteristic aortic impedance (three-element Windkessel) and wave reflections to match high-frequency waveforms (our own).

**Wikipedia:** [Windkessel effect](https://en.wikipedia.org/wiki/Windkessel_effect). It says: “Since the rate of blood entering these elastic arteries exceeds that leaving them via the peripheral resistance, there is a net storage of blood in the aorta and large arteries during systole, which discharges during diastole.”

**Sources:**

- O. Frank, Die Grundform des arteriellen Pulses (1899)

### Reduced frequency separates quasi-steady from wake-driven flight

**Remember:** Forming k = ωb/V compares wingbeat rate to transit speed, marking when shed wake memory dominates lift.

*Makes the theorem clean to state or prove.* Rank \#11187. MSC 76Z10 (Biopropulsion in water and in air), 76G25. arXiv physics.flu-dyn, physics.bio-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The reduced frequency k = ω b / V (with angular frequency ω, airfoil semi-chord b, and forward speed V) is the dimensionless measure of unsteadiness in oscillating airfoils and biological flapping flight.

**Problem.** Flapping wings behave quasi-steadily for k ≪ 0.05, whereas at biological cruise and hovering values k &gt; 0.2, shed trailing-edge vorticity and added mass produce strong amplitude shifts and phase lags quantified by Theodorsen's function C(k).

**How the definition helps.** Comparing the distance V/ω traveled per radian of wingbeat against the chord scale b immediately tells whether previously shed wake vortices still sit close enough to induce downwash on the wing (our own). The hard work is extending linear thin-airfoil Theodorsen theory to large-amplitude separated leading-edge vortices in insect flight (our own).

**Wikipedia:** [Reduced frequency](https://en.wikipedia.org/wiki/Reduced_frequency). It says: “Reduced frequency can be used to explain the amplitude attenuation and the phase lag of the unsteady aerodynamic forces compared to the quasi steady analysis (which in theory assumes no phase lag). Reduced frequency is denoted by the letter "k" and given by the expression k = (ω × b)/V.”

**Sources:**

- T. Theodorsen, General theory of aerodynamic instability and the mechanism of flutter (1935)

### Slender-body Stokeslets explain anisotropic flagellar thrust

**Remember:** Placing Stokeslets along a filament centerline yields twice the normal drag as tangential, enabling swimming.

*Makes the theorem clean to state or prove.* Rank \#13230. MSC 76Z10 (Biopropulsion in water and in air), 76D07. arXiv physics.flu-dyn, physics.bio-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Slender-body theory approximates the creeping Stokes flow around a thin filament of radius a ≪ ℓ by a line distribution of point-force Stokeslets f(s) placed along its centerline.

**Problem.** To leading logarithmic order in ℓ/a, a slender rod experiences roughly twice as much viscous drag moving sideways as moving lengthwise, allowing undulating flagella to push net thrust forward at zero inertia.

**How the definition helps.** Integrating the Oseen tensor along the centerline isolates a local logarithmic term with a factor of 2 between normal and tangential mobilities (our own). That drag anisotropy lets tilted flagellar waves convert transverse beats into axial propulsion even without inertia (our own).

**Wikipedia:** [Slender-body theory](https://en.wikipedia.org/wiki/Slender-body_theory). It says: “By virtue of the slenderness of the body, the force exerted on the fluid at the surface of the body may be approximated by a distribution of Stokeslets along the axis with force density f(s) per unit length.”

**Sources:**

- G. K. Batchelor, Slender-body theory for particles of arbitrary cross-section in Stokes flow, J. Fluid Mech. 44 (1970), 419–440.

### Womersley number separates parabolic from plug arterial flow

**Remember:** Grouping vessel radius and pulse frequency as α = R√(ω/ν) classifies pulsatile blood flow from parabolic to plug.

*Makes the theorem clean to state or prove.* Rank \#13380. MSC 76Z05 (Physiological flows). arXiv physics.flu-dyn, physics.bio-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Womersley number α = R√(ω/ν) is the dimensionless ratio of transient pulsatile inertia to viscous diffusion across a vessel of radius R driven at angular frequency ω.

**Problem.** The exact Bessel-function solution for oscillatory pipe flow reduces to quasi-steady parabolic Poiseuille flow when α ≪ 1 and to a phase-lagged flat plug core with thin wall Stokes layers when α ≫ 1.

**How the definition helps.** Scaling radial distance by R in the oscillatory axial momentum equation leaves iα² as the sole parameter in Bessel's equation (our own). Small- and large-argument asymptotics of J₀(i<sup>3/2</sup> α r/R) then yield both vascular regimes immediately (our own).

**Wikipedia:** [Womersley number](https://en.wikipedia.org/wiki/Womersley_number). It says: “It is a dimensionless expression of the pulsatile flow frequency in relation to viscous effects.”

**Sources:**

- J. R. Womersley, Method for the calculation of velocity, rate of flow and viscous drag in arteries when the pressure gradient is known (1955).

### Symmetric traceless Q-tensor resolves nematic defects without sign ambiguity

**Remember:** Replacing unit vector n by traceless symmetric Q = S(n⊗n − I/3) removes ±n discontinuities and models biaxial cores.

*Rules out counterexamples.* Rank \#7736. MSC 76A15 (Liquid crystals), 35Q35. arXiv cond-mat.soft, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Landau–de Gennes order parameter Q(x, t) is a symmetric, traceless 3×3 tensor encoding the second moment of the local molecular orientation distribution, vanishing in the isotropic phase and taking the form S(n⊗n − I/3) in uniaxial nematics.

**Problem.** Expanding the free energy in traces of Q, Q², Q³, and \|∇Q\|² predicts the first-order isotropic–nematic phase transition and regularizes half-integer disclination cores that have infinite Oseen–Frank energy.

**How the definition helps.** Lifting from the projective plane ℝP² into the linear space of symmetric traceless tensors makes Q automatically invariant under n → −n and allows the scalar order S to melt smoothly to zero at defect cores (our own). Proving rigorous convergence of Q-tensor flows to Ericksen–Leslie solutions in the vanishing-elasticity limit carries the PDE work (our own).

**Wikipedia:** [Landau–de Gennes theory](https://en.wikipedia.org/wiki/Landau%E2%80%93de_Gennes_theory). It says: “The phenomenological theory uses the Q tensor as an order parameter in expanding the free energy density.”

**Sources:**

- P.-G. de Gennes and J. Prost, The Physics of Liquid Crystals (1993).

### Long-wave scaling collapses free-surface thin films to one fourth-order PDE

**Remember:** Dropping O(ε²) terms in thin-film aspect ratio reduces free-surface Navier–Stokes to ∂h/∂t + ∇·(h³∇Δh) = 0.

*Makes the theorem clean to state or prove.* Rank \#7760. MSC 76A20 (Thin fluid films), 35K55. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The thin-film equation is the degenerate fourth-order parabolic PDE for the thickness h(x, t) of a viscous liquid film on a substrate, obtained by retaining only leading terms in the small film aspect ratio ε ≪ 1 under surface-tension pressure p ≈ −γ Δh.

**Problem.** All velocity and pressure variables are eliminated in closed form, yielding a single scalar evolution law whose solutions conserve liquid volume, dissipate surface energy ∫ \|∇h\|² dx, and preserve nonnegativity of film thickness.

**How the definition helps.** Because the cross-film momentum equation reduces to a Poiseuille parabola at each horizontal point, integrating across the film thickness converts the kinematic surface condition directly into a divergence flux proportional to h³∇p (our own). Proving nonnegative weak solutions and finite-speed contact-line propagation for degenerate fourth-order PDEs requires delicate entropy estimates (our own).

**Wikipedia:** [Thin-film equation](https://en.wikipedia.org/wiki/Thin-film_equation). It says: “In fluid mechanics, the thin-film equation is a partial differential equation that approximately predicts the time evolution of the thickness h of a liquid film that lies on a surface.”

**Sources:**

- A. Oron, S. H. Davis, and S. G. Bankoff, Long-scale evolution of thin liquid films, Rev. Mod. Phys. (1997).

### Oldroyd-B couples Newtonian solvent to convected elastic dumbbells

**Remember:** Splitting stress into solvent 2η<sub>s</sub> D plus upper-convected polymer τ gives an objective, closed viscoelastic PDE.

*Makes the theorem clean to state or prove.* Rank \#8811. MSC 76A10 (Viscoelastic fluids), 35Q35. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Oldroyd-B constitutive model splits total deviatoric stress into a Newtonian solvent part and a polymeric stress, T = 2η<sub>s</sub> D + τ, where τ obeys τ + λ<sub>1</sub> τ∇ = 2η<sub>p</sub> D with upper-convected derivative τ∇.

**Problem.** The Oldroyd-B system yields a closed, frame-indifferent PDE for dilute polymer solutions that preserves positive-definiteness of the underlying conformation tensor and possesses a free-energy dissipation law.

**How the definition helps.** Rewriting τ in terms of the positive-definite dumbbell conformation tensor C = I + (λ<sub>1</sub>/η<sub>p</sub>)τ reveals a trace-log entropy functional dissipated along smooth flows (our own). In ideal extensional flows, linear Hookean springs allow unbounded stretching, requiring finite-extensibility cutoffs or global regularity bounds (our own).

**Wikipedia:** [Oldroyd-B model](https://en.wikipedia.org/wiki/Oldroyd-B_model). It says: “This model can be regarded as an extension of the upper-convected Maxwell model and is equivalent to a fluid filled with elastic bead and spring dumbbells.”

**Sources:**

- J. G. Oldroyd, On the formulation of rheological equations of state, Proc. R. Soc. A (1950).

### Clausius–Duhem inequality filters admissible fluid constitutive laws

**Remember:** Requiring nonnegative local entropy production forces viscosities and thermal conductivities to be positive.

*Rules out counterexamples.* Rank \#9767. MSC 76A02 (Foundations of fluid mechanics), 80A17. arXiv physics.flu-dyn, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Clausius–Duhem inequality states that at every point of a continuum the local rate of entropy production minus entropy supply and heat-flux divergence is nonnegative for every admissible process.

**Problem.** In the Coleman–Noll procedure, demanding that a fluid constitutive relation satisfy the Clausius–Duhem inequality for all smooth velocity and temperature fields forces pressure to come from free energy and shear and bulk viscosities to be nonnegative.

**How the definition helps.** Because arbitrary instantaneous gradients can be prescribed independently in the inequality, any linear coefficient of an unconstrained gradient must vanish and quadratic dissipation forms must be positive semidefinite (our own). Verifying thermodynamic consistency for complex non-Newtonian or multiphase closures remains delicate (our own).

**Wikipedia:** [Clausius–Duhem inequality](https://en.wikipedia.org/wiki/Clausius%E2%80%93Duhem_inequality). It says: “This inequality is particularly useful in determining whether the constitutive relation of a material is thermodynamically allowable.”

**Sources:**

- B. D. Coleman and W. Noll, The thermodynamics of elastic materials with heat conduction and viscosity, Arch. Ration. Mech. Anal. (1963).

### Disjoining pressure captures intermolecular forces in ultrathin films

**Remember:** Defining Π(h) = −∂G/∂h adds van der Waals forces straight into thin-film pressure, predicting spinodal film rupture.

*Makes the theorem clean to state or prove.* Rank \#12132. MSC 76A20 (Thin fluid films), 76D45. arXiv physics.flu-dyn, cond-mat.soft. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Disjoining pressure Π(h) is the excess normal pressure in a thin fluid film relative to the bulk phase, equal to minus the derivative of the interfacial Gibbs energy per unit area with respect to film thickness h.

**Problem.** Adding −Π(h) to the capillary pressure in the thin-film equation immediately yields the stability criterion Π′(h) &gt; 0 for spinodal dewetting and determines equilibrium precursor film thicknesses.

**How the definition helps.** Encoding short-range molecular interactions as an effective pressure function of thickness h lets them enter continuum momentum balance through a single gradient −∇Π(h) (our own). Computing accurate interaction potentials across curved interfaces and resolving singular rupture profiles carry the physical and analytic work (our own).

**Wikipedia:** [Disjoining pressure](https://en.wikipedia.org/wiki/Disjoining_pressure). It says: “The concept of disjoining pressure was introduced by Derjaguin (1936) as the difference between the pressure in a region of a phase adjacent to a surface confining it, and the pressure in the bulk of this phase.”

**Sources:**

- P.-G. de Gennes, Wetting: statics and dynamics, Rev. Mod. Phys. (1985).

### Korteweg–de Vries scaling balances steepening and dispersion into solitons

**Remember:** Matching amplitude ε \~ (h/λ)² in a moving frame turns shallow water into u<sub>t</sub> + 6uu<sub>x</sub> + u<sub>xxx</sub> = 0 with elastic solitons.

*Makes the theorem clean to state or prove.* Rank \#1070. MSC 76B25 (Solitary waves for incompressible inviscid fluids), 35Q53. arXiv physics.flu-dyn, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Korteweg–de Vries (KdV) equation u<sub>t</sub> + 6uu<sub>x</sub> + u<sub>xxx</sub> = 0 is the asymptotic unidirectional shallow-water PDE obtained when weak nonlinearity balances weak frequency dispersion in a frame moving at speed √(gh).

**Problem.** Localized solitary waves (solitons) propagate without changing shape and emerge intact with only phase shifts after colliding with one another, supported by infinitely many conserved quantities.

**How the definition helps.** Passing to the co-moving characteristic frame isolates the exact slow-time balance between Burgers steepening and third-order dispersion, which turns out to be completely integrable via the inverse scattering transform (our own). Proving rigorous convergence of full water-wave solutions to KdV over long timescales requires energy estimates on the Dirichlet–Neumann operator (our own).

**Wikipedia:** [Korteweg–De Vries equation](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_equation). It says: “It is particularly notable as the prototypical example of an integrable PDE, exhibiting typical behaviors such as a large number of explicit solutions, in particular soliton solutions, and an infinite number of conserved quantities, despite the nonlinearity which typically renders PDEs intractable.”

**Sources:**

- D. J. Korteweg and G. de Vries, On the change of form of long waves advancing in a rectangular canal, Phil. Mag. (1895).

### Hydrodynamical helicity measures conserved topological linkage of vortices

**Remember:** Integrating H = ∫ u·ω dV turns knottedness of vortex tubes into an exact 3D Euler invariant.

*True by definition.* Rank \#4845. MSC 76B47 (Vortex flows for incompressible inviscid fluids), 57K10. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The hydrodynamical helicity of a fluid domain V bounded by a vortex surface (n·ω = 0) is the volume integral H = ∫<sub>V</sub> u·ω dV of velocity dotted with vorticity.

**Problem.** In smooth 3D barotropic inviscid flow, helicity is conserved for all time; for two linked closed vortex filaments of strengths κ<sub>1</sub>, κ<sub>2</sub> and Gauss linking number n, H equals 2n κ<sub>1</sub> κ<sub>2</sub>.

**How the definition helps.** Using the Euler equation and its curl, the material derivative of u·ω reduces to a pure divergence along vorticity, which vanishes when integrated over any vortex-tangent domain (our own). Showing how helicity bounds minimum kinetic energy (Arnold's inequality) connects fluid mechanics to knot theory and Biot–Savart spectra (our own).

**Wikipedia:** [Hydrodynamical helicity](https://en.wikipedia.org/wiki/Hydrodynamical_helicity). It says: “In fluid dynamics, helicity is, under appropriate conditions, an invariant of the Euler equations of fluid flow, having a topological interpretation as a measure of linkage and/or knottedness of vortex lines in the flow.”

**Sources:**

- H. K. Moffatt, The degree of knottedness of tangled vortex lines, J. Fluid Mech. (1969).

### Stokes expansion reveals amplitude dispersion of nonlinear periodic waves

**Remember:** Expanding permanent periodic water waves in steepness ka yields c = √(g/k)(1 + ½(ka)²) and sharper crests than troughs.

*Makes the theorem clean to state or prove.* Rank \#7782. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Stokes wave is a permanent-form nonlinear periodic surface gravity wave on constant-depth inviscid fluid constructed by expanding surface height, velocity potential, and phase speed in powers of wave steepness ka.

**Problem.** Nonlinear periodic deep-water waves propagate faster as amplitude increases (c² = (g/k)(1 + k²a²)), steepen into sharp crests and flat troughs, and terminate at Stokes's extreme 120° corner wave of maximum height.

**How the definition helps.** Eliminating secular resonant terms at third order in the steepness expansion immediately forces the nonlinear frequency shift ω = √(gk)(1 + ½k²a²) (our own). Proving global existence of the bifurcation branch all the way to the singular 120° highest wave required Toland and Amick–Fraenkel–Toland topological degree theory (our own).

**Wikipedia:** [Stokes wave](https://en.wikipedia.org/wiki/Stokes_wave). It says: “In fluid dynamics, a Stokes wave is a nonlinear and periodic surface wave on an inviscid fluid layer of constant mean depth.”

**Sources:**

- G. G. Stokes, On the theory of oscillatory waves, Trans. Camb. Phil. Soc. (1847).

### Velocity one-forms transport vorticity via Lie derivatives

**Remember:** Applying d to ∂ν/∂t + L<sub>u</sub> ν = db kills exact db since d² = 0, proving the flow carries dν unchanged.

*True by definition.* Rank \#8833. MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The vorticity two-form is the exterior derivative dν of the velocity one-form ν. The integral of ν along a curve is the circulation of the velocity along that curve.

**Problem.** For smooth constant-density Euler flow without nonconservative forces, the fluid flow preserves the vorticity two-form. Equivalently, vorticity flux through every material surface is constant.

**How the definition helps.** Euler’s equation reads ∂ν/∂t + Lᵤν = db, with Lᵤ the Lie derivative along the velocity and db an exact form. Applying d removes db, since d² = 0, and d commutes with Lᵤ. So ∂(dν)/∂t + Lᵤ(dν) = 0, which says the flow carries the vorticity two-form unchanged. The work is rewriting the vector momentum equation in this one-form form (our own).

**Paper or page:** [On the interplay between vortices and harmonic flows: Hodge decomposition of Euler's equations in 2d](https://arxiv.org/abs/2309.12582v1). It says: “Euler's equations are given by ∂ν/∂t + Lν♯ ν = db”

**Sources:**

- [C. Grotta-Ragazzo, B. Gustafsson and J. Koiller, On the Interplay Between Vortices and Harmonic Flows: Hodge Decomposition of Euler’s Equations in 2d (2024).](https://doi.org/10.1134/s1560354724020011)

### Boussinesq water-wave scaling retains both nonlinearity and dispersion

**Remember:** Keeping O(h²/λ²) vertical velocity curvature adds bidirectional dispersion to shallow water, predicting wave solitons.

*Makes the theorem clean to state or prove.* Rank \#8854. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction), 76B25. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Boussinesq approximation for water waves expands vertical velocity polynomially in depth to retain leading-order non-hydrostatic pressure dispersion alongside weak nonlinearity for long surface waves.

**Problem.** Unlike nondispersive shallow-water equations that steepen every wave into a bore, Boussinesq systems propagate bidirectional dispersive waves and support permanent solitary waves in both directions.

**How the definition helps.** Integrating depth-dependent vertical acceleration once adds third-order dispersive derivatives directly to the shallow-water momentum equation while still keeping the PDE purely horizontal (our own). Choosing well-posed linearizations (such as BBM-type dispersion terms) avoids short-wave ill-posedness of the original Boussinesq PDE (our own).

**Wikipedia:** [Boussinesq approximation (water waves)](https://en.wikipedia.org/wiki/Boussinesq_approximation_%28water_waves%29). It says: “This results in non-linear partial differential equations, called Boussinesq-type equations, which incorporate frequency dispersion (as opposite to the shallow water equations, which are not frequency-dispersive).”

**Sources:**

- J. Boussinesq, Théorie des ondes et des remous qui se propagent le long d'un canal rectangulaire horizontal, J. Math. Pures Appl. (1872).

### Dirichlet–Neumann maps reduce water waves to the surface

**Remember:** Mapping surface potential ψ to normal velocity G(η)ψ eliminates the bulk fluid and makes water waves Hamiltonian.

*True by definition.* Rank \#12143. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an irrotational fluid bounded above by a free surface z = η(x, t), the Dirichlet–Neumann (Poincaré–Steklov) operator G(η) maps the surface velocity potential ψ to the scaled normal derivative of its harmonic extension into the fluid.

**Problem.** Expressing bulk kinetic energy as ½∫ ψ G(η)ψ dx eliminates the entire 3D interior Laplace problem and casts the free-surface water-wave equations as a canonical Hamiltonian system in (η, ψ) alone.

**How the definition helps.** Because the velocity potential is harmonic inside the fluid, its interior values are uniquely determined by its surface trace ψ (our own). Green's identity writes ½∫\|∇Φ\|² dV purely as a surface pairing ½∫ ψ G(η)ψ dx, reducing dimension by one (our own).

**Wikipedia:** [Poincaré–Steklov operator](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Steklov_operator). It says: “a Poincaré–Steklov operator (after Henri Poincaré and Vladimir Steklov) maps the values of one boundary condition of the solution of an elliptic partial differential equation in a domain to the values of another boundary condition.”

**Sources:**

- W. Craig and C. Sulem, Numerical simulation of gravity waves, J. Comput. Phys. 108 (1993), 73–83.

### Hodge splitting isolates harmonic fluid flows

**Remember:** Harmonic fields have zero curl and divergence, isolating the exact ambiguity in recovering flow from vorticity.

*Makes the theorem clean to state or prove.* Rank \#12154. MSC 76B47 (Vortex flows for incompressible inviscid fluids), 58A14. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a compact oriented Riemannian surface without boundary, a smooth tangent field is harmonic if its divergence and curl both vanish. These are exactly the fields that can be added to a velocity without changing its divergence or its vorticity.

**Problem.** Two divergence-free velocities on the same such surface have the same vorticity exactly when their difference is harmonic. Thus vorticity determines the velocity on a sphere, but not on a flat torus.

**How the definition helps.** The difference of two divergence-free fields is divergence-free, and it has zero curl exactly when their vorticities agree (our own). Hodge theory gives no nonzero harmonic fields on the sphere. On a flat torus, nonzero constant fields are harmonic.

**Paper or page:** [On the interplay between vortices and harmonic flows: Hodge decomposition of Euler's equations in 2d](https://arxiv.org/abs/2309.12582v1). It says: “If v is divergence free, then in the Hodge decomposition of ν = v♭ there is no component df.”

**Sources:**

- [C. Grotta-Ragazzo, B. Gustafsson and J. Koiller, On the Interplay Between Vortices and Harmonic Flows: Hodge Decomposition of Euler’s Equations in 2d (2024).](https://doi.org/10.1134/s1560354724020011)

### Distributional curl locates vortex sheet strength

**Remember:** Defining vorticity by ∫ u·curl φ dV turns tangential velocity jumps across a sheet into density n × \[u\].

*True by definition.* Rank \#12820. MSC 76B47 (Vortex flows for incompressible inviscid fluids). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The distributional vorticity ω of a locally integrable velocity u is its curl taken against test fields. That is, ⟨ω,φ⟩ = ∫u·curl φ dV for every smooth compactly supported field φ. Unlike the pointwise curl, it keeps the boundary terms that integration by parts produces where u jumps.

**Problem.** Let a three-dimensional velocity u be smooth up to each side of a smooth sheet with unit normal n. Its distributional vorticity contains a sheet term of density n × \[u\], where \[u\] is the jump of u in the direction of n.

**How the definition helps.** Integrating by parts on each side leaves boundary integrals over the sheet with opposite outward normals (our own). Their sum is the sheet term n × \[u\].

**Wikipedia:** [Vortex sheet](https://en.wikipedia.org/wiki/Vortex_sheet). It says: “the normal component of the flow velocity is continuous.”

**Sources:** none listed.

### Wave action survives energy exchange with currents

**Remember:** Dividing wave energy by intrinsic frequency cancels current-exchange terms, restoring a conservation law.

*Makes the theorem clean to state or prove.* Rank \#12958. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Wave action density is wave energy density divided by the intrinsic angular frequency. The intrinsic frequency is the frequency seen by an observer moving with the local mean current.

**Problem.** Consider a small-amplitude wave train with one local frequency on a current that varies slowly over a wavelength and a wave period. Without forcing or damping, wave action density obeys a local conservation law to leading order, where the intrinsic frequency stays away from zero.

**How the definition helps.** Wave energy alone changes as the waves exchange energy with the varying current (our own). Dividing by the intrinsic frequency cancels the leading exchange term, which leaves a conservation law (our own). The work is deriving the averaged wave equations under the slow-variation assumption (our own).

**Wikipedia:** [Wave action (continuum mechanics)](https://en.wikipedia.org/wiki/Wave_action_%28continuum_mechanics%29). It says: “However, wave action is a quantity which is conserved for the wave-part of the motion.”

**Sources:**

- [F. P. Bretherton and C. J. R. Garrett, Wavetrains in inhomogeneous moving media (1968).](https://doi.org/10.1098/rspa.1968.0034)

### Piola transform preserves surface flux and incompressibility

**Remember:** Scaling pulled-back velocity by det(DF)·DF⁻¹ preserves surface fluxes, carrying ∇·u = 0 to flat coordinates.

*True by definition.* Rank \#13150. MSC 76B15 (Water waves, gravity waves; dispersion and scattering, nonlinear interaction). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let F be a smooth coordinate change from a flat reference region to the fluid region, with det DF &gt; 0. The Piola transform of a fluid velocity u is the reference field det DF(X) · DF(X)⁻¹ u(F(X)). Its flux through each reference surface equals the flux of u through the image surface (our own).

**Problem.** If a smooth fluid velocity has zero divergence, so does its Piola transform.

**How the definition helps.** Zero divergence means zero net outward flux from every small region, and the Piola transform preserves flux region by region (our own). The divergence theorem then carries zero divergence from fluid to reference region. Transforming velocity by DF⁻¹ alone misses the change in area that the determinant supplies.

**Paper or page:** [Symmetric doubly periodic gravity-capillary waves with small vorticity](https://arxiv.org/abs/2204.13093v3). It says: “In particular, the property of being divergence free is conserved under flattening.”

**Sources:**

- [D. Svensson Seth, K. Varholm and E. Wahlén, Symmetric doubly periodic gravity-capillary waves with small vorticity (2024).](https://doi.org/10.1016/j.aim.2024.109683)

### Leray projection eliminates pressure from Navier–Stokes

**Remember:** Projecting orthogonally onto divergence-free fields kills ∇p, turning Navier–Stokes into an evolution for u.

*True by definition.* Rank \#1911. MSC 76D05 (Navier-Stokes equations for incompressible viscous fluids), 35Q30, 42B15. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Leray (Helmholtz–Leray) projection P maps any L² vector field u onto its divergence-free component v in the orthogonal splitting u = v + ∇q, given on ℝⁿ by P(u) = u − ∇Δ⁻¹(∇·u).

**Problem.** Applying P to the incompressible Navier–Stokes equations eliminates the pressure gradient identically, yielding the closed evolution equation ∂<sub>t</sub> u + P(u·∇u) = νΔu in the space of divergence-free fields.

**How the definition helps.** Because P annihilates every gradient field ∇p and leaves divergence-free u and Δu invariant (on ℝⁿ or via the Stokes operator), pressure drops out immediately (our own). The analytical work shifts to bounding the nonlocal Riesz-transform multiplier δ<sub>kj</sub> − ξ<sub>k</sub> ξ<sub>j</sub>/\|ξ\|² (our own).

**Wikipedia:** [Leray projection](https://en.wikipedia.org/wiki/Leray_projection). It says: “It takes a vector field—essentially a description of how something moves at each point in space—and extracts the part that represents incompressible (divergence-free) flow.”

**Sources:**

- J. Leray, Sur le mouvement d'un liquide visqueux emplissant l'espace, Acta Math. 63 (1934), 193–248.

### Lorentz reciprocal theorem extracts creeping forces from auxiliary flows

**Remember:** Pairing any two Stokes flows via ∫ u·(σ′·n) dS = ∫ u′·(σ·n) dS computes drag and swimming speed directly.

*True by definition.* Rank \#3494. MSC 76D07 (Stokes and related (Oseen, etc.) flows). arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Lorentz reciprocal theorem is the symmetry identity ∫<sub>S</sub> u·(σ′·n) dS = ∫<sub>S</sub> u′·(σ·n) dS relating any two divergence-free solutions (u, σ) and (u′, σ′) of the homogeneous Stokes equations in the same domain.

**Problem.** Force, torque, and microswimmer propulsion velocity in complex ambient flows can be computed directly as surface integrals against a single known rigid-body auxiliary Stokes flow without solving the full boundary-value problem.

**How the definition helps.** Because the viscous stress tensor is symmetric and linear in rate-of-strain, the inner product σ : ∇u′ equals σ′ : ∇u identically, so integrating by parts swaps the two flows onto the boundary in one step (our own). Choosing an auxiliary test flow with closed-form traction carries the ingenuity in each application (our own).

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “The Lorentz reciprocal theorem states a relationship between two Stokes flows in the same region.”

**Sources:**

- J. Happel and H. Brenner, Low Reynolds Number Hydrodynamics (1965).

### Oseen tensor (Stokeslet) builds creeping flows by linear superposition

**Remember:** The point-force Green's tensor J(r) = (I/r + rr/r³)/(8πμ) solves arbitrary creeping flows via boundary integrals.

*True by definition.* Rank \#4871. MSC 76D07 (Stokes and related (Oseen, etc.) flows), 35A08. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Oseen tensor J(r) = (1/(8πμ))(I/\|r\| + rr/\|r\|³) is the fundamental Green's function of the 3D incompressible Stokes equations, giving the Stokeslet velocity field F·J(r) driven by a point force F at the origin.

**Problem.** Every exterior creeping flow past rigid bodies or droplets admits an exact boundary-integral representation built from surface distributions of Stokeslets and their multipole derivatives.

**How the definition helps.** Linearity of the Stokes operator lets the point-force kernel convolve with arbitrary boundary tractions, reducing 3D PDE domains to 2D surface integral equations (our own). The slow 1/r decay of the Stokeslet causes long-range hydrodynamic interactions that diverge in unbounded suspensions without renormalization (our own).

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “The primary Green's function of Stokes flow is the Stokeslet, which is associated with a singular point force embedded in a Stokes flow. From its derivatives, other fundamental solutions can be obtained.”

**Sources:**

- S. Kim and S. J. Karrila, Microhydrodynamics (1991).

### Oseen far-field advection resolves Stokes's 2D cylinder drag paradox

**Remember:** Retaining uniform far-field advection ρ(U·∇)u cures the logarithmic infinity blocking 2D Stokes flow past a cylinder.

*Rules out counterexamples.* Rank \#5775. MSC 76D07 (Stokes and related (Oseen, etc.) flows), 76M45. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Oseen equations replace zero inertia in Stokes flow by the linearized uniform-stream advection term ρ(U·∇)u = −∇p + μΔu, retaining convection where far-field inertial and viscous forces become comparable.

**Problem.** Whereas the pure 2D Stokes equations admit no nontrivial solution around a cylinder matching a finite uniform stream at infinity (Stokes's paradox), the Oseen equations yield a unique solution with an asymmetric wake and finite drag.

**How the definition helps.** In 2D, the Stokes fundamental solution grows like ln r so inertia O(\|u\|²/r) eventually overtakes viscosity O(ν\|u\|/r²) at distance r \~ ν/U; keeping U·∇u restores exponential decay outside the wake (our own). Matching the inner Stokes expansion to the outer Oseen expansion via matched asymptotics gives Lamb's exact low-Re cylinder drag formula (our own).

**Wikipedia:** [Oseen equations](https://en.wikipedia.org/wiki/Oseen_equations). It says: “He developed a correction term, which included inertial factors, for the flow velocity used in Stokes' calculations, to solve the problem known as Stokes' paradox.”

**Sources:**

- C. W. Oseen, Über die Stokes'sche Formel und über eine verwandte Aufgabe in der Hydrodynamik, Ark. Mat. Astron. Fys. (1910).

### Hadamard shape derivatives optimize drag-minimizing viscous body geometries

**Remember:** Concentrating domain perturbations onto normal boundary shifts yields Pironneau's shape gradient for minimum viscous drag.

*Makes the theorem clean to state or prove.* Rank \#5796. MSC 76D55 (Flow control and optimization for incompressible viscous fluids), 49Q10. arXiv math.OC, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Shape optimization for viscous flow minimizes a hydrodynamic cost functional (such as energy dissipation or drag) over admissible body domains Ω subject to the Stokes or Navier–Stokes PDE constraints.

**Problem.** By the Hadamard–Zolésio structure theorem, the first variation of drag with respect to smooth boundary deformations depends solely on the normal boundary velocity weighted by the product of primal and adjoint wall shears (giving Pironneau's optimal prolate Stokes body).

**How the definition helps.** Projecting arbitrary domain diffeomorphisms onto normal boundary displacements collapses infinite-dimensional geometry variations into a single boundary integral gradient computed from one state and one adjoint solve (our own). Guaranteeing existence of an optimal shape without wild boundary oscillations requires perimeter or curvature regularization (our own).

**Wikipedia:** [Shape optimization](https://en.wikipedia.org/wiki/Shape_optimization). It says: “The typical problem is to find the shape which is optimal in that it minimizes a certain cost functional while satisfying given constraints. In many cases, the functional being solved depends on the solution of a given partial differential equation defined on the variable domain.”

**Sources:**

- O. Pironneau, On optimum profiles in Stokes flow, J. Fluid Mech. (1973).

### Burgers vortex balances axial stretching against viscous core diffusion

**Remember:** Superposing axisymmetric stagnation strain (−αr/2, 0, αz) onto a swirl tube locks vorticity into a steady Gaussian core.

*Makes the theorem clean to state or prove.* Rank \#6730. MSC 76D17 (Viscous vortex flows), 76D05. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Burgers (Burgers–Rott) vortex is an exact steady 3D Navier–Stokes solution combining axisymmetric straining flow u<sub>r</sub> = −αr/2, u<sub>z</sub> = αz with an azimuthal swirl whose Gaussian vorticity core has fixed width √(2ν/α).

**Problem.** Even though 3D vortex stretching amplifies peak vorticity exponentially, radial inward advection and viscous diffusion balance it exactly into a finite-dissipation steady vortex tube modeling turbulent filaments and tornadoes.

**How the definition helps.** Choosing an affine stagnation background turns the 3D vorticity equation into a linear radial Fokker–Planck ODE whose exact equilibrium is a Gaussian independent of circulation Γ (our own). Establishing nonlinear stability of the Burgers vortex against arbitrary 3D perturbations at large circulation requires subtle spectral analysis (our own).

**Wikipedia:** [Burgers vortex](https://en.wikipedia.org/wiki/Burgers_vortex). It says: “An inward, radial flow, tends to concentrate vorticity in a narrow column around the symmetry axis, while an axial stretching causes the vorticity to increase. At the same time, viscous diffusion tends to spread the vorticity. The stationary Burgers vortex arises when the three effects are in balance.”

**Sources:**

- J. M. Burgers, A mathematical model illustrating the theory of turbulence, Adv. Appl. Mech. (1948).

### Energy-form Stokes operator yields an eigenfunction basis

**Remember:** Defining Stokes operator A by ⟨Au, v⟩ = ∫ ∇u:∇v on solenoidal H¹₀ fields makes A⁻¹ compact and self-adjoint.

*True by definition.* Rank \#7805. MSC 76D07 (Stokes and related (Oseen, etc.) flows), 35P05, 35Q30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a bounded domain, let V be the divergence-free fields in H¹₀, the space of fields with square-integrable gradient and zero boundary values. Let H be the closure of V in L², the square-integrable fields. The Stokes operator A on H is defined by its energy form: ⟨Au, v⟩ = ∫∇u : ∇v for all v in V.

**Problem.** The Stokes operator of a bounded domain is self-adjoint and positive, with compact inverse. So H has an orthonormal basis of Stokes eigenfunctions, with eigenvalues 0 &lt; λ₁ ≤ λ₂ ≤ … tending to infinity.

**How the definition helps.** The form is symmetric and coercive on V by Poincaré's inequality, so Lax–Milgram makes A self-adjoint and positive with bounded inverse (our own). Rellich's theorem makes V embed compactly into H, so the inverse is compact and the spectral theorem gives the basis (our own). The usual definition, minus the projected Laplacian on H² fields, needs a smooth boundary, and Stokes regularity theory shows that the two agree (our own).

**Paper or page:** [Natural convection in the horizontal annulus: critical Rayleigh number for the steady problem](https://arxiv.org/abs/2502.04994). It says: “The Stokes operator is an operator with a pure point spectrum.”

**Sources:** none listed.

### Enstrophy bounds vorticity and prevents 2D blow-up

**Remember:** Integrating squared vorticity E = ½∫\|ω\|² gives a non-increasing H¹ bound in 2D, blocking finite-time blow-up.

*Makes the theorem clean to state or prove.* Rank \#7826. MSC 76D05 (Navier-Stokes equations for incompressible viscous fluids), 76B03. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The enstrophy of an incompressible velocity field u is half the integrated squared vorticity, ℰ = ½∫\|∇ × u\|² dV, which equals the squared H¹ seminorm ½∫\|∇u\|² dV on periodic or whole-space domains.

**Problem.** In two-dimensional unforced Navier–Stokes flow, enstrophy is strictly non-increasing for all time, giving global H¹ control that rules out finite-time singularity formation and blocks a forward energy cascade.

**How the definition helps.** In 2D, scalar vorticity ω satisfies ∂<sub>t</sub> ω + u·∇ω = νΔω with zero vortex-stretching term (ω·∇)u (our own). Multiplying by ω and integrating gives dℰ/dt = −ν∫\|∇ω\|² ≤ 0 directly, a control that fails in 3D where stretching can amplify enstrophy (our own).

**Wikipedia:** [Enstrophy](https://en.wikipedia.org/wiki/Enstrophy). It says: “This quantity is the squared seminorm \|u\|² in the Sobolev space H¹(Ω)ⁿ.”

**Sources:**

- O. A. Ladyzhenskaya, The Mathematical Theory of Viscous Incompressible Flow (1969).

### Landau–Squire momentum scaling gives an exact laminar round jet

**Remember:** Enforcing u \~ 1/r scaling with conserved momentum flux solves 3D Navier–Stokes in closed form for a round jet.

*Makes the theorem clean to state or prove.* Rank \#8869. MSC 76D25 (Wakes and jets), 76D05. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Landau–Squire jet is the exact axisymmetric, scale-invariant (−1)-homogeneous solution of the steady 3D incompressible Navier–Stokes equations describing a submerged round jet issuing from a point source of momentum F.

**Problem.** Unlike boundary-layer jet approximations, the full 3D Navier–Stokes equations admit a closed-form elementary jet velocity field parametrized purely by the dimensionless momentum flux F/(ρν²).

**How the definition helps.** Scale invariance u(λx) = λ⁻¹ u(x) reduces the axisymmetric Stokes streamfunction to ψ = ν r f(cos θ), collapsing the full nonlinear Navier–Stokes PDE to a Riccati ODE solvable by elementary functions (our own). Analyzing the singular limit F/(ρν²) → ∞ recovers Schlichting's narrow boundary-layer jet and exposes jet instabilities (our own).

**Wikipedia:** [Landau–Squire jet](https://en.wikipedia.org/wiki/Landau%E2%80%93Squire_jet). It says: “In fluid dynamics, Landau–Squire jet or Submerged Landau jet describes a round submerged jet issued from a point source of momentum into an infinite fluid medium of the same kind. This is an exact solution to the incompressible form of the Navier-Stokes equations.”

**Sources:**

- L. D. Landau, A new exact solution of the Navier–Stokes equations, Dokl. Akad. Nauk SSSR (1944).

### Minimum dissipation gives unique Stokes velocity

**Remember:** Stokes flow minimizes strictly convex viscous dissipation among matching solenoidal fields, forcing uniqueness.

*True by definition.* Rank \#9788. MSC 76D07 (Stokes and related (Oseen, etc.) flows), 76M30. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Viscous dissipation of a velocity field is the integral of the squared symmetric part of its gradient, times a constant positive viscosity. For steady flow without body force, a Stokes velocity is a divergence-free field that minimizes dissipation among divergence-free fields with the same boundary values.

**Problem.** On a bounded connected region with sufficiently smooth boundary, there is at most one Stokes velocity with given values on the whole boundary.

**How the definition helps.** Dissipation is a strictly convex function of the symmetric gradient. Two distinct admissible velocities differ by a field vanishing on the boundary, so by Korn’s inequality their symmetric gradients differ (our own). Strict convexity then gives their average strictly less dissipation than the mean of their dissipations (our own). The average is admissible, so both cannot be minimizers.

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “The Stokes solution dissipates less energy than any other solenoidal vector field with the same boundary velocities”

**Sources:** none listed.

### Batchelor trailing vortex links swirl decay to axial wake velocity deficit

**Remember:** Parabolic far-wake similarity solves viscous trailing-vortex decay and predicts an axial jet driven by core suction.

*Makes the theorem clean to state or prove.* Rank \#11314. MSC 76D17 (Viscous vortex flows), 76D25. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Batchelor (q-vortex) trailing vortex is the far-field axisymmetric viscous similarity solution coupling a Lamb–Oseen swirling core to an axial velocity deficit driven by radial pressure drop.

**Problem.** Trailing aircraft wingtip vortices obey a single dimensionless swirl parameter q that controls both viscous core spreading and the threshold (q ≈ 1.5) for helical inviscid vortex breakdown.

**How the definition helps.** Applying boundary-layer slender-vortex scaling far downstream turns 3D steady Navier–Stokes into coupled radial diffusion equations solved analytically by Gaussian swirl and confluent-hypergeometric axial profiles (our own). Predicting nonlinear vortex breakdown and Crow long-wave mutual instability requires 3D stability analysis (our own).

**Wikipedia:** [Batchelor vortex](https://en.wikipedia.org/wiki/Batchelor_vortex). It says: “In fluid dynamics, Batchelor vortices, first described by George Batchelor in a 1964 article, have been found useful in analyses of airplane vortex wake hazard problems.”

**Sources:**

- G. K. Batchelor, Axial flow in trailing line vortices, J. Fluid Mech. (1964).

### Orr–Sommerfeld eigenvalue ODE governs viscous parallel shear stability

**Remember:** Normal-mode Fourier ansatz reduces 3D viscous parallel shear stability to one fourth-order eigenvalue ODE.

*Makes the theorem clean to state or prove.* Rank \#2386. MSC 76E05 (Parallel shear flows in hydrodynamic stability), 37L15. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Orr–Sommerfeld equation is the fourth-order linear ordinary differential eigenvalue equation (U − c)(φ″ − α²φ) − U″φ = (1/(iαRe))(φ″″ − 2α²φ″ + α⁴φ) governing 2D infinitesimal streamfunction modes exp(iα(x − ct))φ(y) on a parallel base shear U(y).

**Problem.** Linear viscous stability of plane Poiseuille, Couette, and Blasius boundary-layer flows reduces completely to locating whether any eigenvalue phase speed c has positive imaginary part Im(c) &gt; 0.

**How the definition helps.** Translational invariance in streamwise space and time turns linearized Navier–Stokes into an ODE eigenvalue problem, while Squire's theorem ensures 2D modes go unstable first (our own). Extracting critical Reynolds numbers requires singular perturbation asymptotics across thin critical and wall layers where 1/(αRe) multiplies the highest derivative (our own).

**Wikipedia:** [Orr–Sommerfeld equation](https://en.wikipedia.org/wiki/Orr%E2%80%93Sommerfeld_equation). It says: “The Orr–Sommerfeld equation, in fluid dynamics, is an eigenvalue equation describing the linear two-dimensional modes of disturbance to a viscous parallel flow.”

**Sources:**

- P. G. Drazin and W. H. Reid, Hydrodynamic Stability (2004).

### Baroclinic isopycnal–isobar tilt converts potential energy into cyclones

**Remember:** Sloping density surfaces across pressure surfaces store available potential energy released as mid-latitude cyclones.

*Makes the theorem clean to state or prove.* Rank \#2899. MSC 76E20 (Stability and instability of geophysical and astrophysical flows), 86A10. arXiv physics.ao-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Baroclinic instability is the geophysical fluid instability of a rotating, stratified zonal flow in thermal-wind balance whose surfaces of constant density (isopycnals) intersect surfaces of constant pressure (isobars).

**Problem.** Because pole-to-equator temperature gradients tilt isopycnals, fluid parcels moving along shallow wedges flatter than the isopycnal slope lower the center of mass, spontaneously generating synoptic weather cyclones and ocean mesoscale eddies.

**How the definition helps.** Computing the potential-energy change of an adiabatic wedge exchange immediately shows energy release whenever parcel trajectory slope lies between zero and the isopycnal slope (our own). Deriving the exact growth-rate cutoff and vertical phase tilt requires solving Eady's or Phillips's quasi-geostrophic potential-vorticity eigenvalue problem (our own).

**Wikipedia:** [Baroclinic instability](https://en.wikipedia.org/wiki/Baroclinic_instability). It says: “The intersecting of isobars and isopycnals in a baroclinic medium may cause baroclinic instabilities to occur.”

**Sources:**

- E. T. Eady, Long waves and cyclone waves, Tellus (1949).

### Stuart–Landau cubic amplitude ODE classifies weakly nonlinear onset

**Remember:** Reducing near-critical flow to dA/dt = σA − l\|A\|²A lets Re(l) decide gentle saturation versus subcritical jump.

*Makes the theorem clean to state or prove.* Rank \#3520. MSC 76E30 (Nonlinear effects in hydrodynamic stability), 37G15. arXiv physics.flu-dyn, nlin.PS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Stuart–Landau equation dA/dt = σA − (l/2) A\|A\|² is the universal weakly nonlinear normal-form ODE governing the complex amplitude A(t) of a single unstable hydrodynamic mode just beyond linear criticality.

**Problem.** The sign of the real Landau constant l<sub>r</sub> immediately distinguishes supercritical bifurcations that saturate smoothly at \|A\| ∝ √σ<sub>r</sub> (like Taylor–Couette and Rayleigh–Bénard) from subcritical bifurcations that jump to finite-amplitude turbulence below linear threshold (like plane Poiseuille flow).

**How the definition helps.** Expanding velocity in powers of distance to threshold and imposing a Fredholm solvability condition at cubic order projects the infinite-dimensional Navier–Stokes PDE onto one universal complex scalar ODE (our own). Computing the exact Landau coefficient l<sub>r</sub> from adjoint eigenfunctions and extending to spatial modulation (complex Ginzburg–Landau) carries the asymptotic work (our own).

**Wikipedia:** [Stuart–Landau equation](https://en.wikipedia.org/wiki/Stuart%E2%80%93Landau_equation). It says: “The perturbation in the vicinity of bifurcation is governed by the following equation dA/dt=σA−(l/2)A\|A\|².”

**Sources:**

- J. T. Stuart, On the non-linear mechanics of wave disturbances in stable and unstable parallel flows, J. Fluid Mech. (1960).

### Taylor–Goldstein ODE governs stability of stratified inviscid shear flows

**Remember:** Adding N²/(U − c)² to Rayleigh's ODE unifies internal gravity waves and Kelvin–Helmholtz shear instability in one equation.

*Makes the theorem clean to state or prove.* Rank \#4197. MSC 76E20 (Stability and instability of geophysical and astrophysical flows), 76E05. arXiv physics.flu-dyn, physics.ao-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Taylor–Goldstein equation φ″ + \[N²/(U − c)² − U″/(U − c) − k²\]φ = 0 is the linear 2D normal-mode ODE for inviscid Boussinesq disturbances on a stratified parallel shear flow U(z) with buoyancy frequency N(z).

**Problem.** All inviscid stratified shear instabilities—Kelvin–Helmholtz billows, Holmboe waves, and internal-wave critical-layer absorption—follow from the eigenvalue spectrum of this single second-order ODE, including Howard's semicircle bound and Miles–Howard stability.

**How the definition helps.** Combining linearized Boussinesq momentum and buoyancy into one streamfunction mode produces the exact singular Sturm–Liouville equation whose quadratic denominator (U − c)² directly exposes the dimensionless Richardson number N²/(U′)² (our own). Handling critical levels where U(z) = c requires Frobenius branch-cut analysis and viscous regularization (our own).

**Wikipedia:** [Taylor–Goldstein equation](https://en.wikipedia.org/wiki/Taylor%E2%80%93Goldstein_equation). It says: “It describes the dynamics of the Kelvin–Helmholtz instability, subject to buoyancy forces (e.g. gravity), for stably stratified fluids in the dissipation-less limit.”

**Sources:**

- J. W. Miles, On the stability of heterogeneous shear flows, J. Fluid Mech. (1961).

### Nonlinear Schrödinger envelope PDE governs weakly nonlinear wave packets

**Remember:** Multiple-scale envelope expansion collapses weakly nonlinear dispersive waves into integrable iA<sub>t</sub> + αA<sub>xx</sub> + β\|A\|²A = 0.

*Makes the theorem clean to state or prove.* Rank \#4217. MSC 76E30 (Nonlinear effects in hydrodynamic stability), 35Q55. arXiv physics.flu-dyn, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The one-dimensional cubic nonlinear Schrödinger equation (NLSE) i ∂A/∂t + α ∂²A/∂x² + β \|A\|² A = 0 governs the slow space-time evolution of the complex amplitude envelope A of a quasi-monochromatic dispersive wave packet.

**Problem.** Because the 1D NLSE is completely integrable via Zakharov–Shabat inverse scattering, deep-water wave packets exhibit exact envelope solitons, Peregrine breathers (rogue-wave prototypes), and infinitely many conservation laws.

**How the definition helps.** Separating fast carrier oscillations from slow group-velocity modulation averages out quadratic harmonics into a single universal cubic dispersion–nonlinearity balance (our own). Extending envelope approximations to 2D oblique waves (Davey–Stewartson) or steep breaking waves breaks 1D integrability (our own).

**Wikipedia:** [Nonlinear Schrödinger equation](https://en.wikipedia.org/wiki/Nonlinear_Schr%C3%B6dinger_equation). It says: “More generally, the NLSE appears as one of universal equations that describe the evolution of slowly varying packets of quasi-monochromatic waves in weakly nonlinear media that have dispersion.”

**Sources:**

- V. E. Zakharov, Stability of periodic waves of finite amplitude on the surface of a deep fluid, J. Appl. Mech. Tech. Phys. (1968).

### Non-normal pseudospectra explain transient shear amplification below onset

**Remember:** Replacing eigenvalues by ε-pseudospectra ‖(A − λI)⁻¹‖ ≥ 1/ε explains huge O(Re) algebraic growth in stable shear.

*Rules out counterexamples.* Rank \#4896. MSC 76E05 (Parallel shear flows in hydrodynamic stability), 47A10. arXiv physics.flu-dyn, math.SP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The ε-pseudospectrum of a linear stability operator A is the set of complex numbers λ where the resolvent norm satisfies ‖(A − λI)⁻¹‖ ≥ 1/ε, measuring sensitivity of eigenvalues and transient growth for non-normal operators.

**Problem.** Even when every Orr–Sommerfeld eigenvalue decays (as in plane Couette and pipe Poiseuille flow at all Re), non-orthogonal eigenmodes create O(Re) transient energy amplification whose lower bound is fixed by pseudospectral protrusion into the unstable half-plane.

**How the definition helps.** Because the Kreiss matrix theorem ties maximum transient norm growth directly to the supremum of Re(λ) ‖(A − λI)⁻¹‖ in the right half-plane, pseudospectra expose subcritical transition mechanisms invisible to eigenvalues alone (our own). Linking linear transient amplification to self-sustaining nonlinear turbulent states carries the full transition problem (our own).

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “Knowledge of the pseudospectrum can be particularly useful for understanding non-normal operators and their eigenfunctions.”

**Sources:**

- L. N. Trefethen and M. Embree, Spectra and Pseudospectra (2005).

### Rayleigh–Kuo criterion gates barotropic planetary jet instability

**Remember:** Shifting shear curvature by planetary vorticity gradient β proves zonal jets stay stable unless β − U″(y) changes sign.

*Rules out counterexamples.* Rank \#4922. MSC 76E20 (Stability and instability of geophysical and astrophysical flows), 76E05. arXiv physics.ao-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Rayleigh–Kuo criterion states that a necessary condition for barotropic linear instability of a zonal jet U(y) on a rotating β-plane is that the meridional gradient of absolute vorticity, β − U″(y), changes sign inside the domain.

**Problem.** Planetary rotation (β &gt; 0) stabilizes eastward and moderate shear jets that would violate Rayleigh's non-rotating inflection-point criterion, explaining why atmospheric jet streams persist coherently.

**How the definition helps.** Replacing U″ by U″ − β in Rayleigh's integral identity immediately yields Im(c) ∫ (β − U″)\|φ\|²/\|U − c\|² dy = 0, so a fixed sign of β − U″ forces Im(c) = 0 in one line (our own). Extending the sign-change test to full 3D stratified quasi-geostrophic flows produces the Charney–Stern potential-vorticity criterion (our own).

**Wikipedia:** [Rayleigh–Kuo criterion](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Kuo_criterion). It says: “The Kuo criterion states that for barotropic instability to occur, the gradient of the absolute vorticity must change its sign at some point within the boundaries of the current.”

**Sources:**

- H.-L. Kuo, Dynamic instability of two-dimensional nondivergent flow in a barotropic atmosphere, J. Meteorol. (1949).

### Benjamin–Feir modulational instability breaks deep-water wave trains

**Remember:** Reducing deep-water wave packets to focusing NLS proves uniform Stokes wave trains break into sidebands for kh &gt; 1.363.

*Makes the theorem clean to state or prove.* Rank \#4944. MSC 76E30 (Nonlinear effects in hydrodynamic stability), 76B15, 37K45. arXiv physics.flu-dyn, nlin.PS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Modulational (Benjamin–Feir) instability is the nonlinear sideband instability of a uniform periodic deep-water Stokes wave train governed by the focusing cubic nonlinear Schrödinger (NLS) envelope equation.

**Problem.** Uniform finite-amplitude surface gravity waves on deep water (kh &gt; 1.363) are always unstable to long-wavelength amplitude modulations, focusing energy into localized wave groups and rogue waves.

**How the definition helps.** Passing to the group-velocity moving envelope coordinate collapses nonlinear water waves to iA<sub>t</sub> + α A<sub>xx</sub> + β \|A\|² A = 0, whose uniform plane wave immediately becomes unstable whenever the Lighthill criterion αβ &gt; 0 holds (our own). Tracing recurrent Fermi–Pasta–Ulam modulation cycles and wave breaking beyond the NLS approximation requires higher-order Dysthe or full Euler equations (our own).

**Wikipedia:** [Modulational instability](https://en.wikipedia.org/wiki/Modulational_instability). It says: “It is widely believed that the phenomenon was first discovered − and modeled − for periodic surface gravity waves (Stokes waves) on deep water by T. Brooke Benjamin and Jim E. Feir, in 1967.”

**Sources:**

- T. B. Benjamin and J. E. Feir, The disintegration of wave trains on deep water, J. Fluid Mech. (1967).

### Kruskal–Shafranov kink limit bounds stable axial current in plasma columns

**Remember:** Keeping safety factor q &gt; 1 stops helical magnetic pinch forces from overpowering axial field tension into m = 1 kinks.

*Rules out counterexamples.* Rank \#6749. MSC 76E25 (Stability and instability of magnetohydrodynamic and electrohydrodynamic flows), 76W05. arXiv physics.plasm-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kruskal–Shafranov kink instability is the current-driven helical (m = 1) ideal MHD instability of a magnetized plasma column that occurs when the axial current exceeds the threshold where edge magnetic field lines twist more than once around the torus (safety factor q &lt; 1).

**Problem.** Tokamaks and astrophysical jets remain free of catastrophic large-scale external kink disruption only while their axial current stays below the Kruskal–Shafranov limit.

**How the definition helps.** Evaluating the ideal MHD energy functional δW for a helical displacement immediately pits destabilizing poloidal magnetic pressure on the inside of a bend against stabilizing axial field-line bending, yielding the exact pitch threshold q = 1 (our own). Stabilizing kink modes near conducting walls or finite-pressure ballooning limits requires full toroidal equilibrium analysis (our own).

**Wikipedia:** [Kink instability](https://en.wikipedia.org/wiki/Kink_instability). It says: “It typically develops in a thin plasma column carrying a strong axial current which exceeds the Kruskal–Shafranov limit and is sometimes known as the Kruskal–Shafranov (kink) instability.”

**Sources:**

- J. P. Freidberg, Ideal MHD (2014).

### Rayleigh thermoacoustic phase criterion drives compressible acoustic growth

**Remember:** Positive cycle integral ∫ p′q′ dt &gt; 0 pumps thermal energy in phase with pressure, exciting self-sustained acoustic waves.

*True by definition.* Rank \#7848. MSC 76E19 (Compressibility effects in hydrodynamic stability), 76Q05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Thermoacoustic instability is the spontaneous amplification of compressible acoustic oscillations in a gas with a steep temperature gradient (such as Taconis oscillations or Rijke tubes) whenever unsteady heat addition occurs in phase with pressure fluctuations.

**Problem.** By Rayleigh's thermoacoustic energy criterion, acoustic energy grows exponentially whenever the volume-time integral ∬ p′(x, t) q′(x, t) dV dt exceeds boundary and viscous acoustic losses.

**How the definition helps.** Forming the compressible acoustic energy balance turns complex coupled gas-dynamics and heat-transfer PDEs into one explicit inner-product sign test between pressure p′ and heat release q′ (our own). Computing the exact phase lag of q′ across thermal boundary layers requires Rott's complex thermoacoustic wave equation (our own).

**Wikipedia:** [Thermoacoustics](https://en.wikipedia.org/wiki/Thermoacoustics). It says: “Thermoacoustics is the interaction between temperature, density and pressure variations of acoustic waves.”

**Sources:**

- N. Rott, Thermoacoustics, Adv. Appl. Mech. (1980).

### Resistive tearing modes reconnect magnetic field lines into plasma islands

**Remember:** Matching ideal outer flux jump Δ′ to a thin resistive layer breaks frozen-in topology and grows islands at rate η<sup>3/5</sup>.

*Rules out counterexamples.* Rank \#8887. MSC 76E25 (Stability and instability of magnetohydrodynamic and electrohydrodynamic flows), 76W05. arXiv physics.plasm-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tearing mode is a resistive MHD instability in a sheared magnetic current sheet where finite electrical resistivity breaks Alfvén's frozen-in flux constraint inside a thin resonant layer, reconnecting field lines into magnetic islands.

**Problem.** Even when a current sheet is ideally stable, it tears whenever the outer ideal logarithmic derivative jump Δ′ is positive, growing on the hybrid Furth–Killeen–Rosenbluth timescale proportional to η<sup>3/5</sup> τ<sub>A</sub><sup>−2/5</sup>.

**How the definition helps.** Stratifying the domain into an ideal outer region and a thin resistive inner boundary layer reduces the stability test to a single scalar matching number Δ′ &gt; 0 computed purely from the outer ideal equilibrium (our own). Tracking nonlinear Rutherford island saturation and plasmoid-chain reconnection at huge Lundquist numbers carries the deeper plasma physics (our own).

**Wikipedia:** [Tearing mode](https://en.wikipedia.org/wiki/Tearing_mode). It says: “In plasma physics, a tearing mode is a plasma instability characterized by field line reconnection and the formation of magnetic islands.”

**Sources:**

- H. P. Furth, J. Killeen, and M. N. Rosenbluth, Finite-resistivity instabilities of a sheet pinch, Phys. Fluids (1963).

### Convective versus absolute instability splits swept amplifiers from oscillators

**Remember:** Checking dispersion saddle points dω/dk = 0 separates disturbances swept downstream from self-excited global modes.

*Makes the theorem clean to state or prove.* Rank \#9809. MSC 76E15 (Absolute and convective instability and stability in hydrodynamic stability). arXiv physics.flu-dyn, physics.ao-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An unstable open flow is convectively unstable if every localized growing wavepacket is advected away so any fixed point eventually returns to rest, and absolutely unstable if disturbances grow in place at zero group velocity.

**Problem.** Convectively unstable flows (such as mixing layers and boundary layers) act as spatial noise amplifiers driven by upstream receptivity, whereas pockets of absolute instability (such as bluff-body wakes) sustain intrinsic self-excited global oscillations.

**How the definition helps.** Deforming the inverse Fourier–Laplace contour onto Briggs–Bers pinch points where dω/dk = 0 isolates the long-time fixed-position growth rate ω<sub>0</sub> directly from the complex dispersion relation (our own). Connecting local absolute-instability regions to global nonlinear frequency selection in spatially developing flows uses WKBJ saddle-point theory (our own).

**Wikipedia:** [Convective instability](https://en.wikipedia.org/wiki/Convective_instability). It says: “In an unstable atmosphere, vertical air movements (such as in orographic lifting, where an air mass is displaced upwards as it is blown by wind up the rising slope of a mountain range) tend to become larger, resulting in turbulent airflow and convective activity.”

**Sources:**

- P. Huerre and P. A. Monkewitz, Local and global instabilities in spatially developing flows, Annu. Rev. Fluid Mech. (1990).

### Pressure–heat-release feedback triggers compressible combustion instability

**Remember:** Coupling duct acoustic eigenmodes to a delayed flame transfer function maps rocket and turbine stability boundaries.

*Makes the theorem clean to state or prove.* Rank \#9834. MSC 76E19 (Compressibility effects in hydrodynamic stability), 76V05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Combustion instability is the self-excited resonant coupling between compressible acoustic pressure waves and unsteady exothermic heat release inside a reacting chamber such as a rocket engine or gas turbine.

**Problem.** Encoding flame response as a complex frequency-dependent flame transfer function F(ω) reduces chamber stability to a dispersion equation whose complex roots locate violent pressure-oscillation stability islands.

**How the definition helps.** Linearizing compressible Euler acoustics with a localized heat-release jump condition replaces stiff 3D reacting PDEs with a network scattering matrix whose poles govern linear growth rates (our own). Predicting nonlinear limit-cycle pressure amplitudes and triggering transitions requires describing functions and acoustic shock formation (our own).

**Wikipedia:** [Combustion instability](https://en.wikipedia.org/wiki/Combustion_instability). It says: “For instance, thermoacoustic instabilities are a major hazard to gas turbines and rocket engines. This process identifies a combustion-instability region and attempts to either eliminate this region or moved the operating region away from it.”

**Sources:**

- T. C. Lieuwen, Unsteady Combustor Physics (2012).

### Squire’s rescaling exposes two-dimensional instability

**Remember:** Rescaling oblique mode (α, β) to (k, 0) cuts Reynolds number by α/k ≤ 1, proving 2D modes go unstable first.

*True by definition.* Rank \#10613. MSC 76E05 (Parallel shear flows in hydrodynamic stability). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A disturbance mode has wave number α &gt; 0 along the flow and β across it. Squire’s transformation replaces (α, β) by (k, 0), where k = √(α² + β²). It keeps the complex phase speed and multiplies the Reynolds number by α/k ≤ 1.

**Problem.** Consider linear disturbances of a steady viscous incompressible parallel flow between fixed parallel walls. Every growing three-dimensional mode with α &gt; 0 gives a growing two-dimensional mode at a lower Reynolds number.

**How the definition helps.** The transformation keeps k and α times the Reynolds number, the only parameters besides phase speed in the equation for wall-normal velocity (our own). So the three- and two-dimensional modes solve the same equation with the same wall conditions, and growth carries over at the lower Reynolds number (our own). The remaining work is deriving that equation and excluding growing modes with zero wall-normal velocity.

**Wikipedia:** [Squire's theorem](https://en.wikipedia.org/wiki/Squire%27s_theorem). It says: “If we want to decide whether a flow is unstable or not, it suffices to look at two-dimensional perturbations.”

**Sources:**

- [H. B. Squire, On the stability for three-dimensional disturbances of viscous fluid flow between parallel walls (1933).](https://doi.org/10.1098/rspa.1933.0193)

### Görtler centrifugal curvature triggers longitudinal boundary-layer vortices

**Remember:** Combining boundary-layer Reynolds number and concave curvature into G = Re\_θ √(θ/R) marks counter-rotating vortex onset.

*True by definition.* Rank \#11327. MSC 76E07 (Rotation in hydrodynamic stability), 76D10. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Görtler vortices are steady, streamwise-aligned, counter-rotating vortex pairs generated by centrifugal instability inside a viscous boundary layer flowing over a concave wall of curvature radius R, governed by the Görtler number G = (U<sub>e</sub> θ/ν) √(θ/R).

**Problem.** Whenever a boundary layer flows along a concave surface, centrifugal pressure imbalance destabilizes slow near-wall fluid against faster outer fluid, bypassing Tollmien–Schlichting waves once G exceeds an O(1) threshold.

**How the definition helps.** Expanding Navier–Stokes in body-fitted curved coordinates inserts a centrifugal force proportional to u²/R into normal momentum, turning boundary-layer perturbation PDEs into a parabolic centrifugal instability controlled solely by G (our own). Because the base boundary layer grows downstream, nonparallel parabolic marching is needed rather than a single local critical G (our own).

**Wikipedia:** [Görtler vortices](https://en.wikipedia.org/wiki/G%C3%B6rtler_vortices). It says: “On the other hand, if the boundary layer thickness is comparable to the radius of curvature, the centrifugal action creates a pressure variation across the boundary layer. This leads to the centrifugal instability (Görtler instability) of the boundary layer and consequent formation of Görtler vortices.”

**Sources:**

- W. S. Saric, Görtler vortices, Annu. Rev. Fluid Mech. (1994).

### Rayleigh’s eigenvalue equation tests inviscid shear stability

**Remember:** Linearizing inviscid parallel shear into (U − c)(φ″ − k²φ) − U″φ = 0 forces any unstable flow to have U″ = 0.

*Makes the theorem clean to state or prove.* Rank \#12163. MSC 76E05 (Parallel shear flows in hydrodynamic stability). arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Rayleigh's stability equation (U − c)(φ″ − k²φ) − U″φ = 0 is the normal-mode eigenvalue ODE for streamfunction amplitude φ(z) and complex phase speed c of a 2D disturbance on inviscid parallel shear flow U(z).

**Problem.** By Rayleigh's inflection-point theorem, a smooth inviscid parallel shear flow between rigid walls can have an exponentially growing mode (Im c &gt; 0) only if U″(z) vanishes at some interior inflection point.

**How the definition helps.** Dividing by U − c (nonzero when Im c &gt; 0), multiplying by φ̄, integrating by parts, and taking the imaginary part gives Im(c) ∫ U″ \|φ\|² / \|U − c\|² dz = 0 (our own). Because \|φ\|²/\|U − c\|² &gt; 0, U″ must change sign for Im(c) ≠ 0 (our own).

**Wikipedia:** [Rayleigh's equation (fluid dynamics)](https://en.wikipedia.org/wiki/Rayleigh%27s_equation_%28fluid_dynamics%29). It says: “In fluid dynamics, Rayleigh's equation or Rayleigh stability equation is a linear ordinary differential equation to study the hydrodynamic stability of a parallel, incompressible and inviscid shear flow.”

**Sources:**

- Lord Rayleigh, On the stability, or instability, of certain fluid motions (1880).

### Enstrophy conservation reverses the energy cascade in 2D turbulence

**Remember:** Conserving both ∫ E(k) dk and ∫ k²E(k) dk forces 2D energy upscale (k<sup>−5/3</sup>) while enstrophy cascades downscale (k<sup>−3</sup>).

*Makes the theorem clean to state or prove.* Rank \#3544. MSC 76F05 (Isotropic turbulence; homogeneous turbulence), 76B47. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two-dimensional Kraichnan–Batchelor turbulence is planar incompressible turbulence in which inviscid flow conserves both total kinetic energy E = ∫ E(k) dk and total enstrophy Z = ∫ k² E(k) dk simultaneously.

**Problem.** Because any transfer of energy to higher wavenumbers would multiply enstrophy by k², planar turbulence splits at the forcing wavenumber into an inverse energy cascade toward large coherent vortices (E \~ k<sup>−5/3</sup>) and a forward enstrophy cascade toward small scales (E \~ k<sup>−3</sup>).

**How the definition helps.** Fjørtoft's two-line triangle inequality on two quadratic invariants weighted by 1 and k² makes it algebraically impossible for energy to move predominantly to high k without violating enstrophy conservation (our own). Proving exact logarithmic corrections to the k<sup>−3</sup> enstrophy range and condensation into domain-scale vortices requires nonlinear spectral analysis (our own).

**Wikipedia:** [Two-dimensional quantum turbulence](https://en.wikipedia.org/wiki/Two-dimensional_quantum_turbulence). It says: “When confined to move only in a plane, classical fluids exhibit a reversal in the direction of energy flow during turbulence.”

**Sources:**

- R. H. Kraichnan, Inertial ranges in two-dimensional turbulence, Phys. Fluids (1967).

### Strange attractors confine dissipative chaos onto low-dimensional fractal sets

**Remember:** Viscous phase-space contraction compresses fluid dynamics onto a compact fractal attractor after just a few bifurcations.

*Makes the theorem clean to state or prove.* Rank \#4970. MSC 76F20 (Dynamical systems approach to turbulence), 37D45. arXiv nlin.CD, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A strange attractor is a compact, invariant attracting set of a dissipative dynamical system that has non-integer fractal dimension and sensitive dependence on initial conditions for trajectories inside it.

**Problem.** In the Ruelle–Takens scenario, fluid transition does not require Landau's infinite cascade of independent frequencies; after only two or three Hopf bifurcations, generic viscous flow collapses directly onto a low-dimensional chaotic strange attractor.

**How the definition helps.** Viscous dissipation contracts phase-space volumes relentlessly while nonlinear folding stretches trajectories apart, confining asymptotic turbulence onto a finite-dimensional fractal set whose Kaplan–Yorke dimension scales with Reynolds number (our own). Computing tight upper bounds on the Hausdorff dimension of the 2D Navier–Stokes global attractor uses Constantin–Foias–Temam Lyapunov exponents (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “An attractor can be a point, a finite set of points, a curve, a manifold, or even a complicated set with a fractal structure known as a strange attractor.”

**Sources:**

- D. Ruelle and F. Takens, On the nature of turbulence, Comm. Math. Phys. (1971).

### Intermittency alternates laminar episodes with chaotic turbulent bursts

**Remember:** A vanishing tangent bifurcation leaves a narrow phase-space ghost channel causing long laminar waits between chaotic bursts.

*Makes the theorem clean to state or prove.* Rank \#7874. MSC 76F20 (Dynamical systems approach to turbulence), 37D45. arXiv nlin.CD, physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Pomeau–Manneville intermittency is a dynamical route to turbulence in which a system alternates irregularly between long nearly periodic laminar phases and abrupt finite-amplitude chaotic bursts as a control parameter crosses a saddle-node, subcritical Hopf, or period-doubling bifurcation.

**Problem.** The mean duration of laminar phases diverges universally as (μ − μ<sub>c</sub>)<sup>−1/2</sup> (Type I), providing a quantitative scaling signature observed directly in Rayleigh–Bénard convection and shear transition experiments.

**How the definition helps.** Near a tangent bifurcation x<sub>n+1</sub> = x<sub>n</sub> + x<sub>n</sub>² + ε, the discrete map approximates the ODE dx/dt = x² + ε whose transit time across the narrow bottleneck integrates to π/√ε in one line (our own). Explaining the global reinjection mechanism that returns trajectories from the chaotic burst back to the laminar channel depends on full flow geometry (our own).

**Wikipedia:** [Intermittency](https://en.wikipedia.org/wiki/Intermittency). It says: “Experimentally, intermittency appears as long periods of almost periodic behavior interrupted by chaotic behavior. As control variables change, the chaotic behavior become more frequent until the system is fully chaotic.”

**Sources:**

- Y. Pomeau and P. Manneville, Intermittent transition to turbulence in dissipative dynamical systems, Comm. Math. Phys. (1980).

### Reynolds stress transport models capture anisotropy without eddy viscosity

**Remember:** Solving transport PDEs for all six ⟨u′<sub>i</sub> u′<sub>j</sub>⟩ terms keeps production exact and captures swirl and duct secondary flows.

*Makes the theorem clean to state or prove.* Rank \#7890. MSC 76F55 (Statistical turbulence modeling). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Reynolds stress equation model (RSM / second-moment closure) abandons the scalar eddy-viscosity hypothesis and solves six coupled transport PDEs directly for the individual Reynolds stress components ⟨u′<sub>i</sub> u′<sub>j</sub>⟩ plus a scale-determining equation.

**Problem.** Because shear production, rotation, and buoyancy enter the Reynolds stress equations exactly without modeling, RSM captures stress anisotropy, streamline curvature, and turbulence-driven secondary corner vortices missed by linear eddy-viscosity models.

**How the definition helps.** Lifting the modeled state from scalar TKE to the full symmetric stress tensor makes production algebraically exact in terms of mean gradients and current stresses (our own). Modeling the rapid and slow pressure-strain redistribution tensor while preserving tensor realizability carries the main modeling difficulty (our own).

**Wikipedia:** [Reynolds stress equation model](https://en.wikipedia.org/wiki/Reynolds_stress_equation_model). It says: “In these models, the eddy-viscosity hypothesis is avoided and the individual components of the Reynolds stress tensor are directly computed. These models use the exact Reynolds stress transport equation for their formulation.”

**Sources:**

- B. E. Launder, G. J. Reece, and W. Rodi, Progress in the development of a Reynolds-stress turbulence closure, J. Fluid Mech. (1975).

### Wave turbulence extends cascade spectra to weakly nonlinear wave fields

**Remember:** Weak-nonlinearity closure turns resonant wave interactions into a kinetic PDE with exact Kolmogorov–Zakharov spectra.

*Makes the theorem clean to state or prove.* Rank \#8905. MSC 76F02 (Fundamentals of turbulence), 76B15. arXiv physics.flu-dyn, nlin.CD. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Wave turbulence is the statistical regime of many weakly nonlinear dispersive waves (such as ocean surface gravity or capillary waves) whose spectral energy density evolves via resonant three- or four-wave interactions.

**Problem.** Unlike strong hydrodynamic turbulence, weak wave turbulence admits a closed wave-kinetic equation whose exact stationary power-law Kolmogorov–Zakharov cascade spectra are derived analytically via Zakharov conformal transformations.

**How the definition helps.** Weak nonlinearity creates timescale separation between fast linear oscillation and slow resonant amplitude transfer, allowing Gaussian closure without ad hoc assumptions (our own). Proving rigorous convergence of deterministic nonlinear dispersive PDEs to the wave-kinetic equation up to the kinetic timescale requires Feynman-diagram expansions (our own).

**Wikipedia:** [Wave turbulence](https://en.wikipedia.org/wiki/Wave_turbulence). It says: “In continuum mechanics, wave turbulence is a set of nonlinear waves deviated far from thermal equilibrium. Such a state is usually accompanied by dissipation.”

**Sources:**

- V. E. Zakharov, V. S. L'vov, and G. Falkovich, Kolmogorov Spectra of Turbulence I (1992).

### Taylor–Green periodic vortex benchmarks 3D stretching transition to turbulence

**Remember:** Starting from one smooth trigonometric 3D mode produces rapid vortex stretching and breakdown without solid walls.

*Makes the theorem clean to state or prove.* Rank \#9854. MSC 76F06 (Transition to turbulence), 76D05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Taylor–Green vortex is the spatially periodic sinusoidal initial velocity field u<sub>0</sub> = (sin x cos y cos z, −cos x sin y cos z, 0) in a periodic cube, which decays smoothly in 2D but breaks down violently into small eddies in 3D.

**Problem.** Without any boundary layers or external forcing, the single-mode 3D Taylor–Green initial condition spontaneously generates a peak enstrophy surge and a full turbulent dissipation spectrum, serving as the standard benchmark for 3D transition and DNS accuracy.

**How the definition helps.** Single-Fourier-mode symmetry makes short-time Taylor power series computable analytically while keeping all nonlinear 3D vortex-stretching interactions active inside a wall-free periodic torus (our own). Determining whether the inviscid ν = 0 Taylor–Green flow blows up in finite time remains an open numerical and analytical test case (our own).

**Wikipedia:** [Taylor–Green vortex](https://en.wikipedia.org/wiki/Taylor%E2%80%93Green_vortex). It says: “The three-dimensional version was introduced by Taylor and Green in 1937 to study how large eddies produce smaller ones. Its shape changes as vortex stretching generates small-scale structure, and at sufficiently high Reynolds numbers the flow becomes turbulent.”

**Sources:**

- G. I. Taylor and A. E. Green, Mechanism of the production of small eddies from large ones, Proc. R. Soc. A (1937).

### Spalart–Allmaras closure transports one modified eddy viscosity for wings

**Remember:** Solving one PDE for wall-linearized ν̃ = ν<sub>t</sub>/f<sub>v1</sub> gives robust aerodynamic closures with smooth near-wall scaling.

*Makes the theorem clean to state or prove.* Rank \#9874. MSC 76F55 (Statistical turbulence modeling), 76G25. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Spalart–Allmaras turbulence model is a one-equation RANS closure solving a single transport PDE for a modified eddy-viscosity variable ν̃ that equals κ u\_\* y linearly all the way to a solid wall.

**Problem.** Constructing the working variable to behave linearly across the viscous sublayer eliminates steep wall singularities, yielding fast, robust convergence for external aerodynamic boundary layers with adverse pressure gradients.

**How the definition helps.** Reparametrizing eddy viscosity through a damping function ν<sub>t</sub> = ν̃ f<sub>v1</sub> keeps the transported PDE variable smooth and linear near solid walls while still enforcing cubic near-wall eddy-viscosity decay (our own). Calibrating destruction and trip terms to stay accurate across separated wakes and free jets remains outside its one-equation design scope (our own).

**Wikipedia:** [Spalart–Allmaras turbulence model](https://en.wikipedia.org/wiki/Spalart%E2%80%93Allmaras_turbulence_model). It says: “It is a one-equation model, meaning it solves a single transport equation to calculate a variable ν̃ which is related to the turbulent viscosity.”

**Sources:**

- P. R. Spalart and S. R. Allmaras, A one-equation turbulence model for aerodynamic flows, Rech. Aérospat. (1994).

### Longitudinal correlation collapses isotropic turbulence tensors

**Remember:** Rotation invariance and ∇·u = 0 collapse the 9-component velocity correlation tensor into one scalar f(r, t).

*Makes the theorem clean to state or prove.* Rank \#12824. MSC 76F05 (Isotropic turbulence; homogeneous turbulence). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In homogeneous isotropic turbulence, the longitudinal autocorrelation f(r, t) = ⟨u₁(x)u₁(x + re₁)⟩/u′² is the normalized two-point correlation of velocity components parallel to the separation vector r.

**Problem.** Isotropy and incompressibility determine the entire two-point velocity correlation tensor R<sub>ij</sub>(r, t) uniquely from the single scalar f(r, t), reducing two-point Navier–Stokes dynamics to the scalar Kármán–Howarth equation.

**How the definition helps.** Full rotation invariance restricts R<sub>ij</sub> to two radial scalars f(r) and g(r), and incompressibility ∂R<sub>ij</sub>/∂r<sub>j</sub> = 0 immediately forces g = f + (r/2)∂f/∂r (our own). All nine tensor components then follow from one scalar PDE (our own).

**Wikipedia:** [Kármán–Howarth equation](https://en.wikipedia.org/wiki/K%C3%A1rm%C3%A1n%E2%80%93Howarth_equation). It says: “Thus f(r, t) uniquely determines the two-point correlation function. Theodore von Kármán and Leslie Howarth derived the evolution equation for f(r, t) from Navier–Stokes equation”

**Sources:**

- T. von Kármán and L. Howarth, On the statistical theory of isotropic turbulence (1938).

### Trailing vortex sheets fix finite-wing induced drag

**Remember:** Modeling a 3D wing by a bound vortex line shedding a trailing sheet proves elliptic lift minimizes induced drag.

*Makes the theorem clean to state or prove.* Rank \#12833. MSC 76G25 (General aerodynamics and subsonic flows). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Prandtl's lifting-line model replaces a high-aspect-ratio 3D wing by a spanwise bound vortex of circulation Γ(y) that sheds a continuous trailing vortex sheet of strength −dΓ/dy behind the trailing edge.

**Problem.** The trailing sheet induces downwash w(y) along the wing that tilts lift backward into induced drag, and for fixed total lift and wingspan, induced drag is uniquely minimized by an elliptical circulation distribution Γ(y).

**How the definition helps.** Expanding Γ(θ) in a sine series turns the Biot–Savart downwash integral into a diagonal sum ∑ n A<sub>n</sub>² for induced drag while lift fixes only A₁ (our own). Minimizing ∑ n A<sub>n</sub>² with A₁ fixed immediately sets A<sub>n</sub> = 0 for all n ≥ 2, giving an ellipse (our own).

**Wikipedia:** [Lifting-line theory](https://en.wikipedia.org/wiki/Lifting-line_theory). It says: “In this model, the vortex bound to the wing develops along the whole wingspan because it is shed as a vortex-sheet from the trailing edge, rather than just as a single vortex from the wing-tips.”

**Sources:**

- L. Prandtl, Tragflügeltheorie (1918).

### Sears–Haack Fourier area curve minimizes slender wave drag

**Remember:** Expanding cross-sectional slope A′(x) in a sine series fixes the unique minimum-wave-drag Sears–Haack body.

*True by definition.* Rank \#11342. MSC 76H05 (Transonic flows), 76J20. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Sears–Haack body is the closed slender body of revolution of fixed length L and volume V whose cross-sectional area follows A(x) ∝ \[4(x/L)(1 − x/L)\]<sup>3/2</sup>.

**Problem.** Under linearized small-disturbance transonic/supersonic theory, the Sears–Haack area distribution achieves the absolute minimum wave drag for prescribed length and volume.

**How the definition helps.** Writing A′(θ) as a Fourier sine series in x = (L/2)(1 − cos θ) diagonalizes von Kármán’s double-integral wave-drag functional into ∑ n a<sub>n</sub><sup>2</sup> while volume fixes a<sub>2</sub> alone, so setting all other modes to zero solves the minimization instantly (our own). The hard work is deriving von Kármán’s logarithmic drag integral.

**Wikipedia:** [Sears–Haack body](https://en.wikipedia.org/wiki/Sears%E2%80%93Haack_body). It says: “The Sears–Haack body is the shape with the lowest theoretical wave drag in supersonic flow, for a slender solid body of revolution with a given body length and volume.”

**Sources:**

- W. R. Sears, On Projectiles of Minimum Wave Drag (1947)
- H. Ashley and M. Landahl, Aerodynamics of Wings and Bodies (1965)

### Chaplygin gas law p = −A/ρ linearizes 2D compressible flow

**Remember:** Setting p = −A/ρ makes sound speed proportional to 1/ρ, linearizing compressible flow and banishing shocks.

*True by definition.* Rank \#11779. MSC 76H05 (Transonic flows), 76N15. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Chaplygin gas is a barotropic fluid governed by the exotic equation of state p = B − A/ρ (with A &gt; 0), corresponding formally to adiabatic index γ = −1.

**Problem.** In a Chaplygin gas, all characteristic fields are linearly degenerate so simple waves never steepen into shocks, and steady 2D potential flow maps directly onto minimal surfaces and Laplace’s equation.

**How the definition helps.** With dp/dρ = A/ρ<sup>2</sup>, the sound speed satisfies c ∝ 1/ρ and the hodograph Chaplygin equation reduces to canonical Laplace/wave form without variable coefficients (our own). In aerodynamics, tangent-gas matching to this law yields the Kármán–Tsien subsonic compressibility rule.

**Wikipedia:** [Chaplygin gas](https://en.wikipedia.org/wiki/Chaplygin_gas). It says: “Chaplygin gas, which occurs in certain theories of cosmology, is a hypothetical substance that satisfies an exotic equation of state in the form p=−A/ρα, where p is the pressure, ρ is the density, with α=1 and A a positive constant.”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)
- H. S. Tsien, Two-Dimensional Subsonic Flow of Compressible Fluids (1939)

### Euler–Tricomi model captures mixed sonic type transition

**Remember:** Linearizing Chaplygin's PDE at Mach 1 gives u<sub>xx</sub> + x u<sub>yy</sub> = 0, isolating elliptic-to-hyperbolic sonic transition.

*Makes the theorem clean to state or prove.* Rank \#13266. MSC 76H05 (Transonic flows), 35M10. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Euler–Tricomi equation u<sub>xx</sub> + x u<sub>yy</sub> = 0 is the canonical linear mixed-type PDE obtained by expanding Chaplygin's hodograph equation to first order around the sonic line x = 0 (where local speed equals sound speed).

**Problem.** The equation is elliptic in the subsonic half-plane x &gt; 0, parabolic on the sonic line x = 0, and hyperbolic for x &lt; 0, where its characteristics form semicubical parabolas y ± (2/3)(−x)<sup>3/2</sup> = C with cusps at the sonic line.

**How the definition helps.** Linearizing the coefficient 1 − M² around M = 1 strips away global gas-law geometry while keeping the exact degeneracy of type change at x = 0 (our own). Its characteristic ODE dy/dx = ±√(−x) integrates in one line to expose sonic-line cusps (our own).

**Wikipedia:** [Euler–Tricomi equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Tricomi_equation). It says: “It is elliptic in the half plane x &gt; 0, parabolic at x = 0 and hyperbolic in the half plane x &lt; 0.”

**Sources:**

- F. Tricomi, Sulle equazioni lineari alle derivate parziali di 2° ordine, di tipo misto (1923).

### Conical self-similarity collapses 3D cone flow to Taylor–Maccoll ODE

**Remember:** Assuming flow variables depend only on polar ray angle θ reduces 3D supersonic cone flow to one ODE.

*True by definition.* Rank \#11361. MSC 76J20 (Supersonic flows), 76M55. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Taylor–Maccoll conical flow assumes an inviscid supersonic stream behind an attached conical shock has no radial length scale, so velocity, pressure, and density depend solely on polar angle θ from the cone axis.

**Problem.** Steady axisymmetric supersonic flow over an infinite circular cone reduces exactly from nonlinear 3D Euler PDEs to a single second-order ordinary differential equation for radial velocity v<sub>r</sub>(θ).

**How the definition helps.** Dilation invariance from the cone apex kills all ∂/∂r terms identically, leaving an autonomous ODE integrated inward from the shock angle until normal velocity v\_θ vanishes on the cone surface (our own). Finding the shock angle for a given cone angle still requires shooting numerically.

**Wikipedia:** [Taylor–Maccoll flow](https://en.wikipedia.org/wiki/Taylor%E2%80%93Maccoll_flow). It says: “Taylor–Maccoll flow refers to the steady flow behind a conical shock wave that is attached to a solid cone. The flow is named after G. I. Taylor and J. W. Maccoll, whom described the flow in 1933”

**Sources:**

- G. I. Taylor and J. W. Maccoll, The Air Pressure on a Cone Moving at High Speeds (1933)
- J. D. Anderson, Modern Compressible Flow (2003)

### Busemann biplane cancels internal supersonic waves for zero wave drag

**Remember:** Opposing internal half-diamond airfoils cancel shock and expansion waves symmetrically for zero wave drag.

*True by definition.* Rank \#12174. MSC 76J20 (Supersonic flows). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Busemann biplane places two thin mirror-symmetric half-diamond airfoils facing each other at a spacing tuned to the design supersonic Mach angle.

**Problem.** At its design supersonic Mach number and zero lift, the Busemann biplane experiences zero inviscid wave drag and emits no far-field sonic boom.

**How the definition helps.** Positioning the opposing compression corners so each leading oblique shock strikes the opposite expansion shoulder cancels both waves identically, trapping pressure disturbances inside the channel (our own). Off-design Mach numbers and lift generation still break exact cancellation and risk choking.

**Wikipedia:** [Busemann biplane](https://en.wikipedia.org/wiki/Busemann_biplane). It says: “The Busemann biplane is a theoretical aircraft configuration invented by Adolf Busemann, which avoids the formation of N-type shock waves and thus does not create a sonic boom or the associated wave drag.”

**Sources:**

- A. Busemann, Aerodynamic Lift at Supersonic Speeds (1935)
- H. Ashley and M. Landahl, Aerodynamics of Wings and Bodies (1965)

### Real-gas dissociation threshold defines the physical hypersonic regime

**Remember:** Defining hypersonic speed where shock heating excites vibration and dissociation separates ideal from real gas.

*True by definition.* Rank \#11790. MSC 76K05 (Hypersonic flows), 76N15. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Hypersonic flow is physically defined not by a sharp Mach cutoff (roughly M &gt; 5) but by the regime where shock-layer enthalpy excites vibrational modes, molecular dissociation, and variable specific heats.

**Problem.** Once real-gas dissociation sets in, post-shock temperature drops far below ideal-gas predictions while density ratio ρ<sub>2</sub>/ρ<sub>1</sub> climbs sharply, thinning the shock layer around hypersonic vehicles.

**How the definition helps.** Replacing constant γ with an equilibrium enthalpy–density equation of state absorbs dissociation energy as an internal heat sink, explaining thinner bow-shock standoffs immediately (our own). Computing the exact thermodynamic state requires solving coupled chemical equilibrium or statistical-mechanics partition functions.

**Wikipedia:** [Hypersonic speed](https://en.wikipedia.org/wiki/Hypersonic_speed). It says: “The hypersonic regime can also be alternatively defined as speeds where specific heat capacity changes with the temperature of the flow as the kinetic energy of the moving object is converted into heat.”

**Sources:**

- J. D. Anderson, Hypersonic and High-Temperature Gas Dynamics (2006)
- W. D. Hayes and R. F. Probstein, Hypersonic Inviscid Flow (2004)

### Hypersonic similarity collapses slender flows onto M<sub>∞</sub> θ

**Remember:** Grouping Mach number and body slope into K = M<sub>∞</sub> θ collapses slender hypersonic flows onto one parameter.

*Makes the theorem clean to state or prove.* Rank \#13469. MSC 76K05 (Hypersonic flows). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For hypersonic flow (M<sub>∞</sub> ≫ 1) past a slender body of thickness ratio or deflection angle θ ≪ 1, the hypersonic similarity parameter is K = M<sub>∞</sub> θ.

**Problem.** Under the hypersonic small-disturbance equations, affinely related slender bodies with the same K = M<sub>∞</sub> θ and gas constant γ have identical scaled pressure fields Cp/θ² and obey the unsteady 2D piston equivalence principle.

**How the definition helps.** Rescaling cross-stream distance by θ and streamwise time as t = x/U<sub>∞</sub> drops streamwise derivatives of order θ² and leaves K = M<sub>∞</sub> θ as the sole flow parameter (our own). Steady 3D slender hypersonic flow then matches 2D unsteady gas motion pushed by a piston (our own).

**Wikipedia:** [Hypersonic speed](https://en.wikipedia.org/wiki/Hypersonic_speed). It says: “In the study of hypersonic flow over slender bodies, the product of the freestream Mach number M∞ and the flow deflection angle θ, known as the hypersonic similarity parameter: K = M∞θ is considered to be an important governing parameter.”

**Sources:**

- H. S. Tsien, Similarity laws of hypersonic flows, J. Math. Phys. 25 (1946), 247–251.

### Lax entropy condition excludes nonphysical expansion shocks

**Remember:** Requiring characteristics to enter a shock from both sides, f′(u<sub>L</sub>) &gt; s &gt; f′(u<sub>R</sub>), makes weak shocks unique.

*Rules out counterexamples.* Rank \#4990. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 35L65. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a scalar conservation law ∂<sub>t</sub> u + ∂<sub>x</sub> f(u) = 0 with convex flux, a jump from u<sub>L</sub> to u<sub>R</sub> moving at Rankine–Hugoniot speed s satisfies the Lax entropy condition if f′(u<sub>L</sub>) &gt; s &gt; f′(u<sub>R</sub>).

**Problem.** While weak conservation admits infinitely many shock solutions (including nonphysical expansion shocks where characteristics emerge from the jump), imposing the Lax entropy condition selects the unique physical vanishing-viscosity limit.

**How the definition helps.** Requiring characteristics on both sides to impinge into the shock guarantees that information flows into rather than out of the discontinuity, preventing spontaneous creation of waves (our own). In gas dynamics this matches the second-law demand that entropy jump upward across shocks (our own).

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “under these conditions a requirement for a unique single-valued solution is that the solution should satisfy the admissibility condition or entropy condition. For physically real applications this means that the solution should satisfy the Lax entropy condition”

**Sources:**

- P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957), 537–566.

### Impulsive shock vorticity drives Richtmyer–Meshkov interface growth

**Remember:** Crossing a corrugated density jump with a shock deposits baroclinic vorticity impulsively, driving linear growth.

*True by definition.* Rank \#8928. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76E17. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Richtmyer–Meshkov instability arises when a shock wave impulsively accelerates a perturbed interface separating two fluids of different densities (Atwood number A ≠ 0).

**Problem.** Unlike Rayleigh–Taylor instability, Richtmyer–Meshkov perturbations grow linearly in time for shocks traveling in either direction (light-to-heavy or heavy-to-light).

**How the definition helps.** Misaligned pressure gradient ∇p across the shock and density gradient ∇ρ across the corrugated interface generate baroclinic vorticity (∇ρ × ∇p)/ρ<sup>2</sup> as an instantaneous vortex sheet, whose induced velocity pushes peaks and troughs apart at constant initial rate (our own). Nonlinear late-time evolution still forms mushroom spikes and turbulent mixing.

**Wikipedia:** [Richtmyer–Meshkov instability](https://en.wikipedia.org/wiki/Richtmyer%E2%80%93Meshkov_instability). It says: “The Richtmyer–Meshkov instability (RMI) occurs when two fluids of different density are impulsively accelerated. Normally this is by the passage of a shock wave. The development of the instability begins with small amplitude perturbations which initially grow linearly with time.”

**Sources:**

- R. D. Richtmyer, Taylor Instability in Shock Acceleration of Compressible Fluids (1960)
- Y. Zhou, Rayleigh–Taylor and Richtmyer–Meshkov Instability Induced Flow, Turbulence, and Mixing (2017)

### ZND two-zone structure resolves the internal von Neumann detonation spike

**Remember:** Splitting a detonation into a nonreactive lead shock plus reaction zone reveals the von Neumann pressure peak.

*True by definition.* Rank \#10632. MSC 76L05 (Shock waves and blast waves in fluid mechanics), 76V05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The ZND (Zel’dovich–von Neumann–Döring) model represents a 1D detonation as an infinitesimally thin inert leading shock compressing unreacted explosive to the von Neumann spike, followed by a finite-rate exothermic reaction zone ending at the sonic plane.

**Problem.** Across the internal reaction zone, pressure drops smoothly along the Rayleigh line from the high von Neumann spike down to the Chapman–Jouguet state while flow accelerates from subsonic to sonic.

**How the definition helps.** Separating fast mechanical shock compression from slower chemical energy release turns the detonation interior into a 1D reacting ODE constrained to a single straight Rayleigh line (our own). Stability analysis of the finite induction zone explains real cellular detonation instabilities.

**Wikipedia:** [ZND detonation model](https://en.wikipedia.org/wiki/ZND_detonation_model). It says: “First, an infinitesimally thin shock wave compresses the explosive to a high pressure called the von Neumann spike. At the von Neumann spike point the explosive still remains unreacted. The spike marks the onset of the zone of exothermic chemical reaction, which finishes at the Chapman–Jouguet condition.”

**Sources:**

- W. Fickett and W. C. Davis, Detonation: Theory and Experiment (2000)
- F. A. Williams, Combustion Theory (1985)

### Triple-point shock confluence governs irregular Mach reflection

**Remember:** Joining incident, reflected, and Mach-stem shocks at one triple point explains reflection beyond detachment.

*True by definition.* Rank \#11383. MSC 76L05 (Shock waves and blast waves in fluid mechanics). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Mach reflection is a three-shock wave configuration in which an incident shock, a reflected shock, and a nearly normal Mach stem meet at a triple point above a wall, trailing a slipstream.

**Problem.** When an oblique shock hits a rigid wall at an angle too steep for regular two-shock reflection to turn the flow parallel to the wall, the flow transitions to three-shock Mach reflection.

**How the definition helps.** Matching pressure and streamline direction across the slipstream from the incident+reflected side to the single Mach-stem side reduces reflection transition to intersecting shock polars (our own). Predicting the exact detachment vs. von Neumann transition criterion in unsteady flow remains subtle.

**Wikipedia:** [Mach reflection](https://en.wikipedia.org/wiki/Mach_reflection). It says: “Mach reflection is a supersonic fluid dynamics effect, named for Ernst Mach, and is a shock wave reflection pattern involving three shocks.”

**Sources:**

- G. Ben-Dor, Shock Wave Reflection Phenomena (2007)
- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)

### Pseudo-spectral transform evaluates derivatives globally and products locally

**Remember:** Evaluating derivatives in Fourier space and nonlinear products on a physical grid achieves exponential accuracy.

*True by definition.* Rank \#5014. MSC 76M22 (Spectral methods applied to problems in fluid mechanics), 65M70. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudo-spectral method expands smooth fluid fields in global orthogonal modes (Fourier or Chebyshev), computes spatial derivatives spectrally, and evaluates nonlinear convective products pointwise on collocation nodes via fast transforms.

**Problem.** For smooth periodic turbulence and shear flows, pseudo-spectral methods converge exponentially fast in mode count N while cutting nonlinear convolution cost from O(N<sup>2</sup>) to O(N log N) via FFT.

**How the definition helps.** Switching back and forth between modal and physical grids gets both diagonal spectral differentiation and pointwise multiplication in one algorithm (our own). Eliminating quadratic aliasing errors still requires Orszag’s 3/2 zero-padding rule.

**Wikipedia:** [Pseudo-spectral method](https://en.wikipedia.org/wiki/Pseudo-spectral_method). It says: “Pseudo-spectral methods, also known as discrete variable representation (DVR) methods, are a class of numerical methods used in applied mathematics and scientific computing for the solution of partial differential equations.”

**Sources:**

- C. Canuto, M. Y. Hussaini, A. Quarteroni, and T. A. Zang, Spectral Methods in Fluid Dynamics (1988)
- J. P. Boyd, Chebyshev and Fourier Spectral Methods (2001)

### Fokker–Planck PDE links stochastic fluid tracers to advection–diffusion

**Remember:** Evolving a stochastic particle’s PDF by the Fokker–Planck PDE equates random walks with advection–diffusion.

*True by definition.* Rank \#5035. MSC 76M35 (Stochastic analysis applied to problems in fluid mechanics), 76R50, 60H10. arXiv math.PR, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Fokker–Planck (Kolmogorov forward) equation governs the deterministic time evolution of the probability density p(x, t) of a fluid parcel subject to mean drift u(x, t) and stochastic Brownian forcing.

**Problem.** Ensemble-averaged tracer concentration in turbulent or Brownian dispersion obeys a deterministic advection–diffusion PDE, allowing Monte Carlo particle tracking and Eulerian PDE analysis to swap freely.

**How the definition helps.** Taking expectations against smooth test functions via Itô’s formula dualizes individual noisy trajectories into a smooth parabolic equation for p(x, t) (our own). Deriving effective drift and diffusivity in non-Markovian turbulent flows still requires closure approximations.

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “In statistical mechanics and information theory, the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces”

**Sources:**

- H. Risken, The Fokker–Planck Equation (1996)
- S. B. Pope, Turbulent Flows (2000)

### Lie point symmetries systematically reduce fluid PDEs to similarity ODEs

**Remember:** Computing continuous one-parameter Lie point symmetries turns ad-hoc similarity guesses into an algorithm.

*True by definition.* Rank \#5055. MSC 76M60 (Symmetry analysis, Lie group and Lie algebra methods applied to problems in fluid mechanics), 35B06. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie point symmetry of a fluid PDE is a continuous one-parameter group of smooth transformations of independent and dependent variables that maps every solution to another solution.

**Problem.** Invariance under an r-parameter Lie group systematically reduces the number of independent variables of Euler, Navier–Stokes, and boundary-layer PDEs by r, unifying all classical similarity solutions.

**How the definition helps.** Linearizing the group action into infinitesimal generator vector fields yields a linear overdetermined system whose invariants give the exact similarity coordinates automatically (our own). Integrating the reduced nonlinear ODE still requires analytical or numerical work.

**Wikipedia:** [Lie point symmetry](https://en.wikipedia.org/wiki/Lie_point_symmetry). It says: “He showed the following main property: the order of an ordinary differential equation can be reduced by one if it is invariant under one-parameter Lie group of point transformations.”

**Sources:**

- P. J. Olver, Applications of Lie Groups to Differential Equations (1993)
- B. J. Cantwell, Introduction to Symmetry Analysis (2002)

### Discontinuous Galerkin fluxes fuse high-order FEM with local conservation

**Remember:** Allowing jumps across element faces coupled by Riemann fluxes unites high-order polynomials with conservation.

*True by definition.* Rank \#5813. MSC 76M10 (Finite element methods applied to problems in fluid mechanics), 76M12. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Discontinuous Galerkin (DG) methods approximate fluid fields by piecewise polynomials that are completely discontinuous across element boundaries, coupling neighboring elements solely through single-valued numerical interface fluxes.

**Problem.** DG discretizations achieve arbitrary high-order accuracy on unstructured meshes while guaranteeing exact element-wise conservation and clean upwind stability for hyperbolic fluid flows.

**How the definition helps.** Dropping inter-element continuity turns the mass matrix block-diagonal and imports finite-volume Riemann fluxes onto every face, combining the strengths of FEM and FVM in one framework (our own). Stabilizing strong shocks still requires slope limiters or artificial viscosity inside elements.

**Wikipedia:** [Discontinuous Galerkin method](https://en.wikipedia.org/wiki/Discontinuous_Galerkin_method). It says: “They combine features of the finite element and the finite volume framework and have been successfully applied to hyperbolic, elliptic, parabolic and mixed form problems arising from a wide range of applications.”

**Sources:**

- B. Cockburn and C.-W. Shu, Runge–Kutta Discontinuous Galerkin Methods for Convection-Dominated Problems (2001)
- J. S. Hesthaven and T. Warburton, Nodal Discontinuous Galerkin Methods (2008)

### Total variation diminishing bounds prevent spurious shock oscillations

**Remember:** Requiring TV(u<sup>n+1</sup>) ≤ TV(u<sup>n</sup>) forbids new extrema and guarantees non-oscillatory shock capturing.

*Rules out counterexamples.* Rank \#5832. MSC 76M12 (Finite volume methods applied to problems in fluid mechanics), 65M08. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A finite-volume scheme is total variation diminishing (TVD) if the discrete spatial variation TV(u<sup>n</sup>) = ∑j \|u<sup>n{j+1}</sup> − u<sup>n</sup><sub>j</sub>\| never increases from one time step to the next.

**Problem.** Every TVD scheme is monotonicity-preserving (introducing no Gibbs oscillations near shocks) and, by Helly’s compactness theorem, yields convergent subsequences toward weak solutions.

**How the definition helps.** Controlling total variation directly prevents oscillatory overshoot at discontinuities while nonlinear flux limiters let TVD schemes bypass Godunov’s first-order barrier in smooth regions (our own). Proving Harten’s sufficient algebraic conditions on incremental coefficients still takes careful limiter design.

**Wikipedia:** [Total variation diminishing](https://en.wikipedia.org/wiki/Total_variation_diminishing). It says: “In numerical methods, total variation diminishing (TVD) is a property of certain discretization schemes used to solve hyperbolic partial differential equations. The most notable application of this method is in computational fluid dynamics. The concept of TVD was introduced by Ami Harten.”

**Sources:**

- A. Harten, High Resolution Schemes for Hyperbolic Conservation Laws (1983)
- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Staggered MAC grid eliminates checkerboard pressure modes by placement

**Remember:** Storing pressure at cell centers and velocities on cell faces kills spurious checkerboard modes automatically.

*Rules out counterexamples.* Rank \#6773. MSC 76M20 (Finite difference methods applied to problems in fluid mechanics), 76D05. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Marker-and-Cell (MAC) staggered grid stores scalar pressure at cell centers while locating normal velocity components at the midpoints of the corresponding cell faces.

**Problem.** Unlike collocated centered differences, the MAC grid couples adjacent pressures directly through face velocities, eliminating oscillatory checkerboard null modes and making discrete divergence and gradient exact negative transposes.

**How the definition helps.** Half-cell staggering shrinks the pressure-gradient stencil to adjacent cells so alternating (−1)<sup>i+j</sup> pressure waves cannot hide in the kernel of the discrete gradient (our own). Extending staggered duality cleanly to unstructured meshes still takes specialized mimetic or covolume discretizations.

**Wikipedia:** [Marker-and-cell method](https://en.wikipedia.org/wiki/Marker-and-cell_method). It says: “The method uses a staggered grid, with the pressure stored at the center of each cell and each velocity component at the middle of the cell faces across which it flows.”

**Sources:**

- F. H. Harlow and J. E. Welch, Numerical Calculation of Time-Dependent Viscous Incompressible Flow of Fluid with Free Surface (1965)
- J. H. Ferziger and M. Perić, Computational Methods for Fluid Dynamics (2002)

### Boundary integral equations collapse 3D linear flow PDEs to 2D surfaces

**Remember:** Rewriting elliptic flow PDEs via Green’s identity eliminates volume meshes and solves only on body boundaries.

*True by definition.* Rank \#6796. MSC 76M15 (Boundary element methods applied to problems in fluid mechanics), 65N38, 80M15. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The boundary element method (BEM) reformulates linear elliptic fluid PDEs (potential flow, Helmholtz acoustics, Stokes flow) as integral equations over the domain boundary using their fundamental solution.

**Problem.** Exterior flow around arbitrary three-dimensional bodies reduces in dimension from an infinite 3D volume to a compact 2D surface discretization while satisfying far-field decay automatically.

**How the definition helps.** Convolving boundary single- and double-layer densities with the known Green’s function satisfies the PDE identically everywhere in the exterior fluid, leaving only boundary conditions to match (our own). Handling singular kernels and dense matrices still requires specialized quadrature and fast solvers.

**Wikipedia:** [Boundary element method](https://en.wikipedia.org/wiki/Boundary_element_method). It says: “This is accomplished by re-formulating the PDEs as integral equations (i.e. in boundary integral form). This reduces the calculation of the larger volume to calculations based on the solutions at the boundary”

**Sources:**

- C. Pozrikidis, Boundary Integral and Singularity Methods for Linearized Viscous Flow (1992)
- J. Katz and A. Plotkin, Low-Speed Aerodynamics (2001)

### DSMC operator splitting solves the Boltzmann equation at any Knudsen number

**Remember:** Decoupling free molecular flight from stochastic cell collisions solves rarefied Boltzmann flow directly.

*True by definition.* Rank \#7909. MSC 76M28 (Particle methods and lattice-gas methods), 76P05. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Direct Simulation Monte Carlo (DSMC) represents a rarefied gas by simulator molecules and advances each time step Δt &lt; τ<sub>coll</sub> by splitting deterministic free-stream motion from probabilistic pairwise collisions inside spatial cells.

**Problem.** As simulator particle count grows and cell size and time step stay below the mean free path and collision time, DSMC converges to the solution of the nonlinear Boltzmann equation across all Knudsen numbers.

**How the definition helps.** Splitting ballistic advection from local random collision sampling bypasses the curse of dimensionality of a 6D phase-space grid while faithfully reproducing non-equilibrium shocks and hypersonic rarefaction (our own). Statistical noise still requires heavy ensemble averaging in low-speed subsonic flows.

**Wikipedia:** [Direct simulation Monte Carlo](https://en.wikipedia.org/wiki/Direct_simulation_Monte_Carlo). It says: “Direct simulation Monte Carlo (DSMC) method uses probabilistic Monte Carlo simulation to solve the Boltzmann equation for finite Knudsen number fluid flows as part of the field of rarefied gas dynamics.”

**Sources:**

- G. A. Bird, Molecular Gas Dynamics and the Direct Simulation of Gas Flows (1994)
- W. Wagner, A Convergence Proof for Bird's Direct Simulation Monte Carlo Method for the Boltzmann Equation (1992)

### Luke’s pressure action generates full nonlinear water-wave equations

**Remember:** Integrating Bernoulli pressure over fluid depth yields an unconstrained action for nonlinear free-surface waves.

*True by definition.* Rank \#7942. MSC 76M30 (Variational methods applied to problems in fluid mechanics), 76B15. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Luke’s variational principle takes the Lagrangian density to be the vertical integral of Bernoulli’s pressure expression −ρ ∫<sub>-h</sub><sup>η</sup> \[φ<sub>t</sub> + ½\|∇φ\|<sup>2</sup> + gz\] dz as a functional of velocity potential φ and surface elevation η.

**Problem.** Stationarity of Luke’s action with respect to independent variations of φ and η simultaneously produces Laplace’s equation in the bulk, bottom impermeability, and both exact nonlinear kinematic and dynamic free-surface conditions.

**How the definition helps.** Integrating up to the unknown free boundary η(x, t) lets boundary variations produce the kinematic condition automatically alongside bulk Euler–Lagrange equations (our own). Using this action, Whitham’s averaged Lagrangian method derives nonlinear modulation equations directly.

**Wikipedia:** [Luke's variational principle](https://en.wikipedia.org/wiki/Luke%27s_variational_principle). It says: “In fluid dynamics, Luke's variational principle is a Lagrangian variational description of the motion of surface waves on a fluid with a free surface, under the action of gravity.”

**Sources:**

- J. C. Luke, A Variational Principle for a Fluid with a Free Surface (1967)
- G. B. Whitham, Linear and Nonlinear Waves (1974)

### Proper orthogonal decomposition extracts the energy-optimal flow basis

**Remember:** Diagonalizing two-point velocity covariance finds the empirical basis capturing maximal turbulent kinetic energy.

*True by definition.* Rank \#7960. MSC 76M22 (Spectral methods applied to problems in fluid mechanics), 76F20. arXiv physics.flu-dyn, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Proper orthogonal decomposition (POD) computes the orthogonal eigenfunctions of the spatial velocity correlation tensor from flow snapshots, ordered by descending mean kinetic energy.

**Problem.** Among all r-dimensional linear bases, the leading r POD modes minimize the mean-squared reconstruction error of the flow field, enabling compact Galerkin reduced-order models of Navier–Stokes.

**How the definition helps.** Applying the spectral theorem (or snapshot SVD) to the symmetric positive-semidefinite covariance operator makes optimality of the truncated basis an immediate corollary of the Eckart–Young theorem (our own). Closing neglected small-scale energy dissipation in the truncated Galerkin ODEs still needs modeling.

**Wikipedia:** [Proper orthogonal decomposition](https://en.wikipedia.org/wiki/Proper_orthogonal_decomposition). It says: “Typically in fluid dynamics and turbulences analysis, it is used to replace the Navier–Stokes equations by simpler models to solve.”

**Sources:**

- P. Holmes, J. L. Lumley, G. Berkooz, and C. W. Rowley, Turbulence, Coherent Structures, Dynamical Systems and Symmetry (2012)
- G. Berkooz, P. Holmes, and J. L. Lumley, The Proper Orthogonal Decomposition in the Analysis of Turbulent Flows (1993)

### Variational data assimilation fuses sparse observations with fluid PDEs

**Remember:** Minimizing model–observation misfit constrained by fluid dynamics reconstructs hidden initial flow fields.

*True by definition.* Rank \#8944. MSC 76M21 (Inverse problems in fluid mechanics), 86A05. arXiv physics.ao-ph, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Variational data assimilation (such as 4D-Var) poses state estimation as minimizing a weighted quadratic misfit between sparse noisy observations and a fluid-model trajectory over a time window.

**Problem.** Coupling the dynamical fluid PDE as a strong constraint propagates observational information backward in time and across unobserved variables consistently with physical conservation laws.

**How the definition helps.** Framing state reconstruction as PDE-constrained optimization lets one backward adjoint integration compute the exact gradient with respect to the full initial state (our own). Estimating background error covariances and handling chaotic sensitivity windows still require careful regularization.

**Wikipedia:** [Data assimilation](https://en.wikipedia.org/wiki/Data_assimilation). It says: “Data assimilation refers to a large group of methods that update information from numerical computer models with information from observations.”

**Sources:**

- E. Kalnay, Atmospheric Modeling, Data Assimilation and Predictability (2003)
- K. Law, A. Stuart, and K. Zygalakis, Data Assimilation: A Mathematical Introduction (2015)

### Mixed velocity–pressure elements enforce divergence without locking

**Remember:** Treating pressure as a separate Lagrange multiplier space avoids volumetric locking in incompressible FEM.

*True by definition.* Rank \#9894. MSC 76M10 (Finite element methods applied to problems in fluid mechanics), 65N30. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A mixed finite element method for Stokes or Navier–Stokes flow introduces pressure as an independent finite-element space acting as the Lagrange multiplier for the weak incompressibility constraint ∫ q (∇·u) = 0.

**Problem.** When the velocity and pressure spaces form a compatible pair (such as Taylor–Hood P<sub>k</sub>/P<sub>k−1</sub> for k ≥ 2), the discrete saddle-point system is uniquely solvable and achieves optimal convergence without locking.

**How the definition helps.** Moving incompressibility into a dual bilinear form eliminates the need for divergence-free basis functions while keeping standard polynomial elements (our own). The hard work is proving the pair satisfies the discrete LBB inf-sup condition.

**Wikipedia:** [Mixed finite element method](https://en.wikipedia.org/wiki/Mixed_finite_element_method). It says: “In numerical analysis, a mixed finite element method, is a variant of the finite element method in which extra fields to be solved are introduced during the posing a partial differential equation problem.”

**Sources:**

- F. Brezzi and M. Fortin, Mixed and Hybrid Finite Element Methods (1991)
- H. C. Elman, D. J. Silvester, and A. J. Wathen, Finite Elements and Fast Iterative Solvers (2014)

### Clebsch potentials restore canonical Hamiltonian form to rotational Euler flow

**Remember:** Writing velocity as v = ∇φ + ψ ∇χ restores canonical Hamiltonian variables for rotational ideal fluids.

*True by definition.* Rank \#9913. MSC 76M30 (Variational methods applied to problems in fluid mechanics), 76B47. arXiv physics.flu-dyn, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Clebsch representation parameterizes a three-dimensional velocity field as v = ∇φ + ψ ∇χ using three scalar potentials whose vorticity is ω = ∇ψ × ∇χ.

**Problem.** In Clebsch variables, the rotational ideal Euler equations become canonical Hamilton equations with (ψ, χ) advected as material coordinates, yielding an unconstrained Eulerian variational principle.

**How the definition helps.** Factoring vorticity as the wedge product dψ ∧ dχ automatically enforces div ω = 0 and lets pressure enter cleanly through a scalar action (our own). Global representation of flows with nonzero knotted helicity still requires additional Clebsch pairs.

**Wikipedia:** [Clebsch representation](https://en.wikipedia.org/wiki/Clebsch_representation). It says: “In physics and mathematics, the Clebsch representation of an arbitrary three-dimensional vector field”

**Sources:**

- H. Lamb, Hydrodynamics (1932)
- R. Salmon, Hamiltonian Fluid Mechanics (1988)

### Petrov–Galerkin upwind test spaces stabilize high-Péclet finite elements

**Remember:** Choosing streamline-biased test functions distinct from trial spaces removes convection wiggles consistently.

*True by definition.* Rank \#10653. MSC 76M10 (Finite element methods applied to problems in fluid mechanics), 65N30, 80M10. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Petrov–Galerkin finite element method selects test functions from a space different from the trial solution space, such as adding streamline-upwind perturbations weighted by the PDE residual (SUPG).

**Problem.** For convection-dominated fluid equations at high element Péclet number, Petrov–Galerkin stabilization eliminates spurious node-to-node oscillations while preserving full order of consistency for exact solutions.

**How the definition helps.** Multiplying the strong PDE residual by a streamline derivative adds stabilizing diffusion strictly along streamlines without introducing crosswind smearing or breaking consistency (our own). Designing optimal stabilization parameters τ across anisotropic meshes remains delicate.

**Wikipedia:** [Petrov–Galerkin method](https://en.wikipedia.org/wiki/Petrov%E2%80%93Galerkin_method). It says: “The Petrov–Galerkin method is a mathematical method used to approximate solutions of partial differential equations which contain terms with odd order and where the test function and solution function belong to different function spaces.”

**Sources:**

- A. N. Brooks and T. J. R. Hughes, Streamline Upwind/Petrov–Galerkin Formulations for Convection Dominated Flows (1982)
- H. C. Elman, D. J. Silvester, and A. J. Wathen, Finite Elements and Fast Iterative Solvers (2014)

### Line integral convolution turns velocity fields into dense streamline textures

**Remember:** Filtering white noise along streamlines renders dense, seed-independent flow topology at every pixel.

*True by definition.* Rank \#11401. MSC 76M27 (Visualization algorithms applied to problems in fluid mechanics). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Line integral convolution (LIC) produces an image intensity at every pixel by integrating a random white-noise input texture with a smoothing kernel along the local streamline curve of a velocity field.

**Problem.** Because neighboring pixels along the same streamline share nearly identical integration windows, LIC yields high correlation along flow paths and sharp contrast across them without manual streamline seeding.

**How the definition helps.** Replacing sparse arrow glyphs or hand-picked seeds with a 1D low-pass filter along integral curves captures critical points, eddies, and separation lines uniformly across the entire domain (our own). Resolving directional orientation and unsteady pathlines still requires animated or asymmetric kernels.

**Wikipedia:** [Line integral convolution](https://en.wikipedia.org/wiki/Line_integral_convolution). It says: “In LIC, discrete numerical line integration is performed along the field lines (curves) of the vector field”

**Sources:**

- B. Cabral and L. C. Leedom, Imaging Vector Fields Using Line Integral Convolution (1993)
- R. S. Laramee et al., The State of the Art in Flow Visualization (2004)

### Okubo–Weiss parameter separates 2D elliptic eddies from hyperbolic strain

**Remember:** The invariant W = s<sub>n</sub><sup>2</sup> + s<sub>s</sub><sup>2</sup> − ω<sup>2</sup> splits 2D flow cleanly into elliptic eddies and hyperbolic saddles.

*True by definition.* Rank \#12189. MSC 76M27 (Visualization algorithms applied to problems in fluid mechanics), 76U05. arXiv physics.flu-dyn, physics.ao-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Okubo–Weiss parameter W = s<sub>n</sub><sup>2</sup> + s<sub>s</sub><sup>2</sup> − ω<sup>2</sup> = −4 det(∇u) subtracts squared vorticity from squared normal and shear strain rates in a two-dimensional incompressible flow.

**Problem.** Regions with W &lt; 0 are rotation-dominated elliptic vortex cores where nearby parcels orbit coherently, whereas W &gt; 0 marks hyperbolic deformation regions where tracers stretch exponentially.

**How the definition helps.** Writing the 2D traceless velocity-gradient characteristic polynomial λ<sup>2</sup> − W/4 = 0 makes W the exact discriminant separating purely imaginary (elliptic) from real (hyperbolic) local eigenvalues (our own). In strongly unsteady flows, Eulerian W can still misclassify trajectories compared to Lagrangian LCS.

**Wikipedia:** [Okubo–Weiss parameter](https://en.wikipedia.org/wiki/Okubo%E2%80%93Weiss_parameter). It says: “In fluid mechanics, the Okubo–Weiss (OW) parameter, (normally denoted by "W") is a scalar quantity used to partition a two-dimensional flow field into regions dominated by rotation (vorticity) and regions dominated by deformation (strain).”

**Sources:**

- A. Okubo, Horizontal Dispersion of Floatables in the Vicinity of Velocity Singularities such as Convergences (1970)
- J. Weiss, The Dynamics of Enstrophy Transfer in Two-Dimensional Hydrodynamics (1991)

### Weak distributional formulation extends gas dynamics past shock breakdown

**Remember:** Integrating compressible Euler against smooth test functions defines global solutions after shocks form.

*True by definition.* Rank \#4236. MSC 76N10 (Existence, uniqueness, and regularity theory for compressible fluids and gas dynamics), 76L05, 35L65. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak (distributional) solution of a conservation law ∂<sub>t</sub> U + ∇·F(U) = 0 satisfies ∫∫ (U ∂<sub>t</sub> φ + F(U)·∇φ) dx dt = 0 for every smooth compactly supported test function φ.

**Problem.** Classical C<sup>1</sup> solutions of compressible Euler equations blow up in finite time by wave breaking, whereas weak solutions exist globally across shocks and automatically enforce Rankine–Hugoniot jump conditions.

**How the definition helps.** Moving all derivatives onto smooth test functions φ via integration by parts removes the brittle demand for differentiability of U while preserving physical integral conservation (our own). Restoring uniqueness among weak solutions still requires adding entropy inequalities.

**Wikipedia:** [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “Avoiding the language of distributions, one starts with a differential equation and rewrites it in such a way that no derivatives of the solution of the equation show up (the new form is called the weak formulation, and the solutions to it are called weak solutions).”

**Sources:**

- C. M. Dafermos, Hyperbolic Conservation Laws in Continuum Physics (2016)
- L. C. Evans, Partial Differential Equations (2010)

### Hyperbolic characteristic cones guarantee finite speed and local Cauchy existence

**Remember:** Real diagonalizable flux Jacobians ensure finite wave speed and local well-posedness of smooth Euler flow.

*True by definition.* Rank \#5079. MSC 76N10 (Existence, uniqueness, and regularity theory for compressible fluids and gas dynamics), 35L45, 47F05. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A first-order fluid system ∂<sub>t</sub> U + ∑ A<sub>j</sub>(U) ∂<sub>x<sub>j</sub></sub> U = 0 is hyperbolic (and Friedrichs-symmetrizable) when every directional matrix ∑ ξ<sub>j</sub> A<sub>j</sub> has real eigenvalues and a complete eigenvector basis (equivalently, a positive-definite symmetrizer A<sub>0</sub>).

**Problem.** Smooth compressible Euler flows with positive density and pressure (dp/dρ &gt; 0) are locally well-posed in Sobolev spaces H<sup>s</sup> and propagate disturbances strictly inside a finite characteristic cone.

**How the definition helps.** Multiplying by the symmetric positive-definite symmetrizer A<sub>0</sub>(U) cancels highest-order spatial derivatives by integration by parts, closing quadratic H<sup>s</sup> energy estimates directly (our own). Global regularity still fails in finite time due to shock formation.

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “More precisely, the Cauchy problem can be locally solved for arbitrary initial data along any non-characteristic hypersurface.”

**Sources:**

- A. Majda, Compressible Fluid Flow and Systems of Conservation Laws in Several Space Variables (1984)
- C. M. Dafermos, Hyperbolic Conservation Laws in Continuum Physics (2016)

### Molecular chaos closes kinetic dynamics and breaks time-reversal symmetry

**Remember:** Factoring pre-collision pairs f<sub>2</sub> = f(v<sub>1</sub>)f(v<sub>2</sub>) closes the BBGKY chain into the irreversible Boltzmann PDE.

*True by definition.* Rank \#3565. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 82C40. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The molecular chaos hypothesis (Stosszahlansatz) assumes that the two-particle distribution function of particles about to collide factors into the product of single-particle distributions f<sub>2</sub>(x, v<sub>1</sub>, v<sub>2</sub>, t) = f(x, v<sub>1</sub>, t) f(x, v<sub>2</sub>, t).

**Problem.** Applying molecular chaos solely to pre-collision pairs closes the first BBGKY equation into the autonomous nonlinear Boltzmann equation and introduces the arrow of time behind the H-theorem.

**How the definition helps.** Factorization eliminates the unknown pair correlation f<sub>2</sub> in one stroke, while applying it asymmetrically before (not after) collisions resolves Loschmidt’s reversibility paradox (our own). Rigorously proving propagation of chaos from hard-sphere Newton dynamics (Lanford’s theorem) remains famously difficult.

**Wikipedia:** [Molecular chaos](https://en.wikipedia.org/wiki/Molecular_chaos). It says: “In the kinetic theory of gases in physics, the molecular chaos hypothesis (also called Stoßzahlansatz in the writings of Paul and Tatiana Ehrenfest) is the assumption that the velocities of colliding particles are uncorrelated, and independent of position.”

**Sources:**

- C. Cercignani, R. Illner, and M. Pulvirenti, The Mathematical Theory of Dilute Gases (1994)
- O. E. Lanford, Time Evolution of Large Classical Systems (1975)

### BBGKY reduced-density hierarchy bridges N-body Liouville to Boltzmann

**Remember:** Integrating Liouville’s N-body PDE over extra particles couples each s-body density cleanly to s+1 collisions.

*True by definition.* Rank \#4259. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 82C05, 70F45. arXiv math-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The BBGKY (Bogoliubov–Born–Green–Kirkwood–Yvon) hierarchy is the coupled chain of PDEs for s-particle marginal distributions f<sub>s</sub> obtained by integrating the N-particle Liouville equation over the remaining N − s particles.

**Problem.** In the Boltzmann–Grad dilute-gas scaling limit (N → ∞, N d<sup>2</sup> = const), the BBGKY hierarchy provides the exact microscopic bridge from reversible Newtonian mechanics to the one-particle Boltzmann kinetic equation.

**How the definition helps.** Marginalizing symmetric N-body dynamics automatically pushes all pairwise interactions into a single coupling integral involving f<sub>s+1</sub>, isolating exactly where closure is needed (our own). Controlling the infinite series expansion of the hierarchy rigorously over macroscopic times remains open.

**Wikipedia:** [BBGKY hierarchy](https://en.wikipedia.org/wiki/BBGKY_hierarchy). It says: “The equation for an s-particle distribution function (probability density function) in the BBGKY hierarchy includes the (s + 1)-particle distribution function, thus forming a coupled chain of equations.”

**Sources:**

- C. Cercignani, R. Illner, and M. Pulvirenti, The Mathematical Theory of Dilute Gases (1994)
- H. Spohn, Large Scale Dynamics of Interacting Particles (1991)

### BGK relaxation operator preserves conservation and H-theorem linearly

**Remember:** Replacing quadratic collisions with −(f − M\[f\])/τ keeps all five conservation laws and an exact H-theorem.

*True by definition.* Rank \#5098. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics), 82C40, 45K05. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Bhatnagar–Gross–Krook (BGK) collision operator replaces Boltzmann’s five-fold quadratic collision integral with linear relaxation Ω(f) = −(f − M\[f\])/τ toward the local Maxwellian M\[f\] sharing the same mass, momentum, and energy.

**Problem.** The BGK kinetic equation retains exact local conservation of mass, momentum, and energy, satisfies an exact H-theorem, and yields Navier–Stokes hydrodynamics via Chapman–Enskog expansion.

**How the definition helps.** Matching the first five moments of M\[f\] to f forces ∫ (1, v, \|v\|<sup>2</sup>) Ω(f) dv = 0 by construction, while convexity of f ln f immediately makes entropy dissipation nonnegative (our own). Because a single relaxation time fixes Pr = 1, accurate thermal transport still uses ellipsoidal-statistical or Shakhov extensions.

**Wikipedia:** [Bhatnagar–Gross–Krook operator](https://en.wikipedia.org/wiki/Bhatnagar%E2%80%93Gross%E2%80%93Krook_operator). It says: “The Bhatnagar–Gross–Krook (BGK) operator is a collision operator used in the Boltzmann equation and in the lattice Boltzmann method, a computational fluid dynamics technique.”

**Sources:**

- P. L. Bhatnagar, E. P. Gross, and M. Krook, A Model for Collision Processes in Gases (1954)
- C. Cercignani, The Boltzmann Equation and Its Applications (1988)

### Kirchhoff–Helmholtz integral reconstructs sound from enclosing surfaces

**Remember:** Green’s identity for the Helmholtz PDE reconstructs exterior sound from surface pressure and normal velocity.

*True by definition.* Rank \#5854. MSC 76Q05 (Hydro- and aero-acoustics), 76M15. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Kirchhoff–Helmholtz integral formula represents the time-harmonic acoustic pressure at any point in a source-free region as a surface integral of boundary pressure p and its normal derivative ∂p/∂n weighted by the free-space Green’s function e<sup>ikR</sup>/(4πR).

**Problem.** Knowing acoustic pressure and normal velocity on any closed surface surrounding sound sources or scatterers determines the entire radiated sound field everywhere outside.

**How the definition helps.** Testing the Helmholtz operator against the free-space monopole Green’s function and integrating twice by parts collapses the volume integral to the enclosing boundary while Sommerfeld’s condition kills the sphere at infinity (our own). Avoiding fictitious interior resonance frequencies in BEM still uses Burton–Miller combinations.

**Wikipedia:** [Kirchhoff–Helmholtz integral](https://en.wikipedia.org/wiki/Kirchhoff%E2%80%93Helmholtz_integral). It says: “It states that the sound pressure is completely determined within a volume free of sources, if sound pressure and velocity are determined in all points on its surface.”

**Sources:**

- E. G. Williams, Fourier Acoustics: Sound Radiation and Nearfield Acoustical Holography (1999)
- A. D. Pierce, Acoustics (2019)

### Amplitude-dependent sound speed drives nonlinear acoustic steepening

**Remember:** Retaining quadratic nonlinearity c + β u explains harmonic generation, acoustic shocks, and parametric beams.

*True by definition.* Rank \#8963. MSC 76Q05 (Hydro- and aero-acoustics), 76L05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Nonlinear acoustics retains quadratic convective and equation-of-state terms (parameter of nonlinearity β = 1 + B/(2A)) in the compressible wave equations for finite-amplitude sound.

**Problem.** Because high-pressure crests travel faster than troughs by β u, an initially pure sinusoidal wave distorts into harmonics and forms an acoustic sawtooth shock at shock-formation distance x<sub>s</sub> = c<sub>0</sub><sup>2</sup>/(β ω u<sub>0</sub>) unless viscosity dominates (low Gol’dberg number).

**How the definition helps.** Transforming to retarded time τ = t − x/c<sub>0</sub> reduces weakly nonlinear 1D acoustics directly to Burgers’ equation, uniting steepening, harmonic cascade, and thermoviscous shock thickness in one PDE (our own). Extending to focused beams adds diffraction via the Khokhlov–Zabolotskaya–Kuznetsov (KZK) equation.

**Wikipedia:** [Nonlinear acoustics](https://en.wikipedia.org/wiki/Nonlinear_acoustics). It says: “Nonlinear acoustics (NLA) is a branch of physics and acoustics dealing with sound waves of sufficiently large amplitudes. Large amplitudes require using full systems of governing equations of fluid dynamics”

**Sources:**

- M. F. Hamilton and D. T. Blackstock, Nonlinear Acoustics (1998)
- O. V. Rudenko and S. I. Soluyan, Theoretical Foundations of Nonlinear Acoustics (1977)

### Acoustic streaming turns absorbed sound Reynolds stress into steady flow

**Remember:** Time-averaging quadratic Reynolds stresses of attenuated sound waves drives a steady secondary fluid current.

*True by definition.* Rank \#10671. MSC 76Q05 (Hydro- and aero-acoustics), 76D05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Acoustic streaming is the steady second-order mean fluid flow generated by spatial momentum transfer when high-amplitude acoustic waves are attenuated in bulk fluid (Eckart streaming) or inside viscous Stokes wall layers (Rayleigh streaming).

**Problem.** Even though linear sound waves have zero time-averaged velocity, their nonlinear Reynolds stress divergence −∇·⟨ρ u′⊗u′⟩ does not average to zero whenever sound is absorbed, driving a steady Stokes-like streaming circulation.

**How the definition helps.** Expanding Navier–Stokes to second order in acoustic Mach number and averaging over one acoustic period turns oscillatory attenuation into a steady effective body force (our own). Computing boundary-driven Rayleigh streaming still requires resolving the thin oscillatory Stokes layer δ = √(2ν/ω).

**Wikipedia:** [Acoustic streaming](https://en.wikipedia.org/wiki/Acoustic_streaming). It says: “Acoustic streaming is a steady flow in a fluid driven by the absorption of high-amplitude acoustic oscillations. This phenomenon can be observed near sound emitters, or in the standing waves within a Kundt's tube.”

**Sources:**

- J. Lighthill, Acoustic Streaming (1978)
- N. Riley, Steady Streaming (2001)

### Lighthill’s analogy recasts turbulent stress as quadrupole sound

**Remember:** Moving non-acoustic terms into stress tensor T<sub>ij</sub> turns exact Navier–Stokes into a wave PDE giving U⁸ noise.

*True by definition.* Rank \#11801. MSC 76Q05 (Hydro- and aero-acoustics). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Lighthill's acoustic analogy defines the stress tensor T<sub>ij</sub> = ρu<sub>i</sub> u<sub>j</sub> + (p − c₀² ρ)δ<sub>ij</sub> − τ<sub>ij</sub> so that subtracting c₀²Δρ from ∂²ρ/∂t² rearranges exact fluid conservation into ∂²ρ/∂t² − c₀²Δρ = ∂²T<sub>ij</sub>/∂x<sub>i</sub>∂x<sub>j</sub>.

**Problem.** Because the double divergence ∂²T<sub>ij</sub>/∂x<sub>i</sub>∂x<sub>j</sub> acts as an equivalent quadrupole source in a quiescent medium of sound speed c₀, compact low-Mach turbulence radiates far-field acoustic power scaling as U⁸ (Lighthill's eighth-power law).

**How the definition helps.** The rearrangement is an exact algebraic identity requiring no linearization, yet its left side is the classical linear wave operator with known retarded Green's function (our own). Two spatial derivatives on T<sub>ij</sub> \~ ρ₀ U² become two time derivatives ∝ (U/L)² in the far field, squaring to U⁸/c₀⁵ (our own).

**Wikipedia:** [Aeroacoustics](https://en.wikipedia.org/wiki/Aeroacoustics). It says: “whereby the governing equations of motion of the fluid are coerced into a form reminiscent of the wave equation of "classical" (i.e. linear) acoustics in the left-hand side with the remaining terms as sources in the right-hand side.”

**Sources:**

- M. J. Lighthill, On sound generated aerodynamically. I. General theory (1952).

### Batchelor scale fixes where molecular diffusion erases stirred filaments

**Remember:** Balancing Kolmogorov strain √(ε/ν) against scalar diffusivity D sets the finest scalar scale λ<sub>B</sub> = η/√Sc.

*True by definition.* Rank \#6812. MSC 76R50 (Diffusion), 76F05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Batchelor scale λ<sub>B</sub> = η/√Sc = (ν D<sup>2</sup>/ε)<sup>1/4</sup> is the smallest length scale at which scalar concentration fluctuations survive before molecular diffusion D smears them out in a turbulent flow with viscosity ν and dissipation rate ε.

**Problem.** For high-Schmidt-number liquids (Sc ≫ 1), scalar gradients cascade well below the Kolmogorov eddy scale η down to λ<sub>B</sub>, producing Batchelor’s k<sup>−1</sup> viscous-convective scalar spectrum.

**How the definition helps.** Equating the viscous-range eddy straining timescale τ\_η = √(ν/ε) to the molecular diffusion time λ<sub>B</sub><sup>2</sup>/D yields λ<sub>B</sub> = η Sc<sup>−1/2</sup> in one algebraic line (our own). Describing intermittency and scalar probability tails below η still requires stretching-statistics analysis.

**Wikipedia:** [Batchelor scale](https://en.wikipedia.org/wiki/Batchelor_scale). It says: “Similar to the Kolmogorov microscales – which describe the smallest scales of turbulence before viscosity dominates – the Batchelor scale describes the smallest length scales of fluctuations in scalar concentration that can exist before being dominated by molecular diffusion.”

**Sources:**

- G. K. Batchelor, Small-Scale Variation of Convected Quantities like Temperature in Turbulent Fluid (1959)
- S. B. Pope, Turbulent Flows (2000)

### Differential diffusivity triggers salt fingers in statically stable fluids

**Remember:** When heat diffuses much faster than salt (Le ≫ 1), a stably stratified fluid still destabilizes into salt fingers.

*Rules out counterexamples.* Rank \#7989. MSC 76R50 (Diffusion), 76R10, 76E06. arXiv physics.flu-dyn, physics.ao-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Double-diffusive convection occurs when fluid density depends on two diffusing components with markedly different diffusivities—such as ocean temperature and salinity (Lewis number Le = κ<sub>T</sub>/κ<sub>S</sub> ≈ 100).

**Problem.** Even when total density increases downward (statically stable stratification), warm salty water over cold fresh water releases potential energy and breaks into vertical salt fingers.

**How the definition helps.** Splitting buoyancy into a fast-diffusing and a slow-diffusing scalar explains why a displaced parcel sheds heat rapidly while keeping its salt anomaly, becoming heavier than its surroundings and continuing to sink (our own). Computing nonlinear finger fluxes still couples thermal and haline Rayleigh numbers.

**Wikipedia:** [Double diffusive convection](https://en.wikipedia.org/wiki/Double_diffusive_convection). It says: “Double diffusive convection is a fluid-dynamical phenomenon that describes a form of convection driven by two different density gradients, which have different rates of diffusion.”

**Sources:**

- J. S. Turner, Buoyancy Effects in Fluids (1973)
- T. Radko, Double-Diffusive Convection (2013)

### Shear-induced Taylor dispersion boosts axial diffusivity

**Remember:** Averaging pipe shear plus radial diffusion gives 1D diffusion with enhanced diffusivity D + U²a²/(48D).

*Makes the theorem clean to state or prove.* Rank \#13152. MSC 76R50 (Diffusion), 76R05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Taylor dispersion defines the effective axial diffusivity D<sub>eff</sub> = D + U²a²/(48D) governing the cross-sectionally averaged concentration c̄(x, t) of a passive solute in Poiseuille pipe flow of mean speed U and radius a.

**Problem.** On times much longer than the radial diffusion time a²/D, shear stretching and radial mixing combine so the mean concentration spreads strictly as a 1D Gaussian moving at speed U with variance 2 D<sub>eff</sub> t.

**How the definition helps.** Splitting concentration into cross-sectional mean plus small radial deviation c′ balances radial diffusion D Δ\_⊥ c′ against axial shear (u − U)∂<sub>x</sub> c̄ (our own). Solving for c′ and averaging u c′ turns shear advection into an extra Fickian flux −(U²a²/48D)∂<sub>x</sub> c̄ (our own).

**Wikipedia:** [Taylor dispersion](https://en.wikipedia.org/wiki/Taylor_dispersion). It says: “Taylor dispersion or Taylor diffusion or Shear-induced dispersion is an apparent or effective diffusion of some scalar field arising on the large scale due to the presence of a strong, confined, zero-mean shear flow on the small scale.”

**Sources:**

- G. I. Taylor, Dispersion of soluble matter in solvent flowing slowly through a tube (1953).

### Degenerate diffusivity enforces finite porous-medium wave speed

**Remember:** Writing porous flow as ∂<sub>t</sub> u = ∇·(m u<sup>m−1</sup> ∇u) vanishes at u = 0, enforcing sharp compact fronts.

*Makes the theorem clean to state or prove.* Rank \#3589. MSC 76S05 (Flows in porous media; filtration; seepage), 35K65. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The porous medium equation ∂<sub>t</sub> u = Δ(u<sup>m</sup>) (m &gt; 1) recasts gas density seepage in divergence form ∂<sub>t</sub> u = ∇·(D(u) ∇u) with degenerate diffusivity D(u) = m u<sup>m−1</sup> that vanishes wherever u = 0.

**Problem.** Unlike the linear heat equation, nonnegative compactly supported solutions of the porous medium equation with m &gt; 1 propagate with finite speed and retain compact support for all positive time.

**How the definition helps.** Because D(u) = m u<sup>m−1</sup> vanishes at the vacuum boundary u = 0, flux shuts off at the front and explicit Barenblatt similarity profiles act as compact barriers via comparison (our own). The hard work is justifying weak solutions and regularity across the moving free boundary where parabolicity degenerates (our own).

**Wikipedia:** [Porous medium equation](https://en.wikipedia.org/wiki/Porous_medium_equation). It says: “It may also be put into its equivalent divergence form: ∂u/∂t = ∇·\[D(u)∇u\] where D(u) = m u<sup>m−1</sup> may be interpreted as a diffusion coefficient.”

**Sources:**

- J. L. Vázquez, The Porous Medium Equation: Mathematical Theory (2007)

### Adverse viscosity contrast triggers Saffman–Taylor viscous fingering

**Remember:** Linearizing Darcy jumps shows a less viscous fluid pushing a more viscous one amplifies every Fourier mode.

*Makes the theorem clean to state or prove.* Rank \#6840. MSC 76S05 (Flows in porous media; filtration; seepage), 76E17. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Saffman–Taylor mobility contrast compares the Darcy mobility k/μ of an invading fluid to that of the displaced fluid across a sharp porous-medium or Hele-Shaw interface.

**Problem.** A planar displacement front in a porous medium is linearly unstable to viscous fingering whenever the invading fluid has lower viscosity than the displaced fluid (μ<sub>1</sub> &lt; μ<sub>2</sub>), and stable in the reverse direction.

**How the definition helps.** Because velocity is proportional to −(k/μ)∇p, any forward bump into the more viscous fluid sits in a steeper pressure gradient and accelerates ahead of neighboring troughs (our own). The hard work is adding surface tension to regularize ultraviolet blow-up and select the steady half-width Saffman–Taylor finger (our own).

**Wikipedia:** [Saffman–Taylor instability](https://en.wikipedia.org/wiki/Saffman%E2%80%93Taylor_instability). It says: “It occurs when a less viscous fluid is injected, displacing a more viscous fluid; in the inverse situation, with the more viscous displacing the other, the interface is stable and no instability is seen.”

**Sources:**

- P. G. Saffman and G. I. Taylor, The penetration of a fluid into a porous medium or Hele-Shaw cell (1958)

### Saturation-dependent head turns unsaturated seepage into Richards’s PDE

**Remember:** Letting conductivity K(θ) and capillary head h(θ) depend on saturation closes unsaturated soil seepage.

*Makes the theorem clean to state or prove.* Rank \#11809. MSC 76S05 (Flows in porous media; filtration; seepage), 35K59. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Darcy–Buckingham law replaces constant hydraulic conductivity by a saturation-dependent tensor K(θ) driven by negative matric pressure head h(θ) plus elevation z in partially saturated pores.

**Problem.** Substituting Darcy–Buckingham flux into mass conservation yields the quasilinear Richards equation ∂<sub>t</sub> θ − ∇·(K(θ)(∇h + ∇z)) = 0, which admits unique weak solutions for variably saturated infiltration.

**How the definition helps.** Encoding the air-water meniscus capillarity inside the single constitutive curve h(θ) eliminates the air phase when gas pressure stays atmospheric (our own). The hard work is handling degenerate elliptic-parabolic transitions between dry and saturated zones, proved by Alt and Luckhaus (our own).

**Wikipedia:** [Richards equation](https://en.wikipedia.org/wiki/Richards_equation). It says: “The Richards equation represents the movement of water in unsaturated soils, and is attributed to Lorenzo A. Richards who published the equation in 1931. Proof of the existence and uniqueness of solution was given only in 1983 by Alt and Luckhaus.”

**Sources:**

- H. W. Alt and S. Luckhaus, Quasilinear elliptic-parabolic differential equations (1983)

### Fractional flow turns porous two-phase displacement into shocks

**Remember:** Writing water flux share as S-shaped f<sub>w</sub>(S) reduces oil-water seepage to one scalar 1D conservation law.

*True by definition.* Rank \#13315. MSC 76S05 (Flows in porous media; filtration; seepage), 76T06. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In 1D immiscible two-phase Darcy flow without capillarity, the fractional flow function f<sub>w</sub>(S<sub>w</sub>) expresses the wetting phase's share of total volumetric flux purely as an S-shaped function of its saturation S<sub>w</sub>.

**Problem.** Mass conservation collapses the coupled two-phase pressure-velocity system into the scalar Buckley–Leverett PDE ∂<sub>t</sub> S<sub>w</sub> + (Q/(ϕA)) ∂<sub>x</sub> f<sub>w</sub>(S<sub>w</sub>) = 0, whose non-convex flux produces a sharp flooding shock followed by a rarefaction fan.

**How the definition helps.** Eliminating the common pressure gradient between the two Darcy equations leaves only the relative-mobility ratio f<sub>w</sub>(S<sub>w</sub>) (our own). Standard scalar conservation-law theory (Welge's convex hull tangent) then determines the exact water-flooding shock speed (our own).

**Wikipedia:** [Buckley–Leverett equation](https://en.wikipedia.org/wiki/Buckley%E2%80%93Leverett_equation). It says: “The non-convexity of the fractional flow function fw(Sw) also gives rise to the well known Buckley-Leverett profile, which consists of a shock wave immediately followed by a rarefaction wave.”

**Sources:**

- S. E. Buckley and M. C. Leverett, Mechanism of fluid displacement in sands (1942).

### Plateau–Rayleigh wavenumber kR &lt; 1 proves liquid jets pinch off

**Remember:** Perturbing a cylinder of radius R shows surface area drops whenever wavelength exceeds 2πR, forcing jet breakup.

*Makes the theorem clean to state or prove.* Rank \#5117. MSC 76T06 (Liquid-liquid two component flows), 76E17. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Plateau–Rayleigh dimensionless wavenumber kR compares the radius R of a cylindrical liquid thread to the axial wavelength λ = 2π/k of a volume-preserving varicose surface perturbation.

**Problem.** A cylindrical liquid jet is capillary-unstable precisely for disturbances with kR &lt; 1 (wavelength exceeding the circumference 2πR), with fastest growth near kR ≈ 0.697 setting the resulting droplet spacing.

**How the definition helps.** Computing the second variation of cylindrical surface area at fixed volume immediately gives sign factor (k²R² − 1), so long waves lower interfacial energy and drive radial flow out of necks (our own). The hard work is solving the inviscid or viscous dispersion relation and self-similar finite-time pinch-off profiles (our own).

**Wikipedia:** [Plateau–Rayleigh instability](https://en.wikipedia.org/wiki/Plateau%E2%80%93Rayleigh_instability). It says: “The driving force of the Plateau–Rayleigh instability is that liquids, by virtue of their surface tensions, tend to minimize their surface area.”

**Sources:**

- Lord Rayleigh, On the instability of jets (1878)

### Inertial number collapses dense granular rheology onto μ(I)

**Remember:** Ratioing grain rearrangement time to shear rate in I = γ̇ d/√(P/ρ) collapses dense granular stress onto μ(I).

*Makes the theorem clean to state or prove.* Rank \#5139. MSC 76T25 (Granular flows), 76A05. arXiv cond-mat.soft, physics.flu-dyn. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The inertial number I = γ̇ d / √(P/ρ) is the dimensionless ratio of the microscopic grain rearrangement time d/√(P/ρ) under confining pressure P to the macroscopic shear timescale 1/γ̇.

**Problem.** Dense granular shear flows across inclined planes, chutes, and Couette cells collapse onto a single local constitutive law τ = μ(I) P and packing fraction φ(I), unifying static yield and rapid flow.

**How the definition helps.** For rigid dry grains with no intrinsic viscosity scale, dimensional analysis leaves I as the sole dimensionless group, forcing both friction ratio τ/P and density to be functions of I alone (our own). The hard work is regularizing short-wavelength ill-posedness of incompressible μ(I) PDEs and adding nonlocal cooperativity near yield (our own).

**Wikipedia:** [Inertial number](https://en.wikipedia.org/wiki/Inertial_number). It says: “One model of dense granular flows, the μ(I) rheology, asserts that the coefficient of friction μ of a granular material is a function of the inertial number only.”

**Sources:**

- P. Jop, Y. Forterre, and O. Pouliquen, A constitutive law for dense granular flows (2006)

### Maxwell–Stefan pairwise friction closes N-component diffusion

**Remember:** Equating driving forces to pairwise inter-species drag fixes N-component fluxes and allows uphill diffusion.

*Makes the theorem clean to state or prove.* Rank \#5160. MSC 76T30 (Three or more component flows), 76T17, 35K51. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Maxwell–Stefan diffusion law balances each species' thermodynamic driving force against the sum of binary frictional drags proportional to relative velocities x<sub>j</sub> (u<sub>i</sub> − u<sub>j</sub>) / D<sub>ij</sub> across all N ≥ 3 components.

**Problem.** Unlike naive diagonal Fick's law, the symmetric Maxwell–Stefan system automatically conserves total mass, obeys Onsager entropy dissipation, and predicts reverse (uphill) diffusion in ternary and multicomponent mixtures.

**How the definition helps.** Building the transport law directly from Newton's third-law pairwise friction forces makes the flux sum vanish identically and yields a symmetric positive-semidefinite mobility matrix on the zero-sum subspace (our own). The hard work is inverting the singular Stefan–Maxwell operator and proving global weak solutions for degenerate cross-diffusion PDEs (our own).

**Wikipedia:** [Maxwell–Stefan diffusion](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Stefan_diffusion). It says: “The Maxwell–Stefan diffusion (also called Stefan–Maxwell diffusion) is a model for describing diffusion in multicomponent systems. The equations that describe these transport processes have been developed independently and in parallel by James Clerk Maxwell for dilute gases and Josef Stefan for liquids.”

**Sources:**

- R. Taylor and R. Krishna, Multicomponent Mass Transfer (1993)

### Faxén’s law evaluates sphere force from ambient flow and Laplacian

**Remember:** Lorentz reciprocity gives sphere Stokes drag directly from ambient flow and its Laplacian at the center.

*Makes the theorem clean to state or prove.* Rank \#6870. MSC 76T20 (Suspensions), 76D07. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Faxén's laws express the hydrodynamic force, torque, and stresslet on a rigid sphere of radius a in an arbitrary ambient Stokes flow u<sup>∞</sup> solely in terms of u<sup>∞</sup>, ∇ × u<sup>∞</sup>, ∇²u<sup>∞</sup>, and rate-of-strain derivatives at the sphere center.

**Problem.** In any nonuniform creeping suspension flow, a rigid sphere experiences exact drag F = 6πμa (u<sup>∞</sup> + (a²/6)∇²u<sup>∞</sup> − U), bypassing the boundary-value problem for the disturbed flow.

**How the definition helps.** Applying the Lorentz reciprocal theorem against the known Stokes solution for a translating sphere transfers all surface stress integrals into point evaluations via the mean-value property of biharmonic fields (our own). The hard work is extending mobility matrices to dense multi-sphere hydrodynamic interactions in concentrated suspensions (our own).

**Wikipedia:** [Faxén's law](https://en.wikipedia.org/wiki/Fax%C3%A9n%27s_law). It says: “In fluid dynamics, Faxén's laws relate a sphere's velocity U and angular velocity Ω to the forces, torque, stresslet and flow it experiences under low Reynolds number (creeping flow) conditions.”

**Sources:**

- S. Kim and S. J. Karrila, Microhydrodynamics: Principles and Selected Applications (1991)

### BBO history forces close small-particle motion in unsteady flow

**Remember:** Adding Stokes drag, added mass, and a t<sup>−1/2</sup> Basset memory integral closes unsteady small-particle dynamics.

*Makes the theorem clean to state or prove.* Rank \#9932. MSC 76T15 (Dusty-gas two-phase flows), 76D07. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Basset–Boussinesq–Oseen (BBO) equation expresses the force on a small rigid sphere in an unsteady low-Reynolds-number flow as the sum of quasi-steady Stokes drag, added mass, fluid pressure-gradient acceleration, and the diffusive Basset history integral.

**Problem.** Small particles in unsteady dusty gases or liquids obey an exact integro-differential equation of motion whose hereditary memory term decays as (t − τ)<sup>−1/2</sup> and alters oscillatory dispersion and clustering.

**How the definition helps.** Linearity of unsteady Stokes flow lets one superpose the steady drag, inviscid acceleration, and viscous boundary-layer diffusion responses into one closed Lagrangian force balance (our own). The hard work is deriving the Faxén curvature corrections in nonuniform background flows (Maxey–Riley) and resolving singular history integrals (our own).

**Wikipedia:** [Basset–Boussinesq–Oseen equation](https://en.wikipedia.org/wiki/Basset%E2%80%93Boussinesq%E2%80%93Oseen_equation). It says: “In fluid dynamics, the Basset–Boussinesq–Oseen equation (BBO equation) describes the motion of – and forces on – a small particle in unsteady flow at low Reynolds numbers.”

**Sources:**

- M. R. Maxey and J. J. Riley, Equation of motion for a small rigid sphere in a nonuniform flow (1983)

### Knudsen diffusion decouples narrow-pore gas fluxes by √mass

**Remember:** When pore diameter falls below mean free path (Kn ≫ 1), wall collisions decouple gas species with D<sub>K</sub> ∝ d√(T/M).

*Makes the theorem clean to state or prove.* Rank \#11418. MSC 76T17 (Two gas multicomponent flows), 76P05. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Knudsen diffusion is the free-molecular gas transport regime (Knudsen number Kn = λ/d ≫ 1) in which molecules collide far more frequently with pore walls than with one another.

**Problem.** In a binary gas mixture inside nanopores, Knudsen diffusion decouples species motion and yields Graham's effusion selectivity scaling as (M<sub>2</sub>/M<sub>1</sub>)<sup>1/2</sup> independent of the other component.

**How the definition helps.** Replacing the intermolecular mean free path by the pore diameter d turns kinetic diffusivity (1/3) v̄ λ into (1/3) d √(8RT/(πM)), splitting a coupled mixture into independent single-species fluxes (our own). The hard work is bridging the transitional Kn \~ 1 dusty-gas regime where viscous, continuum, and Knudsen fluxes compete (our own).

**Wikipedia:** [Knudsen diffusion](https://en.wikipedia.org/wiki/Knudsen_diffusion). It says: “If the pore diameter is smaller than the mean free path of the diffusing gas molecules, and the density of the gas is low, the gas molecules collide with the pore walls more frequently than with each other, leading to Knudsen diffusion.”

**Sources:**

- E. A. Mason and A. P. Malinauskas, Gas Transport in Porous Media: The Dusty-Gas Model (1983)

### Minnaert frequency couples bubble gas stiffness to liquid inertia

**Remember:** Linearizing Rayleigh–Plesset sets bubble frequency f = (1/2πa)√(3γp<sub>A</sub>/ρ), collapsing bubbly sound speed.

*Makes the theorem clean to state or prove.* Rank \#11820. MSC 76T10 (Liquid-gas two-phase flows, bubbly flows), 76Q05. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Minnaert resonance frequency f = (1/(2πa)) √(3γ p<sub>A</sub> / ρ) is the monopole pulsation frequency of a spherical gas bubble of radius a oscillating against surrounding incompressible liquid of density ρ.

**Problem.** Even a tiny volume fraction of gas bubbles drastically lowers the effective acoustic speed of a liquid below that of pure air and creates strong acoustic dispersion and attenuation near the Minnaert resonance.

**How the definition helps.** Treating the entrapped gas as an adiabatic spring and the surrounding radial liquid flow as an added mass reduces linearized Rayleigh–Plesset dynamics to a harmonic oscillator (our own). The hard work is coupling many bubbles into effective-medium Caflisch–Foldy dispersion and thermal-viscous damping (our own).

**Wikipedia:** [Minnaert resonance](https://en.wikipedia.org/wiki/Minnaert_resonance). It says: “The Minnaert resonance is a phenomenon associated with a gas bubble pulsating at its natural frequency in a liquid, neglecting the effects of surface tension and viscous attenuation.”

**Sources:**

- M. Minnaert, On musical air-bubbles and the sounds of running water (1933)

### Diffuse phase fields handle breakup without interface tracking

**Remember:** Replacing sharp interfaces by a smooth order parameter minimizing double-well plus gradient energy handles breakup.

*Makes the theorem clean to state or prove.* Rank \#12352. MSC 76T06 (Liquid-liquid two component flows). arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Cahn–Hilliard phase-field model represents two immiscible fluids by a smooth concentration c(x, t) ≈ ±1 whose free energy ∫ (¼(c² − 1)² + ½γ\|∇c\|²) dV yields chemical potential μ = c³ − c − γΔc and evolution ∂<sub>t</sub> c = DΔμ.

**Problem.** The Cahn–Hilliard flow conserves total mass ∫ c dV while strictly decreasing free energy, capturing droplet coalescence and pinch-off smoothly on a fixed mesh and converging to sharp-interface motion as γ → 0.

**How the definition helps.** Writing evolution as the H⁻¹ gradient flow ∂<sub>t</sub> c = DΔ(δE/δc) automatically guarantees ∫ c is constant and dE/dt = −D∫\|∇μ\|² ≤ 0 (our own). Smoothing the sharp surface into a thin layer of width √γ avoids singular topology-change remeshing (our own).

**Wikipedia:** [Cahn–Hilliard equation](https://en.wikipedia.org/wiki/Cahn%E2%80%93Hilliard_equation). It says: “The Cahn–Hilliard equation (after John W. Cahn and John E. Hilliard) is an equation of mathematical physics which describes the process of phase separation, spinodal decomposition, by which the two components of a binary fluid spontaneously separate”

**Sources:**

- J. W. Cahn and J. E. Hilliard, Free energy of a nonuniform system. I. Interfacial free energy (1958).

### Quasi-geostrophic PV reduces stratified flow to one scalar PDE

**Remember:** Expanding at Ro ≪ 1 expresses velocity, buoyancy, and vorticity from one streamfunction ψ advecting scalar QGPV.

*Makes the theorem clean to state or prove.* Rank \#2404. MSC 76U60 (Geophysical flows), 76U05, 35Q86. arXiv physics.ao-ph, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Quasi-geostrophic (QG) theory expands the rotating stratified primitive equations in small Rossby number Ro ≪ 1 around geostrophic-hydrostatic balance, encoding horizontal velocity and buoyancy in one geostrophic streamfunction ψ.

**Problem.** Three-dimensional synoptic atmospheric and oceanic dynamics collapse into a single scalar material conservation law D<sub>g</sub> q / Dt = 0 for quasi-geostrophic potential vorticity q = ∇<sub>h</sub>² ψ + ∂<sub>z</sub>((f<sub>0</sub>²/N²) ∂<sub>z</sub> ψ) + βy, filtering out fast acoustic and gravity waves.

**How the definition helps.** Inverting the single linear elliptic operator q ↦ ψ recovers the entire 3D velocity and temperature fields at every instant, making baroclinic eddies and instability criteria tractable (our own). The hard work is proving rigorous convergence from the 3D primitive or Boussinesq equations to QG as Ro → 0 (our own).

**Wikipedia:** [Quasi-geostrophic equations](https://en.wikipedia.org/wiki/Quasi-geostrophic_equations). It says: “While geostrophic motion refers to the wind that would result from an exact balance between the Coriolis force and horizontal pressure-gradient forces, quasi-geostrophic (QG) motion refers to flows where the Coriolis force and pressure gradient forces are almost in balance, but with inertia also having an effect.”

**Sources:**

- G. K. Vallis, Atmospheric and Oceanic Fluid Dynamics (2017)

### Absolute-vorticity conservation drives westward Rossby waves

**Remember:** Conserving ζ + f spins poleward-displaced parcels anticyclonically, propagating Rossby crests strictly westward.

*Makes the theorem clean to state or prove.* Rank \#2918. MSC 76U65 (Rossby waves), 76U60, 37N10. arXiv physics.ao-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Rossby (planetary) waves are large-scale quasi-geostrophic waves whose restoring mechanism is the conservation of absolute vorticity ζ + f as fluid parcels move across latitude lines.

**Problem.** Every free barotropic and baroclinic Rossby wave has strictly westward phase velocity relative to the mean flow, with dispersion ω = −β k<sub>x</sub> / (k<sub>x</sub>² + k<sub>y</sub>² + L<sub>D</sub><sup>−2</sup>) explaining jet-stream meanders and slow oceanic adjustment.

**How the definition helps.** Because f increases poleward, conserving ζ + f gives northward-displaced parcels negative relative vorticity whose induced flow shifts crests westward (our own). The hard work is analyzing nonlinear resonant triads, wave breaking, and the arrest of 2D inverse cascades into zonal jets (our own).

**Wikipedia:** [Rossby wave](https://en.wikipedia.org/wiki/Rossby_wave). It says: “Rossby waves, also known as planetary waves, are a type of inertial wave naturally occurring in rotating fluids. They were first identified by Sweden-born American meteorologist Carl-Gustaf Arvid Rossby in the Earth's atmosphere in 1939.”

**Sources:**

- G. K. Vallis, Atmospheric and Oceanic Fluid Dynamics (2017)

### Ertel’s potential vorticity follows compressible air parcels

**Remember:** Dotting absolute vorticity with ∇θ/ρ kills baroclinic torque ∇p × ∇ρ, conserving Ertel's PV along parcels.

*Makes the theorem clean to state or prove.* Rank \#4276. MSC 76U60 (Geophysical flows), 92F05, 85A20. arXiv physics.flu-dyn, physics.ao-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Ertel’s potential vorticity is ωₐ·∇θ/ρ, for absolute vorticity ωₐ, potential temperature θ and density ρ. Absolute vorticity is the curl of velocity plus twice the frame’s angular velocity. Potential temperature is a function of pressure and density that each parcel keeps without heating.

**Problem.** In smooth dry ideal-gas flow with conservative body forces and no friction or heating, Ertel’s potential vorticity stays constant along parcel paths.

**How the definition helps.** Since θ is a function of pressure p and density ρ, ∇θ is perpendicular to ∇p × ∇ρ, the pressure–density source of vorticity. So dotting with ∇θ removes that source. The stretching terms of the vorticity and ∇θ transport equations cancel in the dot product, and dividing by density cancels compression (our own).

**Wikipedia:** [Potential vorticity](https://en.wikipedia.org/wiki/Potential_vorticity). It says: “its gradient is perpendicular to the cross product of ∇p and ∇ρ”

**Sources:**

- [Wayne Schubert and coauthors, English translations of twenty-one of Ertel’s papers on geophysical fluid dynamics (2004).](https://doi.org/10.1127/0941-2948/2004/0013-0527)

### Geostrophic velocity stays constant along rotation axes

**Remember:** Geostrophic balance 2Ω × u = −∇p/ρ has zero curl at constant density, forcing (Ω·∇)u = 0 along the axis.

*Makes the theorem clean to state or prove.* Rank \#6889. MSC 76U05 (General theory of rotating fluids). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A velocity u is in geostrophic balance when the Coriolis force balances the pressure force. In symbols, 2Ω × u = −∇p/ρ at every point, for angular velocity Ω, pressure p and density ρ.

**Problem.** Suppose a smooth divergence-free velocity satisfies geostrophic balance at constant density in a frame with constant nonzero angular velocity. Velocity is constant on each line segment in the fluid parallel to the rotation axis.

**How the definition helps.** At constant density the balance makes Ω × u a gradient, so its curl vanishes (our own). For constant Ω and ∇·u = 0, curl(Ω × u) = −(Ω·∇)u, so (Ω·∇)u = 0 (our own). Hence u does not change along the rotation axis. Applying this to a real flow requires justifying the neglect of inertia and viscosity.

**Wikipedia:** [Taylor–Proudman theorem](https://en.wikipedia.org/wiki/Taylor%E2%80%93Proudman_theorem). It says: “all three components of the velocity vector are uniform along any line parallel to the z-axis.”

**Sources:** none listed.

### Sverdrup balance links wind-stress curl to meridional ocean transport

**Remember:** Integrating linear vorticity vertically equates planetary βV directly to wind-stress curl, predicting ocean gyres.

*Makes the theorem clean to state or prove.* Rank \#8007. MSC 76U60 (Geophysical flows), 86A05. arXiv physics.ao-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Sverdrup balance β V = (1/ρ<sub>0</sub>) (∇ × τ)<sub>z</sub> equates the vertically integrated meridional mass transport V in the open ocean interior directly to the vertical curl of surface wind stress τ.

**Problem.** Away from western boundaries, wind-driven interior ocean gyre circulation is uniquely determined by a single algebraic relation from the surface wind-stress curl, forcing return flow into intense western boundary currents like the Gulf Stream.

**How the definition helps.** Taking the curl of linearized depth-integrated momentum eliminates pressure gradients identically, leaving planetary-vorticity advection βV balanced solely by Ekman-pumping torque from the wind (our own). The hard work is closing the gyre mass budget through frictional Stommel or Munk western boundary layers (our own).

**Wikipedia:** [Sverdrup balance](https://en.wikipedia.org/wiki/Sverdrup_balance). It says: “The Sverdrup balance, or Sverdrup relation, is a theoretical relationship between the wind stress exerted on the surface of the open ocean and the vertically integrated meridional (north-south) transport of ocean water, known as the Sverdrup transport.”

**Sources:**

- H. U. Sverdrup, Wind-driven currents in a baroclinic ocean (1947)

### Inertial-wave frequency depends only on wavevector direction

**Remember:** Coriolis restoration yields ω = ±2Ω·k/\|k\|, making group velocity perpendicular to phase velocity and scale-free.

*Makes the theorem clean to state or prove.* Rank \#8990. MSC 76U05 (General theory of rotating fluids), 35Q35. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Inertial waves are transverse interior oscillations of a rotating homogeneous fluid restored solely by the Coriolis force, with dispersion relation ω = ±2 (Ω · k)/\|k\|.

**Problem.** Inertial-wave frequencies lie in \[−2Ω, 2Ω\] and depend solely on the angle between k and the rotation axis Ω, so group velocity c<sub>g</sub> = ∇<sub>k</sub> ω is strictly orthogonal to phase velocity and reflects anomalously off sloping walls.

**How the definition helps.** Because the dispersion relation ω(k) is homogeneous of degree zero in k, Euler's homogeneous function theorem immediately forces k · ∇<sub>k</sub> ω = 0, making energy propagate along constant-angle cones (our own). The hard work is analyzing wave attractors in bounded containers and singular nonlinear resonances in fast-rotating turbulence (our own).

**Wikipedia:** [Inertial wave](https://en.wikipedia.org/wiki/Inertial_wave). It says: “Unlike surface gravity waves commonly seen at the beach or in the bathtub, inertial waves flow through the interior of the fluid, not at the surface. Because the restoring force for inertial waves is the Coriolis force, their wavelengths and frequencies are related in a peculiar way.”

**Sources:**

- H. P. Greenspan, The Theory of Rotating Fluids (1968)

### Equatorial beta-plane traps Rossby modes in a latitudinal waveguide

**Remember:** Setting f = βy turns meridional shallow-water waves into Hermite modes trapped along the equatorial waveguide.

*Makes the theorem clean to state or prove.* Rank \#10690. MSC 76U65 (Rossby waves), 76U60. arXiv physics.ao-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Equatorial Rossby waves are low-frequency shallow-water planetary waves governed by the equatorial beta-plane approximation f = βy where the Coriolis parameter changes sign across the equator.

**Problem.** Meridional velocity obeys the quantum harmonic oscillator ODE, yielding discrete Hermite-Gaussian trapped Rossby modes with westward phase speed c<sub>n</sub> = −c / (2n + 1) that govern El Niño thermocline dynamics.

**How the definition helps.** Substituting f = βy into the linearized shallow-water equations produces a parabolic potential β²y²/c² in the meridional eigenvalue equation, whose exact eigenfunctions are Hermite functions decaying away from the equator (our own). The hard work is coupling these oceanic Rossby and Kelvin waves to atmospheric heating in Matsuno–Gill models (our own).

**Wikipedia:** [Equatorial Rossby wave](https://en.wikipedia.org/wiki/Equatorial_Rossby_wave). It says: “Equatorial Rossby waves, often called planetary waves, are very long, low frequency water waves found near the equator and are derived using the equatorial beta plane approximation.”

**Sources:**

- T. Matsuno, Quasi-geostrophic motions in the equatorial area (1966)

### Chapman–Jouguet tangency fixes a unique sonic detonation speed

**Remember:** Demanding burnt gas exit at local Mach 1 picks the tangent Rayleigh line, fixing detonation speed uniquely.

*Makes the theorem clean to state or prove.* Rank \#3607. MSC 76V05 (Reaction effects in flows), 76L05, 80A25. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Chapman–Jouguet (CJ) condition selects the detonation state where the steady post-reaction gas flow reaches exact local sonic speed (M = 1) in the frame of the leading shock.

**Problem.** An unsupported planar detonation propagates at a unique minimum velocity determined purely by equilibrium thermodynamics and heat release, independent of detailed chemical kinetics.

**How the definition helps.** In the pressure-specific-volume plane, the sonic condition corresponds geometrically to the unique tangency between the Rayleigh mass-flux line and the exothermic Hugoniot curve, eliminating the free wave-speed parameter (our own). The hard work is proving dynamic relaxation to the CJ state and analyzing cellular multi-dimensional detonation instabilities (our own).

**Wikipedia:** [Chapman–Jouguet condition](https://en.wikipedia.org/wiki/Chapman%E2%80%93Jouguet_condition). It says: “It states that the detonation propagates at a velocity at which the reacting gases just reach sonic velocity (in the frame of the leading shock wave) as the reaction ceases.”

**Sources:**

- W. Fickett and W. C. Davis, Detonation: Theory and Experiment (1979)

### Darrieus–Landau jump proves planar premixed flames are unstable

**Remember:** Treating a premixed flame as a constant-speed density jump proves planar perturbations grow at every wavenumber.

*Makes the theorem clean to state or prove.* Rank \#5872. MSC 76V05 (Reaction effects in flows), 76E17. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Darrieus–Landau hydrodynamic flame model treats a premixed flame as an inviscid surface of discontinuity with density ratio σ = ρ<sub>u</sub> / ρ<sub>b</sub> &gt; 1 propagating at fixed normal burning speed S<sub>L</sub>.

**Problem.** A planar premixed flame is unconditionally linearly unstable at all wavenumbers k &gt; 0 whenever thermal expansion lowers burnt-gas density (ρ<sub>b</sub> &lt; ρ<sub>u</sub>), with growth rate proportional to k S<sub>L</sub>.

**How the definition helps.** Matching linearized Euler potentials and vorticity across the density-jump discontinuity produces a quadratic eigenvalue equation whose discriminant always yields one strictly positive real root for ρ<sub>b</sub> &lt; ρ<sub>u</sub> (our own). The hard work is incorporating finite flame thickness via Markstein stretch to cut off short-wavelength growth and derive the Michelson–Sivashinsky equation (our own).

**Wikipedia:** [Darrieus–Landau instability](https://en.wikipedia.org/wiki/Darrieus%E2%80%93Landau_instability). It says: “In simple terms, stability inquires whether a steadily propagating plane sheet with a discontinuous jump in density is stable or not.”

**Sources:**

- L. D. Landau, On the theory of slow combustion (1944)

### Zel’dovich number localizes premixed flames into thin sheets

**Remember:** Large activation number β squeezes Arrhenius chemistry into an O(1/β) sheet, yielding laminar flame speed.

*Makes the theorem clean to state or prove.* Rank \#6909. MSC 76V05 (Reaction effects in flows), 80A25. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Zel'dovich number β = (E<sub>a</sub> / (R T<sub>b</sub>)) (T<sub>b</sub> − T<sub>u</sub>)/T<sub>b</sub> nondimensionalizes the Arrhenius activation energy E<sub>a</sub> using the burnt temperature T<sub>b</sub> and temperature jump across a flame.

**Problem.** In the high-activation-energy limit β → ∞, premixed combustion splits into an inert preheat zone and an exponentially thin O(1/β) reaction sheet, yielding the closed-form Zel'dovich–Frank-Kamenetskii laminar flame speed.

**How the definition helps.** Because the Arrhenius factor exp(−β(1 − θ)) drops exponentially away from the peak temperature θ = 1, reaction is negligible outside a thin boundary layer where convection drops out and the nonlinear ODE integrates in closed form (our own). The hard work is matching inner reaction flux to outer preheat gradients and extending to multi-step chemistry (our own).

**Wikipedia:** [Zeldovich number](https://en.wikipedia.org/wiki/Zeldovich_number). It says: “The Zeldovich number is a dimensionless number which provides a quantitative measure for the activation energy of a chemical reaction which appears in the Arrhenius exponent. Activation energy asymptotics uses this number as the large parameter of expansion.”

**Sources:**

- J. D. Buckmaster and G. S. S. Ludford, Theory of Laminar Flames (1982)

### ZND structure decouples an inert shock from trailing reactions

**Remember:** Splitting detonation into a frozen shock jump plus a 1D exothermic ODE resolves finite-rate wave structure.

*Makes the theorem clean to state or prove.* Rank \#8032. MSC 76V05 (Reaction effects in flows), 76L05. arXiv physics.flu-dyn, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The ZND (Zel'dovich–von Neumann–Döring) model decomposes a one-dimensional detonation into an infinitesimally thin inert shock wave followed by a finite-width exothermic reaction zone ending at the Chapman–Jouguet sonic plane.

**Problem.** Because flow behind the frozen von Neumann pressure spike is subsonic, acoustic waves carry chemical energy release forward to sustain the leading shock while reducing the full reactive Euler PDE to a traveling-wave ODE.

**How the definition helps.** Separating the microscopic shock compression timescale from the slower chemical reaction timescale replaces a stiff PDE by standard Rankine–Hugoniot jump data feeding a 1D ODE along the Rayleigh line (our own). The hard work is analyzing linear hydrodynamic stability of ZND waves, which often pulsate and form transverse cellular triples (our own).

**Wikipedia:** [ZND detonation model](https://en.wikipedia.org/wiki/ZND_detonation_model). It says: “First, an infinitesimally thin shock wave compresses the explosive to a high pressure called the von Neumann spike. At the von Neumann spike point the explosive still remains unreacted. The spike marks the onset of the zone of exothermic chemical reaction, which finishes at the Chapman–Jouguet condition.”

**Sources:**

- J. H. S. Lee, The Detonation Phenomenon (2008)

### Frank-Kamenetskii parameter sets the thermal-explosion threshold

**Remember:** Linearizing the Arrhenius exponent gives Δθ + δ e<sup>θ</sup> = 0, setting a sharp threshold δ<sub>c</sub> for thermal explosion.

*Makes the theorem clean to state or prove.* Rank \#8056. MSC 76V05 (Reaction effects in flows), 35J61, 80A25. arXiv math.AP, physics.chem-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Frank-Kamenetskii parameter δ nondimensionalizes the ratio of exothermic Arrhenius heat generation to conductive wall cooling in the steady Gelfand–Bratu PDE Δθ + δ e<sup>θ</sup> = 0.

**Problem.** A reactive mixture in a vessel with fixed wall temperature admits a steady temperature profile only for δ ≤ δ<sub>c</sub> (e.g., δ<sub>c</sub> = 2 in a 2D disk, 3.32 in a 3D sphere); above δ<sub>c</sub> no steady solution exists and thermal explosion occurs.

**How the definition helps.** Replacing the Arrhenius exponent by its Frank-Kamenetskii linearization e<sup>θ</sup> collapses all reaction kinetics and vessel dimensions into one scalar bifurcation parameter δ (our own). The hard work is characterizing the fold bifurcation and multiplicity of radial solutions in higher dimensions (Joseph–Lundgren) (our own).

**Wikipedia:** [Frank-Kamenetskii theory](https://en.wikipedia.org/wiki/Frank-Kamenetskii_theory). It says: “In combustion, Frank-Kamenetskii theory explains the thermal explosion of a homogeneous mixture of reactants, kept inside a closed vessel with constant temperature walls.”

**Sources:**

- D. A. Frank-Kamenetskii, Diffusion and Heat Transfer in Chemical Kinetics (1969)

### G-equation tracks premixed flame fronts as a level-set PDE

**Remember:** Tracking a flame sheet as the zero level set of G(x, t) turns wrinkling and cusps into a Hamilton–Jacobi PDE.

*Makes the theorem clean to state or prove.* Rank \#9952. MSC 76V05 (Reaction effects in flows), 35F21. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The G-equation ∂<sub>t</sub> G + v · ∇G = s<sub>L</sub> \|∇G\| represents a thin premixed flame front implicitly as a level surface G(x, t) = G<sub>0</sub> advected by velocity v while propagating normal to itself at burning speed s<sub>L</sub>.

**Problem.** Turbulent premixed flame wrinkling, pocket pinch-off, and effective turbulent burning speed reduce to viscosity solutions and homogenization of a single scalar Hamilton–Jacobi equation.

**How the definition helps.** Lifting a moving codimension-one surface to a smooth scalar field G handles self-intersections, cusps, and topological pinch-off automatically without remeshing the front (our own). The hard work is proving homogenization limits for effective turbulent flame speed in chaotic and cellular shear flows (our own).

**Wikipedia:** [G equation](https://en.wikipedia.org/wiki/G_equation). It says: “In Combustion, G equation is a scalar G(x, t) field equation which describes the instantaneous flame position, introduced by Forman A. Williams in 1985 in the study of premixed turbulent combustion.”

**Sources:**

- N. Peters, Turbulent Combustion (2000)

### Markstein number regularizes short-wavelength flame wrinkling

**Remember:** Scaling stretch sensitivity by flame thickness δ<sub>L</sub> yields Markstein number ℳ, stabilizing short wrinkles.

*Makes the theorem clean to state or prove.* Rank \#10713. MSC 76V05 (Reaction effects in flows), 76E17. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Markstein number ℳ = ℒ/δ<sub>L</sub> is the dimensionless ratio of the Markstein length ℒ (linear sensitivity of local burning speed to flame stretch or curvature) to the laminar flame thickness δ<sub>L</sub>.

**Problem.** Including Markstein curvature damping S<sub>T</sub> = S<sub>L</sub> − ℒ K adds a stabilizing −k² term to the Darrieus–Landau dispersion relation, selecting a finite cutoff wavenumber and well-posed wrinkled flame cells.

**How the definition helps.** Replacing constant burning speed by its first-order Taylor expansion in dimensionless stretch adds exact parabolic curvature dissipation at O(k² δ<sub>L</sub>) without resolving the full inner flame PDE (our own). The hard work is deriving ℳ explicitly as a function of Lewis number, Zel'dovich number, and thermal expansion ratio (our own).

**Wikipedia:** [Markstein number](https://en.wikipedia.org/wiki/Markstein_number). It says: “In combustion engineering and explosion studies, the Markstein number or Michelson–Markstein number characterizes the effect of local heat release of a propagating flame on variations in the surface topology along the flame, associated with local flame front curvature and flow straining of the flame.”

**Sources:**

- G. H. Markstein, Nonsteady Flame Propagation (1964)

### Flame stretch unifies curvature and flow strain on burning fronts

**Remember:** Defining fractional area rate K = (1/A) dA/dt merges flow strain and curvature into one local flame driver.

*Makes the theorem clean to state or prove.* Rank \#11429. MSC 76V05 (Reaction effects in flows), 80A25. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Flame stretch K = (1/A) dA/dt is the fractional rate of change of an infinitesimal material flame-surface area element moving with the front, equal to tangential flow strain plus propagation-weighted curvature.

**Problem.** Local flame-speed shifts, flame-tip opening, and aerodynamic extinction in strained or curved premixed flows depend to first order on a single kinematic scalar K rather than separate geometry and velocity tensors.

**How the definition helps.** Applying surface transport kinematics to a moving interface splits (1/A) dA/dt identically into tangential velocity divergence plus normal speed times mean curvature, compressing geometry and strain into one invariant (our own). The hard work is evaluating the exact response sensitivity coefficient from inner flame structure (our own).

**Wikipedia:** [Flame stretch](https://en.wikipedia.org/wiki/Flame_stretch). It says: “So, the definition required a more general formulation and its precise definition is given as the ratio of rate of change of flame surface area to the area itself K = (1/A)(dA/dt).”

**Sources:**

- M. Matalon, Intrinsic flame instabilities in premixed and nonpremixed combustion (2007)

### Mixture fraction turns reacting streams into a passive scalar

**Remember:** Combining fuel and oxidizer mass fractions cancels reaction terms, locating thin flames on level set Z = Z<sub>st</sub>.

*True by definition.* Rank \#13318. MSC 76V05 (Reaction effects in flows). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In non-premixed combustion of a fuel stream and an oxidizer stream with equal diffusivities, the mixture fraction Z ∈ \[0, 1\] is the normalized linear combination of species mass fractions whose chemical reaction terms cancel identically.

**Problem.** The mixture fraction satisfies a source-free advection-diffusion PDE, decoupling turbulent mixing from nonlinear Arrhenius kinetics and pinning the fast-chemistry diffusion flame sheet to the exact stoichiometric surface Z(x, t) = Z<sub>st</sub>.

**How the definition helps.** Stoichiometric conservation of elements ensures that reaction consumes fuel and oxidizer in a fixed mass ratio, so their Shvab–Zeldovich linear combination has zero reaction source (our own). Solving one passive scalar PDE then determines temperature and species everywhere in the fast-chemistry limit (our own).

**Wikipedia:** [Mixture fraction](https://en.wikipedia.org/wiki/Mixture_fraction). It says: “The mixture-fraction variable is commonly used as a replacement for the physical coordinate normal to the flame surface, in nonpremixed combustion.”

**Sources:**

- N. Peters, Turbulent Combustion (2000).

### Woltjer’s theorem minimizes magnetic energy at fixed helicity

**Remember:** Minimizing ∫ B²/2 at fixed magnetic helicity ∫ A·B yields Euler–Lagrange equation ∇ × B = αB with constant α.

*Makes the theorem clean to state or prove.* Rank \#3633. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 49S05. arXiv physics.plasm-ph, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A linear force-free (Beltrami or Taylor) magnetic field satisfies ∇ × B = α B with spatially uniform multiplier α, arising as the stationary point of magnetic energy under fixed global magnetic helicity.

**Problem.** In a closed perfectly conducting domain, Woltjer's theorem proves that constant-α force-free fields minimize total magnetic energy among all divergence-free fields sharing the same magnetic helicity.

**How the definition helps.** Introducing a single Lagrange multiplier α for the helicity constraint H = ∫ A · B dV turns the first variation of ∫ B²/2 dV directly into the linear curl-eigenvalue equation ∇ × B = α B (our own). The hard work is justifying selective decay of energy relative to helicity in weakly resistive turbulent relaxation (Taylor's conjecture) (our own).

**Wikipedia:** [Woltjer's theorem](https://en.wikipedia.org/wiki/Woltjer%27s_theorem). It says: “In plasma physics, Woltjer's theorem states that force-free magnetic fields in a closed system with constant force-free parameter α represent the state with lowest magnetic energy in the system and that the magnetic helicity is invariant under this condition.”

**Sources:**

- L. Woltjer, A theorem on force-free magnetic fields (1958)

### Lundquist number governs resistive magnetic reconnection rates

**Remember:** Comparing resistive diffusion to Alfvén transit in S = L v<sub>A</sub>/η fixes Sweet–Parker reconnection as S<sup>−1/2</sup>.

*Makes the theorem clean to state or prove.* Rank \#5897. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 85A30. arXiv physics.plasm-ph, astro-ph.SR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Lundquist number S = L v<sub>A</sub> / η is the dimensionless ratio of the resistive magnetic-diffusion timescale L²/η to the Alfvén-wave crossing timescale L/v<sub>A</sub>.

**Problem.** In steady resistive MHD current sheets, mass and flux conservation fix the Sweet–Parker reconnection inflow rate as v<sub>in</sub> / v<sub>A</sub> = S<sup>−1/2</sup>, and sheets with S &gt; 10⁴ shatter via the fast plasmoid instability.

**How the definition helps.** Replacing arbitrary flow speed in the magnetic Reynolds number by the intrinsic Alfvén outflow speed v<sub>A</sub> makes current-sheet thickness δ/L = S<sup>−1/2</sup> drop directly out of steady flux balance (our own). The hard work is explaining fast astrophysical reconnection at S &gt; 10¹² via plasmoid chains and Hall/kinetic physics (our own).

**Wikipedia:** [Lundquist number](https://en.wikipedia.org/wiki/Lundquist_number). It says: “In plasma physics, the Lundquist number (denoted by S) is a dimensionless ratio which compares the timescale of an Alfvén wave crossing to the timescale of resistive diffusion.”

**Sources:**

- E. Priest and T. Forbes, Magnetic Reconnection: MHD Theory and Applications (2000)

### Magnetosonic normal modes classify compressible MHD waves

**Remember:** Linearizing compressible MHD separates Alfvén modes from in-phase fast and anti-phase slow compressive waves.

*Makes the theorem clean to state or prove.* Rank \#5917. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76N15. arXiv physics.plasm-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Fast and slow magnetosonic waves are the two anisotropic compressive linear eigenmodes of ideal compressible MHD, characterized by gas-pressure and magnetic-pressure fluctuations oscillating in phase (fast) or out of phase (slow).

**Problem.** Every small-amplitude disturbance in compressible ideal MHD decomposes cleanly into three nondispersive wave families satisfying c<sub>slow</sub> ≤ c<sub>Alfv</sub>én ≤ c<sub>fast</sub> at every propagation angle θ to B<sub>0</sub>.

**How the definition helps.** Factoring the 7×7 linearized MHD dispersion polynomial separates the transverse shear Alfvén root immediately from a biquadratic for the fast and slow compressive speeds, yielding the Friedrichs wave diagram (our own). The hard work is classifying non-strictly hyperbolic degeneracies along θ = 0 and π/2 where MHD compound shocks arise (our own).

**Wikipedia:** [Magnetosonic wave](https://en.wikipedia.org/wiki/Magnetosonic_wave). It says: “There are two types of magnetosonic waves, fast magnetosonic waves and slow magnetosonic waves, which—together with Alfvén waves—are the normal modes of ideal magnetohydrodynamics. The fast and slow modes are distinguished by magnetic and gas pressure oscillations that are either in-phase or anti-phase, respectively.”

**Sources:**

- J. P. Goedbloed and S. Poedts, Principles of Magnetohydrodynamics (2004)

### Magnetorotational instability destabilizes Keplerian disks

**Remember:** Magnetic tethering swaps Rayleigh’s d(r²Ω)²/dr &lt; 0 rule for dΩ²/dr &lt; 0, destabilizing Keplerian disks.

*Makes the theorem clean to state or prove.* Rank \#5934. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76E25, 85A30. arXiv astro-ph.HE, physics.flu-dyn. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The magnetorotational instability (MRI) is a linear MHD instability of differentially rotating conducting fluids threaded by a weak magnetic field whenever angular velocity Ω decreases outward (dΩ²/dr &lt; 0).

**Problem.** Although Keplerian accretion disks are hydrodynamically stable by Rayleigh's angular-momentum criterion, adding an arbitrarily weak axial magnetic field destabilizes them with maximum growth rate (3/4)Ω, driving astrophysical accretion turbulence.

**How the definition helps.** Magnetic tension transfers angular momentum from an inward-displaced ring to an outward-displaced ring like a spring, turning stabilizing epicyclic restoring forces into runaway separation whenever dΩ/dr &lt; 0 (our own). The hard work is determining nonlinear turbulent saturation and angular-momentum transport stress α in 3D simulations (our own).

**Wikipedia:** [Magnetorotational instability](https://en.wikipedia.org/wiki/Magnetorotational_instability). It says: “In particular, if the angular velocity of rotation Ω decreases with radial distance R, the motion is unstable.”

**Sources:**

- S. A. Balbus and J. F. Hawley, A powerful local shear instability in weakly magnetized disks (1991)

### Elsässer variables decouple MHD into opposing Alfvén waves

**Remember:** Setting z<sup>±</sup> = u ± B/√(μ₀ρ) makes ideal MHD symmetric in z⁺ and z⁻, so pure z⁺ or z⁻ waves travel undistorted.

*True by definition.* Rank \#10730. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 85A30. arXiv physics.flu-dyn, physics.plasm-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In incompressible magnetohydrodynamics with density ρ, the Elsässer variables are z<sup>±</sup> = u ± b, where b = B/√(μ₀ ρ) is the magnetic field written in Alfvén-velocity units.

**Problem.** In Elsässer variables, ideal incompressible MHD becomes ∂<sub>t</sub> z<sup>±</sup> + (z<sup>∓·∇</sup>)z<sup>±</sup> = −∇Π, showing that any unidirectional wave packet (z⁺ = 0 or z⁻ = 0) of arbitrary amplitude is an exact nonlinear solution traveling undistorted at the Alfvén speed.

**How the definition helps.** Adding and subtracting the momentum and induction equations pairs advection (u·∇) with magnetic tension (b·∇) so z⁺ is advected solely by z⁻ and vice versa (our own). Setting either z⁺ or z⁻ to a constant background kills all nonlinear interaction identically (our own).

**Wikipedia:** [Magnetohydrodynamic turbulence](https://en.wikipedia.org/wiki/Magnetohydrodynamic_turbulence). It says: “The above equations in terms of Elsässer variables (z± = u ± b) are”

**Sources:**

- W. M. Elsasser, The Hydromagnetic Equations, Phys. Rev. 79 (1950), 183.

### Taylor cone angle balances electrostatic stress against tension

**Remember:** Equating Coulomb stress to conical Laplace curvature fixes the unique 49.3° equilibrium angle of charged drops.

*Makes the theorem clean to state or prove.* Rank \#10749. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics), 76B45. arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Taylor cone is the static conical equilibrium of a conducting liquid meniscus under an electric field where outward electrostatic Maxwell pressure exactly balances inward Young–Laplace surface tension at every radius.

**Problem.** Requiring the harmonic electric potential to scale as r<sup>1/2</sup> P<sub>1/2</sub>(cos θ) so electric stress matches the 1/r conical curvature selects a unique semi-vertical equilibrium half-angle of 49.3°, above which electrified jets erupt.

**How the definition helps.** Matching the 1/r radial dependence of conical mean curvature forces the Legendre degree to ν = 1/2, so the zero of P<sub>1/2</sub>(cos θ) fixes the cone angle algebraically independent of liquid properties (our own). The hard work is solving the unsteady leaky-dielectric cone-jet transition and droplet charge scaling above threshold (our own).

**Wikipedia:** [Taylor cone](https://en.wikipedia.org/wiki/Taylor_cone). It says: “A Taylor cone refers to the cone observed in electrospinning, electrospraying and hydrodynamic spray processes from which a jet of charged particles emanates above a threshold voltage.”

**Sources:**

- G. I. Taylor, Disintegration of water drops in an electric field (1964)

### Tangential fields make magnetic helicity gauge independent

**Remember:** Setting B·n = 0 kills the boundary term in ∫ ∇χ·B, making magnetic helicity ∫ A·B independent of gauge A.

*Rules out counterexamples.* Rank \#12721. MSC 76W05 (Magnetohydrodynamics and electrohydrodynamics). arXiv physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The magnetic helicity of a field B on a region is ∫A·B over the region, where A is any vector potential with curl A = B. The field is tangent to the boundary when B·n = 0 there, for the unit normal n.

**Problem.** On a smooth bounded simply connected region, the magnetic helicity of a field tangent to the boundary does not depend on the choice of vector potential.

**How the definition helps.** On a simply connected region two potentials differ by a gradient ∇χ (our own). Since div B = 0, ∫∇χ·B equals the boundary integral of χ B·n, which tangency makes zero (our own). For a unit vertical field in a box, adding the gradient of height changes helicity by the volume.

**Wikipedia:** [Magnetic helicity](https://en.wikipedia.org/wiki/Magnetic_helicity). It says: “Since the magnetic vector potential is not gauge invariant, the magnetic helicity is also not gauge invariant in general.”

**Sources:**

- [Lodewijk Woltjer, A Theorem on Force-Free Magnetic Fields (1958).](https://doi.org/10.1073/pnas.44.6.489)

### Landau contour continuation proves collisionless plasma damping

**Remember:** Deforming the Vlasov Laplace contour below the resonant pole v = ω/k proves plasma waves decay without collisions.

*Makes the theorem clean to state or prove.* Rank \#1926. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 35Q83, 82D10. arXiv physics.plasm-ph, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Landau damping is the collisionless exponential attenuation of electrostatic plasma waves via resonant energy exchange with particles moving near the wave phase velocity v = ω/k.

**Problem.** Solving the linearized Vlasov–Poisson initial-value problem by Laplace transform yields an exact damping rate proportional to −(∂f<sub>0</sub>/∂v)\|<sub>v=ω/k</sub>, proving stability and decay for monotonically decreasing velocity distributions without viscosity or collisions.

**How the definition helps.** Replacing ambiguous Fourier modes by a causal Laplace transform forces analytic continuation of the singular dispersion integral around v = ω/k, picking up a half-residue proportional to ∂f<sub>0</sub>/∂v (our own). The hard work is proving nonlinear Landau damping for the full Vlasov–Poisson PDE via phase-mixing in Gevrey spaces (Mouhot–Villani) (our own).

**Wikipedia:** [Landau damping](https://en.wikipedia.org/wiki/Landau_damping). It says: “In physics, Landau damping is a mechanism by which oscillations in a charged medium (typically a plasma) are damped by non-collisional interactions with said medium.”

**Sources:**

- L. D. Landau, On the vibrations of the electronic plasma (1946)
- C. Mouhot and C. Villani, On Landau damping (2011)

### Vlasov phase-space transport closes collisionless plasma kinetics

**Remember:** Advecting f(x, v, t) along Lorentz characteristics conserves phase volume and generates plasma fluid moments.

*Makes the theorem clean to state or prove.* Rank \#2943. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 35Q83, 82C40. arXiv math.AP, physics.plasm-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Vlasov equation ∂<sub>t</sub> f + v · ∇<sub>x</sub> f + (q/m)(E + v × B) · ∇<sub>v</sub> f = 0 expresses conservation of the single-particle phase-space distribution f(x, v, t) under self-consistent collective electromagnetic fields.

**Problem.** Coupled with Maxwell's or Poisson's equations, the Vlasov system conserves total energy, momentum, and every Casimir functional ∫ Φ(f) dx dv, while velocity moments systematically generate two-fluid and MHD plasma equations.

**How the definition helps.** Lifting collective Coulomb interactions from N-body trajectories into a smooth Liouville transport PDE on 6D phase space turns kinetic equilibria into functions of constants of motion and yields fluid hierarchies by integrating in v (our own). The hard work is proving global classical well-posedness of Vlasov–Poisson and Vlasov–Maxwell and closing the infinite moment hierarchy (our own).

**Wikipedia:** [Vlasov equation](https://en.wikipedia.org/wiki/Vlasov_equation). It says: “In plasma physics, the Vlasov equation is a differential equation describing the time evolution of the distribution function of a collisionless plasma consisting of charged particles with long-range interactions, such as Coulomb interactions.”

**Sources:**

- N. A. Krall and A. W. Trivelpiece, Principles of Plasma Physics (1973)

### Magnetic-moment invariance gives the mirror loss-cone trap

**Remember:** Conserving magnetic moment μ = m v\_⊥²/(2B) turns rising field strength into a mirror trapping sin²θ ≥ B<sub>0</sub>/B<sub>max</sub>.

*Makes the theorem clean to state or prove.* Rank \#5967. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 70H11. arXiv physics.plasm-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The first adiabatic invariant μ = m v\_⊥² / (2B) is the magnetic moment of a gyrating plasma particle, conserved to all asymptotic orders in slowly varying magnetic fields.

**Problem.** Combining conservation of kinetic energy E and magnetic moment μ immediately proves that a converging magnetic mirror reflects every particle whose midplane pitch angle satisfies sin²θ<sub>0</sub> &gt; B<sub>0</sub> / B<sub>max</sub>, defining the escape loss cone.

**How the definition helps.** Because v\_⊥² = (2μ/m) B grows linearly with field strength B while v\_∥² + v\_⊥² stays constant, parallel speed v\_∥² = (2/m)(E − μ B) vanishes cleanly at the turning point B = E/μ (our own). The hard work is suppressing flute interchange and loss-cone micro-instabilities via minimum-B magnetic wells (our own).

**Wikipedia:** [Magnetic mirror](https://en.wikipedia.org/wiki/Magnetic_mirror). It says: “Particles approaching the ends experience an increasing force that eventually causes them to reverse direction and return to the confinement area. This mirror effect will occur only for particles within a limited range of velocities and angles of approach, while those outside the limits will escape.”

**Sources:**

- R. F. Post, The magnetic mirror approach to fusion (1987)

### Safety factor q &gt; 1 enforces Kruskal–Shafranov kink stability

**Remember:** Counting toroidal-to-poloidal field windings in q(r) reduces helical external-kink stability in tokamaks to q &gt; 1.

*Makes the theorem clean to state or prove.* Rank \#6934. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 76W05, 76E25. arXiv physics.plasm-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The safety factor q(r) on a toroidal magnetic flux surface is the winding ratio measuring how many toroidal revolutions a helical field line completes per single poloidal revolution.

**Problem.** By the Kruskal–Shafranov limit, a current-carrying toroidal plasma column is stable against the dangerous m = 1 external kink mode whenever the edge safety factor satisfies q(a) &gt; 1.

**How the definition helps.** Because an unstable helical perturbation must fit an integer wavelength around the periodic torus while aligning with the field lines (k · B = 0) to avoid stabilizing magnetic bending, demanding q &gt; 1 pushes the resonant wavelength longer than the torus circumference (our own). The hard work is resolving internal tearing modes and rational-surface magnetic islands (our own).

**Wikipedia:** [Safety factor (plasma physics)](https://en.wikipedia.org/wiki/Safety_factor_%28plasma_physics%29). It says: “The concept was first developed by Martin David Kruskal and Vitaly Shafranov, who noticed that the plasma in pinch effect reactors would be stable if q was larger than 1. Macroscopically, this implies that the wavelength of the potential instability is longer than the reactor. This condition is known as the Kruskal–Shafranov limit.”

**Sources:**

- J. Wesson, Tokamaks (2011)

### Debye sheath stability forces supersonic Bohm ion entry

**Remember:** Monotone shielding across a wall Debye sheath forces ions to enter at or above ion sound speed √(k<sub>B</sub> T<sub>e</sub>/m<sub>i</sub>).

*Makes the theorem clean to state or prove.* Rank \#8081. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 35Q83. arXiv physics.plasm-ph, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Debye sheath is a thin, positively charged boundary layer of thickness several Debye lengths λ<sub>D</sub> that shields a negatively biased wall from the quasi-neutral plasma bulk.

**Problem.** By the Bohm sheath criterion, a non-oscillatory monotone sheath potential exists only if ions enter the sheath edge with velocity at least the ion acoustic speed u<sub>0</sub> ≥ √(k<sub>B</sub> T<sub>e</sub> / m<sub>i</sub>).

**How the definition helps.** Integrating Poisson's equation with Boltzmann electrons and energy-conserving cold ions produces a Sagdeev effective potential whose curvature at the sheath edge is negative precisely when u<sub>0</sub> ≥ c<sub>s</sub> (our own). The hard work is matching the sheath to a quasi-neutral presheath that accelerates ions to sonic speed and proving stability of kinetic sheaths (our own).

**Wikipedia:** [Debye sheath](https://en.wikipedia.org/wiki/Debye_sheath). It says: “The Debye sheath (also electrostatic sheath) is a layer in a plasma which has a greater density of positive ions, and hence an overall excess positive charge, that balances an opposite negative charge on the surface of a material with which it is in contact.”

**Sources:**

- K.-U. Riemann, The Bohm criterion and sheath formation (1991)

### Ambipolar electric field locks electron and ion diffusion rates

**Remember:** Equating electron and ion fluxes fixes an internal electric field locking both species to one diffusivity D<sub>a</sub>.

*Makes the theorem clean to state or prove.* Rank \#11448. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 76R50. arXiv physics.plasm-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Ambipolar diffusion is the coupled transport of electrons and positive ions in a quasi-neutral plasma constrained by a self-consistent charge-separation electric field so both species diffuse at equal flux.

**Problem.** Eliminating the ambipolar electric field reduces coupled two-species drift-diffusion to a single scalar diffusion equation with effective diffusivity D<sub>a</sub> ≈ D<sub>i</sub> (1 + T<sub>e</sub>/T<sub>i</sub>), doubling ion loss rates when T<sub>e</sub> = T<sub>i</sub>.

**How the definition helps.** Enforcing equal particle fluxes Γ<sub>e</sub> = Γ<sub>i</sub> solves algebraically for the internal electric field E, which substitutes back into either species flux to cancel mobility ratios into one scalar D<sub>a</sub> (our own). The hard work is generalizing ambipolarity across magnetic fields where anisotropic cross-field transport breaks simple flux equality (our own).

**Wikipedia:** [Ambipolar diffusion](https://en.wikipedia.org/wiki/Ambipolar_diffusion). It says: “Ambipolar diffusion is diffusion of positive and negative particles with opposite electrical charge (such as electrons and positive ions) due to their interaction via an electric field.”

**Sources:**

- M. A. Lieberman and A. J. Lichtenberg, Principles of Plasma Discharges and Materials Processing (2005)

### Poloidal flux collapses axisymmetric plasma equilibria to one PDE

**Remember:** Writing axisymmetric B via poloidal flux ψ(r, z) enforces ∇·B = 0 and reduces J × B = ∇p to one scalar PDE.

*True by definition.* Rank \#12842. MSC 76X05 (Ionized gas flow in electromagnetic fields; plasmic flow), 76W05. arXiv physics.plasm-ph, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In cylindrical coordinates (r, θ, z), the poloidal magnetic flux function ψ(r, z) represents an axisymmetric divergence-free magnetic field as B = (1/r)∇ψ × ê\_θ + (F/r)ê\_θ.

**Problem.** In ideal axisymmetric MHD equilibrium J × B = ∇p, pressure p and toroidal function F = r B\_θ depend only on ψ, reducing the entire 3D vector equilibrium system to the single scalar 2D elliptic Grad–Shafranov PDE.

**How the definition helps.** Because B·∇ψ = 0 identically, pressure balance B·∇p = 0 forces p = p(ψ), and J·∇ψ = 0 forces F = F(ψ) (our own). Projecting J × B = ∇p along ∇ψ then leaves a single scalar elliptic operator Δ\*ψ = −μ₀ r² p′(ψ) − F F′(ψ) (our own).

**Wikipedia:** [Grad–Shafranov equation](https://en.wikipedia.org/wiki/Grad%E2%80%93Shafranov_equation). It says: “This equation is a two-dimensional, nonlinear, elliptic partial differential equation obtained from the reduction of the ideal MHD equations to two dimensions, often for the case of toroidal axisymmetry”

**Sources:**

- H. Grad and H. Rubin, Hydromagnetic Equilibria and Force-Free Fields (1958).

### TOV hydrostatic ODE governs static relativistic fluid stars

**Remember:** Static spherical symmetry collapses Einstein–Euler PDEs into the TOV pressure ODE, capping neutron-star mass.

*Makes the theorem clean to state or prove.* Rank \#2967. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 83C55. arXiv gr-qc, astro-ph.HE. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Tolman–Oppenheimer–Volkoff (TOV) equation is the nonlinear first-order radial ODE governing hydrostatic pressure balance P(r) inside a static, spherically symmetric general-relativistic perfect fluid.

**Problem.** Supplemented by a barotropic equation of state P(ρ), the TOV equation uniquely determines relativistic star structure and reveals that pressure itself gravitates, imposing a finite maximum mass beyond which gravitational collapse is inevitable.

**How the definition helps.** Spherical static metric ansatz reduces the ten Einstein field equations plus ∇\_μ T<sup>μν</sup> = 0 to two coupled radial ODEs for enclosed mass m(r) and pressure P(r), recovering Newtonian hydrostatics cleanly as c → ∞ (our own). The hard work is analyzing dynamic radial stability and matching nuclear equations of state for realistic neutron stars (our own).

**Wikipedia:** [Tolman–Oppenheimer–Volkoff equation](https://en.wikipedia.org/wiki/Tolman%E2%80%93Oppenheimer%E2%80%93Volkoff_equation). It says: “When supplemented with an equation of state, F(ρ, P) = 0, which relates density to pressure, the Tolman–Oppenheimer–Volkoff equation completely determines the structure of a spherically symmetric body of isotropic material in equilibrium.”

**Sources:**

- J. R. Oppenheimer and G. M. Volkoff, On massive neutron cores (1939)

### Gross–Pitaevskii mean field reduces bosons to one nonlinear PDE

**Remember:** Replacing N-boson scattering by a contact pseudopotential collapses condensate flow to one cubic Schrödinger PDE.

*Makes the theorem clean to state or prove.* Rank \#3656. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 35Q55, 81V73. arXiv cond-mat.quant-gas, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Gross–Pitaevskii equation iℏ ∂<sub>t</sub> ψ = (−(ℏ²/2m)∇² + V + g \|ψ\|²) ψ is the mean-field Hartree–Fock nonlinear Schrödinger equation for a dilute Bose–Einstein condensate with contact coupling g = 4πℏ² a<sub>s</sub> / m.

**Problem.** Macroscopic condensate ground states, healing-length vortex cores ξ = ℏ/√(2mgn), dark solitons, and sound waves reduce to minimizing and evolving one 3D scalar complex field instead of an N-body wavefunction.

**How the definition helps.** Factorizing the N-body state into a product of identical orbitals ψ and replacing short-range forces by a delta pseudopotential turns the N-body variational energy directly into the cubic GPE functional (our own). The hard work is rigorously proving convergence from the true N-boson Schrödinger dynamics in the Gross–Pitaevskii scaling limit (Lieb–Seiringer–Yngvason) (our own).

**Wikipedia:** [Gross–Pitaevskii equation](https://en.wikipedia.org/wiki/Gross%E2%80%93Pitaevskii_equation). It says: “The Gross–Pitaevskii equation (GPE, named after Eugene P. Gross and Lev Petrovich Pitaevskii) describes the ground state of a quantum system of identical bosons using the Hartree–Fock approximation and the pseudopotential interaction model.”

**Sources:**

- L. Pitaevskii and S. Stringari, Bose–Einstein Condensation and Superfluidity (2016)

### Bogoliubov mixing diagonalizes weakly interacting superfluid modes

**Remember:** Linearly mixing opposite-momentum boson operators diagonalizes the quadratic Hamiltonian into acoustic phonons.

*Makes the theorem clean to state or prove.* Rank \#5988. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 81V73. arXiv cond-mat.quant-gas, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Bogoliubov transformation is a canonical linear isomorphism mixing creation and annihilation operators of opposite momenta (a<sub>k</sub>, a<sub>−k</sub>†) into quasiparticle operators while preserving commutation relations.

**Problem.** Diagonalizing a weakly interacting Bose gas Hamiltonian via Bogoliubov's transformation yields the dispersion ε(k) = √((ℏ²k²/2m)(ℏ²k²/2m + 2gn)), which is linear (phonon-like) as k → 0 and immediately satisfies Landau's nonzero critical-velocity criterion for superfluidity.

**How the definition helps.** Because the condensed macro-occupation makes the fluctuation Hamiltonian quadratic with anomalous pair terms a<sub>k</sub> a<sub>−k</sub>, a single hyperbolic rotation in canonical coordinates removes off-diagonal pairing algebraically (our own). The hard work is justifying Bogoliubov's c-number condensate replacement rigorously in the thermodynamic and GP limits (our own).

**Wikipedia:** [Bogoliubov transformation](https://en.wikipedia.org/wiki/Bogoliubov_transformation). It says: “The Bogoliubov transformation is an isomorphism of either the canonical commutation relation algebra or canonical anticommutation relation algebra. The Bogoliubov transformation is often used to diagonalize Hamiltonians, which yields the stationary solutions of the corresponding Schrödinger equation.”

**Sources:**

- N. N. Bogoliubov, On the theory of superfluidity (1947)

### Second sound turns superfluid heat transport into a wave PDE

**Remember:** Out-of-phase normal and superfluid motion makes temperature obey a wave equation instead of heat diffusion.

*Makes the theorem clean to state or prove.* Rank \#8104. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 82D50. arXiv cond-mat.quant-gas, physics.flu-dyn. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Second sound is a propagating wave mode of temperature and entropy in a superfluid in which the normal and superfluid components oscillate strictly out of phase at nearly constant total mass density.

**Problem.** Whereas heat diffuses parabolically in classical fluids, linearized two-fluid hydrodynamics predicts undamped hyperbolic thermal waves with speed c<sub>2</sub> = √((ρ<sub>s</sub>/ρ<sub>n</sub>)(T s² / c<sub>v</sub>)).

**How the definition helps.** Setting total mass flux ρ<sub>s</sub> v<sub>s</sub> + ρ<sub>n</sub> v<sub>n</sub> = 0 decouples the entropy-temperature oscillation from pressure-density first sound, leaving a closed second-order wave equation for ΔT (our own). The hard work is measuring c<sub>2</sub> near the lambda transition to extract superfluid density scaling and nonlinear thermal shocks (our own).

**Wikipedia:** [Second sound](https://en.wikipedia.org/wiki/Second_sound). It says: “In condensed matter physics, second sound is a quantum mechanical phenomenon in which heat transfer occurs by wave-like motion, rather than by the more usual mechanism of diffusion. It is known as "second sound" because the wave motion of entropy and temperature is similar to the propagation of pressure waves in air (sound).”

**Sources:**

- I. M. Khalatnikov, An Introduction to the Theory of Superfluidity (1965)

### Causal relaxation fixes superluminal relativistic heat diffusion

**Remember:** Promoting heat flux to a relaxing variable restores hyperbolic subluminal signal speeds in relativistic fluids.

*Rules out counterexamples.* Rank \#8123. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 80A19, 35L60. arXiv gr-qc, physics.flu-dyn. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Causal relativistic heat conduction (Cattaneo–Israel–Stewart extended thermodynamics) promotes heat flux and viscous stresses from instantaneous gradients to independent dynamical variables obeying finite-relaxation-time hyperbolic equations.

**Problem.** Whereas relativistic Fourier–Eckart first-order dissipative fluids suffer infinite signal speeds and generic unphysical instabilities, second-order causal relaxation models are symmetric hyperbolic with subluminal characteristic speeds and linear stability.

**How the definition helps.** Adding a finite relaxation term τ ∂<sub>t</sub> q to the constitutive law changes the PDE principal symbol from parabolic to damped-wave hyperbolic, capping signal speed inside the light cone (our own). The hard work is proving full nonlinear local well-posedness and entropy production positivity in curved spacetimes (our own).

**Wikipedia:** [Relativistic heat conduction](https://en.wikipedia.org/wiki/Relativistic_heat_conduction). It says: “In special (and general) relativity, the usual heat equation for non-relativistic heat conduction must be modified, as it leads to faster-than-light signal propagation. Any reasonable relativistic model for heat conduction must also be stable, in the sense that differences in temperature propagate both slower than light and are damped over time.”

**Sources:**

- W. Israel and J. M. Stewart, Transient relativistic thermodynamics and kinetic theory (1979)

### Stress–energy divergence unifies relativistic Euler conservation

**Remember:** Packing energy, pressure, and four-velocity into T<sup>μν</sup> = (e+p)u<sup>μ</sup> u<sup>ν</sup> + p g<sup>μν</sup> encodes Euler in ∇\_μ T<sup>μν</sup> = 0.

*True by definition.* Rank \#9974. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics). arXiv gr-qc, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The stress–energy tensor of a relativistic perfect fluid with rest-frame energy density e, isotropic pressure p, and unit four-velocity u<sup>μ</sup> (c = 1) is T<sup>μν</sup> = (e + p)u<sup>μ</sup> u<sup>ν</sup> + p g<sup>μν</sup>.

**Problem.** The single covariant divergence law ∇\_μ T<sup>μν</sup> = 0 simultaneously encodes relativistic energy conservation (along u\_ν) and the relativistic Euler momentum equations (orthogonal to u\_ν), reducing to classical Euler flow for v ≪ c and p ≪ ρc².

**How the definition helps.** Lorentz covariance determines T<sup>μν</sup> uniquely from the rest-frame diagonal diag(e, p, p, p) (our own). Projecting ∇\_μ T<sup>μν</sup> = 0 parallel and perpendicular to u<sup>ν</sup> splits out energy balance and fluid acceleration in two lines without breaking frame invariance (our own).

**Wikipedia:** [Relativistic Euler equations](https://en.wikipedia.org/wiki/Relativistic_Euler_equations). It says: “The equations of motion are contained in the continuity equation of the stress–energy tensor Tμν”

**Sources:**

- L. Rezzolla and O. Zanotti, Relativistic Hydrodynamics (2013).

### Superfluid phase quantizes circulation around quantum vortices

**Remember:** Defining superfluid speed u = (ℏ/m)∇φ from wavefunction phase φ quantizes vortex circulation in steps of h/m.

*True by definition.* Rank \#12366. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 76A25. arXiv cond-mat.quant-gas, physics.flu-dyn. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In a superfluid described by a single-valued macroscopic wavefunction Ψ = √ρ e<sup>iφ</sup>, the superfluid velocity is defined as u = (ℏ/m)∇φ away from nodal vortex cores where ρ = 0.

**Problem.** Because Ψ must return to its exact value around any closed loop avoiding the core, superfluid flow is locally irrotational and its circulation ∮ u·dl is quantized to integer multiples n(h/m) (Onsager–Feynman quantization).

**How the definition helps.** Single-valuedness of e<sup>iφ</sup> permits the phase φ to wind only by 2πn around a loop enclosing a nodal line (our own). Integrating u = (ℏ/m)∇φ around the loop immediately gives (ℏ/m)(2πn) = n h/m without solving any PDE (our own).

**Wikipedia:** [Quantum vortex](https://en.wikipedia.org/wiki/Quantum_vortex). It says: “Onsager reasoned that quantisation of vorticity is a direct consequence of the existence of a superfluid order parameter as a spatially continuous wavefunction.”

**Sources:**

- L. Onsager, Statistical Hydrodynamics (1949).

### Madelung polar variables rewrite Schrödinger flow as Euler PDEs

**Remember:** Writing ψ = √ρ e<sup>iS/ℏ</sup> splits Schrödinger's equation into continuity and Euler flow with Bohm pressure.

*True by definition.* Rank \#13156. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics). arXiv quant-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Madelung transformation writes a spinless wavefunction in polar form ψ = √ρ e<sup>iS/ℏ</sup>, defining probability fluid density ρ = \|ψ\|², velocity u = ∇S/m, and quantum potential Q = −(ℏ²/2m)(Δ√ρ)/√ρ.

**Problem.** Wherever ρ &gt; 0, the linear Schrödinger equation is equivalent to the compressible continuity equation ∂<sub>t</sub> ρ + ∇·(ρu) = 0 coupled with an irrotational Euler momentum equation driven by external potential V plus quantum potential Q.

**How the definition helps.** Substituting ψ = √ρ e<sup>iS/ℏ</sup> and separating imaginary and real parts immediately yields mass conservation and a Hamilton–Jacobi equation whose gradient is Euler's momentum law (our own). Global equivalence still requires phase quantization around nodes where ρ = 0 (our own).

**Wikipedia:** [Madelung equations](https://en.wikipedia.org/wiki/Madelung_equations). It says: “the Madelung equations, or the equations of quantum hydrodynamics, are Erwin Madelung's alternative formulation of the Schrödinger equation for a spinless non-relativistic particle, written in terms of hydrodynamical variables”

**Sources:**

- E. Madelung, Quantentheorie in hydrodynamischer Form, Z. Phys. 40 (1927), 322–326.

### Squirmer slip modes classify ciliated Stokes microswimmers

**Remember:** Legendre surface-slip modes fix Stokes swimming speed from B<sub>1</sub> and pusher/puller flow from β = B<sub>2</sub>/B<sub>1</sub>.

*Makes the theorem clean to state or prove.* Rank \#9010. MSC 76Z10 (Biopropulsion in water and in air), 76D07. arXiv physics.flu-dyn, cond-mat.soft. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Lighthill–Blake squirmer models a ciliated or phoretic spherical microswimmer in Stokes flow by prescribing an axisymmetric tangential slip velocity expanded in associated Legendre modes B<sub>n</sub> on its surface.

**Problem.** In creeping flow, a force-free squirmer swims at exact speed U = (2/3) B<sub>1</sub> independent of all higher modes, while the ratio β = B<sub>2</sub>/B<sub>1</sub> determines its leading 1/r² stresslet far field, separating pushers (β &lt; 0) from pullers (β &gt; 0) and predicting collective alignment and wall attraction.

**How the definition helps.** Orthogonality of Legendre modes in the axisymmetric Stokes streamfunction solution decouples the net-force-free translation mode B<sub>1</sub> completely from the force-dipole stresslet mode B<sub>2</sub> (our own). The hard work is computing pair scattering, boundary hydrodynamic trapping, and active-suspension collective instabilities at finite concentration (our own).

**Wikipedia:** [Squirmer](https://en.wikipedia.org/wiki/Squirmer). It says: “The squirmer is a model for a spherical microswimmer swimming in Stokes flow. Blake used the squirmer model to describe the flow generated by a carpet of beating short filaments called cilia on the surface of Paramecium.”

**Sources:**

- J. R. Blake, A spherical envelope approach to ciliary propulsion (1971)

### Geodesics on volume-preserving maps yield Euler pressure

**Remember:** Stationary kinetic action on SDiff makes acceleration orthogonal to solenoidal fields, so it equals −∇p.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6300. MSC 76A02 (Foundations of fluid mechanics), 58D05. arXiv physics.flu-dyn. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A parcel map is a volume-preserving diffeomorphism, a smooth map with smooth inverse, that sends each fluid parcel to its current position. A geodesic of parcel maps is a path of them whose action is stationary under variations with fixed endpoints. The action is the time integral of the kinetic energy ½∫\|parcel speed\|².

**Problem.** On a compact space with a smooth metric and no boundary, the velocity of a smooth geodesic of parcel maps satisfies the incompressible Euler equations.

**How the definition helps.** Stationarity means the parcel acceleration is perpendicular to every allowed variation, that is, to every divergence-free field (our own). By the Helmholtz–Hodge decomposition, the fields perpendicular to all divergence-free fields are gradients (our own). So acceleration equals −∇p for some p, which is the incompressible Euler equation.

**nLab:** [diffeomorphism group](https://ncatlab.org/nlab/show/diffeomorphism+group). It says: “one considers groups of diffeomorphisms which are automorphism preserving that extra structure.”

**Sources:**

- [Vladimir Arnold, Sur la géométrie différentielle des groupes de Lie de dimension infinie et ses applications à l’hydrodynamique des fluides parfaits (1966).](https://doi.org/10.5802/aif.233)

### Striated regularity keeps vortex patch boundaries smooth

**Remember:** Transported tangent Hölder derivatives stay bounded via log-Lipschitz bounds, keeping C<sup>1+γ</sup> patches smooth.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13306. MSC 76B47 (Vortex flows for incompressible inviscid fluids), 35Q31, 76B03. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A vortex patch is a planar Euler flow whose vorticity is the indicator function of a bounded domain D(t). Take a Hölder vector field X tangent to the boundary of D(t). The patch has striated regularity if the derivative of the vorticity along X is a Hölder distribution of negative order.

**Problem.** Suppose the initial boundary of a vortex patch is C¹ with a γ-Hölder derivative, 0 &lt; γ &lt; 1. Then the boundary of D(t) keeps this regularity for all time, with bounds that grow at most double-exponentially in time.

**How the definition helps.** The flow carries the definition: a tangent field pushed by the flow stays tangent, and the vorticity's derivative along it is transported (our own). Chemin bounds max\|∇u\| by max\|ω\| times a logarithm of the striated norm, so Gronwall's inequality closes with a double exponential (our own). Bounded vorticity alone gives only a log-Lipschitz velocity, which cannot guarantee that the boundary stays C¹ (our own).

**Paper or page:** [The global regularity of vortex patches revisited](https://arxiv.org/abs/2110.00561). It says: “Let Γ a Jordan curve of class C¹⁺ᵞ in the plane and τ(x)=(τ₁(x),τ₂(x)), x∈Γ, a tangent vector to Γ at x with τ ∈ Cᵞ(Γ,ℝ²). Then there exists g(x)=(g₁(x),g₂(x))∈ Cᵞ(ℝ²,ℝ²) such that g=τ on Γ”

**Sources:**

- [Jean-Yves Chemin, Persistance de structures géométriques dans les fluides incompressibles bidimensionnels, Annales scientifiques de l'École normale supérieure 26 (1993), 517–542](https://doi.org/10.24033/asens.1679)

### Triple-deck scaling cures separation singularities via interactive pressure

**Remember:** Splitting separation into Re<sup>−5/8</sup>, Re<sup>−1/2</sup>, and Re<sup>−3/8</sup> decks couples wall displacement back to outer pressure.

*Rules out counterexamples.* Rank \#7251. MSC 76D09 (Viscous-inviscid interaction), 76D10. arXiv physics.flu-dyn, math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Triple-deck theory is a matched asymptotic structure over streamwise length Re<sup>−3/8</sup> consisting of a viscous nonlinear lower deck (thickness Re<sup>−5/8</sup>), an inviscid rotational main deck (Re<sup>−1/2</sup>), and an irrotational upper deck (Re<sup>−3/8</sup>).

**Problem.** By allowing boundary-layer displacement to induce its own self-consistent pressure gradient in the upper deck, triple-deck theory eliminates the Goldstein singularity and describes laminar trailing edges, separation, and lower-branch Tollmien–Schlichting waves.

**How the definition helps.** Stratifying the interaction into three matched vertical scales isolates nonlinearity solely in the thin lower deck while the upper deck supplies a linear Hilbert-transform pressure–displacement law (our own). Solving the resulting coupled interactive boundary-layer PDE requires simultaneous relaxation rather than downstream marching (our own).

**Wikipedia:** [Triple deck theory](https://en.wikipedia.org/wiki/Triple_deck_theory). It says: “Triple deck theory is a theory that describes a three-layered boundary-layer structure when sufficiently large disturbances are present in the boundary layer. This theory is able to successfully explain the phenomenon of boundary layer separation.”

**Sources:**

- K. Stewartson, On the flow near the trailing edge of a flat plate II, Mathematika (1969).

### Invariant ergodic measures turn time-averaged viscous flow into statistics

**Remember:** Defining statistical solutions as invariant phase-space measures equates long-time flow averages to ensemble averages.

*Makes the theorem clean to state or prove.* Rank \#9328. MSC 76D06 (Statistical solutions of Navier-Stokes and related equations), 37A30. arXiv math.AP, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An ergodic invariant measure for a dissipative fluid flow is a probability measure on phase space preserved by the solution semigroup whose only invariant subsets have measure zero or one.

**Problem.** By Birkhoff's ergodic theorem, long-time averages of velocity, energy dissipation, and stress along almost every trajectory converge to fixed ensemble expectations against the invariant measure.

**How the definition helps.** Shifting from individual chaotic trajectories to probability measures on function space replaces sensitive initial-value dependence with linear Liouville/Hopf evolution on measures (our own). Constructing unique ergodic invariant measures for randomly forced 2D Navier–Stokes requires subtle Malliavin calculus and asymptotic coupling (our own).

**Wikipedia:** [Ergodic theory](https://en.wikipedia.org/wiki/Ergodic_theory). It says: “In this context, "statistical properties" refers to properties which are expressed through the behavior of time averages of various functions along trajectories of dynamical systems.”

**Sources:**

- C. Foias, O. Manley, R. Rosa, and R. Temam, Navier–Stokes Equations and Turbulence (2001).

### Multifractal singularity spectra capture anomalous turbulent intermittency

**Remember:** Assigning fractal dimension D(h) to local Hölder exponent h yields nonlinear structure exponents ζ<sub>p</sub> = inf<sub>h</sub>(ph + 3 − D(h)).

*Makes the theorem clean to state or prove.* Rank \#6327. MSC 76F05 (Isotropic turbulence; homogeneous turbulence), 28A80. arXiv physics.flu-dyn, nlin.CD. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Parisi–Frisch multifractal model assigns a continuous spectrum of local velocity Hölder exponents h (\|δu<sub>r</sub>\| \~ r<sup>h</sup>) supported on nested fractal sets of Hausdorff dimension D(h) rather than Kolmogorov's single exponent h = 1/3.

**Problem.** Saddle-point integration immediately gives the concave anomalous scaling exponents ζ<sub>p</sub> = inf<sub>h</sub> \[ph + 3 − D(h)\] for p-th order structure functions, explaining why measured high-order turbulence moments depart sharply from Kolmogorov's linear p/3 law.

**How the definition helps.** Taking the Legendre transform of the codimension 3 − D(h) turns spatially intermittent dissipation bursts into an exact convex-duality formula for all structure-function exponents ζ<sub>p</sub> at once (our own). Deriving the exact singularity spectrum D(h) from first-principles Navier–Stokes dynamics remains completely open (our own).

**Wikipedia:** [Multifractal system](https://en.wikipedia.org/wiki/Multifractal_system). It says: “A multifractal system is a generalization of a fractal system in which a single exponent (the fractal dimension) is not enough to describe its dynamics; instead, a continuous spectrum of exponents (the so-called singularity spectrum) is needed.”

**Sources:**

- G. Parisi and U. Frisch, On the singularity structure of fully developed turbulence, in Turbulence and Predictability (1985).

### Renormalization group tracks scale-invariant fixed points of turbulent flow

**Remember:** Integrating out high-k velocity shells renormalizes viscosity into an infrared fixed point recovering Kolmogorov scaling.

*Makes the theorem clean to state or prove.* Rank \#6341. MSC 76F30 (Renormalization and other field-theoretical methods for turbulence), 82B28. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The renormalization group (RG) in turbulence systematically coarse-grains stochastically forced Navier–Stokes equations by integrating out thin high-wavenumber shells and rescaling lengths, times, and effective viscosity.

**Problem.** At the infrared RG fixed point of Yakhot–Orszag and Forster–Nelson–Stephen dynamic RG, renormalized viscosity scales as ν(k) \~ ε<sup>1/3</sup> k<sup>−4/3</sup>, recovering the k<sup>−5/3</sup> spectrum and analytical constants for RNG k–ε closures without empirical fitting.

**How the definition helps.** Coarse-graining shell-by-shell converts scale invariance into an ODE for running coupling constants whose fixed points directly determine anomalous scaling exponents and eddy-viscosity coefficients (our own). Controlling the ε-expansion at physical 3D forcing (where the expansion parameter is not small) remains the fundamental limitation of perturbative turbulence RG (our own).

**Wikipedia:** [Renormalization group](https://en.wikipedia.org/wiki/Renormalization_group). It says: “The renormalization group is related to scale invariance and conformal invariance, symmetries in which a system exhibits self-similarity; in some cases, the parameters of the model can be assigned to special values, known as a "fixed point".”

**Sources:**

- V. Yakhot and S. A. Orszag, Renormalization group analysis of turbulence, J. Sci. Comput. (1986).

### Directed percolation universality governs the onset of pipe turbulence

**Remember:** Treating laminar flow as an absorbing state maps splitting and decaying turbulent puffs onto directed percolation exponents.

*Makes the theorem clean to state or prove.* Rank \#8413. MSC 76F06 (Transition to turbulence), 82B43. arXiv physics.flu-dyn, cond-mat.stat-mech. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Directed percolation (DP) is the canonical nonequilibrium universality class of continuous phase transitions from an active fluctuating phase into a unique absorbing state from which the system cannot escape spontaneously.

**Problem.** Because linearly stable laminar pipe and Couette flows act as absorbing states while localized turbulent puffs split and decay stochastically, sustained turbulence emerges at a sharp critical Reynolds number (Re<sub>c</sub> ≈ 2040 in pipes) obeying exact DP critical exponents.

**How the definition helps.** Identifying the laminar state as an absorbing fixed point immediately predicts universal power-law scaling of turbulent fraction, correlation length, and survival time without needing microscopic Navier–Stokes details (our own). Measuring clean asymptotic exponents in 1D pipes and 2D shear layers requires enormous domains and integration times (our own).

**Wikipedia:** [Directed percolation](https://en.wikipedia.org/wiki/Directed_percolation). It says: “More generally, the term directed percolation stands for a universality class of continuous phase transitions which are characterized by the same type of collective behavior on large scales.”

**Sources:**

- K. Avila et al., The onset of turbulence in pipe flow, Science (2011).

### Equilibrium variables preserve steady shallow-water currents

**Remember:** Reconstructing discharge hu and total head keeps discrete steady currents exact across uneven beds.

*Makes the theorem clean to state or prove.* Rank \#13135. MSC 76M12 (Finite volume methods applied to problems in fluid mechanics). arXiv math.NA, physics.flu-dyn. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For one-dimensional shallow water, let h be depth, u velocity, b bed height and g gravity. The equilibrium variables are the discharge hu and the total head b + h + u²/(2g). A scheme that reconstructs them rebuilds point values from these two quantities, not from depth and velocity.

**Problem.** Consider the paper’s frictionless one-dimensional shallow-water methods, which reconstruct the equilibrium variables. If discharge and head are each constant at all the discrete locations, both the cell averages and the point values stay fixed.

**How the definition helps.** A frictionless steady current keeps discharge and head constant, even where depth changes with the bed (our own). Reconstructing constant data returns the same constants, so the scheme adds no spurious variation from the varying bed (our own). The proof still checks that transported momentum and the bed force cancel in both the cell-average and point-value updates.

**Paper or page:** [A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations](https://arxiv.org/abs/2304.07809v4). It says: “If the discrete data are at a steady state”

**Sources:**

- [Rémi Abgrall and Yongle Liu, A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations.](https://arxiv.org/abs/2304.07809v4)

### Relative energy enforces weak-strong uniqueness in gas flow

**Remember:** Adding kinetic difference to the convex tangent gap of internal energy forces weak gas flows to match smooth ones.

*Makes the theorem clean to state or prove.* Rank \#12025. MSC 76N10 (Existence, uniqueness, and regularity theory for compressible fluids and gas dynamics). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The relative energy compares density ρ and velocity u with a comparison pair r, v. It is the integral of ρ\|u − v\|²/2 + H(ρ) − H(r) − H′(r)(ρ − r), with H the internal energy per volume. This adds the kinetic energy of the velocity difference to the gap between H and its tangent line at r.

**Problem.** Take a gas with pressure proportional to a power γ &gt; 1 of density, and a comparison solution with the paper’s regularity and vacuum conditions. Every weak solution that satisfies the energy inequality and has the same initial data has the same density and momentum.

**How the definition helps.** For this gas H is strictly convex, so the tangent gap is zero only when ρ = r (our own). The kinetic term catches velocity errors where density is positive, so zero relative energy means equal density and momentum (our own). The paper’s Theorem 1.4 controls growth near vacuum, so zero initial relative energy stays zero.

**Paper or page:** [Weak-Strong Uniqueness for the Isentropic Euler Equations with Possible Vacuum](https://arxiv.org/abs/2103.16560v1). It says: “ϱ = r and ϱu = rv in \[0, T\] × ℝᴺ.”

**Sources:**

- [Shyam Sundar Ghoshal, Animesh Jana and Emil Wiedemann, Weak-Strong Uniqueness for the Isentropic Euler Equations with Possible Vacuum.](https://arxiv.org/abs/2103.16560v1)

### Alinhac’s good unknown avoids free-surface derivative loss

**Remember:** Subtracting surface-map distortion via G = Df − (∂<sub>z</sub> f)Dη prevents derivative loss in wave estimates.

*True by definition.* Rank \#12037. MSC 76N30 (Waves in compressible fluids). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The good unknown G = Df − (∂zf)Dη corrects the fourth-order tangential derivative Df of a field f in flattened coordinates. It removes the part (∂zf)Dη that comes from differentiating the vertical coordinate map η, where ∂zf is the physical vertical derivative.

**Problem.** Assume the map’s vertical derivative stays above a positive constant. Then ‖Df‖₂² ≤ 2‖G‖₂² + 2‖∂zf‖∞²‖Dη‖₂².

**How the definition helps.** Since Df = G + (∂zf)Dη, the inequality (a + b)² ≤ 2a² + 2b² gives the bound (our own). The substantive estimates control G when the fluid equations differentiate it.

**Paper or page:** [Compressible Gravity-Capillary Water Waves with Vorticity: Local Well-Posedness, Incompressible and Zero-Surface-Tension Limits](https://arxiv.org/abs/2211.03600v5). It says: “be the Alinhac good unknowns associated with the smooth function f”

**Sources:**

- [Chenyun Luo and Junyan Zhang, Compressible Gravity-Capillary Water Waves with Vorticity: Local Well-Posedness, Incompressible and Zero-Surface-Tension Limits.](https://arxiv.org/abs/2211.03600v5)

### Skew-symmetric transport cancels interior energy growth

**Remember:** Writing transport as ∂<sub>x</sub>(AU) + A<sup>T</sup> ∂<sub>x</sub> U turns interior energy production into a pure boundary flux.

*True by definition.* Rank \#12505. MSC 76N06 (Compressible Navier-Stokes equations). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A transport term is in skew-symmetric form when it is written as ∂ₓ(AU) + Aᵀ∂ₓU, for state vector U and coefficient matrix A. The energy is quadratic: half the integral of UᵀU.

**Problem.** Suppose Nordström’s compressible flow equations are in skew-symmetric form and the remaining interior matrix C satisfies Cᵀ = −C. If diffusion dissipates energy and the boundary supplies at most a prescribed energy input, the initial state and external data bound the energy.

**How the definition helps.** A term in skew-symmetric form contributes Uᵀ∂ₓ(AU) + UᵀAᵀ∂ₓU = ∂ₓ(UᵀAU) to the energy rate, a pure derivative (our own). Integration by parts turns it into boundary flux, and C contributes UᵀCU = 0 because Cᵀ = −C (our own). Dissipative diffusion and the boundary condition then bound the energy by the data. The work is finding variables and coefficients that reproduce the original equations.

**Paper or page:** [A Skew-Symmetric Energy Stable Almost Dissipation Free Formulation of the Compressible Navier-Stokes Equations](https://arxiv.org/abs/2401.12038v2). It says: “C + Cᵀ = 0”

**Sources:**

- [Jan Nordström, A Skew-Symmetric Energy Stable Almost Dissipation Free Formulation of the Compressible Navier-Stokes Equations.](https://arxiv.org/abs/2401.12038v2)

### Pair coordinates isolate Boltzmann collision angles

**Remember:** Center velocity and relative speed stay fixed in collisions, so the operator acts on angle θ alone.

*Makes the theorem clean to state or prove.* Rank \#13464. MSC 76P05 (Rarefied gas flows, Boltzmann equation in fluid mechanics). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The pair coordinates of two distinct planar velocities v, w are their average (v + w)/2, their relative speed \|v − w\| and the angle θ of v − w. Exchanging the particles shifts θ by π.

**Problem.** For a smooth positive symmetric pair density, the angular collision operator contributes a nonpositive rate of change to angular Fisher information. This information measures squared angular derivatives of log density, weighted by density and inverse squared relative speed.

**How the definition helps.** A collision keeps the average and the relative speed, so in pair coordinates the collision operator acts on the angle θ alone (our own). The paper’s Lemma 3.3 pairs each angle with an outgoing angle. This turns the rate of change into minus a squared difference of angular derivatives with nonnegative weights.

**Paper or page:** [On the monotonicity of the Fisher information for the Boltzmann equation](https://arxiv.org/abs/2409.01183v1). It says: “where θ is an angular variable and F is π-periodic with respect to θ”

**Sources:**

- [Cyril Imbert, Luis Silvestre and Cédric Villani, On the monotonicity of the Fisher information for the Boltzmann equation.](https://arxiv.org/abs/2409.01183v1)

### Vertical density sorting measures porous-media excess energy

**Remember:** Sorting density heaviest-at-bottom at fixed level-set volumes turns gravitational energy into a Lyapunov bound.

*Makes the theorem clean to state or prove.* Rank \#12938. MSC 76S05 (Flows in porous media; filtration; seepage). arXiv math.AP, physics.flu-dyn. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The sorted density rearranges the fluid vertically, heaviest at the bottom, keeping the volume of each density range. Excess energy is the gravitational energy above that of the sorted state, the lowest energy any volume-preserving transport can reach (our own).

**Problem.** Consider incompressible porous flow near a density that decreases linearly with height, under the hypotheses of Park’s Theorem 1.1. A constant times the excess energy bounds the integrated squared difference from the sorted density, so decay of excess energy gives convergence to it.

**How the definition helps.** Transport preserves the volume of each density range, so the sorted state is one fixed reference for the whole motion. Proposition 2.5 bounds the integrated squared distance to it by a constant times excess energy for these small perturbations. So excess energy decaying to zero forces convergence (our own).

**Paper or page:** [Stability analysis of the incompressible porous media equation and the Stokes transport system via energy structure](https://arxiv.org/abs/2403.14187v2). It says: “the solution ρ(t) converges to the vertical rearrangement of the initial data”

**Sources:**

- [Jaemin Park, Stability analysis of the incompressible porous media equation and the Stokes transport system via energy structure.](https://arxiv.org/abs/2403.14187v2)

### Buchdahl’s bound caps static relativistic fluid compactness at 8/9

**Remember:** Non-increasing density and finite central pressure in the TOV ODE force compactness 2GM/(Rc²) &lt; 8/9 for stars.

*Makes the theorem clean to state or prove.* Rank \#5466. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 83C55, 85A15. arXiv gr-qc, math-ph. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Buchdahl's bound is the universal compactness inequality 2GM / (R c²) &lt; 8/9 satisfied by any static, spherically symmetric isotropic relativistic fluid with non-increasing radial density ρ′(r) ≤ 0 and finite central pressure.

**Problem.** Independent of the microscopic equation of state, no static relativistic fluid sphere can sit arbitrarily close to its Schwarzschild radius 2GM/c² without infinite central pressure and gravitational collapse.

**How the definition helps.** Rewriting the TOV metric variable y = √(1 − 2Gm/(r c²)) exposes a monotonicity inequality for y′/r that is extremal for constant density, where Schwarzschild's exact interior solution blows up at 2GM/(R c²) = 8/9 (our own). The hard work is extending compactness bounds to anisotropic pressures, electric charge, and rotating relativistic fluids (our own).

**Wikipedia:** [Buchdahl's theorem](https://en.wikipedia.org/wiki/Buchdahl%27s_theorem). It says: “In general relativity, Buchdahl's theorem, named after Hans Adolf Buchdahl, makes more precise the notion that there is a maximal sustainable density for ordinary gravitating matter. It gives an inequality between the mass and radius that must be satisfied for static, spherically symmetric matter configurations under certain conditions.”

**Sources:**

- H. A. Buchdahl, General relativistic fluid spheres (1959)

### Acoustic metric turns moving-fluid sound into curved-spacetime waves

**Remember:** Packaging flow u and sound speed c into a Lorentzian metric g<sub>μν</sub> turns sound waves into curved-space scalars.

*Makes the theorem clean to state or prove.* Rank \#8432. MSC 76Y05 (Quantum hydrodynamics and relativistic hydrodynamics), 76Q05, 83C57. arXiv gr-qc, physics.flu-dyn. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Unruh acoustic (sonic) metric is an effective (3+1)-dimensional Lorentzian metric constructed from a barotropic irrotational fluid's velocity u, density ρ, and local sound speed c.

**Problem.** Linearized velocity-potential perturbations in a moving inviscid fluid or Bose–Einstein condensate satisfy the exact massless Klein–Gordon wave equation □<sub>g</sub> φ = 0 on the acoustic metric, creating sonic horizons and analog Hawking phonon radiation.

**How the definition helps.** Rewriting the linearized continuity and Bernoulli PDEs as the covariant d'Alembertian of a single Lorentzian tensor imports geometric-optics causal cones, Killing horizons, and surface-gravity theorems directly from general relativity (our own). The hard work is analyzing dispersive Bogoliubov short-wavelength modifications that resolve the trans-Planckian mode problem near sonic horizons (our own).

**Wikipedia:** [Acoustic metric](https://en.wikipedia.org/wiki/Acoustic_metric). It says: “In acoustics and fluid dynamics, an acoustic metric (also known as a sonic metric) is a metric that describes the signal-carrying properties of a given particulate medium.”

**Sources:**

- W. G. Unruh, Experimental black-hole evaporation? (1981)
