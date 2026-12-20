### Ball averages rule out nonconstant interior maxima

**Remember:** Defining harmonic by ball averages makes the maximum set open and closed, so interior maxima force constancy.

*True by definition.* Rank \#679. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 35B50. arXiv math.AP. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Here a continuous real function is harmonic if, on every closed ball in its open domain, the volume average equals the value at the center.

**Problem.** If a harmonic function on a connected open set attains its global maximum at an interior point, it is constant.

**How the definition helps.** At a maximum point the ball average equals the maximum, so by continuity u is maximal on the whole ball (our own). So the maximum set is open, and it is closed by continuity, so connectedness makes it the whole domain (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “If U is connected, this means that f cannot have local maxima or minima, other than the exceptional case where f is constant.”

**Sources:** none listed.

### Newtonian potentials invert the Laplacian by convolving with the pole

**Remember:** Convolving a source f with the fundamental pole Γ(x) solves Δu = f and reduces radial shells to point masses.

*True by definition.* Rank \#1051. MSC 31B10 (Integral representations, integral operators, integral equations methods in higher dimensions), 31B05, 35J05. arXiv math.AP, math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Newtonian potential of a compactly supported integrable function f (or Radon measure μ) on ℝᵈ is its convolution Γ ∗ f with the fundamental solution Γ of the Laplacian: (2π)⁻¹ log\|x\| for d = 2, and (d(2−d)ω<sub>d</sub>)⁻¹ \|x\|²⁻ᵈ for d ≥ 3.

**Problem.** For compactly supported smooth (or Hölder) f, the Newtonian potential w = Γ ∗ f solves Poisson's equation Δw = f, and for a radially symmetric distribution its exterior potential equals that of the total mass concentrated at the center.

**How the definition helps.** By construction Γ satisfies ΔΓ = δ₀, so convolving with f superposes point-source solutions linearly to give Δ(Γ ∗ f) = f (our own). Rotational invariance averages the harmonic kernel Γ over spheres centered at the origin, which by the mean value property collapses to total mass times Γ(x) outside the support (our own).

**Wikipedia:** [Newtonian potential](https://en.wikipedia.org/wiki/Newtonian_potential). It says: “The Newtonian potential of a compactly supported integrable function f is defined as the convolution u(x) = Γ ∗ f(x) = ∫<sub>ℝᵈ</sub> Γ(x − y) f(y) dy”

**Sources:**

- L. C. Evans, Partial Differential Equations, 2nd ed. (2010), Section 2.2
- D. Gilbarg and N. S. Trudinger, Elliptic Partial Differential Equations of Second Order (2001), Chapter 4

### Green's identities make the Dirichlet Laplacian symmetric and reconstruct u

**Remember:** Green's second identity turns ∫(ψΔφ − φΔψ) into a boundary flux integral, making the Dirichlet Laplacian symmetric.

*Makes the theorem clean to state or prove.* Rank \#1104. MSC 31B10 (Integral representations, integral operators, integral equations methods in higher dimensions), 31B20. arXiv math.AP. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Green's second identity applies the divergence theorem to ψ∇φ − φ∇ψ on a smooth bounded domain U, giving ∫<sub>U</sub> (ψΔφ − φΔψ) dV = ∮<sub>∂U</sub> (ψ ∂φ/∂n − φ ∂ψ/∂n) dS. Choosing φ to be the fundamental solution G gives Green's third identity.

**Problem.** The Laplacian is symmetric on smooth functions vanishing on ∂U, and every harmonic function on U is determined inside by its boundary values and normal derivative via Green's representation formula.

**How the definition helps.** When φ and ψ vanish on ∂U, the boundary integral disappears identically, yielding ∫ ψΔφ = ∫ φΔψ in one line (our own). Inserting the Dirichlet Green function G for φ kills both Δψ and the G\|<sub>∂U</sub> term, leaving ψ(η) = ∮<sub>∂U</sub> ψ ∂G/∂n dS (our own).

**Wikipedia:** [Green's identities](https://en.wikipedia.org/wiki/Green%27s_identities). It says: “In particular, this demonstrates that the Laplacian is a self-adjoint operator in the L² inner product for functions vanishing on the boundary so that the right-hand side of the above identity is zero.”

**Sources:**

- G. Green, An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism (1828)
- O. D. Kellogg, Foundations of Potential Theory (1929), Chapter VIII

### Sphere mean values survive locally uniform limits

**Remember:** Defining harmonic by sphere averages lets locally uniform limits pass straight through compact sphere integrals.

*True by definition.* Rank \#1582. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 31A05. arXiv math.AP, math.CV. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Here a continuous real function on an open set is harmonic if it equals its own sphere averages. That is, its value at each point is its average over every sphere centered there whose closed ball lies in the set.

**Problem.** If harmonic functions converge uniformly on every compact subset of an open set, the limit is harmonic.

**How the definition helps.** Each test uses one compact sphere, where the convergence is uniform, so the averages pass to the limit, and the limit is continuous. The work goes into the equivalence of definitions. In our own summary, averaging with radial smooth weights makes the function smooth, and Taylor expansion shows its Laplacian is zero.

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “The uniform limit of a convergent sequence of harmonic functions is still harmonic. This is true because every continuous function satisfying the mean value property is harmonic.”

**Sources:** none listed.

### Local real parts of holomorphic maps survive conformal pullback

**Remember:** Harmonic means locally Re f for holomorphic f, so precomposing with holomorphic φ gives Re(f∘φ) immediately.

*True by definition.* Rank \#2190. MSC 31A05 (Harmonic, subharmonic, superharmonic functions in two dimensions), 30C35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Here a real function on a plane open set is harmonic if, near each point, it is the real part of a holomorphic function. This agrees with the usual definition by a vanishing Laplacian.

**Problem.** Let u be harmonic on an open set V, and let φ map an open set U holomorphically into V. Then u∘φ is harmonic on U.

**How the definition helps.** Composition keeps the local real-part form (our own). Near φ(z) write u = Re f with f holomorphic, and then u∘φ = Re(f∘φ) near z (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “Conversely, any harmonic function u on an open subset Ω of ℝ² is locally the real part of a holomorphic function.”

**Sources:** none listed.

### The real-part Poisson kernel makes Poisson integrals harmonic

**Remember:** Writing the Poisson kernel as Re((ζ+z)/(ζ−z)) makes every disk Poisson integral the real part of a holomorphic map.

*True by definition.* Rank \#2543. MSC 31A10 (Integral representations, integral operators, integral equations methods in two dimensions), 30E20, 35C15. arXiv math.CV, math.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For z in the disc and ζ on the circle, the Poisson kernel is the real part of (ζ + z)/(ζ − z), which is holomorphic in z. It equals (1 − \|z\|²)/\|ζ − z\|².

**Problem.** Let f be real and integrable on the unit circle. Its Poisson integral, the circle average of the kernel times f, is harmonic inside the disc.

**How the definition helps.** For real f, the Poisson integral is the real part of the circle average of (ζ + z)/(ζ − z) times f (our own). That average is holomorphic, because the kernel's power series in z converges uniformly on smaller closed disks and integrates termwise (our own). Real parts of holomorphic functions are harmonic.

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “is harmonic in D and has a radial limit that agrees with f almost everywhere on the boundary T of the disc.”

**Sources:** none listed.

### Simply connected domains admit harmonic conjugates

**Remember:** A harmonic conjugate integrates (−∂u/∂y, ∂u/∂x), whose curl is Δu = 0, so simple connectedness grants it.

*Rules out counterexamples.* Rank \#6665. MSC 31A05 (Harmonic, subharmonic, superharmonic functions in two dimensions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A harmonic conjugate of a real harmonic function u on a planar domain is a real function v with u + iv holomorphic. Equivalently, v is a potential for the rotated gradient (−∂u/∂y, ∂u/∂x), a field whose curl is Δu = 0 (our own).

**Problem.** On a simply connected planar domain, each real harmonic function has a single-valued harmonic conjugate, unique up to a constant.

**How the definition helps.** On a simply connected domain a curl-free field has path-independent integrals, so it has a potential v, unique up to a constant (our own). On an annulus around zero this fails for log\|z\|: its rotated gradient integrates to 2π around a counterclockwise circle (our own).

**Wikipedia:** [Harmonic conjugate](https://en.wikipedia.org/wiki/Harmonic_conjugate). It says: “taking a harmonic function u on a simply connected region in ℝ² to its harmonic conjugate v”

**Sources:** none listed.

### Allowing the value −∞ makes log\|f\| subharmonic everywhere

**Remember:** Allowing the value −∞ makes log\|f\| upper semicontinuous at zeros, so log\|f\| and \|f\|ᵅ stay subharmonic.

*Makes the theorem clean to state or prove.* Rank \#7411. MSC 31A05 (Harmonic, subharmonic, superharmonic functions in two dimensions), 30H10. arXiv math.CV, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A subharmonic function φ on a domain takes values in ℝ ∪ {−∞} and is upper semicontinuous. Upper semicontinuous means that the upper limit of φ(w) as w tends to z is at most φ(z). For every closed ball in the domain and every continuous h on it that is harmonic inside, φ ≤ h on the boundary implies φ ≤ h inside.

**Problem.** For a holomorphic function f, the function log\|f\| is subharmonic. So \|f\|ᵅ is subharmonic for every α &gt; 0.

**How the definition helps.** The value −∞ makes log\|f\| upper semicontinuous at zeros and gives the local circle mean inequality there automatically (our own). Elsewhere log\|f\| is locally harmonic, so it satisfies the local mean test everywhere (our own). Applying the increasing convex function t ↦ exp(αt) preserves the inequality by Jensen’s inequality, with exp(−∞) = 0 (our own).

**Wikipedia:** [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “If f is a holomorphic function, then φ(z) = log\|f(z)\| is a subharmonic function if we define the value of φ(z) at the zeros of f to be −∞.”

**Sources:**

- [F. Riesz, Sur les fonctions subharmoniques et leur rapport à la théorie du potentiel, Acta Mathematica 48 (1926)](https://doi.org/10.1007/bf02565338)

### Odd reflection across a flat boundary extends vanishing harmonic functions

**Remember:** Reflecting u oddly across a segment where u = 0 keeps zero averages on boundary balls, making it harmonic.

*True by definition.* Rank \#11514. MSC 31A25 (Boundary value and inverse problems for harmonic functions in two dimensions), 31A05. arXiv math.CV, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a continuous function u on the closed upper half-plane (or upper half-ball) that is harmonic inside and vanishes on a flat boundary segment I, its odd reflection sets u(x, −y) = −u(x, y) across I.

**Problem.** The odd reflection of a harmonic function vanishing continuously on a flat boundary segment is harmonic across that segment (and for holomorphic F real on ℝ, F(z̄) = F(z)̄ extends F holomorphically).

**How the definition helps.** Odd symmetry guarantees that on any small ball centered on the flat boundary I, opposite upper and lower halves cancel, so the ball average is 0 = u(x,0) (our own). Combined with the mean value property in the upper and lower halves, the reflection is harmonic everywhere across I (our own).

**Wikipedia:** [Schwarz reflection principle](https://en.wikipedia.org/wiki/Schwarz_reflection_principle). It says: “if F(z) is a function that satisfies the above requirements, then its extension to the rest of the complex plane is given by the formula, F(z̄) = F(z)̄.”

**Sources:**

- S. Axler, P. Bourdon, and W. Ramey, Harmonic Function Theory, 2nd ed. (2001), Chapter 4

### Auxiliary barriers extend the maximum principle to unbounded domains

**Remember:** Subtracting ε times a faster-growing barrier kills growth at ∞, reducing unbounded domains to bounded ones.

*Rules out counterexamples.* Rank \#11594. MSC 31A05 (Harmonic, subharmonic, superharmonic functions in two dimensions), 31A20, 35B53. arXiv math.CV, math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Phragmén–Lindelöf method on an unbounded domain S, one pairs a subharmonic function u bounded by M on ∂S with a positive harmonic (or superharmonic) barrier ω growing faster than u at infinity, forming u − εω.

**Problem.** If a subharmonic function u ≤ M on the boundary of an unbounded sector grows slower than the sector's harmonic opening power (e.g. \|f(z)\| = o(exp(\|z\|<sup>π/α</sup>)) in an angle α), then u ≤ M throughout the sector.

**How the definition helps.** For any ε &gt; 0, the growth condition makes u − εω ≤ M on large arcs cutting off a bounded subregion, so the ordinary maximum principle gives u − εω ≤ M everywhere inside (our own). Fixing z and letting ε → 0 removes the barrier and leaves u(z) ≤ M (our own).

**Wikipedia:** [Phragmén–Lindelöf principle](https://en.wikipedia.org/wiki/Phragm%C3%A9n%E2%80%93Lindel%C3%B6f_principle). It says: “This allows us to apply the maximum modulus principle to first conclude that \|f h\_ε\| ≤ M on S̄<sub>bdd</sub> and then extend the conclusion to all z ∈ S. Finally, we let ε → 0”

**Sources:**

- E. Phragmén and E. Lindelöf, Sur une extension d'un principe classique de l'analyse, Acta Math. 31 (1908)
- T. Ransford, Potential Theory in the Complex Plane (1995), Section 2.3

### The Schwarz kernel reconstructs a holomorphic map from its boundary real part

**Remember:** Keeping the full kernel (ζ+z)/(ζ−z) before taking Re recovers both u and its harmonic conjugate on the disk.

*True by definition.* Rank \#13082. MSC 31A10 (Integral representations, integral operators, integral equations methods in two dimensions), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Schwarz integral of a real boundary function u on the unit circle is S\[u\](z) = (1/(2πi)) ∮<sub>\|ζ\|=1</sub> ((ζ+z)/(ζ−z)) u(ζ) dζ/ζ for \|z\| &lt; 1, using the holomorphic Schwarz kernel whose real part is the Poisson kernel.

**Problem.** Every function f holomorphic on the closed unit disk is recovered up to an imaginary constant by f(z) = S\[Re f\](z) + i Im f(0).

**How the definition helps.** Taking the real part of S\[Re f\](z) produces the Poisson integral of Re f, which equals Re f inside the disk (our own). Because two holomorphic functions on a connected domain with the same real part differ by an imaginary constant, evaluating at z = 0 fixes the constant to i Im f(0) (our own).

**Wikipedia:** [Schwarz integral formula](https://en.wikipedia.org/wiki/Schwarz_integral_formula). It says: “the Schwarz integral formula, named after Hermann Schwarz, allows one to recover a holomorphic function, up to an imaginary constant, from the boundary values of its real part.”

**Sources:**

- L. V. Ahlfors, Complex Analysis, 3rd ed. (1979), Chapter 4

### Nested ball averages yield Harnack's inequality directly

**Remember:** Comparing nonnegative averages on nested balls B(y,r) ⊂ B(x,3r) bounds u(y) ≤ 3ⁿu(x) and chains into Harnack.

*True by definition.* Rank \#3133. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 35J05. arXiv math.AP, math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Here a continuous real function is harmonic if, on every closed ball in its open domain, the volume average equals the value at the center.

**Problem.** Let V be a nonempty connected open set with compact closure inside a domain Ω. For every nonnegative harmonic u on Ω, Harnack’s inequality supᵥ u ≤ C infᵥ u holds with C depending only on V and Ω.

**How the definition helps.** For u ≥ 0 and \|x − y\| &lt; 2r, the r-ball about y lies in the 3r-ball about x, so u(y) ≤ 3ⁿu(x) (our own). Choose r &gt; 0 so that 3r-balls centered on the compact closure of V lie in Ω. A finite cover of V by r-balls with connected overlap graph chains these bounds into one constant C (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “Then for every non-negative harmonic function u, Harnack's inequality supᵥ u ≤ C infᵥ u holds for some constant C that depends only on V and Ω.”

**Sources:** none listed.

### Kelvin weighting makes sphere inversion preserve harmonicity

**Remember:** Weighting sphere inversion by \|x\|²⁻ⁿ gives Δu\*(x) = \|x\|⁻ⁿ⁻²(Δu)(x/\|x\|²), keeping harmonicity in ℝⁿ.

*Rules out counterexamples.* Rank \#7546. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions). arXiv math.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In dimension n ≥ 3, the Kelvin transform u\* of a function u composes u with sphere inversion x ↦ x/\|x\|² and multiplies by the weight \|x\|²⁻ⁿ. So u\*(x) = \|x\|²⁻ⁿ u(x/\|x\|²) for x ≠ 0.

**Problem.** The Kelvin transform of a harmonic function is harmonic in the inverted domain away from the origin.

**How the definition helps.** The weight makes Δu\*(x) = \|x\|⁻ⁿ⁻² (Δu)(x/\|x\|²), so Δu = 0 gives Δu\* = 0 away from the origin (our own). Without the weight it fails: inverting x₁ gives x₁/\|x\|², which is not harmonic when n ≥ 3 (our own). The identity itself is a chain-rule computation (our own).

**Wikipedia:** [Kelvin transform](https://en.wikipedia.org/wiki/Kelvin_transform). It says: “Then a function u is harmonic, subharmonic or superharmonic in D if and only if the Kelvin transform u\*”

**Sources:** none listed.

### Neumann flux balance fixes harmonic solutions up to an additive constant

**Remember:** Prescribing ∂u/∂n = g forces ∫<sub>∂Ω</sub> g = 0 by Green's identity and makes any two solutions differ by a constant.

*Rules out counterexamples.* Rank \#12314. MSC 31B20 (Boundary value and inverse problems for harmonic functions in higher dimensions), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Neumann problem for Laplace's equation on a smooth connected bounded domain Ω prescribes the outward normal derivative ∂u/∂n = g on ∂Ω rather than the boundary value of u itself.

**Problem.** A smooth solution to Δu = 0 in Ω with ∂u/∂n = g on ∂Ω exists only if the boundary flux satisfies ∫<sub>∂Ω</sub> g dS = 0, and any two solutions differ by a constant.

**How the definition helps.** Green's first identity with test function 1 gives ∮<sub>∂Ω</sub> ∂u/∂n dS = ∫\_Ω Δu dV = 0, immediately ruling out unbalanced flux data (our own). For the difference w = u₁ − u₂, Green's first identity gives ∫\_Ω \|∇w\|² = ∮<sub>∂Ω</sub> w ∂w/∂n = 0, forcing ∇w = 0 and hence w constant (our own).

**Wikipedia:** [Neumann boundary condition](https://en.wikipedia.org/wiki/Neumann_boundary_condition). It says: “When imposed on an ordinary or a partial differential equation, the condition specifies the values of the derivative applied at the boundary of the domain.”

**Sources:**

- G. B. Folland, Introduction to Partial Differential Equations, 2nd ed. (1995), Chapter 2

### Sub-pole growth makes isolated harmonic singularities removable

**Remember:** Growing slower than the pole \|x−a\|²⁻ⁿ lets ε\|x−a\|²⁻ⁿ dominate the error on annuli and vanish as ε → 0.

*Rules out counterexamples.* Rank \#13107. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In ℝⁿ with n ≥ 3, the harmonic pole at a point a is \|x − a\|²⁻ⁿ. A function has smaller growth than the pole at a if its ratio to the pole tends to zero as x tends to a.

**Problem.** Let n ≥ 3. A harmonic function on a punctured ball with smaller growth than the pole at the puncture extends to a harmonic function on the whole ball.

**How the definition helps.** Smaller growth excludes the pole itself and lets ε times the pole dominate f near the puncture, for every ε &gt; 0 (our own). Let h be the harmonic function on a smaller ball with the values of f on its sphere (our own). On annuli around the puncture the maximum principle gives \|f − h\| ≤ ε·\|x − a\|²⁻ⁿ, so letting ε → 0 gives f = h (our own).

**Wikipedia:** [Harmonic function](https://en.wikipedia.org/wiki/Harmonic_function). It says: “then f extends to a harmonic function on Ω”

**Sources:** none listed.

### Sphere averages let increasing convex functions preserve subharmonicity

**Remember:** Defining subharmonic by center ≤ sphere average lets Jensen's inequality pass increasing convex maps through.

*True by definition.* Rank \#13252. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions). arXiv math.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A continuous function on a domain is subharmonic if its value at each point is at most its average over every sphere centred there. Only spheres whose closed balls lie in the domain count.

**Problem.** Composing a continuous subharmonic function with a convex nondecreasing real function gives another subharmonic function.

**How the definition helps.** Apply the nondecreasing function to the inequality between the center value and the sphere average (our own). Jensen's inequality, from convexity, bounds the function of the average by the average of the function (our own). The work is in showing that this average test agrees with comparison against harmonic functions.

**Wikipedia:** [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “the values of the subharmonic function are no larger than the values of the harmonic function also inside the ball”

**Sources:** none listed.

### Neighbor-difference graph Laplacians make discrete harmonicity energy-minimizing

**Remember:** Defining (Δφ)(v) = ∑<sub>w∼v</sub>(φ(v) − φ(w)) equates discrete harmonicity with neighbor averaging and minimal energy.

*True by definition.* Rank \#3956. MSC 31C20 (Discrete potential theory), 05C50. arXiv math.CO, math.PR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a graph G = (V, E), the discrete Laplace operator acts on vertex functions φ : V → ℝ by (Δφ)(v) = ∑<sub>w∼v</sub> (φ(v) − φ(w)), with associated Dirichlet energy ℰ(φ) = ∑<sub>v∼w</sub> (φ(v) − φ(w))².

**Problem.** A vertex function on a finite connected graph with prescribed boundary values minimizes the discrete Dirichlet energy if and only if it is harmonic at every interior vertex, and it satisfies the discrete maximum principle.

**How the definition helps.** Setting ∂ℰ/∂φ(v) = 0 at an interior vertex v directly gives ∑<sub>w∼v</sub>(φ(v) − φ(w)) = 0, so φ(v) equals the average of its neighbors and can never strictly exceed all of them (our own). Uniqueness follows from positive semidefiniteness of ℰ(φ) with zero boundary data (our own).

**Wikipedia:** [Discrete Laplace operator](https://en.wikipedia.org/wiki/Discrete_Laplace_operator). It says: “the discrete Laplacian Δ acting on ϕ is defined by (Δϕ)(v)=∑w:d(w,v)=1\[ϕ(v)−ϕ(w)\] where d(w,v) is the graph distance between vertices w and v.”

**Sources:**

- P. G. Doyle, J. L. Snell, Random Walks and Electric Networks (1984)
- R. Lyons, Y. Peres, Probability on Trees and Networks (2016)

### The subharmonic Perron envelope decouples harmonic existence from boundary data

**Remember:** Taking u = sup{v subharmonic : v ≤ φ on ∂Ω} builds a harmonic candidate, isolating boundary continuity to barriers.

*Makes the theorem clean to state or prove.* Rank \#1808. MSC 31D05 (Axiomatic potential theory), 31B20, 31A25. arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For continuous boundary data φ on a bounded domain Ω, the Perron solution is the pointwise supremum u(x) = sup<sub>v ∈ S\_φ</sub> v(x) over the family S\_φ of all subharmonic functions whose boundary limsup lies below φ.

**Problem.** On every bounded domain—even irregular ones—the Perron function u is harmonic, and it attains φ(y) continuously at a boundary point y if and only if y admits a local superharmonic barrier.

**How the definition helps.** Because S\_φ is closed under finite maxima and harmonic replacement on interior balls, Harnack's principle makes the supremum u automatically harmonic without any boundary smoothness (our own). Boundary continuity at y then separates cleanly into squeezing u between φ(y) ± ε ± C w<sub>y</sub> using a single barrier w<sub>y</sub> (our own).

**Wikipedia:** [Perron method](https://en.wikipedia.org/wiki/Perron_method). It says: “The Perron solution is defined by taking the pointwise supremum over a family of functions Sφ, u(x)=supv∈Sφv(x) where Sφ is the set of all subharmonic functions such that v(x)≤φ(x) on the boundary of the domain. The Perron solution u(x) is always harmonic”

**Sources:**

- O. Perron, Eine neue Behandlung der ersten Randwertaufgabe für Δu = 0 (1923)
- D. Gilbarg, N. S. Trudinger, Elliptic Partial Differential Equations of Second Order (2001)

### Diameter-power outer measures extend volume and polar thresholds to fractals

**Remember:** Infimizing ∑(diam U<sub>i</sub>)<sup>s</sup> over δ-covers builds a metric outer measure H<sup>s</sup> whose jump pins down fractal dimension.

*Makes the theorem clean to state or prove.* Rank \#1890. MSC 31E05 (Potential theory on fractals and metric spaces), 28A78. arXiv math.CA, math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** On any metric space, the s-dimensional Hausdorff measure H<sup>s</sup>(E) is lim<sub>δ→0</sub> inf { ∑ (diam U<sub>i</sub>)<sup>s</sup> } over countable covers of E by sets of diameter at most δ; the Hausdorff dimension is the threshold where H<sup>s</sup> drops from ∞ to 0.

**Problem.** Hausdorff measure makes all Borel sets measurable in every metric space, generalizes Lebesgue volume and curve length, and gives the sharp dimensional criterion for polar and zero-capacity sets.

**How the definition helps.** Taking the limit as cover diameters shrink to zero forces H<sup>s</sup>(A ∪ B) = H<sup>s</sup>(A) + H<sup>s</sup>(B) for positively separated sets, making H<sup>s</sup> a metric outer measure so Carathéodory's criterion makes all Borel sets measurable automatically (our own). Computing H<sup>s</sup> on self-similar fractals requires lower bounds such as the mass-distribution principle.

**Wikipedia:** [Hausdorff measure](https://en.wikipedia.org/wiki/Hausdorff_measure). It says: “Hausdorff measure is a generalization of the traditional notions of area and volume to non-integer dimensions, specifically fractals and their Hausdorff dimensions. It is a type of outer measure ... that assigns a number in \[0,∞\] to each set in ℝn or, more generally, in any metric space.”

**Sources:**

- K. Falconer, Fractal Geometry: Mathematical Foundations and Applications (2014)
- P. Mattila, Geometry of Sets and Measures in Euclidean Spaces (1995)

### Nontangential Stolz wedges make Fatou's boundary-limit theorem hold a.e.

**Remember:** Restricting boundary approach to Stolz wedges Γ\_α(θ) blocks tangential oscillation so Fatou limits hold a.e.

*Rules out counterexamples.* Rank \#3371. MSC 31A20 (Boundary behavior (theorems of Fatou type, etc.) of harmonic functions in two dimensions), 31A10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A curve γ(t) in the unit disk converges nontangentially to e<sup>iθ</sup> if it stays inside a Stolz wedge Γ\_α(θ) of aperture 2α &lt; π anchored at e<sup>iθ</sup> whose axis points toward the origin.

**Problem.** Every bounded harmonic or Hardy-space function on the unit disk admits nontangential boundary limits at almost every point of the unit circle.

**How the definition helps.** Inside a fixed Stolz wedge, the Poisson kernel at z is controlled uniformly by the Hardy–Littlewood maximal function of the boundary measure at e<sup>iθ</sup>, whereas unrestricted tangential approach can oscillate arbitrarily (our own). The hard work is the weak-type (1, 1) bound for the maximal operator and Lebesgue differentiation on the circle.

**Wikipedia:** [Fatou's theorem](https://en.wikipedia.org/wiki/Fatou%27s_theorem). It says: “We say that γ converges non-tangentially to eiθ, or that it is a non-tangential limit, if there exists 0&lt;α&lt;π2 such that γ is contained in Γα(θ) and limt→1γ(t)=eiθ.”

**Sources:**

- J. B. Garnett, Bounded Analytic Functions (2006)
- P. Fatou, Séries trigonométriques et séries de Taylor (1906)

### Isothermal coordinates turn surface harmonicity into the flat planar Laplacian

**Remember:** Writing a surface metric as g = φ(dx² + dy²) turns Laplace–Beltrami into φ⁻¹Δ, matching planar harmonicity.

*True by definition.* Rank \#4220. MSC 31A35 (Connections of harmonic functions with differential equations in two dimensions), 31C12, 53A05. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Isothermal coordinates on a two-dimensional Riemannian manifold are local coordinates (x, y) in which the metric is conformal to the Euclidean metric, g = φ(x, y)(dx² + dy²) for a smooth positive factor φ.

**Problem.** On any two-dimensional Riemannian manifold, harmonic functions for the Laplace–Beltrami operator coincide locally with ordinary planar harmonic functions.

**How the definition helps.** In coordinates where g = φ(dx² + dy²), the factor √det(g) = φ cancels g<sup>ij</sup> = φ⁻¹δ<sup>ij</sup> inside the divergence formula, leaving Δ<sub>g</sub> u = φ⁻¹(∂<sub>xx</sub>u + ∂<sub>yy</sub>u) (our own). Thus Δ<sub>g</sub> u = 0 is literally the flat Laplace equation. The hard work is the Korn–Lichtenstein theorem proving that isothermal coordinates exist near every point of a smooth surface.

**Wikipedia:** [Isothermal coordinates](https://en.wikipedia.org/wiki/Isothermal_coordinates). It says: “Isothermal coordinates on a Riemannian manifold are local coordinates where the metric is conformal to the Euclidean metric. This means that in isothermal coordinates, the Riemannian metric locally has the form g=φ(dx12+⋯+dxn2), where φ is a positive smooth function.”

**Sources:**

- M. E. Taylor, Partial Differential Equations I (2011)
- L. V. Ahlfors, Lectures on Quasiconformal Mappings (1966)

### The Beltrami equation turns planar metric distortion into one complex PDE

**Remember:** Encoding metric distortion as ‖μ‖<sub>∞</sub> &lt; 1 reduces conformal uniformization to the single PDE ∂̄w = μ ∂w.

*Makes the theorem clean to state or prove.* Rank \#4846. MSC 31A35 (Connections of harmonic functions with differential equations in two dimensions), 30C62. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a measurable complex coefficient μ with ‖μ‖<sub>∞</sub> &lt; 1 on a planar open set U, the Beltrami equation is ∂w/∂z̄ = μ ∂w/∂z in Wirtinger derivatives for a locally L²-differentiable map w.

**Problem.** Any measurable uniformly elliptic conformal structure on the plane or a smooth surface admits local isothermal coordinates and a global quasiconformal homeomorphism solving the Beltrami equation.

**How the definition helps.** Rewriting conformality between a Riemannian metric and the flat plane in Wirtinger derivatives collapses a coupled real elliptic system into the single scalar equation ∂̄w = μ ∂w, with uniform ellipticity becoming ‖μ‖<sub>∞</sub> &lt; 1 (our own). The hard work is the measurable Riemann mapping theorem, which inverts ∂̄ − μ ∂ via the L<sup>p</sup> theory of the Beurling transform.

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “Classically this differential equation was used by Gauss to prove the existence locally of isothermal coordinates on a surface with analytic Riemannian metric.”

**Sources:**

- L. V. Ahlfors, Lectures on Quasiconformal Mappings (1966)
- K. Astala, T. Iwaniec, G. Martin, Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane (2009)

### Conformal maps push forward planar harmonic measure

**Remember:** Defining harmonic measure as the Riesz functional of harmonic extension makes conformal maps transport it directly.

*True by definition.* Rank \#4969. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Harmonic measure at an interior point x is the boundary measure that averages continuous boundary data to the value at x of their harmonic extension.

**Problem.** Take two bounded planar domains enclosed by simple closed curves, and a conformal bijection that extends to a homeomorphism of their closures. It carries harmonic measure at each interior point to harmonic measure at its image.

**How the definition helps.** A conformal map carries harmonic functions to harmonic functions, so it carries the harmonic extension of boundary data to the harmonic extension of the carried data (our own). Here the map extends continuously to the boundary, and the harmonic extension is unique (our own). So the two measures give the same averages of all continuous boundary functions, and they agree (our own).

**Wikipedia:** [Harmonic measure](https://en.wikipedia.org/wiki/Harmonic_measure). It says: “determines a probability measure ω(x, D) on ∂D by”

**Paper or page:** [Rational lemniscates and the matching problem](https://arxiv.org/abs/2507.03547v1). It says: “ω(B₁,w,Ω) = ω(B₂,f(w),Ω′) (w ∈ Ω).”

**Sources:** none listed.

### Brownian first-exit laws make nested harmonic measures compose

**Remember:** Defining harmonic measure as Brownian first-exit law makes nested-domain averaging follow from strong Markov.

*True by definition.* Rank \#5580. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions). arXiv math.PR, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Harmonic measure of a domain at an interior point x is the distribution of the point where Brownian motion started at x first leaves the domain.

**Problem.** Let U and V be bounded planar domains with the closure of U inside V, and let x be in U. Then the harmonic measure of V at x averages the harmonic measures of V at the first exit point y from U.

**How the definition helps.** A path from x must leave U before it leaves V, so condition on its first exit point y from U (our own). The strong Markov theorem lets Brownian motion restart afresh from y at that random time, which gives the average (our own). The work is in that theorem and in matching the exit law with the analytic measure (our own).

**Wikipedia:** [Harmonic measure](https://en.wikipedia.org/wiki/Harmonic_measure). It says: “Harmonic measure is the exit distribution of Brownian motion”

**Paper or page:** [Speeds of Convergence for Petals of Semigroups of Holomorphic Functions](https://arxiv.org/abs/2303.09961v1). It says: “ω(z,E,Ω₂) = ω(z,E,Ω₁) + ∫∂Ω₁∖∂Ω₂ ω(ζ,E,Ω₂) · ω(z,dζ,Ω₁).”

**Sources:** none listed.

### Extremal length distinguishes annuli with different radius ratios

**Remember:** Defining extremal length as sup L(ρ)²/∫ρ² dA makes it conformally invariant and equal to log(R/r)/(2π) on annuli.

*True by definition.* Rank \#6108. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions), 30C75. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The extremal length of a family Γ of curves in the plane is the supremum of squared ρ-length divided by ρ-area, over all weights ρ. A weight is a Borel function ρ ≥ 0 whose ρ-area A(ρ) = ∫ρ² dA is finite and positive. The ρ-length L(ρ) is the infimum of ∫\_γ ρ ds over the curves γ in Γ.

**Problem.** Let 0 &lt; r &lt; R &lt; ∞ and 0 &lt; r′ &lt; R′ &lt; ∞. If a holomorphic bijection with holomorphic inverse joins the annuli r &lt; \|z\| &lt; R and r′ &lt; \|z\| &lt; R′, then R/r = R′/r′.

**How the definition helps.** A holomorphic bijection f carries a weight ρ to the weight (ρ∘f)·\|f′\| with the same length and area, so it preserves extremal length (our own). The map carries the curves joining one annulus's boundary circles to those of the other, so the two families have equal extremal length (our own detail). For the annulus r &lt; \|z\| &lt; R this family has extremal length log(R/r)/(2π), so the ratios agree.

**Wikipedia:** [Extremal length](https://en.wikipedia.org/wiki/Extremal_length), [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “EL(Γ) = log(r₂/r₁)/(2π).”

**Paper or page:** [Invariance of Extremal Length under Conformal Mappings](https://proofwiki.org/wiki/Invariance_of_Extremal_Length_under_Conformal_Mappings). It says: “Then Γ and Γ′ have the same extremal length”

**Sources:**

- [L. Ahlfors and A. Beurling, Conformal invariants and function-theoretic null-sets, Acta Mathematica 83 (1950), 101–129](https://doi.org/10.1007/BF02392634)

### Boundary measures represent all positive harmonic functions on the disk

**Remember:** Extending Poisson integrals from L¹ functions to positive circle measures captures point-mass peaks via Herglotz.

*Makes the theorem clean to state or prove.* Rank \#8216. MSC 31A10 (Integral representations, integral operators, integral equations methods in two dimensions), 30E20, 42A70. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Poisson integral of a finite positive measure μ on the unit circle is the harmonic function ∫ (1 − \|z\|²)/\|ζ − z\|² dμ(ζ) on the disk.

**Problem.** Every positive harmonic function on the disk is the Poisson integral of a unique finite positive boundary measure. For holomorphic functions with positive real part, that measure determines the function up to an imaginary constant.

**How the definition helps.** Measures include point masses, whose Poisson integrals are positive harmonic functions with radial limit zero almost everywhere (our own). So integrable boundary functions would not suffice, and the Poisson representation theorem gives existence and uniqueness of the measure (our own). Holomorphic functions with the same real part on the disk differ by an imaginary constant (our own).

**Wikipedia:** [Positive harmonic function](https://en.wikipedia.org/wiki/Positive_harmonic_function). It says: “a positive harmonic function on the unit disc in the complex numbers is characterized as the Poisson integral of a finite positive measure on the circle.”

**Sources:** none listed.

### Disk derivatives make conformal radius scale by \|f′(a)\|

**Remember:** Conformal radius \|g′(0)\| for a disk map g(0) = a makes conformal maps scale it by \|f′(a)\| via the chain rule.

*True by definition.* Rank \#9938. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let g be a conformal bijection from the unit disk onto a simply connected planar domain other than the plane, with g(0) = a. The conformal radius of the domain at a is \|g′(0)\|.

**Problem.** A conformal bijection f from such a domain onto another multiplies the conformal radius by \|f′(a)\|, from the point a to the point f(a).

**How the definition helps.** Then f∘g is such a disk map for the image domain at f(a), and the chain rule gives \|(f∘g)′(0)\| = \|f′(a)\|\|g′(0)\| (our own). Two choices of g differ by a disk rotation, so the radius does not depend on the choice (our own).

**Paper or page:** [Two dimensional potential theory with a view towards vortex motion: Energy, capacity and Green functions](https://arxiv.org/abs/2405.19215v3). It says: “h₀(z) = h̃₀(w) + log \|f′(w)\|”

**Sources:**

- [Two dimensional potential theory with a view towards vortex motion: Energy, capacity and Green functions](https://arxiv.org/abs/2405.19215v3)

### Conformal maps preserve planar condenser capacity

**Remember:** In 2D Dirichlet energy inf ∫\|∇u\|² dA, \|f′\|² cancels the area Jacobian, making condenser capacity conformal.

*True by definition.* Rank \#12443. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A condenser is a bounded plane domain whose boundary consists of two disjoint smooth closed curves. Its capacity is the infimum of the Dirichlet energy ∫\|∇u\|² dA over test functions u. A test function is smooth inside, extends continuously to the closure, and equals 0 on one boundary curve and 1 on the other.

**Problem.** A conformal bijection between two condensers that extends to a homeomorphism of the closures preserves capacity.

**How the definition helps.** Composing a test function with the map multiplies \|∇u\|² by \|f′\|², which is also the area factor, so energies are equal (our own). The map and its inverse match the test functions, so the two infima agree (our own).

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “a variational characterization: C(Σ, S) is the infimum of the Dirichlet's energy functional”

**Sources:** none listed.

### Transfinite diameter makes logarithmic capacity monotone and scale-linear

**Remember:** Defining logarithmic capacity as the limit max geometric mean distance of n points makes scaling instant.

*True by definition. Confidence: medium.* Rank \#12621. MSC 31A15 (Potentials and capacity, harmonic measure, extremal length and related notions in two dimensions), 30C85. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For compact nonempty K in the plane, let dₙ(K) be the largest geometric mean of the pairwise distances of n points of K. The transfinite diameter of K is the limit of dₙ(K) as n grows.

**Problem.** If K is contained in L, the transfinite diameter of K is at most that of L. The transfinite diameter of aK + b is \|a\| times that of K.

**How the definition helps.** Both rules already hold for each dₙ, before the limit. Every choice of points in K is a choice in L, and z ↦ az + b multiplies every pairwise distance by \|a\| (our own deduction). Transfinite diameter equals logarithmic capacity, which is defined by least energy, so capacity obeys both rules. The work goes into Fekete's limit theorem and into that equality.

**Wikipedia:** [Conformal radius](https://en.wikipedia.org/wiki/Conformal_radius). It says: “In other words, dₙ(D) is the supremum of the geometric mean of pairwise distances of n points in D.”

**Sources:**

- [M. Fekete, Über die Verteilung der Wurzeln bei gewissen algebraischen Gleichungen mit ganzzahligen Koeffizienten, Mathematische Zeitschrift 17 (1923), 228–249](https://doi.org/10.1007/BF01504345)

### Upper semicontinuous regularization repairs subharmonic envelopes

**Remember:** Taking v⋆(z) = limsup<sub>w→z</sub> v(w) restores upper semicontinuity while keeping every continuous harmonic upper bound.

*True by definition.* Rank \#13210. MSC 31A05 (Harmonic, subharmonic, superharmonic functions in two dimensions). arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The upper regularization v⋆ of a function v replaces each value of v by its upper limit nearby. So v⋆(z) is the limit, as r shrinks to 0, of the supremum of v on the disk of radius r about z.

**Problem.** Let v be the supremum of a sequence of subharmonic functions on a planar domain, uniformly bounded above on each compact subset. Then the upper regularization v⋆ is subharmonic.

**How the definition helps.** Regularization makes v⋆ upper semicontinuous and keeps every continuous upper bound (our own). On a closed interior disk, a continuous harmonic h above v⋆ on the circle lies above each original function there, hence inside (our own). So v ≤ h inside, and continuity of h carries this bound to v⋆, giving the comparison test (our own).

**Paper or page:** [Viscosity solutions to complex Hessian equations](https://arxiv.org/abs/1209.5343). It says: “where v⋆ is the upper semicontinuous regularization of v.”

**Sources:** none listed.

### Goursat's formula reduces planar biharmonic functions to two analytic maps

**Remember:** Writing Δ²φ = 0 as Im(z̄ f(z) + g(z)) turns 2D biharmonic problems into pairs of analytic functions.

*True by definition.* Rank \#13391. MSC 31A30 (Biharmonic, polyharmonic functions and equations, Poisson's equation in two dimensions), 31B30. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A biharmonic function φ satisfies Δ²φ = Δ(Δφ) = 0. In two dimensions, the Goursat representation writes φ(z) = Im(z̄ f(z) + g(z)) (equivalently x v − y u + w for harmonic u, v, w) using two holomorphic functions f and g.

**Problem.** On every simply connected planar domain, every real biharmonic function has the form Im(z̄ f(z) + g(z)) for holomorphic f and g, and conversely every such expression is biharmonic.

**How the definition helps.** In Wirtinger coordinates Δ = 4 ∂<sub>z</sub> ∂<sub>z̄</sub>, so Δ²φ = 0 says ∂<sub>z</sub> ∂<sub>z̄</sub> φ is harmonic; integrating once in z̄ introduces a factor of z̄ times a holomorphic function f(z) plus a harmonic remainder Im g(z) (our own). Checking the converse takes two lines of ∂<sub>z</sub> ∂<sub>z̄</sub> differentiation (our own).

**Wikipedia:** [Biharmonic equation](https://en.wikipedia.org/wiki/Biharmonic_equation). It says: “The general form of a biharmonic function in 2 variables can also be written as Im(z̄ f(z) + g(z)) where f(z) and g(z) are analytic functions.”

**Sources:**

- É. Goursat, Sur l'équation ΔΔu = 0, Bull. Soc. Math. France 26 (1898)
- N. Aronszajn, T. M. Creese, and L. J. Lipkin, Polyharmonic Functions (1983)

### Wiener's capacity series criterion decides boundary regularity exactly

**Remember:** Testing whether rescaled capacities ∑ C<sub>j</sub> / λ<sup>j(n−2)</sup> of Ωᶜ in dyadic balls diverge characterizes regular points.

*Makes the theorem clean to state or prove.* Rank \#4319. MSC 31B25 (Boundary behavior of harmonic functions in higher dimensions), 31B20. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix 0 &lt; λ &lt; 1 and let C<sub>j</sub> be the Newtonian capacity of B(x₀, λʲ) ∩ Ωᶜ for a boundary point x₀ ∈ ∂Ω ⊂ ℝⁿ (n ≥ 3). The Wiener criterion asks whether the dyadic capacity series ∑<sub>j=0</sub><sup>∞</sup> C<sub>j</sub> / λ<sup>j(n−2)</sup> diverges.

**Problem.** A boundary point x₀ of a bounded domain Ω ⊂ ℝⁿ (n ≥ 3) is regular for the Dirichlet problem if and only if Wiener's capacity series diverges.

**How the definition helps.** Each shell B(x₀, λʲ) ∩ Ωᶜ contributes an equilibrium potential of size roughly C<sub>j</sub> / λ<sup>j(n−2)</sup> at x₀ (our own). When the series diverges, summing shell potentials builds a barrier forcing regularity; when it converges, the complement is too thin at x₀ to trap harmonic functions or Brownian paths (our own).

**Wikipedia:** [Perron method](https://en.wikipedia.org/wiki/Perron_method). It says: “Regular points on the boundary of a domain Ω are those points that satisfy the Wiener criterion: for any λ ∈ (0,1), let C<sub>j</sub> be the capacity of the set B<sub>λʲ</sub>(x₀) ∩ Ωᶜ; then x₀ is a regular point if and only if ∑<sub>j=0</sub><sup>∞</sup> C<sub>j</sub> / λ<sup>j(n−2)</sup> diverges.”

**Sources:**

- N. Wiener, The Dirichlet problem, J. Math. Phys. 3 (1924), 127–146
- D. H. Armitage and S. J. Gardiner, Classical Potential Theory (2001), Chapter 7

### Riesz decomposition splits subharmonic functions into harmonic plus potential

**Remember:** Subtracting the potential of the Riesz measure Δu isolates the least harmonic majorant of any subharmonic u.

*Makes the theorem clean to state or prove.* Rank \#5078. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 31A05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a subharmonic function u on a domain D ⊂ ℝⁿ with a harmonic majorant, its distributional Laplacian μ = c<sub>n</sub> Δu is a positive Borel measure called its Riesz measure, and its potential is ∫<sub>D</sub> \|x−y\|²⁻ⁿ dμ(y) (or −∫<sub>D</sub> log\|x−y\| dμ(y) for n = 2).

**Problem.** Every subharmonic function u on D that admits a harmonic majorant splits uniquely as u(x) = v(x) − U\_μ(x), where v is its least harmonic majorant and U\_μ is the potential of its Riesz measure μ.

**How the definition helps.** Because Δ(−U\_μ) = Δu in the sense of distributions, Weyl's lemma makes u + U\_μ harmonic on D (our own). Showing that the potential term has greatest harmonic minorant zero identifies v as the least harmonic majorant and makes the splitting unique (our own).

**Wikipedia:** [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “If a harmonic majorant exists, then there exists the least harmonic majorant, and u(x) = v(x) − ∫<sub>D</sub> dμ(y)/\|x−y\|<sup>n−2</sup>, n ≥ 3 while in dimension 2, u(x) = v(x) + ∫<sub>D</sub> log\|x−y\| dμ(y)”

**Sources:**

- F. Riesz, Sur les fonctions subharmoniques et leur rapport à la théorie du potentiel II, Acta Math. 54 (1930)
- T. Ransford, Potential Theory in the Complex Plane (1995), Theorem 3.7.9

### Finite Newtonian energy forbids point charges and makes singletons null

**Remember:** Defining capacity as 1/inf ∬\|x−y\|⁻¹ dλ dλ gives atoms infinite self-energy, forcing singletons to capacity 0.

*True by definition.* Rank \#5179. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions). arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The energy of a probability measure λ on a compact set in ℝ³ is the average of 1/\|x − y\| over two independent points drawn from λ. Newtonian capacity is 1 over the least energy of such measures, and 0 when every energy is infinite.

**Problem.** Every finite-energy probability measure gives each point zero mass. In particular, each singleton has zero Newtonian capacity.

**How the definition helps.** If λ gives a point mass m &gt; 0, the two points coincide with probability at least m², and the integrand is infinite there (our own). So finite energy forces zero mass at every point. A singleton carries only the unit point mass, so its least energy is infinite and its capacity is zero (our own).

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “C(K)=\\left\[\\inf\_\\lambda E(\\lambda)\\right\]<sup>-1</sup>”

**Sources:** none listed.

### Variational Newtonian capacity is strongly subadditive via max and min

**Remember:** Defining capacity as inf ∫\|∇u\|² over cutoffs u ≥ 1 near K lets max(u,v) and min(u,v) preserve total energy.

*True by definition.* Rank \#6208. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions). arXiv math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For compact K ⊂ ℝⁿ with n ≥ 3, Newtonian capacity in the variational normalization is the infimum of the energies ∫\|∇u\|² of test functions for K. A test function is a compactly supported Lipschitz function with u ≥ 1 near K.

**Problem.** The capacities of the union and intersection of two compact sets in dimension at least three sum to at most the sum of their capacities.

**How the definition helps.** If u tests one set and v tests the other, max(u,v) tests the union and min(u,v) tests the intersection (our own). Where u and v change order their gradients swap places, so the two energies keep the same total (our own). Taking infima gives the inequality.

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “The characterization of the capacity of a set as the minimum of an energy functional achieving particular boundary values”

**Sources:** none listed.

### Balayage sweeps interior charges to the boundary keeping exterior potentials

**Remember:** Sweeping μ onto ∂D while preserving its potential outside D̄ turns balayage of δ<sub>x</sub> into harmonic measure.

*True by definition.* Rank \#6323. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions), 31B20. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The balayage (sweeping) of a positive measure μ on a closed bounded domain D̄ onto ∂D is the measure ν supported on ∂D whose Newtonian potential agrees with that of μ outside D̄ (and nearly everywhere on ∂D).

**Problem.** For every interior point x ∈ D, the balayage ν<sub>x</sub> of the point mass δ<sub>x</sub> onto ∂D is harmonic measure at x, recovering every continuous harmonic function by f(x) = ∫<sub>∂D</sub> f(y) dν<sub>x</sub>(y).

**How the definition helps.** Outside D̄, the swept measure ν<sub>x</sub> creates the exact same potential as δ<sub>x</sub>, so their difference is the Green function G(x,·) vanishing on ∂D (our own). Integrating harmonic f against ν<sub>x</sub> then equals f(x) by Green's identity / potential duality, reducing the Dirichlet problem to charge sweeping (our own).

**Wikipedia:** [Balayage](https://en.wikipedia.org/wiki/Balayage). It says: “the balayage operator maps a measure μ on a closed domain D to a measure ν on the boundary ∂D, so that the Newtonian potentials of μ and ν coincide outside D̄. ... For x in D, the balayage of δ<sub>x</sub> yields the harmonic measure ν<sub>x</sub> corresponding to x.”

**Sources:**

- H. Poincaré, Sur les équations aux dérivées partielles de la physique mathématique, Amer. J. Math. 12 (1890)
- N. S. Landkof, Foundations of Modern Potential Theory (1972), Chapter IV

### Harmonic comparison preserves subharmonicity under maxima

**Remember:** Testing subharmonicity by harmonic majorants passes straight to pointwise maxima without derivatives.

*True by definition.* Rank \#8333. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 35B50. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function φ is subharmonic if it is upper semicontinuous and obeys harmonic comparison on each closed ball in the domain. That is, φ ≤ h on the boundary implies φ ≤ h inside, for every continuous h harmonic inside.

**Problem.** The pointwise maximum of two subharmonic functions is subharmonic.

**How the definition helps.** If the maximum is ≤ h on a ball's boundary, each function is, so each is ≤ h inside, and so is the maximum (our own proof). Upper semicontinuity also passes to the maximum (our own). For twice continuously differentiable φ, subharmonic is equivalent to Δφ ≥ 0, but that test cannot check a maximum, which can have a kink.

**Wikipedia:** [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “The pointwise maximum of two subharmonic functions is subharmonic.”

**Sources:** none listed.

### Barriers reduce boundary regularity to finding one exterior ball

**Remember:** A local positive superharmonic barrier vanishing at y certifies regularity, and 1/R − 1/\|x−c\| gives one.

*True by definition.* Rank \#8947. MSC 31B25 (Boundary behavior of harmonic functions in higher dimensions). arXiv math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A barrier at a boundary point y is a positive superharmonic function on the domain near y, one whose value at each center is at least its sphere averages. It tends to 0 at y and stays bounded away from 0 outside each neighborhood of y.

**Problem.** For a bounded domain in ℝ³, an exterior closed ball meeting the closure only at one point makes that point regular. This means harmonic extensions of continuous data tend to the given value there.

**How the definition helps.** For an exterior ball with center c and radius R, the function 1/R − 1/\|x − c\| is a barrier, so the barrier criterion gives regularity (our own). It is harmonic away from c, and on the closure it is zero only at the contact point (our own). Compactness of the closure keeps it bounded away from zero outside each neighborhood of contact (our own).

**Paper or page:** [The Wiener criterion for fully nonlinear elliptic equations](https://arxiv.org/abs/2301.00960v1). It says: “there exist an upper barrier and a lower barrier at x₀.”

**Sources:**

- [The Wiener criterion for fully nonlinear elliptic equations](https://arxiv.org/abs/2301.00960v1)

### Polar sets capture the exact negligible sets of potential theory

**Remember:** Defining a polar set as a subset of {u = −∞} for subharmonic u makes countable unions polar and measure zero.

*Makes the theorem clean to state or prove.* Rank \#9058. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions), 31A15. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A set Z ⊂ ℝⁿ (n ≥ 2) is polar if there exists a subharmonic function u on ℝⁿ, not identically −∞, such that Z ⊆ {x : u(x) = −∞}. A property holds nearly everywhere if it holds outside a Borel polar set.

**Problem.** Every singleton is polar, every countable union of polar sets is polar, every polar set has Lebesgue measure zero, and polar sets are removable for bounded harmonic functions.

**How the definition helps.** The fundamental pole −\|x−a\|²⁻ⁿ (or log\|x−a\|) immediately witnesses that singletons are polar (our own). Adding positively weighted subharmonic witnesses ∑ c<sub>k</sub> u<sub>k</sub> keeps the sum subharmonic and not identically −∞ while sending every point of ⋃ Z<sub>k</sub> to −∞, and local integrability of subharmonic functions forces Lebesgue measure zero (our own).

**Wikipedia:** [Polar set (potential theory)](https://en.wikipedia.org/wiki/Polar_set_%28potential_theory%29). It says: “A set Z in ℝⁿ (where n ≥ 2) is a polar set if there is a non-constant subharmonic function u on ℝⁿ such that Z ⊆ {x ∈ ℝⁿ : u(x) = −∞}.”

**Sources:**

- D. H. Armitage and S. J. Gardiner, Classical Potential Theory (2001), Chapter 5
- T. Ransford, Potential Theory in the Complex Plane (1995), Chapter 3

### Fourier multipliers make Riesz potential orders add

**Remember:** Defining α-Riesz potentials by Fourier multiplier \|ξ\|⁻ᵅ turns composition I\_α I\_β = I<sub>α+β</sub> into adding exponents.

*True by definition.* Rank \#9465. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions), 44A35. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Riesz potential of order α multiplies the Fourier transform by the weight \|ξ\|⁻ᵅ, with the Fourier convention exp(−ix · ξ).

**Problem.** Let f be smooth and decay rapidly with all its derivatives, and let α and β be positive orders with sum less than the dimension. Then applying the Riesz potentials of orders α and β in turn to f gives its Riesz potential of order α + β.

**How the definition helps.** The weights multiply as \|ξ\|⁻ᵅ · \|ξ\|⁻ᵝ = \|ξ\|⁻⁽ᵅ⁺ᵝ⁾, the weight of order α + β (our own). Since α + β is below the dimension, the product is locally integrable at zero, and rapid decay controls large frequencies (our own). Matching this with the spatial integral uses the Fourier transform of a power of distance (our own).

**Wikipedia:** [Riesz potential](https://en.wikipedia.org/wiki/Riesz_potential). It says: “Consideration of the Fourier transform reveals that the Riesz potential is a Fourier multiplier.”

**Sources:** none listed.

### Positivity alone pins punctured singularities to a multiple of the pole

**Remember:** Requiring u &gt; 0 on a punctured ball bans higher dipole singularities, leaving only c·Φ(x) plus a harmonic function.

*Rules out counterexamples.* Rank \#11956. MSC 31B05 (Harmonic, subharmonic, superharmonic functions in higher dimensions), 31A05. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A positive harmonic function on a punctured ball B(0,r) ∖ {0} is a harmonic function satisfying u(x) &gt; 0 for 0 &lt; \|x\| &lt; r, with no a priori growth rate assumed near 0.

**Problem.** Bôcher's theorem: every positive harmonic function on a punctured ball equals c·\|x\|²⁻ⁿ + h(x) (or −c log\|x\| + h(x) in 2D) for a constant c ≥ 0 and a harmonic function h on the whole ball.

**How the definition helps.** Nonnegativity forces all higher-order multipoles (which change sign on every sphere around 0) to vanish and makes u integrable near 0, so Δu is a positive measure supported at {0}, hence a multiple c δ₀ (our own). Subtracting c times the fundamental solution leaves a harmonic function extending smoothly across 0 (our own).

**Wikipedia:** [Bôcher's theorem](https://en.wikipedia.org/wiki/B%C3%B4cher%27s_theorem). It says: “Bôcher's theorem states that a positive harmonic function in a punctured domain (an open domain minus one point in the interior) is a linear combination of a harmonic function in the unpunctured domain with a scaled fundamental solution for the Laplacian in that domain.”

**Sources:**

- M. Bôcher, Singular points of functions which satisfy partial differential equations of the elliptic type, Bull. AMS 9 (1903)
- S. Axler, P. Bourdon, and W. Ramey, Harmonic Function Theory, 2nd ed. (2001), Theorem 3.9

### Self-adjoint inverse operators explain Green kernel symmetry

**Remember:** Viewing G(x,y) as the integral kernel of self-adjoint (−Δ)⁻¹ forces G(x,y) = G(y,x) off the diagonal.

*True by definition.* Rank \#12167. MSC 31B10 (Integral representations, integral operators, integral equations methods in higher dimensions). arXiv math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a bounded smooth domain, the Dirichlet Green kernel G(x,y) is the integral kernel of the inverse of −Δ with zero boundary values. So u(x) = ∫G(x,y)f(y) dy solves −Δu = f with u = 0 on the boundary.

**Problem.** On a bounded smooth Euclidean domain, the Dirichlet Green kernel satisfies G(x,y) = G(y,x) for distinct interior points.

**How the definition helps.** The inverse of −Δ with zero boundary values is self-adjoint, because ∫(−Δu)v = ∫u(−Δv) when u and v vanish on the boundary (our own). The real kernel of a self-adjoint integral operator satisfies G(x,y) = G(y,x) almost everywhere (our own). Continuity of G away from the diagonal gives equality at every distinct pair (our own). The work is to identify this kernel with the point-source Green function (our own).

**Paper or page:** [The Strong Maximum Principle and the Harnack inequality for a class of hypoelliptic divergence-form operators](https://arxiv.org/abs/1407.1669v1). It says: “kε(x,y) = kε(y,x) for every x,y ∈ Ω.”

**Sources:**

- [The Strong Maximum Principle and the Harnack inequality for a class of hypoelliptic divergence-form operators](https://arxiv.org/abs/1407.1669v1)

### Heat-kernel Laplace transforms make Green kernels strictly positive

**Remember:** Integrating the positive heat kernel ∫₀<sup>∞</sup> e⁻ᵗHₜ(x,y) dt makes the Green kernel of 1 − Δ positive at sight.

*True by definition.* Rank \#12222. MSC 31B10 (Integral representations, integral operators, integral equations methods in higher dimensions). arXiv math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Green kernel of 1 − Δ on ℝⁿ is the heat kernel summed over all times with weight e⁻ᵗ: G(x,y) = ∫₀<sup>∞</sup> e⁻ᵗ Hₜ(x,y) dt. The heat kernel Hₜ(x,y) is the positive Gaussian density of heat at x at time t from a unit source at y.

**Problem.** The Green kernel of the negative Laplacian plus 1 on Euclidean space is positive off the diagonal.

**How the definition helps.** The integrand is positive for every t &gt; 0, so the integral is positive (our own). The weight e⁻ᵗ gives convergence at large times, and Gaussian decay gives convergence near t = 0 off the diagonal (our own). The integral inverts 1 − Δ because (1 − Δ)⁻¹ is the Laplace transform at 1 of the heat semigroup (our own).

**Paper or page:** [Nonlocal nonlinear diffusion equations. Smoothing effects, Green functions, and functional inequalities](https://arxiv.org/abs/2205.06850v2). It says: “and the Green functions of $-\\mathfrak {L}$ and $I-\\mathfrak {L}$ are respectively given by\\\[  \\mathbb {G}\_{-\\mathfrak {L}}<sup>x<sub>0</sub></sup>(x)=\\int <sub>0</sub><sup>\\infty</sup> \\mathbb {H}\_{-\\mathfrak {L}}<sup>x<sub>0</sub></sup>(x,t)\\, \\mathrm{d}t  \\\]and\\\[  \\mathbb {G}\_{I-\\mathfrak {L}}<sup>x<sub>0</sub></sup>(x)=\\int <sub>0</sub><sup>\\infty</sup> \\textup{e}<sup>-t</sup>\\mathbb {H}\_{-\\mathfrak {L}}<sup>x<sub>0</sub></sup>(x,t)\\, \\mathrm{d}t,  \\\]”

**Sources:**

- [Matteo Bonforte and Jørgen Endal, Nonlocal nonlinear diffusion equations. Smoothing effects, Green functions, and functional inequalities (2022), Proposition 7.1](https://arxiv.org/abs/2205.06850v2)

### Zero relative capacity makes holes removable for Sobolev harmonic maps

**Remember:** Multiplying test functions by 1 − φ with ∫\|∇φ\|² → 0 deletes zero-capacity holes from the weak harmonic equation.

*True by definition. Confidence: medium.* Rank \#13295. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions), 35D30. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A compact set in a ball has zero relative capacity if cutoffs can hide it at arbitrarily small cost. A cutoff φ is smooth, equals 1 near the set and 0 near the sphere, and its cost is ∫\|∇φ\|².

**Problem.** Let u and its weak first derivatives be square-integrable on a ball, with u weakly harmonic outside a compact set of zero relative capacity. Then u is weakly harmonic on the whole ball, where weakly harmonic means ∫∇u·∇ψ = 0 for all smooth ψ compactly supported in the region.

**How the definition helps.** Multiplying a test function by 1 − φ gives a test function that avoids the set (our own). As ∫\|∇φ\|² → 0, the Poincaré inequality sends φ and ∇φ to zero in L², so the weak equation for the modified tests passes to the limit (our own).

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “The condenser capacity also has a variational characterization”

**Sources:** none listed.

### The heat kernel couples manifold spectra directly to diffusion and Green kernels

**Remember:** Expanding the heat kernel as ∑ e<sup>−λ<sub>n</sub> t</sup> φ<sub>n</sub>(x)φ<sub>n</sub>(y) ties Laplacian spectra to diffusion and Green kernels.

*Makes the theorem clean to state or prove.* Rank \#2801. MSC 31C12 (Potential theory on Riemannian manifolds and other spaces), 58J35, 32W30. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The heat kernel K(t, x, y) on a Riemannian manifold or domain Ω is the fundamental solution to (∂<sub>t</sub> − Δ<sub>x</sub>)K = 0 with initial Dirac mass δ<sub>x</sub>(y) as t → 0⁺, generating the heat semigroup e<sup>tΔ</sup>.

**Problem.** The trace ∫ K(t, x, x) dx equals ∑ e<sup>−λ<sub>n</sub> t</sup>, connecting the asymptotic spectrum of the Laplacian directly to volume, curvature, and Green potentials.

**How the definition helps.** Integrating K(t, x, y) against eigenfunctions diagonalizes the heat semigroup as ∑ e<sup>−λ<sub>n</sub> t</sup> φ<sub>n</sub>(x)φ<sub>n</sub>(y), while integrating over t ∈ (0, ∞) recovers the Green kernel directly (our own). The hard work is proving existence, smoothness, and short-time Gaussian asymptotics of K(t, x, y) on curved manifolds.

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “The heat kernel has the following expression: K(t,x,y)=∑n=0∞e−λntϕn(x)ϕn(y).”

**Sources:**

- A. Grigor'yan, Heat Kernel and Analysis on Manifolds (2009)
- E. B. Davies, Heat Kernels and Spectral Theory (1989)

### Plurisubharmonic exhaustion makes pseudoconvexity biholomorphic-invariant

**Remember:** Defining pseudoconvexity via a plurisubharmonic exhaustion function makes biholomorphic invariance immediate.

*True by definition.* Rank \#3506. MSC 31C10 (Pluriharmonic and plurisubharmonic functions), 32T15. arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A domain G ⊂ ℂⁿ is pseudoconvex if it admits a continuous plurisubharmonic exhaustion function φ on G, meaning every sublevel set {z ∈ G : φ(z) &lt; c} is relatively compact in G.

**Problem.** Pseudoconvexity is preserved under biholomorphic maps, exhausts every pseudoconvex domain by smooth strongly Levi-pseudoconvex subdomains, and characterizes domains of holomorphy.

**How the definition helps.** Pulling back a continuous plurisubharmonic exhaustion function by a biholomorphism immediately yields another one, with no boundary smoothness required (our own). The deep work is the Oka–Grauert–Hörmander solution of the Levi problem showing that pseudoconvex domains are precisely domains of holomorphy.

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “One says that G is pseudoconvex (or Hartogs pseudoconvex) if there exists a continuous plurisubharmonic function φ on G such that the set {z∈G∣φ(z)&lt;x} is a relatively compact subset of G for all real numbers x.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)
- S. G. Krantz, Function Theory of Several Complex Variables (2001)

### Clipping-contractive forms characterize sub-Markovian semigroups

**Remember:** Symmetric Dirichlet forms never raise energy when clipping to \[0,1\], matching sub-Markovian flows.

*Makes the theorem clean to state or prove.* Rank \#3611. MSC 31C25 (Dirichlet forms), 60J46, 47D07. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** On real L², a symmetric Dirichlet form is a densely defined, closed, nonnegative symmetric bilinear form ℰ with the clipping property. The property says that clipping the values of a domain element u to \[0,1\] gives a domain element v with energy ℰ(v,v) ≤ ℰ(u,u). Closed means that the domain is complete for the norm whose square is ℰ(u,u) + ‖u‖².

**Problem.** Take a densely defined, closed, nonnegative symmetric form on real L². It is a symmetric Dirichlet form exactly when the semigroup that it generates is sub-Markovian, meaning that each of its operators keeps values in \[0,1\].

**How the definition helps.** The Beurling–Deny criterion says that a closed form has the clipping property exactly when every operator of its semigroup keeps values in \[0,1\] (our own). Clipping combines the lower and upper bounds in one energy test (our own).

**Paper or page:** [Equivalence of Sobolev norms with respect to weighted Gaussian measures](https://arxiv.org/abs/2009.13875v3). It says: “(ℰ,D(ℰ)) is a Dirichlet form on L²(E,μ). (S(t))ₜ≥₀ is a sub-Markovian semigroup on L²(E,μ).”

**Sources:**

- [Davide Addona, Equivalence of Sobolev norms with respect to weighted Gaussian measures, arXiv:2009.13875v3 (2023)](https://arxiv.org/abs/2009.13875v3)
- [A. Beurling, J. Deny, Dirichlet Spaces, Proc. Natl. Acad. Sci. USA 45(2) (1959) 208–215](https://doi.org/10.1073/pnas.45.2.208)

### Convexity makes the nonlinear Monge–Ampère determinant elliptic

**Remember:** Restricting det(D²u) = f &gt; 0 to convex u makes its cofactor linearization positive definite and elliptic.

*Rules out counterexamples.* Rank \#4432. MSC 31C45 (Other generalizations (nonlinear potential theory, etc.)), 35J96. arXiv math.AP, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The real Monge–Ampère equation det(D²u) = f(x) ≥ 0 is restricted to convex functions u, where the Hessian matrix D²u is positive semidefinite and the Monge–Ampère measure extends to nonsmooth convex functions.

**Problem.** Restricting to convex solutions makes det(D²u) = f &gt; 0 elliptic, ensures uniqueness for the Dirichlet problem, and gives the Liouville-type Jörgens–Calabi–Pogorelov theorem on ℝⁿ.

**How the definition helps.** By Jacobi's formula, linearizing det(D²u) yields the cofactor matrix (det D²u)(D²u)⁻¹, which is positive definite precisely when u is strictly convex and f &gt; 0 (our own). Without convexity, det(D²u) = f can be hyperbolic or mixed-type with nonunique solutions. The hard work is Caffarelli's interior regularity and Aleksandrov's weak-solution theory.

**Wikipedia:** [Monge–Ampère equation](https://en.wikipedia.org/wiki/Monge%E2%80%93Amp%C3%A8re_equation). It says: “As follows from Jacobi's formula for the derivative of a determinant, this equation is elliptic if f is a positive function and solutions satisfy the constraint of being uniformly convex.”

**Sources:**

- A. Figalli, The Monge–Ampère Equation and Its Applications (2017)
- C. E. Gutiérrez, The Monge–Ampère Equation (2001)

### Harmonic maps unify geodesics and harmonic functions via Dirichlet energy

**Remember:** Defining harmonic maps as critical points of Dirichlet energy unifies geodesics and harmonic functions.

*True by definition.* Rank \#9569. MSC 31C05 (Harmonic, subharmonic, superharmonic functions on other spaces), 58E20. arXiv math.DG, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a smooth map f : (M, g) → (N, h) between Riemannian manifolds, its Dirichlet energy is E(f) = ½ ∫<sub>M</sub> \|df\|² dV<sub>g</sub>. The map f is harmonic if it is a critical point of E under compactly supported variations.

**Problem.** Harmonic maps from an interval into N are precisely constant-speed geodesics, harmonic maps from M into ℝ are precisely harmonic functions, and every holomorphic map between Kähler manifolds minimizes energy in its homotopy class.

**How the definition helps.** The first variation of E(f) equals −∫<sub>M</sub> ⟨τ(f), V⟩ dV<sub>g</sub>, where the tension field τ(f) reduces to the covariant acceleration on 1D domains and to Δ<sub>g</sub> f when N = ℝ (our own). Expressing harmonicity through the energy functional immediately reveals its conformal invariance on 2D domains as well (our own).

**Wikipedia:** [Harmonic map](https://en.wikipedia.org/wiki/Harmonic_map). It says: “This partial differential equation for a mapping also arises as the Euler–Lagrange equation of a functional called the Dirichlet energy. As such, the theory of harmonic maps contains both the theory of unit-speed geodesics in Riemannian geometry and the theory of harmonic functions.”

**Sources:**

- J. Eells and J. H. Sampson, Harmonic mappings of Riemannian manifolds, Amer. J. Math. 86 (1964)
- J. Jost, Riemannian Geometry and Geometric Analysis, 7th ed. (2017), Chapter 9

### Normalized Green ratios give compact Martin coordinates

**Remember:** Normalizing Green visits K(x,y) = G(x,y)/G(o,y) bounds K(x,·) uniformly, giving compact Martin limits.

*True by definition.* Rank \#10025. MSC 31C35 (Martin boundary theory). arXiv math.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an irreducible transient Markov chain, let G(x,y) be the expected number of visits to y from x, counting time zero. The Martin kernel K(x,y) = G(x,y)/G(o,y) compares visits from x with visits from a fixed base state o.

**Problem.** For a countable state space, every sequence of target states has a subsequence along which the Martin kernels converge at every starting state.

**How the definition helps.** For each x, one bound holds for the ratio at every target y (our own proof). If p &gt; 0 is the probability of reaching x from o, restarting at the first visit to x gives G(o,y) ≥ pG(x,y), so 0 ≤ K(x,y) ≤ 1/p. A diagonal argument over the countably many states gives the subsequence.

**Wikipedia:** [Poisson boundary](https://en.wikipedia.org/wiki/Poisson_boundary). It says: “The embedding y ↦ Kₒ(·, y) has a relatively compact image for the topology of pointwise convergence”

**Sources:** none listed.

### The Poisson boundary identifies bounded harmonic functions with tail events

**Remember:** Quotienting random-walk path space by tail equivalence puts bounded harmonic functions in bijection with L<sup>∞</sup>(Γ).

*Makes the theorem clean to state or prove.* Rank \#10134. MSC 31C35 (Martin boundary theory), 60G50. arXiv math.PR, math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a random walk (X<sub>n</sub>) on a discrete group G with step law μ, the Poisson boundary (Γ, ν) is the measure-theoretic quotient of the trajectory space G<sup>ℕ</sup> by shift-tail equivalence: (x<sub>t</sub>) ∼ (y<sub>t</sub>) if x<sub>t+n</sub> = y<sub>t+m</sub> for all t ≥ 0.

**Problem.** Every bounded μ-harmonic function h on G has a unique Poisson representation h(g) = ∫\_Γ φ(g·ω) dν(ω) with φ ∈ L<sup>∞</sup>(Γ, ν), so all bounded harmonic functions are constant (Liouville property) if and only if the Poisson boundary is trivial.

**How the definition helps.** For any bounded harmonic h, the sequence h(X<sub>n</sub>) is a bounded martingale, so it converges almost surely to a shift-invariant bounded tail function φ on Γ whose conditional expectation recovers h(g) (our own). Quotienting by tail equivalence collapses the invariant σ-algebra into a single boundary space (our own).

**Wikipedia:** [Poisson boundary](https://en.wikipedia.org/wiki/Poisson_boundary). It says: “There is also an equivalence relation ∼ on G<sup>ℕ</sup>, which identifies (x<sub>t</sub>) to (y<sub>t</sub>) if there exists n, m ∈ ℕ such that x<sub>t+n</sub> = y<sub>t+m</sub> for all t ≥ 0 (the two trajectories have the same 'tail'). The Poisson boundary of (G, μ) is then the measured space Γ obtained as the quotient”

**Sources:**

- H. Furstenberg, Random walks and discrete subgroups of Lie groups, Adv. Probab. 1 (1971)
- V. A. Kaimanovich and A. M. Vershik, Random walks on discrete groups: boundary and entropy, Ann. Probab. 11 (1983)

### Cartan's fine topology makes all subharmonic functions continuous

**Remember:** Taking the coarsest topology making all subharmonic functions continuous gives Baire and quasi-Lindelöf regularity.

*True by definition.* Rank \#10256. MSC 31C40 (Fine potential theory; fine properties of sets and functions), 31B05, 30G12. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Cartan's fine topology on ℝⁿ is the coarsest topology finer than the Euclidean topology in which every subharmonic (equivalently every superharmonic) function is continuous.

**Problem.** In dimension n ≥ 2, the fine topology is strictly finer than the Euclidean topology, is Hausdorff and locally connected, has the Baire property, and satisfies the quasi-Lindelöf property: every union of fine open sets equals a countable subunion up to a polar set.

**How the definition helps.** Defining the topology directly as the initial topology of subharmonic functions immediately makes all subharmonic functions continuous and isolates polar sets (our own). Although not locally compact or metrizable, Choquet's topological lemma yields the quasi-Lindelöf reduction modulo polar sets (our own).

**Wikipedia:** [Fine topology (potential theory)](https://en.wikipedia.org/wiki/Fine_topology_%28potential_theory%29). It says: “The fine topology on the Euclidean space ℝⁿ is defined to be the coarsest topology making all subharmonic functions (equivalently all superharmonic functions) continuous.”

**Sources:**

- H. Cartan, Théorie générale du balayage en potentiel newtonien, Ann. Univ. Grenoble 22 (1946)
- J. L. Doob, Classical Potential Theory and Its Probabilistic Counterpart (1984), Chapter I.11

### Weak p-harmonicity minimizes p-Dirichlet energy without second derivatives

**Remember:** Defining Δ<sub>p</sub> u = 0 weakly via ∫\|∇u\|<sup>p−2</sup>∇u·∇φ = 0 matches minimizing ∫\|∇u\|ᵖ and gives unique solutions in W<sup>1,p</sup>.

*Makes the theorem clean to state or prove.* Rank \#10344. MSC 31C45 (Other generalizations (nonlinear potential theory, etc.)), 35J92. arXiv math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For 1 &lt; p &lt; ∞, a function u ∈ W<sup>1,p</sup>(Ω) is weakly p-harmonic (solving Δ<sub>p</sub> u = div(\|∇u\|<sup>p−2</sup> ∇u) = 0) if ∫\_Ω \|∇u\|<sup>p−2</sup> ∇u · ∇φ dx = 0 for every smooth compactly supported test function φ.

**Problem.** On a bounded domain Ω with boundary datum g ∈ W<sup>1,p</sup>(Ω), there is a unique weakly p-harmonic function u with u − g ∈ W₀<sup>1,p</sup>(Ω), and it is the unique minimizer of the p-Dirichlet energy ∫\_Ω \|∇v\|ᵖ dx.

**How the definition helps.** Classical solutions need not be C² where ∇u = 0, so the weak integral form removes second derivatives and is precisely the Euler–Lagrange equation of the convex functional ∫\|∇v\|ᵖ (our own). Reflexivity and strict convexity of Lᵖ for 1 &lt; p &lt; ∞ then yield existence and uniqueness in one step (our own).

**Wikipedia:** [P-Laplacian](https://en.wikipedia.org/wiki/P-Laplacian). It says: “we say that a function u belonging to the Sobolev space W<sup>1,p</sup>(Ω) is a weak solution of Δ<sub>p</sub> u = 0 in Ω if for every test function φ ∈ C₀<sup>∞</sup>(Ω) we have ∫\_Ω \|∇u\|<sup>p−2</sup> ∇u · ∇φ dx = 0”

**Sources:**

- J. Heinonen, T. Kilpeläinen, and O. Martio, Nonlinear Potential Theory of Degenerate Elliptic Equations (1993)
- P. Lindqvist, Notes on the p-Laplace Equation, 2nd ed. (2017)

### Doob's h-transform makes harmonic weights telescope along paths

**Remember:** Reweighting transitions to P(x,y)h(y)/h(x) for harmonic h keeps rows summing to 1 and telescopes n-step products.

*True by definition.* Rank \#10784. MSC 31C20 (Discrete potential theory). arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A harmonic weight h for a Markov chain with transitions P is a finite positive function equal to its own one-step average: ∑ᵧ P(x,y)h(y) = h(x). The h-transform reweights each step by the ratio of weights: P(x,y)h(y)/h(x).

**Problem.** The h-transform gives the transition probabilities of a Markov chain. Its n-step transition probability from x to y is the original one times h(y)/h(x).

**How the definition helps.** Harmonicity makes each transformed row sum to one (our own). Along a path the intermediate weights cancel, leaving the original path probability times h(end)/h(start) (our own). Summing over the n-step paths between two states gives the transition formula (our own).

**Wikipedia:** [Doob's h-transform](https://en.wikipedia.org/wiki/Doob%27s_h-transform). It says: “the transition probabilities of the transformed process are explicitly given as functions of h”

**Sources:** none listed.

### Harmonic morphisms are characterized as horizontally conformal harmonic maps

**Remember:** Requiring harmonic pullbacks to stay harmonic characterizes horizontally conformal harmonic maps.

*True by definition.* Rank \#11107. MSC 31C05 (Harmonic, subharmonic, superharmonic functions on other spaces), 31C12, 58E20. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth map φ : (M, g) → (N, h) between Riemannian manifolds is a harmonic morphism if for every open set V ⊂ N and every harmonic function f on V, the composition f ∘ φ is harmonic on φ⁻¹(V).

**Problem.** A smooth map between Riemannian manifolds is a harmonic morphism if and only if it is both a harmonic map and horizontally weakly conformal (Fuglede–Ishihara theorem).

**How the definition helps.** By the chain rule, Δ<sub>M</sub>(f ∘ φ) splits into a first-order tension term ⟨df, τ(φ)⟩ and a second-order Hessian trace against dφ(g⁻¹); requiring it to vanish for all local harmonic f immediately forces τ(φ) = 0 and horizontal conformality (our own). The hard work is constructing local harmonic functions with prescribed 1-jets and trace-free 2-jets at a point.

**Wikipedia:** [Harmonic morphism](https://en.wikipedia.org/wiki/Harmonic_morphism). It says: “a harmonic morphism is a (smooth) map ϕ:(Mm,g)→(Nn,h) between Riemannian manifolds that pulls back real-valued harmonic functions on the codomain to harmonic functions on the domain. Harmonic morphisms form a special class of harmonic maps, namely those that are horizontally (weakly) conformal.”

**Sources:**

- P. Baird, J. C. Wood, Harmonic Morphisms Between Riemannian Manifolds (2003)
- B. Fuglede, Harmonic morphisms between Riemannian manifolds (1978)

### The carré du champ extracts gradient energy algebraically from any generator

**Remember:** Defining Γ(f,g) = ½(A(fg) − fAg − gAf) recovers \|∇f\|² algebraically and makes Γ(f,f) ≥ 0 follow from Jensen.

*True by definition.* Rank \#11208. MSC 31C25 (Dirichlet forms), 60J46. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Markov semigroup (P<sub>t</sub>) with generator A acting on an algebra 𝒜 of functions, the carré du champ operator is the symmetric bilinear form Γ(f, g) = ½(A(fg) − f A(g) − g A(f)).

**Problem.** The carré du champ is always nonnegative: Γ(f, f) ≥ 0 for every f ∈ 𝒜, and for A = Δ on ℝⁿ it recovers the squared gradient \|∇f\|².

**How the definition helps.** Differentiating the semigroup at t = 0 writes Γ(f, f) = lim<sub>t→0</sub> (P<sub>t</sub>(f²) − (P<sub>t</sub> f)²)/(2t) (our own). Because each P<sub>t</sub> is a Markov averaging operator, Jensen's inequality gives P<sub>t</sub>(f²) ≥ (P<sub>t</sub> f)², making Γ(f, f) ≥ 0 immediate without any coordinates (our own).

**Wikipedia:** [Carré du champ operator](https://en.wikipedia.org/wiki/Carr%C3%A9_du_champ_operator). It says: “The carré du champ operator of a Markovian semigroup {P<sub>t</sub>}<sub>t≥0</sub> is the operator Γ : 𝒜 × 𝒜 → ℝ defined (following P. A. Meyer) as Γ(f,g) = ½(A(fg) − f A(g) − g A(f))”

**Sources:**

- P.-A. Meyer, L'opérateur carré du champ, Séminaire de Probabilités X (1976)
- D. Bakry, I. Gentil, and M. Ledoux, Analysis and Geometry of Markov Diffusion Operators (2014), Chapter 1

### Pluripolar sets capture complex analytic zero loci as −∞ sets

**Remember:** Defining a pluripolar set inside {u = −∞} for psh u immediately makes every holomorphic zero locus pluripolar.

*True by definition.* Rank \#12794. MSC 31C15 (Potentials and capacities on other spaces), 32U15. arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A subset E of a domain G ⊂ ℂⁿ is pluripolar if there exists a plurisubharmonic function u : G → \[−∞, ∞), not identically −∞, such that E ⊆ {z ∈ G : u(z) = −∞}.

**Problem.** The zero set of any nonzero holomorphic function on a connected domain in ℂⁿ is pluripolar, and every pluripolar set has Lebesgue measure zero (in fact Hausdorff dimension at most 2n − 2).

**How the definition helps.** For nonzero holomorphic f, the function log\|f\| is plurisubharmonic and not identically −∞, and its −∞ set is precisely {f = 0} (our own). Because plurisubharmonic functions are locally integrable in ℝ²ⁿ (and subharmonic on almost every complex line), their −∞ sets automatically have Lebesgue measure zero (our own).

**Wikipedia:** [Pluripolar set](https://en.wikipedia.org/wiki/Pluripolar_set). It says: “Let G ⊂ ℂⁿ and let f : G → ℝ ∪ {−∞} be a plurisubharmonic function which is not identically −∞. The set 𝒫 := {z ∈ G \| f(z) = −∞} is called a complete pluripolar set. A pluripolar set is any subset of a complete pluripolar set.”

**Sources:**

- M. Klimek, Pluripotential Theory (1991), Chapter 4
- E. Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Math. 149 (1982)

### Cartan–Brelot thinness exposes Lebesgue spines as irregular boundary points

**Remember:** A set E is thin at ζ if some subharmonic v drops strictly along E toward ζ, explaining irregular 3D spines.

*Rules out counterexamples.* Rank \#12952. MSC 31C40 (Fine potential theory; fine properties of sets and functions), 31B25. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A set E ⊂ ℝⁿ is thin (effilé) at a point ζ if either ζ is not a Euclidean limit point of E or there exists a subharmonic function v near ζ with limsup<sub>z→ζ, z∈E</sub> v(z) &lt; v(ζ). Equivalently, ℝⁿ ∖ E is a fine neighborhood of ζ.

**Problem.** In ℝ³ (unlike ℝ²), a connected set such as Lebesgue's spine S = {x₁² + x₂² ≤ exp(−1/x₃²), x₃ &gt; 0} can have 0 as a Euclidean limit point yet be thin at 0, making 0 an irregular boundary point of B ∖ S.

**How the definition helps.** By Cartan–Brelot, thinness of Ωᶜ at ζ is equivalent to Wiener's capacity series converging, so ζ is irregular for the Dirichlet problem precisely when Ωᶜ is thin there (our own). On the exponentially sharp spine S, the Newtonian potential of a line charge along the x₃-axis stays finite at 0 while blowing up on S, witnessing thinness explicitly (our own).

**Wikipedia:** [Lebesgue spine](https://en.wikipedia.org/wiki/Lebesgue_spine), [Fine topology (potential theory)](https://en.wikipedia.org/wiki/Fine_topology_%28potential_theory%29). It says: “a set U is thin at a point ζ if there exists a subharmonic function v defined on a neighbourhood of ζ such that v(ζ) &gt; limsup<sub>z→ζ, z∈U</sub> v(z). Then, a set U is a fine neighbourhood of ζ if and only if the complement of U is thin at ζ.”

**Sources:**

- H. Lebesgue, Sur des cas d'impossibilité du problème de Dirichlet ordinaire, C. R. Soc. Math. France (1913)
- M. Brelot, Points irréguliers et transformations continues en théorie du potentiel, J. Math. Pures Appl. 19 (1940)

### Predictable compensators make the Doob–Meyer Riesz decomposition unique

**Remember:** Demanding the increasing compensator A<sub>t</sub> be predictable eliminates hidden martingale jumps so X = M + A is unique.

*Rules out counterexamples.* Rank \#2892. MSC 31D05 (Axiomatic potential theory), 60G44, 60J45. arXiv math.PR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous-time increasing process A is predictable if it is measurable with respect to the σ-algebra generated by left-continuous adapted processes, ensuring its jumps are anticipated strictly before they occur.

**Problem.** Every right-continuous submartingale of class (D) decomposes uniquely as X<sub>t</sub> = M<sub>t</sub> + A<sub>t</sub> with M a martingale and A a predictable increasing process starting at zero, giving the stochastic Riesz decomposition of potentials.

**How the definition helps.** Any two decompositions differ by a predictable finite-variation martingale, which must be constant because predictability forbids surprise jumps; thus uniqueness follows directly from predictability (our own). The hard work is Meyer's existence construction of A<sub>t</sub> by weak-L¹ compactness of discrete-time Doob compensators.

**Wikipedia:** [Doob–Meyer decomposition theorem](https://en.wikipedia.org/wiki/Doob%E2%80%93Meyer_decomposition_theorem). It says: “The Doob–Meyer decomposition theorem is a theorem in stochastic calculus stating the conditions under which a submartingale may be decomposed in a unique way as the sum of a martingale and an increasing predictable process.”

**Sources:**

- P.-A. Meyer, Probability and Potentials (1966)
- J. L. Doob, Classical Potential Theory and Its Probabilistic Counterpart (1984)

### Vector-lattice axioms give every Riesz space the Riesz decomposition property

**Remember:** Axiomatizing an ordered vector space closed under pairwise suprema yields the Riesz decomposition property.

*True by definition.* Rank \#6948. MSC 31D05 (Axiomatic potential theory), 46A40. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Riesz space (vector lattice) is a real partially ordered vector space whose order is translation-invariant, positively homogeneous, and a lattice—every pair x, y has a supremum x ∨ y and infimum x ∧ y.

**Problem.** Every Riesz space satisfies the Riesz decomposition property (0 ≤ z ≤ x + y implies z = z<sub>1</sub> + z<sub>2</sub> with 0 ≤ z<sub>1</sub> ≤ x, 0 ≤ z<sub>2</sub> ≤ y), powering abstract H-cones and axiomatic Riesz decompositions.

**How the definition helps.** Setting z<sub>1</sub> = z ∧ x and z<sub>2</sub> = z − z<sub>1</sub> uses only the lattice operations and translation invariance to prove 0 ≤ z<sub>2</sub> ≤ y in two lines (our own). In axiomatic potential theory, embedding superharmonic cones into Dedekind-complete Riesz spaces turns harmonic-plus-potential decompositions into band projections (our own).

**Wikipedia:** [Riesz space](https://en.wikipedia.org/wiki/Riesz_space). It says: “a Riesz space, lattice-ordered vector space or vector lattice is a partially ordered vector space where the order structure is a lattice. ... Every Riesz space has the Riesz decomposition property.”

**Sources:**

- W. A. J. Luxemburg, A. C. Zaanen, Riesz Spaces I (1971)
- N. Boboc, G. Bucur, A. Cornea, Order and Convexity in Potential Theory: H-Cones (1981)

### Bauer's maximum principle pushes convex maxima onto extreme points

**Remember:** Extreme points of a compact convex set force every upper semicontinuous convex function to peak on the boundary.

*True by definition.* Rank \#8446. MSC 31D05 (Axiomatic potential theory), 46A55. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An extreme point of a convex set K is a point that cannot be written as a strict convex combination of two distinct points of K; Bauer's maximum principle applies to upper semicontinuous convex functions on compact convex K.

**Problem.** Every continuous (or upper semicontinuous) convex function on a nonempty compact convex set in a locally convex space attains its maximum at an extreme point.

**How the definition helps.** The argmax face F = {x ∈ K : f(x) = max f} is a nonempty compact extreme subset of K whenever f is convex, and any extreme point of F is an extreme point of K (our own). The hard work is Zorn's lemma and Hahn–Banach separation (as in Krein–Milman) guaranteeing that F contains an extreme point.

**Wikipedia:** [Bauer maximum principle](https://en.wikipedia.org/wiki/Bauer_maximum_principle). It says: “Any function that is convex and continuous, and defined on a set that is convex and compact, attains its maximum at some extreme point of that set.”

**Sources:**

- H. Bauer, Minimalstellen von Funktionen und Extremalpunkte (1958)
- J. Bliedtner, W. Hansen, Potential Theory: An Analytic and Probabilistic Approach to Balayage (1986)

### Choquet's capacity axioms make every analytic set capacitable

**Remember:** Axiomatizing monotone set functions continuous up on sets and down on compacts makes Borel sets capacitable.

*Makes the theorem clean to state or prove.* Rank \#11282. MSC 31D05 (Axiomatic potential theory), 31B15, 28A12. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Choquet capacity on a Hausdorff space X is a monotone set function C : 𝒫(X) → \[−∞, ∞\] that is continuous from below on increasing sequences of arbitrary sets (C(⋃ A<sub>n</sub>) = sup C(A<sub>n</sub>)) and continuous from above on decreasing sequences of compact sets (C(⋂ K<sub>n</sub>) = inf C(K<sub>n</sub>)).

**Problem.** Choquet's capacitability theorem: for every Choquet capacity, every K-analytic (in particular every Borel) subset E ⊂ X is capacitable, meaning C(E) equals sup{C(K) : K ⊂ E compact}.

**How the definition helps.** Abstracting just monotonicity and the two continuity axioms decouples capacitability from subadditivity and from any specific PDE kernel (our own). A Souslin-scheme pruning argument on the analytic representation then extracts compact subsets K ⊂ E whose capacities approach C(E) (our own).

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “The notion of capacity of a set and of 'capacitable' set was introduced by Gustave Choquet in 1950”

**Sources:**

- G. Choquet, Theory of capacities, Ann. Inst. Fourier 5 (1953–1954), 131–295
- C. Dellacherie and P.-A. Meyer, Probabilities and Potential (1978), Chapter III

### Choquet's extreme-ray representation axiomatizes positive harmonic cones

**Remember:** Representing a convex cone's compact base by measures on its extreme points unifies Herglotz and Martin formulas.

*Makes the theorem clean to state or prove.* Rank \#11356. MSC 31D05 (Axiomatic potential theory), 46A55. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Choquet theory, a compact convex metrizable set C in a locally convex space (such as positive harmonic functions normalized by u(x₀) = 1) is studied via its extreme points E; C is a Choquet simplex if the representing boundary measure for each point is unique.

**Problem.** Choquet's theorem: every point c in a compact convex metrizable set C is the barycenter of a probability measure supported on the extreme points E, uniquely when C is a Choquet simplex—yielding integral representations of positive harmonic functions.

**How the definition helps.** Positive harmonic functions form a lattice cone whose normalized cap is a Choquet simplex (our own). Extreme points of the cap are precisely the minimal harmonic functions (Poisson or Martin kernels), so Choquet's theorem produces the Herglotz and Martin integral representations abstractly (our own).

**Wikipedia:** [Choquet theory](https://en.wikipedia.org/wiki/Choquet_theory). It says: “The main concerns of Gustave Choquet were in potential theory. Choquet theory has become a general paradigm, particularly for treating convex cones as determined by their extreme rays”

**Sources:**

- G. Choquet, Existence et unicité des représentations intégrales au moyen des points extrémaux dans les cônes convexes, Séminaire Bourbaki (1956)
- R. R. Phelps, Lectures on Choquet's Theorem, 2nd ed. (2001)

### Harnack's convergence axiom turns local sheaves into axiomatic harmonic spaces

**Remember:** Axiomatizing that increasing harmonic sequences either converge locally uniformly or hit +∞ builds Brelot spaces.

*Makes the theorem clean to state or prove.* Rank \#12982. MSC 31D05 (Axiomatic potential theory), 31B05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In Brelot's axiomatic potential theory on a locally compact space X, a harmonic sheaf assigns linear spaces of continuous 'harmonic' functions to open sets, with a base of regular sets solving the Dirichlet problem and obeying Harnack's convergence axiom: any increasing harmonic sequence on a connected open set converges locally uniformly to a harmonic limit or diverges identically to +∞.

**Problem.** From these three axioms alone—without coordinates, derivatives, or a Laplacian—Perron's method, hyperharmonic comparison, balayage, and Riesz decomposition hold simultaneously for Laplace, elliptic PDE, and graph theories.

**How the definition helps.** Regular base sets supply harmonic replacements, and Harnack's convergence axiom guarantees that upward-directed families of harmonic functions stay harmonic whenever bounded at one point (our own). This single convergence axiom replaces the entire analytic machinery of Poisson kernels in Perron's proof (our own).

**Wikipedia:** [Harnack's principle](https://en.wikipedia.org/wiki/Harnack%27s_principle). It says: “Harnack's theorem says that the limit either is infinite at every point of G or it is finite at every point of G. In the latter case, the convergence is uniform on compact sets and the limit is a harmonic function on G.”

**Sources:**

- M. Brelot, Lectures on Potential Theory (1960), Tata Institute
- C. Constantinescu and A. Cornea, Potential Theory on Harmonic Spaces (1972)

### Frostman measures equate Hausdorff dimension with finite Riesz energy

**Remember:** Supporting a measure with μ(B(x, r)) ≤ r<sup>s</sup> equates Hausdorff dimension with the supremum of finite Riesz energies.

*Makes the theorem clean to state or prove.* Rank \#3717. MSC 31E05 (Potential theory on fractals and metric spaces), 28A78, 31B15. arXiv math.CA, math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Frostman measure of exponent s on a Borel set E ⊂ ℝⁿ is a nonzero finite Borel measure μ supported on E obeying the uniform ball-growth bound μ(B(x, r)) ≤ C r<sup>s</sup> for all x and r &gt; 0.

**Problem.** A Borel set E has positive s-dimensional Hausdorff measure if and only if it carries an s-Frostman measure, whence dim<sub>H</sub>(E) equals the supremum of t for which E supports a measure of finite Riesz t-energy.

**How the definition helps.** Once μ(B(x, r)) ≤ C r<sup>s</sup> holds, summing over any cover {U<sub>i</sub>} of E immediately gives 0 &lt; μ(E) ≤ C ∑ (diam U<sub>i</sub>)<sup>s</sup>, yielding H<sup>s</sup>(E) &gt; 0 in one line, and integrating \|x − y\|<sup>−t</sup> over dyadic shells shows finite t-energy for every t &lt; s (our own). The hard work is Frostman's dyadic-cube mass-redistribution construction of μ.

**Wikipedia:** [Frostman lemma](https://en.wikipedia.org/wiki/Frostman_lemma). It says: “Frostman's lemma provides a convenient tool for estimating the Hausdorff dimension of sets; specifically, the dimension of fractals.”

**Sources:**

- P. Mattila, Geometry of Sets and Measures in Euclidean Spaces (1995)
- O. Frostman, Potentiel d'équilibre et capacité des ensembles (1935)

### The Gromov boundary compactifies δ-hyperbolic spaces by geodesic rays

**Remember:** Quotienting geodesic rays by bounded distance compactifies any δ-hyperbolic space and matches its Martin boundary.

*Makes the theorem clean to state or prove.* Rank \#5701. MSC 31E05 (Potential theory on fractals and metric spaces), 31C35, 53C23. arXiv math.MG, math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Gromov boundary ∂X of a proper δ-hyperbolic geodesic space X is the set of equivalence classes of geodesic rays that remain at bounded Hausdorff distance, endowed with a visual metric from the Gromov product.

**Problem.** Quasi-isometries between proper δ-hyperbolic spaces induce quasisymmetric homeomorphisms of their Gromov boundaries, and Ancona's theorem identifies ∂X with the Martin boundary for uniformly elliptic diffusion and random walks.

**How the definition helps.** Because δ-thin triangles force rays staying at bounded distance to shadow each other exponentially closely, quotienting by bounded distance makes quasi-isometries act cleanly at infinity without preserving exact geodesics (our own). The hard work is Ancona's Harnack inequality along geodesics proving that the Martin compactification coincides with ∂X.

**Wikipedia:** [Gromov boundary](https://en.wikipedia.org/wiki/Gromov_boundary). It says: “the Gromov boundary of a δ-hyperbolic space (especially a hyperbolic group) is an abstract concept generalizing the boundary sphere of hyperbolic space. Conceptually, the Gromov boundary is the set of all points at infinity.”

**Sources:**

- M. R. Bridson, A. Haefliger, Metric Spaces of Non-Positive Curvature (1999)
- A. Ancona, Negatively curved manifolds, elliptic operators, and the Martin boundary (1987)

### Quasisymmetric maps generalize conformal geometry to arbitrary metric spaces

**Remember:** Controlling triple-distance ratios instead of angles carries quasiconformal invariance to arbitrary metric spaces.

*Makes the theorem clean to state or prove.* Rank \#7060. MSC 31E05 (Potential theory on fractals and metric spaces), 30L10, 30C65. arXiv math.MG, math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A homeomorphism f : X → Y between metric spaces is quasisymmetric if there is a distortion homeomorphism η : \[0, ∞) → \[0, ∞) such that d(x, a) ≤ t d(x, b) implies d(f(x), f(a)) ≤ η(t) d(f(x), f(b)).

**Problem.** Quasisymmetric maps preserve the doubling property, generalize quasiconformal maps without derivatives, and transfer curve-modulus and Loewner potential-theoretic estimates across nonsmooth spaces.

**How the definition helps.** Replacing derivatives and angles by three-point distance ratios makes composition and inversion of quasisymmetric maps immediate and automatically maps metric balls into comparable annuli (our own). The hard work is the Heinonen–Koskela theorem proving equivalence with analytic quasiconformality on Loewner spaces.

**Wikipedia:** [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “While bi-Lipschitz maps shrink or expand the diameter of a set by no more than a multiplicative factor, quasisymmetric maps satisfy the weaker geometric property that they preserve the relative sizes of sets”

**Sources:**

- J. Heinonen, Lectures on Analysis on Metric Spaces (2001)
- J. Heinonen, P. Koskela, Quasiconformal maps in metric spaces with controlled geometry (1998)

### Carnot groups supply metric dilations for non-Riemannian potential theory

**Remember:** Stratifying a nilpotent Lie algebra by its horizontal layer gives metric dilations and doubling geometry.

*True by definition.* Rank \#7834. MSC 31E05 (Potential theory on fractals and metric spaces), 31C12, 53C17. arXiv math.DG, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Carnot group is a simply connected nilpotent Lie group whose Lie algebra admits a grading generated by its degree-1 horizontal subspace, endowing the group with a Carnot–Carathéodory distance and compatible metric dilations.

**Problem.** Carnot groups are Ahlfors-regular doubling metric spaces whose sub-Laplacian admits homogeneous fundamental solutions, Harnack inequalities, and tangent-cone rigidity for all sub-Riemannian manifolds.

**How the definition helps.** Because the Lie-algebra derivation integrates to group automorphisms that scale the Carnot–Carathéodory metric linearly, Haar volume scales as a pure power r<sup>Q</sup> of radius and sub-Laplacian potentials become homogeneous of degree 2 − Q (our own). The hard work is Chow–Rashevskii connectivity and Folland's fundamental-solution construction.

**Wikipedia:** [Carnot group](https://en.wikipedia.org/wiki/Carnot_group). It says: “a Carnot group ... is a simply connected nilpotent Lie group, together with a derivation of its Lie algebra such that the subspace with eigenvalue 1 generates the Lie algebra. ... On a Carnot group, any norm on the horizontal subbundle gives rise to a Carnot–Carathéodory metric. Carnot–Carathéodory metrics have metric dilations”

**Sources:**

- A. Bonfiglioli, E. Lanconelli, F. Uguzzoni, Stratified Lie Groups and Potential Theory for Their Sub-Laplacians (2007)
- G. B. Folland, Subelliptic estimates and function spaces on nilpotent Lie groups (1975)

### Spectral dimension governs diffusion decay and recurrence on fractals

**Remember:** Reading d<sub>s</sub> from heat decay p<sub>t</sub>(x, x) ≍ t<sup>−d<sub>s</sub>/2</sup> separates recurrent fractals (d<sub>s</sub> &lt; 2) from transient ones.

*Makes the theorem clean to state or prove.* Rank \#8556. MSC 31E05 (Potential theory on fractals and metric spaces), 28A80, 35P20. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The spectral dimension d<sub>s</sub> of a fractal or metric measure space with a Laplacian is the exponent governing small-time heat diffusion (p<sub>t</sub>(x, x) ≍ t<sup>−d<sub>s</sub>/2</sup>) and high-frequency eigenvalue counting (N(λ) ≍ λ<sup>d<sub>s</sub>/2</sup>).

**Problem.** On self-similar fractals such as the Sierpiński gasket, d<sub>s</sub> = 2 log 3 / log 5 &lt; 2 strictly differs from Hausdorff dimension and directly determines whether Brownian motion is recurrent and points have positive capacity.

**How the definition helps.** Defining d<sub>s</sub> through diffusion decay rather than Euclidean volume matches the integrability threshold of ∫<sub>1</sub><sup>∞</sup> p<sub>t</sub>(x, x) dt, immediately distinguishing recurrence (d<sub>s</sub> &lt; 2) from transience (d<sub>s</sub> &gt; 2) (our own). The hard work is Kigami–Lapidus's Weyl law proving that N(λ) scales with λ<sup>d<sub>s</sub>/2</sup>.

**Wikipedia:** [Spectral dimension](https://en.wikipedia.org/wiki/Spectral_dimension). It says: “The spectral dimension is a real-valued quantity that characterizes a spacetime geometry and topology. It characterizes a spread into space over time ... if a phenomenon spreads as tn, with t the time, then the spectral dimension is 2n.”

**Sources:**

- J. Kigami, M. L. Lapidus, Weyl's problem for the spectral distribution of Laplacians on p.c.f. self-similar fractals (1993)
- R. S. Strichartz, Differential Equations on Fractals (2006)

### Dirichlet forms define harmonic functions and Laplacians on fractals

**Remember:** Replacing derivatives by renormalized fractal Dirichlet energy defines harmonic functions and Kigami's Laplacian.

*Makes the theorem clean to state or prove.* Rank \#12659. MSC 31E05 (Potential theory on fractals and metric spaces), 31C25, 28A80. arXiv math.AP, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a post-critically finite self-similar fractal (like the Sierpiński gasket), one defines a Dirichlet energy form ℰ(u, v) as the renormalized limit of discrete graph energies on nested vertex grids, calling u harmonic if it minimizes ℰ for given boundary values.

**Problem.** Even though a fractal has no tangent spaces or partial derivatives, the energy minimizer solves the fractal Dirichlet problem uniquely and induces a self-adjoint weak Laplacian Δ\_μ via ∫ (−Δ\_μ u) v dμ = ℰ(u, v).

**How the definition helps.** Defining harmonicity via energy minimization bypasses differentiation completely, and self-similarity lets discrete resistor-network energies renormalize compatibly across scales (our own). The closed symmetric form ℰ then generates the weak fractal Laplacian and heat diffusion automatically via functional analysis (our own).

**Wikipedia:** [Dirichlet form](https://en.wikipedia.org/wiki/Dirichlet_form), [Analysis on fractals](https://en.wikipedia.org/wiki/Analysis_on_fractals). It says: “Dirichlet forms can be defined on any measure space, without the need for mentioning partial derivatives. This allows mathematicians to study the Laplace equation and heat equation on spaces that are not manifolds, for example, fractals.”

**Sources:**

- J. Kigami, Analysis on Fractals (2001), Cambridge University Press
- R. S. Strichartz, Differential Equations on Fractals (2006), Princeton University Press

### Doubling metric spaces supply finite-ball covers for non-smooth potential theory

**Remember:** Covering every r-ball by at most M balls of radius r/2 yields Vitali covers and Harnack chains on fractals.

*Rules out counterexamples.* Rank \#13006. MSC 31E05 (Potential theory on fractals and metric spaces), 30L99. arXiv math.MG, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A metric space (X, d) is doubling if there is a constant M &gt; 0 such that every ball B(x, r) can be covered by at most M balls of radius r/2 (and a measure μ is doubling if μ(B(x, 2r)) ≤ C μ(B(x, r))).

**Problem.** Every doubling metric space admits Vitali covering lemmas, maximal-function weak-type (1,1) bounds, and uniform finite-chain Harnack bounds without Euclidean coordinates or smooth structure.

**How the definition helps.** A fixed covering constant M caps the number of disjoint half-radius balls packed inside any ball, replacing Euclidean volume scaling in covering arguments (our own). On fractals and metric spaces this gives a scale-invariant dimension surrogate log₂ M supporting capacity and harmonic analysis (our own).

**Wikipedia:** [Doubling space](https://en.wikipedia.org/wiki/Doubling_space). It says: “a metric space X with metric d is said to be doubling if there is some doubling constant M &gt; 0 such that for any x ∈ X and r &gt; 0, it is possible to cover the ball B(x, r) = {y \| d(x, y) &lt; r} with the union of at most M balls of radius r/2.”

**Sources:**

- J. Heinonen, Lectures on Analysis on Metric Spaces (2001), Chapter 10
- R. R. Coifman and G. Weiss, Analyse harmonique non-commutative sur certains espaces homogènes (1971)

### Hilbert-space energy projections make Riesz balayage nonexpansive

**Remember:** Viewing α-Riesz balayage as nearest-point projection onto a convex cone in energy norm makes sweeping nonexpansive.

*True by definition.* Rank \#13445. MSC 31B15 (Potentials and capacities, extremal length and related notions in higher dimensions). arXiv math.CA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For 0 &lt; α ≤ 2 in dimension n ≥ 3, the Riesz energy of a charge μ, a signed measure, is ∬\|x − y\|<sup>(α−n)</sup> dμ(x) dμ(y). It is the square of an inner product norm on finite-energy charges, and the energy distance is the norm of a difference. The sweep of a positive finite-energy charge onto a closed set is the nearest positive finite-energy charge supported there.

**Problem.** Fix a Riesz order greater than zero and at most two in Euclidean dimension n ≥ 3. Sweeping two positive finite-energy charges onto the same closed set cannot increase their energy distance.

**How the definition helps.** Positive charges on the set form a convex cone, and nearest-point projection onto a convex set never increases distance in an inner product space (our own). The work lies in proving that the nearest charge exists and equals the usual sweep (our own).

**Paper or page:** [Fractional harmonic measure in minimum Riesz energy problems with external fields](https://arxiv.org/abs/2311.18081v1). It says: “\\\| \\sigma -\\sigma ^A\\\| =\\min <sub>\\mu \\in \\mathcal E'(A)</sub>\\, \\\| \\sigma -\\mu \\\| .”

**Sources:**

- [Fractional harmonic measure in minimum Riesz energy problems with external fields](https://arxiv.org/abs/2311.18081v1)

### Viscosity ∞-harmonic functions solve Δ<sub>∞</sub> u = 0 without second derivatives

**Remember:** Testing Δ<sub>∞</sub> u = ⟨Du, D²u Du⟩ = 0 in the viscosity sense yields unique Lipschitz extensions where C² solutions fail.

*Makes the theorem clean to state or prove.* Rank \#7477. MSC 31C45 (Other generalizations (nonlinear potential theory, etc.)), 35D40. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An infinity-harmonic function is a continuous viscosity solution of the degenerate elliptic equation Δ<sub>∞</sub> u = ⟨Du, D²u Du⟩ = 0, tested by smooth functions touching u from above or below without requiring u to be twice differentiable.

**Problem.** For any continuous boundary data on a bounded domain, there exists a unique infinity-harmonic extension, and it is the unique absolutely minimizing Lipschitz extension (Jensen's theorem).

**How the definition helps.** Classical C² solutions fail even for simple data such as Aronsson's u(x, y) = \|x\|<sup>4/3</sup> − \|y\|<sup>4/3</sup>, while the viscosity definition lets smooth test functions carry the second-order operator and coincides with comparison against linear cones (our own). The hard work is Jensen's uniqueness proof via sup- and inf-convolutions.

**Wikipedia:** [Infinity Laplacian](https://en.wikipedia.org/wiki/Infinity_Laplacian). It says: “While the equation involves second derivatives, usually (generalized) solutions are not twice differentiable, as evidenced by the well-known Aronsson solution u(x,y)=\|x\|4/3−\|y\|4/3. For this reason the correct notion of solutions is that given by the viscosity solutions.”

**Sources:**

- G. Aronsson, M. G. Crandall, P. Juutinen, A tour of the theory of absolutely minimizing functions (2004)
- R. Jensen, Uniqueness of Lipschitz extensions: minimizing the sup norm of the gradient (1993)

### Lelong numbers quantify point densities of plurisubharmonic singularities

**Remember:** Measuring a plurisubharmonic function's log slope at x assigns point densities whose upper level sets are analytic.

*Makes the theorem clean to state or prove.* Rank \#10674. MSC 31C10 (Pluriharmonic and plurisubharmonic functions), 31C15, 32U25. arXiv math.CV, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Lelong number ν(u, x) of a plurisubharmonic function u at a point x is the limiting logarithmic density lim inf<sub>z→x</sub> u(z)/log\|z − x\|, equivalently the projective mass density of the closed positive current dd<sup>c</sup> u at x.

**Problem.** For any plurisubharmonic function or closed positive (1, 1)-current, the upper level sets {x : ν(u, x) ≥ c} with c &gt; 0 are complex analytic subvarieties (Siu's semicontinuity theorem).

**How the definition helps.** By normalizing the −∞ singularity against log\|z − x\|, the Lelong number turns qualitative pluripolar blowup into an upper semicontinuous coordinate-invariant multiplicity matching vanishing order for log\|f\| (our own). The deep work is Siu's theorem using Hörmander's L² ∂̄-estimates to produce holomorphic sections cutting out {ν(u, x) ≥ c}.

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “More generally a closed positive (p,p) current u on a complex manifold has a Lelong number n(u,x) for each point x of the manifold. Similarly a plurisubharmonic function also has a Lelong number at a point.”

**Sources:**

- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)
- M. Klimek, Pluripotential Theory (1991)

### Irreducibility makes a Dirichlet form's ground state unique and positive

**Remember:** Forbidding invariant split sets forces a positive form's zero eigenspace to be at most one positive ray.

*Rules out counterexamples. Confidence: medium.* Rank \#13471. MSC 31C25 (Dirichlet forms), 47A07, 47D07. arXiv math.FA, math.SP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let q be a densely defined, closed, nonnegative symmetric form on real L², with semigroup Tₜ. It is irreducible if every Tₜ preserves the space of functions vanishing outside a set B only when B or its complement is null. The first Beurling–Deny criterion asks that \|u\| is in the domain with q(\|u\|) ≤ q(u) for every domain element u.

**Problem.** Let q be an irreducible closed form that satisfies the first Beurling–Deny criterion. Then its kernel, the set of u with q(u) = 0, is zero or is spanned by one strictly positive function.

**How the definition helps.** The first Beurling–Deny criterion makes Tₜ preserve positivity. For an irreducible positivity-preserving semigroup, the lowest eigenvalue, when it exists, is simple with an eigenfunction strictly positive almost everywhere (our own). Since q ≥ 0, a nonzero kernel is the eigenspace of the lowest eigenvalue 0 (our own). Two disjoint Neumann intervals show why irreducibility is needed: each carries its own constant (our own).

**Paper or page:** [(Weak) Hardy and Poincaré inequalities and criticality theory](https://arxiv.org/abs/2108.11681v1). It says: “let q be an irreducible closed quadratic form on Lᵖ(X,μ) satisfying the first Beurling-Deny criterion. Then ker q is at most one-dimensional and if ker q≠{0}, there exists a strictly positive h∈Lᵖ(X,μ) such that ker q=ℝh.”

**Sources:**

- [Marcel Schmidt, (Weak) Hardy and Poincaré inequalities and criticality theory, arXiv:2108.11681 (2021), Springer Proc. Math. Stat. (2022) 421–459](https://arxiv.org/abs/2108.11681v1)

### The nonlocal Wiener capacity integral makes regularity kernel-independent

**Remember:** The fractional p-Wiener capacity integral uses only (n,s,p), so comparable nonlocal kernels share regular points.

*True by definition.* Rank \#13490. MSC 31C45 (Other generalizations (nonlinear potential theory, etc.)), 35R11. arXiv math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Wiener test at a boundary point a asks that the capacities of the complement near a add up to infinity: ∫₀¹ (cᵣ/rⁿ⁻ˢᵖ)<sup>(1/(p−1))</sup> dr/r = ∞. Here cᵣ is the least energy ∬ \|u(x)−u(y)\|ᵖ/\|x−y\|ⁿ⁺ˢᵖ dx dy of a smooth cutoff supported in B(a,2r) with u ≥ 1 near B̄(a,r) ∖ Ω.

**Problem.** Fix a bounded domain in dimension n, an order 0 &lt; s &lt; 1, and 1 &lt; p &lt; ∞. Symmetric kernels bounded above and below by positive multiples of \|x−y\|<sup>(−(n+sp))</sup> have the same regular points, where solutions attain their continuous boundary values.

**How the definition helps.** The Wiener test uses only the domain, n, s and p, never the kernel. The Wiener theorem says that, for each such kernel, a point is regular exactly when the test holds, so regularity cannot depend on the kernel (our own reading). Proving that theorem carries the work.

**Paper or page:** [The Wiener criterion for nonlocal Dirichlet problems](https://arxiv.org/abs/2203.16815v1), [The Wiener criterion for nonlocal Dirichlet problems](https://arxiv.org/abs/2203.16815v1). It says: “The regularity of a boundary point depends only on n, s, and p, not on the operator ℒ itself.”

**Sources:**

- [Minhyun Kim, Ki-Ahm Lee, Se-Chan Lee. The Wiener criterion for nonlocal Dirichlet problems. 2203.16815v1](https://arxiv.org/abs/2203.16815v1)

### Legendre dual Kähler energy is convex and weakly lower semicontinuous

**Remember:** Dual Kähler energy J(μ) = sup\_φ(E(φ) − ∫φ dμ) is a supremum of affine maps, making convexity automatic.

*True by definition.* Rank \#13523. MSC 31C15 (Potentials and capacities on other spaces). arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let μ be a probability measure on a compact Kähler manifold of complex dimension n with Kähler form ω. Its dual energy is J(μ) = sup\_φ (E(φ) − ∫φ dμ), over smooth functions φ with ωᵩ = ω + ddᶜφ ≥ 0. Here E(φ) = ∑<sub>j=0</sub>ⁿ ∫φ ωᵩʲ ∧ ωⁿ⁻ʲ / ((n+1)V) with V = ∫ωⁿ (our own).

**Problem.** The dual energy is convex under mixtures of probability measures. Under weak convergence, meaning convergence of integrals of continuous functions, its value at the limit cannot exceed the lower limit of the energies.

**How the definition helps.** Each test φ gives a function of μ that is affine and continuous under weak convergence (our own). A supremum of such functions is convex, and its strict upper level sets are unions of open sets, which gives lower semicontinuity (our own).

**Paper or page:** [Measures of finite energy in pluripotential theory: a synthetic approach](https://arxiv.org/abs/2307.01697). It says: “the functional Jω(·,ψ) : ℳ → \[0,+∞\] is convex and weakly lsc”

**Sources:**

- [Sébastien Boucksom and Mattias Jonsson, Measures of finite energy in pluripotential theory: a synthetic approach, Proposition 2.2](https://arxiv.org/abs/2307.01697)

### Quasi-left-continuous Hunt processes align Markov hitting times with balayage

**Remember:** Requiring càdlàg strong Markov paths with X<sub>T<sub>n</sub></sub> → X<sub>T</sub> aligns Markov hitting laws with axiomatic balayage.

*Rules out counterexamples.* Rank \#6718. MSC 31D05 (Axiomatic potential theory), 60J45, 60J40. arXiv math.PR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hunt process is a strong Markov process on a Polish space with right-continuous paths having left limits (càdlàg) that is quasi-left-continuous: for every increasing sequence of stopping times T<sub>n</sub> ↑ T, X<sub>T<sub>n</sub></sub> → X<sub>T</sub> almost surely on {T &lt; ∞}.

**Problem.** For a Hunt process, first-hitting distributions of Borel sets are approximated from inside by compact sets and from outside by open sets (Hunt's balayage theorem), matching Choquet capacitability.

**How the definition helps.** Quasi-left-continuity prevents unexpected jumps at predictable limits of hitting times, so hitting distributions pass smoothly along increasing open approximations and decreasing compact ones (our own). The hard work is Blumenthal–Getoor's proof linking hitting distributions to excessive functions and potential kernels.

**Wikipedia:** [Hunt process](https://en.wikipedia.org/wiki/Hunt_process). It says: “A Hunt process X is a strong Markov process on a Polish space that is càdlàg and quasi-left continuous; that is, if (Tn) is an increasing sequence of stopping times with limit T, then P(limn→∞XTn=XT\|T&lt;∞)=1.”

**Sources:**

- R. M. Blumenthal, R. K. Getoor, Markov Processes and Potential Theory (1968)
- G. A. Hunt, Markoff processes and potentials I–III (1957–1958)

### Upper gradients and metric Poincaré inequalities power nonsmooth potential theory

**Remember:** Curve-integral upper gradients plus a metric Poincaré inequality build Newtonian Sobolev and p-harmonic theory.

*Makes the theorem clean to state or prove.* Rank \#12914. MSC 31E05 (Potential theory on fractals and metric spaces), 46E36. arXiv math.MG, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** On a metric measure space (X, d, μ), a Borel function g ≥ 0 is an upper gradient of u if \|u(γ(b)) − u(γ(a))\| ≤ ∫\_γ g ds along every rectifiable curve γ. The space supports a (q, p)-Poincaré inequality if ball oscillations μ(B)⁻¹/q ‖u − u<sub>B</sub>‖<sub>L<sup>q</sup>(B)</sub> are bounded by C r μ(B)⁻¹/p ‖g‖<sub>L<sup>p</sup>(λB)</sub>.

**Problem.** In a complete doubling metric measure space supporting a (1, p)-Poincaré inequality, Newtonian-Sobolev spaces N<sup>1,p</sup>(X) are complete, p-capacity behaves regularly, and p-harmonic minimizers satisfy Harnack's inequality and local Hölder continuity.

**How the definition helps.** Defining gradients solely through the fundamental theorem of calculus along curves removes all need for charts or linear structure (our own). Combining doubling with the scale-invariant Poincaré inequality supplies Moser/De Giorgi iteration and nonlinear potential theory on arbitrary metric spaces (our own).

**Wikipedia:** [Poincaré inequality](https://en.wikipedia.org/wiki/Poincar%C3%A9_inequality). It says: “a metric measure space supports a (q,p)-Poincare inequality for some 1 ≤ q, p &lt; ∞ if there are constants C and λ ≥ 1 so that for each ball B in the space, μ(B)⁻¹/q ‖u − u<sub>B</sub>‖<sub>L<sup>q</sup>(B)</sub> ≤ C rad(B) μ(B)⁻¹/p ‖∇u‖<sub>L<sup>p</sup>(λB)</sub>. ... ‖∇u‖ is the minimal p-weak upper gradient of u in the sense of Heinonen and Koskela.”

**Sources:**

- J. Heinonen and P. Koskela, Quasiconformal maps in metric spaces with controlled geometry, Acta Math. 181 (1998)
- A. Björn and J. Björn, Nonlinear Potential Theory on Metric Spaces (2011), EMS Tracts in Mathematics 17
