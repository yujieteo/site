### The principal quadratic form keeps equation type fixed under coordinate changes

**Remember:** A linear second-order PDE is elliptic, parabolic, or hyperbolic where its principal form aξ² + bξη + cη² vanishes on 0, 1, or 2 lines through the origin.

*Makes the theorem clean to state or prove.* MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The type of a real linear second-order equation at a point counts the lines through the origin on which its nonzero principal form aξ² + bξη + cη² vanishes. Here a, b, c are the coefficients of uₓₓ, uₓᵧ, uᵧᵧ, and zero, one and two lines mean elliptic, parabolic and hyperbolic.

**Problem.** A smooth coordinate change with smooth inverse preserves the type of a linear second-order equation at every point with nonzero principal form.

**How the definition helps.** The chain rule changes the principal form by an invertible linear substitution, given by the Jacobian of the coordinate change (our own). That substitution maps zero lines bijectively onto zero lines, so the count stays the same (our own).

**Wikipedia:** [Partial differential equation](https://en.wikipedia.org/wiki/Partial_differential_equation). It says: “with the terms of the highest degree (a homogeneous polynomial, here a quadratic form) being most significant for the classification.”

**Sources:** none listed.

### A nonpositive potential keeps the elliptic maximum principle valid

**Remember:** In Δu + qu, the potential q is the zeroth-order coefficient of u; when q ≤ 0 everywhere, qu ≤ 0 wherever u &gt; 0.

*Rules out counterexamples.* MSC 35B50 (Maximum principles in context of PDEs), 35J15. arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In Δu + qu, the potential q is the coefficient of u itself; here q is bounded and nonpositive everywhere. Where u is positive, the term qu is then nonpositive, so it cannot help Δu + qu stay nonnegative at a peak.

**Problem.** On a bounded domain, a twice differentiable function continuous to the boundary with Δu + qu ≥ 0 and nonpositive boundary values stays nonpositive.

**How the definition helps.** At a positive interior maximum, Δu ≤ 0 and qu ≤ 0, which nearly contradicts Δu + qu ≥ 0 (our own). A small exponential perturbation makes the inequality strict and completes the contradiction (our own). With q = 1, sin(x) on \[0, π\] is positive inside and zero at both ends (our own).

**Wikipedia:** [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle). It says: “the ordinary differential equation y″ + 2y = 0 has sinusoidal solutions, which certainly have interior maxima”

**Sources:** none listed.

### Weak solutions let kinked traveling waves satisfy the transport equation

**Remember:** A locally integrable function u weakly solves ∂ₜu + ∂ₓu = 0 if ∫u(∂ₜφ + ∂ₓφ) = 0 for every smooth compactly supported test function φ.

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35F10. arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A locally integrable u weakly solves ∂ₜu + ∂ₓu = 0 if ∫u(∂ₜφ + ∂ₓφ) = 0 for every smooth test function φ with compact support. All derivatives fall on φ, so u itself never needs to be differentiable.

**Problem.** For every locally integrable g on ℝ, the traveling wave u(t, x) = g(x − t) is a weak solution. In particular, \|x − t\| is a solution even though it has a kink at x = t.

**How the definition helps.** The weak definition differentiates only φ, so the profile g needs only local integrability. In the coordinate y = x − t, the integrand is g(y) times the time derivative of φ(t, y + t) (our own). Integrating in t gives zero because φ has compact support (our own).

**Wikipedia:** [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “The key to the concept of weak solution is that there exist functions u that satisfy equation (2) for any φ, but such u may not be differentiable and so cannot satisfy equation (1).”

**Sources:** none listed.

### Transverse data determine transport locally

**Remember:** An initial curve is noncharacteristic for a velocity field b if b is nowhere tangent to the curve.

*Rules out counterexamples.* MSC 35F05 (Linear first-order PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An initial curve is noncharacteristic for the velocity b if b is nowhere tangent to it.

**Problem.** For a smooth planar velocity b, prescribe smooth data for b · ∇u = 0 on a smooth noncharacteristic curve. A unique smooth solution exists locally near each interior point of the curve.

**How the definition helps.** The equation b · ∇u = 0 says that u is constant along paths of b. Near a noncharacteristic curve each path of b crosses the curve exactly once, so copy each data value along the path that crosses there. The inverse function theorem makes start point and travel time into local coordinates, which gives smoothness and uniqueness (our own). For ∂u/∂y = 0 with zero data on the tangent line x = 0, both 0 and x are solutions (our own).

**Wikipedia:** [Method of characteristics](https://en.wikipedia.org/wiki/Method_of_characteristics). It says: “Once the ODE is found, it can be solved along the characteristic curves and transformed into a solution for the original PDE.”

**Sources:** none listed.

### A positive integrating factor preserves the sign of transported data

**Remember:** Along a characteristic following b in ∂ₜu + b·∇u + au = f, the integrating factor is the exponential of the integral of a from time zero.

*True by definition.* MSC 35F10 (Initial value problems for linear first-order PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A characteristic of ∂ₜu + b·∇u + au = f is a path that follows the velocity b. The integrating factor along a characteristic is the exponential of the integral of the coefficient a along it from time zero. This factor is positive.

**Problem.** Consider a smooth solution of ∂ₜu + b·∇u + au = f with nonnegative initial data and forcing f. It stays nonnegative at every point that a characteristic joins back to the initial surface.

**How the definition helps.** Along each characteristic, the equation says that the derivative of factor times u equals factor times f. So factor times u equals its initial value plus the integral of factor times f, and both are nonnegative (our own). Dividing by the positive factor keeps the sign (our own).

**Wikipedia:** [Integrating factor](https://en.wikipedia.org/wiki/Integrating_factor). It says: “to bring the left-hand side under a common derivative”

**Sources:** none listed.

### Exponentiation turns nonlinear evolution into heat

**Remember:** The Cole–Hopf transformation evolves exp(−f/(2ν)) to v by the heat equation ∂v/∂t = ν ∂²v/∂x² and sets u = −2ν log v.

*True by definition.* MSC 35F21 (Hamilton-Jacobi equations). arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cole–Hopf transformation turns an initial potential f into a function u, for diffusivity ν &gt; 0. First evolve exp(−f/(2ν)) by the Gaussian heat flow with diffusivity ν, which solves ∂v/∂t = ν ∂²v/∂x², to get v. Then set u = −2ν log v.

**Problem.** For a smooth bounded initial potential f on the line, the Cole–Hopf transformation u solves ∂u/∂t + (∂u/∂x)²/2 = ν ∂²u/∂x² with initial value f.

**How the definition helps.** Substituting u = −2ν log v gives ∂u/∂t + (∂u/∂x)²/2 − ν ∂²u/∂x² = −(2ν/v)(∂v/∂t − ν ∂²v/∂x²), which is zero when v solves the heat equation (our own). The second derivative of the logarithm produces a squared first derivative that cancels the nonlinear term. The heat kernel averages positive values, so v &gt; 0 and the logarithm exists.

**Wikipedia:** [Cole–Hopf transformation](https://en.wikipedia.org/wiki/Cole%E2%80%93Hopf_transformation). It says: “it provides an explicit formula for fairly general solutions of the PDE in terms of the initial datum and the heat kernel.”

**Sources:**

- [Julian D. Cole, On a quasi-linear parabolic equation occurring in aerodynamics (1951).](https://doi.org/10.1090/qam/42889)

### Nondecreasing Burgers data keep characteristics from crossing

**Remember:** For inviscid Burgers ∂ₜu + u∂ₓu = 0 with initial data f, the characteristic from a is the line x = a + tf(a), along which u stays equal to f(a).

*Rules out counterexamples.* MSC 35F25 (Initial value problems for nonlinear first-order PDEs). arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For the inviscid Burgers equation ∂ₜu + u∂ₓu = 0 with initial data f, the characteristic from a is the line x = a + tf(a). Along it u keeps its initial value f(a).

**Problem.** For bounded, nondecreasing, continuously differentiable initial data f on the line, the inviscid Burgers equation has a continuously differentiable solution for all time t ≥ 0.

**How the definition helps.** For nondecreasing f, faster characteristics start to the right, so they never cross: the map a ↦ a + tf(a) has derivative at least one (our own). So this map is a differentiable bijection of the line, and u is f composed with its inverse (our own). Decreasing data can fail: for f(a) = −sin(a), the slope at x = 0 blows up at time one (our own).

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “This is an implicit relation that determines the solution of the inviscid Burgers' equation provided characteristics don't intersect.”

**Sources:** none listed.

### Decay at infinity makes exterior harmonic boundary values unique

**Remember:** An exterior Dirichlet solution is harmonic outside a bounded obstacle, meets the prescribed boundary values continuously, and decays to zero at infinity.

*Rules out counterexamples.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation), 35J25. arXiv math.AP. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An exterior Dirichlet solution is harmonic outside a bounded obstacle, takes the prescribed boundary values continuously, and tends to zero at infinity. The decay acts as a zero boundary value on a sphere at infinity.

**Problem.** Outside a bounded obstacle in three dimensions, at most one harmonic function has the prescribed boundary values and tends to zero at infinity.

**How the definition helps.** The difference of two solutions is harmonic, zero on the obstacle, and below any ε in size on a large enough sphere (our own). The maximum principle between obstacle and sphere bounds it by ε, so it is zero (our own). Without decay, both 0 and 1 − 1/r solve the zero problem outside the unit ball (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “the solution approaches 0 as r approaches infinity”

**Sources:** none listed.

### Mean values make harmonic functions smooth

**Remember:** A continuous function has the mean value property if its value at every point equals its average over every sphere whose closed ball lies in the domain.

*True by definition.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous function on a domain has the mean value property if its value at each point equals its average over each small sphere centered there. Here small means that the closed ball inside the sphere lies in the domain.

**Problem.** A continuous function with the mean value property has derivatives of every order.

**How the definition helps.** A smooth radial weighted average mixes sphere averages, so the mean value property makes it return the function itself (our own). So convolving with a smooth radial weight of total mass one returns the function, which is then as smooth as that convolution (our own). Every derivative falls on the smooth weight, not on the function (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “In other words, we can take the weighted average of u about a point and recover u(x).”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### The Poisson kernel makes harmonic functions locally equal power series

**Remember:** In the unit ball of ℝⁿ, the Poisson kernel is P(x,ζ) = (1 − \|x\|²)/\|x − ζ\|ⁿ, and the Poisson integral integrates boundary data against it over the unit-area sphere.

*True by definition.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In the unit ball of ℝⁿ, the Poisson kernel is P(x,ζ) = (1 − \|x\|²)/\|x − ζ\|ⁿ, for x inside and ζ on the boundary sphere. The Poisson integral of a boundary function is its integral against P(x,ζ) over the sphere, with surface area normalized to one.

**Problem.** Every harmonic function on a Euclidean domain is real analytic, meaning it equals a convergent power series near each interior point.

**How the definition helps.** By the Poisson integral formula, a function harmonic on the closed unit ball is the Poisson integral of its boundary values. Near the center, the kernel expands as a power series in x that converges uniformly in ζ (our own). Integrating term by term against the boundary values gives a convergent power series (our own). Translating and scaling a small ball reaches every interior point of any domain (our own).

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “P\[u\](x) = ∫ₛ u(ζ)P(x, ζ) dσ(ζ).”

**Sources:**

- [Sheldon Axler, Paul Bourdon and Wade Ramey, Harmonic Function Theory, Theorem 1.28](https://www.axler.net/HFT.pdf)

### The squared gradient turns the Dirichlet problem into minimization

**Remember:** The Dirichlet energy of u is half the integral of \|∇u\|² over the domain.

*True by definition.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation), 35J25. arXiv math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Dirichlet energy of a function u on a domain is half the integral of \|∇u\|².

**Problem.** On a smooth bounded domain, a smooth function minimizes Dirichlet energy among smooth functions with the same boundary values exactly when it is harmonic.

**How the definition helps.** For a competitor u + h, with h zero on the boundary, the energy changes by ∫∇u·∇h plus half of ∫\|∇h\|² (our own). Integration by parts turns ∫∇u·∇h into −∫hΔu, because h vanishes on the boundary (our own). So if Δu = 0 the change is ∫\|∇h\|²/2 ≥ 0 (our own). If u minimizes, the first-order term must vanish for every h, which forces Δu = 0 (our own).

**Wikipedia:** [Dirichlet's principle](https://en.wikipedia.org/wiki/Dirichlet%27s_principle). It says: “then u can be obtained as the minimizer of the Dirichlet energy”

**Sources:** none listed.

### Unit flux gives the planar Laplacian a point source

**Remember:** A radial planar potential harmonic off the origin is a unit point source when its outward derivative integrates to 1 around each centered circle.

*True by definition.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A radial potential in the plane, harmonic away from the origin, is a unit point source when its outward derivative integrates to one around every centered circle.

**Problem.** The normalized potential ln(r)/(2π), at distance r from the origin, satisfies ∫(ln(r)/(2π))Δφ = φ(0) for every smooth test function φ of compact support.

**How the definition helps.** Green’s identity outside a small circle moves the Laplacian from φ to the harmonic potential, leaving only terms on the circle (our own). Unit flux turns one term into the circle average of φ, which tends to φ(0) (our own). The other term is at most a constant times r\|ln r\|, which tends to zero (our own).

**Paper or page:** [Fundamental Solution to 2D Laplace's Equation](https://proofwiki.org/wiki/Fundamental_Solution_to_2D_Laplace's_Equation). It says: “Then in the distributional sense: Δ(ln r/(2π)) = δ₍₀,₀₎”

**Sources:** none listed.

### Zero flux makes a harmonic sphere average constant

**Remember:** A twice continuously differentiable function is harmonic if its outward derivative integrates to 0 over every closed ball boundary in the domain.

*True by definition.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call a twice continuously differentiable function harmonic if its net outward flux is zero through the boundary of every closed ball in the domain. The flux is the surface integral of the outward derivative.

**Problem.** The value of a harmonic function at a point equals its average over every sphere centered at that point whose closed ball lies in the domain.

**How the definition helps.** The flux through a sphere equals its area times the radial derivative of the sphere average (our own). So zero flux makes the sphere average independent of the radius (our own). As the radius shrinks, the average tends to the center value by continuity (our own). The divergence theorem matches this definition with the usual one, Δu = 0 (our own).

**Wikipedia:** [Laplace operator](https://en.wikipedia.org/wiki/Laplace_operator). It says: “the net flux of u through the boundary ∂V (also called S) of any smooth region V is zero”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.2](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### A weighted image through the sphere gives the ball Green function

**Remember:** For −Δ on the unit ball of ℝ³, the method of images pairs a unit source at y ≠ 0 with a weight −1/\|y\| image at y\* = y/\|y\|².

*True by definition.* MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The method of images for the unit ball of ℝ³ pairs a unit source at a nonzero point y with an image source. The image has weight −1/\|y\| and sits at the inverted point y\* = y/\|y\|², outside the ball. The combined potential for −Δ is 1/(4π\|x − y\|) − 1/(4π\|y\|\|x − y\*\|).

**Problem.** The combined potential of the method of images is the Dirichlet Green function of the unit ball. It vanishes on the unit sphere and has exactly one unit source inside.

**How the definition helps.** On the unit sphere \|x − y\*\| = \|x − y\|/\|y\|, so the two terms of the combined potential cancel there (our own). The image lies outside the ball, so inside it adds a harmonic term and no new source (our own).

**Wikipedia:** [Kelvin transform](https://en.wikipedia.org/wiki/Kelvin_transform). It says: “the inversion of a point x in ℝⁿ is defined to be x\* = (R²/\|x\|²)x.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.4](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### An opposite mirror charge gives the half-space Green function

**Remember:** The half-space method of images pairs a unit source above the boundary plane with an opposite mirror source below and sums their free-space potentials.

*True by definition.* MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The method of images for a half-space pairs a unit point source above the boundary plane with an opposite unit source at its mirror point below. The combined potential is the sum of the two free-space potentials.

**Problem.** In three dimensions, the combined potential is the decaying Dirichlet Green function for the upper half-space. It vanishes on the plane and has just the original unit source inside.

**How the definition helps.** Each point of the plane is equally far from both sources, so the two potentials cancel there (our own). The mirror source lies below the plane, so it adds no source in the upper half-space (our own). Both potentials decay at infinity, and uniqueness under decay makes this the Green function (our own).

**Wikipedia:** [Method of images](https://en.wikipedia.org/wiki/Method_of_images). It says: “boundary conditions are satisfied by combining a solution not restricted by the boundary conditions with its possibly weighted mirror image.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.2.4](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Constant Green function flux leaves one unknown boundary average

**Remember:** On a smooth bounded connected domain, a Neumann Green function G has ΔG a unit source and outward derivative 1/A on the boundary of area A.

*True by definition.* MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a smooth bounded connected domain, a Neumann Green function G has ΔG equal to a unit point source and constant outward derivative 1/A on the boundary. Here A is the boundary area. The constant cannot be zero, because the divergence theorem forces total flux one.

**Problem.** For a Neumann Green function G, the value at the source of a smooth harmonic function u equals its boundary average minus the boundary integral of G ∂u/∂n. Here ∂u/∂n is the outward derivative of u.

**How the definition helps.** Green’s second identity gives u at the source as the boundary integral of u ∂G/∂n minus G ∂u/∂n. Constant ∂G/∂n turns the first term into the boundary average of u. The work goes into solving the compatible Neumann problem for the smooth correction to the point source (our own).

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “A convenient choice is ∂G(y,η)/∂n = 1/𝒜”

**Sources:** none listed.

### Zero boundary values leave only one Green boundary term

**Remember:** At interior x, the Dirichlet Green function is the point-source solution at x minus a harmonic correction matching its boundary values.

*True by definition.* MSC 35J08 (Green's functions for elliptic equations), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an interior point x, the Dirichlet Green function G is the point-source solution at x minus a harmonic correction. The correction has the same boundary values as the point-source solution, so G is zero on the boundary.

**Problem.** On a smooth bounded domain, suppose u is harmonic and smooth up to the boundary. Its value at x equals the boundary integral of u times the outward derivative of G, with ΔG a positive unit source.

**How the definition helps.** Green’s second identity writes u(x) with two boundary terms, u ∂G/∂n and G ∂u/∂n. G = 0 removes the second term, whose normal derivative of u is not given. The work goes into solving for the harmonic correction (our own).

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “vanishes on the boundary of U”

**Sources:** none listed.

### Mean-zero normalization makes Neumann solutions unique

**Remember:** A mean-zero Neumann solution u on a smooth bounded domain Ω is harmonic with boundary outward normal derivative g and ∫\_Ω u = 0.

*Rules out counterexamples.* MSC 35J25 (Boundary value problems for second-order elliptic equations). arXiv math.AP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A mean-zero Neumann solution on a smooth bounded domain Ω is harmonic, has outward normal derivative g on the boundary, and has ∫Ω u = 0. The mean condition removes the additive constant that the normal derivative cannot see (our own).

**Problem.** On a smooth bounded connected domain, prescribe a smooth outward normal derivative whose integral over the boundary is zero. Exactly one function with zero Laplacian and mean zero has that derivative.

**How the definition helps.** The difference of two solutions has zero Laplacian and zero normal derivative, so integration by parts gives it zero gradient (our own). Connectedness makes it constant, and zero mean makes it zero. The Neumann existence theorem gives a solution, and subtracting its mean gives the normalized one.

**Wikipedia:** [Laplace's equation](https://en.wikipedia.org/wiki/Laplace%27s_equation). It says: “For the Neumann problem, uniqueness holds only up to an additive constant.”

**Sources:** none listed.

### A positive Gaussian spreads nonzero heat everywhere at once

**Remember:** For t &gt; 0, Gaussian heat evolution averages initial temperature against the positive Gaussian of covariance 2tI centered at the observation point.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For t &gt; 0, Gaussian heat evolution averages the initial temperature against the Gaussian density with covariance 2tI centered at the observation point. This density is strictly positive everywhere, so every point gets positive weight from every other.

**Problem.** For bounded continuous initial temperatures that are nonnegative and positive somewhere, Gaussian heat evolution is strictly positive everywhere at every positive time.

**How the definition helps.** By continuity the initial data are positive on an open set, and the weight there is strictly positive (our own). The data are nonnegative elsewhere, so the average is strictly positive at every point and positive time (our own).

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “which has the form of a time-varying Gaussian function”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### A unit mass heat kernel conserves total heat

**Remember:** The Gaussian heat solution adds unit-integral Gaussians centered at source points, weighted by the initial temperature at each source.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Gaussian heat solution adds Gaussians centered at the source points, each weighted by the initial temperature there. Each Gaussian has total integral one, so it carries exactly its own unit of heat.

**Problem.** For bounded, continuous, integrable initial data on all of Euclidean space, the Gaussian heat solution has the same spatial integral at every positive time.

**How the definition helps.** Integrating in space first gives one for each Gaussian, which leaves the integral of the initial data (our own). Absolute integrability permits the swap of the two integrals by Fubini’s theorem (our own).

**nLab:** [heat equation](https://ncatlab.org/nlab/show/heat+equation). It says: “Its fundamental solution is called the heat kernel.”

**Sources:** none listed.

### Concentrating Gaussian weights give back the initial temperature

**Remember:** The full-space heat kernel is an approximate identity: nonnegative integral-1 weights whose mass outside each neighborhood of 0 tends to 0 as time tends to 0.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The full-space heat kernel is an approximate identity, a family of nonnegative weights with total integral one. As time tends to zero, its mass outside each fixed neighborhood of the origin tends to zero.

**Problem.** Heat evolution by Gaussian averaging converges to bounded continuous initial data, uniformly on each compact set, as time tends to zero.

**How the definition helps.** Nearly all the weight falls where the temperature is close to its value at the observation point (our own). Uniform continuity on a neighborhood of each compact set controls that part, and boundedness controls the small tail (our own).

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The fundamental solution of a heat equation is called the heat kernel.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Matching corner data let the half-line heat solution stay continuous

**Remember:** Initial values f and boundary values are compatible at a space-time corner when they agree there.

*Rules out counterexamples.* MSC 35K05 (Heat equation), 35K20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Initial values f and boundary values are compatible at a corner of the space-time domain when they agree there. For zero endpoint temperature on the half-line, this means f(0) = 0.

**Problem.** On the closed half-line, take bounded continuous initial data f and zero endpoint temperature. A continuous heat solution that is smooth in the interior exists exactly when the data are compatible at the corner.

**How the definition helps.** Compatibility, f(0) = 0, is exactly what makes the odd reflection of f continuous across zero (our own). Full-line Gaussian evolution of this reflection takes the initial values continuously and stays odd, so it vanishes at the endpoint (our own). If f(0) ≠ 0, the initial and endpoint values give different limits at the corner, so no solution is continuous there (our own).

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “and suitable initial data f(x) (e.g. for which f(0) = f(1) = 0)”

**Sources:** none listed.

### Nonnegative Robin coefficients keep the heat norm from growing

**Remember:** A dissipative Robin condition sets outward normal derivative ∂u/∂n + αu = 0 on the boundary with α ≥ 0.

*Rules out counterexamples.* MSC 35K05 (Heat equation), 35K20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A dissipative Robin condition sets the outward normal derivative plus αu to zero on the boundary, with α ≥ 0. Then the boundary flux term u ∂u/∂n equals −αu², which is never positive (our own).

**Problem.** For classical heat flow on a smooth bounded region with a dissipative Robin condition, the integral of the squared temperature never increases.

**How the definition helps.** With diffusivity one, the time derivative of half ∫u² is −∫\|∇u\|² minus the boundary integral of αu², and both terms are nonpositive (our own). For α = −tanh(1) on \[−1, 1\], the solution exp(t) cosh(x) grows (our own).

**Wikipedia:** [Robin boundary condition](https://en.wikipedia.org/wiki/Robin_boundary_condition). It says: “a weighted combination of Dirichlet boundary conditions and Neumann boundary conditions”

**Sources:** none listed.

### Projecting onto heat eigenfunctions separates even the forcing

**Remember:** A mode coefficient of a function is its integral against a normalized sine eigenfunction s of −∂²/∂x², where s vanishes at the endpoints and −s″ = λs.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** On an interval with zero endpoint values, each sine eigenfunction s of −∂²/∂x² vanishes at the endpoints and satisfies −s″ = λs. A mode coefficient of a function is its integral against one normalized sine eigenfunction.

**Problem.** For a smooth solution of uₜ = κuₓₓ + f with zero endpoint values, each sine coefficient a satisfies a′ = −κλa + b. Here κ is the diffusivity, λ is the sine’s eigenvalue, and b is the corresponding coefficient of f.

**How the definition helps.** Two integrations by parts move ∂²/∂x² onto the sine with no boundary terms, since both sine and solution vanish at the endpoints (our own). The sine turns ∂²/∂x² into multiplication by −λ, so each coefficient of uₜ = κuₓₓ + f obeys a′ = −κλa + b (our own).

**Wikipedia:** [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables). It says: “which are a sequence of linear differential equations that can be readily solved with, for instance, Laplace transform, or integrating factor.”

**Sources:** none listed.

### Reflection builds both half-line heat boundary conditions

**Remember:** On ℝ, bounded continuous f on \[0, ∞) has even reflection f(\|x\|) and odd reflection f(x) for x &gt; 0, −f(−x) for x &lt; 0, and 0 at 0.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For bounded continuous f on the closed half-line, the even reflection is f(\|x\|) on the line. The odd reflection is f(x) for x &gt; 0, −f(−x) for x &lt; 0 and zero at the origin.

**Problem.** For positive time, full-line heat evolution of the odd reflection has value zero at the endpoint. Evolution of the even reflection has outward derivative zero there.

**How the definition helps.** Heat evolution on the line keeps either symmetry, because the Gaussian weight is even (our own). An odd function vanishes at zero, and a differentiable even function has zero derivative there (our own). The work goes into the full-line heat formula and its smoothness for positive time (our own).

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “it satisfies the homogeneous Dirichlet boundary conditions u(0, t) = 0.”

**Sources:** none listed.

### The Gaussian integral smooths even bounded discontinuous heat data

**Remember:** For t &gt; 0, heat evolution averages initial temperature against the smooth covariance-2tI Gaussian centered at the observation point.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For t &gt; 0, heat evolution averages the initial temperature against a Gaussian density with covariance 2tI centered at the observation point. The observation point and time enter only through this smooth weight, never through the data.

**Problem.** The Gaussian heat evolution of any bounded measurable initial data has derivatives of every order in space and time at positive times.

**How the definition helps.** Differentiate under the integral, so every derivative falls on the Gaussian (our own). Near any fixed positive time each Gaussian derivative is bounded by an integrable weight, and the data are bounded, which justifies this (our own).

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “the jump is immediately smoothed out”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### The parabolic boundary leaves the final temperature free

**Remember:** The parabolic boundary of a closed space-time cylinder is its initial slice and spatial sides up to the final time, excluding the final interior.

*Makes the theorem clean to state or prove.* MSC 35K05 (Heat equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The parabolic boundary of a closed space-time cylinder is its initial slice plus its side, the spatial boundary at every time up to the final time. It leaves out the inside of the final slice.

**Problem.** A classical heat solution continuous on a closed bounded cylinder attains its maximum somewhere on the parabolic boundary. Its initial and side values therefore determine at most one solution.

**How the definition helps.** For v = u − εt, a maximum off the parabolic boundary would have vₜ ≥ 0 and Δv ≤ 0, contradicting vₜ − Δv = −ε (our own). A maximum exists because the cylinder is compact, and letting ε tend to zero gives the result for u (our own).

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “the maximum value that previously occurred in R”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.3.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Odd periodic extension gives a common period for fixed strings

**Remember:** The odd periodic extension of a function on \[0, L\] extends it to ℝ by odd reflection at both ends, making it odd and 2L-periodic with zero average.

*True by definition.* MSC 35L05 (Wave equation), 35L20. arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The odd periodic extension of a function on \[0, L\] is its extension to the whole line by odd reflection about both ends. It is odd, 2L-periodic, and has zero average over each period.

**Problem.** A classical wave on a string of length L with both ends fixed is periodic in time with period 2L/c. Here c is the wave speed.

**How the definition helps.** Odd reflection about each end keeps the ends fixed, so d’Alembert’s formula for the odd periodic extensions of the initial data gives the string’s motion (our own). After time 2L/c the displacement terms shift by a full period 2L (our own). The velocity integral gains whole periods, each with zero integral (our own).

**Paper or page:** [D'Alembert's Formula](https://proofwiki.org/wiki/D'Alembert's_Formula). It says: “The above solution formula is called d'Alembert's formula.”

**Sources:**

- [Richard L. Herman, Introduction to Partial Differential Equations, §2.7](https://math.libretexts.org/Bookshelves/Differential_Equations/Introduction_to_Partial_Differential_Equations_%28Herman%29/02%3A_Second_Order_Partial_Differential_Equations/2.07%3A_dAlemberts_Solution_of_the_Wave_Equation)

### Shrinking energy balls prove that waves travel at finite speed

**Remember:** For wave speed c, local energy at time t integrates (uₜ² + c²\|∇u\|²)/2 over the ball of radius c(T − t) around the observation point.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a wave of speed c, local energy at time t is the integral of (uₜ² + c²\|∇u\|²)/2 over the ball of radius c(T − t) around the observation point. This ball shrinks at wave speed.

**Problem.** Suppose two classical waves solve the same free wave equation throughout the shrinking balls until time T. Matching initial displacement and velocity on the starting ball gives equal displacement at its center at time T.

**How the definition helps.** Differentiating gives the flux through the sphere minus the energy left behind by the shrinking edge, and 2ab ≤ a² + b² makes this nonpositive (our own). The difference of two waves starts with zero energy, so its energy stays zero and its derivatives vanish (our own). It keeps its zero initial value up to the center at time T (our own).

**Wikipedia:** [D'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula). It says: “The characteristics of the PDE are x ± ct = const”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.4.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Spherical averaging leaves no wave tail in three dimensions

**Remember:** The spherical mean of a function at x and radius r is its average over the sphere of radius r centered at x.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The spherical mean of a function at x and radius r is its average over the sphere of radius r centered at x. It uses only the values on that sphere, not those inside it.

**Problem.** In three dimensions, take a unit-speed wave with zero initial displacement and smooth initial velocity. At time t its value depends only on the initial velocity on the sphere of radius t around the observation point.

**How the definition helps.** Kirchhoff’s formula gives the displacement at time t as t times the spherical mean of the initial velocity at radius t (our own). A spherical mean sees only its sphere, so data inside it do not matter (our own).

**Wikipedia:** [Wave equation](https://en.wikipedia.org/wiki/Wave_equation). It says: “It does not depend upon data on the interior of this sphere.”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.4.1](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Starting each wave response with velocity handles a time-dependent force

**Remember:** Duhamel’s integral integrates from s = 0 to t free waves started at time s with zero displacement and velocity equal to the force at s.

*True by definition.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Duhamel’s principle builds the response to a time-dependent force from free waves. For each earlier time s, start a free wave at time s with zero displacement and velocity equal to the force at time s. The Duhamel integral is the integral of these waves over s from zero to t.

**Problem.** For smooth forcing on the line and zero initial displacement and velocity, the Duhamel integral solves the forced wave equation.

**How the definition helps.** The first time derivative has no endpoint term, because the newest wave has zero displacement (our own). The second time derivative picks up the newest wave’s initial velocity, which is the force (our own). Differentiating under the integral uses the free wave formula and smooth forcing (our own).

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “That contribution comes from changing the velocity of the string by f(x, T) dT.”

**Sources:** none listed.

### Wave coordinates split right and left

**Remember:** For wave speed c &gt; 0, the characteristic wave coordinates are ξ = x + ct and η = x − ct, constant along each family of wave lines.

*True by definition.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For wave speed c &gt; 0, the wave coordinates, also called characteristic coordinates, are ξ = x + ct and η = x − ct. Each is constant along one family of wave lines.

**Problem.** Every twice continuously differentiable solution of ∂²u/∂t² = c² ∂²u/∂x² on the whole line has the form F(x + ct) + G(x − ct). This is a sum of two oppositely traveling profiles.

**How the definition helps.** The chain rule turns the wave equation into ∂²u/∂ξ∂η = 0 in wave coordinates (our own). A zero mixed derivative means ∂u/∂ξ depends only on ξ, so u is a function of ξ plus a function of η.

**Wikipedia:** [D'Alembert's formula](https://en.wikipedia.org/wiki/D%27Alembert%27s_formula). It says: “The general solution of this PDE is u(μ,η) = F(μ) + G(η)”

**Sources:** none listed.

### Wave energy gives uniqueness from fixed boundary and initial data

**Remember:** Wave energy for wave speed c is half the integral of uₜ² + c²\|∇u\|².

*True by definition.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Wave energy is half the integral of uₜ² + c²\|∇u\|², with c the wave speed.

**Problem.** On a smooth bounded region, classical waves with the same fixed boundary values, initial displacement and initial velocity are equal.

**How the definition helps.** The wave equation makes the time derivative of wave energy equal c² times the boundary integral of uₜ times the normal derivative (our own). For the difference of two waves, uₜ is zero on the boundary, because the boundary values agree for all time (our own). So the energy keeps its initial value zero (our own). Zero energy forces zero derivatives, so the difference keeps its zero initial displacement (our own).

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “The energy method is useful for establishing both uniqueness”

**Sources:**

- [Lawrence C. Evans, Partial Differential Equations, §2.4.3](https://moodle2.units.it/pluginfile.php/562772/mod_resource/content/1/Evans%20L.C.%20Ch2-b.pdf)

### Weak wave solutions accept even discontinuous initial displacement

**Remember:** A weak wave solution of speed c &gt; 0 is locally integrable u on ℝ × (0, ∞) satisfying ∫u(φₜₜ − c²φₓₓ) = 0 for all smooth compactly supported φ there.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation). arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A weak wave solution of speed c &gt; 0 is a locally integrable u on ℝ × (0,∞) with ∫u(φₜₜ − c²φₓₓ) = 0 for each smooth φ of compact support there. All derivatives fall on φ, so u may jump.

**Problem.** For initial displacement f integrable on bounded intervals of the line, u(x,t) = (f(x+ct) + f(x−ct))/2 is a weak solution. Against each smooth spatial test of bounded support, its initial displacement is f and its initial velocity is zero.

**How the definition helps.** Approximate f by smooth data, for which d’Alembert’s formula gives classical solutions (our own). These converge to u in integral on bounded sets, so the weak identity passes to the limit (our own).

**Paper or page:** [Locally Integrable (f(x+ct) + f(x-ct))/2 is Weak Solution to Wave Equation](https://proofwiki.org/wiki/Locally_Integrable_(f(x+ct)_+_f(x-ct))/2_is_Weak_Solution_to_Wave_Equation). It says: “Then it has a weak solution of the form: u(x, t) ≔ (f(x + ct) + f(x − ct))/2”

**Sources:** none listed.

### An a priori estimate for the adjoint gives weak solutions

**Remember:** For linear differential P on open Ω with formal adjoint ⟨Pψ, φ⟩ = ⟨ψ, P\*φ⟩, u ∈ L²(Ω) weakly solves Pu = f when ⟨u, P\*φ⟩ = ⟨f, φ⟩ for all smooth compact-support φ.

*True by definition. Confidence: medium.* MSC 35A01 (Existence problems for PDEs: global existence, local existence, non-existence), 46A22. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let P be a linear differential operator with smooth coefficients on an open set Ω. Its formal adjoint P\* satisfies ⟨Pψ, φ⟩ = ⟨ψ, P\*φ⟩ for all smooth ψ and φ with compact support in Ω. A function u ∈ L²(Ω) is a weak solution of Pu = f when ⟨u, P\*φ⟩ = ⟨f, φ⟩ for every such φ.

**Problem.** Suppose ‖φ‖ ≤ C‖P\*φ‖ in L²(Ω) for every smooth φ with compact support in Ω. Then for every f ∈ L²(Ω) there is a weak solution u of Pu = f with ‖u‖ ≤ C‖f‖.

**How the definition helps.** A weak solution needs only a functional on the range of P\*, and the estimate makes P\*φ ↦ ⟨f, φ⟩ bounded there by C‖f‖ (our own). Extending it to the closure and applying the Riesz representation theorem gives u with ⟨u, P\*φ⟩ = ⟨f, φ⟩ and ‖u‖ ≤ C‖f‖ (our own). A classical solution would need derivatives of u, so the weak definition moves all the work into the estimate (our own).

**Wikipedia:** [Malgrange–Ehrenpreis theorem](https://en.wikipedia.org/wiki/Malgrange%E2%80%93Ehrenpreis_theorem). It says: “The original proofs of Malgrange and Ehrenpreis did not use explicit constructions as they used the Hahn–Banach theorem.”

**Sources:**

- [L. Hörmander, On the theory of general partial differential operators, Acta Mathematica, 1955](https://doi.org/10.1007/bf02392492)

### Holmgren's theorem gives distribution uniqueness across noncharacteristic surfaces

**Remember:** A C¹ hypersurface Σ is noncharacteristic for P when its principal symbol, the top-order part with ∂ⱼ replaced by ξⱼ, is nonzero on nonzero covectors vanishing on Σ’s tangent space.

*Rules out counterexamples.* MSC 35A02 (Uniqueness problems for PDEs: global uniqueness, local uniqueness, non-uniqueness), 35A10. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let P be a linear differential operator with real analytic coefficients on an open set Ω ⊆ ℝⁿ. Its principal symbol is its top-order part, with each derivative ∂ⱼ replaced by a variable ξⱼ. A C¹ hypersurface Σ is noncharacteristic when the principal symbol is nonzero at every nonzero covector ξ that vanishes on the tangent space of Σ.

**Problem.** If Pu = 0 for a distribution u, and u vanishes on one side of a noncharacteristic surface, then u vanishes near that surface. In particular, a noncharacteristic Cauchy problem has at most one solution, even among nonanalytic solutions (our own).

**How the definition helps.** Noncharacteristic surfaces let Cauchy–Kovalevskaya solve the adjoint equation P\*v = q, for any polynomial q, near nearby analytic surfaces (our own). Pairing u with these v, and the density of polynomials, then forces u = 0 near Σ (our own). Cauchy–Kovalevskaya alone gives uniqueness only among analytic solutions, but Holmgren's statement covers every distribution (our own). On a characteristic surface the claim fails: for P = ∂ₓ and Σ = {y = 0}, the Heaviside step u = H(y) solves Pu = 0 and vanishes for y &lt; 0 (our own).

**Wikipedia:** [Holmgren's uniqueness theorem](https://en.wikipedia.org/wiki/Holmgren%27s_uniqueness_theorem). It says: “Let u be a distribution in Ω such that Pu=0 in Ω. If u vanishes in Ω₋, then it vanishes in an open neighborhood of Σ.”

**Sources:** none listed.

### Fundamental solutions solve forced equations by convolution

**Remember:** For a nonzero constant-coefficient linear differential operator P, a fundamental solution is a distribution E satisfying PE = δ.

*True by definition.* MSC 35A08 (Fundamental solutions to PDEs), 46F10. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a nonzero linear differential operator P with constant coefficients, a fundamental solution is a distribution E with PE = δ, the response to a unit point source.

**Problem.** If f is a distribution with compact support, the convolution u = E ∗ f satisfies Pu = f as distributions.

**How the definition helps.** Derivatives of a convolution fall on one factor, so P(E ∗ f) = (PE) ∗ f = δ ∗ f = f, because δ is the identity for convolution (our own). The Malgrange–Ehrenpreis theorem supplies E for every such P.

**Wikipedia:** [Fundamental solution](https://en.wikipedia.org/wiki/Fundamental_solution). It says: “Once the fundamental solution is found, it is straightforward to find a solution of the original equation, through convolution of the fundamental solution and the desired right hand side.”

**Sources:** none listed.

### Subtracting wave responses removes sources

**Remember:** For a linear wave operator P, the causal propagator is the retarded minus advanced Green operator, each inverting P on smooth compact-support f into future or past.

*True by definition.* MSC 35A08 (Fundamental solutions to PDEs), 53C50. arXiv math-ph, gr-qc. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a linear wave operator P, a Green operator G satisfies PGf = f and GPf = f for smooth compactly supported f. The retarded one puts Gf in the causal future of the source, and the advanced one in its past. The causal propagator is the retarded Green operator minus the advanced one.

**Problem.** For a wave operator with both Green operators, the causal propagator sends every smooth compactly supported source to a solution with zero source.

**How the definition helps.** By linearity, P sends the difference of the two responses to f − f = 0. The work lies in constructing both Green operators with the stated supports.

**nLab:** [causal propagator](https://ncatlab.org/nlab/show/causal+propagator). It says: “If the advanced/retarded Green functions Gₚ± exists, then the difference Gₚ ≔ Gₚ,₊ − Gₚ,₋ is called the causal Green function.”

**Sources:** none listed.

### Normal form guarantees analytic existence

**Remember:** An analytic order-k equation is in normal form when it isolates the pure k-th time derivative in terms of derivatives of total order ≤ k and time order &lt; k.

*Rules out counterexamples.* MSC 35A10 (Cauchy-Kovalevskaya theorems). arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An analytic equation of order k is in normal form when it solves for the pure k-th time derivative. The right side may use derivatives of total order at most k but time order below k. So each time coefficient of a power series solution is fixed by earlier ones.

**Problem.** An analytic equation in this normal form has a unique local analytic solution for analytic initial time derivatives through order k minus one.

**How the definition helps.** Normal form fixes the coefficients, and the Cauchy–Kovalevskaya theorem proves that the series converges. The heat equation is not in normal form, since its time order is below its spatial order (our own). For initial profile 1/(1 − x), its j-th time coefficient at zero is (2j)!/j!, so the series diverges for every t ≠ 0 (our own).

**Wikipedia:** [Cauchy–Kovalevskaya theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Kovalevskaya_theorem). It says: “However this formal power series does not converge for any non-zero values of t”

**Sources:** none listed.

### Nehari minimizers solve the equation

**Remember:** The Nehari set of a twice continuously differentiable energy J on a real Banach space is all nonzero u with J′(u)\[u\] = 0.

*True by definition.* MSC 35A15 (Variational methods applied to PDEs), 35B38. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a twice continuously differentiable energy J on a real Banach space, the Nehari set holds the nonzero u with J′(u)\[u\] = 0. These are the points where J is stationary along their own ray t ↦ tu at t = 1.

**Problem.** Suppose u minimizes J locally on the Nehari set and the second derivative of t ↦ J(tu) at t = 1 is nonzero. Then J′(u) vanishes in every direction.

**How the definition helps.** In the direction u, J′(u) vanishes, but the derivative of the constraint J′(u)\[u\] equals the nonzero second derivative of t ↦ J(tu) at 1 (our own). So the Lagrange multiplier rule applies, and testing it on u forces the multiplier to be zero (our own).

**Wikipedia:** [Nehari manifold](https://en.wikipedia.org/wiki/Nehari_manifold). It says: “Solutions are precisely the critical points for the energy functional”

**Paper or page:** [Nehari-type ground state solutions for asymptotically periodic bi-harmonic Kirchhoff-type problems in ℝᴺ](https://arxiv.org/abs/2501.11693v3). It says: “then u₀ is a critical point of J.”

**Sources:** none listed.

### Separating tests ensure weak solvability

**Remember:** Continuous bilinear B on real Hilbert spaces is weakly coercive if sup<sub>‖v‖=1</sub> \|B(u,v)\| ≥ c‖u‖ for some c &gt; 0 and every nonzero v has B(u,v) ≠ 0 for some u.

*Rules out counterexamples.* MSC 35A15 (Variational methods applied to PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous bilinear form B on real Hilbert spaces of trial vectors u and test vectors v is weakly coercive when it meets two conditions. First, some c &gt; 0 gives sup{ \|B(u,v)\| : ‖v‖ = 1 } ≥ c‖u‖ for every trial vector u. Second, every nonzero test vector v has B(u,v) ≠ 0 for some trial vector u.

**Problem.** Let B be weakly coercive. For every continuous linear functional F on the test space, exactly one trial vector u satisfies B(u,v) = F(v) for every test vector v.

**How the definition helps.** The first condition makes the map u ↦ B(u,·) injective with closed range, and the second makes that range dense, so the map is onto (our own). Without the second condition it fails: take B(u,v) = ⟨Su,v⟩ with S the right shift on square-summable sequences (our own). The shift preserves norms, so the first condition holds, but its range misses the first coordinate vector (our own).

**Wikipedia:** [Babuška–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Babu%C5%A1ka%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “Suppose also that B is weakly coercive”

**Sources:**

- [Ivo Babuška, Error-bounds for finite element method](https://doi.org/10.1007/BF02165003)

### A parametrix transfers smoothness to solutions

**Remember:** A local left parametrix for smooth-coefficient P is a smoothness-preserving operator Q with QP = I + R, where R maps any distribution to a smooth function.

*True by definition.* MSC 35A17 (Parametrices in context of PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let P be a linear differential operator with smooth coefficients. A local left parametrix for P is an operator Q that keeps smooth functions smooth and inverts P up to a smoothing error. That is, QP = I + R, where R turns every distribution (generalized function) into a smooth function.

**Problem.** If P has a local left parametrix and Pu is smooth in an open set, the distribution u is smooth there. Every elliptic P has one, where elliptic means that the top-order polynomial in the derivative variables never vanishes in a nonzero real direction.

**How the definition helps.** Locally, u = Q(Pu) − Ru, and both terms are smooth: the first because Q keeps Pu smooth, the second because R smooths (our own). The real work is building Q for an elliptic P from the nonvanishing top-order polynomial.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “and a is elliptic, then Tₐ has a parametrix.”

**Sources:**

- [Shiqi Ma, Lecture notes for pseudodifferential operators and microlocal analysis (2021).](https://arxiv.org/abs/2107.12839v1)

### Wave front sets say when two distributions can be multiplied

**Remember:** A distribution’s wave front set is the pairs (x, k), k ≠ 0, where no smooth cutoff equal to 1 near x gives Fourier decay faster than all powers in an open cone around k.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs), 46F10. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The wave front set of a distribution lists the pairs (x,k), a point and a nonzero covector, where the distribution fails to be smooth near x in direction k. To test a pair, multiply the distribution by a smooth compactly supported cutoff equal to one near x. The pair is left out when, for some cutoff, the Fourier transform of the product decays faster than every power in an open cone around k.

**Problem.** By Hörmander’s criterion, two distributions have a well-defined product when no point carries a covector k in one wave front set and −k in the other.

**How the definition helps.** The product is the restriction of the tensor product to the diagonal, and that restriction is blocked only by pairs of covectors (k, −k) that sum to zero (our own). Hörmander’s pullback theorem allows the restriction exactly when no such pair occurs (our own).

**nLab:** [product of distributions](https://ncatlab.org/nlab/show/product+of+distributions), [Hörmander's criterion](https://ncatlab.org/nlab/show/H%C3%B6rmander%27s+criterion). It says: “the condition that the product of two distributions is well defined is that for each wave vector direction in the wave front set of one of the two distributions, the opposite direction must not be an element”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I, Acta Mathematica 127 (1971) 79–183](https://doi.org/10.1007/BF02392052)

### Wave fronts project to singular support

**Remember:** Singular support is points with no smooth neighborhood; (x, k) with k ≠ 0 is off the wave front set if a cutoff 1 near x gives Fourier decay faster than all powers in a cone near k.

*Makes the theorem clean to state or prove.* MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A pair (x,k) of a point and a nonzero direction lies outside the wave front set when a localized Fourier transform decays rapidly near k. Precisely, the distribution times some smooth cutoff equal to one near x has Fourier transform decaying faster than every power in a cone around k. The singular support is the set of points with no neighborhood on which the distribution is smooth.

**Problem.** Forgetting the directions in the wave front set gives exactly the singular support.

**How the definition helps.** A smooth localization decays rapidly in every direction, so a smooth point carries no wave front direction. Conversely, suppose every pair (x,k) at a point x lies outside the wave front set. Finitely many of the cones cover the unit sphere, and one smaller cutoff keeps rapid decay in all of them (our own). Fourier inversion then gives smoothness near x (our own).

**nLab:** [wavefront set](https://ncatlab.org/nlab/show/wavefront+set). It says: “The projection of the wave front set down to the base space is the singular support of the distribution.”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Wave fronts pull back as covectors

**Remember:** Because k in a wave front pair (x, k) is a covector, tested by localized faster-than-power Fourier decay in a cone around k, a smooth coordinate change ψ moves k by the transpose of ψ′.

*Makes the theorem clean to state or prove.* MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs). arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A pair (x,k) of a point and a nonzero covector lies outside the wave front set when a localized Fourier transform decays rapidly near k. Precisely, the distribution times some smooth cutoff equal to one near x has Fourier transform decaying faster than every power in a cone around k. Because k is a covector, a smooth change of coordinates ψ moves it by the transpose of the derivative ψ′.

**Problem.** Let ψ be a smooth change of coordinates with smooth inverse, and u a distribution. Then (x, ᵗψ′(x)η) lies in the wave front set of the pullback u∘ψ exactly when (ψ(x), η) lies in that of u.

**How the definition helps.** Each singular direction is a covector, and the chain rule shows that the Fourier phase changes exactly as a covector does (our own). Integration by parts gives decay in the other directions. The same bound for the inverse change gives equality.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “WF(ψ\* u) = {(x, ᵗψ′\|ₓ η) ; (ψ(x), η) ∈ WF(u)}.”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Legendrian solutions are unions of characteristics

**Remember:** A Legendrian solution of F(x, ∂z/∂x, z) = 0 is an n-dimensional 1-jet submanifold in {F = 0} where dz − Σ pᵢ dxᵢ = 0.

*True by definition.* MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs), 53D10, 35F20. arXiv math.AP, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A generalized solution of a first-order equation F(x, ∂z/∂x, z) = 0 is a Legendrian submanifold of the 1-jet space lying in {F = 0}. J¹ℝⁿ has coordinates (x, p, z) and contact form α = dz − Σ pᵢ dxᵢ, and Legendrian means n-dimensional with α vanishing on it. A classical solution u gives the Legendrian 1-jet graph {(x, du(x), u(x))}.

**Problem.** Let X be the contact vector field with α(X) = F, whose flow preserves the hyperplanes α = 0. Then X is tangent to every Legendrian inside {F = 0}, so generalized solutions are swept out by integral curves of X, the characteristics of Cauchy’s method.

**How the definition helps.** A contact field is tangent to a Legendrian exactly when its contact Hamiltonian α(X) vanishes on it (our own). Here α(X) = F, and F vanishes on every Legendrian inside {F = 0}, so X is tangent to each of them (our own). A submanifold to which X is tangent is swept out by integral curves of X (our own).

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “Sophus Lie's idea was to lift the equation to 1-jet space J¹(ℝⁿ, ℝ), in which the equation F(x, y, z) = 0 specifies a 2n-dimensional hypersurface, and the problem reduces to finding Legendrian submanifolds within this hypersurface.”

**Sources:**

- [V. I. Arnold, Mathematical Methods of Classical Mechanics, 2nd ed., Graduate Texts in Mathematics 60, Springer, 1989](https://doi.org/10.1007/978-1-4757-2063-1)

### Principal symbols turn composition into multiplication

**Remember:** With coefficients on the left, the principal symbol of an order-m operator is the degree-m part after replacing each ∂ⱼ by ξⱼ.

*True by definition. Confidence: medium.* MSC 35A30 (Geometric theory, characteristics, transformations in context of PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The symbol of a linear differential operator with smooth coefficients is a polynomial in variables ξⱼ. To get it, write the coefficients on the left and replace each derivative ∂ⱼ by ξⱼ. The principal symbol of an operator of order m is the part of the symbol of degree m.

**Problem.** For operators of orders m and n, the degree m + n part of the composition symbol equals the product of the principal symbols.

**How the definition helps.** In a composition, a product-rule term in which a derivative hits a coefficient has degree below m + n, so the top degree sees only the product of the leading terms (our own). The full symbols need extra terms for those differentiated coefficients.

**nLab:** [symbol of a differential operator](https://ncatlab.org/nlab/show/symbol+of+a+differential+operator). It says: “the principal symbol is the highest degree homogeneous component of the symbol.”

**Sources:** none listed.

### Compact divergence and curl make the dot product weakly continuous

**Remember:** Compensated compactness applies to weakly converging uₙ and vₙ whose div uₙ and curl vₙ lie in a compact subset of W⁻¹,ˢ.

*Rules out counterexamples.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Compensated compactness replaces strong convergence of one factor by compactness of a first-order combination of its derivatives. Weakly converging vector fields uₙ and vₙ qualify when div uₙ and curl vₙ lie in a compact subset of W⁻¹,ˢ, the space of first derivatives of Lˢ functions.

**Problem.** Let uₙ ⇀ u weakly in Lᵖ and vₙ ⇀ v weakly in Lᵠ, with 1/p + 1/q = 1/r &lt; 1. If div uₙ and curl vₙ lie in compact subsets of W⁻¹,ˢ for some s &gt; 1, then uₙ·vₙ ⇀ u·v weakly in Lʳ.

**How the definition helps.** Compactness of div uₙ and curl vₙ removes exactly the oscillations that could survive in the product (our own). Without it the claim fails for uₙ = vₙ = (sin nx₁, 0, …, 0), which tend weakly to 0 (our own). Here curl vₙ = 0, but div uₙ = n cos nx₁ is not compact, and uₙ·vₙ tends weakly to 1/2 (our own). In the proof, vₙ is locally ∇φₙ plus a strongly converging part, and uₙ·∇φₙ = div(φₙuₙ) − φₙ div uₙ passes to the limit (our own).

**Paper or page:** [Some stability and instability issues in the dynamics of highly rotating fluids](https://arxiv.org/abs/2205.11889). It says: “In addition, let div uₙ be precompact in W⁻¹,ˢ(Q) and curl vₙ be precompact in W⁻¹,ˢ(Q;ℝᵈˣᵈ), for a certain s&gt;1. Then, uₙ·vₙ ⇀ u·v weakly in Lʳ(Q).”

**Sources:**

- [F. Murat, Compacité par compensation, Mémoires de la Société mathématique de France (1979), 125–127](https://doi.org/10.24033/msmf.265)

### Converging norms let two-scale limits pass through products

**Remember:** Strong two-scale convergence in L² means ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for smooth y-periodic φ and ‖uε‖ → ‖u₀‖.

*Rules out counterexamples.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence uε in L² two-scale converges to u₀(x, y) when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for every smooth φ that is periodic in y. The convergence is strong two-scale convergence when also ‖uε‖ → ‖u₀‖ in L², so that no part of the norm escapes into oscillations that u₀ does not record.

**Problem.** Suppose uε converges strongly two-scale to u₀. Then for every vε that two-scale converges to v₀, the products uεvε converge in distributions to the cell average of u₀v₀.

**How the definition helps.** Norm convergence makes ‖uε − ψ(x, x/ε)‖ tend to ‖u₀ − ψ‖ for every admissible ψ (our own). With ψ near u₀, the product uεvε is close to ψ(x, x/ε)vε, which is a two-scale test of vε (our own). With weak two-scale convergence alone the claim fails: uε = vε = sin(2πx₁/ε²) two-scale converge to 0, but uεvε tends to 1/2 (our own).

**Paper or page:** [Homogenization of a semilinear elliptic problem](https://arxiv.org/abs/2509.22859), [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270). It says: “Then for any sequence vᵋ in L²(Ω) that two-scale converges to v⁰ ∈ L²(Ω × Y), one has uᵋvᵋ ⇀ (1/\|Y\|) ∫Y u⁰(x,y) v⁰(x,y) dx dy in 𝒟′(Ω).”

**Sources:**

- [G. Allaire, Homogenization and two-scale convergence, SIAM J. Math. Anal. 23 (1992), 1482–1518](https://doi.org/10.1137/0523084)

### Flux-based H-convergence gives layered media the harmonic mean across layers

**Remember:** Aₙ H-converges to A when, for every f, zero-boundary solutions uₙ of −div(Aₙ∇uₙ) = f satisfy uₙ → u and Aₙ∇uₙ → A∇u weakly for −div(A∇u) = f.

*Makes the theorem clean to state or prove.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 74Q05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Coefficients Aₙ H-converge to A when the solutions uₙ of −div(Aₙ∇uₙ) = f, with zero boundary values, behave as follows for every right side f. They converge weakly to the solution u of −div(A∇u) = f, and the fluxes Aₙ∇uₙ converge weakly to A∇u. So the limit A is defined by the fluxes, not by any limit of the entries of Aₙ.

**Problem.** Let α be 1-periodic, bounded and bounded below by a positive constant, and let ⟨·⟩ be the average over a period. Then the layered coefficients α(nx₁) in ℝᵈ H-converge to a diagonal matrix, with ⟨1/α⟩⁻¹ across the layers and ⟨α⟩ along them.

**How the definition helps.** In one dimension the flux σₙ = α(nx)uₙ′ has the fixed derivative −f, so it converges strongly, while uₙ′ = σₙ/α(nx) converges only weakly (our own). A strong limit times a weak limit passes to the limit, so u′ = ⟨1/α⟩σ and the flux limit is ⟨1/α⟩⁻¹u′ (our own). Along the layers the tangential derivatives of uₙ take the role of the strongly converging factor, so the plain average ⟨α⟩ is right there (our own).

**Paper or page:** [Homogenisation of Laminated Metamaterials and the Inner Spectrum](https://arxiv.org/abs/2210.04650). It says: “Define ãₙ(x) ≔ ã(nx). Then for all bounded, open Ω ⊆ ℝᵈ, (ãₙ)ₙ G-converges to diag(𝔪(α⁻¹)⁻¹, 𝔪(α), …, 𝔪(α)).”

**Sources:**

- [F. Murat and L. Tartar, H-convergence, in Topics in the Mathematical Modelling of Composite Materials, Birkhäuser (1997), 21–43](https://doi.org/10.1007/978-1-4612-2032-9_3)

### The cell energy places the effective matrix between harmonic and arithmetic means

**Remember:** For symmetric periodic positive-definite A(y) on a unit cell, the effective matrix A\* gives A\*ξ·ξ = min ∫A(y)(ξ + ∇φ)·(ξ + ∇φ) dy over periodic φ.

*True by definition. Confidence: medium.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 74Q20. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let A(y) be a symmetric, periodic and uniformly positive definite matrix, on a cell of volume one. Its effective matrix A\* is given by A\*ξ·ξ = min over periodic φ of ∫A(y)(ξ + ∇φ)·(ξ + ∇φ) dy. The minimizing φ solves the cell problem.

**Problem.** As quadratic forms, ⟨A⁻¹⟩⁻¹ ≤ A\* ≤ ⟨A⟩, where ⟨·⟩ is the average over the cell. These are the Reuss and Voigt bounds, also called the Wiener bounds.

**How the definition helps.** With A\* defined as a minimum rather than through the cell solution, the choice φ = 0 gives A\* ≤ ⟨A⟩ at once (our own). The lower bound uses the dual principle: (A\*)⁻¹η·η is the least ∫A⁻¹σ·σ over periodic divergence-free σ of mean η (our own). The constant σ = η then gives the lower bound, and layered media show that neither bound can be improved (our own).

**Wikipedia:** [Asymptotic homogenization](https://en.wikipedia.org/wiki/Asymptotic_homogenization). It says: “The homogenized equation is obtained and the effective coefficients are determined by solving the so-called "cell problems" for the function”

**Sources:**

- [V. V. Jikov, S. M. Kozlov and O. A. Oleinik, Homogenization of Differential Operators and Integral Functionals, Springer (1994)](https://doi.org/10.1007/978-3-642-84659-5)

### The two-scale homogenized problem gives the effective equation in one limit

**Remember:** The two-scale homogenized problem seeks (u, u₁) with u ∈ H¹₀(Ω) and y-periodic u₁ solving ∫∫A(y)(∇u + ∇y u₁)·(∇φ + ∇y φ₁) dy dx = ∫fφ dx for all test pairs (φ, φ₁).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The two-scale homogenized problem asks for a pair (u, u₁), with u in H¹₀(Ω) and a corrector u₁(x, y) that is periodic in the fast variable y. Here ∇y is the gradient in y. The pair must satisfy ∫∫A(y)(∇u + ∇y u₁)·(∇φ + ∇y φ₁) dy dx = ∫fφ dx for all such test pairs (φ, φ₁). It is one coercive problem for the large-scale unknown u and the corrector u₁ together.

**Problem.** Let A be periodic, bounded and uniformly elliptic, and let uε solve −div(A(x/ε)∇uε) = f in H¹₀(Ω). The whole family uε converges weakly to the u of the two-scale homogenized problem, and u solves −div(A\*∇u) = f for a constant matrix A\*.

**How the definition helps.** Testing with φ(x) + εφ₁(x, x/ε) passes the two-scale limit ∇u + ∇y u₁ of ∇uε straight into the equation (our own). So every limit pair solves the two-scale homogenized problem, which has one solution by Lax–Milgram, and the whole family converges (our own). Solving for u₁ in terms of ∇u, through the cell problem on one period, gives −div(A\*∇u) = f with a constant matrix A\* (our own).

**Paper or page:** [Homogenization of Non-dilute Suspension of Viscous Fluid with Magnetic Particles](https://arxiv.org/abs/2105.02861). It says: “two-scale converges to the unique solution (φ⁰, u⁰, p⁰) ∈ (H¹(Ω)/ℝ) × H¹₀(Ω)ᵈ × L²(Ω × Y)/ℝ of the following “two-scale homogenized problem”

**Sources:**

- [G. Allaire, Homogenization and two-scale convergence, SIAM J. Math. Anal. 23 (1992), 1482–1518](https://doi.org/10.1137/0523084)

### Two-scale averages recover weak limits

**Remember:** uε ∈ Lᵖ(Ω) two-scale converges to u(x, y) when ∫Ω uε(x)φ(x, x/ε) dx → ∫Ω∫ u(x, y)φ(x, y) dy dx for every smooth φ compactly supported in x and unit-periodic in y.

*True by definition.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A sequence uε in Lᵖ(Ω) two-scale converges to u(x,y) on Ω × \[0,1\]ᵈ when ∫Ω uε(x)φ(x,x/ε) dx → ∫Ω∫ u(x,y)φ(x,y) dy dx as ε → 0. This must hold for every smooth φ compactly supported in x and unit-periodic in each fast coordinate y. A test that does not depend on y then reads only the cell average of u.

**Problem.** For 1 &lt; p &lt; ∞, if a bounded sequence in Lᵖ two-scale converges to u, then it converges weakly in Lᵖ to the cell average ∫u(·,y) dy.

**How the definition helps.** Tests independent of the fast coordinate give ∫uε φ → ∫(∫u dy)φ directly. Boundedness and density extend this from smooth tests to every test in the dual space (our own).

**Paper or page:** [Homogenization of high-contrast composites under differential constraints](https://arxiv.org/abs/2104.11306v2). It says: “If $u\_\\varepsilon \\stackrel{2}{\\rightharpoonup}u$ weakly two-scale in $L<sup>p$</sup>, then $u\_\\varepsilon \\rightharpoonup \\int<sub>Q</sub> u(\\,\\cdot\\,,y)\\mathrm{d}y$ weakly in $L<sup>p</sup>(\\Omega;\\mathbb{R}<sup>N</sup>)$.”

**Sources:**

- [Elisa Davoli, Martin Kružík, Valerio Pagliari. Homogenization of high-contrast composites under differential constraints. 2104.11306v2](https://arxiv.org/abs/2104.11306v2)

### Two-scale limits of gradients split into a gradient and a corrector

**Remember:** A sequence uε two-scale converges to u₀(x, y) when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for every smooth φ periodic in y.

*Makes the theorem clean to state or prove.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure). arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A sequence uε two-scale converges to u₀(x, y) when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for every smooth φ that is periodic in the fast variable y. The test functions oscillate at the same scale ε as the medium, so the limit keeps the oscillation profile in y.

**Problem.** If uε is bounded in H¹(Ω), then along a subsequence uε ⇀ u weakly in H¹. Also ∇uε two-scale converges to ∇u(x) + ∇y u₁(x, y) for some u₁ that is periodic in y, where ∇y is the gradient in y.

**How the definition helps.** Tests Ψ(x, x/ε) that are divergence-free in y kill the term of order 1/ε, so the two-scale limit minus ∇u is orthogonal to them (our own). A periodic field that is orthogonal to every such field is a gradient in y, which gives u₁ (our own). The work sits in the compactness theorem of Nguetseng and Allaire: every bounded sequence in L² has a two-scale convergent subsequence (our own).

**Paper or page:** [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270), [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270). It says: “Then, vᵋ two-scale converges to v(t,x), and there exists a function v₁(t,x,y) in L²(\[0,T\] × Ω; H¹♯(Y)/ℝ) such that, up to a subsequence, ∇vᵋ two-scale converges to ∇ₓv(t,x)+∇<sub>y</sub> v₁(t,x,y).”

**Sources:**

- [G. Nguetseng, A general convergence result for a functional related to the theory of homogenization, SIAM J. Math. Anal. 20 (1989), 608–623](https://doi.org/10.1137/0520043)
- [G. Allaire, Homogenization and two-scale convergence, SIAM J. Math. Anal. 23 (1992), 1482–1518](https://doi.org/10.1137/0523084)

### Precompact orbits make LaSalle's invariance principle work in infinite dimensions

**Remember:** An orbit u(t) for t ≥ 0 is precompact if its closure is compact, and its ω-limit set holds all limits of u(tₙ) as tₙ → ∞.

*Rules out counterexamples.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 37L15, 37L05. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An orbit u(t), t ≥ 0, of a semigroup on a Banach space is precompact if its closure is compact, not merely bounded. Its ω-limit set is the set of limits of u(tₙ) along times tₙ → ∞.

**Problem.** Let V be continuous and nonincreasing along a precompact orbit. Then the orbit approaches the largest invariant set on whose orbits V stays constant.

**How the definition helps.** Precompactness makes the ω-limit set nonempty, compact and invariant, and makes u(t) approach it. V(u(t)) decreases to a limit, and continuity makes V equal that limit on the ω-limit set (our own). Boundedness alone fails: take left translation on L²(ℝ) and V(u) = ∫ w\|u\|² dx, with a weight w between 1 and 2 that strictly increases (our own). V strictly decreases along every nonzero orbit, so only {0} qualifies, yet every orbit keeps its distance from 0 as its mass escapes to −∞ (our own).

**Paper or page:** [Some dynamical properties of constrained Modified Swift-Hohenberg Equation](https://arxiv.org/abs/2505.04194). It says: “If there is t₀ ≥ 0 such that {u(t):t&gt; t₀} := ⋃t&gt;t₀ S(t) x is relatively compact in ℋ, then the Ω-limit set Ω(x) is a compact, connected invariant set.”

**Sources:**

- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)

### A strict Lyapunov function makes the attractor a union of unstable sets

**Remember:** A semigroup is gradient when it has a continuous Lyapunov function V that never increases along orbits and is constant on a complete orbit only when it is an equilibrium.

*Makes the theorem clean to state or prove.* MSC 35B41 (Attractors), 37L30. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A semigroup is gradient if it has a continuous Lyapunov function V that never increases along orbits. V must also be constant on a complete orbit only when that orbit is an equilibrium.

**Problem.** If a gradient semigroup has a global attractor and finitely many equilibria, the attractor is the union of their unstable sets. The unstable set of an equilibrium e is the set of points on complete orbits that tend to e as time tends to minus infinity.

**How the definition helps.** On a complete orbit in the attractor V is monotone and bounded, so V is constant on the orbit's α-limit and ω-limit sets (our own). These limit sets are invariant, so they consist of equilibria, and connectedness with finiteness gives one equilibrium at each end (our own). So every point of the attractor lies on the unstable set of some equilibrium (our own).

**Paper or page:** [Long-time dynamics of the Cahn--Hilliard equation with kinetic rate dependent dynamic boundary conditions](https://arxiv.org/abs/2103.15612). It says: “can be defined as the union of the unstable manifolds of all stationary points”

**Sources:**

- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)
- [R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Applied Mathematical Sciences 68, Springer, 1997](https://doi.org/10.1007/978-1-4612-0645-3)

### Asymptotic compactness gives global attractors without compact solution maps

**Remember:** A semigroup S(t) is asymptotically compact when S(tₖ)xₖ has a convergent subsequence for every bounded sequence xₖ and times tₖ → ∞.

*Makes the theorem clean to state or prove.* MSC 35B41 (Attractors), 37L30, 35L05. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A semigroup S(t) is asymptotically compact if, for every bounded sequence xₖ and times tₖ → ∞, the points S(tₖ)xₖ have a convergent subsequence. The ω-limit set of a set B holds all limits of S(tₖ)xₖ with xₖ in B and tₖ → ∞. A global attractor is a compact set A with S(t)A = A for all t ≥ 0 that attracts every bounded set.

**Problem.** Let a continuous semigroup have a bounded absorbing set B, a set that every bounded set enters for good. If the semigroup is asymptotically compact, the ω-limit set of B is a global attractor, even for damped waves, whose solution maps are not compact.

**How the definition helps.** Asymptotic compactness makes the ω-limit set of B nonempty, compact and invariant, and it attracts every bounded set (our own). For a damped wave the solution splits into a part that decays exponentially and a more regular part (our own). Rellich's theorem makes the regular part compact, so the hypothesis holds although no single solution map smooths (our own).

**Paper or page:** [Global Smoothing for the Davey-Stewartson System on ℝ²](https://arxiv.org/abs/2110.00818). It says: “If the semigroup {U(t)}t≥0 is asymptotically compact, that is, for every bounded sequence {xₖ} in H and every sequence of times tₖ→∞, the set {U(tₖ)xₖ}ₖ is relatively compact in H”

**Sources:**

- [R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Applied Mathematical Sciences 68, Springer, 1997](https://doi.org/10.1007/978-1-4612-0645-3)
- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)

### Attracting all bounded sets makes the global attractor unique, maximal and connected

**Remember:** A global attractor of S(t) is a compact set A with S(t)A = A for all t ≥ 0 such that the largest distance from S(t)B to A tends to 0 for every bounded set B.

*Rules out counterexamples.* MSC 35B41 (Attractors), 37L30. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A global attractor of a semigroup S(t) is a compact set A with S(t)A = A for all t ≥ 0. It attracts every bounded set B: the largest distance from S(t)B to A tends to zero.

**Problem.** A semigroup has at most one global attractor, and it contains every bounded invariant set, such as all equilibria and bounded complete orbits. On a Banach space the global attractor is also connected.

**How the definition helps.** A bounded invariant set B equals S(t)B, so its distance to A is fixed and tends to zero; hence B lies in A (our own). Images of a ball around A are connected, contain A and approach A, so A cannot split into two separated compact pieces (our own). A set that only attracts each point can fail both properties (our own). For x′ = x − x³, the set {−1, 0, 1} attracts each point, but the global attractor is \[−1, 1\] (our own).

**Paper or page:** [The global attractor for the 3-D viscous primitive equations of large-scale moist atmosphere](https://arxiv.org/abs/1609.04110). It says: “The global attractor in 𝒜 is compact and connected in V and is the maximal bounded attractor in V in the sense of set inclusion relation”

**Sources:**

- [R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Applied Mathematical Sciences 68, Springer, 1997](https://doi.org/10.1007/978-1-4612-0645-3)
- [J. K. Hale, Asymptotic Behavior of Dissipative Systems, Mathematical Surveys and Monographs 25, AMS, 1988](https://doi.org/10.1090/surv/025)

### Positive eigenvalues prevent negative responses

**Remember:** The lowest Dirichlet eigenvalue of −Δ + V is the infimum of the energy ∫Ω (\|∇v\|² + Vv²) over v ∈ H¹₀(Ω) with ∫Ω v² = 1.

*Rules out counterexamples.* MSC 35B50 (Maximum principles in context of PDEs), 35J10. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a bounded domain Ω with real bounded V, the energy of a function v in H¹₀(Ω) is ∫Ω (\|∇v\|² + Vv²). Here H¹₀(Ω) holds the functions with square-integrable gradient and zero boundary values. The lowest Dirichlet eigenvalue of −Δ + V is the infimum of the energy over all v in H¹₀(Ω) with ∫Ω v² = 1.

**Problem.** On a smooth bounded connected domain, suppose V is bounded and the lowest Dirichlet eigenvalue of −Δ + V is positive. Any weak solution of −Δu + Vu = f with nonnegative square-integrable f and nonnegative boundary values is nonnegative almost everywhere.

**How the definition helps.** A positive lowest Dirichlet eigenvalue gives every nonzero v in H¹₀(Ω) positive energy. The negative part w = max(−u, 0) lies in H¹₀(Ω), and testing the equation with w shows that the energy of w is at most zero (our own). So w = 0. At eigenvalue zero the theorem fails: minus a positive first eigenfunction solves the equation with zero forcing and zero boundary values.

**Paper or page:** [Positive solutions of quasilinear elliptic equations with Fuchsian potentials in Wolff class](https://arxiv.org/abs/2204.08061v1). It says: “The weak maximum principle for $Q<sub>p,A,V</sub>$ holds true in ω:”

**Sources:** none listed.

### The upper contact set turns the maximum principle into a volume count

**Remember:** The upper contact set Γ⁺ of u on Ω consists of the points where u touches an affine function lying above u on all of Ω.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35B50 (Maximum principles in context of PDEs), 35J15, 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The upper contact set Γ⁺ of u on a bounded domain Ω is the set of points where u touches an affine function that lies above u on all of Ω. There the Hessian of a C² function u is negative semidefinite. Its gradients fill every slope smaller than M/diam(Ω), where M = sup u − sup of u⁺ on the boundary.

**Problem.** Let aⁱʲDᵢⱼu ≥ f on a bounded domain Ω, with eigenvalues of (aⁱʲ) between λ and Λ and u in C²(Ω) ∩ C(Ω̄). Then sup u ≤ sup over ∂Ω of u⁺ + diam(Ω)‖f⁻‖/(nω¹ᐟⁿλ), with the Lⁿ norm of f⁻ taken only over Γ⁺ and ω the volume of the unit ball (Aleksandrov–Bakelman–Pucci).

**How the definition helps.** On Γ⁺ the Hessian of u is negative semidefinite, so the inequality of arithmetic and geometric means gives det(−D²u) ≤ (f⁻/(nλ))ⁿ there (our own). With M = sup u − sup of u⁺ on the boundary, every slope smaller than M/diam(Ω) is a gradient of u on Γ⁺ (our own). The area formula bounds the volume of this ball of slopes by ∫ det(−D²u) over Γ⁺, which gives the estimate (our own). Only Γ⁺ enters, and no smoothness of the coefficients is used (our own).

**Paper or page:** [Dirichlet problems for second order linear elliptic equations with L¹-data](https://arxiv.org/abs/2209.04414). It says: “If u ∈ W2,nloc(Ω) ∩ C(Ω̄) satisfies L′u ≤ f in Ω, then supΩ u ≤ sup∂Ω u⁺ + C‖f‖n;Ω”

**Sources:**

- [D. Gilbarg and N. S. Trudinger, Elliptic Partial Differential Equations of Second Order, Springer Classics in Mathematics (2001), Section 9.1](https://doi.org/10.1007/978-3-642-61798-0)
- [L. A. Caffarelli and X. Cabré, Fully Nonlinear Elliptic Equations, AMS Colloquium Publications 43 (1995)](https://doi.org/10.1090/coll/043)

### Bounded mean oscillation is the endpoint space for Calderón–Zygmund second-derivative estimates

**Remember:** A locally integrable function lies in BMO when its average distance from its own mean is bounded over all cubes.

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 42B20, 35J05. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally integrable function lies in BMO (bounded mean oscillation) if its average distance from its mean is bounded over all cubes. BMO contains every bounded function and also log\|x\|.

**Problem.** If u is the Newtonian potential of a bounded, compactly supported f, then each ∂ᵢ∂ⱼu lies in BMO with norm at most C sup\|f\|. Bounded f can give unbounded second derivatives, so BMO cannot be replaced by bounded functions.

**How the definition helps.** Here ∂ᵢ∂ⱼu = −RᵢRⱼf, where the Rᵢ are the Riesz transforms, and Calderón–Zygmund theory maps bounded functions into BMO under such singular integrals (our own). In the plane, u = x₁x₂ log\|x\| has bounded Laplacian 4x₁x₂/\|x\|², but ∂₁∂₂u = log\|x\| + 1 − 2x₁²x₂²/\|x\|⁴ (our own). After a cutoff, u is the Newtonian potential of its bounded, compactly supported Laplacian, and the unbounded logarithm lies in BMO (our own).

**Wikipedia:** [Riesz transform](https://en.wikipedia.org/wiki/Riesz_transform), [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “In particular, one has the operator identity ∂ᵢ∂ⱼ = −RᵢRⱼΔ, valid as Fourier multipliers on 𝒮(ℝᵈ)”

**Sources:**

- [A. P. Calderón and A. Zygmund, On the existence of certain singular integrals, Acta Mathematica 88 (1952)](https://doi.org/10.1007/bf02392130)
- [F. John and L. Nirenberg, On functions of bounded mean oscillation, Communications on Pure and Applied Mathematics 14 (1961) 415–426](https://doi.org/10.1002/cpa.3160140317)

### Bounded mean oscillation of log u gives Moser's Harnack inequality

**Remember:** A function has bounded mean oscillation when its average distance from its own mean over every ball is bounded by a single constant.

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15, 42B35. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function has bounded mean oscillation (BMO) when its average distance from its own mean, over every ball, is bounded by one constant.

**Problem.** Let u be a positive solution of div(A∇u) = 0, with A measurable and uniformly elliptic. Then sup u ≤ C inf u on each ball whose double lies in the domain, with C depending only on the dimension and the ellipticity.

**How the definition helps.** Testing with η²/u, where η is a cut-off, gives ∫\|∇ log u\|² ≤ Crⁿ⁻² on balls of radius r, so the Poincaré inequality puts log u in BMO. The John–Nirenberg inequality then bounds the mean of uᵖ times the mean of u⁻ᵖ, for one small p &gt; 0 (our own). Moser iteration bounds sup u by a mean of uᵖ and 1/inf u by a mean of u⁻ᵖ (our own). Multiplying the three bounds gives sup u ≤ C inf u.

**Wikipedia:** [Jürgen Moser](https://en.wikipedia.org/wiki/J%C3%BCrgen_Moser). It says: “In his original work, a key role was played by an extension of the John–Nirenberg lemma.”

**Paper or page:** [Phragmén-Lindelöf-type theorems for functions in Homogeneous De Giorgi Classes](https://arxiv.org/abs/2505.17926). It says: “Let u∈\[DG\]<sub>p</sub><sup>-</sup>(Ω,γ̂) be non-negative and upper bounded by some positive constant M. Then ∫<sub>B</sub>\_ρ(y) \|D ln u\|<sup>p</sup> dx ≤ γ̂p/(R−ρ)<sup>p</sup> ∫<sub>B</sub><sub>R</sub>(y) ln(M/u) dx”

**Sources:**

- [Jürgen Moser, On Harnack's theorem for elliptic differential equations, Communications on Pure and Applied Mathematics 14 (1961), 577–591](https://doi.org/10.1002/cpa.3160140329)
- [Fritz John and Louis Nirenberg, On functions of bounded mean oscillation, Communications on Pure and Applied Mathematics 14 (1961), 415–426](https://doi.org/10.1002/cpa.3160140317)

### Campanato's integral test for Hölder continuity gives Schauder estimates by comparison

**Remember:** A function u lies in the Campanato space of exponent λ when ∫\|u − m\|² ≤ C r<sup>λ</sup> on every ball of radius r with mean m and one constant C.

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15, 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function u lies in the Campanato space with exponent λ if ∫\|u − m\|² ≤ C r<sup>λ</sup> on each ball of radius r. Here m is the mean of u on the ball, and the constant C is the same for all balls.

**Problem.** Let A be a uniformly elliptic matrix field with α-Hölder entries, where 0 &lt; α &lt; 1. Every weak solution of div(A∇u) = 0 has an α-Hölder gradient on each compactly contained subdomain.

**How the definition helps.** For n &lt; λ ≤ n + 2, Campanato's theorem says that the Campanato space equals the Hölder space with exponent (λ − n)/2. So integral decay of ∇u is enough, with no pointwise estimate (our own). On each ball, compare u with the solution v for A frozen at the center, and the Hölder bound on A makes ∇u − ∇v small (our own). Iterating over shrinking balls gives the decay of ∇u with λ = n + 2α (our own).

**Wikipedia:** [Morrey–Campanato space](https://en.wikipedia.org/wiki/Morrey%E2%80%93Campanato_space). It says: “When n &lt; λ ≤ n+p, the Campanato space is the space of Hölder continuous functions Cᵅ(Ω) with α = (λ − n)/p.”

**Paper or page:** [A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge](https://arxiv.org/abs/2301.07611). It says: “Let u ∈ L²(𝕋ᵈ) be Campanato of order α, for some α ∈ (0, 1), with Campanato constant K. Then u is Hölder continuous with exponent α”

**Sources:**

- [S. Campanato, Equazioni ellittiche del II ordine e spazi L(2,λ), Annali di Matematica Pura ed Applicata 69 (1965)](https://doi.org/10.1007/bf02414377)
- [A. Remond-Tiedrez, L. M. Smith and S. N. Stechmann, A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge (arXiv 2301.07611)](https://arxiv.org/abs/2301.07611)

### De Giorgi classes make Hölder continuity follow from Caccioppoli inequalities

**Remember:** A function u ∈ H¹ lies in a De Giorgi class with constant γ when every truncation (u − k)₊ has ∫\|∇(u − k)₊\|² on B\_ρ bounded by γ(R − ρ)⁻² ∫(u − k)₊² on B<sub>R</sub> for ρ &lt; R.

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function u in H¹ lies in a De Giorgi class with constant γ when each truncation (u − k)₊ = max(u − k, 0) obeys a Caccioppoli inequality. On concentric balls of radii ρ &lt; R, this bounds ∫\|∇(u − k)₊\|² on the small ball by γ(R − ρ)⁻² ∫(u − k)₊² on the large one. No equation appears in the definition.

**Problem.** If u and −u both lie in a De Giorgi class, then u is locally Hölder continuous. The Hölder exponent depends only on the dimension and on γ.

**How the definition helps.** De Giorgi's proof uses the equation only through these Caccioppoli inequalities, so the class keeps exactly what the proof needs (our own). Testing a divergence-form equation with bounded measurable coefficients against η²(u − k)₊, with η a cut-off, puts its solutions in the class (our own). The work goes into De Giorgi's iteration over rising levels and shrinking balls, which gives a bound and then a decay of oscillation (our own).

**Wikipedia:** [Ennio De Giorgi](https://en.wikipedia.org/wiki/Ennio_De_Giorgi). It says: “De Giorgi proved that solutions of uniformly elliptic second-order equations of divergence form, with only measurable coefficients, were Hölder continuous.”

**Paper or page:** [Elliptic equations with a singular drift from a weak Morrey space](https://arxiv.org/abs/2208.10909). It says: “Assume ±u ∈ DG(Ω). Then there exists μ ∈ (0,1) depending only on n, q, γ such that u ∈ C<sup>μ</sup><sub>loc</sub>(Ω)”

**Sources:** none listed.

### Distance-weighted Hölder norms give interior Schauder estimates on every domain

**Remember:** The weighted interior norm multiplies each k-th derivative at x by boundary distance dₓᵏ and the second-derivative Hölder quotient by the smaller distance to power 2 + α.

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35B45, 35J15. arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The weighted interior norm multiplies each k-th derivative of u at x by dₓᵏ, where dₓ is the distance from x to the boundary. The Hölder quotient of the second derivatives gets the smaller distance to the power 2 + α. So every term keeps its size when the domain is dilated.

**Problem.** Let L be uniformly elliptic, with its ellipticity constant and the weighted Hölder norms of its coefficients controlled by one constant Λ. Then a bounded solution in C²,ᵅ of Lu = f on any open set has weighted 2 + α norm at most C(sup\|u\| + weighted norm of f), with C = C(n, α, Λ).

**How the definition helps.** The weights scale like the derivatives, so an estimate on unit balls holds on balls of every radius (our own). Covering the domain by balls of radius a fixed fraction of dₓ gives the estimate everywhere (our own). Unweighted norms need a new constant for each compact subdomain (our own).

**Wikipedia:** [Schauder estimates](https://en.wikipedia.org/wiki/Schauder_estimates). It says: “For the interior estimates, the norms are weighted by the distance to the boundary dₓ = d(x, ∂Ω) raised to the same power as the derivative”

**Sources:**

- [J. Schauder, Über lineare elliptische Differentialgleichungen zweiter Ordnung, Mathematische Zeitschrift 38 (1934) 257–282](https://doi.org/10.1007/bf01170635)

### Hölder continuous forcing makes the Newtonian potential twice differentiable

**Remember:** A function f is α-Hölder continuous for 0 &lt; α ≤ 1 if \|f(x) − f(y)\| ≤ C\|x − y\|ᵅ everywhere, and its Newtonian potential convolves f with the Laplacian's fundamental solution.

*Rules out counterexamples.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J05, 31B10. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f is Hölder continuous with exponent α when one constant C gives \|f(x) − f(y)\| ≤ C\|x − y\|ᵅ for all x and y. Here 0 &lt; α ≤ 1. The Newtonian potential of f is the convolution of f with the fundamental solution of the Laplacian.

**Problem.** If f is bounded and Hölder continuous on a bounded domain, its Newtonian potential w is twice continuously differentiable inside the domain and solves Δw = f classically. Continuity of f alone does not give this.

**How the definition helps.** The kernel of the second derivatives has size \|x − y\|⁻ⁿ, and the Hölder factor \|x − y\|ᵅ makes it integrable (our own). In the plane, u = (x₁² − x₂²)√(−log\|x\|) has a continuous Laplacian near 0, but ∂₁²u is unbounded there (our own). The potential of that Laplacian differs from u by a harmonic function, so its second derivatives are unbounded too (our own).

**Wikipedia:** [Newtonian potential](https://en.wikipedia.org/wiki/Newtonian_potential). It says: “Then w will be a classical solution, that is twice differentiable, if f is bounded and locally Hölder continuous as shown by Otto Hölder.”

**Sources:**

- [H. Petrini, Les dérivées premières et secondes du potentiel, Acta Mathematica 31 (1908)](https://doi.org/10.1007/bf02415448)

### Closing the test space lets a harmonic function test itself

**Remember:** On a bounded open set, the zero-boundary Sobolev space H¹₀ is the completion of smooth compactly supported functions in the norm (∫u² + \|∇u\|²)<sup>½</sup>.

*True by definition.* MSC 35D30 (Weak solutions to PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a bounded open set, the zero-boundary Sobolev space H¹₀ is the completion of smooth compactly supported functions in the norm (∫u² + \|∇u\|²)<sup>½</sup>. So every u in it is a limit of test functions and can be used as its own test.

**Problem.** Suppose u belongs to this space and the integral of ∇u · ∇φ vanishes for each smooth compactly supported φ. Then u vanishes almost everywhere.

**How the definition helps.** Take tests φₙ with ∇φₙ → ∇u in L² and pass to the limit to get ∫\|∇u\|² = 0 (our own proof). Poincaré’s inequality then gives ‖u‖₂ = 0.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “trace-zero functions in W¹˒ᵖ(Ω) can be approximated by smooth functions with compact support.”

**Sources:** none listed.

### Coercivity without symmetry solves divergence-free convection–diffusion weakly

**Remember:** A bilinear form a on a Hilbert space V is coercive when a(u, u) ≥ c‖u‖² for some fixed c &gt; 0 and all u ∈ V.

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A bilinear form a on a Hilbert space V is coercive if a(u, u) ≥ c‖u‖² for a fixed c &gt; 0 and all u. The quantity a(u, u) sees only the symmetric part of a, so a skew-symmetric part does not affect coercivity.

**Problem.** Let Ω be bounded and b a bounded vector field with weak divergence zero. For each f in L²(Ω), the equation −Δu + b·∇u = f has exactly one weak solution in H₀¹(Ω).

**How the definition helps.** For u in H₀¹, ∫(b·∇u)u = ½∫b·∇(u²) = 0 since div b = 0 (our own). So a(u, u) = ∫\|∇u\|², which Poincaré's inequality makes coercive (our own). Lax–Milgram then gives the solution, although the form is not symmetric and so is not an inner product (our own).

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “This is a formulation of the Lax–Milgram theorem which relies on properties of the symmetric part of the bilinear form.”

**Sources:** none listed.

### Leray's weak solutions give global existence for the Navier–Stokes equations

**Remember:** A Leray solution of unforced Navier–Stokes on ℝ³ is a divergence-free weak solution attaining u(0) in L² with ‖u(t)‖₂² + 2ν∫ₛᵗ‖∇u‖₂² ≤ ‖u(s)‖₂² for s = 0 and a.e. s &gt; 0.

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35Q30, 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Leray solution of the unforced Navier–Stokes equations on ℝ³ with viscosity ν is a divergence-free field u that solves them against smooth divergence-free test fields. Its energy ‖u(t)‖₂² stays bounded, ∇u is square-integrable in space and time, and u attains its initial velocity strongly in L². It obeys the energy inequality ‖u(t)‖₂² + 2ν∫ₛᵗ‖∇u(τ)‖₂²dτ ≤ ‖u(s)‖₂² for s = 0, for almost every s &gt; 0, and for every t ≥ s (our own).

**Problem.** Every divergence-free initial velocity in L²(ℝ³) admits a global Leray weak solution of the unforced three-dimensional Navier–Stokes equations.

**How the definition helps.** Approximate solutions obey uniform energy bounds, and these bounds are all the definition asks for, so limits of approximations qualify (our own). Leray’s compactness argument passes to the limit in the nonlinear term.

**Wikipedia:** [Navier–Stokes existence and smoothness](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness). It says: “He also proved the existence of so-called weak solutions to the Navier–Stokes equations, which may not satisfy the equations pointwise but do satisfy them in mean value.”

**Sources:**

- [J. Leray, Sur le mouvement d'un liquide visqueux emplissant l'espace, Acta Mathematica 63 (1934) 193–248](https://doi.org/10.1007/BF02547354)

### Monotonicity gives every p-Laplace Dirichlet problem exactly one weak solution

**Remember:** A map T from a reflexive Banach space X to its dual X\* is monotone when ⟨T(u) − T(v), u − v⟩ ≥ 0 for all u, v ∈ X.

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35J92, 47H05. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map T from a reflexive Banach space X to its dual is monotone if ⟨T(u) − T(v), u − v⟩ ≥ 0 always. Minty's trick uses this to identify the weak limit of T(uₖ) when uₖ converges only weakly.

**Problem.** Let 1 &lt; p &lt; ∞ and Ω be bounded. For every f in the dual of W₀¹,ᵖ(Ω), the p-Laplace equation −div(\|∇u\|ᵖ⁻²∇u) = f has exactly one weak solution u in W₀¹,ᵖ(Ω).

**How the definition helps.** Since ξ ↦ \|ξ\|ᵖ⁻²ξ is the gradient of the convex function \|ξ\|ᵖ/p, the p-Laplacian is monotone from W₀¹,ᵖ to its dual (our own). It is also bounded and continuous, and Poincaré's inequality makes it coercive, so the Browder–Minty theorem gives a solution (our own). Strict monotonicity of ξ ↦ \|ξ\|ᵖ⁻²ξ gives uniqueness (our own).

**Wikipedia:** [Browder–Minty theorem](https://en.wikipedia.org/wiki/Browder%E2%80%93Minty_theorem). It says: “states that a bounded, continuous, coercive and monotone function T from a real, separable reflexive Banach space X into its continuous dual space X∗ is automatically surjective.”

**Sources:**

- [G. J. Minty, Monotone (nonlinear) operators in Hilbert space, Duke Mathematical Journal 29 (1962)](https://doi.org/10.1215/S0012-7094-62-02933-2)
- [F. E. Browder, Nonlinear elliptic boundary value problems, Bulletin of the American Mathematical Society 69 (1963) 862–875](https://doi.org/10.1090/S0002-9904-1963-11068-X)

### Testing on all of H¹ builds the Neumann condition into weak solutions

**Remember:** A weak Neumann solution of −Δu + u = f is u ∈ H¹(Ω) satisfying ∫∇u·∇v + ∫uv = ∫fv for every v ∈ H¹(Ω) with free boundary values.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35D30 (Weak solutions to PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A weak Neumann solution of −Δu + u = f is a u in H¹(Ω) that satisfies ∫∇u·∇v + ∫uv = ∫fv. This identity must hold for all v in H¹(Ω). The tests need not vanish on the boundary, so the identity also sees boundary terms.

**Problem.** On a bounded Lipschitz domain and for f in L²(Ω), exactly one weak Neumann solution exists. If it lies in H²(Ω), it solves −Δu + u = f with ∂u/∂ν = 0 on the boundary, though no boundary condition was imposed.

**How the definition helps.** The left side is the H¹ inner product of u and v, so the Riesz representation theorem gives exactly one solution (our own). For an H² solution, Green's formula turns the weak identity into ∫(−Δu + u − f)v plus the boundary integral of v ∂u/∂ν (our own). Tests with compact support give the equation, and then tests with arbitrary boundary values force ∂u/∂ν = 0 (our own).

**Wikipedia:** [Calculus of variations](https://en.wikipedia.org/wiki/Calculus_of_variations). It says: “This boundary condition is a consequence of the minimizing property of u: it is not imposed beforehand. Such conditions are called natural boundary conditions.”

**Sources:** none listed.

### The weak formulation lets Lax–Milgram solve Poisson's equation

**Remember:** A weak Dirichlet solution of −Δu = f on bounded Ω is u ∈ H¹₀(Ω) satisfying ∫Ω ∇u·∇v = ∫Ω fv for every v ∈ H¹₀(Ω).

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35J25, 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak Dirichlet solution of −Δu = f on a bounded domain Ω is a u in H¹₀(Ω), the H¹ closure of smooth compactly supported functions, with ∫Ω ∇u·∇v = ∫Ω fv for every v in H¹₀(Ω). The unknown and the tests lie in one Hilbert space, where the left side is a bounded bilinear form.

**Problem.** On a bounded domain Ω and for f in L²(Ω), the weak formulation has exactly one solution u in H¹₀(Ω). Its norm is at most a constant times the norm of f.

**How the definition helps.** Poincaré’s inequality makes ∫∇u·∇v coercive on H¹₀(Ω), so Lax–Milgram gives exactly one solution (our own). Cauchy–Schwarz and Poincaré bound v ↦ ∫fv by a constant times ‖f‖₂, which gives the estimate.

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation), [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “The appropriate space to satisfy these requirements is the Sobolev space H¹₀(Ω) of functions with weak derivatives in L²(Ω) and with zero boundary conditions”

**Sources:**

- [P. D. Lax and A. N. Milgram, Parabolic equations, in Contributions to the Theory of Partial Differential Equations, Annals of Mathematics Studies 33, Princeton University Press (1954), 167–190](https://doi.org/10.1515/9781400882182-010)

### Weak solutions and Weyl's lemma split existence from regularity

**Remember:** A weak solution of Lu = 0 is a locally integrable function u satisfying ∫u·L\*φ = 0 for every smooth compactly supported test function φ.

*Makes the theorem clean to state or prove.* MSC 35D30 (Weak solutions to PDEs), 35J05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of Lu = 0 is a locally integrable u with ∫u·L\*φ = 0 for every smooth compactly supported φ, where L\* is the formal adjoint obtained by integrating by parts. All derivatives sit on φ, so u needs none.

**Problem.** Weyl’s lemma: every weak solution of Laplace’s equation agrees almost everywhere with a smooth harmonic function.

**How the definition helps.** All derivatives sit on φ, so convolving u with a radial mollifier gives another weak solution, which is smooth and so harmonic (our own). A radial mollifier is a smooth radial bump of integral one, and by the mean value property it does not change a harmonic function (our own). So these convolutions all agree, and they converge to u locally in L¹, so u equals their common value almost everywhere (our own). The lemma can fail for other equations: the wave equation has weak solutions that are not smooth.

**Wikipedia:** [Weyl's lemma (Laplace equation)](https://en.wikipedia.org/wiki/Weyl%27s_lemma_%28Laplace_equation%29), [Weak solution](https://en.wikipedia.org/wiki/Weak_solution), [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “Weyl's lemma, named after Hermann Weyl, states that every weak solution of Laplace's equation is a smooth solution.”

**Sources:**

- [Weyl, H. (1940). The method of orthogonal projection in potential theory. Duke Mathematical Journal 7, 411–444.](https://doi.org/10.1215/S0012-7094-40-00725-6)

### Degenerate ellipticity makes every classical solution a viscosity solution

**Remember:** F(x, r, p, X) = 0 is degenerate elliptic if F(x, r, p, X) ≥ F(x, r, p, Y) whenever Y − X is positive semidefinite, giving F ≤ 0 on C² tests above subsolutions.

*Rules out counterexamples.* MSC 35D40 (Viscosity solutions to PDEs), 35J70. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An equation F(x, u, Du, D²u) = 0 is degenerate elliptic when F(x, r, p, X) ≥ F(x, r, p, Y) whenever Y − X is positive semidefinite. So −Δu = 0 qualifies, but Δu = 0 written as F = tr X does not. A viscosity subsolution u gives F ≤ 0 at the derivatives of every C² function φ touching it from above; a supersolution uses φ below and ≥ 0.

**Problem.** For a degenerate elliptic equation, every twice continuously differentiable classical solution is a viscosity solution. For an equation that is not degenerate elliptic this fails: u = x² solves u″ − 2 = 0 classically, but it is not a viscosity subsolution.

**How the definition helps.** A C² test φ that touches a C² solution u from above has the same gradient and a larger Hessian (our own). So degenerate ellipticity gives F at φ ≤ F at u = 0 (our own). Tests from below work the same way (our own). For F(X) = X − 2, the test 5x² touches x² from above at 0 and gives F = 8 &gt; 0, so the subsolution test fails (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “If a scalar equation is degenerate elliptic (defined below), one can define a type of weak solution called viscosity solution.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Moving-point limits preserve viscosity inequalities

**Remember:** The upper and lower half-relaxed limits of uε at x are limsup uε(y) and liminf uε(y) as ε → 0 and y → x together.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35B30. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For functions uε on Ω, the upper half-relaxed limit at x is limsup uε(y) as ε → 0 and y → x together, and the lower one uses liminf. A viscosity subsolution of an equation F = 0 satisfies F ≤ 0 at each smooth test function that touches it from above. A viscosity supersolution satisfies F ≥ 0 at each smooth test function that touches it from below.

**Problem.** Take locally uniformly bounded viscosity solutions on a common open domain, for continuous operators that are nonincreasing in the second-derivative matrix and converge locally uniformly. Then the upper half-relaxed limit is a viscosity subsolution of the limit equation, and the lower one is a supersolution.

**How the definition helps.** A strict local touch at x by a smooth test gives touches of uε at nearby points along a sequence that realizes the limit (our own proof). The viscosity inequalities at those points pass to the limit because the operators converge locally uniformly.

**Paper or page:** [On the homogenization of second order level set PDE in periodic media](https://arxiv.org/abs/2011.15062v3). It says: “are sub- and supersolution, respectively, of the following problems:”

**Sources:**

- [Michael G. Crandall, Hitoshi Ishii and Pierre-Louis Lions. User’s guide to viscosity solutions of second order partial differential equations. Bulletin of the American Mathematical Society, 1992.](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Semiconcavity rules out the extra almost-everywhere solutions of Hamilton–Jacobi equations

**Remember:** A function u(x, t) is semiconcave when u(x + z, t) − 2u(x, t) + u(x − z, t) ≤ C(1 + 1/t)\|z\|² for all x, z and t &gt; 0.

*Rules out counterexamples. Confidence: medium.* MSC 35D40 (Viscosity solutions to PDEs), 35F21, 35A02. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function u(x, t) is semiconcave if u(x + z, t) − 2u(x, t) + u(x − z, t) ≤ C(1 + 1/t)\|z\|² for all x, z and t &gt; 0. It may have corners that point up, like 1 − \|x\|, but none that point down, like \|x\|. A weak solution of uₜ + H(Du) = 0 with u = g at t = 0 is here a semiconcave Lipschitz u that solves the equation almost everywhere.

**Problem.** Let H be smooth and convex with H(p)/\|p\| → ∞, and let g be Lipschitz; then uₜ + H(Du) = 0 has at most one weak solution. If also H is uniformly convex or g semiconcave, it is the Hopf–Lax function, the minimum over y of g(y) + tL((x − y)/t), with L the Legendre transform of H.

**How the definition helps.** The difference of two weak solutions solves a linear transport equation with an averaged velocity field (our own). Semiconcavity bounds the divergence of that field from above, so the difference cannot grow from zero (our own). Without it, uniqueness fails: for H(p) = p² and g = 0, both u = 0 and u = min(0, \|x\| − t) are Lipschitz and solve the equation almost everywhere (our own). The second one has a corner pointing down at x = 0 for every t &gt; 0, and semiconcavity rejects it (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “The definition allows only for certain kind of singularities, so that existence, uniqueness, and stability under uniform limits, hold for a large class of equations.”

**Sources:**

- [L. C. Evans, Partial Differential Equations, 2nd edition, AMS Graduate Studies in Mathematics 19 (2010), Section 3.3.3](https://doi.org/10.1090/gsm/019)

### Semidifferentials make viscosity solutions satisfy the equation where differentiable

**Remember:** Super/subdifferentials D⁺u(x), D⁻u(x) are slopes p bounding u(y) − u(x) − p·(y − x) above or below by o(\|y − x\|), with H ≤ 0 on D⁺u and H ≥ 0 on D⁻u for viscosity solutions.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35F21. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The superdifferential D⁺u(x) is the set of slopes p with u(y) ≤ u(x) + p·(y − x) + o(\|y − x\|) near x, and the subdifferential D⁻u(x) reverses the inequality. A continuous u is a viscosity solution of H(x, u, Du) = 0 when, at every point x, H(x, u(x), p) ≤ 0 for every p in D⁺u(x). Also H(x, u(x), p) ≥ 0 for every p in D⁻u(x).

**Problem.** A viscosity solution of a first-order equation H(x, u, Du) = 0 satisfies the equation in the classical sense at every point where it is differentiable. So a Lipschitz viscosity solution satisfies it almost everywhere.

**How the definition helps.** Where u is differentiable, D⁺u(x) and D⁻u(x) both equal the single vector Du(x), so the two inequalities give equality (our own). Rademacher's theorem, that a Lipschitz function is differentiable almost everywhere, then gives the second claim (our own). With smooth test functions instead, one must first build a test with gradient Du(x); the work went into the Crandall–Evans–Lions theorem that the two definitions agree (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “Under the viscosity solution concept, u does not need to be everywhere differentiable. There may be points where either Du or D²u does not exist and yet u satisfies the equation in an appropriate generalized sense.”

**Sources:**

- [M. G. Crandall, L. C. Evans and P.-L. Lions, Some properties of viscosity solutions of Hamilton–Jacobi equations, Transactions of the American Mathematical Society 282 (1984) 487–502](https://doi.org/10.1090/S0002-9947-1984-0732102-X)

### Touching tests preserve maxima of subsolutions

**Remember:** An upper semicontinuous u is a viscosity subsolution when every C² function touching u from above at a point gives a nonpositive value in the equation there.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An upper semicontinuous u is a viscosity subsolution when every C² function that equals u at a point and lies above u nearby gives a nonpositive value in the equation at that point. Only these touching tests are differentiated, never u itself.

**Problem.** Consider a second-order equation whose left side cannot increase when a positive semidefinite matrix is added to the matrix of second derivatives. The maximum of two viscosity subsolutions of this equation is again a viscosity subsolution.

**How the definition helps.** A test touching max(u,v) from above at x also touches from above whichever branch equals the maximum at x, and that branch gives the inequality (our own). The maximum may have a corner, but testing from above never differentiates it.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “if for any point x₀ ∈ Ω and any C² function φ such that φ(x₀) = u(x₀) and φ ≥ u in a neighborhood of x₀”

**Sources:** none listed.

### Viscosity solutions make nonsmooth solutions unique

**Remember:** A continuous u is a viscosity solution of F(x, u, Du, D²u) = 0 when C² tests φ touching u from above give F(x, u(x), Dφ(x), D²φ(x)) ≤ 0 and from below give ≥ 0.

*Rules out counterexamples.* MSC 35D40 (Viscosity solutions to PDEs), 35F21, 35J60. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous u is a viscosity solution of F(x,u,Du,D²u) = 0 when smooth functions touching it stand in for its derivatives. Each C² function φ touching u from above at x must give F(x,u(x),Dφ(x),D²φ(x)) ≤ 0, and each one touching from below must give the reverse inequality.

**Problem.** For a large class of Hamilton–Jacobi and fully nonlinear second-order equations, viscosity solutions exist, are unique, and are stable under uniform limits. For example, \|u′\| = 1 on (−1, 1) with u(±1) = 0 has exactly one viscosity solution, 1 − \|x\|.

**How the definition helps.** For \|u′\| = 1, a valley such as \|x\| − 1 is touched from below by a constant, whose zero slope breaks the supersolution inequality, while the tent 1 − \|x\| passes both tests (our own). In general, comparison gives uniqueness, Perron’s method gives existence under suitable barriers, and the touching tests give stability (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution), [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “The definition allows only for certain kind of singularities, so that existence, uniqueness, and stability under uniform limits, hold for a large class of equations.”

**Sources:**

- [Crandall, M. G.; Lions, P.-L. (1983). Viscosity solutions of Hamilton–Jacobi equations. Transactions of the American Mathematical Society 277(1), 1–42.](https://doi.org/10.1090/S0002-9947-1983-0690039-8)
- [Evans, L. C. (1980). On solving certain nonlinear partial differential equations by accretive operator methods. Israel Journal of Mathematics 36(3), 225–247.](https://doi.org/10.1007/BF02762047)
- [Crandall, M. G.; Ishii, H.; Lions, P.-L. (1992). User's guide to viscosity solutions of second order partial differential equations. Bulletin of the American Mathematical Society 27(1), 1–67.](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### With distributions, every constant-coefficient operator has a fundamental solution

**Remember:** A fundamental solution of a constant-coefficient operator P(∂) on ℝⁿ is a distribution E solving P(∂)E = δ₀, where δ₀ sends test φ to φ(0).

*Makes the theorem clean to state or prove.* MSC 35E05 (Fundamental solutions to PDEs and systems of PDEs with constant coefficients), 46F10. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A fundamental solution of a constant-coefficient differential operator P(∂) on ℝⁿ is a distribution E with P(∂)E = δ₀. Here δ₀ is the point source, the distribution that sends each smooth compactly supported test function φ to φ(0).

**Problem.** The Malgrange–Ehrenpreis theorem says that every nonzero linear differential operator with constant coefficients has a fundamental solution. So P(∂)u = f has a solution for every compactly supported distribution f.

**How the definition helps.** Distributions give the point-source equation a meaning, and the Malgrange–Ehrenpreis theorem supplies E. For compactly supported f, convolution gives P(∂)(E ∗ f) = (P(∂)E) ∗ f = δ₀ ∗ f = f (our own).

**Wikipedia:** [Malgrange–Ehrenpreis theorem](https://en.wikipedia.org/wiki/Malgrange%E2%80%93Ehrenpreis_theorem), [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “It states that every non-zero linear differential operator with constant coefficients has a Green's function.”

**Sources:**

- [Ehrenpreis, L. (1954). Solution of some problems of division. Part I. Division by a polynomial of derivation. American Journal of Mathematics 76(4), 883–903.](https://doi.org/10.2307/2372662)
- [Malgrange, B. (1956). Existence et approximation des solutions des équations aux dérivées partielles et des équations de convolution. Annales de l'Institut Fourier 6, 271–355.](https://doi.org/10.5802/aif.65)
- [Lewy, H. (1957). An example of a smooth linear partial differential equation without solution. Annals of Mathematics 66(1), 155–158.](https://doi.org/10.2307/1970121)

### Transport along paths preserves every average

**Remember:** Transport by an invertible volume-preserving flow Φₜ carries u₀ along paths via uₜ(Φₜ(x)) = u₀(x) almost everywhere.

*True by definition.* MSC 35F05 (Linear first-order PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Transport by an invertible volume-preserving flow Φₜ carries each value of the initial scalar u₀ along its path: uₜ(Φₜ(x)) = u₀(x) for almost every starting point x.

**Problem.** On a periodic domain, the spatial integral of any measurable function of the transported scalar stays constant whenever its initial integral exists and is finite.

**How the definition helps.** Changing variables to the starting positions, which keeps volume, gives ∫G(uₜ) = ∫G(u₀) for every measurable G with finite initial integral (our own).

**Paper or page:** [Non-Uniqueness and Inadmissibility of the Vanishing Viscosity Limit of the Passive Scalar Transport Equation](https://arxiv.org/abs/2307.00809v4). It says: “In particular, f is a renormalised weak solution”

**Sources:**

- [Lucas Huysmans, Edriss S. Titi, Non-Uniqueness and Inadmissibility of the Vanishing Viscosity Limit of the Passive Scalar Transport Equation (2025).](https://arxiv.org/abs/2307.00809v4)

### Bracket generation makes sums of squares of vector fields hypoelliptic

**Remember:** Hörmander's condition means smooth fields and repeated Lie brackets span each tangent space; hypoelliptic operators force distributions u smooth whenever Du is.

*Rules out counterexamples.* MSC 35H10 (Hypoelliptic equations), 35S05. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Smooth vector fields X₁, …, Xₘ₊₁ satisfy Hörmander's condition when they and their repeated Lie brackets span the tangent space at every point. The brackets are \[Xᵢ, Xⱼ\], \[Xᵢ, \[Xⱼ, Xₖ\]\] and so on. An operator D is hypoelliptic when every distribution (generalized function) u with smooth Du is itself smooth.

**Problem.** If X₁, …, Xₘ₊₁ satisfy Hörmander's condition, then D = X₁² + … + Xₘ² + Xₘ₊₁ is hypoelliptic. This covers the Kolmogorov operator ∂ₓ² + x∂ᵧ − ∂ₜ and the Grushin operator ∂ₓ² + x²∂ᵧ², which are not elliptic.

**How the definition helps.** The brackets supply every missing direction, and Hörmander's estimate turns this into a gain of a fixed fraction of a derivative (our own). The condition removes degenerate cases such as D = ∂ₓ² on ℝ², where the only field is ∂ₓ and every bracket vanishes (our own). There, u(x, y) = δ(y), a point mass in y, solves Du = 0 but is not smooth (our own).

**Wikipedia:** [Hörmander's condition](https://en.wikipedia.org/wiki/H%C3%B6rmander%27s_condition). It says: “The great achievement of Hörmander's 1967 paper was to show that a smooth fundamental solution exists under a considerably weaker assumption: the parabolic version of the condition that now bears his name.”

**Paper or page:** [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture](https://arxiv.org/abs/2201.12060v2). It says: “Then D=∑ᵢ₌₁ᵐXᵢ²+Xₘ₊₁ is hypoelliptic, i.e., if u is a distribution on M such that Du is smooth, then u is smooth.”

**Sources:**

- [Hörmander, L. (1967). Hypoelliptic second order differential equations. Acta Mathematica 119, 147–171.](https://doi.org/10.1007/BF02392081)
- [A pseudodifferential calculus for maximally hypoelliptic operators and the Helffer-Nourrigat conjecture, arXiv:2201.12060v2](https://arxiv.org/abs/2201.12060v2)

### Complex zeros moving away from the reals characterize constant-coefficient hypoellipticity

**Remember:** Hörmander's condition says \|Im ζ\| → ∞ as ζ → ∞ on the complex zeros of a, and hypoellipticity makes a distribution u smooth on every open set where a(D)u is.

*Makes the theorem clean to state or prove.* MSC 35H10 (Hypoelliptic equations), 35E20. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let a(D) be a constant-coefficient differential operator of order m with polynomial symbol a(ξ). Hörmander's condition says that \|Im ζ\| → ∞ whenever ζ → ∞ within the complex zero set of a. The operator a(D) is hypoelliptic if, on every open set, each distribution u with smooth a(D)u is smooth.

**Problem.** Hörmander's theorem: a(D) is hypoelliptic if and only if Hörmander's condition holds. Then every solution of a(D)u = f with f in the local Sobolev space Hˢ lies in Hˢ⁺ᵟᵐ, for a fixed δ &gt; 0.

**How the definition helps.** The condition turns a regularity property of all distributions into an algebraic property of one polynomial (our own). The heat symbol iτ + η·η passes: on its zeros τ = iη·η, a bounded imaginary part forces a bounded zero (our own). The wave operator fails: −τ² + \|ξ\|² has real zeros τ = ±\|ξ\| going to infinity (our own).

**Wikipedia:** [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “is hypoelliptic but not elliptic. However, the operator for the wave equation (P(u)=uₜₜ − c²Δu) P=∂ₜ² − c²Δₓ (where c≠0) is not hypoelliptic.”

**Paper or page:** [Spectrum of differential operators with elliptic adjoint on a scale of localized Sobolev spaces](https://arxiv.org/abs/2102.13456v3). It says: “If \|ζ\| → ∞ for 𝒵(a), then \|Im ζ\| → ∞;”

**Sources:**

- [Hörmander, L. (1955). On the theory of general partial differential operators. Acta Mathematica 94, 161–248.](https://doi.org/10.1007/BF02392492)
- [Spectrum of differential operators with elliptic adjoint on a scale of localized Sobolev spaces, arXiv:2102.13456v3](https://arxiv.org/abs/2102.13456v3)

### Diophantine slopes make constant vector fields globally hypoelliptic on the torus

**Remember:** Real α is Diophantine if \|α − p/q\| &gt; C/qᵏ for some C &gt; 0, k and all rational p/q; globally hypoelliptic L on a compact manifold forces distributions u smooth when Lu is.

*Rules out counterexamples.* MSC 35H10 (Hypoelliptic equations), 11J82. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real number α is Diophantine when there are C &gt; 0 and k with \|α − p/q\| &gt; C/qᵏ for all rationals p/q. Liouville numbers are the irrationals that fail this. An operator on a compact manifold is globally hypoelliptic when every distribution u with smooth Lu is smooth.

**Problem.** On the torus 𝕋², L = ∂ₓ + α∂ᵧ with real α is globally hypoelliptic if and only if α is Diophantine. A Diophantine number is automatically irrational.

**How the definition helps.** L multiplies the Fourier coefficient at (m, n) by i(m + αn), so regularity holds exactly when its nonzero values decay at most polynomially (our own). For α = p/q, any periodic distribution of px − qy solves Lu = 0 and need not be smooth (our own). For a Liouville α, one builds u with slowly decaying coefficients on near-resonant (m, n), so Lu is smooth but u is not (our own).

**Paper or page:** [On differential operators and linear differential equations on torus](https://arxiv.org/abs/2407.01632v1). It says: “The operator L is hypoelliptic if and only if for every real root α of the polynomial P(x, 1) there exist constants C &gt; 0 and k such that \|α − p/q\| &gt; C/qᵏ”

**Sources:**

- [Greenfield, S. J.; Wallach, N. R. (1972). Global hypoellipticity and Liouville numbers. Proceedings of the American Mathematical Society 31, 112.](https://doi.org/10.1090/S0002-9939-1972-0296508-5)
- [On differential operators and linear differential equations on torus, arXiv:2407.01632v1](https://arxiv.org/abs/2407.01632v1)

### Hypoellipticity of a constant-coefficient operator is read off one fundamental solution

**Remember:** Linear operator P is hypoelliptic when u is smooth on every open set where Pu is; singular support is the complement of the largest open set where a distribution is smooth.

*Makes the theorem clean to state or prove.* MSC 35H10 (Hypoelliptic equations), 35A08. arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A linear differential operator P is hypoelliptic when, on every open set, u is smooth wherever Pu is smooth. The singular support of a distribution is the complement of the largest open set on which it is smooth.

**Problem.** A constant-coefficient operator P(D) is hypoelliptic exactly when it has a fundamental solution E, with P(D)E = δ, that is smooth away from the origin. So the heat operator is hypoelliptic, and the wave operator is not (our own).

**How the definition helps.** One fundamental solution controls every solution, because locally u = E ∗ Pu plus a smooth term, and convolution adds singular supports (our own). Conversely, if P is hypoelliptic, every fundamental solution is smooth off the origin, because δ is smooth there (our own). The heat kernel is smooth off the origin, but the wave fundamental solution is singular on the light cone (our own).

**Wikipedia:** [Hypoelliptic operator](https://en.wikipedia.org/wiki/Hypoelliptic_operator). It says: “the operator for the heat equation (P(u)=uₜ − kΔu) P = ∂ₜ − kΔₓ (where k&gt;0) is hypoelliptic but not elliptic.”

**Sources:**

- [L. Hörmander, On the theory of general partial differential operators, Acta Mathematica, 1955](https://doi.org/10.1007/bf02392492)

### Outgoing waves make Helmholtz solutions unique

**Remember:** A 3D Helmholtz solution u with k &gt; 0 satisfies the Sommerfeld radiation condition when r(∂u/∂r − iku) → 0 uniformly in direction as r → ∞.

*Rules out counterexamples.* MSC 35J05 (Laplace operator, Helmholtz equation (reduced wave equation), Poisson equation). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A solution u of the Helmholtz equation in three dimensions, with wave number k &gt; 0, satisfies the Sommerfeld radiation condition when r(∂u/∂r − iku) → 0 uniformly in direction as r → ∞. It admits outgoing waves like exp(ikr)/r and excludes standing waves like sin(kr)/r.

**Problem.** Outside a bounded smooth obstacle with connected exterior, two solutions of Δu + k²u = 0 that satisfy the Sommerfeld radiation condition and have the same boundary values agree.

**How the definition helps.** For the difference of two solutions, Green’s identity and the radiation condition make the integral of its squared magnitude over distant spheres tend to zero (our own proof). Rellich’s lemma then forces the difference to vanish. The radiation condition rules out standing waves with zero boundary values, such as sin(k(r − a))/r outside a ball of radius a (our own).

**Wikipedia:** [Sommerfeld radiation condition](https://en.wikipedia.org/wiki/Sommerfeld_radiation_condition). It says: “The Sommerfeld radiation condition is used to solve uniquely the Helmholtz equation.”

**Sources:** none listed.

### Below the mass-critical exponent the constrained Schrödinger energy is bounded below

**Remember:** On H¹(ℝᴺ), the mass sphere fixes ∫u² = m &gt; 0, and the mass-critical exponent is p = 2 + 4/N.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35Q55. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The mass sphere is the set of u in H¹(ℝᴺ) with ∫u² = m, for a fixed mass m &gt; 0. The mass-critical exponent is p = 2 + 4/N.

**Problem.** If 2 &lt; p &lt; 2 + 4/N, then I is bounded below and coercive on every mass sphere, and its infimum there is negative. If p &gt; 2 + 4/N, and p &lt; 2N/(N − 2) when N ≥ 3, then I is unbounded below on every mass sphere.

**How the definition helps.** On a mass sphere, the Gagliardo–Nirenberg inequality bounds ∫\|u\|ᵖ by a constant times ∫\|∇u\|² raised to the power N(p − 2)/4. Below the mass-critical exponent this power is less than 1, so the kinetic term wins (our own). The mass-preserving dilation multiplies ∫\|∇u\|² by exp(2s) and ∫\|u\|ᵖ by exp(N(p − 2)s/2) (our own). Letting s → −∞ gives negative energy below the exponent, and s → +∞ sends the energy to −∞ above it (our own).

**Wikipedia:** [Normalized solutions (nonlinear Schrödinger equation)](https://en.wikipedia.org/wiki/Normalized_solutions_%28nonlinear_Schr%C3%B6dinger_equation%29). It says: “From the Gagliardo-Nirenberg inequality, we can find that the nonlinearity satisfying L²-subcritical or critical or supercritical leads to a different geometry for functional.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 1, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 109–145](https://doi.org/10.1016/S0294-1449(16)30428-0)

### Radial symmetry restores the compact embedding lost to translations

**Remember:** In H¹(ℝᴺ) for N ≥ 2, square-integrable functions with square-integrable gradient are radial when they depend only on \|x\|.

*Rules out counterexamples.* MSC 35J20 (Variational methods for second-order elliptic equations), 46E35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function in H¹(ℝᴺ), N ≥ 2, is radial if it depends only on \|x\|. Here H¹(ℝᴺ) holds the square-integrable functions with square-integrable gradient.

**Problem.** Let N ≥ 2, and let 2 &lt; p &lt; 2N/(N − 2), or p &gt; 2 when N = 2. Then the embedding of the radial functions in H¹(ℝᴺ) into Lᵖ(ℝᴺ) is compact.

**How the definition helps.** Strauss's lemma gives radial functions the uniform decay \|u(x)\| ≤ C‖u‖ times \|x\| raised to the power (1 − N)/2 for \|x\| ≥ 1. This decay makes the Lᵖ mass outside a large ball uniformly small, since p &gt; 2, and Rellich's theorem handles the ball (our own). The excluded counterexample is a translated bump u(x − n·e), which is not radial (our own). It is bounded in H¹ and tends weakly to zero, but keeps its Lᵖ norm (our own).

**Paper or page:** [Problems involving the fractional g-Laplacian with Lack of Compactness](https://arxiv.org/abs/2205.05919). It says: “Then, the embedding W<sup>(s,G)</sup><sub>rad</sub>(ℝᴺ) ↪︎ L<sup>Ψ</sup>(ℝᴺ) is compact.”

**Sources:**

- [W. A. Strauss, Existence of solitary waves in higher dimensions, Comm. Math. Phys. 55 (1977) 149–162](https://doi.org/10.1007/BF01626517)

### Star-shaped domains admit no positive critical-exponent Dirichlet solutions

**Remember:** A bounded smooth domain Ω is star-shaped about the origin when every segment from the origin to a point of Ω stays inside Ω.

*Rules out counterexamples.* MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 35J61. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded smooth domain Ω is star-shaped about the origin if each segment from the origin to a point of Ω stays in Ω.

**Problem.** Let Ω ⊂ ℝᴺ, N ≥ 3, be bounded, smooth and star-shaped, and let p = 2N/(N − 2) be the critical Sobolev exponent. For λ ≤ 0, the problem −Δu = λu + uᵖ⁻¹ in Ω, u = 0 on the boundary, has no positive solution.

**How the definition helps.** Star-shapedness gives x·ν ≥ 0 on the boundary, where ν is the outward unit normal. Testing the equation with x·∇u gives Pohozaev's identity, which at the critical exponent reads λ∫u² = ½∫(∂u/∂ν)²(x·ν) over the boundary (our own). So λ &lt; 0 is impossible, and for λ = 0 the Hopf lemma, ∂u/∂ν &lt; 0 on the boundary, makes the right side positive (our own). On an annulus, which is not star-shaped, Kazdan and Warner found positive radial solutions (our own).

**Wikipedia:** [Pokhozhaev's identity](https://en.wikipedia.org/wiki/Pokhozhaev%27s_identity). It says: “Pokhozhaev's identity is an integral relation satisfied by stationary localized solutions to a nonlinear Schrödinger equation or nonlinear Klein–Gordon equation.”

**Paper or page:** [A Semilinear Elliptic Problem with Critical Exponent and Potential Terms](https://arxiv.org/abs/2404.18451). It says: “Suppose that Ω is star shaped and that λ ≤ 0, then Problem admits no non-trivial solutions.”

**Sources:**

- [H. Brezis and L. Nirenberg, Positive solutions of nonlinear elliptic equations involving critical Sobolev exponents, Comm. Pure Appl. Math. 36 (1983) 437–477](https://doi.org/10.1002/cpa.3160360405)
- [J. L. Kazdan and F. W. Warner, Remarks on some quasilinear elliptic equations, Comm. Pure Appl. Math. 28 (1975) 567–597](https://doi.org/10.1002/cpa.3160280502)

### Strict subadditivity rules out splitting in concentration–compactness

**Remember:** For the infimum I(m) of energy E over u ∈ H¹(ℝᴺ) with ∫u² = m, I is strictly subadditive when I(m) &lt; I(a) + I(m − a) for all 0 &lt; a &lt; m.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35A15, 35Q55. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let I(m) be the infimum of an energy E over u ∈ H¹(ℝᴺ) with ∫u² = m. The function I is strictly subadditive if I(m) &lt; I(a) + I(m − a) whenever 0 &lt; a &lt; m.

**Problem.** Let E(u) = ½∫\|∇u\|² − ∫F(u), where F(s)/s² → 0 as s → 0 and \|F(s)\| ≤ C(s² + \|s\|ʳ) with r &lt; 2 + 4/N. If I(m) &lt; 0 and I is strictly subadditive, then every minimizing sequence has a subsequence that converges in H¹ after translations, so a minimizer exists.

**How the definition helps.** Lions's lemma says that, after a subsequence, a sequence of probability measures on ℝᴺ vanishes, splits into two far-apart pieces, or stays tight after translations. Strict subadditivity rules out a split of uₙ²/m, since pieces of masses a and m − a cost at least I(a) + I(m − a) (our own). Vanishing makes ∫F(uₙ) tend to zero, so the energy would be at least 0 &gt; I(m) (our own). Only compactness is left, and the work moves to proving strict subadditivity, usually by scaling (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “Lions introduced the "concentration-compactness principle", which characterizes when minimizing sequences of functionals may fail to subsequentially converge.”

**Paper or page:** [Energy critical fourth-order Schrödinger equation system with power-type nonlinearities in the radial case](https://arxiv.org/abs/2509.04428). It says: “(Compactness) There exists a sequence (x<sub>m</sub>) ⊂ ℝᵈ such that for each ε &gt; 0 there is a radius R &gt; 0 with the property ν<sub>m</sub>(B(x<sub>m</sub>,R)) ≥ 1 − ε, for all m.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 1, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 109–145](https://doi.org/10.1016/S0294-1449(16)30428-0)

### The Ambrosetti–Rabinowitz condition makes Palais–Smale sequences bounded

**Remember:** With F(x,s) = ∫₀ˢ f(x,t)dt, Ambrosetti–Rabinowitz requires 0 &lt; θF ≤ sf for some θ &gt; 2 and large \|s\|, and a Palais–Smale sequence has J(uₙ) bounded with J′(uₙ) → 0.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 58E05, 35J61. arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let F(x,s) be the integral of f(x,t) over t from 0 to s. The nonlinearity f satisfies the Ambrosetti–Rabinowitz condition if 0 &lt; θF(x,s) ≤ s·f(x,s) for some θ &gt; 2 and all large \|s\|. A Palais–Smale sequence of a functional J is a sequence uₙ with J(uₙ) bounded and J′(uₙ) → 0.

**Problem.** Let Ω ⊂ ℝᴺ, N ≥ 3, be bounded, and let f satisfy \|f(x,s)\| ≤ C(1 + \|s\|ʳ) with r &lt; (N + 2)/(N − 2). If f also satisfies the Ambrosetti–Rabinowitz condition, every Palais–Smale sequence of J(u) = ½∫\|∇u\|² − ∫F(x,u) on H₀¹(Ω) is bounded and has a convergent subsequence.

**How the definition helps.** For a Palais–Smale sequence, the Ambrosetti–Rabinowitz condition gives C + o(‖uₙ‖) ≥ J(uₙ) − J′(uₙ)uₙ/θ ≥ (½ − 1/θ)‖uₙ‖² − C (our own). So ‖uₙ‖ is bounded, and Rellich's compact embedding then gives strong convergence (our own). If also f(x,s)/s → 0 as s → 0, the mountain pass theorem gives a nonzero solution (our own).

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “The mountain pass theorem is an existence theorem from the calculus of variations, originally due to Antonio Ambrosetti and Paul Rabinowitz.”

**Paper or page:** [Nonlocal problem with critical exponential nonlinearity of convolution type: A non-resonant case](https://arxiv.org/abs/2408.00654). It says: “Assume (H1), (AR) holds and if {uₙ} ⊂ H¹<sub>0</sub>,rad(Ω) be a Palais-Smale sequence of J, then {uₙ} is a bounded sequence in H¹<sub>0</sub>,rad(Ω).”

**Sources:**

- [A. Ambrosetti and P. H. Rabinowitz, Dual variational methods in critical point theory and applications, J. Funct. Anal. 14 (1973) 349–381](https://doi.org/10.1016/0022-1236(73)90051-7)

### Vanishing local mass forces bounded H¹ sequences to vanish in Lᵖ

**Remember:** A sequence uₙ in H¹(ℝᴺ) vanishes when the supremum over all centres y of ∫\|uₙ\|² on the unit ball around y tends to zero.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 46E35, 35A15. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence uₙ in H¹(ℝᴺ) vanishes if the largest L² mass that it puts in any unit ball tends to zero. The largest mass is the supremum, over all centres y, of the integral of \|uₙ\|² over the unit ball about y. This notion measures loss of compactness when all translations are allowed.

**Problem.** Let uₙ be bounded in H¹(ℝᴺ) and vanish. Then uₙ → 0 in Lᵖ(ℝᴺ) for 2 &lt; p &lt; 2N/(N − 2), and for every p &gt; 2 when N is 1 or 2.

**How the definition helps.** Vanishing makes the L² mass of uₙ uniformly small on all unit cubes (our own). For p = 2 + 4/N, a Gagliardo–Nirenberg inequality on each cube bounds ∫\|uₙ\|ᵖ there by a small factor times the local H¹ norm squared (our own). Summing over the cubes gives ∫\|uₙ\|ᵖ → 0, and interpolation gives the other exponents (our own).

**Paper or page:** [Ground state solutions for the nonlinear fractional Schrodinger-Poisson system](https://arxiv.org/abs/1605.06732). It says: “Assume that {uₙ} is bounded in H<sup>α</sup>(ℝᴺ) and it satisfies lim\_(n→+∞) sup\_(y∈ℝᴺ) ∫<sub>B</sub><sub>R</sub>(y) \|uₙ(x)\|² dx = 0 where R &gt; 0. Then uₙ → 0 in L<sup>r</sup>(ℝᴺ) for every 2 &lt; r &lt; 2\*<sub>s</sub>.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The locally compact case, part 2, Ann. Inst. H. Poincaré Anal. Non Linéaire 1 (1984) 223–283](https://doi.org/10.1016/S0294-1449(16)30422-X)

### Γ-convergence turns the diffuse Allen–Cahn energy into perimeter

**Remember:** Energies Fε Γ-converge to F when F(u) ≤ liminf Fε(uε) for all uε → u and every u is the limit of some uε with Fε(uε) → F(u).

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 49J45, 49Q20. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Energies Fε Γ-converge to F if F(u) ≤ liminf Fε(uε) whenever uε → u, and every u is the limit of some uε with Fε(uε) → F(u). Together these two inequalities make cluster points of minimizers of Fε minimize F.

**Problem.** Let W ≥ 0 be continuous and vanish only at ±1, let c = ∫√(2W) over \[−1, 1\], and let Fε(u) = ∫(½ε\|∇u\|² + W(u)/ε). Then Fε Γ-converges in L¹ to c times the perimeter of the set where u = 1, for u with values ±1, and to +∞ for every other u.

**How the definition helps.** The lower bound follows from ½ε\|∇u\|² + W(u)/ε ≥ \|∇(Φ∘u)\| with Φ′ = √(2W), and lower semicontinuity of total variation (our own). The upper bound places the optimal one-dimensional profile across the boundary of E (our own). With a compactness bound in the space of functions of bounded variation, minimizers at fixed volume converge to sets of least perimeter (our own).

**Paper or page:** [Some perspectives on (non)local phase transitions and minimal surfaces](https://arxiv.org/abs/2207.04783). It says: “The functional F\_ε(u) := ∫\_Ω (ε\|∇u(x)\|²/2 + W(u(x))/ε) dx Γ-converges as ε ↘ 0 to F(u) := c Per(E,Ω) if u = χ<sub>E</sub> − χ\_(ℝⁿ∖E) for some set E of finite perimeter,”

**Sources:**

- [L. Modica, The gradient theory of phase transitions and the minimal interface criterion, Arch. Ration. Mech. Anal. 98 (1987) 123–142](https://doi.org/10.1007/BF00251230)

### Convex domains give H² Dirichlet solutions, which reentrant corners destroy

**Remember:** A convex domain contains the segment between any two of its points, so every principal curvature at any smooth boundary point is nonnegative.

*Rules out counterexamples.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 35B65, 35J05. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain is convex if it contains the segment between any two of its points. At each smooth boundary point of a convex domain, every principal curvature of the boundary is nonnegative.

**Problem.** On a bounded convex domain, the weak solution u in H¹₀ of −Δu = f with f in L² lies in H² and satisfies ‖D²u‖ ≤ ‖f‖ in L². On a polygon with an angle above π, such as an L-shape, this fails.

**How the definition helps.** For smooth u vanishing on the boundary of a smooth domain, ∫\|D²u\|² equals ∫(Δu)² minus a boundary integral of the curvature sum times (∂u/∂ν)². Convexity makes the subtracted term nonnegative, so ‖D²u‖ ≤ ‖Δu‖, and smooth convex approximation passes this to the limit (our own). At a corner of angle ω &gt; π, a cutoff times r to the power π/ω times sin(πθ/ω) vanishes on the edges (our own). Its Laplacian is smooth, but its second derivatives behave like r to the power π/ω − 2, which is not square integrable (our own).

**Wikipedia:** [Elliptic boundary value problem](https://en.wikipedia.org/wiki/Elliptic_boundary_value_problem). It says: “The boundary of Ω is C², or Ω is convex. It may be tempting to infer that if ∂Ω is piecewise C² then u is indeed in H², but that is unfortunately false.”

**Sources:**

- [J. Kadlec, On the regularity of the solution of the Poisson problem on a domain with boundary locally similar to the boundary of a convex open set, Czechoslovak Mathematical Journal 14 (1964)](https://doi.org/10.21136/cmj.1964.100628)

### Defining boundary data as traces makes the Dirichlet problem solvable exactly

**Remember:** On a bounded Lipschitz domain Ω, H½(∂Ω) consists of traces of H¹(Ω) functions, normed by the smallest H¹(Ω) norm among functions with that trace.

*True by definition.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 46E35, 35D30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a bounded Lipschitz domain Ω, define H½(∂Ω) as the set of traces (boundary values) of functions in H¹(Ω). Its norm is the smallest H¹ norm of a function with that trace. So each g in it is the trace of some Eg in H¹(Ω).

**Problem.** For g in H½(∂Ω) and f in the dual of H¹₀, the problem −Δu = f, u = g on ∂Ω has exactly one weak solution in H¹(Ω). No other boundary data have a solution in H¹(Ω).

**How the definition helps.** By definition, g is the trace of some Eg in H¹(Ω), so u = Eg + u₀ leaves a zero-boundary Poisson problem that Lax–Milgram solves uniquely (our own). Data outside H½(∂Ω) are not the trace of any H¹ function, so they have no H¹ solution at all. The hard work moves to Gagliardo's theorem, which identifies this trace space with an explicit space defined by a double integral over ∂Ω (our own).

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “The characterization of the range of T implies that for T u = g to hold the regularity g ∈ H½(∂Ω) is necessary. This regularity is also sufficient for the existence of a weak solution”

**Sources:** none listed.

### Gårding's inequality gives the Fredholm alternative for nonsymmetric Dirichlet problems

**Remember:** On H¹₀, bilinear form B satisfies Gårding's inequality when B\[u, u\] ≥ β‖∇u‖² − γ‖u‖² with β &gt; 0, so shifting by γ(u, v) makes it coercive.

*Makes the theorem clean to state or prove.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 47A53, 35D30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bilinear form B on H¹₀ (functions with square-integrable gradient and zero boundary values) satisfies Gårding's inequality if B\[u, u\] ≥ β‖∇u‖² − γ‖u‖² with β &gt; 0. Then the shifted form B\[u, v\] + γ(u, v), with (u, v) the L² inner product, is coercive even when B is not.

**Problem.** Let L be a uniformly elliptic divergence-form operator with bounded coefficients on a bounded domain. Either Lu = f with zero boundary values has exactly one weak solution for each square-integrable f, or Lu = 0 has a nonzero one.

**How the definition helps.** The energy form of L satisfies Gårding's inequality, so the shifted form is coercive and Lax–Milgram inverts L + γ (our own). Rellich's theorem makes the inverse K compact on L², and the Fredholm alternative for compact operators applies to (I − γK)u = Kf (our own). In the second case it also makes the solutions of Lu = 0 a finite-dimensional space, and Lu = f solvable exactly when f is orthogonal to the adjoint's solutions. Coercivity is needed only after the shift, so drift terms of any size are allowed (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative), [Gårding's inequality](https://en.wikipedia.org/wiki/G%C3%A5rding%27s_inequality). It says: “for μ₀ ≫ 0 the operator L + μ₀ is positive, and then employing elliptic estimates, one can prove that L + μ₀ : dom(L) → X is a bijection, and its inverse is a compact, everywhere-defined operator K”

**Sources:**

- [L. Gårding, Dirichlet's problem for linear elliptic partial differential equations, Mathematica Scandinavica 1 (1953) 55–72](https://doi.org/10.7146/math.scand.a-10364)

### Oblique boundary directions let Hopf's lemma prove uniqueness for derivative conditions

**Remember:** A boundary vector field β is oblique when β · ν &gt; 0 everywhere for the outward unit normal ν.

*Makes the theorem clean to state or prove.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A boundary vector field β is oblique if β · ν &gt; 0 everywhere, where ν is the outward unit normal.

**Problem.** Let Ω be bounded with C² boundary, let Lu = 0 with L uniformly elliptic and zero-order coefficient c ≤ 0, and let β be oblique. If u is C¹ up to the boundary with β · ∇u + γu = 0 there and γ &gt; 0, then u = 0.

**How the definition helps.** Obliqueness turns the positive normal slope that Hopf's lemma gives at a boundary maximum into β · ∇u &gt; 0 (our own). A nonconstant u with a positive maximum would then have β · ∇u + γu &gt; 0 at a boundary point (our own). A positive constant also fails, since then β · ∇u + γu = γu &gt; 0 (our own). The same argument for −u excludes a negative minimum, so u = 0 (our own).

**Wikipedia:** [Hopf lemma](https://en.wikipedia.org/wiki/Hopf_lemma). It says: “If (i) Ω is C² at x₀, and (ii) c ≤ 0, then either u is a constant, or ∂u/∂ν(x₀) &gt; 0, where ν is the outward pointing unit normal, as above.”

**Sources:**

- [E. Hopf, A remark on linear elliptic differential equations of second order, Proceedings of the American Mathematical Society 3 (1952) 791–793](https://doi.org/10.1090/s0002-9939-1952-0050126-x)

### The interior ball condition makes Hopf's boundary lemma hold without exceptions

**Remember:** A domain satisfies the interior ball condition at a boundary point x₀ when some open ball inside the domain has x₀ on its boundary sphere.

*Rules out counterexamples.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain satisfies the interior ball condition at a boundary point x₀ if some open ball inside the domain has x₀ on its boundary sphere.

**Problem.** Let Lu ≥ 0 on a connected domain, where L is uniformly elliptic with bounded coefficients and zero-order coefficient c ≤ 0, and u is continuous up to the boundary. If u has a nonnegative maximum at a boundary point x₀ with an interior ball, then u is constant or ∂u/∂ν(x₀) &gt; 0 whenever this derivative exists.

**How the definition helps.** The interior ball carries an explicit barrier, a subsolution that vanishes on the sphere and rises strictly inward. Comparison with the barrier on an annulus makes u fall off at least linearly inward from x₀ (our own). In the quarter plane x, y &gt; 0, the harmonic function −xy is negative inside and zero on the edges, with zero gradient at the corner (our own). No ball inside the quarter plane touches the corner, so the condition excludes this case (our own).

**Wikipedia:** [Hopf lemma](https://en.wikipedia.org/wiki/Hopf_lemma). It says: “The regularity assumption on Ω can be replaced with an interior ball condition: the lemma holds provided that there exists an open ball B ⊂ Ω with x₀ ∈ ∂B.”

**Sources:**

- [E. Hopf, A remark on linear elliptic differential equations of second order, Proceedings of the American Mathematical Society 3 (1952) 791–793](https://doi.org/10.1090/s0002-9939-1952-0050126-x)

### Allowing merely measurable coefficients brings Hilbert's nineteenth problem within De Giorgi's theorem

**Remember:** The equation div(A∇u) = 0 has bounded measurable coefficients when measurable A(x) satisfies λ\|ξ\|² ≤ A(x)ξ·ξ ≤ Λ\|ξ\|² for all ξ with constants 0 &lt; λ ≤ Λ.

*Makes the theorem clean to state or prove.* MSC 35J60 (Nonlinear elliptic equations), 49N60, 35B65. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The equation div(A∇u) = 0 has bounded measurable coefficients when A(x) is only measurable and λ\|ξ\|² ≤ A(x)ξ·ξ ≤ Λ\|ξ\|² for all ξ, with constants 0 &lt; λ ≤ Λ. No continuity of A is assumed.

**Problem.** Let L be smooth with D²L between two positive multiples of the identity. Then every H¹ minimizer of ∫L(∇w) has Hölder continuous first derivatives, so it is smooth, and real analytic when L is analytic.

**How the definition helps.** Each derivative ∂w/∂xₖ of a minimizer solves div(A∇u) = 0 with A = D²L(∇w). Only square integrability of ∇w is known, so A is only measurable, and only a theorem for measurable coefficients can apply (our own). Difference quotients show that w lies in H² locally, so differentiating the Euler–Lagrange equation div(∇L(∇w)) = 0 is legitimate (our own). De Giorgi's theorem then makes ∇w Hölder continuous, and Schauder estimates raise this to smoothness (our own).

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “This means that u=wₓₖ satisfies the linear equation Dᵢ(aⁱʲ(x)Dⱼu)=0 with aⁱʲ = Lₚᵢₚⱼ(Dw)”

**Paper or page:** [Introduction to quantitative De Giorgi methods](https://arxiv.org/abs/2510.11481). It says: “The following two steps reduce Hilbert's 19th problem to the regularity theory of elliptic PDEs with rough coefficients”

**Sources:**

- [John Nash, Continuity of solutions of parabolic and elliptic equations, American Journal of Mathematics 80 (1958), 931–954](https://doi.org/10.2307/2372841)

### Weak flux needs only traces

**Remember:** When F and div F are square-integrable, the outward flux against trace g is ∫(F·∇v + v div F) for any extension v with trace g and square-integrable value and weak gradient.

*True by definition. Confidence: medium.* MSC 35J67 (Boundary values of solutions to elliptic equations and elliptic systems), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let F be a square-integrable vector field with square-integrable weak divergence. Its outward flux against a boundary trace g is ∫(F·∇v + v div F), where v is any extension of g. An extension of g is a function with trace g whose value and weak first derivatives are square-integrable.

**Problem.** On a bounded domain with locally Lipschitz boundary graphs, suppose the vector field F and its weak divergence are square-integrable. The outward flux is a continuous functional on boundary traces and does not depend on the chosen extension v.

**How the definition helps.** By the definition of weak divergence, the integral vanishes when v is smooth with compact support inside. Two extensions differ by a zero-trace function, which is a limit of such functions, so the integral is the same for both (our own). Cauchy–Schwarz passes this to the limit and bounds the functional by the smallest extension norm.

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “is essentially the higher dimensional equivalent of integration by parts”

**Sources:** none listed.

### An obstacle minimizer is harmonic off contact

**Remember:** An obstacle problem solution minimizes ∫ \|∇v\|² over Ω among functions v ∈ g + H¹₀(Ω) with v ≥ ψ almost everywhere.

*True by definition.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators). arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A solution of the obstacle problem minimizes ∫Ω \|∇v\|² over all v with the given boundary values (v ∈ g + H¹₀(Ω)) that stay above the obstacle ψ almost everywhere. Where the solution lies strictly above ψ, small pushes both up and down keep it admissible.

**Problem.** Where a continuous minimizer lies strictly above a continuous obstacle, it is harmonic, meaning that its Laplacian vanishes.

**How the definition helps.** On a compact set where u − ψ has a positive lower bound, u ± εφ stays admissible for small ε, so the derivative of the energy vanishes and ∫∇u·∇φ = 0 (our own). Weyl’s lemma then makes u classically harmonic there.

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “A variational argument shows that, away from the contact set, the solution to the obstacle problem is harmonic.”

**Sources:** none listed.

### Fichera's variational inequality gives the Signorini contact problem a unique solution

**Remember:** Fichera's variational inequality defines a Signorini weak solution as a displacement not entering the surface whose energy has nonnegative derivative toward every admissible one.

*Makes the theorem clean to state or prove.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 74M15. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Signorini problem an elastic body rests on a rigid frictionless surface, and a displacement is admissible if it does not enter the surface. At each boundary point the body presses on the surface or lifts off with no normal stress, and nobody knows in advance which. Fichera's variational inequality defines a weak solution as an admissible displacement at which the energy has a nonnegative derivative toward every admissible displacement.

**Problem.** When the elastic energy is coercive on the admissible displacements, the Signorini problem has exactly one weak solution.

**How the definition helps.** The admissible displacements form a closed convex set, and the variational inequality holds exactly at a minimizer of the convex energy on it (our own). A strictly convex coercive energy has exactly one minimizer there (our own). The two-case boundary condition is built into the inequality, so nobody needs to know the contact region in advance (our own). The work moved into Korn's inequality, which gives this coercivity when part of the body is held fixed (our own).

**Wikipedia:** [Signorini problem](https://en.wikipedia.org/wiki/Signorini_problem). It says: “Finally, on the first days of January 1963, Fichera was able to give a complete proof of the existence of a unique solution for the problem with ambiguous boundary condition”

**Sources:** none listed.

### Obstacle solutions are energy projections, so they depend Lipschitz-continuously on the force

**Remember:** With inner product ∫∇v·∇z on H¹₀(Ω), the obstacle problem with force f minimizes ½∫\|∇v\|² − ⟨f, v⟩ over the closed convex set of v ≥ ψ.

*True by definition.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 49J40. arXiv math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Give H¹₀(Ω), the functions with square-integrable gradient and zero boundary values, the inner product ∫∇v·∇z of v and z. The obstacle problem with force f minimizes ½∫\|∇v\|² − ⟨f, v⟩ over the closed convex set K of such v with v ≥ ψ.

**Problem.** Take forces f₁ and f₂ in H⁻¹(Ω), the dual of H¹₀(Ω) with the dual norm, and assume K is nonempty. Then the obstacle solutions satisfy ‖∇(u₁ − u₂)‖ ≤ ‖f₁ − f₂‖, with the L² norm on the left.

**How the definition helps.** Nearest-point projections onto closed convex sets never increase distances, so u₁ and u₂ are no farther apart than w₁ and w₂ (our own). The map from f to w is the Riesz isometry from H⁻¹ onto H¹₀, so w₁ and w₂ are exactly ‖f₁ − f₂‖ apart (our own). The usual proof instead tests the two variational inequalities against each other (our own). Here the work moved into the projection theorem for closed convex sets (our own).

**Wikipedia:** [Free boundary problem](https://en.wikipedia.org/wiki/Free_boundary_problem). It says: “Where the Poisson problem corresponds to minimization of a quadratic functional over a linear subspace of functions, the free boundary problem corresponds to minimization over a convex set.”

**Paper or page:** [A modified proximal contraction principle with applications to variational inequality problems](https://arxiv.org/abs/2405.02635v1). It says: “Then u ∈ K satisfies the inequality ⟨u − z, y − u⟩ ≥ 0, for all y ∈ K if and only if u = P<sub>K</sub>(z).”

**Sources:**

- [J.-L. Lions and G. Stampacchia, Variational inequalities, Comm. Pure Appl. Math. 20 (1967) 493–519](https://doi.org/10.1002/cpa.3160200302)

### Sorting competitors orders obstacle solutions

**Remember:** The obstacle problem minimizes ∫\|∇v\|² among competitors having the given boundary values, staying above ψ, and having square-integrable value and weak first derivatives.

*True by definition. Confidence: medium.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 35B51. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The obstacle problem asks for the competitor that minimizes ∫\|∇v\|². A competitor is a function with the given boundary values that lies above the given obstacle ψ, with square-integrable value and weak first derivatives.

**Problem.** On a bounded domain with locally Lipschitz boundary graphs, take two ordered obstacles whose problems both admit a competitor with the same boundary values. Then the two minimizers are ordered in the same way almost everywhere.

**How the definition helps.** If u₁ lies above ψ₁ and u₂ lies above ψ₂ ≥ ψ₁, then min(u₁,u₂) lies above ψ₁ and max(u₁,u₂) lies above ψ₂. The minimum and the maximum have the same total energy as u₁ and u₂, so each is a minimizer of its own problem (our own). Strict convexity with fixed boundary data makes minimizers unique, so min(u₁,u₂) = u₁, which is the ordering.

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “A solution to the obstacle problem is a function u ∈ K which minimizes the energy integral”

**Sources:** none listed.

### The least superharmonic majorant makes obstacle solutions 1-Lipschitz in the obstacle

**Remember:** The obstacle solution is the smallest weakly superharmonic function, meaning −Δv ≥ 0, lying above obstacle ψ and at least g on the boundary.

*True by definition.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 35B51. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The obstacle problem solution is the smallest superharmonic function that lies above the obstacle ψ and is at least g on the boundary. Superharmonic means −Δv ≥ 0 in the weak sense. Adding a constant keeps a function superharmonic.

**Problem.** On a Lipschitz domain, take continuous obstacles ψ₁ and ψ₂ below the same boundary values g, with solutions continuous up to the boundary. Then the largest value of \|u₁ − u₂\| is at most the largest value of \|ψ₁ − ψ₂\|.

**How the definition helps.** Let c be the largest value of \|ψ₁ − ψ₂\|; then u₂ + c is superharmonic, above ψ₁, and at least g on the boundary (our own). So minimality gives u₁ ≤ u₂ + c, and exchanging the roles gives u₂ ≤ u₁ + c (our own). The work moved into the theorem that the energy minimizer is this least superharmonic majorant, which uses the maximum principle.

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “an application of the maximum principle then shows that the solution to the obstacle problem is the least superharmonic function in the set of admissible functions.”

**Paper or page:** [Quantitative homogenization for the obstacle problem and its free boundary](https://arxiv.org/abs/2112.10879v1). It says: “Then ‖u − ũ‖<sub>L∞</sub>(U) ≤ ‖φ − φ̃‖<sub>L∞</sub>(U).”

**Sources:**

- [L. A. Caffarelli, The obstacle problem revisited, J. Fourier Anal. Appl. 4 (1998) 383–402](https://doi.org/10.1007/BF02498216)

### Upward pushes stay admissible, so obstacle solutions are superharmonic everywhere

**Remember:** An obstacle solution minimizes ∫\|∇v\|² among functions with the given boundary data staying above ψ, so adding εφ with φ ≥ 0 and zero boundary values stays admissible.

*True by definition.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 31B05. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A solution of the obstacle problem minimizes ∫\|∇v\|² among functions with the given boundary values that stay above the obstacle ψ. Adding εφ, with φ ≥ 0 and zero boundary values, keeps a competitor above ψ. So every upward push is an admissible variation.

**Problem.** The obstacle solution u is superharmonic in the whole domain. That is, ∫∇u·∇φ ≥ 0 for every nonnegative smooth φ with compact support, so −Δu is a nonnegative measure.

**How the definition helps.** For φ ≥ 0, the variational definition allows u + εφ for every ε &gt; 0 (our own). So the energy has nonnegative right derivative 2∫∇u·∇φ, the weak form of −Δu ≥ 0, with no knowledge of the contact set (our own). The classical system, harmonic off the contact set and equal to ψ on it, needs the C¹ fit for this (our own).

**Wikipedia:** [Obstacle problem](https://en.wikipedia.org/wiki/Obstacle_problem). It says: “A similar argument which restricts itself to variations that are positive shows that the solution is superharmonic on the contact set. Together, the two arguments imply that the solution is a superharmonic function.”

**Sources:**

- [L. A. Caffarelli, The obstacle problem revisited, J. Fourier Anal. Appl. 4 (1998) 383–402](https://doi.org/10.1007/BF02498216)

### Writing a variational inequality as a projection fixed point proves Stampacchia's theorem

**Remember:** On nonempty closed convex K in a real Hilbert space, u ∈ K solves the variational inequality a(u, v − u) ≥ ⟨f, v − u⟩ for all v ∈ K, equivalently u = P(u − ρ(Au − f)) for ρ &gt; 0.

*True by definition.* MSC 35J86 (Unilateral problems for linear elliptic equations and variational inequalities with linear elliptic operators), 49J40. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a nonempty closed convex set in a real Hilbert space, and let a be a bounded bilinear form with operator A. A point u of K solves the variational inequality when a(u, v − u) ≥ ⟨f, v − u⟩ for every v in K. It is equivalent that u = P(u − ρ(Au − f)) for any ρ &gt; 0, with P the nearest-point projection onto K.

**Problem.** If a is coercive, meaning a(v, v) ≥ α‖v‖² for some α &gt; 0, the variational inequality has exactly one solution in K. The form a need not be symmetric.

**How the definition helps.** The fixed-point form turns existence and uniqueness into the Banach fixed point theorem (our own). The projection does not increase distances, and for small ρ &gt; 0 the step v ↦ v − ρ(Av − f) shrinks them (our own). For symmetric a one can minimize the energy instead; the fixed-point form also covers nonsymmetric a, and the work moved into the projection theorem (our own).

**Paper or page:** [A modified proximal contraction principle with applications to variational inequality problems](https://arxiv.org/abs/2405.02635v1). It says: “Then u ∈ K solves the inequality ⟨Su, v − u⟩ ≥ 0, for all v ∈ K if and only if u = P<sub>K</sub>(u − λSu), where λ &gt; 0.”

**Sources:**

- [J.-L. Lions and G. Stampacchia, Variational inequalities, Comm. Pure Appl. Math. 20 (1967) 493–519](https://doi.org/10.1002/cpa.3160200302)

### Weak solutions let the p-torsion problem have its explicit solution

**Remember:** A weak solution of −div(\|∇u\|ᵖ⁻²∇u) = f with Sobolev zero boundary values has p-integrable gradient and satisfies ∫\|∇u\|ᵖ⁻²∇u·∇φ = ∫fφ for every test function φ.

*Makes the theorem clean to state or prove.* MSC 35J92 (Quasilinear elliptic equations with p-Laplacian), 35D30, 35J70. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of −div(\|∇u\|ᵖ⁻²∇u) = f with zero boundary values has p-integrable gradient and zero boundary values in the Sobolev sense. It must satisfy ∫\|∇u\|ᵖ⁻²∇u·∇φ = ∫fφ for all test functions φ. Only the flux \|∇u\|ᵖ⁻²∇u enters, so u needs no second derivatives.

**Problem.** On the unit ball in ℝⁿ with f = 1, the unique weak solution is C(1 − \|x\|<sup>q</sup>), with q = p/(p − 1) and a suitable constant C. For p &gt; 2 this function is not twice differentiable at the origin, so the problem has no classical solution.

**How the definition helps.** With the right C, the flux of this u is the smooth field −x/n, whose divergence is −1, so u passes the weak test (our own). Uniqueness holds because weak solutions minimize the strictly convex energy (1/p)∫\|∇u\|ᵖ − ∫u (our own). The second radial derivative of u has size \|x\| to the power (2 − p)/(p − 1), which is unbounded near 0 when p &gt; 2 (our own).

**Wikipedia:** [P-Laplacian](https://en.wikipedia.org/wiki/P-Laplacian). It says: “Observe that for p&gt;2 the solution is not twice differentiable in classical sense.”

**Sources:** none listed.

### Absolute minimization rejects hidden slopes

**Remember:** A Lipschitz extension u is absolutely minimizing when on every relatively compact open set V, no Lipschitz v equal to u on ∂V has a smaller Lipschitz constant on V.

*Rules out counterexamples.* MSC 35J94 (Elliptic equations with infinity-Laplacian), 35D40. arXiv math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Lipschitz extension u is absolutely minimizing when it has the least Lipschitz constant on every piece, not only overall. That is, on every relatively compact open V inside the domain, no Lipschitz v equal to u on ∂V has a smaller Lipschitz constant on V.

**Problem.** For a bounded Euclidean domain with Lipschitz boundary data, absolute minimizers solve the infinity Laplace equation in the viscosity sense. A function that only minimizes the global Lipschitz constant can fail this equation.

**How the definition helps.** Local minimality catches bumps that the global Lipschitz constant cannot see (our own). On (−2,2)², max(x,0) plus a small smooth bump with gradient below one, in a disk in the left half, has global constant one, but removing the bump lowers the disk’s constant to zero. The characterization of absolute minimizers as viscosity solutions gives the equation.

**Paper or page:** [Comparison Principles for the Finsler Infinity Laplacian with Applications to Minimal Lipschitz Extensions](https://arxiv.org/abs/2405.05684v1). It says: “In addition to the equivalences (i), (ii), and (iii) stated above, $\\varphi$-AMLE are characterized by the following condition: (iv) $u \\in \\mathrm{Sub}<sub>\\varphi</sub>(U) \\cap \\mathrm{Super}<sub>\\varphi</sub>(U)$.”

**Sources:**

- [Peter S. Morfe. Comparison Principles for the Finsler Infinity Laplacian with Applications to Minimal Lipschitz Extensions. 2405.05684v1](https://arxiv.org/abs/2405.05684v1)

### Brenier solutions solve the second boundary value problem for any densities

**Remember:** For probability densities f on X and g on Y, a Brenier solution of det D²u = f/g(∇u) is a convex function u whose gradient sends X to Y and pushes f to g.

*Makes the theorem clean to state or prove.* MSC 35J96 (Monge-Ampère equations), 49Q22. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let f and g be probability densities on X and Y. A Brenier solution of det D²u = f/g(∇u), with ∇u sending X to Y, is a convex function u whose gradient pushes f to g. The definition asks only for this mass balance, not for second derivatives or a boundary condition.

**Problem.** For any probability densities f on X and g on Y, this second boundary value problem has a Brenier solution. Its gradient is unique almost everywhere on the set where f &gt; 0.

**How the definition helps.** A Brenier solution is by definition a convex gradient pushing f to g, so existence and uniqueness are the theorems of Brenier and McCann (our own). The equation then holds almost everywhere, by a change of variables formula for convex gradients that uses Aleksandrov’s almost-everywhere second derivatives (our own). Classical or Aleksandrov solutions of this problem need more, such as a convex target, so this definition moves all the work into transport theory (our own).

**Wikipedia:** [Monge–Ampère equation](https://en.wikipedia.org/wiki/Monge%E2%80%93Amp%C3%A8re_equation). It says: “Weak-solutions of a Monge–Ampère equations obtained by optimal transport are often called Brenier solutions in the literature. Brenier solutions satisfy their corresponding Monge–Ampère equations almost everywhere.”

**Sources:**

- [Yann Brenier, Polar factorization and monotone rearrangement of vector-valued functions, Communications on Pure and Applied Mathematics 44 (1991), 375–417](https://doi.org/10.1002/cpa.3160440402)
- [Robert J. McCann, Existence and uniqueness of monotone measure-preserving maps, Duke Mathematical Journal 80 (1995), 309–323](https://doi.org/10.1215/S0012-7094-95-08013-2)

### Cones above the graph give the Aleksandrov maximum principle

**Remember:** The Aleksandrov Monge–Ampère measure of a convex function ψ assigns to each set S the volume \|∂ψ(S)\| of slopes of planes touching ψ from below on S.

*True by definition.* MSC 35J96 (Monge-Ampère equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Aleksandrov Monge–Ampère measure of a convex function ψ gives a set S the volume \|∂ψ(S)\|. Here ∂ψ(S) is the set of slopes of the planes that touch the graph of ψ from below at points of S.

**Problem.** Let ψ be convex on a bounded open convex set S, continuous up to the boundary and equal to t there. Then (t − ψ(y))ⁿ ≤ cₙ · diam(S)ⁿ⁻¹ · dist(y, ∂S) · \|∂ψ(S)\| for every y in S, where cₙ depends only on the dimension.

**How the definition helps.** If a convex function lies above ψ and agrees with it on the boundary of S, then ψ has all of its slopes. The cone with apex (y, ψ(y)) and value t on the boundary is such a function, so ψ has every slope of the cone (our own). With h = t − ψ(y), the convex set of cone slopes holds a ball of radius h/diam(S) and a vector of length h/dist(y, ∂S), giving the bound (our own). For smooth ψ the classical proof also needs the change of variables ∫ det D²ψ = \|∂ψ(S)\|; here no second derivatives enter (our own).

**Paper or page:** [Hölder and Sobolev regularity of optimal transportation potentials with rough measures](https://arxiv.org/abs/2308.10804). It says: “assume that 0 ∈ Ω, 0 ∈ ∂ψ(0) and t ≥ 0 is such that S := S(0,0,t) ⊂ Ω. Then \|ψ(y) − t\|ⁿ ≤ cₙ L(S)ⁿ⁻¹ dist(y, ∂S) \|∂ψ(S)\|”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Convexity picks one Monge–Ampère branch

**Remember:** A convex solution of det D²u = f has positive semidefinite matrix D²u at every point, making it positive definite and the equation elliptic when f &gt; 0.

*Rules out counterexamples.* MSC 35J96 (Monge-Ampère equations). arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A convex solution of the Monge–Ampère equation det D²u = f is a solution whose matrix of second derivatives D²u is positive semidefinite at every point. When f &gt; 0 this matrix is positive definite, so the equation is elliptic at convex solutions.

**Problem.** On a bounded convex domain, suppose two convex solutions are twice continuously differentiable inside and continuous up to the boundary. They agree if their determinants equal the same positive function and their boundary values agree.

**How the definition helps.** For two convex solutions u and v, the derivative of the determinant along the segment from D²v to D²u gives a linear elliptic equation for u − v (our own). The maximum principle for that equation gives uniqueness (our own). Without convexity uniqueness fails: on the unit disk, both signs of (\|x\|² − 1)/2 give determinant one and zero boundary values (our own).

**Wikipedia:** [Monge–Ampère equation](https://en.wikipedia.org/wiki/Monge%E2%80%93Amp%C3%A8re_equation). It says: “this equation is elliptic if f is a positive function and solutions satisfy the constraint of being uniformly convex.”

**Sources:** none listed.

### Gradient images turn the Monge–Ampère comparison principle into a volume count

**Remember:** The Aleksandrov Monge–Ampère measure of a convex function u gives each Borel set E the volume of ∂u(E), the slopes of planes touching the graph of u from below on E.

*True by definition.* MSC 35J96 (Monge-Ampère equations), 35B51. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Aleksandrov Monge–Ampère measure of a convex function u gives a Borel set E the volume of ∂u(E). Here ∂u(E) is the set of slopes of the planes that touch the graph of u from below at points of E.

**Problem.** On a bounded convex domain, let u and v be convex functions continuous up to the boundary, with u ≤ v on the boundary. If the Monge–Ampère measure of v is at most that of u, then u ≤ v everywhere.

**How the definition helps.** If convex functions v ≤ u agree on the boundary of a bounded open set E, then every slope of u on E is a slope of v on E. On the open set E where u &gt; v, this gives ∂u(E) ⊂ ∂v(E), so the measure of u there is at most that of v (our own). Replacing u by u + ε(\|x − x₀\|² − d²), with d the diameter, makes its measure strictly larger and gives a contradiction (our own). For twice differentiable functions the usual proof linearizes the determinant and uses the maximum principle; here the only work is the slope inclusion (our own).

**Paper or page:** [A Liouville theorem for the Neumann problem of the Monge-Ampere equation](https://arxiv.org/abs/2107.03599). It says: “If Ω is a bounded convex set in ℝⁿ and u, v ∈ C(Ω̄) are convex functions in Ω satisfying det D²v ≤ det D²u in Ω, u ≤ v on ∂Ω, then u ≤ v on Ω̄.”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Strictly convex domains let Aleksandrov solutions take any continuous boundary values

**Remember:** A bounded convex domain is strictly convex if its boundary contains no line segment; the Aleksandrov measure of convex u gives E the volume of slopes touching u from below on E.

*Rules out counterexamples. Confidence: medium.* MSC 35J96 (Monge-Ampère equations), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded convex domain is strictly convex if its boundary contains no line segment. Then each boundary point has a supporting plane that meets the closed domain only at that point. The Aleksandrov Monge–Ampère measure of a convex u gives a set E the volume of the slopes of planes touching u from below on E.

**Problem.** On a bounded strictly convex domain, take any finite Borel measure μ and any continuous function g on the boundary. Then exactly one convex function, continuous up to the boundary, has Aleksandrov Monge–Ampère measure μ and boundary values g.

**How the definition helps.** Strict convexity gives, at each boundary point, affine functions below g that nearly reach g there, and these barriers make the solution attain g (our own). Uniqueness is the comparison principle for Aleksandrov solutions (our own). On a square, a continuous convex function is convex on each side, so data −(x₁ − 1/2)² on the bottom side are never attained (our own).

**Paper or page:** [A Strengthened Alexandrov Maximum Principle or Uniform Hölder Continuity for Solutions of the Monge–Ampère Equation with Bounded Right-Hand Side](https://arxiv.org/abs/2211.01175). It says: “Let Ω ⊂ ℝⁿ be open, bounded and convex, L ∈ Aff(ℝⁿ) which maps Ω into B₁ⁿ, f : Ω → ℝ with f ≤ Λ &lt; ∞, and g be a convex function on Ω̄.”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Fourier heat multipliers make successive heating times add

**Remember:** Heat flow for t ≥ 0 on square-integrable functions on ℝⁿ multiplies the Fourier transform, using kernel exp(−ix·ξ), by exp(−t\|ξ\|²).

*True by definition. Confidence: medium.* MSC 35K05 (Heat equation), 35K08, 47D06. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Heat flow for time t ≥ 0 on square-integrable functions on ℝⁿ multiplies the Fourier transform by exp(−t\|ξ\|²), with the Fourier kernel exp(−ix·ξ). For t &gt; 0 this equals convolution with the Gaussian heat kernel.

**Problem.** Heat flow for time s ≥ 0 followed by heat flow for time t ≥ 0 equals heat flow for time s + t. This composition law and the identity at time zero make the family a semigroup.

**How the definition helps.** Successive heating multiplies by exp(−s\|ξ\|²) and then by exp(−t\|ξ\|²), and the product is exp(−(s + t)\|ξ\|²) (our own proof). With the Gaussian kernel the same law needs completing the square (our own comparison). Matching the two definitions uses the Fourier transform of a Gaussian.

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “The most well-known heat kernel is the heat kernel of d-dimensional Euclidean space ℝᵈ, which has the form of a time-varying Gaussian function,”

**Sources:** none listed.

### Growth bounds restore heat uniqueness

**Remember:** A heat solution has Gaussian-bounded growth when each finite T has A, B &gt; 0 with \|u(x,t)\| ≤ A exp(B\|x\|²) for all x and 0 ≤ t ≤ T.

*Rules out counterexamples.* MSC 35K05 (Heat equation). arXiv math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A heat solution has Gaussian-bounded growth if for each finite time T some constants A, B &gt; 0 give \|u(x,t)\| ≤ A exp(B\|x\|²) for all x and 0 ≤ t ≤ T. Here u is continuous through time zero, with continuous first time and second space derivatives at positive times.

**Problem.** Two solutions of the heat equation on the whole space with Gaussian-bounded growth agree if they have the same initial values.

**How the definition helps.** The growth bound lets an explicit positive comparison solution dominate the difference far out, so the maximum principle on large balls makes it zero on a short interval (our own). Repeating the step covers each finite interval. Without the bound, Tychonoff’s example is a nonzero solution with zero initial data (our own).

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “To determine uniqueness of solutions in the whole space it is necessary to assume additional conditions, for example an exponential bound on the growth of solutions”

**Sources:** none listed.

### Nonnegativity alone makes heat solutions unique without a growth bound

**Remember:** A solution of ∂u/∂t = Δu on ℝⁿ × (0, T) is nonnegative if u ≥ 0 everywhere, with no growth bound assumed as \|x\| → ∞.

*Rules out counterexamples.* MSC 35K05 (Heat equation), 35A02, 35K10. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call a solution of ∂u/∂t = Δu on ℝⁿ × (0,T) nonnegative if u ≥ 0 everywhere. No bound on its growth as \|x\| → ∞ is assumed.

**Problem.** A nonnegative solution that is continuous up to t = 0 and vanishes there is identically zero. So nonnegative solutions are determined by their initial values, with no growth condition.

**How the definition helps.** Widder's theorem says that each nonnegative solution is the Gaussian integral of a nonnegative measure, its initial value (our own). So a nonnegative solution with zero initial values is zero (our own). Widder proved the theorem on the line, and Aronson extended it to general parabolic operators in all dimensions (our own). Nonnegativity excludes Tychonoff's example, a nonzero solution with zero initial values, which grows faster than every exp(c\|x\|²) and so must change sign (our own).

**Wikipedia:** [Heat equation](https://en.wikipedia.org/wiki/Heat_equation). It says: “To determine uniqueness of solutions in the whole space it is necessary to assume additional conditions, for example an exponential bound on the growth of solutions or a sign condition (nonnegative solutions are unique by a result of David Widder).”

**Sources:**

- [D. V. Widder, Positive temperatures on an infinite rod, Trans. Amer. Math. Soc. 55 (1944), 85–95](https://doi.org/10.1090/S0002-9947-1944-0009795-2)

### Path weights order heat solutions

**Remember:** The Feynman–Kac formula solves the heat equation with absorption V and data g via u(x,t) = 𝔼\[g(Bₜ) exp(−∫₀ᵗ V(Bₛ) ds)\] for Brownian B from x of variance 2s.

*True by definition.* MSC 35K05 (Heat equation). arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Feynman–Kac formula solves the heat equation with absorption V and initial data g by averaging over Brownian paths: u(x,t) = 𝔼\[g(Bₜ) exp(−∫₀ᵗ V(Bₛ) ds)\]. Here B starts at x and has independent coordinates of variance 2s at time s. Each path’s weight exp(−∫V) shrinks when V grows.

**Problem.** For smooth bounded nonnegative absorption rates depending on position and common bounded measurable nonnegative initial data, a larger rate gives a smaller or equal solution.

**How the definition helps.** For V ≤ W, each path’s weight under W is at most its weight under V, and multiplying by g ≥ 0 and averaging keeps the inequality (our own). The Feynman–Kac theorem identifies these averages with the bounded heat solutions.

**Wikipedia:** [Feynman–Kac formula](https://en.wikipedia.org/wiki/Feynman%E2%80%93Kac_formula). It says: “the Feynman–Kac formula expresses u(x,t) as a conditional expectation of a certain random variable”

**Sources:**

- [Mark Kac, On distributions of certain Wiener functionals (1949).](https://doi.org/10.1090/S0002-9947-1949-0027960-X)

### Self-adjoint heat kernels are symmetric

**Remember:** The heat kernel of P in L²(M, μ) is the function K(t,x,y) satisfying (exp(−tP)f)(x) = ∫ K(t,x,y)f(y) dμ(y) for all t &gt; 0.

*True by definition. Confidence: medium.* MSC 35K08 (Heat kernel), 35P05. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The heat kernel of an operator P in L²(M,μ) is the function K(t,x,y) that represents the heat operator: (exp(−tP)f)(x) = ∫ K(t,x,y)f(y) dμ(y) for t &gt; 0.

**Problem.** Take a real, nonnegative, self-adjoint scalar elliptic operator of order two with smooth coefficients on a compact manifold without boundary. For t &gt; 0 its heat kernel satisfies K(t,x,y) = K(t,y,x).

**How the definition helps.** A self-adjoint P gives a self-adjoint exp(−tP) by the spectral theorem (our own). The adjoint of an integral operator with a real kernel has the same kernel with x and y swapped (our own). So K(t,x,y) = K(t,y,x) almost everywhere (our own). Elliptic heat theory makes K smooth for t &gt; 0, so the equality holds everywhere.

**nLab:** [heat kernel](https://ncatlab.org/nlab/show/heat+kernel). It says: “The heat kernel K for P is then the kernel of an integral operator representing the heat operator:”

**Sources:** none listed.

### A time derivative in the dual space makes weak parabolic solutions continuous

**Remember:** A weak parabolic solution on Ω lies in L²(0,T; H¹₀(Ω)) with time derivative u′ in L²(0,T; H⁻¹(Ω)), valued in the dual H⁻¹ of H¹₀.

*Makes the theorem clean to state or prove.* MSC 35K10 (Second-order parabolic equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of a parabolic problem on Ω is sought in L²(0,T;H¹₀(Ω)), with time derivative u′ in L²(0,T;H⁻¹(Ω)). Here L²(0,T;X) holds the maps from (0,T) to X whose norm is square-integrable in time, and H⁻¹ is the dual space of H¹₀. So u′(t) pairs with u(t), and ⟨u′,u⟩ is integrable in time.

**Problem.** Every u in L²(0,T;H¹₀(Ω)) with u′ in L²(0,T;H⁻¹(Ω)) agrees almost everywhere with a continuous map from \[0,T\] into L²(Ω). Moreover ‖u(t)‖₂² is absolutely continuous in t, with derivative 2⟨u′(t),u(t)⟩.

**How the definition helps.** The derivative lies in exactly the dual of the space that holds u, so the pairing in the energy identity is defined (our own). The proof smooths u in time and passes to the limit in this identity (our own). So the initial condition u(0) = g has a meaning, and the energy estimate gives uniqueness of weak solutions (our own).

**Wikipedia:** [Bochner space](https://en.wikipedia.org/wiki/Bochner_space). It says: “in the solution of the heat equation on a region Ω in ℝⁿ and an interval of time \[0,T\], one seeks solutions u ∈ L²(\[0,T\];H₀¹(Ω)) with time derivative ∂u/∂t ∈ L²(\[0,T\];H⁻¹(Ω)).”

**Sources:**

- [J.-L. Lions and E. Magenes, Non-Homogeneous Boundary Value Problems and Applications I, Springer, 1972](https://doi.org/10.1007/978-3-642-65161-8)

### A waiting time makes the parabolic Harnack inequality true

**Remember:** The parabolic Harnack inequality bounds a nonnegative solution's supremum on compact K at t − τ by C times its infimum on K at t for fixed τ &gt; 0.

*Rules out counterexamples.* MSC 35K10 (Second-order parabolic equations), 35B09. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The parabolic Harnack inequality compares a nonnegative solution at two different times. It bounds the supremum over a compact set K at time t − τ by C times the infimum over K at time t. The waiting time τ &gt; 0 is fixed in advance.

**Problem.** Let u ≥ 0 solve ∂u/∂t = Lu on (0,T) × M, where M ⊂ ℝⁿ is open and connected and L is elliptic with smooth bounded coefficients. Then for compact K ⊂ M, sup over K of u(t−τ,·) ≤ C inf over K of u(t,·), with C independent of u.

**How the definition helps.** The lag gives heat from the hottest point time to reach all of K before the minimum is taken (our own). Without the lag the bound fails for the heat equation on a bounded M, for the heat kernel with its pole y outside M (our own). Its ratio at x₁ and x₂ is exp((\|x₂−y\|²−\|x₁−y\|²)/(4t)), which is unbounded as y moves away along the line from x₂ through x₁ (our own).

**Wikipedia:** [Harnack's inequality](https://en.wikipedia.org/wiki/Harnack%27s_inequality). It says: “Then there exists a constant C &gt; 0 (depending only on K, τ, t−τ, and the coefficients of ℒ) such that, for each t∈(τ,T), sup<sub>K</sub> u(t−τ,·) ≤ C inf<sub>K</sub> u(t,·).”

**Sources:**

- [J. Moser, A Harnack inequality for parabolic differential equations, Comm. Pure Appl. Math. 17 (1964), 101–134](https://doi.org/10.1002/cpa.3160170106)

### Lions's theorem solves parabolic problems where Lax–Milgram cannot apply

**Remember:** For Hilbert H and stronger-normed V ⊂ H, B on H × V is coercive on V when B(v,v) ≥ α‖v‖<sub>V</sub><sup>2</sup> for some α &gt; 0 on V and each B(·,v) is continuous on H.

*Makes the theorem clean to state or prove.* MSC 35K10 (Second-order parabolic equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let H be a Hilbert space and V ⊂ H a normed space with a stronger norm. A bilinear form B on H × V is coercive on V if B(v,v) ≥ α‖v‖²ᵥ for some α &gt; 0 and all v in V. For each fixed v, B(·,v) need only be continuous on H.

**Problem.** Let Ω be bounded, let a be a bounded bilinear form on H¹₀(Ω) with a(v,v) ≥ α‖∇v‖₂², and let A be its operator. For each g in L²(Ω) and f in L²(0,T;H⁻¹(Ω)), the problem u′ + Au = f, u(0) = g has a weak solution in L²(0,T;H¹₀(Ω)).

**How the definition helps.** Lions's theorem says that, when B is coercive on V, each continuous linear functional on V equals B(h,·) for some h in H. Take V to be the smooth H¹₀-valued test functions φ with φ(T) = 0, and B(u,φ) = ∫(−(u,φ′)+a(u,φ))dt (our own). Then B(φ,φ) = ½‖φ(0)‖₂² + ∫a(φ,φ)dt is coercive for the norm on V built from these two terms, so Lions's theorem gives u (our own). Lax–Milgram does not apply, because the φ′ term makes B discontinuous on V × V and B(u,u) is undefined for general u (our own).

**Wikipedia:** [Lions–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Lions%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “Lions's generalization is an important one since it allows one to tackle boundary value problems beyond the Hilbert space setting of the original Lax–Milgram theory.”

**Sources:**

- [R. E. Showalter, Monotone Operators in Banach Space and Nonlinear Partial Differential Equations, AMS Mathematical Surveys and Monographs 49, 1997, chapter III](https://doi.org/10.1090/surv/049)

### The resolvent integral makes analytic semigroups smooth at every positive time

**Remember:** A is sectorial if ‖(λ − A)⁻¹‖ ≤ C/\|λ − ω\| on a sector at ω wider than a half-plane, giving exp(tA) = (1/2πi)∫ exp(λt)(λ − A)⁻¹ dλ in that sector.

*True by definition.* MSC 35K10 (Second-order parabolic equations), 47D06, 35K90. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An operator A is sectorial if the resolvent (λ − A)⁻¹ exists for all λ in a sector with vertex ω that is wider than a half-plane. There it must satisfy ‖(λ−A)⁻¹‖ ≤ C/\|λ−ω\|. Its semigroup is defined by the contour integral exp(tA) = (1/2πi)∫exp(λt)(λ−A)⁻¹dλ along a curve in that sector.

**Problem.** For t &gt; 0, exp(tA) maps the whole space into the domain of A, with ‖A exp(tA)‖ ≤ C′/t for t ≤ 1. So for 1 &lt; p &lt; ∞, Dirichlet solutions of ∂u/∂t = Lu in Lᵖ(Ω), with L elliptic and Ω smooth and bounded, lie in the domain of L for t &gt; 0.

**How the definition helps.** Since A(λ−A)⁻¹ = λ(λ−A)⁻¹ − I, A passes under the convergent integral, and the substitution λ = μ/t gives the factor 1/t (our own). The usual definition, by holomorphic extension of the semigroup to a sector, does not give this directly, and the work went into the theorem that the two descriptions agree. Agmon's resolvent estimates make elliptic L with Dirichlet conditions sectorial on Lᵖ(Ω) (our own).

**Wikipedia:** [Analytic semigroup](https://en.wikipedia.org/wiki/Analytic_semigroup). It says: “compared to strongly continuous semigroups, analytic semigroups provide better regularity of solutions to initial value problems”

**Sources:**

- [A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations, Springer, 1983](https://doi.org/10.1007/978-1-4612-5561-1)

### A backward heat kernel weight proves Fujita blow-up below 1 + 2/n

**Remember:** For u solving ∂u/∂t = Δu + uᵖ on ℝⁿ and τ &gt; 0, the backward heat kernel weight G(x, τ − t) defines w(t) = ∫ u(x,t)G(x, τ − t) dx from the unit-mass Gaussian G.

*Makes the theorem clean to state or prove.* MSC 35K55 (Nonlinear parabolic equations), 35B44, 35B33. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let u solve ∂u/∂t = Δu + uᵖ on ℝⁿ, and fix a time τ &gt; 0. The backward heat kernel weight is G(x, τ − t), where G(x, s) is the Gaussian heat kernel at time s, of total mass one. The weighted average of u is w(t) = ∫u(x,t)G(x,τ−t)dx.

**Problem.** Let 1 &lt; p &lt; 1 + 2/n. Then every solution of ∂u/∂t = Δu + uᵖ on ℝⁿ with nonnegative, nonzero, bounded continuous initial values blows up in finite time.

**How the definition helps.** Because G(·,τ−t) solves the heat equation backward in time, the Laplacian cancels, and Jensen's inequality gives w′ = ∫uᵖG ≥ wᵖ (our own). So w becomes infinite before time w(0) to the power 1−p, divided by p−1 (our own). For large τ, w(0) ≥ cτ to the power −n/2, so this time is at most Cτ to the power n(p−1)/2, below τ when p &lt; 1 + 2/n (our own).

**Wikipedia:** [Hiroshi Fujita](https://en.wikipedia.org/wiki/Hiroshi_Fujita). It says: “p &gt; p₀ implies the existence of nonconstant solutions which exist for all positive t and all real values of the x variables. By contrast, if p is between 1 and p₀ then such solutions cannot exist.”

**Sources:**

- [P. Quittner and P. Souplet, Superlinear Parabolic Problems: Blow-up, Global Existence and Steady States, Birkhäuser, 2007](https://doi.org/10.1007/978-3-7643-8442-5)

### Minimizing steps pay for movement

**Remember:** A minimizing-movement step of step τ for E sends ρ to a same-mass, finite-second-moment σ minimizing E(σ) + W₂(ρ,σ)²/(2τ) for transport distance W₂.

*True by definition.* MSC 35K55 (Nonlinear parabolic equations). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A minimizing-movement step for an energy E, with time step τ, goes from a density ρ to a density σ that minimizes E(σ) + W₂(ρ,σ)²/(2τ). Here σ ranges over the densities with the same mass as ρ and finite second moment. W₂(ρ,σ)² is the least ∫\|x − y\|² dπ over transport plans π from ρ to σ.

**Problem.** Suppose the initial density has finite energy and each minimizing-movement step attains its minimum. Then the sum of the movement penalties W₂²/(2τ) is at most the energy lost from the initial to the final density.

**How the definition helps.** Staying at ρ is always a candidate, with zero movement cost. Comparing each step with staying put bounds that step’s movement penalty by its energy loss. Summing over the steps cancels all intermediate energies (our own derivation).

**Paper or page:** [Nonlinear aggregation-diffusion equations with Riesz potentials](https://arxiv.org/abs/2205.13520v1). It says: “\\mathcal F<sub>s</sub>\[\\rho \_\\tau ^k\]+\\frac1{2\\tau }\\sum <sub>h=1</sub><sup>k</sup> W<sub>2</sub><sup>2</sup>(\\rho \_\\tau ^h,\\rho \_\\tau <sup>h-1</sup>)\\le \\mathcal F<sub>s</sub>\[\\rho ^0\]”

**Sources:**

- [Yanghong Huang, Edoardo Mainini, Juan Luis Vázquez, Bruno Volzone, Nonlinear aggregation-diffusion equations with Riesz potentials (2022).](https://arxiv.org/abs/2205.13520v1)

### Weak solutions let the Barenblatt profile solve the porous medium equation

**Remember:** For m &gt; 1, a weak solution of ∂u/∂t = Δ(uᵐ) is a nonnegative u with ∫∫(u ∂φ/∂t + uᵐ Δφ) dx dt = 0 for all smooth compactly supported φ on ℝⁿ × (0, ∞).

*Makes the theorem clean to state or prove.* MSC 35K65 (Degenerate parabolic equations), 35K55, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of ∂u/∂t = Δ(uᵐ), m &gt; 1, is a nonnegative u with ∫∫(u∂φ/∂t + uᵐΔφ)dxdt = 0 for every test function φ. The test functions are smooth with compact support in ℝⁿ × (0,∞). The solution u itself need not be differentiable.

**Problem.** The Barenblatt solution, an explicit self-similar profile, is a weak solution. It is positive inside a ball of radius proportional to t to the power 1/(n(m−1)+2) and zero outside, so mass spreads at finite speed.

**How the definition helps.** Inside the ball the profile solves the equation classically (our own). Near the edge, uᵐ grows like the distance to the power m/(m−1) &gt; 1, so uᵐ and its gradient vanish there (our own). Integration by parts then leaves no boundary term, although for m ≥ 2 the profile is not differentiable at the edge (our own).

**Wikipedia:** [Porous medium equation](https://en.wikipedia.org/wiki/Porous_medium_equation). It says: “The final solution to the porous medium equation under these scalings is: u(t,x) = (1/t<sup>α</sup>)(b − ((m−1)/(2m))β‖x‖²/t<sup>(2β)</sup>)₊<sup>(1/(m−1))</sup>”

**Sources:**

- [J. L. Vázquez, The Porous Medium Equation: Mathematical Theory, Oxford University Press, 2007](https://doi.org/10.1093/acprof:oso/9780198569039.001.0001)

### Accretive time steps preserve contraction

**Remember:** A is accretive if ‖u − v‖ ≤ ‖u − v + h(Au − Av)‖ for all h &gt; 0, maximal if u + hAu reaches every value, and a mild solution is the limit of n steps of length t/n.

*True by definition.* MSC 35K90 (Abstract parabolic equations), 35B30. arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An operator A on a Banach space is accretive when each implicit step is nonexpansive: ‖u−v‖ ≤ ‖u−v+h(Au−Av)‖ for every h &gt; 0 and all domain points u, v. Maximal accretivity also requires u + hAu to reach every value for each h. A mild solution at time t is the limit of n implicit steps of length t/n.

**Problem.** For a densely defined, single-valued, maximally accretive operator A, two mild solutions of u′ + Au = 0 stay within their initial distance.

**How the definition helps.** Each implicit step of length t/n does not increase distances, so neither do n of them nor their limit, even when the solutions have no time derivative (our own). The Crandall–Liggett theorem shows that the limit exists.

**Paper or page:** [Lipschitz stability for Bayesian inference in porous medium tissue growth models](https://arxiv.org/abs/2506.04769v1). It says: “Moreover, the family of operators Sₜ(A), t &gt; 0, is a strongly continuous semigroup of contractive mappings”

**Sources:**

- [M. G. Crandall and T. M. Liggett. Generation of Semi-Groups of Nonlinear Transformations on General Banach Spaces. American Journal of Mathematics, 1971.](https://doi.org/10.2307/2373376)

### Relabeling curves preserves curvature motion

**Remember:** Level-set mean curvature flow evolves u by ∂u/∂t = \|∇u\| div n with unit normal n = ∇u/\|∇u\| where ∇u ≠ 0, moving each level set at its mean curvature.

*True by definition.* MSC 35K93 (Quasilinear parabolic equations with mean curvature operator). arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Level-set mean curvature flow evolves a smooth u(x,t) by ∂u/∂t = \|∇u\| div n, where n = ∇u/\|∇u\| is the unit normal and ∇u ≠ 0. Divided by \|∇u\|, it says that each level set moves with normal speed equal to its mean curvature, which only the level sets determine.

**Problem.** Where ∇u is nonzero, replacing u by h(u) preserves the equation for every smooth h with positive derivative. If h(0) = 0, it also preserves the moving surface.

**How the definition helps.** For h′ &gt; 0, h(u) has the same unit normal, and both ∂u/∂t and \|∇u\| pick up the same factor h′(u) by the chain rule (our own). Extending this through zero gradients requires a separate definition of solution.

**Wikipedia:** [Level-set method](https://en.wikipedia.org/wiki/Level-set_method). It says: “The boundary of the shape is then the zero-level set of φ”

**Sources:**

- [Stanley Osher and James A. Sethian, Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton-Jacobi formulations (1988).](https://doi.org/10.1016/0021-9991(88)90002-2)

### A form-defined Dirichlet Laplacian solves waves on every open set

**Remember:** On any open Ω ⊆ ℝⁿ, the Dirichlet Laplacian A ≥ 0 is the self-adjoint operator defined by the quadratic form ∫\|∇u\|² on H¹₀(Ω), needing no smooth boundary.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35L05 (Wave equation), 35L20, 47D09. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On an open set Ω ⊆ ℝⁿ, the Dirichlet Laplacian A is the self-adjoint operator given by the quadratic form ∫\|∇u\|² on H¹₀(Ω). Here H¹₀(Ω) is the closure of the smooth compactly supported functions in the Sobolev norm. The definition needs no smooth boundary, and A ≥ 0.

**Problem.** For f in H¹₀(Ω) and g in L²(Ω), u(t) = cos(t√A)f + (sin(t√A)/√A)g is the unique finite-energy solution of ∂ₜ²u + Au = 0. Its energy ‖∇u(t)‖² + ‖∂ₜu(t)‖² is constant in time.

**How the definition helps.** Self-adjointness lets the spectral theorem apply the bounded functions cos(t√λ) and sin(t√λ)/√λ to A, so the solution formula needs no boundary regularity (our own). Energy conservation is cos² + sin² = 1 in this functional calculus (our own). The work moves into the theorem that a closed nonnegative form defines a self-adjoint operator, which replaces Green's formula on a smooth boundary (our own).

**Wikipedia:** [Stone's theorem on one-parameter unitary groups](https://en.wikipedia.org/wiki/Stone%27s_theorem_on_one-parameter_unitary_groups). It says: “In both parts of the theorem, the expression eⁱᵗᴬ is defined by means of the functional calculus, which uses the spectral theorem for unbounded self-adjoint operators.”

**Sources:** none listed.

### Duhamel mild solutions are exactly the weak solutions of forced waves

**Remember:** For U′ = 𝒜U + F with 𝒜 generating a strongly continuous group S(t), a mild solution is given by Duhamel's formula U(t) = S(t)U₀ + ∫₀ᵗ S(t − s)F(s) ds.

*True by definition. Confidence: medium.* MSC 35L05 (Wave equation), 47D06, 35D30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Write the forced wave equation as U′ = 𝒜U + F, where U = (u, ∂ₜu) lies in the energy space. The operator 𝒜 generates a strongly continuous group S(t): bounded operators with S(t + s) = S(t)S(s) and S(t)x continuous in t. A mild solution is a function given by Duhamel's formula U(t) = S(t)U₀ + ∫₀ᵗ S(t − s)F(s) ds.

**Problem.** Let the forcing F be integrable in time with values in the energy space. Then the forced wave equation has exactly one weak solution, and Duhamel's formula gives it.

**How the definition helps.** For mild solutions, existence, uniqueness and a bound by M(‖U₀‖ + ∫₀ᵗ ‖F(s)‖ ds) can be read off the formula (our own). Ball proved that mild solutions are exactly the weak solutions, so the work moves into his theorem (our own). A weak solution has ⟨U, v⟩′ = ⟨U, 𝒜\*v⟩ + ⟨F, v⟩ for each v in the domain of the adjoint 𝒜\* (our own).

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “In semigroup theory, the integral formula supplied by Duhamel's principle is also used to define a mild solution.”

**Sources:**

- [J. M. Ball, Strongly continuous semigroups, weak solutions, and the variation of constants formula, Proc. Amer. Math. Soc. 63 (1977) 370–373](https://doi.org/10.1090/s0002-9939-1977-0442748-6)

### Exponential type of the wave multipliers gives finite speed via Paley–Wiener

**Remember:** An entire F on ℂⁿ has exponential type R if \|F(ζ)\| ≤ C(1 + \|ζ\|)ᴺ exp(R\|Im ζ\|) for some C, N, while wave multipliers cos(t\|ξ\|), sin(t\|ξ\|)/\|ξ\| evolve Fourier data.

*True by definition.* MSC 35L05 (Wave equation), 42B10, 46F12. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An entire function F on ℂⁿ has exponential type R when \|F(ζ)\| ≤ C(1 + \|ζ\|)ᴺ exp(R\|Im ζ\|) for some C and N. The wave multipliers cos(t\|ξ\|) and sin(t\|ξ\|)/\|ξ\| give the Fourier transform of a wave at time t from that of its data.

**Problem.** The kernels of cos(t√−Δ) and sin(t√−Δ)/√−Δ are supported in the closed ball of radius \|t\|. So in every dimension, a wave at time t depends only on the data within distance \|t\|.

**How the definition helps.** By the Paley–Wiener–Schwartz theorem, exponential type R means support in the closed ball of radius R, so finite speed becomes a growth bound (our own). The wave multipliers are power series in ξ·ξ, so they extend to entire functions on ℂⁿ. They have exponential type \|t\|, because \|Im √(ζ·ζ)\| ≤ \|Im ζ\| and \|sin(tw)/w\| ≤ \|t\| exp(\|t\|\|Im w\|) (our own). The work moves into the Paley–Wiener–Schwartz theorem, and the usual energy argument over shrinking balls is not needed (our own).

**Wikipedia:** [Paley–Wiener theorem](https://en.wikipedia.org/wiki/Paley%E2%80%93Wiener_theorem). It says: “Schwartz's Paley–Wiener theorem asserts that the Fourier transform of a distribution of compact support on ℝⁿ is an entire function on ℂⁿ and gives estimates on its growth at infinity.”

**Sources:** none listed.

### Real wave speeds need independent modes

**Remember:** A constant-coefficient system ∂ₜu + A∂ₓu = 0 is strongly hyperbolic when the real matrix A has a real eigenbasis, splitting it into scalar waves.

*Rules out counterexamples.* MSC 35L40 (First-order hyperbolic systems). arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The system ∂ₜu + A∂ₓu = 0, with a constant real matrix A, is strongly hyperbolic when A has a real eigenbasis, not just real eigenvalues. In that basis the system splits into scalar equations, each translating its data at a real speed.

**Problem.** On the real line, consider ∂ₜu + A∂ₓu = 0 with square-integrable initial data. Strong hyperbolicity bounds the solution norm by a fixed multiple of the initial norm at every time.

**How the definition helps.** Translation keeps the square-integral norm of each mode, and changing back to the original basis costs a fixed factor (our own). For the Jordan block with zero diagonal and upper-right entry 1, the first component picks up −t times the derivative of the second initial component, which square-integrable data do not bound (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “has only real eigenvalues and is diagonalizable.”

**Sources:** none listed.

### Rewriting variable-coefficient waves as symmetric systems gives energy estimates

**Remember:** A system A⁰∂ₜU + Σ Aʲ∂ⱼU + BU = F is symmetric hyperbolic when every Aʲ is symmetric and A⁰ ≥ cI for some c &gt; 0, capturing waves via U = (u, ∂ₜu, ∇u).

*True by definition. Confidence: medium.* MSC 35L45 (Initial value problems for first-order hyperbolic systems), 35L15, 35B45. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Consider a first-order system A⁰∂ₜU + Σ Aʲ∂ⱼU + BU = F for a vector function U. It is symmetric hyperbolic when every Aʲ is symmetric and A⁰ ≥ cI for some c &gt; 0. The wave equation ∂ₜ²u = Σ ∂ᵢ(aⁱʲ∂ⱼu), with (aⁱʲ) symmetric and (aⁱʲ) ≥ cI, becomes such a system for U = (u, ∂ₜu, ∇u).

**Problem.** Take a symmetric hyperbolic system with smooth coefficients that have bounded derivatives. Every smooth solution that vanishes for large \|x\| satisfies ‖U(t)‖ ≤ C exp(Ct)(‖U(0)‖ + ∫₀ᵗ ‖F(s)‖ ds), with L² norms.

**How the definition helps.** Symmetry lets one integration by parts turn 2⟨Aʲ∂ⱼU, U⟩ into −⟨(∂ⱼAʲ)U, U⟩, which has no derivatives of U (our own). So the time derivative of ⟨A⁰U, U⟩ is at most C⟨A⁰U, U⟩ plus a source term, and Grönwall's inequality finishes (our own). For a general hyperbolic system one must first build a symmetrizer, a matrix that makes it symmetric; here the definition supplies it (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “If the matrix A is symmetrizable, it follows that it is diagonalizable and the eigenvalues are real. In this case the system (∗) is called symmetric hyperbolic.”

**Sources:**

- [K. O. Friedrichs, Symmetric hyperbolic linear differential equations, Comm. Pure Appl. Math. 7 (1954) 345–392](https://doi.org/10.1002/cpa.3160070206)

### Strict hyperbolicity makes the Cauchy problem stable under lower-order terms

**Remember:** A constant s × s system ∂ₜu + A∂ₓu + Bu = 0 is strictly hyperbolic when A has s distinct real eigenvalues, and weakly hyperbolic if real eigenvalues may repeat.

*Rules out counterexamples.* MSC 35L45 (Initial value problems for first-order hyperbolic systems), 35R25. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A first-order system ∂ₜu + A∂ₓu + Bu = 0 with constant s × s matrices A and B is strictly hyperbolic when A has s distinct real eigenvalues. It is weakly hyperbolic when the eigenvalues of A are real but may repeat.

**Problem.** A strictly hyperbolic system has a well-posed Cauchy problem in L²(ℝ), whatever the lower-order matrix B is. A weakly hyperbolic system can become ill-posed even for smooth data when B is added.

**How the definition helps.** Distinct eigenvalues diagonalize A by a constant matrix, and then B only adds a bounded term, so the L² bound gets a factor C·exp(Ct) (our own). For A = (0 1; 0 0) and B = (0 0; 1 0), the second component solves ∂ₜ²u₂ = ∂ₓu₂ (our own). Frequency ξ then grows like exp(t√(\|ξ\|/2)), faster than any power of \|ξ\|, so smooth data need not give smooth solutions (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “If the matrix A has s distinct real eigenvalues, it follows that it is diagonalizable. In this case the system (∗) is called strictly hyperbolic.”

**Sources:** none listed.

### A strictly convex entropy symmetrizes the system and gives local smooth solutions

**Remember:** A strictly convex entropy for uₜ + Σ ∂ⱼfʲ(u) = 0 is a function η with positive definite Hessian D²η and entropy fluxes qʲ satisfying ∇qʲ = ∇η Dfʲ.

*True by definition.* MSC 35L65 (Hyperbolic conservation laws), 35L45. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A strictly convex entropy for uₜ + Σ ∂ⱼfʲ(u) = 0 is a function η with positive definite Hessian D²η and fluxes qʲ with ∇qʲ = ∇η Dfʲ.

**Problem.** A system of conservation laws with a strictly convex entropy is symmetric hyperbolic, which means that one positive definite matrix makes all its coefficient matrices symmetric. So data in the Sobolev space Hˢ with s &gt; d/2 + 1 give a unique smooth solution for a short time.

**How the definition helps.** Multiplying the system by D²η gives D²η uₜ + Σ (D²η Dfʲ) ∂ⱼu = 0, and the entropy rule makes every matrix D²η Dfʲ symmetric (our own). The symmetry holds because the Hessian of qʲ is symmetric and equals D²η Dfʲ plus a combination of the symmetric Hessians of the flux components (our own). The work then goes into the energy method and Kato's local existence theorem for symmetric hyperbolic systems (our own). Without an entropy, one must find such a symmetrizing matrix by hand (our own).

**Paper or page:** [Entropy stable finite difference schemes for Chew, Goldberger &amp; Low anisotropic plasma flow equations](https://arxiv.org/abs/2406.04783). It says: “A necessary and sufficient condition for the system to have a strictly convex entropy ℰ(U) is that there exists a change of dependent variables U = U(V) that symmetrizes system”

**Sources:**

- [K. O. Friedrichs and P. D. Lax, Systems of conservation equations with a convex extension, PNAS 68 (1971)](https://doi.org/10.1073/pnas.68.8.1686)
- [M. S. Mock, Systems of conservation laws of mixed type, J. Differential Equations 37 (1980)](https://doi.org/10.1016/0022-0396(80)90089-3)

### Convex entropies make vanishing viscosity limits satisfy every entropy inequality

**Remember:** A bounded u is an entropy solution of uₜ + f(u)ₓ = 0 if η(u)ₜ + q(u)ₓ ≤ 0 distributionally for every entropy pair with η″ ≥ 0 and q′ = η′f′.

*True by definition.* MSC 35L65 (Hyperbolic conservation laws), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded function u is an entropy solution of uₜ + f(u)ₓ = 0 if η(u)ₜ + q(u)ₓ ≤ 0 in the sense of distributions for every entropy pair. An entropy pair is a convex η with flux q′ = η′f′, and convexity means η″ ≥ 0.

**Problem.** Let uᵋ solve the viscous equation uₜ + f(u)ₓ = εuₓₓ, stay uniformly bounded, and converge almost everywhere to u as ε → 0. Then u is an entropy solution.

**How the definition helps.** The definition asks for the very inequality that viscosity produces, since η(uᵋ)ₜ + q(uᵋ)ₓ = εη(uᵋ)ₓₓ − εη″(uᵋ)(uᵋₓ)², and convexity makes the last term nonpositive (our own). Against a nonnegative test function, εη(uᵋ)ₓₓ tends to zero, so the inequality survives the limit with no knowledge of where u jumps (our own). The work moves into the compactness that makes uᵋ converge, which Kružkov proves with L¹ estimates (our own).

**Wikipedia:** [Weak solution](https://en.wikipedia.org/wiki/Weak_solution). It says: “In the case of hyperbolic systems, the notion of weak solution based on distributions does not guarantee uniqueness, and it is necessary to supplement it with entropy conditions or some other selection criterion.”

**Sources:**

- [S. N. Kružkov, First order quasilinear equations in several independent variables, Math. USSR-Sbornik 10 (1970)](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### Independent wave directions make Lax's Riemann problem an inverse function problem

**Remember:** In a strictly hyperbolic system, the k-wave curve through uₗ is the set of states joined to uₗ by one admissible k-wave: shock, rarefaction, or contact.

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A system uₜ + f(u)ₓ = 0 is strictly hyperbolic if Df has n distinct real eigenvalues λₖ, with eigenvectors rₖ. The k-th field is genuinely nonlinear if ∇λₖ · rₖ ≠ 0 everywhere, and linearly degenerate if ∇λₖ · rₖ = 0 everywhere. The k-wave curve through a state uₗ is the set of states joined to uₗ by one admissible k-wave: a shock, a rarefaction or a contact discontinuity.

**Problem.** Take a strictly hyperbolic system whose fields are each genuinely nonlinear or linearly degenerate. Every Riemann problem with nearby states uₗ and uᵣ then has a unique solution of n small admissible waves, each a shock, a rarefaction or a contact discontinuity.

**How the definition helps.** Following the n wave curves in turn maps n wave strengths to the final state uᵣ (our own). Each wave curve is twice differentiable with tangent rₖ, so the Jacobian of this map at zero has the eigenvectors r₁, …, rₙ as columns (our own). Strict hyperbolicity makes these columns independent, so the inverse function theorem gives the unique strengths (our own). The work goes into Lax's proof that shock curves and rarefaction curves fit together with matching first and second derivatives (our own).

**Paper or page:** [Weak\* Solutions III: A Convergent Front Tracking Scheme](https://arxiv.org/abs/2411.09086). It says: “A sufficient condition for existence of a unique solution to the gRP is that the set of non-zero {r̄ₖ} be independent for all such states {uₖ}.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### Linear degeneracy makes jumps travel at the characteristic speed

**Remember:** The k-th field of a hyperbolic system is linearly degenerate if ∇λₖ · rₖ = 0 everywhere, so λₖ stays constant along curves tangent to rₖ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The k-th field of a hyperbolic system is linearly degenerate if ∇λₖ · rₖ = 0 everywhere, so the eigenvalue λₖ is constant along each curve tangent to the eigenvector rₖ. Linear systems are the extreme case in which every field is linearly degenerate.

**Problem.** In a linearly degenerate field, the states near uₗ that a k-jump can join to uₗ are exactly the points of the integral curve of rₖ through uₗ. Each such jump, a contact discontinuity, moves at speed λₖ(uₗ) = λₖ(uᵣ) and dissipates no entropy.

**How the definition helps.** Along the integral curve u(s), the derivative of f(u(s)) − λu(s) is (Df − λ)rₖ = 0, because λₖ keeps the constant value λ there (our own). So the Rankine–Hugoniot condition holds at the characteristic speed, and Lax's local uniqueness of the jump curve shows that these are all the nearby jumps (our own). The same computation for q − λη, using ∇q = ∇η Df, gives equality in every entropy inequality (our own).

**Wikipedia:** [Riemann problem](https://en.wikipedia.org/wiki/Riemann_problem). It says: “They give the propagation speed of the medium, including that of any discontinuity, which is the speed of sound here.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### L¹ contraction and translation invariance stop total variation from growing

**Remember:** The total variation of locally integrable v on ℝ is the supremum over h ≠ 0 of ‖v(· + h) − v‖ in L¹ divided by \|h\|.

*True by definition.* MSC 35L65 (Hyperbolic conservation laws), 26A45. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The total variation of a locally integrable function v on the line equals the supremum over h ≠ 0 of ‖v(· + h) − v‖ in L¹ divided by \|h\|. This translation form agrees with the usual supremum over partitions.

**Problem.** For a scalar conservation law uₜ + f(u)ₓ = 0 with a flux that does not depend on x, the entropy solution satisfies TV(u(t)) ≤ TV(u₀) for every time t.

**How the definition helps.** In the translation form, TV(u(t)) ≤ TV(u₀) is the L¹ contraction applied to u and its own shift (our own). The shift u(· + h, t) is the entropy solution with shifted data, because the flux does not depend on x (our own). The work sits in the L¹ contraction, from Kružkov's doubling of variables, and in the agreement of the two forms of total variation (our own).

**Paper or page:** [L¹-Contraction Property of Entropy Solutions for Scalar Conservation Laws with Minimal Regularity Assumptions on the Flux](https://arxiv.org/abs/2405.14565). It says: “In other words, the function t↦‖u(·,t)−ũ(·,t)‖L¹(ℝᵈ) is non-increasing on I outside a set of measure zero.”

**Sources:**

- [S. N. Kružkov, First order quasilinear equations in several independent variables, Math. USSR-Sbornik 10 (1970)](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### Oleinik's one-sided bound puts every entropy solution in BV immediately

**Remember:** A solution of uₜ + f(u)ₓ = 0 satisfies Oleinik's condition if u(x + z, t) − u(x, t) ≤ Cz/t for all z, t &gt; 0, allowing only downward jumps.

*Rules out counterexamples.* MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A solution of uₜ + f(u)ₓ = 0 satisfies Oleinik's condition if u(x+z, t) − u(x, t) ≤ Cz/t for all z &gt; 0 and t &gt; 0. So x ↦ u(x, t) − Cx/t is nonincreasing, and the solution can jump only downward.

**Problem.** For a uniformly convex flux, with f″ ≥ θ &gt; 0, and bounded initial data, the entropy solution satisfies Oleinik's condition. So at every positive time it has locally bounded total variation, even when the data have infinite total variation.

**How the definition helps.** On an interval of length ℓ, a nonincreasing function plus Cx/t has total variation at most 2Cℓ/t + 2‖u‖∞, so local bounded variation is immediate (our own). Convexity is needed, since for a linear flux f(u) = au the solution u₀(x − at) keeps any rough data (our own). The work moves into proving the bound, which comes from the Lax–Oleinik formula or from comparison with rarefaction waves (our own).

**Paper or page:** [A Note on L¹−contractive property of the solutions of the scalar conservation laws through the method by Lax-Oleĭnik](https://arxiv.org/abs/2306.17064). It says: “Furthermore, the function u satify the Oleĭnik-one-sided inequlaity mentioned in (OOS) i.e. u(x+z,t) − u(x,t) ≤ C(1+t⁻¹)z”

**Sources:**

- [O. A. Oleĭnik, Discontinuous solutions of non-linear differential equations, Amer. Math. Soc. Transl. (2) 26 (1963)](https://doi.org/10.1090/trans2/026/05)

### Relative entropy makes smooth solutions unique among entropy weak solutions

**Remember:** For a strictly convex entropy η, the relative entropy η(u\|v) = η(u) − η(v) − ∇η(v)(u − v) measures its gap above the tangent plane at v.

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 35B35. arXiv math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a strictly convex entropy η, the relative entropy is η(u\|v) = η(u) − η(v) − ∇η(v)(u − v), the gap between η and its tangent plane at v. It is comparable to \|u − v\|² on bounded sets, so it works as a squared distance.

**Problem.** Suppose a system of conservation laws has a strictly convex entropy. If a Lipschitz solution and a bounded entropy weak solution have the same initial data, they agree for as long as the Lipschitz solution exists.

**How the definition helps.** Removing the tangent plane removes every term linear in u − v, so the error terms are quadratic and bounded by C·η(u\|v) (our own). Here C depends on the Lipschitz norm of the smooth solution, and Gronwall's inequality bounds ∫η(u\|v) at time t by exp(Ct) times its initial value, which is zero (our own). This is the weak–strong uniqueness theorem of Dafermos and DiPerna (our own).

**Paper or page:** [Criteria on contractions for entropic discontinuities of systems of conservation laws](https://arxiv.org/abs/1505.02245). It says: “For any bounded set B⊂𝒰 and compact set Ω⊂𝒱, there exists C₁, C₂&gt;0 depending on B and Ω such that for any u∈B with v∈Ω, C₁\|u−v\|² ≤ η(u\|v) ≤ C₂\|u−v\|².”

**Sources:**

- [C. M. Dafermos, The second law of thermodynamics and stability, Arch. Ration. Mech. Anal. 70 (1979)](https://doi.org/10.1007/BF00250353)
- [R. J. DiPerna, Uniqueness of solutions to hyperbolic conservation laws, Indiana Univ. Math. J. 28 (1979)](https://doi.org/10.1512/iumj.1979.28.28011)

### Riemann invariants turn every 2×2 hyperbolic system into two transport equations

**Remember:** A k-Riemann invariant of uₜ + A(u)uₓ = 0 is a function wₖ whose gradient is a left eigenvector of A for the eigenvalue λₖ.

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 35L40. arXiv math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A k-Riemann invariant of uₜ + A(u)uₓ = 0 is a function wₖ whose gradient is a left eigenvector of A for the eigenvalue λₖ.

**Problem.** A strictly hyperbolic 2×2 system has, near each state, two Riemann invariants w₁ and w₂ that solve ∂ₜwₖ + λₖ ∂ₓwₖ = 0. So each wₖ is constant along the k-characteristics, as long as the solution stays smooth.

**How the definition helps.** Since ∇wₖ A = λₖ∇wₖ, the chain rule gives ∂ₜwₖ + λₖ∂ₓwₖ = ∇wₖ(uₜ + Auₓ) = 0 (our own). For two unknowns a Riemann invariant exists near each point, because a nonvanishing 1-form in the plane always has an integrating factor. For three or more unknowns, existence needs a Frobenius integrability condition, which usually fails (our own).

**Wikipedia:** [Riemann invariant](https://en.wikipedia.org/wiki/Riemann_invariant). It says: “Riemann invariants are constant along the characteristic curves of the partial differential equations where they obtain the name invariant.”

**Sources:**

- [P. D. Lax, Development of singularities of solutions of nonlinear hyperbolic partial differential equations, J. Math. Phys. 5 (1964)](https://doi.org/10.1063/1.1704154)

### Strict hyperbolicity makes the wave families smooth functions of the state

**Remember:** A system uₜ + f(u)ₓ = 0 is strictly hyperbolic if the Jacobian Df(u) has n distinct real eigenvalues λ₁(u) &lt; … &lt; λₙ(u) at every state u.

*Rules out counterexamples.* MSC 35L65 (Hyperbolic conservation laws), 35L40. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A system uₜ + f(u)ₓ = 0 is strictly hyperbolic if the Jacobian Df(u) has n distinct real eigenvalues λ₁(u) &lt; … &lt; λₙ(u) at every state.

**Problem.** For a strictly hyperbolic system with smooth flux, the eigenvalues of Df(u) are smooth functions of u, and near each state so are its unit eigenvectors. So the wave curves and wave speeds depend smoothly on the states.

**How the definition helps.** A simple root of the characteristic polynomial depends smoothly on the coefficients by the implicit function theorem, and so does its eigenvector (our own). For f(u₁, u₂) = (u₁²/2 − u₂²/2, −u₁u₂), the eigenvalues ±\|u\| meet and lose smoothness at u = 0, an umbilic point (our own). Around that point the unit eigenvectors turn by half a revolution, so they cannot be chosen continuously, and strict hyperbolicity excludes such points (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “If the matrix A has s distinct real eigenvalues, it follows that it is diagonalizable. In this case the system (∗) is called strictly hyperbolic.”

**Sources:** none listed.

### Testing the entropy inequality against constants gives the maximum principle

**Remember:** A Kružkov entropy solution of uₜ + div f(u) = 0 is a bounded weak solution with ∂ₜ\|u − k\| + div(sgn(u − k)(f(u) − f(k))) ≤ 0 for every k ∈ ℝ.

*True by definition.* MSC 35L65 (Hyperbolic conservation laws), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Kružkov entropy solution of uₜ + div f(u) = 0 is a bounded weak solution with ∂ₜ\|u − k\| + div(sgn(u − k)(f(u) − f(k))) ≤ 0 for every real constant k. Each constant is itself a solution, and the definition compares u with all of them.

**Problem.** If the initial data of a Kružkov entropy solution take values in \[a, b\], then the solution takes values in \[a, b\] at every later time.

**How the definition helps.** Constants are built into the definition, so the bound u ≤ b comes straight from the inequality with k = b, with no viscous approximation (our own). Adding the weak equation to it gives ∂ₜ(u − b)⁺ + div(1{u &gt; b}(f(u) − f(b))) ≤ 0, where (u − b)⁺ is the positive part (our own). Integrating over a cone that shrinks at the maximal speed of f′ keeps the integral of (u − b)⁺ at zero, and the bound by a is the same (our own).

**Paper or page:** [L¹-Contraction Property of Entropy Solutions for Scalar Conservation Laws with Minimal Regularity Assumptions on the Flux](https://arxiv.org/abs/2405.14565). It says: “Fix k₀∈ℝ and define functions η:ℝ→ℝ and q:ℝᵈ×ℝ→ℝᵈ as follows: η(k):=\|k−k₀\|, q(x,k):=sign(k−k₀)(f(x,k)−f(x,k₀)).”

**Sources:**

- [S. N. Kružkov, First order quasilinear equations in several independent variables, Math. USSR-Sbornik 10 (1970)](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### The Lax–Oleinik formula makes entropy solutions explicit for convex flux

**Remember:** For uniformly convex f and initial primitive U₀, the Lax–Oleinik solution is u(x,t) = (f\*)′((x − y)/t) at the y minimizing U₀(y) + t f\*((x − y)/t).

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 35F21. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a uniformly convex flux f with Legendre transform f\*, let y(x, t) minimise U₀(y) + t f\*((x − y)/t), where U₀ is a primitive of the initial data. The Lax–Oleinik solution is u(x, t) = (f\*)′((x − y(x, t))/t).

**Problem.** The Lax–Oleinik formula gives the unique entropy solution for bounded initial data. Because the minimiser y(x, t) is nondecreasing in x, the solution satisfies Oleinik's one-sided bound u(x + z, t) − u(x, t) ≤ Cz/t for z &gt; 0.

**How the definition helps.** The function (f\*)′ is increasing with Lipschitz constant C, and y(x, t) is nondecreasing in x, so u(x + z, t) − u(x, t) ≤ Cz/t, which is Oleinik's bound (our own). The minimiser is monotone because two optimal backward lines from different points cannot cross (our own). The work moves into proving that the formula gives the entropy solution (our own). That proof uses the Hopf–Lax formula for a primitive of u, which solves a Hamilton–Jacobi equation (our own).

**Paper or page:** [A Note on L¹−contractive property of the solutions of the scalar conservation laws through the method by Lax-Oleĭnik](https://arxiv.org/abs/2306.17064). It says: “The function u := ∂V/∂x is a weak solution to the PDE (SC1) and for t &gt; 0, the function y(x,t) = y₊(x,t), defined in (eq1011) satisfy, The mapping x ↦ y(x,t) is a non-decreasing function.”

**Sources:**

- [E. Hopf, The partial differential equation uₜ + uuₓ = μuₓₓ, Comm. Pure Appl. Math. 3 (1950)](https://doi.org/10.1002/cpa.3160030302)
- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### Genuine nonlinearity forces smooth solutions of 2×2 systems to break

**Remember:** A characteristic field is genuinely nonlinear when ∇λₖ · rₖ ≠ 0 everywhere, so its eigenvalue speed λₖ varies strictly along the eigenvector rₖ.

*Rules out counterexamples. Confidence: medium.* MSC 35L67 (Shocks and singularities for hyperbolic equations), 35B44, 35L65. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A characteristic field is genuinely nonlinear if ∇λₖ · rₖ ≠ 0 everywhere, so the characteristic speed λₖ changes strictly along the eigenvector rₖ. Then the speed of a wave depends on its size, so one part of a wave can catch up with another.

**Problem.** Take a strictly hyperbolic, genuinely nonlinear 2×2 system and C¹ initial data that differ from a constant state only on a bounded set, by a small nonzero amount. The C¹ solution then breaks down in finite time, while for a linear system it never does.

**How the definition helps.** Along a k-characteristic, a weighted derivative of the k-th Riemann invariant solves a Riccati equation q′ = −c q², and c ≠ 0 exactly because the field is genuinely nonlinear (our own). Compact support forces one Riemann invariant to have a derivative of the bad sign somewhere, and the Riccati equation then blows up in finite time (our own). If ∇λ · r = 0 then c = 0, and the derivative stays bounded, which is the case excluded by the definition (our own).

**Wikipedia:** [Burgers' equation](https://en.wikipedia.org/wiki/Burgers%27_equation). It says: “If the characteristics do intersect, then a classical solution to the PDE does not exist and leads to the formation of a shock wave.”

**Sources:**

- [P. D. Lax, Development of singularities of solutions of nonlinear hyperbolic partial differential equations, J. Math. Phys. 5 (1964)](https://doi.org/10.1063/1.1704154)
- [F. John, Formation of singularities in one-dimensional nonlinear wave propagation, Comm. Pure Appl. Math. 27 (1974)](https://doi.org/10.1002/cpa.3160270307)

### Lax's shock inequalities match the characteristic count to the jump conditions

**Remember:** A k-shock of speed s from uₗ to uᵣ is a Lax shock when λₖ(uᵣ) &lt; s &lt; λₖ(uₗ) and λₖ₋₁(uₗ) &lt; s &lt; λₖ₊₁(uᵣ), making k-characteristics enter from both sides.

*Rules out counterexamples. Confidence: medium.* MSC 35L67 (Shocks and singularities for hyperbolic equations), 35L65. arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A k-shock of speed s from uₗ to uᵣ is a Lax shock if λₖ(uᵣ) &lt; s &lt; λₖ(uₗ) and λₖ₋₁(uₗ) &lt; s &lt; λₖ₊₁(uᵣ). So k-characteristics enter the shock from both sides, and all other families cross it.

**Problem.** At a Lax k-shock of a strictly hyperbolic n × n system, n + 1 characteristics run into the shock. With the n Rankine–Hugoniot equations they fix both states and the speed, so the shock survives small piecewise smooth perturbations for a short time.

**How the definition helps.** Lax's inequalities say exactly which characteristics enter the shock: n − k + 1 from the left, where λⱼ(uₗ) &gt; s for j ≥ k, and k from the right (our own). At an expansive jump, with λₖ(uₗ) &lt; s &lt; λₖ(uᵣ), only n − 1 enter, and for one equation a rarefaction fan with the same end states also solves the problem (our own). The work moves into the stability theory of shock fronts, which Majda developed in several space dimensions (our own).

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “For physically real applications this means that the solution should satisfy the Lax entropy condition f′(w₂) &gt; uₛ &gt; f′(w₁)”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Comm. Pure Appl. Math. 10 (1957)](https://doi.org/10.1002/cpa.3160100406)

### The entropy condition picks the one physical shock solution

**Remember:** A Kružkov entropy solution is a bounded weak solution attaining initial data locally in L¹ with ∂ₜ\|u − k\| + div(sgn(u − k)(f(u) − f(k))) ≤ 0 distributionally for every k ∈ ℝ.

*Rules out counterexamples.* MSC 35L67 (Shocks and singularities for hyperbolic equations), 35L65, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Kružkov entropy solution of a scalar conservation law with flux f is a bounded weak solution whose distance \|u − k\| to every constant state k can only be dissipated. That is, it attains its initial data locally in L¹, and ∂ₜ\|u−k\| + div(sgn(u−k)(f(u)−f(k))) ≤ 0 in distributions for every real k.

**Problem.** For a smooth scalar flux in any dimension, every bounded measurable initial state on ℝᵈ has exactly one Kružkov entropy solution. For Burgers’ equation with rising step data, both a rarefaction fan and a moving jump satisfy the weak equation (our own).

**How the definition helps.** For Burgers’ rising step, any k strictly between the two states detects a violation at the moving jump, while the rarefaction fan satisfies every entropy inequality (our own). Kružkov’s existence and contraction theorem gives the general result (our own).

**Wikipedia:** [Rankine–Hugoniot conditions](https://en.wikipedia.org/wiki/Rankine%E2%80%93Hugoniot_conditions). It says: “a requirement for a unique single-valued solution is that the solution should satisfy the admissibility condition or entropy condition.”

**Sources:**

- [P. D. Lax, Hyperbolic systems of conservation laws II, Communications on Pure and Applied Mathematics 10 (1957) 537–566](https://doi.org/10.1002/cpa.3160100406)
- [S. N. Kružkov, First order quasilinear equations in several independent variables, Mathematics of the USSR-Sbornik 10 (1970) 217–243](https://doi.org/10.1070/SM1970v010n02ABEH002156)

### Weak conservation determines shock speed

**Remember:** A locally bounded u solves uₜ + f(u)ₓ = 0 weakly if ∫∫(uφₜ + f(u)φₓ) dx dt = 0 for every smooth compactly supported test function φ.

*True by definition.* MSC 35L67 (Shocks and singularities for hyperbolic equations), 76L05. arXiv math.AP, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A locally bounded u solves uₜ + f(u)ₓ = 0 weakly if ∫∫(uφₜ + f(u)φₓ) dx dt = 0 for every smooth compactly supported test φ. Smooth pieces satisfy the equation classically, so any mismatch can only sit on a jump.

**Problem.** Suppose a bounded weak solution of a one-dimensional conservation law jumps across a smooth moving interface and is smooth up to each side. The interface speed times the state jump equals the flux jump.

**How the definition helps.** Integrating by parts on each side of the interface leaves only one boundary term against φ: the flux jump minus the speed times the state jump (our own proof). It vanishes for every φ, so that coefficient is zero, with jumps taken as right value minus left value.

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707v1). It says: “Then the left and right states u⁻, u⁺ and the speed λ satisfy the Rankine-Hugoniot equations”

**Sources:**

- [Alberto Bressan, One Dimensional Hyperbolic Conservation Laws: Past and Future.](https://arxiv.org/abs/2310.16707v1)

### Krein–Rutman gives non-symmetric elliptic operators a positive principal eigenfunction

**Remember:** For a non-symmetric Dirichlet elliptic operator L, the principal eigenvalue is λ₁ = 1/r(T) − M using the spectral radius of T = (L + M)⁻¹ for large M.

*Makes the theorem clean to state or prove.* MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 47B65. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The principal eigenvalue of a non-symmetric elliptic operator L with Dirichlet conditions is defined as λ₁ = 1/r(T) − M. Here T = (L + M)⁻¹, r(T) is the spectral radius of T, and M is a large constant. This definition needs no symmetry, which the min–max definition does.

**Problem.** Let L be uniformly elliptic in non-divergence form, with smooth coefficients on a smooth bounded domain. Then its principal eigenvalue λ₁ is a simple real Dirichlet eigenvalue, and its eigenfunction is positive inside the domain.

**How the definition helps.** Elliptic regularity makes T compact, and the strong maximum principle and Hopf lemma make it send nonzero nonnegative functions to positive ones. So the Krein–Rutman theorem makes r(T) an eigenvalue of T with a positive eigenfunction, and Tu = r(T)u turns into Lu = λ₁u (our own). The strong form of Krein–Rutman for such strongly positive operators also makes this eigenvalue simple (our own).

**Wikipedia:** [Krein–Rutman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Rutman_theorem). It says: “Then r(T) is an eigenvalue of T with positive eigenvector, meaning that there exists u∈K∖{0} such that T(u)=r(T)u.”

**Sources:** none listed.

### Min–max eigenvalues give Courant's bound on nodal domains

**Remember:** The k-th Dirichlet eigenvalue λₖ is the infimum of the maximum Rayleigh quotient ∫\|∇u\|²/∫u² over k-dimensional spaces of zero-boundary finite-energy functions.

*True by definition.* MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 35B05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The k-th Dirichlet eigenvalue λₖ is defined as a min–max value, not by listing the spectrum of the operator. It is the least L for which some k-dimensional space of finite-energy functions with zero boundary values has all Rayleigh quotients ∫\|∇u\|²/∫u² at most L. A nodal domain of an eigenfunction is a connected component of the set where it is not zero.

**Problem.** On a bounded connected open set, every Dirichlet eigenfunction with eigenvalue λₖ has at most k nodal domains. The same holds for Neumann eigenfunctions on a bounded connected Lipschitz domain.

**How the definition helps.** Min–max makes every function with quotient at most λₖ that is orthogonal to the first k − 1 eigenfunctions an eigenfunction itself (our own). With k + 1 nodal domains, the restrictions to k of them would give such a function that vanishes on the last domain (our own). Unique continuation forbids an eigenfunction that vanishes on an open set, and that theorem holds the real work (our own).

**Paper or page:** [Higher Cheeger ratios of features in Laplace-Beltrami eigenfunctions](https://arxiv.org/abs/2308.04850). It says: “Let (M,g,μ) be a weighted manifold. Then the kth Neumann or Dirichlet eigenfunction u<sub>k</sub> of Δ\_μ on M has at most k nodal domains.”

**Sources:** none listed.

### Zero boundary values make every bounded open set's Dirichlet spectrum discrete

**Remember:** The Dirichlet Laplacian on an open set Ω uses the energy ∫\|∇u\|² on H¹₀(Ω), the closure of smooth compactly supported functions extending by zero.

*Rules out counterexamples.* MSC 35P05 (General topics in linear spectral theory for PDEs), 35P15, 46E35. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Dirichlet Laplacian on an open set Ω uses the energy ∫\|∇u\|² on H¹₀(Ω), the closure of smooth compactly supported functions. Every function in H¹₀(Ω) extends by zero to a finite-energy function on a large ball.

**Problem.** For every bounded open set Ω ⊂ ℝⁿ, however rough its boundary, the Dirichlet Laplacian has purely discrete spectrum. The Neumann Laplacian on a bounded open set can have essential spectrum, a part that is not isolated eigenvalues of finite multiplicity.

**How the definition helps.** Extension by zero puts H¹₀(Ω) inside H¹₀ of a ball, and Rellich's theorem makes that space embed compactly into L² (our own). The quoted lemma turns this compact embedding into discrete spectrum. Neumann functions have no such extension, and bounded rooms-and-passages domains, chains of shrinking rooms joined by thin passages, have essential Neumann spectrum (Hempel, Seco and Simon).

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “On the other hand, for the Neumann Laplacian there is an essential spectrum unless cusps shrinks at infinity faster than the negative exponent (so the finiteness of the volume is not sufficient).”

**Paper or page:** [Pleijel nodal domain theorem in non-smooth setting](https://arxiv.org/abs/2307.13983). It says: “Let us suppose that W<sup>1,2</sup><sub>0</sub>(Ω)↪︎L²(Ω) with compact inclusion. Then −Δ<sub>D</sub> has discrete spectrum, i.e. the eigenvalues form a diverging sequence (counted with multiplicity)”

**Sources:**

- [R. Hempel, L. A. Seco and B. Simon, The essential spectrum of Neumann Laplacians on some bounded singular domains, Journal of Functional Analysis 102 (1991)](https://doi.org/10.1016/0022-1236(91)90130-w)

### Cheeger's constant bounds the first Dirichlet eigenvalue from below

**Remember:** The Cheeger constant h(Ω) of a bounded domain Ω is the infimum of boundary area \|∂A\| over volume \|A\| for smooth sets A with closure inside Ω.

*Makes the theorem clean to state or prove.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 58J50, 49Q20. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Cheeger constant h(Ω) of a bounded domain is the infimum of \|∂A\|/\|A\| over smooth sets A whose closure lies in Ω. Here \|∂A\| is the area of the boundary of A and \|A\| is its volume. So every such set satisfies \|∂A\| ≥ h(Ω)\|A\|.

**Problem.** For every bounded domain Ω ⊂ ℝⁿ, the first Dirichlet eigenvalue satisfies λ₁(Ω) ≥ h(Ω)²/4.

**How the definition helps.** Almost every set {v &gt; t} is admissible, so the coarea formula and the definition give ∫\|∇v\| ≥ h∫v for smooth compactly supported v ≥ 0 (our own). Take v = u², so ∫\|∇v\| = 2∫\|u\|\|∇u\| ≤ 2‖u‖‖∇u‖ by Cauchy–Schwarz, where ‖·‖ is the L² norm (our own). Dividing by ∫u² gives λ₁ ≥ h²/4, so the only real work is the coarea formula (our own).

**Wikipedia:** [Cheeger constant](https://en.wikipedia.org/wiki/Cheeger_constant). It says: “Jeff Cheeger proved a lower bound for the smallest positive eigenvalue λ₁(M) of the Laplacian on M in term of what is now called the Cheeger isoperimetric constant h(M):”

**Sources:**

- [J. Cheeger, A lower bound for the smallest eigenvalue of the Laplacian, in Problems in Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400869312-013)

### Compactly supported test functions make eigenvalues continuous along increasing unions

**Remember:** The Dirichlet eigenvalues λₖ(Ω) of an open set are min–max values of the Rayleigh quotient over spaces of smooth compactly supported functions in Ω, matching H¹₀(Ω) by density.

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49R05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The Dirichlet eigenvalues λₖ(Ω) of an open set are min–max values of the Rayleigh quotient over spaces of smooth functions with compact support in Ω. By density, these give the same values as the full space H¹₀(Ω).

**Problem.** If Ω₁ ⊂ Ω₂ ⊂ … are open sets with bounded union Ω, then λₖ(Ωₘ) decreases to λₖ(Ω) as m → ∞, for every k.

**How the definition helps.** Take a k-dimensional space of compactly supported functions with every quotient below λₖ(Ω) + ε (our own). The union of the supports is compact, so it lies in one Ωₘ, which gives λₖ(Ωₘ) ≤ λₖ(Ω) + ε (our own). Growth of the domains gives the reverse inequality λₖ(Ωₘ) ≥ λₖ(Ω) (our own).

**Wikipedia:** [Dirichlet eigenvalue](https://en.wikipedia.org/wiki/Dirichlet_eigenvalue). It says: “the infimum is taken over all u of compact support that do not vanish identically in Ω. By a density argument, this infimum agrees with that taken over nonzero u∈H¹₀(Ω).”

**Sources:** none listed.

### Min–max values show slowly decaying wells have infinitely many bound states

**Remember:** The n-th min–max value of a bounded-below self-adjoint operator is the infimum, over n-dimensional trial spaces, of the largest Rayleigh quotient on the space.

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 81Q10, 35J10. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a self-adjoint operator bounded below, the n-th min–max value is the infimum, over n-dimensional trial spaces, of the largest Rayleigh quotient on the space. It equals the n-th eigenvalue below the essential spectrum, or the bottom of the essential spectrum when such eigenvalues run out.

**Problem.** Let V on ℝⁿ be bounded and tend to 0 at infinity, with V(x) ≤ −c/\|x\|ᵅ for large \|x\|, where c &gt; 0 and 0 &lt; α &lt; 2. Then −Δ + V has infinitely many negative eigenvalues, also called bound states.

**How the definition helps.** As min–max values, eigenvalues fall below 0, the bottom of the essential spectrum, once n disjointly supported trial functions have negative energy (our own). A bump on the annulus between radii R and 2R has kinetic energy of order Rⁿ⁻² and potential energy below −c′Rⁿ⁻ᵅ (our own). Since α &lt; 2 the potential wins for large R, and Weyl's theorem that the essential spectrum is \[0, ∞) carries the real work (our own).

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “If we only have N eigenvalues and hence run out of eigenvalues, then we let E<sub>n</sub>:=inf σ<sub>ess</sub>(A) (the bottom of the essential spectrum) for n&gt;N, and the above statement holds after replacing min-max with inf-sup.”

**Sources:** none listed.

### Nodal domains of the second eigenfunction give the Krahn–Szegő inequality

**Remember:** A nodal domain is a connected component where an eigenfunction is nonzero, and λ₁(D) minimizes ∫\|∇u\|²/∫u² over nonzero finite-energy zero-boundary u in H¹₀(D).

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49R05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A nodal domain of an eigenfunction is a connected component of the open set where the eigenfunction is not zero. For any open set D, λ₁(D) is the least Rayleigh quotient ∫\|∇u\|²/∫u² over nonzero u in H¹₀(D). Here H¹₀(D) holds the finite-energy functions with zero boundary values, and D needs no smooth boundary.

**Problem.** For a bounded connected open set Ω ⊂ ℝⁿ, the second Dirichlet eigenvalue λ₂(Ω) is at least λ₁ of a ball of volume \|Ω\|/2. Two equal balls joined by thinner and thinner tubes show that the constant is sharp.

**How the definition helps.** A second eigenfunction is orthogonal to the positive first eigenfunction, so it changes sign and has at least two nodal domains (our own). On each nodal domain D it is a test function in H¹₀(D) with Rayleigh quotient λ₂(Ω), so λ₁(D) ≤ λ₂(Ω). The Faber–Krahn inequality says that a ball has the least λ₁ among open sets of equal volume, and smaller balls have larger λ₁ (our own). Some nodal domain D has volume at most \|Ω\|/2, so λ₁(D) is at least λ₁ of a ball of volume \|Ω\|/2 (our own).

**Paper or page:** [Pleijel nodal domain theorem in non-smooth setting](https://arxiv.org/abs/2307.13983). It says: “If Ω ⊂ U is a nodal domain of (the continuous representative of) f, then Ω is open in X and it holds λ₁(Ω) ≤ λ = ∫\_Ω\|Df\|² dm / ∫\_Ω f² dm.”

**Sources:** none listed.

### Packing copies into a cube proves Pólya's bound for tiling domains

**Remember:** The counting function N(Ω, λ) is the largest dimension of a subspace of H¹₀(Ω) on which the Rayleigh quotient ∫\|∇u\|²/∫u² stays below λ.

*True by definition. Confidence: medium.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 35P20. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The counting function N(Ω, λ) is the largest dimension of a subspace of H¹₀(Ω) on which the Rayleigh quotient ∫\|∇u\|²/∫u² stays below λ. Here Ω is an open set, and H¹₀(Ω) holds the finite-energy functions with zero boundary values. By the min–max theorem, N(Ω, λ) is the number of Dirichlet eigenvalues of Ω below λ.

**Problem.** Let congruent copies of a bounded domain Ω tile ℝⁿ, and let ωₙ be the volume of the unit ball. Then N(Ω, λ) ≤ (2π)⁻ⁿωₙ\|Ω\|λⁿᐟ² for every λ &gt; 0, so every Dirichlet eigenvalue of Ω is at least its Weyl prediction.

**How the definition helps.** Test functions on disjoint copies of Ω extend by zero and stay orthogonal in both integrals (our own). So m disjoint copies of Ω inside a large cube Q give N(Q, λ) ≥ m·N(Ω, λ) (our own). The count of the cube is a lattice-point count with leading term (2π)⁻ⁿωₙ\|Q\|λⁿᐟ² (our own). As Q grows at fixed λ, the copies fill Q up to a boundary layer, so m\|Ω\|/\|Q\| tends to 1 and the bound follows (our own).

**Paper or page:** [Improved Berezin-Li-Yau inequality and Kröger inequality and consequences](https://arxiv.org/abs/2507.20330). It says: “Let Ω be a bounded open set in ℝⁿ, n≥3. Then there exist infinitely many eigenvalues {λ<sub>k<sub>j</sub></sub>} satisfying Pólya’s conjecture, i.e., \|Ω\|\|ω(n)\|/(2π)ⁿ λ<sub>k<sub>j</sub></sub><sup>n/2</sup> ≥ k<sub>j</sub>.”

**Sources:**

- [G. Pólya, On the eigenvalues of vibrating membranes, Proceedings of the London Mathematical Society 11 (1961)](https://doi.org/10.1112/plms/s3-11.1.419)

### Robin eigenvalues rise with the boundary parameter toward the Dirichlet value

**Remember:** On a bounded smooth domain Ω, the first Robin eigenvalue λ₁(β) for ∂ₙu + βu = 0 with β &gt; 0 minimizes (∫\|∇u\|² + β∫<sub>∂Ω</sub> u²)/∫u² over nonzero u in H¹(Ω).

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 35J25. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Robin boundary condition with parameter β &gt; 0 is ∂ₙu + βu = 0, where ∂ₙu is the outward normal derivative. The Robin quotient of a nonzero u in H¹(Ω) is (∫\|∇u\|² + β∫u² over ∂Ω)/∫u². The first Robin eigenvalue λ₁(β) of a bounded smooth domain Ω is the least value of this quotient.

**Problem.** On a bounded smooth domain, the first Robin eigenvalue λ₁(β) increases in β &gt; 0 and tends to the first Dirichlet eigenvalue as β → ∞.

**How the definition helps.** For each fixed u the Robin quotient rises with β, so its least value λ₁(β) also rises with β (our own). Testing with the Dirichlet eigenfunction bounds λ₁(β) by the Dirichlet value, so a weak H¹ limit of eigenfunctions has zero boundary values (our own). Lower semicontinuity of the energy then gives the Dirichlet value as the limit (our own).

**Paper or page:** [A Faber-Krahn inequality for the Laplacian with drift under Robin boundary condition](https://arxiv.org/abs/2405.12148). It says: “Then the map β ↦ λ₁<sup>β</sup>(Ω,v) is increasing in (0,+∞). Furthermore, lim<sub>β→+∞</sub> λ₁<sup>β</sup>(Ω,v)=λ₁<sup>D</sup>(Ω,v).”

**Sources:** none listed.

### The Birman–Schwinger operator bounds the number of bound states

**Remember:** For a potential V ≥ 0 and energy E &lt; 0, the Birman–Schwinger operator is K(E) = √V (−Δ − E)⁻¹ √V, where √V acts by multiplication.

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 81Q10, 35J10. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a potential V ≥ 0 and a number E &lt; 0, the Birman–Schwinger operator is K(E) = √V (−Δ − E)⁻¹ √V. Here √V acts by multiplication.

**Problem.** In ℝ³, the number of negative eigenvalues of −Δ − V, with V ≥ 0, is at most 1/(16π²) times ∫∫V(x)V(y)/\|x − y\|² dx dy.

**How the definition helps.** The Birman–Schwinger principle says that −Δ − V has as many eigenvalues below E as K(E) has above 1 (our own). K(E) is compact, and the number of its eigenvalues above 1 is at most its squared Hilbert–Schmidt norm (our own). In ℝ³, (−Δ − E)⁻¹ has a kernel below 1/(4π\|x − y\|), which bounds that norm by the stated integral for all E &lt; 0 (our own). Letting E rise to 0 counts every negative eigenvalue (our own).

**Wikipedia:** [Birman–Schwinger principle](https://en.wikipedia.org/wiki/Birman%E2%80%93Schwinger_principle). It says: “Computing the Hilbert–Schmidt norm of K\_λ, Birman and Schwinger independently proved the bound”

**Sources:**

- [J. Schwinger, On the bound states of a given potential, Proceedings of the National Academy of Sciences 47 (1961)](https://doi.org/10.1073/pnas.47.1.122)

### Variational Dirichlet eigenvalues cannot rise when the domain grows

**Remember:** The k-th Dirichlet eigenvalue of a bounded open set Ω is the least max of ∫\|∇u\|²/∫\|u\|² over k-dimensional subspaces of H¹₀(Ω).

*True by definition. Confidence: medium.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49R05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The k-th Dirichlet eigenvalue of a bounded open set Ω is a min–max of the Rayleigh quotient ∫\|∇u\|²/∫\|u\|². It is the least, over k-dimensional subspaces S of H¹₀(Ω), of the largest quotient on S. Here H¹₀(Ω) is the closure of the smooth compactly supported functions in the Sobolev space H¹.

**Problem.** Let Ω ⊂ Ω′ be nonempty bounded open sets. For every k ≥ 1, the k-th Dirichlet eigenvalue on Ω′ is at most the k-th on Ω.

**How the definition helps.** Extension by zero puts H¹₀(Ω) inside H¹₀(Ω′) and keeps both integrals (our own). So every k-dimensional subspace for Ω is also one for Ω′, and the minimum can only drop (our own). The min-max theorem, with the compact inclusion of H¹₀ into the square-integrable functions, identifies these minima with the eigenvalues.

**Wikipedia:** [Dirichlet eigenvalue](https://en.wikipedia.org/wiki/Dirichlet_eigenvalue). It says: “the first eigenvalue λ₁ minimizes the Dirichlet energy.”

**Sources:** none listed.

### Variational eigenvalues bound Neumann values by matching Dirichlet values

**Remember:** On a bounded Lipschitz domain Ω, the k-th Neumann eigenvalue minimizes the max of ∫\|∇u\|²/∫\|u\|² over k-dimensional subspaces of H¹(Ω), whereas Dirichlet restricts to H¹₀(Ω).

*True by definition. Confidence: medium.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49R05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a bounded Lipschitz domain Ω, the k-th Neumann eigenvalue is a min–max of the Rayleigh quotient ∫\|∇u\|²/∫\|u\|². It is the least, over k-dimensional subspaces of H¹(Ω), of the largest quotient on the subspace. The k-th Dirichlet eigenvalue uses only the subspaces of the smaller space H¹₀(Ω), the H¹ closure of smooth compactly supported functions.

**Problem.** On a bounded Lipschitz domain, the k-th Neumann eigenvalue is at most the k-th Dirichlet eigenvalue for each k ≥ 1, counting multiplicities.

**How the definition helps.** The Neumann minimum runs over more subspaces, so it cannot be larger (our own). The min-max theorem identifies both minima with eigenvalues, using the compact inclusion of H¹ into the square-integrable functions that the Lipschitz boundary provides.

**Wikipedia:** [Dirichlet eigenvalue](https://en.wikipedia.org/wiki/Dirichlet_eigenvalue). It says: “Dirichlet eigenvalues are contrasted with Neumann eigenvalues: eigenvalues for the corresponding Neumann problem.”

**Sources:** none listed.

### Variational Schrödinger eigenvalues cannot fall when the potential rises

**Remember:** For a bounded real potential V on a nonempty bounded open set Ω, the k-th Dirichlet eigenvalue is the least max of ∫(\|∇u\|² + V\|u\|²)/∫\|u\|² over k-dimensional subspaces of H¹₀(Ω).

*True by definition. Confidence: medium.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 35J10. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let V be a bounded real potential on a nonempty bounded open set Ω. The k-th Dirichlet eigenvalue for V is a min–max of the energy quotient ∫(\|∇u\|² + V\|u\|²)/∫\|u\|². It is the least, over k-dimensional subspaces S of the Sobolev space H¹₀(Ω), of the largest quotient on S.

**Problem.** Let V and W be bounded real potentials with V ≤ W almost everywhere. Then each Dirichlet eigenvalue for V is at most the matching eigenvalue for W.

**How the definition helps.** V ≤ W makes every energy quotient for V at most the one for W, because the potential enters with the weight \|u\|² ≥ 0 (our own proof). Taking a maximum and then a minimum keeps that order (our own proof). The min-max theorem, with the compact inclusion of H¹₀ into the square-integrable functions, identifies these values with the eigenvalues.

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “The min-max theorem also applies to (possibly unbounded) self-adjoint operators.”

**Sources:** none listed.

### Dirichlet–Neumann bracketing on cubes proves Weyl's law

**Remember:** The counting function N(λ) of a test space, H¹₀ for Dirichlet or H¹ for Neumann, is the largest dimension of a subspace where ∫\|∇u\|²/∫u² stays below λ.

*True by definition.* MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 35P15. arXiv math.SP, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The counting function N(λ) of a test space is the largest dimension of a subspace on which the Rayleigh quotient ∫\|∇u\|²/∫u² stays below λ. The Dirichlet count of an open set uses the test space H¹₀, and the Neumann count uses H¹. By the min–max theorem, each count is the number of eigenvalues below λ.

**Problem.** Let Ω ⊂ ℝⁿ be a bounded open set whose boundary has volume zero. Then the Dirichlet count N(λ), divided by λⁿᐟ², tends to (2π)⁻ⁿωₙ\|Ω\| as λ → ∞, where ωₙ is the volume of the unit ball.

**How the definition helps.** A larger test space can only raise the count, and the count of a union of disjoint cubes is the sum of their counts (our own). Dirichlet functions on inner cubes extend by zero into Ω, and functions in H¹₀(Ω) restrict to Neumann test functions on outer cubes (our own). So N(λ) lies between the summed Dirichlet counts of the inner cubes and the summed Neumann counts of the outer cubes (our own). Both cube counts are lattice-point counts with the same leading term, and the zero-volume boundary lets both total volumes tend to \|Ω\| (our own).

**Wikipedia:** [Weyl law](https://en.wikipedia.org/wiki/Weyl_law). It says: “In 1912 he provided a new proof based on variational methods.”

**Sources:**

- [H. Weyl, Das asymptotische Verteilungsgesetz der Eigenwerte linearer partieller Differentialgleichungen, Mathematische Annalen 71 (1912)](https://doi.org/10.1007/BF01456804)

### Variational first eigenvalues of nodal domains give Pleijel's bound

**Remember:** A nodal domain is a connected component where an eigenfunction is nonzero, and λ₁(D) minimizes ∫\|∇u\|²/∫u² over nonzero zero-boundary finite-energy functions in H¹₀(D).

*True by definition.* MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 35P15, 35B05. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A nodal domain of an eigenfunction is a connected component of the open set where the eigenfunction is not zero. For any open set D, λ₁(D) is the least Rayleigh quotient ∫\|∇u\|²/∫u² over nonzero u in H¹₀(D). Here H¹₀(D) holds the finite-energy functions with zero boundary values, and D needs no smooth boundary.

**Problem.** On a bounded open set in the plane, an eigenfunction for λₖ has at most about 0.69k nodal domains for large k. Precisely, the limsup of that number divided by k is at most 4/j², where j ≈ 2.405 is the first zero of the Bessel function J₀.

**How the definition helps.** Restricted to a nodal domain D, an eigenfunction for λₖ is a test function in H¹₀(D), so λ₁(D) ≤ λₖ. The Faber–Krahn inequality λ₁(D) ≥ πj²/\|D\| then gives \|D\| ≥ πj²/λₖ for every nodal domain, however rough (our own). Adding over the nodal domains bounds their number by \|Ω\|λₖ/(πj²), and Weyl's law λₖ ∼ 4πk/\|Ω\| gives 4k/j² (our own). The real work sits in Faber–Krahn and Weyl's law, while the variational definition removes any need for smooth nodal lines (our own).

**Paper or page:** [Pleijel nodal domain theorem in non-smooth setting](https://arxiv.org/abs/2307.13983). It says: “In particular, for every k ∈ ℕ large enough every Dirichlet (resp. Neumann) eigenfunction of eigenvalue λ<sub>k</sub><sup>D</sup>(Ω) (resp. λ<sub>k</sub><sup>N</sup>(Ω)) in any Ω bounded open set (resp. uniform domain) has less than k nodal domains.”

**Sources:**

- [Å. Pleijel, Remarks on Courant's nodal line theorem, Communications on Pure and Applied Mathematics 9 (1956)](https://doi.org/10.1002/cpa.3160090324)

### Divergence-free test fields hand the pressure to de Rham's theorem

**Remember:** A weak solution of incompressible Navier–Stokes or Euler flow satisfies the momentum equation tested against smooth, compactly supported, divergence-free fields, dropping pressure.

*True by definition.* MSC 35Q30 (Navier-Stokes equations), 35D30, 76D05. arXiv math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A weak solution of incompressible Navier–Stokes or Euler flow need only satisfy the momentum equation after integration against smooth, compactly supported, divergence-free test fields. Every gradient integrates to zero against such fields, so the pressure is absent from the definition.

**Problem.** On a connected domain, every weak solution in this sense has a pressure distribution p that makes the full momentum equation hold. This pressure is unique up to a function of time.

**How the definition helps.** After integrating in time, the momentum equation without the pressure leaves a distribution G that vanishes on every divergence-free test field (our own). De Rham's theorem says exactly that such a G is a gradient, so the weaker definition loses nothing (our own). The work moves into de Rham's theorem, whose proof uses the Poincaré lemma for currents or the Nečas inequality (our own).

**Paper or page:** [On the existence of distributional potentials](https://arxiv.org/abs/2102.09976). It says: “Let G=(G₁,…,Gₙ)∈𝒟′(Ω)ⁿ, and suppose that ⟨G,φ⟩=0 (φ∈𝒟(Ω)ⁿ, div φ=0). Then there exists a distribution F∈𝒟′(Ω) such that grad F=G.”

**Sources:** none listed.

### The Leray projection removes pressure

**Remember:** On a torus, the Leray projection is the orthogonal projection of square-integrable vector fields onto the divergence-free ones, erasing every gradient.

*True by definition.* MSC 35Q30 (Navier-Stokes equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a torus, the Leray projection is the orthogonal projection of square-integrable vector fields onto the divergence-free ones. It removes every gradient, because integration by parts makes each periodic gradient orthogonal to each divergence-free field.

**Problem.** For smooth periodic incompressible Navier–Stokes flow, adding a periodic gradient ∇φ to the force preserves the velocity when pressure changes from p to p+φ.

**How the definition helps.** Applying the projection to the momentum equation removes both ∇p and the added ∇φ, so the velocity equation does not change (our own). The Helmholtz decomposition then recovers the new pressure p + φ from the removed gradient part.

**Wikipedia:** [Leray projection](https://en.wikipedia.org/wiki/Leray_projection). It says: “The pressure and the divergence free condition are "projected away".”

**Sources:** none listed.

### Bounded vorticity gives unique global weak solutions of two-dimensional Euler

**Remember:** A Yudovich solution of two-dimensional Euler flow is a weak solution whose vorticity, the curl of the velocity, stays bounded.

*Makes the theorem clean to state or prove.* MSC 35Q31 (Euler equations), 76B03, 35A02. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Yudovich solution of two-dimensional Euler flow is a weak solution whose vorticity, the curl of the velocity, stays bounded.

**Problem.** For every initial velocity in H¹(ℝ²) with bounded vorticity, planar Euler flow has exactly one global weak solution that stays in H¹ with bounded vorticity. Each Lᵖ norm of its vorticity stays at most its initial value.

**How the definition helps.** Bounded vorticity makes the velocity u log-Lipschitz: \|u(x) − u(y)\| ≤ C\|x − y\| log(1/\|x − y\|) for nearby points x and y (our own). The modulus r log(1/r) satisfies Osgood's condition, so particle paths are unique (our own). An energy estimate for the difference of two solutions uses Lᵖ bounds on ∇u that grow like p, and closes after optimizing p (our own). Existence follows because smooth approximations keep their vorticity bounds (our own).

**Paper or page:** [Stability analysis of two-dimensional ideal flows with applications to viscous fluids and plasmas](https://arxiv.org/abs/2305.10148). It says: “there is a unique solution u<sup>ε</sup> to (Euler\*) on \[0,T\] enjoying the bounds u<sup>ε</sup> ∈ C(\[0,T\]; H¹(ℝ²)), curl u<sup>ε</sup> ∈ L∞(\[0,T\]; L∞(ℝ²)), uniformly in ε.”

**Sources:**

- [V. I. Yudovich, Non-stationary flow of an ideal incompressible liquid, USSR Computational Mathematics and Mathematical Physics 3 (1963), 1407–1456](https://doi.org/10.1016/0041-5553(63)90247-7)

### Weak transport conserves mass

**Remember:** A bounded density ρ is a weak transport solution if ∫₀ᵀ∫ρ(∂ₜφ + b·∇φ) dx dt + ∫ρ₀φ(·,0) dx = 0 for all smooth periodic test functions φ vanishing near T.

*True by definition.* MSC 35Q49 (Transport equations), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let b be a velocity field and ρ₀ an initial density on the torus. A bounded density ρ is a weak solution of the transport equation when ∫₀ᵀ∫ρ(∂ₜφ + b·∇φ) dx dt + ∫ρ₀φ(·,0) dx = 0 for every test function φ. A test function is smooth, periodic in space, and zero for times near T.

**Problem.** On a torus, let an integrable, divergence-free velocity transport a bounded initial density. Every bounded weak solution preserves its initial mass for almost every time.

**How the definition helps.** A test function φ(x,t) = χ(t) that is constant in space has b·∇φ = 0, so the identity involves only the total mass (our own proof). It says that the total mass has zero time derivative in the distributional sense and starts at the initial mass. So the mass is constant for almost every time.

**Paper or page:** [Non-Uniqueness and Inadmissibility of the Vanishing Viscosity Limit of the Passive Scalar Transport Equation](https://arxiv.org/abs/2307.00809v4). It says: “(Conservation of Mass) \\quad \\int\_{\\mathbb{T}<sup>d}</sup> f(\\cdot,t)\\,dx = \\int\_{\\mathbb{T}<sup>d}</sup> f<sub>0</sub>\\,dx .”

**Sources:**

- [Lucas Huysmans, Edriss S. Titi. Non-Uniqueness and Inadmissibility of the Vanishing Viscosity Limit of the Passive Scalar Transport Equation. 2307.00809v4](https://arxiv.org/abs/2307.00809v4)

### The Lax form of the Korteweg–de Vries equation keeps Schrödinger eigenvalues constant

**Remember:** A Lax pair (L, B) turns an evolution equation into dL/dt = BL − LB; for KdV, L = −∂ₓ² + u is the Schrödinger operator and B is third-order skew-adjoint.

*True by definition.* MSC 35Q53 (KdV equations (Korteweg-de Vries equations)), 37K10. arXiv math.AP, nlin.SI. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lax pair for an evolution equation is a pair of operators L and B, built from the solution u. The equation must be equivalent to the Lax equation dL/dt = \[B, L\], where \[B, L\] = BL − LB. For the Korteweg–de Vries equation (KdV), L = −∂ₓ² + u is the Schrödinger operator with potential u, and B is a third-order skew-adjoint operator.

**Problem.** If u solves KdV, the eigenvalues of −∂ₓ² + u(t) do not depend on t. For ∂ₜu − 6u∂ₓu + ∂ₓ³u = 0, the soliton −2κ² sech²(κ(x − 4κ²t)) has the single eigenvalue −κ², which fixes its speed 4κ².

**How the definition helps.** The Lax equation gives L(t) = U(t)L(0)U(t)⁻¹, where dU/dt = BU, and U(t) is unitary because B is skew-adjoint (our own). Unitarily equivalent operators have the same eigenvalues, so the eigenvalues of L(t) stay fixed (our own). The work goes into choosing B so that \[B, L\] is multiplication by a function, which makes the Lax equation equal to KdV (our own).

**Wikipedia:** [Korteweg–De Vries equation](https://en.wikipedia.org/wiki/Korteweg%E2%80%93De_Vries_equation). It says: “It can be shown that due to this Lax formulation that in fact the eigenvalues do not depend on t.”

**Sources:**

- [P. D. Lax, Integrals of nonlinear equations of evolution and solitary waves, Comm. Pure Appl. Math. 21 (1968) 467–490](https://doi.org/10.1002/cpa.3160210503)

### Admissible exponent pairs give one Strichartz estimate on every scale-invariant norm

**Remember:** A pair (q, r) with 2 ≤ q, r ≤ ∞ is Schrödinger-admissible in dimension d when 2/q + d/r = d/2 and (q, r, d) ≠ (2, ∞, 2), pairing L<sup>q</sup> in time with L<sup>r</sup> in space.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35Q41, 42B37. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Take exponents q and r with 2 ≤ q, r ≤ ∞. The pair (q, r) is Schrödinger-admissible in dimension d when 2/q + d/r = d/2 and (q, r, d) ≠ (2, ∞, 2). The mixed norm for (q, r) of a function u(t, x) is the L<sup>q</sup> norm in time of its Lʳ norm in space.

**Problem.** For every admissible pair (q, r), the mixed norm of the free Schrödinger wave with data u₀ is at most C‖u₀‖ in L². The solution of the forced equation with zero data obeys the matching estimate for any two admissible pairs, with dual exponents on the forcing.

**How the definition helps.** Under the scaling of free waves, the mixed norm scales like the L² norm of the data exactly when 2/q + d/r = d/2 (our own). So no such estimate can hold off this line, and the definition names exactly the candidates (our own). On the line, one TT\* duality argument combines dispersive decay with L² conservation for every pair (our own). Only the endpoint q = 2 needs the separate Keel–Tao argument (our own).

**Wikipedia:** [Strichartz estimate](https://en.wikipedia.org/wiki/Strichartz_estimate). It says: “Let q and r be real numbers satisfying 2 ≤ q, r ≤ ∞; 2/q + d/r = d/2; and (q,r,d) ≠ (2,∞,2).”

**Sources:**

- [R. S. Strichartz, Restrictions of Fourier transforms to quadratic surfaces and decay of solutions of wave equations, Duke Math. J. 44 (1977) 705–713](https://doi.org/10.1215/s0012-7094-77-04430-1)
- [M. Keel and T. Tao, Endpoint Strichartz estimates, Amer. J. Math. 120 (1998) 955–980](https://doi.org/10.1353/ajm.1998.0039)

### Finite scattering size is exactly the condition for scattering at critical regularity

**Remember:** The scattering size of a solution to i∂ₜu + Δu = ±\|u\|ᵖ⁻¹u on ℝᵈ is its scale-invariant space-time Lʳ norm with r = (p − 1)(d + 2)/2.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35P25, 35B44. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take the equation i∂ₜu + Δu = ±\|u\|ᵖ⁻¹u on ℝᵈ. The scattering size of a solution on a time interval is its norm in the space-time Lebesgue space Lʳ with r = (p − 1)(d + 2)/2. This is the one Lebesgue exponent whose space-time norm the scaling of the equation leaves unchanged.

**Problem.** A solution with finite forward scattering size exists for all positive time and scatters, that is, approaches the free wave of some u₊. A finite end of the maximal interval occurs only when the scattering size there is infinite.

**How the definition helps.** Finite scattering size makes the Duhamel integral from t to ∞ small, so the solution pulled back by the free flow converges (our own). The same bound lets the local theory continue past any finite end, which gives the blow-up criterion (our own). So global existence and scattering become one statement, that the scattering size is finite (our own).

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “(Blowup criterion) If sup I is finite, then u blows up forward in time, in the sense that S\_(\[0,sup I))(u)=∞. If inf I is finite, then u blows up backwards in time, in the sense that S\_((inf I,0\])(u)=∞. (Scattering) If sup I=+∞ and u does not blow up forward in time, then u scatters forward in time”

**Sources:**

- [T. Cazenave and F. B. Weissler, The Cauchy problem for the critical nonlinear Schrödinger equation in Hˢ, Nonlinear Anal. 14 (1990) 807–836](https://doi.org/10.1016/0362-546X(90)90023-A)

### Ground-state mass is the sharp global-existence threshold for mass-critical Schrödinger

**Remember:** The ground state Q of mass-critical Schrödinger is the positive radial H¹(ℝᵈ) solution of ΔQ − Q + Q¹⁺⁴ᐟᵈ = 0, with mass ‖Q‖₂.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B44, 35A23. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The ground state Q of the mass-critical Schrödinger equation is the positive radial solution in H¹(ℝᵈ) of ΔQ − Q + Q¹⁺⁴ᐟᵈ = 0. Its mass is its L² norm ‖Q‖₂.

**Problem.** Take the focusing mass-critical equation i∂ₜu + Δu + \|u\|⁴ᐟᵈu = 0. Every solution with data u₀ in H¹ and ‖u₀‖₂ &lt; ‖Q‖₂ exists for all time, and some solution with mass exactly ‖Q‖₂ blows up.

**How the definition helps.** Weinstein proved that Q attains the sharp constant in the Gagliardo–Nirenberg inequality ∫\|u\|²⁺⁴ᐟᵈ ≤ C‖∇u‖₂²‖u‖₂⁴ᐟᵈ, so C = (1 + 2/d)/‖Q‖₂⁴ᐟᵈ (our own). So the energy E(u) = ½‖∇u‖₂² − (d/(2d + 4))∫\|u\|²⁺⁴ᐟᵈ is at least ½‖∇u‖₂²(1 − (‖u‖₂/‖Q‖₂)⁴ᐟᵈ) (our own). Mass below ‖Q‖₂ thus makes the conserved energy bound the H¹ norm, and the local theory then gives global existence (our own). The solution that blows up is the pseudo-conformal transform of the soliton exp(it)Q (our own).

**Paper or page:** [Global well-posedness and scattering of the two dimensional cubic focusing nonlinear Schrödinger system](https://arxiv.org/abs/2202.10757v1). It says: “∀ u⃗ ∈ (H¹ₓ)ᴺ, we have N(u⃗) ≤ (2(2N−1)/N) ‖Q‖\_(L²)<sup>(−2)</sup> ‖∇ₓu⃗‖²\_(L²ₓl²) ‖u⃗‖²\_(L²ₓl²), the equality holds at the positive radial function”

**Sources:**

- [M. I. Weinstein, Nonlinear Schrödinger equations and sharp interpolation estimates, Comm. Math. Phys. 87 (1983) 567–576](https://doi.org/10.1007/BF01208265)

### Measuring distance to the orbit lets Schrödinger ground states be stable

**Remember:** A standing wave exp(−iωt)φ is orbitally stable when solutions starting near φ stay for all time near the orbit of symmetry copies of φ.

*Rules out counterexamples.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B35, 35C08. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A standing wave exp(−iωt)φ is orbitally stable when every solution starting near φ stays near the orbit of φ for all time. The orbit is the set of copies of φ under the symmetries, such as phase rotations and translations.

**Problem.** Take the focusing equation i∂ₜu + Δu + \|u\|ᵖ⁻¹u = 0 with 1 &lt; p &lt; 1 + 4/d. Its ground-state standing waves are orbitally stable in H¹ (our own).

**How the definition helps.** Plain Lyapunov stability fails: a standing wave of nearby frequency starts close, but its phase drifts, so later the two are about 2‖φ‖₂ apart (our own). Measuring distance to the orbit removes this drift (our own). Cazenave and Lions then prove stability from the compactness of minimizing sequences for the energy at fixed mass (our own).

**Wikipedia:** [Orbital stability](https://en.wikipedia.org/wiki/Orbital_stability). It says: “the solitary wave solution of the form u(x,t)=e<sup>(−iωt)</sup>φ(x) is said to be orbitally stable if any solution with the initial data sufficiently close to φ(x) forever remains in a given small neighborhood of the trajectory of e<sup>(−iωt)</sup>φ(x).”

**Sources:**

- [T. Cazenave and P.-L. Lions, Orbital stability of standing waves for some nonlinear Schrödinger equations, Comm. Math. Phys. 85 (1982) 549–561](https://doi.org/10.1007/BF01403504)
- [M. I. Weinstein, Lyapunov stability of ground states of nonlinear dispersive evolution equations, Comm. Pure Appl. Math. 39 (1986) 51–67](https://doi.org/10.1002/cpa.3160390103)

### Paraboloid-adapted Bourgain spaces make the periodic cubic Schrödinger equation well-posed in L²

**Remember:** The Bourgain space X(s, b) holds functions whose space-time Fourier transform times ⟨ξ⟩ˢ⟨τ + \|ξ\|²⟩ᵇ is square integrable, weighting distance from τ = −\|ξ\|².

*True by definition. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 42B37, 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Bourgain space X(s, b) contains the functions whose space-time Fourier transform, times ⟨ξ⟩ˢ⟨τ + \|ξ\|²⟩ᵇ, is square integrable, with ⟨a⟩ = √(1 + a²). The second weight measures the distance from the paraboloid τ = −\|ξ\|², which carries the space-time Fourier transform of every free Schrödinger wave. The same definition works on the circle, where ξ runs over the integers.

**Problem.** The cubic Schrödinger equation on the circle is locally well-posed in L², and conservation of mass makes it globally well-posed (Bourgain). The solution is the fixed point of a contraction in X(0, b) for some b slightly above 1/2 (our own).

**How the definition helps.** A free wave cut off in time has X(s, b) norm at most C‖f‖ in Hˢ, because its transform stays near the paraboloid. In the ordinary space-time Sobolev space the same wave costs an extra factor ⟨ξ⟩ to the power 2b, so no contraction starts there (our own). The work moves into Bourgain's estimate ‖u‖ in L⁴ ≤ C‖u‖ in X(0, 3/8) on the circle, proved by counting lattice points (our own).

**Paper or page:** [Small Time Behavior and Summability for the Schrödinger Equation](https://arxiv.org/abs/1907.11966v3). It says: “For every b &gt; 1/2 and δ &gt; 0, the following continuous embedding holds: X<sup>(s,b)</sup>\_δ ↪︎ C⁰ₜHˢₓ(\[−δ,δ\]×ℝ). Linear estimate: ‖e<sup>(it∂ₓₓ)</sup>f‖\_(X<sup>(s,b)</sup>\_δ) ≲\_(s,b) ‖f‖\_(Hˢ) whenever the right-hand side is finite.”

**Sources:**

- [J. Bourgain, Fourier transform restriction phenomena for certain lattice subsets and applications to nonlinear evolution equations I. Schrödinger equations, Geom. Funct. Anal. 3 (1993) 107–156](https://doi.org/10.1007/BF01896020)

### Solving the Duhamel equation from infinity constructs the nonlinear wave operators

**Remember:** The wave operator maps a scattering state u₊ to the solution u whose difference from the free wave of u₊ vanishes as t → ∞, solving the Duhamel equation from ∞.

*True by definition. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35P25. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The wave operator sends a scattering state u₊ to the solution u with u(t) minus the free wave of u₊ tending to zero as t → ∞. Such a u solves the Duhamel equation based at infinity. It says that u(t) is the free wave of u₊ plus i times the integral from t to ∞ of the propagated nonlinearity.

**Problem.** At critical regularity, every scattering state u₊ in the critical space has exactly one solution on some interval (T, ∞) that scatters to it. So the wave operator of the nonlinear Schrödinger equation is defined on the whole critical space.

**How the definition helps.** The limit condition alone gives nothing to iterate, but the Duhamel equation from infinity builds it in, so each fixed point scatters to u₊ (our own). The free wave of u₊ has finite global Strichartz norm, so its norm on (T, ∞) tends to zero as T → ∞ (our own). On a short enough tail the equation is then a contraction, as in the small-data theory, where the work lies (our own).

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “Conversely, for any u₊ ∈ Ḣ^(s<sub>c</sub>)<sub>x</sub>(ℝᵈ), there is a unique solution u to (nls) so that (scattering) holds.”

**Sources:**

- [J. Ginibre and G. Velo, On a class of nonlinear Schrödinger equations. II. Scattering theory, general case, J. Funct. Anal. 32 (1979) 33–71](https://doi.org/10.1016/0022-1236(79)90077-6)

### The Galilean operator gives an exact conservation law at the mass-critical power

**Remember:** The Galilean operator at time t is J(t) = x + 2it∇, mapping a function u on ℝᵈ to xu + 2it∇u.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B40, 35B06. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Galilean operator at time t is J(t) = x + 2it∇. It sends a function u on ℝᵈ to the vector field xu + 2it∇u.

**Problem.** Take the defocusing equation i∂ₜu + Δu = \|u\|ᵖ⁻¹u with p = 1 + 4/d, and data u₀ in H¹ with xu₀ in L². Then ‖J(t)u(t)‖₂² + (8t²/(p + 1))∫\|u(t)\|ᵖ⁺¹ = ‖xu₀‖₂² for all t, so ∫\|u(t)\|ᵖ⁺¹ decays at least like t⁻².

**How the definition helps.** J(t) commutes with i∂ₜ + Δ, and J(t) = 2it M(t)∇M(t)⁻¹, where M(t) multiplies by the phase exp(i\|x\|²/(4t)) (our own). So J(t)u is a gradient of u after a phase change, and the energy computation for J(t)u closes on itself (our own). The resulting identity has an error term with the factor 4 − d(p − 1), which vanishes exactly at the mass-critical power p = 1 + 4/d (our own).

**Paper or page:** [Long-time asymptotics of solutions and the modified pseudo-conformal conservation law for super-critical nonlinear Schrödinger equation](https://arxiv.org/abs/2207.07011v1). It says: “For ηN=2, we have the pseudo-conformal conservation law P\[ψ\](t)=P\[ψ\](0)=‖(·)ψ₀‖\_(L²(ℝᴺ)), t&gt;0,”

**Sources:**

- [J. Ginibre and G. Velo, On a class of nonlinear Schrödinger equations. II. Scattering theory, general case, J. Funct. Anal. 32 (1979) 33–71](https://doi.org/10.1016/0022-1236(79)90077-6)

### The scale-invariant Sobolev exponent gives small-data global existence and scattering

**Remember:** The critical regularity of i∂ₜu + Δu = ±\|u\|ᵖ⁻¹u in dimension d is σ = d/2 − 2/(p − 1), the unique Sobolev exponent with scale-invariant homogeneous norm.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B33, 35A01. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The critical regularity of the equation i∂ₜu + Δu = ±\|u\|ᵖ⁻¹u in dimension d is σ = d/2 − 2/(p − 1). It is the one Sobolev exponent whose homogeneous norm is unchanged by the scaling that maps solutions to solutions. That scaling multiplies u by λ to the power 2/(p − 1) and replaces (t, x) by (λ²t, λx).

**Problem.** If the data is small in the homogeneous Sobolev space of order σ, the solution exists for all time and scatters to a free wave. This holds at least for 0 ≤ σ ≤ 1 (our own).

**How the definition helps.** Critical Strichartz norms carry no power of the length of the time interval (our own). So the contraction runs on the whole time line once the free wave is small in them, which small critical data ensures (our own). The finite global Strichartz norm then makes the Duhamel integral converge as t → ∞, which is scattering (our own).

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “(Small-data global existence) There exists η₀=η₀(d,p) such that if ‖u₀‖²\_(Ḣ^(s<sub>c</sub>)<sub>x</sub>(ℝᵈ)) &lt; η₀, then u is global and scatters”

**Sources:**

- [T. Cazenave and F. B. Weissler, The Cauchy problem for the critical nonlinear Schrödinger equation in Hˢ, Nonlinear Anal. 14 (1990) 807–836](https://doi.org/10.1016/0362-546X(90)90023-A)

### The slope of the charge curve decides the stability of solitary waves

**Remember:** For solitary waves exp(−iωt)φ(ω) with charge Q(ω) = ½∫\|φ(ω)\|², the Vakhitov–Kolokolov condition is dQ/dω &lt; 0.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B35, 35C08. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a family of solitary waves exp(−iωt)φ(ω) of the equation i∂ₜu = −∂ₓ²u + g(\|u\|²)u. Its charge Q(ω) = ½∫\|φ(ω)\|² is one real function of the frequency ω. The Vakhitov–Kolokolov condition is dQ/dω &lt; 0.

**Problem.** If dQ/dω &lt; 0 at ω, the linearization at the solitary wave has no spectrum in the right half-plane. Under general conditions the wave is then also orbitally stable, by Grillakis, Shatah and Strauss.

**How the definition helps.** The linearized energy has one negative direction, and the sign of dQ/dω decides whether fixing the charge removes it (our own). For a pure power nonlinearity, each φ(ω) is a rescaled ground state, and Q(ω) is a power of \|ω\| (our own). So the sign is read off at once: in one dimension the waves are stable for p &lt; 5 and unstable for p &gt; 5 (our own).

**Wikipedia:** [Vakhitov–Kolokolov stability criterion](https://en.wikipedia.org/wiki/Vakhitov%E2%80%93Kolokolov_stability_criterion). It says: “Namely, if this condition is satisfied at a particular value of ω, then the linearization at the solitary wave with this ω has no spectrum in the right half-plane.”

**Sources:**

- [A. A. Kolokolov, Stability of the dominant mode of the nonlinear wave equation in a cubic medium, J. Appl. Mech. Tech. Phys. 14 (1973) 426–428](https://doi.org/10.1007/BF00850963)
- [M. Grillakis, J. Shatah and W. Strauss, Stability theory of solitary waves in the presence of symmetry, I, J. Funct. Anal. 74 (1987) 160–197](https://doi.org/10.1016/0022-1236(87)90044-9)

### The Hodge star makes vacuum Maxwell equations conformally invariant

**Remember:** On an oriented four-dimensional spacetime with metric g, the Hodge star sends a 2-form β to ⋆β satisfying α ∧ ⋆β = ⟨α, β⟩ vol for all 2-forms α.

*True by definition. Confidence: medium.* MSC 35Q61 (Maxwell equations), 58A10, 78A25. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let g be the metric of an oriented four-dimensional spacetime. The Hodge star of g sends each 2-form β to the 2-form ⋆β with α∧⋆β = ⟨α,β⟩ vol for every 2-form α. Here ⟨α,β⟩ is the inner product of 2-forms and vol is the volume form, both taken from g.

**Problem.** Let a 2-form F solve the vacuum Maxwell equations dF = 0 and d⋆F = 0 for a four-dimensional spacetime metric g. Then F also solves them for λ²g, for every smooth positive function λ.

**How the definition helps.** The metric enters the equations only through ⋆. Rescaling g by λ² scales the inner product on 2-forms by 1/λ⁴ and the volume form by λ⁴, so ⋆ on 2-forms does not change (our own). The exterior derivative d uses no metric, so both equations are unchanged.

**Wikipedia:** [Mathematical descriptions of the electromagnetic field](https://en.wikipedia.org/wiki/Mathematical_descriptions_of_the_electromagnetic_field). It says: “the (dual) Hodge star operator ⋆ is a linear transformation from the space of 2-forms to the space of (4 − 2)-forms defined by the metric in Minkowski space (in four dimensions even by any metric conformal to this metric)”

**Sources:** none listed.

### Symmetric kernels give second differences, removing the principal value

**Remember:** With symmetric kernel k(y) = k(−y) ≥ 0, the principal-value operator ∫(u(x) − u(x + y))k(y) dy equals ½∫(2u(x) − u(x + y) − u(x − y))k(y) dy.

*Makes the theorem clean to state or prove.* MSC 35R09 (Integro-partial differential equations), 47G20. arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let k(y) = k(−y) ≥ 0 be the kernel of an integro-differential operator. The operator acts by the principal value ∫(u(x) − u(x + y))k(y) dy, the limit of integrals over \|y\| &gt; ε. By symmetry this equals ½∫(2u(x) − u(x + y) − u(x − y))k(y) dy, an integral of second differences.

**Problem.** If k is symmetric and ∫ min(1, \|y\|²)k(y) dy &lt; ∞, then for every bounded C² function u the second-difference form converges absolutely at every point. So the operator is defined without a principal value.

**How the definition helps.** Symmetry cancels the first-order Taylor term, so the second-difference integrand is at most ‖D²u‖\|y\|²k(y) near 0 and 4‖u‖k(y) away from 0 (our own). The substitution y ↦ −y shows that the two forms agree when k is symmetric (our own). With first differences the integrand is only of size \|y\|k(y) near 0 (our own). So for kernels like \|y\|⁻ⁿ⁻²ˢ with s ≥ 1/2 that form converges only as a principal value (our own).

**Paper or page:** [Diffusion equations with general nonlocal time and space derivatives](https://arxiv.org/abs/2202.12461). It says: “⟨−ℒ\_(k) u,v⟩<sub>L²(B)</sub>=∫<sub>ℝ²ⁿ</sub>(u(x+y)+u(x−y)−2u(x))v(x)k(y)dxdy”

**Sources:**

- [Luis Caffarelli and Luis Silvestre, Regularity theory for fully nonlinear integro-differential equations, Communications on Pure and Applied Mathematics 62 (2009), 597–638](https://doi.org/10.1002/cpa.20274)

### The Lévy integrability condition is exactly finite energy for test functions

**Remember:** A Lévy kernel is a function ν ≥ 0 on ℝᵈ∖{0} satisfying ∫ min(1, \|h\|²)ν(h) dh &lt; ∞.

*Makes the theorem clean to state or prove.* MSC 35R09 (Integro-partial differential equations), 47G20, 60G51. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lévy kernel is a function ν ≥ 0 on ℝᵈ∖{0} with ∫ min(1, \|h\|²)ν(h) dh &lt; ∞. So ν may be singular at 0 as long as \|h\|²ν(h) is integrable there, and it must be integrable away from 0.

**Problem.** Let ν ≥ 0 be measurable and radial. Then ∬ (u(y) − u(x))²ν(x − y) dy dx is finite for every smooth compactly supported u if and only if ν is a Lévy kernel.

**How the definition helps.** The two parts of min(1, \|h\|²) match two bounds on ∫\|u(x + h) − u(x)\|² dx, which give the direction 'if' at once (our own). In L² norms the bounds are \|h\|²‖∇u‖² for small h and 4‖u‖² for large h (our own). For one nonzero bump the same integral is at least c·min(1, \|h\|²), which gives the converse (our own). The same condition defines Lévy measures in probability, as quoted.

**Wikipedia:** [Lévy process](https://en.wikipedia.org/wiki/L%C3%A9vy_process). It says: “is a σ-finite measure called the Lévy measure of X, satisfying the property ∫\_{ℝ∖{0}} min(1,x²) Π(dx) &lt; ∞.”

**Paper or page:** [A general framework for nonlocal Neumann problems](https://arxiv.org/abs/2204.06793). It says: “Assume ν: ℝᵈ∖{0} → \[0,∞) is measurable and radial. Then the energy ∬<sub>ℝᵈℝᵈ</sub>(u(y) − u(x))²ν(x − y) dy dx is finite for every u ∈ C∞<sub>c</sub>(ℝᵈ) if and only if ν satisfies”

**Sources:**

- [A general framework for nonlocal Neumann problems, arXiv:2204.06793](https://arxiv.org/abs/2204.06793)

### Bochner subordination makes fractional heat kernels positive

**Remember:** Bochner subordination writes exp(−t(−Δ)ˢ) for 0 &lt; s &lt; 1 as an average of Gaussian heat semigroups exp(rΔ) weighted by an s-stable subordinator.

*True by definition. Confidence: medium.* MSC 35R11 (Fractional partial differential equations), 60G52, 47D06. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Bochner subordination writes the fractional heat semigroup exp(−t(−Δ)ˢ), 0 &lt; s &lt; 1, as an average of Gaussian heat semigroups exp(rΔ) over r ≥ 0. The weight is a probability distribution in r, the law at time t of an s-stable subordinator, which is an increasing random clock.

**Problem.** For 0 &lt; s ≤ 1 and every t &gt; 0, the fractional heat kernel, the inverse Fourier transform of exp(−t\|ξ\|²ˢ), is a positive probability density.

**How the definition helps.** An average of positive Gaussian kernels against a probability weight is a positive probability density, so positivity holds by definition (our own). Fourier inversion shows no sign directly; the work moves into Bernstein's theorem that λ ↦ exp(−tλˢ) is the Laplace transform of a probability measure for 0 &lt; s ≤ 1 (our own). For s &gt; 1 positivity fails: exp(−\|ξ\|²ˢ) has zero second derivatives at 0, so a positive kernel would have zero variance (our own).

**Wikipedia:** [Subordinator (mathematics)](https://en.wikipedia.org/wiki/Subordinator_%28mathematics%29). It says: “The Cauchy process can be described as a Brownian motion subject to a Lévy subordinator.”

**Sources:**

- [Salomon Bochner, Diffusion equation and stochastic processes, Proceedings of the National Academy of Sciences 35 (1949), 368–370](https://doi.org/10.1073/pnas.35.7.368)

### Caputo derivatives are nonpositive at minima, giving time-fractional maximum principles

**Remember:** The Caputo derivative of order α ∈ (0, 1) of y on \[0, T\] is (1/Γ(1 − α)) ∫₀ᵗ (t − τ)⁻ᵅ y′(τ) dτ.

*True by definition.* MSC 35R11 (Fractional partial differential equations), 26A33, 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Caputo derivative of order α in (0, 1) of a function y on \[0, T\] is (1/Γ(1 − α)) ∫₀ᵗ (t − τ)⁻ᵅ y′(τ) dτ. It is a weighted average of the past rates of change of y.

**Problem.** Let y and t¹⁻ᵅy′ be continuous on \[0, T\], and let y attain its minimum over \[0, T\] at t₀ in (0, T\]. Then the Caputo derivative of y at t₀ is at most 0, which gives the weak maximum principle for time-fractional diffusion equations.

**How the definition helps.** Integration by parts writes the derivative at t₀ as a positive multiple of y(t₀) − y(0) plus a positive-weight integral of y(t₀) − y(τ) (our own). At a minimum both terms are at most 0, which replaces y′(t₀) ≤ 0 in the classical proof of the weak maximum principle (our own). The Riemann–Liouville derivative adds y(0)t⁻ᵅ/Γ(1 − α), so it is positive for the constant 1, which has a minimum everywhere (our own).

**Paper or page:** [Comparison principles for the time-fractional diffusion equations with the Robin boundary conditions. Part I: Linear equations](https://arxiv.org/abs/2304.07812). It says: “If the function y=y(t) attains its minimum over the interval \[0,T\] at the point t₀ ∈ (0,T\], then d<sub>t</sub><sup>α</sup> y(t₀) ≤ 0.”

**Sources:**

- [Yury Luchko, Maximum principle for the generalized time-fractional diffusion equation, Journal of Mathematical Analysis and Applications 351 (2009), 218–223](https://doi.org/10.1016/j.jmaa.2008.10.018)

### Defining the half Laplacian as a Dirichlet-to-Neumann map makes its square −Δ

**Remember:** The half Laplacian of f on ℝⁿ is −∂U/∂y at y = 0, where U is the bounded harmonic extension of f to the upper half-space ℝⁿ × (0, ∞).

*True by definition.* MSC 35R11 (Fractional partial differential equations), 31B05. arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The half Laplacian of a function f on ℝⁿ is −∂U/∂y at y = 0, where U is the bounded harmonic extension of f to the upper half-space ℝⁿ × (0, ∞). So it is the Dirichlet-to-Neumann map of the half-space, from boundary values to outward normal derivatives.

**Problem.** For every Schwartz function f, applying the half Laplacian twice gives −Δf.

**How the definition helps.** W = −∂U/∂y is again bounded and harmonic, with boundary value the half Laplacian of f, so W is the harmonic extension of that function (our own). Its normal derivative is −∂W/∂y = ∂²U/∂y² = −ΔₓU, because U is harmonic, and at y = 0 this is −Δf (our own). The usual proof multiplies the Fourier multipliers, \|ξ\|·\|ξ\| = \|ξ\|², but this one needs no Fourier transform (our own). The work moves into uniqueness of bounded harmonic extensions (our own).

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “The fractional Laplacian can also be defined through harmonic extensions.”

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118). It says: “(−Δ)ˢu=−c<sub>n,s</sub> lim<sub>y→0+</sub> y<sup>1−2s</sup>v<sub>y</sub>.”

**Sources:**

- [Luis Caffarelli and Luis Silvestre, An extension problem related to the fractional Laplacian, Communications in Partial Differential Equations 32 (2007), 1245–1260](https://doi.org/10.1080/03605300600987306)

### Extension energy gives fractional positivity

**Remember:** For 0 &lt; s &lt; 1, the Caffarelli–Silvestre extension U of f minimizes ∫\|∇U\|² y¹⁻²ˢ on ℝⁿ × (0, ∞) with boundary f, yielding the fractional Laplacian via −y¹⁻²ˢ ∂U/∂y as y → 0.

*True by definition.* MSC 35R11 (Fractional partial differential equations). arXiv math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let 0 &lt; s &lt; 1, and let y be the height in the upper half-space ℝⁿ × (0, ∞). The Caffarelli–Silvestre extension U of a function f on ℝⁿ minimizes the weighted energy ∫\|∇U\|² y¹⁻²ˢ among functions with boundary value f. The fractional Laplacian of f is a positive constant times the limit of −y¹⁻²ˢ ∂U/∂y as y → 0.

**Problem.** For a real smooth compactly supported function on Euclidean space, the integral of its product with its fractional Laplacian is nonnegative. Only the zero function gives zero.

**How the definition helps.** Integration by parts turns the integral of f times its fractional Laplacian into a positive multiple of the weighted energy of U (our own proof). Zero energy forces U to be constant, and a compactly supported boundary value then vanishes. Caffarelli and Silvestre show that this matches the Fourier definition, which multiplies by \|ξ\|²ˢ.

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “The fractional Laplacian can also be defined through harmonic extensions.”

**Sources:**

- [Luis Caffarelli and Luis Silvestre, An Extension Problem Related to the Fractional Laplacian (2007).](https://doi.org/10.1080/03605300600987306)

### Exterior data fix fractional extensions

**Remember:** For 0 &lt; s &lt; 1, the fractional Dirichlet problem minimizes ∫∫\|u(x)−u(y)\|²/\|x−y\|¹⁺²ˢ dx dy for u fixed almost everywhere outside the interval.

*Rules out counterexamples.* MSC 35R11 (Fractional partial differential equations), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For 0 &lt; s &lt; 1, the fractional energy E(u) = ∫∫ \|u(x)−u(y)\|²/\|x−y\|¹⁺²ˢ dx dy over ℝ² compares the values at every pair of points, near or far. The fractional Dirichlet problem on an interval minimizes E among finite-energy u equal almost everywhere to prescribed data outside the interval.

**Problem.** Smooth compactly supported exterior values on the complement of a bounded interval have a unique energy-minimizing extension, up to equality almost everywhere. Endpoint values alone do not determine the interior solution.

**How the definition helps.** Each interior value is compared with every exterior value, so the whole exterior affects the solution. For a nonnegative, nonzero smooth bump outside the interval and away from its endpoints, zero inside is not the solution, because its fractional Laplacian there is strictly negative (our own). The cited existence and uniqueness theorem supplies the extension.

**Paper or page:** [Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems](https://arxiv.org/abs/2406.05994v3). It says: “and in particular Hg ≡ g outside Ω.”

**Sources:**

- [Anders Björn, Jana Björn, Minhyun Kim. Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems. 2406.05994v3](https://arxiv.org/abs/2406.05994v3)

### Exterior sign conditions give the fractional maximum principle

**Remember:** For 0 &lt; s &lt; 1, (−Δ)ˢu(x) is a positive multiple of lim<sub>ε→0</sub> ∫<sub>\|x−y\|&gt;ε</sub> (u(x)−u(y))\|x−y\|⁻ⁿ⁻²ˢ dy, requiring u ≥ 0 on all of ℝⁿ∖Ω.

*Rules out counterexamples.* MSC 35R11 (Fractional partial differential equations), 35B50. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For 0 &lt; s &lt; 1, the fractional Laplacian (−Δ)ˢu(x) integrates (u(x) − u(y))\|x − y\|⁻ⁿ⁻²ˢ over \|x − y\| &gt; ε, lets ε → 0 and multiplies by a positive constant. So it depends on u at every point of ℝⁿ. A supersolution in Ω must therefore be nonnegative on all of ℝⁿ∖Ω, not only on the boundary ∂Ω.

**Problem.** Let Ω be bounded and open. If (−Δ)ˢu ≥ 0 in Ω and u ≥ 0 on ℝⁿ∖Ω, then u ≥ 0 in Ω, and u &gt; 0 in Ω unless u is identically zero.

**How the definition helps.** At a negative minimum point x₀ in Ω, each difference u(x₀) − u(y) is at most 0, and it is negative outside Ω, so (−Δ)ˢu(x₀) &lt; 0 (our own). A sign on the boundary alone is not enough (our own). In B₁, take exterior values −1 on 3 &lt; \|x\| &lt; 4 and 0 elsewhere (our own). The solution is 0 on the sphere ∂B₁ and just outside it, but it is negative inside B₁ (our own).

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118), [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118). It says: “If (−Δ)ˢu ≥ 0 in Ω and u ≥ 0 in ℝⁿ∖Ω, then u ≥ 0 in Ω. Moreover, u&gt;0, unless u≡0.”

**Sources:**

- [The fractional Laplacian: a primer, arXiv:2310.19118](https://arxiv.org/abs/2310.19118)

### Fourier multipliers factor the half Laplacian through Riesz transforms

**Remember:** A Fourier multiplier scales the exp(−ix·ξ) Fourier transform by a function of ξ: \|ξ\| gives the half Laplacian, and −iξⱼ/\|ξ\| on ξ ≠ 0 gives Rⱼ.

*True by definition.* MSC 35R11 (Fractional partial differential equations), 42B20. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Fourier multiplier is an operator that multiplies the Fourier transform of f, taken with kernel exp(−ix·ξ), by a fixed function of ξ. The half Laplacian is the Fourier multiplier \|ξ\|. The Riesz transform Rⱼ is the Fourier multiplier −iξⱼ/\|ξ\|, defined for ξ ≠ 0.

**Problem.** For every smooth, rapidly decreasing f on ℝⁿ, the half Laplacian of f equals the sum of Rⱼ(∂ⱼf) over j.

**How the definition helps.** Composing two Fourier multipliers multiplies their functions, and the derivative ∂ⱼ is the multiplier iξⱼ. So Rⱼ∂ⱼ has multiplier (−iξⱼ/\|ξ\|)(iξⱼ) = ξⱼ²/\|ξ\|, and summing over j gives \|ξ\| (our own). Kwaśnicki’s theorem shows that this Fourier definition agrees with the singular-integral one.

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “Summing over j recovers \|ξ\| f̂(ξ), hence the identity holds in the sense of tempered distributions.”

**Sources:**

- [M. Kwaśnicki (2017), Ten equivalent definitions of the fractional Laplace operator, Fractional Calculus and Applied Analysis 20, 7–51](https://doi.org/10.1515/fca-2017-0002)

### Fourier multipliers make fractional Laplacian orders add under composition

**Remember:** For s &gt; 0, the order-s fractional Laplacian multiplies the Fourier transform of f by \|ξ\|²ˢ on L² functions where that product stays in L².

*True by definition. Confidence: medium.* MSC 35R11 (Fractional partial differential equations), 26A33. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For s &gt; 0, the fractional Laplacian of order s multiplies the Fourier transform by \|ξ\|²ˢ. Its domain is the set of square-integrable f for which \|ξ\|²ˢ times the Fourier transform of f is also square-integrable.

**Problem.** For s, t &gt; 0, every f in the domain for order s + t is in the domain for order t. Applying order t and then order s gives the operator of order s + t on that domain.

**How the definition helps.** Composition multiplies the multipliers, and \|ξ\|²ˢ\|ξ\|²ᵗ = \|ξ\|²⁽ˢ⁺ᵗ⁾ (our own proof). For the domain, \|ξ\|²ᵗ is at most 1 where \|ξ\| ≤ 1 and at most \|ξ\|²⁽ˢ⁺ᵗ⁾ where \|ξ\| ≥ 1. Kwaśnicki’s theorem matches this with the singular-integral definition for 0 &lt; s &lt; 1.

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “In the literature, the definition of the fractional Laplacian often varies, but most of the time those definitions are equivalent.”

**Sources:**

- [M. Kwaśnicki (2017), Ten equivalent definitions of the fractional Laplace operator, Fractional Calculus and Applied Analysis 20, 7–51](https://doi.org/10.1515/fca-2017-0002)

### Normalizing constants make the fractional Laplacian interpolate between identity and −Δ

**Remember:** For 0 &lt; s &lt; 1, (−Δ)ˢu(x) scales lim<sub>ε→0</sub> ∫<sub>\|x−y\|&gt;ε</sub> (u(x)−u(y))\|x−y\|⁻ⁿ⁻²ˢ dy by the constant c(n, s) giving Fourier symbol \|ξ\|²ˢ.

*True by definition.* MSC 35R11 (Fractional partial differential equations), 26A33. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The fractional Laplacian (−Δ)ˢu(x), for 0 &lt; s &lt; 1, is c(n, s) times the limit as ε → 0 of ∫(u(x) − u(y))\|x − y\|⁻ⁿ⁻²ˢ dy over \|x − y\| &gt; ε. The constant c(n, s) is chosen so that (−Δ)ˢ multiplies the Fourier transform by exactly \|ξ\|²ˢ.

**Problem.** For every Schwartz function u, (−Δ)ˢu tends to u as s → 0 and to −Δu as s → 1.

**How the definition helps.** With this normalization the symbol \|ξ\|²ˢ tends to 1 and to \|ξ\|², so both limits follow by dominated convergence on the Fourier side (our own). The work moves into computing c(n, s) and proving the symbol identity (our own). The constant behaves like s near 0 and like 1 − s near 1, which cancels the blow-up of the unnormalized integral at both ends (our own).

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118). It says: “If u∈𝒮, then lim<sub>s→0+</sub>(−Δ)ˢu=u and lim<sub>s→1−</sub>(−Δ)ˢu=−Δu.”

**Sources:**

- [The fractional Laplacian: a primer, arXiv:2310.19118](https://arxiv.org/abs/2310.19118)

### Harmonic exponentials with complex null frequencies prove linearized Calderón injectivity

**Remember:** A complex null frequency is ζ ∈ ℂⁿ with ζ·ζ = 0, making exp(x·ζ) harmonic with Laplacian (ζ·ζ)exp(x·ζ).

*True by definition. Confidence: medium.* MSC 35R30 (Inverse problems for PDEs), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex null frequency is a vector ζ in ℂⁿ with ζ·ζ = 0. For such ζ the complex exponential exp(x·ζ) is harmonic, because its Laplacian is (ζ·ζ)exp(x·ζ).

**Problem.** Let h be bounded on a bounded domain Ω in ℝⁿ with n ≥ 2, and let ∫ h ∇u·∇v = 0 over Ω for all harmonic u and v. Then h = 0, so the map from a conductivity to its Dirichlet-to-Neumann map has an injective derivative at the constant conductivity 1 (our own).

**How the definition helps.** Gradients of two harmonic exponentials with null frequencies multiply to a plane wave exp(ix·ξ), so the hypothesis says that the Fourier transform of h vanishes (our own). For ξ ≠ 0 and n ≥ 2, pick η ⊥ ξ with \|η\| = \|ξ\|; then ζ₁ = (η + iξ)/2 and ζ₂ = (−η + iξ)/2 are null, with ζ₁·ζ₂ = −\|ξ\|²/2 (our own). Real exponentials are never harmonic, so the complex frequencies do the work, and Fourier injectivity finishes the proof (our own).

**Wikipedia:** [Electrical impedance tomography](https://en.wikipedia.org/wiki/Electrical_impedance_tomography). It says: “The mathematical formulation of the problem was posed by Alberto Calderón”

**Sources:**

- [Alberto P. Calderón, On an inverse boundary value problem (1980), reprinted in Computational and Applied Mathematics 25 (2006), 133–138](https://doi.org/10.1590/s0101-82052006000200002)

### Minimum energy orders boundary currents

**Remember:** The boundary quadratic form minimizes ∫γ\|∇u\|² over finite-energy extensions u of a boundary voltage, equaling its pairing with outward current.

*True by definition.* MSC 35R30 (Inverse problems for PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a boundary voltage with a finite-energy extension, the boundary quadratic form is the least energy ∫γ\|∇u\|² over all such extensions u, where γ is the conductivity. It equals the usual pairing of the voltage with the outward current, conductivity times the outward normal derivative.

**Problem.** Take two bounded scalar conductivities on a smooth bounded domain, each bounded below by a positive constant. If one conductivity is at least as large almost everywhere, its boundary quadratic form is at least as large for every admissible voltage.

**How the definition helps.** A larger conductivity raises the energy of every extension, so it raises their minimum (our own). The energy principle and integration by parts identify this minimum with the voltage–current pairing, taken weakly when the conductivity is rough.

**Wikipedia:** [Poincaré–Steklov operator](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Steklov_operator). It says: “The mapping of the surface temperature to the surface heat flux is a Poincaré–Steklov operator.”

**Sources:**

- [Bastian Harrach and Marcel Ullrich, Monotonicity-Based Shape Reconstruction in Electrical Impedance Tomography.](https://doi.org/10.1137/120886984)

### Enthalpy weak solutions solve the multidimensional Stefan problem without tracking the front

**Remember:** A two-phase Stefan weak solution has ∂e/∂t = Δθ as distributions for temperature θ and enthalpy e = θ in solid, θ + L in liquid, and 0 ≤ e ≤ L at θ = 0.

*Makes the theorem clean to state or prove.* MSC 35R35 (Free boundary problems for PDEs), 80A22, 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak solution of the two-phase Stefan problem is a temperature θ and an enthalpy e with ∂e/∂t = Δθ as distributions. Here e = θ in the solid and e = θ + L in the liquid, with L the latent heat; 0 ≤ e ≤ L where θ = 0. The equation is in divergence form, so the free boundary does not appear in it.

**Problem.** Take a bounded domain in three dimensions, bounded initial data and a given boundary temperature. Then the Stefan problem has exactly one weak solution in this sense; the same proof works in any dimension (our own).

**How the definition helps.** The definition never mentions the front, so existence follows by smoothing the jump in e and passing to the limit (our own). Uniqueness uses that θ is a nondecreasing function of e, through a duality argument (our own). The front is recovered afterwards as the set where θ = 0, possibly with a region where 0 &lt; e &lt; L (our own).

**Wikipedia:** [Stefan problem](https://en.wikipedia.org/wiki/Stefan_problem). It says: “The paper containing Olga Oleinik's proof of the existence and uniqueness of a generalized solution for the three-dimensional Stefan problem, based on previous researches of her pupil S.L. Kamenomostskaya.”

**Sources:** none listed.

### A left and a right parametrix of an operator agree modulo smoothing

**Remember:** For an operator T, S is a left parametrix when ST − I is smoothing and R is a right parametrix when TR − I is smoothing.

*True by definition.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators). arXiv math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a pseudodifferential calculus where smoothing operators form a two-sided ideal, S is a left parametrix of T if ST − I is smoothing, and R is a right parametrix if TR − I is smoothing. They are left and right inverses modulo that ideal.

**Problem.** If a pseudodifferential operator has both a left and a right parametrix, each inverts on both sides up to smoothing errors.

**How the definition helps.** Modulo smoothing operators, S = S(TR) = (ST)R = R, as for ordinary inverses (our own). So S − R is smoothing, and each parametrix works on both sides.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “If S is a left (right) parametrix of T, and T has a right (left) parametrix, then S is also a right (left) parametrix of T.”

**Sources:**

- [Shiqi Ma, Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1 (2021)](https://arxiv.org/abs/2107.12839v1)

### Almost analytic extensions make functions of pseudodifferential operators pseudodifferential

**Remember:** An almost analytic extension of f ∈ C₀∞(ℝ) is a compactly supported smooth f̃ on ℂ matching f on ℝ with ∂̄f̃ = O(\|Im z\|ᴺ) for every N.

*True by definition.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 47A60, 81Q20. arXiv math.AP, math.SP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An almost analytic extension of f ∈ C₀∞(ℝ) is a compactly supported smooth function f̃ on ℂ with f̃ = f on ℝ. Its derivative ∂̄f̃ = ½(∂f̃/∂x + i ∂f̃/∂y), with z = x + iy, is O(\|Im z\|ᴺ) for every N.

**Problem.** Let P be a self-adjoint semiclassical pseudodifferential operator with real symbol p, such that p + i is elliptic in its symbol class. Then f(P) is pseudodifferential with principal symbol f(p), for every smooth compactly supported f.

**How the definition helps.** The Helffer–Sjöstrand formula f(P) = −(1/π) ∫ ∂̄f̃(z)(z − P)⁻¹ dx dy, for self-adjoint P, writes f(P) through resolvents. The spectral theorem alone defines f(P) but says nothing about its symbol (our own). The resolvent (z − P)⁻¹ has symbol (z − p)⁻¹ to leading order, with bounds that grow like a power of 1/\|Im z\| (our own). Since ∂̄f̃ vanishes to infinite order on ℝ, it cancels these powers, and the integral gives a symbol with leading term f(p) (our own).

**Paper or page:** [Sharp semiclassical spectral asymptotics for Schrödinger operators with non-smooth potentials](https://arxiv.org/abs/2309.12015v2). It says: “Let H be a self-adjoint operator acting on a Hilbert space ℋ and f a function from C₀∞(ℝ). Then the bounded operator f(H) is given by the equation f(H) =−(1/π)∫\_ℂ∂̄f̃(z)(z−H)⁻¹ L(dz),”

**Sources:**

- [Sharp semiclassical spectral asymptotics for Schrödinger operators with non-smooth potentials, arXiv:2309.12015v2](https://arxiv.org/abs/2309.12015v2)

### Bounded symbol derivatives, not a bounded symbol, give L² bounds

**Remember:** The symbol class S⁰₀,₀ holds smooth a(x, ξ) with all x and ξ derivatives bounded, defining Tₐu(x) = (2π)⁻ⁿ ∫ exp(ix·ξ) a(x, ξ) û(ξ) dξ.

*Rules out counterexamples.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 47G30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The symbol class S⁰₀,₀ consists of smooth functions a(x, ξ) whose derivatives of every order in x and ξ are bounded. The operator of a is Tₐu(x) = (2π)⁻ⁿ ∫ exp(ix·ξ) a(x, ξ) û(ξ) dξ, where û is the Fourier transform of u.

**Problem.** Calderón–Vaillancourt theorem: if a ∈ S⁰₀,₀, then Tₐ is bounded on L²(ℝⁿ). Its norm is at most a constant times the largest sup norm of finitely many derivatives of a.

**How the definition helps.** Bounds on all derivatives let one cut Tₐ into phase-space pieces that are almost orthogonal, and the Cotlar–Stein lemma adds them up (our own). A bounded symbol is not enough: exp(−ix·ξ)φ(ξ), with φ a smooth bump, sends each u to the constant (2π)⁻ⁿ∫φû (our own). This symbol is outside S⁰₀,₀, because its ξ-derivatives grow like \|x\| (our own).

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume a∈S⁰₀,₀(ℝⁿₓ×ℝⁿ\_ξ;ℂ), then the ΨDO Tₐ is bounded in L²(ℝⁿ)”

**Sources:**

- [Calderón, A.-P.; Vaillancourt, R. (1971). On the boundedness of pseudo-differential operators. Journal of the Mathematical Society of Japan 23, 374–378.](https://doi.org/10.2969/jmsj/02320374)

### Fourier-weight Sobolev spaces make order-m operators lose exactly m derivatives

**Remember:** The Sobolev space Hˢ(ℝⁿ) consists of u with ⟨D⟩ˢu ∈ L², where ⟨D⟩ˢ multiplies the Fourier transform by (1 + \|ξ\|²)<sup>s/2</sup>.

*True by definition.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 46E35. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Sobolev space Hˢ(ℝⁿ) is the set of u with ⟨D⟩ˢu in L². Here ⟨D⟩ˢ multiplies the Fourier transform by (1 + \|ξ\|²) to the power s/2. So ⟨D⟩ˢ is a pseudodifferential operator of order s and an isometry from Hˢ onto L².

**Problem.** Every pseudodifferential operator T of order m maps Hˢ⁺ᵐ boundedly to Hˢ, for every real s.

**How the definition helps.** The operator ⟨D⟩ˢ T ⟨D⟩⁻ˢ⁻ᵐ is a composition of pseudodifferential operators of total order 0, so it is bounded on L² (our own). With Sobolev spaces defined by weak derivatives, only integer s is available, and derivatives must be moved past T by hand (our own). The work went into the composition theorem and the L² bound for order zero (our own).

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume T∈Ψᵐ, then for any s∈ℝ, the mapping T: Hˢ⁺ᵐ(ℝⁿ)→Hˢ(ℝⁿ) is bounded.”

**Sources:**

- [Kohn, J. J.; Nirenberg, L. (1965). An algebra of pseudo-differential operators. Communications on Pure and Applied Mathematics 18, 269–305.](https://doi.org/10.1002/cpa.3160180121)
- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### Positive quantizations make the sharp Gårding inequality a short comparison

**Remember:** A positive quantization averages rank-one projections onto \|ξ\|-adapted Gaussian wave packets with weight a(x, ξ), staying nonnegative for a ≥ 0.

*True by definition. Confidence: medium.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 47G30. arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A positive quantization, such as the anti-Wick quantization, averages rank-one projections onto wave packets with weight a(x, ξ). The packets are Gaussians whose width is adapted to the frequency \|ξ\| (our own). Such an average is a nonnegative operator whenever a ≥ 0, by construction.

**Problem.** Sharp Gårding inequality: if a ∈ Sᵐ and Re a ≥ 0, then Re(Opʷ(a)u, u) ≥ −C‖u‖² for all Schwartz functions u. Here Sᵐ is the class of symbols of order m, Opʷ is the Weyl quantization, and the norm has order (m − 1)/2.

**How the definition helps.** For the positive quantization the inequality holds with no error, because Re a ≥ 0 gives the averaged operator a nonnegative real part (our own). It differs from Opʷ(a) by an operator of order m − 1, since the even averaging weight cancels the first-order Taylor term (our own). The work moves into this comparison, since the Weyl quantization of a nonnegative symbol need not be nonnegative (our own).

**Paper or page:** [Smoothing effect for third order operators with variable coefficients](https://arxiv.org/abs/2503.08656v2), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “if Re(a)(x,ξ)≥0 for all (x,ξ)∈ℝⁿ×ℝⁿ, then there exists C&gt;0 such that Re(Opʷ(a)u,u)≥−C‖u‖²<sub>(m−1)/2</sub>, ∀u∈𝒮(ℝⁿ) (Sharp Gårding Inequality)”

**Sources:**

- [Lax, P. D.; Nirenberg, L. (1966). On stability for difference schemes; a sharp form of Gårding's inequality. Communications on Pure and Applied Mathematics 19, 473–492.](https://doi.org/10.1002/cpa.3160190409)
- [Smoothing effect for third order operators with variable coefficients, arXiv:2503.08656v2](https://arxiv.org/abs/2503.08656v2)

### Real principal symbols make first-order pseudodifferential evolutions well posed

**Remember:** An order-1 pseudodifferential operator P has real principal symbol when its symbol is real up to order 0, making P − P\* order 0 and Sobolev-bounded.

*Rules out counterexamples.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 35S10. arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A pseudodifferential operator P of order 1 has real principal symbol when its symbol is real up to a symbol of order 0. Then P − P\*, where P\* is the adjoint, has order 0 and is bounded on every Sobolev space.

**Problem.** Let P of order 1 have real principal symbol, and let Dₜ = −i∂ₜ. For f ∈ L¹((0, T), Hˢ) and φ ∈ Hˢ, (Dₜ + P)u = f, u(0) = φ has a unique solution in C(\[0, T\], Hˢ).

**How the definition helps.** Differentiating ‖u(t)‖² gives a term with the bounded operator P − P\*, so Gronwall's inequality gives an energy estimate with no loss of derivatives (our own). The same estimate for the adjoint problem gives existence by duality (our own). A complex principal symbol breaks this: for P = iD with D = −i∂ₓ, the mode of frequency ξ grows like exp(tξ) (our own).

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1), [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume T&gt;0 and s∈ℝ, P∈Ψ¹ has a real-valued principal symbol. Let f∈L¹((0,T),Hˢ(ℝⁿ)) and φ∈Hˢ(ℝⁿ). Then there is a unique solution u∈C(\[0,T\],Hˢ(ℝⁿ)) of the PDE”

**Sources:**

- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### Symbol decay in frequency makes pseudodifferential operators pseudolocal

**Remember:** A symbol of order m is a smooth a(x, ξ) with \|∂ₓᵝ ∂ξᵅ a\| ≤ C(1 + \|ξ\|)ᵐ⁻\|ᵅ\|, losing one power of 1 + \|ξ\| per ξ-derivative.

*Rules out counterexamples.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 35A21. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A symbol of order m is a smooth a(x, ξ) with \|∂ₓᵝ ∂ξᵅ a\| ≤ C(1 + \|ξ\|)ᵐ⁻\|ᵅ\|. So each derivative in ξ lowers the order by one.

**Problem.** Every pseudodifferential operator T is pseudolocal: the singular support of Tu, the set where Tu is not smooth, lies inside the singular support of u.

**How the definition helps.** Up to a constant, (x − y)ᵅ times the kernel K(x, y) of T is the kernel of the operator with symbol ∂ξᵅ a, of order m − \|α\| (our own). So K is smooth off the diagonal x = y, and splitting u near and far from each point gives the theorem (our own). Without the gain the theorem fails: exp(ix₀·ξ) has all derivatives bounded, yet its operator translates u by x₀ and moves singularities (our own).

**Wikipedia:** [Pseudo-differential operator](https://en.wikipedia.org/wiki/Pseudo-differential_operator). It says: “Pseudo-differential operators are pseudo-local, which means informally that when applied to a distribution they do not create a singularity at points where the distribution was already smooth.”

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “Assume T is a ΨDO, then sing supp(Tu) ⊂ sing supp u.”

**Sources:**

- [Hörmander, L. (1965). Pseudo-differential operators. Communications on Pure and Applied Mathematics 18, 501–517.](https://doi.org/10.1002/cpa.3160180307)
- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### Symbol sums need no convergence

**Remember:** For symbols aⱼ of orders mⱼ → −∞, a is their asymptotic sum when a − Σ<sub>j&lt;N</sub> aⱼ has order m<sub>N</sub> for every N, with no series convergence needed.

*Makes the theorem clean to state or prove.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators). arXiv math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A standard symbol of order m satisfies \|∂ₓᵅ∂ξᵝa\| ≤ C(1+\|ξ\|)ᵐ⁻ˡ with l = \|β\|, on each compact position set, with C depending on α, β and the set. Given symbols aⱼ of orders mⱼ decreasing to −∞, a is an asymptotic sum if, for every N, a minus the sum of the terms with j &lt; N has order m<sub>N</sub>. Only each finite truncation must be accurate, and the series need not converge.

**Problem.** Every sequence of standard symbols with orders strictly decreasing to minus infinity has an asymptotic sum, unique up to an error of every negative order.

**How the definition helps.** Multiplying each aⱼ by a cutoff that vanishes on a large enough frequency ball makes the series converge while keeping every truncation accurate (our own). Two asymptotic sums differ by a symbol of every order m<sub>N</sub>, hence of every negative order.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “there exists a symbol (not unique) a ∈ Sᵐ”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Weyl quantization makes adjoints conjugate symbols

**Remember:** Weyl quantization assigns a(x, ξ) the oscillatory kernel (2π)⁻ⁿ∫ exp(i(x−y)·ξ) a((x+y)/2, ξ) dξ, evaluating the symbol at the symmetric midpoint.

*True by definition.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators). arXiv math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Weyl quantization turns a scalar symbol a(x,ξ) on ℝⁿ into the operator with kernel K(x,y) = (2π)⁻ⁿ∫ exp(i(x−y)·ξ)a((x+y)/2,ξ) dξ, read as an oscillatory integral. It evaluates the symbol at the midpoint (x+y)/2, which is symmetric in x and y.

**Problem.** For standard scalar symbols on Euclidean space, taking the formal adjoint in Weyl quantization conjugates the symbol.

**How the definition helps.** The adjoint kernel is the conjugate of K(y,x), and both the conjugation and the swap reverse the phase, while the midpoint stays fixed (our own). What remains is the kernel of the conjugate symbol, checked on smooth rapidly decreasing functions.

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “(aʷ(x, hD)u, v) = (u, āʷ(x, hD) v).”

**Sources:** none listed.

### Weyl quantization makes Egorov's theorem exact for quadratic Hamiltonians

**Remember:** Weyl quantization Opʷ(a) evaluates a at the midpoint (x + y)/2, so commutators equal the Poisson bracket plus terms with at least three derivatives per symbol.

*True by definition.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 81Q20, 81S10. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Weyl quantization Opʷ(a) evaluates the symbol a at the midpoint (x + y)/2 of the kernel's two variables. In its calculus, the commutator of two Weyl operators is the Poisson bracket term plus terms with at least three derivatives on each symbol.

**Problem.** Let H₀ = Opʷ(q) with q a real quadratic form, and let Φ be the Hamiltonian flow of q at time τ. Then exp(iτH₀) Opʷ(a) exp(−iτH₀) = Opʷ(a ∘ Φ) exactly, for all τ.

**How the definition helps.** For quadratic q, all third and higher derivatives vanish, so the commutator i\[Opʷ(q), Opʷ(a)\] is exactly Opʷ({q, a}) (our own). Both sides of the identity then solve the same linear equation in τ with the same initial value, so they agree (our own). With the left quantization the commutator keeps a second-order term, so the identity fails in general (our own).

**Paper or page:** [Generic transporters for the linear time dependent quantum Harmonic oscillator on ℝ](https://arxiv.org/abs/2202.07974v2). It says: “Exact Egorov theorem: One has e<sup>(iτH₀)</sup> Opᵂ(a) e<sup>(−iτH₀)</sup> = Opᵂ(a∘φ<sup>τ</sup>), ∀τ∈ℝ where φ<sup>τ</sup> is the flow”

**Sources:**

- [Generic transporters for the linear time dependent quantum Harmonic oscillator on ℝ, arXiv:2202.07974v2](https://arxiv.org/abs/2202.07974v2)

### Projection gives Calderón identities

**Remember:** The interior Calderón operator maps boundary pairs (g, h) to the interior value and outward normal derivative of the layer-potential field Sh − Dg.

*True by definition.* MSC 35S15 (Boundary value problems for PDEs with pseudodifferential operators). arXiv math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For the Laplacian on a smooth bounded domain, the interior Calderón operator acts on pairs (g, h) of functions on the boundary. It builds the harmonic field Sh − Dg from the single-layer potential S and the double-layer potential D. It returns the boundary value and the outward normal derivative of this field, both taken from inside.

**Problem.** Let V denote the single-layer boundary operator and K the average of the two double-layer traces. With K′ the adjoint of K, these operators satisfy KV = VK′.

**How the definition helps.** Green’s representation rebuilds each interior harmonic field from its boundary value g and its outward normal derivative h as Sh − Dg (our own). So the operator returns such data unchanged, and applying it twice equals applying it once (our own). The jump relations give diagonal blocks I/2 − K and I/2 + K′, with V above the diagonal. Comparing the upper-right blocks of the square gives (I/2 − K)V + V(I/2 + K′) = V, hence KV = VK′.

**Wikipedia:** [Calderón projector](https://en.wikipedia.org/wiki/Calder%C3%B3n_projector). It says: “As the Calderón operator is a projector”

**Sources:** none listed.

### Invertible mixed derivatives exclude unbounded traces

**Remember:** A Fourier integral operator ∫ exp(iΦ(x,ξ)) a(x,ξ) û(ξ) dξ obeys the graph condition when its degree-one real phase Φ has invertible ∂²Φ/∂x∂ξ.

*Rules out counterexamples.* MSC 35S30 (Fourier integral operators applied to PDEs). arXiv math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Fourier integral operator acts by Tu(x) = ∫ exp(iΦ(x,ξ)) a(x,ξ) û(ξ) dξ, so the phase Φ says how input frequencies oscillate at each output position. The phase Φ is real, smooth for ξ ≠ 0 and homogeneous of degree one in ξ. The graph condition requires the matrix of mixed derivatives ∂²Φ/∂x∂ξ to be invertible, so no frequency direction is lost.

**Problem.** Let the amplitude a be a symbol of order zero with compact support in x, and let the graph condition hold on the closed support of a. Then the Fourier integral operator T is bounded on square-integrable functions.

**How the definition helps.** With the graph condition, oscillatory estimates for T composed with its adjoint give the bound. Without the condition the phase can collapse a frequency direction (our own). In two dimensions the phase x₁ξ₁ ignores ξ₂ and gives restriction to the line x₂ = 0, even after an output cutoff (our own). This restriction is not bounded on square-integrable functions (our own).

**Wikipedia:** [Fourier integral operator](https://en.wikipedia.org/wiki/Fourier_integral_operator). It says: “if a is of order zero, it is possible to show that T defines a bounded operator from L² to L².”

**Sources:**

- [Lars Hörmander, Fourier integral operators. I (1971)](https://doi.org/10.1007/BF02392052)

### Hörmander's bracket condition makes nonsolvability a symbol computation

**Remember:** P is locally solvable at x₀ when Pu = f has local distribution solutions for all smooth f; Hörmander's bracket condition is principal symbol p = 0 with {Re p, Im p} ≠ 0.

*Makes the theorem clean to state or prove.* MSC 35A01 (Existence problems for PDEs: global existence, local existence, non-existence). arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A linear differential operator P is locally solvable at x₀ when Pu = f has a distribution solution near x₀ for every smooth f. Hörmander's bracket condition holds at a covector over x₀ where the principal symbol p vanishes and the Poisson bracket {Re p, Im p} is not zero.

**Problem.** If the bracket condition holds at some covector over x₀, then P is not locally solvable at x₀ (our own). So the Mizohata operator ∂/∂x + ix ∂/∂y is not locally solvable at any point of the line x = 0 (our own).

**How the definition helps.** The bracket condition uses only the principal symbol, and Hörmander's 1960 theorem does the hard analysis once for all operators (our own). The Mizohata symbol is a multiple of p = ξ + ixη, which vanishes where ξ = 0 and x = 0 (our own). There {Re p, Im p} = {ξ, xη} = η ≠ 0, so the condition holds over every point of the line x = 0 (our own).

**Wikipedia:** [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “Mizohata (1962) later found that the even simpler equation ∂u/∂x + ix ∂u/∂y = F(x, y) depending on 2 real variables x and y sometimes has no solutions.”

**Sources:**

- [L. Hörmander, Differential equations without solutions, Mathematische Annalen, 1960](https://doi.org/10.1007/bf01361142)

### Lⁿ potentials exclude the \|x\|ᵏ counterexample to gradient unique continuation

**Remember:** On Ω ⊆ ℝⁿ, u satisfies the gradient inequality for V ≥ 0 when \|∇u\| ≤ V\|u\| almost everywhere, and V is locally in Lⁿ if Vⁿ is integrable on compact subsets.

*Rules out counterexamples.* MSC 35A02 (Uniqueness problems for PDEs: global uniqueness, local uniqueness, non-uniqueness), 35R45. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A function u on a domain Ω ⊆ ℝⁿ satisfies the gradient inequality with potential V ≥ 0 when \|∇u\| ≤ V\|u\| almost everywhere. The potential is locally in Lⁿ when Vⁿ is integrable on each compact subset of Ω.

**Problem.** Let u be locally Lipschitz on a domain in ℝⁿ, with \|∇u\| ≤ V\|u\| for some V locally in Lⁿ. If u vanishes at one point, then u is identically zero.

**How the definition helps.** The inequality gives \|∇u\|/\|u\| ≤ V, so \|∇u/u\|ⁿ is integrable on compact sets (our own). Theorem 3.7 of the same paper shows that this integral is infinite whenever a locally Lipschitz u vanishes somewhere but not everywhere. For u = \|x\|ᵏ with k ≥ 1, the best V is k/\|x\|, which lies in Lᵖ near 0 exactly when p &lt; n, so no smaller exponent works (our own).

**Paper or page:** [Unique continuation for a gradient inequality with Lⁿ potential](https://arxiv.org/abs/2402.15503v2). It says: “Suppose u:Ω→ℝ is a locally Lipschitz function on Ω satisfying \|∇u\|≤V\|u\| a.e. on Ω. If u(x₀)=0 at some x₀∈Ω, then u≡0.”

**Sources:** none listed.

### The frequency function turns strong unique continuation into monotonicity

**Remember:** For div(a∇u) = 0 on B₁, the frequency function N(r) is r times the integral of a∇u·∇u over the r-ball divided by a weighted r-sphere integral of u².

*Makes the theorem clean to state or prove.* MSC 35A02 (Uniqueness problems for PDEs: global uniqueness, local uniqueness, non-uniqueness), 35B60, 35J15. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a solution u of div(a∇u) = 0 on the unit ball B₁ ⊆ ℝⁿ, let H(r) be a weighted integral of u² over the sphere of radius r. The frequency function is N(r) = r times the integral of a∇u·∇u over the ball of radius r, divided by H(r). It measures the degree of u near the center, like the degree of a homogeneous polynomial.

**Problem.** If the coefficient matrix a is Lipschitz and uniformly elliptic, then N(r) is almost increasing in r. So a nonzero solution satisfies a doubling inequality and cannot vanish to infinite order at any point.

**How the definition helps.** The identity d/dr log(H/rⁿ⁻¹) = 2N/r turns a bound on N into a doubling bound for H (our own). Doubling bounds the order of vanishing at a point by the value of N, so infinite-order vanishing forces u = 0 (our own). Miller's example with Hölder continuous coefficients shows that some regularity is needed (our own), and the paper's abstract says that log-Lipschitz is essentially the sharp condition.

**Paper or page:** [Elliptic unique continuation below the Lipschitz threshold](https://arxiv.org/abs/2507.23614v2). It says: “Then the frequency function Nᵥᵃ̄(r) satisfies d/dr(log(Hᵥᵃ̄(r)/rⁿ⁻¹)) = 2Nᵥᵃ̄(r)/r, d/dr Nᵥᵃ̄(r) ≥ 0.”

**Sources:**

- [N. Garofalo and F.-H. Lin, Unique continuation for elliptic operators: a geometric-variational approach, Communications on Pure and Applied Mathematics, 1987](https://doi.org/10.1002/cpa.3160400305)
- [K. Miller, Nonunique continuation for uniformly parabolic and elliptic equations in self-adjoint divergence form with Hölder continuous coefficients, Archive for Rational Mechanics and Analysis, 1974](https://doi.org/10.1007/bf00247634)

### Causal support and adjoints force uniqueness

**Remember:** Retarded and advanced Green operators invert P on test sections with Gf in the causal future or past of supp f; P is Green hyperbolic if P and its formal adjoint have both.

*True by definition.* MSC 35A08 (Fundamental solutions to PDEs). arXiv math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A retarded Green operator G for P inverts P on smooth compactly supported test sections, PGf = GPf = f, and puts Gf in the causal future of the support of f. An advanced one uses the causal past. P is Green hyperbolic when P and its formal adjoint both have advanced and retarded Green operators.

**Problem.** A globally hyperbolic spacetime has no causal loops and has compact causal diamonds. On it, the retarded Green operator and the advanced Green operator of a Green hyperbolic operator are unique.

**How the definition helps.** Let G and G′ be two retarded Green operators, so w = Gf − G′f solves Pw = 0 and has support in a causal future (our own). Let ψ be the advanced Green operator of the formal adjoint P\* applied to a test section φ, so P\*ψ = φ. The supports of w and ψ meet in a compact set, so integration by parts gives ⟨w, φ⟩ = ⟨w, P\*ψ⟩ = ⟨Pw, ψ⟩ = 0. Reversing time gives uniqueness of the advanced Green operator.

**nLab:** [Green hyperbolic partial differential equation](https://ncatlab.org/nlab/show/Green+hyperbolic+partial+differential+equation). It says: “advanced and retarded Green functions of Green hyperbolic differential operator are unique”

**Sources:**

- [Christian Bär, Green-Hyperbolic Operators on Globally Hyperbolic Spacetimes.](https://doi.org/10.1007/s00220-014-2097-7)

### Division of tempered distributions gives tempered fundamental solutions

**Remember:** A fundamental solution of constant-coefficient P(D) is a distribution E with P(D)E = δ, which for tempered E Fourier-transforms to P(ξ)Ê(ξ) = 1.

*Makes the theorem clean to state or prove.* MSC 35A08 (Fundamental solutions to PDEs), 35E05, 46F10. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A fundamental solution of a constant-coefficient operator P(D) on ℝⁿ is a distribution E with P(D)E = δ. When E is tempered, the Fourier transform turns this equation into P(ξ)Ê(ξ) = 1.

**Problem.** Every nonzero constant-coefficient operator P(D) on ℝⁿ has a fundamental solution that is a tempered distribution.

**How the definition helps.** Tempered distributions have Fourier transforms, so P(D)E = δ becomes the algebraic equation P(ξ)Ê = 1, as the quote says. So the work goes into the division theorem: for every tempered S there is a tempered T with P·T = S (our own). Hörmander and Łojasiewicz proved this division theorem in 1958 and 1959 (our own).

**nLab:** [fundamental solution](https://ncatlab.org/nlab/show/fundamental+solution). It says: “The proof is using Fourier transform which sends the equation for the fundamental solution into an algebraic equation for the Fourier transform of the solution seeked”

**Sources:**

- [L. Hörmander, On the division of distributions by polynomials, Arkiv för Matematik, 1958](https://doi.org/10.1007/bf02589517)

### Gårding's root condition gives fundamental solutions supported in a half-space

**Remember:** Constant-coefficient P(D) is hyperbolic in direction N when its principal part Pₘ(N) ≠ 0 and P(ξ + iτN) ≠ 0 for all ξ ∈ ℝⁿ and τ &lt; −τ₀.

*True by definition. Confidence: medium.* MSC 35A08 (Fundamental solutions to PDEs), 35E05, 35L25. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A constant-coefficient operator P(D) on ℝⁿ is hyperbolic in the direction N when two things hold. Its principal part Pₘ does not vanish at N. Also, for some τ₀, P(ξ + iτN) ≠ 0 for all real ξ and all real τ &lt; −τ₀.

**Problem.** If P(D) is hyperbolic in the direction N, then it has a unique fundamental solution supported in the half-space x·N ≥ 0. The Cauchy problem with data on the planes x·N = c is then well-posed for smooth data.

**How the definition helps.** The root condition makes 1/P(ξ + iτN) analytic for τ &lt; −τ₀, so E is defined as an inverse Fourier–Laplace transform along such a shifted plane (our own). Gårding's lemma bounds \|P(ξ + iτN)\| below by \|Pₘ(N)\|(\|τ\| − τ₀)ᵐ, so Paley–Wiener–Schwartz puts the support of E in x·N ≥ 0 (our own). The usual definition of hyperbolicity asks for a well-posed Cauchy problem, and Gårding's 1951 theorem shows that the root condition is equivalent (our own).

**Wikipedia:** [Hyperbolic partial differential equation](https://en.wikipedia.org/wiki/Hyperbolic_partial_differential_equation). It says: “There is a well-developed theory for linear differential operators, due to Lars Gårding, in the context of microlocal analysis.”

**Sources:**

- [L. Gårding, Linear hyperbolic partial differential equations with constant coefficients, Acta Mathematica, 1951](https://doi.org/10.1007/bf02395740)

### Noncharacteristic D-modules extend Cauchy–Kovalevskaya to systems of equations

**Remember:** Y is noncharacteristic for a D-module M when M's characteristic variety, where its principal symbols vanish, meets the conormal bundle of Y only in the zero section.

*Makes the theorem clean to state or prove.* MSC 35A10 (Cauchy-Kovalevskaya theorems), 32C38, 35A27. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A coherent D-module M on a complex manifold X encodes a system of linear differential equations. Its characteristic variety is the common zero set, in the cotangent bundle, of the principal symbols of its equations. A submanifold Y is noncharacteristic for M when this variety meets the conormal bundle of Y only in the zero section.

**Problem.** If Y is noncharacteristic for a coherent D-module M, then the restriction of M to Y, the system induced on Y, is coherent. Holomorphic solutions of M near Y correspond to the holomorphic solutions of this restriction, and so do the higher Ext groups that measure obstructions.

**How the definition helps.** For one equation Pu = 0 of order m and a noncharacteristic hypersurface Y, the restriction of its D-module is free of rank m (our own). Its solutions are m holomorphic functions on Y, the Cauchy data, so degree zero is classical Cauchy–Kovalevskaya with uniqueness (our own). For overdetermined systems, the degree-one part gives the compatibility conditions that the quote mentions.

**Wikipedia:** [Cauchy–Kovalevskaya theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Kovalevskaya_theorem). It says: “This theorem involves a cohomological formulation, presented in the language of D-modules. The existence condition involves a compatibility condition among the non homogeneous parts of each equation and the vanishing of a derived functor Ext¹.”

**Sources:** none listed.

### Analytic wave front sets make analytic elliptic regularity a microlocal inclusion

**Remember:** (y, ξ) lies outside the analytic wave front set WFᴬ(f) when the Gaussian-windowed FBI transform decays like exp(−ε\|ξ\|) near (y, ξ).

*True by definition.* MSC 35A18 (Wave front sets in context of PDEs), 35A20, 35S05. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A covector (y, ξ) lies outside the analytic wave front set WFᴬ(f) when the FBI transform of f decays like exp(−ε\|ξ\|) near (y, ξ). The FBI transform is a Fourier transform with a Gaussian window. WFᴬ(f) is empty over an open set exactly when f is real analytic there.

**Problem.** Let P be an elliptic differential operator with analytic coefficients on an open set X. If Pf is analytic in X, then f is analytic in X.

**How the definition helps.** With this definition, analytic regularity follows from WFᴬ(f) ⊆ WFᴬ(Pf) ∪ char P, where char P is the zero set of the principal symbol. Ellipticity makes char P empty, so WFᴬ(f) ⊆ WFᴬ(Pf), which is empty, and f is analytic (our own). The work went into the inclusion, which replaces the classical bounds on the growth of all derivatives of f (our own).

**Wikipedia:** [Fourier–Bros–Iagolnitzer transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Bros%E2%80%93Iagolnitzer_transform). It says: “Theorem. Let P be an elliptic partial differential operator with analytic coefficients defined on an open subset X of Rⁿ. If Pf is analytic in X, then so too is f.”

**Paper or page:** [The Szegő kernel in analytic regularity and analytic Fourier Integral Operators](https://arxiv.org/abs/2306.15382v1). It says: “Let a be a formal analytic symbol on ℝⁿ. Then WF<sub>a</sub>(u)⊂{a₀=0}∪WF<sub>a</sub>(Op(a)u).”

**Sources:**

- [The Szegő kernel in analytic regularity and analytic Fourier Integral Operators, arXiv:2306.15382v1](https://arxiv.org/abs/2306.15382v1)

### Transverse wave fronts allow restriction

**Remember:** (x, ξ) lies outside the order-s wave front set WFˢ(u) when the Fourier transform of χu is (1+\|η\|²)ˢ-weighted L² on a cone around ξ for cutoff χ = 1 near x.

*Rules out counterexamples.* MSC 35A27 (Microlocal methods and methods of sheaf theory and homological algebra applied to PDEs). arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A covector (x,ξ) lies outside the order-s wave front set WFˢ(u) when u has Sobolev regularity of order s at x in direction ξ. Precisely, for some smooth compactly supported χ equal to one near x, the Fourier transform of χu is square-integrable with weight (1+\|η\|²)ˢ on an open cone around ξ. Conormal covectors of a submanifold, those that vanish on its tangent spaces, point in the frequency directions that restriction sums over (our own).

**Problem.** Let a smooth embedded submanifold of positive dimension have codimension c, let s &gt; c/2, and suppose WFˢ(u) contains no conormal covector of it. Then u has a restriction to the submanifold, and its order-(s − c/2) wave front set lies in the tangential parts of WFˢ(u) above it.

**How the definition helps.** Restriction sums the Fourier transform over the conormal directions, and order-s regularity there makes this sum converge when s &gt; c/2 (our own). The cited pullback theorem for the inclusion map gives the stated bound. Line measure in the plane is singular exactly at its conormal covectors, and its smooth approximations diverge on that line (our own).

**Paper or page:** [Spaces of distributions with Sobolev wave front in a fixed conic set: compactness, pullback by smooth maps and the compensated compactness theorem](https://arxiv.org/abs/2408.10741v1). It says: “If f has constant rank l ≥ 1, then this is valid when r₂ − r₁ ≥ (n − l)/2 and r₂ &gt; (n − l)/2.”

**Sources:**

- [Stevan Pilipović and Bojan Prangoski, Spaces of distributions with Sobolev wave front in a fixed conic set: compactness, pullback by smooth maps and the compensated compactness theorem](https://arxiv.org/abs/2408.10741v1)

### Runge approximation for P(D) is a support condition on test functions

**Remember:** Open X ⊆ ℝᵈ is P-convex for supports when each compact K ⊆ X has compact K′ ⊆ X holding supp φ whenever supp P̌(D)φ ⊆ K, where P̌(ξ) = P(−ξ).

*Makes the theorem clean to state or prove.* MSC 35A35 (Theoretical approximation in context of PDEs), 35E20. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let P(D) be a nonzero constant-coefficient operator and let P̌(ξ) = P(−ξ). An open set X ⊆ ℝᵈ is P-convex for supports when supports cannot escape to the edge of X under P̌(D). That is, for each compact K ⊆ X some compact K′ ⊆ X contains the support of every test function φ with supp P̌(D)φ ⊆ K.

**Problem.** Let X be P-convex for supports, and let Y ⊆ X be open. Then Y is P-convex for supports with solutions on X dense among solutions on Y exactly when every test function φ on X with supp P̌(D)φ ⊆ Y has supp φ ⊆ Y.

**How the definition helps.** By Hahn–Banach, density fails exactly when some compactly supported distribution kills the solutions on X but not those on Y (our own). P-convexity makes such distributions equal to P̌(D)φ with φ compactly supported, so density becomes a question about the support of φ (our own). For elliptic P this reduces to Malgrange's condition that no connected component of X ∖ Y is compact (our own).

**Paper or page:** [Quantitative Runge type approximation theorems for zero solutions of certain partial differential operators](https://arxiv.org/abs/2209.10794v2). It says: “For every φ ∈ 𝒟(X) with supp P̌(D)φ ⊆ Y it holds that supp φ ⊆ Y.”

**Sources:**

- [B. Malgrange, Existence et approximation des solutions des équations aux dérivées partielles et des équations de convolution, Annales de l'Institut Fourier 6, 1956, 271–355](https://doi.org/10.5802/aif.65)

### Well-prepared initial data remove fast sound waves from the low Mach limit

**Remember:** Initial Euler data are well prepared at Mach number ε when initial velocity is divergence-free and pressure constant up to errors small in ε.

*Rules out counterexamples.* MSC 35B25 (Singular perturbations in context of PDEs), 35Q31, 76N10. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Mach number ε is the ratio of a typical flow speed to the speed of sound. Initial data for the compressible Euler equations are well prepared when the initial velocity is divergence-free and the initial pressure constant, up to errors small in ε. Equivalently, the time derivative of the solution at t = 0 stays bounded as ε → 0.

**Problem.** For well-prepared smooth data, solutions of the compressible Euler equations with Mach number ε exist on a time interval independent of ε. On it they converge strongly to the solution of the incompressible Euler equations.

**How the definition helps.** Energy estimates keep the time derivative bounded for later times, so the solutions are compact in time and converge strongly to a divergence-free limit (our own). For other data, sound waves oscillate with frequency of order 1/ε; on a torus they persist, so the velocity converges only weakly (our own). In the whole space they disperse and decay locally, as in the second cited paper (our own).

**Paper or page:** [Weak solutions and singular limits for a compressible fluid-structure interaction problem with slip boundary conditions](https://arxiv.org/abs/2405.09908), [Zero Mach Number Limit of the Compressible Primitive Equations: Ill-prepared Initial Data](https://arxiv.org/abs/2208.02329). It says: “Then up to a certain time T &gt; 0, the weak solution (ϱ, u, w) converges to the strong solution of an Euler-plate interaction system, as the Mach number goes to zero and the Reynolds number tends to infinity.”

**Sources:**

- [S. Klainerman and A. Majda, Singular limits of quasilinear hyperbolic systems with large parameters and the incompressible limit of compressible fluids, Comm. Pure Appl. Math. 34 (1981), 481–524](https://doi.org/10.1002/cpa.3160340405)

### Bounding the flux by the energy makes the H-convergence class compact

**Remember:** Murat–Tartar M(α, β) requires Aξ·ξ ≥ max(α\|ξ\|², \|Aξ\|²/β), and Aₖ H-converges to A when solutions uₖ ∈ H¹₀ of −div(Aₖ∇uₖ) = f and fluxes Aₖ∇uₖ converge weakly to u and A∇u.

*Rules out counterexamples.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 74Q05. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Murat–Tartar class M(α, β) holds the measurable matrix fields A with A(x)ξ·ξ ≥ α\|ξ\|² and A(x)ξ·ξ ≥ \|A(x)ξ\|²/β for every vector ξ. Aₖ H-converges to A when, for each f, the solutions uₖ of −div(Aₖ∇uₖ) = f in H¹₀ converge weakly to the solution u for A. The fluxes Aₖ∇uₖ must also converge weakly in L² to A∇u.

**Problem.** Every sequence in M(α, β) has an H-converging subsequence, and every H-limit lies again in M(α, β). So M(α, β) is compact for H-convergence.

**How the definition helps.** Both bounds compare the energy density A∇u·∇u, the flux A∇u and the gradient, and the div–curl lemma passes all three to H-limits (our own). The naive bound \|A(x)ξ\| ≤ β\|ξ\| is not preserved (our own). Equal layers of I + sJ and I − sJ, with J a right-angle rotation, have α = 1 and β = √(1 + s²) (our own). Their H-limit diag(1, 1 + s²) has norm β², above β (our own).

**Paper or page:** [Homogenisation for Maxwell and Friends](https://arxiv.org/abs/2409.07084), [Evolutionary Equations are G-compact](https://arxiv.org/abs/2311.12213). It says: “there exists a topology τ on M(α,β,Ω) that induces local H-convergence and renders the space (M(α,β,Ω),τ) Hausdorff, compact, and even metrisable.”

**Sources:**

- [F. Murat and L. Tartar, H-convergence, in Topics in the Mathematical Modelling of Composite Materials, Birkhäuser (1997), 21–43](https://doi.org/10.1007/978-1-4612-2032-9_3)
- [L. Tartar, The General Theory of Homogenization, Lecture Notes of the Unione Matematica Italiana, Springer (2010)](https://doi.org/10.1007/978-3-642-05195-1)

### Ergodicity makes the effective coefficients of random media deterministic

**Remember:** A random medium is stationary if its statistics are translation-invariant, and ergodic if every translation-invariant event has probability 0 or 1.

*Rules out counterexamples.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35R60. arXiv math.AP, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A random medium A(x, ω) is stationary when its statistics do not change under translation. It is ergodic when every event that is unchanged by all translations has probability 0 or 1, so every translation-invariant function of the medium is almost surely constant.

**Problem.** For stationary ergodic random coefficients A(x, ω), the homogenized matrix of −div(A(x/ε, ω)∇u) is the same for almost every sample ω. The same holds for the effective Hamiltonian of convex, coercive random Hamilton–Jacobi equations.

**How the definition helps.** The effective matrix is unchanged by shifting the medium, since a fixed shift vanishes after rescaling, so ergodicity makes it almost surely constant (our own). The real work is Kozlov's theorem that the limit exists for almost every sample (our own). Without ergodicity it fails: a fair coin choosing between two randomly shifted periodic materials gives a stationary medium with a random effective matrix (our own).

**Paper or page:** [Stochastic homogenization for variational solutions of Hamilton-Jacobi equations](https://arxiv.org/abs/2105.04445), [Stochastic homogenization of a porous-medium type equation](https://arxiv.org/abs/2209.06342). It says: “we have the same conclusion, except that H̄(p;ω) now depends on ω ∈ Ω and is constant on each ergodic component of τ.”

**Sources:**

- [S. M. Kozlov, Averaging of random operators, Math. USSR-Sb. 37 (1980), 167–180](https://doi.org/10.1070/SM1980v037n02ABEH001948)

### G-convergence of symmetric matrices is Γ-convergence of their Dirichlet energies

**Remember:** Symmetric uniformly elliptic Aₖ G-converge to A if H¹₀ solutions of −div(Aₖ∇uₖ) = f converge weakly; Fₖ Γ-converge to F if lim inf Fₖ(uₖ) ≥ F(u) as uₖ → u and some Fₖ(uₖ) → F(u).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 49J45. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Symmetric uniformly elliptic matrices Aₖ G-converge to A when, for every f, the solutions of −div(Aₖ∇uₖ) = f in H¹₀ converge weakly to the solution for A. These solutions are the minimizers of ½∫Aₖ∇u·∇u − ⟨f, u⟩, so G-convergence speaks only about minimizers. Functionals Fₖ Γ-converge to F when every sequence uₖ → u has lim inf Fₖ(uₖ) ≥ F(u), and some sequence uₖ → u has Fₖ(uₖ) → F(u).

**Problem.** Let Fₖ(u, U) be the Dirichlet energy ∫ over U of Aₖ∇u·∇u, and F(u, U) the same for A. Symmetric matrices Aₖ G-converge to A if and only if Fₖ(·, U) Γ-converges to F(·, U) for every open U in a suitable family.

**How the definition helps.** Solutions are minimizers, and Γ-limits keep minimizers when a continuous term −⟨f, u⟩ is added, so Γ-convergence gives G-convergence (our own). Conversely, compactness and an integral representation theorem give every subsequence a further Γ-limit that is a quadratic energy, whose matrix must be the G-limit (our own). So the compactness of Γ-convergence gives Spagnolo's compactness theorem for G-convergence (our own).

**Paper or page:** [A closure theorem for Γ-convergence and H-convergence with applications to non-periodic homogenization](https://arxiv.org/abs/2402.19031). It says: “Then the following conditions are equivalent. (a) Aₖ G-converges to A; (b) Fₖ(·, U) Γ-converges to F(·, U) for every open set U ∈ 𝒰.”

**Sources:**

- [A closure theorem for Γ-convergence and H-convergence with applications to non-periodic homogenization](https://arxiv.org/abs/2402.19031)
- [G. Dal Maso, An Introduction to Γ-Convergence, Birkhäuser (1993)](https://doi.org/10.1007/978-1-4612-0327-8)

### Periodic unfolding turns two-scale convergence into ordinary weak convergence

**Remember:** Periodic unfolding sets Tε u(x, y) = u(ε\[x/ε\] + εy) on Ω × Y, while uε two-scale converges to u₀ when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for Y-periodic smooth φ.

*True by definition.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure). arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The periodic unfolding operator sends a function u on Ω to Tε u(x, y) = u(ε\[x/ε\] + εy) on Ω × Y. Here Y is the unit cell, ε\[x/ε\] is the corner of the cell of size ε containing x, and y is the position inside it. A sequence uε two-scale converges to u₀(x, y) when ∫uε(x)φ(x, x/ε) dx → ∫∫u₀(x, y)φ(x, y) dy dx for every smooth φ periodic in y.

**Problem.** A bounded sequence in L²(Ω) two-scale converges to u₀(x, y) if and only if its unfolded sequence Tε uε converges weakly to u₀ in L²(Ω × Y). The same holds with strong convergence on both sides.

**How the definition helps.** Unfolding a test φ(x, x/ε) gives a function close to φ(x, y), and ∫uv dx equals ∫∫Tε u Tε v dy dx up to boundary cells (our own). So the two-scale integral is an ordinary L² pairing on Ω × Y, and two-scale compactness becomes weak compactness of bounded sets in L²(Ω × Y) (our own). The work moves into the integration formula for Tε, a change of variables done cell by cell (our own).

**Paper or page:** [Homogenization Theory of Ion Transportation in Multicellular Tissue](https://arxiv.org/abs/2103.06019), [Explicit corrector in homogenization of monotone operators and its application to nonlinear dielectric elastomer composites](https://arxiv.org/abs/2304.01033). It says: “For bounded sequences in L²((0, T) × ω), the following two statements are equivalent (i) uε → u₀ weakly/strongly in the two-scale sense, (ii) 𝒯ᵋuε → u₀ weakly/strongly in L²((0, T) × Ω × Y).”

**Sources:**

- [D. Cioranescu, A. Damlamian and G. Griso, Periodic unfolding and homogenization, C. R. Math. Acad. Sci. Paris 335 (2002), 99–104](https://doi.org/10.1016/S1631-073X(02)02429-9)

### The inf–sup formula squeezes the effective Hamiltonian between minimum and maximum

**Remember:** The effective Hamiltonian H̄(P) is the infimum over smooth periodic φ of maxₓ H(x, P + ∇φ(x)).

*True by definition.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure), 35F21. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Hamiltonian H(x, p) is a function of position x and momentum p; here it is periodic in x, convex in p and coercive. Its effective Hamiltonian is H̄(P) = inf over smooth periodic φ of maxₓ H(x, P + ∇φ(x)). It is the lowest level to which a periodic correction φ can push the Hamiltonian at slope P.

**Problem.** For every slope P, minₓ H(x, P) ≤ H̄(P) ≤ maxₓ H(x, P). The effective Hamiltonian H̄ is again convex.

**How the definition helps.** The choice φ = 0 gives the upper bound, and at a minimum point x₀ of φ the gradient vanishes, which gives the lower bound (our own). The function tφ₁ + (1 − t)φ₂ is admissible at slope tP₁ + (1 − t)P₂, so convexity of H in p gives convexity of H̄ (our own). Usually H̄(P) is the one level c at which H(x, P + ∇v) = c has a periodic solution; the work is showing both definitions agree (our own).

**Paper or page:** [Homogenization of the G-Equation: a metric approach](https://arxiv.org/abs/2106.12636). It says: “The effective Hamiltonian H̄ is convex positively homogeneous and, in addition min<sub>x ∈ ℝᴺ</sub> H(x,P) ≤ H̄(P) ≤ max<sub>x ∈ ℝᴺ</sub> H(x,P) for any P ∈ ℝᴺ”

**Sources:**

- [G. Contreras, R. Iturriaga, G. P. Paternain and M. Paternain, Lagrangian graphs, minimizing measures and Mañé's critical values, Geom. Funct. Anal. 8 (1998), 788–809](https://doi.org/10.1007/s000390050074)

### Weighting surface integrals by ε makes periodic interfaces two-scale compact

**Remember:** Two-scale convergence on ε-periodic hole boundaries Γε tests functions against φ(x, x/ε) with surface measure scaled by ε.

*Makes the theorem clean to state or prove.* MSC 35B27 (Homogenization in context of PDEs; PDEs in media with periodic structure). arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** In a domain with holes of size ε repeated with period ε, the hole boundaries Γε have total area of order 1/ε. Two-scale convergence on Γε tests a function against φ(x, x/ε) with the surface measure multiplied by ε, which keeps the total weight bounded.

**Problem.** Suppose ε∫\|vε\|² dσ over Γε stays bounded. Then a subsequence of vε two-scale converges on Γε to a limit v₀(x, y), where y runs over the boundary Γ of the hole in one cell.

**How the definition helps.** The weighted measure ε dσ on Γε converges to dx times the surface measure on Γ, like a Riemann sum over the cells (our own). With this weight the surface pairing is a bounded functional on test functions, so the usual compactness argument applies (our own). Reactions, transmission conditions and Robin conditions on the holes then appear as integrals over Γ in the homogenized equation (our own).

**Paper or page:** [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270). It says: “There exist a subsequence (still denoted by ε) and a two-scale limit v₀(t,x,y) ∈ L²(\[0,T\] × Ω; L²(Γ)) such that vᵋ(t,x) two-scale converges to v₀(t,x,y)”

**Sources:**

- [Homogenization of Smoluchowski-type equations with transmission boundary conditions](https://arxiv.org/abs/2401.03270)

### Exponential weights make fast Fisher–KPP fronts linearly stable

**Remember:** The exponentially weighted norm of a perturbation v is the L² norm of exp(cz/2)v in moving coordinates z = x − ct.

*Makes the theorem clean to state or prove.* MSC 35B35 (Stability in context of PDEs), 35C07, 35K57. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The exponentially weighted norm of a perturbation v of a front is the L² norm of exp(cz/2)v, in the moving coordinate z = x − ct. This norm admits only perturbations that decay faster than exp(−cz/2) ahead of the front, where the unstable state 0 lies.

**Problem.** Take a front of uₜ = uₓₓ + f(u) with speed c &gt; 2√f′(0), where f(0) = f(1) = 0, f′(0) &gt; 0 and f′(u) ≤ f′(0) on \[0, 1\], as for u(1 − u). Its linearization has unstable spectrum in L², but in the exponentially weighted norm all its spectrum has Re λ ≤ f′(0) − c²/4 &lt; 0.

**How the definition helps.** Writing v = exp(−cz/2)w removes the drift and gives the self-adjoint operator w ↦ w″ + (f′(U) − c²/4)w (our own). Since f′(U) ≤ f′(0), its quadratic form is at most f′(0) − c²/4 times ‖w‖², so the spectrum lies left of that negative number (our own). In plain L², the state 0 ahead of the front gives spectrum up to Re λ = f′(0) &gt; 0 (our own).

**Paper or page:** [Spectral stability of the critical front in the extended Fisher-KPP equation](https://arxiv.org/abs/2009.01506). It says: “there exists a critical speed c\* = c\*(δ), and an exponent η = η\*(δ) &gt; 0 for the critical weight such that the right dispersion relation”

**Sources:**

- [D. H. Sattinger, On the stability of waves of nonlinear parabolic systems, Advances in Mathematics 22 (1976) 312–355](https://doi.org/10.1016/0001-8708(76)90098-0)

### Stability up to translation lets bistable fronts be asymptotically stable

**Remember:** A travelling front U(x − ct) is stable with asymptotic phase if every nearby solution converges to some translate U(x − ct − x₀).

*Rules out counterexamples. Confidence: medium.* MSC 35B35 (Stability in context of PDEs), 35C07, 35K57. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A travelling front U(x − ct) is stable with asymptotic phase if every solution starting close to it converges to some translate U(x − ct − x₀). The shift x₀ depends on the initial data.

**Problem.** Let f have exactly the zeros 0 &lt; a &lt; 1 in \[0, 1\], with f′(0), f′(1) &lt; 0, and let U be the decreasing front of uₜ = uₓₓ + f(u). Data in \[0, 1\] that stay above a far left and below a far right give solutions that converge exponentially to a translate of U.

**How the definition helps.** Every translate of a front is again a front, so translates start arbitrarily close to U and never converge to it; ordinary asymptotic stability therefore fails for every front (our own). Allowing convergence to some translate removes this counterexample, and the zero eigenvalue of the linearization, with eigenfunction U′, is exactly the translation direction (our own). Fife and McLeod proved convergence with super- and subsolutions built from shifted copies of U (our own).

**Paper or page:** [Wavefronts for degenerate diffusion-convection reaction equations with sign-changing diffusivity](https://arxiv.org/abs/2011.01034). It says: “admits a (unique up to space shifts) wavefront, with speed c and profile φ”

**Sources:**

- [P. C. Fife and J. B. McLeod, The approach of solutions of nonlinear diffusion equations to travelling front solutions, Archive for Rational Mechanics and Analysis 65 (1977) 335–361](https://doi.org/10.1007/BF00250432)

### The Evans function vanishes exactly at eigenvalues of a wave's linearization

**Remember:** The Evans function E(λ) is the determinant at z = 0 of λ-analytic bases of Y′ = A(z, λ)Y decaying at −∞ and +∞.

*True by definition. Confidence: medium.* MSC 35B35 (Stability in context of PDEs), 35C07. arXiv math.AP, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Write the eigenvalue problem of a travelling wave's linearization as a first-order system Y′ = A(z, λ)Y. The Evans function E(λ) is a determinant at z = 0: of a basis of solutions decaying at −∞ together with a basis decaying at +∞. These bases are chosen analytically in λ outside the essential spectrum.

**Problem.** Outside the essential spectrum, λ is an eigenvalue exactly when E(λ) = 0, and the order of the zero equals the algebraic multiplicity. So the number of eigenvalues inside a closed curve, counted with multiplicity, equals the winding number of E along it.

**How the definition helps.** An eigenfunction decays at both ends, so it lies in both spaces, and the determinant vanishes exactly when the two spaces meet (our own). E is analytic, so the argument principle counts its zeros along a closed curve, which direct study of the non-self-adjoint operator does not give (our own). The work moves to the proof that zero order equals multiplicity, by Alexander, Gardner and Jones (our own).

**Paper or page:** [An Evans function for the linearised 2D Euler equations using Hill's determinant](https://arxiv.org/abs/2101.05920). It says: “Consider the isolated eigenvalues c as given by the zeroes of the Evans function”

**Sources:**

- [J. Alexander, R. Gardner and C. Jones, A topological invariant arising in the stability analysis of travelling waves, Journal für die reine und angewandte Mathematik 410 (1990) 167–212](https://doi.org/10.1515/crll.1990.410.167)

### A log-Sobolev inequality is exactly exponential entropy decay for Fokker–Planck

**Remember:** A probability measure μ satisfies a log-Sobolev inequality with ρ &gt; 0 if ∫ f log f dμ ≤ 1/(2ρ) ∫ \|∇f\|²/f dμ for all f &gt; 0 with ∫ f dμ = 1.

*True by definition.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35Q84, 39B62. arXiv math.AP, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A probability measure μ = exp(−V)dx satisfies a log-Sobolev inequality with constant ρ &gt; 0 if a bound holds for every positive f with ∫ f dμ = 1. The relative entropy ∫ f log f dμ is at most 1/(2ρ) times the Fisher information ∫ \|∇f\|²/f dμ.

**Problem.** Take the Fokker–Planck equation ∂ₜp = ∇·(∇p + p∇V), and let Ent(t) be the relative entropy of p with respect to μ. Then Ent(t) ≤ exp(−2ρt)Ent(0) for all initial data exactly when μ satisfies the log-Sobolev inequality with constant ρ.

**How the definition helps.** Write p = fμ; then the time derivative of the relative entropy is minus the Fisher information of f (our own). So the inequality says that this derivative is at most −2ρ times the entropy, and Gronwall gives the decay (our own). Differentiating the decay at t = 0 gives back the inequality, so the work moves to proving it, for example by the Bakry–Émery criterion (our own).

**Wikipedia:** [Logarithmic Sobolev inequalities](https://en.wikipedia.org/wiki/Logarithmic_Sobolev_inequalities). It says: “A probability measure μ on ℝⁿ is said to satisfy the log-Sobolev inequality with constant C&gt;0 if for any smooth function f”

**Sources:**

- [L. Gross, Logarithmic Sobolev inequalities, American Journal of Mathematics 97 (1975) 1061–1083](https://doi.org/10.2307/2373688)

### A twisted H¹ norm proves exponential decay for kinetic Fokker–Planck

**Remember:** The twisted H¹ norm of h(x, v) has square ‖h‖² + a‖∇ᵥh‖² + 2b⟨∇ᵥh, ∇ₓh⟩ + c‖∇ₓh‖² in weighted L², with a, b, c &gt; 0 and b² &lt; ac.

*Makes the theorem clean to state or prove.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35Q84. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The twisted H¹ norm of h(x, v) has square ‖h‖² + a‖∇ᵥh‖² + 2b⟨∇ᵥh, ∇ₓh⟩ + c‖∇ₓh‖². Here a, b, c are positive with b² &lt; ac, and the norms and inner product are those of L² weighted by the equilibrium. The mixed term couples velocity and position derivatives.

**Problem.** Take ∂ₜh + v·∇ₓh − ∇V(x)·∇ᵥh = Δᵥh − v·∇ᵥh, where exp(−V) satisfies a Poincaré inequality and V has a bounded Hessian. Mean-zero solutions decay exponentially in the twisted H¹ norm, although the plain L² dissipation ‖∇ᵥh‖² vanishes on functions of x alone.

**How the definition helps.** The commutator of ∇ᵥ with the transport term v·∇ₓ is ∇ₓ, so the mixed term's time derivative contains −‖∇ₓh‖² (our own). With suitable small a, b, c the twisted H¹ norm is bounded by a constant times its own dissipation, and Gronwall gives exponential decay (our own). The plain L² norm has no such inequality, since its dissipation misses the position directions (our own).

**Paper or page:** [Trend to equilibrium and hypoelliptic regularity for the relativistic Fokker-Planck equation](https://arxiv.org/abs/2406.15139). It says: “If ε &gt;0 in (Pmat) is small enough, then d/dt E\[h(t)\] ≤ −2Λ E\[h(t)\], ∀ t &gt; 0 holds for a positive constant Λ (independent of h₀).”

**Sources:**

- [C. Villani, Hypocoercivity, Memoirs of the American Mathematical Society 202 (2009), no. 950](https://doi.org/10.1090/S0065-9266-09-00567-5)
- [J. Dolbeault, C. Mouhot and C. Schmeiser, Hypocoercivity for linear kinetic equations conserving mass, Transactions of the American Mathematical Society 367 (2015) 3807–3828](https://doi.org/10.1090/S0002-9947-2015-06012-7)

### Counting sign changes makes bounded one-dimensional parabolic solutions converge

**Remember:** The zero number z(w) counts the sign changes of w on an interval, while a multiple zero is a point where w = wₓ = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35K58. arXiv math.AP, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The zero number z(w) of a continuous function w on an interval is the number of its sign changes. A multiple zero of w is a point where w and its derivative wₓ both vanish.

**Problem.** Take uₜ = uₓₓ + f(x, u) on the interval \[0, 1\] with Neumann boundary conditions and smooth f. Every bounded solution converges to a single equilibrium as t → ∞.

**How the definition helps.** For the difference w of two solutions, z(w(t)) never increases, and it drops strictly whenever w has a multiple zero. The limit points of u(t) form a connected set of equilibria, and each equilibrium φ is fixed by φ(0), since φ′(0) = 0 (our own). With two equilibria among the limit points, u(t, 0) would cross φ(0) infinitely often for an equilibrium φ between them (our own). Each crossing is a multiple zero of u − φ at x = 0, so the finite zero number would drop infinitely often (our own).

**Paper or page:** [Exact blow-up profiles for the parabolic-elliptic Keller-Segel system in dimensions N≥3](https://arxiv.org/abs/2406.07201). It says: “Let z = z\[0,R\] denote the zero number in (0, R). Then (i) z(U(·, t))&lt;∞ for all t ∈ (t₁, t₂), (ii) the function t → z(U(·, t)) is nonincreasing”

**Sources:**

- [H. Matano, Convergence of solutions of one-dimensional semilinear parabolic equations, Journal of Mathematics of Kyoto University 18 (1978) 221–227](https://doi.org/10.1215/kjm/1250522572)

### The geometric control condition makes damped wave energy decay exponentially

**Remember:** On a compact boundaryless manifold, open ω satisfies the geometric control condition if every geodesic of some fixed length T meets ω.

*Makes the theorem clean to state or prove.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35L05, 93D15. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a compact Riemannian manifold without boundary, an open set ω satisfies the geometric control condition if every geodesic of some fixed length T meets ω. So no ray of high-frequency waves avoids ω for long.

**Problem.** Let a be smooth and nonnegative, with a &gt; 0 on a set ω that satisfies the geometric control condition. Then every solution of uₜₜ − Δu + a(x)uₜ = 0 has energy E(t) ≤ C exp(−ct)E(0), with C, c &gt; 0 the same for all solutions.

**How the definition helps.** High-frequency waves travel along geodesics, so every wave packet meets the damping within time T and loses a fixed fraction of its energy (our own). This gives an observability inequality, and hence decay by a fixed factor over each time T (our own). If a geodesic misses the closure of ω, Gaussian beams along it keep most of their energy for a long time, so no uniform rate exists (our own).

**Paper or page:** [Uniform stabilization of an acoustic system](https://arxiv.org/abs/2302.02726). It says: “satisfies the geometric control condition (GCC). Then, ‖(u, r)(t, ·) − (w, s)‖ₕ ≤ C e⁻ᶜᵗ ‖(u⁰, r⁰)‖ₕ, ∀ t ≥ 0, for some C, c &gt;0 independent of (u⁰, r⁰).”

**Sources:**

- [C. Bardos, G. Lebeau and J. Rauch, Sharp sufficient conditions for the observation, control, and stabilization of waves from the boundary, SIAM Journal on Control and Optimization 30 (1992) 1024–1065](https://doi.org/10.1137/0330055)
- [J. Rauch and M. Taylor, Exponential decay of solutions to hyperbolic equations in bounded domains, Indiana University Mathematics Journal 24 (1974) 79–86](https://doi.org/10.1512/iumj.1975.24.24004)

### The Łojasiewicz–Simon inequality sends each precompact gradient trajectory to one equilibrium

**Remember:** E satisfies the Łojasiewicz–Simon inequality near critical u\* when \|E(u) − E(u\*)\|<sup>(1−θ)</sup> ≤ C‖E′(u)‖ for some θ ∈ (0, 1/2\] and C.

*Rules out counterexamples.* MSC 35B40 (Asymptotic behavior of solutions to PDEs), 35B38, 35K58. arXiv math.AP, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An energy E satisfies the Łojasiewicz–Simon inequality near a critical point u\* if there are constants θ in (0, 1/2\] and C with one bound. For all u near u\*, \|E(u) − E(u\*)\| to the power 1 − θ is at most C‖E′(u)‖. Simon proved it for analytic energies on suitable function spaces.

**Problem.** For the gradient flow u′ = −E′(u) of such an energy, every solution with a precompact orbit converges to a single equilibrium. Without the inequality this can fail: Poláčik and Rybakowski found semilinear heat equations in two or more space dimensions with bounded solutions that do not converge.

**How the definition helps.** Along the flow the inequality gives d/dt (E(u) − E(u\*)) to the power θ ≤ −(θ/C)‖u′‖ (our own). So the trajectory has finite length near u\*, and a trajectory of finite length converges (our own). Without the inequality, the ω-limit set can be a continuum of equilibria that the solution circles forever (our own).

**Paper or page:** [Convergence problems in nonlocal dynamics with nonlinearity](https://arxiv.org/abs/2205.09213). It says: “E satisfies Łojasiewicz inequality near every point in ω(u), the ω-limit set of u. Then there exists ũ ∈ 𝒱 such that lim t→∞ ‖u(t) − ũ‖𝒱 = 0.”

**Sources:**

- [L. Simon, Asymptotics for a class of non-linear evolution equations, with applications to geometric problems, Annals of Mathematics 118 (1983) 525–571](https://doi.org/10.2307/2006981)
- [P. Poláčik and K. P. Rybakowski, Nonconvergent bounded trajectories in semilinear heat equations, Journal of Differential Equations 124 (1996) 472–494](https://doi.org/10.1006/jdeq.1996.0020)

### Exponential attractors give global attractors finite fractal dimension

**Remember:** An exponential attractor of S(t) is a compact set M with S(t)M ⊂ M and finite fractal dimension that attracts bounded sets exponentially fast.

*True by definition.* MSC 35B41 (Attractors), 37L30, 37L25. arXiv math.DS, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An exponential attractor of a semigroup S(t) is a compact set M with S(t)M ⊂ M and finite fractal dimension. It attracts bounded sets exponentially fast: the distance from S(t)B to M is at most C(B)exp(−ct). Unlike the global attractor, it need not satisfy S(t)M = M.

**Problem.** If a semigroup has a global attractor A and an exponential attractor M, then A lies in M. Hence A has finite fractal dimension.

**How the definition helps.** A is bounded and A = S(t)A, so A lies within C(A)exp(−ct) of the closed set M for every t, hence in M (our own). Fractal dimension does not increase on subsets, so A has dimension at most that of M (our own). The usual direct proof bounds the dimension of A by volume contraction; here the work moves to building M, for example from a squeezing property (our own).

**Paper or page:** [A panoramic view of exponential attractors](https://arxiv.org/abs/2506.10388). It says: “If the semigroup is asymptotically closed, then it has a global attractor A contained in M₀.”

**Sources:**

- [A panoramic view of exponential attractors (arXiv 2506.10388)](https://arxiv.org/abs/2506.10388)
- [R. Temam, Infinite-Dimensional Dynamical Systems in Mechanics and Physics, 2nd ed., Applied Mathematical Sciences 68, Springer, 1997](https://doi.org/10.1007/978-1-4612-0645-3)

### Pullback attraction gives random dynamical systems an invariant compact attractor

**Remember:** A pullback attractor is a random compact set A(ω) with φ(t, ω)A(ω) = A(θₜω) such that φ(t, θ₋ₜω)B approaches A(ω) as t → ∞ for each bounded B.

*Makes the theorem clean to state or prove.* MSC 35B41 (Attractors), 37L55. arXiv math.DS, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A pullback attractor of a random dynamical system φ, driven by a noise shift θ, is a random compact set A(ω) with φ(t, ω)A(ω) = A(θₜω). It attracts each bounded set B in the pullback sense: the distance from φ(t, θ₋ₜω)B to A(ω) tends to zero. So one starts at time −t and looks at the fixed time 0.

**Problem.** If a random dynamical system has a compact random absorbing set, it has a pullback attractor, almost surely unique. It is the closure of the union of the pullback ω-limit sets of all bounded sets.

**How the definition helps.** With the observation time fixed at 0, pullback images of a compact absorbing set behave like forward images under an autonomous semigroup (our own). So the autonomous argument makes the pullback ω-limit set nonempty, compact, invariant and attracting (our own). Forward attraction gives no fixed target, since the noise keeps moving the attracting set (our own).

**Wikipedia:** [Pullback attractor](https://en.wikipedia.org/wiki/Pullback_attractor). It says: “If a random dynamical system has a compact random absorbing set K, then the random global attractor is given by”

**Sources:**

- [H. Crauel and F. Flandoli, Attractors for random dynamical systems, Probability Theory and Related Fields 100 (1994) 365–393](https://doi.org/10.1007/bf01193705)

### An inertial manifold reduces attractor dynamics to an ordinary differential equation

**Remember:** An inertial manifold is an invariant Lipschitz graph over the first m eigenmodes of A that attracts all bounded sets exponentially fast.

*True by definition.* MSC 35B42 (Inertial manifolds), 37L25, 35B41. arXiv math.AP, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take an equation u′ + Au + f(u) = 0, where A is positive and self-adjoint with compact inverse. An inertial manifold is the graph of a Lipschitz map from the span of the first m eigenvectors of A to the other modes. The graph is invariant and attracts every bounded set exponentially fast.

**Problem.** If an inertial manifold exists, the global attractor lies in it. On the attractor, the dynamics are those of a Lipschitz ordinary differential equation for the first m modes.

**How the definition helps.** The attractor is bounded and invariant, so exponential attraction places it on the closed graph (our own). On the graph the high modes are a fixed function of the m low modes, so the equation closes on those m modes (our own). A finite-dimensional attractor alone gives no such Lipschitz equation; the work moves to existence, whose usual proof needs a large gap between consecutive eigenvalues of A (our own).

**Wikipedia:** [Inertial manifold](https://en.wikipedia.org/wiki/Inertial_manifold). It says: “Inertial manifolds are finite-dimensional, smooth, invariant manifolds that contain the global attractor and attract all solutions exponentially quickly.”

**Sources:**

- [C. Foias, G. R. Sell and R. Temam, Inertial manifolds for nonlinear evolutionary equations, Journal of Differential Equations 73 (1988) 309–353](https://doi.org/10.1016/0022-0396(88)90110-6)

### Pucci classes give every uniformly elliptic operator the Krylov–Safonov weak Harnack inequality

**Remember:** The Pucci class S̄(λ, Λ, f) holds continuous u solving M⁻(D²u) ≤ f in the viscosity sense, with M⁻(X) = min trace(AX) over symmetric A having eigenvalues in \[λ, Λ\].

*Makes the theorem clean to state or prove.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J60, 35D40. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Pucci operator M⁻(X) is the smallest value of trace(AX) over symmetric matrices A with eigenvalues between λ and Λ. The class S̄(λ, Λ, f) holds the continuous u with M⁻(D²u) ≤ f in the viscosity sense, tested by smooth functions touching u from below.

**Problem.** Let u ≥ 0 lie in S̄(λ, Λ, f) in the unit ball. Then the Lᵋ norm of u on the half ball is at most C(inf u on the half ball + ‖f‖ in Lⁿ), with ε &gt; 0 and C depending only on the dimension, λ and Λ.

**How the definition helps.** Every uniformly elliptic F with F(0) = 0 satisfies F ≥ M⁻, so each supersolution of F(D²u) = f lies in S̄(λ, Λ, f). So one estimate for the class covers all these equations at once, convex or not (our own). The class is invariant under adding constants and under scaling, so the estimate can be iterated across scales (our own). The work goes into the Krylov–Safonov measure estimate, proved with the Aleksandrov–Bakelman–Pucci maximum principle and a Calderón–Zygmund cube decomposition (our own).

**Paper or page:** [On W<sup>2,p</sup>-estimates for solutions of obstacle problems for fully nonlinear elliptic equations with oblique boundary conditions](https://arxiv.org/abs/2012.07442). It says: “Suppose that u ∈ S̄(λ,Λ,b,f) in the viscosity sense and u ≥ 0 in B₁. Then there exist p₀, C &gt; 0 depending only on n, λ, Λ and b such that ‖u‖<sub>L</sub><sup>p₀</sup>(B<sub>1</sub>/2) ≤ C(inf<sub>B</sub><sub>1</sub>/2 u + ‖f‖<sub>L</sub><sup>p</sup>(B₁)).”

**Sources:**

- [N. V. Krylov and M. V. Safonov, A certain property of solutions of parabolic equations with measurable coefficients, Mathematics of the USSR-Izvestiya 16 (1981), 151–164](https://doi.org/10.1070/IM1981v016n01ABEH001283)
- [Luis A. Caffarelli, Interior a priori estimates for solutions of fully non-linear equations, Annals of Mathematics 130 (1989), 189–213](https://doi.org/10.2307/1971480)

### Quasi-minima lie in De Giorgi classes, so they are Hölder continuous

**Remember:** For Q ≥ 1, u ∈ H¹ is a Q-minimum of the Dirichlet integral when ∫\|∇u\|² ≤ Q∫\|∇(u + φ)\|² over the support of each test function φ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 49N60, 35J20. arXiv math.AP, math.OC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A function u in H¹ is a Q-minimum of the Dirichlet integral, for some Q ≥ 1, when ∫\|∇u\|² ≤ Q∫\|∇(u + φ)\|² for each test function φ. Both integrals run over the support of φ, so no local change lowers the energy by more than the factor Q. A Q-minimum need not solve any equation.

**Problem.** Every Q-minimum of the Dirichlet integral lies in a De Giorgi class: its truncations (u − k)₊ and (k − u)₊ satisfy Caccioppoli inequalities. So it is locally Hölder continuous, and nonnegative Q-minima satisfy the Harnack inequality.

**How the definition helps.** Testing with φ = −η(u − k)₊, where η is a cut-off, and a hole-filling step give the Caccioppoli inequalities, with a constant that depends on Q (our own). They bound the energy of each truncation on a ball by its square integral on a larger ball (our own). A Q-minimum has no Euler–Lagrange equation, so a class defined by energy inequalities is what lets De Giorgi's theorem reach it (our own). The work goes into the theorems for the class: De Giorgi's Hölder estimate and DiBenedetto and Trudinger's Harnack inequality (our own).

**Paper or page:** [Local boundedness of minimizers under unbalanced Orlicz growth conditions](https://arxiv.org/abs/2309.16803). It says: “Then any local quasi-minimizer of the functional ℱ in … is locally bounded in Ω.”

**Sources:**

- [Mariano Giaquinta and Enrico Giusti, On the regularity of the minima of variational integrals, Acta Mathematica 148 (1982), 31–46](https://doi.org/10.1007/BF02392725)
- [Emmanuele DiBenedetto and Neil S. Trudinger, Harnack inequalities for quasi-minima of variational integrals, Annales de l'Institut Henri Poincaré C, Analyse non linéaire 1 (1984), 295–308](https://doi.org/10.1016/s0294-1449(16)30424-3)

### Scalar unknowns exclude De Giorgi's unbounded solution of an elliptic system

**Remember:** A scalar equation has a single real-valued unknown u, whose order lets truncations (u − k)₊ = max(u − k, 0) lie in H¹ as test functions.

*Rules out counterexamples. Confidence: medium.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J47. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A scalar equation has one real-valued unknown u. Real numbers are ordered, so each truncation (u − k)₊ = max(u − k, 0) is defined and lies in H¹ with u. These truncations serve as test functions in the equation.

**Problem.** Every H¹ weak solution of one uniformly elliptic divergence-form equation with bounded measurable coefficients is locally Hölder continuous. For systems this fails: for n ≥ 3, De Giorgi gave one with the unbounded solution x/\|x\|ᵞ, where 1 &lt; γ &lt; n/2.

**How the definition helps.** Testing with truncations gives Caccioppoli inequalities on every level set, and these drive the whole scalar proof (our own). For a system, testing one equation with a truncation of one component leaves cross terms with no sign (our own). The field x/\|x\|ᵞ lies in H¹ because 2γ &lt; n, and it is unbounded near 0 because γ &gt; 1 (our own).

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “in the case when the solution is vector-valued rather than scalar-valued, it need not be analytic; the example of De Giorgi consists of an elliptic system with bounded coefficients, while the one of Giusti and Miranda has analytic coefficients.”

**Sources:** none listed.

### Second order excludes Maz'ya's irregular solutions of higher-order elliptic equations

**Remember:** A second-order equation takes weak solutions in H¹, the space with one L² derivative, which stays closed under truncation (u − k)₊.

*Rules out counterexamples. Confidence: medium.* MSC 35B65 (Smoothness and regularity of solutions to PDEs), 35J30, 35J62. arXiv math.AP. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A second-order equation has its weak solutions in H¹, the functions with one square-integrable derivative. This space is closed under truncation: (u − k)₊ lies in H¹, with gradient ∇u where u &gt; k and 0 elsewhere. H² is not closed under truncation, because truncation creates a corner.

**Problem.** For one unknown, every weak solution of a second-order uniformly elliptic divergence-form equation with bounded measurable coefficients is locally Hölder continuous. Maz'ya showed that single quasilinear elliptic equations of order greater than two can have nonregular solutions, even with analytic coefficients.

**How the definition helps.** Truncation keeps a function in H¹, so a second-order equation can be tested with the truncations of its own solution (our own). A fourth-order equation needs test functions in H², which truncation leaves, so the level-set argument has nothing to test with (our own). Maz'ya's examples show that the order condition cannot simply be dropped.

**Wikipedia:** [Hilbert's nineteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_nineteenth_problem). It says: “Maz'ya (1968) gave several counterexamples involving a single elliptic equation of order greater than two with analytic coefficients.”

**Sources:**

- [V. G. Maz'ya, Examples of nonregular solutions of quasilinear elliptic equations with analytic coefficients, Functional Analysis and Its Applications 2 (1968), 230–234](https://doi.org/10.1007/BF01076124)

### Boundary conditions in the viscosity sense survive the loss of boundary data

**Remember:** At a boundary point, u = g holds in the viscosity sense when smooth touching tests satisfy min(F, u − g) ≤ 0 for subsolutions and max(F, u − g) ≥ 0 for supersolutions.

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 35B25. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Dirichlet condition u = g holds in the viscosity sense at a boundary point when smooth tests touching u there satisfy either the equation or the boundary condition in the right direction. For a subsolution this means min(F(x, u, Dφ, D²φ), u − g) ≤ 0 there. For a supersolution it means max(F(x, u, Dφ, D²φ), u − g) ≥ 0.

**Problem.** As ε → 0, the solutions of −εu″ + u′ = 1 on (0, 1) with u(0) = u(1) = 0 converge to x, uniformly on \[0, 1 − δ\] for each δ &gt; 0. The limit is the unique viscosity solution of u′ = 1 with both boundary conditions in the viscosity sense, although its value at 1 is 1.

**How the definition helps.** At x = 1, every test touching x from above within \[0, 1\] has slope at most 1, so the subsolution test holds (our own). Also u − g = 1 &gt; 0 there, which gives the supersolution test, so the boundary layer of width about ε may vanish in the limit (our own). Half-relaxed limits of the uε solve the generalized problem, and its comparison principle gives uniform convergence away from the layer (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “There is a generalized notion of boundary condition, in the viscosity sense. The solution to a boundary problem with generalized boundary conditions is solvable whenever the comparison principle holds.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Closed second-order jets let the theorem on sums be stated

**Remember:** The closed superjet of u at x consists of limits (p, X) of gradients and Hessians of smooth functions touching u from above at xₖ → x with u(xₖ) → u(x).

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 35B51. arXiv math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The closed superjet of u at x is a set of pairs (p, X). Each pair is a limit of gradients and Hessians of smooth functions touching u from above at points xₖ → x with u(xₖ) → u(x). For continuous F, an upper semicontinuous u is a viscosity subsolution exactly when F(x, u(x), p, X) ≤ 0 for every pair in its closed superjet.

**Problem.** Let u be upper and v lower semicontinuous, and let u(x) − v(y) − α\|x − y\|²/2 have a local maximum at (x̂, ŷ). Then, with p = α(x̂ − ŷ), there are symmetric X ≤ Y with (p, X) in the closed superjet of u at x̂, (p, Y) in the closed subjet of v at ŷ, and −3αI ≤ diag(X, −Y) ≤ 3α times the block matrix with rows (I, −I) and (−I, I).

**How the definition helps.** The matrices X and Y are usually not Hessians of tests at x̂ and ŷ, but limits of Hessians of sup-convolutions at nearby points, so only the closed jets contain them (our own). With closed jets, the subsolution and supersolution inequalities apply directly to (p, X) and (p, Y), and X ≤ Y lets degenerate ellipticity compare them (our own). The work went into the proof of the theorem itself, by sup-convolution, Aleksandrov's theorem and Jensen's lemma (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “See for example the section II.4 of Fleming and Soner's book or the definition using semi-jets in the Users Guide.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Defining the critical value by subsolutions singles out the solvable Hamilton–Jacobi level

**Remember:** Mañé's critical value c(H) is the least constant c for which H(x, du) = c admits a global continuous viscosity subsolution on a closed manifold M.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35F21, 37J51. arXiv math.AP, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let H(x, p) on a closed manifold M be continuous, convex and superlinear in p. Mañé's critical value c(H) is the smallest constant c for which H(x, du) = c has a continuous viscosity subsolution on all of M. A viscosity subsolution u satisfies H(x, dφ(x)) ≤ c whenever a smooth φ touches u from above at x.

**Problem.** The equation H(x, du) = c has a continuous viscosity solution on all of M exactly when c = c(H). At this level the solutions are Fathi's weak KAM solutions, the fixed points of the Lax–Oleinik semigroup up to adding c(H)t.

**How the definition helps.** Below c(H) there is not even a subsolution, by the definition (our own). Above c(H), smoothing a subsolution at level c(H) gives a smooth w with H(x, dw) &lt; c (our own). At a minimum of u − w, a solution u would need H(x, dw) ≥ c, which is impossible (our own). At c(H) itself the work went into Fathi's construction of a solution as a fixed point of the Lax–Oleinik semigroup (our own).

**Paper or page:** [Convergence of the solutions of the nonlinear discounted Hamilton-Jacobi equation: The central role of Mather measures](https://arxiv.org/abs/2301.10478). It says: “There exists a unique constant c=c(ℌ), namely the critical value, such that the Hamilton–Jacobi equation ℌ(x,dₓu)=c has a continuous global viscosity solution u: M→ℝ.”

**Sources:**

- [A. Fathi, Théorème KAM faible et théorie de Mather sur les systèmes lagrangiens, Comptes Rendus de l'Académie des Sciences, Série I, 324 (1997) 1043–1046](https://doi.org/10.1016/S0764-4442(97)87883-4)

### Domination makes viscosity subsolutions of convex Hamiltonians uniformly Lipschitz

**Remember:** A function u is dominated by L + c if u(γ(b)) − u(γ(a)) ≤ ∫<sub>a</sub><sup>b</sup> (L(γ, γ̇) + c) for every absolutely continuous curve γ on \[a, b\].

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35F21, 37J51. arXiv math.AP, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let H on a closed Riemannian manifold M be convex and superlinear in p, with Lagrangian L. A function u is dominated by L + c when a bound holds for every absolutely continuous curve γ on \[a, b\]. The bound is u(γ(b)) − u(γ(a)) ≤ ∫ from a to b of (L(γ, γ̇) + c).

**Problem.** Every continuous viscosity subsolution of H(x, du) = c is Lipschitz, with a constant that depends only on H and c. So the subsolutions that vanish at a fixed point form a compact set in the uniform topology.

**How the definition helps.** Apply domination to a unit-speed shortest geodesic from x to y: the increase u(y) − u(x) is at most (A + c)d(x, y), where A is the maximum of L on unit vectors (our own). Exchanging x and y gives the Lipschitz bound; domination passes to uniform limits, so the Arzelà–Ascoli theorem gives compactness (our own). The usual proof bounds the slopes in the superdifferential D⁺u by coercivity of H (our own). Here the work went into the theorem that subsolutions are dominated, which uses convexity (our own).

**Paper or page:** [Convergence of the solutions of the nonlinear discounted Hamilton-Jacobi equation: The central role of Mather measures](https://arxiv.org/abs/2301.10478). It says: “A function u ∈ C(M) is a viscosity subsolution of ℌ(x,dₓu)=c(ℌ) if and only if it satisfies: for every absolutely continuous curve γ:\[a,b\]→M, we have u(γ(b))−u(γ(a)) ≤ ∫ₐᵇ𝔏(γ(s),γ̇(s))+c(ℌ) ds.”

**Sources:**

- [A. Fathi, Théorème KAM faible et théorie de Mather sur les systèmes lagrangiens, Comptes Rendus de l'Académie des Sciences, Série I, 324 (1997) 1043–1046](https://doi.org/10.1016/S0764-4442(97)87883-4)

### Mather measures select the limit of discounted Hamilton–Jacobi solutions

**Remember:** A Mather measure is a probability measure on the tangent bundle invariant under the Lagrangian flow that minimizes the average of L.

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 35B40, 37J51. arXiv math.AP, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let H on a closed manifold be convex and superlinear in p, with Lagrangian L. Its critical value c(H) is the one constant c for which H(x, du) = c has a viscosity solution. A Mather measure is a probability measure on the tangent bundle that is invariant under the Lagrangian flow and minimizes the average of L.

**Problem.** For λ &gt; 0 let uλ be the unique viscosity solution of λu + H(x, du) = c(H). As λ → 0, uλ converges uniformly to the largest subsolution w of H(x, du) = c(H) with ∫w dμ ≤ 0 for every Mather measure μ.

**How the definition helps.** Integrating λuλ + H(x, duλ) ≤ c(H) against a Mather measure kills the gradient term on average (our own). This leaves λ∫uλ dμ ≤ ∫(L + c(H)) dμ = 0, so every limit satisfies the constraint (our own). The hard step shows that every limit lies above each constrained subsolution, using measures from optimal curves of the discounted problem (our own). The critical equation has many solutions, and the Mather measures state which one is chosen (our own).

**Paper or page:** [Convergence of the solutions of the nonlinear discounted Hamilton-Jacobi equation: The central role of Mather measures](https://arxiv.org/abs/2301.10478). It says: “Moreover, The family uλ uniformly converges, as λ→0, to a single solution to equation G(x, dₓu)=c(G)”

**Sources:**

- [A. Davini, A. Fathi, R. Iturriaga and M. Zavidovique, Convergence of the solutions of the discounted Hamilton–Jacobi equation, Inventiones Mathematicae 206 (2016) 29–55](https://doi.org/10.1007/s00222-016-0648-6)

### Pucci extremal operators give one Hölder estimate for all uniformly elliptic equations

**Remember:** F(M, x) is uniformly elliptic when M⁻(N) ≤ F(M + N, x) − F(M, x) ≤ M⁺(N), where Pucci operators M⁺, M⁻ extremize tr(AM) for symmetric A with eigenvalues in \[λ, Λ\].

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 35J60, 35B65. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For 0 &lt; λ ≤ Λ, the Pucci operator M⁺(M) is the largest value of tr(AM) over symmetric A with eigenvalues in \[λ, Λ\], and M⁻(M) is the smallest. An operator F(M, x) is uniformly elliptic when M⁻(N) ≤ F(M + N, x) − F(M, x) ≤ M⁺(N) for all symmetric M and N.

**Problem.** Every viscosity solution of M⁻(D²u) ≤ \|f\| and M⁺(D²u) ≥ −\|f\| in the unit ball is α-Hölder on the half ball, with norm at most C(sup \|u\| + ‖f‖ in Lⁿ). Here α in (0, 1) and C depend only on n, λ and Λ, so the bound covers every uniformly elliptic equation F(D²u, x) = f with F(0, x) = 0.

**How the definition helps.** Uniform ellipticity says exactly that F(D²u, x) − F(0, x) lies between M⁻(D²u) and M⁺(D²u), so every solution satisfies the two Pucci inequalities with right side f − F(0, x) (our own). The Krylov–Safonov argument then runs once, for two fixed inequalities, instead of once for each equation (our own). The work went into its measure estimate, which rests on the Aleksandrov–Bakelman–Pucci estimate (our own).

**Paper or page:** [A Visual Approach to the Regularity Theory for Fully Nonlinear Elliptic Equations](https://arxiv.org/abs/2401.14638). It says: “Let Ω ⊆ ℝⁿ open and F ∈ C(ℝⁿˣⁿsym × Ω) be uniformly elliptic with respect to \[λ,Λ\]. Given u ∈ C²(Ω) and f(x) := F(D²u,x)−F(0,x) we have that”

**Sources:**

- [L. A. Caffarelli, Interior a priori estimates for solutions of fully non-linear equations, Annals of Mathematics 130 (1989) 189–213](https://doi.org/10.2307/1971480)
- [L. A. Caffarelli and X. Cabré, Fully Nonlinear Elliptic Equations, AMS Colloquium Publications 43 (1995)](https://doi.org/10.1090/coll/043)

### Semicontinuous envelopes make Perron's method produce viscosity solutions

**Remember:** The upper and lower semicontinuous envelopes of locally bounded W are the least upper semicontinuous function ≥ W and greatest lower semicontinuous function ≤ W.

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 35A01. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Viscosity subsolutions need only be upper semicontinuous, and supersolutions only lower semicontinuous. For a locally bounded W, the subsolution test is applied to its upper envelope U, the smallest upper semicontinuous function above W. The supersolution test is applied to its lower envelope L, the largest lower semicontinuous function below W.

**Problem.** Let W be the pointwise supremum of all subsolutions between a subsolution f and a supersolution g ≥ f. Then U is a subsolution and L is a supersolution; under comparison, with f and g continuous and equal on the boundary, W is the unique viscosity solution.

**How the definition helps.** A test touching U from above can be moved to touch one member of the family at a nearby point, so U passes the subsolution test (our own). If L failed the supersolution test at a point, adding a small bump there would give a larger subsolution below g, which contradicts the choice of W (our own). Comparison then gives U ≤ L, and L ≤ W ≤ U always holds, so all three agree and W is continuous (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “The existence of solutions holds in all cases where the comparison principle holds and the boundary conditions can be enforced in some way (through barrier functions in the case of a Dirichlet boundary condition).”

**Sources:**

- [H. Ishii, Perron's method for Hamilton–Jacobi equations, Duke Mathematical Journal 55 (1987) 369–384](https://doi.org/10.1215/S0012-7094-87-05521-9)
- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Semiconvexity makes the maxima of tilted functions fill positive measure

**Remember:** A function φ on ℝⁿ is semiconvex with constant C when φ + C\|x\|²/2 is convex.

*Rules out counterexamples.* MSC 35D40 (Viscosity solutions to PDEs), 26B25. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A function φ on ℝⁿ is semiconvex with constant C when φ + C\|x\|²/2 is convex. So wherever φ is twice differentiable its Hessian is at least −C times the identity.

**Problem.** Let φ be semiconvex with a strict local maximum at x̂, and let K be the set of points within r of x̂ where φ(y) + p·y has a local maximum for some \|p\| ≤ δ. For small r, δ &gt; 0, the set K has positive Lebesgue measure.

**How the definition helps.** For C² φ, at each such maximum Dφ = −p and −C ≤ D²φ ≤ 0 (our own). So the area formula gives \|K\| ≥ (volume of the δ-ball)/Cⁿ, and smoothing handles general φ (our own). Without semiconvexity this fails: for φ = −\|x\|, every tilt with \|p\| &lt; 1 has its maximum only at 0, so K = {0} (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “The breakthrough result came with the method introduced by Robert Jensen in 1988 to prove the comparison principle using a regularized approximation of the solution which has a second derivative almost everywhere”

**Sources:**

- [R. Jensen, The maximum principle for viscosity solutions of fully nonlinear second order partial differential equations, Archive for Rational Mechanics and Analysis 101 (1988) 1–27](https://doi.org/10.1007/BF00281780)
- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### The user's guide structure condition turns comparison into the theorem on sums

**Remember:** The structure condition makes F uniformly increasing in u with rate γ &gt; 0 and bounds F(y, r, α(x − y), Y) − F(x, r, α(x − y), X) by ω(α\|x − y\|² + \|x − y\|) for coupled X, Y.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35B51, 35J60. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Crandall, Ishii and Lions ask that F be uniformly increasing in u: F(x, r, p, X) − F(x, s, p, X) ≥ γ(r − s) for r ≥ s, with γ &gt; 0. They also ask for a modulus ω with F(y, r, α(x − y), Y) − F(x, r, α(x − y), X) ≤ ω(α\|x − y\|² + \|x − y\|). This must hold whenever X and Y satisfy the block inequality that the theorem on sums produces.

**Problem.** On a bounded open set, let F satisfy the structure condition, and let u be an upper semicontinuous subsolution and v a lower semicontinuous supersolution of F(x, u, Du, D²u) = 0. If u ≤ v on the boundary, then u ≤ v everywhere, so the Dirichlet problem has at most one viscosity solution.

**How the definition helps.** The condition asks for exactly the inequality that the theorem on sums supplies, so comparison takes a few lines (our own). If u − v had a positive maximum, the theorem on sums applied to u(x) − v(y) − α\|x − y\|²/2 gives matrices X and Y that meet the condition's hypothesis (our own). Subtracting the two viscosity inequalities gives γ(u(x̂) − v(ŷ)) ≤ ω(α\|x̂ − ŷ\|² + \|x̂ − ŷ\|), which tends to 0 as α → ∞, a contradiction (our own). The condition holds, for example, for −tr(σ(x)σ(x)ᵀX) with Lipschitz σ; checking it for each equation is the remaining work (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “The uniqueness of solutions requires some extra structural assumptions on the equation. Yet it can be shown for a very large class of degenerate elliptic equations.”

**Sources:**

- [M. G. Crandall, H. Ishii and P.-L. Lions, User's guide to viscosity solutions of second order partial differential equations, Bulletin of the American Mathematical Society 27 (1992) 1–67](https://doi.org/10.1090/S0273-0979-1992-00266-5)

### Uniform ellipticity puts differences of solutions in the Pucci class

**Remember:** F is uniformly elliptic when M⁻(N) ≤ F(M + N) − F(M) ≤ M⁺(N) for all symmetric matrices M and N, with Pucci extremal operators M⁻ and M⁺.

*True by definition.* MSC 35D40 (Viscosity solutions to PDEs), 35J60, 35B65. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** F is uniformly elliptic when M⁻(N) ≤ F(M + N) − F(M) ≤ M⁺(N) for all symmetric matrices M and N. Here M⁻ and M⁺ are the Pucci extremal operators with ellipticity constants λ and Λ. So F(M + N) − F(M) is controlled by N alone, whatever the base matrix M.

**Problem.** If u and v are viscosity solutions of the same uniformly elliptic equation F(D²w) = 0, then M⁻(D²(u − v)) ≤ 0 ≤ M⁺(D²(u − v)) in the viscosity sense. So every viscosity solution of F(D²u) = 0 is C¹˒ᵅ inside its domain, with estimates depending only on n, λ and Λ.

**How the definition helps.** For smooth u and v, taking M = D²v and N = D²(u − v) squeezes 0 = F(D²u) − F(D²v) between the two Pucci operators of D²(u − v) (our own). Because F has no x, a difference quotient of a solution is a difference of two solutions, so it lies in the Pucci class (our own). The Pucci Hölder estimate and a short iteration then give Hölder continuous first derivatives (our own). For nonsmooth solutions the work went into Caffarelli's theorem that the difference still lies in the class (our own).

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “Further regularity properties of viscosity solutions were obtained, especially in the uniformly elliptic case with the work of Luis Caffarelli.”

**Sources:**

- [L. A. Caffarelli, Interior a priori estimates for solutions of fully non-linear equations, Annals of Mathematics 130 (1989) 189–213](https://doi.org/10.2307/1971480)
- [L. A. Caffarelli and X. Cabré, Fully Nonlinear Elliptic Equations, AMS Colloquium Publications 43 (1995)](https://doi.org/10.1090/coll/043)

### Viscosity solutions survive uniform limits, so monotone numerical schemes converge

**Remember:** Continuous u is a viscosity solution if C² tests φ touching u from above give F(x, u, Dφ, D²φ) ≤ 0 and touching from below give ≥ 0.

*Makes the theorem clean to state or prove.* MSC 35D40 (Viscosity solutions to PDEs), 65N12. arXiv math.AP, math.NA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A continuous u is a viscosity solution if every C² test function φ touching u from above at x gives F(x,u(x),Dφ(x),D²φ(x)) ≤ 0, and every one touching from below gives ≥ 0. Subsolutions and supersolutions use one test each and need only semicontinuity. Derivatives fall on φ and not on u, so the tests pass to one-sided limits of approximations (our own).

**Problem.** Barles–Souganidis theorem (1991): let the equation have a strong comparison principle. Then a monotone, stable and consistent scheme converges locally uniformly to the viscosity solution.

**How the definition helps.** The upper and lower half-relaxed limits of the stable scheme's solutions are a subsolution and a supersolution, because monotonicity and consistency pass the touching tests to them (our own). Comparison puts the upper limit below the lower limit, and the reverse holds by construction. So the two limits coincide, which gives local uniform convergence.

**Wikipedia:** [Viscosity solution](https://en.wikipedia.org/wiki/Viscosity_solution). It says: “Based on their stability properties, Barles and Souganidis obtained a very simple and general proof of convergence of finite difference schemes.”

**Sources:**

- [G. Barles, P. E. Souganidis, Convergence of approximation schemes for fully nonlinear second order equations, Asymptotic Analysis 4 (1991) 271–283](https://doi.org/10.3233/ASY-1991-4305)

### Ehrenpreis's fundamental principle writes every solution as an exponential integral

**Remember:** The characteristic variety of P₁(D), …, Pₖ(D) is the common zero set ζ ∈ ℂⁿ of all Pⱼ(ζ), whose points yield exponential solutions exp(i x·ζ).

*Makes the theorem clean to state or prove.* MSC 35E20 (General theory of PDEs and systems of PDEs with constant coefficients), 35A01. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The characteristic variety of a system P₁(D), …, Pₖ(D) of constant-coefficient operators is the set of ζ ∈ ℂⁿ where every Pⱼ(ζ) vanishes. Each point ζ of it gives an exponential solution exp(i x·ζ), and points of higher multiplicity also give polynomial multiples of it.

**Problem.** Let Ω ⊆ ℝⁿ be convex and open. Every smooth solution of P₁(D)u = … = Pₖ(D)u = 0 on Ω is an integral of exponential-polynomial solutions over the characteristic variety.

**How the definition helps.** Applying P(D) to exp(i x·ζ) multiplies it by P(ζ), so points of the characteristic variety give exactly the exponential solutions (our own). The principle says that these, with their polynomial multiples, generate every solution, as sums of polynomials times exponentials do for one equation in one variable (our own). The analysis goes into a Paley–Wiener division theorem for the ideal of the Pⱼ, proved by Ehrenpreis, Malgrange and Palamodov (our own).

**Wikipedia:** [Ehrenpreis's fundamental principle](https://en.wikipedia.org/wiki/Ehrenpreis%27s_fundamental_principle). It says: “Every solution of a system (in general, overdetermined) of homogeneous partial differential equations with constant coefficients can be represented as the integral with respect to an appropriate Radon measure over the complex “characteristic variety” of the system.”

**Sources:**

- [F. Treves, Ehrenpreis and the Fundamental Principle, in From Fourier Analysis and Number Theory to Radon Transforms and Geometry, Developments in Mathematics 28, Springer, 2012, 491–507](https://doi.org/10.1007/978-1-4614-4075-8_24)

### Renormalized transport solutions are unique because their squares also solve the equation

**Remember:** A weak solution u of ∂ₜu + b·∇u = 0 is renormalized if β(u) is also a weak solution for every smooth β with bounded derivative.

*True by definition. Confidence: medium.* MSC 35F10 (Initial value problems for linear first-order PDEs), 35D30. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A weak solution u of ∂ₜu + b·∇u = 0 is renormalized if β(u) is also a weak solution for every smooth β with bounded derivative. So the chain rule, which smooth solutions obey, becomes part of the notion of solution.

**Problem.** On the torus, let the velocity field b be integrable in time with values in the Sobolev space W¹,¹ and have bounded divergence. Then every bounded initial datum has exactly one bounded weak solution of the transport equation.

**How the definition helps.** Uniqueness is short once the difference u of two solutions is renormalized (our own). Then u² solves the equation with zero data, so d/dt ∫u² ≤ ‖div b‖∞ ∫u², and Gronwall's inequality keeps ∫u² at zero (our own). The work went into the DiPerna–Lions commutator lemma: for Sobolev fields, every bounded weak solution is renormalized, including such a difference (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “By viewing integral curves as characteristic curves for a transport equation in multiple dimensions, Lions and Ronald DiPerna initiated the broader study of integral curves of Sobolev vector fields.”

**Sources:**

- [R. J. DiPerna and P.-L. Lions, Ordinary differential equations, transport theory and Sobolev spaces, Inventiones Mathematicae 98 (1989), 511–547](https://doi.org/10.1007/BF01393835)

### Least-action updates cannot increase uniform errors

**Remember:** On a network, the least-action formula sets the solution to the minimum over arriving paths of starting value plus path cost.

*True by definition.* MSC 35F21 (Hamilton-Jacobi equations). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On a network of joined edges, the least-action formula gives the solution at each point and time as a minimum over all paths arriving there. Each path contributes the starting value at its origin plus its cost, which includes time spent at junctions.

**Problem.** Let two solutions of a Hamilton–Jacobi evolution on a network be given by the least-action formula, with continuous starting values. At every time, their largest absolute difference is at most that of their starting values.

**How the definition helps.** Shifting all starting values by at most ε shifts every candidate cost by at most ε, so the minimum moves by at most ε (our own). The substantial theorem identifies the least-action formula with the equation on edges and its junction conditions.

**Paper or page:** [Large Time Behavior of Solutions to Hamilton-Jacobi Equations on Networks](https://arxiv.org/abs/2303.03872v3). It says: “for any φ ∈ C(Γ), t ∈ ℝ⁺ and a ∈ ℝ, S(t)(φ + a) = S(t)φ + a.”

**Sources:**

- [Marco Pozza, Large Time Behavior of Solutions to Hamilton-Jacobi Equations on Networks (2024).](https://arxiv.org/abs/2303.03872v3)

### Homogeneity and the Rockland condition make spectral multipliers have Schwartz kernels

**Remember:** A Rockland operator ℛ on a graded nilpotent Lie group is left-invariant and dilation-homogeneous, with π(ℛ) injective on smooth vectors for every nontrivial irreducible unitary π.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35H10 (Hypoelliptic equations), 43A80, 22E25. arXiv math.AP, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Rockland operator ℛ is a left-invariant differential operator on a graded nilpotent Lie group that is homogeneous under the dilations of the group. It must also satisfy the Rockland condition: π(ℛ) is injective on smooth vectors for every nontrivial irreducible unitary representation π.

**Problem.** Hulanicki's theorem: for a positive Rockland operator ℛ and a Schwartz function χ on ℝ, χ(ℛ) is convolution with a Schwartz function.

**How the definition helps.** Helffer and Nourrigat proved that the Rockland condition holds exactly when ℛ is hypoelliptic, that is, when ℛu smooth forces u smooth. Hypoellipticity makes the heat kernel of ℛ smooth, and homogeneity turns its smoothness at one time into decay at all scales (our own). A spectral multiplier is then built from the heat kernel, so its kernel inherits the Schwartz bounds (our own).

**Paper or page:** [Quantum-classical correspondence and obstruction to dispersion on the Engel group](https://arxiv.org/abs/2408.16407v2). It says: “The convolution kernel of a spectral multiplier χ(ℛ) of a Rockland operator ℛ on nilpotent Lie group G for a Schwartz function χ∈𝒮(ℝ) is Schwart on G.”

**Sources:**

- [Hulanicki, A. (1984). A functional calculus for Rockland operators on nilpotent Lie groups. Studia Mathematica 78, 253–266.](https://doi.org/10.4064/sm-78-3-253-266)
- [Helffer, B.; Nourrigat, J. (1979). Caracterisation des operateurs hypoelliptiques homogenes invariants a gauche sur un groupe de Lie nilpotent gradue. Communications in Partial Differential Equations 4, 899–958.](https://doi.org/10.1080/03605307908820115)

### Cordès coefficients restore Dirichlet uniqueness

**Remember:** A measurable symmetric matrix field A with bounded positive eigenvalues satisfies the Cordès condition if some γ(x) &gt; 0 gives ‖γ(x)A(x) − I‖ ≤ k &lt; 1 a.e. in Frobenius norm.

*Rules out counterexamples.* MSC 35J15 (Second-order elliptic equations), 35D35. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a measurable symmetric matrix field with eigenvalues between fixed positive bounds. It satisfies the Cordès condition if a positive multiplier γ(x) brings it uniformly near the identity: ‖γ(x)A(x) − I‖ ≤ k &lt; 1 almost everywhere, in the Frobenius norm. After this rescaling the operator is the Laplacian plus an error of relative size at most k (our own).

**Problem.** On a smooth bounded convex domain, prescribe zero boundary values and square-integrable forcing f. Under the Cordès condition, the equation ∑ᵢⱼ Aᵢⱼ ∂ᵢ∂ⱼu = f holds almost everywhere and has a unique solution with square-integrable derivatives through order two.

**How the definition helps.** The rescaled equation Δu = γf − (γA − I):D²u is a contraction on convex domains, by the Miranda–Talenti estimate ‖D²u‖₂ ≤ ‖Δu‖₂ (our own). Without the condition uniqueness fails: on the three-dimensional unit ball, take radial eigenvalue six and tangential eigenvalues one. Then \|x\|²ᐟ³ − 1 is a nonzero solution with zero boundary values and square-integrable Hessian (our own).

**Paper or page:** [A least-squares Galerkin approach to gradient and Hessian recovery for nondivergence-form elliptic equations](https://arxiv.org/abs/1909.00491v2). It says: “satisfies the Cordes condition with λ = 0”

**Sources:**

- [Iain Smears and Endre Süli. Discontinuous Galerkin Finite Element Approximation of Nondivergence Form Elliptic Equations with Cordès Coefficients. 2013.](https://doi.org/10.1137/120899613)

### A dilation variable makes Palais–Smale sequences nearly satisfy Pohozaev's identity

**Remember:** For mass-preserving dilation (s⋆u)(x) = exp(Ns/2)u(exp(s)x), the s = 0 derivative of I(s⋆u) is the Pohozaev functional P(u) = ∫\|∇u\|² − N∫(½f(u)u − F(u)).

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35Q55, 58E05. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** On the mass sphere {u ∈ H¹(ℝᴺ): ∫u² = m}, the mass-preserving dilation is (s⋆u)(x) = exp(Ns/2)·u(exp(s)·x). For I(u) = ½∫\|∇u\|² − ∫F(u), the derivative of I(s⋆u) at s = 0 is the Pohozaev functional P(u) = ∫\|∇u\|² − N∫(½f(u)u − F(u)). P vanishes at every solution of −Δu + λu = f(u), where f = F′.

**Problem.** Let N ≥ 3, 2 + 4/N &lt; p &lt; 2N/(N − 2), and I(u) = ½∫\|∇u\|² − (1/p)∫\|u\|ᵖ on the mass sphere. Minimax for (u, s) ↦ I(s⋆u) gives a Palais–Smale sequence for I on the mass sphere with P(uₙ) → 0, and such a sequence is bounded.

**How the definition helps.** Adding s leaves the minimax level unchanged, and almost criticality in s says P(uₙ) → 0 (our own). For a power nonlinearity, I − 2P/(N(p − 2)) is a positive multiple of ∫\|∇u\|² exactly when p &gt; 2 + 4/N (our own). So I(uₙ) → c and P(uₙ) → 0 bound the gradient, and radial symmetry gives the rest of the compactness (our own).

**Wikipedia:** [Normalized solutions (nonlinear Schrödinger equation)](https://en.wikipedia.org/wiki/Normalized_solutions_%28nonlinear_Schr%C3%B6dinger_equation%29). It says: “Jeanjean used this additional condition to ensure the boundedness of the Palais-Smale sequence, thereby overcoming the difficulties mentioned earlier.”

**Sources:**

- [L. Jeanjean, Existence of solutions with prescribed norm for semilinear elliptic equations, Nonlinear Anal. 28 (1997) 1633–1659](https://doi.org/10.1016/S0362-546X(96)00021-1)

### Defect measures confine lost critical-exponent compactness to countably many atoms

**Remember:** When uₙ → u weakly in H₀¹(Ω) with \|∇uₙ\|² → μ and \|uₙ\|ᵖ → ν weakly for p = 2N/(N − 2), the defect measures μ − \|∇u\|² and ν − \|u\|ᵖ measure lost compactness.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 46E35. arXiv math.AP, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let uₙ converge weakly to u in H₀¹(Ω), and let p = 2N/(N − 2). Let \|∇uₙ\|² and \|uₙ\|ᵖ converge weakly as measures to μ and ν. The defect measures μ − \|∇u\|² and ν − \|u\|ᵖ record exactly where compactness fails.

**Problem.** Here ν is \|u\|ᵖ plus point masses νⱼ at countably many points xⱼ, and μ ≥ \|∇u\|² plus point masses μⱼ there. Each atom satisfies S times νⱼ raised to 2/p ≤ μⱼ, where S is the Sobolev constant.

**How the definition helps.** Applying the Sobolev inequality to φ(uₙ − u) for cut-off functions φ gives a reverse Hölder inequality between the two defect measures (our own). A measure satisfying such an inequality with exponent p/2 &gt; 1 must be a sum of point masses (our own). The bound on each atom then gives the energy threshold below which compactness holds (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “Lions also considered the problem of dilation invariance, with natural applications to optimizing functions for dilation-invariant functional inequalities such as the Sobolev inequality.”

**Sources:**

- [P.-L. Lions, The concentration-compactness principle in the calculus of variations. The limit case, part 1, Rev. Mat. Iberoamericana 1 (1985) 145–201](https://doi.org/10.4171/RMI/6)

### Dilation absorbs the Lagrange multiplier in Berestycki–Lions minimization

**Remember:** Berestycki–Lions minimization minimizes ∫\|∇w\|² in H¹(ℝᴺ) with ∫G(w) = 1 for N ≥ 3, while dilation by σ &gt; 0 sends w to w(x/σ).

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35J61. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Berestycki–Lions constrained problem minimizes the kinetic energy T(w) = ∫\|∇w\|² over all w in H¹(ℝᴺ) with ∫G(w) = 1. Here N ≥ 3 and G is the antiderivative of the nonlinearity g with G(0) = 0. The dilation of w by σ &gt; 0 is the function w(x/σ).

**Problem.** Let N ≥ 3, and let g be continuous and subcritical, with g(s)/s → −m &lt; 0 as s → 0 and G(ζ) &gt; 0 for some ζ. Then a radial minimizer w solves −Δw = θg(w) with θ &gt; 0, and u(x) = w(x/√θ) is a least-energy solution of −Δu = g(u).

**How the definition helps.** Replacing w by w(x/σ) multiplies −Δw by 1/σ², so the dilation with σ = √θ cancels the multiplier θ exactly (our own). The multiplier is positive by Pohozaev's identity, and the minimizer exists by Schwarz symmetrization and Strauss's radial compactness (our own). The full energy ½T − ∫G is unbounded below, and it never has to be minimized (our own).

**Wikipedia:** [Pokhozhaev's identity](https://en.wikipedia.org/wiki/Pokhozhaev%27s_identity). It says: “Then u satisfies the relation (n−2)/2 ∫ℝⁿ \|∇u(x)\|² dx = n ∫ℝⁿ G(u(x)) dx.”

**Sources:**

- [H. Berestycki and P.-L. Lions, Nonlinear scalar field equations, I. Existence of a ground state, Arch. Ration. Mech. Anal. 82 (1983) 313–345](https://doi.org/10.1007/BF00250555)

### Struwe's decomposition splits critical Palais–Smale sequences into a solution plus bubbles

**Remember:** A nonzero finite-energy solution v of −Δv = \|v\|ᵖ⁻²v on ℝᴺ, N ≥ 3, p = 2N/(N−2), is a bubble with rescalings μ<sup>(N−2)/2</sup>v(μ(x−z)), and Palais–Smale means E(uₙ) bounded, E′(uₙ) → 0.

*Makes the theorem clean to state or prove.* MSC 35J20 (Variational methods for second-order elliptic equations), 35B33, 58E05. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A bubble is a nonzero finite-energy solution v of −Δv = \|v\|ᵖ⁻²v on ℝᴺ, where N ≥ 3 and p = 2N/(N − 2). A rescaled bubble is μ to the power (N − 2)/2 times v(μ(x − z)), for a scale μ &gt; 0 and a centre z. A Palais–Smale sequence for a functional E is a sequence uₙ with E(uₙ) bounded and E′(uₙ) → 0.

**Problem.** Let uₙ be a Palais–Smale sequence for E(u) = ½∫\|∇u\|² − ½λ∫u² − (1/p)∫\|u\|ᵖ on H₀¹(Ω), with Ω bounded. After a subsequence, uₙ is a solution plus finitely many rescaled bubbles, with scales tending to infinity, plus a remainder tending to zero, and the energies add.

**How the definition helps.** The weak limit is a solution, and the remainder is a Palais–Smale sequence for the scale-invariant problem on ℝᴺ (our own). Rescaling at a point of concentration extracts a bubble (our own). Each bubble carries energy at least S to the power N/2, divided by N, where S is the Sobolev constant, so the process stops (our own). Hence compactness holds at every level that is not a solution energy plus a sum of bubble energies (our own).

**Paper or page:** [Stability of Hardy-Sobolev Inequality](https://arxiv.org/abs/2403.06594). It says: “Then there exists a sequence of ν- tuple of points (z₁ⁿ,⋯,z\_νⁿ) on ℝᴺᵛ and a sequence of ν-tuple (λ₁ⁿ,⋯,λ\_νⁿ) ∈ ℝ₊ᵛ of positive real numbers such that ‖∇(uₙ − ∑ᵢ₌₁ᵛ U\[zᵢⁿ,λᵢⁿ\])‖<sub>L</sub>²(ℝᴺ) → 0 as n → ∞”

**Sources:**

- [M. Struwe, A global compactness result for elliptic boundary value problems involving limiting nonlinearities, Math. Z. 187 (1984) 511–517](https://doi.org/10.1007/BF01174186)

### Strong ellipticity excludes Bitsadze's Dirichlet problem with infinitely many solutions

**Remember:** A second-order complex operator is strongly elliptic when the real part of its principal symbol is at least c\|ξ\|² for some c &gt; 0, not merely nonzero for ξ ≠ 0.

*Rules out counterexamples. Confidence: medium.* MSC 35J25 (Boundary value problems for second-order elliptic equations), 35J57. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a second-order operator with complex coefficients. It is strongly elliptic if the real part of its principal symbol is at least c\|ξ\|², for a fixed c &gt; 0. Plain ellipticity asks only that the symbol is nonzero for ξ ≠ 0.

**Problem.** Let L be a strongly elliptic second-order operator on a bounded domain, with leading coefficients continuous up to the boundary. Then the zero-boundary Dirichlet problem for L is Fredholm, so Lu = 0 has only a finite-dimensional space of solutions with zero boundary values.

**How the definition helps.** Strong ellipticity gives Gårding's inequality, a lower bound for the bilinear form of the operator (our own). With Rellich compactness, this bound makes the Dirichlet problem Fredholm, so the solution space is finite-dimensional (our own). Bitsadze's operator ∂²/∂z̄² has the principal symbol (ξ₁ + iξ₂)²/4, which is nonzero but has no multiple with positive real part (our own). On the unit disk, every (1 − \|z\|²)g(z) with g holomorphic solves it with zero boundary values (our own).

**Wikipedia:** [Gårding's inequality](https://en.wikipedia.org/wiki/G%C3%A5rding%27s_inequality). It says: “Gårding's inequality is a result that gives a lower bound for the bilinear form induced by a real linear elliptic partial differential operator.”

**Sources:**

- [L. Gårding, Dirichlet's problem for linear elliptic partial differential equations, Mathematica Scandinavica 1 (1953) 55–72](https://doi.org/10.7146/math.scand.a-10364)

### Concavity makes second derivatives subsolutions, giving Evans–Krylov C²,ᵅ estimates

**Remember:** A fully nonlinear operator F(D²u) is concave when F is concave in the Hessian matrix, making each ∂ₑₑu a subsolution aⁱʲ∂ᵢⱼ(∂ₑₑu) ≥ 0 when F(D²u) = 0.

*Rules out counterexamples.* MSC 35J60 (Nonlinear elliptic equations), 35B65, 35D40. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A fully nonlinear operator F(D²u) is concave when F is a concave function of the Hessian matrix. Differentiating F(D²u) = 0 twice in a direction e then gives aⁱʲ∂ᵢⱼ(∂ₑₑu) ≥ 0, with aⁱʲ = ∂F/∂Xᵢⱼ(D²u). So each pure second derivative ∂ₑₑu is a subsolution of a uniformly elliptic linear equation with measurable coefficients.

**Problem.** Let F be concave and uniformly elliptic, and let u solve F(D²u) = 0 in the unit ball in the viscosity sense. Then u is C²,ᵅ, hence classical, on the half ball, with α fixed by the dimension and the ellipticity.

**How the definition helps.** Differentiating F(D²u) = 0 twice in a direction e gives aⁱʲ∂ᵢⱼ(∂ₑₑu) ≥ 0 by concavity, with aⁱʲ = ∂F/∂Xᵢⱼ(D²u) (our own). So each ∂ₑₑu is a subsolution of a linear elliptic equation, and the weak Harnack inequality applies to the nonnegative supersolution sup ∂ₑₑu − ∂ₑₑu (our own). Combining this over many directions e with the equation gives a decay of oscillation for D²u (our own). Without concavity the estimate fails: Nadirashvili and Vlăduţ built a uniformly elliptic F in dimension 12 with a solution that is not C² (our own).

**Wikipedia:** [Lawrence C. Evans](https://en.wikipedia.org/wiki/Lawrence_C._Evans). It says: “for their proofs, found independently, that solutions of concave, fully nonlinear, uniformly elliptic equations are C²,ᵅ.”

**Sources:**

- [Lawrence C. Evans, Classical solutions of fully nonlinear, convex, second-order elliptic equations, Communications on Pure and Applied Mathematics 35 (1982), 333–363](https://doi.org/10.1002/cpa.3160350303)
- [N. V. Krylov, Boundedly nonhomogeneous elliptic and parabolic equations, Mathematics of the USSR-Izvestiya 20 (1983), 459–492](https://doi.org/10.1070/IM1983v020n03ABEH001360)
- [Nikolai Nadirashvili and Serge Vlăduţ, Nonclassical solutions of fully nonlinear elliptic equations, Geometric and Functional Analysis 17 (2007), 1283–1296](https://doi.org/10.1007/s00039-007-0626-7)

### One distance tests boundary regularity

**Remember:** A boundary point x₀ of a bounded open set is regular for fractional p-Laplace, order ∈ (0,1), p &gt; 1, if solutions tend to g(x₀) at x₀ for bounded continuous exterior g with a limit at ∞.

*Makes the theorem clean to state or prove.* MSC 35J67 (Boundary values of solutions to elliptic equations and elliptic systems). arXiv math.AP. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** For the fractional p-Laplace equation on a bounded open set, with order between zero and one and p &gt; 1, the Dirichlet data are prescribed on the whole exterior. A boundary point x₀ is regular if the solution tends to g(x₀) at x₀ for every bounded continuous datum g with a limit at infinity.

**Problem.** A boundary point x₀ is regular exactly when the energy solution for the datum min{1, \|x − x₀\|}, the capped distance to x₀, tends to zero at x₀ from inside.

**How the definition helps.** Every such datum g differs from g(x₀) by at most ε plus a large multiple of the capped distance (our own). Comparison passes these bounds to the solutions, so if the solution for the capped distance tends to zero, every solution tends to the right value. The cited regularity theorem identifies the energy and Perron solutions.

**Paper or page:** [Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems](https://arxiv.org/abs/2406.05994v3). It says: “where dₓ₀(x) := min {1, \|x − x₀\|}.”

**Sources:**

- [Anders Björn, Jana Björn, and Minhyun Kim, Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems](https://arxiv.org/abs/2406.05994v3)

### Fichera’s function decides where degenerate elliptic equations take boundary data

**Remember:** At a characteristic boundary point where Σ aⁱʲνᵢνⱼ = 0 for inner unit normal ν, Fichera’s function is Σ (bⁱ − Σⱼ ∂ⱼaⁱʲ)νᵢ, telling whether boundary drift points in or out.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35J70 (Degenerate elliptic equations), 35J25. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Lu = Σ aⁱʲ∂ᵢ∂ⱼu + Σ bⁱ∂ᵢu + cu with (aⁱʲ) positive semidefinite, and let ν be the inner unit normal. A boundary point is characteristic if Σ aⁱʲνᵢνⱼ = 0 there; at such points Fichera’s function is Σ (bⁱ − Σⱼ ∂ⱼaⁱʲ)νᵢ. Its sign tells whether the remaining drift at the boundary points into the domain or out of it.

**Problem.** Let c be negative enough, and give data on the noncharacteristic boundary and where Fichera’s function is negative. Then a weak solution exists, and on the rest of the boundary the equation itself fixes the values.

**How the definition helps.** At a characteristic point the second-order part does not act across the boundary (our own). So the equation acts there like a first-order equation with the Fichera drift (our own). The sign of Fichera’s function sorts these points into those that need data and those where the equation fixes the value (our own). For u′ − u = f on (0, 1), Fichera’s function is −1 at x = 1 and +1 at x = 0, so only x = 1 takes data (our own).

**Wikipedia:** [Gaetano Fichera](https://en.wikipedia.org/wiki/Gaetano_Fichera). It says: “the now called Fichera's function, in order to identify subsets of the boundary of the domain where the boundary value problem for such kind of equations is posed, where it is necessary or not to specify the boundary condition”

**Sources:**

- [O. A. Oleĭnik and E. V. Radkevič, Second Order Equations with Nonnegative Characteristic Form, Plenum Press (1973)](https://doi.org/10.1007/978-1-4684-8965-1)

### Muckenhoupt A₂ weights let De Giorgi–Nash–Moser theory handle degenerate coefficients

**Remember:** A positive w is in Muckenhoupt A₂ if (mean w)(mean 1/w) ≤ C on every ball, and div(A∇u) = 0 is degenerate elliptic with w when λw\|ξ\|² ≤ A(x)ξ·ξ and \|A(x)ξ\| ≤ Λw\|ξ\| for 0 &lt; λ ≤ Λ.

*Makes the theorem clean to state or prove.* MSC 35J70 (Degenerate elliptic equations), 35B65, 42B37. arXiv math.AP, math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A positive weight w is in the Muckenhoupt class A₂ if, on every ball, (average of w)·(average of 1/w) ≤ C for one constant C. The equation div(A∇u) = 0 is degenerate elliptic with weight w if λw\|ξ\|² ≤ A(x)ξ·ξ and \|A(x)ξ\| ≤ Λw\|ξ\| for all ξ. Here 0 &lt; λ ≤ Λ.

**Problem.** If w is in A₂, weak solutions of such an equation in the weighted Sobolev space are locally Hölder continuous and satisfy a Harnack inequality. This covers coefficients like \|x\|ᵃ for −n &lt; a &lt; n, which vanish or blow up at the origin.

**How the definition helps.** The A₂ condition makes w dx a doubling measure with weighted Sobolev and Poincaré inequalities. These are the only tools that De Giorgi’s and Moser’s methods use (our own). Fabes, Kenig and Serapioni proved these inequalities, after which the classical proofs run with w dx in place of dx (our own). The power \|x\|ᵃ is in A₂ exactly when −n &lt; a &lt; n; outside that range \|x\|ᵃ or 1/\|x\|ᵃ is not locally integrable (our own).

**Paper or page:** [Elliptic theory for sets with higher co-dimensional boundaries](https://arxiv.org/abs/1702.05503). It says: “The weight w is in the A₂-Muckenhoupt class, i.e. there exists C&gt;0 such that for any ball B ⊂ ℝⁿ, ⨍<sub>B</sub> w(z) dz ⨍<sub>B</sub> w⁻¹(z) dz ≤ C.”

**Sources:**

- [Eugene B. Fabes, Carlos E. Kenig and Raul P. Serapioni, The local regularity of solutions of degenerate elliptic equations, Communications in Partial Differential Equations 7 (1982), 77–116](https://doi.org/10.1080/03605308208820218)

### Viscosity-sense mean value expansions characterize p-harmonic functions

**Remember:** u obeys the viscosity mean value expansion if smooth functions touching u above or below at x equal (α/2)(max + min on Bε) + β(mean on Bε) + o(ε²) with α + β = 1, α/β = (p − 2)/(n + 2).

*Makes the theorem clean to state or prove.* MSC 35J92 (Quasilinear elliptic equations with p-Laplacian), 35D40, 35J70. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Fix α + β = 1 with α/β = (p − 2)/(n + 2), and let Bε be the ball of radius ε about x. The expansion says u(x) = (α/2)(max of u on Bε + min of u on Bε) + β(mean of u on Bε) + o(ε²). It holds in the viscosity sense if it holds for every smooth function that touches u from above or below at x.

**Problem.** Let 1 &lt; p &lt; ∞. A continuous function u on a domain is a viscosity solution of div(\|∇u\|ᵖ⁻²∇u) = 0 exactly when its mean value expansion holds in the viscosity sense at every point.

**How the definition helps.** Testing only on smooth touching functions puts every derivative on φ, so the proof is a Taylor expansion of φ (our own). For ∇φ(x) ≠ 0, the midrange adds ε²/2 times the second derivative of φ along ∇φ (our own). The mean adds ε²Δφ/(2(n + 2)), so the ε² term is a positive multiple of Δφ + (p − 2) times that derivative (our own). That sum is \|∇φ\|²⁻ᵖ times the p-Laplacian of φ (our own).

**Paper or page:** [Asymptotic mean value properties for the elliptic and parabolic double phase equations](https://arxiv.org/abs/2211.16003). It says: “The equation −div(\|∇u\|ᵖ⁻²∇u) = 0 in Ω holds in the viscosity sense if and only if the asymptotic expansion”

**Sources:**

- [Juan J. Manfredi, Mikko Parviainen and Julio D. Rossi, An asymptotic mean value characterization for p-harmonic functions, Proceedings of the American Mathematical Society 138 (2010), 881–889](https://doi.org/10.1090/S0002-9939-09-10183-1)

### Cone comparison permits disjoint sums

**Remember:** Two-sided cone comparison means any ≤ or ≥ bound on u by a distance cone a + b·d(x,z) on the boundary of a relatively compact open set avoiding vertex z holds inside.

*Makes the theorem clean to state or prove.* MSC 35J94 (Elliptic equations with infinity-Laplacian), 35D40. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A distance cone is a function a + b·d(x,z) with vertex z. A function u satisfies two-sided cone comparison if any cone bound on the boundary of a test region also holds inside. Test regions are relatively compact open sets not containing the vertex, and the bound may be ≤ or ≥.

**Problem.** Suppose both metric spaces have shortest paths and compact closed bounded sets, and give their product the sum of the two distances. If continuous u and v satisfy two-sided cone comparison on open domains in the two spaces, then u(x) + v(y) satisfies it on the product.

**How the definition helps.** With the sum metric, a product cone a + b(d(x,z₁) + d(y,z₂)) splits into a cone in x plus a cone in y with the same slope (our own). The cited theorem shows that comparison on each factor then passes to u(x) + v(y). This needs an argument because the product vertex can lie outside a test region while a projection lies inside a slice.

**Paper or page:** [Superposition Property in Disjoint Variables for the Infinity Laplace Equation](https://arxiv.org/abs/2508.17106v2). It says: “Similar results for functions that satisfy comparison with cones from below and from both sides hold.”

**Sources:**

- [Qing Liu, Juan J. Manfredi, Xiaodan Zhou. Superposition Property in Disjoint Variables for the Infinity Laplace Equation. 2508.17106v2](https://arxiv.org/abs/2508.17106v2)

### A convex target makes Brenier maps continuous Aleksandrov solutions

**Remember:** A Brenier map ∇u pushes μ to ν for convex u, and u solves λ ≤ det D²u ≤ Λ in Aleksandrov's sense when lower-touching slope sets ∂u(E) satisfy λ\|E\| ≤ \|∂u(E)\| ≤ Λ\|E\| for Borel sets E.

*Rules out counterexamples.* MSC 35J96 (Monge-Ampère equations), 49Q22. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Brenier map from μ on X to ν on Y is the gradient ∇u of a convex function u, the Brenier potential, that pushes μ forward to ν. The slope set ∂u(E) is the set of slopes of planes that touch the graph of u from below over E. The potential solves λ ≤ det D²u ≤ Λ in Aleksandrov's sense if λ\|E\| ≤ \|∂u(E)\| ≤ Λ\|E\| for all Borel sets E in X.

**Problem.** Let X and Y be bounded open sets with Y convex, and let both densities lie between positive constants. Then the Brenier potential solves λ ≤ det D²u ≤ Λ in Aleksandrov’s sense, and ∇u is a Hölder homeomorphism from X onto Y minus a null set.

**How the definition helps.** The mass balance μ(E) = ν(∂u(E)) bounds \|∂u(E)\| above and below by multiples of \|E\|, because ∂u(E) lies in the closure of Y (our own). Caffarelli’s theory of Aleksandrov solutions then gives strict convexity and a Hölder continuous gradient (our own). Let Y be two convex pieces at positive distance, and let X be connected. Then ∇u must jump, since a continuous image of X is connected (our own).

**Paper or page:** [Regularity Properties of Monotone Measure-preserving Maps](https://arxiv.org/abs/2305.09001), [Regularity Properties of Monotone Measure-preserving Maps](https://arxiv.org/abs/2305.09001), [Regularity of singular set in optimal transportation](https://arxiv.org/abs/2210.13841). It says: “suppose that Y is convex. Then the Brenier–McCann map ∇u pushing μ forward to ν is a homeomorphism from X onto a full measure subset of Y.”

**Sources:**

- [Luis A. Caffarelli, The regularity of mappings with a convex potential, Journal of the American Mathematical Society 5 (1992), 99–104](https://doi.org/10.1090/s0894-0347-1992-1124980-8)

### Affine invariance makes Monge–Ampère sections behave like balls of radius √h

**Remember:** For convex u with lower-touching slope p at x, the height-h section is {y : u(y) &lt; u(x) + p·(y−x) + h}, and affine T with linear part A obeys det D²(u∘T) = (det A)²(det D²u)∘T.

*Makes the theorem clean to state or prove.* MSC 35J96 (Monge-Ampère equations). arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let p be the slope of a plane that touches the graph of a convex function u from below at x. The section at x with height h is the set of y with u(y) &lt; u(x) + p·(y − x) + h. Sections replace balls because the equation is affine invariant: for affine T with linear part A, det D²(u∘T) = (det A)² · (det D²u)∘T.

**Problem.** Let λ ≤ det D²u ≤ Λ in Aleksandrov’s sense, with 0 &lt; λ ≤ Λ. Then each section S of height h that lies compactly inside the domain has c·hⁿᐟ² ≤ \|S\| ≤ C·hⁿᐟ², with c and C fixed by n, λ and Λ.

**How the definition helps.** Affine invariance lets one move every section onto a normalized one, which lies between the balls of radius 1 and n (our own). This uses John’s lemma on ellipsoids in convex bodies (our own). The rescaled function (det A)⁻²ᐟⁿ·(u∘T), with A the linear part of that map, keeps the bounds λ and Λ (our own). Comparison with paraboloids makes its depth h·(det A)⁻²ᐟⁿ of size one, so \|S\|, which is about det A, is comparable to hⁿᐟ² (our own).

**Paper or page:** [A Liouville theorem for the Neumann problem of the Monge-Ampere equation](https://arxiv.org/abs/2107.03599), [A Strengthened Alexandrov Maximum Principle or Uniform Hölder Continuity for Solutions of the Monge–Ampère Equation with Bounded Right-Hand Side](https://arxiv.org/abs/2211.01175). It says: “If Ω is a bounded convex domain in ℝⁿ and u is a convex function satisfying det D²u &gt; λ in Ω, then Vol(Ω) ≤ C(λ)‖u‖<sub>L∞</sub>ⁿᐟ². In particular, Vol(Sₕ) ≤ Chⁿᐟ².”

**Sources:**

- [Alessio Figalli, The Monge–Ampère Equation and Its Applications, Zurich Lectures in Advanced Mathematics, EMS (2017)](https://doi.org/10.4171/170)

### Requiring strict convexity excludes Pogorelov’s singular Monge–Ampère solutions

**Remember:** A convex solution of det D²u = f is strictly convex when no plane below its graph touches the graph at more than one point.

*Rules out counterexamples.* MSC 35J96 (Monge-Ampère equations), 35B65. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A convex solution of det D²u = f is strictly convex if no plane below its graph touches the graph at more than one point. Caffarelli showed that for 0 &lt; λ ≤ f ≤ Λ, a touching set with two or more points has no extreme points inside the domain. So such a set must run across the whole domain, from boundary to boundary.

**Problem.** A strictly convex Aleksandrov solution of det D²u = f, with f positive and Hölder continuous, has Hölder continuous second derivatives inside the domain. In every dimension n ≥ 3 this fails without strict convexity, even for analytic f.

**How the definition helps.** Strict convexity makes the regions cut off by planes just above a touching plane shrink to points (our own). On these small regions Caffarelli compares u with solutions for a constant right side (our own). For n ≥ 3, Pogorelov’s u = (1 + x₁²)\|x′\|²⁻²ᐟⁿ, with x′ the last n − 1 coordinates, is convex with det D²u positive and analytic near 0 (our own). It vanishes on the x₁-axis, so a plane touches it along a segment, and it is not twice differentiable there (our own).

**Paper or page:** [A Liouville theorem for the Neumann problem of the Monge-Ampere equation](https://arxiv.org/abs/2107.03599). It says: “For x ∈ B₁(0) and p ∈ ∂u(x), define Σ := {y ∈ B₁(0) \| u(y) = u(x) + p · (y − x)}. Then, either Σ = {x} or Σ has no extremal point inside B₁(0).”

**Sources:**

- [Luis A. Caffarelli, A localization property of viscosity solutions to the Monge–Ampère equation and their strict convexity, Annals of Mathematics 131 (1990), 129–134](https://doi.org/10.2307/1971509)
- [Luis A. Caffarelli, Interior W2,p estimates for solutions of the Monge–Ampère equation, Annals of Mathematics 131 (1990), 135–150](https://doi.org/10.2307/1971510)

### Nash's inequality passes heat kernel bounds to measurable coefficients

**Remember:** A nonnegative quadratic form ℰ on L²(ℝⁿ) satisfies Nash's inequality when ‖f‖₂<sup>(2+4/n)</sup> ≤ c ℰ(f) ‖f‖₁<sup>(4/n)</sup>.

*True by definition.* MSC 35K08 (Heat kernel), 35K10, 31C25. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An energy form ℰ, a nonnegative quadratic form on L²(ℝⁿ), satisfies the Nash inequality if ‖f‖₂ to the power 2+4/n is at most cℰ(f)‖f‖₁ to the power 4/n.

**Problem.** Let L = div(A∇) on ℝⁿ, with A measurable, symmetric and uniformly elliptic. Its heat kernel satisfies p(t,x,y) ≤ C times t to the power −n/2, where C depends only on n and the ellipticity constants.

**How the definition helps.** The energy ∫A∇f·∇f is at least λ∫\|∇f\|², where λ is the lower ellipticity constant, so it inherits the Nash inequality of the Dirichlet energy ∫\|∇f\|² (our own). The work went into the theorem of Carlen, Kusuoka and Stroock that a Nash inequality is equivalent to heat kernel bounds of this kind. Nash's own proof turns the inequality into E′ ≤ −cE to the power 1+2/n for E = ‖u(t)‖₂², using ‖u(t)‖₁ ≤ ‖u₀‖₁ (our own).

**Paper or page:** [Off-diagonal upper heat kernel bounds on graphs with unbounded geometry](https://arxiv.org/abs/2502.20239). It says: “The following properties are equivalent: (i) There is a constant c&gt;0 such that the Nash inequality ‖f‖₂<sup>(2+4/n)</sup> ≤ c ℰ(f)‖f‖₁<sup>(4/n)</sup> holds for all f∈𝒟(ℰ).”

**Sources:**

- [J. Nash, Continuity of solutions of parabolic and elliptic equations, Amer. J. Math. 80 (1958), 931–954](https://doi.org/10.2307/2372841)
- [E. A. Carlen, S. Kusuoka and D. W. Stroock, Upper bounds for symmetric Markov transition functions, Ann. Inst. H. Poincaré Probab. Statist. 23 (1987), 245–287 (report version 1986)](https://doi.org/10.21236/ada170010)

### Doubling and Poincaré make parabolic Harnack stable under bi-Lipschitz changes

**Remember:** Volume doubling bounds each ball's volume by C times its half-radius ball's, while Poincaré bounds the r-ball mean of \|f−f̄\|² by Cr² times the 2r-ball mean of \|∇f\|².

*True by definition.* MSC 35K10 (Second-order parabolic equations), 58J35. arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Volume doubling on a complete Riemannian manifold means that each ball has at most a fixed multiple of the volume of its half-radius ball. The Poincaré inequality bounds the mean of \|f−f̄\|² on a ball of radius r by Cr² times the mean of \|∇f\|² on the doubled ball. Neither condition mentions solutions of any equation.

**Problem.** Let two complete metrics on one noncompact manifold be bi-Lipschitz equivalent, so that each is at most a constant times the other. If the uniform (scale-invariant) parabolic Harnack inequality holds for one metric, it holds for the other, and so do two-sided Gaussian heat kernel bounds.

**How the definition helps.** Volume doubling and the Poincaré inequality survive a bi-Lipschitz change with new constants, because volumes, distances and gradients change by bounded factors (our own). The work went into the theorem of Grigor'yan and of Saloff-Coste that the two conditions together are equivalent to the Harnack inequality. The Harnack inequality alone is hard to transfer, since the new heat equation has different solutions (our own).

**Paper or page:** [Large-time behavior of two families of operators related to the fractional Laplacian on certain Riemannian manifolds](https://arxiv.org/abs/2310.02891). It says: “Let ℳ be a geodesically complete non-compact manifold that satisfies one of the following equivalent conditions: the two-sided estimate of the heat kernel; the uniform parabolic Harnack inequality; the conjunction of the volume doubling property and the Poincaré inequality.”

**Sources:**

- [A. A. Grigor'yan, The heat equation on noncompact Riemannian manifolds, Math. USSR-Sb. 72 (1992), 47–77](https://doi.org/10.1070/SM1992v072n01ABEH001410)
- [L. Saloff-Coste, Aspects of Sobolev-Type Inequalities, Cambridge University Press, 2002](https://doi.org/10.1017/CBO9780511549762)

### Maximal regularity turns quasilinear parabolic problems into contraction fixed points

**Remember:** On Banach space X, A has maximal Lʳ regularity when u′ + Au = f, u(0) = 0, f ∈ Lʳ(0,T;X) yields u′, Au ∈ Lʳ(0,T;X), while the trace space holds u(0) for u′, Au ∈ Lʳ(0,T;X).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35K55 (Nonlinear parabolic equations), 35K59, 35K90. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be an operator on a Banach space X with domain X₁. A has maximal Lʳ regularity if, for each f in Lʳ(0,T;X), the solution of u′ + Au = f with u(0) = 0 has u′ and Au in Lʳ(0,T;X), so no derivatives are lost. The trace space holds the values u(0) of functions u with u′ and Au in Lʳ(0,T;X).

**Problem.** Let each A(v), for v in the trace space, have maximal Lʳ regularity, and let v ↦ A(v) and f be locally Lipschitz there. Then for each u₀ in the trace space, u′ + A(u)u = f(u), u(0) = u₀ has a unique solution of this regularity for a short time.

**How the definition helps.** Maximal regularity inverts u′ + A(u₀)u with no loss of derivatives, so u′ + A(u₀)u = f(u) + (A(u₀)−A(u))u becomes a fixed-point problem (our own). For small T the right side is Lipschitz with a small constant, so the contraction principle applies (our own). Semigroup bounds alone lose a derivative and cannot close this argument (our own).

**Paper or page:** [On the mass transfer in the 3D Pitaevskii model](https://arxiv.org/abs/2310.06305). It says: “If it is known that u₀ belongs to the real interpolation space Y:=(X,X₁)<sub>1−1/r,r</sub>, then there exists a unique solution u∈W<sup>1,r</sup>(\[0,T\];X)∩L<sup>r</sup>(\[0,T\];X₁)”

**Sources:**

- [H. Amann, Linear and Quasilinear Parabolic Problems, Vol. I, Birkhäuser, 1995](https://doi.org/10.1007/978-3-0348-9221-6)
- [J. Prüss and G. Simonett, Moving Interfaces and Quasilinear Parabolic Evolution Equations, Birkhäuser, 2016, chapter 5](https://doi.org/10.1007/978-3-319-27698-4)

### Similarity variables turn the semilinear heat equation into a gradient flow

**Remember:** At blow-up time T and point a of ∂ₜu = Δu + \|u\|ᵖ⁻¹u, similarity variables y = (x−a)/√(T−t), s = −log(T−t) make w = (T−t)<sup>(1/(p−1))</sup>u solve ∂ₛw = Δw − ½y·∇w − w/(p−1) + \|w\|ᵖ⁻¹w.

*Makes the theorem clean to state or prove.* MSC 35K55 (Nonlinear parabolic equations), 35B44, 35K58. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Take the semilinear heat equation ∂u/∂t = Δu + \|u\|ᵖ⁻¹u with blow-up time T. The similarity variables at a point a are y = (x − a)/√(T − t) and s = −log(T − t). The rescaled solution w = (T − t) to the power 1/(p − 1) times u then solves ∂w/∂s = Δw − ½y·∇w − w/(p − 1) + \|w\|ᵖ⁻¹w.

**Problem.** With the weight ρ = exp(−\|y\|²/4), the energy E(w) = ∫(½\|∇w\|² + w²/(2(p−1)) − \|w\|ᵖ⁺¹/(p+1))ρdy has dE/ds = −∫(∂w/∂s)²ρdy. So E never increases, and bounded solutions w approach the set of stationary solutions as s → ∞.

**How the definition helps.** In these variables Δw − ½y·∇w equals ρ⁻¹div(ρ∇w), so the equation is the gradient flow of E in the weighted space L²(ρ) (our own). Multiplying by (∂w/∂s)ρ and integrating gives the energy identity (our own). Take p &lt; (n+2)/(n−2), or any p &gt; 1 when n ≤ 2. Then Giga and Kohn showed that the bounded stationary solutions are 0 and ±(p−1) to the power −1/(p−1).

**Paper or page:** [A Liouville theorem for supercritical Fujita equation and its applications](https://arxiv.org/abs/2501.03574). It says: “For any u∈ℱ<sub>M</sub> and (x,t)∈ℝⁿ×(−∞,0\], the quantity E(s;x,t,u):=½s<sup>((p+1)/(p−1))</sup>∫\|∇u(y,t−s)\|²G(y−x,s)dy−(1/(p+1))s<sup>((p+1)/(p−1))</sup>∫\|u(y,t−s)\|<sup>(p+1)</sup>G(y−x,s)dy+(1/(2(p−1)))s<sup>(2/(p−1))</sup>∫u(y,t−s)²G(y−x,s)dy is non-decreasing in s∈(0,+∞).”

**Sources:**

- [Y. Giga and R. V. Kohn, Asymptotically self-similar blow-up of semilinear heat equations, Comm. Pure Appl. Math. 38 (1985), 297–319](https://doi.org/10.1002/cpa.3160380304)

### A conformal Killing field gives a conserved weighted energy for waves

**Remember:** The Morawetz conformal Killing field K = (t² + r²)∂ₜ + 2tr∂ᵣ with r = \|x\| has a metric-rescaling flow, and its energy flux with a u-correction term gives a wave's conformal energy.

*True by definition. Confidence: medium.* MSC 35L05 (Wave equation), 35B45. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Morawetz vector field is K = (t² + r²)∂ₜ + 2tr∂ᵣ, with r = \|x\|. It is a conformal Killing field of Minkowski space, which means that its flow only rescales the metric. The conformal energy of a wave is its energy flux for K, with a small correction term that involves u itself.

**Problem.** In ℝ³, every solution of □u = f has 𝓔con(t)¹ᐟ² ≤ C(𝓔con(0)¹ᐟ² + ∫₀ᵗ ‖⟨s + r⟩f(s)‖ ds), where ⟨a⟩ = (1 + a²)¹ᐟ². For free waves the conformal energy is conserved.

**How the definition helps.** Because K only rescales the metric, the divergence of its energy current is a multiple of the trace of the stress tensor (our own). The correction term cancels it, so with a source f the divergence is (Ku + 2tu)f, and integration in time gives the estimate (our own).

**Paper or page:** [Uniform boundedness of conformal energy for the 3D nonlinear wave equation](https://arxiv.org/abs/2501.12103). It says: “𝓔con(t,u)¹ᐟ² ≲ 𝓔con(0,u)¹ᐟ² + ∫₀ᵗ‖⟨s+r⟩f(s,x)‖ds”

**Sources:**

- [C. S. Morawetz, The decay of solutions of the exterior initial-boundary value problem for the wave equation, Comm. Pure Appl. Math. 14 (1961) 561–568](https://doi.org/10.1002/cpa.3160140327)

### Duality turns exact control of waves into an observability inequality

**Remember:** Free adjoint waves are observable on ω in time T if dual-norm ‖(φ₀,φ₁)‖ ≤ C‖φ‖ in L²(ω×(0,T)), while exact controllability steers between any states in time T via L² forces in ω.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation), 93B05, 93B07. arXiv math.AP, math.OC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A free adjoint wave φ is a solution of the adjoint wave equation without force, with initial data (φ₀, φ₁). Free adjoint waves are observable from ω in time T when ‖(φ₀, φ₁)‖, in the dual of the state space, is at most C‖φ‖ in L²(ω × (0, T)). Exact controllability means that L² forces supported in ω steer every state to every other state in time T.

**Problem.** A wave equation is exactly controllable from ω in time T exactly when its free adjoint waves are observable from ω in time T. Then the control of least L² norm is one adjoint solution, restricted to ω.

**How the definition helps.** Controllability says the map from controls to final states is onto, and observability says its adjoint is bounded below (our own). A bounded operator is onto exactly when its adjoint is bounded below, by the closed range theorem (our own). Lions's Hilbert uniqueness method finds the least-norm control by minimizing a quadratic form that observability makes coercive (our own).

**Paper or page:** [Change of regularity in controllability and observability of systems of wave equations](https://arxiv.org/abs/2312.06311). It says: “For s ∈ ℝ, Hˢ-exact controllability for Θ and H⁻ˢ-observability for Θ are equivalent.”

**Sources:**

- [J.-L. Lions, Exact controllability, stabilization and perturbations for distributed systems, SIAM Rev. 30 (1988) 1–68](https://doi.org/10.1137/1030001)

### Friedlander's radiation field makes the free wave group a translation

**Remember:** The radiation field of a free wave u on ℝᵈ is the profile G₊(s, θ) such that r<sup>((d−1)/2)</sup> ∂ₜu(rθ, t) tends to G₊(r − t, θ) in L² as t → ∞.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation), 35P25. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The radiation field of a free wave u in ℝᵈ is the profile G₊(s, θ) that ∂ₜu follows far out in direction θ. Precisely, r⁽ᵈ⁻¹⁾ᐟ² ∂ₜu(rθ, t) is close in L² to G₊(r − t, θ) as t → ∞.

**Problem.** For d ≥ 3, the map from data in the energy space Ḣ¹ × L² to √2 G₊ is unitary onto L²(ℝ × Sᵈ⁻¹). It turns the free wave group into translation in the variable s = r − t.

**How the definition helps.** Running the wave for a time τ before taking the limit shifts r − t by τ, so time evolution becomes translation (our own). The isometry is energy conservation, read off at infinity (our own). This gives the Lax–Phillips translation representation of the free wave group directly (our own).

**Paper or page:** [Energy distribution of solutions to defocusing semi-linear wave equation in higher dimensional space](https://arxiv.org/abs/2106.13994). It says: “the map (u₀,u₁) → √2 G₊ Ḣ¹ × L²(ℝᵈ) → L²(ℝ × 𝕊ᵈ⁻¹) is a bijective isometry.”

**Sources:**

- [F. G. Friedlander, Radiation fields and hyperbolic scattering theory, Math. Proc. Cambridge Philos. Soc. 88 (1980) 483–515](https://doi.org/10.1017/S0305004100057819)

### Lorentz-invariant vector fields give wave decay without the fundamental solution

**Remember:** The Klainerman vector fields Γ are ∂ₜ, ∂ᵢ, rotations xᵢ∂ⱼ − xⱼ∂ᵢ, boosts t∂ᵢ + xᵢ∂ₜ, and scaling S = t∂ₜ + x·∇, commuting with □ = ∂ₜ² − Δ except \[□, S\] = 2□.

*True by definition.* MSC 35L05 (Wave equation), 35B40. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Klainerman vector fields Γ are ∂ₜ, ∂ᵢ, the rotations xᵢ∂ⱼ − xⱼ∂ᵢ and the Lorentz boosts t∂ᵢ + xᵢ∂ₜ. They also include the scaling field S = t∂ₜ + x·∇. Each commutes with □ = ∂ₜ² − Δ, except that \[□, S\] = 2□.

**Problem.** Let u solve □u = 0 in ℝ³ with smooth compactly supported data. Then \|∂u(t, x)\| ≤ C(1 + t + \|x\|)⁻¹(1 + \|t − \|x\|\|)⁻¹ᐟ², with C fixed by finitely many weighted norms of the data.

**How the definition helps.** Each Γᴶu is again a free wave, so its energy ‖∂Γᴶu(t)‖ is conserved, and these energies bound ‖Γᴵ∂u(t)‖ (our own). The Klainerman–Sobolev inequality in the quote turns these bounds into pointwise decay. The usual proof uses Kirchhoff's formula for the solution; here the work moves into that weighted Sobolev inequality (our own).

**Paper or page:** [Uniform boundedness of conformal energy for the 3D nonlinear wave equation](https://arxiv.org/abs/2501.12103). It says: “Let u=u(t,x) be a sufficiently regular function that vanishes when \|x\| is large. Then there holds ⟨t+r⟩⟨t−r⟩¹ᐟ²\|u(t,x)\|≲∑\|I\|≤2‖Γᴵu‖.”

**Sources:**

- [S. Klainerman, Uniform decay estimates and the Lorentz invariance of the classical wave equation, Comm. Pure Appl. Math. 38 (1985) 321–332](https://doi.org/10.1002/cpa.3160380305)

### Riesz's analytic family makes the forward wave kernel its value at two

**Remember:** In d-dimensional Minkowski space, the Riesz distribution R(α) is c\_α(t²−\|x\|²)<sup>((α−d)/2)</sup> in the forward light cone and 0 outside, holomorphic in α with □R(α+2) = R(α) and R(0) = δ.

*True by definition.* MSC 35L05 (Wave equation), 35A08. arXiv math.AP, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On Minkowski spacetime of dimension d, the Riesz distribution R(α) is cα(t² − \|x\|²)⁽ᵅ⁻ᵈ⁾ᐟ² inside the forward light cone and zero outside. For Re α &gt; d this is a function, and cα contains the factor 1/(Γ(α/2)Γ((α − d + 2)/2)). This choice makes R(α) holomorphic in α, with □R(α + 2) = R(α) and R(0) = δ, the Dirac delta.

**Problem.** R(2) is the forward fundamental solution of the wave operator □: □R(2) = δ, and R(2) vanishes before time 0. When the space dimension d − 1 is odd and at least 3, R(2) lives on the light cone itself, so Huygens' principle holds.

**How the definition helps.** The recursion gives □R(2) = R(0) = δ at once, so the fundamental solution needs no formula for each dimension (our own). At α = 2 the factor 1/Γ((4 − d)/2) vanishes exactly for even d ≥ 4, so R(2) is zero inside the cone (our own). The work moves into the analytic continuation and the identity R(0) = δ, which replace spherical means and Hadamard's method of descent (our own).

**Wikipedia:** [Huygens–Fresnel principle](https://en.wikipedia.org/wiki/Huygens%E2%80%93Fresnel_principle). It says: “In 1900, Jacques Hadamard observed that Huygens's principle was broken when the number of spatial dimensions is even.”

**Paper or page:** [Extracting Hadamard Coefficients from Green's Operators](https://arxiv.org/abs/2303.09976). It says: “(The prefactor cα is chosen such that □R±(α+2)=R±(α).)”

**Sources:**

- [M. Riesz, L'intégrale de Riemann-Liouville et le problème de Cauchy, Acta Math. 81 (1949) 1–222](https://doi.org/10.1007/BF02395016)

### Solutions by transposition give waves square-integrable boundary data

**Remember:** u is a solution by transposition for data (u₀, u₁) and boundary g if ∫∫ uf = ⟨u₁, φ(0)⟩ − ⟨u₀, ∂ₜφ(0)⟩ − ∫∫ g ∂φ/∂ν for each backward wave φ with source f, zero at T and boundary.

*True by definition. Confidence: medium.* MSC 35L05 (Wave equation), 35L20, 35D30. arXiv math.AP, math.OC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let φ solve the backward wave equation with source f, zero data at time T and zero boundary values. A solution by transposition with initial data (u₀, u₁) and Dirichlet data g is a function u that satisfies one identity for every f. The identity is ∫∫ uf = ⟨u₁, φ(0)⟩ − ⟨u₀, ∂ₜφ(0)⟩ − ∫∫ g ∂φ/∂ν, with ∂φ/∂ν the normal derivative on the boundary.

**Problem.** Take a bounded smooth domain Ω, Dirichlet data g in L²(∂Ω × (0, T)), and initial data in L² × H⁻¹. Then the wave equation has a unique solution by transposition, continuous in time with values in L².

**How the definition helps.** The right side is a bounded linear functional of f once ‖∂φ/∂ν‖ in L² of the boundary is at most C‖f‖ (our own). Then duality gives one u that represents this functional, which is existence and uniqueness (our own). The work moves into this hidden regularity of the normal derivative, which a multiplier identity proves; classical solutions would need smooth g (our own).

**Paper or page:** [On Boundary Exact Controllability of One-Dimensional Wave Equations with Weak and Strong Interior Degeneration](https://arxiv.org/abs/2103.08260). It says: “For any fc, fd∈L²(0,T) and (y₀,y₁)∈L²(Ω)×V⁻¹ₐ(Ω) transmission problem has a unique V¹ₐ-solution defined by transposition (y, yₜ)∈C(\[0,T\]; L²(Ω)×V⁻¹ₐ(Ω)).”

**Sources:**

- [J.-L. Lions, Exact controllability, stabilization and perturbations for distributed systems, SIAM Rev. 30 (1988) 1–68](https://doi.org/10.1137/1030001)

### Star-shaped obstacles make local wave energy decay exponentially

**Remember:** An obstacle is star-shaped with respect to the origin when it contains the line segment from the origin to every one of its points.

*Rules out counterexamples.* MSC 35L05 (Wave equation), 35B40, 35P25. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An obstacle is star-shaped with respect to the origin when it contains the segment from the origin to each of its points.

**Problem.** Take a smooth star-shaped obstacle in ℝ³, the Dirichlet condition, and initial data supported in a fixed ball. Then the wave energy in any bounded region is at most C exp(−ct) times the initial energy.

**How the definition helps.** On a star-shaped obstacle x·ν ≥ 0, where ν is the normal pointing out of the obstacle (our own). This gives the boundary term in Morawetz's radial multiplier identity a sign, so energy cannot stay near the obstacle (our own). Without it, some obstacles trap rays that bounce between their parts forever (our own). Ralston built waves that keep their energy near such trapped rays for a long time, so no uniform decay rate holds (our own).

**Wikipedia:** [Cathleen Synge Morawetz](https://en.wikipedia.org/wiki/Cathleen_Synge_Morawetz). It says: “publishing important joint papers with Peter Lax and Ralph Phillips on the decay of solutions to the wave equation around a star shaped obstacle.”

**Sources:**

- [P. D. Lax, C. S. Morawetz and R. S. Phillips, Exponential decay of solutions of the wave equation in the exterior of a star-shaped obstacle, Comm. Pure Appl. Math. 16 (1963) 477–486](https://doi.org/10.1002/cpa.3160160407)
- [J. V. Ralston, Solutions of the wave equation with localized energy, Comm. Pure Appl. Math. 22 (1969) 807–823](https://doi.org/10.1002/cpa.3160220605)
- [C. S. Morawetz, J. V. Ralston and W. A. Strauss, Decay of solutions of the wave equation outside nontrapping obstacles, Comm. Pure Appl. Math. 30 (1977) 447–508](https://doi.org/10.1002/cpa.3160300405)

### The geometric control condition makes waves controllable from an open set

**Remember:** An open set ω satisfies the geometric control condition in time T when every unit-speed geodesic of length T meets ω.

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation), 93B05, 93B07. arXiv math.AP, math.OC. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An open set ω satisfies the geometric control condition in time T when every unit-speed geodesic of length T meets ω. Geodesics are the paths of high-frequency waves, so this is a condition on rays only.

**Problem.** Let M be a compact Riemannian manifold without boundary, and let ω satisfy the geometric control condition in time T. Then a force supported in ω can bring any finite-energy wave on M to rest at time T.

**How the definition helps.** High-frequency wave energy travels along geodesics, so a condition on geodesics is exactly what the observability estimate needs at high frequency (our own). Bardos, Lebeau and Rauch treat high frequencies by propagation of singularities and low frequencies by a compactness and uniqueness argument (our own). On the round sphere, a set whose closure misses one great circle fails, because Gaussian beams carry energy along that circle (our own).

**Paper or page:** [Controllability of the Schrödinger equation on unbounded domains without geometric control condition](https://arxiv.org/abs/2206.10204). It says: “The controlled wave equation in ℝᵈ is controllable in some time T if and only if S ⊂ ℝᵈ satisfies the GCC.”

**Sources:**

- [C. Bardos, G. Lebeau and J. Rauch, Sharp sufficient conditions for the observation, control, and stabilization of waves from the boundary, SIAM J. Control Optim. 30 (1992) 1024–1065](https://doi.org/10.1137/0330055)

### Wave-admissible exponent pairs give the Strichartz estimates for free waves

**Remember:** For n ≥ 2, q ≥ 2, 2 ≤ r &lt; ∞, (q, r) is wave-admissible when 1/q + (n−1)/(2r) ≤ (n−1)/4, with Sobolev exponent s = n/2 − 1/q − n/r and Ḣˢ norm ‖\|ξ\|ˢ f̂‖ in L².

*Makes the theorem clean to state or prove.* MSC 35L05 (Wave equation), 35B45, 42B37. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In n ≥ 2 space dimensions, take exponents q ≥ 2 and 2 ≤ r &lt; ∞. The pair (q, r) is wave-admissible when 1/q + (n−1)/(2r) ≤ (n−1)/4. Its Sobolev exponent is s = n/2 − 1/q − n/r, and Ḣˢ is the homogeneous Sobolev space with norm ‖\|ξ\|ˢ f̂‖ in L².

**Problem.** Take a wave-admissible pair (q, r), and measure a free wave u by its norm with exponent q in time and r in space. Then every free wave with data (f, g) has this norm at most C(‖f‖ in Ḣˢ + ‖g‖ in Ḣˢ⁻¹).

**How the definition helps.** The admissibility inequality is exactly the condition under which the Keel–Tao theorem turns energy conservation and dispersive decay into a Strichartz estimate (our own). Free waves at one frequency scale decay like t to the power −(n−1)/2, and this rate fixes the inequality (our own). Outside the admissible range the estimate fails, by scaling and by Knapp's example of a wave packet along one light ray (our own).

**Paper or page:** [Dispersive decay for the energy-critical nonlinear wave equation](https://arxiv.org/abs/2501.06387). It says: “Suppose that p,q is a wave-admissible pair such that 1/p + 3/q = 1/2 + γ for some γ. Then for all spacetime slabs J × ℝ³, the half-wave map satisfies”

**Sources:**

- [M. Keel and T. Tao, Endpoint Strichartz estimates, Amer. J. Math. 120 (1998) 955–980](https://doi.org/10.1353/ajm.1998.0039)

### Gevrey classes restore well-posedness for weakly hyperbolic Cauchy problems

**Remember:** For s &gt; 1, the Gevrey class γ<sup>(s)</sup> holds the smooth functions whose order-k derivatives are at most C·Aᵏ·(k!)ˢ on each compact set.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35L30 (Initial value problems for higher-order hyperbolic equations), 35A01. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For s &gt; 1, the Gevrey class γ⁽ˢ⁾ holds the smooth functions whose derivatives of order k are at most C·Aᵏ·(k!)ˢ on each compact set. It lies between the real analytic functions and the smooth functions, and it contains functions with compact support.

**Problem.** Let P have coefficients in γ⁽ˢ⁾ and real characteristic roots of multiplicity at most r ≥ 2. Then its Cauchy problem is well-posed in γ⁽ˢ⁾ for 1 &lt; s &lt; r/(r − 1), whatever the lower-order terms are.

**How the definition helps.** Roots of multiplicity r let frequency ξ grow at most like exp(Ct·\|ξ\| to the power (r − 1)/r) (our own). Data in γ⁽ˢ⁾ decay like exp(−c·\|ξ\| to the power 1/s), so the decay wins for s &lt; r/(r − 1) (our own). For ∂ₜ²u = ∂ₓu the growth is exp(t√(\|ξ\|/2)), so r = 2 and the borderline is s = 2 (our own). This is Bronshtein's 1980 theorem, and the quoted theorem is a recent variant for pseudodifferential operators (our own).

**Paper or page:** [A question on the Cauchy problem in the Gevrey classes for weakly hyperbolic equations](https://arxiv.org/abs/2210.02605v1). It says: “Then for any 0≤t≤1 the Cauchy problem for opᵗ(P) is well-posed in γ⁽ˢ⁾ near the origin for 1&lt;s&lt;min{m/r, 2}.”

**Sources:** none listed.

### A Lipschitz semigroup measures any approximate solution's error by local defects

**Remember:** A Lipschitz semigroup is a family Sₜ on initial data with S₀ = id, Sₜ∘Sₛ = Sₜ₊ₛ, and ‖Sₜu − Sₛv‖ ≤ L‖u − v‖ + L′\|t − s\| in L¹.

*True by definition.* MSC 35L65 (Hyperbolic conservation laws), 47H20. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Lipschitz semigroup is a family of maps Sₜ on a domain of initial data, with S₀ the identity and Sₜ∘Sₛ = Sₜ₊ₛ. It also satisfies ‖Sₜu − Sₛv‖ ≤ L‖u − v‖ + L′\|t − s\| in L¹. For conservation laws, the domain holds data of small total variation.

**Problem.** Let w be a Lipschitz path in the domain, and let its local defect at time t be the lower limit of ‖w(t+h) − Sₕw(t)‖ / h as h → 0. Then w(T) differs from the exact solution with data w(0) by at most L times the integral of the defect over \[0, T\].

**How the definition helps.** Split \[0, T\] into short steps and use Sₜ∘Sₛ = Sₜ₊ₛ. The global error becomes a sum of local defects, each multiplied by at most L (our own). So a proof of convergence needs only small local defects, instead of a separate compactness argument for each scheme (our own). The work moves into building the semigroup, which Bressan and coauthors do by front tracking and a Lyapunov functional (our own).

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707). It says: “Let S:𝒟×\[0,∞\[↦𝒟 be a Lipschitz semigroup satisfying ‖Sₜu−Sₛv‖ ≤ L·‖u−v‖+L′·\|t−s\|.”

**Sources:**

- [A. Bressan, The unique limit of the Glimm scheme, Arch. Rational Mech. Anal. 130 (1995) 205–230](https://doi.org/10.1007/BF00392027)

### Divergence-measure fields give entropy solutions traces on every surface

**Remember:** A bounded vector field F is a divergence-measure field when its distributional divergence is a Radon measure finite on bounded sets.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35L65 (Hyperbolic conservation laws), 26B20. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A bounded vector field F is a divergence-measure field if its distributional divergence is a Radon measure, finite on bounded sets.

**Problem.** Every bounded divergence-measure field has a bounded normal trace on the boundary of each bounded Lipschitz domain, and the Gauss–Green formula holds with it. So entropy solutions with only L∞ regularity have well-defined fluxes through boundaries and initial traces.

**How the definition helps.** The normal trace is defined by the Gauss–Green formula itself, as the integral of φ div F + F · ∇φ. So the formula holds by definition (our own). Entropy productions qualify at once, since a nonpositive distribution is a measure (our own). The work moves into showing the trace is a bounded function, which Chen and Frid prove for bounded fields (our own).

**Paper or page:** [Extended Divergence-Measure Fields, the Gauss-Green Formula, and Cauchy Fluxes](https://arxiv.org/abs/2410.09214). It says: “Let F∈𝒟ℳext(Ω), and let E⋐Ω a Borel set. Then the normal trace ⟨F·ν, φ⟩∂E is a distribution of order 1 supported on ∂E.”

**Sources:**

- [G.-Q. Chen and H. Frid, Divergence-measure fields and hyperbolic conservation laws, Arch. Rational Mech. Anal. 147 (1999)](https://doi.org/10.1007/s002050050146)

### Glimm's interaction potential makes small total variation last forever

**Remember:** Glimm's interaction potential Q sums \|σ\|\|σ′\| over approaching wave pairs, where the left wave is in a faster family or both share a family with one a shock.

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 35L67. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The interaction potential Q of an approximate solution made of small waves is the sum of \|σ\|\|σ′\| over all pairs of approaching waves with strengths σ and σ′. Two waves approach if the left one belongs to a faster family, or if both belong to the same family and one is a shock.

**Problem.** For a strictly hyperbolic system whose fields are genuinely nonlinear or linearly degenerate, data of small total variation give a weak solution for all time. Its total variation stays bounded by a constant times that of the data, and with a convex entropy it can satisfy the entropy inequality.

**How the definition helps.** At an interaction, the total variation V can rise by at most C\|σ\|\|σ′\| (our own). But Q falls by at least \|σ\|\|σ′\|, because that pair can never meet again (our own). So V + C·Q never increases while the total variation is small, and this gives a uniform bound for the whole construction (our own). The work moves into the interaction estimate for one Riemann problem and into compactness by Helly's theorem (our own).

**Paper or page:** [One Dimensional Hyperbolic Conservation Laws: Past and Future](https://arxiv.org/abs/2310.16707). It says: “Then there exists a constant δ&gt;0 such that, if the initial data satisfies ū∈L¹(ℝ;ℝⁿ), Tot.Var.{ū}≤δ, then (CP3) has a weak solution u=u(t,x) defined for all t≥0.”

**Sources:**

- [J. Glimm, Solutions in the large for nonlinear hyperbolic systems of equations, Comm. Pure Appl. Math. 18 (1965)](https://doi.org/10.1002/cpa.3160180408)

### Measure-valued entropy solutions with sharp data stay sharp

**Remember:** A measure-valued solution assigns a Young probability measure νₓ,ₜ at each (x, t) so ∂ₜu + div f(u) = 0 and entropy inequalities hold with ⟨ν, f⟩, ⟨ν, η⟩ replacing f(u), η(u).

*Makes the theorem clean to state or prove.* MSC 35L65 (Hyperbolic conservation laws), 28A33, 35R06. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Take a scalar conservation law ∂ₜu + div f(u) = 0 with entropies η. A measure-valued solution assigns to each point (x, t) a probability measure νₓ,ₜ on the states, called a Young measure. The conservation law and the entropy inequalities must hold for the averages ⟨ν, f⟩ and ⟨ν, η⟩ in place of f(u) and η(u).

**Problem.** For a scalar conservation law, an entropy measure-valued solution with Dirac initial data at u₀(x) stays the Dirac mass at the Kružkov solution. So a scheme with uniform L∞ bounds, consistent initial data and entropy inequalities in the limit converges strongly.

**How the definition helps.** The definition asks only for averages, so every bounded sequence of approximate solutions has a measure-valued limit (our own). The theorem says that this limit is an ordinary solution (our own). DiPerna shows that ν stays a Dirac mass by comparing it with Kružkov solutions through the doubling of variables (our own). So convergence of each scheme reduces to this one uniqueness theorem (our own).

**Wikipedia:** [Young measure](https://en.wikipedia.org/wiki/Young_measure). It says: “A trivial example of Young measure is when the sequence fₙ is bounded in L∞(U, ℝⁿ) and converges pointwise almost everywhere in U to a function f. The Young measure is then the Dirac measure”

**Sources:**

- [R. J. DiPerna, Measure-valued solutions to conservation laws, Arch. Rational Mech. Anal. 88 (1985)](https://doi.org/10.1007/BF00752112)

### Nondegenerate fluxes turn compact entropy production into strong convergence

**Remember:** A flux f is nondegenerate when, for every space-time direction (τ, ξ) ≠ 0, the states v satisfying τ + ξ · f′(v) = 0 form a null set.

*Rules out counterexamples. Confidence: medium.* MSC 35L65 (Hyperbolic conservation laws), 35B35. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A flux f is nondegenerate if, for every space-time direction (τ, ξ) ≠ 0, the states v with τ + ξ · f′(v) = 0 form a null set. So no open interval of states moves at a single common speed in any direction.

**Problem.** Suppose the flux is nondegenerate and a bounded sequence has entropy productions that are precompact in H⁻¹ for all Kružkov entropies. Then a subsequence converges strongly in L¹ on bounded sets, which gives existence by vanishing viscosity without bounds on total variation.

**How the definition helps.** Compact entropy production forces any lasting oscillation into a set of states that move together in one direction, and nondegeneracy makes that set null (our own). For a linear flux f(u) = au, sin((x − at)/ε) solves the equation and converges only weakly to 0 (our own). So the condition is needed (our own). The work moves into the averaging lemma, or Tartar's compensated compactness, that proves the first step (our own).

**Paper or page:** [Convergence of second-order, entropy stable methods for multi-dimensional conservation laws](https://arxiv.org/abs/1906.05115). It says: “Let (uε)ε&gt;0 be a bounded sequence in L∞(ℝᵈ×ℝ₊) such that for every k∈ℝ, the set {∂ₜηₖ(uε)+∇·qₖ(uε)}ε&gt;0 is precompact in H⁻¹loc(ℝᵈ×ℝ₊).”

**Sources:**

- [P.-L. Lions, B. Perthame and E. Tadmor, A kinetic formulation of multidimensional scalar conservation laws and related equations, J. Amer. Math. Soc. 7 (1994)](https://doi.org/10.1090/S0894-0347-1994-1201239-3)

### One strictly convex entropy suffices because the potential is a viscosity solution

**Remember:** For a 1D weak solution u of uₜ + f(u)ₓ = 0, its Lipschitz potential w has wₓ = u and wₜ = −f(u), solving wₜ + f(wₓ) = 0 a.e., with viscosity solutions encoding admissible jumps.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35L65 (Hyperbolic conservation laws), 35D40. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let u be a weak solution of uₜ + f(u)ₓ = 0 in one space dimension. Its potential w is the Lipschitz function with wₓ = u and wₜ = −f(u). The potential solves wₜ + f(wₓ) = 0 almost everywhere, and being a viscosity solution of this equation encodes the admissibility of jumps.

**Problem.** For a convex flux, a bounded weak solution that satisfies the entropy inequality for one strictly convex entropy is an entropy solution in Kružkov's sense. So the infinitely many Kružkov inequalities follow from one.

**How the definition helps.** Once one entropy inequality makes the potential w a viscosity solution, the known match between viscosity solutions and entropy solutions gives the result (our own). So the infinite family of Kružkov inequalities is replaced by one inequality and the Hamilton–Jacobi theory (our own). The work moves into proving that w is a viscosity solution, which Cao and Chen do with commutator estimates from compensated compactness (our own).

**Paper or page:** [Minimal Entropy Conditions for Scalar Conservation Laws with General Convex Fluxes](https://arxiv.org/abs/2212.11430). It says: “Then the locally Lipschitz function w=w(t,x) with wₓ=u and wₜ=−f(u) is a viscosity solution of the Hamilton-Jacobi equation (equationh)”

**Sources:**

- [G. Cao and G.-Q. G. Chen, Minimal entropy conditions for scalar conservation laws with general convex fluxes, Quart. Appl. Math. 81 (2023)](https://doi.org/10.1090/qam/1669)

### Temple class systems generate an L¹-Lipschitz semigroup without small total variation

**Remember:** A system is of Temple class when, for each family, the shock curves coincide with the rarefaction curves.

*Rules out counterexamples. Confidence: medium.* MSC 35L65 (Hyperbolic conservation laws). arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A system is of Temple class if, for each family, the shock curves coincide with the rarefaction curves. In Riemann invariant coordinates these curves are coordinate lines, so every elementary wave changes only one Riemann invariant.

**Problem.** For a strictly hyperbolic 2×2 Temple class system with genuinely nonlinear fields, entropy weak solutions with data of small L∞ norm form a semigroup that is Lipschitz in L¹. The data need not have small total variation.

**How the definition helps.** When two waves of different families meet, they leave with unchanged strengths in Riemann coordinates (our own). So the total variation of the Riemann invariants never increases (our own). The range of each Riemann invariant also cannot grow, which gives bounds that need only a small L∞ norm (our own). For general systems, interactions create new waves, and Glimm-type estimates need small total variation (our own).

**Paper or page:** [Uniqueness Domains for L∞ Solutions of 2×2 Hyperbolic Conservation Laws](https://arxiv.org/abs/2505.00420). It says: “In the above setting, there exists a semigroup of entropy weak solutions to the system (1), which is globally Lipschitz continuous w.r.t. the initial data.”

**Sources:**

- [B. Temple, Systems of conservation laws with invariant submanifolds, Trans. Amer. Math. Soc. 280 (1983)](https://doi.org/10.1090/S0002-9947-1983-0716850-2)

### Weighted relative entropy makes extremal shocks contract up to a shift

**Remember:** A shock is a-contractive for a &gt; 0 if every entropy weak solution has a Lipschitz path h making a times left relative entropy ∫η(u\|uₗ) plus right ∫η(u\|uᵣ) nonincreasing.

*Rules out counterexamples. Confidence: medium.* MSC 35L67 (Shocks and singularities for hyperbolic equations), 35L65, 35B35. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Fix a shock from uₗ to uᵣ, a weight a &gt; 0, and the relative entropy η(u\|v), which behaves like \|u − v\|². Take a times the integral of η(u\|uₗ) left of a moving point h(t), plus the integral of η(u\|uᵣ) right of it. The shock is a-contractive if, for every entropy weak solution u, some Lipschitz path h makes this sum nonincreasing in time.

**Problem.** Under the hypotheses of Kang and Vasseur, every 1-shock of a system with a strictly convex entropy is a-contractive for all small enough weights a. So it is stable in L² up to a shift, among entropy weak solutions with one-sided limits at the moving point.

**How the definition helps.** The weight changes the balance between the two sides (our own). So the entropy dissipated at the moving point can control the growth on both sides (our own). Without a weight, that is with a = 1, Serre and Vasseur showed that the contraction fails for some systems (our own). The work moves into checking a sign condition along the Hugoniot curve, the curve of states that a jump can join to uₗ (our own).

**Paper or page:** [Criteria on contractions for entropic discontinuities of systems of conservation laws](https://arxiv.org/abs/1505.02245). It says: “Then, there exists a small constant 0&lt;a\*&lt;1 such that for all 0&lt;a≤a\*, (uₗ,uᵣ,σₗ,ᵣ) is a-SRES, thus satisfies a-contraction.”

**Sources:**

- [M.-J. Kang and A. F. Vasseur, Criteria on contractions for entropic discontinuities of systems of conservation laws, Arch. Ration. Mech. Anal. 222 (2016)](https://doi.org/10.1007/s00205-016-1003-1)

### The null condition gives small waves in three dimensions global life

**Remember:** A quadratic form Q in derivatives ∂u satisfies the null condition when Q(ξ, ξ) = 0 for every light-cone vector ξ.

*Rules out counterexamples.* MSC 35L71 (Second-order semilinear hyperbolic equations), 35L05, 35B44. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A quadratic form Q in the derivatives ∂u satisfies the null condition when Q(ξ, ξ) = 0 for every light-cone vector ξ. The model case is Q₀ = (∂ₜu)² − \|∇u\|², which vanishes on plane waves that move at light speed.

**Problem.** In three space dimensions, if Q satisfies the null condition, □u = Q(∂u, ∂u) has global smooth solutions for small smooth compactly supported data. The excluded term matters: by John's theorem, □u = (∂ₜu)² has no global C² solution for nonzero such data.

**How the definition helps.** The null condition kills the product of the two slowly decaying derivatives, so the nonlinearity decays fast enough to integrate in time (our own). John's equation keeps that product in (∂ₜu)², and the quote shows that every nonzero compactly supported solution blows up. For Q₀ the effect is exact, because v = exp(−u) solves □v = 0 when □u = Q₀ (our own).

**Paper or page:** [John's blow up examples and scattering solutions for semi-linear wave equations](https://arxiv.org/abs/2404.12878). It says: “Suppose u:ℝ³⁺¹→ℝ is a solution of ∂ₜ²u−Δu=(∂ₜu)², u(0,x)=u₀, ∂ₜu(0,x)=u₁ with smooth data of compact support u₀,u₁∈C∞₀. If u∈C²(ℝ³×\[0,∞)), then u=0 identically.”

**Sources:**

- [D. Christodoulou, Global solutions of nonlinear hyperbolic equations for small initial data, Comm. Pure Appl. Math. 39 (1986) 267–282](https://doi.org/10.1002/cpa.3160390205)
- [F. John, Blow-up for quasi-linear wave equations in three space dimensions, Comm. Pure Appl. Math. 34 (1981) 29–51](https://doi.org/10.1002/cpa.3160340103)

### Finite-perimeter sets make minimizers of the Cheeger ratio exist

**Remember:** The Cheeger constant h(Ω) is the infimum of P(E)/\|E\| over positive-volume E ⊂ Ω of finite total-variation perimeter P(E) in ℝⁿ.

*Rules out counterexamples.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49Q20, 49Q10. arXiv math.AP, math.SP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Cheeger constant h(Ω) is the infimum of P(E)/\|E\| over sets E ⊂ Ω of finite perimeter and positive volume. The perimeter P(E) is the total variation of the indicator function of E, measured in all of ℝⁿ. A Cheeger set is a set E that attains the infimum.

**Problem.** Every bounded open set Ω ⊂ ℝⁿ has a Cheeger set. For a planar convex body, the Cheeger set is unique and convex and touches the boundary.

**How the definition helps.** By the quoted lower semicontinuity, perimeter can only drop in an L¹ limit of a minimizing sequence, so the limit set is a minimizer. BV compactness gives the limit, and the isoperimetric inequality keeps its volume away from zero (our own). Cheeger sets touch the boundary; in a square, the Cheeger set is the square with rounded corners (our own). So sets with closure inside Ω never attain h (our own).

**Paper or page:** [The Cheeger constant as limit of Sobolev-type constants](https://arxiv.org/abs/2307.15618), [Cheeger sets for rotationally symmetric planar convex bodies](https://arxiv.org/abs/2402.00800). It says: “Let (u<sub>n</sub>) ⊂ BV₀(Ω) be such that u<sub>n</sub> → u in L¹(ℝᴺ). Then \|Du\|(ℝᴺ) ≤ liminf<sub>n→∞</sub> \|Du<sub>n</sub>\|(ℝᴺ).”

**Sources:** none listed.

### Operator lower bounds show the x²y² potential has discrete spectrum

**Remember:** For bounded-below self-adjoint H, the min–max value λₙ(H) is the infimum over n-dimensional V of max ⟨Hu, u⟩ for unit u ∈ V, and λₙ(H) → ∞ means discrete spectrum.

*True by definition.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 81Q10, 35J10. arXiv math.SP, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let H be a self-adjoint operator bounded below. Its min–max value λₙ(H) is the infimum over n-dimensional subspaces V of the maximum of ⟨Hu, u⟩ over unit vectors u in V. The spectrum of H is purely discrete when λₙ(H) → ∞, which by the min–max theorem means only isolated eigenvalues of finite multiplicity.

**Problem.** The operator H = −Δ + x²y² on ℝ² has purely discrete spectrum. Yet the classically allowed region {x²y² ≤ E} has infinite area for every E &gt; 0.

**How the definition helps.** The form inequality H ≥ A gives λₙ(H) ≥ λₙ(A) for every n, straight from the min–max definition (our own). For fixed y, the harmonic oscillator in x gives −½∂ₓ² + ½x²y² ≥ \|y\|/2, so H ≥ −½Δ + (\|x\| + \|y\|)/2 (our own). The right side has a potential that tends to infinity, so its min–max values tend to infinity (our own).

**Paper or page:** [Schrodinger Operators with Purely Discrete Spectrum](https://arxiv.org/abs/0810.3275). It says: “Let V be a nonnegative potential so that for any M, there is an r&gt;0 so that Ω<sub>M</sub> is r-polynomially thin. Then H has purely discrete spectrum.”

**Sources:**

- [B. Simon, Some quantum operators with discrete spectrum but classically continuous spectrum, Annals of Physics 146 (1983)](https://doi.org/10.1016/0003-4916(83)90057-x)

### Quasi-open sets give optimal shapes for polyharmonic eigenvalues

**Remember:** A set is quasi-open if adding arbitrarily small capacity makes it open, while the (−Δ)ᵐ Dirichlet eigenvalue Γ(Ω) minimizes ∫\|Dᵐu\|²/∫u² on nonzero Hᵐ₀(Ω).

*Makes the theorem clean to state or prove.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 49Q10, 35J40. arXiv math.AP, math.SP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A set is quasi-open if adding a set of arbitrarily small capacity makes it open, as for {u ≠ 0} with u a Sobolev function. Capacity is a measure of size that is finer than volume. Γ(Ω) is the first Dirichlet eigenvalue of (−Δ)ᵐ on Ω, the least value of ∫\|Dᵐu\|²/∫u² over nonzero u in Hᵐ₀(Ω).

**Problem.** For every m ≥ 1, every dimension d and every volume c, some quasi-open set minimizes Γ among the quasi-open sets of volume c. When 2 ≤ d ≤ 4m, the paper also finds an open minimizer.

**How the definition helps.** Quasi-open sets include {u ≠ 0} for every limit u of eigenfunctions, so a minimizing sequence keeps a competitor in the limit, as quoted. Proposition 13 of the paper gives such a limit set with no larger eigenvalue, once the eigenfunctions converge strongly in L². That convergence needs care on ℝᵈ. Showing that the minimizer is open needs regularity of its eigenfunctions, which Theorem 1 of the paper proves for 2 ≤ d ≤ 4m.

**Paper or page:** [Existence of an optimal shape for the first eigenvalue of polyharmonic operators](https://arxiv.org/abs/2402.11713), [Existence of an optimal shape for the first eigenvalue of polyharmonic operators](https://arxiv.org/abs/2402.11713). It says: “Let d∈ℕ\*. The following problem admits a solution. min{Γ(Ω):Ω⊆ℝᵈ, Ω 1-quasi-open, \|Ω\|=c}”

**Sources:** none listed.

### The landscape function bounds every eigenfunction pointwise

**Remember:** For H = −½Δ + V with V ≥ 0 on a bounded domain, the landscape function u solves Hu = 1 with zero boundary values, or u(x) = ∫G(x, y)dy.

*Makes the theorem clean to state or prove.* MSC 35P15 (Estimates of eigenvalues in context of PDEs), 35J10. arXiv math.AP, math.SP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let H = −½Δ + V with V ≥ 0 on a bounded domain. Its landscape function u solves Hu = 1 with zero boundary values. Equivalently u(x) = ∫G(x, y)dy, where G ≥ 0 is the Green function, the kernel of the inverse of H.

**Problem.** Every Dirichlet eigenfunction φ of H with eigenvalue λ satisfies \|φ(x)\| ≤ λ‖φ‖∞u(x) at every point x. So φ is small wherever u is small, and λ₁ ≥ 1/max u.

**How the definition helps.** Since G inverts H, φ(x) = λ∫G(x, y)φ(y)dy, and the landscape function is what remains after bounding \|φ(y)\| by ‖φ‖∞ (our own). With G ≥ 0 this gives \|φ(x)\| ≤ λ‖φ‖∞u(x), and at a maximum point of \|φ\| it gives λ ≥ 1/max u (our own). The work went into the positivity of the Green function, which is the maximum principle for V ≥ 0 (our own).

**Paper or page:** [Magnetic Schrödinger operators and landscape functions](https://arxiv.org/abs/2210.02646). It says: “For any eigenfunction (−(1/2)Δ+V)φ = λφ subject to Dirichlet boundary conditions and all x∈Ω \|φ(x)\|/‖φ‖<sub>L<sup>∞</sup></sub> ≤ λ·u(x).”

**Sources:**

- [M. Filoche and S. Mayboroda, Universal mechanism for Anderson and weak localization, Proceedings of the National Academy of Sciences 109 (2012)](https://doi.org/10.1073/pnas.1120432109)

### A topological index defines p-Laplacian eigenvalues and proves a Weyl law

**Remember:** The k-th p-Laplacian eigenvalue λₖ is the least L whose Rayleigh set {u ≠ 0 : ∫\|∇u\|ᵖ ≤ L∫\|u\|ᵖ} has ℤ/2-index at least k under u ↦ −u.

*Makes the theorem clean to state or prove.* MSC 35P20 (Asymptotic distributions of eigenvalues in context of PDEs), 35P30, 58J50. arXiv math.SP, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The ℤ/2 index is a whole number that measures the topological size of a set that is symmetric under u ↦ −u. For example, the unit sphere of ℝᵏ has index k (our own). The k-th variational eigenvalue λₖ of the p-Laplacian is the least L such that the set of nonzero u with ∫\|∇u\|ᵖ ≤ L∫\|u\|ᵖ has index at least k.

**Problem.** On a closed Riemannian manifold X of dimension n, let N(λ) count these variational eigenvalues below λ. Then N(λ) is asymptotic to c·vol(X)·λ to the power n/p, where c depends only on n and p.

**How the definition helps.** Functions with disjoint supports combine into sets of larger index, so the count with zero boundary values adds up over disjoint open sets, as quoted. A matching inequality for the Neumann count holds when two open sets fill U up to a null set (our own). So the count can be bracketed between the two (our own). Scaling then reduces the law to the limit of the count on one cube (our own).

**Paper or page:** [A Weyl law for the p-Laplacian](https://arxiv.org/abs/1910.11855), [A Weyl law for the p-Laplacian](https://arxiv.org/abs/1910.11855). It says: “Assume V,W are disjoint open sets with V,W ⊂ U. Then we have N<sub>U</sub><sup>0</sup>(λ) ≥ N<sup>0</sup><sub>V</sub>(λ) + N<sup>0</sup><sub>W</sub>(λ).”

**Sources:** none listed.

### Renormalized solutions give the Boltzmann equation global solutions for large data

**Remember:** A renormalized Boltzmann solution is nonnegative f for which log(1 + f) weakly solves (∂ₜ + v·∇ₓ)log(1 + f) = Q(f,f)/(1 + f).

*Makes the theorem clean to state or prove.* MSC 35Q20 (Boltzmann equations), 82C40, 35D30. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Take the Boltzmann equation ∂ₜf + v·∇ₓf = Q(f,f). A renormalized solution is a nonnegative f such that log(1 + f) weakly solves it with right side Q(f,f)/(1 + f). Dividing by 1 + f makes the collision term locally integrable under the physical bounds on mass, energy and entropy alone.

**Problem.** Let the collision kernel have an angular cutoff and meet the DiPerna–Lions integrability conditions, as hard spheres do. Then every nonnegative initial density with finite mass, energy, entropy ∫f log f and second moment in x has a global renormalized solution.

**How the definition helps.** Mass, energy and entropy bounds are not known to make Q(f,f) locally integrable, but they do control Q(f,f)/(1 + f) (our own). With this definition, approximate solutions have limits by the velocity averaging lemma, and the limit is again renormalized (our own). Uniqueness of renormalized solutions is not known, so the definition buys global existence only (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “DiPerna and Lions were able to prove the global existence of solutions to the Boltzmann equation.”

**Sources:**

- [R. J. DiPerna and P.-L. Lions, On the Cauchy problem for Boltzmann equations: global existence and weak stability, Annals of Mathematics 130 (1989), 321–366](https://doi.org/10.2307/1971423)

### Energy admissibility prevents spontaneous flow

**Remember:** An energy-admissible Navier–Stokes weak flow solves momentum against smooth tests and, unforced, keeps kinetic energy plus viscous loss at most initial energy.

*Rules out counterexamples.* MSC 35Q30 (Navier-Stokes equations), 35D30. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A weak flow is a velocity field that satisfies the Navier–Stokes momentum equation after integration against smooth test fields. It is energy-admissible if, with no force, its kinetic energy plus the viscous loss so far never exceeds its initial kinetic energy.

**Problem.** An unforced energy-admissible weak flow that starts from rest has zero velocity almost everywhere at almost every later time.

**How the definition helps.** Starting from rest, the energy inequality bounds two nonnegative quantities by zero, so the velocity vanishes almost everywhere (our own). Without the inequality this fails: for strengthened viscosity on the three-dimensional torus, the cited theorem gives infinitely many weak flows starting from rest.

**Paper or page:** [Non-uniqueness of weak solutions for a logarithmically supercritical hyperdissipative Navier-Stokes system](https://arxiv.org/abs/2406.05853v1). It says: “In particular, there are infinitely many weak solutions with zero initial condition.”

**Sources:**

- [Marco Romito, Francesco Triggiano. Non-uniqueness of weak solutions for a logarithmically supercritical hyperdissipative Navier-Stokes system. 2406.05853v1](https://arxiv.org/abs/2406.05853v1)

### Mild solutions turn local existence for Navier–Stokes into a fixed point

**Remember:** A mild Navier–Stokes solution u on ℝ³ equals its Duhamel formula: initial heat flow minus time-integrated heat flow of divergence-free Leray-projected div(u⊗u).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q30 (Navier-Stokes equations), 76D03, 35A01. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A mild solution of Navier–Stokes flow on ℝ³ is a velocity u that equals its own Duhamel formula. That formula subtracts from the heat flow of the initial data a time integral of heat flow applied to the Leray projection of div(u⊗u). The Leray projection keeps the divergence-free part of a field, so the pressure never appears.

**Problem.** Every divergence-free initial velocity in L³(ℝ³) has a unique local mild solution in Kato's class, continuous in time with values in L³. If the L³ norm of the data is small compared with the viscosity, this solution exists for all time.

**How the definition helps.** The definition reads u = (heat flow of u₀) + B(u,u) with B bilinear, so the contraction principle applies once B is bounded (our own). L³ data are too rough for classical solutions, and the work goes into Kato's bound on B in a space with time weights (our own). The L³ norm is invariant under the Navier–Stokes scaling, so small data give a contraction for all time (our own).

**Paper or page:** [Localized smoothing and concentration for the Navier-Stokes equations in the half space](https://arxiv.org/abs/2112.10705). It says: “If m=3, then there exists T₃ = T₃(u₀) &gt; 0 and a mild solution u ∈ C(\[0,T₃\];L³(ℝ³₊))”

**Sources:**

- [Tosio Kato, Strong Lᵖ-solutions of the Navier–Stokes equation in ℝᵐ, with applications to weak solutions, Mathematische Zeitschrift 187 (1984), 471–480](https://doi.org/10.1007/BF01174182)
- [Hiroshi Fujita and Tosio Kato, On the Navier–Stokes initial value problem I, Archive for Rational Mechanics and Analysis 16 (1964), 269–315](https://doi.org/10.1007/BF00276188)

### Scale-invariant Serrin norms make Leray–Hopf solutions smooth

**Remember:** A velocity lies in a Serrin class when its spatial Lʳ norm has finite temporal Lˢ norm with 2/s + 3/r = 1 and r &gt; 3, invariant under Navier–Stokes scaling.

*Makes the theorem clean to state or prove.* MSC 35Q30 (Navier-Stokes equations), 35B65, 76D05. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A velocity is in a Serrin class if its Lʳ norm in space has finite Lˢ norm in time, with 2/s + 3/r = 1 and r &gt; 3. The Navier–Stokes equations keep their form when u(x,t) is replaced by λu(λx, λ²t). These mixed norms are exactly the ones that this scaling leaves unchanged.

**Problem.** Let u be a Leray–Hopf solution of three-dimensional Navier–Stokes flow with smooth data: a finite-energy weak solution that obeys the energy inequality. Then u is smooth on any time interval where it lies in a Serrin class.

**How the definition helps.** A scale-invariant norm with s finite is small on short time intervals at every scale at once (our own). So the nonlinear term is a small perturbation of the heat equation, and the weak solution equals the smooth mild solution (our own). The energy bounds alone give only 2/s + 3/r = 3/2, and this gap from 1 is why they are not known to give regularity (our own).

**Paper or page:** [On the Regularity of Navier-Stokes Equations in Critical Space](https://arxiv.org/abs/2507.03881). It says: “If u(x,t) is a Leray-Hopf weak solution of Navier-Stokes equations, and in addition u(x,t) ∈ Lˢ(−T,t₀; Lˡ(ℝ³)) while 3/l+2/s=1, l≥3. Then u(x,t) is smooth in ℝ³ × \[−T,t₀\].”

**Sources:**

- [James Serrin, On the interior regularity of weak solutions of the Navier–Stokes equations, Archive for Rational Mechanics and Analysis 9 (1962), 187–195](https://doi.org/10.1007/BF00253344)

### Suitable weak solutions have one-dimensionally negligible singular sets

**Remember:** A suitable weak Navier–Stokes solution is a finite-energy weak velocity–pressure pair whose local energy and dissipation on any smooth cutoff ≥ 0 are bounded by flux terms.

*Makes the theorem clean to state or prove.* MSC 35Q30 (Navier-Stokes equations), 35B65, 76D05. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A suitable weak solution of Navier–Stokes flow is a finite-energy weak solution, with its pressure, that obeys the local energy inequality. This inequality bounds the energy and dissipation inside any nonnegative smooth cutoff by flux terms. The flux terms use the velocity, the pressure and derivatives of the cutoff.

**Problem.** For every suitable weak solution in three dimensions, the set where the velocity is locally unbounded has zero one-dimensional parabolic Hausdorff measure. Parabolic measure covers sets by cylinders of radius r and duration r².

**How the definition helps.** Local energy control gives ε-regularity: a point is regular when the dissipation in radius r, divided by r, stays below ε (our own). Finite total dissipation and a Vitali covering then make the failing points negligible (our own). Caffarelli, Kohn and Nirenberg also proved that suitable weak solutions exist, so the theorem applies to real solutions (our own).

**Paper or page:** [The importance of Luis Caffarelli's work in the study of fluids](https://arxiv.org/abs/2503.02575), [The importance of Luis Caffarelli's work in the study of fluids](https://arxiv.org/abs/2503.02575). It says: “If u is a suitable weak solution to (NS) with u(t, ·)=0 on ∂Ω, ∀ t∈(0, T\], then u is bounded outside a singular set S, such that 𝒫¹(S)=0”

**Sources:**

- [Luis Caffarelli, Robert Kohn and Louis Nirenberg, Partial regularity of suitable weak solutions of the Navier–Stokes equations, Communications on Pure and Applied Mathematics 35 (1982), 771–831](https://doi.org/10.1002/cpa.3160350604)

### The critical energy class makes two-dimensional Navier–Stokes weak solutions unique

**Remember:** The critical 2D Navier–Stokes energy class C(L²) consists of weak velocities continuous in time with values in L², left invariant by u(x,t) ↦ λu(λx, λ²t).

*Rules out counterexamples.* MSC 35Q30 (Navier-Stokes equations), 35A02, 76D03. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A weak solution of two-dimensional Navier–Stokes flow is in the class C(L²) when its velocity is continuous in time with values in L². In two dimensions the scaling u(x,t) ↦ λu(λx, λ²t) leaves the L² norm unchanged, so this energy class is critical.

**Problem.** On the two-dimensional torus, each divergence-free velocity in L² starts exactly one weak solution in C(L²), and it is a Leray–Hopf solution. For data in Lᵖ with p &lt; 2, weak solutions in C(Lᵖ) are not unique.

**How the definition helps.** Cheskidov and Luo show that every weak solution in C(L²) is a Leray–Hopf solution, so Ladyzhenskaya's inequality puts it in L⁴ of space-time (our own). That is enough to compare two solutions by Gronwall's inequality (our own). Their solutions in C(Lᵖ), p &lt; 2, can follow any smooth positive energy profile on most times, so C(L²) cannot be weakened (our own).

**Wikipedia:** [Ladyzhenskaya's inequality](https://en.wikipedia.org/wiki/Ladyzhenskaya%27s_inequality). It says: “The original such inequality, for functions of two real variables, was introduced by Ladyzhenskaya in 1958 to prove the existence and uniqueness of long-time solutions to the Navier–Stokes equations in two spatial dimensions”

**Paper or page:** [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117), [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117), [L²-critical nonuniqueness for the 2D Navier-Stokes equations](https://arxiv.org/abs/2105.12117). It says: “For any divergence-free u₀ ∈ L²(𝕋²), there is only one weak solution in the class C<sub>t</sub> L² with initial data u₀.”

**Sources:**

- [Alexey Cheskidov and Xiaoyutao Luo, L²-critical nonuniqueness for the 2D Navier–Stokes equations, arXiv:2105.12117](https://arxiv.org/abs/2105.12117)

### The energy inequality makes Leray–Hopf solutions agree with strong solutions

**Remember:** A Leray–Hopf Navier–Stokes solution is a finite-energy weak solution whose energy at time t plus twice viscosity times dissipation so far is at most initial energy.

*Rules out counterexamples. Confidence: medium.* MSC 35Q30 (Navier-Stokes equations), 35A02, 35D30. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Leray–Hopf solution of Navier–Stokes flow is a finite-energy weak solution that obeys the energy inequality. This inequality says that energy at time t, plus twice the viscosity times the dissipation so far, is at most the initial energy.

**Problem.** Suppose three-dimensional Navier–Stokes flow has a strong solution, here one with finite Lʳ-in-space, Lˢ-in-time norm, where 2/s + 3/r = 1 and r &gt; 3. Then every Leray–Hopf solution with the same data equals it.

**How the definition helps.** The energy inequality, with the weak equation tested against the strong solution, bounds the energy of the difference of the two solutions (our own). The bound on the strong solution controls the remaining cubic term, and Gronwall's inequality makes the difference zero (our own). Without the energy inequality this fails: Buckmaster and Vicol built weak solutions on the three-torus with any smooth energy profile, so some start from rest and then move (our own).

**Paper or page:** [A remark on weak-strong uniqueness for suitable weak solutions of the Navier-Stokes equations](https://arxiv.org/abs/2111.03769). It says: “If v is a weak Leray solution of the Navier–Stokes equations with the same initial value u₀, then u=v on (0,T).”

**Sources:**

- [Giovanni Prodi, Un teorema di unicità per le equazioni di Navier–Stokes, Annali di Matematica Pura ed Applicata 48 (1959), 173–182](https://doi.org/10.1007/BF02410664)
- [Tristan Buckmaster and Vlad Vicol, Nonuniqueness of weak solutions to the Navier–Stokes equation, Annals of Mathematics 189 (2019), 101–144](https://doi.org/10.4007/annals.2019.189.1.3)

### Increment regularity above one third makes weak Euler flows conserve energy

**Remember:** A weak Euler velocity has Besov regularity α in L³ when ‖u(· + y) − u‖₃ ≤ C\|y\|ᵅ for every shift y, solving Euler against smooth tests.

*Makes the theorem clean to state or prove.* MSC 35Q31 (Euler equations), 76F02, 35D30. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A velocity has Besov regularity α in L³ when ‖u(· + y) − u‖ in L³ is at most C\|y\|ᵅ for every shift y. A weak solution of Euler flow satisfies the equations only after integration against smooth test fields.

**Problem.** A weak Euler solution on the three-torus or ℝ³ conserves energy if it is L³ in time with Besov regularity α &gt; 1/3 in L³.

**How the definition helps.** After smoothing at scale ℓ, the only obstruction to energy conservation is a flux that is cubic in velocity increments at scale ℓ (our own). Each increment has size ℓᵅ and the kernel's derivative costs 1/ℓ, so the flux is O(ℓ³ᵅ⁻¹), which vanishes for α &gt; 1/3 (our own). Isett built Hölder solutions below 1/3 that do not conserve energy, so the threshold is sharp (our own).

**Wikipedia:** [Peter Constantin](https://en.wikipedia.org/wiki/Peter_Constantin). It says: “In 1994, Constantin, together with Weinan E and Edriss Titi, proved that weak solutions of the Euler equations with Hölder regularity greater than one third conserve energy, establishing the energy-conservation side of Onsager's conjecture.”

**Paper or page:** [On the energy and helicity conservation of the incompressible Euler equations](https://arxiv.org/abs/2307.08322). It says: “Then for any 0≤t≤T, the energy equality of weak solutions is preserved provided one of the following condition is satisfied”

**Sources:**

- [Peter Constantin, Weinan E and Edriss S. Titi, Onsager's conjecture on the energy conservation for solutions of Euler's equation, Communications in Mathematical Physics 165 (1994), 207–209](https://doi.org/10.1007/BF02099744)

### Lions' dissipative solutions build weak–strong uniqueness into the Euler equations

**Remember:** A dissipative Euler solution u is divergence-free and weakly L²-continuous, bounding ‖u(t) − w(t)‖₂² by initial distance grown via ∇w plus error vanishing when w solves Euler.

*True by definition. Confidence: medium.* MSC 35Q31 (Euler equations), 35D30, 35A02. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A dissipative solution of Euler flow is a divergence-free velocity u, weakly continuous in L², tested against every smooth divergence-free field w. For each w, the squared L² distance from u(t) to w(t) is at most its initial value times a growth factor set by ∇w. The bound adds an error term that vanishes when w solves Euler.

**Problem.** If incompressible Euler flow has a smooth solution v on a time interval, every dissipative solution with the same initial data equals v there. Ordinary weak solutions fail this, since some start from rest and later move.

**How the definition helps.** Taking w = v gives zero error and zero initial distance, so u stays equal to v (our own). Taking w = 0 forbids motion from rest, which excludes the weak solutions of Scheffer, Shnirelman and De Lellis–Székelyhidi (our own). The work moves into existence, since Pierre-Louis Lions showed that vanishing-viscosity limits of Leray solutions are dissipative (our own).

**Paper or page:** [Path-connectedness of incompressible Euler solutions](https://arxiv.org/abs/2504.20737), [Weak-Strong Uniqueness and the d'Alembert Paradox](https://arxiv.org/abs/2502.00993). It says: “Then there exists a weak solution u of the incompressible Euler equation such that u ∈ L∞ₜL²ₓ ∩ C⁰ₜL²<sub>w,x</sub> and \|u\|²/2 = ē almost everywhere.”

**Sources:**

- [Vladimir Scheffer, An inviscid flow with compact support in space-time, Journal of Geometric Analysis 3 (1993), 343–401](https://doi.org/10.1007/BF02921318)
- [Camillo De Lellis and László Székelyhidi, The Euler equations as a differential inclusion, Annals of Mathematics 170 (2009), 1417–1436](https://doi.org/10.4007/annals.2009.170.1417)

### Particle projection gives shared cluster velocity

**Remember:** Labeling 1D particles by cumulative mass, the sticky-particle velocity is the mass-weighted orthogonal projection of free velocity onto cluster-constant functions at each position.

*True by definition.* MSC 35Q31 (Euler equations). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Label particles on a line by cumulative mass, so that label length measures mass. The free velocity is the initial velocity plus the accumulated force per unit mass. The sticky-particle velocity is its mass-weighted orthogonal projection onto functions constant on each cluster of particles at one position.

**Problem.** In the paper’s pressureless Euler flow on a line, each cluster of positive mass moves at the mass average of the free velocities of its members.

**How the definition helps.** Orthogonal projection onto functions constant on a set replaces the values there by their mass-weighted average. Orthogonality to the cluster's indicator says that the velocity correction has total zero over the cluster (our own). The work lies in deriving the projection formula from the particle dynamics.

**Paper or page:** [Equivalence of entropy solutions and gradient flows for pressureless 1D Euler systems](https://arxiv.org/abs/2312.04932v3), [Equivalence of entropy solutions and gradient flows for pressureless 1D Euler systems](https://arxiv.org/abs/2312.04932v3). It says: “V(t) &amp; = \\Proj \_{\\mathscr {H}<sub>X(t)</sub>} U(t)”

**Sources:**

- [José Antonio Carrillo, Sondre Tesdal Galtung, Equivalence of entropy solutions and gradient flows for pressureless 1D Euler systems (2025).](https://arxiv.org/abs/2312.04932v3)

### Relative vorticity is transported in swirl-free axisymmetric Euler flow

**Remember:** In axisymmetric flow without azimuthal swirl, vorticity points around the symmetry axis with scalar size ω, and relative vorticity is ω/r for axis distance r.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q31 (Euler equations), 76B03, 35B06. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An axisymmetric flow without swirl has no velocity component around its symmetry axis, so its vorticity points around the axis with a scalar size ω. The relative vorticity is ω/r, with r the distance to the axis.

**Problem.** Three-dimensional incompressible Euler flow that is axisymmetric without swirl, with smooth rapidly decaying initial data, has a smooth solution for all time.

**How the definition helps.** In this symmetry the stretching term is the radial velocity over r times ω, so dividing by r cancels it exactly, and ω/r is constant along particle paths (our own). Then every Lᵖ norm of ω/r is constant, and Biot–Savart estimates keep ∫ max\|ω\| dt finite, so Beale–Kato–Majda gives global regularity (our own). With swirl, the stretching term no longer cancels (our own).

**Paper or page:** [On vortex stretching for anti-parallel axisymmetric flows](https://arxiv.org/abs/2110.09079). It says: “Then, the unique global solution ω(t,·) to (Euler-axisym-no-swirl) satisfies that”

**Sources:**

- [M. R. Ukhovskii and V. I. Iudovich, Axially symmetric flows of ideal and viscous fluids filling the whole space, Journal of Applied Mathematics and Mechanics 32 (1968), 52–62](https://doi.org/10.1016/0021-8928(68)90147-0)

### Cubic-curve Bourgain spaces make Korteweg–de Vries well-posed below L²

**Remember:** The KdV Bourgain space X(s, b) weights the spacetime Fourier transform by ⟨ξ⟩ˢ⟨τ − ξ³⟩ᵇ, measuring frequency scale and distance from the free Airy curve τ = ξ³.

*Makes the theorem clean to state or prove.* MSC 35Q53 (KdV equations (Korteweg-de Vries equations)), 35A01. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Take the Korteweg–de Vries (KdV) equation ∂ₜu + ∂ₓ³u + u∂ₓu = 0. Its Bourgain space X(s, b) weights the space-time Fourier transform by ⟨ξ⟩ˢ⟨τ − ξ³⟩ᵇ, and the second factor measures the distance from the curve τ = ξ³. Free Airy waves, the solutions of ∂ₜu + ∂ₓ³u = 0, have their transform on that curve.

**Problem.** For s &gt; −3/4, KdV on the line is locally well-posed in Hˢ(ℝ). The existence time depends only on the Hˢ norm of the data.

**How the definition helps.** In these spaces the proof is a contraction, once ‖∂ₓ(uv)‖ in X(s, b − 1) is bounded by C‖u‖‖v‖ in X(s, b) (our own). The identity ξ³ − ξ₁³ − ξ₂³ = 3ξξ₁ξ₂ for ξ = ξ₁ + ξ₂ puts one factor far from the curve (our own). That distance pays for the derivative, and Kenig, Ponce and Vega made this work for s &gt; −3/4 (our own).

**Paper or page:** [On the Korteweg-de Vries limit for the Boussinesq equation](https://arxiv.org/abs/2403.16648v2). It says: “Let s&gt;−3/4. There exists b∈(1/2,1) such that for u₀<sup>±</sup> ∈ H<sup>s</sup>, there exist T=T(‖u₀<sup>±‖\_</sup>(H<sup>s</sup>))&gt;0 and a unique solution w<sup>±</sup> ∈ C<sub>t</sub>(\[−T,T\]:H<sup>s</sup>) to the KdV equation”

**Sources:**

- [C. E. Kenig, G. Ponce and L. Vega, A bilinear estimate with applications to the KdV equation, J. Amer. Math. Soc. 9 (1996) 573–603](https://doi.org/10.1090/S0894-0347-96-00200-7)
- [J. Bourgain, Fourier transform restriction phenomena for certain lattice subsets and applications to nonlinear evolution equations II. The KdV equation, Geom. Funct. Anal. 3 (1993) 209–262](https://doi.org/10.1007/BF01895688)

### A gauge transformation removes the derivative loss in derivative Schrödinger equations

**Remember:** The derivative-NLS gauge transformation multiplies u by exp(−i∫ˣ \|u\|²), mean-corrected on the circle, turning i∂ₓ(\|u\|²u) into a derivative on ū alone.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35A01. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The gauge transformation multiplies u by the solution-dependent phase exp(−i times the integral up to x of \|u\|²), with a mean correction on the circle. It is a homeomorphism of Hˢ. It turns i∂ₜu + ∂ₓ²u = i∂ₓ(\|u\|²u) into an equation whose cubic term differentiates only the conjugate of the unknown.

**Problem.** The derivative nonlinear Schrödinger equation on the circle is locally well-posed in Hˢ(𝕋) for s ≥ 1/2 (Herr).

**How the definition helps.** The term \|u\|²∂ₓu, with the derivative on u itself, has a high–low interaction that no Bourgain-space estimate controls (our own). The gauge cancels this term (our own). The other terms satisfy trilinear Bourgain-space estimates (our own). The inverse gauge, which is continuous on Hˢ, carries the result back to u (our own).

**Paper or page:** [Growth Bound and Nonlinear Smoothing for the Periodic Derivative Nonlinear Schrödinger Equation](https://arxiv.org/abs/2012.09933v1). It says: “Suppose u₀∈H<sup>s</sup>(𝕋) with s≥1/2. If z ∈ Z<sup>s</sup><sub>T</sub> is the solution to the gauge-equivalent Cauchy problem”

**Sources:**

- [S. Herr, On the Cauchy problem for the derivative nonlinear Schrödinger equation with periodic boundary condition, Int. Math. Res. Not. 2006, 96763](https://doi.org/10.1155/IMRN/2006/96763)

### A minimal non-scattering solution must be compact modulo symmetries

**Remember:** An NLS solution is almost periodic modulo symmetries when time-dependent scalings, translations, and mass-critical boosts keep its orbit in a compact set of the critical space.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35P25, 35B40. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A solution of a nonlinear Schrödinger equation is almost periodic modulo symmetries when its orbit stays in one compact set of the critical space after suitable time-dependent symmetries. The critical space is the Sobolev space whose norm the scaling of the equation leaves unchanged. The symmetries are rescalings and translations, and also Galilean boosts in the mass-critical case.

**Problem.** Suppose some solutions with mass or energy below a threshold, or with bounded critical norm, fail to scatter, that is, to approach free waves as t → ±∞. Then some solution at the smallest failing level is almost periodic modulo symmetries and blows up, with infinite spacetime norm, in both time directions.

**How the definition helps.** The profile decomposition splits bad data into profiles that separate in scale, position or frequency (our own). Minimality forces exactly one profile, which gives the compactness (our own). So the global theorem reduces to ruling out one compact solution, which a Morawetz or virial identity does (our own).

**Paper or page:** [Inter-critical NLS: critical Ḣˢ-bounds imply scattering](https://arxiv.org/abs/1209.4582v1). It says: “Then there exists a maximal-lifespan solution u: I×ℝᵈ→ℂ to (nls) such that u ∈ L<sup>∞</sup><sub>t</sub>Ḣ^(s<sub>c</sub>)<sub>x</sub>(I×ℝᵈ), u is almost periodic modulo symmetries, and u blows up both forward and backward in time.”

**Sources:**

- [C. E. Kenig and F. Merle, Global well-posedness, scattering and blow-up for the energy-critical, focusing, non-linear Schrödinger equation in the radial case, Invent. Math. 166 (2006) 645–675](https://doi.org/10.1007/s00222-006-0011-4)

### An invariant Gibbs measure replaces conservation laws for rough periodic data

**Remember:** The circle cubic-NLS Gibbs measure is a Gaussian random field weighted by exp(−¼∫\|u\|⁴), formally exp(−H(u)) du, supported on functions rougher than H¹ᐟ².

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35R60, 37K06. arXiv math.AP, math.PR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Gibbs measure of the defocusing cubic Schrödinger equation on the circle is a Gaussian random field weighted by exp(−¼∫\|u\|⁴). It is formally exp(−H(u)) du, with H the Hamiltonian, and it lives on functions rougher than H¹ᐟ².

**Problem.** The defocusing cubic Schrödinger equation on the circle is globally well-posed for almost every initial datum under its Gibbs measure (Bourgain). The flow keeps the Gibbs measure invariant.

**How the definition helps.** Invariance does the job of a conservation law, because the solution is large at time t with the same small probability as at time 0 (our own). So bounds hold uniformly in time on a set of large measure (our own). Then the local Bourgain-space solution, which exists at the roughness where the measure lives, extends to all times (our own).

**Paper or page:** [Gibbs dynamics for fractional nonlinear Schrödinger equations with weak dispersion](https://arxiv.org/abs/2306.07645v2). It says: “Then, the defocusing renormalized FNLS (FNLS2) on 𝕋 is globally well-posed almost surely with respect to the Gibbs measure ρ in (Gibbs). Moreover, the flow maps satisfy the usual group (flow) property and keep the Gibbs measure dρ invariant.”

**Sources:**

- [J. Bourgain, Periodic nonlinear Schrödinger equation and invariant measures, Comm. Math. Phys. 166 (1994) 1–26](https://doi.org/10.1007/BF02099299)

### Averaging the Morawetz action over all centres gives a translation-free spacetime bound

**Remember:** The interaction Morawetz action averages the radial momentum ∫ Im(ū∇u)(x)·(x − y)/\|x − y\| dx over all centers y weighted by \|u(t, y)\|², making it translation-invariant.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B45, 35P25. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Morawetz action centred at y is the integral over x of Im(ū∇u)(x) · (x − y)/\|x − y\|, the momentum pointing away from y. The interaction Morawetz action averages it over all centres y, with weight \|u(t, y)\|². Because of this averaging, the action does not change when the solution is translated.

**Problem.** Let u be an H¹ solution of the defocusing cubic Schrödinger equation i∂ₜu + Δu = \|u\|²u on ℝ³, and let M be the supremum of ‖u(t)‖ in Ḣ¹ᐟ². Then ‖u‖⁴ in L⁴(ℝ × ℝ³) ≤ C‖u₀‖²₂ M², so u scatters (our own).

**How the definition helps.** The time derivative of the averaged action is nonnegative and contains a multiple of ∫\|u\|⁴ dx, so integrating in time gives the bound (our own). This uses that, in dimension 3, the Laplacian of the Laplacian of \|x\| is a multiple of the delta function (our own). The classical action gives only a bound weighted by 1/\|x\| around one fixed centre (our own).

**Paper or page:** [On scattering for two-dimensional quintic Schrödinger equation under partial harmonic confinement](https://arxiv.org/abs/2409.09789v1). It says: “and the interaction Morawetz action is defined by M<sub>I</sub>(t) = ∫\_(ℝ×ℝ)∫\_(ℝ×ℝ) ((x₁−x̃₁)/\|x₁−x̃₁\|) \|P<sup>(x₁)</sup>\_(≤K)u(t,x̃₁,x̃₂)\|² Im(\\overline{P<sup>(x₁)</sup>\_(≤K)u}∂\_(x₁)u)(t,x₁,x₂) dx₁dx̃₁dx₂dx̃₂”

**Sources:**

- [J. Colliander, M. Keel, G. Staffilani, H. Takaoka and T. Tao, Global existence and scattering for rough solutions of a nonlinear Schrödinger equation on ℝ³, Comm. Pure Appl. Math. 57 (2004) 987–1014](https://doi.org/10.1002/cpa.20029)

### Damping high frequencies gives an almost conserved energy below H¹

**Remember:** The I-operator is a Fourier multiplier equal to 1 below frequency N and (N/\|ξ\|)<sup>1−s</sup> above N, giving Iu finite energy E(Iu) even for u ∈ Hˢ with s &lt; 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35A01. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The I-operator is a Fourier multiplier that is the identity below frequency N. Above N, it damps a frequency ξ by the factor (N/\|ξ\|) to the power 1 − s. So Iu has finite energy E(Iu) even when u is only in Hˢ with s &lt; 1.

**Problem.** The defocusing cubic Schrödinger equation i∂ₜu + Δu = \|u\|²u on ℝ³ is globally well-posed in Hˢ for every s &gt; 4/5 (our own).

**How the definition helps.** Because I is the identity at low frequencies, the time derivative of E(Iu) involves only interactions with a frequency above N (our own). So E(Iu) changes by a negative power of N on each local time step (our own). With N large, this growth is small enough to repeat the local theory up to any time (our own).

**Paper or page:** [Global well-posedness for rough solutions of defocusing cubic NLS on three dimensional compact manifolds](https://arxiv.org/abs/2407.03908v1). It says: “Let s∈(0,1), u₀∈H<sup>s</sup>(M). Let u(t,x) be solution to the Cauchy problem (I) and ‖Iu‖\_(X<sup>(1,1/2+)</sup>(\[0,δ\]×M)) ≲ N<sup>(1−s)</sup>, then we have the increment of modified energy E(Iu),”

**Sources:**

- [J. Colliander, M. Keel, G. Staffilani, H. Takaoka and T. Tao, Almost conservation laws and global rough solutions to a nonlinear Schrödinger equation, Math. Res. Lett. 9 (2002) 659–682](https://doi.org/10.4310/MRL.2002.v9.n5.a9)

### Logarithmic phase corrections give small one-dimensional cubic Schrödinger solutions an asymptotic profile

**Remember:** A solution has modified scattering when as t → ∞ it approaches t<sup>-1/2</sup> W(x/t) exp(i(x²/(2t) − λ\|W(x/t)\|² log t)) for a fixed profile W.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35P25, 35B40. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A solution has modified scattering when, as t → ∞, it approaches t to the power −1/2 times W(x/t)exp(ix²/(2t)), with an extra phase. The extra phase is −λ\|W(x/t)\|² log t, for a fixed profile W.

**Problem.** Take i∂ₜu + ½∂ₓ²u = λ\|u\|²u with λ real, and small data u₀ with u₀, xu₀ and ∂ₓu₀ in L². Then the solution has modified scattering (Hayashi and Naumkin; Ozawa built solutions with a given profile).

**How the definition helps.** A solution of size t to the power −1/2 has \|u\|² of size 1/t, which is not integrable in time, so the nonlinearity keeps turning the phase (our own). The logarithmic phase absorbs exactly this effect, so every small solution has an asymptotic profile (our own). Without the extra phase scattering fails: Barab showed that no nonzero solution of this equation approaches a free wave (our own).

**Paper or page:** [Dynamics near the origin of the long range scattering for the one-dimensional Schrodinger equation](https://arxiv.org/abs/2402.06400v2). It says: “In particular, u(t,x) = (1/(it)<sup>(1/2)</sup>) W(x/t) exp(i x²/(2t) − iλ\|W(x/t)\|² log t − iΦ(x/t)) + ρ(t,x),”

**Sources:**

- [J. E. Barab, Nonexistence of asymptotically free solutions for a nonlinear Schrödinger equation, J. Math. Phys. 25 (1984) 3270–3273](https://doi.org/10.1063/1.526074)
- [T. Ozawa, Long range scattering for nonlinear Schrödinger equations in one space dimension, Comm. Math. Phys. 139 (1991) 479–493](https://doi.org/10.1007/BF02101876)
- [N. Hayashi and P. I. Naumkin, Asymptotics for large time of solutions to the nonlinear Schrödinger and Hartree equations, Amer. J. Math. 120 (1998) 369–389](https://doi.org/10.1353/ajm.1998.0011)

### Scale-invariant mass–energy products split 3D cubic Schrödinger solutions into scattering and blow-up

**Remember:** For 3D focusing cubic NLS, u(x) ↦ λu(λx) preserves mass–energy M(u)E(u) and ‖u‖₂‖∇u‖₂, while ground state Q is the positive decaying solution of ΔQ − Q + Q³ = 0.

*Makes the theorem clean to state or prove.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B44, 35P25. arXiv math.AP. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take the focusing cubic Schrödinger equation i∂ₜu + Δu = −\|u\|²u on ℝ³, with mass M(u) = ∫\|u\|² and energy E(u) = ½∫\|∇u\|² − ¼∫\|u\|⁴. The scale-invariant products are M(u)E(u) and ‖u‖₂‖∇u‖₂, which the scaling u(x) ↦ λu(λx) leaves unchanged. The ground state Q is the positive solution of ΔQ − Q + Q³ = 0 that decays at infinity.

**Problem.** If M(u₀)E(u₀) &lt; M(Q)E(Q) and ‖u₀‖₂‖∇u₀‖₂ &lt; ‖Q‖₂‖∇Q‖₂, the solution is global and scatters. If the first condition holds and the second is reversed, a radial or finite-variance solution blows up in finite time (our own).

**How the definition helps.** Because both products are scale invariant, one threshold serves solutions of every size and width (our own). With M·E below that of Q, the sharp Gagliardo–Nirenberg inequality and the conservation laws keep ‖u‖₂‖∇u‖₂ from crossing ‖Q‖₂‖∇Q‖₂ (our own). Below the threshold this trapping gives scattering by the Kenig–Merle method, and above it the virial identity gives blow-up (our own).

**Paper or page:** [Scattering below ground states for a class of systems of nonlinear Schrodinger equations](https://arxiv.org/abs/2303.12351v1). It says: “If the initial data u₀ ∈ H¹(ℝ³) satisfies ‖u₀‖\_(L²) ‖∇u₀‖\_(L²) &lt; ‖Q‖\_(L²) ‖∇Q‖\_(L²), M(u)E(u)&lt;M(Q)E(Q) then the solution u to (E:NLS) scatters for both time directions.”

**Sources:**

- [J. Holmer and S. Roudenko, A sharp condition for scattering of the radial 3D cubic nonlinear Schrödinger equation, Comm. Math. Phys. 282 (2008) 435–467](https://doi.org/10.1007/s00220-008-0529-y)
- [T. Duyckaerts, J. Holmer and S. Roudenko, Scattering for the non-radial 3D cubic nonlinear Schrödinger equation, Math. Res. Lett. 15 (2008) 1233–1250](https://doi.org/10.4310/MRL.2008.v15.n6.a13)

### The Sobolev extremal profile sets the energy threshold for energy-critical scattering

**Remember:** The Sobolev extremal profile W(x) = (1 + \|x\|²/(d(d − 2)))<sup>-(d−2)/2</sup> for d ≥ 3 optimizes ‖u‖<sub>2d/(d−2)</sub> ≤ C‖∇u‖₂ and is a static energy-critical NLS solution.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q55 (NLS equations (nonlinear Schrödinger equations)), 35B44, 35P25. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Sobolev extremal profile on ℝᵈ, d ≥ 3, is W(x) = (1 + \|x\|²/(d(d − 2))) to the power −(d − 2)/2. It is an extremal function of the sharp Sobolev inequality ‖u‖ in L(2d/(d − 2)) ≤ C‖∇u‖₂, by Aubin and Talenti. It is also a static solution of the focusing energy-critical Schrödinger equation i∂ₜu + Δu = −\|u\|ᵃu, with a = 4/(d − 2).

**Problem.** If E(u₀) &lt; E(W) and ‖∇u₀‖₂ &lt; ‖∇W‖₂, the radial solution is global and scatters (Kenig and Merle, d = 3, 4, 5). If E(u₀) &lt; E(W) but ‖∇u₀‖₂ &gt; ‖∇W‖₂, radial or finite-variance solutions blow up in finite time (our own).

**How the definition helps.** Because W is the Sobolev extremal function, energy below E(W) keeps ‖∇u(t)‖₂ a fixed amount below ‖∇W‖₂ for all time (our own). This is called energy trapping (our own). This gap makes the virial identity coercive, and that rules out the compact minimal non-scattering solution (our own). The work went into the concentration-compactness reduction to that solution (our own).

**Paper or page:** [Global well-posedness, scattering and blow-up for the energy-critical, Schrödinger equation with general nonlinearity in the radial case](https://arxiv.org/abs/2406.11532v1). It says: “Then, for each t ∈ I, we have ∫\_(ℝᴺ)\|∇u(t)\|²dx ≤ (1−δ₁) ∫\_(ℝᴺ)\|∇W\|²dx,”

**Sources:**

- [C. E. Kenig and F. Merle, Global well-posedness, scattering and blow-up for the energy-critical, focusing, non-linear Schrödinger equation in the radial case, Invent. Math. 166 (2006) 645–675](https://doi.org/10.1007/s00222-006-0011-4)

### Lagrangian solutions give Vlasov–Poisson global solutions with merely integrable density

**Remember:** A Lagrangian Vlasov–Poisson solution is a phase-space density f transported along the a.e.-defined regular Lagrangian flow of (v, E), where f itself generates the electric field E.

*Makes the theorem clean to state or prove.* MSC 35Q83 (Vlasov equations), 35F25, 35D30. arXiv math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Lagrangian solution of the Vlasov–Poisson system is a phase-space density f that is carried by the flow of the vector field (v, E). Here E is the electric field that f itself creates, and the flow is a regular Lagrangian flow, defined for almost every starting point. So f(t) is the initial density composed with the inverse flow.

**Problem.** Take the repulsive (plasma) case in dimension 1, 2 or 3. Then every nonnegative initial density in L¹ with finite kinetic plus electric energy has a Lagrangian solution for all time.

**How the definition helps.** With data only in L¹, E·f need not be locally integrable, so distributional solutions are unavailable (our own). The Lagrangian definition needs only the flow (our own). The work went into stability estimates for regular Lagrangian flows of fields whose derivative is a singular integral of an L¹ function (our own).

**Paper or page:** [Lagrangian solutions to the Vlasov-Poisson system with L<sup>1</sup> density](https://arxiv.org/abs/1412.6358v1). It says: “Then there exists a Lagrangian solution (f,E) to the Vlasov-Poisson system defined for all time, having f⁰ as initial datum”

**Sources:**

- [A. Bohun, F. Bouchut and G. Crippa, Lagrangian solutions to the Vlasov–Poisson system with L¹ density, Journal of Differential Equations 260 (2016), 3576–3597](https://doi.org/10.1016/j.jde.2015.10.041)

### H-solutions give the Landau equation with Coulomb interactions global solutions

**Remember:** An H-solution of homogeneous Landau has finite mass, energy, and entropy, writing its weak collision term via √(f f∗) times the projected difference ∇log f − ∇∗log f∗ in L².

*Makes the theorem clean to state or prove.* MSC 35Q84 (Fokker-Planck equations), 35Q20, 82C40. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An H-solution of the spatially homogeneous Landau equation is a nonnegative f with finite mass, energy and entropy that satisfies a special weak form. There the collision term uses √(f f∗) times a projection of ∇log f − ∇∗log f∗, where ∗ marks the colliding partner's velocity. The entropy dissipation bound puts this quantity in L², so the weak form makes sense whenever the entropy is finite.

**Problem.** For every initial density on ℝ³ with finite mass, energy and entropy, the spatially homogeneous Landau equation, including the Coulomb case, has a global H-solution.

**How the definition helps.** For Coulomb interactions the collision term is too singular for the physical bounds to make the usual weak form meaningful (our own). The entropy identity bounds the dissipation, which is the squared L² norm in the definition (our own). So limits of approximate solutions satisfy the definition by lower semicontinuity (our own). Later work showed that H-solutions are also ordinary weak solutions (our own).

**Paper or page:** [Local conditional regularity for the Landau equation with Coulomb potential](https://arxiv.org/abs/2105.06536v3). It says: “have finite mass, energy and entropy. Then there exist a H-solution f with initial datum f₀.”

**Sources:**

- [C. Villani, On a new class of weak solutions to the spatially homogeneous Boltzmann and Landau equations, Archive for Rational Mechanics and Analysis 143 (1998), 273–307](https://doi.org/10.1007/s002050050106)

### The Fokker–Planck equation is the Wasserstein gradient flow of free energy

**Remember:** The JKO scheme steps ρₖ to ρₖ₊₁ minimizing W₂(ρ, ρₖ)²/(2h) + F(ρ), where W₂ is root-mean-square transport distance and F(ρ) = ∫Ψρ + ∫ρ log ρ is free energy.

*Makes the theorem clean to state or prove.* MSC 35Q84 (Fokker-Planck equations), 49Q22. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Wasserstein distance W₂ between two probability densities is the least root-mean-square distance by which mass must move to turn one into the other. The JKO scheme with time step h picks ρₖ₊₁ to minimise W₂(ρ, ρₖ)²/(2h) + F(ρ). Here F(ρ) = ∫Ψρ + ∫ρ log ρ is the free energy.

**Problem.** Let Ψ ≥ 0 be smooth with \|∇Ψ\| ≤ C(Ψ + 1), and let the initial density have finite second moment and free energy. Then as h → 0 the JKO steps converge to the solution of ∂ₜρ = Δρ + div(ρ∇Ψ), so this Fokker–Planck equation is the steepest descent of F for W₂.

**How the definition helps.** The Euler–Lagrange equation of each step sets the transport displacement to ρₖ₊₁, divided by h, equal to −∇(Ψ + log ρₖ₊₁) (our own). This is a time-discrete Fokker–Planck equation (our own). The free energy decreases along the scheme by construction, so a priori bounds come free, and compactness gives the limit (our own).

**nLab:** [Wasserstein metric](https://ncatlab.org/nlab/show/Wasserstein+metric). It says: “By (JKO) the heat flow/diffusion equation on X is the gradient flow of the Boltzman-Shannon entropy functional with respect to the Wasserstein metric.”

**Sources:**

- [R. Jordan, D. Kinderlehrer and F. Otto, The variational formulation of the Fokker–Planck equation, SIAM Journal on Mathematical Analysis 29 (1998), 1–17](https://doi.org/10.1137/S0036141096303359)

### The superposition principle makes Fokker–Planck uniqueness equal martingale problem uniqueness

**Remember:** A martingale-problem solution for L = b·∇ + ½a:∇² is a path law making φ(Xₜ) − ∫₀ᵗ Lφ(Xₛ) ds a martingale for every test φ, whose marginals weakly solve ∂ₜμ = L\*μ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35Q84 (Fokker-Planck equations), 60H10, 60J60. arXiv math.PR, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Let L = b·∇ + ½a:∇². A solution of its martingale problem is a law on paths under which φ(Xₜ) − ∫₀ᵗ Lφ(Xₛ) ds is a martingale for each test function φ. By Itô's formula, its time marginals solve the Fokker–Planck equation ∂ₜμ = L\*μ weakly.

**Problem.** For bounded measurable coefficients, every weak solution of the Fokker–Planck equation by probability measures is the family of time marginals of a martingale solution. So the Fokker–Planck equation has unique measure solutions from every initial law exactly when the martingale problem does.

**How the definition helps.** Marginals of martingale solutions solve Fokker–Planck by the definition and Itô's formula (our own). The work went into the converse, the superposition principle, which lifts a curve of measures to a law on paths (our own). Its proof smooths the coefficients and uses tightness (our own). With it, uniqueness results for rough Fokker–Planck equations give uniqueness for SDEs with rough or degenerate coefficients (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “DiPerna and Lions' results on the transport equation were later extended by Luigi Ambrosio to the setting of bounded variation, and by Alessio Figalli to the context of stochastic processes.”

**Sources:**

- [A. Figalli, Existence and uniqueness of martingale solutions for SDEs with rough or degenerate coefficients, Journal of Functional Analysis 254 (2008), 109–153](https://doi.org/10.1016/j.jfa.2007.09.020)

### Contractive Airy boundary maps dissipate energy

**Remember:** For the three-derivative Airy operator on a graph, a contractive boundary map ℒ sends incoming to outgoing endpoint data without increasing the energy-flow quadratic form.

*True by definition.* MSC 35R02 (PDEs on graphs and networks (ramified or polygonal spaces)). arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a graph made of a loop and half-lines, the Airy operator takes three derivatives along each edge. Its boundary condition is a linear map ℒ from incoming to outgoing endpoint data, each carrying a quadratic form of either sign that records energy flow (our own). ℒ is a contraction for these forms if the outgoing form of ℒv never exceeds the incoming form of v.

**Problem.** The Airy operator A is dissipative exactly when its boundary map ℒ is a contraction for the two forms. Dissipativity means Re⟨Au,u⟩ ≤ 0 for every u in the domain of A.

**How the definition helps.** Integration by parts writes Re⟨Au,u⟩ as a positive multiple of the outgoing form minus the incoming form (our own). So the contraction condition says exactly that energy does not grow. The converse uses the fact that functions on the edges can realize any allowed endpoint data.

**Paper or page:** [Airy and Schrödinger-type equations on looping-edge graphs](https://arxiv.org/abs/2410.11729v3). It says: “Aℒ is dissipative if and only if ℒ is a (𝒞₁,𝒞₀)-contraction.”

**Sources:**

- [Jaime Angulo Pava, Alexander Muñoz, Airy and Schrödinger-type equations on looping-edge graphs (2025).](https://arxiv.org/abs/2410.11729v3)

### Tail terms restore Harnack inequalities for solutions negative far away

**Remember:** For 0 &lt; s &lt; 1, the nonlocal tail Tail(v; x₀, R) is R²ˢ ∫ \|v(y)\|\|y − x₀\|⁻ⁿ⁻²ˢ dy outside B(x₀, R), weighting exterior values by the fractional Laplacian kernel.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35R09 (Integro-partial differential equations), 35B45, 35R11. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let 0 &lt; s &lt; 1. The nonlocal tail Tail(v; x₀, R) is R²ˢ times the integral of \|v(y)\|\|y − x₀\|⁻ⁿ⁻²ˢ outside the ball B(x₀, R). It is a weighted average of v outside the ball, with the decay of the kernel of the fractional Laplacian.

**Problem.** Let u solve (−Δ)ˢu = 0 in a ball B(x₀, R), or a nonlocal equation with a comparable kernel, and let u ≥ 0 only in that ball. Then on the half ball, sup u ≤ C(inf u + Tail(u₋; x₀, R)), where u₋ is the negative part of u.

**How the definition helps.** Negative values outside the ball act inside only through a kernel that decays like \|y − x₀\|⁻ⁿ⁻²ˢ, so the tail of u₋ measures their whole effect (our own). Without the tail the inequality fails (our own). Kassmann chose very negative values far away, which push inf u on the half ball to zero while sup u stays positive (our own). When u ≥ 0 everywhere the tail vanishes and sup u ≤ C inf u returns (our own).

**Paper or page:** [Harnack inequality for nonlocal problems with non-standard growth](https://arxiv.org/abs/2202.04571), [Singularities of solutions of nonlocal nonlinear equations](https://arxiv.org/abs/2410.13292). It says: “if u ∈ G(Ω; q, c, s, f) is nonnegative in B<sub>R</sub>(x₀) ⊂ Ω, then sup\_{B<sub>R/2</sub>(x₀)} u ≤ C(inf\_{B<sub>R/2</sub>(x₀)} u + Tail<sub>f′</sub>(u₋; x₀, R)).”

**Sources:**

- [Moritz Kassmann, A new formulation of Harnack's inequality for nonlocal operators, Comptes Rendus Mathématique 349 (2011), 637–640](https://doi.org/10.1016/j.crma.2011.04.014)

### Dividing by the distance to the power s gives fractional boundary regularity

**Remember:** For 0 &lt; s &lt; 1, (−Δ)ˢ multiplies Fourier modes by \|ξ\|²ˢ, and when (−Δ)ˢu = g on Ω with u = 0 off Ω, the boundary quotient is u/dˢ for distance d to Ωᶜ.

*Makes the theorem clean to state or prove.* MSC 35R11 (Fractional partial differential equations), 35B65. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For 0 &lt; s &lt; 1, the fractional Laplacian (−Δ)ˢ multiplies the Fourier transform by \|ξ\|²ˢ. Let u solve (−Δ)ˢu = g in Ω with u = 0 outside Ω. The boundary quotient is u/dˢ, where d(x) is the distance from x to the complement of Ω.

**Problem.** Let Ω be a bounded smooth domain, (−Δ)ˢu bounded in Ω and u = 0 outside Ω. Then u/dˢ is Hölder continuous up to the boundary, though u itself is in general no better than Cˢ there.

**How the definition helps.** The model solution x₊ˢ is s-harmonic on the half-space, so dˢ is the true boundary profile, and the quotient removes it (our own). Without the division no Hölder exponent above s holds up to the boundary, as x₊ˢ shows (our own). The work moves into an oscillation estimate for u/dˢ near the boundary, which Ros-Oton and Serra proved with barriers built from this profile (our own).

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118), [Global Calderón-Zygmund theory for fractional Laplacian type equations](https://arxiv.org/abs/2410.19243). It says: “The function u(x):=x₊ˢ is s-harmonic in the upper half space.”

**Sources:**

- [Xavier Ros-Oton and Joaquim Serra, The Dirichlet problem for the fractional Laplacian: regularity up to the boundary, Journal de Mathématiques Pures et Appliquées 101 (2014), 275–302](https://doi.org/10.1016/j.matpur.2013.06.003)

### Even reflection of the extension makes fractional regularity a local elliptic problem

**Remember:** For 0 &lt; s &lt; 1, the Caffarelli–Silvestre extension v solves div(y¹⁻²ˢ∇v) = 0 on ℝⁿ × (0, ∞) with v(x, 0) = u(x), making −y¹⁻²ˢ ∂v/∂y as y → 0 proportional to (−Δ)ˢu.

*Makes the theorem clean to state or prove.* MSC 35R11 (Fractional partial differential equations), 35J70, 35B65. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let 0 &lt; s &lt; 1. The Caffarelli–Silvestre extension of u solves div(y¹⁻²ˢ∇v) = 0 on ℝⁿ × (0, ∞), with v(x, 0) = u(x). Its weighted normal derivative, the limit of −y¹⁻²ˢ ∂v/∂y as y → 0, is a positive multiple of (−Δ)ˢu, the operator with Fourier multiplier \|ξ\|²ˢ.

**Problem.** If (−Δ)ˢu = 0 in a ball of radius r, the even reflection ṽ of the extension weakly solves div(\|y\|¹⁻²ˢ∇ṽ) = 0 in the (n + 1)-dimensional ball of radius r. So s-harmonic functions are locally Hölder continuous, and those that are nonnegative on ℝⁿ satisfy a Harnack inequality (our own).

**How the definition helps.** The extension turns (−Δ)ˢu = 0 into a zero weighted normal derivative. That is exactly the condition for the even reflection to be a weak solution across y = 0. The exponent of \|y\|¹⁻²ˢ lies between −1 and 1, so it is a Muckenhoupt A₂ weight: avg(w)·avg(1/w) ≤ C on every ball (our own). Fabes, Kenig and Serapioni proved Harnack and Hölder estimates for such weighted equations, and a nonnegative u has a nonnegative extension (our own).

**Paper or page:** [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118), [The fractional Laplacian: a primer](https://arxiv.org/abs/2310.19118). It says: “is a weak solution of div(\|y\|<sup>1−2s</sup>∇ṽ)=0 in the (n+1) dimensional ball of radius r.”

**Sources:**

- [Luis Caffarelli and Luis Silvestre, An extension problem related to the fractional Laplacian, Communications in Partial Differential Equations 32 (2007), 1245–1260](https://doi.org/10.1080/03605300600987306)

### Half-space positivity blocks false interior zeros

**Remember:** For the order-s fractional Laplacian with s ∈ (0, 1), half-space positivity means a plane-antisymmetric u is nonnegative on the whole half-space, not just a subdomain Ω.

*Rules out counterexamples.* MSC 35R11 (Fractional partial differential equations). arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A function u is antisymmetric across a plane if it takes opposite values at mirror points. Half-space positivity means that such a u is nonnegative on the whole half-space on one side of the plane, not only in a domain Ω there. Let L be the fractional Laplacian of order s in (0, 1), which compares u(x) with u at every other point.

**Problem.** Let u have half-space positivity, and let Lu exist pointwise with Lu + cu ≥ 0 in an open subset Ω of that half-space, for a real function c. Then u &gt; 0 throughout Ω, or u vanishes almost everywhere.

**How the definition helps.** At an interior zero, L weighs each positive value more than its negative mirror image, which is farther away, so Lu is negative there unless u vanishes almost everywhere (our own). This contradicts Lu + cu ≥ 0, since cu is zero at that point. Corollary 1.4 shows that nonnegativity only inside Ω permits an interior zero.

**Paper or page:** [The role of antisymmetric functions in nonlocal equations](https://arxiv.org/abs/2203.11468v2), [The role of antisymmetric functions in nonlocal equations](https://arxiv.org/abs/2203.11468v2). It says: “is equal to zero at a point in Ω, but is not identically zero in Ω.”

**Sources:**

- [Serena Dipierro, Giorgio Poggesi, Jack Thompson, Enrico Valdinoci, The role of antisymmetric functions in nonlocal equations (2023).](https://arxiv.org/abs/2203.11468v2)

### Perron envelopes preserve order

**Remember:** The upper Perron solution is the pointwise infimum of bounded-below fractional p-superharmonic functions in Ω whose values off Ω and boundary lower limits lie above the data.

*True by definition.* MSC 35R11 (Fractional partial differential equations). arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An upper Perron candidate is a fractional p-superharmonic function in Ω, bounded below, that lies above the data. It must lie above the prescribed values off Ω, and its lower limits at boundary points must lie above the prescribed values there. The upper Perron solution is the pointwise infimum of all candidates.

**Problem.** For bounded continuous exterior data on a bounded domain, increasing the data can only increase the upper Perron solution or leave it unchanged.

**How the definition helps.** Each candidate for the higher data also qualifies for the lower data, so the infimum for the higher data is at least as large. Requiring equality outside destroys this nesting (our own). The cited theorem identifies the two infima for bounded continuous data.

**Paper or page:** [Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems](https://arxiv.org/abs/2406.05994v3). It says: “g₁ ≤ g₂ in Ωᶜ, then Q̄ g₁ ≤ Q̄ g₂ in ℝⁿ.”

**Sources:**

- [Anders Björn, Jana Björn, and Minhyun Kim, Perron solutions and boundary regularity for nonlocal nonlinear Dirichlet problems](https://arxiv.org/abs/2406.05994v3)

### The nonlocal Neumann operator gives a Gauss–Green formula over the exterior

**Remember:** At an exterior point y, the nonlocal Neumann operator integrates (u(y) − u(x))ν(x − y) over Ω with symmetric kernel ν.

*True by definition.* MSC 35R11 (Fractional partial differential equations), 35R09. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Lu(x) = ∫(u(x) − u(y))ν(x − y) dy with a symmetric kernel ν. The nonlocal Neumann operator at a point y outside Ω is 𝒩u(y) = ∫ over Ω of (u(y) − u(x))ν(x − y) dx. It collects the interactions of y with Ω, in place of a normal derivative on ∂Ω.

**Problem.** Let Ω be bounded and open, u bounded and C², and v bounded and C¹. Then ∫ over Ω of (Lu)v = ℰ(u, v) − ∫ over ℝᵈ∖Ω of (𝒩u)v, where ℰ(u, v) is half the integral of (u(x) − u(y))(v(x) − v(y))ν(x − y) over pairs with a point in Ω.

**How the definition helps.** Fubini's theorem splits ∫ over Ω of (Lu)v into the energy ℰ and a leftover exterior term, and 𝒩 is defined to be that leftover (our own). For suitably normalized fractional kernels of order α, the exterior term tends to the boundary integral of (∂u/∂n)v as α → 2. So 𝒩 is the nonlocal replacement for the normal derivative (our own).

**Paper or page:** [A general framework for nonlocal Neumann problems](https://arxiv.org/abs/2204.06793), [A general framework for nonlocal Neumann problems](https://arxiv.org/abs/2204.06793). It says: “∫\_Ω \[Lu(x)\]v(x)dx = ℰ(u,v) − ∫<sub>Ωᶜ</sub>𝒩u(y)v(y)dy. In particular, by choosing v=1 one deduces ∫\_Ω Lu(x)dx = −∫<sub>Ωᶜ</sub>𝒩u(y)dy.”

**Sources:**

- [Serena Dipierro, Xavier Ros-Oton and Enrico Valdinoci, Nonlocal problems with Neumann boundary conditions, Revista Matemática Iberoamericana 33 (2017), 377–416](https://doi.org/10.4171/rmi/942)

### Complex geometrical optics solutions give Calderón uniqueness in dimension three and up

**Remember:** A complex geometrical optics solution of (−Δ + q)u = 0 has the form exp(x·ζ)(1 + R) with ζ ∈ ℂⁿ, ζ·ζ = 0, and \|R\| ≤ C/\|ζ\|.

*Makes the theorem clean to state or prove.* MSC 35R30 (Inverse problems for PDEs), 35J10. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A complex geometrical optics solution of (−Δ + q)u = 0 has the form u = exp(x·ζ)(1 + R). Here ζ in ℂⁿ has ζ·ζ = 0, and the remainder R has size at most C/\|ζ\|. The substitution v = √γ u turns div(γ∇u) = 0 into such an equation with q = Δ√γ/√γ.

**Problem.** Let n ≥ 3, and let γ₁ and γ₂ be smooth positive conductivities on a bounded smooth domain. If their Dirichlet-to-Neumann maps, which send boundary values of solutions of div(γ∇u) = 0 to boundary currents γ∂u/∂ν, agree, then γ₁ = γ₂.

**How the definition helps.** In dimension three and up, null ζ₁ and ζ₂ with ζ₁ + ζ₂ = −iξ exist with \|ζⱼ\| as large as wanted (our own). So u₁u₂ tends to exp(−ix·ξ) as the remainders vanish (our own). Boundary determination and the Alessandrini identity then make the Fourier transform of q₁ − q₂ vanish, so γ₁ = γ₂ (our own). The work goes into the remainder bound C/\|ζ\|, which Sylvester and Uhlmann proved with weighted estimates (our own).

**Paper or page:** [Inverse Boundary Value Problem for Non-linear Hyperbolic Partial Differential Equations](https://arxiv.org/abs/1712.09945). It says: “u(x,ζ;τ):= e<sup>ζ·x</sup>m(x)(1+R(x,ζ;τ)), where m(x)=γ<sup>−1/2</sup>(x) and ‖R‖<sub>Hˢ(Ω)</sub> ≤ C/\|ζ\|”

**Sources:**

- [John Sylvester and Gunther Uhlmann, A global uniqueness theorem for an inverse boundary value problem, Annals of Mathematics 125 (1987), 153–169](https://doi.org/10.2307/1971291)

### Flat metrics up to boundary-fixing isometry make surface Calderón uniqueness hold

**Remember:** A surface metric is flat when its Gaussian curvature is zero, and two metrics are equivalent under a boundary-fixing isometry.

*Rules out counterexamples. Confidence: medium.* MSC 35R30 (Inverse problems for PDEs), 58J32. arXiv math.AP, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A metric on a surface M with boundary is flat if its Gaussian curvature is zero. Two metrics count as the same when an isometry between them fixes every boundary point.

**Problem.** Let g₁ and g₂ be flat metrics on a compact connected oriented surface with nonempty boundary, with the same boundary arc length. If their Dirichlet-to-Neumann maps, from boundary values of harmonic functions to normal derivatives, agree, then an isometry from g₁ to g₂ fixes the boundary pointwise.

**How the definition helps.** The equivalence and the flat normalization remove the two known ways to change a metric without changing its Dirichlet-to-Neumann map (our own). A boundary-fixing diffeomorphism Φ gives Φ\*g the same map (our own). In two dimensions, so does a conformal factor ρ with ρ = 1 on the boundary (our own). Fixing the flat metric in each conformal class leaves only the isometry ambiguity, and the theorem says that nothing else is hidden.

**Paper or page:** [Two-dimensional Calderon problem and flat metrics](https://arxiv.org/abs/2501.17471), [Two-dimensional Calderon problem and flat metrics](https://arxiv.org/abs/2501.17471), [A Uniqueness Result for the Calderon Problem for U(N)-connections coupled to spinors](https://arxiv.org/abs/2204.04854). It says: “If g₁ and g₂ induce the same arc length on Γ and satisfy Λ<sub>g₁</sub>=Λ<sub>g₂</sub>, then there exists an isometry ψ:(M,g₁)→(M,g₂) fixing the boundary, ψ\|<sub>∂M</sub>=Id.”

**Sources:**

- [John M. Lee and Gunther Uhlmann, Determining anisotropic real-analytic conductivities by boundary measurements, Communications on Pure and Applied Mathematics 42 (1989), 1097–1112](https://doi.org/10.1002/cpa.3160420804)
- [Matti Lassas and Gunther Uhlmann, On determining a Riemannian manifold from the Dirichlet-to-Neumann map, Annales Scientifiques de l'École Normale Supérieure 34 (2001), 771–787](https://doi.org/10.1016/s0012-9593(01)01076-x)
- [Two-dimensional Calderon problem and flat metrics, arXiv:2501.17471](https://arxiv.org/abs/2501.17471)

### Recovering magnetic potentials only up to gauge removes gauge counterexamples

**Remember:** Two magnetic potentials in (D + A)² + q are gauge equivalent when one shifts A by ∇φ for a real φ vanishing on the boundary.

*Rules out counterexamples.* MSC 35R30 (Inverse problems for PDEs), 35J10. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The magnetic Schrödinger operator is (D + A)² + q, with D = −i∇, a magnetic potential A and an electric potential q. A gauge transformation replaces A by A + ∇φ, for a real function φ that vanishes on the boundary. Two potentials linked in this way are gauge equivalent.

**Problem.** The Dirichlet-to-Neumann map sends boundary values of solutions to ∂u/∂ν + i(A·ν)u, and it determines at most the gauge class of A and q. For n ≥ 3 and smooth coefficients on a bounded smooth domain, it determines the magnetic field dA, the curl of A, and q.

**How the definition helps.** Multiply solutions by exp(−iφ), which equals 1 on the boundary (our own). This turns solutions for A into solutions for A + ∇φ with the same boundary data (our own). So A itself cannot be recovered, and the gauge class, which dA describes, is the most one can get (our own). For line bundles the quoted result says exactly this: equal data give a gauge transformation equal to 1 on the boundary.

**Paper or page:** [A Uniqueness Result for the Calderon Problem for U(N)-connections coupled to spinors](https://arxiv.org/abs/2204.04854). It says: “If rank E = 1, then A and B are globally gauge equivalent via a gauge transformation G satisfying G\|<sub>∂M</sub> = 1.”

**Sources:**

- [Gen Nakamura, Ziqi Sun and Gunther Uhlmann, Global identifiability for an inverse problem for the Schrödinger equation in a magnetic field, Mathematische Annalen 303 (1995), 377–388](https://doi.org/10.1007/bf01460996)

### The Runge density property solves the fractional Calderón problem in every dimension

**Remember:** For 0 &lt; s &lt; 1, q has the Runge property from exterior open W when ((−Δ)ˢ + q)u = 0 solutions in Ω with exterior values in W are dense in L²(Ω).

*True by definition.* MSC 35R30 (Inverse problems for PDEs), 35R11, 35A02. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let 0 &lt; s &lt; 1, and let W be an open set outside Ω. A bounded potential q has the Runge property from W when solutions of ((−Δ)ˢ + q)u = 0 in Ω with exterior values in W are dense in L²(Ω). Local equations such as (−Δ + q)u = 0 never have it, because their solutions form a closed proper subspace of L²(Ω) (our own).

**Problem.** Let q₁ and q₂ be bounded potentials with well-posed exterior problems, and let W₁ and W₂ be open sets outside the closure of Ω. If (−Δ)ˢu on W₂ agrees for the two potentials, for all smooth exterior data in W₁, then q₁ = q₂ in Ω, in every dimension.

**How the definition helps.** Equal data and the Alessandrini identity give ∫ over Ω of (q₁ − q₂)u₁u₂ = 0 (our own). Runge density lets u₁ and u₂ approach any two L² functions, so q₁ = q₂ (our own). The work goes into the Runge property, which follows by duality from the unique continuation of (−Δ)ˢ (our own). The local problem lacks this density and needs complex geometrical optics solutions (our own).

**Paper or page:** [Uniqueness for the fractional Calderón problem with quasilocal perturbations](https://arxiv.org/abs/2110.11063), [Uniqueness for the fractional Calderón problem with quasilocal perturbations](https://arxiv.org/abs/2110.11063), [Uniqueness in an inverse problem of fractional elasticity](https://arxiv.org/abs/2209.15316). It says: “Then the set ℛ:= {P\_Ψ f−f : f∈C<sup>∞</sup><sub>c</sub>(W)} is dense in H̃ˢ(Ω).”

**Sources:**

- [Tuhin Ghosh, Mikko Salo and Gunther Uhlmann, The Calderón problem for the fractional Schrödinger equation, Analysis &amp; PDE 13 (2020), 455–475](https://doi.org/10.2140/apde.2020.13.455)

### Treating the Dirichlet-to-Neumann map as a pseudodifferential operator gives boundary determination

**Remember:** A pseudodifferential operator uses a symbol in decreasing powers of frequency, and the Dirichlet-to-Neumann map sends boundary u to γ∂u/∂ν at order 1.

*Makes the theorem clean to state or prove.* MSC 35R30 (Inverse problems for PDEs), 35S05. arXiv math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudodifferential operator acts through a symbol, a function of position and frequency with an expansion in decreasing powers of the frequency. The Dirichlet-to-Neumann map of div(γ∇u) = 0 sends the boundary value of u to the boundary current γ∂u/∂ν. It is such an operator of order 1 on the boundary.

**Problem.** For a smooth positive conductivity γ on a smooth bounded domain, the Dirichlet-to-Neumann map determines γ and all its normal derivatives at every boundary point.

**How the definition helps.** Each term of the symbol expansion is a local expression in the boundary values of γ and its derivatives (our own). The principal symbol is γ\|ξ\|, and the term of order 1 − k contains the k-th normal derivative of γ times a nonzero factor (our own). So the symbol gives the derivatives one order at a time (our own). The work goes into factoring the operator near the boundary, which produces the symbol (our own).

**Paper or page:** [A Uniqueness Result for the Calderon Problem for U(N)-connections coupled to spinors](https://arxiv.org/abs/2204.04854). It says: “is an elliptic pseudodifferential operator of order 1. Moreover, in any local trivialization where Aₙ = 0, the total symbol of Λ<sub>g,A,Z,m</sub> determines the Taylor series of g, A, and Z at the boundary.”

**Sources:**

- [Robert Kohn and Michael Vogelius, Determining conductivity by boundary measurements, Communications on Pure and Applied Mathematics 37 (1984), 289–298](https://doi.org/10.1002/cpa.3160370302)
- [John M. Lee and Gunther Uhlmann, Determining anisotropic real-analytic conductivities by boundary measurements, Communications on Pure and Applied Mathematics 42 (1989), 1097–1112](https://doi.org/10.1002/cpa.3160420804)

### Weak Dirichlet-to-Neumann maps give the fractional Alessandrini identity directly

**Remember:** The weak Dirichlet-to-Neumann map pairs exterior data f, g via ⟨Λ(q)f, g⟩ = ⟨(−Δ)ˢᐟ²u, (−Δ)ˢᐟ²g⟩ + ∫\_Ω qug for u solving ((−Δ)ˢ + q)u = 0 in Ω with u = f outside.

*True by definition. Confidence: medium.* MSC 35R30 (Inverse problems for PDEs), 35R11. arXiv math.AP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For 0 &lt; s &lt; 1, let u solve ((−Δ)ˢ + q)u = 0 in a bounded open set Ω, with u = f outside Ω. The weak Dirichlet-to-Neumann map is ⟨Λ(q)f, g⟩ = B(u, g). Here B(u, g) is the fractional Sobolev product of u and g, the pairing of (−Δ)ˢᐟ²u and (−Δ)ˢᐟ²g, plus ∫ over Ω of qug.

**Problem.** Let q₁ and q₂ be bounded potentials with well-posed exterior problems, and let uⱼ be the qⱼ-solution with exterior values f for j = 1 and g for j = 2. Then ⟨(Λ(q₁) − Λ(q₂))f, g⟩ = ∫ over Ω of (q₁ − q₂)u₁u₂.

**How the definition helps.** The weak definition can test each map against any function with the right exterior values, so both maps can use the same pair u₁, u₂ (our own). Since B₁(u₁, φ) = 0 for φ supported in Ω, ⟨Λ(q₁)f, g⟩ = B₁(u₁, u₂) (our own). By symmetry ⟨Λ(q₂)f, g⟩ = B₂(u₁, u₂), and the fractional parts cancel in the difference (our own). The pointwise definition, Λ(q)f = (−Δ)ˢu outside Ω, would first need a nonlocal integration by parts (our own).

**Paper or page:** [Uniqueness for the fractional Calderón problem with quasilocal perturbations](https://arxiv.org/abs/2110.11063), [Uniqueness for the fractional Calderón problem with quasilocal perturbations](https://arxiv.org/abs/2110.11063). It says: “Then for all f,g∈Hˢ(ℝⁿ) it holds ⟨(Λ<sub>Ψ₁</sub> − Λ<sub>Ψ₂</sub>)\[f\],\[g\]⟩ = ⟨(Ψ₁ − Ψ₂)P<sub>Ψ₁</sub>f, P<sub>Ψ₂\*</sub>g⟩.”

**Sources:**

- [Tuhin Ghosh, Mikko Salo and Gunther Uhlmann, The Calderón problem for the fractional Schrödinger equation, Analysis &amp; PDE 13 (2020), 455–475](https://doi.org/10.2140/apde.2020.13.455)

### Almgren's frequency normalizes thin obstacle blow-ups without knowing their growth rate

**Remember:** For the thin obstacle problem minimizing ∫\|∇u\|² with u ≥ 0 on xₙ = 0, Almgren's frequency at 0 is r ∫ over B(r) of \|∇u\|² divided by ∫ over ∂B(r) of u².

*Makes the theorem clean to state or prove.* MSC 35R35 (Free boundary problems for PDEs), 35J86. arXiv math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The thin obstacle problem minimizes ∫\|∇u\|² with the constraint u ≥ 0 only on the hyperplane xₙ = 0; take u even in xₙ. Its free boundary is the edge, inside the hyperplane, of the contact set where u = 0. At a free boundary point 0, Almgren's frequency N(r) is r ∫ over B(r) of \|∇u\|², divided by ∫ over ∂B(r) of u².

**Problem.** At every free boundary point of the thin obstacle problem, the limit N(0+) exists and is at least 3/2. A blow-up is a limit as r → 0 of u(rx) divided by its root mean square on the unit sphere, and every blow-up is homogeneous of degree N(0+).

**How the definition helps.** N is nondecreasing, it is constant exactly for homogeneous solutions, and its value is then the degree (our own). So N(0+) exists, and dividing by the root mean square instead of a fixed power of r gives blow-ups without knowing the growth rate in advance (our own). The normalized rescalings have frequency N(rs) at radius s, so every blow-up has constant frequency N(0+) and is homogeneous (our own). The bound 3/2 comes from a separate classification of homogeneous solutions by Athanasopoulos, Caffarelli and Salsa (our own).

**Paper or page:** [On the free boundary for thin obstacle problems with Sobolev variable coefficients](https://arxiv.org/abs/2407.16211v1). It says: “Moreover, if limsup<sub>r→0⁺</sub> I<sub>u</sub>(x₀,r) &lt; ∞ then the limsup is actually a limit and lim<sub>r→0⁺</sub> I<sub>u</sub>(x₀,r) = ϑ̲(x₀) = ϑ̄(x₀) ∈ \[3/2, ∞).”

**Sources:**

- [I. Athanasopoulos, L. A. Caffarelli and S. Salsa, The structure of the free boundary for lower dimensional obstacle problems, Amer. J. Math. 130 (2008) 485–498](https://doi.org/10.1353/ajm.2008.0016)

### Charging for positive volume gives the Bernoulli gradient condition

**Remember:** The Alt–Caffarelli energy of u ≥ 0 is J(u) = ∫(\|∇u\|² + Q χ{u &gt; 0}), whose free boundary is ∂{u &gt; 0}.

*True by definition.* MSC 35R35 (Free boundary problems for PDEs), 49Q10. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Alt–Caffarelli energy of a nonnegative function u is J(u) = ∫(\|∇u\|² + Q χ{u &gt; 0}). It is the Dirichlet energy plus Q times the volume where u &gt; 0. The free boundary of u is the boundary of the set where u &gt; 0.

**Problem.** For a positive continuous Q, a minimizer of J with fixed boundary values is harmonic where it is positive. On the smooth part of its free boundary, \|∇u\|² = Q.

**How the definition helps.** The volume term puts the free boundary into the minimization, so the condition is the first variation of J as the boundary moves (our own). At a smooth free boundary point the two rates must balance, and that balance is \|∇u\|² = Q (our own). The classical Bernoulli problem states this condition as data; here it comes out of the definition (our own). The work moved into Alt and Caffarelli's regularity theorem for the free boundary (our own).

**Paper or page:** [One-phase Free Boundary Problems on RCD Metric Measure Spaces](https://arxiv.org/abs/2112.06962v3). It says: “Then ∑ᵢ qᵢ²(x₀) = Q(x₀), ℋᴺ⁻¹-a.e. x₀ ∈ ∂{\|𝐮\| &gt; 0} ∩ Ω.”

**Sources:**

- [H. W. Alt and L. A. Caffarelli, Existence and regularity for a minimum problem with free boundary, J. Reine Angew. Math. 325 (1981) 105–144](https://doi.org/10.1515/crll.1981.325.105)

### Classifying blow-ups splits obstacle free boundaries into regular and singular points

**Remember:** A blow-up at x₀ is a limit of u(x₀ + rx)/r² as r → 0: regular if ½((x·e)⁺)², singular if ½x·Ax with symmetric nonnegative trace-1 A.

*Makes the theorem clean to state or prove.* MSC 35R35 (Free boundary problems for PDEs), 35J86, 35B44. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A blow-up at a free boundary point x₀ is a limit of the rescalings u(x₀ + rx)/r² as r → 0. The point is regular when a blow-up is a half-space solution ½((x·e)⁺)² for a unit vector e. It is singular when a blow-up is a polynomial ½x·Ax, with A symmetric, nonnegative and of trace 1.

**Problem.** Every free boundary point of the normalized obstacle problem Δu = χ{u &gt; 0}, u ≥ 0, is regular or singular. Near regular points the free boundary is analytic, and singular points lie locally on finitely many C¹ manifolds of dimension below n.

**How the definition helps.** Every blow-up is a convex solution on all of ℝⁿ, and Caffarelli's classification says that it is a half-space solution or such a polynomial (our own). So each point is regular or singular, and the Weiss and Monneau monotonicity formulas show that the type does not depend on the sequence of radii (our own). Sorting points by the shape of their blow-up states the regularity theorem without cases about the local shape of the contact set (our own).

**Paper or page:** [Quantitative homogenization for the obstacle problem and its free boundary](https://arxiv.org/abs/2112.10879v1). It says: “and x₀ is a called a regular free boundary point. In a neighborhood of each regular free boundary point Γ(u) is an analytic surface.”

**Sources:**

- [L. A. Caffarelli, The regularity of free boundaries in higher dimensions, Acta Math. 139 (1977) 155–184](https://doi.org/10.1007/BF02392236)
- [L. A. Caffarelli, The obstacle problem revisited, J. Fourier Anal. Appl. 4 (1998) 383–402](https://doi.org/10.1007/BF02498216)

### Frequency as a logarithmic derivative turns the bound 3/2 into optimal growth

**Remember:** In the thin obstacle problem minimizing ∫\|∇u\|² with u ≥ 0 on xₙ = 0, Almgren's frequency is N(r) = r ∫ over B(r) of \|∇u\|² divided by ∫ over ∂B(r) of u².

*True by definition. Confidence: medium.* MSC 35R35 (Free boundary problems for PDEs), 35B65. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The thin obstacle problem minimizes ∫\|∇u\|² subject to u ≥ 0 on the hyperplane xₙ = 0. For a solution u and balls B(r) centred at a free boundary point, let H(r) be ∫ over ∂B(r) of u². Almgren's frequency N(r) is r ∫ over B(r) of \|∇u\|², divided by H(r).

**Problem.** Solutions of the thin obstacle problem have first derivatives that are Hölder continuous with exponent 1/2 up to the hyperplane. The exponent 1/2 cannot be improved.

**How the definition helps.** With N ≥ 3/2, integrating the identity makes H(r)/rⁿ⁺² nondecreasing, so the mean square of u on ∂B(r) is at most C r³ (our own). Rescaling this growth bound with interior estimates gives the exponent 1/2 (our own). The real part of (x₁ + i\|xₙ\|) to the power 3/2 is a solution with exactly this growth, so 1/2 is optimal (our own). The work went into the bound N ≥ 3/2; Athanasopoulos and Caffarelli first proved this regularity in 2004 by another route (our own).

**Paper or page:** [On the free boundary for thin obstacle problems with Sobolev variable coefficients](https://arxiv.org/abs/2407.16211v1). It says: “then u ∈ C<sup>1,1/2</sup><sub>loc</sub>(B₁⁺ ∪ B′₁), and the free boundary Γ(u) is (n−1)-rectifiable”

**Sources:**

- [I. Athanasopoulos, L. A. Caffarelli and S. Salsa, The structure of the free boundary for lower dimensional obstacle problems, Amer. J. Math. 130 (2008) 485–498](https://doi.org/10.1353/ajm.2008.0016)

### Integrating temperature in time puts Stefan fronts under obstacle problem regularity

**Remember:** Duvaut's transform integrates temperature in time, u(x, t) = ∫<sub>0</sub><sup>t</sup> θ(x, τ) dτ, with parabolic blow-ups u(x₀ + rx, t₀ + r²t)/r² classifying regular vs singular points.

*Makes the theorem clean to state or prove.* MSC 35R35 (Free boundary problems for PDEs), 80A22, 35K85. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In the one-phase Stefan problem with latent heat 1, Duvaut's transform of the temperature θ ≥ 0 is u(x, t) = ∫ from 0 to t of θ(x, τ) dτ. A blow-up of u at a free boundary point (x₀, t₀) is a limit of u(x₀ + rx, t₀ + r²t)/r² as r → 0. The point is regular if a blow-up is ½((x·e)⁺)² for a unit vector e, and singular if a blow-up is a quadratic polynomial.

**Problem.** Every free boundary point of the one-phase Stefan problem is regular or singular. Regular points form a relatively open part of the free boundary, and near them the free boundary is smooth.

**How the definition helps.** Where the material starts solid, u solves the parabolic obstacle problem (Δ − ∂/∂t)u = χ{u &gt; 0} with u ≥ 0 (our own). The liquid region at time t is {u(·, t) &gt; 0}, so the moving front is the free boundary of one function and obstacle problem methods apply (our own). Caffarelli used this transform to prove that Stefan fronts are smooth near regular points (our own). The work moved into parabolic versions of nondegeneracy and of the blow-up classification (our own).

**Paper or page:** [The singular set in the Stefan problem](https://arxiv.org/abs/2103.13379v1). It says: “Then, every free boundary point is either regular or singular. Moreover, the set of regular points is relatively open inside the free boundary, and it is a C∞ (n−1)-dimensional manifold inside B₁ × (−1,1).”

**Sources:**

- [L. A. Caffarelli, The regularity of free boundaries in higher dimensions, Acta Math. 139 (1977) 155–184](https://doi.org/10.1007/BF02392236)
- [A. Figalli, X. Ros-Oton and J. Serra, The singular set in the Stefan problem, J. Amer. Math. Soc. 37 (2024) 305–389](https://doi.org/10.1090/jams/1026)

### Monneau's monotone distance to a polynomial makes singular blow-ups unique

**Remember:** At singular 0, Monneau's quantity M(r) = r⁻ⁿ⁻³ ∫<sub>∂B(r)</sub> (u − p)² is the sphere distance from u(rx)/r² to symmetric nonnegative trace-1 p = ½x·Ax.

*True by definition.* MSC 35R35 (Free boundary problems for PDEs), 35B44. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let 0 be a singular free boundary point of the obstacle problem, where the rescalings u(rx)/r² have a polynomial limit along some radii r → 0. Let p be any polynomial ½x·Ax with A symmetric, nonnegative and of trace 1. Monneau's quantity M(r) is r⁻ⁿ⁻³ ∫ over ∂B(r) of (u − p)², the squared distance on the unit sphere between u(rx)/r² and p.

**Problem.** At a singular free boundary point the blow-up is unique. The rescalings u(rx)/r² converge to one polynomial as r → 0, not only along subsequences.

**How the definition helps.** Monotonicity gives M a limit as r → 0 for each p (our own). Let rescalings converge to p₀ along one sequence of radii (our own). Then M for p₀ tends to 0 along it, so its limit is 0 and all rescalings converge to p₀ (our own). The work moved into the monotonicity proof, which compares Weiss's energy of u with that of p (our own).

**Paper or page:** [Quantitative homogenization for the obstacle problem and its free boundary](https://arxiv.org/abs/2112.10879v1). It says: “Then the blow-up of ū at x₀, u₀, is unique, and there are two possibilities.”

**Sources:**

- [R. Monneau, On the number of singularities for the obstacle problem in two dimensions, J. Geom. Anal. 13 (2003) 359–389](https://doi.org/10.1007/BF02930701)

### The Alt–Caffarelli–Friedman functional is scaled to measure the product of two slopes

**Remember:** For continuous subharmonic u, v ≥ 0 with disjoint positivity sets vanishing at 0, the Alt–Caffarelli–Friedman functional is r⁻⁴ ∫<sub>B(r)</sub> \|∇u\|²/\|x\|ⁿ⁻² · ∫<sub>B(r)</sub> \|∇v\|²/\|x\|ⁿ⁻².

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35R35 (Free boundary problems for PDEs), 35B65. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take nonnegative continuous subharmonic functions u and v with disjoint positivity sets and u(0) = v(0) = 0. Their Alt–Caffarelli–Friedman functional J(r) is r⁻⁴ times the product of the integrals over B(r) of \|∇u\|²/\|x\|ⁿ⁻² and \|∇v\|²/\|x\|ⁿ⁻².

**Problem.** J is nondecreasing in r. So where two phases meet, the squared product of their slopes is at most a constant times J(1), which gives Lipschitz bounds for two-phase problems.

**How the definition helps.** The factor r⁻⁴ makes J constant for the pair a(x·ν)⁺ and b(x·ν)⁻, equal to n²ωₙ²a²b²/16 with ωₙ the unit ball's volume (our own). So J measures the squared product of the two slopes at every scale (our own). Monotonicity then bounds that product at small scales by J(1), which the energy of u and v controls (our own). The hard step is the monotonicity itself, which rests on an eigenvalue inequality for complementary domains on the sphere (our own).

**Paper or page:** [Rectifiability and uniqueness of blow-ups for points with positive Alt-Caffarelli-Friedman limit](https://arxiv.org/abs/2210.03552v1). It says: “Moreover, aˣbˣ = c∗Jₓ(0⁺), where c∗ &gt; 0 is an explicit dimensional constant.”

**Sources:**

- [H. W. Alt, L. A. Caffarelli and A. Friedman, Variational problems with two phases and their free boundaries, Trans. Amer. Math. Soc. 282 (1984) 431–461](https://doi.org/10.1090/S0002-9947-1984-0732100-6)

### The Caffarelli–Silvestre extension turns fractional obstacle problems into thin obstacle problems

**Remember:** The Caffarelli–Silvestre extension of u solves div(y¹⁻²ˢ∇U) = 0 on y &gt; 0 with U = u at y = 0, giving the fractional Laplacian as a constant times lim<sub>y→0</sub> −y¹⁻²ˢ∂U/∂y.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35R35 (Free boundary problems for PDEs), 35R11. arXiv math.AP. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let 0 &lt; s &lt; 1 and let u be a function on ℝⁿ. Its Caffarelli–Silvestre extension is the solution U of div(y¹⁻²ˢ∇U) = 0 on the upper half-space y &gt; 0 with U = u at y = 0. The fractional Laplacian of u is then a positive constant times the limit of −y¹⁻²ˢ∂U/∂y as y → 0.

**Problem.** Take the obstacle problem for the fractional Laplacian of order s, with an obstacle whose second derivatives are Lipschitz. The first derivatives of its solution are Hölder continuous with exponent s, and this exponent cannot be improved.

**How the definition helps.** The extension turns the fractional obstacle problem for u into a thin obstacle problem for U, with the constraint only on y = 0 (our own). This problem is local, so Almgren's frequency formula applies to U with the weight y¹⁻²ˢ (our own). The smallest frequency at free boundary points is 1 + s, which gives Hölder exponent s for the first derivatives (our own). The extension theorem, which writes the fractional Laplacian as a weighted Dirichlet-to-Neumann map, carries the work of the reduction (our own).

**Paper or page:** [Regularity theory for nonlocal obstacle problems with critical and subcritical scaling](https://arxiv.org/abs/2306.16008v1). It says: “Then u ∈ C¹⁺ˢ(ℝⁿ) and ‖∇u‖<sub>Cˢ(ℝⁿ)</sub> ≤ CC∘, with C depending only on n, s, λ, and Λ.”

**Sources:**

- [L. Caffarelli, S. Salsa and L. Silvestre, Regularity estimates for the solution and the free boundary of the obstacle problem for the fractional Laplacian, Invent. Math. 171 (2008) 425–461](https://doi.org/10.1007/s00222-007-0086-6)

### Weiss's boundary-adjusted energy forces obstacle blow-ups to be homogeneous of degree two

**Remember:** For the obstacle problem Δu = χ{u &gt; 0} with u ≥ 0, Weiss's energy is W(r) = r⁻ⁿ⁻² ∫<sub>B(r)</sub> (\|∇u\|² + 2u) − 2r⁻ⁿ⁻³ ∫<sub>∂B(r)</sub> u².

*True by definition. Confidence: medium.* MSC 35R35 (Free boundary problems for PDEs), 35B44. arXiv math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let u solve the normalized obstacle problem Δu = χ{u &gt; 0}, u ≥ 0, with 0 a free boundary point. A blow-up is a limit of the rescalings u(rx)/r² along radii r → 0. Weiss's energy W(r) is r⁻ⁿ⁻² ∫ over B(r) of (\|∇u\|² + 2u), minus 2r⁻ⁿ⁻³ ∫ over ∂B(r) of u².

**Problem.** Every blow-up of the normalized obstacle problem at a free boundary point is homogeneous of degree two.

**How the definition helps.** W is nondecreasing, and the quadratic growth of u bounds it below, so it has a limit W(0+) as r → 0 (our own). Take a blow-up v along radii rᵢ → 0 (our own). Scaling makes W(s) for v the limit of W(s·rᵢ) for u, so W is the constant W(0+) for v (our own). Then x·∇v = 2v, and Euler's identity says that v is homogeneous of degree two (our own).

**Paper or page:** [A free boundary approach to non-scattering obstacles with vanishing contrast](https://arxiv.org/abs/2506.22328v1). It says: “Any blowup limit v of u is homogeneous of degree m+2 and solves the equation Δv = Hχ<sub>v ≠ 0</sub> in B₁. One has W(s, v) = W(0+, u) for 0 &lt; s ≤ 1.”

**Sources:**

- [G. S. Weiss, A homogeneity improvement approach to the obstacle problem, Invent. Math. 138 (1999) 23–50](https://doi.org/10.1007/s002220050340)

### Weiss's energy makes one-phase blow-ups homogeneous of degree one

**Remember:** For a one-phase minimizer u ≥ 0 at 0 ∈ ∂{u &gt; 0}, Weiss's energy is W(r) = r⁻ⁿ ∫<sub>B(r)</sub> (\|∇u\|² + Q χ{u &gt; 0}) − r⁻ⁿ⁻¹ ∫<sub>∂B(r)</sub> u².

*True by definition.* MSC 35R35 (Free boundary problems for PDEs), 35B44. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let u ≥ 0 minimize the Alt–Caffarelli energy ∫(\|∇u\|² + Q χ{u &gt; 0}) with constant Q, with 0 on the free boundary ∂{u &gt; 0}. A blow-up is a limit of the rescalings u(rx)/r along radii r → 0. Weiss's energy W(r) is r⁻ⁿ ∫ over B(r) of (\|∇u\|² + Q χ{u &gt; 0}), minus r⁻ⁿ⁻¹ ∫ over ∂B(r) of u².

**Problem.** Every blow-up of a minimizer of the Alt–Caffarelli energy at a free boundary point is homogeneous of degree one. So it is a minimizing cone.

**How the definition helps.** W is nondecreasing, and the Lipschitz bound for minimizers bounds it below, so it has a limit as r → 0 (our own). Scaling then makes W constant along every blow-up (our own). Constant W forces x·∇v = v, which by Euler's identity is homogeneity of degree one (our own). This reduces free boundary regularity to the study of minimizing cones (our own).

**Paper or page:** [One-phase Free Boundary Problems on RCD Metric Measure Spaces](https://arxiv.org/abs/2112.06962v3). It says: “In particular, if 𝐮₀ is one of blow up limits of a minimizer 𝐮 at a point x₀ in an ncRCD(K,N)-space (X,d,μ). Then 𝐮₀ must be homogeneous of degree one.”

**Sources:**

- [G. S. Weiss, Partial regularity for a minimum problem with free boundary, J. Geom. Anal. 9 (1999) 317–326](https://doi.org/10.1007/BF02921941)

### A positive Poisson bracket of the conjugated symbol gives a Carleman estimate

**Remember:** Conjugating P gives Pφ = exp(φ/h) h²P exp(−φ/h) with symbol pφ, and the bracket condition asks {Re pφ, Im pφ} ≥ Cm² for order weight m ≥ 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35S05 (Pseudodifferential operators as generalizations of partial differential operators), 35B60, 81Q20. arXiv math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let P be a differential operator, φ a weight function and h = 1/τ. The conjugated operator is Pφ = exp(φ/h) h²P exp(−φ/h), with semiclassical symbol pφ. The bracket condition asks that the Poisson bracket {Re pφ, Im pφ} is at least Cm², where m ≥ 1 is the order function, a weight that bounds pφ.

**Problem.** Under this bracket condition there are C and τ₀ with τ³‖exp(τφ)u‖² ≤ C‖exp(τφ)Pu‖² for every τ ≥ τ₀ and every Schwartz function u.

**How the definition helps.** Conjugation turns the weighted estimate into a lower bound for Pφ = A + iB, with A and B symmetric (our own). Then ‖Pφu‖² = ‖Au‖² + ‖Bu‖² + (i\[A, B\]u, u), and i\[A, B\] has symbol h{Re pφ, Im pφ} to leading order (our own). So the Gårding inequality makes the last term at least ch‖u‖², and rescaling with h = 1/τ gives the estimate (our own).

**Paper or page:** [Lecture notes for pseudodifferential operators and microlocal analysis](https://arxiv.org/abs/2107.12839v1). It says: “then there exist positive constants C and τ₀ such that for ∀τ≥τ₀, ∀u∈𝒮(ℝⁿ), there holds τ³‖e<sup>τφ</sup>u‖²≤C‖e<sup>τφ</sup>Pu‖².”

**Sources:**

- [Lecture notes for pseudodifferential operators and microlocal analysis, arXiv:2107.12839v1](https://arxiv.org/abs/2107.12839v1)

### The transmission property lets truncated pseudodifferential operators keep smoothness at the boundary

**Remember:** An integer-order symbol has the transmission property if at boundary conormal ν, ∂\_ξ<sup>k</sup> a<sub>m−j</sub>(x, −ν) = (−1)<sup>m−j−k</sup> ∂\_ξ<sup>k</sup> a<sub>m−j</sub>(x, ν).

*Rules out counterexamples. Confidence: medium.* MSC 35S15 (Boundary value problems for PDEs with pseudodifferential operators), 58J32, 35S05. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A classical symbol of integer order m, with homogeneous terms aₘ₋ⱼ, has the transmission property when aₘ₋ⱼ(x, −ν) = (−1)ᵐ⁻ʲ aₘ₋ⱼ(x, ν) at the boundary. Here ν is the conormal direction, and each ξ-derivative of order k obeys the rule with sign (−1)ᵐ⁻ʲ⁻ᵏ. Differential operators always satisfy it, since their terms are homogeneous polynomials.

**Problem.** Boutet de Monvel: if P has the transmission property, its truncation maps functions smooth up to the boundary to functions smooth up to the boundary. The truncation extends by zero, applies P and restricts to the domain.

**How the definition helps.** The parity rule makes the symbol, seen in the normal frequency, extend like a rational function, so the truncation produces no boundary singularity (our own). The operator \|D\| on ℝ, with symbol \|ξ\| of order 1, fails the rule, since \|−ξ\| = \|ξ\| and not −\|ξ\| (our own). Indeed, \|D\| applied to a smooth cut-off of the half-line indicator equals 1/(πx) plus a smooth function, which blows up at 0 (our own).

**Paper or page:** [A scheme for solving hyperbolic problems with symbolic structure](https://arxiv.org/abs/2312.09342v1). It says: “possesses the two-sided transmission property if and only if a₍μ̄₋ₖ₎(x′,−ξ) = (−1)<sup>μ̄−k</sup> a₍μ̄₋ₖ₎(x′,ξ), k∈ℕ₀.”

**Sources:**

- [Boutet de Monvel, L. (1971). Boundary problems for pseudo-differential operators. Acta Mathematica 126, 11–51.](https://doi.org/10.1007/BF02392024)

### Paraproducts keep multiplication by a bounded function bounded on all Sobolev spaces

**Remember:** Bony's paraproduct is Tₐu = ∑ₖ Sₖ₋₃a · Δₖu, multiplying u's piece near frequency 2ᵏ by a's piece below frequency 2ᵏ⁻³.

*Rules out counterexamples.* MSC 35S50 (Paradifferential operators as generalizations of partial differential operators in context of PDEs), 46E35, 35S05. arXiv math.AP, math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Bony's paraproduct is Tₐu = ∑ₖ Sₖ₋₃a · Δₖu. Here Δₖu is the piece of u with frequencies near 2ᵏ, and Sₖ₋₃a is the part of a with frequencies below 2ᵏ⁻³.

**Problem.** For every real s, ‖Tₐu‖ in Hˢ is at most Cₛ ‖a‖ in L∞ times ‖u‖ in Hˢ. So Tₐ is bounded on every Sobolev space Hˢ when a is only bounded.

**How the definition helps.** Each term Sₖ₋₃a · Δₖu has frequencies near 2ᵏ, so the terms are almost orthogonal and each costs at most C‖a‖ in L∞ (our own). Ordinary multiplication fails: if a is the sign function on ℝ and u(0) ≠ 0, then au jumps and is not in H¹ (our own). The rough part of the product moves into Tᵤa and a remainder, which Bony's calculus treats separately (our own).

**Wikipedia:** [Paraproduct](https://en.wikipedia.org/wiki/Paraproduct). It says: “It should "reconstruct the product" in the sense that for any pair of functions (f, g) in its domain, fg = Λ(f, g) + Λ(g, f).”

**Paper or page:** [Paracomposition Operators and Paradifferential Reducibility](https://arxiv.org/abs/2410.17211v2). It says: “In particular, for a function a=a(x), the paraproduct operator is bounded in all Sobolev spaces under a very mild assumption: ‖Tₐ‖<sub>ℒ(Hˢ,Hˢ)</sub>≲ₛ\|a\|<sub>L∞</sub>.”

**Sources:**

- [Bony, J.-M. (1981). Calcul symbolique et propagation des singularités pour les équations aux dérivées partielles non linéaires. Annales scientifiques de l'École normale supérieure 14, 209–246.](https://doi.org/10.24033/asens.1404)
- [Paracomposition Operators and Paradifferential Reducibility, arXiv:2410.17211v2](https://arxiv.org/abs/2410.17211v2)

### Paraproducts of Cʳ functions compose up to an error smoother by r

**Remember:** A paradifferential operator Tₐ uses a symbol a(x, ξ) that is Cʳ in x with x-frequencies cut off below a fraction of \|ξ\|.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 35S50 (Paradifferential operators as generalizations of partial differential operators in context of PDEs), 35S05. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A paradifferential operator Tₐ has a symbol a(x, ξ) that is only Cʳ in x, with x-frequencies cut off below a fraction of \|ξ\|. When a depends only on x, Tₐ is Bony's paraproduct.

**Problem.** If a and v are in the Hölder space Cʳ with r &gt; 0, then TₐTᵥ − T₍ₐᵥ₎ maps Hˢ to Hˢ⁺ʳ for every s. For symbols of orders m and m′, the error after the composition formula cut at order r has order m + m′ − r.

**How the definition helps.** The cut-off makes each paradifferential operator act on each dyadic frequency piece like a pseudodifferential operator with a smooth symbol (our own). So the classical composition formula holds piece by piece, and its error is limited only by the r derivatives of the symbols (our own). Multiplication by rough a composes exactly but is unbounded on Hˢ for large s, while paraproducts stay bounded (our own).

**Paper or page:** [Paracomposition Operators and Paradifferential Reducibility](https://arxiv.org/abs/2410.17211v2). It says: “In particular, for functions a,b∈Cʳ, the remainder R<sub>CM</sub>(a,b):=TₐT<sub>b</sub>−T<sub>ab</sub>, where CM is the abbreviation for composition de paramultiplication, satisfies”

**Sources:**

- [Bony, J.-M. (1981). Calcul symbolique et propagation des singularités pour les équations aux dérivées partielles non linéaires. Annales scientifiques de l'École normale supérieure 14, 209–246.](https://doi.org/10.24033/asens.1404)
- [Paracomposition Operators and Paradifferential Reducibility, arXiv:2410.17211v2](https://arxiv.org/abs/2410.17211v2)
