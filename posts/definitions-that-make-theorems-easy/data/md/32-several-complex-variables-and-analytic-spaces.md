### Fourier modes give Laurent coefficients

**Remember:** On a rotation-invariant connected domain in (ℂ ∖ {0})ⁿ, the scaled Fourier coefficient averages f(r₁exp(iθ₁),…,rₙexp(iθₙ))·exp(−iα·θ) over θ and divides by r₁<sup>α₁⋯rₙ^αₙ</sup>.

*Makes the theorem clean to state or prove.* MSC 32A05 (Power series, series of functions of several complex variables), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic on a connected domain in (ℂ ∖ {0})ⁿ that is invariant under rotating each coordinate separately, and let α ∈ ℤⁿ. The scaled Fourier coefficient on the torus of radii r is the average over θ of f(r₁exp(iθ₁),…,rₙexp(iθₙ))·exp(−iα·θ), divided by r₁<sup>α₁⋯rₙ^αₙ</sup>.

**Problem.** For a holomorphic function on this domain, the scaled Fourier coefficient is independent of the chosen radii. It equals the corresponding coefficient of the Laurent series, which permits negative integer powers.

**How the definition helps.** On a torus, the Laurent monomial with exponent β has only the angular frequency β, with amplitude its coefficient times r<sup>β</sup> (our own explanation). So the scaled coefficient picks out exactly the coefficient with β = α, at every radius. Convergence of the Laurent series on compact sets justifies integrating term by term.

**Paper or page:** [Power series as Fourier series](https://arxiv.org/abs/2107.04201v2). It says: “there is a continuous linear functional aα : 𝒪(Ω) → ℂ such that the Fourier series of a T ∈ 𝒪(Ω) is of the form”

**Sources:**

- [Debraj Chakrabarti and Anirban Dawn, Power series as Fourier series (2021 preprint)](https://arxiv.org/abs/2107.04201v2)

### Local quotients form meromorphic fields

**Remember:** A meromorphic function is given locally by holomorphic fractions f/g with g not identically zero, matching on overlaps via f₁g₂ = f₂g₁.

*True by definition.* MSC 32A20 (Meromorphic functions of several complex variables), 32H04. arXiv math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A meromorphic function is given near each point by a fraction f/g of holomorphic functions, with g not identically zero on any connected neighborhood. Two fractions agree when f₁g₂ = f₂g₁, and the local fractions must agree on overlaps.

**Problem.** The meromorphic functions on a connected complex manifold form a field.

**How the definition helps.** Fractions add, multiply and invert as usual, so the meromorphic functions form a field once nonzero ones have local inverses (our own proof). On a connected manifold the identity theorem keeps the numerator of a nonzero function from vanishing identically near any point, so g/f is a valid fraction. Requiring a map to the Riemann sphere instead would exclude z₁/z₂ at the origin.

**Wikipedia:** [Meromorphic function](https://en.wikipedia.org/wiki/Meromorphic_function). It says: “In several complex variables, a meromorphic function is defined to be locally a quotient of two holomorphic functions.”

**Sources:** none listed.

### Bergman coordinates linearize biholomorphisms

**Remember:** On a bounded domain, Bergman representative coordinates of z multiply the inverse of log K's mixed z,z̄-derivative matrix at a by the w̄-gradient at w = a of log(K(z,w)/K(a,w)).

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let K(z,w) be the Bergman kernel of a bounded domain, which reproduces square-integrable holomorphic functions, and fix a point a. The Bergman representative coordinates of z are the w̄-gradient at w = a of log(K(z,w)/K(a,w)), times the inverse Bergman metric at a. The Bergman metric is the matrix of mixed second derivatives of log K(z,z) in z and z̄.

**Problem.** In representative coordinates centered at a and F(a), a holomorphic isomorphism F between bounded domains is locally its derivative dF(a).

**How the definition helps.** Under F the kernel gains a factor J(z)·conj J(w), where J is the Jacobian determinant of F (our own). The ratio cancels the factor in w, and the w̄-gradient kills J(z)/J(a), which is constant in w (our own calculation). The chain rule leaves a factor from dF(a), which the transformation law of the Bergman metric turns into dF(a) itself. The mixed derivative formula for the metric makes the coordinate map's derivative at a the identity.

**Paper or page:** [Local Rigidity of the Bergman Metric and of the Kähler Carathéodory Metric](https://arxiv.org/abs/2408.09572v2). It says: “the Bergman representative coordinate”

**Sources:**

- [Stefan Bergman, The Kernel Function and Conformal Mapping](https://doi.org/10.1090/surv/005)

### Bergman kernels converge along exhaustions

**Remember:** The Bergman diagonal K(z,z) is the largest \|f(z)\|² among holomorphic f with L² norm ≤ 1, and the Bergman kernel K(z,w) is holomorphic in z and w̄ matching K(z,z) on w = z.

*True by definition. Confidence: medium.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Bergman diagonal K(z,z) of a bounded domain is the largest \|f(z)\|² among test functions, the holomorphic f with L² norm at most one. The Bergman kernel K(z,w) is the function, holomorphic in z and in w̄, with these values at w = z.

**Problem.** If bounded domains increase to a bounded union, their Bergman kernels converge uniformly on compact subsets of the product of the union with itself.

**How the definition helps.** Restricting a test function to a smaller domain keeps it a test function, so the diagonals decrease along the exhaustion (our own proof). Mean-value bounds and Fatou's lemma make a limit of extremal functions a test function on the union, so the diagonals converge to the union's. Cauchy–Schwarz bounds for kernels give compactness on the product, and holomorphy in z and w̄ fixes the kernel by its diagonal.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Bergman kernels follow the Jacobian

**Remember:** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function whose inner product with every such f equals f(w).

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function whose inner product with each such function f gives f(w).

**Problem.** Let F be a biholomorphism between domains in ℂⁿ, and let J be the determinant of its complex derivative. Then the source kernel at z,w equals J(z) times the target kernel at F(z),F(w) times the conjugate of J(w).

**How the definition helps.** The map f ↦ (f ∘ F)·J preserves inner products between the two Bergman spaces, because \|J\|² is the real Jacobian of F (our own proof). Applied to the evaluation identity, it shows that the transformed target kernel evaluates at w on the source. Uniqueness of the evaluating function makes it the source kernel.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions”

**Sources:** none listed.

### Circle averaging fixes the origin kernel

**Remember:** A domain D in ℂⁿ is balanced if λz ∈ D for z ∈ D and \|λ\| ≤ 1, and its Bergman kernel at 0 is the square-integrable holomorphic function reproducing f(0) via inner product.

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A domain D in ℂⁿ is balanced if λz ∈ D whenever z ∈ D and \|λ\| ≤ 1. Its Bergman kernel at the origin is the square-integrable holomorphic function whose inner product with each such f gives f(0).

**Problem.** For a bounded balanced domain D, the Bergman kernel with one argument at the origin is the constant 1/Vol(D).

**How the definition helps.** The mean-value property on each disk {λz : \|λ\| ≤ 1} and rotation invariance of volume make f(0) the volume average of f (our own). So evaluation at 0 is the inner product with the constant 1/Vol(D), and uniqueness of the evaluating function gives the formula (our own).

**Paper or page:** [2-proper holomorphic images of classical Cartan domains](https://arxiv.org/abs/2303.11940v4). It says: “Consequently, the Bergman kernel Kᴅ is given by the formula Kᴅ(0,z)=1/Vol(D), z∈D.”

**Sources:**

- [2-proper holomorphic images of classical Cartan domains](https://arxiv.org/abs/2303.11940v4)

### Evaluation gives sharp Bergman bounds

**Remember:** The Bergman space holds holomorphic functions with finite squared integral; its kernel vector k at w gives ⟨f, k⟩ = f(w) for all f, and K(w,w) = k(w).

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32A36. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman space of a domain in ℂⁿ holds the holomorphic functions with finite squared integral. Its kernel vector k at w is the element with ⟨f, k⟩ = f(w) for every f, and the kernel value K(w,w) is k(w).

**Problem.** Among functions of norm at most one, the largest squared modulus at w equals the kernel value K(w,w).

**How the definition helps.** The kernel vector turns evaluation into an inner product, so Cauchy–Schwarz gives \|f(w)\|² = \|⟨f, k⟩\|² ≤ ‖k‖² whenever ‖f‖ ≤ 1 (our own). Taking f = k gives ‖k‖² = k(w) = K(w,w), and the unit vector k/‖k‖ attains the bound (our own). If k = 0, every value at w vanishes (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Evaluation kernels multiply on products

**Remember:** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function reproducing f(w) via inner product for every such f.

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32A36. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function whose inner product with each such f gives f(w).

**Problem.** The Bergman kernel of a product of bounded domains is the product of the kernels of the factors.

**How the definition helps.** Evaluation at (w₁,w₂) can be done one variable at a time: pair each slice with the first factor's kernel, then pair the result with the second (our own). The mean-value inequality keeps each slice square-integrable, and Fubini's theorem joins the two pairings into one against K₁·K₂ (our own). Uniqueness of the evaluating function identifies the product as the kernel (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Normalized forms share Cauchy reproduction

**Remember:** A generating form at z is a smooth complex-linear field η(w) near the boundary with η(w)(w − z) = 1, giving the Cauchy–Fantappiè kernel η ∧ (∂̄<sub>w</sub> η)ⁿ⁻¹ / (2πi)ⁿ.

*Makes the theorem clean to state or prove.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A generating form for an interior point z is a smooth field of complex-linear functionals η(w) near the boundary, normalized by η(w)(w − z) = 1. Its Cauchy–Fantappiè kernel is η ∧ (∂̄<sub>w</sub> η)ⁿ⁻¹ / (2πi)ⁿ.

**Problem.** On a bounded smooth domain every such kernel recovers a holomorphic function continuous on the closure by integrating its boundary values.

**How the definition helps.** Straight-line interpolation between η and the Bochner–Martinelli form keeps the normalization, and Stokes' theorem shows the boundary integral does not change along the way (our own argument). The normalization makes the derivatives of the coefficients annihilate w − z, so only n − 1 directions are independent and the top wedge vanishes. The Bochner–Martinelli formula then gives the reproduction.

**Wikipedia:** [Bochner–Martinelli formula](https://en.wikipedia.org/wiki/Bochner%E2%80%93Martinelli_formula). It says: “generalization of the Cauchy integral formula to functions of several complex variables”

**Sources:**

- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Peak powers force Bergman divergence

**Remember:** A peak function at p is holomorphic inside, continuous to the boundary, 1 at p and \|f\| &lt; 1 elsewhere; K(z,z) is the largest \|f(z)\|² for holomorphic f of L² norm ≤ 1.

*True by definition. Confidence: medium.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A peak function at a boundary point p is holomorphic on the domain, continuous on its closure, equal to 1 at p and of modulus less than 1 elsewhere. The Bergman diagonal K(z,z) is the largest \|f(z)\|² among holomorphic f with L² norm at most one.

**Problem.** On a bounded domain, at a boundary point p with a peak function, the Bergman diagonal K(z,z) tends to infinity as z approaches p from inside.

**How the definition helps.** The powers Fᵏ of a peak function F have L² norms tending to zero by dominated convergence, and Fᵏ(z) → 1 as z → p (our own proof). So Fᵏ divided by its norm has norm one, and its squared value near p is close to 1/‖Fᵏ‖², which is arbitrarily large.

**Paper or page:** [Around L¹ (un)boundedness of Bergman and Szegö projections](https://arxiv.org/abs/2104.04009v1). It says: “there exists F ∈ A(D) such that F(z₀)=1 and \|F(z)\|&lt;1 for every z ∈ D̄ ∖ {z₀}.”

**Sources:** none listed.

### Smaller domains enlarge Bergman diagonals

**Remember:** The Bergman diagonal K(z,z) is the supremum of \|f(z)\|² over holomorphic functions whose volume L² norm is at most one.

*True by definition. Confidence: medium.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Bergman diagonal K(z,z) is the supremum of \|f(z)\|² over holomorphic functions with volume L² norm at most one.

**Problem.** If U ⊂ V are bounded domains and z lies in U, the Bergman diagonal on U is at least as large as on V.

**How the definition helps.** Restricting a function from V to U keeps it holomorphic and does not raise its norm. So every function of norm at most one on V gives one on U with the same value at z (our own proof). The supremum over the larger family on U is therefore at least as large.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Unit flux gives Bochner–Martinelli reproduction

**Remember:** The Bochner–Martinelli kernel contracts the radial field of magnitude \|ζ − z\|<sup>(1−2n)</sup> into Euclidean volume, keeping its (n, n − 1)-form part with sphere integral 1.

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Bochner–Martinelli kernel at z comes from the radial field of magnitude \|ζ − z\|<sup>(1−2n)</sup> about z, contracted into Euclidean volume. Keep its part with n holomorphic and n − 1 antiholomorphic differentials, scaled to have integral one over each sphere about z.

**Problem.** For a function holomorphic inside a bounded smooth domain and continuous on its closure, integration against this boundary kernel gives its value at z.

**How the definition helps.** Stokes' theorem moves the boundary integral to a small sphere about z, where unit flux and continuity give f(z) (our own proof). This works because the kernel is closed away from z, and so is its product with a holomorphic f, since each term already contains every dζⱼ. Inner approximating domains handle f that is only continuous on the closure.

**Paper or page:** [Geometric conditions for bounded point evaluations in several complex variables](https://arxiv.org/abs/2507.23688v2). It says: “where w(ζ,z) is the Bochner-Martinelli kernel.”

**Sources:**

- [Bochner, Analytic and Meromorphic Continuation by Means of Green's Formula (1943)](https://doi.org/10.2307/1969103)
- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Berezin averaging fixes holomorphic symbols

**Remember:** The Berezin transform of a bounded function at z averages it over the domain against weight \|K(w,z)\|²/K(z,z) built from the Bergman reproducing kernel K(·,z).

*True by definition. Confidence: medium.* MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let K(·,z) be the Bergman kernel vector of a bounded domain, the square-integrable holomorphic function whose inner product with f gives f(z). The Berezin transform of a bounded function at z is its average over the domain with the weight \|K(w,z)\|²/K(z,z).

**Problem.** On a bounded domain the Berezin transform is a contraction in supremum norm and fixes every bounded holomorphic function.

**How the definition helps.** The weight integrates to one because K(z,z) = ‖K(·,z)‖², so the average never exceeds the supremum of \|f\| (our own proof). For bounded holomorphic f, the product fK(·,z) lies in the Bergman space, and reproducing gives ∫ f(w)\|K(w,z)\|² dV(w) = f(z)K(z,z).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Bergman projection integrates square integrable inputs

**Remember:** The Bergman projection P orthogonally projects L² onto square-integrable holomorphic functions, where kernel vector K(·,z) reproduces f(z) by inner product.

*True by definition. Confidence: medium.* MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman projection P is the orthogonal projection of L² onto its closed subspace of square-integrable holomorphic functions. The kernel vector K(·,z) is the element of that subspace whose inner product with each holomorphic f in it gives f(z).

**Problem.** On a bounded domain, Pf(z) equals the inner product of f with K(·,z) for every f in L².

**How the definition helps.** Since f − Pf is orthogonal to the holomorphic function K(·,z), Pf(z) = ⟨Pf, K(·,z)⟩ = ⟨f, K(·,z)⟩ (our own proof). Local mean-value estimates make evaluation bounded and the holomorphic subspace closed, so K and P exist.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Square integrability removes hyperplane poles

**Remember:** The Bergman space of a domain consists of holomorphic functions with finite volume integral of \|f\|², whose square root is the Bergman norm.

*Rules out counterexamples.* MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Bergman space of a domain consists of the holomorphic functions whose squared absolute value has finite volume integral. The norm of such a function is the square root of that integral.

**Problem.** On a polydisc with a coordinate hyperplane removed, every function in the Bergman space extends holomorphically across the hyperplane with the same norm.

**How the definition helps.** A negative power w⁻ᵏ of the missing coordinate w is not square-integrable near 0, since ∫\|w\|⁻²ᵏ over a disk diverges (our own). Expand f as a Laurent series in w; its powers are orthogonal on circles, so a negative power with nonzero coefficient makes the integral infinite (our own proof). Here the coefficients are holomorphic in the other coordinates, so a nonzero one is nonzero on a set of positive volume. The hyperplane has zero volume, so the extension keeps the norm.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Torus characters separate Laurent monomials

**Remember:** A Reinhardt domain is invariant under separate coordinate rotations, and its admissible monomials are the integer-power products z<sup>α</sup> holomorphic and square-integrable on it.

*Makes the theorem clean to state or prove.* MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Reinhardt domain is unchanged when each coordinate is rotated separately. Its admissible monomials are the products z<sup>α</sup> of integer powers of the coordinates that are holomorphic and square-integrable on it.

**Problem.** On a bounded Reinhardt domain the admissible monomials form an orthogonal basis of its square-integrable holomorphic functions.

**How the definition helps.** A rotation by angles θ multiplies z<sup>α</sup> by exp(iα·θ) and preserves the inner product, so monomials with distinct α are orthogonal (our own explanation). Averaging f against each character exp(iα·θ) extracts its Laurent coefficient, and uniqueness of Laurent expansions shows the monomials span. Square integrability keeps exactly the admissible powers.

**Paper or page:** [Projections onto Lᵖ-Bergman spaces of Reinhardt Domains](https://arxiv.org/abs/2303.10005v3). It says: “forms a Banach-space basis of Aᵖ(Ω,λ).”

**Sources:** none listed.

### The polydisk maximum needs only its torus

**Remember:** The Shilov boundary of the closed unit polydisk is the smallest closed set where every function holomorphic inside and continuous on the closure attains its maximum modulus.

*Makes the theorem clean to state or prove.* MSC 32A40 (Boundary behavior of holomorphic functions of several complex variables), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Shilov boundary of the closed unit polydisk is the smallest closed set on which every function holomorphic inside and continuous on the closure attains its maximum modulus.

**Problem.** The Shilov boundary of a unit polydisk is the product of its boundary circles. It excludes the boundary faces on which only some coordinates have modulus one.

**How the definition helps.** The maximum principle applied in each coordinate in turn pushes every maximum to the torus, so the torus suffices (our own). For a torus point a, the product of the factors (1 + conj(aⱼ)zⱼ)/2 has modulus one only at a, so no smaller closed set works (our own).

**Wikipedia:** [Shilov boundary](https://en.wikipedia.org/wiki/Shilov_boundary). It says: “the Shilov boundary of a polydisc 𝔻₁×𝔻₂×⋯×𝔻ₖ is the product of the boundaries ∂𝔻₁×∂𝔻₂×⋯×∂𝔻ₖ”

**Sources:** none listed.

### Discriminants mark branch loci

**Remember:** A monic polynomial's discriminant is the product of squared root differences; a Weierstrass polynomial is monic with holomorphic lower base coefficients vanishing at 0.

*True by definition. Confidence: medium.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32H35. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The discriminant of a monic polynomial is the product of the squared differences of its roots, so it vanishes exactly when two roots collide. A Weierstrass polynomial is monic in w, and its lower coefficients are holomorphic in the other variables, the base, and vanish at the base origin.

**Problem.** Near the origin, a square-free Weierstrass polynomial defines separate holomorphic sheets above exactly those base points where its discriminant is nonzero. Each sheet projects isomorphically onto a neighborhood of the base point.

**How the definition helps.** Where the discriminant is nonzero the roots are simple, and the implicit function theorem gives a holomorphic sheet through each (our own comparison). Where it vanishes, a repeated root gives a fiber point of multiplicity above one, so the sheets do not separate. Symmetry makes the root product a polynomial in the coefficients, so the discriminant is a holomorphic function on the base.

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “The discriminant of a polynomial over a field is zero if and only if the polynomial has a multiple root in some field extension.”

**Sources:** none listed.

### Local algebras determine germ maps

**Remember:** A germ's local algebra is convergent power series modulo local equations; a local algebra map is a unital ℂ-algebra map preserving vanishing at the points.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The local algebra of a complex analytic germ is the ring of convergent power series modulo the equations of the space near the point. A local algebra map is complex-linear, multiplicative, sends 1 to 1, and sends functions vanishing at one point to functions vanishing at the other.

**Problem.** Each local complex algebra map between the local algebras of two complex analytic germs comes from a unique holomorphic map in the reverse direction.

**How the definition helps.** The images of the coordinate functions define a candidate holomorphic map (our own argument). Its pullback agrees with the given map on polynomials, hence modulo every power of the maximal ideal. Krull's intersection theorem turns agreement to all orders into equality, even when nilpotents are present.

**Wikipedia:** [Complex analytic variety](https://en.wikipedia.org/wiki/Complex_analytic_variety). It says: “Morphisms of complex analytic varieties are defined to be morphisms of the underlying locally ringed spaces”

**Sources:** none listed.

### Thick intersections govern gluing

**Remember:** Closed analytic subspaces with ideals I and J have union ideal I ∩ J and intersection ideal I + J, with subspace functions being holomorphic modulo the ideal.

*Rules out counterexamples.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32C15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For closed analytic subspaces with ideals I and J, the union has ideal I ∩ J and the intersection has ideal I + J, which can record tangency. Functions on a subspace are holomorphic functions modulo its ideal.

**Problem.** Holomorphic germs on the union correspond to pairs of germs that agree modulo the ideal of the intersection.

**How the definition helps.** If f and g agree modulo I + J, write f − g = i + j with i ∈ I and j ∈ J; then f − i = g + j restricts to both, uniquely modulo I ∩ J (our own). For y = 0 and y = x², the ideal (y, x²) tells 0 from x, although both vanish at the origin (our own).

**Wikipedia:** [Complex analytic variety](https://en.wikipedia.org/wiki/Complex_analytic_variety). It says: “Define a sheaf of rings on X by letting 𝒪ₓ be the restriction to X of 𝒪ᵤ/(f₁, …, fₖ)”

**Sources:** none listed.

### Weierstrass norms eliminate coordinates

**Remember:** For a Weierstrass polynomial P, monic with holomorphic lower base coefficients vanishing at 0, the norm of a germ g is the determinant of multiplying by g on functions modulo P.

*True by definition. Confidence: medium.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let P be a Weierstrass polynomial in w, monic with lower coefficients holomorphic on the base and vanishing at the origin. Multiplication by a holomorphic germ g on functions modulo P is a linear map over the base, and its determinant is the norm of g.

**Problem.** Near the origin, the projection of the common zero set of P and g onto the remaining coordinates is the zero set of the norm.

**How the definition helps.** At a base point, multiplication by g modulo P is singular exactly when g vanishes at some root of P above that point, even when roots repeat (our own argument). Weierstrass division gives the basis 1, w, …, w<sup>(d−1)</sup>, so the norm is a holomorphic function on the base. It therefore vanishes exactly on the projection of the common zeros.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “where r = r(z,w) is a polynomial of degree &lt; k.”

**Sources:** none listed.

### Weierstrass polynomials give free quotients

**Remember:** A Weierstrass polynomial of degree d in w is monic in w with holomorphic lower coefficients in the other variables vanishing at the origin.

*True by definition.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Weierstrass polynomial of degree d in w is monic in w. Its lower coefficients are holomorphic germs in the other variables that vanish at the origin.

**Problem.** Let f be a holomorphic germ whose restriction to the w-axis vanishes to finite order d &gt; 0 at the origin. Modulo multiples of f, the powers of w of degrees zero through d − 1 form a basis over germs in the other variables.

**How the definition helps.** Weierstrass preparation writes f as a Weierstrass polynomial of degree d times a unit, so both generate the same ideal (our own proof). Weierstrass division by this monic polynomial gives each germ a unique remainder, a polynomial in w of degree below d. The remainder's coefficients are the unique coordinates in the basis 1, w, …, w<sup>(d−1)</sup>.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “where r = r(z,w) is a polynomial of degree &lt; k.”

**Sources:** none listed.

### Weierstrass preparation makes projections finite

**Remember:** A germ f is regular of order d in w when f(0,…,0,w) vanishes to order d at 0; a degree-d Weierstrass polynomial is monic in w with holomorphic lower base coefficients vanishing at 0.

*Makes the theorem clean to state or prove.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A germ f is regular of order d in w when f(0,…,0,w) has a zero of order d at w = 0. A Weierstrass polynomial of degree d is monic in w, with holomorphic lower coefficients that vanish at the base origin.

**Problem.** Near the origin, the zeros of a germ regular of positive order d in w project finitely onto the other coordinates. Each fiber contains d roots counted with multiplicity.

**How the definition helps.** Weierstrass preparation writes f as a Weierstrass polynomial of degree d times a function without zeros, so both have the same zeros (our own explanation). A monic polynomial of degree d has exactly d roots in each fiber, counted with multiplicity. After shrinking the base, all d roots stay in a small disk, so the projection has compact preimages of compact sets.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “Then there is a neighborhood of origin such that f is uniquely representable in the form f = P · h where P is a Weierstrass polynomial of degree d of w and h(0) ≠ 0.”

**Sources:** none listed.

### Bounded semianalytic sets project subanalytically

**Remember:** A semianalytic set is locally cut out by finitely many real analytic equations and inequalities, and a subanalytic set is locally the projection of a relatively compact one.

*Rules out counterexamples.* MSC 32B20 (Semi-analytic sets, subanalytic sets, and generalizations), 32B25. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A semianalytic set is locally cut out by finitely many real analytic equations and inequalities. A subanalytic set is locally the projection of a relatively compact semianalytic set, one whose closure is compact.

**Problem.** The linear projection of a relatively compact semianalytic subset of Euclidean space is subanalytic.

**How the definition helps.** The given set is itself a relatively compact semianalytic set that projects onto the image, so the image is subanalytic by definition (our own). Without compact closure, projecting {xz = 1, y = sin z} gives a set meeting the x-axis in the points 1/(kπ), which accumulate at 0 (our own). A subanalytic set meets a line in a locally finite union of points and intervals, so that image is not subanalytic (our own).

**Wikipedia:** [Subanalytic set](https://en.wikipedia.org/wiki/Subanalytic_set). It says: “projections of semianalytic sets are in general not semianalytic.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Semianalytic and subanalytic sets (1988)](https://doi.org/10.1007/bf02699126)

### Global subanalyticity gives finite components

**Remember:** A set in ℝⁿ is globally subanalytic if it stays subanalytic even at the boundary of (−1, 1)ⁿ after x ↦ x/√(1 + x²) squeezes each coordinate into (−1, 1).

*Rules out counterexamples.* MSC 32B20 (Semi-analytic sets, subanalytic sets, and generalizations), 32B25. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set in ℝⁿ is globally subanalytic if it stays subanalytic, even at the walls, after x ↦ x/√(1 + x²) squeezes each coordinate into (−1, 1). Subanalytic means locally a projection of a bounded set cut out by finitely many real analytic equations and inequalities.

**Problem.** Every globally subanalytic set has finitely many connected components.

**How the definition helps.** Subanalytic sets have locally finitely many components, so the squeezed set has finitely many near each point of the closed cube (our own). The closed cube is compact, so finitely many such neighborhoods cover it (our own). The integers fail the test, because their squeezed images accumulate at both walls (our own).

**Paper or page:** [On subanalytic geometry](https://arxiv.org/abs/2507.23622v1). It says: “Globally subanalytic sets have only finitely many connected components.”

**Sources:** none listed.

### Reduced spaces cannot detect nilpotents

**Remember:** A complex analytic space is reduced if no nonzero local function has a power equal to zero, and its reduction keeps the points while dividing each local ring by its nilpotents.

*True by definition. Confidence: medium.* MSC 32C15 (Complex spaces), 32B05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A complex analytic space is reduced if it has no nonzero nilpotent local functions, that is, no nonzero function with a power equal to zero. Its reduction keeps the points and divides each local ring by its nilpotents.

**Problem.** Every holomorphic map from a reduced space to a complex analytic space factors uniquely through the target’s reduction.

**How the definition helps.** A holomorphic map pulls a nilpotent function back to a nilpotent function, which is zero on a reduced source (our own). So pullback kills the nilpotents of the target and factors uniquely through the quotient rings of the reduction (our own). These local factorizations agree on overlaps and glue (our own).

**Wikipedia:** [Analytic space](https://en.wikipedia.org/wiki/Analytic_space). It says: “An analytic space is reduced if every local model for the space is defined by a radical sheaf of ideals.”

**Sources:** none listed.

### Universal analytification preserves fiber products

**Remember:** The analytification Xᵃⁿ of a finite-type complex scheme X gives its complex points holomorphic local functions so maps Z → Xᵃⁿ match locally ringed ℂ-maps Z → X for analytic Z.

*True by definition.* MSC 32C15 (Complex spaces), 14A15. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The analytification Xᵃⁿ of a complex scheme X of finite type is its set of complex points with holomorphic local functions. It is fixed by maps into it: for every complex analytic space Z, maps Z → Xᵃⁿ correspond exactly to maps Z → X of locally ringed spaces over ℂ.

**Problem.** Analytification takes a fiber product of complex schemes of finite type to the fiber product of their analytifications.

**How the definition helps.** Both spaces receive the same maps (our own). A map from an analytic space Z to either one is a pair of maps to the two factors that agree over the base. The Yoneda lemma then makes the two spaces canonically isomorphic (our own).

**nLab:** [analytification](https://ncatlab.org/nlab/show/analytification). It says: “For any complex analytic space Z, the morphism of locally ringed spaces Xᵃⁿ → X induces a bijection”

**Sources:** none listed.

### Normality lets bounded functions extend

**Remember:** A reduced complex space is normal when every weakly holomorphic germ, holomorphic on smooth points and locally bounded near singular points, extends holomorphically.

*True by definition. Confidence: medium.* MSC 32C20 (Normal analytic spaces), 32D20. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a reduced complex space, a weakly holomorphic function is holomorphic on the smooth points and locally bounded near the singular points. The space is normal if every weakly holomorphic germ extends holomorphically across its base point.

**Problem.** On a normal complex space, weakly holomorphic functions extend uniquely as holomorphic functions.

**How the definition helps.** The definition gives a holomorphic extension near each point (our own). Two extensions agree on the dense smooth part, hence everywhere because the space is reduced, so they glue to a unique global extension (our own). The analytic normality criterion makes this extension test equivalent to integrally closed local rings (our own).

**Wikipedia:** [Analytic space](https://en.wikipedia.org/wiki/Analytic_space). It says: “An analytic space is normal if every stalk of the structure sheaf is a normal ring (meaning an integrally closed integral domain).”

**Paper or page:** [Grauert-Riemenschneider multiplier ideal sheaves and the (optimal) Briançon-Skoda number](https://arxiv.org/abs/2104.14047v1). It says: “the sheaf of weakly holomorphic functions on X.”

**Sources:** none listed.

### Bott–Chern classes map to both theories

**Remember:** A Bott–Chern class on a complex manifold is a (p, q)-form killed by both ∂ and ∂̄, taken modulo forms ∂∂̄β.

*True by definition.* MSC 32C35 (Analytic sheaves and cohomology groups). arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** On a complex manifold the exterior derivative splits as d = ∂ + ∂̄. A Bott–Chern class is a form of type (p, q), with p holomorphic and q antiholomorphic differentials, killed by both ∂ and ∂̄. Two such forms give the same class when they differ by ∂∂̄β.

**Problem.** Every Bott–Chern class determines a de Rham class, computed with the full derivative, and a Dolbeault class, computed with ∂̄.

**How the definition helps.** A form killed by ∂ and ∂̄ is killed by d and by ∂̄, so it gives a de Rham class and a Dolbeault class. Changing it by ∂∂̄β changes it by d(∂̄β) and by ∂̄(−∂β), which is zero in both groups (our own).

**Wikipedia:** [Bott–Chern cohomology](https://en.wikipedia.org/wiki/Bott%E2%80%93Chern_cohomology). It says: “The theory admits canonical morphisms to de Rham and Dolbeault cohomology and to the related Aeppli cohomology.”

**Sources:** none listed.

### Cartan generators globalize local equations

**Remember:** The ideal sheaf of a closed analytic subset A of a complex manifold consists of the local holomorphic functions vanishing on A.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32C35 (Analytic sheaves and cohomology groups), 32E10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The ideal sheaf of a closed analytic subset A of a complex manifold consists of the local holomorphic functions that vanish on A.

**Problem.** On a Stein manifold, one that embeds properly in some ℂᴺ, every closed analytic subset is the common zero set of a family of global holomorphic functions.

**How the definition helps.** The ideal sheaf is coherent, meaning it has finite local lists of generators and relations. So Cartan’s theorem A gives global functions that generate it at every point, and all of them vanish on A. At a point outside A the ideal sheaf contains the constant 1 (our own). So the global functions generate 1 there, and at least one of them is nonzero there (our own argument).

**Paper or page:** [Deformation of nef adjoint canonical line bundles](https://arxiv.org/abs/2510.23967v1). It says: “Then ℱ is globally generated by its sections”

**Sources:** none listed.

### Coherent ideals algebraize thickened subspaces

**Remember:** A closed analytic subspace is a coherent ideal sheaf of local holomorphic equations with functions modulo it, where coherence means finite local generators for equations and relations.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 32J25, 14F06. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A closed analytic subspace is a coherent ideal sheaf of local holomorphic equations, with functions taken modulo that ideal. So y = 0 and y² = 0 are different subspaces with the same points (our own). Coherent means the equations and their relations have finite local generating lists.

**Problem.** Every closed analytic subspace of a complex projective variety comes from a unique closed algebraic subscheme, even when it has nonzero nilpotent functions.

**How the definition helps.** A subspace is its ideal sheaf, a coherent analytic sheaf, so Serre’s comparison theorem gives a coherent algebraic sheaf with the same analytification. Full faithfulness makes its inclusion into the structure sheaf algebraic, and exactness keeps it injective, so it is an ideal (our own). Exactness also preserves the quotient, which recovers the subspace (our own).

**Paper or page:** [Relative-Hyper GAGA Theorem](https://arxiv.org/abs/2409.01481v3). It says: “For every coherent analytic sheaf 𝒢 on Xₐₙ, there exists a coherent algebraic sheaf ℱ on X such that ℱₐₙ ≃ 𝒢.”

**Sources:**

- [J.-P. Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 1–3](https://www.numdam.org/item/AIF_1956__6__1_0/)

### Conjugation pairs Bott–Chern groups

**Remember:** Bott–Chern cohomology of type (p, q) takes forms with p holomorphic and q antiholomorphic differentials killed by both ∂ and ∂̄, modulo ∂∂̄β.

*True by definition.* MSC 32C35 (Analytic sheaves and cohomology groups). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Bott–Chern cohomology of type (p, q), with p holomorphic and q antiholomorphic differentials, takes forms killed by both ∂ and ∂̄, modulo forms ∂∂̄β.

**Problem.** Complex conjugation gives an antilinear isomorphism between Bott–Chern groups of types (p, q) and (q, p).

**How the definition helps.** Complex conjugation sends type (p, q) to (q, p) and swaps ∂ with ∂̄, so it keeps both closure conditions. It sends ∂∂̄β to ∂̄∂β̄ = −∂∂̄β̄, so it keeps the relation too (our own). Conjugation is antilinear and its own inverse, so it is an antilinear isomorphism (our own).

**Wikipedia:** [Bott–Chern cohomology](https://en.wikipedia.org/wiki/Bott%E2%80%93Chern_cohomology). It says: “Complex conjugation exchanges forms of bidegree (p,q) with forms of bidegree (q,p).”

**Sources:** none listed.

### Dolbeault products are wedge products

**Remember:** Dolbeault cohomology on a complex manifold takes smooth forms with p dzⱼ and q dz̄ₖ differentials killed by ∂̄, modulo forms ∂̄γ.

*True by definition. Confidence: medium.* MSC 32C35 (Analytic sheaves and cohomology groups), 32W05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Dolbeault cohomology of a complex manifold takes smooth forms of type (p,q), with p differentials dzⱼ and q differentials dz̄ₖ, that are killed by ∂̄. Two such forms give the same class when they differ by a form ∂̄γ.

**Problem.** On a complex manifold, Dolbeault classes compute the sheaf cohomology of holomorphic forms. Under this identification the cup product is the wedge product of forms, with the usual graded signs.

**How the definition helps.** Because ∂̄ obeys the graded product rule, a wedge of two ∂̄-closed forms is ∂̄-closed, and it is ∂̄-exact if one factor is (our own). So the wedge product is well defined on classes (our own). The Dolbeault lemma and partitions of unity resolve holomorphic forms by smooth forms, and the wedge product on this resolution computes the cup product (our own).

**nLab:** [Dolbeault theorem](https://ncatlab.org/nlab/show/Dolbeault+theorem). It says: “its Dolbeault cohomology in bi-degree (p,q) is naturally isomorphic to the abelian sheaf cohomology in degree q”

**Sources:** none listed.

### Holomorphic cohomology receives a Hodge projection

**Remember:** A k-form's (0, k) part keeps only terms with no holomorphic dzⱼ, while Hᵏ(X, ℂ) uses smooth forms with d and Hᵏ(X, 𝒪) uses (0, k)-forms with ∂̄.

*True by definition.* MSC 32C35 (Analytic sheaves and cohomology groups), 14F25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a complex manifold X, the (0, k) part of a smooth k-form keeps only its terms with no holomorphic differential dzⱼ. The cohomology Hᵏ(X, ℂ) is computed by smooth forms with d. The cohomology Hᵏ(X, 𝒪) of the sheaf 𝒪 of holomorphic functions is computed by (0, k)-forms with ∂̄.

**Problem.** For a compact Kähler manifold X, the inclusion of the constant sheaf ℂ into 𝒪 induces a map Hᵏ(X,ℂ) → Hᵏ(X,𝒪). This map is the projection of the Hodge decomposition, which splits Hᵏ(X,ℂ) by type, onto the summand H⁰˒ᵏ(X) ≅ Hᵏ(X,𝒪).

**How the definition helps.** Taking the (0, k) part turns d into ∂̄, because d of a term with some dzⱼ still contains a dzⱼ (our own). So under the de Rham and Dolbeault theorems, the inclusion of ℂ into 𝒪 becomes the map that takes the (0, k) part of a form (our own). On a compact Kähler manifold, the Hodge decomposition makes it the projection onto the summand H⁰˒ᵏ(X).

**Paper or page:** [Generic vanishing theorem for Fujiki class C](https://arxiv.org/abs/2309.09738v1). It says: “coincides with the projection Hᵏ(X, ℂ) → H⁰˒ᵏ(X) given by the Hodge decomposition”

**Sources:** none listed.

### Local presentations preserve pullback coherence

**Remember:** A sheaf on a complex analytic space is finitely presented if near every point it is the cokernel of a finite matrix 𝒪ᵖ → 𝒪ⁿ of holomorphic functions.

*True by definition.* MSC 32C35 (Analytic sheaves and cohomology groups). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sheaf on a complex analytic space is finitely presented if near each point it is the cokernel of a finite matrix 𝒪ᵖ → 𝒪ⁿ of holomorphic functions.

**Problem.** The pullback of a finitely presented sheaf along a holomorphic map of complex analytic spaces is finitely presented. By Oka’s theorem, the coherent sheaves are exactly the finitely presented ones, so pullback preserves coherent analytic sheaves (our own).

**How the definition helps.** Pullback is a tensor product, which preserves cokernels (our own argument). So the pulled-back sheaf is the cokernel of the same matrix with its entries composed with the map. That matrix is still finite, so the pullback is finitely presented.

**nLab:** [coherent sheaf](https://ncatlab.org/nlab/show/coherent+sheaf). It says: “finitely presented if there is an exact sequence of the form 𝒪ᵖ → 𝒪ⁿ → ℰ → 0 with p and n finite.”

**Sources:** none listed.

### Properness preserves algebraic global sections

**Remember:** A separated, finite-type complex algebraic variety is proper if its complex points form a compact space in the usual topology.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 14F06. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex algebraic variety, separated and of finite type over ℂ, is proper if its complex points form a compact space in the usual topology.

**Problem.** On a proper complex variety, take a coherent algebraic sheaf, one with finitely many local generators and relations. Every global analytic section of its analytification comes from exactly one global algebraic section.

**How the definition helps.** The proper GAGA comparison theorem gives the bijection on global sections. Compactness is needed: on the affine line, exp(z) is a global analytic function with no algebraic counterpart (our own).

**nLab:** [GAGA](https://ncatlab.org/nlab/show/GAGA). It says: “Typically GAGA-type theorems hold for proper (compact) varieties, but not for non-proper varieties.”

**Sources:**

- [Jean-Pierre Serre, Géométrie algébrique et géométrie analytique (1956)](https://doi.org/10.5802/aif.59)

### Properness preserves higher sheaf cohomology

**Remember:** A complex algebraic variety is proper when its complex points form a compact space in the usual topology.

*Rules out counterexamples.* MSC 32C35 (Analytic sheaves and cohomology groups), 14F06. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex algebraic variety is proper if its complex points form a compact space in the usual topology.

**Problem.** On a proper complex algebraic variety, analytification preserves every positive-degree cohomology group of a coherent algebraic sheaf.

**How the definition helps.** The comparison theorem for proper varieties gives the isomorphism in every degree. Compactness removes examples like the punctured plane ℂ² ∖ {0}, covered by the sets x ≠ 0 and y ≠ 0 (our own example). There exp(1/(xy)) gives an analytic class with infinitely many terms having both exponents negative, which no algebraic class matches (our own).

**Paper or page:** [Relative-Hyper GAGA Theorem](https://arxiv.org/abs/2409.01481v3). It says: “For every ℱ ∈ Cohₐₗɡ(X), there is an isomorphism H\*(X, ℱ) ≃ H\*(Xₐₙ, ℱₐₙ).”

**Sources:**

- [J.-P. Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 1–3](https://www.numdam.org/item/AIF_1956__6__1_0/)
- [Michèle Raynaud, Géométrie algébrique et géométrie analytique, SGA 1, Exposé XII, §4](https://grothendiecksga.com/read/sga1/fr/XII.html)

### Stein overlaps justify Čech cohomology

**Remember:** A complex manifold is Stein if it embeds as a closed complex submanifold of some ℂᴺ, and a Stein cover is an open cover whose nonempty finite intersections are Stein.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 32Q28. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold is Stein if it embeds as a closed complex submanifold of some ℂᴺ. A Stein cover of a complex manifold is an open cover in which every nonempty finite intersection is Stein.

**Problem.** For a coherent analytic sheaf on a complex manifold, the Čech cohomology of a Stein cover equals the sheaf cohomology.

**How the definition helps.** By Cartan’s theorem B, a coherent analytic sheaf has no higher cohomology on a Stein manifold, hence on each finite intersection of the cover. Leray’s theorem says that Čech cohomology of a cover computes sheaf cohomology when the sheaf has no higher cohomology on any finite intersection.

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the positive-degree abelian sheaf cohomology with values in any analytic coherent sheaf on any Stein manifold vanishes”

**Sources:** none listed.

### Stein vanishing lifts sections

**Remember:** For a closed analytic subspace Y with ideal sheaf I, the restriction of an analytic module F to Y is the quotient F/IF.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 32E10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a closed analytic subspace Y with ideal sheaf I, the restriction of an analytic module F to Y is the quotient F/IF.

**Problem.** On a Stein manifold, every global section of the restriction of a coherent analytic sheaf to a closed analytic subspace extends to the manifold.

**How the definition helps.** The sequence 0 → IF → F → F/IF → 0 is exact (our own). By its long exact cohomology sequence, a global section of F/IF lifts to F when H¹(X, IF) vanishes (our own argument). IF is coherent, so Cartan’s theorem B makes this group vanish on a Stein manifold.

**nLab:** [Cartan theorem B](https://ncatlab.org/nlab/show/Cartan+theorem+B). It says: “On a Stein manifold Σ and for A an analytic coherent sheaf on Σ then all the positive-degree abelian sheaf cohomology groups of Σ with coefficients in A vanish”

**Sources:** none listed.

### Analytic polyhedra supply boundary poles

**Remember:** Given holomorphic functions f₁, …, fₖ on open D ⊂ ℂⁿ, the set where every \|fⱼ\| &lt; 1 is an analytic polyhedron if its closure is compact in D.

*True by definition.* MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f₁, …, fₖ be holomorphic functions on an open set D of ℂⁿ. The set where every \|fⱼ\| &lt; 1 is an analytic polyhedron if its closure is a compact subset of D.

**Problem.** Each connected component of an analytic polyhedron is a domain of holomorphy. That is, its holomorphic functions have no common holomorphic extension across any part of its boundary.

**How the definition helps.** At each boundary point p some \|fⱼ(p)\| = 1, so 1/(fⱼ − fⱼ(p)) is holomorphic inside and blows up at p (our own). So each boundary point p of a component carries a holomorphic function on the component that is unbounded near p. Our own proof uses these functions to block a common extension across any piece of the boundary.

**Wikipedia:** [Analytic polyhedron](https://en.wikipedia.org/wiki/Analytic_polyhedron). It says: “Every analytic polyhedron is a domain of holomorphy and it is thus pseudo-convex.”

**Sources:** none listed.

### Boundary distance handles increasing unions

**Remember:** A domain D ≠ ℂⁿ passes the distance test if −log of the distance to its complement is plurisubharmonic, meaning subharmonic on every complex line.

*True by definition.* MSC 32D05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain D other than ℂⁿ passes the distance test if −log of the distance to its complement is plurisubharmonic. Plurisubharmonic means subharmonic on every complex line.

**Problem.** An increasing union of domains of holomorphy in ℂⁿ is a domain of holomorphy. A domain of holomorphy is one whose holomorphic functions have no common holomorphic extension across its boundary.

**How the definition helps.** Domains of holomorphy are exactly ℂⁿ and the domains that pass the distance test, so test a union other than ℂⁿ (our own). When the domain grows, its distances grow, so −log of the distance falls (our own). The distances increase to the distance for the union, because each closed ball in the union eventually lies in one domain. So −log of the distance decreases to a finite limit, and such limits keep plurisubharmonicity (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “is an ascending sequence of domains of holomorphy, then their union”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Common extension excludes compact holes

**Remember:** A domain of holomorphy has no common extension patch: a connected open U ⊄ D with a nonempty open part V ⊂ U ∩ D from which every holomorphic function on D extends to U.

*Rules out counterexamples.* MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain of holomorphy has no common extension patch. Such a patch is a connected open set U, not inside the domain, with a fixed nonempty open part inside the domain. Every holomorphic function on the domain extends from that part to U.

**Problem.** In ℂⁿ with n ≥ 2, deleting a nonempty compact subset from a domain never leaves a domain of holomorphy if the remainder is connected.

**How the definition helps.** By Hartogs’s extension theorem, every holomorphic function on the remainder extends to the original domain. So a small ball around a boundary point of the hole is a common extension patch, which the definition forbids (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “any function holomorphic on U ∖ K can be analytically continued to U”

**Sources:** none listed.

### Holomorphic convexity preserves products

**Remember:** The holomorphic hull of a compact set K in a domain D ⊂ ℂⁿ consists of all x ∈ D with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every holomorphic function f on D.

*True by definition.* MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a compact set in a domain D of ℂⁿ. Its holomorphic hull is the set of x in D with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every holomorphic f on D.

**Problem.** The product of two domains of holomorphy is a domain of holomorphy. A domain of holomorphy is one whose holomorphic functions have no common holomorphic extension across its boundary.

**How the definition helps.** A function of one factor is holomorphic on the product, so the hull of K lies in the product of the hulls of its projections. By the Cartan–Thullen theorem, a domain is a domain of holomorphy exactly when every compact set has a compact holomorphic hull (our own). So the hulls of the projections are compact, and the hull of K is a closed subset of their product, hence compact (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “Ω₁ × Ω₂ is a domain of holomorphy.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Holomorphic hulls preserve boundary distance

**Remember:** For compact K in a domain D ⊂ ℂⁿ, the holomorphic hull of K is the points x ∈ D where \|f(x)\| ≤ max<sub>K</sub> \|f\| for all holomorphic functions f on D.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a compact set in a domain D of ℂⁿ. Its holomorphic hull is the set of x in D with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every holomorphic f on D.

**Problem.** In a proper domain of holomorphy, a nonempty compact set and its holomorphic hull have equal distances to the boundary in the maximum norm.

**How the definition helps.** Derivatives of holomorphic functions are holomorphic, so hull points obey the same bound for every derivative (our own). Cauchy estimates on K bound every derivative, and the hull inherits these bounds. So at each hull point every Taylor series converges on the polydisk of radius r, for any r below the distance from K to the boundary. If that polydisk left the domain, every function would extend across the boundary, which a domain of holomorphy forbids (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “The equivalence of 1, 2, 3 is the Cartan–Thullen theorem.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Logarithmic nonconvexity forces holomorphic extension

**Remember:** A complete Reinhardt domain D contains every w with \|wⱼ\| ≤ \|zⱼ\| whenever z ∈ D, and its logarithmic image is all (log\|z₁\|, …, log\|zₙ\|) from points of D with no zero coordinate.

*Rules out counterexamples.* MSC 32D05 (Domains of holomorphy), 32A05. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A complete Reinhardt domain D contains, with each point z, every point w with \|wⱼ\| ≤ \|zⱼ\| for all j. Its logarithmic image is the set of vectors (log\|z₁\|, …, log\|zₙ\|) for points of D with no zero coordinate.

**Problem.** A complete Reinhardt domain with a nonconvex logarithmic image cannot be a domain of holomorphy.

**How the definition helps.** By Cauchy’s formula on products of circles, every holomorphic function on D is one power series about 0 converging on D. Its convergence set has convex logarithmic image by Hölder’s inequality, so every function extends to the domain over the convex hull (our own). A nonconvex image makes this domain strictly larger, so D is not a domain of holomorphy.

**Wikipedia:** [Function of several complex variables](https://en.wikipedia.org/wiki/Function_of_several_complex_variables). It says: “is a logarithmically convex Reinhardt domain with centre a = 0.”

**Sources:** none listed.

### Nonextendable functions are generic

**Remember:** D is a domain of holomorphy when for every ball B meeting its boundary and nonempty open V ⊂ B ∩ D, some holomorphic function on D does not extend from V to B.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain of holomorphy D has no common extension across its boundary. For each ball B meeting the boundary and each nonempty open V in B ∩ D, some holomorphic function on D does not extend from V to B.

**Problem.** On a domain of holomorphy, functions with no local holomorphic extension form a dense countable intersection of open sets for uniform convergence on compact subsets.

**How the definition helps.** For each ball and open set, the functions that extend form a proper subspace, because some function does not extend. With countably many rational balls and integer bounds on the extension, each such set is closed with empty interior by Montel’s theorem (our own). Baire’s theorem makes the complement of their union a dense countable intersection of open sets.

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “There exists a function holomorphic on Ω that cannot be analytically continued beyond Ω.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Riemann domains allow multiple sheets

**Remember:** A Riemann domain over ℂⁿ is a connected complex manifold with a locally biholomorphic map to ℂⁿ, allowing several points on different sheets over the same point of ℂⁿ.

*Makes the theorem clean to state or prove.* MSC 32D10 (Envelopes of holomorphy), 32D26. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riemann domain over ℂⁿ is a connected complex manifold with a holomorphic map to ℂⁿ that is locally biholomorphic. Unlike a subset of ℂⁿ, it can have several points, on different sheets, over the same point of ℂⁿ.

**Problem.** Every domain in ℂⁿ has an envelope of holomorphy, the largest Riemann domain to which all its holomorphic functions continue. This envelope can have several points over the same point of ℂⁿ.

**How the definition helps.** Several sheets let continuations of one function take different values over the same point, so the envelope must be a Riemann domain rather than a subset (our own). Hazra and Porten construct a domain whose envelope has several sheets above a circle. The existence proof glues all continuations into such a space and checks that it is Hausdorff (our own).

**Paper or page:** [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1). It says: “the envelope of holomorphy of D=X+iBᵣ universally covers a circle T⊂ℝ²∖X.”

**Sources:**

- [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1)

### Tube envelopes fill convex hulls

**Remember:** The tube over a connected open set B ⊂ ℝⁿ is B + iℝⁿ, all points with real part in B and arbitrary imaginary part.

*Rules out counterexamples.* MSC 32D10 (Envelopes of holomorphy), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The tube over a connected open set B in ℝⁿ is B + iℝⁿ: all points whose real part lies in B, with any imaginary part.

**Problem.** Every holomorphic function on a tube domain extends to the tube over the convex hull of its real base. This larger tube is its envelope of holomorphy, the largest space of common continuation.

**How the definition helps.** Bochner’s tube theorem extends every holomorphic function on the tube to the tube over the convex hull of B. A convex tube is a domain of holomorphy, so no larger continuation exists (our own). The full imaginary directions matter (our own): Hazra and Porten give a truncated tube whose envelope has several sheets above a circle.

**Wikipedia:** [Bochner's tube theorem](https://en.wikipedia.org/wiki/Bochner%27s_tube_theorem). It says: “every function holomorphic on a tube domain in ℂⁿ can be extended to the convex hull of this domain.”

**Paper or page:** [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1). It says: “the envelope of holomorphy of D=X+iBᵣ universally covers a circle T⊂ℝ²∖X.”

**Sources:**

- [Bochner, Analytic and Meromorphic Continuation by Means of Green’s Formula (1943)](https://doi.org/10.2307/1969103)

### Pseudoconvexity excludes shell extension failures

**Remember:** A domain is pseudoconvex if it has a continuous plurisubharmonic exhaustion, subharmonic on every complex line with relatively compact sublevel sets.

*Rules out counterexamples.* MSC 32D15 (Continuation of analytic objects in several complex variables), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain is pseudoconvex if it has a continuous plurisubharmonic exhaustion: a function, subharmonic on every complex line, whose sublevel sets are relatively compact.

**Problem.** In a bounded pseudoconvex domain in ℂⁿ, take a weight exp(−φ) with φ plurisubharmonic. Every holomorphic function on a hyperplane slice that is square-integrable for this weight extends holomorphically with finite weighted norm.

**How the definition helps.** The Ohsawa–Takegoshi theorem solves the weighted ∂̄-equation on the sublevel sets of the exhaustion and gives the extension. Without pseudoconvexity it fails: on the shell 1 &lt; \|z\| &lt; 2 in ℂ², the function 1/z₂ on the slice z₁ = 0 is square-integrable (our own). It cannot extend, because Hartogs’s theorem would fill the hole and make 1/z₂ holomorphic on a disc (our own).

**Paper or page:** [A Hilbert Bundles Description of Complex Brunn-Minkowski Theory](https://arxiv.org/abs/2305.07476v1). It says: “Let Ω be a pseudoconvex domain in ℂⁿ”

**Sources:**

- [T. Ohsawa and K. Takegoshi, On the extension of L² holomorphic functions (1987)](https://doi.org/10.1007/BF01166457)

### Compact support simplifies Hartogs extension

**Remember:** The first compactly supported Dolbeault group of ℂⁿ consists of smooth compactly supported ∂̄-closed (0,1)-forms modulo ∂̄u for smooth compactly supported u.

*Makes the theorem clean to state or prove.* MSC 32D20 (Removable singularities in several complex variables), 32W05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The first compactly supported Dolbeault group of ℂⁿ consists of smooth compactly supported ∂̄-closed (0,1)-forms ω, modulo ∂̄u for smooth compactly supported u. When it vanishes, every such ω equals ∂̄u for a u that is zero far away (our own).

**Problem.** Let n ≥ 2 and let K be a compact subset of a domain D in ℂⁿ with D ∖ K connected. Every holomorphic function on D ∖ K extends holomorphically to D.

**How the definition helps.** Multiply f by a cutoff χ that is zero near K and one off a compact neighborhood of K; then ω = ∂̄(χf) is a compactly supported closed (0,1)-form (our own). For n ≥ 2 the group vanishes, so ω = ∂̄u with u compactly supported, holomorphic off the support of ω and zero on its unbounded part (our own). Then χf − u is holomorphic on D and equals f on an open set, so it extends f by the identity theorem (our own).

**Wikipedia:** [Hartogs's extension theorem](https://en.wikipedia.org/wiki/Hartogs%27s_extension_theorem). It says: “there exists a smooth and compactly supported function η on ℂⁿ with ∂̄η = ω.”

**Sources:**

- [Ehrenpreis, A new proof and an extension of Hartog’s theorem (1961)](https://doi.org/10.1090/s0002-9904-1961-10661-7)

### Stein acyclicity survives finite maps

**Remember:** Here a complex space is Stein if every coherent analytic sheaf, one with finite local presentations, has zero cohomology in all positive degrees.

*True by definition. Confidence: medium.* MSC 32E10 (Stein spaces). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Here a complex space is Stein if every coherent analytic sheaf on it has zero cohomology in all positive degrees. A coherent analytic sheaf is one with finite local presentations.

**Problem.** The source of a finite holomorphic map to a Stein space is Stein. Here finite means proper with finite fibers.

**How the definition helps.** A finite map has a coherent direct image, by the finite mapping theorem, and no higher direct images, so cohomology upstairs equals cohomology downstairs (our own). Downstairs it vanishes because the target is Stein, so the source passes the test (our own). By Cartan’s criterion, this vanishing test agrees with the usual definition of a Stein space (our own).

**nLab:** [Cartan theorem B](https://ncatlab.org/nlab/show/Cartan+theorem+B). It says: “all the positive-degree abelian sheaf cohomology groups of Σ with coefficients in A vanish”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)

### Tangencies require more than values

**Remember:** The analytic intersection of closed analytic subspaces with ideal sheaves I and J has ideal I + J, and functions agree on it when local representatives differ by I + J.

*Rules out counterexamples.* MSC 32E10 (Stein spaces). arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Two closed analytic subspaces with ideal sheaves I and J meet in the analytic intersection, whose ideal is I + J. Two functions agree on it when their local representatives differ by an element of I + J.

**Problem.** Two holomorphic functions on closed analytic subspaces of a Stein space extend to one global function exactly when their restrictions to the analytic intersection agree.

**How the definition helps.** Agreement modulo I + J is exactly what lets two functions glue to one function on the union, whose ideal is I ∩ J (our own). Cartan’s theorem B then extends that function to the whole Stein space (our own). On y = 0 and y = x², the functions 0 and x agree at the origin but not modulo (y, x²), so they do not glue (our own).

**Paper or page:** [Stein spaces and Stein algebras](https://arxiv.org/abs/2410.05521v1). It says: “Let S be a complex space. Let S₁ and S₂ be closed complex subspaces of S. Set T:=S₁∩S₂. The following diagram of sheaves on S is exact:”

**Sources:**

- [Olivier Benoist, Stein spaces and Stein algebras (2026)](https://doi.org/10.4064/ba260107-1-3)

### Polynomial convexity excludes circle obstructions

**Remember:** A compact set K ⊂ ℂⁿ is polynomially convex when each outside point z has a polynomial p with \|p(z)\| &gt; max<sub>K</sub> \|p\|.

*Rules out counterexamples.* MSC 32E20 (Polynomial convexity, rational convexity, meromorphic convexity in several complex variables), 32E30. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact set K in ℂⁿ is polynomially convex if for each point z outside K some polynomial p has \|p(z)\| &gt; max<sub>K</sub> \|p\|.

**Problem.** Every function holomorphic near a polynomially convex compact set in ℂⁿ can be approximated there uniformly by polynomials.

**How the definition helps.** The Oka–Weil theorem gives polynomial approximation on polynomially convex sets (our own). The condition removes the unit circle, whose polynomial hull is the closed disc by the maximum principle (our own). On the circle 1/z is no uniform limit of polynomials, since its integral is 2πi and theirs is zero (our own).

**Wikipedia:** [Oka–Weil theorem](https://en.wikipedia.org/wiki/Oka%E2%80%93Weil_theorem). It says: “every holomorphic function in an open neighborhood of K can be approximated uniformly on K”

**Sources:** none listed.

### Retractions preserve extension norms

**Remember:** A holomorphic retract V is fixed by a holomorphic bidisk self-map onto V, and V is relatively polynomially convex when each bidisk point z ∉ V has a polynomial p with \|p(z)\| &gt; sup<sub>V</sub> \|p\|.

*Makes the theorem clean to state or prove.* MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32H02. arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A holomorphic retract of the bidisk is the image V of a holomorphic map r from the bidisk to itself that fixes each point of V. The set V is relatively polynomially convex when each point of the bidisk outside V has a polynomial whose modulus there exceeds its supremum on V.

**Problem.** Let V be a nonempty relatively polynomially convex subset of the bidisk 𝔻². Every polynomial restricted to V extends to a holomorphic function on 𝔻² with the same supremum norm exactly when V is a holomorphic retract.

**How the definition helps.** If r is a retraction, p ∘ r extends p from V and takes only values that p takes on V, so the norm is unchanged (our own). Agler and McCarthy prove the hard converse, building a retraction from norm-preserving extensions.

**Paper or page:** [Norm Preserving Extensions of Holomorphic Functions Defined on Varieties in ℂⁿ](https://arxiv.org/abs/2204.08517v1). It says: “Let V be a nonempty relatively polynomially convex subset of 𝔻². Every polynomial has a norm preserving extension to 𝔻² if and only if V is a holomorphic retract of 𝔻².”

**Sources:**

- [Agler and McCarthy, Norm preserving extensions of holomorphic functions from subvarieties of the bidisk (2003)](https://doi.org/10.4007/annals.2003.157.289)

### Runge approximation composes

**Remember:** A Stein open U of a Stein space X is Runge in X when holomorphic functions on X approximate each holomorphic function on U uniformly on compact subsets of U.

*True by definition.* MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Stein open subset U of a Stein space X is Runge in X if holomorphic functions on X approximate every holomorphic function on U. The approximation is uniform on each compact subset of U.

**Problem.** If V is Runge in U and U is Runge in X, then V is Runge in X.

**How the definition helps.** Approximate a function on V by one on U, then that one by one on X, on the same compact set; the errors add (our own).

**Paper or page:** [Étale cohomology of algebraic varieties over Stein compacta](https://arxiv.org/abs/2305.06054v3). It says: “The image of the restriction map 𝒪(S) → 𝒪(Ω) is dense, and Ω is Stein.”

**Sources:**

- [Olivier Benoist, Étale cohomology of algebraic varieties over Stein compacta (2025)](https://doi.org/10.1007/s00222-025-01323-2)

### Runge chains stay Stein

**Remember:** A Stein open U of a Stein space X is Runge in X when holomorphic functions on X approximate every holomorphic function on U uniformly on compact subsets of U.

*Makes the theorem clean to state or prove.* MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32Q28, 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Stein open subset U of a Stein space X is Runge in X if holomorphic functions on X approximate every holomorphic function on U. The approximation is uniform on each compact subset of U.

**Problem.** An increasing countable union of Stein manifolds is Stein if each open inclusion is Runge.

**How the definition helps.** Runge inclusions let a function on one stage be approximated by functions on later stages, and with summable errors the limit is holomorphic on the whole union (our own). So global functions on the union still separate points, and the hull of each compact set stays compact (our own). These two properties characterize Stein manifolds (our own).

**Paper or page:** [Étale cohomology of algebraic varieties over Stein compacta](https://arxiv.org/abs/2305.06054v3). It says: “The image of the restriction map 𝒪(S) → 𝒪(Ω) is dense, and Ω is Stein.”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)
- [Olivier Benoist, Étale cohomology of algebraic varieties over Stein compacta (2025)](https://doi.org/10.1007/s00222-025-01323-2)

### Pseudoconvexity turns the domain of holomorphy problem into a local test

**Remember:** A domain G ⊂ ℂⁿ is pseudoconvex when it has a continuous exhaustion function with relatively compact sublevel sets that is subharmonic on every complex line.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32E40 (The Levi problem), 32U05, 32U10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain G in ℂⁿ is pseudoconvex if it has a continuous exhaustion function, one with relatively compact sublevel sets, that is subharmonic on every complex line.

**Problem.** A domain in ℂⁿ is a domain of holomorphy, one carrying a holomorphic function that cannot be continued beyond it, exactly when it is pseudoconvex.

**How the definition helps.** Being a domain of holomorphy is a global property, while pseudoconvexity can be checked near each boundary point (our own). On a domain of holomorphy, −log of the distance to the boundary is subharmonic on every complex line, which gives the easy direction. The converse is the Levi problem, solved by Oka and later by Hörmander’s L² methods (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity), [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy), [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “Pseudoconvex sets are important, as they allow for classification of domains of holomorphy.”

**Sources:**

- [H. Grauert, On Levi's Problem and the Imbedding of Real-Analytic Manifolds, Annals of Mathematics 68 (1958)](https://doi.org/10.2307/1970257)
- [K. Oka, Sur les fonctions analytiques de plusieurs variables VI. Domaines pseudoconvexes, Tohoku Mathematical Journal 49 (1942)](https://www.nara-wu.ac.jp/aic/gdb/nwugdb/oka/ko_ron/f/n06/p001.html)

### Averaging discs gives convex balls

**Remember:** The Lempert function infimizes unit-disc hyperbolic distance from a to b over holomorphic discs f(a) = x, f(b) = y; the Kobayashi distance is the largest pseudodistance ≤ it.

*Makes the theorem clean to state or prove.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lempert function of a domain at (x, y) is the infimum of the hyperbolic distance from a to b in the unit disc. The infimum runs over holomorphic discs f, maps from the unit disc into the domain, with f(a) = x and f(b) = y. The Kobayashi distance is the largest pseudodistance that is at most the Lempert function.

**Problem.** Every Kobayashi ball in a bounded convex domain is Euclidean convex.

**How the definition helps.** Discs into a convex domain can be averaged point by point, and there Lempert’s theorem makes the Kobayashi distance equal the Lempert function (our own). Join the center c to two points of the ball by discs f and g that reach them within the radius (our own). Reparametrize so that f(0) = g(0) = c and both reach their endpoints at the same parameter. Then any convex combination of f and g is a disc of the same cost, which bounds the Lempert function at the combined point (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “the Kobayashi pseudometric dₓ is defined as the largest pseudometric on X”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, Proposition 2.3.46 (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)
- [László Lempert, La métrique de Kobayashi et la représentation des domaines sur la boule, Theorem 1 (1981)](https://www.numdam.org/item/BSMF_1981__109__427_0/)

### Bergman length dominates Carathéodory length

**Remember:** On a bounded domain, Bergman kernel K(·, z) reproduces L² holomorphic f(z), and Bergman length of v at z is sup \|df(z)v\|/√K(z, z) over holomorphic f of L² norm 1 with f(z) = 0.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a bounded domain, the Bergman kernel K(·,z) is the square-integrable holomorphic function whose inner product with each such f gives f(z). The Bergman length of a tangent vector v at z is the supremum of \|df(z)v\|/√K(z,z). The supremum runs over holomorphic f of L² norm 1 with f(z) = 0.

**Problem.** On a bounded domain, Bergman length dominates Carathéodory length, the supremum of \|dh(z)v\| over holomorphic maps h into the unit disc with h(z) = 0.

**How the definition helps.** For a disc map h with h(z) = 0, the function hK(·,z)/√K(z,z) has norm at most 1 and vanishes at z. Its derivative applied to v is dh(z)v·√K(z,z), which gives the bound (our own). That this supremum is the usual metric from log K(z,z) is a separate kernel computation (our own).

**Paper or page:** [Local Rigidity of the Bergman Metric and of the Kähler Carathéodory Metric](https://arxiv.org/abs/2408.09572v2). It says: “BΩ(z, v) ≥ CΩ(z, v)”

**Sources:** none listed.

### Carathéodory distance ignores analytic holes

**Remember:** The Carathéodory pseudodistance between two points of a complex manifold is the supremum of hyperbolic distances between their images under holomorphic maps into the unit disc.

*Rules out counterexamples.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Carathéodory pseudodistance between two points of a complex manifold is a supremum over test maps, the holomorphic maps from the manifold into the unit disc. It is the supremum of the hyperbolic distances between the images of the two points.

**Problem.** Removing a proper closed analytic subset from a connected complex manifold leaves the Carathéodory pseudodistance unchanged on the remaining points.

**How the definition helps.** Every test map on the complement is bounded, so Riemann’s extension theorem extends it across the proper closed analytic subset (our own). The maximum principle keeps the values of the extension in the open disc (our own). So both spaces have the same tests and the same supremum. A hole that is not analytic can change it: removing \|z₁\| ≤ 1 from ℂ² gives the bounded test 1/z₁.

**Wikipedia:** [Carathéodory metric](https://en.wikipedia.org/wiki/Carath%C3%A9odory_metric). It says: “d(x, y) = sup { ρ(f(x), f(y)) \| f : B → Δ is holomorphic }.”

**Sources:** none listed.

### Carathéodory distance solves two-point interpolation

**Remember:** The Carathéodory pseudodistance between two points of a domain is the supremum of Poincaré distances between their images under holomorphic maps into the unit disc.

*Makes the theorem clean to state or prove.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Carathéodory pseudodistance between two points of a domain is the supremum of the Poincaré (hyperbolic) distance between their images under holomorphic maps into the unit disc.

**Problem.** A holomorphic map can take two distinct domain points to prescribed disc values exactly when their Poincaré distance is at most the source Carathéodory pseudodistance.

**How the definition helps.** By definition no map separates the two points more than the supremum. Montel’s theorem gives a map attaining it, and multiplying it by constants of modulus at most one gives every smaller separation (our own). Disc automorphisms then move the two images to the prescribed values (our own).

**Paper or page:** [Pick interpolation and invariant functions](https://arxiv.org/abs/2309.04796). It says: “For two distinct points $z<sub>1</sub>,z<sub>2</sub>\\in \\Omega $ we have \\begin{align}  \\mathscr {D}\_\\Omega (z<sub>1</sub>,z<sub>2</sub>)=\\mathscr {D}<sub>2</sub>=\\mathbb {D}<sup>2</sup> <sub>c<sup>\*\_\\Omega</sup> (z<sub>1</sub>,z<sub>2</sub>)</sub>. \\end{align}”

**Sources:**

- [Pick interpolation and invariant functions, Theorem 2.3](https://arxiv.org/abs/2309.04796)

### Compactness collapses Carathéodory distance

**Remember:** The Carathéodory pseudodistance between two points of a complex manifold is the supremum of their hyperbolic distances under holomorphic maps into the unit disc.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Carathéodory pseudodistance between two points of a complex manifold is the supremum of their hyperbolic distances after mapping by holomorphic maps into the unit disc.

**Problem.** On every connected compact complex manifold the Carathéodory pseudodistance vanishes identically. This holds even on a Kobayashi hyperbolic manifold, one whose Kobayashi pseudodistance, built from chains of holomorphic discs, separates points.

**How the definition helps.** On a connected compact manifold every holomorphic map into the disc is constant, by the maximum modulus principle, so every distance in the supremum is zero. A compact Riemann surface of genus at least two is still Kobayashi hyperbolic, since its universal cover is the disc (our own).

**Wikipedia:** [Carathéodory metric](https://en.wikipedia.org/wiki/Carath%C3%A9odory_metric). It says: “d(x, y) = sup { ρ(f(x), f(y)) \| f : B → Δ is holomorphic }.”

**Sources:** none listed.

### Disk chains lift through coverings

**Remember:** The Kobayashi pseudodistance from x to y infimizes the sum of hyperbolic distances between chosen preimages along chains of holomorphic unit disks linking x to y.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32D26. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Kobayashi pseudodistance from x to y is the infimum of the total cost of chains of holomorphic disks from x to y. Each link is a holomorphic map from the unit disk through two consecutive points, costing the hyperbolic distance between their chosen preimages.

**Problem.** For a holomorphic covering map between connected complex manifolds, fix a lift of the starting point. The Kobayashi distance downstairs equals the infimum of the distances from this lift to all lifts of the endpoint.

**How the definition helps.** Each disk lifts through the covering with the same cost, because the unit disk is simply connected (our own). Lifting link after link turns a chain downstairs into a chain upstairs from the fixed lift to some lift of the endpoint (our own). Projecting a chain upstairs gives a chain downstairs of the same cost, which gives the other inequality (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “A complex space is Kobayashi hyperbolic if and only if its universal covering space is Kobayashi hyperbolic.”

**Sources:** none listed.

### Disk chains restore triangle inequalities

**Remember:** The Lempert function infimizes single-link hyperbolic preimage distance over holomorphic unit disks, and the Kobayashi pseudodistance infimizes total costs of finite link chains.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A link is a holomorphic map from the unit disk through two points, costing the hyperbolic distance between their chosen preimages. The Lempert function is the infimum of the costs of single links. The Kobayashi pseudodistance is the infimum of the total costs of finite chains of links.

**Problem.** The Kobayashi pseudodistance always satisfies the triangle inequality. The single disk Lempert function can fail it.

**How the definition helps.** A chain from x to y followed by a chain from y to z is a chain from x to z, so infima obey the triangle inequality (our own). One link cannot always do the work of two, so the Lempert function can fail it (our own). Lempert’s theorem shows that the two agree on bounded convex domains (our own).

**Paper or page:** [Quasi Triangle Inequality for the Lempert function](https://arxiv.org/abs/2503.19754v2). It says: “The (unbounded version of the) Lempert function l<sub>D</sub> on a domain D⊂ℂᵈ does not usually satisfy the triangle inequality”

**Sources:**

- [Quasi Triangle Inequality for the Lempert function](https://arxiv.org/abs/2503.19754v2)
- [Lempert, La métrique de Kobayashi et la représentation des domaines sur la boule (1981)](https://doi.org/10.24033/bsmf.1948)

### One exact distance certifies geodesics

**Remember:** A holomorphic disc φ is a Carathéodory geodesic when Carathéodory distance between φ(w) and φ(z) equals Poincaré distance between w and z for all w, z.

*Makes the theorem clean to state or prove.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A holomorphic map φ from the unit disc into a domain is a Carathéodory geodesic if it keeps every distance. That is, for all w and z, the Carathéodory distance between φ(w) and φ(z) equals the Poincaré distance between w and z. The Carathéodory distance between two points is the supremum of the Poincaré distances between their images under holomorphic maps into the disc (our own).

**Problem.** A holomorphic map from the unit disc into a domain in ℂⁿ is a Carathéodory geodesic if it keeps the distance of one pair of distinct points.

**How the definition helps.** Montel’s theorem gives a holomorphic map f into the disc that attains the Carathéodory distance at the given pair (our own). Then f ∘ φ maps the disc to itself and preserves one distance, so Schwarz–Pick makes it an automorphism. An automorphism keeps Poincaré distances, so f shows that the Carathéodory distance between φ(w) and φ(z) is at least the Poincaré distance between w and z. Schwarz–Pick gives the reverse inequality, so φ keeps every distance (our own).

**Wikipedia:** [Complex geodesic](https://en.wikipedia.org/wiki/Complex_geodesic). It says: “d(f(w), f(z)) = ρ(w, z) for all points w and z in Δ.”

**Sources:** none listed.

### Projective evaluation makes Bergman metrics Kähler

**Remember:** The Bergman metric on a bounded domain in ℂⁿ pulls back the Fubini–Study Kähler metric along the map sending z to the line of evaluation at z on the L² holomorphic Bergman space.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Bergman space of a bounded domain in ℂⁿ consists of its square-integrable holomorphic functions. Sending a point z to the line spanned by evaluation at z is a holomorphic map into the projective space of the dual space. The Bergman metric is the pullback along this map of the Fubini–Study metric, the standard Kähler metric of projective space.

**Problem.** On a bounded domain in ℂⁿ the Bergman metric is a Kähler metric, a Hermitian metric whose associated two-form is closed.

**How the definition helps.** Pulling back a closed positive form along a holomorphic map keeps it closed, and keeps it positive when the derivative is injective. On a bounded domain, the constant and coordinate functions lie in the Bergman space, so evaluation detects every tangent direction (our own). The norm of evaluation at z is √K(z,z) for the Bergman kernel K, so the form has the usual potential log K(z,z) (our own).

**Wikipedia:** [Bergman metric](https://en.wikipedia.org/wiki/Bergman_metric). It says: “The Bergman metric is in fact a positive definite matrix at each point if G is a bounded domain.”

**Sources:**

- [Kobayashi, Geometry of bounded domains (1959)](https://doi.org/10.1090/s0002-9947-1959-0112162-5)

### Tautness gives extremal discs

**Remember:** X is taut if holomorphic disc sequences have subsequences converging locally uniformly or leaving compact sets; Kobayashi length of v at x infimizes \|a\| with f(0) = x, a f′(0) = v.

*Makes the theorem clean to state or prove.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex manifold X is taut if every sequence of holomorphic maps from the unit disc into X has a subsequence that converges locally uniformly or leaves every compact set. The Kobayashi length of a vector v at x is the infimum of \|a\| over discs f with f(0) = x and a f′(0) = v.

**Problem.** On a taut complex manifold every infinitesimal Kobayashi length is realized by a holomorphic disc and a scalar.

**How the definition helps.** Discs with f(0) = x cannot leave every compact set, so tautness gives a locally uniformly convergent subsequence of near-optimal discs. Their scalars are bounded, so they converge too (our own). Cauchy’s formula makes f′(0) converge, so the limit disc and scalar attain the infimum (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “The Kobayashi infinitesimal pseudometric is a Finsler pseudometric”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, proof of Proposition 2.3.34 (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)

### The largest disc-contracting distance makes every holomorphic map distance-decreasing

**Remember:** The Kobayashi pseudometric on X is the largest pseudometric making holomorphic maps from the Poincaré unit disc distance-decreasing; X is Kobayashi hyperbolic if it is a true metric.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32Q45. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Kobayashi pseudometric on a complex space X is the largest pseudometric for which every holomorphic map from the unit disc, with its Poincaré metric, into X is distance-decreasing. X is Kobayashi hyperbolic if this pseudometric is a true metric.

**Problem.** Every holomorphic map between complex spaces is distance-decreasing for their Kobayashi pseudometrics. So every holomorphic map from ℂ to a Kobayashi hyperbolic space is constant.

**How the definition helps.** A disc in X followed by a holomorphic map f to Y is a disc in Y. So the pullback of d<sub>Y</sub> along f is a pseudometric on X that discs contract, and maximality gives d<sub>Y</sub>(f(x), f(y)) ≤ d<sub>X</sub>(x, y). The pseudometric of ℂ is zero, because ℂ contains arbitrarily large discs, which gives the second claim.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “the Kobayashi pseudometric dₓ is defined as the largest pseudometric on X such that dₓ(f(x),f(y)) ≤ ρ(x,y), for all holomorphic maps f from the unit disc D to X”

**Sources:**

- [S. Kobayashi, Invariant distances on complex manifolds and holomorphic mappings, Journal of the Mathematical Society of Japan 19 (1967)](https://doi.org/10.2969/jmsj/01940460)

### Weakly vanishing kernels give Bergman completeness

**Remember:** Bergman kernel vector k<sub>z</sub> represents L² holomorphic evaluation at z; k<sub>z</sub>/‖k<sub>z</sub>‖ vanishes weakly at the boundary if its inner product with each fixed f → 0 as z approaches it.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a bounded domain, the Bergman kernel vector k<sub>z</sub> represents evaluation at z on the square-integrable holomorphic functions. The unit vectors k<sub>z</sub>/‖k<sub>z</sub>‖ vanish weakly at the boundary if their inner product with each fixed function tends to zero as z approaches the boundary.

**Problem.** If the unit vectors k<sub>z</sub>/‖k<sub>z</sub>‖ of a bounded domain vanish weakly at the boundary, the Bergman metric is complete. This metric pulls back the Fubini–Study metric, the standard metric on the projective space of lines, along z ↦ ℂk<sub>z</sub>.

**How the definition helps.** A pullback metric gives distances at least as large as those between the image lines, so a Cauchy sequence gives Cauchy lines (our own). These lines converge in projective Hilbert space, so after phase changes the unit vectors converge in norm, which weak vanishing forbids near the boundary (our own). So the sequence stays in a compact set and converges, since the metric induces the usual topology.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Kobayashi, Geometry of bounded domains (1959)](https://doi.org/10.1090/S0002-9947-1959-0112162-5)

### Beltrami graphs expose integrability

**Remember:** A Beltrami differential μ smoothly, linearly maps antiholomorphic to holomorphic tangent vectors; graph E = {v + μ(v)} gives new antiholomorphic directions when complementary to Ē.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Beltrami differential μ on a complex manifold is a smooth linear map from antiholomorphic tangent vectors to holomorphic ones. Its graph E is the set of vectors v + μ(v). When E and its conjugate are complementary, E proposes new antiholomorphic directions.

**Problem.** When the graph E and its conjugate are complementary, E comes from local complex coordinates exactly when ∂̄μ + ½\[μ,μ\] = 0. Here the bracket \[μ,μ\] extends the bracket of vector fields.

**How the definition helps.** By the Newlander–Nirenberg theorem, E comes from complex coordinates exactly when brackets of vector fields in E stay in E (our own). Writing out this bracket condition for fields v + μ(v) gives one equation for μ, with linear part ∂̄μ and quadratic part ½\[μ,μ\] (our own).

**nLab:** [Maurer-Cartan equation](https://ncatlab.org/nlab/show/Maurer-Cartan+equation). It says: “the solutions in some contexts parametrize infinitesimal deformations”

**Sources:**

- [K. Kodaira, Complex Manifolds and Deformation of Complex Structures](https://doi.org/10.1007/b138372)

### Brackets detect second-order obstructions

**Remember:** A second-order Maurer–Cartan solution μ = εα + ε²β of smooth holomorphic-tangent-valued (0,1)-forms solves ∂̄μ + ½\[μ, μ\] = 0 mod ε³ for the extended vector field bracket.

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A second-order Maurer–Cartan solution is μ = εα + ε²β, where α and β are smooth (0,1)-forms valued in the holomorphic tangent bundle. It satisfies ∂̄μ + ½\[μ,μ\] = 0 modulo ε³, using the bracket extending the vector field bracket.

**Problem.** A first-order solution α extends to second order exactly when \[α,α\] represents zero in the second cohomology of holomorphic vector fields.

**How the definition helps.** The ε coefficient says ∂̄α = 0, and the ε² coefficient says ∂̄β = −½\[α,α\] (our own). Such β exists exactly when \[α,α\] is ∂̄-exact, that is, zero in cohomology (our own). Kodaira–Spencer theory matches these solutions, up to coordinate change, with formal deformations (our own).

**nLab:** [Deligne groupoid](https://ncatlab.org/nlab/show/Deligne+groupoid). It says: “MC(𝔤) = {x ∈ 𝔤¹ \| dx + ½\[x,x\] = 0}”

**Sources:** none listed.

### Dual numbers linearize complex deformations

**Remember:** A first-order deformation of a complex manifold X glues charts extended by the dual numbers ℂ\[ε\]/(ε²) so that ε = 0 recovers X.

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A first-order deformation of a complex manifold X glues its charts, extended by the dual numbers ℂ\[ε\]/(ε²), so that setting ε = 0 recovers X.

**Problem.** First-order deformations of a compact complex manifold X, up to isomorphisms respecting that identification, correspond to first cohomology classes of its holomorphic vector fields.

**How the definition helps.** Because ε² = 0, each change of chart is the identity plus ε times a holomorphic vector field (our own). Composing two such chart changes adds their vector fields (our own). Compatibility on triple overlaps makes the vector fields a 1-cocycle, and changing charts adds a coboundary (our own). So isomorphism classes match first cohomology classes of holomorphic vector fields (our own).

**Wikipedia:** [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map). It says: “gives this 1-cochain as a 1-cocycle, hence a class”

**Sources:** none listed.

### Fixed loci give Enriques deformations

**Remember:** An Enriques surface Y quotients a K3 surface X by a fixed-point-free involution; the fixed germ is the set of parameters in X's local deformation space fixed by that involution.

*Makes the theorem clean to state or prove.* MSC 32G05 (Deformations of complex structures). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An Enriques surface Y is the quotient of a K3 surface X, a certain simply connected compact complex surface, by an involution without fixed points. The involution acts on the local deformation space of X, which parametrizes the nearby complex structures on X. The fixed germ is the set of parameters that this action fixes.

**Problem.** The local deformation space of Y is isomorphic to this fixed germ, and it is smooth.

**How the definition helps.** Deformations of Y are exactly the deformations of X that keep the involution, which are those over the fixed parameters (our own). The deformation space of a K3 surface is smooth, and averaging coordinates makes the involution linear there, so its fixed set is smooth (our own).

**Paper or page:** [Deformations of primitive Enriques varieties](https://arxiv.org/abs/2509.14014v1). It says: “The space Defˡᵗ(Y) ≃ B of locally trivial deformations of Y is smooth”

**Sources:** none listed.

### Kodaira–Spencer maps commute with pullback

**Remember:** For a smooth proper holomorphic family, the Kodaira–Spencer map sends a base tangent vector to the H¹ cocycle of holomorphic fiber vector fields from overlap differences of local lifts.

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a smooth proper holomorphic family over a base S. The Kodaira–Spencer map sends a tangent vector of S to a first cohomology class of holomorphic vector fields on the fiber. Local lifts of the vector to the total space differ on overlaps by holomorphic vector fields along the fiber, and these form the cocycle.

**Problem.** After pullback along a holomorphic base map, the Kodaira–Spencer map is the original map composed with the derivative of that base map.

**How the definition helps.** Pullback along g: S′ → S sends a tangent vector w on S′ to dg(w) on S (our own). Lifts of dg(w) give lifts of w on the pulled-back family, so the differences of lifts and the classes are the same (our own).

**Wikipedia:** [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map). It says: “which gives a 1-cocycle on M with values in its tangent bundle”

**Sources:**

- [K. Kodaira, Complex Manifolds and Deformation of Complex Structures](https://doi.org/10.1007/b138372)

### Local triviality removes smoothing directions

**Remember:** A first-order deformation of X is a flat family over ℂ\[ε\]/(ε²) with special fiber X, and is locally trivial when X has an open cover over which the family is a product.

*Rules out counterexamples. Confidence: medium.* MSC 32G05 (Deformations of complex structures), 14B12. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A first-order deformation of X is a flat family over the dual numbers ℂ\[ε\]/(ε²) whose special fiber is identified with X. It is locally trivial when X is covered by open sets over which the family is a product, so only the gluing of these product charts can change.

**Problem.** Locally trivial first-order deformations of X, up to isomorphism respecting the identification, correspond to classes in H¹(X, T<sub>X</sub>), the first cohomology of holomorphic vector fields.

**How the definition helps.** Since each local piece is a product, a deformation is just a new gluing, and gluings are measured by vector fields (our own). Two product charts differ on an overlap by the identity plus ε times a vector field; triple overlaps give a cocycle, and changing charts adds a coboundary (our own). The node deformation xy = ε has no product chart near the node, so it is excluded (our own).

**Paper or page:** [Unobstructedness of deformations for a d-semistable central corank one boundary point](https://arxiv.org/abs/2410.10583v2). It says: “X has a non-locally trivial first order deformation”

**Sources:** none listed.

### Normal sequences remove coordinate motion

**Remember:** For a smooth hypersurface X ⊂ M, the normal bundle N = T<sub>M</sub>\|<sub>X</sub> / T<sub>X</sub> sits in the normal sequence 0 → T<sub>X</sub> → T<sub>M</sub>\|<sub>X</sub> → N → 0, whose connecting map sends each motion in N to a deformation of X.

*True by definition. Confidence: medium.* MSC 32G05 (Deformations of complex structures), 14B12. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a smooth hypersurface X in a complex manifold M, the normal bundle N is T<sub>M</sub> restricted to X modulo T<sub>X</sub>. Its sections are the first-order motions of X inside M. The normal sequence is 0 → T<sub>X</sub> → T<sub>M</sub>\|<sub>X</sub> → N → 0, and its connecting map sends each motion to the deformation of X that it causes.

**Problem.** For a smooth quintic threefold in complex projective four-space, first-order deformations are degree-five polynomials modulo the defining polynomial and its infinitesimal projective coordinate changes.

**How the definition helps.** The long exact sequence makes the kernel of the connecting map the motions that ambient vector fields cause (our own). So deformations of X are motions modulo ambient motions, once the connecting map is onto (our own). Here motions are sections of N = 𝒪(5)\|<sub>X</sub>, which are degree-five polynomials modulo f, and ambient motions are infinitesimal coordinate changes (our own). The map is onto because H¹(X, T\_ℙ⁴\|<sub>X</sub>) vanishes, by the Euler sequence (our own).

**Paper or page:** [The Kodaira-Spencer map for minimal toric hypersurfaces](https://arxiv.org/abs/2203.01092v4). It says: “ker(κℙ,𝑓) ≅ Lie Aut(ℙ)”

**Sources:** none listed.

### Semiuniversality gives unique base germs

**Remember:** A versal deformation family of X₀ induces every nearby deformation by pulling back along a map of base germs, and is semiuniversal when that map's derivative at the base point is unique.

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A versal family of deformations of X₀ induces every nearby deformation by pulling back along some map of base germs. It is semiuniversal when the derivative of that map at the base point is unique, so first-order deformations match tangent vectors of the base one to one.

**Problem.** Any two semiuniversal families of a compact complex manifold have isomorphic base germs, meaning their bases agree after shrinking around the chosen points.

**How the definition helps.** Versality gives base maps both ways, and first-order uniqueness makes their derivatives inverse to each other (our own). A self-map of a germ that is bijective on tangent spaces is an isomorphism, so both composites are isomorphisms (our own).

**Paper or page:** [Calabi-Yau Foliations and Deformations](https://arxiv.org/abs/2412.07566v1). It says: “For any compact complex manifold X₀, there exists a versal family of deformations parametrized by an analytic space germ (R,0).”

**Sources:**

- [M. Kuranishi, On the Locally Complete Families of Complex Analytic Structures](https://doi.org/10.2307/1970211)

### Tangent fields classify pair deformations

**Remember:** A logarithmic vector field on (X, D) is a holomorphic vector field tangent to the smooth hypersurface D, sending each local function vanishing on D to another such function.

*True by definition.* MSC 32G05 (Deformations of complex structures), 14B12. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let D be a smooth hypersurface in a complex manifold X. A logarithmic vector field is a holomorphic vector field tangent to D, which means it sends each local function vanishing on D to another such function. Logarithmic vector fields are exactly the infinitesimal coordinate changes that keep D in place.

**Problem.** For a compact pair (X,D), first-order deformations of the pair, up to isomorphisms respecting the identification with (X,D), correspond to first cohomology classes of logarithmic vector fields.

**How the definition helps.** A first-order deformation of the pair glues local product charts by coordinate changes that keep D in place, and these are logarithmic vector fields (our own). Such charts exist because a smooth hypersurface is locally a coordinate hyperplane (our own). Overlaps give cocycles, and changing charts adds coboundaries (our own).

**Paper or page:** [Smoothing Gorenstein toric Fano 3-folds](https://arxiv.org/abs/2412.06500v1). It says: “Ext¹(Ωₓ(log D), 𝒪ₓ) is the tangent space of Def(X, D)”

**Sources:** none listed.

### Two-forms identify K3 period derivatives

**Remember:** A marking isometrically identifies a K3 surface's H²(·, ℤ) with one fixed lattice; the period is the line spanned in the complexified lattice by its nonvanishing holomorphic two-form ω.

*Makes the theorem clean to state or prove.* MSC 32G05 (Deformations of complex structures), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A K3 surface is a simply connected compact complex surface with a nowhere vanishing holomorphic two-form ω. A marking identifies its second integral cohomology isometrically with one fixed lattice, so periods of all surfaces live in one space. The period is the line spanned by the class of ω in the complexified lattice.

**Problem.** Near each marked K3 surface, the period map identifies its deformation space with an open subset of the period domain. This domain consists of lines ℂω satisfying ω·ω = 0 and ω·ω̄ &gt; 0 for the intersection pairing.

**How the definition helps.** The period map is a local isomorphism because its derivative is bijective and both sides are smooth of dimension 20 (our own). Griffiths’ formula computes the derivative as contraction with ω, which identifies vector fields with one-forms (our own). The deformation space is smooth because H²(X, T<sub>X</sub>) vanishes (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “This is surjective, and a local isomorphism, but not an isomorphism”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Zero obstruction spaces give smooth bases

**Remember:** The Kuranishi base of a compact complex manifold X is the local zero set near 0 of the holomorphic obstruction map from a neighborhood of 0 in H¹(X, T<sub>X</sub>) to H²(X, T<sub>X</sub>).

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a compact complex manifold X, the Kuranishi base is the zero set, near the origin, of a holomorphic map called the obstruction map. This map goes from a neighborhood of 0 in H¹(X, T<sub>X</sub>) to H²(X, T<sub>X</sub>), where T<sub>X</sub> is the sheaf of holomorphic vector fields. The Kuranishi base parametrizes all small deformations of X with no redundant first-order parameters.

**Problem.** If H²(X, T<sub>X</sub>) vanishes, the Kuranishi base is smooth of dimension dim H¹(X, T<sub>X</sub>).

**How the definition helps.** A map into the zero space vanishes everywhere, so its zero set is the whole neighborhood of 0 in H¹ (our own). Kuranishi’s theorem is what replaces the gluing equations for charts by this finite-dimensional map (our own).

**Paper or page:** [Calabi-Yau Foliations and Deformations](https://arxiv.org/abs/2412.07566v1). It says: “If H² = 0, the Kuranishi space is smooth and isomorphic to an open neighborhood of 0 in H¹.”

**Sources:**

- [M. Kuranishi, On the Locally Complete Families of Complex Analytic Structures](https://doi.org/10.2307/1970211)
- [K. Kodaira, Complex Manifolds and Deformation of Complex Structures](https://doi.org/10.1007/b138372)

### Level markings remove polarized automorphisms

**Remember:** A full level n marking on a principally polarized abelian variety ℂᵍ/Λ is a basis of its n-torsion Λ/nΛ that is standard for the unimodular alternating pairing from the polarization.

*Rules out counterexamples.* MSC 32G13 (Complex-analytic moduli problems). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A principally polarized abelian variety is a complex torus ℂᵍ/Λ with a principal polarization, which gives a unimodular alternating pairing on the lattice Λ. Its points killed by n form a copy of the group Λ/nΛ. A full level n marking is a basis of this group that is standard for the pairing.

**Problem.** For n ≥ 3, the identity is the only group automorphism preserving both the polarization and the full level n marking.

**How the definition helps.** An automorphism preserving the polarization has finite order, and preserving the marking makes its matrix on Λ congruent to the identity modulo n (our own). By Minkowski’s lemma, a finite-order integer matrix congruent to the identity modulo n ≥ 3 is the identity (our own). At level two, inversion still preserves the marking, since −1 ≡ 1 modulo 2 (our own).

**Wikipedia:** [Level structure (algebraic geometry)](https://en.wikipedia.org/wiki/Level_structure_%28algebraic_geometry%29). It says: “by demanding automorphisms to preserve the level structure”

**Sources:** none listed.

### Polarization cuts K3 moduli

**Remember:** A polarized K3 surface equips a simply connected compact complex surface with a nonvanishing holomorphic two-form ω and an ample line bundle L that pair deformations carry along.

*True by definition.* MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A polarized K3 surface is a K3 surface with an ample line bundle L. Here a K3 surface is a simply connected compact complex surface with a nowhere vanishing holomorphic two-form ω. A deformation of the pair deforms the surface and carries L along.

**Problem.** The period of a K3 surface is the line spanned by the class of ω in its second cohomology. Near a polarized K3 surface, deformations of the pair have exactly the nearby periods orthogonal to the class of L, a smooth space of dimension 19.

**How the definition helps.** The exponential sequence shows that L extends to a nearby surface exactly when its class stays orthogonal to ω (our own). Orthogonality to the class of L is one linear condition, so it cuts the 20-dimensional local period domain from local Torelli to dimension 19 (our own). The cut is transverse because the class of L has positive square, and ampleness persists nearby (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “The different 19-dimensional moduli spaces”

**Sources:**

- [D. Huybrechts, Lectures on K3 Surfaces, chapter 6](https://www.math.uni-bonn.de/people/huybrech/K3.html)

### Positive Lagrangians give symmetric periods

**Remember:** In a complexified symplectic lattice with alternating form Q, a positive Lagrangian is a half-dimensional complex subspace on which Q vanishes and iQ(v, v̄) &gt; 0 for all nonzero v.

*True by definition.* MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let Q be the alternating form of a symplectic lattice, extended complex-bilinearly to the complexification of the lattice. A positive Lagrangian is a complex subspace of half the dimension on which Q vanishes and iQ(v,v̄) &gt; 0 for every nonzero v.

**Problem.** The positive Lagrangians of the standard symplectic lattice ℤ²ᵍ correspond to the points of the Siegel upper half-space, the symmetric g × g complex matrices with positive definite imaginary part. So this space is the period space of marked principally polarized complex tori.

**How the definition helps.** Positivity forces the subspace to be a graph {(v, Zv)} over the first coordinate block, since vectors in the second block have iQ(v,v̄) = 0 (our own). On this graph, Q vanishing means Z is symmetric, and positivity means the imaginary part of Z is positive definite (our own). The Riemann bilinear relations identify these subspaces with marked polarized tori (our own).

**Wikipedia:** [Siegel upper half-space](https://en.wikipedia.org/wiki/Siegel_upper_half-space). It says: “symmetric matrices over the complex numbers whose imaginary part is positive definite”

**Sources:** none listed.

### Weight one periods recover tori

**Remember:** A marked complex torus is a complex vector space modulo an ordered-basis lattice spanning V; its weight one period W is the space of holomorphic one-forms in V's complexified dual.

*True by definition.* MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A marked complex torus is a complex vector space modulo a full lattice with an ordered basis, which fixes the real vector space V spanned by the lattice. Its weight one period W is the space of holomorphic one-forms inside the complexified dual of V. W and its conjugate are the two eigenspaces of the complex structure.

**Problem.** Marked complex tori inducing a fixed orientation correspond to subspaces W complementary to their complex conjugates and inducing that orientation.

**How the definition helps.** A complex structure is determined by its two eigenspaces, so W recovers it by acting as i on W and −i on its conjugate (our own). Dualizing gives back the complex vector space with its marked lattice (our own).

**Paper or page:** [Teichmuller spaces, ergodic theory and global Torelli theorem](https://arxiv.org/abs/1404.3847v1). It says: “the space of all complex operators on H¹(M,ℝ) compatible with the orientation.”

**Sources:** none listed.

### Deformations as H<sup>1</sup> of the tangent sheaf make the dimension of Teichmüller space a Riemann–Roch count

**Remember:** A first-order deformation of a compact Riemann surface X changes chart gluings to first order, giving Teichmüller tangent space H<sup>1</sup>(X, Θ) at X for the holomorphic vector-field sheaf Θ.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H15, 32G05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A first-order deformation of a compact Riemann surface X is a change, to first order, of the gluing maps between its coordinate charts. Kodaira and Spencer showed that these are classified by H<sup>1</sup>(X, Θ), the first cohomology of the sheaf Θ of holomorphic vector fields, and they take this space as the tangent space at X of the space of deformations of X, here the Teichmüller space of the genus of X.

**Problem.** For genus g ≥ 2, Teichmüller space has complex dimension 3g − 3, which is the dimension of the space of holomorphic quadratic differentials φ(z) dz<sup>2</sup> on a Riemann surface of genus g.

**How the definition helps.** Once tangent vectors are cohomology classes of a sheaf on X, standard tools count them. Serre duality identifies H<sup>1</sup>(X, Θ) with the dual of the space of holomorphic quadratic differentials, the sections of the square K<sup>2</sup> of the canonical bundle. The bundle K<sup>2</sup> has degree 4g − 4 &gt; 2g − 2, so Riemann–Roch gives dimension (4g − 4) − g + 1 = 3g − 3 (the computation is our own). The work moves into the theorems that make this first-order count the true dimension: the obstruction space H<sup>2</sup>(X, Θ) is zero on a curve, and a universal family exists over Teichmüller space (our own).

**Wikipedia:** [Deformation (mathematics)](https://en.wikipedia.org/wiki/Deformation_%28mathematics%29), [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map), [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “In other words, deformations are regulated by holomorphic quadratic differentials on a Riemann surface, again something known classically. The dimension of the moduli space, called Teichmüller space in this case, is computed as 3g − 3, by the Riemann–Roch theorem.”

**Sources:**

- [Kunihiko Kodaira and Donald C. Spencer, On deformations of complex analytic structures, I, Annals of Mathematics 67 (1958) 328–401](https://doi.org/10.2307/1970009)

### Polygons glued by translations make the SL(2,ℝ) action on translation surfaces immediate

**Remember:** A translation surface is a closed surface of finitely many plane polygons with paired sides glued by translations, equivalently a compact Riemann surface with a nonzero holomorphic 1-form.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37D40, 30F30. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A translation surface is a closed surface made from finitely many polygons in the plane by gluing their sides in pairs by translations. The other definition is a compact Riemann surface with a nonzero holomorphic 1-form.

**Problem.** The group SL(2,ℝ) of real 2 × 2 matrices of determinant one acts on the set of translation surfaces of each genus. The action keeps the area, the number of cone points, where corners of the polygons meet with a total angle above 2π, and the angle at each cone point.

**How the definition helps.** A linear map of the plane sends polygons to polygons, and it sends two parallel sides of equal length to two parallel sides of equal length, so the image polygons are again glued by translations. With the 1-form definition, one must instead build a new complex structure from the real and imaginary parts of the form (our own). The work goes into showing that the new surface does not depend on how the old surface was cut into polygons, and that the two definitions agree (our own).

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “If (X, ω) is a translation surface obtained by identifying the faces of a polygon P and g ∈ SL<sub>2</sub>(ℝ) then the translation surface g·(X,ω) is that associated to the polygon g(P).”

**Sources:**

- [A. Zorich, Flat surfaces, in Frontiers in Number Theory, Physics, and Geometry I, Springer (2006), 437–583](https://doi.org/10.1007/978-3-540-31347-2_13)

### Short pants decompositions make the thick part of moduli space compact

**Remember:** In genus g ≥ 2 hyperbolic moduli space, the ε-thick part has shortest closed geodesic systole ≥ ε; Fenchel–Nielsen coordinates give length ℓ<sub>i</sub> and twist on 3g − 3 pants curves.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 30F60, 30F45. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The systole of a closed hyperbolic surface is the length of its shortest closed geodesic. The ε-thick part of the moduli space of closed hyperbolic surfaces of genus g ≥ 2, the space of these surfaces up to isometry, is the set of surfaces with systole at least ε. Fenchel–Nielsen coordinates describe a surface by a length ℓ<sub>i</sub> and a twist for each of the 3g − 3 curves of a pants decomposition, a set of disjoint curves that cut the surface into spheres with three holes.

**Problem.** For every ε &gt; 0 and every g ≥ 2, the ε-thick part of the moduli space of closed hyperbolic surfaces of genus g is compact. This is Mumford's compactness theorem.

**How the definition helps.** In Fenchel–Nielsen coordinates the thick part lies in the image of finitely many compact boxes, so it is compact (our own account of the usual proof; Mumford's own proof extends Mahler's theorem on lattices). Bers proved that every hyperbolic surface of genus g has a pants decomposition in which all lengths are at most a constant B<sub>g</sub>, and there are finitely many pants decompositions up to homeomorphism. So lengths in \[ε, B<sub>g</sub>\] and twists in \[0, ℓ<sub>i</sub>\] reach every thick surface, and the thick part is a closed subset of the image. The work went into the bound of Bers and into the theorem that Fenchel–Nielsen coordinates are continuous coordinates.

**Wikipedia:** [Mumford's compactness theorem](https://en.wikipedia.org/wiki/Mumford%27s_compactness_theorem), [Mahler's compactness theorem](https://en.wikipedia.org/wiki/Mahler%27s_compactness_theorem). It says: “Mumford's compactness theorem states that the space of compact Riemann surfaces of fixed genus g &gt; 1 with no closed geodesics of length less than some fixed ε &gt; 0 in the Poincaré metric is compact.”

**Sources:**

- [David Mumford, A remark on Mahler's compactness theorem, Proceedings of the American Mathematical Society 28 (1971) 289–294](https://doi.org/10.2307/2037802)
- [Lipman Bers, An inequality for Riemann surfaces, in Differential Geometry and Complex Analysis, Springer (1985) 87–93](https://doi.org/10.1007/978-3-642-69828-6_7)
- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Hodge flags make periods holomorphic

**Remember:** The Hodge filtration F<sup>p</sup> sums cohomology types (r, s) with r ≥ p, and the local period map tracks that flag via parallel transport.

*Makes the theorem clean to state or prove.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a smooth projective variety, a cohomology class of degree r + s has type (r, s) if a closed form with r holomorphic and s antiholomorphic differentials represents it. The Hodge filtration in degree k is the nested sequence of subspaces Fᵖ, where Fᵖ is the sum of the types (r, s) with r ≥ p. The local period map of a family records this flag, after parallel transport identifies nearby cohomology groups.

**Problem.** For a smooth projective family over a complex manifold, the local period map varies holomorphically in the space of flags of fixed dimensions.

**How the definition helps.** The flag is a point of a complex manifold of flags, so holomorphic dependence has a precise meaning there (our own). The single types cannot serve, because they vary only smoothly: recovering them from the flag needs complex conjugation (our own). Griffiths proved that each Fᵖ varies holomorphically.

**Wikipedia:** [Period mapping](https://en.wikipedia.org/wiki/Period_mapping). It says: “Griffiths proved that the period map is holomorphic.”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Hodge quotients give class equations

**Remember:** In degree 2p cohomology, the Hodge step F<sup>p</sup> sums types (a, 2p − a) with a ≥ p, so quotienting by F<sup>p</sup> isolates the remaining components.

*True by definition. Confidence: medium.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In cohomology of degree 2p of a smooth projective variety, the Hodge filtration step Fᵖ is the sum of the Hodge types (a, 2p−a) with a ≥ p. The quotient of cohomology by Fᵖ records the other components of a class.

**Problem.** In a smooth projective family, fix a rational cohomology class locally by parallel transport. The points where it has only type (p,p) form a closed complex analytic set in that neighborhood.

**How the definition helps.** A real class lies in Fᵖ exactly when it has only type (p,p), because conjugation swaps the two type indices (our own). Griffiths’ theorem makes Fᵖ vary holomorphically, so the transported class gives a holomorphic section of the quotient bundle (our own). Its zero set is analytic, and it is exactly the set where the class has type (p,p) (our own).

**nLab:** [Hodge structure](https://ncatlab.org/nlab/show/Hodge+structure). It says: “Fᵖ H²ᵖ = Hᵖ˒ᵖ(X) ⊕ Hᵖ⁺¹˒ᵖ⁻¹(X) ⊕ ⋯ ⊕ H²ᵖ˒⁰(X).”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Transversality gives integrable Higgs fields

**Remember:** Griffiths transversality sends F<sup>p</sup> into F<sup>p−1</sup>-valued 1-forms via the flat connection, inducing the Higgs field F<sup>p</sup>/F<sup>p+1</sup> → 1-forms in F<sup>p−1</sup>/F<sup>p</sup>.

*True by definition. Confidence: medium.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A variation of Hodge structure includes a flat vector bundle with holomorphic subbundles Fᵖ, the Hodge filtration, that satisfy Griffiths transversality. Transversality says that the flat connection sends sections of Fᵖ to one-forms with values in Fᵖ⁻¹. The Higgs field θ is the map that the connection induces from each quotient Fᵖ/Fᵖ⁺¹ to one-forms with values in Fᵖ⁻¹/Fᵖ.

**Problem.** The successive quotients of the Hodge filtration form a holomorphic Higgs bundle. This means θ is a holomorphic one-form with values in linear operators, and its operators in any two directions commute.

**How the definition helps.** On the quotients, θ ∧ θ is exactly the part of the curvature that drops two steps, and flatness makes the curvature zero (our own). Terms that differentiate coefficients die in the quotients, so θ is linear over functions (our own).

**nLab:** [Higgs bundle](https://ncatlab.org/nlab/show/Higgs+bundle). It says: “satisfying the integrability condition Φ ∧ Φ = 0.”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Infinitesimal braid relations make the Knizhnik–Zamolodchikov connection flat

**Remember:** The Drinfeld–Kohno Lie algebra t<sub>n</sub> has t<sub>ij</sub> = t<sub>ji</sub> with \[t<sub>ij</sub>, t<sub>kl</sub>\] = 0 and \[t<sub>ij</sub>, t<sub>ik</sub> + t<sub>jk</sub>\] = 0 for distinct indices, and KZ form ω = Σ<sub>i&lt;j</sub> t<sub>ij</sub> d log(z<sub>i</sub> − z<sub>j</sub>).

*True by definition.* MSC 32G34 (Moduli and deformations for ordinary differential equations (e.g., Knizhnik-Zamolodchikov equation)), 20F36, 17B81. arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Drinfeld–Kohno Lie algebra tₙ has generators tᵢⱼ = tⱼᵢ for i ≠ j. Its relations are \[tᵢⱼ, tₖₗ\] = 0 for four distinct indices and \[tᵢⱼ, tᵢₖ + tⱼₖ\] = 0 for three distinct indices. The universal Knizhnik–Zamolodchikov (KZ) form on the space Xₙ of n distinct points in ℂ is ω = Σᵢ&lt;ⱼ tᵢⱼ d log(zᵢ − zⱼ).

**Problem.** The connection d − ħω on Xₙ is flat for every number ħ. So for a Lie algebra with an invariant inner product and representations V₁, …, Vₙ, the KZ connection on V₁ ⊗ … ⊗ Vₙ, built from the Casimir operators Ωᵢⱼ, is flat.

**How the definition helps.** Each form d log(zᵢ − zⱼ) is closed, so flatness reduces to ω∧ω = 0. Arnold's relation among these forms on each triple of indices, with the defining relations of tₙ, makes every term of ω∧ω cancel (our own). The work moves into Arnold's relation and into checking that the Casimir operators Ωᵢⱼ satisfy the relations of tₙ, which follows from invariance (our own). Kohno showed that these relations are exactly the flatness conditions.

**nLab:** [Drinfeld-Kohno Lie algebra](https://ncatlab.org/nlab/show/Drinfeld-Kohno+Lie+algebra), [infinitesimal braid relation](https://ncatlab.org/nlab/show/infinitesimal+braid+relation). It says: “Hence, it can be used to define a flat connection on Xₙ, which is universal among Knizhnik-Zamolodchikov equations.”

**Sources:**

- [Toshitake Kohno, Monodromy representations of braid groups and Yang-Baxter equations, Annales de l'Institut Fourier 37 (1987) 139–160](https://doi.org/10.5802/aif.1114)

### Proper maps have analytic images

**Remember:** A continuous map is proper if the inverse image of every compact set is compact.

*Rules out counterexamples.* MSC 32H35 (Proper holomorphic mappings, finiteness theorems), 32C25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map is proper if the inverse image of each compact set is compact. So no sequence can escape to infinity in the source while its images converge.

**Problem.** The image of a proper holomorphic map of complex analytic spaces is an analytic subset of the target. Such a subset is closed and has local holomorphic defining equations.

**How the definition helps.** Properness stops image points from arising as limits of escaping points, so the image is closed (our own). Projecting the curve xy = 1 to the x-axis is not proper, and its image misses the limit point 0 (our own). Remmert’s theorem then gives local holomorphic equations for the image.

**Paper or page:** [Lipschitz geometry of complex surface germs via inner rates of primary ideals](https://arxiv.org/abs/2407.14265v2). It says: “Let f: X ⟶ Y be a proper holomorphic map. Then f(X) is an analytic set embedded in Y.”

**Sources:**

- [Reinhold Remmert, Holomorphe und meromorphe Abbildungen komplexer Räume (1957)](https://doi.org/10.1007/bf01342886)

### Closed projective analytic sets are algebraic

**Remember:** A closed analytic subset of complex projective space is globally closed and locally the common zero set of finitely many holomorphic functions.

*Rules out counterexamples.* MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)), 14A10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed analytic subset of complex projective space is a subset that is closed in the whole space, including at infinity. Near each of its points, it is the common zero set of finitely many holomorphic functions.

**Problem.** A closed complex analytic subset of complex projective space is cut out by homogeneous polynomials.

**How the definition helps.** Closedness in all of projective space is what lets Chow’s theorem produce homogeneous polynomial equations. The graph of y = exp(x) is analytic in ℂ² but satisfies no polynomial equation (our own example). Along the positive real axis, the largest exponential term dominates any nonzero polynomial in x and exp(x) (our own).

**nLab:** [Chow's theorem](https://ncatlab.org/nlab/show/Chow%27s+theorem). It says: “a complex analytic space which is given as a closed subset of a complex projective space is a complex algebraic variety.”

**Sources:**

- [Wei-Liang Chow, On Compact Complex Analytic Varieties (1949)](https://doi.org/10.2307/2372375)

### Kähler Moishezon manifolds are projective

**Remember:** A connected compact complex n-manifold is Moishezon if it has n algebraically independent meromorphic functions, and Kähler if a Hermitian metric has closed two-form.

*Rules out counterexamples.* MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A connected compact complex manifold of dimension n is Moishezon if it has n algebraically independent meromorphic functions, local quotients of holomorphic functions. A Kähler metric is a Hermitian metric whose associated two-form is closed.

**Problem.** A Moishezon manifold embeds as a closed complex submanifold of projective space exactly when it admits a Kähler metric.

**How the definition helps.** Moishezon’s theorem builds the embedding from the function count and the Kähler metric together. Hironaka’s smooth three-dimensional example has the full count but no projective embedding, so it is not Kähler. Conversely, a projective manifold carries the restricted Kähler metric of projective space (our own).

**Wikipedia:** [Moishezon manifold](https://en.wikipedia.org/wiki/Moishezon_manifold). It says: “a Moishezon manifold is a projective algebraic variety if and only if it admits a Kähler metric.”

**Sources:** none listed.

### Bundle connections in conjugate directions integrate on curves

**Remember:** A connection in conjugate directions is a ℂ-linear map D to E-valued (0,1)-forms with D(fs) = (∂̄f)s + fDs, compatible when holomorphic sections are exactly ker D.

*True by definition.* MSC 32L05 (Holomorphic bundles and generalizations), 32W05. arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A connection in conjugate directions on a smooth complex vector bundle E is a complex-linear operator D from sections to E-valued (0,1)-forms with D(fs) = (∂̄f)s + fD(s). A holomorphic structure on E is compatible with D if its holomorphic sections are the sections s with Ds = 0.

**Problem.** Every smooth complex vector bundle on a complex curve has a unique holomorphic structure compatible with any given connection in conjugate directions.

**How the definition helps.** By the Koszul–Malgrange theorem, D has local frames with Ds = 0, and so a compatible holomorphic structure, once D² = 0 (our own). On a curve D² vanishes automatically, because there are no nonzero (0,2)-forms (our own). Changes of basis between such frames are holomorphic, and the frames determine the structure, so it is unique (our own).

**nLab:** [Koszul-Malgrange theorem](https://ncatlab.org/nlab/show/Koszul-Malgrange+theorem). It says: “such that ∂̄ₑ ∘ ∂̄ₑ = 0, hence with a compatible Dolbeault operator”

**Sources:** none listed.

### Curvature makes tensor products positive

**Remember:** A holomorphic line bundle is positive if a Hermitian metric makes i times its curvature, locally −i∂∂̄ log\|e\|², a positive definite (1,1)-form.

*True by definition.* MSC 32L05 (Holomorphic bundles and generalizations), 32Q40. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A holomorphic line bundle is positive if it has a Hermitian metric whose curvature form, multiplied by i, is a positive definite (1,1)-form. Locally that form is −i∂∂̄ log\|e\|² for a holomorphic frame e, so it adds when metrics multiply (our own).

**Problem.** The tensor product of two positive holomorphic line bundles is positive. A line bundle with a positive tensor power is itself positive.

**How the definition helps.** On a tensor product the squared lengths multiply, so the curvature forms add, and a sum of positive forms is positive (our own). On a tensor power Lᵏ, the k-th root of its metric is a metric on L with curvature divided by k (our own).

**nLab:** [positive line bundle](https://ncatlab.org/nlab/show/positive+line+bundle). It says: “A holomorphic line bundle on a complex manifold is called positive if its curvature differential 2-form is, after multiplication with i=√−1, a positive definite (1,1)-form.”

**Sources:** none listed.

### The exponential sequence makes first Chern classes add under tensor products

**Remember:** The exponential sequence 0 → ℤ → 𝒪 → 𝒪\* → 0 maps f to exp(2πif), and the first Chern class c<sub>1</sub>: H¹(M, 𝒪\*) → H²(M, ℤ) is its connecting homomorphism on line bundles.

*True by definition.* MSC 32L10 (Sheaves and cohomology of sections of holomorphic vector bundles, general results), 55R40. arXiv math.CV, math.AT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** On a complex manifold M, the exponential sequence 0 → ℤ → 𝒪 → 𝒪\* → 0 sends a holomorphic function f to exp(2πif). The first Chern class c₁ sends a line bundle, a class in the group H¹(M, 𝒪\*), to H²(M, ℤ) by the connecting map, which is a group homomorphism.

**Problem.** The first Chern class turns tensor products of holomorphic line bundles into sums. A line bundle has first Chern class zero exactly when it lies in the image of H¹(M, 𝒪).

**How the definition helps.** Tensor product multiplies transition functions, which is the group law on H¹(M, 𝒪\*), and the connecting map is a homomorphism. Exactness of the long sequence identifies the kernel of c₁ with the image of H¹(M, 𝒪).

**Wikipedia:** [Exponential sheaf sequence](https://en.wikipedia.org/wiki/Exponential_sheaf_sequence). It says: “Here H¹(O<sub>M</sub>\*) can be identified with the Picard group of holomorphic line bundles on M. The connecting homomorphism sends a line bundle to its first Chern class.”

**Sources:** none listed.

### Multiplier ideals allow singular vanishing

**Remember:** For a singular metric with weight exp(−2φ), the multiplier ideal 𝒥 holds the local holomorphic functions f making \|f\|² exp(−2φ) locally integrable.

*Makes the theorem clean to state or prove.* MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A singular metric on a holomorphic line bundle measures squared lengths with a local weight exp(−2φ) that may blow up. Its multiplier ideal 𝒥 consists of the local holomorphic functions f with \|f\|² exp(−2φ) integrable near each point, the coefficients this weight allows in square-integrable forms.

**Problem.** On compact Kähler X with Kähler form ω, suppose a singular metric on L has curvature at least εω for some ε &gt; 0. Then Hᑫ(X,K⊗L⊗𝒥) vanishes for q &gt; 0, where K is the bundle of holomorphic top forms.

**How the definition helps.** With this ideal, the cohomology of K⊗L⊗𝒥 is computed by forms square-integrable for the singular weight (our own summary of Nadel’s proof). The curvature bound gives estimates that solve ∂̄u = v for every closed square-integrable form v of positive degree.

**Wikipedia:** [Nadel vanishing theorem](https://en.wikipedia.org/wiki/Nadel_vanishing_theorem). It says: “It generalizes the Kodaira vanishing theorem using singular metrics with (strictly) positive curvature,”

**Sources:**

- [A. M. Nadel, Multiplier ideal sheaves and Kähler-Einstein metrics of positive scalar curvature (1990)](https://annals.math.princeton.edu/1990/132-3/p04)

### Nakano positivity gives vanishing where Griffiths positivity fails

**Remember:** A Hermitian holomorphic bundle is Nakano positive if its curvature form on tangent ⊗ fiber is positive on every nonzero tensor, and Griffiths positive if on simple tensors.

*Rules out counterexamples.* MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The curvature of a Hermitian holomorphic bundle E gives, at each point, a Hermitian form on the tensor product of the tangent space with the fiber. E is Nakano positive if this form is positive on every nonzero tensor, and Griffiths positive if only on simple tensors.

**Problem.** On a compact Kähler manifold X, a Nakano-positive bundle E satisfies Hᑫ(X,K⊗E) = 0 for q &gt; 0. Here K is the bundle of holomorphic forms of top degree.

**How the definition helps.** The curvature term in the Bochner–Kodaira identity is evaluated on sums of tensors, so Nakano positivity makes it positive and forces harmonic representatives to vanish. Griffiths positivity is not enough: the tangent bundle of ℙ² is Griffiths positive, but its tensor product with K is the cotangent bundle (our own example). The first cohomology of the cotangent bundle contains the nonzero Kähler class (our own).

**Paper or page:** [Positivity and L² Extension](https://arxiv.org/abs/2508.01753v1). It says: “Griffiths-positive but not 2-positive for k=1”

**Sources:** none listed.

### Vanishing extends multiplier subscheme sections

**Remember:** The multiplier subscheme Z is cut out by the multiplier ideal 𝒥 of holomorphic germs f with \|f\|² exp(−2φ) locally integrable, so restricting to Z has kernel twisted by 𝒥.

*Makes the theorem clean to state or prove.* MSC 32L20 (Vanishing theorems), 14F18. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The multiplier ideal 𝒥 of a singular metric with local weight exp(−2φ) consists of the holomorphic germs f with \|f\|² exp(−2φ) locally integrable. The multiplier subscheme Z is the subscheme cut out by 𝒥, so the kernel of restriction to Z is exactly the sheaf twisted by 𝒥.

**Problem.** On a compact Kähler manifold X, let a singular metric on L have curvature at least a positive multiple of the Kähler form, with multiplier subscheme Z. Every section of K⊗L on Z extends to X, where K is the bundle of holomorphic top forms.

**How the definition helps.** The obstruction to extending lies in H¹(X, K⊗L⊗𝒥), the next term of the long exact sequence for 0 → 𝒥 → 𝒪 → 𝒪<sub>Z</sub> → 0 twisted by K⊗L (our own). Nadel vanishing kills this group.

**Wikipedia:** [Nadel vanishing theorem](https://en.wikipedia.org/wiki/Nadel_vanishing_theorem). It says: “its zero variety is an analytic set.”

**Sources:**

- [A. M. Nadel, Multiplier ideal sheaves and Kähler-Einstein metrics of positive scalar curvature (1990)](https://annals.math.princeton.edu/1990/132-3/p04)

### A bounded realization makes every holomorphic map from ℂ<sup>n</sup> to a Hermitian symmetric domain constant

**Remember:** A Hermitian symmetric domain is isomorphic to a bounded connected open Ω ⊂ ℂ<sup>n</sup> where every point is an isolated fixed point of a biholomorphic involution.

*True by definition.* MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 32H02, 32A10. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A bounded symmetric domain is a bounded connected open subset Ω of ℂ<sup>n</sup> such that every point of Ω is an isolated fixed point of a holomorphic bijection s from Ω to Ω with s∘s equal to the identity. The unit disc is one: at the point 0 take s(z) = −z. A Hermitian symmetric domain is a complex manifold that is isomorphic to a bounded symmetric domain. The other definition does not use coordinates. A Hermitian symmetric space is a complex manifold with a Hermitian metric and, at every point, a holomorphic symmetry that preserves the metric. It is of noncompact type if its sectional curvature is nowhere positive and it has no flat factor ℂ<sup>k</sup>. The two definitions agree: the Harish-Chandra embedding carries every connected Hermitian symmetric space of noncompact type onto a bounded symmetric domain, and the Bergman metric makes every bounded symmetric domain such a space.

**Problem.** Every holomorphic map from ℂ<sup>n</sup> to a Hermitian symmetric domain is constant. Every holomorphic map from a compact connected complex manifold to a Hermitian symmetric domain is constant. For example, every holomorphic map from ℂ to the upper half-plane or to a Siegel upper half-space is constant.

**How the definition helps.** Compose the map with the coordinates of a bounded realization. Each coordinate is then a bounded holomorphic function on ℂ<sup>n</sup>, so it is constant by the theorem of Liouville. On a compact connected manifold it is constant by the maximum principle, and this part needs only that the domain lies in ℂ<sup>n</sup> (our own proof). The upper half-plane is not bounded, so there one first needs the map that sends τ to (τ − i)/(τ + i), which carries it onto the unit disc. The bounded realization gives such a map for every Hermitian symmetric space of noncompact type. The work is the theorem of Harish-Chandra that builds the embedding from the Lie algebra of the group of symmetries.

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “The Harish-Chandra embedding exhibits every Hermitian symmetric space of noncompact type H\* / K as a bounded symmetric domain.”

**Sources:**

- [Harish-Chandra, Representations of Semisimple Lie Groups VI: Integrable and Square-Integrable Representations, Amer. J. Math. 78 (1956)](https://doi.org/10.2307/2372674)
- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)

### A symmetry at every point forces a Hermitian symmetric space to be a Kähler manifold

**Remember:** A Hermitian symmetric space is a connected Hermitian manifold where each point is an isolated fixed point of an isometric holomorphic involution, Kähler when g(Ju, v) is closed.

*True by definition.* MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 53C35, 53C55. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hermitian manifold is a complex manifold M with an inner product g on each tangent space that varies smoothly and that multiplication by i, written J, preserves. Its 2-form is ω(u, v) = g(Ju, v). The manifold is Kähler if dω = 0. A Hermitian symmetric space is a connected Hermitian manifold in which every point p is an isolated fixed point of a symmetry s<sub>p</sub>: a holomorphic map from M to M that preserves g and has s<sub>p</sub>∘s<sub>p</sub> equal to the identity. Examples are ℂ with s<sub>p</sub>(z) = 2p − z, the Riemann sphere, and the upper half-plane with the metric (dx² + dy²)/y² and the symmetry −1/z at the point i.

**Problem.** Every Hermitian symmetric space is a Kähler manifold.

**How the definition helps.** The symmetry s<sub>p</sub> is holomorphic and preserves g, so it preserves ω and also the 3-form dω. The derivative of s<sub>p</sub> at p is −1, so s<sub>p</sub> multiplies every 3-form at p by (−1)³ = −1. So dω at p equals its own negative, and dω = 0 at every point p (our own proof). The derivative is −1 for this reason: it is a linear map A with A² = 1 that preserves g, and if Av = v for some v ≠ 0, then s<sub>p</sub> fixes the geodesic through p in the direction v, so p is not an isolated fixed point (our own). For a general Hermitian manifold, dω = 0 is a differential equation that one must check. It can fail even when a group of holomorphic maps that preserve g acts transitively, as on a Hopf surface (our own).

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “Every Hermitian symmetric space is a Kähler manifold.”

**Sources:**

- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)

### Positive complex structures make the Siegel space one orbit of the symplectic group with stabilizer U(g)

**Remember:** The Siegel space on a 2g-dimensional symplectic space (V, ψ) is the set of linear maps J with J² = −1, ψ(Jx, Jy) = ψ(x, y), and ψ(x, Jx) &gt; 0 for x ≠ 0.

*True by definition.* MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 14K10, 11F46. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let V be a real vector space of dimension 2g with a symplectic form ψ, a bilinear form that is alternating and nondegenerate. The symplectic group Sp(ψ) is the group of linear maps g with ψ(gx, gy) = ψ(x, y). A complex structure on V is a linear map J with J² = −1. It is positive for ψ if ψ(Jx, Jy) = ψ(x, y) for all x and y, and ψ(x, Jx) &gt; 0 for x ≠ 0. The Siegel space X is the set of positive complex structures. The older definition is the set of symmetric complex g × g matrices with positive definite imaginary part.

**Problem.** The group Sp(ψ) acts on X by sending J to gJg⁻¹. This action is transitive. The stabilizer of J is the unitary group of a positive definite Hermitian form on the complex vector space (V, J). So X = Sp(2g, ℝ)/U(g), a space of real dimension g(g + 1). Let ψ have integer values and determinant 1 on a lattice Λ in V. Then the orbits on X of the subgroup of Sp(ψ) that preserves Λ correspond to the isomorphism classes of principally polarized abelian varieties of dimension g. Such a variety is a complex torus with a Riemann form of determinant 1 on its lattice. A Riemann form is an alternating form E with integer values on the lattice such that E(Jx, Jy) = E(x, y) and E(Jx, x) &gt; 0 for x ≠ 0.

**How the definition helps.** The form ψ(x, Jy) is an inner product on V that J preserves. Choose a vector e₁ of length 1, then a vector e₂ of length 1 orthogonal to e₁ and Je₁, and so on. The vectors e₁, …, e<sub>g</sub>, Je₁, …, Je<sub>g</sub> form a basis in which ψ and J have standard matrices. So a linear map that carries such a basis for J to one for J′ lies in Sp(ψ) and conjugates J to J′ (our own proof). A symplectic map that commutes with J is complex linear and preserves the inner product, so it is unitary. For each J in X the form −ψ is a Riemann form on Λ for the complex structure J, and a choice of symplectic basis of the lattice is free up to the integer symplectic group (our own). The work is to match X with the symmetric matrices, and the criterion of Riemann for abelian varieties.

**Wikipedia:** [Siegel upper half-space](https://en.wikipedia.org/wiki/Siegel_upper_half-space). It says: “The symplectic group acts transitively on the Kähler structures, so the Siegel upper half-space as a homogeneous space is the orbit of a fixed Kähler structure modulo its isotropy”

**Sources:**

- [C. L. Siegel, Symplectic Geometry, Amer. J. Math. 65 (1943)](https://doi.org/10.2307/2371774)
- [C. Birkenhake and H. Lange, Complex Abelian Varieties, second edition, Grundlehren der mathematischen Wissenschaften 302, Springer, 2004](https://doi.org/10.1007/978-3-662-06307-1)

### Sending a complex structure to its eigenspace puts the Siegel space inside a compact space, so the symplectic group acts by holomorphic maps

**Remember:** The Borel embedding sends J in Siegel space to its i-eigenspace L<sub>J</sub> ⊂ V ⊗ ℂ inside the compact dual of Lagrangian g-dimensional subspaces on which ψ vanishes.

*True by definition. Confidence: medium.* MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 14M15, 32M10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let ψ be a symplectic form on a real vector space V of dimension 2g. Let X be the set of linear maps J with J² = −1, ψ(Jx, Jy) = ψ(x, y) and ψ(x, Jx) &gt; 0 for x ≠ 0. This is the Siegel upper half-space, and for g = 1 it is the upper half-plane. Let V<sub>ℂ</sub> = V ⊗ ℂ and let L<sub>J</sub> be the subspace of V<sub>ℂ</sub> on which J acts as i. It has dimension g, and ψ vanishes on it. A subspace of V<sub>ℂ</sub> with these two properties is called Lagrangian. The compact dual of X is the set of all Lagrangian subspaces of V<sub>ℂ</sub>. It is a compact complex manifold. The Borel embedding sends J to L<sub>J</sub>. For g = 1 the compact dual is the projective line.

**Problem.** The Borel embedding is one-to-one, and its image is an open subset of the compact dual. It commutes with the action of the symplectic group Sp(ψ). So X is a complex manifold on which Sp(ψ) acts by holomorphic maps. For g = 1 and ψ(x, y) = x₁y₂ − x₂y₁, the image is the upper half-plane inside the projective line, and the action is the map that sends τ to (aτ + b)/(cτ + d).

**How the definition helps.** The complex symplectic group acts on the compact dual by polynomial maps, which are holomorphic, and the subspace for gJg⁻¹ is g(L<sub>J</sub>). So the action on X is holomorphic by definition, once the image is open. The map is one-to-one because V<sub>ℂ</sub> is the direct sum of L<sub>J</sub> and its conjugate, and J is i on the first and −i on the second. The image is the set of Lagrangian subspaces on which the Hermitian form −iψ(x, x̄) is positive definite, and this condition is open (our own check). With matrices one must check by hand that (AZ + B)(CZ + D)⁻¹ is defined, symmetric and has positive definite imaginary part (our own). For a general Hermitian symmetric domain, the work is the theorem of Borel that the domain is an open subset of a compact complex manifold on which the complex group acts.

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “the natural map from H\*/K to G/P is only an inclusion onto an open subset. This inclusion is called the Borel embedding after Armand Borel.”

**Sources:**

- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)
- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, Proc. Sympos. Pure Math. 33, part 2, Amer. Math. Soc., 1979](https://doi.org/10.1090/pspum/033.2/546620)

### Taking the largest coefficient makes the Gauss norm multiplicative by reduction to polynomials

**Remember:** Over a field complete for a nontrivial absolute value \|a + b\| ≤ max(\|a\|, \|b\|), the Tate algebra K⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ has series ∑ a\_α T<sup>α</sup> with a\_α → 0 and Gauss norm max\_α \|a\_α\|.

*True by definition.* MSC 32P05 (Non-Archimedean analysis), 12J25, 13J07. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field that is complete for a nontrivial absolute value with \|a + b\| ≤ max(\|a\|, \|b\|). The Tate algebra K⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ is the ring of power series ∑ a<sub>α</sub> T<sup>α</sup> whose coefficients tend to 0. The Gauss norm of such a series f is ‖f‖ = max<sub>α</sub> \|a<sub>α</sub>\|, the largest absolute value of a coefficient.

**Problem.** The Gauss norm is multiplicative: ‖fg‖ = ‖f‖‖g‖ for all f and g in the Tate algebra. So the Tate algebra is an integral domain. In one variable, the Gauss norm is a point of the adic closed unit disc Spa(K⟨T⟩, 𝒪<sub>K</sub>⟨T⟩), the space of continuous valuations on K⟨T⟩ that are at most 1 on power series with coefficients of absolute value at most 1.

**How the definition helps.** The norm is the absolute value of one coefficient. So one can divide f and g by constants and assume ‖f‖ = ‖g‖ = 1. Then f and g have coefficients in the ring 𝒪<sub>K</sub> of elements with \|a\| ≤ 1, and norm 1 means exactly that the series is not zero modulo the ideal of elements with \|a\| &lt; 1. Modulo this ideal, f and g are nonzero polynomials over the residue field, because only finitely many coefficients have absolute value 1. Their product is nonzero, so ‖fg‖ = 1 (our own argument; the text only states the result). Another definition takes the supremum of \|f(y)\| over the unit disc of an algebraic closure of K. It gives the same norm, but multiplicativity is not visible from it (our own remark). That the Gauss norm is a point of the disc is then a check of the conditions (our own remark). The work went into the fact that a polynomial ring over a field is an integral domain.

**Wikipedia:** [Restricted power series](https://en.wikipedia.org/wiki/Restricted_power_series). It says: “Define the Gauss norm of f = ∑ a<sub>α</sub> ξ<sup>α</sup> in T<sub>n</sub> by ‖f‖ = max<sub>α</sub> \|a<sub>α</sub>\|.”

**Paper or page:** [Lemma 5.2.7](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “For each x ∈ Spa(A, A<sup>+</sup>), the norm on K(x)⟨T⟩ is the Gauss norm, and it is multiplicative.”

**Sources:**

- [S. Bosch, U. Güntzer and R. Remmert, Non-Archimedean Analysis, Grundlehren der mathematischen Wissenschaften 261, Springer, 1984](https://doi.org/10.1007/978-3-642-52229-1)
- [J. Tate, Rigid analytic spaces, Invent. Math. 12 (1971)](https://doi.org/10.1007/BF01403307)

### Amoeba complements have convex components

**Remember:** The amoeba of a Laurent polynomial is the image of its zeros with all coordinates nonzero under applying z ↦ log\|z\| to each coordinate.

*Makes the theorem clean to state or prove.* MSC 32Q02 (Special domains (Reinhardt, Hartogs, circular, tube, etc.) in ℂ<sup>n</sup> and complex manifolds), 32D10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Laurent polynomial p is a polynomial that also allows negative powers of the variables. Its amoeba is the image of its zeros with all coordinates nonzero under the map taking each coordinate z to log\|z\|. This map turns the absolute value of each monomial into the exponential of a linear function.

**Problem.** Every connected component of the complement of a polynomial amoeba is convex.

**How the definition helps.** Over each complement component, 1/p has one Laurent series, and the set where such a series converges absolutely is convex in logarithmic coordinates by Hölder’s inequality. This convergence region misses the amoeba and contains the component, so it equals the component (our own).

**Wikipedia:** [Amoeba (mathematics)](https://en.wikipedia.org/wiki/Amoeba_%28mathematics%29). It says: “Any connected component of the complement ℝⁿ ∖ 𝒜ₚ is convex.”

**Sources:** none listed.

### Hodge symmetry makes the number of holomorphic 1-forms half the first Betti number

**Remember:** The number h<sup>p,q</sup> is the dimension of the degree q cohomology of the holomorphic p-forms; on a Kähler manifold, complex conjugation exchanges p and q.

*True by definition. Confidence: medium.* MSC 32Q15 (Kähler manifolds), 14C30, 58A14. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hodge number h<sup>p,q</sup> of a compact complex manifold X is the dimension of H<sup>q</sup>(X, Ωᵖ), the qth cohomology of the sheaf of holomorphic p-forms; h<sup>p,0</sup> counts the independent holomorphic p-forms. Let X be Kähler: it has a Hermitian metric whose 2-form is closed, as every smooth projective variety has. Then Hᵏ(X, ℂ) is the direct sum of subspaces H<sup>p,q</sup>, p + q = k, of dimension h<sup>p,q</sup>, and complex conjugation sends H<sup>p,q</sup> onto H<sup>q,p</sup>. So h<sup>p,q</sup> = h<sup>q,p</sup> (Hodge symmetry).

**Problem.** On a compact Kähler manifold, the number of independent holomorphic 1-forms is half the first Betti number, so it depends only on the topology. The Iwasawa manifold has first Betti number 4 and three independent holomorphic 1-forms, so it has no Kähler metric, although its odd Betti numbers are even.

**How the definition helps.** For k = 1, H¹(X, ℂ) = H<sup>1,0</sup> ⊕ H<sup>0,1</sup>, where H<sup>1,0</sup> is the space of holomorphic 1-forms, and symmetry makes the first Betti number 2h<sup>1,0</sup>. The Iwasawa manifold is the group of upper triangular complex 3 × 3 matrices with 1 on the diagonal, divided by the left action of those with entries in ℤ\[i\]. With z₁, z₂ the entries next to the diagonal and z₃ the corner, dz₁, dz₂ and dz₃ − z₁dz₂ are independent holomorphic 1-forms, and the last is not closed (our own); on a compact Kähler manifold every holomorphic form is closed. The work is the Hodge decomposition, by harmonic forms (our own).

**Wikipedia:** [Hodge theory](https://en.wikipedia.org/wiki/Hodge_theory), [Iwasawa manifold](https://en.wikipedia.org/wiki/Iwasawa_manifold). It says: “Among the properties of Hodge numbers are Hodge symmetry h<sup>p,q</sup> = h<sup>q,p</sup> (because H<sup>p,q</sup>(X) is the complex conjugate of H<sup>q,p</sup>(X)) and h<sup>p,q</sup> = h<sup>n−p,n−q</sup> (by Serre duality).”

**Sources:**

- [C. Voisin, Hodge Theory and Complex Algebraic Geometry I, Cambridge University Press, 2002](https://doi.org/10.1017/CBO9780511615344)

### Kähler closedness excludes Hopf obstruction

**Remember:** A Hermitian metric on a complex manifold is Kähler when its associated real two-form is closed.

*Rules out counterexamples. Confidence: medium.* MSC 32Q15 (Kähler manifolds). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hermitian metric on a complex manifold is Kähler when its associated real two-form is closed.

**Problem.** On a compact Kähler manifold, every exact differential form of pure type equals ∂∂̄u for some form u. Here ∂ and ∂̄ are the two parts of exterior differentiation in complex coordinates.

**How the definition helps.** The Kähler condition makes the Laplacians of d, ∂ and ∂̄ agree up to a factor 2, so one set of harmonic forms serves all three (our own). With one harmonic theory, Hodge theory writes every exact pure-type form as ∂∂̄u. On the Hopf surface, ℂ² ∖ {0} modulo z \~ 2z, the nonzero form i∂∂̄log\|z\|² is exact because ∂̄log\|z\|² descends (our own counterexample). A global potential would be plurisubharmonic on a compact manifold, hence constant by the maximum principle (our own).

**Wikipedia:** [Bott–Chern cohomology](https://en.wikipedia.org/wiki/Bott%E2%80%93Chern_cohomology). It says: “are closely connected with the ∂∂̄-lemma.”

**Sources:** none listed.

### Odd-degree Betti numbers of compact Kähler manifolds are even

**Remember:** A Hermitian metric on a complex manifold is Kähler when its imaginary part is a closed real two-form.

*Rules out counterexamples.* MSC 32Q15 (Kähler manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Hermitian metric on a complex manifold is Kähler when its imaginary part, a real two-form, is closed.

**Problem.** A Betti number is the dimension of a cohomology group with complex coefficients. On a compact Kähler manifold, each odd-degree Betti number is even.

**How the definition helps.** On a compact Kähler manifold, Hodge theory splits cohomology into types (p,q), and complex conjugation swaps the types (p,q) and (q,p). In odd degree p + q the types (p,q) and (q,p) are distinct, so conjugation pairs the summands in pairs of equal dimension. A compact Hopf surface has first Betti number one, so it has no Kähler metric (our own example).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “A simple consequence of Hodge theory is that every odd Betti number b₂ₐ₊₁ of a compact Kähler manifold is even, by Hodge symmetry.”

**Sources:** none listed.

### Primitive classes split Kähler cohomology

**Remember:** On a compact Kähler manifold, a cohomology class is primitive when its harmonic representative is orthogonal to every form wedged with the Kähler form.

*True by definition.* MSC 32Q15 (Kähler manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact Kähler manifold, let L be the operator that wedges a form with the Kähler form. A harmonic form is primitive when the adjoint of L kills it, that is, when it is orthogonal to the image of L. A cohomology class is primitive when its harmonic representative is.

**Problem.** Each class of type (p,q) splits uniquely into a primitive class and L applied to a class of type (p−1,q−1). The two summands are orthogonal for the inner product on harmonic forms.

**How the definition helps.** The adjoint kills exactly the orthogonal complement of the image of L, so harmonic forms split orthogonally into primitive forms and the image of L (our own). The Kähler identities make L and its adjoint preserve harmonic forms, and Hodge theory identifies harmonic forms with classes.

**Paper or page:** [Hodge-Riemann property of Griffiths positive matrices with (1,1)-form entries](https://arxiv.org/abs/2211.11578v3). It says: “H<sup>p,q</sup>(X,\\mathbb{C} )=\\Big (\\{\\omega \\}\\smile H<sup>p-1,q-1</sup>(X,\\mathbb{C} )\\Big )\\oplus P<sup>p,q</sup>(X,\\mathbb{C} )”

**Sources:** none listed.

### The Kähler condition makes the Laplacians agree and gives the Hodge decomposition

**Remember:** A Kähler manifold is a complex manifold with a Hermitian metric whose 2-form is closed, or whose complex structure is parallel for the Levi-Civita connection.

*Makes the theorem clean to state or prove.* MSC 32Q15 (Kähler manifolds), 53C55, 58A14. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Kähler manifold is a complex manifold with a Hermitian metric whose associated 2-form ω is closed. Equivalently, the complex structure is parallel for the Levi-Civita connection of the metric.

**Problem.** On a compact Kähler manifold, the r-th cohomology group with complex coefficients is the direct sum of the Dolbeault groups of type (p, q) with p + q = r. The Dolbeault group of type (p, q) is the ∂̄-closed (p,q)-forms modulo the ∂̄-exact ones.

**How the definition helps.** The Kähler identities make the de Rham Laplacian twice each Dolbeault Laplacian, so a form is harmonic exactly when each (p,q) part is. Hodge theory gives each class one harmonic representative, so the splitting passes to cohomology. The Hopf surface S¹ × S³ has first Betti number one, but every closed 1-form of pure type on it is zero (our own example). So its harmonic 1-forms do not split by type (our own).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “If X is Kähler, the Kähler identities imply these Laplacians are all the same up to a constant”

**Sources:**

- [E. Kähler, Über eine bemerkenswerte Hermitesche Metrik, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 9 (1933) 173–186](https://doi.org/10.1007/BF02940642)

### An exhaustion separates its own sublevels

**Remember:** A function is plurisubharmonic if upper semicontinuous and subharmonic on every holomorphic disc; the plurisubharmonic hull of compact K is all x with u(x) ≤ sup<sub>K</sub> u for all such u.

*True by definition.* MSC 32Q28 (Stein manifolds), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function on a complex manifold X is plurisubharmonic if it is upper semicontinuous and subharmonic along every holomorphic disc. The plurisubharmonic hull of a compact set K is the set of points x with u(x) ≤ sup<sub>K</sub> u for every plurisubharmonic function u on X.

**Problem.** Let ρ be a smooth strictly plurisubharmonic function on a Stein manifold with compact sets {ρ ≤ c} for every real c. Each such set equals its holomorphic hull, defined like the plurisubharmonic hull with \|f\| for holomorphic functions f in place of u.

**How the definition helps.** For K = {ρ ≤ c}, the function ρ itself exceeds c at every outside point, so the hull adds nothing (our own). On a Stein manifold this hull equals the holomorphic hull, which gives the result (our own).

**Paper or page:** [The Oka principle for tame families of Stein manifolds](https://arxiv.org/abs/2510.25887v1). It says: “the sublevel set {ρ ≤ c} ⊂ T × X is proper and 𝒥-convex.”

**Sources:**

- [Franc Forstnerič and Álfheiður Sigurðardóttir, The Oka principle for tame families of Stein manifolds (2026)](https://doi.org/10.1090/btran/257)

### Chern classes classify Stein line bundles

**Remember:** The analytic Picard group Pic(X) = H¹(X, 𝒪\*) of holomorphic line bundles under tensor product sits in exact H¹(X, 𝒪) → Pic(X) → H²(X, ℤ) → H²(X, 𝒪) via the first Chern class.

*True by definition.* MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The analytic Picard group of X is the group of holomorphic line bundles up to isomorphism under tensor product, equal to H¹(X,𝒪\*) for nowhere-zero holomorphic functions 𝒪\*. The exponential sequence makes H¹(X,𝒪) → Pic(X) → H²(X,ℤ) → H²(X,𝒪) exact, with the first Chern class as the middle map (our own).

**Problem.** The first Chern class identifies the analytic Picard group of a Stein manifold X with H²(X, ℤ).

**How the definition helps.** Cartan’s Theorem B makes H¹(X,𝒪) and H²(X,𝒪) vanish on a Stein manifold, so the middle map is a bijection (our own).

**nLab:** [Oka principle](https://ncatlab.org/nlab/show/Oka+principle). It says: “holomorphic line bundles over Stein manifolds are fully classified by their first Chern class”

**Sources:**

- [Kiyosi Oka, Sur les fonctions analytiques de plusieurs variables. III–Deuxième problème de Cousin (1939)](https://doi.org/10.32917/hmj/1558490525)

### Closed submanifolds inherit Stein embeddings

**Remember:** A complex manifold is Stein if it admits a holomorphic embedding with closed image in some ℂ<sup>N</sup>.

*True by definition.* MSC 32Q28 (Stein manifolds), 32Q40. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold is Stein if it admits a holomorphic embedding with closed image in some ℂᴺ.

**Problem.** Every closed complex submanifold of a Stein manifold is Stein.

**How the definition helps.** In our own proof, restricting the embedding leaves its image closed in the same Euclidean space. The embedding theorem of Remmert, Bishop and Narasimhan connects this description with the conditions on holomorphic functions.

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “Every closed sub-complex manifold of a Stein manifold is itself Stein.”

**Sources:** none listed.

### Holomorphic forms compute Stein cohomology

**Remember:** Holomorphic de Rham cohomology is the closed global holomorphic forms modulo exterior derivatives of global holomorphic forms.

*Makes the theorem clean to state or prove.* MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The holomorphic de Rham cohomology of a complex manifold is the cohomology of the complex of global holomorphic forms with the exterior derivative. In each degree it is the closed holomorphic forms modulo the derivatives of global holomorphic forms.

**Problem.** On a Stein manifold, holomorphic de Rham cohomology equals singular cohomology with complex coefficients.

**How the definition helps.** By the holomorphic Poincaré lemma, closed holomorphic forms of positive degree have local holomorphic primitives, so the sheaves of holomorphic forms resolve the constant sheaf ℂ (our own). So the global complex computes singular cohomology whenever these sheaves have no higher cohomology (our own). Cartan’s Theorem B gives exactly this vanishing on a Stein manifold (our own).

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “The holomorphic de Rham cohomology of Stein manifolds coincides with ordinary de Rham cohomology (with complex coefficients).”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)

### On Stein manifolds sheaf cohomology solves the first Cousin problem

**Remember:** First Cousin data are meromorphic functions f<sub>i</sub> on an open cover whose differences f<sub>i</sub> − f<sub>j</sub> are holomorphic on overlaps, forming a cocycle in H¹(M, 𝒪).

*Makes the theorem clean to state or prove.* MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** First Cousin data on a complex manifold M are meromorphic functions fᵢ on the sets Uᵢ of an open cover whose differences fᵢ − fⱼ are holomorphic on overlaps. These differences form a cocycle, which has a class in H¹(M, 𝒪) for the sheaf 𝒪 of holomorphic functions.

**Problem.** Let meromorphic functions fᵢ on an open cover Uᵢ of a Stein manifold have holomorphic differences on every overlap. There is a global meromorphic function f such that f − fᵢ is holomorphic on every Uᵢ.

**How the definition helps.** A zero class means fᵢ − fⱼ = gᵢ − gⱼ with gᵢ holomorphic on Uᵢ, so f = fᵢ − gᵢ is one global function. Cartan’s Theorem B makes H¹(M, 𝒪) zero on a Stein manifold. On a compact complex torus the problem can fail, since no elliptic function has only one simple pole (our own example).

**Wikipedia:** [Cousin problems](https://en.wikipedia.org/wiki/Cousin_problems), [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “the first Cousin problem is always solvable provided that the first cohomology group H¹(M,O) vanishes. In particular, by Cartan's theorem B, the Cousin problem is always solvable if M is a Stein manifold.”

**Sources:**

- [K. Stein, Analytische Funktionen mehrerer komplexer Veränderlichen zu vorgegebenen Periodizitätsmoduln und das zweite Cousinsche Problem, Mathematische Annalen 123 (1951)](https://doi.org/10.1007/bf02054949)

### Stein exhaustions bound handle dimensions

**Remember:** A complex manifold is Stein if it has a smooth exhaustion function with compact sublevel sets, nondegenerate critical points, and positive definite complex Hessian.

*True by definition.* MSC 32Q28 (Stein manifolds), 32Q55. arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex manifold of dimension n is Stein if it has a smooth exhaustion function, one with compact sublevel sets, with nondegenerate critical points and positive definite complex Hessian.

**Problem.** A Stein manifold of complex dimension n has the homotopy type of a space built by attaching balls of real dimension at most n.

**How the definition helps.** A positive complex Hessian means that the real Hessian is never negative on both v and iv (our own). A real subspace of dimension above n contains some nonzero v together with iv, so the real Hessian is negative definite only on subspaces of dimension at most n (our own). Morse theory builds the manifold up to homotopy by attaching one ball at each critical point (our own). The dimension of the ball is the largest dimension of a subspace on which the real Hessian is negative definite, so it is at most n (our own).

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “Being a Stein manifold is equivalent to being a (complex) strongly pseudoconvex manifold.”

**Sources:**

- [Grauert, On Levi’s Problem and the Imbedding of Real-Analytic Manifolds (1958)](https://doi.org/10.2307/1970257)
- [Andreotti and Frankel, The Lefschetz Theorem on Hyperplane Sections (1959)](https://doi.org/10.2307/1970034)

### Stein global sections preserve exactness

**Remember:** A complex manifold is Stein when every coherent analytic sheaf, locally finitely presented over holomorphic functions, has zero cohomology in all positive degrees.

*True by definition.* MSC 32Q28 (Stein manifolds), 32C35. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The cohomological definition calls a complex manifold Stein when every coherent analytic sheaf, one locally given by finitely presented modules over holomorphic functions, has zero cohomology in all positive degrees.

**Problem.** On a Stein manifold, every short exact sequence of coherent analytic sheaves stays exact on global sections. In particular, every global section of the quotient lifts to the middle sheaf.

**How the definition helps.** In the long exact sequence, the obstruction to lifting a global section of the quotient lies in H¹ of the kernel, which this definition makes zero (our own). Cartan’s Theorem B and its converse show that this agrees with the definition by a closed holomorphic embedding in ℂᴺ.

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the positive-degree abelian sheaf cohomology with values in any analytic coherent sheaf on any Stein manifold vanishes”

**Wikipedia:** [Cartan's theorems A and B](https://en.wikipedia.org/wiki/Cartan%27s_theorems_A_and_B). It says: “then X is Stein (resp. affine)”

**Sources:** none listed.

### Strict Stein exhaustions exclude compact curves

**Remember:** A complex manifold is Stein if it has a smooth strictly plurisubharmonic exhaustion function with compact sublevel sets and everywhere positive definite complex Hessian.

*Rules out counterexamples.* MSC 32Q28 (Stein manifolds), 32U10. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex manifold is Stein if it admits a smooth exhaustion function, one with compact sublevel sets, that is strictly plurisubharmonic: its complex Hessian is positive definite everywhere.

**Problem.** A Stein manifold contains no compact complex submanifold of positive dimension.

**How the definition helps.** The restriction of a strictly plurisubharmonic function to a complex submanifold is again strictly plurisubharmonic (our own). On a compact submanifold of positive dimension the restricted function would attain a maximum, which a strictly plurisubharmonic function cannot do (our own). Strictness matters: on ℙ¹ × ℂ, the squared modulus of the second coordinate is an exhaustion whose complex Hessian vanishes along every ℙ¹ fiber (our own). Grauert’s theorem matches this definition with the usual one.

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “Being a Stein manifold is equivalent to being a (complex) strongly pseudoconvex manifold.”

**Sources:** none listed.

### Integral Kähler classes exclude nonprojective tori

**Remember:** A Hodge metric is a Kähler metric whose closed positive Kähler two-form has integer integrals over every integral two-cycle.

*Rules out counterexamples.* MSC 32Q40 (Embedding theorems for complex manifolds), 32J27. arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hodge metric is a Kähler metric whose Kähler form, the closed positive two-form of the metric, has integer integrals over every integral two-cycle.

**Problem.** A compact complex manifold embeds holomorphically into projective space exactly when it admits a Hodge metric.

**How the definition helps.** Integrality lets the Kähler form represent the first Chern class of a holomorphic line bundle, which is then positive (our own). Kodaira’s embedding theorem shows that sections of a high power of this positive bundle embed the manifold in projective space. Conversely, pulling back the normalized Kähler form of projective space gives a Hodge metric (our own). A generic complex torus of dimension at least two is Kähler but has no positive integral class, so it is not projective (our own).

**nLab:** [Hodge manifold](https://ncatlab.org/nlab/show/Hodge+manifold). It says: “A Hodge manifold is a Kähler manifold whose canonical differential 2-form is integral.”

**Wikipedia:** [Kodaira embedding theorem](https://en.wikipedia.org/wiki/Kodaira_embedding_theorem). It says: “there is a complex-analytic embedding of M into complex projective space of some high enough dimension N.”

**Sources:**

- [Kodaira, On Kähler Varieties of Restricted Type (1954)](https://doi.org/10.2307/1969701)

### Compact hyperbolicity survives products

**Remember:** A complex manifold is Brody hyperbolic when every holomorphic map from the complex plane into it is constant.

*True by definition.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds), 32F45. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold is Brody hyperbolic if every holomorphic map from the complex plane into it is constant.

**Problem.** A product of two nonempty complex manifolds is Brody hyperbolic exactly when both factors are. For compact manifolds the same holds for Kobayashi hyperbolicity, where the pseudodistance built from chains of holomorphic discs separates points.

**How the definition helps.** A map from ℂ into a product is constant exactly when both projections are, so the product has a nonconstant entire curve exactly when a factor does (our own). By Brody’s theorem, a compact manifold is Kobayashi hyperbolic exactly when it is Brody hyperbolic, which gives the second claim (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “Brody's theorem says that a compact complex space X is Kobayashi hyperbolic if and only if every holomorphic map ℂ → X is constant.”

**Sources:**

- [Robert Brody, Compact Manifolds and Hyperbolicity (1978)](https://doi.org/10.2307/1998216)

### Complete Kobayashi distance gives tautness

**Remember:** A complex manifold is taut when any sequence of holomorphic unit-disc maps has a subsequence converging uniformly on compact sets or diverging compactly outside every compact set.

*True by definition.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex manifold is taut if every sequence of holomorphic maps from the unit disc into it has a subsequence that either converges uniformly on compact sets or diverges compactly. Diverging compactly means each compact set of the disc is eventually mapped outside each compact set of the manifold.

**Problem.** Every complex manifold whose Kobayashi distance is a complete metric is taut. The Kobayashi distance is the largest pseudodistance that no holomorphic map from the unit disc, with its Poincaré distance, increases.

**How the definition helps.** Completeness makes closed Kobayashi balls compact, by the Hopf–Rinow theorem for length spaces. If the discs do not diverge compactly, then after passing to a subsequence some points of one compact set of the disc have images in one compact set (our own). Holomorphic maps do not increase Kobayashi distance, so each smaller closed disc lands in one compact ball (our own). The Arzelà–Ascoli theorem then gives a subsequence converging uniformly on compact sets.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “the Kobayashi pseudometric dₓ is defined as the largest pseudometric on X”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, Theorem 2.3.18 (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)

### Entire curves test compact hyperbolicity

**Remember:** A manifold is Brody hyperbolic if every holomorphic map from ℂ is constant, and Kobayashi hyperbolic if its disc-chain pseudodistance separates points.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex manifold is Brody hyperbolic if every holomorphic map from ℂ into it is constant, and Kobayashi hyperbolic if its Kobayashi pseudodistance separates points. That pseudodistance is the infimum of total hyperbolic lengths of chains of holomorphic discs joining the two points.

**Problem.** For compact complex manifolds, Brody hyperbolicity and Kobayashi hyperbolicity agree. The equivalence can fail without compactness.

**How the definition helps.** Brody’s theorem gives the equivalence for compact targets, because discs with unbounded derivatives rescale to a nonconstant entire curve. Without compactness, the union of the unit bidisc and {0 &lt; \|w\| &lt; 1, \|zw\| &lt; 1} has only constant entire curves, by boundedness (our own example). Yet for 0 &lt; a &lt; 1 the discs ζ ↦ (Nζ, ζ(ζ − a/N)/(2N)) join (0,0) to (a,0) at distance tending to zero (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “a compact complex space X is Kobayashi hyperbolic if and only if every holomorphic map ℂ → X is constant.”

**Sources:**

- [Robert Brody, Compact manifolds in hyperbolicity (1978)](https://doi.org/10.1090/S0002-9947-1978-0470252-3)

### Hyperbolic embeddings remove essential singularities

**Remember:** An open U ⊂ X is hyperbolically embedded if distinct points in its closure have neighborhoods whose parts in U stay a positive Kobayashi distance apart.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let U be open in a compact complex manifold X, and let d be the Kobayashi distance of U, built from chains of holomorphic discs in U. U is hyperbolically embedded in X if any two distinct points of its closure have neighborhoods whose parts in U are a positive d-distance apart.

**Problem.** Every holomorphic map from a punctured disc into a hyperbolically embedded U extends across the puncture as a holomorphic map to X.

**How the definition helps.** Small circles around the puncture have Kobayashi diameter tending to zero, and holomorphic maps shrink this distance, so each image circle stays near one closure point (our own). Kiernan’s argument shows that these points have one limit, which gives the extension. Without separation the result fails: exp(1/z) maps into the punctured plane with an essential singularity.

**Paper or page:** [Nevanlinna Pair and Algebraic Hyperbolicity](https://arxiv.org/abs/2102.04624). It says: “If X ∖ D is hyperbolically imbedded in X, then X ∖ D is quantitatively big Picard.”

**Sources:**

- [Nevanlinna Pair and Algebraic Hyperbolicity, Theorem 1.1](https://arxiv.org/abs/2102.04624)
- [Peter Kiernan, Hyperbolically imbedded spaces and the big Picard theorem (1973), Theorem 1](https://doi.org/10.1007/BF01351589)

### Negative Euler characteristic selects disc covers

**Remember:** A genus-g Riemann surface with r points removed is hyperbolic when its Euler characteristic 2 − 2g − r is negative.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Remove r distinct points from a compact connected Riemann surface of genus g. The resulting curve is hyperbolic when its Euler characteristic 2 − 2g − r is negative, that is, when 2g − 2 + r &gt; 0.

**Problem.** A curve of this form is hyperbolic exactly when its universal holomorphic cover is the unit disc.

**How the definition helps.** By uniformization the universal cover is the sphere, the plane or the disc. Quotients of the sphere and the plane are only the sphere, the plane, the punctured plane and tori, all with Euler characteristic at least zero (our own). So negative Euler characteristic leaves exactly the disc (our own).

**nLab:** [hyperbolic curves](https://ncatlab.org/nlab/show/hyperbolic+curves). It says: “We say that X is hyperbolic if 2g−2+r &gt; 0.”

**Sources:** none listed.

### Uniform negative curvature gives hyperbolicity

**Remember:** The infinitesimal Kobayashi length of v at x is the infimum of 1/r over holomorphic unit discs with f(0) = x and f′(0) = rv.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let v be a tangent vector at a point x of a complex manifold. Its infinitesimal Kobayashi length is the infimum of 1/r over r &gt; 0 and holomorphic maps f from the unit disc with f(0) = x and f′(0) = rv. A vector is short exactly when some disc moves fast in its direction.

**Problem.** Suppose a Kähler metric has holomorphic sectional curvature, its curvature along complex tangent lines, bounded above by a negative constant. Then the Kobayashi distance, the infimum of lengths of chains of holomorphic discs, separates points, and it is complete if the metric is.

**How the definition helps.** A negative upper bound on curvature gives, by the Ahlfors–Schwarz lemma, a uniform bound on disc derivatives, so Kobayashi length is at least a constant times the metric length. Royden’s theorem turns this length bound into a distance bound, which gives both claims (our own). The plane with metric exp(2\|z\|²)\|dz\|² has negative curvature tending to zero, and its Kobayashi distance vanishes.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “holomorphic sectional curvature bounded above by a negative constant, then X is Kobayashi hyperbolic.”

**Sources:** none listed.

### Group actions supply Oka sprays

**Remember:** A dominating spray on Y is a holomorphic bundle-to-Y map sending each zero over y to y with surjective fiber derivative at zero.

*Makes the theorem clean to state or prove.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A dominating spray on Y is a holomorphic map s from a holomorphic vector bundle over Y to Y, sending each zero vector over y to y. Its derivative along each fiber at zero must reach every tangent direction at y.

**Problem.** Every complex manifold with a transitive holomorphic action of a complex Lie group has a dominating spray. Hence it is Oka: each holomorphic map into it from a neighborhood of a compact convex set in ℂⁿ is a uniform limit there of entire maps.

**How the definition helps.** For a transitive action of a complex Lie group G, the map s(y, v) = exp(v)·y on the trivial bundle with fiber the Lie algebra is a spray (our own). Its fiber derivative at zero is the derivative of the orbit map, which is onto because the orbit is all of Y (our own). Gromov’s theorem says a dominating spray makes Y Oka (our own).

**nLab:** [Oka manifold](https://ncatlab.org/nlab/show/Oka+manifold). It says: “Every complex Lie group and every coset space (homogeneous space) of complex Lie groups is an Oka manifold.”

**Sources:**

- [Mikhail Gromov, Oka’s Principle for Holomorphic Sections of Elliptic Bundles (1989)](https://doi.org/10.2307/1990897)

### Holomorphic coverings preserve Oka approximation

**Remember:** A complex manifold Y is Oka if every holomorphic map near a compact convex set in ℂⁿ is a uniform limit on it of holomorphic maps ℂⁿ → Y.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A complex manifold Y is Oka if it passes the convex approximation test in every dimension n. A test map is a holomorphic map into Y defined near a compact convex set in ℂⁿ. Each test map must be a uniform limit, on the convex set, of holomorphic maps ℂⁿ → Y.

**Problem.** For a holomorphic covering between connected complex manifolds, the total space is Oka exactly when the base is Oka.

**How the definition helps.** Convex sets are simply connected, so a test map into the base lifts to the cover on a convex neighborhood (our own). Approximating the lift upstairs and projecting down approximates the test map (our own). Conversely, for a test map upstairs, entire approximations of its projection lift to the cover, and the lifts that start near the test map converge to it (our own). Forstnerič’s theorem says the convex test is equivalent to the full Oka property (our own).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “If Y → Z is an Oka map of connected complex manifolds, then Y is an Oka manifold if and only if Z is an Oka manifold.”

**Sources:**

- [Franc Forstnerič, Stein Manifolds and Holomorphic Mappings (2011)](https://doi.org/10.1007/978-3-642-22250-4)
- [Franc Forstnerič, Oka maps (2010)](https://doi.org/10.1016/j.crma.2009.12.004)

### Holomorphic retracts inherit Oka approximation

**Remember:** A complex manifold Y is Oka if every holomorphic map near a compact convex set in ℂⁿ is a uniform limit on it of holomorphic maps ℂⁿ → Y.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A complex manifold Y is Oka if it passes the convex approximation test in every dimension n. A test map is a holomorphic map into Y defined near a compact convex set in ℂⁿ. Each test map must be a uniform limit, on the convex set, of holomorphic maps ℂⁿ → Y.

**Problem.** A holomorphic retract of an Oka manifold X is Oka. A retract Y has holomorphic maps i from Y to X and r back to Y with r ∘ i equal to the identity.

**How the definition helps.** For a test map f into Y, approximate i ∘ f by entire maps into X and then apply r (our own). Composing with r keeps the approximations close on the compact set, so this gives entire maps into Y close to r ∘ i ∘ f = f (our own). The main theorem of Oka theory says the convex test is equivalent to the full Oka principle (our own).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “Furthermore, all these Oka properties are pairwise equivalent.”

**Sources:**

- [Franc Forstnerič, Runge approximation on convex sets implies the Oka property (2006)](https://doi.org/10.4007/annals.2006.163.689)

### Isomorphism bundles give holomorphic uniqueness

**Remember:** The isomorphism bundle of two equal-rank vector bundles has invertible fiber maps as fibers, so its sections are bundle isomorphisms.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The isomorphism bundle of two holomorphic vector bundles of equal rank has, at each point, the invertible linear maps between their fibers. A continuous or holomorphic bundle isomorphism is exactly a continuous or holomorphic section of it (our own).

**Problem.** Topologically isomorphic holomorphic vector bundles over a Stein manifold are holomorphically isomorphic.

**How the definition helps.** Each fiber is a copy of the group of invertible complex matrices, which is an Oka manifold (our own). The Oka principle for sections over a Stein manifold deforms a continuous section to a holomorphic one, giving a holomorphic isomorphism (our own).

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the holomorphic and the topological classification of complex vector bundles on X coincide.”

**Sources:**

- [Hans Grauert, Analytische Faserungen über holomorph-vollständigen Räumen (1958)](https://doi.org/10.1007/BF01351803)
- [Mikhail Gromov, Oka’s Principle for Holomorphic Sections of Elliptic Bundles (1989)](https://doi.org/10.2307/1990897)

### Oka interpolation needs continuous extension

**Remember:** Y has the Oka interpolation property if any continuous map from a Stein space X holomorphic on a closed subvariety A homotopes to a holomorphic map while fixing A.

*Rules out counterexamples.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold Y has the Oka interpolation property if the following holds for every Stein space X and closed complex subvariety A. Every continuous map X → Y holomorphic on A admits a homotopy to a holomorphic map, fixed on A throughout.

**Problem.** A holomorphic map from a closed complex subvariety of a Stein space to a manifold with the Oka interpolation property extends holomorphically if it extends continuously.

**How the definition helps.** Interpolation keeps the prescribed values fixed while deforming a continuous extension to a holomorphic one (our own). On the curve zw = 1 in ℂ², projection to z maps the loop \|z\| = 1 once around zero (our own). The loop contracts in ℂ², so this projection cannot extend continuously to ℂ² with values in the punctured plane (our own).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “f: X → Y is a continuous map which is holomorphic on a neighbourhood of K and on X′”

**Sources:**

- [Franc Forstnerič, Stein Manifolds and Holomorphic Mappings (2011)](https://doi.org/10.1007/978-3-642-22250-4)

### Oka products approximate by components

**Remember:** A complex manifold Y is Oka if every holomorphic map near a compact convex set in ℂⁿ is a uniform limit on it of holomorphic maps ℂⁿ → Y.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A complex manifold Y is Oka if it passes the convex approximation test in every dimension n. A test map is a holomorphic map into Y defined near a compact convex set in ℂⁿ. Each test map must be a uniform limit, on the convex set, of holomorphic maps ℂⁿ → Y.

**Problem.** A finite product of Oka manifolds is Oka.

**How the definition helps.** A test map into a product is a pair of test maps, and pairs of entire approximations approximate the pair (our own). The main theorem says this convex test is equivalent to the Oka principle for maps from Stein spaces (our own).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “A complex manifold Y which enjoys CAP has all Oka properties”

**Sources:**

- [Franc Forstnerič, Runge approximation on convex sets implies the Oka property (2006)](https://doi.org/10.4007/annals.2006.163.689)

### A tensor test for complex structures, by the Newlander–Nirenberg theorem

**Remember:** An almost complex structure J with J² = −Id is integrable when its Nijenhuis tensor N(X,Y) = \[JX,JY\] − J\[JX,Y\] − J\[X,JY\] − \[X,Y\] vanishes identically.

*True by definition.* MSC 32Q60 (Almost complex manifolds), 53C15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An almost complex structure is a tangent bundle endomorphism J with J² = −Id. Its Nijenhuis tensor N(X,Y) = \[JX,JY\] − J\[JX,Y\] − J\[X,JY\] − \[X,Y\] vanishes exactly when brackets of i-eigenvector fields of J are again i-eigenvector fields. J is integrable when N vanishes everywhere.

**Problem.** A manifold with an almost complex structure J has holomorphic charts in which J is multiplication by i exactly when J is integrable.

**How the definition helps.** Vanishing of N is a condition on J and brackets alone (our own), and the Newlander–Nirenberg theorem builds local holomorphic coordinates from it. Conversely, in complex coordinates the standard J has vanishing N (our own).

**Wikipedia:** [Almost complex manifold](https://en.wikipedia.org/wiki/Almost_complex_manifold). It says: “Since the existence of an integrable almost complex structure is equivalent to the existence of a complex structure, this is sometimes taken as the definition of a complex structure.”

**Sources:**

- [A. Newlander and L. Nirenberg, Complex analytic coordinates in almost complex manifolds, Annals of Mathematics 65 (1957) 391–404](https://doi.org/10.2307/1970051)

### Asphericity rules out sphere bubbles

**Remember:** A symplectic manifold (M,ω) is symplectically aspherical when ω integrates to zero over every S² → M, and J is ω-tame when ω(v,Jv) &gt; 0 for v ≠ 0.

*Rules out counterexamples.* MSC 32Q65 (Pseudoholomorphic curves), 53D35. arXiv math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A symplectic manifold (M,ω) is symplectically aspherical when ω integrates to zero over every map of a 2-sphere into M. An almost complex structure J is ω-tame when ω(v,Jv) &gt; 0 for every nonzero tangent vector v.

**Problem.** Let M be closed and symplectically aspherical, with ω-tame J. Then every sequence of J-holomorphic maps from one fixed closed Riemann surface, in one homology class, has a smoothly convergent subsequence.

**How the definition helps.** With a fixed domain, Gromov's theorem allows only bubbles as a failure of convergence. Each bubble is a nonconstant J-holomorphic sphere, which has positive area because J is ω-tame, but asphericity gives it zero area (our own). Removed counterexample: in CP², the conics xy = εz² split into two lines as ε → 0, one a bubble (our own).

**Wikipedia:** [Gromov's compactness theorem (topology)](https://en.wikipedia.org/wiki/Gromov%27s_compactness_theorem_%28topology%29). It says: “If the complex structures on the curves in the sequence do not vary, only bubbles can occur; nodes can occur only if the complex structures on the domain are allowed to vary.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)

### Compatibility makes energy equal symplectic area

**Remember:** J with J² = −1 is ω-compatible when ω(v,Jw) is a Riemannian metric, and a J-holomorphic curve has complex-linear du with energy ½∫\|du\|².

*True by definition.* MSC 32Q65 (Pseudoholomorphic curves), 53D45. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An almost complex structure J squares to −1 on each tangent space. It is compatible with ω when g(v,w) = ω(v,Jw) is a Riemannian metric. A J-holomorphic curve is a map u from a Riemann surface with complex linear differential, and its energy is ½∫\|du\|² in g.

**Problem.** If J is compatible with ω, every closed J-holomorphic curve in the homology class A has energy ω(A). So all such curves in one class share one energy bound, the main hypothesis of Gromov's compactness theorem.

**How the definition helps.** For every map, half of \|du\|² equals u\*ω plus the square of the part of du that is not complex linear (our own). On a J-curve that part vanishes, so the energy is ∫u\*ω, the pairing of \[ω\] with A. Without a taming form, curves in one class need not have bounded energy (our own).

**Wikipedia:** [Gromov's compactness theorem (topology)](https://en.wikipedia.org/wiki/Gromov%27s_compactness_theorem_%28topology%29). It says: “the energy of such a pseudoholomorphic curve is given by the integral of the target symplectic form over the curve, and thus by evaluating the cohomology class of that symplectic form on the homology class of the curve.”

**Paper or page:** [A proof of Gromov's non-squeezing theorem](https://arxiv.org/abs/2412.18462v1). It says: “Let u:S→X be J-holomorphic, then E(u)=∫<sub>S</sub> u\*ω=∫<sub>S</sub> ‖du‖²\_μ vol<sub>h</sub>. In particular, E(u)≥0 and the equality holds if and only if u is constant.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)
- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Complex orientations make J-curve intersections positive

**Remember:** An almost complex structure J orients every J-complex line—and hence every J-curve tangent plane—by making (v, Jv) a positive basis.

*Rules out counterexamples.* MSC 32Q65 (Pseudoholomorphic curves), 57K43. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On an almost complex 4-manifold, J gives a complex orientation to each tangent space and to each J-complex line in it: (v, Jv) is a positive basis of a line. Each tangent plane of a J-holomorphic curve is a J-complex line, so the curve carries this orientation.

**Problem.** Two closed J-holomorphic curves with no common component, in homology classes A and B of a 4-manifold, meet in finitely many points. Each point adds a positive integer to the intersection number A·B, so A·B ≥ 0, and A·B = 0 exactly when the curves are disjoint.

**How the definition helps.** At a transverse point, the two J-complex tangent planes span the tangent space with its complex orientation, so the sign is +1 (our own). At tangencies, McDuff and Micallef–White show that J-curves are holomorphic after a C¹ change of coordinates (our own). Removed case: the symplectic planes ℂ×{0} and {(2w, w̄)} in ℂ² meet with sign −1, and no ω-tame J makes both complex (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “Then they intersect at only finitely many points and each point contributes positively to the intersection multiplicity \[A\]·\[B\]. Moreover, \[A\]·\[B\]=1 iff the curves intersect transversally at exactly one point, while \[A\]·\[B\]= 0 iff the curves are disjoint.”

**Sources:**

- [D. McDuff, The local behaviour of holomorphic curves in almost complex 4-manifolds, J. Differential Geom. 34 (1991) 143–164](https://doi.org/10.4310/jdg/1214446994)
- [M. Micallef and B. White, The structure of branch points in minimal surfaces and in pseudoholomorphic curves, Ann. of Math. 141 (1995) 35–85](https://doi.org/10.2307/2118627)

### Convexity makes the Cauchy–Riemann index topological

**Remember:** A real-linear Cauchy–Riemann operator on E is ∂̄ + a, combining a holomorphic ∂̄ with a zero-order real-linear term a, giving a convex space.

*True by definition.* MSC 32Q65 (Pseudoholomorphic curves), 58J20. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real linear Cauchy–Riemann operator on a complex bundle E over a Riemann surface has the form ∂̄ + a. Here ∂̄ comes from a holomorphic structure on E, and a is a real linear term with no derivatives. Any two such operators differ by such a term, so they form a convex space.

**Problem.** Every real linear Cauchy–Riemann operator on a complex bundle E of rank n over a closed surface Σ is Fredholm with index n·χ(Σ) + 2c₁(E). For a J-curve of genus g in class A, this gives expected dimension n(2 − 2g) + 2c₁(A).

**How the definition helps.** The Fredholm index stays constant along the straight path between two such operators, so it equals the index of a complex linear ∂̄ (our own). This matters because the linearized operators of J-curves are only real linear, so Riemann–Roch does not apply to them directly (our own). The work moves to the Riemann–Roch theorem, which gives the complex linear index n·χ(Σ) + 2c₁(E) (our own).

**Paper or page:** [Families of relatively exact Lagrangians, free loop spaces and generalised homology](https://arxiv.org/abs/2202.09677v2). It says: “The space of Cauchy-Riemann operators on (E, F) is contractible (and in fact, convex).”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Cylindrical J makes Reeb cylinders holomorphic

**Remember:** A cylindrical J on ℝ × M is ℝ-invariant, sends the ℝ-direction ∂ₐ to the Reeb field R, and preserves ξ = ker α compatibly with dα.

*True by definition. Confidence: medium.* MSC 32Q65 (Pseudoholomorphic curves), 53D42. arXiv math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let α be a contact form on M, with Reeb field R and contact planes ξ = ker α. A cylindrical J on the symplectization ℝ × M, with form d(eᵃα), is invariant under translation in ℝ. It sends the ℝ direction ∂ₐ to R, and it preserves ξ, where it is compatible with dα.

**Problem.** For cylindrical J, the trivial cylinder (s,t) ↦ (Ts, γ(Tt)) over every T-periodic Reeb orbit γ is J-holomorphic. Every J-curve u has ∫u\*dα ≥ 0, with equality only when u lies in ℝ times one Reeb trajectory.

**How the definition helps.** J sends ∂ₐ to R, and the trivial cylinder sends ∂ₛ and ∂ₜ to T∂ₐ and TR, so it is J-holomorphic (our own). On ξ, dα is positive on complex lines, and its kernel holds ∂ₐ and R, so u\*dα ≥ 0 (our own). For a general compatible J on ℝ × M, trivial cylinders need not be holomorphic (our own).

**Wikipedia:** [Floer homology](https://en.wikipedia.org/wiki/Floer_homology). It says: “The differential counts certain holomorphic curves in the cylinder over the contact manifold, where the trivial examples are the branched coverings of (trivial) cylinders over closed Reeb orbits.”

**Sources:**

- [H. Hofer, Pseudoholomorphic curves in symplectizations with applications to the Weinstein conjecture in dimension three, Invent. Math. 114 (1993) 515–563](https://doi.org/10.1007/BF01232679)

### Exponent above two makes maps continuous

**Remember:** A surface map into M ⊂ ℝᴺ is of class W¹ᵖ when the map and its first weak derivatives lie in Lᵖ, taking p &gt; 2 above the surface dimension.

*Rules out counterexamples. Confidence: medium.* MSC 32Q65 (Pseudoholomorphic curves), 46E35. arXiv math.SG, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Embed M in some ℝᴺ. A map from a closed surface into M is of class W¹ᵖ if the map and its first weak derivatives lie in Lᵖ. The analysis of J-holomorphic curves uses this class with p &gt; 2, above the dimension of the surface.

**Problem.** For p &gt; 2, the W¹ᵖ maps from a closed Riemann surface to M in a fixed homology class form a smooth Banach manifold. With j the complex structure of the surface, u ↦ ½(du + J du j) is a smooth Fredholm section of a Banach bundle.

**How the definition helps.** Since p exceeds the surface dimension 2, Morrey's inequality makes every W¹ᵖ map continuous. Continuity lets one build charts from the exponential map, and it gives each map a homology class (our own). The excluded case is p = 2: log log(1/\|z\|) on a small disk has square-integrable derivative but is unbounded near 0 (our own). The Fredholm property then comes from Lᵖ estimates for the Cauchy–Riemann operator (our own).

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality). It says: “if f has k derivatives in Lᵖ and pk&gt;n, then f will be continuous (and actually Hölder continuous with some positive exponent α)”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Regular values define regular J

**Remember:** J is regular for class A when it is a regular value of (u, J) ↦ J on pairs of ω-tame J and simple J-holomorphic spheres u in class A.

*True by definition.* MSC 32Q65 (Pseudoholomorphic curves), 58D27. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The universal moduli space is the set of pairs (u, J), where J is ω-tame and u is a simple J-holomorphic sphere in class A. Simple means that u is not a multiple cover of another sphere. J is regular for A when it is a regular value of the projection (u, J) ↦ J.

**Problem.** Regular J form a residual set, one that contains a countable intersection of open dense sets. For each regular J, the simple J-spheres in class A form a smooth manifold of dimension 2n + 2c₁(A), where 2n is the dimension of the symplectic manifold.

**How the definition helps.** The fibre over a regular value of a smooth Fredholm map is a manifold, and the Sard–Smale theorem makes regular values residual (our own). The usual definition asks the linearized operator to be onto at every simple J-sphere, and a lemma shows the two agree (our own). The work went into showing that the universal moduli space is a Banach manifold, using an injective point of each curve (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “An almost complex structure is said to be regular for the class A if it is a regular value for the projection π<sub>A</sub>.”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Simple curves give smooth moduli spaces

**Remember:** A J-holomorphic curve u is simple when some point z with du(z) ≠ 0 is the unique preimage of u(z).

*Rules out counterexamples.* MSC 32Q65 (Pseudoholomorphic curves), 58D27. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A J-holomorphic curve is simple, or somewhere injective, when some point z has du(z) ≠ 0 and is the only point mapped to u(z). Every nonconstant closed J-curve is a simple curve composed with a branched cover of Riemann surfaces.

**Problem.** Take J in a comeagre set, a countable intersection of open dense sets, of ω-tame structures on a closed 2n-manifold. Then the simple J-holomorphic spheres in class A form a smooth manifold of dimension 2n + 2c₁(A).

**How the definition helps.** Near an injective point, a change of J moves one sheet only, so it can reach every direction the linearized operator misses (our own). The Sard–Smale theorem, Sard's theorem for Fredholm maps, then gives regularity for generic J (our own). Multiple covers fail: the double covers of an exceptional sphere in a 4-manifold form a 10-dimensional space, but the formula predicts 8 (our own).

**Paper or page:** [A proof of Gromov's non-squeezing theorem](https://arxiv.org/abs/2412.18462v1). It says: “For every J∈𝒥reg, the moduli space ℳ̂ˢ(J,A) is a smooth oriented manifold of dimension 2n+2c₁(A), where c₁ denotes the first Chern number of the pullback bundle (u\*TW, J) for a representative u of the class A.”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Taming makes nonconstant J-curves have positive area

**Remember:** A symplectic form ω tames an almost complex structure J when ω(v,Jv) &gt; 0 for every nonzero tangent vector v.

*True by definition.* MSC 32Q65 (Pseudoholomorphic curves), 53D05. arXiv math.SG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symplectic form ω tames an almost complex structure J when ω(v,Jv) &gt; 0 for every nonzero tangent vector v. So ω is positive on every J-complex line.

**Problem.** If J is ω-tame and a nonconstant closed J-holomorphic curve represents the class A, then ω(A) &gt; 0. So an exact symplectic manifold, where ω = dλ, contains no nonconstant closed J-holomorphic curve.

**How the definition helps.** Where du is nonzero, its image is a J-complex line, so taming makes u\*ω positive there (our own). A nonconstant curve has du ≠ 0 on an open set, so ω(A) = ∫u\*ω &gt; 0 (our own). The usual stronger condition, compatibility, is not needed, since the proof uses only ω(v,Jv) &gt; 0 (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “If a homology class A ∈ H₂(M,ℤ) is represented by a nonconstant J-curves for some J ∈ 𝒥ω then ω(A) &gt; 0.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)

### Virtual genus detects embedded J-spheres

**Remember:** The virtual genus of a homology class A on an almost complex 4-manifold is gᵥ(A) = 1 + (A·A − c₁(A))/2, the genus of any embedded J-curve in A.

*Makes the theorem clean to state or prove.* MSC 32Q65 (Pseudoholomorphic curves), 57K43. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let c₁ be the first Chern class of the complex bundle (TM, J) on an almost complex 4-manifold. The virtual genus of a class A is gᵥ(A) = 1 + (A·A − c₁(A))/2. It is the genus that an embedded J-curve in class A must have.

**Problem.** A somewhere injective J-holomorphic sphere in class A, one that is not a multiple cover, satisfies gᵥ(A) ≥ 0. Equality holds exactly when the sphere is embedded.

**How the definition helps.** For an embedded sphere, TM splits into tangent and normal line bundles, so c₁(A) = 2 + A·A and gᵥ(A) = 0 (our own). Each singular point adds a positive amount to A·A − c₁(A), by the local models of McDuff and Micallef–White (our own). So one number computed from homology detects embeddedness (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “Define the virtual genus of A as gᵥ(A) = 1+½(\[A\]·\[A\]− c₁(A)) where c₁(A) = ⟨c₁(TM,J), A⟩. Then gᵥ(A)≥0 with equality if, and only if, the map u is an embedding.”

**Sources:**

- [D. McDuff, The local behaviour of holomorphic curves in almost complex 4-manifolds, J. Differential Geom. 34 (1991) 143–164](https://doi.org/10.4310/jdg/1214446994)
- [M. Micallef and B. White, The structure of branch points in minimal surfaces and in pseudoholomorphic curves, Ann. of Math. 141 (1995) 35–85](https://doi.org/10.2307/2118627)

### Constant Milnor number prevents splitting

**Remember:** The Milnor number of an isolated critical point is the local degree of the gradient, counting nearby critical points after a small perturbation.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** At an isolated critical point, the Milnor number is the local degree of the gradient, the map of first partial derivatives. It counts, with positive multiplicities, the critical points that a small perturbation creates near the point.

**Problem.** Suppose a holomorphic family on ℂⁿ has an isolated critical point at zero in every fiber. If its Milnor number there stays constant, no other critical points approach zero.

**How the definition helps.** Degree is conserved in a small ball, and every nearby critical point counts with positive weight (our own). So if zero keeps the full Milnor number, no weight is left for other critical points (our own).

**Paper or page:** [On deformations of isolated singularity functions](https://arxiv.org/abs/2206.10035v1). It says: “has no coalescing of singular (critical) points if and only if it is μ-constant.”

**Sources:**

- [On deformations of isolated singularity functions](https://arxiv.org/abs/2206.10035v1)

### Jacobian algebras multiply Milnor numbers

**Remember:** The Milnor number μ is the complex dimension of the Jacobian algebra, holomorphic germs modulo all first partial derivatives.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** At an isolated critical point, the Milnor number μ is the complex dimension of the Jacobian algebra, the holomorphic germs modulo the ideal generated by the first partial derivatives.

**Problem.** For holomorphic germs f and g with isolated critical points in disjoint variables, μ(f + g) = μ(f)μ(g).

**How the definition helps.** In separate variables, the first derivatives of f + g are the derivatives of f together with the derivatives of g (our own). So the Jacobian algebra of the sum is the tensor product of the two Jacobian algebras, and dimensions of a tensor product multiply (our own). Milnor’s theorem identifies this dimension with the number of spheres in a nearby smooth fiber (our own).

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number). It says: “introduced μ(f) in geometric terms”

**Sources:**

- [John Milnor, Singular Points of Complex Hypersurfaces, 1968](https://doi.org/10.1515/9781400881819)

### Log resolutions give rational thresholds

**Remember:** The complex singularity exponent is sup{c ≥ 0 : \|f\|⁻²ᶜ integrates near 0}; a log resolution, isomorphic off f = 0, makes f ∘ π and det(dπ) monomial times units.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The complex singularity exponent of a holomorphic germ f at zero is the supremum of real c ≥ 0 for which \|f\|⁻²ᶜ is integrable near zero. A log resolution π is a proper holomorphic map from a complex manifold that is an isomorphism away from the zero set of f. Near each point upstairs, f ∘ π and the Jacobian determinant of π are monomials times nonvanishing functions in one set of coordinates.

**Problem.** For a nonzero germ vanishing at zero, the exponent is the minimum of (k + 1)/m over the components of the pulled-back zero set whose images contain zero. Here m and k are the vanishing orders along the component of the pulled-back germ and of the Jacobian determinant.

**How the definition helps.** Change of variables along π turns the integral into a product of one-variable integrals of \|y\|²ᵏ⁻²ᶜᵐ (our own). Each factor is integrable exactly when cm &lt; k + 1, and only finitely many components lie over zero (our own). The hard work is the existence of a log resolution (our own).

**Paper or page:** [On diminished multiplier ideal and the termination of flips](https://arxiv.org/abs/2405.11902v4). It says: “is a log resolution of both (X,Δ) and 𝔞 · 𝔮.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Canonical desingularization in characteristic zero by blowing up the maximum strata of a local invariant, 1997](https://doi.org/10.1007/s002220050141)
- [Jean-Pierre Demailly and János Kollár, Semi-continuity of complex singularity exponents and Kähler–Einstein metrics on Fano orbifolds, 2001](https://doi.org/10.1016/s0012-9593(01)01069-2)

### Milnor numbers bound Taylor degrees

**Remember:** f is right determined to degree k if matching its Taylor terms to degree k gives coordinate equivalence, while μ is the dimension of germs modulo first derivatives.

*Rules out counterexamples.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A germ f is right determined to degree k if every germ with the same Taylor coefficients through degree k becomes f after a local coordinate change. The Milnor number μ of f is the dimension of the space of germs modulo the ideal of first derivatives of f.

**Problem.** A holomorphic function with an isolated critical point at zero and Milnor number μ is right determined to degree μ + 1.

**How the definition helps.** A finite quotient puts every Taylor term of degree at least μ in the derivative ideal, so coordinate changes can absorb such terms (our own). Terms of degree μ + 2 then lie in the maximal ideal squared times the derivative ideal, which is the hypothesis of the finite determinacy theorem (our own). Without isolation, x² and x² + yᴺ agree through degree N − 1, yet their critical sets have different dimensions (our own).

**Paper or page:** [On Normal Forms of Singular Levi-Flat Real Analytic Hypersurfaces](https://arxiv.org/abs/1003.4999v4). It says: “with Milnor number μ. Then f is right equivalent to”

**Sources:** none listed.

### Normalization quotients count branch intersections

**Remember:** The delta invariant δ of a reduced curve germ is the complex dimension of B/O, where B is the integral closure of the curve's local ring O.

*Makes the theorem clean to state or prove.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let O be the local ring of a reduced complex curve germ, and B its integral closure in its total ring of fractions. B is the ring of the normalization of the curve. The delta invariant δ is the complex dimension of B/O, so it counts the functions that the normalization adds.

**Problem.** For reduced plane curve germs C and D at the same point with no common branch, δ(C ∪ D) = δ(C) + δ(D) + I(C,D). The intersection multiplicity I(C,D) is the dimension of the ambient local ring modulo the ideal generated by both defining equations.

**How the definition helps.** The ring of C ∪ D sits inside the product of the rings of C and D, which sits inside the normalization, so the dimension adds over two steps (our own). The upper step gives δ(C) + δ(D) (our own). The lower step has quotient the ambient local ring modulo both equations, of dimension I(C,D), by the exact sequence for coprime equations (our own).

**Paper or page:** [Lotuses as computational architectures](https://arxiv.org/abs/2502.17102v1). It says: “δ(A) = ∑<sub>l = 1</sub><sup>r</sup> δ(A<sub>l</sub>) + ∑<sub>l &lt; m</sub> (A<sub>l</sub> · A<sub>m</sub>)<sub>O</sub>.”

**Sources:** none listed.

### Weighted scaling equates Milnor and Tjurina numbers

**Remember:** A polynomial f is weighted homogeneous of degree d for integer weights wᵢ &gt; 0 when each variable xᵢ gets weight wᵢ and every monomial has weighted degree d.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A polynomial f in x₁, …, xₙ is weighted homogeneous of degree d if there are positive integer weights wᵢ with f(tʷ¹x₁, …, tʷⁿxₙ) = tᵈ f(x) for every t. Equivalently, every monomial of f has the same weighted degree d.

**Problem.** For a weighted homogeneous holomorphic germ with isolated critical point, the Milnor and Tjurina numbers are equal. The Milnor number is the dimension of the germs modulo the first derivatives of f, and the Tjurina number is the dimension modulo these derivatives and f.

**How the definition helps.** Differentiating f(tʷ¹x₁, …, tʷⁿxₙ) = tᵈ f(x) at t = 1 gives Euler’s identity d·f = ∑ wᵢ xᵢ ∂f/∂xᵢ (our own). The identity puts f in the ideal of first derivatives, so adding f to that ideal changes nothing and the two quotients agree (our own).

**Paper or page:** [On the k-th Milnor and k-th Tjurina Numbers of a Foliation](https://arxiv.org/abs/2510.24868v2). It says: “be an isolated singularity defined by a quasi-homogeneous polynomial f”

**Sources:**

- [Kyoji Saito, Quasihomogene isolierte Singularitäten von Hyperflächen, 1971](https://doi.org/10.1007/bf01405360)

### Tjurina ideals ignore invertible factors

**Remember:** The Tjurina ideal of f is generated by f and its first partial derivatives, and the Tjurina algebra is the local ring of germs modulo that ideal.

*True by definition. Confidence: medium.* MSC 32S10 (Invariants of analytic local rings), 32B05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Tjurina ideal of a holomorphic equation f is generated by f and all its first partial derivatives. The Tjurina algebra is the local ring of holomorphic germs modulo that ideal.

**Problem.** Multiplying f by a holomorphic function u that is nonzero at the base point preserves the Tjurina ideal and algebra.

**How the definition helps.** The product rule gives ∂(uf) = u ∂f + f ∂u, and both terms lie in the ideal for f because f is itself a generator (our own argument). So the ideal for uf lies in the ideal for f. Applying the same calculation to 1/u gives the reverse inclusion.

**Paper or page:** [Computing Regular Meromorphic Differential Forms via Saito's Logarithmic Residues](https://arxiv.org/abs/2007.09950v4). It says: “where (f, ∂f/∂x₁, ∂f/∂x₂, …, ∂f/∂xₙ) is the ideal in 𝒪ₓ,ₒ generated by f”

**Sources:** none listed.

### Normal surface links detect smoothness

**Remember:** A surface germ is normal when its local domain contains every fraction solving a monic polynomial over it; its link is its intersection with a small sphere.

*Rules out counterexamples.* MSC 32S25 (Complex surface and hypersurface singularities), 32S05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex surface germ is normal if its local ring is a domain that contains every fraction satisfying a monic polynomial over the ring. Its link is its intersection with a small sphere centered at the point.

**Problem.** A normal complex surface germ with simply connected link is smooth.

**How the definition helps.** Mumford’s theorem gives smoothness for normal germs, and normality removes the counterexample below (our own). The image of the injective map (u,v) ↦ (u,v²,v³,uv) is singular, yet its link is a three-sphere (our own). Its local ring misses the fraction v = v³/v², a root of T² − v², so it is not normal (our own).

**Paper or page:** [On isolated hypersurface singularities: algebra-geometric and symplectic aspects](https://arxiv.org/abs/2405.03475v1). It says: “the link of x is simply connected if and only if x is a smooth point of W.”

**Sources:**

- [David Mumford, The topology of normal singularities of an algebraic surface and a criterion for simplicity, 1961](https://doi.org/10.1007/bf02698717)

### Embedded resolutions make equations monomial

**Remember:** An embedded resolution of a plane curve germ is a sequence of point blowups making the strict transform and exceptional curves locally coordinate axes.

*Rules out counterexamples.* MSC 32S45 (Modifications; resolution of singularities (complex-analytic aspects)), 32S05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An embedded resolution of a reduced plane curve germ is a sequence of point blowups with the following property. The strict transform of the curve, the closure of its preimage away from the blown-up points, and the exceptional curves together form locally a union of coordinate axes. In particular, the strict transform is smooth and crosses each exceptional curve transversely.

**Problem.** After an embedded resolution of a reduced plane curve, the pullback of a defining equation is a unit times a coordinate monomial at every point.

**How the definition helps.** The pulled-back equation vanishes exactly on these axes, so dividing by the right powers of the coordinates leaves a nonvanishing factor (our own). One blowup makes the cusp y² = x³ smooth but tangent to the exceptional curve, so smoothness alone is not enough (our own). Embedded resolution removes that tangency too (our own).

**nLab:** [resolution of singularities](https://ncatlab.org/nlab/show/resolution+of+singularities). It says: “which is an isomorphism away from the singular locus.”

**Paper or page:** [The existence of valuative interpolation](https://arxiv.org/abs/2510.22244v1). It says: “simultaneously have only normal crossings.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Canonical desingularization in characteristic zero by blowing up the maximum strata of a local invariant, 1997](https://doi.org/10.1007/s002220050141)

### Conjugation reverses real monodromy

**Remember:** Geometric monodromy T is the return map, up to isotopy, from carrying a smooth fiber counterclockwise around zero, reversed by conjugation for real equations.

*True by definition.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The geometric monodromy T, up to deformation through diffeomorphisms, is the return map from transporting a nearby smooth fiber once counterclockwise around zero. For a real equation and a real fiber value, complex conjugation c maps the fiber to itself and reverses the direction of that loop.

**Problem.** For an isolated complex hypersurface singularity given by a real equation, T is the product (T ∘ c) ∘ c. Each factor squares to the identity up to deformation.

**How the definition helps.** Conjugation reverses the loop, so c ∘ T ∘ c = T⁻¹ up to deformation (our own). Then (T ∘ c)² = T ∘ (c ∘ T ∘ c) is the identity, and so is c² (our own). Milnor’s fibration supplies the geometric transport, which the action on homology alone does not specify (our own).

**Paper or page:** [Plane curve singularities via divides](https://arxiv.org/abs/2503.10424v1). It says: “is the composition of two involutions of the fiber Fδ, δ ∈ ℝ, namely”

**Sources:**

- [Plane curve singularities via divides](https://arxiv.org/abs/2503.10424v1)

### Isolation forces middle dimensional spheres

**Remember:** f with f(0) = 0 has an isolated critical point at 0 if df vanishes only at 0 nearby; its Milnor fiber is a small nonzero level inside a first-chosen small ball.

*Rules out counterexamples.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A holomorphic function f with f(0) = 0 has an isolated critical point at zero if its first derivatives vanish together there and nowhere else nearby. Its Milnor fiber is a small nonzero level set inside a small ball, with the ball chosen first.

**Problem.** For such a function on ℂⁿ⁺¹, the Milnor fiber has the homotopy type of finitely many n-spheres joined at one point.

**How the definition helps.** Isolation is the hypothesis of Milnor’s bouquet theorem, which gives this homotopy type (our own). It excludes f = xy on ℂ³, whose critical set is a line and whose fiber is homotopy equivalent to a circle, not a wedge of two-spheres (our own).

**nLab:** [Milnor fiber](https://ncatlab.org/nlab/show/Milnor+fiber). It says: “with an isolated singularity at zero”

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number). It says: “has the same homotopy type as a bouquet”

**Sources:**

- [John Milnor, Singular Points of Complex Hypersurfaces, 1968](https://doi.org/10.1515/9781400881819)

### Transverse boundaries give Milnor bundles

**Remember:** A Milnor tube restricts f to a small closed ball over a disk around the critical value where all other levels are smooth and transverse to the sphere.

*True by definition.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Milnor tube restricts a holomorphic function near an isolated critical point to a small closed ball over a disk around its critical value. The disk is chosen so that every other level is smooth and meets the boundary sphere transversely.

**Problem.** Over the punctured disk, a Milnor tube is a smooth fiber bundle with boundary. Near each nonzero value it is smoothly a product, including along the fiber boundary.

**How the definition helps.** Smooth levels that meet the sphere transversely make the function a submersion on the ball and on its boundary sphere, away from the critical level (our own). By Ehresmann’s theorem, a proper map that is a submersion on the interior and on the boundary is locally a product, boundary included (our own). The closed ball makes the restriction proper (our own). Milnor’s transversality theorem supplies radii that work together, which an arbitrary ball and disk need not do (our own).

**Paper or page:** [On isolated hypersurface singularities: algebra-geometric and symplectic aspects](https://arxiv.org/abs/2405.03475v1). It says: “is a locally trivial fiber bundle with fibers diffeomorphic to the Milnor fiber.”

**Sources:**

- [John Milnor, Singular Points of Complex Hypersurfaces, 1968](https://doi.org/10.1515/9781400881819)

### Duality preserves perverse sheaves

**Remember:** A bounded complex with finite-rank locally constant cohomology on strata is middle perverse if on d-dimensional strata restriction vanishes above −d and with-supports below −d.

*True by definition. Confidence: medium.* MSC 32S60 (Stratifications; constructible sheaves; intersection cohomology (complex-analytic aspects)). arXiv math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a bounded sheaf complex on a Whitney-stratified complex space whose cohomology sheaves are locally constant and finite-dimensional on each stratum. It is middle perverse if, on each stratum of complex dimension d, ordinary restriction has no cohomology above degree −d and restriction with supports has none below −d.

**Problem.** Verdier duality, the duality exchanging ordinary restriction and restriction with support, preserves middle perverse sheaves on a complex analytic space.

**How the definition helps.** Duality exchanges the two restrictions, and on a stratum of complex dimension d it sends degree k to −2d − k (our own). This swaps the two sides of −d, so the two vanishing conditions trade places (our own). The exchange identities for Verdier duality do the work.

**Paper or page:** [A note on the support and cosupport conditions for a perverse sheaf](https://arxiv.org/abs/2207.02566v1). It says: “(new support) for all m ≥ 0, for all k &gt; −m, Hᵏ(uₘ\* A•) = 0.”

**Sources:** none listed.

### Complex tangents make Levi signs intrinsic

**Remember:** For a defining function ρ &lt; 0 inside with nonzero gradient on ρ = 0, complex tangents have ∑ (∂ρ/∂zⱼ) wⱼ = 0, and the Levi form restricts ∑ (∂²ρ/∂zⱼ∂z̄ₖ) wⱼ w̄ₖ to them.

*True by definition. Confidence: medium.* MSC 32T05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A defining function ρ of a smooth boundary vanishes on the boundary with nonzero gradient and is negative inside. A complex tangent vector w at a boundary point is one with ∑ (∂ρ/∂zⱼ) wⱼ = 0. The Levi form of ρ is its complex Hessian ∑ (∂²ρ/∂zⱼ∂z̄ₖ) wⱼ w̄ₖ restricted to complex tangent vectors.

**Problem.** Whether a smooth boundary has nonnegative Levi form is independent of its defining function.

**How the definition helps.** Two defining functions always differ locally by a smooth positive factor h. The product rule writes the Hessian of hρ as h times the Hessian of ρ plus terms with a factor ρ, ∑ (∂ρ/∂zⱼ) wⱼ or its conjugate (our own). These factors vanish on the boundary for complex tangent w, so the Levi form is only multiplied by h &gt; 0 (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “for every p ∈ ∂G and w in the complex tangent space at p”

**Sources:** none listed.

### Exhaustions survive holomorphic inverse images

**Remember:** A domain is pseudoconvex if a continuous real function with compact sublevels obeys the subharmonic mean inequality on holomorphic disks.

*True by definition.* MSC 32T05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A domain is pseudoconvex if it has a plurisubharmonic exhaustion φ. This is a continuous real function with compact sublevel sets {φ ≤ c} that satisfies the subharmonic mean inequality on every holomorphic disk.

**Problem.** For a holomorphic map from a pseudoconvex domain, each component of the inverse image of a pseudoconvex open domain is pseudoconvex.

**How the definition helps.** If φ exhausts the source and ψ exhausts the target, then φ + ψ ∘ F passes the disk test on each component of the inverse image (our own). Both terms are bounded below, so each sublevel set confines points to a compact sublevel of φ and their images to a compact sublevel of ψ (our own). Hence the sum is an exhaustion of the component (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Sources:** none listed.

### Exhaustions trap disks away from boundaries

**Remember:** A pseudoconvex domain has a continuous function with compact sublevels obeying the subharmonic mean inequality along holomorphic disks.

*True by definition.* MSC 32T05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain is pseudoconvex if it has a plurisubharmonic exhaustion, a continuous real function with compact sublevel sets that satisfies the subharmonic mean inequality along holomorphic disks.

**Problem.** In a pseudoconvex domain, all holomorphic disks whose rims lie in a fixed compact subset lie in a single compact subset. The disks take their values in the domain and extend continuously to their rims there.

**How the definition helps.** On each disk, the maximum principle bounds the exhaustion by its maximum on the common compact set of rims. So every disk lies in one compact sublevel set.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “plurisubharmonic functions satisfy the maximum principle”

**Paper or page:** [On Segre-degenerate Levi-flat hypervarieties](https://arxiv.org/abs/2306.07259v2). It says: “Then D lifts to the envelope of holomorphy, that is, any f ∈ 𝒪(Ω) can be analytically continued to a neighborhood of D.”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Exhaustions yield smooth pseudoconvex subdomains

**Remember:** A domain in ℂⁿ is pseudoconvex via a continuous compact-sublevel function subharmonic on complex lines; strict means positive definite complex Hessian.

*True by definition.* MSC 32T05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain in ℂⁿ is pseudoconvex if it has a plurisubharmonic exhaustion, a continuous function with compact sublevel sets that is subharmonic on every complex line. A smooth function is strictly plurisubharmonic if its complex Hessian is positive definite everywhere, so its smooth level sets have positive Levi form.

**Problem.** Every pseudoconvex domain in ℂⁿ is an increasing union of relatively compact domains with smooth strongly pseudoconvex boundaries. On such a boundary, the complex Hessian of a defining function is positive on nonzero complex tangent vectors.

**How the definition helps.** Cutting a smooth strictly plurisubharmonic exhaustion at a regular value gives a smooth boundary with positive Levi form. The main work is smoothing the continuous exhaustion and adding \|z\|² for strictness, and Sard’s theorem gives arbitrarily large regular values. Taking the components containing a fixed point gives an increasing union that eventually contains every path from that point (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “This is because once we have a φ as in the definition we can actually find a C∞ exhaustion function.”

**Sources:** none listed.

### Log radius tests Hartogs pseudoconvexity

**Remember:** A complete Hartogs domain over a base consists of pairs (z, w) with z in the base and \|w\| &lt; exp(−u(z)) for a continuous real function u.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A complete Hartogs domain over a base domain consists of the pairs (z,w) with z in the base and \|w\| &lt; exp(−u(z)). Here u is a continuous real function on the base, the negative logarithm of the fiber radius.

**Problem.** Over a pseudoconvex base in ℂⁿ, a complete Hartogs domain is pseudoconvex exactly when u is plurisubharmonic, that is, subharmonic on every complex line. A domain is pseudoconvex if it has a continuous plurisubharmonic function with compact sublevel sets.

**How the definition helps.** At each center (z,0), the fiber radius exp(−u(z)) is the boundary distance in the w direction, so u is minus its logarithm there. Oka’s directional distance theorem makes minus the logarithm of this distance plurisubharmonic on a pseudoconvex domain, so u is plurisubharmonic. Conversely, \|w\| exp(u(z)) is plurisubharmonic, and so is −log(1 − \|w\| exp(u(z))), an increasing convex function of it (our own). Adding this function to a plurisubharmonic exhaustion of the base gives one for the domain (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Paper or page:** [Oka tubes in holomorphic line bundles](https://arxiv.org/abs/2310.14871v4). It says: “Then, the (pseudoconcave) Hartogs domain Ω = {(z,t) ∈ ℂⁿ × ℂ: \|t\| &lt; φ(z)} is an Oka domain.”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Pseudoconvex tubes have convex bases

**Remember:** A tube in ℂⁿ is all points whose real parts lie in a connected open subset of ℝⁿ called its base.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32T05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tube is the set of all points of ℂⁿ whose real parts lie in a connected open subset of ℝⁿ, its base.

**Problem.** A tube is a domain of holomorphy, a domain on which some holomorphic function extends to no larger domain, exactly when its base is convex.

**How the definition helps.** In a tube, the distance from z to the boundary is the distance from Re z to the boundary of the base (our own). Oka’s boundary distance theorem makes minus its logarithm plurisubharmonic on a tube of holomorphy, and a plurisubharmonic function of Re z alone is locally convex (our own). Adding \|Re z\|² gives compact sublevels whose components are convex by the local convexity theorem, and the base is their increasing union, so it is convex (our own). Conversely, a tube over a convex base is convex, and every convex domain is a domain of holomorphy (our own).

**Wikipedia:** [Tube domain](https://en.wikipedia.org/wiki/Tube_domain). It says: “Tubes over convex sets are domains of holomorphy.”

**Sources:** none listed.

### Strict pseudoconvexity excludes boundary disks

**Remember:** A smooth boundary ρ = 0, negative inside with nonzero gradient, is strongly pseudoconvex if ρ has positive complex Hessian on every tangent vector staying tangent under i.

*Rules out counterexamples. Confidence: medium.* MSC 32T15 (Strongly pseudoconvex domains), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a smooth boundary be ρ = 0, with ρ negative inside and with nonzero gradient. A complex tangent vector is a tangent vector to the boundary that stays tangent after multiplication by i. The boundary is strongly pseudoconvex if the complex Hessian of ρ is positive on every nonzero complex tangent vector.

**Problem.** The boundary of a strongly pseudoconvex domain contains no nonconstant holomorphic disk, meaning a holomorphic image of the unit disk.

**How the definition helps.** A holomorphic disk h in the boundary makes ρ ∘ h identically zero (our own). At a point where h′ ≠ 0, the vector h′ is complex tangent, because h′ and ih′ are both tangent to the boundary (our own). The Laplacian of ρ ∘ h is 4 times the complex Hessian of ρ on h′, which is positive there (our own). This contradicts the zero Laplacian of the zero function (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “for every p ∈ ∂G and w in the complex tangent space at p”

**Sources:** none listed.

### Strong pseudoconvexity bounds boundary values by Neumann energy

**Remember:** A boundary ρ = 0, negative inside with nonzero gradient, is strongly pseudoconvex if the complex Hessian of ρ is positive on all nonzero complex tangent vectors.

*Makes the theorem clean to state or prove.* MSC 32T15 (Strongly pseudoconvex domains). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A boundary is strongly pseudoconvex if its defining function ρ, zero on the boundary and negative inside with nonzero gradient, has complex Hessian positive on every nonzero complex tangent vector.

**Problem.** On a smooth bounded strongly pseudoconvex domain, the squared boundary L² norm of a smooth (0,1)-form u is at most a constant times its ∂̄-Neumann energy ‖∂̄u‖² + ‖∂̄\*u‖². The form must satisfy the adjoint boundary condition, which sets its complex normal coefficient to zero.

**How the definition helps.** The adjoint condition makes the boundary values of the form complex tangent (our own). So strong pseudoconvexity bounds their squared length by a constant times the complex Hessian of ρ on them, uniformly because the boundary is compact (our own). The unweighted integration-by-parts identity for the energy bounds the boundary integral of this Hessian by a constant times the energy (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “‖Tϕ\*α‖₁² + ‖Sϕα‖₃²”

**Sources:**

- [J. J. Kohn, Harmonic integrals on strongly pseudo-convex manifolds, I (1963)](https://doi.org/10.2307/1970506)

### The Levi polynomial gives a local holomorphic peak

**Remember:** For real boundary function ρ negative inside with nonzero gradient at p, its Levi polynomial P is the holomorphic quadratic Taylor part, giving ρ(z) = 2 Re P(z) + H(z − p) + o(\|z − p\|²).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32T15 (Strongly pseudoconvex domains), 32T40. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** At a boundary point p, take a real boundary equation ρ that is negative inside with nonzero gradient. Its Levi polynomial P is the holomorphic part of its second-order Taylor expansion at p. Then ρ(z) = 2 Re P(z) + H(z − p) + o(\|z − p\|²), where H is the complex Hessian of ρ at p.

**Problem.** Each point of a C² strongly pseudoconvex boundary has a local holomorphic peak function. It equals one at that point and has modulus below one everywhere else on the nearby closure.

**How the definition helps.** When H is positive definite, the expansion gives Re P &lt; 0 at every other nearby point where ρ ≤ 0, so exp P is a local peak function (our own). Strong pseudoconvexity makes H positive on complex tangents, and replacing ρ by exp(Aρ) − 1 for large A makes it positive in all directions (our own).

**Paper or page:** [A Solution Operator for the ∂̄ Equation in Sobolev Spaces of Negative Index](https://arxiv.org/abs/2111.09245v2). It says: “is strictly plurisubharmonic in a neighborhood ω of bΩ”

**Sources:** none listed.

### Disk tests make pullback plurisubharmonic

**Remember:** An upper semicontinuous function u to ℝ ∪ {−∞} is plurisubharmonic if, for every holomorphic unit-disk map φ, u ∘ φ at each closed subdisk center is at most its boundary average.

*True by definition.* MSC 32U05 (Plurisubharmonic functions and generalizations). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A function u from a complex domain to ℝ ∪ {−∞} is plurisubharmonic if it is upper semicontinuous and passes every disk test. A test disk is a holomorphic map φ from the unit disk into the domain. The test asks that u ∘ φ at the center of each closed subdisk is at most its average on the boundary of the subdisk.

**Problem.** Pullback along a holomorphic map preserves plurisubharmonicity when functions identically equal to −∞ are allowed.

**How the definition helps.** A test disk composed with a holomorphic map is again a test disk, so every test for the pullback is a test for u (our own). Composition with a continuous map also preserves upper semicontinuity. With the alternative definition on straight complex lines, the work is proving that line tests imply all disk tests.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “the function f ∘ φ : Δ → ℝ ∪ {−∞} is subharmonic, where Δ ⊂ ℂ denotes the unit disk.”

**Sources:** none listed.

### Hyperconvexity rules out invisible boundaries

**Remember:** A bounded domain is hyperconvex if it has a negative continuous plurisubharmonic exhaustion whose sublevels below negative values have compact closure inside.

*Rules out counterexamples. Confidence: medium.* MSC 32U10 (Plurisubharmonic exhaustion functions), 32U35, 32W20. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded domain is hyperconvex if it has a negative continuous plurisubharmonic exhaustion. This is a function whose sublevel sets below each negative value have compact closure inside, so it tends to zero at every boundary point (our own). The Green function with pole a is the largest nonpositive plurisubharmonic function bounded above by log\|z − a\| plus a constant near a.

**Problem.** On a bounded hyperconvex domain, the Green function with an interior pole tends to zero at every boundary point.

**How the definition helps.** Paste a large multiple of the exhaustion, used near the boundary, to log\|z − a\| minus a constant, used near the pole, by taking their maximum in between (our own). The result is one of the functions in the definition of the Green function, so the Green function lies above a function that tends to zero at the boundary (our own). The Green function is nonpositive, so its limit at the boundary is zero (our own). In a punctured ball, which is not hyperconvex, such functions extend through the puncture, where the Green function stays negative (our own).

**Paper or page:** [Pluricomplex Green Functions on Stein Manifolds and Certain Linear Topological Invariants](https://arxiv.org/abs/2112.13212). It says: “There exists a negative plurisubharmonic function on M that has a relatively compact sublevel set containing ζ₀.”

**Sources:**

- [Jean-Pierre Demailly, Mesures de Monge-Ampère et mesures pluriharmoniques](https://doi.org/10.1007/BF01161920)

### Maxima preserve pseudoconvex intersections

**Remember:** A domain in ℂⁿ is pseudoconvex if it has a continuous function with compact sublevels obeying the mean value inequality on every complex-line disk.

*True by definition.* MSC 32U10 (Plurisubharmonic exhaustion functions), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A domain in ℂⁿ is pseudoconvex if it has a plurisubharmonic exhaustion. This is a continuous function with compact sublevel sets that satisfies the mean value inequality on every disk in every complex line.

**Problem.** Each connected component of a finite intersection of pseudoconvex domains is pseudoconvex.

**How the definition helps.** The maximum of the exhaustions is continuous and plurisubharmonic, and each of its sublevel sets is an intersection of compact sublevel sets (our own). On each component these sets stay compact, so the maximum is an exhaustion there (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “In other words, a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Sources:** none listed.

### Current densities make Lelong numbers add

**Remember:** For plurisubharmonic u finite somewhere with Laplacian measure μ, the Lelong number at a is the r → 0⁺ limit of μ(B(a, r))/r²ⁿ⁻², scaled so log\|z − a\| gives 1.

*True by definition.* MSC 32U25 (Lelong numbers), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let u be a plurisubharmonic function, finite somewhere on a domain in ℂⁿ, and let μ be its Laplacian measure. The Lelong number of u at a is the limit of a constant times μ(B(a,r))/r²ⁿ⁻² as r decreases to zero. The constant makes log\|z − a\| have Lelong number one.

**Problem.** For two plurisubharmonic functions, each finite somewhere on the domain, the Lelong number of their sum equals the sum of their Lelong numbers.

**How the definition helps.** The Laplacian of a sum is the sum of the Laplacians, so the ball masses add before the limit is taken (our own). Lelong’s monotonicity formula shows each limit exists, so the limit of the sum is the sum of the limits. The equivalent definition by a lower limit of logarithmic growth does not visibly add, since lower limits need not distribute over sums (our own).

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “Similarly a plurisubharmonic function also has a Lelong number at a point.”

**Sources:**

- [Jean-Pierre Demailly, Complex Analytic and Differential Geometry, Chapter III](https://www-fourier.univ-grenoble-alpes.fr/~demailly/manuscripts/agbook.pdf)

### Logarithmic growth gives vanishing order

**Remember:** The Lelong number of a plurisubharmonic function u at a is the lower limit of u(z)/log\|z − a\| as z → a.

*True by definition.* MSC 32U25 (Lelong numbers), 32A60. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lelong number of a plurisubharmonic function u at a is the lower limit of u(z)/log\|z − a\| as z approaches a.

**Problem.** If a nonzero holomorphic function vanishes to order m at a point, the Lelong number of its logarithmic modulus there is m.

**How the definition helps.** The first nonzero Taylor term gives \|f(z)\| ≤ C\|z − a\|ᵐ near a (our own). Taking logarithms and dividing by log\|z − a\| reverses the inequality and gives a lower limit at least m (our own). Along any line where the leading term does not vanish identically, the ratio tends to m (our own).

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “The Lelong number of a plurisubharmonic function φ at a point x of ℂⁿ is liminf<sub>z→x</sub> φ(z)/log \|z−x\|.”

**Sources:** none listed.

### Logarithmic growth handles Lelong minima

**Remember:** The Lelong number of a plurisubharmonic function u at a is the lim inf of u(z)/log\|z − a\| as z approaches a.

*True by definition.* MSC 32U25 (Lelong numbers), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lelong number of a plurisubharmonic function u at a is the lower limit of u(z)/log\|z − a\| as z approaches a.

**Problem.** For plurisubharmonic functions u and v on the same domain, the Lelong number of max(u,v) at each point equals the smaller individual Lelong number.

**How the definition helps.** Dividing by the negative log\|z − a\| turns max(u,v) into the minimum of the two ratios (our own). The lower limit of a minimum of two functions is the minimum of their lower limits (our own).

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “The Lelong number of a plurisubharmonic function φ at a point x of ℂⁿ is liminf<sub>z→x</sub> φ(z)/log \|z−x\|.”

**Sources:**

- [Jean-Pierre Demailly, Complex Analytic and Differential Geometry, Chapter III](https://www-fourier.univ-grenoble-alpes.fr/~demailly/manuscripts/agbook.pdf)

### Degree scaling bounds polynomial pullbacks

**Remember:** The extremal function V(E) of compact E ⊂ ℂⁿ is the supremum of plurisubharmonic functions u ≤ 0 on E with u(z) ≤ log\|z\| + C for some C and large \|z\|.

*True by definition.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The extremal function V(E) of a compact set E in ℂⁿ is the supremum of all tests for E. A test is a plurisubharmonic function u that is nonpositive on E and satisfies u(z) ≤ log\|z\| + C for large \|z\|. The constant C depends on u.

**Problem.** For a polynomial map h of degree d ≥ 1, V(h(E))(h(w)) ≤ d V(E)(w) at every point w.

**How the definition helps.** If u is a test for h(E), then u ∘ h is plurisubharmonic, nonpositive on E, and grows at most like d log\|w\| + C, because \|h(w)\| grows at most like \|w\|ᵈ (our own). So (u ∘ h)/d is a test for E, and taking the supremum gives the inequality (our own).

**Paper or page:** [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171). It says: “Then, for every w ∈ ℂᵏ, L<sub>h(E)</sub>(h(w)) ≤ d · L<sub>E</sub>(w).”

**Sources:**

- [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171)
- [Józef Siciak, Extremal plurisubharmonic functions in ℂⁿ, Annales Polonici Mathematici 39 (1981), 175–211](https://doi.org/10.4064/ap-39-1-175-211)

### Green envelopes are maximal off-pole

**Remember:** On a hyperconvex bounded domain, the Green function with pole a is the largest nonpositive plurisubharmonic function bounded by log\|z − a\| plus a constant near a.

*True by definition.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32W20. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A bounded domain is hyperconvex if it has a negative continuous plurisubharmonic exhaustion function. Its Green function with pole a is the largest nonpositive plurisubharmonic function that is at most log\|z − a\| plus a constant near a.

**Problem.** On a bounded hyperconvex domain, the Green function has zero Monge–Ampère measure, the top power of its complex Hessian, away from its pole.

**How the definition helps.** A local raise away from a, pasted in by a maximum, would give a larger admissible function, so the Green function is maximal there (our own). It is locally bounded away from its pole, and Bedford and Taylor show that a locally bounded maximal plurisubharmonic function has zero Monge–Ampère measure.

**Paper or page:** [The pluricomplex Poisson kernel for convex finite type domains](https://arxiv.org/abs/2509.26230). It says: “Then u is maximal if and only if (ddᶜu)ⁿ = 0.”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)
- [Jean-Pierre Demailly, Mesures de Monge-Ampère et mesures pluriharmoniques](https://doi.org/10.1007/BF01161920)

### Logarithmic poles make Green functions contract

**Remember:** The pluricomplex Green function G(z, a) of a bounded domain D ⊂ ℂⁿ is the supremum of plurisubharmonic functions u ≤ 0 on D with u(z) ≤ log\|z − a\| + C near a.

*True by definition. Confidence: medium.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a bounded domain D in ℂⁿ, a test with pole a is a nonpositive plurisubharmonic function u. It must satisfy u(z) ≤ log\|z − a\| + C near a, for some constant C. The pluricomplex Green function G(z,a) of D is the supremum of all such tests.

**Problem.** Let F be a holomorphic map from a bounded domain D to a bounded domain E. Then the Green function of E at (F(z),F(a)) is at most the Green function of D at (z,a).

**How the definition helps.** Composing a test for E at F(a) with F gives a test for D at a, because F is locally Lipschitz, so log\|F(z) − F(a)\| ≤ log\|z − a\| + C near a (our own). Taking the supremum gives the inequality (our own).

**Paper or page:** [Pluricomplex Green Functions on Stein Manifolds and Certain Linear Topological Invariants](https://arxiv.org/abs/2112.13212). It says: “M possesses a semi-proper pluricomplex Green function with a strict logarithmic pole at ζ₀.”

**Sources:**

- [Maciej Klimek, Invariant pluricomplex Green functions](https://doi.org/10.4064/-31-1-207-226)

### Logarithmic derivatives add zero divisors

**Remember:** The zero current of a nonzero holomorphic function f is the distribution (i/π)∂∂̄ log\|f\|, acting on test forms ψ by (i/π)∫ ∂∂̄ log\|f\| ∧ ψ.

*True by definition. Confidence: medium.* MSC 32U40 (Currents), 32A60. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The zero current of a nonzero holomorphic function f is (i/π)∂∂̄ log\|f\|, taken in the sense of distributions. It sends a test form ψ to (i/π)∫ ∂∂̄ log\|f\| ∧ ψ.

**Problem.** On a connected complex manifold, the zero current of a product of two nonzero holomorphic functions equals the sum of their zero currents.

**How the definition helps.** The logarithm turns the product into a sum, log\|fg\| = log\|f\| + log\|g\|, and ∂∂̄ is linear (our own). The Poincaré–Lelong formula says that this current is integration over the zero hypersurfaces of f, each counted with its vanishing order.

**Paper or page:** [Induced Fubini-Study metrics on strictly pseudoconvex CR manifolds and zeros of random CR functions](https://arxiv.org/abs/2401.09143v1). It says: “(\[Div(f)\], ψ) = (i/π) ∫₍G₎ ∂∂̄ log(\|f\|) ∧ ψ”

**Sources:** none listed.

### Analytic data avoid Lewy’s obstruction

**Remember:** On Im w = \|z\|² with z = x + iy and t = Re w, the tangential Cauchy–Riemann operator is ∂/∂z̄ − iz ∂/∂t, and real analytic means convergent power series in x, y, t.

*Rules out counterexamples.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take the hypersurface Im w = \|z\|² in ℂ², with coordinates z = x + iy and t = Re w. Its tangential Cauchy–Riemann operator is L = ∂/∂z̄ − iz ∂/∂t. A function f is real analytic if it has a convergent power series in x, y and t near each point.

**Problem.** The equation Lu = f has a local analytic solution for every real analytic f. This fails for general smooth f.

**How the definition helps.** A real analytic f has a convergent power series, so the Cauchy–Kovalevskaya theorem applies to Lu = f. It applies because L has coefficient ½ on ∂/∂x, so the equation gives ∂u/∂x from the other derivatives (our own). Lewy’s example gives a smooth f for which no local solution exists.

**Wikipedia:** [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “Note that if F is analytic, then the Cauchy–Kovalevskaya theorem implies that there exists a solution.”

**Sources:**

- [Hans Lewy, An Example of a Smooth Linear Partial Differential Equation Without Solution (1957)](https://doi.org/10.2307/1970121)

### Compatible maps pull back solutions

**Remember:** A Cauchy–Riemann structure is an involutive complex tangent bundle L with L ∩ L̄ = 0, a solution is a smooth function killed by L, and a compatible map pushes L into L.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Cauchy–Riemann structure on a manifold is a bundle L of complex tangent directions, closed under brackets and meeting its conjugate only at zero. A solution is a smooth function killed by every local section of L. A smooth map between such manifolds is compatible if its differential sends each fiber of L into the fiber of L at the image point.

**Problem.** Suppose that, on the target, the common kernel of the differentials of the local solutions is exactly L. Then a smooth map is compatible exactly when it pulls every local solution on the target back to a solution.

**How the definition helps.** By the chain rule, f ∘ h is a solution exactly when df kills dh(v) for every v in the source bundle L. Compatibility puts dh(v) in the target bundle L, which df kills for each target solution f. Conversely, the hypothesis says that a vector killed by all such df lies in the target bundle L.

**Paper or page:** [Regularity of infinitesimal automorphisms of involutive structures](https://arxiv.org/abs/2506.24105). It says: “the function h⁎f = f ∘ h is a solution of 𝒱.”

**Sources:**

- [Bernhard Lamel and Nicholas Braun Rodrigues, Regularity of infinitesimal automorphisms of involutive structures (arXiv:2506.24105v1)](https://arxiv.org/abs/2506.24105)

### Connection uniqueness makes curvature natural

**Remember:** On a strictly pseudoconvex CR manifold with form θ, J on H = ker θ, θ(T) = 1, and dθ(T, ·) = 0, the Tanaka–Webster connection uniquely preserves H, J, dθ, T and two torsion conditions.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a strictly pseudoconvex Cauchy–Riemann manifold with contact form θ, let J be the complex structure on H = ker θ. Let T be the vector field with θ(T) = 1 and dθ(T,·) = 0. The Tanaka–Webster connection is the unique connection that preserves H, J, dθ and T and meets two torsion conditions stated with θ, J and T.

**Problem.** A diffeomorphism preserving the positive contact form and the complex structure on its kernel preserves the Tanaka–Webster connection and its curvature.

**How the definition helps.** All the defining conditions use only θ and J, because θ fixes T. So a diffeomorphism that preserves θ and J carries the connection to a connection that meets the same conditions. By uniqueness, that is the connection itself, and the curvature is computed from the connection. The Tanaka–Webster theorem proves existence and uniqueness.

**Paper or page:** [On the second coefficient of the asymptotic expansion of Boutet de Monvel--Sjöstrand](https://arxiv.org/abs/2012.15456). It says: “there exists an unique affine connection, called Tanaka–Webster connection”

**Sources:**

- [S. M. Webster, Pseudo-Hermitian structures on a real hypersurface (1978)](https://doi.org/10.4310/jdg/1214434345)

### Holomorphic maps preserve Segre varieties

**Remember:** For a real analytic hypersurface ρ(z, z̄) = 0 with nonzero gradient, the Segre variety Q(w) is all nearby z solving ρ(z, w̄) = 0 with w̄ independent.

*True by definition. Confidence: medium.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A smooth real analytic hypersurface has a real-valued analytic defining function ρ(z,z̄) with nonzero gradient. Its Segre variety Q(w) is the set of nearby z with ρ(z,w̄) = 0. Here w̄ replaces z̄ in the power series of ρ as an independent variable.

**Problem.** A holomorphic map sending one such hypersurface into another sends each nearby Segre variety into the Segre variety of the image point, locally.

**How the definition helps.** If F maps the source into the target, then ρ′(F(z), F̄(z̄)) vanishes where ρ vanishes, for the target defining function ρ′ (our own). So it equals a(z,z̄)ρ(z,z̄) for a real analytic a, because ρ can serve as a coordinate (our own). Replacing z̄ by w̄ in this identity of power series gives ρ′(F(z), F̄(w̄)) = a(z,w̄)ρ(z,w̄) (our own). So ρ(z,w̄) = 0 puts F(z) in the Segre variety of F(w) (our own).

**Paper or page:** [Orthogonal pair and a rigidity problem for Segre maps between hyperquadrics](https://arxiv.org/abs/2109.09340). It says: “A local holomorphic Segre map from ℋⁿ into ℋᴺ is a local orthogonal pair from ℙ¹,ⁿ to ℙ¹,ᴺ.”

**Sources:**

- [M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)](https://doi.org/10.1515/9781400883967)

### Involutivity gives the tangential complex

**Remember:** A Cauchy–Riemann structure is a bracket-closed complex tangent bundle L with L ∩ L̄ = 0, and tangential forms are complex forms modulo forms vanishing on L.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Cauchy–Riemann structure is a bundle L of complex tangent directions that meets its conjugate only at zero and is involutive. Involutive means that brackets of fields in L stay in L. Tangential forms are complex forms restricted to L, that is, ordinary forms modulo those that vanish on L.

**Problem.** On a manifold with a Cauchy–Riemann structure, exterior differentiation defines a differential on tangential forms, and its square vanishes.

**How the definition helps.** Involutivity makes d send forms that vanish on L to forms that vanish on L, by the formula dω(X,Y) = Xω(Y) − Yω(X) − ω(\[X,Y\]) (our own argument). So d descends to tangential forms, and d² = 0 descends with it.

**nLab:** [CR manifold](https://ncatlab.org/nlab/show/CR+manifold). It says: “such that \[L, L\] ⊂ L and L ∩ L̄ = {0}.”

**Sources:** none listed.

### Levi flatness gives complex leaves

**Remember:** A smooth real hypersurface in ℂⁿ is Levi-flat when \[X, Ȳ\] stays in complexified H for all (1,0) fields V − iJV with J = i and V in the i-invariant tangent bundle H.

*Makes the theorem clean to state or prove.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a smooth real hypersurface in ℂⁿ, J is multiplication by i, and H is the bundle of tangent vectors V with JV tangent. A field of type (1,0) is a complex field V − iJV with V in H. The hypersurface is Levi-flat if \[X,Ȳ\] takes values in the complexification of H for all fields X, Y of type (1,0).

**Problem.** Every smooth Levi-flat hypersurface locally splits into complex hypersurfaces tangent to H.

**How the definition helps.** Levi flatness supplies exactly the mixed brackets that the Frobenius theorem needs, because brackets within one type already stay in the complexification of H (our own). Frobenius gives real leaves tangent to H (our own). Each leaf has tangent spaces closed under J, so it is a complex hypersurface (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “h(v,w) = (1/2i)\[v,w̄\] mod L ⊕ L̄, v,w ∈ L.”

**Sources:** none listed.

### Levi nondegeneracy makes contact planes

**Remember:** A smooth real hypersurface in ℂⁿ is Levi nondegenerate if for a local real 1-form θ with ker θ = H, dθ pairs the (1,0) vectors V − iJV for V ∈ H, J = i nonsingularly with conjugates.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth real hypersurface in ℂⁿ, let H be the bundle of complex tangent planes and θ a local real one-form with kernel H. The (1,0) directions are the complex vectors V − iJV with V in H, where J is multiplication by i. The hypersurface is Levi nondegenerate if dθ pairs the (1,0) directions with their conjugates nonsingularly.

**Problem.** Levi nondegeneracy makes H a contact structure, meaning that dθ has zero kernel on H.

**How the definition helps.** Brackets within one type stay in H, so dθ vanishes on two vectors of the same type and only the mixed pairing can detect a kernel (our own argument). Nonsingularity of that pairing makes the kernel of dθ on H zero.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “In the strictly pseudoconvex case this bundle defines a contact structure on M, with α a contact form.”

**Sources:** none listed.

### Levi rank survives CR equivalence

**Remember:** For type-(1,0) tangent vectors v, w extended to sections X, Y of L on a real hypersurface in ℂⁿ, the Levi form is (1/2i)\[X, Ȳ\] modulo L + L̄.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let L be the bundle of type (1,0) tangent vectors on a smooth real hypersurface in ℂⁿ. To pair v, w in L at a point p, extend them to sections X, Y of L. The Levi form of v and w is (1/2i)\[X,Ȳ\] at p modulo L + L̄.

**Problem.** A diffeomorphism of hypersurfaces that carries the bundle L of one onto that of the other preserves the rank of the Levi form.

**How the definition helps.** The Levi form uses only L and brackets. A diffeomorphism that carries L onto L also carries brackets and the quotient by L + L̄ (our own argument). So it carries one Levi form onto the other and keeps the rank (our own argument). The usual complex Hessian test agrees with this Levi form up to a nonzero factor.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “h(v,w) = (1/2i)\[v,w̄\] mod L ⊕ L̄, v,w ∈ L.”

**Sources:** none listed.

### Polarization makes Segre incidence symmetric

**Remember:** For a real analytic hypersurface ρ(z, z̄) = 0, the Segre variety Q(w) consists of nearby z satisfying ρ(z, w̄) = 0 with w̄ an independent variable.

*True by definition. Confidence: medium.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A real analytic hypersurface has a real-valued analytic defining function ρ(z,z̄). Its Segre variety Q(w) is the set of nearby z with ρ(z,w̄) = 0. Here w̄ replaces z̄ in the power series of ρ as an independent variable.

**Problem.** Near the base point, z lies in Q(w) if and only if w lies in Q(z). A point z lies in Q(z) exactly when it lies on the real hypersurface.

**How the definition helps.** Because ρ is real, exchanging the two exponent lists conjugates its series coefficients (our own). So ρ(w,z̄) is the complex conjugate of ρ(z,w̄), and the two incidence equations vanish together (our own). Setting w = z gives ρ(z,z̄) = 0, the hypersurface itself.

**Paper or page:** [Orthogonal pair and a rigidity problem for Segre maps between hyperquadrics](https://arxiv.org/abs/2109.09340). It says: “A local holomorphic Segre map from ℋⁿ into ℋᴺ is a local orthogonal pair from ℙ¹,ⁿ to ℙ¹,ᴺ.”

**Sources:**

- [M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)](https://doi.org/10.1515/9781400883967)

### Zero energy identifies Kohn harmonics

**Remember:** For the closed tangential Cauchy–Riemann operator D and adjoint D⁎, the Kohn Laplacian □ sends u to g when ⟨Du, Dv⟩ + ⟨D⁎u, D⁎v⟩ = ⟨g, v⟩ for every v in their common domain.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let D be the closed tangential Cauchy–Riemann operator on square-integrable forms and D⁎ its Hilbert space adjoint. On their common domain, put Q(u,v) = ⟨Du,Dv⟩ + ⟨D⁎u,D⁎v⟩. The Kohn Laplacian □ sends u to g when Q(u,v) = ⟨g,v⟩ for every v in that domain.

**Problem.** The kernel of the Kohn Laplacian is the set of forms u with Du = 0 and D⁎u = 0. In degree zero these are the square-integrable Cauchy–Riemann functions.

**How the definition helps.** For u in the kernel, Q(u,u) = ⟨□u,u⟩ = 0, so ‖Du‖² and ‖D⁎u‖² both vanish (our own argument). Conversely, if Du = 0 and D⁎u = 0, then Q(u,v) = 0 = ⟨0,v⟩ for every v, so □u = 0.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Functions that are annihilated by the Kohn Laplacian are called CR functions.”

**Sources:** none listed.

### Zero Webster torsion preserves complex tangents

**Remember:** On a strictly pseudoconvex CR manifold with θ, J on ker θ, and Reeb field T having θ(T) = 1, dθ(T, ·) = 0, Webster torsion is A(X) = τ(T, X) for Tanaka–Webster torsion τ.

*Makes the theorem clean to state or prove.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a strictly pseudoconvex Cauchy–Riemann manifold with contact form θ, let J be the complex structure on ker θ. Let T be the Reeb field, with θ(T) = 1 and dθ(T,·) = 0. Webster torsion is A(X) = τ(T,X), where τ is the torsion of the Tanaka–Webster connection, the canonical connection that preserves θ, J and T.

**Problem.** The local flow of T preserves the complex tangent planes and their complex structure exactly when Webster torsion vanishes.

**How the definition helps.** The connection preserves T and J, so the derivative of J along the flow of T is X ↦ −A(JX) + JA(X) (our own calculation). The identity A(JX) = −JA(X) makes this 2JA(X), which vanishes exactly when A does (our own). The defining equations for T already make its flow preserve θ and its kernel.

**Paper or page:** [On the second coefficient of the asymptotic expansion of Boutet de Monvel--Sjöstrand](https://arxiv.org/abs/2012.15456). It says: “τ(T, JU) = −Jτ(T, U)”

**Sources:**

- [S. M. Webster, Pseudo-Hermitian structures on a real hypersurface (1978)](https://doi.org/10.4310/jdg/1214434345)

### Analytic involutivity supplies CR coordinates

**Remember:** A Cauchy–Riemann structure is an involutive complex tangent bundle L with L ∩ L̄ = 0, and it is real analytic when L has local bases of convergent power series.

*Rules out counterexamples.* MSC 32V30 (Embeddings of CR manifolds), 32V05. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Cauchy–Riemann structure is an involutive bundle L of complex tangent directions that meets its conjugate only at zero. It is real analytic if L has local bases whose coefficients are convergent power series.

**Problem.** Every manifold with a real analytic Cauchy–Riemann structure embeds locally into some ℂᴺ so that L becomes the antiholomorphic tangent directions of the image. The real tangent spaces of the image span the ambient tangent spaces over ℂ.

**How the definition helps.** Convergent power series extend holomorphically, so a local basis of L and its bracket identities extend to a complexification of the manifold (our own argument). There the holomorphic Frobenius theorem gives functions killed by the extended directions (our own argument). On the real manifold these functions have independent differentials and no nonzero real vector in their common kernel, so they give the embedding. Nirenberg’s smooth counterexample lacks enough local solutions for an embedding.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Nirenberg constructs a single, non-vanishing complex vector field P”

**Sources:**

- [Louis Nirenberg, On a question of Hans Lewy (1974)](https://doi.org/10.1070/rm1974v029n02abeh003856)

### Definite Levi form forces type two

**Remember:** The D’Angelo one-type at p on ρ = 0 is the supremum over nonconstant holomorphic curves γ through p of the first nonzero Taylor degree of ρ ∘ γ divided by that of γ − γ(0).

*Rules out counterexamples. Confidence: medium.* MSC 32V35 (Finite-type conditions on CR manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let γ be a nonconstant holomorphic curve through a point p of the hypersurface ρ = 0. Its contact is the order of ρ ∘ γ divided by the order of γ − γ(0), where order means the first nonzero Taylor degree. The D’Angelo one-type at p is the supremum of the contact over all such curves.

**Problem.** A smooth real hypersurface in ℂⁿ, n ≥ 2, has one-type two wherever its Levi form is definite. This form is the complex Hessian of ρ restricted to complex tangent vectors.

**How the definition helps.** For a curve of order k whose leading vector v is complex tangent, the tᵏt̄ᵏ coefficient of ρ ∘ γ is the Levi form on v (our own argument). Definiteness keeps this coefficient nonzero, so the contact is at most two (our own argument). Nontangent curves have contact one, and a complex tangent line attains two. The indefinite hypersurface Im w = \|z₁\|² − \|z₂\|² contains the line (t,t,0), so its one-type is infinite.

**Paper or page:** [The asymptotic behavior of the Bergman kernel on pseudoconvex model domains](https://arxiv.org/abs/2308.08249). It says: “Δ₁(∂Ωꜰ, 0) = ρꜰ.”

**Sources:**

- [John P. D’Angelo, Real Hypersurfaces, Orders of Contact, and Applications (1982)](https://doi.org/10.2307/2007015)

### Finite type makes real solutions constant

**Remember:** A Cauchy–Riemann function is killed by all antiholomorphic tangent fields, and finite bracket type means those fields, conjugates, and repeated brackets span complexified tangents.

*Rules out counterexamples. Confidence: medium.* MSC 32V35 (Finite-type conditions on CR manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Cauchy–Riemann function has derivative zero along every antiholomorphic tangent field. Finite bracket type means that those fields, their conjugates, and their repeated brackets span all complexified tangent directions at each point.

**Problem.** Every real-valued smooth Cauchy–Riemann function on a connected manifold of finite bracket type is constant.

**How the definition helps.** A real Cauchy–Riemann function is also killed by the conjugate fields, by conjugating the equations (our own argument). Brackets of fields that kill a function kill it too, so finite type makes its differential zero and connectedness makes it constant. On the flat hypersurface Im w = 0 in ℂ², Re w is a nonconstant real solution.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044). It says: “it is of Bloom-Graham finite type at p”

**Sources:** none listed.

### Levi brackets supply the missing direction

**Remember:** Bracket type at p is the least length where complex tangent fields, conjugates, and brackets span complexified tangents, and the Levi form records \[X, Ȳ\] modulo both field types.

*True by definition.* MSC 32V35 (Finite-type conditions on CR manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Bracket type at p is the least bracket length at which complex tangent fields, their conjugates and their repeated brackets span the complexified tangent space. On a real hypersurface, the fields of both types span all but one direction, and the Levi form records the mixed brackets \[X,Ȳ\] modulo them.

**Problem.** A real hypersurface has bracket type two at p exactly when its Levi form is nonzero at p.

**How the definition helps.** Brackets within one type stay in the span of the fields, so only mixed brackets can reach the missing direction (our own argument). Type two therefore means some \[X,Ȳ\] at p is nonzero modulo the fields, which is the Levi form being nonzero. The usual complex Hessian version agrees, by differentiating a one-form that vanishes on the complex tangents.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “The Levi form gives the length of the projection of \[v,w̄\] in the T-direction.”

**Sources:** none listed.

### Normalized contact ignores curve speed

**Remember:** Normalized contact of a nonconstant holomorphic curve γ on ρ = 0 is the lowest nonzero Taylor degree of ρ ∘ γ, or ∞ if flat, divided by the lowest component degree of γ − γ(0).

*True by definition.* MSC 32V35 (Finite-type conditions on CR manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a smooth hypersurface ρ = 0 and a nonconstant holomorphic curve γ starting on it, normalized contact is the vanishing order of ρ ∘ γ divided by that of γ − γ(0). Order means the first nonzero Taylor degree among all components, with infinity for a flat function.

**Problem.** Precomposing a curve by any nonconstant holomorphic change of parameter fixing zero preserves its normalized contact.

**How the definition helps.** A change of parameter of order k multiplies both orders by k, so their ratio is unchanged (our own argument). Its leading monomial sends distinct exponent pairs to distinct pairs, so leading terms cannot cancel. A flat numerator stays flat.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044). It says: “Δ₁(M, p) = Δ₁ʳᵉᵍ(M, p) = ρ₁(M,p;(z)).”

**Sources:**

- [John P. D’Angelo, Real Hypersurfaces, Orders of Contact, and Applications (1982)](https://doi.org/10.2307/2007015)

### Pure powers detect finite type

**Remember:** For Re w + ∑ \|m(z)\|² = 0 with finitely many nonconstant monomials m, D’Angelo one-type at 0 is the supremum of defining order along γ over order of γ for holomorphic curves γ through 0.

*Rules out counterexamples.* MSC 32V35 (Finite-type conditions on CR manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let M be the hypersurface Re w + ∑ \|m(z)\|² = 0, summed over finitely many nonconstant monomials m in z. The contact of a holomorphic curve γ through zero is the order of the defining function along γ divided by the order of γ. The D’Angelo one-type of M at zero is the supremum of the contact over all such curves.

**Problem.** M has finite one-type at zero exactly when, for every coordinate zⱼ, some monomial is a pure power of zⱼ. The type is then twice the largest of the least pure exponents of the coordinates.

**How the definition helps.** The terms \|m\|² cannot cancel, so the pure power of a z coordinate of least order bounds the contact by twice its exponent (our own proof). A curve on which w has least order has contact one (our own proof). The coordinate axes attain the stated maximum. A missing pure power puts a whole coordinate axis in the hypersurface, so the type is infinite.

**Paper or page:** [The asymptotic behavior of the Bergman kernel on pseudoconvex model domains](https://arxiv.org/abs/2308.08249). It says: “F is convenient (i.e., 𝒩₊(F) intersects all axes).”

**Sources:** none listed.

### Real analyticity permits holomorphic flattening

**Remember:** A real hypersurface in ℂⁿ is Levi-flat when locally foliated by complex hypersurfaces and real analytic when locally defined by convergent real power series.

*Rules out counterexamples.* MSC 32V40 (Real submanifolds in complex manifolds), 32V05. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A real hypersurface in ℂⁿ is Levi-flat if it is locally foliated by complex hypersurfaces. It is real analytic if its local defining equations can be chosen as convergent real power series.

**Problem.** A real analytic Levi-flat hypersurface is locally a real hyperplane in holomorphic coordinates.

**How the definition helps.** Analytic Frobenius gives leaf coordinates that depend analytically on the transverse parameter, and their holomorphic extensions straighten the leaves to a hyperplane (our own). The product of complex space with a smooth plane curve that fails real analyticity at a point is Levi-flat (our own). Holomorphic flattening would make that curve real analytic, so analyticity is needed (our own).

**Paper or page:** [Levi-flats in ℂℙⁿ: a survey for nonexperts](https://arxiv.org/abs/2501.15710v2). It says: “If p∈M⊂ℂⁿ is a real analytic Levi flat hypersurface, then there exists a neighbourhood U of p in ℂⁿ and a biholomorphic map”

**Sources:** none listed.

### A weaker norm detects Neumann compactness

**Remember:** A compactness estimate gives ‖u‖² ≤ εQ(u) + C\_ε‖u‖₋₁² for every ε &gt; 0 on the domains of ∂̄ and ∂̄\*, using energy Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖² and H₀¹-dual norm ‖u‖₋₁.

*Makes the theorem clean to state or prove.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖² be the energy of a form u in the L² domains of ∂̄ and its adjoint ∂̄\*. A compactness estimate gives, for each ε &gt; 0, a constant Cε with ‖u‖² ≤ εQ(u) + Cε‖u‖₋₁² for all such u. Here ‖u‖₋₁ is the weaker norm, the dual norm of the Sobolev space H₀¹ applied to each coefficient.

**Problem.** On a smooth bounded pseudoconvex domain, this estimate in positive form degree implies compactness of the corresponding ∂̄-Neumann inverse. Here pseudoconvexity means nonnegative boundary curvature in complex tangent directions.

**How the definition helps.** The estimate upgrades convergence in the weaker norm to L² convergence along sequences of bounded energy, by applying it to differences and letting ε decrease to zero (our own). Rellich’s compact embedding supplies a subsequence converging in the weaker norm (our own). So the energy inclusion into L² is compact, and the inverse factors through it (our own).

**Paper or page:** [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2). It says: “Assume that for all ε &gt; 0 there exist a Banach space Zε and a compact linear map Kε”

**Sources:** none listed.

### A weighted adjoint brings curvature into the energy

**Remember:** For a smooth real weight ϕ, the weighted adjoint is the Hilbert adjoint of ∂̄ under the L² inner product with density exp(−ϕ).

*Makes the theorem clean to state or prove.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a smooth real weight ϕ on a domain in ℂⁿ, the weighted adjoint is the Hilbert adjoint of ∂̄ for the L² inner product with density exp(−ϕ).

**Problem.** For smooth compactly supported (0,1)-forms u, the weighted energy is at least the weighted integral of the complex Hessian of ϕ evaluated on u. The energy is the sum of the squared weighted norms of ∂̄u and of the weighted adjoint applied to u.

**How the definition helps.** On a compactly supported form u = ∑ uⱼ dz̄ⱼ, the weighted adjoint is the ordinary formal adjoint plus the term ∑ uⱼ ∂ϕ/∂zⱼ (our own). Commuting the derivatives ∂/∂z̄ₖ past this term produces the complex Hessian of ϕ (our own). Integration by parts turns the rest into a sum of squares of weighted derivatives, and compact support removes the boundary terms (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “‖Tϕ\*α‖₁² + ‖Sϕα‖₃²”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Closed data characterize solvable ∂̄ equations

**Remember:** A smooth (0,1)-form f = ∑ fⱼ dz̄ⱼ is ∂̄-closed when its coefficients satisfy ∂fⱼ/∂z̄ₖ = ∂fₖ/∂z̄ⱼ for all j and k.

*Rules out counterexamples.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth (0,1)-form f = ∑ fⱼ dz̄ⱼ proposes the derivatives ∂u/∂z̄ⱼ of an unknown function u. It is ∂̄-closed when ∂fⱼ/∂z̄ₖ = ∂fₖ/∂z̄ⱼ for all j and k, the identities that mixed derivatives of u must satisfy.

**Problem.** On a pseudoconvex domain in ℂⁿ, the equation ∂̄u = f with smooth f has a smooth solution exactly when f is ∂̄-closed.

**How the definition helps.** Closure is necessary because mixed derivatives of a smooth function commute; for example z̄₁ dz̄₂ is not closed in ℂ², so it has no solution (our own). Sufficiency is Hörmander’s L² existence theorem on pseudoconvex domains, and interior regularity makes the solution smooth (our own).

**nLab:** [Dolbeault complex](https://ncatlab.org/nlab/show/Dolbeault+complex). It says: “The Dolbeault complex of X is the chain complex”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Hankel operators as least norm solutions

**Remember:** For a bounded symbol φ, the Bergman Hankel operator sends an L² holomorphic function g to φg minus its orthogonal projection onto the holomorphic functions.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a bounded symbol φ, the Bergman Hankel operator sends a square-integrable holomorphic function g to φg minus its orthogonal projection onto the holomorphic functions.

**Problem.** On a smooth bounded pseudoconvex domain, suppose the ∂̄-Neumann inverse N on (0,1)-forms is compact. Then the Hankel operator is compact for every symbol that is C¹ on the closure.

**How the definition helps.** For a C¹ symbol φ, the output u solves ∂̄u = g∂̄φ and is orthogonal to holomorphic functions, so u is the least-norm solution ∂̄\*N(g∂̄φ) (our own). The map g ↦ g∂̄φ is bounded (our own). Compactness of N makes ∂̄\*N compact, because ‖∂̄\*Nf‖² ≤ ⟨Nf,f⟩ (our own). A compact operator composed with a bounded one is compact (our own).

**Paper or page:** [Big Hankel operators on Hardy spaces of strongly pseudoconvex domains](https://arxiv.org/abs/2102.03999v1). It says: “Then the Hankel operator H<sub>f</sub>=(I-P<sub>B</sub>)M<sub>f</sub> is bounded”

**Sources:**

- [Mehmet Celik, Sonmez Sahutoglu and Emil J. Straube, A sufficient condition for compactness of Hankel operators](https://doi.org/10.7900/jot.2021apr04.2334)

### Orthogonality separates variables in canonical solutions

**Remember:** The canonical solution of ∂̄u = f is the square-integrable solution orthogonal to every square-integrable holomorphic function.

*True by definition. Confidence: medium.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The canonical solution of ∂̄u = f is the square-integrable solution orthogonal to every square-integrable holomorphic function.

**Problem.** On a product of smoothly bounded planar domains, take an L² datum in one variable times a square-integrable holomorphic function of the other variables. Its canonical solution is the one-variable canonical solution times that same function.

**How the definition helps.** A solution orthogonal to the holomorphic functions is the canonical solution, because two such solutions differ by a holomorphic function orthogonal to itself (our own). The candidate solves the equation because the other factor is holomorphic (our own). By Fubini’s theorem, its inner product with a holomorphic test function integrates one-variable inner products over slices, and each of these is zero (our own).

**Paper or page:** [Uniform estimates for the canonical solution to the ∂̄-equation on product domains](https://arxiv.org/abs/2006.14484v2). It says: “where Tⱼ is the canonical solution operator over Dⱼ.”

**Sources:**

- [Uniform estimates for the canonical solution to the ∂̄-equation on product domains](https://arxiv.org/abs/2006.14484v2)

### Representing the Neumann inverse by the energy inclusion

**Remember:** On a bounded pseudoconvex domain, the ∂̄-Neumann inverse N sends L² form f to Nf in dom(∂̄) ∩ dom(∂̄\*) satisfying Q(Nf,v) = ⟨f,v⟩ for all v there, with Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖².

*True by definition.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a bounded pseudoconvex domain, the energy space holds the (0,1)-forms in the domains of both ∂̄ and its Hilbert adjoint ∂̄\*. Its squared norm is Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖². The ∂̄-Neumann inverse N sends an L² form f to the energy-space form Nf with Q(Nf,v) = ⟨f,v⟩ for every v in that space (our own).

**Problem.** On a bounded C⁴ pseudoconvex domain in ℂ², the ∂̄-Neumann inverse on (0,1)-forms is compact exactly when the inclusion J of the energy space into L² is compact.

**How the definition helps.** The defining identity of N says N = JJ\*, where J\* is the adjoint of the inclusion (our own). A Hilbert space operator J is compact exactly when JJ\* is compact (our own). The basic estimate ‖u‖² ≤ C·Q(u) makes J bounded and N well defined (our own).

**Paper or page:** [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2). It says: “or, equivalently, 𝒥 is compact on D²₍₀,₁₎(Ω)”

**Sources:**

- [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2)

### Testing the adjoint detects the normal boundary coefficient

**Remember:** Maximal ∂̄ acts on L² functions u with distributional ∂̄u in L², and an L² (0,1)-form v lies in its adjoint domain when ⟨∂̄u,v⟩ = ⟨u,g⟩ for one L² g and all such u.

*Rules out counterexamples.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The maximal ∂̄ acts on every L² function u whose distributional ∂̄u is in L², with no boundary condition. A (0,1)-form v in L² is in the adjoint domain when ⟨∂̄u,v⟩ = ⟨u,g⟩ for one L² function g and all such u.

**Problem.** Let ρ be a defining function of a smooth bounded domain, and let v be a (0,1)-form smooth up to the boundary. Then v is in the adjoint domain exactly when its complex normal coefficient ∑ vⱼ ∂ρ/∂zⱼ vanishes on the boundary.

**How the definition helps.** For smooth u, integration by parts gives ⟨u,g⟩ for the formal adjoint g plus a boundary integral of u times the normal coefficient (our own). Since u may have any boundary values, the test holds exactly when that coefficient vanishes; dz̄₁ on the unit ball fails, with coefficient z̄₁ (our own). Smooth approximation extends this to the whole maximal domain (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “if and only if ∑ⱼ₌₁ⁿ αⱼ(z) ∂ρ/∂zⱼ(z) = 0”

**Sources:**

- [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3)

### The energy definition gives both Neumann boundary conditions

**Remember:** For Q(u,v) = ⟨∂̄u,∂̄v⟩ + ⟨∂̄\*u,∂̄\*v⟩ on forms in both domains of ∂̄ and ∂̄\*, the ∂̄-Neumann Laplacian sends u to g when Q(u,v) = ⟨g,v⟩ for one L² form g and all such v.

*True by definition. Confidence: medium.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On the forms in the domains of both ∂̄ and ∂̄\*, put Q(u,v) = ⟨∂̄u,∂̄v⟩ + ⟨∂̄\*u,∂̄\*v⟩. The ∂̄-Neumann Laplacian is defined at u when Q(u,v) = ⟨g,v⟩ for one L² form g and every such v, and it sends u to g.

**Problem.** On a smooth bounded domain, take a form smooth up to the boundary. It lies in the domain of this Laplacian exactly when the complex normal contractions of the form and of its ∂̄ derivative both vanish on the boundary.

**How the definition helps.** Membership in the domain of Q is the adjoint boundary condition on u itself (our own). Integrating Q(u,v) by parts leaves one boundary term, the normal contraction of ∂̄u paired with v (our own). Representing Q(u,·) by an L² form forces that term to vanish for all v, which is the same condition on ∂̄u (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “if and only if ∑ⱼ₌₁ⁿ αⱼ(z) ∂ρ/∂zⱼ(z) = 0 for any z ∈ ∂Ω.”

**Sources:**

- [J. J. Kohn, Harmonic integrals on strongly pseudo-convex manifolds, I (1963)](https://doi.org/10.2307/1970506)

### The inverse Hessian measures data for the ∂̄ equation

**Remember:** For a smooth real weight ϕ with positive definite complex Hessian H = (∂²ϕ/∂zⱼ∂z̄ₖ), the dual norm squared of a (0,1)-form f is ∫ ⟨H⁻¹f,f⟩ exp(−ϕ) dV.

*Makes the theorem clean to state or prove.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let ϕ be a smooth real weight whose complex Hessian H = (∂²ϕ/∂zⱼ∂z̄ₖ) is positive definite. The dual norm of a (0,1)-form f measures f by the inverse Hessian: its square is ∫ ⟨H⁻¹f,f⟩ exp(−ϕ) dV.

**Problem.** On a pseudoconvex domain in ℂⁿ, let f be a (0,1)-form with ∂̄f = 0 in the weak sense and finite dual norm. Then ∂̄u = f has a solution whose L² norm with weight exp(−ϕ) is at most that dual norm.

**How the definition helps.** By Cauchy–Schwarz, \|⟨f,α⟩\|² is at most the squared dual norm of f times ∫ ⟨Hα,α⟩ exp(−ϕ) dV, for every form α (our own). Hörmander’s weighted estimate bounds ∫ ⟨Hα,α⟩ exp(−ϕ) dV by the ∂̄ energy of α, so ‖∂̄\*α‖ controls ⟨f,α⟩ on test forms (our own). Hilbert space duality then gives a solution u with the stated norm (our own).

**Paper or page:** [A bridge connecting convex analysis and complex analysis and L²-estimate of d and ∂̄](https://arxiv.org/abs/2405.08559v2). It says: “we can solve ∂̄u=f with the estimate”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Top degree turns the Neumann problem into the Dirichlet problem

**Remember:** The ∂̄-Neumann condition requires a form's complex normal contraction to vanish on the boundary, while a top-degree (0,n)-form is f dz̄₁∧…∧dz̄ₙ, which has ∂̄ = 0.

*True by definition. Confidence: medium.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The ∂̄-Neumann condition asks that the complex normal contraction of a form vanish on the boundary. A top-degree form, a (0,n)-form, is one function f times dz̄₁∧…∧dz̄ₙ, and its ∂̄ is zero.

**Problem.** On a smooth bounded domain in ℂⁿ, with the forms dz̄ⱼ orthonormal, the top-degree ∂̄-Neumann Laplacian acts on the coefficient as one quarter of the positive Laplacian. Its domain imposes zero boundary values, as for the Dirichlet problem.

**How the definition helps.** The complex normal is nonzero, so the ∂̄-Neumann condition on a top-degree form makes f vanish on the boundary (our own). With ∂̄u = 0, the energy is ‖∂̄\*u‖² = ∑ ‖∂f/∂zⱼ‖², and for such f integration by parts makes this one quarter of ∫\|∇f\|² (our own). So the energy is the Dirichlet energy on the first Sobolev space with zero boundary values, whose operator is the positive Laplacian divided by four (our own).

**Paper or page:** [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2). It says: “then f<sub>norm</sub> ∈ W<sup>1,p</sup><sub>0,(0,q−1)</sub>(Ω)”

**Sources:**

- [J. J. Kohn, Potential theory and several complex variables (1963)](https://www.numdam.org/item/ASNSP_1963_3_17_4_373_0/)

### Boundedness prevents infinite mass

**Remember:** For a locally bounded plurisubharmonic function u on a domain in ℂⁿ, the Bedford–Taylor Monge–Ampère measure applies T ↦ ddᶜ(uT) n times starting from T = 1.

*Rules out counterexamples.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let u be a locally bounded plurisubharmonic function on a domain in ℂⁿ, that is, upper semicontinuous and subharmonic on every complex line. Its Bedford–Taylor Monge–Ampère measure is the result of applying T ↦ ddᶜ(uT) n times, starting from T = 1.

**Problem.** The Bedford–Taylor Monge–Ampère measure of a locally bounded plurisubharmonic function has finite mass on compact sets. Where the function is smooth, the measure equals the top power of its complex Hessian.

**How the definition helps.** Local boundedness makes each product uT a current with locally finite measure coefficients, and Bedford and Taylor show each step gives a closed positive current (our own). So the final measure has locally finite mass, and wherever u is smooth the product rule gives the ordinary Hessian power (our own). Kiselman’s unbounded example in dimension at least two has infinite smooth Hessian mass in every small ball about zero (our own).

**Paper or page:** [A variational Approach to complex Hessian equations in ℂⁿ](https://arxiv.org/abs/1301.6502). It says: “Then we can define inductively a closed m-positive current”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)
- [Zbigniew Błocki, The domain of definition of the complex Monge–Ampère operator, American Journal of Mathematics 128 (2006), 519–530](https://doi.org/10.1353/ajm.2006.0010)

### Current recursion gives exact products

**Remember:** For locally bounded plurisubharmonic u and closed positive current T, the Bedford–Taylor product is ddᶜu ∧ T = ddᶜ(uT), and mixed products iterate this step.

*True by definition.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let u be a locally bounded plurisubharmonic function and T a closed positive current, a kind of differential form with distribution coefficients. The Bedford–Taylor product ddᶜu ∧ T is defined as ddᶜ(uT). A mixed product ddᶜu₁ ∧ … ∧ ddᶜuₖ is built by repeating this step.

**Problem.** Let u₁, …, uₖ be locally bounded plurisubharmonic functions on a domain in ℂⁿ, with 1 ≤ k ≤ n. Their mixed product equals ddᶜS for some current S.

**How the definition helps.** Take S = u₁ ddᶜu₂ ∧ … ∧ ddᶜuₖ; the recursive definition says the product is ddᶜS (our own). Bedford and Taylor show that each step gives a closed positive current, so S is defined at every stage.

**Paper or page:** [A variational Approach to complex Hessian equations in ℂⁿ](https://arxiv.org/abs/1301.6502). It says: “we can define inductively a closed m-positive current”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)

### Kähler classes fix Monge–Ampère mass

**Remember:** A Kähler form ω is a closed real (1,1)-form with ω(v,Jv) &gt; 0 for every nonzero real tangent vector v, and on a compact n-manifold its Monge–Ampère mass is ∫ ωⁿ.

*True by definition. Confidence: medium.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Kähler form ω is a closed real (1,1)-form with ω(v,Jv) &gt; 0 for every nonzero real tangent vector v. On a compact n-dimensional manifold its Monge–Ampère mass is ∫ ωⁿ, the integral of a closed top form.

**Problem.** Two Kähler forms in the same cohomology class on a compact complex manifold have equal total Monge–Ampère mass.

**How the definition helps.** If ω′ = ω + dη, then ω′ⁿ − ωⁿ is exact, because ω and ω′ are closed (our own). An exact top form on a compact manifold without boundary integrates to zero by Stokes’ theorem (our own).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “Since the 2-form ω is closed, it determines an element in de Rham cohomology”

**Sources:** none listed.

### Bergman spans test quadrature maps

**Remember:** The Bergman span is finite combinations of kernel vectors; a volume quadrature domain integrates every L² holomorphic function by a fixed finite combination of values and derivatives.

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In the Bergman space of square-integrable holomorphic functions on a domain, kernel vectors represent point values and derivatives at points. The Bergman span is the set of finite linear combinations of kernel vectors. A volume quadrature domain is a domain where one fixed finite combination of values and derivatives computes the integral of every such function.

**Problem.** Let φ be a holomorphic isomorphism between bounded domains. The image of φ is a volume quadrature domain exactly when the complex Jacobian determinant of φ lies in the Bergman span of the source.

**How the definition helps.** The integral of f is ⟨f,1⟩, so a domain is a volume quadrature domain exactly when the constant 1 lies in its Bergman span (our own). The map f ↦ (f∘φ)·det φ′ is unitary from the target Bergman space to the source one and sends 1 to det φ′ (our own). By the chain rule it carries the target span onto the source span (our own). So 1 lies in the target span exactly when det φ′ lies in the source span.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Legg, Quadrature Domains for the Bergman Space in Several Complex Variables (2018)](https://link.springer.com/article/10.1007/s40315-017-0224-0)

### Constant Bergman invariant gives an Einstein metric

**Remember:** On a bounded domain with Bergman kernel K, the Bergman metric g is the mixed complex second-derivative matrix of log K(z,z), and the Bergman invariant is B = det(g)/K(z,z).

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a bounded domain with Bergman kernel K, the Bergman metric g is the matrix of mixed complex second derivatives of log K(z,z). The Bergman invariant is B = det(g)/K(z,z), the ratio of the volume density of the metric to the kernel.

**Problem.** If B is constant, the Ricci curvature tensor of the Bergman metric equals −g.

**How the definition helps.** The Ricci tensor of g is minus the mixed second derivatives of log det(g), and log det(g) = log B + log K(z,z) (our own). If B is constant, the Ricci tensor is minus the mixed second derivatives of log K(z,z), which is −g (our own).

**Paper or page:** [Kähler-Einstein Bergman metrics on pseudoconvex domains of dimension two](https://arxiv.org/abs/2309.10595v2). It says: “if and only if the Bergman invariant function is constant”

**Sources:**

- [Kähler-Einstein Bergman metrics on pseudoconvex domains of dimension two](https://arxiv.org/abs/2309.10595v2)

### Dual evaluation reveals Bergman plurisubharmonicity

**Remember:** For weight exp(−φ), the diagonal Bergman kernel K(z) is the largest \|f(z)\|² over holomorphic f with ∫\|f\|² exp(−φ) ≤ 1, the squared norm of f ↦ f(z).

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32U05. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a weight exp(−φ), the diagonal Bergman kernel K(z) is the largest \|f(z)\|² among holomorphic f with ∫\|f\|² exp(−φ) ≤ 1. So K(z) is the squared norm of the evaluation functional f ↦ f(z) on the weighted Bergman space.

**Problem.** Let Ω be a bounded pseudoconvex domain and fix z in Ω. If φ(t,z) is smooth and plurisubharmonic in both variables near U×Ω̄, then log Kᵗ(z) is plurisubharmonic in t ∈ U.

**How the definition helps.** Evaluation at z is a holomorphic section of the dual of the bundle of weighted Bergman spaces over U (our own). Its squared norm is Kᵗ(z), and Berndtsson proves the bundle has positive curvature, so the dual has negative curvature (our own). The log norm of a holomorphic section of a negatively curved bundle is plurisubharmonic (our own).

**Paper or page:** [A Hilbert Bundles Description of Complex Brunn-Minkowski Theory](https://arxiv.org/abs/2305.07476v1). It says: “Then for each z∈Ω, the map U∋t↦log Kᵗ(z) is plurisubharmonic.”

**Sources:**

- [B. Berndtsson, Subharmonicity properties of the Bergman kernel and some other functions associated to pseudoconvex domains (2006)](https://doi.org/10.5802/aif.2223)

### Skew correction recovers Szegő projection

**Remember:** For the Hardy space, the boundary L² closure of holomorphic boundary values, with orthogonal projection S and bounded projection C, the Kerzman–Stein operator is A = C − C\*.

*True by definition.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Hardy space is the closure in boundary L² of the boundary values of holomorphic functions. Let S be the orthogonal projection onto it, and C any bounded projection onto it, such as a Cauchy–Fantappiè integral. The Kerzman–Stein operator A = C − C\* measures how far C is from self-adjoint, and A\* = −A.

**Problem.** The orthogonal Szegő projection satisfies S = C(I+A)⁻¹, and the inverse has norm at most one.

**How the definition helps.** Because C and S have the same range, SC = C and SC\* = S, so S(I+A) = C. Since A is skew-adjoint, the real part of ⟨(I+A)x,x⟩ is ‖x‖², so I+A and its adjoint are bounded below by one (our own). Hence I+A is invertible with an inverse of norm at most one (our own).

**Wikipedia:** [Szegő kernel](https://en.wikipedia.org/wiki/Szeg%C5%91_kernel). It says: “a reproducing kernel on a natural Hilbert space”

**Sources:**

- [Kerzman and Stein, The Szegö kernel in terms of Cauchy-Fantappiè kernels (1978)](https://doi.org/10.1215/S0012-7094-78-04513-1)

### Tangent separation prevents Leray poles

**Remember:** Smooth bounded strictly complex linearly convex domains have each affine complex tangent hyperplane meet the closure only at tangency; Leray's kernel divides ∂ρ(w) by ⟨∂ρ(w), w − z⟩.

*Rules out counterexamples.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth bounded domain is strictly complex linearly convex if each affine complex tangent hyperplane meets the closure only at its point of tangency. The Leray kernel at an interior point z and a boundary point w divides ∂ρ(w) by its pairing with w − z, for a defining function ρ.

**Problem.** On a strictly complex linearly convex domain, the Leray kernel depends holomorphically on the interior point z and reproduces holomorphic functions continuous on the closure.

**How the definition helps.** The pairing of ∂ρ(w) with w − z vanishes exactly when z lies on the complex tangent hyperplane at w, so strict complex linear convexity keeps the denominator nonzero (our own). Since z enters the denominator linearly, the kernel is holomorphic in z, and the Cauchy–Fantappiè formula reproduces holomorphic functions. Without the condition, the image of the unit ball under (u,v) ↦ (u, v+u²) is strictly pseudoconvex (our own). But its complex tangent at (0,1) contains interior points (t,1) for small nonzero real t (our own).

**Wikipedia:** [Bochner–Martinelli formula](https://en.wikipedia.org/wiki/Bochner%E2%80%93Martinelli_formula). It says: “generalization of the Cauchy integral formula to functions of several complex variables”

**Sources:**

- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Zero-free kernels give global diastasis

**Remember:** A bounded domain is Lu Qi-Keng when its Bergman kernel K(z,w) has no zeros, and the Bergman metric's diastasis is log(K(z,z)K(w,w)/\|K(z,w)\|²).

*Rules out counterexamples.* MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded domain is Lu Qi-Keng if its Bergman kernel K(z,w) has no zeros. The diastasis of the Bergman metric is the two-point function log(K(z,z)K(w,w)/\|K(z,w)\|²).

**Problem.** On a Lu Qi-Keng domain the diastasis is a finite real analytic function on all pairs of points.

**How the definition helps.** The diagonal values are positive and K is real analytic in (z,w), so the diastasis is finite and real analytic wherever K(z,w) ≠ 0 (our own). Nikolov and Zwonek found zeros of K on the symmetrized tridisc, the image of the unit tridisc under the elementary symmetric polynomials.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Nikolov and Zwonek, The Bergman kernel of the symmetrized polydisc in higher dimensions has zeros (2006)](https://link.springer.com/article/10.1007/s00013-006-1801-z)

### Fiber volume encodes Bergman weights

**Remember:** For positive continuous bounded w on bounded D, the Forelli–Rudin domain puts a zero-centered disc of area w(z) over z ∈ D, while weighted Bergman space measures f by ∫ \|f\|² w dV.

*True by definition.* MSC 32A36 (Bergman spaces of functions in several complex variables), 32A25. arXiv math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let w be a positive, continuous, bounded weight on a bounded domain D. The Forelli–Rudin domain puts above each point z of D a disc centered at zero with area w(z). The weighted Bergman space of D measures holomorphic functions by ∫ \|f\|² w dV.

**Problem.** The ordinary Bergman kernel of the Forelli–Rudin domain at (z,0) and (u,0) equals the weighted Bergman kernel of D at z and u.

**How the definition helps.** For a function that does not depend on the disc variable, the ordinary L² norm on the Forelli–Rudin domain equals the weighted norm on D (our own). So these functions form a subspace isometric to the weighted Bergman space (our own). Averaging over disc rotations projects orthogonally onto that subspace and keeps values at the disc centers (our own). Thus both spaces represent evaluation at (z,0) by the same kernel.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Ligocka, On the Forelli–Rudin construction and weighted Bergman projections (1989)](https://geodesic.mathdoc.fr/articles/10.4064/sm-94-3-257-272/)

### Monomial projections respect the exponent

**Remember:** For 1 &lt; p &lt; ∞ on a coordinate-rotation-invariant bounded domain, the monomial basis projection sends f to ∑ (∫ f ē \|e\|ᵖ⁻² / ∫ \|e\|ᵖ) e over Lᵖ holomorphic Laurent monomials e.

*Makes the theorem clean to state or prove.* MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a bounded domain invariant under coordinate rotations and an exponent 1 &lt; p &lt; ∞. The monomial basis projection sends f to ∑ cₑ e, summed over the holomorphic Laurent monomials e of finite Lᵖ norm. The coefficients are cₑ = ∫ f ē \|e\|ᵖ⁻² / ∫ \|e\|ᵖ.

**Problem.** On bounded monomial polyhedra, domains given by independent monomial inequalities, this projection maps Lᵖ boundedly onto its holomorphic subspace for 1 &lt; p &lt; ∞.

**How the definition helps.** Using only Lᵖ monomials with Lᵖ-adapted coefficients keeps outputs inside Lᵖ, and the cited paper proves boundedness by kernel estimates. The ordinary Bergman projection fails: on the triangle \|z₁\| &lt; \|z₂\| &lt; 1 it sends z̄₂ to a nonzero multiple of 1/z₂, which has infinite L⁴ norm (our own).

**Paper or page:** [Projections onto Lᵖ-Bergman spaces of Reinhardt Domains](https://arxiv.org/abs/2303.10005v3). It says: “The Monomial Basis Projection is a bounded surjective projection operator”

**Sources:**

- [Chakrabarti and Edholm, Projections onto Lᵖ-Bergman spaces of Reinhardt Domains](https://arxiv.org/abs/2303.10005v3)

### Hyperfunctions as boundary values form a flabby sheaf

**Remember:** On open U ⊂ ℝ with open V ⊂ ℂ satisfying V ∩ ℝ = U, a hyperfunction on U is a holomorphic function on V ∖ U modulo functions holomorphic on V.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32A45 (Hyperfunctions). arXiv math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let U ⊂ ℝ be open, and let V be an open subset of ℂ with V ∩ ℝ = U. A hyperfunction on U is a holomorphic function on V ∖ U modulo the functions holomorphic on V. Different choices of V give the same quotient (our own).

**Problem.** Hyperfunctions on the open subsets of ℝ form a flabby sheaf. So every hyperfunction on an open set U extends to a hyperfunction on all of ℝ.

**How the definition helps.** Choosing V = ℂ ∖ (ℝ ∖ U) gives each hyperfunction on U a representative holomorphic on all of ℂ ∖ ℝ (our own). That same function represents a hyperfunction on ℝ restricting to it, so restriction is onto (our own). Independence of V and gluing follow because open subsets of ℂ have no first holomorphic cohomology (our own).

**Wikipedia:** [Hyperfunction](https://en.wikipedia.org/wiki/Hyperfunction). It says: “The obvious restriction maps turn ℬ into a sheaf (which is in fact flabby).”

**Sources:**

- [M. Sato, Cyōkansū no riron (Theory of Hyperfunctions), Sūgaku 10 (1958), no. 1, 1–27](https://doi.org/10.11429/sugaku1947.10.1)

### Logarithmic radii give integer slopes

**Remember:** The Ronkin function of nonzero polynomial P averages log\|P\| over each torus of fixed log-moduli r = (log\|z₁\|,…,log\|zₙ\|); the amoeba is the r whose torus meets a zero of P.

*Rules out counterexamples.* MSC 32A60 (Zero sets of holomorphic functions of several complex variables), 11R06. arXiv math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Ronkin function of a nonzero polynomial P averages log\|P\| over the torus of points with fixed log-moduli r = (log\|z₁\|,…,log\|zₙ\|). The amoeba is the set of r whose torus contains a zero of P.

**Problem.** On each connected component of the complement of the amoeba of a nonzero polynomial, its Ronkin function is affine with integral gradient.

**How the definition helps.** Off the amoeba, the derivative of the Ronkin function in rⱼ is an average of winding numbers of P around the jth circle (our own). By the argument principle, these winding numbers are integers that stay constant as angles and radii move without meeting zeros (our own). So the gradient is a constant integer vector on each component (our own). For 1 + x the Ronkin function is max(0, r), whose slope jumps at the amoeba point 0 (our own).

**Wikipedia:** [Amoeba (mathematics)](https://en.wikipedia.org/wiki/Amoeba_%28mathematics%29). It says: “The Ronkin function is convex and affine on each connected component of the complement of the amoeba of p(z).”

**Paper or page:** [Generalized Mahler measures of Laurent polynomials](https://arxiv.org/abs/2308.04601). It says: “Let $k \\notin \\mathcal{K}\_{\\mathfrak {a}}.$ Then $\\varrho \_{\\mathfrak {a}, k}<sup>j</sup> (x<sub>1</sub>, \\dots , \\widehat{x<sub>j</sub>}, \\dots , x<sub>n</sub>)$ is constant for all $(x<sub>1</sub>, \\dots , \\widehat{x<sub>j</sub>}, \\dots , x<sub>n</sub>) \\in \\mathbb {T}\_{a<sub>1</sub>, \\dots , \\widehat{a<sub>j</sub>}, \\dots , a<sub>n</sub>}<sup>n-1</sup>.$”

**Sources:**

- [Generalized Mahler measures of Laurent polynomials, Proposition 7.2](https://arxiv.org/abs/2308.04601)
- [Amoeba (mathematics), Ronkin function](https://en.wikipedia.org/wiki/Amoeba_(mathematics)#Ronkin_function)

### Principal pullbacks permit integral division

**Remember:** A function h is integral over ideal I when hᵐ + a₁hᵐ⁻¹ + … + aₘ = 0 with aⱼ ∈ Iʲ, and the normalized blowup is a normal space over it where I pulls back to be locally principal.

*True by definition.* MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32C20. arXiv math.CV, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A function h is integral over an ideal I if hᵐ + a₁hᵐ⁻¹ + … + aₘ = 0 for some m with each aⱼ in Iʲ. The normalized blowup of I is a normal space over the original one on which the pullback of I is locally generated by one function g.

**Problem.** On a reduced irreducible complex space, let I be a nonzero ideal locally given by finitely many holomorphic generators and relations. Every function integral over I pulls back into the ideal generated by I on its normalized blowup.

**How the definition helps.** Dividing the pulled-back equation by gᵐ gives a monic equation for h/g with coefficients aⱼ/gʲ, which are holomorphic because aⱼ lies in Iʲ (our own argument). Normality means that every fraction satisfying a monic equation over the local ring is holomorphic, so h/g is holomorphic. So h lies in the ideal generated by g.

**Paper or page:** [On Skoda's theorem for Nadel-Lebesgue multiplier ideal sheaves on singular complex spaces and regularity of weak Kähler-Einstein metrics](https://arxiv.org/abs/2301.00094v1). It says: “For every morphism π : X̃ → X satisfying: (i) π is a proper and surjective, (ii) X̃ is a normal complex space”

**Sources:** none listed.

### Coherent means nuclear and pseudocompact, so Grauert's theorem becomes two checks

**Remember:** A liquid-module complex M is pseudocompact if it has a bounded-above model of compact projectives, and nuclear if every map P → M from compact P comes from P∨ ⊗ M.

*True by definition. Confidence: medium.* MSC 32C35 (Analytic sheaves and cohomology groups), 32L10. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let M be a complex of liquid modules, which are the condensed-mathematics version of complete topological vector spaces. M is pseudocompact if it has a bounded-above model built from compact projective modules. M is nuclear if every map P → M from a compact P comes from an element of P∨ ⊗ M, where P∨ is the internal dual.

**Problem.** For a proper map f between complex analytic spaces, the derived pushforward sends complexes with coherent cohomology to complexes with coherent cohomology. In particular, coherent sheaves on a compact complex space have finite-dimensional cohomology.

**How the definition helps.** Over a compact Stein set, a complex is coherent exactly when it is both nuclear and pseudocompact (our own). So the theorem reduces to showing that proper pushforward preserves each property (our own). Restriction of scalars over nuclear algebras preserves nuclearity, and proper pushforward equals exceptional pushforward, whose right adjoint preserves bounded sums. Proposition 9.19 and Theorems 12.17–12.18 of the complex notes supply these results.

**nLab:** [condensed mathematics](https://ncatlab.org/nlab/show/condensed+mathematics). It says: “to provide new "analysis-free" proofs of the finiteness of coherent cohomology, Serre duality, GAGA, and the Hirzebruch-Riemann-Roch theorem in complex analysis.”

**Sources:**

- [Dustin Clausen, Peter Scholze, Condensed Mathematics and Complex Geometry, lecture notes, University of Bonn (2022)](https://people.mpim-bonn.mpg.de/scholze/Complex.pdf)

### Cohomology matrices expose jumping fibers

**Remember:** Given a sheaf on a proper holomorphic map's source, a Grauert complex on a base open set is a finite complex of holomorphic matrices giving each fiber's sheaf cohomology pointwise.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let a sheaf live on the source of a proper holomorphic map. A Grauert complex on an open set of the base is a finite sequence of holomorphic matrices there, with consecutive products zero. At each base point, the evaluated matrices must form a complex whose cohomology is the sheaf cohomology of that fiber.

**Problem.** Let a coherent analytic sheaf be flat over the base of a proper holomorphic map. In each degree, the points where fiber cohomology has dimension at least k form a closed analytic set.

**How the definition helps.** Fiber cohomology dimension is the middle dimension minus the ranks of the incoming and outgoing matrices at that point (our own calculation). So dimension at least k means that the two ranks add up to at most a fixed number. Minors of the block diagonal matrix of the two maps give the equations. Grauert’s theorem supplies a Grauert complex near each base point when the sheaf is coherent and flat over the base.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Proper base change also holds in the context of complex manifolds and complex analytic spaces.”

**Sources:**

- [H. Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://pmihes.centre-mersenne.org/articles/10.1007/BF02684746/)

### Flat families preserve Euler characteristic

**Remember:** Fiber Euler characteristic is the alternating sum of cohomology dimensions on a fiber; a Grauert complex is a finite holomorphic vector-bundle complex computing them near a base point.

*True by definition.* MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The fiber Euler characteristic is the alternating sum of the cohomology dimensions of the sheaf on a fiber. A Grauert complex near a base point is a finite complex of holomorphic vector bundles there that computes those cohomology groups on every nearby fiber.

**Problem.** For a proper holomorphic map, the fiber Euler characteristic of a coherent sheaf flat over the base is locally constant.

**How the definition helps.** For a finite complex of vector spaces, the alternating sum of cohomology dimensions equals that of the term dimensions (our own calculation). Each map’s rank appears twice with opposite signs. The bundle ranks are constant near the base point, and Grauert’s theorem supplies the complex there (our own).

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Proper base change also holds in the context of complex manifolds and complex analytic spaces.”

**Sources:**

- [H. Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://pmihes.centre-mersenne.org/articles/10.1007/BF02684746/)

### Hypercohomology lifts comparison to complexes

**Remember:** Hypercohomology of a bounded sheaf complex F is global-section cohomology of an injective resolution: a bounded-below injective complex with a map from F isomorphic on cohomology sheaves.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 14F06. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The hypercohomology of a bounded complex of sheaves F is the cohomology of the global sections of an injective resolution of F. An injective resolution is a bounded-below complex of injective sheaves with a map from F that induces isomorphisms on cohomology sheaves.

**Problem.** On a complex projective variety, a bounded complex of coherent algebraic sheaves has the same hypercohomology as its analytification, the complex of holomorphic sheaves that it defines.

**How the definition helps.** A spectral sequence computes hypercohomology from the cohomology of the individual sheaves, with finitely many terms in each degree because the complex is bounded (our own). Serre’s theorem identifies each sheaf’s algebraic and analytic cohomology, and analytification gives a map of these spectral sequences (our own explanation). An isomorphism on the first page gives an isomorphism on the limit (our own).

**Paper or page:** [Relative-Hyper GAGA Theorem](https://arxiv.org/abs/2409.01481v3). It says: “Then the hypercohomology of ℱ• on X is isomorphic to the hypercohomology of its analytification”

**Sources:**

- [Eita Haibara and Taewan Kim, Relative-Hyper GAGA Theorem, Theorem 3.0.1](https://arxiv.org/abs/2409.01481v3)
- [J.-P. Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 1–3](https://www.numdam.org/item/AIF_1956__6__1_0/)

### Proper maps preserve sheaf coherence

**Remember:** The direct image of a sheaf under a holomorphic map assigns each target open set the sections over its preimage, and the map is proper when preimages of compact sets are compact.

*Makes the theorem clean to state or prove.* MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The direct image of a sheaf under a holomorphic map assigns to each open set of the target the sections over its inverse image. The map is proper when inverse images of compact sets are compact.

**Problem.** Under a proper holomorphic map, the direct image of a coherent analytic sheaf, one with finitely many local generators and relations, is coherent.

**How the definition helps.** Properness is the compactness hypothesis in Grauert’s direct image theorem, which gives coherence. Without it the result fails: for ℂ → point, the direct image of the holomorphic functions is 𝒪(ℂ), which is infinite-dimensional (our own). A coherent sheaf on a point is finite-dimensional (our own).

**Wikipedia:** [Coherent sheaf](https://en.wikipedia.org/wiki/Coherent_sheaf). It says: “the direct image of a coherent sheaf under a proper morphism is coherent”

**Sources:**

- [Hans Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://doi.org/10.1007/bf02684746)

### Hypersurfaces supply poles where points cannot

**Remember:** A domain of holomorphy in ℂⁿ has no boundary part across which all holomorphic functions extend; a closed analytic hypersurface is locally the zero set of one holomorphic h ≢ 0.

*Rules out counterexamples. Confidence: medium.* MSC 32D05 (Domains of holomorphy), 32D20, 32E10. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A domain in ℂⁿ is a domain of holomorphy if its holomorphic functions do not all extend across any part of its boundary. A closed analytic hypersurface is locally the zero set of one holomorphic function h that is not identically zero.

**Problem.** Removing a closed analytic hypersurface from a domain of holomorphy in ℂⁿ leaves a domain of holomorphy. Removing a point from a ball in dimension at least two destroys this property.

**How the definition helps.** The function 1/h is holomorphic off the hypersurface and has a pole along it, so it blocks extension there (our own). The original boundary blocks extension elsewhere, so the complement is locally a domain of holomorphy (our own). The solution of the Levi problem turns this local property into a global one (our own). A point has no such defining equation, and Hartogs’s theorem extends every function across a puncture in a ball of dimension at least two.

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “any function holomorphic on U ∖ K can be analytically continued to U”

**Sources:** none listed.

### Bott–Chern vanishing fills pluriharmonic holes

**Remember:** Compactly supported (1,1) Bott–Chern cohomology is closed compactly supported (1,1)-forms modulo ∂∂̄ψ for compactly supported functions ψ, vanishing when each such form equals ∂∂̄ψ.

*Makes the theorem clean to state or prove.* MSC 32D15 (Continuation of analytic objects in several complex variables), 32C35. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Compactly supported Bott–Chern cohomology in degree (1,1) is the space of closed compactly supported (1,1)-forms modulo ∂∂̄ of compactly supported functions. Its vanishing means each such form is ∂∂̄ψ for a compactly supported function ψ (our own).

**Problem.** Let Ω be a domain in a Stein manifold of complex dimension at least two, and let K ⊂ Ω be compact with Ω ∖ K connected. Every pluriharmonic function on Ω ∖ K extends uniquely to a pluriharmonic function on Ω.

**How the definition helps.** Cut u off to zero near K, and the ∂∂̄ of the result is a closed compactly supported (1,1)-form on the Stein manifold (our own). This cohomology vanishes on a Stein manifold of dimension at least two, so the form is ∂∂̄ψ with ψ compactly supported (our own). Subtracting ψ gives a pluriharmonic function on Ω that agrees with u on an open part of Ω ∖ K, hence everywhere by connectedness (our own).

**Paper or page:** [Bott-Chern cohomology and the Hartogs extension theorem for pluriharmonic functions](https://arxiv.org/abs/2205.02494v2). It says: “Then every pluriharmonic function on Ω ∖ K has a unique pluriharmonic extension to Ω.”

**Sources:**

- [Xieping Wang, Bott-Chern cohomology and the Hartogs extension theorem for pluriharmonic functions (2024), Theorems 1.1 and 1.2](https://doi.org/10.2422/2036-2145.202205_007)

### Entire equations present Stein subspaces

**Remember:** A complex algebra has entire functional calculus when every n-variable entire function acts on n-tuples, sending coordinate functions to projections and respecting substitution.

*Makes the theorem clean to state or prove.* MSC 32E10 (Stein spaces). arXiv math.CV, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An algebra with entire functional calculus is a complex algebra in which each entire function of n variables acts on n-tuples of elements. The action must send coordinate functions to projections and respect substitution of entire functions.

**Problem.** Let entire functions f₁, …, fₖ on ℂⁿ generate the ideal sheaf of a closed complex subspace X. Then the algebra 𝒪(X) of global holomorphic functions is the algebra with entire functional calculus presented by n generators and the equations fⱼ = 0.

**How the definition helps.** 𝒪(ℂⁿ) is the free algebra with entire functional calculus on n generators, so the presented algebra is 𝒪(ℂⁿ) modulo the ideal of the fⱼ (our own). Cartan’s theorem B for the ideal sheaf makes restriction from ℂⁿ to X surjective, with kernel the global sections of that sheaf (our own). Theorem B for the sheaf of relations among the fⱼ writes each such section as an entire combination of them (our own).

**nLab:** [Stein duality](https://ncatlab.org/nlab/show/Stein+duality). It says: “The equivalence functor sends a Stein space to its EFC-algebra of global sections.”

**Sources:**

- [J. P. Pridham, A differential graded model for derived analytic geometry (2020), Proposition 1.13](https://doi.org/10.1016/j.aim.2019.106922)
- [Alexei Yu. Pirkovskii, Holomorphically finitely generated algebras (2015), Theorem 3.23](https://doi.org/10.4171/jncg/192)

### Relative vanishing needs convexity

**Remember:** A compact subset K of a Stein space is holomorphically convex when it equals its holomorphic hull, the points x with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every global holomorphic function f.

*Rules out counterexamples.* MSC 32E10 (Stein spaces). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact subset K of a Stein space is holomorphically convex if it equals its holomorphic hull. The hull is the set of points x with \|f(x)\| ≤ max over K of \|f\| for every global holomorphic function f.

**Problem.** For an n-dimensional Stein space and a holomorphically convex compact set K, relative cohomology with constant integer coefficients vanishes in degrees above n.

**How the definition helps.** Holomorphic convexity is the hypothesis of Benoist’s vanishing theorem, and the theorem fails without it. The unit sphere in ℂ² is not holomorphically convex, because its hull is the closed ball (our own). Since ℂ² is contractible and the sphere has H³ = ℤ, the exact sequence of the pair gives relative H⁴ = ℤ, above n = 2 (our own).

**Paper or page:** [On the Artin vanishing theorem for Stein spaces](https://arxiv.org/abs/2410.04291v2). It says: “Then Hᵏ(S, K, 𝔽) = 0 for k &gt; n.”

**Sources:**

- [Olivier Benoist, On the Artin vanishing theorem for Stein spaces (2025)](https://doi.org/10.1112/blms.70124)

### Stein algebras recover holomorphic maps

**Remember:** The Stein algebra of a Stein space X is the algebra 𝒪(X) of its holomorphic functions, and a holomorphic map f: X → Y induces the pullback homomorphism g ↦ g∘f from 𝒪(Y) to 𝒪(X).

*Makes the theorem clean to state or prove.* MSC 32E10 (Stein spaces). arXiv math.CV, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Stein algebra of a Stein space X is the algebra 𝒪(X) of all its holomorphic functions. A holomorphic map f: X → Y gives the pullback homomorphism g ↦ g∘f from 𝒪(Y) to 𝒪(X), reversing direction.

**Problem.** For Stein spaces X and Y, every unital complex algebra homomorphism 𝒪(Y) → 𝒪(X) comes from exactly one holomorphic map X → Y.

**How the definition helps.** Benoist proves that taking global holomorphic functions is an equivalence from Stein spaces to their algebras with arrows reversed. Its full faithfulness is exactly this statement (our own). For X a point, it says every character of 𝒪(Y) is evaluation at one point of Y (our own).

**Paper or page:** [Stein spaces and Stein algebras](https://arxiv.org/abs/2410.05521v1). It says: “is an anti-equivalence of categories.”

**Sources:**

- [Olivier Benoist, Stein spaces and Stein algebras (2026)](https://doi.org/10.4064/ba260107-1-3)

### Tame hulls stay locally bounded

**Remember:** A Stein family is tame when the union of fiberwise holomorphic hulls of any compact set over any compact parameter set is compact.

*Makes the theorem clean to state or prove.* MSC 32E10 (Stein spaces). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The holomorphic hull of a compact set adds every point where each holomorphic function obeys its maximum modulus bound on that set. Take a continuous family of Stein structures over a locally compact Hausdorff space. It is tame if, for each fixed compact set, the fiberwise hulls above any compact parameter set together form a compact set.

**Problem.** In a tame family, taking the holomorphic hull separately in each fiber preserves properness over the parameters. Properness means that the inverse image of each compact parameter set is compact.

**How the definition helps.** Over a compact parameter neighborhood, a proper set lies inside the neighborhood times one fixed compact set, whose fiberwise hulls contain its own (our own). Tameness makes those larger hulls compact, so the hull is bounded over compact parameter sets (our own). The authors’ lemma also proves closedness, which the bound alone does not give (our own).

**Paper or page:** [The Oka principle for tame families of Stein manifolds](https://arxiv.org/abs/2510.25887v1). It says: “If K ⊂ T × X is proper and 𝒥 is a tame family of Stein structures on X then the hull K̂𝒥 is also proper.”

**Sources:**

- [Franc Forstnerič and Álfheiður Sigurðardóttir, The Oka principle for tame families of Stein manifolds (2026)](https://doi.org/10.1090/btran/257)

### Fefferman measure makes Szegő metrics invariant

**Remember:** Fefferman measure on a smooth strictly pseudoconvex boundary in ℂⁿ scales surface area by a constant times J(ρ)<sup>1/(n+1)</sup>/\|∇ρ\|, where J(ρ) is the bordered complex Hessian determinant.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let ρ be a defining function of a smooth strictly pseudoconvex domain in ℂⁿ. Let J(ρ) be the absolute determinant of the complex Hessian of ρ, bordered by its complex gradient, the conjugate gradient and a zero corner. Fefferman measure on the boundary is surface area times a constant times the (n+1)st root of J(ρ), divided by \|∇ρ\|.

**Problem.** Let S be the Szegő kernel for Fefferman measure, and give the domain the metric of mixed complex second derivatives of log S(z,z). Holomorphic isomorphisms between smoothly bounded, simply connected, strictly pseudoconvex domains preserve this metric.

**How the definition helps.** Fefferman measure is built so that a holomorphic isomorphism φ changes it only by a power of \|det φ′\| (our own). So composition weighted by a holomorphic power of det φ′ is unitary between Hardy spaces, and simple connectivity supplies that power (our own). So S(z,z) changes by that holomorphic factor times its conjugate, and the logarithm of this product has zero mixed second derivatives (our own).

**Wikipedia:** [Szegő kernel](https://en.wikipedia.org/wiki/Szeg%C5%91_kernel). It says: “a reproducing kernel on a natural Hilbert space”

**Sources:**

- [David Barrett and Lina Lee, On the Szegő Metric](https://doi.org/10.1007/s12220-012-9329-x)

### Full squeezing identifies the ball

**Remember:** The squeezing function at p in a bounded domain in ℂⁿ is the supremum radius r of a ball about 0 inside some injective holomorphic image in the unit ball sending p to 0.

*Makes the theorem clean to state or prove.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let p be a point of a bounded domain in ℂⁿ. Take the injective holomorphic maps from the domain into the unit ball of ℂⁿ that send p to 0. The squeezing function at p is the supremum of the radii r such that some image contains the ball of radius r about 0.

**Problem.** If the squeezing function equals one anywhere, the domain admits a holomorphic bijection onto the unit ball with holomorphic inverse.

**How the definition helps.** Limits of embeddings and of their inverses show that the supremum is attained (our own). So value one gives an embedding whose image contains every ball of radius less than one, hence the whole ball. An injective holomorphic map between domains of the same dimension has a holomorphic inverse.

**Paper or page:** [d-balanced squeezing function](https://arxiv.org/abs/2103.00526). It says: “then D is biholomoprhically equivalent to Ω.”

**Sources:**

- [d-balanced squeezing function, Corollary 4.6](https://arxiv.org/abs/2103.00526)

### Left inverses transfer disc interpolation

**Remember:** A Carathéodory complex geodesic is a holomorphic map φ from the unit disc into a domain that has a holomorphic left inverse F with F∘φ the identity.

*True by definition.* MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Carathéodory complex geodesic of a domain is a holomorphic map φ from the unit disc into the domain that has a holomorphic left inverse. A left inverse is a holomorphic map F from the domain to the disc with F∘φ the identity.

**Problem.** Let φ be a Carathéodory complex geodesic, and prescribe values in the disc at finitely many points φ(λ₁), …, φ(λₖ). A holomorphic map from the domain to the disc takes these values exactly when a holomorphic self-map of the disc takes them at λ₁, …, λₖ.

**How the definition helps.** A disc interpolant g gives the domain interpolant g∘F, and a domain interpolant G gives the disc interpolant G∘φ. The usual definition asks φ to preserve Carathéodory distance, and an extremal map with the equality case of Schwarz–Pick then gives F (our own).

**Paper or page:** [Pick interpolation and invariant functions](https://arxiv.org/abs/2309.04796). It says: “if and only if φ is a Carathéodory geodesic.”

**Sources:**

- [Pick interpolation and invariant functions, Corollary 2.7](https://arxiv.org/abs/2309.04796)

### Abelian models remove Calabi–Yau obstructions

**Remember:** The Kodaira–Spencer algebra is homotopy abelian if a zigzag of quasi-isomorphisms preserving differential and bracket links it to an algebra with zero bracket.

*True by definition.* MSC 32G05 (Deformations of complex structures), 32Q25. arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Kodaira–Spencer algebra is the differential graded Lie algebra of tangent-valued (0,q)-forms that governs deformations of complex structure. A quasi-isomorphism is a map that preserves differential and bracket and induces isomorphisms on cohomology. The algebra is homotopy abelian if a chain of quasi-isomorphisms, each pointing either way, connects it to an algebra with zero bracket.

**Problem.** For a smooth complex projective variety with a nowhere vanishing holomorphic volume form, the Kodaira–Spencer algebra is homotopy abelian. Every formal deformation therefore lifts across each small extension of parameter algebras, a surjection with kernel annihilated by the maximal ideal.

**How the definition helps.** With zero bracket, the deformation equation dx + ½\[x,x\] = 0 becomes the linear equation dx = 0, so every solution lifts across a small extension (our own). Iacono and Manetti prove the algebra is homotopy abelian, and deformation functors are invariant under quasi-isomorphisms, so the lifting transfers (our own).

**Wikipedia:** [Bogomolov–Tian–Todorov theorem](https://en.wikipedia.org/wiki/Bogomolov%E2%80%93Tian%E2%80%93Todorov_theorem). It says: “Consequently the deformations of X are unobstructed.”

**Sources:**

- [D. Iacono and M. Manetti, An algebraic proof of Bogomolov-Tian-Todorov theorem](https://doi.org/10.1007/978-3-8348-9680-3_5)

### Formality leaves only quadratic equations

**Remember:** The Kodaira–Spencer algebra is formal if maps preserving differential and bracket that induce cohomology isomorphisms connect it to its cohomology with zero differential.

*True by definition.* MSC 32G05 (Deformations of complex structures). arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Kodaira–Spencer algebra describes changes of complex structure using tangent-valued forms, their differential and their bracket. It is formal if maps preserving these operations and inducing cohomology isomorphisms connect it to its cohomology with zero differential.

**Problem.** For a compact complex manifold with formal Kodaira–Spencer algebra, the formal deformation base has only the quadratic equations \[x,x\] = 0. Here x ranges over first cohomology and its bracket lies in second cohomology.

**How the definition helps.** Passing to cohomology removes the differential from the deformation equation dx + ½\[x,x\] = 0 (our own). The comparison theorem identifies the formal deformation bases of the original algebra and its cohomology model (our own).

**nLab:** [Deligne groupoid](https://ncatlab.org/nlab/show/Deligne+groupoid). It says: “MC(𝔤) = {x ∈ 𝔤¹ \| dx + ½\[x,x\] = 0}”

**Sources:**

- [M. Manetti, Kodaira-Spencer formality of products of complex manifolds](https://iris.uniroma1.it/handle/11573/603584)

### Trivial normal products give compatible local smoothings

**Remember:** A compact complex surface with two smooth components meeting transversely along a smooth curve D is d-semistable if D's two normal bundles have trivial tensor product.

*Rules out counterexamples. Confidence: medium.* MSC 32G05 (Deformations of complex structures). arXiv math.AG, math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a compact complex surface have two smooth components meeting transversely along a smooth curve D. The surface is d-semistable if the tensor product of the normal bundles of D in the two components is trivial.

**Problem.** A d-semistable surface of this form admits local first-order smoothing parameters that agree along D and vanish nowhere on D.

**How the definition helps.** In the local smoothing xy = t of the crossing, the parameter t transforms like a section of the product of the two normal bundles (our own). A trivial product has a constant nonzero section, which gives compatible parameters nonzero along all of D (our own). For two planes meeting along a line in projective three-space, the product has degree two, so every section vanishes somewhere (our own).

**Paper or page:** [Unobstructedness of deformations for a d-semistable central corank one boundary point](https://arxiv.org/abs/2410.10583v2). It says: “We have τ¹ₓ = 𝒪ᴅ.”

**Sources:** none listed.

### Ample classes exclude period reflections

**Remember:** A polarized K3 surface equips a K3 surface with a chosen ample class in second integral cohomology from a line bundle whose powers embed it in projective space.

*Rules out counterexamples.* MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A polarized K3 surface carries a chosen ample class h in second integral cohomology, the first Chern class of a line bundle whose powers embed it in projective space.

**Problem.** Take an isometry between the second integral cohomology lattices of two polarized K3 surfaces. If it matches the lines of holomorphic two-forms and the chosen ample classes, it comes from a unique isomorphism of the surfaces.

**How the definition helps.** An ample class has positive intersection with every curve, so no reflection in the class of a smooth rational curve fixes it (our own). The ample cones are chambers cut out by these reflections, so matching the ample classes matches the ample cones (our own). The strong Torelli theorem then gives a unique isomorphism that induces the isometry (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “generated by reflections in the set of roots Δ”

**Sources:**

- [D. Burns and M. Rapoport, On the Torelli problem for kählerian K-3 surfaces](https://doi.org/10.24033/asens.1287)

### Birational quotients make periods invertible

**Remember:** The birational Teichmüller space identifies points with no disjoint open neighborhoods in the Teichmüller space of complex structures up to isotopic diffeomorphisms.

*Rules out counterexamples.* MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.CV, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a compact simply connected Kähler manifold whose holomorphic two-forms are spanned by one nondegenerate form. Its Teichmüller space is the space of such complex structures up to diffeomorphisms isotopic to the identity. The birational Teichmüller space identifies points of it that have no disjoint open neighborhoods.

**Problem.** On each connected component of the birational Teichmüller space, the period map is a diffeomorphism onto the period domain. The period map sends a complex structure to the line of its holomorphic two-forms in second cohomology.

**How the definition helps.** The period domain has disjoint neighborhoods for distinct lines, so the period map must identify inseparable points (our own). Verbitsky’s global Torelli theorem proves that making these identifications suffices and that the resulting map has a smooth inverse (our own).

**Paper or page:** [Teichmuller spaces, ergodic theory and global Torelli theorem](https://arxiv.org/abs/1404.3847v1). It says: “Then Per is a diffeomorphism on each connected component.”

**Sources:**

- [M. Verbitsky, Teichmuller spaces, ergodic theory and global Torelli theorem](https://arxiv.org/abs/1404.3847)

### A lattice Veech group excludes directions that are minimal but not ergodic

**Remember:** A Veech surface is a polygon-glued translation surface whose SL(2,ℝ) Veech group, preserving it up to cutting and regluing, gives the hyperbolic plane finite quotient area.

*Rules out counterexamples.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37E35, 37A25. arXiv math.DS, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A translation surface is a closed surface made from plane polygons by gluing their sides by translations. Its Veech group is the group of matrices in SL(2,ℝ) that, applied to the polygons, give back the same translation surface up to cutting and regluing. A Veech surface is a translation surface whose Veech group is a lattice: the quotient of the hyperbolic plane by the group has finite area.

**Problem.** On a Veech surface, the straight-line flow in each direction is either periodic, so that every infinite straight line closes up, or uniquely ergodic, so that every infinite straight line spreads evenly over the surface (the Veech dichotomy). On a general translation surface, a direction can have every line dense and still fail to be ergodic, so that some lines do not spread evenly.

**How the definition helps.** The lattice condition leaves only two behaviours for the path that a direction traces in the finite-area quotient of the hyperbolic plane: the path runs out into a cusp, one of the thin ends of the quotient, or it keeps coming back to a compact part (our own). In the first case a parabolic matrix of the Veech group, one with a single eigenline, fixes the direction and the surface splits into cylinders of closed lines; in the second case a later criterion of Masur gives unique ergodicity (our own). The quote says only ergodic; Veech proved unique ergodicity. The work goes into Masur's criterion, and into proving that a given surface, such as one made from a regular polygon, has a lattice Veech group.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Let (X, ω) be a Veech surface and θ a direction. Then either all trajectories defied over ℝ are periodic or the flow in the direction θ is ergodic.”

**Sources:**

- [W. A. Veech, Teichmüller curves in moduli space, Eisenstein series and an application to triangular billiards, Inventiones Mathematicae 97 (1989), no. 3, 553–583](https://doi.org/10.1007/BF01388890)

### A pairing defined on the surface itself makes the Weil–Petersson metric invariant under the mapping class group

**Remember:** On a genus g ≥ 2 Riemann surface X with hyperbolic metric ρ<sup>2\|dz\|^2</sup>, the Weil–Petersson metric dualizes ∫<sub>X</sub> q<sub>1</sub> q̄<sub>2</sub>/ρ<sup>2</sup> on holomorphic quadratic differentials.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 30F60, 53D30. arXiv math.DG, math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The cotangent space of Teichmüller space at a marked Riemann surface X of genus g ≥ 2 is the space of holomorphic quadratic differentials on X, the expressions q(z) dz<sup>2</sup> with q holomorphic. Write the hyperbolic metric of X as ρ(z)<sup>2</sup> \|dz\|<sup>2</sup>. The Weil–Petersson pairing of q<sub>1</sub> and q<sub>2</sub> is the integral over X of q<sub>1</sub> q̄<sub>2</sub> / ρ<sup>2</sup>, which is an area form and so needs no choice of coordinates; the dual pairing on tangent vectors is the Weil–Petersson metric.

**Problem.** The mapping class group, the diffeomorphisms of the surface up to isotopy, acts on Teichmüller space by isometries of the Weil–Petersson metric. So the metric and its Kähler form descend to the moduli space of Riemann surfaces, and Wolpert's expression Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub> for this form in the lengths ℓ<sub>i</sub> and twists τ<sub>i</sub> of a pants decomposition gives the same form for every pants decomposition.

**How the definition helps.** The pairing uses only the Riemann surface X and its hyperbolic metric, and a mapping class changes only the marking, so the invariance is immediate (our own). If the form were defined as Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub>, the fact that it does not depend on the pants decomposition would be a hard theorem (our own). The work went into the identification of the cotangent space with quadratic differentials, into the proof by Ahlfors that the metric is Kähler, and into Wolpert's proof of the formula, which holds up to a constant factor fixed by convention.

**Wikipedia:** [Weil–Petersson metric](https://en.wikipedia.org/wiki/Weil%E2%80%93Petersson_metric), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “Since the Riemann surface has a natural hyperbolic metric, at least if it has negative Euler characteristic, one can define a Hermitian inner product on the space of quadratic differentials by integrating over the Riemann surface. This induces a Hermitian inner product on the tangent space to each point of Teichmüller space, and hence a Riemannian metric.”

**Sources:**

- [Lars V. Ahlfors, Some remarks on Teichmüller's space of Riemann surfaces, Annals of Mathematics 74 (1961) 171–191](https://doi.org/10.2307/1970309)
- [Scott Wolpert, On the Weil–Petersson geometry of the moduli space of curves, American Journal of Mathematics 107 (1985) 969–997](https://doi.org/10.2307/2374363)
- [Scott Wolpert, On the symplectic geometry of deformations of a hyperbolic surface, Annals of Mathematics 117 (1983) 207–234](https://doi.org/10.2307/2007075)

### Boundary lengths as variables let Mirzakhani's volume recursion close

**Remember:** V<sub>g,n</sub>(L) is the Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub> volume in pants lengths and twists of M<sub>g,n</sub>(L), genus-g hyperbolic surfaces up to isometry with geodesic or cusp boundary lengths L<sub>i</sub> ≥ 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H10, 53D30. arXiv math.GT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For numbers L<sub>1</sub>, …, L<sub>n</sub> ≥ 0, let M<sub>g,n</sub>(L) be the moduli space of hyperbolic surfaces of genus g with n boundary components that are closed geodesics of lengths L<sub>1</sub>, …, L<sub>n</sub>, up to isometry; a length 0 means a cusp. Let V<sub>g,n</sub>(L) be the volume of this space for the Weil–Petersson symplectic form, which is Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub> in the lengths and twists of a decomposition of the surface into pairs of pants, the spheres with three holes.

**Problem.** For n ≥ 1 and 2g − 2 + n &gt; 0, the volume V<sub>g,n</sub>(L) is a polynomial in L<sub>1</sub><sup>2</sup>, …, L<sub>n</sub><sup>2</sup> of degree 3g − 3 + n. A recursion that removes one pair of pants determines all these polynomials from V<sub>0,3</sub> = 1 and V<sub>1,1</sub>(L) for the torus with one hole (Mirzakhani).

**How the definition helps.** When a pair of pants that contains a boundary component is cut off, the new boundary geodesics can have any length, so a recursion exists only for the whole family with the lengths as variables (our own). Even the volumes for surfaces with cusps, where every L<sub>i</sub> is 0, come from this larger family (our own). The work went into Mirzakhani's extension of McShane's identity, a sum over simple closed geodesics, to surfaces with boundary, and into the integration of that identity over moduli space with Wolpert's formula for the symplectic form.

**Wikipedia:** [Maryam Mirzakhani](https://en.wikipedia.org/wiki/Maryam_Mirzakhani), [Topological recursion](https://en.wikipedia.org/wiki/Topological_recursion), [McShane's identity](https://en.wikipedia.org/wiki/McShane%27s_identity). It says: “In her thesis, Mirzakhani found a volume formula for the moduli space of bordered Riemann surfaces of genus g with n geodesic boundary components.”

**Sources:**

- [Maryam Mirzakhani, Simple geodesics and Weil–Petersson volumes of moduli spaces of bordered Riemann surfaces, Inventiones Mathematicae 167 (2007) 179–222](https://doi.org/10.1007/s00222-006-0013-2)
- [Greg McShane, Simple geodesics and a series constant over Teichmüller space, Inventiones Mathematicae 132 (1998) 607–632](https://doi.org/10.1007/s002220050235)
- [Scott Wolpert, On the Weil–Petersson geometry of the moduli space of curves, American Journal of Mathematics 107 (1985) 969–997](https://doi.org/10.2307/2374363)

### Counting squares shows that every square-tiled surface is a Veech surface

**Remember:** A square-tiled surface glues finitely many unit squares right-to-left and top-to-bottom by translations, and is Veech when its regluing SL(2,ℝ) Veech group is a lattice.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H30, 37D40. arXiv math.GT, math.DS. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A square-tiled surface is a closed surface made from finitely many unit squares by gluing each right side to a left side and each top side to a bottom side by translations. The Veech group of such a surface is the group of matrices in SL(2,ℝ) that, applied to the squares, give back the same surface up to cutting and regluing. A Veech surface is one whose Veech group is a lattice in SL(2,ℝ), a discrete subgroup with a quotient of finite volume.

**Problem.** The Veech group of a square-tiled surface shares a subgroup of finite index with SL(2,ℤ). So it is a lattice in SL(2,ℝ), and every square-tiled surface is a Veech surface.

**How the definition helps.** A matrix in SL(2,ℤ) maps the grid ℤ<sup>2</sup> to itself, so it turns a surface made from N unit squares into a surface that can be cut again into N unit squares (our own). Only finitely many surfaces can be made from N squares, so SL(2,ℤ) permutes a finite set, and the matrices that give back the same surface form a subgroup of finite index (our own). With the other definition, a branched cover of the square torus over one point, one must instead count the subgroups of index N in a free group. The work goes into the theorem that every Veech group is discrete, which turns a Veech group that contains a lattice into a lattice, and into the converse of Gutkin and Judge: only surfaces tiled by parallelograms have Veech groups of this kind.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Examples of Veech surfaces are the square-tiled surfaces, whose Veech groups are commensurable to the modular group PSL<sub>2</sub>(ℤ).”

**Sources:**

- [W. A. Veech, Teichmüller curves in moduli space, Eisenstein series and an application to triangular billiards, Inventiones Mathematicae 97 (1989), no. 3, 553–583](https://doi.org/10.1007/BF01388890)
- [E. Gutkin, C. Judge, Affine mappings of translation surfaces: geometry and arithmetic, Duke Mathematical Journal 103 (2000), no. 2, 191–213](https://doi.org/10.1215/S0012-7094-00-10321-3)

### Identifying the Teichmüller metric with the Kobayashi metric makes every holomorphic automorphism an isometry

**Remember:** On genus g ≥ 2 Teichmüller space, the Teichmüller metric is the Kobayashi metric, the largest distance no holomorphic hyperbolic-disc map increases, equaling ½ log K.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 32F45, 30F60. arXiv math.CV, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Define the Teichmüller metric as the Kobayashi metric of Teichmüller space, the complex manifold of marked Riemann surfaces of genus g ≥ 2. The Kobayashi metric is the largest distance for which no holomorphic map from the unit disc, with its hyperbolic metric \|dz\|/(1 − \|z\|<sup>2</sup>), increases distance. The classical definition is ½ log K, where K is the least dilatation, the largest stretch of small circles into ellipses, of a quasiconformal map between two marked surfaces in the isotopy class given by the markings.

**Problem.** Every biholomorphic map of the Teichmüller space of genus g ≥ 2 onto itself is an isometry of the Teichmüller metric.

**How the definition helps.** A biholomorphic map and its inverse carry holomorphic discs to holomorphic discs, so they keep any distance that is defined from holomorphic discs alone (our own). No property of quasiconformal maps enters. The work moves into Royden's theorem that the Kobayashi metric of Teichmüller space equals ½ log K. Royden then used the isometry property to show that these maps all come from the mapping class group, the group of isotopy classes of diffeomorphisms of the surface.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric), [Halsey Royden](https://en.wikipedia.org/wiki/Halsey_Royden). It says: “Teichmüller space is Kobayashi hyperbolic and its Kobayashi metric coincides with the Teichmüller metric. This latter result is used in Royden's proof that the mapping class group is the full group of isometries for the Teichmüller metric.”

**Sources:**

- [H. L. Royden, Report on the Teichmüller metric, Proceedings of the National Academy of Sciences 65 (1970) 497–499](https://doi.org/10.1073/pnas.65.3.497)
- [H. L. Royden, Automorphisms and isometries of Teichmüller space, in Advances in the Theory of Riemann Surfaces, Annals of Mathematics Studies 66 (1971) 369–384](https://doi.org/10.1515/9781400822492-026)
- [Shoshichi Kobayashi, Invariant distances on complex manifolds and holomorphic mappings, Journal of the Mathematical Society of Japan 19 (1967) 460–480](https://doi.org/10.2969/jmsj/01940460)

### Integer period coordinates turn Masur–Veech volumes into counts of square-tiled surfaces

**Remember:** On a stratum H(α) of 1-forms, Masur–Veech measure is Lebesgue measure in loop-and-relative period coordinates, scaled to one ℤ + iℤ point per unit volume.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H30, 14N10. arXiv math.GT, math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A stratum H(α) is the set of compact Riemann surfaces of genus g with a holomorphic 1-form whose zeros have prescribed orders. Period coordinates, the integrals of the form along closed loops and along paths between its zeros, make a stratum look like an open subset of ℂ<sup>n</sup>. The Masur–Veech measure is Lebesgue measure in these coordinates, scaled so that the points with all coordinates in ℤ + iℤ have one point per unit of volume; these integer points are the square-tiled surfaces, the surfaces glued from unit squares.

**Problem.** Let V be the Masur–Veech measure of the set of surfaces of area at most one in a stratum of complex dimension n, with the zeros labelled. Then V is the limit, as N grows, of the number of square-tiled surfaces in the stratum with at most N squares, each counted with weight 1/\|Aut\| for its group Aut of translation automorphisms, divided by N<sup>n</sup>.

**How the definition helps.** The Lebesgue measure of a region is the limit of the number of points of a fine grid inside it, and scaling a surface by √N multiplies its area by N and the measure of a set of surfaces by N<sup>n</sup> (our own). So with this scaling of the measure the equality restates its definition, once one knows that the region of area at most one is finite and has a boundary of measure zero, which is not automatic in a space that is not compact (our own). The work moves into counting the surfaces made from N squares, which are the covers of a torus branched over one point; Eskin and Okounkov did this count and proved that the volume is a rational number times π<sup>2g</sup>.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “In the 90's Maxim Kontsevich and Anton Zorich evaluated these volumes numerically by counting the lattice points of H(α). They observed that Vol(α) should be of the form π<sup>2g</sup> times a rational number.”

**Sources:**

- [A. Eskin, A. Okounkov, Asymptotics of numbers of branched coverings of a torus and volumes of moduli spaces of holomorphic differentials, Inventiones Mathematicae 145 (2001), no. 1, 59–103](https://doi.org/10.1007/s002220100142)
- [A. Zorich, Square tiled surfaces and Teichmüller volumes of the moduli spaces of Abelian differentials, in Rigidity in Dynamics and Geometry, Springer (2002), 459–471](https://doi.org/10.1007/978-3-662-04743-9_25)

### Period coordinates give each stratum of translation surfaces an invariant volume

**Remember:** Period coordinates on a genus-g translation-surface stratum with m zeros are the 2g + m − 1 integrals of ω along a basis of H<sub>1</sub>(S, Σ; ℤ) loops and zero-joining paths.

*True by definition.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37D40, 30F30. arXiv math.DS, math.GT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A translation surface is a compact Riemann surface with a nonzero holomorphic 1-form ω, and a stratum is the set of translation surfaces of genus g whose forms have zeros of prescribed orders, m zeros in all. Period coordinates describe the surfaces near a given one by the integrals of ω along a basis of the relative homology group H<sub>1</sub>(S, Σ; ℤ), which is made of the closed loops and the paths that join the zeros. These are 2g + m − 1 complex numbers.

**Problem.** Lebesgue measure in period coordinates is a well-defined measure on each stratum, the Masur–Veech measure. The group SL(2,ℝ) acts on a stratum by applying a real 2 × 2 matrix of determinant one to the polygons from which a surface is glued, and this action preserves the measure.

**How the definition helps.** Two bases of the relative homology group differ by an integer matrix of determinant ±1, so Lebesgue measure on ℂ<sup>2g+m−1</sup> is the same in every period chart. A matrix in SL(2,ℝ) acts on every period, seen as a vector in ℝ<sup>2</sup>, by the same linear map of determinant one, so it preserves this measure (our own). The work goes into the theorem that the periods are local coordinates, and into the theorem of Masur and Veech that the surfaces of area at most one have finite measure.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “The existence of the above period coordinates allows to endow the stratum H(α) with an integral affine structure and thus a natural volume form ν.”

**Sources:**

- [H. Masur, Interval exchange transformations and measured foliations, Annals of Mathematics 115 (1982), no. 1, 169–200](https://doi.org/10.2307/1971341)
- [W. A. Veech, Gauss measures for transformations on the space of interval exchange maps, Annals of Mathematics 115 (1982), no. 2, 201–242](https://doi.org/10.2307/1971391)

### Period coordinates make it possible to state that orbit closures of translation surfaces are linear

**Remember:** An affine invariant submanifold of translation surfaces appears in every period chart of 1-form integrals as a finite union of pieces of real linear subspaces.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37D40. arXiv math.DS, math.GT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A translation surface is a compact Riemann surface with a nonzero holomorphic 1-form ω. Period coordinates describe the nearby surfaces whose forms have zeros of the same orders by the integrals of ω along closed loops and along paths between the zeros, and two period charts differ by an integer linear map. An affine invariant submanifold is a set of translation surfaces that every period chart shows as a finite union of pieces of linear subspaces given by real linear equations.

**Problem.** Take any translation surface and apply all real 2 × 2 matrices of positive determinant to the polygons from which it is glued. The closure of this orbit, among the surfaces with zeros of the same orders, is an affine invariant submanifold (Eskin, Mirzakhani and Mohammadi).

**How the definition helps.** The word linear has a meaning on a space of translation surfaces only because changes of period coordinates are linear, so a subset that is linear in one chart is linear in every chart (our own). The work is in the proof, which first classifies the invariant measures (Eskin and Mirzakhani) and then passes from measures to orbit closures (our own). The quote says only that the closures are algebraic; that they are algebraic varieties was proved later by Filip, from the linear description (our own).

**Wikipedia:** [Maryam Mirzakhani](https://en.wikipedia.org/wiki/Maryam_Mirzakhani), [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “The closures of complex geodesics are algebraic objects defined in terms of polynomials and therefore, they have certain rigidity properties, which is analogous to a celebrated result that Marina Ratner arrived at during the 1990s.”

**Sources:**

- [A. Eskin, M. Mirzakhani, A. Mohammadi, Isolation, equidistribution, and orbit closures for the SL(2,ℝ) action on moduli space, Annals of Mathematics 182 (2015), no. 2, 673–721](https://doi.org/10.4007/annals.2015.182.2.7)
- [A. Eskin, M. Mirzakhani, Invariant and stationary measures for the SL(2,ℝ) action on moduli space, Publications Mathématiques de l'IHÉS 127 (2018), 95–324](https://doi.org/10.1007/s10240-018-0099-2)

### Saddle connections that move with the surface make every Veech group discrete and never cocompact

**Remember:** On a polygon-glued translation surface, the Veech group is its regluing-preserving SL(2,ℝ) matrices, and the holonomy set collects the ℝ<sup>2</sup> vectors of cone-point saddle connections.

*True by definition. Confidence: medium.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 30F35, 20H10. arXiv math.GT, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A translation surface is a closed surface glued from plane polygons by translations, and its Veech group is the group of matrices in SL(2,ℝ) that, applied to the polygons, give back the same surface up to cutting and regluing. The holonomy set of the surface is the set of vectors in ℝ<sup>2</sup> from start to end of its saddle connections, the straight segments that join cone points.

**Problem.** The Veech group of a translation surface of genus at least two is a discrete subgroup of SL(2,ℝ). It is never cocompact: the quotient of SL(2,ℝ) by it is not compact.

**How the definition helps.** A matrix applied to the surface moves the holonomy set by the same matrix, so the Veech group maps the holonomy set to itself; with the other definition, as the derivatives of affine self-maps of the surface, one must first see that such a map sends saddle connections to saddle connections (our own). This set is a discrete subset of the plane and contains two independent vectors, so a matrix of the group close to the identity fixes both vectors and is the identity (our own). If the quotient were compact, the saddle connections of all surfaces in the orbit would have lengths bounded below; but turning one saddle connection upright and applying the matrices diag(e<sup>t</sup>, e<sup>−t</sup>) makes it as short as we like (our own). The work goes into showing that the holonomy set is discrete, that is, that a surface has only finitely many saddle connections of bounded length.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Veech groups have the following properties: They are discrete subgroups in PSL<sub>2</sub>(ℝ); They are never cocompact.”

**Sources:**

- [W. A. Veech, Teichmüller curves in moduli space, Eisenstein series and an application to triangular billiards, Inventiones Mathematicae 97 (1989), no. 3, 553–583](https://doi.org/10.1007/BF01388890)
- [P. Hubert, T. A. Schmidt, An introduction to Veech surfaces, in Handbook of Dynamical Systems, vol. 1B, Elsevier (2006), 501–526](https://doi.org/10.1016/S1874-575X(06)80031-7)

### The orbifold Euler characteristic lets the moduli space of curves have Euler characteristic ζ(1 − 2g)/(2 − 2g)

**Remember:** When Γ acts with finite stabilizers on a contractible space with a free index-d subgroup Γ′, its quotient's orbifold Euler characteristic is the Γ′-quotient's divided by d.

*Makes the theorem clean to state or prove.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 57K20, 57R18. arXiv math.GT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let a group Γ act on a contractible space with finite stabilizers, and let Γ′ be a subgroup of finite index d that acts freely. The orbifold Euler characteristic of the quotient by Γ is the ordinary Euler characteristic of the quotient by Γ′, divided by d. The moduli space M<sub>g</sub> of compact Riemann surfaces of genus g is such a quotient: it is Teichmüller space, a contractible space of surfaces with a marking, divided by the mapping class group, which changes the marking.

**Problem.** For g ≥ 2 the orbifold Euler characteristic of M<sub>g</sub> is B<sub>2g</sub>/(2g(2g − 2)), where B<sub>2g</sub> is a Bernoulli number; this equals ζ(1 − 2g)/(2 − 2g) for the Riemann zeta function ζ (Harer and Zagier). For genus two the value is −1/240.

**How the definition helps.** The value is not an integer, so no ordinary Euler characteristic can equal it; the theorem needs a count in which a surface with k automorphisms weighs 1/k. The definition does not depend on the subgroup Γ′, because the Euler characteristic of a finite cover is the degree times the Euler characteristic of the base (our own). The work is in the computation, which cuts the moduli space of surfaces with one marked point into cells indexed by graphs drawn on the surface and counts these graphs with a matrix integral (our own).

**Wikipedia:** [Don Zagier](https://en.wikipedia.org/wiki/Don_Zagier). It says: “Zagier collaborated with John Harer to calculate the orbifold Euler characteristics of moduli spaces of algebraic curves, relating them to special values of the Riemann zeta function.”

**Sources:**

- [J. Harer, D. Zagier, The Euler characteristic of the moduli space of curves, Inventiones Mathematicae 85 (1986), no. 3, 457–485](https://doi.org/10.1007/BF01390325)

### The Siegel–Veech transform makes the mean count of saddle connections a multiple of area

**Remember:** The Siegel–Veech transform of f on ℝ<sup>2</sup> evaluates at each translation surface to the sum of f over the ℝ<sup>2</sup> holonomy vectors of all its cone-to-cone saddle connections.

*True by definition. Confidence: medium.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37D40. arXiv math.DS, math.GT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A translation surface is a closed surface glued from plane polygons by translations. A saddle connection on it is a straight segment that joins two cone points and has no cone point inside, and its holonomy is the vector in ℝ<sup>2</sup> from its start to its end. The Siegel–Veech transform of a function f on ℝ<sup>2</sup> is the function on a space of translation surfaces whose value at a surface is the sum of f over the holonomy vectors of all its saddle connections.

**Problem.** Fix a connected component of a stratum, the set of translation surfaces with prescribed cone angles. There is a constant c, the Siegel–Veech constant, such that for every continuous function f with compact support on ℝ<sup>2</sup>, the average of the Siegel–Veech transform of f over the surfaces of area one in the component, for the natural Masur–Veech probability measure, is c times the integral of f over ℝ<sup>2</sup> (Veech).

**How the definition helps.** A matrix in SL(2,ℝ) moves the holonomy vectors of a surface by the same matrix and preserves the measure on surfaces, so the average of the transform is a way to integrate f over ℝ<sup>2</sup> that SL(2,ℝ) cannot change, and every such integral away from the origin is a multiple of area (our own). No count of saddle connections is needed to get the formula: applied to the indicator of a disc of radius L, it says that the mean number of saddle connections of length at most L is exactly cπL<sup>2</sup>. The work goes into showing that the average is finite; the stronger theorem of Eskin and Masur, that almost every surface of area one has about cπL<sup>2</sup> such saddle connections, needs a separate ergodic argument.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “The constants c<sub>cg</sub>, c<sub>sc</sub> are called Siegel–Veech constants. Using the ergodicity of the SL<sub>2</sub>(ℝ)-action on H(α), it was shown that these constants can explicitly be computed as ratios of certain Masur-Veech volumes.”

**Sources:**

- [W. A. Veech, Siegel measures, Annals of Mathematics 148 (1998), no. 3, 895–944](https://doi.org/10.2307/121033)
- [A. Eskin, H. Masur, Asymptotic formulas on flat surfaces, Ergodic Theory and Dynamical Systems 21 (2001), no. 2, 443–478](https://doi.org/10.1017/S0143385701001225)

### Uniqueness of the complete Kähler–Einstein metric makes it invariant under the mapping class group

**Remember:** On genus g ≥ 2 Teichmüller space, the Kähler–Einstein metric is the unique complete Kähler metric whose Ricci form equals −1 times its Kähler form.

*True by definition. Confidence: medium.* MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 32Q20. arXiv math.DG, math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Kähler–Einstein metric of negative curvature on a complex manifold is a Kähler metric whose Ricci form is a fixed negative multiple of its Kähler form; fix the multiple −1. On Teichmüller space, the complex manifold of marked Riemann surfaces of genus g ≥ 2, the Kähler–Einstein metric is defined as the unique complete metric of this kind.

**Problem.** Every biholomorphic map of Teichmüller space onto itself is an isometry of the complete Kähler–Einstein metric. In particular the mapping class group, which acts by changing the marking, acts by isometries, and the metric descends to the moduli space of Riemann surfaces.

**How the definition helps.** The pullback of the metric by a biholomorphic map is again a complete Kähler–Einstein metric with the same constant, so by uniqueness it is the same metric (our own). No formula for the metric is needed. The work moves into the existence and uniqueness theorem of Cheng and Yau, with its extension by Mok and Yau to every bounded domain of holomorphy (our own). It also moves into two facts about Teichmüller space: the Bers embedding makes it a bounded domain, and Bers and Ehrenpreis proved that it is a domain of holomorphy.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “Cheng and Yau showed that there is a unique complete Kähler–Einstein metric on Teichmüller space.”

**Sources:**

- [Shiu-Yuen Cheng and Shing-Tung Yau, On the existence of a complete Kähler metric on non-compact complex manifolds and the regularity of Fefferman's equation, Communications on Pure and Applied Mathematics 33 (1980) 507–544](https://doi.org/10.1002/cpa.3160330404)
- [Ngaiming Mok and Shing-Tung Yau, Completeness of the Kähler–Einstein metric on bounded domains and the characterization of domains of holomorphy by curvature conditions, Proceedings of Symposia in Pure Mathematics 39.1 (1983) 41–59](https://doi.org/10.1090/pspum/039.1/720056)
- [Lipman Bers and Leon Ehrenpreis, Holomorphic convexity of Teichmüller spaces, Bulletin of the American Mathematical Society 70 (1964) 761–764](https://doi.org/10.1090/s0002-9904-1964-11230-1)

### Interior monodromy excludes weight jumps

**Remember:** For commuting monodromy logarithms N₁,…,Nᵣ, the monodromy cone is their nonnegative real linear combinations, and its relative interior takes all coefficients strictly positive.

*Rules out counterexamples.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.AG, math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a polarized nilpotent orbit with commuting monodromy logarithms N₁,…,Nᵣ, the monodromy cone consists of their nonnegative real linear combinations. Its relative interior consists of operators admitting such an expression with every coefficient strictly positive.

**Problem.** Every operator in the relative interior gives the same monodromy weight filtration. This filtration places each Jordan chain in weights spaced two apart and centered at the original cohomology weight.

**How the definition helps.** Positive coefficients keep every degenerating direction (our own), and the Cattani–Kaplan theorem proves constancy on the relative interior. For two elliptic curves that each acquire a node, take the direct sum of their first cohomology groups, with N₁ and N₂ acting on separate summands (our own). Every interior N has a lowest weight space with a line from each curve, but N₁ alone gives one line (our own).

**Paper or page:** [Space of nilpotent orbits and extension of period maps (I): The weight 3 Calabi-Yau types](https://arxiv.org/abs/2306.11254v2). It says: “for any N in the relative interior of σ”

**Sources:** none listed.

### Nilpotent orbits forget disk coordinates

**Remember:** For unipotent monodromy T with N = log T and t = exp(2πiz), Schmid’s limiting flag is F = lim<sub>t→0</sub> exp(−zN)Φ(z), with orbit {exp(cN)F : c ∈ ℂ}.

*True by definition. Confidence: medium.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a polarized variation of Hodge structure with unipotent monodromy T on a punctured disc, put N = log T and t = exp(2πiz). Schmid’s limiting flag is F = lim exp(−zN)Φ(z) as t → 0, where Φ is the lifted period flag. The orbit of F is the set of flags exp(cN)F with c complex.

**Problem.** For a polarized integral variation of Hodge structure on a punctured disc with unipotent monodromy, the orbit of the limiting flag does not depend on the local coordinate.

**How the definition helps.** Replacing t by u(t)t, with u holomorphic and u(0) ≠ 0, shifts z by log u(t)/(2πi), so F becomes exp(−cN)F with c = log(u(0))/(2πi) (our own). That flag lies in the same orbit (our own). Schmid’s nilpotent orbit theorem guarantees the limit exists for polarized integral variations (our own).

**Paper or page:** [On the nilpotent orbit theorem of complex variations of Hodge structure](https://arxiv.org/abs/2203.04266v3). It says: “where a(w) := Ψ(0,w)”

**Sources:**

- [W. Schmid, Variation of Hodge Structure: The Singularities of the Period Mapping](https://doi.org/10.1007/BF01389674)

### On a period domain the horizontal directions are the part of type (−1,1) of the Lie algebra, so transversality is empty when no lower type occurs

**Remember:** A period domain D is all Q-polarized weight-n Hodge structures on V with fixed Hodge numbers, where Q-preserving group G acts transitively and 𝔤 ⊗ ℂ splits into type-(a,−a) shifts.

*True by definition. Confidence: medium.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations), 14D07, 32M15. arXiv math.AG, math.CV. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Hodge structure of weight n on a real vector space V is a splitting of V ⊗ ℂ into parts V<sup>p,q</sup> with p + q = n, such that complex conjugation swaps V<sup>p,q</sup> and V<sup>q,p</sup>. Its Hodge numbers are the dimensions of the parts. A nondegenerate bilinear form Q on V, symmetric for n even and alternating for n odd, polarizes it if Q(V<sup>p,q</sup>, V<sup>p′,q′</sup>) = 0 unless p′ = q, and i<sup>p−q</sup> Q(x, x̄) &gt; 0 for nonzero x in V<sup>p,q</sup>. Fix V, n, Q and the Hodge numbers. The period domain D is the set of all Hodge structures of weight n on V with these Hodge numbers that Q polarizes. A point of D is given by its Hodge filtration: F<sup>p</sup> is the sum of the parts V<sup>a,b</sup> with a ≥ p. So D lies in a complex manifold of chains of subspaces of V ⊗ ℂ. The group G of linear maps that preserve Q acts transitively on D, and the stabilizer of a point is compact. Let 𝔤 be the Lie algebra of G, the space of matrices X with Q(Xx, y) + Q(x, Xy) = 0. At a point of D, an element of 𝔤 ⊗ ℂ has type (a, −a) if it maps each V<sup>p,q</sup> to V<sup>p+a,q−a</sup>.

**Problem.** The tangent space of D at a point is the sum of the parts of 𝔤 ⊗ ℂ of types (a, −a) with a &lt; 0. A holomorphic map into D satisfies Griffiths transversality, which says that the derivative of F<sup>p</sup> lies in F<sup>p−1</sup>, exactly when its derivative has values in the part of type (−1, 1) of the tangent space. So transversality is no condition exactly when 𝔤 ⊗ ℂ has only the types (−1, 1), (0, 0) and (1, −1). This holds in weight 1, where D is the Siegel upper half-space, and in weight 2 with Hodge numbers 1, m, 1. It fails in weight 3 with Hodge numbers 1, 1, 1, 1: there D has dimension 4 and the part of type (−1, 1) has dimension 2.

**How the definition helps.** A tangent vector at a chain of subspaces is an element of 𝔤 ⊗ ℂ, up to the elements that map each F<sup>p</sup> to itself. These are the elements of types with a ≥ 0, so the tangent space is the sum of the types with a &lt; 0. An element of type (a, −a) moves F<sup>p</sup> into F<sup>p+a</sup>, and transversality allows only a move into F<sup>p−1</sup>, so a = −1 (our own wording). In weight 3 the group is the symplectic group of dimension 10, and the types with a = −1, −2, −3 have dimensions 2, 1, 1 (our own count). The work is to show that G acts transitively and that D is open in the set of chains that satisfy the first bilinear relation of Riemann. When only the three types occur, each connected component of D is a Hermitian symmetric domain, a theorem of Deligne (our own account). His axioms for a Shimura datum ask for exactly these three types.

**Wikipedia:** [Period domain](https://en.wikipedia.org/wiki/Period_domain). It says: “a period domain is a parameter space for a polarized Hodge structure. They can often be represented as the quotient of a Lie group by a compact subgroup.”

**Sources:**

- [P. Griffiths and W. Schmid, Locally homogeneous complex manifolds, Acta Math. 123 (1969)](https://doi.org/10.1007/BF02392390)
- [J. Carlson, S. Müller-Stach and C. Peters, Period Mappings and Period Domains, second edition, Cambridge University Press, 2017](https://doi.org/10.1017/9781316995846)
- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, Proc. Sympos. Pure Math. 33, part 2, Amer. Math. Soc., 1979](https://doi.org/10.1090/pspum/033.2/546620)

### Tangential polylogarithm periods give zeta values

**Remember:** With Li₁(z) = −log(1 − z), Liₖ(0) = 0, and dLiₖ = Liₖ₋₁ dz/z, the tangential value at 1 expands in 1 − z and log(1 − z) and keeps only the constant term.

*Makes the theorem clean to state or prove.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations), 14D07, 33B30. arXiv math.AG, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The polylogarithms satisfy Li₁(z) = −log(1 − z) and, for k ≥ 2, Liₖ(0) = 0 and dLiₖ = Liₖ₋₁ dz/z. The tangential value at 1 expands each function in the coordinate 1 − z and its logarithm and keeps only the term constant in both.

**Problem.** Continue the polylogarithms along the real interval from 0 to 1. Then for each k ≥ 2, the tangential value of Liₖ at 1 equals ζ(k) = ∑ j⁻ᵏ.

**How the definition helps.** For k ≥ 2, Liₖ(z) = ∑ zʲ/jᵏ converges at z = 1, so its tangential value is ζ(k) (our own). Only Li₁ diverges at 1, and the regularization drops its logarithm without changing the others (our own). Hain identifies these entries as periods of the limiting mixed Hodge structure.

**Paper or page:** [Chern-Simons invariants of hyperbolic three-manifolds, mixed Tate motives, and motivic path torsor of augmented character varieties](https://arxiv.org/abs/2502.11950). It says: “has ζ(2),⋯,ζ(n) as periods”

**Sources:**

- [Richard Hain, Classical polylogarithms (1994)](https://doi.org/10.1090/pspum/055.2/1265550)

### Unipotent canonical extensions preserve tensors

**Remember:** Deligne’s canonical extension across a puncture allows at most a simple pole with residue eigenvalue real parts in \[0,1), while monodromy T is unipotent when T − I is nilpotent.

*Rules out counterexamples. Confidence: medium.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations), 14D07. arXiv math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A logarithmic extension of a flat bundle across a puncture is a bundle over the full disc in which the connection has at most a simple pole. Deligne’s canonical extension is the unique logarithmic extension whose residue has eigenvalues with real parts in \[0,1). Monodromy T is unipotent if T − I is nilpotent.

**Problem.** If both bundles have unipotent monodromy, their canonical extensions tensor to the canonical extension of their tensor product.

**How the definition helps.** When the monodromy is unipotent, the residue of the canonical extension is nilpotent (our own). On the tensor product the residue is R₁ ⊗ 1 + 1 ⊗ R₂, a sum of commuting nilpotents, so it is nilpotent and its eigenvalues lie in \[0,1) (our own). Deligne’s uniqueness then identifies the tensor of the extensions as the canonical extension (our own). Without unipotence it fails: residues one half each give tensor residue one, while the canonical extension of the product has residue zero (our own).

**Paper or page:** [Variation of mixed Hodge structure and its applications](https://arxiv.org/abs/2304.00672). It says: “where ˡ(·) stands for the lower canonical extension as before.”

**Sources:**

- [Pierre Deligne, Équations différentielles à points singuliers réguliers (1970)](https://doi.org/10.1007/BFb0061194)

### Untwisting monodromy gives limiting flags

**Remember:** For a lifted period flag satisfying Φ(z + 1) = TΦ(z) with T − I nilpotent and t = exp(2πiz), the untwisted flag is Ψ(t) = exp(−z log T)Φ(z).

*Makes the theorem clean to state or prove.* MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A period flag Φ(z), lifted to z with t = exp(2πiz), changes to TΦ(z) when z goes to z + 1, where T is the monodromy. When T − I is nilpotent, the untwisted flag is Ψ(t) = exp(−z log T)Φ(z).

**Problem.** For a polarized integral variation of Hodge structure on a punctured disc with T − I nilpotent, the untwisted flag Ψ extends holomorphically across the puncture. Its limit lies in the flag space cut out by the polarization’s orthogonality equations.

**How the definition helps.** The exponential cancels the monodromy after one turn, so Ψ is a single-valued holomorphic map on the punctured disc (our own). Schmid’s nilpotent orbit theorem proves that it extends across zero, using the integral lattice and the polarization (our own). The limit satisfies the closed orthogonality equations but may fail positivity (our own).

**Paper or page:** [On the nilpotent orbit theorem of complex variations of Hodge structure](https://arxiv.org/abs/2203.04266v3). It says: “Ψ extends holomorphically to Δᵖ⁺ᑫ”

**Sources:**

- [W. Schmid, Variation of Hodge Structure: The Singularities of the Period Mapping](https://doi.org/10.1007/BF01389674)

### Defining the KZ associator as a transport makes the pentagon a loop

**Remember:** For dG/dz = (a/z + b/(z−1))G with noncommuting a, b, the KZ associator is Φ<sub>KZ</sub> = G₁⁻¹G₀ comparing solutions behaving as zᵃ near 0 and (1−z)ᵇ near 1.

*True by definition. Confidence: medium.* MSC 32G34 (Moduli and deformations for ordinary differential equations (e.g., Knizhnik-Zamolodchikov equation)), 18M15, 17B37. arXiv math.QA, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The KZ associator Φ<sub>KZ</sub> comes from the universal equation dG/dz = (a/z + b/(z − 1))G with noncommuting a and b. Let G₀ be the solution that behaves like zᵃ near 0 and G₁ the solution that behaves like (1 − z)ᵇ near 1. Then Φ<sub>KZ</sub> = G₁⁻¹G₀, a renormalized parallel transport from 0 to 1.

**Problem.** Φ<sub>KZ</sub> satisfies Drinfeld's pentagon equation in the completed enveloping algebra of the Drinfeld–Kohno Lie algebra t₄.

**How the definition helps.** Each of the five factors is the transport of the flat universal KZ connection along one edge of a pentagon (our own summary). The pentagon is a cell of the real part of the compactified moduli space of five points on the projective line. It bounds a disc on which the connection is flat, so the product of the five transports is the identity. The work moves into flatness on five-point configurations and into the asymptotics that identify each edge transport with a copy of Φ<sub>KZ</sub>.

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “An explicit associator over ℂ was constructed by Drinfeld from the monodromy of a universal version of the Knizhnik-Zamolodchikov equation.”

**Sources:** none listed.

### Condition R transfers boundary smoothness

**Remember:** A domain satisfies Condition R if its Bergman projection, the L² orthogonal projection onto holomorphic L² functions, preserves smoothness up to the boundary.

*Makes the theorem clean to state or prove.* MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32A36. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Bergman projection is the orthogonal projection of L² onto the square-integrable holomorphic functions. A domain satisfies Condition R if this projection maps functions smooth up to the boundary to functions smooth up to the boundary.

**Problem.** Suppose two smooth bounded domains admit continuous functions subharmonic on complex lines with relatively compact sublevel sets. If either satisfies Condition R, every holomorphic isomorphism between them extends smoothly with smooth inverse to their closures.

**How the definition helps.** The Bell–Ligocka theorem shows that Condition R on one domain makes a holomorphic isomorphism extend smoothly to the closures in both directions (our own). Its proof transforms the Bergman projection by Jacobian-weighted composition and uses inputs that vanish to high order at the boundary (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Bell and Ligocka, A simplification and extension of Fefferman's theorem on biholomorphic mappings (1980)](https://link.springer.com/article/10.1007/BF01418930)
- [Bell, Biholomorphic mappings and the ∂̄-problem (1981)](https://annals.math.princeton.edu/1981/114-1/p04)

### Unchanged functions force connected fibers

**Remember:** The Stein factorization of a proper holomorphic map X → Y factors it as X → Y′ → Y with Y′ finite over Y, matching holomorphic functions on opens of Y′ and their preimages in X.

*True by definition.* MSC 32H35 (Proper holomorphic mappings, finiteness theorems), 32C35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Stein factorization of a proper holomorphic map X → Y writes it as X → Y′ → Y, with Y′ finite over Y. Its defining property is that the holomorphic functions on an open set of Y′ are exactly those on its inverse image in X (our own).

**Problem.** The first map in Stein factorization has connected fibers.

**How the definition helps.** If a fiber of X → Y′ had two parts, properness would put the inverse image of a small neighborhood inside two disjoint open sets around them (our own). The function equal to 0 on one and 1 on the other is holomorphic, so it comes from Y′, which is impossible at a single point (our own).

**Wikipedia:** [Stein factorization](https://en.wikipedia.org/wiki/Stein_factorization). It says: “Roughly speaking, Stein factorization contracts the connected components of the fibers of a mapping to points.”

**Sources:**

- [Karl Stein, Analytische Zerlegungen komplexer Räume (1956)](https://doi.org/10.1007/BF01343331)

### Dual growth weights need rounding

**Remember:** The weight-a extension of a line bundle keeps holomorphic sections s near the puncture obeying \|s\| ≤ C\_ε \|z\|<sup>−(a+ε)</sup> for every ε &gt; 0.

*Rules out counterexamples.* MSC 32L05 (Holomorphic bundles and generalizations), 14H60. arXiv math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The extension of a line bundle at weight a keeps the holomorphic sections s near the puncture with \|s\| at most C times \|z\| to the power −(a + ε). This must hold for every ε &gt; 0, with C allowed to depend on ε.

**Problem.** Consider a holomorphic line bundle on the punctured disk with an acceptable metric, meaning its curvature is bounded near zero in the hyperbolic metric. Dualizing the extension at weight a gives the extension of the dual at weight 1 − a − ε for all sufficiently small positive ε.

**How the definition helps.** An acceptable metric gives a frame of norm \|z\|ᵇ up to subpower factors, so weight a allows pole order at most ⌊a + b⌋ (our own). The dual frame has norm \|z\|⁻ᵇ, and ⌊1 − a − ε − b⌋ = −⌊a + b⌋ for small ε &gt; 0, matching the dual orders (our own). For the constant metric and a = ½, the naive dual weight −½ forces a zero, while ½ − ε allows constants (our own).

**Paper or page:** [Notes on acceptable bundles](https://arxiv.org/abs/2511.00760v1). It says: “\\left({}\_\\alpha L\\right)<sup>\\vee</sup> ={}<sub>-\\alpha +1-\\varepsilon </sub>\\left(L<sup>\\vee</sup> \\right)”

**Sources:** none listed.

### Numerically flat bundles tensor together

**Remember:** A holomorphic bundle on a compact Kähler manifold is numerically flat if a chain of holomorphic subbundles has quotients carrying flat Hermitian-metric-preserving connections.

*True by definition.* MSC 32L05 (Holomorphic bundles and generalizations), 32Q15. arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A holomorphic bundle on a compact Kähler manifold is numerically flat if it has a chain of holomorphic subbundles whose successive quotients are flat unitary. Flat unitary means carrying a flat connection that preserves a Hermitian metric.

**Problem.** The tensor product of two numerically flat bundles on a compact Kähler manifold is numerically flat.

**How the definition helps.** The definition asks for a filtration with flat unitary quotients, so it suffices to filter the tensor product. Filter it by the sum of the two filtration indices (our own). Each quotient is a direct sum of tensor products of flat unitary bundles, hence flat unitary (our own). The usual definition asks that the bundle and its dual be nef, and Demailly, Peternell and Schneider prove that the two definitions agree (our own).

**Paper or page:** [Numerical flatness and principal bundles on Fujiki manifolds](https://arxiv.org/abs/2111.15243v1). It says: “the connection on Eᵢ/Eᵢ₋₁ induced by ∇ is unitary for all 1 ≤ i ≤ ℓ.”

**Sources:** none listed.

### Uniform curvature opens spectral gaps

**Remember:** Over a Kähler manifold, a Hermitian holomorphic bundle E with curvature Θ has uniform Nakano lower bound ε &gt; 0 if iΘ(v,v) ≥ ε‖v‖² for all v in tangent space ⊗ E everywhere.

*Rules out counterexamples. Confidence: medium.* MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let E be a Hermitian holomorphic bundle over a Kähler manifold, with curvature form Θ. E has a uniform Nakano lower bound ε &gt; 0 if iΘ(v,v) ≥ ε‖v‖² for every tensor v in (tangent space) ⊗ E. The same ε must serve at every point of the manifold.

**Problem.** On a complete Kähler n-fold, a uniform Nakano lower bound ε puts the spectrum of the bundle-valued ∂̄ Laplacian on square-integrable (n,q)-forms in \[qε,∞) for q &gt; 0.

**How the definition helps.** A floor ε valid at every point gives one global lower bound qε for the energy of every (n,q)-form, which is the spectral bound. In our own argument, the Bochner–Kodaira–Nakano identity counts the curvature once per conjugate index, and completeness passes from compactly supported forms to the operator. Without a positive floor the bound fails: on flat ℂⁿ with the trivial bundle, dilated unit forms have energy tending to zero.

**Paper or page:** [A bridge connecting convex analysis and complex analysis and L²-estimate of d and ∂̄](https://arxiv.org/abs/2405.08559v2). It says: “a holomorphic vector bundle over X with a Nakano positive Hermitian metric”

**Sources:** none listed.

### Bounded primitives confine harmonic forms

**Remember:** A Kähler form ω has a bounded primitive if ω = dβ for some one-form β of bounded pointwise length.

*True by definition.* MSC 32Q15 (Kähler manifolds). arXiv math.DG, math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Kähler form ω has a bounded primitive if ω = dβ for a one-form β of bounded pointwise length.

**Problem.** Suppose a complete Kähler manifold of complex dimension n has a Kähler form with a bounded primitive. Every square-integrable harmonic form vanishes outside degree n.

**How the definition helps.** For a closed square-integrable form α, β∧α is square-integrable, so ω∧α = d(β∧α) is exact with a square-integrable primitive (our own). For harmonic α, the form ω∧α is also harmonic by the Kähler identities (our own). On a complete manifold a square-integrable harmonic form that is exact in this sense is zero, so ω∧α = 0. Wedging with ω is injective below degree n, and Hodge star duality handles degrees above n.

**nLab:** [hard Lefschetz theorem](https://ncatlab.org/nlab/show/hard+Lefschetz+theorem). It says: “the operation of forming the wedge product with the symplectic form”

**Sources:**

- [M. Gromov, Kähler hyperbolicity and L²-Hodge theory (1991)](https://doi.org/10.4310/jdg/1214446039)

### Bounded primitives survive branched pullback

**Remember:** A compact Kähler manifold is weakly Kähler hyperbolic if a nef real (1,1) class with positive top self-intersection lifts smoothly to the universal cover as dβ for a bounded 1-form β.

*Makes the theorem clean to state or prove.* MSC 32Q15 (Kähler manifolds). arXiv math.CV, math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A compact Kähler manifold is weakly Kähler hyperbolic if it has a nef real (1,1) class, a limit of Kähler classes, with positive top self-intersection. In addition, some smooth representative of the class must lift to the universal cover as dβ for a bounded one-form β.

**Problem.** Let X map holomorphically onto a weakly Kähler hyperbolic manifold Y, with finite fibers over a dense open set. If X is compact Kähler, it too is weakly Kähler hyperbolic.

**How the definition helps.** The definition asks only for a nef class, not a Kähler form, so the pullback may degenerate where the map branches. In our own proof, the map lifts to universal covers and compactness bounds its derivative, so the bounded one-form pulls back to a bounded one-form. Pullback preserves nefness, and the top self-intersection multiplies by the positive degree.

**Paper or page:** [Weak Kähler hyperbolicity is birational](https://arxiv.org/abs/2406.01734v2). It says: “If Y is weakly Khler hyperbolic, then X is weakly Khler hyperbolic.”

**Sources:**

- [Francesco Bei, Benoît Claudon, Simone Diverio and Stefano Trapani, Weak Kähler hyperbolicity is birational](https://arxiv.org/abs/2406.01734v2)

### Uniform relative K-polystability is exactly the condition for toric extremal metrics

**Remember:** Uniform relative K-polystability requires one δ &gt; 0 so Donaldson's functional L(f) = ∫∂P f dσ − ∫P Af dx satisfies L(f) ≥ δ∫∂P f dσ on rational convex piecewise-linear f.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32Q26 (Notions of stability for complex manifolds), 53C55, 14M25. arXiv math.DG, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let P be the moment polytope of a polarized toric manifold and σ the lattice measure on its boundary. Donaldson's functional is L(f) = ∫∂P f dσ − ∫P A f dx, where the affine function A makes L vanish on affine functions. Uniform relative K-polystability asks for one δ &gt; 0 with L(f) ≥ δ∫∂P f dσ for all rational convex piecewise-linear f, with a normalization stated below.

**Problem.** A polarized toric manifold admits an extremal Kähler metric in its polarization class invariant under its compact torus exactly when it is uniformly relatively K-polystable.

**How the definition helps.** The normalization makes each f nonnegative and zero at a fixed interior point, which removes the affine functions (our own). The inequality is then a uniform coercivity: L controls the boundary size of every test f (our own). The quoted toric theorem identifies this condition with T-coercivity of the relative K-energy and with an invariant extremal metric.

**Paper or page:** [A uniform version of the Yau-Tian-Donaldson correspondence for extremal Kähler metrics on polarized toric manifolds](https://arxiv.org/abs/2110.10386), [A uniform version of the Yau-Tian-Donaldson correspondence for extremal Kähler metrics on polarized toric manifolds](https://arxiv.org/abs/2110.10386). It says: “Then the followings are equivalent. (1) (X, L) admits an S-invariant extremal Kähler metric. (2) (X, L) is uniformly relatively K-polystable. (3) The relative K-energy of (X, L) is T-coercive.”

**Sources:**

- [Y. Nitta and S. Saito, A uniform version of the Yau-Tian-Donaldson correspondence for extremal Kähler metrics on polarized toric manifolds, arXiv:2110.10386 (2021)](https://arxiv.org/abs/2110.10386)

### Weighted projective embeddings give orbifolds a stability condition for constant curvature

**Remember:** A polarized cyclic orbifold is K-semistable if every test configuration over ℂ has nonnegative orbifold Donaldson–Futaki invariant.

*Makes the theorem clean to state or prove.* MSC 32Q26 (Notions of stability for complex manifolds), 53C55, 14L24. arXiv math.AG, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A test configuration for a polarized cyclic orbifold is a flat family over ℂ with a ℂ\*-action and a relatively ample orbifold line bundle. Away from zero the family must equal the product family, with a power of the polarization. The orbifold is K-semistable if every test configuration has nonnegative orbifold Donaldson–Futaki invariant, a number computed from the ℂ\*-action on the central fiber (our own).

**Problem.** A cyclic orbifold polarized by an orbi-ample line bundle is K-semistable if its polarization class contains an orbifold Kähler metric of constant scalar curvature.

**How the definition helps.** The orbifold version of Donaldson's theorem gives a nonnegative invariant for every test configuration when the class contains a constant scalar curvature metric. Embedding into weighted projective spaces records the stabilizer actions in the invariant, so the smooth argument carries over (our own).

**Paper or page:** [Weighted projective embeddings, stability of orbifolds and constant scalar curvature Kähler metrics](https://arxiv.org/abs/0907.5214v2). It says: “We then prove an orbifold version of Donaldson's theorem: the existence of an orbifold Kahler metric of constant scalar curvature implies K-semistability.”

**Sources:**

- [J. Ross, R. P. Thomas, Weighted projective embeddings, stability of orbifolds and constant scalar curvature Kähler metrics, arXiv:0907.5214 (2009), J.Diff.Geom.88:109-159,2011](https://arxiv.org/abs/0907.5214v2)

### Brody curves make hyperbolicity open

**Remember:** A normalized Brody curve is a holomorphic map from ℂ with derivative norm at most 1 everywhere and equal to 1 at 0.

*Makes the theorem clean to state or prove.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A normalized Brody curve is a holomorphic map from ℂ whose derivative has norm at most one everywhere and exactly one at zero, in a fixed smooth Hermitian metric.

**Problem.** In a holomorphic family given by a proper submersion, the parameters with Kobayashi hyperbolic fibers form an open set. Here preimages of compact sets are compact, the differential is surjective, and hyperbolicity means the intrinsic disc distance separates points.

**How the definition helps.** Brody's theorem says a compact fiber fails to be hyperbolic exactly when it carries a normalized Brody curve. If nonhyperbolic fibers approached a hyperbolic fiber, properness would keep their normalized Brody curves in one compact set (our own). The uniform derivative bound then gives a subsequence that converges on compact sets (our own). The limit lies in the hyperbolic fiber and has derivative norm one at zero, a contradiction.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “hyperbolicity is an open condition (in the Euclidean topology) for families of compact complex spaces.”

**Sources:**

- [Jean-Pierre Demailly, Algebraic criteria for Kobayashi hyperbolic projective varieties and jet differentials, Proposition 1.6 (1997)](https://www-fourier.univ-grenoble-alpes.fr/~demailly/source_files/hyperbolic.pdf)
- [Robert Brody, Compact manifolds in hyperbolicity (1978)](https://doi.org/10.1090/S0002-9947-1978-0470252-3)

### Gromov models extend biholomorphisms

**Remember:** A Gromov model domain is a bounded domain with complete, Gromov hyperbolic Kobayashi distance and Gromov compactification homeomorphic to its Euclidean closure via the identity.

*Makes the theorem clean to state or prove.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded domain is a Gromov model domain if its Kobayashi distance, built from holomorphic discs, is complete and Gromov hyperbolic. Gromov hyperbolic means that geodesic triangles are uniformly thin. Also, the identity must extend to a homeomorphism from the Gromov compactification, made by adding endpoints of geodesic rays, to the Euclidean closure.

**Problem.** Every holomorphic bijection with holomorphic inverse between bounded Gromov model domains extends to a homeomorphism of their Euclidean closures.

**How the definition helps.** A biholomorphism preserves the Kobayashi distance, so it carries geodesic rays to geodesic rays and extends to a homeomorphism of Gromov compactifications (our own). The defining identification turns this into a homeomorphism of the Euclidean closures.

**Paper or page:** [Local and global visibility and Gromov hyperbolicity of domains with respect to the Kobayashi distance](https://arxiv.org/abs/2201.03070). It says: “Ω₂ is a Gromov model domain if and only if F extends as a homeomorphism”

**Sources:**

- [Local and global visibility and Gromov hyperbolicity of domains with respect to the Kobayashi distance, Theorem 1.4](https://arxiv.org/abs/2201.03070)

### Infinitesimal hyperbolicity bounds curve area

**Remember:** A compact Hermitian manifold is infinitesimally hyperbolic when one c &gt; 0 gives ‖f′(0)‖ ≤ 1/c for every holomorphic map f from the unit disc.

*Makes the theorem clean to state or prove.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a Hermitian metric on a compact complex manifold. The manifold is infinitesimally hyperbolic if one constant c &gt; 0 gives ‖f′(0)‖ ≤ 1/c for every holomorphic map f from the unit disc. Equivalently, the Kobayashi infinitesimal length of every tangent vector v is at least c‖v‖.

**Problem.** On a compact infinitesimally hyperbolic manifold, every nonconstant holomorphic map from a compact connected surface of genus g has area at most A(2g−2). Here the surface is a Riemann surface, area counts multiplicity, and A depends only on the target metric.

**How the definition helps.** Composing with the universal covering disc, the bound makes the pulled-back target metric at most a fixed multiple of the hyperbolic metric of the surface (our own). Gauss–Bonnet gives hyperbolic area proportional to 2g−2, which bounds the area. Genus zero and one are excluded because the target has no nonconstant holomorphic map from ℂ.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “The Kobayashi infinitesimal pseudometric is a Finsler pseudometric”

**Sources:**

- [Jean-Pierre Demailly, Algebraic criteria for Kobayashi hyperbolic projective varieties and jet differentials, Theorem 2.1 (1997)](https://www-fourier.univ-grenoble-alpes.fr/~demailly/source_files/hyperbolic.pdf)

### Kobayashi volume bounds degree

**Remember:** The Kobayashi volume integrates at each point the smallest Euclidean volume density pushed forward from 0 by holomorphic unit-ball maps with invertible derivative.

*Makes the theorem clean to state or prove.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A test map at a point is a holomorphic map from the unit ball that sends 0 to the point with invertible derivative. The Kobayashi–Eisenman density at the point is the smallest Euclidean volume density that test maps carry there. The Kobayashi volume is the integral of this density.

**Problem.** Consider a surjective holomorphic map between connected compact Kobayashi hyperbolic manifolds of equal dimension. Its degree times the target Kobayashi volume is at most the source Kobayashi volume.

**How the definition helps.** Composing a test map with the given map shows that the pulled-back target density is at most the source density. At critical points the pulled-back density vanishes. In our own explanation, integration counts each regular target point with its degree, the number of sheets above it.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “The Kobayashi–Eisenman pseudo-volume form is an intrinsic measure on a complex n-fold”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, Theorem 2.3.41 and its proof (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)

### Picard hyperbolicity makes curve maps algebraic

**Remember:** A smooth complex algebraic variety is Picard hyperbolic if every holomorphic punctured-disc map extends holomorphically over the puncture into a smooth projective compactification.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Embed a smooth complex algebraic variety in a smooth projective compactification. The variety is Picard hyperbolic if every holomorphic map from the punctured disc into it extends holomorphically over the puncture into the compactification.

**Problem.** Every holomorphic map from a smooth algebraic curve of finite type into a Picard hyperbolic variety is algebraic.

**How the definition helps.** Picard hyperbolicity fills each missing point of the source curve, giving a holomorphic map from the compactified curve into the projective compactification. In our own argument, the comparison theorem between analytic and algebraic maps makes this map algebraic, and restriction gives the original map. Without puncture extension, the exponential map from ℂ to the punctured plane is a nonalgebraic counterexample.

**Paper or page:** [Nevanlinna Pair and Algebraic Hyperbolicity](https://arxiv.org/abs/2102.04624). It says: “Assume that Y⁰ is Picard hyperbolic.”

**Sources:**

- [Nevanlinna Pair and Algebraic Hyperbolicity, Proposition 2.2](https://arxiv.org/abs/2102.04624)

### Visibility separates distinct boundary limits

**Remember:** A bounded domain with complete Kobayashi distance is visible if any two distinct boundary points have neighborhoods whose connecting shortest paths all meet one compact set.

*Rules out counterexamples.* MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Take a bounded domain with complete Kobayashi distance, the intrinsic distance built from holomorphic discs. The domain is visible if any two distinct boundary points have neighbourhoods and a compact set K with the following property. Every shortest path between points of the two neighbourhoods meets K.

**Problem.** In a visible domain, the Kobayashi distance between sequences approaching distinct Euclidean boundary points tends to infinity.

**How the definition helps.** Each shortest path from z to w passes through the fixed compact set K, so its length is at least the distance from z to K plus the distance from K to w. In our own proof, completeness makes both distances tend to infinity as the points approach the boundary. Without visibility this fails: in the bidisc, (r,0) and (r,½) stay a fixed distance apart as r approaches one.

**Paper or page:** [Notions of Visibility with respect to the Kobayashi distance: Comparison and Applications](https://arxiv.org/abs/2111.00549). It says: “then $\\mathsf{k}M(z\\nu ,w\_\\nu ) \\to \\infty $ as $\\nu \\to \\infty $.”

**Sources:**

- [Notions of Visibility with respect to the Kobayashi distance: Comparison and Applications, Lemma 3.3](https://arxiv.org/abs/2111.00549)

### Algebraic interpolation connects points rationally

**Remember:** Y is algebraically Oka-1: continuous maps on smooth affine curves, holomorphic near holomorphically convex compact K and finite A, deform to regular maps close on K matching jets at A.

*Rules out counterexamples.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A manifold Y is algebraically Oka-1 if the following holds for every smooth affine curve C. Take a continuous map C → Y that is holomorphic near a holomorphically convex compact set K and a finite set A. It must be homotopic to regular maps that approximate it on K and match its jets of any given finite order at A.

**Problem.** Every connected projective manifold that is algebraically Oka-1 is rationally connected. In particular, any two distinct points lie on the image of a morphism from the projective line.

**How the definition helps.** Algebraic interpolation gives a regular map from the affine line through two prescribed points, starting from a continuous map constant near the two arguments (our own). A regular map to a projective manifold extends across infinity, giving a rational curve through both points (our own). Holomorphic interpolation alone allows maps ℂ → ℙ¹ such as the exponential, with an essential singularity at infinity (our own).

**Paper or page:** [Oka-1 manifolds: New examples and properties](https://arxiv.org/abs/2402.09798v4). It says: “Every projective aOka-1 manifold is rationally connected.”

**Sources:**

- [Franc Forstnerič and Finnur Lárusson, Oka-1 manifolds: New examples and properties (published online 2024)](https://doi.org/10.1007/s00209-024-03649-8)

### Oka curves force Liouville rigidity

**Remember:** Y is Oka-1 if continuous maps on open Riemann surfaces, holomorphic near compact K without holes and closed discrete A, deform to holomorphic maps close on K matching jets at A.

*Rules out counterexamples.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold Y is Oka-1 if the following holds for every open Riemann surface. Take a continuous map from the surface to Y that is holomorphic near a compact set K without holes and a closed discrete set A. It must deform to holomorphic maps that approximate it on K and match prescribed finite-order jets at A.

**Problem.** Every plurisubharmonic function bounded above on a connected Oka-1 manifold is constant.

**How the definition helps.** Interpolation at two points of ℂ gives an entire curve ℂ → Y through any two points of a connected Y (our own). A bounded-above plurisubharmonic function pulls back along it to a bounded-above subharmonic function on ℂ, or to −∞, and both are constant (our own). So the function takes equal values at the two points (our own). On the unit ball the bounded function ‖z‖² is not constant, so the ball is not Oka-1 (our own).

**Paper or page:** [Oka-1 manifolds](https://arxiv.org/abs/2303.15855v5). It says: “Every Oka-1 manifold is strongly Liouville.”

**Sources:**

- [Antonio Alarcón and Franc Forstnerič, Oka-1 manifolds (2025)](https://doi.org/10.1007/s00209-025-03833-4)

### Oka families preserve homotopy groups

**Remember:** The parametric Oka property means any continuous family X → Y from Stein X over a finite polyhedron P, holomorphic on subpolyhedron Q, deforms to holomorphic maps fixing Q.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let X be a Stein manifold and Y a complex manifold. The parametric Oka property concerns a continuous family of maps X → Y over a finite polyhedron P that is holomorphic over a subpolyhedron Q. It says that the family deforms, with the maps over Q fixed, into a family of holomorphic maps.

**Problem.** Let X be Stein and Y Oka, and give the maps X → Y the topology of uniform convergence on compact sets. Then inclusion of holomorphic into continuous maps is a bijection on path components and an isomorphism on all homotopy groups at each holomorphic base map.

**How the definition helps.** Sphere families represent homotopy classes and disc families compare them, so deforming these to holomorphic families gives surjectivity and injectivity (our own). Points and intervals give the bijection on path components. The Oka equivalence theorem supplies the parametric property for every Oka target.

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “the inclusion of the space of holomorphic maps X → Y in the space of continuous maps”

**Sources:** none listed.

### Oka maps compose and pull back

**Remember:** An Oka map is a holomorphic map with the right lifting property against every acyclic cofibration in Lárusson’s intermediate model structure.

*True by definition.* MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In Lárusson’s intermediate model structure, an Oka map is a holomorphic map with the right lifting property against every acyclic cofibration. The acyclic cofibrations are a fixed class of maps that we do not describe here. The property means that every commutative square with such a cofibration on the left and the map on the right has a diagonal lift.

**Problem.** Composites of Oka maps are Oka. A pullback of an Oka map is Oka whenever the fiber product exists as a complex manifold.

**How the definition helps.** A lift for a composite comes from solving the two lifting problems in succession (our own). A lift for a pullback comes from a lift for the original map and the defining property of the fiber product (our own). Lárusson identifies these abstract lifting tests with the analytic condition on deforming continuous lifts into holomorphic lifts (our own).

**nLab:** [Oka principle](https://ncatlab.org/nlab/show/Oka+principle). It says: “a holomorphic map is a fibration if and only if it is an Oka map.”

**Sources:**

- [Finnur Lárusson, Model structures and the Oka principle (2004)](https://doi.org/10.1016/j.jpaa.2004.02.005)
- [Franc Forstnerič, Oka maps (2010)](https://doi.org/10.1016/j.crma.2009.12.004)

### The convex approximation property gives every form of the Oka principle

**Remember:** A complex manifold Y has the convex approximation property if every holomorphic map to Y near compact convex K ⊂ ℂⁿ is a uniform limit on K of holomorphic maps ℂⁿ → Y.

*Makes the theorem clean to state or prove.* MSC 32Q56 (Oka principle and Oka manifolds), 32Q28. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A complex manifold Y has the convex approximation property (CAP) if the following holds for every compact convex set K in every ℂⁿ. Every holomorphic map from a neighbourhood of K to Y is a uniform limit on K of holomorphic maps ℂⁿ → Y.

**Problem.** For a Stein space X and a manifold Y with CAP, every continuous map X → Y is homotopic to a holomorphic map. The versions of this statement with approximation, interpolation and parameters also hold, and they are all equivalent.

**How the definition helps.** Forstnerič's theorem, quoted above, derives all the global Oka properties from this one local test on convex sets. So, in our own words, a new Oka manifold needs only the convex test. The unit disc lacks CAP, because by Liouville's theorem every holomorphic map from ℂⁿ into it is constant (our own example).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “A complex manifold Y which enjoys CAP has all Oka properties in Def. for maps X → Y from any Stein space X. Furthermore, all these Oka properties are pairwise equivalent.”

**Sources:**

- [Franc Forstnerič, From Stein manifolds to Oka manifolds: the h-principle in complex analysis, arXiv:2509.21197 (2025)](https://arxiv.org/abs/2509.21197v1)
- [Forstnerič, Runge approximation on convex sets implies the Oka property, Annals of Mathematics 163 (2006), 689–707](https://doi.org/10.4007/annals.2006.163.689)

### Asymptotic terms make punctured intersections invariant

**Remember:** Siefring's intersection number of two punctured J-curves counts actual meeting points plus an asymptotic winding term for each pair of ends at the same periodic Reeb orbit.

*Makes the theorem clean to state or prove.* MSC 32Q65 (Pseudoholomorphic curves), 53D42. arXiv math.SG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Punctured J-curves in a symplectization have ends that approach periodic Reeb orbits. Siefring's intersection number of two such curves counts their actual meeting points, plus an asymptotic term for each pair of ends at the same orbit. That term comes from winding numbers of the ends around the orbit.

**Problem.** This intersection number depends only on the relative homotopy classes of the curves. For curves without a common component it is nonnegative, and zero exactly when the curves are disjoint and stay disjoint under homotopy.

**How the definition helps.** During a homotopy, meeting points can escape through punctures, so the plain count jumps (our own). The asymptotic terms record exactly what can escape, so the sum stays constant (our own). Positivity of intersections and winding bounds make each term nonnegative (our own).

**Paper or page:** [Lagrangian Spheres and Cyclic Quotient T-singularities](https://arxiv.org/abs/2509.18976v1). It says: “Then i\_\*(f,g) ≥ 0, where the notation i\_\* indicates either the constrained or unconstrained intersection number. Moreover, equality occurs if, and only if, f and g are disjoint and remain so after homotopy.”

**Sources:**

- [R. Siefring, Intersection theory of punctured pseudoholomorphic curves, Geom. Topol. 15 (2011) 2351–2457](https://doi.org/10.2140/gt.2011.15.2351)

### Complex hypersurfaces meet J-curves positively

**Remember:** A codimension-two submanifold D of an almost complex manifold is J-complex when J maps TD to itself, making its normal direction a J-oriented complex line.

*True by definition.* MSC 32Q65 (Pseudoholomorphic curves), 32Q60. arXiv math.SG, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A codimension-two submanifold D of an almost complex manifold is J-complex when J maps its tangent spaces to themselves. Then its normal direction is a complex line, oriented by J.

**Problem.** A closed J-holomorphic curve u in class A, not contained in a J-complex hypersurface D, meets D in finitely many points. Each point has positive local intersection number, so A·D ≥ 0, with equality only when u misses D.

**How the definition helps.** A complex normal coordinate w along D makes w∘u solve a linear Cauchy–Riemann type equation, since J preserves the tangent spaces of D (our own). So the zeros of w∘u are isolated with positive order, which is the local intersection number (our own). A hypersurface that is only symplectic, not J-complex, can meet J-curves with sign −1 (our own).

**Paper or page:** [Unknottedness of symplectic submanifold fillings](https://arxiv.org/abs/2506.06807v1). It says: “If im u ⊄ Ĥ, then we have u•H = ∑\_(p∈Σ, u(p)∈Ĥ) δ(p,u,H)+∑\_(p∈Γ⁺∪Γ⁻) δ<sub>∞</sub>(p,u,H), where δ(p,u,H)&gt;0 and δ<sub>∞</sub>(p,u,H) ≥ 0.”

**Sources:**

- [K. Cieliebak and K. Mohnke, Symplectic hypersurfaces and transversality in Gromov–Witten theory, J. Symplectic Geom. 5 (2007) 281–356](https://doi.org/10.4310/JSG.2007.v5.n3.a2)

### Convex taming allows symplectic inflation

**Remember:** A 2-form ω tames an almost complex structure J when ω(v, Jv) &gt; 0 for every nonzero tangent vector v.

*True by definition. Confidence: medium.* MSC 32Q65 (Pseudoholomorphic curves), 57K43. arXiv math.SG, math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A 2-form ω tames an almost complex structure J if ω(v,Jv) &gt; 0 for every nonzero tangent vector v.

**Problem.** Let S be an embedded J-holomorphic sphere with S·S ≥ 0 in a symplectic 4-manifold with compatible J. Then for all t ≥ 0 there are symplectic forms taming J in the class \[ω\] + t·PD(S), where PD means Poincaré dual.

**How the definition helps.** Taming is a convex condition: if ω tames J and a closed 2-form ρ has ρ(v,Jv) ≥ 0, then ω + tρ tames J for all t ≥ 0 (our own). A closed taming form is nondegenerate, so ω + tρ is symplectic. Compatibility is not kept, since (ω + tρ)(·,J·) need not be symmetric (our own). The work went into building such a form ρ, Poincaré dual to S and supported near S (our own).

**Paper or page:** [Packing Integral Tori in Del Pezzo Surfaces](https://arxiv.org/abs/2308.09334v3). It says: “Then there is a family {ωₜ} of symplectic forms on M, with t &lt; ω(S) when S·S = −1, which all tame J and satisfy \[ωₜ\] = \[ω\] +tPD(S)”

**Sources:**

- [F. Lalonde and D. McDuff, The classification of ruled symplectic 4-manifolds, Math. Res. Lett. 3 (1996) 769–778](https://doi.org/10.4310/mrl.1996.v3.n6.a5)

### Square at least −1 gives automatic regularity

**Remember:** An embedded J-holomorphic sphere is regular when its linearized Cauchy–Riemann operator is onto.

*Rules out counterexamples.* MSC 32Q65 (Pseudoholomorphic curves), 57K43. arXiv math.SG, math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An embedded J-holomorphic sphere S is regular when its linearized Cauchy–Riemann operator is onto.

**Problem.** In a symplectic 4-manifold, every embedded J-holomorphic sphere S with S·S ≥ −1 is regular, for every tame J. So such spheres survive every small change of J.

**How the definition helps.** In a 4-manifold, regularity of S depends only on a real Cauchy–Riemann operator on the normal line bundle of S, which has degree S·S. On a line bundle of degree at least −1 over the sphere, such an operator is onto (our own). A cokernel element would solve an adjoint equation on a bundle of negative degree, and such solutions vanish (our own). The removed case is S·S = −2: the exceptional curve of the resolved A₁ singularity has 2-dimensional cokernel and disappears for generic J (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “If J ∈ J\_ω is integrable and S is an embedded J-holomorphic sphere with self-intersection number \[S\]·\[S\] ≥ −1, then J is regular for the class \[S\]. In dimension 4, the same conclusion holds without the integrability assumption.”

**Sources:**

- [H. Hofer, V. Lizan and J.-C. Sikorav, On genericity for holomorphic curves in four-dimensional almost-complex manifolds, J. Geom. Anal. 7 (1997) 149–159](https://doi.org/10.1007/BF02921708)

### Defining the residue pairing through the product makes the Jacobian algebra Frobenius

**Remember:** For an isolated critical point germ f on ℂⁿ, Jac(f) is germs modulo ∂ᵢf with pairing ⟨g, h⟩ equal to the Grothendieck residue of gh dx₁∧⋯∧dxₙ with respect to ∂₁f, …, ∂ₙf.

*True by definition. Confidence: medium.* MSC 32S05 (Local complex singularities), 14B05. arXiv math.AG, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let f be a holomorphic germ at 0 in ℂⁿ with an isolated critical point. Its Jacobian algebra Jac(f) is the ring of germs modulo the partial derivatives ∂ᵢf. Define ⟨g, h⟩ as the Grothendieck residue of gh dx₁∧⋯∧dxₙ with respect to ∂₁f, …, ∂ₙf.

**Problem.** The residue pairing is a symmetric bilinear form on Jac(f) with ⟨gh, k⟩ = ⟨g, hk⟩. It is nondegenerate, so Jac(f) is a commutative Frobenius algebra, the algebra at the base point of Saito's Frobenius manifold.

**How the definition helps.** The pairing depends on g and h only through their product gh, so symmetry and ⟨gh, k⟩ = ⟨g, hk⟩ hold at once (our own). It is well defined on Jac(f) because the residue vanishes on the ideal of the partial derivatives (our own). The work moves into nondegeneracy, which is Grothendieck local duality (our own).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “Commutative, local Frobenius algebras are precisely the zero-dimensional local Gorenstein rings containing their residue field and finite-dimensional over it.”

**Sources:** none listed.

### Integral closure preserves Łojasiewicz exponents

**Remember:** The Łojasiewicz exponent of an isolated-zero holomorphic ideal is the supremum over nonconstant analytic arcs through 0 of ideal vanishing order divided by coordinate order.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The order of a holomorphic ideal on an analytic arc through zero is the least vanishing order of its elements along the arc. The order of the arc is the least vanishing order of its coordinates. The Łojasiewicz exponent of an ideal with an isolated zero is the supremum, over nonconstant arcs, of the first order divided by the second.

**Problem.** The Łojasiewicz exponent of an ideal I with an isolated zero equals that of its integral closure. The closure consists of all h with hᵏ + a₁hᵏ⁻¹ + … + aₖ = 0 for some aⱼ ∈ Iʲ.

**How the definition helps.** By the arc criterion, h lies in the integral closure exactly when its order on every arc is at least the ideal's order (our own). So adding such h changes no order on any arc, and each ratio stays fixed (our own). Curve selection identifies the supremum with the least α for which the generator norm is at least a positive constant times \|z\|ᵅ (our own).

**Paper or page:** [Effective Bertini theorem and formulas for multiplicity and the local Łojasiewicz exponent](https://arxiv.org/abs/2106.10924v1). It says: “the Łojasiewicz exponent ℒ₀(f) is given by”

**Sources:**

- [Monique Lejeune-Jalabert and Bernard Teissier, Clôture intégrale des idéaux et équisingularité, 2008](https://doi.org/10.5802/afst.1203)

### Nondegenerate polygons compute Milnor numbers

**Remember:** A germ's Newton polygon is the lower hull of exponents plus positive quadrant; convenient meets both axes, Newton nondegenerate gives compact face sums no off-axis critical points.

*Rules out counterexamples.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Newton polygon of a plane germ is the lower boundary of the convex hull of its exponents plus the positive quadrant. The germ is convenient if the polygon meets both axes. It is Newton nondegenerate if, on each compact face, the sum of its terms has no critical point with both coordinates nonzero.

**Problem.** For a convenient Newton nondegenerate plane germ vanishing at zero, the Milnor number equals twice the area under the polygon minus both intercepts plus one. This number is the dimension of local functions modulo the first derivatives.

**How the definition helps.** Nondegeneracy rules out critical points of face polynomials that the polygon cannot see, and under it Kouchnirenko's theorem gives the area formula (our own). Without it the formula fails: (x+y)² + y³ and x² + y² have the same polygon but Milnor numbers 2 and 1 (our own).

**Paper or page:** [On real algebraic links in the 3-sphere associated with mixed polynomials](https://arxiv.org/abs/2011.11206v4). It says: “with equality holding if and only if q is non-degenerate.”

**Sources:**

- [Anatoli Kouchnirenko, Polyèdres de Newton et nombres de Milnor, 1976](https://doi.org/10.1007/bf01389769)

### Rounded divisors make jumps discrete

**Remember:** On a monomializing resolution with ideal order m and Jacobian order k, the multiplier ideal at c &gt; 0 is all functions whose pullbacks vanish to order ≥ ⌊cm⌋ − k along each divisor.

*True by definition.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a resolution on which the ideal pulls back to a monomial ideal. Along each divisor there, let m be the vanishing order of the ideal and k that of the Jacobian. The multiplier ideal at c &gt; 0 is the set of functions whose pullbacks vanish to order at least ⌊cm⌋ − k along every divisor.

**Problem.** At a point of a complex manifold, the positive numbers where a nonzero holomorphic ideal’s multiplier ideal changes are rational and locally finite.

**How the definition helps.** The multiplier ideal depends on c only through the values ⌊cm⌋, which change only when cm is an integer, so only at rational c (our own). Only finitely many divisors lie over a neighbourhood of the point, so only finitely many such values lie in any bounded interval (our own). Change of variables identifies this order test with the usual weighted square-integrability definition (our own).

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “where the fᵢ are a finite set of local generators of the ideal.”

**Sources:**

- [Lawrence Ein, Robert Lazarsfeld, Karen E. Smith and Dror Varolin, Jumping coefficients of multiplier ideals, 2004](https://doi.org/10.1215/s0012-7094-04-12333-4)

### ℚ-factorial germs forbid projective small resolutions

**Remember:** A normal complex germ is ℚ-factorial if a positive multiple of each Weil divisor is cut out by one local meromorphic function; a small resolution has no divisor in its exceptional set.

*Rules out counterexamples.* MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A normal complex germ is ℚ-factorial if some positive multiple of each Weil divisor is cut out by one local meromorphic function. A small resolution is a resolution whose exceptional set contains no divisor.

**Problem.** A singular locally ℚ-factorial normal complex germ has no projective small resolution.

**How the definition helps.** Push a relatively ample divisor down and take a multiple with a local equation (our own). Since the resolution is small, its pullback is that multiple of the ample divisor, yet it has degree zero on every collapsed curve (our own). Projectivity requires positive degree there, a contradiction (our own). The node xy = zw has a projective small resolution and is not ℚ-factorial (our own).

**Paper or page:** [On isolated hypersurface singularities: algebra-geometric and symplectic aspects](https://arxiv.org/abs/2405.03475v1). It says: “is locally analytically ℚ-factorial, then X does not admit a small resolution.”

**Sources:** none listed.

### Normalization quotients control delta jumps

**Remember:** The delta invariant of a reduced curve germ is the dimension of holomorphic functions on its smooth-disc normalization modulo functions pulled back from the curve.

*Makes the theorem clean to state or prove.* MSC 32S10 (Invariants of analytic local rings), 32S30. arXiv math.AG, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The delta invariant of a reduced curve germ is the dimension of a quotient of function spaces. The quotient is the holomorphic functions on the normalization, one smooth disc per branch, modulo the functions pulled back from the curve. It counts the independent functions that the branch parametrizations miss.

**Problem.** Let maps from finitely many pointed disks vary holomorphically in one parameter, with every origin sent to the marked point. If the central maps parametrize distinct branches once each, the delta invariant of nearby image curves at that point is at most its central value.

**How the definition helps.** The definition makes delta the number of independent functions on fixed disks that the parametrization misses. Such a count can only drop under small changes of the maps (our own). Proposition 25 of the source makes this precise by controlling the nearby branch parametrizations.

**Paper or page:** [On Delta for parameterized Curve Singularities](https://arxiv.org/abs/2101.01784v1). It says: “and δℂ(𝒪(Cₛ,0)) ≤ δℂ(𝒪(C₀,0)).”

**Sources:**

- [Gert-Martin Greuel and Gerhard Pfister, On Delta for parameterized Curve Singularities (2021 preprint)](https://arxiv.org/abs/2101.01784v1)

### Simultaneous normalization trivializes marked curves

**Remember:** A weak simultaneous resolution normalizes fibers of a marked reduced-curve family via one finite map to a flat family of smooth curves, its marked points disjoint copies of the base.

*True by definition.* MSC 32S15 (Equisingularity (topological and analytic)), 32S05. arXiv math.CV, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A weak simultaneous resolution of a marked family of reduced curves uses one finite map to normalize every fiber, separating its branches into smooth curves. The normalized curves form a flat family, and the marked points above the section form disjoint copies of the base.

**Problem.** Consider a flat family of reduced complex curve germs over a disk, with smooth fibers away from their marked points. A weak simultaneous resolution makes the family locally a topological product respecting the marks.

**How the definition helps.** The resolution separates the branches into smooth curves while recording which points to glue again, and smooth marked branches are local products (our own). Gluing the marked sections fiber by fiber gives the marked product downstairs (our own). The cited theorem also characterizes this situation by constant numerical invariants.

**Paper or page:** [Equinormalizability and topologically triviality of deformations of isolated curve singularities over smooth base spaces](https://arxiv.org/abs/1504.01296v1). It says: “f admits a weak simultaneous resolution”

**Sources:**

- [Equinormalizability and topologically triviality of deformations of isolated curve singularities over smooth base spaces](https://arxiv.org/abs/1504.01296v1)

### The Kodaira–Spencer map gives an unfolding base a commutative product with unit

**Remember:** In a miniversal unfolding F(x, t), smallest family inducing all deformations of f, the Kodaira–Spencer map sends ∂/∂tⱼ to ∂F/∂tⱼ on the critical locus ∂F/∂xᵢ = 0.

*True by definition.* MSC 32S30 (Deformations of complex singularities; vanishing cycles), 53D45. arXiv math.AG, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A miniversal unfolding of an isolated singularity f is a smallest family F(x, t) with F(x, 0) = f that induces every deformation of f. Its base M is the space of the parameters t, and its critical locus C is where all ∂F/∂xᵢ vanish. The Kodaira–Spencer map sends a tangent vector ∂/∂tⱼ of M to the function ∂F/∂tⱼ restricted to C.

**Problem.** The tangent bundle of the base M carries a commutative, associative product with a unit field. With a compatible flat metric, which Saito's primitive form gives, M is a Frobenius manifold.

**How the definition helps.** Miniversality makes the Kodaira–Spencer map an isomorphism from the tangent sheaf to the functions on C (our own). So the product is copied from a commutative ring with unit, and commutativity, associativity and the unit need no further proof (our own). The work moves into an integrability condition on the product, proved by Hertling and Manin. It also moves into Saito's existence of a primitive form, which gives the flat metric.

**Wikipedia:** [Frobenius manifold](https://en.wikipedia.org/wiki/Frobenius_manifold). It says: “Namely, the space of miniversal deformations of an isolated singularity has a Frobenius manifold structure.”

**Sources:**

- [Claus Hertling, Frobenius Manifolds and Moduli Spaces for Singularities, Cambridge University Press (2002)](https://doi.org/10.1017/CBO9780511543104)
- [Kyoji Saito, Period mapping associated to a primitive form, Publ. RIMS 19 (1983) 1231–1264](https://doi.org/10.2977/prims/1195182028)

### Tjurina bases parametrize deformations

**Remember:** The Tjurina algebra of a hypersurface f is convergent power series modulo f and its first partials, capturing first-order changes modulo coordinate changes and unit multiples.

*Makes the theorem clean to state or prove.* MSC 32S30 (Deformations of complex singularities; vanishing cycles), 32B05. arXiv math.CV, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Tjurina algebra of a hypersurface equation f is the convergent power series modulo f and its first partial derivatives. It is the space of first-order changes f + εg modulo those made by coordinate changes and by multiplication by units (our own).

**Problem.** At an isolated complex hypersurface singularity, basis representatives gⱼ of its Tjurina algebra give a semiuniversal deformation f + ∑ tⱼgⱼ = 0. Every local deformation comes from this family by changing parameters, and the family uses the fewest possible parameters.

**How the definition helps.** Each basis vector is one first-order direction that coordinate changes and units cannot remove, so a versal family needs one parameter for each (our own explanation). The algebra is finite-dimensional at an isolated singularity, so the basis is finite (our own). The analytic versality theorem shows that these directions suffice for actual families.

**Paper or page:** [Grauert's Approximation Theorem in any Characteristic and Applications](https://arxiv.org/abs/2510.21001v2). It says: “is a semiuniversal (respectively versal) deformation of R.”

**Sources:** none listed.

### Vanishing cycles yield reduced cohomology

**Remember:** Nearby cycles ψ<sub>f</sub>ℂ on f = 0 have stalks computing Milnor fiber cohomology; unshifted vanishing cycles are the mapping cone of the specialization map ℂ → ψ<sub>f</sub>ℂ.

*True by definition.* MSC 32S30 (Deformations of complex singularities; vanishing cycles), 32S55. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The nearby cycles ψ<sub>f</sub>ℂ of a holomorphic function f are a complex of sheaves on the zero fiber of f. Its stalk at x computes the cohomology of the Milnor fiber F<sub>x</sub>, the nearby level set of f in a small ball at x (our own). The unshifted vanishing cycles of f are the mapping cone of the specialization map from the constant sheaf ℂ to ψ<sub>f</sub>ℂ.

**Problem.** Let f be a nonconstant holomorphic function on a connected complex manifold. At each point x of its zero fiber, the stalk cohomology of the unshifted vanishing cycles is the reduced cohomology of F<sub>x</sub>, degree by degree.

**How the definition helps.** The cone of the inclusion of constants into the cochains of F<sub>x</sub> computes the reduced cohomology of F<sub>x</sub> (our own). The nearby-cycle comparison identifies stalks of ψ<sub>f</sub>ℂ with cochains of the Milnor fiber, and specialization sends a scalar to the constant cochain (our own).

**nLab:** [vanishing cycle](https://ncatlab.org/nlab/show/vanishing+cycle). It says: “Deligne proposed the framework of vanishing and nearby cycle functors.”

**Paper or page:** [Geometric monodromies, mixed Hodge numbers of motivic Milnor fibers and Newton polyhedra](https://arxiv.org/abs/2308.09418v3). It says: “stand for the reduced cohomology groups of Fₓ.”

**Sources:**

- [Pierre Deligne, Le formalisme des cycles évanescents, in SGA 7 II, edited by Pierre Deligne and Nicholas Katz, 1973 (volume DOI)](https://doi.org/10.1007/bfb0060505)

### Bernstein equations continue singular integrals

**Remember:** The Bernstein–Sato polynomial of nonzero holomorphic f is the least-degree monic b(s) solving P(s)fˢ⁺¹ = b(s)fˢ for some holomorphic differential operator P(s) polynomial in s.

*True by definition.* MSC 32S40 (Monodromy; relations with differential equations and D-modules (complex-analytic aspects)), 32S05. arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Bernstein–Sato polynomial of a nonzero holomorphic germ f is the monic polynomial b(s) of least degree that satisfies P(s)fˢ⁺¹ = b(s)fˢ. Here P(s) is some holomorphic differential operator that is polynomial in s. The equation trades the power fˢ for the more regular power fˢ⁺¹ (our own).

**Problem.** Let f be a nonzero holomorphic germ and take a smooth test density with compact support near zero. The integral of \|f\|²ˢ against it, defined for Re(s) &gt; 0, extends to a meromorphic function of all complex s.

**How the definition helps.** The equation and its complex conjugate write b(s)²\|f\|²ˢ as derivatives of the more convergent \|f\|²⁽ˢ⁺¹⁾ (our own). Integrating by parts onto the test density extends the integral one strip to the left, with poles only at roots of b (our own). Iteration continues it everywhere, with poles at shifted roots of b (our own). Existence of the functional equation is the substantive theorem (our own).

**Wikipedia:** [Bernstein–Sato polynomial](https://en.wikipedia.org/wiki/Bernstein%E2%80%93Sato_polynomial). It says: “can be analytically continued to a meromorphic distribution-valued function of s by repeatedly using the functional equation”

**Sources:**

- [Joseph Bernstein, The analytic continuation of generalized functions with respect to a parameter, 1972](https://doi.org/10.1007/bf01077645)

### Regular singularities exclude the connection with solution eᶻ, and then the monodromy determines an algebraic connection

**Remember:** A connection has a regular singularity at t = 0 if the bundle extends with ∇ = d + A(t) dt/t, A holomorphic; Deligne's canonical extension puts A(0) eigenvalue real parts in \[0, 1).

*Rules out counterexamples.* MSC 32S40 (Monodromy; relations with differential equations and D-modules (complex-analytic aspects)), 34M35, 14F10. arXiv math.AG, math.CA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let Y be a compact Riemann surface, S a finite subset and X = Y − S. A connection ∇ on an algebraic vector bundle on X differentiates sections, with ∇(fs) = df·s + f∇s; its horizontal sections solve ∇s = 0. It has a regular singularity at a point of S, with coordinate t, if the bundle extends over the point with a basis in which ∇ = d + A(t) dt/t, with A holomorphic at t = 0. Deligne's canonical extension is the one such extension in which every eigenvalue of A(0) has real part in \[0, 1).

**Problem.** Deligne's theorem (1970), for curves: taking horizontal sections is an equivalence from the algebraic vector bundles with connection on X, regular singular at every point of S, to the local systems of finite-dimensional complex vector spaces on X. The condition is needed: on the affine line, d and d − dz have isomorphic local systems but are not isomorphic.

**How the definition helps.** The condition makes analytic maps algebraic. Near S, horizontal sections of a regular singular connection grow at most like a power of 1/\|t\|, so a horizontal map between two such bundles is meromorphic at S and hence algebraic (our own). The horizontal sections of d − dz are the multiples of eᶻ, which grows faster than every power at ∞. For existence, the canonical extension extends the bundle of a local system over Y, with exp(−2πiA) equal to the monodromy near each point of S (our own). Serre's GAGA theorem makes it algebraic (our own). The work is in the growth estimate and in GAGA.

**Wikipedia:** [Riemann–Hilbert correspondence](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_correspondence). It says: “there is a functor Sol called the local solutions functor, that is an equivalence from the category of flat connections on algebraic vector bundles on X with regular singularities to the category of local systems of finite-dimensional complex vector spaces on X.”

**Sources:**

- [P. Deligne, Équations différentielles à points singuliers réguliers, Lecture Notes in Mathematics 163, Springer, 1970](https://doi.org/10.1007/BFb0061194)

### Crossings contribute no zeta factor

**Remember:** The monodromy zeta function divides even by odd products of det(1 − tT) on nearby-fiber cohomology; a log resolution pulls the germ back locally to a monomial times a unit.

*Makes the theorem clean to state or prove.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The monodromy zeta function of a holomorphic germ uses T, the action on nearby fiber cohomology of the return map after one turn around zero. It multiplies det(1 − tT) over even cohomology degrees and divides by it over odd degrees. A log resolution makes the pulled-back function locally a coordinate monomial times a nonvanishing factor.

**Problem.** In A’Campo’s formula for the zeta function, each component of multiplicity m of the pulled-back zero set contributes a power of (1 − tᵐ). The exponent is the Euler characteristic of the component’s part above the point and outside other components, so intersections contribute no factor.

**How the definition helps.** The zeta function depends only on the Lefschetz numbers of the powers of T, and these vanish where components meet (our own). There the local fiber of the monomial model is homotopic to a union of positive-dimensional tori, which the return map translates or permutes (our own). On a single component of multiplicity m, the return map cycles m sheets (our own). A’Campo’s theorem assembles these local factors using Euler characteristics (our own).

**Paper or page:** [Geometric monodromies, mixed Hodge numbers of motivic Milnor fibers and Newton polyhedra](https://arxiv.org/abs/2308.09418v3). It says: “Then we have ζₕ,₀(j!ℒ)(t)=1.”

**Sources:**

- [Norbert A’Campo, La fonction zêta d’une monodromie, 1975](https://doi.org/10.1007/bf02565748)

### Cyclic covers split Milnor cohomology

**Remember:** The global Milnor fiber of reduced homogeneous Q of degree d &gt; 0 is Q = 1, a d-sheeted cover of the projective complement of Q = 0 with d-th roots of unity as deck group and monodromy.

*True by definition.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV, math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The global Milnor fiber of a reduced homogeneous polynomial Q of degree d &gt; 0 is the affine hypersurface Q = 1. Sending each point to its line maps it onto the projective complement of Q = 0, as a d-sheeted covering. The d-th roots of unity act on it by multiplication, and they form the deck group and give the monodromy.

**Problem.** For each character of the roots of unity, its eigenspace in complex fiber cohomology equals the complement cohomology with the corresponding local coefficients. These coefficients are functions on the sheets that transform by that character under pullback.

**How the definition helps.** The cohomology of a finite cover splits by characters of its deck group, each piece being base cohomology with the matching rank-one local coefficients (our own). The fiber meets each line of the complement in exactly d points, so it is such a cover (our own). Homogeneous scaling connects this global model to the nearby fiber inside a small ball (our own).

**nLab:** [Milnor fiber](https://ncatlab.org/nlab/show/Milnor+fiber). It says: “Relation to local systems on the complement of a union of complex hyperplanes”

**Sources:**

- [Daniel Cohen and Alexander Suciu, On Milnor Fibrations of Arrangements, 1995](https://doi.org/10.1112/jlms/51.1.105)

### Vanishing cycles locate Dehn twists

**Remember:** A geometric vanishing cycle is an embedded circle in a smooth complex curve fiber, modulo deformation through embedded circles, that shrinks to a point in a nearby singular fiber.

*Makes the theorem clean to state or prove.* MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A geometric vanishing cycle is an embedded circle in a smooth complex curve fiber that shrinks to a point in a nearby singular fiber. Curves related by a deformation through embedded circles represent the same cycle.

**Problem.** Around one ordinary node, locally given by xy = t, counterclockwise transport acts by a positive Dehn twist about the geometric vanishing cycle. A Dehn twist cuts the surface along the circle and glues it back after one full turn.

**How the definition helps.** The embedded circle specifies the annulus on which to perform the twist (our own). The local model gives one full turn of one boundary relative to the other (our own). For isolated plane curve singularities of fiber genus at least two, the cited lemma gives circles with the same homology class that cannot collapse.

**Paper or page:** [Vanishing arcs for isolated plane curve singularities](https://arxiv.org/abs/2506.04917v1). It says: “that represents the vanishing cycle but such that it is not a geometric vanishing cycle.”

**Sources:**

- [Vanishing arcs for isolated plane curve singularities](https://arxiv.org/abs/2506.04917v1)

### Property P excludes boundary discs

**Remember:** A boundary in ℂⁿ has property P in degree one if for every M &gt; 0 a smooth \[0, 1\]-valued function near it has complex Hessian at least M times the identity on the boundary.

*Rules out counterexamples. Confidence: medium.* MSC 32T27 (Geometric and analytic invariants on weakly pseudoconvex boundaries), 32W05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The boundary of a domain in ℂⁿ has property P in degree one if the following holds for each M &gt; 0. Some smooth function near the boundary, valued in \[0,1\], has complex Hessian at least M times the identity on the boundary.

**Problem.** A smooth bounded pseudoconvex domain with property P in degree one admits no nonconstant holomorphic map from the unit disc into its boundary.

**How the definition helps.** Pull the function back along a nonconstant holomorphic disc in the boundary. The pullback stays in \[0,1\], but its Laplacian is at least a fixed multiple of M on a small disc where the derivative of the map is nonzero (our own). For large M the circle mean inequality forces the pullback to rise by more than one across that disc, a contradiction (our own).

**Paper or page:** [The Levi q-core and Property (P in degree q)](https://arxiv.org/abs/2505.17693v1). It says: “Then M satisfies Property (P<sub>q</sub>)”

**Sources:** none listed.

### The Levi core retains complex boundary manifolds

**Remember:** From the Levi kernel where the Levi form vanishes, the Levi core repeatedly keeps directions killing smooth functions vanishing on the remaining support, intersecting at limits.

*True by definition.* MSC 32T27 (Geometric and analytic invariants on weakly pseudoconvex boundaries), 32W05. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Levi kernel of a boundary is the set of complex tangent directions on which the Levi form vanishes. The Levi core is what remains of this kernel after repeatedly keeping only the directions tangent to the support of what is left. A direction is tangent to this closed set of points if it kills every smooth function vanishing on it, and limit stages take intersections.

**Problem.** On a smooth pseudoconvex boundary, the Levi core contains the holomorphic tangent directions of every positive-dimensional embedded complex submanifold of the boundary.

**How the definition helps.** The deletion rule preserves directions along any such submanifold because the support still contains the whole submanifold (our own). Its directions start in the Levi kernel by pseudoconvexity and the vanishing boundary equation (our own). Induction gives survival through every stage, which membership in the original kernel alone would not show (our own).

**Paper or page:** [The core of the Levi distribution](https://arxiv.org/abs/2109.04763v1). It says: “Let V ⊂ M be an embedded submanifold of positive dimension”

**Sources:**

- [The core of the Levi distribution](https://arxiv.org/abs/2109.04763v1)

### Integrability thresholds give analytic loci

**Remember:** The complex singularity exponent at x of plurisubharmonic φ, upper semicontinuous and subharmonic on complex lines, is the supremum of c ≥ 0 making exp(−2cφ) integrable near x.

*Makes the theorem clean to state or prove.* MSC 32U05 (Plurisubharmonic functions and generalizations), 14F18. arXiv math.CV, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A plurisubharmonic function φ is upper semicontinuous and subharmonic on complex lines. Its complex singularity exponent at x is the supremum of c ≥ 0 for which exp(−2cφ) is integrable near x.

**Problem.** For each c &gt; 0, the points with exponent at most c form an analytic set. This means holomorphic equations cut out the set locally.

**How the definition helps.** By the strong openness theorem, the exponent at x is at most c exactly when exp(−2cφ) is not integrable near x (our own). That means the constant 1 is not in the multiplier ideal of cφ, the holomorphic germs g with \|g\|² exp(−2cφ) integrable. Nadel’s coherence theorem gives finitely many local holomorphic generators of that ideal, and their common zeros cut out the set.

**Paper or page:** [Analyticity theorems for parameter-dependent plurisubharmonic functions](https://arxiv.org/abs/2405.07786v1). It says: “\\{  z \\in \\Omega ; c<sub>z</sub> (\\varphi ) \\leq c \\}  = \\{  z \\in \\Omega ; e<sup>- 2 c \\varphi </sup> \\notin L<sup>1\_{\\emph{loc}</sup>, z} \\}  = \\bigcap \_{f \\in \\bigcup <sub>c' &gt; c</sub> \\mathcal{H}<sub>\\Omega </sub> (c' \\varphi )} f<sup>- 1</sup> (0)”

**Sources:**

- [Bojie He, Analyticity theorems for parameter-dependent plurisubharmonic functions](https://arxiv.org/abs/2405.07786v1)
- [Q. Guan and X. Zhou, A proof of Demailly’s strong openness conjecture (2015)](https://doi.org/10.4007/annals.2015.182.2.5)

### Radial reweighting gives concavity

**Remember:** For plurisubharmonic φ near 0 in ℂⁿ and t &gt; −n, the weighted singularity exponent c(t) is the supremum of c ≥ 0 making \|z\|²ᵗ exp(−2cφ) integrable near 0.

*True by definition.* MSC 32U05 (Plurisubharmonic functions and generalizations). arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let φ be plurisubharmonic near 0 in ℂⁿ, that is, upper semicontinuous with the disk mean inequality on complex lines. For t &gt; −n, the weighted singularity exponent c(t) is the supremum of c ≥ 0 for which \|z\|²ᵗ exp(−2cφ) is integrable near 0.

**Problem.** The weighted singularity exponent c(t) is nondecreasing and concave on t &gt; −n, allowing the value +∞.

**How the definition helps.** Hölder’s inequality makes a weighted geometric mean of two integrable functions integrable (our own). So the pairs (t, c) with \|z\|²ᵗ exp(−2cφ) integrable form a convex set, and its upper boundary c(t) is concave (our own). Increasing t decreases \|z\|²ᵗ inside the unit ball, so c(t) is nondecreasing.

**Paper or page:** [Singularity invariants of plurisubharmonic functions and complex spaces](https://arxiv.org/abs/2304.02238). It says: “is concave and increasing.”

**Sources:**

- [Singularity invariants of plurisubharmonic functions and complex spaces](https://arxiv.org/abs/2304.02238)

### Slice comparison puts maxima on boundaries

**Remember:** For 0 ≤ q &lt; n, upper semicontinuous u on Ω ⊂ ℂⁿ is q-plurisubharmonic if pluriharmonic bounds on boundary spheres of complex affine (q+1)-plane balls in Ω hold inside.

*True by definition.* MSC 32U05 (Plurisubharmonic functions and generalizations). arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A q-plurisubharmonic function, for 0 ≤ q &lt; n, is an upper semicontinuous function u on a domain in ℂⁿ with this comparison property. On each closed ball of a complex affine (q+1)-plane in the domain, a pluriharmonic function above u on the boundary sphere stays above u inside. A pluriharmonic function is locally the real part of a holomorphic function.

**Problem.** Take a nonempty bounded open set in ℂⁿ and an integer q between zero and n − 1 inclusive. A q-plurisubharmonic function there, upper semicontinuous on the closure, attains its maximum on the boundary.

**How the definition helps.** Affine functions are pluriharmonic, so the comparison property rules out a strict interior peak (our own). If an interior value beat every boundary value, adding a small multiple of \|z\|² would keep the gap and give an interior maximum point p (our own). A slightly lowered affine function would then lie above u on a small sphere around p in a test plane, but below u at p (our own). This contradicts the comparison property.

**Paper or page:** [On rigid q-plurisubharmonic functions and q-pseudoconvex tube domains in ℂⁿ](https://arxiv.org/abs/2510.05009v2). It says: “Then any function $u$ which is upper semi-continuous on $\\overline{\\Omega }$ and $q$-plurisubharmonic on $\\Omega $ fulfills\\\[ \\max \\{ \\psi (z) : z \\in \\overline{\\Omega }\\} = \\max \\{ \\psi (z) : z \\in \\partial \\Omega \\} . \\\]”

**Sources:** none listed.

### Complete poles make holes removable

**Remember:** A compact set is complete pluripolar when it is the exact −∞ set of one plurisubharmonic function finite somewhere.

*Rules out counterexamples.* MSC 32U30 (Removable sets in pluripotential theory), 32U05. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A plurisubharmonic function is upper semicontinuous and satisfies the disk mean inequality on complex lines. A compact set is complete pluripolar if it is exactly the set where one plurisubharmonic function, finite somewhere, equals −∞.

**Problem.** In a domain in ℂⁿ with n ≥ 2, every plurisubharmonic function outside a compact complete pluripolar set extends uniquely across it.

**How the definition helps.** The defining function gives the whole hole as one pole set, which supplies cutoff functions in our own account of Wang's proof. Wang uses estimates near that set to extend the complex Hessian and recover a potential. For a sphere, the function equal to one inside and zero outside has no extension, by the maximum principle.

**Paper or page:** [Complete pluripolar sets and removable singularities of plurisubharmonic functions](https://arxiv.org/abs/2210.01416). It says: “Then every psh function on Ω ∖ K admits a unique psh extension to Ω.”

**Sources:**

- [Complete pluripolar sets and removable singularities of plurisubharmonic functions](https://arxiv.org/abs/2210.01416)

### Nonpluripolar constraints bound envelopes

**Remember:** E is nonpluripolar if it does not lie locally in any −∞ set of a plurisubharmonic function finite somewhere, and its extremal envelope is the supremum of ω-potentials ≤ 0 on E.

*Rules out counterexamples.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On a compact connected Kähler manifold with form ω, an ω-potential is a function that becomes plurisubharmonic after adding a local potential for ω. The extremal envelope of a set E is the supremum of the ω-potentials that are at most zero on E. E is nonpluripolar if it does not lie locally in the −∞ set of a plurisubharmonic function finite somewhere.

**Problem.** For a nonpluripolar Borel set E, the upper limit of nearby envelope values defines an ω-potential everywhere.

**How the definition helps.** Nonpluripolarity of E bounds the family above (our own). So the upper-envelope theorem makes its regularized supremum an ω-potential. Our own counterexample is on the projective line, with E a point. A potential with a logarithmic pole at E satisfies the constraint after adding any constant, so the supremum is infinite elsewhere (our own).

**Wikipedia:** [Pluripolar set](https://en.wikipedia.org/wiki/Pluripolar_set). It says: “A pluripolar set is any subset of a complete pluripolar set.”

**Paper or page:** [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171). It says: “If E is not pluripolar, then Vₑ\* ∈ PSH(X,ω).”

**Sources:**

- [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171)

### Open constraints preserve semicontinuity

**Remember:** The extremal function of E is the supremum of all ω-potentials ≤ 0 on E, where ω-potentials are functions becoming plurisubharmonic after adding a local potential for ω.

*True by definition.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On a compact connected Kähler manifold with Kähler form ω, an ω-potential is a function that becomes plurisubharmonic after adding a local potential for ω. The extremal function V of a set E is the supremum of all ω-potentials that are at most zero on E.

**Problem.** For nonempty open E, V equals its upper semicontinuous regularization, the upper limit of nearby values.

**How the definition helps.** Openness keeps the upper limit of V at most zero throughout E. In our own proof, the open constraint bounds the family above, so the envelope theorem makes the regularized supremum an ω-potential. It therefore belongs to the original family and cannot exceed its supremum.

**Paper or page:** [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171). It says: “If E is an open subset, then V(E) = V\*(E).”

**Sources:**

- [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171)

### Polar constraints leave corrected envelopes unchanged

**Remember:** A polar set lies in the −∞ set of an admissible function not identically −∞, where admissible means adding any smooth local potential of ω gives a plurisubharmonic function.

*True by definition.* MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 31C15. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** On a compact Kähler manifold with Kähler form ω, a function is admissible if adding any smooth local potential of ω makes it plurisubharmonic. A polar set lies in the −∞ set of an admissible function that is not identically −∞.

**Problem.** Take the supremum of admissible functions nonpositive on E, then replace each value by the limit of the suprema on shrinking neighborhoods. Adding a polar set to E leaves this corrected supremum unchanged.

**How the definition helps.** A tiny multiple of a polar witness enforces the extra constraint on the polar set while barely changing a competitor (our own). Let w be a nonpositive admissible function equal to −∞ on the polar set, and let u be admissible and nonpositive on E. In our own proof, each mixture (1 − ε)u + εw satisfies both constraints and tends to u almost everywhere as ε → 0. Submean inequalities recover u from its essential local upper limits, so the corrected supremum for both constraints dominates u, and inclusion gives the reverse.

**Paper or page:** [Polar sets for m-subharmonic functions on compact Hermitian manifolds](https://arxiv.org/abs/2511.01159). It says: “Let E ⊂ X and P be a m-polar set. Then, V₍E ∪ P₎⋆ = V₍E₎⋆.”

**Sources:**

- [Polar sets for m-subharmonic functions on compact Hermitian manifolds, Corollary 6.10](https://arxiv.org/abs/2511.01159)

### Nonpluripolar restriction drops divisorial mass

**Remember:** For a closed positive (1,1)-current with local potentials c log(∑\|fⱼ\|²) + h, its nonpluripolar restriction keeps the current off the common zero set of fⱼ and gives that set zero mass.

*True by definition.* MSC 32U40 (Currents). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A closed positive (1,1)-current has analytic singularities if its local potentials are c log(∑\|fⱼ\|²) + h, with c &gt; 0, holomorphic fⱼ and smooth h. The current is then smooth off the common zero set of the fⱼ. Its nonpluripolar restriction keeps the current off that set and gives the set zero mass.

**Problem.** For a closed positive (1,1)-current with analytic singularities, the nonpluripolar restriction is its absolutely continuous part. It is again closed and positive.

**How the definition helps.** The current is smooth off the common zero set, and that set has volume zero (our own). So extension by zero gives exactly the part that is absolutely continuous with respect to volume (our own). The extension theorem for positive closed currents shows that this part stays closed.

**Paper or page:** [Definitions of the volume of a big cohomology class](https://arxiv.org/abs/2506.09486v1). It says: “If $T$ is a closed positive $(1,1)$-current with analytic singularities along $A\\subset X$, then $T<sub>ac</sub> =1<sub>X\\setminus A</sub>T$.”

**Sources:** none listed.

### Pluripolar cutoffs preserve closedness

**Remember:** A closed set is locally complete pluripolar if near each point it is the exact −∞ set of a plurisubharmonic function finite somewhere there.

*Rules out counterexamples.* MSC 32U40 (Currents), 32U05. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A plurisubharmonic function is upper semicontinuous and subharmonic on complex lines. A closed set is locally complete pluripolar if near every point it is exactly the −∞ set of a plurisubharmonic function finite somewhere there.

**Problem.** Let a closed positive current be defined outside a closed locally complete pluripolar set, with locally finite mass near that set. Then its extension by zero is closed.

**How the definition helps.** The defining function supplies cutoffs that approach the set while controlling their derivatives (our own). In our own account, El Mir uses positivity and finite mass to show that no boundary term survives. In ℂ² the standard Kähler form on one side of a real hyperplane acquires a boundary term when extended by zero.

**Wikipedia:** [Skoda–El Mir theorem](https://en.wikipedia.org/wiki/Skoda%E2%80%93El_Mir_theorem). It says: “Then the trivial extension of Θ to X is closed on X.”

**Sources:**

- [Hassine El Mir, Sur le prolongement des courants positifs fermés, Acta Mathematica 153 (1984), 1–45](https://doi.org/10.1007/BF02392374)

### Restricted currents add divisorial coefficients

**Remember:** The divisorial coefficient of a positive closed (1,1)-current T along an irreducible analytic hypersurface H is the scalar a with T's restriction to H equal to a times integration over H.

*True by definition.* MSC 32U40 (Currents), 32U25. arXiv math.CV, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a positive closed (1,1)-current T and an irreducible analytic hypersurface H, restrict each coefficient measure of T to H. The divisorial coefficient of T along H is the unique number a such that this restriction equals a times integration over H.

**Problem.** For two positive closed (1,1)-currents on a complex manifold, the divisorial coefficient of their sum along H is the sum of their divisorial coefficients.

**How the definition helps.** Restriction to H is linear in the current, so the multiples of integration over H add (our own proof). The comparison theorem identifies each multiple with the generic Lelong number, so no density needs to be computed directly.

**Paper or page:** [On the Canonical Bundle Formula and Adjunction for Generalized Kaehler Pairs](https://arxiv.org/abs/2404.12007v1). It says: “χ₍A₎T = ν(T, A)\[A\], where ν(T, A) is the generic Lelong number of T along A.”

**Sources:** none listed.

### Green operator separates harmonic forms

**Remember:** When the tangential Cauchy–Riemann Kohn Laplacian □<sub>b</sub> has closed range, the complex Green operator is zero on its harmonic kernel and inverts □<sub>b</sub> on the orthogonal complement.

*True by definition.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Kohn Laplacian □<sub>b</sub> is the self-adjoint Laplacian of the tangential Cauchy–Riemann complex, and its kernel consists of the harmonic forms. When □<sub>b</sub> has closed range, the complex Green operator inverts it on the orthogonal complement of the kernel and is zero on the kernel.

**Problem.** Applying the Green operator then the Laplacian subtracts the orthogonal projection onto harmonic forms from any square-integrable form. The reverse order gives the same result on the Laplacian’s domain.

**How the definition helps.** On the kernel both compositions give zero, which is the identity minus the projection, and on its orthogonal complement both give the identity (our own argument). The closed range hypothesis makes this partial inverse bounded.

**Paper or page:** [On the singularities of the Szegő kernels on CR orbifolds](https://arxiv.org/abs/2208.03690). It says: “such that N□ᵦ⁽ᵠ⁾ + Π⁽ᵠ⁾ = I on Dom □ᵦ⁽ᵠ⁾”

**Sources:**

- [Andrea Galasso and Chin-Yu Hsiao, On the singularities of the Szegő kernels on CR orbifolds (arXiv:2208.03690v1)](https://arxiv.org/abs/2208.03690)

### Mixed Levi signs remove singularities

**Remember:** The Levi form of a smooth real hypersurface restricts a defining function's complex Hessian to tangents v with iv tangent, and has mixed signature when eigenvalues have both signs.

*Rules out counterexamples.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The complex tangent directions of a smooth real hypersurface are the tangent vectors v with iv also tangent. The Levi form at a point is the complex Hessian of a defining function, restricted to these directions. It has mixed signature when it has both a positive and a negative eigenvalue.

**Problem.** Where the Levi form has mixed signature, every distribution satisfying the tangential Cauchy–Riemann equations is locally a smooth function.

**How the definition helps.** The tangential equations confine the possible singular directions of a solution to the conormal line, the covectors vanishing on complex tangents (our own deduction). Changing the sign of the conormal changes the sign of the Levi form, so mixed signature gives each sign a negative eigenvalue (our own). The cited regularity theorem excludes every conormal direction that sees a negative eigenvalue. On the sphere, where the Levi form is definite, the boundary value of 1/(1 − z₁) is a singular solution.

**Paper or page:** [Regularity of infinitesimal automorphisms of involutive structures](https://arxiv.org/abs/2506.24105). It says: “the Levi form in σ has one negative eigenvalue”

**Sources:**

- [Bernhard Lamel and Nicholas Braun Rodrigues, Regularity of infinitesimal automorphisms of involutive structures (arXiv:2506.24105v1)](https://arxiv.org/abs/2506.24105)

### Transversality prevents Levi collapse

**Remember:** A Cauchy–Riemann map between real hypersurfaces sends complex tangents complex-linearly to target ones, and is transverse at a point when some tangent vector maps outside them.

*Rules out counterexamples.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Cauchy–Riemann map between real hypersurfaces has a derivative that carries complex tangents to complex tangents complex-linearly. The map is transverse at a point if its derivative sends some tangent vector there outside the complex tangents of the target.

**Problem.** Suppose the source Levi form is positive definite and the target Levi form is positive semidefinite for suitable defining functions. A twice continuously differentiable Cauchy–Riemann map has injective derivative wherever it is transverse.

**How the definition helps.** Transversality makes the pulled-back target Levi form a nonzero multiple of the source Levi form (our own). The source form is definite, so no nonzero complex tangent vector lies in the kernel of the derivative (our own argument). Transversality also excludes kernel vectors outside the complex tangents. A constant map illustrates failure without transversality.

**Paper or page:** [Regularity of CR maps into uniformly pseudoconvex hypersurfaces and applications to proper holomorphic maps](https://arxiv.org/abs/2302.14016). It says: “Then h is an immersion”

**Sources:**

- [Josef Greilhuber and Bernhard Lamel, Regularity of CR maps into uniformly pseudoconvex hypersurfaces and applications to proper holomorphic maps (arXiv:2302.14016v1)](https://arxiv.org/abs/2302.14016)

### Two-jets determine CR symmetries

**Remember:** A real hypersurface is Levi-nondegenerate when the complex Hessian of a defining function has zero kernel on the complex tangent vectors.

*Rules out counterexamples.* MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real hypersurface is Levi-nondegenerate when the complex Hessian of a defining function, restricted to complex tangent vectors, has zero kernel.

**Problem.** Let two local biholomorphic symmetries of a Levi-nondegenerate real analytic hypersurface in ℂⁿ, n ≥ 2, be defined near a point. They agree near the point if their two-jets there, the values and first and second derivatives, agree.

**How the definition helps.** The two-jet records all freedom left by the Chern–Moser normal coordinates, and their normalization theorem fixes the higher coefficients once it agrees (our own explanation). On the Levi-flat hypersurface Im w = 0 in ℂ², the symmetry (z,w) ↦ (z + z³, w) shares the two-jet of the identity (our own).

**Paper or page:** [New examples of CR submanifolds for the 2-jet determination problem](https://arxiv.org/abs/2506.21221). It says: “is uniquely determined by its 2-jet.”

**Sources:**

- [S. S. Chern and J. K. Moser, Real hypersurfaces in complex manifolds](https://doi.org/10.1007/BF02392146)

### Finite bracket type permits wedge extension

**Remember:** A generic submanifold's tangents span ambient space over ℂ; finite bracket type means complex tangent fields, conjugates, and repeated brackets span its complexified tangent space.

*Rules out counterexamples.* MSC 32V35 (Finite-type conditions on CR manifolds), 32V25. arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real submanifold in complex space is generic when its tangent space spans the ambient space over ℂ at each point. Finite bracket type means that complex tangent fields, their conjugates, and their repeated brackets span the submanifold’s complexified tangent space at the point.

**Problem.** Near a finite bracket type point of a smooth generic submanifold of positive codimension, every smooth solution of the tangential Cauchy–Riemann equations extends holomorphically. The extension occupies a wedge opening along a cone of normal directions.

**How the definition helps.** Bracket generation excludes a free real direction along which solutions could vary arbitrarily, and Tumanov's theorem supplies the wedge extension under it (our own explanation). On Im w = 0, a smooth function of Re w that vanishes for negative and is positive for positive arguments solves the equations. Boundary uniqueness on a half-disc prevents its holomorphic extension into either side.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044). It says: “it is of Bloom-Graham finite type at p”

**Sources:**

- [A. E. Tumanov, Extension of CR Functions into a Wedge from a Manifold of Finite Type](https://doi.org/10.1070/sm1989v064n01abeh003298)

### Finite contact gives a Sobolev gain

**Remember:** The D'Angelo one-type at p is the supremum of ρ∘γ's vanishing order divided by γ − p's over nonconstant holomorphic curves γ through p, and finite type means this supremum is finite.

*Makes the theorem clean to state or prove.* MSC 32V35 (Finite-type conditions on CR manifolds), 32W05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The D'Angelo one-type at a boundary point p, for a defining function ρ, is a supremum over nonconstant holomorphic curves γ through p. Each curve contributes its normalized contact, the vanishing order of ρ∘γ divided by that of γ − p, which is infinite when ρ∘γ ≡ 0. Finite type means this supremum is finite.

**Problem.** Suppose the boundary is pseudoconvex near p, meaning its complex Hessian is nonnegative on complex tangents for a defining function negative inside. Finite one-type at p gives a local subelliptic estimate for the ∂̄-Neumann problem on (0,1)-forms.

**How the definition helps.** Finite one-type caps normalized contact, excluding the arbitrarily flat curves that obstruct any derivative gain (our own comparison). Catlin's theorem then gives the estimate for forms supported near p that satisfy the adjoint boundary condition. It bounds a squared Sobolev norm of positive order by the energies of ∂̄ and its adjoint plus the squared L² norm.

**Paper or page:** [The asymptotic behavior of the Bergman kernel on pseudoconvex model domains](https://arxiv.org/abs/2308.08249). It says: “∂Ωꜰ is of finite type at 0 (i.e., Δ₁(∂Ωꜰ,0) &lt; ∞)”

**Sources:**

- [David Catlin, Subelliptic Estimates for the ∂̄-Neumann Problem on Pseudoconvex Domains (1987)](https://doi.org/10.2307/1971347)

### Finite nondegeneracy rules out divergence

**Remember:** A real analytic hypersurface ρ = 0 in ℂⁿ is finitely nondegenerate at p when the vector ∂ρ/∂zⱼ and finitely many of its repeated antiholomorphic tangent derivatives span ℂⁿ at p.

*Rules out counterexamples.* MSC 32V35 (Finite-type conditions on CR manifolds), 32V05. arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real analytic hypersurface ρ = 0 in ℂⁿ is finitely nondegenerate at a point if finitely many of the following vectors span ℂⁿ there. They are the vector of complex derivatives ∂ρ/∂zⱼ and its repeated derivatives along antiholomorphic tangent fields.

**Problem.** Let an invertible formal power series map fixing zero carry one real analytic hypersurface germ in ℂⁿ to another, as an identity of formal series. If n ≥ 2 and the source is finitely nondegenerate at zero, the map converges.

**How the definition helps.** Finite nondegeneracy supplies independent equations for every target coordinate after differentiation of the mapping identity (our own explanation). The convergence theorem of Baouendi, Ebenfelt, and Rothschild turns this rank condition into an actual holomorphic map. On Im w=0 in ℂ², any invertible divergent series in z alone can replace z while w stays fixed.

**Paper or page:** [Complete normal forms for real hypersurfaces in ℂ³ at 2-nondegenerate points of Levi non-uniform rank zero](https://arxiv.org/abs/2310.11785). It says: “Then every origin-preserving formal equivalence map between M and M′ is biholomorphic.”

**Sources:**

- [M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Parametrization of local biholomorphisms of real analytic hypersurfaces (1997)](https://doi.org/10.4310/ajm.1997.v1.n1.a1)

### Smooth curves can miss infinite type

**Remember:** D'Angelo type at p is the supremum of contact order over multiplicity across nonconstant holomorphic curve germs through p; regular type uses only curves with nonzero derivative.

*Rules out counterexamples.* MSC 32V35 (Finite-type conditions on CR manifolds), 32T25. arXiv math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** The D'Angelo type at a boundary point p is a supremum over nonconstant holomorphic curve germs through p. Each curve contributes its contact order with a local boundary equation divided by its multiplicity, the vanishing order of the curve minus p. Regular type takes the same supremum over curves with nonzero derivative only.

**Problem.** On a smooth bounded pseudoconvex domain, the ∂̄-Neumann problem on (0,1)-forms gains a positive fraction of a derivative locally exactly at finite D’Angelo type points.

**How the definition helps.** Testing singular curves detects contact that regular curves miss, and Catlin's subellipticity theorems tie the all-curve condition to the estimate (our own). At zero, Re w + \|x² − y³\|² = 0 contains the cusp (t³, t², 0), although regular curves have contact at most six (our own). Kamimoto gives an infinite-type example with finite regular type and no single infinitely tangent holomorphic curve.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044v1). It says: “Let n≥2. There exists a smooth pseudoconvex real hypersurface M in ℂⁿ⁺¹ with Δ₁(M,p)=∞ and Δ₁ʳᵉᵍ(M,p)&lt;∞”

**Sources:**

- [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044v1)
- [Catlin, Necessary Conditions for Subellipticity of the ∂̄-Neumann Problem (1983)](https://doi.org/10.2307/2006974)
- [Catlin, Subelliptic Estimates for the ∂̄-Neumann Problem on Pseudoconvex Domains (1987)](https://doi.org/10.2307/1971347)

### Bounded weights with large curvature force compactness

**Remember:** A boundary in ℂⁿ has property P in degree q if every M &gt; 0 admits a smooth \[0,1\]-valued function near it whose complex Hessian has every q-eigenvalue sum ≥ M on the boundary.

*Makes the theorem clean to state or prove.* MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The boundary of a domain in ℂⁿ has property P in degree q if the following holds for each M &gt; 0. Some smooth function near the boundary, valued in \[0,1\], has complex Hessian whose every sum of q eigenvalues is at least M on the boundary.

**Problem.** On a smooth bounded pseudoconvex domain in ℂⁿ, property P makes the ∂̄-Neumann inverse compact in degree q, for 1 ≤ q ≤ n. Pseudoconvexity means the boundary has nonnegative curvature along its complex tangents.

**How the definition helps.** Property P puts arbitrarily large curvature into a boundary estimate while keeping the weight bounded (our own). The weighted ∂̄ estimate gives a small boundary contribution, and interior regularity supplies a compact error (our own).

**Paper or page:** [The Levi q-core and Property (Pq)](https://arxiv.org/abs/2505.17693v1). It says: “and hence the ∂̄-Neumann operator N<sub>q</sub> is compact.”

**Sources:**

- [The Levi q-core and Property (Pq)](https://arxiv.org/abs/2505.17693v1)

### Energy primitives give shift identities

**Remember:** On smooth ω-potentials u with ω + ddᶜu &gt; 0 on a compact Kähler n-manifold, Monge–Ampère energy E satisfies E(0) = 0 with directional derivative ∫ h(ω + ddᶜu)ⁿ in direction h.

*True by definition.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a compact Kähler n-manifold with form ω, a smooth ω-potential is a smooth function u with ω + ddᶜu &gt; 0. The Monge–Ampère energy E is the function on these potentials with E(0) = 0 and derivative ∫ h(ω + ddᶜu)ⁿ at u in direction h.

**Problem.** For a smooth ω-potential τ, take ω + ddᶜτ as the new background form. Then the new energy at each admissible φ equals E(φ + τ) − E(τ).

**How the definition helps.** Both sides vanish at φ = 0 and have the same derivative, because φ + τ has the same corrected Hessian ω + ddᶜτ + ddᶜφ. So they agree on the convex space of potentials (our own). The usual sum of mixed products of forms shows that such an energy exists.

**Paper or page:** [Measures of finite energy in pluripotential theory: a synthetic approach](https://arxiv.org/abs/2307.01697). It says: “\\operatorname{E}<sub>\\omega \_\\tau </sub>(\\varphi )=\\operatorname{E}<sub>\\omega </sub>(\\varphi +\\tau )-\\operatorname{E}\_\\omega (\\tau ).”

**Sources:**

- [Robert Berman, Sébastien Boucksom, Vincent Guedj and Ahmed Zeriahi, A variational approach to complex Monge-Ampère equations](https://doi.org/10.1007/s10240-012-0046-6)

### Full mass prevents vacuous domination

**Remember:** An ω-plurisubharmonic u has full mass when its nonpluripolar Monge–Ampère measure, the increasing limit of (ω + ddᶜ max(u,−j))ⁿ on {u &gt; −j}, has total mass ∫ ωⁿ.

*Rules out counterexamples.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a compact Kähler n-fold with form ω, an ω-plurisubharmonic potential is an upper semicontinuous function u with ω + ddᶜu ≥ 0. Its nonpluripolar Monge–Ampère measure is the increasing limit of (ω + ddᶜ max(u,−j))ⁿ restricted to {u &gt; −j}. The potential has full mass when this measure has the largest possible total mass, ∫ ωⁿ.

**Problem.** For full mass potentials u and v, if u ≤ v almost everywhere for the measure of v, then u ≤ v everywhere.

**How the definition helps.** Full mass stops the measure of v from losing mass to pole sets, so the test is not empty, and the comparison theorem applies. Our own counterexample is on projective space. Take v as the logarithm of the Fubini–Study norm of a hyperplane section, normalized so that ω + ddᶜv is integration over the hyperplane. Its nonpluripolar measure is zero, so u = 0 passes the empty test although u ≤ v fails.

**Paper or page:** [Generalized Monge-Ampère capacities](https://arxiv.org/abs/1402.2497). It says: “If u, v ∈ ℰ(X,ω) such that u ≤ v MA(v)-almost everywhere then u ≤ v on X.”

**Sources:**

- [Vincent Guedj and Ahmed Zeriahi, The weighted Monge–Ampère energy of quasiplurisubharmonic functions, Journal of Functional Analysis 250 (2007), 442–482](https://doi.org/10.1016/j.jfa.2007.04.018)

### Homogeneous geodesics make energy affine

**Remember:** A weak geodesic U on X times an annulus is rotation-invariant with ω + ddᶜU ≥ 0 and (ω + ddᶜU)ⁿ⁺¹ = 0, and Monge–Ampère energy has derivative ∫ h(ω + ddᶜu)ⁿ along h.

*True by definition.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A weak geodesic on a compact Kähler n-manifold X with form ω is a rotation-invariant function U on X times an annulus. Its corrected Hessian ω + ddᶜU is nonnegative, and the top power (ω + ddᶜU)ⁿ⁺¹ is zero. The Monge–Ampère energy is the function of potentials u on X whose derivative in each direction h is ∫ h(ω + ddᶜu)ⁿ.

**Problem.** Along a continuous weak geodesic between bounded potentials, the Monge–Ampère energy is affine in the logarithm of the annulus radius.

**How the definition helps.** The complex Hessian of the energy along the annulus is the integral over X of (ω + ddᶜU)ⁿ⁺¹ (our own). A geodesic makes this measure zero, so the energy is harmonic on the annulus (our own). Rotation invariance then makes it affine in log radius (our own). The work lies in this Hessian formula for bounded continuous potentials.

**nLab:** [Kähler potential](https://ncatlab.org/nlab/show/K%C3%A4hler+potential). It says: “On a Kähler manifold the Kähler form ω can locally be written as ω = √−1 ∂∂̄K”

**Paper or page:** [Geometry and Topology of the space of plurisubharmonic functions](https://arxiv.org/abs/1703.05556). It says: “Let (Φₛ)₀≤ₛ≤₁ be a continuous geodesic. Then s ↦ E(Φₛ) is affine.”

**Sources:**

- [Robert Berman, Sébastien Boucksom, Vincent Guedj and Ahmed Zeriahi, A variational approach to complex Monge-Ampère equations](https://doi.org/10.1007/s10240-012-0046-6)

### Mass bounds extend Monge–Ampère

**Remember:** On a bounded hyperconvex domain, Cegrell’s class holds plurisubharmonic u ≤ 0 locally equal to decreasing limits of bounded zero-boundary test functions with uniformly bounded mass.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded hyperconvex domain is one with a negative continuous plurisubharmonic exhaustion. On it, a test function is a bounded plurisubharmonic function with zero boundary values and finite total Monge–Ampère mass. Cegrell’s class consists of the nonpositive plurisubharmonic functions that are, near each point, decreasing limits of test functions with uniformly bounded mass.

**Problem.** For a function in Cegrell’s class, the approximating test functions define a unique local Monge–Ampère measure. Their measures converge to it when integrated against continuous functions supported on compact subsets of the neighborhood.

**How the definition helps.** The mass bound lets the measures of the approximations have a limit even where the function is −∞. In our own account, bounded mass gives weak limits along subsequences. Cegrell’s comparison estimates show that every allowed approximation gives the same limit.

**Paper or page:** [Singularity invariants of plurisubharmonic functions and complex spaces](https://arxiv.org/abs/2304.02238). It says: “is in the Cegrell’s class ℰ.”

**Sources:**

- [Urban Cegrell, The general definition of the complex Monge–Ampère operator, Annales de l’Institut Fourier 54 (2004), 159–179](https://archive.numdam.org/articles/10.5802/aif.2014/)

### Obstacle envelopes concentrate mass

**Remember:** The envelope of continuous h is the upper semicontinuous regularization of the supremum of θ-potentials below h, where a θ-potential becomes plurisubharmonic plus a local θ-potential.

*Makes the theorem clean to state or prove.* MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A θ-potential on a compact Kähler manifold with form θ is a function that becomes plurisubharmonic after adding a local potential of θ. The envelope of a continuous function h is the upper semicontinuous regularization of the supremum of all θ-potentials lying below h.

**Problem.** The envelope’s Monge–Ampère measure, the top power of its corrected complex Hessian, assigns zero mass to the open set where the envelope lies below h.

**How the definition helps.** Where the envelope lies strictly below h, a small local increase would still stay below h, so the envelope is locally maximal there (our own explanation). The Bedford–Taylor characterization says a locally bounded maximal potential has zero Monge–Ampère measure.

**Paper or page:** [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339). It says: “Then Pθ(h) ≤ h outside a pluripolar set and ∫\_{ {Pθ(h)&lt;h} } (θ + ddᶜPθ(h))ⁿ = 0.”

**Sources:**

- [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339)

### Plurifine locality handles maxima

**Remember:** The plurifine topology is the coarsest making every plurisubharmonic function continuous with −∞ allowed, and a θ-potential becomes plurisubharmonic after adding a local θ-potential.

*True by definition.* MSC 32W20 (Complex Monge-Ampère operators), 32U05. arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The plurifine topology is the coarsest topology that makes every plurisubharmonic function continuous, allowing the value −∞. A θ-potential is a function that becomes plurisubharmonic after adding a local potential of θ.

**Problem.** For θ-potentials u and v, the nonpluripolar Monge–Ampère measures of u and of max(u,v) agree on the set where u &gt; v.

**How the definition helps.** The nonpluripolar measure is local in the plurifine topology, and u equals max(u,v) on the plurifine open set {u &gt; v} (our own argument). Ordinary open sets do not work, because {u &gt; v} need not be open in the usual topology.

**Paper or page:** [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339). It says: “𝟙{u &gt; v} (θ + ddᶜu)ⁿ = 𝟙{u &gt; v} (θ + ddᶜ max(u,v))ⁿ.”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)
- [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339)
