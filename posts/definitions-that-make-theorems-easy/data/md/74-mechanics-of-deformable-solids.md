### Cauchy’s tensor makes traction linear in normal

**Remember:** Cauchy’s stress tensor σ maps every surface normal n linearly to traction t(n) = σn via tetrahedron balance.

*True by definition.* Rank \#681. MSC 74A10 (Stress), 76A02. arXiv physics.class-ph, physics.flu-dyn. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Cauchy stress tensor σ at a point is the unique linear map taking each unit surface normal n to the force per unit area, or traction t(n), acting across a plane with normal n.

**Problem.** In a continuum in force balance with bounded body force and continuous traction, surface traction depends linearly on the normal vector and is given by t(n) = σn for a single 3×3 matrix σ at each point.

**How the definition helps.** Shrinking a small tetrahedron with three coordinate faces and one slanted face makes volume forces vanish faster than surface forces (our own). Force balance then writes traction on the slanted face as the linear combination of coordinate-face tractions weighted by the components of n (our own).

**Wikipedia:** [Cauchy stress tensor](https://en.wikipedia.org/wiki/Cauchy_stress_tensor). It says: “The second order tensor consists of nine components σᵢⱼ and relates a unit-length direction vector e to the traction vector T(e) across a surface perpendicular to e”

**Sources:**

- M. E. Gurtin, An Introduction to Continuum Mechanics (1981)
- A.-L. Cauchy, Recherches sur l'équilibre et le mouvement intérieur des corps solides ou fluides (1823)

### Virtual work unifies balance and boundary loads

**Remember:** Equating internal stress work ∫ σ:ε(v) to external load work for all virtual v unifies PDE and traction BCs.

*True by definition.* Rank \#1008. MSC 74A10 (Stress), 74G65. arXiv physics.class-ph, math.AP. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A virtual displacement v is an arbitrary kinematically admissible displacement field vanishing on fixed supports. A stress field σ satisfies the principle of virtual work if ∫\_Ω σ : ε(v) dV equals the external work of body forces and surface tractions through v for every admissible v.

**Problem.** For smooth symmetric stress fields, the principle of virtual work holds if and only if local equilibrium div σ + b = 0 holds inside the body and σn = t holds on the traction boundary.

**How the definition helps.** Integration by parts transfers the derivative off v onto σ, splitting ∫ σ:ε(v) into an interior term against div σ and a boundary term against σn (our own). Testing against arbitrary interior and boundary variations v forces both local equations to hold simultaneously (our own).

**Wikipedia:** [Virtual work](https://en.wikipedia.org/wiki/Virtual_work). It says: “Historically, virtual work and the associated calculus of variations were formulated to analyze systems of rigid bodies, but they have also been developed for the study of the mechanics of deformable bodies.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. I: Three-Dimensional Elasticity (1988)

### Cauchy’s momentum PDE balances inertia against stress divergence

**Remember:** Applying divergence theorem to traction σn converts integral momentum balance into universal PDE ρ Dv/Dt = div σ + b.

*True by definition.* Rank \#1219. MSC 74A10 (Stress), 74H05. arXiv physics.class-ph, math.AP. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Cauchy momentum equation ρ Dv/Dt = div σ + b expresses local linear momentum balance for any continuum with mass density ρ, spatial velocity v, Cauchy stress σ, and body force density b.

**Problem.** For any continuum obeying Cauchy’s traction law t(n) = σn and mass conservation, global linear momentum balance on every material subbody holds if and only if ρ Dv/Dt = div σ + b pointwise, regardless of constitutive law.

**How the definition helps.** Substituting t = σn into the surface integral ∫<sub>∂Ω</sub> t dA lets the divergence theorem rewrite total contact force as ∫\_Ω div σ dV (our own). Combining with Reynolds transport and localizing to arbitrary subbodies Ω isolates ρ Dv/Dt = div σ + b independently of material behavior (our own).

**Wikipedia:** [Cauchy momentum equation](https://en.wikipedia.org/wiki/Cauchy_momentum_equation). It says: “The Cauchy momentum equation is a vector partial differential equation put forth by Augustin-Louis Cauchy that describes the non-relativistic momentum transport in any continuum.”

**Sources:**

- M. E. Gurtin, An Introduction to Continuum Mechanics (1981)

### Symmetric-skew gradient split isolates energy-free spin

**Remember:** Splitting ∇u = ε + ω into symmetric strain and skew spin drops infinitesimal rigid rotation from linear energy.

*True by definition.* Rank \#4807. MSC 74A05 (Kinematics of deformation), 74B05. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In infinitesimal strain theory, the displacement gradient splits uniquely into symmetric strain ε = ½(∇u + ∇uᵀ) and skew-symmetric infinitesimal rotation ω = ½(∇u − ∇uᵀ).

**Problem.** A smooth displacement field has identically zero linearized strain ε = 0 on a connected body if and only if it is an infinitesimal rigid motion u(x) = a + Wx with constant skew matrix W.

**How the definition helps.** For a symmetric stress σ, contracting σ : ω = 0 identically removes ω from internal work σ : ∇u = σ : ε (our own). If ε = 0 everywhere, mixed-partial equality forces all second derivatives of u to vanish, leaving constant skew W and translation a (our own).

**Wikipedia:** [Infinitesimal strain theory](https://en.wikipedia.org/wiki/Infinitesimal_strain_theory). It says: “In continuum mechanics, the infinitesimal strain theory is a mathematical approach to the description of the deformation of a solid body in which the displacements of the material particles are assumed to be much smaller (indeed, infinitesimally smaller) than any relevant dimension of the body”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Theory of Elasticity (1986)

### Mohr’s circle reads principal stresses and max shear directly

**Remember:** Plotting plane normal stress vs shear at doubled angle 2θ traces a circle giving principal stresses and max shear.

*Makes the theorem clean to state or prove.* Rank \#6583. MSC 74A10 (Stress). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Mohr’s circle plots the normal traction σ<sub>n</sub> and shear traction τ<sub>n</sub> on every plane rotated by angle θ as the circle (σ<sub>n</sub> − σ<sub>m</sub>)² + τ<sub>n</sub>² = R² centered at σ<sub>m</sub> = ½(σ₁ + σ₂) with radius R = ½\|σ₁ − σ₂\|.

**Problem.** Under plane rotation of a symmetric stress tensor, extreme normal stresses occur with zero shear on orthogonal principal planes, and maximum shear equals half the principal stress difference at 45° to them.

**How the definition helps.** Rewriting the tensor rotation formulas in double-angle form σ<sub>n</sub> = σ<sub>m</sub> + R cos 2θ and τ<sub>n</sub> = −R sin 2θ turns plane stress transformation into circle geometry (our own). The horizontal endpoints and vertical apex read off principal stresses, maximum shear, and their 90°/45° angles immediately (our own).

**Wikipedia:** [Mohr's circle](https://en.wikipedia.org/wiki/Mohr%27s_circle). It says: “Mohr's circle is a two-dimensional graphical representation of the transformation law for the Cauchy stress tensor.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Isotropic splitting bounds Poisson’s ratio

**Remember:** Splitting isotropic strain into trace and deviatoric parts requires K &gt; 0 and μ &gt; 0, forcing −1 &lt; ν &lt; ½.

*True by definition.* Rank \#1443. MSC 74B05 (Classical linear elasticity). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a homogeneous isotropic linear elastic solid, Hooke’s law σ = 2με + λ(tr ε)I splits orthogonally into volumetric and shear responses with bulk modulus K = λ + ⅔μ and shear modulus μ, where Poisson’s ratio ν = λ / (2(λ + μ)) measures transverse contraction per axial stretch.

**Problem.** A three-dimensional isotropic linear elastic energy is strictly positive definite on all nonzero symmetric strains if and only if μ &gt; 0 and K &gt; 0, which restricts Poisson’s ratio strictly to −1 &lt; ν &lt; ½.

**How the definition helps.** Writing ε = ⅓(tr ε)I + dev ε makes the cross term vanish, so stored energy is ½K(tr ε)² + μ\|dev ε\|² (our own). Positive definiteness is therefore K &gt; 0 and μ &gt; 0, and rewriting ν = (3K − 2μ)/(6K + 2μ) traps ν strictly between −1 and ½ (our own).

**Wikipedia:** [Lamé parameters](https://en.wikipedia.org/wiki/Lam%C3%A9_parameters), [Poisson's ratio](https://en.wikipedia.org/wiki/Poisson%27s_ratio). It says: “In homogeneous and isotropic materials, these define Hooke's law in 3D, σ = 2με + λ tr(ε)I, where σ is the stress tensor, ε the strain tensor, I the identity matrix, and tr the trace function.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Theory of Elasticity (1986)

### Zener’s three-element solid captures both creep and relaxation

**Remember:** Pairing a Maxwell arm in parallel with an equilibrium spring is the minimal linear solid showing both creep and relaxation.

*True by definition.* Rank \#9287. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The standard linear solid (Zener model) places a Maxwell spring–dashpot arm in parallel with a second elastic spring, obeying σ + τ\_σ σ̇ = E<sub>∞</sub>(ε + τ\_ε ε̇) with retardation time τ\_ε &gt; relaxation time τ\_σ.

**Problem.** Unlike two-element Maxwell (unbounded creep) and Kelvin–Voigt (no stress relaxation) models, the three-element Zener solid is the simplest linear viscoelastic model exhibiting instantaneous elasticity, bounded creep recovery, and stress relaxation to a nonzero equilibrium.

**How the definition helps.** The parallel spring carries nonzero long-time equilibrium load E<sub>∞</sub> ε while the Maxwell arm adds transient stiffness that relaxes exponentially on timescale τ\_σ (our own). Thus step-stress and step-strain ODEs both integrate to bounded decaying exponentials (our own).

**Wikipedia:** [Standard linear solid model](https://en.wikipedia.org/wiki/Standard_linear_solid_model). It says: “These models often prove insufficient, however; the Maxwell model does not describe creep or recovery, and the Kelvin–Voigt model does not describe stress relaxation. SLS is the simplest model that predicts both phenomena.”

**Sources:**

- C. Zener, Elasticity and Anelasticity of Metals (1948)

### Series spring and damper relax stress smoothly

**Remember:** Maxwell puts a spring and damper in series at shared stress, yielding exponential relaxation and steady creep.

*True by definition.* Rank \#12837. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv physics.class-ph, cond-mat.soft. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Maxwell viscoelastic model connects a linear elastic spring of modulus E and a viscous damper of viscosity η in series, so both carry the same stress σ while total strain rate sums their rates: ε̇ = σ̇/E + σ/η.

**Problem.** Under a step strain held constant, stress in a Maxwell material decays exponentially with relaxation time τ = η/E; under constant stress, strain grows linearly forever after an instant elastic jump.

**How the definition helps.** Setting ε̇ = 0 turns the series rate law into the first-order ODE σ̇ + (E/η)σ = 0, giving σ(t) = σ₀ e<sup>(−t/τ)</sup> immediately (our own). Setting σ̇ = 0 gives constant creep rate ε̇ = σ₀/η, cleanly separating short-time elasticity from long-time flow (our own).

**Wikipedia:** [Maxwell model](https://en.wikipedia.org/wiki/Maxwell_model). It says: “In fluid mechanics, a Maxwell model is the simplest model viscoelastic material showing properties of a typical liquid. It shows viscous flow on the long timescale, but additional elastic resistance to fast deformations.”

**Sources:**

- R. M. Christensen, Theory of Viscoelasticity (1982)

### Expansion mismatch bends a bimetallic strip into a circular arc

**Remember:** Bonding two layers of different α₁ ≠ α₂ forces uniform thermal curvature κ ∝ (α₂ − α₁) ΔT / h in Timoshenko’s beam formula.

*True by definition.* Rank \#11175. MSC 74E05 (Inhomogeneity in solid mechanics), 74F05. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A bimetallic strip bonds two elastic layers with distinct thermal expansion coefficients α₁ ≠ α₂ so that displacement continuity across the interface constrains their differential thermal growth.

**Problem.** Heating a free bimetallic strip uniformly by ΔT bends it into an exact circular arc whose curvature κ is directly proportional to the expansion mismatch (α₂ − α₁) ΔT divided by strip thickness h.

**How the definition helps.** Matching axial strain at the bonded interface while setting net axial force and net bending moment to zero yields two linear equations linking axial mismatch force to uniform curvature κ (our own). Solving eliminates internal force immediately to give Timoshenko’s closed-form curvature (our own).

**Wikipedia:** [Bimetallic strip](https://en.wikipedia.org/wiki/Bimetallic_strip). It says: “A bimetallic strip or bimetal strip is a strip that consists of two strips of different metals which expand at different rates as they are heated. The different expansion rates cause the strip to bend one way if heated, and in the opposite direction if cooled below its initial temperature.”

**Sources:**

- S. Timoshenko, Analysis of Bi-Metal Thermostats, J. Opt. Soc. Am. 11 (1925)

### Convex potential energy makes equilibrium unique

**Remember:** Total potential energy Π(u) = ½a(u,u) − ℓ(u) is strictly convex, making elastic equilibrium its unique minimizer.

*True by definition.* Rank \#1023. MSC 74G65 (Energy minimization in equilibrium problems in solid mechanics), 74G30. arXiv physics.class-ph, math.AP. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Total potential energy Π(u) = ½a(u, u) − ℓ(u) subtracts the external dead-load work ℓ(u) from the quadratic elastic strain energy ½a(u, u) over kinematically admissible displacements u.

**Problem.** When the strain energy form a is symmetric and strictly positive definite on admissible displacements, a displacement solves elastic equilibrium if and only if it is the unique global minimizer of Π.

**How the definition helps.** Expanding Π(u + v) − Π(u) = \[a(u, v) − ℓ(v)\] + ½a(v, v) separates the linear equilibrium residual from a strictly positive quadratic term (our own). Thus vanishing first variation gives equilibrium, and ½a(v, v) &gt; 0 for every nonzero v makes the minimizer strictly unique (our own).

**Wikipedia:** [Minimum total potential energy principle](https://en.wikipedia.org/wiki/Minimum_total_potential_energy_principle). It says: “It dictates that at low temperatures a structure or body shall deform or displace to a position that (locally) minimizes the total potential energy”

**Sources:**

- A. E. H. Love, A Treatise on the Mathematical Theory of Elasticity (1927)

### Neutral axis splits bending cleanly by stress sign

**Remember:** Zero net axial force fixes the neutral axis at the centroid, splitting pure bending into tension and compression.

*True by definition.* Rank \#10335. MSC 74G55 (Qualitative behavior of solutions of equilibrium problems in solid mechanics), 74K10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The neutral axis of a bent beam cross section is the locus of points where longitudinal normal strain and stress vanish identically.

**Problem.** In pure elastic bending of a homogeneous symmetric beam with zero axial force, the neutral axis passes through the geometric centroid and divides the section into purely tensile and purely compressive half-planes.

**How the definition helps.** Linear variation of longitudinal stress σ<sub>x</sub> = −Eκ(y − y₀) makes net axial force ∫ σ<sub>x</sub> dA = −Eκ ∫ (y − y₀) dA proportional to the first moment about y₀ (our own). Setting net axial force to zero immediately forces y₀ to be the centroidal height (our own).

**Wikipedia:** [Neutral axis](https://en.wikipedia.org/wiki/Neutral_axis). It says: “The neutral axis is an axis in the cross section of a beam (a member resisting bending) or shaft along which there are no longitudinal stresses or strains.”

**Sources:**

- J. M. Gere and B. J. Goodno, Mechanics of Materials (2012)

### Characteristic waves solve 1D elastic rod dynamics

**Remember:** Characteristic coordinates ξ = x − ct, η = x + ct factor u<sub>tt</sub> − c²u<sub>xx</sub> = 0 into two counter-traveling waves.

*True by definition.* Rank \#1724. MSC 74H05 (Explicit solutions of dynamical problems in solid mechanics), 74J05. arXiv physics.class-ph, math.AP. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** d’Alembert’s formula writes the general solution of the 1D elastic rod or string wave equation u<sub>tt</sub> − c² u<sub>xx</sub> = 0 with initial displacement g(x) and velocity h(x) as ½\[g(x − ct) + g(x + ct)\] + (1/(2c)) ∫<sub>x−ct</sub><sup>x+ct</sup> h(s) ds.

**Problem.** Every 1D linear elastic pulse splits cleanly into rigid right-moving and left-moving waves at speed c = √(E/ρ), depending at (x, t) solely on initial data in \[x − ct, x + ct\].

**How the definition helps.** Changing variables to ξ = x − ct and η = x + ct factors the wave operator directly into −4c² ∂\_ξ ∂\_η u = 0 (our own). Integrating twice gives u = F(x − ct) + G(x + ct), and initial conditions fix F and G by two algebraic equations (our own).

**Wikipedia:** [D'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula). It says: “d'Alembert's formula is the general solution to the one-dimensional wave equation: utt−c2uxx=0,u(x,0)=g(x),ut(x,0)=h(x), for −∞&lt;x&lt;∞,t&gt;0”

**Sources:**

- K. F. Graff, Wave Motion in Elastic Solids (1975)

### Acoustic impedance reduces reflection to algebraic ratios

**Remember:** Defining Z = ρc sets stress proportional to velocity, giving normal reflection R = (Z₂ − Z₁)/(Z₂ + Z₁).

*True by definition.* Rank \#3461. MSC 74J05 (Linear waves in solid mechanics), 74J20, 74M20. arXiv physics.class-ph, physics.flu-dyn. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The specific acoustic impedance Z = ρc of a homogeneous elastic medium is the ratio of wave stress magnitude to particle velocity amplitude in a progressive plane wave.

**Problem.** At normal incidence across a welded interface between media of impedances Z₁ and Z₂, stress reflection and transmission coefficients equal R = (Z₂ − Z₁)/(Z₂ + Z₁) and T = 2Z₂/(Z₂ + Z₁), vanishing reflection iff Z₁ = Z₂.

**How the definition helps.** Because σ = ∓ Z v for right- and left-going waves, continuity of velocity and traction at the interface becomes two linear equations in R and T alone (our own). Eliminating T immediately yields R = (Z₂ − Z₁)/(Z₂ + Z₁) and energy conservation \|R\|² + (Z₁/Z₂)\|T\|² = 1 (our own).

**Wikipedia:** [Acoustic impedance](https://en.wikipedia.org/wiki/Acoustic_impedance). It says: “Acoustic impedance and specific acoustic impedance are measures of the opposition that a system presents to the acoustic flow resulting from an acoustic pressure applied to the system.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Positive bulk modulus forces P-waves to outrun S-waves

**Remember:** Stability K &gt; 0 gives c<sub>P</sub>²/c<sub>S</sub>² = (K + 4μ/3)/μ &gt; 4/3, forcing longitudinal P-waves to arrive first always.

*True by definition.* Rank \#4835. MSC 74J10 (Bulk waves in solid mechanics), 74B05. arXiv physics.geo-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A longitudinal P-wave (compressional body wave) in an isotropic elastic solid propagates irrotationally with wave speed c<sub>P</sub> = √((λ + 2μ)/ρ) = √((K + 4μ/3)/ρ), whereas shear S-waves travel at c<sub>S</sub> = √(μ/ρ).

**Problem.** In every thermodynamically stable isotropic linear elastic solid (K &gt; 0, μ &gt; 0), P-waves strictly outrun S-waves by at least c<sub>P</sub> &gt; √(4/3) c<sub>S</sub> ≈ 1.155 c<sub>S</sub>.

**How the definition helps.** Rewriting the Lamé constant λ + 2μ = K + 4μ/3 splits P-wave stiffness into bulk compression plus four-thirds of shear stiffness (our own). Dividing by μ immediately yields c<sub>P</sub>²/c<sub>S</sub>² = 4/3 + K/μ &gt; 4/3, explaining why seismic P-waves always arrive first (our own).

**Wikipedia:** [P wave](https://en.wikipedia.org/wiki/P_wave). It says: “P waves travel faster than other seismic waves and hence are the first signal from an earthquake to arrive at any affected location or at a seismograph. P waves may be transmitted through gases, liquids, or solids.”

**Sources:**

- K. Aki and P. G. Richards, Quantitative Seismology (2002)

### Second moment of area collapses beam bending

**Remember:** Integrating y² dA over a cross section yields I, collapsing 3D beam bending directly into M = EI w″.

*True by definition.* Rank \#5684. MSC 74K10 (Rods (beams, columns, shafts, arches, rings, etc.)). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The second moment of area I = ∫<sub>A</sub> y² dA integrates squared distance from the neutral bending axis across a beam’s cross section A, giving flexural rigidity EI in Euler–Bernoulli beam theory.

**Problem.** In a linearly elastic beam whose plane cross sections stay plane and normal to the bent centerline, bending moment equals EI times curvature and distributed load q satisfies (EI w″)″ = q.

**How the definition helps.** Linear normal strain ε<sub>x</sub> = −y w″ produces axial stress σ<sub>x</sub> = −E y w″ across the cross section (our own). Integrating the moment arm −y σ<sub>x</sub> over A pulls w″ out, leaving exactly I = ∫<sub>A</sub> y² dA and reducing 3D elasticity to a fourth-order ODE (our own).

**Wikipedia:** [Second moment of area](https://en.wikipedia.org/wiki/Second_moment_of_area), [Euler–Bernoulli beam theory](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory). It says: “In structural engineering, the second moment of area of a beam is an important property used in the calculation of the beam's deflection and the calculation of stress caused by a moment applied to the beam.”

**Sources:**

- S. Timoshenko, Strength of Materials (1930)

### Pin-jointed junctions turn trusses into two-force bars

**Remember:** Idealizing truss junctions as frictionless pins removes end moments, leaving pure axial tension or compression.

*True by definition.* Rank \#8334. MSC 74K30 (Junctions), 74K10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ideal truss is a triangulated assembly of straight bars connected solely at frictionless pin joints (revolutes) with external loads applied exclusively at the nodes.

**Problem.** Every member of an ideal truss is a two-force member carrying purely constant axial tension or compression, so equilibrium of the entire structure reduces to linear nodal force-vector balance.

**How the definition helps.** Zero moment at both frictionless pins forces the resultant end forces on each unloaded bar to be equal, opposite, and collinear along the bar axis (our own). Eliminating bending and shear collapses continuum beams into a purely algebraic graph-statical system (our own).

**Wikipedia:** [Truss](https://en.wikipedia.org/wiki/Truss). It says: “In engineering, a truss is a structure that "consists of two-force members only, where the members are organized so that the assemblage as a whole behaves as a single object".”

**Sources:**

- R. C. Hibbeler, Structural Analysis (2017)

### Mersenne’s scaling fixes taut-string harmonic pitch

**Remember:** Zero bending stiffness gives wave speed √(T/μ), fixing taut-string frequencies at n/(2L) √(T/μ).

*True by definition.* Rank \#8363. MSC 74K05 (Strings), 74H45. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Mersenne’s laws state the dependence of a taut flexible string’s fundamental vibration frequency f₁ = (1/(2L))√(T/μ) on its vibrating length L, tension T, and linear mass density μ.

**Problem.** A uniform ideal string fixed at both ends oscillates with strictly harmonic overtones f<sub>n</sub> = n f₁ scaling inversely with length and as the square root of tension over mass per unit length.

**How the definition helps.** Setting bending rigidity to zero yields the pure wave equation μ u<sub>tt</sub> = T u<sub>xx</sub> with constant wave speed c = √(T/μ) (our own). Fixed ends quantize wavelengths to 2L/n, immediately producing integer-multiple harmonic frequencies (our own).

**Wikipedia:** [Mersenne's laws](https://en.wikipedia.org/wiki/Mersenne%27s_laws). It says: “Mersenne's laws are laws describing the frequency of oscillation of a stretched string or monochord, useful in musical tuning and musical instrument construction.”

**Sources:**

- K. F. Graff, Wave Motion in Elastic Solids (1975)

### Capstan friction multiplies string tension exponentially

**Remember:** Normal pressure T dθ feeds friction μT dθ around a cylinder, giving exponential holding gain T = T₀ e<sup>μθ</sup>.

*True by definition.* Rank \#9313. MSC 74K05 (Strings), 74M10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The capstan equation models a flexible inextensible rope of zero bending stiffness wrapped through total contact angle θ around a rough cylinder with friction coefficient μ.

**Problem.** At the verge of slipping, the loaded tension T<sub>load</sub> supported by a holding tension T<sub>hold</sub> grows exponentially with wrap angle as T<sub>load</sub> = T<sub>hold</sub> e<sup>μθ</sup>, independent of cylinder radius.

**How the definition helps.** Force balance on an infinitesimal arc dθ gives normal force dN = T dθ, so tangential Coulomb friction adds dT = μ dN = μT dθ (our own). Integrating dT/T = μ dθ immediately yields the exponential ratio e<sup>μθ</sup>, showing why a few turns hold massive loads (our own).

**Wikipedia:** [Capstan equation](https://en.wikipedia.org/wiki/Capstan_equation). It says: “The capstan equation or belt friction equation, also known as the Euler–Eytelwein formula describes the tension required to cause slippage of a flexible line (such as a rope, wire rope, or a belt) that is wound around a cylinder and tensioned on its opposite side.”

**Sources:**

- S. S. Antman, Nonlinear Problems of Elasticity (2005)

### Static determinacy counts unknowns against joint balance

**Remember:** Comparing unknown bar forces and reactions against joint equilibrium separates determinate frames from redundant.

*True by definition.* Rank \#10352. MSC 74K30 (Junctions), 74G22. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A structure is statically determinate if global and junction equilibrium equations alone uniquely determine all internal forces and support reactions, and statically indeterminate of degree r when r redundant constraints exceed equilibrium counts.

**Problem.** In a planar pin-jointed truss with m bars, r support reactions, and j joints, m + r &lt; 2j guarantees a collapse mechanism, m + r = 2j is necessary for static determinacy, and m + r &gt; 2j introduces self-stress states requiring elasticity.

**How the definition helps.** By rank-nullity on the linear equilibrium matrix mapping m + r forces to 2j nodal balance equations, excess unknowns create a nullspace of self-equilibrated stresses while excess equations leave inextensional mechanisms (our own). Maxwell’s counting rule thus immediately predicts whether compatibility equations are needed (our own).

**Wikipedia:** [Statically indeterminate](https://en.wikipedia.org/wiki/Statically_indeterminate). It says: “Statically indeterminate is a condition when the equilibrium equations – force and moment equilibrium conditions – are insufficient for determining the internal forces and reactions on that structure.”

**Sources:**

- C. R. Calladine, Buckminster Fuller's 'Tensegrity' structures and Clerk Maxwell's rules for the construction of stiff frames, Int. J. Solids Struct. 14 (1978)

### Membrane equilibrium sets thin pressure-vessel stresses

**Remember:** Neglecting wall bending turns thin pressure vessels statically determinate, fixing hoop stress at pR/t (2× axial).

*True by definition.* Rank \#10371. MSC 74K25 (Shells), 74G05. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Thin-walled membrane shell theory models a pressure vessel of radius R and thickness t ≪ R as carrying only uniform in-plane tensile stresses with zero bending moments.

**Problem.** In a closed cylindrical pressure vessel under internal gauge pressure p, equilibrium alone fixes hoop stress σ\_θ = pR/t and axial stress σ<sub>z</sub> = pR/(2t), while a sphere carries uniform σ = pR/(2t).

**How the definition helps.** Cutting the cylinder along a longitudinal or transverse plane balances pressure area p(2RL) or p(πR²) directly against wall tension 2tL σ\_θ or 2πRt σ<sub>z</sub> (our own). Dropping bending stiffness eliminates constitutive equations entirely, explaining why cylindrical pipes burst longitudinally first (our own).

**Wikipedia:** [Pressure vessel](https://en.wikipedia.org/wiki/Pressure_vessel). It says: “A pressure vessel is a container designed to hold gases or liquids at a pressure substantially different from the ambient pressure.”

**Sources:**

- S. P. Timoshenko and S. Woinowsky-Krieger, Theory of Plates and Shells (1959)

### Zero bending stiffness shapes hanging cables

**Remember:** An ideal string carries only tangential tension T(s), forcing any uniform hanging cable into a cosh catenary.

*True by definition.* Rank \#13286. MSC 74K05 (Strings). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ideal flexible string is a one-dimensional inextensible curve with zero bending and shear rigidity, so its internal force at every arc-length s is a purely tangential tension vector T(s)t(s).

**Problem.** A uniform inextensible flexible cable hanging at rest under uniform gravity between two fixed supports takes the shape of a hyperbolic cosine curve y(x) = a cosh((x − x₀)/a) + c.

**How the definition helps.** Horizontal force balance makes the horizontal tension component H = T cos θ constant along the cable, while vertical balance makes dy/dx = tan θ proportional to arc length s (our own). Differentiating gives y″ = (w/H)√(1 + y′²), whose exact integral is cosh (our own).

**Wikipedia:** [Catenary](https://en.wikipedia.org/wiki/Catenary). It says: “Mathematically, the catenary curve is the graph of the hyperbolic cosine function. A hanging chain will assume a shape of least potential energy which is a catenary.”

**Sources:**

- S. S. Antman, Nonlinear Problems of Elasticity (2005)

### Mohr–Coulomb lines fix shear fracture angles

**Remember:** Linear failure envelope \|τ\| = c + σ<sub>n</sub> tan φ makes Mohr’s circle tangent at the exact failure angle π/4 + φ/2.

*True by definition.* Rank \#12529. MSC 74L10 (Soil and rock mechanics), 74C05, 86A60. arXiv physics.geo-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Mohr–Coulomb failure criterion states that a granular solid, rock, or soil fails on a plane when shear stress magnitude \|τ\| reaches cohesion c plus compressive normal stress σ<sub>n</sub> times tan φ, where φ is the internal friction angle.

**Problem.** Under principal stresses σ₁ ≥ σ₂ ≥ σ₃, Mohr–Coulomb failure occurs along planes inclined at ±(π/4 + φ/2) to the minimum principal stress direction, independent of the intermediate stress σ₂.

**How the definition helps.** All plane tractions (σ<sub>n</sub>, τ) lie on Mohr’s circle spanning \[σ₃, σ₁\], and first tangency with the straight lines \|τ\| = c + σ<sub>n</sub> tan φ occurs at central angle 2θ = π/2 + φ by elementary circle geometry (our own). Dividing by two gives the shear-band angle immediately (our own).

**Wikipedia:** [Mohr–Coulomb theory](https://en.wikipedia.org/wiki/Mohr%E2%80%93Coulomb_theory). It says: “Mohr's circle is used to determine which principal stresses will produce this combination of shear and normal stress, and the angle of the plane in which this will occur.”

**Sources:**

- J. C. Jaeger, N. G. W. Cook, and R. Zimmerman, Fundamentals of Rock Mechanics (2007)

### Vertical principal stress classifies crustal fault regimes

**Remember:** Zero surface shear sets one principal stress vertical, classifying faults as normal, reverse, or strike-slip.

*True by definition.* Rank \#12543. MSC 74L05 (Geophysical solid mechanics), 74L10. arXiv physics.geo-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Anderson's stress regime assumes that near the traction-free Earth surface, the vertical direction is a principal axis of the Cauchy stress tensor, leaving three ordered configurations according to whether the vertical stress is the largest, intermediate, or smallest principal compression.

**Problem.** Combined with Mohr–Coulomb shear failure, Anderson's principal-stress ordering immediately predicts exactly three fault classes—steeply dipping normal faults, shallowly dipping reverse faults, and vertical strike-slip faults—and fixes their conjugate dip angles.

**How the definition helps.** Vanishing tangential traction on a flat free surface forces the vertical unit vector to be an eigenvector of Cauchy stress (our own). Once one principal axis is vertical, the remaining two lie horizontal and Mohr–Coulomb failure planes orient symmetrically about the maximum compression axis (our own).

**Wikipedia:** [Anderson's theory of faulting](https://en.wikipedia.org/wiki/Anderson%27s_theory_of_faulting). It says: “Anderson's theory of faulting, devised by Ernest Masson Anderson in 1905, is a way of classifying geological faults by use of principal stress.”

**Sources:**

- E. M. Anderson, The Dynamics of Faulting and Dyke Formation (1951)

### Coefficient of restitution closes rigid impact and bounds energy loss

**Remember:** Defining e = \|v<sub>sep</sub>\| / \|v<sub>app</sub>\| closes rigid impacts and ensures kinetic energy loss (1 − e²) ≥ 0 on \[0, 1\].

*True by definition.* Rank \#9342. MSC 74M20 (Impact in solid mechanics), 70E55, 70F35. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Newton's coefficient of restitution e ∈ \[0, 1\] is the ratio of post-impact relative normal separation speed to pre-impact relative normal approach speed of two colliding bodies along the contact normal.

**Problem.** Combined with linear momentum conservation in a frictionless central collision of masses m<sub>1</sub> and m<sub>2</sub>, specifying e determines post-impact velocities uniquely and yields exact kinetic energy dissipation ΔT = −½ (m<sub>1</sub> m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>)) (1 − e²) v<sub>app</sub>² ≤ 0.

**How the definition helps.** Momentum conservation supplies one equation for two post-impact velocities, and the linear kinematic closure v<sub>sep</sub> = e v<sub>app</sub> supplies the second without resolving microsecond stress waves (our own). Writing ΔT in center-of-mass coordinates factors out (1 − e²), immediately certifying passivity for 0 ≤ e ≤ 1 (our own).

**Wikipedia:** [Coefficient of restitution](https://en.wikipedia.org/wiki/Coefficient_of_restitution). It says: “Newton's law of restitution states that the relative speed of separation of two surfaces immediately after a collision is directly proportional to the relative speed of approach of the surfaces immediately before the collision”

**Sources:**

- W. J. Stronge, Impact Mechanics (2000)

### Tuned absorber splits resonance and bounds harmonic amplitude

**Remember:** Tuning an auxiliary oscillator to the host natural frequency creates an antiresonance zero capping peak motion.

*Makes the theorem clean to state or prove.* Rank \#12280. MSC 74M05 (Control, switches and devices (\`\`smart materials'') in solid mechanics), 74H45. arXiv physics.class-ph, math.OC. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A tuned mass damper attaches a secondary mass m<sub>2</sub>, spring k<sub>2</sub>, and damper c<sub>2</sub> to a primary structure (m<sub>1</sub>, k<sub>1</sub>) with natural frequency ratio √(k<sub>2</sub>/m<sub>2</sub>) tuned near the primary resonant frequency √(k<sub>1</sub>/m<sub>1</sub>).

**Problem.** In the undamped case, the primary mass displacement vanishes identically at the tuned frequency ω = √(k<sub>2</sub>/m<sub>2</sub>), and with Den Hartog's optimal damping the transfer function passes through two fixed invariant points that minimize peak resonant amplification.

**How the definition helps.** In frequency space, the attached oscillator's impedance enters the numerator of the host transfer function as (k<sub>2</sub> − m<sub>2</sub> ω²), producing an exact zero at the host resonance (our own). Den Hartog's fixed-point trick finds two frequencies independent of c<sub>2</sub> and chooses tuning to level them before picking optimal damping (our own).

**Wikipedia:** [Tuned mass damper](https://en.wikipedia.org/wiki/Tuned_mass_damper). It says: “Its oscillation frequency is tuned to be similar to the resonant frequency of the object it is mounted to, and reduces the object's maximum amplitude while weighing much less than it.”

**Sources:**

- J. P. Den Hartog, Mechanical Vibrations (1956)

### Coulomb’s cone splits contact into stick and slip

**Remember:** Bounding tangential traction by \|σ<sub>T</sub>\| ≤ μ\|σ<sub>N</sub>\| defines a convex friction cone separating stick from sliding.

*True by definition.* Rank \#12555. MSC 74M10 (Friction in solid mechanics), 74A55. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Coulomb’s dry friction law restricts tangential contact traction σ<sub>T</sub> to the friction cone \|σ<sub>T</sub>\| ≤ μ\|σ<sub>N</sub>\|, where σ<sub>N</sub> ≤ 0 is compressive normal traction and μ ≥ 0 is the friction coefficient; slip occurs only on the cone boundary opposite to relative sliding velocity.

**Problem.** Whenever tangential traction lies strictly inside the Coulomb cone, relative surface slip must vanish, and whenever sliding occurs, frictional dissipation −σ<sub>T</sub> · v<sub>T</sub> = μ\|σ<sub>N</sub>\|\|v<sub>T</sub>\| is strictly nonnegative.

**How the definition helps.** The cone inequality fixes the maximum static tangential force directly from normal pressure without tracking microscopic asperities (our own). Placing slip velocity opposite to boundary traction makes the dot product nonnegative by definition (our own).

**Wikipedia:** [Friction](https://en.wikipedia.org/wiki/Friction). It says: “The Coulomb friction F<sub>f</sub> may take any value from zero up to μF<sub>n</sub>, and the direction of the frictional force against a surface is opposite to the motion that surface would experience in the absence of friction.”

**Sources:**

- N. Kikuchi and J. T. Oden, Contact Problems in Elasticity (1988)

### Bravais translation lattices classify all 3D crystal periodicity

**Remember:** Defining crystals as integer spans of primitive vectors classifies all 3D periodic lattices into 14 Bravais types.

*True by definition.* Rank \#2957. MSC 74N05 (Crystals in solids), 74E15. arXiv cond-mat.mtrl-sci, math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Bravais lattice in ℝ³ is the discrete set of points R = n<sub>1</sub> a<sub>1</sub> + n<sub>2</sub> a<sub>2</sub> + n<sub>3</sub> a<sub>3</sub> generated by all integer combinations of three linearly independent primitive translation vectors a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>.

**Problem.** Classifying three-dimensional Bravais lattices by the symmetry groups of their lattice vectors yields exactly 7 crystal systems and 14 distinct Bravais lattice types (and 5 in two dimensions).

**How the definition helps.** Separating the periodic lattice from the atomic motif reduces crystal geometry to discrete subgroups of ℝ³ and their finite point-group stabilizers (our own). The hard work is verifying that centering operations add only body-, face-, and base-centered types without creating new symmetry classes (our own).

**Wikipedia:** [Bravais lattice](https://en.wikipedia.org/wiki/Bravais_lattice). It says: “In geometry and crystallography, a Bravais lattice, named after Auguste Bravais (1850), is an infinite array of discrete points generated by a set of discrete translation operations, where the lattice is exactly the same from each of the discrete lattice points.”

**Sources:**

- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Stress concentration factor targets notch-free fillet shapes

**Remember:** Ratioing peak local stress to nominal stress defines K<sub>t</sub>, reducing notch design to minimizing peak hoop stress.

*True by definition.* Rank \#12291. MSC 74P10 (Optimization of other properties in solid mechanics), 74G05. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The theoretical stress concentration factor K<sub>t</sub> = σ<sub>max</sub> / σ<sub>nom</sub> is the dimensionless ratio of the maximum local elastic stress at a geometric discontinuity (hole, notch, or fillet) to the nominal reference far-field stress.

**Problem.** Minimizing K<sub>t</sub> over all admissible hole shapes in a biaxially loaded infinite plate (principal stresses σ<sub>1</sub>, σ<sub>2</sub> of the same sign) is solved uniquely by an ellipse of aspect ratio a/b = σ<sub>1</sub>/σ<sub>2</sub>, which achieves constant tangential hoop stress σ<sub>1</sub> + σ<sub>2</sub> along its entire boundary.

**How the definition helps.** Normalizing by nominal stress turns strength optimization into a scale-free geometric minimax problem on boundary stress (our own). Making boundary hoop stress uniform removes excess peak curvature everywhere, a principle known as harmonic or equal-strength shape design (our own).

**Wikipedia:** [Stress concentration](https://en.wikipedia.org/wiki/Stress_concentration). It says: “The degree of concentration of a discontinuity under typically tensile loads can be expressed as a non-dimensional stress concentration factor Kt, which is the ratio of the highest stress to the nominal far field stress.”

**Sources:**

- G. P. Cherepanov, Inverse Problems of the Plane Theory of Elasticity, J. Appl. Math. Mech. (1974)

### Energy release rate sets brittle crack onset

**Remember:** Energy release rate G = −∂Π/∂A balances elastic unloading against surface energy G<sub>c</sub>, giving σ<sub>c</sub> ∝ 1/√a.

*True by definition.* Rank \#2479. MSC 74R10 (Brittle fracture). arXiv physics.class-ph, cond-mat.mtrl-sci. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Griffith’s energy release rate G = −∂Π/∂A is the rate of decrease of total potential energy Π per unit new crack surface area A. Brittle fracture propagates when G reaches the material’s critical fracture energy G<sub>c</sub> = 2γ.

**Problem.** A sharp central crack of length 2a in an infinite linear elastic plate under far-field tension σ grows catastrophically once σ exceeds √(E′ G<sub>c</sub> / (π a)), explaining why longer cracks weaken solids as 1/√a.

**How the definition helps.** Comparing global energy release against new surface cost sidesteps infinite stresses at a sharp crack tip completely (our own). Because released elastic energy scales as σ² a²/E′ while surface energy scales as G<sub>c</sub> a, differentiating with respect to a gives σ<sub>c</sub> ∝ 1/√a in one line (our own).

**Wikipedia:** [Energy release rate (fracture mechanics)](https://en.wikipedia.org/wiki/Energy_release_rate_%28fracture_mechanics%29). It says: “Mathematically, the energy release rate is expressed as the decrease in total potential energy per increase in fracture surface area, and is thus expressed in terms of energy per unit area.”

**Sources:**

- A. A. Griffith, The phenomena of rupture and flow in solids, Phil. Trans. R. Soc. A 221 (1921)

### Finite strain ignores rigid rotations

**Remember:** Green–Lagrange strain E = ½(FᵀF − I) squares out rotations so rigid motions vanish identically.

*True by definition.* Rank \#2162. MSC 74A05 (Kinematics of deformation). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Green–Lagrange strain is E = ½(FᵀF − I), where F is the derivative of the deformation map. It measures half the change in squared length: a small material vector dX has squared length dX · (FᵀF)dX after deformation.

**Problem.** Superposing a rigid motion does not change Green–Lagrange strain. In particular, this strain vanishes for a pure rigid motion.

**How the definition helps.** Rigid motions preserve lengths: a rotation R turns F into RF with RᵀR = I, and a translation leaves F unchanged (our own). So FᵀF and the strain do not change, and a pure rigid motion has FᵀF = I and zero strain (our own).

**nLab:** [strain tensor](https://ncatlab.org/nlab/show/strain+tensor). It says: “the corresponding strain tensor expresses the deformation of the body in reaction to these forces.”

**Wikipedia:** [Finite strain theory](https://en.wikipedia.org/wiki/Finite_strain_theory). It says: “Physically, the Cauchy–Green tensor gives us the square of local change in distances due to deformation”

**Sources:** none listed.

### Principal invariants collapse isotropic scalar stress laws

**Remember:** Characteristic coefficients (I₁, I₂, I₃) of σ are rotation-invariant, reducing every isotropic stress law to 3 scalars.

*True by definition.* Rank \#2192. MSC 74A10 (Stress), 74A20. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The principal invariants (I₁, I₂, I₃) of a 3×3 symmetric tensor A are the elementary symmetric polynomials of its eigenvalues—namely tr A, ½((tr A)² − tr A²), and det A—appearing as coefficients of det(A − λI).

**Problem.** A scalar constitutive or yield function f(A) of a symmetric 3×3 tensor is isotropic, meaning f(QAQᵀ) = f(A) for every orthogonal Q, if and only if f factors through the three principal invariants (I₁, I₂, I₃).

**How the definition helps.** Diagonalizing symmetric A by an orthogonal Q shows isotropic f depends only on the unordered eigenvalue triple (λ₁, λ₂, λ₃) (our own). By the fundamental theorem of symmetric polynomials, every symmetric function of three eigenvalues is uniquely a function of (I₁, I₂, I₃) (our own).

**Wikipedia:** [Invariants of tensors](https://en.wikipedia.org/wiki/Invariants_of_tensors). It says: “the principal invariants of the second rank tensor 𝐀 are the coefficients of the characteristic polynomial p(λ)=det⁡(𝐀−λ𝐈), where 𝐈 is the identity operator and λi∈ℂ are the roots of the polynomial p and the eigenvalues of 𝐀. More broadly, any scalar-valued function f(𝐀) is an invariant of 𝐀 if and only if f(𝐐𝐀𝐐T)=f(𝐀) for all orthogonal 𝐐.”

**Sources:**

- G. A. Holzapfel, Nonlinear Solid Mechanics (2000)

### Free energy forces stress to be its derivative

**Remember:** Helmholtz free energy ψ = e − Tη makes the Clausius–Duhem inequality force P = ρ₀ ∂ψ/∂F and η = −∂ψ/∂T.

*True by definition.* Rank \#3670. MSC 74A15 (Thermodynamics in solid mechanics), 74A20, 80A17. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Helmholtz free energy density ψ = e − Tη Legendre-transforms internal energy e with respect to temperature T and entropy η. The Clausius–Duhem inequality requires internal dissipation P : Ḟ − ρ₀(ψ̇ + ηṪ) − (q·∇T)/T ≥ 0 in every admissible process.

**Problem.** For a thermoelastic solid whose free energy depends smoothly on (F, T), satisfying the Clausius–Duhem inequality for arbitrary strain and temperature rates forces P = ρ₀ ∂ψ/∂F and η = −∂ψ/∂T.

**How the definition helps.** Expanding ψ̇ by the chain rule makes the inequality linear in the unconstrained rates Ḟ and Ṫ (our own). Because linear terms of arbitrary sign can violate nonnegativity unless their coefficients vanish, both constitutive laws drop out immediately (our own).

**Wikipedia:** [Clausius–Duhem inequality](https://en.wikipedia.org/wiki/Clausius%E2%80%93Duhem_inequality). It says: “The Clausius–Duhem inequality is a way of expressing the second law of thermodynamics that is used in continuum mechanics. This inequality is particularly useful in determining whether the constitutive relation of a material is thermodynamically allowable.”

**Sources:**

- B. D. Coleman and W. Noll, The thermodynamics of elastic materials with heat conduction and viscosity, Arch. Ration. Mech. Anal. 13 (1963)

### Entropic chain statistics makes rubber stiffness linear in T

**Remember:** Defining polymer free energy from chain-conformation entropy −TS makes rubber shear modulus G = nk<sub>BT</sub> linear in temperature.

*True by definition.* Rank \#5048. MSC 74A25 (Molecular, statistical, and kinetic theories in solid mechanics), 74B20. arXiv cond-mat.soft, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In statistical rubber elasticity, cross-linked polymer chains are modeled as freely jointed random walks whose internal energy is nearly stretch-independent, so Helmholtz free energy ψ = −T S(F) is purely entropic.

**Problem.** An ideal Gaussian polymer network obeys a neo-Hookean stress–strain law with shear modulus G = n k<sub>B</sub> T directly proportional to chain density n and absolute temperature T, so stretched rubber contracts when heated.

**How the definition helps.** Gaussian end-to-end probability P(r) ∝ exp(−β²\|r\|²) makes each chain’s entropy −S/k<sub>B</sub> quadratic in stretched length \|Fr\|² (our own). Summing over isotropically distributed chains gives ψ = ½ n k<sub>B</sub> T (tr(FᵀF) − 3), making stiffness linear in T immediately (our own).

**Wikipedia:** [Rubber elasticity](https://en.wikipedia.org/wiki/Rubber_elasticity). It says: “Rubber's elasticity is produced by molecular processes that occur due to its molecular structure. Rubber's molecules are polymers, or large, chain-like molecules.”

**Sources:**

- L. R. G. Treloar, The Physics of Rubber Elasticity (1975)

### Plane-strain fracture toughness isolates brittle crack resistance

**Remember:** Measuring critical mode-I K<sub>Ic</sub> under thick plane strain minimizes plastic yielding to yield a true material lower bound.

*Rules out counterexamples.* Rank \#5876. MSC 74A45 (Theories of fracture and damage), 74R10. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Plane-strain fracture toughness K<sub>Ic</sub> is the critical opening-mode stress intensity factor at onset of rapid crack propagation in a specimen thick enough to enforce plane-strain constraint at the crack tip.

**Problem.** While apparent fracture toughness varies strongly with plate thickness due to surface shear lips, K<sub>Ic</sub> under plane-strain constraint provides a geometry-independent material constant that conservatively bounds brittle failure for any cracked component.

**How the definition helps.** High triaxial tension under plane strain suppresses deviatoric shear yielding and shrinks the crack-tip plastic zone (our own). Calibrating toughness at this lower plateau strips out thickness dependence so K<sub>I</sub> ≥ K<sub>Ic</sub> cleanly predicts brittle fracture across geometries (our own).

**Wikipedia:** [Fracture toughness](https://en.wikipedia.org/wiki/Fracture_toughness). It says: “Plane strain conditions give the lowest fracture toughness value which is a material property. The critical value of stress intensity factor in mode I loading measured under plane strain conditions is known as the plane strain fracture toughness, denoted KIc.”

**Sources:**

- T. L. Anderson, Fracture Mechanics: Fundamentals and Applications (2005)

### Chemical potential equalizes diffusing species across stressed solids

**Remember:** Defining μ = ∂ψ/∂c makes open-solid diffusion equilibrium enforce uniform μ, coupling solute flow to hydrostatic stress.

*True by definition.* Rank \#6770. MSC 74A65 (Reactive materials), 74F25. arXiv cond-mat.mtrl-sci, physics.chem-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The chemical potential μ<sub>i</sub> = ∂ψ/∂c<sub>i</sub> of a mobile species i in a deformable solid is the partial derivative of free energy density with respect to its concentration c<sub>i</sub> at fixed deformation and temperature.

**Problem.** In a stressed elastic solid open to species exchange, diffusive equilibrium holds if and only if μ<sub>i</sub> is spatially uniform everywhere, which pulls larger solute atoms toward tensile regions (the Gorsky effect).

**How the definition helps.** Varying total free energy ∫ ψ(ε, c) dV under mass-conserving solute redistribution ∫ δc dV = 0 forces the Lagrange multiplier μ = ∂ψ/∂c to be constant across the body (our own). Because partial molar volume couples μ linearly to −Ω tr σ/3, stress gradients drive uphill concentration gradients directly (our own).

**Wikipedia:** [Chemical potential](https://en.wikipedia.org/wiki/Chemical_potential). It says: “In a system in diffusion equilibrium, the chemical potential of any chemical species is uniformly the same everywhere throughout the system.”

**Sources:**

- F. C. Larché and J. W. Cahn, Overview No. 41: The Interactions of Composition and Stress in Crystalline Solids, Acta Metall. 33 (1985)

### Cauchy elasticity restricts stress to current local gradient

**Remember:** Setting σ(x, t) = g(F(x, t)) drops path history and spatial nonlocality, separating Cauchy elasticity from hyperelasticity.

*True by definition.* Rank \#9532. MSC 74A20 (Theory of constitutive functions in solid mechanics), 74B20. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Cauchy-elastic (simple elastic) material defines the Cauchy stress at each material point as a function σ = g(F) solely of the current local deformation gradient F, independent of deformation history, strain rate, or higher spatial gradients.

**Problem.** In a Cauchy-elastic solid, stress is uniquely fixed by the present deformation state, yet work around a closed deformation cycle need not vanish unless g derives from a stored-energy potential.

**How the definition helps.** Dropping history functionals and higher gradients makes the constitutive map a finite-dimensional tensor function g(F) (our own). Because a non-conservative vector field on matrix space can have nonzero curl, Cauchy elasticity strictly contains hyperelasticity while isolating energy conservation cleanly (our own).

**Wikipedia:** [Cauchy elastic material](https://en.wikipedia.org/wiki/Cauchy_elastic_material). It says: “In physics, a Cauchy-elastic material is one in which the stress at each point is determined only by the current state of deformation with respect to an arbitrary reference configuration. A Cauchy-elastic material is also called a simple elastic material.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. I (1988)

### Velocity-weakening friction turns steady drive into stick–slip

**Remember:** A friction drop dμ/dv &lt; 0 injects negative damping into an elastic slider, turning steady pulling into stick–slip cycles.

*True by definition.* Rank \#11306. MSC 74A55 (Theories of friction (tribology)), 74M10. arXiv physics.class-ph, nlin.CD. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Velocity-weakening friction occurs when kinetic friction μ(v) decreases with sliding speed v (or drops sharply below static friction μ<sub>s</sub>), as in the boundary-to-mixed branch of the Stribeck curve.

**Problem.** An elastically driven block sliding under velocity-weakening friction loses linear stability whenever negative frictional damping outweighs structural viscosity, bifurcating into periodic stick–slip oscillations.

**How the definition helps.** Linearizing m ẍ + c ẋ + k(x − v₀ t) = −N μ(ẋ) about steady sliding v₀ produces an effective damping coefficient c<sub>eff</sub> = c + N μ′(v₀) (our own). Whenever μ′(v₀) &lt; −c/N, perturbations grow exponentially until the slider locks and repeats stick–slip bursts (our own).

**Wikipedia:** [Stick–slip phenomenon](https://en.wikipedia.org/wiki/Stick%E2%80%93slip_phenomenon), [Stribeck curve](https://en.wikipedia.org/wiki/Stribeck_curve). It says: “The stick–slip phenomenon, also known as the slip–stick phenomenon or simply stick–slip, is a type of motion exhibited by objects in contact sliding over one another. The motion of these objects is usually not perfectly smooth, but rather irregular, with brief accelerations (slips) interrupted by stops (sticks).”

**Sources:**

- B. N. J. Persson, Sliding Friction: Physical Principles and Applications (2000)

### Archard’s asperity law makes sliding wear linear in load work

**Remember:** Setting real plastic asperity area A<sub>r</sub> = N/H makes adhesive wear volume V = K N L / H linear in normal load and distance.

*True by definition.* Rank \#11707. MSC 74A55 (Theories of friction (tribology)), 74M10. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Archard’s wear equation models dry sliding wear volume as V = K N L / H, proportional to normal load N and sliding distance L and inversely proportional to softer-surface indentation hardness H, via a dimensionless wear probability K.

**Problem.** Because rough surfaces meet only at plastically yielding micro-asperities of total real area A<sub>r</sub> = N/H, wear debris volume is independent of apparent contact area and scales linearly with frictional work.

**How the definition helps.** Modeling each yielding asperity of radius a as bearing load πa² H and detaching a hemisphere of volume ⅔πa³ with probability K per sliding distance 2a makes wear rate per unit distance (K/3) A<sub>r</sub> = K N / (3H) (our own). Real area scaling cancels apparent area completely (our own).

**Wikipedia:** [Archard equation](https://en.wikipedia.org/wiki/Archard_equation). It says: “The Archard wear equation is a simple model used to describe sliding wear and is based on the theory of asperity contact.”

**Sources:**

- J. F. Archard, Contact and Rubbing of Flat Surfaces, J. Appl. Phys. 24 (1953)

### Extent of reaction collapses solid chemistry to one scalar

**Remember:** Pairing stoichiometric progress ξ with affinity A = −∑ ν<sub>i</sub> μ<sub>i</sub> reduces reactive second-law dissipation to A ξ̇ ≥ 0.

*Makes the theorem clean to state or prove.* Rank \#11721. MSC 74A65 (Reactive materials), 74F25. arXiv physics.chem-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** De Donder’s extent of reaction ξ parameterizes mole-number changes of all species in a solid-state chemical reaction via dn<sub>i</sub> = ν<sub>i</sub> dξ with stoichiometric coefficients ν<sub>i</sub>, paired with chemical affinity A = −∑<sub>i</sub> ν<sub>i</sub> μ<sub>i</sub>.

**Problem.** For a reacting solid undergoing a single chemical transformation at fixed strain and temperature, the second law of thermodynamics reduces to the scalar inequality A ξ̇ ≥ 0, with chemical equilibrium precisely at A = 0.

**How the definition helps.** Replacing N species rates dn<sub>i</sub>/dt by one scalar rate ξ̇ collapses ∑ μ<sub>i</sub> dn<sub>i</sub>/dt into −A ξ̇ in the Clausius–Duhem inequality (our own). Thus the reaction direction is fixed immediately by the sign of A, and equilibrium is a single scalar equation (our own).

**Wikipedia:** [Extent of reaction](https://en.wikipedia.org/wiki/Extent_of_reaction). It says: “In physical chemistry and chemical engineering, extent of reaction is a quantity that measures the extent to which the reaction has proceeded.”

**Sources:**

- I. Prigogine and R. Defay, Chemical Thermodynamics (1954)

### Reference density fixes parcel mass

**Remember:** Reference density ρ₀ = ρ det F multiplies density by volume ratio, turning mass conservation into ∂ₜρ₀ = 0.

*True by definition.* Rank \#13106. MSC 74A05 (Kinematics of deformation). arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Label each parcel by its initial position X, with current position x(t, X). The reference density is mass per unit reference volume: the current density times the volume ratio det Dx(t, X).

**Problem.** In a smooth motion that conserves mass and has an invertible, orientation-preserving deformation map, the reference density stays fixed in time. Conversely, a reference density fixed in time gives mass conservation for every material subregion.

**How the definition helps.** By change of variables, the mass of a material region is the integral of reference density over its fixed reference region (our own). So mass is conserved on every material region exactly when reference density is constant in time, using continuity for the pointwise step (our own).

**Paper or page:** [Separable motions for self-gravitating hyperelastic matter](https://arxiv.org/abs/2506.02278v1). It says: “ρ(t, x(t, X)) det Dx(t, X) = ρ̄”

**Sources:**

- [J. Jang and T. M. Leslie, Separable motions for self-gravitating hyperelastic matter (2025).](https://doi.org/10.3934/cam.2025032)

### Central bond forces cancel torque

**Remember:** Central bond forces act equal and opposite along each deformed bond line, canceling total torque automatically.

*Rules out counterexamples.* Rank \#13507. MSC 74A70 (Peridynamics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a bond model of a solid, pairs of material points form bonds, and each bond carries a force on each of its two ends. The bond forces are central if the two end forces are equal and opposite and act along the line joining the deformed ends.

**Problem.** For a bounded body containing both ends of every bond considered, central bond forces produce zero total torque if they are integrable.

**How the definition helps.** Each bond’s two forces share a line through both ends, so their torques cancel, and integrating over bonds gives zero total torque. In our own counterexample, equal and opposite sideways forces at two different points cancel in total force but leave a torque.

**Wikipedia:** [Peridynamics](https://en.wikipedia.org/wiki/Peridynamics). It says: “the pairwise force density vector has the same direction as the relative deformed ray-vector”

**Sources:**

- [S. A. Silling (2000), Reformulation of elasticity theory for discontinuities and long-range forces](https://doi.org/10.1016/S0022-5096(99)00029-0)

### Hyperelastic cycles do zero work

**Remember:** Hyperelastic stress P = ∂W/∂F derives from one energy potential W, so closed deformation cycles do zero work.

*True by definition.* Rank \#2222. MSC 74B20 (Nonlinear elasticity). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A nominal stress law P is hyperelastic if P(F) = ∂W/∂F for one single-valued stored energy density W, at every admissible deformation gradient F.

**Problem.** A hyperelastic stress law with continuously differentiable W does zero net work per unit reference volume along any closed, piecewise smooth path of deformation gradients.

**How the definition helps.** Along a path F(t), the chain rule gives the stress power as the time derivative of W(F(t)) (our own). Integrating around a closed path returns W to its start, so the net work is zero (our own).

**Wikipedia:** [Hyperelastic material](https://en.wikipedia.org/wiki/Hyperelastic_material). It says: “the stress–strain relationship derives from a strain energy density function.”

**Sources:** none listed.

### Symmetric stiffness makes work reciprocal

**Remember:** Symmetric energy form a(u, v) makes equilibrium testing swap two loads directly, giving Betti reciprocity.

*True by definition.* Rank \#3170. MSC 74B05 (Classical linear elasticity). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The energy form a of a linear elastic body is the symmetric bilinear form for which ½a(u,u) is the stored energy of displacement u. A displacement u is in equilibrium under load P if a(u,v) = P(v), the work of P through v, for every allowed test displacement v.

**Problem.** For two loads on the same linear elastic body with the same fixed supports, each does equal work through the displacement produced by the other.

**How the definition helps.** Allowed displacements vanish on the shared supports, so each equilibrium displacement tests the other: P(u<sub>Q</sub>) = a(u<sub>P</sub>,u<sub>Q</sub>) and Q(u<sub>P</sub>) = a(u<sub>Q</sub>,u<sub>P</sub>) (our own). Symmetry of a makes these two works equal (our own).

**Wikipedia:** [Betti's theorem](https://en.wikipedia.org/wiki/Betti%27s_theorem). It says: “the work done by the set P through the displacements produced by the set Q is equal to the work done by the set Q through the displacements produced by the set P.”

**Sources:** none listed.

### Symmetry leaves twenty-one elastic constants

**Remember:** Elastic stiffness is the Hessian of energy on 6D symmetric strains, leaving at most 21 independent constants.

*True by definition.* Rank \#3699. MSC 74B05 (Classical linear elasticity). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The elastic stiffness is the matrix of second derivatives, or Hessian, of the stored energy, taken on the six-dimensional space of symmetric strains.

**Problem.** At a point in a three-dimensional linear elastic body, suppose stress is the derivative of a twice continuously differentiable strain energy. At most twenty-one independent constants determine the stiffness there.

**How the definition helps.** A Hessian is symmetric, and a symmetric 6 × 6 matrix has 6 diagonal and 15 off-diagonal free entries, 21 in all (our own). The work lies in showing that stress derives from an energy on symmetric strains.

**nLab:** [elasticity](https://ncatlab.org/nlab/show/elasticity). It says: “here the strain tensor is related by a linear equation to the stress tensor”

**Wikipedia:** [Elasticity tensor](https://en.wikipedia.org/wiki/Elasticity_tensor). It says: “This fact follows from the symmetry of the stress and strain tensors, together with the requirement that the stress derives from an elastic energy potential.”

**Sources:** none listed.

### Incompressible neo-Hookean energy solves large stretch with one modulus

**Remember:** Constraining det F = 1 with W = ½μ(tr(FᵀF) − 3) adds Lagrange pressure −pI and yields exact finite-stretch laws.

*True by definition.* Rank \#4390. MSC 74B20 (Nonlinear elasticity). arXiv physics.class-ph, cond-mat.soft. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An incompressible neo-Hookean solid obeys det F = 1 with stored energy W = ½μ(I₁ − 3) linear in the first Cauchy–Green invariant I₁ = tr(FᵀF), giving Cauchy stress σ = −pI + μB with indeterminate hydrostatic pressure p.

**Problem.** Under uniaxial stretch λ, an incompressible neo-Hookean cylinder satisfies exact nominal stress P₁₁ = μ(λ − λ⁻²) with no extra parameters beyond linear shear modulus μ, while remaining strictly polyconvex.

**How the definition helps.** Enforcing det F = 1 by a Lagrange multiplier p adds −pI to σ = 2 ∂W/∂B · B = μB, and lateral traction-free boundaries fix p = μ λ⁻¹ directly (our own). Because I₁ = \|F\|² is convex in F, W is automatically polyconvex (our own).

**Wikipedia:** [Neo-Hookean solid](https://en.wikipedia.org/wiki/Neo-Hookean_solid). It says: “A neo-Hookean solid is a hyperelastic material model, similar to Hooke's law, that can be used for predicting the nonlinear stress–strain behavior of materials undergoing large deformations.”

**Sources:**

- R. S. Rivlin, Large Elastic Deformations of Isotropic Materials I–IV, Phil. Trans. R. Soc. A 240–241 (1948)

### Airy’s function builds in equilibrium

**Remember:** Airy’s potential φ sets σₓ = φ<sub>yy</sub>, σᵧ = φ<sub>xx</sub>, σₓᵧ = −φ<sub>xy</sub>, satisfying 2D equilibrium identically.

*True by definition.* Rank \#5903. MSC 74B05 (Classical linear elasticity), 74G05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Airy’s stress function φ gives planar stresses as second derivatives in crossed directions: σₓ = ∂²φ/∂y², σᵧ = ∂²φ/∂x², and shear σₓᵧ = −∂²φ/∂x∂y.

**Problem.** Any three-times continuously differentiable Airy stress function generates a symmetric planar stress in equilibrium when there are no body forces.

**How the definition helps.** The horizontal balance is ∂σₓ/∂x + ∂σₓᵧ/∂y = ∂³φ/∂x∂y² − ∂³φ/∂x∂y² = 0, and the vertical one cancels the same way (our own). The mixed derivatives agree because φ is three times continuously differentiable (our own). One formula gives both shear entries, so the stress is symmetric (our own).

**Wikipedia:** [Stress functions](https://en.wikipedia.org/wiki/Stress_functions). It says: “σₓ = ∂²φ/∂y² ; σᵧ = ∂²φ/∂x² ; σₓᵧ = −∂²φ/(∂x ∂y) − (fₓy + fᵧx)”

**Sources:** none listed.

### Mooney–Rivlin two-invariant energy captures finite shear nonlinearity

**Remember:** Adding C₂(I₂ − 3) to neo-Hookean energy stays polyconvex while capturing normal stresses in finite shear and biaxial stretch.

*True by definition.* Rank \#5930. MSC 74B20 (Nonlinear elasticity). arXiv physics.class-ph, cond-mat.soft. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An incompressible Mooney–Rivlin solid has stored energy W = C₁(I₁ − 3) + C₂(I₂ − 3), a linear combination of the first two invariants of the Cauchy–Green tensor B = FFᵀ with C₁ &gt; 0 and C₂ ≥ 0.

**Problem.** A Mooney–Rivlin energy is strictly polyconvex for C₁, C₂ &gt; 0, matches small-strain shear modulus μ = 2(C₁ + C₂), and predicts both universal Rivlin shear proportionality and distinct normal stress differences (Poynting effect).

**How the definition helps.** Recognizing I₂ = \|cof F\|² shows W = C₁\|F\|² + C₂\|cof F\|² − const is explicitly convex in (F, cof F), guaranteeing polyconvexity at once (our own). Differentiating with respect to B supplies the B⁻¹ term that splits normal stresses in simple shear (our own).

**Wikipedia:** [Mooney–Rivlin solid](https://en.wikipedia.org/wiki/Mooney%E2%80%93Rivlin_solid). It says: “In continuum mechanics, a Mooney–Rivlin solid is a hyperelastic material model where the strain energy density function W is a linear combination of two invariants of the left Cauchy–Green deformation tensor 𝑩.”

**Sources:**

- M. Mooney, A Theory of Large Elastic Deformation, J. Appl. Phys. 11 (1940)
- R. W. Ogden, Non-Linear Elastic Deformations (1984)

### Self-equilibrated residual stress must average to zero

**Remember:** Integrating x ⊗ div σ₀ over a traction-free body proves every self-equilibrated residual stress has zero volume average.

*True by definition.* Rank \#7590. MSC 74B10 (Linear elasticity with initial stresses), 74A10. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A residual stress σ₀ is an initial internal stress field persisting in an unloaded solid with zero body force (div σ₀ = 0 in Ω) and zero boundary traction (σ₀ n = 0 on ∂Ω).

**Problem.** For any bounded traction-free solid in equilibrium with zero body forces, the volume average ∫\_Ω σ₀ dV vanishes identically, so tensile residual stress in one region must always be balanced by compression elsewhere.

**How the definition helps.** Applying the divergence theorem to the tensor identity div(σ₀ ⊗ x) = (div σ₀) ⊗ x + σ₀ turns ∫\_Ω σ₀ dV into ∫<sub>∂Ω</sub> (σ₀ n) ⊗ x dA − ∫\_Ω (div σ₀) ⊗ x dV (our own). Both terms vanish identically for a self-equilibrated field, giving ∫\_Ω σ₀ dV = 0 in one line (our own).

**Wikipedia:** [Residual stress](https://en.wikipedia.org/wiki/Residual_stress). It says: “In materials science and solid mechanics, residual stresses are stresses that remain in a solid material after the original cause of the stresses has been removed.”

**Sources:**

- A. Hoger, On the Residual Stress Possible in an Elastic Body with Material Symmetry, Arch. Rat. Mech. Anal. 88 (1985)

### Kuhn–Tucker loading conditions govern associated plastic flow

**Remember:** Complementarity λ̇ ≥ 0, f(σ) ≤ 0, λ̇ f = 0 with ε̇<sup>p</sup> = λ̇ ∂f/∂σ switches elastic unloading and plastic flow uniquely.

*True by definition.* Rank \#3722. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv physics.class-ph, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Associated flow plasticity pairs the normality rule ε̇<sup>p</sup> = λ̇ ∂f/∂σ with the Karush–Kuhn–Tucker complementarity conditions λ̇ ≥ 0, f(σ) ≤ 0, and λ̇ f(σ) = 0 (plus consistency λ̇ ḟ = 0).

**Problem.** For a convex yield function f with positive hardening, the Kuhn–Tucker loading/unloading conditions uniquely determine the plastic multiplier λ̇ and make incremental elastoplastic stress response a well-posed projection onto the elastic domain.

**How the definition helps.** Because λ̇ f = 0 forces λ̇ = 0 whenever f &lt; 0, elastic unloading happens automatically without ad hoc switches (our own). During active yielding f = 0, differentiating f(σ) = 0 solves linearly for λ̇ in terms of strain rate, and KKT optimality identifies stress updates with closest-point return mapping (our own).

**Wikipedia:** [Flow plasticity theory](https://en.wikipedia.org/wiki/Flow_plasticity_theory), [Karush–Kuhn–Tucker conditions](https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions). It says: “Flow plasticity is a solid mechanics theory that is used to describe the plastic behavior of materials. Flow plasticity theories are characterized by the assumption that a flow rule exists that can be used to determine the amount of plastic deformation in the material.”

**Sources:**

- J. C. Simo and T. J. R. Hughes, Computational Inelasticity (1998)

### Deviatoric stress removes pressure from yield

**Remember:** Deviatoric stress removes ⅓(tr σ)I, making von Mises yield completely independent of hydrostatic pressure.

*True by definition.* Rank \#6801. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The deviatoric stress is the stress minus its mean normal stress, one third of the trace, times the identity. The von Mises criterion predicts the onset of permanent deformation when the sum of squares of the deviatoric entries reaches a material threshold.

**Problem.** Adding uniform pressure does not move a stress state toward or away from von Mises yield.

**How the definition helps.** Adding qI raises the mean stress by q, so the deviatoric stress and hence the criterion are unchanged (our own). Experiments decide whether the criterion fits a given material.

**Wikipedia:** [Von Mises yield criterion](https://en.wikipedia.org/wiki/Von_Mises_yield_criterion). It says: “This implies that the yield condition is independent of hydrostatic stresses.”

**Sources:** none listed.

### Drucker–Prager smooth cone adds pressure sensitivity to yield

**Remember:** Writing √J₂ + B I₁ ≤ A defines a smooth convex yield cone whose gradient is unique everywhere away from the apex.

*True by definition.* Rank \#6828. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)), 74E20. arXiv physics.class-ph, physics.geo-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Drucker–Prager yield criterion bounds √J₂ − B I₁ ≤ A, coupling the second deviatoric stress invariant J₂ linearly to the hydrostatic trace I₁ = tr σ to model cohesive-frictional soils, rock, and concrete.

**Problem.** Replacing the six-cornered Mohr–Coulomb hexagonal pyramid by the circular Drucker–Prager cone preserves convexity and pressure strengthening while eliminating corner-normal ambiguities in associated plastic flow.

**How the definition helps.** Because √J₂ is a Euclidean norm on deviatoric stress and −B I₁ is linear, their sum is convex and C<sup>∞</sup> smooth everywhere away from the hydrostatic axis (our own). Thus the plastic flow normal ∂f/∂σ is single-valued across all smooth stress states and predicts shear dilatancy directly (our own).

**Wikipedia:** [Drucker–Prager yield criterion](https://en.wikipedia.org/wiki/Drucker%E2%80%93Prager_yield_criterion). It says: “The Drucker–Prager yield criterion is a pressure-dependent model for determining whether a material has failed or undergone plastic yielding.”

**Sources:**

- D. C. Drucker and W. Prager, Soil Mechanics and Plastic Analysis or Limit Design, Quart. Appl. Math. 10 (1952)

### Backstress shifts yield to explain the Bauschinger effect

**Remember:** Translating the yield surface by a backstress tensor α lowers reverse yield stress, explaining the Bauschinger effect.

*True by definition.* Rank \#7613. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Kinematic hardening introduces an internal backstress tensor α representing directional microstress from dislocation pile-ups, replacing σ by the shifted stress σ − α inside the yield criterion f(σ − α) ≤ 0.

**Problem.** After tensile plastic pre-straining shifts the yield center positively by α &gt; 0, reversing the load hits the opposite side of the shifted yield surface at a strictly lower magnitude σ<sub>y</sub> − α (the Bauschinger effect).

**How the definition helps.** Translating the elastic range \[−σ<sub>y</sub>, σ<sub>y</sub>\] rigidly to \[α − σ<sub>y</sub>, α + σ<sub>y</sub>\] increases forward yield strength by α while decreasing reverse compressive yield strength by the same α (our own). Keeping the elastic diameter 2σ<sub>y</sub> fixed captures directional plastic memory with one internal tensor (our own).

**Wikipedia:** [Bauschinger effect](https://en.wikipedia.org/wiki/Bauschinger_effect). It says: “The Bauschinger effect refers to a property of materials where the material's stress/strain characteristics change as a result of the microscopic stress distribution of the material. For example, an increase in tensile yield strength occurs at the expense of compressive yield strength.”

**Sources:**

- W. Prager, A New Method of Analyzing Stresses and Strains in Work-Hardening Plastic Solids, J. Appl. Mech. 23 (1956)

### Power-law creep maps steady high-temperature flow to elasticity

**Remember:** Setting steady creep rate ε̇<sup>c</sup> = A σ<sub>eq</sub><sup>(n−1)</sup> dev σ matches nonlinear elasticity with velocity replacing displacement.

*True by definition.* Rank \#9559. MSC 74C10 (Small-strain, rate-dependent theories of plasticity (including theories of viscoplasticity)). arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Norton–Bailey power-law creep relates steady-state secondary creep strain rate ε̇<sup>c</sup> to deviatoric stress by ε̇<sup>c</sup> = (3/2) A σ<sub>eq</sub><sup>(n−1)</sup> dev σ, deriving from a convex creep dissipation potential Ω(σ) = A σ<sub>eq</sub><sup>(n+1)</sup> / (n + 1).

**Problem.** By Hoff’s elastic analogue, every stationary stress distribution in a power-law creeping body under constant loads coincides identically with the equilibrium stress field of an incompressible nonlinear elastic solid of exponent n.

**How the definition helps.** Replacing displacement u by velocity v turns strain ε(u) into strain rate ε̇(v) while leaving equilibrium div σ + b = 0 untouched (our own). Because the creep potential Ω(σ) is strictly convex and homogeneous of degree n + 1, variational uniqueness carries straight over from nonlinear elasticity (our own).

**Wikipedia:** [Creep (deformation)](https://en.wikipedia.org/wiki/Creep_%28deformation%29), [Viscoplasticity](https://en.wikipedia.org/wiki/Viscoplasticity). It says: “In materials science, creep (sometimes called cold flow) is the tendency of a solid material to undergo slow deformation while subject to persistent mechanical stresses.”

**Sources:**

- N. J. Hoff, Approximate Analysis of Structures in the Presence of Moderately Large Creep Deformations, Quart. Appl. Math. 12 (1954)

### Nonnegative cycle work enforces convex yield

**Remember:** Drucker’s postulate requires nonnegative plastic work per stress cycle, forcing convex yield and normality.

*True by definition.* Rank \#11328. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A rate-independent elastoplastic material satisfies Drucker’s stability postulate if an external agency applying and removing any closed stress cycle starting from an elastic state σ\* performs nonnegative net work: ∮ (σ − σ\*) : dε ≥ 0.

**Problem.** For a stable elastoplastic material obeying Drucker’s postulate, the elastic yield domain is convex and the plastic strain increment dεᵖ lies in its outward normal cone at the current yield stress σ.

**How the definition helps.** Because elastic work vanishes around a closed stress cycle, the postulate reduces to (σ − σ\*) : dεᵖ ≥ 0 for every elastic stress σ\* (our own). That inequality says dεᵖ defines a supporting hyperplane to the yield set at σ, proving both convexity and the normality rule at once (our own).

**Wikipedia:** [Drucker stability](https://en.wikipedia.org/wiki/Drucker_stability). It says: “Drucker stability (also called the Drucker stability postulates) refers to a set of mathematical criteria that restrict the possible nonlinear stress-strain relations that can be satisfied by a solid material.”

**Sources:**

- D. C. Drucker, A definition of stable inelastic material, J. Appl. Mech. 26 (1959)

### Safe stresses and mechanisms bracket collapse

**Remember:** Statically safe stresses bound plastic collapse from below while kinematic mechanisms bound it from above.

*True by definition.* Rank \#11744. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)), 74G45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For proportional load λP on a rigid-perfectly plastic structure, a load factor λ<sub>s</sub> is statically admissible if some equilibrium stress stays inside the yield surface, and λ<sub>k</sub> is kinematically admissible if external work matches internal plastic dissipation on a collapse velocity field.

**Problem.** For an associative convex yield surface, every statically admissible factor satisfies λ<sub>s</sub> ≤ λ<sub>c</sub> ≤ λ<sub>k</sub> for every kinematically admissible factor, bracketing the true collapse load λ<sub>c</sub> without tracking loading history.

**How the definition helps.** Maximum plastic dissipation gives σ<sub>c</sub> : d ≥ σ<sub>s</sub> : d pointwise for any safe stress σ<sub>s</sub> and collapse rate d (our own). Integrating via virtual work immediately turns this pointwise inequality into λ<sub>s</sub> ≤ λ<sub>c</sub> ≤ λ<sub>k</sub> (our own).

**Wikipedia:** [Limit analysis](https://en.wikipedia.org/wiki/Limit_analysis). It says: “Limit analysis is a structural analysis field which is dedicated to the development of efficient methods to directly determine estimates of the collapse load of a given structural model without resorting to iterative or incremental analysis.”

**Sources:**

- D. C. Drucker, W. Prager, and H. J. Greenberg, Extended limit design theorems for continuous media, Quart. Appl. Math. 9 (1952)

### Laplace correspondence turns linear viscoelasticity into elasticity

**Remember:** Laplace-transforming Boltzmann convolution into s G̃(s) ε̃(s) converts any static elastic solution into a viscoelastic one.

*Makes the theorem clean to state or prove.* Rank \#3744. MSC 74D05 (Linear constitutive equations for materials with memory), 74B05. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The elastic–viscoelastic correspondence principle replaces each constant elastic modulus in a quasistatic linear boundary value problem by the Carson transform s G̃(s) of the corresponding viscoelastic relaxation modulus in Laplace space.

**Problem.** For any linear viscoelastic body with time-independent boundary-type partitions and zero initial strain, the Laplace transform of the viscoelastic solution equals the static linear elasticity solution evaluated at moduli s G̃(s).

**How the definition helps.** The Laplace convolution theorem converts Boltzmann’s hereditary integral σ(t) = ∫ G(t − τ) ε̇(τ) dτ directly into algebraic multiplication σ̃(s) = s G̃(s) ε̃(s) (our own). Because equilibrium and linear boundary conditions commute with Laplace transforms, every classical elasticity formula transfers verbatim before inversion (our own).

**Wikipedia:** [Viscoelasticity](https://en.wikipedia.org/wiki/Viscoelasticity). It says: “Constitutive models of linear viscoelasticity assume a linear relationship between stress and strain. These models are valid for relatively small deformations only.”

**Sources:**

- E. H. Lee, Stress Analysis in Visco-Elastic Bodies, Quart. Appl. Math. 13 (1955)
- R. M. Christensen, Theory of Viscoelasticity (1982)

### Time–temperature shift factors collapse polymer data to one curve

**Remember:** Rescaling time by a<sub>T</sub>(T) in thermorheologically simple polymers collapses decades of moduli onto one master curve.

*True by definition.* Rank \#6861. MSC 74D05 (Linear constitutive equations for materials with memory), 74F05. arXiv cond-mat.soft, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A thermorheologically simple viscoelastic solid satisfies G(t, T) = G(t / a<sub>T</sub>(T), T<sub>r</sub>), where the temperature shift factor a<sub>T</sub>(T) rescales all molecular relaxation times uniformly—commonly via the Williams–Landel–Ferry (WLF) law.

**Problem.** Measuring viscoelastic relaxation over a short laboratory time window at several temperatures determines a single master curve spanning many decades of inaccessible long-time creep or high-frequency behavior.

**How the definition helps.** On a log-time axis, multiplying all relaxation times by one common factor a<sub>T</sub>(T) acts as a pure horizontal translation by log a<sub>T</sub>(T) (our own). Shifting isothermal segments onto the reference curve T<sub>r</sub> therefore reconstructs the full relaxation spectrum without waiting years (our own).

**Wikipedia:** [Time–temperature superposition](https://en.wikipedia.org/wiki/Time%E2%80%93temperature_superposition), [Williams–Landel–Ferry equation](https://en.wikipedia.org/wiki/Williams%E2%80%93Landel%E2%80%93Ferry_equation). It says: “Curves of the instantaneous modulus as a function of time do not change shape as the temperature is changed but appear only to shift left or right. This implies that a master curve at a given temperature can be used as the reference to predict curves at various temperatures by applying a shift operation.”

**Sources:**

- M. L. Williams, R. F. Landel, and J. D. Ferry, The Temperature Dependence of Relaxation Mechanisms in Amorphous Polymers, J. Am. Chem. Soc. 77 (1955)

### Generalized Maxwell Prony sums turn memory integrals into ODEs

**Remember:** Expanding G(t) = G<sub>∞</sub> + ∑ G<sub>k</sub> e^(−t/τ<sub>k</sub>) replaces full-history memory convolutions with local internal-variable ODEs.

*Makes the theorem clean to state or prove.* Rank \#7644. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv physics.class-ph, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The generalized Maxwell (Maxwell–Wiechert) model places N Maxwell elements and an equilibrium spring in parallel, giving a Prony-series relaxation modulus G(t) = G<sub>∞</sub> + ∑<sub>k=1</sub><sup>N</sup> G<sub>k</sub> exp(−t/τ<sub>k</sub>).

**Problem.** Any fading relaxation kernel represented as a finite Prony series turns a nonlocal Boltzmann time-convolution integral over all past strain into N uncoupled first-order local ODEs for internal stresses q<sub>k</sub>.

**How the definition helps.** Because the exponential kernel exp(−(t−s)/τ<sub>k</sub>) satisfies a first-order ODE in t, differentiating each branch stress q<sub>k</sub>(t) = ∫ G<sub>k</sub> exp(−(t−s)/τ<sub>k</sub>) ε̇(s) ds yields τ<sub>k</sub> q̇<sub>k</sub> + q<sub>k</sub> = G<sub>k</sub> τ<sub>k</sub> ε̇ (our own). Computing stress at time t then needs only the current N scalars q<sub>k</sub> instead of the entire history (our own).

**Wikipedia:** [Generalized Maxwell model](https://en.wikipedia.org/wiki/Generalized_Maxwell_model). It says: “The generalized Maxwell model also known as the Maxwell–Wiechert model (after James Clerk Maxwell and E Wiechert) is the most general form of the linear model for viscoelasticity. In this model, several Maxwell elements are assembled in parallel.”

**Sources:**

- R. M. Christensen, Theory of Viscoelasticity (1982)

### Maximum-stretch memory captures Mullins softening in rubber

**Remember:** Compressing all past strain history into one scalar W<sub>max</sub> = max<sub>τ≤t</sub> W(τ) models nonlinear Mullins rubber softening.

*True by definition.* Rank \#7678. MSC 74D10 (Nonlinear constitutive equations for materials with memory), 74B20. arXiv cond-mat.soft, physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Pseudo-elastic Mullins models summarize a rubber’s entire loading history by a single internal memory scalar W<sub>max</sub>(t) = max<sub>s≤t</sub> W₀(F(s)), scaling stored energy to η(W₀, W<sub>max</sub>) W₀(F) with η = 1 on primary loading and η &lt; 1 on unloading.

**Problem.** On cyclic stretching of filled elastomers, unloading and reloading follow a softer path determined purely by the historical peak stretch W<sub>max</sub> until primary loading resumes smoothly whenever W₀ exceeds W<sub>max</sub>.

**How the definition helps.** Collapsing the full infinite-dimensional deformation history onto its running supremum W<sub>max</sub> preserves hyperelastic simplicity on every fixed unloading branch (our own). Dissipation occurs solely when W<sub>max</sub> increases, enforcing Clausius–Duhem automatically via ∂η/∂W<sub>max</sub> ≤ 0 (our own).

**Wikipedia:** [Mullins effect](https://en.wikipedia.org/wiki/Mullins_effect). It says: “The Mullins effect is a particular aspect of the mechanical response in filled rubbers, in which the stress–strain curve depends on the maximum loading previously encountered.”

**Sources:**

- R. W. Ogden and D. G. Roxburgh, A Pseudo-Elastic Model for the Mullins Effect in Filled Rubber, Proc. R. Soc. A 455 (1999)

### Complex modulus turns damping into elasticity

**Remember:** Complex dynamic modulus G\*(ω) = G′ + iG″ separates elastic storage from viscous loss in harmonic oscillations.

*True by definition.* Rank \#12769. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Under harmonic strain ε(t) = Re(ε₀ e<sup>iωt</sup>), the complex dynamic modulus G\*(ω) = G′(ω) + iG″(ω) is the complex ratio of stress to strain amplitude, pairing storage modulus G′ with loss modulus G″.

**Problem.** In any steady harmonic viscoelastic oscillation, the energy dissipated per unit volume per cycle equals π G″(ω) \|ε₀\|², and viscoelastic boundary problems reduce algebraically to elastic ones with modulus G\*(ω).

**How the definition helps.** Representing phase-lagged stress as a complex multiple of strain turns differential or convolution operators into multiplication by G\*(ω) (our own). Integrating σ ε̇ over one period cancels the in-phase G′ part and isolates π G″ \|ε₀\|² cleanly (our own).

**Wikipedia:** [Dynamic modulus](https://en.wikipedia.org/wiki/Dynamic_modulus), [Viscoelasticity](https://en.wikipedia.org/wiki/Viscoelasticity). It says: “Dynamic modulus (sometimes complex modulus) is the ratio of stress to strain under vibratory conditions (calculated from data obtained from either free or forced vibration tests, in shear, compression, or elongation).”

**Sources:**

- J. D. Ferry, Viscoelastic Properties of Polymers (1980)

### Parallel damping prevents instant creep

**Remember:** Kelvin–Voigt pairs a spring and damper in parallel, blocking instantaneous strain jumps under stress steps.

*Rules out counterexamples.* Rank \#12900. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Kelvin–Voigt model puts a spring and a viscous damper in parallel, so both share one strain, a relative change in length. The total stress is the spring stress, proportional to strain, plus the damper stress, proportional to strain rate.

**Problem.** A bounded stress step cannot cause an instantaneous strain jump in a Kelvin–Voigt solid with positive viscosity.

**How the definition helps.** Viscosity times strain rate equals stress minus stiffness times strain, so bounded stress keeps the strain rate finite and the strain continuous (our own). A spring in series with the damper, by contrast, jumps at once under a nonzero stress step (our own).

**Wikipedia:** [Kelvin–Voigt material](https://en.wikipedia.org/wiki/Kelvin%E2%80%93Voigt_material). It says: “Since the two components of the model are arranged in parallel, the strains in each component are identical:”

**Sources:** none listed.

### Memory convolution captures linear creep history

**Remember:** Linear viscoelastic stress convolves strain rate with a relaxation kernel G(t), superposing all past strain steps.

*True by definition.* Rank \#13180. MSC 74D05 (Linear constitutive equations for materials with memory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A linear viscoelastic material with fading memory defines current stress by the Boltzmann hereditary integral σ(t) = ∫<sub>−∞</sub><sup>t</sup> G(t − s) ε̇(s) ds, where G(t) is the stress-relaxation modulus from a unit step strain.

**Problem.** Any linear, time-translation-invariant, causal stress response is uniquely determined by one relaxation function G(t), and its Laplace transform satisfies σ̂(s) = s Ĝ(s) ε̂(s).

**How the definition helps.** Decomposing any strain history into infinitesimal delayed steps and summing their shifted step responses produces the convolution integral directly (our own). Convolution then turns into pointwise multiplication under the Laplace transform (our own).

**Wikipedia:** [Viscoelasticity](https://en.wikipedia.org/wiki/Viscoelasticity). It says: “A viscoelastic material shows elastic properties on short time scales and viscous properties on long time scales. These materials exhibit behavior that depends on the time and rate of applied forces, allowing them to both store and dissipate energy.”

**Sources:**

- L. Boltzmann, Zur Theorie der elastischen Nachwirkung, Sitzungsber. Kaiserl. Akad. Wiss. Wien 70 (1874)
- R. M. Christensen, Theory of Viscoelasticity (1982)

### Crystal point groups kill forbidden anisotropic property tensors

**Remember:** Requiring crystal property tensors to be point-group invariant immediately kills odd-rank tensors under inversion.

*True by definition.* Rank \#3769. MSC 74E15 (Crystalline structure), 74E10. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A crystallographic point group is one of the 32 finite orthogonal groups compatible with a 3D crystal lattice; Neumann’s principle requires every macroscopic material property tensor of a crystal to be invariant under every operation of its point group.

**Problem.** In any centrosymmetric crystal (whose point group contains inversion −I), every odd-rank polar property tensor—including the third-rank piezoelectric tensor and pyroelectric vector—vanishes identically.

**How the definition helps.** Under spatial inversion −I, a rank-r polar tensor transforms by (−1)<sup>r</sup> (our own). Invariance T = (−1)<sup>r</sup> T immediately forces T = 0 for all odd r, ruling out piezoelectricity in 11 of the 32 crystal classes in one line (our own).

**Wikipedia:** [Crystallographic point group](https://en.wikipedia.org/wiki/Crystallographic_point_group). It says: “The point group of a crystal determines, among other things, the directional variation of physical properties that arise from its structure, including optical properties such as birefringency, or electro-optical features such as the Pockels effect.”

**Sources:**

- J. F. Nye, Physical Properties of Crystals (1985)

### Dislocation pile-up at grain boundaries yields Hall–Petch scaling

**Remember:** Piling n ∝ d(τ − τ₀) dislocations against an impenetrable grain boundary magnifies tip stress, giving σ<sub>y</sub> = σ₀ + k d<sup>(−1/2)</sup>.

*True by definition.* Rank \#5080. MSC 74E15 (Crystalline structure), 74E25. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Grain-boundary strengthening models grain boundaries as barriers that block dislocation glide, causing a single-ended pile-up of n dislocations across a grain of diameter d under effective shear stress τ − τ₀.

**Problem.** Because the stress concentrated at the head of a pile-up scales as n(τ − τ₀) ∝ d(τ − τ₀)², propagating yield into the neighboring grain requires yield stress σ<sub>y</sub> = σ₀ + k<sub>y</sub> d<sup>(−1/2)</sup> (the Hall–Petch law).

**How the definition helps.** Equilibrium of a linear pile-up of length L ≈ d/2 packs n ∝ d(τ − τ₀)/(μb) dislocations behind the barrier, multiplying the leading stress by n (our own). Equating that tip stress n(τ − τ₀) to a critical barrier stress τ<sub>c</sub> solves immediately for τ − τ₀ ∝ d<sup>(−1/2)</sup> (our own).

**Wikipedia:** [Grain boundary strengthening](https://en.wikipedia.org/wiki/Grain_boundary_strengthening). It says: “In materials science, grain-boundary strengthening (or Hall–Petch strengthening) is a method of strengthening materials by changing their average crystallite (grain) size. It is based on the observation that grain boundaries are insurmountable borders for dislocations”

**Sources:**

- E. O. Hall, The Deformation and Ageing of Mild Steel III, Proc. Phys. Soc. B 64 (1951)
- N. J. Petch, The Cleavage Strength of Polycrystals, J. Iron Steel Inst. 174 (1953)

### Five independent slip systems guarantee arbitrary polycrystal ductility

**Remember:** Traceless symmetric strains span 5 dimensions, so polycrystals need 5 independent slip systems to deform without cracks.

*True by definition.* Rank \#5104. MSC 74E25 (Texture in solid mechanics), 74E15, 74C05. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A crystallographic slip system pairs a close-packed slip plane normal m and slip direction s with s · m = 0, generating a traceless symmetric plastic strain increment sym(s ⊗ m) dγ.

**Problem.** By the von Mises–Taylor criterion, a randomly textured polycrystal can undergo an arbitrary homogeneous volume-preserving shape change without grain-boundary voids or cracking if and only if each crystal possesses at least five linearly independent slip systems.

**How the definition helps.** A symmetric 3×3 plastic strain tensor has 6 entries, and plastic incompressibility tr ε<sup>p</sup> = 0 removes 1 degree of freedom, leaving a 5-dimensional vector space (our own). Spanning that 5D space by slip-system basis tensors sym(s<sup>α</sup> ⊗ m<sup>α</sup>) therefore requires at least 5 linearly independent systems (our own).

**Wikipedia:** [Slip (materials science)](https://en.wikipedia.org/wiki/Slip_%28materials_science%29). It says: “In materials science, slip is the large displacement of one part of a crystal relative to another part along crystallographic planes and directions. Slip occurs by the passage of dislocations on close/packed planes, which are planes containing the greatest number of atoms per area and in close-packed directions”

**Sources:**

- R. von Mises, Mechanik der plastischen Formänderung von Kristallen, ZAMM 8 (1928)
- G. I. Taylor, Plastic Strain in Metals, J. Inst. Metals 62 (1938)

### Symmetric laminate layups cancel extension–bending coupling

**Remember:** Integrating ply stiffness Q(z) with weights 1, z, z² yields the ABD matrix, where even Q(−z) = Q(z) forces B = 0.

*True by definition.* Rank \#5130. MSC 74E30 (Composite and mixture properties), 74K20. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Classical laminate theory integrates rotated orthotropic ply stiffnesses Q(z) across thickness \[−h/2, h/2\] into three 3×3 matrices: extensional A = ∫ Q dz, coupling B = ∫ z Q dz, and bending D = ∫ z² Q dz.

**Problem.** In any composite laminate whose ply orientations are symmetric about the mid-plane (Q(−z) = Q(z)), the coupling matrix B vanishes identically, decoupling in-plane stretching from out-of-plane warping and thermal curling.

**How the definition helps.** Because z is an odd function of thickness coordinate z while Q(z) is even for a symmetric stacking sequence, the integrand z Q(z) is odd over \[−h/2, h/2\] and integrates identically to B = 0 (our own). This diagonalizes the 6×6 laminate law into independent membrane and plate bending equations (our own).

**Wikipedia:** [Composite laminate](https://en.wikipedia.org/wiki/Composite_laminate). It says: “In materials science, a composite laminate is an assembly of layers of fibrous composite materials which can be joined to provide required engineering properties, including in-plane stiffness, bending stiffness, strength, and coefficient of thermal expansion.”

**Sources:**

- R. M. Jones, Mechanics of Composite Materials (1999)

### Kirsch’s hole factor amplifies far-field tension threefold

**Remember:** Defining K<sub>t</sub> = σ<sub>max</sub>/σ<sub>∞</sub> isolates geometric inhomogeneity, showing a circular hole triples tension regardless of size.

*True by definition.* Rank \#5963. MSC 74E05 (Inhomogeneity in solid mechanics), 74B05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The stress concentration factor K<sub>t</sub> = σ<sub>max</sub> / σ<sub>∞</sub> measures the dimensionless ratio of peak local stress near a geometric or material inhomogeneity (hole, notch, or cavity) to the nominal far-field stress σ<sub>∞</sub>.

**Problem.** In an infinite isotropic elastic plate under uniaxial tension σ<sub>∞</sub>, a traction-free circular hole of any radius R amplifies hoop stress at the equator to exactly σ<sub>max</sub> = 3 σ<sub>∞</sub> (K<sub>t</sub> = 3), independent of elastic constants and hole size.

**How the definition helps.** In polar coordinates, decomposing the far-field stress into axisymmetric and cos 2θ Airy harmonics solves the biharmonic equation with radial-traction-free BCs at r = R in closed form (our own). Evaluating σ\_θθ at r = R cancels R completely, yielding 1 + 2 = 3 (our own).

**Wikipedia:** [Stress concentration](https://en.wikipedia.org/wiki/Stress_concentration). It says: “The degree of concentration of a discontinuity under typically tensile loads can be expressed as a non-dimensional stress concentration factor Kt, which is the ratio of the highest stress to the nominal far field stress. For a circular hole in an infinite plate under uniaxial stress, Kt=3.”

**Sources:**

- G. Kirsch, Die Theorie der Elastizität und die Bedürfnisse der Festigkeitslehre, Z. VDI 42 (1898)

### Interlocking grains force dense granular packs to dilate under shear

**Remember:** Non-overlapping rigid grains in dense packing must ride up over neighbors under shear, adding dilation angle ψ to friction.

*True by definition.* Rank \#5995. MSC 74E20 (Granularity), 74L10. arXiv cond-mat.soft, physics.geo-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Reynolds dilatancy is the kinematic coupling tan ψ = −dε<sub>v</sub> / dγ between volumetric expansion −dε<sub>v</sub> and shear strain dγ forced when densely packed rigid grains override one another to slide.

**Problem.** In a dense granular medium, shear work must overcome both intergrain sliding friction and pressure-volume dilation work p′ dε<sub>v</sub>, raising peak apparent friction angle φ<sub>peak</sub> ≈ φ<sub>cv</sub> + ψ above the constant-volume angle.

**How the definition helps.** In Taylor’s sawtooth energy balance, applied shear work τ dγ splits into frictional dissipation μ p′ dγ plus volumetric lift work p′ (−dε<sub>v</sub>) = p′ tan ψ dγ (our own). Dividing by p′ dγ immediately adds tan ψ to the apparent friction coefficient (our own).

**Wikipedia:** [Dilatancy (granular material)](https://en.wikipedia.org/wiki/Dilatancy_%28granular_material%29). It says: “Unlike most other solid materials, the tendency of a compacted dense granular material is to dilate (expand in volume) as it is sheared.”

**Sources:**

- O. Reynolds, On the Dilatancy of Media Composed of Rigid Particles in Contact, Phil. Mag. 20 (1885)

### Frank–Read pinning predicts dislocation multiplication stress

**Remember:** Balancing dislocation line tension T ≈ ½μb² against Peach–Koehler bowing force τb yields multiplication stress τ<sub>c</sub> ≈ μb/L.

*True by definition.* Rank \#6892. MSC 74E15 (Crystalline structure), 74C05. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Frank–Read source is a dislocation segment of length L pinned at both ends in a slip plane, carrying line tension T ≈ ½μb² against resolved shear stress τ applying outward Peach–Koehler force τb per unit length.

**Problem.** When applied shear stress exceeds the critical bowing threshold τ<sub>c</sub> = 2T/(bL) ≈ μb/L, the pinned dislocation bows past a semicircle, pinches off a fresh expanding dislocation loop, and regenerates itself to sustain plastic flow.

**How the definition helps.** Force balance on an arc of radius R gives τb = T/R, whose maximum required stress occurs at the minimum attainable radius R<sub>min</sub> = L/2 (the semicircle) (our own). Beyond that semicircle R grows again, so the loop expands unstably and pinches off new loops indefinitely (our own).

**Wikipedia:** [Frank–Read source](https://en.wikipedia.org/wiki/Frank%E2%80%93Read_source). It says: “In materials science, a Frank–Read source is a mechanism explaining the generation of multiple dislocations in specific well-spaced slip planes in crystals when they are deformed.”

**Sources:**

- F. C. Frank and W. T. Read, Multiplication Processes for Slow Moving Dislocations, Phys. Rev. 79 (1950)

### Critical state bounds granular flow at constant volume and stress

**Remember:** Defining the critical state curve (q = M p′, v = Γ − λ ln p′) separates contractive loose soils from dilative dense ones.

*True by definition.* Rank \#6922. MSC 74E20 (Granularity), 74L10. arXiv physics.geo-ph, cond-mat.soft. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In critical state soil mechanics, the critical state is the unique locus in mean effective stress p′, deviatoric stress q, and specific volume v space where continuous shear deformation proceeds at constant stress and zero volume change.

**Problem.** Every continuously sheared granular mass—whether initially loose or dense—converges to the critical state line q = M p′, with states wetter (looser) than the line compacting and states drier (denser) dilating toward it.

**How the definition helps.** Taking the Cam-Clay yield ellipse to intersect the critical state line at its horizontal apex makes the associated plastic flow normal purely deviatoric (zero volumetric strain rate) precisely on q = M p′ (our own). Points to either side carry opposite volumetric normal signs, predicting compaction vs. dilation in one stroke (our own).

**Wikipedia:** [Critical state soil mechanics](https://en.wikipedia.org/wiki/Critical_state_soil_mechanics). It says: “At the critical state, the relationship between forces applied in the soil (stress), and the resulting deformation resulting from this stress (strain) becomes constant. The soil will continue to deform, but the stress will no longer increase.”

**Sources:**

- A. N. Schofield and C. P. Wroth, Critical State Soil Mechanics (1968)

### Cross-link density sets polymer network stiffness and swelling

**Remember:** Balancing Flory–Huggins mixing entropy against affine cross-link elasticity yields the Flory–Rehner equilibrium swelling law.

*True by definition.* Rank \#6952. MSC 74E40 (Chemical structure in solid mechanics), 74F25. arXiv cond-mat.soft, physics.chem-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Flory–Rehner network theory, a chemically cross-linked polymer gel’s free energy splits additively into Flory–Huggins polymer–solvent mixing energy and affine rubber elastic energy proportional to cross-link density n.

**Problem.** Equating the solvent chemical potential inside a cross-linked gel to pure external solvent determines the equilibrium swelling volume fraction ν₂ directly from cross-link density n and solvent interaction parameter χ₁.

**How the definition helps.** Because the two free-energy contributions oppose each other—mixing drives solvent inward while stretched cross-linked chains pull back—setting ∂(ψ<sub>mix</sub> + ψ<sub>el</sub>)/∂ν₂ = 0 produces the closed Flory–Rehner equation immediately (our own). Measuring equilibrium swelling therefore assays chemical cross-link density directly (our own).

**Wikipedia:** [Flory–Rehner equation](https://en.wikipedia.org/wiki/Flory%E2%80%93Rehner_equation), [Cross-link](https://en.wikipedia.org/wiki/Cross-link). It says: “In polymer science Flory–Rehner equation is an equation that describes the mixing of polymer and liquid molecules as predicted by the equilibrium swelling theory of Flory and Rehner. It describes the equilibrium swelling of a lightly crosslinked polymer in terms of crosslink density and the quality of the solvent.”

**Sources:**

- P. J. Flory and J. Rehner, Statistical Mechanics of Cross-Linked Polymer Networks II: Swelling, J. Chem. Phys. 11 (1943)

### Tsai–Wu quadratic tensor bounds anisotropic composite failure

**Remember:** Bounding F<sub>i</sub> σ<sub>i</sub> + F<sub>ij</sub> σ<sub>i</sub> σ<sub>j</sub> ≤ 1 with positive-definite F<sub>ij</sub> guarantees a closed convex anisotropic failure envelope.

*True by definition.* Rank \#7708. MSC 74E30 (Composite and mixture properties), 74E10. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Tsai–Wu failure criterion defines the safe stress domain of an anisotropic composite lamina by the quadratic tensor inequality F<sub>i</sub> σ<sub>i</sub> + F<sub>ij</sub> σ<sub>i</sub> σ<sub>j</sub> ≤ 1 in Voigt stress components σ<sub>i</sub>.

**Problem.** Requiring the interaction coefficients to satisfy the stability inequality F<sub>ii</sub> F<sub>jj</sub> − F<sub>ij</sub>² &gt; 0 makes the Tsai–Wu failure surface a closed, bounded, convex ellipsoid that smoothly captures distinct tensile and compressive strengths.

**How the definition helps.** Linear terms F<sub>i</sub> σ<sub>i</sub> break tension–compression symmetry without sacrificing convexity, while positive definiteness of F<sub>ij</sub> ensures the quadratic form grows unboundedly in every stress direction (our own). Thus the level set ≤ 1 is guaranteed closed and convex, preventing unphysical infinite-strength stress paths (our own).

**Wikipedia:** [Tsai–Wu failure criterion](https://en.wikipedia.org/wiki/Tsai%E2%80%93Wu_failure_criterion). It says: “If the failure surface is to be closed and convex, the interaction terms Fij must satisfy FiiFjj−Fij2≥0 which implies that all the Fii terms must be positive.”

**Sources:**

- S. W. Tsai and E. M. Wu, A General Theory of Strength for Anisotropic Materials, J. Compos. Mater. 5 (1971)

### Three reflection planes decouple orthotropic normal and shear

**Remember:** Invariance under three orthogonal reflections kills all normal-shear stiffness terms, leaving 9 engineering constants.

*True by definition.* Rank \#8566. MSC 74E10 (Anisotropy in solid mechanics), 74B05. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthotropic solid possesses reflection symmetry across three mutually orthogonal material planes, aligning its principal material axes with those planes.

**Problem.** In its principal axes, an orthotropic linear elastic solid has zero coupling between normal stresses and shear strains (and between distinct shear components), leaving exactly 9 independent elastic constants.

**How the definition helps.** Reflecting one coordinate axis flips the sign of any component carrying an odd number of that index (our own). Demanding C<sub>ijkl</sub> stay invariant across all three reflections zeros out every odd-index entry, block-diagonalizing stiffness into a 3×3 normal block and three uncoupled shear scalars (our own).

**Wikipedia:** [Orthotropic material](https://en.wikipedia.org/wiki/Orthotropic_material). It says: “In material science and solid mechanics, orthotropic materials have material properties at a particular point which differ along three orthogonal axes, where each axis has twofold rotational symmetry.”

**Sources:**

- S. G. Lekhnitskii, Theory of Elasticity of an Anisotropic Body (1981)

### Glass transition switches amorphous solids from glassy to rubbery

**Remember:** Crossing glass transition T<sub>g</sub> unfreezes polymer chain mobility, dropping amorphous shear modulus by three decades.

*True by definition.* Rank \#8589. MSC 74E40 (Chemical structure in solid mechanics), 74D05. arXiv cond-mat.soft, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The glass transition temperature T<sub>g</sub> marks the kinetic threshold where thermal energy unlocks cooperative segmental motion in an amorphous polymer or glass, switching it from a rigid energy-elastic glass to a compliant entropy-elastic rubber.

**Problem.** Across T<sub>g</sub>, an amorphous solid’s shear modulus drops abruptly by roughly 10³ while its thermal expansion coefficient and heat capacity jump without latent heat, governed by a diverging structural relaxation time τ(T).

**How the definition helps.** Below T<sub>g</sub>, backbone rearrangements freeze on experimental timescales so deformation must stretch stiff covalent/van der Waals bonds (our own). Above T<sub>g</sub>, chains reconfigure freely so restoring force becomes purely entropic, collapsing stiffness by three decades right around T<sub>g</sub> (our own).

**Wikipedia:** [Glass transition](https://en.wikipedia.org/wiki/Glass_transition). It says: “The glass–liquid transition, or glass transition, is the gradual and reversible transition in amorphous materials (or in amorphous regions within semicrystalline materials) from a hard and relatively brittle "glassy" state into a viscous or "rubbery" state as the temperature is increased.”

**Sources:**

- J. D. Ferry, Viscoelastic Properties of Polymers (1980)

### Voigt’s 6-vector collapses fourth-rank stiffness to a 6×6 matrix

**Remember:** Packing symmetric 3×3 stress and strain into 6-vectors turns 81-entry stiffness C<sub>ijkl</sub> into one symmetric 6×6 matrix.

*Makes the theorem clean to state or prove.* Rank \#9581. MSC 74E10 (Anisotropy in solid mechanics), 74B05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Voigt notation maps each symmetric 3×3 stress σ and engineering strain ε (with doubled off-diagonal shear entries 2ε<sub>ij</sub>) to a 6-component vector so Hooke’s law becomes σ<sub>I</sub> = C<sub>IJ</sub> ε<sub>J</sub> with a symmetric 6×6 matrix C.

**Problem.** Because work density σ : ε equals the ordinary dot product σ<sub>I</sub> ε<sub>I</sub>, Voigt notation makes compliance S = C⁻¹ a simple 6×6 matrix inverse and tests elastic stability directly by Sylvester’s positive-definiteness criterion.

**How the definition helps.** Doubling off-diagonal strains 2ε<sub>23</sub>, 2ε<sub>13</sub>, 2ε<sub>12</sub> absorbs the factor of 2 from summing symmetric pairs in σ : ε = ∑ σ<sub>ij</sub> ε<sub>ij</sub> (our own). That preserves duality so 4th-rank tensor inversion and positive definiteness reduce to standard 6×6 linear algebra (our own).

**Wikipedia:** [Voigt notation](https://en.wikipedia.org/wiki/Voigt_notation). It says: “Voigt notation is used in materials science to simplify the representation of the rank-2 stress and strain tensors, and fourth-rank stiffness and compliance tensors.”

**Sources:**

- J. F. Nye, Physical Properties of Crystals (1985)

### Burgers circuits forbid ending crystal dislocations

**Remember:** The Burgers vector b = ∮ du is lattice-quantized, so dislocation lines cannot end inside a crystal.

*True by definition.* Rank \#10527. MSC 74E15 (Crystalline structure), 74A05. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Burgers vector b of a crystal dislocation is the closure failure ∮<sub>C</sub> du obtained by integrating elastic displacement around a closed loop C encircling the dislocation line in the good crystal.

**Problem.** Because b must belong to the discrete crystal lattice, it is constant along any unbranched dislocation line, so a dislocation cannot terminate inside a crystal and sums to zero at every branch node.

**How the definition helps.** Deforming a closed loop continuously through good crystal cannot jump between discrete lattice vectors, forcing b to stay invariant along the line (our own). Shrinking a loop past a hypothetical dead end would force b = 0, a contradiction (our own).

**Wikipedia:** [Burgers vector](https://en.wikipedia.org/wiki/Burgers_vector). It says: “the Burgers vector, named after Dutch physicist Jan Burgers, is a vector, often denoted as b, that represents the magnitude and direction of the lattice distortion resulting from a dislocation in a crystal lattice.”

**Sources:**

- J. P. Hirth and J. Lothe, Theory of Dislocations (1982)

### Continuous stiffness grading removes interfacial stress jumps

**Remember:** Replacing a sharp bimaterial jump with smooth modulus grading E(x) removes singular free-edge delamination stresses.

*Rules out counterexamples.* Rank \#10552. MSC 74E05 (Inhomogeneity in solid mechanics), 74E30. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A functionally graded material (FGM) varies its composition, elastic stiffness C(x), and thermal expansion α(x) continuously across space rather than jumping discontinuously across bonded layers.

**Problem.** Whereas two bonded dissimilar elastic layers generate power-law stress singularities at free edges and sharp jumps in tangential stress across the interface, C¹ spatial grading keeps all stress components continuous and bounded.

**How the definition helps.** At a sharp interface, matching displacement across a jump in C or α forces an incompatible tangential strain jump and a discontinuous tangential stress (our own). Smoothing C(x) and α(x) turns the interface into a smooth PDE with continuous coefficients, eliminating interfacial singularities (our own).

**Wikipedia:** [Functionally graded material](https://en.wikipedia.org/wiki/Functionally_graded_material). It says: “In materials science, functionally graded materials (FGMs) may be characterized by the variation in composition and structure gradually over volume, resulting in corresponding changes in the properties of the material.”

**Sources:**

- S. Suresh and A. Mortensen, Fundamentals of Functionally Graded Materials (1998)

### Zener’s ratio measures cubic crystal departure from isotropy

**Remember:** Defining Zener’s ratio A = 2 C₄₄/(C₁₁ − C₁₂) compares the two cubic shear moduli, reducing isotropy testing to A = 1.

*True by definition.* Rank \#10582. MSC 74E10 (Anisotropy in solid mechanics), 74E15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a cubic crystal with three elastic constants (C₁₁, C₁₂, C₄₄), the Zener anisotropy ratio A = 2 C₄₄ / (C₁₁ − C₁₂) is the ratio of shear resistance along cube faces to shear resistance along (110) planes.

**Problem.** A cubic crystal is elastically isotropic if and only if A = 1, while positive definiteness holds if and only if C₁₁ + 2 C₁₂ &gt; 0, C₁₁ − C₁₂ &gt; 0, and C₄₄ &gt; 0 (so A &gt; 0), with A &gt; 1 making ⟨111⟩ directions stiffest.

**How the definition helps.** Splitting symmetric traceless strains into the two irreducible cubic subspaces isolates the two distinct shear eigenvalues C₁₁ − C₁₂ and 2 C₄₄ (our own). Their ratio A equals 1 precisely when both shear eigenvalues merge into a single isotropic shear modulus μ (our own).

**Wikipedia:** [Zener ratio](https://en.wikipedia.org/wiki/Zener_ratio). It says: “Conceptually, it quantifies how far a material is from being isotropic (where the value of 1 means an isotropic material). Its mathematical definition is ar=2C44C11−C12, where Cij refers to elastic constants in Voigt notation.”

**Sources:**

- C. Zener, Elasticity and Anelasticity of Metals (1948)

### Vegard’s lattice misfit rule drives solid-solution strengthening

**Remember:** Linear alloy lattice scaling a(x) = (1−x)a<sub>A</sub> + x a<sub>B</sub> sets atomic size misfit δ = (da/dx)/a that pins dislocations.

*True by definition.* Rank \#10617. MSC 74E40 (Chemical structure in solid mechanics), 74E15. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Vegard’s law approximates a substitutional solid solution’s lattice parameter linearly in solute fraction x as a(x) = (1 − x)a<sub>A</sub> + x a<sub>B</sub>, defining the elastic size-misfit strain δ = (1/a) da/dx.

**Problem.** Elastic interaction between a dislocation’s hydrostatic stress field and solute atoms of size misfit δ creates an energy barrier pinning glide, raising alloy yield strength as Δτ ∝ μ \|δ\|<sup>(3/2)</sup> x<sup>(1/2)</sup> (Fleischer strengthening).

**How the definition helps.** A solute atom with misfit volume ΔV = 3 a³ δ interacts with a dislocation’s pressure field p via U = −p ΔV (our own). Summing random pinning obstacles of spacing L ∝ x<sup>(−1/2)</sup> along a bowed dislocation line directly yields the square-root concentration strengthening law (our own).

**Wikipedia:** [Vegard's law](https://en.wikipedia.org/wiki/Vegard%27s_law), [Solid solution strengthening](https://en.wikipedia.org/wiki/Solid_solution_strengthening). It says: “In 1921, Lars Vegard discovered that the lattice parameter of a solid solution of two constituents is approximately a weighted mean of the two constituents' lattice parameters at the same temperature”

**Sources:**

- R. L. Fleischer, Substitutional Solution Hardening, Acta Metall. 11 (1963)

### Material symmetry cuts elastic constants sharply

**Remember:** Requiring stiffness invariance under a material’s symmetry group cuts 21 constants to 9, 5, 3, or 2 directly.

*True by definition.* Rank \#12115. MSC 74E10 (Anisotropy in solid mechanics), 74B05. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The material symmetry group G ⊂ O(3) of an elastic solid consists of all orthogonal transformations Q leaving the stored energy unchanged: W(FQ) = W(F) for all deformation gradients F.

**Problem.** In linear elasticity, symmetry invariance forces the fourth-order stiffness tensor to commute with every Q ∈ G, reducing the 21 anisotropic constants to 9 (orthotropic), 5 (transversely isotropic), 3 (cubic), and 2 (isotropic).

**How the definition helps.** Each reflection or rotation Q ∈ G maps elastic components to signed combinations of themselves, forcing odd-parity shear-normal couplings to vanish and equating entries across equivalent axes (our own). Group representation theory counts the surviving invariants directly (our own).

**Wikipedia:** [Transverse isotropy](https://en.wikipedia.org/wiki/Transverse_isotropy). It says: “This type of material exhibits hexagonal symmetry (though technically this ceases to be true for tensors of rank 6 and higher), so the number of independent constants in the (fourth-rank) elasticity tensor are reduced to 5 (from a total of 21 independent constants in the case of a fully anisotropic solid).”

**Sources:**

- M. E. Gurtin, The Linear Theory of Elasticity, Handbuch der Physik VIa/2 (1972)

### Schmid’s factor picks the active crystal slip

**Remember:** Projecting stress onto slip plane n and direction s gives τ = σ:(s ⊗ n), predicting single-crystal slip.

*True by definition.* Rank \#13360. MSC 74E15 (Crystalline structure), 74C05. arXiv cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a crystal slip system with unit plane normal n and orthogonal slip direction s, the resolved shear stress is τ = σ : (s ⊗ n). Under uniaxial tension σ, this equals σ cos φ cos λ, defining the Schmid factor m = cos φ cos λ.

**Problem.** A single crystal yields on the slip system maximizing \|m\| at uniaxial stress σ<sub>y</sub> = τ<sub>c</sub> / \|m\|, with no slip possible whenever the load is parallel or perpendicular to the slip plane (m = 0).

**How the definition helps.** Contracting stress with the rank-one slip tensor s ⊗ n isolates the exact shear component driving dislocations along s on plane n (our own). By Cauchy–Schwarz on orthogonal unit vectors, \|cos φ cos λ\| ≤ ½ immediately fixes the softest orientation at 45° (our own).

**Wikipedia:** [Schmid's law](https://en.wikipedia.org/wiki/Schmid%27s_law). It says: “Schmid's law (also Schmid factor) states that slip begins in a crystalline material when the resolved shear stress on a slip system reaches a critical value, known as the critical resolved shear stress.”

**Sources:**

- E. Schmid and W. Boas, Kristallplastizität (1935)

### Terzaghi’s effective stress reduces wet soil to dry skeleton laws

**Remember:** Subtracting pore fluid pressure σ′ = σ + pI (compression positive: σ − pI) makes saturated soil obey dry-skeleton laws.

*True by definition.* Rank \#2246. MSC 74F10 (Fluid-solid interactions (including aero- and hydro-elasticity, porosity, etc.)), 74L10, 76S05. arXiv physics.geo-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Terzaghi’s effective stress σ′ = σ + pI (with tensile stress positive and pore fluid pressure p &gt; 0) isolates the stress transmitted through solid grain contacts from isotropic fluid pressure p.

**Problem.** All measurable deformation, compaction, and Mohr–Coulomb shear failure of a fluid-saturated granular soil with incompressible grains are governed solely by effective stress σ′, explaining earthquake liquefaction when p rises to cancel normal load.

**How the definition helps.** Because incompressible solid grains suffer zero shear distortion under uniform ambient pressure p, hydrostatic pore pressure simply shifts total stress by −pI without altering grain-contact forces (our own). Shifting stress to σ′ transfers every dry soil constitutive and failure theorem verbatim (our own).

**Wikipedia:** [Effective stress](https://en.wikipedia.org/wiki/Effective_stress). It says: “Effective stress is a fundamental concept in soil mechanics and geotechnical engineering that describes the portion of total stress in a soil mass that is carried by the solid soil skeleton, rather than the pore water.”

**Sources:**

- K. Terzaghi, Theoretical Soil Mechanics (1943)

### Darcy’s seepage law turns porous momentum exchange into diffusion

**Remember:** Setting relative fluid-solid flux q = −(k/η)∇p converts mixture drag balance into a parabolic pore-pressure diffusion PDE.

*True by definition.* Rank \#3795. MSC 74F20 (Mixture effects in solid mechanics), 74F10. arXiv physics.flu-dyn, physics.geo-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a deformable fluid–solid mixture, Darcy’s law relates relative volumetric seepage flux q = φ(v<sub>f</sub> − v<sub>s</sub>) linearly to the pore-pressure gradient via q = −(k/η) ∇p, where k is intrinsic permeability and η is fluid viscosity.

**Problem.** Substituting Darcy’s law into mixture mass conservation turns slow drainage of a saturated deformable porous solid into a linear parabolic consolidation equation ∂p/∂t = c<sub>v</sub> Δp with exact diffusive relaxation timescales.

**How the definition helps.** Replacing viscous pore-scale drag by a linear resistive momentum-exchange force between fluid and solid phases eliminates inertial terms at low Reynolds number (our own). Taking the divergence of q = −(k/η)∇p inside fluid continuity directly yields the diffusion operator Δp (our own).

**Wikipedia:** [Darcy's law](https://en.wikipedia.org/wiki/Darcy%27s_law), [Poromechanics](https://en.wikipedia.org/wiki/Poromechanics). It says: “It is analogous to Ohm's law in electrostatics, linearly relating the volume flow rate of the fluid to the hydraulic head difference (which is often just proportional to the pressure difference) via the hydraulic conductivity.”

**Sources:**

- O. Coussy, Poromechanics (2004)

### Aeroelastic stiffness coupling predicts static divergence and flutter

**Remember:** Adding non-symmetric flow stiffness −qA to K predicts static divergence at det(K − qA) = 0 and dynamic flutter.

*True by definition.* Rank \#5155. MSC 74F10 (Fluid-solid interactions (including aero- and hydro-elasticity, porosity, etc.)), 74H55. arXiv physics.flu-dyn, physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In linear aeroelasticity, aerodynamic lift and moment proportional to dynamic pressure q = ½ρ U² add a non-conservative stiffness matrix −qA to structural stiffness K in the wing equation M ẍ + (K − qA)x = 0.

**Problem.** Static torsional divergence occurs when dynamic pressure cancels effective stiffness (det(K − qA) = 0), while dynamic flutter erupts at the lower speed where two real vibration frequencies coalesce into a complex conjugate unstable pair.

**How the definition helps.** Unlike conservative elastic stiffness K, aerodynamic stiffness −qA is non-symmetric because pitch causes lift while plunge does not equally cause twist (our own). Non-symmetric matrices allow real eigenvalues to collide and split off the real axis as q increases, yielding exponential flutter oscillations directly (our own).

**Wikipedia:** [Aeroelasticity](https://en.wikipedia.org/wiki/Aeroelasticity). It says: “Aeroelasticity is the branch of physics and engineering studying the interactions between the inertial, elastic, and aerodynamic forces occurring while an elastic body is exposed to a fluid flow.”

**Sources:**

- R. L. Bisplinghoff, H. Ashley, and R. L. Halfman, Aeroelasticity (1955)

### Grüneisen’s parameter links thermal expansion to bulk modulus

**Remember:** Defining γ = α<sub>V</sub> K<sub>T</sub> / (ρ c<sub>v</sub>) ties thermal expansion directly to pressure–energy ratio V(∂P/∂E)<sub>V</sub> via Maxwell relations.

*True by definition.* Rank \#6022. MSC 74F05 (Thermal effects in solid mechanics), 74A15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The thermodynamic Grüneisen parameter γ = V (∂P/∂E)<sub>V</sub> = α<sub>V</sub> K<sub>T</sub> / (ρ c<sub>v</sub>) is a dimensionless coupling constant linking volumetric thermal expansion α<sub>V</sub>, isothermal bulk modulus K<sub>T</sub>, density ρ, and specific heat c<sub>v</sub>.

**Problem.** Because γ is nearly constant (\~1–2) across wide temperatures in crystalline solids, thermal expansion α<sub>V</sub>(T) tracks specific heat c<sub>v</sub>(T) proportionally and the adiabatic–isothermal modulus ratio equals K<sub>S</sub>/K<sub>T</sub> = 1 + γ α<sub>V</sub> T.

**How the definition helps.** Using the Maxwell relation (∂P/∂T)<sub>V</sub> = (∂S/∂V)<sub>T</sub> = α<sub>V</sub> K<sub>T</sub> and dividing by (∂E/∂T)<sub>V</sub> = ρ c<sub>v</sub> V equates V(∂P/∂E)<sub>V</sub> directly to α<sub>V</sub> K<sub>T</sub>/(ρ c<sub>v</sub>) (our own). Under quasi-harmonic phonon scaling γ = −d ln ω / d ln V stays constant, locking α<sub>V</sub> to c<sub>v</sub> across temperature (our own).

**Wikipedia:** [Grüneisen parameter](https://en.wikipedia.org/wiki/Gr%C3%BCneisen_parameter). It says: “In condensed matter, Grüneisen parameter γ is a dimensionless thermodynamic parameter named after German physicist Eduard Grüneisen, whose original definition was formulated in terms of the phonon nonlinearities.”

**Sources:**

- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Magnetoelastic energy equates Joule strain and Villari stress effects

**Remember:** Mixed partials of magnetoelastic Gibbs energy equate magnetic-field strain (Joule) to stress-induced magnetization (Villari).

*True by definition.* Rank \#7742. MSC 74F15 (Electromagnetic effects in solid mechanics). arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** A reversible magnetostrictive solid is described by a magnetoelastic Gibbs free energy g(σ, H) whose partial derivatives give strain ε = −∂g/∂σ and magnetization μ₀ M = −∂g/∂H.

**Problem.** In any reversible magnetic solid, the rate of magnetostrictive strain induced by magnetic field (∂ε/∂H)\_σ (Joule effect) equals exactly the rate of magnetization change induced by mechanical stress μ₀(∂M/∂σ)<sub>H</sub> (Villari effect).

**How the definition helps.** Because both ε and μ₀ M are first partial derivatives of a single smooth thermodynamic potential g(σ, H), Clairaut’s equality of mixed second partials ∂²g/(∂σ ∂H) = ∂²g/(∂H ∂σ) proves direct and inverse magnetomechanical reciprocity in one line (our own).

**Wikipedia:** [Magnetostriction](https://en.wikipedia.org/wiki/Magnetostriction). It says: “Magnetostriction is a property of magnetic materials that causes them to change their shape or dimensions during the process of magnetization. The variation of materials' magnetization due to the applied magnetic field changes the magnetostrictive strain until reaching its saturation value, λ.”

**Sources:**

- G. A. Maugin, Continuum Mechanics of Electromagnetic Solids (1988)

### Osmotic pressure balances solvent chemical potential against stretch

**Remember:** Defining osmotic pressure Π = −Δμ<sub>s</sub> / v<sub>s</sub> balances solvent chemical potential directly against elastic network stress.

*True by definition.* Rank \#7771. MSC 74F20 (Mixture effects in solid mechanics), 74E40. arXiv cond-mat.soft, physics.chem-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Osmotic pressure Π = −(μ<sub>s</sub> − μ<sub>s</sub>⁰) / v<sub>s</sub> converts the chemical-potential drop of a mobile solvent (molar volume v<sub>s</sub>) in a polymer–solvent mixture into an equivalent mechanical pressure.

**Problem.** A swollen biphasic polymer network is in chemo-mechanical equilibrium with an external solvent bath if and only if its internal elastic network stress exactly balances the mixture osmotic pressure Π.

**How the definition helps.** Dividing chemical-potential difference by solvent molar volume puts thermodynamic mixing drive into stress units (Pa) (our own). Total mixture stress σ = σ<sub>el</sub> − Π I then makes traction-free equilibrium read simply σ<sub>el</sub> = Π I, uniting solution thermodynamics with solid elasticity (our own).

**Wikipedia:** [Osmotic pressure](https://en.wikipedia.org/wiki/Osmotic_pressure), [Flory–Huggins solution theory](https://en.wikipedia.org/wiki/Flory%E2%80%93Huggins_solution_theory). It says: “Osmotic pressure is the minimum pressure which needs to be applied to a solution to prevent the inward flow of its pure solvent across a semipermeable membrane.”

**Sources:**

- M. Doi, Soft Matter Physics (2013)

### Chemical threshold K<sub>Iscc</sub> governs stress corrosion cracking

**Remember:** Corrosive species lower crack-tip surface energy, creating a subcritical threshold K<sub>Iscc</sub> ≪ K<sub>Ic</sub> for sustained crack growth.

*True by definition.* Rank \#9605. MSC 74F25 (Chemical and reactive effects in solid mechanics), 74R10. arXiv cond-mat.mtrl-sci, physics.chem-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The stress corrosion cracking threshold K<sub>Iscc</sub> is the minimum mode-I stress intensity factor above which chemically assisted subcritical crack propagation occurs in a given solid–environment pair.

**Problem.** Ductile alloys loaded statically far below their dry fracture toughness K<sub>Ic</sub> can still suffer slow, self-sustaining fracture whenever K<sub>I</sub> &gt; K<sub>Iscc</sub>, with plateau growth speed controlled by reactive species diffusion to the crack tip.

**How the definition helps.** Chemisorption or anodic dissolution at the crack tip reduces the effective bond-rupture work γ<sub>eff</sub>, lowering the critical Griffith energy threshold from K<sub>Ic</sub> down to K<sub>Iscc</sub> (our own). Above K<sub>Iscc</sub>, Fickian transport of corrosive species caps reaction speed, creating a stress-independent velocity plateau before rapid failure at K<sub>Ic</sub> (our own).

**Wikipedia:** [Stress corrosion cracking](https://en.wikipedia.org/wiki/Stress_corrosion_cracking), [Fick's laws of diffusion](https://en.wikipedia.org/wiki/Fick%27s_laws_of_diffusion). It says: “Stress corrosion cracking (SCC) is the growth of crack formation in a corrosive environment. It can lead to unexpected and sudden failure of normally ductile metal alloys subjected to a tensile stress, especially at elevated temperature.”

**Sources:**

- R. P. Wei, Fracture Mechanics: Integration of Mechanics, Materials Science and Chemistry (2010)

### Thermal strain split shows free heating is unstressed

**Remember:** Subtracting free thermal strain αΔT I from total strain shows unconstrained linear heating is stress-free.

*True by definition.* Rank \#12781. MSC 74F05 (Thermal effects in solid mechanics), 74B05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Duhamel–Neumann thermoelastic law defines elastic strain as total strain minus free thermal expansion, ε<sub>el</sub> = ε − α ΔT I, and computes stress from ε<sub>el</sub> via Hooke’s law: σ = C : (ε − α ΔT I).

**Problem.** A homogeneous isotropic unconstrained solid subjected to any spatially linear temperature field ΔT(x) expands smoothly with identically zero thermal stress.

**How the definition helps.** Setting ε = α ΔT I makes ε<sub>el</sub> = 0 and hence σ = 0 everywhere (our own). Because a linear temperature field produces a strain whose second derivatives vanish, Saint-Venant compatibility holds identically and an exact stress-free displacement exists (our own).

**Wikipedia:** [Thermal stress](https://en.wikipedia.org/wiki/Thermal_stress). It says: “In mechanics and thermodynamics, thermal stress is mechanical stress created by any change in temperature of a material.”

**Sources:**

- B. A. Boley and J. H. Weiner, Theory of Thermal Stresses (1960)

### Galerkin orthogonality discretizes non-variational PDEs

**Remember:** Forcing the equilibrium residual orthogonal to every test basis function turns any weak PDE into a finite matrix.

*Makes the theorem clean to state or prove.* Rank \#2274. MSC 74G10 (Analytic approximation of solutions (perturbation methods, asymptotic methods, series, etc.) of equilibrium problems in solid mechanics), 74G15. arXiv math.NA, math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Galerkin method seeks an approximate displacement u<sub>h</sub> in a finite-dimensional subspace V<sub>h</sub> such that the weak residual satisfies a(u<sub>h</sub>, v<sub>h</sub>) = ℓ(v<sub>h</sub>) for every test function v<sub>h</sub> in V<sub>h</sub>.

**Problem.** Any linear or nonlinear equilibrium boundary value problem in weak form—even with non-conservative loads lacking a potential energy—reduces to a finite algebraic system with error orthogonal to V<sub>h</sub>.

**How the definition helps.** Subtracting the discrete and continuous weak equations yields a(u − u<sub>h</sub>, v<sub>h</sub>) = 0 for all v<sub>h</sub> ∈ V<sub>h</sub> directly from linearity (our own). Requiring orthogonality rather than energy minimization extends discretization seamlessly to follower forces and coupled multiphysics (our own).

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “Galerkin methods are a family of methods for converting a continuous operator problem, such as a differential equation, commonly in a weak formulation, to a discrete problem by applying linear constraints determined by finite sets of basis functions.”

**Sources:**

- T. J. R. Hughes, The Finite Element Method (2000)

### Rayleigh–Ritz minimization gives monotonic stiffness bounds

**Remember:** Minimizing potential energy over a finite trial subspace yields symmetric matrices and upper energy bounds.

*True by definition.* Rank \#3194. MSC 74G10 (Analytic approximation of solutions (perturbation methods, asymptotic methods, series, etc.) of equilibrium problems in solid mechanics), 74G65. arXiv math.NA, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Rayleigh–Ritz method restricts the total potential energy functional Π(u) to a finite-dimensional subspace V<sub>N</sub> = span{φ<sub>1</sub>, …, φ<sub>N</sub>} of kinematically admissible displacement fields.

**Problem.** The Rayleigh–Ritz minimizer u<sub>N</sub> satisfies a symmetric positive-definite linear system Ku = f whose strain energy never exceeds the true equilibrium strain energy and increases monotonically as basis functions are added.

**How the definition helps.** Because the true minimizer searches over all of V while V<sub>N</sub> ⊂ V<sub>M</sub> ⊂ V are nested subspaces, the minimum energy values satisfy Π(u) ≤ Π(u<sub>M</sub>) ≤ Π(u<sub>N</sub>) directly by definition of infimum (our own). The practical work is choosing trial functions satisfying essential boundary conditions that approximate the true deformation well (our own).

**Wikipedia:** [Rayleigh–Ritz method](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Ritz_method). It says: “The Rayleigh–Ritz method is a direct numerical method of approximating eigenvalues, which originated in the context of solving physical boundary-value problems.”

**Sources:**

- J. N. Reddy, Energy Principles and Variational Methods in Applied Mechanics (2002)

### Direct stiffness assembly builds global structural equilibrium

**Remember:** Adding local element stiffness matrices by shared nodal indices automatically enforces global force balance.

*True by definition.* Rank \#3823. MSC 74G15 (Numerical approximation of solutions of equilibrium problems in solid mechanics), 74S05. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The direct stiffness method models a structure as elements meeting at nodes, computes each element’s local stiffness matrix K<sub>e</sub> mapping nodal displacements to nodal forces, and sums them into a global stiffness matrix K.

**Problem.** Solving K U = F after imposing support displacements yields exact nodal equilibrium and member forces for arbitrary statically indeterminate trusses, frames, and finite-element meshes.

**How the definition helps.** Because global strain energy is the sum of element strain energies ½∑ U<sub>e</sub><sup>T</sup> K<sub>e</sub> U<sub>e</sub>, differentiating with respect to each shared nodal displacement automatically adds all incident member forces at that node (our own). Connectivity tables then turn arbitrarily complex geometries into sparse symmetric linear algebra (our own).

**Wikipedia:** [Direct stiffness method](https://en.wikipedia.org/wiki/Direct_stiffness_method). It says: “In applying the method, the system must be modeled as a set of simpler, idealized elements interconnected at the nodes. The material stiffness properties of these elements are then, through linear algebra, compiled into a single matrix equation which governs the behaviour of the entire idealized structure.”

**Sources:**

- O. C. Zienkiewicz, R. L. Taylor, and J. Z. Zhu, The Finite Element Method (2013)

### Complementary energy gives displacement

**Remember:** Complementary energy U\*(F) = max<sub>q</sub>(Fq − U(q)) is the Legendre dual whose force derivative returns displacement.

*True by definition.* Rank \#4424. MSC 74G65 (Energy minimization in equilibrium problems in solid mechanics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let U(q) be the stored energy at displacement q, with force F = U′(q). The complementary energy at load F is the maximum of Fq − U(q) over the chosen displacement interval, the Legendre transform of U.

**Problem.** Suppose U is twice continuously differentiable with U″ &gt; 0 on an open interval. For loads in the range of U′ there, the derivative of complementary energy equals the displacement.

**How the definition helps.** At the maximizing displacement F = U′(q), so the terms from the change of q cancel and the derivative in F is q (our own). Strict convexity makes the maximizer unique (our own). Writing stored energy directly in F instead gives the wrong answer: for F = q³ its derivative is q/3 (our own).

**Wikipedia:** [Castigliano's method](https://en.wikipedia.org/wiki/Castigliano%27s_method). It says: “If the force-displacement curve is nonlinear then the complementary strain energy needs to be used instead of strain energy.”

**Sources:** none listed.

### Positive strain energy enforces Kirchhoff uniqueness

**Remember:** Subtracting two linear elastic equilibria leaves zero boundary work, forcing zero strain energy and rigid motion.

*True by definition.* Rank \#4454. MSC 74G30 (Uniqueness of solutions of equilibrium problems in solid mechanics), 74B05. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Kirchhoff’s uniqueness framework in linear elasticity assumes infinitesimal strains, linear stress-strain laws σ = C ε, and a strictly positive-definite elasticity tensor C so σ:ε &gt; 0 for every nonzero symmetric strain ε.

**Problem.** Two smooth solutions of linear elastic equilibrium with identical body forces and mixed displacement-traction boundary data have identical stress and strain everywhere and differ at most by a rigid displacement.

**How the definition helps.** By linearity, the difference w = u₁ − u₂ solves the homogeneous problem with zero body force and zero work on every boundary point (either w = 0 or σ(w)n = 0) (our own). Clapeyron’s identity then gives ∫ σ(w):ε(w) dV = 0, and strict positive definiteness forces ε(w) ≡ 0 (our own).

**Wikipedia:** [Linear elasticity](https://en.wikipedia.org/wiki/Linear_elasticity). It says: “The fundamental assumptions of linear elasticity are infinitesimal strains — meaning, "small" deformations — and linear relationships between the components of stress and strain — hence the "linear" in its name.”

**Sources:**

- M. E. Gurtin, The Linear Theory of Elasticity (1972)

### Kirsch’s hole harmonics fix stress concentration at 3

**Remember:** Splitting uniaxial tension into 1 and cos(2θ) polar harmonics fixes the rim stress of any circular hole at 3σ<sub>∞</sub>.

*True by definition.* Rank \#6059. MSC 74G70 (Stress concentrations, singularities in solid mechanics), 74G05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Kirsch equations give the exact polar-coordinate linear-elastic stress field around a traction-free circular hole of radius a in an infinite plate under remote uniaxial tension σ<sub>∞</sub>.

**Problem.** Regardless of hole radius a or elastic moduli, the hoop stress at the equator of a circular hole under uniaxial tension peaks at exactly σ\_θ = 3σ<sub>∞</sub> (stress concentration factor K<sub>t</sub> = 3) and equals −σ<sub>∞</sub> at the poles.

**How the definition helps.** In polar coordinates, remote uniaxial tension decomposes cleanly into an axisymmetric mode plus a single cos(2θ) harmonic, each matched by two decaying r<sup>-2</sup> and r<sup>-4</sup> Michell terms (our own). Evaluating σ\_θ = σ<sub>∞</sub>(1 − 2 cos 2θ) at r = a immediately yields 3σ<sub>∞</sub> at θ = ±π/2 (our own).

**Wikipedia:** [Kirsch equations](https://en.wikipedia.org/wiki/Kirsch_equations). It says: “The Kirsch equations describe the elastic stresses around a hole in an infinite plate under one directional tension. They are named after Ernst Gustav Kirsch.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Maximum principle pushes peak shear stress to the rim

**Remember:** Subharmonicity of squared torsion shear stress \|∇φ\|² forces peak shear onto the shaft’s outer boundary.

*True by definition.* Rank \#7799. MSC 74G45 (Bounds for solutions of equilibrium problems in solid mechanics), 74G55. arXiv math.AP, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A function satisfies the maximum principle on a domain D if its differential inequality (such as Δu ≥ 0 for subharmonic functions) prevents any strict interior local maximum, forcing extrema onto ∂D.

**Problem.** In a homogeneous isotropic prismatic bar under pure Saint-Venant torsion, the maximum shear stress magnitude occurs strictly on the boundary of the cross section and never in the interior.

**How the definition helps.** Because Prandtl’s stress function satisfies Δφ = −2Gθ, a direct calculation shows Δ(\|∇φ\|²) = 2\|D²φ\|² ≥ 0, making squared shear stress \|∇φ\|² subharmonic (our own). The maximum principle then immediately places peak shear—and initial torsional yielding—on the outer perimeter (our own).

**Wikipedia:** [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle). It says: “Solutions of a partial differential equation (or, more generally, of a differential inequality) in a domain D are said to satisfy the maximum principle if they achieve their maxima at the boundary of D.”

**Sources:**

- I. S. Sokolnikoff, Mathematical Theory of Elasticity (1956)

### Self-equilibrated end loads decay exponentially

**Remember:** Splitting end loads into resultant force-moment plus a self-equilibrated residual yields exponential decay.

*Makes the theorem clean to state or prove.* Rank \#8620. MSC 74G50 (Saint-Venant's principle), 74G45. arXiv math.AP, physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Two traction distributions on a small end face of an elastic cylinder are statically equivalent if their difference is self-equilibrated, meaning its net force and net torque both vanish.

**Problem.** In a long linear elastic cylinder with traction-free lateral sides and a self-equilibrated load on one end, the strain energy stored beyond distance z from the loaded end decays exponentially in z.

**How the definition helps.** Zero resultant force and moment let cross-sectional slices be controlled by Poincaré–Korn inequalities without rigid-body drift (our own). Bounding the tail energy E(z) by −c E′(z) then integrates immediately to exponential decay (our own).

**Wikipedia:** [Saint-Venant's principle](https://en.wikipedia.org/wiki/Saint-Venant%27s_principle). It says: “the difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from load.”

**Sources:**

- R. A. Toupin, Saint-Venant's principle, Arch. Ration. Mech. Anal. 18 (1965)
- J. K. Knowles, On Saint-Venant's principle in the two-dimensional linear theory of elasticity, Arch. Ration. Mech. Anal. 21 (1966)

### Axisymmetric cylinder equilibrium yields Lamé stresses

**Remember:** Rotational symmetry collapses thick-walled cylinder equilibrium into radial ODEs giving σ = A ± B/r².

*True by definition.* Rank \#8649. MSC 74G05 (Explicit solutions of equilibrium problems in solid mechanics), 74B05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An axisymmetric cylinder stress state assumes all displacements are purely radial u<sub>r</sub>(r) and all stresses depend only on radius r, splitting into radial stress σ<sub>r</sub>, hoop stress σ\_θ, and axial stress σ<sub>z</sub>.

**Problem.** In a homogeneous isotropic thick-walled cylinder under internal and external pressures, the radial and hoop stresses take the exact Lamé form σ<sub>r</sub> = A − B/r² and σ\_θ = A + B/r².

**How the definition helps.** Rotational symmetry kills shear stresses and angular derivatives, reducing equilibrium and compatibility to d(r σ<sub>r</sub>)/dr = σ\_θ and a single Euler ODE in r (our own). Its two integration constants A and B are fixed algebraically by the inner and outer boundary pressures (our own).

**Wikipedia:** [Cylinder stress](https://en.wikipedia.org/wiki/Cylinder_stress). It says: “In mechanics, a cylinder stress is a stress distribution with rotational symmetry; that is, which remains unchanged if the stressed object is rotated about some fixed axis.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Incompatible eigenstrains lock in self-equilibrated stress

**Remember:** Unloaded solids retain nonzero residual stresses whenever plastic or thermal eigenstrains violate compatibility.

*Rules out counterexamples.* Rank \#9629. MSC 74G55 (Qualitative behavior of solutions of equilibrium problems in solid mechanics), 74A05. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Residual stress is a self-equilibrated internal stress field (div σ = 0 inside, σn = 0 on ∂Ω) that persists in an unloaded body because total strain splits into an elastic part plus an incompatible plastic, thermal, or phase-change eigenstrain.

**Problem.** An unloaded elastic body has nonzero residual stress if and only if its inelastic eigenstrain field fails Saint-Venant compatibility, and every residual stress averages to zero net force and moment on any cut.

**How the definition helps.** Because total strain must come from a single-valued displacement field, an incompatible eigenstrain forces a compensating incompatible elastic strain and hence nonzero stress σ = C(ε − ε\*) (our own). Integrating div σ = 0 over any sub-body with traction-free boundary proves tensile and compressive zones must balance globally (our own).

**Wikipedia:** [Residual stress](https://en.wikipedia.org/wiki/Residual_stress). It says: “In materials science and solid mechanics, residual stresses are stresses that remain in a solid material after the original cause of the stresses has been removed.”

**Sources:**

- T. Mura, Micromechanics of Defects in Solids (1987)

### Tangent modulus predicts inelastic column buckling

**Remember:** Replacing Young’s modulus E by local stress-strain slope E<sub>t</sub> captures inelastic buckling beyond yield.

*Makes the theorem clean to state or prove.* Rank \#10644. MSC 74G60 (Bifurcation and buckling), 74C05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The tangent modulus E<sub>t</sub> = dσ/dε is the instantaneous slope of the uniaxial stress-strain curve at the current compressive stress, coinciding with Young’s modulus E below the proportional limit and dropping during plastic hardening.

**Problem.** In Shanley’s inelastic column buckling theory, bifurcation first becomes possible at the Engesser tangent-modulus load P<sub>t</sub> = π² E<sub>t</sub> I / L², resolving the paradox of elastic overestimation for stocky columns.

**How the definition helps.** If axial load continues to increase simultaneously with infinitesimal bending so no fiber unloads elastically, every cross-section fiber follows incremental stiffness E<sub>t</sub> (our own). Substituting E<sub>t</sub> for E in Euler’s differential equation immediately yields P<sub>t</sub> as the exact lower bound for plastic bifurcation (our own).

**Wikipedia:** [Tangent modulus](https://en.wikipedia.org/wiki/Tangent_modulus). It says: “In solid mechanics, the tangent modulus is the slope of the stress–strain curve at any specified stress or strain. Below the proportional limit (the limit of the linear elastic regime) the tangent modulus is equivalent to Young's modulus.”

**Sources:**

- Z. P. Bažant and L. Cedolin, Stability of Structures (2010)

### Effective length unifies buckling loads

**Remember:** Effective length L<sub>e</sub> is the half-wavelength of the buckling moment, unifying all column loads as π²EI/L<sub>e</sub>².

*Makes the theorem clean to state or prove.* Rank \#11352. MSC 74G60 (Bifurcation and buckling). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an ideal straight uniform column under axial compression, the first buckling mode has a sinusoidal bending moment. The effective length is half its wavelength, the gap between consecutive zeros, extending the sinusoid past the ends if needed.

**Problem.** For an ideal slender column, the first buckling load equals π² times bending stiffness divided by effective length squared. Clamping both ends gives four times the load for two pinned ends when all other properties agree.

**How the definition helps.** The column equation makes the moment a sinusoid with wave number √(load / bending stiffness), so a half-wavelength gives the stated formula (our own). Pinned ends give effective length equal to the column length and clamped ends give half of it, hence four times the load (our own).

**Wikipedia:** [Buckling](https://en.wikipedia.org/wiki/Buckling). It says: “the distance between inflection points on the displacement curve of the deflected column”

**Sources:** none listed.

### Torsion constant collapses 3D bar twist to one scalar

**Remember:** Factoring axial warping from uniform twist collapses 3D prismatic torsion into torque T = G J θ.

*True by definition.* Rank \#11376. MSC 74G50 (Saint-Venant's principle), 74K10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Saint-Venant torsion constant J of a prismatic cross section is the geometric factor (units of length⁴) relating applied torque T to twist per unit length θ via T = G J θ, accounting for out-of-plane warping.

**Problem.** Away from end-loading boundary layers governed by Saint-Venant’s principle, every uniform elastic bar of arbitrary cross section twists linearly as θ = T/(GJ), with J strictly below the polar moment of inertia unless the section is circular.

**How the definition helps.** Saint-Venant’s semi-inverse ansatz separates uniform twist θ from a 2D harmonic warping function ψ(x, y), integrating shear stresses over the cross section into the single geometric integral J (our own). Only circular sections have zero warping and J = I<sub>p</sub>; open thin-walled sections warp heavily and lose stiffness as t³ (our own).

**Wikipedia:** [Torsion constant](https://en.wikipedia.org/wiki/Torsion_constant). It says: “The torsion constant or torsion coefficient is a geometrical property of a bar's cross-section. It is involved in the relationship between angle of twist and applied torque along the axis of the bar, for a homogeneous linear elastic bar.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Prandtl’s potential reduces torsion to Poisson

**Remember:** Prandtl’s scalar φ gives shear stresses (φ<sub>y</sub>, −φ<sub>x</sub>) and turns 3D shaft torsion into ∇²φ = −2Gθ with φ = 0 on ∂Ω.

*True by definition.* Rank \#12129. MSC 74G05 (Explicit solutions of equilibrium problems in solid mechanics), 74B05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For uniform torsion of a cylindrical bar with cross section Ω and twist rate θ, the Prandtl stress function φ(x, y) defines shear stresses σ<sub>xz</sub> = ∂φ/∂y and σ<sub>yz</sub> = −∂φ/∂x with φ = 0 on the traction-free boundary ∂Ω.

**Problem.** In a simply connected prismatic bar under pure torsion, φ solves the 2D Poisson equation ∇²φ = −2Gθ with zero Dirichlet boundary data, and the total torque equals 2∫\_Ω φ dA.

**How the definition helps.** Defining shear stress as the rotated gradient of φ satisfies equilibrium ∂σ<sub>xz</sub>/∂x + ∂σ<sub>yz</sub>/∂y = 0 identically and forces φ constant along the unloaded boundary (our own). Compatibility then yields ∇²φ = −2Gθ, and integration by parts turns torque into twice the volume under φ (our own).

**Wikipedia:** [Stress functions](https://en.wikipedia.org/wiki/Stress_functions), [Torsion (mechanics)](https://en.wikipedia.org/wiki/Torsion_%28mechanics%29). It says: “Stress functions are derived as special cases of this Beltrami stress tensor which, although less general, sometimes will yield a more tractable method of solution for the elastic equations.”

**Sources:**

- S. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Southwell’s plot extracts buckling load linearly

**Remember:** Plotting deflection δ against δ/P turns near-buckling hyperbolas into a straight line of inverse slope P<sub>cr</sub>.

*Makes the theorem clean to state or prove.* Rank \#12146. MSC 74G60 (Bifurcation and buckling), 74G10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Southwell plot graphs lateral deflection δ of an imperfect compressed column against the ratio δ/P (deflection divided by axial load P) in the subcritical regime P &lt; P<sub>cr</sub>.

**Problem.** Near its first buckling mode, any slightly imperfect elastic column follows δ = δ₀ / (P<sub>cr</sub>/P − 1), so plotting δ versus δ/P yields a straight line whose slope is exactly the critical buckling load P<sub>cr</sub>.

**How the definition helps.** Multiplying the hyperbolic amplification law δ(P<sub>cr</sub>/P − 1) = δ₀ through by P/P<sub>cr</sub> rearranges it directly into δ = P<sub>cr</sub>(δ/P) − δ₀ (our own). Measuring slope well below collapse therefore determines P<sub>cr</sub> nondestructively without knowing the initial imperfection δ₀ (our own).

**Wikipedia:** [Southwell plot](https://en.wikipedia.org/wiki/Southwell_plot). It says: “The Southwell plot is a graphical method of determining experimentally a structure's critical load, without needing to subject the structure to near-critical loads.”

**Sources:**

- Z. P. Bažant and L. Cedolin, Stability of Structures (2010)

### Hamilton’s stationary action derives all elastodynamic PDEs

**Remember:** Setting δ∫(T − Π) dt = 0 yields exact elastodynamic PDEs and natural traction boundary conditions automatically.

*True by definition.* Rank \#1129. MSC 74H80 (Energy minimization in dynamical problems in solid mechanics), 70S05. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Hamilton’s principle defines the action S\[u\] = ∫<sub>t₁</sub><sup>t₂</sup> (T\[u̇\] − Π\[u\]) dt as the time integral of kinetic energy minus total potential energy over admissible displacement histories fixed at t₁ and t₂.

**Problem.** A smooth displacement history satisfies the elastodynamic equations of motion ρ u<sub>tt</sub> = div σ + b inside Ω and σn = t on the free boundary if and only if it makes the action S\[u\] stationary.

**How the definition helps.** Integrating δS = 0 by parts once in time transfers ∂<sub>t</sub> off δu onto ρ u̇, while integrating by parts in space transfers ∇ onto σ (our own). Arbitrary interior and free-boundary variations δu then force both the dynamic PDE and natural traction conditions simultaneously (our own).

**Wikipedia:** [Hamilton's principle](https://en.wikipedia.org/wiki/Hamilton%27s_principle). It says: “In physics, Hamilton's principle is William Rowan Hamilton's formulation of the principle of stationary action. It states that the dynamics of a physical system are determined by a variational problem for a functional based on a single function, the Lagrangian”

**Sources:**

- J. N. Reddy, Energy Principles and Variational Methods in Applied Mechanics (2002)

### Lyapunov functions certify stability without solving ODEs

**Remember:** A positive-definite energy function nonincreasing along orbits certifies stability without integrating ODEs.

*True by definition.* Rank \#1598. MSC 74H55 (Stability of dynamical problems in solid mechanics), 34D20, 70H14. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Lyapunov function V(z) near an equilibrium z<sub>e</sub> is a continuously differentiable function with V(z<sub>e</sub>) = 0, V(z) &gt; 0 for z ≠ z<sub>e</sub>, and orbital derivative V̇(z) ≤ 0 along all trajectories.

**Problem.** If an elastic equilibrium is a strict local minimum of total potential energy Π (the Lagrange–Dirichlet criterion), then total mechanical energy T + Π acts as a Lyapunov function guaranteeing Lyapunov stability.

**How the definition helps.** Compact sublevel sets {T + Π ≤ c} shrink continuously to the equilibrium as c → 0, and V̇ ≤ 0 forbids any trajectory from ever escaping its initial energy bowl (our own). Stability is thus proved directly from static potential curvature without solving the nonlinear dynamics (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “In simple terms, if the solutions that start out near an equilibrium point xe stay near xe forever, then xe is Lyapunov stable.”

**Sources:**

- H. K. Khalil, Nonlinear Systems (2002)

### Rayleigh’s quotient brackets fundamental frequency tightly

**Remember:** Stationarity of R(u) = (u<sup>T</sup> K u)/(u<sup>T</sup> M u) makes O(ε) mode-shape guesses yield O(ε²) upper bounds on ω₁².

*True by definition.* Rank \#2653. MSC 74H05 (Explicit solutions of dynamical problems in solid mechanics), 74H45. arXiv physics.class-ph, math.SP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Rayleigh quotient R(u) = (u<sup>T</sup> K u) / (u<sup>T</sup> M u) divides maximum elastic strain energy by reference kinetic energy for any nonzero kinematically admissible displacement shape u.

**Problem.** For any conservative elastic structure, R(u) is always ≥ ω₁² (the squared fundamental frequency) and is stationary at every normal mode, so first-order shape errors cause only second-order frequency errors.

**How the definition helps.** Expanding u = ∑ c<sub>k</sub> φ<sub>k</sub> in M-orthonormal normal modes turns R(u) into the weighted average (∑ c<sub>k</sub>² ω<sub>k</sub>²)/(∑ c<sub>k</sub>²) ≥ ω₁² immediately (our own). Perturbing u = φ₁ + ε v gives no linear ε term by orthogonality, leaving only an O(ε²) excess (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “It can be shown that, for a given matrix, the Rayleigh quotient reaches its minimum value λmin (the smallest eigenvalue of M) when x is vmin (the corresponding eigenvector).”

**Sources:**

- L. Meirovitch, Principles and Techniques of Vibrations (1997)

### Poincaré sections turn driven dynamics into discrete maps

**Remember:** Sampling a driven beam once per cycle collapses continuous orbits into a 2D map revealing strange attractors.

*Makes the theorem clean to state or prove.* Rank \#3214. MSC 74H65 (Chaotic behavior of solutions to dynamical problems in solid mechanics), 37E99. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Poincaré map (stroboscopic section for T-periodic forcing) records the state (u(nT), u̇(nT)) of a continuous dynamical system each time a trajectory pierces a transverse phase-space hypersurface.

**Problem.** Continuous periodic, subharmonic, quasiperiodic, and chaotic vibrations of a forced elastic oscillator map cleanly to fixed points, finite k-cycles, closed invariant curves, and fractal strange attractors in one lower dimension.

**How the definition helps.** Modding out the periodic drive phase removes one continuous dimension while preserving all stability multipliers and topological invariants of orbits (our own). Tangled 3D phase trajectories immediately clarify into crisp 2D geometric portraits (our own).

**Wikipedia:** [Poincaré map](https://en.wikipedia.org/wiki/Poincar%C3%A9_map). It says: “A Poincaré map can be interpreted as a discrete dynamical system with a state space that is one dimension smaller than the original continuous dynamical system.”

**Sources:**

- F. C. Moon, Chaotic and Fractal Dynamics (1992)

### Grönwall’s inequality proves uniqueness with active loads

**Remember:** Bounding energy growth by dE/dt ≤ C E forces E(t) ≤ E(0) e<sup>Ct</sup>, proving uniqueness even without conservation.

*True by definition.* Rank \#3856. MSC 74H25 (Uniqueness of solutions of dynamical problems in solid mechanics), 34A12. arXiv math.AP, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Grönwall’s inequality bounds any nonnegative function E(t) satisfying the differential inequality E′(t) ≤ α(t) E(t) by E(t) ≤ E(0) exp(∫₀ᵗ α(s) ds).

**Problem.** In elastodynamics with Lipschitz nonlinearities, non-conservative follower loads, or time-varying stiffness, two solutions with identical initial data must coincide on their entire interval of existence.

**How the definition helps.** When energy is not conserved, differentiating the difference energy E(t) of two solutions still yields E′(t) ≤ C E(t) via Cauchy–Schwarz and Lipschitz bounds (our own). Multiplying by the integrating factor e<sup>-Ct</sup> immediately forces E(t) ≡ 0 whenever E(0) = 0 (our own).

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “Grönwall's inequality is an important tool to obtain various estimates in the theory of ordinary and stochastic differential equations. In particular, it provides a comparison theorem that can be used to prove uniqueness of a solution to the initial value problem”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### Newmark-beta averaging stabilizes structural time stepping

**Remember:** Newmark averaging with γ = ½, β = ¼ yields unconditional stability and second-order accuracy in dynamics.

*True by definition.* Rank \#3893. MSC 74H15 (Numerical approximation of solutions of dynamical problems in solid mechanics), 65L06, 74S20. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Newmark-beta family integrates M ü + C u̇ + K u = F(t) using weighted-average step updates u̇<sub>n+1</sub> = u̇<sub>n</sub> + Δt\[(1−γ)ü<sub>n</sub> + γ ü<sub>n+1</sub>\] and u<sub>n+1</sub> = u<sub>n</sub> + Δt u̇<sub>n</sub> + Δt²\[(½−β)ü<sub>n</sub> + β ü<sub>n+1</sub>\].

**Problem.** For linear structural dynamics, Newmark integration is unconditionally stable whenever 2β ≥ γ ≥ ½ and achieves second-order accuracy with zero numerical damping at the trapezoidal choice γ = ½, β = ¼.

**How the definition helps.** Projecting the update onto each undamped normal mode yields a 2×2 amplification matrix whose spectral radius stays ≤ 1 for all Δt whenever 2β ≥ γ ≥ ½ (our own). Implicit time stepping therefore bypasses stiff fine-mesh CFL limits in structural FEA (our own).

**Wikipedia:** [Newmark-beta method](https://en.wikipedia.org/wiki/Newmark-beta_method). It says: “The Newmark-beta method is a method of numerical integration used to solve certain differential equations. It is widely used in numerical evaluation of the dynamic response of structures and solids such as in finite element analysis to model dynamic systems.”

**Sources:**

- T. J. R. Hughes, The Finite Element Method (2000)

### Cubic stiffness bends Duffing resonance into amplitude jumps

**Remember:** Cubic nonlinearity βx³ tilts the frequency-response peak so sweeps suffer saddle-node hysteresis and sudden jumps.

*True by definition.* Rank \#5187. MSC 74H60 (Dynamical bifurcation of solutions to dynamical problems in solid mechanics), 74H45. arXiv nlin.CD, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Duffing oscillator ẍ + δ ẋ + α x + β x³ = γ cos(ωt) is the canonical single-mode model of a clamped elastic beam or plate with geometric mid-plane stretching nonlinearity β x³.

**Problem.** For sufficient forcing γ, the steady-state amplitude curve bends over itself to create three coexisting periodic responses (two stable, one unstable), causing discontinuous upward and downward jump resonances as frequency is swept.

**How the definition helps.** First-order harmonic balance reduces the periodic response to a cubic polynomial in squared amplitude A² as a function of detuning ω − ω₀ (our own). Two fold (saddle-node) points where dω/dA = 0 immediately bound the frequency hysteresis interval cleanly (our own).

**Wikipedia:** [Duffing equation](https://en.wikipedia.org/wiki/Duffing_equation). It says: “Moreover, the Duffing system presents in the frequency response the jump resonance phenomenon that is a sort of frequency hysteresis behaviour.”

**Sources:**

- A. H. Nayfeh and D. T. Mook, Nonlinear Oscillations (1979)

### Conserved elastic energy ensures dynamic uniqueness

**Remember:** Summing kinetic ½ρ\|u̇\|² and positive strain energy ½σ:ε yields a conserved quadratic invariant proving uniqueness.

*True by definition.* Rank \#7824. MSC 74H25 (Uniqueness of solutions of dynamical problems in solid mechanics), 74H55. arXiv math.AP, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The total elastodynamic energy E(t) = ∫\_Ω \[½ρ\|u̇\|² + ½ε(u):C:ε(u)\] dV sums kinetic energy and positive-definite elastic strain energy over the body.

**Problem.** For a linear elastic body with positive density ρ and positive-definite stiffness C, any initial-boundary value problem with prescribed initial displacement, initial velocity, and boundary displacement or traction has at most one smooth solution.

**How the definition helps.** The difference w of two solutions satisfies homogeneous equations and boundary data, so differentiating E(w) and integrating by parts gives dE/dt = 0 (our own). Since E(0) = 0 and both terms are nonnegative, ẇ = 0 and ε(w) = 0 for all time, forcing w ≡ 0 (our own).

**Wikipedia:** [Elastic energy](https://en.wikipedia.org/wiki/Elastic_energy). It says: “The essence of elasticity is reversibility. Forces applied to an elastic material transfer energy into the material which, upon yielding that energy to its surroundings, can recover its original shape.”

**Sources:**

- J. E. Marsden and T. J. R. Hughes, Mathematical Foundations of Elasticity (1983)

### Modal frequency responses identify structural eigenmodes

**Remember:** Transfer residues of H(ω) = ∑ φ<sub>r</sub> φ<sub>r</sub><sup>T</sup>/(ω<sub>r</sub>² − ω² + 2iζ<sub>r</sub> ω<sub>r</sub> ω) recover eigenmodes from measured peaks.

*True by definition.* Rank \#8682. MSC 74H75 (Inverse problems in dynamical solid mechanics), 74H45. arXiv physics.class-ph, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Experimental modal analysis measures the frequency response function matrix H(ω) relating harmonic input forces at actuator points to output accelerations or displacements across sensor locations.

**Problem.** Fitting the rational partial-fraction poles and residues of a single row or column of H(ω) recovers all natural frequencies ω<sub>r</sub>, damping ratios ζ<sub>r</sub>, and global mode shapes φ<sub>r</sub> of a linear elastic structure.

**How the definition helps.** Because the dynamic stiffness (K − ω² M + iω C) is symmetric, H(ω) decomposes into rank-one outer products φ<sub>r</sub> φ<sub>r</sub><sup>T</sup> divided by scalar resonant denominators (our own). Measuring one column (fixed shaker, roving sensors) or one row (roving hammer, fixed sensor) therefore determines every mode shape by reciprocity (our own).

**Wikipedia:** [Modal analysis](https://en.wikipedia.org/wiki/Modal_analysis). It says: “Modal analysis is the study of the dynamic properties of systems in the frequency domain. It consists of mechanically exciting a studied component in such a way to target the modeshapes of the structure, and recording the vibration data with a network of sensors.”

**Sources:**

- D. J. Ewins, Modal Testing: Theory, Practice and Application (2000)

### Dunkerley’s trace bound gives safe lower frequency estimates

**Remember:** Summing flexibility-matrix diagonal terms tr(K⁻¹M) = ∑ 1/ω<sub>k</sub>² gives a guaranteed lower bound on ω₁.

*True by definition.* Rank \#12156. MSC 74H45 (Vibrations in dynamical problems in solid mechanics), 74G45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Dunkerley’s formula approximates the fundamental natural frequency ω₁ of a multi-mass shaft or beam from individual single-mass frequencies ω<sub>ii</sub> via 1/ω<sub>D</sub>² = ∑<sub>i</sub> 1/ω<sub>ii</sub>².

**Problem.** For any conservative elastic structure with positive-definite stiffness and diagonal mass matrix, Dunkerley’s frequency ω<sub>D</sub> is a guaranteed conservative lower bound ω<sub>D</sub> ≤ ω₁ on the true fundamental critical speed.

**How the definition helps.** The eigenvalues of the dynamic flexibility matrix K⁻¹M are 1/ω₁², 1/ω₂², …, 1/ω<sub>n</sub>², so its matrix trace equals both ∑ 1/ω<sub>k</sub>² and ∑ m<sub>i</sub> α<sub>ii</sub> = ∑ 1/ω<sub>ii</sub>² (our own). Dropping all higher positive terms 1/ω<sub>k</sub>² (k ≥ 2) immediately yields 1/ω₁² ≤ ∑ 1/ω<sub>ii</sub>², complementing Rayleigh’s upper bound (our own).

**Wikipedia:** [Dunkerley's method](https://en.wikipedia.org/wiki/Dunkerley%27s_method). It says: “Dunkerley's method is used in mechanical engineering to determine the critical speed of a shaft-rotor system. Other methods include the Rayleigh–Ritz method.”

**Sources:**

- S. S. Rao, Mechanical Vibrations (2017)

### Rankine–Hugoniot jumps replace PDEs across elastic shocks

**Remember:** Integrating balance laws across a moving shock yields algebraic jumps U\[\[ε\]\] = −\[\[v\]\] and ρU\[\[v\]\] = −\[\[σ\]\].

*True by definition.* Rank \#1887. MSC 74J40 (Shocks and related discontinuities in solid mechanics), 35L67, 74M20. arXiv math.AP, physics.class-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Rankine–Hugoniot jump conditions relate the shock propagation speed U to the discontinuities \[\[ε\]\], \[\[v\]\], \[\[σ\]\], and \[\[e\]\] of strain, particle velocity, stress, and internal energy across a shock front.

**Problem.** Even though spatial derivatives blow up at a shock, integral mass, momentum, and energy balance remain exact, fixing shock speed uniquely as ρ U² = \[\[σ\]\]/\[\[ε\]\] (the Rayleigh-line slope).

**How the definition helps.** Integrating a conservation law ∂<sub>t</sub> q + ∂<sub>x</sub> f(q) = 0 over a shrinking space-time box straddling the shock curve x = s(t) replaces derivatives by boundary flux differences U\[\[q\]\] = \[\[f(q)\]\] (our own). Weak distributional balance thus turns discontinuous wave propagation into exact algebraic jump relations (our own).

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “The Rankine–Hugoniot conditions, also referred to as Rankine–Hugoniot jump conditions or Rankine–Hugoniot relations, describe the relationship between the states on both sides of a shock wave or a combustion wave (deflagration or detonation) in a one-dimensional flow in fluids or a one-dimensional deformation in solids.”

**Sources:**

- J. A. Zukas, High Velocity Impact Dynamics (1990)

### Group velocity governs dispersive elastic wave-packet transport

**Remember:** Differentiating the dispersion law ω(k) gives group velocity v<sub>g</sub> = ∇<sub>k</sub> ω, tracking wave-packet energy speed.

*True by definition.* Rank \#2301. MSC 74J05 (Linear waves in solid mechanics), 74K10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear elastic wave with dispersion relation ω = ω(k), the group velocity is the wavenumber gradient v<sub>g</sub> = ∇<sub>k</sub> ω(k), distinct from the phase velocity (ω/\|k\|) k̂ whenever ω is nonlinear in k.

**Problem.** In dispersive elastic waveguides such as Euler–Bernoulli beams (ω ∝ k²) or plates, localized wave packets and wave energy propagate at the group velocity v<sub>g</sub> (twice phase speed in beams) rather than phase speed.

**How the definition helps.** Superposing nearby wavenumbers around k₀ expands phase k·x − ω(k)t ≈ (k₀·x − ω₀t) + (k − k₀)·(x − ∇<sub>k</sub> ω(k₀) t) (our own). Constructive interference—stationary phase—therefore moves strictly along x = v<sub>g</sub> t, even while individual crests pass through the envelope at ω/k (our own).

**Wikipedia:** [Group velocity](https://en.wikipedia.org/wiki/Group_velocity). It says: “The group velocity of a wave is the velocity with which the overall envelope shape of the wave's amplitudes—known as the modulation or envelope of the wave—propagates through space.”

**Sources:**

- K. F. Graff, Wave Motion in Elastic Solids (1975)

### Euler’s elastica turns large rod bending into a pendulum

**Remember:** Parameterizing an inextensible rod by tangent angle θ(s) turns exact bending equilibrium into EI θ″ + P sin θ = 0.

*Makes the theorem clean to state or prove.* Rank \#3927. MSC 74K10 (Rods (beams, columns, shafts, arches, rings, etc.)), 74G60. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Euler’s elastica models a slender inextensible elastic rod of flexural rigidity EI by its centerline arc-length tangent angle θ(s), whose stored bending energy is ½EI ∫ (θ′(s))² ds.

**Problem.** Under end thrust P, the exact large-deflection equilibrium of an inextensible rod obeys the mathematical pendulum equation EI θ″ + P sin θ = 0 and integrates explicitly in Jacobi elliptic functions.

**How the definition helps.** Arc-length parameterization enforces inextensibility automatically without Lagrange multipliers, so curvature is simply κ = θ′ and horizontal projection is cos θ (our own). Taking the first variation of ∫\[½EI θ′² − P(1 − cos θ)\] ds immediately yields the pendulum ODE (our own).

**Wikipedia:** [Elastica theory](https://en.wikipedia.org/wiki/Elastica_theory). It says: “The elastica theory is a theory of mechanics of solid materials developed by Leonhard Euler that allows for very large scale elastic deflections of structures. Euler (1744) and Jakob Bernoulli developed the theory for elastic lines and studied buckling.”

**Sources:**

- A. E. H. Love, A Treatise on the Mathematical Theory of Elasticity (1927)

### Stoney’s bending law reads thin-film stress from curvature

**Remember:** Balancing film force against thick-substrate bending gives σ<sub>f</sub> = E<sub>s</sub> h<sub>s</sub>² κ/(6(1−ν<sub>s</sub>)h<sub>f</sub>) without film moduli.

*True by definition.* Rank \#5218. MSC 74K35 (Thin films), 74K20. arXiv cond-mat.mtrl-sci, physics.app-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a thin film of thickness h<sub>f</sub> bonded to a much thicker elastic substrate of thickness h<sub>s</sub> ≫ h<sub>f</sub>, Stoney’s model balances the film’s biaxial membrane force h<sub>f</sub> σ<sub>f</sub> against substrate plate bending curvature κ.

**Problem.** The average biaxial stress in a thin film equals σ<sub>f</sub> = E<sub>s</sub> h<sub>s</sub>² κ / (6(1 − ν<sub>s</sub>) h<sub>f</sub>), enabling optical wafer-curvature measurements of nanoscale film stress without knowing the film’s own elastic constants.

**How the definition helps.** Because h<sub>f</sub> ≪ h<sub>s</sub>, the film’s bending rigidity O(h<sub>f</sub>³) is negligible and the neutral plane sits at h<sub>s</sub>/2 from the film, creating bending moment M = (h<sub>s</sub>/2)(h<sub>f</sub> σ<sub>f</sub>) (our own). Equating M to the substrate’s biaxial plate moment E<sub>s</sub> h<sub>s</sub>³ κ / (12(1 − ν<sub>s</sub>)) solves for σ<sub>f</sub> in one algebraic step (our own).

**Wikipedia:** [Thin film](https://en.wikipedia.org/wiki/Thin_film). It says: “A thin film is a layer of material ranging from fractions of a nanometer (monolayer) to several micrometers in thickness.”

**Sources:**

- L. B. Freund and S. Suresh, Thin Film Materials: Stress, Defect Formation and Surface Evolution (2003)

### Flexural rigidity collapses 3D plates to D ∇⁴w = q

**Remember:** Integrating plane-stress moments across thickness h gives flexural rigidity D = Eh³/(12(1−ν²)) and D ∇⁴w = q.

*True by definition.* Rank \#6090. MSC 74K20 (Plates), 74G05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Classical isotropic plate theory defines bending stiffness D = Eh³ / (12(1 − ν²)) by integrating plane-stress moments linearly across thickness h under the Kirchhoff deflection kinematics w(x, y).

**Problem.** Small transverse deflections of a uniform isotropic thin plate under normal pressure q(x, y) satisfy the single scalar biharmonic equation D ∇⁴w = q.

**How the definition helps.** Plane stress constrains transverse contraction through the factor 1/(1 − ν²), and integrating z² across \[−h/2, h/2\] produces h³/12 (our own). Substituting moment-curvature relations into moment and vertical equilibrium cancels shear forces identically, leaving D ∇⁴w = q (our own).

**Wikipedia:** [Plate theory](https://en.wikipedia.org/wiki/Plate_theory). It says: “Plates are defined as plane structural elements with a small thickness compared to the planar dimensions. The typical thickness to width ratio of a plate structure is less than 0.1.”

**Sources:**

- S. P. Timoshenko and S. Woinowsky-Krieger, Theory of Plates and Shells (1959)

### Independent plate tilt restores transverse shear stiffness

**Remember:** Letting plate normals tilt independently of slope restores transverse shear and requires only C⁰ elements.

*Makes the theorem clean to state or prove.* Rank \#6978. MSC 74K20 (Plates), 74S05. arXiv physics.class-ph, math.NA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Reissner–Mindlin thick-plate theory keeps mid-surface normals straight after deformation but relaxes Kirchhoff normality, introducing independent rotation fields θ(x, y) distinct from the deflection gradient ∇w.

**Problem.** Moderately thick plates exhibit transverse shear strain γ = ∇w − θ, reducing the governing PDE from fourth order to a coupled second-order system discretizable by simple C⁰ finite elements.

**How the definition helps.** Replacing curvature ∇²w with ∇θ lowers the energy derivative order from two to one, eliminating the brittle C¹ continuity requirement of Kirchhoff plates (our own). In the thin limit h → 0, the shear penalty enforces θ → ∇w, though finite elements require mitigation against shear locking (our own).

**Wikipedia:** [Reissner–Mindlin plate theory](https://en.wikipedia.org/wiki/Reissner%E2%80%93Mindlin_plate_theory). It says: “The Reissner–Mindlin theory of plates is an extension of Kirchhoff–Love plate theory that takes into account shear deformations through the thickness of a plate.”

**Sources:**

- J. N. Reddy, Theory and Analysis of Elastic Plates and Shells (2006)

### Plastic hinges collapse frame failure to rigid kinematics

**Remember:** Idealizing yielded junctions as constant-moment plastic hinges turns frame collapse into rigid-link work balance.

*True by definition.* Rank \#7854. MSC 74K30 (Junctions), 74C05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A plastic hinge is an idealized zero-length section of a beam or frame junction that rotates freely at a constant fully plastic bending moment M<sub>p</sub> once the entire cross section yields.

**Problem.** A statically indeterminate frame of redundancy r collapses when r + 1 plastic hinges form a kinematic mechanism, with collapse load found directly by equating external load work to ∑ M<sub>p</sub> \|θ<sub>i</sub>\|.

**How the definition helps.** Concentrating all plastic curvature at discrete hinges leaves the remaining segments rigid, turning nonlinear elastoplastic PDEs into finite rigid-bar virtual work (our own). Each added hinge removes one redundant moment constraint until one extra hinge creates a zero-stiffness mechanism (our own).

**Wikipedia:** [Plastic hinge](https://en.wikipedia.org/wiki/Plastic_hinge). It says: “In the structural engineering beam theory, plastic hinge is the deformation of a section of a beam where plastic bending occurs.”

**Sources:**

- J. Baker and J. Heyman, Plastic Design of Frames (1969)

### Line of thrust certifies safe compression in arches

**Remember:** Any equilibrium thrust line lying strictly inside a masonry arch guarantees stability with zero tensile stress.

*True by definition.* Rank \#9656. MSC 74K10 (Rods (beams, columns, shafts, arches, rings, etc.)), 74G45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The line of thrust of a curved arch is the funicular curve tracing the point of action of the resultant internal compressive force across every cross section of the arch.

**Problem.** By Heyman’s safe theorem for no-tension masonry arches, if any statically admissible line of thrust fits inside the arch thickness (or inside its middle third for zero cracking), the arch cannot collapse.

**How the definition helps.** A thrust line inside the masonry constructs an explicit compressive stress field in equilibrium with gravity, directly invoking the lower-bound theorem of limit analysis (our own). Inverting a hanging chain (Hooke’s catenary) automatically produces the optimal pure-compression arch profile (our own).

**Wikipedia:** [Line of thrust](https://en.wikipedia.org/wiki/Line_of_thrust). It says: “In structural analysis, the line of thrust is a line between the points at which the resultant internal forces act upon adjoining sections of a structure. The concept is usually applied to masonry structures, like arches or retaining walls.”

**Sources:**

- J. Heyman, The Stone Skeleton: Structural Engineering of Masonry Architecture (1995)

### Bessel zeros explain inharmonic drumhead overtones

**Remember:** Polar separation of the 2D membrane wave equation yields Bessel-zero frequencies with non-integer overtone ratios.

*True by definition.* Rank \#9678. MSC 74K15 (Membranes), 74H45. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A circular elastic membrane of radius R, uniform tension T, and surface density ρ clamped on its rim obeys the 2D wave equation u<sub>tt</sub> = c² Δu with Dirichlet condition u(R, θ, t) = 0.

**Problem.** The natural frequencies of a circular drumhead are ω<sub>m,n</sub> = (c/R) j<sub>m,n</sub>, where j<sub>m,n</sub> is the n-th positive zero of the Bessel function J<sub>m</sub>, proving circular drums have inharmonic overtones.

**How the definition helps.** Separating variables u(r, θ, t) = R(r) cos(mθ) cos(ωt) converts the radial equation into Bessel’s ODE, and regularity at r = 0 selects J<sub>m</sub>(kr) (our own). Clamping at r = R then quantizes kR to the irrational zeros j<sub>m,n</sub> rather than integer multiples (our own).

**Wikipedia:** [Vibration of a circular membrane](https://en.wikipedia.org/wiki/Vibration_of_a_circular_membrane). It says: “The vibrations of the membrane are given by the solutions of the two-dimensional wave equation with Dirichlet boundary conditions which represent the constraint of the frame.”

**Sources:**

- Lord Rayleigh, The Theory of Sound, Vol. I (1894)

### Independent rotation reveals beam shear

**Remember:** Timoshenko beams free section rotation from slope, isolating transverse shear strain as their difference.

*Makes the theorem clean to state or prove.* Rank \#10667. MSC 74K10 (Rods (beams, columns, shafts, arches, rings, etc.)). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In a Timoshenko beam, cross-section rotation varies independently of centerline slope, and shear strain is the slope minus that rotation. The Euler–Bernoulli model sets the two equal, which makes the shear strain zero.

**Problem.** Consider a uniform linear Timoshenko beam clamped at one end under a transverse point load at its free end. Shear adds a tip displacement equal to the load times the length divided by the shear stiffness.

**How the definition helps.** Since slope = rotation + shear strain, the tip displacement gains the integral of the shear strain. Force balance makes the shear force equal the load along the whole beam, so the shear strain is load over shear stiffness (our own).

**Wikipedia:** [Timoshenko–Ehrenfest beam theory](https://en.wikipedia.org/wiki/Timoshenko%E2%80%93Ehrenfest_beam_theory). It says: “unlike the Euler–Bernoulli theory, the angular deflection is another variable and not approximated by the slope of the deflection.”

**Sources:** none listed.

### Slope-deflection turns rigid frame junctions linear

**Remember:** Writing each beam end moment in terms of shared joint rotations reduces rigid-junction frames to nodal equations.

*Makes the theorem clean to state or prove.* Rank \#11400. MSC 74K30 (Junctions), 74K10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The slope-deflection method expresses the bending moments at the ends of every beam member as linear functions of the shared nodal rotations θ<sub>i</sub>, chord sway Δ, and fixed-end load moments.

**Problem.** Statically indeterminate rigid-jointed frames of arbitrary connectivity reduce to one linear moment-balance equation per free joint rotation plus one shear equation per sway degree of freedom.

**How the definition helps.** Choosing joint rotations as primary unknowns enforces angular compatibility at every rigid junction automatically by definition (our own). Summing the linear end-moment formulas to zero at each node then generates a compact symmetric system without integrating separate beam ODEs (our own).

**Wikipedia:** [Slope deflection method](https://en.wikipedia.org/wiki/Slope_deflection_method). It says: “The slope deflection method is a structural analysis method for beams and frames introduced in 1914 by George A. Maney.”

**Sources:**

- R. C. Hibbeler, Structural Analysis (2017)

### Moment distribution solves frame junctions iteratively

**Remember:** Unlocking one clamped junction at a time and carrying half-moments to neighbors converges to exact frame balance.

*Makes the theorem clean to state or prove.* Rank \#12172. MSC 74K30 (Junctions), 74G15. arXiv physics.class-ph, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Hardy Cross’s moment distribution method locks all frame joints against rotation, computes fixed-end moments, and iteratively releases each joint to distribute unbalanced moment by relative bending stiffness with a ½ carry-over factor.

**Problem.** For any rigidly connected beam-frame network without sidesway, iterative joint relaxation converges geometrically to the exact statically indeterminate bending moments without matrix inversion.

**How the definition helps.** Because the joint-stiffness matrix of an elastic frame is symmetric positive definite and strictly diagonally dominant, releasing joints sequentially executes block Gauss–Seidel relaxation (our own). Each local balance uses only incident member stiffnesses 4EI/L, making convergence guaranteed and physically transparent (our own).

**Wikipedia:** [Moment distribution method](https://en.wikipedia.org/wiki/Moment_distribution_method). It says: “The moment distribution method is a structural analysis method for statically indeterminate beams and frames developed by Hardy Cross. It was published in 1930 in an ASCE journal.”

**Sources:**

- H. Cross, Analysis of continuous frames by distributing fixed-end moments, Trans. ASCE 96 (1932)

### Zero bending ties membrane tension to curvature

**Remember:** Dropping bending rigidity in a thin curved membrane reduces normal balance algebraically to N₁/R₁ + N₂/R₂ = p.

*True by definition.* Rank \#13363. MSC 74K15 (Membranes). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ideal elastic membrane is a thin curved surface with zero bending moments and transverse shears, carrying only in-plane tension resultants N₁, N₂ along principal curvature directions with radii R₁, R₂.

**Problem.** Normal equilibrium of a pressurized thin membrane reduces without derivatives to the algebraic Young–Laplace balance N₁/R₁ + N₂/R₂ = Δp, giving uniform hoop tension pR/2 in a sphere and pR in a cylinder.

**How the definition helps.** Curving an in-plane tension N along radius R turns its ends slightly inward, producing a normal restoring pressure N/R per principal direction (our own). With bending absent, balancing normal forces on a tiny curved patch immediately gives N₁/R₁ + N₂/R₂ = Δp (our own).

**Wikipedia:** [Young–Laplace equation](https://en.wikipedia.org/wiki/Young%E2%80%93Laplace_equation). It says: “It is a statement of normal stress balance for static fluids meeting at an interface, where the interface is treated as a surface (zero thickness): Δp = −γ∇·n̂ = −2γH<sub>f</sub> = −γ(1/R₁ + 1/R₂)”

**Sources:**

- S. Timoshenko and S. Woinowsky-Krieger, Theory of Plates and Shells (1959)

### Biot poroelastic coupling turns settlement into diffusion

**Remember:** Pairing skeletal strain with pore-fluid storage turns saturated soil consolidation into a linear diffusion PDE.

*Makes the theorem clean to state or prove.* Rank \#7008. MSC 74L10 (Soil and rock mechanics), 74F10. arXiv physics.geo-ph, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Linear poroelasticity defines a coupled quadratic free energy in skeletal strain ε and fluid content increment ζ, yielding σ = C ε − α p I and ζ = α tr(ε) + p / M with Biot coefficient α and storage modulus M, closed by Darcy seepage.

**Problem.** In one-dimensional vertical loading of a saturated clay layer, eliminating skeletal strain reduces coupled solid-fluid equilibrium directly to Terzaghi's linear heat equation ∂p/∂t = c<sub>v</sub> ∂²p/∂z² for excess pore-water pressure p.

**How the definition helps.** Choosing (ε, ζ) as thermodynamic conjugate variables makes total stress and pore pressure exact partial derivatives of one convex potential (our own). Combining Darcy's law with fluid mass conservation immediately yields a parabolic diffusion operator whose decay time scales with drainage path squared (our own).

**Wikipedia:** [Poroelasticity](https://en.wikipedia.org/wiki/Poroelasticity), [Soil consolidation](https://en.wikipedia.org/wiki/Soil_consolidation). It says: “Poroelasticity is a field in materials science and mechanics that studies the interaction between fluid flow, pressure and bulk solid deformation within a linear porous medium and it is an extension of elasticity and porous medium flow (diffusion equation).”

**Sources:**

- M. A. Biot, General Theory of Three-Dimensional Consolidation, J. Appl. Phys. (1941)

### Seismic moment makes far-field fault radiation linear

**Remember:** Seismic moment M₀ = μ A D encodes fault slip as a double-couple torque, making far-field waves linear in M₀.

*True by definition.* Rank \#8716. MSC 74L05 (Geophysical solid mechanics), 86A15. arXiv physics.geo-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The scalar seismic moment of a shear rupture on a fault of area A with average slip D in rock of shear modulus μ is M₀ = μ A D, representing the torque of each force couple in the equivalent double-couple point source.

**Problem.** At wavelengths much larger than the fault dimensions, the displacement wavefield radiated by a planar shear dislocation in a linear elastic Earth is directly proportional to its double-couple seismic moment tensor and scales linearly with M₀.

**How the definition helps.** Replacing the displacement jump across the fault by its equivalent body-force double-couple reduces a nonlinear boundary discontinuity to a point-source Green's tensor contraction (our own). The hard work is proving the Burridge–Knopoff representation theorem that equates slip integrals to moment-tensor divergences (our own).

**Wikipedia:** [Seismic moment](https://en.wikipedia.org/wiki/Seismic_moment). It says: “The scalar seismic moment M0 is defined by the equation M0=μAD, where μ is the shear modulus of the rocks involved in the earthquake”

**Sources:**

- K. Aki and P. G. Richards, Quantitative Seismology (2002)

### Drucker–Prager smooth cone simplifies pressure-sensitive flow

**Remember:** Replacing Mohr–Coulomb’s hexagon with the circular cone √J₂ = A + B I₁ makes pressure-sensitive yield smooth.

*Makes the theorem clean to state or prove.* Rank \#11761. MSC 74L10 (Soil and rock mechanics), 74C05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Drucker–Prager yield function f(σ) = √J₂ − A − B I₁ defines a smooth circular cone in principal stress space using only the first stress invariant I₁ = tr σ and the second deviatoric stress invariant J₂.

**Problem.** Away from the hydrostatic apex, the Drucker–Prager yield surface is convex and everywhere continuously differentiable, yielding a unique associative plastic strain-rate direction and closed-form radial return projection.

**How the definition helps.** Dropping Lode-angle dependence replaces the six nonsmooth corners of Mohr–Coulomb's hexagon with a rotationally symmetric cone around the hydrostatic axis (our own). Smoothness eliminates multi-surface active-set branching in elastoplasticity, while the trade-off is calibrating (A, B) to match triaxial compression or extension (our own).

**Wikipedia:** [Drucker–Prager yield criterion](https://en.wikipedia.org/wiki/Drucker%E2%80%93Prager_yield_criterion). It says: “The Drucker–Prager yield criterion is a pressure-dependent model for determining whether a material has failed or undergone plastic yielding. The criterion was introduced to deal with the plastic deformation of soils.”

**Sources:**

- D. C. Drucker and W. Prager, Soil Mechanics and Plastic Analysis or Limit Design, Q. Appl. Math. (1952)

### Incremental wall modulus sets arterial pulse wave speed

**Remember:** Linearizing arterial wall stiffness by E<sub>inc</sub> gives pulse wave velocity √(E<sub>inc</sub> h / (2 r ρ)) in one step.

*True by definition.* Rank \#11776. MSC 74L15 (Biomechanical solid mechanics), 74J05. arXiv physics.bio-ph, physics.med-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The incremental elastic modulus E<sub>inc</sub> of a nonlinear elastic artery is the local tangent slope relating infinitesimal circumferential stress to circumferential strain at the operating mean blood pressure, defining arterial distensibility D = 2 r / (E<sub>inc</sub> h).

**Problem.** Small-amplitude pressure pulses along an inviscid fluid-filled thin elastic tube of radius r, wall thickness h, and fluid density ρ propagate at the Moens–Korteweg wave speed c = √(E<sub>inc</sub> h / (2 r ρ)).

**How the definition helps.** Linearizing radial Laplace equilibrium Δp = (h/r) Δσ\_θ about the pressurized state replaces nonlinear tissue elasticity with a single effective compliance 1/D (our own). Combining radial compliance with 1D axial fluid momentum immediately produces the scalar wave equation with speed √(1/(ρ D)) (our own).

**Wikipedia:** [Moens–Korteweg equation](https://en.wikipedia.org/wiki/Moens%E2%80%93Korteweg_equation). It says: “In biomechanics, the Moens–Korteweg equation models the relationship between wave speed or pulse wave velocity (PWV) and the incremental elastic modulus of the arterial wall or its distensibility.”

**Sources:**

- Y. C. Fung, Biomechanics: Circulation (1997)

### Equivalent elastic thickness reduces isostasy to plate bending

**Remember:** Modeling the lithosphere as an elastic plate on fluid mantle turns regional isostasy into a fourth-order ODE.

*Makes the theorem clean to state or prove.* Rank \#12190. MSC 74L05 (Geophysical solid mechanics), 74K20. arXiv physics.geo-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In lithospheric flexure (regional isostasy), the Earth's outer layer is idealized as a thin elastic plate of flexural rigidity D = E T<sub>e</sub>³ / (12(1 − ν²)) resting on an inviscid fluid asthenosphere supplying buoyancy restoring pressure Δρ g w.

**Problem.** Under a localized surface load such as a seamount or ice sheet, vertical lithospheric deflection w satisfies D ∇⁴w + Δρ g w = q, decaying with a single characteristic flexural wavelength α = (4D / (Δρ g))<sup>1/4</sup> and producing flanking forebulges.

**How the definition helps.** Collapsing depth-dependent crustal rheology into one effective elastic thickness T<sub>e</sub> turns 3D mantle-crust coupling into a constant-coefficient biharmonic equation with elementary exponential-sinusoid solutions (our own). The hard work is inverting gravity anomalies to separate elastic flexure from viscous mantle relaxation (our own).

**Wikipedia:** [Lithospheric flexure](https://en.wikipedia.org/wiki/Lithospheric_flexure). It says: “The geometry of the lithospheric bending is often modeled adopting a pure elastic thin plate approach”

**Sources:**

- D. L. Turcotte and G. Schubert, Geodynamics (2014)

### Three-element decomposition couples active and passive muscle

**Remember:** Splitting muscle into contractile, series, and parallel springs unites active force-velocity and passive stretch.

*Makes the theorem clean to state or prove.* Rank \#12787. MSC 74L15 (Biomechanical solid mechanics), 74D10. arXiv physics.bio-ph, q-bio.TO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Hill's three-element muscle model decomposes a musculotendon unit into an active contractile element obeying the hyperbolic force-velocity law (F + a)(v + b) = (F₀ + a)b in series with a tendon elastic spring and in parallel with a passive tissue spring.

**Problem.** Given neural activation and total muscle length history, force balance across the series branch and length additivity yield a single first-order ordinary differential equation that reproduces isometric tension, isotonic shortening, and quick-release elastic recoil.

**How the definition helps.** Separating active cross-bridge kinetics from passive elastic storage prevents active shortening velocity from constraining instantaneous total stretch (our own). Series force equilibrium then converts Hill's algebraic force-velocity hyperbola directly into an explicit ODE for internal tendon stretch (our own).

**Wikipedia:** [Hill's muscle model](https://en.wikipedia.org/wiki/Hill%27s_muscle_model). It says: “In biomechanics, Hill's muscle model refers to the 3-element model consisting of a contractile element (CE) in series with a lightly-damped elastic spring element (SE) and in parallel with lightly-damped elastic parallel element (PE).”

**Sources:**

- A. V. Hill, The Heat of Shortening and the Dynamic Constants of Muscle, Proc. R. Soc. B (1938)

### Principal-stretch powers capture tissue stiffening

**Remember:** Ogden’s energy sums powers of principal stretches λ₁, λ₂, λ₃, keeping isotropy while fitting tissue stiffening.

*True by definition.* Rank \#13452. MSC 74L15 (Biomechanical solid mechanics), 74B20. arXiv physics.bio-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Ogden hyperelastic model defines stored energy directly as a symmetric sum of power laws in the principal stretches λ₁, λ₂, λ₃: W = ∑ (μ<sub>p</sub>/α<sub>p</sub>)(λ₁<sup>α<sub>p</sub></sup> + λ₂<sup>α<sub>p</sub></sup> + λ₃<sup>α<sub>p</sub></sup> − 3).

**Problem.** Every Ogden strain energy is automatically isotropic and frame-indifferent, and when all μ<sub>p</sub> α<sub>p</sub> &gt; 0 with \|α<sub>p</sub>\| ≥ 1 it is polyconvex while capturing the steep stiffening of rubber and biological soft tissues.

**How the definition helps.** Symmetric dependence on principal stretches automatically satisfies rotation invariance on both sides without messy invariant polynomials (our own). Separating each stretch into convex power terms makes fitting uniaxial, biaxial, and shear tissue data transparent (our own).

**Wikipedia:** [Ogden hyperelastic model](https://en.wikipedia.org/wiki/Ogden_hyperelastic_model). It says: “The Ogden material model is a hyperelastic material model used to describe the non-linear stress–strain behaviour of complex materials such as rubbers, polymers, and biological tissue.”

**Sources:**

- R. W. Ogden, Large deformation isotropic elasticity, Proc. R. Soc. Lond. A 326 (1972)
- G. A. Holzapfel, Nonlinear Solid Mechanics: A Continuum Approach for Engineering (2000)

### Winkler local springs decouple elastic foundation contact

**Remember:** Replacing a 3D substrate by local springs p = k w reduces beams on elastic soil to a constant-coefficient ODE.

*Makes the theorem clean to state or prove.* Rank \#11421. MSC 74M15 (Contact in solid mechanics), 74K10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Winkler foundation models a deformable supporting medium as a dense bed of independent linear elastic springs with modulus k, so the contact reaction pressure at any point depends solely on the local deflection: p(x) = k w(x).

**Problem.** An Euler–Bernoulli beam resting on a Winkler foundation obeys EI w'''' + k w = q(x), whose fundamental solution decays exponentially with characteristic length λ = (4EI/k)<sup>1/4</sup>, localizing concentrated rail and footing loads.

**How the definition helps.** Dropping shear coupling between neighboring foundation points turns a nonlocal 3D half-space integral equation into a purely algebraic reaction term k w (our own). This makes the beam operator constant-coefficient with closed-form Green's functions, at the cost of ignoring deflection outside the loaded footprint (our own).

**Wikipedia:** [Emil Winkler](https://en.wikipedia.org/wiki/Emil_Winkler). It says: “Emil Winkler was first to formulate and solve a problem of elastic beam on deformable foundation. The model of a beam on elastic foundation which assumes linear force-deflection relationship is known as Winkler Foundation.”

**Sources:**

- M. Hetényi, Beams on Elastic Foundation (1946)

### Stress-induced phase window makes superelastic loops reversible

**Remember:** Defining pseudoelasticity above austenite finish turns large transformation strains into closed recoverable loops.

*True by definition.* Rank \#12202. MSC 74M05 (Control, switches and devices (\`\`smart materials'') in solid mechanics), 74N10. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Pseudoelasticity (superelasticity) is the reversible, nonlinear mechanical response of a shape-memory alloy held above its austenite finish temperature A<sub>f</sub>, where applied stress stabilizes martensitic variants and unloading restores the parent austenite phase.

**Problem.** A pseudoelastic alloy recovers strains of order 5–10% completely upon unloading to zero stress while dissipating a predictable hysteresis area equal to the mechanical work converted to heat per transformation cycle.

**How the definition helps.** Operating above A<sub>f</sub> guarantees that zero-stress free energy has a unique global minimum at the parent austenite lattice, so unloading must drive reverse transformation (our own). The hard work is characterizing the stress plateaus and cyclic shakedown of multi-variant martensitic interfaces (our own).

**Wikipedia:** [Pseudoelasticity](https://en.wikipedia.org/wiki/Pseudoelasticity), [Shape-memory alloy](https://en.wikipedia.org/wiki/Shape-memory_alloy). It says: “In materials science, pseudoelasticity, sometimes called superelasticity, is an elastic (reversible) response to an applied stress, caused by a phase transformation between the austenitic and martensitic phases of a crystal.”

**Sources:**

- D. C. Lagoudas, Shape Memory Alloys: Modeling and Engineering Applications (2008)

### Quadratic electric coupling guarantees universal electrostriction

**Remember:** Because quadratic coupling ε = Q E ⊗ E is inversion-invariant, electrostriction holds in every dielectric.

*True by definition.* Rank \#12631. MSC 74M05 (Control, switches and devices (\`\`smart materials'') in solid mechanics), 74F15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Electrostriction is the quadratic electromechanical constitutive law ε<sub>ij</sub> = Q<sub>ijkl</sub> E<sub>k</sub> E<sub>l</sub> relating elastic strain ε to the square of an applied electric field E through a fourth-order electrostrictive tensor Q.

**Problem.** Unlike linear piezoelectricity, which vanishes in every centrosymmetric crystal, electrostriction is symmetry-allowed in all 32 crystal classes and in isotropic dielectrics, and produces strain that does not reverse sign when the electric field reverses.

**How the definition helps.** Under spatial inversion x ↦ −x, both strain ε and the quadratic product E ⊗ E remain unchanged, so inversion symmetry imposes zero constraint on a fourth-rank tensor Q (our own). In contrast, odd-rank piezoelectric tensors reverse sign under inversion and must vanish identically in centrosymmetric media (our own).

**Wikipedia:** [Electrostriction](https://en.wikipedia.org/wiki/Electrostriction). It says: “In electromagnetism, electrostriction is a property of all electrical non-conductors or dielectrics. Electrostriction causes these materials to change their shape under the application of an electric field.”

**Sources:**

- J. F. Nye, Physical Properties of Crystals (1985)

### Parabolic gap gives exact Hertz contact scaling

**Remember:** Approximating contacting spheres by a quadratic gap yields an exact semi-ellipsoidal pressure and F ∝ δ<sup>3/2</sup>.

*True by definition.* Rank \#12797. MSC 74M15 (Contact in solid mechanics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Hertzian contact models two smooth non-adhesive elastic solids touching over a small region by replacing each surface near contact with its quadratic paraboloid and treating each body as an elastic half-space.

**Problem.** When two elastic spheres of effective radius R\* and modulus E\* are pressed by indentation δ, the contact patch is a disk of radius a = √(R\* δ), pressure is semi-ellipsoidal, and normal force scales as F = (4/3)E\* √R\* δ<sup>3/2</sup>.

**How the definition helps.** By Boussinesq’s half-space potential, a semi-ellipsoidal pressure p(r) = p₀√(1 − r²/a²) produces an exact quadratic surface deflection matching the parabolic gap (our own). Matching coefficients fixes a and F in closed form (our own).

**Wikipedia:** [Contact mechanics](https://en.wikipedia.org/wiki/Contact_mechanics). It says: “Classical contact mechanics is most notably associated with Heinrich Hertz. In 1882, Hertz solved the contact problem of two elastic bodies with curved surfaces.”

**Sources:**

- H. Hertz, Über die Berührung fester elastischer Körper, J. Reine Angew. Math. 92 (1882)
- K. L. Johnson, Contact Mechanics (1985)

### Negative Poisson ratio unlocks transverse expansion under tension

**Remember:** Architected solids with −1 &lt; ν &lt; 0 stay thermodynamically stable while expanding laterally under tension.

*True by definition.* Rank \#12916. MSC 74M05 (Control, switches and devices (\`\`smart materials'') in solid mechanics), 74B05. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An auxetic material is a solid or architected metamaterial whose effective Poisson's ratio ν = −ε<sub>trans</sub> / ε<sub>axial</sub> is strictly negative within the isotropic stability range −1 &lt; ν &lt; 0, so uniaxial tension causes transverse expansion.

**Problem.** Thermodynamic positive definiteness of isotropic elastic energy permits Poisson's ratio all the way down to ν → −1, where shear modulus μ vastly exceeds bulk modulus K and indentation resistance and synclastic dome bending are strongly enhanced.

**How the definition helps.** Rewriting the ratio μ / K = 3(1 − 2ν) / (2(1 + ν)) shows that driving ν negative simply makes shear stiffness dominate bulk stiffness without violating K &gt; 0 or μ &gt; 0 (our own). The hard work is designing re-entrant or chiral microstructures whose hinge kinematics realize ν &lt; 0 (our own).

**Wikipedia:** [Auxetics](https://en.wikipedia.org/wiki/Auxetics). It says: “Auxetic metamaterials are a type of metamaterial with a negative Poisson's ratio, so that axial elongation causes transversal elongation (in contrast to an ordinary material, where stretching in one direction causes compression in the other direction).”

**Sources:**

- R. Lakes, Foam Structures with a Negative Poisson's Ratio, Science (1987)

### Reciprocal lattice folds crystal waves into one Brillouin zone

**Remember:** Dualizing the Bravais lattice maps periodic crystal plane waves onto one compact primitive Brillouin zone.

*True by definition.* Rank \#3960. MSC 74N05 (Crystals in solids), 74J05. arXiv cond-mat.mtrl-sci, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The reciprocal lattice consists of all wavevectors G satisfying e<sup>i G·R</sup> = 1 for every direct Bravais lattice vector R, and the first Brillouin zone is the Voronoi (Wigner–Seitz) cell around the origin of this reciprocal lattice.

**Problem.** Every lattice-periodic elastic vibration or diffraction condition depends on wavevector k only modulo the reciprocal lattice, so all distinct crystal phonon dispersion branches are completely enumerated within the single compact first Brillouin zone.

**How the definition helps.** Shifting k by any reciprocal vector G multiplies e<sup>i k·R</sup> by 1 at every lattice site, making wavevectors equivalent up to G (our own). Choosing the Voronoi cell around 0 selects canonical shortest-wavevector representatives whose Bragg-plane faces directly locate band-edge standing waves (our own).

**Wikipedia:** [Reciprocal lattice](https://en.wikipedia.org/wiki/Reciprocal_lattice), [Brillouin zone](https://en.wikipedia.org/wiki/Brillouin_zone). It says: “The importance of the Brillouin zone stems from the description of waves in a periodic medium given by Bloch's theorem, in which it is found that the solutions can be completely characterized by their behavior in a single Brillouin zone.”

**Sources:**

- M. Born and K. Huang, Dynamical Theory of Crystal Lattices (1954)

### Crystallographic restriction leaves exactly 32 crystal point groups

**Remember:** Integer-trace lattice rotations allow only orders 1, 2, 3, 4, and 6, restricting 3D crystals to 32 point groups.

*Rules out counterexamples.* Rank \#6117. MSC 74N05 (Crystals in solids), 74E10. arXiv cond-mat.mtrl-sci, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A crystallographic point group is a finite subgroup of O(3) that preserves a three-dimensional Bravais lattice, obtained from a crystal's space group by forgetting translational parts of its symmetries.

**Problem.** Every rotational symmetry of a periodic lattice has order 1, 2, 3, 4, or 6 (forbidding 5-fold and ≥7-fold crystal axes), limiting all three-dimensional crystals to exactly 32 geometric crystal classes that constrain every macroscopic material tensor via Neumann's principle.

**How the definition helps.** In a primitive lattice basis, any lattice-preserving rotation is an integer matrix, so its trace 1 + 2 cos θ must be an integer, forcing 2 cos θ ∈ {−2, −1, 0, 1, 2} (our own). Enumerating finite subgroups of O(3) built from these allowed orders yields the 32 classes cleanly (our own).

**Wikipedia:** [Crystallographic point group](https://en.wikipedia.org/wiki/Crystallographic_point_group). It says: “According to the crystallographic restriction theorem, point groups may only contain one-, two-, three-, four- and sixfold rotational symmetries. This reduces the number of crystallographic point groups to 10 in 2-dimensional space and 32 in 3-dimensional space.”

**Sources:**

- M. Tinkham, Group Theory and Quantum Mechanics (2003)

### Chemical potential unifies concentration and stress-driven diffusion

**Remember:** Defining diffusion potential μ = δF/δc merges composition and stress gradients into one flux J = −M ∇μ.

*True by definition.* Rank \#7036. MSC 74N25 (Transformations involving diffusion in solids), 74F20. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The chemical (diffusion) potential of a mobile species in a deformable solid is the variational derivative μ = δF/δc of total free energy with respect to species concentration c, governing diffusive flux via J = −M ∇μ.

**Problem.** At chemo-mechanical equilibrium, chemical potential μ must be spatially uniform throughout the solid, so inhomogeneous elastic stress fields induce equilibrium solute segregation (such as Cottrell atmospheres around dislocations) and uphill diffusion against concentration gradients.

**How the definition helps.** Expressing mass transport in terms of the thermodynamic conjugate μ rather than raw concentration c automatically makes total entropy production ∫ M \|∇μ\|² dx ≥ 0 by the second law (our own). Equilibrium then reduces to μ = constant, immediately coupling partial molar volume strain to hydrostatic stress (our own).

**Wikipedia:** [Chemical potential](https://en.wikipedia.org/wiki/Chemical_potential). It says: “Thus, it is the partial derivative of the free energy with respect to the amount of the species, all other species' concentrations in the mixture remaining constant.”

**Sources:**

- F. C. Larché and J. W. Cahn, Overview no. 41: The Interactions of Composition and Stress in Crystalline Solids, Acta Metall. (1985)

### Gibbs–Thomson curvature shift explains precipitate coarsening

**Remember:** Shifting interfacial chemical potential in proportion to curvature κ explains undercooling and Ostwald ripening.

*True by definition.* Rank \#8749. MSC 74N20 (Dynamics of phase boundaries in solids), 74N25. arXiv cond-mat.mtrl-sci, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Gibbs–Thomson relation shifts the equilibrium chemical potential (or melting temperature) across a curved phase interface of mean curvature κ and interfacial tension γ by Δμ = γ V<sub>m</sub> κ.

**Problem.** Because smaller solid precipitates have higher curvature κ = 2/R and therefore higher equilibrium solute concentration at their boundary, diffusive flux always flows from small particles to large ones, driving Ostwald ripening with mean radius growing as t<sup>1/3</sup>.

**How the definition helps.** Varying total volume-plus-surface free energy with respect to normal interface displacement automatically adds γ κ to the bulk chemical potential jump (our own). This single curvature term establishes the concentration gradient between spheres of unequal radii that powers coarsening (our own).

**Wikipedia:** [Gibbs–Thomson equation](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Thomson_equation). It says: “The Gibbs–Thomson effect, in common physics usage, refers to variations in vapor pressure or chemical potential across a curved surface or interface.”

**Sources:**

- M. E. Gurtin, Thermomechanics of Evolving Phase Boundaries in the Plane (1993)

### Negative free-energy curvature pinpoints barrierless spinodal growth

**Remember:** Defining the spinodal locus by ∂²f/∂c² &lt; 0 pinpoints where infinitesimal composition modes grow barrier-free.

*True by definition.* Rank \#9704. MSC 74N25 (Transformations involving diffusion in solids), 82C26. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a binary solid solution with homogeneous free energy density f(c), the spinodal region is the concentration interval where f is strictly concave, ∂²f/∂c² &lt; 0, bounded by the inflection points ∂²f/∂c² = 0.

**Problem.** Linearizing the Cahn–Hilliard equation inside the spinodal region yields a positive amplification rate R(k) = −M k² (f″(c₀) + γ k²) &gt; 0 for all wavenumbers 0 &lt; k &lt; √(−f″/γ), proving spontaneous uphill diffusion without a nucleation barrier and fixing the fastest-growing microstructure wavelength.

**How the definition helps.** Concavity f″(c₀) &lt; 0 makes the effective diffusivity M f″(c₀) negative for long wavelengths, flipping ordinary smoothing diffusion into exponential growth while the gradient penalty γ k⁴ stabilizes short wavelengths (our own). Maximizing the quartic polynomial R(k) immediately picks the dominant spinodal wavelength √(−2γ/f″) (our own).

**Wikipedia:** [Spinodal decomposition](https://en.wikipedia.org/wiki/Spinodal_decomposition). It says: “Spinodal decomposition is a mechanism by which a single thermodynamic phase spontaneously separates into two phases (without nucleation). Decomposition occurs when there is no thermodynamic barrier to phase separation.”

**Sources:**

- J. W. Cahn, On Spinodal Decomposition, Acta Metall. (1961)

### Rayleigh quotient makes fundamental frequency optimization concave

**Remember:** Writing λ₁ = min (uᵀ K u / uᵀ M u) makes maximizing fundamental frequency or buckling load a concave problem.

*True by definition.* Rank \#6148. MSC 74P10 (Optimization of other properties in solid mechanics), 74H45. arXiv math.OC, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The generalized Rayleigh quotient R(u; ρ) = (uᵀ K(ρ) u) / (uᵀ M(ρ) u) ratios elastic strain energy to kinetic (or geometric buckling) energy for a nonzero displacement mode u and structural material distribution ρ.

**Problem.** Because the fundamental squared eigenfrequency λ₁(ρ) = min<sub>u ≠ 0</sub> R(u; ρ) is the pointwise infimum of linear-fractional ratios, when K(ρ) is linear and M is fixed, maximizing λ₁ is a concave maximization problem—and optimal designs generically exhibit coalescing repeated eigenvalues requiring subgradient calculus.

**How the definition helps.** Writing λ₁ as an infimum over fixed test modes immediately yields concavity in stiffness ρ without solving the eigenvalue problem explicitly (our own). The hard work arises when the lowest two modes merge at an optimum, making λ₁ nondifferentiable and requiring Clarke subdifferentials (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient), [Natural frequency](https://en.wikipedia.org/wiki/Natural_frequency). It says: “In mathematics, the Rayleigh quotient () for a given complex Hermitian matrix M and nonzero vector x is defined as R(M,x)=x∗Mxx∗x.”

**Sources:**

- N. Olhoff and S. H. Rasmussen, On Single and Bimodal Optimum Buckling Loads of Clamped Columns, Int. J. Solids Struct. (1977)

### Maxwell load-path invariant fixes tension-minus-compression volume

**Remember:** Testing virtual work with radial scaling v(x) = x fixes ∑ l<sub>t</sub> f<sub>t</sub> − ∑ l<sub>c</sub> f<sub>c</sub> purely from applied loads.

*True by definition.* Rank \#9731. MSC 74P05 (Compliance or weight optimization in solid mechanics), 74G65. arXiv math.OC, physics.class-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The load path of a truss separates total tension force-length product ∑ l<sub>p</sub> f<sub>p</sub> from total compression force-length product ∑ l<sub>q</sub> f<sub>q</sub> across all members.

**Problem.** For any self-equilibrated external force system {F<sub>i</sub>} applied at points {r<sub>i</sub>}, Maxwell's load-path theorem asserts that ∑ l<sub>p</sub> f<sub>p</sub> − ∑ l<sub>q</sub> f<sub>q</sub> = ∑ F<sub>i</sub> · r<sub>i</sub> is completely independent of the truss layout, so minimizing total tension load path simultaneously minimizes total compression load path.

**How the definition helps.** Inserting the uniform isotropic dilation v(x) = x into the principle of virtual work makes every bar experience unit strain ε = +1 regardless of its length or orientation (our own). Internal virtual work collapses to ∑ l<sub>p</sub> f<sub>p</sub> − ∑ l<sub>q</sub> f<sub>q</sub> in one line, equating it directly to external work ∑ F<sub>i</sub> · r<sub>i</sub> (our own).

**Wikipedia:** [Michell structures](https://en.wikipedia.org/wiki/Michell_structures). It says: “Based on the Maxwell load-path theorem, reducing load path of tension members ∑lpfp will reduce by the same value the load path of compression elements∑lqfq for a given set of external loads.”

**Sources:**

- J. C. Maxwell, On Reciprocal Figures, Frames, and Diagrams of Forces, Trans. R. Soc. Edinb. (1870)

### Ground-structure linear programming solves discrete truss topology

**Remember:** Fixing a dense ground-structure bar graph turns minimum-weight plastic truss design into a linear program.

*Makes the theorem clean to state or prove.* Rank \#10692. MSC 74P05 (Compliance or weight optimization in solid mechanics), 90C05. arXiv math.OC, cs.CE. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A ground structure is a fixed dense network of candidate pin-jointed truss bars connecting a prescribed grid of nodes, with unknown bar cross-sectional areas a<sub>e</sub> ≥ 0 and axial forces q<sub>e</sub> constrained by nodal equilibrium B q = f and stress bounds −σ<sub>c</sub> a<sub>e</sub> ≤ q<sub>e</sub> ≤ σ<sub>t</sub> a<sub>e</sub>.

**Problem.** Minimizing total volume ∑ l<sub>e</sub> a<sub>e</sub> over all candidate bars in a ground structure is a pure linear program whose global optimum automatically prunes unnecessary bars to zero and whose LP dual yields a discrete Michell virtual displacement field.

**How the definition helps.** Eliminating compatibility constraints via the lower-bound plastic limit theorem leaves purely linear equilibrium equations and linear stress-area inequalities (our own). Linear programming duality then guarantees global optimality and reveals that Michell's strain bound is literally the dual feasibility condition (our own).

**Wikipedia:** [Truss](https://en.wikipedia.org/wiki/Truss), [Linear programming](https://en.wikipedia.org/wiki/Linear_programming). It says: “More formally, linear programming is a technique for the optimization of a linear objective function, subject to linear equality and linear inequality constraints.”

**Sources:**

- W. S. Dorn, R. E. Gomory, and H. J. Greenberg, Automatic Design of Optimal Structures, J. Mécanique (1964)

### Material derivative decouples PDE differentiation from moving domains

**Remember:** Splitting total shape change into Eulerian derivative plus V·∇u decouples PDE differentiation from moving domains.

*Makes the theorem clean to state or prove.* Rank \#10716. MSC 74P20 (Geometrical methods for optimization problems in solid mechanics), 74A05. arXiv math.OC, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a field u(t, x) defined on a deforming domain Ω<sub>t</sub> transported by velocity field V, the material derivative is u̇ = ∂<sub>t</sub> u + V · ∇u, whereas the shape (Eulerian) derivative u′ = ∂<sub>t</sub> u measures change at fixed spatial coordinates.

**Problem.** Because the Eulerian derivative u′ commutes with spatial differentiation ∇ while the material derivative u̇ preserves Dirichlet boundary conditions on moving boundaries, splitting u̇ = u′ + V · ∇u derives Reynold's transport formula and elastic shape derivatives cleanly without boundary-curvature blowup.

**How the definition helps.** Pulling a moving domain back to the reference domain differentiates cleanly via u̇, while passing derivatives through PDE operators requires u′ (our own). Relating the two by the convective shift V · ∇u lets each step use whichever derivative stays well-defined and finite (our own).

**Wikipedia:** [Material derivative](https://en.wikipedia.org/wiki/Material_derivative). It says: “The material derivative can serve as a link between Eulerian and Lagrangian descriptions of continuum deformation.”

**Sources:**

- J. Sokołowski and J.-P. Zolésio, Introduction to Shape Optimization: Shape Sensitivity Analysis (1992)

### Compliance makes stiffest design a convex problem

**Remember:** Defining compliance C(E) = ℓ(u<sub>E</sub>) = max<sub>v</sub>\[2ℓ(v) − a<sub>E</sub>(v,v)\] makes it convex in stiffness E for structural design.

*True by definition.* Rank \#13185. MSC 74P05 (Compliance or weight optimization in solid mechanics), 74G65. arXiv math.OC, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The structural compliance C(E) of a linearly elastic body with stiffness distribution E under fixed load ℓ is the external work ℓ(u<sub>E</sub>) evaluated at the equilibrium displacement u<sub>E</sub>.

**Problem.** Compliance C(E) is a convex function of the stiffness tensor field E, so minimizing compliance subject to a linear material-volume budget has a global optimum achievable by convex optimization.

**How the definition helps.** At equilibrium, ℓ(u<sub>E</sub>) = max<sub>v</sub> \[2ℓ(v) − a<sub>E</sub>(v, v)\] by the minimum potential energy principle (our own). For each fixed trial v, 2ℓ(v) − a<sub>E</sub>(v, v) is affine in E, and a pointwise supremum of affine functions is always convex (our own).

**Wikipedia:** [Stiffness](https://en.wikipedia.org/wiki/Stiffness). It says: “The inverse of stiffness is flexibility or pliability: the more flexible an object is, the less stiff it is. Other terms with related meanings are compliance and elasticity.”

**Sources:**

- M. P. Bendsøe and O. Sigmund, Topology Optimization: Theory, Methods and Applications (2003)

### Uniform strain and stress bracket effective stiffness

**Remember:** Testing potential energy with uniform strain and complementary energy with uniform stress gives Reuss ≤ C\* ≤ Voigt.

*True by definition.* Rank \#7068. MSC 74Q20 (Bounds on effective properties in solid mechanics), 74E30. arXiv cond-mat.mtrl-sci, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a heterogeneous elastic composite, the Voigt average C<sub>V</sub> = ⟨C⟩ takes the volume arithmetic mean of phase stiffnesses (uniform strain), while the Reuss average C<sub>R</sub> = ⟨C⁻¹⟩⁻¹ takes the harmonic mean (uniform stress).

**Problem.** Regardless of microstructure geometry, the effective elasticity tensor C\* of any composite satisfies the quadratic-form bounds C<sub>R</sub> ≤ C\* ≤ C<sub>V</sub>.

**How the definition helps.** A spatially uniform strain is kinematically admissible in minimum potential energy, immediately giving C\* ≤ ⟨C⟩ (our own). Dually, a spatially uniform stress is statically admissible in minimum complementary energy, giving (C\*)⁻¹ ≤ ⟨C⁻¹⟩ and hence C<sub>R</sub> ≤ C\* (our own).

**Wikipedia:** [Rule of mixtures](https://en.wikipedia.org/wiki/Rule_of_mixtures). It says: “The rule of mixtures (the Voigt model) is derived under the assumption that the strain in both constituents is equal. The inverse rule of mixtures (the Reuss model) is found if the stress in both constituents is assumed equal.”

**Sources:**

- R. Hill, The elastic behaviour of a crystalline aggregate, Proc. Phys. Soc. A 65 (1952)

### Laminate ABD matrix collapses multi-ply plates into 6×6 stiffness

**Remember:** Integrating rotated ply stiffnesses against 1, z, and z² compresses any laminate into a single 6×6 ABD matrix.

*True by definition.* Rank \#9762. MSC 74Q15 (Effective constitutive equations in solid mechanics), 74K20. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In classical lamination theory, integrating the plane-stress stiffness matrix Q̄(z) across ply thickness with weights 1, z, and z² defines the extensional (A), coupling (B), and bending (D) stiffness matrices relating membrane forces N and moments M to mid-plane strain ε⁰ and curvature κ.

**Problem.** Every symmetric stacking sequence Q̄(−z) = Q̄(z) forces the coupling block B = ∫ z Q̄(z) dz to vanish identically, decoupling in-plane stretching from out-of-plane warping under thermal or mechanical loads.

**How the definition helps.** Assuming Kirchhoff–Love linear through-thickness strain ε(z) = ε⁰ + z κ turns 3D multi-layer ply equilibrium into three elementary z-moments of piecewise-constant ply stiffnesses (our own). Parity symmetry of the integral ∫<sub>-h/2</sub><sup>h/2</sup> z Q̄(z) dz immediately proves zero stretch-bend coupling for symmetric laminates (our own).

**Wikipedia:** [Composite laminate](https://en.wikipedia.org/wiki/Composite_laminate). It says: “The individual layers generally are orthotropic (that is, with principal properties in orthogonal directions) or transversely isotropic (with isotropic properties in the transverse plane)”

**Sources:**

- R. M. Jones, Mechanics of Composite Materials (1999)

### Maxwell Garnett polarization closes dilute inclusion effective moduli

**Remember:** Summing isolated spherical polarizations in a host matrix closes dilute moduli matching Hashin–Shtrikman bounds.

*True by definition.* Rank \#11439. MSC 74Q15 (Effective constitutive equations in solid mechanics), 74M25. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Maxwell Garnett (Clausius–Mossotti / Mori–Tanaka) effective medium approximation sums the dipole polarizations of non-interacting spherical inclusions of volume fraction f embedded in a continuous host matrix of known modulus.

**Problem.** For a two-phase isotropic composite with spherical inclusions, the Maxwell Garnett formula is exact to first order in f and coincides identically with one of the Hashin–Shtrikman extremal bounds across all volume fractions.

**How the definition helps.** Neglecting multi-inclusion scattering reduces the many-body composite problem to one isolated inclusion field weighted by f, solvable in closed algebraic form (our own). Remarkably, Hashin's coated-sphere assemblage realizes this exact formula at arbitrary volume fraction, proving its realizability (our own).

**Wikipedia:** [Effective medium approximations](https://en.wikipedia.org/wiki/Effective_medium_approximations). It says: “In general terms, the Maxwell Garnett EMA is expected to be valid at low volume fractions δi, since it is assumed that the domains are spatially separated and electrostatic interaction between the chosen inclusions and all other neighbouring inclusions is neglected.”

**Sources:**

- G. W. Milton, The Theory of Composites (2002)

### Weak-contrast perturbation expands effective stiffness in correlations

**Remember:** Expanding C(x) = C₀ + ε C₁(x) expresses second-order effective softening directly via two-point correlations.

*Makes the theorem clean to state or prove.* Rank \#12370. MSC 74Q05 (Homogenization in equilibrium problems of solid mechanics), 74Q15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In weak-contrast perturbation homogenization, a heterogeneous elastic stiffness field is written as C(x) = ⟨C⟩ + ε δC(x) with small fluctuation amplitude ε ≪ 1, expanding strain ε(x) = ε₀ + ε ε₁(x) + … around the homogeneous reference medium ⟨C⟩.

**Problem.** Up to second order in contrast ε, the effective stiffness tensor equals the Voigt mean ⟨C⟩ minus a strictly positive-semidefinite fluctuation correction determined solely by the two-point spatial correlation function of δC and the reference Green's operator.

**How the definition helps.** Perturbing around the constant average stiffness turns a variable-coefficient PDE into a cascade of constant-coefficient reference problems solved explicitly by Fourier transform (our own). Computing ⟨δC ε₁⟩ immediately shows why fluctuations always lower effective stiffness below the arithmetic Voigt average (our own).

**Wikipedia:** [Perturbation theory](https://en.wikipedia.org/wiki/Perturbation_theory). It says: “In regular perturbation theory, the solution is expressed as a power series in a small parameter ε. The first term is the known solution to the solvable problem.”

**Sources:**

- S. Torquato, Random Heterogeneous Materials: Microstructure and Macroscopic Properties (2002)

### Irwin’s G–K identity unifies global energy and local tip stress

**Remember:** Equating Griffith energy release rate G = K<sub>I</sub>² / E′ to tip factor K<sub>I</sub> unifies energetic and stress fracture laws.

*True by definition.* Rank \#2331. MSC 74R10 (Brittle fracture), 74B05. arXiv physics.class-ph, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Under linear elastic small-scale yielding, Irwin's equivalence relates the global strain energy release rate G directly to the local crack-tip stress intensity factors via G = (K<sub>I</sub>² + K<sub>II</sub>²)/E′ + K<sub>III</sub>²/(2μ), where E′ = E in plane stress and E/(1 − ν²) in plane strain.

**Problem.** Griffith's global thermodynamic onset criterion G = G<sub>c</sub> is mathematically identical to Irwin's local stress-field criterion K<sub>I</sub> = K<sub>Ic</sub> (fracture toughness), enabling fracture prediction for arbitrary crack geometries using tabulated K<sub>I</sub> solutions.

**How the definition helps.** Computing the virtual crack-closure work needed to zip shut an infinitesimal crack extension δa pairs the r<sup>−1/2</sup> ahead-of-tip stress with the r<sup>1/2</sup> behind-the-tip opening displacement (our own). The square-root powers cancel identically inside the Beta-function integral, leaving the clean quadratic identity G = K<sub>I</sub>² / E′ (our own).

**Wikipedia:** [Fracture mechanics](https://en.wikipedia.org/wiki/Fracture_mechanics), [Fracture toughness](https://en.wikipedia.org/wiki/Fracture_toughness). It says: “Irwin showed that for a mode I crack (opening mode) the strain energy release rate and the stress intensity factor are related by:”

**Sources:**

- G. R. Irwin, Analysis of Stresses and Strains Near the End of a Crack Traversing a Plate, J. Appl. Mech. (1957)

### Weibull weakest-link statistics derive brittle volume size scaling

**Remember:** Multiplying survival over independent volume flaws yields Weibull’s exact brittle size-effect law σ<sub>f</sub> ∝ V<sup>−1/m</sup>.

*True by definition.* Rank \#7098. MSC 74R05 (Brittle damage), 60G70, 74A45. arXiv cond-mat.mtrl-sci, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Weibull's weakest-link brittle failure model defines the survival probability of a volume V under uniform tensile stress σ as P<sub>s</sub>(σ, V) = exp(−(V/V₀)(σ/σ₀)<sup>m</sup>), multiplying independent survival probabilities of infinitesimal material elements with power-law flaw-strength tail m.

**Problem.** Because larger brittle components sample more microflaws, the median fracture strength of geometrically similar brittle solids decreases strictly with volume as σ<sub>f</sub> ∝ V<sup>−1/m</sup>, explaining why thin glass fibers are orders of magnitude stronger than bulk glass.

**How the definition helps.** Independence of disjoint subvolumes converts multiplicative survival probabilities P<sub>s</sub>(V<sub>1</sub> + V<sub>2</sub>) = P<sub>s</sub>(V<sub>1</sub>) P<sub>s</sub>(V<sub>2</sub>) into an exponential of a volume integral of risk of rupture (our own). Combining a power-law defect tail with volume additivity immediately forces the exact V<sup>−1/m</sup> strength scaling (our own).

**Wikipedia:** [Weibull distribution](https://en.wikipedia.org/wiki/Weibull_distribution). It says: “In probability theory and statistics, the Weibull distribution is a continuous probability distribution. It models a broad range of random variables, largely in the nature of a time to failure or time between events.”

**Sources:**

- W. Weibull, A Statistical Distribution Function of Wide Applicability, J. Appl. Mech. (1951)

### Cyclic stress-intensity range reduces fatigue life to a power integral

**Remember:** Indexing cyclic growth da/dN by ΔK = K<sub>max</sub> − K<sub>min</sub> reduces fatigue life prediction to integrating da / (C ΔK<sup>m</sup>).

*True by definition.* Rank \#7879. MSC 74R20 (Anelastic fracture and damage), 74R10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Paris' law (the Paris–Erdogan equation) correlates fatigue crack extension per loading cycle da/dN solely with the cyclic stress intensity factor range ΔK = K<sub>max</sub> − K<sub>min</sub> via the power law da/dN = C (ΔK)<sup>m</sup>.

**Problem.** Because ΔK encapsulates geometry and cyclic load amplitude in one crack-tip similitude parameter, separating variables integrates directly from initial flaw size a<sub>0</sub> to critical fracture size a<sub>c</sub> to predict total fatigue cycle life N<sub>f</sub> for any cracked structure.

**How the definition helps.** Under small-scale cyclic yielding, the reversed plastic zone at the tip depends on remote loads and geometry only through ΔK, collapsing diverse specimen tests onto one master log-log line (our own). Integrating N<sub>f</sub> = ∫<sub>a<sub>0</sub></sub><sup>a<sub>c</sub></sup> da / (C ΔK(a)<sup>m</sup>) turns damage-tolerant inspection scheduling into elementary calculus (our own).

**Wikipedia:** [Paris' law](https://en.wikipedia.org/wiki/Paris%27_law). It says: “The stress intensity factor range has been found to correlate the rate of crack growth from a variety of different conditions and is the difference between the maximum and minimum stress intensity factors in a load cycle and is defined as ΔK=Kmax−Kmin.”

**Sources:**

- P. Paris and F. Erdogan, A Critical Analysis of Crack Propagation Laws, J. Basic Eng. (1963)

### Crack tip opening displacement extends fracture beyond small-scale yield

**Remember:** Finite blunted tip opening δ<sub>t</sub> gives a geometry-independent ductile fracture criterion beyond singular K<sub>I</sub>.

*Makes the theorem clean to state or prove.* Rank \#9789. MSC 74R20 (Anelastic fracture and damage), 74C05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The crack tip opening displacement (CTOD), denoted δ<sub>t</sub>, is the finite separation between the blunted crack faces at the original crack tip (conventionally measured by 45° intercept lines) under elastic-plastic yielding.

**Problem.** Even under large-scale plasticity where linear stress intensity factors lose meaning, crack initiation occurs at a material-specific critical opening δ<sub>tc</sub>, and in the small-scale-yielding strip-yield limit δ<sub>t</sub> reduces cleanly to J / σ<sub>y</sub> = K<sub>I</sub>² / (E′ σ<sub>y</sub>).

**How the definition helps.** Replacing the singular elastic stress amplitude K<sub>I</sub> with the directly measurable geometric opening δ<sub>t</sub> remains finite and well-defined regardless of plastic zone size (our own). In the Dugdale strip-yield model, equating crack-tip work σ<sub>y</sub> δ<sub>t</sub> to the J-integral links CTOD seamlessly back to LEFM (our own).

**Wikipedia:** [Crack tip opening displacement](https://en.wikipedia.org/wiki/Crack_tip_opening_displacement). It says: “The parameter is used in fracture mechanics to characterize the loading on a crack and can be related to other crack tip loading parameters such as the stress intensity factor K and the elastic-plastic J-integral.”

**Sources:**

- T. L. Anderson, Fracture Mechanics: Fundamentals and Applications (2017)

### Crack resistance R-curve turns ductile tearing instability into tangency

**Remember:** Rising fracture resistance G<sub>R</sub>(Δa) turns unstable ductile tearing into the tangency G = G<sub>R</sub> and ∂G/∂a = ∂G<sub>R</sub>/∂a.

*True by definition.* Rank \#10741. MSC 74R20 (Anelastic fracture and damage), 74R10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The crack growth resistance curve (R-curve) defines the material energy absorption rate G<sub>R</sub>(Δa) (or J<sub>R</sub>(Δa)) required to extend a crack as an increasing function of crack advance Δa due to growing plastic wakes and bridging zones.

**Problem.** Under rising resistance, crack extension starts stably at G = G<sub>R</sub>(0) and only becomes catastrophically unstable when the applied driving-force curve G(a) becomes tangent to the resistance curve: G = G<sub>R</sub> and ∂G/∂a = ∂G<sub>R</sub>/∂a.

**How the definition helps.** Replacing Griffith's constant surface energy 2γ with a state function G<sub>R</sub>(Δa) lets an equilibrium crack absorb modest load increases stably whenever ∂G/∂a &lt; ∂G<sub>R</sub>/∂a (our own). Instability is therefore purely the first-order tangency condition where energy release overtakes resistance slope (our own).

**Wikipedia:** [Crack growth resistance curve](https://en.wikipedia.org/wiki/Crack_growth_resistance_curve). It says: “In fracture mechanics, a crack growth resistance curve shows the energy required for crack extension as a function of crack length in a given material.”

**Sources:**

- B. Lawn, Fracture of Brittle Solids (1993)

### Effective area reduces damaged laws to intact ones

**Remember:** Kachanov’s effective stress σ̃ = σ/(1 − D) rescales load to intact area, preserving the undamaged strain law.

*True by definition.* Rank \#13240. MSC 74R05 (Brittle damage). arXiv cond-mat.mtrl-sci, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In isotropic continuum damage mechanics, a scalar damage variable D ∈ \[0, 1) represents the lost load-bearing cross-section fraction, defining effective stress σ̃ = σ / (1 − D). The principle of strain equivalence asserts that damaged strain responds to σ̃ identically to intact material.

**Problem.** Under strain equivalence, isotropic damage reduces the elastic stiffness tensor simply to (1 − D)C₀ and yields a nonnegative thermodynamic damage-driving energy release rate Y = ½ε : C₀ : ε.

**How the definition helps.** Replacing σ by σ̃ = σ/(1 − D) in Hooke’s law gives σ = (1 − D)C₀ : ε immediately without inventing new tensor parameters (our own). Differentiating the resulting free energy ψ = ½(1 − D)ε : C₀ : ε with respect to −D directly gives Y (our own).

**Wikipedia:** [Damage mechanics](https://en.wikipedia.org/wiki/Damage_mechanics). It says: “Most of the work on damage mechanics uses state variables to represent the effects of damage on the stiffness and remaining life of the material that is damaging as a result of thermomechanical load and ageing.”

**Sources:**

- J. Lemaitre, A Course on Damage Mechanics (1992)
- L. M. Kachanov, Time of the rupture process under creep conditions, Izv. Akad. Nauk SSSR (1958)

### Control-volume divergence enforces exact discrete traction balance

**Remember:** Integrating div σ + b = 0 over each cell makes shared-face numerical tractions cancel telescopically.

*True by definition.* Rank \#4484. MSC 74S10 (Finite volume methods applied to problems in solid mechanics), 65N08. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The finite volume method (FVM) for solid mechanics integrates momentum balance over every control volume V<sub>i</sub> and applies the divergence theorem to replace volume divergence by discrete boundary traction fluxes ∑<sub>f</sub> ∫<sub>f</sub> σ n dS + ∫<sub>V<sub>i</sub></sub> b dV = 0.

**Problem.** Assigning a single shared numerical traction flux across each interior cell face guarantees exact local and global force and momentum conservation on arbitrary unstructured polyhedral meshes regardless of mesh coarseness.

**How the definition helps.** Because the outward normal on cell i is the negative of the outward normal on adjacent cell j, summing discrete cell balances cancels every interior face traction identically (our own). This telescopic cancellation builds Newton's third law directly into the discrete scheme, unlike non-conservative finite differences (our own).

**Wikipedia:** [Finite volume method](https://en.wikipedia.org/wiki/Finite_volume_method). It says: “In the finite volume method, volume integrals in a partial differential equation that contain a divergence term are converted to surface integrals, using the divergence theorem. These terms are then evaluated as fluxes at the surfaces of each finite volume.”

**Sources:**

- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Staggered velocity-stress grids eliminate checkerboard elastic modes

**Remember:** Interleaving velocity and stress nodes by half a grid step makes discrete divergence skew-adjoint and mode-free.

*Rules out counterexamples.* Rank \#7906. MSC 74S20 (Finite difference methods applied to problems in solid mechanics), 74J05. arXiv physics.geo-ph, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A staggered finite-difference grid (Virieux / Yee / Arakawa C-grid) places particle velocity components and Cauchy stress components at interleaved half-integer spatial and temporal grid points rather than collocated at the same nodes.

**Problem.** Computing stress divergence and velocity gradients across a single grid interval Δx instead of 2Δx doubles short-wave accuracy, makes discrete divergence the exact negative transpose of discrete gradient, preserves discrete elastic energy, and eliminates odd-even checkerboard decoupling.

**How the definition helps.** On a collocated grid, centered differences skip the central node and annihilate alternating (−1)<sup>i</sup> modes; staggering shifts each derivative onto the dual grid where every neighbor couples directly (our own). Exact summation-by-parts duality between the staggered operators guarantees energy conservation for undamped seismic wave propagation (our own).

**Wikipedia:** [Arakawa grids](https://en.wikipedia.org/wiki/Arakawa_grids), [Finite-difference time-domain method](https://en.wikipedia.org/wiki/Finite-difference_time-domain_method). It says: “Staggering lets a model compute pressure gradients and the divergence of the flow over one grid interval instead of two, which improves the accuracy of short waves at no extra computational cost.”

**Sources:**

- J. Virieux, P-SV Wave Propagation in Heterogeneous Media: Velocity-Stress Finite-Difference Method, Geophysics (1986)

### Incidence stiffness assembly guarantees symmetric positive-semidefinite trusses

**Remember:** Factoring truss stiffness as K = Bᵀ D B guarantees symmetry, positive semidefiniteness, and rigid-motion kernel.

*True by definition.* Rank \#7944. MSC 74S50 (Applications of graph theory in solid mechanics), 74K10. arXiv math.NA, cs.CE. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the direct stiffness method, a pin-jointed bar graph with geometric compatibility (oriented incidence) matrix B mapping nodal displacements u to bar elongations e = B u and positive diagonal bar-stiffness matrix D assembles global stiffness as the weighted graph-Laplacian-type product K = Bᵀ D B.

**Problem.** For any bar network with positive member stiffnesses, K = Bᵀ D B is automatically symmetric and positive semidefinite, its kernel ker(K) = ker(B) consists precisely of zero-energy rigid motions and infinitesimal mechanisms, and rank-nullity directly yields Maxwell–Calladine's count m − s = d V − d(d+1)/2 − E.

**How the definition helps.** Writing elastic energy as ½ eᵀ D e = ½ uᵀ (Bᵀ D B) u factors material stiffness D cleanly away from graph topology and direction cosines in B (our own). Applying the fundamental theorem of linear algebra to B and its transpose equilibrium matrix Bᵀ proves Maxwell–Calladine's index identity in one line (our own).

**Wikipedia:** [Direct stiffness method](https://en.wikipedia.org/wiki/Direct_stiffness_method), [Laplacian matrix](https://en.wikipedia.org/wiki/Laplacian_matrix). It says: “The material stiffness properties of these elements are then, through linear algebra, compiled into a single matrix equation which governs the behaviour of the entire idealized structure.”

**Sources:**

- C. R. Calladine, Buckminster Fuller's 'Tensegrity' Structures and Clerk Maxwell's Rules for the Construction of Stiff Frames, Int. J. Solids Struct. (1978)

### Conformal mapping solves 2D hole stress concentrations in closed form

**Remember:** Mapping a hole exterior conformally to the unit-disk exterior yields exact hoop stress factors like K<sub>t</sub> = 3.

*Makes the theorem clean to state or prove.* Rank \#8778. MSC 74S70 (Complex-variable methods applied to problems in solid mechanics), 74G05. arXiv physics.class-ph, math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In complex-variable plane elasticity, a holomorphic conformal map z = ω(ζ) transports the exterior of a curved cutout (such as a circle or ellipse) in the physical z-plane onto the exterior of the unit circle \|ζ\| ≥ 1, pulling Kolosov–Muskhelishvili potentials φ(ζ), ψ(ζ) back to Laurent series on the unit disk.

**Problem.** Solving the traction-free boundary condition on \|ζ\| = 1 by Cauchy integrals recovers the exact Kirsch stress concentration factor K<sub>t</sub> = 3 for a circular hole and Inglis' formula K<sub>t</sub> = 1 + 2a/b for an elliptical hole under uniaxial tension in closed algebraic form.

**How the definition helps.** Conformality preserves harmonicity and biharmonicity of the Airy potential while straightening an arbitrary smooth hole boundary into the single circle \|ζ\| = 1 (our own). Laurent orthogonality on the unit circle then determines every series coefficient of φ(ζ) and ψ(ζ) in a few lines of residue algebra (our own).

**Wikipedia:** [Conformal map](https://en.wikipedia.org/wiki/Conformal_map), [Kirsch equations](https://en.wikipedia.org/wiki/Kirsch_equations). It says: “The Kirsch equations describe the elastic stresses around a hole in an infinite plate under one directional tension.”

**Sources:**

- N. I. Muskhelishvili, Some Basic Problems of the Mathematical Theory of Elasticity (1953)

### Residual error indicators drive optimal adaptive elastic meshing

**Remember:** Bounding energy error by element residuals and traction jumps directs mesh refinement straight to singularities.

*Makes the theorem clean to state or prove.* Rank \#9813. MSC 74S05 (Finite element methods applied to problems in solid mechanics), 65N50. arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A residual a posteriori error estimator computes element indicators η<sub>K</sub>² = h<sub>K</sub>² ‖div σ(u<sub>h</sub>) + b‖²<sub>L²(K)</sub> + h<sub>K</sub> ‖\[σ(u<sub>h</sub>) n\]‖²<sub>L²(∂K)</sub> measuring local equilibrium defect and inter-element traction jumps to guide adaptive mesh refinement (AMR).

**Problem.** Equivalence between the global energy error ‖u − u<sub>h</sub>‖<sub>E</sub> and (∑ η<sub>K</sub>²)<sup>1/2</sup> guarantees that Dörfler-marked adaptive refinement recovers the optimal convergence rate N<sup>−p/d</sup> in degrees of freedom N even around re-entrant corners and crack-tip singularities.

**How the definition helps.** Integrating the exact residual by parts against the error e = u − u<sub>h</sub> splits global error cleanly into element interior imbalance plus face traction jumps (our own). Refining only the largest-η<sub>K</sub> elements grades mesh size automatically around singularities where uniform grids stall (our own).

**Wikipedia:** [Adaptive mesh refinement](https://en.wikipedia.org/wiki/Adaptive_mesh_refinement). It says: “In numerical analysis, adaptive mesh refinement (AMR) is a method of adapting the accuracy of a solution within certain sensitive or turbulent regions of simulation, dynamically and during the time the solution is being calculated.”

**Sources:**

- M. Ainsworth and J. T. Oden, A Posteriori Error Estimation in Finite Element Analysis (2000)

### Hasofer–Lind index turns structural reliability into Euclidean distance

**Remember:** Mapping loads and strengths to standard normal space makes failure probability Φ(−β) the Euclidean distance β.

*True by definition.* Rank \#9846. MSC 74S60 (Stochastic and other probabilistic methods applied to problems in solid mechanics), 62N05. arXiv stat.AP, cs.CE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the first-order reliability method (FORM), basic random load and resistance variables are mapped to independent standard normal coordinates U \~ N(0, I), and the Hasofer–Lind reliability index β = min<sub>g(U) ≤ 0</sub> ‖U‖ is the shortest Euclidean distance from the origin to the limit-state failure surface {g(U) = 0}.

**Problem.** Because standard multivariate Gaussian density is rotationally symmetric and decays exponentially with ‖U‖², linearizing the failure surface at the closest point (the most probable point) yields an invariant failure probability approximation P<sub>f</sub> ≈ Φ(−β) independent of how the limit state g is algebraically rewritten.

**How the definition helps.** Earlier mean-value safety indices changed value when g = R − S was rewritten as R/S − 1; mapping to isotropic normal space makes distance to the surface {g = 0} purely geometric and parameterization-invariant (our own). Rotational symmetry then collapses the multi-dimensional failure integral across the tangent hyperplane to the 1D normal tail Φ(−β) (our own).

**Wikipedia:** [First-order reliability method](https://en.wikipedia.org/wiki/First-order_reliability_method). It says: “The method is also known as the Hasofer-Lind Reliability Index, developed by Professor Michael Hasofer and Professor Niels Lind in 1974. The index has been recognized as an important step towards the development of contemporary methods to effectively and accurately estimate structural safety.”

**Sources:**

- A. M. Hasofer and N. C. Lind, Exact and Invariant Second-Moment Code Format, J. Eng. Mech. Div. ASCE (1974)

### Stretch represents objective elastic energy

**Remember:** Objective energy W(RF) = W(F) quotients out proper rotations so stored energy depends purely on stretch FᵀF.

*True by definition. Confidence: medium.* Rank \#3396. MSC 74A20 (Theory of constitutive functions in solid mechanics), 74B20. arXiv physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An elastic energy W is objective if W(RF) = W(F) for every proper rotation R, where F is the derivative of the deformation map. The squared stretch matrix FᵀF records stretch and forgets any such rotation (our own).

**Problem.** Every objective stored energy on matrices of positive determinant is a function of FᵀF. Conversely, every function of FᵀF is objective.

**How the definition helps.** Since RᵀR = I, FᵀF is unchanged when F becomes RF, so every function of FᵀF is objective (our own). Conversely, polar decomposition writes F = RU with U the positive square root of FᵀF, and objectivity gives W(F) = W(U) (our own).

**Wikipedia:** [Walter Noll](https://en.wikipedia.org/wiki/Walter_Noll). It says: “the constitutive laws governing the internal conditions of a physical system and the interactions between its parts should not depend on whatever external frame of reference is used to describe them.”

**Sources:** none listed.

### Cauchy–Born lattice mapping derives continuum energy from atoms

**Remember:** Deforming crystal lattice vectors affinely by F derives continuum strain energy W(F) directly from atomic potentials.

*True by definition.* Rank \#4153. MSC 74A25 (Molecular, statistical, and kinetic theories in solid mechanics), 74E15, 74N05. arXiv cond-mat.mtrl-sci, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Cauchy–Born rule assumes that under a smooth macroscopic deformation gradient F, every atomic lattice vector r<sub>i</sub> in a simple Bravais crystal deforms affinely to F r<sub>i</sub>, defining continuum stored energy W(F) as the interatomic energy per reference unit-cell volume.

**Problem.** For a stable simple Bravais lattice under smooth deformations without phase transition or defect nucleation, the Cauchy–Born energy density yields the exact macroscopic elastic moduli and Piola–Kirchhoff stress directly from atomic pair or many-body potentials.

**How the definition helps.** Replacing individual atomic coordinates by the single matrix F collapses a 10²³-body sum into one unit-cell lattice sum W(F) (our own). Differentiating W(F) with respect to F then computes continuum stress and elasticity tensors directly from interatomic forces (our own).

**Wikipedia:** [Cauchy–Born rule](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Born_rule). It says: “The Cauchy–Born rule or Cauchy–Born approximation is a basic hypothesis used in the mathematical formulation of solid mechanics which relates the movement of atoms in a crystal to the overall deformation of the bulk solid.”

**Sources:**

- M. Born and K. Huang, Dynamical Theory of Crystal Lattices (1954)
- G. Friesecke and F. Theil, Validity and Failure of the Cauchy–Born Hypothesis, J. Nonlinear Sci. 12 (2002)

### Simply connected solids admit compatible displacements

**Remember:** Saint-Venant’s curl-curl equation vanishes iff strain integrates to a displacement on simply connected regions.

*Rules out counterexamples.* Rank \#4693. MSC 74A05 (Kinematics of deformation), 74B05. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A planar strain is compatible if it is the symmetric gradient of one single-valued displacement on the whole region. The Saint-Venant condition on a strain with diagonal entries a, b and off-diagonal entry c is ∂²a/∂y² + ∂²b/∂x² = 2∂²c/∂x∂y.

**Problem.** A smooth planar strain satisfying the Saint-Venant condition on a simply connected region is compatible. On an annulus the Saint-Venant condition does not suffice.

**How the definition helps.** On a simply connected region curl-free fields have potentials, so integrate first for the rotation and then for both displacement components (our own). On an annulus, the local displacement (θ,0), with θ a polar-angle branch, has single-valued strain but gains (2π,0) around the hole (our own). Any other local displacement differs from it by an infinitesimal rigid motion, which is single-valued, so no single-valued displacement exists (our own).

**Wikipedia:** [Compatibility (mechanics)](https://en.wikipedia.org/wiki/Compatibility_%28mechanics%29). It says: “Such an integration is possible if the Saint-Venant's tensor (or incompatibility tensor) R(ε) vanishes in a simply-connected body”

**Sources:**

- [C. Amrouche, P. G. Ciarlet, L. Gratie and S. Kesavan, On Saint Venant’s compatibility conditions and Poincaré’s lemma (2006).](https://doi.org/10.1016/j.crma.2006.03.026)

### Objective stress rates cancel spin in rate constitutive laws

**Remember:** Subtracting spin commutators σ̇ − Wσ + σW cancels rigid rotation so rate constitutive laws stay frame-indifferent.

*Rules out counterexamples.* Rank \#4719. MSC 74A20 (Theory of constitutive functions in solid mechanics), 74A10. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An objective (corotational) stress rate, such as the Jaumann rate σ̊ = σ̇ − Wσ + σW where W = ½(∇v − ∇vᵀ) is the spin tensor, modifies the material time derivative of Cauchy stress so that it transforms as Q σ̊ Qᵀ under time-dependent rigid rotations Q(t).

**Problem.** The ordinary material derivative σ̇ fails material frame-indifference under spinning observers, whereas any corotational or convected objective stress rate transforms tensorially and permits frame-indifferent rate-type constitutive laws.

**How the definition helps.** Differentiating σ\* = QσQᵀ produces unwanted spin terms Q̇σQᵀ + QσQ̇ᵀ that violate objectivity (our own). Because the spatial spin transforms as W\* = QWQᵀ + Q̇Qᵀ, subtracting Wσ − σW cancels the Q̇ terms identically (our own).

**Wikipedia:** [Objective stress rate](https://en.wikipedia.org/wiki/Objective_stress_rate). It says: “In continuum mechanics, objective stress rates are time derivatives of stress that do not depend on the frame of reference. Many constitutive equations are designed in the form of a relation between a stress-rate and a strain-rate (or the rate of deformation tensor).”

**Sources:**

- C. Truesdell and W. Noll, The Non-Linear Field Theories of Mechanics (1965)

### Eigenstrain reduces inelastic misfits to body-force elasticity

**Remember:** Splitting ε = ε<sup>e</sup> + ε\* converts any thermal, plastic, or phase misfit into an equivalent body force −div(C:ε\*).

*True by definition.* Rank \#4746. MSC 74A60 (Micromechanical theories), 74M25. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An eigenstrain ε\*(x) is any stress-free inelastic strain—such as thermal expansion, phase transformation, plastic slip, or lattice misfit—leaving elastic strain ε<sup>e</sup> = ε − ε\* and stress σ = C : (ε − ε\*).

**Problem.** Every linear solid containing an arbitrary distribution of eigenstrains ε\*(x) satisfies the same Navier equilibrium PDE as an elastic solid without eigenstrains loaded by effective body force b\* = −div(C : ε\*) and surface traction t\* = (C : ε\*)n.

**How the definition helps.** Substituting σ = C : ε(u) − C : ε\* into div σ + b = 0 moves the known field C : ε\* to the right-hand side as an explicit force term (our own). Thus one linear elasticity Green’s function solves thermal, dislocation, precipitate, and inclusion stress fields uniformly (our own).

**Wikipedia:** [Eigenstrain](https://en.wikipedia.org/wiki/Eigenstrain). It says: “In continuum mechanics an eigenstrain is any mechanical deformation in a material that is not caused by an external mechanical stress, with thermal expansion often given as a familiar example. The term was coined in the 1970s by Toshio Mura, who worked extensively on generalizing their mathematical treatment.”

**Sources:**

- T. Mura, Micromechanics of Defects in Solids (1987)

### Pullback keeps stress symmetric

**Remember:** Second Piola–Kirchhoff stress S = (det F)F⁻¹σF⁻ᵀ pulls both indices back, preserving symmetry under finite strain.

*True by definition.* Rank \#5414. MSC 74A10 (Stress). arXiv physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let F be the invertible, orientation-preserving derivative of a deformation and σ the current stress matrix. The second Piola–Kirchhoff stress S = (det F)F⁻¹σF⁻ᵀ pulls both indices of σ back, with F⁻¹ and its transpose on the two sides.

**Problem.** Suppose the only torques on a classical solid come from forces. Then the second Piola–Kirchhoff stress is symmetric even for large deformations.

**How the definition helps.** A product AσAᵀ is symmetric whenever σ is, and angular momentum balance with only force torques makes σ symmetric. The first Piola–Kirchhoff stress P = (det F)σF⁻ᵀ acts on one side only. In our own example, a quarter turn under uniform pressure makes it nonsymmetric.

**Wikipedia:** [Piola–Kirchhoff stress tensors](https://en.wikipedia.org/wiki/Piola%E2%80%93Kirchhoff_stress_tensors). It says: “This tensor, a one-point tensor, is symmetric.”

**Sources:** none listed.

### Virial stress equates atomic force dyads with continuum stress

**Remember:** Averaging atomic momentum flux and r<sub>ij</sub> ⊗ f<sub>ij</sub> dyads equates molecular forces with macroscopic Cauchy stress.

*True by definition.* Rank \#8141. MSC 74A25 (Molecular, statistical, and kinetic theories in solid mechanics), 74A10. arXiv cond-mat.stat-mech, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The virial stress over a homogeneous volume V of interacting atoms is σ = −(1/V) ∑<sub>i</sub> m<sub>i</sub> v<sub>i</sub> ⊗ v<sub>i</sub> + (1/(2V)) ∑<sub>i≠j</sub> r<sub>ij</sub> ⊗ f<sub>ij</sub>, combining kinetic momentum flux and pairwise interatomic force dyads.

**Problem.** For a homogeneous molecular system in thermodynamic equilibrium, the ensemble average of the virial stress equals the functional derivative of free energy with respect to macroscopic strain and matches the continuum Cauchy stress.

**How the definition helps.** Applying a virtual affine strain δF scales every interatomic vector by δr<sub>ij</sub> = δF r<sub>ij</sub> and scales velocities inversely by Liouville’s theorem (our own). Computing the resulting free-energy variation δF : σ V reads off the exact kinetic plus force-dyad virial sum (our own).

**Wikipedia:** [Virial stress](https://en.wikipedia.org/wiki/Virial_stress). It says: “The expression of the (local) virial stress can be derived as the functional derivative of the free energy of a molecular system with respect to the deformation tensor.”

**Sources:**

- J. H. Irving and J. G. Kirkwood, The Statistical Mechanical Theory of Transport Processes IV, J. Chem. Phys. 18 (1950)

### Internal length scales break scale-invariant local strength

**Remember:** Adding a finite nonlocal or fracture-zone length D₀ breaks local scale invariance and yields Bažant’s size-effect law.

*Rules out counterexamples.* Rank \#8949. MSC 74A30 (Nonsimple materials), 74A45. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A nonlocal or energetic-size-effect continuum introduces an intrinsic material length scale ℓ (such as a fracture process zone size or nonlocal averaging radius) into the constitutive law, departing from scale-free classical local simple materials.

**Problem.** Whereas any local stress-based strength criterion predicts identical nominal failure stress across geometrically similar structures, a finite internal length D₀ forces nominal strength σ<sub>N</sub> = B f<sub>t</sub> / √(1 + D/D₀) to decline smoothly from plastic scaling to fracture scaling D<sup>(−1/2)</sup>.

**How the definition helps.** Dimensional analysis of a local theory without an internal length allows no dimensionless ratio involving specimen size D, forcing σ<sub>N</sub> to be size-independent (our own). Including a fixed process-zone width D₀ supplies the ratio D/D₀ that interpolates smoothly between strength limit and Griffith fracture (our own).

**Wikipedia:** [Size effect on structural strength](https://en.wikipedia.org/wiki/Size_effect_on_structural_strength). It says: “According to the classical theories of elastic or plastic structures made from a material with non-random strength (ft), the nominal strength (σN) of a structure is independent of the structure size (D) when geometrically similar structures are considered. Any deviation from this property is called the size effect.”

**Sources:**

- Z. P. Bažant, Size Effect in Blunt Fracture, J. Eng. Mech. 110 (1984)

### Self-consistent embedding solves effective composite moduli

**Remember:** Embedding each phase in the unknown effective medium and demanding zero mean perturbation fixes composite stiffness.

*True by definition.* Rank \#8978. MSC 74A40 (Random materials and composite materials), 74E30. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The self-consistent effective medium approximation embeds a representative grain of each constituent phase directly into an infinite homogeneous matrix having the unknown effective stiffness C\*, and demands that volume-averaged inclusion strain equals the applied macro-strain.

**Problem.** For isotropic polycrystals and disordered two-phase composites without a distinguished matrix phase, self-consistency yields coupled implicit algebraic equations for effective bulk and shear moduli that treat all phases symmetrically and predict rigidity percolation.

**How the definition helps.** Replacing the complicated multi-inclusion surroundings by a uniform medium C\* reduces each phase’s strain concentration to a single Eshelby inclusion problem (our own). Enforcing volume-averaged consistency closes the algebraic system for C\* directly (our own).

**Wikipedia:** [Effective medium approximations](https://en.wikipedia.org/wiki/Effective_medium_approximations). It says: “In materials science, effective medium approximations (EMA) or effective medium theory (EMT) pertain to analytical or theoretical modeling that describes the macroscopic properties of composite materials. EMAs or EMTs are developed from averaging the multiple values of the constituents that directly make up the composite material.”

**Sources:**

- R. Hill, A Self-Consistent Mechanics of Composite Materials, J. Mech. Phys. Solids 13 (1965)
- B. Budiansky, On the Elastic Moduli of Some Heterogeneous Materials, J. Mech. Phys. Solids 13 (1965)

### Geometrically necessary dislocations tie hardening to strain gradients

**Remember:** Counting like-signed dislocations ρ<sub>G</sub> ∝ \|∇ε<sup>p\|</sup>/b introduces a plastic length scale explaining why smaller wires are stronger.

*Makes the theorem clean to state or prove.* Rank \#10012. MSC 74A30 (Nonsimple materials), 74E15, 74C05. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Geometrically necessary dislocations (GNDs) are net like-signed dislocations required to preserve lattice compatibility under a nonuniform plastic strain gradient, with density ρ<sub>G</sub> proportional to \|∇ε<sup>p\|</sup>/b.

**Problem.** In thin twisted wires, bent foils, and micro-indentation, strain-gradient plasticity predicts size-dependent strengthening τ ∝ μb √(ρ<sub>S</sub> + ρ<sub>G</sub>) where smaller specimens harden strongly even at identical surface strain.

**How the definition helps.** Classical local plasticity depends only on strain ε<sup>p</sup> and misses extra dislocations forced by lattice curvature (our own). Adding ρ<sub>G</sub> ∝ \|∇ε<sup>p\|</sup>/b to statistically stored density ρ<sub>S</sub> in Taylor’s law builds an intrinsic length scale directly into the flow stress (our own).

**Wikipedia:** [Geometrically necessary dislocations](https://en.wikipedia.org/wiki/Geometrically_necessary_dislocations). It says: “Geometrically necessary dislocations are like-signed dislocations needed to accommodate for plastic bending in a crystalline material. They are present when a material's plastic deformation is accompanied by internal plastic strain gradients.”

**Sources:**

- M. F. Ashby, The Deformation of Plastically Non-Homogeneous Materials, Phil. Mag. 21 (1970)
- N. A. Fleck and J. W. Hutchinson, Strain Gradient Plasticity, Adv. Appl. Mech. 33 (1997)

### Rivlin–Ericksen tensors generate objective rate-type laws

**Remember:** Iterating convected derivatives on strain rate A₁ builds an objective tensor basis for all higher-rate constitutive laws.

*True by definition.* Rank \#10927. MSC 74A20 (Theory of constitutive functions in solid mechanics), 74D10. arXiv physics.class-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Rivlin–Ericksen tensors A₁ = ∇v + ∇vᵀ and A<sub>n+1</sub> = DA<sub>n</sub>/Dt + A<sub>n</sub> ∇v + (∇v)ᵀ A<sub>n</sub> are recursively defined convected time derivatives of the right Cauchy–Green tensor evaluated at the current configuration.

**Problem.** Every n-th Rivlin–Ericksen tensor A<sub>n</sub> is strictly objective under arbitrary time-dependent rigid motions and equals the n-th material time derivative of squared deformed arc length ds².

**How the definition helps.** Differentiating d(dx · dx)/dt = dx · A₁ dx repeatedly along material fibers automatically generates the convected recursion for A<sub>n+1</sub> (our own). Because squared arc length is frame-invariant at every instant, every time derivative A<sub>n</sub> inherits exact objectivity automatically (our own).

**Wikipedia:** [Rivlin–Ericksen tensor](https://en.wikipedia.org/wiki/Rivlin%E2%80%93Ericksen_tensor). It says: “A Rivlin–Ericksen temporal evolution of the strain rate tensor such that the derivative translates and rotates with the flow field. The first-order Rivlin–Ericksen is given by 𝐀ij(1)=∂vi∂xj+∂vj∂xi where vi is the fluid's velocity and Aij(n) is n-th order Rivlin–Ericksen tensor.”

**Sources:**

- R. S. Rivlin and J. L. Ericksen, Stress-Deformation Relations for Isotropic Materials, J. Rat. Mech. Anal. 4 (1955)

### Surface stress separates elastic stretching from surface creation

**Remember:** Distinguishing stretching work Υ = γI + ∂γ/∂ε<sub>s</sub> from creation energy γ explains solid capillary tractions and nano-stiffness.

*Rules out counterexamples.* Rank \#10948. MSC 74A50 (Structured surfaces and interfaces, coexistent phases). arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Gibbs’s surface stress tensor Υ measures reversible work per unit area to elastically stretch a pre-existing solid interface, differing from surface free energy γ (work to create new surface) by Shuttleworth’s derivative Υ = γI + ∂γ/∂ε<sub>s</sub>.

**Problem.** Unlike liquids where bulk atoms flow to the surface so Υ = γI, a stretched solid interface keeps its surface atoms fixed, making surface stress a distinct tensor that can even be negative and shifts nanoparticle lattice spacing and Young–Laplace jumps.

**How the definition helps.** Differentiating total surface energy γ(ε<sub>s</sub>) A with respect to surface strain ε<sub>s</sub> via the product rule produces γ dA plus A dγ (our own). Keeping those two terms separate resolves the classic confusion between solid surface tension and surface energy immediately (our own).

**Wikipedia:** [Surface stress](https://en.wikipedia.org/wiki/Surface_stress). It says: “Surface stress was first defined by Josiah Willard Gibbs (1839–1903) as the amount of the reversible work per unit area needed to elastically stretch a pre-existing surface.”

**Sources:**

- M. E. Gurtin and A. I. Murdoch, A Continuum Theory of Elastic Material Surfaces, Arch. Rat. Mech. Anal. 57 (1975)

### State-based peridynamic horizons keep cracks well-posed

**Remember:** Integrating force states over a finite horizon δ avoids crack-tip derivatives and frees Poisson’s ratio.

*Makes the theorem clean to state or prove.* Rank \#10970. MSC 74A70 (Peridynamics), 74R10. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** State-based peridynamics replaces the local divergence div σ in momentum balance by an integral ∫<sub>H\_δ(x)</sub> (T\[x\]⟨x′−x⟩ − T\[x′\]⟨x−x′⟩) dV′ of force states over a finite neighborhood horizon H\_δ(x), where each bond’s force depends collectively on all bonds in the horizon.

**Problem.** Because momentum balance uses spatial integration instead of differentiation, a single governing equation stays valid across spontaneous crack discontinuities while removing the bond-based restriction ν = ¼ on Poisson’s ratio.

**How the definition helps.** Replacing ∇·σ by an integral operator remains finite even for jump-discontinuous displacements where derivatives fail to exist (our own). Letting force states depend on the full family of neighbor bonds decouples volumetric dilation from shear, restoring arbitrary elastic Poisson’s ratios (our own).

**Wikipedia:** [Peridynamics](https://en.wikipedia.org/wiki/Peridynamics). It says: “Peridynamics is a non-local formulation of continuum mechanics that is oriented toward deformations with discontinuities, especially fractures.”

**Sources:**

- S. A. Silling et al., Peridynamic States and Constitutive Modeling, J. Elasticity 88 (2007)

### Couple stresses allow nonsymmetric Cauchy stress

**Remember:** Cosserat continua add independent microrotation and couple-stress M, balancing skew stress by div M.

*True by definition.* Rank \#13443. MSC 74A35 (Polar materials). arXiv physics.class-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Cosserat (micropolar) continuum equips each material point with an independent microrotation vector φ in addition to displacement u, introducing a couple-stress tensor M that transmits torque per unit area across surfaces.

**Problem.** In a Cosserat solid with nonzero couple stresses, angular momentum balance becomes div M + ε : σ + c = 0, so the Cauchy stress tensor σ is generally nonsymmetric and exhibits intrinsic length-scale size effects.

**How the definition helps.** Adding surface torque flux M removes the classical Boltzmann axiom that forces are the only source of torque (our own). Angular momentum balance then equates the skew-symmetric part of σ to minus the divergence of M plus body couples (our own).

**Wikipedia:** [Balance of angular momentum](https://en.wikipedia.org/wiki/Balance_of_angular_momentum). It says: “In addition to the torque-free classical continuum with a symmetric stress tensor, cosserat continua (polar continua) that are not torque-free have also been defined.”

**Sources:**

- E. Cosserat and F. Cosserat, Théorie des corps déformables (1909)
- A. C. Eringen, Microcontinuum Field Theories (1999)

### Clamping removes Korn’s free rotation

**Remember:** Clamped displacements vanish on the boundary, eliminating rigid rotations so symmetric strain bounds gradients.

*Rules out counterexamples.* Rank \#2836. MSC 74B05 (Classical linear elasticity), 74G45. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Infinitesimal strain is the symmetric part of the displacement gradient. A clamped displacement is a limit of smooth displacements that vanish near the boundary, in mean square for the field and its first derivatives.

**Problem.** For clamped displacements in a bounded region, the integral of the squared gradient is at most twice the integral of the squared strain. Each squared matrix size means the sum of its squared entries.

**How the definition helps.** For smooth fields that vanish near the boundary, integration by parts has no boundary term (our own). It gives twice the squared strain integral as the squared gradient integral plus the squared divergence integral (our own). This bound passes to the limits that define clamped displacements (our own). Without clamping, an infinitesimal rigid rotation has nonzero gradient but zero strain, so the bound fails.

**Wikipedia:** [Korn's inequality](https://en.wikipedia.org/wiki/Korn%27s_inequality). It says: “In (linear) elasticity theory, the symmetric part of the gradient is a measure of the deformation”

**Sources:** none listed.

### Proper rotations rule out folds

**Remember:** Measuring strain as distance to proper rotations SO(d) rules out orientation-reversing folds in geometric rigidity.

*Rules out counterexamples.* Rank \#8165. MSC 74B20 (Nonlinear elasticity). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The strain of a deformation is the distance from its deformation gradient to the proper rotations, the rotations with determinant one. The deformation gradient is the matrix of first derivatives of the new position.

**Problem.** On an open cube, suppose a deformation and its weak first derivatives are square-integrable. If its strain vanishes almost everywhere, it agrees almost everywhere with one rotation followed by a translation.

**How the definition helps.** Reflections lie at positive distance from the proper rotations, so a fold that reflects part of the body has strain (our own). The geometric rigidity estimate does the real work: the strain bounds the mean-square distance from the gradient to a single rotation. In our own counterexample, allowing all orthogonal matrices gives the fold (x, y) ↦ (\|x\|, y) zero strain, though it is not rigid.

**Paper or page:** [Geometric rigidity in variable domains and derivation of linearized models for elastic materials with free surfaces](https://arxiv.org/abs/2107.10808v5). It says: “there exist R ∈ SO(d) and b ∈ ℝᵈ such that”

**Sources:**

- [Geometric rigidity in variable domains and derivation of linearized models for elastic materials with free surfaces, Proposition 2.9](https://arxiv.org/abs/2107.10808v5)

### Rank-one convexity keeps linearized waves real

**Remember:** Rank-one convexity (a ⊗ n):D²W:(a ⊗ n) &gt; 0 keeps the acoustic tensor positive and linearized waves real.

*True by definition.* Rank \#9007. MSC 74B15 (Equations linearized about a deformed state (small deformations superposed on large)), 74B20. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A stored energy W(F) is rank-one convex if t ↦ W(F + t a ⊗ n) is convex along every rank-one matrix line a ⊗ n; strict positivity (a ⊗ n) : D²W(F) : (a ⊗ n) &gt; 0 for all nonzero a, n is the Legendre–Hadamard strong ellipticity condition.

**Problem.** Strong ellipticity at a deformed state F is necessary and sufficient for every small plane wave superposed on F to have strictly real positive propagation speeds, and is necessary for weak lower semicontinuity.

**How the definition helps.** The second variation along a rank-one direction a ⊗ n is precisely aᵀ Q(n) a for the linearized acoustic tensor Q(n) (our own). Positivity for all a, n therefore guarantees positive eigenvalues ρc² &gt; 0 for every propagation direction n (our own).

**Wikipedia:** [Polyconvex function](https://en.wikipedia.org/wiki/Polyconvex_function), [Quasiconvexity (calculus of variations)](https://en.wikipedia.org/wiki/Quasiconvexity_%28calculus_of_variations%29). It says: “f convex ⟹ f polyconvex ⟹ f quasiconvex ⟹ f rank-one convex”

**Sources:**

- C. Truesdell and W. Noll, The Non-Linear Field Theories of Mechanics (1965)

### Papkovich–Neuber potentials decouple 3D Navier elasticity

**Remember:** Writing u = 4(1−ν)Φ − ∇(x·Φ + χ) with harmonic Φ, χ reduces coupled 3D Navier elasticity to scalar Laplace equations.

*True by definition.* Rank \#9036. MSC 74B05 (Classical linear elasticity), 74G05. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Papkovich–Neuber representation expresses a 3D isotropic linear elastic displacement field u as u = 4(1 − ν)Φ − ∇(x · Φ + χ) in terms of a harmonic vector potential Φ and a harmonic scalar potential χ.

**Problem.** Every smooth zero-body-force solution of the coupled 3D Navier–Cauchy equilibrium equation μ Δu + (λ + μ)∇(div u) = 0 on a star-shaped domain admits a Papkovich–Neuber representation by four independent harmonic functions.

**How the definition helps.** Applying Δ and div to 4(1 − ν)Φ − ∇(x · Φ + χ) uses Δ(x · Φ) = 2 div Φ + x · ΔΦ to cancel all coupled terms identically whenever ΔΦ = 0 and Δχ = 0 (our own). This reduces 3D vector elasticity directly to classical harmonic potential theory (our own).

**Wikipedia:** [Papkovich–Neuber solution](https://en.wikipedia.org/wiki/Papkovich%E2%80%93Neuber_solution). It says: “The Papkovich–Neuber solution is a technique for generating analytic solutions to the Newtonian incompressible Stokes equations, though it was originally developed to solve the equations of linear elasticity.”

**Sources:**

- A. I. Lur'e, Three-Dimensional Problems of the Theory of Elasticity (1964)

### Acoustoelasticity shifts wave speeds linearly with initial stress

**Remember:** Linearizing finite elasticity about a static prestress shifts acoustic tensor eigenvalues linearly in initial stress σ₀.

*Makes the theorem clean to state or prove.* Rank \#9072. MSC 74B10 (Linear elasticity with initial stresses), 74B15, 74J05. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Acoustoelasticity linearizes nonlinear hyperelasticity around a finite statically prestressed state, yielding an incremental acoustic tensor Q(n; σ₀) that depends on both initial stress σ₀ and third-order elastic constants.

**Problem.** Small-amplitude elastic wave speeds in a prestressed solid shift linearly with initial stress and split shear polarizations (acoustoelastic birefringence), enabling nondestructive ultrasonic measurement of residual stress.

**How the definition helps.** Expanding stored energy to third order in strain contributes both a geometric prestress term (n · σ₀ n)I and a third-order stiffness correction to the incremental acoustic tensor (our own). First-order eigenvalue perturbation immediately yields wave-speed shifts linear in σ₀ (our own).

**Wikipedia:** [Acoustoelastic effect](https://en.wikipedia.org/wiki/Acoustoelastic_effect). It says: “The acoustoelastic effect is how the sound velocities (both longitudinal and shear wave velocities) of an elastic material change if subjected to an initial static stress field. This is a non-linear effect of the constitutive relation between mechanical stress and finite strain in a material of continuous mass.”

**Sources:**

- D. S. Hughes and J. L. Kelly, Second-Order Elastic Deformation of Solids, Phys. Rev. 92 (1953)
- R. W. Ogden, Non-Linear Elastic Deformations (1984)

### Volume-only polyconvexity reduces to scalar convexity

**Remember:** A volume-only energy W(F) = h(det F) collapses polyconvexity, quasiconvexity, and rank-one convexity to convex h.

*True by definition.* Rank \#10985. MSC 74B20 (Nonlinear elasticity). arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A volume-only energy has W(F) = h(det F) for every real square matrix F of a fixed size. W is polyconvex if it is a convex function of the list of all minors of F, which includes det F. W is rank-one convex if it is convex along every line whose direction is a matrix of rank one.

**Problem.** Suppose W(F) = h(det F) on all real square matrices of a fixed positive size. Then W is polyconvex exactly when h is convex, and likewise for rank-one convexity and for quasiconvexity, which lies between them.

**How the definition helps.** If h is convex, W is a convex function of the minor det F, hence polyconvex, and the usual chain gives the other two (our own). Conversely, varying the first diagonal entry of the identity is a rank-one line with det F = 1 + t (our own). Rank-one convexity of W on it makes h convex (our own).

**Paper or page:** [Hypo-elasticity, Cauchy-elasticity, corotational stability and monotonicity in the logarithmic strain](https://arxiv.org/abs/2409.20051v1). It says: “Then W polyconvex ⇔ W quasiconvex ⇔ W rank one convex ⇔ h convex.”

**Sources:**

- [P. Neff et al., Hypo-elasticity, Cauchy-elasticity, corotational stability and monotonicity in the logarithmic strain (2025).](https://doi.org/10.1016/j.jmps.2025.106074)

### Plane stress minimizes elastic energy

**Remember:** Plane stress frees out-of-plane strain to minimize energy, guaranteeing lower stored energy than plane strain.

*True by definition. Confidence: medium.* Rank \#13151. MSC 74B05 (Classical linear elasticity). arXiv physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix the in-plane strain components and let the out-of-plane strain components vary. Plane stress chooses them so that the force per unit area across the plane vanishes, and plane strain sets them to zero.

**Problem.** For a positive definite linear elastic energy, plane stress gives no more stored energy than plane strain at the same in-plane strain.

**How the definition helps.** Stress is the derivative of stored energy, so zero stress across the plane means the energy is stationary in the free strain directions (our own). Positive definiteness makes that stationary point the minimum over those directions, and plane strain is one competitor (our own).

**Wikipedia:** [Plane stress](https://en.wikipedia.org/wiki/Plane_stress). It says: “a material is said to be under plane stress if the stress vector is zero across a particular plane.”

**Sources:** none listed.

### Multiplicative F = F<sub>e</sub> F<sub>p</sub> splits finite elastic and plastic stretch

**Remember:** Factoring F = F<sub>e</sub> F<sub>p</sub> introduces a stress-free intermediate lattice state that decouples hyperelasticity from plastic flow.

*Makes the theorem clean to state or prove.* Rank \#2859. MSC 74C15 (Large-strain, rate-independent theories of plasticity (including nonlinear plasticity)), 74A05. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Kröner–Lee multiplicative decomposition factors the finite deformation gradient as F = F<sub>e</sub> F<sub>p</sub>, mapping the reference body plastically via F<sub>p</sub> to an incompatible stress-free intermediate configuration and then elastically via F<sub>e</sub> to the deformed state.

**Problem.** Under large elastic rotations and plastic slip, splitting F = F<sub>e</sub> F<sub>p</sub> makes stored energy depend objectively on F<sub>e</sub>ᵀ F<sub>e</sub> alone while isolating plastic dissipation cleanly as M : L<sub>p</sub> in the intermediate configuration.

**How the definition helps.** Additive strain splitting ε = ε<sup>e</sup> + ε<sup>p</sup> fails frame-indifference at finite rotations because rotations act nonlinearly on the left of F (our own). Putting elastic rotation inside F<sub>e</sub> leaves F<sub>p</sub> invariant under observer rotations Q F = (Q F<sub>e</sub>) F<sub>p</sub>, decoupling elasticity and plasticity cleanly (our own).

**Wikipedia:** [Finite strain theory](https://en.wikipedia.org/wiki/Finite_strain_theory), [Plasticity (physics)](https://en.wikipedia.org/wiki/Plasticity_%28physics%29). It says: “In continuum mechanics, the finite strain theory—also called large strain theory, or large deformation theory—deals with deformations in which strains and/or rotations are large enough to invalidate assumptions inherent in infinitesimal strain theory.”

**Sources:**

- E. H. Lee, Elastic-Plastic Deformation at Finite Strains, J. Appl. Mech. 36 (1969)
- E. Kröner, Allgemeine Kontinuumstheorie der Versetzungen und Eigenspannungen, Arch. Rat. Mech. Anal. 4 (1960)

### Rate-dependent crystal slip resolves finite-strain slip ambiguity

**Remember:** Replacing rigid Schmid switching by smooth power-law slip γ̇<sup>α</sup> = γ̇₀\|τ<sup>α</sup>/g<sup>α\|^m</sup> sgn(τ<sup>α</sup>) fixes unique active slip.

*Rules out counterexamples.* Rank \#5443. MSC 74C20 (Large-strain, rate-dependent theories of plasticity), 74E15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In finite-strain rate-dependent crystal plasticity, plastic velocity gradient L<sub>p</sub> = ∑\_α γ̇<sup>α</sup> (s<sup>α</sup> ⊗ m<sup>α</sup>) sums shear rates over slip systems α driven by the smooth power law γ̇<sup>α</sup> = γ̇₀ \|τ<sup>α</sup> / g<sup>α\|^m</sup> sgn(τ<sup>α</sup>) of resolved shear stress τ<sup>α</sup>.

**Problem.** Whereas rate-independent Schmid plasticity suffers non-unique selection among redundant active slip systems (the Taylor ambiguity), viscoplastic power-law regularization makes every slip rate and lattice spin uniquely determined at finite strains.

**How the definition helps.** With rigid yield corners, multiple convex combinations of slip systems produce identical plastic strain rate at the same stress (our own). Making γ̇<sup>α</sup> a strictly increasing smooth function of τ<sup>α</sup> turns the slip-selection inequality into an explicit algebraic formula with a unique solution (our own).

**Wikipedia:** [Crystal plasticity](https://en.wikipedia.org/wiki/Crystal_plasticity). It says: “Crystal plasticity is a mesoscale computational technique that takes into account crystallographic anisotropy in modelling the mechanical behaviour of polycrystalline materials. The technique has typically been used to study deformation through the process of slip”

**Sources:**

- R. J. Asaro and A. Needleman, Texture Development and Strain Hardening in Rate Dependent Polycrystals, Acta Metall. 33 (1985)

### Residual stress adaptation yields Melan’s elastic shakedown

**Remember:** If a fixed self-equilibrated residual stress keeps cyclic elastic stresses inside yield, plastic dissipation stays finite.

*True by definition.* Rank \#6337. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An elastoplastic structure undergoes elastic shakedown under a cyclic load domain if after finite initial plastic work it develops a time-independent self-equilibrated residual stress ρ\* such that the subsequent response is purely elastic.

**Problem.** Melan’s static shakedown theorem proves that if there exists a constant self-equilibrated residual stress ρ\* and safety factor m &gt; 1 such that m(σ<sup>E</sup>(t) + ρ\*) lies strictly inside the convex yield surface for all loads in the cycle, total plastic dissipation is bounded and the structure shakes down.

**How the definition helps.** Forming the Lyapunov energy E(t) = ½ ∫ (ρ(t) − ρ\*) : C⁻¹ : (ρ(t) − ρ\*) dV of the actual residual stress relative to the witness ρ\*, maximum plastic dissipation makes dE/dt ≤ −(1 − 1/m) D(ε̇<sup>p</sup>) (our own). Integrating in time immediately bounds total plastic work by E(0)/(1 − 1/m) (our own).

**Wikipedia:** [Shakedown (continuum mechanics)](https://en.wikipedia.org/wiki/Shakedown_%28continuum_mechanics%29). It says: “In continuum mechanics, elastic shakedown behavior is one in which plastic deformation takes place during running in, while due to residual stresses or strain hardening the steady state is perfectly elastic.”

**Sources:**

- E. Melan, Theorie statisch unbestimmter Systeme aus ideal-plastischem Baustoff, Sitzungsber. Akad. Wiss. Wien 145 (1936)
- J. Lubliner, Plasticity Theory (1990)

### Hypoelastic rate laws model incremental flow without energy

**Remember:** Relating objective stress rate linearly to strain rate σ̊ = C(σ):D models flow but can violate zero-work cycles.

*Rules out counterexamples.* Rank \#10041. MSC 74C15 (Large-strain, rate-independent theories of plasticity (including nonlinear plasticity)), 74A20. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A hypoelastic material prescribes an objective stress rate as a linear function of the Eulerian rate-of-deformation tensor D, written σ̊ = C(σ) : D, without postulating a finite-strain stored energy potential.

**Problem.** Although hypoelastic laws reduce to linear elasticity at small strains and simplify incremental finite-strain plasticity updates, Bernstein’s integrability theorem proves that generic hypoelastic models are non-hyperelastic and can generate spurious net work over closed elastic cycles.

**How the definition helps.** Formulating elasticity in rate form avoids choosing a reference configuration, yet a differential 1-form C(σ) : D integrates to a potential only if its Frobenius integrability conditions hold (our own). Identifying this failure motivated replacing hypoelasticity with hyperelastic F = F<sub>e</sub> F<sub>p</sub> models (our own).

**Wikipedia:** [Hypoelastic material](https://en.wikipedia.org/wiki/Hypoelastic_material). It says: “In continuum mechanics, a hypoelastic material is an elastic material that has a constitutive model independent of finite strain measures except in the linearized case. Hypoelastic material models are distinct from hyperelastic material models (or standard elasticity models) in that, except under special circumstances, they cannot be derived from a strain energy density function.”

**Sources:**

- C. Truesdell, Hypo-elasticity, J. Rat. Mech. Anal. 4 (1955)
- B. Bernstein, Hypo-Elasticity and Elasticity, Arch. Rat. Mech. Anal. 6 (1960)

### Adiabatic thermal softening localizes high-rate flow into shear bands

**Remember:** Trapping plastic work as heat ∂T/∂t ∝ τ γ̇ flips net hardening dτ/dγ &lt; 0, triggering rapid adiabatic shear-band localization.

*True by definition.* Rank \#11004. MSC 74C20 (Large-strain, rate-dependent theories of plasticity), 74F05. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An adiabatic viscoplastic shear process converts a Taylor–Quinney fraction β of plastic work τ γ̇ directly into local temperature rise ρ c<sub>p</sub> Ṫ = β τ γ̇ because deformation outpaces thermal conduction.

**Problem.** When thermal softening overcomes strain hardening and rate sensitivity—making total adiabatic slope dτ/dγ = ∂τ/∂γ + (β τ / ρ c<sub>p</sub>) ∂τ/∂T negative—uniform high-rate shear destabilizes into narrow adiabatic shear bands.

**How the definition helps.** Setting heat conduction to zero couples temperature algebraically to plastic work, reducing the stress evolution along a homogeneous path to a single effective slope dτ/dγ (our own). Once dτ/dγ &lt; 0, any slightly hotter slice softens faster, focusing all subsequent shear into a micron-wide band (our own).

**Wikipedia:** [Adiabatic shear band](https://en.wikipedia.org/wiki/Adiabatic_shear_band). It says: “Adiabatic is a thermodynamic term meaning an absence of heat transfer – the heat produced is retained in the zone where it is created.”

**Sources:**

- T. W. Wright, The Physics and Mathematics of Adiabatic Shear Bands (2002)

### Tresca’s stress range stays convex

**Remember:** Tresca bounds max shear uᵀSu − vᵀSv ≤ T for all unit u, v, intersecting half-spaces so yield stays convex.

*True by definition.* Rank \#12459. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A symmetric stress S is in the Tresca elastic region with threshold T ≥ 0 if its extreme eigenvalues differ by at most T. Equivalently, uᵀSu − vᵀSv ≤ T for all unit vectors u and v, a family of linear inequalities in S (our own).

**Problem.** A weighted average of two stress matrices within the Tresca elastic region stays within it when the weights are nonnegative and sum to one.

**How the definition helps.** Each inequality uᵀSu − vᵀSv ≤ T defines a half-space of stress matrices, and an intersection of half-spaces is convex (our own). The maximum of uᵀSu − vᵀSv over unit vectors is the eigenvalue difference, which gives the equivalence. Half this difference is the largest shear stress on any plane.

**Wikipedia:** [Yield surface](https://en.wikipedia.org/wiki/Yield_surface). It says: “In terms of the principal stresses the Tresca criterion is expressed as ½ max(\|σ₁ − σ₂\|, \|σ₂ − σ₃\|, \|σ₃ − σ₁\|) = Sₛᵧ = ½ Sᵧ”

**Sources:** none listed.

### Convex dissipation gives monotone flow

**Remember:** Subdifferential flow for convex dissipation D makes force-rate pairs monotone by adding two supporting bounds.

*True by definition.* Rank \#12472. MSC 74C05 (Small-strain, rate-independent theories of plasticity (including rigid-plastic and elasto-plastic materials)). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a convex dissipation potential D, a force ξ is allowed at rate v if the plane through D(v) with slope ξ lies below D. In symbols, D(w) ≥ D(v) + ξ·(w − v) for every rate w. The flow law requires the negative stored-energy gradient to be an allowed force at the actual rate, at almost every time.

**Problem.** Consider two solutions of the same flow law, with the same dissipation potential. At almost every time, the energy-gradient difference paired with the rate difference is nonpositive, taking both differences in the same order.

**How the definition helps.** Write the supporting-plane inequality for each solution at the other solution’s rate and add the two (our own). The D terms cancel, leaving (ξ₁ − ξ₂)·(v₁ − v₂) ≥ 0, which is the stated bound since ξ is the negative energy gradient (our own).

**Paper or page:** [Homogenization of rate-independent elastoplastic spring network models with non-local random fields](https://arxiv.org/abs/2509.09872v1). It says: “⟨Dℰ(t, y₁(t)) − Dℰ(t, y₂(t)), ẏ₁(t) − ẏ₂(t)⟩ ≤ 0.”

**Sources:**

- [Homogenization of rate-independent elastoplastic spring network models with non-local random fields, Lemma 5.10](https://arxiv.org/abs/2509.09872v1)

### Upper-convected derivatives make finite-strain memory objective

**Remember:** Pulling stress back to material fibers, differentiating, and pushing forward yields Oldroyd’s objective convected derivative.

*True by definition.* Rank \#7299. MSC 74D10 (Nonlinear constitutive equations for materials with memory), 74A20, 76A10. arXiv physics.class-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The upper-convected (Oldroyd) time derivative A▽ = DA/Dt − (∇v)A − A(∇v)ᵀ is the push-forward of the material time derivative of the pulled-back tensor F⁻¹ A F⁻ᵀ.

**Problem.** Because A▽ equals the Lie derivative along the continuum velocity field, replacing ∂σ/∂t by σ▽ in differential viscoelastic models yields strictly frame-indifferent finite-strain memory equations.

**How the definition helps.** Pulling A back by F⁻¹ cancels all spatial observer rotations Q(t) before taking the ordinary time derivative d/dt (our own). Pushing back forward via F yields DA/Dt − L A − A Lᵀ, automatically guaranteeing objectivity under arbitrary large stretches and spins (our own).

**Wikipedia:** [Upper-convected time derivative](https://en.wikipedia.org/wiki/Upper-convected_time_derivative). It says: “In continuum mechanics, including fluid dynamics, an upper-convected time derivative or Oldroyd derivative, named after James G. Oldroyd, is the rate of change of some tensor property of a small parcel of fluid that is written in the coordinate system rotating and stretching with the fluid.”

**Sources:**

- J. G. Oldroyd, On the Formulation of Rheological Equations of State, Proc. R. Soc. A 200 (1950)

### Convected viscoelastic relaxation predicts nonlinear normal stresses

**Remember:** Upgrading Maxwell relaxation to upper-convected T + λ₁ T▽ = 2η₀(D + λ₂ D▽) predicts quadratic normal stress differences.

*True by definition.* Rank \#9098. MSC 74D10 (Nonlinear constitutive equations for materials with memory), 76A10. arXiv physics.flu-dyn, cond-mat.soft. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Oldroyd-B viscoelastic constitutive law couples upper-convected stress and strain-rate derivatives via T + λ₁ T▽ = 2η₀(D + λ₂ D▽), representing an elastic network of Hookean dumbbells suspended in a viscous matrix.

**Problem.** Under steady simple shear γ̇, linear viscoelasticity predicts zero normal stress differences, whereas Oldroyd-B’s convected terms generate a nonzero first normal stress difference N₁ = 2η₀(λ₁ − λ₂) γ̇² driving rod-climbing (the Weissenberg effect).

**How the definition helps.** In simple shear, the quadratic stretching term −(∇v)T − T(∇v)ᵀ inside T▽ couples shear stress T₁₂ = η₀ γ̇ directly into the streamwise normal component T₁₁ (our own). Solving the resulting algebraic equation produces N₁ ∝ γ̇² immediately without extra nonlinear parameters (our own).

**Wikipedia:** [Oldroyd-B model](https://en.wikipedia.org/wiki/Oldroyd-B_model), [Weissenberg effect](https://en.wikipedia.org/wiki/Weissenberg_effect). It says: “The Oldroyd-B model is a constitutive model used to describe the flow of viscoelastic fluids. This model can be regarded as an extension of the upper-convected Maxwell model and is equivalent to a fluid filled with elastic bead and spring dumbbells.”

**Sources:**

- R. B. Bird, R. C. Armstrong, and O. Hassager, Dynamics of Polymeric Liquids (1987)

### Percolation threshold marks onset of spanning solid stiffness

**Remember:** Below percolation threshold p<sub>c</sub> no spanning solid cluster exists, forcing macroscopic stiffness to vanish until p &gt; p<sub>c</sub>.

*True by definition.* Rank \#3432. MSC 74E35 (Random structure in solid mechanics), 74A40, 74Q20. arXiv cond-mat.dis-nn, math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The percolation threshold p<sub>c</sub> of a random lattice or porous medium is the critical solid occupation probability where an infinite sample-spanning connected cluster first appears with probability one.

**Problem.** In a randomly diluted elastic network or porous solid, macroscopic stiffness is identically zero for p &lt; p<sub>c</sub> and rises as a universal power law (p − p<sub>c</sub>)<sup>f</sup> above the rigidity percolation threshold.

**How the definition helps.** Without a cluster spanning opposite boundaries, a rigid displacement of disconnected pieces produces zero restoring stress and zero elastic modulus (our own). Defining p<sub>c</sub> isolates the exact geometric phase transition where load-bearing paths first percolate across the body (our own).

**Wikipedia:** [Percolation threshold](https://en.wikipedia.org/wiki/Percolation_threshold). It says: “The percolation threshold is a mathematical concept in relation to the percolation theory that describes the formation of long-range connectivity in random systems. Below the threshold a giant connected component does not exist; while above it, there exists a giant component of the order of system size.”

**Sources:**

- M. Sahimi, Heterogeneous Materials I: Linear Transport and Optical Properties (2003)

### Isostatic jamming gives disordered packings nonzero shear rigidity

**Remember:** Counting dN particle coordinates against ½zN central contacts shows frictionless packings jam and gain rigidity at z<sub>c</sub> = 2d.

*True by definition.* Rank \#4771. MSC 74E35 (Random structure in solid mechanics), 74E20. arXiv cond-mat.soft, cond-mat.dis-nn. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A disordered packing of N frictionless particles in d dimensions is isostatic (at the jamming threshold) when its average coordination number z matches Maxwell’s constraint-counting value z<sub>c</sub> = 2d.

**Problem.** Frictionless sphere packings are floppy with zero shear modulus below z<sub>c</sub> = 2d and acquire bulk and shear rigidity continuously above jamming, with shear modulus scaling as G ∝ z − 2d.

**How the definition helps.** Each contact supplies one scalar constraint shared by two particles, giving ½ z N constraints on d N translational degrees of freedom (our own). Setting constraints equal to degrees of freedom yields z<sub>c</sub> = 2d directly, and excess contacts Δz = z − 2d quantify the states of self-stress carrying shear (our own).

**Wikipedia:** [Jamming (physics)](https://en.wikipedia.org/wiki/Jamming_%28physics%29), [Structural rigidity](https://en.wikipedia.org/wiki/Structural_rigidity). It says: “Jamming is the physical process by which the viscosity of some mesoscopic materials, such as granular materials, glasses, foams, polymers, emulsions, and other complex fluids, increases with increasing particle density.”

**Sources:**

- A. J. Liu and S. R. Nagel, The Jamming Transition and the Marginally Jammed Solid, Annu. Rev. Condens. Matter Phys. 1 (2010)

### Orientation distributions average single-crystal anisotropy to polycrystals

**Remember:** Expanding grain orientation density f(g) on SO(3) in harmonics computes polycrystalline stiffness from finite texture modes.

*True by definition.* Rank \#9123. MSC 74E25 (Texture in solid mechanics), 74E10. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Crystallographic texture is quantified by an orientation distribution function (ODF) f(g) on the rotation group SO(3) giving the volume fraction of grains with lattice orientation g ∈ SO(3).

**Problem.** Because fourth-rank elastic stiffness transforms under SO(3) with angular momentum ℓ ≤ 4, Voigt and Reuss polycrystalline stiffness averages depend solely on the ODF’s lowest harmonic coefficients up to degree ℓ = 4.

**How the definition helps.** Expanding f(g) in Wigner D-functions on SO(3) and applying Peter–Weyl orthogonality kills every harmonic mode with ℓ &gt; 4 when integrating against a rank-4 tensor (our own). Thus a handful of texture coefficients determine macroscopic elastic anisotropy of any rolled or drawn metal (our own).

**Wikipedia:** [Crystallographic texture](https://en.wikipedia.org/wiki/Crystallographic_texture). It says: “In materials science and related fields, crystallographic texture is the distribution of crystallographic orientations of a polycrystalline sample.”

**Sources:**

- H.-J. Bunge, Texture Analysis in Materials Science (1982)

### Force chains channel granular stress along sparse arching networks

**Remember:** Unilateral compressive grain contacts organize loads into sparse arching force chains that redirect vertical weight to walls.

*Makes the theorem clean to state or prove.* Rank \#10066. MSC 74E20 (Granularity), 74E35. arXiv cond-mat.soft, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A force chain is a quasi-linear filament of compressed grains carrying contact forces well above the spatial mean, embedded within a network of weakly loaded spectator grains shielded by arching.

**Problem.** Because cohesionless grain contacts cannot carry tension, stress transmission in static granular packs is highly heterogeneous with exponential force tails and vaulting arches that shield silo bottoms from full hydrostatic weight.

**How the definition helps.** Non-negativity of unilateral contact forces restricts local force balance at each grain to convex cones of compressive directions (our own). Chaining nearly collinear compressive contacts along principal compression axes concentrates load onto sparse force chains and directs horizontal thrust to boundaries (our own).

**Wikipedia:** [Force chain](https://en.wikipedia.org/wiki/Force_chain). It says: “In the study of the physics of granular materials, a force chain consists of a set of particles within a compressed granular material that are held together and jammed into place by a network of mutual compressive forces. Between these chains are regions of low stress whose grains are shielded for the effects of the grains above by vaulting and arching.”

**Sources:**

- M. E. Cates et al., Jamming, Force Chains, and Fragile Matter, Phys. Rev. Lett. 81 (1998)

### Stationary ergodic random fields yield deterministic effective moduli

**Remember:** Modeling micro-stiffness C(x, ω) as a stationary ergodic random field makes macro-limit effective stiffness deterministic.

*True by definition.* Rank \#10094. MSC 74E35 (Random structure in solid mechanics), 74Q05. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A stationary ergodic random elasticity field C(x, ω) has spatial distribution invariant under translations and satisfies Birkhoff’s ergodic property that spatial volume averages converge almost surely to ensemble expectations.

**Problem.** In stochastic homogenization, almost every realization ω of a uniformly elliptic stationary ergodic random medium C(x/ε, ω) converges as ε → 0 to the exact same deterministic effective elasticity tensor C\*.

**How the definition helps.** Translation invariance and ergodicity replace periodic unit-cell averages by probability-space expectations E\[·\] (our own). Solving the stationary corrector equation on the probability space then gives a single non-random effective tensor C\* valid for almost every random microstructure (our own).

**Wikipedia:** [Random field](https://en.wikipedia.org/wiki/Random_field). It says: “In physics and mathematics, a random field is a random function over an arbitrary domain (usually a multi-dimensional space such as ℝn). That is, it is a function f(x) that takes on a random value at each point x∈ℝn(or some other domain).”

**Sources:**

- G. Papanicolaou and S. R. S. Varadhan, Boundary Value Problems with Rapidly Oscillating Random Coefficients (1979)

### Biot poroelasticity couples skeleton strain to pore-fluid diffusion

**Remember:** Generalized effective stress σ = C:ε − αpI with α = 1 − K/K<sub>s</sub> couples elastic deformation to Darcy pore-pressure diffusion.

*True by definition.* Rank \#2878. MSC 74F10 (Fluid-solid interactions (including aero- and hydro-elasticity, porosity, etc.)), 74L10, 35G40. arXiv physics.geo-ph, math.AP. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Biot’s linear poroelasticity generalizes effective stress to σ = C:ε − αpI with Biot–Willis coefficient α = 1 − K/K<sub>s</sub> and fluid-content increment ζ = α tr ε + p/M, paired with Darcy’s seepage law.

**Problem.** Because the same Biot coefficient α enters both stress and fluid storage by free-energy symmetry, quasistatic pore pressure obeys a diffusion consolidation PDE while dynamic poroelasticity predicts Biot’s slow second compressional wave.

**How the definition helps.** Writing one quadratic poroelastic energy W(ε, ζ) = ½ ε:C<sub>u</sub>:ε − α M (tr ε) ζ + ½ M ζ² forces symmetric cross-coupling ∂σ/∂p = −∂ζ/∂ε = −αI automatically (our own). Eliminating fluid flux via Darcy’s law closes the coupled elasticity-diffusion PDE immediately (our own).

**Wikipedia:** [Poroelasticity](https://en.wikipedia.org/wiki/Poroelasticity), [Soil consolidation](https://en.wikipedia.org/wiki/Soil_consolidation). It says: “Poroelasticity is a field in materials science and mechanics that studies the interaction between fluid flow, pressure and bulk solid deformation within a linear porous medium and it is an extension of elasticity and porous medium flow (diffusion equation).”

**Sources:**

- M. A. Biot, General Theory of Three-Dimensional Consolidation, J. Appl. Phys. 12 (1941)

### Cahn–Hilliard gradient energy governs coherent spinodal decomposition

**Remember:** Adding ½κ\|∇c\|² and misfit elasticity to non-convex f(c) selects a finite spinodal wavelength and elastically soft alignment.

*True by definition.* Rank \#3463. MSC 74F25 (Chemical and reactive effects in solid mechanics), 74N20. arXiv cond-mat.mtrl-sci, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Cahn–Hilliard free energy ∫ (f(c) + ½κ\|∇c\|² + W<sub>el</sub>(ε, c)) dV adds interfacial gradient energy and coherent lattice-misfit elasticity to a double-well chemical energy f(c), driving conserved diffusion ∂c/∂t = div(M ∇μ) with μ = δF/δc.

**Problem.** Inside the spinodal region f″(c) &lt; 0, uphill diffusion amplifies fluctuations with a finite fastest-growing wavelength selected by κ, while coherent elastic misfit shifts the spinodal threshold downward and aligns phase lamellae along elastically soft crystal directions.

**How the definition helps.** In Fourier space, linearizing ∂c/∂t = M Δ(f″c − κ Δc + B(n̂)c) gives growth rate −M k²(f″ + B(n̂) + κ k²) (our own). The κ k⁴ term stabilizes short waves and picks a unique dominant wavelength, while orientation-dependent elastic stiffness B(n̂) selects the softest habit plane immediately (our own).

**Wikipedia:** [Cahn–Hilliard equation](https://en.wikipedia.org/wiki/Cahn%E2%80%93Hilliard_equation), [Spinodal decomposition](https://en.wikipedia.org/wiki/Spinodal_decomposition). It says: “The Cahn–Hilliard equation (after John W. Cahn and John E. Hilliard) is an equation of mathematical physics which describes the process of phase separation, spinodal decomposition, by which the two components of a binary fluid spontaneously separate and form domains pure in each component.”

**Sources:**

- J. W. Cahn, On Spinodal Decomposition in Cubic Crystals, Acta Metall. 10 (1962)

### Gibbs–Donnan ion balance sets osmotic swelling pressure in gels

**Remember:** Fixed network charges and electroneutrality trap counterions, creating Donnan osmotic pressure swelling charged gels.

*True by definition.* Rank \#7329. MSC 74F20 (Mixture effects in solid mechanics), 74L15. arXiv cond-mat.soft, physics.bio-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a charged hydrogel or biological tissue mixture containing immobile fixed charges c<sub>f</sub>, Gibbs–Donnan equilibrium enforces local electroneutrality c\_+ − c\_- = c<sub>f</sub> and equal electrochemical potentials of mobile cations and anions with an external salt bath c\*.

**Problem.** Equating mobile-ion chemical potentials gives c\_+ c\_- = (c\*)², forcing excess internal ion concentration √(c<sub>f</sub>² + 4(c\*)²) − 2c\* &gt; 0 and an exact Donnan osmotic pressure Δπ = RT(√(c<sub>f</sub>² + 4(c\*)²) − 2c\*) that prestresses the solid matrix.

**How the definition helps.** Eliminating the Donnan electric potential between cation and anion Boltzmann factors immediately multiplies them into c\_+ c\_- = (c\*)² (our own). Combining that product with electroneutrality c\_+ − c\_- = c<sub>f</sub> solves a quadratic for total internal ion count and osmotic swelling pressure in closed form (our own).

**Wikipedia:** [Gibbs–Donnan effect](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Donnan_effect), [Hydrogel](https://en.wikipedia.org/wiki/Hydrogel). It says: “The Gibbs–Donnan effect (also known as the Donnan's effect, Donnan law, Donnan equilibrium, or Gibbs–Donnan equilibrium) is a name for the behaviour of charged particles near a semi-permeable membrane that sometimes fail to distribute evenly across the two sides of the membrane.”

**Sources:**

- W. M. Lai, J. S. Hou, and V. C. Mow, A Triphasic Theory for the Swelling and Deformation Behaviors of Articular Cartilage, J. Biomech. Eng. 113 (1991)

### Stress-biased vacancy diffusion drives linear Nabarro–Herring creep

**Remember:** Shifting boundary vacancy energy by −σ<sub>n</sub> Ω drives Fickian diffusion across grains, yielding linear creep ε̇ ∝ σ/d².

*True by definition.* Rank \#7354. MSC 74F25 (Chemical and reactive effects in solid mechanics), 74C10, 74E15. arXiv cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Nabarro–Herring diffusional creep models a stressed crystal grain of size d whose boundary vacancy chemical potential shifts by −σ<sub>n</sub> Ω under normal traction σ<sub>n</sub> (atomic volume Ω), driving bulk lattice diffusion (or grain-boundary Coble diffusion).

**Problem.** At high temperature and low stress, vacancy diffusion across grains produces linear Newtonian solid creep with rate ε̇ ∝ (D<sub>L</sub> Ω / k<sub>B</sub> T) σ / d² (and d⁻³ for grain-boundary Coble creep), explaining why fine-grained ceramics creep much faster.

**How the definition helps.** Linearizing the Boltzmann vacancy-concentration shift Δc/c₀ ≈ σ Ω/(k<sub>B</sub> T) across a grain of diameter d gives concentration gradient ∝ σ/(k<sub>B</sub> T d) (our own). Applying Fick’s first law and dividing atomic flux by grain width d produces ε̇ ∝ σ/d² directly (our own).

**Wikipedia:** [Nabarro–Herring creep](https://en.wikipedia.org/wiki/Nabarro%E2%80%93Herring_creep), [Coble creep](https://en.wikipedia.org/wiki/Coble_creep). It says: “In Nabarro–Herring creep, atoms diffuse through the crystals, and the rate of creep varies inversely with the square of the grain size so fine-grained materials creep faster than coarser-grained ones.”

**Sources:**

- C. Herring, Diffusional Viscosity of a Polycrystalline Solid, J. Appl. Phys. 21 (1950)

### Strain-gradient flexoelectricity operates in every crystal symmetry

**Remember:** Coupling polarization to strain gradient P<sub>i</sub> = μ<sub>ijkl</sub> ∂<sub>l</sub> ε<sub>jk</sub> uses an even rank-4 tensor allowed in every crystal.

*True by definition.* Rank \#8183. MSC 74F15 (Electromagnetic effects in solid mechanics), 74A30. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Flexoelectricity couples electric polarization linearly to spatial strain gradients via P<sub>i</sub> = μ<sub>ijkl</sub> ∂ε<sub>jk</sub>/∂x<sub>l</sub>, governed by a fourth-rank polar flexoelectric tensor μ<sub>ijkl</sub>.

**Problem.** Unlike piezoelectricity (which vanishes in all centrosymmetric crystals), flexoelectricity is symmetry-allowed in every dielectric crystal class—including isotropic and centrosymmetric solids—and dominates electromechanical response at the nanoscale.

**How the definition helps.** Spatial inversion −I multiplies a rank-4 polar tensor by (−1)⁴ = +1, so Neumann’s principle never forbids μ<sub>ijkl</sub> (our own). Because a bending strain gradient scales inversely with thickness 1/h, flexoelectric voltage grows sharply as beams shrink to nanometer scale (our own).

**Wikipedia:** [Flexoelectricity](https://en.wikipedia.org/wiki/Flexoelectricity). It says: “Flexoelectricity is a property of a dielectric material where there is coupling between electrical polarization and a strain gradient. This phenomenon is closely related to piezoelectricity, but while piezoelectricity refers to polarization due to uniform strain, flexoelectricity specifically involves polarization due to strain that varies from point to point in the material.”

**Sources:**

- P. Zubko, G. Catalan, and A. K. Tagantsev, Flexoelectric Effect in Solids, Annu. Rev. Mater. Res. 43 (2013)

### Thermoelastic heat–strain coupling causes intrinsic vibration damping

**Remember:** Coupling strain rate −β T₀ tr ε̇ into heat diffusion proves vibrating elastic beams irreversibly dissipate energy into heat.

*True by definition.* Rank \#9153. MSC 74F05 (Thermal effects in solid mechanics), 74H45. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Coupled linear thermoelasticity pairs Duhamel–Neumann stress σ = C:ε − β(T − T₀)I with the coupled heat equation ρ c<sub>v</sub> Ṫ + β T₀ tr ε̇ = k ΔT, where compression heats the solid and tension cools it.

**Problem.** In a bending elastic resonator, irreversible heat flow from compressed warm fibers to stretched cool fibers produces intrinsic thermoelastic damping Q⁻¹ = Δ<sub>E</sub> · ωτ/(1 + ω²τ²) peaking when vibration frequency matches thermal diffusion rate 1/τ.

**How the definition helps.** Forming the coupled free-energy Lyapunov functional ½ ∫ (ε:C:ε + (ρ c<sub>v</sub>/T₀)θ²) dV makes mechanical and thermal coupling terms cancel, leaving exact dissipation rate −∫ (k/T₀)\|∇θ\|² dV ≤ 0 (our own). Evaluating this integral for a bending mode gives Zener’s classic Debye damping peak immediately (our own).

**Wikipedia:** [Thermoelastic damping](https://en.wikipedia.org/wiki/Thermoelastic_damping). It says: “Thermoelastic damping is a source of intrinsic material damping due to thermoelasticity present in almost all materials. As the name thermoelastic suggests, it describes the coupling between the elastic field in the structure caused by deformation and the temperature field.”

**Sources:**

- C. Zener, Internal Friction in Solids I, Phys. Rev. 52 (1937)

### Electric enthalpy equates direct and converse coupling

**Remember:** Electric enthalpy H(ε, E) = ½ε:C:ε − e:E:ε − ½E·κ·E forces direct and converse piezoelectric tensors to match.

*True by definition.* Rank \#13069. MSC 74F15 (Electromagnetic effects in solid mechanics). arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In linear piezoelectricity, the electric enthalpy density H(ε, E) Legendre-transforms internal energy from electric displacement D to electric field E so that stress is σ = ∂H/∂ε and displacement is D = −∂H/∂E.

**Problem.** Because both σ and −D derive from one smooth potential H(ε, E), the coupling tensor generating charge from strain equals the transpose of the converse tensor generating stress from electric field, and vanishes in any centrosymmetric crystal.

**How the definition helps.** Equality of mixed second partial derivatives ∂²H/(∂ε ∂E) = ∂²H/(∂E ∂ε) forces the direct and converse piezoelectric tensors to coincide identically (our own). Under spatial inversion ε stays even while E flips sign, killing the third-rank coupling tensor in centrosymmetric crystals (our own).

**Wikipedia:** [Piezoelectricity](https://en.wikipedia.org/wiki/Piezoelectricity). It says: “The piezoelectric effect is a reversible process: materials exhibiting the piezoelectric effect also exhibit the reverse piezoelectric effect, the internal generation of a mechanical strain resulting from an applied electric field.”

**Sources:**

- W. Voigt, Lehrbuch der Kristallphysik (1910)
- J. F. Nye, Physical Properties of Crystals (1985)

### Weak coercivity guarantees linear elastic existence

**Remember:** Recasting elastic equilibrium as a coercive weak form on H¹ invokes Lax–Milgram for instant existence.

*True by definition.* Rank \#1755. MSC 74G22 (Existence of solutions of equilibrium problems in solid mechanics), 74G30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak formulation of linear elasticity asks for u in a Sobolev Hilbert space V such that the strain-energy bilinear form a(u, v) = ∫ σ(u):ε(v) dV equals the load functional ℓ(v) for all test fields v ∈ V.

**Problem.** Whenever a(·,·) is continuous and coercive on V (via Korn’s inequality and positive-definite stiffness), Lax–Milgram guarantees a unique weak equilibrium displacement u depending continuously on every bounded load ℓ ∈ V\*.

**How the definition helps.** Integrating by parts moves one derivative onto v, relaxing C² smoothness to H¹ so Hilbert-space completeness applies (our own). Coercivity makes the associated operator invertible by Riesz representation, condensing existence, uniqueness, and stability into checking Korn’s inequality (our own).

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “The Lax–Milgram theorem, named after Peter Lax and Arthur Milgram who proved it in 1954, provides weak formulations for certain systems on Hilbert spaces.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. I: Three-Dimensional Elasticity (1988)

### Sobolev embeddings control finite-energy displacements

**Remember:** Bounding strain energy in W<sup>1,p</sup> automatically controls higher L<sup>q</sup> integrability or pointwise continuity.

*Makes the theorem clean to state or prove.* Rank \#2900. MSC 74G40 (Regularity of solutions of equilibrium problems in solid mechanics), 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Sobolev inequalities bound the L<sup>p\*</sup> norm (for p &lt; n) or Hölder continuity norm (for p &gt; n) of a displacement field u on an n-dimensional domain by its W<sup>1,p</sup> gradient norm.

**Problem.** Finite-energy elastic equilibria in 1D rods are automatically continuous, in 3D linear elasticity lie in L⁶, and in nonlinear elasticity with W<sup>1,p</sup> (p &gt; 3) growth are automatically Hölder continuous without point singularities.

**How the definition helps.** Scaling x → λx fixes the critical exponent p\* = np/(n − p), and integrating fundamental-theorem-of-calculus rays converts gradient control into pointwise or L<sup>p\*</sup> bounds (our own). This immediately rules out concentration singularities whenever stored-energy growth exceeds spatial dimension (our own).

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality). It says: “They are used to prove the Sobolev embedding theorem, which gives inclusions between certain Sobolev spaces, and the Rellich–Kondrachov theorem which gives slightly stronger conditions under which some Sobolev spaces are compactly embedded in others.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. I: Three-Dimensional Elasticity (1988)

### Hu–Washizu functional unifies all mixed elasticity laws

**Remember:** Varying displacement, strain, and stress independently via Lagrange multipliers recovers all three elasticity laws.

*True by definition.* Rank \#5469. MSC 74G65 (Energy minimization in equilibrium problems in solid mechanics), 74S05. arXiv math.NA, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Hu–Washizu three-field variational principle defines a generalized functional of independent displacement u, strain ε, and stress σ fields by appending the strain-displacement constraint ε = sym(∇u) with stress σ as Lagrange multiplier.

**Problem.** Stationarity of the Hu–Washizu functional is simultaneously equivalent to local equilibrium, the strain-displacement kinematic relation, Hooke’s constitutive law, and all displacement and traction boundary conditions.

**How the definition helps.** Setting the independent variations δσ, δε, and δu to zero yields ε = sym(∇u), σ = Cε, and div σ + b = 0 term by term without pre-imposing any constraint (our own). Eliminating subsets of fields specializes directly to potential energy, Hellinger–Reissner, and complementary energy principles (our own).

**Wikipedia:** [Hu–Washizu principle](https://en.wikipedia.org/wiki/Hu%E2%80%93Washizu_principle). It says: “In continuum mechanics, and in particular in finite element analysis, the Hu–Washizu principle is a variational principle which says that the action ∫Ve\[12εTCε−σTε+σT(∇u)−p¯Tu\]dV−∫SσeT¯Tu dS is stationary, where C is the elastic stiffness tensor.”

**Sources:**

- K. Washizu, Variational Methods in Elasticity and Plasticity (1982)

### Circular shafts maximize elastic torsional rigidity

**Remember:** Expressing torsional rigidity as a variational supremum lets Schwarz symmetrization prove disks are stiffest.

*True by definition.* Rank \#5499. MSC 74G45 (Bounds for solutions of equilibrium problems in solid mechanics), 74G65. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Saint-Venant’s torsional rigidity P of a simply connected cross section D is the variational supremum 4 sup<sub>f ∈ H₀¹(D)</sub> (∫<sub>D</sub> f dA)² / ∫<sub>D</sub> \|∇f\|² dA of Prandtl stress-function trial fields.

**Problem.** Saint-Venant’s theorem (proved by Pólya) states that among all simply connected prismatic bars of a given cross-sectional area A, the circular cross section achieves the strict maximum torsional rigidity A²/(2π).

**How the definition helps.** Rearranging each level set of f into a concentric disk of equal area preserves ∫ f dA while the isoperimetric inequality strictly decreases ∫ \|∇f\|² dA (our own). Plugging the symmetric rearrangement into the variational quotient immediately proves P(D) ≤ P(disk) (our own).

**Wikipedia:** [Saint-Venant's theorem](https://en.wikipedia.org/wiki/Saint-Venant%27s_theorem). It says: “Saint-Venant's theorem states that the simply connected cross section with maximal torsional rigidity is a circle. It is named after the French mathematician Adhémar Jean Claude Barré de Saint-Venant.”

**Sources:**

- G. Pólya and G. Szegő, Isoperimetric Inequalities in Mathematical Physics (1951)

### Fredholm orthogonality governs pure-traction solvability

**Remember:** Pure-traction elasticity has a solution if and only if body and surface loads do zero work on rigid motions.

*Rules out counterexamples.* Rank \#6362. MSC 74G22 (Existence of solutions of equilibrium problems in solid mechanics), 74B05. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In the pure-traction (Neumann) problem of linear elasticity, the six-dimensional space R of infinitesimal rigid displacements is the kernel of the strain operator, and loads orthogonal to R are called equilibrated.

**Problem.** A pure-traction linear elastic body admits an equilibrium displacement (unique up to rigid motions) if and only if total external force and total external torque vanish.

**How the definition helps.** Quotienting H¹ by the rigid-motion kernel R restores Korn coercivity, making the elasticity operator self-adjoint with closed range R⊥ via the Fredholm alternative (our own). Testing the weak equation against translations and infinitesimal rotations immediately forces zero net force and zero net torque (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative). It says: “In mathematics, the Fredholm alternative, named after Ivar Fredholm, is one of Fredholm's theorems and is a result in Fredholm theory.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. I: Three-Dimensional Elasticity (1988)

### Biharmonic ellipticity smooths interior plane stress

**Remember:** Reducing 2D elasticity to the elliptic biharmonic PDE ∇⁴φ = 0 guarantees analytic interior stress fields.

*True by definition.* Rank \#10121. MSC 74G40 (Regularity of solutions of equilibrium problems in solid mechanics), 74G05. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The biharmonic equation ∇⁴φ = Δ(Δφ) = 0 is the fourth-order elliptic PDE governing both the Airy stress function in unloaded 2D linear elasticity and the deflection of unloaded isotropic thin plates.

**Problem.** Away from boundaries and concentrated point loads, every plane-elastic stress distribution and unloaded plate deflection is infinitely smooth and real-analytic, even when boundary data are rough.

**How the definition helps.** The symbol \|ξ\|⁴ of ∇⁴ never vanishes for nonzero frequency ξ, making the operator strongly elliptic and hypoelliptic (our own). Interior smoothing therefore follows immediately, while any singularity in 2D elasticity must originate at a boundary corner, crack tip, or concentrated load (our own).

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “In mathematics, the biharmonic equation is a fourth-order partial differential equation which arises in areas of continuum mechanics, including linear elasticity theory and the solution of Stokes flows.”

**Sources:**

- A. P. S. Selvadurai, Partial Differential Equations in Mechanics, Vol. 2 (2000)

### Catastrophe potentials classify elastic snap-through

**Remember:** Reducing degenerate elastic potentials to fold and cusp normal forms classifies snap-through multiplicity.

*Makes the theorem clean to state or prove.* Rank \#10152. MSC 74G35 (Multiplicity of solutions of equilibrium problems in solid mechanics), 74G60. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Elementary catastrophe theory classifies local critical-point degeneracies of smooth parametrized potential energies V(q; λ) up to smooth coordinate changes into universal polynomial normal forms such as the fold and cusp.

**Problem.** Multi-branch equilibrium diagrams of shallow arches, imperfect columns, and spherical caps obey universal cusp-surface scaling laws for snap-through jumps and imperfection sensitivity.

**How the definition helps.** By the splitting lemma, non-degenerate curvature directions separate off as harmless squares, leaving only the one or two soft buckling modes in a low-degree Taylor polynomial (our own). Fold lines where V″ = 0 immediately locate sudden loss of stability and multiple coexisting equilibrium branches (our own).

**Wikipedia:** [Catastrophe theory](https://en.wikipedia.org/wiki/Catastrophe_theory). It says: “It considers the special case where the long-run stable equilibrium can be identified as the minimum of a smooth, well-defined potential function (Lyapunov function). Small changes in certain parameters of a nonlinear system can cause equilibria to appear or disappear”

**Sources:**

- J. M. T. Thompson and G. W. Hunt, Elastic Instability Phenomena (1984)

### Michell’s polar series solves every 2D wedge and ring

**Remember:** Separating the biharmonic Airy function in polar Fourier modes solves every circular-arc 2D elasticity problem.

*Makes the theorem clean to state or prove.* Rank \#11021. MSC 74G05 (Explicit solutions of equilibrium problems in solid mechanics), 74B05. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Michell solution is the complete separated polar-coordinate (r, θ) Fourier-series basis of biharmonic Airy stress functions φ(r, θ) satisfying ∇⁴φ = 0 in planar linear elasticity.

**Problem.** Any plane elastic equilibrium problem on a disk, annulus, half-plane, or wedge with traction boundary data can be solved explicitly by matching finite combinations of Michell’s radial-angular harmonics.

**How the definition helps.** Substituting φ<sub>n</sub>(r) cos(nθ) into ∇⁴φ = 0 reduces the fourth-order PDE to an Euler–Cauchy ODE with explicit power and logarithmic roots r<sup>±n</sup>, r<sup>2±n</sup>, ln r, and θ terms (our own). Boundary tractions then become independent linear algebraic equations for each Fourier harmonic n (our own).

**Wikipedia:** [Michell solution](https://en.wikipedia.org/wiki/Michell_solution). It says: “In continuum mechanics, the Michell solution is a general solution to the elasticity equations in polar coordinates (r,θ) developed by John Henry Michell in 1899. The solution is such that the stress components are in the form of a Fourier series in θ.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Irons’s patch test certifies non-conforming elements

**Remember:** Reproducing constant-strain states across arbitrary multi-element patches rules out non-convergent elements.

*Rules out counterexamples.* Rank \#11885. MSC 74G15 (Numerical approximation of solutions of equilibrium problems in solid mechanics), 74S05. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Bruce Irons’s patch test applies linear boundary displacements corresponding to an arbitrary constant strain field to a small irregular patch of finite elements with at least one interior node, checking whether the discrete solver reproduces the exact constant stress.

**Problem.** Passing the constant-strain patch test is necessary—and under stability conditions sufficient—for non-conforming, reduced-integration, or mixed structural finite elements to converge as mesh size vanishes.

**How the definition helps.** As element diameter h → 0, every smooth displacement field looks locally affine (constant strain), so any element that fails to balance constant stress across inter-element faces leaves an O(1) consistency error (our own). Testing a tiny patch directly verifies inter-element traction cancellation before full convergence proofs (our own).

**Wikipedia:** [Patch test (finite elements)](https://en.wikipedia.org/wiki/Patch_test_%28finite_elements%29). It says: “The patch test uses a partial differential equation on a domain consisting from several elements set up so that the exact solution is known and can be reproduced, in principle, with zero error.”

**Sources:**

- T. J. R. Hughes, The Finite Element Method (2000)

### Kelvin’s Green tensor builds elasticity by convolution

**Remember:** Kelvin’s Green tensor G(x) solves elasticity for a point load, building any bulk displacement by convolution.

*True by definition.* Rank \#12485. MSC 74G05 (Explicit solutions of equilibrium problems in solid mechanics), 74B05. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Kelvin fundamental solution G(x) of 3D isotropic Navier elasticity is the decaying 3×3 matrix field satisfying −div(C : ε(G e<sub>k</sub>)) = δ(x) e<sub>k</sub> in ℝ³, explicitly G<sub>ij</sub>(x) = \[1/(16πμ(1 − ν)r)\]\[(3 − 4ν)δ<sub>ij</sub> + x<sub>i</sub> x<sub>j</sub> / r²\].

**Problem.** For any compactly supported body force b in infinite homogeneous isotropic space, the exact elastic displacement is the convolution u(x) = ∫ G(x − y) b(y) dy.

**How the definition helps.** Linearity and translation invariance turn an arbitrary force distribution into a superposition of shifted point forces (our own). Applying the Navier operator to G \* b hits G with −div(C : ε(·)) to produce δ \* b = b directly (our own).

**Wikipedia:** [Fundamental solution](https://en.wikipedia.org/wiki/Fundamental_solution). It says: “The existence of a fundamental solution for any operator with constant coefficients — the most important case, directly linked to the possibility of using convolution to solve an arbitrary right hand side”

**Sources:**

- W. Thomson (Lord Kelvin), Note on the integration of the equations of equilibrium of an elastic solid, Camb. Dublin Math. J. 3 (1848)

### Internal displacement fields invert soft-tissue stiffness

**Remember:** Measuring full interior strains turns nonlinear elasticity inversion into a first-order transport PDE for μ(x).

*Makes the theorem clean to state or prove.* Rank \#12503. MSC 74G75 (Inverse problems in equilibrium solid mechanics), 74L15. arXiv physics.med-ph, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Elastography is the inverse equilibrium problem of reconstructing the spatially varying shear modulus μ(x) of a soft solid from internal displacement fields measured under known static or low-frequency loading.

**Problem.** Given full-field interior strain measurements of an incompressible elastic body, static equilibrium div(2μ ε − pI) = 0 determines relative stiffness maps μ(x) up to a boundary scaling constant.

**How the definition helps.** Whereas boundary-only Cauchy data yield a severely ill-posed nonlinear Calderón problem, knowing ε(x) throughout the interior turns equilibrium into a linear hyperbolic equation for the unknown scalar field μ(x) (our own). Stiffer inclusions therefore appear sharply wherever local strain drops under uniform stress transmission (our own).

**Wikipedia:** [Elastography](https://en.wikipedia.org/wiki/Elastography). It says: “Elastography is any of a class of medical imaging diagnostic methods that map the elastic properties and stiffness of soft tissue. The main idea is that whether the tissue is hard or soft will give diagnostic information about the presence or status of disease.”

**Sources:**

- P. E. Barbone and A. A. Oberai, A review of the mathematical and computational foundations of biomechanical imaging, in Computational Modeling in Biomechanics (2010)

### Stiffer solids reduce boundary work

**Remember:** Half boundary work maximizes load work minus energy, so stiffer solids reduce boundary compliance monotonically.

*True by definition.* Rank \#13467. MSC 74G75 (Inverse problems in equilibrium solid mechanics), 74G65. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a fixed boundary force, the trial value of a displacement is the applied work of the force through it minus its stored energy. Trial displacements vanish on the clamped boundary. The work of the force is its work through the equilibrium displacement.

**Problem.** Take a bounded isotropic linear elastic body without body force, clamped on a boundary part of positive area. If both elastic coefficients stay bounded above and away from zero, increasing them pointwise cannot increase the work of a fixed boundary force.

**How the definition helps.** The equilibrium equation shows that half the work of the force is the maximum trial value (our own). Stored energy grows with the elastic coefficients, while applied work does not depend on them (our own). So raising the coefficients cannot raise any trial value, and hence cannot raise the maximum (our own).

**Paper or page:** [Resolution Guarantees for the Reconstruction of Inclusions in Linear Elasticity Based on Monotonicity Methods](https://arxiv.org/abs/2208.06865v1). It says: “λ₀ ≤ λ₁ and μ₀ ≤ μ₁ implies Λ(λ₀, μ₀) ≥ Λ(λ₁, μ₁).”

**Sources:** none listed.

### Hyperbolic energy cones enforce finite propagation speed

**Remember:** Integrating energy over a backward cone of slope c<sub>P</sub> proves disturbances never outrun the fastest wave.

*True by definition.* Rank \#3496. MSC 74H25 (Uniqueness of solutions of dynamical problems in solid mechanics), 74J05, 35L05. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a hyperbolic elastodynamic system with maximum characteristic wave speed c<sub>P</sub>, the backward domain of dependence of (x₀, t₀) is the solid cone {(x, t) : \|x − x₀\| ≤ c<sub>P</sub>(t₀ − t)}.

**Problem.** If two elastodynamic solutions share identical initial data and body forces inside the backward cone of (x₀, t₀), they coincide identically at (x₀, t₀), proving local uniqueness and finite propagation speed.

**How the definition helps.** Applying the divergence theorem to the energy-momentum flux over a truncated backward cone shows the lateral flux is non-negative whenever cone slope ≥ c<sub>P</sub> by Cauchy–Schwarz (our own). Hence cone-slice energy is non-increasing in time; zero initial data on the base forces zero motion everywhere inside (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “More precisely, the Cauchy problem can be locally solved for arbitrary initial data along any non-characteristic hypersurface. Many of the equations of mechanics are hyperbolic”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### Wiener–Khinchin turns random vibrations into spectral algebra

**Remember:** Fourier-transforming autocorrelation maps stationary random loads through \|H(ω)\|² to exact mean-square response.

*True by definition.* Rank \#4181. MSC 74H50 (Random vibrations in dynamical problems in solid mechanics), 60G10. arXiv math.PR, physics.class-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wiener–Khinchin theorem defines the power spectral density S<sub>X</sub>(ω) of a wide-sense stationary random excitation X(t) as the Fourier transform of its autocorrelation function R<sub>X</sub>(τ) = E\[X(t) X(t + τ)\].

**Problem.** Passing a stationary random wind or seismic load through a linear structure with frequency response H(ω) multiplies its spectrum algebraically as S<sub>Y</sub>(ω) = \|H(ω)\|² S<sub>X</sub>(ω), whose integral equals the response variance E\[Y²\].

**How the definition helps.** Time-domain response convolution turns into simple multiplication in frequency space, converting double correlation integrals into a single spectral integral ∫ \|H(ω)\|² S<sub>X</sub>(ω) dω (our own). Mean-square structural fatigue stress under white noise then reduces to a closed-form residue integral (our own).

**Wikipedia:** [Wiener–Khinchin theorem](https://en.wikipedia.org/wiki/Wiener%E2%80%93Khinchin_theorem). It says: “the Wiener–Khinchin theorem or Wiener–Khintchine theorem, also known as the Wiener–Khinchin–Einstein theorem or the Khinchin–Kolmogorov theorem, states that the power spectral density of a wide-sense-stationary random process is equal to the Fourier transform of that process's autocorrelation function.”

**Sources:**

- S. H. Crandall and W. D. Mark, Random Vibration in Mechanical Systems (1963)

### Sturm–Liouville spectra encode 1D rod density and stiffness

**Remember:** Self-adjoint 1D bar vibration operators produce complete orthogonal eigenbases whose two-BC spectra recover ρ(x).

*Makes the theorem clean to state or prove.* Rank \#4806. MSC 74H75 (Inverse problems in dynamical solid mechanics), 34B24. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A regular Sturm–Liouville problem −(p(x) y′)′ + q(x) y = λ w(x) y with separated endpoint conditions governs longitudinal and torsional vibrations of inhomogeneous elastic rods of stiffness p(x) and mass density w(x).

**Problem.** Every regular inhomogeneous rod possesses a complete w-orthogonal basis of real eigenmodes with strictly increasing frequencies, and by Borg’s inverse theorem two spectra under distinct end conditions uniquely determine the profile.

**How the definition helps.** Self-adjointness in L²(w dx) forces real eigenvalues and orthogonal modes immediately by Green’s identity (our own). Because one spectrum leaves symmetric density ambiguity, adding a second boundary condition fixes the norming constants needed to invert the spectral map uniquely (our own).

**Wikipedia:** [Sturm–Liouville theory](https://en.wikipedia.org/wiki/Sturm%E2%80%93Liouville_theory). It says: “In particular, for a "regular" Sturm–Liouville problem, it can be shown that there are an infinite number of eigenvalues each with a unique eigenfunction, and that these eigenfunctions form an orthonormal basis of a certain Hilbert space of functions.”

**Sources:**

- G. M. L. Gladwell, Inverse Problems in Vibration (2004)

### Strain-dependent speed drives finite-time gradient blow-up

**Remember:** In inviscid Burgers-type elasticity, faster compressed peaks overtake troughs so ∂u/∂x blows up in finite time.

*Rules out counterexamples.* Rank \#5528. MSC 74H35 (Singularities, blow-up, stress concentrations for dynamical problems in solid mechanics), 74J40, 35L67. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The inviscid Burgers equation ∂<sub>t</sub> v + v ∂<sub>x</sub> v = 0 is the canonical simple-wave reduction of 1D nonlinear elastodynamics when local wave speed c(ε) varies genuinely with strain ε.

**Problem.** Even arbitrarily small, smooth, compactly supported initial compressions in genuinely nonlinear elastic rods suffer gradient catastrophe (shock formation) in finite time T\* = −1 / min(v₀′(x)).

**How the definition helps.** Along each characteristic x(t) = x₀ + v₀(x₀) t, the wave amplitude v stays constant while the spatial derivative satisfies v<sub>x</sub> = v₀′(x₀) / (1 + t v₀′(x₀)) (our own). Wherever v₀′(x₀) &lt; 0, neighboring characteristics cross and \|v<sub>x</sub>\| → ∞ at the exact breaking time T\* (our own).

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “Burgers' equation or Bateman–Burgers equation is a fundamental partial differential equation and convection–diffusion equation occurring in various areas of applied mathematics, such as fluid mechanics, nonlinear acoustics, gas dynamics”

**Sources:**

- C. M. Dafermos, Hyperbolic Conservation Laws in Continuum Physics (2016)

### Non-conservative fluid loads trigger aeroelastic flutter

**Remember:** Aerodynamic lift breaks stiffness symmetry, letting modes coalesce into flutter even without static buckling.

*Rules out counterexamples.* Rank \#6389. MSC 74H55 (Stability of dynamical problems in solid mechanics), 74F10, 70J25. arXiv physics.flu-dyn, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Aeroelasticity couples structural inertia and elastic stiffness to non-conservative flow-induced aerodynamic loads, producing an unsymmetric effective stiffness matrix K − q A(U) depending on flow speed U.

**Problem.** Because non-conservative circulatory forces have nonsymmetric stiffness, an airfoil or beam can lose stability either statically (divergence, det = 0) or dynamically (flutter, coalescence of bending and torsion frequencies into complex conjugates).

**How the definition helps.** In conservative elasticity, symmetric stiffness guarantees purely real ω², so stability can only fail through ω = 0 static buckling (our own). Breaking symmetry allows two real eigenvalues to collide and split off into the complex plane with positive growth rate, invalidating purely static buckling checks (our own).

**Wikipedia:** [Aeroelasticity](https://en.wikipedia.org/wiki/Aeroelasticity). It says: “Aircraft are designed to avoid the following aeroelastic problems: divergence where the aerodynamic forces increase the twist of a wing which further increases forces; control reversal where control activation produces an opposite aerodynamic moment that reduces, or in extreme cases reverses, the control effectiveness; and flutter which is uncontained vibration that can lead to the destruction of an aircraft.”

**Sources:**

- R. L. Bisplinghoff, H. Ashley, and R. L. Halfman, Aeroelasticity (1996)

### Fokker–Planck PDE solves nonlinear random-vibration densities

**Remember:** Lifting stochastic oscillators to a deterministic PDE for p(x, v, t) yields exact Gibbs stationary distributions.

*Makes the theorem clean to state or prove.* Rank \#6417. MSC 74H50 (Random vibrations in dynamical problems in solid mechanics), 35Q84. arXiv math.PR, cond-mat.stat-mech. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Fokker–Planck (Kolmogorov forward) equation is the linear parabolic PDE governing the evolution of the joint phase-space probability density p(x, v, t) of a nonlinear mechanical oscillator driven by white-noise forcing.

**Problem.** For any linearly damped nonlinear elastic oscillator under additive white noise, the stationary Fokker–Planck equation integrates explicitly to the Boltzmann–Gibbs density p(x, v) ∝ exp(−H(x, v)/D).

**How the definition helps.** Replacing stochastic sample paths with a deterministic probability flux splits the generator into a Liouville Hamiltonian part (which annihilates any function of energy H) and a velocity drift-diffusion pair (our own). Balancing damping drift against noise diffusion cancels the probability current identically at p ∝ exp(−2c H / S₀) (our own).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces”

**Sources:**

- Y. K. Lin and G. Q. Cai, Probabilistic Structural Dynamics (1995)

### Rice’s formula counts random structural threshold crossings

**Remember:** Integrating positive velocity flux ∫₀<sup>∞</sup> v p(u, v) dv gives the exact mean rate of random stress exceedances.

*True by definition.* Rank \#8205. MSC 74H50 (Random vibrations in dynamical problems in solid mechanics), 60G15, 70L05. arXiv math.PR, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Rice’s upcrossing formula gives the expected number of upward crossings per unit time of a stress or deflection level u by a smooth stationary random vibration X(t) as ν⁺(u) = ∫₀<sup>∞</sup> v p<sub>X, Ẋ</sub>(u, v) dv.

**Problem.** For any stationary Gaussian structural response with displacement variance σ<sub>X</sub>² and velocity variance σ<sub>Ẋ</sub>², the exact upcrossing rate is ν⁺(u) = (σ<sub>Ẋ</sub>/(2π σ<sub>X</sub>)) exp(−u²/(2σ<sub>X</sub>²)), governing first-passage reliability and high-cycle fatigue.

**How the definition helps.** In an infinitesimal interval dt, an upcrossing occurs iff X(t) sits in \[u − v dt, u\] with positive velocity v &gt; 0, contributing probability v dt p(u, v) dv (our own). Integrating over all v &gt; 0 directly yields Rice’s formula, and Gaussian independence of X(t) and Ẋ(t) evaluates the integral in closed form (our own).

**Wikipedia:** [Rice's formula](https://en.wikipedia.org/wiki/Rice%27s_formula). It says: “In probability theory, Rice's formula, also known as Kac–Rice formula, counts the average number of times an ergodic stationary process X(t) per unit time crosses a fixed level u.”

**Sources:**

- D. E. Newland, An Introduction to Random Vibrations, Spectral and Wavelet Analysis (1993)

### Supersonic moving loads focus stress on a Mach cone

**Remember:** A load outrunning elastic wave speed c focuses wavelets onto a singular Mach cone of half-angle arcsin(c/v).

*True by definition.* Rank \#11043. MSC 74H35 (Singularities, blow-up, stress concentrations for dynamical problems in solid mechanics), 74J10. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Mach wave (or Mach cone) in an elastic medium is the conical envelope of elementary wavelets radiated by a concentrated load moving at speed v exceeding the shear speed c<sub>S</sub> or longitudinal speed c<sub>P</sub>.

**Problem.** When a surface or interior load crosses the shear or P-wave speed threshold, the steady moving-frame PDE changes type from elliptic to hyperbolic and develops sharp stress singularities along trailing Mach cones of half-angle arcsin(c/v).

**How the definition helps.** In moving coordinates ξ = x − vt, the operator (1 − v²/c²) ∂²\_ξ + ∂²<sub>y</sub> flips sign when v &gt; c (our own). Real characteristics emerge at slope ±(v²/c² − 1)<sup>-1/2</sup>, concentrating every emitted wavelet coherently along the Mach envelope (our own).

**Wikipedia:** [Mach wave](https://en.wikipedia.org/wiki/Mach_wave). It says: “In fluid dynamics, a Mach wave, also known as a weak discontinuity, is a pressure wave traveling with the speed of sound caused by a slight change of pressure added to a compressible flow.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Guyan condensation slaves unloaded dynamic DOFs

**Remember:** Eliminating unloaded interior degrees of freedom via static stiffness slashes structural vibration model size.

*Makes the theorem clean to state or prove.* Rank \#11910. MSC 74H15 (Numerical approximation of solutions of dynamical problems in solid mechanics), 74S05. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Guyan (static) reduction partitions structural degrees of freedom into retained master coordinates u<sub>m</sub> and omitted slave coordinates u<sub>s</sub>, expressing u<sub>s</sub> = −K<sub>ss</sub>⁻¹ K<sub>sm</sub> u<sub>m</sub> by neglecting slave inertia in the partitioned stiffness block.

**Problem.** Projecting mass and stiffness onto the static condensation subspace yields a small symmetric reduced eigenproblem (K<sub>R</sub>, M<sub>R</sub>) that preserves static compliance exactly and accurately approximates low-frequency structural modes.

**How the definition helps.** At low frequencies ω² M<sub>ss</sub> ≪ K<sub>ss</sub>, slave coordinates track master deflections quasi-statically through the Schur complement T = \[I; −K<sub>ss</sub>⁻¹ K<sub>sm</sub>\] (our own). Congruence projection T<sup>T</sup> K T and T<sup>T</sup> M T guarantees symmetry and Rayleigh–Ritz upper bounds on every retained frequency (our own).

**Wikipedia:** [Guyan reduction](https://en.wikipedia.org/wiki/Guyan_reduction). It says: “In computational mechanics, Guyan reduction, is a dimensionality reduction method which reduces the number of degrees of freedom by ignoring the inertial terms of the equilibrium equations and expressing the unloaded degrees of freedom in terms of the loaded degrees of freedom.”

**Sources:**

- R. R. Craig Jr. and A. J. Kurdila, Fundamentals of Structural Dynamics (2006)

### KdV balances nonlinearity and dispersion into solitons

**Remember:** Balancing nonlinear steepening u u<sub>x</sub> against geometric dispersion u<sub>xxx</sub> locks pulses into stable sech² solitons.

*True by definition.* Rank \#2036. MSC 74J35 (Solitary waves in solid mechanics), 35Q53. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Korteweg–de Vries (KdV) equation u<sub>t</sub> + 6 u u<sub>x</sub> + u<sub>xxx</sub> = 0 is the universal long-wave, weak-nonlinearity reduction of dispersive elastic rods, shells, and nonlinear atomic chains.

**Problem.** Instead of breaking into shocks or spreading out, elastic pulses in dispersive waveguides form exact sech² solitary waves whose speed is proportional to amplitude and which emerge unscathed from mutual collisions.

**How the definition helps.** In a co-moving frame ξ = x − vt, integrating u<sub>xxx</sub> + 6u u<sub>x</sub> − v u\_ξ = 0 twice yields an exact 1D potential well whose homoclinic orbit is ½v sech²(½√v ξ) (our own). Lateral inertia (Poisson dispersion) continuously counteracts nonlinear steepening to stabilize the pulse permanently (our own).

**Wikipedia:** [Korteweg–De Vries equation](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_equation). It says: “It is particularly notable as the prototypical example of an integrable PDE, exhibiting typical behaviors such as a large number of explicit solutions, in particular soliton solutions, and an infinite number of conserved quantities”

**Sources:**

- A. V. Porubov, Amplification of Nonlinear Strain Waves in Solids (2003)

### Bloch factorization reduces periodic waves to one unit cell

**Remember:** Factoring crystal waves as u(x) = e<sup>ik·x</sup> U(x) compresses an infinite lattice to one Brillouin-zone cell.

*True by definition.* Rank \#2502. MSC 74J05 (Linear waves in solid mechanics), 74Q10. arXiv cond-mat.mtrl-sci, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Bloch’s theorem writes every time-harmonic elastic eigenwave in a spatially periodic composite or phononic crystal as a plane-wave phase e<sup>ik·x</sup> times a lattice-periodic amplitude U<sub>k</sub>(x).

**Problem.** Wave propagation through an infinite periodic solid decomposes into discrete dispersion bands ω<sub>n</sub>(k) computed on a single unit cell, revealing exact frequency band gaps where no real wavevector k propagates.

**How the definition helps.** Lattice translation operators commute with the periodic elasticity operator and are unitary, so joint eigenfunctions pick up only a unit-modulus phase e<sup>ik·a</sup> per lattice step (our own). Restricting k to the compact first Brillouin zone turns an unbounded-domain PDE into a parametric family of compact self-adjoint cell eigenproblems (our own).

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem). It says: “In condensed matter physics, Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions.”

**Sources:**

- L. Brillouin, Wave Propagation in Periodic Structures (1953)

### Entropy increase selects unique compressive solid shocks

**Remember:** Requiring entropy growth across a shock forces characteristics to impinge from both sides, banning rarefactions.

*Rules out counterexamples.* Rank \#4205. MSC 74J40 (Shocks and related discontinuities in solid mechanics), 35L65. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The thermodynamic shock admissibility (Lax entropy) condition requires a weak shock discontinuity to dissipate mechanical energy into positive entropy production \[\[s\]\] ≥ 0, equivalently c(ε<sub>R</sub>) &lt; U &lt; c(ε<sub>L</sub>) for convex stress-strain laws.

**Problem.** Weak solutions of nonlinear elastodynamic conservation laws are non-unique under Rankine–Hugoniot jumps alone, but imposing entropy increase rules out unphysical rarefaction shocks and selects the unique physical shock wave.

**How the definition helps.** Rankine–Hugoniot relations are time-reversible, admitting both compressive shocks and entropy-decreasing expansion shocks (our own). Requiring characteristics to run into the shock front rather than emerge out of it guarantees information flows causally and matches the zero-viscosity limit of damped solids (our own).

**Wikipedia:** [Shock wave](https://en.wikipedia.org/wiki/Shock_wave). It says: “When a shock wave passes through matter, energy is preserved but entropy increases. This change in the matter's properties manifests itself as a decrease in the energy which can be extracted as work”

**Sources:**

- C. M. Dafermos, Hyperbolic Conservation Laws in Continuum Physics (2016)

### Mid-plane parity splits Lamb plate waves into S and A modes

**Remember:** Mid-plane reflection symmetry decouples guided plate waves into symmetric (S) and antisymmetric (A) Lamb modes.

*True by definition.* Rank \#5555. MSC 74J15 (Surface waves in solid mechanics), 74K20. arXiv physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Rayleigh–Lamb waves are plane-strain guided elastic waves propagating along a traction-free elastic plate of thickness 2h, classified by mid-plane reflection parity into symmetric (extensional) and antisymmetric (flexural) modes.

**Problem.** Traction-free plate boundary conditions factor into two independent transcendental Rayleigh–Lamb dispersion equations whose lowest modes reduce at long wavelengths to longitudinal bar stretching (S₀) and Kirchhoff plate bending (A₀).

**How the definition helps.** Because the plate geometry and traction-free faces are invariant under thickness reflection z → −z, the 4×4 boundary determinant block-diagonalizes cleanly into two 2×2 determinants for even and odd potentials (our own). High-frequency limits of both branches collapse smoothly onto the Rayleigh surface-wave speed (our own).

**Wikipedia:** [Lamb waves](https://en.wikipedia.org/wiki/Lamb_waves). It says: “In solid mechanics, Lamb waves propagate in solid plates or spheres. They are elastic waves whose particle motion lies in the plane that contains the direction of wave propagation and the direction perpendicular to the plate.”

**Sources:**

- K. F. Graff, Wave Motion in Elastic Solids (1975)

### Travel-time tomography inverts ray slowness via line integrals

**Remember:** Integrating slowness 1/c along ray paths turns boundary arrival times into an invertible Radon transform.

*Makes the theorem clean to state or prove.* Rank \#5585. MSC 74J25 (Inverse problems for waves in solid mechanics), 86A15. arXiv physics.geo-ph, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Seismic travel-time tomography parameterizes an inhomogeneous solid by slowness s(x) = 1/c(x) so the arrival time along a ray γ equals the linear line integral T(γ) = ∫\_γ s(x) dℓ.

**Problem.** By Fermat’s principle, first-order perturbations in ray paths contribute zero to arrival times, so boundary travel-time anomalies invert linearly via the Radon or geodesic X-ray transform to map interior elastic wave speeds.

**How the definition helps.** Because slowness s = 1/c enters T = ∫ s dℓ linearly—unlike velocity c—and Fermat stationarity kills the ray-perturbation term δγ to first order, nonlinear ray travel times linearize cleanly (our own). Inverting all chord integrals recovers 2D and 3D subsurface stiffness structure (our own).

**Wikipedia:** [Seismic tomography](https://en.wikipedia.org/wiki/Seismic_tomography). It says: “Seismic tomography or seismotomography is a technique for imaging the subsurface of the Earth using seismic waves. The properties of seismic waves are modified by the material through which they travel.”

**Sources:**

- G. Nolet, A Breviary of Seismic Tomography (2008)

### Zoeppritz continuity determines P–S interface mode conversion

**Remember:** Matching horizontal slowness and four continuity conditions fixes all reflected and transmitted P and S amplitudes.

*True by definition.* Rank \#6443. MSC 74J20 (Wave scattering in solid mechanics), 86A15. arXiv physics.geo-ph, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Zoeppritz equations are the 4×4 linear algebraic system equating normal and tangential displacements and tractions across a welded plane interface between two isotropic elastic half-spaces under an oblique plane wave.

**Problem.** An obliquely incident P- or SV-wave generically converts into four outgoing waves—reflected P, reflected S, transmitted P, and transmitted S—whose angles obey Snell’s law sin θ / c = const and whose amplitudes follow uniquely from Zoeppritz’s matrix.

**How the definition helps.** Translational invariance along the interface forces all five waves to share the exact same horizontal slowness p = sin θ / c (our own). Cancelling the common interface phase leaves a 4×4 algebraic system uniquely fixing all four mode-converted amplitude ratios (our own).

**Wikipedia:** [Zoeppritz equations](https://en.wikipedia.org/wiki/Zoeppritz_equations). It says: “In geophysics and reflection seismology, the Zoeppritz equations are a set of equations that describe the partitioning of seismic wave energy at an interface, due to mode conversion.”

**Sources:**

- K. Aki and P. G. Richards, Quantitative Seismology (2002)

### Frenkel–Kontorova kinks model mobile crystal dislocations

**Remember:** Harmonic atom springs on a periodic substrate yield sine-Gordon kink solitons modeling mobile dislocations.

*True by definition.* Rank \#6478. MSC 74J35 (Solitary waves in solid mechanics), 74E15. arXiv cond-mat.mtrl-sci, nlin.PS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Frenkel–Kontorova model couples a 1D chain of harmonically linked atoms to a sinusoidal substrate potential, whose continuum limit is the integrable sine-Gordon PDE φ<sub>tt</sub> − c² φ<sub>xx</sub> + ω₀² sin φ = 0.

**Problem.** A crystal dislocation corresponds to a topological 2π-kink solitary wave that glides smoothly across the lattice at any subsonic speed v &lt; c with Lorentz-contracted core width and conserved topological charge.

**How the definition helps.** The periodic substrate wells create discrete vacua φ = 2πn separated by energy barriers, so any smooth transition from 0 to 2π cannot unwind continuously (our own). In the continuum limit, exact relativistic invariance maps the static Peierls–Nabarro kink directly to a traveling dislocation soliton (our own).

**Wikipedia:** [Frenkel–Kontorova model](https://en.wikipedia.org/wiki/Frenkel%E2%80%93Kontorova_model). It says: “Originally introduced by Yakov Frenkel and Tatiana Kontorova in 1938 to describe the structure and dynamics of a crystal lattice near a dislocation core, the FK model has become one of the standard models in condensed matter physics”

**Sources:**

- O. M. Braun and Y. S. Kivshar, The Frenkel–Kontorova Model (2004)

### Time-reversal symmetry refocuses scattered waves on sources

**Remember:** Second-order time invariance lets time-reversed boundary recordings retrace scatterers back onto an unknown source.

*True by definition.* Rank \#6509. MSC 74J25 (Inverse problems for waves in solid mechanics), 74J20. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A time-reversal mirror records elastic waves arriving at a boundary array over \[0, T\], reverses the recordings in time as u(x, T − t), and re-emits them into the same lossless heterogeneous solid.

**Problem.** Even in strongly scattering, unknown heterogeneous solids, re-emitted time-reversed waves collapse synchronously back onto the original point source or defect with resolution enhanced by multipath scattering.

**How the definition helps.** Because the lossless elastodynamic PDE contains only second time derivatives ∂²<sub>t</sub>, u(x, T − t) solves the exact same PDE with reversed velocities (our own). By reciprocity, multipath reflections that scramble forward waves automatically widen the effective focusing aperture upon reversal (our own).

**Wikipedia:** [Time reversal signal processing](https://en.wikipedia.org/wiki/Time_reversal_signal_processing). It says: “Time reversal signal processing is a signal processing technique that has three main uses: creating an optimal carrier signal for communication, reconstructing a source event, and focusing high-energy waves to a point in space.”

**Sources:**

- J.-P. Fouque, J. Garnier, G. Papanicolaou, and K. Sølna, Wave Propagation and Time Reversal in Randomly Layered Media (2007)

### Low-speed surface layers trap dispersive Love shear waves

**Remember:** A slower surface layer over a stiff substrate traps SH waves by total reflection into dispersive Love modes.

*Rules out counterexamples.* Rank \#8233. MSC 74J15 (Surface waves in solid mechanics), 86A15. arXiv physics.geo-ph, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Love wave is a horizontally polarized transverse surface wave (SH mode) guided inside a surface layer of shear speed c₁ bonded to a faster elastic half-space of shear speed c₂ &gt; c₁.

**Problem.** While a homogeneous traction-free half-space cannot support pure SH surface waves, adding a slower surface layer traps infinitely many dispersive Love modes with phase speeds c₁ &lt; c(ω) &lt; c₂.

**How the definition helps.** In a single uniform half-space, traction-free boundary conditions force an evanescent SH wave’s amplitude to vanish identically (our own). With c₁ &lt; c &lt; c₂, waves oscillate vertically inside the layer while decaying exponentially into the substrate, matching shear traction at discrete dispersive frequencies (our own).

**Wikipedia:** [Love wave](https://en.wikipedia.org/wiki/Love_wave). It says: “In solid mechanics, Love waves, named after Augustus Edward Hough Love, are horizontally polarized surface waves. The Love wave is a result of the interference of many shear waves (S-waves) guided by an elastic layer, which is welded to an elastic half space on one side while bordering a vacuum on the other side.”

**Sources:**

- A. E. H. Love, Some Problems of Geodynamics (1911)

### Potentials separate elastic wave modes

**Remember:** Helmholtz potentials split displacement into curl-free and div-free parts, decoupling P-waves and S-waves.

*Makes the theorem clean to state or prove.* Rank \#10180. MSC 74J10 (Bulk waves in solid mechanics). arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Helmholtz potentials of a planar displacement are two scalar functions that build it. The displacement is the gradient of the first plus the gradient of the second rotated through a right angle.

**Problem.** In a uniform isotropic linear elastic solid without body force, let the Helmholtz potentials be time-harmonic at one nonzero frequency. If they solve the compression and shear wave equations respectively, their displacement solves the interior elastic wave equation, though boundary conditions can couple them.

**How the definition helps.** The first part has zero curl and the second has zero divergence (our own). The elastic operator acts on a curl-free field with the compression speed and on a divergence-free field with the shear speed (our own). Derivatives commute with the constant-coefficient scalar wave operators, so each part solves the elastic equation, and so does their sum (our own).

**Paper or page:** [A virtual element method for the solution of 2D time-harmonic elastic wave equations via scalar potentials](https://arxiv.org/abs/2303.10696v1). It says: “the decoupling of the elastic vector field into scalar Pressure (P-) and Shear (S-) waves via a suitable Helmholtz-Hodge decomposition.”

**Sources:** none listed.

### Christoffel’s matrix diagonalizes crystal wave speeds

**Remember:** Contracting stiffness with direction n gives symmetric Γ<sub>ik</sub> = C<sub>ijkl</sub> n<sub>j</sub> n<sub>l</sub> whose eigenpairs give wave speeds.

*True by definition.* Rank \#10214. MSC 74J10 (Bulk waves in solid mechanics), 74E10. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a plane wave propagating along unit direction n in an anisotropic elastic solid of stiffness C and density ρ, the Christoffel acoustic tensor is the 3×3 matrix Γ<sub>ik</sub>(n) = C<sub>ijkl</sub> n<sub>j</sub> n<sub>l</sub>.

**Problem.** In any anisotropic elastic crystal with positive-definite stiffness, every propagation direction n supports three mutually orthogonal plane-wave polarizations with strictly positive wave speeds given by Γ(n)p = ρc² p.

**How the definition helps.** Substituting a plane wave u = p f(n·x − ct) into the elastodynamic PDE collapses all spatial derivatives into the matrix eigenvalue equation Γ(n)p = ρc² p (our own). Major symmetry of C makes Γ(n) real symmetric, so the spectral theorem gives three orthogonal real polarizations at once (our own).

**Wikipedia:** [Brillouin spectroscopy](https://en.wikipedia.org/wiki/Brillouin_spectroscopy). It says: “The Christoffel Equation is essentially an eigenvalue problem which relates the elastic tensor, c<sub>ijkl</sub>, to the crystal orientation and the orientation of the incident light, Λ<sub>kl</sub>, to a matrix, λ<sub>kl</sub>, whose eigenvalues are equal to ρV², where ρ is density and V is acoustic velocity.”

**Sources:**

- B. A. Auld, Acoustic Fields and Waves in Solids (1973)
- F. I. Fedorov, Theory of Elastic Waves in Crystals (1968)

### Elastic anharmonicity pumps energy into second harmonics

**Remember:** Quadratic elastic stress βε² lets a pure sine wave pump energy into a 2ω harmonic growing linearly in distance.

*True by definition.* Rank \#11062. MSC 74J30 (Nonlinear waves in solid mechanics), 74B20. arXiv physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In weakly nonlinear elastodynamics, expanding stress as σ(ε) = E(ε + ½β ε²) introduces the acoustic nonlinearity parameter β measuring third-order elastic constants and lattice anharmonicity.

**Problem.** An initially monochromatic longitudinal wave of frequency ω and amplitude A₁ propagating in a weakly nonlinear solid generates a second harmonic of amplitude A₂ ∝ β k² A₁² x growing linearly with distance x before shock formation.

**How the definition helps.** Because the squared fundamental sin²(kx − ωt) = ½\[1 − cos(2kx − 2ωt)\] propagates at the exact same speed as the 2ω harmonic in a non-dispersive solid, resonant phase matching causes cumulative linear growth in x (our own). Measuring A₂/A₁² thus nondestructively probes micro-damage and fatigue (our own).

**Wikipedia:** [Nonlinear acoustics](https://en.wikipedia.org/wiki/Nonlinear_acoustics). It says: “Large amplitudes require using full systems of governing equations of fluid dynamics (for sound waves in liquids and gases) and elasticity (for sound waves in solids). These equations are generally nonlinear, and their traditional linearization is no longer possible.”

**Sources:**

- M. F. Hamilton and D. T. Blackstock, Nonlinear Acoustics (1998)

### Bonded interfaces trap evanescent Stoneley waves

**Remember:** Matching evanescent P and S potentials at a welded interface traps a Stoneley wave below both shear speeds.

*True by definition.* Rank \#11562. MSC 74J15 (Surface waves in solid mechanics), 74F10. arXiv physics.class-ph, physics.geo-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Stoneley wave (or Scholte wave at a fluid-solid boundary) is an interface-guided elastic wave formed by coupling exponentially decaying P and S potentials on both sides of a bonded plane interface.

**Problem.** Whenever the shear speeds of two welded isotropic solids are sufficiently close, a non-dispersive interface wave exists whose energy stays exponentially localized at the boundary and travels slower than both bulk shear speeds.

**How the definition helps.** Enforcing continuity of two displacement and two traction components across the plane interface yields a 4×4 homogeneous secular determinant (our own). Real roots c &lt; min(c<sub>S1</sub>, c<sub>S2</sub>) make all four decay constants real, trapping wave energy permanently along the interface (our own).

**Wikipedia:** [Stoneley wave](https://en.wikipedia.org/wiki/Stoneley_wave). It says: “A Stoneley wave is a boundary wave (or interface wave) that typically propagates along a solid-solid interface. When found at a liquid-solid interface, this wave is also referred to as a Scholte wave. The wave is of maximum intensity at the interface and decreases exponentially away from it.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Epitaxial misfit strain sets critical film thickness

**Remember:** Balancing linear-in-h misfit elastic energy against logarithmic dislocation energy fixes critical film thickness.

*True by definition.* Rank \#9185. MSC 74K35 (Thin films), 74E15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In coherent epitaxial growth, a crystalline thin film adopts the lattice spacing of its substrate, storing uniform elastic misfit strain ε<sub>m</sub> = (a<sub>s</sub> − a<sub>f</sub>)/a<sub>f</sub> proportional to thickness h.

**Problem.** Below the Matthews–Blakeslee critical thickness h<sub>c</sub>, an epitaxial film remains coherently strained without defects; above h<sub>c</sub>, nucleating interfacial misfit dislocations becomes energetically favorable to relax strain.

**How the definition helps.** Coherent biaxial strain energy grows linearly with thickness h as M ε<sub>m</sub>² h, whereas the elastic self-energy of a misfit dislocation grows only logarithmically as C ln(h/b) (our own). Comparing the two scaling laws immediately defines a sharp threshold thickness h<sub>c</sub> where relaxation begins (our own).

**Wikipedia:** [Epitaxy](https://en.wikipedia.org/wiki/Epitaxy). It says: “Epitaxy (prefix epi- means "on top of") is a type of crystal growth or material deposition in which new crystalline layers are formed with one or more well-defined orientations with respect to the crystalline seed layer.”

**Sources:**

- L. B. Freund and S. Suresh, Thin Film Materials: Stress, Defect Formation and Surface Evolution (2003)

### Buckling energy release drives thin-film delamination

**Remember:** A compressed film buckles off its substrate and peels whenever blister energy release beats adhesion Γ.

*True by definition.* Rank \#10249. MSC 74K35 (Thin films), 74R10. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Thin-film buckle-driven delamination couples clamped-plate buckling of a debonded compressed film strip (width 2b, thickness h) to interfacial fracture toughness Γ at the blister front.

**Problem.** A compressively stressed film cannot delaminate along a flat interface until its debonded span exceeds the Euler buckling threshold σ<sub>c</sub> ∝ E(h/b)²; once buckled, it spreads whenever energy release rate G exceeds Γ.

**How the definition helps.** An unbuckled compressed film releases zero strain energy upon flat interfacial debonding because it stays trapped at the substrate strain (our own). Out-of-plane buckling relaxes in-plane compression, turning stored biaxial energy into a finite driving force G(σ/σ<sub>c</sub>) that propagates blisters or telephone-cord buckles (our own).

**Wikipedia:** [Delamination](https://en.wikipedia.org/wiki/Delamination). It says: “Delamination is a mode of failure where a material fractures into layers. A variety of materials, including laminate composites and concrete, can fail by delamination.”

**Sources:**

- J. W. Hutchinson and Z. Suo, Mixed mode cracking in layered materials, Adv. Appl. Mech. 29 (1992)

### Zero membrane strain forbids double curvature

**Remember:** Adding ½∇w ⊗ ∇w to membrane strain turns zero stretching into det D²w = 0, forbidding double curvature.

*Rules out counterexamples.* Rank \#12965. MSC 74K20 (Plates). arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a flat plate with in-plane displacement u and height w, membrane strain is the symmetric gradient of u plus ½∇w ⊗ ∇w, an outer product. The slope term records the stretching forced by bending the plate into the height w (our own).

**Problem.** Assume u has square-integrable weak derivatives through order one and w through order two on a planar open set. If membrane strain vanishes, the matrix of second derivatives of w has zero determinant almost everywhere.

**How the definition helps.** The planar compatibility operator removes every symmetric gradient and turns ½∇w ⊗ ∇w into minus the Hessian determinant of w (our own). So zero membrane strain makes that determinant vanish, once the identity is justified for weak derivatives. In our own counterexample on a disk, u = 0 and w = x² + y² give zero linear strain but determinant four.

**Paper or page:** [An improved existence theorem for rigid nonlinearly elastic plates](https://arxiv.org/abs/2511.14487v1). It says: “only if det(∂αβu₃) = 0 in ω.”

**Sources:**

- [An improved existence theorem for rigid nonlinearly elastic plates, Proposition 1](https://arxiv.org/abs/2511.14487v1)

### Mid-surface forms split shell stretching and bending

**Remember:** Measuring shell deformation by mid-surface metric and curvature splits energy into h-stretching and h³-bending.

*True by definition.* Rank \#13277. MSC 74K25 (Shells). arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Koiter’s thin-shell model, deformation of a curved shell of thickness h is measured by the change of the mid-surface first fundamental form (membrane strain γ) and the change of its second fundamental form (bending curvature change ρ).

**Problem.** Integrating 3D elastic energy through thickness h yields an energy scaling as h‖γ‖² + h³‖ρ‖², explaining why curved shells resist loads predominantly by stiff membrane stretching unless an isometric bending mode (γ = 0) exists.

**How the definition helps.** Expanding the 3D metric tensor to first order in thickness coordinate z ∈ \[−h/2, h/2\] separates the z⁰ stretching part γ from the z¹ curvature part −zρ (our own). Integrating z⁰ and z² across \[−h/2, h/2\] directly produces the h and h³/12 scaling gap (our own).

**Wikipedia:** [Shell (structure)](https://en.wikipedia.org/wiki/Shell_%28structure%29). It says: “A shell is a three-dimensional solid structural element whose thickness is very small compared to its other dimensions. It is characterized in structural terms by mid-plane stress which is both coplanar and normal to the surface.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. III: Theory of Shells (2000)
- W. T. Koiter, On the nonlinear theory of thin elastic shells, Proc. K. Ned. Akad. Wet. B 69 (1966)

### Tidal Love numbers make planetary tide response algebraic

**Remember:** Love numbers h, k, l ratio elastic uplift and gravity to tidal potential, making each harmonic mode algebraic.

*True by definition.* Rank \#10277. MSC 74L05 (Geophysical solid mechanics), 86A20, 86A04. arXiv physics.geo-ph, astro-ph.EP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The tidal Love numbers h<sub>n</sub>, k<sub>n</sub>, and l<sub>n</sub> are dimensionless proportionality constants relating the radial surface displacement, the additional gravitational potential from mass redistribution, and the horizontal displacement of a self-gravitating elastic sphere to a degree-n tidal potential U<sub>n</sub>.

**Problem.** For a spherically symmetric linearly elastic planet, spherical harmonic modes decouple completely so surface uplift equals h<sub>n</sub> U<sub>n</sub> / g and the perturbed external gravitational potential equals k<sub>n</sub> U<sub>n</sub> for every tidal forcing frequency below elastic resonance.

**How the definition helps.** Rotational symmetry of a spherical body forces linear elastic-gravitational operators to preserve each spherical harmonic degree n independently (our own). Defining the response as dimensionless ratios h<sub>n</sub>, k<sub>n</sub>, l<sub>n</sub> packages the full radial ODE boundary-value solution into three numbers per degree (our own).

**Wikipedia:** [Love number](https://en.wikipedia.org/wiki/Love_number). It says: “In planetary science, the tidal Love numbers (h, k, and l) are a set of dimensionless numbers that describe how a planet, moon, or other self-gravitating body deforms as it experiences an external gravitational pull from another body.”

**Sources:**

- A. E. H. Love, Some Problems of Geodynamics (1911)

### Complementarity casts contact as a convex inequality

**Remember:** Signorini’s u<sub>n</sub> ≤ 0, σ<sub>n</sub> ≤ 0, u<sub>n</sub> σ<sub>n</sub> = 0 turns free-boundary contact into one convex variational inequality.

*True by definition.* Rank \#5617. MSC 74M15 (Contact in solid mechanics), 74G22, 35L87. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Signorini contact problem restricts admissible elastic displacements to the closed convex cone K = {v : v<sub>n</sub> ≤ 0 on Γ<sub>c</sub>}, encoding unilateral non-penetration, non-adhesive pressure σ<sub>n</sub> ≤ 0, and complementarity u<sub>n</sub> σ<sub>n</sub> = 0.

**Problem.** A displacement u ∈ K solves frictionless unilateral elastic contact if and only if it satisfies the variational inequality a(u, v − u) ≥ ℓ(v − u) for all v ∈ K, which admits a unique solution without knowing the contact zone in advance.

**How the definition helps.** Because the contact boundary is unknown, classical PDE boundary conditions cannot be fixed a priori (our own). Restricting minimum potential energy to the closed convex cone K turns the free-boundary condition into a first-order optimality inequality solved by Stampacchia’s theorem (our own).

**Wikipedia:** [Signorini problem](https://en.wikipedia.org/wiki/Signorini_problem). It says: “The solution of the Signorini problem coincides with the birth of the field of variational inequalities.”

**Sources:**

- G. Fichera, Problemi elastostatici con vincoli unilaterali: il problema di Signorini con ambigue condizioni al contorno (1964)
- N. Kikuchi and J. T. Oden, Contact Problems in Elasticity (1988)

### Peach–Koehler cross product evaluates dislocation driving force

**Remember:** Configurational force f = (σ·b) × s evaluates any crystal dislocation’s driving force by one cross product.

*True by definition.* Rank \#7388. MSC 74M25 (Micromechanics of solids), 74E15. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a crystal dislocation line with unit tangent sense vector s and Burgers vector b inside a Cauchy stress field σ, the Peach–Koehler force per unit length is f = (σ · b) × s.

**Problem.** The work done by external loads per infinitesimal sweep δx of a dislocation segment equals f · δx, automatically separating conservative slip-plane glide forces from non-conservative climb forces requiring vacancy diffusion.

**How the definition helps.** Evaluating the virtual work of traction σ n over the area swept by shifting the slip cut by δx yields the scalar triple product (σ b) · (δx × s) = ((σ b) × s) · δx (our own). The cross product guarantees f is always orthogonal to the line tangent s and reduces crystal-plasticity defect interactions to vector algebra (our own).

**Wikipedia:** [Dislocation](https://en.wikipedia.org/wiki/Dislocation). It says: “The Peach-Koehler equation can be used to calculate the force per unit length on a dislocation as a function of the Burgers vector, b, stress, σ, and the sense vector, s.”

**Sources:**

- J. P. Hirth and J. Lothe, Theory of Dislocations (1982)

### Ellipsoidal eigenstrain makes interior strain uniform

**Remember:** Assigning a uniform stress-free eigenstrain ε\* to an ellipsoid produces a constant interior strain ε = S : ε\*.

*True by definition.* Rank \#9214. MSC 74M25 (Micromechanics of solids), 74E30. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An eigenstrain ε\* is a prescribed stress-free inelastic strain (such as thermal expansion or phase transformation) inside an ellipsoidal inclusion embedded in an infinite linear elastic matrix.

**Problem.** Eshelby’s theorem states that when ε\* is uniform inside an ellipsoid, the constrained total strain inside the ellipsoid is also strictly uniform and equals ε = S : ε\*, where the Eshelby tensor S depends only on the ellipsoid’s aspect ratios and Poisson’s ratio.

**How the definition helps.** Cutting, straining by ε\*, applying surface tractions, welding back, and canceling those tractions expresses the interior field as second derivatives of the Newtonian and biharmonic potentials of an ellipsoid (our own). Because an ellipsoid’s interior Newtonian potential is purely quadratic, its second derivatives are constant (our own).

**Wikipedia:** [Eshelby's inclusion](https://en.wikipedia.org/wiki/Eshelby%27s_inclusion). It says: “Eshelby's finding that the strain and stress field inside the ellipsoidal inclusion is uniform and has a closed-form solution, regardless of the material properties and initial transformation strain (also called the eigenstrain)”

**Sources:**

- J. D. Eshelby, The determination of the elastic field of an ellipsoidal inclusion, and related problems, Proc. R. Soc. Lond. A 241 (1957)

### Rate-and-state friction governs stick-slip stability thresholds

**Remember:** Letting friction depend on slip speed v and contact age θ turns stick-slip onset into a stiffness threshold.

*Makes the theorem clean to state or prove.* Rank \#10299. MSC 74M10 (Friction in solid mechanics), 74L05. arXiv physics.geo-ph, nlin.CD. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Dieterich–Ruina rate-and-state friction law defines the friction coefficient μ(v, θ) = μ₀ + a ln(v/v₀) + b ln(v₀ θ / D<sub>c</sub>) as a smooth function of instantaneous slip rate v and an evolving contact maturity state θ satisfying dθ/dt = 1 − v θ / D<sub>c</sub>.

**Problem.** Linearizing a spring-slider block about steady sliding proves that velocity-strengthening faults (a &gt; b) are unconditionally stable, whereas velocity-weakening faults (a &lt; b) undergo a Hopf bifurcation to periodic stick-slip whenever spring stiffness drops below k<sub>c</sub> = σ (b − a) / D<sub>c</sub>.

**How the definition helps.** Lifting discontinuous static/kinetic Coulomb friction into a smooth two-variable dynamical system (v, θ) makes standard linear stability analysis directly applicable (our own). The hard work is calibrating the characteristic slip distance D<sub>c</sub> and integrating the stiff multi-timescale earthquake cycle (our own).

**Wikipedia:** [Earthquake cycle](https://en.wikipedia.org/wiki/Earthquake_cycle), [Stick–slip phenomenon](https://en.wikipedia.org/wiki/Stick%E2%80%93slip_phenomenon). It says: “The rate-and-state friction law assumes that the friction coefficient is a function of both the sliding velocity (the rate) and the system conditions (the state).”

**Sources:**

- A. Ruina, Slip Instability and State Variable Friction Laws, J. Geophys. Res. (1983)

### Painlevé paradox exposes ill-posedness of rigid Coulomb contact

**Remember:** Rigid unilateral contact with Coulomb friction can lose existence or uniqueness, forcing compliance or impacts.

*Rules out counterexamples.* Rank \#11084. MSC 74M10 (Friction in solid mechanics), 70E55, 70E18. arXiv physics.class-ph, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Painlevé paradox occurs in a rigid body sliding with Coulomb friction against a unilateral obstacle when the kinematic coupling between tangential friction and normal acceleration makes the effective normal inertia coefficient negative.

**Problem.** For a rigid slender rod sliding at sufficient inclination and friction coefficient μ &gt; 4/3, the rigid-body Newton–Euler equations with Coulomb friction admit either no smooth solution or multiple distinct solutions, proving that tangential impact (jamming) or elastic compliance is mathematically unavoidable.

**How the definition helps.** Expressing normal acceleration a<sub>n</sub> as a linear function of normal reaction N reveals a sign flip in the Delassus compliance coefficient when μ exceeds a geometric threshold (our own). Once that coefficient turns negative, enforcing N ≥ 0 and a<sub>n</sub> ≥ 0 simultaneously breaks well-posedness unless impulsive shocks or contact elasticity are restored (our own).

**Wikipedia:** [Painlevé paradox](https://en.wikipedia.org/wiki/Painlev%C3%A9_paradox). It says: “In rigid-body dynamics, the Painlevé paradox (also called frictional paroxysms by Jean Jacques Moreau) is the paradox that results from inconsistencies between the contact and Coulomb models of friction.”

**Sources:**

- D. E. Stewart, Rigid-Body Dynamics with Friction and Impact, SIAM Rev. (2000)

### Adhesive surface energy fixes JKR pull-off force independent of modulus

**Remember:** Adding −π a² Δγ adhesion to Hertz energy gives pull-off force (3/2)π R Δγ independent of elastic modulus.

*True by definition.* Rank \#11110. MSC 74M15 (Contact in solid mechanics), 74R10. arXiv cond-mat.soft, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Johnson–Kendall–Roberts (JKR) adhesive contact model adds a negative interfacial adhesion energy −π a² Δγ over the contact circle of radius a to the elastic strain energy of a Hertzian sphere plus a flat-punch tensile edge singularity.

**Problem.** Minimizing total JKR potential energy with respect to contact radius a shows that the contact perimeter acts like an external Griffith crack and yields a finite pull-off force F<sub>c</sub> = (3/2)π R Δγ that depends only on sphere radius R and work of adhesion Δγ, not on elastic modulus E\*.

**How the definition helps.** Superposing Hertz indentation with a flat-punch displacement makes the energy release rate at the contact rim an explicit function of (a, F) (our own). Setting G = Δγ and maximizing the tensile load over a cancels the reduced modulus E\* identically from the pull-off load (our own).

**Wikipedia:** [Contact mechanics](https://en.wikipedia.org/wiki/Contact_mechanics). It says: “To incorporate the effect of adhesion in Hertzian contact, Johnson, Kendall, and Roberts formulated the JKR theory of adhesive contact using a balance between the stored elastic energy and the loss in surface energy.”

**Sources:**

- K. L. Johnson, K. Kendall, and A. D. Roberts, Surface Energy and the Contact of Elastic Solids, Proc. R. Soc. A (1971)

### Stick-slip annulus solves tangential Hertz contact by superposition

**Remember:** Subtracting an inner Hertz shear disk from the outer Coulomb limit solves Cattaneo–Mindlin partial slip.

*Makes the theorem clean to state or prove.* Rank \#11932. MSC 74M10 (Friction in solid mechanics), 74M15. arXiv physics.class-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Cattaneo–Mindlin partial-slip problem, a Hertzian contact circle of radius a under normal load F<sub>n</sub> and sub-sliding tangential load F<sub>x</sub> &lt; μ F<sub>n</sub> is partitioned into a central circular stick zone r ≤ c and an outer slip annulus c &lt; r ≤ a where shear traction hits the Coulomb bound μ p(r).

**Problem.** Superposing a full-radius Hertzian shear traction μ p<sub>0</sub> √(1 − r²/a²) with a negative inner-radius Hertzian correction −μ p<sub>0</sub> (c/a) √(1 − r²/c²) produces exact uniform tangential shift across the stick disk and determines c/a = (1 − F<sub>x</sub> / (μ F<sub>n</sub>))<sup>1/3</sup>.

**How the definition helps.** Because a circular Hertzian traction profile generates a quadratic tangential displacement inside its disk, subtracting a rescaled smaller Hertz profile cancels the quadratic r² terms identically on r ≤ c (our own). This leaves a constant rigid shift inside the stick core while automatically obeying Coulomb saturation on the outer annulus (our own).

**Wikipedia:** [Frictional contact mechanics](https://en.wikipedia.org/wiki/Frictional_contact_mechanics). It says: “So, during the tangential loading of the sphere, partial sliding occurs. The contact area is thus divided into a slip area where the surfaces move relative to each other and a stick area where they do not.”

**Sources:**

- K. L. Johnson, Contact Mechanics (1985)

### Allen–Cahn L² gradient flow drives interfaces by mean curvature

**Remember:** The L² gradient flow of Ginzburg–Landau energy gives Allen–Cahn flow, whose sharp limit is mean curvature flow.

*True by definition.* Rank \#5649. MSC 74N20 (Dynamics of phase boundaries in solids), 35K57. arXiv math.AP, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Allen–Cahn equation ∂η/∂t = M \[ε² Δη − f′(η)\] is the L² gradient flow of the Ginzburg–Landau free energy ∫ (½ε² \|∇η\|² + f(η)) dx for a non-conserved phase order parameter η with double-well potential f.

**Problem.** Total free energy decreases monotonically along every Allen–Cahn solution, and in the sharp-interface limit ε → 0 the zero level set separating phases evolves with normal velocity proportional to its mean curvature.

**How the definition helps.** Defining the PDE directly as the negative L² variational derivative makes energy dissipation dE/dt = −M⁻¹ ∫ (∂η/∂t)² dx immediate by the chain rule (our own). The hard work is matched asymptotic analysis proving convergence of the diffuse O(ε) transition layer to geometric mean curvature flow (our own).

**Wikipedia:** [Allen–Cahn equation](https://en.wikipedia.org/wiki/Allen%E2%80%93Cahn_equation). It says: “It is the L2 gradient flow of the Ginzburg–Landau free energy functional. It is closely related to the Cahn–Hilliard equation.”

**Sources:**

- S. M. Allen and J. W. Cahn, A Microscopic Theory for Antiphase Boundary Motion and Its Application to Antiphase Domain Coarsening, Acta Metall. (1979)

### Wulff polar envelope builds the minimum-surface crystal shape

**Remember:** Intersecting half-spaces {x·n ≤ γ(n)} from surface energy γ(n) yields the exact minimum-energy crystal shape.

*True by definition.* Rank \#7420. MSC 74N15 (Analysis of microstructure in solids), 49Q10, 82B24. arXiv math.AP, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given an orientation-dependent interfacial energy density γ(n) &gt; 0 on unit normals n ∈ S², the Wulff crystal W\_γ is the convex intersection of all closed half-spaces {x ∈ ℝ³ : x · n ≤ γ(n)}.

**Problem.** Among all regions of fixed volume V, the scaled Wulff shape W\_γ uniquely minimizes total anisotropic surface energy ∫<sub>∂E</sub> γ(n) dA, explaining flat facets whenever γ(n) has cusps along low-index crystal planes.

**How the definition helps.** By construction, γ(n) is the support function of W\_γ, so the anisotropic surface integral is bounded below by the mixed-volume Brunn–Minkowski inequality with equality only for translates of W\_γ (our own). The hard work is proving the anisotropic isoperimetric inequality for arbitrary finite-perimeter sets (our own).

**Wikipedia:** [Wulff construction](https://en.wikipedia.org/wiki/Wulff_construction). It says: “The Wulff construction is a method to determine the equilibrium shape of a droplet or crystal of fixed volume inside a separate phase (usually its saturated solution or vapor).”

**Sources:**

- I. Fonseca and S. Müller, A Uniqueness Proof for the Wulff Theorem, Proc. R. Soc. Edinb. A (1991)

### Rank-one jumps characterize coherent crystal twins

**Remember:** Coherent continuity across a planar twin boundary holds iff two variants satisfy F₂ − F₁ = a ⊗ n.

*True by definition.* Rank \#11135. MSC 74N10 (Displacive transformations in solids), 74B20. arXiv math.AP, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Two constant deformation gradients F₁, F₂ of distinct crystal variants are rank-one compatible across a plane with unit normal n if F₂ − F₁ = a ⊗ n for some shear amplitude vector a.

**Problem.** A continuous, fracture-free piecewise affine deformation jumping between crystal wells F₁ and F₂ across a planar twin interface exists if and only if F₂ − F₁ has rank one, directly determining all crystallographic twin planes and laminate orientations.

**How the definition helps.** Continuity along every vector t tangent to the interface plane requires (F₂ − F₁)t = 0 whenever t · n = 0 (our own). A matrix annihilating the hyperplane n⊥ must have the exact form a ⊗ n (our own).

**Wikipedia:** [Crystal twinning](https://en.wikipedia.org/wiki/Crystal_twinning), [Martensite](https://en.wikipedia.org/wiki/Martensite). It says: “The surface along which the lattice points are shared in twinned crystals is called a composition surface or twin plane.”

**Sources:**

- J. M. Ball and R. D. James, Fine phase mixtures as minimizers of energy, Arch. Ration. Mech. Anal. 100 (1987)
- K. Bhattacharya, Microstructure of Martensite (2003)

### Bouc–Wen internal state ODE smooths structural hysteresis loops

**Remember:** A velocity-homogeneous state ODE ż = A u̇ − β\|u̇\|\|z\|<sup>n−1</sup>z − γ u̇\|z\|<sup>n</sup> generates smooth rate-independent loops.

*Makes the theorem clean to state or prove.* Rank \#12971. MSC 74N30 (Problems involving hysteresis in solids), 74H45. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Bouc–Wen model augments a nonlinear oscillator with a single hysteretic internal variable z satisfying ż = A u̇ − β \|u̇\| \|z\|<sup>n−1</sup> z − γ u̇ \|z\|<sup>n</sup>, whose right-hand side is positively homogeneous of degree one in velocity u̇.

**Problem.** Homogeneity of degree one in u̇ makes the steady-state force-displacement loop strictly rate-independent while remaining a smooth differential equation amenable to Lyapunov stability, equivalent linearization, and stochastic seismic response analysis.

**How the definition helps.** Factoring \|u̇\| and u̇ out of the evolution law ensures that reparametrizing time t ↦ φ(t) leaves the (u, z) trajectory invariant (our own). Representing complex cyclic yielding by one continuous state variable z eliminates piecewise event switching during dynamic integration (our own).

**Wikipedia:** [Bouc–Wen model of hysteresis](https://en.wikipedia.org/wiki/Bouc%E2%80%93Wen_model_of_hysteresis). It says: “This model is able to capture, in analytical form, a range of hysteretic cycle shapes matching the behaviour of a wide class of hysteretical systems.”

**Sources:**

- M. Ismail, F. Ikhouane, and J. Rodellar, The Hysteresis Bouc–Wen Model: A Survey, Arch. Comput. Methods Eng. (2009)

### Material-space balance drives defect and phase motion

**Remember:** Eshelby’s tensor Σ = WI − FᵀP makes its normal jump equal the driving force moving a phase boundary.

*True by definition.* Rank \#13282. MSC 74N20 (Dynamics of phase boundaries in solids), 74A10. arXiv physics.class-ph, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Eshelby energy-momentum (configurational stress) tensor is Σ = W I − Fᵀ P in reference coordinates, measuring how stored energy responds to shifting material inhomogeneities or interfaces rather than spatial positions.

**Problem.** Across a coherent moving phase boundary with normal N, the thermodynamic driving force f resisting or advancing the interface equals the normal jump f = N · ⟦Σ⟧ N = ⟦W⟧ − ⟨P⟩ : ⟦F⟧.

**How the definition helps.** Differentiating total free energy with respect to a reference-domain relabeling moves the interface without moving spatial boundaries (our own). Applying the divergence theorem to the material-space balance div Σ = 0 away from defects leaves the jump N · ⟦Σ⟧ N as the exact energy release per swept volume (our own).

**Wikipedia:** [Configurational mechanics](https://en.wikipedia.org/wiki/Configurational_mechanics). It says: “In these applications, growth of the crack corresponds to a material displacement, and the configurational force causing crack growth emerges as the Energy release rate.”

**Sources:**

- M. E. Gurtin, Configurational Forces as Basic Concepts of Continuum Physics (2000)
- J. D. Eshelby, The elastic energy-momentum tensor, J. Elasticity 5 (1975)

### Michell virtual strain field certifies minimum-weight trusses

**Remember:** A virtual strain field with \|ε\| ≤ ε₀ matching bar signs certifies global minimum weight among all trusses.

*True by definition.* Rank \#8263. MSC 74P05 (Compliance or weight optimization in solid mechanics), 74K10. arXiv math.OC, physics.class-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Michell strain field is a kinematically admissible virtual displacement field v whose principal strains stay within \[−ε₀, +ε₀\] everywhere in the design domain and attain +ε₀ along every tension bar and −ε₀ along every compression bar of a candidate truss.

**Problem.** Any frame whose members align with the extremal principal strain trajectories of a Michell field attains the absolute minimum structural volume among all trusses supporting the same equilibrated loads under equal allowable tensile and compressive stresses.

**How the definition helps.** Virtual work equates external load work ∑ F<sub>i</sub> · v<sub>i</sub> to internal bar work ∑ f<sub>k</sub> l<sub>k</sub> ε<sub>k</sub>; bounding \|ε<sub>k</sub>\| ≤ ε₀ gives a universal lower bound on ∑ \|f<sub>k</sub>\| l<sub>k</sub> for every competing truss, with equality attained when every bar achieves ±ε₀ (our own). The hard work is constructing orthogonal Hencky-type strain-trajectory nets for given boundary supports (our own).

**Wikipedia:** [Michell structures](https://en.wikipedia.org/wiki/Michell_structures). It says: “Michell structures are structures that are optimal based on the criteria defined by A.G.M. Michell in his frequently referenced 1904 paper.”

**Sources:**

- A. G. M. Michell, The Limits of Economy of Material in Frame-Structures, Philos. Mag. (1904)

### Dummy output load converts compliant mechanism design to mutual energy

**Remember:** A unit dummy output load rewrites compliant-mechanism stroke as linear mutual strain energy via Betti reciprocity.

*True by definition.* Rank \#11953. MSC 74P10 (Optimization of other properties in solid mechanics), 74P15. arXiv math.OC, physics.class-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In compliant mechanism synthesis, the mutual potential energy L(u<sub>1</sub>, u<sub>2</sub>) = ∫\_Ω σ(u<sub>1</sub>) : ε(u<sub>2</sub>) dV pairs the actual displacement u<sub>1</sub> under input load f<sub>in</sub> with the auxiliary displacement u<sub>2</sub> produced by a unit dummy force f<sub>out</sub> applied at the desired output port.

**Problem.** By Betti's reciprocity theorem, the output displacement in the target direction equals exactly the mutual strain energy u<sub>out</sub> = f<sub>out</sub> · u<sub>1</sub> = u<sub>2</sub>ᵀ K u<sub>1</sub>, giving an explicit element-wise sensitivity −u<sub>2</sub>ᵀ (∂K/∂ρ<sub>e</sub>) u<sub>1</sub> for gradient-based mechanism optimization.

**How the definition helps.** Inserting a unit virtual load at the output port turns a pointwise displacement goal into a bilinear elastic energy pairing whose adjoint state is simply the dummy-load displacement u<sub>2</sub> (our own). Differentiating u<sub>2</sub>ᵀ K u<sub>1</sub> then computes output-stroke sensitivities across the entire mesh from just two linear solves (our own).

**Wikipedia:** [Compliant mechanism](https://en.wikipedia.org/wiki/Compliant_mechanism), [Betti's theorem](https://en.wikipedia.org/wiki/Betti%27s_theorem). It says: “In mechanical engineering, a compliant mechanism is a flexible mechanism that achieves force and motion transmission through elastic body deformation.”

**Sources:**

- O. Sigmund, On the Design of Compliant Mechanisms Using Topology Optimization, Mech. Struct. Mach. (1997)

### Moving asymptotes build separable convex structural subproblems

**Remember:** Approximating compliance in shifted reciprocal variables 1/(U<sub>j</sub> − x<sub>j</sub>) gives convex separable topology subproblems.

*Makes the theorem clean to state or prove.* Rank \#11969. MSC 74P15 (Topological methods for optimization problems in solid mechanics), 90C30. arXiv math.OC, cs.CE. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Method of Moving Asymptotes (MMA) replaces each nonconvex structural objective and constraint at iterate x<sup>(k)</sup> by a strictly convex, separable rational approximation ∑ (p<sub>ij</sub> / (U<sub>j</sub> − x<sub>j</sub>) + q<sub>ij</sub> / (x<sub>j</sub> − L<sub>j</sub>)) using dynamically adjusted lower and upper asymptotes L<sub>j</sub> &lt; x<sub>j</sub> &lt; U<sub>j</sub>.

**Problem.** Because each MMA subproblem is strictly convex and separable across hundreds of thousands of element density variables, its dual problem has dimension equal only to the handful of global constraints, enabling rapid, monotone convergence for large-scale topology optimization.

**How the definition helps.** Structural compliance scales inversely with member stiffness 1/x<sub>j</sub>, so reciprocal-variable expansions match true curvature far better than linear Taylor steps (our own). Adjusting the moving asymptotes tightens or relaxes curvature automatically to damp oscillations while preserving global convergence in globally convergent MMA (our own).

**Wikipedia:** [Method of moving asymptotes](https://en.wikipedia.org/wiki/Method_of_moving_asymptotes). It says: “The Method of Moving Asymptotes (MMA) is an optimization algorithm developed by Krister Svanberg in the 1980s. It's primarily used for solving non-linear programming problems, particularly those related to structural design and topology optimization.”

**Sources:**

- K. Svanberg, The Method of Moving Asymptotes—A New Method for Structural Optimization, Int. J. Numer. Methods Eng. (1987)

### Periodic unit-cell inverse design unlocks extremal metamaterials

**Remember:** Optimizing homogenized stiffness on a periodic unit cell designs metamaterials reaching extremal elastic bounds.

*Makes the theorem clean to state or prove.* Rank \#12699. MSC 74P10 (Optimization of other properties in solid mechanics), 74Q05. arXiv cond-mat.mtrl-sci, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Inverse homogenization defines the design variable as the material layout ρ(y) inside a single periodic unit cell Y, optimizing an objective built from the homogenized effective elasticity tensor C\*(ρ) computed by periodic cell problems.

**Problem.** Formulating material design on one periodic cell reduces designing macroscopic mechanical metamaterials—such as negative Poisson's ratio lattices or maximal bulk-modulus composites—to a standard bounded-domain topology optimization problem with periodic boundary conditions.

**How the definition helps.** Separation of scales replaces a macroscopic structure with millions of pores by one unit-cell PDE whose effective tensor sensitivities follow immediately from cell-strain energy densities (our own). The hard work is regularizing length scales so optimal unit cells remain manufacturable rather than infinitesimal laminates (our own).

**Wikipedia:** [Mechanical metamaterial](https://en.wikipedia.org/wiki/Mechanical_metamaterial). It says: “Mechanical metamaterials are the broad umbrella term, defined by architected structures at nano, micro, meso, and macro scales that produce properties unattainable in conventional materials.”

**Sources:**

- O. Sigmund, Materials with Prescribed Constitutive Parameters: An Inverse Homogenization Problem, Int. J. Solids Struct. (1994)

### Penalized continuous density makes topology differentiable

**Remember:** Relaxing 0–1 layout to ρ ∈ \[0,1\] with stiffness ρᵖ E₀ (p &gt; 1) enables gradients while penalizing gray densities.

*True by definition.* Rank \#13385. MSC 74P15 (Topological methods for optimization problems in solid mechanics), 78M50. arXiv math.OC, physics.optics. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In density-based topology optimization (SIMP), discrete void-solid design variables are relaxed to a continuous density field ρ(x) ∈ \[0, 1\] whose local elastic stiffness is interpolated by E(ρ) = ρᵖ E₀ with penalty exponent p &gt; 1.

**Problem.** Relaxing to continuous ρ makes compliance differentiable for adjoint gradient methods across arbitrary topologies, while p &gt; 1 makes intermediate gray densities strictly inefficient per unit mass so optimal designs approach 0–1 solids.

**How the definition helps.** Continuous ρ replaces intractable combinatorial hole placement with smooth PDE-constrained optimization whose adjoint sensitivity is simply −p ρ<sup>p−1</sup> ε(u):C₀:ε(u) (our own). Because ρᵖ &lt; ρ on (0, 1), gray elements deliver less stiffness per mass than solid-void mixtures (our own).

**Wikipedia:** [Topology optimization](https://en.wikipedia.org/wiki/Topology_optimization). It says: “One is the modelling of the densities with continuous variables. The material densities can now also attain values between 0 and 1. Gradient-based algorithms that handle large amounts of continuous variables and multiple constraints are available.”

**Sources:**

- M. P. Bendsøe, Optimal shape design as a material distribution problem, Struct. Optim. 1 (1989)
- M. P. Bendsøe and O. Sigmund, Topology Optimization: Theory, Methods and Applications (2003)

### Topological gradient tells where nucleating holes helps

**Remember:** The topological derivative D<sub>T</sub> J(x) expands objective change for a tiny hole of radius ε, pinpointing where to cut.

*True by definition.* Rank \#13388. MSC 74P20 (Geometrical methods for optimization problems in solid mechanics), 74P15. arXiv math.OC, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The topological derivative D<sub>T</sub> J(x) of a structural functional J(Ω) at an interior point x is the leading coefficient in J(Ω \\ B\_ε(x)) = J(Ω) + f(ε) D<sub>T</sub> J(x) + o(f(ε)) as the cavity radius ε → 0.

**Problem.** For elastic compliance, D<sub>T</sub> J(x) is given in closed form as a quadratic polarization form of the local stress σ(x) alone, so removing material where D<sub>T</sub> J(x) is smallest provably improves performance without remeshing.

**How the definition helps.** An infinitesimal hole acts like a localized Eshelby polarization dipole whose far-field perturbation scales with cavity volume f(ε) = \|B\_ε\| (our own). Evaluating the adjoint pairing against the local stress field yields the exact sensitivity field everywhere from one elastic solve (our own).

**Wikipedia:** [Topological derivative](https://en.wikipedia.org/wiki/Topological_derivative). It says: “The topological derivative is, conceptually, a derivative of a shape functional with respect to infinitesimal changes in its topology, such as adding an infinitesimal hole or crack.”

**Sources:**

- J. Sokołowski and A. Żochowski, On the topological derivative in shape optimization, SIAM J. Control Optim. 37 (1999)
- A. A. Novotny and J. Sokołowski, Topological Derivatives in Shape Optimization (2013)

### Bloch–Floquet waves reduce periodic elastodynamics to one cell

**Remember:** Factoring periodic waves as u(x) = e<sup>i k·x</sup> p(x) collapses infinite composite dynamics onto one unit-cell problem.

*True by definition.* Rank \#2929. MSC 74Q10 (Homogenization and oscillations in dynamical problems of solid mechanics), 74J05. arXiv math.AP, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Bloch–Floquet wave in a lattice-periodic elastic medium takes the form u(x, t) = e<sup>i(k·x − ωt)</sup> p(x), where k is the Bloch wavevector in the Brillouin zone and p(x) shares the periodicity of the microstructure.

**Problem.** By Bloch's theorem, the entire continuous spectrum of an infinite periodic elastic composite decomposes into a family of discrete compact-cell eigenvalue problems parameterized by k, rigorously recovering quasistatic homogenized wave speeds as k → 0.

**How the definition helps.** Discrete translation invariance commutes with the elastodynamic operator, so its eigenfunctions simultaneously diagonalize lattice shifts by phase factors e<sup>i k·R</sup> (our own). Factoring out e<sup>i k·x</sup> replaces an unbounded-domain PDE with a compact unit-cell problem whose lowest band curvature at k = 0 gives the homogenized tensor (our own).

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem), [Floquet theory](https://en.wikipedia.org/wiki/Floquet_theory). It says: “In condensed matter physics, Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions.”

**Sources:**

- L. Brillouin, Wave Propagation in Periodic Structures (1946)

### Two-scale asymptotic expansion derives the homogenized tensor directly

**Remember:** Expanding u<sup>ε</sup>(x) = u₀(x) + ε u₁(x, x/ε) separates macro-equilibrium from a periodic cell problem defining C\*.

*Makes the theorem clean to state or prove.* Rank \#4833. MSC 74Q05 (Homogenization in equilibrium problems of solid mechanics), 35B27, 74A40. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The two-scale asymptotic expansion represents the displacement in an ε-periodic composite as u<sup>ε</sup>(x) = u₀(x) + ε u₁(x, y) + ε² u₂(x, y) + … with fast variable y = x/ε periodic on the unit cell Y and spatial gradient split as ∇ = ∇<sub>x</sub> + ε⁻¹ ∇<sub>y</sub>.

**Problem.** Equating powers of ε automatically yields the periodic unit-cell corrector PDE at O(ε⁻¹) and the macroscopic homogenized equilibrium equation div<sub>x</sub>(C\* ε(u₀)) + b = 0 at O(ε⁰), expressing C\* explicitly as the cell average of C(y)(I + ε<sub>y</sub>(χ)).

**How the definition helps.** Treating x and y = x/ε as independent variables turns rapidly oscillating derivatives into an ordered hierarchy of cell equations solved by the Fredholm alternative (our own). The hard work is justifying convergence rigorously as ε → 0 via Tartar's oscillating test functions or two-scale convergence (our own).

**Wikipedia:** [Asymptotic homogenization](https://en.wikipedia.org/wiki/Asymptotic_homogenization). It says: “In mathematics and physics, homogenization is a method of studying partial differential equations with rapidly oscillating coefficients, such as ∇⋅(A(x→ϵ)∇uϵ)=f where ϵ is a very small parameter and A(y→) is a 1-periodic coefficient”

**Sources:**

- A. Bensoussan, J.-L. Lions, and G. Papanicolaou, Asymptotic Analysis for Periodic Structures (1978)

### Frequency-dependent effective density captures locally resonant gaps

**Remember:** Frequency-dependent effective mass ρ<sub>eff</sub>(ω) captures sub-wavelength resonance and negative dynamic inertia.

*Makes the theorem clean to state or prove.* Rank \#11158. MSC 74Q10 (Homogenization and oscillations in dynamical problems of solid mechanics), 74J20. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a locally resonant acoustic metamaterial containing soft-coated heavy inclusions, dynamic homogenization defines a frequency-dependent effective mass density ρ<sub>eff</sub>(ω) = ρ<sub>0</sub> + ρ<sub>r</sub> ω<sub>0</sub>² / (ω<sub>0</sub>² − ω²) linking macroscopic momentum flux to host acceleration.

**Problem.** Just above the internal inclusion resonance frequency ω<sub>0</sub>, out-of-phase resonator motion drives ρ<sub>eff</sub>(ω) strictly negative, opening a deep sub-wavelength elastic band gap at wavelengths far larger than the microstructure spacing.

**How the definition helps.** Eliminating the internal oscillator degree of freedom in frequency space replaces coupled host-resonator dynamics with a single dispersive scalar inertia ρ<sub>eff</sub>(ω) (our own). Whenever ρ<sub>eff</sub>(ω) &lt; 0 while effective modulus stays positive, the wavenumber k = ω √(ρ<sub>eff</sub> / E<sub>eff</sub>) turns purely imaginary, forcing exponential wave attenuation (our own).

**Wikipedia:** [Acoustic metamaterial](https://en.wikipedia.org/wiki/Acoustic_metamaterial). It says: “By tailoring effective parameters such as bulk modulus (β), density (ρ), and in some cases chirality, they can be engineered to transmit, trap, or attenuate waves at selected frequencies, functioning as acoustic resonators when local resonances dominate.”

**Sources:**

- Z. Liu et al., Locally Resonant Sonic Materials, Science (2000)

### Reference polarization tightens isotropic composite bounds

**Remember:** Splitting C = C₀ + ΔC with polarization τ yields optimal Hashin–Shtrikman bounds for isotropic composites.

*True by definition.* Rank \#11994. MSC 74Q20 (Bounds on effective properties in solid mechanics). arXiv cond-mat.mtrl-sci, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Hashin–Shtrikman variational principle introduces a homogeneous comparison stiffness C₀ and a stress polarization field τ = (C − C₀) : ε, reformulating effective elastic energy as an extremum over τ.

**Problem.** Choosing C₀ softer or stiffer than all phases and testing with piecewise-constant polarizations yields the tightest possible upper and lower bounds on effective bulk and shear moduli of any isotropic two-phase composite, attained by coated-sphere assemblages.

**How the definition helps.** Subtracting a uniform reference medium C₀ reduces the nonlocal strain fluctuation operator Γ₀ to an explicit Fourier multiplier in constant-coefficient elasticity (our own). Evaluating Γ₀ on piecewise-constant polarizations in isotropic statistics gives closed-form optimal bounds (our own).

**Wikipedia:** [Micromechanics](https://en.wikipedia.org/wiki/Micromechanics). It says: “Hashin-Shtrikman Bounds - Provide bounds on the elastic moduli and tensors of transversally isotropic composites (reinforced, e.g., by aligned continuous fibers) and isotropic composites (reinforced, e.g., by randomly positioned particles).”

**Sources:**

- Z. Hashin and S. Shtrikman, A variational approach to the theory of the elastic behaviour of multiphase materials, J. Mech. Phys. Solids 11 (1963)
- G. W. Milton, The Theory of Composites (2002)

### A representative cell averages microscale to continuum

**Remember:** Enforcing Hill–Mandel ⟨σ:ε⟩ = ⟨σ⟩:⟨ε⟩ on a representative cell defines effective elastic moduli consistently.

*True by definition.* Rank \#13418. MSC 74Q15 (Effective constitutive equations in solid mechanics), 74E30. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A representative elementary volume (REV) is a microscale sample cell large enough to capture composite statistics yet small compared to macroscopic gradients. The Hill–Mandel macro-homogeneity condition requires volume-averaged micro-work ⟨σ : ε⟩ to equal macro-work ⟨σ⟩ : ⟨ε⟩.

**Problem.** On any REV with uniform boundary strain, uniform boundary traction, or periodic boundary fluctuations, the Hill–Mandel condition holds automatically, ensuring that the homogenized energy equals the macro-product of averaged stress and strain.

**How the definition helps.** Integrating by parts expresses ⟨σ : ε⟩ − ⟨σ⟩ : ⟨ε⟩ purely as a boundary integral of (σ − ⟨σ⟩)n · (u − ⟨ε⟩x) (our own). Each of the three canonical boundary conditions annihilates this boundary integral identically (our own).

**Wikipedia:** [Representative elementary volume](https://en.wikipedia.org/wiki/Representative_elementary_volume). It says: “In the theory of composite materials, the representative elementary volume (REV) (also called the representative volume element (RVE) or the unit cell) is the smallest volume over which a measurement can be made that will yield a value representative of the whole.”

**Sources:**

- R. Hill, Elastic properties of reinforced solids: some theoretical principles, J. Mech. Phys. Solids 11 (1963)

### Crack energy flux is path independent

**Remember:** Rice’s J-integral fluxes a divergence-free energy-momentum tensor around a crack tip, making it path independent.

*True by definition.* Rank \#5682. MSC 74R10 (Brittle fracture), 74B20. arXiv physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Rice’s J-integral is ∫\_Γ \[W nₓ − (Pn)·∂u/∂x\] ds over a contour Γ around a straight crack tip, from the lower to the upper face. Here W is stored energy density, P nominal stress, u displacement and n the outward unit normal, in reference coordinates with x along the crack.

**Problem.** Assume the stored energy is one smooth function of the deformation gradient throughout the body, with equilibrium without body forces and force-free crack faces. If the fields are smooth away from the tip, contours enclosing the same tip give equal J-integrals when no other singularity lies between them.

**How the definition helps.** The integrand is the flux of a field whose divergence vanishes away from the tip, by equilibrium and the chain rule (our own). On the straight faces both nₓ and the traction Pn vanish (our own). The divergence theorem on the region between two contours then gives equal integrals (our own).

**Wikipedia:** [J-integral](https://en.wikipedia.org/wiki/J-integral). It says: “If the faces of the crack do not have any surface tractions on them then the J-integral is also path independent.”

**Sources:**

- [J. R. Rice, A Path Independent Integral and the Approximate Analysis of Strain Concentration by Notches and Cracks (1968).](https://doi.org/10.1115/1.3601206)

### Dynamic energy flux caps Mode I crack speed at the Rayleigh wave speed

**Remember:** Dynamic Mode I energy flux G(v) vanishes at the Rayleigh wave speed c<sub>R</sub>, capping tensile cracks strictly below c<sub>R</sub>.

*Rules out counterexamples.* Rank \#8296. MSC 74R15 (High-velocity fracture), 74J15. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In linear elastodynamic fracture, the dynamic energy release rate of a tensile crack advancing at velocity v is G(v) = A<sub>I</sub>(v) K<sub>I</sub>(v)² / E′, where the universal kinematic factor g(v) = (1 − v/c<sub>R</sub>) f(v) vanishes linearly as v approaches the Rayleigh surface wave speed c<sub>R</sub>.

**Problem.** Because any propagating Mode I crack requires positive fracture energy Γ &gt; 0 while available energy flux vanishes at v = c<sub>R</sub>, Freund's equation of motion proves that classical linear-elastic tensile cracks accelerate smoothly yet cannot exceed the Rayleigh wave speed c<sub>R</sub>.

**How the definition helps.** A free crack face carries surface Rayleigh waves; as crack speed approaches c<sub>R</sub>, elastic information can no longer feed energy into the moving tip faster than the newly created surfaces unload (our own). Factoring Freund's universal speed function g(v) isolates the exact kinematic root at c<sub>R</sub> independent of loading geometry (our own).

**Wikipedia:** [Rayleigh wave](https://en.wikipedia.org/wiki/Rayleigh_wave), [Supersonic fracture](https://en.wikipedia.org/wiki/Supersonic_fracture). It says: “In solid mechanics, Rayleigh waves are a type of surface acoustic wave that travel along the surface of solids.”

**Sources:**

- L. B. Freund, Dynamic Fracture Mechanics (1990)

### Intersonic speed window enables supershear Mode II rupture

**Remember:** For shear cracks, energy flux stays positive for c<sub>s</sub> &lt; v &lt; c<sub>p</sub>, enabling intersonic supershear Mach-cone rupture.

*True by definition.* Rank \#10322. MSC 74R15 (High-velocity fracture), 74L05. arXiv physics.geo-ph, physics.class-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An intersonic (supershear) Mode II shear crack propagates at a velocity v strictly between the shear wave speed c<sub>s</sub> and the longitudinal P-wave speed c<sub>p</sub>, bypassing the forbidden velocity band c<sub>R</sub> &lt; v &lt; c<sub>s</sub> where energy release rate is negative.

**Problem.** While Mode I tensile cracks are trapped below c<sub>R</sub>, Mode II shear ruptures admit a positive energy flux inside c<sub>s</sub> &lt; v &lt; c<sub>p</sub> (with a unique non-dissipative Eshelby speed v = √2 c<sub>s</sub> where the stress singularity vanishes), explaining supershear earthquakes and shear Mach cones.

**How the definition helps.** In Mode II elastodynamics, the sign of the Rayleigh determinant flips twice across c<sub>R</sub> and c<sub>s</sub>, making the crack-tip singularity exponent q(v) stay strictly inside (0, ½) throughout the intersonic window (our own). The hard work is explaining the Burridge–Andrews daughter-crack mechanism that jumps the rupture across the forbidden gap (our own).

**Wikipedia:** [Supershear earthquake](https://en.wikipedia.org/wiki/Supershear_earthquake), [Supersonic fracture](https://en.wikipedia.org/wiki/Supersonic_fracture). It says: “In seismology, a supershear earthquake is when the propagation of the rupture along the fault surface occurs at speeds in excess of the seismic shear wave (S wave) velocity.”

**Sources:**

- R. Burridge, Admissible Speeds for Plane-Strain Self-Similar Shear Cracks with Friction but Lacking Cohesion, Geophys. J. R. Astron. Soc. (1973)

### Stress intensities add under superposition

**Remember:** Stress intensities extract 1/√r crack-tip mode coefficients, making singular loads additive by superposition.

*True by definition. Confidence: medium.* Rank \#11581. MSC 74R10 (Brittle fracture). arXiv physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Near a sharp crack tip, the leading stress term is a sum of a few fixed angular patterns of opening or sliding. Each pattern grows like one over the square root of distance, and its stress intensity is its coefficient in this sum.

**Problem.** Consider a fixed straight crack with unloaded faces in a homogeneous isotropic linear elastic body. For loads with a crack-tip expansion, the intensity for each pattern adds when the stress fields add.

**How the definition helps.** Reading a coefficient off a fixed expansion is linear, so intensities add when stress fields add (our own). The tip stresses themselves are generally infinite and cannot be added. The work lies in deriving the expansion and its distinct angular patterns.

**Wikipedia:** [Stress intensity factor](https://en.wikipedia.org/wiki/Stress_intensity_factor). It says: “Theoretically, as r goes to 0, the stress σᵢⱼ goes to ∞ resulting in a stress singularity.”

**Sources:** none listed.

### Cohesive tractions cancel crack-tip stress infinity

**Remember:** A cohesive traction-separation law across a process zone cancels the 1/√r singularity while keeping total work G<sub>c</sub>.

*True by definition.* Rank \#13154. MSC 74R20 (Anelastic fracture and damage), 74R10. arXiv physics.class-ph, cond-mat.mtrl-sci. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A cohesive zone model replaces an idealized stress-free crack tip with a finite fracture process zone ahead of the tip where separating faces resist opening by a bounded traction-separation law T(δ) whose area ∫₀<sup>∞</sup> T(δ) dδ equals G<sub>c</sub>.

**Problem.** In the Dugdale–Barenblatt cohesive model, choosing the process-zone length so cohesive tractions cancel the external stress intensity factor eliminates the unphysical 1/√r stress infinity while recovering Griffith’s J = G<sub>c</sub> in the small-scale limit.

**How the definition helps.** Superposing the negative stress intensity K<sub>coh</sub> of closing cohesive tractions against the remote K<sub>ext</sub> sets K<sub>total</sub> = K<sub>ext</sub> + K<sub>coh</sub> = 0, removing the singularity smoothly (our own). Evaluating Rice’s J-integral around the cohesive strip directly gives J = ∫ T(δ) dδ = G<sub>c</sub> (our own).

**Wikipedia:** [Cohesive zone model](https://en.wikipedia.org/wiki/Cohesive_zone_model). It says: “The cohesive zone model (CZM) is a model in fracture mechanics where fracture formation is regarded as a gradual phenomenon and separation of the crack surfaces takes place across an extended crack tip, or cohesive zone, and is resisted by cohesive tractions.”

**Sources:**

- G. I. Barenblatt, The mathematical theory of equilibrium cracks in brittle fracture, Adv. Appl. Mech. 7 (1962)
- D. S. Dugdale, Yielding of steel sheets containing slits, J. Mech. Phys. Solids 8 (1960)

### Hierarchical multipole expansions accelerate BEM elasticity to O(N)

**Remember:** Expanding far-field Kelvin kernels in tree multipoles cuts dense elastic BEM matrix products from O(N²) to O(N).

*Makes the theorem clean to state or prove.* Rank \#4232. MSC 74S15 (Boundary element methods applied to problems in solid mechanics), 65N38. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The fast multipole method (FMM) partitions boundary elements into a hierarchical octree and replaces direct pairwise evaluations of the far-field elastic Kelvin Green's tensor with low-rank truncated multipole-to-local series expansions.

**Problem.** For any prescribed accuracy ε, the FMM computes every matrix-vector product of a dense N × N boundary-element elasticity system in O(N) operations and O(N) memory instead of O(N²), enabling million-DOF 3D fracture and composite BEM simulations.

**How the definition helps.** Because the elastic fundamental solution decays smoothly like 1/r away from the diagonal, well-separated clusters of sources interact through a fixed small number p = O(log(1/ε)) of multipole moments independent of N (our own). Tree traversal evaluates near interactions directly and far interactions hierarchically in linear total work (our own).

**Wikipedia:** [Fast multipole method](https://en.wikipedia.org/wiki/Fast_multipole_method). It says: “If the FMM is then applied in a hierarchical manner, it can improve the complexity of matrix-vector products in an iterative solver from 𝒪(N2) to 𝒪(N) in finite arithmetic”

**Sources:**

- Y. Liu, Fast Multipole Boundary Element Method: Theory and Applications in Engineering (2009)

### Laman sparsity counts characterize generic planar truss rigidity

**Remember:** Requiring E = 2V − 3 and at most 2k − 3 bars per k-node subgraph characterizes minimally rigid planar trusses.

*True by definition.* Rank \#6545. MSC 74S50 (Applications of graph theory in solid mechanics), 52C25. arXiv math.CO, cond-mat.soft. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Laman graph on n ≥ 2 vertices is a graph with exactly 2n − 3 edges such that every induced subgraph on k ≥ 2 vertices contains at most 2k − 3 edges.

**Problem.** By the Geiringer–Laman theorem, a generic planar pin-jointed bar framework is minimally rigid (isostatic—having zero infinitesimal mechanisms and zero states of self-stress) if and only if its underlying graph is a Laman graph.

**How the definition helps.** Each planar node contributes 2 degrees of freedom and rigid planar motions remove 3, so Maxwell's global count gives E = 2n − 3; forbidding over-constrained subgraphs with &gt; 2k − 3 bars prevents redundant self-stress from hiding a floppy mechanism elsewhere (our own). Henneberg vertex-insertion induction then converts the sparsity count into an exact rank proof for the rigidity matrix (our own).

**Wikipedia:** [Laman graph](https://en.wikipedia.org/wiki/Laman_graph), [Structural rigidity](https://en.wikipedia.org/wiki/Structural_rigidity). It says: “Formally, a Laman graph is a graph on n vertices such that, for all k≥2, every k-vertex subgraph has at most 2k−3 edges, and such that the whole graph has exactly 2n−3 edges.”

**Sources:**

- G. Laman, On Graphs and Rigidity of Plane Skeletal Structures, J. Eng. Math. (1970)

### Lippmann–Schwinger integral solves periodic composites via FFT

**Remember:** Rewriting periodic composite balance via a reference Green operator replaces meshing with O(N log N) FFT loops.

*Makes the theorem clean to state or prove.* Rank \#9245. MSC 74S25 (Spectral and related methods applied to problems in solid mechanics), 74Q05. arXiv physics.comp-ph, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The periodic Lippmann–Schwinger equation ε(x) = E − (Γ⁰ ∗ τ)(x) splits heterogeneous stress as σ(x) = C⁰ : ε(x) + τ(x) around a homogeneous reference stiffness C⁰ and applies the periodic Green strain operator Γ⁰ to the polarization τ = (C(x) − C⁰) : ε(x).

**Problem.** Because Γ⁰(ξ) is an explicit algebraic fourth-order tensor in Fourier space, the Moulinec–Suquet fixed-point algorithm computes full-field stresses in complex 3D voxelized microstructures directly from digital images in O(N log N) operations per step without ever generating a mesh.

**How the definition helps.** Subtracting a constant reference stiffness C⁰ shifts all spatial heterogeneity into the right-hand polarization τ, turning an inverted variable-coefficient PDE into a constant-coefficient convolution diagonalized by the Fast Fourier Transform (our own). The hard work is accelerating convergence when phase contrast approaches infinity or voids appear (our own).

**Wikipedia:** [Lippmann–Schwinger equation](https://en.wikipedia.org/wiki/Lippmann%E2%80%93Schwinger_equation), [Fast Fourier transform](https://en.wikipedia.org/wiki/Fast_Fourier_transform). It says: “The Lippmann–Schwinger equation (named after Bernard Lippmann and Julian Schwinger) is one of the most used equations to describe elastic particle collisions – or, more precisely, scattering – in quantum mechanics.”

**Sources:**

- H. Moulinec and P. Suquet, A Numerical Method for Computing the Overall Response of Nonlinear Composites with Complex Microstructure, Comput. Methods Appl. Mech. Engrg. (1998)

### Caputo derivative preserves classical initial data in fractional solids

**Remember:** Integrating the ordinary derivative defines Caputo’s D<sup>α</sup> u so fractional solids take classical initial data u(0).

*Rules out counterexamples.* Rank \#9267. MSC 74S40 (Applications of fractional calculus in solid mechanics), 74D05. arXiv math.AP, physics.class-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For 0 &lt; α &lt; 1, the Caputo fractional derivative of order α is defined by applying the Riemann–Liouville fractional integral after ordinary differentiation: ^C D<sub>t</sub><sup>α</sup> f(t) = Γ(1 − α)⁻¹ ∫<sub>0</sub><sup>t</sup> (t − τ)<sup>−α</sup> f′(τ) dτ.

**Problem.** Unlike the Riemann–Liouville fractional derivative—which requires physically uninterpretable fractional-order initial conditions and yields nonzero derivatives for constants—the Caputo derivative annihilates constants and its Laplace transform uses only integer-order initial displacements and velocities.

**How the definition helps.** Commuting ordinary differentiation inside the weakly singular power-law kernel makes ^C D<sub>t</sub><sup>α</sup>(const) = 0 immediately and forces Laplace integration by parts to pick up standard initial values f(0), f′(0) (our own). This makes fractional Maxwell, Zener, and Bagley–Torvik dampers well-posed with standard laboratory initial conditions (our own).

**Wikipedia:** [Caputo fractional derivative](https://en.wikipedia.org/wiki/Caputo_fractional_derivative). It says: “In mathematics, the Caputo fractional derivative, also called Caputo-type fractional derivative, is a generalization of derivatives for non-integer orders named after Michele Caputo. Caputo first defined this form of fractional derivative in 1967.”

**Sources:**

- F. Mainardi, Fractional Calculus and Waves in Linear Viscoelasticity (2010)

### Flux limiters suppress spurious oscillations across elastic-plastic shocks

**Remember:** Blending high- and low-order fluxes by a slope limiter φ(r) keeps second-order smoothness without shock wiggles.

*Rules out counterexamples.* Rank \#11188. MSC 74S10 (Finite volume methods applied to problems in solid mechanics), 65M08. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A flux limiter φ(r) is a nonlinear blending function of consecutive gradient ratios r that combines a low-order monotone upwind flux with a high-order flux correction across finite-volume cell faces so the scheme remains total-variation diminishing (TVD).

**Problem.** Godunov's order barrier proves that no linear scheme of order greater than one can be monotone; nonlinear flux limiters lying inside Sweby's TVD region bypass this barrier, achieving second-order accuracy in smooth stress waves while eliminating Gibbs oscillations at impact shocks.

**How the definition helps.** In smooth regions r ≈ 1 so φ(r) ≈ 1 restores second-order accuracy, whereas at steep discontinuities or extrema r ≤ 0 drives φ(r) → 0 and falls back locally to monotone upwinding (our own). Sweby's algebraic inequalities on φ(r) certify TVD stability in one stroke (our own).

**Wikipedia:** [Flux limiter](https://en.wikipedia.org/wiki/Flux_limiter). It says: “They are used in high resolution schemes, such as the MUSCL scheme, to avoid the spurious oscillations (wiggles) that would otherwise occur with high order spatial discretization schemes due to shocks, discontinuities or sharp changes in the solution domain.”

**Sources:**

- P. K. Sweby, High Resolution Schemes Using Flux Limiters for Hyperbolic Conservation Laws, SIAM J. Numer. Anal. (1984)

### Fractional springpot interpolates elastic springs and viscous dampers

**Remember:** Defining σ = c D<sup>α</sup> ε via a power-law fractional kernel bridges Hookean springs (α=0) and Newtonian dampers (α=1).

*True by definition.* Rank \#11606. MSC 74S40 (Applications of fractional calculus in solid mechanics), 74D05. arXiv physics.class-ph, cond-mat.soft. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Scott-Blair fractional element (springpot) relates stress and strain by σ(t) = c\_α D<sub>t</sub><sup>α</sup> ε(t) (0 ≤ α ≤ 1), equivalently writing strain as a Riemann–Liouville fractional integral I<sub>t</sub><sup>α</sup> σ(t) / c\_α with power-law memory kernel (t − τ)<sup>α−1</sup> / Γ(α).

**Problem.** With just two parameters (c\_α, α), a single fractional springpot captures broadband power-law creep J(t) ∝ t<sup>α</sup>, power-law relaxation G(t) ∝ t<sup>−α</sup>, and constant loss tangent tan δ = tan(απ/2) across decades of frequency where multi-exponential Prony series require dozens of parameters.

**How the definition helps.** Because the Fourier symbol of D<sub>t</sub><sup>α</sup> is simply (iω)<sup>α</sup> = ω<sup>α</sup> e<sup>i α π / 2</sup>, the complex modulus separates immediately into a frequency power law with a frequency-independent phase lag α π/2 (our own). Thermodynamic positivity holds automatically whenever 0 ≤ α ≤ 1 (our own).

**Wikipedia:** [Riemann–Liouville integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Liouville_integral), [Fractional-order system](https://en.wikipedia.org/wiki/Fractional-order_system). It says: “Derivatives and integrals of fractional orders are used to describe objects that can be characterized by power-law nonlocality, power-law long-range dependence or fractal properties.”

**Sources:**

- R. L. Bagley and P. J. Torvik, A Theoretical Basis for the Application of Fractional Calculus to Viscoelasticity, J. Rheol. (1983)

### Inf-sup pressure spaces cure incompressible FEM locking

**Remember:** Adding pressure p = −λ div u as an LBB-stable saddle variable prevents volumetric locking as Poisson’s ratio ν → ½.

*Rules out counterexamples.* Rank \#12007. MSC 74S05 (Finite element methods applied to problems in solid mechanics), 74B05. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In mixed finite elements for nearly incompressible linear elasticity, hydrostatic pressure p = −λ div u is lifted to an independent variable paired with displacement u in discrete spaces (V<sub>h</sub>, Q<sub>h</sub>) satisfying the uniform Ladyzhenskaya–Babuška–Brezzi (inf-sup) condition.

**Problem.** Unlike standard low-order displacement FEM whose error blows up as λ → ∞ (volumetric locking), any LBB-stable mixed discretization converges with optimal error bounds completely independent of λ and Poisson’s ratio ν &lt; ½.

**How the definition helps.** In pure displacement FEM, λ‖div u<sub>h</sub>‖² forces div u<sub>h</sub> = 0 elementwise, leaving too few degrees of freedom and locking the mesh (our own). Lifting p into a balanced space Q<sub>h</sub> satisfying inf-sup makes the saddle-point operator uniformly invertible up to the incompressible limit (our own).

**Wikipedia:** [Mixed finite element method](https://en.wikipedia.org/wiki/Mixed_finite_element_method), [Ladyzhenskaya–Babuška–Brezzi condition](https://en.wikipedia.org/wiki/Ladyzhenskaya%E2%80%93Babu%C5%A1ka%E2%80%93Brezzi_condition). It says: “The mixed finite element method is efficient for some problems that would be numerically ill-posed if discretized by using the irreducible finite element method; one example of such problems is to compute the stress and strain fields in an almost incompressible elastic body.”

**Sources:**

- D. Boffi, F. Brezzi, and M. Fortin, Mixed Finite Element Methods and Applications (2013)
- L. R. Herrmann, Elasticity equations for incompressible and nearly incompressible materials by a variational theorem, AIAA J. 3 (1965)

### Constant-strain patch test screens nonconforming finite elements

**Remember:** Requiring an arbitrary mesh patch to reproduce constant-strain states screens nonconforming finite elements.

*Rules out counterexamples.* Rank \#12027. MSC 74S05 (Finite element methods applied to problems in solid mechanics), 65N30. arXiv math.NA, cs.CE. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Irons' patch test prescribes linear boundary displacements corresponding to an arbitrary constant strain tensor on a small multi-element patch with at least one interior node, requiring the discrete finite-element equations to recover that exact constant strain throughout the patch.

**Problem.** Passing the patch test verifies discrete consistency for distorted, reduced-integration, incompatible-mode, and nonconforming solid elements, immediately flagging element formulations that fail to converge under mesh refinement.

**How the definition helps.** As mesh size h → 0, every smooth displacement field looks locally linear on each element neighborhood, so exact reproduction of constant stress-strain states on irregular patches is the discrete consistency check of the variational crime (our own). Combined with stability (no spurious hourglass modes), it completes Lax-style convergence (our own).

**Wikipedia:** [Patch test (finite elements)](https://en.wikipedia.org/wiki/Patch_test_%28finite_elements%29). It says: “The patch test in the finite element method is a simple indicator of the quality of a finite element, developed by Bruce Irons.”

**Sources:**

- T. J. R. Hughes, The Finite Element Method: Linear Static and Dynamic Finite Element Analysis (2000)

### B-spline k-refinement achieves C<sup>p−1</sup> continuity for thin shells

**Remember:** Elevating B-spline degree before knot insertion gives C<sup>p−1</sup> continuity for conforming Kirchhoff–Love shells.

*True by definition.* Rank \#12046. MSC 74S22 (Isogeometric methods applied to problems in solid mechanics), 74K25. arXiv math.NA, cs.CE. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In isogeometric analysis, k-refinement applies polynomial degree elevation to a B-spline basis before inserting new knots of multiplicity one, producing basis functions of degree p with global C<sup>p−1</sup> continuity across every knot span.

**Problem.** Because degree p ≥ 2 k-refined B-splines are globally C¹ (or higher) across element boundaries, they directly form H²-conforming discretization spaces for fourth-order Kirchhoff–Love plates and shells without needing rotational degrees of freedom, while improving spectral accuracy per DOF over C⁰ finite elements.

**How the definition helps.** Reversing the order of refinement—elevating degree first and inserting single knots afterward—keeps knot multiplicity at 1 instead of duplicating knots at every element boundary (our own). Continuity p − m = p − 1 then rises automatically with p without inflating the number of control variables (our own).

**Wikipedia:** [Isogeometric analysis](https://en.wikipedia.org/wiki/Isogeometric_analysis), [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “Finally the third method, known as k-refinement (without a counterpart in FEA), derives from the preceding two techniques, i.e. combines the order elevation with the insertion of a unique knot in Ξ.”

**Sources:**

- J. A. Cottrell, T. J. R. Hughes, and Y. Bazilevs, Isogeometric Analysis: Toward Integration of CAD and FEA (2009)

### Boundary integrals cut elastic meshing by one dimension

**Remember:** Plugging Kelvin’s tensor into Betti reciprocity gives Somigliana’s identity, solving elasticity on ∂Ω alone.

*True by definition.* Rank \#12516. MSC 74S15 (Boundary element methods applied to problems in solid mechanics), 74G05. arXiv math.NA, physics.class-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Somigliana’s boundary integral identity expresses interior linear elastic displacement u(x) exclusively in terms of boundary displacements u and tractions t on ∂Ω weighted by Kelvin’s fundamental tensor G and its traction kernel T.

**Problem.** For any homogeneous linear elastic body without body force, taking x → ∂Ω converts 3D interior elasticity into a 2D boundary integral equation discretized only on the surface ∂Ω.

**How the definition helps.** Applying Betti’s reciprocity theorem to the unknown field u and Kelvin’s point-load tensor G(· − x) isolates u(x) from the Dirac delta while pushing all remaining integrals to ∂Ω (our own). Exterior infinite domains are thus handled with a finite surface mesh and no artificial truncation (our own).

**Wikipedia:** [Boundary element method](https://en.wikipedia.org/wiki/Boundary_element_method). It says: “This is accomplished by re-formulating the PDEs as integral equations (i.e. in boundary integral form). This reduces the calculation of the larger volume to calculations based on the solutions at the boundary, which greatly reduces the total amount of calculations that need to be solved.”

**Sources:**

- F. J. Rizzo, An integral equation approach to boundary value problems of classical elastostatics, Quart. Appl. Math. 25 (1967)
- C. A. Brebbia, The Boundary Element Method for Engineers (1978)

### T-junction control nets unlock watertight local refinement in IGA

**Remember:** Terminating control-mesh rows at T-junctions enables local refinement while preserving exact NURBS CAD geometry.

*Makes the theorem clean to state or prove.* Rank \#12530. MSC 74S22 (Isogeometric methods applied to problems in solid mechanics), 65D07. arXiv math.NA, cs.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A T-spline generalizes NURBS surfaces by defining each spline blending function from its own local knot vector inferred from a control mesh that permits partial rows of vertices terminating at T-junctions.

**Problem.** Analysis-suitable T-splines retain exact CAD geometry, partition of unity, and linear independence while allowing truly local adaptive mesh refinement around stress concentrations without propagating redundant control points across the entire patch.

**How the definition helps.** Relaxing the rigid global tensor-product grid of NURBS to local per-vertex knot vectors confines inserted degrees of freedom to regions of high stress gradient (our own). The hard work is enforcing topological T-junction extension rules that prevent linear dependence among overlapping T-spline blending functions (our own).

**Wikipedia:** [T-spline](https://en.wikipedia.org/wiki/T-spline). It says: “A T-spline surface is a type of surface defined by a network of control points where a row of control points is allowed to terminate without traversing the entire surface.”

**Sources:**

- Y. Bazilevs et al., Isogeometric Analysis Using T-Splines, Comput. Methods Appl. Mech. Engrg. (2010)

### Two holomorphic functions solve 2D plane elasticity

**Remember:** Kolosov–Muskhelishvili writes Airy’s potential as Re(z̄φ(z) + χ(z)), solving 2D holes by complex analysis.

*True by definition.* Rank \#12708. MSC 74S70 (Complex-variable methods applied to problems in solid mechanics), 74G05, 74G70. arXiv physics.class-ph, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kolosov–Muskhelishvili representation expresses any real biharmonic Airy stress function in 2D plane elasticity as φ<sub>Airy</sub> = Re\[z̄ φ(z) + χ(z)\] using two holomorphic functions φ(z) and ψ(z) = χ′(z) of z = x + iy.

**Problem.** Every 2D isotropic elastic stress and displacement field is determined by two analytic functions, enabling exact closed-form stress concentrations (such as K<sub>t</sub> = 3 around a circular hole) via conformal mapping and Cauchy integrals.

**How the definition helps.** Factoring the biharmonic operator Δ² = 16 ∂²<sub>z</sub> ∂²<sub>z̄</sub> integrates it immediately into z̄ φ(z) + χ(z) plus conjugate (our own). Conformal maps then transplant irregular holes and cracks to the unit disk where Laurent series solve traction boundary conditions algebraically (our own).

**Wikipedia:** [Gury Kolosov](https://en.wikipedia.org/wiki/Gury_Kolosov), [Stress concentration](https://en.wikipedia.org/wiki/Stress_concentration). It says: “In the complex potential method, stresses and displacements are expressed in terms of analytic functions of complex variables.”

**Sources:**

- N. I. Muskhelishvili, Some Basic Problems of the Mathematical Theory of Elasticity (1953)

### Γ-convergence derives rigorous thin-body equilibrium limits

**Remember:** Epi-convergence of rescaled 3D energies forces 3D minimizers to converge to exact 2D plate equilibria.

*Makes the theorem clean to state or prove.* Rank \#2309. MSC 74G65 (Energy minimization in equilibrium problems in solid mechanics), 74K20, 49J45. arXiv math.AP, math.OC. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A sequence of elastic energy functionals E<sub>h</sub> Γ-converges to E₀ if every converging sequence satisfies the liminf lower bound liminf E<sub>h</sub>(u<sub>h</sub>) ≥ E₀(u) and every limit state u admits a recovery sequence with lim E<sub>h</sub>(u<sub>h</sub>) = E₀(u).

**Problem.** Whenever equicoercive rescaled 3D nonlinear elastic energies E<sub>h</sub> Γ-converge as thickness h → 0, every sequence of global 3D minimizers converges to a global minimizer of the limit beam, plate, or shell energy E₀.

**How the definition helps.** Combining the liminf bound along a subsequence of minimizers with the limsup recovery sequence for any competitor v immediately gives E₀(u) ≤ liminf E<sub>h</sub>(u<sub>h</sub>) ≤ limsup E<sub>h</sub>(v<sub>h</sub>) = E₀(v) (our own). All geometric PDE derivation reduces to proving the matching lower bound and constructing explicit recovery sequences (our own).

**Wikipedia:** [Γ-convergence](https://en.wikipedia.org/wiki/%CE%93-convergence). It says: “In the field of mathematical analysis for the calculus of variations, Γ-convergence (Gamma-convergence) is a notion of convergence for functionals. It was introduced by Ennio De Giorgi.”

**Sources:**

- G. Friesecke, R. D. James, and S. Müller, A hierarchy of plate models derived from nonlinear elasticity by gamma-convergence, Arch. Ration. Mech. Anal. 180 (2006)

### Lyapunov–Schmidt reduction shrinks buckling to finite modes

**Remember:** Splitting equilibrium into critical nullspace and range solves away stiff modes via the implicit function theorem.

*Makes the theorem clean to state or prove.* Rank \#4545. MSC 74G60 (Bifurcation and buckling), 58E07. arXiv math.AP, math.DS. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Lyapunov–Schmidt reduction splits a nonlinear equilibrium equation F(u, λ) = 0 in Banach spaces into the finite-dimensional kernel K of the linearized stiffness D<sub>u</sub> F and its complementary range.

**Problem.** Near any buckling point where the linearized elasticity operator has a finite-dimensional kernel, all local bifurcating equilibria of the infinite-dimensional PDE are in bijection with roots of a finite-dimensional algebraic bifurcation equation.

**How the definition helps.** On the complement of K, the linearized operator is invertible, so the implicit function theorem uniquely expresses the stiff modes w(v, λ) in terms of the critical buckling amplitude v ∈ K (our own). Substituting w(v, λ) back into the kernel projection leaves a low-dimensional algebraic system governing post-buckling branches (our own).

**Wikipedia:** [Lyapunov–Schmidt reduction](https://en.wikipedia.org/wiki/Lyapunov%E2%80%93Schmidt_reduction). It says: “In mathematics, the Lyapunov–Schmidt reduction or Lyapunov–Schmidt construction is used to study solutions to nonlinear equations in the case when the implicit function theorem does not work. It permits the reduction of infinite-dimensional equations in Banach spaces to finite-dimensional equations.”

**Sources:**

- M. Golubitsky and D. G. Schaeffer, Singularities and Groups in Bifurcation Theory, Vol. I (1985)

### Mountain pass geometry guarantees unstable equilibria

**Remember:** A potential barrier separating two lower-energy states traps a minimax saddle equilibrium in between.

*Makes the theorem clean to state or prove.* Rank \#5993. MSC 74G35 (Multiplicity of solutions of equilibrium problems in solid mechanics), 58E05. arXiv math.AP, math.OC. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A potential energy functional Π has mountain-pass geometry if two equilibrium basins are separated by a closed barrier on which Π strictly exceeds both basin values, and Π satisfies the Palais–Smale compactness condition.

**Problem.** In nonlinear elasticity—such as buckled arches, shells, or bistable plates—mountain-pass geometry guarantees the existence of at least one third, unstable saddle equilibrium between two stable states.

**How the definition helps.** Taking the infimum over all continuous paths connecting the two basins of the maximum energy along each path defines a critical minimax level c strictly above the endpoints (our own). Deformation along the negative gradient flow shows that if no equilibrium existed at level c, paths could be lowered below c, a contradiction (our own).

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “The mountain pass theorem is an existence theorem from the calculus of variations, originally due to Antonio Ambrosetti and Paul Rabinowitz. Given certain conditions on a function, the theorem demonstrates the existence of a saddle point.”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### Schauder estimates lift weak elasticity to C<sup>2,α</sup>

**Remember:** Measuring loads in Hölder spaces C<sup>0,α</sup> lets elliptic Schauder bounds control C<sup>2,α</sup> displacements.

*Makes the theorem clean to state or prove.* Rank \#6856. MSC 74G40 (Regularity of solutions of equilibrium problems in solid mechanics), 35B65. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Schauder estimates are a priori inequalities bounding the C<sup>2,α</sup> Hölder norm of solutions to uniformly elliptic linear PDEs—including the Navier–Lamé equilibrium system—by the C<sup>0,α</sup> norm of the body force and boundary data.

**Problem.** In a smooth domain with Hölder-continuous elastic moduli and body forces, every weak elastic equilibrium displacement is classically twice continuously differentiable with Hölder-continuous strains and stresses.

**How the definition helps.** Unlike C⁰, Hölder spaces C<sup>0,α</sup> are preserved by singular integral Calderón–Zygmund operators arising from the Kelvin fundamental solution (our own). Freezing coefficients locally turns variable-modulus elasticity into constant-coefficient convolution plus small perturbation terms (our own).

**Wikipedia:** [Schauder estimates](https://en.wikipedia.org/wiki/Schauder_estimates). It says: “The estimates say that when the equation has appropriately smooth terms and appropriately smooth solutions, then the Hölder norm of the solution can be controlled in terms of the Hölder norms for the coefficient and source terms.”

**Sources:**

- D. Gilbarg and N. S. Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Strict monotonicity forces unique nonlinear equilibrium

**Remember:** Coercive strictly monotone stress operators make nonlinear dead-load equilibrium both solvable and unique.

*Rules out counterexamples.* Rank \#8610. MSC 74G30 (Uniqueness of solutions of equilibrium problems in solid mechanics), 74G22. arXiv math.AP, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonlinear elasticity operator T: X → X\* is strictly monotone if ⟨T(u) − T(v), u − v⟩ &gt; 0 for all distinct admissible displacements u ≠ v, corresponding to strictly increasing stress with strain.

**Problem.** For a bounded, continuous, coercive, strictly monotone nonlinear stress-strain operator on a reflexive Sobolev space, every bounded dead load has a unique weak equilibrium solution.

**How the definition helps.** The Browder–Minty theorem supplies existence from monotonicity and coercivity, while plugging two solutions T(u) = T(v) = g into ⟨T(u) − T(v), u − v⟩ = 0 immediately contradicts strict monotonicity unless u = v (our own). Notice that large-rotation geometric nonlinearity breaks global monotonicity, explaining why buckling creates non-uniqueness (our own).

**Wikipedia:** [Browder–Minty theorem](https://en.wikipedia.org/wiki/Browder%E2%80%93Minty_theorem). It says: “the Browder–Minty theorem (sometimes called the Minty–Browder theorem) states that a bounded, continuous, coercive and monotone function T from a real, separable reflexive Banach space X into its continuous dual space X∗ is automatically surjective.”

**Sources:**

- E. Zeidler, Nonlinear Functional Analysis and its Applications, Vol. II/B (1990)

### Hille–Yosida semigroups prove global elastodynamic existence

**Remember:** Rewriting elastodynamics as a maximal dissipative first-order generator guarantees a unique evolution semigroup.

*Makes the theorem clean to state or prove.* Rank \#3237. MSC 74H20 (Existence of solutions of dynamical problems in solid mechanics), 47D06. arXiv math.AP, math.FA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Hille–Yosida (and Lumer–Phillips) theorem characterizes linear operators A on a Banach or Hilbert space that generate a strongly continuous contraction semigroup e<sup>tA</sup> via dissipativity and surjectivity of λI − A.

**Problem.** Linear elastodynamics—both undamped and viscously damped—admits a unique global-in-time mild and classical solution depending continuously on initial displacement and velocity in energy space H¹ × L².

**How the definition helps.** Stacking state z = (u, u̇) converts second-order ρ u<sub>tt</sub> = div σ into ż = Az, where elastic energy defines the inner product and symmetry of stiffness makes A skew-adjoint or dissipative (our own). Surjectivity of I − A follows directly from elliptic Lax–Milgram, turning existence into a two-line check (our own).

**Wikipedia:** [Hille–Yosida theorem](https://en.wikipedia.org/wiki/Hille%E2%80%93Yosida_theorem). It says: “In functional analysis in mathematics, the Hille–Yosida theorem characterizes the generators of strongly continuous one-parameter semigroups of linear operators on Banach spaces.”

**Sources:**

- A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (1983)

### Wave front sets track elastic singularities along rays

**Remember:** Tracking position and singular Fourier direction forces elastodynamic singularities onto characteristic rays.

*Makes the theorem clean to state or prove.* Rank \#6886. MSC 74H30 (Regularity of solutions of dynamical problems in solid mechanics), 35A27. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Hörmander’s wave front set WF(u) of a displacement distribution u collects pairs (x, ξ) of points x and nonzero cotangent directions ξ along which localized Fourier transforms fail to decay rapidly.

**Problem.** By Hörmander’s propagation-of-singularities theorem, jumps and corners in elastodynamic initial data neither smear out nor vanish; their wave front sets travel strictly along the null bicharacteristic rays of the P- and S-wave symbols.

**How the definition helps.** Microlocalizing in (x, ξ) separates P-wave and S-wave characteristic cones cleanly in cotangent space (our own). Principal-symbol commutator estimates then show smoothness propagates forward and backward along Hamiltonian ray trajectories (our own).

**Wikipedia:** [Wave front set](https://en.wikipedia.org/wiki/Wave_front_set). It says: “the wave front (set) WF(f) characterizes the singularities of a generalized function f, not only in space, but also with respect to its Fourier transform at each point. The term "wave front" was coined by Lars Hörmander around 1970.”

**Sources:**

- L. Hörmander, The Analysis of Linear Partial Differential Operators, Vol. I (1983)

### Strichartz estimates trade wave dispersion for regularity

**Remember:** Curvature of the elastic wave cone spreads energy, bounding mixed L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub> norms beyond Sobolev regularity.

*Makes the theorem clean to state or prove.* Rank \#8635. MSC 74H30 (Regularity of solutions of dynamical problems in solid mechanics), 35L05. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Strichartz estimates are space-time mixed-norm inequalities bounding ‖u‖<sub>L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub></sub> for linear wave and elastodynamic equations directly by the energy norm of initial data.

**Problem.** Because 3D elastic waves spread geometrically over expanding spheres, solutions gain strictly better space-time integrability than fixed-time Sobolev embeddings predict, enabling low-regularity nonlinear existence.

**How the definition helps.** Stationary-phase decay of the wave propagator gives an L¹ → L<sup>∞</sup> decay rate t<sup>-(n−1)/2</sup> while energy gives L² → L² conservation (our own). Interpolating via the Hardy–Littlewood–Sobolev inequality and TT\* duality yields the full family of Strichartz regularity gains (our own).

**Wikipedia:** [Strichartz estimate](https://en.wikipedia.org/wiki/Strichartz_estimate). It says: “In mathematical analysis, Strichartz estimates are a family of inequalities for linear dispersive partial differential equations. These inequalities establish size and decay of solutions in mixed norm Lebesgue spaces.”

**Sources:**

- T. Tao, Nonlinear Dispersive Equations: Local and Global Analysis (2006)

### Kelvin–Voigt strong damping creates an analytic semigroup

**Remember:** Strain-rate viscosity shifts high-frequency spectra into a left sector, smoothing rough initial states instantly.

*True by definition.* Rank \#9573. MSC 74H30 (Regularity of solutions of dynamical problems in solid mechanics), 74D05, 47D06. arXiv math.AP, math.FA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** An analytic semigroup e<sup>tA</sup> extends holomorphically to a complex sector around t &gt; 0, which holds for a viscoelastic Kelvin–Voigt operator ρ u<sub>tt</sub> = div(C ε(u) + D ε(u̇)) because viscous damping dominates at high wavenumbers.

**Problem.** Unlike undamped hyperbolic elastodynamics where rough initial data stay rough forever, globally Kelvin–Voigt damped solids immediately smooth arbitrary finite-energy initial states into C<sup>∞</sup> functions for all t &gt; 0.

**How the definition helps.** High-frequency spatial modes k have quadratic damping −c k² overpowering linear stiffness, confining the generator’s spectrum to a sector strictly inside the left half-plane (our own). Contour integration of the resolvent around that sector immediately yields infinitely differentiable t → e<sup>tA</sup> z for t &gt; 0 (our own).

**Wikipedia:** [Analytic semigroup](https://en.wikipedia.org/wiki/Analytic_semigroup). It says: “compared to strongly continuous semigroups, analytic semigroups provide better regularity of solutions to initial value problems, better results concerning perturbations of the infinitesimal generator”

**Sources:**

- G. Chen and D. L. Russell, A mathematical model for linear elastic systems with structural damping, Q. Appl. Math. 39 (1982)

### Cagniard–de Hoop contours invert transient half-space waves

**Remember:** Deforming the slowness contour so phase equals real s·t lets Laplace inversion read exact seismic arrivals.

*Makes the theorem clean to state or prove.* Rank \#10568. MSC 74H05 (Explicit solutions of dynamical problems in solid mechanics), 74J15. arXiv physics.geo-ph, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Cagniard–de Hoop method applies a unilateral real Laplace transform in time and a horizontal slowness transform in space, then deforms the complex slowness contour so the exponent becomes −s τ with real travel time τ.

**Problem.** Transient surface and body waves from an impulsive point or line load on a layered elastic half-space (Lamb’s problem) admit exact closed-form time-domain expressions without numerical Laplace inversion.

**How the definition helps.** Once the complex slowness path maps the spatial-transform exponent directly onto −s τ, the integral is literally a forward Laplace transform in τ (our own). Uniqueness of Laplace transforms then reads off the exact time-domain wavefield—including head waves from branch cuts—by inspection (our own).

**Wikipedia:** [Cagniard–De Hoop method](https://en.wikipedia.org/wiki/Cagniard%E2%80%93De_Hoop_method). It says: “In the mathematical modeling of seismic waves, the Cagniard–De Hoop method is a sophisticated mathematical tool for solving a large class of wave and diffusive problems in horizontally layered media.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Adjoint-state waves compute full-waveform gradients in two solves

**Remember:** Correlating forward waves with time-reversed residual adjoint waves gives the exact gradient in just two solves.

*Makes the theorem clean to state or prove.* Rank \#3261. MSC 74J25 (Inverse problems for waves in solid mechanics), 49Q12. arXiv math.OC, physics.geo-ph. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The adjoint-state method augments a waveform-misfit objective with the elastodynamic PDE constraint multiplied by an adjoint wavefield λ(x, t) driven backward in time by receiver data residuals.

**Problem.** In elastic full-waveform inversion with millions of unknown spatially varying modulus parameters, the exact Fréchet gradient of data misfit requires only one forward wave simulation and one adjoint backward simulation.

**How the definition helps.** Integrating the Lagrange-multiplier variation by parts in space and time transfers the self-adjoint wave operator onto λ, making λ eliminate all implicit parameter derivatives ∂u/∂m identically (our own). The gradient then collapses to a simple space-time correlation of forward strain and adjoint strain, independent of parameter dimension (our own).

**Wikipedia:** [Adjoint state method](https://en.wikipedia.org/wiki/Adjoint_state_method). It says: “A nice property is that the number of computations is independent of the number of parameters for which you want the gradient.”

**Sources:**

- A. Fichtner, Full Seismic Waveform Modelling and Inversion (2011)

### Dirichlet-to-Neumann map bounds elastic scattering

**Remember:** The Dirichlet-to-Neumann map gives outgoing exterior tractions, truncating elastic scattering to a sphere.

*True by definition.* Rank \#13365. MSC 74J20 (Wave scattering in solid mechanics), 65N30. arXiv math.NA, math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** On an artificial sphere around the obstacle, the Dirichlet-to-Neumann operator takes a boundary displacement g. It returns the traction, for the normal out of the sphere, of the outgoing solution of the homogeneous elastic wave equation outside with trace g. The transparent boundary condition requires the scattered field’s traction on the sphere to equal this operator applied to its trace (our own).

**Problem.** Take elastic scattering of an incident wave by a rigid obstacle in three dimensions. The problem on the unbounded exterior is equivalent to a boundary value problem in a bounded region, with the transparent boundary condition on the sphere.

**How the definition helps.** The scattered field outside is the unique outgoing solution with its own trace, so its traction equals the operator applied to that trace (our own). Conversely, a bounded-domain solution satisfying this condition extends by that outgoing exterior solution, and the tractions match across the sphere (our own).

**Paper or page:** [An adaptive finite element DtN method for the elastic wave scattering problem in three dimensions](https://arxiv.org/abs/2101.05835v1). It says: “By constructing a Dirichlet-to-Neumann (DtN) operator and introducing a transparent boundary condition, the scattering problem is reduced equivalently to a boundary value problem in a bounded domain.”

**Sources:**

- [Gang Bao, Peijun Li, Xiaokai Yuan, An adaptive finite element DtN method for the elastic wave scattering problem in three dimensions, arXiv:2101.05835v1 (2021)](https://arxiv.org/abs/2101.05835v1)

### Young measures attain multi-well martensitic minima

**Remember:** Gradient Young measures ν<sub>x</sub> record limiting matrix distributions, attaining non-classical multi-well minima.

*True by definition.* Rank \#12404. MSC 74N15 (Analysis of microstructure in solids), 74B20. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A gradient Young measure is a spatially parameterized family of probability measures ν<sub>x</sub> on matrices generated as the weak-star limit of local value distributions of a bounded sequence of deformation gradients ∇y<sub>k</sub>.

**Problem.** When a multi-well crystal energy W(F) fails to be quasiconvex and has no classical minimizer, minimizing sequences develop infinitely fine martensitic laminates whose macroscopic energy and phase fractions are attained exactly by a gradient Young measure.

**How the definition helps.** Weak convergence in Sobolev space averages away rapid oscillations and loses the nonlinear limit of ∫ W(∇y<sub>k</sub>) (our own). Recording the full probability distribution ν<sub>x</sub> preserves nonlinear averages ∫⟨ν<sub>x</sub>, W⟩ dx and turns minimizing sequences into attained limits capturing microstructure (our own).

**Wikipedia:** [Young measure](https://en.wikipedia.org/wiki/Young_measure). It says: “In mathematical analysis, a Young measure is a parameterized measure that is associated with certain subsequences of a given bounded sequence of measurable functions. They are a quantification of the oscillation effect of the sequence in the limit.”

**Sources:**

- J. M. Ball and R. D. James, Proposed experimental tests of a theory of fine microstructure and the two-well problem, Phil. Trans. R. Soc. Lond. A 338 (1992)
- S. Müller, Variational Models for Microstructure and Phase Transitions (1999)

### Affine boundary data allow gluing

**Remember:** Fixing affine boundary data lets optimal cell displacements glue without jumps, making cell energy subadditive.

*True by definition.* Rank \#13483. MSC 74Q05 (Homogenization in equilibrium problems of solid mechanics). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Fix an affine displacement, a linear map plus a constant. A cell’s energy is the infimum of its bulk energy over displacements equal to this map near the cell’s boundary.

**Problem.** Partition a rectangular cell into finitely many rectangles and use the same local energy density and affine boundary values throughout. The whole cell’s energy is at most the sum of the smaller cell energies.

**How the definition helps.** Every trial equals the same affine map near its cell’s boundary, so near-optimal trials on the small rectangles join into one trial without a jump (our own). Its energy is the sum of theirs, so it bounds the whole cell’s infimum from above (our own). Free boundary values would need a separate estimate for this joining.

**Paper or page:** [Non-local approximation of free-discontinuity problems in linear elasticity and application to stochastic homogenisation](https://arxiv.org/abs/2212.13759v1). It says: “defines a subadditive process on (Ω, 𝒯, P).”

**Sources:**

- [Non-local approximation of free-discontinuity problems in linear elasticity and application to stochastic homogenisation, Proposition 7.5](https://arxiv.org/abs/2212.13759v1)

### Hyperelastic stiffening zone length explains supersonic fracture

**Remember:** A finite hyperelastic zone length χ lets local stiffening waves outrun ambient sound in supersonic cracks.

*Makes the theorem clean to state or prove.* Rank \#12802. MSC 74R15 (High-velocity fracture), 74B20. arXiv cond-mat.mtrl-sci, physics.class-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The hyperelastic characteristic length χ is the radius of the strongly strained near-tip zone where nonlinear bond stiffening raises the local tangent wave speed substantially above the linear far-field elastic wave speed.

**Problem.** When χ becomes comparable to the energy-transport zone around a fast crack tip, the crack is governed by the elevated local wave speed rather than the ambient linear wave speed, enabling truly supersonic fracture faster than linear sound speeds.

**How the definition helps.** Linear elastodynamics assumes constant wave speeds all the way to the singular tip, locking cracks below c<sub>R</sub> or c<sub>p</sub>; introducing the finite hyperelastic radius χ restores local nonlinear stiffening inside the process zone (our own). Comparing χ against the crack length immediately predicts the crossover from classical sub-Rayleigh to supersonic propagation (our own).

**Wikipedia:** [Supersonic fracture](https://en.wikipedia.org/wiki/Supersonic_fracture). It says: “Recent progress in the theoretical understanding of hyperelasticity in dynamic fracture has shown that supersonic crack propagation can only be understood by introducing a new length scale, called χ”

**Sources:**

- M. J. Buehler, F. F. Abraham, and H. Gao, Hyperelasticity Governs Dynamic Fracture at a Critical Length Scale, Nature (2003)

### Diffuse damage fields approximate sharp crack area

**Remember:** Ambrosio–Tortorelli replaces sharp crack area by a smooth phase-field functional Γ-converging to Griffith fracture.

*True by definition.* Rank \#13261. MSC 74R10 (Brittle fracture), 74S05. arXiv math.AP, math.NA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Ambrosio–Tortorelli phase-field fracture energy replaces a sharp crack set Γ of area H<sup>d−1</sup>(Γ) with a smooth damage field v ∈ \[0, 1\] and regularization length ε &gt; 0 via ∫ \[v² W(ε(u)) + G<sub>c</sub>((1 − v)²/(4ε) + ε\|∇v\|²)\] dx.

**Problem.** As ε → 0, the smooth phase-field functional Γ-converges to the Francfort–Marigo variational Griffith fracture energy, allowing arbitrary crack nucleation, kinking, and branching to be solved by standard PDE solvers without explicit crack tracking.

**How the definition helps.** By the Modica–Mortola inequality (1 − v)²/(4ε) + ε\|∇v\|² ≥ (1 − v)\|∇v\|, transitioning v from 1 to 0 and back across a strip of width ε costs exactly 1 per unit crack area (our own). Replacing the discontinuous jump set with a smooth Sobolev field makes free-discontinuity fracture differentiable (our own).

**Wikipedia:** [Phase-field model](https://en.wikipedia.org/wiki/Phase-field_model), [Mumford–Shah functional](https://en.wikipedia.org/wiki/Mumford%E2%80%93Shah_functional). It says: “The method substitutes boundary conditions at the interface by a partial differential equation for the evolution of an auxiliary field (the phase field) that takes the role of an order parameter.”

**Sources:**

- L. Ambrosio and V. M. Tortorelli, Approximation of functionals depending on jumps by elliptic functionals via Γ-convergence, Comm. Pure Appl. Math. 43 (1990)
- B. Bourdin, G. A. Francfort, and J.-J. Marigo, Numerical experiments in revisited brittle fracture, J. Mech. Phys. Solids 48 (2000)

### Fracture compactness allows drifting pieces

**Remember:** Tracking the divergence set U∞ lets detached pieces drift to infinity while preserving GSBD fracture compactness.

*Makes the theorem clean to state or prove.* Rank \#13371. MSC 74R10 (Brittle fracture). arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The divergence set U∞ of displacements uⱼ on a body U is the set of points where \|uⱼ\| tends to infinity. Convergence in measure to u outside U∞ means: for every ε &gt; 0, the volume outside U∞ where \|uⱼ − u\| &gt; ε tends to zero.

**Problem.** Let uⱼ lie in GSBDᵖ(U), the generalized special functions of bounded deformation, on a bounded open body U with p &gt; 1. If crack areas and pth-power integrals of the symmetric strain stay bounded, a subsequence converges in measure outside its divergence set, which has finite perimeter.

**How the definition helps.** A detached piece can translate farther at each step without changing its strain or crack area, so no bound stops it (our own). Marking such points in U∞ lets the theorem state a finite limit on the rest of the body. The compactness theorem supplies the subsequence and the perimeter bound.

**Paper or page:** [Non-local approximation of free-discontinuity problems in linear elasticity and application to stochastic homogenisation](https://arxiv.org/abs/2212.13759v1). It says: “the set U∞ := {x ∈ U : \|uⱼ\| → +∞} has finite perimeter”

**Sources:** none listed.
