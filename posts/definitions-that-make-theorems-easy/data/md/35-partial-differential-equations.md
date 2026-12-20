### The Fourier transform turns linear constant-coefficient PDEs into algebra

**Remember:** Sending ∂<sub>j</sub> to multiplication by iξ<sub>j</sub> converts constant-coefficient PDEs and convolutions into pointwise algebra.

*Makes the theorem clean to state or prove.* Rank \#3. MSC 35A22 (Transform methods (e.g., integral transforms) applied to PDEs), 42B10. arXiv math.AP, math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Fourier transform û(ξ) = ∫<sub>ℝⁿ</sub> u(x) e<sup>−ix·ξ</sup> dx decomposes a function or tempered distribution into plane-wave frequency components, mapping ∂<sub>j</sub> u to iξ<sub>j</sub> û(ξ).

**Problem.** Applying the Fourier transform diagonalizes every constant-coefficient linear PDE P(∂)u = f into P(iξ)û(ξ) = f̂(ξ) and solves the heat, wave, and Schrödinger Cauchy problems explicitly.

**How the definition helps.** Integration by parts turns differentiation into polynomial multiplication by iξ<sub>j</sub>, collapsing differential operators into algebraic multipliers; inverting back to physical space relies on Plancherel's theorem and Fourier inversion.

**Wikipedia:** [Fourier transform](https://en.wikipedia.org/wiki/Fourier_transform). It says: “In mathematics, the Fourier transform (FT) is an integral transform that takes a function as input and outputs another function that describes the extent to which various frequencies are present in the original function.”

**Sources:**

- Stein &amp; Shakarchi, Fourier Analysis (2003)

### The principal quadratic form keeps equation type invariant under coordinate changes

**Remember:** A 2nd-order PDE is elliptic, parabolic, or hyperbolic as aξ² + bξη + cη² vanishes on 0, 1, or 2 lines.

*Makes the theorem clean to state or prove.* Rank \#260. MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs). arXiv math.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The type of a real linear second-order equation at a point counts the lines through the origin on which its nonzero principal form aξ² + bξη + cη² vanishes. Here a, b, c are the coefficients of uₓₓ, uₓᵧ, uᵧᵧ, and zero, one and two lines mean elliptic, parabolic and hyperbolic.

**Problem.** A smooth coordinate change with smooth inverse preserves the type of a linear second-order equation at every point with nonzero principal form.

**How the definition helps.** The chain rule changes the principal form by an invertible linear substitution, given by the Jacobian of the coordinate change. That substitution maps zero lines bijectively onto zero lines, so the count stays the same.

**Wikipedia:** [Partial differential equation](https://en.wikipedia.org/wiki/Partial_differential_equation). It says: “with the terms of the highest degree (a homogeneous polynomial, here a quadratic form) being most significant for the classification.”

**Sources:** none listed.

### First variations turn action minimization into the Euler–Lagrange PDE

**Remember:** Setting d/dε I(u + εφ) = 0 and integrating by parts turns stationary action into the Euler–Lagrange PDE.

*True by definition.* Rank \#541. MSC 35A15 (Variational methods applied to PDEs), 49K20. arXiv math.AP, math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given an energy functional I(u) = ∫\_Ω L(x, u, ∇u) dx, its first variation along a compactly supported test function φ is δI(u)\[φ\] = d/dε\|<sub>ε=0</sub> I(u + εφ). Stationary points satisfy δI(u)\[φ\] = 0 for all φ.

**Problem.** By the fundamental lemma of the calculus of variations, every C² stationary point of I solves the Euler–Lagrange PDE div(∂L/∂(∇u)) − ∂L/∂u = 0.

**How the definition helps.** One integration by parts transfers ∇ from φ onto ∂L/∂(∇u), so testing against arbitrary φ immediately reads off the PDE pointwise; proving that a minimizer actually exists and is smooth carries the analytic work.

**Wikipedia:** [Euler–Lagrange equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lagrange_equation). It says: “In the calculus of variations and classical mechanics, the Euler–Lagrange equations are a system of second-order ordinary differential equations whose solutions are stationary points of the given action functional.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### The method of images builds Green's functions by reflecting sources across boundaries

**Remember:** Placing signed mirror singularities outside Ω cancels boundary values identically, giving exact Green's functions.

*True by definition.* Rank \#4115. MSC 35A25 (Other special methods applied to PDEs), 35A08, 65N80. arXiv math.AP, math-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a domain with reflection or spherical-inversion symmetry, the method of images superposes the free-space fundamental solution at x ∈ Ω with weighted copies placed at reflected image points outside Ω.

**Problem.** For half-spaces, balls, wedges, and boxes, the method of images writes the exact Dirichlet or Neumann Green's function in closed form without solving any integral equation.

**How the definition helps.** Because the image points lie outside Ω, their fundamental solutions are harmonic inside Ω while canceling the original singularity along ∂Ω by symmetry; the trick breaks down once the boundary lacks a reflection group.

**Wikipedia:** [Method of images](https://en.wikipedia.org/wiki/Method_of_images). It says: “The method of images (or method of mirror images) is a mathematical tool for solving differential equations, in which boundary conditions are satisfied by combining a solution not restricted by the boundary conditions with its possibly weighted mirror image.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Liouville's theorem forces bounded entire harmonic functions to be constant

**Remember:** Comparing mean values on two giant overlapping balls proves every bounded or positive harmonic function on ℝⁿ is constant.

*True by definition.* Rank \#24. MSC 35B53 (Liouville theorems and Phragmén-Lindelöf theorems in context of PDEs), 35B08, 31B05. arXiv math.AP, math.CV. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An entire harmonic function solves Δu = 0 on all of ℝⁿ and therefore equals its average over every Euclidean ball B<sub>R</sub>(x) of arbitrary radius R &gt; 0.

**Problem.** Liouville's theorem proves that every bounded (or bounded-below) harmonic function on ℝⁿ is constant, anchoring blow-up regularity proofs across elliptic PDEs.

**How the definition helps.** As R → ∞, the symmetric difference of B<sub>R</sub>(x) and B<sub>R</sub>(y) has volume O(R<sup>n−1</sup>) while each ball has volume O(Rⁿ), so \|u(x) − u(y)\| ≤ 2M·O(1/R) → 0 in two lines; positive solutions follow similarly via Harnack's inequality.

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “In mathematics, mathematical physics and the theory of stochastic processes, a harmonic function is a twice continuously differentiable function f:U→ℝ, where U is an open subset of ℝn, that satisfies Laplace's equation, that is, ∂2f∂x12+∂2f∂x22+⋯+∂2f∂xn2=0 everywhere on U.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Periodic boundary conditions turn boxes into flat tori diagonalized by Fourier series

**Remember:** Identifying opposite box faces eliminates boundary terms and turns constant-coefficient PDEs into diagonal Fourier modes.

*True by definition.* Rank \#1997. MSC 35B10 (Periodic solutions to PDEs), 35C09. arXiv math.AP. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Periodic boundary conditions on a box \[0, L\]ⁿ identify opposite faces so u and its derivatives match across x<sub>j</sub> = 0 and x<sub>j</sub> = L, equivalently posing the PDE on the compact boundaryless flat torus (ℝ/Lℤ)ⁿ.

**Problem.** On the flat torus, integration by parts generates zero boundary terms and complex exponentials e<sup>2πi k·x/L</sup> form a complete orthonormal eigenbasis for every constant-coefficient PDE.

**How the definition helps.** Quotienting ℝⁿ by a lattice removes boundary-layer complications while keeping the domain compact so Sobolev spaces embed compactly; studying genuine physical boundaries then reintroduces boundary trace operators.

**Wikipedia:** [Periodic boundary conditions](https://en.wikipedia.org/wiki/Periodic_boundary_conditions). It says: “Periodic boundary conditions (PBCs) are a set of boundary conditions that are often chosen for approximating a large (infinite) system by using a small part called a unit cell.”

**Sources:**

- Taylor, Partial Differential Equations I (2011)

### Separated product solutions split linear PDEs into ODE eigenvalue problems

**Remember:** Setting u(x, t) = X(x)T(t) forces both sides of a linear PDE to equal one eigenvalue constant.

*True by definition.* Rank \#664. MSC 35C05 (Solutions to PDEs in closed form), 35P10. arXiv math.AP. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A separated solution of a linear PDE has the product form u(x, t) = X(x)T(t), allowing the variables to be placed on opposite sides of the equation so each side must equal a single separation constant λ.

**Problem.** On an interval or rectangle, linear combinations of separated eigenfunctions solve the heat, wave, and Laplace boundary value problems for general square-integrable data.

**How the definition helps.** Because a function of x alone can equal a function of t alone only if both are constant, the PDE splits immediately into two independent ODEs. Superposition and completeness of the spatial eigenfunctions then assemble the full solution from these simple modes.

**Wikipedia:** [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables). It says: “In mathematics, separation of variables (also known as the Fourier method) is any of several methods for solving ordinary and partial differential equations, in which algebra allows one to rewrite an equation so that each of two variables occurs on a different side of the equation.”

**Sources:**

- W. A. Strauss, Partial Differential Equations: An Introduction, 2nd ed. (2008)

### Fourier series diagonalize the Laplacian into decoupled trigonometric PDE modes

**Remember:** Expanding u in orthogonal sines and cosines turns ∂<sub>x</sub>² into −n², solving box heat and wave PDEs mode by mode.

*Makes the theorem clean to state or prove.* Rank \#5. MSC 35C09 (Trigonometric solutions to PDEs), 35C10, 42A16. arXiv math.AP, math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Fourier series represents a periodic or boundary-constrained function on \[0, L\] as an orthogonal sum ∑ (a<sub>n</sub> cos(nπx/L) + b<sub>n</sub> sin(nπx/L)) whose coefficients are inner products against the trigonometric basis.

**Problem.** Expanding initial and boundary data in Fourier sine or cosine series solves the heat, wave, and Laplace equations on intervals and rectangles explicitly and proves instantaneous smoothing for heat.

**How the definition helps.** Because sines and cosines are orthogonal eigenfunctions of d²/dx² with eigenvalues −(nπ/L)², each Fourier mode evolves independently by a 1D ODE; proving convergence and termwise differentiation relies on Parseval's identity and coefficient decay.

**Wikipedia:** [Fourier series](https://en.wikipedia.org/wiki/Fourier_series). It says: “A Fourier series () is a series expansion of a periodic function into a sum of trigonometric functions. By expressing a function as a sum of sines and cosines, many problems involving the function become easier to analyze because trigonometric functions are well understood.”

**Sources:**

- Fourier, Théorie analytique de la chaleur (1822)

### Traveling-wave coordinates collapse translation-invariant PDEs into profile ODEs

**Remember:** Substituting u(x, t) = U(x − ct) collapses a PDE into an ODE whose heteroclinic orbits are exact traveling fronts.

*True by definition.* Rank \#1641. MSC 35C07 (Traveling wave solutions), 35K57. arXiv math.AP, math.DS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A traveling-wave ansatz seeks solutions of the form u(x, t) = U(ξ) with moving-frame coordinate ξ = x − ct and constant wave speed c, converting ∂<sub>t</sub> to −c d/dξ and ∂<sub>x</sub> to d/dξ.

**Problem.** For Fisher–KPP, Nagumo, and KdV equations, the traveling-wave ansatz reduces front and pulse existence to finding heteroclinic or homoclinic trajectories in a low-dimensional ODE phase plane.

**How the definition helps.** Quotienting out space–time translation invariance eliminates one independent variable identically, turning a nonlinear PDE into a phase-portrait shooting problem in the speed parameter c.

**Wikipedia:** [Reaction–diffusion system](https://en.wikipedia.org/wiki/Reaction%E2%80%93diffusion_system). It says: “Reaction–diffusion systems are mathematical models that correspond to several physical phenomena. The most common is the change in space and time of the concentration of one or more chemical substances: local chemical reactions in which the substances are transformed into each other, and diffusion which causes the substances to spread out over a surface in space.”

**Sources:**

- Fife, Mathematical Aspects of Reacting and Diffusing Systems (1979)

### The dispersion relation reads off wave phase and group velocities algebraically

**Remember:** Plugging e<sup>i(k·x − ωt)</sup> into a linear PDE gives ω(k), reading off phase speed ω/\|k\| and packet energy speed ∇ω.

*True by definition.* Rank \#348. MSC 35C07 (Traveling wave solutions), 35C09, 74Q10. arXiv math.AP, math-ph. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear constant-coefficient wave PDE, the dispersion relation ω = ω(k) is the algebraic equation satisfied by plane-wave modes exp(i(k·x − ωt)), distinguishing dispersive media (∇²ω ≠ 0) from nondispersive ones.

**Problem.** The dispersion relation immediately determines whether wave packets spread and decay in time and proves that localized energy travels at the group velocity v<sub>g</sub> = ∇<sub>k</sub> ω(k).

**How the definition helps.** Replacing derivatives by ik and −iω converts a linear wave PDE into an explicit function ω(k), so stationary-phase analysis immediately locates moving wave packets along x = t∇<sub>k</sub> ω(k).

**Wikipedia:** [Dispersion relation](https://en.wikipedia.org/wiki/Dispersion_relation). It says: “A dispersion relation relates the wavelength or wavenumber of a wave to its frequency. Given the dispersion relation, one can calculate the frequency-dependent phase velocity and group velocity of each sinusoidal component of a wave in the medium, as a function of frequency.”

**Sources:**

- Whitham, Linear and Nonlinear Waves (1974)

### Plane-wave modes reduce constant-coefficient linear PDEs to polynomial symbols

**Remember:** Constant-phase plane waves e<sup>i(k·x − ωt)</sup> are simultaneous eigenfunctions of every constant-coefficient derivative.

*True by definition.* Rank \#433. MSC 35C09 (Trigonometric solutions to PDEs), 35C05. arXiv math.AP, math-ph. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A plane wave is a solution constant along hyperplanes perpendicular to a direction k, specifically the harmonic mode u(x, t) = A exp(i(k · x − ωt)) or general profile G(x · n − ct).

**Problem.** Superposing plane waves builds the general solution of linear constant-coefficient wave, Helmholtz, and Maxwell equations, and decomposes arbitrary incoming fields into elementary rays.

**How the definition helps.** Because every partial derivative acts on exp(i(k·x − ωt)) by scalar multiplication, checking a PDE reduces to evaluating its characteristic polynomial; synthesizing general solutions shifts the work to Fourier inversion.

**Wikipedia:** [Plane wave](https://en.wikipedia.org/wiki/Plane_wave). It says: “In physics, a plane wave is a special case of a wave or field: a physical quantity whose value, at any given moment, is constant through any plane that is perpendicular to a fixed direction in space.”

**Sources:**

- John, Plane Waves and Spherical Means Applied to Partial Differential Equations (1955)

### Power-series ansätze turn analytic differential equations into recurrences

**Remember:** Substituting ∑ a\_α x<sup>α</sup> turns analytic PDEs into recursive coefficient formulas solved term by term from Cauchy data.

*True by definition.* Rank \#4116. MSC 35C10 (Series solutions to PDEs), 35A10. arXiv math.AP, math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The power-series method posits a formal Taylor expansion u(x) = ∑\_α a\_α x<sup>α</sup> around a noncharacteristic point and equates like monomial powers after substituting into the differential equation.

**Problem.** For real-analytic coefficients and noncharacteristic initial data, the recurrence determines every coefficient a\_α uniquely and converges on a neighborhood (Cauchy–Kovalevskaya).

**How the definition helps.** Differentiation acts simply as index shifting on formal power series, turning an analytic PDE into an explicit algebraic recursion; proving a positive radius of convergence shifts the work to the method of majorants.

**Wikipedia:** [Power series solution of differential equations](https://en.wikipedia.org/wiki/Power_series_solution_of_differential_equations). It says: “In mathematics, the power series method is used to seek a power series solution to certain differential equations. In general, such a solution assumes a power series with unknown coefficients, then substitutes that solution into the differential equation to find a recurrence relation for the coefficients.”

**Sources:**

- Folland, Introduction to Partial Differential Equations (1995)

### Standing waves pair counter-propagating modes to isolate discrete boundary harmonics

**Remember:** Superposing identical opposite traveling waves produces fixed nodal lines that satisfy zero boundary conditions directly.

*True by definition.* Rank \#1249. MSC 35C09 (Trigonometric solutions to PDEs), 35L05. arXiv math.AP, math-ph. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A standing wave is a time-harmonic separable trigonometric solution u(x, t) = cos(ωt − φ) v(x) formed by superposing equal-amplitude waves moving in opposite directions, leaving fixed spatial nodes where v(x) = 0.

**Problem.** Requiring nodes to match fixed endpoints quantizes the allowed frequencies ω<sub>n</sub> = nπc/L and constructs the complete orthogonal modal basis of a vibrating string or cavity.

**How the definition helps.** Adding exp(i(kx − ωt)) and −exp(i(−kx − ωt)) factors space from time via sin(kx)sin(ωt), turning boundary reflection into a discrete quantization condition on k.

**Wikipedia:** [Standing wave](https://en.wikipedia.org/wiki/Standing_wave). It says: “In physics, a standing wave, also known as a stationary wave, is a wave that oscillates in time but whose peak amplitude profile does not move in space.”

**Sources:**

- Strauss, Partial Differential Equations: An Introduction (2008)

### The mean value property makes harmonic functions smooth with no interior peaks

**Remember:** Equaling its average on every centered sphere makes a continuous harmonic function smooth and peak-free inside.

*True by definition.* Rank \#67. MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A continuous function on a domain has the mean value property if its value at each point equals its average over each small sphere centered there. Here small means that the closed ball inside the sphere lies in the domain.

**Problem.** A continuous function with the mean value property has derivatives of every order.

**How the definition helps.** A smooth radial weighted average mixes sphere averages, so the mean value property makes it return the function itself. So convolving with a smooth radial weight of total mass one returns the function, which is then as smooth as that convolution. Every derivative falls on the smooth weight, not on the function.

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “In other words, we can take the weighted average of u about a point and recover u(x).”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Dirichlet energy turns Laplace's boundary problem into convex minimization

**Remember:** Minimizing Dirichlet energy ½∫\|∇u\|² with fixed boundary values makes Δu = 0 its Euler–Lagrange equation.

*True by definition.* Rank \#743. MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation), 35J25, 49J10. arXiv math.AP. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Dirichlet energy of a function u on a domain is half the integral of \|∇u\|².

**Problem.** On a smooth bounded domain, a smooth function minimizes Dirichlet energy among smooth functions with the same boundary values exactly when it is harmonic.

**How the definition helps.** For a competitor u + h, with h zero on the boundary, the energy changes by ∫∇u·∇h plus half of ∫\|∇h\|². Integration by parts turns ∫∇u·∇h into −∫hΔu, because h vanishes on the boundary. So if Δu = 0 the change is ∫\|∇h\|²/2 ≥ 0. If u minimizes, the first-order term must vanish for every h, which forces Δu = 0.

**Wikipedia:** [Dirichlet's principle](https://en.wikipedia.org/wiki/Dirichlet%27s_principle). It says: “then u can be obtained as the minimizer of the Dirichlet energy”

**Sources:** none listed.

### The divergence-form continuity equation guarantees exact local mass conservation

**Remember:** Writing transport in divergence form ∂<sub>t</sub> ρ + div(ρv) = 0 lets Gauss's theorem turn volume changes into boundary flux.

*True by definition.* Rank \#486. MSC 35Q49 (Transport equations), 35F05. arXiv math.AP, physics.class-ph. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** The continuity equation for a scalar density ρ transported by a velocity field v is ∂<sub>t</sub> ρ + div(ρv) = 0 (with flux j = ρv), expressing that local density change balances net inward flux.

**Problem.** For any smooth region Ω, d/dt ∫\_Ω ρ dx = −∫<sub>∂Ω</sub> ρv·n dS, so on a closed manifold or under zero-flux boundary conditions total mass ∫ ρ dx is conserved identically.

**How the definition helps.** Putting the spatial derivative outside the product ρv lets the divergence theorem convert the entire volume integral of ∂<sub>t</sub> ρ into a pure boundary integral, eliminating interior cancellation calculations. The hard work moves to rough velocity fields where DiPerna–Lions renormalized theory is needed for uniqueness.

**Wikipedia:** [Continuity equation](https://en.wikipedia.org/wiki/Continuity_equation). It says: “A continuity equation or transport equation is an equation that describes the transport of some quantity. Continuity equations are a stronger, local form of conservation laws.”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### Hadamard well-posedness separates stable PDEs from ill-posed ones

**Remember:** A PDE is well-posed if a solution exists, is unique, and varies continuously with the data.

*Rules out counterexamples.* Rank \#1122. MSC 35R25 (Ill-posed problems for PDEs), 35A01, 35A02. arXiv math.AP, math.NA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A PDE problem is well-posed in Hadamard's sense when a solution exists for admissible data, is unique, and depends continuously on the initial or boundary data.

**Problem.** The forward heat equation and the Laplace Dirichlet problem are well-posed, whereas the backward heat equation and the Laplace Cauchy problem are ill-posed.

**How the definition helps.** Requiring continuous dependence immediately flags instability: tiny high-frequency perturbations exp(in x) in Laplace Cauchy data grow like cosh(ny) and destroy predictability. This separates physically meaningful boundary problems from inverse problems that need regularization.

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “In mathematics, the solution to a well-posed problem satisfies the following properties: It exists; It is unique; Its behavior changes continuously with the auxiliary conditions, such as initial or boundary values. These criteria were first introduced by Jacques Hadamard in 1902.”

**Sources:**

- J. Hadamard, Lectures on Cauchy's Problem in Linear Partial Differential Equations (1923)
- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### The Poincaré inequality makes Dirichlet gradient norms coercive on bounded domains

**Remember:** Bounding ‖u‖<sub>L<sup>p</sup></sub> ≤ C‖∇u‖<sub>L<sup>p</sup></sub> for zero-boundary or zero-mean functions makes ∫\|∇u\|² a full coercive norm.

*Makes the theorem clean to state or prove.* Rank \#767. MSC 35A23 (Inequalities applied to PDEs involving derivatives, differential and integral operators, or integrals), 46E35, 65N12. arXiv math.AP, math.FA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a bounded domain Ω, the Poincaré inequality bounds ‖u − u\_Ω‖<sub>L<sup>p</sup>(Ω)</sub> ≤ C‖∇u‖<sub>L<sup>p</sup>(Ω)</sub>, and for u ∈ W₀<sup>1,p</sup>(Ω) bounds ‖u‖<sub>L<sup>p</sup>(Ω)</sub> ≤ C‖∇u‖<sub>L<sup>p</sup>(Ω)</sub> with a constant depending only on Ω and p.

**Problem.** The Poincaré inequality makes the Dirichlet bilinear form ∫∇u·∇v strictly coercive on H₀¹(Ω), giving existence, uniqueness, and exponential heat decay on every bounded domain.

**How the definition helps.** Eliminating constant functions—by zero boundary values or zero mean—lets the gradient control the function itself so Lax–Milgram applies immediately; proving the sharp constant C connects to the first Laplacian eigenvalue.

**Wikipedia:** [Poincaré inequality](https://en.wikipedia.org/wiki/Poincar%C3%A9_inequality). It says: “The inequality allows one to obtain bounds on a function using bounds on its derivatives and the geometry of its domain of definition. Such bounds are of great importance in the modern, direct methods of the calculus of variations.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Banach contractions solve semilinear evolution PDEs locally and uniquely

**Remember:** Making the Duhamel map a strict contraction on a short time interval \[0, T\] yields unique local PDE solutions.

*True by definition.* Rank \#1864. MSC 35A16 (Topological and monotonicity methods applied to PDEs), 35A01. arXiv math.AP, math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A self-map Φ on a complete metric space (X, d) is a contraction when d(Φ(u), Φ(v)) ≤ q d(u, v) for some constant q &lt; 1. For u<sub>t</sub> = Lu + N(u), Φ(u)(t) = e<sup>tL</sup>u₀ + ∫₀ᵗ e<sup>(t−s)L</sup>N(u(s)) ds.

**Problem.** By the Banach fixed-point theorem, choosing T small enough that Φ contracts a closed ball around e<sup>tL</sup>u₀ guarantees a unique local mild solution depending continuously on u₀.

**How the definition helps.** Iterating Φ produces a Cauchy sequence whose geometric tail sum converges in any complete space, giving existence, uniqueness, and stability simultaneously; proving nonlinear estimates for N in the chosen function space is where the work goes.

**Wikipedia:** [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem). It says: “In mathematics, the Banach fixed-point theorem (also known as the contraction mapping theorem or contractive mapping theorem or Banach–Caccioppoli theorem) is an important tool in the theory of metric spaces; it guarantees the existence and uniqueness of fixed points of certain self-maps of metric spaces and provides a constructive method to find those fixed points.”

**Sources:**

- Tao, Nonlinear Dispersive Equations (2006)

### Lie point symmetries systematically reduce PDEs via invariant coordinates

**Remember:** Requiring a vector field's jet prolongation to stay tangent to a PDE locus computes all symmetry reductions linearly.

*Makes the theorem clean to state or prove.* Rank \#5371. MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs), 35B06. arXiv math.AP, math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie point symmetry of a PDE is a one-parameter group of coordinate transformations of (x, u) preserving the solution set, characterized infinitesimally by a vector field whose jet prolongation annihilates the PDE on its locus.

**Problem.** Computing the linear determining equations for Lie point symmetries automatically finds all traveling-wave, similarity, and group-invariant reductions of a nonlinear PDE.

**How the definition helps.** Linearizing group invariance into an overdetermined linear system for the infinitesimal generator turns guessing ansätze into systematic algebra; solving the reduced quotient equation still carries the nonlinear analysis.

**Wikipedia:** [Lie point symmetry](https://en.wikipedia.org/wiki/Lie_point_symmetry). It says: “Towards the end of the nineteenth century, Sophus Lie introduced the notion of Lie group in order to study the solutions of ordinary differential equations (ODEs).”

**Sources:**

- Olver, Applications of Lie Groups to Differential Equations (1993)

### Hadamard's method of descent derives lower-dimensional fundamental solutions

**Remember:** Viewing a 2D PDE as a 3D equation constant in x₃ integrates the 3D fundamental solution into Poisson's 2D formula.

*Makes the theorem clean to state or prove.* Rank \#8766. MSC 35A08 (Fundamental solutions to PDEs), 35L05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Hadamard's method of descent regards a PDE in n variables as a special case of an (n + 1)-variable PDE whose data are independent of the extra coordinate x<sub>n+1</sub>.

**Problem.** Integrating Kirchhoff's 3D wave formula over the dummy variable x₃ immediately produces Poisson's exact 2D wave solution and explains why 2D waves leave a lingering wake.

**How the definition helps.** Lifting to one higher dimension lets you reuse a sharper fundamental solution—like the delta-supported 3D light cone—and project back by a single integration; checking integrability along the suppressed coordinate carries the remaining work.

**Wikipedia:** [Hadamard's method of descent](https://en.wikipedia.org/wiki/Hadamard%27s_method_of_descent). It says: “In mathematics, the method of descent is the term coined by the French mathematician Jacques Hadamard as a method for solving a partial differential equation in several real or complex variables, by regarding it as the specialisation of an equation in more variables, constant in the extra parameters.”

**Sources:**

- Hadamard, Lectures on Cauchy's Problem in Linear Partial Differential Equations (1923)

### Harnack's inequality bounds max u by C min u for positive elliptic solutions

**Remember:** Positivity forces sup<sub>K</sub> u ≤ C inf<sub>K</sub> u on compact K, turning one-sided bounds into Liouville and compactness theorems.

*Makes the theorem clean to state or prove.* Rank \#561. MSC 35B09 (Positive solutions to PDEs), 35B45, 35J15. arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Harnack's inequality states that for every connected compact subset K ⊂ Ω there is a constant C(K, Ω, L) such that sup<sub>K</sub> u ≤ C inf<sub>K</sub> u for every nonnegative solution u of an elliptic PDE Lu = 0 on Ω.

**Problem.** Harnack's inequality immediately yields Harnack's convergence theorem for monotone sequences of harmonic functions, Liouville's theorem on ℝⁿ, and interior Hölder oscillation decay.

**How the definition helps.** For harmonic functions, overlapping ball averages compare u(x) and u(y) directly through the ratio of ball volumes; extending the same bound to rough measurable coefficients requires De Giorgi–Nash–Moser iteration.

**Wikipedia:** [Harnack's inequality](https://en.wikipedia.org/wiki/Harnack%27s_inequality). It says: “In mathematics, Harnack's inequality is an inequality relating the values of a positive harmonic function at two points, introduced by A. Harnack (1887). Harnack's inequality is used to prove Harnack's theorem about the convergence of sequences of harmonic functions.”

**Sources:**

- Gilbarg &amp; Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Hopf's boundary lemma forces a strict outward derivative at boundary maxima

**Remember:** An interior tangent ball hosts an explicit exponential barrier that proves ∂u/∂ν &gt; 0 at any strict boundary maximum.

*True by definition.* Rank \#2949. MSC 35B50 (Maximum principles in context of PDEs), 35J15, 31B35. arXiv math.AP. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A boundary point x₀ ∈ ∂Ω satisfies the interior sphere condition if there is an open ball B ⊂ Ω whose boundary touches ∂Ω at x₀. Hopf's barrier is v(x) = e<sup>−α\|x − x<sub>c</sub>\|²</sup> − e<sup>−αR²</sup> on an annulus inside B.

**Problem.** Hopf's lemma proves that if a nonconstant elliptic subsolution Lu ≥ 0 achieves a strict maximum at x₀ ∈ ∂Ω, then its outward normal derivative satisfies ∂u/∂ν(x₀) &gt; 0, implying both the strong maximum principle and Neumann uniqueness.

**How the definition helps.** For large α, the explicit radial barrier v satisfies Lv &gt; 0 on the annulus and vanishes on ∂B, so adding εv to u forces a positive normal slope at x₀ by the weak maximum principle alone.

**Wikipedia:** [Hopf lemma](https://en.wikipedia.org/wiki/Hopf_lemma). It says: “In mathematics, the Hopf lemma, named after Eberhard Hopf, states that if a continuous real-valued function in a domain in Euclidean space with sufficiently smooth boundary is harmonic in the interior and the value of the function at a point on the boundary is greater than the values at nearby points inside the domain, then the directional derivative of the function in the direction of the outward pointing normal is strictly positive.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Schwarz reflection prolongs harmonic and elliptic solutions across flat boundaries

**Remember:** Odd reflection across a zero-Dirichlet plane preserves the mean-value property, extending harmonic solutions smoothly.

*True by definition.* Rank \#3511. MSC 35B60 (Continuation and prolongation of solutions to PDEs), 31B05. arXiv math.AP, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a harmonic function u on the upper half-ball B<sub>R</sub>⁺ vanishing continuously on the flat boundary {x<sub>n</sub> = 0}, its odd Schwarz reflection sets u(x′, −x<sub>n</sub>) = −u(x′, x<sub>n</sub>) (or even reflection for zero Neumann data).

**Problem.** The extended function is harmonic across the entire ball B<sub>R</sub>, proving boundary regularity of harmonic and wave solutions near flat boundaries directly from interior regularity.

**How the definition helps.** Odd symmetry makes averages over balls centered on {x<sub>n</sub> = 0} vanish identically to match u = 0 there, so the mean-value characterization turns boundary extension into an immediate interior problem.

**Wikipedia:** [Schwarz reflection principle](https://en.wikipedia.org/wiki/Schwarz_reflection_principle). It says: “In mathematics, the Schwarz reflection principle is a way to extend the domain of definition of a complex analytic function, i.e., it is a form of analytic continuation.”

**Sources:**

- Axler, Bourdon &amp; Ramey, Harmonic Function Theory (2001)

### The Kelvin transform preserves harmonicity under spherical inversion

**Remember:** Weighting spherical inversion u(x/\|x\|²) by \|x\|<sup>2−n</sup> keeps Δu\* = 0, turning exterior problems into bounded ones.

*True by definition.* Rank \#4572. MSC 35B07 (Axially symmetric solutions to PDEs), 31B05, 35J05. arXiv math.AP, math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a function u on Ω ⊂ ℝⁿ \\ {0}, its Kelvin transform across the unit sphere is K\[u\](x) = \|x\|<sup>2−n</sup> u(x/\|x\|²). It is an involution preserving axial symmetry and mapping infinity to the origin.

**Problem.** Because Δ(K\[u\])(x) = \|x\|<sup>−n−2</sup>(Δu)(x/\|x\|²), Kelvin inversion maps harmonic functions to harmonic functions and reduces exterior Dirichlet problems and decay at infinity to interior local regularity at 0.

**How the definition helps.** Attaching the exact conformal weight \|x\|<sup>2−n</sup> cancels the extra radial derivatives generated by inversion, making Δ covariant; this instantly defines harmonicity at infinity and lets moving planes work on ℝⁿ.

**Wikipedia:** [Kelvin transform](https://en.wikipedia.org/wiki/Kelvin_transform). It says: “The Kelvin transform is a device used in classical potential theory to extend the concept of a harmonic function, by allowing the definition of a function which is 'harmonic at infinity'.”

**Sources:**

- Axler, Bourdon &amp; Ramey, Harmonic Function Theory (2001)

### Boundary-layer stretching restores the dropped highest derivative near walls

**Remember:** Rescaling normal distance as Y = y/ε<sup>α</sup> brings viscosity back to leading order so the no-slip boundary condition fits.

*Makes the theorem clean to state or prove.* Rank \#562. MSC 35B25 (Singular perturbations in context of PDEs), 76D10. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A boundary layer is a thin region of thickness O(ε<sup>α</sup>) adjacent to ∂Ω where rapid normal variation makes the stretched coordinate Y = dist(x, ∂Ω)/ε<sup>α</sup> balance the highest-order diffusive term against lower-order transport.

**Problem.** Prandtl's boundary-layer scaling reduces high-Reynolds-number Navier–Stokes near a wall to the parabolic Prandtl equations, reconciling inviscid outer Euler flow with the viscous no-slip wall condition.

**How the definition helps.** Choosing the distinguished scaling exponent α so two leading terms balance restores the lost boundary condition inside the stretched layer; proving rigorously that the true viscous flow stays close to outer Euler plus Prandtl layer remains deep and delicate.

**Wikipedia:** [Boundary layer](https://en.wikipedia.org/wiki/Boundary_layer). It says: “In physics and fluid mechanics, a boundary layer is the thin layer of fluid in the immediate vicinity of a bounding surface formed by the fluid flowing along the surface. The fluid's interaction with the wall induces a no-slip boundary condition (zero velocity at the wall).”

**Sources:**

- Schlichting &amp; Gersten, Boundary-Layer Theory (2017)

### Duhamel's principle builds forced linear waves by integrating free impulses

**Remember:** Integrating free solutions launched at each time s with velocity f(s) solves any forced linear wave equation.

*True by definition.* Rank \#2695. MSC 35C15 (Integral representations of solutions to PDEs), 35L05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Duhamel’s principle builds the response to a time-dependent force from free waves. For each earlier time s, start a free wave at time s with zero displacement and velocity equal to the force at time s. The Duhamel integral is the integral of these waves over s from zero to t.

**Problem.** For smooth forcing on the line and zero initial displacement and velocity, the Duhamel integral solves the forced wave equation.

**How the definition helps.** The first time derivative has no endpoint term, because the newest wave has zero displacement. The second time derivative picks up the newest wave’s initial velocity, which is the force. Differentiating under the integral uses the free wave formula and smooth forcing.

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “That contribution comes from changing the velocity of the string by f(x, T) dT.”

**Sources:** none listed.

### The Poisson kernel represents harmonic Dirichlet solutions as boundary integrals

**Remember:** Convolving boundary data g with the normal derivative P(x, y) = −∂G/∂ν solves Laplace's Dirichlet problem explicitly.

*True by definition.* Rank \#211. MSC 35C15 (Integral representations of solutions to PDEs), 35J05, 31B10. arXiv math.AP, math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Poisson kernel of a ball B<sub>R</sub> or half-space ℝ₊ⁿ is the inward normal derivative of its Dirichlet Green's function—explicitly P(x, y) = (R² − \|x\|²)/(R ω<sub>n</sub> \|x − y\|ⁿ) on the ball—which is positive, harmonic in x, and integrates to 1 over ∂B<sub>R</sub>.

**Problem.** For every continuous (or L<sup>p</sup>) boundary datum g on ∂B<sub>R</sub>, the Poisson integral u(x) = ∫<sub>∂B<sub>R</sub></sub> P(x, y) g(y) dS(y) is the unique harmonic function attaining g on ∂B<sub>R</sub>, yielding real-analyticity and Harnack's inequality immediately.

**How the definition helps.** Because P(x, y) is an explicit approximate identity as x → ∂B<sub>R</sub> while remaining smooth and harmonic inside B<sub>R</sub>, existence, smoothness, and Harnack bounds drop straight out of differentiating and bounding the kernel formula.

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “In mathematics, and specifically in potential theory, the Poisson kernel is an integral kernel, used for solving the two-dimensional Laplace equation, given Dirichlet boundary conditions on the unit disk. The kernel can be understood as the derivative of the Green's function for the Laplace equation.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### The Rankine–Hugoniot jump law fixes shock wave speeds algebraically

**Remember:** Integrating a weak conservation law across a moving jump pins shock speed algebraically to s = \[f(u)\] / \[u\].

*True by definition.* Rank \#2056. MSC 35C07 (Traveling wave solutions), 35L67, 35D30. arXiv math.AP, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a piecewise smooth solution of a conservation law ∂<sub>t</sub> u + ∂<sub>x</sub> f(u) = 0 jumping from u<sub>L</sub> to u<sub>R</sub> along a curve x = γ(t) of speed s = γ′(t), the Rankine–Hugoniot condition is s(u<sub>R</sub> − u<sub>L</sub>) = f(u<sub>R</sub>) − f(u<sub>L</sub>).

**Problem.** A piecewise smooth function with a jump discontinuity is a weak solution of ∂<sub>t</sub> u + ∂<sub>x</sub> f(u) = 0 if and only if it solves the PDE classically away from the shock and obeys Rankine–Hugoniot along every jump.

**How the definition helps.** Integrating the weak distributional formulation by parts across the shock curve leaves a single line integral proportional to s\[u\] − \[f(u)\] = 0, turning shock speed into a one-line quotient; picking physical shocks still needs an entropy condition.

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “The Rankine–Hugoniot conditions, also referred to as Rankine–Hugoniot jump conditions or Rankine–Hugoniot relations, describe the relationship between the states on both sides of a shock wave or a combustion wave (deflagration or detonation) in a one-dimensional flow in fluids or a one-dimensional deformation in solids.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Solitons balance nonlinear steepening against dispersion to survive collisions intact

**Remember:** Exact cancellation between nonlinear steepening and dispersive spreading yields localized waves surviving collisions.

*True by definition.* Rank \#1287. MSC 35C08 (Soliton solutions), 35Q51, 37K40. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A soliton is a localized, finite-energy traveling-wave solution of a nonlinear dispersive PDE (such as KdV's sech² profile) that maintains its shape at constant speed and emerges from interactions with other solitons unchanged except for a phase shift.

**Problem.** In completely integrable PDEs like KdV, sine-Gordon, and 1D cubic NLS, generic decaying initial data resolve asymptotically into a finite train of non-interacting solitons plus a decaying dispersive tail.

**How the definition helps.** Exact balance of dispersion and nonlinearity turns the traveling-wave equation into a conservative Newtonian oscillator with a homoclinic orbit; proving elastic multi-soliton collisions requires inverse scattering or Hirota bilinear identities.

**Wikipedia:** [Soliton](https://en.wikipedia.org/wiki/Soliton). It says: “In mathematics and physics, a soliton is a nonlinear, self-reinforcing, localized wave packet that is strongly stable, in that it preserves its shape while propagating freely, at constant velocity, and recovers it even after collisions with other such localized wave packets.”

**Sources:**

- Drazin &amp; Johnson, Solitons: An Introduction (1989)

### Spherical harmonics separate angular dependence in 3D rotationally symmetric PDEs

**Remember:** Restrictions of homogeneous harmonic polynomials to S² diagonalize the spherical Laplacian into SO(3) eigenspaces.

*Makes the theorem clean to state or prove.* Rank \#139. MSC 35C10 (Series solutions to PDEs), 35C11, 33C55. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spherical harmonics Y<sub>l</sub><sup>m</sup>(θ, φ) are the eigenfunctions of the Laplace–Beltrami operator Δ<sub>S²</sub> on the unit sphere with eigenvalues −l(l + 1), forming a complete orthonormal basis of L²(S²).

**Problem.** Expanding u(r, ω) = ∑ u<sub>lm</sub>(r) Y<sub>l</sub><sup>m</sup>(ω) decouples 3D Laplace, Helmholtz, and central-potential Schrödinger equations into independent 1D radial ODEs labeled by angular momentum l.

**How the definition helps.** Because SO(3) commutes with Δ, decomposing L²(S²) into irreducible spherical-harmonic eigenspaces eliminates all angular derivatives algebraically; radial existence and decay then reduce to single-variable ODEs.

**Wikipedia:** [Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics). It says: “In mathematics and physical science, spherical harmonics are special functions defined on the surface of a sphere. They are often employed in solving partial differential equations in many scientific fields.”

**Sources:**

- Stein &amp; Weiss, Introduction to Fourier Analysis on Euclidean Spaces (1971)

### The WKB ansatz splits high-frequency waves into eikonal rays and transport amplitudes

**Remember:** Factoring out a fast phase e<sup>iS(x)/ε</sup> splits a high-frequency wave PDE into a ray eikonal PDE and amplitude transport.

*Makes the theorem clean to state or prove.* Rank \#1537. MSC 35C20 (Asymptotic expansions of solutions to PDEs), 35F21, 81Q20. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The WKB (geometrical optics) ansatz seeks high-frequency solutions of the form u(x, ε) = e<sup>iS(x)/ε</sup>(a₀(x) + εa₁(x) + …), separating the rapidly oscillating phase S(x)/ε from slowly varying amplitudes a<sub>k</sub>(x).

**Problem.** Equating powers of ε produces the first-order nonlinear eikonal equation \|∇S\|² = n(x)² for wave rays at O(ε⁻²) and a linear transport equation along rays for the leading amplitude a₀ at O(ε⁻¹).

**How the definition helps.** Pulling out the exponential phase factor turns second-order variable-coefficient wave and Schrödinger equations into geometric ray trajectories plus linear ODEs along each ray; crossing caustics where rays focus requires Maslov Airy matching.

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “In mathematical physics, the WKB approximation or WKB method is a technique for finding approximate solutions to linear differential equations with spatially varying coefficients.”

**Sources:**

- Lax, Asymptotic solutions of oscillatory initial value problems, Duke Math. J. (1957)

### Self-similar solutions collapse scale-invariant PDEs into a single ODE

**Remember:** A scale-invariant ansatz u(x, t) = t<sup>(−α)</sup> f(x/t<sup>β</sup>) collapses diffusion and nonlinear PDEs to one ODE in f.

*True by definition.* Rank \#2950. MSC 35C06 (Self-similar solutions to PDEs), 35K05, 35B06. arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A self-similar solution is invariant under a continuous rescaling of space, time, and amplitude, taking the form u(x, t) = t<sup>(−α)</sup> f(x / t<sup>β</sup>) for a profile function f of the similarity variable y = x / t<sup>β</sup>.

**Problem.** For scale-invariant PDEs such as the heat equation and porous medium equation, substituting the self-similar ansatz yields exact fundamental profiles (Gaussian kernel, Barenblatt profile) by solving an ODE.

**How the definition helps.** Exploiting the scaling symmetry eliminates one independent variable completely, collapsing the PDE into an ODE for f(y). These exact self-similar profiles then serve as universal attractors describing long-time asymptotics and blow-up.

**Wikipedia:** [Self-similar solution](https://en.wikipedia.org/wiki/Self-similar_solution). It says: “In the study of partial differential equations, particularly in fluid dynamics, a self-similar solution is a form of solution which is similar to itself if the independent and dependent variables are appropriately scaled.”

**Sources:**

- G. I. Barenblatt, Scaling, Self-Similarity, and Intermediate Asymptotics (1996)
- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### Harmonic polynomials split every polynomial into harmonic parts plus \|x\|² terms

**Remember:** The graded space H<sub>m</sub> of degree-m harmonic polynomials splits P<sub>m</sub> = H<sub>m</sub> ⊕ \|x\|² P<sub>m−2</sub>, spanning all L²(S<sup>n−1</sup>).

*Makes the theorem clean to state or prove.* Rank \#4573. MSC 35C11 (Polynomial solutions to PDEs), 31B05. arXiv math.AP, math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A harmonic polynomial on ℝⁿ is a polynomial p(x) satisfying Δp = 0. Because Δ maps homogeneous degree-m polynomials P<sub>m</sub> into P<sub>m−2</sub>, harmonic polynomials form a graded subspace H = ⨁ H<sub>m</sub>.

**Problem.** Every homogeneous polynomial decomposes uniquely as p(x) = h<sub>m</sub>(x) + \|x\|² h<sub>m−2</sub>(x) + … with harmonic h<sub>j</sub>, proving Stone–Weierstrass density of spherical harmonics in C(S<sup>n−1</sup>) and explicit polynomial Dirichlet solutions on balls.

**How the definition helps.** Equipping P<sub>m</sub> with the Fischer inner product makes multiplication by \|x\|² the exact adjoint of Δ, yielding the orthogonal split P<sub>m</sub> = ker Δ ⊕ \|x\|² P<sub>m−2</sub> in one line of linear algebra.

**Wikipedia:** [Harmonic polynomial](https://en.wikipedia.org/wiki/Harmonic_polynomial). It says: “In mathematics, a polynomial p whose Laplacian is zero is termed a harmonic polynomial. The harmonic polynomials form a subspace of the vector space of polynomials over the given field. In fact, they form a graded subspace.”

**Sources:**

- Axler, Bourdon &amp; Ramey, Harmonic Function Theory (2001)

### Hermite polynomials form the orthogonal polynomial eigenbasis of rescaled heat flow

**Remember:** Gaussian-weighted Hermite polynomials diagonalize rescaled heat flow and expand heat asymptotics in powers of t<sup>−1/2</sup>.

*Makes the theorem clean to state or prove.* Rank \#563. MSC 35C11 (Polynomial solutions to PDEs), 35K05, 33C45. arXiv math.AP, math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hermite polynomials H<sub>n</sub>(x) = (−1)<sup>n</sup> e<sup>x²</sup> (d/dx)<sup>n</sup> e<sup>−x²</sup> are orthogonal with respect to the Gaussian weight e<sup>−x²</sup> and satisfy the eigen-equation H<sub>n</sub>″ − 2x H<sub>n</sub>′ = −2n H<sub>n</sub> (equivalently generating heat polynomials v<sub>n</sub>(x, t) = t<sup>n/2</sup> H<sub>n</sub>(x/(2√t))).

**Problem.** Expanding solutions of the heat equation or quantum harmonic oscillator in Hermite polynomials yields exact polynomial solutions and sharp higher-order self-similar asymptotic profiles as t → ∞.

**How the definition helps.** Rescaling the heat equation into self-similar coordinates turns ∂<sub>t</sub> − Δ into the Ornstein–Uhlenbeck operator with discrete spectrum −n/2 and Hermite eigenfunctions, reading off every asymptotic decay rate directly.

**Wikipedia:** [Hermite polynomials](https://en.wikipedia.org/wiki/Hermite_polynomials). It says: “In mathematics, the Hermite polynomials are a classical orthogonal polynomial sequence.”

**Sources:**

- Widder, The Heat Equation (1975)

### Fourier–Bessel series diagonalize the Laplacian on disks and cylinders

**Remember:** Expanding radial profiles in Bessel functions J<sub>m</sub>(α<sub>mk</sub>r) with weight r diagonalizes cylindrical PDEs orthogonally.

*Makes the theorem clean to state or prove.* Rank \#6786. MSC 35C09 (Trigonometric solutions to PDEs), 35C10, 33C10. arXiv math.AP, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Fourier–Bessel series expands a function on the disk \[0, R\] in the r-weighted orthogonal basis J<sub>m</sub>(α<sub>mk</sub> r/R) indexed by positive zeros α<sub>mk</sub> of the Bessel function J<sub>m</sub>.

**Problem.** Combining angular Fourier modes e<sup>imθ</sup> with radial Fourier–Bessel series gives closed-form modal solutions for heat conduction, drumhead vibrations, and waveguides on disks and cylinders.

**How the definition helps.** Putting the radial operator into self-adjoint Sturm–Liouville form with weight r makes distinct Bessel zeros mutually orthogonal, decoupling every cylindrical linear PDE into scalar mode ODEs.

**Wikipedia:** [Fourier–Bessel series](https://en.wikipedia.org/wiki/Fourier%E2%80%93Bessel_series). It says: “In mathematics, Fourier–Bessel series is a particular kind of generalized Fourier series (an infinite series expansion on a finite interval) based on Bessel functions. Fourier–Bessel series are used in the solution to partial differential equations, particularly in cylindrical coordinate systems.”

**Sources:**

- Watson, A Treatise on the Theory of Bessel Functions (1944)

### Legendre polynomials expand axially symmetric 3D harmonic potentials in zonal series

**Remember:** Expanding 1/\|x − y\| in powers of r/R generates orthogonal Legendre polynomials P<sub>l</sub>(cos θ) solving axisymmetric Laplace PDEs.

*Makes the theorem clean to state or prove.* Rank \#1288. MSC 35C11 (Polynomial solutions to PDEs), 35B07, 33C45. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Legendre polynomials P<sub>l</sub>(z) are the unique degree-l polynomials orthogonal on \[−1, 1\] with P<sub>l</sub>(1) = 1, solving the singular Sturm–Liouville equation ((1 − z²)P<sub>l</sub>′)′ + l(l + 1)P<sub>l</sub> = 0 and generated by (1 − 2rz + r²)<sup>−1/2</sup> = ∑ r<sup>l</sup> P<sub>l</sub>(z).

**Problem.** Every axisymmetric harmonic function inside or outside a sphere expands uniquely as ∑ c<sub>l</sub> r<sup>l</sup> P<sub>l</sub>(cos θ) or ∑ d<sub>l</sub> r<sup>−l−1</sup> P<sub>l</sub>(cos θ), giving the multipole expansion of electrostatic and gravitational potentials.

**How the definition helps.** Axisymmetry kills the azimuthal derivative in spherical coordinates, leaving Legendre's polynomial ODE whose orthogonality reads off every multipole moment from boundary data by a single 1D integral.

**Wikipedia:** [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials). It says: “In mathematics, Legendre polynomials, named after Adrien-Marie Legendre (1782), are a system of complete and orthogonal polynomials with a wide number of mathematical properties and numerous applications.”

**Sources:**

- Jackson, Classical Electrodynamics (1999)

### Cnoidal elliptic waves bridge linear sinusoids and nonlinear KdV solitons

**Remember:** Integrating the KdV profile ODE yields Jacobi cn² waves that deform continuously from cosines (m → 0) to solitons (m → 1).

*Makes the theorem clean to state or prove.* Rank \#6787. MSC 35C08 (Soliton solutions), 35C07, 35Q53. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A cnoidal wave is a periodic traveling-wave solution of the Korteweg–de Vries equation expressed in terms of the squared Jacobi elliptic function cn²(k(x − ct); m) with elliptic modulus m ∈ (0, 1).

**Problem.** Cnoidal waves exhaust all bounded periodic traveling waves of KdV, degenerating to small-amplitude linear cosines as m → 0 and to isolated sech² solitons as the period diverges (m → 1).

**How the definition helps.** Integrating the third-order KdV profile ODE twice yields a cubic potential oscillator (U′)² = P₃(U), which is the defining differential equation of Jacobi elliptic functions, putting all periodic waves into one explicit closed formula.

**Wikipedia:** [Cnoidal wave](https://en.wikipedia.org/wiki/Cnoidal_wave). It says: “In fluid dynamics, a cnoidal wave is a nonlinear and exact periodic wave solution of the Korteweg–de Vries equation. These solutions are in terms of the Jacobi elliptic function cn, which is why they are coined cnoidal waves.”

**Sources:**

- Korteweg &amp; de Vries, On the change of form of long waves advancing in a rectangular canal (1895)

### Weak derivatives bridge classical differentiation and strong Sobolev PDE solutions

**Remember:** Defining ∂<sup>α</sup> u via ∫u ∂<sup>α</sup> φ = (−1)<sup>\|α\|</sup>∫v φ lets kinks like \|x\| have L<sup>p</sup> derivatives and solve PDEs strongly.

*True by definition.* Rank \#631. MSC 35D35 (Strong solutions to PDEs), 35D30, 46E35. arXiv math.AP, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A locally integrable function v is the α-th weak derivative of u on Ω if ∫\_Ω u ∂<sup>α</sup> φ dx = (−1)<sup>\|α\|</sup> ∫\_Ω v φ dx for every smooth compactly supported test function φ ∈ C<sub>c</sub><sup>∞</sup>(Ω).

**Problem.** Weak derivatives coincide with classical derivatives on smooth functions, are unique almost everywhere, and turn Friedrichs's strong closure of differential operators into complete Banach spaces W<sup>k,p</sup>(Ω).

**How the definition helps.** Moving derivatives onto smooth test functions via integration by parts defines derivatives for merely integrable functions while preserving linearity and limits; checking when weak solutions are also strong limits of C<sup>∞</sup> functions is Friedrichs's lemma.

**Wikipedia:** [Weak derivative](https://en.wikipedia.org/wiki/Weak_derivative). It says: “In mathematics, a weak derivative is a generalization of the concept of the derivative of a function (strong derivative) for functions not assumed differentiable, but only integrable, i.e., to lie in the Lp space L1(\[a,b\]).”

**Sources:**

- Evans, Partial Differential Equations (2010)

### The causal light cone bounds propagation speed and dependence for constant waves

**Remember:** Confining a hyperbolic fundamental solution to the dual light cone guarantees finite speed and local Cauchy uniqueness.

*True by definition.* Rank \#768. MSC 35E15 (Initial value problems for PDEs and systems of PDEs with constant coefficients), 35L05. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a constant-coefficient hyperbolic operator P(D), the propagation cone Γ\* is the closed convex dual of Gårding's hyperbolicity cone Γ—for the wave operator ∂<sub>t</sub>² − c²Δ, the forward light cone {(t, x): ct ≥ \|x\|}.

**Problem.** The forward fundamental solution E is supported inside Γ\*, proving that changing initial data outside x − Γ\* leaves the solution at (t, x) completely unchanged (finite speed of propagation and sharp domain of dependence).

**How the definition helps.** Paley–Wiener duality translates root-free half-spaces in complex frequency space directly into vanishing of E outside the dual cone Γ\*, turning global Cauchy problems into purely local causal cones.

**Wikipedia:** [Light cone](https://en.wikipedia.org/wiki/Light_cone). It says: “In special and general relativity, a light cone (or null cone) is the path that a flash of light, emanating from a single event — localized to a single point in space and a single moment in time — and traveling in all directions, would take through spacetime.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators II (1983)

### Characteristic curves reduce first-order PDEs to families of ODEs

**Remember:** Along characteristic curves x′(s) = a(x, u), a first-order PDE collapses to a single ODE for u(x(s)).

*True by definition.* Rank \#1865. MSC 35F20 (Nonlinear first-order PDEs), 35F05, 35A30. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a first-order quasilinear PDE a(x, u)·∇u = c(x, u), characteristic curves are integral curves of dx/ds = a(x, u) along which the solution evolves by the ODE du/ds = c(x, u).

**Problem.** Every smooth linear or quasilinear first-order PDE with smooth noncharacteristic initial data has a unique local solution swept out by its characteristic curves.

**How the definition helps.** By the chain rule, following the velocity field a collapses all partial derivatives into one directional derivative d/ds, reducing the PDE to standard ODE initial value problems. Where characteristics cross in nonlinear equations, multi-valuedness signals shock formation.

**Wikipedia:** [Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics). It says: “For a first-order PDE, the method of characteristics discovers so called characteristic curves along which the PDE becomes an ODE. Once the ODE is found, it can be solved along the characteristic curves and transformed into a solution for the original PDE.”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)
- F. John, Partial Differential Equations, 4th ed. (1982)

### Convex conjugates dualize nonlinear Hamiltonians into variational Lagrangians

**Remember:** Setting L(v) = sup<sub>p</sub> (p·v − H(p)) turns convex first-order PDEs ∂ₜu + H(Du) = 0 into least-action variational problems.

*True by definition.* Rank \#1696. MSC 35F20 (Nonlinear first-order PDEs), 35F21, 49N15. arXiv math.AP, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The convex conjugate (Legendre–Fenchel transform) of a function H: ℝⁿ → ℝ is H\*(v) = sup<sub>p ∈ ℝⁿ</sub> (p·v − H(p)). When H is convex and superlinear, H\*\* = H by the Fenchel–Moreau theorem.

**Problem.** For a convex superlinear Hamiltonian H, replacing H(Du) by its dual Lagrangian L = H\* identifies viscosity solutions of ∂ₜu + H(Du) = 0 with action minimizers ∫ L(x′(s)) ds.

**How the definition helps.** Fenchel's inequality p·v ≤ H(p) + L(v) immediately makes every smooth path give an upper bound on u, with equality along optimal velocities v = DH(p). Proving that the infimum over all paths satisfies the PDE everywhere uses dynamic programming.

**Wikipedia:** [Convex conjugate](https://en.wikipedia.org/wiki/Convex_conjugate). It says: “In mathematics and mathematical optimization, the convex conjugate of a function is a generalization of the Legendre transformation which applies to non-convex functions.”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### Helmholtz–Hodge decomposition decouples first-order div–curl systems

**Remember:** Splitting u = ∇φ + ∇×A + h orthogonally separates div u = f and curl u = g into decoupled scalar and vector Poisson PDEs.

*True by definition.* Rank \#3512. MSC 35F35 (Systems of linear first-order PDEs), 58A14, 35Q35. arXiv math.AP, math.DG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Helmholtz–Hodge decomposition splits an L² vector field u on a smooth domain or compact manifold orthogonally into a gradient ∇φ, a divergence-free curl ∇×A, and a harmonic field h with div h = 0 and curl h = 0.

**Problem.** On a bounded domain with prescribed normal or tangential boundary component, the first-order div–curl system div u = f, curl u = g has a unique solution modulo the finite-dimensional harmonic subspace.

**How the definition helps.** Applying div kills ∇×A and h to yield Δφ = f, while applying curl kills ∇φ and h to yield −ΔA = g, completely decoupling the system. Topology of the domain enters solely through the finite-dimensional space of harmonic fields.

**Wikipedia:** [Helmholtz–Hodge decomposition](https://en.wikipedia.org/wiki/Helmholtz%E2%80%93Hodge_decomposition). It says: “The Helmholtz–Hodge decomposition (HHD) is the name given to mathematical decompositions of vector fields over both continuous and discrete spaces.”

**Sources:**

- G. Schwarz, Hodge Decomposition—A Method for Solving Boundary Value Problems (1995)

### Signed distance functions solve the eikonal equation in the viscosity sense

**Remember:** The distance d(x, ∂Ω) is 1-Lipschitz with \|∇d\| = 1 off the medial axis, giving the unique viscosity solution of \|∇u\| = 1.

*True by definition.* Rank \#2951. MSC 35F20 (Nonlinear first-order PDEs), 35D40, 35F30. arXiv math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an open domain Ω ⊂ ℝⁿ, the signed distance function assigns to x the Euclidean distance to ∂Ω with positive sign inside Ω and negative sign outside. It is 1-Lipschitz everywhere and smooth away from the cut locus.

**Problem.** On any bounded domain Ω, the distance function u(x) = dist(x, ∂Ω) is the unique viscosity solution of the Dirichlet eikonal problem \|∇u\| = 1 in Ω with u = 0 on ∂Ω.

**How the definition helps.** The triangle inequality forces \|u(x) − u(y)\| ≤ \|x − y\|, so u is automatically a viscosity subsolution everywhere, while moving toward a nearest boundary point decreases u at unit rate, proving the supersolution inequality even at kinks. Uniqueness follows from viscosity comparison.

**Wikipedia:** [Signed distance function](https://en.wikipedia.org/wiki/Signed_distance_function). It says: “In mathematics and its applications, the signed distance function or signed distance field (SDF) is the orthogonal distance of a given point x to the boundary of a set Ω in a metric space (such as the surface of a geometric shape), with the sign determined by whether or not x is in the interior of Ω.”

**Sources:**

- M. Bardi and I. Capuzzo-Dolcetta, Optimal Control and Viscosity Solutions of Hamilton–Jacobi–Bellman Equations (1997)

### First integrals generate all solutions of homogeneous linear transport

**Remember:** Taking n − 1 independent invariants Iₖ constant along b writes every solution of b·∇u = 0 as F(I₁, …, Iₙ₋₁).

*True by definition.* Rank \#5372. MSC 35F05 (Linear first-order PDEs), 34A34. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A first integral (constant of motion) of a smooth nonvanishing vector field b on ℝⁿ is a smooth function I satisfying b·∇I = 0. Locally, n − 1 functionally independent first integrals I₁, …, Iₙ₋₁ flatten the flow into coordinate lines.

**Problem.** Every smooth solution u of the homogeneous linear first-order PDE b·∇u = 0 in a neighborhood of a regular point has the form u = F(I₁, …, Iₙ₋₁) for a smooth function F.

**How the definition helps.** Completing I₁, …, Iₙ₋₁ with one flow-time coordinate s reduces b·∇u = 0 to ∂u/∂s = 0, so u depends only on the first integrals. Finding the invariants transfers all work to integrating the characteristic ODE system dx/ds = b(x).

**Wikipedia:** [Constant of motion](https://en.wikipedia.org/wiki/Constant_of_motion). It says: “In mechanics, a constant of motion is a physical quantity conserved throughout the motion, imposing in effect a constraint on the motion.”

**Sources:**

- F. John, Partial Differential Equations, 4th ed. (1982)

### The hodograph transformation linearizes homogeneous 2×2 quasilinear systems

**Remember:** Swapping (x, t) and (u, v) turns any homogeneous 2×2 quasilinear system into a linear PDE in the velocity (hodograph) plane.

*True by definition.* Rank \#3836. MSC 35F50 (Systems of nonlinear first-order PDEs), 35L65, 76N15. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a homogeneous 2×2 quasilinear system Uₜ + A(U) Uₓ = 0 with U = (u, v), the hodograph transformation exchanges dependent and independent variables, viewing x(u, v) and t(u, v) as functions on the velocity plane whenever the Jacobian ∂(u, v)/∂(x, t) is nonzero.

**Problem.** Away from constant states and simple waves, the hodograph transformation converts every 2×2 homogeneous quasilinear system (including 1D isentropic gas dynamics) into a linear first-order system.

**How the definition helps.** By the inverse function theorem, uₓ = t<sub>v</sub>/J, uₜ = −x<sub>v</sub>/J, vₓ = −t<sub>u</sub>/J, vₜ = x<sub>u</sub>/J, so multiplying through by the Jacobian J cancels it out and leaves coefficients depending only on the new independent variables (u, v). Simple waves correspond to the degenerate locus J = 0.

**Wikipedia:** [Hodograph](https://en.wikipedia.org/wiki/Hodograph). It says: “A hodograph is a diagram that gives a vectorial visual representation of the movement of a body or a fluid.”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)

### Phase-space incompressibility preserves Liouville transport densities

**Remember:** A Hamiltonian vector field is divergence-free by mixed partials, so Liouville's IVP ∂ₜρ + {ρ, H} = 0 preserves every Lᵖ norm.

*True by definition.* Rank \#4574. MSC 35F10 (Initial value problems for linear first-order PDEs), 37J06, 70H05. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a smooth Hamiltonian H(q, p), the Hamiltonian vector field X<sub>H</sub> = (∂<sub>p</sub> H, −∂<sub>q</sub> H) governs the Liouville equation ∂ₜρ + X<sub>H</sub>·∇ρ = 0 on phase space. Its divergence ∂<sub>q</sub>(∂<sub>p</sub> H) − ∂<sub>p</sub>(∂<sub>q</sub> H) vanishes identically.

**Problem.** Liouville's theorem: the Hamiltonian flow preserves phase-space Lebesgue measure, and every solution of the Liouville initial value problem conserves all Lᵖ norms and Shannon entropy.

**How the definition helps.** Because div X<sub>H</sub> = 0 by Clairaut's symmetry of mixed partial derivatives, transport and continuity forms coincide, so phase-space volume and every integral ∫ G(ρ) remain constant in time. The main subtlety for singular potentials is global completeness of the flow.

**Wikipedia:** [Liouville's theorem (Hamiltonian)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28Hamiltonian%29). It says: “It asserts that the phase-space distribution function is constant along the trajectories of the system—that is that the density of system points in the vicinity of a given system point traveling through phase-space is constant with time.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed. (1989)

### Complete integrals generate general nonlinear first-order solutions via envelopes

**Remember:** Taking envelopes of an n-parameter family u = Φ(x, a) solving F(x, u, Du) = 0 constructs arbitrary new solutions.

*True by definition.* Rank \#6296. MSC 35F20 (Nonlinear first-order PDEs), 35A30, 35C05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A complete integral of a nonlinear first-order PDE F(x, u, Du) = 0 on ℝⁿ is an n-parameter family of solutions u = Φ(x, a₁, …, aₙ) satisfying a nondegeneracy rank condition on DₓDₐΦ. Its envelope along a submanifold a = a(b) solves D<sub>b</sub> Φ = 0.

**Problem.** Lagrange–Charpit envelope theorem: every sufficiently smooth envelope obtained from a complete integral of F(x, u, Du) = 0 is again a solution of the PDE.

**How the definition helps.** Along the envelope, the stationarity condition ∂Φ/∂a · da/dx = 0 cancels all parameter derivatives in the chain rule, so u and Du match those of the tangent member Φ(·, a(x)) at every point. Computing an explicit complete integral is the algebraic step.

**Wikipedia:** [First-order partial differential equation](https://en.wikipedia.org/wiki/First-order_partial_differential_equation). It says: “If a family of solutions of a single first-order partial differential equation can be found, then additional solutions may be obtained by forming envelopes of solutions in that family.”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### The Cole–Hopf transformation linearizes viscous Burgers into the heat equation

**Remember:** Setting u = −2ν log v turns nonlinear uₜ + ½(uₓ)² = νuₓₓ directly into the linear heat equation vₜ = νvₓₓ.

*True by definition.* Rank \#3837. MSC 35F21 (Hamilton-Jacobi equations). arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cole–Hopf transformation turns an initial potential f into a function u, for diffusivity ν &gt; 0. First evolve exp(−f/(2ν)) by the Gaussian heat flow with diffusivity ν, which solves ∂v/∂t = ν ∂²v/∂x², to get v. Then set u = −2ν log v.

**Problem.** For a smooth bounded initial potential f on the line, the Cole–Hopf transformation u solves ∂u/∂t + (∂u/∂x)²/2 = ν ∂²u/∂x² with initial value f.

**How the definition helps.** Substituting u = −2ν log v gives ∂u/∂t + (∂u/∂x)²/2 − ν ∂²u/∂x² = −(2ν/v)(∂v/∂t − ν ∂²v/∂x²), which is zero when v solves the heat equation. The second derivative of the logarithm produces a squared first derivative that cancels the nonlinear term. The heat kernel averages positive values, so v &gt; 0 and the logarithm exists.

**Wikipedia:** [Cole–Hopf transformation](https://en.wikipedia.org/wiki/Cole%E2%80%93Hopf_transformation). It says: “it provides an explicit formula for fairly general solutions of the PDE in terms of the initial datum and the heat kernel.”

**Sources:**

- [Julian D. Cole, On a quasi-linear parabolic equation occurring in aerodynamics (1951).](https://doi.org/10.1090/qam/42889)

### Upwind characteristic orientation selects boundary data in advection IBVPs

**Remember:** Tracing characteristics backward from (x, t) shows which boundary points feed data into ∂ₜu + b·∇u = 0 on Ω × (0, T).

*True by definition.* Rank \#7286. MSC 35F16 (Initial-boundary value problems for linear first-order PDEs), 65M08. arXiv math.AP, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In an advection initial-boundary value problem ∂ₜu + b·∇u = 0 on Ω × (0, T), the upwind direction at a boundary point is the side from which characteristics enter Ω (where b·ν &lt; 0). Upwind schemes bias spatial differences in that same incoming direction.

**Problem.** Prescribing u(x, 0) = u₀(x) on Ω and u(x, t) = g(x, t) on Γ₋ × (0, T) uniquely determines u everywhere, and upwind discretizations obey a discrete maximum principle.

**How the definition helps.** Every point (x, t) traces back along a unique characteristic to either t = 0 or Γ₋ × (0, T), so upwind boundary data supply each value exactly once without conflict. Upwind differencing converts the update into a convex combination of upstream values.

**Wikipedia:** [Upwind scheme](https://en.wikipedia.org/wiki/Upwind_scheme). It says: “In the so-called upwind schemes typically, the so-called upstream variables are used to calculate the derivatives in a flow field. That is, derivatives are estimated using a set of data points biased to be more "upwind" of the query point, with respect to the direction of the flow.”

**Sources:**

- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Noncharacteristic initial curves determine transport locally and uniquely

**Remember:** An initial curve is noncharacteristic when the velocity field b is nowhere tangent, so data propagate uniquely.

*Rules out counterexamples.* Rank \#9737. MSC 35F05 (Linear first-order PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An initial curve is noncharacteristic for the velocity b if b is nowhere tangent to it.

**Problem.** For a smooth planar velocity b, prescribe smooth data for b · ∇u = 0 on a smooth noncharacteristic curve. A unique smooth solution exists locally near each interior point of the curve.

**How the definition helps.** The equation b · ∇u = 0 says that u is constant along paths of b. Near a noncharacteristic curve each path of b crosses the curve exactly once, so copy each data value along the path that crosses there. The inverse function theorem makes start point and travel time into local coordinates, which gives smoothness and uniqueness. For ∂u/∂y = 0 with zero data on the tangent line x = 0, both 0 and x are solutions.

**Wikipedia:** [Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics). It says: “Once the ODE is found, it can be solved along the characteristic curves and transformed into a solution for the original PDE.”

**Sources:** none listed.

### Positive integrating factors preserve the sign of transported data

**Remember:** Multiplying ∂ₜu + b·∇u + au = f by exp(∫a) along characteristics keeps the factor positive and preserves u ≥ 0.

*True by definition.* Rank \#951. MSC 35F10 (Initial value problems for linear first-order PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A characteristic of ∂ₜu + b·∇u + au = f is a path that follows the velocity b. The integrating factor along a characteristic is the exponential of the integral of the coefficient a along it from time zero. This factor is positive.

**Problem.** Consider a smooth solution of ∂ₜu + b·∇u + au = f with nonnegative initial data and forcing f. It stays nonnegative at every point that a characteristic joins back to the initial surface.

**How the definition helps.** Along each characteristic, the equation says that the derivative of factor times u equals factor times f. So factor times u equals its initial value plus the integral of factor times f, and both are nonnegative. Dividing by the positive factor keeps the sign.

**Wikipedia:** [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor). It says: “to bring the left-hand side under a common derivative”

**Sources:** none listed.

### Helmholtz splitting decouples elastodynamic waves into P- and S-wave speeds

**Remember:** Writing u = ∇φ + ∇×ψ splits linear elastodynamics into two scalar wave IVPs at distinct longitudinal and shear speeds.

*True by definition.* Rank \#3234. MSC 35G40 (Initial value problems for systems of linear higher-order PDEs), 74J05, 35L51. arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In homogeneous isotropic linear elastodynamics, displacement solves the second-order system ρ uₜₜ = (λ + 2μ)∇(∇·u) − μ ∇×(∇×u). Applying the Helmholtz decomposition writes u = ∇φ + ∇×ψ with ∇·ψ = 0.

**Problem.** Every solution of the isotropic elastodynamic Cauchy problem splits into a pressure P-wave solving φₜₜ = c<sub>P</sub>² Δφ and a shear S-wave solving ψₜₜ = c<sub>S</sub>² Δψ, with c<sub>P</sub> = √((λ + 2μ)/ρ) &gt; c<sub>S</sub> = √(μ/ρ).

**How the definition helps.** Because curl(∇φ) = 0 and div(∇×ψ) = 0, taking divergence and curl of the Lamé system immediately isolates φ and ψ into uncoupled scalar wave equations. Boundaries couple P- and S-waves back together via reflection and mode conversion.

**Wikipedia:** [Helmholtz decomposition](https://en.wikipedia.org/wiki/Helmholtz_decomposition). It says: “In physics and mathematics, the Helmholtz decomposition theorem or the fundamental theorem of vector calculus states that certain differentiable vector fields can be resolved into the sum of an irrotational (curl-free) vector field and a solenoidal (divergence-free) vector field.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Airy stress functions reduce 2D linear elasticity to the biharmonic equation

**Remember:** Setting σ₁₁ = φ<sub>yy</sub>, σ₂₂ = φ<sub>xx</sub>, σ₁₂ = −φ<sub>xy</sub> satisfies equilibrium identically and collapses 2D elasticity to Δ²φ = 0.

*True by definition.* Rank \#3838. MSC 35G05 (Linear higher-order PDEs), 74B05, 35J30. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In two-dimensional linear elasticity without body forces, an Airy stress function φ generates the symmetric Cauchy stress tensor by σ₁₁ = ∂²φ/∂y², σ₂₂ = ∂²φ/∂x², and σ₁₂ = −∂²φ/∂x∂y.

**Problem.** On any simply connected planar domain, every equilibrated compatible 2D elastic stress field comes from a scalar Airy potential φ solving the single fourth-order biharmonic equation Δ²φ = 0.

**How the definition helps.** Substituting the Airy formulas makes the two divergence equilibrium equations ∂<sub>x</sub> σ₁₁ + ∂<sub>y</sub> σ₁₂ = 0 and ∂<sub>x</sub> σ₁₂ + ∂<sub>y</sub> σ₂₂ = 0 vanish identically by equality of mixed partials, leaving only the strain compatibility equation Δ²φ = 0. On multiply connected domains, Michell's circulation conditions are also required.

**Wikipedia:** [Stress functions](https://en.wikipedia.org/wiki/Stress_functions). It says: “Stress functions are derived as special cases of this Beltrami stress tensor which, although less general, sometimes will yield a more tractable method of solution for the elastic equations.”

**Sources:**

- S. P. Timoshenko and J. N. Goodier, Theory of Elasticity, 3rd ed. (1970)

### The Airy kernel gives explicit dispersive decay for third-order linear IVPs

**Remember:** Fourier-inverting ∂ₜu + ∂ₓ³u = 0 yields the oscillatory Airy kernel (3t)⁻¹/³ Ai(x/(3t)¹/³) with explicit t⁻¹/³ decay.

*True by definition.* Rank \#4974. MSC 35G10 (Initial value problems for linear higher-order PDEs), 35Q53, 33C10. arXiv math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The fundamental solution of the linear third-order Airy PDE ∂ₜu + ∂ₓ³u = 0 is K<sub>t</sub>(x) = (3t)⁻¹/³ Ai(x / (3t)¹/³), where Ai is the Airy function solving y″ − xy = 0.

**Problem.** Every L¹ initial datum u₀ evolves under ∂ₜu + ∂ₓ³u = 0 by convolution u(t) = K<sub>t</sub> \* u₀, satisfying the global dispersive decay estimate ‖u(t)‖<sub>L∞</sub> ≤ C \|t\|⁻¹/³ ‖u₀‖<sub>L¹</sub>.

**How the definition helps.** Taking the spatial Fourier transform turns ∂ₜu + ∂ₓ³u = 0 into ûₜ = iξ³û, and rescaling ξ ↦ (3t)⁻¹/³ η identifies the inverse transform directly with the integral definition of Ai, whose boundedness gives the t⁻¹/³ bound in one line. Stationary phase governs the oscillatory tail for x &lt; 0.

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “Because the solution of the linear differential equationd2ydx2−ky=0 is oscillatory for k&lt;0 and exponential for k&gt;0, the Airy functions are oscillatory for x&lt;0 and exponential for x&gt;0.”

**Sources:**

- F. Linares and G. Ponce, Introduction to Nonlinear Dispersive Equations, 2nd ed. (2015)

### Kirchhoff–Love kinematics reduce thin plates to a scalar fourth-order PDE

**Remember:** Keeping mid-surface normals straight and orthogonal collapses 3D plate bending to the fourth-order equation DΔ²w = q.

*True by definition.* Rank \#5373. MSC 35G05 (Linear higher-order PDEs), 74K20, 35G15. arXiv math.AP, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Kirchhoff–Love plate theory constrains 3D displacements so lines initially normal to the plate mid-surface stay straight, inextensible, and normal after bending, expressing all strains solely in terms of the Hessian D²w of the scalar deflection w.

**Problem.** Under Kirchhoff–Love kinematics, minimizing the plate bending energy yields the fourth-order biharmonic plate PDE D Δ²w = q together with natural free-edge moment and combined Kirchhoff shear boundary conditions.

**How the definition helps.** Because every strain component is linear in D²w, the quadratic elastic energy becomes ∫ ((Δw)² + 2(1−ν)(w<sub>xy</sub>² − w<sub>xx</sub>w<sub>yy</sub>)), whose first variation immediately gives D Δ²w = q and merges twisting moment into the third-order free-edge shear condition. Justifying the thin-plate limit rigorously from 3D elasticity uses Γ-convergence.

**Wikipedia:** [Kirchhoff–Love plate theory](https://en.wikipedia.org/wiki/Kirchhoff%E2%80%93Love_plate_theory). It says: “The theory assumes that a mid-surface plane can be used to represent a three-dimensional plate in two-dimensional form.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. II: Theory of Plates (1997)

### Factoring beam vibrations into Schrödinger equations transfers dispersive bounds

**Remember:** Factoring ∂ₜ² + ∂ₓ⁴ = (∂ₜ − i∂ₓ²)(∂ₜ + i∂ₓ²) transfers Schrödinger energy and Strichartz estimates directly to beam IVPs.

*True by definition.* Rank \#4975. MSC 35G10 (Initial value problems for linear higher-order PDEs), 74K10, 35Q41. arXiv math.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The dynamic Euler–Bernoulli beam equation ∂ₜ²u + ∂ₓ⁴u = 0 models lateral vibrations of an elastic beam. Its fourth-order operator factors algebraically as (∂ₜ − i∂ₓ²)(∂ₜ + i∂ₓ²) u = 0.

**Problem.** Every solution of the Euler–Bernoulli beam initial value problem splits into forward and backward free Schrödinger waves u = u₊ + u₋, conserving energy ∫ (uₜ² + uₓₓ²) dx and inheriting Schrödinger dispersive decay \|t\|⁻¹/².

**How the definition helps.** Setting v = uₜ + i uₓₓ reduces the fourth-order real equation instantaneously to the first-order-in-time Schrödinger equation i vₜ + vₓₓ = 0, so every L² conservation law and dispersive estimate carries over verbatim. Variable flexural rigidity breaks the exact factorization and requires commutator estimates.

**Wikipedia:** [Euler–Bernoulli beam theory](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory). It says: “Additionally, the theory states that the deflection at any point on the beam is the fourth integral of the applied loads up to that point, and depends on flexural rigidity.”

**Sources:**

- T. Tao, Nonlinear Dispersive Equations: Local and Global Analysis (2006)

### Navier hinged boundary conditions split biharmonic BVPs into two Poisson problems

**Remember:** Prescribing u = Δu = 0 on ∂Ω factors Δ²u = f into −Δv = f and −Δu = v, restoring the maximum principle on every domain.

*True by definition.* Rank \#2952. MSC 35G15 (Boundary value problems for linear higher-order PDEs), 35J40, 35B50. arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Navier (hinged-plate) boundary conditions for the biharmonic equation Δ²u = f on Ω prescribe u = 0 and Δu = 0 on ∂Ω, in contrast to clamped Dirichlet conditions u = ∂\_ν u = 0.

**Problem.** On every smooth bounded domain Ω, the Navier biharmonic problem Δ²u = f with u = Δu = 0 on ∂Ω preserves positivity: f ≥ 0 implies u ≥ 0 everywhere in Ω.

**How the definition helps.** Setting v = −Δu splits the fourth-order problem into two sequential second-order Dirichlet Poisson problems −Δv = f and −Δu = v, so applying the classical harmonic maximum principle twice yields u ≥ 0 in two lines. By contrast, clamped boundary conditions can violate positivity on thin or nonconvex domains.

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “Specifically, it is used in the modeling of thin structures that react elastically to external forces.”

**Sources:**

- F. Gazzola, H.-C. Grunau, G. Sweers, Polyharmonic Boundary Value Problems (2010)

### Almansi decomposition splits polyharmonic functions into harmonic pieces

**Remember:** Writing Δᵐu = 0 on a star-shaped domain as Σ \|x\|²ᵏ hₖ(x) with harmonic hₖ reduces polyharmonic theory to Δh = 0.

*True by definition.* Rank \#8253. MSC 35G05 (Linear higher-order PDEs), 31B30. arXiv math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A smooth function u is m-polyharmonic when Δᵐu = 0 (biharmonic when m = 2). The Almansi representation writes u(x) = h₀(x) + \|x\|² h₁(x) + … + \|x\|<sup>2m−2</sup> h<sub>m−1</sub>(x) with each h<sub>k</sub> harmonic.

**Problem.** Almansi's theorem: on any domain star-shaped about the origin, every m-polyharmonic function admits a unique Almansi decomposition into m harmonic functions.

**How the definition helps.** Because Δ(\|x\|² h) = 2(n + 2r∂<sub>r</sub>) h + \|x\|² Δh, solving a simple radial Euler ODE strips off one power of Δ at a time until only harmonic terms remain. This immediately transfers mean-value formulas and analyticity from harmonic to polyharmonic functions.

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “In mathematics, the biharmonic equation is a fourth-order partial differential equation which arises in areas of continuum mechanics, including linear elasticity theory and the solution of Stokes flows.”

**Sources:**

- N. Aronszajn, T. M. Creese, L. J. Lipkin, Polyharmonic Functions (1983)

### Cauchy stress symmetry pairs angular balance with symmetric strain in BVPs

**Remember:** Symmetry σ = σᵀ encodes angular momentum balance so virtual work pairs stress only with symmetric strain ε(v).

*True by definition.* Rank \#3513. MSC 35G45 (Boundary value problems for systems of linear higher-order PDEs), 74A10. arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Cauchy stress tensor σ maps a surface normal ν to the traction vector t = σν. Balance of angular momentum in classical continuum mechanics is equivalent to symmetry σ = σᵀ.

**Problem.** In weak equilibrium boundary value problems, symmetry of σ implies ∫ σ: ∇v = ∫ σ: ε(v), eliminating skew-symmetric infinitesimal rotations from the virtual-work pairing.

**How the definition helps.** Because the Frobenius inner product of a symmetric matrix σ with any skew-symmetric matrix vanishes identically, testing −div σ = f against v automatically annihilates the skew part of ∇v. This exact pairing is why elastic constitutive laws depend on ε(u) and require Korn's inequality.

**Wikipedia:** [Cauchy stress tensor](https://en.wikipedia.org/wiki/Cauchy_stress_tensor). It says: “In continuum mechanics, the Cauchy stress tensor (symbol ⁠𝝈⁠, named after Augustin-Louis Cauchy), also called true stress tensor or simply stress tensor, completely defines the state of stress at a point inside a material in the deformed state, placement, or configuration.”

**Sources:**

- M. E. Gurtin, An Introduction to Continuum Mechanics (1981)

### Canceling boundary values defines the Dirichlet Green's function

**Remember:** Subtracting a harmonic boundary corrector from the point-source potential leaves one boundary integral for u.

*True by definition.* Rank \#1538. MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an interior point x, the Dirichlet Green function G is the point-source solution at x minus a harmonic correction. The correction has the same boundary values as the point-source solution, so G is zero on the boundary.

**Problem.** On a smooth bounded domain, suppose u is harmonic and smooth up to the boundary. Its value at x equals the boundary integral of u times the outward derivative of G, with ΔG a positive unit source.

**How the definition helps.** Green’s second identity writes u(x) with two boundary terms, u ∂G/∂n and G ∂u/∂n. G = 0 removes the second term, whose normal derivative of u is not given. The work goes into solving for the harmonic correction.

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “vanishes on the boundary of U”

**Sources:** none listed.

### Uniform ellipticity bounds leading eigenvalues away from zero for stability

**Remember:** Pinning principal symbol aᵢⱼ(x)ξᵢξⱼ between λ\|ξ\|² and Λ\|ξ\|² removes real characteristics and makes energy coercive.

*Rules out counterexamples.* Rank \#2461. MSC 35J15 (Second-order elliptic equations), 35J25. arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A second-order operator Lu = −∑ aᵢⱼ(x)∂ᵢ∂ⱼu + ∑ bᵢ(x)∂ᵢu + c(x)u is uniformly elliptic when its symmetric coefficient matrix satisfies λ\|ξ\|² ≤ ∑ aᵢⱼ(x)ξᵢξⱼ ≤ Λ\|ξ\|² everywhere for constants 0 &lt; λ ≤ Λ.

**Problem.** Uniformly elliptic operators have no real characteristic hypersurfaces, obey maximum principles when c ≥ 0, and admit coercive weak energy estimates on bounded domains.

**How the definition helps.** Uniform positive definiteness prevents the leading part from degenerating at any point or direction, making integration-by-parts energy bounds immediate. The hard work shifts to obtaining higher-order regularity when coefficients are merely Hölder or measurable.

**Wikipedia:** [Elliptic operator](https://en.wikipedia.org/wiki/Elliptic_operator). It says: “They are defined by the condition that the coefficients of the highest-order derivatives be positive, which implies the key property that the principal symbol is invertible, or equivalently that there are no real characteristic directions.”

**Sources:**

- Evans, Partial Differential Equations (2010)
- Gilbarg &amp; Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Kelvin inversion across the sphere builds the ball Green function

**Remember:** Pairing a source at y with a −1/\|y\| image at y/\|y\|² cancels on the unit sphere, yielding the ball Green function.

*True by definition.* Rank \#9276. MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The method of images for the unit ball of ℝ³ pairs a unit source at a nonzero point y with an image source. The image has weight −1/\|y\| and sits at the inverted point y\* = y/\|y\|², outside the ball. The combined potential for −Δ is 1/(4π\|x − y\|) − 1/(4π\|y\|\|x − y\*\|).

**Problem.** The combined potential of the method of images is the Dirichlet Green function of the unit ball. It vanishes on the unit sphere and has exactly one unit source inside.

**How the definition helps.** On the unit sphere \|x − y\*\| = \|x − y\|/\|y\|, so the two terms of the combined potential cancel there. The image lies outside the ball, so inside it adds a harmonic term and no new source.

**Wikipedia:** [Kelvin transform](https://en.wikipedia.org/wiki/Kelvin_transform). It says: “the inversion of a point x in ℝⁿ is defined to be x\* = (R²/\|x\|²)x.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.4](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Mean-zero normalization makes Neumann solutions unique

**Remember:** Imposing ∫\_Ω u = 0 mods out constant shifts of harmonic functions, making compatible Neumann solutions unique.

*Rules out counterexamples.* Rank \#1047. MSC 35J25 (Boundary value problems for second-order elliptic equations). arXiv math.AP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A mean-zero Neumann solution on a smooth bounded domain Ω is harmonic, has outward normal derivative g on the boundary, and has ∫Ω u = 0. The mean condition removes the additive constant that the normal derivative cannot see.

**Problem.** On a smooth bounded connected domain, prescribe a smooth outward normal derivative whose integral over the boundary is zero. Exactly one function with zero Laplacian and mean zero has that derivative.

**How the definition helps.** The difference of two solutions has zero Laplacian and zero normal derivative, so integration by parts gives it zero gradient. Connectedness makes it constant, and zero mean makes it zero. The Neumann existence theorem gives a solution, and subtracting its mean gives the normalized one.

**Wikipedia:** [Laplace's equation](https://en.wikipedia.org/wiki/Laplace%27s_equation). It says: “For the Neumann problem, uniqueness holds only up to an additive constant.”

**Sources:** none listed.

### Decay at infinity makes exterior harmonic boundary values unique

**Remember:** Requiring exterior harmonic functions to vanish at ∞ adds a boundary at ∞, so the maximum principle gives uniqueness.

*Rules out counterexamples.* Rank \#2259. MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation), 35J25. arXiv math.AP. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An exterior Dirichlet solution is harmonic outside a bounded obstacle, takes the prescribed boundary values continuously, and tends to zero at infinity. The decay acts as a zero boundary value on a sphere at infinity.

**Problem.** Outside a bounded obstacle in three dimensions, at most one harmonic function has the prescribed boundary values and tends to zero at infinity.

**How the definition helps.** The difference of two solutions is harmonic, zero on the obstacle, and below any ε in size on a large enough sphere. The maximum principle between obstacle and sphere bounds it by ε, so it is zero. Without decay, both 0 and 1 − 1/r solve the zero problem outside the unit ball.

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “the solution approaches 0 as r approaches infinity”

**Sources:** none listed.

### Constant boundary flux defines the Neumann Green function up to a mean

**Remember:** Setting constant boundary flux 1/A balances a unit source by divergence, giving a Neumann Green function up to a mean.

*True by definition.* Rank \#9277. MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a smooth bounded connected domain, a Neumann Green function G has ΔG equal to a unit point source and constant outward derivative 1/A on the boundary. Here A is the boundary area. The constant cannot be zero, because the divergence theorem forces total flux one.

**Problem.** For a Neumann Green function G, the value at the source of a smooth harmonic function u equals its boundary average minus the boundary integral of G ∂u/∂n. Here ∂u/∂n is the outward derivative of u.

**How the definition helps.** Green’s second identity gives u at the source as the boundary integral of u ∂G/∂n minus G ∂u/∂n. Constant ∂G/∂n turns the first term into the boundary average of u. The work goes into solving the compatible Neumann problem for the smooth correction to the point source.

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “A convenient choice is ∂G(y,η)/∂n = 1/𝒜”

**Sources:** none listed.

### The Gaussian heat kernel instantaneously smooths rough initial data

**Remember:** Convolving initial data with the variance-2t Gaussian solves uₜ = Δu and makes solutions smooth for all t &gt; 0.

*True by definition.* Rank \#1539. MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For t &gt; 0, heat evolution averages the initial temperature against a Gaussian density with covariance 2tI centered at the observation point. The observation point and time enter only through this smooth weight, never through the data.

**Problem.** The Gaussian heat evolution of any bounded measurable initial data has derivatives of every order in space and time at positive times.

**How the definition helps.** Differentiate under the integral, so every derivative falls on the Gaussian. Near any fixed positive time each Gaussian derivative is bounded by an integrable weight, and the data are bounded, which justifies this.

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “the jump is immediately smoothed out”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Fisher–KPP reaction–diffusion selects the minimal traveling-wave speed 2√(Dr)

**Remember:** In moving frame ξ = x − ct, nonnegativity near U = 0 forces real roots and selects minimal wave speed c ≥ 2√(Dr).

*Makes the theorem clean to state or prove.* Rank \#1406. MSC 35K57 (Reaction-diffusion equations), 35C07, 92D25. arXiv math.AP, q-bio.PE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Fisher–KPP equation ∂<sub>t</sub> u = D ∂<sub>x</sub>² u + r u(1 − u) models logistic population spread; a traveling wave u(x, t) = U(x − ct) connects the stable state U(−∞) = 1 to the unstable state U(+∞) = 0.

**Problem.** Nonnegative traveling fronts exist if and only if c ≥ c\* = 2√(Dr), and every compactly supported nonnegative initial datum spreads asymptotically at the minimal speed c\* (with Bramson's logarithmic delay).

**How the definition helps.** Passing to the traveling-wave ODE −cU′ = DU″ + rU(1 − U) makes nonnegativity near U = 0 require real characteristic roots of Dλ² + cλ + r = 0, immediately fixing c² ≥ 4Dr. The hard work lies in proving global convergence from compact data via comparison and branching Brownian motion.

**Wikipedia:** [KPP–Fisher equation](https://en.wikipedia.org/wiki/KPP%E2%80%93Fisher_equation). It says: “Fisher-KPP equation belongs to the class of reaction–diffusion equations: in fact, it is one of the simplest semilinear reaction-diffusion equations, the one which has the inhomogeneous term”

**Sources:**

- Kolmogorov, Petrovskii &amp; Piskunov, A study of the diffusion equation with increase in the amount of substance (1937)
- Fife, Mathematical Aspects of Reacting and Diffusing Systems (1979)

### Log-price coordinates turn degenerate Black–Scholes into the constant heat equation

**Remember:** Setting x = log(S/K) and τ = T − t removes the S² degeneracy and converts Black–Scholes directly into the 1D heat equation.

*Makes the theorem clean to state or prove.* Rank \#2260. MSC 35K65 (Degenerate parabolic equations), 91G20, 35K05. arXiv math.AP, q-fin.PR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Black–Scholes PDE ∂<sub>t</sub> V + ½σ² S² ∂<sub>S</sub>² V + rS ∂<sub>S</sub> V − rV = 0 is a backward parabolic equation whose diffusivity ½σ² S² degenerates at S = 0.

**Problem.** Changing to logarithmic spot price x = log(S/K), time-to-maturity τ = ½σ²(T − t), and an exponential factor transforms Black–Scholes into ∂\_τ u = ∂<sub>x</sub>² u, yielding the closed-form Black–Scholes pricing formula by Gaussian convolution.

**How the definition helps.** Logarithmic coordinates turn scale-invariant Euler derivatives S ∂<sub>S</sub> into constant-coefficient ∂<sub>x</sub>, removing the degeneracy at S = 0 and exposing exact Gaussian heat-kernel pricing. The hard work shifts to stochastic volatility or local-volatility models where exact conjugation fails.

**Wikipedia:** [Black–Scholes equation](https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_equation). It says: “In mathematical finance, the Black–Scholes equation, also called the Black–Scholes–Merton equation, is a partial differential equation (PDE) governing the price evolution of derivatives under the Black–Scholes model.”

**Sources:**

- Black &amp; Scholes, The pricing of options and corporate liabilities, J. Political Economy (1973)
- Wilmott, Howison &amp; Dewynne, The Mathematics of Financial Derivatives (1995)

### Grönwall's inequality turns parabolic energy inequalities into stability bounds

**Remember:** Multiplying E′ ≤ aE + b by the integrating factor exp(−∫a) turns differential energy inequalities into explicit uniqueness.

*True by definition.* Rank \#2261. MSC 35K20 (Initial-boundary value problems for second-order parabolic equations), 35B35, 34A40. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Grönwall's differential inequality states that an absolutely continuous function η(t) ≥ 0 satisfying η′(t) ≤ φ(t)η(t) + ψ(t) obeys η(t) ≤ exp(∫₀ᵗ φ) (η(0) + ∫₀ᵗ ψ(s) ds).

**Problem.** Testing the difference of two weak solutions of a linear parabolic IBVP against itself produces η′ ≤ Cη, so Grönwall's inequality yields continuous dependence on initial data and uniqueness immediately.

**How the definition helps.** Applying the exponential integrating factor converts a coupled growth inequality into an exact derivative with nonpositive sign, closing the energy estimate in two lines. The hard work goes into absorbing lower-order gradient terms by Young's inequality before invoking Grönwall.

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “In mathematics, Grönwall's inequality (also called Grönwall's lemma or the Grönwall–Bellman inequality) allows one to bound a function that is known to satisfy a certain differential or integral inequality by the solution of the corresponding differential or integral equation.”

**Sources:**

- Evans, Partial Differential Equations (2010)
- Gronwall, Note on the derivatives with respect to a parameter of the solutions of a system of differential equations, Ann. of Math. (1919)

### Uniform spatial ellipticity defines parabolic PDEs with anisotropic scaling

**Remember:** Requiring aᵢⱼ(x,t)ξᵢξⱼ ≥ λ\|ξ\|² in ∂<sub>t</sub> u − aᵢⱼ∂ᵢ∂ⱼu = f keeps diffusion strictly forward-smoothing under x \~ t<sup>1/2</sup> scaling.

*Rules out counterexamples.* Rank \#1866. MSC 35K10 (Second-order parabolic equations), 35K20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A second-order equation ∂<sub>t</sub> u − ∑ aᵢⱼ(x,t)∂ᵢ∂ⱼu + ∑ bᵢ(x,t)∂ᵢu + c(x,t)u = f is uniformly parabolic when the symmetric matrix (aᵢⱼ) satisfies λ\|ξ\|² ≤ ∑ aᵢⱼ(x,t)ξᵢξⱼ ≤ Λ\|ξ\|² everywhere for constants 0 &lt; λ ≤ Λ.

**Problem.** Uniformly parabolic equations with Hölder coefficients admit unique classical solutions obeying parabolic Schauder estimates under the anisotropic distance \|x − y\| + \|t − s\|<sup>1/2</sup>.

**How the definition helps.** Uniform spatial ellipticity forbids backward heat directions and aligns one time derivative with two space derivatives, making parabolic cylinders Q<sub>r</sub> = B<sub>r</sub> × (−r², 0) scale-invariant. The hard work lies in deriving interior and boundary Schauder estimates from frozen-coefficient heat kernels.

**Wikipedia:** [Parabolic partial differential equation](https://en.wikipedia.org/wiki/Parabolic_partial_differential_equation). It says: “A parabolic partial differential equation is a type of partial differential equation (PDE). Parabolic PDEs are used to describe a wide variety of time-dependent phenomena in, for example, engineering science, quantum mechanics and financial mathematics.”

**Sources:**

- Evans, Partial Differential Equations (2010)
- Lieberman, Second Order Parabolic Differential Equations (1996)

### Unequal diffusivities trigger Turing instability in reaction–diffusion IBVPs

**Remember:** Mode-by-mode Neumann diagonalization shows fast inhibitor diffusion flips det(J − μD) &lt; 0 and destabilizes uniform states.

*Rules out counterexamples.* Rank \#2953. MSC 35K51 (Initial-boundary value problems for second-order parabolic systems), 35K57, 92C15. arXiv math.AP, nlin.PS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Turing instability occurs in a two-component Neumann reaction–diffusion system ∂<sub>t</sub> u = DΔu + f(u) when a spatially uniform equilibrium u\* is stable for the ODE (tr J &lt; 0, det J &gt; 0) yet det(J − μ<sub>k</sub> D) &lt; 0 for some positive Neumann eigenvalue μ<sub>k</sub> &gt; 0.

**Problem.** When activator and inhibitor diffuse at sufficiently different rates (d₂ ≫ d₁), diffusion destabilizes a locally stable equilibrium and bifurcates into stationary spatial stripes or spots.

**How the definition helps.** Projecting the linearized system onto Neumann Laplacian eigenfunctions reduces PDE stability to 2×2 matrices J − μ<sub>k</sub> D, where det(J − μ<sub>k</sub> D) is a quadratic in μ<sub>k</sub> that dips negative whenever d₁ f<sub>v</sub> + d₂ f<sub>u</sub> &gt; 2√(d₁ d₂ det J). The hard work shifts to weakly nonlinear amplitude equations selecting stripes versus hexagons.

**Wikipedia:** [Turing pattern](https://en.wikipedia.org/wiki/Turing_pattern). It says: “The pattern arises due to Turing instability, which in turn arises due to the interplay between differential diffusion of chemical species and chemical reaction.”

**Sources:**

- Turing, The chemical basis of morphogenesis, Phil. Trans. R. Soc. B (1952)
- Murray, Mathematical Biology II (2003)

### The parabolic boundary omits the final time slice so the maximum principle holds

**Remember:** Excluding the top slice of a space-time cylinder lets heat peaks stay on the initial and lateral boundary.

*Makes the theorem clean to state or prove.* Rank \#8767. MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The parabolic boundary of a closed space-time cylinder is its initial slice plus its side, the spatial boundary at every time up to the final time. It leaves out the inside of the final slice.

**Problem.** A classical heat solution continuous on a closed bounded cylinder attains its maximum somewhere on the parabolic boundary. Its initial and side values therefore determine at most one solution.

**How the definition helps.** For v = u − εt, a maximum off the parabolic boundary would have vₜ ≥ 0 and Δv ≤ 0, contradicting vₜ − Δv = −ε. A maximum exists because the cylinder is compact, and letting ε tend to zero gives the result for u.

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “the maximum value that previously occurred in R”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Homogeneous Neumann insulation conserves total heat and decays to the mean

**Remember:** Setting ∂u/∂n = 0 keeps total heat ∫ u constant while Poincaré's inequality drives solutions exponentially to their mean.

*True by definition.* Rank \#3514. MSC 35K20 (Initial-boundary value problems for second-order parabolic equations), 35K05, 35B40. arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homogeneous Neumann parabolic problem solves ∂<sub>t</sub> u = Δu on Ω × (0, ∞) with zero outward normal derivative ∂u/∂n = 0 on ∂Ω × (0, ∞), modeling a perfectly insulated boundary.

**Problem.** On every connected bounded Lipschitz domain, the spatial average ū = \|Ω\|⁻¹ ∫\_Ω u(t, x) dx stays constant in time and ‖u(t) − ū‖<sub>L²</sub> decays exponentially at the first positive Neumann eigenvalue rate.

**How the definition helps.** Divergence theorem makes (d/dt)∫ u = ∫<sub>∂Ω</sub> ∂<sub>n</sub> u = 0 identically, and applying the mean-zero Poincaré inequality to the Dirichlet dissipation ∫ \|∇u\|² closes exponential equilibration in three lines. The hard work lies in establishing the Neumann Poincaré constant on general domains.

**Wikipedia:** [Neumann boundary condition](https://en.wikipedia.org/wiki/Neumann_boundary_condition). It says: “When imposed on an ordinary or a partial differential equation, the condition specifies the values of the derivative applied at the boundary of the domain.”

**Sources:**

- Evans, Partial Differential Equations (2010)
- Strauss, Partial Differential Equations: An Introduction (2008)

### Concentrating Gaussian heat weights recover continuous initial data

**Remember:** Because the heat kernel is a unit-mass approximate identity shrinking to 0, convolution recovers initial data as t → 0.

*True by definition.* Rank \#3235. MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The full-space heat kernel is an approximate identity, a family of nonnegative weights with total integral one. As time tends to zero, its mass outside each fixed neighborhood of the origin tends to zero.

**Problem.** Heat evolution by Gaussian averaging converges to bounded continuous initial data, uniformly on each compact set, as time tends to zero.

**How the definition helps.** Nearly all the weight falls where the temperature is close to its value at the observation point. Uniform continuity on a neighborhood of each compact set controls that part, and boundedness controls the small tail.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The fundamental solution of a heat equation is called the heat kernel.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Nonnegative Robin coefficients keep parabolic L² energy nonincreasing

**Remember:** Imposing ∂u/∂n + αu = 0 with α ≥ 0 signs the boundary flux −αu² ≤ 0, so L² heat energy can never grow.

*Rules out counterexamples.* Rank \#7783. MSC 35K05 (Heat equation), 35K20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A dissipative Robin condition sets the outward normal derivative plus αu to zero on the boundary, with α ≥ 0. Then the boundary flux term u ∂u/∂n equals −αu², which is never positive.

**Problem.** For classical heat flow on a smooth bounded region with a dissipative Robin condition, the integral of the squared temperature never increases.

**How the definition helps.** With diffusivity one, the time derivative of half ∫u² is −∫\|∇u\|² minus the boundary integral of αu², and both terms are nonpositive. For α = −tanh(1) on \[−1, 1\], the solution exp(t) cosh(x) grows.

**Wikipedia:** [Robin boundary condition](https://en.wikipedia.org/wiki/Robin_boundary_condition). It says: “a weighted combination of Dirichlet boundary conditions and Neumann boundary conditions”

**Sources:** none listed.

### Corner compatibility lets half-line heat solutions remain continuous

**Remember:** Matching initial and boundary values at space-time corners removes jump discontinuities so the heat solution is continuous.

*Rules out counterexamples.* Rank \#10152. MSC 35K05 (Heat equation), 35K20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Initial values f and boundary values are compatible at a corner of the space-time domain when they agree there. For zero endpoint temperature on the half-line, this means f(0) = 0.

**Problem.** On the closed half-line, take bounded continuous initial data f and zero endpoint temperature. A continuous heat solution that is smooth in the interior exists exactly when the data are compatible at the corner.

**How the definition helps.** Compatibility, f(0) = 0, is exactly what makes the odd reflection of f continuous across zero. Full-line Gaussian evolution of this reflection takes the initial values continuously and stays odd, so it vanishes at the endpoint. If f(0) ≠ 0, the initial and endpoint values give different limits at the corner, so no solution is continuous there.

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “and suitable initial data f(x) (e.g. for which f(0) = f(1) = 0)”

**Sources:** none listed.

### Shrinking energy cones prove waves propagate at finite speed

**Remember:** Integrating ½(uₜ² + c²\|∇u\|²) over balls of radius c(T − t) gives nonincreasing energy, forcing finite wave speed.

*Makes the theorem clean to state or prove.* Rank \#2954. MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a wave of speed c, local energy at time t is the integral of (uₜ² + c²\|∇u\|²)/2 over the ball of radius c(T − t) around the observation point. This ball shrinks at wave speed.

**Problem.** Suppose two classical waves solve the same free wave equation throughout the shrinking balls until time T. Matching initial displacement and velocity on the starting ball gives equal displacement at its center at time T.

**How the definition helps.** Differentiating gives the flux through the sphere minus the energy left behind by the shrinking edge, and 2ab ≤ a² + b² makes this nonpositive. The difference of two waves starts with zero energy, so its energy stays zero and its derivatives vanish. It keeps its zero initial value up to the center at time T.

**Wikipedia:** [D'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula). It says: “The characteristics of the PDE are x ± ct = const”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.4.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Straight characteristics fix the exact shock-formation time in Burgers' equation

**Remember:** In u<sub>t</sub> + u u<sub>x</sub> = 0, u stays constant on x = x<sub>0</sub> + u<sub>0</sub>(x<sub>0</sub>)t, fixing exact shock blowup at T<sup>\*</sup> = −1 / inf u<sub>0</sub>'.

*True by definition.* Rank \#457. MSC 35L60 (First-order nonlinear hyperbolic equations), 35L67. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The inviscid Burgers equation ∂<sub>t</sub> u + u ∂<sub>x</sub> u = 0 is the prototype first-order quasilinear hyperbolic equation. Along its characteristic lines x(t) = x<sub>0</sub> + t u<sub>0</sub>(x<sub>0</sub>), the solution value u remains constant and equal to u<sub>0</sub>(x<sub>0</sub>).

**Problem.** For any smooth initial profile u<sub>0</sub> with inf u<sub>0</sub>' &lt; 0, the classical solution breaks down at the exact finite time T<sup>\*</sup> = −1 / inf u<sub>0</sub>'(x<sub>0</sub>) when characteristics first cross and \|u<sub>x</sub>\| blows up.

**How the definition helps.** Differentiating the implicit characteristic relation u(x<sub>0</sub> + t u<sub>0</sub>(x<sub>0</sub>), t) = u<sub>0</sub>(x<sub>0</sub>) gives u<sub>x</sub> = u<sub>0</sub>'(x<sub>0</sub>) / (1 + t u<sub>0</sub>'(x<sub>0</sub>)), so the denominator hits zero precisely at t = −1 / inf u<sub>0</sub>'. Continuing past T<sup>\*</sup> requires weak Rankine–Hugoniot shocks and entropy selection.

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “Burgers' equation or Bateman–Burgers equation is a fundamental partial differential equation and convection–diffusion equation occurring in various areas of applied mathematics, such as fluid mechanics, nonlinear acoustics, gas dynamics, traffic flow, and mathematical physics.”

**Sources:**

- Evans, Partial Differential Equations (2nd ed., 2010)

### Symmetric curl form makes Maxwell's equations immediately hyperbolic

**Remember:** Packing ∂<sub>t</sub> E − c curl B = 0 and ∂<sub>t</sub> B + c curl E = 0 into one symmetric system gives instant energy conservation.

*True by definition.* Rank \#212. MSC 35L40 (First-order hyperbolic systems), 35Q61. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Writing the six-component electromagnetic field U = (E, B) puts the vacuum Maxwell evolution equations into first-order form ∂<sub>t</sub> U + ∑<sub>j</sub> A<sup>j</sup> ∂<sub>j</sub> U = 0, where each 6×6 matrix A<sup>j</sup> is real symmetric and built from the skew-symmetric cross-product blocks.

**Problem.** Vacuum Maxwell fields conserve the electromagnetic energy (1/2) ∫ (\|E\|<sup>2</sup> + \|B\|<sup>2</sup>) dx, propagate at finite speed c, and preserve the divergence constraints div E = 0 and div B = 0 automatically for all time.

**How the definition helps.** Symmetry of the curl-block matrices cancels all spatial derivatives upon dotting with (E, B), yielding Poynting's energy identity in two lines, while taking the divergence annihilates curl immediately. Adding anisotropic media or conductive boundaries transfers the work to positive-definite permittivity tensors and admissible boundary subspaces.

**Wikipedia:** [Maxwell's equations](https://en.wikipedia.org/wiki/Maxwell%27s_equations). It says: “Maxwell's equations are a set of coupled partial differential equations that describe how electric and magnetic fields are generated by electric charges and currents.”

**Sources:**

- Courant &amp; Hilbert, Methods of Mathematical Physics, Vol. II (1962)

### Spherical means reduce 3D waves to 1D and yield Huygens's principle

**Remember:** Averaging u over spheres of radius r turns the 3D wave equation into 1D, proving sharp waves leave no tail.

*Makes the theorem clean to state or prove.* Rank \#162. MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The spherical mean of a function at x and radius r is its average over the sphere of radius r centered at x. It uses only the values on that sphere, not those inside it.

**Problem.** In three dimensions, take a unit-speed wave with zero initial displacement and smooth initial velocity. At time t its value depends only on the initial velocity on the sphere of radius t around the observation point.

**How the definition helps.** Kirchhoff’s formula gives the displacement at time t as t times the spherical mean of the initial velocity at radius t. A spherical mean sees only its sphere, so data inside it do not matter.

**Wikipedia:** [Wave equation](https://en.wikipedia.org/wiki/Wave_equation). It says: “It does not depend upon data on the interior of this sphere.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.4.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Weak wave solutions accept discontinuous initial displacements

**Remember:** Testing ∫u(φₜₜ − c²φₓₓ) = 0 against smooth compact φ lets kinked or jumped profiles solve the wave equation.

*Makes the theorem clean to state or prove.* Rank \#3839. MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A weak wave solution of speed c &gt; 0 is a locally integrable u on ℝ × (0,∞) with ∫u(φₜₜ − c²φₓₓ) = 0 for each smooth φ of compact support there. All derivatives fall on φ, so u may jump.

**Problem.** For initial displacement f integrable on bounded intervals of the line, u(x,t) = (f(x+ct) + f(x−ct))/2 is a weak solution. Against each smooth spatial test of bounded support, its initial displacement is f and its initial velocity is zero.

**How the definition helps.** Approximate f by smooth data, for which d’Alembert’s formula gives classical solutions. These converge to u in integral on bounded sets, so the weak identity passes to the limit.

**Paper or page:** [Locally Integrable (f(x+ct) + f(x-ct))/2 is Weak Solution to Wave Equation](https://proofwiki.org/wiki/Locally_Integrable_(f(x+ct)_+_f(x-ct))/2_is_Weak_Solution_to_Wave_Equation). It says: “Then it has a weak solution of the form: u(x, t) ≔ (f(x + ct) + f(x − ct))/2”

**Sources:** none listed.

### A positive mass term gives the Klein–Gordon equation full H<sup>1</sup> energy control

**Remember:** Adding m<sup>2</sup> u (m &gt; 0) to □u = 0 keeps Lorentz symmetry while making energy control both ‖u‖<sub>L<sup>2</sup></sub> and ‖∇u‖<sub>L<sup>2</sup></sub>.

*True by definition.* Rank \#1407. MSC 35L10 (Second-order hyperbolic equations), 35Q40. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The linear Klein–Gordon equation (∂<sub>t</sub><sup>2</sup> − Δ + m<sup>2</sup>)u = 0 with mass m &gt; 0 adds a positive zeroth-order restoring term to the d'Alembertian. Its conserved Hamiltonian energy is (1/2) ∫ (\|∂<sub>t</sub> u\|<sup>2</sup> + \|∇u\|<sup>2</sup> + m<sup>2</sup> \|u\|<sup>2</sup>) dx.

**Problem.** The free Klein–Gordon flow is unitary on the full inhomogeneous energy space H<sup>1</sup>(ℝ<sup>n</sup>) × L<sup>2</sup>(ℝ<sup>n</sup>) and decays faster in L<sup>∞</sup> than massless waves, at rate t<sup>−n/2</sup>, because every frequency disperses.

**How the definition helps.** The mass term m<sup>2</sup> \|u\|<sup>2</sup> upgrades the homogeneous seminorm ‖∇u‖<sub>L<sup>2</sup></sub> to the full H<sup>1</sup> norm and curves the frequency dispersion surface ω(ξ) = √(\|ξ\|<sup>2</sup> + m<sup>2</sup>) everywhere. Proving sharp pointwise decay shifts the work to stationary phase or Klainerman's hyperboloid foliation.

**Wikipedia:** [Klein–Gordon equation](https://en.wikipedia.org/wiki/Klein%E2%80%93Gordon_equation). It says: “Mathematically, it is a linear second-order hyperbolic partial differential equation that is manifestly Lorentz covariant and can be viewed as the wave equation form of the relativistic energy–momentum relation.”

**Sources:**

- Sogge, Lectures on Non-Linear Wave Equations (2nd ed., 2008)

### Hadamard's method of descent derives 2D waves and explains trailing wakes

**Remember:** Viewing a 2D wave as a 3D wave independent of x<sub>3</sub> projects Kirchhoff's sphere to a disk, explaining 2D wakes.

*True by definition. Confidence: medium.* Rank \#6297. MSC 35L15 (Initial value problems for second-order hyperbolic equations), 35L05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Hadamard's method of descent solves the 2D wave initial value problem by lifting data (g(x<sub>1</sub>, x<sub>2</sub>), h(x<sub>1</sub>, x<sub>2</sub>)) trivially to ℝ<sup>3</sup> independent of x<sub>3</sub> and applying Kirchhoff's 3D spherical-mean formula. Projecting the sphere of radius ct onto the (x<sub>1</sub>, x<sub>2</sub>)-plane yields Poisson's disk integral.

**Problem.** A 2D wave at (x, t) depends on initial data throughout the entire closed disk \|y − x\| ≤ ct, so the sharp Huygens principle fails in two space dimensions and disturbances leave an infinite tail.

**How the definition helps.** Lifting by one dimension turns a hard even-dimensional wave kernel into a direct projection of the 3D sphere, whose area element (c<sup>2</sup> t<sup>2</sup> − \|y − x\|<sup>2</sup>)<sup>−1/2</sup> fills the whole interior disk. Higher even dimensions require repeated radial differentiation of the same lifted kernel.

**Wikipedia:** [Huygens–Fresnel principle](https://en.wikipedia.org/wiki/Huygens%E2%80%93Fresnel_principle). It says: “The Huygens–Fresnel principle (named after Dutch physicist Christiaan Huygens and French physicist Augustin-Jean Fresnel) states that every point on a wavefront is itself the source of spherical wavelets and that the secondary wavelets emanating from different points mutually interfere.”

**Sources:**

- Evans, Partial Differential Equations (2nd ed., 2010)

### Self-similar rarefaction fans fill characteristic gaps with unique smooth waves

**Remember:** Inserting the scale-invariant fan u(x, t) = (f')<sup>−1</sup>(x/t) smoothly bridges diverging waves in Riemann problems.

*True by definition.* Rank \#5815. MSC 35L60 (First-order nonlinear hyperbolic equations), 35L65. arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A centered rarefaction wave for a conservation law ∂<sub>t</sub> u + ∂<sub>x</sub> f(u) = 0 with convex flux f is a continuous self-similar solution u(x, t) = v(x/t) satisfying f'(v(ξ)) = ξ inside the fan f'(u<sub>L</sub>) &lt; x/t &lt; f'(u<sub>R</sub>).

**Problem.** Whenever u<sub>L</sub> &lt; u<sub>R</sub> for a strictly convex flux, inserting a rarefaction fan fills the wedge where characteristics diverge and gives the unique entropy-admissible solution of the Riemann problem.

**How the definition helps.** Scaling invariance (x, t) ↦ (λx, λt) reduces the PDE to the algebraic equation (f'(v) − ξ)v' = 0, immediately giving v(ξ) = (f')<sup>−1</sup>(ξ) inside the gap. For systems, rarefaction curves must be integrated along each genuinely nonlinear eigenvector field r<sub>k</sub>(u).

**Wikipedia:** [Rarefaction](https://en.wikipedia.org/wiki/Rarefaction). It says: “Rarefaction waves expand with time (much like sea waves spread out as they reach a beach); in most cases rarefaction waves keep the same overall profile ('shape') at all times throughout the wave's movement: it is a self-similar expansion.”

**Sources:**

- LeVeque, Numerical Methods for Conservation Laws (1992)

### Characteristic flow pullbacks preserve every L<sup>p</sup> norm for advection

**Remember:** Defining advected solutions via u(t, x) = u<sub>0</sub>(Φ<sub>−t</sub>(x)) along a divergence-free flow conserves every L<sup>p</sup> norm.

*True by definition.* Rank \#4575. MSC 35L02 (First-order hyperbolic equations), 35F05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a divergence-free velocity field b, the linear advection equation ∂<sub>t</sub> u + b · ∇u = 0 defines transport by bulk motion. Its flow-map solution pulls back initial data along the backward flow Φ<sub>−t</sub> solving dx/dt = b(t, x).

**Problem.** For any smooth divergence-free velocity field with bounded growth, the advection equation preserves ‖u(t, ·)‖<sub>L<sup>p</sup></sub> = ‖u<sub>0</sub>‖<sub>L<sup>p</sup></sub> for all 1 ≤ p ≤ ∞ and all times t.

**How the definition helps.** Pulling back along the measure-preserving flow Φ<sub>t</sub> turns the PDE into a pure change of variables with Jacobian 1, so every L<sup>p</sup> integral is literally unchanged. The hard work shifts to constructing unique global flows when b is only Sobolev regular, as in DiPerna–Lions theory.

**Wikipedia:** [Advection](https://en.wikipedia.org/wiki/Advection). It says: “In the fields of physics, engineering, and earth sciences, advection is the transport of a substance or quantity by bulk motion of a fluid. The properties of that substance are carried with it.”

**Sources:**

- Evans, Partial Differential Equations (2nd ed., 2010)

### Inflow boundary conditions make first-order hyperbolic IBVPs well-posed

**Remember:** Prescribing data only on inflow {b · ν &lt; 0} keeps characteristics from clashing with redundant boundary values.

*Rules out counterexamples. Confidence: medium.* Rank \#8768. MSC 35L04 (Initial-boundary value problems for first-order hyperbolic equations), 35F15. arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For the first-order hyperbolic equation ∂<sub>t</sub> u + b · ∇u = f on a bounded domain Ω with outward unit normal ν, the inflow boundary is Γ\_− = {x ∈ ∂Ω: b(x) · ν(x) &lt; 0}. Boundary values are prescribed exclusively on Γ\_−, leaving the outflow boundary Γ\_+ = {b · ν &gt; 0} free.

**Problem.** With initial data on Ω and boundary data solely on the inflow boundary Γ\_−, the transport initial-boundary value problem has a unique L<sup>2</sup> solution, whereas prescribing data on Γ\_+ makes the problem overdetermined.

**How the definition helps.** Multiplying by u and applying the divergence theorem gives an outgoing boundary term (1/2) ∫<sub>Γ\_+</sub> (b · ν) u<sup>2</sup> ≥ 0 with the helpful sign, while the incoming flux on Γ\_− is fixed by the data. Subtlety remains at characteristic boundary points where b · ν = 0 and trajectories graze ∂Ω.

**Wikipedia:** [Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics). It says: “The method is to reduce a partial differential equation (PDE) to a family of ordinary differential equations (ODEs) along which the solution can be integrated from some initial data given on a suitable hypersurface.”

**Sources:**

- Bardos, Problèmes aux limites pour les équations aux dérivées partielles du premier ordre (1970)

### Positive damping in the telegraph equation decays energy at finite speed

**Remember:** Adding a∂<sub>t</sub> u (a &gt; 0) to □u = 0 keeps finite speed c while turning u<sub>t</sub><sup>2</sup> into monotone energy dissipation.

*True by definition. Confidence: medium.* Rank \#6298. MSC 35L10 (Second-order hyperbolic equations), 35B40. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The damped wave or telegraph equation is ∂<sub>t</sub><sup>2</sup> u + a ∂<sub>t</sub> u − c<sup>2</sup> Δu = 0 with damping constant a &gt; 0 and wave speed c &gt; 0. Substituting u = e<sup>−at/2</sup> v shifts away the first-order damping term into a shifted wave equation.

**Problem.** Every finite-energy solution propagates at speed at most c, loses total mechanical energy at rate a ‖∂<sub>t</sub> u‖<sub>L<sup>2</sup></sub><sup>2</sup>, and approaches a diffusive heat-equation profile at large times.

**How the definition helps.** Multiplying by ∂<sub>t</sub> u gives (d/dt)E(t) = −a ∫ (∂<sub>t</sub> u)<sup>2</sup> ≤ 0 immediately, while the exponential rescaling e<sup>−at/2</sup> preserves the principal symbol and hence the exact causal cone. Capturing the long-time diffusion asymptotics requires Matsumura's Fourier or perturbed-energy multipliers.

**Wikipedia:** [Telegrapher's equations](https://en.wikipedia.org/wiki/Telegrapher%27s_equations). It says: “The telegrapher's equations (or telegraph equations) are a set of two coupled, linear partial differential equations that model voltage and current along a linear electrical transmission line.”

**Sources:**

- Courant &amp; Hilbert, Methods of Mathematical Physics, Vol. II (1962)

### Local Mach number switches steady compressible flow between elliptic and hyperbolic

**Remember:** Ratio M = u/c switches steady potential flow (1 − M<sup>2</sup>)φ<sub>ss</sub> + φ<sub>nn</sub> = 0 from elliptic to hyperbolic.

*Makes the theorem clean to state or prove.* Rank \#1048. MSC 35M10 (PDEs of mixed type), 76H05, 76N10. arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For steady irrotational compressible potential flow div(ρ(\|∇φ\|) ∇φ) = 0, the local Mach number is M = \|∇φ\|/c, where c is the local speed of sound. Writing the equation in streamline coordinates gives (1 − M<sup>2</sup>) φ<sub>ss</sub> + φ<sub>nn</sub> = 0.

**Problem.** Steady potential flow is elliptic in subsonic regions (M &lt; 1), parabolic along the sonic line (M = 1), and hyperbolic in supersonic regions (M &gt; 1), explaining why smooth perturbations travel upstream only below Mach 1.

**How the definition helps.** Diagonalizing the principal symbol along streamline and normal directions exposes the exact factor (1 − M<sup>2</sup>) multiplying φ<sub>ss</sub>, making the type transition at M = 1 transparent. In quasilinear flows the sonic line itself is an unknown free boundary coupled to the solution.

**Wikipedia:** [Mach number](https://en.wikipedia.org/wiki/Mach_number). It says: “By definition, at Mach 1, the local flow velocity u is equal to the speed of sound.”

**Sources:**

- Courant &amp; Friedrichs, Supersonic Flow and Shock Waves (1948)

### Closedness df = 0 is the exact local integrability law for the exterior derivative

**Remember:** Because d<sup>2</sup> = 0 makes df = 0 necessary for du = f, radial homotopy solves du = f on every star-shaped domain.

*True by definition.* Rank \#1867. MSC 35N05 (Overdetermined systems of PDEs with constant coefficients), 58A10. arXiv math.AP, math.DG. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The exterior derivative system du = f for a (p − 1)-form u on ℝ<sup>n</sup> is the prototype constant-coefficient overdetermined PDE system (generalizing grad u = f and curl u = f). Because d<sup>2</sup> = 0, closedness df = 0 is an automatic compatibility condition.

**Problem.** The Poincaré lemma proves that on any star-shaped open set (such as an open ball in ℝ<sup>n</sup>), every closed p-form (1 ≤ p ≤ n) is exact: du = f has a smooth solution whenever df = 0.

**How the definition helps.** Defining the radial homotopy operator K by integrating along rays from the center gives dK + Kd = id identically, so df = 0 yields u = Kf in one line. Global obstructions on non-contractible domains are measured exactly by de Rham cohomology.

**Wikipedia:** [Poincaré lemma](https://en.wikipedia.org/wiki/Poincar%C3%A9_lemma). It says: “In mathematics, the Poincaré lemma gives a sufficient condition for a closed differential form to be exact (while an exact form is necessarily closed). Precisely, it states that every closed p-form on an open ball in Rn is exact for p with 1 ≤ p ≤ n.”

**Sources:**

- Spivak, Calculus on Manifolds (1965)

### Saint-Venant's curl–curl compatibility characterizes symmetric strain fields locally

**Remember:** A symmetric strain ε equals (∇u + ∇u<sup>T</sup>)/2 locally iff its curl–curl incompatibility tensor inc(ε) vanishes.

*True by definition.* Rank \#6299. MSC 35N05 (Overdetermined systems of PDEs with constant coefficients), 74B05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** In 3D linear elasticity, recovering a 3-component displacement field u from a 6-component symmetric strain tensor ε via (1/2)(∇u + ∇u<sup>T</sup>) = ε is a constant-coefficient overdetermined system. Its compatibility operator is the Saint-Venant tensor inc(ε) = curl(curl ε)<sup>T</sup>.

**Problem.** Saint-Venant's compatibility theorem proves that on any simply connected domain in ℝ<sup>3</sup>, a smooth symmetric matrix field ε is the symmetric gradient of a displacement field u if and only if inc(ε) = 0.

**How the definition helps.** Expressing the antisymmetric rotation field ω = (1/2)(∇u − ∇u<sup>T</sup>) in terms of ∇ε shows that inc(ε) = 0 is literally the exactness condition d(dω) = 0, allowing line integration first for ω and then for u. Extending this exact sequence to weak L<sup>2</sup> strains forms the Calabi/elasticity complex.

**Wikipedia:** [Compatibility (mechanics)](https://en.wikipedia.org/wiki/Compatibility_%28mechanics%29). It says: “Compatibility conditions are particular cases of integrability conditions and were first derived for linear elasticity by Barré de Saint-Venant in 1864 and proved rigorously by Beltrami in 1886.”

**Sources:**

- Ciarlet, Mathematical Elasticity, Vol. I (1988)

### Hamilton–Jacobi generating functions straighten canonical particle dynamics

**Remember:** Solving ∂<sub>t</sub> S + H(q, ∇<sub>q</sub> S, t) = 0 builds a canonical transform whose transformed Hamiltonian vanishes identically.

*Makes the theorem clean to state or prove.* Rank \#183. MSC 35Q70 (PDEs in connection with mechanics of particles and systems of particles), 35F21, 70H20. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Hamilton–Jacobi equation is the first-order nonlinear PDE ∂<sub>t</sub> S + H(q, ∂<sub>q</sub> S, t) = 0 for Hamilton's principal function S(q, α, t), generating a canonical transformation from (q, p) to new coordinates (β, α) via p = ∂<sub>q</sub> S and β = ∂\_α S.

**Problem.** Jacobi's theorem: any complete integral S(q, α, t) depending on n nondegenerate constants α reduces Hamilton's 2n canonical ODEs to trivial equations α̇ = 0, β̇ = 0, integrating the mechanical system purely by differentiation and inversion.

**How the definition helps.** Choosing the generating function S to solve ∂<sub>t</sub> S + H = 0 makes the transformed Hamiltonian K = H + ∂<sub>t</sub> S vanish identically, so every new coordinate and momentum is constant in time. The hard work moves to finding separable coordinates or weak viscosity solutions after characteristics cross.

**Wikipedia:** [Hamilton–Jacobi equation](https://en.wikipedia.org/wiki/Hamilton%E2%80%93Jacobi_equation). It says: “In physics, the Hamilton–Jacobi equation, named after William Rowan Hamilton and Carl Gustav Jacob Jacobi, is an alternative formulation of classical mechanics, equivalent to other formulations such as Newton's laws of motion, Lagrangian mechanics and Hamiltonian mechanics.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1989)

### Symmetrizing binary collisions makes Boltzmann's H-functional decrease monotonically

**Remember:** Defining H(f) = ∫ f log f dx dv turns micro-reversible collisions into −¼∫(f′f′∗−ff∗)log(f′f′∗/ff∗) ≤ 0.

*True by definition.* Rank \#1868. MSC 35Q20 (Boltzmann equations), 82C40. arXiv math.AP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Boltzmann's H-functional of a nonnegative phase-space gas density f(t, x, v) is H(f) = ∬ f log f dx dv. Under the Boltzmann collision operator Q(f, f), pre- and post-collisional velocities (v, v∗) ↔︎ (v′, v′∗) are involutive symmetries preserving mass, momentum, and kinetic energy.

**Problem.** Boltzmann's H-theorem: along any smooth solution of the Boltzmann equation, dH/dt ≤ 0, with equality if and only if f is a local Maxwellian Gaussian in velocity.

**How the definition helps.** Symmetrizing the collision integral over the four permutations of (v, v∗, v′, v′∗) turns dH/dt into an integral of −(a − b)log(a/b), which is pointwise nonpositive because log is strictly increasing. The hard work moves into proving quantitative entropy–entropy-dissipation bounds that give explicit convergence rates to global equilibrium.

**Wikipedia:** [H-theorem](https://en.wikipedia.org/wiki/H-theorem). It says: “In classical statistical mechanics, the H-theorem, introduced by Ludwig Boltzmann in 1872, describes the tendency of the quantity H (defined below) to decrease in a nearly-ideal gas of molecules. The H-theorem is a natural consequence of the kinetic equation derived by Boltzmann that has come to be known as Boltzmann's equation.”

**Sources:**

- C. Cercignani, The Boltzmann Equation and Its Applications (1988)
- C. Villani, A Review of Mathematical Topics in Collisional Kinetic Theory (2002)

### The Lorenz gauge decouples Maxwell's equations into Lorentz-invariant waves

**Remember:** Writing F = dA solves two Maxwell PDEs automatically, and ∂\_μ A<sup>μ</sup> = 0 turns the rest into waves □A<sup>μ</sup> = J<sup>μ</sup>.

*True by definition.* Rank \#2955. MSC 35Q61 (Maxwell equations), 78A25. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Writing the electromagnetic field via a four-potential A<sup>μ</sup> = (φ, A) automatically satisfies div B = 0 and Faraday's law; the Lorenz gauge condition imposes the Lorentz-invariant constraint ∂\_μ A<sup>μ</sup> = 0 (c⁻²∂<sub>t</sub> φ + div A = 0).

**Problem.** In the Lorenz gauge, Maxwell's coupled first-order curl-divergence system decouples into four independent scalar wave equations □A<sup>μ</sup> = J<sup>μ</sup>, immediately giving retarded-potential solutions and finite speed c.

**How the definition helps.** Quotienting out the gauge freedom A<sup>μ</sup> ↦ A<sup>μ</sup> + ∂<sup>μ</sup> f lets one pick f solving □f = −∂\_μ A<sup>μ</sup> to cancel the mixed gradient term ∂<sup>μ</sup>(∂\_ν A<sup>ν</sup>) identically, leaving pure d'Alembertians. The hard work shifts to charge conservation ∂\_μ J<sup>μ</sup> = 0 ensuring the gauge condition propagates in time.

**Wikipedia:** [Lorenz gauge condition](https://en.wikipedia.org/wiki/Lorenz_gauge_condition). It says: “In electromagnetism, the Lorenz gauge condition or Lorenz gauge (after Ludvig Lorenz) is a partial gauge fixing of the electromagnetic vector potential by requiring ⁠∂μAμ=0⁠. The condition is Lorentz invariant.”

**Sources:**

- J. D. Jackson, Classical Electrodynamics (1999)

### The 2D stream function satisfies incompressibility identically via u = ∇⊥ψ

**Remember:** Setting u = (∂<sub>y</sub> ψ, −∂<sub>x</sub> ψ) enforces div u = 0 identically and turns 2D Euler/Navier–Stokes into scalar vorticity −Δψ = ω.

*True by definition.* Rank \#2696. MSC 35Q30 (Navier-Stokes equations), 35Q31, 76D05. arXiv math.AP, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a planar incompressible velocity field u = (u₁, u₂) on a simply connected domain, the stream function is the scalar potential ψ satisfying u₁ = ∂<sub>y</sub> ψ and u₂ = −∂<sub>x</sub> ψ. Its negative Laplacian −Δψ equals the scalar vorticity ω = ∂<sub>x</sub> u₂ − ∂<sub>y</sub> u₁.

**Problem.** In 2D incompressible Euler or Navier–Stokes flow, replacing u by ∇⊥ψ eliminates both the divergence constraint and the pressure, reducing the system to one scalar advection-diffusion PDE ∂<sub>t</sub> ω + (∇⊥ψ·∇)ω = νΔω coupled to −Δψ = ω.

**How the definition helps.** Mixed partial derivatives cancel identically so div(∇⊥ψ) = 0 by definition, and taking the curl kills ∇p so pressure vanishes without solving a saddle-point constraint. The hard work shifts to elliptic Calderón–Zygmund bounds recovering ∇u from ω = −Δψ.

**Wikipedia:** [Stream function](https://en.wikipedia.org/wiki/Stream_function). It says: “The two-dimensional (or Lagrange) stream function, introduced by Joseph Louis Lagrange in 1781, is defined for incompressible (divergence-free), two-dimensional flows.”

**Sources:**

- A. J. Majda and A. L. Bertozzi, Vorticity and Incompressible Flow (2002)

### The Klein–Gordon operator builds Lorentz-covariant hyperbolic quantum waves

**Remember:** Quantizing E² = p²c² + m²c⁴ gives (□ + m²)φ = 0, a Lorentz-invariant wave PDE with finite speed and conserved energy.

*True by definition.* Rank \#1869. MSC 35Q40 (PDEs in connection with quantum mechanics), 35L05. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Klein–Gordon equation is the linear second-order hyperbolic PDE (∂<sub>t</sub>² − c²Δ + (mc²/ℏ)²)φ = 0 obtained by replacing energy and momentum in the relativistic relation E² = p²c² + m²c⁴ by iℏ∂<sub>t</sub> and −iℏ∇.

**Problem.** Because the d'Alembertian □ = ∂<sub>t</sub>² − c²Δ is invariant under Lorentz transformations, Klein–Gordon solutions obey strict causal finite propagation speed c and conserve positive energy ∫(\|∂<sub>t</sub> φ\|² + c²\|∇φ\|² + m²\|φ\|²) dx.

**How the definition helps.** Keeping the Lorentz-invariant Minkowski quadratic form in the principal symbol builds relativistic causality and dispersion ω(ξ) = √(c²\|ξ\|² + m²) straight into the PDE. The hard work moves to nonlinear Klein–Gordon long-time decay where mass creates dispersive O(t<sup>−d/2</sup>) decay.

**Wikipedia:** [Klein–Gordon equation](https://en.wikipedia.org/wiki/Klein%E2%80%93Gordon_equation). It says: “Mathematically, it is a linear second-order hyperbolic partial differential equation that is manifestly Lorentz covariant and can be viewed as the wave equation form of the relativistic energy–momentum relation.”

**Sources:**

- C. D. Sogge, Lectures on Non-Linear Wave Equations (2008)

### The eikonal equation extracts geometric optical rays from high-frequency waves

**Remember:** Matching the k² phase term of Helmholtz waves yields \|∇S\| = n(x), whose characteristics are Fermat's light rays.

*Makes the theorem clean to state or prove.* Rank \#1540. MSC 35Q60 (PDEs in connection with optics and electromagnetic theory), 35F21, 78A05. arXiv math.AP, physics.optics. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The classical eikonal equation is the nonlinear first-order PDE \|∇S(x)\| = n(x) for the optical phase S in a medium of refractive index n(x) &gt; 0, arising at leading order O(k²) when inserting u = a e<sup>ikS</sup> into the Helmholtz or Maxwell equations.

**Problem.** Characteristics of the eikonal equation obey Fermat's principle of stationary optical length, linking wave optics directly to geometric ray tracing and providing unique global viscosity solutions across caustics.

**How the definition helps.** Separating the leading high-frequency gradient \|∇S\|² from lower-order amplitude derivatives reduces a second-order oscillatory wave PDE to a first-order Hamilton–Jacobi equation whose Hamiltonian flow is literal light-ray propagation. The hard work moves to viscosity solutions where rays cross and diffractive corrections at caustics.

**Wikipedia:** [Eikonal equation](https://en.wikipedia.org/wiki/Eikonal_equation). It says: “The classical eikonal equation in geometric optics is a differential equation of the form where x lies in an open subset of ℝn, n(x) is a positive function, ∇ denotes the gradient, and \|⋅\| is the Euclidean norm. Eikonal equations provide a link between physical (wave) optics and geometric (ray) optics.”

**Sources:**

- L. C. Evans, Partial Differential Equations (2010)

### Poynting's energy flux gives L² uniqueness and finite speed for Maxwell's PDEs

**Remember:** Defining energy ½(\|E\|²+\|B\|²) and Poynting flux E×B turns curl identities into an exact conservation law proving uniqueness.

*True by definition.* Rank \#3515. MSC 35Q61 (Maxwell equations), 78A25. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For electromagnetic fields (E, B), the energy density is u = ½(ε₀\|E\|² + μ₀⁻¹\|B\|²) and the Poynting vector is S = μ₀⁻¹ E × B.

**Problem.** Poynting's theorem: smooth solutions of Maxwell's equations satisfy ∂<sub>t</sub> u + div S = −J·E, immediately yielding L² energy conservation, continuous dependence on initial data, uniqueness, and finite propagation speed c.

**How the definition helps.** Dotting Faraday's and Ampère's equations with B and E triggers the vector identity B·curl E − E·curl B = div(E × B), collapsing the curl operators into a pure divergence. The hard work goes into boundary trace spaces H(curl) for discontinuous media and conducting cavities.

**Wikipedia:** [Poynting's theorem](https://en.wikipedia.org/wiki/Poynting%27s_theorem). It says: “In electrodynamics, Poynting's theorem is a statement of conservation of energy for electromagnetic fields that was developed by British physicist John Henry Poynting. It states that in a given volume, the stored energy changes at a rate given by the work done on the charges within the volume, minus the rate at which energy leaves the volume.”

**Sources:**

- P. Monk, Finite Element Methods for Maxwell's Equations (2003)

### A velocity potential reduces irrotational incompressible flow to Laplace's PDE

**Remember:** Writing u = ∇φ makes curl u = 0 automatic and turns incompressible Euler into Laplace's PDE Δφ = 0 plus Bernoulli's law.

*True by definition.* Rank \#4194. MSC 35Q31 (Euler equations), 76B03. arXiv math.AP, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A potential (irrotational) flow is a velocity field written as the gradient u = ∇φ of a scalar velocity potential φ.

**Problem.** For incompressible potential flow, mass conservation div u = 0 becomes Laplace's equation Δφ = 0, and Euler's momentum equation integrates explicitly to unsteady Bernoulli's law ∂<sub>t</sub> φ + ½\|∇φ\|² + p/ρ = C(t).

**How the definition helps.** Since curl(∇φ) = 0 identically, the nonlinear advection term (u·∇)u collapses into ½∇\|∇φ\|², turning every term of Euler's equation into a pure gradient that integrates immediately to a scalar identity. The hard work goes into boundary layers and free-surface water-wave dynamics where φ satisfies nonlinear boundary conditions.

**Wikipedia:** [Potential flow](https://en.wikipedia.org/wiki/Potential_flow). It says: “Potential flow describes the velocity field as the gradient of a scalar function: the velocity potential. The irrotationality of a potential flow is due to the curl of the gradient of a scalar always being equal to zero. In the case of an incompressible flow the velocity potential satisfies Laplace's equation, and potential theory is applicable.”

**Sources:**

- A. J. Chorin and J. E. Marsden, A Mathematical Introduction to Fluid Mechanics (1993)

### Telegrapher's equations yield distortionless finite-speed signal transmission

**Remember:** Balancing line inductance and leakage via RC = GL cancels dispersion in telegrapher's PDE, sending damped undistorted pulses.

*True by definition.* Rank \#4576. MSC 35Q94 (PDEs in connection with information and communication), 35L10, 78A55. arXiv math.AP, eess.SP. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Heaviside's telegrapher's equations are the coupled linear PDEs ∂<sub>x</sub> V = −L∂<sub>t</sub> I − RI and ∂<sub>x</sub> I = −C∂<sub>t</sub> V − GV for voltage V and current I along a transmission line, combining into the damped wave equation LC∂<sub>t</sub>² V + (RC + GL)∂<sub>t</sub> V + RGV = ∂<sub>x</sub>² V.

**Problem.** Heaviside's distortionless condition RC = GL factors the damped wave operator via V(x, t) = e<sup>−(R/L)t</sup>W(x, t) into the pure undamped wave equation ∂<sub>t</sub>² W = (LC)⁻¹∂<sub>x</sub>² W, so arbitrary signals propagate at constant speed (LC)<sup>-1/2</sup> without dispersion.

**How the definition helps.** When RC = GL, the quadratic damping discriminant (RC − GL)² vanishes identically, so exponential attenuation removes both lower-order terms at once and leaves d'Alembert's dispersionless wave operator. The hard work goes into engineering loading coils to raise L without introducing excessive attenuation.

**Wikipedia:** [Telegrapher's equations](https://en.wikipedia.org/wiki/Telegrapher%27s_equations). It says: “The telegrapher's equations (or telegraph equations) are a set of two coupled, linear partial differential equations that model voltage and current along a linear electrical transmission line. The equations come from Oliver Heaviside”

**Sources:**

- R. Courant and D. Hilbert, Methods of Mathematical Physics, Vol. II (1962)

### Subharmonic functions make elliptic comparison and Perron envelopes immediate

**Remember:** Defining subharmonicity by staying below harmonic competitors on balls makes maximum principles instant.

*True by definition.* Rank \#1697. MSC 35R45 (Partial differential inequalities and systems of partial differential inequalities), 31B05, 35B50. arXiv math.AP, math.CV. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An upper semicontinuous function u on Ω is subharmonic (generalizing Δu ≥ 0) if on every closed ball B ⊂ Ω, u ≤ h on B whenever h is harmonic on B with u ≤ h on ∂B (equivalently u(x) stays below its spherical averages).

**Problem.** Every subharmonic function satisfies the strong maximum principle, and taking the pointwise supremum of all subharmonic functions lying below boundary data g produces Perron's harmonic candidate solving the Dirichlet problem on every regular domain.

**How the definition helps.** Building harmonic comparison right into the definition makes subharmonicity closed under pointwise suprema and harmonic replacement on balls, so Perron's upper envelope is harmonic almost by definition. The hard work moves to constructing boundary barriers verifying continuity at ∂Ω.

**Wikipedia:** [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “In the same way, if the values of a subharmonic function are no larger than the values of a harmonic function on the boundary of a ball, then the values of the subharmonic function are no larger than the values of the harmonic function also inside the ball.”

**Sources:**

- D. Gilbarg and N. S. Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Sobolev inequalities trade weak derivatives for higher integrability in PDEs

**Remember:** Controlling ‖u‖\_{L<sup>p\*</sup>} by ‖∇u‖<sub>L<sup>p</sup></sub> embeds W<sup>1,p</sup> into higher Lebesgue spaces so nonlinear PDE terms stay finite.

*Makes the theorem clean to state or prove.* Rank \#724. MSC 35A23 (Inequalities applied to PDEs involving derivatives, differential and integral operators, or integrals), 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For 1 ≤ p &lt; n and Sobolev conjugate p\* = np/(n − p), the Gagliardo–Nirenberg–Sobolev inequality bounds ‖u‖\_{L<sup>p\*</sup>(ℝⁿ)} ≤ C‖∇u‖<sub>L<sup>p</sup>(ℝⁿ)</sub>; for p &gt; n, Morrey's inequality embeds W<sup>1,p</sup> into Hölder space C<sup>0,1−n/p</sup>.

**Problem.** Sobolev embeddings control nonlinear power terms ∫\|u\|<sup>q</sup> and bootstrap weak PDE solutions from L² energy estimates up to bounded and classical smooth solutions.

**How the definition helps.** Scaling invariance fixes the exact gain p\* = np/(n − p), turning one weak derivative into strictly higher integrability in one step; proving the inequality uses the fundamental theorem of calculus and Loomis–Whitney or Riesz potentials.

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality). It says: “In mathematics, especially mathematical analysis, the Sobolev inequalities are a class of inequalities relating norms including those of Sobolev spaces. They are used to prove the Sobolev embedding theorem, which gives inclusions between certain Sobolev spaces, and the Rellich–Kondrachov theorem which gives slightly stronger conditions under which some Sobolev spaces are compactly embedded in others.”

**Sources:**

- Adams &amp; Fournier, Sobolev Spaces (2003)

### Principal symbols turn operator composition into polynomial multiplication

**Remember:** Replacing top-order derivatives ∂ⱼ by ξⱼ gives a homogeneous polynomial whose product tracks operator composition.

*True by definition. Confidence: medium.* Rank \#979. MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The symbol of a linear differential operator with smooth coefficients is a polynomial in variables ξⱼ. To get it, write the coefficients on the left and replace each derivative ∂ⱼ by ξⱼ. The principal symbol of an operator of order m is the part of the symbol of degree m.

**Problem.** For operators of orders m and n, the degree m + n part of the composition symbol equals the product of the principal symbols.

**How the definition helps.** In a composition, a product-rule term in which a derivative hits a coefficient has degree below m + n, so the top degree sees only the product of the leading terms. The full symbols need extra terms for those differentiated coefficients.

**nLab:** [symbol of a differential operator](https://ncatlab.org/nlab/show/symbol+of+a+differential+operator). It says: “the principal symbol is the highest degree homogeneous component of the symbol.”

**Sources:** none listed.

### Wave front sets say when two distributions can be multiplied

**Remember:** Tracking both singular point x and non-decaying frequency cone ξ lets u·v exist whenever WF(u) + WF(v) avoids 0.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1103. MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs), 46F10. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The wave front set of a distribution lists the pairs (x,k), a point and a nonzero covector, where the distribution fails to be smooth near x in direction k. To test a pair, multiply the distribution by a smooth compactly supported cutoff equal to one near x. The pair is left out when, for some cutoff, the Fourier transform of the product decays faster than every power in an open cone around k.

**Problem.** By Hörmander’s criterion, two distributions have a well-defined product when no point carries a covector k in one wave front set and −k in the other.

**How the definition helps.** The product is the restriction of the tensor product to the diagonal, and that restriction is blocked only by pairs of covectors (k, −k) that sum to zero. Hörmander’s pullback theorem allows the restriction exactly when no such pair occurs.

**nLab:** [product of distributions](https://ncatlab.org/nlab/show/product+of+distributions), [Hörmander's criterion](https://ncatlab.org/nlab/show/H%C3%B6rmander%27s+criterion). It says: “the condition that the product of two distributions is well defined is that for each wave vector direction in the wave front set of one of the two distributions, the opposite direction must not be an element”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I, Acta Mathematica 127 (1971) 79–183](https://doi.org/10.1007/BF02392052)

### Normal form lets Cauchy–Kovalevskaya solve analytic PDEs by power series

**Remember:** Isolating ∂ₜᵏu in terms of lower time derivatives determines every Taylor coefficient recursively from Cauchy data.

*Rules out counterexamples.* Rank \#2151. MSC 35A10 (Cauchy-Kovalevskaya theorems). arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An analytic equation of order k is in normal form when it solves for the pure k-th time derivative. The right side may use derivatives of total order at most k but time order below k. So each time coefficient of a power series solution is fixed by earlier ones.

**Problem.** An analytic equation in this normal form has a unique local analytic solution for analytic initial time derivatives through order k minus one.

**How the definition helps.** Normal form fixes the coefficients, and the Cauchy–Kovalevskaya theorem proves that the series converges. The heat equation is not in normal form, since its time order is below its spatial order. For initial profile 1/(1 − x), its j-th time coefficient at zero is (2j)!/j!, so the series diverges for every t ≠ 0.

**Wikipedia:** [Cauchy–Kovalevskaya theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Kovalevskaya_theorem). It says: “However this formal power series does not converge for any non-zero values of t”

**Sources:** none listed.

### Hille–Yosida resolvent bounds turn linear evolution PDEs into abstract ODEs

**Remember:** Densely defined operators with ‖(λ − A)⁻¹‖ ≤ 1/λ generate C₀-semigroups, solving u′ = Au like e<sup>tA</sup>u₀.

*Makes the theorem clean to state or prove.* Rank \#3363. MSC 35A24 (Methods of ordinary differential equations applied to PDEs), 47D06. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A C₀-semigroup is a strongly continuous family of bounded operators T(t) (t ≥ 0) with T(0) = I and T(t + s) = T(t)T(s), generated by Au = lim<sub>t→0⁺</sub>(T(t)u − u)/t. The Hille–Yosida condition requires ‖(λI − A)⁻¹‖ ≤ 1/λ for all λ &gt; 0.

**Problem.** The Hille–Yosida theorem proves that a closed, densely defined operator A generates a contraction C₀-semigroup if and only if (0, ∞) lies in its resolvent set with ‖(λ − A)⁻¹‖ ≤ 1/λ, solving parabolic and hyperbolic PDEs uniformly.

**How the definition helps.** Casting a PDE as an abstract Banach-space ODE u′ = Au reduces time-dependent well-posedness to a single time-independent elliptic resolvent bound; Yosida's bounded approximations A\_λ = λA(λ − A)⁻¹ carry the convergence proof.

**Wikipedia:** [Hille–Yosida theorem](https://en.wikipedia.org/wiki/Hille%E2%80%93Yosida_theorem). It says: “In functional analysis in mathematics, the Hille–Yosida theorem characterizes the generators of strongly continuous one-parameter semigroups of linear operators on Banach spaces.”

**Sources:**

- Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (1983)

### A parametrix inverts an operator modulo smoothing to prove regularity

**Remember:** Solving QP = I + R with R smoothing is far easier than inverting P, yet still forces u smooth whenever Pu is.

*True by definition.* Rank \#2346. MSC 35A17 (Parametrices in context of PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let P be a linear differential operator with smooth coefficients. A local left parametrix for P is an operator Q that keeps smooth functions smooth and inverts P up to a smoothing error. That is, QP = I + R, where R turns every distribution (generalized function) into a smooth function.

**Problem.** If P has a local left parametrix and Pu is smooth in an open set, the distribution u is smooth there. Every elliptic P has one, where elliptic means that the top-order polynomial in the derivative variables never vanishes in a nonzero real direction.

**How the definition helps.** Locally, u = Q(Pu) − Ru, and both terms are smooth: the first because Q keeps Pu smooth, the second because R smooths. The real work is building Q for an elliptic P from the nonvanishing top-order polynomial.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “and a is elliptic, then Tₐ has a parametrix.”

**Sources:**

- [Shiqi Ma, Lecture notes for pseudodifferential operators and microlocal analysis (2021).](https://arxiv.org/abs/2107.12839v1)

### Faedo–Galerkin projections build weak PDE solutions from finite-dimensional ODEs

**Remember:** Restricting a weak PDE to nested finite subspaces gives ODEs whose uniform energy bounds pass to weak limits.

*Makes the theorem clean to state or prove.* Rank \#4017. MSC 35A35 (Theoretical approximation in context of PDEs), 35A01, 35D30. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an orthogonal basis {w<sub>k</sub>} of a separable Hilbert space V, the m-th Galerkin approximation u<sub>m</sub>(t) = ∑<sub>k=1</sub><sup>m</sup> c<sub>k</sub>(t) w<sub>k</sub> satisfies the weak PDE tested only against w<sub>1</sub>, …, w<sub>m</sub>.

**Problem.** Because u<sub>m</sub> itself is an admissible test function, the finite-dimensional ODE inherits the exact PDE energy bound uniformly in m, yielding weak global existence for parabolic, hyperbolic, and Navier–Stokes equations.

**How the definition helps.** Testing the projected ODE with u<sub>m</sub> mirrors the formal PDE energy estimate with zero justification headaches, so weak compactness extracts a limit immediately; passing to the limit inside nonlinear terms requires Aubin–Lions compactness.

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “Galerkin methods are a family of methods for converting a continuous operator problem, such as a differential equation, commonly in a weak formulation, to a discrete problem by applying linear constraints determined by finite sets of basis functions.”

**Sources:**

- Evans, Partial Differential Equations (2010)

### Singular support pinpoints exactly where a PDE distribution fails to be smooth

**Remember:** Excising the largest smooth open set defines sing supp(u), letting pseudolocality read sing supp(Pu) ⊂ sing supp(u).

*True by definition.* Rank \#4383. MSC 35A21 (Singularity in context of PDEs), 46F10. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The singular support sing supp(u) of a distribution u on Ω is the complement of the largest open subset of Ω on which u coincides with a C<sup>∞</sup> smooth function.

**Problem.** Every differential and pseudodifferential operator is pseudolocal: sing supp(Pu) ⊂ sing supp(u), and P is hypoelliptic if and only if equality holds for every distribution u.

**How the definition helps.** Replacing pointwise differentiability by the closed bad set sing supp(u) turns local regularity and hypoellipticity into clean set inclusions; proving the reverse inclusion sing supp(u) ⊂ sing supp(Pu) shifts the work to parametrices.

**Wikipedia:** [Support (mathematics)](https://en.wikipedia.org/wiki/Support_%28mathematics%29). It says: “In Fourier analysis in particular, it is interesting to study the singular support of a distribution. This has the intuitive interpretation as the set of points at which a distribution fails to be a smooth function.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators I (1983)

### An adjoint L² a priori estimate guarantees weak PDE solutions

**Remember:** Bounding ‖φ‖ ≤ C‖P\*φ‖ for the formal adjoint P\* turns Hahn–Banach into weak solvability of Pu = f.

*True by definition. Confidence: medium.* Rank \#9489. MSC 35A01 (Existence problems for PDEs: global existence, local existence, non-existence), 46A22. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let P be a linear differential operator with smooth coefficients on an open set Ω. Its formal adjoint P\* satisfies ⟨Pψ, φ⟩ = ⟨ψ, P\*φ⟩ for all smooth ψ and φ with compact support in Ω. A function u ∈ L²(Ω) is a weak solution of Pu = f when ⟨u, P\*φ⟩ = ⟨f, φ⟩ for every such φ.

**Problem.** Suppose ‖φ‖ ≤ C‖P\*φ‖ in L²(Ω) for every smooth φ with compact support in Ω. Then for every f ∈ L²(Ω) there is a weak solution u of Pu = f with ‖u‖ ≤ C‖f‖.

**How the definition helps.** A weak solution needs only a functional on the range of P\*, and the estimate makes P\*φ ↦ ⟨f, φ⟩ bounded there by C‖f‖. Extending it to the closure and applying the Riesz representation theorem gives u with ⟨u, P\*φ⟩ = ⟨f, φ⟩ and ‖u‖ ≤ C‖f‖. A classical solution would need derivatives of u, so the weak definition moves all the work into the estimate.

**Wikipedia:** [Malgrange–Ehrenpreis theorem](https://en.wikipedia.org/wiki/Malgrange%E2%80%93Ehrenpreis_theorem). It says: “The original proofs of Malgrange and Ehrenpreis did not use explicit constructions as they used the Hahn–Banach theorem.”

**Sources:**

- [L. Hörmander, On the theory of general partial differential operators, Acta Mathematica, 1955](https://doi.org/10.1007/bf02392492)

### Moser–Trudinger exponential bounds rescue the borderline Sobolev space W<sup>1,n</sup>

**Remember:** At critical p = n where L<sup>∞</sup> fails, bounding ∫exp(α\|u\|<sup>n/(n−1)</sup>) controls exponential PDEs like Liouville's.

*Rules out counterexamples.* Rank \#9490. MSC 35A23 (Inequalities applied to PDEs involving derivatives, differential and integral operators, or integrals), 35B33. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** At the borderline exponent p = n, W₀<sup>1,n</sup>(Ω) fails to embed into L<sup>∞</sup>(Ω) (containing log log(1/\|x\|)). The Moser–Trudinger inequality bounds ∫\_Ω exp(α \|u\|<sup>n/(n−1)</sup>) dx ≤ C\|Ω\| whenever ‖∇u‖<sub>L<sup>n</sup></sub> ≤ 1 and α ≤ α<sub>n</sub>.

**Problem.** Moser–Trudinger bounds make exponential-nonlinearity PDEs such as the 2D Gaussian curvature and Liouville equations variational and coercive up to the sharp threshold α<sub>n</sub>.

**How the definition helps.** Replacing broken L<sup>∞</sup> bounds with exponential Orlicz integrability salvages sharp control at the critical dimension p = n; Moser's sharp constant proof uses symmetric decreasing rearrangement to reduce to a 1D radial integral.

**Wikipedia:** [Trudinger's theorem](https://en.wikipedia.org/wiki/Trudinger%27s_theorem). It says: “In mathematical analysis, Trudinger's theorem or the Trudinger inequality (also sometimes called the Moser–Trudinger inequality) is a result of functional analysis on Sobolev spaces. It provides an inequality between a certain Sobolev space norm and an Orlicz space norm of a function.”

**Sources:**

- Moser, A sharp form of an inequality by N. Trudinger, Indiana Univ. Math. J. (1971)

### Minimizing on the Nehari manifold produces unconstrained PDE solutions

**Remember:** The Nehari set {u ≠ 0: J′(u)\[u\] = 0} makes every local constrained minimizer a full critical point of J.

*True by definition.* Rank \#10635. MSC 35A15 (Variational methods applied to PDEs), 35B38. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a twice continuously differentiable energy J on a real Banach space, the Nehari set holds the nonzero u with J′(u)\[u\] = 0. These are the points where J is stationary along their own ray t ↦ tu at t = 1.

**Problem.** Suppose u minimizes J locally on the Nehari set and the second derivative of t ↦ J(tu) at t = 1 is nonzero. Then J′(u) vanishes in every direction.

**How the definition helps.** In the direction u, J′(u) vanishes, but the derivative of the constraint J′(u)\[u\] equals the nonzero second derivative of t ↦ J(tu) at 1. So the Lagrange multiplier rule applies, and testing it on u forces the multiplier to be zero.

**Wikipedia:** [Nehari manifold](https://en.wikipedia.org/wiki/Nehari_manifold). It says: “Solutions are precisely the critical points for the energy functional”

**Paper or page:** [Nehari-type ground state solutions for asymptotically periodic bi-harmonic Kirchhoff-type problems in ℝᴺ](https://arxiv.org/abs/2501.11693v3). It says: “then u₀ is a critical point of J.”

**Sources:** none listed.

### Legendrian 1-jet solutions are swept out by contact characteristics

**Remember:** Lifting a first-order PDE to Legendrian submanifolds in {F = 0} makes characteristic flows stay tangent.

*True by definition.* Rank \#9491. MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs), 53D10, 35F20. arXiv math.AP, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A generalized solution of a first-order equation F(x, ∂z/∂x, z) = 0 is a Legendrian submanifold of the 1-jet space lying in {F = 0}. J¹ℝⁿ has coordinates (x, p, z) and contact form α = dz − Σ pᵢ dxᵢ, and Legendrian means n-dimensional with α vanishing on it. A classical solution u gives the Legendrian 1-jet graph {(x, du(x), u(x))}.

**Problem.** Let X be the contact vector field with α(X) = F, whose flow preserves the hyperplanes α = 0. Then X is tangent to every Legendrian inside {F = 0}, so generalized solutions are swept out by integral curves of X, the characteristics of Cauchy’s method.

**How the definition helps.** A contact field is tangent to a Legendrian exactly when its contact Hamiltonian α(X) vanishes on it. Here α(X) = F, and F vanishes on every Legendrian inside {F = 0}, so X is tangent to each of them. A submanifold to which X is tangent is swept out by integral curves of X.

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “Sophus Lie's idea was to lift the equation to 1-jet space J¹(ℝⁿ, ℝ), in which the equation F(x, y, z) = 0 specifies a 2n-dimensional hypersurface, and the problem reduces to finding Legendrian submanifolds within this hypersurface.”

**Sources:**

- [V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Graduate Texts in Mathematics 60, Springer, 1989](https://doi.org/10.1007/978-1-4757-2063-1)

### Analytic hypoellipticity characterizes PDEs that force real-analytic solutions

**Remember:** Calling P analytically hypoelliptic when Pu ∈ C<sup>ω</sup> forces u ∈ C<sup>ω</sup> frames Petrovsky's analytic elliptic theorem cleanly.

*True by definition.* Rank \#10913. MSC 35A20 (Analyticity in context of PDEs), 35H10. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A partial differential operator P on U ⊂ ℝⁿ is analytically hypoelliptic if for every distribution u on any open V ⊂ U, real-analyticity of Pu implies u is real-analytic on V.

**Problem.** Every linear elliptic operator with real-analytic coefficients is analytically hypoelliptic, solving Hilbert's nineteenth problem in the linear case (Petrovsky–Morrey–Nirenberg).

**How the definition helps.** Testing analyticity locally via Pu ∈ C<sup>ω</sup> ⇒ u ∈ C<sup>ω</sup> cleanly separates analytic regularity from boundary behavior and distinguishes elliptic operators from non-analytic hypoelliptic ones like the heat operator; bounding all derivatives by C<sup>k</sup> k! carries the work.

**Wikipedia:** [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “In the theory of partial differential equations, a partial differential operator P defined on an open subset U⊂ℝn is called hypoelliptic if for every distribution u defined on an open subset V⊂U such that Pu is C∞ (smooth), u must also be C∞. If this assertion holds with C∞ replaced by real-analytic, then P is said to be analytically hypoelliptic.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators I (1983)

### Noncharacteristic hypersurfaces yield Holmgren's distribution uniqueness theorem

**Remember:** When the principal symbol never vanishes on the conormal to Σ, analytic-coefficient solutions vanish across Σ.

*Rules out counterexamples.* Rank \#10636. MSC 35A02 (Uniqueness problems for PDEs: global uniqueness, local uniqueness, non-uniqueness), 35A10. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let P be a linear differential operator with real analytic coefficients on an open set Ω ⊆ ℝⁿ. Its principal symbol is its top-order part, with each derivative ∂ⱼ replaced by a variable ξⱼ. A C¹ hypersurface Σ is noncharacteristic when the principal symbol is nonzero at every nonzero covector ξ that vanishes on the tangent space of Σ.

**Problem.** If Pu = 0 for a distribution u, and u vanishes on one side of a noncharacteristic surface, then u vanishes near that surface. In particular, a noncharacteristic Cauchy problem has at most one solution, even among nonanalytic solutions.

**How the definition helps.** Noncharacteristic surfaces let Cauchy–Kovalevskaya solve the adjoint equation P\*v = q, for any polynomial q, near nearby analytic surfaces. Pairing u with these v, and the density of polynomials, then forces u = 0 near Σ. Cauchy–Kovalevskaya alone gives uniqueness only among analytic solutions, but Holmgren's statement covers every distribution. On a characteristic surface the claim fails: for P = ∂ₓ and Σ = {y = 0}, the Heaviside step u = H(y) solves Pu = 0 and vanishes for y &lt; 0.

**Wikipedia:** [Holmgren's uniqueness theorem](https://en.wikipedia.org/wiki/Holmgren%27s_uniqueness_theorem). It says: “Let u be a distribution in Ω such that Pu=0 in Ω. If u vanishes in Ω₋, then it vanishes in an open neighborhood of Σ.”

**Sources:** none listed.

### Subtracting retarded and advanced Green operators removes sources

**Remember:** The causal propagator G⁺ − G⁻ subtracts future and past wave inverses so every source yields a free wave.

*True by definition.* Rank \#6553. MSC 35A08 (Fundamental solutions to PDEs), 53C50. arXiv math-ph, gr-qc. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a linear wave operator P, a Green operator G satisfies PGf = f and GPf = f for smooth compactly supported f. The retarded one puts Gf in the causal future of the source, and the advanced one in its past. The causal propagator is the retarded Green operator minus the advanced one.

**Problem.** For a wave operator with both Green operators, the causal propagator sends every smooth compactly supported source to a solution with zero source.

**How the definition helps.** By linearity, P sends the difference of the two responses to f − f = 0. The work lies in constructing both Green operators with the stated supports.

**nLab:** [causal propagator](https://ncatlab.org/nlab/show/causal+propagator). It says: “If the advanced/retarded Green functions Gₚ± exists, then the difference Gₚ ≔ Gₚ,₊ − Gₚ,₋ is called the causal Green function.”

**Sources:** none listed.

### De Giorgi classes derive Hölder regularity from Caccioppoli energy inequalities alone

**Remember:** Requiring energy decay for every truncation (u − k)₊ strips away the PDE and forces Hölder continuity directly.

*Makes the theorem clean to state or prove.* Rank \#1955. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A function u in H¹ lies in a De Giorgi class with constant γ when each truncation (u − k)₊ = max(u − k, 0) obeys a Caccioppoli inequality. On concentric balls of radii ρ &lt; R, this bounds ∫\|∇(u − k)₊\|² on the small ball by γ(R − ρ)⁻² ∫(u − k)₊² on the large one. No equation appears in the definition.

**Problem.** If u and −u both lie in a De Giorgi class, then u is locally Hölder continuous. The Hölder exponent depends only on the dimension and on γ.

**How the definition helps.** De Giorgi's proof uses the equation only through these Caccioppoli inequalities, so the class keeps exactly what the proof needs. Testing a divergence-form equation with bounded measurable coefficients against η²(u − k)₊, with η a cut-off, puts its solutions in the class. The work goes into De Giorgi's iteration over rising levels and shrinking balls, which gives a bound and then a decay of oscillation.

**Wikipedia:** [Ennio De Giorgi](https://en.wikipedia.org/wiki/Ennio_De_Giorgi). It says: “De Giorgi proved that solutions of uniformly elliptic second-order equations of divergence form, with only measurable coefficients, were Hölder continuous.”

**Paper or page:** [Elliptic equations with a singular drift from a weak Morrey space](https://arxiv.org/abs/2208.10909). It says: “Assume ±u ∈ DG(Ω). Then there exists μ ∈ (0,1) depending only on n, q, γ such that u ∈ C<sup>μ</sup><sub>loc</sub>(Ω)”

**Sources:** none listed.

### Distance-weighted Hölder norms yield interior Schauder estimates on any domain

**Remember:** Weighting k-th derivatives by boundary distance dₓᵏ makes Schauder C²˒ᵅ bounds invariant under ball rescaling.

*Makes the theorem clean to state or prove.* Rank \#5606. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35B45, 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The weighted interior norm multiplies each k-th derivative of u at x by dₓᵏ, where dₓ is the distance from x to the boundary. The Hölder quotient of the second derivatives gets the smaller distance to the power 2 + α. So every term keeps its size when the domain is dilated.

**Problem.** Let L be uniformly elliptic, with its ellipticity constant and the weighted Hölder norms of its coefficients controlled by one constant Λ. Then a bounded solution in C²,ᵅ of Lu = f on any open set has weighted 2 + α norm at most C(sup\|u\| + weighted norm of f), with C = C(n, α, Λ).

**How the definition helps.** The weights scale like the derivatives, so an estimate on unit balls holds on balls of every radius. Covering the domain by balls of radius a fixed fraction of dₓ gives the estimate everywhere. Unweighted norms need a new constant for each compact subdomain.

**Wikipedia:** [Schauder estimates](https://en.wikipedia.org/wiki/Schauder_estimates). It says: “For the interior estimates, the norms are weighted by the distance to the boundary dₓ = d(x, ∂Ω) raised to the same power as the derivative”

**Sources:**

- [J. Schauder, Über lineare elliptische Differentialgleichungen zweiter Ordnung, Mathematische Zeitschrift 38 (1934) 257–282](https://doi.org/10.1007/bf01170635)

### Alexandrov's moving planes force symmetry of positive elliptic and curvature PDEs

**Remember:** Sliding a reflecting hyperplane and comparing u with its reflection via Hopf's lemma proves radial symmetry.

*Makes the theorem clean to state or prove.* Rank \#4767. MSC 35B06 (Symmetries, invariants, etc. in context of PDEs), 35B07, 35B50. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The method of moving planes slides a hyperplane T\_λ = {x₁ = λ} into a symmetric domain Ω and compares u(x) with its reflection u\_λ(x) across T\_λ on the cap Σ\_λ.

**Problem.** By Alexandrov's soap-bubble theorem and Gidas–Ni–Nirenberg, every positive solution of −Δu = f(u) vanishing on the boundary of a ball (and every closed embedded constant-mean-curvature hypersurface) is radially symmetric.

**How the definition helps.** Because the difference u\_λ − u solves a linear elliptic PDE on the thin cap Σ\_λ, the narrow-domain maximum principle starts the plane moving and Hopf's boundary lemma prevents it from stopping before the center of symmetry.

**Wikipedia:** [Alexandrov's soap bubble theorem](https://en.wikipedia.org/wiki/Alexandrov%27s_soap_bubble_theorem). It says: “Alexandrov's soap bubble theorem is a mathematical theorem from geometric analysis that characterizes a sphere through the mean curvature. In his proof he introduced the method of moving planes, which was used after by many mathematicians successfully in geometric analysis.”

**Sources:**

- Gidas, Ni &amp; Nirenberg, Symmetry and related properties via the maximum principle, Comm. Math. Phys. (1979)

### The Sobolev conjugate p\* = np/(n − p) marks the critical scaling exponent of PDEs

**Remember:** Dilation invariance u\_λ(x) = u(λx) fixes p\* = np/(n − p), the exact exponent where compact embedding breaks into bubbles.

*True by definition.* Rank \#5607. MSC 35B33 (Critical exponents in context of PDEs), 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For 1 ≤ p &lt; n, the Sobolev conjugate exponent is p\* = np/(n − p), the unique exponent for which the ratio ‖u‖<sub>L<sup>q</sup>(ℝⁿ)</sub> / ‖∇u‖<sub>L<sup>p</sup>(ℝⁿ)</sub> is invariant under spatial dilations u(x) ↦ u(λx).

**Problem.** Rellich–Kondrachov embeds W<sup>1,p</sup>(Ω) compactly into L<sup>q</sup>(Ω) for all q &lt; p\*, whereas at the critical exponent q = p\* dilation-invariant bubbles prevent compactness and trigger concentration-compactness phenomena.

**How the definition helps.** Checking how norms scale under x ↦ λx pins down the exact borderline exponent in two lines of arithmetic, explaining simultaneously why subcritical elliptic PDEs are compact and why critical ones develop bubbles.

**Wikipedia:** [Sobolev conjugate](https://en.wikipedia.org/wiki/Sobolev_conjugate). It says: “The Sobolev conjugate of p for 1≤p&lt;n, where n is space dimensionality, is p∗=pnn−p&gt;p This is an important parameter in the Sobolev inequalities.”

**Sources:**

- Struwe, Variational Methods (2008)

### Symmetric decreasing rearrangement lowers Dirichlet energy while preserving L<sup>p</sup> norms

**Remember:** Replacing each superlevel set {u &gt; t} by an equal-volume ball preserves ∫u<sup>p</sup> while lowering ∫\|∇u\|<sup>p</sup> (Pólya–Szegő).

*Makes the theorem clean to state or prove.* Rank \#2579. MSC 35B06 (Symmetries, invariants, etc. in context of PDEs), 35B07, 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The symmetric decreasing rearrangement u\* of a nonnegative measurable function u on ℝⁿ is the radial decreasing function whose superlevel sets {u\* &gt; t} are centered balls of the exact same Lebesgue measure as {u &gt; t}.

**Problem.** By the Pólya–Szegő inequality, ∫\|∇u\*\|<sup>p</sup> ≤ ∫\|∇u\|<sup>p</sup> while ‖u\*‖<sub>L<sup>q</sup></sub> = ‖u‖<sub>L<sup>q</sup></sub>, proving radial symmetry of ground states for nonlinear elliptic PDEs and sharp Sobolev constants.

**How the definition helps.** Equimeasurability keeps all potential integrals identical while the isoperimetric inequality shrinks every level surface area inside the coarea formula; characterizing equality cases requires strict isoperimetric rigidity.

**Wikipedia:** [Symmetric decreasing rearrangement](https://en.wikipedia.org/wiki/Symmetric_decreasing_rearrangement). It says: “In mathematics, the symmetric decreasing rearrangement of a function is a function which is symmetric and decreasing, and whose level sets are of the same size as those of the original function.”

**Sources:**

- Lieb &amp; Loss, Analysis (2001)

### Faber–Krahn proves the ball uniquely minimizes the principal Dirichlet eigenvalue

**Remember:** Symmetrizing the first eigenfunction lowers its Rayleigh quotient on the equal-volume ball, proving λ₁(Ω) ≥ λ₁(B).

*Makes the theorem clean to state or prove.* Rank \#7049. MSC 35B07 (Axially symmetric solutions to PDEs), 35P15. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The principal Dirichlet eigenvalue λ₁(Ω) = inf{∫\_Ω \|∇u\|² / ∫\_Ω u²: u ∈ H₀¹(Ω) \\ {0}} is compared against λ₁(Ω\*), where Ω\* is the Euclidean ball of the same volume \|Ω\*\| = \|Ω\|.

**Problem.** The Rayleigh–Faber–Krahn inequality proves λ₁(Ω) ≥ λ₁(Ω\*) for every bounded domain Ω ⊂ ℝⁿ, with equality if and only if Ω is a ball.

**How the definition helps.** Replacing the first positive eigenfunction u₁ by its radial rearrangement u₁\* keeps the denominator ‖u₁\*‖<sub>L²</sub> unchanged while shrinking the numerator ‖∇u₁\*‖<sub>L²</sub> via Pólya–Szegő, giving λ₁(Ω) ≥ λ₁(Ω\*) in two lines.

**Wikipedia:** [Rayleigh–Faber–Krahn inequality](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Faber%E2%80%93Krahn_inequality). It says: “In spectral geometry, the Rayleigh–Faber–Krahn inequality, named after its conjecturer, Lord Rayleigh, and the two individuals who independently proved the conjecture, G. Faber and Edgar Krahn, is an inequality concerning the lowest Dirichlet eigenvalue of the Laplace operator on a bounded domain in ℝn, n≥2.”

**Sources:**

- Henrot, Extremum Problems for Eigenvalues of Elliptic Operators (2006)

### BMO is the sharp endpoint space for Calderón–Zygmund Hessian bounds

**Remember:** Bounding average oscillation over cubes defines BMO, the sharp space holding D²u for bounded forcing Δu = f.

*Makes the theorem clean to state or prove.* Rank \#5608. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 42B20, 35J05. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally integrable function lies in BMO (bounded mean oscillation) if its average distance from its mean is bounded over all cubes. BMO contains every bounded function and also log\|x\|.

**Problem.** If u is the Newtonian potential of a bounded, compactly supported f, then each ∂ᵢ∂ⱼu lies in BMO with norm at most C sup\|f\|. Bounded f can give unbounded second derivatives, so BMO cannot be replaced by bounded functions.

**How the definition helps.** Here ∂ᵢ∂ⱼu = −RᵢRⱼf, where the Rᵢ are the Riesz transforms, and Calderón–Zygmund theory maps bounded functions into BMO under such singular integrals. In the plane, u = x₁x₂ log\|x\| has bounded Laplacian 4x₁x₂/\|x\|², but ∂₁∂₂u = log\|x\| + 1 − 2x₁²x₂²/\|x\|⁴. After a cutoff, u is the Newtonian potential of its bounded, compactly supported Laplacian, and the unbounded logarithm lies in BMO.

**Wikipedia:** [Riesz transform](https://en.wikipedia.org/wiki/Riesz_transform), [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “In particular, one has the operator identity ∂ᵢ∂ⱼ = −RᵢRⱼΔ, valid as Fourier multipliers on 𝒮(ℝᵈ)”

**Sources:**

- [A. P. Calderón and A. Zygmund, On the existence of certain singular integrals, Acta Mathematica 88 (1952)](https://doi.org/10.1007/bf02392130)
- [F. John and L. Nirenberg, On functions of bounded mean oscillation, Communications on Pure and Applied Mathematics 14 (1961) 415–426](https://doi.org/10.1002/cpa.3160140317)

### BMO bounds on log u power Moser's elliptic Harnack inequality

**Remember:** Putting log u in BMO via John–Nirenberg bridges Moser's positive and negative exponent bounds for Harnack.

*Makes the theorem clean to state or prove.* Rank \#2152. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15, 42B35. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function has bounded mean oscillation (BMO) when its average distance from its own mean, over every ball, is bounded by one constant.

**Problem.** Let u be a positive solution of div(A∇u) = 0, with A measurable and uniformly elliptic. Then sup u ≤ C inf u on each ball whose double lies in the domain, with C depending only on the dimension and the ellipticity.

**How the definition helps.** Testing with η²/u, where η is a cut-off, gives ∫\|∇ log u\|² ≤ Crⁿ⁻² on balls of radius r, so the Poincaré inequality puts log u in BMO. The John–Nirenberg inequality then bounds the mean of uᵖ times the mean of u⁻ᵖ, for one small p &gt; 0. Moser iteration bounds sup u by a mean of uᵖ and 1/inf u by a mean of u⁻ᵖ. Multiplying the three bounds gives sup u ≤ C inf u.

**Wikipedia:** [Jürgen Moser](https://en.wikipedia.org/wiki/J%C3%BCrgen_Moser). It says: “In his original work, a key role was played by an extension of the John–Nirenberg lemma.”

**Paper or page:** [Phragmén-Lindelöf-type theorems for functions in Homogeneous De Giorgi Classes](https://arxiv.org/abs/2505.17926). It says: “Let u∈\[DG\]<sub>p</sub><sup>-</sup>(Ω,γ̂) be non-negative and upper bounded by some positive constant M. Then ∫<sub>B</sub>\_ρ(y) \|D ln u\|<sup>p</sup> dx ≤ γ̂p/(R−ρ)<sup>p</sup> ∫<sub>B</sub><sub>R</sub>(y) ln(M/u) dx”

**Sources:**

- [Jürgen Moser, On Harnack's theorem for elliptic differential equations, Communications on Pure and Applied Mathematics 14 (1961), 577–591](https://doi.org/10.1002/cpa.3160140329)
- [Fritz John and Louis Nirenberg, On functions of bounded mean oscillation, Communications on Pure and Applied Mathematics 14 (1961), 415–426](https://doi.org/10.1002/cpa.3160140317)

### Hölder continuous forcing makes the Newtonian potential classically C²

**Remember:** Demanding \|f(x) − f(y)\| ≤ C\|x − y\|<sup>α</sup> makes the singular kernel integral for D²w converge classically.

*Rules out counterexamples.* Rank \#4384. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J05, 31B10. arXiv math.AP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f is Hölder continuous with exponent α when one constant C gives \|f(x) − f(y)\| ≤ C\|x − y\|ᵅ for all x and y. Here 0 &lt; α ≤ 1. The Newtonian potential of f is the convolution of f with the fundamental solution of the Laplacian.

**Problem.** If f is bounded and Hölder continuous on a bounded domain, its Newtonian potential w is twice continuously differentiable inside the domain and solves Δw = f classically. Continuity of f alone does not give this.

**How the definition helps.** The kernel of the second derivatives has size \|x − y\|⁻ⁿ, and the Hölder factor \|x − y\|ᵅ makes it integrable. In the plane, u = (x₁² − x₂²)√(−log\|x\|) has a continuous Laplacian near 0, but ∂₁²u is unbounded there. The potential of that Laplacian differs from u by a harmonic function, so its second derivatives are unbounded too.

**Wikipedia:** [Newtonian potential](https://en.wikipedia.org/wiki/Newtonian_potential). It says: “Then w will be a classical solution, that is twice differentiable, if f is bounded and locally Hölder continuous as shown by Otto Hölder.”

**Sources:**

- [H. Petrini, Les dérivées premières et secondes du potentiel, Acta Mathematica 31 (1908)](https://doi.org/10.1007/bf02415448)

### The upper contact set turns the ABP maximum principle into a volume count

**Remember:** Points where u touches an upper supporting plane map via ∇u onto a whole slope ball, bounding max u by ‖f‖<sub>L</sub>ⁿ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7547. MSC 35B50 (Maximum principles in context of PDEs), 35J15, 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The upper contact set Γ⁺ of u on a bounded domain Ω is the set of points where u touches an affine function that lies above u on all of Ω. There the Hessian of a C² function u is negative semidefinite. Its gradients fill every slope smaller than M/diam(Ω), where M = sup u − sup of u⁺ on the boundary.

**Problem.** Let aⁱʲDᵢⱼu ≥ f on a bounded domain Ω, with eigenvalues of (aⁱʲ) between λ and Λ and u in C²(Ω) ∩ C(Ω̄). Then sup u ≤ sup over ∂Ω of u⁺ + diam(Ω)‖f⁻‖/(nω¹ᐟⁿλ), with the Lⁿ norm of f⁻ taken only over Γ⁺ and ω the volume of the unit ball (Aleksandrov–Bakelman–Pucci).

**How the definition helps.** On Γ⁺ the Hessian of u is negative semidefinite, so the inequality of arithmetic and geometric means gives det(−D²u) ≤ (f⁻/(nλ))ⁿ there. With M = sup u − sup of u⁺ on the boundary, every slope smaller than M/diam(Ω) is a gradient of u on Γ⁺. The area formula bounds the volume of this ball of slopes by ∫ det(−D²u) over Γ⁺, which gives the estimate. Only Γ⁺ enters, and no smoothness of the coefficients is used.

**Paper or page:** [Dirichlet problems for second order linear elliptic equations with L¹-data](https://arxiv.org/abs/2209.04414). It says: “If u ∈ W2,nloc(Ω) ∩ C(Ω̄) satisfies L′u ≤ f in Ω, then supΩ u ≤ sup∂Ω u⁺ + C‖f‖n;Ω”

**Sources:**

- [D. Gilbarg and N. S. Trudinger, Elliptic Partial Differential Equations of Second Order, Springer Classics in Mathematics (2001), Section 9.1](https://doi.org/10.1007/978-3-642-61798-0)
- [L. A. Caffarelli and X. Cabré, Fully Nonlinear Elliptic Equations, AMS Colloquium Publications 43 (1995)](https://doi.org/10.1090/coll/043)

### Campanato integral decay characterizes Hölder norms for Schauder bounds

**Remember:** Campanato decay ∫\|u − m\|² ≤ Cr<sup>λ</sup> detects Hölder continuity by ball comparison, proving Schauder estimates.

*Makes the theorem clean to state or prove.* Rank \#8518. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15, 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A function u lies in the Campanato space with exponent λ if ∫\|u − m\|² ≤ C r<sup>λ</sup> on each ball of radius r. Here m is the mean of u on the ball, and the constant C is the same for all balls.

**Problem.** Let A be a uniformly elliptic matrix field with α-Hölder entries, where 0 &lt; α &lt; 1. Every weak solution of div(A∇u) = 0 has an α-Hölder gradient on each compactly contained subdomain.

**How the definition helps.** For n &lt; λ ≤ n + 2, Campanato's theorem says that the Campanato space equals the Hölder space with exponent (λ − n)/2. So integral decay of ∇u is enough, with no pointwise estimate. On each ball, compare u with the solution v for A frozen at the center, and the Hölder bound on A makes ∇u − ∇v small. Iterating over shrinking balls gives the decay of ∇u with λ = n + 2α.

**Wikipedia:** [Morrey–Campanato space](https://en.wikipedia.org/wiki/Morrey%E2%80%93Campanato_space). It says: “When n &lt; λ ≤ n+p, the Campanato space is the space of Hölder continuous functions Cᵅ(Ω) with α = (λ − n)/p.”

**Paper or page:** [A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge](https://arxiv.org/abs/2301.07611). It says: “Let u ∈ L²(𝕋ᵈ) be Campanato of order α, for some α ∈ (0, 1), with Campanato constant K. Then u is Hölder continuous with exponent α”

**Sources:**

- [S. Campanato, Equazioni ellittiche del II ordine e spazi L(2,λ), Annali di Matematica Pura ed Applicata 69 (1965)](https://doi.org/10.1007/bf02414377)
- [A. Remond-Tiedrez, L. M. Smith and S. N. Stechmann, A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge (arXiv 2301.07611)](https://arxiv.org/abs/2301.07611)

### Div–curl compensated compactness makes weak dot products converge

**Remember:** When div uₙ and curl vₙ stay compact in W⁻¹˒ˢ, orthogonal oscillations cancel and uₙ·vₙ converges weakly to u·v.

*Rules out counterexamples.* Rank \#7548. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Compensated compactness replaces strong convergence of one factor by compactness of a first-order combination of its derivatives. Weakly converging vector fields uₙ and vₙ qualify when div uₙ and curl vₙ lie in a compact subset of W⁻¹,ˢ, the space of first derivatives of Lˢ functions.

**Problem.** Let uₙ ⇀ u weakly in Lᵖ and vₙ ⇀ v weakly in Lᵠ, with 1/p + 1/q = 1/r &lt; 1. If div uₙ and curl vₙ lie in compact subsets of W⁻¹,ˢ for some s &gt; 1, then uₙ·vₙ ⇀ u·v weakly in Lʳ.

**How the definition helps.** Compactness of div uₙ and curl vₙ removes exactly the oscillations that could survive in the product. Without it the claim fails for uₙ = vₙ = (sin nx₁, 0, …, 0), which tend weakly to 0. Here curl vₙ = 0, but div uₙ = n cos nx₁ is not compact, and uₙ·vₙ tends weakly to 1/2. In the proof, vₙ is locally ∇φₙ plus a strongly converging part, and uₙ·∇φₙ = div(φₙuₙ) − φₙ div uₙ passes to the limit.

**Paper or page:** [Some stability and instability issues in the dynamics of highly rotating fluids](https://arxiv.org/abs/2205.11889). It says: “In addition, let div uₙ be precompact in W⁻¹,ˢ(Q) and curl vₙ be precompact in W⁻¹,ˢ(Q;ℝᵈˣᵈ), for a certain s&gt;1. Then, uₙ·vₙ ⇀ u·v weakly in Lʳ(Q).”

**Sources:**

- [F. Murat, Compacité par compensation, Mémoires de la Société mathématique de France (1979), 125–127](https://doi.org/10.24033/msmf.265)

### Flux-based H-convergence gives layered media the harmonic mean

**Remember:** Tracking weak limits of both uₙ and flux Aₙ∇uₙ defines H-convergence and yields the harmonic average.

*Makes the theorem clean to state or prove.* Rank \#8003. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 74Q05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Coefficients Aₙ H-converge to A when the solutions uₙ of −div(Aₙ∇uₙ) = f, with zero boundary values, behave as follows for every right side f. They converge weakly to the solution u of −div(A∇u) = f, and the fluxes Aₙ∇uₙ converge weakly to A∇u. So the limit A is defined by the fluxes, not by any limit of the entries of Aₙ.

**Problem.** Let α be 1-periodic, bounded and bounded below by a positive constant, and let ⟨·⟩ be the average over a period. Then the layered coefficients α(nx₁) in ℝᵈ H-converge to a diagonal matrix, with ⟨1/α⟩⁻¹ across the layers and ⟨α⟩ along them.

**How the definition helps.** In one dimension the flux σₙ = α(nx)uₙ′ has the fixed derivative −f, so it converges strongly, while uₙ′ = σₙ/α(nx) converges only weakly. A strong limit times a weak limit passes to the limit, so u′ = ⟨1/α⟩σ and the flux limit is ⟨1/α⟩⁻¹u′. Along the layers the tangential derivatives of uₙ take the role of the strongly converging factor, so the plain average ⟨α⟩ is right there.

**Paper or page:** [Homogenisation of Laminated Metamaterials and the Inner Spectrum](https://arxiv.org/abs/2210.04650). It says: “Define ãₙ(x) ≔ ã(nx). Then for all bounded, open Ω ⊆ ℝᵈ, (ãₙ)ₙ G-converges to diag(𝔪(α⁻¹)⁻¹, 𝔪(α), …, 𝔪(α)).”

**Sources:**

- [F. Murat and L. Tartar, H-convergence, in Topics in the Mathematical Modelling of Composite Materials, Birkhäuser (1997), 21–43](https://doi.org/10.1007/978-1-4612-2032-9_3)

### A positive principal Dirichlet eigenvalue preserves the maximum principle

**Remember:** Defining λ₁ as the lowest Rayleigh quotient makes −Δ + V positivity-preserving whenever λ₁ &gt; 0.

*Rules out counterexamples.* Rank \#9492. MSC 35B50 (Maximum principles in context of PDEs), 35J10. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a bounded domain Ω with real bounded V, the energy of a function v in H¹₀(Ω) is ∫Ω (\|∇v\|² + Vv²). Here H¹₀(Ω) holds the functions with square-integrable gradient and zero boundary values. The lowest Dirichlet eigenvalue of −Δ + V is the infimum of the energy over all v in H¹₀(Ω) with ∫Ω v² = 1.

**Problem.** On a smooth bounded connected domain, suppose V is bounded and the lowest Dirichlet eigenvalue of −Δ + V is positive. Any weak solution of −Δu + Vu = f with nonnegative square-integrable f and nonnegative boundary values is nonnegative almost everywhere.

**How the definition helps.** A positive lowest Dirichlet eigenvalue gives every nonzero v in H¹₀(Ω) positive energy. The negative part w = max(−u, 0) lies in H¹₀(Ω), and testing the equation with w shows that the energy of w is at most zero. So w = 0. At eigenvalue zero the theorem fails: minus a positive first eigenfunction solves the equation with zero forcing and zero boundary values.

**Paper or page:** [Positive solutions of quasilinear elliptic equations with Fuchsian potentials in Wolff class](https://arxiv.org/abs/2204.08061v1). It says: “The weak maximum principle for $Q<sub>p,A,V</sub>$ holds true in ω:”

**Sources:** none listed.

### Precompact orbits extend LaSalle's invariance principle to PDEs

**Remember:** Requiring precompact orbits in Banach space forces Lyapunov-decreasing PDE paths to invariant limit sets.

*Rules out counterexamples.* Rank \#9002. MSC 35B40 (Asymptotic behavior of solutions to PDEs), 37L15, 37L05. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An orbit u(t), t ≥ 0, of a semigroup on a Banach space is precompact if its closure is compact, not merely bounded. Its ω-limit set is the set of limits of u(tₙ) along times tₙ → ∞.

**Problem.** Let V be continuous and nonincreasing along a precompact orbit. Then the orbit approaches the largest invariant set on whose orbits V stays constant.

**How the definition helps.** Precompactness makes the ω-limit set nonempty, compact and invariant, and makes u(t) approach it. V(u(t)) decreases to a limit, and continuity makes V equal that limit on the ω-limit set. Boundedness alone fails: take left translation on L²(ℝ) and V(u) = ∫ w\|u\|² dx, with a weight w between 1 and 2 that strictly increases. V strictly decreases along every nonzero orbit, so only {0} qualifies, yet every orbit keeps its distance from 0 as its mass escapes to −∞.

**Paper or page:** [Some dynamical properties of constrained Modified Swift-Hohenberg Equation](https://arxiv.org/abs/2505.04194). It says: “If there is t₀ ≥ 0 such that {u(t):t&gt; t₀} := ⋃t&gt;t₀ S(t) x is relatively compact in ℋ, then the Ω-limit set Ω(x) is a compact, connected invariant set.”

**Sources:**

- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)

### Agmon's L<sup>∞</sup> interpolation closes 3D nonlinear PDE and fluid estimates

**Remember:** Bounding ‖u‖<sub>L<sup>∞</sup></sub> ≤ C‖u‖<sub>H¹</sub><sup>1/2</sup>‖u‖<sub>H²</sub><sup>1/2</sup> in 3D controls sup-norms of PDE solutions without full H² weight.

*Makes the theorem clean to state or prove.* Rank \#9493. MSC 35B45 (A priori estimates in context of PDEs), 35A23, 35Q30. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In three dimensions, Agmon's inequality bounds the supremum norm by a geometric mean of Sobolev norms: ‖u‖<sub>L<sup>∞</sup>(Ω)</sub> ≤ C ‖u‖<sub>H¹(Ω)</sub><sup>1/2</sup> ‖u‖<sub>H²(Ω)</sub><sup>1/2</sup> (and in 2D with ‖u‖<sub>L²</sub><sup>1/2</sup>‖u‖<sub>H²</sub><sup>1/2</sup>).

**Problem.** Agmon's inequality bounds convective terms u · ∇u in 3D Navier–Stokes and quasilinear parabolic PDEs, giving local strong solutions and conditional regularity criteria.

**How the definition helps.** Splitting the Fourier integral at an optimal frequency cutoff R and minimizing R<sup>1/2</sup>‖u‖<sub>H¹</sub> + R<sup>−1/2</sup>‖u‖<sub>H²</sub> gives the sharp geometric mean immediately, saving half a derivative over raw H² embedding.

**Wikipedia:** [Agmon's inequality](https://en.wikipedia.org/wiki/Agmon%27s_inequality). It says: “In mathematical analysis, Agmon's inequalities, named after Shmuel Agmon, consist of two closely related interpolation inequalities between the Lebesgue space L∞ and the Sobolev spaces Hs. It is useful in the study of partial differential equations.”

**Sources:**

- Agmon, Lectures on Elliptic Boundary Value Problems (1965)

### Cell energy traps effective matrices between harmonic and arithmetic means

**Remember:** Minimizing cell energy ∫A(y)(ξ + ∇φ)·(ξ + ∇φ) immediately gives Wiener bounds ⟨A⁻¹⟩⁻¹ ≤ A\* ≤ ⟨A⟩.

*True by definition. Confidence: medium.* Rank \#10914. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 74Q20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let A(y) be a symmetric, periodic and uniformly positive definite matrix, on a cell of volume one. Its effective matrix A\* is given by A\*ξ·ξ = min over periodic φ of ∫A(y)(ξ + ∇φ)·(ξ + ∇φ) dy. The minimizing φ solves the cell problem.

**Problem.** As quadratic forms, ⟨A⁻¹⟩⁻¹ ≤ A\* ≤ ⟨A⟩, where ⟨·⟩ is the average over the cell. These are the Reuss and Voigt bounds, also called the Wiener bounds.

**How the definition helps.** With A\* defined as a minimum rather than through the cell solution, the choice φ = 0 gives A\* ≤ ⟨A⟩ at once. The lower bound uses the dual principle: (A\*)⁻¹η·η is the least ∫A⁻¹σ·σ over periodic divergence-free σ of mean η. The constant σ = η then gives the lower bound, and layered media show that neither bound can be improved.

**Wikipedia:** [Asymptotic homogenization](https://en.wikipedia.org/wiki/Asymptotic_homogenization). It says: “The homogenized equation is obtained and the effective coefficients are determined by solving the so-called "cell problems" for the function”

**Sources:**

- [V. V. Jikov, S. M. Kozlov and O. A. Oleinik, Homogenization of Differential Operators and Integral Functionals, Springer (1994)](https://doi.org/10.1007/978-3-642-84659-5)

### Attracting all bounded sets makes the global attractor unique and maximal

**Remember:** A compact invariant set attracting every bounded set uniformly is automatically unique, maximal, and connected.

*Rules out counterexamples.* Rank \#9914. MSC 35B41 (Attractors), 37L30. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A global attractor of a semigroup S(t) is a compact set A with S(t)A = A for all t ≥ 0. It attracts every bounded set B: the largest distance from S(t)B to A tends to zero.

**Problem.** A semigroup has at most one global attractor, and it contains every bounded invariant set, such as all equilibria and bounded complete orbits. On a Banach space the global attractor is also connected.

**How the definition helps.** A bounded invariant set B equals S(t)B, so its distance to A is fixed and tends to zero; hence B lies in A. Images of a ball around A are connected, contain A and approach A, so A cannot split into two separated compact pieces. A set that only attracts each point can fail both properties. For x′ = x − x³, the set {−1, 0, 1} attracts each point, but the global attractor is \[−1, 1\].

**Paper or page:** [The global attractor for the 3-D viscous primitive equations of large-scale moist atmosphere](https://arxiv.org/abs/1609.04110). It says: “The global attractor in 𝒜 is compact and connected in V and is the maximal bounded attractor in V in the sense of set inclusion relation”

**Sources:**

- [R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Applied Mathematical Sciences 68, Springer, 1997](https://doi.org/10.1007/978-1-4612-0645-3)
- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)

### Two-scale convergence splits oscillating gradients into macro gradient plus corrector

**Remember:** Testing ∫u\_ε(x)φ(x, x/ε) dx against y-periodic φ captures microstructure and yields homogenized PDEs in one limit.

*Makes the theorem clean to state or prove.* Rank \#10637. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure). arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A sequence uε two-scale converges to u₀(x, y) when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for every smooth φ that is periodic in the fast variable y. The test functions oscillate at the same scale ε as the medium, so the limit keeps the oscillation profile in y.

**Problem.** If uε is bounded in H¹(Ω), then along a subsequence uε ⇀ u weakly in H¹. Also ∇uε two-scale converges to ∇u(x) + ∇y u₁(x, y) for some u₁ that is periodic in y, where ∇y is the gradient in y.

**How the definition helps.** Tests Ψ(x, x/ε) that are divergence-free in y kill the term of order 1/ε, so the two-scale limit minus ∇u is orthogonal to them. A periodic field that is orthogonal to every such field is a gradient in y, which gives u₁. The work sits in the compactness theorem of Nguetseng and Allaire: every bounded sequence in L² has a two-scale convergent subsequence.

**Paper or page:** [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270), [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270). It says: “Then, vᵋ two-scale converges to v(t,x), and there exists a function v₁(t,x,y) in L²(\[0,T\] × Ω; H¹♯(Y)/ℝ) such that, up to a subsequence, ∇vᵋ two-scale converges to ∇ₓv(t,x)+∇<sub>y</sub> v₁(t,x,y).”

**Sources:**

- [G. Nguetseng, A general convergence result for a functional related to the theory of homogenization, SIAM J. Math. Anal. 20 (1989), 608–623](https://doi.org/10.1137/0520043)
- [G. Allaire, Homogenization and two-scale convergence, SIAM J. Math. Anal. 23 (1992), 1482–1518](https://doi.org/10.1137/0523084)

### Weak solutions and Weyl's lemma split PDE existence from regularity

**Remember:** Moving derivatives onto smooth test functions via ∫u·L\*φ = 0 lets functional analysis prove existence first.

*Makes the theorem clean to state or prove.* Rank \#299. MSC 35D30 (Weak solutions to PDEs), 35J05, 31B05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of Lu = 0 is a locally integrable u with ∫u·L\*φ = 0 for every smooth compactly supported φ, where L\* is the formal adjoint obtained by integrating by parts. All derivatives sit on φ, so u needs none.

**Problem.** Weyl’s lemma: every weak solution of Laplace’s equation agrees almost everywhere with a smooth harmonic function.

**How the definition helps.** All derivatives sit on φ, so convolving u with a radial mollifier gives another weak solution, which is smooth and so harmonic. A radial mollifier is a smooth radial bump of integral one, and by the mean value property it does not change a harmonic function. So these convolutions all agree, and they converge to u locally in L¹, so u equals their common value almost everywhere. The lemma can fail for other equations: the wave equation has weak solutions that are not smooth.

**Wikipedia:** [Weyl's lemma (Laplace equation)](https://en.wikipedia.org/wiki/Weyl%27s_lemma_%28Laplace_equation%29), [Weak solution](https://en.wikipedia.org/wiki/Weak_solution), [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “Weyl's lemma, named after Hermann Weyl, states that every weak solution of Laplace's equation is a smooth solution.”

**Sources:**

- [Weyl, H. (1940). The method of orthogonal projection in potential theory. Duke Mathematical Journal 7, 411–444.](https://doi.org/10.1215/S0012-7094-40-00725-6)

### Weak Dirichlet formulation in H¹₀ lets Lax–Milgram solve Poisson's equation

**Remember:** Testing ∫∇u·∇v = ∫fv over H¹₀(Ω) makes −Δu = f an inner-product identity solved directly by Riesz–Lax–Milgram.

*Makes the theorem clean to state or prove.* Rank \#3093. MSC 35D30 (Weak solutions to PDEs), 35J25, 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak Dirichlet solution of −Δu = f on a bounded domain Ω is a u in H¹₀(Ω), the H¹ closure of smooth compactly supported functions, with ∫Ω ∇u·∇v = ∫Ω fv for every v in H¹₀(Ω). The unknown and the tests lie in one Hilbert space, where the left side is a bounded bilinear form.

**Problem.** On a bounded domain Ω and for f in L²(Ω), the weak formulation has exactly one solution u in H¹₀(Ω). Its norm is at most a constant times the norm of f.

**How the definition helps.** Poincaré’s inequality makes ∫∇u·∇v coercive on H¹₀(Ω), so Lax–Milgram gives exactly one solution. Cauchy–Schwarz and Poincaré bound v ↦ ∫fv by a constant times ‖f‖₂, which gives the estimate.

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation), [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “The appropriate space to satisfy these requirements is the Sobolev space H¹₀(Ω) of functions with weak derivatives in L²(Ω) and with zero boundary conditions”

**Sources:**

- [P. D. Lax and A. N. Milgram, Parabolic equations, in Contributions to the Theory of Partial Differential Equations, Annals of Mathematics Studies 33, Princeton University Press (1954), 167–190](https://doi.org/10.1515/9781400882182-010)

### Viscosity solutions make nonsmooth solutions of fully nonlinear PDEs unique

**Remember:** Testing F ≤ 0 on smooth φ touching u from above and F ≥ 0 from below passes derivatives off nonsmooth u.

*Rules out counterexamples.* Rank \#725. MSC 35D40 (Viscosity solutions to PDEs), 35F21, 35J60. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous u is a viscosity solution of F(x,u,Du,D²u) = 0 when smooth functions touching it stand in for its derivatives. Each C² function φ touching u from above at x must give F(x,u(x),Dφ(x),D²φ(x)) ≤ 0, and each one touching from below must give the reverse inequality.

**Problem.** For a large class of Hamilton–Jacobi and fully nonlinear second-order equations, viscosity solutions exist, are unique, and are stable under uniform limits. For example, \|u′\| = 1 on (−1, 1) with u(±1) = 0 has exactly one viscosity solution, 1 − \|x\|.

**How the definition helps.** For \|u′\| = 1, a valley such as \|x\| − 1 is touched from below by a constant, whose zero slope breaks the supersolution inequality, while the tent 1 − \|x\| passes both tests. In general, comparison gives uniqueness, Perron’s method gives existence under suitable barriers, and the touching tests give stability.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution), [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “The definition allows only for certain kind of singularities, so that existence, uniqueness, and stability under uniform limits, hold for a large class of equations.”

**Sources:**

- [Crandall, M. G.; Lions, P.-L. (1983). Viscosity solutions of Hamilton–Jacobi equations. Transactions of the American Mathematical Society 277(1), 1–42.](https://doi.org/10.1090/S0002-9947-1983-0690039-8)
- [Evans, L. C. (1980). On solving certain nonlinear partial differential equations by accretive operator methods. Israel Journal of Mathematics 36(3), 225–247.](https://doi.org/10.1007/BF02762047)
- [Crandall, M. G.; Ishii, H.; Lions, P.-L. (1992). User's guide to viscosity solutions of second order partial differential equations. Bulletin of the American Mathematical Society 27(1), 1–67.](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Strong Sobolev solutions satisfy PDEs almost everywhere without C² smoothness

**Remember:** Requiring weak derivatives up to the PDE's order in W<sup>k,p</sup> lets Lu = f hold almost everywhere for any L<sup>p</sup> forcing.

*Makes the theorem clean to state or prove.* Rank \#518. MSC 35D35 (Strong solutions to PDEs), 46E35, 35J25. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A strong solution of an m-th order PDE Lu = f on Ω is a function in the Sobolev space W<sup>m,p</sup>(Ω) whose weak derivatives up to order m exist in L<sup>p</sup> and satisfy Lu(x) = f(x) pointwise almost everywhere.

**Problem.** For uniformly elliptic PDEs with continuous leading coefficients on C² domains and f ∈ L<sup>p</sup>(Ω) (1 &lt; p &lt; ∞), Calderón–Zygmund theory guarantees a unique W<sup>2,p</sup> strong solution even when no C² classical solution exists.

**How the definition helps.** Completing C² functions in the W<sup>2,p</sup> norm captures exactly the maximal regularity of L<sup>p</sup> forcing while preserving pointwise almost-everywhere identities and Aleksandrov–Bakelman–Pucci bounds; proving W<sup>2,p</sup> a priori estimates carries the work.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “In mathematics, a Sobolev space is a vector space of functions equipped with a norm that is a combination of Lp-norms of the function together with its derivatives up to a given order. The derivatives are understood in a suitable weak sense to make the space complete, i.e. a Banach space.”

**Sources:**

- Gilbarg &amp; Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Testing over all of H¹ builds the Neumann condition automatically

**Remember:** Leaving boundary values free in ∫(∇u·∇v + uv) = ∫fv for all v ∈ H¹(Ω) enforces ∂ₙu = 0 as a natural condition.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6083. MSC 35D30 (Weak solutions to PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A weak Neumann solution of −Δu + u = f is a u in H¹(Ω) that satisfies ∫∇u·∇v + ∫uv = ∫fv. This identity must hold for all v in H¹(Ω). The tests need not vanish on the boundary, so the identity also sees boundary terms.

**Problem.** On a bounded Lipschitz domain and for f in L²(Ω), exactly one weak Neumann solution exists. If it lies in H²(Ω), it solves −Δu + u = f with ∂u/∂ν = 0 on the boundary, though no boundary condition was imposed.

**How the definition helps.** The left side is the H¹ inner product of u and v, so the Riesz representation theorem gives exactly one solution. For an H² solution, Green's formula turns the weak identity into ∫(−Δu + u − f)v plus the boundary integral of v ∂u/∂ν. Tests with compact support give the equation, and then tests with arbitrary boundary values force ∂u/∂ν = 0.

**Wikipedia:** [Calculus of variations](https://en.wikipedia.org/wiki/Calculus_of_variations). It says: “This boundary condition is a consequence of the minimizing property of u: it is not imposed beforehand. Such conditions are called natural boundary conditions.”

**Sources:** none listed.

### Degenerate ellipticity ensures every classical solution is a viscosity one

**Remember:** Monotonicity F(X) ≥ F(Y) for Y ≥ X aligns smooth Hessian bounds so every C² solution is a viscosity solution.

*Rules out counterexamples.* Rank \#2799. MSC 35D40 (Viscosity solutions to PDEs), 35J70. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equation F(x, u, Du, D²u) = 0 is degenerate elliptic when F(x, r, p, X) ≥ F(x, r, p, Y) whenever Y − X is positive semidefinite. So −Δu = 0 qualifies, but Δu = 0 written as F = tr X does not. A viscosity subsolution u gives F ≤ 0 at the derivatives of every C² function φ touching it from above; a supersolution uses φ below and ≥ 0.

**Problem.** For a degenerate elliptic equation, every twice continuously differentiable classical solution is a viscosity solution. For an equation that is not degenerate elliptic this fails: u = x² solves u″ − 2 = 0 classically, but it is not a viscosity subsolution.

**How the definition helps.** A C² test φ that touches a C² solution u from above has the same gradient and a larger Hessian. So degenerate ellipticity gives F at φ ≤ F at u = 0. Tests from below work the same way. For F(X) = X − 2, the test 5x² touches x² from above at 0 and gives F = 8 &gt; 0, so the subsolution test fails.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “If a scalar equation is degenerate elliptic (defined below), one can define a type of weak solution called viscosity solution.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Coercivity without symmetry solves divergence-free convection–diffusion

**Remember:** Coercivity a(u,u) ≥ c‖u‖² ignores skew-symmetric drift, letting Lax–Milgram solve −Δu + b·∇u = f.

*Makes the theorem clean to state or prove.* Rank \#11127. MSC 35D30 (Weak solutions to PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A bilinear form a on a Hilbert space V is coercive if a(u, u) ≥ c‖u‖² for a fixed c &gt; 0 and all u. The quantity a(u, u) sees only the symmetric part of a, so a skew-symmetric part does not affect coercivity.

**Problem.** Let Ω be bounded and b a bounded vector field with weak divergence zero. For each f in L²(Ω), the equation −Δu + b·∇u = f has exactly one weak solution in H₀¹(Ω).

**How the definition helps.** For u in H₀¹, ∫(b·∇u)u = ½∫b·∇(u²) = 0 since div b = 0. So a(u, u) = ∫\|∇u\|², which Poincaré's inequality makes coercive. Lax–Milgram then gives the solution, although the form is not symmetric and so is not an inner product.

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “This is a formulation of the Lax–Milgram theorem which relies on properties of the symmetric part of the bilinear form.”

**Sources:** none listed.

### Half-relaxed limits preserve viscosity inequalities under rough approximations

**Remember:** Taking joint limsup and liminf of u\_ε(y) as (ε, y) → (0, x) passes monotone numerical schemes to viscosity limits.

*True by definition.* Rank \#9915. MSC 35D40 (Viscosity solutions to PDEs), 35B30. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For functions uε on Ω, the upper half-relaxed limit at x is limsup uε(y) as ε → 0 and y → x together, and the lower one uses liminf. A viscosity subsolution of an equation F = 0 satisfies F ≤ 0 at each smooth test function that touches it from above. A viscosity supersolution satisfies F ≥ 0 at each smooth test function that touches it from below.

**Problem.** Take locally uniformly bounded viscosity solutions on a common open domain, for continuous operators that are nonincreasing in the second-derivative matrix and converge locally uniformly. Then the upper half-relaxed limit is a viscosity subsolution of the limit equation, and the lower one is a supersolution.

**How the definition helps.** A strict local touch at x by a smooth test gives touches of uε at nearby points along a sequence that realizes the limit. The viscosity inequalities at those points pass to the limit because the operators converge locally uniformly.

**Paper or page:** [On the homogenization of second order level set PDE in periodic media](https://arxiv.org/abs/2011.15062v3). It says: “are sub- and supersolution, respectively, of the following problems:”

**Sources:**

- [Michael G. Crandall, Hitoshi Ishii and Pierre-Louis Lions. User’s guide to viscosity solutions of second order partial differential equations. Bulletin of the American Mathematical Society, 1992.](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Fundamental solutions solve every constant-coefficient PDE by convolution

**Remember:** A distribution solving P(∂)E = δ exists for every nonzero P(∂), turning Pu = f into the convolution u = E \* f.

*Makes the theorem clean to state or prove.* Rank \#2800. MSC 35E05 (Fundamental solutions to PDEs and systems of PDEs with constant coefficients), 46F10, 47F05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A fundamental solution of a constant-coefficient differential operator P(∂) on ℝⁿ is a distribution E with P(∂)E = δ₀. Here δ₀ is the point source, the distribution that sends each smooth compactly supported test function φ to φ(0).

**Problem.** The Malgrange–Ehrenpreis theorem says that every nonzero linear differential operator with constant coefficients has a fundamental solution. So P(∂)u = f has a solution for every compactly supported distribution f.

**How the definition helps.** Distributions give the point-source equation a meaning, and the Malgrange–Ehrenpreis theorem supplies E. For compactly supported f, convolution gives P(∂)(E ∗ f) = (P(∂)E) ∗ f = δ₀ ∗ f = f.

**Wikipedia:** [Malgrange–Ehrenpreis theorem](https://en.wikipedia.org/wiki/Malgrange%E2%80%93Ehrenpreis_theorem), [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “It states that every non-zero linear differential operator with constant coefficients has a Green's function.”

**Sources:**

- [Ehrenpreis, L. (1954). Solution of some problems of division. Part I. Division by a polynomial of derivation. American Journal of Mathematics 76(4), 883–903.](https://doi.org/10.2307/2372662)
- [Malgrange, B. (1956). Existence et approximation des solutions des équations aux dérivées partielles et des équations de convolution. Annales de l'Institut Fourier 6, 271–355.](https://doi.org/10.5802/aif.65)
- [Lewy, H. (1957). An example of a smooth linear partial differential equation without solution. Annals of Mathematics 66(1), 155–158.](https://doi.org/10.2307/1970121)

### Paley–Wiener–Schwartz equates convex support with exponential-type growth

**Remember:** A distribution lies in convex K iff its Fourier–Laplace transform is entire of exponential type H<sub>K</sub>(Im ζ).

*True by definition.* Rank \#3094. MSC 35E10 (Convexity properties of solutions to PDEs with constant coefficients), 35E20, 46F10. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a compact convex set K ⊂ ℝⁿ with support function H<sub>K</sub>(η) = sup<sub>x ∈ K</sub> x · η, an entire function F(ζ) on ℂⁿ has exponential type H<sub>K</sub> (tempered on ℝⁿ) when \|F(ζ)\| ≤ C(1 + \|ζ\|)<sup>N</sup> exp(H<sub>K</sub>(Im ζ)).

**Problem.** The Paley–Wiener–Schwartz theorem proves that the Fourier–Laplace transform identifies distributions supported in K with entire functions of exponential type H<sub>K</sub>, powering Holmgren uniqueness, Malgrange approximation, and P-convexity.

**How the definition helps.** Encoding geometric containment supp u ⊂ K as an analytic growth bound exp(H<sub>K</sub>(Im ζ)) turns support arguments for constant-coefficient PDEs into one-variable Phragmén–Lindelöf and division estimates in ℂⁿ.

**Wikipedia:** [Paley–Wiener theorem](https://en.wikipedia.org/wiki/Paley%E2%80%93Wiener_theorem). It says: “In mathematics, a Paley–Wiener theorem is a theorem that relates decay properties of a function or distribution at infinity with analyticity of its Fourier transform.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators I (1983)

### Malgrange–Ehrenpreis contour shifting yields fundamental solutions for all P(D)

**Remember:** Deforming the Fourier integral of 1/P(ξ) onto complex circles avoiding P = 0 builds a fundamental solution for every P(D).

*Makes the theorem clean to state or prove.* Rank \#5189. MSC 35E05 (Fundamental solutions to PDEs and systems of PDEs with constant coefficients), 46F10. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For any nonzero polynomial P(ξ) of degree m, Hörmander's staircase shifts the Fourier inversion integral of 1/P(ξ) locally into ℂⁿ onto bounded complex contours where \|P(ξ + ζ)\| is bounded below uniformly.

**Problem.** The Malgrange–Ehrenpreis theorem guarantees that every nonzero constant-coefficient linear PDE P(D)u = f on ℝⁿ has a fundamental solution E (P(D)E = δ) and is solvable for every compactly supported distribution f.

**How the definition helps.** Although 1/P(ξ) has real poles, elementary complex Cauchy estimates on small circles around each real ξ bound 1/\|P(ξ + ζ)\| uniformly, turning existence of fundamental solutions into a clean contour integral.

**Wikipedia:** [Malgrange–Ehrenpreis theorem](https://en.wikipedia.org/wiki/Malgrange%E2%80%93Ehrenpreis_theorem). It says: “A key question in mathematics and physics is how to model empty space with a point source, like the effect of a point mass on the gravitational potential energy, or a point heat source on a plate. Such physical phenomena are modeled by partial differential equations, having the form Lϕ=δ, where L is a linear differential operator and δ is a delta function representing the point source.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators II (1983)

### Noncharacteristic Cauchy well-posedness characterizes hyperbolic operators P(D)

**Remember:** Smooth Cauchy well-posedness on x·N = 0 characterizes hyperbolicity algebraically via bounded roots of P(ξ + τN).

*True by definition.* Rank \#6084. MSC 35E15 (Initial value problems for PDEs and systems of PDEs with constant coefficients), 35L25. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A constant-coefficient operator P(D) of order m is hyperbolic with respect to a noncharacteristic direction N if its Cauchy problem on {x · N = 0} is well-posed for arbitrary C<sup>∞</sup> initial data, equivalently if all roots τ of P(ξ + τN) = 0 have bounded imaginary part for real ξ.

**Problem.** Gårding's theorem proves that this algebraic root condition is both necessary and sufficient for existence of a unique forward fundamental solution supported in a proper half-space cone.

**How the definition helps.** Converting smooth Cauchy well-posedness into a uniform bound Im τ ≥ −C on roots of P(ξ + τN) = 0 makes hyperbolicity verifiable by pure polynomial algebra and enables Laplace–Fourier inversion in one stroke.

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “In mathematics, a hyperbolic partial differential equation of order n is a partial differential equation (PDE) that, roughly speaking, has a well-posed initial value problem for the first n−1 derivatives. More precisely, the Cauchy problem can be locally solved for arbitrary initial data along any non-characteristic hypersurface.”

**Sources:**

- Gårding, Linear hyperbolic partial differential equations with constant coefficients, Acta Math. (1950)

### Titchmarsh's theorem makes convex hulls of supports additive under convolution

**Remember:** Passing to exponential-type Fourier transforms proves ch supp(u ∗ v) = ch supp(u) + ch supp(v), blocking hidden cancellation.

*Rules out counterexamples.* Rank \#9494. MSC 35E10 (Convexity properties of solutions to PDEs with constant coefficients), 35E05, 46F10. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For compactly supported distributions u, v ∈ E′(ℝⁿ), ch supp(u) denotes the closed convex hull of the support of u, whose support function is the exponential indicator of û(ζ).

**Problem.** The Titchmarsh–Lions convolution theorem proves ch supp(u ∗ v) = ch supp(u) + ch supp(v), implying that E′(ℝⁿ) has no zero divisors and forcing support containment for constant-coefficient PDEs P(D)u = f.

**How the definition helps.** Via Paley–Wiener, convolution becomes multiplication û·v̂ of entire functions whose exponential growth indicators add cleanly by Phragmén–Lindelöf, preventing support shrinkage by accidental cancellation.

**Wikipedia:** [Titchmarsh convolution theorem](https://en.wikipedia.org/wiki/Titchmarsh_convolution_theorem). It says: “The Titchmarsh convolution theorem describes the properties of the support of the convolution of two functions. It was proven by Edward Charles Titchmarsh in 1926.”

**Sources:**

- Lions, Supports dans la transformation de Laplace, J. Analyse Math. (1953)

### Exponential-polynomial solutions are dense in every P(D)u = 0 on convex sets

**Remember:** Finite sums of q(x)e<sup>ζ·x</sup> solving P(D)u = 0 are dense in all smooth solutions on every convex set (Malgrange's theorem).

*Makes the theorem clean to state or prove.* Rank \#4385. MSC 35E20 (General theory of PDEs and systems of PDEs with constant coefficients), 35E10. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An exponential-polynomial solution of a constant-coefficient PDE P(D)u = 0 is a function of the form q(x) exp(ζ · x) where q is a polynomial and ζ ∈ ℂⁿ lies on the characteristic zero variety {P(ζ) = 0} (with multiplicity matching deg q).

**Problem.** Malgrange's approximation theorem proves that finite linear combinations of exponential-polynomial solutions are dense in the Fréchet space of all C<sup>∞</sup> solutions of P(D)u = 0 on every convex open set Ω ⊂ ℝⁿ.

**How the definition helps.** By Hahn–Banach and Paley–Wiener, any compactly supported functional annihilating all exponential-polynomial solutions has Fourier–Laplace transform divisible by P(−ζ), so it lies in P(−D)E′(Ω) and annihilates every solution in one step.

**Wikipedia:** [Exponential polynomial](https://en.wikipedia.org/wiki/Exponential_polynomial). It says: “In mathematics, exponential polynomials are functions on fields, rings, or abelian groups that take the form of polynomials in a variable and an exponential function.”

**Sources:**

- Malgrange, Existence et approximation des solutions des équations aux dérivées partielles (1956)

### The Hopf–Lax inf-convolution solves convex Hamilton–Jacobi equations explicitly

**Remember:** Inf-convolution inf<sub>y</sub> {g(y) + t L((x − y)/t)} gives the unique global viscosity solution of uₜ + H(∇u) = 0.

*True by definition.* Rank \#4386. MSC 35F21 (Hamilton-Jacobi equations), 35D40, 49L25. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a convex coercive Hamiltonian H with Legendre transform L and initial data g, the Hopf–Lax formula defines u(x, t) = inf<sub>y</sub> {g(y) + t L((x − y)/t)}; for H(p) = ½\|p\|², this is the Moreau envelope of g.

**Problem.** For any uniformly continuous initial datum g, the Hopf–Lax function u(x, t) is the unique global viscosity solution of the Hamilton–Jacobi initial value problem uₜ + H(∇u) = 0, u(·, 0) = g.

**How the definition helps.** Inf-convolution automatically obeys the dynamic programming semigroup property u(·, t + s) = S<sub>t</sub>(S<sub>s</sub> g) without requiring differentiability. That semigroup identity makes smooth touching-function tests verify the viscosity inequalities in a few lines.

**Wikipedia:** [Moreau envelope](https://en.wikipedia.org/wiki/Moreau_envelope). It says: “The Moreau envelope can also be seen as the infimal convolution between f and (1/2)‖⋅‖₂². By Hopf–Lax formula, the Moreau envelope is a viscosity solution to a Hamilton–Jacobi equation.”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)
- P.-L. Lions, Generalized Solutions of Hamilton–Jacobi Equations (1982)

### Hamilton–Jacobi generating functions transform Hamiltonian flows to rest

**Remember:** A complete solution S(q, P, t) of ∂ₜS + H(q, ∂<sub>q</sub> S) = 0 generates a canonical transform whose new Hamiltonian is zero.

*True by definition.* Rank \#1956. MSC 35F21 (Hamilton-Jacobi equations), 70H20, 37J35. arXiv math.AP, math.SG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A type-2 generating function S(q, P, t) defines a canonical transformation (q, p) ↔︎ (Q, P) via p = ∂S/∂q and Q = ∂S/∂P, shifting the Hamiltonian to K = H + ∂S/∂t. Hamilton's principal function S solves ∂ₜS + H(q, ∂<sub>q</sub> S, t) = 0.

**Problem.** Jacobi's theorem: given a complete integral S(q, P, t) of the Hamilton–Jacobi equation, setting P and Q = ∂S/∂P constant solves Hamilton's canonical ODEs explicitly.

**How the definition helps.** Because S solves ∂ₜS + H(q, ∂<sub>q</sub> S, t) = 0, the transformed Hamiltonian K vanishes identically, so Q′ = ∂K/∂P = 0 and P′ = −∂K/∂Q = 0 become trivial. Finding a separable complete integral is where integrability lives.

**Wikipedia:** [Canonical transformation](https://en.wikipedia.org/wiki/Canonical_transformation). It says: “Canonical transformations are useful in their own right, and also form the basis for the Hamilton–Jacobi equations (a useful method for calculating conserved quantities) and Liouville's theorem (itself the basis for classical statistical mechanics).”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed. (1989)

### Vanishing viscosity selects physical solutions of nonlinear first-order IVPs

**Remember:** Adding εΔu smooths nonlinear first-order shocks, and letting ε → 0 automatically satisfies viscosity and entropy selection.

*True by definition.* Rank \#7050. MSC 35F25 (Initial value problems for nonlinear first-order PDEs), 35F21, 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The vanishing viscosity method regularizes a nonlinear first-order initial value problem ∂ₜu + H(Du) = 0 (or ∂ₜu + f(u)ₓ = 0) by adding diffusion εΔu with ε &gt; 0 and passing to the limit u = lim<sub>ε→0</sub> u<sup>ε</sup>.

**Problem.** Whenever the viscous solutions u<sup>ε</sup> converge uniformly (or in L¹ for conservation laws) as ε → 0, the limit u is the unique viscosity (or entropy) solution of the inviscid initial value problem.

**How the definition helps.** At a local maximum of u<sup>ε</sup> − φ, the second derivative satisfies Δu<sup>ε</sup> ≤ Δφ, so εΔu<sup>ε</sup> ≤ εΔφ → 0 as ε → 0, leaving the exact viscosity inequality intact. The analytical work lies in proving uniform compactness bounds independent of ε.

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “For a given field u(x,t) and diffusion coefficient (or kinematic viscosity, as in the original fluid mechanical context) ν, the general form of Burgers' equation (also known as viscous Burgers' equation) in one space dimension is the dissipative system: ∂u∂t+u∂u∂x=ν∂2u∂x2.”

**Sources:**

- M. G. Crandall and P.-L. Lions, Viscosity solutions of Hamilton–Jacobi equations, Trans. AMS 277 (1983)

### Subunit Beltrami coefficients make planar first-order elliptic systems solvable

**Remember:** Requiring ‖μ‖∞ &lt; 1 in ∂̄w = μ∂w keeps μS a contraction on Lᵖ, solving the Beltrami system globally by Neumann series.

*Rules out counterexamples.* Rank \#2153. MSC 35F35 (Systems of linear first-order PDEs), 30C62, 35J46. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Beltrami equation ∂̄w = μ ∂w is a linear first-order planar elliptic system determined by a measurable coefficient μ ∈ L∞(ℂ) satisfying uniform ellipticity ‖μ‖∞ ≤ k &lt; 1.

**Problem.** Measurable Riemann mapping theorem (Ahlfors–Bers): for every μ ∈ L∞(ℂ) with ‖μ‖∞ &lt; 1, there exists a unique normalized quasiconformal homeomorphism w solving ∂̄w = μ ∂w.

**How the definition helps.** Because the Beurling singular integral operator S has L² norm 1 and Lᵖ norm continuous in p, choosing p near 2 makes ‖μ‖∞ ‖S‖<sub>Lᵖ</sub> &lt; 1, inverting I − μS by a convergent Neumann series immediately. Proving w is a homeomorphism requires Stoïlow factorization.

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “The most powerful, developed in the 1950s, provides global solutions of the equation on C and relies on the Lp theory of the Beurling transform, a singular integral operator defined on Lp(C) for all 1 &lt; p &lt; ∞.”

**Sources:**

- K. Astala, T. Iwaniec, G. Martin, Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane (2009)

### Contour winding numbers fix the Fredholm index of Riemann–Hilbert BVPs

**Remember:** Factoring a jump multiplier G = G₊ z<sup>κ</sup> G₋ turns holomorphic boundary jump systems into an explicit Fredholm index κ.

*True by definition.* Rank \#7051. MSC 35F45 (Boundary value problems for systems of linear first-order PDEs), 30E25, 45E05. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Riemann–Hilbert boundary value problem asks for a holomorphic function M on ℂ \\ Σ with prescribed jump M₊ = G M₋ across an oriented contour Σ. In the scalar case, the winding number κ = (1/2π) Δ\_Σ arg G defines its Birkhoff–Wiener–Hopf factorization index.

**Problem.** A scalar Riemann–Hilbert problem with Hölder-continuous nonvanishing jump G is Fredholm of index κ: it has κ independent solutions when κ ≥ 0 and requires \|κ\| orthogonality conditions when κ &lt; 0.

**How the definition helps.** Taking logarithms of z⁻κ G splits the multiplicative jump into an additive jump solved explicitly by the Cauchy integral formula, leaving only polynomial powers of z up to degree κ. Matrix Birkhoff factorization generalizes this to partial indices.

**Wikipedia:** [Riemann–Hilbert problem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_problem). It says: “Specifically, a Riemann–Hilbert problem is a boundary value problem for a holomorphic function on the complement of an oriented contour in the complex plane, with prescribed jump discontinuities across the contour.”

**Sources:**

- N. I. Muskhelishvili, Singular Integral Equations (1953)

### Convex entropy pairs symmetrize nonlinear systems of conservation laws

**Remember:** Changing variables to v = Dη(U) for a strictly convex entropy η symmetrizes ∂ₜU + ∇·F(U) = 0, giving local smooth existence.

*True by definition.* Rank \#893. MSC 35F50 (Systems of nonlinear first-order PDEs), 35L65, 35L45. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A strictly convex function η(U) with flux q(U) is an entropy–entropy flux pair for ∂ₜU + ∑ ∂ⱼ Fⱼ(U) = 0 when Dqⱼ = Dη · DFⱼ. The gradient v = Dη(U) defines the Godunov entropy variables.

**Problem.** Godunov–Mock theorem: a system of first-order conservation laws admits a strictly convex entropy if and only if rewriting it in entropy variables v = Dη(U) converts it into a symmetric hyperbolic system.

**How the definition helps.** Expressing U = Dη\*(v) and Fⱼ = Dψⱼ(v) as gradients of convex dual potentials makes the coefficient matrices D²η\*(v) &gt; 0 and D²ψⱼ(v) automatically symmetric by equality of mixed partial derivatives. Local well-posedness in Hˢ then follows directly from symmetric hyperbolic energy estimates.

**Wikipedia:** [Conservation law](https://en.wikipedia.org/wiki/Conservation_law). It says: “A local conservation law is usually expressed mathematically as a continuity equation, a partial differential equation which gives a relation between the amount of the quantity and the "transport" of that quantity.”

**Sources:**

- C. M. Dafermos, Hyperbolic Conservation Laws in Continuum Physics, 4th ed. (2016)

### Minimax value functions solve Hamilton–Jacobi–Isaacs differential games

**Remember:** Defining upper and lower values over nonanticipating strategies makes Isaacs's minimax PDE characterize zero-sum games.

*True by definition.* Rank \#2347. MSC 35F21 (Hamilton-Jacobi equations), 49N70, 91A23. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a two-player zero-sum differential game, the lower value V⁻ takes the infimum over Player 1's nonanticipating strategies of the supremum over Player 2's controls, and the upper value V⁺ reverses the order. Isaacs's condition asks that min<sub>a</sub> max<sub>b</sub> and max<sub>b</sub> min<sub>a</sub> of the Hamiltonian agree.

**Problem.** Evans–Souganidis theorem: V⁻ and V⁺ are the unique viscosity solutions of the lower and upper Hamilton–Jacobi–Isaacs PDEs, and when Isaacs's condition holds, the game has a value V⁻ = V⁺.

**How the definition helps.** Nonanticipating strategies let both V⁻ and V⁺ obey a minimax dynamic programming principle, whose infinitesimal limit is the Isaacs equation. Once both satisfy the same PDE under Isaacs's condition, viscosity uniqueness forces V⁻ = V⁺ immediately.

**Wikipedia:** [Differential game](https://en.wikipedia.org/wiki/Differential_game). It says: “In game theory, differential games are dynamic games that unfold in continuous time, meaning players’ actions and outcomes evolve smoothly rather than in discrete steps, and for which the rate of change of each state variable—like position, speed, or resource level—is governed by a differential equation.”

**Sources:**

- L. C. Evans and P. E. Souganidis, Differential games and representation formulas for solutions of Hamilton–Jacobi–Isaacs equations, Indiana Univ. Math. J. 33 (1984)

### Lifting Monge equations to cotangent bundles builds characteristic strips

**Remember:** Treating p = du as an independent cotangent variable turns fully nonlinear F(u, q, du) = 0 into closed ODEs for (q, u, p).

*Makes the theorem clean to state or prove.* Rank \#9003. MSC 35F20 (Nonlinear first-order PDEs), 53D10, 35A30. arXiv math.AP, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A fully nonlinear first-order PDE F(u, q, du) = 0 is a Monge equation defined by a smooth hypersurface {F = 0} inside the 1-jet space ℝ × T\*M. A characteristic strip is a curve (q(s), u(s), p(s)) solving Charpit's ODEs q′ = F<sub>p</sub>, p′ = −F<sub>q</sub> − p F<sub>u</sub>, u′ = p·F<sub>p</sub>.

**Problem.** Every smooth noncharacteristic initial strip (q₀, u₀, p₀) with F(u₀, q₀, p₀) = 0 and du₀ = p₀·dq₀ sweeps out a unique local smooth solution of the fully nonlinear PDE F(u, q, du) = 0.

**How the definition helps.** Lifting to (q, u, p) closes the derivative equations so F remains identically zero along the strip and the contact 1-form du − p·dq vanishes along the swept surface. Projecting back to M fails precisely at caustics where the strip folds over q-space.

**Wikipedia:** [Monge equation](https://en.wikipedia.org/wiki/Monge_equation). It says: “In modern notation, it is an equation on a differentiable manifold M defined by a function F:ℝ×T∗M→ℝ, where T∗M is the cotangent bundle. The problem is to find solutions of type u(q):M→ℝ, such thatF(u,q,du)=0.”

**Sources:**

- V. I. Arnold, Lectures on Partial Differential Equations (2004)

### Optical length compatibility characterizes solvability of eikonal BVPs

**Remember:** The eikonal Dirichlet BVP \|∇u\| = n(x), u\|∂Ω = g has a viscosity solution iff g(x) − g(y) ≤ dₙ(x, y) for all boundary x, y.

*Rules out counterexamples.* Rank \#9495. MSC 35F30 (Boundary value problems for nonlinear first-order PDEs), 35D40, 53C60. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a positive refractive index n(x) on Ω, the optical length of a curve γ is ∫ n(γ(s)) \|γ′(s)\| ds, and its infimum over curves in Ω defines the optical distance dₙ(x, y). Boundary data g are compatible when g(x) − g(y) ≤ dₙ(x, y) on ∂Ω.

**Problem.** The Dirichlet eikonal boundary value problem \|∇u\| = n(x) in Ω, u = g on ∂Ω admits a unique continuous viscosity solution if and only if g satisfies optical-length compatibility.

**How the definition helps.** Setting u(x) = inf<sub>y ∈ ∂Ω</sub> (g(y) + dₙ(x, y)) builds the maximal viscosity solution explicitly, and compatibility guarantees the infimum attains g(x) on ∂Ω rather than dropping strictly below it. Incompatible data violate the 1-Lipschitz bound in the optical metric.

**Wikipedia:** [Eikonal equation](https://en.wikipedia.org/wiki/Eikonal_equation). It says: “An eikonal equation (from Greek εἰκών, image) is a non-linear first-order partial differential equation that is encountered in problems of wave propagation.”

**Sources:**

- P.-L. Lions, Generalized Solutions of Hamilton–Jacobi Equations (1982)

### Pushforward measures solve the continuity equation without derivatives

**Remember:** Defining μₜ = (Φₜ)\#μ₀ via the flow map Φₜ automatically yields a weak measure solution of ∂ₜμ + ∇·(vμ) = 0.

*True by definition.* Rank \#5190. MSC 35F05 (Linear first-order PDEs), 28A33, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a flow map Φₜ generated by a velocity field v and an initial Radon measure μ₀, the pushforward measure μₜ = (Φₜ)\#μ₀ is defined by ∫ φ dμₜ = ∫ φ(Φₜ(x)) dμ₀(x) for every continuous test function φ.

**Problem.** If v is Lipschitz and generates the global flow Φₜ, then t ↦ μₜ = (Φₜ)\#μ₀ is a distributional solution of the continuity equation ∂ₜμₜ + ∇·(vₜ μₜ) = 0 with initial measure μ₀.

**How the definition helps.** Differentiating ∫ φ(Φₜ(x)) dμ₀(x) in time applies the chain rule to φ rather than to μ₀, producing ∫ (∇φ·vₜ)(Φₜ(x)) dμ₀ = ∫ ∇φ·vₜ dμₜ, which is the weak continuity equation verbatim. Extending this representation to nonsmooth fields requires Ambrosio's superposition principle.

**Wikipedia:** [Pushforward measure](https://en.wikipedia.org/wiki/Pushforward_measure). It says: “In measure theory, a pushforward measure (also known as push forward, push-forward or image measure) is obtained by transferring ("pushing forward") a measure from one measurable space to another using a measurable function.”

**Sources:**

- L. Ambrosio, N. Gigli, G. Savaré, Gradient Flows in Metric Spaces and in the Space of Probability Measures (2008)

### Inflow boundary splitting makes steady linear advection BVPs well-posed

**Remember:** Prescribing u only on the inflow part Γ₋ = {b·ν &lt; 0} of ∂Ω makes steady transport b·∇u + cu = f coercive in L².

*Rules out counterexamples.* Rank \#7549. MSC 35F15 (Boundary value problems for linear first-order PDEs), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For steady linear advection-reaction b·∇u + cu = f on a bounded domain Ω with outward normal ν, the inflow boundary is Γ₋ = {x ∈ ∂Ω: b(x)·ν(x) &lt; 0} and the outflow boundary is Γ₊ = {x ∈ ∂Ω: b(x)·ν(x) &gt; 0}. Data are prescribed solely on Γ₋.

**Problem.** If c − ½∇·b ≥ c₀ &gt; 0 in Ω, then prescribing u = g on Γ₋ gives a unique weak L² solution with a priori stability ‖u‖<sub>L²</sub> controlled by ‖f‖<sub>L²</sub> and the weighted inflow norm of g.

**How the definition helps.** Multiplying by u and integrating by parts gives ∫ (c − ½∇·b)u² + ½∫Γ₊ (b·ν)u² = ∫ fu + ½∫Γ₋ \|b·ν\|g², where the outflow boundary term is automatically nonnegative. Prescribing data on Γ₊ would overdetermine characteristics arriving from inside Ω.

**Wikipedia:** [Advection](https://en.wikipedia.org/wiki/Advection). It says: “During advection, a fluid transports some conserved quantity or material via bulk motion. The fluid's motion is described mathematically as a vector field, and the transported material is described by a scalar field showing its distribution over space.”

**Sources:**

- C. Bardos, Problèmes aux limites pour les équations aux dérivées partielles du premier ordre, Ann. Sci. ÉNS (1970)

### Perron's maximal subsolution solves nonlinear first-order BVPs via comparison

**Remember:** Taking u = sup{v: subsolution ≤ g} produces the unique viscosity solution of H(x, u, Du) = 0 whenever comparison holds.

*True by definition.* Rank \#10915. MSC 35F30 (Boundary value problems for nonlinear first-order PDEs), 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a subsolution u₋ and supersolution u₊ of a first-order BVP H(x, u, Du) = 0 in Ω, Ishii's Perron method defines u(x) = sup {v(x): v is a viscosity subsolution with u₋ ≤ v ≤ u₊}.

**Problem.** If comparison holds between sub- and supersolutions of H(x, u, Du) = 0 and a barrier pair u₋ ≤ u₊ attains the boundary data, then Perron's supremum u is the unique viscosity solution.

**How the definition helps.** Suprema of viscosity subsolutions stay subsolutions automatically; if u failed the supersolution test at any point, a small smooth bump above u there would create a strictly larger subsolution, contradicting maximality. Comparison then forces continuity and uniqueness.

**Wikipedia:** [Perron method](https://en.wikipedia.org/wiki/Perron_method). It says: “The Perron method works by finding the largest subharmonic function with boundary values below the desired values; the "Perron solution" coincides with the actual solution of the Dirichlet problem if the problem is soluble.”

**Sources:**

- H. Ishii, Perron's method for Hamilton–Jacobi equations, Duke Math. J. 55 (1987)

### Wiener–Hopf factorization splits half-space first-order IBVPs by direction

**Remember:** Splitting transformed symbols into upper- and lower-half-plane analytic factors isolates incoming waves in half-space IBVPs.

*True by definition.* Rank \#8519. MSC 35F46 (Initial-boundary value problems for systems of linear first-order PDEs), 45E10, 35C15. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wiener–Hopf method applies Fourier–Laplace transforms to a linear half-space PDE and decomposes the algebraic relation in a complex strip into functions Ξ₊ and Ψ₋ analytic in overlapping upper and lower half-planes.

**Problem.** Half-space linear first-order and mixed boundary problems reduce to a Wiener–Hopf factorization whose analytic continuation determines both the unknown boundary traces and the interior solution explicitly.

**How the definition helps.** Once the equation is rearranged so one side is analytic above and the other below, analytic continuation defines an entire function that Liouville's theorem pins down to a polynomial. Computing the multiplicative symbol factorization carries the real difficulty.

**Wikipedia:** [Wiener–Hopf method](https://en.wikipedia.org/wiki/Wiener%E2%80%93Hopf_method). It says: “The Wiener–Hopf method is a mathematical technique widely used in applied mathematics. It was initially developed by Norbert Wiener and Eberhard Hopf as a method to solve systems of integral equations, but has found wider use in solving two-dimensional partial differential equations with mixed boundary conditions on the same boundary.”

**Sources:**

- B. Noble, Methods Based on the Wiener–Hopf Technique (1958)

### Boundary Riemann solvers pick admissible traces for nonlinear system IBVPs

**Remember:** Allowing boundary traces reachable from datum U<sub>b</sub> by nonnegative-speed waves yields well-posed nonlinear hyperbolic IBVPs.

*Rules out counterexamples.* Rank \#7052. MSC 35F61 (Initial-boundary value problems for systems of nonlinear first-order PDEs), 35L65, 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a 1D nonlinear conservation law system Uₜ + F(U)ₓ = 0 on x &gt; 0 with boundary datum U<sub>b</sub>, the Dubois–LeFloch admissible boundary set consists of all states U₊ that arise at x = 0⁺ from solving a Riemann problem with left state U<sub>b</sub> and some right state.

**Problem.** Replacing the overdetermined equality U(0⁺, t) = U<sub>b</sub> by membership in the boundary Riemann set gives a consistent weak formulation of nonlinear hyperbolic IBVPs even when shocks hit or reverse at the boundary.

**How the definition helps.** By construction, waves of negative speed are absorbed outside the domain x &lt; 0, while only nonnegative-speed waves enter x &gt; 0, generalizing the Bardos–LeRoux–Nédélec scalar condition cleanly to systems. Global existence for small BV data then adapts wave-front tracking up to the boundary.

**Wikipedia:** [Shock wave](https://en.wikipedia.org/wiki/Shock_wave). It says: “Like an ordinary wave, a shock wave carries energy and can propagate through a medium, but is characterized by an abrupt, nearly discontinuous, change in pressure, temperature, and density of the medium.”

**Sources:**

- F. Dubois and P. LeFloch, Boundary conditions for nonlinear hyperbolic systems of conservation laws, J. Differential Equations 71 (1988)

### Hopf's dual formula solves nonconvex Hamilton–Jacobi IVPs with convex data

**Remember:** For convex initial data g and any continuous H, taking the double Legendre dual (g\* + tH)\* solves ∂ₜu + H(Du) = 0.

*True by definition.* Rank \#9004. MSC 35F25 (Initial value problems for nonlinear first-order PDEs), 35F21, 49L25. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Hopf's formula defines u(x, t) = sup<sub>p</sub> (p·x − g\*(p) − t H(p)) = (g\* + t H)\*(x), where g\* is the Legendre–Fenchel transform of the convex initial datum g. Unlike Hopf–Lax, it needs no convexity of H.

**Problem.** For uniformly Lipschitz convex initial data g and any continuous Hamiltonian H, Hopf's formula yields the unique viscosity solution of ∂ₜu + H(Du) = 0 with u(·, 0) = g.

**How the definition helps.** The formula writes u(·, t) as the pointwise supremum of affine planes p·x − tH(p) − g\*(p), each an exact classical solution of ∂ₜu + H(Du) = 0, so stability of viscosity subsolutions under suprema works directly. Verifying the supersolution property uses minimax duality.

**Wikipedia:** [Legendre transformation](https://en.wikipedia.org/wiki/Legendre_transformation). It says: “In mathematics, the Legendre transformation (or Legendre transform), first introduced by Adrien-Marie Legendre in 1787 when studying the minimal surface problem, is an involutive transformation on real-valued functions that are convex on a real variable.”

**Sources:**

- M. Bardi and L. C. Evans, On Hopf's formulas for solutions of Hamilton–Jacobi equations, Nonlinear Anal. 8 (1984)

### Exit-time control value functions solve Dirichlet Hamilton–Jacobi IBVPs

**Remember:** Stopping optimal control paths at the first exit time τ from Ω yields the viscosity solution of the Dirichlet HJ IBVP.

*True by definition.* Rank \#1462. MSC 35F31 (Initial-boundary value problems for nonlinear first-order PDEs), 49L25, 35F21. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bounded domain Ω, the exit-time value function minimizes running cost up to min(t, τ) plus boundary cost g on ∂Ω if the trajectory exits at τ ≤ t, or initial cost u₀ if it stays inside Ω up to time t.

**Problem.** Under local controllability near ∂Ω, the exit-time value function is the unique continuous viscosity solution of the Hamilton–Jacobi initial-boundary value problem on Ω × (0, T).

**How the definition helps.** Dynamic programming still holds up to the stopping time min(h, τ), giving the PDE in the interior while automatically enforcing the boundary and initial costs at exit. Local controllability prevents discontinuities where trajectories graze ∂Ω tangentially.

**Wikipedia:** [Optimal control](https://en.wikipedia.org/wiki/Optimal_control). It says: “Optimal control theory is a branch of control theory that deals with finding a control for a dynamical system over a period of time such that an objective function is optimized.”

**Sources:**

- M. Bardi and I. Capuzzo-Dolcetta, Optimal Control and Viscosity Solutions of Hamilton–Jacobi–Bellman Equations (1997)

### Maximally dissipative boundary subspaces yield L² decay for system IBVPs

**Remember:** Choosing a maximal boundary subspace M where ⟨A\_ν u, u⟩ ≥ 0 turns symmetric first-order IBVPs into L² contraction semigroups.

*True by definition.* Rank \#9916. MSC 35F46 (Initial-boundary value problems for systems of linear first-order PDEs), 35L50, 47D06. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a symmetric first-order system ∂ₜu + ∑ Aⱼ ∂ⱼu = 0 on Ω with boundary matrix A\_ν = ∑ νⱼ Aⱼ, a boundary subspace M(x) ⊂ ℝᵐ is maximally dissipative (nonnegative) if ⟨A\_ν u, u⟩ ≥ 0 on M and M is maximal with this property.

**Problem.** Lax–Phillips / Friedrichs theorem: imposing u(x, t) ∈ M(x) on ∂Ω makes the spatial operator maximally dissipative, yielding a unique L²-contractive solution for every initial datum.

**How the definition helps.** Integrating by parts yields d/dt ∫\|u\|² = −∫∂Ω ⟨A\_ν u, u⟩ ≤ 0 automatically, while maximality of M guarantees that the adjoint boundary condition matches the exact count of outgoing modes so λI + A is surjective. Checking maximality reduces to counting positive and negative eigenvalues of A\_ν.

**Wikipedia:** [Lumer–Phillips theorem](https://en.wikipedia.org/wiki/Lumer%E2%80%93Phillips_theorem). It says: “In mathematics, the Lumer–Phillips theorem, named after Günter Lumer and Ralph Phillips, is a result in the theory of strongly continuous semigroups that gives a necessary and sufficient condition for a linear operator in a Banach space to generate a contraction semigroup.”

**Sources:**

- P. D. Lax and R. S. Phillips, Local boundary conditions for dissipative symmetric linear differential operators, Comm. Pure Appl. Math. 13 (1960)

### Simple waves collapse nonlinear systems next to constant states to one ODE

**Remember:** Holding all but one Riemann invariant constant makes characteristics straight and reduces a system to one ODE.

*True by definition.* Rank \#5609. MSC 35F50 (Systems of nonlinear first-order PDEs), 35L65, 76N30. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A simple wave for a nonlinear first-order hyperbolic system Uₜ + A(U) Uₓ = 0 is a solution whose values trace a single integral curve of an eigenvector field r<sub>k</sub>(U) in state space, so all other Riemann invariants stay constant.

**Problem.** Courant–Friedrichs theorem: every smooth nonconstant flow adjacent to a constant state is a simple wave whose k-characteristics are straight lines carrying constant values of U.

**How the definition helps.** Along a 1D curve U(σ) with U′ = r<sub>k</sub>(U), the matrix equation A(U) Uₓ = λ<sub>k</sub>(U) Uₓ collapses to the single scalar equation σₜ + λ<sub>k</sub>(U(σ)) σₓ = 0, whose characteristics have constant slope λ<sub>k</sub>. Proving that any wave entering a constant region must be simple uses constancy of the remaining Riemann invariants.

**Wikipedia:** [Simple wave](https://en.wikipedia.org/wiki/Simple_wave). It says: “In the language of Riemann invariant, the simple wave can also be defined as the zone where all but one of the Riemann invariants are constant in the region of interest, and consequently, a simple wave zone is covered by arcs of characteristics that are straight lines.”

**Sources:**

- R. Courant and K. O. Friedrichs, Supersonic Flow and Shock Waves (1948)

### Viscosity boundary conditions restore well-posedness at grazing characteristics

**Remember:** Relaxing u = g on ∂Ω to min(H, u − g) ≤ 0 ≤ max(H, u − g) resolves outgoing characteristics in nonlinear first-order IBVPs.

*Rules out counterexamples.* Rank \#10916. MSC 35F31 (Initial-boundary value problems for nonlinear first-order PDEs), 35D40, 35F30. arXiv math.AP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function u satisfies the Dirichlet condition u = g on ∂Ω in the viscosity sense for ∂ₜu + H(x, Du) = 0 when either the boundary equality holds or the PDE inequality holds on ∂Ω: min(∂ₜu + H, u − g) ≤ 0 and max(∂ₜu + H, u − g) ≥ 0.

**Problem.** Even when characteristics exit Ω and classical Dirichlet data are overdetermined, the nonlinear first-order IBVP admits a unique viscosity solution satisfying the boundary condition in the viscosity sense.

**How the definition helps.** Allowing the PDE inequality to override u = g wherever characteristics carry interior values outward prevents boundary overdetermination while still enforcing u = g on inflow portions. Half-relaxed limits preserve this relaxed boundary condition under vanishing viscosity.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “It has been found that the viscosity solution is the natural solution concept to use in many applications of PDE's, including for example first order equations arising in dynamic programming (the Hamilton–Jacobi–Bellman equation), differential games (the Hamilton–Jacobi–Isaacs equation) or front evolution problems”

**Sources:**

- M. G. Crandall, H. Ishii, P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bull. AMS 27 (1992)

### Incoming flux eigenvalues fix boundary counts for steady nonlinear Euler BVPs

**Remember:** Incoming eigenvalues of the normal flux Jacobian fix the exact number of boundary data for steady Euler BVPs.

*Rules out counterexamples.* Rank \#8004. MSC 35F60 (Boundary value problems for systems of nonlinear first-order PDEs), 76N10, 35Q31. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a steady nonlinear first-order system ∑ ∂ⱼ Fⱼ(U) = 0 such as compressible Euler flow, linearizing around a boundary state yields the normal flux Jacobian A\_ν(U) = ∑ νⱼ DFⱼ(U). Its eigenvalue signs separate subsonic (mixed signs) from supersonic (all one sign) boundary regimes.

**Problem.** Local well-posedness of steady compressible Euler boundary value problems requires prescribing exactly as many boundary conditions as incoming eigenvalues of A\_ν(U) (all variables at supersonic inflow, none at supersonic outflow).

**How the definition helps.** Each incoming eigenvalue carries a characteristic wave from ∂Ω into Ω and needs one datum, while outgoing eigenvalues carry interior state to ∂Ω. Transonic transitions where an eigenvalue crosses zero change the PDE type from elliptic to hyperbolic and require nonlinear free-boundary analysis.

**Wikipedia:** [Euler equations (fluid dynamics)](https://en.wikipedia.org/wiki/Euler_equations_%28fluid_dynamics%29). It says: “The compressible Euler equations consist of equations for conservation of mass, balance of momentum, and balance of energy, together with a suitable constitutive equation for the specific energy density of the fluid.”

**Sources:**

- G.-Q. Chen and M. Feldman, The Mathematics of Shock Reflection–Diffraction and von Neumann's Conjectures (2018)

### Lagrange's boundary identity pairs first-order BVPs with adjoint inflow data

**Remember:** Integrating vLu − uL\*v swaps inflow and outflow boundaries, defining weak transport BVPs by duality.

*True by definition.* Rank \#8005. MSC 35F15 (Boundary value problems for linear first-order PDEs), 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a linear first-order operator Lu = b·∇u + cu, its formal adjoint is L\*v = −∇·(bv) + cv, linked by Lagrange's identity vLu − uL\*v = ∇·(buv). Homogeneous adjoint data are placed on the outflow boundary Γ₊.

**Problem.** A function u ∈ L²(Ω) solves the weak inflow boundary problem Lu = f, u\|<sub>Γ₋</sub> = g precisely when ∫ u L\*v = ∫ fv − ∫Γ₋ (b·ν)gv for all smooth v vanishing on Γ₊.

**How the definition helps.** Requiring test functions v to vanish on Γ₊ kills the unknown outflow trace u\|<sub>Γ₊</sub> in the boundary integral ∫∂Ω (b·ν)uv, leaving only the prescribed inflow datum g. Existence then reduces to a single L² coercivity estimate for L\* via Hahn–Banach.

**Wikipedia:** [Lagrange's identity (boundary value problem)](https://en.wikipedia.org/wiki/Lagrange%27s_identity_%28boundary_value_problem%29). It says: “In the study of ordinary differential equations and their associated boundary value problems in mathematics, Lagrange's identity, named after Joseph Louis Lagrange, gives the boundary terms arising from integration by parts of a self-adjoint linear differential operator.”

**Sources:**

- K. O. Friedrichs, Symmetric positive linear differential equations, Comm. Pure Appl. Math. 11 (1958)

### The LBB inf–sup condition makes Stokes saddle-point BVPs uniquely solvable

**Remember:** Bounding inf<sub>q</sub> sup<sub>v</sub> (q, div v)/(‖q‖ ‖v‖) ≥ β &gt; 0 recovers pressure uniquely and stabilizes Stokes saddle-point BVPs.

*Makes the theorem clean to state or prove.* Rank \#4018. MSC 35G45 (Boundary value problems for systems of linear higher-order PDEs), 35Q35, 65N30. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For the mixed weak formulation of the Stokes BVP (−Δu + ∇p = f, div u = 0), the Ladyzhenskaya–Babuška–Brezzi (LBB) inf–sup condition states that inf<sub>q ∈ L²₀</sub> sup<sub>v ∈ H¹₀</sub> (∫ q div v) / (‖q‖<sub>L²</sub> ‖v‖<sub>H¹</sub>) ≥ β &gt; 0.

**Problem.** Brezzi's saddle-point theorem: coercivity of the viscous form on ker(div) plus the LBB inf–sup condition guarantees a unique weak velocity–pressure pair (u, p) depending continuously on f.

**How the definition helps.** Coercivity on divergence-free fields solves for u immediately via Lax–Milgram, while the inf–sup bound means div: H¹₀ → L²₀ is surjective with bounded right inverse, uniquely recovering p with norm ≤ C/β. Constructing the Bogovskii right inverse of div on Lipschitz domains proves LBB.

**Wikipedia:** [Ladyzhenskaya–Babuška–Brezzi condition](https://en.wikipedia.org/wiki/Ladyzhenskaya%E2%80%93Babu%C5%A1ka%E2%80%93Brezzi_condition). It says: “In numerical partial differential equations, the Ladyzhenskaya–Babuška–Brezzi (LBB) condition is a sufficient condition for a saddle point problem to have a unique solution that depends continuously on the input data.”

**Sources:**

- F. Brezzi, On the existence, uniqueness and approximation of saddle-point problems arising from Lagrangian multipliers, RAIRO 8 (1974)

### Lopatinskii–Shapiro complementing makes higher-order elliptic BVPs Fredholm

**Remember:** Boundary symbols independent modulo the stable factor M⁺(ξ′, τ) characterize coercive order-2m elliptic BVPs.

*Makes the theorem clean to state or prove.* Rank \#4768. MSC 35G15 (Boundary value problems for linear higher-order PDEs), 35J40, 35B45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For an order-2m properly elliptic operator L and m boundary operators B₁, …, B<sub>m</sub> on ∂Ω, the Lopatinskii–Shapiro (complementing) condition requires the frozen boundary symbols b<sub>j</sub>(ξ′, τ) to be linearly independent modulo the polynomial M⁺(ξ′, τ) formed by the m roots of p<sub>2m</sub>(ξ′, τ) = 0 in the upper half-plane.

**Problem.** Agmon–Douglis–Nirenberg theorem: an elliptic higher-order BVP satisfies coercive Sobolev/Schauder a priori estimates and is Fredholm if and only if the Lopatinskii–Shapiro complementing condition holds at every boundary point.

**How the definition helps.** Independence modulo M⁺ says the half-line constant-coefficient ODE L(ξ′, −i∂<sub>y</sub>) v = 0 with boundary data B<sub>j</sub> v(0) = g<sub>j</sub> has a unique decaying solution on y &gt; 0, giving an explicit Poisson kernel immediately. Freezing coefficients and patching with partitions of unity then lifts the estimate to general domains.

**Wikipedia:** [Elliptic boundary value problem](https://en.wikipedia.org/wiki/Elliptic_boundary_value_problem). It says: “In general, a boundary-value problem (BVP) consists of a partial differential equation (PDE) subject to a boundary condition.”

**Sources:**

- S. Agmon, A. Douglis, L. Nirenberg, Estimates near the boundary for solutions of elliptic partial differential equations satisfying general boundary conditions I, Comm. Pure Appl. Math. 12 (1959)

### Korn's inequality controls full gradients by symmetric strain in elasticity BVPs

**Remember:** Bounding ‖∇u‖<sub>L²</sub> ≤ C(‖sym(∇u)‖<sub>L²</sub> + ‖u‖<sub>L²</sub>) makes Lamé's linear elasticity BVP coercive on H¹ for Lax–Milgram.

*Makes the theorem clean to state or prove.* Rank \#1772. MSC 35G45 (Boundary value problems for systems of linear higher-order PDEs), 74B05, 35J57. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The linearized strain tensor is the symmetric gradient ε(u) = ½(∇u + (∇u)ᵀ). Korn's inequality bounds the full gradient norm ‖∇u‖<sub>L²(Ω)</sub> by C(‖ε(u)‖<sub>L²(Ω)</sub> + ‖u‖<sub>L²(Ω)</sub>) on any Lipschitz domain Ω, and by C‖ε(u)‖<sub>L²(Ω)</sub> when u vanishes on a boundary piece of positive measure.

**Problem.** The Dirichlet and mixed traction boundary value problems of 3D linear elasticity admit unique weak solutions in H¹(Ω; ℝ³) (modulo rigid motions for pure traction).

**How the definition helps.** Elastic energy ∫ Cε(u):ε(u) depends only on the symmetric part ε(u), so Korn's inequality immediately upgrades strain positivity to full H¹ coercivity and lets Lax–Milgram finish the existence proof. Proving Korn's second inequality on general Lipschitz domains uses Lions's lemma on H⁻¹ distributions.

**Wikipedia:** [Korn's inequality](https://en.wikipedia.org/wiki/Korn%27s_inequality). It says: “In (linear) elasticity theory, the symmetric part of the gradient is a measure of the strain that an elastic body experiences when it is deformed by a given vector-valued function. The inequality is therefore an important tool as an a priori estimate in linear elasticity theory.”

**Sources:**

- P. G. Ciarlet, Linear and Nonlinear Functional Analysis with Applications (2013)

### Douglis–Nirenberg weights make mixed-order PDE systems elliptic

**Remember:** Assigning equation weights sᵢ and unknown weights tⱼ with ord Lᵢⱼ ≤ sᵢ + tⱼ makes mixed-order systems like Stokes elliptic.

*Makes the theorem clean to state or prove.* Rank \#8006. MSC 35G35 (Systems of linear higher-order PDEs), 35J48, 35Q35. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A linear PDE system ∑ L<sub>ij</sub>(x, ∂) u<sub>j</sub> = f<sub>i</sub> is Douglis–Nirenberg elliptic if integer weights s<sub>i</sub>, t<sub>j</sub> satisfy ord L<sub>ij</sub> ≤ s<sub>i</sub> + t<sub>j</sub> and the determinant of the weighted principal matrix (L'<sub>ij</sub>(x, ξ)) is nonzero for all ξ ≠ 0.

**Problem.** Every Douglis–Nirenberg elliptic system with smooth coefficients enjoys optimal weighted regularity: f<sub>i</sub> ∈ H<sup>k−s<sub>i</sub></sup><sub>loc</sub> forces u<sub>j</sub> ∈ H<sup>k+t<sub>j</sub></sup><sub>loc</sub> (for Stokes, velocity gains two derivatives and pressure gains one).

**How the definition helps.** Without weights, the Stokes matrix has determinant identically zero at top uniform order 2; choosing t = (2, 2, 2, 1) and s = (0, 0, 0, −1) yields weighted determinant −\|ξ\|⁶ ≠ 0 and restores a full elliptic parametrix. Extending the theory to boundaries requires the weighted ADN complementing condition.

**Wikipedia:** [Stokes flow](https://en.wikipedia.org/wiki/Stokes_flow). It says: “The equations of motion for Stokes flow, called the Stokes equations, are a linearization of the Navier–Stokes equations, and thus can be solved by a number of well-known methods for linear differential equations.”

**Sources:**

- A. Douglis and L. Nirenberg, Interior estimates for elliptic systems of partial differential equations, Comm. Pure Appl. Math. 8 (1955)

### Sectorial resolvent bounds give analytic smoothing for higher-order parabolic IVPs

**Remember:** Confining σ(A) to a sector with ‖(λ − A)⁻¹‖ ≤ M/\|λ\| makes e<sup>tA</sup> analytic and instantly smooths initial data.

*Makes the theorem clean to state or prove.* Rank \#6554. MSC 35G10 (Initial value problems for linear higher-order PDEs), 47D06, 35K30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A closed densely defined operator A on a Banach space is sectorial if its spectrum lies in a closed sector \|arg(−λ)\| ≤ ω &lt; π/2 and its resolvent satisfies ‖(λI − A)⁻¹‖ ≤ M/\|λ\| outside every slightly larger sector.

**Problem.** Every sectorial operator (including −(−Δ)<sup>m</sup> and Petrowsky 2b-parabolic operators) generates an analytic semigroup e<sup>tA</sup> whose trajectories u(t) = e<sup>tA</sup> u₀ belong to D(A<sup>k</sup>) for all t &gt; 0 and all k ≥ 1.

**How the definition helps.** The resolvent bound makes the Dunford contour integral (2πi)⁻¹ ∫ e<sup>λt</sup>(λI − A)⁻¹ dλ converge absolutely along rays in the left half-plane, and differentiating under the integral inserts λ<sup>k</sup> while keeping exponential decay e<sup>−c\|λ\|t</sup>. Establishing the sectorial bound for a specific PDE reduces to Agmon's elliptic estimate with parameter.

**Wikipedia:** [Sectorial operator](https://en.wikipedia.org/wiki/Sectorial_operator). It says: “Sectorial operators have applications in the theory of elliptic and parabolic partial differential equations, as they arise as generators of analytic semigroups.”

**Sources:**

- A. Lunardi, Analytic Semigroups and Optimal Regularity in Parabolic Problems (1995)

### Legendre–Hadamard rank-one positivity makes linear elastic systems coercive

**Remember:** Positivity A<sub>ij</sub><sup>αβ</sup> ξᵢξⱼ η\_αη\_β ≥ c\|ξ\|²\|η\|² on rank-one matrices still yields Gårding's inequality.

*Rules out counterexamples.* Rank \#6555. MSC 35G35 (Systems of linear higher-order PDEs), 35J47, 74B05. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A second-order linear system −∂i(A{ij}<sup>αβ</sup>(x) ∂<sub>j</sub> u\_β) = f\_α satisfies the Legendre–Hadamard (strong ellipticity) condition if ∑ A<sub>ij</sub><sup>αβ</sup> ξ<sub>i</sub> ξ<sub>j</sub> η\_α η\_β ≥ c \|ξ\|² \|η\|² for all vectors ξ ∈ ℝⁿ and η ∈ ℝᵐ.

**Problem.** Gårding's inequality for systems: a continuous-coefficient system satisfying the Legendre–Hadamard condition is coercive modulo L² on H¹₀(Ω; ℝᵐ), giving Fredholm solvability and interior regularity.

**How the definition helps.** For constant coefficients, Plancherel turns ∫ A(∇u, ∇u) into ∫ A(ξ ⊗ û(ξ), ξ ⊗ û(ξ)) dξ, which only ever evaluates the tensor A on rank-one matrices ξ ⊗ η. Patching frozen coefficients with a partition of unity then yields Gårding's inequality for continuous variable coefficients.

**Wikipedia:** [Linear elasticity](https://en.wikipedia.org/wiki/Linear_elasticity). It says: “The fundamental assumptions of linear elasticity are infinitesimal strains — meaning, "small" deformations — and linear relationships between the components of stress and strain — hence the "linear" in its name.”

**Sources:**

- M. Giaquinta and L. Martinazzi, An Introduction to the Regularity Theory for Elliptic Systems, Harmonic Maps and Minimal Graphs, 2nd ed. (2012)

### Föppl–von Kármán equations couple plate bending and stress via a compact bracket

**Remember:** Pairing deflection w with Airy stress Φ makes the Monge–Ampère bracket \[w, Φ\] weakly continuous in H²₀.

*True by definition.* Rank \#6556. MSC 35G60 (Boundary value problems for systems of nonlinear higher-order PDEs), 74K20, 35J60. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Föppl–von Kármán system couples two fourth-order PDEs on a planar plate Ω: Δ²w = \[w, Φ\] + f and Δ²Φ = −½\[w, w\], where \[u, v\] = u<sub>xx</sub>v<sub>yy</sub> + u<sub>yy</sub>v<sub>xx</sub> − 2u<sub>xy</sub>v<sub>xy</sub> is the symmetric Monge–Ampère bracket.

**Problem.** For clamped plate boundary data, the Föppl–von Kármán BVP admits weak solutions in H²₀(Ω) × H²₀(Ω) for all loads f ∈ H⁻², with buckling bifurcations governed by a compact cubic operator.

**How the definition helps.** Eliminating Φ = −½ (Δ²)⁻¹\[w, w\] turns the system into a coercive variational problem ∫ ½\|Δw\|² + ¼\|ΔΦ(w)\|² − fw, and because \[u, v\] is a null-Lagrangian divergence, it is weakly continuous on H²₀. Rigorous derivation from 3D nonlinear elasticity is due to Friesecke–James–Müller.

**Wikipedia:** [Föppl–von Kármán equations](https://en.wikipedia.org/wiki/F%C3%B6ppl%E2%80%93von_K%C3%A1rm%C3%A1n_equations). It says: “The Föppl–von Kármán equations, named after August Föppl and Theodore von Kármán, are a set of nonlinear partial differential equations describing the large deflections of thin flat plates.”

**Sources:**

- P. G. Ciarlet, Mathematical Elasticity, Vol. II: Theory of Plates (1997)

### Scaling virial identities rule out supercritical solutions on star-shaped domains

**Remember:** Varying energy under dilations u\_λ(x) = u(λx) exposes the critical Sobolev exponent ruling out BVP solutions.

*True by definition.* Rank \#8007. MSC 35G30 (Boundary value problems for nonlinear higher-order PDEs), 35J35, 35B33. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Pohozaev–Derrick virial identity tests a nonlinear elliptic or polyharmonic equation (−Δ)<sup>m</sup> u = f(u) against the radial dilation generator x·∇u, comparing how the kinetic integral ∫ \|∇<sup>m</sup> u\|² and potential integral ∫ F(u) scale under x ↦ λx.

**Problem.** On any bounded star-shaped domain Ω ⊂ ℝⁿ (n &gt; 2m), the supercritical Dirichlet problem (−Δ)<sup>m</sup> u = \|u\|<sup>p−2</sup>u with p ≥ 2n/(n − 2m) admits no nontrivial smooth solution.

**How the definition helps.** Integrating by parts turns the interior scaling mismatch ((n − 2m)/2 − n/p) ∫ \|u\|<sup>p</sup> into a boundary term with a fixed sign on star-shaped domains (where x·ν ≥ 0), forcing u ≡ 0 in one stroke. At the critical exponent, bubbling profiles can exist when domain topology is nontrivial.

**Wikipedia:** [Derrick's theorem](https://en.wikipedia.org/wiki/Derrick%27s_theorem). It says: “Derrick's theorem is an argument by physicist G. H. Derrick which shows that stationary localized solutions to a nonlinear wave equation or nonlinear Klein–Gordon equation in spatial dimensions three and higher are unstable.”

**Sources:**

- S. I. Pohozaev, Eigenfunctions of the equation Δu + λf(u) = 0, Soviet Math. Dokl. 6 (1965)

### Fokas's global relation fixes boundary counts for higher-order dispersive IBVPs

**Remember:** Evaluating the spectral global relation at roots of ω(k) = ω(ν) eliminates unknown boundary traces and fixes data counts.

*True by definition.* Rank \#9496. MSC 35G16 (Initial-boundary value problems for linear higher-order PDEs), 35C15, 35G10. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear constant-coefficient evolution PDE ∂ₜu + ω(−i∂ₓ)u = 0 on the half-line x &gt; 0, Fokas's unified transform derives a global relation coupling the spatial Fourier transform û(k, t) with time-transformed boundary traces at x = 0.

**Problem.** The global relation determines the exact number of well-posed boundary conditions at x = 0 (one for ∂ₜu + ∂ₓ³u = 0, two for ∂ₜu − ∂ₓ³u = 0) and yields an explicit contour-integral solution formula.

**How the definition helps.** Inverting k-roots that keep Re(ω(k)) ≥ 0 and using the symmetries ω(ν(k)) = ω(k) produces an algebraic system that eliminates all unprescribed boundary derivatives. Deforming the Fourier contour into the complex k-plane then yields uniformly convergent integral representations.

**Wikipedia:** [Fokas method](https://en.wikipedia.org/wiki/Fokas_method). It says: “The Fokas method, or unified transform, is an algorithmic procedure for analysing boundary value problems for linear partial differential equations and for an important class of nonlinear PDEs belonging to the so-called integrable systems.”

**Sources:**

- A. S. Fokas, A Unified Approach to Boundary Value Problems (2008)

### Fourth-order hyperviscosity stabilizes Kuramoto–Sivashinsky negative diffusion

**Remember:** In ∂ₜu + u∂ₓu + ∂ₓ²u + ∂ₓ⁴u = 0, fourth-order damping \|k\|⁴ overwhelms unstable \|k\|² modes, giving global bounded solutions.

*True by definition.* Rank \#8520. MSC 35G25 (Initial value problems for nonlinear higher-order PDEs), 35B41, 35Q53. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Kuramoto–Sivashinsky equation ∂ₜu + u∂ₓu + ∂ₓ²u + ∂ₓ⁴u = 0 combines Burgers advection with backward-heat instability (+∂ₓ²) and fourth-order hyperviscous damping (+∂ₓ⁴).

**Problem.** On any periodic interval of length L, the Kuramoto–Sivashinsky initial value problem is globally well-posed in L² and possesses a finite-dimensional compact global attractor.

**How the definition helps.** In Fourier modes, the linear symbol k² − k⁴ is positive only for finitely many low modes \|k\| &lt; 1 and strongly dissipative like −k⁴ at high frequencies, so energy pumped at large scales is drained at small scales. Proving an L² absorbing ball independent of initial size uses a shifted background profile φ.

**Wikipedia:** [Kuramoto–Sivashinsky equation](https://en.wikipedia.org/wiki/Kuramoto%E2%80%93Sivashinsky_equation). It says: “In mathematics, the Kuramoto–Sivashinsky equation (also called the KS equation) is a partial differential equation used to model complex patterns and chaotic behavior in physical systems. It is one of the simplest PDEs known to exhibit chaos.”

**Sources:**

- P. Collet, J.-P. Eckmann, H. Epstein, J. Stubbe, A global attracting set for the Kuramoto–Sivashinsky equation, Comm. Math. Phys. 152 (1993)

### Momentum density m = u − uₓₓ exposes peakon waves in Camassa–Holm IVPs

**Remember:** Rewriting Camassa–Holm in momentum m = (1 − ∂ₓ²)u yields transport mₜ + umₓ + 2uₓm = 0, revealing peakons and wave breaking.

*True by definition.* Rank \#7550. MSC 35G25 (Initial value problems for nonlinear higher-order PDEs), 35Q53, 37K10. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Applying the Helmholtz operator (1 − ∂ₓ²) to the solution u of the Camassa–Holm equation uₜ − uₓₓₜ + 3uuₓ = 2uₓuₓₓ + uuₓₓₓ defines the momentum density m = u − uₓₓ, which satisfies mₜ + umₓ + 2uₓm = 0.

**Problem.** Along characteristics x′ = u(x, t), m(x(t), t) (x<sub>a</sub>(t))² stays constant: sign-definite m₀ gives global smooth solutions, while sign changes allow finite-time wave breaking and peaked soliton (peakon) solutions c e⁻\|ˣ⁻ᶜᵗ\|.

**How the definition helps.** Because the Green's function of 1 − ∂ₓ² is ½ e⁻\|ˣ\|, a Dirac delta in m produces a peaked wave u = c e⁻\|ˣ⁻ᶜᵗ\|, while m x<sub>a</sub>² invariance immediately preserves positivity of m and bounds ‖uₓ‖∞. Continuing solutions past wave breaking requires conservative or dissipative weak formulations.

**Wikipedia:** [Camassa–Holm equation](https://en.wikipedia.org/wiki/Camassa%E2%80%93Holm_equation). It says: “In the special case that κ is equal to zero, the Camassa–Holm equation has peakon solutions: solitons with a sharp peak, so with a discontinuity at the peak in the wave slope.”

**Sources:**

- R. Camassa and D. D. Holm, An integrable shallow water equation with peaked solitons, Phys. Rev. Lett. 71 (1993)

### Diffuse phase-field systems replace moving boundaries with smooth coupled IBVPs

**Remember:** Coupling a smooth order parameter φ to temperature replaces free-boundary tracking with a globally solvable parabolic IBVP.

*True by definition.* Rank \#6557. MSC 35G61 (Initial-boundary value problems for systems of nonlinear higher-order PDEs), 35K55, 80A22. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A phase-field system (such as Caginalp's model) replaces a sharp moving phase boundary by a smooth order parameter φ ∈ \[−1, 1\] coupled to temperature θ through a double-well Helmholtz free energy with interfacial width ε &gt; 0.

**Problem.** For every ε &gt; 0, the coupled phase-field IBVP has global smooth solutions even through topological mergers, and as ε → 0 it converges to the sharp-interface Stefan or Gibbs–Thomson free-boundary problem.

**How the definition helps.** Eliminating the moving interface turns the problem into a standard coupled nonlinear PDE on a fixed domain with a joint Lyapunov free energy controlling both φ and θ. Proving the rigorous sharp-interface limit ε → 0 uses matched asymptotics or Γ-convergence of gradient flows.

**Wikipedia:** [Phase-field model](https://en.wikipedia.org/wiki/Phase-field_model). It says: “The method substitutes boundary conditions at the interface by a partial differential equation for the evolution of an auxiliary field (the phase field) that takes the role of an order parameter.”

**Sources:**

- G. Caginalp, An analysis of a phase field model of a free boundary, Arch. Rational Mech. Anal. 92 (1986)

### Swift–Hohenberg free energy casts fourth-order pattern formation as gradient flow

**Remember:** Writing ∂ₜu = −δE/δu for E = ∫ ½\|(1 + Δ)u\|² − ½ru² + ¼u⁴ makes fourth-order pattern dynamics strictly energy-decreasing.

*True by definition.* Rank \#9005. MSC 35G20 (Nonlinear higher-order PDEs), 35B36, 35K58. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Swift–Hohenberg equation ∂ₜu = ru − (1 + Δ)²u − u³ is the L² gradient flow of the fourth-order Lyapunov functional E(u) = ∫ (½((1 + Δ)u)² − ½ru² + ¼u⁴) dx.

**Problem.** Along every smooth solution on a periodic or Neumann domain, dE/dt = −∫ (∂ₜu)² dx ≤ 0, ruling out periodic orbits and forcing bounded trajectories to approach equilibria.

**How the definition helps.** Computing the L² variation of ½∫((1 + Δ)u)² gives (1 + Δ)²u directly, so dE/dt = −‖∂ₜu‖²<sub>L²</sub> holds in one line and selects wavenumber \|k\| ≈ 1 where (1 − \|k\|²)² vanishes. Determining which periodic roll or hexagon pattern minimizes E requires bifurcation analysis.

**Wikipedia:** [Swift–Hohenberg equation](https://en.wikipedia.org/wiki/Swift%E2%80%93Hohenberg_equation). It says: “The Swift–Hohenberg equation (named after Jack B. Swift and Pierre Hohenberg) is a partial differential equation noted for its pattern-forming behaviour.”

**Sources:**

- M. C. Cross and P. C. Hohenberg, Pattern formation outside of equilibrium, Rev. Mod. Phys. 65 (1993)

### Weighted entropies preserve nonnegativity in fourth-order thin-film IVPs

**Remember:** Choosing G″(h) = h⁻ⁿ makes ∫G(h) nonincreasing for ∂ₜh + (hⁿhₓₓₓ)ₓ = 0, replacing the missing fourth-order maximum principle.

*Makes the theorem clean to state or prove.* Rank \#7053. MSC 35G25 (Initial value problems for nonlinear higher-order PDEs), 35K65, 76A20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For the degenerate fourth-order thin-film equation ∂ₜh + ∂ₓ(hⁿ ∂ₓ³h) = 0 (n &gt; 0), the Bernis–Friedman entropy is ∫ G(h) dx where G″(h) = h⁻ⁿ blows up as h → 0⁺.

**Problem.** Bernis–Friedman theorem: for nonnegative initial film thickness h₀ ∈ H¹ with finite entropy, the thin-film equation admits a global nonnegative weak solution (and strictly positive when n ≥ 4).

**How the definition helps.** Testing the PDE with G′(h) cancels the degenerate mobility hⁿ via hⁿ G″(h) = 1, leaving d/dt ∫ G(h) = −∫ (hₓₓ)² dx ≤ 0 directly; because G(h) → +∞ at h = 0, finite entropy prevents negative values. Constructing solutions via positive regularization hⁿ + ε carries the analytic compactness work.

**Wikipedia:** [Thin-film equation](https://en.wikipedia.org/wiki/Thin-film_equation). It says: “In fluid mechanics, the thin-film equation is a partial differential equation that approximately predicts the time evolution of the thickness h of a liquid film that lies on a surface.”

**Sources:**

- F. Bernis and A. Friedman, Higher order nonlinear degenerate parabolic equations, J. Differential Equations 83 (1990)

### Free-surface determinant zeros predict Rayleigh waves in elastodynamic IBVPs

**Remember:** Vanishing of the traction Lopatinskii determinant at real speed c<sub>R</sub> &lt; c<sub>S</sub> produces surface-localized Rayleigh elastic waves.

*True by definition.* Rank \#7551. MSC 35G46 (Initial-boundary value problems for systems of linear higher-order PDEs), 74J15, 35L53. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a half-space elastic solid with zero boundary traction σν = 0, searching for exponentially decaying P- and S-wave combinations of phase speed c gives the Rayleigh secular equation (2 − c²/c<sub>S</sub>²)² − 4√(1 − c²/c<sub>P</sub>²)√(1 − c²/c<sub>S</sub>²) = 0.

**Problem.** For every isotropic elastic medium with c<sub>P</sub> &gt; c<sub>S</sub> &gt; 0, the Rayleigh determinant has a unique real root c<sub>R</sub> ∈ (0, c<sub>S</sub>), proving the existence of nondispersive surface-guided waves along traction-free boundaries.

**How the definition helps.** The Rayleigh polynomial is simply the boundary Lopatinskii determinant for the elastodynamic IBVP; it changes sign between c = 0 and c = c<sub>S</sub>, guaranteeing a unique root where uniform Lopatinskii fails on the real axis. Because the zero is simple, the traction IBVP remains well-posed with a half-derivative boundary loss.

**Wikipedia:** [Rayleigh wave](https://en.wikipedia.org/wiki/Rayleigh_wave). It says: “In solid mechanics, Rayleigh waves are a type of surface acoustic wave that travel along the surface of solids.”

**Sources:**

- J. D. Achenbach, Wave Propagation in Elastic Solids (1973)

### Boussinesq shallow-water systems balance weak nonlinearity with dispersion

**Remember:** Keeping order-ε third-order dispersion in shallow-water systems regularizes shocks into stable solitary waves.

*True by definition.* Rank \#7552. MSC 35G55 (Initial value problems for systems of nonlinear higher-order PDEs), 76B15, 35Q35. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Boussinesq water-wave systems couple surface elevation η and horizontal velocity u by adding third-order dispersive terms (such as b u<sub>xxt</sub> or c η<sub>xxx</sub>) to the quasilinear shallow-water equations.

**Problem.** When the Boussinesq parameters satisfy the linear dispersion well-posedness sign conditions, the coupled system is locally well-posed in Sobolev spaces and admits stable bidirectional solitary wave profiles.

**How the definition helps.** Dispersion spreads high-frequency waves at differing speeds, countering the nonlinear steepening that drives shock formation in pure shallow-water equations. Choosing the right sign of the dispersive parameter avoids the ill-posed short-wave exponential blow-up of the original 'bad' Boussinesq equation.

**Wikipedia:** [Boussinesq approximation (water waves)](https://en.wikipedia.org/wiki/Boussinesq_approximation_%28water_waves%29). It says: “This results in non-linear partial differential equations, called Boussinesq-type equations, which incorporate frequency dispersion (as opposite to the shallow water equations, which are not frequency-dispersive).”

**Sources:**

- J. L. Bona, M. Chen, J.-C. Saut, Boussinesq equations and other systems for small-amplitude long waves in nonlinear dispersive media I, J. Nonlinear Sci. 12 (2002)

### Subcritical Sobolev embeddings make higher-order variational BVPs attain minima

**Remember:** Compactness of Hᵐ₀(Ω) ↪︎ Lᵖ(Ω) for p &lt; 2n/(n − 2m) lets direct minimization solve nonlinear order-2m Dirichlet BVPs.

*True by definition.* Rank \#10296. MSC 35G30 (Boundary value problems for nonlinear higher-order PDEs), 46E35, 35J35. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For integer order m ≥ 1 and bounded Ω ⊂ ℝⁿ, the Rellich–Kondrachov Sobolev embedding Hᵐ₀(Ω) ↪︎ Lᵖ(Ω) is compact whenever 1 ≤ p &lt; 2n/(n − 2m) (or all p &lt; ∞ when 2m ≥ n).

**Problem.** Every coercive nonlinear higher-order Dirichlet BVP (−Δ)<sup>m</sup> u = f(x, u) with subcritical polynomial growth admits a weak solution in Hᵐ₀(Ω) as a minimizer or mountain-pass critical point of its energy.

**How the definition helps.** Weak lower semicontinuity of ∫ \|∇<sup>m</sup> u\|² combined with strong Lᵖ convergence from compact embedding passes directly to the limit in the nonlinear energy functional. At the critical exponent p = 2n/(n − 2m), compactness fails due to concentration bubbles.

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality). It says: “They are used to prove the Sobolev embedding theorem, which gives inclusions between certain Sobolev spaces, and the Rellich–Kondrachov theorem which gives slightly stronger conditions under which some Sobolev spaces are compactly embedded in others.”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### Clamped boundary space H²₀ turns the biharmonic equation into convex minimization

**Remember:** Prescribing u = ∂\_ν u = 0 on ∂Ω puts Δ²u = f in H²₀(Ω), where minimizing ½∫\|Δu\|² − ∫fu gives a unique solution.

*True by definition.* Rank \#7553. MSC 35G15 (Boundary value problems for linear higher-order PDEs), 35J30, 35J40. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The biharmonic equation Δ²u = f is a fourth-order elliptic PDE whose clamped boundary condition fixes both u and its normal derivative ∂\_ν u on ∂Ω, placing weak solutions in the Sobolev space H²₀(Ω).

**Problem.** On any bounded open set Ω with f ∈ L²(Ω), the clamped biharmonic problem Δ²u = f with u = ∂\_ν u = 0 on ∂Ω has a unique weak solution in H²₀(Ω).

**How the definition helps.** Two integrations by parts leave no boundary terms when both u and ∇u vanish on ∂Ω, turning ∫(Δ²u)v into the symmetric coercive bilinear form ∫(Δu)(Δv) on H²₀(Ω). Lax–Milgram or direct minimization of the bending energy ½∫\|Δu\|² − ∫fu then yields existence and uniqueness in one step.

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “In mathematics, the biharmonic equation is a fourth-order partial differential equation which arises in areas of continuum mechanics, including linear elasticity theory and the solution of Stokes flows. Specifically, it is used in the modeling of thin structures that react elastically to external forces.”

**Sources:**

- F. Gazzola, H.-C. Grunau, and G. Sweers, Polyharmonic Boundary Value Problems (2010)
- L. C. Evans, Partial Differential Equations, 2nd ed. (2010)

### Hörmander's bracket-generating condition makes sums of squares hypoelliptic

**Remember:** When vector fields Xⱼ and their iterated Lie brackets span every tangent space, Σ Xⱼ² + X₀ is hypoelliptic.

*Rules out counterexamples.* Rank \#1604. MSC 35H10 (Hypoelliptic equations), 35S05, 60H50. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Smooth vector fields X₁, …, Xₘ₊₁ satisfy Hörmander's condition when they and their repeated Lie brackets span the tangent space at every point. The brackets are \[Xᵢ, Xⱼ\], \[Xᵢ, \[Xⱼ, Xₖ\]\] and so on. An operator D is hypoelliptic when every distribution (generalized function) u with smooth Du is itself smooth.

**Problem.** If X₁, …, Xₘ₊₁ satisfy Hörmander's condition, then D = X₁² + … + Xₘ² + Xₘ₊₁ is hypoelliptic. This covers the Kolmogorov operator ∂ₓ² + x∂ᵧ − ∂ₜ and the Grushin operator ∂ₓ² + x²∂ᵧ², which are not elliptic.

**How the definition helps.** The brackets supply every missing direction, and Hörmander's estimate turns this into a gain of a fixed fraction of a derivative. The condition removes degenerate cases such as D = ∂ₓ² on ℝ², where the only field is ∂ₓ and every bracket vanishes. There, u(x, y) = δ(y), a point mass in y, solves Du = 0 but is not smooth.

**Wikipedia:** [Hörmander's condition](https://en.wikipedia.org/wiki/H%C3%B6rmander%27s_condition). It says: “The great achievement of Hörmander's 1967 paper was to show that a smooth fundamental solution exists under a considerably weaker assumption: the parabolic version of the condition that now bears his name.”

**Paper or page:** [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture](https://arxiv.org/abs/2201.12060v2). It says: “Then D=∑ᵢ₌₁ᵐXᵢ²+Xₘ₊₁ is hypoelliptic, i.e., if u is a distribution on M such that Du is smooth, then u is smooth.”

**Sources:**

- [Hörmander, L. (1967). Hypoelliptic second order differential equations. Acta Mathematica 119, 147–171.](https://doi.org/10.1007/BF02392081)
- [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture, arXiv:2201.12060v2](https://arxiv.org/abs/2201.12060v2)

### Complex zeros escaping the reals characterize constant-coefficient hypoellipticity

**Remember:** Requiring \|Im ζ\| → ∞ along complex zeros of a(ζ) turns constant-coefficient hypoellipticity into a polynomial test.

*Makes the theorem clean to state or prove.* Rank \#4387. MSC 35H10 (Hypoelliptic equations), 35E20. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let a(D) be a constant-coefficient differential operator of order m with polynomial symbol a(ξ). Hörmander's condition says that \|Im ζ\| → ∞ whenever ζ → ∞ within the complex zero set of a. The operator a(D) is hypoelliptic if, on every open set, each distribution u with smooth a(D)u is smooth.

**Problem.** Hörmander's theorem: a(D) is hypoelliptic if and only if Hörmander's condition holds. Then every solution of a(D)u = f with f in the local Sobolev space Hˢ lies in Hˢ⁺ᵟᵐ, for a fixed δ &gt; 0.

**How the definition helps.** The condition turns a regularity property of all distributions into an algebraic property of one polynomial. The heat symbol iτ + η·η passes: on its zeros τ = iη·η, a bounded imaginary part forces a bounded zero. The wave operator fails: −τ² + \|ξ\|² has real zeros τ = ±\|ξ\| going to infinity.

**Wikipedia:** [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “is hypoelliptic but not elliptic. However, the operator for the wave equation (P(u)=uₜₜ − c²Δu) P=∂ₜ² − c²Δₓ (where c≠0) is not hypoelliptic.”

**Paper or page:** [Spectrum of differential operators with elliptic adjoint on a scale of localized Sobolev spaces](https://arxiv.org/abs/2102.13456v3). It says: “If \|ζ\| → ∞ for 𝒵(a), then \|Im ζ\| → ∞;”

**Sources:**

- [Hörmander, L. (1955). On the theory of general partial differential operators. Acta Mathematica 94, 161–248.](https://doi.org/10.1007/BF02392492)
- [Spectrum of differential operators with elliptic adjoint on a scale of localized Sobolev spaces, arXiv:2102.13456v3](https://arxiv.org/abs/2102.13456v3)

### Heisenberg dilations give the sub-Laplacian an exact homogeneous fundamental solution

**Remember:** With Heisenberg norm ‖(x,y,t)‖ = ((x²+y²)² + t²)¹/⁴, Folland's kernel c‖g‖²⁻ᵟ solves Δ<sub>H</sub> u = δ in homogeneous dimension Q.

*True by definition.* Rank \#338. MSC 35H20 (Subelliptic equations), 35H10, 22E25. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On the Heisenberg group ℍⁿ with horizontal vector fields X<sub>j</sub>, Y<sub>j</sub> spanning \[X<sub>j</sub>, Y<sub>j</sub>\] = T, the sub-Laplacian Δ<sub>H</sub> = ∑ (X<sub>j</sub>² + Y<sub>j</sub>²) is homogeneous of degree 2 under the anisotropic dilations δ<sub>r</sub>(x, y, t) = (rx, ry, r²t), whose Jacobian is r<sup>Q</sup> with homogeneous dimension Q = 2n + 2.

**Problem.** Folland's theorem (1973): the Korányi gauge ‖(x, y, t)‖ = ((\|x\|² + \|y\|²)² + t²)¹/⁴ gives an explicit fundamental solution c<sub>n</sub> ‖g‖<sup>2−Q</sup> of −Δ<sub>H</sub>, yielding subelliptic Sobolev gain of one derivative along every direction.

**How the definition helps.** Because the Korányi gauge is radial and degree-1 homogeneous for δ<sub>r</sub>, radial differentiation turns Δ<sub>H</sub>(‖g‖<sup>2−Q</sup>) = 0 off the origin into a one-line calculation matching the Euclidean Newtonian potential \|x\|<sup>2−n</sup>. Convolution with this kernel then yields Lᵖ subelliptic regularity via singular integrals on homogeneous spaces.

**Wikipedia:** [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “Thus the horizontal vector fields Xj,Yj, together with their first commutators, span the whole tangent space. This is the simplest model of the Hörmander bracket condition, and it implies that sums of squares of the horizontal vector fields are hypoelliptic.”

**Sources:**

- G. B. Folland, A fundamental solution for a subelliptic operator, Bull. AMS 79 (1973)

### Carnot–Carathéodory balls turn subelliptic PDEs into doubling metric analysis

**Remember:** Horizontal-path distance d<sub>CC</sub> makes subelliptic balls doubling and Poincaré-valid, unlocking Harnack and Hölder regularity.

*Makes the theorem clean to state or prove.* Rank \#6558. MSC 35H20 (Subelliptic equations), 53C17, 35B65. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given bracket-generating vector fields X₁, …, X<sub>m</sub> on a manifold, the Carnot–Carathéodory distance d<sub>CC</sub>(x, y) is the infimum length of horizontal curves tangent to span{X₁, …, X<sub>m</sub>} joining x to y.

**Problem.** Chow–Rashevsky and Nagel–Stein–Wainger theorems: d<sub>CC</sub> is finite and induces the manifold topology, and Carnot–Carathéodory balls satisfy volume doubling and Poincaré inequalities, yielding subelliptic Harnack and Moser–De Giorgi regularity.

**How the definition helps.** Replacing Euclidean balls by anisotropic d<sub>CC</sub>-balls aligns the geometry with the degenerate diffusion directions so horizontal gradients control oscillation on every ball. Estimating ball volumes via determinants of commutator frames is the key Nagel–Stein–Wainger theorem.

**Wikipedia:** [Chow–Rashevsky theorem](https://en.wikipedia.org/wiki/Chow%E2%80%93Rashevsky_theorem). It says: “The theorem has a number of equivalent statements, one of which is that the topology induced by the Carnot–Carathéodory metric is equivalent to the intrinsic (locally Euclidean) topology of the manifold.”

**Sources:**

- A. Nagel, E. M. Stein, S. Wainger, Balls and metrics defined by vector fields I: Basic properties, Acta Math. 155 (1985)

### Drift–diffusion commutators make kinetic Fokker–Planck equations hypoelliptic

**Remember:** In Kolmogorov's ∂ₜ + v·∇ₓ − Δᵥ, the bracket \[v·∇ₓ, ∂ᵥ\] = −∂ₓ transfers velocity diffusion to space, giving a smooth kernel.

*True by definition.* Rank \#4388. MSC 35H10 (Hypoelliptic equations), 35Q84, 35K70. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Kolmogorov's kinetic Fokker–Planck (Klein–Kramers) operator K = ∂ₜ + v·∇ₓ − Δᵥ diffuses only in velocity v while transporting position x at speed v. It is degenerate parabolic rather than elliptic, yet its Lie bracket \[v·∇ₓ, ∂ᵥ\] = −∂ₓ spans spatial derivatives.

**Problem.** Kolmogorov's theorem (1934): despite diffusing only in v, K has an explicit C∞ Gaussian fundamental solution in (t, x, v) for all t &gt; 0 and is hypoelliptic.

**How the definition helps.** Changing to Galilean-shifted coordinates (x − tv, v) turns K into a quadratic Gaussian exponent whose covariance matrix is strictly positive definite for every t &gt; 0, giving instantaneous C∞ smoothing in both x and v simultaneously. This explicit example directly inspired Hörmander's general bracket theorem.

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “When applied to particle position and momentum distributions, it is known as the Klein–Kramers equation.”

**Sources:**

- A. N. Kolmogorov, Zufällige Bewegungen, Ann. of Math. 35 (1934)

### Weighted principal symbols unify elliptic and parabolic PDEs as quasielliptic

**Remember:** Assigning coordinate weights qⱼ = 1/mⱼ so ∑<sub>⟨α,q⟩=1</sub> a\_α ξ<sup>α</sup> ≠ 0 makes parabolic and mixed-order operators quasielliptic.

*Makes the theorem clean to state or prove.* Rank \#6559. MSC 35H30 (Quasielliptic equations), 35H10, 35K25. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given positive integer directional orders m₁, …, m<sub>n</sub> and weights q<sub>j</sub> = 1/m<sub>j</sub>, an operator P(D) = ∑<sub>⟨α, q⟩ ≤ 1</sub> a\_α D<sup>α</sup> is quasielliptic if its weighted principal symbol P<sub>0</sub>(ξ) = ∑<sub>⟨α, q⟩ = 1</sub> a\_α ξ<sup>α</sup> vanishes only at ξ = 0.

**Problem.** Every quasielliptic operator (including the heat operator ∂ₜ − Δ with weights (½, ¼, …, ¼) and higher-order parabolic operators ∂ₜ + (−Δ)<sup>b</sup>) is hypoelliptic and gains m<sub>j</sub> derivatives in coordinate x<sub>j</sub>.

**How the definition helps.** Under the anisotropic scaling ξ<sub>j</sub> ↦ λ<sup>q<sub>j</sub></sup> ξ<sub>j</sub>, P<sub>0</sub> is homogeneous of degree 1 and bounded below by c ∑ \|ξ<sub>j</sub>\|<sup>m<sub>j</sub></sup>, so 1/P<sub>0</sub> gives a weighted parametrix directly just as in the elliptic case. Variable-coefficient quasielliptic BVPs then follow by freezing coefficients in weighted norms.

**Wikipedia:** [Parabolic partial differential equation](https://en.wikipedia.org/wiki/Parabolic_partial_differential_equation). It says: “A parabolic partial differential equation is a type of partial differential equation (PDE). Parabolic PDEs are used to describe a wide variety of time-dependent phenomena in, for example, engineering science, quantum mechanics and financial mathematics.”

**Sources:**

- L. R. Volevich, Local properties of solutions of quasi-elliptic systems, Mat. Sb. 59 (1962)

### Anisotropic Sobolev spaces match directional weights to quasielliptic regularity

**Remember:** Matching directional orders mⱼ in W<sup>m₁,…,mₙ, p</sup> to a quasielliptic symbol restores full coercive Lᵖ estimates.

*Makes the theorem clean to state or prove.* Rank \#3364. MSC 35H30 (Quasielliptic equations), 46E35, 35B45. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a vector of positive directional orders m = (m₁, …, m<sub>n</sub>), the anisotropic Sobolev space W<sup>m, p</sup>(ℝⁿ) consists of Lᵖ functions whose pure derivatives ∂<sub>x<sub>j</sub></sub><sup>m<sub>j</sub></sup> u lie in Lᵖ for each j = 1, …, n (e.g. W<sup>2, 1; p</sup> for parabolic PDEs).

**Problem.** Every constant- or smooth-coefficient quasielliptic operator of directional orders (m₁, …, m<sub>n</sub>) satisfies the coercive Lᵖ estimate ∑ ‖∂<sub>j</sub><sup>m<sub>j</sub></sup> u‖<sub>Lᵖ</sub> ≤ C(‖Pu‖<sub>Lᵖ</sub> + ‖u‖<sub>Lᵖ</sub>), controlling all mixed derivatives ⟨α, 1/m⟩ ≤ 1 automatically.

**How the definition helps.** Weighted Fourier multipliers ξ<sup>α</sup> / P<sub>0</sub>(ξ) are homogeneous of degree zero under anisotropic dilations, so the Lizorkin–Mihlin multiplier theorem bounds every mixed derivative directly in Lᵖ. Standard isotropic Sobolev norms would either under-estimate smooth directions or demand impossible regularity in lower-order directions.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “In mathematics, a Sobolev space is a vector space of functions equipped with a norm that is a combination of Lp-norms of the function together with its derivatives up to a given order.”

**Sources:**

- O. V. Besov, V. P. Il'in, S. M. Nikol'skii, Integral Representations of Functions and Imbedding Theorems (1978)

### Measurable elliptic coefficients bring Hilbert's 19th problem to De Giorgi

**Remember:** Dropping coefficient continuity lets De Giorgi prove C<sup>α</sup> for div(A∇u)=0, instantly making variational minimizers smooth.

*Makes the theorem clean to state or prove.* Rank \#1337. MSC 35J60 (Nonlinear elliptic equations), 49N60, 35B65. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The equation div(A∇u) = 0 has bounded measurable coefficients when A(x) is only measurable and λ\|ξ\|² ≤ A(x)ξ·ξ ≤ Λ\|ξ\|² for all ξ, with constants 0 &lt; λ ≤ Λ. No continuity of A is assumed.

**Problem.** Let L be smooth with D²L between two positive multiples of the identity. Then every H¹ minimizer of ∫L(∇w) has Hölder continuous first derivatives, so it is smooth, and real analytic when L is analytic.

**How the definition helps.** Each derivative ∂w/∂xₖ of a minimizer solves div(A∇u) = 0 with A = D²L(∇w). Only square integrability of ∇w is known, so A is only measurable, and only a theorem for measurable coefficients can apply. Difference quotients show that w lies in H² locally, so differentiating the Euler–Lagrange equation div(∇L(∇w)) = 0 is legitimate. De Giorgi's theorem then makes ∇w Hölder continuous, and Schauder estimates raise this to smoothness.

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “This means that u=wₓₖ satisfies the linear equation Dᵢ(aⁱʲ(x)Dⱼu)=0 with aⁱʲ = Lₚᵢₚⱼ(Dw)”

**Paper or page:** [Introduction to quantitative De Giorgi methods](https://arxiv.org/abs/2510.11481). It says: “The following two steps reduce Hilbert's 19th problem to the regularity theory of elliptic PDEs with rough coefficients”

**Sources:**

- [John Nash, Continuity of solutions of parabolic and elliptic equations, American Journal of Mathematics 80 (1958), 931–954](https://doi.org/10.2307/2372841)

### Pairing d and d\* turns de Rham forms into an elliptic Hodge system

**Remember:** Combining dω = 0 and d\*ω = 0 yields an elliptic system whose unique harmonic forms canonically represent cohomology.

*Makes the theorem clean to state or prove.* Rank \#2801. MSC 35J46 (First-order elliptic systems), 58A14, 35J47. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** On an oriented Riemannian manifold M, the Hodge–de Rham first-order system pairs exterior derivative d and codifferential d\* into D = d + d\*, whose solutions of dω = d\*ω = 0 are harmonic forms.

**Problem.** On every compact oriented Riemannian manifold, each de Rham cohomology class contains a unique harmonic differential form, splitting all forms orthogonally into harmonic, exact, and coexact parts.

**How the definition helps.** While d alone is severely underdetermined, adding d\* makes d + d\* elliptic with square Δ = dd\* + d\*d, so elliptic Fredholm theory gives finite-dimensional harmonic spaces and orthogonal projection immediately. The hard work lies in proving elliptic regularity for Δ on differential forms.

**Wikipedia:** [Hodge theory](https://en.wikipedia.org/wiki/Hodge_theory). It says: “The key observation is that, given a Riemannian metric on M, every cohomology class has a canonical representative, a differential form that vanishes under the Laplacian operator of the metric. Such forms are called harmonic.”

**Sources:**

- Warner, Foundations of Differentiable Manifolds and Lie Groups (1983)
- Taylor, Partial Differential Equations I (2011)

### Brenier optimal-transport gradients solve the second Monge–Ampère boundary problem

**Remember:** A convex function whose gradient pushes density f onto g weakly solves det D²u = f/g(∇u) for arbitrary densities.

*Makes the theorem clean to state or prove.* Rank \#7054. MSC 35J96 (Monge-Ampère equations), 49Q22. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let f and g be probability densities on X and Y. A Brenier solution of det D²u = f/g(∇u), with ∇u sending X to Y, is a convex function u whose gradient pushes f to g. The definition asks only for this mass balance, not for second derivatives or a boundary condition.

**Problem.** For any probability densities f on X and g on Y, this second boundary value problem has a Brenier solution. Its gradient is unique almost everywhere on the set where f &gt; 0.

**How the definition helps.** A Brenier solution is by definition a convex gradient pushing f to g, so existence and uniqueness are the theorems of Brenier and McCann. The equation then holds almost everywhere, by a change of variables formula for convex gradients that uses Aleksandrov’s almost-everywhere second derivatives. Classical or Aleksandrov solutions of this problem need more, such as a convex target, so this definition moves all the work into transport theory.

**Wikipedia:** [Monge–Ampère equation](https://en.wikipedia.org/wiki/Monge%E2%80%93Amp%C3%A8re_equation). It says: “Weak-solutions of a Monge–Ampère equations obtained by optimal transport are often called Brenier solutions in the literature. Brenier solutions satisfy their corresponding Monge–Ampère equations almost everywhere.”

**Sources:**

- [Yann Brenier, Polar factorization and monotone rearrangement of vector-valued functions, Communications on Pure and Applied Mathematics 44 (1991), 375–417](https://doi.org/10.1002/cpa.3160440402)
- [Robert J. McCann, Existence and uniqueness of monotone measure-preserving maps, Duke Mathematical Journal 80 (1995), 309–323](https://doi.org/10.1215/S0012-7094-95-08013-2)

### Relative operator bound below one preserves Schrödinger self-adjointness

**Remember:** Requiring ‖Vψ‖ ≤ a‖−Δψ‖ + b‖ψ‖ with a &lt; 1 lets a Neumann series invert −Δ + V ± iλ, preserving self-adjointness.

*Rules out counterexamples.* Rank \#4389. MSC 35J10 (Schrödinger operator, Schrödinger equation), 47B25, 81Q10. arXiv math-ph, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symmetric potential V is Kato-small (relatively bounded with bound a &lt; 1) with respect to −Δ if D(−Δ) ⊂ D(V) and ‖Vψ‖ ≤ a‖−Δψ‖ + b‖ψ‖ for all ψ in D(−Δ) with a &lt; 1.

**Problem.** If V is symmetric and relatively −Δ-bounded with bound a &lt; 1 (including Coulomb potentials in L² + L<sup>∞</sup> on ℝ³), then −Δ + V is self-adjoint on H²(ℝ³).

**How the definition helps.** Having a &lt; 1 makes ‖V(−Δ ± iλ)⁻¹‖ &lt; 1 for large λ, so the resolvent identity and Neumann series immediately prove surjectivity of −Δ + V ± iλ. The hard work moves to verifying the relative bound for singular multiparticle potentials via Sobolev embeddings.

**Wikipedia:** [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator). It says: “In mathematics, a self-adjoint operator on a complex vector space V with inner product ⟨⋅,⋅⟩ is a linear map A (from V to itself) that is its own adjoint.”

**Sources:**

- Kato, Perturbation Theory for Linear Operators (1966)
- Reed &amp; Simon, Methods of Modern Mathematical Physics II (1975)

### Harmonic measure represents Dirichlet solutions as Brownian exit averages

**Remember:** Representing g ↦ u<sub>g</sub>(x) by a boundary probability measure ω<sup>x</sup> turns Dirichlet values into Brownian exit expectations.

*True by definition.* Rank \#1773. MSC 35J67 (Boundary values of solutions to elliptic equations and elliptic systems), 31B15, 60J65. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For each interior point x of a bounded domain Ω, harmonic measure ω<sup>x</sup> is the unique Borel probability measure on ∂Ω representing the Perron Dirichlet map g ↦ u<sub>g</sub>(x) = ∫<sub>∂Ω</sub> g dω<sup>x</sup>; probabilistically it is the exit distribution of Brownian motion started at x.

**Problem.** By Fatou's theorem and Dahlberg's theorem, on any Lipschitz domain harmonic measure and surface measure are mutually absolutely continuous, giving nontangential boundary limits almost everywhere for L² Dirichlet data.

**How the definition helps.** Riesz representation packages the maximum principle's positivity and normalization u<sub>1</sub> = 1 into a boundary probability measure whose mutual absoluteness across interior points follows instantly from Harnack's inequality. The hard work moves to relating ω<sup>x</sup> to boundary Hausdorff dimension and surface measure on rough domains.

**Wikipedia:** [Harmonic measure](https://en.wikipedia.org/wiki/Harmonic_measure). It says: “In probability theory, the harmonic measure of a subset of the boundary of a bounded domain in Euclidean space Rn, n≥2 is the probability that a Brownian motion started inside a domain hits that subset of the boundary.”

**Sources:**

- Garnett &amp; Marshall, Harmonic Measure (2005)
- Dahlberg, Estimates of harmonic measure, Arch. Ration. Mech. Anal. (1977)

### Strict subadditivity rules out splitting in Lions's concentration–compactness

**Remember:** When minimal energy obeys I(m) &lt; I(a) + I(m − a), minimizing sequences cannot split and stay tight modulo shifts.

*Makes the theorem clean to state or prove.* Rank \#2348. MSC 35J20 (Variational methods for second-order elliptic equations), 35A15, 35Q55. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let I(m) be the infimum of an energy E over u ∈ H¹(ℝᴺ) with ∫u² = m. The function I is strictly subadditive if I(m) &lt; I(a) + I(m − a) whenever 0 &lt; a &lt; m.

**Problem.** Let E(u) = ½∫\|∇u\|² − ∫F(u), where F(s)/s² → 0 as s → 0 and \|F(s)\| ≤ C(s² + \|s\|ʳ) with r &lt; 2 + 4/N. If I(m) &lt; 0 and I is strictly subadditive, then every minimizing sequence has a subsequence that converges in H¹ after translations, so a minimizer exists.

**How the definition helps.** Lions's lemma says that, after a subsequence, a sequence of probability measures on ℝᴺ vanishes, splits into two far-apart pieces, or stays tight after translations. Strict subadditivity rules out a split of uₙ²/m, since pieces of masses a and m − a cost at least I(a) + I(m − a). Vanishing makes ∫F(uₙ) tend to zero, so the energy would be at least 0 &gt; I(m). Only compactness is left, and the work moves to proving strict subadditivity, usually by scaling.

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “Lions introduced the "concentration-compactness principle", which characterizes when minimizing sequences of functionals may fail to subsequentially converge.”

**Paper or page:** [Energy critical fourth-order Schrödinger equation system with power-type nonlinearities in the radial case](https://arxiv.org/abs/2509.04428). It says: “(Compactness) There exists a sequence (x<sub>m</sub>) ⊂ ℝᵈ such that for each ε &gt; 0 there is a radius R &gt; 0 with the property ν<sub>m</sub>(B(x<sub>m</sub>,R)) ≥ 1 − ε, for all m.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 1, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 109–145](https://doi.org/10.1016/S0294-1449(16)30428-0)

### Hardy's inverse-square bound keeps critical Schrödinger energy below-bounded

**Remember:** Bounding ∫ u²/\|x\|² by (2/(n−2))² ∫ \|∇u\|² matches scale invariance and keeps −Δ − μ/\|x\|² bounded below up to μ = (n−2)²/4.

*Rules out counterexamples.* Rank \#3669. MSC 35J10 (Schrödinger operator, Schrödinger equation), 35J75, 26D10. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In dimension n ≥ 3, Hardy's inequality states that ∫ \|∇u\|² dx ≥ ((n − 2)/2)² ∫ \|u(x)\|²/\|x\|² dx for every u in H¹(ℝⁿ), matching the scaling homogeneity of both terms.

**Problem.** The singular inverse-square Schrödinger operator −Δ − μ/\|x\|² is nonnegative on ℝⁿ (n ≥ 3) if and only if μ ≤ (n − 2)²/4.

**How the definition helps.** Because \|∇u\|² and u²/\|x\|² share exact dilation scaling, expanding ∫ \|∇u + ((n−2)/2)(x/\|x\|²)u\|² ≥ 0 yields the sharp threshold in two lines. The hard work shifts to studying critical-constant attainment failures and improved remainder terms on bounded domains.

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “An integral version of Hardy's inequality states the following: if f is a measurable function with non-negative values, then ∫0∞(1x∫0xf(t)dt)pdx≤(pp−1)p∫0∞f(x)pdx.”

**Sources:**

- Hardy, Littlewood &amp; Pólya, Inequalities (1934)
- Lieb &amp; Loss, Analysis (2001)

### Star-shaped domains admit no positive critical-exponent Dirichlet solutions

**Remember:** On a star-shaped domain x·ν ≥ 0 signs the Pohozaev boundary integral, ruling out positive critical-exponent solutions.

*Rules out counterexamples.* Rank \#6085. MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 35J61. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bounded smooth domain Ω is star-shaped about the origin if each segment from the origin to a point of Ω stays in Ω.

**Problem.** Let Ω ⊂ ℝᴺ, N ≥ 3, be bounded, smooth and star-shaped, and let p = 2N/(N − 2) be the critical Sobolev exponent. For λ ≤ 0, the problem −Δu = λu + uᵖ⁻¹ in Ω, u = 0 on the boundary, has no positive solution.

**How the definition helps.** Star-shapedness gives x·ν ≥ 0 on the boundary, where ν is the outward unit normal. Testing the equation with x·∇u gives Pohozaev's identity, which at the critical exponent reads λ∫u² = ½∫(∂u/∂ν)²(x·ν) over the boundary. So λ &lt; 0 is impossible, and for λ = 0 the Hopf lemma, ∂u/∂ν &lt; 0 on the boundary, makes the right side positive. On an annulus, which is not star-shaped, Kazdan and Warner found positive radial solutions.

**Wikipedia:** [Pokhozhaev's identity](https://en.wikipedia.org/wiki/Pokhozhaev%27s_identity). It says: “Pokhozhaev's identity is an integral relation satisfied by stationary localized solutions to a nonlinear Schrödinger equation or nonlinear Klein–Gordon equation.”

**Paper or page:** [A Semilinear Elliptic Problem with Critical Exponent and Potential Terms](https://arxiv.org/abs/2404.18451). It says: “Suppose that Ω is star shaped and that λ ≤ 0, then Problem admits no non-trivial solutions.”

**Sources:**

- [H. Brezis and L. Nirenberg, Positive solutions of nonlinear elliptic equations involving critical Sobolev exponents, Comm. Pure Appl. Math. 36 (1983) 437–477](https://doi.org/10.1002/cpa.3160360405)
- [J. L. Kazdan and F. W. Warner, Remarks on some quasilinear elliptic equations, Comm. Pure Appl. Math. 28 (1975) 567–597](https://doi.org/10.1002/cpa.3160280502)

### The tension field frames harmonic maps as a semilinear elliptic system

**Remember:** Setting the intrinsic tension field τ(u) = 0 turns Dirichlet energy stationarity into a geometric elliptic system for maps.

*True by definition.* Rank \#1774. MSC 35J47 (Second-order elliptic systems), 58E20, 35J50. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A smooth map u: (M, g) → (N, h) between Riemannian manifolds is harmonic when its tension field τ(u) = tr<sub>g</sub> ∇du vanishes, giving Δ<sub>M</sub> u<sup>α</sup> + Γ<sup>α</sup><sub>βγ</sub>(u) ⟨∇u<sup>β</sup>, ∇u<sup>γ⟩</sup> = 0 in local coordinates.

**Problem.** Harmonic maps are critical points of the Dirichlet energy E(u) = ½∫<sub>M</sub> \|du\|² dV<sub>g</sub>; into a sphere they satisfy −Δu = \|∇u\|² u, and weakly harmonic maps in 2D are smooth (Hélein).

**How the definition helps.** Expressing the Euler–Lagrange equation via the covariant tension field keeps the PDE coordinate-free and quadratic in ∇u, exposing its conservation-law structure on symmetric targets. The hard work shifts to overcoming critical quadratic gradient growth via compensated compactness or monotonicity.

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “In the mathematical field of differential geometry, a smooth map between Riemannian manifolds is called harmonic if its coordinate representatives satisfy a certain nonlinear partial differential equation. This partial differential equation for a mapping also arises as the Euler–Lagrange equation of a functional called the Dirichlet energy.”

**Sources:**

- Jost, Riemannian Geometry and Geometric Analysis (2017)
- Hélein, Harmonic Maps, Conservation Laws and Moving Frames (2002)

### Defining boundary data as H¹/² traces makes Dirichlet solvability exact

**Remember:** Defining H¹/²(∂Ω) as traces of H¹(Ω) lifts boundary data inside, making weak Dirichlet solvability exact.

*True by definition.* Rank \#4019. MSC 35J25 (Boundary value problems for second-order elliptic equations), 46E35, 35D30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a bounded Lipschitz domain Ω, define H½(∂Ω) as the set of traces (boundary values) of functions in H¹(Ω). Its norm is the smallest H¹ norm of a function with that trace. So each g in it is the trace of some Eg in H¹(Ω).

**Problem.** For g in H½(∂Ω) and f in the dual of H¹₀, the problem −Δu = f, u = g on ∂Ω has exactly one weak solution in H¹(Ω). No other boundary data have a solution in H¹(Ω).

**How the definition helps.** By definition, g is the trace of some Eg in H¹(Ω), so u = Eg + u₀ leaves a zero-boundary Poisson problem that Lax–Milgram solves uniquely. Data outside H½(∂Ω) are not the trace of any H¹ function, so they have no H¹ solution at all. The hard work moves to Gagliardo's theorem, which identifies this trace space with an explicit space defined by a double integral over ∂Ω.

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “The characterization of the range of T implies that for T u = g to hold the regularity g ∈ H½(∂Ω) is necessary. This regularity is also sufficient for the existence of a weak solution”

**Sources:** none listed.

### Kato's distributional inequality makes singular Schrödinger operators self-adjoint

**Remember:** Kato's distributional bound Δ\|u\| ≥ Re(sgn(ū)Δu) turns (−Δ + V)u = −u into Δ\|u\| ≥ \|u\|, ruling out deficiency states.

*Makes the theorem clean to state or prove.* Rank \#6560. MSC 35J10 (Schrödinger operator, Schrödinger equation), 47B25, 47D08. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For locally integrable f with locally integrable distributional Laplacian Δf, Kato's inequality states that Δ\|f\| ≥ Re((sgn f̄) Δf) in the sense of distributions.

**Problem.** If a real potential V lies in L²<sub>loc</sub>(ℝⁿ) with V ≥ 0, then the Schrödinger operator −Δ + V is essentially self-adjoint on smooth compactly supported functions.

**How the definition helps.** Applying Kato's inequality to a deficiency vector (−Δ + V + 1)u = 0 immediately gives (−Δ + 1)\|u\| ≤ −V\|u\| ≤ 0, forcing \|u\| = 0 by positivity of (−Δ + 1)⁻¹. The hard work lies in proving the distributional inequality by smooth regularization √(\|f\|² + ε²).

**Wikipedia:** [Kato's inequality](https://en.wikipedia.org/wiki/Kato%27s_inequality). It says: “In functional analysis, a subfield of mathematics, Kato's inequality is a distributional inequality for the Laplace operator or certain elliptic operators. It was proven in 1972 by the Japanese mathematician Tosio Kato.”

**Sources:**

- Kato, Schrödinger operators with singular potentials, Israel J. Math. (1972)
- Reed &amp; Simon, Methods of Modern Mathematical Physics II (1975)

### Ambrosetti–Rabinowitz and Palais–Smale make mountain-pass critical points exist

**Remember:** Superquadratic growth θF ≤ sf keeps Palais–Smale sequences (J bounded, J′ → 0) bounded and precompact.

*Makes the theorem clean to state or prove.* Rank \#9006. MSC 35J20 (Variational methods for second-order elliptic equations), 58E05, 35J61. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let F(x,s) be the integral of f(x,t) over t from 0 to s. The nonlinearity f satisfies the Ambrosetti–Rabinowitz condition if 0 &lt; θF(x,s) ≤ s·f(x,s) for some θ &gt; 2 and all large \|s\|. A Palais–Smale sequence of a functional J is a sequence uₙ with J(uₙ) bounded and J′(uₙ) → 0.

**Problem.** Let Ω ⊂ ℝᴺ, N ≥ 3, be bounded, and let f satisfy \|f(x,s)\| ≤ C(1 + \|s\|ʳ) with r &lt; (N + 2)/(N − 2). If f also satisfies the Ambrosetti–Rabinowitz condition, every Palais–Smale sequence of J(u) = ½∫\|∇u\|² − ∫F(x,u) on H₀¹(Ω) is bounded and has a convergent subsequence.

**How the definition helps.** For a Palais–Smale sequence, the Ambrosetti–Rabinowitz condition gives C + o(‖uₙ‖) ≥ J(uₙ) − J′(uₙ)uₙ/θ ≥ (½ − 1/θ)‖uₙ‖² − C. So ‖uₙ‖ is bounded, and Rellich's compact embedding then gives strong convergence. If also f(x,s)/s → 0 as s → 0, the mountain pass theorem gives a nonzero solution.

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “The mountain pass theorem is an existence theorem from the calculus of variations, originally due to Antonio Ambrosetti and Paul Rabinowitz.”

**Paper or page:** [Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654). It says: “Assume (H1), (AR) holds and if {uₙ} ⊂ H¹<sub>0</sub>,rad(Ω) be a Palais-Smale sequence of J, then {uₙ} is a bounded sequence in H¹<sub>0</sub>,rad(Ω).”

**Sources:**

- [A. Ambrosetti and P. H. Rabinowitz, Dual variational methods in critical point theory and applications, J. Funct. Anal. 14 (1973) 349–381](https://doi.org/10.1016/0022-1236(73)90051-7)

### Γ-convergence turns the diffuse Allen–Cahn energy into geometric perimeter

**Remember:** Lower semicontinuity plus recovery sequences sends minimizers of diffuse energies straight to minimal perimeter.

*Makes the theorem clean to state or prove.* Rank \#6086. MSC 35J20 (Variational methods for second-order elliptic equations), 49J45, 49Q20. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Energies Fε Γ-converge to F if F(u) ≤ liminf Fε(uε) whenever uε → u, and every u is the limit of some uε with Fε(uε) → F(u). Together these two inequalities make cluster points of minimizers of Fε minimize F.

**Problem.** Let W ≥ 0 be continuous and vanish only at ±1, let c = ∫√(2W) over \[−1, 1\], and let Fε(u) = ∫(½ε\|∇u\|² + W(u)/ε). Then Fε Γ-converges in L¹ to c times the perimeter of the set where u = 1, for u with values ±1, and to +∞ for every other u.

**How the definition helps.** The lower bound follows from ½ε\|∇u\|² + W(u)/ε ≥ \|∇(Φ∘u)\| with Φ′ = √(2W), and lower semicontinuity of total variation. The upper bound places the optimal one-dimensional profile across the boundary of E. With a compactness bound in the space of functions of bounded variation, minimizers at fixed volume converge to sets of least perimeter.

**Paper or page:** [Some perspectives on (non)local phase transitions and minimal surfaces](https://arxiv.org/abs/2207.04783). It says: “The functional F\_ε(u) := ∫\_Ω (ε\|∇u(x)\|²/2 + W(u(x))/ε) dx Γ-converges as ε ↘ 0 to F(u) := c Per(E,Ω) if u = χ<sub>E</sub> − χ\_(ℝⁿ∖E) for some set E of finite perimeter,”

**Sources:**

- [L. Modica, The gradient theory of phase transitions and the minimal interface criterion, Arch. Ration. Mech. Anal. 98 (1987) 123–142](https://doi.org/10.1007/BF00251230)

### Aleksandrov's Monge–Ampère measure turns comparison into a volume count

**Remember:** Assigning Borel E the volume \|∂u(E)\| of supporting slopes defines weak det D²u for any convex function u.

*True by definition.* Rank \#7055. MSC 35J96 (Monge-Ampère equations), 35B51. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Aleksandrov Monge–Ampère measure of a convex function u gives a Borel set E the volume of ∂u(E). Here ∂u(E) is the set of slopes of the planes that touch the graph of u from below at points of E.

**Problem.** On a bounded convex domain, let u and v be convex functions continuous up to the boundary, with u ≤ v on the boundary. If the Monge–Ampère measure of v is at most that of u, then u ≤ v everywhere.

**How the definition helps.** If convex functions v ≤ u agree on the boundary of a bounded open set E, then every slope of u on E is a slope of v on E. On the open set E where u &gt; v, this gives ∂u(E) ⊂ ∂v(E), so the measure of u there is at most that of v. Replacing u by u + ε(\|x − x₀\|² − d²), with d the diameter, makes its measure strictly larger and gives a contradiction. For twice differentiable functions the usual proof linearizes the determinant and uses the maximum principle; here the only work is the slope inclusion.

**Paper or page:** [A Liouville theorem for the Neumann problem of the Monge-Ampere equation](https://arxiv.org/abs/2107.03599). It says: “If Ω is a bounded convex set in ℝⁿ and u, v ∈ C(Ω̄) are convex functions in Ω satisfying det D²v ≤ det D²u in Ω, u ≤ v on ∂Ω, then u ≤ v on Ω̄.”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Local superharmonic barriers certify continuous boundary attainment

**Remember:** A local superharmonic barrier vanishing only at x₀ traps Perron solutions from above and below, proving continuity at x₀.

*Makes the theorem clean to state or prove.* Rank \#2349. MSC 35J25 (Boundary value problems for second-order elliptic equations), 35J67, 31B25. arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A barrier at a boundary point x₀ of a bounded domain Ω is a continuous superharmonic function w on Ω̄ ∩ B<sub>r</sub>(x₀) that is strictly positive everywhere except w(x₀) = 0.

**Problem.** A boundary point x₀ is regular for the Dirichlet problem—meaning every continuous boundary datum g is attained continuously at x₀—if and only if a local barrier exists at x₀.

**How the definition helps.** Scaling a barrier w to g(x₀) ± ε ± Cw produces explicit subharmonic and superharmonic sandwiches around g, squeezing the Perron solution to g(x₀) at x₀ in three lines. The hard work moves to constructing barriers under geometric exterior-cone or Wiener capacity conditions.

**Wikipedia:** [Dirichlet problem](https://en.wikipedia.org/wiki/Dirichlet_problem). It says: “In mathematics, a Dirichlet problem asks for a function which solves a specified partial differential equation (PDE) in the interior of a given region that takes prescribed values on the boundary of the region.”

**Sources:**

- Gilbarg &amp; Trudinger, Elliptic Partial Differential Equations of Second Order (2001)
- Axler, Bourdon &amp; Ramey, Harmonic Function Theory (2001)

### Legendre–Hadamard rank-one positivity makes second-order systems elliptic

**Remember:** Requiring A<sup>αβ</sup><sub>ij</sub> ξ<sub>i</sub> ξ<sub>j</sub> η<sup>α</sup> η<sup>β</sup> ≥ λ\|ξ\|²\|η\|² on rank-one matrices suffices for Gårding's inequality in elliptic systems.

*Rules out counterexamples.* Rank \#4020. MSC 35J47 (Second-order elliptic systems), 35J50, 49N60. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A second-order system −∂<sub>i</sub>(A<sup>αβ</sup><sub>ij</sub>(x) ∂<sub>j</sub> u<sup>β</sup>) = f<sup>α</sup> satisfies the Legendre–Hadamard condition if ∑ A<sup>αβ</sup><sub>ij</sub>(x) ξ<sub>i</sub> ξ<sub>j</sub> η<sup>α</sup> η<sup>β</sup> ≥ λ\|ξ\|²\|η\|² for all vectors ξ ∈ ℝⁿ and η ∈ ℝᵐ.

**Problem.** Continuous Legendre–Hadamard coefficients satisfy Gårding's inequality on H¹₀(Ω; ℝᵐ) and yield interior Schauder and Lᵖ regularity, even when full matrix convexity fails as in elasticity.

**How the definition helps.** Testing positivity only on rank-one tensors ξ ⊗ η matches Fourier symbols of constant-coefficient systems, so Plancherel's theorem proves coercivity on H¹₀ immediately. The hard work moves to partial regularity, since De Giorgi's counterexample shows measurable elliptic systems can have unbounded solutions.

**Wikipedia:** [Elliptic partial differential equation](https://en.wikipedia.org/wiki/Elliptic_partial_differential_equation). It says: “In mathematical modeling, elliptic PDEs are frequently used to model steady states, unlike parabolic and hyperbolic PDEs, which generally model phenomena that change in time.”

**Sources:**

- Giaquinta &amp; Martinazzi, An Introduction to the Regularity Theory for Elliptic Systems (2012)
- Evans, Partial Differential Equations (2010)

### The Ginzburg–Landau functional turns complex vortices into an elliptic system

**Remember:** Minimizing ∫(½\|∇u\|² + (1/4ε²)(1−\|u\|²)²) over ℂ-valued u trades singular phase jumps for quantized vortices of degree ±1.

*Makes the theorem clean to state or prove.* Rank \#8521. MSC 35J50 (Variational methods for elliptic systems), 35Q56, 35J61. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Ginzburg–Landau energy of a complex-valued map u: Ω → ℂ is E\_ε(u) = ½∫\_Ω \|∇u\|² + (1/4ε²) ∫\_Ω (1 − \|u\|²)² dx, whose Euler–Lagrange system is −Δu = (1/ε²) u(1 − \|u\|²).

**Problem.** On a 2D domain with boundary winding degree d &gt; 0, minimizers u\_ε converge as ε → 0 away from exactly d isolated vortices whose locations minimize a finite-dimensional renormalized energy.

**How the definition helps.** Relaxing the S¹ constraint \|u\| = 1 into a smooth quartic penalty eliminates the topological obstruction to H¹ maps while pinning energy concentration to quantized vortices. The hard work lies in Bethuel–Brezis–Hélein's vortex-ball construction separating logarithmic self-energy from renormalized interactions.

**Wikipedia:** [Ginzburg–Landau theory](https://en.wikipedia.org/wiki/Ginzburg%E2%80%93Landau_theory). It says: “In physics, Ginzburg–Landau theory, often called Landau–Ginzburg theory, named after Vitaly Ginzburg and Lev Landau, is a mathematical physical theory used to describe superconductivity.”

**Sources:**

- Bethuel, Brezis &amp; Hélein, Ginzburg–Landau Vortices (1994)

### Balanced surface tractions make Navier–Cauchy elasticity BVPs solvable

**Remember:** Balancing net force and torque on ∂Ω and quotienting rigid motions makes traction elasticity BVPs uniquely solvable.

*Rules out counterexamples.* Rank \#9497. MSC 35J57 (Boundary value problems for second-order elliptic systems), 74B05, 35J47. arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The traction boundary value problem for linear Navier–Cauchy elasticity solves −div(C e(u)) = f in Ω with prescribed surface traction (C e(u))ν = t on ∂Ω, where rigid motions form the six-dimensional kernel of strain e(u).

**Problem.** A weak elastic displacement solving the traction BVP exists if and only if body forces and boundary tractions have zero net resultant force and torque, and is unique modulo infinitesimal rigid motions.

**How the definition helps.** Because rigid displacements span the nullspace of the elastic strain energy, requiring forces to be orthogonal to translations and rotations restores coercivity on the quotient space immediately. The hard work shifts to proving coercivity on the quotient via Korn's second inequality.

**Wikipedia:** [Linear elasticity](https://en.wikipedia.org/wiki/Linear_elasticity). It says: “Linear elasticity is a mathematical model of how solid objects deform and become internally stressed by prescribed loading conditions.”

**Sources:**

- Ciarlet, Mathematical Elasticity I: Three-Dimensional Elasticity (1988)
- Marsden &amp; Hughes, Mathematical Foundations of Elasticity (1983)

### Double-layer dipole potentials turn elliptic BVPs into Fredholm equations

**Remember:** Representing a harmonic function by a boundary dipole density turns the Dirichlet problem into (½I + K)ρ = g with compact K.

*Makes the theorem clean to state or prove.* Rank \#7554. MSC 35J25 (Boundary value problems for second-order elliptic equations), 35J08, 31B10. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The double-layer potential of a density ρ on a smooth boundary surface S is u(x) = −(1/4π) ∫<sub>S</sub> ρ(y) (∂/∂ν<sub>y</sub>)(1/\|x − y\|) dσ(y), representing a sheet of normal dipoles.

**Problem.** On any smooth bounded domain, solving the interior Dirichlet problem reduces to an invertible Fredholm integral equation of the second kind on the boundary S alone.

**How the definition helps.** The jump relation across S produces ½ρ plus a weakly singular compact boundary operator Kρ, so Fredholm's alternative solves the PDE from boundary injectivity alone. The hard work shifts to proving jump formulas and compactness (or boundedness on Lipschitz domains via Calderón–Coifman–McIntosh–Meyer).

**Wikipedia:** [Double layer potential](https://en.wikipedia.org/wiki/Double_layer_potential). It says: “In potential theory, an area of mathematics, a double layer potential is a solution of Laplace's equation corresponding to the electrostatic or magnetic potential associated to a dipole distribution on a closed surface S in three-dimensions.”

**Sources:**

- Folland, Introduction to Partial Differential Equations (1995)
- Kellogg, Foundations of Potential Theory (1929)

### Radial symmetry restores compact Sobolev embeddings on all of ℝᴺ

**Remember:** Restricting H¹(ℝᴺ) to radial functions kills translations and yields decay, restoring compact Lᵖ embeddings.

*Rules out counterexamples.* Rank \#7056. MSC 35J20 (Variational methods for second-order elliptic equations), 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function in H¹(ℝᴺ), N ≥ 2, is radial if it depends only on \|x\|. Here H¹(ℝᴺ) holds the square-integrable functions with square-integrable gradient.

**Problem.** Let N ≥ 2, and let 2 &lt; p &lt; 2N/(N − 2), or p &gt; 2 when N = 2. Then the embedding of the radial functions in H¹(ℝᴺ) into Lᵖ(ℝᴺ) is compact.

**How the definition helps.** Strauss's lemma gives radial functions the uniform decay \|u(x)\| ≤ C‖u‖ times \|x\| raised to the power (1 − N)/2 for \|x\| ≥ 1. This decay makes the Lᵖ mass outside a large ball uniformly small, since p &gt; 2, and Rellich's theorem handles the ball. The excluded counterexample is a translated bump u(x − n·e), which is not radial. It is bounded in H¹ and tends weakly to zero, but keeps its Lᵖ norm.

**Paper or page:** [Problems involving the fractional g-Laplacian with Lack of Compactness](https://arxiv.org/abs/2205.05919). It says: “Then, the embedding W<sup>(s,G)</sup><sub>rad</sub>(ℝᴺ) ↪︎ L<sup>Ψ</sup>(ℝᴺ) is compact.”

**Sources:**

- [W. A. Strauss, Existence of solitary waves in higher dimensions, Comm. Math. Phys. 55 (1977) 149–162](https://doi.org/10.1007/BF01626517)

### Bôcher's theorem splits positive harmonic singularities into pole plus smooth

**Remember:** Positivity rules out dipole and higher multipole singularities, forcing u = cΓ + h near an isolated puncture.

*Rules out counterexamples.* Rank \#9917. MSC 35J75 (Singular elliptic equations), 35J05, 31B05. arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A positive harmonic function on a punctured ball B<sub>r</sub>(0) \\ {0} satisfies u ≥ 0 and Δu = 0 off the origin with no a priori growth bound at 0.

**Problem.** Bôcher's theorem states that every positive harmonic function on a punctured ball equals a nonnegative multiple of the fundamental solution Γ plus a harmonic function extending smoothly across the puncture.

**How the definition helps.** Positivity forces every derivative singularity like ∂<sub>i</sub> Γ (which changes sign around 0) to vanish, leaving only the radial monopole δ₀ as a possible distributional Laplacian at the origin. The hard work lies in proving u is locally integrable near 0 via spherical averages and Harnack's inequality.

**Wikipedia:** [Bôcher's theorem](https://en.wikipedia.org/wiki/B%C3%B4cher%27s_theorem). It says: “In the theory of harmonic functions, Bôcher's theorem states that a positive harmonic function in a punctured domain (an open domain minus one point in the interior) is a linear combination of a harmonic function in the unpunctured domain with a scaled fundamental solution for the Laplacian in that domain.”

**Sources:**

- Axler, Bourdon &amp; Ramey, Harmonic Function Theory (2001)

### Convex domains give H² Dirichlet regularity destroyed by reentrant corners

**Remember:** Nonnegative boundary curvature makes the integration-by-parts boundary term favorable, giving global H² estimates.

*Rules out counterexamples.* Rank \#10917. MSC 35J25 (Boundary value problems for second-order elliptic equations), 35B65, 35J05. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A domain is convex if it contains the segment between any two of its points. At each smooth boundary point of a convex domain, every principal curvature of the boundary is nonnegative.

**Problem.** On a bounded convex domain, the weak solution u in H¹₀ of −Δu = f with f in L² lies in H² and satisfies ‖D²u‖ ≤ ‖f‖ in L². On a polygon with an angle above π, such as an L-shape, this fails.

**How the definition helps.** For smooth u vanishing on the boundary of a smooth domain, ∫\|D²u\|² equals ∫(Δu)² minus a boundary integral of the curvature sum times (∂u/∂ν)². Convexity makes the subtracted term nonnegative, so ‖D²u‖ ≤ ‖Δu‖, and smooth convex approximation passes this to the limit. At a corner of angle ω &gt; π, a cutoff times r to the power π/ω times sin(πθ/ω) vanishes on the edges. Its Laplacian is smooth, but its second derivatives behave like r to the power π/ω − 2, which is not square integrable.

**Wikipedia:** [Elliptic boundary value problem](https://en.wikipedia.org/wiki/Elliptic_boundary_value_problem). It says: “The boundary of Ω is C², or Ω is convex. It may be tempting to infer that if ∂Ω is piecewise C² then u is indeed in H², but that is unfortunately false.”

**Sources:**

- [J. Kadlec, On the regularity of the solution of the Poisson problem on a domain with boundary locally similar to the boundary of a convex open set, Czechoslovak Mathematical Journal 14 (1964)](https://doi.org/10.21136/cmj.1964.100628)

### Vanishing local L² mass forces bounded H¹ sequences to vanish in Lᵖ

**Remember:** If maximal unit-ball L² mass tends to 0, Lions's lemma forces bounded H¹(ℝᴺ) sequences to vanish in subcritical Lᵖ.

*Makes the theorem clean to state or prove.* Rank \#7555. MSC 35J20 (Variational methods for second-order elliptic equations), 46E35, 35A15. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence uₙ in H¹(ℝᴺ) vanishes if the largest L² mass that it puts in any unit ball tends to zero. The largest mass is the supremum, over all centres y, of the integral of \|uₙ\|² over the unit ball about y. This notion measures loss of compactness when all translations are allowed.

**Problem.** Let uₙ be bounded in H¹(ℝᴺ) and vanish. Then uₙ → 0 in Lᵖ(ℝᴺ) for 2 &lt; p &lt; 2N/(N − 2), and for every p &gt; 2 when N is 1 or 2.

**How the definition helps.** Vanishing makes the L² mass of uₙ uniformly small on all unit cubes. For p = 2 + 4/N, a Gagliardo–Nirenberg inequality on each cube bounds ∫\|uₙ\|ᵖ there by a small factor times the local H¹ norm squared. Summing over the cubes gives ∫\|uₙ\|ᵖ → 0, and interpolation gives the other exponents.

**Paper or page:** [Ground state solutions for the nonlinear fractional Schrodinger-Poisson system](https://arxiv.org/abs/1605.06732). It says: “Assume that {uₙ} is bounded in H<sup>α</sup>(ℝᴺ) and it satisfies lim\_(n→+∞) sup\_(y∈ℝᴺ) ∫<sub>B</sub><sub>R</sub>(y) \|uₙ(x)\|² dx = 0 where R &gt; 0. Then uₙ → 0 in L<sup>r</sup>(ℝᴺ) for every 2 &lt; r &lt; 2\*<sub>s</sub>.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 2, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 223–283](https://doi.org/10.1016/S0294-1449(16)30422-X)

### Polytropic scaling turns semilinear Lane–Emden Poisson equations into radial ODEs

**Remember:** Dilation invariance of −Δu = uᵖ fixes the critical exponent (n+2)/(n−2) separating nonexistence from entire states.

*Makes the theorem clean to state or prove.* Rank \#9498. MSC 35J91 (Semilinear elliptic equations with Laplacian, bi-Laplacian or poly-Laplacian), 35J61, 35B33. arXiv math.AP, astro-ph.SR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lane–Emden equation −Δu = uᵖ (u &gt; 0) on ℝⁿ (or radially as θ″ + (2/ξ)θ′ + θⁿ = 0 in astrophysics) is the model power-law semilinear Poisson equation invariant under u\_λ(x) = λ<sup>2/(p−1)</sup> u(λx).

**Problem.** In dimension n ≥ 3, the Lane–Emden equation admits a positive solution on all of ℝⁿ if and only if p ≥ (n + 2)/(n − 2) (Gidas–Spruck), with explicit finite-energy Talenti bubbles at equality.

**How the definition helps.** Scale invariance reduces radial solutions to an autonomous Emden–Fowler phase plane and pinpoints (n + 2)/(n − 2) where energy scaling matches the equation. The hard work lies in ruling out non-radial subcritical entire solutions via integral Bochner-type identities and moving spheres.

**Wikipedia:** [Lane–Emden equation](https://en.wikipedia.org/wiki/Lane%E2%80%93Emden_equation). It says: “In astrophysics, the Lane–Emden equation is a dimensionless form of Poisson's equation for the gravitational potential of a Newtonian self-gravitating, spherically symmetric, polytropic fluid.”

**Sources:**

- Gidas &amp; Spruck, Global and local behavior of positive solutions of nonlinear elliptic equations, Comm. Pure Appl. Math. (1981)
- Chandrasekhar, An Introduction to the Study of Stellar Structure (1939)

### Gradient-direction curvature defines the infinity Laplacian for Lipschitz maps

**Remember:** Taking Δ<sub>∞</sub> u = ⟨Du, D²u Du⟩ = 0 as the p → ∞ limit of p-Laplacian characterizes unique viscosity Lipschitz extensions.

*True by definition.* Rank \#10297. MSC 35J94 (Elliptic equations with infinity-Laplacian), 35D40, 35J60. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The infinity Laplacian is the degenerate elliptic operator Δ<sub>∞</sub> u = ⟨Du, D²u Du⟩ = ∑ ∂ᵢ∂ⱼu ∂ᵢu ∂ⱼu, obtained formally as the p → ∞ limit of the p-Laplacian.

**Problem.** On every bounded domain, every continuous boundary function admits a unique viscosity solution of Δ<sub>∞</sub> u = 0 (Jensen), coinciding with the unique absolutely minimizing Lipschitz extension.

**How the definition helps.** Projecting the Hessian solely onto the gradient direction makes distance cones a + b\|x − z\| exact solutions off their vertices, giving elementary cone-comparison uniqueness. The hard work lies in Jensen's proof of uniqueness for viscosity solutions despite complete loss of strict ellipticity.

**Wikipedia:** [Infinity Laplacian](https://en.wikipedia.org/wiki/Infinity_Laplacian). It says: “In mathematics, the infinity Laplace (or L∞-Laplace) operator is a 2nd-order partial differential operator, commonly abbreviated Δ∞. It is alternately defined, for a function u:ℝn⟶ℝ of the variables x=(x1,…,xn), by Δ∞u=⟨Du,D2uDu⟩”

**Sources:**

- Jensen, Uniqueness of Lipschitz extensions: minimizing the sup norm of the gradient, Arch. Ration. Mech. Anal. (1993)
- Crandall, Evans &amp; Gariepy, Optimal Lipschitz extensions and the infinity Laplacian, Calc. Var. (2001)

### Young's contact-angle law frames capillary surfaces as nonlinear mean-curvature BVPs

**Remember:** Balancing surface area against boundary wetting energy makes the capillary PDE div(Tu) = κu obey the angle law ν·Tu = cos γ.

*Makes the theorem clean to state or prove.* Rank \#8522. MSC 35J66 (Nonlinear boundary value problems for nonlinear elliptic equations), 35J93, 49Q10. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A capillary graph u over Ω minimizes surface area plus gravitational and wetting energies ∫\_Ω (√(1 + \|∇u\|²) + ½κu²) dx − ∫<sub>∂Ω</sub> (cos γ) u dS, yielding div(∇u/√(1+\|∇u\|²)) = κu with nonlinear contact-angle boundary condition ν·∇u/√(1+\|∇u\|²) = cos γ.

**Problem.** On a bounded domain with corners of angle 2α, a smooth zero-gravity capillary surface with contact angle γ exists only when α + γ ≥ π/2, failing discontinuously across the Concus–Finn threshold.

**How the definition helps.** Writing the wetting adhesion as a linear boundary integral makes Young's nonlinear contact-angle law emerge as the exact natural boundary condition of a convex BV functional. The hard work lies in establishing gradient bounds and sharp geometric necessary-and-sufficient conditions for bounded solutions.

**Wikipedia:** [Capillary surface](https://en.wikipedia.org/wiki/Capillary_surface). It says: “Capillary surfaces are of interest in mathematics because the problems involved are very nonlinear and have interesting properties, such as discontinuous dependence on boundary data at isolated points. In particular, static capillary surfaces with gravity absent have constant mean curvature”

**Sources:**

- Finn, Equilibrium Capillary Surfaces (1986)

### Variational inequalities turn constrained PDEs into convex projection fixed points

**Remember:** Asking a(u, v − u) ≥ ⟨f, v − u⟩ on closed convex K rewrites obstacle problems as contraction projections.

*True by definition.* Rank \#8523. MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 49J40. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let K be a nonempty closed convex set in a real Hilbert space, and let a be a bounded bilinear form with operator A. A point u of K solves the variational inequality when a(u, v − u) ≥ ⟨f, v − u⟩ for every v in K. It is equivalent that u = P(u − ρ(Au − f)) for any ρ &gt; 0, with P the nearest-point projection onto K.

**Problem.** If a is coercive, meaning a(v, v) ≥ α‖v‖² for some α &gt; 0, the variational inequality has exactly one solution in K. The form a need not be symmetric.

**How the definition helps.** The fixed-point form turns existence and uniqueness into the Banach fixed point theorem. The projection does not increase distances, and for small ρ &gt; 0 the step v ↦ v − ρ(Av − f) shrinks them. For symmetric a one can minimize the energy instead; the fixed-point form also covers nonsymmetric a, and the work moved into the projection theorem.

**Paper or page:** [A modified proximal contraction principle with applications to variational inequality problems](https://arxiv.org/abs/2405.02635v1). It says: “Then u ∈ K solves the inequality ⟨Su, v − u⟩ ≥ 0, for all v ∈ K if and only if u = P<sub>K</sub>(u − λSu), where λ &gt; 0.”

**Sources:**

- [J.-L. Lions and G. Stampacchia, Variational inequalities, Comm. Pure Appl. Math. 20 (1967) 493–519](https://doi.org/10.1002/cpa.3160200302)

### Kirchhoff–Love curvature energy casts plate bending as convex minimization

**Remember:** Minimizing the quadratic curvature energy ∫((Δu)² − 2(1−ν)det D²u) over H² yields unique fourth-order plate deflections.

*Makes the theorem clean to state or prove.* Rank \#9499. MSC 35J35 (Variational methods for higher-order elliptic equations), 35J30, 74K20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kirchhoff–Love plate energy is the quadratic functional E(u) = ½∫\_Ω ((Δu)² + 2(1 − ν)(u<sub>xy</sub>² − u<sub>xx</sub> u<sub>yy</sub>)) dx − ∫\_Ω fu dx on H²(Ω) with Poisson ratio ν ∈ (−1, 1).

**Problem.** For −1 &lt; ν &lt; 1 and clamped or supported boundary conditions, the Kirchhoff–Love energy is strictly convex and coercive on H²(Ω), giving a unique weak solution of the fourth-order plate equation.

**How the definition helps.** Writing bending energy as a positive-definite quadratic form in the Hessian turns a fourth-order PDE with intricate free-edge boundary conditions into direct convex minimization. The hard work lies in deriving natural moment-and-shear boundary conditions via double integration by parts.

**Wikipedia:** [Kirchhoff–Love plate theory](https://en.wikipedia.org/wiki/Kirchhoff%E2%80%93Love_plate_theory). It says: “The Kirchhoff–Love theory of plates is a two-dimensional mathematical model that is used to determine the stresses and deformations in thin plates subjected to forces and moments.”

**Sources:**

- Ciarlet, Mathematical Elasticity II: Theory of Plates (1997)
- Gazzola, Grunau &amp; Sweers, Polyharmonic Boundary Value Problems (2010)

### The least superharmonic majorant makes obstacle solutions 1-Lipschitz

**Remember:** Viewing the obstacle solution as the least superharmonic majorant makes constant shifts give 1-Lipschitz stability.

*True by definition.* Rank \#5191. MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 35B51. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The obstacle problem solution is the smallest superharmonic function that lies above the obstacle ψ and is at least g on the boundary. Superharmonic means −Δv ≥ 0 in the weak sense. Adding a constant keeps a function superharmonic.

**Problem.** On a Lipschitz domain, take continuous obstacles ψ₁ and ψ₂ below the same boundary values g, with solutions continuous up to the boundary. Then the largest value of \|u₁ − u₂\| is at most the largest value of \|ψ₁ − ψ₂\|.

**How the definition helps.** Let c be the largest value of \|ψ₁ − ψ₂\|; then u₂ + c is superharmonic, above ψ₁, and at least g on the boundary. So minimality gives u₁ ≤ u₂ + c, and exchanging the roles gives u₂ ≤ u₁ + c. The work moved into the theorem that the energy minimizer is this least superharmonic majorant, which uses the maximum principle.

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “an application of the maximum principle then shows that the solution to the obstacle problem is the least superharmonic function in the set of admissible functions.”

**Paper or page:** [Quantitative homogenization for the obstacle problem and its free boundary](https://arxiv.org/abs/2112.10879v1). It says: “Then ‖u − ũ‖<sub>L∞</sub>(U) ≤ ‖φ − φ̃‖<sub>L∞</sub>(U).”

**Sources:**

- [L. A. Caffarelli, The obstacle problem revisited, J. Fourier Anal. Appl. 4 (1998) 383–402](https://doi.org/10.1007/BF02498216)

### Below the mass-critical exponent the Schrödinger energy is bounded below

**Remember:** Below p = 2 + 4/N, Gagliardo–Nirenberg scaling keeps energy coercive on the mass sphere ∫u² = m, yielding minimizers.

*Makes the theorem clean to state or prove.* Rank \#10918. MSC 35J20 (Variational methods for second-order elliptic equations), 35Q55. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The mass sphere is the set of u in H¹(ℝᴺ) with ∫u² = m, for a fixed mass m &gt; 0. The mass-critical exponent is p = 2 + 4/N.

**Problem.** If 2 &lt; p &lt; 2 + 4/N, then I is bounded below and coercive on every mass sphere, and its infimum there is negative. If p &gt; 2 + 4/N, and p &lt; 2N/(N − 2) when N ≥ 3, then I is unbounded below on every mass sphere.

**How the definition helps.** On a mass sphere, the Gagliardo–Nirenberg inequality bounds ∫\|u\|ᵖ by a constant times ∫\|∇u\|² raised to the power N(p − 2)/4. Below the mass-critical exponent this power is less than 1, so the kinetic term wins. The mass-preserving dilation multiplies ∫\|∇u\|² by exp(2s) and ∫\|u\|ᵖ by exp(N(p − 2)s/2). Letting s → −∞ gives negative energy below the exponent, and s → +∞ sends the energy to −∞ above it.

**Wikipedia:** [Normalized solutions (nonlinear Schrödinger equation)](https://en.wikipedia.org/wiki/Normalized_solutions_%28nonlinear_Schr%C3%B6dinger_equation%29). It says: “From the Gagliardo-Nirenberg inequality, we can find that the nonlinearity satisfying L²-subcritical or critical or supercritical leads to a different geometry for functional.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 1, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 109–145](https://doi.org/10.1016/S0294-1449(16)30428-0)

### Coupled convex constraints cast contact systems as variational inequalities

**Remember:** Restricting vector displacements to a coupled convex non-penetration cone makes contact-and-friction systems unique.

*Makes the theorem clean to state or prove.* Rank \#10298. MSC 35J88 (Unilateral problems for elliptic systems and systems of variational inequalities with elliptic operators), 74M15, 49J40. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A system of elliptic variational inequalities seeks a vector field u in a closed convex subset K of a product Sobolev space such that a(u, v − u) + j(v) − j(u) ≥ ⟨f, v − u⟩ for all v ∈ K, where j is a convex nondifferentiable friction functional.

**Problem.** When the bilinear elasticity form a is coercive by Korn's inequality and j is convex lower semicontinuous, coupled multi-body contact and Tresca friction systems admit unique weak solutions.

**How the definition helps.** Folding non-penetration inequalities into the convex cone K and stick-slip thresholds into a convex functional j replaces unknown contact zones with a single strictly convex minimization. The hard work shifts to non-monotone Coulomb friction where K or j depends on the unknown normal stress, requiring quasivariational fixed points.

**Wikipedia:** [Variational inequality](https://en.wikipedia.org/wiki/Variational_inequality). It says: “The mathematical theory of variational inequalities was initially developed to deal with equilibrium problems, precisely the Signorini problem: in that model problem, the functional involved was obtained as the first variation of the involved potential energy.”

**Sources:**

- Duvaut &amp; Lions, Inequalities in Mechanics and Physics (1976)
- Kikuchi &amp; Oden, Contact Problems in Elasticity (1988)

### Oblique boundary directions let Hopf's lemma prove uniqueness

**Remember:** Keeping boundary vector β strictly outward (β·ν &gt; 0) lets Hopf's lemma rule out maxima and prove oblique uniqueness.

*Makes the theorem clean to state or prove.* Rank \#11278. MSC 35J25 (Boundary value problems for second-order elliptic equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A boundary vector field β is oblique if β · ν &gt; 0 everywhere, where ν is the outward unit normal.

**Problem.** Let Ω be bounded with C² boundary, let Lu = 0 with L uniformly elliptic and zero-order coefficient c ≤ 0, and let β be oblique. If u is C¹ up to the boundary with β · ∇u + γu = 0 there and γ &gt; 0, then u = 0.

**How the definition helps.** Obliqueness turns the positive normal slope that Hopf's lemma gives at a boundary maximum into β · ∇u &gt; 0. A nonconstant u with a positive maximum would then have β · ∇u + γu &gt; 0 at a boundary point. A positive constant also fails, since then β · ∇u + γu = γu &gt; 0. The same argument for −u excludes a negative minimum, so u = 0.

**Wikipedia:** [Hopf lemma](https://en.wikipedia.org/wiki/Hopf_lemma). It says: “If (i) Ω is C² at x₀, and (ii) c ≤ 0, then either u is a constant, or ∂u/∂ν(x₀) &gt; 0, where ν is the outward pointing unit normal, as above.”

**Sources:**

- [E. Hopf, A remark on linear elliptic differential equations of second order, Proceedings of the American Mathematical Society 3 (1952) 791–793](https://doi.org/10.1090/s0002-9939-1952-0050126-x)

### Stefan–Boltzmann radiation turns linear Laplace flow into a monotone nonlinear BVP

**Remember:** Prescribing ∂u/∂n + σ\|u\|³u = g adds a strictly convex boundary integral (σ/5)∫<sub>∂Ω</sub>\|u\|⁵, giving unique radiative equilibria.

*Makes the theorem clean to state or prove.* Rank \#6087. MSC 35J65 (Nonlinear boundary value problems for linear elliptic equations), 35J25, 80A19. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Stefan–Boltzmann nonlinear boundary value problem for steady heat conduction solves −Δu = f in Ω with radiative boundary flux ∂u/∂n + σ\|u\|³u = g on ∂Ω for σ &gt; 0.

**Problem.** For every source f and ambient flux g in suitable trace spaces, the linear elliptic equation with quartic Stefan–Boltzmann boundary radiation has a unique weak solution minimizing a strictly convex energy.

**How the definition helps.** Because s ↦ σ\|s\|³s is strictly increasing, adding its convex antiderivative (σ/5)∫<sub>∂Ω</sub>\|u\|⁵ dS to the Dirichlet energy yields coercivity and uniqueness in one step. The hard work shifts to verifying L⁵ boundary trace embeddings and positivity when g ≥ 0.

**Wikipedia:** [Stefan–Boltzmann law](https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law). It says: “For an ideal absorber/emitter or black body, the Stefan–Boltzmann law states that the total energy radiated per unit surface area per unit time (also known as the radiant exitance) is directly proportional to the fourth power of the black body's temperature, T:”

**Sources:**

- Zeidler, Nonlinear Functional Analysis and its Applications II/B (1990)
- Showalter, Monotone Operators in Banach Space and Nonlinear PDEs (1997)

### Weak divergence defines normal boundary flux directly on H¹/² traces

**Remember:** Defining boundary flux via ∫(F·∇v + v div F) for any H¹ extension v makes normal traces continuous on H¹/²(∂Ω).

*True by definition. Confidence: medium.* Rank \#10919. MSC 35J67 (Boundary values of solutions to elliptic equations and elliptic systems), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let F be a square-integrable vector field with square-integrable weak divergence. Its outward flux against a boundary trace g is ∫(F·∇v + v div F), where v is any extension of g. An extension of g is a function with trace g whose value and weak first derivatives are square-integrable.

**Problem.** On a bounded domain with locally Lipschitz boundary graphs, suppose the vector field F and its weak divergence are square-integrable. The outward flux is a continuous functional on boundary traces and does not depend on the chosen extension v.

**How the definition helps.** By the definition of weak divergence, the integral vanishes when v is smooth with compact support inside. Two extensions differ by a zero-trace function, which is a limit of such functions, so the integral is the same for both. Cauchy–Schwarz passes this to the limit and bounds the functional by the smallest extension norm.

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “is essentially the higher dimensional equivalent of integration by parts”

**Sources:** none listed.

### Absolute Lipschitz minimization characterizes unique ∞-harmonic extensions

**Remember:** Requiring minimal Lipschitz constant on every compact subdomain removes nonunique hidden slopes of ∞-Laplace.

*Rules out counterexamples.* Rank \#10638. MSC 35J94 (Elliptic equations with infinity-Laplacian), 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Lipschitz extension u is absolutely minimizing when it has the least Lipschitz constant on every piece, not only overall. That is, on every relatively compact open V inside the domain, no Lipschitz v equal to u on ∂V has a smaller Lipschitz constant on V.

**Problem.** For a bounded Euclidean domain with Lipschitz boundary data, absolute minimizers solve the infinity Laplace equation in the viscosity sense. A function that only minimizes the global Lipschitz constant can fail this equation.

**How the definition helps.** Local minimality catches bumps that the global Lipschitz constant cannot see. On (−2,2)², max(x,0) plus a small smooth bump with gradient below one, in a disk in the left half, has global constant one, but removing the bump lowers the disk’s constant to zero. The characterization of absolute minimizers as viscosity solutions gives the equation.

**Paper or page:** [Comparison Principles for the Finsler Infinity Laplacian with Applications to Minimal Lipschitz Extensions](https://arxiv.org/abs/2405.05684v1). It says: “In addition to the equivalences (i), (ii), and (iii) stated above, $\\varphi$-AMLE are characterized by the following condition: (iv) $u \\in \\mathrm{Sub}<sub>\\varphi</sub>(U) \\cap \\mathrm{Super}<sub>\\varphi</sub>(U)$.”

**Sources:**

- [Peter S. Morfe. Comparison Principles for the Finsler Infinity Laplacian with Applications to Minimal Lipschitz Extensions. 2405.05684v1](https://arxiv.org/abs/2405.05684v1)

### Curve-shortening flow shrinks every embedded plane curve smoothly to a round point

**Remember:** Moving plane curves inward at speed κ turns the enclosed-area rate into −2π and shrinks any embedded loop to a round point.

*Makes the theorem clean to state or prove.* Rank \#3670. MSC 35K93 (Quasilinear parabolic equations with mean curvature operator), 53E10, 35K59. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Curve-shortening flow evolves a smooth closed plane curve γ(·, t) normal to itself at speed equal to its curvature κ, ∂<sub>t</sub> γ = κ N, the 1D L² gradient flow of arc length.

**Problem.** By the Gage–Hamilton–Grayson theorem, every smooth embedded closed curve in ℝ² remains embedded, becomes convex in finite time, and shrinks to a point in exact area time A₀/(2π) while becoming asymptotically circular.

**How the definition helps.** Gauss–Bonnet makes dA/dt = −∫ κ ds = −2π identically, and the parabolic maximum principle applied to the chord-arc ratio keeps embedded curves from ever touching themselves. The hard work lies in Grayson's proof that non-convex spirals unwind into convex loops without pinching.

**Wikipedia:** [Curve-shortening flow](https://en.wikipedia.org/wiki/Curve-shortening_flow). It says: “In mathematics, the curve-shortening flow is a process that modifies a smooth curve in the Euclidean plane by moving its points perpendicularly to the curve at a speed proportional to the curvature.”

**Sources:**

- Gage &amp; Hamilton, The heat equation shrinking convex plane curves, J. Diff. Geom. (1986)
- Grayson, The heat equation shrinks embedded plane curves to round points, J. Diff. Geom. (1987)

### The strong parabolic maximum principle forces constancy across all past times

**Remember:** Causality of diffusion means an interior peak at (x₀, t₀) forces u to be constant everywhere in the cylinder at times t ≤ t₀.

*Rules out counterexamples.* Rank \#804. MSC 35K10 (Second-order parabolic equations), 35B50, 35K05. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subsolution of a uniformly parabolic operator satisfies ∂<sub>t</sub> u − Lu ≤ 0 on a connected space-time cylinder Ω × (0, T\]; the strong parabolic maximum principle tracks propagation strictly backward in time.

**Problem.** If a subsolution attains an interior maximum M at (x₀, t₀), then u ≡ M on all of Ω × (0, t₀\], though values at later times t &gt; t₀ remain completely unconstrained.

**How the definition helps.** Respecting parabolic causality separates past times t ≤ t₀ from future forcing, allowing Nirenberg's parabolic barrier argument to sweep the maximum across every earlier spatial slice. The hard work lies in constructing tilting ellipsoidal barriers that respect the anisotropic scaling of time and space.

**Wikipedia:** [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle). It says: “Solutions of a partial differential equation (or, more generally, of a differential inequality) in a domain D are said to satisfy the maximum principle if they achieve their maxima at the boundary of D.”

**Sources:**

- Protter &amp; Weinberger, Maximum Principles in Differential Equations (1967)
- Nirenberg, A strong maximum principle for parabolic equations, Comm. Pure Appl. Math. (1953)

### Convex subdifferential flows −u′ ∈ ∂φ(u) generate nonlinear contraction semigroups

**Remember:** Replacing ∇φ by the convex subdifferential ∂φ solves nonlinear parabolic variational inequalities as unique L² contractions.

*Makes the theorem clean to state or prove.* Rank \#5192. MSC 35K86 (Unilateral problems for nonlinear parabolic equations and variational inequalities with nonlinear parabolic operators), 47H05, 35R70. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a proper, convex, lower semicontinuous functional φ: H → (−∞, +∞\] on a Hilbert space H, the evolution inclusion −u′(t) ∈ ∂φ(u(t)) generalizes nonlinear parabolic variational inequalities via the subdifferential ∂φ(u) = {ξ: φ(v) − φ(u) ≥ ⟨ξ, v − u⟩}.

**Problem.** By the Komura–Brézis theorem, every such convex functional generates a unique strongly continuous semigroup of contractions on cl(D(φ)) with immediate smoothing u(t) ∈ D(∂φ) and ‖u′(t)‖ = O(1/t) for all t &gt; 0.

**How the definition helps.** Convexity makes ∂φ automatically maximal monotone, so Minty's theorem makes every implicit Euler step (I + h∂φ)⁻¹ a unique variational minimizer that contracts distances. The hard work lies in proving regularizing speed bounds u′ ∈ L²<sub>loc</sub>(0, T; H) via Yosida approximations.

**Wikipedia:** [Subderivative](https://en.wikipedia.org/wiki/Subderivative). It says: “In mathematics, the subderivative (or subgradient) generalizes the derivative to convex functions which are not necessarily differentiable. The set of subderivatives at a point is called the subdifferential at that point.”

**Sources:**

- Brézis, Opérateurs Maximaux Monotones et Semi-groupes de Contractions dans les Espaces de Hilbert (1973)

### Kolmogorov's backward equation solves parabolic Cauchy values as path expectations

**Remember:** Defining u(t,x) = E<sub>x</sub>\[g(X<sub>t</sub>)\] turns a diffusion's infinitesimal generator into the unique bounded solution of ∂<sub>t</sub> u = Lu.

*True by definition.* Rank \#5610. MSC 35K15 (Initial value problems for second-order parabolic equations), 60J60, 35K10. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a diffusion process X<sub>t</sub> with generator L = b(x)·∇ + ½ tr(σ(x)σ(x)ᵀ D²), Kolmogorov's backward equation ∂<sub>t</sub> u = Lu with u(0, x) = g(x) governs the expected terminal payoff u(t, x) = E<sub>x</sub>\[g(X<sub>t</sub>)\].

**Problem.** Whenever the stochastic differential equation for X<sub>t</sub> is well-posed and L is uniformly elliptic, u(t, x) = E<sub>x</sub>\[g(X<sub>t</sub>)\] solves the parabolic Cauchy problem globally and automatically satisfies \|u\| ≤ ‖g‖<sub>∞</sub>.

**How the definition helps.** Viewing u(t, x) as a conditional expectation makes monotonicity, maximum principles, and semigroup composition immediate consequences of the Markov property. The hard work lies in Itô's formula and verifying smoothness of u(t, x) so L applies classically.

**Wikipedia:** [Kolmogorov backward equations (diffusion)](https://en.wikipedia.org/wiki/Kolmogorov_backward_equations_%28diffusion%29). It says: “The Kolmogorov backward equation (KBE) and its adjoint, the Kolmogorov forward equation, are partial differential equations (PDE) that arise in the theory of continuous-time continuous-state Markov processes. Both were published by Andrey Kolmogorov in 1931.”

**Sources:**

- Karatzas &amp; Shreve, Brownian Motion and Stochastic Calculus (1991)
- Stroock &amp; Varadhan, Multidimensional Diffusion Processes (1979)

### Sectorial resolvent bounds make analytic semigroups smooth for t &gt; 0

**Remember:** Bounding ‖(λ−A)⁻¹‖ ≤ C/\|λ−ω\| on a wide sector defines exp(tA) by contour integral, making it smooth for every t &gt; 0.

*True by definition.* Rank \#4021. MSC 35K10 (Second-order parabolic equations), 47D06, 35R20. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An operator A is sectorial if the resolvent (λ − A)⁻¹ exists for all λ in a sector with vertex ω that is wider than a half-plane. There it must satisfy ‖(λ−A)⁻¹‖ ≤ C/\|λ−ω\|. Its semigroup is defined by the contour integral exp(tA) = (1/2πi)∫exp(λt)(λ−A)⁻¹dλ along a curve in that sector.

**Problem.** For t &gt; 0, exp(tA) maps the whole space into the domain of A, with ‖A exp(tA)‖ ≤ C′/t for t ≤ 1. So for 1 &lt; p &lt; ∞, Dirichlet solutions of ∂u/∂t = Lu in Lᵖ(Ω), with L elliptic and Ω smooth and bounded, lie in the domain of L for t &gt; 0.

**How the definition helps.** Since A(λ−A)⁻¹ = λ(λ−A)⁻¹ − I, A passes under the convergent integral, and the substitution λ = μ/t gives the factor 1/t. The usual definition, by holomorphic extension of the semigroup to a sector, does not give this directly, and the work went into the theorem that the two descriptions agree. Agmon's resolvent estimates make elliptic L with Dirichlet conditions sectorial on Lᵖ(Ω).

**Wikipedia:** [Analytic semigroup](https://en.wikipedia.org/wiki/Analytic_semigroup). It says: “compared to strongly continuous semigroups, analytic semigroups provide better regularity of solutions to initial value problems”

**Sources:**

- [A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations, Springer, 1983](https://doi.org/10.1007/978-1-4612-5561-1)

### Gagliardo–Nirenberg interpolation closes nonlinear parabolic a priori estimates

**Remember:** Interpolating ‖u‖<sub>q</sub> ≤ C‖∇u‖<sub>2</sub><sup>θ</sup> ‖u‖<sub>r</sub><sup>1−θ</sup> lets parabolic diffusion absorb subcritical nonlinearities in energy bounds.

*Makes the theorem clean to state or prove.* Rank \#6088. MSC 35K55 (Nonlinear parabolic equations), 46E35, 35B45. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gagliardo–Nirenberg inequality bounds ‖D<sup>j</sup> u‖<sub>L<sup>p</sup></sub> ≤ C ‖D<sup>m</sup> u‖<sub>L<sup>r</sup></sub><sup>a</sup> ‖u‖<sub>L<sup>q</sup></sub><sup>1−a</sup> whenever the scaling exponents match 1/p = j/n + a(1/r − m/n) + (1 − a)/q with j/m ≤ a ≤ 1.

**Problem.** Whenever a nonlinear parabolic energy estimate produces a superlinear L<sup>p</sup> forcing term below the critical scaling exponent, Gagliardo–Nirenberg plus Young's inequality absorbs it into the dissipation ‖∇u‖<sub>L²</sub>², yielding global bounds.

**How the definition helps.** Scale invariance pins down the exact interpolation weight a, turning high-power nonlinear terms into sub-quadratic powers of ‖∇u‖<sub>L²</sub> controlled by the parabolic diffusion term. The hard work lies in proving the endpoint Sobolev and Calderon–Zygmund inequalities underlying the interpolation.

**Wikipedia:** [Gagliardo–Nirenberg interpolation inequality](https://en.wikipedia.org/wiki/Gagliardo%E2%80%93Nirenberg_interpolation_inequality). It says: “In mathematics, and in particular in mathematical analysis, the Gagliardo–Nirenberg interpolation inequality is a result in the theory of Sobolev spaces that relates the Lp-norms of different weak derivatives of a function through an interpolation inequality.”

**Sources:**

- Nirenberg, On elliptic partial differential equations, Ann. Scuola Norm. Sup. Pisa (1959)
- Ladyzhenskaya, Solonnikov &amp; Ural'tseva, Linear and Quasilinear Equations of Parabolic Type (1968)

### A positive waiting time makes the parabolic Harnack inequality hold

**Remember:** Bounding a nonnegative heat solution's past supremum by its future infimum after lag τ accounts for diffusion.

*Rules out counterexamples.* Rank \#8008. MSC 35K10 (Second-order parabolic equations), 35B09. arXiv math.AP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The parabolic Harnack inequality compares a nonnegative solution at two different times. It bounds the supremum over a compact set K at time t − τ by C times the infimum over K at time t. The waiting time τ &gt; 0 is fixed in advance.

**Problem.** Let u ≥ 0 solve ∂u/∂t = Lu on (0,T) × M, where M ⊂ ℝⁿ is open and connected and L is elliptic with smooth bounded coefficients. Then for compact K ⊂ M, sup over K of u(t−τ,·) ≤ C inf over K of u(t,·), with C independent of u.

**How the definition helps.** The lag gives heat from the hottest point time to reach all of K before the minimum is taken. Without the lag the bound fails for the heat equation on a bounded M, for the heat kernel with its pole y outside M. Its ratio at x₁ and x₂ is exp((\|x₂−y\|²−\|x₁−y\|²)/(4t)), which is unbounded as y moves away along the line from x₂ through x₁.

**Wikipedia:** [Harnack's inequality](https://en.wikipedia.org/wiki/Harnack%27s_inequality). It says: “Then there exists a constant C &gt; 0 (depending only on K, τ, t−τ, and the coefficients of ℒ) such that, for each t∈(τ,T), sup<sub>K</sub> u(t−τ,·) ≤ C inf<sub>K</sub> u(t,·).”

**Sources:**

- [J. Moser, A Harnack inequality for parabolic differential equations, Comm. Pure Appl. Math. 17 (1964), 101–134](https://doi.org/10.1002/cpa.3160170106)

### Wasserstein minimizing movements cast diffusion as optimal-transport gradient flow

**Remember:** Stepping ρ to minimize E(σ) + W₂(ρ, σ)²/(2τ) constructs Fokker–Planck and porous-medium flows variationally.

*True by definition.* Rank \#5611. MSC 35K55 (Nonlinear parabolic equations). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A minimizing-movement step for an energy E, with time step τ, goes from a density ρ to a density σ that minimizes E(σ) + W₂(ρ,σ)²/(2τ). Here σ ranges over the densities with the same mass as ρ and finite second moment. W₂(ρ,σ)² is the least ∫\|x − y\|² dπ over transport plans π from ρ to σ.

**Problem.** Suppose the initial density has finite energy and each minimizing-movement step attains its minimum. Then the sum of the movement penalties W₂²/(2τ) is at most the energy lost from the initial to the final density.

**How the definition helps.** Staying at ρ is always a candidate, with zero movement cost. Comparing each step with staying put bounds that step’s movement penalty by its energy loss. Summing over the steps cancels all intermediate energies.

**Paper or page:** [Nonlinear aggregation-diffusion equations with Riesz potentials](https://arxiv.org/abs/2205.13520v1). It says: “\\mathcal F<sub>s</sub>\[\\rho \_\\tau ^k\]+\\frac1{2\\tau }\\sum <sub>h=1</sub><sup>k</sup> W<sub>2</sub><sup>2</sup>(\\rho \_\\tau ^h,\\rho \_\\tau <sup>h-1</sup>)\\le \\mathcal F<sub>s</sub>\[\\rho ^0\]”

**Sources:**

- [Yanghong Huang, Edoardo Mainini, Juan Luis Vázquez, Bruno Volzone, Nonlinear aggregation-diffusion equations with Riesz potentials (2022).](https://arxiv.org/abs/2205.13520v1)

### A Gelfand triple V ↪︎ H ↪︎ V\* makes abstract parabolic duality canonical

**Remember:** Identifying the pivot Hilbert space H with H\* embeds V ↪︎ H ↪︎ V\*, letting parabolic energy identities pair u′ ∈ V\* with u ∈ V.

*Makes the theorem clean to state or prove.* Rank \#3671. MSC 35K90 (Abstract parabolic equations), 35K10, 46A70. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Gelfand triple (rigged Hilbert space) V ↪︎ H ↪︎ V\* consists of a Hilbert space V densely and continuously embedded in a pivot Hilbert space H, with H identified with its dual H\* so H embeds densely into V\*.

**Problem.** For any coercive bounded bilinear form a on V × V, the abstract parabolic problem u′ + Au = f in L²(0, T; V\*) has a unique solution in L²(0, T; V) ∩ C(\[0, T\]; H) obeying (d/dt)‖u‖<sub>H</sub>² = 2⟨u′, u⟩<sub>V\*,V</sub>.

**How the definition helps.** Identifying H (not V) with its dual aligns the duality bracket ⟨·, ·⟩<sub>V\*,V</sub> with the L² inner product (e.g. H¹₀ ↪︎ L² ↪︎ H⁻¹), making integration by parts in time exact on weak solutions. The hard work lies in proving density of smooth functions in W(0, T) = {u ∈ L²(V): u′ ∈ L²(V\*)}.

**Wikipedia:** [Rigged Hilbert space](https://en.wikipedia.org/wiki/Rigged_Hilbert_space). It says: “In mathematics and physics, a rigged Hilbert space (Gelfand triple, nested Hilbert space, equipped Hilbert space) is a construction which can enlarge a Hilbert space to a bigger space containing additional objects which are not in the Hilbert space”

**Sources:**

- Zeidler, Nonlinear Functional Analysis and its Applications II/A (1990)
- Lions &amp; Magenes, Non-Homogeneous Boundary Value Problems and Applications I (1972)

### Invariant convex boxes give global bounds for coupled reaction–diffusion systems

**Remember:** If the reaction points inward on a box Π \[aᵢ, bᵢ\], diagonal diffusion traps coupled system solutions inside forever.

*Makes the theorem clean to state or prove.* Rank \#3672. MSC 35K40 (Second-order parabolic systems), 35K57, 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed convex box Σ = Π \[aᵢ, bᵢ\] ⊂ ℝᵐ is a positively invariant region for the reaction–diffusion system ∂<sub>t</sub> u = D Δu + f(u) (with diagonal D &gt; 0) when f(u)·ν(u) ≤ 0 for every outward normal ν on ∂Σ.

**Problem.** By the Chueh–Conley–Smoller theorem, any solution starting inside an invariant box Σ remains in Σ for all positive time, immediately yielding global L<sup>∞</sup> bounds and global existence for coupled parabolic systems.

**How the definition helps.** Because diagonal diffusion averages values convexly inside a coordinate box and the reaction points inward on every face, the parabolic maximum principle prevents any component from escaping Σ. The hard work lies in handling non-diagonal cross-diffusion where only narrow classes of convex sets stay invariant.

**Wikipedia:** [Reaction–diffusion system](https://en.wikipedia.org/wiki/Reaction%E2%80%93diffusion_system). It says: “Reaction–diffusion systems are mathematical models that correspond to several physical phenomena. The most common is the change in space and time of the concentration of one or more chemical substances: local chemical reactions in which the substances are transformed into each other, and diffusion which causes the substances to spread out over a surface in space.”

**Sources:**

- Smoller, Shock Waves and Reaction–Diffusion Equations (1994)
- Chueh, Conley &amp; Smoller, Positively invariant regions for systems of nonlinear diffusion equations, Indiana Univ. Math. J. (1977)

### Stefan latent-heat balance couples diffusion to a nonlinear moving phase boundary

**Remember:** Balancing heat-flux jump \[k ∂<sub>n</sub> u\] = −L V<sub>n</sub> fixes melting-front speed V<sub>n</sub> as a nonlinear moving-boundary condition.

*Makes the theorem clean to state or prove.* Rank \#4022. MSC 35K61 (Nonlinear initial, boundary and initial-boundary value problems for nonlinear parabolic equations), 35R35, 80A22. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the classical Stefan problem, heat diffusion ∂<sub>t</sub> u = div(k(u)∇u) holds in liquid and solid phases separated by a moving interface Γ(t) where u = 0 and the Stefan condition \[k ∂<sub>n</sub> u\] = −L V<sub>n</sub> links flux jump to normal velocity V<sub>n</sub>.

**Problem.** In 1D (and locally in higher dimensions for smooth data), the nonlinear moving-boundary Stefan condition determines both temperature u and melting interface Γ(t) uniquely, with self-similar √t melting fronts.

**How the definition helps.** The jump relation converts latent heat absorption into an explicit interface velocity equation, closing the moving-boundary PDE system. The hard work lies in proving smoothness of the free boundary Γ(t) beyond weak enthalpy solutions (Athanasopoulos–Caffarelli–Salsa).

**Wikipedia:** [Stefan problem](https://en.wikipedia.org/wiki/Stefan_problem). It says: “In mathematics and its applications, particularly to phase transitions in matter, a Stefan problem is a particular kind of boundary value problem for a system of partial differential equations (PDE), in which the boundary between the phases can move with time.”

**Sources:**

- Rubinstein, The Stefan Problem (1971)
- Meirmanov, The Stefan Problem (1992)

### Early-exercise constraints turn American options into parabolic obstacle inequalities

**Remember:** Imposing V ≥ Φ and (∂<sub>t</sub> V + LV)(V − Φ) = 0 turns optimal early stopping into a linear parabolic obstacle problem.

*Makes the theorem clean to state or prove.* Rank \#4390. MSC 35K85 (Unilateral problems for linear parabolic equations and variational inequalities with linear parabolic operators), 91G20, 49J40. arXiv math.AP, q-fin.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The value V(t, S) of an American option with payoff Φ(S) satisfies the linear parabolic variational inequality max(∂t V + L{BS} V, Φ − V) = 0, keeping V ≥ Φ while solving Black–Scholes on the continuation region {V &gt; Φ}.

**Problem.** The parabolic variational inequality admits a unique W<sup>2,1</sup><sub>p</sub> solution whose free boundary S\*(t) separates optimal waiting from immediate exercise with smooth-pasting C¹ matching ∂<sub>S</sub> V = Φ′ across S\*(t).

**How the definition helps.** Replacing the unknown stopping time τ\* by the pointwise obstacle inequality V ≥ Φ converts an infinite-dimensional stochastic optimal-stopping search into a single coercive linear parabolic variational inequality. The hard work lies in proving monotonicity and C<sup>∞</sup> regularity of the optimal exercise boundary S\*(t).

**Wikipedia:** [Optimal stopping](https://en.wikipedia.org/wiki/Optimal_stopping). It says: “Optimal stopping problems can be found in areas of statistics, economics, and mathematical finance (related to the pricing of American options).”

**Sources:**

- Bensoussan &amp; Lions, Applications of Variational Inequalities in Stochastic Control (1982)
- Jaillet, Lamberton &amp; Lapeyre, Variational inequalities and the pricing of American options, Acta Appl. Math. (1990)

### A backward heat-kernel weight proves Fujita blow-up below 1 + 2/n

**Remember:** Averaging u<sub>t</sub> = Δu + uᵖ against a backward Gaussian turns the PDE into w′ ≥ wᵖ, forcing blow-up for p &lt; 1 + 2/n.

*Makes the theorem clean to state or prove.* Rank \#8524. MSC 35K55 (Nonlinear parabolic equations), 35B44, 35B33. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let u solve ∂u/∂t = Δu + uᵖ on ℝⁿ, and fix a time τ &gt; 0. The backward heat kernel weight is G(x, τ − t), where G(x, s) is the Gaussian heat kernel at time s, of total mass one. The weighted average of u is w(t) = ∫u(x,t)G(x,τ−t)dx.

**Problem.** Let 1 &lt; p &lt; 1 + 2/n. Then every solution of ∂u/∂t = Δu + uᵖ on ℝⁿ with nonnegative, nonzero, bounded continuous initial values blows up in finite time.

**How the definition helps.** Because G(·,τ−t) solves the heat equation backward in time, the Laplacian cancels, and Jensen's inequality gives w′ = ∫uᵖG ≥ wᵖ. So w becomes infinite before time w(0) to the power 1−p, divided by p−1. For large τ, w(0) ≥ cτ to the power −n/2, so this time is at most Cτ to the power n(p−1)/2, below τ when p &lt; 1 + 2/n.

**Wikipedia:** [Hiroshi Fujita](https://en.wikipedia.org/wiki/Hiroshi_Fujita). It says: “p &gt; p₀ implies the existence of nonconstant solutions which exist for all positive t and all real values of the x variables. By contrast, if p is between 1 and p₀ then such solutions cannot exist.”

**Sources:**

- [P. Quittner and P. Souplet, Superlinear Parabolic Problems: Blow-up, Global Existence and Steady States, Birkhäuser, 2007](https://doi.org/10.1007/978-3-7643-8442-5)

### Bistable Allen–Cahn dynamics select a unique traveling-wave speed by energy balance

**Remember:** Testing the bistable front ODE against U′ signs the unique wave speed c directly by the well difference W(−1) − W(1).

*Makes the theorem clean to state or prove.* Rank \#6089. MSC 35K57 (Reaction-diffusion equations), 35C07, 35K58. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Allen–Cahn equation ∂<sub>t</sub> u = ε² Δu − W′(u) is the L² gradient flow of the double-well energy ∫(½ε²\|∇u\|² + W(u)) with two local minima of W at u = ±1.

**Problem.** In 1D, a bistable Allen–Cahn equation has a unique (up to shift) monotone traveling front whose speed c satisfies c ∫ (U′)² = W(−1) − W(1), and in higher dimensions balanced interfaces move by mean curvature as ε → 0.

**How the definition helps.** Testing the moving-frame ODE −cU′ = U″ − W′(U) against U′ integrates the potential term exactly to W(1) − W(−1), pinning down the direction of phase invasion in one line. The hard work lies in Fife–McLeod's global exponential stability of the front and Ilmanen's sharp-interface convergence.

**Wikipedia:** [Allen–Cahn equation](https://en.wikipedia.org/wiki/Allen%E2%80%93Cahn_equation). It says: “The Allen–Cahn equation (after John W. Cahn and Sam Allen) is a reaction–diffusion equation of mathematical physics which describes the process of phase separation in multi-component alloy systems, including order-disorder transitions.”

**Sources:**

- Fife &amp; McLeod, The approach of solutions of nonlinear diffusion equations to travelling front solutions, Arch. Ration. Mech. Anal. (1977)
- Allen &amp; Cahn, A microscopic theory for antiphase boundary motion, Acta Metall. (1979)

### Placing u′ in L²(0, T; H⁻¹) makes weak parabolic solutions continuous in L²

**Remember:** Pairing u ∈ L²(0, T; H¹₀) with u′ ∈ L²(0, T; H⁻¹) gives a continuous L² trace and an exact energy identity.

*Makes the theorem clean to state or prove.* Rank \#10299. MSC 35K10 (Second-order parabolic equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of a parabolic problem on Ω is sought in L²(0,T;H¹₀(Ω)), with time derivative u′ in L²(0,T;H⁻¹(Ω)). Here L²(0,T;X) holds the maps from (0,T) to X whose norm is square-integrable in time, and H⁻¹ is the dual space of H¹₀. So u′(t) pairs with u(t), and ⟨u′,u⟩ is integrable in time.

**Problem.** Every u in L²(0,T;H¹₀(Ω)) with u′ in L²(0,T;H⁻¹(Ω)) agrees almost everywhere with a continuous map from \[0,T\] into L²(Ω). Moreover ‖u(t)‖₂² is absolutely continuous in t, with derivative 2⟨u′(t),u(t)⟩.

**How the definition helps.** The derivative lies in exactly the dual of the space that holds u, so the pairing in the energy identity is defined. The proof smooths u in time and passes to the limit in this identity. So the initial condition u(0) = g has a meaning, and the energy estimate gives uniqueness of weak solutions.

**Wikipedia:** [Bochner space](https://en.wikipedia.org/wiki/Bochner_space). It says: “in the solution of the heat equation on a region Ω in ℝⁿ and an interval of time \[0,T\], one seeks solutions u ∈ L²(\[0,T\];H₀¹(Ω)) with time derivative ∂u/∂t ∈ L²(\[0,T\];H⁻¹(Ω)).”

**Sources:**

- [J.-L. Lions and E. Magenes, Non-Homogeneous Boundary Value Problems and Applications I, Springer, 1972](https://doi.org/10.1007/978-3-642-65161-8)

### Nonnegativity alone restores uniqueness for the Cauchy heat equation

**Remember:** Requiring u ≥ 0 blocks Tychonoff's counterexamples, making nonnegative heat solutions unique with no growth bound.

*Rules out counterexamples.* Rank \#2580. MSC 35K05 (Heat equation), 35A02, 35K10. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Call a solution of ∂u/∂t = Δu on ℝⁿ × (0,T) nonnegative if u ≥ 0 everywhere. No bound on its growth as \|x\| → ∞ is assumed.

**Problem.** A nonnegative solution that is continuous up to t = 0 and vanishes there is identically zero. So nonnegative solutions are determined by their initial values, with no growth condition.

**How the definition helps.** Widder's theorem says that each nonnegative solution is the Gaussian integral of a nonnegative measure, its initial value. So a nonnegative solution with zero initial values is zero. Widder proved the theorem on the line, and Aronson extended it to general parabolic operators in all dimensions. Nonnegativity excludes Tychonoff's example, a nonzero solution with zero initial values, which grows faster than every exp(c\|x\|²) and so must change sign.

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “To determine uniqueness of solutions in the whole space it is necessary to assume additional conditions, for example an exponential bound on the growth of solutions or a sign condition (nonnegative solutions are unique by a result of David Widder).”

**Sources:**

- [D. V. Widder, Positive temperatures on an infinite rod, Trans. Amer. Math. Soc. 55 (1944), 85–95](https://doi.org/10.1090/S0002-9947-1944-0009795-2)

### The parabolic Hopf lemma forces nonzero outward flux at lateral boundary peaks

**Remember:** An interior space-time tangent ball supports an exponential barrier forcing ∂u/∂ν &gt; 0 at any lateral boundary peak.

*Rules out counterexamples.* Rank \#8525. MSC 35K20 (Initial-boundary value problems for second-order parabolic equations), 35B50, 35K10. arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A lateral boundary point (x₀, t₀) satisfies the interior parabolic sphere condition if a space-time ball inside the domain touches ∂Ω × (0, T\] at (x₀, t₀) without its center sharing the same spatial point x₀.

**Problem.** If a nonconstant parabolic subsolution attains a strict maximum at such a lateral boundary point (x₀, t₀), then its outward normal derivative ∂u/∂ν(x₀, t₀) is strictly positive, giving uniqueness for Neumann and oblique parabolic IBVPs.

**How the definition helps.** An explicit radial-exponential barrier v = e<sup>−α(\|x−x₁\|² + (t−t₁)²)</sup> − e<sup>−αR²</sup> sits inside the tangent ball and lies below u, immediately forcing a strictly positive normal slope at the contact point. The hard work lies in choosing α large enough to dominate variable drift and reaction terms.

**Wikipedia:** [Hopf maximum principle](https://en.wikipedia.org/wiki/Hopf_maximum_principle). It says: “The Hopf maximum principle is a maximum principle in the theory of second order elliptic partial differential equations and has been described as the "classic and bedrock result" of that theory.”

**Sources:**

- Friedman, Partial Differential Equations of Parabolic Type (1964)
- Lieberman, Second Order Parabolic Differential Equations (1996)

### Duvaut's time-integral turns the one-phase Stefan problem into a parabolic obstacle

**Remember:** Integrating w(x,t) = ∫₀ᵗ u(x,s) ds removes the moving boundary speed and casts Stefan as a fixed-domain obstacle PDE.

*Makes the theorem clean to state or prove.* Rank \#9007. MSC 35K85 (Unilateral problems for linear parabolic equations and variational inequalities with linear parabolic operators), 35R35, 49J40. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given the temperature u ≥ 0 of a one-phase melting Stefan problem, the Duvaut (Baiocchi) transform defines the freezing index w(x, t) = ∫₀ᵗ u(x, s) ds.

**Problem.** The freezing index w solves the fixed-domain linear parabolic obstacle problem w ≥ 0, (∂<sub>t</sub> w − Δw + L)(w) = 0 with ∂<sub>t</sub> w − Δw ≥ −L, immediately proving existence, uniqueness, and C<sup>1,1</sup><sub>x</sub> regularity of w.

**How the definition helps.** Time integration turns the singular jump \[∂<sub>n</sub> u\] = −L V<sub>n</sub> on the unknown moving boundary into a fixed constant forcing −L on the positivity set {w &gt; 0}, reducing Stefan to a standard obstacle inequality. The hard work lies in deducing free-boundary smoothness from C<sup>1,1</sup> regularity of w (Caffarelli).

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “The obstacle problem is a classic motivating example in the mathematical study of variational inequalities and free boundary problems.”

**Sources:**

- Duvaut, Résolution d'un problème de Stefan, C. R. Acad. Sci. Paris (1973)
- Friedman, Variational Principles and Free-Boundary Problems (1982)

### Petrovskii 2b-parabolicity makes higher-order diffusion smooth despite sign changes

**Remember:** Requiring Re λ(ξ) ≤ −δ\|ξ\|<sup>2b</sup> gives smoothing higher-order heat kernels even though positivity fails for b ≥ 2.

*Makes the theorem clean to state or prove.* Rank \#10639. MSC 35K25 (Higher-order parabolic equations), 35K30. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An order-2b evolution equation ∂<sub>t</sub> u = (−1)<sup>b−1</sup> ∑<sub>\|α\|=2b</sub> a\_α ∂<sup>α</sup> u + lower terms is Petrovskii 2b-parabolic if the real part of its principal spatial symbol stays at most −δ\|ξ\|<sup>2b</sup> for some δ &gt; 0.

**Problem.** Every Petrovskii 2b-parabolic Cauchy problem has an analytic fundamental solution with stretched-exponential decay exp(−c(\|x\|<sup>2b</sup>/t)<sup>1/(2b−1)</sup>), yet for b ≥ 2 (such as ∂<sub>t</sub> u = −Δ²u) the kernel changes sign and the maximum principle fails.

**How the definition helps.** Bounding the Fourier symbol uniformly into the left half-plane makes exp(t P(iξ)) decay super-exponentially in ξ for all t &gt; 0, giving immediate smoothness by Fourier inversion. The hard work shifts to proving Lᵖ estimates and positivity-free regularity without comparison principles.

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “It is written as ∇4φ=0 or ∇2∇2φ=0 or Δ2φ=0 where ∇4, which is the fourth power of the del operator and the square of the Laplacian operator ∇2 (or Δ), is known as the biharmonic operator or the bilaplacian operator.”

**Sources:**

- Eidelman, Parabolic Systems (1969)
- Gazzola, Grunau &amp; Sweers, Polyharmonic Boundary Value Problems (2010)

### Maximal accretivity makes implicit Euler steps converge to contractions

**Remember:** When (I + hA)⁻¹ is everywhere defined and nonexpansive, Crandall–Liggett implicit steps yield unique contraction flows.

*True by definition.* Rank \#8009. MSC 35K90 (Abstract parabolic equations), 35B30. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An operator A on a Banach space is accretive when each implicit step is nonexpansive: ‖u−v‖ ≤ ‖u−v+h(Au−Av)‖ for every h &gt; 0 and all domain points u, v. Maximal accretivity also requires u + hAu to reach every value for each h. A mild solution at time t is the limit of n implicit steps of length t/n.

**Problem.** For a densely defined, single-valued, maximally accretive operator A, two mild solutions of u′ + Au = 0 stay within their initial distance.

**How the definition helps.** Each implicit step of length t/n does not increase distances, so neither do n of them nor their limit, even when the solutions have no time derivative. The Crandall–Liggett theorem shows that the limit exists.

**Paper or page:** [Lipschitz stability for Bayesian inference in porous medium tissue growth models](https://arxiv.org/abs/2506.04769v1). It says: “Moreover, the family of operators Sₜ(A), t &gt; 0, is a strongly continuous semigroup of contractive mappings”

**Sources:**

- [M. G. Crandall and T. M. Liggett. Generation of Semi-Groups of Nonlinear Transformations on General Banach Spaces. American Journal of Mathematics, 1971.](https://doi.org/10.2307/2373376)

### Level-set mean curvature flow evolves surfaces smoothly past pinch-off

**Remember:** Viscosity solutions of uₜ = \|∇u\| div(∇u/\|∇u\|) evolve all level sets by curvature invariant under relabeling.

*True by definition.* Rank \#10640. MSC 35K93 (Quasilinear parabolic equations with mean curvature operator). arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Level-set mean curvature flow evolves a smooth u(x,t) by ∂u/∂t = \|∇u\| div n, where n = ∇u/\|∇u\| is the unit normal and ∇u ≠ 0. Divided by \|∇u\|, it says that each level set moves with normal speed equal to its mean curvature, which only the level sets determine.

**Problem.** Where ∇u is nonzero, replacing u by h(u) preserves the equation for every smooth h with positive derivative. If h(0) = 0, it also preserves the moving surface.

**How the definition helps.** For h′ &gt; 0, h(u) has the same unit normal, and both ∂u/∂t and \|∇u\| pick up the same factor h′(u) by the chain rule. Extending this through zero gradients requires a separate definition of solution.

**Wikipedia:** [Level-set method](https://en.wikipedia.org/wiki/Level-set_method). It says: “The boundary of the shape is then the zero-level set of φ”

**Sources:**

- [Stanley Osher and James A. Sethian, Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton-Jacobi formulations (1988).](https://doi.org/10.1016/0021-9991(88)90002-2)

### Mehler's kernel gives the exact Gaussian propagator for drift-diffusion

**Remember:** Rescaling space by e<sup>−t</sup> and variance by 1−e<sup>−2t</sup> gives the closed-form Mehler kernel for Ornstein–Uhlenbeck heat flow.

*True by definition.* Rank \#9500. MSC 35K08 (Heat kernel), 35K15, 60J60. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Mehler kernel is the explicit Gaussian fundamental solution of the Ornstein–Uhlenbeck parabolic equation ∂<sub>t</sub> u = Δu − x·∇u (and quantum harmonic oscillator semigroup), evolving initial data by integrating against the Gaussian of mean e<sup>−t</sup>x and variance (1 − e<sup>−2t</sup>)I.

**Problem.** Using Mehler's formula, hypercontractivity (Nelson's theorem), Hermite polynomial diagonalization, and exponential convergence to the standard Gaussian equilibrium follow directly.

**How the definition helps.** Conjugating by the scaling x ↦ e<sup>−t</sup>x turns unbounded linear restoring drift into a closed-form Gaussian kernel whose covariance saturates at I as t → ∞. The hard work shifts to deriving sharp hypercontractive Lᵖ → L<sup>q</sup> norm bounds from the explicit Gaussian integral.

**Wikipedia:** [Mehler kernel](https://en.wikipedia.org/wiki/Mehler_kernel). It says: “The Mehler kernel is a complex-valued function found to be the propagator of the quantum harmonic oscillator. It was first discovered by Mehler in 1866”

**Sources:**

- Davies, Heat Kernels and Spectral Theory (1989)
- Bakry, Gentil &amp; Ledoux, Analysis and Geometry of Markov Diffusion Operators (2014)

### Lions's theorem solves parabolic equations where Lax–Milgram fails

**Remember:** Pairing a Hilbert trial space with a stronger-norm coercive test space solves weak parabolic PDEs beyond Lax–Milgram.

*Makes the theorem clean to state or prove.* Rank \#8010. MSC 35K10 (Second-order parabolic equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let H be a Hilbert space and V ⊂ H a normed space with a stronger norm. A bilinear form B on H × V is coercive on V if B(v,v) ≥ α‖v‖²ᵥ for some α &gt; 0 and all v in V. For each fixed v, B(·,v) need only be continuous on H.

**Problem.** Let Ω be bounded, let a be a bounded bilinear form on H¹₀(Ω) with a(v,v) ≥ α‖∇v‖₂², and let A be its operator. For each g in L²(Ω) and f in L²(0,T;H⁻¹(Ω)), the problem u′ + Au = f, u(0) = g has a weak solution in L²(0,T;H¹₀(Ω)).

**How the definition helps.** Lions's theorem says that, when B is coercive on V, each continuous linear functional on V equals B(h,·) for some h in H. Take V to be the smooth H¹₀-valued test functions φ with φ(T) = 0, and B(u,φ) = ∫(−(u,φ′)+a(u,φ))dt. Then B(φ,φ) = ½‖φ(0)‖₂² + ∫a(φ,φ)dt is coercive for the norm on V built from these two terms, so Lions's theorem gives u. Lax–Milgram does not apply, because the φ′ term makes B discontinuous on V × V and B(u,u) is undefined for general u.

**Wikipedia:** [Lions–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Lions%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “Lions's generalization is an important one since it allows one to tackle boundary value problems beyond the Hilbert space setting of the original Lax–Milgram theory.”

**Sources:**

- [R. E. Showalter, Monotone Operators in Banach Space and Nonlinear Partial Differential Equations, AMS Mathematical Surveys and Monographs 49, 1997, chapter III](https://doi.org/10.1090/surv/049)

### Diverging diffusivity at zero density causes finite-time extinction in fast diffusion

**Remember:** For 0 &lt; m &lt; 1, diffusivity m u<sup>m−1</sup> blows up at u = 0, giving fast diffusion infinite speed and finite-time extinction.

*Makes the theorem clean to state or prove.* Rank \#9918. MSC 35K67 (Singular parabolic equations), 35K65, 35K55. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The fast diffusion equation ∂<sub>t</sub> u = Δ(u<sup>m</sup>) = div(m u<sup>m−1</sup> ∇u) with 0 &lt; m &lt; 1 is a singular parabolic PDE whose diffusion coefficient m u<sup>m−1</sup> diverges wherever u vanishes.

**Problem.** On bounded domains with zero Dirichlet data (and on ℝⁿ for 0 &lt; m &lt; (n − 2)/n), nonnegative solutions of fast diffusion become instantaneously positive everywhere yet extinguish identically in finite time T\* &lt; ∞.

**How the definition helps.** Testing against u and applying Sobolev's inequality turns the singular power into (d/dt)‖u‖<sup>m+1</sup> ≤ −c ‖u‖<sup>2m</sup>, a sublinear ODE power that hits zero in finite time. The hard work lies in classifying extinction profiles near T\* as rescaled solutions of the Yamabe/Lane–Emden equation.

**Wikipedia:** [Porous medium equation](https://en.wikipedia.org/wiki/Porous_medium_equation). It says: “It may also be put into its equivalent divergence form:∂u∂t=∇⋅\[D(u)∇u\]where D(u)=mum−1 may be interpreted as a diffusion coefficient and ∇⋅(⋅) is the divergence operator.”

**Sources:**

- Vázquez, Smoothing and Decay Estimates for Nonlinear Diffusion Equations (2006)

### Gaussian invariant measure makes Ornstein–Uhlenbeck Cauchy flow contract

**Remember:** Weighting L²(ℝⁿ) by the Gaussian measure γ makes Ornstein–Uhlenbeck symmetric with discrete Hermite spectrum.

*Makes the theorem clean to state or prove.* Rank \#8011. MSC 35K15 (Initial value problems for second-order parabolic equations), 47D07, 60G15. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Ornstein–Uhlenbeck operator Lu = Δu − x·∇u on ℝⁿ is symmetric and negative semidefinite in the Gaussian-weighted Hilbert space L²(ℝⁿ, dγ) where dγ = (2π)<sup>−n/2</sup> e<sup>−\|x\|²/2</sup> dx.

**Problem.** Although its drift −x·∇ grows linearly at infinity, the Ornstein–Uhlenbeck Cauchy problem generates a symmetric Markov contraction semigroup on L²(γ) that converges exponentially to ∫ u₀ dγ with spectral gap 1.

**How the definition helps.** Replacing Lebesgue measure by the invariant Gaussian measure γ absorbs the unbounded drift into the integration-by-parts weight, making −L = ∇\*∇ non-negative with orthogonal Hermite eigenfunctions. The hard work shifts to proving logarithmic Sobolev and hypercontractive estimates independent of dimension n.

**Wikipedia:** [Ornstein–Uhlenbeck process](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Uhlenbeck_process). It says: “The Ornstein–Uhlenbeck process is a stationary Gauss–Markov process, which means that it is a Gaussian process, a Markov process, and is temporally homogeneous.”

**Sources:**

- Bogachev, Gaussian Measures (1998)
- Bakry, Gentil &amp; Ledoux, Analysis and Geometry of Markov Diffusion Operators (2014)

### Fast–slow FitzHugh–Nagumo coupling sustains excitable traveling nerve pulses

**Remember:** Separating fast voltage v from slow recovery w (ε ≪ 1) builds solitary nerve pulses by singular perturbation.

*Makes the theorem clean to state or prove.* Rank \#8526. MSC 35K57 (Reaction-diffusion equations), 35C07, 92C20. arXiv math.AP, q-bio.NC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The FitzHugh–Nagumo reaction–diffusion system ∂<sub>t</sub> v = ∂<sub>x</sub>² v + f(v) − w, ∂<sub>t</sub> w = ε(v − γw) pairs a cubic bistable activator v with a slow linear recovery variable w (0 &lt; ε ≪ 1).

**Problem.** For small ε &gt; 0, the system admits a fast stable solitary traveling pulse (and a slower unstable pulse) that propagates without attenuation along an axon and returns both variables to rest.

**How the definition helps.** Splitting into ε = 0 fast front/back jumps glued along slow nullcline segments decomposes a 3D homoclinic traveling-wave ODE into elementary 1D pieces. The hard work lies in Fenichel geometric singular perturbation theory and Evans-function spectral stability of the fast pulse.

**Wikipedia:** [FitzHugh–Nagumo model](https://en.wikipedia.org/wiki/FitzHugh%E2%80%93Nagumo_model). It says: “The FitzHugh–Nagumo model (FHN) describes a prototype of an excitable system (e.g., a neuron). It is an example of a relaxation oscillator because, if the external stimulus Iext exceeds a certain threshold value, the system will exhibit a characteristic excursion in phase space”

**Sources:**

- Jones, Stability of the travelling wave solution of the FitzHugh–Nagumo system, Trans. AMS (1984)
- Fife, Mathematical Aspects of Reacting and Diffusing Systems (1979)

### Dissipative sign conditions trap semilinear parabolic energies in absorbing sets

**Remember:** Requiring u f(u) ≤ C − c\|u\|ᵖ turns L² energy into E′ + λE ≤ K, ruling out blow-up and giving a uniform absorbing ball.

*Rules out counterexamples.* Rank \#7057. MSC 35K58 (Semilinear parabolic equations), 35B40, 35K55. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A semilinear reaction term f(u) in ∂t u − Δu = f(u) is dissipative if u f(u) ≤ C − c\|u\|ᵖ (or limsup{\|u\|→∞} f(u)/u &lt; λ₁) so large amplitudes are pulled back toward zero.

**Problem.** Under a dissipative sign condition on a bounded domain, every weak solution exists globally for all positive time and enters a fixed radius ball in L² and H¹ uniformly over bounded initial sets.

**How the definition helps.** Testing the PDE against u makes the dissipative sign condition cancel superlinear growth and produce an elementary differential inequality (d/dt)‖u‖² + δ‖u‖² ≤ M. The hard work shifts to characterizing the exact equilibria and connecting orbits inside the absorbing ball.

**Wikipedia:** [Dissipative system](https://en.wikipedia.org/wiki/Dissipative_system). It says: “Dissipative systems stand in contrast to conservative systems. A dissipative structure is a dissipative system that has a dynamical regime that is in some sense in a reproducible steady state.”

**Sources:**

- Henry, Geometric Theory of Semilinear Parabolic Equations (1981)
- Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics (1997)

### Inverting (I − ∂<sub>x</sub>²) turns the pseudoparabolic BBM equation into a bounded ODE

**Remember:** Applying (I − ∂<sub>x</sub>²)⁻¹ to u<sub>t</sub> − u<sub>xxt</sub> = −(u + ½u²)<sub>x</sub> turns the pseudoparabolic PDE into a locally Lipschitz ODE on H¹(ℝ).

*Makes the theorem clean to state or prove.* Rank \#9008. MSC 35K70 (Ultraparabolic equations, pseudoparabolic equations, etc.), 35Q53, 76B15. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Benjamin–Bona–Mahony (regularized long-wave) equation u<sub>t</sub> + u<sub>x</sub> + u u<sub>x</sub> − u<sub>xxt</sub> = 0 is a Sobolev/pseudoparabolic equation containing the mixed third derivative −u<sub>xxt</sub>.

**Problem.** Because (I − ∂<sub>x</sub>²)⁻¹ ∂<sub>x</sub> is bounded on H¹(ℝ) and the H¹ norm ∫(u² + u<sub>x</sub>²) dx is conserved, BBM is globally well-posed in H¹(ℝ) with bounded high-frequency phase speeds, unlike KdV.

**How the definition helps.** Moving (I − ∂<sub>x</sub>²) to the right-hand side replaces unbounded differentiation ∂<sub>x</sub> by the bounded convolution operator K \* (u + ½u²), making Picard iteration work directly in H¹ while H¹ conservation prevents blow-up. The hard work lies in analyzing solitary-wave interaction inelasticity since BBM is non-integrable.

**Wikipedia:** [Benjamin–Bona–Mahony equation](https://en.wikipedia.org/wiki/Benjamin%E2%80%93Bona%E2%80%93Mahony_equation). It says: “The Benjamin–Bona–Mahony equation (BBM equation, also regularized long-wave equation; RLWE) is the partial differential equation ut+ux+uux−uxxt=0. This equation was studied in Benjamin, Bona, and Mahony (1972) as an improvement of the Korteweg–de Vries equation (KdV equation)”

**Sources:**

- Benjamin, Bona &amp; Mahony, Model equations for long waves in nonlinear dispersive systems, Phil. Trans. R. Soc. A (1972)

### Perona–Malik edge-stopping diffusivity preserves image gradients during diffusion

**Remember:** Choosing g(\|∇u\|) = (1 + \|∇u\|²/K²)⁻¹ diffuses flat noise normally while freezing or sharpening edges where \|∇u\| &gt; K.

*Makes the theorem clean to state or prove.* Rank \#8012. MSC 35K59 (Quasilinear parabolic equations), 35K55, 68U10. arXiv math.AP, cs.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Anisotropic Perona–Malik diffusion evolves an image u by the quasilinear PDE ∂<sub>t</sub> u = div(g(\|∇u\|) ∇u), where the diffusivity g(s) decreases toward zero as the gradient magnitude s = \|∇u\| grows.

**Problem.** Regularizing g(\|∇u\|) with spatial convolution g(\|∇(G\_σ \* u)\|) (Catté–Lions–Morel–Coll) turns the ill-posed forward-backward Perona–Malik PDE into a globally well-posed quasilinear parabolic equation that preserves edges.

**How the definition helps.** Letting diffusivity vanish across steep jumps localizes heat smoothing inside homogeneous regions without blurring boundaries, while slight Gaussian pre-smoothing restores uniform parabolicity. The hard work lies in analyzing unregularized forward-backward regimes where s g(s) decreases.

**Wikipedia:** [Anisotropic diffusion](https://en.wikipedia.org/wiki/Anisotropic_diffusion). It says: “In image processing and computer vision, anisotropic diffusion, also called Perona–Malik diffusion, is a technique aiming at reducing image noise without removing significant parts of the image content, typically edges, lines or other details that are important for the interpretation of the image.”

**Sources:**

- Perona &amp; Malik, Scale-space and edge detection using anisotropic diffusion, IEEE TPAMI (1990)
- Catté, Lions, Morel &amp; Coll, Image selective smoothing and edge detection by nonlinear diffusion, SIAM J. Numer. Anal. (1992)

### Factoring −(1 + Δ)² lets Swift–Hohenberg select pattern wavelengths by gradient flow

**Remember:** Factoring the linear part as −(1+Δ)² peaks growth at \|k\| = 1 while keeping Swift–Hohenberg a Lyapunov gradient flow.

*Makes the theorem clean to state or prove.* Rank \#10300. MSC 35K91 (Semilinear parabolic equations with Laplacian, bi-Laplacian or poly-Laplacian), 35K25, 35B36. arXiv math.AP, nlin.PS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Swift–Hohenberg equation ∂<sub>t</sub> u = r u − (1 + Δ)² u − u³ is a fourth-order semilinear parabolic PDE whose linear symbol r − (1 − \|k\|²)² attains its maximum r on the unit wavenumber ring \|k\| = 1.

**Problem.** As r crosses 0, the trivial state bifurcates into periodic rolls, hexagons, or localized snaking patterns, while every bounded trajectory converges to an equilibrium because the flow is an L² gradient flow.

**How the definition helps.** Squaring (1 + Δ) places the spectral maximum at nonzero wavelength \|k\| = 1 instead of k = 0 while preserving self-adjointness and a coercive quartic Lyapunov functional. The hard work shifts to proving homoclinic snaking and stability of localized patterns via spatial dynamics.

**Wikipedia:** [Swift–Hohenberg equation](https://en.wikipedia.org/wiki/Swift%E2%80%93Hohenberg_equation). It says: “The Swift–Hohenberg equation (named after Jack B. Swift and Pierre Hohenberg) is a partial differential equation noted for its pattern-forming behaviour. It takes the form ∂u∂t=ru−(1+∇2)2u+N(u)”

**Sources:**

- Swift &amp; Hohenberg, Hydrodynamic fluctuations at the convective instability, Phys. Rev. A (1977)
- Cross &amp; Hohenberg, Pattern formation outside of equilibrium, Rev. Mod. Phys. (1993)

### Buoyancy coupling links momentum and heat in parabolic Boussinesq systems

**Remember:** Keeping density shifts only in buoyancy gθe<sub>n</sub> reduces convection to an incompressible parabolic velocity–heat system.

*Makes the theorem clean to state or prove.* Rank \#9009. MSC 35K40 (Second-order parabolic systems), 76D05, 35Q35. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Boussinesq convection system couples incompressible viscous momentum ∂<sub>t</sub> u + (u·∇)u − νΔu + ∇p = gθ e<sub>n</sub>, div u = 0 with heat advection-diffusion ∂<sub>t</sub> θ + u·∇θ − κΔθ = 0.

**Problem.** In 2D, the viscous diffusive Boussinesq system is globally well-posed for all smooth data, and linearizing around pure conduction yields the sharp Rayleigh number threshold for Rayleigh–Bénard convection.

**How the definition helps.** Discarding acoustic compressibility except in the buoyancy force removes fast sound waves and leaves a divergence-free second-order parabolic system with direct L² energy bounds. The hard work shifts to the zero-diffusivity (κ = 0) or inviscid (ν = 0) limits where global regularity becomes delicate.

**Wikipedia:** [Boussinesq approximation (buoyancy)](https://en.wikipedia.org/wiki/Boussinesq_approximation_%28buoyancy%29). It says: “In fluid dynamics, the Boussinesq approximation (pronounced \[businɛsk\], named for Joseph Valentin Boussinesq) is used in the field of buoyancy-driven flow (also known as natural convection). It ignores density differences except where they appear in terms multiplied by g, the acceleration due to gravity.”

**Sources:**

- Foias, Manley &amp; Temam, Attractors for the Bénard problem, Nonlinear Anal. (1987)
- Majda, Introduction to PDEs and Waves for the Atmosphere and Ocean (2003)

### Tychonoff's Gaussian growth bound restores uniqueness for the heat equation

**Remember:** Bounding \|u(x, t)\| ≤ A exp(B\|x\|²) rules out Tychonoff's nonzero solutions from zero data and restores uniqueness.

*Rules out counterexamples.* Rank \#4023. MSC 35K05 (Heat equation). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A heat solution has Gaussian-bounded growth if for each finite time T some constants A, B &gt; 0 give \|u(x,t)\| ≤ A exp(B\|x\|²) for all x and 0 ≤ t ≤ T. Here u is continuous through time zero, with continuous first time and second space derivatives at positive times.

**Problem.** Two solutions of the heat equation on the whole space with Gaussian-bounded growth agree if they have the same initial values.

**How the definition helps.** The growth bound lets an explicit positive comparison solution dominate the difference far out, so the maximum principle on large balls makes it zero on a short interval. Repeating the step covers each finite interval. Without the bound, Tychonoff’s example is a nonzero solution with zero initial data.

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “To determine uniqueness of solutions in the whole space it is necessary to assume additional conditions, for example an exponential bound on the growth of solutions”

**Sources:** none listed.

### Oscillatory reaction–diffusion kinetics sustain rotating spiral chemical waves

**Remember:** A rigidly rotating frame φ = θ − ωt turns 2D excitable chemical spirals into stationary elliptic core-defect solutions.

*Makes the theorem clean to state or prove.* Rank \#7058. MSC 35K57 (Reaction-diffusion equations), 35B32, 92E20. arXiv math.AP, nlin.PS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An excitable or oscillatory reaction–diffusion system (such as the Oregonator model of Belousov–Zhabotinsky kinetics) supports rigidly rotating spiral waves of the form u(r, θ, t) = U(r, θ − ωt) in ℝ².

**Problem.** In polar co-rotating coordinates, spiral waves bifurcate from planar wave trains with a unique selected rotation frequency ω and asymptotic Archimedean pitch determined by dispersion.

**How the definition helps.** Exploiting rotational symmetry SO(2) collapses time evolution into a single angular drift term ω ∂\_φ U, isolating the spiral core and far-field periodic wave train. The hard work lies in spatial dynamics and Fredholm analysis on weighted spaces to prove spiral existence and meander bifurcations.

**Wikipedia:** [Belousov–Zhabotinsky reaction](https://en.wikipedia.org/wiki/Belousov%E2%80%93Zhabotinsky_reaction). It says: “A Belousov–Zhabotinsky reaction, or BZ reaction, is one of a class of reactions that serve as a classical example of non-equilibrium thermodynamics, resulting in the establishment of a nonlinear chemical oscillator.”

**Sources:**

- Scheel, Bifurcation to spiral waves in reaction–diffusion systems, SIAM J. Math. Anal. (1998)
- Keener &amp; Sneyd, Mathematical Physiology (2009)

### Stefan–Boltzmann boundary flux gives linear heat flow monotone radiative cooling

**Remember:** Setting ∂<sub>n</sub> u + σ(u⁴ − u₀⁴) = 0 turns radiative heat flow into a convex subdifferential evolution with unique solutions.

*Makes the theorem clean to state or prove.* Rank \#7556. MSC 35K60 (Nonlinear initial, boundary and initial-boundary value problems for linear parabolic equations), 35K20, 80A19. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The radiative heat IBVP solves the linear heat equation ∂<sub>t</sub> u − Δu = 0 in Ω × (0, T) subject to the nonlinear Stefan–Boltzmann boundary law ∂<sub>n</sub> u + σ(\|u\|³u − u₀⁴) = 0 on ∂Ω.

**Problem.** Because s ↦ σ\|s\|³s is maximal monotone, the linear heat equation with quartic boundary radiation admits a unique global nonnegative solution that decays smoothly to the ambient temperature u₀.

**How the definition helps.** Writing the nonlinear boundary flux as the subdifferential of the convex boundary potential (σ/5)∫<sub>∂Ω</sub>\|u\|⁵ lets Brézis's maximal-monotone evolution theorem yield existence, uniqueness, and L¹ contraction at once. The hard work shifts to verifying boundary trace regularity and maximum principles.

**Wikipedia:** [Stefan–Boltzmann law](https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law). It says: “The Stefan–Boltzmann law, also known as Stefan's law, describes the intensity of the thermal radiation emitted by matter in terms of that matter's temperature.”

**Sources:**

- Barbu, Nonlinear Differential Equations of Monotone Types in Banach Spaces (2010)
- Delfour, Payre &amp; Zolésio, Optimal design of a minimum weight thermal diffuser with constraint on the output thermal power flux, Appl. Math. Optim. (1983)

### Kružkov entropy inequalities pick the unique physical shock solution

**Remember:** Demanding ∂ₜ\|u − k\| + div(sgn(u − k)(f(u) − f(k))) ≤ 0 for all k ∈ ℝ yields L¹ contraction and uniqueness.

*Rules out counterexamples.* Rank \#4391. MSC 35L67 (Shocks and singularities for hyperbolic equations), 35L65, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Kružkov entropy solution of a scalar conservation law with flux f is a bounded weak solution whose distance \|u − k\| to every constant state k can only be dissipated. That is, it attains its initial data locally in L¹, and ∂ₜ\|u−k\| + div(sgn(u−k)(f(u)−f(k))) ≤ 0 in distributions for every real k.

**Problem.** For a smooth scalar flux in any dimension, every bounded measurable initial state on ℝᵈ has exactly one Kružkov entropy solution. For Burgers’ equation with rising step data, both a rarefaction fan and a moving jump satisfy the weak equation.

**How the definition helps.** For Burgers’ rising step, any k strictly between the two states detects a violation at the moving jump, while the rarefaction fan satisfies every entropy inequality. Kružkov’s existence and contraction theorem gives the general result.

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “a requirement for a unique single-valued solution is that the solution should satisfy the admissibility condition or entropy condition.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Communications on Pure and Applied Mathematics 10 (1957) 537–566](https://doi.org/10.1002/cpa.3160100406)
- [S. N. Kružkov, First order quasilinear equations in several independent variables, Mathematics of the USSR-Sbornik 10 (1970) 217–243](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### Symmetric hyperbolic systems turn wave PDEs into immediate L² energy estimates

**Remember:** Symmetric matrices Aʲ with A⁰ ≥ cI let integration by parts remove derivatives and give Grönwall L² bounds.

*True by definition. Confidence: medium.* Rank \#3095. MSC 35L45 (Initial value problems for first-order hyperbolic systems), 35L15, 35B45. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Consider a first-order system A⁰∂ₜU + Σ Aʲ∂ⱼU + BU = F for a vector function U. It is symmetric hyperbolic when every Aʲ is symmetric and A⁰ ≥ cI for some c &gt; 0. The wave equation ∂ₜ²u = Σ ∂ᵢ(aⁱʲ∂ⱼu), with (aⁱʲ) symmetric and (aⁱʲ) ≥ cI, becomes such a system for U = (u, ∂ₜu, ∇u).

**Problem.** Take a symmetric hyperbolic system with smooth coefficients that have bounded derivatives. Every smooth solution that vanishes for large \|x\| satisfies ‖U(t)‖ ≤ C exp(Ct)(‖U(0)‖ + ∫₀ᵗ ‖F(s)‖ ds), with L² norms.

**How the definition helps.** Symmetry lets one integration by parts turn 2⟨Aʲ∂ⱼU, U⟩ into −⟨(∂ⱼAʲ)U, U⟩, which has no derivatives of U. So the time derivative of ⟨A⁰U, U⟩ is at most C⟨A⁰U, U⟩ plus a source term, and Grönwall's inequality finishes. For a general hyperbolic system one must first build a symmetrizer, a matrix that makes it symmetric; here the definition supplies it.

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “If the matrix A is symmetrizable, it follows that it is diagonalizable and the eigenvalues are real. In this case the system (∗) is called symmetric hyperbolic.”

**Sources:**

- [K. O. Friedrichs, Symmetric hyperbolic linear differential equations, Comm. Pure Appl. Math. 7 (1954) 345–392](https://doi.org/10.1002/cpa.3160070206)

### Weak conservation laws fix every shock's exact Rankine–Hugoniot speed

**Remember:** Integrating uₜ + f(u)ₓ = 0 against smooth tests forces any jump discontinuity to move at speed \[f(u)\]/\[u\].

*True by definition.* Rank \#2350. MSC 35L67 (Shocks and singularities for hyperbolic equations), 76L05. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A locally bounded u solves uₜ + f(u)ₓ = 0 weakly if ∫∫(uφₜ + f(u)φₓ) dx dt = 0 for every smooth compactly supported test φ. Smooth pieces satisfy the equation classically, so any mismatch can only sit on a jump.

**Problem.** Suppose a bounded weak solution of a one-dimensional conservation law jumps across a smooth moving interface and is smooth up to each side. The interface speed times the state jump equals the flux jump.

**How the definition helps.** Integrating by parts on each side of the interface leaves only one boundary term against φ: the flux jump minus the speed times the state jump. It vanishes for every φ, so that coefficient is zero, with jumps taken as right value minus left value.

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707v1). It says: “Then the left and right states u⁻, u⁺ and the speed λ satisfy the Rankine-Hugoniot equations”

**Sources:**

- [Alberto Bressan, One Dimensional Hyperbolic Conservation Laws: Past and Future.](https://arxiv.org/abs/2310.16707v1)

### A strictly convex entropy symmetrizes conservation laws for local existence

**Remember:** A strictly convex entropy η gives positive-definite Hessian D<sup>2η</sup> that symmetrizes Df<sup>j</sup> for local H<sup>s</sup> existence.

*True by definition.* Rank \#3365. MSC 35L65 (Hyperbolic conservation laws), 35L45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A strictly convex entropy for uₜ + Σ ∂ⱼfʲ(u) = 0 is a function η with positive definite Hessian D²η and fluxes qʲ with ∇qʲ = ∇η Dfʲ.

**Problem.** A system of conservation laws with a strictly convex entropy is symmetric hyperbolic, which means that one positive definite matrix makes all its coefficient matrices symmetric. So data in the Sobolev space Hˢ with s &gt; d/2 + 1 give a unique smooth solution for a short time.

**How the definition helps.** Multiplying the system by D²η gives D²η uₜ + Σ (D²η Dfʲ) ∂ⱼu = 0, and the entropy rule makes every matrix D²η Dfʲ symmetric. The symmetry holds because the Hessian of qʲ is symmetric and equals D²η Dfʲ plus a combination of the symmetric Hessians of the flux components. The work then goes into the energy method and Kato's local existence theorem for symmetric hyperbolic systems. Without an entropy, one must find such a symmetrizing matrix by hand.

**Paper or page:** [Entropy stable finite difference schemes for Chew, Goldberger &amp; Low anisotropic plasma flow equations](https://arxiv.org/abs/2406.04783). It says: “A necessary and sufficient condition for the system to have a strictly convex entropy ℰ(U) is that there exists a change of dependent variables U = U(V) that symmetrizes system”

**Sources:**

- [K. O. Friedrichs and P. D. Lax, Systems of conservation equations with a convex extension, PNAS 68 (1971)](https://doi.org/10.1073/pnas.68.8.1686)
- [M. S. Mock, Systems of conservation laws of mixed type, J. Differential Equations 37 (1980)](https://doi.org/10.1016/0022-0396(80)90089-3)

### Relative entropy proves weak–strong uniqueness for conservation laws

**Remember:** The gap η(u\|v) = η(u) − η(v) − ∇η(v)(u−v) acts like \|u−v\|<sup>2</sup> and dies via Grönwall against smooth v.

*Makes the theorem clean to state or prove.* Rank \#3366. MSC 35L65 (Hyperbolic conservation laws), 35B35. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a strictly convex entropy η, the relative entropy is η(u\|v) = η(u) − η(v) − ∇η(v)(u − v), the gap between η and its tangent plane at v. It is comparable to \|u − v\|² on bounded sets, so it works as a squared distance.

**Problem.** Suppose a system of conservation laws has a strictly convex entropy. If a Lipschitz solution and a bounded entropy weak solution have the same initial data, they agree for as long as the Lipschitz solution exists.

**How the definition helps.** Removing the tangent plane removes every term linear in u − v, so the error terms are quadratic and bounded by C·η(u\|v). Here C depends on the Lipschitz norm of the smooth solution, and Gronwall's inequality bounds ∫η(u\|v) at time t by exp(Ct) times its initial value, which is zero. This is the weak–strong uniqueness theorem of Dafermos and DiPerna.

**Paper or page:** [Criteria on contractions for entropic discontinuities of systems of conservation laws](https://arxiv.org/abs/1505.02245). It says: “For any bounded set B⊂𝒰 and compact set Ω⊂𝒱, there exists C₁, C₂&gt;0 depending on B and Ω such that for any u∈B with v∈Ω, C₁\|u−v\|² ≤ η(u\|v) ≤ C₂\|u−v\|².”

**Sources:**

- [C. M. Dafermos, The second law of thermodynamics and stability, Arch. Ration. Mech. Anal. 70 (1979)](https://doi.org/10.1007/BF00250353)
- [R. J. DiPerna, Uniqueness of solutions to hyperbolic conservation laws, Indiana Univ. Math. J. 28 (1979)](https://doi.org/10.1512/iumj.1979.28.28011)

### Lorentzian principal symbols define curved wave equations with causal cones

**Remember:** A metric of signature (−,+,…,+) fixes light cones everywhere, making the covariant d'Alembertian □<sub>g</sub> hyperbolic.

*Makes the theorem clean to state or prove.* Rank \#3367. MSC 35L10 (Second-order hyperbolic equations), 58J45. arXiv math.AP, gr-qc. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A second-order linear PDE g<sup>μν</sup>(x) ∂\_μ ∂\_ν u + lower terms = 0 is normally hyperbolic when its principal symbol comes from a Lorentzian metric g of signature (−, +, …, +). The null vectors g(v, v) = 0 form a double light cone at every spacetime point.

**Problem.** On any globally hyperbolic Lorentzian manifold, the covariant wave operator □<sub>g</sub> admits unique retarded and advanced fundamental solutions supported inside the future and past causal cones.

**How the definition helps.** Encoding the principal coefficients as a Lorentzian metric makes the stress-energy tensor divergence identity covariant, producing local energy estimates on every spacelike slice. Global existence still requires ruling out closed timelike curves and naked singularities via global hyperbolicity.

**Wikipedia:** [Pseudo-Riemannian manifold](https://en.wikipedia.org/wiki/Pseudo-Riemannian_manifold). It says: “In mathematical physics, a pseudo-Riemannian manifold, also called a semi-Riemannian manifold, is a differentiable manifold with a metric tensor that is everywhere nondegenerate.”

**Sources:**

- Bär, Ginoux &amp; Pfäffle, Wave Equations on Lorentzian Manifolds and Quantization (2007)

### Convex entropy pairs make vanishing viscosity limits admissible

**Remember:** Testing against convex η(u) turns viscous dissipation −ε η''(u) u<sub>x</sub><sup>2</sup> ≤ 0 into every distributional entropy bound.

*True by definition.* Rank \#7059. MSC 35L65 (Hyperbolic conservation laws), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A bounded function u is an entropy solution of uₜ + f(u)ₓ = 0 if η(u)ₜ + q(u)ₓ ≤ 0 in the sense of distributions for every entropy pair. An entropy pair is a convex η with flux q′ = η′f′, and convexity means η″ ≥ 0.

**Problem.** Let uᵋ solve the viscous equation uₜ + f(u)ₓ = εuₓₓ, stay uniformly bounded, and converge almost everywhere to u as ε → 0. Then u is an entropy solution.

**How the definition helps.** The definition asks for the very inequality that viscosity produces, since η(uᵋ)ₜ + q(uᵋ)ₓ = εη(uᵋ)ₓₓ − εη″(uᵋ)(uᵋₓ)², and convexity makes the last term nonpositive. Against a nonnegative test function, εη(uᵋ)ₓₓ tends to zero, so the inequality survives the limit with no knowledge of where u jumps. The work moves into the compactness that makes uᵋ converge, which Kružkov proves with L¹ estimates.

**Wikipedia:** [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “In the case of hyperbolic systems, the notion of weak solution based on distributions does not guarantee uniqueness, and it is necessary to supplement it with entropy conditions or some other selection criterion.”

**Sources:**

- [S. N. Kružkov, First order quasilinear equations in several independent variables, Math. USSR-Sbornik 10 (1970)](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### Wave curves reduce Lax's Riemann problem to the inverse function theorem

**Remember:** Concatenating n smooth k-wave curves along an eigenbasis solves nearby Riemann problems by local invertibility.

*Makes the theorem clean to state or prove.* Rank \#4392. MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A system uₜ + f(u)ₓ = 0 is strictly hyperbolic if Df has n distinct real eigenvalues λₖ, with eigenvectors rₖ. The k-th field is genuinely nonlinear if ∇λₖ · rₖ ≠ 0 everywhere, and linearly degenerate if ∇λₖ · rₖ = 0 everywhere. The k-wave curve through a state uₗ is the set of states joined to uₗ by one admissible k-wave: a shock, a rarefaction or a contact discontinuity.

**Problem.** Take a strictly hyperbolic system whose fields are each genuinely nonlinear or linearly degenerate. Every Riemann problem with nearby states uₗ and uᵣ then has a unique solution of n small admissible waves, each a shock, a rarefaction or a contact discontinuity.

**How the definition helps.** Following the n wave curves in turn maps n wave strengths to the final state uᵣ. Each wave curve is twice differentiable with tangent rₖ, so the Jacobian of this map at zero has the eigenvectors r₁, …, rₙ as columns. Strict hyperbolicity makes these columns independent, so the inverse function theorem gives the unique strengths. The work goes into Lax's proof that shock curves and rarefaction curves fit together with matching first and second derivatives.

**Paper or page:** [Weak\* Solutions III: A Convergent Front Tracking Scheme](https://arxiv.org/abs/2411.09086). It says: “A sufficient condition for existence of a unique solution to the gRP is that the set of non-zero {r̄ₖ} be independent for all such states {uₖ}.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### The Lax–Oleinik formula solves convex scalar conservation laws explicitly

**Remember:** Minimizing U<sub>0</sub>(y) + t f<sup>\*</sup>((x−y)/t) yields explicit entropy solutions whose monotone minimizer gives Oleinik.

*Makes the theorem clean to state or prove.* Rank \#4393. MSC 35L65 (Hyperbolic conservation laws), 35F21. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a uniformly convex flux f with Legendre transform f\*, let y(x, t) minimise U₀(y) + t f\*((x − y)/t), where U₀ is a primitive of the initial data. The Lax–Oleinik solution is u(x, t) = (f\*)′((x − y(x, t))/t).

**Problem.** The Lax–Oleinik formula gives the unique entropy solution for bounded initial data. Because the minimiser y(x, t) is nondecreasing in x, the solution satisfies Oleinik's one-sided bound u(x + z, t) − u(x, t) ≤ Cz/t for z &gt; 0.

**How the definition helps.** The function (f\*)′ is increasing with Lipschitz constant C, and y(x, t) is nondecreasing in x, so u(x + z, t) − u(x, t) ≤ Cz/t, which is Oleinik's bound. The minimiser is monotone because two optimal backward lines from different points cannot cross. The work moves into proving that the formula gives the entropy solution. That proof uses the Hopf–Lax formula for a primitive of u, which solves a Hamilton–Jacobi equation.

**Paper or page:** [A Note on L¹−contractive property of the solutions of the scalar conservation laws through the method by Lax-Oleĭnik](https://arxiv.org/abs/2306.17064). It says: “The function u := ∂V/∂x is a weak solution to the PDE (SC1) and for t &gt; 0, the function y(x,t) = y₊(x,t), defined in (eq1011) satisfy, The mapping x ↦ y(x,t) is a non-decreasing function.”

**Sources:**

- [E. Hopf, The partial differential equation uₜ + uuₓ = μuₓₓ, Comm. Pure Appl. Math. 3 (1950)](https://doi.org/10.1002/cpa.3160030302)
- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### Strong hyperbolicity diagonalizes systems for uniform L<sup>2</sup> stability

**Remember:** Requiring a real eigenbasis for A in ∂<sub>t</sub> u + A∂<sub>x</sub> u = 0 splits the system into scalar waves with bounded L<sup>2</sup> norm.

*Rules out counterexamples.* Rank \#8013. MSC 35L40 (First-order hyperbolic systems). arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The system ∂ₜu + A∂ₓu = 0, with a constant real matrix A, is strongly hyperbolic when A has a real eigenbasis, not just real eigenvalues. In that basis the system splits into scalar equations, each translating its data at a real speed.

**Problem.** On the real line, consider ∂ₜu + A∂ₓu = 0 with square-integrable initial data. Strong hyperbolicity bounds the solution norm by a fixed multiple of the initial norm at every time.

**How the definition helps.** Translation keeps the square-integral norm of each mode, and changing back to the original basis costs a fixed factor. For the Jordan block with zero diagonal and upper-right entry 1, the first component picks up −t times the derivative of the second initial component, which square-integrable data do not bound.

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “has only real eigenvalues and is diagonalizable.”

**Sources:** none listed.

### A Cauchy hypersurface makes the curved-spacetime wave IVP globally well-posed

**Remember:** Requiring every causal curve to hit Σ once splits spacetime into ℝ × Σ for global curved-wave existence.

*Rules out counterexamples.* Rank \#6090. MSC 35L15 (Initial value problems for second-order hyperbolic equations), 58J45, 83C05. arXiv math.AP, gr-qc. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Cauchy hypersurface Σ in a Lorentzian manifold M is an achronal hypersurface intersected exactly once by every inextendible causal curve. A spacetime admitting a Cauchy hypersurface is called globally hyperbolic.

**Problem.** On any globally hyperbolic spacetime, the linear wave equation □<sub>g</sub> u = f with smooth initial data on Σ has a unique global smooth solution whose support lies in the causal future and past of the data.

**How the definition helps.** Global hyperbolicity excludes causal loops and naked singularities and guarantees a smooth global time foliation M ≅ ℝ × Σ, letting local energy estimates march across all slices without obstruction. Proving the smooth splitting theorem itself is deep Lorentzian geometry (Bernal–Sánchez).

**Wikipedia:** [Cauchy surface](https://en.wikipedia.org/wiki/Cauchy_surface). It says: “In the mathematics of general relativity, Cauchy surfaces provide boundary conditions for the causal structure in which the Einstein equations can be solved (using, for example, the ADM formalism).”

**Sources:**

- Leray, Hyperbolic Differential Equations (1953)
- Bär, Ginoux &amp; Pfäffle, Wave Equations on Lorentzian Manifolds (2007)

### Hermitian Dirac matrices turn spinor evolution into a symmetric hyperbolic system

**Remember:** Hermitian Clifford matrices α<sup>j</sup> with (α<sup>j</sup>)<sup>2</sup> = I make the Dirac PDE symmetric hyperbolic with causal speed c.

*True by definition.* Rank \#2581. MSC 35L40 (First-order hyperbolic systems), 35Q40. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The free Dirac equation i ∂<sub>t</sub> ψ = −i c ∑<sub>j</sub> α<sup>j</sup> ∂<sub>j</sub> ψ + m c<sup>2</sup> β ψ uses 4×4 Hermitian matrices α<sup>j</sup>, β obeying the Clifford anticommutation relations {α<sup>j</sup>, α<sup>k}</sup> = 2 δ<sup>jk</sup> I and {α<sup>j</sup>, β} = 0. Squaring the operator recovers the Klein–Gordon operator on every component.

**Problem.** The free Dirac equation is a first-order symmetric hyperbolic system whose L<sup>2</sup> probability norm ∫ \|ψ(t, x)\|<sup>2</sup> dx is conserved and whose solutions propagate strictly inside the light cone \|x\| ≤ ct.

**How the definition helps.** Hermiticity of α<sup>j</sup> makes ∑<sub>j</sub> ∂<sub>j</sub> (ψ<sup>\*</sup> α<sup>j</sup> ψ) a pure divergence whose integral vanishes, giving instant L<sup>2</sup> conservation, while the Clifford algebra forces every characteristic speed to equal ±c. Nonlinear Dirac interactions still require null-structure cancellation to avoid finite-time blowup.

**Wikipedia:** [Dirac equation](https://en.wikipedia.org/wiki/Dirac_equation). It says: “In particle physics, the Dirac equation is a relativistic wave equation derived by British physicist Paul Dirac in 1928.”

**Sources:**

- Thaller, The Dirac Equation (1992)

### Maximal dissipative boundary spaces make symmetric hyperbolic IBVPs well-posed

**Remember:** A maximal boundary subspace M with ⟨u, A\_ν u⟩ ≥ 0 matches incoming waves for L<sup>2</sup> well-posed hyperbolic IBVPs.

*Rules out counterexamples. Confidence: medium.* Rank \#5193. MSC 35L50 (Initial-boundary value problems for first-order hyperbolic systems), 35F45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a symmetric hyperbolic system ∂<sub>t</sub> u + ∑<sub>j</sub> A<sup>j</sup> ∂<sub>j</sub> u + Bu = f on Ω with boundary matrix A\_ν = ∑<sub>j</sub> ν<sub>j</sub> A<sup>j</sup>, a boundary subspace M(x) is maximal nonnegative (dissipative) if ⟨v, A\_ν v⟩ ≥ 0 for all v ∈ M(x) and M(x) cannot be strictly enlarged with this property.

**Problem.** Assuming a noncharacteristic boundary, the symmetric hyperbolic initial-boundary value problem with u(t, x) ∈ M(x) on ∂Ω has a unique L<sup>2</sup> solution if M(x) is maximal nonnegative.

**How the definition helps.** Nonnegativity makes the boundary energy flux ∫<sub>∂Ω</sub> ⟨u, A\_ν u⟩ ≥ 0 yield an instant a priori estimate, while maximality guarantees the adjoint problem has the exact same number of boundary conditions so weak solutions exist. Characteristic boundaries where rank A\_ν drops require anisotropic conormal Sobolev spaces.

**Wikipedia:** [Kurt Otto Friedrichs](https://en.wikipedia.org/wiki/Kurt_Otto_Friedrichs). It says: “Kurt Otto Friedrichs (September 28, 1901 – December 31, 1982) was a German-American mathematician. He was the co-founder of the Courant Institute at New York University, and a recipient of the National Medal of Science.”

**Sources:**

- Friedrichs, Symmetric Positive Linear Differential Equations (1958)
- Lax &amp; Phillips, Local Boundary Conditions for Dissipative Symmetric Linear Differential Operators (1960)

### Conservation form makes convergent finite-volume limits weak solutions

**Remember:** Telescoping flux updates U<sub>j</sub><sup>n+1</sup> = U<sub>j</sub><sup>n</sup> − (Δt/Δx)(F<sub>j+1/2</sub> − F<sub>j−1/2</sub>) force limits to obey Rankine–Hugoniot.

*Rules out counterexamples.* Rank \#7060. MSC 35L65 (Hyperbolic conservation laws), 65M08. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A numerical scheme for ∂<sub>t</sub> u + ∂<sub>x</sub> f(u) = 0 is in conservation form if cell updates take the telescoping flux difference U<sub>j</sub><sup>n+1</sup> = U<sub>j</sub><sup>n</sup> − (Δt/Δx)(F<sub>j+1/2</sub> − F<sub>j−1/2</sub>) with a consistent Lipschitz numerical flux F(u, …, u) = f(u).

**Problem.** The Lax–Wendroff theorem proves that if a consistent conservative scheme converges boundedly almost everywhere as the mesh is refined, its limit is automatically a weak solution with the exact shock speeds.

**How the definition helps.** Discrete summation by parts transfers every flux difference onto a smooth test function φ, telescoping all interior fluxes and converging directly to the distributional weak identity. Non-conservative schemes can converge to wrong shock speeds, while ruling out non-physical rarefaction shocks still requires a discrete entropy inequality.

**Wikipedia:** [Lax–Wendroff theorem](https://en.wikipedia.org/wiki/Lax%E2%80%93Wendroff_theorem). It says: “In computational mathematics, the Lax–Wendroff theorem, named after Peter Lax and Burton Wendroff, states that if a conservative numerical scheme for a hyperbolic system of conservation laws converges, then it converges towards a weak solution.”

**Sources:**

- Lax &amp; Wendroff, Systems of Conservation Laws (1960)

### The Kreiss matrix theorem turns strong hyperbolicity into a symmetrizer

**Remember:** Uniform resolvent bounds (Kreiss constant) yield a positive Hermitian symmetrizer H(ξ) for L<sup>2</sup> energy stability.

*True by definition.* Rank \#6091. MSC 35L45 (Initial value problems for first-order hyperbolic systems), 15A16. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a family of matrices M(ξ), the Kreiss resolvent condition bounds ‖(zI − M(ξ))<sup>−1</sup>‖ ≤ K / (\|z\| − 1) outside the unit disk (or in a half-plane for generators). The Kreiss matrix theorem equates uniform power-boundedness to the existence of uniformly equivalent Hermitian symmetrizers H(ξ) with H(ξ) M(ξ) + M(ξ)<sup>\*</sup> H(ξ) ≤ 0.

**Problem.** A first-order constant-coefficient system ∂<sub>t</sub> u + ∑<sub>j</sub> A<sub>j</sub> ∂<sub>j</sub> u = 0 is strongly hyperbolic (L<sup>2</sup> well-posed) if and only if its symbol admits a uniformly bounded positive-definite Hermitian symmetrizer H(ξ).

**How the definition helps.** Replacing the raw L<sup>2</sup> norm by ⟨H(ξ) û, û⟩ turns a non-symmetric system into a symmetric one whose energy derivative is nonpositive in one line. Extending the symmetrizer smoothly to variable coefficients requires pseudodifferential calculus and the sharp Gårding inequality.

**Wikipedia:** [Kreiss matrix theorem](https://en.wikipedia.org/wiki/Kreiss_matrix_theorem). It says: “In matrix analysis, Kreiss matrix theorem relates the so-called Kreiss constant of a matrix with the power iterates of this matrix. It was originally introduced by Heinz-Otto Kreiss to analyze the stability of finite difference methods for partial difference equations.”

**Sources:**

- Kreiss, Über die Stabilitätsdefinition für Differenzengleichungen (1962)
- Gustafsson, Kreiss &amp; Oliger, Time-Dependent Problems and Difference Methods (2013)

### Scaling symmetry identifies the critical Sobolev regularity of nonlinear waves

**Remember:** Rescaling u\_λ = λ<sup>2/(p−1)</sup> u(λt, λx) fixes critical Sobolev regularity s<sub>c</sub> = n/2 − 2/(p−1) for nonlinear waves.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8527. MSC 35L70 (Second-order nonlinear hyperbolic equations), 35B33. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For the power-type nonlinear wave equation □u = ±\|u\|<sup>p−1</sup> u on ℝ<sup>1+n</sup>, the scaling map u\_λ(t, x) = λ<sup>2/(p−1)</sup> u(λt, λx) preserves the set of solutions. The critical Sobolev exponent s<sub>c</sub> = n/2 − 2/(p−1) is the unique regularity index whose homogeneous Ḣ<sup>s</sup> norm is scale-invariant.

**Problem.** Well-posedness of the nonlinear wave Cauchy problem in Ḣ<sup>s</sup> holds locally above s<sub>c</sub> and typically fails below s<sub>c</sub>, while the energy-critical exponent p = (n+2)/(n−2) corresponds precisely to s<sub>c</sub> = 1.

**How the definition helps.** Checking invariance of ‖u\_λ(0)‖<sub>Ḣ<sup>s</sup></sub> fixes s<sub>c</sub> by a one-line dimension count, revealing whether conserved H<sup>1</sup> energy beats the nonlinearity (subcritical, s<sub>c</sub> &lt; 1), ties it (critical, s<sub>c</sub> = 1), or loses (supercritical, s<sub>c</sub> &gt; 1). Actually proving global existence at the critical exponent s<sub>c</sub> = 1 requires Strichartz estimates and non-concentration (Grillakis, Shatah–Struwe).

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “In mathematics, a Sobolev space is a vector space of functions equipped with a norm that is a combination of Lp-norms of the function together with its derivatives up to a given order.”

**Sources:**

- Tao, Nonlinear Dispersive Equations (2006)

### Defocusing positive energy prevents blowup in subcritical semilinear waves

**Remember:** A defocusing sign +\|u\|<sup>p−1</sup>u adds positive ∫\|u\|<sup>p+1</sup>/(p+1) to energy, keeping H<sup>1</sup> norms bounded for all time.

*True by definition. Confidence: medium.* Rank \#582. MSC 35L71 (Second-order semilinear hyperbolic equations), 35B44. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A semilinear wave equation □u + \|u\|<sup>p−1</sup> u = 0 is called defocusing because its conserved energy E(u) = ∫ ((1/2)\|∂<sub>t</sub> u\|<sup>2</sup> + (1/2)\|∇u\|<sup>2</sup> + (1/(p+1))\|u\|<sup>p+1</sup>) dx is a sum of strictly nonnegative terms.

**Problem.** For energy-subcritical exponents (1 &lt; p &lt; (n+2)/(n−2) in dimension n ≥ 3), every finite-energy solution of the defocusing semilinear wave equation exists globally in time, whereas the focusing sign −\|u\|<sup>p−1</sup>u can blow up in finite time.

**How the definition helps.** Positivity of every energy summand gives an instant uniform a priori bound on ‖(u(t), ∂<sub>t</sub> u(t))‖<sub>H<sup>1</sup> × L<sup>2</sup></sub>, so local existence with lifespan controlled by energy iterates forever. At the critical exponent p = (n+2)/(n−2), energy alone no longer fixes the lifespan and Morawetz non-concentration estimates are required.

**Wikipedia:** [Wave equation](https://en.wikipedia.org/wiki/Wave_equation). It says: “The wave equation is a second-order linear partial differential equation for the description of waves or standing wave fields such as mechanical waves (e.g. water waves, sound waves and seismic waves) or electromagnetic waves (including light waves).”

**Sources:**

- Shatah &amp; Struwe, Geometric Wave Equations (1998)

### A form-defined Dirichlet Laplacian solves waves on every open set

**Remember:** Defining −Δ via the closed form ∫\|∇u\|<sup>2</sup> on H<sup>1</sup><sub>0</sub>(Ω) gives unitary wave evolution without smooth boundaries.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8528. MSC 35L05 (Wave equation), 35L20, 47D09. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On an open set Ω ⊆ ℝⁿ, the Dirichlet Laplacian A is the self-adjoint operator given by the quadratic form ∫\|∇u\|² on H¹₀(Ω). Here H¹₀(Ω) is the closure of the smooth compactly supported functions in the Sobolev norm. The definition needs no smooth boundary, and A ≥ 0.

**Problem.** For f in H¹₀(Ω) and g in L²(Ω), u(t) = cos(t√A)f + (sin(t√A)/√A)g is the unique finite-energy solution of ∂ₜ²u + Au = 0. Its energy ‖∇u(t)‖² + ‖∂ₜu(t)‖² is constant in time.

**How the definition helps.** Self-adjointness lets the spectral theorem apply the bounded functions cos(t√λ) and sin(t√λ)/√λ to A, so the solution formula needs no boundary regularity. Energy conservation is cos² + sin² = 1 in this functional calculus. The work moves into the theorem that a closed nonnegative form defines a self-adjoint operator, which replaces Green's formula on a smooth boundary.

**Wikipedia:** [Stone's theorem on one-parameter unitary groups](https://en.wikipedia.org/wiki/Stone%27s_theorem_on_one-parameter_unitary_groups). It says: “In both parts of the theorem, the expression eⁱᵗᴬ is defined by means of the functional calculus, which uses the spectral theorem for unbounded self-adjoint operators.”

**Sources:** none listed.

### Spherical means obey the singular Euler–Poisson–Darboux wave equation identically

**Remember:** Spherical averages M<sub>r</sub>(x, t) satisfy ∂<sub>t</sub><sup>2</sup> M + ((n−1)/t)∂<sub>t</sub> M = Δ<sub>x</sub> M, collapsing nD waves into a 1D singular PDE.

*True by definition.* Rank \#8529. MSC 35L81 (Singular hyperbolic equations), 35L05, 35Q05. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Euler–Poisson–Darboux equation is ∂<sub>t</sub><sup>2</sup> u + (k/t) ∂t u = Δu (or in characteristic variables u{xy} + (N/(x+y))(u<sub>x</sub> + u<sub>y</sub>) = 0), featuring a regular singular damping coefficient at t = 0. For k = n − 1, it is satisfied identically by the spherical mean of any solution of the n-dimensional wave equation.

**Problem.** By Darboux's identity, solving the singular Cauchy problem for the Euler–Poisson–Darboux equation with parameter k = n − 1 yields explicit representation formulas for the wave equation in every space dimension n.

**How the definition helps.** Averaging over spheres of radius r commutes with the Laplacian and turns Δ<sub>x</sub> into the radial Laplacian ∂<sub>r</sub><sup>2</sup> + ((n−1)/r)∂<sub>r</sub>, so Asgeirsson's mean-value theorem and parameter-stepping shift k by 2 until it hits the trivial 1D case k = 0. Non-integer parameters k &lt; 0 introduce anomalous branching at the singular line t = 0.

**Wikipedia:** [Euler–Poisson–Darboux equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Poisson%E2%80%93Darboux_equation). It says: “The EPD equation is the simplest linear hyperbolic equation in two independent variables whose coefficients exhibit singularities, therefore it has an interest as a paradigm to relativity theory.”

**Sources:**

- Weinstein, On the Wave Equation and the Equation of Euler–Poisson (1954)

### Genuine nonlinearity forces smooth 2×2 hyperbolic waves to break

**Remember:** Requiring ∇λ<sub>k</sub> · r<sub>k</sub> ≠ 0 makes wave speed vary with amplitude, forcing Riccati gradient blowup in finite time.

*Rules out counterexamples. Confidence: medium.* Rank \#9501. MSC 35L67 (Shocks and singularities for hyperbolic equations), 35B44, 35L65. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A characteristic field is genuinely nonlinear if ∇λₖ · rₖ ≠ 0 everywhere, so the characteristic speed λₖ changes strictly along the eigenvector rₖ. Then the speed of a wave depends on its size, so one part of a wave can catch up with another.

**Problem.** Take a strictly hyperbolic, genuinely nonlinear 2×2 system and C¹ initial data that differ from a constant state only on a bounded set, by a small nonzero amount. The C¹ solution then breaks down in finite time, while for a linear system it never does.

**How the definition helps.** Along a k-characteristic, a weighted derivative of the k-th Riemann invariant solves a Riccati equation q′ = −c q², and c ≠ 0 exactly because the field is genuinely nonlinear. Compact support forces one Riemann invariant to have a derivative of the bad sign somewhere, and the Riccati equation then blows up in finite time. If ∇λ · r = 0 then c = 0, and the derivative stays bounded, which is the case excluded by the definition.

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “If the characteristics do intersect, then a classical solution to the PDE does not exist and leads to the formation of a shock wave.”

**Sources:**

- [P. D. Lax, Development of singularities of solutions of nonlinear hyperbolic partial differential equations, J. Math. Phys. 5 (1964)](https://doi.org/10.1063/1.1704154)
- [F. John, Formation of singularities in one-dimensional nonlinear wave propagation, Comm. Pure Appl. Math. 27 (1974)](https://doi.org/10.1002/cpa.3160270307)

### Legendre–Hadamard ellipticity makes anisotropic elastodynamic IVPs well-posed

**Remember:** Requiring C<sub>ijkl</sub> a<sub>i</sub> ξ<sub>j</sub> a<sub>k</sub> ξ<sub>l</sub> ≥ c \|a\|<sup>2</sup> \|ξ\|<sup>2</sup> keeps elastic speeds real for Gårding L<sup>2</sup> well-posedness.

*Rules out counterexamples.* Rank \#9502. MSC 35L52 (Initial value problems for second-order hyperbolic systems), 74H20, 49J45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a second-order hyperbolic system ρ ∂<sub>t</sub><sup>2</sup> u<sub>i</sub> = ∂j (C{ijkl} ∂<sub>l</sub> u<sub>k</sub>), the Legendre–Hadamard (rank-one convexity) condition requires the acoustic tensor A<sub>ik</sub>(ξ) = C<sub>ijkl</sub> ξ<sub>j</sub> ξ<sub>l</sub> to be uniformly positive definite for all unit ξ. It is strictly weaker than pointwise positivity on all matrices yet exact for plane waves.

**Problem.** The Cauchy problem for linear anisotropic elastodynamics is well-posed in H<sup>1</sup> × L<sup>2</sup> if and only if the elasticity tensor satisfies the Legendre–Hadamard condition.

**How the definition helps.** Positive definiteness of A(ξ) makes every squared plane-wave speed positive and yields Gårding's inequality via Fourier transform, giving an equivalent conserved energy norm for the IVP. In nonlinear elasticity, rank-one convexity is necessary but not sufficient for weak lower semicontinuity (Morrey quasiconvexity).

**Wikipedia:** [Quasiconvexity (calculus of variations)](https://en.wikipedia.org/wiki/Quasiconvexity_%28calculus_of_variations%29). It says: “In the calculus of variations, a subfield of mathematics, quasiconvexity is a generalisation of the notion of convexity. It is used to characterise the integrand of a functional and related to the existence of minimisers.”

**Sources:**

- Marsden &amp; Hughes, Mathematical Foundations of Elasticity (1983)

### Oleinik's one-sided bound puts convex-flux entropy solutions into BV

**Remember:** Bounding upward slopes u(x+z,t) − u(x,t) ≤ Cz/t immediately gives locally finite variation from L<sup>∞</sup> data alone.

*Rules out counterexamples.* Rank \#8014. MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A solution of uₜ + f(u)ₓ = 0 satisfies Oleinik's condition if u(x+z, t) − u(x, t) ≤ Cz/t for all z &gt; 0 and t &gt; 0. So x ↦ u(x, t) − Cx/t is nonincreasing, and the solution can jump only downward.

**Problem.** For a uniformly convex flux, with f″ ≥ θ &gt; 0, and bounded initial data, the entropy solution satisfies Oleinik's condition. So at every positive time it has locally bounded total variation, even when the data have infinite total variation.

**How the definition helps.** On an interval of length ℓ, a nonincreasing function plus Cx/t has total variation at most 2Cℓ/t + 2‖u‖∞, so local bounded variation is immediate. Convexity is needed, since for a linear flux f(u) = au the solution u₀(x − at) keeps any rough data. The work moves into proving the bound, which comes from the Lax–Oleinik formula or from comparison with rarefaction waves.

**Paper or page:** [A Note on L¹−contractive property of the solutions of the scalar conservation laws through the method by Lax-Oleĭnik](https://arxiv.org/abs/2306.17064). It says: “Furthermore, the function u satify the Oleĭnik-one-sided inequlaity mentioned in (OOS) i.e. u(x+z,t) − u(x,t) ≤ C(1+t⁻¹)z”

**Sources:**

- [O. A. Oleĭnik, Discontinuous solutions of non-linear differential equations, Amer. Math. Soc. Transl. (2) 26 (1963)](https://doi.org/10.1090/trans2/026/05)

### Strongly continuous cosine families characterize abstract second-order wave PDEs

**Remember:** Requiring C(t+s) + C(t−s) = 2C(t)C(s) with C(0) = I characterizes Banach operators A with well-posed u'' = Au.

*True by definition. Confidence: medium.* Rank \#9919. MSC 35L90 (Abstract hyperbolic equations), 47D09. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A strongly continuous cosine operator family on a Banach space X is a family C(t) of bounded operators satisfying d'Alembert's functional equation C(t + s) + C(t − s) = 2 C(t) C(s) with C(0) = I. Its generator is A x = C''(0) x on the domain where t ↦ C(t) x is twice differentiable.

**Problem.** The Sova–Fattorini theorem proves that the abstract second-order Cauchy problem u''(t) = A u(t) is well-posed on X if and only if A generates a strongly continuous cosine family, characterized by Hille–Yosida-type bounds on (λ<sup>2</sup> − A)<sup>−1</sup>.

**How the definition helps.** Encoding the d'Alembert trigonometric identity as an operator law turns abstract wave propagation into Laplace-transform resolvent bounds directly analogous to Hille–Yosida for C<sub>0</sub>-semigroups. Unlike semigroups, cosine families automatically force stronger geometry on X (Kisyński's phase space).

**Wikipedia:** [Hille–Yosida theorem](https://en.wikipedia.org/wiki/Hille%E2%80%93Yosida_theorem). It says: “In functional analysis in mathematics, the Hille–Yosida theorem characterizes the generators of strongly continuous one-parameter semigroups of linear operators on Banach spaces.”

**Sources:**

- Arendt, Batty, Hieber &amp; Neubrander, Vector-Valued Laplace Transforms and Cauchy Problems (2nd ed., 2011)

### Petrowsky hyperbolicity extends real characteristic roots to higher-order systems

**Remember:** Requiring det P<sub>m</sub>(τ, ξ) to have distinct real τ-roots defines higher-order strictly hyperbolic systems cleanly.

*True by definition. Confidence: medium.* Rank \#10641. MSC 35L55 (Higher-order hyperbolic systems), 35L25. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A higher-order system P(t, x, ∂<sub>t</sub>, ∂<sub>x</sub>) u = f is strictly hyperbolic in the sense of Petrowsky (or Leray–Volevich for mixed orders) when the determinant of its principal symbol matrix det P<sub>m</sub>(t, x, τ, ξ) has only real, distinct roots τ for every nonzero spatial covector ξ.

**Problem.** Every higher-order Petrowsky strictly hyperbolic system with smooth bounded coefficients has a locally well-posed Cauchy problem with finite speed of propagation.

**How the definition helps.** Passing to the scalar determinant det P<sub>m</sub> collapses coupled matrix wave speeds into one real-rooted polynomial whose cofactor matrix constructs an algebraic diagonalizer away from ξ = 0. Handling variable-order Leray–Ohya systems with multiple roots requires weighted Gevrey classes.

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “More precisely, the Cauchy problem can be locally solved for arbitrary initial data along any non-characteristic hypersurface.”

**Sources:**

- Petrowsky, Über das Cauchysche Problem für ein System linearer partieller Differentialgleichungen (1938)

### Linear degeneracy makes contact discontinuities travel at wave speed

**Remember:** Where ∇λ<sub>k</sub> · r<sub>k</sub> = 0, integral curves match Hugoniot loci so jumps travel at λ<sub>k</sub> with zero entropy dissipation.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10920. MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The k-th field of a hyperbolic system is linearly degenerate if ∇λₖ · rₖ = 0 everywhere, so the eigenvalue λₖ is constant along each curve tangent to the eigenvector rₖ. Linear systems are the extreme case in which every field is linearly degenerate.

**Problem.** In a linearly degenerate field, the states near uₗ that a k-jump can join to uₗ are exactly the points of the integral curve of rₖ through uₗ. Each such jump, a contact discontinuity, moves at speed λₖ(uₗ) = λₖ(uᵣ) and dissipates no entropy.

**How the definition helps.** Along the integral curve u(s), the derivative of f(u(s)) − λu(s) is (Df − λ)rₖ = 0, because λₖ keeps the constant value λ there. So the Rankine–Hugoniot condition holds at the characteristic speed, and Lax's local uniqueness of the jump curve shows that these are all the nearby jumps. The same computation for q − λη, using ∇q = ∇η Df, gives equality in every entropy inequality.

**Wikipedia:** [Riemann problem](https://en.wikipedia.org/wiki/Riemann_problem). It says: “They give the propagation speed of the medium, including that of any discontinuity, which is the speed of sound here.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### Kelvin–Voigt damping turns wave evolution into a smoothing analytic semigroup

**Remember:** Adding −ν Δu<sub>t</sub> (ν &gt; 0) to □u = 0 bends eigenvalues into a left sector, turning waves into an analytic semigroup.

*True by definition. Confidence: medium.* Rank \#9920. MSC 35L82 (Pseudohyperbolic equations), 35B65, 74D05. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The strongly damped (pseudohyperbolic) Kelvin–Voigt wave equation u<sub>tt</sub> − c<sup>2</sup> Δu − ν Δu<sub>t</sub> = 0 with ν &gt; 0 models viscoelastic stress combining elastic Hooke's law with viscous strain-rate resistance.

**Problem.** Unlike standard weakly damped waves, the strongly damped Kelvin–Voigt wave operator generates an analytic semigroup on H<sup>1</sup><sub>0</sub> × L<sup>2</sup>, instantaneously smoothing rough data for all t &gt; 0 and decaying exponentially.

**How the definition helps.** For each Laplacian eigenmode μ<sub>k</sub> → ∞, the characteristic roots (−ν μ<sub>k</sub> ± √(ν<sup>2</sup> μ<sub>k</sub><sup>2</sup> − 4 c<sup>2</sup> μ<sub>k</sub>))/2 stay inside an acute sector in the left half-plane with Re λ<sub>k</sub> → −∞ or −c<sup>2</sup>/ν, giving sectorial resolvent bounds immediately. Localized Kelvin–Voigt damping on only part of a domain can lose analyticity and requires microlocal analysis.

**Wikipedia:** [Kelvin–Voigt material](https://en.wikipedia.org/wiki/Kelvin%E2%80%93Voigt_material). It says: “A Kelvin–Voigt material, also called a Voigt material, is the simplest model viscoelastic material showing typical rubbery properties. It is purely elastic on long timescales (slow deformation), but shows additional resistance to fast deformation.”

**Sources:**

- Chen &amp; Triggiani, Proof of Extensions of Two Conjectures on Structural Damping for Elastic Systems (1989)

### The good Boussinesq sign restores linear stability for fourth-order water waves

**Remember:** Flipping the fourth-order sign to u<sub>tt</sub> − u<sub>xx</sub> + u<sub>xxxx</sub> = (u<sup>2</sup>)<sub>xx</sub> keeps linear frequencies real and stable.

*Rules out counterexamples. Confidence: medium.* Rank \#11128. MSC 35L75 (Higher-order nonlinear hyperbolic equations), 35Q53. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The 'good' Boussinesq equation u<sub>tt</sub> − u<sub>xx</sub> + u<sub>xxxx</sub> − (u<sup>2</sup>)<sub>xx</sub> = 0 modifies Boussinesq's original shallow-water model by taking a positive sign in front of u<sub>xxxx</sub>. Its linearized dispersion relation ω<sup>2</sup> = ξ<sup>2</sup> + ξ<sup>4</sup> stays strictly positive for all real wave numbers ξ.

**Problem.** Whereas the original Boussinesq sign u<sub>tt</sub> − u<sub>xx</sub> − u<sub>xxxx</sub> = (u<sup>2</sup>)<sub>xx</sub> suffers Hadamard instability at high frequencies (ω<sup>2</sup> &lt; 0), the good Boussinesq equation is locally well-posed in Sobolev spaces and admits stable bidirectional solitary waves.

**How the definition helps.** Flipping the sign of u<sub>xxxx</sub> converts unbounded imaginary growth rates e<sup>t\|ξ\|<sup>2</sup></sup> into purely oscillatory dispersive waves e<sup>±it√(ξ<sup>2+ξ^4</sup>)</sup>, enabling Strichartz and contraction arguments. Global behavior still splits cleanly between scattering for small data and finite-time blowup for negative-energy data.

**Wikipedia:** [Boussinesq approximation (water waves)](https://en.wikipedia.org/wiki/Boussinesq_approximation_%28water_waves%29). It says: “This results in non-linear partial differential equations, called Boussinesq-type equations, which incorporate frequency dispersion (as opposite to the shallow water equations, which are not frequency-dispersive).”

**Sources:**

- Bona &amp; Sachs, Global Existence of Smooth Solutions and Stability of Solitary Waves for a Generalized Boussinesq Equation (1988)

### Riemann invariants diagonalize every 2×2 hyperbolic system into transport

**Remember:** Coordinates wₖ whose gradients are left eigenvectors of A(u) turn uₜ + A(u)uₓ = 0 into scalar waves along λₖ.

*Makes the theorem clean to state or prove.* Rank \#9921. MSC 35L65 (Hyperbolic conservation laws), 35L40, 74J30. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A k-Riemann invariant of uₜ + A(u)uₓ = 0 is a function wₖ whose gradient is a left eigenvector of A for the eigenvalue λₖ.

**Problem.** A strictly hyperbolic 2×2 system has, near each state, two Riemann invariants w₁ and w₂ that solve ∂ₜwₖ + λₖ ∂ₓwₖ = 0. So each wₖ is constant along the k-characteristics, as long as the solution stays smooth.

**How the definition helps.** Since ∇wₖ A = λₖ∇wₖ, the chain rule gives ∂ₜwₖ + λₖ∂ₓwₖ = ∇wₖ(uₜ + Auₓ) = 0. For two unknowns a Riemann invariant exists near each point, because a nonvanishing 1-form in the plane always has an integrating factor. For three or more unknowns, existence needs a Frobenius integrability condition, which usually fails.

**Wikipedia:** [Riemann invariant](https://en.wikipedia.org/wiki/Riemann_invariant). It says: “Riemann invariants are constant along the characteristic curves of the partial differential equations where they obtain the name invariant.”

**Sources:**

- [P. D. Lax, Development of singularities of solutions of nonlinear hyperbolic partial differential equations, J. Math. Phys. 5 (1964)](https://doi.org/10.1063/1.1704154)

### Rotational inertia makes Timoshenko beam IBVPs strictly hyperbolic with finite speed

**Remember:** Keeping shear and rotary inertia turns Euler–Bernoulli beams into a coupled finite-speed hyperbolic IBVP.

*Rules out counterexamples.* Rank \#9503. MSC 35L57 (Initial-boundary value problems for higher-order hyperbolic systems), 74K10. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Timoshenko–Ehrenfest beam system couples transverse deflection w and cross-section rotation φ via ρA ∂<sub>t</sub><sup>2</sup> w = κGA ∂<sub>x</sub>(∂<sub>x</sub> w − φ) and ρI ∂<sub>t</sub><sup>2</sup> φ = EI ∂<sub>x</sub><sup>2</sup> φ + κGA(∂<sub>x</sub> w − φ). Eliminating φ yields a fourth-order hyperbolic PDE with two finite wave speeds.

**Problem.** Unlike the Euler–Bernoulli beam (which propagates signals infinitely fast), the Timoshenko system is a finite-speed hyperbolic system whose natural clamped or hinged IBVPs conserve positive elastic energy and are globally well-posed.

**How the definition helps.** Keeping the second-order rotary-inertia term ρI ∂<sub>t</sub><sup>2</sup> φ upgrades the degenerate principal symbol into a product of two wave operators with speeds √(κG/ρ) and √(E/ρ), giving a coercive coupled energy norm. Proving exponential stabilization when only one of the two equations is damped depends delicately on whether those two speeds coincide.

**Wikipedia:** [Timoshenko–Ehrenfest beam theory](https://en.wikipedia.org/wiki/Timoshenko%E2%80%93Ehrenfest_beam_theory). It says: “The model takes into account shear deformation and rotational bending effects, making it suitable for describing the behaviour of thick beams, sandwich composite beams, or beams subject to high-frequency excitation when the wavelength approaches the thickness of the beam.”

**Sources:**

- Rivera &amp; Racke, Mildly Dissipative Nonlinear Timoshenko Systems (2002)

### Extensible plate stretching adds positive energy for global fourth-order waves

**Remember:** Pairing u<sub>tt</sub> + Δ<sup>2</sup> u with stretching ‖∇u‖<sup>2</sup> Δu adds (1/4)‖∇u‖<sup>4</sup> to energy, giving global smooth beam solutions.

*True by definition. Confidence: medium.* Rank \#10642. MSC 35L76 (Higher-order semilinear hyperbolic equations), 74K20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Woinowsky-Krieger / Berger extensible beam and plate equation u<sub>tt</sub> + Δ<sup>2</sup> u − (a + b ‖∇u‖<sub>L<sup>2</sup></sub><sup>2</sup>) Δu = 0 with b &gt; 0 models large transverse vibrations where mid-plane stretching increases tension. Its conserved energy E = (1/2)‖u<sub>t</sub>‖<sup>2</sup> + (1/2)‖Δu‖<sup>2</sup> + (a/2)‖∇u‖<sup>2</sup> + (b/4)‖∇u‖<sup>4</sup> is coercive in H<sup>2</sup> × L<sup>2</sup>.

**Problem.** Because the nonlocal stretching term enters the energy positively, the semilinear fourth-order wave equation has a unique global smooth solution for arbitrary finite-energy initial data.

**How the definition helps.** Testing with u<sub>t</sub> integrates −b ‖∇u‖<sup>2</sup> ⟨Δu, u<sub>t</sub>⟩ directly into (d/dt)((b/4)‖∇u‖<sup>4</sup>), giving a uniform H<sup>2</sup> × L<sup>2</sup> a priori bound that prevents blowup. The full Föppl–von Kármán plate replaces the scalar tension ‖∇u‖<sup>2</sup> by an Airy stress potential solving a coupled biharmonic PDE.

**Wikipedia:** [Föppl–von Kármán equations](https://en.wikipedia.org/wiki/F%C3%B6ppl%E2%80%93von_K%C3%A1rm%C3%A1n_equations). It says: “The Föppl–von Kármán equations, named after August Föppl and Theodore von Kármán, are a set of nonlinear partial differential equations describing the large deflections of thin flat plates.”

**Sources:**

- Ball, Initial-Boundary Value Problems for an Extensible Beam (1973)

### Friedrichs positive symmetric systems unify elliptic, parabolic, and hyperbolic PDEs

**Remember:** Requiring symmetric A<sup>k</sup> and positive B + B<sup>\*</sup> − ∑ ∂<sub>k</sub> A<sup>k</sup> ≥ cI yields one L<sup>2</sup> energy bound independent of PDE type.

*True by definition. Confidence: medium.* Rank \#2154. MSC 35M30 (Mixed-type systems of PDEs), 35F45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A first-order system L u = ∑<sub>k</sub> A<sup>k</sup> ∂<sub>k</sub> u + B u = f is symmetric positive in the sense of Friedrichs if every matrix A<sup>k</sup> is real symmetric and the zeroth-order combination K = B + B<sup>\*</sup> − ∑<sub>k</sub> ∂<sub>k</sub> A<sup>k</sup> is uniformly positive definite (K ≥ c I &gt; 0) throughout Ω.

**Problem.** Friedrichs's theorem proves that every symmetric positive system—whether elliptic, parabolic, hyperbolic, or of mixed Tricomi type—admits a uniform L<sup>2</sup> energy estimate and weak solutions under admissible boundary conditions.

**How the definition helps.** Symmetry of A<sup>k</sup> converts 2⟨u, A<sup>k</sup> ∂<sub>k</sub> u⟩ into ∂<sub>k</sub> ⟨u, A<sup>k</sup> u⟩ − ⟨u, (∂<sub>k</sub> A<sup>k</sup>) u⟩, so integrating by parts turns 2⟨u, Lu⟩ into ∫ ⟨u, Ku⟩ plus a boundary quadratic form with zero dependence on the eigenvalues' signs. Putting a specific mixed-type PDE like Tricomi into symmetric positive form requires a clever choice of multiplier.

**Wikipedia:** [Kurt Otto Friedrichs](https://en.wikipedia.org/wiki/Kurt_Otto_Friedrichs). It says: “Kurt Otto Friedrichs (September 28, 1901 – December 31, 1982) was a German-American mathematician. He was the co-founder of the Courant Institute at New York University, and a recipient of the National Medal of Science.”

**Sources:**

- Friedrichs, Symmetric Positive Linear Differential Equations (1958)

### The Euler–Tricomi canonical form isolates smooth elliptic–hyperbolic type change

**Remember:** Reducing linear type-change PDEs to u<sub>xx</sub> + x u<sub>yy</sub> = 0 fixes exact semicubical characteristics at x = 0.

*True by definition.* Rank \#3673. MSC 35M10 (PDEs of mixed type), 76H05. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Euler–Tricomi equation u<sub>xx</sub> + x u<sub>yy</sub> = 0 is the canonical second-order linear PDE of mixed type: elliptic for x &gt; 0, parabolic on the sonic line x = 0, and hyperbolic for x &lt; 0 with cusped semicubical characteristics y ± (2/3)(−x)<sup>3/2</sup> = C.

**Problem.** Every smooth second-order PDE whose discriminant vanishes simply along a noncharacteristic curve transforms locally to the Euler–Tricomi normal form, whose Airy-function fundamental solutions govern linear transonic waves.

**How the definition helps.** Normalizing the discriminant slope to linear x collapses arbitrary mixed-type coefficients into one scale-invariant model whose Fourier transform in y becomes Airy's ODE u'' − x ξ<sup>2</sup> u = 0. Global boundary problems still depend delicately on where the boundary meets the hyperbolic cusps.

**Wikipedia:** [Euler–Tricomi equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Tricomi_equation). It says: “In mathematics, the Euler–Tricomi equation is a linear partial differential equation useful in the study of transonic flow. It is named after mathematicians Leonhard Euler and Francesco Giacomo Tricomi.”

**Sources:**

- Tricomi, Sulle equazioni lineari alle derivate parziali di 2° ordine, di tipo misto (1923)

### The hodograph transform linearizes 2D steady transonic flow into Chaplygin's equation

**Remember:** Swapping (x, y) for velocity (v, θ) turns nonlinear 2D transonic gas flow into linear mixed-type Chaplygin PDE.

*True by definition.* Rank \#4024. MSC 35M10 (PDEs of mixed type), 76H05. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The hodograph transformation interchanges independent spatial coordinates (x, y) with the velocity magnitude and angle (v, θ) for steady 2D irrotational compressible flow. In these variables the velocity potential Φ(v, θ) solves Chaplygin's linear mixed-type PDE ∂\_θ<sup>2</sup> Φ + (v<sup>2</sup>/(1 − v<sup>2</sup>/c<sup>2</sup>)) ∂<sub>v</sub><sup>2</sup> Φ + v ∂<sub>v</sub> Φ = 0.

**Problem.** Through Chaplygin's equation, exact transonic gas flows and subsonic–supersonic jets can be constructed by linear superposition of separated hypergeometric solutions, completely bypassing the quasilinearity of physical-space flow.

**How the definition helps.** Because the coefficients of steady 2D potential flow depend only on the velocity gradient, making velocity the independent variable freezes every coefficient into a known function of v alone. The hard work shifts to inverting the hodograph map where the Jacobian vanishes along limit lines.

**Wikipedia:** [Chaplygin's equation](https://en.wikipedia.org/wiki/Chaplygin%27s_equation). It says: “In gas dynamics, Chaplygin's equation, named after Sergei Alekseevich Chaplygin (1902), is a partial differential equation useful in the study of transonic flow.”

**Sources:**

- Bers, Mathematical Aspects of Subsonic and Transonic Gas Dynamics (1958)

### Dropping one characteristic arc makes Tricomi's mixed-type BVP uniquely solvable

**Remember:** Leaving one hyperbolic characteristic arc free turns an overdetermined Dirichlet problem into Tricomi's unique BVP.

*Rules out counterexamples.* Rank \#5194. MSC 35M12 (Boundary value problems for PDEs of mixed type), 76H05. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a Tricomi domain bounded by a smooth elliptic arc σ in {x &gt; 0} and two intersecting characteristic arcs AC and BC in {x &lt; 0}, the Tricomi boundary value problem prescribes u on σ ∪ AC while leaving the second characteristic arc BC completely free.

**Problem.** Tricomi's theorem proves that the mixed elliptic–hyperbolic boundary value problem has a unique solution when boundary data are omitted on BC, whereas prescribing Dirichlet data on the full boundary σ ∪ AC ∪ BC is generally overdetermined and unsolvable.

**How the definition helps.** Information propagates along characteristics across the hyperbolic triangle, so data on σ and AC already fix values on BC uniquely; leaving BC free removes the exact overdetermination. Existence is proved by matching the elliptic Poisson kernel to the hyperbolic Darboux formula via a singular integral equation.

**Wikipedia:** [Euler–Tricomi equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Tricomi_equation). It says: “The characteristics thus comprise two families of semicubical parabolas, with cusps on the line x = 0, the curves lying on the right hand side of the y-axis.”

**Sources:**

- Tricomi, Sulle equazioni lineari alle derivate parziali di 2° ordine, di tipo misto (1923)

### Fichera's unilateral cone formulation solves the ambiguous-boundary Signorini problem

**Remember:** Minimizing elastic energy on the cone {u·ν ≤ 0} solves Signorini's ambiguous-boundary problem automatically.

*Makes the theorem clean to state or prove.* Rank \#7557. MSC 35M85 (Unilateral problems for linear PDEs of mixed type and variational inequalities with partial differential operators of mixed type), 49J40, 74M15. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Signorini unilateral problem (and its mixed-type / degenerate extensions), the boundary partition between contact and separation is unknown in advance; Fichera defined the admissible cone K = {v ∈ H<sup>1</sup>: v · ν ≤ 0 on Γ<sub>C</sub>} and cast equilibrium as a single variational inequality over K.

**Problem.** Fichera's existence theorem proves that minimizing the quadratic energy (or solving the variational inequality) on K produces a unique equilibrium solution whose contact set emerges automatically, launching the entire theory of variational inequalities.

**How the definition helps.** Replacing ambiguous pointwise boundary switches by membership in a closed convex cone lets weak lower semicontinuity and coercivity establish existence immediately, with complementarity recovering the boundary laws a posteriori. Handling rigid-body motions when no Dirichlet clamping is present requires a compatibility balance on the external loads.

**Wikipedia:** [Signorini problem](https://en.wikipedia.org/wiki/Signorini_problem). It says: “The name was coined by Gaetano Fichera to honour his teacher, Antonio Signorini: the original name coined by him is problem with ambiguous boundary conditions.”

**Sources:**

- Fichera, Problemi elastostatici con vincoli unilaterali: il problema di Signorini con ambigue condizioni al contorno (1964)

### Degenerate Kolmogorov drift restores hypoelliptic well-posedness for mixed-type IVPs

**Remember:** Coupling transport v·∇<sub>x</sub> with velocity diffusion Δ<sub>v</sub> gives a smooth fundamental solution despite missing Δ<sub>x</sub>.

*True by definition. Confidence: medium.* Rank \#9010. MSC 35M11 (Initial value problems for PDEs of mixed type), 35H10, 35K65. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The kinetic Fokker–Planck or Kolmogorov ultraparabolic equation ∂<sub>t</sub> f + v · ∇<sub>x</sub> f = Δ<sub>v</sub> f is of mixed hyperbolic–parabolic type: purely hyperbolic (transport) in position x and parabolic (diffusive) only in velocity v.

**Problem.** Even though diffusion acts in only half the variables, the Cauchy problem admits an explicit smooth Gaussian fundamental solution for all t &gt; 0, instantaneously regularizing rough initial data in both x and v.

**How the definition helps.** The Lie bracket \[∂<sub>t</sub> + v · ∇<sub>x</sub>, ∂<sub>v<sub>j</sub></sub>\] = −∂<sub>x<sub>j</sub></sub> transfers velocity smoothing into spatial smoothing at rate t<sup>3/2</sup>, which Kolmogorov captured directly via a non-isotropic Galilean scaling and explicit Gaussian kernel. Nonlinear kinetic analogues (Landau, Boltzmann) require sophisticated hypoelliptic coercivity estimates.

**Wikipedia:** [Kolmogorov backward equations (diffusion)](https://en.wikipedia.org/wiki/Kolmogorov_backward_equations_%28diffusion%29). It says: “The Kolmogorov backward equation (KBE) and its adjoint, the Kolmogorov forward equation, are partial differential equations (PDE) that arise in the theory of continuous-time continuous-state Markov processes.”

**Sources:**

- Kolmogorov, Zufällige Bewegungen (1934)
- Villani, Hypocoercivity (2009)

### Bernoulli invariants split steady compressible Euler into elliptic–hyperbolic modes

**Remember:** Advecting entropy S and Bernoulli head B along streamlines separates hyperbolic vorticity from mixed acoustics.

*True by definition.* Rank \#5195. MSC 35M30 (Mixed-type systems of PDEs), 35Q31, 76H05. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In steady compressible Euler flow, the Bernoulli quantity B = (1/2)\|v\|<sup>2</sup> + h(ρ, S) and specific entropy S stay constant along every streamline (v · ∇B = 0, v · ∇S = 0), while the remaining acoustic subsystem switches from elliptic (M &lt; 1) to hyperbolic (M &gt; 1).

**Problem.** Because B and S propagate hyperbolically along streamlines even in subsonic flow, steady Euler is a genuine elliptic–hyperbolic composite system whose subsonic–supersonic flows can be decoupled into transport plus potential acoustics.

**How the definition helps.** Using the conserved streamline invariants B and S eliminates pressure and density algebraically in favor of velocity, cleanly factoring the 4×4 steady Euler symbol into two real streamline characteristics and one mixed elliptic–hyperbolic acoustic cone. Across a curved shock wave, Crocco's theorem generates vorticity that recouples the two parts.

**Wikipedia:** [Euler equations (fluid dynamics)](https://en.wikipedia.org/wiki/Euler_equations_%28fluid_dynamics%29). It says: “In fluid dynamics, the Euler equations are a set of partial differential equations governing adiabatic and inviscid flow. They are named after Leonhard Euler.”

**Sources:**

- Chen &amp; Feldman, The Mathematics of Shock Reflection–Diffraction and von Neumann's Conjectures (2018)

### Goursat characteristic data solve the hyperbolic half of mixed-type equations

**Remember:** Prescribing data on one characteristic and the sonic line turns Tricomi's hyperbolic half into a Darboux integral.

*True by definition.* Rank \#10643. MSC 35M11 (Initial value problems for PDEs of mixed type), 35L15. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the hyperbolic half-plane of a mixed-type equation like Tricomi or Lavrent'ev–Bitsadze, the Cauchy–Goursat (Darboux) problem prescribes u along the sonic line (or its normal derivative) together with u along one issuing characteristic curve.

**Problem.** Solving this singular Darboux problem yields an explicit Abel-type integral relation between u and ∂<sub>y</sub> u along the sonic line, reducing the full mixed-type boundary problem to a singular integral equation purely in the elliptic half.

**How the definition helps.** Passing to characteristic coordinates turns the hyperbolic operator into the Euler–Poisson–Darboux equation with parameter β = 1/6, whose Riemann–Hadamard formula links trace and normal derivative explicitly on y = 0. Gluing the elliptic and hyperbolic halves then reduces to solving Tricomi's singular integral equation.

**Wikipedia:** [Goursat problem](https://en.wikipedia.org/wiki/Goursat_problem). It says: “The Goursat problem (also called the Darboux problem) is a boundary value problem for a second-order hyperbolic partial differential equation (PDE) in two independent variables, with data prescribed on two characteristic curves issuing from a common point.”

**Sources:**

- Bitsadze, Equations of the Mixed Type (1964)

### Non-monotone van der Waals pressure creates an elliptic spinodal zone in gas dynamics

**Remember:** Where van der Waals pressure has p'(v) &gt; 0, speeds ±√(−p'(v)) turn imaginary, making the p-system mixed type.

*Makes the theorem clean to state or prove.* Rank \#7061. MSC 35M30 (Mixed-type systems of PDEs), 35L65, 76T10. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In the 1D isothermal p-system v<sub>t</sub> − u<sub>x</sub> = 0, u<sub>t</sub> + p(v)<sub>x</sub> = 0 with a van der Waals equation of state below the critical temperature, the derivative p'(v) is negative in the liquid and vapor phases (hyperbolic, real speeds ±√(−p'(v))) and positive in the spinodal interval (elliptic, imaginary speeds).

**Problem.** Because the elliptic spinodal zone makes smooth states Hadamard unstable, dynamic liquid–vapor phase transitions jump directly across the elliptic gap as subsonic phase boundaries governed by an extra kinetic relation.

**How the definition helps.** Computing the Jacobian eigenvalues ±√(−p'(v)) instantly locates the mixed elliptic–hyperbolic transition at the two spinodal points p'(v) = 0. Selecting the unique physical phase jump requires regularizing with viscosity and capillarity (Korteweg fluid).

**Wikipedia:** [Van der Waals equation](https://en.wikipedia.org/wiki/Van_der_Waals_equation). It says: “The van der Waals equation is an equation of state that relates the pressure, molar volume, and temperature in fluids. It describes both the liquid and gas states.”

**Sources:**

- Slemrod, Admissibility Criteria for Propagating Phase Boundaries in a van der Waals Fluid (1983)

### Coupled elastic–thermal energy yields global well-posedness for thermoelasticity IVPs

**Remember:** Canceling γ∇θ·u<sub>t</sub> against γθ div u<sub>t</sub> gives one monotone energy functional for coupled thermoelasticity.

*True by definition. Confidence: medium.* Rank \#9011. MSC 35M31 (Initial value problems for mixed-type systems of PDEs), 74F05. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Linear thermoelasticity couples hyperbolic elastic displacement u<sub>tt</sub> − μΔu − (λ + μ)∇ div u + γ∇θ = 0 with parabolic heat conduction θ<sub>t</sub> − κΔθ + γ div u<sub>t</sub> = 0, where γ is the thermal stress coupling constant.

**Problem.** The Cauchy problem for linear thermoelasticity is globally well-posed with strictly decreasing total free energy, and in 1D (or radially symmetric 3D) heat diffusion alone makes the coupled elastic waves decay exponentially.

**How the definition helps.** Testing the elastic PDE with u<sub>t</sub> and the heat PDE with θ cancels the opposing thermal-stress coupling terms identically via integration by parts, leaving (d/dt)E(t) = −κ ∫ \|∇θ\|<sup>2</sup> ≤ 0 immediately. In 3D without symmetry, divergence-free shear waves decouple from heat and do not decay.

**Wikipedia:** [Thermal stress](https://en.wikipedia.org/wiki/Thermal_stress). It says: “In mechanics and thermodynamics, thermal stress is mechanical stress created by any change in temperature of a material.”

**Sources:**

- Jiang &amp; Racke, Evolution Equations in Thermoelasticity (2000)

### Biot's coupled energy makes hyperbolic–parabolic poroelastic IBVPs contractive

**Remember:** Pairing elastic u<sub>tt</sub> − div σ(u) + α∇p = 0 with pore diffusion c<sub>0</sub> p<sub>t</sub> + α div u<sub>t</sub> − κΔp = 0 cancels cross energy.

*True by definition.* Rank \#9504. MSC 35M33 (Initial-boundary value problems for mixed-type systems of PDEs), 74F10. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Biot's dynamic poroelasticity system couples a hyperbolic elastic wave equation for solid skeleton displacement u with a parabolic Darcy diffusion equation for fluid pore pressure p through symmetric Biot–Willis coupling ±α(∇p, div u<sub>t</sub>).

**Problem.** With traction/displacement and drained/undrained pressure boundary conditions, Biot's mixed hyperbolic–parabolic IBVP is maximally accretive and generates a unique global contraction semigroup.

**How the definition helps.** Testing displacement against u<sub>t</sub> and pressure against p cancels the coupling ∫ (α ∇p · u<sub>t</sub> + α p div u<sub>t</sub>) up to a boundary flux controlled by natural boundary conditions, leaving monotone Darcy dissipation κ ∫ \|∇p\|<sup>2</sup> ≥ 0. In the quasistatic limit u<sub>tt</sub> = 0, the system becomes elliptic–parabolic and requires saddle-point inf–sup stability.

**Wikipedia:** [Poroelasticity](https://en.wikipedia.org/wiki/Poroelasticity). It says: “Poroelasticity is a field in materials science and mechanics that studies the interaction between fluid flow, pressure and bulk solid deformation within a linear porous medium and it is an extension of elasticity and porous medium flow (diffusion equation).”

**Sources:**

- Showalter, Diffusion in Poro-Elastic Media (2000)

### Flux and trace transmission glues hyperbolic–parabolic IBVPs across interfaces

**Remember:** Matching trace u<sub>1</sub> = u<sub>2</sub> and flux ∂\_ν u<sub>1</sub> = ∂\_ν u<sub>2</sub> couples wave and heat domains into one contraction semigroup.

*True by definition. Confidence: medium.* Rank \#3368. MSC 35M13 (Initial-boundary value problems for PDEs of mixed type), 35L20, 35K20. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a mixed hyperbolic–parabolic transmission IBVP, a domain Ω splits into a hyperbolic region Ω<sub>1</sub> (solving u<sub>tt</sub> − Δu = 0) and a parabolic region Ω<sub>2</sub> (solving u<sub>t</sub> − Δu = 0) meeting at an interface Γ with continuity of velocity/temperature and normal flux across Γ.

**Problem.** With matching trace and normal-flux transmission conditions, the composite wave–heat operator is maximally dissipative on L<sup>2</sup>(Ω<sub>1</sub>) × H<sup>1</sup>(Ω<sub>1</sub>) × L<sup>2</sup>(Ω<sub>2</sub>) and generates a unique global contraction semigroup whose energy dissipates across the parabolic zone.

**How the definition helps.** Adding the energy identities on Ω<sub>1</sub> and Ω<sub>2</sub> makes the opposing interface integrals ∫\_Γ u<sub>t</sub> ∂\_ν u cancel identically, leaving only the nonnegative parabolic dissipation ∫<sub>Ω<sub>2</sub></sub> \|∇u\|<sup>2</sup>. Sharp decay rates still depend on how strongly waves reach the interface Γ.

**Wikipedia:** [Boundary value problem](https://en.wikipedia.org/wiki/Boundary_value_problem). It says: “Boundary value problems arise in several branches of physics as any physical differential equation will have them.”

**Sources:**

- Zhang &amp; Zuazua, Polynomial Decay and Control for a 1-D Hyperbolic–Parabolic Coupled System (2004)

### Moving planes prove Serrin's overdetermined BVP forces the domain to be a ball

**Remember:** Imposing u = 0 and ∂\_ν u = c on ∂Ω for Δu = −1 lets moving planes reflect Ω into itself, forcing a ball.

*True by definition.* Rank \#6092. MSC 35N25 (Overdetermined boundary value problems for PDEs and systems of PDEs), 35J05, 35B06. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Serrin's overdetermined boundary value problem seeks a bounded smooth domain Ω ⊂ ℝ<sup>n</sup> and a solution u of Δu = −1 in Ω satisfying both the Dirichlet condition u = 0 and the constant Neumann condition ∂\_ν u = c on ∂Ω. The method of moving planes sweeps parallel hyperplanes across Ω and compares u with its reflection.

**Problem.** Serrin's theorem proves that a solution to this overdetermined elliptic boundary value problem exists if and only if Ω is a Euclidean ball and u is radially symmetric.

**How the definition helps.** The extra constant normal derivative ∂\_ν u = c triggers Hopf's boundary-point lemma (and Serrin's corner lemma) at the critical reflecting hyperplane, forcing u to equal its reflection across every direction and hence forcing Ω to be a ball. Classifying unbounded domains or non-constant nonlinearities remains an active geometric analysis frontier.

**Wikipedia:** [Alexandrov's soap bubble theorem](https://en.wikipedia.org/wiki/Alexandrov%27s_soap_bubble_theorem). It says: “The theorem was proven in 1958 by Alexander Danilovich Alexandrov. In his proof he introduced the method of moving planes, which was used after by many mathematicians successfully in geometric analysis.”

**Sources:**

- Serrin, A Symmetry Problem in Potential Theory (1971)

### The Dolbeault complex solves the overdetermined Cauchy–Riemann system locally

**Remember:** Packing ∂<sub>z̄<sub>j</sub></sub> u = f<sub>j</sub> into ∂̄u = f with ∂̄<sup>2</sup> = 0 solves it on every polydisc whenever ∂̄f = 0.

*True by definition.* Rank \#3369. MSC 35N05 (Overdetermined systems of PDEs with constant coefficients), 32W05. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In ℂ<sup>n</sup> (n ≥ 2), the inhomogeneous Cauchy–Riemann system ∂<sub>z̄<sub>j</sub></sub> u = f<sub>j</sub> (j = 1, …, n) is an overdetermined constant-coefficient PDE written compactly as ∂̄u = f on (0, 1)-forms, with compatibility condition ∂̄f = 0 (meaning ∂<sub>z̄<sub>k</sub></sub> f<sub>j</sub> = ∂<sub>z̄<sub>j</sub></sub> f<sub>k</sub>).

**Problem.** The Dolbeault–Grothendieck lemma proves that on any polydisc in ℂ<sup>n</sup>, every ∂̄-closed (p, q)-form (q ≥ 1) is ∂̄-exact, identifying Dolbeault cohomology H<sup>p,q</sup>(M, ℂ) with sheaf cohomology of holomorphic forms.

**How the definition helps.** Iterating the 1D Cauchy–Pompeiu integral operator variable by variable eliminates one z̄<sub>j</sub> component at a time because ∂̄f = 0 preserves holomorphicity in previously solved coordinates. Global solvability on domains in ℂ<sup>n</sup> requires pseudoconvexity.

**Wikipedia:** [Dolbeault cohomology](https://en.wikipedia.org/wiki/Dolbeault_cohomology). It says: “In mathematics, in particular in algebraic geometry and differential geometry, Dolbeault cohomology (named after Pierre Dolbeault) is an analog of de Rham cohomology for complex manifolds.”

**Sources:**

- Hörmander, An Introduction to Complex Analysis in Several Variables (3rd ed., 1990)

### Zero curvature makes overdetermined parallel-transport PDE systems locally integrable

**Remember:** Requiring Ω = dω + ω∧ω = 0 cancels mixed partials of du = ωu, making matrix parallel transport locally integrable.

*True by definition.* Rank \#4769. MSC 35N10 (Overdetermined systems of PDEs with variable coefficients), 53C05. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a matrix-valued 1-form ω = ∑<sub>j</sub> A<sub>j</sub>(x) dx<sup>j</sup>, the overdetermined linear first-order system ∂<sub>j</sub> u = A<sub>j</sub>(x) u (j = 1, …, n) has curvature 2-form Ω = dω + ω ∧ ω, whose components are ∂<sub>i</sub> A<sub>j</sub> − ∂<sub>j</sub> A<sub>i</sub> + \[A<sub>i</sub>, A<sub>j</sub>\]. A connection with Ω = 0 is called flat.

**Problem.** The Frobenius–Maurer–Cartan theorem proves that the overdetermined system du = ω u has a local fundamental matrix solution for arbitrary initial value u(x<sub>0</sub>) if and only if the curvature form Ω vanishes identically.

**How the definition helps.** Cross-differentiating ∂<sub>i</sub>(∂<sub>j</sub> u) − ∂<sub>j</sub>(∂<sub>i</sub> u) equals (∂<sub>i</sub> A<sub>j</sub> − ∂<sub>j</sub> A<sub>i</sub> + \[A<sub>i</sub>, A<sub>j</sub>\]) u = Ω<sub>ij</sub> u, so flatness Ω = 0 makes parallel transport path-independent on simply connected domains immediately. Global solutions on multiply connected manifolds are governed by the holonomy representation of π<sub>1</sub>.

**Wikipedia:** [Curvature form](https://en.wikipedia.org/wiki/Curvature_form). It says: “In differential geometry, the curvature form describes curvature of a connection on a principal bundle. The Riemann curvature tensor in Riemannian geometry can be considered as a special case.”

**Sources:**

- Kobayashi &amp; Nomizu, Foundations of Differential Geometry, Vol. I (1963)

### Lie-bracket involutivity gives exact local integrability of overdetermined systems

**Remember:** An overdetermined system Xᵢu = 0 has maximal local solutions iff every Lie bracket \[Xᵢ, Xⱼ\] lies in their span.

*Rules out counterexamples.* Rank \#5196. MSC 35N10 (Overdetermined systems of PDEs with variable coefficients), 58A30. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A family of smooth linearly independent vector fields X₁, …, Xᵣ defining an overdetermined homogeneous first-order PDE system Xᵢu = 0 is involutive if every Lie bracket \[Xᵢ, Xⱼ\] is a smooth linear combination of X₁, …, Xᵣ.

**Problem.** By Frobenius's theorem, an overdetermined first-order system X₁u = … = Xᵣu = 0 admits n − r locally independent solutions near a point if and only if the vector fields form an involutive distribution.

**How the definition helps.** If u solves Xᵢu = 0 for all i, then \[Xᵢ, Xⱼ\]u = Xᵢ(Xⱼu) − Xⱼ(Xᵢu) = 0 automatically, so involutivity is the exact algebraic compatibility condition. Conversely, bracket closure lets the commuting flows of modified generators mesh into local integral submanifolds.

**Wikipedia:** [Frobenius theorem (differential topology)](https://en.wikipedia.org/wiki/Frobenius_theorem_%28differential_topology%29). It says: “In mathematics, Frobenius' theorem gives necessary and sufficient conditions for finding a maximal set of independent solutions of an overdetermined system of first-order homogeneous linear partial differential equations.”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2012)
- R. L. Bryant et al., Exterior Differential Systems (1991)

### Min–max Rayleigh quotients give eigenvalue monotonicity and Courant's nodal bound

**Remember:** Defining λₖ as the min over k-spaces of max ∫\|∇u\|²/∫u² bounds the k-th eigenfunction to at most k nodal domains.

*True by definition.* Rank \#1775. MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 35B05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The k-th Dirichlet eigenvalue λₖ is defined as a min–max value, not by listing the spectrum of the operator. It is the least L for which some k-dimensional space of finite-energy functions with zero boundary values has all Rayleigh quotients ∫\|∇u\|²/∫u² at most L. A nodal domain of an eigenfunction is a connected component of the set where it is not zero.

**Problem.** On a bounded connected open set, every Dirichlet eigenfunction with eigenvalue λₖ has at most k nodal domains. The same holds for Neumann eigenfunctions on a bounded connected Lipschitz domain.

**How the definition helps.** Min–max makes every function with quotient at most λₖ that is orthogonal to the first k − 1 eigenfunctions an eigenfunction itself. With k + 1 nodal domains, the restrictions to k of them would give such a function that vanishes on the last domain. Unique continuation forbids an eigenfunction that vanishes on an open set, and that theorem holds the real work.

**Paper or page:** [Higher Cheeger ratios of features in Laplace-Beltrami eigenfunctions](https://arxiv.org/abs/2308.04850). It says: “Let (M,g,μ) be a weighted manifold. Then the kth Neumann or Dirichlet eigenfunction u<sub>k</sub> of Δ\_μ on M has at most k nodal domains.”

**Sources:** none listed.

### Compact resolvents via Rellich–Kondrachov guarantee an orthonormal eigenbasis

**Remember:** Compact embedding H<sup>1</sup><sub>0</sub>(Ω) ↪︎ L<sup>2</sup>(Ω) makes (−Δ)<sup>−1</sup> compact self-adjoint, giving an orthonormal L<sup>2</sup> eigenbasis.

*True by definition.* Rank \#3096. MSC 35P10 (Completeness of eigenfunctions and eigenfunction expansions in context of PDEs), 35P05, 46E35. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded-below self-adjoint elliptic operator L has compact resolvent when (L + M)<sup>−1</sup>: L<sup>2</sup>(Ω) → L<sup>2</sup>(Ω) is a compact operator. On a bounded domain Ω, this follows directly from the Rellich–Kondrachov compact embedding H<sup>1</sup><sub>0</sub>(Ω) ↪︎ L<sup>2</sup>(Ω).

**Problem.** Every symmetric uniformly elliptic Dirichlet operator on a bounded open set Ω has discrete real eigenvalues λ<sub>1</sub> ≤ λ<sub>2</sub> ≤ … → ∞ and a complete orthonormal basis of eigenfunctions in L<sup>2</sup>(Ω) (and orthogonally in H<sup>1</sup><sub>0</sub>(Ω)).

**How the definition helps.** Passing from the unbounded operator L to its bounded inverse (L + M)<sup>−1</sup> turns Rellich–Kondrachov compactness into the Hilbert–Schmidt spectral theorem for compact self-adjoint operators immediately. Uniform or L<sup>p</sup> convergence of eigenfunction expansions (beyond L<sup>2</sup>) demands subtle harmonic analysis (Carleson–Hunt, Sogge).

**Wikipedia:** [Rellich–Kondrachov theorem](https://en.wikipedia.org/wiki/Rellich%E2%80%93Kondrachov_theorem). It says: “In mathematics, the Rellich–Kondrachov theorem is a compact embedding theorem concerning Sobolev spaces. It is named after the Austrian-German mathematician Franz Rellich and the Russian mathematician Vladimir Iosifovich Kondrashov.”

**Sources:**

- Evans, Partial Differential Equations (2nd ed., 2010)

### Symmetric decreasing rearrangement proves the Faber–Krahn eigenvalue inequality

**Remember:** Rearranging level sets into balls keeps ‖u‖<sub>L<sup>2</sup></sub> fixed while shrinking ∫\|∇u\|<sup>2</sup>, so balls uniquely minimize λ<sub>1</sub>(Ω).

*True by definition.* Rank \#4025. MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49Q10. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schwarz symmetric decreasing rearrangement u<sup>\*</sup> of a nonnegative function u on Ω is the radially symmetric decreasing function on the equimeasurable ball Ω<sup>\*</sup> whose superlevel sets {u<sup>\*</sup> &gt; t} have the exact same volume as {u &gt; t}.

**Problem.** The Rayleigh–Faber–Krahn inequality proves that among all bounded open sets Ω ⊂ ℝ<sup>n</sup> of fixed volume, the Euclidean ball uniquely minimizes the first Dirichlet Laplacian eigenvalue λ<sub>1</sub>(Ω).

**How the definition helps.** Equimeasurability keeps ∫ \|u<sup>\*\|^2</sup> = ∫ \|u\|<sup>2</sup> unchanged while the Pólya–Szegő inequality (via the coarea formula and isoperimetric inequality) lowers the Dirichlet energy ∫ \|∇u<sup>\*\|^2</sup> ≤ ∫ \|∇u\|<sup>2</sup>, dropping the Rayleigh quotient onto the ball in one step. Rigidity of equality requires the sharp Brothers–Ziemer equality case of Pólya–Szegő.

**Wikipedia:** [Rayleigh–Faber–Krahn inequality](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Faber%E2%80%93Krahn_inequality). It says: “It states that the first Dirichlet eigenvalue is no less than the corresponding Dirichlet eigenvalue of a Euclidean ball having the same volume. Furthermore, the inequality is rigid in the sense that if the first Dirichlet eigenvalue is equal to that of the corresponding ball, then the domain must actually be a ball.”

**Sources:**

- Lieb &amp; Loss, Analysis (2nd ed., 2001)

### Dirichlet–Neumann bracketing on cubes proves Weyl's eigenvalue law

**Remember:** Comparing H¹₀ and H¹ Rayleigh counts on cube tilings traps N(λ) between explicit cube spectra, proving Weyl's law.

*True by definition.* Rank \#4394. MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 35P15, 49R05. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The counting function N(λ) of a test space is the largest dimension of a subspace on which the Rayleigh quotient ∫\|∇u\|²/∫u² stays below λ. The Dirichlet count of an open set uses the test space H¹₀, and the Neumann count uses H¹. By the min–max theorem, each count is the number of eigenvalues below λ.

**Problem.** Let Ω ⊂ ℝⁿ be a bounded open set whose boundary has volume zero. Then the Dirichlet count N(λ), divided by λⁿᐟ², tends to (2π)⁻ⁿωₙ\|Ω\| as λ → ∞, where ωₙ is the volume of the unit ball.

**How the definition helps.** A larger test space can only raise the count, and the count of a union of disjoint cubes is the sum of their counts. Dirichlet functions on inner cubes extend by zero into Ω, and functions in H¹₀(Ω) restrict to Neumann test functions on outer cubes. So N(λ) lies between the summed Dirichlet counts of the inner cubes and the summed Neumann counts of the outer cubes. Both cube counts are lattice-point counts with the same leading term, and the zero-volume boundary lets both total volumes tend to \|Ω\|.

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “In 1912 he provided a new proof based on variational methods.”

**Sources:**

- [H. Weyl, Das asymptotische Verteilungsgesetz der Eigenwerte linearer partieller Differentialgleichungen, Mathematische Annalen 71 (1912)](https://doi.org/10.1007/BF01456804)

### Short-time heat trace expansions read off volume and perimeter from the spectrum

**Remember:** Expanding Tr(e<sup>tΔ</sup>) = ∑ e<sup>−tλ<sub>k</sub></sup> ∼ (4πt)<sup>−n/2</sup>(\|Ω\| − (√(πt)/2)\|∂Ω\| + …) reads geometry directly off eigenvalues.

*True by definition.* Rank \#1338. MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 58J35, 58J50. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat trace Z(t) = Tr(e<sup>tΔ</sup>) = ∑<sub>k=1</sub><sup>∞</sup> e<sup>−tλ<sub>k</sub></sup> = ∫\_Ω K(t, x, x) dx encodes the entire Dirichlet Laplacian spectrum as the Laplace transform of the eigenvalue counting measure, via the diagonal of the heat kernel K(t, x, y).

**Problem.** The Minakshisundaram–Pleijel and Kac asymptotic expansion recovers volume \|Ω\|, boundary area \|∂Ω\|, and Euler characteristic χ(Ω) directly from the spectrum—and by Karamata's Tauberian theorem yields Weyl's eigenvalue law immediately.

**How the definition helps.** Replacing the sharp cutoff N(λ) by the smooth exponential weight e<sup>−tλ<sub>k</sub></sup> lets the heat kernel localize at scale √t around each interior and boundary point, where flat-space Gaussian kernels compute each coefficient explicitly. Nevertheless, Gordon–Webb–Wolpert constructed isospectral non-isometric planar drums showing the full shape cannot be heard.

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “In the mathematical study of heat conduction and diffusion, a heat kernel is the fundamental solution to the heat equation on a specified domain with appropriate boundary conditions.”

**Sources:**

- Kac, Can One Hear the Shape of a Drum? (1966)

### Sommerfeld's outgoing radiation condition makes exterior Helmholtz scattering unique

**Remember:** Requiring r<sup>(n−1)/2</sup>(∂<sub>r</sub> u − iku) → 0 rules out incoming waves from infinity, making Helmholtz scattering unique.

*Rules out counterexamples.* Rank \#3097. MSC 35P25 (Scattering theory for PDEs), 35J05, 76Q05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For the exterior Helmholtz equation (Δ + k<sup>2</sup>) u = −f (k &gt; 0) outside a bounded obstacle in ℝ<sup>n</sup>, the Sommerfeld radiation condition demands lim<sub>r→∞</sub> r<sup>(n−1)/2</sup> (∂<sub>r</sub> u − i k u) = 0 uniformly in direction, selecting purely outgoing waves.

**Problem.** Rellich's uniqueness theorem proves that the exterior Helmholtz boundary value problem has at most one radiating solution—and by Fredholm theory a unique solution for every k &gt; 0—whereas without the radiation condition infinitely many standing waves exist.

**How the definition helps.** Integrating Green's identity on a large sphere S<sub>R</sub> shows Im ∫<sub>S<sub>R</sub></sub> ū ∂<sub>r</sub> u = 0; substituting ∂<sub>r</sub> u = iku + o(r<sup>−(n−1)/2</sup>) forces ∫<sub>S<sub>R</sub></sub> \|u\|<sup>2</sup> → 0, and Rellich's lemma then forces u ≡ 0 outside a ball. Proving that the limiting absorption resolvent (−Δ − (k<sup>2</sup> + i0))<sup>−1</sup> picks this exact outgoing solution connects scattering to spectral theory.

**Wikipedia:** [Sommerfeld radiation condition](https://en.wikipedia.org/wiki/Sommerfeld_radiation_condition). It says: “The boundary condition established by the principle essentially chooses a solution of some wave equations which only radiates outwards from known sources, disallowing arbitrary inbound waves propagating in from infinity.”

**Sources:**

- Colton &amp; Kress, Inverse Acoustic and Electromagnetic Scattering Theory (4th ed., 2019)

### Singular Weyl sequences characterize the essential spectrum of PDE operators

**Remember:** λ ∈ σ<sub>ess</sub>(H) iff a unit Weyl sequence u<sub>n</sub> ⇀ 0 obeys (H − λ)u<sub>n</sub> → 0, yielding compact-perturbation stability.

*True by definition.* Rank \#1776. MSC 35P05 (General topics in linear spectral theory for PDEs), 47A10, 81Q10. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a self-adjoint PDE operator H, a real number λ belongs to the essential spectrum σ<sub>ess</sub>(H) if and only if there exists a Weyl sequence: unit vectors u<sub>n</sub> ∈ D(H) converging weakly to 0 such that ‖(H − λ)u<sub>n</sub>‖ → 0.

**Problem.** Weyl's essential spectrum theorem proves that compact perturbations—such as decaying Schrödinger potentials V(x) → 0 at infinity—leave σ<sub>ess</sub>(−Δ + V) = \[0, ∞) completely unchanged.

**How the definition helps.** Weak convergence u<sub>n</sub> ⇀ 0 lets compact perturbations K send K u<sub>n</sub> → 0 strongly, so the exact same Weyl sequence witnesses λ ∈ σ<sub>ess</sub>(H + K) in two lines. Identifying the bottom of σ<sub>ess</sub> for N-body Schrödinger operators requires the HVZ geometric localization formula.

**Wikipedia:** [Essential spectrum](https://en.wikipedia.org/wiki/Essential_spectrum). It says: “In mathematics, the essential spectrum of a bounded operator (or, more generally, of a densely defined closed linear operator) is a certain subset of its spectrum, defined by a condition of the type that says, roughly speaking, "fails badly to be invertible".”

**Sources:**

- Reed &amp; Simon, Methods of Modern Mathematical Physics IV: Analysis of Operators (1978)

### Krein–Rutman gives non-symmetric elliptic PDEs a positive principal mode

**Remember:** Defining λ<sub>1</sub> = 1/r((L+M)<sup>−1</sup>) − M via a positive resolvent gives a simple real eigenvalue and positive mode.

*Makes the theorem clean to state or prove.* Rank \#7062. MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 47B65. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The principal eigenvalue of a non-symmetric elliptic operator L with Dirichlet conditions is defined as λ₁ = 1/r(T) − M. Here T = (L + M)⁻¹, r(T) is the spectral radius of T, and M is a large constant. This definition needs no symmetry, which the min–max definition does.

**Problem.** Let L be uniformly elliptic in non-divergence form, with smooth coefficients on a smooth bounded domain. Then its principal eigenvalue λ₁ is a simple real Dirichlet eigenvalue, and its eigenfunction is positive inside the domain.

**How the definition helps.** Elliptic regularity makes T compact, and the strong maximum principle and Hopf lemma make it send nonzero nonnegative functions to positive ones. So the Krein–Rutman theorem makes r(T) an eigenvalue of T with a positive eigenfunction, and Tu = r(T)u turns into Lu = λ₁u. The strong form of Krein–Rutman for such strongly positive operators also makes this eigenvalue simple.

**Wikipedia:** [Krein–Rutman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Rutman_theorem). It says: “Then r(T) is an eigenvalue of T with positive eigenvector, meaning that there exists u∈K∖{0} such that T(u)=r(T)u.”

**Sources:** none listed.

### Picone's identity proves simplicity of the first p-Laplacian eigenvalue

**Remember:** The nonnegative identity \|∇u\|<sup>p</sup> − ∇(u<sup>p</sup>/v<sup>p−1</sup>)·\|∇v\|<sup>p−2</sup>∇v ≥ 0 forces positive p-Laplacian modes to match λ<sub>1</sub>.

*True by definition.* Rank \#8015. MSC 35P30 (Nonlinear eigenvalue problems and nonlinear spectral theory for PDEs), 35J92. arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For differentiable u ≥ 0 and v &gt; 0 with 1 &lt; p &lt; ∞, the nonlinear Picone identity defines R(u, v) = \|∇u\|<sup>p</sup> − \|∇v\|<sup>p−2</sup> ∇v · ∇(u<sup>p</sup> / v<sup>p−1</sup>) ≥ 0, with equality everywhere if and only if u is a constant multiple of v.

**Problem.** Allegretto–Huang and Lindqvist proved via Picone's identity that the first Dirichlet eigenvalue λ<sub>1</sub> of the nonlinear p-Laplacian −div(\|∇u\|<sup>p−2</sup>∇u) = λ\|u\|<sup>p−2</sup>u is simple, isolated, and the unique eigenvalue admitting a positive eigenfunction.

**How the definition helps.** Testing −Δ<sub>p</sub> v = μ v<sup>p−1</sup> against u<sup>p</sup> / v<sup>p−1</sup> integrates R(u, v) ≥ 0 immediately to ∫ \|∇u\|<sup>p</sup> ≥ μ ∫ u<sup>p</sup>, forcing μ = λ<sub>1</sub> and R(u, v) ≡ 0 so u = c v without any linear superposition. Beyond λ<sub>1</sub>, whether all p-Laplacian eigenvalues are captured by variational minimax levels remains open.

**Wikipedia:** [P-Laplacian](https://en.wikipedia.org/wiki/P-Laplacian). It says: “In mathematics, the p-Laplacian, or the p-Laplace operator, is a quasilinear elliptic partial differential operator of 2nd order. It is a nonlinear generalization of the Laplace operator, where p is allowed to range over 1&lt;p&lt;∞.”

**Sources:**

- Allegretto &amp; Huang, A Picone's Identity for the p-Laplacian and Applications (1998)
- Lindqvist, On the Equation div(\|∇u\|<sup>p−2</sup>∇u) + λ\|u\|<sup>p−2</sup>u = 0 (1990)

### Zero boundary extension makes every bounded open set's spectrum discrete

**Remember:** Extending H<sup>1</sup><sub>0</sub>(Ω) by zero into a ball gives Rellich compactness and discrete Dirichlet spectrum on any open Ω.

*Rules out counterexamples.* Rank \#8016. MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 46E35. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Dirichlet Laplacian on an open set Ω uses the energy ∫\|∇u\|² on H¹₀(Ω), the closure of smooth compactly supported functions. Every function in H¹₀(Ω) extends by zero to a finite-energy function on a large ball.

**Problem.** For every bounded open set Ω ⊂ ℝⁿ, however rough its boundary, the Dirichlet Laplacian has purely discrete spectrum. The Neumann Laplacian on a bounded open set can have essential spectrum, a part that is not isolated eigenvalues of finite multiplicity.

**How the definition helps.** Extension by zero puts H¹₀(Ω) inside H¹₀ of a ball, and Rellich's theorem makes that space embed compactly into L². The quoted lemma turns this compact embedding into discrete spectrum. Neumann functions have no such extension, and bounded rooms-and-passages domains, chains of shrinking rooms joined by thin passages, have essential Neumann spectrum (Hempel, Seco and Simon).

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “On the other hand, for the Neumann Laplacian there is an essential spectrum unless cusps shrinks at infinity faster than the negative exponent (so the finiteness of the volume is not sufficient).”

**Paper or page:** [Pleijel nodal domain theorem in non-smooth setting](https://arxiv.org/abs/2307.13983). It says: “Let us suppose that W<sup>1,2</sup><sub>0</sub>(Ω)↪︎L²(Ω) with compact inclusion. Then −Δ<sub>D</sub> has discrete spectrum, i.e. the eigenvalues form a diverging sequence (counted with multiplicity)”

**Sources:**

- [R. Hempel, L. A. Seco and B. Simon, The essential spectrum of Neumann Laplacians on some bounded singular domains, Journal of Functional Analysis 102 (1991)](https://doi.org/10.1016/0022-1236(91)90130-w)

### Nodal-domain first eigenvalues give Pleijel's asymptotic nodal bound

**Remember:** Applying Faber–Krahn on each nodal domain D<sub>j</sub> with λ<sub>1</sub>(D<sub>j</sub>) = λ<sub>k</sub> bounds nodal counts below (4/j<sup>2</sup>)k.

*True by definition.* Rank \#8530. MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 35P15, 35B05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A nodal domain of an eigenfunction is a connected component of the open set where the eigenfunction is not zero. For any open set D, λ₁(D) is the least Rayleigh quotient ∫\|∇u\|²/∫u² over nonzero u in H¹₀(D). Here H¹₀(D) holds the finite-energy functions with zero boundary values, and D needs no smooth boundary.

**Problem.** On a bounded open set in the plane, an eigenfunction for λₖ has at most about 0.69k nodal domains for large k. Precisely, the limsup of that number divided by k is at most 4/j², where j ≈ 2.405 is the first zero of the Bessel function J₀.

**How the definition helps.** Restricted to a nodal domain D, an eigenfunction for λₖ is a test function in H¹₀(D), so λ₁(D) ≤ λₖ. The Faber–Krahn inequality λ₁(D) ≥ πj²/\|D\| then gives \|D\| ≥ πj²/λₖ for every nodal domain, however rough. Adding over the nodal domains bounds their number by \|Ω\|λₖ/(πj²), and Weyl's law λₖ ∼ 4πk/\|Ω\| gives 4k/j². The real work sits in Faber–Krahn and Weyl's law, while the variational definition removes any need for smooth nodal lines.

**Paper or page:** [Pleijel nodal domain theorem in non-smooth setting](https://arxiv.org/abs/2307.13983). It says: “In particular, for every k ∈ ℕ large enough every Dirichlet (resp. Neumann) eigenfunction of eigenvalue λ<sub>k</sub><sup>D</sup>(Ω) (resp. λ<sub>k</sub><sup>N</sup>(Ω)) in any Ω bounded open set (resp. uniform domain) has less than k nodal domains.”

**Sources:**

- [Å. Pleijel, Remarks on Courant's nodal line theorem, Communications on Pure and Applied Mathematics 9 (1956)](https://doi.org/10.1002/cpa.3160090324)

### Leray–Hopf weak solutions give global existence for 3D Navier–Stokes

**Remember:** Weak divergence-free velocities obeying the energy dissipation inequality exist globally for any L² initial flow.

*Makes the theorem clean to state or prove.* Rank \#894. MSC 35Q30 (Navier-Stokes equations), 35D30, 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Leray solution of the unforced Navier–Stokes equations on ℝ³ with viscosity ν is a divergence-free field u that solves them against smooth divergence-free test fields. Its energy ‖u(t)‖₂² stays bounded, ∇u is square-integrable in space and time, and u attains its initial velocity strongly in L². It obeys the energy inequality ‖u(t)‖₂² + 2ν∫ₛᵗ‖∇u(τ)‖₂²dτ ≤ ‖u(s)‖₂² for s = 0, for almost every s &gt; 0, and for every t ≥ s.

**Problem.** Every divergence-free initial velocity in L²(ℝ³) admits a global Leray weak solution of the unforced three-dimensional Navier–Stokes equations.

**How the definition helps.** Approximate solutions obey uniform energy bounds, and these bounds are all the definition asks for, so limits of approximations qualify. Leray’s compactness argument passes to the limit in the nonlinear term.

**Wikipedia:** [Navier–Stokes existence and smoothness](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness). It says: “He also proved the existence of so-called weak solutions to the Navier–Stokes equations, which may not satisfy the equations pointwise but do satisfy them in mean value.”

**Sources:**

- [J. Leray, Sur le mouvement d'un liquide visqueux emplissant l'espace, Acta Mathematica 63 (1934) 193–248](https://doi.org/10.1007/BF02547354)

### The inverse scattering transform linearizes soliton PDEs into trivial evolution

**Remember:** Mapping u(x, t) to its Lax spectral scattering data makes time evolution linear, then Gel'fand–Levitan recovers u.

*Makes the theorem clean to state or prove.* Rank \#2155. MSC 35Q51 (Soliton equations), 35Q53, 37K15. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The inverse scattering transform (nonlinear Fourier transform) maps an initial profile u(x, 0) of an integrable PDE to the scattering data (reflection coefficient, bound-state eigenvalues, and norming constants) of an associated linear spectral problem, evolves that data linearly in time, and reconstructs u(x, t) via a linear integral equation.

**Problem.** Initial value problems for KdV, 1D cubic NLS, and sine-Gordon with rapidly decaying data reduce to solving two linear ODEs and one linear integral equation, decomposing generic solutions into finitely many elastic solitons plus dispersive radiation.

**How the definition helps.** Changing variables from the nonlinear field u to the spectral data of its Lax operator straightens the nonlinear flow into decoupled exponential phase factors, just as the Fourier transform diagonalizes constant-coefficient linear PDEs. The hard work goes into solving the direct/inverse scattering bijection and proving Fredholm solvability of the Gel'fand–Levitan–Marchenko equation.

**Wikipedia:** [Inverse scattering transform](https://en.wikipedia.org/wiki/Inverse_scattering_transform). It says: “Using a pair of differential operators, a 3-step algorithm may solve nonlinear differential equations; the initial solution is transformed to scattering data (direct scattering transform), the scattering data evolves forward in time (time evolution), and the scattering data reconstructs the solution forward in time (inverse scattering transform).”

**Sources:**

- M. J. Ablowitz and P. A. Clarkson, Solitons, Nonlinear Evolution Equations and Inverse Scattering (1991)

### The Lax pair makes Korteweg–de Vries preserve every Schrödinger eigenvalue

**Remember:** Writing KdV as dL/dt = \[B, L\] with L = −∂ₓ² + u keeps L's spectrum constant, yielding infinitely many invariants.

*True by definition.* Rank \#4770. MSC 35Q53 (KdV equations (Korteweg-de Vries equations)), 37K10. arXiv math.AP, nlin.SI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lax pair for an evolution equation is a pair of operators L and B, built from the solution u. The equation must be equivalent to the Lax equation dL/dt = \[B, L\], where \[B, L\] = BL − LB. For the Korteweg–de Vries equation (KdV), L = −∂ₓ² + u is the Schrödinger operator with potential u, and B is a third-order skew-adjoint operator.

**Problem.** If u solves KdV, the eigenvalues of −∂ₓ² + u(t) do not depend on t. For ∂ₜu − 6u∂ₓu + ∂ₓ³u = 0, the soliton −2κ² sech²(κ(x − 4κ²t)) has the single eigenvalue −κ², which fixes its speed 4κ².

**How the definition helps.** The Lax equation gives L(t) = U(t)L(0)U(t)⁻¹, where dU/dt = BU, and U(t) is unitary because B is skew-adjoint. Unitarily equivalent operators have the same eigenvalues, so the eigenvalues of L(t) stay fixed. The work goes into choosing B so that \[B, L\] is multiplication by a function, which makes the Lax equation equal to KdV.

**Wikipedia:** [Korteweg–De Vries equation](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_equation). It says: “It can be shown that due to this Lax formulation that in fact the eigenvalues do not depend on t.”

**Sources:**

- [P. D. Lax, Integrals of nonlinear equations of evolution and solitary waves, Comm. Pure Appl. Math. 21 (1968) 467–490](https://doi.org/10.1002/cpa.3160210503)

### Schrödinger-admissible pairs give scale-invariant Strichartz spacetime estimates

**Remember:** Pairs (q, r) with 2/q + d/r = d/2 (except (2, ∞, 2)) match scaling to bound L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub> norms by L² data.

*Makes the theorem clean to state or prove.* Rank \#5197. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35Q41, 42B37. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Take exponents q and r with 2 ≤ q, r ≤ ∞. The pair (q, r) is Schrödinger-admissible in dimension d when 2/q + d/r = d/2 and (q, r, d) ≠ (2, ∞, 2). The mixed norm for (q, r) of a function u(t, x) is the L<sup>q</sup> norm in time of its Lʳ norm in space.

**Problem.** For every admissible pair (q, r), the mixed norm of the free Schrödinger wave with data u₀ is at most C‖u₀‖ in L². The solution of the forced equation with zero data obeys the matching estimate for any two admissible pairs, with dual exponents on the forcing.

**How the definition helps.** Under the scaling of free waves, the mixed norm scales like the L² norm of the data exactly when 2/q + d/r = d/2. So no such estimate can hold off this line, and the definition names exactly the candidates. On the line, one TT\* duality argument combines dispersive decay with L² conservation for every pair. Only the endpoint q = 2 needs the separate Keel–Tao argument.

**Wikipedia:** [Strichartz estimate](https://en.wikipedia.org/wiki/Strichartz_estimate). It says: “Let q and r be real numbers satisfying 2 ≤ q, r ≤ ∞; 2/q + d/r = d/2; and (q,r,d) ≠ (2,∞,2).”

**Sources:**

- [R. S. Strichartz, Restrictions of Fourier transforms to quadratic surfaces and decay of solutions of wave equations, Duke Math. J. 44 (1977) 705–713](https://doi.org/10.1215/s0012-7094-77-04430-1)
- [M. Keel and T. Tao, Endpoint Strichartz estimates, Amer. J. Math. 120 (1998) 955–980](https://doi.org/10.1353/ajm.1998.0039)

### Kantorovich couplings relax nonlinear optimal transport into linear programming

**Remember:** Replacing transport maps T by joint probability couplings γ(x, y) turns Monge's nonconvex problem into a linear program.

*Makes the theorem clean to state or prove.* Rank \#4395. MSC 35Q90 (PDEs in connection with mathematical programming), 49Q22, 90C05. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Monge–Kantorovich optimal transport problem minimizes the linear functional ∬ c(x, y) dγ(x, y) over all joint probability measures γ whose marginals equal μ and ν, relaxing Monge's requirement that mass move by a deterministic map T\#μ = ν.

**Problem.** Kantorovich duality: a minimizing coupling always exists by weak compactness, and its optimal cost equals the supremum of ∫ φ dμ + ∫ ψ dν over dual potentials satisfying φ(x) + ψ(y) ≤ c(x, y) (yielding Benamou–Brenier's convex fluid-PDE formulation for c = \|x − y\|²).

**How the definition helps.** Allowing mass to split converts a nonlinear, nonconvex pushforward constraint T\#μ = ν into a convex linear constraint on measures, immediately unlocking weak-\* compactness and linear-programming duality. The hard work is proving that optimal couplings concentrate on a single gradient map y = ∇φ(x) (Brenier's theorem).

**Wikipedia:** [Transportation theory (mathematics)](https://en.wikipedia.org/wiki/Transportation_theory_%28mathematics%29). It says: “In mathematics and economics, transportation theory or transport theory is a name given to the study of optimal transportation and allocation of resources. Consequently, the problem as it is stated is sometimes known as the Monge–Kantorovich transportation problem.”

**Sources:**

- C. Villani, Optimal Transport: Old and New (2009)

### Critical Sobolev regularity gives small-data global NLS scattering

**Remember:** The scale-invariant exponent σ = d/2 − 2/(p − 1) balances linear dispersion and nonlinearity for global scattering.

*Makes the theorem clean to state or prove.* Rank \#4396. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B33, 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The critical regularity of the equation i∂ₜu + Δu = ±\|u\|ᵖ⁻¹u in dimension d is σ = d/2 − 2/(p − 1). It is the one Sobolev exponent whose homogeneous norm is unchanged by the scaling that maps solutions to solutions. That scaling multiplies u by λ to the power 2/(p − 1) and replaces (t, x) by (λ²t, λx).

**Problem.** If the data is small in the homogeneous Sobolev space of order σ, the solution exists for all time and scatters to a free wave. This holds at least for 0 ≤ σ ≤ 1.

**How the definition helps.** Critical Strichartz norms carry no power of the length of the time interval. So the contraction runs on the whole time line once the free wave is small in them, which small critical data ensures. The finite global Strichartz norm then makes the Duhamel integral converge as t → ∞, which is scattering.

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “(Small-data global existence) There exists η₀=η₀(d,p) such that if ‖u₀‖²\_(Ḣ^(s<sub>c</sub>)<sub>x</sub>(ℝᵈ)) &lt; η₀, then u is global and scatters”

**Sources:**

- [T. Cazenave and F. B. Weissler, The Cauchy problem for the critical nonlinear Schrödinger equation in Hˢ, Nonlinear Anal. 14 (1990) 807–836](https://doi.org/10.1016/0362-546X(90)90023-A)

### Ground-state mass sets the sharp blow-up threshold for mass-critical NLS

**Remember:** The positive radial ground state Q of ΔQ − Q + Q<sup>1+4/d</sup> = 0 gives the exact L² mass separating global flow and blow-up.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6561. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B44, 35A23. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The ground state Q of the mass-critical Schrödinger equation is the positive radial solution in H¹(ℝᵈ) of ΔQ − Q + Q¹⁺⁴ᐟᵈ = 0. Its mass is its L² norm ‖Q‖₂.

**Problem.** Take the focusing mass-critical equation i∂ₜu + Δu + \|u\|⁴ᐟᵈu = 0. Every solution with data u₀ in H¹ and ‖u₀‖₂ &lt; ‖Q‖₂ exists for all time, and some solution with mass exactly ‖Q‖₂ blows up.

**How the definition helps.** Weinstein proved that Q attains the sharp constant in the Gagliardo–Nirenberg inequality ∫\|u\|²⁺⁴ᐟᵈ ≤ C‖∇u‖₂²‖u‖₂⁴ᐟᵈ, so C = (1 + 2/d)/‖Q‖₂⁴ᐟᵈ. So the energy E(u) = ½‖∇u‖₂² − (d/(2d + 4))∫\|u\|²⁺⁴ᐟᵈ is at least ½‖∇u‖₂²(1 − (‖u‖₂/‖Q‖₂)⁴ᐟᵈ). Mass below ‖Q‖₂ thus makes the conserved energy bound the H¹ norm, and the local theory then gives global existence. The solution that blows up is the pseudo-conformal transform of the soliton exp(it)Q.

**Paper or page:** [Global well-posedness and scattering of the two dimensional cubic focusing nonlinear Schrödinger system](https://arxiv.org/abs/2202.10757v1). It says: “∀ u⃗ ∈ (H¹ₓ)ᴺ, we have N(u⃗) ≤ (2(2N−1)/N) ‖Q‖\_(L²)<sup>(−2)</sup> ‖∇ₓu⃗‖²\_(L²ₓl²) ‖u⃗‖²\_(L²ₓl²), the equality holds at the positive radial function”

**Sources:**

- [M. I. Weinstein, Nonlinear Schrödinger equations and sharp interpolation estimates, Comm. Math. Phys. 87 (1983) 567–576](https://doi.org/10.1007/BF01208265)

### Total variation regularization denoises images while preserving sharp edges

**Remember:** Penalizing the L¹ gradient total variation ∫\|∇u\| instead of ∫\|∇u\|² admits jump discontinuities so edges stay sharp.

*Makes the theorem clean to state or prove.* Rank \#7063. MSC 35Q68 (PDEs in connection with computer science), 49Q20, 68U10. arXiv math.AP, cs.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Rudin–Osher–Fatemi (ROF) total variation denoising model minimizes E(u) = TV(u) + (λ/2)‖u − f‖₂² over functions u of bounded variation (BV), where TV(u) = ∫\|Du\| is the total variation measure of the distributional gradient.

**Problem.** Because BV(Ω) embeds compactly into L¹(Ω) and allows jump discontinuities along curves, the ROF functional has a unique convex minimizer whose Euler–Lagrange PDE −div(∇u/\|∇u\|) + λ(u − f) = 0 removes noise while keeping sharp object boundaries.

**How the definition helps.** Relaxing H¹ to BV replaces quadratic penalty \|∇u\|² (which forbids jumps with infinite energy) by 1-homogeneous \|Du\|, whose coarea formula penalizes only boundary perimeter times jump height. The hard work moves to defining the singular flux ∇u/\|∇u\| on flat regions via Anzellotti duality and primal-dual solvers.

**Wikipedia:** [Total variation denoising](https://en.wikipedia.org/wiki/Total_variation_denoising). It says: “According to this principle, reducing the total variation of the signal—subject to it being a close match to the original signal—removes unwanted detail whilst preserving important details such as edges. The concept was pioneered by L. I. Rudin, S. Osher, and E. Fatemi in 1992 and so is today known as the ROF model.”

**Sources:**

- L. I. Rudin, S. Osher, and E. Fatemi, Nonlinear total variation based noise removal algorithms, Physica D (1992)

### Bäcklund transformations generate multi-solitons algebraically from vacua

**Remember:** First-order differential Bäcklund links with a spectral parameter turn zero solutions into N-solitons via permutability.

*Makes the theorem clean to state or prove.* Rank \#5198. MSC 35Q51 (Soliton equations), 35A30, 37K35. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Bäcklund transformation is a coupled first-order PDE system relating two functions u and v (usually with a spectral parameter λ) whose compatibility condition forces u and v separately to solve second- or higher-order nonlinear PDEs; when both solve the same PDE, it is an auto-Bäcklund transformation.

**Problem.** Applying an auto-Bäcklund transformation to the trivial vacuum u = 0 integrates directly to the one-soliton solution, and Bianchi's permutability theorem combines two transformations algebraically to generate explicit N-soliton families without further integration.

**How the definition helps.** Dropping the order from a nonlinear higher-order PDE to compatible first-order equations turns generating new solutions into elementary quadrature, and commutativity of two parameter steps eliminates derivatives completely. The hard work is discovering the Bäcklund pair for a given PDE.

**Wikipedia:** [Bäcklund transform](https://en.wikipedia.org/wiki/B%C3%A4cklund_transform). It says: “A Bäcklund transform is typically a system of first order partial differential equations relating two functions, and often depending on an additional parameter. It implies that the two functions separately satisfy partial differential equations, and each of the two functions is then said to be a Bäcklund transformation of the other.”

**Sources:**

- C. Rogers and W. K. Schief, Bäcklund and Darboux Transformations (2002)

### Divergence-free test fields let de Rham reconstruct Navier–Stokes pressure

**Remember:** Testing momentum only against divergence-free fields hides pressure so de Rham recovers it uniquely up to time.

*True by definition.* Rank \#8017. MSC 35Q30 (Navier-Stokes equations), 35D30, 76D05. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A weak solution of incompressible Navier–Stokes or Euler flow need only satisfy the momentum equation after integration against smooth, compactly supported, divergence-free test fields. Every gradient integrates to zero against such fields, so the pressure is absent from the definition.

**Problem.** On a connected domain, every weak solution in this sense has a pressure distribution p that makes the full momentum equation hold. This pressure is unique up to a function of time.

**How the definition helps.** After integrating in time, the momentum equation without the pressure leaves a distribution G that vanishes on every divergence-free test field. De Rham's theorem says exactly that such a G is a gradient, so the weaker definition loses nothing. The work moves into de Rham's theorem, whose proof uses the Poincaré lemma for currents or the Nečas inequality.

**Paper or page:** [On the existence of distributional potentials](https://arxiv.org/abs/2102.09976). It says: “Let G=(G₁,…,Gₙ)∈𝒟′(Ω)ⁿ, and suppose that ⟨G,φ⟩=0 (φ∈𝒟(Ω)ⁿ, div φ=0). Then there exists a distribution F∈𝒟′(Ω) such that grad F=G.”

**Sources:** none listed.

### Potential vorticity reduces rotating stratified atmospheres to scalar advection

**Remember:** At small Rossby number, geostrophic balance collapses 3D stratified flow to advecting scalar potential vorticity.

*Makes the theorem clean to state or prove.* Rank \#5199. MSC 35Q86 (PDEs in connection with geophysics), 76U05, 86A10. arXiv physics.ao-ph, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In quasi-geostrophic geophysical fluid dynamics, potential vorticity q = Δ<sub>h</sub> ψ + ∂<sub>z</sub>((f₀²/N²)∂<sub>z</sub> ψ) + βy is the single scalar quantity combining relative vorticity, planetary rotation, and vertical stratification from a streamfunction ψ.

**Problem.** Inviscid quasi-geostrophic flow satisfies pure material transport ∂<sub>t</sub> q + (∇<sub>h</sub><sup>⊥</sup> ψ · ∇<sub>h</sub>)q = 0, so inverting the 3D elliptic operator for ψ from q reconstructs the entire balanced velocity, pressure, and temperature fields and yields global well-posedness.

**How the definition helps.** Expanding around exact geostrophic and hydrostatic balance filters out fast inertia-gravity waves and collapses five coupled 3D primitive fields into one transported scalar with an invertible elliptic operator. The hard work goes into boundary surface quasi-geostrophic (SQG) fronts where q lives on the 2D boundary.

**Wikipedia:** [Potential vorticity](https://en.wikipedia.org/wiki/Potential_vorticity). It says: “In fluid mechanics, potential vorticity (PV) is a quantity which is proportional to the dot product of vorticity and stratification. This quantity, following a parcel of air or water, can only be changed by diabatic or frictional processes.”

**Sources:**

- J. Pedlosky, Geophysical Fluid Dynamics (1987)

### Topological winding protects sine-Gordon kinks as relativistic solitons

**Remember:** Discrete vacua φ ∈ 2πℤ give sine-Gordon waves a conserved integer winding charge, preventing kinks from dispersing.

*True by definition.* Rank \#8531. MSC 35Q51 (Soliton equations), 35L71. arXiv nlin.SI, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The sine-Gordon equation is the relativistic nonlinear wave PDE φ<sub>tt</sub> − φ<sub>xx</sub> + sin φ = 0, whose finite-energy solutions approach integer multiples of 2π at x → ±∞ and carry the topological charge Q = (φ(+∞) − φ(−∞))/(2π) ∈ ℤ.

**Problem.** Every finite-energy solution with Q = ±1 has energy strictly bounded below by the static kink energy E ≥ 8, making the explicit kink φ(x) = 4 arctan(e<sup>x</sup>) a topologically protected Lorentz-boostable soliton.

**How the definition helps.** Completing the square in the static energy ∫(½φ<sub>x</sub>² + 1 − cos φ) dx writes it as ½∫(φ<sub>x</sub> ∓ 2 sin(φ/2))² dx ± \[−4 cos(φ/2)\], so the boundary winding number fixes the exact minimum and gives a first-order kink ODE. The hard work goes into asymptotic stability of multi-kink and breather collisions.

**Wikipedia:** [Sine-Gordon equation](https://en.wikipedia.org/wiki/Sine-Gordon_equation). It says: “The sine-Gordon equation is a second-order nonlinear partial differential equation for a function φ dependent on two variables typically denoted x and t, involving the wave operator and the sine of φ. Among well-known integrable PDEs, the sine-Gordon equation is the only relativistic system due to its Lorentz invariance.”

**Sources:**

- N. Manton and P. Sutcliffe, Topological Solitons (2004)

### The Vakhitov–Kolokolov slope dQ/dω &lt; 0 decides solitary-wave stability

**Remember:** Checking the single derivative dQ/dω &lt; 0 of solitary-wave charge rules out unstable eigenvalues and yields stability.

*Makes the theorem clean to state or prove.* Rank \#9922. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B35, 35C08. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a family of solitary waves exp(−iωt)φ(ω) of the equation i∂ₜu = −∂ₓ²u + g(\|u\|²)u. Its charge Q(ω) = ½∫\|φ(ω)\|² is one real function of the frequency ω. The Vakhitov–Kolokolov condition is dQ/dω &lt; 0.

**Problem.** If dQ/dω &lt; 0 at ω, the linearization at the solitary wave has no spectrum in the right half-plane. Under general conditions the wave is then also orbitally stable, by Grillakis, Shatah and Strauss.

**How the definition helps.** The linearized energy has one negative direction, and the sign of dQ/dω decides whether fixing the charge removes it. For a pure power nonlinearity, each φ(ω) is a rescaled ground state, and Q(ω) is a power of \|ω\|. So the sign is read off at once: in one dimension the waves are stable for p &lt; 5 and unstable for p &gt; 5.

**Wikipedia:** [Vakhitov–Kolokolov stability criterion](https://en.wikipedia.org/wiki/Vakhitov%E2%80%93Kolokolov_stability_criterion). It says: “Namely, if this condition is satisfied at a particular value of ω, then the linearization at the solitary wave with this ω has no spectrum in the right half-plane.”

**Sources:**

- [A. A. Kolokolov, Stability of the dominant mode of the nonlinear wave equation in a cubic medium, J. Appl. Mech. Tech. Phys. 14 (1973) 426–428](https://doi.org/10.1007/BF00850963)
- [M. Grillakis, J. Shatah and W. Strauss, Stability theory of solitary waves in the presence of symmetry, I, J. Funct. Anal. 74 (1987) 160–197](https://doi.org/10.1016/0022-1236(87)90044-9)

### Bounded vorticity gives unique global weak solutions of 2D Euler flow

**Remember:** Keeping vorticity curl u in L∞ makes 2D velocity log-Lipschitz, yielding Yudovich's unique global weak flow.

*Makes the theorem clean to state or prove.* Rank \#9012. MSC 35Q31 (Euler equations), 76B03, 35A02. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Yudovich solution of two-dimensional Euler flow is a weak solution whose vorticity, the curl of the velocity, stays bounded.

**Problem.** For every initial velocity in H¹(ℝ²) with bounded vorticity, planar Euler flow has exactly one global weak solution that stays in H¹ with bounded vorticity. Each Lᵖ norm of its vorticity stays at most its initial value.

**How the definition helps.** Bounded vorticity makes the velocity u log-Lipschitz: \|u(x) − u(y)\| ≤ C\|x − y\| log(1/\|x − y\|) for nearby points x and y. The modulus r log(1/r) satisfies Osgood's condition, so particle paths are unique. An energy estimate for the difference of two solutions uses Lᵖ bounds on ∇u that grow like p, and closes after optimizing p. Existence follows because smooth approximations keep their vorticity bounds.

**Paper or page:** [Stability analysis of two-dimensional ideal flows with applications to viscous fluids and plasmas](https://arxiv.org/abs/2305.10148). It says: “there is a unique solution u<sup>ε</sup> to (Euler\*) on \[0,T\] enjoying the bounds u<sup>ε</sup> ∈ C(\[0,T\]; H¹(ℝ²)), curl u<sup>ε</sup> ∈ L∞(\[0,T\]; L∞(ℝ²)), uniformly in ε.”

**Sources:**

- [V. I. Yudovich, Non-stationary flow of an ideal incompressible liquid, USSR Computational Mathematics and Mathematical Physics 3 (1963), 1407–1456](https://doi.org/10.1016/0041-5553(63)90247-7)

### The 4D Hodge star makes vacuum Maxwell equations manifestly conformally invariant

**Remember:** Writing Maxwell as dF = 0, d(⋆F) = 0 uses only ⋆ on middle 2-forms, which is unchanged by rescaling the 4D metric.

*True by definition. Confidence: medium.* Rank \#10644. MSC 35Q61 (Maxwell equations), 58A10, 78A25. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let g be the metric of an oriented four-dimensional spacetime. The Hodge star of g sends each 2-form β to the 2-form ⋆β with α∧⋆β = ⟨α,β⟩ vol for every 2-form α. Here ⟨α,β⟩ is the inner product of 2-forms and vol is the volume form, both taken from g.

**Problem.** Let a 2-form F solve the vacuum Maxwell equations dF = 0 and d⋆F = 0 for a four-dimensional spacetime metric g. Then F also solves them for λ²g, for every smooth positive function λ.

**How the definition helps.** The metric enters the equations only through ⋆. Rescaling g by λ² scales the inner product on 2-forms by 1/λ⁴ and the volume form by λ⁴, so ⋆ on 2-forms does not change. The exterior derivative d uses no metric, so both equations are unchanged.

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “the (dual) Hodge star operator ⋆ is a linear transformation from the space of 2-forms to the space of (4 − 2)-forms defined by the metric in Minkowski space (in four dimensions even by any metric conformal to this metric)”

**Sources:** none listed.

### Slotboom variables symmetrize semiconductor drift–diffusion into elliptic PDEs

**Remember:** Writing carrier currents via exponential Slotboom variables turns Poisson–drift–diffusion into self-adjoint elliptic PDEs.

*Makes the theorem clean to state or prove.* Rank \#5200. MSC 35Q81 (PDEs in connection with semiconductor devices), 35K57, 78A35. arXiv math.AP, physics.app-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The semiconductor drift–diffusion (van Roosbroeck) system couples convection–diffusion equations ∂<sub>t</sub> n = div(D<sub>n</sub> ∇n − μ<sub>n</sub> n∇V) − R for electrons and holes to Poisson's equation −εΔV = q(p − n + C); introducing Slotboom variables u = n e<sup>−V/V<sub>T</sub></sup> writes the flux purely as D<sub>n</sub> e<sup>V/V<sub>T</sub></sup> ∇u.

**Problem.** In Slotboom variables, stationary drift–diffusion equations become self-adjoint divergence-form elliptic operators obeying maximum principles, yielding global existence, nonnegativity of carrier densities, and exponential convergence to thermal equilibrium.

**How the definition helps.** Factoring out the Boltzmann exponential e<sup>V/V<sub>T</sub></sup> absorbs electric drift completely into a positive diffusion weight, eliminating first-order advection terms so elliptic comparison and free-energy dissipation hold directly. The hard work goes into handling degenerate mobility, nonlinear recombination, and sharp p–n junction layers.

**Wikipedia:** [Convection–diffusion equation](https://en.wikipedia.org/wiki/Convection%E2%80%93diffusion_equation). It says: “The convection–diffusion equation is a parabolic partial differential equation that combines the diffusion and convection (advection) equations. Depending on context, the same equation can be called the advection–diffusion equation, drift–diffusion equation, or (generic) scalar transport equation.”

**Sources:**

- P. A. Markowich, C. A. Ringhofer, and C. Schmeiser, Semiconductor Equations (1990)

### Thermal flux relaxation turns infinite-speed heat diffusion into causal damped waves

**Remember:** Adding a relaxation term τ∂<sub>t</sub> q + q = −k∇T replaces the parabolic heat PDE by a hyperbolic telegraph PDE with finite speed.

*Rules out counterexamples.* Rank \#10301. MSC 35Q79 (PDEs in connection with classical thermodynamics and heat transfer), 35L10, 80A19. arXiv math-ph, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Cattaneo–Vernotte law modifies Fourier's heat conduction law by adding a positive thermal relaxation time τ &gt; 0: τ∂<sub>t</sub> q + q = −k∇T, coupled to energy balance c∂<sub>t</sub> T + div q = 0.

**Problem.** Eliminating the heat flux q yields the damped wave (telegraph) equation τc∂<sub>t</sub>² T + c∂<sub>t</sub> T = kΔT, restoring finite thermal propagation speed √(k/(τc)) compatible with relativistic causality while approaching the heat equation as τ → 0.

**How the definition helps.** Introducing a tiny time-derivative inertia τ∂<sub>t</sub> q changes the principal symbol from parabolic to strictly hyperbolic, cutting off the heat kernel's instantaneous Gaussian tail without altering long-time diffusive decay. The hard work lies in proving causal stability for fully nonlinear relativistic fluid-heat theories like Israel–Stewart.

**Wikipedia:** [Relativistic heat conduction](https://en.wikipedia.org/wiki/Relativistic_heat_conduction). It says: “In special (and general) relativity, the usual heat equation for non-relativistic heat conduction must be modified, as it leads to faster-than-light signal propagation. Any reasonable relativistic model for heat conduction must also be stable, in the sense that differences in temperature propagate both slower than light and are damped over time”

**Sources:**

- D. Jou, J. Casas-Vázquez, and G. Lebon, Extended Irreversible Thermodynamics (2010)

### Regular singular weights let Fuchsian PDEs be solved by convergent power series

**Remember:** Weighting normal derivatives as (t∂ₜ)ᵏ keeps singularities regular so Baouendi–Goulaouic power series converge.

*Rules out counterexamples. Confidence: medium.* Rank \#11129. MSC 35Q07 (Fuchsian PDEs), 35A10. arXiv math.AP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A linear PDE is Fuchsian of weight k along the characteristic hypersurface t = 0 if its principal time derivatives appear in the regular-singular combination t<sup>j</sup> ∂<sub>t</sub><sup>j</sup> (generalizing Frobenius's regular singular operator z²u″ + p(z)zu′ + q(z)u = 0) with analytic coefficients and spatial derivatives accompanied by at least one factor of t.

**Problem.** Baouendi–Goulaouic theorem: when no positive integer is a root of the Fuchsian indicial polynomial, a Fuchsian PDE with analytic coefficients admits a unique analytic solution near t = 0 with prescribed Cauchy data up to order k − 1.

**How the definition helps.** Pairing each time derivative ∂<sub>t</sub> with a vanishing factor t matches the scaling of t<sup>m</sup> so the leading operator acts diagonally on power-series terms via the indicial polynomial, preventing factorial divergence. The hard work goes into majorant estimates controlling the spatial derivatives in a shrinking complex neighborhood.

**Wikipedia:** [Frobenius method](https://en.wikipedia.org/wiki/Frobenius_method). It says: “The Frobenius method enables one to create a power series solution to such a differential equation, provided that p(z) and q(z) are themselves analytic at 0 or, being analytic elsewhere, both their limits at 0 exist (and are finite).”

**Sources:**

- M. S. Baouendi and C. Goulaouic, Cauchy problems with characteristic initial hypersurface, Comm. Pure Appl. Math. (1973)

### The Laplace–Beltrami operator lifts elliptic PDEs and spectral theory to manifolds

**Remember:** Defining Δ<sub>g</sub> u = div<sub>g</sub>(grad<sub>g</sub> u) makes the Laplacian coordinate-invariant and formally self-adjoint on L²(M, dV<sub>g</sub>).

*True by definition.* Rank \#583. MSC 35R01 (PDEs on manifolds), 58J05, 35P05. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a Riemannian manifold (M, g), the Laplace–Beltrami operator acts on smooth functions by Δ<sub>g</sub> u = div<sub>g</sub>(∇<sub>g</sub> u) = \|g\|<sup>-1/2</sup> ∂<sub>i</sub>(\|g\|<sup>1/2</sup> g<sup>ij</sup> ∂<sub>j</sub> u).

**Problem.** On any closed Riemannian manifold, −Δ<sub>g</sub> is an elliptic, nonnegative, self-adjoint operator with discrete eigenvalues 0 = λ₀ &lt; λ₁ ≤ λ₂ → ∞ and an orthonormal L² eigenbasis, and every global harmonic function is constant.

**How the definition helps.** Building Δ<sub>g</sub> from the intrinsic metric gradient and volume-preserving divergence guarantees Green's identity ∫<sub>M</sub> (−Δ<sub>g</sub> u)v dV<sub>g</sub> = ∫<sub>M</sub> ⟨∇<sub>g</sub> u, ∇<sub>g</sub> v⟩<sub>g</sub> dV<sub>g</sub> automatically in every chart, transferring Euclidean elliptic and spectral theory straight to manifolds. The hard work moves to curvature-dependent heat kernel and eigenvalue estimates.

**Wikipedia:** [Laplace–Beltrami operator](https://en.wikipedia.org/wiki/Laplace%E2%80%93Beltrami_operator). It says: “In differential geometry, the Laplace–Beltrami operator is a generalization of the Laplace operator to functions defined on submanifolds in Euclidean space and, even more generally, on Riemannian and pseudo-Riemannian manifolds. Like the Laplacian, the Laplace–Beltrami operator is defined as the divergence of the gradient, and is a linear operator taking functions into functions.”

**Sources:**

- I. Chavel, Eigenvalues in Riemannian Geometry (1984)

### Bochner's formula links Δ\|∇u\|² to Ricci curvature for manifold Liouville theorems

**Remember:** Commuting covariant derivatives writes ½Δ\|∇u\|² = \|∇²u\|² + ⟨∇u, ∇Δu⟩ + Ric(∇u, ∇u), turning Ric ≥ 0 into gradient bounds.

*True by definition.* Rank \#3098. MSC 35R01 (PDEs on manifolds), 53C21, 35B53. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Bochner's identity on a Riemannian manifold (M, g) expresses the Laplacian of the squared gradient of any smooth function u as ½Δ\|∇u\|² = \|∇²u\|² + ⟨∇u, ∇Δu⟩ + Ric(∇u, ∇u).

**Problem.** On a closed manifold with Ric ≥ (n − 1)K &gt; 0, integrating Bochner's formula for a first eigenfunction immediately gives Lichnerowicz's lower bound λ₁ ≥ nK, and on complete manifolds with Ric ≥ 0 it yields Yau's gradient estimate and Liouville theorem.

**How the definition helps.** Applying the Ricci commutation identity to Δ(½\|∇u\|²) exposes a sum of nonnegative squares plus Ric(∇u, ∇u), so curvature lower bounds drop directly into the elliptic maximum principle or integration by parts. The hard work goes into crafting cutoff functions and Cheng–Yau local gradient bounds on noncompact manifolds.

**Wikipedia:** [Bochner's formula](https://en.wikipedia.org/wiki/Bochner%27s_formula). It says: “In mathematics, Bochner's formula is a statement relating harmonic functions on a Riemannian manifold (M,g) to the Ricci curvature. The formula is named after the American mathematician Salomon Bochner.”

**Sources:**

- P. Li, Geometric Analysis (2012)

### Moser iteration proves Harnack and Hölder regularity for rough L∞ coefficients

**Remember:** Testing −div(A∇u) = 0 with powers u<sup>β</sup> iterates Sobolev gains to L±∞, proving Harnack for rough L∞ coefficients.

*Makes the theorem clean to state or prove.* Rank \#6093. MSC 35R05 (PDEs with low regular coefficients and/or low regular data), 35B65, 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For uniformly elliptic divergence-form PDEs −div(A(x)∇u) = 0 with merely bounded measurable coefficients λI ≤ A(x) ≤ ΛI, Moser iteration tests the weak equation against cutoff powers η²u<sup>β</sup> to link L<sup>p<sub>k</sub></sup> norms across a geometric sequence p<sub>k</sub> = 2(n/(n−2))<sup>k</sup>.

**Problem.** De Giorgi–Nash–Moser theorem: every nonnegative weak solution obeys the interior Harnack inequality sup<sub>B<sub>r</sub></sub> u ≤ C inf<sub>B<sub>r</sub></sub> u (with C depending only on n, λ, Λ), which immediately implies local Hölder continuity without differentiating A.

**How the definition helps.** Using test functions u<sup>β</sup> in the weak form never differentiates the rough matrix A(x), and multiplying the Sobolev exponent gain across k → ∞ bridges L² to L∞ while John–Nirenberg on log u connects positive and negative powers. The hard work lies in the delicate bridge across β = 0 via BMO.

**Wikipedia:** [Harnack's inequality](https://en.wikipedia.org/wiki/Harnack%27s_inequality). It says: “J. Serrin (1955), and J. Moser (1961, 1964) generalized Harnack's inequality to solutions of elliptic or parabolic partial differential equations. Such results can be used to show the interior regularity of weak solutions.”

**Sources:**

- J. Moser, On Harnack's theorem for elliptic differential equations, Comm. Pure Appl. Math. (1961)

### Mean curvature flow is area's L² gradient flow, shrinking convex spheres roundly

**Remember:** Moving a hypersurface at normal speed H decreases area fastest and shrinks convex surfaces to round points.

*True by definition.* Rank \#2351. MSC 35R37 (Moving boundary problems for PDEs), 53E10, 35K93. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A smooth family of hypersurfaces M<sub>t</sub> evolves by mean curvature flow if every point moves in the normal direction with velocity equal to its mean curvature vector ∂<sub>t</sub> x = H ν = Δ<sub>M<sub>t</sub></sub> x.

**Problem.** Huisken's theorem (1984): every compact convex hypersurface in ℝ<sup>n+1</sup> (n ≥ 2) remains smooth and convex under mean curvature flow, contracting to a single point in finite time while rescaling asymptotically to a round sphere.

**How the definition helps.** By the first variation of area, d/dt Area(M<sub>t</sub>) = −∫ H² dA, making mean curvature flow the exact L² steepest descent of surface area and a geometric heat equation whose parabolic maximum principle preserves convexity and pinching. The hard work lies in classifying non-convex neckpinch singularities via Huisken's monotonicity formula.

**Wikipedia:** [Mean curvature flow](https://en.wikipedia.org/wiki/Mean_curvature_flow). It says: “Intuitively, a family of surfaces evolves under mean curvature flow if the normal component of the velocity of which a point on the surface moves is given by the mean curvature of the surface. For example, a round sphere evolves under mean curvature flow by shrinking inward uniformly”

**Sources:**

- G. Huisken, Flow by mean curvature of convex surfaces into spheres, J. Differential Geom. (1984)

### The Caffarelli–Silvestre extension turns fractional Laplacians into local PDEs

**Remember:** Minimizing ∫\|∇U\|² y¹⁻²ˢ on ℝⁿ × (0, ∞) recovers (−Δ)ˢu as the local boundary flux −c lim y¹⁻²ˢ ∂<sub>y</sub> U.

*True by definition.* Rank \#6094. MSC 35R11 (Fractional partial differential equations), 31C45. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let 0 &lt; s &lt; 1, and let y be the height in the upper half-space ℝⁿ × (0, ∞). The Caffarelli–Silvestre extension U of a function f on ℝⁿ minimizes the weighted energy ∫\|∇U\|² y¹⁻²ˢ among functions with boundary value f. The fractional Laplacian of f is a positive constant times the limit of −y¹⁻²ˢ ∂U/∂y as y → 0.

**Problem.** For a real smooth compactly supported function on Euclidean space, the integral of its product with its fractional Laplacian is nonnegative. Only the zero function gives zero.

**How the definition helps.** Integration by parts turns the integral of f times its fractional Laplacian into a positive multiple of the weighted energy of U. Zero energy forces U to be constant, and a compactly supported boundary value then vanishes. Caffarelli and Silvestre show that this matches the Fourier definition, which multiplies by \|ξ\|²ˢ.

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “The fractional Laplacian can also be defined through harmonic extensions.”

**Sources:**

- [Luis Caffarelli and Luis Silvestre, An Extension Problem Related to the Fractional Laplacian (2007).](https://doi.org/10.1080/03605300600987306)

### Bochner subordination makes every fractional heat kernel positive

**Remember:** Averaging Gaussian semigroups exp(rΔ) against an s-stable subordinator builds exp(−t(−Δ)ˢ) with positive kernel.

*True by definition. Confidence: medium.* Rank \#8532. MSC 35R11 (Fractional partial differential equations), 60G52, 47D06. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Bochner subordination writes the fractional heat semigroup exp(−t(−Δ)ˢ), 0 &lt; s &lt; 1, as an average of Gaussian heat semigroups exp(rΔ) over r ≥ 0. The weight is a probability distribution in r, the law at time t of an s-stable subordinator, which is an increasing random clock.

**Problem.** For 0 &lt; s ≤ 1 and every t &gt; 0, the fractional heat kernel, the inverse Fourier transform of exp(−t\|ξ\|²ˢ), is a positive probability density.

**How the definition helps.** An average of positive Gaussian kernels against a probability weight is a positive probability density, so positivity holds by definition. Fourier inversion shows no sign directly; the work moves into Bernstein's theorem that λ ↦ exp(−tλˢ) is the Laplace transform of a probability measure for 0 &lt; s ≤ 1. For s &gt; 1 positivity fails: exp(−\|ξ\|²ˢ) has zero second derivatives at 0, so a positive kernel would have zero variance.

**Wikipedia:** [Subordinator (mathematics)](https://en.wikipedia.org/wiki/Subordinator_%28mathematics%29). It says: “The Cauchy process can be described as a Brownian motion subject to a Lévy subordinator.”

**Sources:**

- [Salomon Bochner, Diffusion equation and stochastic processes, Proceedings of the National Academy of Sciences 35 (1949), 368–370](https://doi.org/10.1073/pnas.35.7.368)

### Complex null exponentials prove linearized Calderón conductivity injectivity

**Remember:** Choosing ζ ∈ ℂⁿ with ζ·ζ = 0 makes exp(x·ζ) harmonic so products span Fourier modes and detect conductivity perturbations.

*True by definition. Confidence: medium.* Rank \#6562. MSC 35R30 (Inverse problems for PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A complex null frequency is a vector ζ in ℂⁿ with ζ·ζ = 0. For such ζ the complex exponential exp(x·ζ) is harmonic, because its Laplacian is (ζ·ζ)exp(x·ζ).

**Problem.** Let h be bounded on a bounded domain Ω in ℝⁿ with n ≥ 2, and let ∫ h ∇u·∇v = 0 over Ω for all harmonic u and v. Then h = 0, so the map from a conductivity to its Dirichlet-to-Neumann map has an injective derivative at the constant conductivity 1.

**How the definition helps.** Gradients of two harmonic exponentials with null frequencies multiply to a plane wave exp(ix·ξ), so the hypothesis says that the Fourier transform of h vanishes. For ξ ≠ 0 and n ≥ 2, pick η ⊥ ξ with \|η\| = \|ξ\|; then ζ₁ = (η + iξ)/2 and ζ₂ = (−η + iξ)/2 are null, with ζ₁·ζ₂ = −\|ξ\|²/2. Real exponentials are never harmonic, so the complex frequencies do the work, and Fourier injectivity finishes the proof.

**Wikipedia:** [Electrical impedance tomography](https://en.wikipedia.org/wiki/Electrical_impedance_tomography). It says: “The mathematical formulation of the problem was posed by Alberto Calderón”

**Sources:**

- [Alberto P. Calderón, On an inverse boundary value problem (1980), reprinted in Computational and Applied Mathematics 25 (2006), 133–138](https://doi.org/10.1590/s0101-82052006000200002)

### The Lévy integrability condition characterizes finite nonlocal energy

**Remember:** Requiring ∫ min(1, \|h\|²)ν(h) dh &lt; ∞ is necessary and sufficient for every smooth compact test function to have finite energy.

*Makes the theorem clean to state or prove.* Rank \#3370. MSC 35R09 (Integro-partial differential equations), 47G20, 60G51. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Lévy kernel is a function ν ≥ 0 on ℝᵈ∖{0} with ∫ min(1, \|h\|²)ν(h) dh &lt; ∞. So ν may be singular at 0 as long as \|h\|²ν(h) is integrable there, and it must be integrable away from 0.

**Problem.** Let ν ≥ 0 be measurable and radial. Then ∬ (u(y) − u(x))²ν(x − y) dy dx is finite for every smooth compactly supported u if and only if ν is a Lévy kernel.

**How the definition helps.** The two parts of min(1, \|h\|²) match two bounds on ∫\|u(x + h) − u(x)\|² dx, which give the direction 'if' at once. In L² norms the bounds are \|h\|²‖∇u‖² for small h and 4‖u‖² for large h. For one nonzero bump the same integral is at least c·min(1, \|h\|²), which gives the converse. The same condition defines Lévy measures in probability, as quoted.

**Wikipedia:** [Lévy process](https://en.wikipedia.org/wiki/L%C3%A9vy_process). It says: “is a σ-finite measure called the Lévy measure of X, satisfying the property ∫\_{ℝ∖{0}} min(1,x²) Π(dx) &lt; ∞.”

**Paper or page:** [A general framework for nonlocal Neumann problems](https://arxiv.org/abs/2204.06793). It says: “Assume ν: ℝᵈ∖{0} → \[0,∞) is measurable and radial. Then the energy ∬<sub>ℝᵈℝᵈ</sub>(u(y) − u(x))²ν(x − y) dy dx is finite for every u ∈ C∞<sub>c</sub>(ℝᵈ) if and only if ν satisfies”

**Sources:**

- [A general framework for nonlocal Neumann problems, arXiv:2204.06793](https://arxiv.org/abs/2204.06793)

### Short-time heat trace asymptotics recover domain geometry from Laplacian eigenvalues

**Remember:** Expanding Z(t) = ∑ exp(−tλ<sub>k</sub>) as t → 0⁺ reads off area, perimeter, and Euler characteristic directly from the spectrum.

*Makes the theorem clean to state or prove.* Rank \#4771. MSC 35R30 (Inverse problems for PDEs), 35P20, 58J53. arXiv math.SP, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat trace of a bounded planar domain Ω with Dirichlet Laplacian eigenvalues {λ<sub>k</sub>} is Z(t) = ∑<sub>k</sub> exp(−tλ<sub>k</sub>) = ∫\_Ω K(t, x, x) dx, where K is the Dirichlet heat kernel.

**Problem.** Kac's theorem (1966): as t → 0⁺, Z(t) ∼ \|Ω\|/(4πt) − \|∂Ω\|/(8√(πt)) + χ(Ω)/6 + O(√t), so the eigenvalues uniquely determine a drum's area, perimeter, and number of holes even though Gordon–Webb–Wolpert constructed isospectral non-congruent drums.

**How the definition helps.** At tiny times t → 0⁺, Brownian motion feels only local geometry within distance √t, so replacing K by the Euclidean/half-space heat kernel extracts global geometric invariants as exact powers of t<sup>−1/2</sup>. The hard work goes into Sunada's group-theoretic isospectral constructions and wave-trace invariants.

**Wikipedia:** [Hearing the shape of a drum](https://en.wikipedia.org/wiki/Hearing_the_shape_of_a_drum). It says: “In theoretical mathematics, the conceptual problem of "hearing the shape of a drum" refers to the prospect of inferring information about the shape of a hypothetical idealized drumhead from the sound it makes when struck, i.e. from analysis of overtones. The Helmholtz equation calculates the frequencies if the shape is known. These frequencies are the eigenvalues of the Laplacian in the space.”

**Sources:**

- M. Kac, Can one hear the shape of a drum?, Amer. Math. Monthly (1966)

### Exterior sign conditions restore the fractional maximum principle

**Remember:** Requiring u ≥ 0 on all of ℝⁿ∖Ω blocks negative jumps from outside, making (−Δ)ˢu ≥ 0 force interior positivity.

*Rules out counterexamples.* Rank \#9923. MSC 35R11 (Fractional partial differential equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** For 0 &lt; s &lt; 1, the fractional Laplacian (−Δ)ˢu(x) integrates (u(x) − u(y))\|x − y\|⁻ⁿ⁻²ˢ over \|x − y\| &gt; ε, lets ε → 0 and multiplies by a positive constant. So it depends on u at every point of ℝⁿ. A supersolution in Ω must therefore be nonnegative on all of ℝⁿ∖Ω, not only on the boundary ∂Ω.

**Problem.** Let Ω be bounded and open. If (−Δ)ˢu ≥ 0 in Ω and u ≥ 0 on ℝⁿ∖Ω, then u ≥ 0 in Ω, and u &gt; 0 in Ω unless u is identically zero.

**How the definition helps.** At a negative minimum point x₀ in Ω, each difference u(x₀) − u(y) is at most 0, and it is negative outside Ω, so (−Δ)ˢu(x₀) &lt; 0. A sign on the boundary alone is not enough. In B₁, take exterior values −1 on 3 &lt; \|x\| &lt; 4 and 0 elsewhere. The solution is 0 on the sphere ∂B₁ and just outside it, but it is negative inside B₁.

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118), [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118). It says: “If (−Δ)ˢu ≥ 0 in Ω and u ≥ 0 in ℝⁿ∖Ω, then u ≥ 0 in Ω. Moreover, u&gt;0, unless u≡0.”

**Sources:**

- [The fractional Laplacian: a primer, arXiv:2310.19118](https://arxiv.org/abs/2310.19118)

### The Dirichlet-to-Neumann quadratic form links interior conductivity to boundary data

**Remember:** Equating ⟨Λ\_γ f, f⟩ with min ∫γ\|∇u\|² makes the boundary voltage-to-current map monotone in conductivity γ.

*True by definition.* Rank \#10302. MSC 35R30 (Inverse problems for PDEs), 31B20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a boundary voltage with a finite-energy extension, the boundary quadratic form is the least energy ∫γ\|∇u\|² over all such extensions u, where γ is the conductivity. It equals the usual pairing of the voltage with the outward current, conductivity times the outward normal derivative.

**Problem.** Take two bounded scalar conductivities on a smooth bounded domain, each bounded below by a positive constant. If one conductivity is at least as large almost everywhere, its boundary quadratic form is at least as large for every admissible voltage.

**How the definition helps.** A larger conductivity raises the energy of every extension, so it raises their minimum. The energy principle and integration by parts identify this minimum with the voltage–current pairing, taken weakly when the conductivity is rough.

**Wikipedia:** [Poincaré–Steklov operator](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Steklov_operator). It says: “The mapping of the surface temperature to the surface heat flux is a Poincaré–Steklov operator.”

**Sources:**

- [Bastian Harrach and Marcel Ullrich, Monotonicity-Based Shape Reconstruction in Electrical Impedance Tomography.](https://doi.org/10.1137/120886984)

### Riesz transforms factor the half Laplacian into first-order derivatives

**Remember:** Symbolically writing \|ξ\| = ∑ (−iξⱼ/\|ξ\|)(iξⱼ) factors (−Δ)<sup>1/2</sup> = ∑ Rⱼ∂ⱼ directly in Fourier variables.

*True by definition.* Rank \#10921. MSC 35R11 (Fractional partial differential equations), 42B20. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Fourier multiplier is an operator that multiplies the Fourier transform of f, taken with kernel exp(−ix·ξ), by a fixed function of ξ. The half Laplacian is the Fourier multiplier \|ξ\|. The Riesz transform Rⱼ is the Fourier multiplier −iξⱼ/\|ξ\|, defined for ξ ≠ 0.

**Problem.** For every smooth, rapidly decreasing f on ℝⁿ, the half Laplacian of f equals the sum of Rⱼ(∂ⱼf) over j.

**How the definition helps.** Composing two Fourier multipliers multiplies their functions, and the derivative ∂ⱼ is the multiplier iξⱼ. So Rⱼ∂ⱼ has multiplier (−iξⱼ/\|ξ\|)(iξⱼ) = ξⱼ²/\|ξ\|, and summing over j gives \|ξ\|. Kwaśnicki’s theorem shows that this Fourier definition agrees with the singular-integral one.

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “Summing over j recovers \|ξ\| f̂(ξ), hence the identity holds in the sense of tempered distributions.”

**Sources:**

- [M. Kwaśnicki (2017), Ten equivalent definitions of the fractional Laplace operator, Fractional Calculus and Applied Analysis 20, 7–51](https://doi.org/10.1515/fca-2017-0002)

### Enthalpy weak solutions solve the multidimensional Stefan problem globally

**Remember:** Solving ∂ₜe = Δθ distributionally with jumping enthalpy e(θ) tracks melting fronts without parametrizing surfaces.

*Makes the theorem clean to state or prove.* Rank \#8018. MSC 35R35 (Free boundary problems for PDEs), 80A22, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of the two-phase Stefan problem is a temperature θ and an enthalpy e with ∂e/∂t = Δθ as distributions. Here e = θ in the solid and e = θ + L in the liquid, with L the latent heat; 0 ≤ e ≤ L where θ = 0. The equation is in divergence form, so the free boundary does not appear in it.

**Problem.** Take a bounded domain in three dimensions, bounded initial data and a given boundary temperature. Then the Stefan problem has exactly one weak solution in this sense; the same proof works in any dimension.

**How the definition helps.** The definition never mentions the front, so existence follows by smoothing the jump in e and passing to the limit. Uniqueness uses that θ is a nondecreasing function of e, through a duality argument. The front is recovered afterwards as the set where θ = 0, possibly with a region where 0 &lt; e &lt; L.

**Wikipedia:** [Stefan problem](https://en.wikipedia.org/wiki/Stefan_problem). It says: “The paper containing Olga Oleinik's proof of the existence and uniqueness of a generalized solution for the three-dimensional Stefan problem, based on previous researches of her pupil S.L. Kamenomostskaya.”

**Sources:** none listed.

### Hybrid jump–flow conditions keep impulsive PDEs well-posed across shocks

**Remember:** Alternating PDE flow on (t<sub>k</sub>, t<sub>k+1</sub>) with jump maps I<sub>k</sub> extends mild Duhamel semigroups to impulsive systems.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9505. MSC 35R12 (Impulsive partial differential equations), 34A37, 93C30. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An impulsive (hybrid) evolution PDE alternates continuous semigroup flow u′ = Au + f(u) on intervals between impulse instants t<sub>k</sub> with instantaneous discrete jump conditions Δu(t<sub>k</sub>) = u(t<sub>k</sub>⁺) − u(t<sub>k</sub>⁻) = I<sub>k</sub>(u(t<sub>k</sub>⁻)) in the space of piecewise-continuous functions PC(\[0, T\]; X).

**Problem.** Piecewise mild solutions defined by concatenating Duhamel's formula with impulse jumps ∑<sub>t<sub>k</sub> &lt; t</sub> S(t − t<sub>k</sub>)I<sub>k</sub>(u(t<sub>k</sub>⁻)) exist uniquely and obey impulsive Grönwall stability bounds.

**How the definition helps.** Working in piecewise-continuous functions with finite left and right limits isolates singularities to discrete jump times t<sub>k</sub> so standard semigroup Duhamel contractions apply directly across the whole timeline. The hard work lies in state-dependent impulse surfaces where trajectories may beat (hit jumps infinitely often).

**Wikipedia:** [Hybrid system](https://en.wikipedia.org/wiki/Hybrid_system). It says: “A hybrid system is a dynamical system that exhibits both continuous and discrete dynamic behavior – a system that can both flow (described by a differential equation) and jump (described by a state machine, automaton, or a difference equation).”

**Sources:**

- V. Lakshmikantham, D. D. Bainov, and P. S. Simeonov, Theory of Impulsive Differential Equations (1989)

### Symbol decay in frequency makes pseudodifferential operators pseudolocal

**Remember:** Requiring \|∂ₓᵝ∂ξᵅ a\| ≤ C(1 + \|ξ\|)ᵐ⁻\|ᵅ\| ensures Op(a) never creates new singularities outside supp u.

*Rules out counterexamples.* Rank \#2802. MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 35A21. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A symbol of order m is a smooth a(x, ξ) with \|∂ₓᵝ ∂ξᵅ a\| ≤ C(1 + \|ξ\|)ᵐ⁻\|ᵅ\|. So each derivative in ξ lowers the order by one.

**Problem.** Every pseudodifferential operator T is pseudolocal: the singular support of Tu, the set where Tu is not smooth, lies inside the singular support of u.

**How the definition helps.** Up to a constant, (x − y)ᵅ times the kernel K(x, y) of T is the kernel of the operator with symbol ∂ξᵅ a, of order m − \|α\|. So K is smooth off the diagonal x = y, and splitting u near and far from each point gives the theorem. Without the gain the theorem fails: exp(ix₀·ξ) has all derivatives bounded, yet its operator translates u by x₀ and moves singularities.

**Wikipedia:** [Pseudo-differential operator](https://en.wikipedia.org/wiki/Pseudo-differential_operator). It says: “Pseudo-differential operators are pseudo-local, which means informally that when applied to a distribution they do not create a singularity at points where the distribution was already smooth.”

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume T is a ΨDO, then sing supp(Tu) ⊂ sing supp u.”

**Sources:**

- [Hörmander, L. (1965). Pseudo-differential operators. Communications on Pure and Applied Mathematics 18, 501–517.](https://doi.org/10.1002/cpa.3160180307)
- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### Bounded symbol derivatives give Calderón–Vaillancourt L² boundedness

**Remember:** Controlling all x and ξ derivatives of a ∈ S⁰₀,₀ (not just \|a\|) yields L² operator bounds via Cotlar–Stein orthogonality.

*Rules out counterexamples.* Rank \#4772. MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 47G30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The symbol class S⁰₀,₀ consists of smooth functions a(x, ξ) whose derivatives of every order in x and ξ are bounded. The operator of a is Tₐu(x) = (2π)⁻ⁿ ∫ exp(ix·ξ) a(x, ξ) û(ξ) dξ, where û is the Fourier transform of u.

**Problem.** Calderón–Vaillancourt theorem: if a ∈ S⁰₀,₀, then Tₐ is bounded on L²(ℝⁿ). Its norm is at most a constant times the largest sup norm of finitely many derivatives of a.

**How the definition helps.** Bounds on all derivatives let one cut Tₐ into phase-space pieces that are almost orthogonal, and the Cotlar–Stein lemma adds them up. A bounded symbol is not enough: exp(−ix·ξ)φ(ξ), with φ a smooth bump, sends each u to the constant (2π)⁻ⁿ∫φû. This symbol is outside S⁰₀,₀, because its ξ-derivatives grow like \|x\|.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume a∈S⁰₀,₀(ℝⁿₓ×ℝⁿ\_ξ;ℂ), then the ΨDO Tₐ is bounded in L²(ℝⁿ)”

**Sources:**

- [Calderón, A.-P.; Vaillancourt, R. (1971). On the boundedness of pseudo-differential operators. Journal of the Mathematical Society of Japan 23, 374–378.](https://doi.org/10.2969/jmsj/02320374)

### Fourier-weight Sobolev spaces make order-m ΨDOs lose exactly m derivatives

**Remember:** Defining Hˢ via ⟨D⟩ˢu ∈ L² turns order-m mapping bounds into L² boundedness of the order-0 operator ⟨D⟩ˢT⟨D⟩⁻ˢ⁻ᵐ.

*True by definition.* Rank \#5612. MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Sobolev space Hˢ(ℝⁿ) is the set of u with ⟨D⟩ˢu in L². Here ⟨D⟩ˢ multiplies the Fourier transform by (1 + \|ξ\|²) to the power s/2. So ⟨D⟩ˢ is a pseudodifferential operator of order s and an isometry from Hˢ onto L².

**Problem.** Every pseudodifferential operator T of order m maps Hˢ⁺ᵐ boundedly to Hˢ, for every real s.

**How the definition helps.** The operator ⟨D⟩ˢ T ⟨D⟩⁻ˢ⁻ᵐ is a composition of pseudodifferential operators of total order 0, so it is bounded on L². With Sobolev spaces defined by weak derivatives, only integer s is available, and derivatives must be moved past T by hand. The work went into the composition theorem and the L² bound for order zero.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume T∈Ψᵐ, then for any s∈ℝ, the mapping T: Hˢ⁺ᵐ(ℝⁿ)→Hˢ(ℝⁿ) is bounded.”

**Sources:**

- [Kohn, J. J.; Nirenberg, L. (1965). An algebra of pseudo-differential operators. Communications on Pure and Applied Mathematics 18, 269–305.](https://doi.org/10.1002/cpa.3160180121)
- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### Weyl quantization makes formal adjoints conjugate the symbol

**Remember:** Evaluating a((x + y)/2, ξ) at the symmetric midpoint gives Opʷ(a)\* = Opʷ(ā), so real symbols are self-adjoint.

*True by definition.* Rank \#9506. MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators). arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Weyl quantization turns a scalar symbol a(x,ξ) on ℝⁿ into the operator with kernel K(x,y) = (2π)⁻ⁿ∫ exp(i(x−y)·ξ)a((x+y)/2,ξ) dξ, read as an oscillatory integral. It evaluates the symbol at the midpoint (x+y)/2, which is symmetric in x and y.

**Problem.** For standard scalar symbols on Euclidean space, taking the formal adjoint in Weyl quantization conjugates the symbol.

**How the definition helps.** The adjoint kernel is the conjugate of K(y,x), and both the conjugation and the swap reverse the phase, while the midpoint stays fixed. What remains is the kernel of the conjugate symbol, checked on smooth rapidly decreasing functions.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “(aʷ(x, hD)u, v) = (u, āʷ(x, hD) v).”

**Sources:** none listed.

### The Calderón projector turns boundary-integral PDE relations into P² = P

**Remember:** Mapping boundary data to layer-potential traces creates an idempotent projector whose square yields Calderón identities.

*True by definition.* Rank \#10645. MSC 35S15 (Boundary value problems for PDEs with pseudodifferential operators). arXiv math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For the Laplacian on a smooth bounded domain, the interior Calderón operator acts on pairs (g, h) of functions on the boundary. It builds the harmonic field Sh − Dg from the single-layer potential S and the double-layer potential D. It returns the boundary value and the outward normal derivative of this field, both taken from inside.

**Problem.** Let V denote the single-layer boundary operator and K the average of the two double-layer traces. With K′ the adjoint of K, these operators satisfy KV = VK′.

**How the definition helps.** Green’s representation rebuilds each interior harmonic field from its boundary value g and its outward normal derivative h as Sh − Dg. So the operator returns such data unchanged, and applying it twice equals applying it once. The jump relations give diagonal blocks I/2 − K and I/2 + K′, with V above the diagonal. Comparing the upper-right blocks of the square gives (I/2 − K)V + V(I/2 + K′) = V, hence KV = VK′.

**Wikipedia:** [Calderón projector](https://en.wikipedia.org/wiki/Calder%C3%B3n_projector). It says: “As the Calderón operator is a projector”

**Sources:** none listed.

### Asymptotic symbol sums let pseudodifferential calculus invert elliptic operators

**Remember:** Asking a − Σ<sub>j&lt;N</sub> aⱼ ∈ S<sup>m<sub>N</sub></sup> for every N builds parametrices without needing the symbol series to converge.

*Makes the theorem clean to state or prove.* Rank \#10646. MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators). arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A standard symbol of order m satisfies \|∂ₓᵅ∂ξᵝa\| ≤ C(1+\|ξ\|)ᵐ⁻ˡ with l = \|β\|, on each compact position set, with C depending on α, β and the set. Given symbols aⱼ of orders mⱼ decreasing to −∞, a is an asymptotic sum if, for every N, a minus the sum of the terms with j &lt; N has order m<sub>N</sub>. Only each finite truncation must be accurate, and the series need not converge.

**Problem.** Every sequence of standard symbols with orders strictly decreasing to minus infinity has an asymptotic sum, unique up to an error of every negative order.

**How the definition helps.** Multiplying each aⱼ by a cutoff that vanishes on a large enough frequency ball makes the series converge while keeping every truncation accurate. Two asymptotic sums differ by a symbol of every order m<sub>N</sub>, hence of every negative order.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “there exists a symbol (not unique) a ∈ Sᵐ”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Polynomial division in tempered distributions gives fundamental solutions

**Remember:** Solving P(ξ)Ê(ξ) = 1 in S′(ℝⁿ) via Hörmander–Łojasiewicz division yields tempered fundamental solutions.

*Makes the theorem clean to state or prove.* Rank \#4100. MSC 35A08 (Fundamental solutions to PDEs), 35E05, 46F10. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A fundamental solution of a constant-coefficient operator P(D) on ℝⁿ is a distribution E with P(D)E = δ. When E is tempered, the Fourier transform turns this equation into P(ξ)Ê(ξ) = 1.

**Problem.** Every nonzero constant-coefficient operator P(D) on ℝⁿ has a fundamental solution that is a tempered distribution.

**How the definition helps.** Tempered distributions have Fourier transforms, so P(D)E = δ becomes the algebraic equation P(ξ)Ê = 1, as the quote says. So the work goes into the division theorem: for every tempered S there is a tempered T with P·T = S. Hörmander and Łojasiewicz proved this division theorem in 1958 and 1959.

**nLab:** [fundamental solution](https://ncatlab.org/nlab/show/fundamental+solution). It says: “The proof is using Fourier transform which sends the equation for the fundamental solution into an algebraic equation for the Fourier transform of the solution seeked”

**Sources:**

- [L. Hörmander, On the division of distributions by polynomials, Arkiv för Matematik, 1958](https://doi.org/10.1007/bf02589517)

### Analytic wave front sets make analytic elliptic regularity microlocal

**Remember:** Exponential FBI-transform decay defines WF<sub>A</sub>(f), turning analytic elliptic regularity into WF<sub>A</sub>(u) = WF<sub>A</sub>(Pu).

*True by definition.* Rank \#11219. MSC 35A18 (Wave front sets in context of PDEs), 35A20, 35S05. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A covector (y, ξ) lies outside the analytic wave front set WFᴬ(f) when the FBI transform of f decays like exp(−ε\|ξ\|) near (y, ξ). The FBI transform is a Fourier transform with a Gaussian window. WFᴬ(f) is empty over an open set exactly when f is real analytic there.

**Problem.** Let P be an elliptic differential operator with analytic coefficients on an open set X. If Pf is analytic in X, then f is analytic in X.

**How the definition helps.** With this definition, analytic regularity follows from WFᴬ(f) ⊆ WFᴬ(Pf) ∪ char P, where char P is the zero set of the principal symbol. Ellipticity makes char P empty, so WFᴬ(f) ⊆ WFᴬ(Pf), which is empty, and f is analytic. The work went into the inclusion, which replaces the classical bounds on the growth of all derivatives of f.

**Wikipedia:** [Fourier–Bros–Iagolnitzer transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Bros%E2%80%93Iagolnitzer_transform). It says: “Theorem. Let P be an elliptic partial differential operator with analytic coefficients defined on an open subset X of Rⁿ. If Pf is analytic in X, then so too is f.”

**Paper or page:** [The Szegő kernel in analytic regularity and analytic Fourier Integral Operators](https://arxiv.org/abs/2306.15382v1). It says: “Let a be a formal analytic symbol on ℝⁿ. Then WF<sub>a</sub>(u)⊂{a₀=0}∪WF<sub>a</sub>(Op(a)u).”

**Sources:**

- [The Szegő kernel in analytic regularity and analytic Fourier Integral Operators, arXiv:2306.15382v1](https://arxiv.org/abs/2306.15382v1)

### Noncharacteristic D-modules extend Cauchy–Kovalevskaya to systems

**Remember:** A hypersurface avoiding a D-module's characteristic variety restricts holomorphic solutions isomorphically.

*Makes the theorem clean to state or prove.* Rank \#10799. MSC 35A10 (Cauchy-Kovalevskaya theorems), 32C38, 35A27. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A coherent D-module M on a complex manifold X encodes a system of linear differential equations. Its characteristic variety is the common zero set, in the cotangent bundle, of the principal symbols of its equations. A submanifold Y is noncharacteristic for M when this variety meets the conormal bundle of Y only in the zero section.

**Problem.** If Y is noncharacteristic for a coherent D-module M, then the restriction of M to Y, the system induced on Y, is coherent. Holomorphic solutions of M near Y correspond to the holomorphic solutions of this restriction, and so do the higher Ext groups that measure obstructions.

**How the definition helps.** For one equation Pu = 0 of order m and a noncharacteristic hypersurface Y, the restriction of its D-module is free of rank m. Its solutions are m holomorphic functions on Y, the Cauchy data, so degree zero is classical Cauchy–Kovalevskaya with uniqueness. For overdetermined systems, the degree-one part gives the compatibility conditions that the quote mentions.

**Wikipedia:** [Cauchy–Kovalevskaya theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Kovalevskaya_theorem). It says: “This theorem involves a cohomological formulation, presented in the language of D-modules. The existence condition involves a compatibility condition among the non homogeneous parts of each equation and the vanishing of a derived functor Ext¹.”

**Sources:** none listed.

### Transverse wave front sets allow restricting distributions to submanifolds

**Remember:** When WFˢ(u) avoids a submanifold's conormal bundle, pulling back u to the submanifold is well defined.

*Rules out counterexamples.* Rank \#11220. MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs). arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A covector (x,ξ) lies outside the order-s wave front set WFˢ(u) when u has Sobolev regularity of order s at x in direction ξ. Precisely, for some smooth compactly supported χ equal to one near x, the Fourier transform of χu is square-integrable with weight (1+\|η\|²)ˢ on an open cone around ξ. Conormal covectors of a submanifold, those that vanish on its tangent spaces, point in the frequency directions that restriction sums over.

**Problem.** Let a smooth embedded submanifold of positive dimension have codimension c, let s &gt; c/2, and suppose WFˢ(u) contains no conormal covector of it. Then u has a restriction to the submanifold, and its order-(s − c/2) wave front set lies in the tangential parts of WFˢ(u) above it.

**How the definition helps.** Restriction sums the Fourier transform over the conormal directions, and order-s regularity there makes this sum converge when s &gt; c/2. The cited pullback theorem for the inclusion map gives the stated bound. Line measure in the plane is singular exactly at its conormal covectors, and its smooth approximations diverge on that line.

**Paper or page:** [Spaces of distributions with Sobolev wave front in a fixed conic set: compactness, pullback by smooth maps and the compensated compactness theorem](https://arxiv.org/abs/2408.10741v1). It says: “If f has constant rank l ≥ 1, then this is valid when r₂ − r₁ ≥ (n − l)/2 and r₂ &gt; (n − l)/2.”

**Sources:**

- [Stevan Pilipović and Bojan Prangoski, Spaces of distributions with Sobolev wave front in a fixed conic set: compactness, pullback by smooth maps and the compensated compactness theorem](https://arxiv.org/abs/2408.10741v1)

### Causal support and adjoints force Green operators to be unique

**Remember:** Pairing retarded and advanced causal Green operators for P and P\* forces both inverses to be unique.

*True by definition.* Rank \#11221. MSC 35A08 (Fundamental solutions to PDEs). arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A retarded Green operator G for P inverts P on smooth compactly supported test sections, PGf = GPf = f, and puts Gf in the causal future of the support of f. An advanced one uses the causal past. P is Green hyperbolic when P and its formal adjoint both have advanced and retarded Green operators.

**Problem.** A globally hyperbolic spacetime has no causal loops and has compact causal diamonds. On it, the retarded Green operator and the advanced Green operator of a Green hyperbolic operator are unique.

**How the definition helps.** Let G and G′ be two retarded Green operators, so w = Gf − G′f solves Pw = 0 and has support in a causal future. Let ψ be the advanced Green operator of the formal adjoint P\* applied to a test section φ, so P\*ψ = φ. The supports of w and ψ meet in a compact set, so integration by parts gives ⟨w, φ⟩ = ⟨w, P\*ψ⟩ = ⟨Pw, ψ⟩ = 0. Reversing time gives uniqueness of the advanced Green operator.

**nLab:** [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation). It says: “advanced and retarded Green functions of Green hyperbolic differential operator are unique”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes.](https://doi.org/10.1007/s00220-014-2097-7)

### Hörmander's bracket condition makes local nonsolvability a symbol computation

**Remember:** Finding a zero of principal symbol p with {Re p, Im p} ≠ 0 immediately proves Pu = f is locally unsolvable.

*Makes the theorem clean to state or prove.* Rank \#11480. MSC 35A01 (Existence problems for PDEs: global existence, local existence, non-existence). arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A linear differential operator P is locally solvable at x₀ when Pu = f has a distribution solution near x₀ for every smooth f. Hörmander's bracket condition holds at a covector over x₀ where the principal symbol p vanishes and the Poisson bracket {Re p, Im p} is not zero.

**Problem.** If the bracket condition holds at some covector over x₀, then P is not locally solvable at x₀. So the Mizohata operator ∂/∂x + ix ∂/∂y is not locally solvable at any point of the line x = 0.

**How the definition helps.** The bracket condition uses only the principal symbol, and Hörmander's 1960 theorem does the hard analysis once for all operators. The Mizohata symbol is a multiple of p = ξ + ixη, which vanishes where ξ = 0 and x = 0. There {Re p, Im p} = {ξ, xη} = η ≠ 0, so the condition holds over every point of the line x = 0.

**Wikipedia:** [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “Mizohata (1962) later found that the even simpler equation ∂u/∂x + ix ∂u/∂y = F(x, y) depending on 2 real variables x and y sometimes has no solutions.”

**Sources:**

- [L. Hörmander, Differential equations without solutions, Mathematische Annalen, 1960](https://doi.org/10.1007/bf01361142)

### Critical blow-up criteria tell when smooth evolution PDE solutions can be prolonged

**Remember:** Local well-posedness in H<sup>s</sup> lets a smooth PDE solution prolong past T whenever one scale-critical integral stays finite.

*Makes the theorem clean to state or prove.* Rank \#4479. MSC 35B60 (Continuation and prolongation of solutions to PDEs), 35B44, 35Q30. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuation (blow-up) criterion for an evolution PDE identifies a single critical norm (such as ∫₀ᵀ ‖ω(t)‖<sub>L<sup>∞</sup></sub> dt for 3D Euler or ∫₀ᵀ ‖u(t)‖<sub>L<sup>p</sup></sub><sup>q</sup> dt with 2/q + 3/p = 1 for Navier–Stokes) whose finiteness controls all higher Sobolev norms.

**Problem.** By the Beale–Kato–Majda and Prodi–Serrin criteria, a smooth fluid or nonlinear wave solution can be uniquely prolonged beyond time T if and only if the corresponding critical integral remains finite up to T.

**How the definition helps.** Once a lower critical norm bounds the Grönwall growth rate of ‖u(t)‖<sub>H<sup>s</sup></sub>, the solution cannot leave H<sup>s</sup> at time T so local existence restarts automatically; proving logarithmic or commutator estimates to close the H<sup>s</sup> Grönwall bound is the core work.

**Wikipedia:** [Navier–Stokes existence and smoothness](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness). It says: “The question of whether the Navier–Stokes equations always have smooth solutions in three-dimensional Euclidean space, given some initial conditions and possibly an external force, has been a longstanding unsolved problem in mathematics since the early 20th century.”

**Sources:**

- Beale, Kato &amp; Majda, Remarks on the breakdown of smooth solutions for the 3-D Euler equations, Comm. Math. Phys. (1984)

### Scalar unknowns exclude De Giorgi's unbounded elliptic-system solution

**Remember:** Ordering a single scalar unknown lets truncations (u − k)₊ stay in H¹, enabling De Giorgi regularity.

*Rules out counterexamples. Confidence: medium.* Rank \#11032. MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J47. arXiv math.AP. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A scalar equation has one real-valued unknown u. Real numbers are ordered, so each truncation (u − k)₊ = max(u − k, 0) is defined and lies in H¹ with u. These truncations serve as test functions in the equation.

**Problem.** Every H¹ weak solution of one uniformly elliptic divergence-form equation with bounded measurable coefficients is locally Hölder continuous. For systems this fails: for n ≥ 3, De Giorgi gave one with the unbounded solution x/\|x\|ᵞ, where 1 &lt; γ &lt; n/2.

**How the definition helps.** Testing with truncations gives Caccioppoli inequalities on every level set, and these drive the whole scalar proof. For a system, testing one equation with a truncation of one component leaves cross terms with no sign. The field x/\|x\|ᵞ lies in H¹ because 2γ &lt; n, and it is unbounded near 0 because γ &gt; 1.

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “in the case when the solution is vector-valued rather than scalar-valued, it need not be analytic; the example of De Giorgi consists of an elliptic system with bounded coefficients, while the one of Giusti and Miranda has analytic coefficients.”

**Sources:** none listed.

### Monotone entire Allen–Cahn solutions link bistable PDEs to minimal surfaces

**Remember:** Monotone entire solutions of −Δu = u − u³ have flat level sets in low dimensions, mirroring Bernstein's theorem.

*Makes the theorem clean to state or prove.* Rank \#10480. MSC 35B08 (Entire solutions to PDEs), 35B36, 35J61. arXiv math.AP, math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The elliptic Allen–Cahn equation −Δu = u(1 − u²) on ℝⁿ is the Euler–Lagrange PDE of the double-well phase-transition energy ∫(½\|∇u\|² + ¼(1 − u²)²), with 1D profile tanh(x/√2).

**Problem.** De Giorgi's conjecture (proved by Ghoussoub–Gui, Ambrosio–Cabré, and Savin up to dimension 8, with a counterexample in dimension 9 by del Pino–Kowalczyk–Wei) asserts that bounded monotone entire solutions are 1D.

**How the definition helps.** Monotonicity ∂<sub>x<sub>n</sub></sub> u &gt; 0 automatically implies linearized stability of the solution, connecting diffuse phase-transition interfaces to the exact dimensional threshold n ≤ 8 of minimal graphs.

**Wikipedia:** [Allen–Cahn equation](https://en.wikipedia.org/wiki/Allen%E2%80%93Cahn_equation). It says: “The Allen–Cahn equation (after John W. Cahn and Sam Allen) is a reaction–diffusion equation of mathematical physics which describes the process of phase separation in multi-component alloy systems, including order-disorder transitions.”

**Sources:**

- Savin, Regularity of flat level sets in phase transitions, Ann. of Math. (2009)

### An inertial manifold collapses dissipative PDE dynamics to a finite ODE

**Remember:** An exponentially attracting invariant Lipschitz graph over low modes reduces PDE attractors to finite ODEs.

*True by definition.* Rank \#10121. MSC 35B42 (Inertial manifolds), 37L25, 35B41. arXiv math.AP, math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Take an equation u′ + Au + f(u) = 0, where A is positive and self-adjoint with compact inverse. An inertial manifold is the graph of a Lipschitz map from the span of the first m eigenvectors of A to the other modes. The graph is invariant and attracts every bounded set exponentially fast.

**Problem.** If an inertial manifold exists, the global attractor lies in it. On the attractor, the dynamics are those of a Lipschitz ordinary differential equation for the first m modes.

**How the definition helps.** The attractor is bounded and invariant, so exponential attraction places it on the closed graph. On the graph the high modes are a fixed function of the m low modes, so the equation closes on those m modes. A finite-dimensional attractor alone gives no such Lipschitz equation; the work moves to existence, whose usual proof needs a large gap between consecutive eigenvalues of A.

**Wikipedia:** [Inertial manifold](https://en.wikipedia.org/wiki/Inertial_manifold). It says: “Inertial manifolds are finite-dimensional, smooth, invariant manifolds that contain the global attractor and attract all solutions exponentially quickly.”

**Sources:**

- [C. Foias, G. R. Sell and R. Temam, Inertial manifolds for nonlinear evolutionary equations, Journal of Differential Equations 73 (1988) 309–353](https://doi.org/10.1016/0022-0396(88)90110-6)

### A twisted H¹ norm proves exponential hypocoercive decay for Fokker–Planck

**Remember:** Adding a cross term ⟨∇ᵥh, ∇ₓh⟩ to H¹ unlocks spatial dissipation and exponential decay to equilibrium.

*Makes the theorem clean to state or prove.* Rank \#11033. MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35Q84. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The twisted H¹ norm of h(x, v) has square ‖h‖² + a‖∇ᵥh‖² + 2b⟨∇ᵥh, ∇ₓh⟩ + c‖∇ₓh‖². Here a, b, c are positive with b² &lt; ac, and the norms and inner product are those of L² weighted by the equilibrium. The mixed term couples velocity and position derivatives.

**Problem.** Take ∂ₜh + v·∇ₓh − ∇V(x)·∇ᵥh = Δᵥh − v·∇ᵥh, where exp(−V) satisfies a Poincaré inequality and V has a bounded Hessian. Mean-zero solutions decay exponentially in the twisted H¹ norm, although the plain L² dissipation ‖∇ᵥh‖² vanishes on functions of x alone.

**How the definition helps.** The commutator of ∇ᵥ with the transport term v·∇ₓ is ∇ₓ, so the mixed term's time derivative contains −‖∇ₓh‖². With suitable small a, b, c the twisted H¹ norm is bounded by a constant times its own dissipation, and Gronwall gives exponential decay. The plain L² norm has no such inequality, since its dissipation misses the position directions.

**Paper or page:** [Trend to equilibrium and hypoelliptic regularity for the relativistic Fokker-Planck equation](https://arxiv.org/abs/2406.15139). It says: “If ε &gt;0 in (Pmat) is small enough, then d/dt E\[h(t)\] ≤ −2Λ E\[h(t)\], ∀ t &gt; 0 holds for a positive constant Λ (independent of h₀).”

**Sources:**

- [C. Villani, Hypocoercivity, Memoirs of the American Mathematical Society 202 (2009), no. 950](https://doi.org/10.1090/S0065-9266-09-00567-5)
- [J. Dolbeault, C. Mouhot and C. Schmeiser, Hypocoercivity for linear kinetic equations conserving mass, Transactions of the American Mathematical Society 367 (2015) 3807–3828](https://doi.org/10.1090/S0002-9947-2015-06012-7)

### Stationarity and ergodicity make random homogenized coefficients deterministic

**Remember:** Translation-invariant ergodic media force every random sample to share the same deterministic effective PDE.

*Rules out counterexamples.* Rank \#11034. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35R60. arXiv math.AP, math.PR. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A random medium A(x, ω) is stationary when its statistics do not change under translation. It is ergodic when every event that is unchanged by all translations has probability 0 or 1, so every translation-invariant function of the medium is almost surely constant.

**Problem.** For stationary ergodic random coefficients A(x, ω), the homogenized matrix of −div(A(x/ε, ω)∇u) is the same for almost every sample ω. The same holds for the effective Hamiltonian of convex, coercive random Hamilton–Jacobi equations.

**How the definition helps.** The effective matrix is unchanged by shifting the medium, since a fixed shift vanishes after rescaling, so ergodicity makes it almost surely constant. The real work is Kozlov's theorem that the limit exists for almost every sample. Without ergodicity it fails: a fair coin choosing between two randomly shifted periodic materials gives a stationary medium with a random effective matrix.

**Paper or page:** [Stochastic homogenization for variational solutions of Hamilton-Jacobi equations](https://arxiv.org/abs/2105.04445), [Stochastic homogenization of a porous-medium type equation](https://arxiv.org/abs/2209.06342). It says: “we have the same conclusion, except that H̄(p;ω) now depends on ω ∈ Ω and is constant on each ergodic component of τ.”

**Sources:**

- [S. M. Kozlov, Averaging of random operators, Math. USSR-Sb. 37 (1980), 167–180](https://doi.org/10.1070/SM1980v037n02ABEH001948)

### The inf–sup formula bounds the effective Hamiltonian between min and max

**Remember:** Defining H̄(P) = inf\_φ max<sub>x</sub> H(x, P + ∇φ) immediately traps H̄ between min H and max H and keeps it convex.

*True by definition.* Rank \#11222. MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35F21. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Hamiltonian H(x, p) is a function of position x and momentum p; here it is periodic in x, convex in p and coercive. Its effective Hamiltonian is H̄(P) = inf over smooth periodic φ of maxₓ H(x, P + ∇φ(x)). It is the lowest level to which a periodic correction φ can push the Hamiltonian at slope P.

**Problem.** For every slope P, minₓ H(x, P) ≤ H̄(P) ≤ maxₓ H(x, P). The effective Hamiltonian H̄ is again convex.

**How the definition helps.** The choice φ = 0 gives the upper bound, and at a minimum point x₀ of φ the gradient vanishes, which gives the lower bound. The function tφ₁ + (1 − t)φ₂ is admissible at slope tP₁ + (1 − t)P₂, so convexity of H in p gives convexity of H̄. Usually H̄(P) is the one level c at which H(x, P + ∇v) = c has a periodic solution; the work is showing both definitions agree.

**Paper or page:** [Homogenization of the G-Equation: a metric approach](https://arxiv.org/abs/2106.12636). It says: “The effective Hamiltonian H̄ is convex positively homogeneous and, in addition min<sub>x ∈ ℝᴺ</sub> H(x,P) ≤ H̄(P) ≤ max<sub>x ∈ ℝᴺ</sub> H(x,P) for any P ∈ ℝᴺ”

**Sources:**

- [G. Contreras, R. Iturriaga, G. P. Paternain and M. Paternain, Lagrangian graphs, minimizing measures and Mañé's critical values, Geom. Funct. Anal. 8 (1998), 788–809](https://doi.org/10.1007/s000390050074)

### The Łojasiewicz–Simon inequality forces gradient PDE orbits to a single equilibrium

**Remember:** Bounding \|E(u) − E(u\*)\|<sup>(1−θ)</sup> ≤ C‖E′(u)‖ gives finite orbit length, forcing convergence to a single equilibrium.

*Rules out counterexamples.* Rank \#11342. MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35B38, 35K58. arXiv math.AP, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An energy E satisfies the Łojasiewicz–Simon inequality near a critical point u\* if there are constants θ in (0, 1/2\] and C with one bound. For all u near u\*, \|E(u) − E(u\*)\| to the power 1 − θ is at most C‖E′(u)‖. Simon proved it for analytic energies on suitable function spaces.

**Problem.** For the gradient flow u′ = −E′(u) of such an energy, every solution with a precompact orbit converges to a single equilibrium. Without the inequality this can fail: Poláčik and Rybakowski found semilinear heat equations in two or more space dimensions with bounded solutions that do not converge.

**How the definition helps.** Along the flow the inequality gives d/dt (E(u) − E(u\*)) to the power θ ≤ −(θ/C)‖u′‖. So the trajectory has finite length near u\*, and a trajectory of finite length converges. Without the inequality, the ω-limit set can be a continuum of equilibria that the solution circles forever.

**Paper or page:** [Convergence problems in nonlocal dynamics with nonlinearity](https://arxiv.org/abs/2205.09213). It says: “E satisfies Łojasiewicz inequality near every point in ω(u), the ω-limit set of u. Then there exists ũ ∈ 𝒱 such that lim t→∞ ‖u(t) − ũ‖𝒱 = 0.”

**Sources:**

- [L. Simon, Asymptotics for a class of non-linear evolution equations, with applications to geometric problems, Annals of Mathematics 118 (1983) 525–571](https://doi.org/10.2307/2006981)
- [P. Poláčik and K. P. Rybakowski, Nonconvergent bounded trajectories in semilinear heat equations, Journal of Differential Equations 124 (1996) 472–494](https://doi.org/10.1006/jdeq.1996.0020)

### Oscillatory integrals represent wave and dispersive propagators beyond L¹ convergence

**Remember:** Integrating by parts against a nonstationary phase φ(x, θ) makes divergent Fourier wave integrals rigorous distributions.

*Makes the theorem clean to state or prove.* Rank \#5711. MSC 35C15 (Integral representations of solutions to PDEs), 35S30, 42B20. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An oscillatory integral I(u) = ∫ e<sup>iφ(x, θ)</sup> a(x, θ) dθ defines a distribution by repeatedly integrating by parts with the operator L = (−i\|∇\_θ φ\|⁻²)∇\_θ φ · ∇\_θ whenever the phase φ is nondegenerate and a is a symbol.

**Problem.** Oscillatory integrals rigorously define Fourier integral operators, fundamental solutions of hyperbolic PDEs, and Kirchhoff–Huygens wave propagators, confining their wave front sets to the critical set {∇\_θ φ = 0}.

**How the definition helps.** Whenever ∇\_θ φ ≠ 0, each integration by parts lowers symbol order by 1 until the integral converges absolutely, proving smoothness off {∇\_θ φ = 0} automatically; analyzing caustics where det(∂²φ) vanishes carries the remaining work.

**Wikipedia:** [Oscillatory integral](https://en.wikipedia.org/wiki/Oscillatory_integral). It says: “In mathematical analysis an oscillatory integral is a type of distribution. Oscillatory integrals make rigorous many arguments that, on a naive level, appear to use divergent integrals. It is possible to represent approximate solution operators for many differential equations as oscillatory integrals.”

**Sources:**

- Hörmander, Fourier integral operators I, Acta Math. (1971)

### Semicontinuous envelopes make Perron's method build viscosity solutions

**Remember:** Taking upper and lower semicontinuous envelopes lets the supremum of subsolutions yield a viscosity solution.

*Makes the theorem clean to state or prove.* Rank \#6713. MSC 35D40 (Viscosity solutions to PDEs), 35A01. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Viscosity subsolutions need only be upper semicontinuous, and supersolutions only lower semicontinuous. For a locally bounded W, the subsolution test is applied to its upper envelope U, the smallest upper semicontinuous function above W. The supersolution test is applied to its lower envelope L, the largest lower semicontinuous function below W.

**Problem.** Let W be the pointwise supremum of all subsolutions between a subsolution f and a supersolution g ≥ f. Then U is a subsolution and L is a supersolution; under comparison, with f and g continuous and equal on the boundary, W is the unique viscosity solution.

**How the definition helps.** A test touching U from above can be moved to touch one member of the family at a nearby point, so U passes the subsolution test. If L failed the supersolution test at a point, adding a small bump there would give a larger subsolution below g, which contradicts the choice of W. Comparison then gives U ≤ L, and L ≤ W ≤ U always holds, so all three agree and W is continuous.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “The existence of solutions holds in all cases where the comparison principle holds and the boundary conditions can be enforced in some way (through barrier functions in the case of a Dirichlet boundary condition).”

**Sources:**

- [H. Ishii, Perron's method for Hamilton–Jacobi equations, Duke Mathematical Journal 55 (1987) 369–384](https://doi.org/10.1215/S0012-7094-87-05521-9)
- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Closed second-order jets make Ishii's theorem on sums and comparison possible

**Remember:** Closing the set of touching gradients and Hessians (p, X) lets limits of maxima produce coupled Hessian bounds.

*Makes the theorem clean to state or prove.* Rank \#11449. MSC 35D40 (Viscosity solutions to PDEs), 35B51. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The closed superjet of u at x is a set of pairs (p, X). Each pair is a limit of gradients and Hessians of smooth functions touching u from above at points xₖ → x with u(xₖ) → u(x). For continuous F, an upper semicontinuous u is a viscosity subsolution exactly when F(x, u(x), p, X) ≤ 0 for every pair in its closed superjet.

**Problem.** Let u be upper and v lower semicontinuous, and let u(x) − v(y) − α\|x − y\|²/2 have a local maximum at (x̂, ŷ). Then, with p = α(x̂ − ŷ), there are symmetric X ≤ Y with (p, X) in the closed superjet of u at x̂, (p, Y) in the closed subjet of v at ŷ, and −3αI ≤ diag(X, −Y) ≤ 3α times the block matrix with rows (I, −I) and (−I, I).

**How the definition helps.** The matrices X and Y are usually not Hessians of tests at x̂ and ŷ, but limits of Hessians of sup-convolutions at nearby points, so only the closed jets contain them. With closed jets, the subsolution and supersolution inequalities apply directly to (p, X) and (p, Y), and X ≤ Y lets degenerate ellipticity compare them. The work went into the proof of the theorem itself, by sup-convolution, Aleksandrov's theorem and Jensen's lemma.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “See for example the section II.4 of Fleming and Soner's book or the definition using semi-jets in the Users Guide.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Hilbert syzygies turn constant-coefficient PDE compatibility into free resolutions

**Remember:** Viewing P(D)u = f as a ℂ\[ξ\]-module turns exact PDE compatibility conditions into a finite Hilbert syzygy chain.

*Makes the theorem clean to state or prove.* Rank \#10481. MSC 35E20 (General theory of PDEs and systems of PDEs with constant coefficients), 35N05, 13D02. arXiv math.AP, math.AC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** To an r × s matrix P(D) of constant-coefficient differential operators one associates the finitely presented module M = ℂ\[ξ\]ˢ / P(ξ)ᵀ ℂ\[ξ\]ʳ over the polynomial ring ℂ\[ξ₁, …, ξ<sub>n</sub>\], whose first syzygy matrix Q(ξ) generates all algebraic relations Q(ξ)P(ξ) = 0.

**Problem.** By Hilbert's syzygy theorem and the Ehrenpreis–Malgrange theorem, on every convex open set Ω ⊂ ℝⁿ the inhomogeneous system P(D)u = f is solvable in C<sup>∞</sup>(Ω) if and only if f satisfies the finite compatibility system Q(D)f = 0.

**How the definition helps.** Translating constant-coefficient differential operators into commutative algebra over ℂ\[ξ\] makes compatibility complexes finite of length ≤ n automatically (generalizing div curl = 0); proving exactness on convex domains uses the Ehrenpreis fundamental principle.

**Wikipedia:** [Hilbert's syzygy theorem](https://en.wikipedia.org/wiki/Hilbert%27s_syzygy_theorem). It says: “In mathematics, Hilbert's syzygy theorem is one of the three fundamental theorems about polynomial rings over fields, first proved by David Hilbert in 1890, that were introduced for solving important open questions in invariant theory, and are at the basis of modern algebraic geometry.”

**Sources:**

- Palamodov, Linear Differential Operators with Constant Coefficients (1970)

### Petrovsky lacunas locate where hyperbolic fundamental solutions vanish cleanly

**Remember:** A region inside the forward propagation cone where E ≡ 0 is a lacuna, detected by homology of the characteristic variety.

*Makes the theorem clean to state or prove.* Rank \#11035. MSC 35E05 (Fundamental solutions to PDEs and systems of PDEs with constant coefficients), 35E15, 35L25. arXiv math.AP, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a homogeneous constant-coefficient hyperbolic operator P(D) with forward fundamental solution E, a connected component of the complement of the wave front surface inside the propagation cone on which E vanishes identically is called a Petrovsky lacuna.

**Problem.** The Petrovsky–Atiyah–Bott–Gårding criterion characterizes sharp lacunas topologically via the vanishing of a homology cycle on the complex projective zero variety of P(ξ), explaining Huygens's principle across all dimensions and orders.

**How the definition helps.** Expressing the fundamental solution as a period integral over cycles in the complex characteristic surface turns sharp vanishing behind a wave front into an algebraic-topology homology check.

**Wikipedia:** [Petrovsky lacuna](https://en.wikipedia.org/wiki/Petrovsky_lacuna). It says: “In mathematics, a Petrovsky lacuna, named for the Russian mathematician I. G. Petrovsky, is a region where the fundamental solution of a linear hyperbolic partial differential equation vanishes. Petrovsky's work was generalized and updated by Atiyah, Bott, and Gårding (1970, 1973).”

**Sources:**

- Atiyah, Bott &amp; Gårding, Lacunas for hyperbolic differential operators with constant coefficients I–II, Acta Math. (1970, 1973)

### Ehrenpreis's principle writes constant-coefficient solutions as exponential integrals

**Remember:** Integrating exp(ix·ζ) over the complex characteristic variety {Pⱼ(ζ) = 0} generates all solutions on convex sets.

*Makes the theorem clean to state or prove.* Rank \#11481. MSC 35E20 (General theory of PDEs and systems of PDEs with constant coefficients), 35A01. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The characteristic variety of a system P₁(D), …, Pₖ(D) of constant-coefficient operators is the set of ζ ∈ ℂⁿ where every Pⱼ(ζ) vanishes. Each point ζ of it gives an exponential solution exp(i x·ζ), and points of higher multiplicity also give polynomial multiples of it.

**Problem.** Let Ω ⊆ ℝⁿ be convex and open. Every smooth solution of P₁(D)u = … = Pₖ(D)u = 0 on Ω is an integral of exponential-polynomial solutions over the characteristic variety.

**How the definition helps.** Applying P(D) to exp(i x·ζ) multiplies it by P(ζ), so points of the characteristic variety give exactly the exponential solutions. The principle says that these, with their polynomial multiples, generate every solution, as sums of polynomials times exponentials do for one equation in one variable. The analysis goes into a Paley–Wiener division theorem for the ideal of the Pⱼ, proved by Ehrenpreis, Malgrange and Palamodov.

**Wikipedia:** [Ehrenpreis's fundamental principle](https://en.wikipedia.org/wiki/Ehrenpreis%27s_fundamental_principle). It says: “Every solution of a system (in general, overdetermined) of homogeneous partial differential equations with constant coefficients can be represented as the integral with respect to an appropriate Radon measure over the complex “characteristic variety” of the system.”

**Sources:**

- [F. Treves, Ehrenpreis and the Fundamental Principle, in From Fourier Analysis and Number Theory to Radon Transforms and Geometry, Developments in Mathematics 28, Springer, 2012, 491–507](https://doi.org/10.1007/978-1-4614-4075-8_24)

### Spectral boundary projections make Dirac BVPs Fredholm on manifolds

**Remember:** Killing positive boundary Dirac modes makes first-order Dirac BVPs Fredholm with an eta-invariant index.

*Makes the theorem clean to state or prove.* Rank \#5712. MSC 35F45 (Boundary value problems for systems of linear first-order PDEs), 58J20, 58J32. arXiv math.AP, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact manifold with boundary, the Atiyah–Patodi–Singer (APS) spectral boundary condition for a first-order Dirac operator D requires the boundary restriction of u to lie in the negative eigenspace of the self-adjoint boundary operator B. The eta invariant η(B) regularizes the spectral asymmetry of B.

**Problem.** Atiyah–Patodi–Singer index theorem: even when no local elliptic boundary condition exists for D, the global spectral projection makes D Fredholm with index equal to the interior curvature integral minus ½(η(B) + dim ker B).

**How the definition helps.** Separating variables near the collar boundary shows that killing positive B-modes removes every exponentially growing solution in L², making the cylinder parametrix immediate. Computing the spectral boundary defect yields the eta invariant.

**Wikipedia:** [Eta invariant](https://en.wikipedia.org/wiki/Eta_invariant). It says: “It was introduced by Atiyah, Patodi, and Singer (1973, 1975) who used it to extend the Hirzebruch signature theorem to manifolds with boundary.”

**Sources:**

- M. F. Atiyah, V. K. Patodi, I. M. Singer, Spectral asymmetry and Riemannian geometry I, Math. Proc. Cambridge Philos. Soc. 77 (1975)

### Totally real boundary submanifolds make nonlinear Cauchy–Riemann BVPs Fredholm

**Remember:** Sending ∂D into a totally real submanifold L gives the nonlinear ∂̄<sub>J</sub> u = 0 system an elliptic Fredholm boundary condition.

*Makes the theorem clean to state or prove.* Rank \#8193. MSC 35F60 (Boundary value problems for systems of nonlinear first-order PDEs), 32Q65, 53D40. arXiv math.AP, math.SG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A pseudoholomorphic disk is a solution u: D → (M, J) of the nonlinear first-order Cauchy–Riemann system du + J(u) ∘ du ∘ i = 0. A half-dimensional submanifold L ⊂ M is totally real when TL ∩ J(TL) = {0} (for example, any Lagrangian submanifold).

**Problem.** Gromov–Floer elliptic boundary theorem: the nonlinear Cauchy–Riemann BVP ∂̄<sub>J</sub> u = 0 with u(∂D) ⊂ L is a nonlinear Fredholm problem whose index is determined by the Maslov index of (u, L).

**How the definition helps.** Because TL ∩ J(TL) = {0}, linearizing u(∂D) ⊂ L yields a local Riemann–Hilbert boundary condition satisfying the Lopatinskii–Shapiro condition, so elliptic regularity and Fredholmness apply immediately. Compactness of moduli spaces requires Gromov bubbling analysis.

**Wikipedia:** [Pseudoholomorphic curve](https://en.wikipedia.org/wiki/Pseudoholomorphic_curve). It says: “In mathematics, specifically in topology and geometry, a pseudoholomorphic curve (or J-holomorphic curve) is a smooth map, from a Riemann surface into an almost complex manifold, that satisfies the Cauchy–Riemann equations.”

**Sources:**

- D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, 2nd ed. (2012)

### Renormalized transport solutions are unique because their squares solve the PDE

**Remember:** Requiring β(u) to also solve ∂ₜu + b·∇u = 0 weakly gives uniqueness for rough Sobolev velocities b ∈ W¹˒¹.

*True by definition. Confidence: medium.* Rank \#11343. MSC 35F10 (Initial value problems for linear first-order PDEs), 35D30. arXiv math.AP. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A weak solution u of ∂ₜu + b·∇u = 0 is renormalized if β(u) is also a weak solution for every smooth β with bounded derivative. So the chain rule, which smooth solutions obey, becomes part of the notion of solution.

**Problem.** On the torus, let the velocity field b be integrable in time with values in the Sobolev space W¹,¹ and have bounded divergence. Then every bounded initial datum has exactly one bounded weak solution of the transport equation.

**How the definition helps.** Uniqueness is short once the difference u of two solutions is renormalized. Then u² solves the equation with zero data, so d/dt ∫u² ≤ ‖div b‖∞ ∫u², and Gronwall's inequality keeps ∫u² at zero. The work went into the DiPerna–Lions commutator lemma: for Sobolev fields, every bounded weak solution is renormalized, including such a difference.

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “By viewing integral curves as characteristic curves for a transport equation in multiple dimensions, Lions and Ronald DiPerna initiated the broader study of integral curves of Sobolev vector fields.”

**Sources:**

- [R. J. DiPerna and P.-L. Lions, Ordinary differential equations, transport theory and Sobolev spaces, Inventiones Mathematicae 98 (1989), 511–547](https://doi.org/10.1007/BF01393835)

### Polyconvexity via Jacobian minors proves minimizers exist in nonlinear elasticity

**Remember:** Writing W(F) = g(F, cof F, det F) with convex g preserves weak lower semicontinuity while allowing nonconvex det F &gt; 0.

*Makes the theorem clean to state or prove.* Rank \#4867. MSC 35G50 (Systems of nonlinear higher-order PDEs), 49J45, 35Q74. arXiv math.AP, math.OC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A stored-energy density W: ℝ<sup>3×3</sup> → ℝ ∪ {+∞} is polyconvex (Ball) if W(F) = g(F, cof F, det F) for a convex function g of the deformation gradient F, its cofactor matrix cof F, and its determinant det F.

**Problem.** Ball's existence theorem: every coercive polyconvex hyperelastic energy (including Mooney–Rivlin and Ogden materials with W(F) → +∞ as det F → 0⁺) attains a global minimizer in W<sup>1,p</sup> solving the nonlinear elasticity system.

**How the definition helps.** Because the Jacobian minors cof(Du) and det(Du) are null Lagrangians (exact divergences), they converge weakly in L<sup>q</sup> whenever u<sub>k</sub> ⇀ u in W<sup>1,p</sup>, so convexity of g in the lifted tuple (F, cof F, det F) gives weak lower semicontinuity directly. Ordinary convexity would contradict frame-indifference and buckling.

**Wikipedia:** [Polyconvex function](https://en.wikipedia.org/wiki/Polyconvex_function). It says: “The notion of polyconvexity was introduced by John M. Ball as a sufficient conditions for proving the existence of energy minimizers in nonlinear elasticity theory.”

**Sources:**

- J. M. Ball, Convexity conditions and existence theorems in nonlinear elasticity, Arch. Rational Mech. Anal. 63 (1977)

### Conformal covariance of the Paneitz operator extends Yamabe theory to order four

**Remember:** Conformal covariance P<sub>g̃</sub> = e⁻⁴ᵘ P<sub>g</sub> turns 4D Q-curvature prescription into a variational fourth-order PDE.

*Makes the theorem clean to state or prove.* Rank \#9220. MSC 35G20 (Nonlinear higher-order PDEs), 53C18, 58J60. arXiv math.AP, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a 4-manifold (M, g), the Paneitz operator P<sub>g</sub> = Δ² + δ(⅔ R g − 2 Ric)d is a fourth-order self-adjoint elliptic operator satisfying the conformal transformation law P\_{e<sup>2u</sup> g} = e⁻⁴ᵘ P<sub>g</sub>, paired with Branson's Q-curvature.

**Problem.** Prescribing constant Q-curvature in a 4D conformal class reduces to solving the fourth-order exponential PDE P<sub>g</sub> u + 2 Q<sub>g</sub> = 2 Q̃ e⁴ᵘ, whose total integral ∫ Q<sub>g</sub> dV<sub>g</sub> is a conformal invariant.

**How the definition helps.** Because P<sub>g</sub> transforms purely by the volume factor e⁻⁴ᵘ, its quadratic form ∫ u P<sub>g</sub> u dV<sub>g</sub> is conformally invariant and matches the exponential Moser–Trudinger critical nonlinearity in dimension 4. Proving existence requires ruling out bubbling and checking positivity of P<sub>g</sub>.

**Wikipedia:** [Paneitz operator](https://en.wikipedia.org/wiki/Paneitz_operator). It says: “The operator is especially important in conformal geometry, because in a suitable sense it depends only on the conformal structure.”

**Sources:**

- S.-Y. A. Chang and P. C. Yang, Extremal metrics of zeta function determinants on 4-manifolds, Ann. of Math. 142 (1995)

### Bienergy critical points generalize harmonic maps to fourth-order biharmonic maps

**Remember:** Minimizing the bienergy E₂(u) = ½∫\|τ(u)\|² defines fourth-order biharmonic maps generalizing harmonic maps to higher order.

*True by definition.* Rank \#11036. MSC 35G20 (Nonlinear higher-order PDEs), 58E20, 35J35. arXiv math.AP, math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The bienergy of a smooth map u: (M, g) → (N, h) between Riemannian manifolds is E₂(u) = ½ ∫<sub>M</sub> \|τ(u)\|² dV<sub>g</sub>, where τ(u) = trace ∇du is its tension field. Critical points of E₂ are biharmonic maps.

**Problem.** Biharmonic maps solve the fourth-order nonlinear elliptic system Δ<sub>u</sub> τ(u) − trace R<sup>N</sup>(du, τ(u)) du = 0; every harmonic map (τ(u) = 0) is an absolute minimizer, while non-harmonic solutions exist in positive target curvature.

**How the definition helps.** Taking the first variation of ½∫\|τ(u)\|² produces the fourth-order Jacobi-type bitension field automatically, and on nonpositively curved targets integrating by parts forces τ(u) ≡ 0. Regularity of weakly biharmonic maps in dimension 4 uses conservation-law structure.

**Wikipedia:** [Biharmonic map](https://en.wikipedia.org/wiki/Biharmonic_map). It says: “In the mathematical field of differential geometry, a biharmonic map is a map between Riemannian or pseudo-Riemannian manifolds which satisfies a certain fourth-order partial differential equation.”

**Sources:**

- G. Y. Jiang, 2-harmonic maps and their first and second variational formulas, Chinese Ann. Math. 7A (1986)

### Invertible Malliavin covariance proves Hörmander hypoellipticity probabilistically

**Remember:** Invertible Malliavin covariance yields path-space integration by parts and smooth heat densities under brackets.

*Makes the theorem clean to state or prove.* Rank \#7203. MSC 35H10 (Hypoelliptic equations), 60H07, 60H30. arXiv math.AP, math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a stochastic differential equation driven by vector fields V₁, …, V<sub>m</sub> with drift V₀, the Malliavin covariance matrix Γ<sub>t</sub> = ⟨D X<sub>t</sub>, D X<sub>t</sub>⟩ measures sensitivity of the endpoint X<sub>t</sub> to Wiener-path perturbations.

**Problem.** Malliavin's theorem: if V₀, …, V<sub>m</sub> satisfy Hörmander's bracket condition, then (det Γ<sub>t</sub>)⁻¹ ∈ Lᵖ for all p &lt; ∞, forcing the law of X<sub>t</sub> to have a C∞ transition density solving the degenerate Kolmogorov PDE.

**How the definition helps.** Stochastic integration by parts writes E\[∂<sup>α</sup> φ(X<sub>t</sub>)\] = E\[φ(X<sub>t</sub>) H\_α\] with weights H\_α built from Γ<sub>t</sub>⁻¹, bounding every derivative of the density immediately once inverse moments of Γ<sub>t</sub> exist. Norris's lemma extracts those inverse moments from iterated Lie brackets.

**Wikipedia:** [Malliavin calculus](https://en.wikipedia.org/wiki/Malliavin_calculus). It says: “Malliavin calculus is named after Paul Malliavin whose ideas led to a proof that Hörmander's condition implies the existence and smoothness of a density for the solution of a stochastic differential equation; Hörmander's original proof was based on the theory of partial differential equations.”

**Sources:**

- P. Malliavin, Stochastic calculus of variation and hypoelliptic operators, Proc. Int. Symp. SDE Kyoto (1978)

### Complete Newton polyhedra characterize multi-quasielliptic hypoelliptic operators

**Remember:** Dominating \|P(ξ)\| from below by the vertices of its complete Newton polytope guarantees hypoellipticity beyond fixed weights.

*Makes the theorem clean to state or prove.* Rank \#6714. MSC 35H30 (Quasielliptic equations), 35H10, 52B20. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Newton polytope N(P) of a differential polynomial P(ξ) = ∑ a\_α ξ<sup>α</sup> is the convex hull of {0} ∪ {α: a\_α ≠ 0}. P is multi-quasielliptic (Gindikin–Volevich) if N(P) is complete (all outer face normals have strictly positive entries) and \|P(ξ)\| ≥ c ∑<sub>α ∈ Vert(N(P))</sub> \|ξ<sup>α\|</sup> for large \|ξ\|.

**Problem.** Friberg–Gindikin–Volevich theorem: every multi-quasielliptic operator (such as D₁⁴ + D₁²D₂² + D₂⁴ + D₃²) is hypoelliptic with anisotropic Gevrey regularity determined by the faces of N(P).

**How the definition helps.** The vertex lower bound implies \|D<sup>β</sup> P(ξ)\| / \|P(ξ)\| → 0 as \|ξ\| → ∞ for every nonzero β, verifying Hörmander's algebraic hypoellipticity criterion directly from the geometry of N(P). When a face has a zero normal component, directions decouple and hypoellipticity can fail.

**Wikipedia:** [Newton polytope](https://en.wikipedia.org/wiki/Newton_polytope). It says: “In mathematics, the Newton polytope is an integral polytope associated with a multivariate polynomial that can be used in the asymptotic analysis of those polynomials.”

**Sources:**

- J. Friberg, Multi-quasielliptic polynomials, Ann. Scuola Norm. Sup. Pisa 21 (1967)

### The complex Monge–Ampère equation turns Calabi's conjecture into Kähler PDEs

**Remember:** Parametrizing Kähler metrics by a single potential φ turns prescribed Ricci curvature into a complex Monge–Ampère PDE.

*Makes the theorem clean to state or prove.* Rank \#2634. MSC 35J96 (Monge-Ampère equations), 32W20, 53C25. arXiv math.DG, math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** On a compact Kähler manifold (M, ω), shifting the metric within its cohomology class to ω\_φ = ω + i∂∂̄φ reduces prescribing the volume form (and hence Ricci curvature) to the complex Monge–Ampère equation (ω + i∂∂̄φ)ⁿ = e<sup>F</sup> ωⁿ.

**Problem.** Yau's solution of the Calabi conjecture proves that every compact Kähler manifold with vanishing first Chern class admits a unique Ricci-flat Kähler metric in each Kähler class.

**How the definition helps.** Using the ∂∂̄-lemma to compress the entire tensor metric into one scalar Kähler potential φ turns a geometric tensor problem into a single fully nonlinear elliptic PDE amenable to the continuity method. The hard work lies in Yau's C⁰, C², and C<sup>2,α</sup> a priori estimates.

**Wikipedia:** [Calabi conjecture](https://en.wikipedia.org/wiki/Calabi_conjecture). It says: “It was proved by Shing-Tung Yau (1977, 1978), who received the Fields Medal and Oswald Veblen Prize in part for his proof. His work, principally an analysis of an elliptic partial differential equation known as the complex Monge–Ampère equation, was an influential early result in the field of geometric analysis.”

**Sources:**

- Yau, On the Ricci curvature of a compact Kähler manifold and the complex Monge–Ampère equation I, Comm. Pure Appl. Math. (1978)

### Conformal rescaling casts constant scalar curvature as the Yamabe PDE

**Remember:** Setting g̃ = u<sup>4/(n−2)</sup>g turns constant scalar curvature into a conformally invariant critical-exponent Yamabe PDE.

*Makes the theorem clean to state or prove.* Rank \#4101. MSC 35J61 (Semilinear elliptic equations), 53C21, 35J20. arXiv math.DG, math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a closed Riemannian n-manifold (M, g) with n ≥ 3, writing a conformal metric as g̃ = u<sup>4/(n−2)</sup> g turns constant scalar curvature into the Yamabe equation −(4(n−1)/(n−2))Δ<sub>g</sub> u + R<sub>g</sub> u = λ u<sup>(n+2)/(n−2)</sup>.

**Problem.** Every closed smooth Riemannian manifold carries a metric in its conformal class with constant scalar curvature (Yamabe–Trudinger–Aubin–Schoen).

**How the definition helps.** Choosing the exact power 4/(n−2) eliminates quadratic gradient terms and makes the Yamabe quotient conformally invariant, exposing the sharp Sobolev threshold of the sphere. The hard work lies in proving the Yamabe invariant sits strictly below the round sphere's via Aubin's test functions and Schoen's positive mass theorem.

**Wikipedia:** [Yamabe problem](https://en.wikipedia.org/wiki/Yamabe_problem). It says: “Let (M,g) be a closed smooth Riemannian manifold. Then there exists a positive and smooth function f on M such that the Riemannian metric fg has constant scalar curvature.”

**Sources:**

- Lee &amp; Parker, The Yamabe problem, Bull. AMS (1987)
- Schoen, Conformal deformation of a Riemannian metric to constant scalar curvature, J. Diff. Geom. (1984)

### Zero mean curvature yields Bernstein's theorem for entire minimal graphs up to 8D

**Remember:** Viewing minimal graphs as area-minimizing boundaries reduces Bernstein's theorem to ruling out singular minimal cones.

*Makes the theorem clean to state or prove.* Rank \#4868. MSC 35J93 (Quasilinear elliptic equations with mean curvature operator), 53A10, 49Q05. arXiv math.DG, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A graph z = u(x) over ℝ<sup>n−1</sup> is a minimal hypersurface in ℝⁿ when u solves the quasilinear mean-curvature equation div(∇u / √(1 + \|∇u\|²)) = 0, the Euler–Lagrange equation of surface area.

**Problem.** Every smooth entire solution of the minimal surface equation on ℝ<sup>n−1</sup> is an affine linear function for n ≤ 8, whereas nonplanar entire solutions exist for every n ≥ 9 (Bombieri–De Giorgi–Giusti).

**How the definition helps.** Because every minimal graph automatically minimizes area in its vertical cylinder, blowing it down at infinity yields an area-minimizing cone, reducing Bernstein's PDE rigidity to Simons's cone stability threshold n ≤ 8. The hard work lies in Simons's second-variation curvature estimate and constructing the counterexample in ℝ⁹.

**Wikipedia:** [Bernstein's problem](https://en.wikipedia.org/wiki/Bernstein%27s_problem). It says: “In differential geometry, Bernstein's problem is as follows: if the graph of a function on Rn−1 is a minimal surface in Rn, does this imply that the function is linear? This is true for n at most 8, but false for n at least 9.”

**Sources:**

- Giusti, Minimal Surfaces and Functions of Bounded Variation (1984)
- Bombieri, De Giorgi &amp; Giusti, Minimal cones and the Bernstein problem, Invent. Math. (1969)

### Defect measures confine critical Sobolev noncompactness to countable atoms

**Remember:** Tracking weak limits of \|∇uₙ\|² and \|uₙ\|²\* splits lost compactness into at most countably many Sobolev-weighted atoms.

*Makes the theorem clean to state or prove.* Rank \#4869. MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 46E35. arXiv math.AP, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let uₙ converge weakly to u in H₀¹(Ω), and let p = 2N/(N − 2). Let \|∇uₙ\|² and \|uₙ\|ᵖ converge weakly as measures to μ and ν. The defect measures μ − \|∇u\|² and ν − \|u\|ᵖ record exactly where compactness fails.

**Problem.** Here ν is \|u\|ᵖ plus point masses νⱼ at countably many points xⱼ, and μ ≥ \|∇u\|² plus point masses μⱼ there. Each atom satisfies S times νⱼ raised to 2/p ≤ μⱼ, where S is the Sobolev constant.

**How the definition helps.** Applying the Sobolev inequality to φ(uₙ − u) for cut-off functions φ gives a reverse Hölder inequality between the two defect measures. A measure satisfying such an inequality with exponent p/2 &gt; 1 must be a sum of point masses. The bound on each atom then gives the energy threshold below which compactness holds.

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “Lions also considered the problem of dilation invariance, with natural applications to optimizing functions for dilation-invariant functional inequalities such as the Sobolev inequality.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The limit case, part 1, Rev. Mat. Iberoamericana 1 (1985) 145–201](https://doi.org/10.4171/RMI/6)

### Affine invariance makes Monge–Ampère sections act like balls of radius √h

**Remember:** Sublevel sections {u &lt; ℓ + h} replace Euclidean balls so affine invariance gives volume ≈ h<sup>n/2</sup> and Caffarelli regularity.

*Makes the theorem clean to state or prove.* Rank \#7712. MSC 35J96 (Monge-Ampère equations). arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let p be the slope of a plane that touches the graph of a convex function u from below at x. The section at x with height h is the set of y with u(y) &lt; u(x) + p·(y − x) + h. Sections replace balls because the equation is affine invariant: for affine T with linear part A, det D²(u∘T) = (det A)² · (det D²u)∘T.

**Problem.** Let λ ≤ det D²u ≤ Λ in Aleksandrov’s sense, with 0 &lt; λ ≤ Λ. Then each section S of height h that lies compactly inside the domain has c·hⁿᐟ² ≤ \|S\| ≤ C·hⁿᐟ², with c and C fixed by n, λ and Λ.

**How the definition helps.** Affine invariance lets one move every section onto a normalized one, which lies between the balls of radius 1 and n. This uses John’s lemma on ellipsoids in convex bodies. The rescaled function (det A)⁻²ᐟⁿ·(u∘T), with A the linear part of that map, keeps the bounds λ and Λ. Comparison with paraboloids makes its depth h·(det A)⁻²ᐟⁿ of size one, so \|S\|, which is about det A, is comparable to hⁿᐟ².

**Paper or page:** [A Liouville theorem for the Neumann problem of the Monge-Ampere equation](https://arxiv.org/abs/2107.03599), [A Strengthened Alexandrov Maximum Principle or Uniform Hölder Continuity for Solutions of the Monge–Ampère Equation with Bounded Right-Hand Side](https://arxiv.org/abs/2211.01175). It says: “If Ω is a bounded convex domain in ℝⁿ and u is a convex function satisfying det D²u &gt; λ in Ω, then Vol(Ω) ≤ C(λ)‖u‖<sub>L∞</sub>ⁿᐟ². In particular, Vol(Sₕ) ≤ Chⁿᐟ².”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Struwe's decomposition splits critical Palais–Smale sequences into bubbles

**Remember:** Extracting rescaled entire solutions −Δv = \|v\|<sup>2\*−2</sup>v decomposes critical Palais–Smale sequences into solution plus bubbles.

*Makes the theorem clean to state or prove.* Rank \#8194. MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 58E05. arXiv math.AP. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A bubble is a nonzero finite-energy solution v of −Δv = \|v\|ᵖ⁻²v on ℝᴺ, where N ≥ 3 and p = 2N/(N − 2). A rescaled bubble is μ to the power (N − 2)/2 times v(μ(x − z)), for a scale μ &gt; 0 and a centre z. A Palais–Smale sequence for a functional E is a sequence uₙ with E(uₙ) bounded and E′(uₙ) → 0.

**Problem.** Let uₙ be a Palais–Smale sequence for E(u) = ½∫\|∇u\|² − ½λ∫u² − (1/p)∫\|u\|ᵖ on H₀¹(Ω), with Ω bounded. After a subsequence, uₙ is a solution plus finitely many rescaled bubbles, with scales tending to infinity, plus a remainder tending to zero, and the energies add.

**How the definition helps.** The weak limit is a solution, and the remainder is a Palais–Smale sequence for the scale-invariant problem on ℝᴺ. Rescaling at a point of concentration extracts a bubble. Each bubble carries energy at least S to the power N/2, divided by N, where S is the Sobolev constant, so the process stops. Hence compactness holds at every level that is not a solution energy plus a sum of bubble energies.

**Paper or page:** [Stability of Hardy-Sobolev Inequality](https://arxiv.org/abs/2403.06594). It says: “Then there exists a sequence of ν- tuple of points (z₁ⁿ,⋯,z\_νⁿ) on ℝᴺᵛ and a sequence of ν-tuple (λ₁ⁿ,⋯,λ\_νⁿ) ∈ ℝ₊ᵛ of positive real numbers such that ‖∇(uₙ − ∑ᵢ₌₁ᵛ U\[zᵢⁿ,λᵢⁿ\])‖<sub>L</sub>²(ℝᴺ) → 0 as n → ∞”

**Sources:**

- [M. Struwe, A global compactness result for elliptic boundary value problems involving limiting nonlinearities, Math. Z. 187 (1984) 511–517](https://doi.org/10.1007/BF01174186)

### Horizontal frames generate degenerate hypoelliptic sub-Laplacians

**Remember:** Summing squares of bracket-generating horizontal fields builds a degenerate sub-Laplacian whose Carnot balls restore Harnack.

*Makes the theorem clean to state or prove.* Rank \#10122. MSC 35J70 (Degenerate elliptic equations), 35H10, 53C17. arXiv math.AP, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a sub-Riemannian manifold with bracket-generating horizontal distribution spanned by vector fields X₁, …, X<sub>k</sub>, the sub-Laplacian is the degenerate elliptic operator Δ<sub>H</sub> = ∑ X<sub>j</sub>².

**Problem.** Although Δ<sub>H</sub> misses normal directions and fails uniform ellipticity, its Carnot–Carathéodory metric balls satisfy volume doubling and Poincaré inequalities, giving hypoellipticity, Hölder regularity, and Harnack's inequality.

**How the definition helps.** Replacing Euclidean balls by Carnot–Carathéodory balls aligned with horizontal paths restores homogeneous scaling and Sobolev embeddings for the degenerate operator. The hard work lies in Nagel–Stein–Wainger's ball-box theorem comparing Carnot balls to iterated commutators.

**Wikipedia:** [Sub-Riemannian manifold](https://en.wikipedia.org/wiki/Sub-Riemannian_manifold). It says: “Sub-Riemannian manifolds (and so, a fortiori, Riemannian manifolds) carry a natural intrinsic metric called the metric of Carnot–Carathéodory. The Hausdorff dimension of such metric spaces is always an integer and larger than its topological dimension”

**Sources:**

- Montgomery, A Tour of Subriemannian Geometries (2002)
- Bonfiglioli, Lanconelli &amp; Uguzzoni, Stratified Lie Groups and Potential Theory for their Sub-Laplacians (2007)

### Muckenhoupt A₂ weights extend De Giorgi–Nash–Moser to degenerate PDEs

**Remember:** When degenerate ellipticity weight w satisfies (avg w)(avg 1/w) ≤ C, weighted Sobolev–Poincaré yields C<sup>α</sup> and Harnack.

*Makes the theorem clean to state or prove.* Rank \#9221. MSC 35J70 (Degenerate elliptic equations), 35B65, 42B37. arXiv math.AP, math.CA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A positive weight w is in the Muckenhoupt class A₂ if, on every ball, (average of w)·(average of 1/w) ≤ C for one constant C. The equation div(A∇u) = 0 is degenerate elliptic with weight w if λw\|ξ\|² ≤ A(x)ξ·ξ and \|A(x)ξ\| ≤ Λw\|ξ\| for all ξ. Here 0 &lt; λ ≤ Λ.

**Problem.** If w is in A₂, weak solutions of such an equation in the weighted Sobolev space are locally Hölder continuous and satisfy a Harnack inequality. This covers coefficients like \|x\|ᵃ for −n &lt; a &lt; n, which vanish or blow up at the origin.

**How the definition helps.** The A₂ condition makes w dx a doubling measure with weighted Sobolev and Poincaré inequalities. These are the only tools that De Giorgi’s and Moser’s methods use. Fabes, Kenig and Serapioni proved these inequalities, after which the classical proofs run with w dx in place of dx. The power \|x\|ᵃ is in A₂ exactly when −n &lt; a &lt; n; outside that range \|x\|ᵃ or 1/\|x\|ᵃ is not locally integrable.

**Paper or page:** [Elliptic theory for sets with higher co-dimensional boundaries](https://arxiv.org/abs/1702.05503). It says: “The weight w is in the A₂-Muckenhoupt class, i.e. there exists C&gt;0 such that for any ball B ⊂ ℝⁿ, ⨍<sub>B</sub> w(z) dz ⨍<sub>B</sub> w⁻¹(z) dz ≤ C.”

**Sources:**

- [Eugene B. Fabes, Carlos E. Kenig and Raul P. Serapioni, The local regularity of solutions of degenerate elliptic equations, Communications in Partial Differential Equations 7 (1982), 77–116](https://doi.org/10.1080/03605308208820218)

### Douglis–Nirenberg weights make mixed-order elliptic boundary systems coercive

**Remember:** Assigning row weights sᵢ and column weights tⱼ keeps mixed-order principal symbols square-invertible for boundary regularity.

*Makes the theorem clean to state or prove.* Rank \#11450. MSC 35J58 (Boundary value problems for higher-order elliptic systems), 35J48. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A linear PDE system L<sub>ij</sub> u<sub>j</sub> = f<sub>i</sub> is Douglis–Nirenberg elliptic with integer weights (sᵢ, tⱼ) if deg L<sub>ij</sub> ≤ sᵢ + tⱼ and the weighted principal symbol determinant det(L⁰<sub>ij</sub>(x, ξ)) never vanishes for ξ ≠ 0.

**Problem.** Paired with Agmon–Douglis–Nirenberg complementing boundary operators, every Douglis–Nirenberg elliptic system satisfies sharp weighted Sobolev and Schauder a priori estimates up to the boundary.

**How the definition helps.** Shifting derivative orders by (sᵢ, tⱼ) puts heterogeneous equations like Stokes or coupled plate-membrane systems on a common scaling footing so the principal matrix stays invertible. The hard work lies in constructing Poisson kernels for half-space model systems and transferring bounds to curved boundaries.

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “Weak formulations are tools for the analysis of mathematical equations that permit the transfer of concepts of linear algebra to solve problems in other fields such as partial differential equations.”

**Sources:**

- Agmon, Douglis &amp; Nirenberg, Estimates near the boundary for solutions of elliptic PDEs II, Comm. Pure Appl. Math. (1964)
- Douglis &amp; Nirenberg, Interior estimates for elliptic systems of partial differential equations, Comm. Pure Appl. Math. (1955)

### Strong ellipticity rules out Bitsadze's infinitely many Dirichlet solutions

**Remember:** Requiring Re(symbol) ≥ c\|ξ\|² instead of mere nonvanishing restores Gårding's inequality and Fredholm solvability.

*Rules out counterexamples. Confidence: medium.* Rank \#11451. MSC 35J25 (Boundary value problems for second-order elliptic equations), 35J57. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a second-order operator with complex coefficients. It is strongly elliptic if the real part of its principal symbol is at least c\|ξ\|², for a fixed c &gt; 0. Plain ellipticity asks only that the symbol is nonzero for ξ ≠ 0.

**Problem.** Let L be a strongly elliptic second-order operator on a bounded domain, with leading coefficients continuous up to the boundary. Then the zero-boundary Dirichlet problem for L is Fredholm, so Lu = 0 has only a finite-dimensional space of solutions with zero boundary values.

**How the definition helps.** Strong ellipticity gives Gårding's inequality, a lower bound for the bilinear form of the operator. With Rellich compactness, this bound makes the Dirichlet problem Fredholm, so the solution space is finite-dimensional. Bitsadze's operator ∂²/∂z̄² has the principal symbol (ξ₁ + iξ₂)²/4, which is nonzero but has no multiple with positive real part. On the unit disk, every (1 − \|z\|²)g(z) with g holomorphic solves it with zero boundary values.

**Wikipedia:** [Gårding's inequality](https://en.wikipedia.org/wiki/G%C3%A5rding%27s_inequality). It says: “Gårding's inequality is a result that gives a lower bound for the bilinear form induced by a real linear elliptic partial differential operator.”

**Sources:**

- [L. Gårding, Dirichlet's problem for linear elliptic partial differential equations, Mathematica Scandinavica 1 (1953) 55–72](https://doi.org/10.7146/math.scand.a-10364)

### Spatial dilation absorbs the Lagrange multiplier in Berestycki–Lions

**Remember:** Minimizing ∫\|∇w\|² at ∫G(w) = 1 yields −Δw = θg(w), and rescaling x ↦ x/√θ absorbs θ to solve −Δu = g(u) on ℝᴺ.

*Makes the theorem clean to state or prove.* Rank \#11223. MSC 35J20 (Variational methods for second-order elliptic equations), 35J61. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Berestycki–Lions constrained problem minimizes the kinetic energy T(w) = ∫\|∇w\|² over all w in H¹(ℝᴺ) with ∫G(w) = 1. Here N ≥ 3 and G is the antiderivative of the nonlinearity g with G(0) = 0. The dilation of w by σ &gt; 0 is the function w(x/σ).

**Problem.** Let N ≥ 3, and let g be continuous and subcritical, with g(s)/s → −m &lt; 0 as s → 0 and G(ζ) &gt; 0 for some ζ. Then a radial minimizer w solves −Δw = θg(w) with θ &gt; 0, and u(x) = w(x/√θ) is a least-energy solution of −Δu = g(u).

**How the definition helps.** Replacing w by w(x/σ) multiplies −Δw by 1/σ², so the dilation with σ = √θ cancels the multiplier θ exactly. The multiplier is positive by Pohozaev's identity, and the minimizer exists by Schwarz symmetrization and Strauss's radial compactness. The full energy ½T − ∫G is unbounded below, and it never has to be minimized.

**Wikipedia:** [Pokhozhaev's identity](https://en.wikipedia.org/wiki/Pokhozhaev%27s_identity). It says: “Then u satisfies the relation (n−2)/2 ∫ℝⁿ \|∇u(x)\|² dx = n ∫ℝⁿ G(u(x)) dx.”

**Sources:**

- [H. Berestycki and P.-L. Lions, Nonlinear scalar field equations, I. Existence of a ground state, Arch. Ration. Mech. Anal. 82 (1983) 313–345](https://doi.org/10.1007/BF00250555)

### Pucci extremal operators give one Hölder estimate for all elliptic PDEs

**Remember:** Bracketing F between M⁻(N) and M⁺(N) (extremizing tr(AN) over λI ≤ A ≤ ΛI) unifies nondivergence Hölder theory.

*Makes the theorem clean to state or prove.* Rank \#10800. MSC 35J60 (Nonlinear elliptic equations), 35B65, 35D40. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For 0 &lt; λ ≤ Λ, the Pucci operator M⁺(M) is the largest value of tr(AM) over symmetric A with eigenvalues in \[λ, Λ\], and M⁻(M) is the smallest. An operator F(M, x) is uniformly elliptic when M⁻(N) ≤ F(M + N, x) − F(M, x) ≤ M⁺(N) for all symmetric M and N.

**Problem.** Every viscosity solution of M⁻(D²u) ≤ \|f\| and M⁺(D²u) ≥ −\|f\| in the unit ball is α-Hölder on the half ball, with norm at most C(sup \|u\| + ‖f‖ in Lⁿ). Here α in (0, 1) and C depend only on n, λ and Λ, so the bound covers every uniformly elliptic equation F(D²u, x) = f with F(0, x) = 0.

**How the definition helps.** Uniform ellipticity says exactly that F(D²u, x) − F(0, x) lies between M⁻(D²u) and M⁺(D²u), so every solution satisfies the two Pucci inequalities with right side f − F(0, x). The Krylov–Safonov argument then runs once, for two fixed inequalities, instead of once for each equation. The work went into its measure estimate, which rests on the Aleksandrov–Bakelman–Pucci estimate.

**Paper or page:** [A Visual Approach to the Regularity Theory for Fully Nonlinear Elliptic Equations](https://arxiv.org/abs/2401.14638). It says: “Let Ω ⊆ ℝⁿ open and F ∈ C(ℝⁿˣⁿsym × Ω) be uniformly elliptic with respect to \[λ,Λ\]. Given u ∈ C²(Ω) and f(x) := F(D²u,x)−F(0,x) we have that”

**Sources:**

- [L. A. Caffarelli, Interior a priori estimates for solutions of fully non-linear equations, Annals of Mathematics 130 (1989) 189–213](https://doi.org/10.2307/1971480)
- [L. A. Caffarelli and X. Cabré, Fully Nonlinear Elliptic Equations, AMS Colloquium Publications 43 (1995)](https://doi.org/10.1090/coll/043)

### Concavity of F(D²u) makes pure second derivatives subsolutions for Evans–Krylov

**Remember:** When F is concave in the Hessian matrix, every ∂ₑₑu is a linear subsolution, unlocking C²˒ᵅ regularity.

*Rules out counterexamples.* Rank \#10801. MSC 35J60 (Nonlinear elliptic equations), 35B65, 35D40. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A fully nonlinear operator F(D²u) is concave when F is a concave function of the Hessian matrix. Differentiating F(D²u) = 0 twice in a direction e then gives aⁱʲ∂ᵢⱼ(∂ₑₑu) ≥ 0, with aⁱʲ = ∂F/∂Xᵢⱼ(D²u). So each pure second derivative ∂ₑₑu is a subsolution of a uniformly elliptic linear equation with measurable coefficients.

**Problem.** Let F be concave and uniformly elliptic, and let u solve F(D²u) = 0 in the unit ball in the viscosity sense. Then u is C²,ᵅ, hence classical, on the half ball, with α fixed by the dimension and the ellipticity.

**How the definition helps.** Differentiating F(D²u) = 0 twice in a direction e gives aⁱʲ∂ᵢⱼ(∂ₑₑu) ≥ 0 by concavity, with aⁱʲ = ∂F/∂Xᵢⱼ(D²u). So each ∂ₑₑu is a subsolution of a linear elliptic equation, and the weak Harnack inequality applies to the nonnegative supersolution sup ∂ₑₑu − ∂ₑₑu. Combining this over many directions e with the equation gives a decay of oscillation for D²u. Without concavity the estimate fails: Nadirashvili and Vlăduţ built a uniformly elliptic F in dimension 12 with a solution that is not C².

**Wikipedia:** [Lawrence C. Evans](https://en.wikipedia.org/wiki/Lawrence_C._Evans). It says: “for their proofs, found independently, that solutions of concave, fully nonlinear, uniformly elliptic equations are C²,ᵅ.”

**Sources:**

- [Lawrence C. Evans, Classical solutions of fully nonlinear, convex, second-order elliptic equations, Communications on Pure and Applied Mathematics 35 (1982), 333–363](https://doi.org/10.1002/cpa.3160350303)
- [N. V. Krylov, Boundedly nonhomogeneous elliptic and parabolic equations, Mathematics of the USSR-Izvestiya 20 (1983), 459–492](https://doi.org/10.1070/IM1983v020n03ABEH001360)
- [Nikolai Nadirashvili and Serge Vlăduţ, Nonclassical solutions of fully nonlinear elliptic equations, Geometric and Functional Analysis 17 (2007), 1283–1296](https://doi.org/10.1007/s00039-007-0626-7)

### Huisken's backward heat weight drops monotonically under mean curvature flow

**Remember:** Integrating the backward heat kernel over a mean-curvature-flowing surface drops monotonically and isolates self-shrinkers.

*Makes the theorem clean to state or prove.* Rank \#3736. MSC 35K93 (Quasilinear parabolic equations with mean curvature operator), 53E10, 35B44. arXiv math.DG, math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an n-dimensional hypersurface M<sub>t</sub> ⊂ ℝ<sup>n+1</sup> evolving by mean curvature flow ∂<sub>t</sub> x = H ν, Huisken's functional integrates the n-dimensional backward heat kernel ρ<sub>x₀,t₀</sub>(x, t) = (4π(t₀ − t))<sup>−n/2</sup> exp(−\|x − x₀\|² / (4(t₀ − t))) over M<sub>t</sub>.

**Problem.** Huisken's monotonicity formula shows (d/dt) ∫<sub>M<sub>t</sub></sub> ρ dμ = −∫<sub>M<sub>t</sub></sub> \|H + (x − x₀)<sup>⊥</sup> / (2(t₀ − t))\|² ρ dμ ≤ 0, forcing every parabolic blow-up limit of a Type-I singularity to be a self-similar shrinker.

**How the definition helps.** Completing the square in the time derivative of ∫<sub>M<sub>t</sub></sub> ρ dμ cancels curvature and radial terms into a single negative square that vanishes precisely on self-shrinkers H = −x<sup>⊥</sup>/2. The hard work lies in classifying stable and generic self-shrinkers (Colding–Minicozzi).

**Wikipedia:** [Huisken's monotonicity formula](https://en.wikipedia.org/wiki/Huisken%27s_monotonicity_formula). It says: “In differential geometry, Huisken's monotonicity formula states that, if an n-dimensional surface in (n + 1)-dimensional Euclidean space undergoes the mean curvature flow, then its convolution with an appropriately scaled and time-reversed heat kernel is non-increasing.”

**Sources:**

- Huisken, Asymptotic behavior for singularities of the mean curvature flow, J. Diff. Geom. (1990)

### Minakshisundaram–Pleijel heat-trace asymptotics read geometry off small times

**Remember:** Expanding the heat trace Tr(e<sup>tΔ</sup>) in powers of t as t → 0⁺ encodes volume, scalar curvature, and Weyl's eigenvalue law.

*Makes the theorem clean to state or prove.* Rank \#7204. MSC 35K08 (Heat kernel), 58J35, 35P20. arXiv math.DG, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact Riemannian n-manifold M, the heat kernel diagonal admits the Minakshisundaram–Pleijel short-time asymptotic expansion K(t, x, x) \~ (4πt)<sup>−n/2</sup> ∑<sub>k≥0</sub> a<sub>k</sub>(x) t<sup>k</sup>, whose Mellin transform defines the spectral zeta function Z(s) = ∑ λ<sub>j</sub><sup>−s</sup>.

**Problem.** Integrating the leading coefficients recovers the manifold's volume and total scalar curvature from the Laplace spectrum alone, and Karamata's Tauberian theorem immediately yields Weyl's asymptotic eigenvalue law.

**How the definition helps.** Mellin-transforming the heat trace converts short-time asymptotic coefficients a<sub>k</sub> into residues of the meromorphic zeta function Z(s), linking local curvature invariants directly to global eigenvalues. The hard work lies in constructing the short-time parametrix recursively via transport equations along geodesics.

**Wikipedia:** [Minakshisundaram–Pleijel zeta function](https://en.wikipedia.org/wiki/Minakshisundaram%E2%80%93Pleijel_zeta_function). It says: “The Minakshisundaram–Pleijel zeta function is a zeta function encoding the eigenvalues of the Laplacian of a compact Riemannian manifold. It was introduced by Subbaramiah Minakshisundaram and Åke Pleijel (1949).”

**Sources:**

- Minakshisundaram &amp; Pleijel, Some properties of the eigenfunctions of the Laplace-operator on Riemannian manifolds, Canad. J. Math. (1949)
- Rosenberg, The Laplacian on a Riemannian Manifold (1997)

### Varadhan's small-time heat asymptotics recover geodesic distance via large deviations

**Remember:** Taking −4t log K(t,x,y) as t → 0⁺ isolates the least-action Brownian path and recovers exact geodesic distance d(x,y)².

*Makes the theorem clean to state or prove.* Rank \#8195. MSC 35K08 (Heat kernel), 58J35, 60F10. arXiv math.AP, math.PR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Varadhan's heat-kernel formula expresses the Riemannian distance d(x, y) on a complete manifold directly from the heat kernel K(t, x, y) as lim<sub>t→0⁺</sub> (−4t log K(t, x, y)) = d(x, y)².

**Problem.** For any uniformly elliptic divergence operator or complete Riemannian Laplacian, small-time logarithmic heat-kernel decay depends exclusively on the intrinsic geodesic distance between x and y.

**How the definition helps.** Taking −4t log K turns exponential diffusion probabilities into a large-deviation rate function minimized over paths, so the least-action path is precisely the shortest geodesic. The hard work lies in establishing matching Gaussian upper and lower bounds uniform in small time.

**Wikipedia:** [Varadhan's lemma](https://en.wikipedia.org/wiki/Varadhan%27s_lemma). It says: “In mathematics, Varadhan's lemma is a result from the large deviations theory named after S. R. Srinivasa Varadhan. The result gives information on the asymptotic distribution of a statistic φ(Zε) of a family of random variables Zε as ε becomes small in terms of a rate function for the variables.”

**Sources:**

- Varadhan, On the behavior of the fundamental solution of the heat equation with variable coefficients, Comm. Pure Appl. Math. (1967)

### Maximal Lʳ regularity turns quasilinear parabolic PDEs into contractions

**Remember:** Requiring u′ and Au to match f in Lʳ(0,T;X) prevents derivative loss, turning quasilinear flows into contraction maps.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6715. MSC 35K55 (Nonlinear parabolic equations), 35K59, 35K90. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let A be an operator on a Banach space X with domain X₁. A has maximal Lʳ regularity if, for each f in Lʳ(0,T;X), the solution of u′ + Au = f with u(0) = 0 has u′ and Au in Lʳ(0,T;X), so no derivatives are lost. The trace space holds the values u(0) of functions u with u′ and Au in Lʳ(0,T;X).

**Problem.** Let each A(v), for v in the trace space, have maximal Lʳ regularity, and let v ↦ A(v) and f be locally Lipschitz there. Then for each u₀ in the trace space, u′ + A(u)u = f(u), u(0) = u₀ has a unique solution of this regularity for a short time.

**How the definition helps.** Maximal regularity inverts u′ + A(u₀)u with no loss of derivatives, so u′ + A(u₀)u = f(u) + (A(u₀)−A(u))u becomes a fixed-point problem. For small T the right side is Lipschitz with a small constant, so the contraction principle applies. Semigroup bounds alone lose a derivative and cannot close this argument.

**Paper or page:** [On the mass transfer in the 3D Pitaevskii model](https://arxiv.org/abs/2310.06305). It says: “If it is known that u₀ belongs to the real interpolation space Y:=(X,X₁)<sub>1−1/r,r</sub>, then there exists a unique solution u∈W<sup>1,r</sup>(\[0,T\];X)∩L<sup>r</sup>(\[0,T\];X₁)”

**Sources:**

- [H. Amann, Linear and Quasilinear Parabolic Problems, Vol. I, Birkhäuser, 1995](https://doi.org/10.1007/978-3-0348-9221-6)
- [J. Prüss and G. Simonett, Moving Interfaces and Quasilinear Parabolic Evolution Equations, Birkhäuser, 2016, chapter 5](https://doi.org/10.1007/978-3-319-27698-4)

### Keller–Segel free energy yields the sharp 8π critical mass for chemotaxis

**Remember:** Balancing entropy ∫ ρ log ρ against Newtonian attraction gives 2D Keller–Segel a sharp 8π blow-up mass threshold.

*Makes the theorem clean to state or prove.* Rank \#9698. MSC 35K51 (Initial-boundary value problems for second-order parabolic systems), 92C17, 35B44. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Keller–Segel chemotaxis system couples cell diffusion with chemoattractant aggregation: ∂<sub>t</sub> ρ = Δρ − div(ρ∇c), τ ∂<sub>t</sub> c = Δc − αc + ρ, with zero-flux Neumann boundary conditions and total mass M = ∫ ρ.

**Problem.** In two dimensions, the parabolic-elliptic (and parabolic-parabolic) Keller–Segel system has a sharp critical mass M<sub>c</sub> = 8π (4π on the boundary): solutions exist globally for M &lt; 8π and blow up in finite time for M &gt; 8π.

**How the definition helps.** Combining logarithmic entropy with attractive potential energy yields a decreasing Lyapunov functional bounded below by the sharp logarithmic Hardy–Littlewood–Sobolev inequality precisely when M ≤ 8π. The hard work lies in deriving the virial second-moment identity proving finite-time blow-up above 8π.

**Wikipedia:** [Keller–Segel system](https://en.wikipedia.org/wiki/Keller%E2%80%93Segel_system). It says: “The Keller–Segel system is a class of mathematical models describing the collective movement of cells or organisms in response to chemical signals, a process known as chemotaxis.”

**Sources:**

- Blanchet, Dolbeault &amp; Perthame, Two-dimensional Keller–Segel model: optimal critical mass and qualitative properties of the solutions, EJDE (2006)
- Keller &amp; Segel, Initiation of slime mold aggregation viewed as an instability, J. Theor. Biol. (1970)

### Volume doubling and Poincaré make parabolic Harnack bi-Lipschitz stable

**Remember:** Characterizing parabolic Harnack by volume doubling plus Poincaré makes it manifestly stable under bi-Lipschitz changes.

*True by definition.* Rank \#6716. MSC 35K10 (Second-order parabolic equations), 58J35. arXiv math.AP, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Volume doubling on a complete Riemannian manifold means that each ball has at most a fixed multiple of the volume of its half-radius ball. The Poincaré inequality bounds the mean of \|f−f̄\|² on a ball of radius r by Cr² times the mean of \|∇f\|² on the doubled ball. Neither condition mentions solutions of any equation.

**Problem.** Let two complete metrics on one noncompact manifold be bi-Lipschitz equivalent, so that each is at most a constant times the other. If the uniform (scale-invariant) parabolic Harnack inequality holds for one metric, it holds for the other, and so do two-sided Gaussian heat kernel bounds.

**How the definition helps.** Volume doubling and the Poincaré inequality survive a bi-Lipschitz change with new constants, because volumes, distances and gradients change by bounded factors. The work went into the theorem of Grigor'yan and of Saloff-Coste that the two conditions together are equivalent to the Harnack inequality. The Harnack inequality alone is hard to transfer, since the new heat equation has different solutions.

**Paper or page:** [Large-time behavior of two families of operators related to the fractional Laplacian on certain Riemannian manifolds](https://arxiv.org/abs/2310.02891). It says: “Let ℳ be a geodesically complete non-compact manifold that satisfies one of the following equivalent conditions: the two-sided estimate of the heat kernel; the uniform parabolic Harnack inequality; the conjunction of the volume doubling property and the Poincaré inequality.”

**Sources:**

- [A. A. Grigor'yan, The heat equation on noncompact Riemannian manifolds, Math. USSR-Sb. 72 (1992), 47–77](https://doi.org/10.1070/SM1992v072n01ABEH001410)
- [L. Saloff-Coste, Aspects of Sobolev-Type Inequalities, Cambridge University Press, 2002](https://doi.org/10.1017/CBO9780511549762)

### Conformal metric evolution casts constant scalar curvature as quasilinear Yamabe flow

**Remember:** Evolving g(t) = u<sup>4/(n−2)</sup>g₀ by ∂<sub>t</sub> g = −(R − r)g gives a scalar fast-diffusion flow to constant scalar curvature.

*Makes the theorem clean to state or prove.* Rank \#10123. MSC 35K59 (Quasilinear parabolic equations), 53E99, 35K55. arXiv math.DG, math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The normalized Yamabe flow deforms a conformal metric g(t) = u(t)<sup>4/(n−2)</sup> g₀ on a closed Riemannian n-manifold by ∂<sub>t</sub> g = −(R<sub>g</sub> − r<sub>g</sub>)g, reducing to a single scalar quasilinear parabolic equation for u.

**Problem.** On every closed Riemannian manifold, normalized Yamabe flow exists for all positive time and converges smoothly to a conformal metric of constant scalar curvature (Hamilton, Chow, Ye, Schwetlick–Struwe, Brendle).

**How the definition helps.** Restricting to a conformal class collapses a tensor geometric flow into one scalar porous-medium-type PDE that is the exact L² gradient flow of total scalar curvature. The hard work lies in ruling out multi-bubble concentration as t → ∞ via Brendle's test functions and Łojasiewicz–Simon estimates.

**Wikipedia:** [Yamabe flow](https://en.wikipedia.org/wiki/Yamabe_flow). It says: “First introduced by Richard S. Hamilton, Yamabe flow is for noncompact manifolds, and is the negative L2-gradient flow of the (normalized) total scalar curvature, restricted to a given conformal class: it can be interpreted as deforming a Riemannian metric to a conformal metric of constant scalar curvature, when this flow converges.”

**Sources:**

- Brendle, Convergence of the Yamabe flow for arbitrary initial energy, J. Diff. Geom. (2005)
- Ye, Global existence and convergence of Yamabe flow, J. Diff. Geom. (1994)

### Transport-diffusion commutators make Kolmogorov's ultraparabolic PDE hypoelliptic

**Remember:** The commutator \[∂<sub>t</sub> + v·∇<sub>x</sub>, ∇<sub>v</sub>\] = −∇<sub>x</sub> spreads velocity diffusion Δ<sub>v</sub> into position x, giving a smooth kinetic kernel.

*Makes the theorem clean to state or prove.* Rank \#9222. MSC 35K70 (Ultraparabolic equations, pseudoparabolic equations, etc.), 35H10, 60J60. arXiv math.AP, math.PR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Kolmogorov's ultraparabolic (kinetic Fokker–Planck) equation ∂<sub>t</sub> u + v·∇<sub>x</sub> u = Δ<sub>v</sub> u diffuses only in velocity v while transporting position x, lacking second derivatives in x.

**Problem.** Despite severe degeneracy in x, Kolmogorov constructed an explicit smooth Gaussian fundamental solution (and Hörmander generalized this to all bracket-generating ultraparabolic operators), giving instantaneous C<sup>∞</sup> smoothing in both x and v.

**How the definition helps.** Computing one Lie bracket \[∂<sub>t</sub> + v·∇<sub>x</sub>, ∂<sub>v<sub>i</sub></sub>\] = −∂<sub>x<sub>i</sub></sub> generates all missing spatial derivatives at order t³, showing how random velocity kicks regularize position paths. The hard work lies in extending De Giorgi–Nash–Moser Harnack estimates to rough-coefficient kinetic equations (Golse–Imbert–Mouhot–Vasseur).

**Wikipedia:** [Kolmogorov equations](https://en.wikipedia.org/wiki/Kolmogorov_equations). It says: “In probability theory, Kolmogorov equations characterize continuous-time Markov processes. In particular, they describe how the probability of a continuous-time Markov process in a certain state changes over time.”

**Sources:**

- Kolmogorov, Zufällige Bewegungen, Ann. of Math. (1934)
- Hörmander, Hypoelliptic second order differential equations, Acta Math. (1967)

### Intrinsic time-cylinder scaling restores Hölder continuity for parabolic p-Laplacian

**Remember:** Stretching cylinders to height ω<sup>2−p</sup> rᵖ absorbs \|∇u\|<sup>p−2</sup> and restores De Giorgi Hölder continuity for p-Laplace flow.

*Makes the theorem clean to state or prove.* Rank \#9699. MSC 35K92 (Quasilinear parabolic equations with p-Laplacian), 35K65, 35B65. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For the evolutionary p-Laplace equation ∂<sub>t</sub> u = div(\|∇u\|<sup>p−2</sup> ∇u) (p ≠ 2), DiBenedetto's intrinsic cylinder Q<sub>r</sub>(ω) = B<sub>r</sub> × (−ω<sup>2−p</sup> rᵖ, 0) rescales time by the local oscillation ω of u.

**Problem.** Every local weak solution of the degenerate (p &gt; 2) or singular (1 &lt; p &lt; 2) evolutionary p-Laplace equation is locally Hölder continuous (and in fact C<sup>1,α</sup><sub>x</sub>) despite vanishing or blowing-up diffusivity at ∇u = 0.

**How the definition helps.** Because the equation is inhomogeneous in u, standard cylinders fail De Giorgi iteration; matching cylinder height to ω<sup>2−p</sup> rᵖ restores exact homogeneous Caccioppoli energy inequalities at every scale. The hard work lies in DiBenedetto's alternative between non-degenerate and degenerate time slices.

**Wikipedia:** [P-Laplacian](https://en.wikipedia.org/wiki/P-Laplacian). It says: “In mathematics, the p-Laplacian, or the p-Laplace operator, is a quasilinear elliptic partial differential operator of 2nd order. It is a nonlinear generalization of the Laplace operator, where p is allowed to range over 1&lt;p&lt;∞.”

**Sources:**

- DiBenedetto, Degenerate Parabolic Equations (1993)
- Urbano, The Method of Intrinsic Scaling (2008)

### Gauss curvature flow evolves convex bodies by a parabolic Monge–Ampère PDE

**Remember:** Support-function coordinates turn Gauss curvature flow into a parabolic Monge–Ampère PDE shrinking convex bodies to spheres.

*Makes the theorem clean to state or prove.* Rank \#10482. MSC 35K96 (Parabolic Monge-Ampère equations), 53E99, 35K55. arXiv math.DG, math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Gauss curvature flow deforms a closed strictly convex hypersurface M<sub>t</sub> ⊂ ℝ<sup>n+1</sup> inward at normal speed equal to its Gauss curvature K, ∂<sub>t</sub> x = −K ν, which is a parabolic Monge–Ampère equation in graph or support-function coordinates.

**Problem.** Every smooth closed convex hypersurface in ℝ<sup>n+1</sup> shrinks smoothly under Gauss curvature flow to a point in finite time and becomes asymptotically round after rescaling (Firey, Tso, Andrews, Brendle–Choi–Daskalopoulos).

**How the definition helps.** Parametrizing convex hypersurfaces by their support function h(ν, t) on Sⁿ turns Gauss curvature into det(∇²h + hI)⁻¹, exposing affine/conformal monotonicity and Evans–Krylov concavity. The hard work lies in establishing uniform curvature pinching and classifying all shrinking solitons as spheres.

**Wikipedia:** [Gauss curvature flow](https://en.wikipedia.org/wiki/Gauss_curvature_flow). It says: “In the mathematical fields of differential geometry and geometric analysis, the Gauss curvature flow is a geometric flow for oriented hypersurfaces of Riemannian manifolds.”

**Sources:**

- Tso, Deforming a hypersurface by its Gauss–Kronecker curvature, Comm. Pure Appl. Math. (1985)
- Brendle, Choi &amp; Daskalopoulos, Asymptotic behavior of flows by powers of the Gaussian curvature, Acta Math. (2017)

### Giga–Kohn similarity variables turn semilinear blow-up into gradient flow

**Remember:** Rescaling y = (x−a)/√(T−t), s = −log(T−t) equips semilinear heat blow-up with a weighted monotone Lyapunov energy.

*Makes the theorem clean to state or prove.* Rank \#9700. MSC 35K55 (Nonlinear parabolic equations), 35B44, 35K58. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Take the semilinear heat equation ∂u/∂t = Δu + \|u\|ᵖ⁻¹u with blow-up time T. The similarity variables at a point a are y = (x − a)/√(T − t) and s = −log(T − t). The rescaled solution w = (T − t) to the power 1/(p − 1) times u then solves ∂w/∂s = Δw − ½y·∇w − w/(p − 1) + \|w\|ᵖ⁻¹w.

**Problem.** With the weight ρ = exp(−\|y\|²/4), the energy E(w) = ∫(½\|∇w\|² + w²/(2(p−1)) − \|w\|ᵖ⁺¹/(p+1))ρdy has dE/ds = −∫(∂w/∂s)²ρdy. So E never increases, and bounded solutions w approach the set of stationary solutions as s → ∞.

**How the definition helps.** In these variables Δw − ½y·∇w equals ρ⁻¹div(ρ∇w), so the equation is the gradient flow of E in the weighted space L²(ρ). Multiplying by (∂w/∂s)ρ and integrating gives the energy identity. Take p &lt; (n+2)/(n−2), or any p &gt; 1 when n ≤ 2. Then Giga and Kohn showed that the bounded stationary solutions are 0 and ±(p−1) to the power −1/(p−1).

**Paper or page:** [A Liouville theorem for supercritical Fujita equation and its applications](https://arxiv.org/abs/2501.03574). It says: “For any u∈ℱ<sub>M</sub> and (x,t)∈ℝⁿ×(−∞,0\], the quantity E(s;x,t,u):=½s<sup>((p+1)/(p−1))</sup>∫\|∇u(y,t−s)\|²G(y−x,s)dy−(1/(p+1))s<sup>((p+1)/(p−1))</sup>∫\|u(y,t−s)\|<sup>(p+1)</sup>G(y−x,s)dy+(1/(2(p−1)))s<sup>(2/(p−1))</sup>∫u(y,t−s)²G(y−x,s)dy is non-decreasing in s∈(0,+∞).”

**Sources:**

- [Y. Giga and R. V. Kohn, Asymptotically self-similar blow-up of semilinear heat equations, Comm. Pure Appl. Math. 38 (1985), 297–319](https://doi.org/10.1002/cpa.3160380304)

### Total variation flow evolves flat facets via the singular 1-Laplacian subdifferential

**Remember:** Casting ∂<sub>t</sub> u = div(∇u/\|∇u\|) as the L² subdifferential of BV total variation preserves edges and moves flat facets intact.

*Makes the theorem clean to state or prove.* Rank \#10483. MSC 35K67 (Singular parabolic equations), 35K92, 49Q20. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Total variation flow is the singular 1-Laplace parabolic equation ∂<sub>t</sub> u ∈ div(∇u/\|∇u\|), defined rigorously as the L² gradient flow −∂<sub>t</sub> u ∈ ∂TV(u) of the total variation functional TV(u) = ∫ \|Du\| on BV.

**Problem.** Solutions exist uniquely as an L² contraction semigroup that preserves jump discontinuities (image edges) while evolving piecewise-constant facets vertically at speed proportional to their perimeter-to-area ratio until finite-time extinction.

**How the definition helps.** Replacing the singular quotient ∇u/\|∇u\| by a bounded divergence field z ∈ L<sup>∞</sup> with \|z\| ≤ 1 and z·Du = \|Du\| defines the subdifferential cleanly across flat regions where ∇u = 0. The hard work lies in characterizing the Cheeger-set calibration field z on each facet.

**Wikipedia:** [Total variation denoising](https://en.wikipedia.org/wiki/Total_variation_denoising). It says: “It is based on the principle that signals with excessive and possibly spurious detail have high total variation, that is, the integral of the image gradient magnitude is high.”

**Sources:**

- Andreu-Vaillo, Caselles &amp; Mazón, Parabolic Quasilinear Equations Minimizing Linear Growth Functionals (2004)

### Geometric gradient flows cast curvature evolution as higher-order parabolic systems

**Remember:** Evolving immersions along the L² gradient of Willmore energy gives a fourth-order geometric flow below 8π without bubbling.

*Makes the theorem clean to state or prove.* Rank \#9701. MSC 35K46 (Initial value problems for higher-order parabolic systems), 53E40, 35K41. arXiv math.DG, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A higher-order geometric gradient flow evolves an immersed submanifold f(·, t) along the negative L² gradient of a curvature energy—such as Willmore flow ∂<sub>t</sub> f = −(Δ\_Σ H + 2H(H² − K))ν—forming a fourth-order quasilinear parabolic system modulo reparametrizations.

**Problem.** For closed surfaces in ℝ³ with initial Willmore energy below 8π, Willmore flow exists globally in time and converges smoothly to a round sphere (Kuwert–Schätzle).

**How the definition helps.** Gradient-flow structure guarantees monotonic energy decay W(f(t)) ≤ W(f₀) from the outset, keeping surfaces embedded below the 8π Li–Yau self-intersection threshold. The hard work lies in localizing curvature concentration via fourth-order interpolation inequalities to rule out bubbling.

**Wikipedia:** [Geometric flow](https://en.wikipedia.org/wiki/Geometric_flow). It says: “Certain geometric flows arise as the gradient flow associated with a functional on a manifold which has a geometric interpretation, usually associated with some extrinsic or intrinsic curvature.”

**Sources:**

- Kuwert &amp; Schätzle, Gradient flow for the Willmore functional, Comm. Anal. Geom. (2002)

### Concavity of (−u<sub>t</sub> det D²u)<sup>1/(n+1)</sup> gives parabolic Monge–Ampère C<sup>2,α</sup> regularity

**Remember:** Taking the (n+1)-st root makes −u<sub>t</sub> det(D²u) = f concave in (u<sub>t</sub>, D²u), unlocking parabolic Evans–Krylov C<sup>2,α</sup> estimates.

*Makes the theorem clean to state or prove.* Rank \#7713. MSC 35K96 (Parabolic Monge-Ampère equations), 35B65, 35K55. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The parabolic Monge–Ampère equation −u<sub>t</sub> det(D²u) = f(x, t) for functions u that are decreasing in t and convex in x is written in concave form (−u<sub>t</sub> det(D²u))<sup>1/(n+1)</sup> = f<sup>1/(n+1)</sup>.

**Problem.** For positive smooth f and convex-in-x, decreasing-in-t solutions with bounded D²u and u<sub>t</sub>, the parabolic Krylov–Tso–Wang theorem yields interior C<sup>2,α; 1,α/2</sup> regularity.

**How the definition helps.** Taking the geometric mean of −u<sub>t</sub> and the n Hessian eigenvalues turns the product −u<sub>t</sub> det D²u into a concave operator, so pure second derivatives become subsolutions for Krylov–Safonov Harnack. The hard work lies in establishing uniform bounds on u<sub>t</sub> and D²u via parabolic Pogorelov barriers.

**Wikipedia:** [Monge–Ampère equation](https://en.wikipedia.org/wiki/Monge%E2%80%93Amp%C3%A8re_equation). It says: “In mathematics, a (real) Monge–Ampère equation is a nonlinear second-order partial differential equation of special kind. A second-order equation for the unknown function u of two variables x, y is of Monge–Ampère type if it is linear in the determinant of the Hessian matrix of u”

**Sources:**

- Krylov, Sequences of convex functions and estimates of the maximum of the solution of a parabolic equation, Sib. Math. J. (1976)
- Wang, Regularity for Monge–Ampère equation near the boundary, Analysis (1996)

### Solonnikov parabolicity makes mixed-order coupled parabolic systems well-posed

**Remember:** Assigning Douglis–Nirenberg weights (sᵢ, tⱼ) puts mixed-order higher-order parabolic systems on one invertible scale.

*Makes the theorem clean to state or prove.* Rank \#10802. MSC 35K41 (Higher-order parabolic systems), 35K52. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A coupled system ∑ L<sub>ij</sub>(x, t, ∂<sub>x</sub>, ∂<sub>t</sub>) u<sub>j</sub> = f<sub>i</sub> is Solonnikov (2b-parabolic) with weights (sᵢ, tⱼ) when weighted principal symbol roots in the Laplace variable p satisfy Re p ≤ −δ\|ξ\|<sup>2b</sup> uniformly for ξ ≠ 0.

**Problem.** Paired with complementary boundary symbols, Solonnikov parabolicity yields optimal anisotropic Hölder and Sobolev Lᵖ a priori estimates for higher-order and mixed-order parabolic systems such as coupled Navier–Stokes–Cahn–Hilliard.

**How the definition helps.** Shifting equation and unknown weights lets second-order, fourth-order, and algebraic constraints combine into a single invertible quasi-homogeneous principal matrix. The hard work lies in constructing half-space Green matrices via Laplace–Fourier inversion.

**Wikipedia:** [Parabolic partial differential equation](https://en.wikipedia.org/wiki/Parabolic_partial_differential_equation). It says: “Examples include the heat equation, time-dependent Schrödinger equation and the Black–Scholes equation.”

**Sources:**

- Solonnikov, On boundary value problems for linear parabolic systems of differential equations of general form, Trudy Mat. Inst. Steklov (1965)
- Denk, Hieber &amp; Prüss, R-Boundedness, Fourier Multipliers and Problems of Elliptic and Parabolic Type, Mem. AMS (2003)

### Convex yield surfaces cast elastoplastic evolution as parabolic variational systems

**Remember:** Constraining stress σ(t) to a convex yield set K makes Prandtl–Reuss plasticity a rate-independent variational inequality.

*Makes the theorem clean to state or prove.* Rank \#8718. MSC 35K87 (Unilateral problems for parabolic systems and systems of variational inequalities with parabolic operators), 74C05, 49J40. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** In Prandtl–Reuss elastoplasticity, the Cauchy stress tensor σ(t) must stay inside a closed convex elastic yield domain K, while plastic strain rate lies in the normal cone N<sub>K</sub>(σ), giving a parabolic variational inequality system ⟨A σ′(t) − e(v(t)), τ − σ(t)⟩ ≥ 0 for all τ ∈ K.

**Problem.** Whenever the safe-load condition puts equilibrium stresses strictly inside K, the coupled stress–velocity elastoplastic system has a unique global weak stress evolution with continuous dependence on loads.

**How the definition helps.** Encoding irreversible yielding as normal-cone projection onto K collapses elastic unloading and plastic flow switches into a single maximal-monotone evolution inequality. The hard work lies in controlling slip-band discontinuities where displacements drop from H¹ into bounded deformation BD(Ω).

**Wikipedia:** [Plasticity (physics)](https://en.wikipedia.org/wiki/Plasticity_%28physics%29). It says: “In physics and materials science, plasticity (also known as plastic deformation) is the ability of a solid material to undergo permanent deformation, a non-reversible change of shape in response to applied forces.”

**Sources:**

- Duvaut &amp; Lions, Inequalities in Mechanics and Physics (1976)
- Suquet, Sur les équations de la plasticité: existence et régularité des solutions, J. Mécanique (1981)

### Nash's inequality passes Gaussian heat kernel bounds to measurable coefficients

**Remember:** Bounding ‖f‖₂<sup>(2+4/n)</sup> ≤ c ℰ(f) ‖f‖₁<sup>(4/n)</sup> turns energy comparison into the decay p(t, x, y) ≤ C t<sup>(−n/2)</sup>.

*True by definition.* Rank \#11037. MSC 35K08 (Heat kernel), 35K10, 31C25. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An energy form ℰ, a nonnegative quadratic form on L²(ℝⁿ), satisfies the Nash inequality if ‖f‖₂ to the power 2+4/n is at most cℰ(f)‖f‖₁ to the power 4/n.

**Problem.** Let L = div(A∇) on ℝⁿ, with A measurable, symmetric and uniformly elliptic. Its heat kernel satisfies p(t,x,y) ≤ C times t to the power −n/2, where C depends only on n and the ellipticity constants.

**How the definition helps.** The energy ∫A∇f·∇f is at least λ∫\|∇f\|², where λ is the lower ellipticity constant, so it inherits the Nash inequality of the Dirichlet energy ∫\|∇f\|². The work went into the theorem of Carlen, Kusuoka and Stroock that a Nash inequality is equivalent to heat kernel bounds of this kind. Nash's own proof turns the inequality into E′ ≤ −cE to the power 1+2/n for E = ‖u(t)‖₂², using ‖u(t)‖₁ ≤ ‖u₀‖₁.

**Paper or page:** [Off-diagonal upper heat kernel bounds on graphs with unbounded geometry](https://arxiv.org/abs/2502.20239). It says: “The following properties are equivalent: (i) There is a constant c&gt;0 such that the Nash inequality ‖f‖₂<sup>(2+4/n)</sup> ≤ c ℰ(f)‖f‖₁<sup>(4/n)</sup> holds for all f∈𝒟(ℰ).”

**Sources:**

- [J. Nash, Continuity of solutions of parabolic and elliptic equations, Amer. J. Math. 80 (1958), 931–954](https://doi.org/10.2307/2372841)
- [E. A. Carlen, S. Kusuoka and D. W. Stroock, Upper bounds for symmetric Markov transition functions, Ann. Inst. H. Poincaré Probab. Statist. 23 (1987), 245–287 (report version 1986)](https://doi.org/10.21236/ada170010)

### Multi-component Onsager mobility casts coupled Cahn–Hilliard IBVPs as gradient flows

**Remember:** A symmetric positive-semidefinite Onsager mobility M with M1 = 0 preserves phase fractions and monotone free-energy decay.

*Makes the theorem clean to state or prove.* Rank \#11452. MSC 35K52 (Initial-boundary value problems for higher-order parabolic systems), 35K41, 80A22. arXiv math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The multi-component Cahn–Hilliard IBVP evolves N phase concentrations c = (c₁, …, c<sub>N</sub>) by ∂<sub>t</sub> c = div(M(c) ∇(D<sub>c</sub> F(c) − Γ Δc)) with zero-flux boundary conditions and symmetric positive-semidefinite mobility M satisfying M(1, …, 1)ᵀ = 0.

**Problem.** Symmetry and nullspace condition M1 = 0 keep ∑ cᵢ = 1 invariant pointwise while guaranteeing monotone free-energy dissipation (d/dt)E(c) = −∫ ∇μ · M(c) ∇μ ≤ 0 across all coupled phases.

**How the definition helps.** Encoding thermodynamic reciprocity in M = Mᵀ ≥ 0 with M1 = 0 makes conservation of every species and total simplex invariance algebraic one-liners. The hard work lies in handling degenerate mobilities M(c) vanishing on pure faces via logarithmic potentials.

**Wikipedia:** [Cahn–Hilliard equation](https://en.wikipedia.org/wiki/Cahn%E2%80%93Hilliard_equation). It says: “If c is the concentration of the fluid, with c=±1 indicating both domains, then the equation is written as∂c∂t=D∇2(c3−c−γ∇2c)”

**Sources:**

- Elliott &amp; Luckhaus, A generalised diffusion equation for phase separation of a multi-component mixture with interfacial free energy, IMA Preprint (1991)

### Harmonic wave coordinates make Einstein's equations a quasilinear wave system

**Remember:** Fixing gauge via □g x<sup>α</sup> = 0 turns the degenerate Ricci tensor into a quasilinear wave system for g{μν}.

*True by definition.* Rank \#5713. MSC 35L72 (Second-order quasilinear hyperbolic equations), 83C05, 35Q75. arXiv math.AP, gr-qc. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Harmonic (or wave) coordinates on a Lorentzian manifold satisfy □<sub>g</sub> x<sup>α</sup> = 0, equivalently g<sup>μν</sup> Γ<sup>α</sup><sub>μν</sub> = 0. In this gauge, the diffeomorphism-degenerate principal part of the Ricci tensor collapses cleanly to −(1/2) g<sup>αβ</sup> ∂\_α ∂\_β g<sub>μν</sub>.

**Problem.** Choquet-Bruhat's theorem proves that the vacuum Einstein equations are locally well-posed for constrained initial data, with causal propagation governed by the metric light cones.

**How the definition helps.** Modding out coordinate redundancy via □<sub>g</sub> x<sup>α</sup> = 0 cancels all awkward mixed second derivatives of the metric, turning Ric(g) = 0 into a quasilinear hyperbolic wave system solvable by standard energy estimates. Verifying that the harmonic gauge itself propagates from initial data relies on the contracted Bianchi identity.

**Wikipedia:** [Harmonic coordinate condition](https://en.wikipedia.org/wiki/Harmonic_coordinate_condition). It says: “The harmonic coordinate condition is one of several coordinate conditions in general relativity, which make it possible to solve the Einstein field equations. A coordinate system is said to satisfy the harmonic coordinate condition if each of the coordinate functions xα (regarded as scalar fields) satisfies d'Alembert's wave equation.”

**Sources:**

- Fourès-Bruhat, Théorème d'existence pour certains systèmes d'équations aux dérivées partielles non linéaires (1952)

### Wave-admissible exponent pairs govern Strichartz estimates for waves

**Remember:** Pairs satisfying 1/q + (n−1)/(2r) ≤ (n−1)/4 match stationary-phase dispersion to bound ‖u‖<sub>L<sup>q</sup><sub>t</sub> L<sup>r</sup><sub>x</sub></sub> by data.

*Makes the theorem clean to state or prove.* Rank \#3428. MSC 35L05 (Wave equation), 35B45, 42B37. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** In n ≥ 2 space dimensions, take exponents q ≥ 2 and 2 ≤ r &lt; ∞. The pair (q, r) is wave-admissible when 1/q + (n−1)/(2r) ≤ (n−1)/4. Its Sobolev exponent is s = n/2 − 1/q − n/r, and Ḣˢ is the homogeneous Sobolev space with norm ‖\|ξ\|ˢ f̂‖ in L².

**Problem.** Take a wave-admissible pair (q, r), and measure a free wave u by its norm with exponent q in time and r in space. Then every free wave with data (f, g) has this norm at most C(‖f‖ in Ḣˢ + ‖g‖ in Ḣˢ⁻¹).

**How the definition helps.** The admissibility inequality is exactly the condition under which the Keel–Tao theorem turns energy conservation and dispersive decay into a Strichartz estimate. Free waves at one frequency scale decay like t to the power −(n−1)/2, and this rate fixes the inequality. Outside the admissible range the estimate fails, by scaling and by Knapp's example of a wave packet along one light ray.

**Paper or page:** [Dispersive decay for the energy-critical nonlinear wave equation](https://arxiv.org/abs/2501.06387). It says: “Suppose that p,q is a wave-admissible pair such that 1/p + 3/q = 1/2 + γ for some γ. Then for all spacetime slabs J × ℝ³, the half-wave map satisfies”

**Sources:**

- [M. Keel and T. Tao, Endpoint Strichartz estimates, Amer. J. Math. 120 (1998) 955–980](https://doi.org/10.1353/ajm.1998.0039)

### Lorentz-invariant vector fields prove wave decay without kernels

**Remember:** Commuting □ with Lorentz boosts, rotations, and scaling turns Sobolev embedding into sharp pointwise wave decay.

*True by definition.* Rank \#4102. MSC 35L05 (Wave equation), 35B40. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Klainerman vector fields Γ are ∂ₜ, ∂ᵢ, the rotations xᵢ∂ⱼ − xⱼ∂ᵢ and the Lorentz boosts t∂ᵢ + xᵢ∂ₜ. They also include the scaling field S = t∂ₜ + x·∇. Each commutes with □ = ∂ₜ² − Δ, except that \[□, S\] = 2□.

**Problem.** Let u solve □u = 0 in ℝ³ with smooth compactly supported data. Then \|∂u(t, x)\| ≤ C(1 + t + \|x\|)⁻¹(1 + \|t − \|x\|\|)⁻¹ᐟ², with C fixed by finitely many weighted norms of the data.

**How the definition helps.** Each Γᴶu is again a free wave, so its energy ‖∂Γᴶu(t)‖ is conserved, and these energies bound ‖Γᴵ∂u(t)‖. The Klainerman–Sobolev inequality in the quote turns these bounds into pointwise decay. The usual proof uses Kirchhoff's formula for the solution; here the work moves into that weighted Sobolev inequality.

**Paper or page:** [Uniform boundedness of conformal energy for the 3D nonlinear wave equation](https://arxiv.org/abs/2501.12103). It says: “Let u=u(t,x) be a sufficiently regular function that vanishes when \|x\| is large. Then there holds ⟨t+r⟩⟨t−r⟩¹ᐟ²\|u(t,x)\|≲∑\|I\|≤2‖Γᴵu‖.”

**Sources:**

- [S. Klainerman, Uniform decay estimates and the Lorentz invariance of the classical wave equation, Comm. Pure Appl. Math. 38 (1985) 321–332](https://doi.org/10.1002/cpa.3160380305)

### Measure-valued entropy solutions with sharp data stay sharp

**Remember:** Relaxing limits to Young probability measures ν<sub>x,t</sub> lets DiPerna's entropy test collapse ν<sub>x,t</sub> to a Dirac.

*Makes the theorem clean to state or prove.* Rank \#7205. MSC 35L65 (Hyperbolic conservation laws), 28A33, 35R06. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Take a scalar conservation law ∂ₜu + div f(u) = 0 with entropies η. A measure-valued solution assigns to each point (x, t) a probability measure νₓ,ₜ on the states, called a Young measure. The conservation law and the entropy inequalities must hold for the averages ⟨ν, f⟩ and ⟨ν, η⟩ in place of f(u) and η(u).

**Problem.** For a scalar conservation law, an entropy measure-valued solution with Dirac initial data at u₀(x) stays the Dirac mass at the Kružkov solution. So a scheme with uniform L∞ bounds, consistent initial data and entropy inequalities in the limit converges strongly.

**How the definition helps.** The definition asks only for averages, so every bounded sequence of approximate solutions has a measure-valued limit. The theorem says that this limit is an ordinary solution. DiPerna shows that ν stays a Dirac mass by comparing it with Kružkov solutions through the doubling of variables. So convergence of each scheme reduces to this one uniqueness theorem.

**Wikipedia:** [Young measure](https://en.wikipedia.org/wiki/Young_measure). It says: “A trivial example of Young measure is when the sequence fₙ is bounded in L∞(U, ℝⁿ) and converges pointwise almost everywhere in U to a function f. The Young measure is then the Dirac measure”

**Sources:**

- [R. J. DiPerna, Measure-valued solutions to conservation laws, Arch. Rational Mech. Anal. 88 (1985)](https://doi.org/10.1007/BF00752112)

### Duality turns exact wave controllability into an observability bound

**Remember:** Dualizing the control map turns steering any state to zero into bounding adjoint initial energy by its trace on ω.

*Makes the theorem clean to state or prove.* Rank \#7714. MSC 35L05 (Wave equation), 93B05, 93B07. arXiv math.AP, math.OC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A free adjoint wave φ is a solution of the adjoint wave equation without force, with initial data (φ₀, φ₁). Free adjoint waves are observable from ω in time T when ‖(φ₀, φ₁)‖, in the dual of the state space, is at most C‖φ‖ in L²(ω × (0, T)). Exact controllability means that L² forces supported in ω steer every state to every other state in time T.

**Problem.** A wave equation is exactly controllable from ω in time T exactly when its free adjoint waves are observable from ω in time T. Then the control of least L² norm is one adjoint solution, restricted to ω.

**How the definition helps.** Controllability says the map from controls to final states is onto, and observability says its adjoint is bounded below. A bounded operator is onto exactly when its adjoint is bounded below, by the closed range theorem. Lions's Hilbert uniqueness method finds the least-norm control by minimizing a quadratic form that observability makes coercive.

**Paper or page:** [Change of regularity in controllability and observability of systems of wave equations](https://arxiv.org/abs/2312.06311). It says: “For s ∈ ℝ, Hˢ-exact controllability for Θ and H⁻ˢ-observability for Θ are equivalent.”

**Sources:**

- [J.-L. Lions, Exact controllability, stabilization and perturbations for distributed systems, SIAM Rev. 30 (1988) 1–68](https://doi.org/10.1137/1030001)

### A Lipschitz semigroup bounds approximate conservation-law errors by defects

**Remember:** An L<sup>1-Lipschitz</sup> semigroup S<sub>t</sub> turns local time-step defects into global error bounds, giving Bressan uniqueness.

*True by definition.* Rank \#9223. MSC 35L65 (Hyperbolic conservation laws), 47H20. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A Lipschitz semigroup is a family of maps Sₜ on a domain of initial data, with S₀ the identity and Sₜ∘Sₛ = Sₜ₊ₛ. It also satisfies ‖Sₜu − Sₛv‖ ≤ L‖u − v‖ + L′\|t − s\| in L¹. For conservation laws, the domain holds data of small total variation.

**Problem.** Let w be a Lipschitz path in the domain, and let its local defect at time t be the lower limit of ‖w(t+h) − Sₕw(t)‖ / h as h → 0. Then w(T) differs from the exact solution with data w(0) by at most L times the integral of the defect over \[0, T\].

**How the definition helps.** Split \[0, T\] into short steps and use Sₜ∘Sₛ = Sₜ₊ₛ. The global error becomes a sum of local defects, each multiplied by at most L. So a proof of convergence needs only small local defects, instead of a separate compactness argument for each scheme. The work moves into building the semigroup, which Bressan and coauthors do by front tracking and a Lyapunov functional.

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707). It says: “Let S:𝒟×\[0,∞\[↦𝒟 be a Lipschitz semigroup satisfying ‖Sₜu−Sₛv‖ ≤ L·‖u−v‖+L′·\|t−s\|.”

**Sources:**

- [A. Bressan, The unique limit of the Glimm scheme, Arch. Rational Mech. Anal. 130 (1995) 205–230](https://doi.org/10.1007/BF00392027)

### Hidden wave regularity gives L<sup>2</sup> normal traces beyond Sobolev trace theory

**Remember:** Testing □u = 0 with a boundary-normal field h · ∇u bounds ‖∂\_ν u‖<sub>L<sup>2</sup>(∂Ω×(0,T))</sub> by H<sup>1</sup> × L<sup>2</sup> energy directly.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11038. MSC 35L20 (Initial-boundary value problems for second-order hyperbolic equations), 35B45. arXiv math.AP. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** For a finite-energy Dirichlet wave u ∈ C(\[0, T\]; H<sup>1</sup><sub>0</sub>(Ω)) ∩ C<sup>1</sup>(\[0, T\]; L<sup>2</sup>(Ω)), the standard Sobolev trace theorem does not define ∂\_ν u in L<sup>2</sup>(∂Ω). The hidden regularity estimate bounds ∫<sub>0</sub><sup>T</sup> ∫<sub>∂Ω</sub> \|∂\_ν u\|<sup>2</sup> dS dt directly by the initial energy.

**Problem.** Every finite-energy solution of the linear wave equation on a smooth bounded domain has normal derivative ∂\_ν u ∈ L<sup>2</sup>(∂Ω × (0, T)), half a derivative smoother than static Sobolev traces predict.

**How the definition helps.** Multiplying □u = 0 by h · ∇u where h extends the outward normal ν smoothly into Ω turns the boundary integral into (1/2) ∫ (∂\_ν u)<sup>2</sup> (h · ν) bounded by interior energy. By duality, this sharp trace lemma immediately unlocks L<sup>2</sup> Dirichlet boundary control and transposition solutions.

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “In mathematical analysis, the trace operator extends the notion of the restriction of a function to the boundary of its domain to "generalized" functions in a Sobolev space.”

**Sources:**

- Lasiecka, Lions &amp; Triggiani, Nonhomogeneous Boundary Value Problems for Second Order Hyperbolic Operators (1986)

### Star-shaped obstacles make local wave energy decay exponentially

**Remember:** On a star-shaped obstacle x · ν ≤ 0 makes the Morawetz multiplier boundary term signed, forcing exponential decay.

*Rules out counterexamples.* Rank \#10484. MSC 35L05 (Wave equation), 35B40, 35P25. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An obstacle is star-shaped with respect to the origin when it contains the segment from the origin to each of its points.

**Problem.** Take a smooth star-shaped obstacle in ℝ³, the Dirichlet condition, and initial data supported in a fixed ball. Then the wave energy in any bounded region is at most C exp(−ct) times the initial energy.

**How the definition helps.** On a star-shaped obstacle x·ν ≥ 0, where ν is the normal pointing out of the obstacle. This gives the boundary term in Morawetz's radial multiplier identity a sign, so energy cannot stay near the obstacle. Without it, some obstacles trap rays that bounce between their parts forever. Ralston built waves that keep their energy near such trapped rays for a long time, so no uniform decay rate holds.

**Wikipedia:** [Cathleen Synge Morawetz](https://en.wikipedia.org/wiki/Cathleen_Synge_Morawetz). It says: “publishing important joint papers with Peter Lax and Ralph Phillips on the decay of solutions to the wave equation around a star shaped obstacle.”

**Sources:**

- [P. D. Lax, C. S. Morawetz and R. S. Phillips, Exponential decay of solutions of the wave equation in the exterior of a star-shaped obstacle, Comm. Pure Appl. Math. 16 (1963) 477–486](https://doi.org/10.1002/cpa.3160160407)
- [J. V. Ralston, Solutions of the wave equation with localized energy, Comm. Pure Appl. Math. 22 (1969) 807–823](https://doi.org/10.1002/cpa.3160220605)
- [C. S. Morawetz, J. V. Ralston and W. A. Strauss, Decay of solutions of the wave equation outside nontrapping obstacles, Comm. Pure Appl. Math. 30 (1977) 447–508](https://doi.org/10.1002/cpa.3160300405)

### Pseudodifferential first-order reduction solves higher-order hyperbolic system IVPs

**Remember:** Stacking U<sub>j</sub> = ⟨D<sub>x</sub>⟩<sup>m−1−j</sup> ∂<sub>t</sub><sup>j</sup> u turns an m-th order strictly hyperbolic system into a symmetrizable one.

*True by definition. Confidence: medium.* Rank \#11409. MSC 35L56 (Initial value problems for higher-order hyperbolic systems), 35S05. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Given an m-th order system ∂<sub>t</sub><sup>m</sup> u + ∑<sub>j&lt;m</sub> P<sub>m−j</sub>(t, x, D<sub>x</sub>) ∂<sub>t</sub><sup>j</sup> u = f, the Calderon–Mizohata reduction introduces the vector U = (⟨D<sub>x</sub>⟩<sup>m−1</sup> u, ⟨D<sub>x</sub>⟩<sup>m−2</sup> ∂<sub>t</sub> u, …, ∂<sub>t</sub><sup>m−1</sup> u) using the order-1 elliptic pseudodifferential multiplier ⟨D<sub>x</sub>⟩ = (1 − Δ)<sup>1/2</sup>.

**Problem.** This reduction converts any higher-order strictly hyperbolic system IVP into an equivalent first-order pseudodifferential system ∂<sub>t</sub> U = i K(t, x, D<sub>x</sub>) U + F with real distinct eigenvalues, yielding immediate H<sup>s</sup> energy estimates.

**How the definition helps.** Equalizing the spatial derivative order of every component via ⟨D<sub>x</sub>⟩ makes the companion matrix K homogeneous of order 1 with distinct real eigenvalues, so a symbolic Hermitian symmetrizer and Gårding's inequality yield the energy estimate immediately. The hard work lives inside the pseudodifferential commutator calculus.

**Wikipedia:** [Pseudo-differential operator](https://en.wikipedia.org/wiki/Pseudo-differential_operator). It says: “In mathematical analysis a pseudo-differential operator is an extension of the concept of differential operator.”

**Sources:**

- Taylor, Partial Differential Equations I (2nd ed., 2011)

### The Levi condition restores C<sup>∞</sup> well-posedness for weakly hyperbolic IVPs

**Remember:** Requiring lower-order symbols to vanish on multiple roots keeps weakly hyperbolic IVPs C<sup>∞</sup> well-posed.

*Rules out counterexamples. Confidence: medium.* Rank \#11410. MSC 35L30 (Initial value problems for higher-order hyperbolic equations), 35A01. arXiv math.AP. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A higher-order operator with real characteristic roots of constant multiplicity r ≥ 2 is weakly hyperbolic. The Levi condition requires every subprincipal and lower-order term of order m − j to vanish to order at least r − j along each r-fold characteristic sheet.

**Problem.** For weakly hyperbolic operators with characteristics of constant multiplicity, the Cauchy problem is well-posed in C<sup>∞</sup> if and only if the Levi condition holds.

**How the definition helps.** Factoring P modulo lower-order terms along its multiple characteristic sheets shows that uncompensated lower-order terms cause exponential e<sup>{c\|ξ\|</sup><sup>1/r</sup>} amplification, while the Levi condition lets the operator factor cleanly into products of first-order hyperbolic factors. Variable multiplicity remains vastly harder (Ivrii–Petkov).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “In mathematics, a hyperbolic partial differential equation of order n is a partial differential equation (PDE) that, roughly speaking, has a well-posed initial value problem for the first n−1 derivatives.”

**Sources:**

- Hörmander, The Analysis of Linear Partial Differential Operators III (1985)

### Riesz's analytic family gives the forward wave kernel at α = 2

**Remember:** Analytically continuing c\_α(t<sup>2</sup> − \|x\|<sup>2</sup>)<sup>(α−d)/2</sup> with □R(α+2) = R(α) and R(0) = δ yields □R(2) = δ instantly.

*True by definition.* Rank \#11039. MSC 35L05 (Wave equation), 35A08. arXiv math.AP, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** On Minkowski spacetime of dimension d, the Riesz distribution R(α) is cα(t² − \|x\|²)⁽ᵅ⁻ᵈ⁾ᐟ² inside the forward light cone and zero outside. For Re α &gt; d this is a function, and cα contains the factor 1/(Γ(α/2)Γ((α − d + 2)/2)). This choice makes R(α) holomorphic in α, with □R(α + 2) = R(α) and R(0) = δ, the Dirac delta.

**Problem.** R(2) is the forward fundamental solution of the wave operator □: □R(2) = δ, and R(2) vanishes before time 0. When the space dimension d − 1 is odd and at least 3, R(2) lives on the light cone itself, so Huygens' principle holds.

**How the definition helps.** The recursion gives □R(2) = R(0) = δ at once, so the fundamental solution needs no formula for each dimension. At α = 2 the factor 1/Γ((4 − d)/2) vanishes exactly for even d ≥ 4, so R(2) is zero inside the cone. The work moves into the analytic continuation and the identity R(0) = δ, which replace spherical means and Hadamard's method of descent.

**Wikipedia:** [Huygens–Fresnel principle](https://en.wikipedia.org/wiki/Huygens%E2%80%93Fresnel_principle). It says: “In 1900, Jacques Hadamard observed that Huygens's principle was broken when the number of spatial dimensions is even.”

**Paper or page:** [Extracting Hadamard Coefficients from Green's Operators](https://arxiv.org/abs/2303.09976). It says: “(The prefactor cα is chosen such that □R±(α+2)=R±(α).)”

**Sources:**

- [M. Riesz, L'intégrale de Riemann-Liouville et le problème de Cauchy, Acta Math. 81 (1949) 1–222](https://doi.org/10.1007/BF02395016)

### The Sakamoto–Lopatinskii condition characterizes higher-order hyperbolic IBVPs

**Remember:** Keeping the boundary Lopatinskii determinant nonzero for Re s ≥ 0 gives strong L<sup>2</sup> stability of higher-order IBVPs.

*Rules out counterexamples. Confidence: medium.* Rank \#10124. MSC 35L35 (Initial-boundary value problems for higher-order hyperbolic equations), 35B30. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** After Laplace transforming in time (variable s) and Fourier transforming tangentially, a higher-order strictly hyperbolic IBVP on a half-space reduces to an ODE in the normal variable whose decaying modes span a fixed subspace. The uniform Lopatinskii–Sakamoto condition demands that the boundary operators form an invertible matrix on that decaying subspace uniformly up to Re s = 0.

**Problem.** Sakamoto's theorem proves that a higher-order strictly hyperbolic initial-boundary value problem is strongly L<sup>2</sup> well-posed (with interior and boundary trace estimates) if and only if the uniform Lopatinskii condition holds.

**How the definition helps.** Laplace–Fourier freezing turns the boundary interaction into a finite-dimensional determinant test excluding exponentially growing surface modes. Constructing a smooth Kreiss symmetrizer across glancing frequencies where roots coalesce carries the hard microlocal work.

**Wikipedia:** [Boundary value problem](https://en.wikipedia.org/wiki/Boundary_value_problem). It says: “In the study of differential equations, a boundary-value problem is a differential equation subjected to constraints called boundary conditions. A solution to a boundary value problem is a solution to the differential equation which also satisfies the boundary conditions.”

**Sources:**

- Sakamoto, Hyperbolic Boundary Value Problems (1982)

### Klainerman's null condition gives small 3D nonlinear waves global existence

**Remember:** Requiring quadratic derivative forms Q(ξ, ξ) to vanish on the light cone cancels resonant blow-up in 3D waves.

*Rules out counterexamples.* Rank \#11224. MSC 35L71 (Second-order semilinear hyperbolic equations), 35L05, 35B44. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A quadratic form Q in the derivatives ∂u satisfies the null condition when Q(ξ, ξ) = 0 for every light-cone vector ξ. The model case is Q₀ = (∂ₜu)² − \|∇u\|², which vanishes on plane waves that move at light speed.

**Problem.** In three space dimensions, if Q satisfies the null condition, □u = Q(∂u, ∂u) has global smooth solutions for small smooth compactly supported data. The excluded term matters: by John's theorem, □u = (∂ₜu)² has no global C² solution for nonzero such data.

**How the definition helps.** The null condition kills the product of the two slowly decaying derivatives, so the nonlinearity decays fast enough to integrate in time. John's equation keeps that product in (∂ₜu)², and the quote shows that every nonzero compactly supported solution blows up. For Q₀ the effect is exact, because v = exp(−u) solves □v = 0 when □u = Q₀.

**Paper or page:** [John's blow up examples and scattering solutions for semi-linear wave equations](https://arxiv.org/abs/2404.12878). It says: “Suppose u:ℝ³⁺¹→ℝ is a solution of ∂ₜ²u−Δu=(∂ₜu)², u(0,x)=u₀, ∂ₜu(0,x)=u₁ with smooth data of compact support u₀,u₁∈C∞₀. If u∈C²(ℝ³×\[0,∞)), then u=0 identically.”

**Sources:**

- [D. Christodoulou, Global solutions of nonlinear hyperbolic equations for small initial data, Comm. Pure Appl. Math. 39 (1986) 267–282](https://doi.org/10.1002/cpa.3160390205)
- [F. John, Blow-up for quasi-linear wave equations in three space dimensions, Comm. Pure Appl. Math. 34 (1981) 29–51](https://doi.org/10.1002/cpa.3160340103)

### Power-law wave speed t<sup>2k</sup> quantifies exact derivative loss in degenerate waves

**Remember:** For u<sub>tt</sub> − t<sup>2k</sup> u<sub>xx</sub> + b t<sup>k−1</sup> u<sub>x</sub> = 0, coefficient b fixes an exact finite Sobolev derivative loss.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11482. MSC 35L80 (Degenerate hyperbolic equations), 35M11. arXiv math.AP. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Tricomi-type degenerate hyperbolic equation u<sub>tt</sub> − t<sup>2k</sup> Δu + lower terms = 0 (k &gt; 0) is strictly hyperbolic for t &gt; 0 but has double characteristic roots collapsing at t = 0. Its principal balance on t<sup>k−1</sup> ∂<sub>x</sub> governs well-posedness.

**Problem.** For the model degenerate equation u<sub>tt</sub> − t<sup>2k</sup> u<sub>xx</sub> + b t<sup>k−1</sup> u<sub>x</sub> = 0, the Cauchy problem from t = 0 is C<sup>∞</sup> well-posed with an explicit finite loss of derivatives proportional to \|b\|/(k+1), whereas slower-vanishing lower-order terms destroy C<sup>∞</sup> solvability.

**How the definition helps.** Rescaling by the degenerate time coordinate τ = t<sup>k+1</sup>/(k+1) converts the PDE into a confluent hypergeometric / Euler–Poisson–Darboux model whose explicit solutions read off the exact derivative loss. Extending this to general variable coefficients requires weighted pseudodifferential energy estimates (Oleinik).

**Wikipedia:** [Euler–Tricomi equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Tricomi_equation). It says: “In mathematics, the Euler–Tricomi equation is a linear partial differential equation useful in the study of transonic flow. It is named after mathematicians Leonhard Euler and Francesco Giacomo Tricomi.”

**Sources:**

- Oleinik, On the Cauchy Problem for Weakly Hyperbolic Equations (1970)

### Smooth penalization solves nonlinear hyperbolic variational inequalities

**Remember:** Adding penalty (1/ε)β(u<sub>t</sub>) turns a unilateral nonlinear wave inequality into a smooth PDE passing cleanly to ε → 0.

*True by definition. Confidence: medium.* Rank \#11040. MSC 35L86 (Unilateral problems for nonlinear hyperbolic equations and variational inequalities with nonlinear hyperbolic operators), 49J40. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In the penalization method for a nonlinear hyperbolic variational inequality (such as constraining u<sub>t</sub> ∈ K for a closed convex set K), one solves the unconstrained penalized PDE u<sub>tt</sub><sup>ε</sup> − Δu<sup>ε</sup> + f(u<sup>ε</sup>) + (1/ε) β(u<sub>t</sub><sup>ε</sup>) = g, where β vanishes on K and is monotone outside K.

**Problem.** Lions and Strauss proved that uniform energy bounds on the penalized solutions u<sup>ε</sup> yield a weak limit solving the nonlinear hyperbolic variational inequality globally in time.

**How the definition helps.** Replacing the hard convex-set constraint by a smooth monotone restoring force (1/ε)β allows standard Galerkin existence and yields a positive penalty term in the energy identity that forces β(u<sub>t</sub><sup>ε</sup>) → 0 as ε → 0. Passing to the limit inside nonlinear terms still requires monotonicity or compactness.

**Wikipedia:** [Penalty method](https://en.wikipedia.org/wiki/Penalty_method). It says: “A penalty method replaces a constrained optimization problem by a series of unconstrained problems whose solutions ideally converge to the solution of the original constrained problem.”

**Sources:**

- Lions, Quelques méthodes de résolution des problèmes aux limites non linéaires (1969)

### Glimm's interaction potential makes small total variation persist globally

**Remember:** Adding Q = Σ \|σ\|\|σ′\| over approaching wave pairs creates a monotone functional keeping system TV uniformly small.

*Makes the theorem clean to state or prove.* Rank \#11225. MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The interaction potential Q of an approximate solution made of small waves is the sum of \|σ\|\|σ′\| over all pairs of approaching waves with strengths σ and σ′. Two waves approach if the left one belongs to a faster family, or if both belong to the same family and one is a shock.

**Problem.** For a strictly hyperbolic system whose fields are genuinely nonlinear or linearly degenerate, data of small total variation give a weak solution for all time. Its total variation stays bounded by a constant times that of the data, and with a convex entropy it can satisfy the entropy inequality.

**How the definition helps.** At an interaction, the total variation V can rise by at most C\|σ\|\|σ′\|. But Q falls by at least \|σ\|\|σ′\|, because that pair can never meet again. So V + C·Q never increases while the total variation is small, and this gives a uniform bound for the whole construction. The work moves into the interaction estimate for one Riemann problem and into compactness by Helly's theorem.

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707). It says: “Then there exists a constant δ&gt;0 such that, if the initial data satisfies ū∈L¹(ℝ;ℝⁿ), Tot.Var.{ū}≤δ, then (CP3) has a weak solution u=u(t,x) defined for all t≥0.”

**Sources:**

- [J. Glimm, Solutions in the large for nonlinear hyperbolic systems of equations, Comm. Pure Appl. Math. 18 (1965)](https://doi.org/10.1002/cpa.3160180408)

### The geometric control condition characterizes exact controllability of waves

**Remember:** When every length-T geodesic hits ω, high-frequency wave energy cannot hide and waves become exactly controllable.

*Makes the theorem clean to state or prove.* Rank \#10803. MSC 35L05 (Wave equation), 93B05, 93B07. arXiv math.AP, math.OC. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An open set ω satisfies the geometric control condition in time T when every unit-speed geodesic of length T meets ω. Geodesics are the paths of high-frequency waves, so this is a condition on rays only.

**Problem.** Let M be a compact Riemannian manifold without boundary, and let ω satisfy the geometric control condition in time T. Then a force supported in ω can bring any finite-energy wave on M to rest at time T.

**How the definition helps.** High-frequency wave energy travels along geodesics, so a condition on geodesics is exactly what the observability estimate needs at high frequency. Bardos, Lebeau and Rauch treat high frequencies by propagation of singularities and low frequencies by a compactness and uniqueness argument. On the round sphere, a set whose closure misses one great circle fails, because Gaussian beams carry energy along that circle.

**Paper or page:** [Controllability of the Schrödinger equation on unbounded domains without geometric control condition](https://arxiv.org/abs/2206.10204). It says: “The controlled wave equation in ℝᵈ is controllable in some time T if and only if S ⊂ ℝᵈ satisfies the GCC.”

**Sources:**

- [C. Bardos, G. Lebeau and J. Rauch, Sharp sufficient conditions for the observation, control, and stabilization of waves from the boundary, SIAM J. Control Optim. 30 (1992) 1024–1065](https://doi.org/10.1137/0330055)

### Morawetz's abc energy multiplier proves mixed-type uniqueness without kernels

**Remember:** Integrating (au + bu<sub>x</sub> + cu<sub>y</sub>)(K(y)u<sub>xx</sub> + u<sub>yy</sub>) produces a positive quadratic form proving uniqueness.

*True by definition. Confidence: medium.* Rank \#4103. MSC 35M12 (Boundary value problems for PDEs of mixed type), 35B45. arXiv math.AP. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Friedrichs's and Morawetz's abc multiplier method multiplies a mixed-type PDE K(y) u<sub>xx</sub> + u<sub>yy</sub> = f by a first-order differential multiplier M u = a u + b u<sub>x</sub> + c u<sub>y</sub> and integrates by parts over a Tricomi or Frankl domain to produce a nonnegative bulk and boundary quadratic form.

**Problem.** Whenever the boundary satisfies a star-shaped geometric condition, a single choice of (a, b, c) yields an a priori L<sup>2</sup> energy inequality proving uniqueness of smooth solutions and existence of weak solutions for Tricomi and Frankl problems without explicit kernels.

**How the definition helps.** Choosing b and c so the divergence identity's interior matrix is positive semidefinite regardless of the sign of K(y) completely bypasses the change of type. Showing that weak solutions obtained by duality are actually strong solutions requires Friedrichs's mollifier lemma near the sonic corners.

**Wikipedia:** [Cathleen Synge Morawetz](https://en.wikipedia.org/wiki/Cathleen_Synge_Morawetz). It says: “Morawetz's research was mainly in the study of the partial differential equations governing fluid flow, particularly those of mixed type occurring in transonic flow.”

**Sources:**

- Morawetz, A Uniqueness Theorem for Frankl's Problem (1954)
- Morawetz, Mixed Equations and Transonic Flow (2004)

### Morawetz's perturbation BVP proves smooth shock-free transonic airfoils are unstable

**Remember:** Linearizing transonic airfoil flow gives a mixed-type BVP whose adjoint uniqueness blocks smooth shock-free bumps.

*Rules out counterexamples. Confidence: medium.* Rank \#5714. MSC 35M12 (Boundary value problems for PDEs of mixed type), 76H05. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Given a smooth shock-free transonic flow past a symmetric airfoil, Morawetz's perturbation problem asks for a smooth solution to the linearized hodograph mixed-type PDE matching a small localized bump in the airfoil profile inside the supersonic pocket.

**Problem.** Morawetz's nonexistence theorem proves that smooth shock-free transonic flows are isolated: arbitrarily small smooth changes to the airfoil boundary inside the supersonic zone admit no smooth transonic flow and must develop shocks.

**How the definition helps.** By the abc energy multiplier, the adjoint problem has a nontrivial cokernel (or uniqueness forces zero perturbation), obstructing smooth solvability for generic boundary bumps. This resolved the decades-long transonic controversy in aerodynamics.

**Wikipedia:** [Cathleen Synge Morawetz](https://en.wikipedia.org/wiki/Cathleen_Synge_Morawetz). It says: “She was professor emerita at the Courant Institute of Mathematical Sciences at the New York University, where she had also served as director from 1984 to 1988.”

**Sources:**

- Morawetz, On the Non-Existence of Continuous Transonic Flows Past Profiles I–III (1956–1958)

### The Fichera drift sign partitions boundaries for degenerate elliptic–parabolic BVPs

**Remember:** Partitioning characteristic boundaries by Fichera drift b = (b<sub>i</sub> − ∂j a{ij})ν<sub>i</sub> fixes well-posed Dirichlet sets.

*Rules out counterexamples. Confidence: medium.* Rank \#7715. MSC 35M12 (Boundary value problems for PDEs of mixed type), 35J70, 35K65. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a second-order PDE with nonnegative principal matrix a<sub>ij</sub>(x) ∂<sub>i</sub> ∂<sub>j</sub> u + b<sub>i</sub>(x) ∂<sub>i</sub> u + c u = f (covering elliptic, parabolic, and mixed elliptic–parabolic equations), partition ∂Ω into the noncharacteristic part Σ<sub>3</sub> (a<sub>ij</sub> ν<sub>i</sub> ν<sub>j</sub> &gt; 0) and the characteristic parts Σ<sub>2</sub> (b &lt; 0), Σ<sub>1</sub> (b &gt; 0), Σ<sub>0</sub> (b = 0) using the Fichera function b = (b<sub>i</sub> − ∂j a{ij}) ν<sub>i</sub>.

**Problem.** Fichera's theorem proves that prescribing Dirichlet boundary values on Σ<sub>3</sub> ∪ Σ<sub>2</sub> while leaving Σ<sub>1</sub> ∪ Σ<sub>0</sub> free yields a well-posed weak boundary value problem unifying elliptic Dirichlet and parabolic initial-boundary problems in one criterion.

**How the definition helps.** Integrating by parts puts b u<sup>2</sup> directly on the characteristic boundary, so requiring u = 0 where b &lt; 0 leaves only the nonnegative boundary integral ∫<sub>Σ<sub>1</sub></sub> b u<sup>2</sup> ≥ 0 to close the L<sup>2</sup> energy estimate. Upgrading weak solutions to smooth classical solutions requires Oleinik–Radkevič's hypoellipticity machinery.

**Wikipedia:** [Gaetano Fichera](https://en.wikipedia.org/wiki/Gaetano_Fichera). It says: “Gaetano Fichera (8 February 1922 – 1 June 1996) was an Italian mathematician, working in mathematical analysis, linear elasticity, partial differential equations and several complex variables.”

**Sources:**

- Fichera, On a Unified Theory of Boundary Value Problems for Elliptic–Parabolic Equations of Second Order (1960)
- Oleinik &amp; Radkevič, Second Order Equations with Nonnegative Characteristic Form (1973)

### The Shizuta–Kawashima condition stabilizes composite hyperbolic–parabolic systems

**Remember:** Forbidding any hyperbolic eigenvector in the parabolic kernel gives global decay for compressible viscous flow.

*Rules out counterexamples. Confidence: medium.* Rank \#8719. MSC 35M30 (Mixed-type systems of PDEs), 35B40, 76N10. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symmetric hyperbolic–parabolic composite system A<sup>0</sup> U<sub>t</sub> + ∑ A<sup>j</sup> U<sub>x<sub>j</sub></sub> = ∑ B<sup>jk</sup> U<sub>x<sub>j</sub> x<sub>k</sub></sub> (such as compressible Navier–Stokes or thermoelasticity) satisfies the Shizuta–Kawashima condition if no eigenvector of ∑ ξ<sub>j</sub> A<sup>j</sup> (for ξ ≠ 0) lies in the kernel of the dissipation matrix ∑ ξ<sub>j</sub> ξ<sub>k</sub> B<sup>jk</sup>.

**Problem.** Under the Shizuta–Kawashima condition, every eigenmode is strictly damped for ξ ≠ 0, yielding a compensating skew-symmetric Fourier multiplier that proves global existence and diffusive decay for small perturbations.

**How the definition helps.** Exclusion of undamped hyperbolic eigenvectors guarantees a skew-symmetric matrix K(ξ) whose commutator with the hyperbolic part adds positive dissipation to the missing components in a perturbed energy functional. Extending the linear multiplier to quasilinear compressible Navier–Stokes requires high-order Sobolev energy–dissipation bootstrapping.

**Wikipedia:** [Compressible flow](https://en.wikipedia.org/wiki/Compressible_flow). It says: “Compressible flow (or gas dynamics) is the branch of fluid mechanics that deals with flows having significant changes in fluid density.”

**Sources:**

- Shizuta &amp; Kawashima, Systems of Equations of Hyperbolic–Parabolic Type with Applications to the Discrete Boltzmann Equation (1985)

### Admissible boundary spaces make Friedrichs mixed-type systems well-posed

**Remember:** Splitting A\_ν = M + N with N + N<sup>\*</sup> ≥ 0 and dual kernels yields matching primal and adjoint Friedrichs bounds.

*Rules out counterexamples. Confidence: medium.* Rank \#5289. MSC 35M30 (Mixed-type systems of PDEs), 35M32. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a Friedrichs symmetric positive system with boundary matrix A\_ν = ∑<sub>k</sub> ν<sub>k</sub> A<sup>k</sup>, a boundary condition (A\_ν − M) u = 0 is admissible when M + M<sup>\*</sup> ≥ 0 and the range of A\_ν − M meets the range of A\_ν + M<sup>\*</sup> cleanly so the formal adjoint boundary condition has the exact same nonnegative structure.

**Problem.** Under an admissible boundary condition, every Friedrichs mixed-type system has a unique strong solution whenever weak equals strong (e.g., on smooth noncharacteristic or constant-rank boundaries).

**How the definition helps.** Writing the boundary flux as (1/2)⟨u, (M + M<sup>\*</sup>) u⟩ ≥ 0 gives instant L<sup>2</sup> stability for both L and L<sup>\*</sup>, yielding weak existence by Hahn–Banach and strong uniqueness immediately. Proving 'weak = strong' near corners or points where the rank of A\_ν changes carries the real analytic work.

**Wikipedia:** [Boundary value problem](https://en.wikipedia.org/wiki/Boundary_value_problem). It says: “In the study of differential equations, a boundary-value problem is a differential equation subjected to constraints called boundary conditions.”

**Sources:**

- Friedrichs, Symmetric Positive Linear Differential Equations (1958)
- Ern, Guermond &amp; Caplain, An Intrinsic Criterion for the Bijectivity of Hilbert Operators Related to Friedrichs' Systems (2007)

### Beltrami complex form brings quasiconformal estimates to 2×2 elliptic–mixed systems

**Remember:** Packing a 2×2 system into ∂<sub>z̄</sub>w = μ∂<sub>z</sub> w + ν∂<sub>z</sub> w̄ brings quasiconformal distortion bounds to near-sonic BVPs.

*True by definition.* Rank \#7206. MSC 35M32 (Boundary value problems for mixed-type systems of PDEs), 30C62, 35J46. arXiv math.AP, math.CV. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A 2×2 first-order system in the plane—such as the subsonic Chaplygin–Tricomi or steady potential-streamfunction system—rewrites via w = u + iv as the Beltrami equation ∂<sub>z̄</sub> w = μ ∂<sub>z</sub> w + ν ∂<sub>z</sub> w̄, which is uniformly elliptic when \|μ\| + \|ν\| ≤ k &lt; 1 and degenerates toward mixed type as \|μ\| + \|ν\| → 1.

**Problem.** Bers's and Morrey's theory uses the Beltrami formulation and Stoïlow factorization to prove existence, uniqueness, and Hölder regularity of subsonic and near-sonic airfoil boundary value problems.

**How the definition helps.** Complexifying the two real equations into a single complex derivative relation makes every solution a holomorphic function composed with a quasiconformal homeomorphism, inheriting maximum principles and argument-principle winding counts automatically. Controlling blowup as \|μ\| → 1 at the sonic line remains the core mixed-type barrier.

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “Classically this differential equation was used by Gauss to prove the existence locally of isothermal coordinates on a surface with analytic Riemannian metric.”

**Sources:**

- Bers, Mathematical Aspects of Subsonic and Transonic Gas Dynamics (1958)

### Enthalpy and Baiocchi transforms cast elliptic–parabolic free boundaries cleanly

**Remember:** Integrating pressure vertically (Baiocchi) or using water content θ(h) turns mixed-type seepage into an inequality.

*True by definition. Confidence: medium.* Rank \#10125. MSC 35M86 (Unilateral problems for nonlinear PDEs of mixed type and variational inequalities with nonlinear partial differential operators of mixed type), 35R35, 49J40. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Unsaturated–saturated groundwater flow (Richards's equation ∂<sub>t</sub> θ(h) − div(K(θ)(∇h + e<sub>z</sub>)) = 0) is parabolic in the unsaturated zone (θ'(h) &gt; 0) and elliptic in the saturated zone (θ constant); Baiocchi's vertical integral w(x, z) = ∫<sub>z</sub><sup>H</sup> p(x, s) ds converts the steady dam free boundary into a nonlinear obstacle inequality on a fixed domain.

**Problem.** Recasting mixed elliptic–parabolic seepage and Stefan problems via Baiocchi's transform or monotone maximal graphs yields unique global weak solutions and locates the unknown phreatic free boundary as ∂{w &gt; 0}.

**How the definition helps.** Integrating across the free boundary jumps removes the Dirac flux singularity along the unknown interface, leaving a fixed-domain unilateral inequality solvable by monotone operator theory. Proving uniqueness for degenerate time-dependent Richards equations with rough coefficients still requires Alt–Luckhaus L<sup>1</sup> contraction.

**Wikipedia:** [Richards equation](https://en.wikipedia.org/wiki/Richards_equation). It says: “The Richards equation represents the movement of water in unsaturated soils, and is attributed to Lorenzo A. Richards who published the equation in 1931. It is a quasilinear partial differential equation; its analytical solution is often limited to specific initial and boundary conditions.”

**Sources:**

- Baiocchi, Su un problema di frontiera libera connesso a questioni di idraulica (1972)
- Alt &amp; Luckhaus, Quasilinear Elliptic–Parabolic Differential Equations (1983)

### Exit back-pressure fixes the transonic shock uniquely inside a de Laval nozzle

**Remember:** Prescribing supersonic inflow and subsonic exit pressure fixes a unique transonic shock inside a de Laval nozzle.

*Rules out counterexamples. Confidence: medium.* Rank \#11041. MSC 35M32 (Boundary value problems for mixed-type systems of PDEs), 76H05, 35L67. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In a converging–diverging (de Laval) nozzle, steady compressible Euler flow enters supersonically (hyperbolic) in the diverging section, jumps across an unknown transonic shock front Σ, and exits subsonically (elliptic) at prescribed outlet pressure p<sub>exit</sub>.

**Problem.** Xin–Yin and Chen–Feldman proved that in a diverging nozzle of moderate opening, prescribing the exit pressure determines a unique stable transonic shock position Σ and piecewise-smooth mixed-type Euler solution.

**How the definition helps.** Because the cross-sectional area increases downstream, shifting the shock location moves the downstream pressure monotonically, breaking the non-uniqueness present in flat ducts and fixing the elliptic–hyperbolic free boundary cleanly. Multidimensional shock stability requires coupling the elliptic subsonic BVP with the Rankine–Hugoniot free-boundary ODE.

**Wikipedia:** [De Laval nozzle](https://en.wikipedia.org/wiki/De_Laval_nozzle). It says: “A de Laval nozzle (or convergent–divergent nozzle, CD nozzle or con–di nozzle) is a tube that is pinched in the middle with a rapid convergence and gradual divergence. It is used to accelerate a compressible fluid to supersonic speeds in the axial (thrust) direction, by converting the thermal energy of the flow into kinetic energy.”

**Sources:**

- Chen &amp; Feldman, Multidimensional Transonic Shocks and Free Boundary Problems (2003)

### Characteristic tangency separates Keldysh from Tricomi mixed-type degeneracy

**Remember:** In Keldysh's x u<sub>xx</sub> + u<sub>yy</sub> = 0, tangent characteristics decide whether Dirichlet data on x = 0 must be dropped.

*Rules out counterexamples. Confidence: medium.* Rank \#11453. MSC 35M10 (PDEs of mixed type), 35L80. arXiv math.AP. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Unlike the Tricomi equation u<sub>xx</sub> + x u<sub>yy</sub> = 0 whose characteristics meet x = 0 orthogonally as cusps, the Keldysh equation x u<sub>xx</sub> + u<sub>yy</sub> + a u<sub>x</sub> = 0 has characteristics tangent to the sonic line x = 0.

**Problem.** Keldysh's theorem proves that whether Dirichlet data can be prescribed on the parabolic line x = 0 depends strictly on the lower-order coefficient a: data are prescribed when a &lt; 1 and must be omitted (replaced by boundedness) when a ≥ 1.

**How the definition helps.** Inspecting the indicial exponents {0, 1 − a} of the regular-singular Frobenius operator x ∂<sub>x</sub><sup>2</sup> + a ∂<sub>x</sub> immediately reveals whether two independent solutions stay bounded at x = 0. Extending this sharp threshold to higher dimensions yields the Keldysh–Fichera theory.

**Wikipedia:** [Euler–Tricomi equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Tricomi_equation). It says: “It is elliptic in the half plane x &gt; 0, parabolic at x = 0 and hyperbolic in the half plane x &lt; 0.”

**Sources:**

- Keldysh, On Certain Cases of Degeneration of Equations of Elliptic Type on the Boundary of a Domain (1951)

### Half-range splitting makes forward–backward parabolic IBVPs well-posed

**Remember:** Giving t = 0 data on {x &gt; 0} and t = T data on {x &lt; 0} for x u<sub>t</sub> = u<sub>xx</sub> splits positive and negative modes.

*Rules out counterexamples. Confidence: medium.* Rank \#11344. MSC 35M13 (Initial-boundary value problems for PDEs of mixed type), 35K20. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The forward–backward parabolic equation x u<sub>t</sub> = u<sub>xx</sub> on (−1, 1) × (0, T) evolves forward in time where x &gt; 0 and backward in time where x &lt; 0. Its well-posed Beals–Pagani boundary problem prescribes u(x, 0) for x &gt; 0, u(x, T) for x &lt; 0, and lateral boundary values at x = ±1.

**Problem.** Prescribing data at t = 0 on the forward half and at t = T on the backward half yields a unique finite-energy weak solution, whereas prescribing full initial data at t = 0 on all of (−1, 1) is Hadamard ill-posed.

**How the definition helps.** Multiplying by u and integrating over (−1, 1) × (0, T) puts (1/2) ∫<sub>0</sub><sup>1</sup> x u(x, T)<sup>2</sup> dx − (1/2) ∫<sub>−1</sub><sup>0</sup> x u(x, 0)<sup>2</sup> dx ≥ 0 on the unknown outflow faces, giving an immediate L<sup>2</sup> energy bound. Proving half-range completeness of the indefinite Sturm–Liouville eigenfunctions is the hard spectral step (Beals).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “In statistical mechanics and information theory, the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces, as in Brownian motion.”

**Sources:**

- Beals, Indefinite Sturm–Liouville Problems and Half-Range Completeness (1985)

### Quasi-variational inequalities solve coupled mixed-type thermoelastic contact systems

**Remember:** Letting convex cone K(u) depend on temperature or friction casts mixed-type contact as inequality fixed points.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11042. MSC 35M87 (Unilateral problems for mixed-type systems of PDEs and systems of variational inequalities with partial differential operators of mixed type), 49J40, 74M15. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** In a coupled mixed-type contact system—such as thermoelastic or frictional Signorini contact combining hyperbolic/elliptic elasticity with parabolic heat exchange—the unilateral constraint or friction threshold depends on the solution itself, defining a quasi-variational inequality u ∈ K(u), a(u, v − u) ≥ ⟨f, v − u⟩ for all v ∈ K(u).

**Problem.** Casting coupled unilateral mixed-type systems as quasi-variational inequalities yields existence of weak solutions via Schauder or Kakutani fixed-point theorems on the selection map w ↦ S(w).

**How the definition helps.** Freezing the state-dependent constraint K(w) reduces each step to a standard coercive variational inequality with a unique solution S(w), so compactness of the coupled parabolic/elliptic trace closes the fixed point. Uniqueness generally requires small friction coefficients or monotone thermal-contact laws.

**Wikipedia:** [Contact mechanics](https://en.wikipedia.org/wiki/Contact_mechanics). It says: “Contact mechanics is the study of the deformation of solids that touch each other at one or more points. A central distinction in contact mechanics is between stresses acting perpendicular to the contacting bodies' surfaces (known as normal stress) and frictional stresses acting tangentially between the surfaces (shear stress).”

**Sources:**

- Bensoussan &amp; Lions, Impulse Control and Quasi-Variational Inequalities (1984)
- Shillor, Sofonea &amp; Telega, Models and Analysis of Quasistatic Contact (2004)

### Plurisubharmonic L<sup>2</sup> weights solve ∂̄ globally on every pseudoconvex domain

**Remember:** Weighting L<sup>2</sup> by e<sup>−φ</sup> with strictly plurisubharmonic φ adds positive Hessian curvature to solve ∂̄u = f globally.

*True by definition.* Rank \#3151. MSC 35N15 (∂̄-Neumann problems and formal complexes in context of PDEs), 32W05, 32U05. arXiv math.AP, math.CV. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A smooth function φ on Ω ⊂ ℂ<sup>n</sup> is strictly plurisubharmonic when its complex Hessian matrix (∂<sup>2</sup> φ / ∂z<sub>j</sub> ∂z̄<sub>k</sub>) is positive definite everywhere. Hörmander's weighted Hilbert space L<sup>2</sup>(Ω, e<sup>−φ</sup>) twists the formal adjoint ∂̄<sup>\*\_φ</sup> by the gradient of φ.

**Problem.** Hörmander's L<sup>2</sup> existence theorem proves that on any pseudoconvex domain Ω ⊂ ℂ<sup>n</sup> with strictly plurisubharmonic weight φ, every ∂̄-closed (p, q)-form f with ∫ \|f\|<sup>2</sup> c<sup>−1</sup> e<sup>−φ</sup> &lt; ∞ admits a solution ∂̄u = f with ∫ \|u\|<sup>2</sup> e<sup>−φ</sup> ≤ ∫ \|f\|<sup>2</sup> c<sup>−1</sup> e<sup>−φ</sup>.

**How the definition helps.** Inserting the weight e<sup>−φ</sup> shifts the commutator \[∂̄, ∂̄<sup>\*\_φ</sup>\] by the strictly positive complex Hessian of φ, turning a boundary-free integration by parts into an instant coercive lower bound that yields existence by Riesz representation. Choosing singular weights φ = c log\|z − a\| turns this single estimate into the Ohsawa–Takegoshi extension theorem.

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “Let G⊂ℂn be a domain. One says that G is pseudoconvex (or Hartogs pseudoconvex) if there exists a continuous plurisubharmonic function φ on G such that the set {z∈G∣φ(z)&lt;x} is a relatively compact subset of G for all real numbers x.”

**Sources:**

- Hörmander, L<sup>2</sup> Estimates and Existence Theorems for the ∂̄ Operator (1965)

### Exact principal symbol sequences make elliptic complexes obey Hodge decomposition

**Remember:** Exact principal symbols 0 → σ(D<sub>0</sub>) → σ(D<sub>1</sub>) → … make every Laplacian Δ<sub>k</sub> = D<sub>k</sub><sup>\*</sup> D<sub>k</sub> + D<sub>k−1</sub> D<sub>k−1</sub><sup>\*</sup> elliptic.

*True by definition.* Rank \#3152. MSC 35N15 (∂̄-Neumann problems and formal complexes in context of PDEs), 58J10. arXiv math.AP, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A differential complex 0 → Γ(E<sub>0</sub>) →<sup>D<sub>0</sub></sup> Γ(E<sub>1</sub>) →<sup>D<sub>1</sub></sup> … → Γ(E<sub>m</sub>) → 0 with D<sub>k+1</sub> D<sub>k</sub> = 0 is an elliptic complex if its principal symbol sequence is exact at every nonzero cotangent vector ξ ≠ 0. Both the de Rham and Dolbeault complexes are prototypes.

**Problem.** On any compact manifold without boundary, every elliptic complex has finite-dimensional cohomology isomorphic to ker Δ<sub>k</sub>, admits an orthogonal Hodge decomposition Γ(E<sub>k</sub>) = ker Δ<sub>k</sub> ⊕ im D<sub>k−1</sub> ⊕ im D<sub>k</sub><sup>\*</sup>, and has a topological Euler characteristic computed by Atiyah–Singer.

**How the definition helps.** Exactness of the symbol complex makes σ(D<sub>k</sub>)<sup>\*</sup> σ(D<sub>k</sub>) + σ(D<sub>k−1</sub>) σ(D<sub>k−1</sub>)<sup>\*</sup> strictly positive definite on every nonzero covector ξ, immediately transferring standard elliptic Fredholm and regularity theory to the overdetermined complex. On manifolds with boundary, finding elliptic boundary conditions for complexes is substantially harder (e.g., ∂̄-Neumann).

**Wikipedia:** [Elliptic complex](https://en.wikipedia.org/wiki/Elliptic_complex). It says: “In mathematics, in particular in partial differential equations and differential geometry, an elliptic complex generalizes the notion of an elliptic operator to sequences. Elliptic complexes isolate those features common to the de Rham complex and the Dolbeault complex which are essential for performing Hodge theory.”

**Sources:**

- Wells, Differential Analysis on Complex Manifolds (3rd ed., 2008)

### Hans Lewy's complex vector field shows non-analytic PDEs can fail local solvability

**Remember:** Lewy's operator L = ∂<sub>x</sub> + i∂<sub>y</sub> − 2i(x+iy)∂<sub>t</sub> has \[L, L̄\] ≠ 0 and admits no local solutions for generic smooth f.

*Rules out counterexamples.* Rank \#6717. MSC 35N10 (Overdetermined systems of PDEs with variable coefficients), 35A01, 32V05. arXiv math.AP, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Lewy's operator on ℝ<sup>3</sup> is L = ∂<sub>x</sub> + i ∂<sub>y</sub> − 2i(x + iy) ∂<sub>t</sub>, the tangential Cauchy–Riemann operator ∂̄<sub>b</sub> on the strictly pseudoconvex boundary S<sup>3</sup> ⊂ ℂ<sup>2</sup>. Its non-vanishing Levi commutator \[L, L̄\] = −4i ∂<sub>t</sub> detects the strict pseudoconvexity of the ambient CR hypersurface.

**Problem.** Lewy proved that there exist smooth functions f ∈ C<sup>∞</sup>(ℝ<sup>3</sup>) for which L u = f has no distributional solution on any nonempty open subset of ℝ<sup>3</sup>, shattering the naive expectation that smooth linear PDEs are always locally solvable.

**How the definition helps.** Viewing L as the boundary operator ∂̄<sub>b</sub> shows that any solution u must jump across the boundary of a holomorphic function in ℂ<sup>2</sup>, forcing f to satisfy analytic-continuation rigidity violated by generic smooth data. This directly motivated Hörmander's bracket condition for local solvability.

**Wikipedia:** [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “In the mathematical study of partial differential equations, Lewy's example is a celebrated example, due to Hans Lewy, of a linear partial differential equation with no solutions. It shows that the analog of the Cauchy–Kovalevskaya theorem does not hold in the smooth category.”

**Sources:**

- Lewy, An Example of a Smooth Linear Partial Differential Equation Without Solution (1957)

### Bianchi identities propagate Einstein's overdetermined initial-value constraints

**Remember:** Gauss–Codazzi constraints on Σ stay zero because ∇<sup>μ</sup> G<sub>μν</sub> = 0 makes them solve a homogeneous wave PDE.

*True by definition.* Rank \#7207. MSC 35N20 (Overdetermined initial value problems for PDEs and systems of PDEs), 83C05, 35L72. arXiv math.AP, gr-qc. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the initial value formulation of Einstein's field equations, the ten equations G<sub>μν</sub> = 0 split on a spacelike slice Σ into six hyperbolic evolution equations plus four overdetermined elliptic constraint equations (Hamiltonian and momentum constraints) on the induced metric and second fundamental form (g, k).

**Problem.** If initial data (g, k) on Σ satisfy the overdetermined Gauss–Codazzi constraint equations, then the solution of the hyperbolic evolution equations automatically satisfies the full ten Einstein equations throughout the entire spacetime.

**How the definition helps.** Because the contracted Bianchi identity ∇<sup>μ</sup> G<sub>μν</sub> = 0 holds identically for every metric, the constraint violation components solve a homogeneous linear hyperbolic system with zero initial data, hence vanish everywhere by uniqueness. Constructing solutions to the elliptic constraint equations on Σ itself uses the conformal Lichnerowicz–York method.

**Wikipedia:** [Initial value formulation (general relativity)](https://en.wikipedia.org/wiki/Initial_value_formulation_%28general_relativity%29). It says: “The initial value formulation of general relativity is a reformulation of Albert Einstein's theory of general relativity that describes a universe evolving over time.”

**Sources:**

- Choquet-Bruhat, General Relativity and the Einstein Equations (2009)

### Syzygy compatibility resolutions govern solvability of constant-coefficient systems

**Remember:** Resolving a polynomial matrix P(D) by its syzygies Q(D) turns solvability of P(D)u = f into Q(D)f = 0.

*True by definition.* Rank \#8720. MSC 35N05 (Overdetermined systems of PDEs with constant coefficients), 35E20, 13D02. arXiv math.AP, math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For an overdetermined constant-coefficient system P(D) u = f, view P<sup>t</sup>(ξ) as a matrix over the polynomial ring ℂ\[ξ<sub>1</sub>, …, ξ<sub>n</sub>\]. By Hilbert's syzygy theorem, the kernel of P<sup>t</sup>(ξ) is finitely generated by a compatibility matrix Q(ξ) with Q(D) P(D) = 0.

**Problem.** The Ehrenpreis–Palamodov fundamental principle proves that on any convex open set Ω ⊂ ℝ<sup>n</sup>, the overdetermined system P(D) u = f is solvable in C<sup>∞</sup>(Ω) (or distributions) if and only if f satisfies the finite compatibility system Q(D) f = 0.

**How the definition helps.** Algebraic syzygies capture every differential identity annihilating P(D) in one finite matrix Q(D), turning PDE solvability into exactness of a free polynomial resolution on convex domains. Proving the analytic passage from algebraic exactness to division of entire Fourier–Laplace transforms is the deep core of Ehrenpreis–Palamodov.

**Wikipedia:** [Ehrenpreis's fundamental principle](https://en.wikipedia.org/wiki/Ehrenpreis%27s_fundamental_principle). It says: “In mathematical analysis, Ehrenpreis's fundamental principle, introduced by Leon Ehrenpreis, states: Every solution of a system (in general, overdetermined) of homogeneous partial differential equations with constant coefficients can be represented as the integral with respect to an appropriate Radon measure over the complex “characteristic variety” of the system.”

**Sources:**

- Ehrenpreis, Fourier Analysis in Several Complex Variables (1970)
- Palamodov, Linear Differential Operators with Constant Coefficients (1970)

### Carleman weight estimates give unique continuation for overdetermined Cauchy IBVPs

**Remember:** Weighting a PDE by e<sup>τφ</sup> with pseudoconvex φ crushes interior errors as τ → ∞, giving lateral Cauchy uniqueness.

*True by definition. Confidence: medium.* Rank \#8196. MSC 35N30 (Overdetermined initial-boundary value problems for PDEs and systems of PDEs), 35B60, 35R30. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** An overdetermined initial-boundary value problem prescribes both Dirichlet u and Neumann ∂\_ν u data on a portion Γ × (0, T) of the lateral boundary of an evolution PDE (heat, wave, or Schrödinger). A Carleman estimate bounds ‖e<sup>τφ</sup> u‖ uniformly in large parameter τ &gt; 0 by ‖e<sup>τφ</sup> P u‖ plus boundary terms on Γ.

**Problem.** Whenever the level sets of φ are strongly pseudoconvex for the operator P, the Carleman estimate proves that zero Cauchy data (u = ∂\_ν u = 0) on Γ × (0, T) force u ≡ 0 in the interior, yielding unique continuation and logarithmic stability for inverse IBVPs.

**How the definition helps.** Separating the conjugated operator e<sup>τφ</sup> P e<sup>−τφ</sup> into symmetric and skew-symmetric parts creates a large positive commutator proportional to τ that dominates all lower-order terms, making u vanish where φ exceeds its boundary value as τ → ∞. Constructing global pseudoconvex Carleman weights for anisotropic wave or Lamé systems is the hard geometric obstacle.

**Wikipedia:** [Carleman's inequality](https://en.wikipedia.org/wiki/Carleman%27s_inequality). It says: “Carleman's inequality is an inequality in mathematics, named after Torsten Carleman, who proved it in 1923 and used it to prove the Denjoy–Carleman theorem on quasi-analytic classes.”

**Sources:**

- Carleman, Sur un problème d'unicité pour les systèmes d'équations aux dérivées partielles à deux variables indépendantes (1939)
- Tataru, Unique Continuation Problems for Partial Differential Equations (2004)

### Jet prolongations and Spencer cohomology test formal integrability algebraically

**Remember:** Lifting a PDE to jet bundles J<sup>k</sup> E turns formal integrability into surjective maps and zero Spencer cohomology.

*True by definition.* Rank \#6718. MSC 35N10 (Overdetermined systems of PDEs with variable coefficients), 58H10. arXiv math.AP, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A k-th order overdetermined PDE is realized geometrically as a submanifold R<sub>k</sub> ⊂ J<sup>k</sup> E of the k-jet bundle, with prolongations R<sub>k+r</sub> ⊂ J<sup>k+r</sup> E obtained by differentiating r times. The system is formally integrable if every projection R<sub>k+r+1</sub> → R<sub>k+r</sub> is surjective, unobstructed by the algebraic Spencer δ-cohomology of its symbol.

**Problem.** Goldschmidt's criterion proves that if R<sub>k+1</sub> → R<sub>k</sub> is surjective and the symbol's Spencer cohomology H<sup>m,2</sup> vanishes for all m ≥ k, then all higher prolongations are automatically surjective and formal power-series solutions exist at every point.

**How the definition helps.** Lifting derivatives into coordinate-free jet fibers separates algebraic symbol obstructions (finite-dimensional linear algebra in Spencer cohomology) from geometric integrability checks at order k + 1 alone. Upgrading formal power series to convergent or smooth solutions still requires real analyticity (Cartan–Kähler) or ellipticity.

**Wikipedia:** [Jet bundle](https://en.wikipedia.org/wiki/Jet_bundle). It says: “In differential topology, the jet bundle is a certain construction that makes a new smooth fiber bundle out of a given smooth fiber bundle. It makes it possible to write differential equations on sections of a fiber bundle in an invariant form.”

**Sources:**

- Goldschmidt, Integrability Criteria for Systems of Nonlinear Partial Differential Equations (1967)
- Spencer, Overdetermined Systems of Linear Partial Differential Equations (1969)

### Cartan–Kuranishi prolongation brings analytic overdetermined IVPs to involutive form

**Remember:** Alternating differentiation and adjoining integrability constraints terminates finitely at an involutive IVP.

*True by definition. Confidence: medium.* Rank \#9702. MSC 35N20 (Overdetermined initial value problems for PDEs and systems of PDEs), 58A15. arXiv math.AP, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a general overdetermined analytic PDE system, Cartan–Kuranishi prolongation repeatedly differentiates all equations (prolonging to higher jets) and projects out hidden lower-order integrability conditions until either a contradiction appears or the system becomes involutive with fixed Cartan characters s<sub>1</sub>, …, s<sub>n</sub>.

**Problem.** The Cartan–Kuranishi theorem guarantees that under generic constant-rank assumptions, this finite prolongation algorithm terminates at an involutive system whose analytic Cauchy problem is uniquely solved by Cartan–Kähler using initial data parameterized by the Cartan characters.

**How the definition helps.** By Hilbert's basis theorem on the polynomial symbol module, the ascending chain of hidden integrability conditions must stabilize in finitely many steps, reducing arbitrary overdetermined IVPs to Cartan–Kähler's normal form. Computing the exact branching of singular loci where rank drops remains delicate.

**Wikipedia:** [Cartan–Kähler theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93K%C3%A4hler_theorem). It says: “In mathematics, the Cartan–Kähler theorem is a major result on the integrability conditions for differential systems, in the case of analytic functions, for differential ideals I. It is named for Élie Cartan and Erich Kähler.”

**Sources:**

- Kuranishi, On E. Cartan's Prolongation Theorem of Exterior Differential Systems (1957)
- Bryant et al., Exterior Differential Systems (1991)

### Levi pseudoconvexity makes the overdetermined ∂̄-Neumann problem solvable in L²

**Remember:** Nonnegative Levi form on complex boundary tangents gives Kohn's L² estimate and solves ∂̄u = f globally.

*Rules out counterexamples.* Rank \#11411. MSC 35N15 (∂̄-Neumann problems and formal complexes in context of PDEs), 32W05, 32T15. arXiv math.AP, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A C² domain G = {ρ &lt; 0} in ℂⁿ is Levi pseudoconvex if the Levi form Σ (∂²ρ/∂z<sub>i</sub> ∂z̄<sub>j</sub>) w<sub>i</sub> w̄<sub>j</sub> is nonnegative on the complex tangent space Σ (∂ρ/∂z<sub>j</sub>) w<sub>j</sub> = 0 at every boundary point.

**Problem.** On every bounded pseudoconvex domain in ℂⁿ, the overdetermined inhomogeneous Cauchy–Riemann system ∂̄u = f (with ∂̄f = 0) admits an L² solution via the ∂̄-Neumann problem.

**How the definition helps.** In Kohn–Morrey–Hörmander's integration-by-parts identity for ‖∂̄u‖² + ‖∂̄\*u‖², the boundary integral is precisely the Levi form of ∂G. Requiring Levi pseudoconvexity makes that boundary term nonnegative, immediately yielding the basic L² coercivity estimate for solving ∂̄u = f.

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “More specifically, with a C² boundary, it can be shown that G has a defining function, i.e., that there exists ρ : ℂⁿ → ℝ which is C² so that G = {ρ &lt; 0}, and ∂G = {ρ = 0}. Now, G is pseudoconvex if and only if for every p ∈ ∂G and w in the complex tangent space at p, that is, ∇ρ(p)w = Σ (∂ρ(p)/∂z<sub>j</sub>) w<sub>j</sub> = 0, we have Σ (∂²ρ(p)/∂z<sub>i</sub> ∂z̄<sub>j</sub>) w<sub>i</sub> w̄<sub>j</sub> ≥ 0.”

**Sources:**

- L. Hörmander, L² estimates and existence theorems for the ∂̄ operator, Acta Math. 113 (1965), 89–152
- E. J. Straube, Lectures on the L²-Sobolev Theory of the ∂̄-Neumann Problem (2010)

### Wave operators and the S-matrix conjugate interacting dynamics to free motion

**Remember:** Defining Ω\_± = s-lim e<sup>itH</sup>e<sup>−itH<sub>0</sub></sup> makes S = Ω\_+<sup>\*</sup> Ω\_− unitary and conjugates H to H<sub>0</sub> on scattering states.

*True by definition.* Rank \#1241. MSC 35P25 (Scattering theory for PDEs), 47A40, 81U05. arXiv math.AP, math.SP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For a free Hamiltonian H<sub>0</sub> = −Δ and short-range perturbation H = −Δ + V, the Møller wave operators Ω\_± = s-lim<sub>t→±∞</sub> e<sup>itH</sup> e<sup>−itH<sub>0</sub></sup> map incoming and outgoing free states to interacting states, and the scattering operator is S = Ω\_+<sup>\*</sup> Ω\_−.

**Problem.** When asymptotic completeness holds (Ran Ω\_+ = Ran Ω\_− = H<sub>ac</sub>(H)), the wave operators unitarily conjugate H\|\_{H<sub>ac</sub>} to free motion H<sub>0</sub>, the S-matrix is unitary on L<sup>2</sup>, and Levinson's theorem counts bound states from the total scattering phase shift.

**How the definition helps.** Taking strong time limits automatically produces the exact intertwining relation H Ω\_± = Ω\_± H<sub>0</sub>, reducing long-time spectral dynamics on the continuous subspace to free dispersion. Proving existence (Cook's method) is quick for short-range V, while proving asymptotic completeness is the main theorem of mathematical scattering theory (Enss, Mourre, Sigal–Soffer).

**Wikipedia:** [S-matrix](https://en.wikipedia.org/wiki/S-matrix). It says: “In physics, the S-matrix or scattering matrix is a matrix that relates the initial state and the final state of a physical system undergoing a scattering process. It is used in quantum mechanics, scattering theory and quantum field theory (QFT).”

**Sources:**

- Reed &amp; Simon, Methods of Modern Mathematical Physics III: Scattering Theory (1979)

### Limiting absorption extends the resolvent cleanly onto continuous spectrum

**Remember:** Weakening L<sup>2</sup> to weighted spaces L<sup>2</sup><sub>s</sub> → L<sup>2</sup><sub>−s</sub> makes (H − λ ∓ iε)<sup>−1</sup> converge as ε ↓ 0, ruling out σ<sub>sc</sub>.

*True by definition.* Rank \#8197. MSC 35P25 (Scattering theory for PDEs), 47A40, 35J10. arXiv math.AP, math.SP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The limiting absorption principle states that although the resolvent R(λ ± iε) = (H − λ ∓ iε)<sup>−1</sup> blows up in L<sup>2</sup> → L<sup>2</sup> as ε ↓ 0 for λ in the essential spectrum, it converges in operator norm between weighted spaces L<sup>2</sup><sub>s</sub>(ℝ<sup>n</sup>) → L<sup>2</sup><sub>−s</sub>(ℝ<sup>n</sup>) for any s &gt; 1/2.

**Problem.** Agmon's theorem proves that short-range Schrödinger operators −Δ + V satisfy the limiting absorption principle away from thresholds and eigenvalues, immediately proving absence of singular continuous spectrum and asymptotic completeness of scattering.

**How the definition helps.** Paying polynomial spatial decay ⟨x⟩<sup>−s</sup> (s &gt; 1/2) turns the oscillatory boundary value of the Fourier multiplier (\|ξ\|<sup>2</sup> − λ − i0)<sup>−1</sup> into a bounded trace operator on the energy sphere {\|ξ\|<sup>2</sup> = λ}, via the Sobolev trace theorem. Handling long-range potentials or N-body systems requires Mourre's positive-commutator method.

**Wikipedia:** [Limiting absorption principle](https://en.wikipedia.org/wiki/Limiting_absorption_principle). It says: “In mathematics, the limiting absorption principle (LAP) is a concept from operator theory and scattering theory that consists of choosing the "correct" resolvent of a linear operator at the essential spectrum based on the behavior of the resolvent near the essential spectrum.”

**Sources:**

- Agmon, Spectral Properties of Schrödinger Operators and Scattering Theory (1975)

### Finite-perimeter sets guarantee minimizers of the Cheeger ratio exist

**Remember:** Measuring perimeter as TV(1<sub>E</sub>) in BV gives compactness so every bounded open set attains a Cheeger minimizer.

*Rules out counterexamples.* Rank \#11226. MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49Q20, 49Q10. arXiv math.AP, math.SP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Cheeger constant h(Ω) is the infimum of P(E)/\|E\| over sets E ⊂ Ω of finite perimeter and positive volume. The perimeter P(E) is the total variation of the indicator function of E, measured in all of ℝⁿ. A Cheeger set is a set E that attains the infimum.

**Problem.** Every bounded open set Ω ⊂ ℝⁿ has a Cheeger set. For a planar convex body, the Cheeger set is unique and convex and touches the boundary.

**How the definition helps.** By the quoted lower semicontinuity, perimeter can only drop in an L¹ limit of a minimizing sequence, so the limit set is a minimizer. BV compactness gives the limit, and the isoperimetric inequality keeps its volume away from zero. Cheeger sets touch the boundary; in a square, the Cheeger set is the square with rounded corners. So sets with closure inside Ω never attain h.

**Paper or page:** [The Cheeger constant as limit of Sobolev-type constants](https://arxiv.org/abs/2307.15618), [Cheeger sets for rotationally symmetric planar convex bodies](https://arxiv.org/abs/2402.00800). It says: “Let (u<sub>n</sub>) ⊂ BV₀(Ω) be such that u<sub>n</sub> → u in L¹(ℝᴺ). Then \|Du\|(ℝᴺ) ≤ liminf<sub>n→∞</sub> \|Du<sub>n</sub>\|(ℝᴺ).”

**Sources:** none listed.

### The JKO scheme makes Fokker–Planck the Wasserstein gradient flow of entropy

**Remember:** Minimizing W₂(ρ, ρₖ)²/(2h) + F(ρ) each step converges to Fokker–Planck, turning entropy decay into steepest descent.

*Makes the theorem clean to state or prove.* Rank \#5715. MSC 35Q84 (Fokker-Planck equations), 49Q22. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Wasserstein distance W₂ between two probability densities is the least root-mean-square distance by which mass must move to turn one into the other. The JKO scheme with time step h picks ρₖ₊₁ to minimise W₂(ρ, ρₖ)²/(2h) + F(ρ). Here F(ρ) = ∫Ψρ + ∫ρ log ρ is the free energy.

**Problem.** Let Ψ ≥ 0 be smooth with \|∇Ψ\| ≤ C(Ψ + 1), and let the initial density have finite second moment and free energy. Then as h → 0 the JKO steps converge to the solution of ∂ₜρ = Δρ + div(ρ∇Ψ), so this Fokker–Planck equation is the steepest descent of F for W₂.

**How the definition helps.** The Euler–Lagrange equation of each step sets the transport displacement to ρₖ₊₁, divided by h, equal to −∇(Ψ + log ρₖ₊₁). This is a time-discrete Fokker–Planck equation. The free energy decreases along the scheme by construction, so a priori bounds come free, and compactness gives the limit.

**nLab:** [Wasserstein metric](https://ncatlab.org/nlab/show/Wasserstein+metric). It says: “By (JKO) the heat flow/diffusion equation on X is the gradient flow of the Boltzman-Shannon entropy functional with respect to the Wasserstein metric.”

**Sources:**

- [R. Jordan, D. Kinderlehrer and F. Otto, The variational formulation of the Fokker–Planck equation, SIAM Journal on Mathematical Analysis 29 (1998), 1–17](https://doi.org/10.1137/S0036141096303359)

### Scale-invariant Prodi–Serrin norms force Leray–Hopf solutions to be smooth

**Remember:** Finite Lˢ<sub>t</sub> Lʳ<sub>x</sub> norm with 2/s + 3/r = 1 (r &gt; 3) matches Navier–Stokes scaling and bootstraps weak flows to C∞.

*Makes the theorem clean to state or prove.* Rank \#6213. MSC 35Q30 (Navier-Stokes equations), 35B65, 76D05. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A velocity is in a Serrin class if its Lʳ norm in space has finite Lˢ norm in time, with 2/s + 3/r = 1 and r &gt; 3. The Navier–Stokes equations keep their form when u(x,t) is replaced by λu(λx, λ²t). These mixed norms are exactly the ones that this scaling leaves unchanged.

**Problem.** Let u be a Leray–Hopf solution of three-dimensional Navier–Stokes flow with smooth data: a finite-energy weak solution that obeys the energy inequality. Then u is smooth on any time interval where it lies in a Serrin class.

**How the definition helps.** A scale-invariant norm with s finite is small on short time intervals at every scale at once. So the nonlinear term is a small perturbation of the heat equation, and the weak solution equals the smooth mild solution. The energy bounds alone give only 2/s + 3/r = 3/2, and this gap from 1 is why they are not known to give regularity.

**Paper or page:** [On the Regularity of Navier-Stokes Equations in Critical Space](https://arxiv.org/abs/2507.03881). It says: “If u(x,t) is a Leray-Hopf weak solution of Navier-Stokes equations, and in addition u(x,t) ∈ Lˢ(−T,t₀; Lˡ(ℝ³)) while 3/l+2/s=1, l≥3. Then u(x,t) is smooth in ℝ³ × \[−T,t₀\].”

**Sources:**

- [James Serrin, On the interior regularity of weak solutions of the Navier–Stokes equations, Archive for Rational Mechanics and Analysis 9 (1962), 187–195](https://doi.org/10.1007/BF00253344)

### Almost periodicity modulo symmetries isolates minimal non-scattering NLS

**Remember:** Quotienting by scaling and translation makes a minimal blow-up NLS orbit precompact, exposing it to rigidity proofs.

*Makes the theorem clean to state or prove.* Rank \#7716. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35P25, 35B40. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A solution of a nonlinear Schrödinger equation is almost periodic modulo symmetries when its orbit stays in one compact set of the critical space after suitable time-dependent symmetries. The critical space is the Sobolev space whose norm the scaling of the equation leaves unchanged. The symmetries are rescalings and translations, and also Galilean boosts in the mass-critical case.

**Problem.** Suppose some solutions with mass or energy below a threshold, or with bounded critical norm, fail to scatter, that is, to approach free waves as t → ±∞. Then some solution at the smallest failing level is almost periodic modulo symmetries and blows up, with infinite spacetime norm, in both time directions.

**How the definition helps.** The profile decomposition splits bad data into profiles that separate in scale, position or frequency. Minimality forces exactly one profile, which gives the compactness. So the global theorem reduces to ruling out one compact solution, which a Morawetz or virial identity does.

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “Then there exists a maximal-lifespan solution u: I×ℝᵈ→ℂ to (nls) such that u ∈ L<sup>∞</sup><sub>t</sub>Ḣ^(s<sub>c</sub>)<sub>x</sub>(I×ℝᵈ), u is almost periodic modulo symmetries, and u blows up both forward and backward in time.”

**Sources:**

- [C. E. Kenig and F. Merle, Global well-posedness, scattering and blow-up for the energy-critical, focusing, non-linear Schrödinger equation in the radial case, Invent. Math. 166 (2006) 645–675](https://doi.org/10.1007/s00222-006-0011-4)

### Phase mixing in collisionless Vlasov plasma damps electric waves without collisions

**Remember:** Free-streaming shear f(x − vt, v) pushes spatial modes into high v-frequencies, damping E(t) without collisions.

*Makes the theorem clean to state or prove.* Rank \#6719. MSC 35Q83 (Vlasov equations), 35B40, 82D10. arXiv math.AP, physics.plasm-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Vlasov–Poisson system ∂<sub>t</sub> f + v·∇<sub>x</sub> f + E·∇<sub>v</sub> f = 0, E = −∇Φ, −ΔΦ = ∫ f dv − 1 models a collisionless plasma; Landau damping is the decay of the macroscopic electric field E(t) → 0 as t → ∞ while the phase-space density f converges only weakly.

**Problem.** Mouhot–Villani theorem: analytic or Gevrey perturbations of a Penrose-stable homogeneous equilibrium in the periodic Vlasov–Poisson equation undergo nonlinear Landau damping, with E(t) decaying exponentially even though the PDE is time-reversible and conserves entropy.

**How the definition helps.** Changing to free-streaming coordinates y = x − vt shows spatial Fourier mode k oscillating as exp(ik·vt), so Riemann–Lebesgue phase mixing kills velocity averages ∫ f dv rapidly whenever f has analytic velocity regularity. The hard work is defeating plasma echoes via Gevrey gliding-regularity norms.

**Wikipedia:** [Landau damping](https://en.wikipedia.org/wiki/Landau_damping). It says: “In physics, Landau damping is a mechanism by which oscillations in a charged medium (typically a plasma) are damped by non-collisional interactions with said medium. This phenomenon prevents an instability from developing, and creates a region of stability in the parameter space.”

**Sources:**

- C. Mouhot and C. Villani, On Landau damping, Acta Math. (2011)

### Invariant Gibbs measures give global NLS flows for rough periodic data

**Remember:** Weighting Gaussian free fields by exp(−¼∫\|u\|⁴) builds an invariant measure replacing energy conservation below H¹.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10126. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35R60, 37K06. arXiv math.AP, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Gibbs measure of the defocusing cubic Schrödinger equation on the circle is a Gaussian random field weighted by exp(−¼∫\|u\|⁴). It is formally exp(−H(u)) du, with H the Hamiltonian, and it lives on functions rougher than H¹ᐟ².

**Problem.** The defocusing cubic Schrödinger equation on the circle is globally well-posed for almost every initial datum under its Gibbs measure (Bourgain). The flow keeps the Gibbs measure invariant.

**How the definition helps.** Invariance does the job of a conservation law, because the solution is large at time t with the same small probability as at time 0. So bounds hold uniformly in time on a set of large measure. Then the local Bourgain-space solution, which exists at the roughness where the measure lives, extends to all times.

**Paper or page:** [Gibbs dynamics for fractional nonlinear Schrödinger equations with weak dispersion](https://arxiv.org/abs/2306.07645v2). It says: “Then, the defocusing renormalized FNLS (FNLS2) on 𝕋 is globally well-posed almost surely with respect to the Gibbs measure ρ in (Gibbs). Moreover, the flow maps satisfy the usual group (flow) property and keep the Gibbs measure dρ invariant.”

**Sources:**

- [J. Bourgain, Periodic nonlinear Schrödinger equation and invariant measures, Comm. Math. Phys. 166 (1994) 1–26](https://doi.org/10.1007/BF02099299)

### The critical L² energy class makes 2D Navier–Stokes weak solutions unique

**Remember:** Continuity in L² matches 2D Navier–Stokes scaling, making every finite-energy weak solution unique and global.

*Rules out counterexamples.* Rank \#10485. MSC 35Q30 (Navier-Stokes equations), 35A02, 76D03. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A weak solution of two-dimensional Navier–Stokes flow is in the class C(L²) when its velocity is continuous in time with values in L². In two dimensions the scaling u(x,t) ↦ λu(λx, λ²t) leaves the L² norm unchanged, so this energy class is critical.

**Problem.** On the two-dimensional torus, each divergence-free velocity in L² starts exactly one weak solution in C(L²), and it is a Leray–Hopf solution. For data in Lᵖ with p &lt; 2, weak solutions in C(Lᵖ) are not unique.

**How the definition helps.** Cheskidov and Luo show that every weak solution in C(L²) is a Leray–Hopf solution, so Ladyzhenskaya's inequality puts it in L⁴ of space-time. That is enough to compare two solutions by Gronwall's inequality. Their solutions in C(Lᵖ), p &lt; 2, can follow any smooth positive energy profile on most times, so C(L²) cannot be weakened.

**Wikipedia:** [Ladyzhenskaya's inequality](https://en.wikipedia.org/wiki/Ladyzhenskaya%27s_inequality). It says: “The original such inequality, for functions of two real variables, was introduced by Ladyzhenskaya in 1958 to prove the existence and uniqueness of long-time solutions to the Navier–Stokes equations in two spatial dimensions”

**Paper or page:** [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117), [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117), [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117). It says: “For any divergence-free u₀ ∈ L²(𝕋²), there is only one weak solution in the class C<sub>t</sub> L² with initial data u₀.”

**Sources:**

- [Alexey Cheskidov and Xiaoyutao Luo, L²-critical nonuniqueness for the 2D Navier–Stokes equations, arXiv:2105.12117](https://arxiv.org/abs/2105.12117)

### The superposition principle equates Fokker–Planck and martingale uniqueness

**Remember:** Lifting measure-valued Fokker–Planck solutions to path-space martingale laws makes PDE and SDE uniqueness equivalent.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9703. MSC 35Q84 (Fokker-Planck equations), 60H10, 60J60. arXiv math.PR, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Let L = b·∇ + ½a:∇². A solution of its martingale problem is a law on paths under which φ(Xₜ) − ∫₀ᵗ Lφ(Xₛ) ds is a martingale for each test function φ. By Itô's formula, its time marginals solve the Fokker–Planck equation ∂ₜμ = L\*μ weakly.

**Problem.** For bounded measurable coefficients, every weak solution of the Fokker–Planck equation by probability measures is the family of time marginals of a martingale solution. So the Fokker–Planck equation has unique measure solutions from every initial law exactly when the martingale problem does.

**How the definition helps.** Marginals of martingale solutions solve Fokker–Planck by the definition and Itô's formula. The work went into the converse, the superposition principle, which lifts a curve of measures to a law on paths. Its proof smooths the coefficients and uses tightness. With it, uniqueness results for rough Fokker–Planck equations give uniqueness for SDEs with rough or degenerate coefficients.

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “DiPerna and Lions' results on the transport equation were later extended by Luigi Ambrosio to the setting of bounded variation, and by Alessio Figalli to the context of stochastic processes.”

**Sources:**

- [A. Figalli, Existence and uniqueness of martingale solutions for SDEs with rough or degenerate coefficients, Journal of Functional Analysis 254 (2008), 109–153](https://doi.org/10.1016/j.jfa.2007.09.020)

### Hydrostatic balance makes 3D geophysical primitive equations globally well-posed

**Remember:** Replacing vertical Navier–Stokes momentum by ∂<sub>z</sub> p = −gρ turns vertical velocity diagnostic and yields global 3D regularity.

*Makes the theorem clean to state or prove.* Rank \#6720. MSC 35Q86 (PDEs in connection with geophysics), 35Q30, 76D03. arXiv math.AP, physics.ao-ph. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The primitive equations of ocean and atmospheric dynamics replace the vertical momentum equation of 3D Navier–Stokes by the hydrostatic balance ∂<sub>z</sub> p = −gρ, recovering vertical velocity w directly from horizontal divergence via w(z) = −∫₀ᶻ div<sub>h</sub> v dz′.

**Problem.** Cao–Titi theorem (2007): unlike the open 3D Navier–Stokes regularity problem, the 3D viscous primitive equations admit a unique global strong solution for arbitrary large H¹ initial data.

**How the definition helps.** Splitting horizontal velocity into its depth-averaged barotropic part (which obeys a 2D-like equation) and baroclinic fluctuation exploits the hydrostatic pressure structure to yield a priori L⁶ bounds that close global H¹ estimates. The hard work lies in deriving the non-obvious L⁶ baroclinic energy estimate.

**Wikipedia:** [Primitive equations](https://en.wikipedia.org/wiki/Primitive_equations). It says: “The primitive equations are a set of nonlinear partial differential equations that are used to approximate global atmospheric flow and are used in most atmospheric models. Conservation of momentum: Consisting of a form of the Navier–Stokes equations that describe hydrodynamical flow on the surface of a sphere under the assumption that vertical motion is much smaller than horizontal motion (hydrostasis)”

**Sources:**

- C. Cao and E. S. Titi, Global well-posedness of the three-dimensional viscous primitive equations of large scale ocean and atmosphere dynamics, Ann. of Math. (2007)

### Bourgain spaces X<sup>s,b</sup> make dispersive PDEs well-posed at low regularity

**Remember:** Weighting spacetime Fourier modes by ⟨ξ⟩ˢ⟨τ + \|ξ\|²⟩ᵇ tracks distance from the dispersion curve for contraction.

*True by definition. Confidence: medium.* Rank \#10486. MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 42B37, 35A01. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Bourgain space X(s, b) contains the functions whose space-time Fourier transform, times ⟨ξ⟩ˢ⟨τ + \|ξ\|²⟩ᵇ, is square integrable, with ⟨a⟩ = √(1 + a²). The second weight measures the distance from the paraboloid τ = −\|ξ\|², which carries the space-time Fourier transform of every free Schrödinger wave. The same definition works on the circle, where ξ runs over the integers.

**Problem.** The cubic Schrödinger equation on the circle is locally well-posed in L², and conservation of mass makes it globally well-posed (Bourgain). The solution is the fixed point of a contraction in X(0, b) for some b slightly above 1/2.

**How the definition helps.** A free wave cut off in time has X(s, b) norm at most C‖f‖ in Hˢ, because its transform stays near the paraboloid. In the ordinary space-time Sobolev space the same wave costs an extra factor ⟨ξ⟩ to the power 2b, so no contraction starts there. The work moves into Bourgain's estimate ‖u‖ in L⁴ ≤ C‖u‖ in X(0, 3/8) on the circle, proved by counting lattice points.

**Paper or page:** [Small Time Behavior and Summability for the Schrödinger Equation](https://arxiv.org/abs/1907.11966v3). It says: “For every b &gt; 1/2 and δ &gt; 0, the following continuous embedding holds: X<sup>(s,b)</sup>\_δ ↪︎ C⁰ₜHˢₓ(\[−δ,δ\]×ℝ). Linear estimate: ‖e<sup>(it∂ₓₓ)</sup>f‖\_(X<sup>(s,b)</sup>\_δ) ≲\_(s,b) ‖f‖\_(Hˢ) whenever the right-hand side is finite.”

**Sources:**

- [J. Bourgain, Fourier transform restriction phenomena for certain lattice subsets and applications to nonlinear evolution equations I. Schrödinger equations, Geom. Funct. Anal. 3 (1993) 107–156](https://doi.org/10.1007/BF01896020)

### Suitable weak Navier–Stokes solutions have 1D-negligible singular sets

**Remember:** Adding a localized energy inequality for all cutoffs φ ≥ 0 enables Caffarelli–Kohn–Nirenberg partial regularity.

*Makes the theorem clean to state or prove.* Rank \#10804. MSC 35Q30 (Navier-Stokes equations), 35B65, 76D05. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A suitable weak solution of Navier–Stokes flow is a finite-energy weak solution, with its pressure, that obeys the local energy inequality. This inequality bounds the energy and dissipation inside any nonnegative smooth cutoff by flux terms. The flux terms use the velocity, the pressure and derivatives of the cutoff.

**Problem.** For every suitable weak solution in three dimensions, the set where the velocity is locally unbounded has zero one-dimensional parabolic Hausdorff measure. Parabolic measure covers sets by cylinders of radius r and duration r².

**How the definition helps.** Local energy control gives ε-regularity: a point is regular when the dissipation in radius r, divided by r, stays below ε. Finite total dissipation and a Vitali covering then make the failing points negligible. Caffarelli, Kohn and Nirenberg also proved that suitable weak solutions exist, so the theorem applies to real solutions.

**Paper or page:** [The importance of Luis Caffarelli's work in the study of fluids](https://arxiv.org/abs/2503.02575), [The importance of Luis Caffarelli's work in the study of fluids](https://arxiv.org/abs/2503.02575). It says: “If u is a suitable weak solution to (NS) with u(t, ·)=0 on ∂Ω, ∀ t∈(0, T\], then u is bounded outside a singular set S, such that 𝒫¹(S)=0”

**Sources:**

- [Luis Caffarelli, Robert Kohn and Louis Nirenberg, Partial regularity of suitable weak solutions of the Navier–Stokes equations, Communications on Pure and Applied Mathematics 35 (1982), 771–831](https://doi.org/10.1002/cpa.3160350604)

### Besov regularity above 1/3 forces weak Euler flows to conserve energy

**Remember:** When L³ increments satisfy ‖u(· + y) − u‖₃ ≤ C\|y\|ᵅ with α &gt; 1/3, commutator flux vanishes and energy is conserved.

*Makes the theorem clean to state or prove.* Rank \#10805. MSC 35Q31 (Euler equations), 76F02, 35D30. arXiv math.AP. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A velocity has Besov regularity α in L³ when ‖u(· + y) − u‖ in L³ is at most C\|y\|ᵅ for every shift y. A weak solution of Euler flow satisfies the equations only after integration against smooth test fields.

**Problem.** A weak Euler solution on the three-torus or ℝ³ conserves energy if it is L³ in time with Besov regularity α &gt; 1/3 in L³.

**How the definition helps.** After smoothing at scale ℓ, the only obstruction to energy conservation is a flux that is cubic in velocity increments at scale ℓ. Each increment has size ℓᵅ and the kernel's derivative costs 1/ℓ, so the flux is O(ℓ³ᵅ⁻¹), which vanishes for α &gt; 1/3. Isett built Hölder solutions below 1/3 that do not conserve energy, so the threshold is sharp.

**Wikipedia:** [Peter Constantin](https://en.wikipedia.org/wiki/Peter_Constantin). It says: “In 1994, Constantin, together with Weinan E and Edriss Titi, proved that weak solutions of the Euler equations with Hölder regularity greater than one third conserve energy, establishing the energy-conservation side of Onsager's conjecture.”

**Paper or page:** [On the energy and helicity conservation of the incompressible Euler equations](https://arxiv.org/abs/2307.08322). It says: “Then for any 0≤t≤T, the energy equality of weak solutions is preserved provided one of the following condition is satisfied”

**Sources:**

- [Peter Constantin, Weinan E and Edriss S. Titi, Onsager's conjecture on the energy conservation for solutions of Euler's equation, Communications in Mathematical Physics 165 (1994), 207–209](https://doi.org/10.1007/BF02099744)

### Renormalized Boltzmann solutions give global existence for arbitrary large data

**Remember:** Replacing f by log(1 + f) puts Q(f, f)/(1 + f) in L¹, yielding DiPerna–Lions global Boltzmann solutions.

*Makes the theorem clean to state or prove.* Rank \#11227. MSC 35Q20 (Boltzmann equations), 82C40, 35D30. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Take the Boltzmann equation ∂ₜf + v·∇ₓf = Q(f,f). A renormalized solution is a nonnegative f such that log(1 + f) weakly solves it with right side Q(f,f)/(1 + f). Dividing by 1 + f makes the collision term locally integrable under the physical bounds on mass, energy and entropy alone.

**Problem.** Let the collision kernel have an angular cutoff and meet the DiPerna–Lions integrability conditions, as hard spheres do. Then every nonnegative initial density with finite mass, energy, entropy ∫f log f and second moment in x has a global renormalized solution.

**How the definition helps.** Mass, energy and entropy bounds are not known to make Q(f,f) locally integrable, but they do control Q(f,f)/(1 + f). With this definition, approximate solutions have limits by the velocity averaging lemma, and the limit is again renormalized. Uniqueness of renormalized solutions is not known, so the definition buys global existence only.

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “DiPerna and Lions were able to prove the global existence of solutions to the Boltzmann equation.”

**Sources:**

- [R. J. DiPerna and P.-L. Lions, On the Cauchy problem for Boltzmann equations: global existence and weak stability, Annals of Mathematics 130 (1989), 321–366](https://doi.org/10.2307/1971423)

### Quadratic blow-ups split obstacle free boundaries into regular and singular

**Remember:** Rescaling u(x₀+rx)/r² yields either half-space ½((x·e)⁺)² (analytic front) or quadratic ½x·Ax (stratified singular set).

*Makes the theorem clean to state or prove.* Rank \#8198. MSC 35R35 (Free boundary problems for PDEs), 35J86, 35B44. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A blow-up at a free boundary point x₀ is a limit of the rescalings u(x₀ + rx)/r² as r → 0. The point is regular when a blow-up is a half-space solution ½((x·e)⁺)² for a unit vector e. It is singular when a blow-up is a polynomial ½x·Ax, with A symmetric, nonnegative and of trace 1.

**Problem.** Every free boundary point of the normalized obstacle problem Δu = χ{u &gt; 0}, u ≥ 0, is regular or singular. Near regular points the free boundary is analytic, and singular points lie locally on finitely many C¹ manifolds of dimension below n.

**How the definition helps.** Every blow-up is a convex solution on all of ℝⁿ, and Caffarelli's classification says that it is a half-space solution or such a polynomial. So each point is regular or singular, and the Weiss and Monneau monotonicity formulas show that the type does not depend on the sequence of radii. Sorting points by the shape of their blow-up states the regularity theorem without cases about the local shape of the contact set.

**Paper or page:** [Quantitative homogenization for the obstacle problem and its free boundary](https://arxiv.org/abs/2112.10879v1). It says: “and x₀ is a called a regular free boundary point. In a neighborhood of each regular free boundary point Γ(u) is an analytic surface.”

**Sources:**

- [L. A. Caffarelli, The regularity of free boundaries in higher dimensions, Acta Math. 139 (1977) 155–184](https://doi.org/10.1007/BF02392236)
- [L. A. Caffarelli, The obstacle problem revisited, J. Fourier Anal. Appl. 4 (1998) 383–402](https://doi.org/10.1007/BF02498216)

### Young measures turn oscillatory nonlinear PDE weak limits into linear expectations

**Remember:** Recording local oscillation statistics as probability measures ν<sub>x</sub> turns every weak limit of f(u<sub>k</sub>) into ∫ f(λ) dν<sub>x</sub>(λ).

*Makes the theorem clean to state or prove.* Rank \#9224. MSC 35R06 (PDEs with measure), 28A33, 35L65. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Young measure associated with a bounded sequence u<sub>k</sub>: Ω → ℝᵐ is a weakly measurable family of probability measures {ν<sub>x</sub>}<sub>x∈Ω</sub> representing the limiting local distribution of values of u<sub>k</sub> near each point x.

**Problem.** Fundamental theorem on Young measures: along a subsequence, the weak limit of f(u<sub>k</sub>) equals x ↦ ∫ f(λ) dν<sub>x</sub>(λ) simultaneously for all continuous nonlinearities f, and u<sub>k</sub> converges strongly in measure if and only if ν<sub>x</sub> = δ<sub>u(x)</sub> is a Dirac mass a.e.

**How the definition helps.** Lifting functions u<sub>k</sub>(x) into probability measures δ<sub>u<sub>k</sub>(x)</sub> makes every nonlinear composition f(u<sub>k</sub>) a linear pairing against ν<sub>x</sub>, so Tartar's div–curl compensated compactness reduces strong convergence to showing ν<sub>x</sub> is a point mass. The hard work goes into ruling out non-Dirac Young measures using entropy pairs.

**Wikipedia:** [Young measure](https://en.wikipedia.org/wiki/Young_measure). It says: “In mathematical analysis, a Young measure is a parameterized measure that is associated with certain subsequences of a given bounded sequence of measurable functions. They are a quantification of the oscillation effect of the sequence in the limit.”

**Sources:**

- L. Tartar, Compensated compactness and applications to partial differential equations (1979)

### Wick products renormalize nonlinear powers of rough Gaussian fields in SPDEs

**Remember:** Projecting products onto orthogonal Hermite chaos cancels divergent variances, making:uⁿ: well-defined for 2D Φ⁴ SPDEs.

*Rules out counterexamples.* Rank \#11043. MSC 35R60 (PDEs with randomness, stochastic partial differential equations), 60H15, 81T08. arXiv math.PR, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Wick power:Xⁿ: of a centered Gaussian random variable X of variance σ² is σⁿ H<sub>n</sub>(X/σ), where H<sub>n</sub> is the n-th Hermite polynomial—subtracting all lower-order self-contractions so:Xⁿ: lies purely in the n-th Wiener chaos with mean zero.

**Problem.** Da Prato–Debussche theorem: while a 2D Gaussian free field Z is only a distribution so Z³ diverges, its Wick cube:Z³: converges in negative Besov spaces, making the 2D stochastic quantization PDE ∂<sub>t</sub> u = Δu −:u³: + ξ locally and globally well-posed.

**How the definition helps.** Subtracting the divergent variance counterterms c\_ε = 𝔼\[Z\_ε²\] projects products into orthogonal Hermite subspaces where L² norms stay uniformly bounded as the UV cutoff ε → 0. The hard work shifts to 3D Φ⁴₃ where Wick ordering alone is insufficient and higher-order regularity structures are needed.

**Wikipedia:** [Wick product](https://en.wikipedia.org/wiki/Wick_product). It says: “For the higher-order products the adjustment involves subtracting off lower order (ordinary) products of the random variables, in a symmetric way, again leaving a result whose mean is zero. The Wick powers of commonly-seen random variables can be expressed in terms of special functions such as Bernoulli polynomials or Hermite polynomials.”

**Sources:**

- G. Da Prato and A. Debussche, Strong solutions to the stochastic quantization equations, Ann. Probab. (2003)

### Almgren's frequency function normalizes free-boundary blow-ups monotonically

**Remember:** The monotone ratio r∫<sub>B(r)</sub> \|∇u\|² / ∫<sub>∂B(r)</sub> u² pins down homogeneity and regularity of thin-obstacle blow-ups.

*Makes the theorem clean to state or prove.* Rank \#11345. MSC 35R35 (Free boundary problems for PDEs), 35J86. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The thin obstacle problem minimizes ∫\|∇u\|² with the constraint u ≥ 0 only on the hyperplane xₙ = 0; take u even in xₙ. Its free boundary is the edge, inside the hyperplane, of the contact set where u = 0. At a free boundary point 0, Almgren's frequency N(r) is r ∫ over B(r) of \|∇u\|², divided by ∫ over ∂B(r) of u².

**Problem.** At every free boundary point of the thin obstacle problem, the limit N(0+) exists and is at least 3/2. A blow-up is a limit as r → 0 of u(rx) divided by its root mean square on the unit sphere, and every blow-up is homogeneous of degree N(0+).

**How the definition helps.** N is nondecreasing, it is constant exactly for homogeneous solutions, and its value is then the degree. So N(0+) exists, and dividing by the root mean square instead of a fixed power of r gives blow-ups without knowing the growth rate in advance. The normalized rescalings have frequency N(rs) at radius s, so every blow-up has constant frequency N(0+) and is homogeneous. The bound 3/2 comes from a separate classification of homogeneous solutions by Athanasopoulos, Caffarelli and Salsa.

**Paper or page:** [On the free boundary for thin obstacle problems with Sobolev variable coefficients](https://arxiv.org/abs/2407.16211v1). It says: “Moreover, if limsup<sub>r→0⁺</sub> I<sub>u</sub>(x₀,r) &lt; ∞ then the limsup is actually a limit and lim<sub>r→0⁺</sub> I<sub>u</sub>(x₀,r) = ϑ̲(x₀) = ϑ̄(x₀) ∈ \[3/2, ∞).”

**Sources:**

- [I. Athanasopoulos, L. A. Caffarelli and S. Salsa, The structure of the free boundary for lower dimensional obstacle problems, Amer. J. Math. 130 (2008) 485–498](https://doi.org/10.1353/ajm.2008.0016)

### Complex geometrical optics solutions prove Calderón uniqueness in dimension ≥ 3

**Remember:** Solutions exp(x·ζ)(1 + R) with complex null ζ·ζ = 0 recover the Fourier transform of q from boundary data.

*Makes the theorem clean to state or prove.* Rank \#11346. MSC 35R30 (Inverse problems for PDEs), 35J10. arXiv math.AP. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A complex geometrical optics solution of (−Δ + q)u = 0 has the form u = exp(x·ζ)(1 + R). Here ζ in ℂⁿ has ζ·ζ = 0, and the remainder R has size at most C/\|ζ\|. The substitution v = √γ u turns div(γ∇u) = 0 into such an equation with q = Δ√γ/√γ.

**Problem.** Let n ≥ 3, and let γ₁ and γ₂ be smooth positive conductivities on a bounded smooth domain. If their Dirichlet-to-Neumann maps, which send boundary values of solutions of div(γ∇u) = 0 to boundary currents γ∂u/∂ν, agree, then γ₁ = γ₂.

**How the definition helps.** In dimension three and up, null ζ₁ and ζ₂ with ζ₁ + ζ₂ = −iξ exist with \|ζⱼ\| as large as wanted. So u₁u₂ tends to exp(−ix·ξ) as the remainders vanish. Boundary determination and the Alessandrini identity then make the Fourier transform of q₁ − q₂ vanish, so γ₁ = γ₂. The work goes into the remainder bound C/\|ζ\|, which Sylvester and Uhlmann proved with weighted estimates.

**Paper or page:** [Inverse Boundary Value Problem for Non-linear Hyperbolic Partial Differential Equations](https://arxiv.org/abs/1712.09945). It says: “u(x,ζ;τ):= e<sup>ζ·x</sup>m(x)(1+R(x,ζ;τ)), where m(x)=γ<sup>−1/2</sup>(x) and ‖R‖<sub>Hˢ(Ω)</sub> ≤ C/\|ζ\|”

**Sources:**

- [John Sylvester and Gunther Uhlmann, A global uniqueness theorem for an inverse boundary value problem, Annals of Mathematics 125 (1987), 153–169](https://doi.org/10.2307/1971291)

### Alt–Caffarelli energy derives the Bernoulli free-boundary gradient law variationally

**Remember:** Minimizing ∫(\|∇u\|² + Q χ<sub>u&gt;0</sub>) forces \|∇u\|² = Q along the smooth free boundary ∂{u &gt; 0} as its first variation.

*True by definition.* Rank \#11228. MSC 35R35 (Free boundary problems for PDEs), 49Q10. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Alt–Caffarelli energy of a nonnegative function u is J(u) = ∫(\|∇u\|² + Q χ{u &gt; 0}). It is the Dirichlet energy plus Q times the volume where u &gt; 0. The free boundary of u is the boundary of the set where u &gt; 0.

**Problem.** For a positive continuous Q, a minimizer of J with fixed boundary values is harmonic where it is positive. On the smooth part of its free boundary, \|∇u\|² = Q.

**How the definition helps.** The volume term puts the free boundary into the minimization, so the condition is the first variation of J as the boundary moves. At a smooth free boundary point the two rates must balance, and that balance is \|∇u\|² = Q. The classical Bernoulli problem states this condition as data; here it comes out of the definition. The work moved into Alt and Caffarelli's regularity theorem for the free boundary.

**Paper or page:** [One-phase Free Boundary Problems on RCD Metric Measure Spaces](https://arxiv.org/abs/2112.06962v3). It says: “Then ∑ᵢ qᵢ²(x₀) = Q(x₀), ℋᴺ⁻¹-a.e. x₀ ∈ ∂{\|𝐮\| &gt; 0} ∩ Ω.”

**Sources:**

- [H. W. Alt and L. A. Caffarelli, Existence and regularity for a minimum problem with free boundary, J. Reine Angew. Math. 325 (1981) 105–144](https://doi.org/10.1515/crll.1981.325.105)

### Microlocal localization makes wave front sets travel along null bicharacteristics

**Remember:** Refining singular support to phase space (x, ξ) forces WF(u) of real-principal PDEs along Hamiltonian rays.

*Makes the theorem clean to state or prove.* Rank \#3737. MSC 35S10 (Initial value problems for PDEs with pseudodifferential operators), 35A27, 58J47. arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Microlocal analysis localizes a distribution u simultaneously near position x and nonzero covector direction ξ ∈ T\*<sub>x</sub> M∖{0} via its wave front set WF(u), paired with pseudodifferential cutoffs A(x, D) supported near (x, ξ).

**Problem.** Hörmander's propagation of singularities theorem: if P is a pseudodifferential operator with real principal symbol p and Pu ∈ C∞, then WF(u) is contained in {p = 0} and is invariant under the Hamiltonian bicharacteristic flow of p.

**How the definition helps.** Conjugating by a microlocal pseudodifferential escape weight a(x, ξ) increasing along H<sub>p</sub> turns the commutator i\[P, A\*A\] into a positive symbol term {p, a²} ≥ 0, propagating microlocal Hˢ regularity straight along rays. The hard work lies in handling boundary reflections and glancing rays.

**Wikipedia:** [Microlocal analysis](https://en.wikipedia.org/wiki/Microlocal_analysis). It says: “The main idea is to describe a singularity not only by the point at which it occurs, but also by the cotangent direction in which it occurs. The information of position and covector in which a singularity occurs is encoded by the wave front set of a distribution, a conic subset of the cotangent bundle with the zero section removed.”

**Sources:**

- L. Hörmander, The Analysis of Linear Partial Differential Operators IV (1985)

### Holonomic D-modules tie Lagrangian characteristic varieties to constructible sheaves

**Remember:** Encoding linear PDEs as D-modules whose symbol locus is Lagrangian makes solution complexes perverse constructible sheaves.

*Makes the theorem clean to state or prove.* Rank \#2392. MSC 35S35 (Topological aspects for pseudodifferential operators in context of PDEs: intersection cohomology, stratified sets, etc.), 32C38, 14F10. arXiv math.AG, math.AP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A D-module is a coherent module over the sheaf D<sub>X</sub> of linear differential operators on a complex manifold X; its characteristic variety Ch(M) ⊂ T\*X is cut out by the principal symbols of operators annihilating M, and M is holonomic when dim Ch(M) = dim X (the minimal Bernstein–Sato dimension, making Ch(M) Lagrangian).

**Problem.** Kashiwara's constructibility theorem and the Riemann–Hilbert correspondence: the holomorphic solution complex of a regular holonomic D-module is a perverse sheaf (generalizing intersection cohomology) with finite-dimensional stalks along a Whitney stratification.

**How the definition helps.** Turning a system of linear PDEs into an algebraic D-module lets the order filtration extract the geometric characteristic variety in T\*X, whose minimal Lagrangian dimension forces local solution spaces to be finite-dimensional and stratified. The hard work lies in Bernstein's involutivity inequality and Mebkhout–Kashiwara derived sheaf equivalences.

**Wikipedia:** [D-module](https://en.wikipedia.org/wiki/D-module). It says: “In mathematics, a D-module is a module over a ring D of differential operators. The strongest results are obtained for over-determined systems (holonomic systems), and on the characteristic variety cut out by the symbols, which in the good case is a Lagrangian submanifold of the cotangent bundle of maximal dimension (involutive systems).”

**Sources:**

- M. Kashiwara, D-Modules and Microlocal Calculus (2003)

### Nondegenerate phase functions make Fourier integral wave propagators L²-bounded

**Remember:** Requiring det(∂²Φ/∂x∂ξ) ≠ 0 makes stationary phase nondegenerate, giving L² bounds for wave propagators.

*Rules out counterexamples.* Rank \#5716. MSC 35S30 (Fourier integral operators applied to PDEs), 58J40, 35L05. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Fourier integral operator (FIO) takes the oscillatory form (Tf)(x) = ∫ exp(2πi Φ(x, ξ)) a(x, ξ) f̂(ξ) dξ with symbol a of order m and real phase Φ(x, ξ) homogeneous of degree 1 in ξ satisfying the nondegeneracy condition det(∂²Φ/(∂x<sub>i</sub> ∂ξ<sub>j</sub>)) ≠ 0.

**Problem.** Hörmander's FIO theorem: every order-0 Fourier integral operator with nondegenerate phase is bounded on L²(ℝⁿ), and the solution operator of any strictly hyperbolic wave equation is a global FIO whose canonical relation is the bicharacteristic flow.

**How the definition helps.** Nondegeneracy of the mixed Hessian makes T\*T a standard pseudodifferential operator by the method of stationary phase, reducing L² boundedness of oscillatory wave propagators directly to Calderón–Vaillancourt. The hard work goes into patching local phase charts across caustics via global Lagrangian submanifolds.

**Wikipedia:** [Fourier integral operator](https://en.wikipedia.org/wiki/Fourier_integral_operator). It says: “A Fourier integral operator T is given by: (Tf)(x)=∫ℝne2πiΦ(x,ξ)a(x,ξ)f̂(ξ)dξ where f̂ denotes the Fourier transform of f, a(x,ξ) is a standard symbol which is compactly supported in x and Φ is real valued and homogeneous of degree 1 in ξ. It is also necessary to require that det⁡(∂2Φ∂xi∂ξj)≠0 on the support of a. Under these conditions, if a is of order zero, it is possible to show that T defines a bounded operator from L2 to L2.”

**Sources:**

- L. Hörmander, Fourier integral operators I, Acta Math. (1971)

### Quantized geodesic propagators link ergodic flow to high-energy eigenfunctions

**Remember:** Conjugating ΨDOs by exp(it√−Δ) via Egorov transfers ergodic geodesic mixing to high-energy eigenfunctions.

*Makes the theorem clean to state or prove.* Rank \#7208. MSC 35S10 (Initial value problems for PDEs with pseudodifferential operators), 58J51, 81Q50. arXiv math.AP, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact Riemannian manifold M, the half-wave propagator U(t) = exp(it√−Δ<sub>g</sub>) quantizes the unit-speed geodesic flow Φ<sub>t</sub> on the cosphere bundle S\*M, and quantum ergodicity studies the weak limits of ⟨Op(a)φ<sub>j</sub>, φ<sub>j</sub>⟩ as eigenvalues λ<sub>j</sub> → ∞.

**Problem.** Shnirelman–Zelditch–Colin de Verdière theorem: if the geodesic flow on S\*M is ergodic, then a density-one subsequence of Laplacian eigenfunctions equidistributes microlocally, ⟨Op(a)φ<sub>j</sub>, φ<sub>j</sub>⟩ → ∫<sub>S\*M</sub> a dμ<sub>L</sub>.

**How the definition helps.** Because U(t)φ<sub>j</sub> = e<sup>it√λ<sub>j</sub></sup>φ<sub>j</sub>, replacing a by its time average ⟨a⟩<sub>T</sub> leaves ⟨Op(a)φ<sub>j</sub>, φ<sub>j</sub>⟩ unchanged up to Egorov's error O(λ<sub>j</sub><sup>−1/2</sup>), so classical L² ergodicity of ⟨a⟩<sub>T</sub> directly forces quantum variance to vanish. The hard work moves to unique quantum ergodicity (ruling out sparse exceptional scar subsequences).

**Wikipedia:** [Quantum ergodicity](https://en.wikipedia.org/wiki/Quantum_ergodicity). It says: “Quantum ergodicity states, roughly, that in the high-energy limit, the probability distributions associated to energy eigenstates of a quantized ergodic Hamiltonian tend to a uniform distribution in the classical phase space. The quantization of the geodesic flow is given by the fundamental solution of the Schrödinger equation Ut=exp⁡(itΔ) where Δ is the square root of the Laplace–Beltrami operator.”

**Sources:**

- S. Zelditch, Uniform distribution of eigenfunctions on compact hyperbolic surfaces, Duke Math. J. (1987)

### Kreiss resolvent bounds characterize stability of hyperbolic initial-boundary PDEs

**Remember:** Ruling out boundary symbol eigenvalues for Re s ≥ 0 lets Kreiss ΨDO symmetrizers prove strong IBVP stability.

*Rules out counterexamples. Confidence: medium.* Rank \#11412. MSC 35S16 (Initial-boundary value problems for PDEs with pseudodifferential operators), 35L50, 65M12. arXiv math.AP, math.NA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a hyperbolic initial-boundary value problem (or its discrete scheme), the Uniform Kreiss–Lopatinskii condition requires the Laplace–Fourier boundary symbol to remain uniformly invertible across the entire closed half-plane Re s ≥ 0 (mirroring the Kreiss matrix resolvent bound ‖(zI − A)⁻¹‖ ≤ C/(\|z\| − 1)).

**Problem.** Kreiss's theorem (1970): a strictly hyperbolic initial-boundary value problem is strongly L² well-posed (with both interior and boundary trace energy estimates) if and only if it satisfies the uniform Kreiss–Lopatinskii condition.

**How the definition helps.** Uniform invertibility up to the imaginary axis Re s = 0 allows one to construct a smooth symbolic Kreiss symmetrizer R(s, ξ′) whose pseudodifferential quantization turns the boundary terms positive in integration by parts. The hard work lies in building smooth symmetrizers near glancing frequency-time points.

**Wikipedia:** [Kreiss matrix theorem](https://en.wikipedia.org/wiki/Kreiss_matrix_theorem). It says: “In matrix analysis, Kreiss matrix theorem relates the so-called Kreiss constant of a matrix with the power iterates of this matrix. It was originally introduced by Heinz-Otto Kreiss to analyze the stability of finite difference methods for partial difference equations.”

**Sources:**

- H.-O. Kreiss, Initial boundary value problems for hyperbolic systems, Comm. Pure Appl. Math. (1970)

### Paradifferential calculus composes Cʳ symbols up to r-smoothing errors

**Remember:** Cutting off x-frequencies below a fraction of \|ξ\| lets rough Cʳ symbols compose like ΨDOs up to an r-order smoother error.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11044. MSC 35S50 (Paradifferential operators as generalizations of partial differential operators in context of PDEs), 35S05. arXiv math.AP. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A paradifferential operator Tₐ has a symbol a(x, ξ) that is only Cʳ in x, with x-frequencies cut off below a fraction of \|ξ\|. When a depends only on x, Tₐ is Bony's paraproduct.

**Problem.** If a and v are in the Hölder space Cʳ with r &gt; 0, then TₐTᵥ − T₍ₐᵥ₎ maps Hˢ to Hˢ⁺ʳ for every s. For symbols of orders m and m′, the error after the composition formula cut at order r has order m + m′ − r.

**How the definition helps.** The cut-off makes each paradifferential operator act on each dyadic frequency piece like a pseudodifferential operator with a smooth symbol. So the classical composition formula holds piece by piece, and its error is limited only by the r derivatives of the symbols. Multiplication by rough a composes exactly but is unbounded on Hˢ for large s, while paraproducts stay bounded.

**Paper or page:** [Paracomposition Operators and Paradifferential Reducibility](https://arxiv.org/abs/2410.17211v2). It says: “In particular, for functions a,b∈Cʳ, the remainder R<sub>CM</sub>(a,b):=TₐT<sub>b</sub>−T<sub>ab</sub>, where CM is the abbreviation for composition de paramultiplication, satisfies”

**Sources:**

- [Bony, J.-M. (1981). Calcul symbolique et propagation des singularités pour les équations aux dérivées partielles non linéaires. Annales scientifiques de l'École normale supérieure 14, 209–246.](https://doi.org/10.24033/asens.1404)
- [Paracomposition Operators and Paradifferential Reducibility, arXiv:2410.17211v2](https://arxiv.org/abs/2410.17211v2)
