### Wirtinger operators collapse Cauchy–Riemann equations to ∂̄f = 0

**Remember:** Rewriting real partials as ∂/∂z<sub>j</sub> and ∂/∂z̄<sub>j</sub> turns the entire Cauchy–Riemann system into ∂f/∂z̄<sub>j</sub> = 0 for every j.

*True by definition.* Rank \#1499. MSC 32A10 (Holomorphic functions of several complex variables). arXiv math.CV. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For z<sub>j</sub> = x<sub>j</sub> + i y<sub>j</sub> on ℂⁿ, the Wirtinger derivatives are ∂/∂z<sub>j</sub> = (1/2)(∂/∂x<sub>j</sub> − i ∂/∂y<sub>j</sub>) and ∂/∂z̄<sub>j</sub> = (1/2)(∂/∂x<sub>j</sub> + i ∂/∂y<sub>j</sub>). They treat z<sub>j</sub> and z̄<sub>j</sub> as formally independent coordinates satisfying the ordinary product and chain rules.

**Problem.** A continuously differentiable function f on an open subset of ℂⁿ is holomorphic if and only if ∂f/∂z̄<sub>j</sub> = 0 for all j = 1, …, n, and its differential splits cleanly as df = ∂f + ∂̄f.

**How the definition helps.** Splitting df into complex-linear (dz<sub>j</sub>) and conjugate-linear (dz̄<sub>j</sub>) parts makes complex differentiability literally the vanishing of the dz̄<sub>j</sub> coefficients (our own). All real-variable algebraic identities—Leibniz rule, chain rule, and Stokes's theorem—transfer immediately into Dolbeault calculus.

**Wikipedia:** [Wirtinger derivatives](https://en.wikipedia.org/wiki/Wirtinger_derivatives). It says: “Wirtinger derivatives … are partial differential operators of the first order which behave in a very similar manner to the ordinary derivatives with respect to one real variable, when applied to holomorphic functions, antiholomorphic functions or simply differentiable functions on complex domains.”

**Sources:**

- R. M. Range, Holomorphic Functions and Integral Representations in Several Complex Variables (1986)

### Connected domains force locally agreeing holomorphic maps to match

**Remember:** Connectedness forces the clopen set where all Taylor derivatives vanish to cover the entire domain.

*Rules out counterexamples.* Rank \#3512. MSC 32A10 (Holomorphic functions of several complex variables), 32A05. arXiv math.CV. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A domain in ℂⁿ is a nonempty open connected subset. Two holomorphic functions f, g on a domain agree to infinite order at a point a if every partial derivative ∂<sup>α</sup>(f − g)(a) vanishes.

**Problem.** By the identity theorem, two holomorphic functions on a connected domain in ℂⁿ that agree on a nonempty open subset must coincide on the entire domain.

**How the definition helps.** Power-series expansion makes the set E where all partial derivatives of f − g vanish open, while continuity of each partial derivative makes E closed (our own). Requiring connectedness rules out disconnected domains where f − g is zero on one component and nonzero on another, forcing E to be everything.

**Wikipedia:** [Identity theorem](https://en.wikipedia.org/wiki/Identity_theorem). It says: “Thus an analytic function is completely determined by its values on a single open neighborhood in D … The connectedness assumption on the domain D is necessary.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)

### Local uniform bounds force precompactness of holomorphic families

**Remember:** Local uniform bounds control gradients via Cauchy estimates, making bounded holomorphic families normal.

*Makes the theorem clean to state or prove.* Rank \#2632. MSC 32A19 (Normal families of holomorphic functions, mappings of several complex variables, and related topics (taut manifolds etc.)), 32A10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family ℱ of holomorphic functions on a domain Ω ⊂ ℂⁿ is normal if every sequence in ℱ has a subsequence converging uniformly on every compact subset of Ω (or diverging uniformly to ∞).

**Problem.** By Montel's theorem, every locally uniformly bounded family of holomorphic functions on a domain Ω ⊂ ℂⁿ is a normal family.

**How the definition helps.** Polydisc Cauchy integral estimates convert a uniform bound on a compact neighborhood directly into a uniform bound on all first partial derivatives, yielding equicontinuity on every compact set (our own). Arzelà–Ascoli then extracts a locally uniformly convergent subsequence, whose limit is holomorphic by Morera/Cauchy.

**Wikipedia:** [Montel's theorem](https://en.wikipedia.org/wiki/Montel%27s_theorem). It says: “Montel's theorem refers to one of two theorems about families of holomorphic functions. These are named after French mathematician Paul Montel, and give conditions under which a family of holomorphic functions is normal.”

**Sources:**

- R. Narasimhan, Several Complex Variables (1971)

### Homogenization makes projective polynomial roots equal degree products

**Remember:** Completing ℂⁿ to projective space ℙⁿ catches roots at infinity so n transverse hypersurfaces meet in d<sub>1</sub>⋯d<sub>n</sub> points.

*Rules out counterexamples.* Rank \#1777. MSC 32A08 (Polynomials and rational functions of several complex variables), 14N10. arXiv math.AG, math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The homogenization of a degree-d polynomial f(z<sub>1</sub>, …, z<sub>n</sub>) is the degree-d homogeneous polynomial F(z<sub>0</sub>, …, z<sub>n</sub>) = z<sub>0</sub><sup>d</sup> f(z<sub>1</sub>/z<sub>0</sub>, …, z<sub>n</sub>/z<sub>0</sub>), whose zero locus lives in complex projective space ℙⁿ.

**Problem.** By Bézout's theorem, n homogeneous polynomials of degrees d<sub>1</sub>, …, d<sub>n</sub> in n + 1 complex variables that have finitely many common zeros in ℙⁿ have exactly d<sub>1</sub> d<sub>2</sub> ⋯ d<sub>n</sub> common zeros counted with multiplicity.

**How the definition helps.** Passing to homogeneous polynomials on compact ℙⁿ prevents roots from escaping to infinity when coefficients deform continuously, so any system deforms to a product of generic linear forms whose root count is obviously d<sub>1</sub>⋯d<sub>n</sub> (our own). The hard work goes into defining intersection multiplicities and proving their invariance under deformation.

**Wikipedia:** [Bézout's theorem](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_theorem). It says: “if N is the number of common points over an algebraically closed field of n projective hypersurfaces defined by homogeneous polynomials in n + 1 indeterminates, then N is either infinite, or equals the product of the degrees of the polynomials.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### Simple connectivity keeps analytic continuation along paths unique

**Remember:** Forbidding non-contractible loops lets homotopies deform paths step by step, so analytic continuation never splits branches.

*Rules out counterexamples.* Rank \#6112. MSC 32A12 (Multifunctions of several complex variables), 32D15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An analytic continuation of a holomorphic germ along a curve γ is a continuous family of convergent power-series germs along γ agreeing on overlaps. A domain is simply connected if every two paths with the same endpoints are homotopic inside it.

**Problem.** By the monodromy theorem, if a holomorphic germ extends analytically along every curve in a simply connected domain in ℂⁿ, the resulting values depend only on endpoints and define a single-valued holomorphic function.

**How the definition helps.** Covering a homotopy rectangle by finitely many tiny polydiscs shows that nearby paths produce identical terminal germs by the identity theorem (our own). Simple connectivity excludes loops around branch loci like z = 0 for log z, where continuation changes sheets.

**Wikipedia:** [Monodromy theorem](https://en.wikipedia.org/wiki/Monodromy_theorem). It says: “The monodromy theorem gives sufficient conditions for analytic continuation to give the same value at a given point regardless of the curve used to get there, so that the resulting extended analytic function is well-defined and single-valued.”

**Sources:**

- L. Ahlfors, Complex Analysis (1979)
- R. C. Gunning, Introduction to Holomorphic Functions of Several Variables (1990)

### Polydiscs iterate one-variable Cauchy integrals

**Remember:** A polydisc is a product of discs, letting 1D Cauchy integrals iterate into multi-variable Taylor series.

*Makes the theorem clean to state or prove.* Rank \#7485. MSC 32A10 (Holomorphic functions of several complex variables), 32A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An open polydisc in ℂⁿ is a Cartesian product D(z₁, r₁) × ⋯ × D(zₙ, rₙ) of open discs in the complex plane. Its distinguished boundary is the product of the boundary circles.

**Problem.** Every function holomorphic in each variable and continuous on a closed polydisc is given inside by an iterated Cauchy integral over the boundary torus, and therefore expands locally as a convergent power series.

**How the definition helps.** Because the polydisc is a Cartesian product of discs, applying the one-variable Cauchy integral formula one coordinate at a time immediately gives an n-fold integral with a product Cauchy kernel (our own). Expanding each factor 1/(ζⱼ − zⱼ) as a geometric series yields the multivariate Taylor series and identity theorem at once (our own).

**Wikipedia:** [Polydisc](https://en.wikipedia.org/wiki/Polydisc). It says: “a polydisc is a Cartesian product of discs. More specifically, if we denote by D(z,r) the open disc of center z and radius r in the complex plane, then an open polydisc is a set of the form D(z₁,r₁)×⋯×D(zₙ,rₙ).”

**Sources:**

- Lars Hörmander, An Introduction to Complex Analysis in Several Variables (1966)
- Steven G. Krantz, Function Theory of Several Complex Variables (1982)

### Separate holomorphicity forces joint analyticity

**Remember:** Being holomorphic in each variable separately already forces joint continuity and holomorphicity on ℂⁿ.

*Makes the theorem clean to state or prove.* Rank \#4124. MSC 32A10 (Holomorphic functions of several complex variables). arXiv math.CV. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on an open set in ℂⁿ is separately holomorphic if holding any n − 1 coordinates fixed leaves a holomorphic function of the remaining single complex variable.

**Problem.** Hartogs's theorem: every separately holomorphic function on an open subset of ℂⁿ is automatically continuous and jointly holomorphic, with a local multivariate Taylor expansion.

**How the definition helps.** Once continuity is established, Osgood's lemma applies the iterated Cauchy integral formula on polydiscs to prove joint holomorphicity immediately (our own). The hard work moves to a Baire-category and subharmonicity argument showing separate holomorphicity rules out unbounded oscillation, in sharp contrast to real differentiability (our own).

**Wikipedia:** [Hartogs's theorem on separate holomorphicity](https://en.wikipedia.org/wiki/Hartogs%27s_theorem_on_separate_holomorphicity). It says: “if F: ℂⁿ → ℂ is a function which is analytic in each variable zᵢ, 1 ≤ i ≤ n, while the other variables are held constant, then F is a continuous function. A corollary is that the function F is then in fact an analytic function in the n-variable sense”

**Sources:**

- Friedrich Hartogs, Zur Theorie der analytischen Funktionen mehrerer unabhängiger Veränderlichen (1906)

### Uniform limits of zero-free holomorphic maps stay zero-free

**Remember:** Local uniform limits preserve 1D winding numbers, so zero-free holomorphic sequences cannot create isolated zeros.

*Rules out counterexamples.* Rank \#7536. MSC 32A60 (Zero sets of holomorphic functions of several complex variables), 32A10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence of holomorphic functions {f<sub>k</sub>} on a connected domain Ω ⊂ ℂⁿ converges compactly (locally uniformly) to f if sup<sub>K</sub> \|f<sub>k</sub> − f\| → 0 on every compact subset K ⊂ Ω.

**Problem.** By Hurwitz's theorem, if nonvanishing holomorphic functions f<sub>k</sub> on a connected domain Ω ⊂ ℂⁿ converge locally uniformly to f, then f is either identically zero or nowhere vanishing on Ω.

**How the definition helps.** If f were neither identically zero nor zero-free, picking a complex line through a zero of f where f is not identically zero reduces to one complex variable, where Rouché's theorem forces f<sub>k</sub> to have nearby zeros for large k (our own). Thus the set of zero-free holomorphic functions is closed outside {0}.

**Wikipedia:** [Hurwitz's theorem (complex analysis)](https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28complex_analysis%29). It says: “Hurwitz's theorem is a theorem associating the zeroes of a sequence of holomorphic, compact locally uniformly convergent functions with that of their corresponding limit.”

**Sources:**

- R. Narasimhan, Several Complex Variables (1971)

### Local quotients make meromorphic functions a field

**Remember:** Defining meromorphic functions as compatible local fractions f/g makes them a field on connected manifolds.

*True by definition.* Rank \#1162. MSC 32A20 (Meromorphic functions of several complex variables), 32H04. arXiv math.CV. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A meromorphic function is given near each point by a fraction f/g of holomorphic functions, with g not identically zero on any connected neighborhood. Two fractions agree when f₁g₂ = f₂g₁, and the local fractions must agree on overlaps.

**Problem.** The meromorphic functions on a connected complex manifold form a field.

**How the definition helps.** Fractions add, multiply and invert as usual, so the meromorphic functions form a field once nonzero ones have local inverses (our own proof). On a connected manifold the identity theorem keeps the numerator of a nonzero function from vanishing identically near any point, so g/f is a valid fraction. Requiring a map to the Riemann sphere instead would exclude z₁/z₂ at the origin.

**Wikipedia:** [Meromorphic function](https://en.wikipedia.org/wiki/Meromorphic_function). It says: “In several complex variables, a meromorphic function is defined to be locally a quotient of two holomorphic functions.”

**Sources:** none listed.

### Fourier modes extract Laurent series on Reinhardt domains

**Remember:** Torus Fourier averages of holomorphic functions are radius-independent and give all Laurent coefficients.

*Makes the theorem clean to state or prove.* Rank \#9244. MSC 32A05 (Power series, series of functions of several complex variables), 32Q02. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic on a connected domain in (ℂ ∖ {0})ⁿ that is invariant under rotating each coordinate separately, and let α ∈ ℤⁿ. The scaled Fourier coefficient on the torus of radii r is the average over θ of f(r₁exp(iθ₁),…,rₙexp(iθₙ))·exp(−iα·θ), divided by r₁<sup>α₁⋯rₙ^αₙ</sup>.

**Problem.** For a holomorphic function on this domain, the scaled Fourier coefficient is independent of the chosen radii. It equals the corresponding coefficient of the Laurent series, which permits negative integer powers.

**How the definition helps.** On a torus, the Laurent monomial with exponent β has only the angular frequency β, with amplitude its coefficient times r<sup>β</sup> (our own explanation). So the scaled coefficient picks out exactly the coefficient with β = α, at every radius. Convergence of the Laurent series on compact sets justifies integrating term by term.

**Paper or page:** [Power series as Fourier series](https://arxiv.org/abs/2107.04201v2). It says: “there is a continuous linear functional aα : 𝒪(Ω) → ℂ such that the Fourier series of a T ∈ 𝒪(Ω) is of the form”

**Sources:**

- [Debraj Chakrabarti and Anirban Dawn, Power series as Fourier series (2021 preprint)](https://arxiv.org/abs/2107.04201v2)

### Graph subsets turn multivalued analytic branches into one object

**Remember:** Replacing a branched multi-valued rule with its graph Γ<sub>f</sub> ⊂ X × Y avoids branch cuts and keeps continuation canonical.

*Makes the theorem clean to state or prove.* Rank \#8348. MSC 32A12 (Multifunctions of several complex variables), 32A10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A multivalued function (or multifunction) f : X → Y is defined by its graph Γ<sub>f</sub> ⊆ X × Y, assigning to each x ∈ X the fiber f(x) = {y ∈ Y : (x, y) ∈ Γ<sub>f</sub>}. In several complex variables, analytic multifunctions have analytic or pseudoconcave graphs.

**Problem.** Viewing multi-valued analytic continuations and algebraic correspondences via their graphs or sheaf of germs replaces arbitrary branch cuts with a single globally coherent geometric object.

**How the definition helps.** By lifting from a single-valued map to the subset Γ<sub>f</sub> ⊂ X × Y, multiple sheets live side by side without artificial discontinuities across branch cuts (our own). Analytic continuation then tracks connected components of the étale space of germs rather than trying to force a global single-valued formula.

**Wikipedia:** [Multivalued function](https://en.wikipedia.org/wiki/Multivalued_function), [Analytic continuation](https://en.wikipedia.org/wiki/Analytic_continuation). It says: “A multivalued function of sets f : X → Y is a subset Γ<sub>f</sub> ⊆ X×Y. Write f(x) for the set of those y ∈ Y with (x,y) ∈ Γ<sub>f</sub>.”

**Sources:**

- Z. Słodkowski, Analytic set-valued functions and spectra, Math. Ann. (1981)

### Weierstrass preparation turns germs into finite covers

**Remember:** Factoring a regular germ into a unit times a monic Weierstrass polynomial makes its zero projection finite.

*Makes the theorem clean to state or prove.* Rank \#2176. MSC 32B05 (Analytic algebras and generalizations, preparation theorems). arXiv math.CV, math.AG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A germ f is regular of order d in w when f(0,…,0,w) has a zero of order d at w = 0. A Weierstrass polynomial of degree d is monic in w, with holomorphic lower coefficients that vanish at the base origin.

**Problem.** Near the origin, the zeros of a germ regular of positive order d in w project finitely onto the other coordinates. Each fiber contains d roots counted with multiplicity.

**How the definition helps.** Weierstrass preparation writes f as a Weierstrass polynomial of degree d times a function without zeros, so both have the same zeros (our own explanation). A monic polynomial of degree d has exactly d roots in each fiber, counted with multiplicity. After shrinking the base, all d roots stay in a small disk, so the projection has compact preimages of compact sets.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “Then there is a neighborhood of origin such that f is uniquely representable in the form f = P · h where P is a Weierstrass polynomial of degree d of w and h(0) ≠ 0.”

**Sources:** none listed.

### Holomorphic atlases make complex manifolds carry intrinsic ∂̄ calculus

**Remember:** Holomorphic transition maps preserve (p,q)-forms and ∂̄ across overlaps, making complex geometry coordinate-free.

*True by definition.* Rank \#211. MSC 32C25 (Analytic subsets and submanifolds), 32Q15. arXiv math.CV, math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complex manifold of dimension n is a manifold covered by open charts into ℂⁿ whose transition maps are biholomorphic. A complex submanifold is locally cut out by the vanishing of n − k holomorphic chart coordinates.

**Problem.** Every complex manifold carries a canonical orientation, a well-defined splitting of complex differential forms into (p, q)-types, and a globally defined exterior operator ∂̄ satisfying ∂̄² = 0.

**How the definition helps.** Because the Jacobian of a holomorphic transition map is complex-linear, it preserves dz<sub>j</sub> spans and dz̄<sub>j</sub> spans separately and has strictly positive real determinant \|det J\_ℂ\|² &gt; 0 (our own). Thus orientation, (p, q)-bidegree, and ∂̄ descend globally from local ℂⁿ charts with zero extra structure.

**Wikipedia:** [Complex manifold](https://en.wikipedia.org/wiki/Complex_manifold). It says: “a complex manifold or a complex analytic manifold is a manifold with a complex structure, that is an atlas of charts to the open unit ball in the complex coordinate space ℂⁿ, such that the transition maps are holomorphic.”

**Sources:**

- D. Huybrechts, Complex Geometry: An Introduction (2005)

### Cotangent quotients define Zariski tangent spaces at singularities

**Remember:** Defining T<sub>p</sub> X = (𝔪<sub>p</sub>/𝔪<sub>p</sub>²)\* works identically at singular points and equals the minimal local embedding dimension in ℂ<sup>N</sup>.

*True by definition.* Rank \#2077. MSC 32C15 (Complex spaces), 14B05. arXiv math.AG, math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** At a point p of a complex analytic space X with local ring (𝒪<sub>X,p</sub>, 𝔪<sub>p</sub>), the Zariski tangent space is the dual vector space T<sub>p</sub> X = Hom\_ℂ(𝔪<sub>p</sub>/𝔪<sub>p</sub>², ℂ), equivalently the space of ℂ-derivations 𝒪<sub>X,p</sub> → ℂ.

**Problem.** The dimension of T<sub>p</sub> X equals the smallest N for which (X, p) embeds locally as an analytic subspace of ℂ<sup>N</sup>, and p is a smooth point if and only if dim T<sub>p</sub> X equals the local dimension of X.

**How the definition helps.** Killing 𝔪<sub>p</sub>² linearizes every holomorphic germ to its first-order Taylor jet without needing smooth charts, so Nakayama's lemma matches a basis of 𝔪<sub>p</sub>/𝔪<sub>p</sub>² with a minimal generating set of local coordinates in ℂ<sup>N</sup> (our own). Smoothness then becomes the simple equality dim T<sub>p</sub> X = dim<sub>p</sub> X.

**Wikipedia:** [Zariski tangent space](https://en.wikipedia.org/wiki/Zariski_tangent_space). It says: “the Zariski tangent space is a construction that defines a tangent space at a point P on an algebraic variety V (and more generally). It does not use differential calculus, being based directly on abstract algebra.”

**Sources:**

- G. Fischer, Complex Analytic Geometry (1976)

### Domains of holomorphy exclude compact holes

**Remember:** A domain of holomorphy has no common extension patch, so Hartogs's extension immediately forbids compact holes.

*Rules out counterexamples.* Rank \#791. MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain of holomorphy has no common extension patch. Such a patch is a connected open set U, not inside the domain, with a fixed nonempty open part inside the domain. Every holomorphic function on the domain extends from that part to U.

**Problem.** In ℂⁿ with n ≥ 2, deleting a nonempty compact subset from a domain never leaves a domain of holomorphy if the remainder is connected.

**How the definition helps.** By Hartogs’s extension theorem, every holomorphic function on the remainder extends to the original domain. So a small ball around a boundary point of the hole is a common extension patch, which the definition forbids (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “any function holomorphic on U ∖ K can be analytically continued to U”

**Sources:** none listed.

### Local boundedness removes singularities across analytic sets

**Remember:** Requiring local boundedness near an analytic subset A excludes poles, letting Cauchy integrals erase A instantly.

*Rules out counterexamples.* Rank \#2673. MSC 32D20 (Removable singularities in several complex variables), 32A10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let A be a proper closed analytic subset of a domain U ⊂ ℂⁿ. A holomorphic function f on U ∖ A has a removable singularity along A if f extends to a holomorphic function on all of U.

**Problem.** Riemann's removable singularity theorem in several complex variables states that every holomorphic function on U ∖ A that is locally bounded near A extends uniquely to a holomorphic function on U.

**How the definition helps.** Local boundedness excludes polar and essential blowup on every generic complex line meeting A in isolated points, so the one-variable Cauchy integral formula extends f slicewise and then jointly by Hartogs or Weierstrass preparation (our own). The hard work in higher dimensions is verifying holomorphicity across the singular locus of A by induction on dimension.

**Wikipedia:** [Removable singularity](https://en.wikipedia.org/wiki/Removable_singularity). It says: “Formally, if U⊂ℂ is an open subset of the complex plane ℂ, a∈U a point of U, and f:U∖{a}→ℂ is a holomorphic function, then a is called a removable singularity for f if there exists a holomorphic function g:U→ℂ which coincides with f on U∖{a}.”

**Sources:**

- R. C. Gunning and H. Rossi, Analytic Functions of Several Complex Variables (1965)

### Fatou–Julia splitting separates normal from chaotic iteration

**Remember:** Defining the Fatou set as the largest open domain of normality cleanly isolates chaos onto its complement J(f).

*True by definition.* Rank \#417. MSC 32H50 (Iteration of holomorphic maps, fixed points of holomorphic maps and related problems for several complex variables), 37F10. arXiv math.DS, math.CV. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a holomorphic endomorphism f: X → X of a compact complex manifold (such as ℙᵏ), the Fatou set F(f) is the maximal open set on which the family of iterates {fⁿ} is normal, and the Julia set J(f) = X ∖ F(f) is its complement.

**Problem.** The Fatou–Julia decomposition is completely invariant under f, and for degree d ≥ 2 endomorphisms of ℙᵏ, J(f) equals the support of the Green (1,1)-current T = lim d⁻ⁿ (fⁿ)\*ω.

**How the definition helps.** Defining F(f) by local normality makes complete invariance f⁻¹(F) = F immediate and links the complement J(f) directly to points where the pullbacks of the Fubini–Study form fail to vanish in the limit (our own). The hard work is classifying invariant Fatou components and proving equidistribution of preimages toward the equilibrium measure Tᵏ.

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “In complex dynamics, the Julia set and the Fatou set are two complementary sets (Julia "laces" and Fatou "dusts") defined from a function. Informally, the Fatou set of the function consists of values with the property that all nearby values behave similarly under repeated iteration of the function.”

**Sources:**

- N. Sibony, Dynamique des applications rationnelles de P<sup>k</sup> (1999)

### Automorphism dimensions separate balls from polydiscs

**Remember:** Comparing isotropy Lie groups SU(n,1) vs Aut(𝔻)ⁿ proves balls and polydiscs are never biholomorphic for n ≥ 2.

*True by definition.* Rank \#3093. MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32M05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In ℂⁿ, the open unit ball is Bⁿ = {z : ∑\|z<sub>k</sub>\|² &lt; 1} and the open unit polydisc is 𝔻ⁿ = {z : max<sub>k</sub> \|z<sub>k</sub>\| &lt; 1}. The automorphism group Aut(Ω) is the group of all biholomorphisms Ω → Ω.

**Problem.** Poincaré's theorem (1907) proves that for n ≥ 2, the unit ball Bⁿ and the unit polydisc 𝔻ⁿ are not biholomorphic, showing that the Riemann mapping theorem fails in several complex variables.

**How the definition helps.** Because any biholomorphism conjugates automorphism groups, comparing their real Lie group dimensions—dim Aut(Bⁿ) = n² + 2n versus dim Aut(𝔻ⁿ) = 3n—immediately distinguishes Bⁿ from 𝔻ⁿ whenever n ≥ 2 (our own). The hard work is classifying all automorphisms fixing the origin via Cartan's uniqueness theorem.

**Wikipedia:** [Polydisc](https://en.wikipedia.org/wiki/Polydisc). It says: “When n&gt;1, open balls and open polydiscs are not biholomorphically equivalent, that is, there is no biholomorphic mapping between the two. This was proven by Poincaré in 1907 by showing that their automorphism groups have different dimensions as Lie groups.”

**Sources:**

- H. Poincaré, Les fonctions analytiques de deux variables et la représentation conforme (1907)

### Bijective holomorphic maps have automatic holomorphic inverses

**Remember:** In ℂⁿ, injectivity of a holomorphic map already forces nonvanishing Jacobian, making its inverse holomorphic.

*True by definition.* Rank \#3017. MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32A10, 32M17. arXiv math.CV. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A biholomorphism between open sets U, V ⊂ ℂⁿ is a bijective holomorphic map f: U → V whose inverse f⁻¹: V → U is also holomorphic.

**Problem.** Osgood's theorem states that every injective holomorphic map f: U → ℂⁿ has everywhere nonvanishing complex Jacobian determinant and is automatically a biholomorphism onto an open set.

**How the definition helps.** Unlike smooth maps such as x ↦ x³, holomorphic injectivity forbids critical points because any zero of det(df) would create multi-sheeted branching; the inverse function theorem then makes f⁻¹ holomorphic automatically (our own). The hard work is proving by induction on dimension and Weierstrass preparation that det(df) cannot vanish anywhere.

**Wikipedia:** [Biholomorphism](https://en.wikipedia.org/wiki/Biholomorphism). It says: “In the mathematical theory of functions of one or more complex variables, and also in complex algebraic geometry, a biholomorphism or biholomorphic function is a bijective holomorphic function whose inverse is also holomorphic. Note that the last condition is redundant: the inverse of a bijective holomorphic function is always holomorphic.”

**Sources:**

- S. G. Krantz, Function Theory of Several Complex Variables (2001)

### Prime-end geometry extends conformal maps to Jordan boundaries

**Remember:** Compactifying a domain by cross-cut prime ends makes biholomorphic maps extend continuously to Jordan boundaries.

*Makes the theorem clean to state or prove.* Rank \#3530. MSC 32H40 (Boundary regularity of mappings in several complex variables), 30C35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A prime end of a simply connected domain is an equivalence class of nested cross-cuts shrinking to the boundary; for a Jordan domain, prime ends correspond bijectively to topological boundary points.

**Problem.** Carathéodory's theorem states that any biholomorphism from the unit disc onto a Jordan domain extends to a homeomorphism of their closures (the prototype for higher-dimensional boundary-regularity theorems).

**How the definition helps.** Encoding boundary approach via conformal invariants (cross-cut extremal length) makes biholomorphisms automatically induce bijections on prime ends, which coincide with points on Jordan curves (our own). The hard work is proving the length–area estimate that forces images of shrinking concentric arcs to have vanishing diameter.

**Wikipedia:** [Carathéodory's theorem (conformal mapping)](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_theorem_%28conformal_mapping%29). It says: “The theorem, published by Carathéodory in 1913, states that any conformal mapping sending the unit disk to some region in the complex plane bounded by a Jordan curve extends continuously to a homeomorphism from the unit circle onto the Jordan curve.”

**Sources:**

- C. Pommerenke, Boundary Behaviour of Conformal Maps (1992)

### Tautological bundles classify vector bundles and generate projective Picard groups

**Remember:** Placing each subspace W over itself on a Grassmannian builds a universal bundle whose dual 𝒪(1) generates Pic(ℙⁿ).

*True by definition.* Rank \#2340. MSC 32L05 (Holomorphic bundles and generalizations), 14F06. arXiv math.AG, math.CV. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Over a Grassmannian of k-planes in V, the tautological bundle attaches the subspace W itself as the fiber over the point W. Over ℙⁿ this is the tautological line bundle 𝒪(−1), dual to the hyperplane bundle 𝒪(1).

**Problem.** Every globally generated vector bundle pulls back from a tautological bundle on a Grassmannian, and 𝒪(−1) and 𝒪(1) generate the Picard group of ℙⁿ with H⁰(ℙⁿ, 𝒪(d)) equal to degree-d homogeneous polynomials.

**How the definition helps.** Defining the fiber at W to be W itself makes evaluation of global sections canonical: a map to a Grassmannian pulls back the tautological quotient directly, and restricting linear forms on ℂ<sup>n+1</sup> to each line defines sections of 𝒪(1) (our own). The hard work in topology and algebraic geometry is computing the resulting universal Chern classes and proving cohomology vanishing for 𝒪(d) (our own).

**Wikipedia:** [Tautological bundle](https://en.wikipedia.org/wiki/Tautological_bundle). It says: “for a Grassmannian of k-dimensional subspaces of V, given a point in the Grassmannian corresponding to a k-dimensional vector subspace W⊆V, the fiber over W is the subspace W itself. In the case of projective space the tautological bundle is known as the tautological line bundle. The tautological line bundle and the hyperplane bundle are exactly the two generators of the Picard group of the projective space.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Hensel's lemma lifts simple residual roots uniquely to p-adic roots

**Remember:** Demanding f'(a) ≢ 0 mod p lets ultrametric Newton iteration contract strictly, lifting a residual root uniquely to ℤ<sub>p</sub>.

*Rules out counterexamples.* Rank \#342. MSC 32P05 (Non-Archimedean analysis), 11S05, 13J10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Over a complete discrete valuation ring like ℤ<sub>p</sub>, a residual root a₀ of f ∈ ℤ<sub>p</sub>\[x\] modulo p is simple if f'(a₀) is a unit modulo p (more generally, \|f(a₀)\| &lt; \|f'(a₀)\|²).

**Problem.** By Hensel's lemma, every simple root (or coprime factorization) of a polynomial modulo p lifts uniquely to a root (or factorization) over ℤ<sub>p</sub>.

**How the definition helps.** Nonvanishing of f'(a₀) mod p makes the Newton step a<sub>n+1</sub> = a<sub>n</sub> − f(a<sub>n</sub>)/f'(a<sub>n</sub>) well-defined and squares the residual error \|f(a<sub>n</sub>)\| at each step, converging automatically in the complete ultrametric (our own). Multivariate and singular-Jacobian extensions require finer Jacobian-ideal estimates (our own).

**Wikipedia:** [Hensel's lemma](https://en.wikipedia.org/wiki/Hensel%27s_lemma). It says: “In mathematics, Hensel's lemma, also known as Hensel's lifting lemma, named after Kurt Hensel, is a result in modular arithmetic, stating that if a univariate polynomial has a simple root modulo a prime number p, then this root can be lifted to a unique root modulo any higher power of p.”

**Sources:**

- Serre, Local Fields (1979)

### Ultrametric norms make p-adic series converge iff their terms vanish

**Remember:** In a complete non-Archimedean field, the strong triangle inequality makes ∑ a<sub>n</sub> converge iff a<sub>n</sub> → 0.

*True by definition.* Rank \#989. MSC 32P05 (Non-Archimedean analysis), 11S80, 46S10. arXiv math.NT, math.FA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complete non-Archimedean valued field K carries an absolute value satisfying \|x + y\| ≤ max(\|x\|, \|y\|) and completeness for the induced ultrametric, such as ℚ<sub>p</sub> or ℂ<sub>p</sub>.

**Problem.** An infinite series ∑ a<sub>n</sub> in a complete non-Archimedean field converges if and only if \|a<sub>n</sub>\| → 0, and a power series converges on the closed unit disc precisely when its coefficients tend to zero.

**How the definition helps.** Applying the strong triangle inequality inductively bounds every Cauchy tail \|a<sub>m</sub> + ⋯ + a<sub>n</sub>\| by max<sub>m ≤ k ≤ n</sub> \|a<sub>k</sub>\|, turning Cauchy convergence directly into a<sub>n</sub> → 0 without ratio or comparison tests (our own). The subtle phenomena in p-adic analysis instead shift to radii of convergence of exp(x) and p-adic differential equations (our own).

**Wikipedia:** [P-adic analysis](https://en.wikipedia.org/wiki/P-adic_analysis). It says: “In many ways p-adic analysis is less subtle than classical analysis, since the ultrametric inequality means, for example, that convergence of infinite series of p-adic numbers is much simpler.”

**Sources:**

- Koblitz, p-adic Numbers, p-adic Analysis, and Zeta-Functions (1984)

### Projective spaces of complex lines form the universal targets for embeddings

**Remember:** Quotienting ℂ<sup>n+1</sup>\\{0} by ℂ\* builds compact Kähler ℂℙⁿ with Fubini–Study form, hosting every projective manifold.

*True by definition.* Rank \#516. MSC 32Q40 (Embedding theorems for complex manifolds), 32Q10, 14N05. arXiv math.CV, math.AG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Complex projective space ℂℙⁿ = (ℂ<sup>n+1</sup>\\{0})/ℂ\* is the compact complex manifold of complex lines through the origin in ℂ<sup>n+1</sup>, carrying the U(n+1)-invariant Fubini–Study Kähler metric of constant holomorphic sectional curvature.

**Problem.** Every holomorphic line bundle with enough global sections maps a complex manifold into ℂℙⁿ, where Chow's theorem forces every closed complex submanifold to be algebraic and Bézout's theorem makes intersections exact.

**How the definition helps.** Scaling vectors modulo ℂ\* compactifies ℂⁿ by adding a hyperplane at infinity without singularities, so homogeneous ratios \[s₀ : ⋯ : s<sub>N</sub>\] of bundle sections produce well-defined maps automatically (our own). The hard work is Kodaira's criterion determining when a compact complex manifold actually embeds into some ℂℙⁿ (our own).

**Wikipedia:** [Complex projective space](https://en.wikipedia.org/wiki/Complex_projective_space). It says: “Formally, a complex projective space is the space of complex lines through the origin of an (n+1)-dimensional complex vector space. The space is denoted variously as P(Cn+1), Pn(C) or CPn.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Blowing up separates tangent directions to untangle singularities

**Remember:** Replacing a center by its projectivized normal directions separates crossing branches by their distinct slopes.

*True by definition.* Rank \#158. MSC 32S45 (Modifications; resolution of singularities (complex-analytic aspects)), 14E15, 58K45. arXiv math.AG, math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The blowup of a complex manifold X along a smooth center Z replaces Z by the projectivized normal bundle ℙ(N<sub>Z/X</sub>), keeping X\\Z unchanged while remembering every direction of approach to Z.

**Problem.** Blowing up a point in ℂ² immediately separates transverse branches of a plane curve (turning a node xy = 0 into two disjoint smooth curves) and generates every birational morphism between projective varieties.

**How the definition helps.** Lifting each point x ≠ 0 to the pair (x, \[x\]) in ℂⁿ × ℙ<sup>n−1</sup> separates curves meeting at 0 with distinct tangent lines into distinct points of the exceptional divisor by construction (our own). Tracking how higher-order tangencies drop multiplicity under repeated blowups powers resolution of singularities (our own).

**Wikipedia:** [Blowing up](https://en.wikipedia.org/wiki/Blowing_up). It says: “In mathematics, blowing up or blowup is a type of geometric transformation which replaces a subspace of a given space with the space of all directions pointing out of that subspace. For example, the blowup of a point in a plane replaces the point with the projectivized tangent space at that point.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Boundary log-distance certifies pseudoconvexity

**Remember:** Using −log d(z, ∂Ω) gives an explicit psh exhaustion certifying pseudoconvexity without boundary smoothness.

*True by definition.* Rank \#4772. MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For an open domain Ω ⊂ ℂⁿ, let d(z) denote the Euclidean distance from z to the boundary ∂Ω. The boundary log-distance function is −log d(z), which tends to +∞ as z approaches ∂Ω.

**Problem.** Oka's lemma states that on any domain of holomorphy Ω ⊂ ℂⁿ, the function −log d(z) is plurisubharmonic, and hence Ω is pseudoconvex.

**How the definition helps.** Because −log d(z) diverges at ∂Ω (and adding \|z\|² handles unbounded domains), its plurisubharmonicity immediately yields a continuous plurisubharmonic exhaustion function certifying pseudoconvexity without needing a smooth boundary (our own). The core work in Oka's proof is showing that the polydisc radius of holomorphic continuation is controlled by boundary distance along every complex line (our own).

**Wikipedia:** [Oka's lemma](https://en.wikipedia.org/wiki/Oka%27s_lemma). It says: “Oka's lemma, proved by Kiyoshi Oka, states that in a domain of holomorphy in ℂn, the function −log d(z) is plurisubharmonic, where d is the distance to the boundary. This property shows that the domain is pseudoconvex.”

**Sources:**

- K. Oka, Sur les fonctions analytiques de plusieurs variables IX, Japanese J. Math. 23 (1953)
- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)

### Complex tangents make Levi curvature sign intrinsic

**Remember:** Restricting the complex Hessian of a defining function to complex tangents makes its sign defining-function free.

*True by definition. Confidence: medium.* Rank \#4183. MSC 32T05 (Domains of holomorphy). arXiv math.CV. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A defining function ρ of a smooth boundary vanishes on the boundary with nonzero gradient and is negative inside. A complex tangent vector w at a boundary point is one with ∑ (∂ρ/∂zⱼ) wⱼ = 0. The Levi form of ρ is its complex Hessian ∑ (∂²ρ/∂zⱼ∂z̄ₖ) wⱼ w̄ₖ restricted to complex tangent vectors.

**Problem.** Whether a smooth boundary has nonnegative Levi form is independent of its defining function.

**How the definition helps.** Two defining functions always differ locally by a smooth positive factor h. The product rule writes the Hessian of hρ as h times the Hessian of ρ plus terms with a factor ρ, ∑ (∂ρ/∂zⱼ) wⱼ or its conjugate (our own). These factors vanish on the boundary for complex tangent w, so the Levi form is only multiplied by h &gt; 0 (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “for every p ∈ ∂G and w in the complex tangent space at p”

**Sources:** none listed.

### Log radius tests Hartogs pseudoconvexity

**Remember:** Writing a Hartogs fiber radius as exp(−u(z)) makes pseudoconvexity equivalent to u being plurisubharmonic.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9889. MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A complete Hartogs domain over a base domain consists of the pairs (z,w) with z in the base and \|w\| &lt; exp(−u(z)). Here u is a continuous real function on the base, the negative logarithm of the fiber radius.

**Problem.** Over a pseudoconvex base in ℂⁿ, a complete Hartogs domain is pseudoconvex exactly when u is plurisubharmonic, that is, subharmonic on every complex line. A domain is pseudoconvex if it has a continuous plurisubharmonic function with compact sublevel sets.

**How the definition helps.** At each center (z,0), the fiber radius exp(−u(z)) is the boundary distance in the w direction, so u is minus its logarithm there. Oka’s directional distance theorem makes minus the logarithm of this distance plurisubharmonic on a pseudoconvex domain, so u is plurisubharmonic. Conversely, \|w\| exp(u(z)) is plurisubharmonic, and so is −log(1 − \|w\| exp(u(z))), an increasing convex function of it (our own). Adding this function to a plurisubharmonic exhaustion of the base gives one for the domain (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Paper or page:** [Oka tubes in holomorphic line bundles](https://arxiv.org/abs/2310.14871v4). It says: “Then, the (pseudoconcave) Hartogs domain Ω = {(z,t) ∈ ℂⁿ × ℂ: \|t\| &lt; φ(z)} is an Oka domain.”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Disk mean tests make pullbacks plurisubharmonic

**Remember:** Testing subharmonicity along every holomorphic disc makes plurisubharmonicity survive all holomorphic pullbacks.

*True by definition.* Rank \#2205. MSC 32U05 (Plurisubharmonic functions and generalizations), 31C10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A function u from a complex domain to ℝ ∪ {−∞} is plurisubharmonic if it is upper semicontinuous and passes every disk test. A test disk is a holomorphic map φ from the unit disk into the domain. The test asks that u ∘ φ at the center of each closed subdisk is at most its average on the boundary of the subdisk.

**Problem.** Pullback along a holomorphic map preserves plurisubharmonicity when functions identically equal to −∞ are allowed.

**How the definition helps.** A test disk composed with a holomorphic map is again a test disk, so every test for the pullback is a test for u (our own). Composition with a continuous map also preserves upper semicontinuity. With the alternative definition on straight complex lines, the work is proving that line tests imply all disk tests.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “the function f ∘ φ : Δ → ℝ ∪ {−∞} is subharmonic, where Δ ⊂ ℂ denotes the unit disk.”

**Sources:** none listed.

### Positive Levi matrices test smooth plurisubharmonicity

**Remember:** Testing positive semidefiniteness of (∂²f/∂z<sub>i</sub>∂z̄<sub>j</sub>) turns C² plurisubharmonicity into a pointwise matrix test.

*True by definition.* Rank \#4677. MSC 32U05 (Plurisubharmonic functions and generalizations), 31C10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a C² real-valued function f on an open set in ℂⁿ, its Levi matrix (complex Hessian) has entries λ<sub>ij</sub> = ∂²f/(∂z<sub>i</sub> ∂z̄<sub>j</sub>), equivalently encoded by the real (1,1)-form i∂∂̄f.

**Problem.** A C² function f is plurisubharmonic if and only if its Levi matrix is positive semidefinite at every point, equivalently if and only if i∂∂̄f is a positive (1,1)-form.

**How the definition helps.** Along any complex line z(ζ) = a + bζ, the 1D Laplacian Δ\_ζ (f ∘ z) equals 4 ∑ λ<sub>ij</sub> b<sub>i</sub> b̄<sub>j</sub>, so linewise subharmonicity matches positive semidefiniteness of the Hermitian matrix (λ<sub>ij</sub>) identically (our own). This directly links plurisubharmonic functions to Kähler potentials satisfying i∂∂̄g = ω.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “If f is of (differentiability) class C², then f is plurisubharmonic if and only if the hermitian matrix L<sub>f</sub> = (λ<sub>ij</sub>), called Levi matrix, with entries λ<sub>ij</sub> = ∂²f / (∂z<sub>i</sub> ∂z̄<sub>j</sub>) is positive semidefinite. Equivalently, a C²-function f is plurisubharmonic if and only if i∂∂̄f is a positive (1,1)-form.”

**Sources:**

- P. Lelong, Les fonctions plurisousharmoniques, Ann. Sci. ÉNS 62 (1945)
- M. Klimek, Pluripotential Theory (1991)

### Complex-line harmonicity makes pluriharmonicity intrinsic

**Remember:** Requiring harmonicity on every complex line makes pluriharmonicity biholomorphically invariant and locally Re(f).

*True by definition.* Rank \#6324. MSC 32U05 (Plurisubharmonic functions and generalizations), 31C10, 32A17. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A function u on an open set G ⊂ ℂⁿ is pluriharmonic if its restriction to every complex line {a + bζ : ζ ∈ ℂ} ∩ G is harmonic (equivalently, u and −u are both plurisubharmonic, or ∂∂̄u = 0).

**Problem.** A real-valued function on a domain in ℂⁿ is pluriharmonic if and only if it is locally the real part of a holomorphic function, and pluriharmonicity is preserved by all holomorphic pullbacks.

**How the definition helps.** Testing harmonicity along complex lines makes pullback invariance immediate by composition with holomorphic maps and forces the mixed complex Hessian ∂²u/(∂z<sub>j</sub> ∂z̄<sub>k</sub>) = 0, so the (1,0)-form ∂u is closed and locally integrates to a holomorphic function whose real part is u (our own).

**Wikipedia:** [Pluriharmonic function](https://en.wikipedia.org/wiki/Pluriharmonic_function). It says: “A pluriharmonic function is a real valued function which is locally the real part of a holomorphic function of several complex variables. ... in modern expositions of the theory of functions of several complex variables it is preferred to give an equivalent formulation of the concept, by defining pluriharmonic function a complex valued function whose restriction to every complex line is a harmonic function with respect to the real and imaginary part of the complex line parameter.”

**Sources:**

- M. Klimek, Pluripotential Theory (1991)
- S. G. Krantz, Function Theory of Several Complex Variables (1992)

### Convex-cone closure stabilizes plurisubharmonic constructions

**Remember:** Upper semicontinuity and disc submeans close psh functions under sums, maxima, convex maps, and decreasing limits.

*True by definition.* Rank \#10276. MSC 32U05 (Plurisubharmonic functions and generalizations), 32U15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A function f : G → ℝ ∪ {−∞} on G ⊂ ℂⁿ is plurisubharmonic if it is upper semicontinuous and subharmonic on every complex line slice.

**Problem.** Plurisubharmonic functions form a convex cone closed under pointwise maxima, composition with increasing convex functions φ : ℝ → ℝ, and pointwise limits of decreasing sequences.

**How the definition helps.** Upper semicontinuity and the circle mean-value inequality are both preserved by positive linear combinations, finite maxima, Jensen's inequality for increasing convex φ, and monotone convergence for decreasing sequences (our own). This automatic closure powers smoothing by convolution and Perron–Bremermann envelope constructions (our own).

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “The set of plurisubharmonic functions has the following properties like a convex cone: if f is a plurisubharmonic function and c &gt; 0 a positive real number, then the function c·f is plurisubharmonic, if f<sub>1</sub> and f<sub>2</sub> are plurisubharmonic functions, then the sum f<sub>1</sub> + f<sub>2</sub> is plurisubharmonic. ... If f is plurisubharmonic and φ : ℝ → ℝ an increasing convex function then φ ∘ f is plurisubharmonic. ... The pointwise limit of a decreasing sequence of plurisubharmonic functions is plurisubharmonic.”

**Sources:**

- M. Klimek, Pluripotential Theory (1991)
- L. Hörmander, Notions of Convexity (1994)

### Bergman reproducing kernels transform by the Jacobian

**Remember:** Defining the Bergman kernel as L² evaluation turns biholomorphism transformation into uniqueness of Riesz vectors.

*True by definition.* Rank \#5093. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function whose inner product with each such function f gives f(w).

**Problem.** Let F be a biholomorphism between domains in ℂⁿ, and let J be the determinant of its complex derivative. Then the source kernel at z,w equals J(z) times the target kernel at F(z),F(w) times the conjugate of J(w).

**How the definition helps.** The map f ↦ (f ∘ F)·J preserves inner products between the two Bergman spaces, because \|J\|² is the real Jacobian of F (our own proof). Applied to the evaluation identity, it shows that the transformed target kernel evaluates at w on the source. Uniqueness of the evaluating function makes it the source kernel.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions”

**Sources:** none listed.

### Proximity plus counting makes Nevanlinna growth target-invariant

**Remember:** Adding target proximity m(r,a) to integrated zero count N(r,a) cancels the target a, giving Nevanlinna's First Main Theorem.

*True by definition.* Rank \#6586. MSC 32A22 (Nevanlinna theory; growth estimates; other inequalities of several complex variables), 32H30. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a meromorphic map or function f, the proximity function m(r, a) averages log⁺(1/\|f − a\|) on the radius-r sphere, the counting function N(r, a) integrates the a-point multiplicity count up to r, and the Nevanlinna characteristic is T(r, f) = m(r, ∞) + N(r, ∞).

**Problem.** By Nevanlinna's First Main Theorem, m(r, a) + N(r, a) = T(r, f) + O(1) for every target value a, so total affinity for every target grows at the same rate T(r, f).

**How the definition helps.** Adding m(r, a) and N(r, a) combines the boundary integral and the zero-divisor term of Jensen's formula for 1/(f − a), so the difference from m(r, ∞) + N(r, ∞) reduces to a bounded constant (our own). In several variables, replacing log\|f − a\| by the Fubini–Study potential generalizes T(r, f) cleanly to holomorphic curves in ℙⁿ.

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “A fundamental tool is the Nevanlinna characteristic T(r, f) which measures the rate of growth of a meromorphic function … Subsequent generalizations extended Nevanlinna theory to algebroid functions, holomorphic curves, holomorphic maps between complex manifolds of arbitrary dimension.”

**Sources:**

- J. Noguchi and J. Winkelmann, Nevanlinna Theory in Several Complex Variables and Diophantine Approximation (2014)

### Boundary L² evaluation generates the reproducing Szegő kernel

**Remember:** Riesz representation on the boundary Hardy space H²(∂Ω) turns interior evaluation into integration against the Szegő kernel.

*True by definition.* Rank \#6400. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32A35, 30C40. arXiv math.CV, math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a bounded C² domain Ω ⊂ ℂⁿ, the Hardy space H²(∂Ω) is the L²(∂Ω)-closure of boundary values of functions in A(Ω). Its Szegő kernel S(z, ζ) is the unique conjugate-boundary kernel representing interior evaluation f(z) = ∫<sub>∂Ω</sub> f(ζ) S(z, ζ) dσ(ζ).

**Problem.** Every function in H²(∂Ω) is reproduced inside Ω by integrating its boundary values against S(z, ζ), and S(z, ζ) = ∑ φ<sub>i</sub>(z) φ̄<sub>i</sub>(ζ) for any orthonormal basis {φ<sub>i</sub>} of H²(∂Ω).

**How the definition helps.** Because the Poisson integral makes interior point evaluation a bounded linear functional on the Hilbert space H²(∂Ω), the Riesz representation theorem supplies S(z, ζ) immediately and Parseval yields the orthonormal expansion (our own). The hard work is proving sharp boundary regularity and singularities of S(z, ζ) near ∂Ω.

**Wikipedia:** [Szegő kernel](https://en.wikipedia.org/wiki/Szeg%C5%91_kernel). It says: “By the Riesz representation theorem, this linear functional is represented by a kernel k<sub>z</sub>, which is to say Pf(z)=∫<sub>∂Ω</sub> f(ζ) k̄<sub>z</sub>(ζ) dσ(ζ). The Szegő kernel is defined by S(z,ζ)=k̄<sub>z</sub>(ζ).”

**Sources:**

- E. M. Stein, Boundary Behavior of Holomorphic Functions of Several Complex Variables (1972)

### Uniform boundary Lᵖ bounds give Hardy functions boundary traces

**Remember:** Bounding ∫\|f(rζ)\|ᵖ dσ uniformly as r → 1 guarantees admissible boundary limits almost everywhere and Poisson recovery.

*Makes the theorem clean to state or prove.* Rank \#1622. MSC 32A35 (H<sup>p-spaces</sup>, Nevanlinna spaces of functions in several complex variables), 32A40. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For 0 &lt; p &lt; ∞, the Hardy space Hᵖ(B<sub>n</sub>) consists of holomorphic functions f on the unit ball (or polydisc) whose Lᵖ norms over concentric spheres r ∂B<sub>n</sub> remain uniformly bounded as r → 1⁻.

**Problem.** Every function in Hᵖ(B<sub>n</sub>) possesses admissible boundary limits almost everywhere on ∂B<sub>n</sub> belonging to Lᵖ(∂B<sub>n</sub>), and for p ≥ 1 is recovered from its boundary values by the Poisson and Cauchy–Szegő integrals.

**How the definition helps.** Plurisubharmonicity of \|f\|ᵖ makes spherical Lᵖ means monotone in r, so the uniform Hardy bound yields weak-\* Lᵖ compactness and a boundary measure that is absolutely continuous by F. and M. Riesz / maximal function estimates (our own). Controlling tangential approach in ℂⁿ uses Korányi admissible regions rather than Euclidean cones.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “In real analysis Hardy spaces are spaces of distributions on the real n-space ℝⁿ, defined (in the sense of distributions) as boundary values of the holomorphic functions … For 1≤p&lt;∞ these Hardy spaces are subsets of Lᵖ spaces.”

**Sources:**

- W. Rudin, Function Theory in the Unit Ball of ℂⁿ (1980)

### The Heisenberg group models boundary convolution on the Siegel ball

**Remember:** Identifying the Siegel domain boundary with the Heisenberg group turns Szegő and Kohn operators into group convolutions.

*Makes the theorem clean to state or prove.* Rank \#2387. MSC 32A50 (Harmonic analysis of several complex variables), 32V05. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The (2n − 1)-dimensional Heisenberg group ℍ<sup>n−1</sup> is ℂ<sup>n−1</sup> × ℝ with non-commutative group law (z, t)·(w, s) = (z + w, t + s + 2 Im(z·w̄)), acting simply transitively on the boundary ∂𝒰<sub>n</sub> = {Im z<sub>n</sub> = \|z′\|²} of the Siegel upper half-space.

**Problem.** On the boundary of the unit ball (via Cayley transform to ∂𝒰<sub>n</sub>), the Szegő projection, tangential Cauchy–Riemann operator ∂̄<sub>b</sub>, and Kohn Laplacian are left-invariant convolution and differential operators on ℍ<sup>n−1</sup>.

**How the definition helps.** Realizing ∂𝒰<sub>n</sub> as a nilpotent Lie group with non-isotropic dilations (z, t) ↦ (r z, r² t) gives explicit homogeneous fundamental solutions for □<sub>b</sub> and reduces boundary harmonic analysis to group convolution (our own). The Folland–Stein calculus then transfers these model estimates to general strongly pseudoconvex boundaries.

**Wikipedia:** [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “the Heisenberg group H … is the group of 3×3 upper triangular matrices … More generally, one can consider Heisenberg groups associated to n-dimensional systems, and most generally, to any symplectic vector space.”

**Sources:**

- E. M. Stein, Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals (1993)

### Normalized generating forms yield Cauchy–Fantappiè kernels

**Remember:** Normalizing a generating form by η(w)(w−z) = 1 lets linear homotopy to Bochner–Martinelli preserve holomorphic reproduction.

*Makes the theorem clean to state or prove.* Rank \#8981. MSC 32A26 (Integral representations, constructed kernels (e.g., Cauchy, Fantappiè-type kernels)), 32A25. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A generating form for an interior point z is a smooth field of complex-linear functionals η(w) near the boundary, normalized by η(w)(w − z) = 1. Its Cauchy–Fantappiè kernel is η ∧ (∂̄<sub>w</sub> η)ⁿ⁻¹ / (2πi)ⁿ.

**Problem.** On a bounded smooth domain every such kernel recovers a holomorphic function continuous on the closure by integrating its boundary values.

**How the definition helps.** Straight-line interpolation between η and the Bochner–Martinelli form keeps the normalization, and Stokes' theorem shows the boundary integral does not change along the way (our own argument). The normalization makes the derivatives of the coefficients annihilate w − z, so only n − 1 directions are independent and the top wedge vanishes. The Bochner–Martinelli formula then gives the reproduction.

**Wikipedia:** [Bochner–Martinelli formula](https://en.wikipedia.org/wiki/Bochner%E2%80%93Martinelli_formula). It says: “generalization of the Cauchy integral formula to functions of several complex variables”

**Sources:**

- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Carleson measures control continuous embeddings of Hardy spaces

**Remember:** Bounding μ over every boundary tent T(B) by C σ(B) makes the embedding Hᵖ(Ω) ↪︎ Lᵖ(Ω, dμ) bounded by one geometric check.

*True by definition.* Rank \#6556. MSC 32A37 (Other spaces of holomorphic functions of several complex variables (e.g., bounded mean oscillation (BMOA), vanishing mean oscillation (VMOA))), 32A35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A positive Borel measure μ on the unit ball B<sub>n</sub> (or a smooth domain Ω) is a Carleson measure if μ(T(B)) ≤ C σ(B) for every boundary Korányi ball B and its associated interior tent T(B), where σ is boundary surface measure.

**Problem.** By the Carleson embedding theorem, the inclusion of Hᵖ(Ω) into Lᵖ(Ω, dμ) is bounded (for 0 &lt; p &lt; ∞) if and only if μ is a Carleson measure.

**How the definition helps.** Testing the embedding on normalized Szegő kernel powers peaking at a boundary ball B forces μ(T(B)) ≲ σ(B) immediately (our own). Conversely, the non-tangential maximal function distributes μ-level sets over unions of boundary tents, turning the tent bound directly into the global Lᵖ estimate.

**Wikipedia:** [Carleson measure](https://en.wikipedia.org/wiki/Carleson_measure). It says: “Roughly speaking, a Carleson measure on a domain Ω is a measure that does not vanish at the boundary of Ω when compared to the surface measure on the boundary of Ω … The Carleson condition is closely related to the boundedness of the Poisson operator.”

**Sources:**

- J. B. Garnett, Bounded Analytic Functions (2007)
- K. Zhu, Spaces of Holomorphic Functions in the Unit Ball (2005)

### Bergman kernel diagonals give sharp point-evaluation bounds

**Remember:** The reproducing kernel turns point evaluation into an inner product, so K(w,w) is the sharp unit-ball sup of \|f(w)\|².

*True by definition.* Rank \#11202. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32A36. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Bergman space of a domain in ℂⁿ holds the holomorphic functions with finite squared integral. Its kernel vector k at w is the element with ⟨f, k⟩ = f(w) for every f, and the kernel value K(w,w) is k(w).

**Problem.** Among functions of norm at most one, the largest squared modulus at w equals the kernel value K(w,w).

**How the definition helps.** The kernel vector turns evaluation into an inner product, so Cauchy–Schwarz gives \|f(w)\|² = \|⟨f, k⟩\|² ≤ ‖k‖² whenever ‖f‖ ≤ 1 (our own). Taking f = k gives ‖k‖² = k(w) = K(w,w), and the unit vector k/‖k‖ attains the bound (our own). If k = 0, every value at w vanishes (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Simple polar forms induce canonical Poincaré residues on hypersurfaces

**Remember:** Factoring a simple-pole form as (df/f) ∧ η + β makes η\|<sub>X</sub> independent of choices, defining the Poincaré residue on X = {f=0}.

*True by definition.* Rank \#11146. MSC 32A27 (Residues for several complex variables), 32C30. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let X ⊂ M be a smooth complex hypersurface locally cut out by f = 0, and let ω be a meromorphic p-form with a simple pole along X. Writing ω = (df/f) ∧ η + β with η, β holomorphic, the Poincaré residue is Res<sub>X</sub>(ω) = η\|<sub>X</sub>.

**Problem.** The Poincaré residue defines an intrinsic holomorphic (p − 1)-form on X (and a cohomology class in H<sup>n−1</sup>(X; ℂ) for higher-order poles) satisfying ∫<sub>τ(γ)</sub> ω = 2πi ∫\_γ Res<sub>X</sub>(ω) over Leray tube cycles.

**How the definition helps.** Because any ambiguity in η is a multiple of df, which vanishes identically when restricted to the tangent space of X = {f = 0}, the restriction η\|<sub>X</sub> is canonical and independent of the local defining function f (our own). Integrating around a small normal circle then reduces higher-dimensional pole integrals directly to one-variable Cauchy residues.

**Wikipedia:** [Poincaré residue](https://en.wikipedia.org/wiki/Poincar%C3%A9_residue). It says: “Given a hypersurface X⊂ℙⁿ defined by a degree d polynomial F and a rational n-form ω on ℙⁿ with a pole of order k&gt;0 on X, then we can construct a cohomology class Res(ω)∈H<sup>n−1</sup>(X;ℂ).”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### Projecting multiplication defines Toeplitz operators on holomorphic spaces

**Remember:** Compressing multiplication by φ back onto the Hardy or Bergman space turns symbol boundary values into Fredholm spectra.

*True by definition.* Rank \#5098. MSC 32A36 (Bergman spaces of functions in several complex variables), 47B35. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a bounded measurable symbol φ on a domain Ω (or its boundary), the Toeplitz operator T\_φ on the Bergman or Hardy space sends f to P(φf), where P is the orthogonal projection onto the holomorphic subspace.

**Problem.** On strictly pseudoconvex domains, the commutator \[T\_φ, T\_ψ\] is compact for continuous symbols φ, ψ, so the essential spectrum of T\_φ equals the boundary range φ(∂Ω) and Fredholmness is read off from nonvanishing on ∂Ω.

**How the definition helps.** Using the orthogonal projection P keeps operators inside the holomorphic Hilbert space while making T\_φ\* = T<sub>φ̄</sub> and tying norm/compactness to the Berezin transform of φ (our own). Proving compactness of Hankel operators (I − P)M\_φ for continuous symbols relies on boundary localization of the Bergman or Szegő kernel.

**Wikipedia:** [Toeplitz operator](https://en.wikipedia.org/wiki/Toeplitz_operator). It says: “In operator theory, a Toeplitz operator is the compression of a multiplication operator on the circle to the Hardy space.”

**Sources:**

- K. Zhu, Operator Theory in Function Spaces (2007)

### Cartan's lemma splits invertible holomorphic matrices across boxes

**Remember:** Additive Cauchy splitting on a thin strip iterates via Picard contraction to factor F = F′F″ on overlapping polydisc boxes.

*Makes the theorem clean to state or prove.* Rank \#11009. MSC 32A26 (Integral representations, constructed kernels (e.g., Cauchy, Fantappiè-type kernels)), 32A10. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Cartan pair of boxes K′, K″ in ℂⁿ splits one coordinate rectangle into two overlapping rectangles K′<sub>1</sub>, K″<sub>1</sub> while keeping the remaining simply connected factors identical. A holomorphic matrix factorization expresses an invertible matrix F on K′ ∩ K″ as F = F′F″ with F′, F″ invertible on K′, K″.

**Problem.** By Cartan's matrix lemma, every invertible holomorphic matrix function F on the overlap K′ ∩ K″ of a Cartan pair factors as F(z) = F′(z)F″(z) with invertible holomorphic factors on K′ and K″.

**How the definition helps.** Near the identity matrix, Cauchy's integral formula splits additive matrix perturbations linearly across the cut, and a Banach fixed-point iteration upgrades additive splitting to multiplicative factorization (our own). This local gluing engine drives the proof of Oka coherence and Cartan's theorems A and B.

**Wikipedia:** [Cartan's lemma](https://en.wikipedia.org/wiki/Cartan%27s_lemma). It says: “Suppose that F(z) is a complex analytic matrix-valued function on a rectangle K in ℂⁿ such that F(z) is an invertible matrix for each z in K. Then there exist analytic functions F′ in K′ and F″ in K″ such that F(z)=F′(z)F″(z) in K.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)

### The polydisc Shilov boundary shrinks to its distinguished torus

**Remember:** Iterating the 1D maximum principle pushes every modulus peak onto the boundary torus, pinning down the Shilov boundary.

*Makes the theorem clean to state or prove.* Rank \#8581. MSC 32A40 (Boundary behavior of holomorphic functions of several complex variables), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Shilov boundary of the closed unit polydisk is the smallest closed set on which every function holomorphic inside and continuous on the closure attains its maximum modulus.

**Problem.** The Shilov boundary of a unit polydisk is the product of its boundary circles. It excludes the boundary faces on which only some coordinates have modulus one.

**How the definition helps.** The maximum principle applied in each coordinate in turn pushes every maximum to the torus, so the torus suffices (our own). For a torus point a, the product of the factors (1 + conj(aⱼ)zⱼ)/2 has modulus one only at a, so no smaller closed set works (our own).

**Wikipedia:** [Shilov boundary](https://en.wikipedia.org/wiki/Shilov_boundary). It says: “the Shilov boundary of a polydisc 𝔻₁×𝔻₂×⋯×𝔻ₖ is the product of the boundaries ∂𝔻₁×∂𝔻₂×⋯×∂𝔻ₖ”

**Sources:** none listed.

### Half-plane stability collapses multivariate zeros to the diagonal

**Remember:** Forbidding zeros on an open half-plane product lets the Grace–Walsh–Szegő theorem match symmetric values to diagonal ones.

*Rules out counterexamples.* Rank \#9359. MSC 32A08 (Polynomials and rational functions of several complex variables), 32A60. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A multivariate polynomial P(z<sub>1</sub>, …, z<sub>n</sub>) is Hurwitz-stable (or half-plane stable) if it has no zeros whenever all variables lie in a fixed open half-plane or circular region. A polynomial is multi-affine if it has degree at most one in each variable.

**Problem.** By the Grace–Walsh–Szegő coincidence theorem, a symmetric multi-affine polynomial P(z<sub>1</sub>, …, z<sub>n</sub>) evaluated on points in a circular region C equals its diagonal P(ζ, …, ζ) for some ζ ∈ C, so half-plane stability is tested on one variable.

**How the definition helps.** Requiring P to be symmetric and multi-affine forces its zero locus to stay invariant under coordinate permutations and linear in each variable separately, so one-variable polar derivatives shift roots inside C until all z<sub>j</sub> coalesce at ζ (our own). Without multi-affinity or circularity of C, coinciding diagonal values fail to exist.

**Wikipedia:** [Grace–Walsh–Szegő theorem](https://en.wikipedia.org/wiki/Grace%E2%80%93Walsh%E2%80%93Szeg%C5%91_theorem), [Stable polynomial](https://en.wikipedia.org/wiki/Stable_polynomial). It says: “In mathematics, the Grace–Walsh–Szegő coincidence theorem is a result named after John Hilton Grace, Joseph L. Walsh, and Gábor Szegő.”

**Sources:**

- J. Borcea and P. Brändén, The Lee–Yang and Pólya–Schur programs I, Invent. Math. (2009)

### Closed point-separating subalgebras form uniform function algebras

**Remember:** Sup-norm closure, constants, and point separation make uniform algebras Banach algebras with Shilov boundaries.

*Makes the theorem clean to state or prove.* Rank \#4121. MSC 32A38 (Algebras of holomorphic functions of several complex variables), 46J10, 30H50. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A uniform algebra A on a compact Hausdorff space X is a uniformly closed subalgebra of C(X) that contains the constants and separates points of X. Examples include P(K) (uniform limits of polynomials) and A(Ω) (holomorphic on Ω, continuous on Ω̄).

**Problem.** Every uniform algebra A is a commutative unital Banach algebra whose maximal ideal space M<sub>A</sub> contains X, realizes the polynomial hull K̂ for A = P(K), and admits a unique minimal Shilov boundary.

**How the definition helps.** Separating points and keeping uniform closure lets the Gelfand transform embed X into M<sub>A</sub> isometrically while preserving multiplicative structure (our own). Proving existence of peak points, Gleason parts, and analytic discs inside M<sub>A</sub> then becomes the core of multivariable function-algebra theory.

**Wikipedia:** [Uniform algebra](https://en.wikipedia.org/wiki/Uniform_algebra). It says: “a uniform algebra A on a compact Hausdorff space X is a closed (with respect to the uniform norm) subalgebra of the C\*-algebra C(X) … the constant functions are contained in A; for every x,y∈X there is f∈A with f(x)≠f(y).”

**Sources:**

- T. W. Gamelin, Uniform Algebras (1969)
- E. L. Stout, Polynomial Convexity (2007)

### Bergman projection integrates L² functions against the kernel

**Remember:** Orthogonality of f − Pf to the holomorphic kernel vector K(·,z) immediately turns projection Pf(z) into ⟨f, K(·,z)⟩.

*True by definition. Confidence: medium.* Rank \#12472. MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman projection P is the orthogonal projection of L² onto its closed subspace of square-integrable holomorphic functions. The kernel vector K(·,z) is the element of that subspace whose inner product with each holomorphic f in it gives f(z).

**Problem.** On a bounded domain, Pf(z) equals the inner product of f with K(·,z) for every f in L².

**How the definition helps.** Since f − Pf is orthogonal to the holomorphic function K(·,z), Pf(z) = ⟨Pf, K(·,z)⟩ = ⟨f, K(·,z)⟩ (our own proof). Local mean-value estimates make evaluation bounded and the holomorphic subspace closed, so K and P exist.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Local meromorphic ratios formulate the multiplicative Cousin problem

**Remember:** Encoding prescribed zeros as local quotients f<sub>i</sub>/f<sub>j</sub> ∈ 𝒪<sup>\*</sup> turns the second Cousin problem into vanishing of H¹(M, 𝒪<sup>\*</sup>).

*Makes the theorem clean to state or prove.* Rank \#10066. MSC 32A20 (Meromorphic functions of several complex variables), 32E10, 32H04. arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Second Cousin data on a complex manifold M consist of an open cover {U<sub>i</sub>} and nonzero meromorphic functions f<sub>i</sub> on U<sub>i</sub> such that each ratio g<sub>ij</sub> = f<sub>i</sub>/f<sub>j</sub> is holomorphic and nonvanishing on U<sub>i</sub> ∩ U<sub>j</sub>.

**Problem.** Second Cousin data come from a single global meromorphic function f with f/f<sub>i</sub> ∈ 𝒪<sup>\*</sup>(U<sub>i</sub>) if and only if the multiplicative cocycle {g<sub>ij</sub>} is trivial in H¹(M, 𝒪<sup>\*</sup>); on a Stein manifold this reduces to topological vanishing in H²(M, ℤ).

**How the definition helps.** Packaging the compatibility ratios g<sub>ij</sub> as a Čech 1-cocycle in 𝒪<sup>\*</sup> turns the analytic existence question directly into splitting g<sub>ij</sub> = h<sub>i</sub>/h<sub>j</sub> (our own). On a Stein manifold, Cartan's theorem B kills H¹(M, 𝒪) and H²(M, 𝒪) in the exponential sequence, making the Chern class in H²(M, ℤ) the sole obstruction.

**Wikipedia:** [Cousin problems](https://en.wikipedia.org/wiki/Cousin_problems). It says: “the Cousin problems are two questions in several complex variables, concerning the existence of meromorphic functions that are specified in terms of local data … an open cover of M by sets U<sub>i</sub> is given, along with a meromorphic function f<sub>i</sub> on each U<sub>i</sub>.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)

### Harmonic majorants of log⁺\|f\| characterize the Nevanlinna class

**Remember:** Requiring a harmonic majorant for log⁺\|f\| defines the Nevanlinna class so boundary limits and ratios survive.

*True by definition.* Rank \#11842. MSC 32A35 (H<sup>p-spaces</sup>, Nevanlinna spaces of functions in several complex variables), 32A22, 30H15. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A holomorphic function f on a domain Ω belongs to the Nevanlinna class N(Ω) (functions of bounded type) if the subharmonic function log⁺\|f(z)\| = max(0, log\|f(z)\|) admits a harmonic (or pluriharmonic) majorant on Ω.

**Problem.** Every function in N(Ω) contains all Hardy spaces Hᵖ(Ω), admits boundary values almost everywhere on smooth domains, and on the unit disc equals a quotient of two bounded holomorphic functions.

**How the definition helps.** A positive harmonic majorant u ≥ log⁺\|f\| splits via the Riesz–Herglotz representation into Poisson integrals of boundary measures, controlling growth near ∂Ω uniformly enough for Fatou boundary limits (our own). In several variables, not every function in N(B<sub>n</sub>) is a ratio of bounded holomorphic functions, exposing the subtler zero-set geometry of ℂⁿ.

**Wikipedia:** [Bounded type (mathematics)](https://en.wikipedia.org/wiki/Bounded_type_%28mathematics%29). It says: “a function is of bounded type in a region Ω if and only if f is analytic on Ω and log⁺\|f(z)\| has a harmonic majorant on Ω … The class of all such f on Ω is commonly denoted N(Ω) and is sometimes called the Nevanlinna class for Ω.”

**Sources:**

- W. Rudin, Function Theory in the Unit Ball of ℂⁿ (1980)

### Tube Hardy spaces realize Laplace transforms supported in dual cones

**Remember:** Uniform L² bounds on slices x + iℝⁿ identify tube Hardy spaces with Laplace transforms supported on the dual cone.

*Makes the theorem clean to state or prove.* Rank \#9358. MSC 32A35 (H<sup>p-spaces</sup>, Nevanlinna spaces of functions in several complex variables), 32A15, 32E35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an open convex cone Γ ⊂ ℝⁿ, the Hardy space H²(T\_Γ) on the tube domain T\_Γ = ℝⁿ + iΓ consists of holomorphic functions F with sup<sub>y ∈ Γ</sub> ∫<sub>ℝⁿ</sub> \|F(x + iy)\|² dx &lt; ∞.

**Problem.** By the Bochner–Paley–Wiener theorem for tubes, F lies in H²(T\_Γ) if and only if F is the Fourier–Laplace transform of an L² function supported on the closed dual cone Γ\* = {ξ : ⟨ξ, y⟩ ≥ 0 for all y ∈ Γ}.

**How the definition helps.** Plancherel's theorem on each slice x + iy turns the uniform L² bound into ∫ \|g(ξ)\|² e<sup>−2⟨ξ,y⟩</sup> dξ ≤ C for every y ∈ Γ (our own). Sending y → ∞ inside Γ forces g(ξ) = 0 whenever ⟨ξ, y⟩ &lt; 0, trapping the support of g strictly inside the dual cone Γ\*.

**Wikipedia:** [Tube domain](https://en.wikipedia.org/wiki/Tube_domain). It says: “Hardy spaces on tubes can be defined in a manner in which a version of the Paley–Wiener theorem from one variable continues to hold, and characterizes the elements of Hardy spaces as the Laplace transforms of functions with appropriate integrability properties.”

**Sources:**

- E. M. Stein and G. Weiss, Introduction to Fourier Analysis on Euclidean Spaces (1971)

### Bergman reproducing kernels factor on product domains

**Remember:** Evaluating a product-domain function one variable at a time makes its Bergman kernel the product of factor kernels.

*True by definition.* Rank \#13037. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32A36. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Bergman kernel K(·,w) of a domain in ℂⁿ is the square-integrable holomorphic function whose inner product with each such f gives f(w).

**Problem.** The Bergman kernel of a product of bounded domains is the product of the kernels of the factors.

**How the definition helps.** Evaluation at (w₁,w₂) can be done one variable at a time: pair each slice with the first factor's kernel, then pair the result with the second (our own). The mean-value inequality keeps each slice square-integrable, and Fubini's theorem joins the two pairings into one against K₁·K₂ (our own). Uniqueness of the evaluating function identifies the product as the kernel (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Hyperbolic-scaled gradients make the Bloch norm Möbius-invariant

**Remember:** Weighting derivatives by the inverse hyperbolic metric makes the Bloch norm invariant under all ball automorphisms.

*True by definition.* Rank \#8893. MSC 32A18 (Bloch functions, normal functions of several complex variables), 32A37. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A holomorphic function f on the unit ball B<sub>n</sub> (or unit disc D) belongs to the Bloch space ℬ if its invariant gradient sup<sub>z</sub> (1 − \|z\|²)\|∇f(z)\| (more precisely, the sup of its invariant Bergman-metric gradient) is finite.

**Problem.** The Bloch seminorm is strictly invariant under all biholomorphic automorphisms of the unit ball, and the Bergman projection maps L<sup>∞</sup>(B<sub>n</sub>) boundedly onto the Bloch space.

**How the definition helps.** Because the factor (1 − \|z\|²) matches the inverse conformal factor of the hyperbolic/Bergman metric, composing with any automorphism cancels the Jacobian identically (our own). Kernel derivative estimates then show that projecting bounded functions lands precisely in ℬ.

**Wikipedia:** [Bloch space](https://en.wikipedia.org/wiki/Bloch_space). It says: “the Bloch space … is the space of holomorphic functions f defined on the open unit disc D in the complex plane, such that the function (1−\|z\|²)\|f′(z)\| is bounded.”

**Sources:**

- K. Zhu, Spaces of Holomorphic Functions in the Unit Ball (2005)

### Exponential type controls Taylor decay for Borel summation

**Remember:** Bounding an entire function by C exp(A\|z\|) makes Cauchy's estimate force n!\|a<sub>n</sub>\| ≤ C(eA)<sup>n</sup>, so its Borel transform converges.

*True by definition.* Rank \#3135. MSC 32A15 (Entire functions of several complex variables), 32A22. arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An entire function f on ℂⁿ has exponential type at most A if \|f(z)\| ≤ C exp(A\|z\|) for some constant C and all z ∈ ℂⁿ. Its Borel transform divides each homogeneous Taylor term by the corresponding factorial.

**Problem.** An entire function has exponential type at most A if and only if its Borel transform is analytic outside a compact polyradius of size A, permitting convergent integral and series representations.

**How the definition helps.** Applying Cauchy's inequalities on spheres of radius r = k/A immediately extracts factorial decay of the Taylor coefficients, giving the Borel transform a finite radius of convergence outside a compact set (our own). Inverting via Laplace contour integration recovers f and yields Pólya's representation theorem.

**Wikipedia:** [Exponential type](https://en.wikipedia.org/wiki/Exponential_type). It says: “a holomorphic function is said to be of exponential type C if its growth is bounded by the exponential function e<sup>C\|z\|</sup> for some real-valued constant C as \|z\|→∞.”

**Sources:**

- R. P. Boas, Entire Functions (1954)
- L. Ronkin, Introduction to the Theory of Entire Functions of Several Variables (1974)

### Torus rotations orthogonalize monomials on Reinhardt domains

**Remember:** Coordinate rotations act by distinct characters, making admissible Laurent monomials an orthogonal Bergman basis.

*Makes the theorem clean to state or prove.* Rank \#11565. MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Reinhardt domain is unchanged when each coordinate is rotated separately. Its admissible monomials are the products z<sup>α</sup> of integer powers of the coordinates that are holomorphic and square-integrable on it.

**Problem.** On a bounded Reinhardt domain the admissible monomials form an orthogonal basis of its square-integrable holomorphic functions.

**How the definition helps.** A rotation by angles θ multiplies z<sup>α</sup> by exp(iα·θ) and preserves the inner product, so monomials with distinct α are orthogonal (our own explanation). Averaging f against each character exp(iα·θ) extracts its Laurent coefficient, and uniqueness of Laurent expansions shows the monomials span. Square integrability keeps exactly the admissible powers.

**Paper or page:** [Projections onto Lᵖ-Bergman spaces of Reinhardt Domains](https://arxiv.org/abs/2303.10005v3). It says: “forms a Banach-space basis of Aᵖ(Ω,λ).”

**Sources:** none listed.

### Bergman representative coordinates linearize biholomorphisms

**Remember:** Log-gradient ratios of the Bergman kernel cancel Jacobian factors, turning biholomorphisms into linear maps at a point.

*True by definition.* Rank \#11809. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let K(z,w) be the Bergman kernel of a bounded domain, which reproduces square-integrable holomorphic functions, and fix a point a. The Bergman representative coordinates of z are the w̄-gradient at w = a of log(K(z,w)/K(a,w)), times the inverse Bergman metric at a. The Bergman metric is the matrix of mixed second derivatives of log K(z,z) in z and z̄.

**Problem.** In representative coordinates centered at a and F(a), a holomorphic isomorphism F between bounded domains is locally its derivative dF(a).

**How the definition helps.** Under F the kernel gains a factor J(z)·conj J(w), where J is the Jacobian determinant of F (our own). The ratio cancels the factor in w, and the w̄-gradient kills J(z)/J(a), which is constant in w (our own calculation). The chain rule leaves a factor from dF(a), which the transformation law of the Bergman metric turns into dF(a) itself. The mixed derivative formula for the metric makes the coordinate map's derivative at a the identity.

**Paper or page:** [Local Rigidity of the Bergman Metric and of the Kähler Carathéodory Metric](https://arxiv.org/abs/2408.09572v2). It says: “the Bergman representative coordinate”

**Sources:**

- [Stefan Bergman, The Kernel Function and Conformal Mapping](https://doi.org/10.1090/surv/005)

### Unit flux gives Bochner–Martinelli reproduction

**Remember:** Contracting the radial 1/\|ζ−z\|<sup>(2n−1)</sup> field into volume gives one universal boundary kernel for all domains.

*True by definition.* Rank \#12038. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Bochner–Martinelli kernel at z comes from the radial field of magnitude \|ζ − z\|<sup>(1−2n)</sup> about z, contracted into Euclidean volume. Keep its part with n holomorphic and n − 1 antiholomorphic differentials, scaled to have integral one over each sphere about z.

**Problem.** For a function holomorphic inside a bounded smooth domain and continuous on its closure, integration against this boundary kernel gives its value at z.

**How the definition helps.** Stokes' theorem moves the boundary integral to a small sphere about z, where unit flux and continuity give f(z) (our own proof). This works because the kernel is closed away from z, and so is its product with a holomorphic f, since each term already contains every dζⱼ. Inner approximating domains handle f that is only continuous on the closure.

**Paper or page:** [Geometric conditions for bounded point evaluations in several complex variables](https://arxiv.org/abs/2507.23688v2). It says: “where w(ζ,z) is the Bochner-Martinelli kernel.”

**Sources:**

- [Bochner, Analytic and Meromorphic Continuation by Means of Green's Formula (1943)](https://doi.org/10.2307/1969103)
- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Square integrability removes holomorphic hyperplane poles

**Remember:** Negative Laurent powers fail to be L² near a hyperplane, so every Bergman-space function extends holomorphically across it.

*Rules out counterexamples.* Rank \#13370. MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Bergman space of a domain consists of the holomorphic functions whose squared absolute value has finite volume integral. The norm of such a function is the square root of that integral.

**Problem.** On a polydisc with a coordinate hyperplane removed, every function in the Bergman space extends holomorphically across the hyperplane with the same norm.

**How the definition helps.** A negative power w⁻ᵏ of the missing coordinate w is not square-integrable near 0, since ∫\|w\|⁻²ᵏ over a disk diverges (our own). Expand f as a Laurent series in w; its powers are orthogonal on circles, so a negative power with nonzero coefficient makes the integral infinite (our own proof). Here the coefficients are holomorphic in the other coordinates, so a nonzero one is nonzero on a set of positive volume. The hyperplane has zero volume, so the extension keeps the norm.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Bergman kernels converge along increasing domain exhaustions

**Remember:** Monotone extremal diagonals and normal families force Bergman kernels of exhausting domains to converge locally uniformly.

*True by definition. Confidence: medium.* Rank \#13309. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Bergman diagonal K(z,z) of a bounded domain is the largest \|f(z)\|² among test functions, the holomorphic f with L² norm at most one. The Bergman kernel K(z,w) is the function, holomorphic in z and in w̄, with these values at w = z.

**Problem.** If bounded domains increase to a bounded union, their Bergman kernels converge uniformly on compact subsets of the product of the union with itself.

**How the definition helps.** Restricting a test function to a smaller domain keeps it a test function, so the diagonals decrease along the exhaustion (our own proof). Mean-value bounds and Fatou's lemma make a limit of extremal functions a test function on the union, so the diagonals converge to the union's. Cauchy–Schwarz bounds for kernels give compactness on the product, and holomorphy in z and w̄ fixes the kernel by its diagonal.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Berezin averaging contracts sup norm and fixes holomorphic symbols

**Remember:** Normalizing \|K(w,z)\|²/K(z,z) into a probability weight makes Berezin averaging contractive and fixes holomorphic f.

*True by definition. Confidence: medium.* Rank \#13170. MSC 32A36 (Bergman spaces of functions in several complex variables). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let K(·,z) be the Bergman kernel vector of a bounded domain, the square-integrable holomorphic function whose inner product with f gives f(z). The Berezin transform of a bounded function at z is its average over the domain with the weight \|K(w,z)\|²/K(z,z).

**Problem.** On a bounded domain the Berezin transform is a contraction in supremum norm and fixes every bounded holomorphic function.

**How the definition helps.** The weight integrates to one because K(z,z) = ‖K(·,z)‖², so the average never exceeds the supremum of \|f\| (our own proof). For bounded holomorphic f, the product fK(·,z) lies in the Bergman space, and reproducing gives ∫ f(w)\|K(w,z)\|² dV(w) = f(z)K(z,z).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:** none listed.

### Boundary peak functions force Bergman diagonals to blow up

**Remember:** Normalized high powers of a boundary peak function shrink in L² while approaching 1 at the point, driving K(z,z) to ∞.

*True by definition. Confidence: medium.* Rank \#12226. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A peak function at a boundary point p is holomorphic on the domain, continuous on its closure, equal to 1 at p and of modulus less than 1 elsewhere. The Bergman diagonal K(z,z) is the largest \|f(z)\|² among holomorphic f with L² norm at most one.

**Problem.** On a bounded domain, at a boundary point p with a peak function, the Bergman diagonal K(z,z) tends to infinity as z approaches p from inside.

**How the definition helps.** The powers Fᵏ of a peak function F have L² norms tending to zero by dominated convergence, and Fᵏ(z) → 1 as z → p (our own proof). So Fᵏ divided by its norm has norm one, and its squared value near p is close to 1/‖Fᵏ‖², which is arbitrarily large.

**Paper or page:** [Around L¹ (un)boundedness of Bergman and Szegö projections](https://arxiv.org/abs/2104.04009v1). It says: “there exists F ∈ A(D) such that F(z₀)=1 and \|F(z)\|&lt;1 for every z ∈ D̄ ∖ {z₀}.”

**Sources:** none listed.

### Appell series couple bivariate hypergeometric PDEs symmetrically

**Remember:** Using shifted Pochhammer products of m+n couples two variables into holonomic PDE systems with explicit Euler integrals.

*Makes the theorem clean to state or prove.* Rank \#10570. MSC 32A17 (Special families of functions of several complex variables), 33C65. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The four Appell hypergeometric series F<sub>1</sub>, F<sub>2</sub>, F<sub>3</sub>, F<sub>4</sub> are double power series ∑ c<sub>m,n</sub> x<sup>m</sup> y<sup>n</sup>/(m!n!) built from rising factorials in m, n, and m + n, generalizing Gauss's ₂F₁ to two complex variables.

**Problem.** Each Appell series satisfies a compatible system of two second-order linear PDEs whose local solution space has finite dimension and reduces to one-variable hypergeometric functions along singular lines.

**How the definition helps.** Expressing the coefficients as ratios of Pochhammer symbols lets Euler operators x∂<sub>x</sub> and y∂<sub>y</sub> shift indices by 1, turning recurrence identities directly into the Appell PDE system (our own). Analytic continuation across singular curves then follows from Euler-type integral representations.

**Wikipedia:** [Appell series](https://en.wikipedia.org/wiki/Appell_series). It says: “Appell series are a set of four hypergeometric series F<sub>1</sub>, F<sub>2</sub>, F<sub>3</sub>, F<sub>4</sub> of two variables that were introduced by Paul Appell (1880) and that generalize Gauss's hypergeometric series ₂F₁ of one variable.”

**Sources:**

- P. Appell and J. Kampé de Fériet, Fonctions hypergéométriques et hypersphériques (1926)

### Weierstrass induction makes convergent power series Noetherian UFDs

**Remember:** Factoring germs into unit times Weierstrass polynomial reduces 𝒪ₙ to 𝒪ₙ₋₁\[w\], giving Noetherianity and UFD by induction.

*Makes the theorem clean to state or prove.* Rank \#4167. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 13F25, 58K20. arXiv math.CV, math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The ring 𝒪ₙ = ℂ{z<sub>1</sub>, …, z<sub>n</sub>} consists of convergent power series in n variables at the origin. Weierstrass preparation writes any z<sub>n</sub>-regular germ as a unit times a monic polynomial in z<sub>n</sub> with non-unit coefficients in 𝒪ₙ₋₁.

**Problem.** For every n ≥ 0, the local ring 𝒪ₙ of holomorphic germs at 0 ∈ ℂⁿ is both a Noetherian ring and a unique factorization domain.

**How the definition helps.** After a linear coordinate change makes a nonzero germ regular in z<sub>n</sub>, Weierstrass preparation and division transfer ideals and factorizations into the polynomial ring 𝒪ₙ₋₁\[z<sub>n</sub>\] (our own). Hilbert's basis theorem and Gauss's lemma then close the induction on n in two lines.

**Wikipedia:** [Weierstrass preparation theorem](https://en.wikipedia.org/wiki/Weierstrass_preparation_theorem). It says: “the Weierstrass preparation theorem … states that such a function is, up to multiplication by a function not zero at P, a polynomial in one fixed variable z, which is monic, and whose coefficients of lower degree terms are analytic functions in the remaining variables and zero at P.”

**Sources:**

- H. Grauert and R. Remmert, Analytische Stellenalgebren (1971)

### Łojasiewicz exponents bound zero-set distance by analytic size

**Remember:** Real analyticity bans infinitely flat vanishing, bounding dist(x, Z)<sup>α</sup> ≤ C\|f(x)\| and forcing gradient-flow convergence.

*Rules out counterexamples.* Rank \#5311. MSC 32B20 (Semi-analytic sets, subanalytic sets, and generalizations), 32C07, 14P15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a real-analytic function f on an open set U ⊂ ℝⁿ with zero set Z, a Łojasiewicz inequality gives compact-set constants C, α &gt; 0 with dist(x, Z)<sup>α</sup> ≤ C\|f(x)\|, and the gradient form \|f(x) − f(p)\|<sup>θ</sup> ≤ c\|∇f(x)\| with θ ∈ (0, 1).

**Problem.** Every real-analytic function satisfies both the distance and gradient Łojasiewicz inequalities on compact sets, solving the division problem for distributions and proving bounded gradient trajectories converge to single points.

**How the definition helps.** Real analyticity rules out flat C<sup>∞</sup> counterexamples like exp(−1/x²), so subanalytic cell decomposition / Weierstrass preparation forces polynomial-rate vanishing off Z (our own). The gradient exponent θ &lt; 1 makes the arc length of a gradient curve bounded by ∫ d(f<sup>1−θ</sup>) &lt; ∞.

**Wikipedia:** [Łojasiewicz inequality](https://en.wikipedia.org/wiki/%C5%81ojasiewicz_inequality). It says: “for any compact set K in U, there exist positive constants α and C such that, for all x in K, dist(x,Z)<sup>α</sup> ≤ C\|f(x)\|.”

**Sources:**

- S. Łojasiewicz, Ensembles semi-analytiques, IHES notes (1965)

### Radical ideals match analytic zero germs via Rückert's Nullstellensatz

**Remember:** Taking radicals of ideals in 𝒪ₙ sets up an exact bijection between radical ideals and germs of complex analytic sets.

*Makes the theorem clean to state or prove.* Rank \#1578. MSC 32B10 (Germs of analytic sets, local parametrization), 32B05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For an ideal I ⊂ 𝒪ₙ, its zero germ V(I) is the germ of common zeros of functions in I, and I(V(I)) is the ideal of all holomorphic germs vanishing on V(I). The radical √I consists of germs having a positive power in I.

**Problem.** By Rückert's analytic Nullstellensatz, I(V(I)) = √I for every ideal I ⊂ 𝒪ₙ, giving an order-reversing bijection between analytic set germs at 0 ∈ ℂⁿ and radical ideals of 𝒪ₙ.

**How the definition helps.** By Noether normalization for analytic algebras, a prime quotient 𝒪ₙ/𝔭 is a finite branched cover over a lower-dimensional polydisc 𝒪<sub>d</sub>, where vanishing on the cover forces the minimal Weierstrass polynomial to divide a power (our own). Just like Hilbert's algebraic Nullstellensatz, taking radicals discards nilpotent thickening to pin down exact geometry.

**Wikipedia:** [Hilbert's Nullstellensatz](https://en.wikipedia.org/wiki/Hilbert%27s_Nullstellensatz). It says: “Hilbert's Nullstellensatz … is a theorem that establishes a fundamental relationship between geometry and algebra … conditions for the existence of solutions to systems of multivariate polynomial equations over an algebraically closed field (such as the complex numbers ℂ).”

**Sources:**

- H. Grauert and R. Remmert, Coherent Analytic Sheaves (1984)

### Weierstrass polynomials turn analytic quotients into free modules

**Remember:** Dividing by a degree-d Weierstrass polynomial leaves unique degree &lt; d remainders, making 𝒪ₙ/(f) free of rank d over 𝒪ₙ₋₁.

*True by definition.* Rank \#8827. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Weierstrass polynomial of degree d in w is monic in w. Its lower coefficients are holomorphic germs in the other variables that vanish at the origin.

**Problem.** Let f be a holomorphic germ whose restriction to the w-axis vanishes to finite order d &gt; 0 at the origin. Modulo multiples of f, the powers of w of degrees zero through d − 1 form a basis over germs in the other variables.

**How the definition helps.** Weierstrass preparation writes f as a Weierstrass polynomial of degree d times a unit, so both generate the same ideal (our own proof). Weierstrass division by this monic polynomial gives each germ a unique remainder, a polynomial in w of degree below d. The remainder's coefficients are the unique coordinates in the basis 1, w, …, w<sup>(d−1)</sup>.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “where r = r(z,w) is a polynomial of degree &lt; k.”

**Sources:** none listed.

### Noether normalization represents analytic germs as branched covers

**Remember:** A finite subring 𝒪<sub>d</sub> ↪︎ 𝒪ₙ/𝔭 turns every d-dimensional irreducible analytic germ into a finite branched cover of ℂ<sup>d</sup>.

*Makes the theorem clean to state or prove.* Rank \#7243. MSC 32B10 (Germs of analytic sets, local parametrization), 32B05. arXiv math.CV, math.AC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Analytic Noether normalization (the local parametrization theorem) finds linear coordinates (z<sub>1</sub>, …, z<sub>d</sub>, z<sub>d+1</sub>, …, z<sub>n</sub>) so that a prime analytic algebra 𝒪ₙ/𝔭 is a finite module over 𝒪<sub>d</sub> = ℂ{z<sub>1</sub>, …, z<sub>d</sub>}.

**Problem.** Every irreducible d-dimensional complex analytic set germ (X, 0) projects finitely onto a polydisc in ℂ<sup>d</sup>, forming a finite-sheeted unramified covering outside a proper analytic discriminant locus.

**How the definition helps.** Repeatedly applying Weierstrass preparation eliminates one variable at a time until no nontrivial relation remains among the first d coordinates, making the ring extension finite (our own). Geometrically, finiteness turns the coordinate projection into a proper finite-to-one branched cover, making dimension and local structure transparent.

**Wikipedia:** [Noether normalization lemma](https://en.wikipedia.org/wiki/Noether_normalization_lemma). It says: “the inclusion map S↪︎A induces a surjective finite morphism of affine varieties X→𝔸<sub>k</sub><sup>d</sup>: that is, any affine variety is a branched covering of affine space.”

**Sources:**

- E. M. Chirka, Complex Analytic Sets (1989)

### Dimension excess forces analytic closures across smaller loci

**Remember:** Requiring every branch of M to have dimension &gt; dim F blocks accumulation walls, so M̄ extends analytically across F.

*Rules out counterexamples.* Rank \#9268. MSC 32B15 (Analytic subsets of affine space), 32D20. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let F be a closed complex analytic subset of a domain D ⊂ ℂⁿ of dimension &lt; k, and let M be a closed analytic subset of D ∖ F every irreducible component of which has dimension at least k.

**Problem.** By the Remmert–Stein theorem, the topological closure M̄ in D is a complex analytic subset of D.

**How the definition helps.** When dim M &gt; dim F, generic (n − k)-planes miss F near a boundary point so M projects finitely onto a k-polydisc punctured along a proper analytic set, where elementary symmetric functions of the sheet coordinates extend by Riemann's extension theorem (our own). Without the dimension gap, sequences like {(1/m, 0)} accumulate at {0} non-analytically.

**Wikipedia:** [Remmert–Stein theorem](https://en.wikipedia.org/wiki/Remmert%E2%80%93Stein_theorem). It says: “if F is an analytic set of dimension less than k in some complex manifold D, and M is an analytic subset of D – F with all components of dimension at least k, then the closure of M is either analytic or contains F.”

**Sources:**

- R. Remmert and K. Stein, Über die wesentlichen Singularitäten analytischer Mengen, Math. Ann. (1953)

### Malgrange preparation extends Weierstrass division to smooth germs

**Remember:** Extending Weierstrass division from analytic to C<sup>∞</sup> germs turns finite-codimension quotients into finite module generation.

*Makes the theorem clean to state or prove.* Rank \#7586. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 58K40. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Malgrange preparation theorem states that if a smooth (C<sup>∞</sup>) germ f(x, t) vanishes to finite order k in t at the origin, every smooth germ g divides as g = qf + r with r polynomial in t of degree &lt; k.

**Problem.** A finitely generated module M over C<sup>∞</sup><sub>m</sub> is finitely generated over C<sup>∞</sup><sub>n</sub> via a smooth map germ φ if and only if the finite-dimensional quotient M/φ\*(𝔪<sub>n</sub>)M spans M modulo 𝔪<sub>n</sub>.

**How the definition helps.** Even though C<sup>∞</sup> functions lack convergent Taylor series, smooth division by generic polynomials replicates the Weierstrass algebraic engine (our own). That lets Nakayama's lemma upgrade infinitesimal (jet-level) generation to local C<sup>∞</sup> generation, powering Mather's singularity theory.

**Wikipedia:** [Malgrange preparation theorem](https://en.wikipedia.org/wiki/Malgrange_preparation_theorem). It says: “the Malgrange preparation theorem is an analogue of the Weierstrass preparation theorem for smooth functions. It was conjectured by René Thom and proved by B. Malgrange.”

**Sources:**

- B. Malgrange, Ideals of Differentiable Functions (1966)

### Weierstrass discriminants isolate the analytic branch locus

**Remember:** Vanishing of the polynomial discriminant marks colliding roots, so off its zero set a Weierstrass cover splits into sheets.

*True by definition. Confidence: medium.* Rank \#3805. MSC 32B10 (Germs of analytic sets, local parametrization), 32B05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The discriminant of a monic polynomial is the product of the squared differences of its roots, so it vanishes exactly when two roots collide. A Weierstrass polynomial is monic in w, and its lower coefficients are holomorphic in the other variables, the base, and vanish at the base origin.

**Problem.** Near the origin, a square-free Weierstrass polynomial defines separate holomorphic sheets above exactly those base points where its discriminant is nonzero. Each sheet projects isomorphically onto a neighborhood of the base point.

**How the definition helps.** Where the discriminant is nonzero the roots are simple, and the implicit function theorem gives a holomorphic sheet through each (our own comparison). Where it vanishes, a repeated root gives a fiber point of multiplicity above one, so the sheets do not separate. Symmetry makes the root product a polynomial in the coefficients, so the discriminant is a holomorphic function on the base.

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “The discriminant of a polynomial over a field is zero if and only if the polynomial has a multiple root in some field extension.”

**Sources:** none listed.

### Global subanalyticity forces finitely many connected components

**Remember:** Requiring subanalyticity after compactifying ℝⁿ into (−1,1)ⁿ lets local finiteness and compactness bound total components.

*Rules out counterexamples.* Rank \#11552. MSC 32B20 (Semi-analytic sets, subanalytic sets, and generalizations), 32B25. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set in ℝⁿ is globally subanalytic if it stays subanalytic, even at the walls, after x ↦ x/√(1 + x²) squeezes each coordinate into (−1, 1). Subanalytic means locally a projection of a bounded set cut out by finitely many real analytic equations and inequalities.

**Problem.** Every globally subanalytic set has finitely many connected components.

**How the definition helps.** Subanalytic sets have locally finitely many components, so the squeezed set has finitely many near each point of the closed cube (our own). The closed cube is compact, so finitely many such neighborhoods cover it (our own). The integers fail the test, because their squeezed images accumulate at both walls (our own).

**Paper or page:** [On subanalytic geometry](https://arxiv.org/abs/2507.23622v1). It says: “Globally subanalytic sets have only finitely many connected components.”

**Sources:** none listed.

### Weierstrass norms project common zero germs onto the base

**Remember:** Taking the determinant of multiplication by g modulo a Weierstrass polynomial P eliminates w to cut out the projected zeros.

*True by definition. Confidence: medium.* Rank \#12833. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let P be a Weierstrass polynomial in w, monic with lower coefficients holomorphic on the base and vanishing at the origin. Multiplication by a holomorphic germ g on functions modulo P is a linear map over the base, and its determinant is the norm of g.

**Problem.** Near the origin, the projection of the common zero set of P and g onto the remaining coordinates is the zero set of the norm.

**How the definition helps.** At a base point, multiplication by g modulo P is singular exactly when g vanishes at some root of P above that point, even when roots repeat (our own argument). Weierstrass division gives the basis 1, w, …, w<sup>(d−1)</sup>, so the norm is a holomorphic function on the base. It therefore vanishes exactly on the projection of the common zeros.

**nLab:** [Weierstrass preparation theorem](https://ncatlab.org/nlab/show/Weierstrass+preparation+theorem). It says: “where r = r(z,w) is a polynomial of degree &lt; k.”

**Sources:** none listed.

### Ideal sums capture thick intersections for analytic gluing

**Remember:** Giving unions ideal I∩J and intersections ideal I+J makes compatible pairs glue uniquely by a one-line exact sequence.

*Rules out counterexamples.* Rank \#11750. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32C15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For closed analytic subspaces with ideals I and J, the union has ideal I ∩ J and the intersection has ideal I + J, which can record tangency. Functions on a subspace are holomorphic functions modulo its ideal.

**Problem.** Holomorphic germs on the union correspond to pairs of germs that agree modulo the ideal of the intersection.

**How the definition helps.** If f and g agree modulo I + J, write f − g = i + j with i ∈ I and j ∈ J; then f − i = g + j restricts to both, uniquely modulo I ∩ J (our own). For y = 0 and y = x², the ideal (y, x²) tells 0 from x, although both vanish at the origin (our own).

**Wikipedia:** [Complex analytic variety](https://en.wikipedia.org/wiki/Complex_analytic_variety). It says: “Define a sheaf of rings on X by letting 𝒪ₓ be the restriction to X of 𝒪ᵤ/(f₁, …, fₖ)”

**Sources:** none listed.

### Bounded semianalytic projections stay subanalytic

**Remember:** Defining subanalytic sets as projections of relatively compact semianalytic sets closes the class under projection.

*Rules out counterexamples.* Rank \#13398. MSC 32B20 (Semi-analytic sets, subanalytic sets, and generalizations), 32B25. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A semianalytic set is locally cut out by finitely many real analytic equations and inequalities. A subanalytic set is locally the projection of a relatively compact semianalytic set, one whose closure is compact.

**Problem.** The linear projection of a relatively compact semianalytic subset of Euclidean space is subanalytic.

**How the definition helps.** The given set is itself a relatively compact semianalytic set that projects onto the image, so the image is subanalytic by definition (our own). Without compact closure, projecting {xz = 1, y = sin z} gives a set meeting the x-axis in the points 1/(kπ), which accumulate at 0 (our own). A subanalytic set meets a line in a locally finite union of points and intervals, so that image is not subanalytic (our own).

**Wikipedia:** [Subanalytic set](https://en.wikipedia.org/wiki/Subanalytic_set). It says: “projections of semianalytic sets are in general not semianalytic.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Semianalytic and subanalytic sets (1988)](https://doi.org/10.1007/bf02699126)

### Local analytic algebras determine germ maps

**Remember:** Quotienting convergent power series by local equations turns germ maps into unital local ℂ-algebra maps.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12874. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The local algebra of a complex analytic germ is the ring of convergent power series modulo the equations of the space near the point. A local algebra map is complex-linear, multiplicative, sends 1 to 1, and sends functions vanishing at one point to functions vanishing at the other.

**Problem.** Each local complex algebra map between the local algebras of two complex analytic germs comes from a unique holomorphic map in the reverse direction.

**How the definition helps.** The images of the coordinate functions define a candidate holomorphic map (our own argument). Its pullback agrees with the given map on polynomials, hence modulo every power of the maximal ideal. Krull's intersection theorem turns agreement to all orders into equality, even when nilpotents are present.

**Wikipedia:** [Complex analytic variety](https://en.wikipedia.org/wiki/Complex_analytic_variety). It says: “Morphisms of complex analytic varieties are defined to be morphisms of the underlying locally ringed spaces”

**Sources:** none listed.

### Dolbeault cohomology turns cup products into wedges

**Remember:** Computing holomorphic form cohomology via ∂̄-closed (p,q)-forms turns abstract cup products into wedge products.

*True by definition. Confidence: medium.* Rank \#935. MSC 32C35 (Analytic sheaves and cohomology groups), 32W05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Dolbeault cohomology of a complex manifold takes smooth forms of type (p,q), with p differentials dzⱼ and q differentials dz̄ₖ, that are killed by ∂̄. Two such forms give the same class when they differ by a form ∂̄γ.

**Problem.** On a complex manifold, Dolbeault classes compute the sheaf cohomology of holomorphic forms. Under this identification the cup product is the wedge product of forms, with the usual graded signs.

**How the definition helps.** Because ∂̄ obeys the graded product rule, a wedge of two ∂̄-closed forms is ∂̄-closed, and it is ∂̄-exact if one factor is (our own). So the wedge product is well defined on classes (our own). The Dolbeault lemma and partitions of unity resolve holomorphic forms by smooth forms, and the wedge product on this resolution computes the cup product (our own).

**nLab:** [Dolbeault theorem](https://ncatlab.org/nlab/show/Dolbeault+theorem). It says: “its Dolbeault cohomology in bi-degree (p,q) is naturally isomorphic to the abelian sheaf cohomology in degree q”

**Sources:** none listed.

### Oka's theorem makes the holomorphic structure sheaf coherent on ℂⁿ

**Remember:** Local finite generation of holomorphic matrix kernels makes 𝒪<sub>ℂⁿ</sub> coherent, powering Cartan–Serre sheaf theory.

*Makes the theorem clean to state or prove.* Rank \#4393. MSC 32C35 (Analytic sheaves and cohomology groups), 32B05. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sheaf of 𝒪<sub>X</sub>-modules is coherent if it is locally finitely generated and the kernel of every local map 𝒪<sub>U</sub><sup>p</sup> → ℱ\|<sub>U</sub> is locally finitely generated. In particular, 𝒪<sub>ℂⁿ</sub> is coherent if the relation sheaf ker(𝒪<sub>U</sub><sup>p</sup> → 𝒪<sub>U</sub>) of any tuple of holomorphic functions is locally finitely generated.

**Problem.** By the Oka coherence theorem (1950), the structure sheaf 𝒪<sub>X</sub> of every complex manifold (and complex analytic space) is coherent, so finite presentation equals coherence.

**How the definition helps.** While Noetherianity of stalks gives finite generation at a single point, coherence demands uniform generators on an entire neighborhood; Oka proves this by induction on n using Weierstrass division to pass from 𝒪<sub>U</sub>-relations to polynomial relations over 𝒪<sub>U′</sub>\[z<sub>n</sub>\] (our own). Once 𝒪<sub>X</sub> is coherent, kernels, cokernels, and images of maps between coherent sheaves stay coherent automatically.

**Wikipedia:** [Oka coherence theorem](https://en.wikipedia.org/wiki/Oka_coherence_theorem). It says: “the Oka coherence theorem, proved by Kiyoshi Oka in 1950, states that the sheaf 𝒪<sub>ℂⁿ</sub> of holomorphic functions on ℂⁿ (and subsequently the sheaf 𝒪<sub>X</sub> of holomorphic functions on a complex manifold X) is coherent.”

**Sources:**

- H. Grauert and R. Remmert, Coherent Analytic Sheaves (1984)

### Canonical-bundle pairing makes Dolbeault cohomology self-dual

**Remember:** Wedging E-valued (0,q)-forms with E\*-valued (n,n−q)-forms and integrating makes H<sup>q</sup>(X,E)\* ≅ H<sup>n−q</sup>(X, E\* ⊗ K<sub>X</sub>).

*Makes the theorem clean to state or prove.* Rank \#3652. MSC 32C37 (Duality theorems for analytic spaces), 32C35. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a compact complex manifold X of dimension n with canonical line bundle K<sub>X</sub> = Ωⁿ<sub>X</sub>, the Serre pairing sends Dolbeault classes \[α\] ∈ H<sup>0,q</sup>(X, E) and \[β\] ∈ H<sup>n,n−q</sup>(X, E\*) to the scalar ∫<sub>X</sub> ⟨α ∧ β⟩.

**Problem.** By Serre duality, for every holomorphic vector bundle E on a compact complex manifold X of dimension n, the wedge-and-integrate pairing identifies H<sup>q</sup>(X, E)\* with H<sup>n−q</sup>(X, E\* ⊗ K<sub>X</sub>).

**How the definition helps.** Twisting by the canonical bundle K<sub>X</sub> supplies the missing (n, 0)-form factor needed so the wedge product has top degree (n, n) and integrates canonically over X without choosing a metric (our own). Nondegeneracy then follows from Hodge theory for the elliptic ∂̄-Laplacian on a Hermitian metric.

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “On an n-dimensional variety, the theorem says that a cohomology group H<sup>i</sup> is the dual space of another one, H<sup>n−i</sup>. Serre duality is the analog for coherent sheaf cohomology of Poincaré duality in topology, with the canonical line bundle replacing the orientation sheaf.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### Hyperplane slices preserve low-degree topology of projective spaces

**Remember:** Because X ∖ Y is Stein with handle indices ≤ n, hyperplane slicing fixes π<sub>k</sub> and H<sub>k</sub> below dim X − 1.

*Makes the theorem clean to state or prove.* Rank \#5383. MSC 32C18 (Topology of analytic spaces), 32J25. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an n-dimensional smooth complex projective analytic space X ⊂ ℙ<sup>N</sup> and a hyperplane H ⊂ ℙ<sup>N</sup>, the hyperplane section is Y = X ∩ H, whose complement X ∖ Y is a closed analytic submanifold of affine space ℂ<sup>N</sup> (hence Stein).

**Problem.** By the Lefschetz hyperplane theorem, the inclusion Y ↪︎ X induces isomorphisms on homotopy, homology, and cohomology in degrees k &lt; n − 1 and a surjection in degree n − 1.

**How the definition helps.** Since X ∖ Y is a Stein manifold of complex dimension n, a strictly plurisubharmonic exhaustion has Morse indices at most n (Andreotti–Frankel), so attaching X ∖ Y to Y only adds cells of real dimension ≥ n by Poincaré–Lefschetz duality (our own). Low-degree topology therefore cannot change.

**Wikipedia:** [Lefschetz hyperplane theorem](https://en.wikipedia.org/wiki/Lefschetz_hyperplane_theorem). It says: “the theorem says that for a variety X embedded in projective space and a hyperplane section Y, the homology, cohomology, and homotopy groups of X determine those of Y.”

**Sources:**

- J. Milnor, Morse Theory (1963)
- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### Proper embeddings into ℂ<sup>N</sup> characterize Stein manifolds intrinsically

**Remember:** Holomorphic convexity and separation give every n-dimensional Stein manifold a proper embedding into ℂ<sup>2n+1</sup>.

*Makes the theorem clean to state or prove.* Rank \#2211. MSC 32C22 (Embedding of analytic spaces), 32E10, 32Q35. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A complex manifold X is Stein if it is holomorphically convex, holomorphically separable, and has global holomorphic local coordinates at every point. A proper holomorphic embedding maps X biholomorphically onto a closed complex submanifold of ℂ<sup>N</sup>.

**Problem.** By the Remmert–Bishop–Narasimhan embedding theorem, every n-dimensional Stein manifold admits a proper holomorphic embedding into ℂ<sup>2n+1</sup> (and conversely every closed complex submanifold of ℂ<sup>N</sup> is Stein).

**How the definition helps.** Conversely, restricting coordinate functions from ℂ<sup>N</sup> immediately gives separation, coordinates, and holomorphic convexity on closed submanifolds (our own). In the forward direction, Baire-category transversality inside the Fréchet space 𝒪(X)<sup>2n+1</sup> builds a proper immersion that separates points and tangents.

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “a Stein manifold is a closed, complex submanifold of the vector space of n complex dimensions. More intrinsically it can be defined as a complex manifold admitting a proper holomorphic embedding into ℂⁿ for some n.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)

### Properness equates algebraic and analytic sections

**Remember:** Compactness of complex points powers Serre's GAGA: every global analytic section on a proper variety is algebraic.

*Makes the theorem clean to state or prove.* Rank \#1967. MSC 32C35 (Analytic sheaves and cohomology groups), 14F06. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex algebraic variety, separated and of finite type over ℂ, is proper if its complex points form a compact space in the usual topology.

**Problem.** On a proper complex variety, take a coherent algebraic sheaf, one with finitely many local generators and relations. Every global analytic section of its analytification comes from exactly one global algebraic section.

**How the definition helps.** The proper GAGA comparison theorem gives the bijection on global sections. Compactness is needed: on the affine line, exp(z) is a global analytic function with no algebraic counterpart (our own).

**nLab:** [GAGA](https://ncatlab.org/nlab/show/GAGA). It says: “Typically GAGA-type theorems hold for proper (compact) varieties, but not for non-proper varieties.”

**Sources:**

- [Jean-Pierre Serre, Géométrie algébrique et géométrie analytique (1956)](https://doi.org/10.5802/aif.59)

### Ringed zero-locus models unify smooth and singular analytic spaces

**Remember:** Modeling complex spaces as ringed spaces (V(I), 𝒪<sub>U</sub>/I) lets singular fibers and nilpotents behave functorially.

*Makes the theorem clean to state or prove.* Rank \#2138. MSC 32C15 (Complex spaces), 32B10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A complex analytic space (X, 𝒪<sub>X</sub>) is a locally ringed space locally isomorphic to a model space (V(I), (𝒪<sub>U</sub>/I)\|<sub>V(I)</sub>), where I is a coherent ideal sheaf of holomorphic functions on an open set U ⊂ ℂⁿ.

**Problem.** Complex analytic spaces form a category with fiber products, intersections, and base change that simultaneously contains complex manifolds, singular analytic varieties, and non-reduced infinitesimal neighborhoods.

**How the definition helps.** Keeping the quotient ring sheaf 𝒪<sub>U</sub>/I instead of only the point set V(I) remembers intersection multiplicities and tangent jets, so fiber products correspond directly to completed tensor products of local analytic algebras (our own). Grauert and Remmert's coherence theorems then extend sheaf cohomology cleanly to singular spaces.

**Wikipedia:** [Complex analytic variety](https://en.wikipedia.org/wiki/Complex_analytic_variety), [Analytic space](https://en.wikipedia.org/wiki/Analytic_space). It says: “Complex analytic varieties are locally ringed spaces that are locally isomorphic to local model spaces, where a local model space is an open subset of the vanishing locus of a finite set of holomorphic functions.”

**Sources:**

- H. Grauert and R. Remmert, Coherent Analytic Sheaves (1984)

### Wirtinger's inequality makes Kähler powers calibrate complex submanifolds

**Remember:** Since ω<sup>k</sup>/k! is closed and equals volume only on complex k-planes, every complex submanifold minimizes volume.

*True by definition.* Rank \#4958. MSC 32C25 (Analytic subsets and submanifolds), 32C30. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a Kähler manifold (M, ω), Wirtinger's inequality states that for every oriented real 2k-plane P ⊂ T<sub>x</sub> M, (ω<sup>k</sup>/k!)\|<sub>P</sub> ≤ vol<sub>P</sub>, with equality if and only if P is a complex k-dimensional subspace with its canonical orientation.

**Problem.** Every compact complex submanifold (or analytic cycle) Y of dimension k in a Kähler manifold minimizes 2k-dimensional volume in its homology class.

**How the definition helps.** Because dω = 0 makes φ = ω<sup>k</sup>/k! a closed calibration form, Stokes's theorem equates ∫<sub>Y</sub> φ = ∫<sub>Y′</sub> φ for any homologous competitor Y′ (our own). Wirtinger's inequality then gives Vol(Y) = ∫<sub>Y</sub> φ = ∫<sub>Y′</sub> φ ≤ Vol(Y′) in a single line.

**Wikipedia:** [Wirtinger inequality (2-forms)](https://en.wikipedia.org/wiki/Wirtinger_inequality_%282-forms%29), [Calibrated geometry](https://en.wikipedia.org/wiki/Calibrated_geometry). It says: “the Wirtinger inequality … relates the symplectic and volume forms of a hermitian inner product. It has important consequences in complex geometry, such as showing that the normalized exterior powers of the Kähler form of a Kähler manifold are calibrations.”

**Sources:**

- R. Harvey and H. B. Lawson, Calibrated geometries, Acta Math. (1982)

### Currents turn singular analytic sets into closed integration functionals

**Remember:** Viewing a k-variety as the functional φ ↦ ∫<sub>Z<sub>reg</sub></sub> φ makes singular varieties d-closed currents by Lelong.

*Makes the theorem clean to state or prove.* Rank \#3077. MSC 32C30 (Integration on analytic sets and spaces, currents), 58A25. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A de Rham current of dimension 2k on a complex manifold M is a continuous linear functional on compactly supported smooth 2k-forms. For a pure k-dimensional analytic set Z ⊂ M, its integration current \[Z\] pairs a test form φ with ∫<sub>Z<sub>reg</sub></sub> φ.

**Problem.** By Lelong's theorem, the integration current \[Z\] of any closed k-dimensional analytic subset has locally finite mass across the singular locus Z<sub>sing</sub> and is d-closed, d\[Z\] = 0, representing a cohomology class.

**How the definition helps.** Testing against smooth forms sidesteps singularities pointwise: Wirtinger's inequality bounds the area of Z<sub>reg</sub> via finite projections onto coordinate k-planes, and Stokes's theorem kills boundary terms around Z<sub>sing</sub> because its real codimension in Z is at least 2 (our own).

**Wikipedia:** [Current (mathematics)](https://en.wikipedia.org/wiki/Current_%28mathematics%29). It says: “a k-current in the sense of Georges de Rham is a functional on the space of compactly supported differential k-forms, on a smooth manifold M … in a geometric setting, they can represent integration over a submanifold.”

**Sources:**

- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Stein open covers reduce coherent sheaf cohomology to Čech data

**Remember:** Cartan's theorem B kills higher cohomology on every Stein overlap, so Leray's theorem makes Čech cohomology exact.

*Makes the theorem clean to state or prove.* Rank \#9474. MSC 32C35 (Analytic sheaves and cohomology groups), 32Q28. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A complex manifold is Stein if it embeds as a closed complex submanifold of some ℂᴺ. A Stein cover of a complex manifold is an open cover in which every nonempty finite intersection is Stein.

**Problem.** For a coherent analytic sheaf on a complex manifold, the Čech cohomology of a Stein cover equals the sheaf cohomology.

**How the definition helps.** By Cartan’s theorem B, a coherent analytic sheaf has no higher cohomology on a Stein manifold, hence on each finite intersection of the cover. Leray’s theorem says that Čech cohomology of a cover computes sheaf cohomology when the sheaf has no higher cohomology on any finite intersection.

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the positive-degree abelian sheaf cohomology with values in any analytic coherent sheaf on any Stein manifold vanishes”

**Sources:** none listed.

### Integral closure normalizes complex spaces by separating branches

**Remember:** Integrally closing local rings adjoins bounded weakly holomorphic germs, leaving singularities in codimension ≥ 2.

*True by definition.* Rank \#9661. MSC 32C20 (Normal analytic spaces), 14E05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A reduced complex space X is normal if every local ring 𝒪<sub>X,p</sub> is integrally closed in its total ring of fractions. Its normalization ν : X̃ → X is the unique finite bimeromorphic map from a normal complex space X̃.

**Problem.** Every reduced complex space X admits a unique normalization ν : X̃ → X, which separates local irreducible branches and leaves a singular locus of complex codimension at least two.

**How the definition helps.** Closing each stalk 𝒪<sub>X,p</sub> under monic integral equations over 𝒪<sub>X,p</sub> adds precisely the bounded weakly holomorphic germs, which form a coherent finite 𝒪<sub>X</sub>-algebra by Oka's finiteness theorem (our own). In codimension 1, integrally closed local rings are DVRs, forcing every codimension-1 singularity to disappear.

**Wikipedia:** [Normal scheme](https://en.wikipedia.org/wiki/Normal_scheme). It says: “an algebraic variety or scheme X is normal if it is normal at every point, meaning that the local ring at the point is an integrally closed domain … A variety X over a field is normal if and only if every finite birational morphism from any variety Y to X is an isomorphism.”

**Sources:**

- H. Grauert and R. Remmert, Coherent Analytic Sheaves (1984)

### Complexification embeds real-analytic structures in complex tubes

**Remember:** Extending real-analytic charts to complex variables embeds every C<sup>ω</sup> manifold as a totally real slice of a tube.

*Makes the theorem clean to state or prove.* Rank \#2810. MSC 32C05 (Real-analytic manifolds, real-analytic spaces), 32C15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Bruhat–Whitney complexification of a real-analytic manifold M is a complex manifold M<sup>ℂ</sup> containing M as a closed totally real submanifold of half real dimension, with an antiholomorphic involution fixing M.

**Problem.** Every paracompact real-analytic manifold M admits a complexification M<sup>ℂ</sup>, unique as a germ along M, and by Grauert's theorem M has a fundamental system of Stein open neighborhoods in M<sup>ℂ</sup>.

**How the definition helps.** Each real-analytic transition series automatically converges on a thin complex strip in ℂⁿ, so gluing sufficiently shrunk chart tubes produces M<sup>ℂ</sup> canonically (our own). Constructing a strictly plurisubharmonic exhaustion near M then turns the tube into a Stein manifold, unlocking Cartan's theorems A and B for real-analytic geometry.

**Wikipedia:** [Complexification](https://en.wikipedia.org/wiki/Complexification), [Analytic manifold](https://en.wikipedia.org/wiki/Analytic_manifold). It says: “the complexification of a vector space V over the field of real numbers … yields a vector space V<sup>ℂ</sup> over the complex number field, obtained by formally extending the scaling of vectors by real numbers to include their scaling by complex numbers.”

**Sources:**

- F. Bruhat and H. Whitney, Quelques propriétés fondamentales des ensembles analytiques-réels, Comment. Math. Helv. (1959)

### Properness preserves higher coherent cohomology under GAGA

**Remember:** Compactness of proper complex varieties rules out punctured-space failures, equating algebraic and analytic Hᵏ for every k.

*Rules out counterexamples.* Rank \#7493. MSC 32C35 (Analytic sheaves and cohomology groups), 14F06. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex algebraic variety is proper if its complex points form a compact space in the usual topology.

**Problem.** On a proper complex algebraic variety, analytification preserves every positive-degree cohomology group of a coherent algebraic sheaf.

**How the definition helps.** The comparison theorem for proper varieties gives the isomorphism in every degree. Compactness removes examples like the punctured plane ℂ² ∖ {0}, covered by the sets x ≠ 0 and y ≠ 0 (our own example). There exp(1/(xy)) gives an analytic class with infinitely many terms having both exponents negative, which no algebraic class matches (our own).

**Paper or page:** [Relative-Hyper GAGA Theorem](https://arxiv.org/abs/2409.01481v3). It says: “For every ℱ ∈ Cohₐₗɡ(X), there is an isomorphism H\*(X, ℱ) ≃ H\*(Xₐₙ, ℱₐₙ).”

**Sources:**

- [J.-P. Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 1–3](https://www.numdam.org/item/AIF_1956__6__1_0/)
- [Michèle Raynaud, Géométrie algébrique et géométrie analytique, SGA 1, Exposé XII, §4](https://grothendiecksga.com/read/sga1/fr/XII.html)

### Stratifications break singular analytic spaces into manifold pieces

**Remember:** Partitioning a singular space into smooth strata defines constructible sheaves as locally constant on each piece.

*Makes the theorem clean to state or prove.* Rank \#10858. MSC 32C18 (Topology of analytic spaces), 57N80. arXiv math.AT, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stratification of a complex analytic space X is a locally finite partition into disjoint smooth analytic submanifolds (strata) S\_α whose closures are unions of lower-dimensional strata. A sheaf on X is constructible if its restriction to each stratum is locally constant of finite rank.

**Problem.** Every complex analytic space admits a complex-analytic Whitney stratification, enabling inductive computation of cohomology, Euler characteristics, and constructible sheaf operations piece by piece.

**How the definition helps.** Separating the singular locus recursively splits X into smooth pieces where ordinary manifold topology and local systems apply (our own). Gluing the pieces along conical link neighborhoods then organizes global topological invariants of singular analytic spaces.

**Wikipedia:** [Stratified space](https://en.wikipedia.org/wiki/Stratified_space). It says: “a stratified space is a topological space that admits or is equipped with a stratification, a decomposition into subspaces, which are nice in some sense … On a stratified space, a constructible sheaf can be defined as a sheaf that is locally constant on each stratum.”

**Sources:**

- M. Goresky and R. MacPherson, Stratified Morse Theory (1988)

### Stein H¹ vanishing lifts coherent sections from subspaces

**Remember:** Writing restriction as F/IF puts extension obstructions in H¹(X, IF), which Cartan's theorem B kills on Stein manifolds.

*Makes the theorem clean to state or prove.* Rank \#7932. MSC 32C35 (Analytic sheaves and cohomology groups), 32E10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a closed analytic subspace Y with ideal sheaf I, the restriction of an analytic module F to Y is the quotient F/IF.

**Problem.** On a Stein manifold, every global section of the restriction of a coherent analytic sheaf to a closed analytic subspace extends to the manifold.

**How the definition helps.** The sequence 0 → IF → F → F/IF → 0 is exact (our own). By its long exact cohomology sequence, a global section of F/IF lifts to F when H¹(X, IF) vanishes (our own argument). IF is coherent, so Cartan’s theorem B makes this group vanish on a Stein manifold.

**nLab:** [Cartan theorem B](https://ncatlab.org/nlab/show/Cartan+theorem+B). It says: “On a Stein manifold Σ and for A an analytic coherent sheaf on Σ then all the positive-degree abelian sheaf cohomology groups of Σ with coefficients in A vanish”

**Sources:** none listed.

### Nash functions restore the implicit function theorem to real algebra

**Remember:** Adjoining real-analytic algebraic branches closes polynomials under the implicit function theorem finitely.

*Makes the theorem clean to state or prove.* Rank \#9993. MSC 32C07 (Real-analytic sets, complex Nash functions), 14P20, 58A07. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Nash function on an open semialgebraic subset U ⊂ ℝⁿ is a real-analytic function f : U → ℝ satisfying a nontrivial polynomial relation P(x, f(x)) = 0 identically on U.

**Problem.** The ring of Nash functions is Noetherian, closed under solving implicit equations with nonvanishing Jacobian, and approximates every smooth map between Nash manifolds by the Nash–Tognoli theorem.

**How the definition helps.** Pure polynomials fail the implicit function theorem (e.g., √(1 + x²) is non-polynomial), while general analytic functions lose algebraic finiteness; taking algebraic real-analytic germs gives the exact smallest Henselian closure containing polynomials (our own). Proving Artin–Mazur approximation then links Nash maps to algebraic morphisms.

**Wikipedia:** [Nash function](https://en.wikipedia.org/wiki/Nash_function). It says: “a Nash function on an open semialgebraic subset U ⊂ ℝⁿ is an analytic function f: U → ℝ satisfying a nontrivial polynomial equation P(x,f(x)) = 0 for all x in U … Nash functions are those functions needed in order to have an implicit function theorem in real algebraic geometry.”

**Sources:**

- J. Bochnak, M. Coste, and M.-F. Roy, Real Algebraic Geometry (1998)

### Cartan theorem A globalizes local equations of Stein subvarieties

**Remember:** Coherence of an analytic subset's ideal sheaf lets Cartan's theorem A generate every stalk by global holomorphic functions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9854. MSC 32C35 (Analytic sheaves and cohomology groups), 32E10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The ideal sheaf of a closed analytic subset A of a complex manifold consists of the local holomorphic functions that vanish on A.

**Problem.** On a Stein manifold, one that embeds properly in some ℂᴺ, every closed analytic subset is the common zero set of a family of global holomorphic functions.

**How the definition helps.** The ideal sheaf is coherent, meaning it has finite local lists of generators and relations. So Cartan’s theorem A gives global functions that generate it at every point, and all of them vanish on A. At a point outside A the ideal sheaf contains the constant 1 (our own). So the global functions generate 1 there, and at least one of them is nonzero there (our own argument).

**Paper or page:** [Deformation of nef adjoint canonical line bundles](https://arxiv.org/abs/2510.23967v1). It says: “Then ℱ is globally generated by its sections”

**Sources:** none listed.

### Normal spaces extend bounded weakly holomorphic germs

**Remember:** Normal spaces extend locally bounded functions across singularities, generalizing Riemann's removable theorem.

*True by definition. Confidence: medium.* Rank \#10083. MSC 32C20 (Normal analytic spaces), 32D20. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a reduced complex space, a weakly holomorphic function is holomorphic on the smooth points and locally bounded near the singular points. The space is normal if every weakly holomorphic germ extends holomorphically across its base point.

**Problem.** On a normal complex space, weakly holomorphic functions extend uniquely as holomorphic functions.

**How the definition helps.** The definition gives a holomorphic extension near each point (our own). Two extensions agree on the dense smooth part, hence everywhere because the space is reduced, so they glue to a unique global extension (our own). The analytic normality criterion makes this extension test equivalent to integrally closed local rings (our own).

**Wikipedia:** [Analytic space](https://en.wikipedia.org/wiki/Analytic_space). It says: “An analytic space is normal if every stalk of the structure sheaf is a normal ring (meaning an integrally closed integral domain).”

**Paper or page:** [Grauert-Riemenschneider multiplier ideal sheaves and the (optimal) Briançon-Skoda number](https://arxiv.org/abs/2104.14047v1). It says: “the sheaf of weakly holomorphic functions on X.”

**Sources:** none listed.

### Umbrella handles show why real-analytic ideal sheaves fail coherence

**Remember:** The real zero set x² − z y² = 0 grows a 1D handle z &lt; 0, forcing ideal generators to jump and breaking Cartan coherence.

*Rules out counterexamples.* Rank \#10691. MSC 32C07 (Real-analytic sets, complex Nash functions), 32C05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Whitney (or Cartan) umbrella is the real-analytic surface S = {(x, y, z) ∈ ℝ³ : x² − z y² = 0} (or z(x² + y²) − x³ = 0), consisting of a 2D sheet in z ≥ 0 together with the 1D stick x = y = 0 along z &lt; 0.

**Problem.** Unlike complex analytic subsets, whose ideal sheaves are always coherent by Cartan's theorem, the ideal sheaf of a real-analytic set need not be coherent—demonstrated by the Whitney–Cartan umbrella.

**How the definition helps.** At the origin the ideal of S is generated by x² − z y², whereas at every stick point (0, 0, z) with z &lt; 0 the local ideal jumps to (x, y), which is not generated by restrictions of generators at 0 (our own). Passing to coherent real-analytic sets (C-analytic sets) excludes such lower-dimensional real tails.

**Wikipedia:** [Whitney umbrella](https://en.wikipedia.org/wiki/Whitney_umbrella). It says: “the Whitney umbrella or Whitney's umbrella … is a specific self-intersecting ruled surface placed in three dimensions.”

**Sources:**

- H. Cartan, Variétés analytiques réelles et variétés analytiques complexes, Bull. Soc. Math. France (1957)

### Universal analytification automatically preserves fiber products

**Remember:** Characterizing Xᵃⁿ by morphisms from analytic spaces makes it a right adjoint shadow, so fiber products match by Yoneda.

*True by definition.* Rank \#9316. MSC 32C15 (Complex spaces), 14A15. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The analytification Xᵃⁿ of a complex scheme X of finite type is its set of complex points with holomorphic local functions. It is fixed by maps into it: for every complex analytic space Z, maps Z → Xᵃⁿ correspond exactly to maps Z → X of locally ringed spaces over ℂ.

**Problem.** Analytification takes a fiber product of complex schemes of finite type to the fiber product of their analytifications.

**How the definition helps.** Both spaces receive the same maps (our own). A map from an analytic space Z to either one is a pair of maps to the two factors that agree over the base. The Yoneda lemma then makes the two spaces canonically isomorphic (our own).

**nLab:** [analytification](https://ncatlab.org/nlab/show/analytification). It says: “For any complex analytic space Z, the morphism of locally ringed spaces Xᵃⁿ → X induces a bijection”

**Sources:** none listed.

### Coherent ideal sheaves algebraize thickened projective subspaces

**Remember:** Encoding thickened subspaces by coherent ideal sheaves lets GAGA match them bijectively with closed subschemes.

*Makes the theorem clean to state or prove.* Rank \#10018. MSC 32C35 (Analytic sheaves and cohomology groups), 32J25, 14F06. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A closed analytic subspace is a coherent ideal sheaf of local holomorphic equations, with functions taken modulo that ideal. So y = 0 and y² = 0 are different subspaces with the same points (our own). Coherent means the equations and their relations have finite local generating lists.

**Problem.** Every closed analytic subspace of a complex projective variety comes from a unique closed algebraic subscheme, even when it has nonzero nilpotent functions.

**How the definition helps.** A subspace is its ideal sheaf, a coherent analytic sheaf, so Serre’s comparison theorem gives a coherent algebraic sheaf with the same analytification. Full faithfulness makes its inclusion into the structure sheaf algebraic, and exactness keeps it injective, so it is an ideal (our own). Exactness also preserves the quotient, which recovers the subspace (our own).

**Paper or page:** [Relative-Hyper GAGA Theorem](https://arxiv.org/abs/2409.01481v3). It says: “For every coherent analytic sheaf 𝒢 on Xₐₙ, there exists a coherent algebraic sheaf ℱ on X such that ℱₐₙ ≃ 𝒢.”

**Sources:**

- [J.-P. Serre, Géométrie algébrique et géométrie analytique (1956), Théorèmes 1–3](https://www.numdam.org/item/AIF_1956__6__1_0/)

### Finite local presentations make pullback preserve sheaf coherence

**Remember:** Oka coherence equals finite presentation, and pullback preserves cokernels, so pulled-back sheaves stay coherent.

*True by definition.* Rank \#10585. MSC 32C35 (Analytic sheaves and cohomology groups). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sheaf on a complex analytic space is finitely presented if near each point it is the cokernel of a finite matrix 𝒪ᵖ → 𝒪ⁿ of holomorphic functions.

**Problem.** The pullback of a finitely presented sheaf along a holomorphic map of complex analytic spaces is finitely presented. By Oka’s theorem, the coherent sheaves are exactly the finitely presented ones, so pullback preserves coherent analytic sheaves (our own).

**How the definition helps.** Pullback is a tensor product, which preserves cokernels (our own argument). So the pulled-back sheaf is the cokernel of the same matrix with its entries composed with the map. That matrix is still finite, so the pullback is finitely presented.

**nLab:** [coherent sheaf](https://ncatlab.org/nlab/show/coherent+sheaf). It says: “finitely presented if there is an exact sequence of the form 𝒪ᵖ → 𝒪ⁿ → ℰ → 0 with p and n finite.”

**Sources:** none listed.

### Taking (0,k)-parts turns de Rham inclusion into Hodge projection

**Remember:** Projecting smooth k-forms to bidegree (0,k) converts d into ∂̄, identifying Hᵏ(X,ℂ) → Hᵏ(X,𝒪) with Hodge projection.

*True by definition.* Rank \#10581. MSC 32C35 (Analytic sheaves and cohomology groups), 14F25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On a complex manifold X, the (0, k) part of a smooth k-form keeps only its terms with no holomorphic differential dzⱼ. The cohomology Hᵏ(X, ℂ) is computed by smooth forms with d. The cohomology Hᵏ(X, 𝒪) of the sheaf 𝒪 of holomorphic functions is computed by (0, k)-forms with ∂̄.

**Problem.** For a compact Kähler manifold X, the inclusion of the constant sheaf ℂ into 𝒪 induces a map Hᵏ(X,ℂ) → Hᵏ(X,𝒪). This map is the projection of the Hodge decomposition, which splits Hᵏ(X,ℂ) by type, onto the summand H⁰˒ᵏ(X) ≅ Hᵏ(X,𝒪).

**How the definition helps.** Taking the (0, k) part turns d into ∂̄, because d of a term with some dzⱼ still contains a dzⱼ (our own). So under the de Rham and Dolbeault theorems, the inclusion of ℂ into 𝒪 becomes the map that takes the (0, k) part of a form (our own). On a compact Kähler manifold, the Hodge decomposition makes it the projection onto the summand H⁰˒ᵏ(X).

**Paper or page:** [Generic vanishing theorem for Fujiki class C](https://arxiv.org/abs/2309.09738v1). It says: “coincides with the projection Hᵏ(X, ℂ) → H⁰˒ᵏ(X) given by the Hodge decomposition”

**Sources:** none listed.

### Reduced analytic spaces ignore nilpotent structure

**Remember:** Quotienting local rings by nilpotents lets every map from a reduced space factor uniquely through the reduction.

*True by definition. Confidence: medium.* Rank \#6391. MSC 32C15 (Complex spaces), 32B05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A complex analytic space is reduced if it has no nonzero nilpotent local functions, that is, no nonzero function with a power equal to zero. Its reduction keeps the points and divides each local ring by its nilpotents.

**Problem.** Every holomorphic map from a reduced space to a complex analytic space factors uniquely through the target’s reduction.

**How the definition helps.** A holomorphic map pulls a nilpotent function back to a nilpotent function, which is zero on a reduced source (our own). So pullback kills the nilpotents of the target and factors uniquely through the quotient rings of the reduction (our own). These local factorizations agree on overlaps and glue (our own).

**Wikipedia:** [Analytic space](https://en.wikipedia.org/wiki/Analytic_space). It says: “An analytic space is reduced if every local model for the space is defined by a radical sheaf of ideals.”

**Sources:** none listed.

### Bott–Chern classes map to de Rham and Dolbeault

**Remember:** Quotienting d-closed (p,q)-forms by ∂∂̄-exact forms yields classes mapping cleanly to both cohomologies.

*True by definition.* Rank \#12777. MSC 32C35 (Analytic sheaves and cohomology groups). arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** On a complex manifold the exterior derivative splits as d = ∂ + ∂̄. A Bott–Chern class is a form of type (p, q), with p holomorphic and q antiholomorphic differentials, killed by both ∂ and ∂̄. Two such forms give the same class when they differ by ∂∂̄β.

**Problem.** Every Bott–Chern class determines a de Rham class, computed with the full derivative, and a Dolbeault class, computed with ∂̄.

**How the definition helps.** A form killed by ∂ and ∂̄ is killed by d and by ∂̄, so it gives a de Rham class and a Dolbeault class. Changing it by ∂∂̄β changes it by d(∂̄β) and by ∂̄(−∂β), which is zero in both groups (our own).

**Wikipedia:** [Bott–Chern cohomology](https://en.wikipedia.org/wiki/Bott%E2%80%93Chern_cohomology). It says: “The theory admits canonical morphisms to de Rham and Dolbeault cohomology and to the related Aeppli cohomology.”

**Sources:** none listed.

### Pseudoconvexity yields weighted L² slice extension

**Remember:** Plurisubharmonic exhaustions make Ohsawa–Takegoshi L² extension from hyperplane slices work with bounds.

*Rules out counterexamples.* Rank \#5048. MSC 32D15 (Continuation of analytic objects in several complex variables), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain is pseudoconvex if it has a continuous plurisubharmonic exhaustion: a function, subharmonic on every complex line, whose sublevel sets are relatively compact.

**Problem.** In a bounded pseudoconvex domain in ℂⁿ, take a weight exp(−φ) with φ plurisubharmonic. Every holomorphic function on a hyperplane slice that is square-integrable for this weight extends holomorphically with finite weighted norm.

**How the definition helps.** The Ohsawa–Takegoshi theorem solves the weighted ∂̄-equation on the sublevel sets of the exhaustion and gives the extension. Without pseudoconvexity it fails: on the shell 1 &lt; \|z\| &lt; 2 in ℂ², the function 1/z₂ on the slice z₁ = 0 is square-integrable (our own). It cannot extend, because Hartogs’s theorem would fill the hole and make 1/z₂ holomorphic on a disc (our own).

**Paper or page:** [A Hilbert Bundles Description of Complex Brunn-Minkowski Theory](https://arxiv.org/abs/2305.07476v1). It says: “Let Ω be a pseudoconvex domain in ℂⁿ”

**Sources:**

- [T. Ohsawa and K. Takegoshi, On the extension of L² holomorphic functions (1987)](https://doi.org/10.1007/BF01166457)

### Tube envelopes fill convex hulls

**Remember:** Tube domains B + iℝⁿ have imaginary invariance, forcing holomorphic envelopes to fill conv(B) + iℝⁿ.

*Rules out counterexamples.* Rank \#10088. MSC 32D10 (Envelopes of holomorphy), 32Q02. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The tube over a connected open set B in ℝⁿ is B + iℝⁿ: all points whose real part lies in B, with any imaginary part.

**Problem.** Every holomorphic function on a tube domain extends to the tube over the convex hull of its real base. This larger tube is its envelope of holomorphy, the largest space of common continuation.

**How the definition helps.** Bochner’s tube theorem extends every holomorphic function on the tube to the tube over the convex hull of B. A convex tube is a domain of holomorphy, so no larger continuation exists (our own). The full imaginary directions matter (our own): Hazra and Porten give a truncated tube whose envelope has several sheets above a circle.

**Wikipedia:** [Bochner's tube theorem](https://en.wikipedia.org/wiki/Bochner%27s_tube_theorem). It says: “every function holomorphic on a tube domain in ℂⁿ can be extended to the convex hull of this domain.”

**Paper or page:** [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1). It says: “the envelope of holomorphy of D=X+iBᵣ universally covers a circle T⊂ℝ²∖X.”

**Sources:**

- [Bochner, Analytic and Meromorphic Continuation by Means of Green’s Formula (1943)](https://doi.org/10.2307/1969103)

### Lower-dimensional analytic sets never block analytic closures

**Remember:** Requiring every branch of M to have dimension &gt; dim F makes the closure of M across F automatically analytic.

*Rules out counterexamples.* Rank \#10474. MSC 32D15 (Continuation of analytic objects in several complex variables), 32C25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An analytic subset of a complex manifold D is locally the common zero locus of finitely many holomorphic functions, and its dimension is the maximal complex dimension of its smooth points. A pure-dimensional analytic set has all irreducible branches of the same dimension.

**Problem.** The Remmert–Stein theorem states that if F ⊂ D is an analytic set of dimension &lt; k and M ⊂ D ∖ F is an analytic set with every component of dimension ≥ k, then the closure of M in D is an analytic subset of D.

**How the definition helps.** Imposing the strict dimension gap dim F &lt; k rules out essential accumulation like {(1/n, 0)} approaching 0, so local projections onto ℂᵏ turn M into a finite branched cover whose symmetric elementary functions extend across the thin image of F (our own). The hard work is constructing good projections and proving boundedness of the defining Weierstrass polynomials near F.

**Wikipedia:** [Remmert–Stein theorem](https://en.wikipedia.org/wiki/Remmert%E2%80%93Stein_theorem). It says: “The theorem states that if F is an analytic set of dimension less than k in some complex manifold D, and M is an analytic subset of D – F with all components of dimension at least k, then the closure of M is either analytic or contains F.”

**Sources:**

- R. Remmert and K. Stein, Über die wesentlichen Singularitäten analytischer Mengen (1953)

### Boundary distance handles increasing unions

**Remember:** Testing pseudoconvexity via −log d(z, ∂D) plurisubharmonic passes effortlessly to increasing unions.

*True by definition.* Rank \#10625. MSC 32D05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A domain D other than ℂⁿ passes the distance test if −log of the distance to its complement is plurisubharmonic. Plurisubharmonic means subharmonic on every complex line.

**Problem.** An increasing union of domains of holomorphy in ℂⁿ is a domain of holomorphy. A domain of holomorphy is one whose holomorphic functions have no common holomorphic extension across its boundary.

**How the definition helps.** Domains of holomorphy are exactly ℂⁿ and the domains that pass the distance test, so test a union other than ℂⁿ (our own). When the domain grows, its distances grow, so −log of the distance falls (our own). The distances increase to the distance for the union, because each closed ball in the union eventually lies in one domain. So −log of the distance decreases to a finite limit, and such limits keep plurisubharmonicity (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “is an ascending sequence of domains of holomorphy, then their union”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Boundary distance characterizes pseudoconvex Riemann domains

**Remember:** Testing a Riemann domain by plurisubharmonic −log d(z) turns the inverse Levi problem into one curvature sign.

*True by definition.* Rank \#10696. MSC 32D26 (Riemann domains), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An unramified Riemann domain over ℂⁿ is a complex manifold X with a local biholomorphism π: X → ℂⁿ; its boundary distance d(z) is the radius of the largest open polydisc or Euclidean ball centered at π(z) that lifts homeomorphically to X around z.

**Problem.** Oka's lemma and theorem establish that an unramified Riemann domain over ℂⁿ is a domain of holomorphy (equivalently Stein) if and only if −log d(z) is plurisubharmonic.

**How the definition helps.** Defining the intrinsic boundary distance d(z) via maximal lifted balls transfers boundary convexity directly onto multi-sheeted envelopes without ambient coordinates, so −log d(z) acts as a canonical plurisubharmonic test function (our own). The hard work is Oka's global gluing across sheets using Cousin data and Heftungslemma.

**Wikipedia:** [Oka's lemma](https://en.wikipedia.org/wiki/Oka%27s_lemma). It says: “In mathematics, Oka's lemma, proved by Kiyoshi Oka, states that in a domain of holomorphy in ℂn, the function −log d(z) is plurisubharmonic, where d is the distance to the boundary. Furthermore, Oka's lemma is the inverse of Levi's problem (unramified Riemann domain over ℂn).”

**Sources:**

- K. Oka, Sur les fonctions analytiques de plusieurs variables IX (1953)

### Compactly supported H¹<sub>c</sub> proves Hartogs extension

**Remember:** Solving ∂̄u = ω with compact support forces u = 0 near infinity and extends holomorphic functions across holes.

*Makes the theorem clean to state or prove.* Rank \#6326. MSC 32D20 (Removable singularities in several complex variables), 32W05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The first compactly supported Dolbeault group of ℂⁿ consists of smooth compactly supported ∂̄-closed (0,1)-forms ω, modulo ∂̄u for smooth compactly supported u. When it vanishes, every such ω equals ∂̄u for a u that is zero far away (our own).

**Problem.** Let n ≥ 2 and let K be a compact subset of a domain D in ℂⁿ with D ∖ K connected. Every holomorphic function on D ∖ K extends holomorphically to D.

**How the definition helps.** Multiply f by a cutoff χ that is zero near K and one off a compact neighborhood of K; then ω = ∂̄(χf) is a compactly supported closed (0,1)-form (our own). For n ≥ 2 the group vanishes, so ω = ∂̄u with u compactly supported, holomorphic off the support of ω and zero on its unbounded part (our own). Then χf − u is holomorphic on D and equals f on an open set, so it extends f by the identity theorem (our own).

**Wikipedia:** [Hartogs's extension theorem](https://en.wikipedia.org/wiki/Hartogs%27s_extension_theorem). It says: “there exists a smooth and compactly supported function η on ℂⁿ with ∂̄η = ω.”

**Sources:**

- [Ehrenpreis, A new proof and an extension of Hartog’s theorem (1961)](https://doi.org/10.1090/s0002-9904-1961-10661-7)

### Holomorphic hulls preserve boundary distance

**Remember:** Defining holomorphic hulls by \|f(x)\| ≤ max<sub>K</sub> \|f\| keeps a compact set's hull equally far from ∂D.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11585. MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a compact set in a domain D of ℂⁿ. Its holomorphic hull is the set of x in D with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every holomorphic f on D.

**Problem.** In a proper domain of holomorphy, a nonempty compact set and its holomorphic hull have equal distances to the boundary in the maximum norm.

**How the definition helps.** Derivatives of holomorphic functions are holomorphic, so hull points obey the same bound for every derivative (our own). Cauchy estimates on K bound every derivative, and the hull inherits these bounds. So at each hull point every Taylor series converges on the polydisk of radius r, for any r below the distance from K to the boundary. If that polydisk left the domain, every function would extend across the boundary, which a domain of holomorphy forbids (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “The equivalence of 1, 2, 3 is the Cartan–Thullen theorem.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Tangential CR equations force one-sided holomorphic extension

**Remember:** Restricting ∂̄ to complex tangents defines CR functions, which nonvanishing Levi curvature extends to one side.

*Makes the theorem clean to state or prove.* Rank \#11950. MSC 32D15 (Continuation of analytic objects in several complex variables), 32V25. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a real hypersurface M ⊂ ℂⁿ, the CR structure L is the complex subbundle of holomorphic tangent vectors to M, and a CR function satisfies ∂̄<sub>b</sub> f = 0, meaning df vanishes on the conjugate bundle L̄.

**Problem.** Hans Lewy's extension theorem states that near any point of a smooth real hypersurface where the Levi form has a nonzero eigenvalue, every smooth CR function extends holomorphically to a fixed open set on the concave side of M.

**How the definition helps.** Isolating the tangential operator ∂̄<sub>b</sub> on L̄ captures exactly the boundary trace of holomorphicity; when the Levi form is nonzero, a family of analytic discs attached to M sweeps out an open one-sided neighborhood on which Cauchy integrals extend f (our own). The hard work is attaching Bishop analytic discs smoothly up to the boundary and verifying the extension solves full ∂̄ = 0.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “The subbundle L is called a CR structure on the manifold M. It gives rise to a canonical differential operator mapping locally defined functions to local sections of the dual bundle L∗. This is the ∂̄b-operator; it is defined by ∂̄bf=df↾L̄. A CR-function, which is a generalization of a holomorphic function, is a solution to the system of equations ∂̄bf=0.”

**Sources:**

- H. Lewy, On the local character of the solutions of an atypical linear differential equation in three variables and a related theorem for regular functions of two complex variables (1956)

### Analytic polyhedra supply boundary poles

**Remember:** Analytic polyhedra {\|f<sub>j</sub>\| &lt; 1} with compact closure put a pole 1/(f<sub>j</sub> − α) at every boundary point.

*True by definition.* Rank \#10430. MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f₁, …, fₖ be holomorphic functions on an open set D of ℂⁿ. The set where every \|fⱼ\| &lt; 1 is an analytic polyhedron if its closure is a compact subset of D.

**Problem.** Each connected component of an analytic polyhedron is a domain of holomorphy. That is, its holomorphic functions have no common holomorphic extension across any part of its boundary.

**How the definition helps.** At each boundary point p some \|fⱼ(p)\| = 1, so 1/(fⱼ − fⱼ(p)) is holomorphic inside and blows up at p (our own). So each boundary point p of a component carries a holomorphic function on the component that is unbounded near p. Our own proof uses these functions to block a common extension across any piece of the boundary.

**Wikipedia:** [Analytic polyhedron](https://en.wikipedia.org/wiki/Analytic_polyhedron). It says: “Every analytic polyhedron is a domain of holomorphy and it is thus pseudo-convex.”

**Sources:** none listed.

### Nonextendable functions are generic

**Remember:** Defining domains of holomorphy by local obstruction lets Baire category build totally singular functions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8846. MSC 32D05 (Domains of holomorphy). arXiv math.CV. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A domain of holomorphy D has no common extension across its boundary. For each ball B meeting the boundary and each nonempty open V in B ∩ D, some holomorphic function on D does not extend from V to B.

**Problem.** On a domain of holomorphy, functions with no local holomorphic extension form a dense countable intersection of open sets for uniform convergence on compact subsets.

**How the definition helps.** For each ball and open set, the functions that extend form a proper subspace, because some function does not extend. With countably many rational balls and integer bounds on the extension, each such set is closed with empty interior by Montel’s theorem (our own). Baire’s theorem makes the complement of their union a dense countable intersection of open sets.

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “There exists a function holomorphic on Ω that cannot be analytically continued beyond Ω.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Riemann domains give multi-sheeted holomorphy envelopes

**Remember:** Allowing locally biholomorphic sheets over ℂⁿ lets every domain admit a maximal envelope of holomorphy.

*Makes the theorem clean to state or prove.* Rank \#11235. MSC 32D10 (Envelopes of holomorphy), 32D26. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riemann domain over ℂⁿ is a connected complex manifold with a holomorphic map to ℂⁿ that is locally biholomorphic. Unlike a subset of ℂⁿ, it can have several points, on different sheets, over the same point of ℂⁿ.

**Problem.** Every domain in ℂⁿ has an envelope of holomorphy, the largest Riemann domain to which all its holomorphic functions continue. This envelope can have several points over the same point of ℂⁿ.

**How the definition helps.** Several sheets let continuations of one function take different values over the same point, so the envelope must be a Riemann domain rather than a subset (our own). Hazra and Porten construct a domain whose envelope has several sheets above a circle. The existence proof glues all continuations into such a space and checks that it is Hausdorff (our own).

**Paper or page:** [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1). It says: “the envelope of holomorphy of D=X+iBᵣ universally covers a circle T⊂ℝ²∖X.”

**Sources:**

- [Truncated tube domains with multi-sheeted envelope](https://arxiv.org/abs/2306.00441v1)

### Coherence of 𝒪 makes local syzygies glue globally

**Remember:** Proving that 𝒪<sub>ℂⁿ</sub> is coherent ensures local relation sheaves stay finitely generated near every point.

*Makes the theorem clean to state or prove.* Rank \#5475. MSC 32E40 (The Levi problem), 32B10, 32C35. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A sheaf of 𝒪<sub>X</sub>-modules is coherent if it is locally finitely generated and the kernel of every local morphism from a finite free sheaf 𝒪<sub>X</sub><sup>p</sup> is also locally finitely generated.

**Problem.** Oka's coherence theorem states that the structure sheaf 𝒪<sub>ℂⁿ</sub> of holomorphic functions on ℂⁿ (and hence on every complex manifold) is coherent.

**How the definition helps.** Formulating coherence as finite generation of both generators and their local syzygies creates an abelian category closed under kernels and cokernels, making Cartan's Theorems A and B and the sheaf-theoretic Levi solution possible (our own). The hard work is Oka's induction on dimension using Weierstrass preparation and division to control polynomial relations.

**Wikipedia:** [Oka coherence theorem](https://en.wikipedia.org/wiki/Oka_coherence_theorem). It says: “In mathematics, specifically algebraic geometry, the Oka coherence theorem, proved by Kiyoshi Oka in 1950, states that the sheaf 𝒪ℂn of holomorphic functions on ℂn (and subsequently the sheaf 𝒪X of holomorphic functions on a complex manifold X) is coherent.”

**Sources:**

- K. Oka, Sur les fonctions analytiques de plusieurs variables VII (1950)

### Pseudoconvex exhaustion solves the Levi problem

**Remember:** A continuous plurisubharmonic exhaustion turns global domain-of-holomorphy into a checkable convexity test.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1932. MSC 32E40 (The Levi problem), 32U05, 32U10. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain G in ℂⁿ is pseudoconvex if it has a continuous exhaustion function, one with relatively compact sublevel sets, that is subharmonic on every complex line.

**Problem.** A domain in ℂⁿ is a domain of holomorphy, one carrying a holomorphic function that cannot be continued beyond it, exactly when it is pseudoconvex.

**How the definition helps.** Being a domain of holomorphy is a global property, while pseudoconvexity can be checked near each boundary point (our own). On a domain of holomorphy, −log of the distance to the boundary is subharmonic on every complex line, which gives the easy direction. The converse is the Levi problem, solved by Oka and later by Hörmander’s L² methods (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity), [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy), [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “Pseudoconvex sets are important, as they allow for classification of domains of holomorphy.”

**Sources:**

- [H. Grauert, On Levi's Problem and the Imbedding of Real-Analytic Manifolds, Annals of Mathematics 68 (1958)](https://doi.org/10.2307/1970257)
- [K. Oka, Sur les fonctions analytiques de plusieurs variables VI. Domaines pseudoconvexes, Tohoku Mathematical Journal 49 (1942)](https://www.nara-wu.ac.jp/aic/gdb/nwugdb/oka/ko_ron/f/n06/p001.html)

### Coherent H¹ vanishing characterizes Stein manifolds

**Remember:** Testing H¹(X, ℱ) = 0 on ideal sheaves of discrete sets builds unbounded global functions, proving X is Stein.

*True by definition.* Rank \#4761. MSC 32E10 (Stein spaces), 32C35. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A complex manifold X is cohomologically Stein (Serre's criterion) if H¹(X, ℱ) = 0 for every coherent analytic sheaf ℱ on X.

**Problem.** Cartan's Theorem B and its converse (Serre) state that a complex manifold X is Stein if and only if H¹(X, ℱ) = 0 for every coherent analytic sheaf ℱ on X.

**How the definition helps.** Applying H¹(X, ℐ) = 0 to the ideal sheaf ℐ of a discrete sequence or a pair of points immediately yields surjective evaluation maps 𝒪(X) → 𝒪/ℐ, giving holomorphic separation, local coordinates, and unbounded functions on every discrete sequence (our own). The hard work is proving the forward direction (Theorem B) from Oka's coherence and Cartan's matrix lemma.

**Wikipedia:** [Cartan's theorems A and B](https://en.wikipedia.org/wiki/Cartan%27s_theorems_A_and_B). It says: “Theorem B is sharp in the sense that if H1(X, F) = 0 for all coherent sheaves F on a complex manifold X (resp. quasi-coherent sheaves F on a noetherian scheme X), then X is Stein (resp. affine); see (Serre 1956).”

**Sources:**

- J.-P. Serre, Quelques problèmes globaux relatifs aux variétés de Stein (1953)

### Holomorphic hulls keep products holomorphically convex

**Remember:** Defining holomorphic convexity by compact max-modulus hulls makes products inherit it via coordinate projections.

*True by definition.* Rank \#8225. MSC 32E05 (Holomorphically convex complex spaces, reduction theory), 32D05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a compact set in a domain D of ℂⁿ. Its holomorphic hull is the set of x in D with \|f(x)\| ≤ max<sub>K</sub> \|f\| for every holomorphic f on D.

**Problem.** The product of two domains of holomorphy is a domain of holomorphy. A domain of holomorphy is one whose holomorphic functions have no common holomorphic extension across its boundary.

**How the definition helps.** A function of one factor is holomorphic on the product, so the hull of K lies in the product of the hulls of its projections. By the Cartan–Thullen theorem, a domain is a domain of holomorphy exactly when every compact set has a compact holomorphic hull (our own). So the hulls of the projections are compact, and the hull of K is a closed subset of their product, hence compact (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “Ω₁ × Ω₂ is a domain of holomorphy.”

**Sources:**

- [Henri Cartan and Peter Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Mathematische Annalen 106 (1932), 617–647.](https://doi.org/10.1007/BF01455905)

### Exhausting unions of holomorphy domains stay holomorphically convex

**Remember:** Chaining Runge approximations along an increasing union G₁ ⊂ G₂ ⊂ ⋯ preserves holomorphic convexity in the limit.

*Makes the theorem clean to state or prove.* Rank \#10498. MSC 32E05 (Holomorphically convex complex spaces, reduction theory), 32D05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An increasing exhaustion of a domain G ⊂ ℂⁿ is a nested sequence of open subsets G₁ ⊂ G₂ ⊂ ⋯ with union G; G is holomorphically convex if the holomorphic hull of every compact K ⊂ G is compact in G.

**Problem.** The Behnke–Stein theorem states that the union of an increasing sequence of domains of holomorphy in ℂⁿ (or Stein manifolds) is again a domain of holomorphy (or Stein).

**How the definition helps.** Exhausting G by nested domains of holomorphy lets one compare compact hulls step by step, so either Oka–Weil approximation or the limit of plurisubharmonic distance functions transfers convexity to the union (our own). The hard work is establishing the Oka–Weil approximation theorem on analytic polyhedra needed for the original Levi-independent proof.

**Wikipedia:** [Behnke–Stein theorem](https://en.wikipedia.org/wiki/Behnke%E2%80%93Stein_theorem). It says: “In mathematics, especially several complex variables, the Behnke–Stein theorem states that a union of an increasing sequence Gk⊂ℂn (i.e., Gk⊂Gk+1) of domains of holomorphy is again a domain of holomorphy. It was proved by Heinrich Behnke and Karl Stein in 1938.”

**Sources:**

- H. Behnke and K. Stein, Konvergente Folgen von Regularitätsbereichen und die Meromorphiekonvexität (1938)

### Uniform slice norms force almost-everywhere boundary values

**Remember:** Uniform L<sup>p</sup> bounds on parallel boundary shells define Hardy spaces H<sup>p</sup> with almost-everywhere boundary traces.

*Rules out counterexamples.* Rank \#3224. MSC 32E35 (Global boundary behavior of holomorphic functions of several complex variables), 32A35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a smoothly bounded domain Ω ⊂ ℂⁿ (such as the unit ball), the Hardy space H<sup>p</sup>(Ω) consists of holomorphic functions whose L<sup>p</sup> integrals over parallel inner boundary hypersurfaces remain uniformly bounded.

**Problem.** Every function in H<sup>p</sup>(Ω) (0 &lt; p ≤ ∞) admits finite admissible (Korányi-approach) boundary limits almost everywhere on ∂Ω and is recovered from its boundary trace by the Poisson–Szegő integral when p ≥ 1.

**How the definition helps.** Uniform L<sup>p</sup> bounds across exhausting boundary levels provide weak-star compactness and maximal-function control, guaranteeing boundary traces even though holomorphic functions need not extend continuously to ∂Ω (our own). The hard work is proving the parabolic Korányi maximal inequality adapted to complex tangential directions.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “In real analysis Hardy spaces are spaces of distributions on the real n-space ℝn, defined (in the sense of distributions) as boundary values of the holomorphic functions. For 1≤p&lt;∞ these Hardy spaces are subsets of Lp spaces.”

**Sources:**

- W. Rudin, Function Theory in the Unit Ball of C<sup>n</sup> (1980)

### Stein acyclicity survives finite holomorphic maps

**Remember:** Defining Steinness by vanishing coherent H<sup>q</sup> makes finite pushforwards exact, so finite covers stay Stein.

*True by definition. Confidence: medium.* Rank \#10026. MSC 32E10 (Stein spaces). arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Here a complex space is Stein if every coherent analytic sheaf on it has zero cohomology in all positive degrees. A coherent analytic sheaf is one with finite local presentations.

**Problem.** The source of a finite holomorphic map to a Stein space is Stein. Here finite means proper with finite fibers.

**How the definition helps.** A finite map has a coherent direct image, by the finite mapping theorem, and no higher direct images, so cohomology upstairs equals cohomology downstairs (our own). Downstairs it vanishes because the target is Stein, so the source passes the test (our own). By Cartan’s criterion, this vanishing test agrees with the usual definition of a Stein space (our own).

**nLab:** [Cartan theorem B](https://ncatlab.org/nlab/show/Cartan+theorem+B). It says: “all the positive-degree abelian sheaf cohomology groups of Σ with coefficients in A vanish”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)

### Polynomial convexity enables uniform approximation

**Remember:** Separating every outside point by \|p(z)\| &gt; max<sub>K</sub> \|p\| is the exact condition for Oka–Weil approximation.

*Rules out counterexamples.* Rank \#11846. MSC 32E20 (Polynomial convexity, rational convexity, meromorphic convexity in several complex variables), 32E30, 46J30. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A compact set K in ℂⁿ is polynomially convex if for each point z outside K some polynomial p has \|p(z)\| &gt; max<sub>K</sub> \|p\|.

**Problem.** Every function holomorphic near a polynomially convex compact set in ℂⁿ can be approximated there uniformly by polynomials.

**How the definition helps.** The Oka–Weil theorem gives polynomial approximation on polynomially convex sets (our own). The condition removes the unit circle, whose polynomial hull is the closed disc by the maximum principle (our own). On the circle 1/z is no uniform limit of polynomials, since its integral is 2πi and theirs is zero (our own).

**Wikipedia:** [Oka–Weil theorem](https://en.wikipedia.org/wiki/Oka%E2%80%93Weil_theorem). It says: “every holomorphic function in an open neighborhood of K can be approximated uniformly on K”

**Sources:** none listed.

### Natural uniform algebras match maximal ideals to points

**Remember:** Closing polynomials in sup norm makes the maximal ideal space of P(K) equal the polynomial hull K̂.

*True by definition.* Rank \#7738. MSC 32E20 (Polynomial convexity, rational convexity, meromorphic convexity in several complex variables), 32E30. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A uniform algebra A on a compact Hausdorff space X is a uniformly closed unital subalgebra of C(X) that separates points; it is natural when every maximal ideal consists of functions vanishing at a single point of X.

**Problem.** For a compact set K ⊂ ℂⁿ, the maximal ideal space of the uniform closure P(K) of polynomials on K is canonically homeomorphic to the polynomial hull K̂, so P(K) is natural if and only if K is polynomially convex.

**How the definition helps.** Evaluating each multiplicative linear functional on the coordinate functions z₁, …, zₙ maps the Gelfand spectrum straight onto K̂, turning algebraic naturalness into geometric polynomial convexity (our own). The hard work is using Rossi's local maximum modulus principle and Oka–Weil to analyze analytic structure inside K̂ ∖ K.

**Wikipedia:** [Uniform algebra](https://en.wikipedia.org/wiki/Uniform_algebra). It says: “A uniform algebra A on X is said to be natural if the maximal ideals of A are precisely the ideals Mx of functions vanishing at a point x in X.”

**Sources:**

- E. L. Stout, Polynomial Convexity (2007)

### Ideal sums govern gluing on analytic intersections

**Remember:** Giving intersections the ideal sum I + J turns Stein function gluing into an exact Mayer–Vietoris sequence.

*Rules out counterexamples.* Rank \#12185. MSC 32E10 (Stein spaces). arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Two closed analytic subspaces with ideal sheaves I and J meet in the analytic intersection, whose ideal is I + J. Two functions agree on it when their local representatives differ by an element of I + J.

**Problem.** Two holomorphic functions on closed analytic subspaces of a Stein space extend to one global function exactly when their restrictions to the analytic intersection agree.

**How the definition helps.** Agreement modulo I + J is exactly what lets two functions glue to one function on the union, whose ideal is I ∩ J (our own). Cartan’s theorem B then extends that function to the whole Stein space (our own). On y = 0 and y = x², the functions 0 and x agree at the origin but not modulo (y, x²), so they do not glue (our own).

**Paper or page:** [Stein spaces and Stein algebras](https://arxiv.org/abs/2410.05521v1). It says: “Let S be a complex space. Let S₁ and S₂ be closed complex subspaces of S. Set T:=S₁∩S₂. The following diagram of sheaves on S is exact:”

**Sources:**

- [Olivier Benoist, Stein spaces and Stein algebras (2026)](https://doi.org/10.4064/ba260107-1-3)

### Holomorphic retracts preserve extension norms

**Remember:** A holomorphic retract r: 𝔻² → V extends every polynomial by pullback f ↦ f∘r without raising sup norm.

*Makes the theorem clean to state or prove.* Rank \#12087. MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32H02. arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A holomorphic retract of the bidisk is the image V of a holomorphic map r from the bidisk to itself that fixes each point of V. The set V is relatively polynomially convex when each point of the bidisk outside V has a polynomial whose modulus there exceeds its supremum on V.

**Problem.** Let V be a nonempty relatively polynomially convex subset of the bidisk 𝔻². Every polynomial restricted to V extends to a holomorphic function on 𝔻² with the same supremum norm exactly when V is a holomorphic retract.

**How the definition helps.** If r is a retraction, p ∘ r extends p from V and takes only values that p takes on V, so the norm is unchanged (our own). Agler and McCarthy prove the hard converse, building a retraction from norm-preserving extensions.

**Paper or page:** [Norm Preserving Extensions of Holomorphic Functions Defined on Varieties in ℂⁿ](https://arxiv.org/abs/2204.08517v1). It says: “Let V be a nonempty relatively polynomially convex subset of 𝔻². Every polynomial has a norm preserving extension to 𝔻² if and only if V is a holomorphic retract of 𝔻².”

**Sources:**

- [Agler and McCarthy, Norm preserving extensions of holomorphic functions from subvarieties of the bidisk (2003)](https://doi.org/10.4007/annals.2003.157.289)

### Runge approximation composes across Stein opens

**Remember:** Defining Runge pairs by uniform compact approximation makes transitivity V ⊂ U ⊂ X a two-step triangle estimate.

*True by definition.* Rank \#12149. MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Stein open subset U of a Stein space X is Runge in X if holomorphic functions on X approximate every holomorphic function on U. The approximation is uniform on each compact subset of U.

**Problem.** If V is Runge in U and U is Runge in X, then V is Runge in X.

**How the definition helps.** Approximate a function on V by one on U, then that one by one on X, on the same compact set; the errors add (our own).

**Paper or page:** [Étale cohomology of algebraic varieties over Stein compacta](https://arxiv.org/abs/2305.06054v3). It says: “The image of the restriction map 𝒪(S) → 𝒪(Ω) is dense, and Ω is Stein.”

**Sources:**

- [Olivier Benoist, Étale cohomology of algebraic varieties over Stein compacta (2025)](https://doi.org/10.1007/s00222-025-01323-2)

### Runge inclusions keep unions of Stein spaces Stein

**Remember:** Requiring uniform approximation on compacts lets increasing chains of Stein opens stay Stein at the limit.

*Makes the theorem clean to state or prove.* Rank \#12302. MSC 32E30 (Holomorphic, polynomial and rational approximation, and interpolation in several complex variables; Runge pairs), 32Q28, 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Stein open subset U of a Stein space X is Runge in X if holomorphic functions on X approximate every holomorphic function on U. The approximation is uniform on each compact subset of U.

**Problem.** An increasing countable union of Stein manifolds is Stein if each open inclusion is Runge.

**How the definition helps.** Runge inclusions let a function on one stage be approximated by functions on later stages, and with summable errors the limit is holomorphic on the whole union (our own). So global functions on the union still separate points, and the hull of each compact set stays compact (our own). These two properties characterize Stein manifolds (our own).

**Paper or page:** [Étale cohomology of algebraic varieties over Stein compacta](https://arxiv.org/abs/2305.06054v3). It says: “The image of the restriction map 𝒪(S) → 𝒪(Ω) is dense, and Ω is Stein.”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)
- [Olivier Benoist, Étale cohomology of algebraic varieties over Stein compacta (2025)](https://doi.org/10.1007/s00222-025-01323-2)

### Positive line-bundle curvature kills higher canonical cohomology

**Remember:** Requiring positive curvature on L makes harmonic (n, q)-forms vanish, reducing h⁰(K<sub>X</sub> ⊗ L) to Riemann–Roch.

*Rules out counterexamples.* Rank \#3951. MSC 32F32 (Analytical consequences of geometric convexity (vanishing theorems, etc.)), 32L20. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A holomorphic line bundle L on a compact complex manifold M is positive if it carries a Hermitian metric whose curvature (1,1)-form iΘ<sub>L</sub> is everywhere positive definite.

**Problem.** The Kodaira vanishing theorem states that for any positive holomorphic line bundle L on a compact Kähler n-manifold M with canonical bundle K<sub>M</sub>, H<sup>q</sup>(M, K<sub>M</sub> ⊗ L) = 0 for every q &gt; 0.

**How the definition helps.** Curvature positivity supplies a strict lower bound in the Bochner–Kodaira–Nakano energy identity for harmonic (n, q)-forms, forcing every harmonic representative to vanish when q &gt; 0 (our own). The hard work is establishing Hodge representation for bundle-valued Dolbeault cohomology and the Kähler commutation identities.

**Wikipedia:** [Kodaira vanishing theorem](https://en.wikipedia.org/wiki/Kodaira_vanishing_theorem). It says: “The statement of Kunihiko Kodaira's result is that if M is a compact Kähler manifold of complex dimension n, L any holomorphic line bundle on M that is positive, and KM is the canonical line bundle, then Hq(M,KM⊗L)=0 for q &gt; 0.”

**Sources:**

- K. Kodaira, On a differential-geometric method in the theory of analytic stacks (1953)

### Stein complements make Lefschetz hyperplane topology automatic

**Remember:** Recognizing X ∖ Y as a Stein manifold bounds Morse indices by n, forcing homology isomorphism up to dim − 1.

*Makes the theorem clean to state or prove.* Rank \#3916. MSC 32F27 (Topological consequences of geometric convexity), 14F25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a smooth n-dimensional complex projective variety X ⊂ ℙ<sup>N</sup> and a hyperplane section Y = X ∩ H, the complement U = X ∖ Y is a closed complex submanifold of ℂ<sup>N</sup> and therefore an n-dimensional Stein manifold.

**Problem.** The Lefschetz hyperplane theorem states that inclusion Y ↪︎ X induces isomorphisms on homology and homotopy groups in degrees &lt; n − 1 and surjections in degree n − 1.

**How the definition helps.** Because U = X ∖ Y is Stein, the Andreotti–Frankel Morse-index bound shows U has the homotopy type of a CW complex of real dimension ≤ n; Poincaré–Lefschetz duality immediately kills H<sub>k</sub>(X, Y) for k &lt; n (our own). The hard work is constructing a nondegenerate strictly plurisubharmonic exhaustion on U and applying Lefschetz duality cleanly.

**Wikipedia:** [Lefschetz hyperplane theorem](https://en.wikipedia.org/wiki/Lefschetz_hyperplane_theorem). It says: “More precisely, the theorem says that for a variety X embedded in projective space and a hyperplane section Y, the homology, cohomology, and homotopy groups of X determine those of Y.”

**Sources:**

- A. Andreotti and T. Frankel, The Lefschetz theorem on hyperplane sections (1959)

### Bochner–Kodaira–Nakano turns curvature positivity into vanishing

**Remember:** Writing Δ″ = Δ′ + \[iΘ, Λ\] exposes a nonnegative curvature operator that forces harmonic forms to vanish.

*True by definition.* Rank \#5733. MSC 32F32 (Analytical consequences of geometric convexity (vanishing theorems, etc.)), 32Q15, 32L20. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a Hermitian holomorphic vector bundle E over a Kähler manifold, the Chern connection splits into (1,0) and (0,1) parts D′ and D″ with Laplacians Δ′ and Δ″, curvature Θ, and Kähler dual Lefschetz operator Λ.

**Problem.** The Bochner–Kodaira–Nakano identity states that Δ″ = Δ′ + \[iΘ, Λ\], making Kodaira, Nakano, and Akizuki–Nakano vanishing theorems immediate consequences of positivity of \[iΘ, Λ\].

**How the definition helps.** Expressing the difference of the two nonnegative Laplacians Δ″ − Δ′ explicitly as the algebraic curvature commutator \[iΘ, Λ\] turns PDE vanishing into pointwise linear-algebra positivity (our own). The hard work is proving the Kähler commutation relations \[D″\*, L\] = iD′ on bundle-valued forms.

**Wikipedia:** [Bochner–Kodaira–Nakano identity](https://en.wikipedia.org/wiki/Bochner%E2%80%93Kodaira%E2%80%93Nakano_identity). It says: “In mathematics, the Bochner–Kodaira–Nakano identity is an analogue of the Weitzenböck identity for hermitian manifolds, giving an expression for the antiholomorphic Laplacian of a vector bundle over a hermitian manifold in terms of its complex conjugate and the curvature of the bundle and the torsion of the metric of the manifold.”

**Sources:**

- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Kobayashi distance makes all holomorphic maps contract

**Remember:** Defining the largest disc-contracting pseudometric makes every holomorphic map automatically distance-decreasing.

*True by definition.* Rank \#6541. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32Q45. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Kobayashi pseudometric on a complex space X is the largest pseudometric for which every holomorphic map from the unit disc, with its Poincaré metric, into X is distance-decreasing. X is Kobayashi hyperbolic if this pseudometric is a true metric.

**Problem.** Every holomorphic map between complex spaces is distance-decreasing for their Kobayashi pseudometrics. So every holomorphic map from ℂ to a Kobayashi hyperbolic space is constant.

**How the definition helps.** A disc in X followed by a holomorphic map f to Y is a disc in Y. So the pullback of d<sub>Y</sub> along f is a pseudometric on X that discs contract, and maximality gives d<sub>Y</sub>(f(x), f(y)) ≤ d<sub>X</sub>(x, y). The pseudometric of ℂ is zero, because ℂ contains arbitrarily large discs, which gives the second claim.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “the Kobayashi pseudometric dₓ is defined as the largest pseudometric on X such that dₓ(f(x),f(y)) ≤ ρ(x,y), for all holomorphic maps f from the unit disc D to X”

**Sources:**

- [S. Kobayashi, Invariant distances on complex manifolds and holomorphic mappings, Journal of the Mathematical Society of Japan 19 (1967)](https://doi.org/10.2969/jmsj/01940460)

### Plurisubharmonicity defines convexity on singular analytic spaces

**Remember:** Testing subharmonicity along holomorphic discs defines convexity intrinsically even on singular analytic spaces.

*Makes the theorem clean to state or prove.* Rank \#6870. MSC 32F17 (Other notions of convexity in relation to several complex variables), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An upper semicontinuous function u: X → \[−∞, ∞) on a complex analytic space X is plurisubharmonic if its pullback u∘f to the unit disc is subharmonic for every holomorphic map f: 𝔻 → X (equivalently, locally the restriction of a plurisubharmonic function on an ambient ℂ<sup>N</sup>).

**Problem.** Fornæss–Narasimhan proved that a complex space X is Stein if and only if it admits a continuous strictly plurisubharmonic exhaustion function, extending geometric convexity to singular spaces.

**How the definition helps.** Defining plurisubharmonicity by testing along holomorphic discs avoids smooth derivatives and ambient linear coordinates altogether, keeping convexity biholomorphically invariant across singularities (our own). The hard work is proving equivalence between disc-wise plurisubharmonicity and local ambient plurisubharmonic extension on singular spaces.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “On a Kähler manifold, plurisubharmonic functions form a subset of the subharmonic functions. However, unlike subharmonic functions (which are defined on a Riemannian manifold) plurisubharmonic functions can be defined in full generality on complex analytic spaces.”

**Sources:**

- J. E. Fornæss and R. Narasimhan, The Levi problem on complex spaces with singularities (1980)

### Disk chains lift Kobayashi distances through coverings

**Remember:** Because unit discs are simply connected, Kobayashi disc chains lift uniquely across every holomorphic covering.

*True by definition.* Rank \#12847. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32D26. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Kobayashi pseudodistance from x to y is the infimum of the total cost of chains of holomorphic disks from x to y. Each link is a holomorphic map from the unit disk through two consecutive points, costing the hyperbolic distance between their chosen preimages.

**Problem.** For a holomorphic covering map between connected complex manifolds, fix a lift of the starting point. The Kobayashi distance downstairs equals the infimum of the distances from this lift to all lifts of the endpoint.

**How the definition helps.** Each disk lifts through the covering with the same cost, because the unit disk is simply connected (our own). Lifting link after link turns a chain downstairs into a chain upstairs from the fixed lift to some lift of the endpoint (our own). Projecting a chain upstairs gives a chain downstairs of the same cost, which gives the other inequality (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “A complex space is Kobayashi hyperbolic if and only if its universal covering space is Kobayashi hyperbolic.”

**Sources:** none listed.

### Averaging discs makes Kobayashi balls convex

**Remember:** Taking infimum over holomorphic discs lets convex combinations of discs prove Kobayashi balls are convex.

*Makes the theorem clean to state or prove.* Rank \#13168. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lempert function of a domain at (x, y) is the infimum of the hyperbolic distance from a to b in the unit disc. The infimum runs over holomorphic discs f, maps from the unit disc into the domain, with f(a) = x and f(b) = y. The Kobayashi distance is the largest pseudodistance that is at most the Lempert function.

**Problem.** Every Kobayashi ball in a bounded convex domain is Euclidean convex.

**How the definition helps.** Discs into a convex domain can be averaged point by point, and there Lempert’s theorem makes the Kobayashi distance equal the Lempert function (our own). Join the center c to two points of the ball by discs f and g that reach them within the radius (our own). Reparametrize so that f(0) = g(0) = c and both reach their endpoints at the same parameter. Then any convex combination of f and g is a disc of the same cost, which bounds the Lempert function at the combined point (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “the Kobayashi pseudometric dₓ is defined as the largest pseudometric on X”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, Proposition 2.3.46 (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)
- [László Lempert, La métrique de Kobayashi et la représentation des domaines sur la boule, Theorem 1 (1981)](https://www.numdam.org/item/BSMF_1981__109__427_0/)

### Tautness produces extremal Kobayashi discs

**Remember:** Requiring normal-or-divergent disc sequences makes minimizing sequences converge to extremal Kobayashi discs.

*Makes the theorem clean to state or prove.* Rank \#13258. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex manifold X is taut if every sequence of holomorphic maps from the unit disc into X has a subsequence that converges locally uniformly or leaves every compact set. The Kobayashi length of a vector v at x is the infimum of \|a\| over discs f with f(0) = x and a f′(0) = v.

**Problem.** On a taut complex manifold every infinitesimal Kobayashi length is realized by a holomorphic disc and a scalar.

**How the definition helps.** Discs with f(0) = x cannot leave every compact set, so tautness gives a locally uniformly convergent subsequence of near-optimal discs. Their scalars are bounded, so they converge too (our own). Cauchy’s formula makes f′(0) converge, so the limit disc and scalar attain the infimum (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “The Kobayashi infinitesimal pseudometric is a Finsler pseudometric”

**Sources:**

- [Marco Abate, Iteration Theory of Holomorphic Maps on Taut Manifolds, proof of Proposition 2.3.34 (1989)](https://people.dm.unipi.it/abate/libri/libriric/files/IterationThTautMan2-3.pdf)

### Projective evaluation makes Bergman metrics Kähler

**Remember:** Pulling back Fubini–Study via evaluation lines immediately makes the Bergman metric Kähler and invariant.

*True by definition.* Rank \#12695. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Bergman space of a bounded domain in ℂⁿ consists of its square-integrable holomorphic functions. Sending a point z to the line spanned by evaluation at z is a holomorphic map into the projective space of the dual space. The Bergman metric is the pullback along this map of the Fubini–Study metric, the standard Kähler metric of projective space.

**Problem.** On a bounded domain in ℂⁿ the Bergman metric is a Kähler metric, a Hermitian metric whose associated two-form is closed.

**How the definition helps.** Pulling back a closed positive form along a holomorphic map keeps it closed, and keeps it positive when the derivative is injective. On a bounded domain, the constant and coordinate functions lie in the Bergman space, so evaluation detects every tangent direction (our own). The norm of evaluation at z is √K(z,z) for the Bergman kernel K, so the form has the usual potential log K(z,z) (our own).

**Wikipedia:** [Bergman metric](https://en.wikipedia.org/wiki/Bergman_metric). It says: “The Bergman metric is in fact a positive definite matrix at each point if G is a bounded domain.”

**Sources:**

- [Kobayashi, Geometry of bounded domains (1959)](https://doi.org/10.1090/s0002-9947-1959-0112162-5)

### Weakly vanishing kernels give Bergman completeness

**Remember:** Unit Bergman vectors tending weakly to 0 at ∂Ω prevent projective limits, forcing Bergman completeness.

*True by definition.* Rank \#12977. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a bounded domain, the Bergman kernel vector k<sub>z</sub> represents evaluation at z on the square-integrable holomorphic functions. The unit vectors k<sub>z</sub>/‖k<sub>z</sub>‖ vanish weakly at the boundary if their inner product with each fixed function tends to zero as z approaches the boundary.

**Problem.** If the unit vectors k<sub>z</sub>/‖k<sub>z</sub>‖ of a bounded domain vanish weakly at the boundary, the Bergman metric is complete. This metric pulls back the Fubini–Study metric, the standard metric on the projective space of lines, along z ↦ ℂk<sub>z</sub>.

**How the definition helps.** A pullback metric gives distances at least as large as those between the image lines, so a Cauchy sequence gives Cauchy lines (our own). These lines converge in projective Hilbert space, so after phase changes the unit vectors converge in norm, which weak vanishing forbids near the boundary (our own). So the sequence stays in a compact set and converges, since the metric induces the usual topology.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Kobayashi, Geometry of bounded domains (1959)](https://doi.org/10.1090/S0002-9947-1959-0112162-5)

### One preserved distance certifies complex geodesics

**Remember:** Defining complex geodesics by Carathéodory isometry lets Schwarz–Pick promote one preserved pair to all pairs.

*Makes the theorem clean to state or prove.* Rank \#13031. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A holomorphic map φ from the unit disc into a domain is a Carathéodory geodesic if it keeps every distance. That is, for all w and z, the Carathéodory distance between φ(w) and φ(z) equals the Poincaré distance between w and z. The Carathéodory distance between two points is the supremum of the Poincaré distances between their images under holomorphic maps into the disc (our own).

**Problem.** A holomorphic map from the unit disc into a domain in ℂⁿ is a Carathéodory geodesic if it keeps the distance of one pair of distinct points.

**How the definition helps.** Montel’s theorem gives a holomorphic map f into the disc that attains the Carathéodory distance at the given pair (our own). Then f ∘ φ maps the disc to itself and preserves one distance, so Schwarz–Pick makes it an automorphism. An automorphism keeps Poincaré distances, so f shows that the Carathéodory distance between φ(w) and φ(z) is at least the Poincaré distance between w and z. Schwarz–Pick gives the reverse inequality, so φ keeps every distance (our own).

**Wikipedia:** [Complex geodesic](https://en.wikipedia.org/wiki/Complex_geodesic). It says: “d(f(w), f(z)) = ρ(w, z) for all points w and z in Δ.”

**Sources:** none listed.

### Carathéodory distance solves two-point interpolation

**Remember:** Taking the supremum of disc-map Poincaré distances turns two-point interpolation into a distance bound.

*Makes the theorem clean to state or prove.* Rank \#12759. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Carathéodory pseudodistance between two points of a domain is the supremum of the Poincaré (hyperbolic) distance between their images under holomorphic maps into the unit disc.

**Problem.** A holomorphic map can take two distinct domain points to prescribed disc values exactly when their Poincaré distance is at most the source Carathéodory pseudodistance.

**How the definition helps.** By definition no map separates the two points more than the supremum. Montel’s theorem gives a map attaining it, and multiplying it by constants of modulus at most one gives every smaller separation (our own). Disc automorphisms then move the two images to the prescribed values (our own).

**Paper or page:** [Pick interpolation and invariant functions](https://arxiv.org/abs/2309.04796). It says: “For two distinct points $z<sub>1</sub>,z<sub>2</sub>\\in \\Omega $ we have \\begin{align}  \\mathscr {D}\_\\Omega (z<sub>1</sub>,z<sub>2</sub>)=\\mathscr {D}<sub>2</sub>=\\mathbb {D}<sup>2</sup> <sub>c<sup>\*\_\\Omega</sup> (z<sub>1</sub>,z<sub>2</sub>)</sub>. \\end{align}”

**Sources:**

- [Pick interpolation and invariant functions, Theorem 2.3](https://arxiv.org/abs/2309.04796)

### Slope stability builds Hausdorff moduli of vector bundles

**Remember:** Forbidding subbundles of larger degree-to-rank slope removes jumping families and yields Hausdorff bundle moduli.

*Rules out counterexamples.* Rank \#3772. MSC 32G08 (Deformations of fiber bundles), 14D20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The slope of a nonzero holomorphic vector bundle E over a compact Kähler manifold is μ(E) = deg(E)/rk(E). The bundle E is slope-stable (Mumford–Takemoto) if every proper nonzero coherent subsheaf F ⊂ E satisfies μ(F) &lt; μ(E).

**Problem.** Slope-stable vector bundles have only scalar automorphisms and form Hausdorff complex-analytic moduli spaces, while every bundle admits a unique canonical Harder–Narasimhan filtration with semistable quotients.

**How the definition helps.** Requiring μ(F) &lt; μ(E) immediately forces every nonzero morphism between stable bundles of equal slope to be an isomorphism, eliminating jumping orbits and non-scalar automorphisms that break separatedness of moduli (our own). The hard work is proving boundedness of semistable families and constructing the GIT or gauge-theoretic quotient.

**Wikipedia:** [Stable vector bundle](https://en.wikipedia.org/wiki/Stable_vector_bundle). It says: “In mathematics, a stable vector bundle is a (holomorphic or algebraic) vector bundle that is stable in the sense of geometric invariant theory. Any holomorphic vector bundle may be built from stable ones using Harder–Narasimhan filtration.”

**Sources:**

- S. Kobayashi, Differential Geometry of Complex Vector Bundles (1987)

### Hilbert polynomials stratify compact subspace moduli

**Remember:** Stratifying closed subspaces by Hilbert polynomial makes each moduli component a projective fine parameter space.

*True by definition.* Rank \#2855. MSC 32G10 (Deformations of submanifolds and subspaces), 14C05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Hilbert scheme Hilb<sup>P</sup>(X) (analytically, Douady's space of compact analytic subspaces) represents the functor of flat families of closed subspaces of X whose fibers have fixed Hilbert polynomial P.

**Problem.** Grothendieck (and Douady in the complex-analytic category) proved that the functor of flat families of closed subspaces of a projective variety (or any complex space) is representable, with first-order tangent space H⁰(Y, N<sub>Y/X</sub>).

**How the definition helps.** Fixing the discrete Hilbert polynomial P cuts the infinite moduli problem into bounded components whose Grassmannian quotients represent flat families universally, turning subspace deformation theory into cohomology of the normal bundle (our own). The hard work is proving Castelnuovo–Mumford regularity bounds (or Banach-analytic gluing for Douady spaces).

**Wikipedia:** [Hilbert scheme](https://en.wikipedia.org/wiki/Hilbert_scheme). It says: “In algebraic geometry, a branch of mathematics, a Hilbert scheme is a scheme that is the parameter space for the closed subschemes of some projective space (or a more general projective scheme), refining the Chow variety. The Hilbert scheme is a disjoint union of projective subschemes corresponding to Hilbert polynomials.”

**Sources:**

- A. Douady, Le problème des modules pour les sous-espaces analytiques compacts d'un espace analytique donné (1966)

### Short pants decompositions make thick moduli compact

**Remember:** Bounding shortest geodesics from below via Fenchel–Nielsen coordinates makes the ε-thick part of M<sub>g</sub> compact.

*True by definition.* Rank \#6701. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 30F60, 30F45. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The systole of a closed hyperbolic surface is the length of its shortest closed geodesic. The ε-thick part of the moduli space of closed hyperbolic surfaces of genus g ≥ 2, the space of these surfaces up to isometry, is the set of surfaces with systole at least ε. Fenchel–Nielsen coordinates describe a surface by a length ℓ<sub>i</sub> and a twist for each of the 3g − 3 curves of a pants decomposition, a set of disjoint curves that cut the surface into spheres with three holes.

**Problem.** For every ε &gt; 0 and every g ≥ 2, the ε-thick part of the moduli space of closed hyperbolic surfaces of genus g is compact. This is Mumford's compactness theorem.

**How the definition helps.** In Fenchel–Nielsen coordinates the thick part lies in the image of finitely many compact boxes, so it is compact (our own account of the usual proof; Mumford's own proof extends Mahler's theorem on lattices). Bers proved that every hyperbolic surface of genus g has a pants decomposition in which all lengths are at most a constant B<sub>g</sub>, and there are finitely many pants decompositions up to homeomorphism. So lengths in \[ε, B<sub>g</sub>\] and twists in \[0, ℓ<sub>i</sub>\] reach every thick surface, and the thick part is a closed subset of the image. The work went into the bound of Bers and into the theorem that Fenchel–Nielsen coordinates are continuous coordinates.

**Wikipedia:** [Mumford's compactness theorem](https://en.wikipedia.org/wiki/Mumford%27s_compactness_theorem), [Mahler's compactness theorem](https://en.wikipedia.org/wiki/Mahler%27s_compactness_theorem). It says: “Mumford's compactness theorem states that the space of compact Riemann surfaces of fixed genus g &gt; 1 with no closed geodesics of length less than some fixed ε &gt; 0 in the Poincaré metric is compact.”

**Sources:**

- [David Mumford, A remark on Mahler's compactness theorem, Proceedings of the American Mathematical Society 28 (1971) 289–294](https://doi.org/10.2307/2037802)
- [Lipman Bers, An inequality for Riemann surfaces, in Differential Geometry and Complex Analysis, Springer (1985) 87–93](https://doi.org/10.1007/978-3-642-69828-6_7)
- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Dual numbers linearize first-order complex deformations

**Remember:** Gluing charts over ℂ\[ε\]/(ε²) turns first-order deformations of X directly into H¹(X, T<sub>X</sub>) cocycles.

*True by definition.* Rank \#8870. MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A first-order deformation of a complex manifold X glues its charts, extended by the dual numbers ℂ\[ε\]/(ε²), so that setting ε = 0 recovers X.

**Problem.** First-order deformations of a compact complex manifold X, up to isomorphisms respecting that identification, correspond to first cohomology classes of its holomorphic vector fields.

**How the definition helps.** Because ε² = 0, each change of chart is the identity plus ε times a holomorphic vector field (our own). Composing two such chart changes adds their vector fields (our own). Compatibility on triple overlaps makes the vector fields a 1-cocycle, and changing charts adds a coboundary (our own). So isomorphism classes match first cohomology classes of holomorphic vector fields (our own).

**Wikipedia:** [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map). It says: “gives this 1-cochain as a 1-cocycle, hence a class”

**Sources:** none listed.

### Beltrami graphs expose complex integrability

**Remember:** Encoding deformed antiholomorphic bundles as graphs {v + μ(v)} turns integrability into ∂̄μ + ½\[μ,μ\] = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4939. MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Beltrami differential μ on a complex manifold is a smooth linear map from antiholomorphic tangent vectors to holomorphic ones. Its graph E is the set of vectors v + μ(v). When E and its conjugate are complementary, E proposes new antiholomorphic directions.

**Problem.** When the graph E and its conjugate are complementary, E comes from local complex coordinates exactly when ∂̄μ + ½\[μ,μ\] = 0. Here the bracket \[μ,μ\] extends the bracket of vector fields.

**How the definition helps.** By the Newlander–Nirenberg theorem, E comes from complex coordinates exactly when brackets of vector fields in E stay in E (our own). Writing out this bracket condition for fields v + μ(v) gives one equation for μ, with linear part ∂̄μ and quadratic part ½\[μ,μ\] (our own).

**nLab:** [Maurer-Cartan equation](https://ncatlab.org/nlab/show/Maurer-Cartan+equation). It says: “the solutions in some contexts parametrize infinitesimal deformations”

**Sources:**

- [K. Kodaira, Complex Manifolds and Deformation of Complex Structures](https://doi.org/10.1007/b138372)

### Vanishing H²(X, T<sub>X</sub>) makes Kuranishi bases smooth

**Remember:** Cutting out the Kuranishi base by an obstruction map into H²(X, T<sub>X</sub>) makes it smooth whenever H² vanishes.

*True by definition.* Rank \#7054. MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a compact complex manifold X, the Kuranishi base is the zero set, near the origin, of a holomorphic map called the obstruction map. This map goes from a neighborhood of 0 in H¹(X, T<sub>X</sub>) to H²(X, T<sub>X</sub>), where T<sub>X</sub> is the sheaf of holomorphic vector fields. The Kuranishi base parametrizes all small deformations of X with no redundant first-order parameters.

**Problem.** If H²(X, T<sub>X</sub>) vanishes, the Kuranishi base is smooth of dimension dim H¹(X, T<sub>X</sub>).

**How the definition helps.** A map into the zero space vanishes everywhere, so its zero set is the whole neighborhood of 0 in H¹ (our own). Kuranishi’s theorem is what replaces the gluing equations for charts by this finite-dimensional map (our own).

**Paper or page:** [Calabi-Yau Foliations and Deformations](https://arxiv.org/abs/2412.07566v1). It says: “If H² = 0, the Kuranishi space is smooth and isomorphic to an open neighborhood of 0 in H¹.”

**Sources:**

- [M. Kuranishi, On the Locally Complete Families of Complex Analytic Structures](https://doi.org/10.2307/1970211)
- [K. Kodaira, Complex Manifolds and Deformation of Complex Structures](https://doi.org/10.1007/b138372)

### Positive Lagrangians give symmetric Siegel periods

**Remember:** Defining positive Lagrangians by Q = 0 and iQ(v, v̄) &gt; 0 identifies marked torus periods with Siegel space.

*True by definition.* Rank \#8022. MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let Q be the alternating form of a symplectic lattice, extended complex-bilinearly to the complexification of the lattice. A positive Lagrangian is a complex subspace of half the dimension on which Q vanishes and iQ(v,v̄) &gt; 0 for every nonzero v.

**Problem.** The positive Lagrangians of the standard symplectic lattice ℤ²ᵍ correspond to the points of the Siegel upper half-space, the symmetric g × g complex matrices with positive definite imaginary part. So this space is the period space of marked principally polarized complex tori.

**How the definition helps.** Positivity forces the subspace to be a graph {(v, Zv)} over the first coordinate block, since vectors in the second block have iQ(v,v̄) = 0 (our own). On this graph, Q vanishing means Z is symmetric, and positivity means the imaginary part of Z is positive definite (our own). The Riemann bilinear relations identify these subspaces with marked polarized tori (our own).

**Wikipedia:** [Siegel upper half-space](https://en.wikipedia.org/wiki/Siegel_upper_half-space). It says: “symmetric matrices over the complex numbers whose imaginary part is positive definite”

**Sources:** none listed.

### H¹(X, Θ) makes Teichmüller dimension a Riemann–Roch count

**Remember:** Identifying Teichmüller tangents with H¹(X, Θ) computes dim 𝒯<sub>g</sub> = 3g − 3 straight from Riemann–Roch.

*True by definition.* Rank \#5165. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H15, 32G05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A first-order deformation of a compact Riemann surface X is a change, to first order, of the gluing maps between its coordinate charts. Kodaira and Spencer showed that these are classified by H<sup>1</sup>(X, Θ), the first cohomology of the sheaf Θ of holomorphic vector fields, and they take this space as the tangent space at X of the space of deformations of X, here the Teichmüller space of the genus of X.

**Problem.** For genus g ≥ 2, Teichmüller space has complex dimension 3g − 3, which is the dimension of the space of holomorphic quadratic differentials φ(z) dz<sup>2</sup> on a Riemann surface of genus g.

**How the definition helps.** Once tangent vectors are cohomology classes of a sheaf on X, standard tools count them. Serre duality identifies H<sup>1</sup>(X, Θ) with the dual of the space of holomorphic quadratic differentials, the sections of the square K<sup>2</sup> of the canonical bundle. The bundle K<sup>2</sup> has degree 4g − 4 &gt; 2g − 2, so Riemann–Roch gives dimension (4g − 4) − g + 1 = 3g − 3 (the computation is our own). The work moves into the theorems that make this first-order count the true dimension: the obstruction space H<sup>2</sup>(X, Θ) is zero on a curve, and a universal family exists over Teichmüller space (our own).

**Wikipedia:** [Deformation (mathematics)](https://en.wikipedia.org/wiki/Deformation_%28mathematics%29), [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map), [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “In other words, deformations are regulated by holomorphic quadratic differentials on a Riemann surface, again something known classically. The dimension of the moduli space, called Teichmüller space in this case, is computed as 3g − 3, by the Riemann–Roch theorem.”

**Sources:**

- [Kunihiko Kodaira and Donald C. Spencer, On deformations of complex analytic structures, I, Annals of Mathematics 67 (1958) 328–401](https://doi.org/10.2307/1970009)

### Hodge filtrations make local period maps holomorphic

**Remember:** Summing (r,s)-types with r ≥ p into nested flags Fᵖ replaces non-holomorphic pieces with holomorphic period maps.

*Makes the theorem clean to state or prove.* Rank \#11529. MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a smooth projective variety, a cohomology class of degree r + s has type (r, s) if a closed form with r holomorphic and s antiholomorphic differentials represents it. The Hodge filtration in degree k is the nested sequence of subspaces Fᵖ, where Fᵖ is the sum of the types (r, s) with r ≥ p. The local period map of a family records this flag, after parallel transport identifies nearby cohomology groups.

**Problem.** For a smooth projective family over a complex manifold, the local period map varies holomorphically in the space of flags of fixed dimensions.

**How the definition helps.** The flag is a point of a complex manifold of flags, so holomorphic dependence has a precise meaning there (our own). The single types cannot serve, because they vary only smoothly: recovering them from the flag needs complex conjugation (our own). Griffiths proved that each Fᵖ varies holomorphically.

**Wikipedia:** [Period mapping](https://en.wikipedia.org/wiki/Period_mapping). It says: “Griffiths proved that the period map is holomorphic.”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Semiuniversality gives unique Kuranishi base germs

**Remember:** Requiring a unique base derivative in a versal family makes Kuranishi base germs unique up to isomorphism.

*True by definition.* Rank \#7905. MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A versal family of deformations of X₀ induces every nearby deformation by pulling back along some map of base germs. It is semiuniversal when the derivative of that map at the base point is unique, so first-order deformations match tangent vectors of the base one to one.

**Problem.** Any two semiuniversal families of a compact complex manifold have isomorphic base germs, meaning their bases agree after shrinking around the chosen points.

**How the definition helps.** Versality gives base maps both ways, and first-order uniqueness makes their derivatives inverse to each other (our own). A self-map of a germ that is bijective on tangent spaces is an isomorphism, so both composites are isomorphisms (our own).

**Paper or page:** [Calabi-Yau Foliations and Deformations](https://arxiv.org/abs/2412.07566v1). It says: “For any compact complex manifold X₀, there exists a versal family of deformations parametrized by an analytic space germ (R,0).”

**Sources:**

- [M. Kuranishi, On the Locally Complete Families of Complex Analytic Structures](https://doi.org/10.2307/1970211)

### Brackets detect second-order deformation obstructions

**Remember:** Expanding Maurer–Cartan mod ε³ makes the first-order bracket \[α, α\] ∈ H²(X, T<sub>X</sub>) the exact obstruction.

*True by definition.* Rank \#7848. MSC 32G05 (Deformations of complex structures). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A second-order Maurer–Cartan solution is μ = εα + ε²β, where α and β are smooth (0,1)-forms valued in the holomorphic tangent bundle. It satisfies ∂̄μ + ½\[μ,μ\] = 0 modulo ε³, using the bracket extending the vector field bracket.

**Problem.** A first-order solution α extends to second order exactly when \[α,α\] represents zero in the second cohomology of holomorphic vector fields.

**How the definition helps.** The ε coefficient says ∂̄α = 0, and the ε² coefficient says ∂̄β = −½\[α,α\] (our own). Such β exists exactly when \[α,α\] is ∂̄-exact, that is, zero in cohomology (our own). Kodaira–Spencer theory matches these solutions, up to coordinate change, with formal deformations (our own).

**nLab:** [Deligne groupoid](https://ncatlab.org/nlab/show/Deligne+groupoid). It says: “MC(𝔤) = {x ∈ 𝔤¹ \| dx + ½\[x,x\] = 0}”

**Sources:** none listed.

### Level markings remove polarized automorphisms

**Remember:** Fixing a symplectic basis of n-torsion (n ≥ 3) rigidifies polarized abelian varieties, killing all automorphisms.

*Rules out counterexamples.* Rank \#12239. MSC 32G13 (Complex-analytic moduli problems). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A principally polarized abelian variety is a complex torus ℂᵍ/Λ with a principal polarization, which gives a unimodular alternating pairing on the lattice Λ. Its points killed by n form a copy of the group Λ/nΛ. A full level n marking is a basis of this group that is standard for the pairing.

**Problem.** For n ≥ 3, the identity is the only group automorphism preserving both the polarization and the full level n marking.

**How the definition helps.** An automorphism preserving the polarization has finite order, and preserving the marking makes its matrix on Λ congruent to the identity modulo n (our own). By Minkowski’s lemma, a finite-order integer matrix congruent to the identity modulo n ≥ 3 is the identity (our own). At level two, inversion still preserves the marking, since −1 ≡ 1 modulo 2 (our own).

**Wikipedia:** [Level structure (algebraic geometry)](https://en.wikipedia.org/wiki/Level_structure_%28algebraic_geometry%29). It says: “by demanding automorphisms to preserve the level structure”

**Sources:** none listed.

### Griffiths transversality induces integrable Higgs fields

**Remember:** Because the flat connection drops Hodge degree by at most one, it induces a commuting Higgs field on gradeds.

*True by definition. Confidence: medium.* Rank \#11449. MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A variation of Hodge structure includes a flat vector bundle with holomorphic subbundles Fᵖ, the Hodge filtration, that satisfy Griffiths transversality. Transversality says that the flat connection sends sections of Fᵖ to one-forms with values in Fᵖ⁻¹. The Higgs field θ is the map that the connection induces from each quotient Fᵖ/Fᵖ⁺¹ to one-forms with values in Fᵖ⁻¹/Fᵖ.

**Problem.** The successive quotients of the Hodge filtration form a holomorphic Higgs bundle. This means θ is a holomorphic one-form with values in linear operators, and its operators in any two directions commute.

**How the definition helps.** On the quotients, θ ∧ θ is exactly the part of the curvature that drops two steps, and flatness makes the curvature zero (our own). Terms that differentiate coefficients die in the quotients, so θ is linear over functions (our own).

**nLab:** [Higgs bundle](https://ncatlab.org/nlab/show/Higgs+bundle). It says: “satisfying the integrability condition Φ ∧ Φ = 0.”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping](https://doi.org/10.2307/2373485)

### Polygon gluings make SL(2,ℝ) act on translation surfaces

**Remember:** Building translation surfaces from plane polygons glued by translations makes the SL(2,ℝ) action immediate.

*True by definition.* Rank \#9253. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 37D40, 30F30. arXiv math.DS, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A translation surface is a closed surface made from finitely many polygons in the plane by gluing their sides in pairs by translations. The other definition is a compact Riemann surface with a nonzero holomorphic 1-form.

**Problem.** The group SL(2,ℝ) of real 2 × 2 matrices of determinant one acts on the set of translation surfaces of each genus. The action keeps the area, the number of cone points, where corners of the polygons meet with a total angle above 2π, and the angle at each cone point.

**How the definition helps.** A linear map of the plane sends polygons to polygons, and it sends two parallel sides of equal length to two parallel sides of equal length, so the image polygons are again glued by translations. With the 1-form definition, one must instead build a new complex structure from the real and imaginary parts of the form (our own). The work goes into showing that the new surface does not depend on how the old surface was cut into polygons, and that the two definitions agree (our own).

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “If (X, ω) is a translation surface obtained by identifying the faces of a polygon P and g ∈ SL<sub>2</sub>(ℝ) then the translation surface g·(X,ω) is that associated to the polygon g(P).”

**Sources:**

- [A. Zorich, Flat surfaces, in Frontiers in Number Theory, Physics, and Geometry I, Springer (2006), 437–583](https://doi.org/10.1007/978-3-540-31347-2_13)

### Polarization cuts smooth 19-dimensional K3 moduli

**Remember:** Fixing an ample class L restricts K3 periods to L⊥, cutting out a smooth 19-dimensional local moduli space.

*True by definition.* Rank \#7381. MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A polarized K3 surface is a K3 surface with an ample line bundle L. Here a K3 surface is a simply connected compact complex surface with a nowhere vanishing holomorphic two-form ω. A deformation of the pair deforms the surface and carries L along.

**Problem.** The period of a K3 surface is the line spanned by the class of ω in its second cohomology. Near a polarized K3 surface, deformations of the pair have exactly the nearby periods orthogonal to the class of L, a smooth space of dimension 19.

**How the definition helps.** The exponential sequence shows that L extends to a nearby surface exactly when its class stays orthogonal to ω (our own). Orthogonality to the class of L is one linear condition, so it cuts the 20-dimensional local period domain from local Torelli to dimension 19 (our own). The cut is transverse because the class of L has positive square, and ampleness persists nearby (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “The different 19-dimensional moduli spaces”

**Sources:**

- [D. Huybrechts, Lectures on K3 Surfaces, chapter 6](https://www.math.uni-bonn.de/people/huybrech/K3.html)

### Infinitesimal braid relations make KZ connections flat

**Remember:** Encoding Arnold's log-form identity into Drinfeld–Kohno commutators makes the KZ connection flat for all ħ.

*True by definition.* Rank \#10509. MSC 32G34 (Moduli and deformations for ordinary differential equations (e.g., Knizhnik-Zamolodchikov equation)), 20F36, 17B81. arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Drinfeld–Kohno Lie algebra tₙ has generators tᵢⱼ = tⱼᵢ for i ≠ j. Its relations are \[tᵢⱼ, tₖₗ\] = 0 for four distinct indices and \[tᵢⱼ, tᵢₖ + tⱼₖ\] = 0 for three distinct indices. The universal Knizhnik–Zamolodchikov (KZ) form on the space Xₙ of n distinct points in ℂ is ω = Σᵢ&lt;ⱼ tᵢⱼ d log(zᵢ − zⱼ).

**Problem.** The connection d − ħω on Xₙ is flat for every number ħ. So for a Lie algebra with an invariant inner product and representations V₁, …, Vₙ, the KZ connection on V₁ ⊗ … ⊗ Vₙ, built from the Casimir operators Ωᵢⱼ, is flat.

**How the definition helps.** Each form d log(zᵢ − zⱼ) is closed, so flatness reduces to ω∧ω = 0. Arnold's relation among these forms on each triple of indices, with the defining relations of tₙ, makes every term of ω∧ω cancel (our own). The work moves into Arnold's relation and into checking that the Casimir operators Ωᵢⱼ satisfy the relations of tₙ, which follows from invariance (our own). Kohno showed that these relations are exactly the flatness conditions.

**nLab:** [Drinfeld-Kohno Lie algebra](https://ncatlab.org/nlab/show/Drinfeld-Kohno+Lie+algebra), [infinitesimal braid relation](https://ncatlab.org/nlab/show/infinitesimal+braid+relation). It says: “Hence, it can be used to define a flat connection on Xₙ, which is universal among Knizhnik-Zamolodchikov equations.”

**Sources:**

- [Toshitake Kohno, Monodromy representations of braid groups and Yang-Baxter equations, Annales de l'Institut Fourier 37 (1987) 139–160](https://doi.org/10.5802/aif.1114)

### Blowing up indeterminacy loci resolves meromorphic maps

**Remember:** Replacing an indeterminacy center with projectivized normal directions turns meromorphic maps holomorphic.

*True by definition.* Rank \#840. MSC 32H04 (Meromorphic mappings in several complex variables), 32S45. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Blowing up a complex submanifold Z ⊂ X replaces Z with the projectivization of its normal bundle, parametrizing limiting directions into Z, while leaving X ∖ Z unchanged.

**Problem.** Hironaka's resolution of indeterminacy proves that any meromorphic map f: X ⇢ Y between compact complex manifolds becomes a genuine holomorphic map after a finite sequence of blowups along smooth centers inside the indeterminacy locus.

**How the definition helps.** Replacing points where a meromorphic ratio 0/0 has multiple directional limits by the space of approaching directions literally separates those limits into a single-valued holomorphic map on the graph closure (our own). The hard work is choosing smooth blowup centers canonically so that singularities of the graph closure decrease until it is smooth.

**Wikipedia:** [Blowing up](https://en.wikipedia.org/wiki/Blowing_up). It says: “In mathematics, blowing up or blowup is a type of geometric transformation which replaces a subspace of a given space with the space of all directions pointing out of that subspace. A consequence of this is that blowups can be used to resolve the singularities of birational maps.”

**Sources:**

- H. Hironaka, Resolution of singularities of an algebraic variety over a field of characteristic zero (1964)

### Hermitian curvature bounds control holomorphic map derivatives

**Remember:** Estimating the squared energy \|∂f\|² via Hermitian curvature makes Yau's Schwarz lemma a maximum-principle check.

*Makes the theorem clean to state or prove.* Rank \#4292. MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32Q05. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a holomorphic map f: (X, g<sub>X</sub>) → (Y, g<sub>Y</sub>) between Hermitian manifolds, the energy density is the squared norm \|∂f\|² of its differential with respect to g<sub>X</sub> and g<sub>Y</sub>.

**Problem.** Yau's generalized Schwarz lemma states that if X is complete Kähler with Ricci curvature ≥ −K₁ and Y has holomorphic bisectional curvature ≤ −K₂ &lt; 0, then \|∂f\|² ≤ (K₁/K₂) everywhere (and f is constant if K₁ = 0).

**How the definition helps.** Applying the Bochner Laplacian to log \|∂f\|² exposes the curvature difference directly, so the Omori–Yau generalized maximum principle bounds \|∂f\|² in one algebraic inequality (our own). The hard work is proving the Omori–Yau maximum principle on complete noncompact manifolds with Ricci lower bounds.

**Wikipedia:** [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma). It says: “In mathematics, the Schwarz lemma, named after Hermann Amandus Schwarz, is a result in complex differential geometry that estimates the (squared) pointwise norm \|∂f\|2 of a holomorphic map f:(X,gX)→(Y,gY) between Hermitian manifolds under curvature assumptions on gX and gY.”

**Sources:**

- S.-T. Yau, A general Schwarz lemma for Kähler manifolds (1978)

### Omitting hyperplanes forces degeneracy in higher Picard theorems

**Remember:** Omitting n + 2 general-position hyperplanes in ℙⁿ forces every entire curve into a proper hyperplane.

*Rules out counterexamples.* Rank \#5174. MSC 32H25 (Picard-type theorems and generalizations for several complex variables), 32Q45. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Hyperplanes H₁, …, H<sub>q</sub> in ℙⁿ are in general position if no n + 1 of them share a common point. An entire curve is a holomorphic map f: ℂ → ℙⁿ.

**Problem.** Borel's and Green's higher-dimensional Picard theorem proves that any entire curve f: ℂ → ℙⁿ omitting n + 2 hyperplanes in general position is linearly degenerate (and omitting 2n + 1 hyperplanes forces f to be constant).

**How the definition helps.** General-position omission turns the defining linear forms into nowhere-vanishing exponentials satisfying a linear relation, which Borel's lemma forces to split into proportional blocks (our own). The hard work is proving Borel's lemma via Cartan's Second Main Theorem or Wronskian estimates on exponential sums.

**Wikipedia:** [Picard theorem](https://en.wikipedia.org/wiki/Picard_theorem). It says: “In complex analysis, Picard's great theorem and Picard's little theorem are related theorems about the range of an analytic function. They are named after Émile Picard.”

**Sources:**

- M. L. Green, Holomorphic maps into complex projective space omitting hyperplanes (1972)

### Proper holomorphic maps have analytic images

**Remember:** Compact preimages of compact sets prevent escaping sequences and keep holomorphic images closed analytic sets.

*Rules out counterexamples.* Rank \#8515. MSC 32H35 (Proper holomorphic mappings, finiteness theorems), 32C25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map is proper if the inverse image of each compact set is compact. So no sequence can escape to infinity in the source while its images converge.

**Problem.** The image of a proper holomorphic map of complex analytic spaces is an analytic subset of the target. Such a subset is closed and has local holomorphic defining equations.

**How the definition helps.** Properness stops image points from arising as limits of escaping points, so the image is closed (our own). Projecting the curve xy = 1 to the x-axis is not proper, and its image misses the limit point 0 (our own). Remmert’s theorem then gives local holomorphic equations for the image.

**Paper or page:** [Lipschitz geometry of complex surface germs via inner rates of primary ideals](https://arxiv.org/abs/2407.14265v2). It says: “Let f: X ⟶ Y be a proper holomorphic map. Then f(X) is an analytic set embedded in Y.”

**Sources:**

- [Reinhold Remmert, Holomorphe und meromorphe Abbildungen komplexer Räume (1957)](https://doi.org/10.1007/bf01342886)

### General-type targets admit only finitely many dominant maps

**Remember:** Negative curvature or ample canonical bundle bounds degrees and kills deformations, making dominant maps finite.

*Rules out counterexamples.* Rank \#9749. MSC 32H35 (Proper holomorphic mappings, finiteness theorems), 14H37. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A compact complex manifold Y is of general type (for curves, genus g ≥ 2) if its canonical bundle K<sub>Y</sub> has maximal pluricanonical growth (Kodaira dimension equal to dim Y).

**Problem.** The de Franchis–Severi theorem (extended to higher dimensions by Kobayashi–Ochiai) proves that for fixed compact X and Y of general type, there are only finitely many dominant meromorphic maps X ⇢ Y.

**How the definition helps.** Positivity of K<sub>Y</sub> bounds both the volume of the graph (hence boundedness in the Douady space) and kills infinitesimal deformations via H⁰(Y, T<sub>Y</sub>) = 0, forcing the mapping space to be compact and discrete, hence finite (our own). The hard work in higher dimensions is bounding the pluricanonical degree uniformly for dominant meromorphic maps.

**Wikipedia:** [De Franchis theorem](https://en.wikipedia.org/wiki/De_Franchis_theorem). It says: “More generally, the set of non-constant morphisms from X to Y is finite; fixing X, for all but a finite number of such Y, there is no non-constant morphism from X to Y. These results are named for Michele De Franchis (1875–1946).”

**Sources:**

- S. Kobayashi and T. Ochiai, Meromorphic mappings onto compact complex spaces of general type (1975)

### Fixed-point-free self-maps iterate to a unique Denjoy–Wolff point

**Remember:** Kobayashi horosphere contraction forces fixed-point-free ball self-maps to iterate to one boundary point.

*Rules out counterexamples.* Rank \#9961. MSC 32H50 (Iteration of holomorphic maps, fixed points of holomorphic maps and related problems for several complex variables), 37F10. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A horosphere at a boundary point ξ of the unit ball Bⁿ is a limit of Kobayashi balls expanding to touch ∂Bⁿ tangentially at ξ.

**Problem.** The Denjoy–Wolff theorem (extended to the unit ball Bⁿ by Hervé and to strongly convex domains by Abate) states that if a holomorphic self-map f: Bⁿ → Bⁿ has no interior fixed point, its iterates f<sup>k</sup> converge locally uniformly to a unique boundary point ξ ∈ ∂Bⁿ.

**How the definition helps.** Julia–Wolff–Carathéodory contraction forces f to map every horosphere at the minimizing boundary point ξ into itself, trapping all iterates in nested shrinking horospheres tangent only at ξ (our own). The hard work is proving the higher-dimensional Julia lemma and ruling out oscillation along the boundary.

**Wikipedia:** [Denjoy–Wolff theorem](https://en.wikipedia.org/wiki/Denjoy%E2%80%93Wolff_theorem). It says: “In mathematics, the Denjoy–Wolff theorem is a theorem in complex analysis and dynamical systems concerning fixed points and iterations of holomorphic mappings of the unit disc in the complex numbers into itself.”

**Sources:**

- M. Abate, Iteration Theory of Holomorphic Maps on Taut Domains (1989)

### Complex Hénon automorphisms model chaotic polynomial dynamics in ℂ²

**Remember:** Composing shears (x, y) ↦ (p(x) − ay, x) builds invertible ℂ² maps with pluripotential Green dynamics.

*True by definition.* Rank \#7836. MSC 32H50 (Iteration of holomorphic maps, fixed points of holomorphic maps and related problems for several complex variables), 37F80. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A generalized complex Hénon map is a polynomial automorphism of ℂ² of the form H(x, y) = (p(x) − ay, x) with deg p ≥ 2 and a ≠ 0 (whose Jacobian is constant a).

**Problem.** Friedland–Milnor proved that every dynamically nontrivial polynomial automorphism of ℂ² is conjugate to a finite composition of complex Hénon maps, whose escaping behavior is governed by pluricomplex Green functions G±.

**How the definition helps.** The triangular shear form makes H globally invertible with polynomial inverse while still having degree d ≥ 2, so forward and backward escape rates d⁻ⁿ log⁺\|H<sup>±n</sup>\| converge to plurisubharmonic Green functions whose Monge–Ampère wedge gives the unique measure of maximal entropy (our own). The hard work is the Bedford–Smillie pluripotential theory proving equidistribution of saddle periodic points.

**Wikipedia:** [Hénon map](https://en.wikipedia.org/wiki/H%C3%A9non_map). It says: “In mathematics, the Hénon map is a discrete-time dynamical system. It is one of the most studied examples of dynamical systems that exhibit chaotic behavior.”

**Sources:**

- E. Bedford and J. Smillie, Polynomial diffeomorphisms of C²: currents, equilibrium measure and hyperbolicity (1991)

### Hopf boundary derivatives certify normal rigidity of mappings

**Remember:** Strict outward normal positivity at boundary maxima prevents boundary tangency and proves Burns–Krantz rigidity.

*Rules out counterexamples.* Rank \#7805. MSC 32H12 (Boundary uniqueness of mappings in several complex variables), 35B50. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Hopf lemma asserts that a nonconstant subharmonic (or plurisubharmonic) function attaining a boundary maximum at a smooth point has strictly positive outward normal derivative there.

**Problem.** Applied to defining functions pulled back by a holomorphic self-map of a strictly pseudoconvex domain, the Hopf lemma forces nonvanishing normal boundary derivative and underpins the Burns–Krantz boundary uniqueness theorem.

**How the definition helps.** Comparing ρ∘f with an interior barrier ball excludes zero normal derivative at boundary points, immediately guaranteeing transversality of boundary maps and ruling out higher-order contact with the identity unless f = id (our own). The hard work in Burns–Krantz rigidity is combining Hopf's lemma with Lempert extremal discs to push a 3rd-order boundary jet into the interior.

**Wikipedia:** [Hopf lemma](https://en.wikipedia.org/wiki/Hopf_lemma). It says: “In mathematics, the Hopf lemma, named after Eberhard Hopf, states that if a continuous real-valued function in a domain in Euclidean space with sufficiently smooth boundary is harmonic in the interior and the value of the function at a point on the boundary is greater than the values at nearby points inside the domain, then the directional derivative of the function in the direction of the outward pointing normal is strictly positive.”

**Sources:**

- D. M. Burns and S. G. Krantz, Rigidity of holomorphic mappings and a new Schwarz lemma at the boundary (1994)

### Siegel discs linearize irrational-rotation holomorphic germs

**Remember:** Conjugating a neutral fixed point to an irrational rotation linearizes nonlinear iteration on a Siegel disc.

*True by definition.* Rank \#8995. MSC 32H50 (Iteration of holomorphic maps, fixed points of holomorphic maps and related problems for several complex variables), 37F50. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Siegel disc (or higher-dimensional Siegel domain) of a holomorphic map f is a maximal invariant Fatou component around a fixed point on which f is biholomorphically conjugate to an irrational unitary rotation.

**Problem.** Siegel's (and Brjuno's) linearization theorem proves that a holomorphic germ f(z) = Λz + O(\|z\|²) near 0 ∈ ℂⁿ is holomorphically conjugate to its linear part Λ whenever the eigenvalues satisfy a Diophantine non-resonance condition.

**How the definition helps.** Seeking a conjugacy φ with φ∘Λ = f∘φ turns iterative dynamics into a linear rotation once the formal power series converges, eliminating all nonlinear drift inside the disc (our own). The hard work is overcoming small divisors \|λ<sup>α</sup> − λ<sub>j</sub>\| in the formal series via Diophantine bounds and majorant estimates.

**Wikipedia:** [Siegel disc](https://en.wikipedia.org/wiki/Siegel_disc). It says: “A Siegel disc or Siegel disk is a connected component in the Fatou set where the dynamics is analytically conjugate to an irrational rotation.”

**Sources:**

- C. L. Siegel, Iteration of analytic functions (1942)

### Radial Fatou limits determine bounded holomorphic maps uniquely

**Remember:** Almost-everywhere boundary limits make vanishing on a positive-measure boundary set force global uniqueness.

*Makes the theorem clean to state or prove.* Rank \#13217. MSC 32H12 (Boundary uniqueness of mappings in several complex variables), 32E35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The radial (or Korányi admissible) limit of a holomorphic map f on a domain Ω at a boundary point ζ ∈ ∂Ω is the limit of f(z) as z → ζ inside an approach region.

**Problem.** Fatou's theorem and the Lusin–Privalov uniqueness theorem state that every bounded holomorphic map on the unit ball has admissible boundary limits almost everywhere, and vanishing on a positive-measure boundary set forces the map to vanish identically.

**How the definition helps.** Recovering f from its boundary limits via Poisson–Szegő integration turns interior uniqueness into a boundary measure-zero test, and subharmonicity of log \|f\| prevents boundary vanishing on positive measure (our own). The hard work is proving the Korányi maximal estimate and boundary F. and M. Riesz uniqueness in higher dimensions.

**Wikipedia:** [Fatou's theorem](https://en.wikipedia.org/wiki/Fatou%27s_theorem). It says: “In mathematics, specifically in complex analysis, Fatou's theorem, named after Pierre Fatou, is a statement concerning holomorphic functions on the unit disk and their pointwise extension to the boundary of the disk.”

**Sources:**

- E. M. Stein, Boundary Behavior of Holomorphic Functions of Several Complex Variables (1972)

### Bloch's heuristic converts Picard omissions into normal families

**Remember:** Rescaling unbounded derivatives converts every global Liouville–Picard property into a local normality criterion.

*Makes the theorem clean to state or prove.* Rank \#13099. MSC 32H25 (Picard-type theorems and generalizations for several complex variables), 32A19. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A family ℱ of holomorphic maps U → X is normal if every sequence has a locally uniformly convergent subsequence; Bloch's principle asserts that a property forcing entire curves ℂ → X to be constant should make maps U → X normal.

**Problem.** Zalcman's lemma and Brody's reparametrization lemma formalize Bloch's principle: a failure of normality rescales around exploding derivatives to produce a nonconstant entire curve ℂ → X.

**How the definition helps.** Rescaling the domain near points where \|f<sub>k</sub>′\| → ∞ blows up a finite disc to all of ℂ while keeping the derivative bounded by 1, turning any non-normal sequence into an entire counterexample (our own). The hard work is selecting the reparametrization centers carefully so the rescaled limit is genuinely nonconstant.

**Wikipedia:** [Bloch's principle](https://en.wikipedia.org/wiki/Bloch%27s_principle). It says: “Every proposition in whose statement the actual infinity occurs can be always considered a consequence, almost immediate, of a proposition where it does not occur, a proposition in finite terms.”

**Sources:**

- L. Zalcman, Normal families: new perspectives (1998)

### Fatou–Bieberbach domains refute higher Riemann mapping

**Remember:** A proper subdomain of ℂⁿ biholomorphic to ℂⁿ shatters 1D intuitions about open holomorphic embeddings.

*Rules out counterexamples.* Rank \#11127. MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32H50. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Fatou–Bieberbach domain is a proper open subset Ω ⊊ ℂⁿ that is biholomorphically equivalent to all of ℂⁿ.

**Problem.** For n ≥ 2, there exist proper subdomains of ℂⁿ biholomorphic to ℂⁿ—even omitting an entire open ball—showing that no direct analogue of Picard's theorem or one-dimensional rigidity holds for injective holomorphic maps ℂⁿ → ℂⁿ.

**How the definition helps.** By linearizing an attracting fixed point of a holomorphic automorphism of ℂⁿ (such as a Hénon map) on its basin of attraction, the basin becomes biholomorphic to ℂⁿ while remaining disjoint from another attracting basin (our own). The definition directly packages this basin as a counterexample to higher-dimensional Liouville rigidity (our own).

**Wikipedia:** [Fatou–Bieberbach domain](https://en.wikipedia.org/wiki/Fatou%E2%80%93Bieberbach_domain). It says: “a Fatou–Bieberbach domain is a proper subdomain of ℂⁿ, biholomorphically equivalent to ℂⁿ. That is, an open set Ω ⊊ ℂⁿ is called a Fatou–Bieberbach domain if there exists a biholomorphic function f: Ω → ℂⁿ whose inverse function f⁻¹: ℂⁿ → Ω is holomorphic.”

**Sources:**

- Jean-Pierre Rosay and Walter Rudin, Holomorphic maps from ℂⁿ to ℂⁿ (1988)

### Enriques–Kodaira invariants sort compact surfaces into ten classes

**Remember:** Sorting minimal compact complex surfaces by Kodaira dimension κ and b₁ parity yields exactly ten classes.

*Makes the theorem clean to state or prove.* Rank \#1687. MSC 32J15 (Compact complex surfaces), 14J10, 32Q57. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A compact complex surface is minimal if it contains no (−1)-curves; its coarse invariants are its Kodaira dimension κ ∈ {−∞, 0, 1, 2} and its first Betti number b₁ (even iff Kähler).

**Problem.** The Enriques–Kodaira classification partitions every minimal compact complex surface—algebraic and non-algebraic alike—into ten explicit families, from rational/ruled and Class VII to K3, tori, elliptic, and general type.

**How the definition helps.** Combining the bimeromorphic invariant κ with the Kähler parity test b₁ mod 2 cleanly separates non-Kähler surfaces (Hopf, Inoue, Kodaira) from projective ones and determines the canonical fibration in each slot (our own). The hard work is Kodaira's proof that every surface with b₁ even is Kähler (completed by Siu and Buchdahl–Lamari) and classifying κ = 0.

**Wikipedia:** [Enriques–Kodaira classification](https://en.wikipedia.org/wiki/Enriques%E2%80%93Kodaira_classification). It says: “In mathematics, the Enriques–Kodaira classification groups compact complex surfaces into ten classes, each parametrized by a moduli space. Kunihiko Kodaira later extended the classification to include non-algebraic compact surfaces.”

**Sources:**

- W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, Compact Complex Surfaces (2004)

### Lefschetz (1,1) identifies line bundles with integral (1,1)-classes

**Remember:** Reading the exponential sheaf sequence against Hodge splitting identifies c₁(Pic X) with H²(X, ℤ) ∩ H<sup>1,1</sup>(X).

*True by definition.* Rank \#4475. MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)), 14C30. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** On a compact Kähler manifold X, the Néron–Severi group is the image of the first Chern class map c₁: H¹(X, 𝒪\*) → H²(X, ℤ) from the exponential sheaf sequence 0 → ℤ → 𝒪 → 𝒪\* → 1.

**Problem.** The Lefschetz (1,1) theorem proves that an integral cohomology class α ∈ H²(X, ℤ) is the first Chern class of a holomorphic line bundle (and hence an algebraic divisor when X is projective) if and only if its image in H²(X, ℂ) has Hodge type (1,1).

**How the definition helps.** Exactness of the exponential sequence says α ∈ im(c₁) iff α maps to 0 in H²(X, 𝒪); on a compact Kähler manifold, Dolbeault and Hodge decomposition identify H²(X, 𝒪) with H<sup>0,2</sup>(X), so vanishing there means α has type (1,1) (our own). The hard work is the underlying Hodge decomposition equating H²(X, 𝒪) with the (0,2) projection of de Rham cohomology.

**Wikipedia:** [Lefschetz theorem on (1,1)-classes](https://en.wikipedia.org/wiki/Lefschetz_theorem_on_%281%2C1%29-classes). It says: “In algebraic geometry, a branch of mathematics, the Lefschetz theorem on (1,1)-classes, named after Solomon Lefschetz, is a classical statement relating holomorphic line bundles on a compact Kähler manifold to classes in its integral cohomology. It is the only case of the Hodge conjecture which has been proved for all Kähler manifolds.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)

### The ∂∂̄-lemma collapses the Frölicher spectral sequence

**Remember:** Upgrading d-exact closed (p, q)-forms to ∂∂̄-exact kills higher Frölicher differentials and forces formality.

*Makes the theorem clean to state or prove.* Rank \#5541. MSC 32J27 (Compact Kähler manifolds: generalizations, classification), 32Q15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A compact complex manifold satisfies the ∂∂̄-lemma if every form α that is both ∂-closed and ∂̄-closed and is exact for any of d, ∂, or ∂̄ can be written as α = ∂∂̄β for some global form β.

**Problem.** Every compact Kähler (or Fujiki class 𝒞) manifold satisfies the ∂∂̄-lemma, which immediately implies E₁-degeneration of the Frölicher spectral sequence, Hodge decomposition, and rational homotopy formality (Deligne–Griffiths–Morgan–Sullivan).

**How the definition helps.** Upgrading d-exactness to ∂∂̄-exactness supplies an exact double-complex splitting between ∂ and ∂̄, making the quasi-isomorphism to cohomology with zero differential immediate (our own). The hard work is deriving the ∂∂̄-lemma from the Kähler identity Δ<sub>d</sub> = 2Δ\_∂ = 2Δ<sub>∂̄</sub> and Hodge theory.

**Wikipedia:** [Ddbar lemma](https://en.wikipedia.org/wiki/Ddbar_lemma). It says: “In complex geometry, the ∂∂̄ lemma (pronounced ddbar lemma) is a mathematical lemma about the de Rham cohomology class of a complex differential form. The ∂∂̄-lemma is a result of Hodge theory and the Kähler identities on a compact Kähler manifold.”

**Sources:**

- P. Deligne, P. Griffiths, J. Morgan, and D. Sullivan, Real homotopy theory of Kähler manifolds (1975)

### Closed projective analytic sets are algebraic

**Remember:** Global closedness in compact ℂℙⁿ forces local holomorphic zero sets to be cut out by homogeneous polynomials.

*Rules out counterexamples.* Rank \#2338. MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)), 14A10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed analytic subset of complex projective space is a subset that is closed in the whole space, including at infinity. Near each of its points, it is the common zero set of finitely many holomorphic functions.

**Problem.** A closed complex analytic subset of complex projective space is cut out by homogeneous polynomials.

**How the definition helps.** Closedness in all of projective space is what lets Chow’s theorem produce homogeneous polynomial equations. The graph of y = exp(x) is analytic in ℂ² but satisfies no polynomial equation (our own example). Along the positive real axis, the largest exponential term dominates any nonzero polynomial in x and exp(x) (our own).

**nLab:** [Chow's theorem](https://ncatlab.org/nlab/show/Chow%27s+theorem). It says: “a complex analytic space which is given as a closed subset of a complex projective space is a complex algebraic variety.”

**Sources:**

- [Wei-Liang Chow, On Compact Complex Analytic Varieties (1949)](https://doi.org/10.2307/2372375)

### Castelnuovo's criterion blows down (−1)-curves to minimal models

**Remember:** Characterizing smooth rational curves with C² = −1 detects blowup divisors intrinsically, giving minimal models.

*True by definition.* Rank \#5585. MSC 32J15 (Compact complex surfaces), 14E30. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A (−1)-curve on a smooth compact complex surface X is a smooth rational curve C ≅ ℙ¹ with self-intersection number C·C = −1 (equivalently normal bundle 𝒪<sub>ℙ¹</sub>(−1)).

**Problem.** Castelnuovo's contraction theorem states that every (−1)-curve on a smooth complex surface contracts to a smooth point of another surface Y, and repeating this finitely many times reaches a minimal model.

**How the definition helps.** Because blowing up a smooth point always lowers b₂ by 1 in reverse and produces a unique (−1)-curve, characterizing contractible curves purely by C ≅ ℙ¹ and C² = −1 guarantees termination in finitely many blowdowns (our own). The hard work is constructing the holomorphic contraction map using Grauert's negative-definiteness criterion or Riemann–Roch.

**Wikipedia:** [Castelnuovo's contraction theorem](https://en.wikipedia.org/wiki/Castelnuovo%27s_contraction_theorem). It says: “More precisely, if X is a smooth projective surface over ℂ and C a (−1)-curve on X (which means a smooth rational curve of self-intersection number −1), then there exists a morphism from X to another smooth projective surface Y such that the curve C has been contracted to one point P.”

**Sources:**

- G. Castelnuovo, Sulle superficie di genere zero (1896)

### Hyperkähler structures force Ricci-flatness via quaternions

**Remember:** Three quaternionic Kähler structures I, J, K restrict holonomy to Sp(n), forcing Ricci-flatness automatically.

*True by definition.* Rank \#1394. MSC 32J18 (Compact complex n-folds), 53C26, 32Q25. arXiv math.DG, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A hyperkähler manifold is a Riemannian 4n-manifold equipped with three integrable complex structures I, J, K that are Kähler for the same metric g and satisfy the quaternion relations I² = J² = K² = IJK = −1.

**Problem.** Every compact hyperkähler manifold is Ricci-flat, carries a nowhere-degenerate holomorphic symplectic 2-form ω<sub>J</sub> + iω<sub>K</sub>, and serves as one of the three building blocks in the Beauville–Bogomolov decomposition of c₁ = 0 Kähler manifolds.

**How the definition helps.** Parallelism of I, J, K forces the Riemannian holonomy into Sp(n) ⊂ SU(2n), immediately making the metric Ricci-flat and yielding a whole ℙ¹ twistor family of complex structures (our own). The hard work is constructing compact irreducible examples beyond K3 surfaces (Hilbert schemes of K3s and generalized Kummer varieties) via Yau's theorem.

**Wikipedia:** [Hyperkähler manifold](https://en.wikipedia.org/wiki/Hyperk%C3%A4hler_manifold). It says: “In differential geometry, a hyperkähler manifold is a Riemannian manifold (M,g) endowed with three integrable almost complex structures I,J,K that are Kähler with respect to the Riemannian metric g and satisfy the quaternionic relations I2=J2=K2=IJK=−1. All hyperkähler manifolds are Ricci-flat and are thus Calabi–Yau manifolds.”

**Sources:**

- A. Beauville, Variétés Kähleriennes dont la première classe de Chern est nulle (1983)

### Albanese tori universalize holomorphic maps into complex tori

**Remember:** Integrating holomorphic 1-forms modulo H₁(X, ℤ) periods builds the universal target torus Alb(X).

*True by definition.* Rank \#3849. MSC 32J27 (Compact Kähler manifolds: generalizations, classification), 14K30. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a compact Kähler manifold X with basepoint x₀, the Albanese torus is Alb(X) = H⁰(X, Ω¹<sub>X</sub>)\* / H₁(X, ℤ), with the Albanese map α(x)(ω) = ∫<sub>x₀</sub><sup>x</sup> ω.

**Problem.** Every holomorphic map from a compact Kähler manifold X to any complex torus T factors uniquely through the Albanese map α: X → Alb(X) followed by a holomorphic torus affine homomorphism.

**How the definition helps.** Because every holomorphic 1-form on a compact Kähler manifold is closed, path integrals depend only on homology modulo periods, and pulling back translation-invariant 1-forms on T defines the factoring map on the nose (our own). The hard work is the Kähler Hodge symmetry proving H₁(X, ℤ) embeds as a full discrete lattice in H⁰(X, Ω¹<sub>X</sub>)\*.

**Wikipedia:** [Albanese variety](https://en.wikipedia.org/wiki/Albanese_variety). It says: “In mathematics, the Albanese variety A(V), named for Giacomo Albanese, is a generalization of the Jacobian variety of a curve.”

**Sources:**

- C. Voisin, Hodge Theory and Complex Algebraic Geometry I (2002)

### Algebraic dimension bounds meromorphic transcendence degree

**Remember:** Defining a(M) = tr.deg ℳ(M) measures how algebraic a compact complex manifold is, bounded above by dim M.

*Makes the theorem clean to state or prove.* Rank \#8138. MSC 32J10 (Algebraic dependence theorems), 32J25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The algebraic dimension a(M) of a connected compact complex manifold M is the transcendence degree over ℂ of its field ℳ(M) of global meromorphic functions.

**Problem.** Siegel's theorem proves that a(M) ≤ dim\_ℂ M with ℳ(M) finitely generated, and Moishezon's theorem shows that maximal algebraic dimension a(M) = dim M makes M bimeromorphic to a projective variety.

**How the definition helps.** Measuring meromorphic richness by transcendence degree immediately places every compact complex manifold on a finite scale 0 ≤ a(M) ≤ n, with algebraic reduction fibering M over an a(M)-dimensional projective base (our own). The hard work is Siegel's Schwarz-lemma estimate bounding the dimension of global sections of powers of a divisor on a compact cover.

**Wikipedia:** [Moishezon manifold](https://en.wikipedia.org/wiki/Moishezon_manifold). It says: “In mathematics, a Moishezon manifold M is a compact complex manifold such that the field of meromorphic functions on each component M has transcendence degree equal to the complex dimension of the component: dimℂM=a(M)=tr.deg.ℂℂ(M).”

**Sources:**

- C. L. Siegel, Meromorphe Funktionen auf kompakten analytischen Mannigfaltigkeiten (1955)

### Poincaré residues map meromorphic n-forms to hypersurface cohomology

**Remember:** Contracting meromorphic forms with poles on X ⊂ ℙⁿ computes primitive Hodge cohomology algebraically.

*True by definition.* Rank \#10229. MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)), 32C30. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a smooth hypersurface X = {F = 0} ⊂ ℙⁿ, the Poincaré residue sends a meromorphic n-form ω = (P/F<sup>k</sup>) Ω on ℙⁿ to a cohomology class Res(ω) ∈ H<sup>n−1</sup>(X, ℂ) dual to integrating ω over tubes around cycles on X.

**Problem.** Griffiths's residue theorem proves that the pole order k of rational n-forms on ℙⁿ ∖ X precisely filters the Hodge filtration F<sup>n−k</sup> H<sup>n−1</sup><sub>prim</sub>(X, ℂ), computing Hodge numbers and period derivatives from the Jacobian ring of F.

**How the definition helps.** Integrating over circle tubes around X turns Laurent pole reduction in F directly into Hodge filtration steps, identifying primitive cohomology of a smooth hypersurface with explicit polynomial quotients (our own). The hard work is proving that pole-order reduction modulo exact forms matches the Hodge filtration step by step.

**Wikipedia:** [Poincaré residue](https://en.wikipedia.org/wiki/Poincar%C3%A9_residue). It says: “Given a hypersurface X⊂ℙn defined by a degree d polynomial F and a rational n-form ω on ℙn with a pole of order k&gt;0 on X, then we can construct a cohomology class Res(ω)∈Hn−1(X;ℂ). If n=1 we recover the classical residue construction.”

**Sources:**

- P. A. Griffiths, On the periods of certain rational integrals I (1969)

### Calabi–Eckmann quotients build simply connected non-Kähler manifolds

**Remember:** Quotienting (ℂⁿ∖0)×(ℂᵐ∖0) by a free ℂ-action puts complex structures on S<sup>2n−1</sup> × S<sup>2m−1</sup> with H² = 0.

*Rules out counterexamples.* Rank \#12116. MSC 32J18 (Compact complex n-folds), 32Q15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For n, m ≥ 2 and α ∈ ℂ ∖ ℝ, the Calabi–Eckmann manifold is the quotient of (ℂⁿ ∖ {0}) × (ℂᵐ ∖ {0}) by the free holomorphic ℂ-action t·(x, y) = (e<sup>t</sup> x, e<sup>αt</sup> y), diffeomorphic to S<sup>2n−1</sup> × S<sup>2m−1</sup>.

**Problem.** Calabi and Eckmann proved that every product of two odd-dimensional spheres of dimension ≥ 3 carries a homogeneous compact complex structure that is simply connected yet non-Kähler (since H² = 0).

**How the definition helps.** Choosing α ∉ ℝ makes the ℂ-action free and proper with elliptic-curve fibers over ℙ<sup>n−1</sup> × ℙ<sup>m−1</sup>, so the quotient is automatically a compact complex manifold whose vanishing H² immediately forbids any Kähler class (our own). The hard work is verifying properness of the action and computing the non-degenerate Frölicher spectral sequence.

**Wikipedia:** [Calabi–Eckmann manifold](https://en.wikipedia.org/wiki/Calabi%E2%80%93Eckmann_manifold). It says: “In complex geometry, a part of mathematics, a Calabi–Eckmann manifold (or, often, Calabi–Eckmann space), named after Eugenio Calabi and Beno Eckmann, is a complex, homogeneous, non-Kähler manifold, homeomorphic to a product of two odd-dimensional spheres of dimension ≥ 3.”

**Sources:**

- E. Calabi and B. Eckmann, A class of compact, complex manifolds which are not algebraic (1953)

### Enriques quotients exhibit torsion canonical bundles

**Remember:** Free involutions of K3 surfaces give q = p<sub>g</sub> = 0 with 2K ≡ 0, refuting naïve rationality criteria.

*Rules out counterexamples.* Rank \#11376. MSC 32J15 (Compact complex surfaces), 14J28. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An Enriques surface is a compact complex surface with irregularity q = h<sup>0,1</sup> = 0, geometric genus p<sub>g</sub> = h<sup>2,0</sup> = 0, and nontrivial canonical bundle K<sub>X</sub> whose square K<sub>X</sub><sup>⊗2</sup> is trivial.

**Problem.** Every complex Enriques surface is projective, has fundamental group ℤ/2ℤ with a K3 universal cover, and provides the classic counterexample showing q = p<sub>g</sub> = 0 does not imply rationality (Castelnuovo's criterion requires P₂ = 0).

**How the definition helps.** Acting by an anti-symplectic fixed-point-free involution on a K3 surface negates the holomorphic 2-form ω so p<sub>g</sub> = 0 while preserving ω<sup>⊗2</sup> so P₂ = 1, immediately separating Enriques from rational surfaces (our own). The hard work is proving every surface with q = 0, K ≢ 0, 2K ≡ 0 is automatically projective and elliptic.

**Wikipedia:** [Enriques surface](https://en.wikipedia.org/wiki/Enriques_surface). It says: “In mathematics, Enriques surfaces are algebraic surfaces such that the irregularity q = 0 and the canonical line bundle K is non-trivial but has trivial square. Over fields of characteristic not 2 they are quotients of K3 surfaces by a group of order 2 acting without fixed points.”

**Sources:**

- F. Cossec and I. Dolgachev, Enriques Surfaces I (1989)

### Kodaira surfaces realize non-Kähler dimension-zero surfaces

**Remember:** Quotienting a punctured line bundle over an elliptic curve produces κ = 0 surfaces with b₁ odd, hence non-Kähler.

*Rules out counterexamples.* Rank \#12899. MSC 32J15 (Compact complex surfaces), 32J27. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A primary Kodaira surface is a compact complex surface with trivial canonical bundle and first Betti number b₁ = 3 (constructed as an elliptic fiber bundle over an elliptic curve with nonzero Euler class); a secondary Kodaira surface is a free finite quotient of a primary one.

**Problem.** Kodaira surfaces form the unique non-Kähler branch of minimal compact complex surfaces of Kodaira dimension 0, showing that trivial canonical bundle does not imply Kähler or algebraic structure.

**How the definition helps.** Giving the elliptic fibration a nontrivial twist makes b₁ = 3 odd, immediately violating the Kähler parity condition b₁ ∈ 2ℤ while keeping a nowhere-vanishing holomorphic 2-form so κ = 0 (our own). The hard work in Kodaira's classification is proving these are the ONLY non-Kähler minimal surfaces with κ = 0.

**Wikipedia:** [Kodaira surface](https://en.wikipedia.org/wiki/Kodaira_surface). It says: “In mathematics, a Kodaira surface is a compact complex surface of Kodaira dimension 0 and odd first Betti number. The concept is named after Kunihiko Kodaira. These are never algebraic, though they have non-constant meromorphic functions.”

**Sources:**

- K. Kodaira, On the structure of compact complex analytic surfaces I (1964)

### Kähler Moishezon manifolds are projective

**Remember:** Having n independent meromorphic functions plus a Kähler metric forces a compact complex n-fold to be projective.

*Rules out counterexamples.* Rank \#12592. MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)). arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A connected compact complex manifold of dimension n is Moishezon if it has n algebraically independent meromorphic functions, local quotients of holomorphic functions. A Kähler metric is a Hermitian metric whose associated two-form is closed.

**Problem.** A Moishezon manifold embeds as a closed complex submanifold of projective space exactly when it admits a Kähler metric.

**How the definition helps.** Moishezon’s theorem builds the embedding from the function count and the Kähler metric together. Hironaka’s smooth three-dimensional example has the full count but no projective embedding, so it is not Kähler. Conversely, a projective manifold carries the restricted Kähler metric of projective space (our own).

**Wikipedia:** [Moishezon manifold](https://en.wikipedia.org/wiki/Moishezon_manifold). It says: “a Moishezon manifold is a projective algebraic variety if and only if it admits a Kähler metric.”

**Sources:** none listed.

### Hopf manifolds give instant non-Kähler compact folds

**Remember:** Quotienting ℂⁿ ∖ {0} by z ↦ 2z builds S<sup>2n−1</sup> × S¹, whose odd Betti number b₁ = 1 forbids any Kähler metric.

*Rules out counterexamples.* Rank \#13173. MSC 32J15 (Compact complex surfaces), 32Q15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Hopf manifold is the quotient of ℂⁿ ∖ {0} (for n ≥ 2) by the free action of ℤ generated by a holomorphic contraction, such as z ↦ λz with 0 &lt; \|λ\| &lt; 1.

**Problem.** For every n ≥ 2, a Hopf manifold is a compact complex n-manifold that admits no Kähler metric.

**How the definition helps.** By radial rescaling, the quotient (ℂⁿ ∖ {0})/⟨z ↦ 2z⟩ is immediately diffeomorphic to S<sup>2n−1</sup> × S¹, which has first Betti number b₁ = 1 (our own). Since compact Kähler manifolds have even odd-degree Betti numbers by Hodge symmetry, no Kähler metric can exist (our own).

**Wikipedia:** [Hopf manifold](https://en.wikipedia.org/wiki/Hopf_manifold). It says: “a Hopf manifold (Hopf 1948) is obtained as a quotient of the complex vector space (with zero deleted) (ℂⁿ ∖ 0) by a free action of the group Γ ≅ ℤ of integers, with the generator γ of Γ acting by holomorphic contractions. ... is diffeomorphic to S<sup>2n−1</sup> × S¹. For n ≥ 2, it is non-Kähler.”

**Sources:**

- Heinz Hopf, Zur Topologie der komplexen Mannigfaltigkeiten (1948)

### Analytic Fredholm families invert away from discrete poles

**Remember:** Holomorphic Fredholm families I − K(z) are either never invertible or meromorphically invertible on D.

*Rules out counterexamples.* Rank \#8376. MSC 32K12 (Holomorphic maps with infinite-dimensional arguments or values), 47A53. arXiv math.FA, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An analytic Fredholm family is a holomorphic map z ↦ T(z) from a connected complex domain D into the Banach space of Fredholm operators (for example, I − K(z) with K(z) compact).

**Problem.** The analytic Fredholm theorem proves that if T(z) is invertible at even one point of a connected domain D, then T(z)⁻¹ exists and is meromorphic on all of D with finite-rank principal parts at isolated poles.

**How the definition helps.** Locally factoring out a finite-rank projection turns invertibility of I − K(z) into nonvanishing of a single scalar holomorphic determinant det(M(z)), whose zeros are automatically isolated by the identity principle (our own). The hard work is extending the finite-rank reduction globally across D and proving the Laurent residues have finite rank.

**Wikipedia:** [Analytic Fredholm theorem](https://en.wikipedia.org/wiki/Analytic_Fredholm_theorem). It says: “In mathematics, the analytic Fredholm theorem is a result concerning the existence of bounded inverses for a family of bounded linear operators on a Hilbert space. It is the basis of two classical and important theorems, the Fredholm alternative and the Hilbert–Schmidt theorem.”

**Sources:**

- M. Reed and B. Simon, Methods of Modern Mathematical Physics I: Functional Analysis (1980)

### Gâteaux differentiability separates weak from Fréchet holomorphy

**Remember:** Line-by-line Gâteaux holomorphy plus local boundedness automatically upgrades to Fréchet holomorphy.

*Makes the theorem clean to state or prove.* Rank \#9450. MSC 32K12 (Holomorphic maps with infinite-dimensional arguments or values), 46G20. arXiv math.FA, math.CV. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A map f: U → Y between complex Banach spaces is Gâteaux holomorphic if z ↦ f(a + zb) is holomorphic on every complex line through U, without assuming continuity in a and b.

**Problem.** Zorn's theorem proves that a Gâteaux holomorphic map between complex Banach spaces is Fréchet holomorphic if and only if it is locally bounded (or continuous at even one point of each connected component).

**How the definition helps.** Isolating the purely directional condition of Gâteaux holomorphy lets Cauchy's estimates on one-dimensional discs convert a single local bound into uniform operator-norm bounds on every directional homogeneous polynomial (our own). The hard work is Baire category on the sets where the directional Taylor terms are bounded.

**Wikipedia:** [Gateaux derivative](https://en.wikipedia.org/wiki/Gateaux_derivative). It says: “In mathematics, the Gateaux differential or Gateaux derivative is a generalization of the concept of directional derivative in differential calculus. Named after René Gateaux, it is defined for functions between locally convex topological vector spaces such as Banach spaces.”

**Sources:**

- S. Dineen, Complex Analysis on Infinite Dimensional Spaces (1999)

### Hilbert manifolds equip infinite-dimensional charts with projections

**Remember:** Modeling charts on Hilbert spaces makes every closed subspace orthogonally complemented, enabling Kähler geometry.

*True by definition.* Rank \#6170. MSC 32K05 (Banach analytic manifolds and spaces), 58B10. arXiv math.DG, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex Hilbert manifold is a Banach manifold modeled on complex Hilbert spaces, so every tangent space carries a continuous Hermitian inner product.

**Problem.** Every closed complex subspace of a Hilbert tangent space splits orthogonally, making Hilbert Grassmannians and Bergman spaces infinite-dimensional Kähler manifolds with clean Morse theory and Palais–Smale compactness.

**How the definition helps.** Automatic orthogonal complements eliminate the splitting obstructions that plague general Banach spaces, letting orthogonal projections build charts, metrics, and tubular neighborhoods directly (our own). The hard work is proving Kuiper's theorem (contractibility of GL(H)) and Palais–Smale Morse theory in infinite dimensions.

**Wikipedia:** [Hilbert manifold](https://en.wikipedia.org/wiki/Hilbert_manifold). It says: “In mathematics, a Hilbert manifold is a manifold modeled on Hilbert spaces. Thus it is a separable Hausdorff space in which each point has a neighbourhood homeomorphic to an infinite dimensional Hilbert space.”

**Sources:**

- W. Klingenberg, Riemannian Geometry (1995)

### Positive curvature kills higher cohomology in Kodaira vanishing

**Remember:** Positive line-bundle curvature makes the Bochner–Kodaira–Nakano Laplacian strictly positive, killing H<sup>q</sup>(X, K<sub>X</sub>⊗L).

*Rules out counterexamples.* Rank \#4484. MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A holomorphic line bundle L on a compact Kähler manifold X is positive if it carries a Hermitian metric whose curvature form iΘ is a Kähler form, making every nonzero (n,q)-form see strictly positive curvature for q &gt; 0.

**Problem.** By the Kodaira vanishing theorem, if L is positive (ample) on a compact complex manifold X with canonical bundle K<sub>X</sub>, then H<sup>q</sup>(X, K<sub>X</sub> ⊗ L) = 0 for all q &gt; 0, so dim H⁰ equals the Euler characteristic χ(X, K<sub>X</sub> ⊗ L).

**How the definition helps.** Twisting by K<sub>X</sub> places sections in bidegree (n,q), where the Bochner–Kodaira–Nakano identity writes Δ\_∂̄ = Δ\_∂ + \[iΘ, Λ\] with the curvature commutator strictly positive on (n,q)-forms for q &gt; 0, killing harmonic representatives immediately (our own). The hard work is establishing the Kähler commutator identity and Hodge harmonic representation (our own).

**Wikipedia:** [Kodaira vanishing theorem](https://en.wikipedia.org/wiki/Kodaira_vanishing_theorem). It says: “In mathematics, the Kodaira vanishing theorem is a basic result of complex manifold theory and complex algebraic geometry, describing general conditions under which sheaf cohomology groups with indices q &gt; 0 are automatically zero.”

**Sources:**

- Kodaira, On a differential-geometric method in the theory of analytic stacks (1953)
- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Canonical twisting makes compact bundle cohomology satisfy Serre duality

**Remember:** Twisting the dual bundle by top holomorphic forms K<sub>X</sub> lets wedge-and-integrate pair H<sup>q</sup>(X,E) with H<sup>n−q</sup>(X,K<sub>X</sub>⊗E\*).

*True by definition.* Rank \#951. MSC 32L10 (Sheaves and cohomology of sections of holomorphic vector bundles, general results), 32C37. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a compact complex n-manifold X with canonical line bundle K<sub>X</sub> = Ωⁿ<sub>X</sub>, the Serre pairing wedges a Dolbeault (0,q)-form valued in E with an (n, n−q)-form valued in E\* and integrates the resulting top (n,n)-form over X.

**Problem.** For every holomorphic vector bundle E on a compact complex n-manifold X, H<sup>q</sup>(X, E) is canonically dual to H<sup>n−q</sup>(X, K<sub>X</sub> ⊗ E\*), mirroring Poincaré duality for coherent sheaves.

**How the definition helps.** Including the canonical bundle K<sub>X</sub> = Ωⁿ<sub>X</sub> supplies exactly the holomorphic (n,0)-degree needed so the wedge product lands in top-degree integrable (n,n)-forms, making the pairing canonical (our own). Proving nondegeneracy uses the Hodge star isomorphism between harmonic (0,q)-forms in E and harmonic (n, n−q)-forms in E\* from elliptic PDE theory (our own).

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “On an n-dimensional variety, the theorem says that a cohomology group Hi is the dual space of another one, Hn−i. Serre duality is the analog for coherent sheaf cohomology of Poincaré duality in topology, with the canonical line bundle replacing the orientation sheaf.”

**Sources:**

- Serre, Un théorème de dualité (1955)
- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### The exponential sequence makes first Chern classes add

**Remember:** Defining c₁ as the connecting map of 0 → ℤ → 𝒪 → 𝒪\* → 0 makes it add on tensor products automatically.

*True by definition.* Rank \#4577. MSC 32L10 (Sheaves and cohomology of sections of holomorphic vector bundles, general results), 55R40. arXiv math.CV, math.AT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** On a complex manifold M, the exponential sequence 0 → ℤ → 𝒪 → 𝒪\* → 0 sends a holomorphic function f to exp(2πif). The first Chern class c₁ sends a line bundle, a class in the group H¹(M, 𝒪\*), to H²(M, ℤ) by the connecting map, which is a group homomorphism.

**Problem.** The first Chern class turns tensor products of holomorphic line bundles into sums. A line bundle has first Chern class zero exactly when it lies in the image of H¹(M, 𝒪).

**How the definition helps.** Tensor product multiplies transition functions, which is the group law on H¹(M, 𝒪\*), and the connecting map is a homomorphism. Exactness of the long sequence identifies the kernel of c₁ with the image of H¹(M, 𝒪).

**Wikipedia:** [Exponential sheaf sequence](https://en.wikipedia.org/wiki/Exponential_sheaf_sequence). It says: “Here H¹(O<sub>M</sub>\*) can be identified with the Picard group of holomorphic line bundles on M. The connecting homomorphism sends a line bundle to its first Chern class.”

**Sources:** none listed.

### Chern connections make Hermitian holomorphic curvature a pure (1,1)-form

**Remember:** Fixing a metric-compatible connection's (0,1)-part to ∂̄ makes it unique and forces its curvature to be a (1,1)-form.

*True by definition.* Rank \#5235. MSC 32L05 (Holomorphic bundles and generalizations), 53C07. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a Hermitian holomorphic vector bundle E over a complex manifold, the Chern connection is the unique connection compatible with the Hermitian metric whose (0,1)-part equals the bundle's Dolbeault operator ∂̄<sub>E</sub>.

**Problem.** Every Hermitian holomorphic vector bundle carries a unique canonical connection whose curvature is automatically a skew-Hermitian (1,1)-form, coinciding with the Levi-Civita connection on the tangent bundle of any Kähler manifold.

**How the definition helps.** Splitting d into ∂ + ∂̄ and enforcing metric compatibility fixes the (1,0)-part uniquely from ∂̄<sub>E</sub> and the metric matrix h as ∂ + h⁻¹∂h, so the (0,2)-curvature vanishes by ∂̄² = 0 and skew-Hermiticity kills the (2,0)-part as well (our own). The nontrivial work on Kähler manifolds is verifying that vanishing torsion forces the Levi-Civita connection to preserve the complex structure and match this Chern connection (our own).

**Wikipedia:** [Hermitian connection](https://en.wikipedia.org/wiki/Hermitian_connection). It says: “If X is a complex manifold, and the Hermitian vector bundle E on X is equipped with a holomorphic structure, then there is a unique Hermitian connection whose (0, 1)-part coincides with the Dolbeault operator ∂¯E on E associated to the holomorphic structure. This is called the Chern connection on E. The curvature of the Chern connection is a (1, 1)-form.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)
- Huybrechts, Complex Geometry: An Introduction (2005)

### Multiplier ideals extend vanishing to singular metrics

**Remember:** Collecting germs with \|f\|² exp(−2φ) locally integrable absorbs metric poles so Nadel vanishing holds.

*Makes the theorem clean to state or prove.* Rank \#9637. MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A singular metric on a holomorphic line bundle measures squared lengths with a local weight exp(−2φ) that may blow up. Its multiplier ideal 𝒥 consists of the local holomorphic functions f with \|f\|² exp(−2φ) integrable near each point, the coefficients this weight allows in square-integrable forms.

**Problem.** On compact Kähler X with Kähler form ω, suppose a singular metric on L has curvature at least εω for some ε &gt; 0. Then Hᑫ(X,K⊗L⊗𝒥) vanishes for q &gt; 0, where K is the bundle of holomorphic top forms.

**How the definition helps.** With this ideal, the cohomology of K⊗L⊗𝒥 is computed by forms square-integrable for the singular weight (our own summary of Nadel’s proof). The curvature bound gives estimates that solve ∂̄u = v for every closed square-integrable form v of positive degree.

**Wikipedia:** [Nadel vanishing theorem](https://en.wikipedia.org/wiki/Nadel_vanishing_theorem). It says: “It generalizes the Kodaira vanishing theorem using singular metrics with (strictly) positive curvature,”

**Sources:**

- [A. M. Nadel, Multiplier ideal sheaves and Kähler-Einstein metrics of positive scalar curvature (1990)](https://annals.math.princeton.edu/1990/132-3/p04)

### Positive curvature makes line bundle tensor products positive

**Remember:** Defining positivity via positive-definite metric curvature iΘ makes curvature add, so tensor products stay positive.

*True by definition.* Rank \#9135. MSC 32L05 (Holomorphic bundles and generalizations), 32Q40. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A holomorphic line bundle is positive if it has a Hermitian metric whose curvature form, multiplied by i, is a positive definite (1,1)-form. Locally that form is −i∂∂̄ log\|e\|² for a holomorphic frame e, so it adds when metrics multiply (our own).

**Problem.** The tensor product of two positive holomorphic line bundles is positive. A line bundle with a positive tensor power is itself positive.

**How the definition helps.** On a tensor product the squared lengths multiply, so the curvature forms add, and a sum of positive forms is positive (our own). On a tensor power Lᵏ, the k-th root of its metric is a metric on L with curvature divided by k (our own).

**nLab:** [positive line bundle](https://ncatlab.org/nlab/show/positive+line+bundle). It says: “A holomorphic line bundle on a complex manifold is called positive if its curvature differential 2-form is, after multiplication with i=√−1, a positive definite (1,1)-form.”

**Sources:** none listed.

### Prequantum line bundles turn Kähler phase spaces into quantum Hilbert spaces

**Remember:** Choosing a Hermitian line bundle with curvature −iω makes holomorphic sections quantize Kähler phase space cleanly.

*Makes the theorem clean to state or prove.* Rank \#9423. MSC 32L81 (Applications of holomorphic fiber spaces to the sciences), 53D50, 32L05. arXiv math-ph, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In Kähler geometric quantization of a symplectic manifold (M, ω), a prequantum line bundle is a Hermitian holomorphic line bundle L whose Chern curvature equals −iω, and the quantum Hilbert space is the space of L² holomorphic sections H⁰(M, L⊗ᵏ).

**Problem.** Whenever \[ω/2π\] is an integral cohomology class, prequantum bundles exist and Kostant–Souriau operators on holomorphic sections map Poisson brackets to commutators asymptotically as k → ∞.

**How the definition helps.** Encoding the symplectic form ω as the curvature of a holomorphic line bundle makes the integrality condition \[ω/2π\] ∈ H²(M,ℤ) automatic and uses the complex structure as a polarization that cuts the Hilbert space down to finite-dimensional holomorphic sections (our own). The hard work is controlling Toeplitz operator asymptotics and metaplectic half-form corrections as k → ∞ (our own).

**Wikipedia:** [Geometric quantization](https://en.wikipedia.org/wiki/Geometric_quantization). It says: “In mathematical physics, geometric quantization is a mathematical approach to defining a quantum theory corresponding to a given classical theory. It attempts to carry out quantization, for which there is in general no exact recipe, in such a way that certain analogies between the classical theory and the quantum theory remain manifest.”

**Sources:**

- Woodhouse, Geometric Quantization (1992)
- Guillemin &amp; Sternberg, Geometric quantization and multiplicities of group representations (1982)

### Ample duals make negative bundles contract their zero sections

**Remember:** Making a bundle's dual ample gives its total space a strictly psh exhaustion outside zero, contracting the zero section.

*True by definition.* Rank \#10734. MSC 32L15 (Bundle convexity), 32L05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A holomorphic line bundle L on a compact complex manifold is ample (positive) if a positive power embeds X into projective space, and its dual L\* is Grauert-negative (weakly negative), admitting a smooth strictly plurisubharmonic exhaustion function on L\* minus the zero section.

**Problem.** By Grauert's bundle-convexity criterion, a holomorphic bundle is weakly negative if and only if its zero section can be blown down to a point in a complex analytic space, and the total space is holomorphically convex.

**How the definition helps.** Dualizing positivity turns a positively curved metric on L into a squared-norm function ‖v‖² on L\* whose complex Hessian is strictly positive off the zero section, giving bundle convexity directly (our own). The hard work is Grauert's finite-dimensionality theorem for pseudoconvex domains to separate points away from the zero section and perform the analytic contraction (our own).

**Wikipedia:** [Ample line bundle](https://en.wikipedia.org/wiki/Ample_line_bundle). It says: “More strongly, a line bundle on a complete variety X is very ample if it has enough sections to give a closed immersion (or "embedding") of X into a projective space. A line bundle is ample if some positive power is very ample.”

**Sources:**

- Grauert, Über Modifikationen und exzeptionelle analytische Mengen (1962)
- Lazarsfeld, Positivity in Algebraic Geometry I (2004)

### Conjugate connections define holomorphic curve bundles

**Remember:** A ∂̄-operator D on a smooth bundle turns holomorphic sections into ker D and always integrates on curves.

*True by definition.* Rank \#11494. MSC 32L05 (Holomorphic bundles and generalizations), 32W05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A connection in conjugate directions on a smooth complex vector bundle E is a complex-linear operator D from sections to E-valued (0,1)-forms with D(fs) = (∂̄f)s + fD(s). A holomorphic structure on E is compatible with D if its holomorphic sections are the sections s with Ds = 0.

**Problem.** Every smooth complex vector bundle on a complex curve has a unique holomorphic structure compatible with any given connection in conjugate directions.

**How the definition helps.** By the Koszul–Malgrange theorem, D has local frames with Ds = 0, and so a compatible holomorphic structure, once D² = 0 (our own). On a curve D² vanishes automatically, because there are no nonzero (0,2)-forms (our own). Changes of basis between such frames are holomorphic, and the frames determine the structure, so it is unique (our own).

**nLab:** [Koszul-Malgrange theorem](https://ncatlab.org/nlab/show/Koszul-Malgrange+theorem). It says: “such that ∂̄ₑ ∘ ∂̄ₑ = 0, hence with a compatible Dolbeault operator”

**Sources:** none listed.

### Nakano positivity gives higher-rank vanishing

**Remember:** Requiring curvature positivity on all tangent-tensor-fiber elements—not just simple tensors—forces Hᑫ(X, K⊗E) = 0.

*Rules out counterexamples.* Rank \#11909. MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The curvature of a Hermitian holomorphic bundle E gives, at each point, a Hermitian form on the tensor product of the tangent space with the fiber. E is Nakano positive if this form is positive on every nonzero tensor, and Griffiths positive if only on simple tensors.

**Problem.** On a compact Kähler manifold X, a Nakano-positive bundle E satisfies Hᑫ(X,K⊗E) = 0 for q &gt; 0. Here K is the bundle of holomorphic forms of top degree.

**How the definition helps.** The curvature term in the Bochner–Kodaira identity is evaluated on sums of tensors, so Nakano positivity makes it positive and forces harmonic representatives to vanish. Griffiths positivity is not enough: the tangent bundle of ℙ² is Griffiths positive, but its tensor product with K is the cotangent bundle (our own example). The first cohomology of the cotangent bundle contains the nonzero Kähler class (our own).

**Paper or page:** [Positivity and L² Extension](https://arxiv.org/abs/2508.01753v1). It says: “Griffiths-positive but not 2-positive for k=1”

**Sources:** none listed.

### Curvature Schwarz lemmas bound derivatives of holomorphic maps intrinsically

**Remember:** Bounding curvature lets the Bochner formula control \|∂f\|², making holomorphic self-maps and automorphisms rigid.

*Makes the theorem clean to state or prove.* Rank \#5720. MSC 32M05 (Complex Lie groups, group actions on complex spaces), 32Q05, 32H02. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The differential-geometric Schwarz lemma estimates the squared energy density \|∂f\|² of a holomorphic map f: (X, g<sub>X</sub>) → (Y, g<sub>Y</sub>) between Hermitian manifolds by comparing the Ricci curvature of g<sub>X</sub> with the holomorphic bisectional or sectional curvature of g<sub>Y</sub>.

**Problem.** Under a lower Ricci curvature bound on complete X and a negative upper curvature bound on Y, every holomorphic map f: X → Y decreases volume or distance by an explicit curvature ratio, forcing maps from Ricci-flat domains to be constant.

**How the definition helps.** Computing Δ log\|∂f\|² via the Chern–Lu or Bochner identity isolates a curvature difference term with the exact sign needed for the maximum principle, turning global map rigidity into a pointwise inequality (our own). Handling noncompact complete manifolds requires Yau's generalized maximum principle (our own).

**Wikipedia:** [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma). It says: “In mathematics, the Schwarz lemma, named after Hermann Amandus Schwarz, is a result in complex differential geometry that estimates the (squared) pointwise norm \|∂f\|2 of a holomorphic map f:(X,gX)→(Y,gY) between Hermitian manifolds under curvature assumptions on gX and gY.”

**Sources:**

- Yau, A general Schwarz lemma for Kähler manifolds (1978)

### Harish-Chandra realization embeds noncompact Hermitian symmetric spaces boundedly

**Remember:** Factoring G\_ℂ locally as P⁺·K\_ℂ·P⁻ embeds every noncompact Hermitian symmetric space as a bounded domain in ℂⁿ.

*Makes the theorem clean to state or prove.* Rank \#3227. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 53C35, 22F30. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Hermitian symmetric space is a Hermitian manifold admitting a holomorphic isometric inversion around every point; its noncompact type arises as G/K for a noncompact semisimple Lie group G with K having a 1-dimensional center.

**Problem.** Every noncompact Hermitian symmetric space embeds biholomorphically as a bounded symmetric domain in the holomorphic tangent space 𝔭⁺ ≅ ℂⁿ (the Harish-Chandra embedding), dual to a compact projective Hermitian symmetric space.

**How the definition helps.** Splitting the complexified Lie algebra 𝔤\_ℂ = 𝔭⁻ ⊕ 𝔨\_ℂ ⊕ 𝔭⁺ turns the Borel open orbit G/K ⊂ G\_ℂ/K\_ℂP⁻ into a subset of the unipotent cell 𝔭⁺, directly providing global holomorphic coordinates (our own). Proving the image is bounded in 𝔭⁺ uses Cartan's strongly orthogonal roots to reduce to a product of unit discs (our own).

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “The irreducible spaces arise in pairs as a non-compact space that, as Borel showed, can be embedded as an open subspace of its compact dual space. Harish Chandra showed that each non-compact space can be realized as a bounded symmetric domain in a complex vector space.”

**Sources:**

- Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces (1978)
- Mok, Metric Rigidity Theorems on Hermitian Locally Symmetric Manifolds (1989)

### Hurwitz's bound caps compact Riemann surface automorphisms at 84(g − 1)

**Remember:** Minimizing the Riemann–Hurwitz quotient orbifold Euler characteristic at (2,3,7) caps \|Aut(X)\| at 84(g − 1).

*Rules out counterexamples.* Rank \#4249. MSC 32M18 (Automorphism groups of other complex spaces), 30F10, 14H37. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The automorphism group Aut(X) of a compact Riemann surface X of genus g ≥ 2 consists of all biholomorphic self-maps of X, acting faithfully on the quotient Riemann surface X/Aut(X) with finitely many branch points.

**Problem.** By Hurwitz's automorphisms theorem, every compact Riemann surface of genus g ≥ 2 has a finite automorphism group of order at most 84(g − 1), with equality realized by Klein's quartic at g = 3.

**How the definition helps.** Applying Riemann–Hurwitz to X → X/G writes (2g − 2)/\|G\| as 2g₀ − 2 + ∑ (1 − 1/e<sub>i</sub>), whose smallest positive value over all integer tuples occurs uniquely at g₀ = 0 with branch orders (2, 3, 7), giving 1/42 immediately (our own). Showing finiteness first uses the hyperbolic Poincaré metric or finite-dimensionality of holomorphic differentials (our own).

**Wikipedia:** [Hurwitz's automorphisms theorem](https://en.wikipedia.org/wiki/Hurwitz%27s_automorphisms_theorem). It says: “In mathematics, Hurwitz's automorphisms theorem bounds the order of the group of automorphisms, via orientation-preserving conformal mappings, of a compact Riemann surface of genus g &gt; 1, stating that the number of such automorphisms cannot exceed 84(g − 1).”

**Sources:**

- Hurwitz, Über algebraische Gebilde mit eindeutigen Transformationen in sich (1893)

### Universal complexification extends compact Lie groups via polar decomposition

**Remember:** Defining K\_ℂ by the universal property for holomorphic maps yields polar decomposition K·exp(i𝔨) and makes K\_ℂ Stein.

*True by definition.* Rank \#9707. MSC 32M05 (Complex Lie groups, group actions on complex spaces), 22E46, 22E15. arXiv math.RT, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The universal complexification of a real Lie group K is a homomorphism K → K\_ℂ into a complex Lie group through which every continuous homomorphism from K to any complex Lie group factors uniquely as a holomorphic homomorphism.

**Problem.** For every compact Lie group K, K\_ℂ exists uniquely as a reductive complex affine algebraic (hence Stein) group admitting a global polar diffeomorphism K × 𝔨 → K\_ℂ, (u, X) ↦ u·exp(iX).

**How the definition helps.** Posing the universal property turns complexification into Tannakian reconstruction from representative functions (matrix entries of unitary representations), automatically extending every compact representation holomorphically (our own). Proving the global polar decomposition uses positive-definite Hermitian factorizations inside GL<sub>n</sub>(ℂ) (our own).

**Wikipedia:** [Complexification (Lie group)](https://en.wikipedia.org/wiki/Complexification_%28Lie_group%29). It says: “For compact Lie groups, the complexification, sometimes called the Chevalley complexification after Claude Chevalley, can be defined as the group of complex characters of the Hopf algebra of representative functions, i.e. the matrix coefficients of finite-dimensional representations of the group.”

**Sources:**

- Chevalley, Theory of Lie Groups (1946)
- Bröcker &amp; tom Dieck, Representations of Compact Lie Groups (1985)

### Complex Hénon maps capture all chaotic polynomial automorphisms of ℂ²

**Remember:** Writing H(x,y) = (p(x) − by, x) gives constant Jacobian b, classifying all dynamically nontrivial automorphisms of ℂ².

*Makes the theorem clean to state or prove.* Rank \#5575. MSC 32M17 (Automorphism groups of ℂ<sup>n</sup> and affine manifolds), 37F10, 32H50. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A generalized complex Hénon map on ℂ² has the form H(x, y) = (p(x) − by, x) for a polynomial p of degree d ≥ 2 and nonzero constant b ∈ ℂ\*, making it an explicit polynomial automorphism with constant Jacobian determinant b.

**Problem.** By the Friedland–Milnor theorem, every polynomial automorphism of ℂ² is conjugate either to an elementary map with trivial dynamics or to a finite composition of generalized Hénon maps, whose topological entropy equals log(deg).

**How the definition helps.** The triangular shear form immediately gives an explicit polynomial inverse (y, (p(y) − x)/b) and forces a single attracting/repelling line at infinity in ℙ², enabling pluripotential Green currents (our own). The hard work is Jung's amalgamated-product theorem for Aut(ℂ²) and Bedford–Smillie's invariant current dynamics (our own).

**Wikipedia:** [Hénon map](https://en.wikipedia.org/wiki/H%C3%A9non_map). It says: “In mathematics, the Hénon map is a discrete-time dynamical system. It is one of the most studied examples of dynamical systems that exhibit chaotic behavior. The Hénon map takes a point (xn, yn) in the plane and maps it to a new point”

**Sources:**

- Friedland &amp; Milnor, Dynamical properties of plane polynomial automorphisms (1989)

### Complex semisimple Lie groups are automatically linear algebraic

**Remember:** Semisimplicity kills the radical and center obstruction, forcing every complex semisimple Lie group to be algebraic.

*Rules out counterexamples.* Rank \#6848. MSC 32M05 (Complex Lie groups, group actions on complex spaces), 22E10. arXiv math.RT, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A complex Lie group is a complex manifold with holomorphic multiplication and inversion; it is semisimple if its complex Lie algebra has no nonzero abelian ideals.

**Problem.** Every connected complex semisimple Lie group admits a unique complex linear algebraic group structure, with a faithful finite-dimensional holomorphic matrix representation.

**How the definition helps.** Requiring holomorphic group operations ties the complex structure rigidly to the complex Lie algebra, and semisimplicity ensures the adjoint representation has finite kernel and all finite-dimensional representations integrate cleanly (our own). The hard work is constructing the algebraic coordinate ring from representative functions of compact real forms via Tannaka–Krein duality (our own).

**Wikipedia:** [Complex Lie group](https://en.wikipedia.org/wiki/Complex_Lie_group). It says: “In geometry, a complex Lie group is a Lie group over the complex numbers; i.e., it is a complex-analytic manifold that is also a group in such a way G×G→G,(x,y)↦xy−1 is holomorphic. A complex semisimple Lie group is a linear algebraic group.”

**Sources:**

- Hochschild, The Structure of Lie Groups (1965)
- Onishchik &amp; Vinberg, Lie Groups and Algebraic Groups (1990)

### Complex nilmanifold quotients obstruct Kähler metrics and Frölicher degeneration

**Remember:** Quotienting the complex Heisenberg group by Gaussian integers gives a compact homogeneous non-Kähler 3-fold.

*Rules out counterexamples.* Rank \#11706. MSC 32M10 (Homogeneous complex manifolds), 32Q15. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Iwasawa manifold is the compact complex 3-fold obtained by quotienting the complex 3-dimensional Heisenberg group of upper-triangular unipotent matrices by its discrete Gaussian-integer lattice.

**Problem.** The Iwasawa manifold is a compact complex parallelizable homogeneous manifold that admits no Kähler metric and whose Frölicher spectral sequence fails to degenerate at E₁.

**How the definition helps.** Taking a lattice quotient of a nonabelian complex Lie group produces globally defined holomorphic 1-forms satisfying dω₃ = −ω₁ ∧ ω₂ ≠ 0, instantly refuting the Kähler identity that every holomorphic form is closed (our own). Computing the Dolbeault cohomology via left-invariant forms shows the differential d₁ ≠ 0 on E₁ (our own).

**Wikipedia:** [Iwasawa manifold](https://en.wikipedia.org/wiki/Iwasawa_manifold). It says: “In mathematics, in the field of differential geometry, an Iwasawa manifold is a compact quotient of a 3-dimensional complex Heisenberg group by a cocompact, discrete subgroup. Iwasawa manifolds give examples where the first two terms E1 and E2 of the Frölicher spectral sequence are not isomorphic. As a complex manifold, such an Iwasawa manifold is an important example of a compact complex manifold which does not admit any Kähler metric.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Bounded symmetric realizations force entire maps into them to be constant

**Remember:** Realizing a Hermitian symmetric domain as a bounded open set in ℂⁿ makes Liouville force every map from ℂⁿ constant.

*True by definition.* Rank \#6729. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 32H02, 32A10. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A bounded symmetric domain is a bounded connected open subset Ω of ℂ<sup>n</sup> such that every point of Ω is an isolated fixed point of a holomorphic bijection s from Ω to Ω with s∘s equal to the identity. The unit disc is one: at the point 0 take s(z) = −z. A Hermitian symmetric domain is a complex manifold that is isomorphic to a bounded symmetric domain. The other definition does not use coordinates. A Hermitian symmetric space is a complex manifold with a Hermitian metric and, at every point, a holomorphic symmetry that preserves the metric. It is of noncompact type if its sectional curvature is nowhere positive and it has no flat factor ℂ<sup>k</sup>. The two definitions agree: the Harish-Chandra embedding carries every connected Hermitian symmetric space of noncompact type onto a bounded symmetric domain, and the Bergman metric makes every bounded symmetric domain such a space.

**Problem.** Every holomorphic map from ℂ<sup>n</sup> to a Hermitian symmetric domain is constant. Every holomorphic map from a compact connected complex manifold to a Hermitian symmetric domain is constant. For example, every holomorphic map from ℂ to the upper half-plane or to a Siegel upper half-space is constant.

**How the definition helps.** Compose the map with the coordinates of a bounded realization. Each coordinate is then a bounded holomorphic function on ℂ<sup>n</sup>, so it is constant by the theorem of Liouville. On a compact connected manifold it is constant by the maximum principle, and this part needs only that the domain lies in ℂ<sup>n</sup> (our own proof). The upper half-plane is not bounded, so there one first needs the map that sends τ to (τ − i)/(τ + i), which carries it onto the unit disc. The bounded realization gives such a map for every Hermitian symmetric space of noncompact type. The work is the theorem of Harish-Chandra that builds the embedding from the Lie algebra of the group of symmetries.

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “The Harish-Chandra embedding exhibits every Hermitian symmetric space of noncompact type H\* / K as a bounded symmetric domain.”

**Sources:**

- [Harish-Chandra, Representations of Semisimple Lie Groups VI: Integrable and Square-Integrable Representations, Amer. J. Math. 78 (1956)](https://doi.org/10.2307/2372674)
- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)

### Positive complex structures make Siegel space Sp(2g,ℝ)/U(g)

**Remember:** Symplectic-positive complex structures make Siegel space one Sp(2g,ℝ)-orbit with stabilizer U(g).

*True by definition.* Rank \#9843. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 14K10, 11F46. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let V be a real vector space of dimension 2g with a symplectic form ψ, a bilinear form that is alternating and nondegenerate. The symplectic group Sp(ψ) is the group of linear maps g with ψ(gx, gy) = ψ(x, y). A complex structure on V is a linear map J with J² = −1. It is positive for ψ if ψ(Jx, Jy) = ψ(x, y) for all x and y, and ψ(x, Jx) &gt; 0 for x ≠ 0. The Siegel space X is the set of positive complex structures. The older definition is the set of symmetric complex g × g matrices with positive definite imaginary part.

**Problem.** The group Sp(ψ) acts on X by sending J to gJg⁻¹. This action is transitive. The stabilizer of J is the unitary group of a positive definite Hermitian form on the complex vector space (V, J). So X = Sp(2g, ℝ)/U(g), a space of real dimension g(g + 1). Let ψ have integer values and determinant 1 on a lattice Λ in V. Then the orbits on X of the subgroup of Sp(ψ) that preserves Λ correspond to the isomorphism classes of principally polarized abelian varieties of dimension g. Such a variety is a complex torus with a Riemann form of determinant 1 on its lattice. A Riemann form is an alternating form E with integer values on the lattice such that E(Jx, Jy) = E(x, y) and E(Jx, x) &gt; 0 for x ≠ 0.

**How the definition helps.** The form ψ(x, Jy) is an inner product on V that J preserves. Choose a vector e₁ of length 1, then a vector e₂ of length 1 orthogonal to e₁ and Je₁, and so on. The vectors e₁, …, e<sub>g</sub>, Je₁, …, Je<sub>g</sub> form a basis in which ψ and J have standard matrices. So a linear map that carries such a basis for J to one for J′ lies in Sp(ψ) and conjugates J to J′ (our own proof). A symplectic map that commutes with J is complex linear and preserves the inner product, so it is unitary. For each J in X the form −ψ is a Riemann form on Λ for the complex structure J, and a choice of symplectic basis of the lattice is free up to the integer symplectic group (our own). The work is to match X with the symmetric matrices, and the criterion of Riemann for abelian varieties.

**Wikipedia:** [Siegel upper half-space](https://en.wikipedia.org/wiki/Siegel_upper_half-space). It says: “The symplectic group acts transitively on the Kähler structures, so the Siegel upper half-space as a homogeneous space is the orbit of a fixed Kähler structure modulo its isotropy”

**Sources:**

- [C. L. Siegel, Symplectic Geometry, Amer. J. Math. 65 (1943)](https://doi.org/10.2307/2371774)
- [C. Birkenhake and H. Lange, Complex Abelian Varieties, second edition, Grundlehren der mathematischen Wissenschaften 302, Springer, 2004](https://doi.org/10.1007/978-3-662-06307-1)

### Borel embedding puts Siegel space openly inside its compact dual

**Remember:** Mapping J to its i-eigenspace embeds Siegel space openly in its compact dual, making Sp act holomorphically.

*True by definition. Confidence: medium.* Rank \#11791. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 14M15, 32M10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let ψ be a symplectic form on a real vector space V of dimension 2g. Let X be the set of linear maps J with J² = −1, ψ(Jx, Jy) = ψ(x, y) and ψ(x, Jx) &gt; 0 for x ≠ 0. This is the Siegel upper half-space, and for g = 1 it is the upper half-plane. Let V<sub>ℂ</sub> = V ⊗ ℂ and let L<sub>J</sub> be the subspace of V<sub>ℂ</sub> on which J acts as i. It has dimension g, and ψ vanishes on it. A subspace of V<sub>ℂ</sub> with these two properties is called Lagrangian. The compact dual of X is the set of all Lagrangian subspaces of V<sub>ℂ</sub>. It is a compact complex manifold. The Borel embedding sends J to L<sub>J</sub>. For g = 1 the compact dual is the projective line.

**Problem.** The Borel embedding is one-to-one, and its image is an open subset of the compact dual. It commutes with the action of the symplectic group Sp(ψ). So X is a complex manifold on which Sp(ψ) acts by holomorphic maps. For g = 1 and ψ(x, y) = x₁y₂ − x₂y₁, the image is the upper half-plane inside the projective line, and the action is the map that sends τ to (aτ + b)/(cτ + d).

**How the definition helps.** The complex symplectic group acts on the compact dual by polynomial maps, which are holomorphic, and the subspace for gJg⁻¹ is g(L<sub>J</sub>). So the action on X is holomorphic by definition, once the image is open. The map is one-to-one because V<sub>ℂ</sub> is the direct sum of L<sub>J</sub> and its conjugate, and J is i on the first and −i on the second. The image is the set of Lagrangian subspaces on which the Hermitian form −iψ(x, x̄) is positive definite, and this condition is open (our own check). With matrices one must check by hand that (AZ + B)(CZ + D)⁻¹ is defined, symmetric and has positive definite imaginary part (our own). For a general Hermitian symmetric domain, the work is the theorem of Borel that the domain is an open subset of a compact complex manifold on which the complex group acts.

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “the natural map from H\*/K to G/P is only an inclusion onto an open subset. This inclusion is called the Borel embedding after Armand Borel.”

**Sources:**

- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)
- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, Proc. Sympos. Pure Math. 33, part 2, Amer. Math. Soc., 1979](https://doi.org/10.1090/pspum/033.2/546620)

### Compact connected complex Lie groups must be tori

**Remember:** Holomorphic group operations force the adjoint map on a compact connected complex Lie group to be constant.

*True by definition.* Rank \#9649. MSC 32M05 (Complex Lie groups, group actions on complex spaces), 32M10. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complex Lie group is a complex manifold equipped with a group structure whose map (x, y) ↦ xy⁻¹ is holomorphic.

**Problem.** Every compact connected complex Lie group is commutative, and is therefore biholomorphic to a complex torus ℂⁿ/Λ.

**How the definition helps.** Because conjugation is holomorphic, the adjoint representation sends the compact connected group holomorphically into the affine matrix space End(𝔤) (our own). By the maximum modulus principle, every holomorphic function on a compact connected complex manifold is constant, so Ad is trivial and the group is abelian (our own).

**Wikipedia:** [Complex Lie group](https://en.wikipedia.org/wiki/Complex_Lie_group). It says: “a complex Lie group is a Lie group over the complex numbers; i.e., it is a complex-analytic manifold that is also a group in such a way G × G → G, (x, y) ↦ xy⁻¹ is holomorphic. ... A connected compact complex Lie group is precisely a complex torus”

**Sources:**

- Daniel Huybrechts, Complex Geometry: An Introduction (2005)

### Pointwise involutions force symmetric spaces to be Kähler

**Remember:** An isometric holomorphic involution fixing p negates tangent vectors, forcing the 3-form dω to vanish.

*True by definition.* Rank \#9145. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 53C35, 53C55. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hermitian manifold is a complex manifold M with an inner product g on each tangent space that varies smoothly and that multiplication by i, written J, preserves. Its 2-form is ω(u, v) = g(Ju, v). The manifold is Kähler if dω = 0. A Hermitian symmetric space is a connected Hermitian manifold in which every point p is an isolated fixed point of a symmetry s<sub>p</sub>: a holomorphic map from M to M that preserves g and has s<sub>p</sub>∘s<sub>p</sub> equal to the identity. Examples are ℂ with s<sub>p</sub>(z) = 2p − z, the Riemann sphere, and the upper half-plane with the metric (dx² + dy²)/y² and the symmetry −1/z at the point i.

**Problem.** Every Hermitian symmetric space is a Kähler manifold.

**How the definition helps.** The symmetry s<sub>p</sub> is holomorphic and preserves g, so it preserves ω and also the 3-form dω. The derivative of s<sub>p</sub> at p is −1, so s<sub>p</sub> multiplies every 3-form at p by (−1)³ = −1. So dω at p equals its own negative, and dω = 0 at every point p (our own proof). The derivative is −1 for this reason: it is a linear map A with A² = 1 that preserves g, and if Av = v for some v ≠ 0, then s<sub>p</sub> fixes the geodesic through p in the direction v, so p is not an isolated fixed point (our own). For a general Hermitian manifold, dω = 0 is a differential equation that one must check. It can fail even when a group of holomorphic maps that preserve g acts transitively, as on a Hopf surface (our own).

**Wikipedia:** [Hermitian symmetric space](https://en.wikipedia.org/wiki/Hermitian_symmetric_space). It says: “Every Hermitian symmetric space is a Kähler manifold.”

**Sources:**

- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)

### Riemann bilinear relations certify when a complex torus is projective

**Remember:** Demanding an alternating integral form E on Λ with E(i·,·) symmetric positive definite embeds ℂⁿ/Λ into ℙᴺ.

*Rules out counterexamples.* Rank \#1098. MSC 32N05 (General theory of automorphic functions of several complex variables), 14K05, 32Q40. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A polarization on a complex torus V/Λ is an alternating bilinear form E: Λ × Λ → ℤ whose ℝ-linear extension satisfies E(ix, iy) = E(x, y) and E(ix, x) &gt; 0 for all nonzero x ∈ V (the Riemann bilinear relations).

**Problem.** A complex torus V/Λ admits a holomorphic embedding into complex projective space (making it an abelian variety) if and only if it admits a Riemann polarization.

**How the definition helps.** The two Riemann conditions translate word-for-word into H(x, y) = E(ix, y) + iE(x, y) being a positive-definite Hermitian form with integral imaginary part, giving an Appell–Humbert positive line bundle directly (our own). The projective embedding then follows from Lefschetz's theorem on level-3 theta functions or Kodaira embedding (our own).

**Wikipedia:** [Complex torus](https://en.wikipedia.org/wiki/Complex_torus). It says: “All such complex structures can be obtained as follows: take a lattice Λ in a vector space V isomorphic to Cn considered as real vector space; then the quotient group V/Λ is a compact complex manifold. For n &gt; 1 Bernhard Riemann found necessary and sufficient conditions for a complex torus to be an algebraic variety; those that are varieties can be embedded into complex projective space, and are the abelian varieties.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)
- Birkenhake &amp; Lange, Complex Abelian Varieties (2004)

### Appell–Humbert Hermitian pairs classify all torus line bundles

**Remember:** Pairing a Hermitian form H (integral Im H on Λ) with a semicharacter α classifies every line bundle on ℂⁿ/Λ.

*Makes the theorem clean to state or prove.* Rank \#7184. MSC 32N05 (General theory of automorphic functions of several complex variables), 14K05, 32L05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An Appell–Humbert datum on a complex torus V/Λ consists of a Hermitian form H on V whose imaginary part E = Im H takes integer values on Λ × Λ, together with a semicharacter α: Λ → U(1) satisfying α(λ + μ) = α(λ)α(μ) exp(iπ E(λ, μ)).

**Problem.** By the Appell–Humbert theorem, the group of Appell–Humbert data (H, α) is canonically isomorphic to the Picard group Pic(V/Λ) of all holomorphic line bundles on the complex torus.

**How the definition helps.** Each pair (H, α) writes down an explicit canonical factor of automorphy e<sub>H</sub>,α(λ, z) = α(λ) exp(π H(z, λ) + ½π H(λ, λ)) whose curvature is constant, turning every abstract line bundle into explicit theta-function multipliers (our own). The hard work uses cohomology of lattices and harmonic (1,1)-forms to show every bundle admits a constant-curvature representative (our own).

**Wikipedia:** [Appell–Humbert theorem](https://en.wikipedia.org/wiki/Appell%E2%80%93Humbert_theorem). It says: “In mathematics, the Appell–Humbert theorem describes the line bundles on a complex torus or complex abelian variety. It was proved for 2-dimensional tori by Appell (1891) and Humbert (1893), and in general by Lefschetz (1921)”

**Sources:**

- Birkenhake &amp; Lange, Complex Abelian Varieties (2004)
- Mumford, Abelian Varieties (1970)

### Siegel modular varieties realize moduli of principally polarized abelian varieties

**Remember:** Quotienting Siegel upper half-space ℍ<sub>g</sub> by Sp<sub>2g</sub>(ℤ) identifies period matrices with polarized abelian varieties.

*True by definition.* Rank \#2743. MSC 32N15 (Automorphic functions in symmetric domains), 14K10, 32G20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Siegel modular variety 𝒜<sub>g</sub> = Sp<sub>2g</sub>(ℤ)\\ℍ<sub>g</sub> is the quotient of the Siegel upper half-space of symmetric g × g matrices with positive-definite imaginary part by the integral symplectic group.

**Problem.** Points of 𝒜<sub>g</sub> correspond bijectively to isomorphism classes of g-dimensional principally polarized complex abelian varieties, equipping their coarse moduli space with a canonical quasi-projective structure.

**How the definition helps.** Choosing a symplectic lattice basis puts every principally polarized abelian variety's period matrix into ℍ<sub>g</sub>, and changing symplectic basis acts precisely by Sp<sub>2g</sub>(ℤ), making the quotient the moduli space by definition (our own). Proving 𝒜<sub>g</sub> is quasi-projective uses the Baily–Borel compactification by Siegel modular forms (our own).

**Wikipedia:** [Siegel modular variety](https://en.wikipedia.org/wiki/Siegel_modular_variety). It says: “In mathematics, a Siegel modular variety or Siegel moduli space is an algebraic variety that parametrizes certain types of abelian varieties of a fixed dimension. More precisely, Siegel modular varieties are the moduli spaces of principally polarized abelian varieties of a fixed dimension.”

**Sources:**

- Faltings &amp; Chai, Degeneration of Abelian Varieties (1990)

### Cocycle automorphic factors turn modular weights into line bundles

**Remember:** Enforcing the 1-cocycle law j(γ₁γ₂,z) = j(γ₁,γ₂z)j(γ₂,z) turns automorphic forms into sections of a line bundle on Γ\\D.

*True by definition.* Rank \#8989. MSC 32N05 (General theory of automorphic functions of several complex variables), 32L05. arXiv math.NT, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A factor of automorphy for a group Γ acting on a complex manifold D is a nowhere-zero holomorphic map j: Γ × D → ℂ\* obeying the cocycle identity j(γ₁γ₂, z) = j(γ₁, γ₂z) j(γ₂, z), such as a power of the Jacobian determinant.

**Problem.** Every factor of automorphy defines a holomorphic line bundle L<sub>j</sub> = (D × ℂ)/Γ over Γ\\D (when Γ acts freely) whose global holomorphic sections are precisely the automorphic forms satisfying f(γz) = j(γ, z) f(z).

**How the definition helps.** The cocycle identity is literally the condition that (z, v) ↦ (γz, j(γ, z)v) defines a group action on D × ℂ, so equivariant functions become line-bundle sections by definition (our own). Proving finite-dimensionality and Riemann–Roch dimension formulas then falls to bundle cohomology on the compactified quotient (our own).

**Wikipedia:** [Automorphic factor](https://en.wikipedia.org/wiki/Automorphic_factor). It says: “In mathematics, an automorphic factor is a certain type of analytic function, defined on subgroups of SL(2,R), appearing in the theory of modular forms. The general case, for general groups, is reviewed in the article 'factor of automorphy'.”

**Sources:**

- Baily, Introductory Lectures on Automorphic Forms (1973)

### Jacobian-weighted Poincaré series construct automorphic forms directly

**Remember:** Averaging H(γz)(J\_γ(z))<sup>k</sup> over Γ builds weight-k automorphic forms automatically whenever the series converges.

*True by definition.* Rank \#10783. MSC 32N10 (Automorphic forms in several complex variables), 32N15. arXiv math.CV, math.NT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Given a discrete group Γ acting on a bounded complex domain D and a bounded holomorphic seed function H, the Poincaré series of weight k is θ<sub>k</sub>(z) = ∑<sub>γ ∈ Γ</sub> H(γz) (J\_γ(z))<sup>k</sup>, where J\_γ is the complex Jacobian determinant of γ.

**Problem.** For every integer k ≥ 2 on a bounded domain D, the Poincaré series converges absolutely and uniformly on compact subsets to an automorphic form of weight k, and sufficiently high-weight Poincaré series separate points and tangents of Γ\\D.

**How the definition helps.** By the chain rule J<sub>γg</sub>(z) = J\_γ(gz) J<sub>g</sub>(z), shifting z to gz merely reindexes the sum and pulls out (J<sub>g</sub>(z))⁻ᵏ, making the automorphic transformation law true by definition (our own). The hard work is bounding the Bergman-volume integral of \|J\_γ\|² to prove convergence and nonvanishing for large k (our own).

**Wikipedia:** [Poincaré series (modular form)](https://en.wikipedia.org/wiki/Poincar%C3%A9_series_%28modular_form%29). It says: “To this end, a Poincaré series is a series of the form θk(z)=∑γ∈Γ∗(Jγ(z))kH(γ(z)) where Jγ is the Jacobian determinant of the group element γ, and the asterisk denotes that the summation takes place only over coset representatives yielding distinct terms in the series.”

**Sources:**

- Baily &amp; Borel, Compactification of arithmetic quotients of bounded symmetric domains (1966)

### Hilbert modular forms obey Koecher holomorphicity at cusps automatically

**Remember:** Transforming on ℍᵐ under SL₂(𝒪<sub>K</sub>) forces totally positive Fourier exponents, making cusp boundedness automatic for m ≥ 2.

*True by definition.* Rank \#10051. MSC 32N10 (Automorphic forms in several complex variables), 11F41. arXiv math.NT, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a totally real number field K of degree m ≥ 2 with ring of integers 𝒪<sub>K</sub>, a Hilbert modular form of weight k is a holomorphic function on ℍᵐ transforming under SL₂(𝒪<sub>K</sub>) via the product of factors (c<sub>j</sub> z<sub>j</sub> + d<sub>j</sub>)<sup>k<sub>j</sub></sup> over all real embeddings.

**Problem.** By Götzky–Koecher's principle, every holomorphic function on ℍᵐ (m ≥ 2) satisfying the Hilbert modular transformation law automatically has Fourier coefficients supported on totally positive dual lattice elements and stays bounded at every cusp.

**How the definition helps.** Invariance under the infinite group of totally positive units of 𝒪<sub>K</sub> maps any non-totally-positive Fourier index into an infinite orbit of arbitrarily large negative exponential terms, violating convergence immediately (our own). Proving finite-dimensionality and constructing cusp resolutions uses toroidal compactifications of Hilbert modular varieties (our own).

**Wikipedia:** [Hilbert modular form](https://en.wikipedia.org/wiki/Hilbert_modular_form). It says: “In mathematics, a Hilbert modular form is a generalization of modular forms to functions of two or more variables. It is a (complex) analytic function on the m-fold product of upper half-planes ℋ satisfying a certain kind of functional equation.”

**Sources:**

- van der Geer, Hilbert Modular Surfaces (1988)

### Quotient invariance defines automorphic functions as fields on Γ\\D

**Remember:** Requiring meromorphic invariance f(γz) = f(z) makes automorphic functions the function field of the quotient Γ\\D.

*True by definition.* Rank \#6734. MSC 32N05 (General theory of automorphic functions of several complex variables), 11F03. arXiv math.CV, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An automorphic function for a discrete group Γ acting holomorphically on a complex domain D ⊂ ℂⁿ is a meromorphic function on D satisfying f(γz) = f(z) for all γ ∈ Γ (with meromorphicity at cusps).

**Problem.** By Siegel's theorem, the field of automorphic functions for a cocompact or arithmetic discrete group on an n-dimensional bounded symmetric domain is a finitely generated algebraic function field of transcendence degree n.

**How the definition helps.** Defining automorphic functions by strict Γ-invariance identifies them with meromorphic functions on the quotient complex space Γ\\D, turning ratios of equal-weight automorphic forms into algebraic coordinates (our own). The hard work is Siegel's Schwarz-lemma estimate bounding the transcendence degree and proving algebraic dependence of any n+1 functions (our own).

**Wikipedia:** [Automorphic function](https://en.wikipedia.org/wiki/Automorphic_function). It says: “In mathematics, an automorphic function is a function on a space that is invariant under the action of some group; in other words, it is a function on the quotient space. Often, the space is a complex manifold and the group is a discrete group.”

**Sources:**

- Siegel, Meromorphe Funktionen auf kompakten analytischen Mannigfaltigkeiten (1955)

### Riemann theta functions supply explicit torus sections

**Remember:** Summing exp(πi nᵀτn + 2πi nᵀz) over ℤᵍ produces quasi-periodic entire functions encoding line bundles on tori.

*Makes the theorem clean to state or prove.* Rank \#3908. MSC 32N05 (General theory of automorphic functions of several complex variables), 14K25. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For z ∈ ℂᵍ and a period matrix τ in the Siegel upper half-space ℍ<sub>g</sub> (symmetric g × g matrices with positive definite imaginary part), the Riemann theta function is θ(z, τ) = ∑<sub>n ∈ ℤᵍ</sub> exp(πi nᵀτn + 2πi nᵀz).

**Problem.** The Riemann theta series converges absolutely and uniformly on compact subsets of ℂᵍ × ℍ<sub>g</sub>, and its quasi-periodicity under ℤᵍ + τℤᵍ yields explicit meromorphic functions and projective embeddings for principally polarized complex tori.

**How the definition helps.** Positive definiteness of Im(τ) makes the quadratic exponent decay like a Gaussian in n, guaranteeing rapid convergence everywhere (our own). Completing the square under lattice shifts z ↦ z + τm multiplies θ by an explicit exponential factor of automorphy, realizing it directly as a holomorphic section of the principal polarization line bundle (our own).

**Wikipedia:** [Theta function](https://en.wikipedia.org/wiki/Theta_function). It says: “The Riemann theta converges absolutely and uniformly on compact subsets of ℂⁿ × ℍₙ. ... Abstractly, this quasiperiodicity comes from the cohomology class of a line bundle on a complex torus”

**Sources:**

- David Mumford, Tata Lectures on Theta I (1983)

### Siegel modular forms satisfy Koecher boundedness automatically

**Remember:** Symplectic automorphy on Siegel space ℍ<sub>g</sub> for g ≥ 2 forces Fourier positivity at cusps without extra hypotheses.

*Makes the theorem clean to state or prove.* Rank \#7544. MSC 32N10 (Automorphic forms in several complex variables), 32N15. arXiv math.NT, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Siegel modular form of degree g ≥ 2 and weight k is a holomorphic function f on the Siegel upper half-space ℍ<sub>g</sub> satisfying f((AZ + B)(CZ + D)⁻¹) = det(CZ + D)<sup>k</sup> f(Z) for all matrices in Sp(2g, ℤ).

**Problem.** Koecher's principle: for degree g ≥ 2, every holomorphic function satisfying the Siegel automorphy law is automatically bounded as Im(Z) → ∞, so no cusp-holomorphicity condition is needed.

**How the definition helps.** Translation invariance gives a Fourier expansion over symmetric half-integral matrices T, while GL(g, ℤ) symmetry preserves the set of nonzero coefficients (our own). For g ≥ 2, any non-positive-semidefinite T would have infinitely many GL(g, ℤ)-conjugates violating convergence, forcing all such coefficients to vanish automatically (our own).

**Wikipedia:** [Siegel modular form](https://en.wikipedia.org/wiki/Siegel_modular_form). It says: “In the case that g=1, we further require that f be holomorphic "at infinity". This assumption is not necessary for g&gt;1 due to the Koecher principle ... if f is a Siegel modular form of weight ρ, level 1, and degree g&gt;1, then f is bounded on subsets of ℋ<sub>g</sub>”

**Sources:**

- Max Koecher, Zur Theorie der Modulformen n-ten Grades I (1954)
- Eberhard Freitag, Siegelsche Modulfunktionen (1983)

### Binomial Mahler expansions characterize all continuous p-adic functions

**Remember:** Expanding f: ℤ<sub>p</sub> → ℚ<sub>p</sub> in integer-valued binomial polynomials C(x,n) equates continuity directly to a<sub>n</sub> → 0.

*Makes the theorem clean to state or prove.* Rank \#7864. MSC 32P05 (Non-Archimedean analysis), 11S80, 46S10. arXiv math.NT, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Mahler expansion of a function f: ℤ<sub>p</sub> → ℚ<sub>p</sub> is the series ∑<sub>n ≥ 0</sub> a<sub>n</sub> C(x, n) in the binomial polynomials C(x, n) = x(x−1)⋯(x−n+1)/n!, where a<sub>n</sub> = (Δⁿf)(0) is the nth forward difference at 0.

**Problem.** By Mahler's theorem, a function f: ℤ<sub>p</sub> → ℚ<sub>p</sub> is continuous if and only if its forward-difference coefficients a<sub>n</sub> tend to 0, in which case the Mahler series converges uniformly to f with ‖f‖<sub>∞</sub> = sup \|a<sub>n</sub>\|.

**How the definition helps.** Because C(x, n) maps ℤ<sub>p</sub> into ℤ<sub>p</sub>, any null sequence a<sub>n</sub> → 0 gives uniform ultrametric convergence immediately; conversely, finite differences modulo p<sup>k</sup> annihilate periodic approximations, forcing a<sub>n</sub> → 0 (our own). Extending the criterion to analytic and locally analytic functions requires measuring exponential decay rates of \|a<sub>n</sub>\| (our own).

**Wikipedia:** [Mahler's theorem](https://en.wikipedia.org/wiki/Mahler%27s_theorem). It says: “In mathematics, Mahler's theorem, introduced by Kurt Mahler (1958), expresses any continuous p-adic function as an infinite series of certain special polynomials. This series is referred to as a Mahler series or Mahler expansion, or as Mahler's expansion.”

**Sources:**

- Mahler, An interpolation series for continuous functions of a p-adic variable (1958)
- Robert, A Course in p-adic Analysis (2000)

### Krasner's lemma makes algebraic extensions stable under small perturbations

**Remember:** Keeping β strictly closer to α than all conjugates of α forces every K(β)-automorphism to fix α, so K(α) ⊂ K(β).

*Rules out counterexamples.* Rank \#6043. MSC 32P05 (Non-Archimedean analysis), 11S15. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a complete non-Archimedean valued field K with algebraic closure K̄, an element β lies in the Krasner disc of a separable element α if \|β − α\| &lt; \|σ(α) − α\| for every K-conjugate σ(α) ≠ α.

**Problem.** By Krasner's lemma, if β lies strictly closer to a separable element α than every other conjugate of α, then α ∈ K(β); consequently, polynomials sufficiently close to an irreducible polynomial generate the exact same extension.

**How the definition helps.** Because Galois automorphisms over complete K are isometries, any σ fixing β satisfies \|σ(α) − α\| ≤ max(\|σ(α) − β\|, \|β − α\|) = \|β − α\|, which contradicts the hypothesis unless σ(α) = α (our own). The hard work is proving uniqueness of the valuation extension to finite extensions of complete fields so Galois acts isometrically (our own).

**Wikipedia:** [Krasner's lemma](https://en.wikipedia.org/wiki/Krasner%27s_lemma). It says: “In number theory, more specifically in p-adic analysis, Krasner's lemma is a basic result relating the topology of a complete non-archimedean field to its algebraic extensions.”

**Sources:**

- Robert, A Course in p-adic Analysis (2000)

### Restricted power series make non-Archimedean polydisc algebras Noetherian

**Remember:** Requiring power-series coefficients to vanish at infinity gives Weierstrass division, making Tate algebras Noetherian UFDs.

*True by definition.* Rank \#9728. MSC 32P05 (Non-Archimedean analysis), 13J07, 37P10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ring of restricted power series (Tate algebra) T<sub>n</sub> = K⟨x₁, …, x<sub>n</sub>⟩ over a complete non-Archimedean field K consists of formal power series ∑ a\_ν x<sup>ν</sup> whose coefficients \|a\_ν\| → 0 as \|ν\| → ∞.

**Problem.** Every Tate algebra T<sub>n</sub> satisfies Weierstrass division and preparation, making it a Noetherian unique factorization domain whose quotients (affinoid algebras) form the local rings of rigid analytic geometry.

**How the definition helps.** Decay \|a\_ν\| → 0 guarantees that only finitely many terms attain the maximum norm, so a shear change of variables makes the highest-norm term a pure power of x<sub>n</sub> and runs Euclidean-style Weierstrass division (our own). Deductive Noetherianity and Nullstellensatz then follow by induction on n just as for polynomial rings (our own).

**Wikipedia:** [Restricted power series](https://en.wikipedia.org/wiki/Restricted_power_series). It says: “In algebra, the ring of restricted power series is the subring of a formal power series ring that consists of power series whose coefficients approach zero as degree goes to infinity. Over a non-archimedean complete field, the ring is also called a Tate algebra.”

**Sources:**

- Bosch, Güntzer &amp; Remmert, Non-Archimedean Analysis (1984)

### Max-coefficient Gauss norms make Tate algebras domains

**Remember:** Taking the largest coefficient absolute value makes the Gauss norm multiplicative on Tate algebras.

*True by definition.* Rank \#11901. MSC 32P05 (Non-Archimedean analysis), 12J25, 13J07. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let K be a field that is complete for a nontrivial absolute value with \|a + b\| ≤ max(\|a\|, \|b\|). The Tate algebra K⟨T<sub>1</sub>, …, T<sub>n</sub>⟩ is the ring of power series ∑ a<sub>α</sub> T<sup>α</sup> whose coefficients tend to 0. The Gauss norm of such a series f is ‖f‖ = max<sub>α</sub> \|a<sub>α</sub>\|, the largest absolute value of a coefficient.

**Problem.** The Gauss norm is multiplicative: ‖fg‖ = ‖f‖‖g‖ for all f and g in the Tate algebra. So the Tate algebra is an integral domain. In one variable, the Gauss norm is a point of the adic closed unit disc Spa(K⟨T⟩, 𝒪<sub>K</sub>⟨T⟩), the space of continuous valuations on K⟨T⟩ that are at most 1 on power series with coefficients of absolute value at most 1.

**How the definition helps.** The norm is the absolute value of one coefficient. So one can divide f and g by constants and assume ‖f‖ = ‖g‖ = 1. Then f and g have coefficients in the ring 𝒪<sub>K</sub> of elements with \|a\| ≤ 1, and norm 1 means exactly that the series is not zero modulo the ideal of elements with \|a\| &lt; 1. Modulo this ideal, f and g are nonzero polynomials over the residue field, because only finitely many coefficients have absolute value 1. Their product is nonzero, so ‖fg‖ = 1 (our own argument; the text only states the result). Another definition takes the supremum of \|f(y)\| over the unit disc of an algebraic closure of K. It gives the same norm, but multiplicativity is not visible from it (our own remark). That the Gauss norm is a point of the disc is then a check of the conditions (our own remark). The work went into the fact that a polynomial ring over a field is an integral domain.

**Wikipedia:** [Restricted power series](https://en.wikipedia.org/wiki/Restricted_power_series). It says: “Define the Gauss norm of f = ∑ a<sub>α</sub> ξ<sup>α</sup> in T<sub>n</sub> by ‖f‖ = max<sub>α</sub> \|a<sub>α</sub>\|.”

**Paper or page:** [Lemma 5.2.7](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “For each x ∈ Spa(A, A<sup>+</sup>), the norm on K(x)⟨T⟩ is the Gauss norm, and it is multiplicative.”

**Sources:**

- [S. Bosch, U. Güntzer and R. Remmert, Non-Archimedean Analysis, Grundlehren der mathematischen Wissenschaften 261, Springer, 1984](https://doi.org/10.1007/978-3-642-52229-1)
- [J. Tate, Rigid analytic spaces, Invent. Math. 12 (1971)](https://doi.org/10.1007/BF01403307)

### Closed Kähler forms equate Laplacians and split Hodge

**Remember:** Requiring the Hermitian 2-form to be closed equates all Laplacians and splits cohomology by (p,q)-type.

*Makes the theorem clean to state or prove.* Rank \#238. MSC 32Q15 (Kähler manifolds), 53C55, 58A14. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Kähler manifold is a complex manifold with a Hermitian metric whose associated 2-form ω is closed. Equivalently, the complex structure is parallel for the Levi-Civita connection of the metric.

**Problem.** On a compact Kähler manifold, the r-th cohomology group with complex coefficients is the direct sum of the Dolbeault groups of type (p, q) with p + q = r. The Dolbeault group of type (p, q) is the ∂̄-closed (p,q)-forms modulo the ∂̄-exact ones.

**How the definition helps.** The Kähler identities make the de Rham Laplacian twice each Dolbeault Laplacian, so a form is harmonic exactly when each (p,q) part is. Hodge theory gives each class one harmonic representative, so the splitting passes to cohomology. The Hopf surface S¹ × S³ has first Betti number one, but every closed 1-form of pure type on it is zero (our own example). So its harmonic 1-forms do not split by type (our own).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “If X is Kähler, the Kähler identities imply these Laplacians are all the same up to a constant”

**Sources:**

- [E. Kähler, Über eine bemerkenswerte Hermitesche Metrik, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 9 (1933) 173–186](https://doi.org/10.1007/BF02940642)

### Stein acyclicity makes global sections exact

**Remember:** Vanishing positive coherent cohomology makes global sections exact and lifts sections from subvarieties.

*True by definition.* Rank \#1990. MSC 32Q28 (Stein manifolds), 32C35. arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The cohomological definition calls a complex manifold Stein when every coherent analytic sheaf, one locally given by finitely presented modules over holomorphic functions, has zero cohomology in all positive degrees.

**Problem.** On a Stein manifold, every short exact sequence of coherent analytic sheaves stays exact on global sections. In particular, every global section of the quotient lifts to the middle sheaf.

**How the definition helps.** In the long exact sequence, the obstruction to lifting a global section of the quotient lies in H¹ of the kernel, which this definition makes zero (our own). Cartan’s Theorem B and its converse show that this agrees with the definition by a closed holomorphic embedding in ℂᴺ.

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the positive-degree abelian sheaf cohomology with values in any analytic coherent sheaf on any Stein manifold vanishes”

**Wikipedia:** [Cartan's theorems A and B](https://en.wikipedia.org/wiki/Cartan%27s_theorems_A_and_B). It says: “then X is Stein (resp. affine)”

**Sources:** none listed.

### Hodge metrics characterize projective complex manifolds

**Remember:** Requiring the Kähler 2-form to have integral periods yields an ample line bundle for Kodaira embedding.

*Rules out counterexamples.* Rank \#3396. MSC 32Q40 (Embedding theorems for complex manifolds), 32J27. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Hodge metric is a Kähler metric whose Kähler form, the closed positive two-form of the metric, has integer integrals over every integral two-cycle.

**Problem.** A compact complex manifold embeds holomorphically into projective space exactly when it admits a Hodge metric.

**How the definition helps.** Integrality lets the Kähler form represent the first Chern class of a holomorphic line bundle, which is then positive (our own). Kodaira’s embedding theorem shows that sections of a high power of this positive bundle embed the manifold in projective space. Conversely, pulling back the normalized Kähler form of projective space gives a Hodge metric (our own). A generic complex torus of dimension at least two is Kähler but has no positive integral class, so it is not projective (our own).

**nLab:** [Hodge manifold](https://ncatlab.org/nlab/show/Hodge+manifold). It says: “A Hodge manifold is a Kähler manifold whose canonical differential 2-form is integral.”

**Wikipedia:** [Kodaira embedding theorem](https://en.wikipedia.org/wiki/Kodaira_embedding_theorem). It says: “there is a complex-analytic embedding of M into complex projective space of some high enough dimension N.”

**Sources:**

- [Kodaira, On Kähler Varieties of Restricted Type (1954)](https://doi.org/10.2307/1969701)

### Triple compatibility of complex, metric, and symplectic data defines Kähler geometry

**Remember:** Requiring compatible g, J, and closed ω forces ∇J = 0 and gives local Kähler potentials ω = i∂∂̄u.

*True by definition.* Rank \#419. MSC 32Q15 (Kähler manifolds), 53C55, 51H25. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Kähler manifold is a smooth manifold equipped with mutually compatible complex structure J, Riemannian metric g, and closed symplectic 2-form ω(u, v) = g(Ju, v).

**Problem.** Every smooth complex projective submanifold is Kähler (inheriting the Fubini–Study form), and locally every Kähler metric reduces to the complex Hessian g<sub>j k̄</sub> = ∂<sub>j</sub> ∂<sub>k̄</sub> u of a single real scalar Kähler potential u.

**How the definition helps.** Requiring both integrability of J and closedness dω = 0 forces the Levi-Civita connection to preserve J (holonomy inside U(n)), and the local ∂∂̄-lemma writes any closed real (1,1)-form as i∂∂̄u (our own). The hard work is deriving global topological consequences like Hodge decomposition and hard Lefschetz from this local rigidity (our own).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “In mathematics and especially differential geometry, a Kähler manifold is a manifold with three mutually compatible structures: a complex structure, a Riemannian structure, and a symplectic structure. Every smooth complex projective variety is a Kähler manifold. Hodge theory is a central part of algebraic geometry, proved using Kähler metrics.”

**Sources:**

- Weil, Introduction à l'étude des variétés kählériennes (1958)
- Huybrechts, Complex Geometry: An Introduction (2005)

### Compatibility makes J-curve energy equal symplectic area

**Remember:** When ω(v, Jw) is a Riemannian metric, every closed J-curve has energy ω(A), giving Gromov compactness bounds.

*True by definition.* Rank \#5692. MSC 32Q65 (Pseudoholomorphic curves), 53D45. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An almost complex structure J squares to −1 on each tangent space. It is compatible with ω when g(v,w) = ω(v,Jw) is a Riemannian metric. A J-holomorphic curve is a map u from a Riemann surface with complex linear differential, and its energy is ½∫\|du\|² in g.

**Problem.** If J is compatible with ω, every closed J-holomorphic curve in the homology class A has energy ω(A). So all such curves in one class share one energy bound, the main hypothesis of Gromov's compactness theorem.

**How the definition helps.** For every map, half of \|du\|² equals u\*ω plus the square of the part of du that is not complex linear (our own). On a J-curve that part vanishes, so the energy is ∫u\*ω, the pairing of \[ω\] with A. Without a taming form, curves in one class need not have bounded energy (our own).

**Wikipedia:** [Gromov's compactness theorem (topology)](https://en.wikipedia.org/wiki/Gromov%27s_compactness_theorem_%28topology%29). It says: “the energy of such a pseudoholomorphic curve is given by the integral of the target symplectic form over the curve, and thus by evaluating the cohomology class of that symplectic form on the homology class of the curve.”

**Paper or page:** [A proof of Gromov's non-squeezing theorem](https://arxiv.org/abs/2412.18462v1). It says: “Let u:S→X be J-holomorphic, then E(u)=∫<sub>S</sub> u\*ω=∫<sub>S</sub> ‖du‖²\_μ vol<sub>h</sub>. In particular, E(u)≥0 and the equality holds if and only if u is constant.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)
- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Closed Kähler forms yield the ∂∂̄-lemma on compact manifolds

**Remember:** Closing the Kähler two-form equates ∂ and ∂̄ Laplacians, so every exact pure-type form is globally ∂∂̄u.

*Rules out counterexamples. Confidence: medium.* Rank \#6158. MSC 32Q15 (Kähler manifolds). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Hermitian metric on a complex manifold is Kähler when its associated real two-form is closed.

**Problem.** On a compact Kähler manifold, every exact differential form of pure type equals ∂∂̄u for some form u. Here ∂ and ∂̄ are the two parts of exterior differentiation in complex coordinates.

**How the definition helps.** The Kähler condition makes the Laplacians of d, ∂ and ∂̄ agree up to a factor 2, so one set of harmonic forms serves all three (our own). With one harmonic theory, Hodge theory writes every exact pure-type form as ∂∂̄u. On the Hopf surface, ℂ² ∖ {0} modulo z \~ 2z, the nonzero form i∂∂̄log\|z\|² is exact because ∂̄log\|z\|² descends (our own counterexample). A global potential would be plurisubharmonic on a compact manifold, hence constant by the maximum principle (our own).

**Wikipedia:** [Bott–Chern cohomology](https://en.wikipedia.org/wiki/Bott%E2%80%93Chern_cohomology). It says: “are closely connected with the ∂∂̄-lemma.”

**Sources:** none listed.

### Kodaira dimension stratifies complex manifolds by canonical plurigenera growth

**Remember:** Measuring the polynomial growth rate of plurigenera h⁰(X, K<sub>X</sub><sup>⊗m</sup>) gives a bimeromorphic invariant κ(X) ∈ {−∞,0,…,n}.

*Makes the theorem clean to state or prove.* Rank \#1885. MSC 32Q57 (Classification theorems for complex manifolds), 14E05, 32J18. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Kodaira dimension κ(X) of a compact complex n-manifold X is −∞ if all plurigenera P<sub>m</sub> = h⁰(X, K<sub>X</sub><sup>⊗m</sup>) vanish, and otherwise the maximal dimension of the images of X under the m-canonical maps φ<sub>\|mK<sub>X</sub>\|</sub> (so P<sub>m</sub> grows like m<sup>κ(X)</sup>).

**Problem.** The Kodaira dimension is a bimeromorphic invariant taking values in {−∞, 0, 1, …, n} that partitions compact complex manifolds into four qualitative regimes, culminating in the Enriques–Kodaira classification of surfaces.

**How the definition helps.** Because holomorphic top forms pull back across blowups without poles, every plurigenus P<sub>m</sub> is automatically bimeromorphic-invariant, making the growth rate κ(X) immune to birational modifications (our own). The hard work is Iitaka's fibration theorem realizing κ(X) ≥ 0 manifolds as fibrations whose general fibers have κ = 0 (our own).

**Wikipedia:** [Kodaira dimension](https://en.wikipedia.org/wiki/Kodaira_dimension). It says: “In algebraic geometry, the Kodaira dimension κ(X) measures the size of the canonical model of a projective variety X. Japanese mathematician Shigeru Iitaka extended it and defined the Kodaira dimension for higher dimensional varieties (under the name of canonical dimension), and later named it after Kunihiko Kodaira.”

**Sources:**

- Barth, Hulek, Peters &amp; Van de Ven, Compact Complex Surfaces (2004)

### Kähler Hodge symmetry forces odd-degree Betti numbers to be even

**Remember:** Conjugation pairs harmonic (p,q)- and (q,p)-forms on compact Kähler manifolds, forcing every odd Betti number even.

*Rules out counterexamples.* Rank \#1721. MSC 32Q15 (Kähler manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Hermitian metric on a complex manifold is Kähler when its imaginary part, a real two-form, is closed.

**Problem.** A Betti number is the dimension of a cohomology group with complex coefficients. On a compact Kähler manifold, each odd-degree Betti number is even.

**How the definition helps.** On a compact Kähler manifold, Hodge theory splits cohomology into types (p,q), and complex conjugation swaps the types (p,q) and (q,p). In odd degree p + q the types (p,q) and (q,p) are distinct, so conjugation pairs the summands in pairs of equal dimension. A compact Hopf surface has first Betti number one, so it has no Kähler metric (our own example).

**Wikipedia:** [Kähler manifold](https://en.wikipedia.org/wiki/K%C3%A4hler_manifold). It says: “A simple consequence of Hodge theory is that every odd Betti number b₂ₐ₊₁ of a compact Kähler manifold is even, by Hodge symmetry.”

**Sources:** none listed.

### Ample anticanonical bundles define Fano manifolds with bounded families

**Remember:** Requiring −K<sub>X</sub> ample makes c₁(X) &gt; 0, forcing Fano manifolds to be simply connected, rationally connected, and bounded.

*True by definition.* Rank \#4750. MSC 32Q10 (Positive curvature complex manifolds), 14J45. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Fano manifold is a compact complex manifold X whose anticanonical line bundle K<sub>X</sub>\* = det(T<sub>X</sub>) is ample (equivalently, c₁(X) is represented by a Kähler form).

**Problem.** Every smooth Fano manifold is projective, simply connected, and rationally connected, and smooth Fano n-folds fall into finitely many deformation families in each dimension n.

**How the definition helps.** Ampleness of −K<sub>X</sub> makes Kodaira vanishing kill H<sup>q</sup>(X, 𝒪<sub>X</sub>) for q &gt; 0 immediately (so χ(𝒪<sub>X</sub>) = 1) and supplies a positive-Ricci metric via Yau's theorem, forcing π₁ finite by Myers's theorem and trivial by χ(𝒪<sub>X</sub>) = 1 (our own). Boundedness in every dimension is the deep Kollár–Miyaoka–Mori rational-curve theorem (our own).

**Wikipedia:** [Fano variety](https://en.wikipedia.org/wiki/Fano_variety). It says: “Formally, a Fano variety is a complete variety X whose anticanonical bundle KX\* is ample. Recently techniques in differential geometry have been applied to the study of Fano varieties over the complex numbers, and success has been found in constructing moduli spaces of Fano varieties and proving the existence of Kähler–Einstein metrics on them through the study of K-stability.”

**Sources:**

- Kollár, Miyaoka &amp; Mori, Rational connectedness and boundedness of Fano manifolds (1992)

### Trivial canonical bundle and zero irregularity pinpoint K3 surfaces

**Remember:** Requiring K<sub>X</sub> ≅ 𝒪<sub>X</sub> and h¹(X,𝒪<sub>X</sub>) = 0 isolates K3 surfaces, which are all Kähler and belong to one diffeomorphism class.

*True by definition.* Rank \#1259. MSC 32Q57 (Classification theorems for complex manifolds), 14J28, 32Q25. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex K3 surface is a compact connected complex surface X with trivial canonical bundle K<sub>X</sub> ≅ 𝒪<sub>X</sub> and vanishing irregularity h¹(X, 𝒪<sub>X</sub>) = 0 (equivalently, simply connected with trivial K<sub>X</sub>).

**Problem.** Every complex K3 surface is Kähler (Siu's theorem), admits a Ricci-flat hyperkähler metric, is diffeomorphic to a smooth quartic in ℂℙ³, and is uniquely determined up to isomorphism by its Hodge period line (Torelli theorem).

**How the definition helps.** Triviality of K<sub>X</sub> supplies a nowhere-vanishing holomorphic 2-form while h¹(𝒪<sub>X</sub>) = 0 kills holomorphic 1-forms, pinning the Hodge diamond and lattice H²(X, ℤ) ≅ E₈(−1)² ⊕ U³ completely (our own). Proving every non-algebraic K3 surface is Kähler required Siu's deep deformation-to-Torelli argument (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “In mathematics, a complex analytic K3 surface is a compact connected complex manifold of dimension 2 with а trivial canonical bundle and irregularity zero. Together with two-dimensional compact complex tori, K3 surfaces are the Calabi–Yau manifolds (and also the hyperkähler manifolds) of dimension two.”

**Sources:**

- Siu, Every K3 surface is Kähler (1983)
- Huybrechts, Lectures on K3 Surfaces (2016)

### Negative Gaussian curvature makes holomorphic maps distance-decreasing

**Remember:** Bounding target Gaussian curvature below −1 makes Δ log u ≥ 2(u − 1), forcing every disc map to shrink Poincaré distance.

*Rules out counterexamples.* Rank \#6713. MSC 32Q05 (Negative curvature complex manifolds), 30C80, 32Q45. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hermitian metric σ on a Riemann surface (or complex manifold) has Gaussian (or holomorphic sectional) curvature bounded above by −1 if its curvature is everywhere at least as negative as the Poincaré metric on the unit disc.

**Problem.** By the Schwarz–Ahlfors–Pick theorem, every holomorphic map from the unit disc with Poincaré metric ρ into a surface with metric σ of curvature ≤ −1 satisfies σ(f(z₁), f(z₂)) ≤ ρ(z₁, z₂).

**How the definition helps.** Comparing the pulled-back metric f\*σ = u·ρ against ρ turns the curvature bound K\_σ ≤ −1 into the differential inequality Δ log u ≥ 2(u − 1), which forces u ≤ 1 at any interior maximum (our own). The boundary exhaustion trick on concentric subdiscs r𝔻 → 𝔻 ensures the maximum is attained inside (our own).

**Wikipedia:** [Schwarz–Ahlfors–Pick theorem](https://en.wikipedia.org/wiki/Schwarz%E2%80%93Ahlfors%E2%80%93Pick_theorem). It says: “Let U be the unit disk with Poincaré metric ρ; let S be a Riemann surface endowed with a Hermitian metric σ whose Gaussian curvature is ≤ −1; let f:U→S be a holomorphic function. Then σ(f(z1),f(z2))≤ρ(z1,z2) for all z1,z2∈U.”

**Sources:**

- Ahlfors, An extension of Schwarz's lemma (1938)

### Primitive classes split Kähler cohomology orthogonally

**Remember:** Defining primitive harmonic forms as orthogonal to ω-wedges splits every Kähler class cleanly via Hard Lefschetz.

*True by definition.* Rank \#6258. MSC 32Q15 (Kähler manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a compact Kähler manifold, let L be the operator that wedges a form with the Kähler form. A harmonic form is primitive when the adjoint of L kills it, that is, when it is orthogonal to the image of L. A cohomology class is primitive when its harmonic representative is.

**Problem.** Each class of type (p,q) splits uniquely into a primitive class and L applied to a class of type (p−1,q−1). The two summands are orthogonal for the inner product on harmonic forms.

**How the definition helps.** The adjoint kills exactly the orthogonal complement of the image of L, so harmonic forms split orthogonally into primitive forms and the image of L (our own). The Kähler identities make L and its adjoint preserve harmonic forms, and Hodge theory identifies harmonic forms with classes.

**Paper or page:** [Hodge-Riemann property of Griffiths positive matrices with (1,1)-form entries](https://arxiv.org/abs/2211.11578v3). It says: “H<sup>p,q</sup>(X,\\mathbb{C} )=\\Big (\\{\\omega \\}\\smile H<sup>p-1,q-1</sup>(X,\\mathbb{C} )\\Big )\\oplus P<sup>p,q</sup>(X,\\mathbb{C} )”

**Sources:** none listed.

### Bochner's tube theorem extends holomorphic functions to convex hulls

**Remember:** Translation invariance along iℝⁿ forces a tube domain's holomorphy envelope to be the tube over the convex hull.

*True by definition.* Rank \#11383. MSC 32Q02 (Special domains (Reinhardt, Hartogs, circular, tube, etc.) in ℂ<sup>n</sup> and complex manifolds), 32D10, 32A10. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A tube domain in ℂⁿ is an open set of the form T\_ω = ω + iℝⁿ built over a connected open base ω ⊂ ℝⁿ.

**Problem.** By Bochner's tube theorem, every holomorphic function on a tube domain ω + iℝⁿ extends holomorphically to the tube over the convex hull conv(ω) + iℝⁿ.

**How the definition helps.** Because the domain is invariant under imaginary translations, applying the maximum principle or Fourier–Laplace estimates along real line segments forces the logarithmic radius of convergence to stay convex, forcing the envelope of holomorphy to convexify ω (our own). Proving single-valuedness of the global continuation over non-simply-connected bases ω uses Hartogs-figure sweeping (our own).

**Wikipedia:** [Bochner's tube theorem](https://en.wikipedia.org/wiki/Bochner%27s_tube_theorem). It says: “In mathematics, Bochner's tube theorem (named for Salomon Bochner) shows that every function holomorphic on a tube domain in ℂn can be extended to the convex hull of this domain. Let ω⊂ℝn be a connected open set. Then every function f(z) holomorphic on the tube domain Ω=ω+iℝn can be extended to a function holomorphic on the convex hull ch⁡(Ω).”

**Sources:**

- Bochner &amp; Martin, Several Complex Variables (1948)

### Stein acyclicity makes first Chern classes classify line bundles

**Remember:** Vanishing H¹(X,𝒪) and H²(X,𝒪) in the exponential sequence makes c₁ identify Stein line bundles with H²(X,ℤ).

*True by definition.* Rank \#6686. MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The analytic Picard group of X is the group of holomorphic line bundles up to isomorphism under tensor product, equal to H¹(X,𝒪\*) for nowhere-zero holomorphic functions 𝒪\*. The exponential sequence makes H¹(X,𝒪) → Pic(X) → H²(X,ℤ) → H²(X,𝒪) exact, with the first Chern class as the middle map (our own).

**Problem.** The first Chern class identifies the analytic Picard group of a Stein manifold X with H²(X, ℤ).

**How the definition helps.** Cartan’s Theorem B makes H¹(X,𝒪) and H²(X,𝒪) vanish on a Stein manifold, so the middle map is a bijection (our own).

**nLab:** [Oka principle](https://ncatlab.org/nlab/show/Oka+principle). It says: “holomorphic line bundles over Stein manifolds are fully classified by their first Chern class”

**Sources:**

- [Kiyosi Oka, Sur les fonctions analytiques de plusieurs variables. III–Deuxième problème de Cousin (1939)](https://doi.org/10.32917/hmj/1558490525)

### Complex orientations make distinct J-curve intersections positive

**Remember:** Orienting every J-complex line by (v, Jv) makes every isolated meeting of two J-curves in a 4-fold count positively.

*Rules out counterexamples.* Rank \#7113. MSC 32Q65 (Pseudoholomorphic curves), 57K43. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On an almost complex 4-manifold, J gives a complex orientation to each tangent space and to each J-complex line in it: (v, Jv) is a positive basis of a line. Each tangent plane of a J-holomorphic curve is a J-complex line, so the curve carries this orientation.

**Problem.** Two closed J-holomorphic curves with no common component, in homology classes A and B of a 4-manifold, meet in finitely many points. Each point adds a positive integer to the intersection number A·B, so A·B ≥ 0, and A·B = 0 exactly when the curves are disjoint.

**How the definition helps.** At a transverse point, the two J-complex tangent planes span the tangent space with its complex orientation, so the sign is +1 (our own). At tangencies, McDuff and Micallef–White show that J-curves are holomorphic after a C¹ change of coordinates (our own). Removed case: the symplectic planes ℂ×{0} and {(2w, w̄)} in ℂ² meet with sign −1, and no ω-tame J makes both complex (our own).

**Paper or page:** [Centralizers of Hamiltonian circle actions on rational ruled surfaces](https://arxiv.org/abs/2202.08255v4). It says: “Then they intersect at only finitely many points and each point contributes positively to the intersection multiplicity \[A\]·\[B\]. Moreover, \[A\]·\[B\]=1 iff the curves intersect transversally at exactly one point, while \[A\]·\[B\]= 0 iff the curves are disjoint.”

**Sources:**

- [D. McDuff, The local behaviour of holomorphic curves in almost complex 4-manifolds, J. Differential Geom. 34 (1991) 143–164](https://doi.org/10.4310/jdg/1214446994)
- [M. Micallef and B. White, The structure of branch points in minimal surfaces and in pseudoholomorphic curves, Ann. of Math. 141 (1995) 35–85](https://doi.org/10.2307/2118627)

### Almost complex structures supply Chern classes without complex charts

**Remember:** Relaxing holomorphic charts to pointwise J² = −Id splits T\_ℂM into ±i bundles, defining orientations and Chern classes.

*True by definition.* Rank \#9011. MSC 32Q60 (Almost complex manifolds), 53C15. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An almost complex structure on a smooth 2n-manifold M is a smooth bundle endomorphism J: TM → TM satisfying J² = −Id, turning TM into a complex vector bundle of rank n without requiring holomorphic coordinate charts.

**Problem.** Every symplectic manifold admits a contractible space of compatible almost complex structures, endowing it with canonical orientation and Chern classes c<sub>k</sub>(TM, J) that depend only on the symplectic form.

**How the definition helps.** Dropping integrability turns complexification into a purely linear-algebraic reduction of structure group from GL<sub>2n</sub>(ℝ) to GL<sub>n</sub>(ℂ), so characteristic classes and J-holomorphic curve equations exist on every symplectic manifold (our own). Checking whether J actually comes from holomorphic charts then becomes the separate Nijenhuis integrability test (our own).

**Wikipedia:** [Almost complex manifold](https://en.wikipedia.org/wiki/Almost_complex_manifold). It says: “In mathematics, an almost complex manifold is a smooth manifold equipped with a smooth linear complex structure on each tangent space. Every complex manifold is an almost complex manifold, but there are almost complex manifolds that are not complex manifolds. Almost complex structures have important applications in symplectic geometry.”

**Sources:**

- McDuff &amp; Salamon, Introduction to Symplectic Topology (2017)

### Isomorphism bundles make topological Stein bundles holomorphically equal

**Remember:** Viewing bundle isomorphisms as sections of a homogeneous fiber bundle turns Grauert's Oka principle into uniqueness.

*True by definition.* Rank \#11508. MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The isomorphism bundle of two holomorphic vector bundles of equal rank has, at each point, the invertible linear maps between their fibers. A continuous or holomorphic bundle isomorphism is exactly a continuous or holomorphic section of it (our own).

**Problem.** Topologically isomorphic holomorphic vector bundles over a Stein manifold are holomorphically isomorphic.

**How the definition helps.** Each fiber is a copy of the group of invertible complex matrices, which is an Oka manifold (our own). The Oka principle for sections over a Stein manifold deforms a continuous section to a holomorphic one, giving a holomorphic isomorphism (our own).

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “the holomorphic and the topological classification of complex vector bundles on X coincide.”

**Sources:**

- [Hans Grauert, Analytische Faserungen über holomorph-vollständigen Räumen (1958)](https://doi.org/10.1007/BF01351803)
- [Mikhail Gromov, Oka’s Principle for Holomorphic Sections of Elliptic Bundles (1989)](https://doi.org/10.2307/1990897)

### Strict Stein exhaustions exclude compact positive-dimensional submanifolds

**Remember:** A strictly plurisubharmonic exhaustion has no interior maximum on complex curves, ruling out compact submanifolds.

*Rules out counterexamples.* Rank \#12352. MSC 32Q28 (Stein manifolds), 32U10. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex manifold is Stein if it admits a smooth exhaustion function, one with compact sublevel sets, that is strictly plurisubharmonic: its complex Hessian is positive definite everywhere.

**Problem.** A Stein manifold contains no compact complex submanifold of positive dimension.

**How the definition helps.** The restriction of a strictly plurisubharmonic function to a complex submanifold is again strictly plurisubharmonic (our own). On a compact submanifold of positive dimension the restricted function would attain a maximum, which a strictly plurisubharmonic function cannot do (our own). Strictness matters: on ℙ¹ × ℂ, the squared modulus of the second coordinate is an exhaustion whose complex Hessian vanishes along every ℙ¹ fiber (our own). Grauert’s theorem matches this definition with the usual one.

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “Being a Stein manifold is equivalent to being a (complex) strongly pseudoconvex manifold.”

**Sources:** none listed.

### Uniform negative holomorphic sectional curvature implies hyperbolicity

**Remember:** Bounding holomorphic sectional curvature below −c &lt; 0 bounds disc derivatives by Ahlfors–Schwarz, giving hyperbolicity.

*Rules out counterexamples.* Rank \#12156. MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let v be a tangent vector at a point x of a complex manifold. Its infinitesimal Kobayashi length is the infimum of 1/r over r &gt; 0 and holomorphic maps f from the unit disc with f(0) = x and f′(0) = rv. A vector is short exactly when some disc moves fast in its direction.

**Problem.** Suppose a Kähler metric has holomorphic sectional curvature, its curvature along complex tangent lines, bounded above by a negative constant. Then the Kobayashi distance, the infimum of lengths of chains of holomorphic discs, separates points, and it is complete if the metric is.

**How the definition helps.** A negative upper bound on curvature gives, by the Ahlfors–Schwarz lemma, a uniform bound on disc derivatives, so Kobayashi length is at least a constant times the metric length. Royden’s theorem turns this length bound into a distance bound, which gives both claims (our own). The plane with metric exp(2\|z\|²)\|dz\|² has negative curvature tending to zero, and its Kobayashi distance vanishes.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “holomorphic sectional curvature bounded above by a negative constant, then X is Kobayashi hyperbolic.”

**Sources:** none listed.

### Stein acyclicity makes holomorphic forms compute complex cohomology

**Remember:** Vanishing higher cohomology of holomorphic form sheaves turns global holomorphic de Rham cohomology into H\*(X,ℂ).

*Makes the theorem clean to state or prove.* Rank \#12498. MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The holomorphic de Rham cohomology of a complex manifold is the cohomology of the complex of global holomorphic forms with the exterior derivative. In each degree it is the closed holomorphic forms modulo the derivatives of global holomorphic forms.

**Problem.** On a Stein manifold, holomorphic de Rham cohomology equals singular cohomology with complex coefficients.

**How the definition helps.** By the holomorphic Poincaré lemma, closed holomorphic forms of positive degree have local holomorphic primitives, so the sheaves of holomorphic forms resolve the constant sheaf ℂ (our own). So the global complex computes singular cohomology whenever these sheaves have no higher cohomology (our own). Cartan’s Theorem B gives exactly this vanishing on a Stein manifold (our own).

**nLab:** [Stein manifold](https://ncatlab.org/nlab/show/Stein+manifold). It says: “The holomorphic de Rham cohomology of Stein manifolds coincides with ordinary de Rham cohomology (with complex coefficients).”

**Sources:**

- [Hans Grauert and Reinhold Remmert, Theory of Stein Spaces (2004)](https://doi.org/10.1007/978-3-642-18921-0)

### Transitive complex Lie group actions supply dominating Oka sprays

**Remember:** Exponentiating Lie algebra flows builds a dominating spray on every homogeneous manifold, proving it is Oka.

*Makes the theorem clean to state or prove.* Rank \#9266. MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A dominating spray on Y is a holomorphic map s from a holomorphic vector bundle over Y to Y, sending each zero vector over y to y. Its derivative along each fiber at zero must reach every tangent direction at y.

**Problem.** Every complex manifold with a transitive holomorphic action of a complex Lie group has a dominating spray. Hence it is Oka: each holomorphic map into it from a neighborhood of a compact convex set in ℂⁿ is a uniform limit there of entire maps.

**How the definition helps.** For a transitive action of a complex Lie group G, the map s(y, v) = exp(v)·y on the trivial bundle with fiber the Lie algebra is a spray (our own). Its fiber derivative at zero is the derivative of the orbit map, which is onto because the orbit is all of Y (our own). Gromov’s theorem says a dominating spray makes Y Oka (our own).

**nLab:** [Oka manifold](https://ncatlab.org/nlab/show/Oka+manifold). It says: “Every complex Lie group and every coset space (homogeneous space) of complex Lie groups is an Oka manifold.”

**Sources:**

- [Mikhail Gromov, Oka’s Principle for Holomorphic Sections of Elliptic Bundles (1989)](https://doi.org/10.2307/1990897)

### Convex operator families make the Cauchy–Riemann Fredholm index topological

**Remember:** Deforming ∂̄ + a linearly to a holomorphic ∂̄ keeps Fredholm index fixed, yielding the Riemann–Roch dimension formula.

*True by definition.* Rank \#8880. MSC 32Q65 (Pseudoholomorphic curves), 58J20. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real linear Cauchy–Riemann operator on a complex bundle E over a Riemann surface has the form ∂̄ + a. Here ∂̄ comes from a holomorphic structure on E, and a is a real linear term with no derivatives. Any two such operators differ by such a term, so they form a convex space.

**Problem.** Every real linear Cauchy–Riemann operator on a complex bundle E of rank n over a closed surface Σ is Fredholm with index n·χ(Σ) + 2c₁(E). For a J-curve of genus g in class A, this gives expected dimension n(2 − 2g) + 2c₁(A).

**How the definition helps.** The Fredholm index stays constant along the straight path between two such operators, so it equals the index of a complex linear ∂̄ (our own). This matters because the linearized operators of J-curves are only real linear, so Riemann–Roch does not apply to them directly (our own). The work moves to the Riemann–Roch theorem, which gives the complex linear index n·χ(Σ) + 2c₁(E) (our own).

**Paper or page:** [Families of relatively exact Lagrangians, free loop spaces and generalised homology](https://arxiv.org/abs/2202.09677v2). It says: “The space of Cauchy-Riemann operators on (E, F) is contractible (and in fact, convex).”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Symplectic asphericity rules out sphere bubbles in Gromov compactness

**Remember:** Requiring ∫ω = 0 on all 2-spheres forbids positive-energy J-sphere bubbles, giving smooth convergence of J-curves.

*Rules out counterexamples.* Rank \#12565. MSC 32Q65 (Pseudoholomorphic curves), 53D35. arXiv math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A symplectic manifold (M,ω) is symplectically aspherical when ω integrates to zero over every map of a 2-sphere into M. An almost complex structure J is ω-tame when ω(v,Jv) &gt; 0 for every nonzero tangent vector v.

**Problem.** Let M be closed and symplectically aspherical, with ω-tame J. Then every sequence of J-holomorphic maps from one fixed closed Riemann surface, in one homology class, has a smoothly convergent subsequence.

**How the definition helps.** With a fixed domain, Gromov's theorem allows only bubbles as a failure of convergence. Each bubble is a nonconstant J-holomorphic sphere, which has positive area because J is ω-tame, but asphericity gives it zero area (our own). Removed counterexample: in CP², the conics xy = εz² split into two lines as ε → 0, one a bubble (our own).

**Wikipedia:** [Gromov's compactness theorem (topology)](https://en.wikipedia.org/wiki/Gromov%27s_compactness_theorem_%28topology%29). It says: “If the complex structures on the curves in the sequence do not vary, only bubbles can occur; nodes can occur only if the complex structures on the domain are allowed to vary.”

**Sources:**

- [M. Gromov, Pseudo holomorphic curves in symplectic manifolds, Invent. Math. 82 (1985) 307–347](https://doi.org/10.1007/BF01388806)

### Sheaf cohomology solves the first Cousin problem

**Remember:** Reading overlap differences fᵢ − fⱼ as a cocycle in H¹(M, 𝒪) makes Stein vanishing solve additive Cousin data.

*Makes the theorem clean to state or prove.* Rank \#12865. MSC 32Q28 (Stein manifolds), 32E10. arXiv math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** First Cousin data on a complex manifold M are meromorphic functions fᵢ on the sets Uᵢ of an open cover whose differences fᵢ − fⱼ are holomorphic on overlaps. These differences form a cocycle, which has a class in H¹(M, 𝒪) for the sheaf 𝒪 of holomorphic functions.

**Problem.** Let meromorphic functions fᵢ on an open cover Uᵢ of a Stein manifold have holomorphic differences on every overlap. There is a global meromorphic function f such that f − fᵢ is holomorphic on every Uᵢ.

**How the definition helps.** A zero class means fᵢ − fⱼ = gᵢ − gⱼ with gᵢ holomorphic on Uᵢ, so f = fᵢ − gᵢ is one global function. Cartan’s Theorem B makes H¹(M, 𝒪) zero on a Stein manifold. On a compact complex torus the problem can fail, since no elliptic function has only one simple pole (our own example).

**Wikipedia:** [Cousin problems](https://en.wikipedia.org/wiki/Cousin_problems), [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “the first Cousin problem is always solvable provided that the first cohomology group H¹(M,O) vanishes. In particular, by Cartan's theorem B, the Cousin problem is always solvable if M is a Stein manifold.”

**Sources:**

- [K. Stein, Analytische Funktionen mehrerer komplexer Veränderlichen zu vorgegebenen Periodizitätsmoduln und das zweite Cousinsche Problem, Mathematische Annalen 123 (1951)](https://doi.org/10.1007/bf02054949)

### No entire curves tests compact Kobayashi hyperbolicity

**Remember:** A compact manifold is Kobayashi hyperbolic iff it is Brody hyperbolic—carrying no nonconstant maps from ℂ.

*Rules out counterexamples.* Rank \#13332. MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex manifold is Brody hyperbolic if every holomorphic map from ℂ into it is constant, and Kobayashi hyperbolic if its Kobayashi pseudodistance separates points. That pseudodistance is the infimum of total hyperbolic lengths of chains of holomorphic discs joining the two points.

**Problem.** For compact complex manifolds, Brody hyperbolicity and Kobayashi hyperbolicity agree. The equivalence can fail without compactness.

**How the definition helps.** Brody’s theorem gives the equivalence for compact targets, because discs with unbounded derivatives rescale to a nonconstant entire curve. Without compactness, the union of the unit bidisc and {0 &lt; \|w\| &lt; 1, \|zw\| &lt; 1} has only constant entire curves, by boundedness (our own example). Yet for 0 &lt; a &lt; 1 the discs ζ ↦ (Nζ, ζ(ζ − a/N)/(2N)) join (0,0) to (a,0) at distance tending to zero (our own).

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “a compact complex space X is Kobayashi hyperbolic if and only if every holomorphic map ℂ → X is constant.”

**Sources:**

- [Robert Brody, Compact manifolds in hyperbolicity (1978)](https://doi.org/10.1090/S0002-9947-1978-0470252-3)

### Log-modulus amoeba projections make complement components convex

**Remember:** Projecting polynomial zeros by z ↦ log\|z\| aligns with Reinhardt domains of holomorphy, making complement pieces convex.

*Makes the theorem clean to state or prove.* Rank \#10948. MSC 32Q02 (Special domains (Reinhardt, Hartogs, circular, tube, etc.) in ℂ<sup>n</sup> and complex manifolds), 32D10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Laurent polynomial p is a polynomial that also allows negative powers of the variables. Its amoeba is the image of its zeros with all coordinates nonzero under the map taking each coordinate z to log\|z\|. This map turns the absolute value of each monomial into the exponential of a linear function.

**Problem.** Every connected component of the complement of a polynomial amoeba is convex.

**How the definition helps.** Over each complement component, 1/p has one Laurent series, and the set where such a series converges absolutely is convex in logarithmic coordinates by Hölder’s inequality. This convergence region misses the amoeba and contains the component, so it equals the component (our own).

**Wikipedia:** [Amoeba (mathematics)](https://en.wikipedia.org/wiki/Amoeba_%28mathematics%29). It says: “Any connected component of the complement ℝⁿ ∖ 𝒜ₚ is convex.”

**Sources:** none listed.

### Stein exhaustions bound real handle dimensions

**Remember:** Positive complex Hessians cap Morse indices at n, giving every Stein n-fold a cell complex of dimension ≤ n.

*True by definition.* Rank \#13013. MSC 32Q28 (Stein manifolds), 32Q55. arXiv math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex manifold of dimension n is Stein if it has a smooth exhaustion function, one with compact sublevel sets, with nondegenerate critical points and positive definite complex Hessian.

**Problem.** A Stein manifold of complex dimension n has the homotopy type of a space built by attaching balls of real dimension at most n.

**How the definition helps.** A positive complex Hessian means that the real Hessian is never negative on both v and iv (our own). A real subspace of dimension above n contains some nonzero v together with iv, so the real Hessian is negative definite only on subspaces of dimension at most n (our own). Morse theory builds the manifold up to homotopy by attaching one ball at each critical point (our own). The dimension of the ball is the largest dimension of a subspace on which the real Hessian is negative definite, so it is at most n (our own).

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “Being a Stein manifold is equivalent to being a (complex) strongly pseudoconvex manifold.”

**Sources:**

- [Grauert, On Levi’s Problem and the Imbedding of Real-Analytic Manifolds (1958)](https://doi.org/10.2307/1970257)
- [Andreotti and Frankel, The Lefschetz Theorem on Hyperplane Sections (1959)](https://doi.org/10.2307/1970034)

### Hyperbolic embeddings remove essential singularities across punctures

**Remember:** Keeping boundary points positively separated in Kobayashi distance extends punctured-disc maps across the puncture.

*Rules out counterexamples.* Rank \#11891. MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let U be open in a compact complex manifold X, and let d be the Kobayashi distance of U, built from chains of holomorphic discs in U. U is hyperbolically embedded in X if any two distinct points of its closure have neighborhoods whose parts in U are a positive d-distance apart.

**Problem.** Every holomorphic map from a punctured disc into a hyperbolically embedded U extends across the puncture as a holomorphic map to X.

**How the definition helps.** Small circles around the puncture have Kobayashi diameter tending to zero, and holomorphic maps shrink this distance, so each image circle stays near one closure point (our own). Kiernan’s argument shows that these points have one limit, which gives the extension. Without separation the result fails: exp(1/z) maps into the punctured plane with an essential singularity.

**Paper or page:** [Nevanlinna Pair and Algebraic Hyperbolicity](https://arxiv.org/abs/2102.04624). It says: “If X ∖ D is hyperbolically imbedded in X, then X ∖ D is quantitatively big Picard.”

**Sources:**

- [Nevanlinna Pair and Algebraic Hyperbolicity, Theorem 1.1](https://arxiv.org/abs/2102.04624)
- [Peter Kiernan, Hyperbolically imbedded spaces and the big Picard theorem (1973), Theorem 1](https://doi.org/10.1007/BF01351589)

### Simple J-curves yield smooth moduli spaces

**Remember:** Requiring one injective point rules out multiply covered curves and makes moduli spaces smooth for generic J.

*Rules out counterexamples.* Rank \#11580. MSC 32Q65 (Pseudoholomorphic curves), 58D27. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A J-holomorphic curve is simple, or somewhere injective, when some point z has du(z) ≠ 0 and is the only point mapped to u(z). Every nonconstant closed J-curve is a simple curve composed with a branched cover of Riemann surfaces.

**Problem.** Take J in a comeagre set, a countable intersection of open dense sets, of ω-tame structures on a closed 2n-manifold. Then the simple J-holomorphic spheres in class A form a smooth manifold of dimension 2n + 2c₁(A).

**How the definition helps.** Near an injective point, a change of J moves one sheet only, so it can reach every direction the linearized operator misses (our own). The Sard–Smale theorem, Sard's theorem for Fredholm maps, then gives regularity for generic J (our own). Multiple covers fail: the double covers of an exceptional sphere in a 4-manifold form a 10-dimensional space, but the formula predicts 8 (our own).

**Paper or page:** [A proof of Gromov's non-squeezing theorem](https://arxiv.org/abs/2412.18462v1). It says: “For every J∈𝒥reg, the moduli space ℳ̂ˢ(J,A) is a smooth oriented manifold of dimension 2n+2c₁(A), where c₁ denotes the first Chern number of the pullback bundle (u\*TW, J) for a representative u of the class A.”

**Sources:**

- [D. McDuff and D. Salamon, J-holomorphic Curves and Symplectic Topology, AMS Colloquium Publications 52 (2004)](https://doi.org/10.1090/coll/052)

### Du Val surface singularities match SU(2) quotients and ADE Dynkin trees

**Remember:** Quotienting ℂ² by finite subgroups of SU(2) yields rational double points whose minimal resolution trees are ADE diagrams.

*Makes the theorem clean to state or prove.* Rank \#2621. MSC 32S25 (Complex surface and hypersurface singularities), 14J17, 14B05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Du Val (Kleinian or simple) surface singularity is a 2-dimensional quotient singularity ℂ²/Γ for a finite subgroup Γ ⊂ SU(2), equivalently a rational double point (canonical surface singularity).

**Problem.** The Du Val singularities are classified completely by the simply-laced Dynkin diagrams A<sub>n</sub>, D<sub>n</sub>, E₆, E₇, E₈: the minimal resolution replaces the singular point by a tree of (−2)-curves dual to the Dynkin diagram, matching McKay's representation graph.

**How the definition helps.** Because Γ ⊂ SL₂(ℂ) preserves dx ∧ dy, the quotient has trivial canonical bundle (crepant resolution), forcing every exceptional curve to be a smooth rational (−2)-curve whose negative-definite intersection matrix can only be an ADE Cartan matrix (our own). Computing the invariant polynomial relations recovers Klein's five explicit hypersurface equations in ℂ³ (our own).

**Wikipedia:** [Du Val singularity](https://en.wikipedia.org/wiki/Du_Val_singularity). It says: “In algebraic geometry, a Du Val singularity, also called simple surface singularity, Kleinian singularity, or rational double point, is an isolated singularity of a complex surface which is modeled on a double branched cover of the plane, with minimal resolution obtained by replacing the singular point with a tree of smooth rational curves, with intersection pattern dual to a Dynkin diagram of A-D-E singularity type.”

**Sources:**

- Durfee, Fifteen characterizations of rational double points and simple critical points (1979)

### Picard–Lefschetz theory describes complex topology from nodal critical points

**Remember:** Sweeping a pencil of hyperplane sections tracks vanishing spheres through nodes, yielding exact homology monodromy.

*Makes the theorem clean to state or prove.* Rank \#4118. MSC 32S50 (Topological aspects of complex singularities: Lefschetz theorems, topological classification, invariants), 32S30, 14D05. arXiv math.AG, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Lefschetz pencil is a generic 1-parameter family of hyperplane sections of a projective manifold whose only singular fibers have ordinary double points (nondegenerate quadratic critical points).

**Problem.** By the Picard–Lefschetz formula, the monodromy of a loop around a nodal fiber shifts any middle-dimensional cycle γ by ±(γ · δ) δ along the vanishing sphere δ, generating the global monodromy group.

**How the definition helps.** Restricting critical points to nondegenerate nodes ∑ z<sub>i</sub>² = t makes every local singularity identical to the tangent bundle of Sⁿ, where monodromy is an explicit reflection or transvection in δ (our own). Putting a projective variety into a Lefschetz pencil uses Bertini's theorem on the dual variety (our own).

**Wikipedia:** [Picard–Lefschetz theory](https://en.wikipedia.org/wiki/Picard%E2%80%93Lefschetz_theory). It says: “In mathematics, Picard–Lefschetz theory studies the topology of a complex manifold by looking at the critical points of a holomorphic function on the manifold. It is a complex analog of Morse theory, which studies the topology of a real manifold by looking at the critical points of a real function.”

**Sources:**

- Lamotke, The topology of complex projective varieties after S. Lefschetz (1981)
- Voisin, Hodge Theory and Complex Algebraic Geometry II (2003)

### Monodromy representations encode multivalued continuation around singularities

**Remember:** Recording how fibers or solutions transform along loops around singular loci turns multivaluedness into a π₁-representation.

*True by definition.* Rank \#1277. MSC 32S40 (Monodromy; relations with differential equations and D-modules (complex-analytic aspects)), 32S55, 34M35. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The monodromy representation of a locally trivial family or flat connection over a base S\\Σ sends each loop in π₁(S\\Σ) to the automorphism induced by parallel transport (analytic continuation) on a fixed reference fiber.

**Problem.** By the Monodromy Theorem for complex hypersurface singularities, the monodromy operator T on Milnor fiber cohomology is quasi-unipotent: all eigenvalues are roots of unity and (T<sup>N</sup> − I)<sup>n+1</sup> = 0.

**How the definition helps.** Converting multivalued branching into a group homomorphism π₁(S\\Σ) → GL(H) makes local analytic continuation algebraic and invariant under homotopy (our own). Proving quasi-unipotency requires deep geometric input—either resolution of singularities, Gauss–Manin regularity, or Schmid's nilpotent orbit theorem (our own).

**Wikipedia:** [Monodromy](https://en.wikipedia.org/wiki/Monodromy). It says: “In mathematics, monodromy is the study of how objects from mathematical analysis, algebraic topology, algebraic geometry and differential geometry behave as they "run round" a singularity. The failure of monodromy can be measured by defining a monodromy group: a group of transformations acting on the data that encodes what happens as we "run round" in one dimension.”

**Sources:**

- Brieskorn, Die Monodromie der isolierten Singularitäten von Hyperflächen (1970)
- Zoladek, The Monodromy Group (2006)

### Logarithmic forms compute open complement cohomology from simple poles

**Remember:** Allowing simple poles in both ω and dω along a normal-crossings divisor D makes Ω\*(log D) compute H\*(X\\D, ℂ).

*True by definition.* Rank \#6370. MSC 32S22 (Relations with arrangements of hyperplanes), 32S35, 14F40. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given a reduced divisor D in a complex manifold X, a meromorphic p-form ω holomorphic on X\\D has a logarithmic pole along D (lies in Ω<sup>p</sup><sub>X</sub>(log D)) if both ω and dω have poles of order at most 1 along D.

**Problem.** When D is a simple normal crossings divisor on compact Kähler X, the hypercohomology of the logarithmic de Rham complex Ω\*<sub>X</sub>(log D) equals H\*(X\\D, ℂ), and its pole-order filtration equips H\*(X\\D, ℂ) with Deligne's mixed Hodge structure.

**How the definition helps.** Allowing dz<sub>i</sub>/z<sub>i</sub> while forbidding higher poles dz<sub>i</sub>/z<sub>i</sub>² makes Ω\*X(log D) locally free and quasi-isomorphic to j\*ℂ<sub>X\\D</sub> by the Poincaré residue calculation on punctured discs, capturing open topology via coherent sheaves on compact X (our own). Proving E₁-degeneration of the logarithmic Hodge-to-de Rham spectral sequence is Deligne's Hodge II masterpiece (our own).

**Wikipedia:** [Logarithmic form](https://en.wikipedia.org/wiki/Logarithmic_form). It says: “Let X be a complex manifold, D ⊂ X a reduced divisor (a sum of distinct codimension-1 complex subspaces), and ω a holomorphic p-form on X−D. If both ω and dω have a pole of order at most 1 along D, then ω is said to have a logarithmic pole along D.”

**Sources:**

- Deligne, Théorie de Hodge II (1971)
- Saito, Theory of logarithmic differential forms and logarithmic vector fields (1980)

### Isolated critical points give bouquets of middle spheres

**Remember:** Intersecting a tiny nonzero level with a small ball makes an isolated critical point's Milnor fiber a sphere wedge.

*Rules out counterexamples.* Rank \#5059. MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A holomorphic function f with f(0) = 0 has an isolated critical point at zero if its first derivatives vanish together there and nowhere else nearby. Its Milnor fiber is a small nonzero level set inside a small ball, with the ball chosen first.

**Problem.** For such a function on ℂⁿ⁺¹, the Milnor fiber has the homotopy type of finitely many n-spheres joined at one point.

**How the definition helps.** Isolation is the hypothesis of Milnor’s bouquet theorem, which gives this homotopy type (our own). It excludes f = xy on ℂ³, whose critical set is a line and whose fiber is homotopy equivalent to a circle, not a wedge of two-spheres (our own).

**nLab:** [Milnor fiber](https://ncatlab.org/nlab/show/Milnor+fiber). It says: “with an isolated singularity at zero”

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number). It says: “has the same homotopy type as a bouquet”

**Sources:**

- [John Milnor, Singular Points of Complex Hypersurfaces, 1968](https://doi.org/10.1515/9781400881819)

### Finite deformation modality classifies simple hypersurfaces into ADE forms

**Remember:** Demanding finitely many nearby isomorphism classes (0-modality) restricts all hypersurface germs to ADE normal forms.

*Rules out counterexamples.* Rank \#3827. MSC 32S25 (Complex surface and hypersurface singularities), 32S30, 58K40. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An isolated hypersurface singularity germ f: (ℂⁿ, 0) → (ℂ, 0) is simple (0-modal) if every sufficiently small perturbation of f falls into only finitely many right-equivalence isomorphism classes.

**Problem.** By Arnold's classification theorem, up to adding squares of extra variables (stable equivalence), the simple complex hypersurface singularities are precisely the ADE list A<sub>k</sub>, D<sub>k</sub>, E₆, E₇, E₈, whose vanishing cycles form the corresponding root systems.

**How the definition helps.** Forbidding continuous moduli in nearby deformations immediately excludes all corank ≥ 3 germs (since cubic forms in 3 variables already have a 1-parameter j-invariant modulus), leaving only binary/plane cases whose Newton diagrams stop right at E₈ (our own). Proving the full normal-form list uses Arnold's spectral-sequence reduction of jet spaces (our own).

**Wikipedia:** [ADE classification](https://en.wikipedia.org/wiki/ADE_classification). It says: “In mathematics, the ADE classification (originally A-D-E classifications) is a situation where certain kinds of objects are in correspondence with simply laced Dynkin diagrams. The complete list of simply laced Dynkin diagrams comprises An,Dn,E6,E7,E8.”

**Sources:**

- Arnold, Normal forms for functions near degenerate critical points, the Weyl groups A<sub>k</sub>, D<sub>k</sub>, E<sub>k</sub> and Lagrangian singularities (1972)

### Brieskorn hypersurface links realize exotic smooth spheres explicitly

**Remember:** Intersecting z₀<sup>a₀</sup> + ⋯ + z<sub>n</sub><sup>a<sub>n</sub></sup> = 0 with a sphere gives explicit algebraic links realizing exotic 7-spheres.

*Makes the theorem clean to state or prove.* Rank \#5985. MSC 32S50 (Topological aspects of complex singularities: Lefschetz theorems, topological classification, invariants), 32S55, 57R55. arXiv math.GT, math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Brieskorn–Pham manifold Σ(a₀, …, a<sub>n</sub>) is the smooth (2n−1)-dimensional link obtained by intersecting the complex hypersurface z₀<sup>a₀</sup> + z₁<sup>a₁</sup> + ⋯ + z<sub>n</sub><sup>a<sub>n</sub></sup> = 0 in ℂ<sup>n+1</sup> with a small sphere around the origin.

**Problem.** By Brieskorn's theorem, the link Σ(2, 2, 2, 3, 6k−1) for k = 1, …, 28 is homeomorphic to S⁷ and realizes all 28 distinct smooth structures (exotic spheres) on S⁷ explicitly by elementary polynomial equations.

**How the definition helps.** Separating variables in z₀<sup>a₀</sup> + ⋯ + z<sub>n</sub><sup>a<sub>n</sub></sup> makes the Milnor fiber a join of finite point sets whose monodromy eigenvalues are products of roots of unity, computing the link's homology and signature directly (our own). Showing when the link is a homotopy sphere and computing its Kervaire–Milnor invariant uses Brieskorn's graph criterion and Hirzebruch signature (our own).

**Wikipedia:** [Brieskorn manifold](https://en.wikipedia.org/wiki/Brieskorn_manifold). It says: “In mathematics, a Brieskorn manifold or Brieskorn–Phạm manifold, introduced by Egbert Brieskorn (1966, 1966b), is the intersection of a small sphere around the origin with the singular, complex hypersurface x1k1+⋯+xnkn=0 studied by Frédéric Pham (1965). Brieskorn manifolds give examples of exotic spheres, for example the Gromoll–Meyer sphere.”

**Sources:**

- Brieskorn, Beispiele zur Differentialtopologie von Singularitäten (1966)
- Milnor, Singular Points of Complex Hypersurfaces (1968)

### Vanishing higher direct images define rational singularities cleanly

**Remember:** Demanding R<sup>i</sup> f\_\* 𝒪<sub>Y</sub> = 0 (i &gt; 0) lets a singular variety inherit the holomorphic cohomology of its resolution.

*True by definition.* Rank \#9067. MSC 32S20 (Global theory of complex singularities; cohomological properties), 14B05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A normal complex analytic variety X has rational singularities if for some (equivalently every) resolution of singularities f: Y → X, the higher direct image sheaves R<sup>i</sup> f\_\* 𝒪<sub>Y</sub> vanish for all i &gt; 0.

**Problem.** On a variety with rational singularities, the Leray spectral sequence collapses so H<sup>q</sup>(X, 𝒪<sub>X</sub>) ≅ H<sup>q</sup>(Y, 𝒪<sub>Y</sub>) for all q, preserving arithmetic genus and Cohen–Macaulayness across resolution.

**How the definition helps.** Vanishing of R<sup>i</sup> f\_\* 𝒪<sub>Y</sub> for i &gt; 0 kills every off-axis entry in the Leray spectral sequence E₂<sup>p,q</sup> = H<sup>p</sup>(X, R<sup>q</sup> f\_\* 𝒪<sub>Y</sub>), equating cohomology of X and Y immediately (our own). Independence of the chosen resolution follows from dominating any two resolutions by a third and applying Grauert–Riemenschneider vanishing (our own).

**Wikipedia:** [Rational singularity](https://en.wikipedia.org/wiki/Rational_singularity). It says: “a scheme X has rational singularities, if it is normal, of finite type over a field of characteristic zero, and there exists a proper birational map f:Y→X from a regular scheme Y such that the higher direct images of f∗ applied to 𝒪Y are trivial. That is, Rif∗𝒪Y=0 for i&gt;0.”

**Sources:**

- Artin, On isolated rational singularities of surfaces (1966)
- Kollár, Singularities of the Minimal Model Program (2013)

### Intersection semilattices determine hyperplane arrangement complement cohomology

**Remember:** Encoding hyperplane intersections in a poset L(𝒜) fixes the entire cohomology ring H\*(ℂⁿ\\⋃H<sub>i</sub>, ℤ) combinatorially.

*Makes the theorem clean to state or prove.* Rank \#9396. MSC 32S22 (Relations with arrangements of hyperplanes), 52C35. arXiv math.CO, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The intersection semilattice L(𝒜) of a finite complex hyperplane arrangement 𝒜 in ℂⁿ is the set of all nonempty intersections (flats) of hyperplanes in 𝒜, ordered by reverse inclusion.

**Problem.** By the Brieskorn–Orlik–Solomon theorem, the integral cohomology ring H\*(M(𝒜), ℤ) of the arrangement complement M(𝒜) = ℂⁿ\\⋃H<sub>i</sub> is generated by the logarithmic 1-forms dα<sub>i</sub>/α<sub>i</sub> and depends only on the combinatorial semilattice L(𝒜).

**How the definition helps.** Linear dependencies among defining linear forms α<sub>i</sub> produce exact boundary relations among wedges of dα<sub>i</sub>/α<sub>i</sub>, so the Orlik–Solomon quotient of the exterior algebra reads off all Betti numbers directly from the Möbius function of L(𝒜) (our own). The hard work is proving the logarithmic forms inject onto full de Rham cohomology via deletion–restriction induction (our own).

**Wikipedia:** [Arrangement of hyperplanes](https://en.wikipedia.org/wiki/Arrangement_of_hyperplanes). It says: “Questions about a hyperplane arrangement A generally concern geometrical, topological, or other properties of the complement, M(A), which is the set that remains when the hyperplanes are removed from the whole space. One may ask how these properties are related to the arrangement and its intersection semilattice.”

**Sources:**

- Orlik &amp; Solomon, Combinatorics and topology of complements of hyperplanes (1980)
- Orlik &amp; Terao, Arrangements of Hyperplanes (1992)

### Hyperbolic nonresonance linearizes vector fields near isolated singularities

**Remember:** Forbidding zero-real-part eigenvalues (or integer resonances) conjugates a vector field locally to its linear part.

*Rules out counterexamples.* Rank \#6955. MSC 32S65 (Singularities of holomorphic vector fields and foliations), 37C15. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An isolated singularity (equilibrium) of a vector field is hyperbolic if no eigenvalue of its linear part has zero real part; in the holomorphic Poincaré domain (convex hull of eigenvalues avoiding 0), it is nonresonant if no λ<sub>i</sub> equals ∑ m<sub>j</sub> λ<sub>j</sub> for integers m<sub>j</sub> ≥ 0 with ∑ m<sub>j</sub> ≥ 2.

**Problem.** By Hartman–Grobman (topologically for hyperbolic equilibria) and Poincaré–Dulac (holomorphically in the nonresonant Poincaré domain), the local flow near the singularity is conjugate to its linear part.

**How the definition helps.** Solving the homological equation \[L, h\] = R divides Taylor coefficients by λ<sub>i</sub> − ∑ m<sub>j</sub> λ<sub>j</sub>, so forbidding resonances and bounding denominators away from zero makes the linearizing coordinate change exist and converge (our own). Controlling small divisors outside the Poincaré domain (Siegel domain) requires Bruno–Diophantine estimates (our own).

**Wikipedia:** [Hartman–Grobman theorem](https://en.wikipedia.org/wiki/Hartman%E2%80%93Grobman_theorem). It says: “The theorem states that the behaviour of a dynamical system in a domain near a hyperbolic equilibrium point is qualitatively the same as the behaviour of its linearization near this equilibrium point, where hyperbolicity means that no eigenvalue of the linearization has real part equal to zero.”

**Sources:**

- Arnold, Geometrical Methods in the Theory of Ordinary Differential Equations (1988)
- Ilyashenko &amp; Yakovenko, Lectures on Analytic Differential Equations (2008)

### Jacobian algebras make Milnor numbers multiplicative

**Remember:** Defining μ as dim 𝒪/(∂f) turns disjoint sums f + g into tensor products, so μ(f + g) = μ(f)μ(g) instantly.

*True by definition.* Rank \#11049. MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** At an isolated critical point, the Milnor number μ is the complex dimension of the Jacobian algebra, the holomorphic germs modulo the ideal generated by the first partial derivatives.

**Problem.** For holomorphic germs f and g with isolated critical points in disjoint variables, μ(f + g) = μ(f)μ(g).

**How the definition helps.** In separate variables, the first derivatives of f + g are the derivatives of f together with the derivatives of g (our own). So the Jacobian algebra of the sum is the tensor product of the two Jacobian algebras, and dimensions of a tensor product multiply (our own). Milnor’s theorem identifies this dimension with the number of spheres in a nearby smooth fiber (our own).

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number). It says: “introduced μ(f) in geometric terms”

**Sources:**

- [John Milnor, Singular Points of Complex Hypersurfaces, 1968](https://doi.org/10.1515/9781400881819)

### Simply connected links certify smoothness of normal surface germs

**Remember:** Computing the resolution graph's fundamental group makes a simply connected link force a normal surface germ smooth.

*Rules out counterexamples.* Rank \#7899. MSC 32S25 (Complex surface and hypersurface singularities), 32S05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex surface germ is normal if its local ring is a domain that contains every fraction satisfying a monic polynomial over the ring. Its link is its intersection with a small sphere centered at the point.

**Problem.** A normal complex surface germ with simply connected link is smooth.

**How the definition helps.** Mumford’s theorem gives smoothness for normal germs, and normality removes the counterexample below (our own). The image of the injective map (u,v) ↦ (u,v²,v³,uv) is singular, yet its link is a three-sphere (our own). Its local ring misses the fraction v = v³/v², a root of T² − v², so it is not normal (our own).

**Paper or page:** [On isolated hypersurface singularities: algebra-geometric and symplectic aspects](https://arxiv.org/abs/2405.03475v1). It says: “the link of x is simply connected if and only if x is a smooth point of W.”

**Sources:**

- [David Mumford, The topology of normal singularities of an algebraic surface and a criterion for simplicity, 1961](https://doi.org/10.1007/bf02698717)

### Embedded curve resolutions make defining equations locally monomial

**Remember:** Blowing up points until strict and exceptional branches cross normally turns any plane curve equation into a monomial.

*Rules out counterexamples.* Rank \#8569. MSC 32S45 (Modifications; resolution of singularities (complex-analytic aspects)), 32S05. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An embedded resolution of a reduced plane curve germ is a sequence of point blowups with the following property. The strict transform of the curve, the closure of its preimage away from the blown-up points, and the exceptional curves together form locally a union of coordinate axes. In particular, the strict transform is smooth and crosses each exceptional curve transversely.

**Problem.** After an embedded resolution of a reduced plane curve, the pullback of a defining equation is a unit times a coordinate monomial at every point.

**How the definition helps.** The pulled-back equation vanishes exactly on these axes, so dividing by the right powers of the coordinates leaves a nonvanishing factor (our own). One blowup makes the cusp y² = x³ smooth but tangent to the exceptional curve, so smoothness alone is not enough (our own). Embedded resolution removes that tangency too (our own).

**nLab:** [resolution of singularities](https://ncatlab.org/nlab/show/resolution+of+singularities). It says: “which is an isomorphism away from the singular locus.”

**Paper or page:** [The existence of valuative interpolation](https://arxiv.org/abs/2510.22244v1). It says: “simultaneously have only normal crossings.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Canonical desingularization in characteristic zero by blowing up the maximum strata of a local invariant, 1997](https://doi.org/10.1007/s002220050141)

### Braid monodromy presents fundamental groups of plane curve complements

**Remember:** Tracking d intersection points of a moving line traces a braid in B<sub>d</sub> whose action presents π₁(ℂ²\\C).

*Makes the theorem clean to state or prove.* Rank \#3840. MSC 32S50 (Topological aspects of complex singularities: Lefschetz theorems, topological classification, invariants), 20F36, 14H30. arXiv math.GT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a degree-d plane algebraic curve C ⊂ ℂ², a generic linear projection C → ℂ is a d-sheeted branched cover whose monodromy around the branch points assigns each loop a braid in the Artin braid group B<sub>d</sub>.

**Problem.** By the Zariski–van Kampen theorem, π₁(ℂ²\\C) is generated by d meridian loops around a generic fiber line modulo the explicit relations γ<sub>j</sub> = β(γ<sub>j</sub>) induced by the braid monodromy generators β ∈ B<sub>d</sub>.

**How the definition helps.** Viewing the complement of C as a fibration of d-punctured lines away from finitely many critical fibers turns the 2-complex-dimensional topology into a homomorphism from the base fundamental group into the braid group B<sub>d</sub> (our own). Computing the exact braid factorization around complicated curve singularities uses Moishezon–Teicher regeneration methods (our own).

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “In mathematics, the braid group on n strands (denoted Bn), also known as the Artin braid group, is the group whose elements are equivalence classes of n-braids (e.g. under ambient isotopy), and whose group operation is composition of braids. Example applications of braid groups include knot theory ... and in monodromy invariants of algebraic geometry.”

**Sources:**

- van Kampen, On the fundamental group of an algebraic curve (1933)
- Dimca, Singularities and Topology of Hypersurfaces (1992)

### Finite Milnor numbers bound Taylor right-determinacy degrees

**Remember:** Bounding dim(𝒪/J<sub>f</sub>) = μ forces 𝔪<sup>μ+1</sup> ⊂ 𝔪J<sub>f</sub>, so Taylor terms through degree μ+1 fix f up to coordinate change.

*Rules out counterexamples.* Rank \#10603. MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A germ f is right determined to degree k if every germ with the same Taylor coefficients through degree k becomes f after a local coordinate change. The Milnor number μ of f is the dimension of the space of germs modulo the ideal of first derivatives of f.

**Problem.** A holomorphic function with an isolated critical point at zero and Milnor number μ is right determined to degree μ + 1.

**How the definition helps.** A finite quotient puts every Taylor term of degree at least μ in the derivative ideal, so coordinate changes can absorb such terms (our own). Terms of degree μ + 2 then lie in the maximal ideal squared times the derivative ideal, which is the hypothesis of the finite determinacy theorem (our own). Without isolation, x² and x² + yᴺ agree through degree N − 1, yet their critical sets have different dimensions (our own).

**Paper or page:** [On Normal Forms of Singular Levi-Flat Real Analytic Hypersurfaces](https://arxiv.org/abs/1003.4999v4). It says: “with Milnor number μ. Then f is right equivalent to”

**Sources:** none listed.

### Weighted homogeneous scaling equates Milnor and Tjurina numbers

**Remember:** Euler's identity puts weighted homogeneous f inside its Jacobian ideal, forcing its Milnor and Tjurina numbers equal.

*True by definition.* Rank \#11018. MSC 32S05 (Local complex singularities). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A polynomial f in x₁, …, xₙ is weighted homogeneous of degree d if there are positive integer weights wᵢ with f(tʷ¹x₁, …, tʷⁿxₙ) = tᵈ f(x) for every t. Equivalently, every monomial of f has the same weighted degree d.

**Problem.** For a weighted homogeneous holomorphic germ with isolated critical point, the Milnor and Tjurina numbers are equal. The Milnor number is the dimension of the germs modulo the first derivatives of f, and the Tjurina number is the dimension modulo these derivatives and f.

**How the definition helps.** Differentiating f(tʷ¹x₁, …, tʷⁿxₙ) = tᵈ f(x) at t = 1 gives Euler’s identity d·f = ∑ wᵢ xᵢ ∂f/∂xᵢ (our own). The identity puts f in the ideal of first derivatives, so adding f to that ideal changes nothing and the two quotients agree (our own).

**Paper or page:** [On the k-th Milnor and k-th Tjurina Numbers of a Foliation](https://arxiv.org/abs/2510.24868v2). It says: “be an isolated singularity defined by a quasi-homogeneous polynomial f”

**Sources:**

- [Kyoji Saito, Quasihomogene isolierte Singularitäten von Hyperflächen, 1971](https://doi.org/10.1007/bf01405360)

### Log resolutions make singularity exponents rational

**Remember:** Monomializing f and the Jacobian on a log resolution turns the L² integrability threshold into min (k+1)/m.

*True by definition.* Rank \#11827. MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The complex singularity exponent of a holomorphic germ f at zero is the supremum of real c ≥ 0 for which \|f\|⁻²ᶜ is integrable near zero. A log resolution π is a proper holomorphic map from a complex manifold that is an isomorphism away from the zero set of f. Near each point upstairs, f ∘ π and the Jacobian determinant of π are monomials times nonvanishing functions in one set of coordinates.

**Problem.** For a nonzero germ vanishing at zero, the exponent is the minimum of (k + 1)/m over the components of the pulled-back zero set whose images contain zero. Here m and k are the vanishing orders along the component of the pulled-back germ and of the Jacobian determinant.

**How the definition helps.** Change of variables along π turns the integral into a product of one-variable integrals of \|y\|²ᵏ⁻²ᶜᵐ (our own). Each factor is integrable exactly when cm &lt; k + 1, and only finitely many components lie over zero (our own). The hard work is the existence of a log resolution (our own).

**Paper or page:** [On diminished multiplier ideal and the termination of flips](https://arxiv.org/abs/2405.11902v4). It says: “is a log resolution of both (X,Δ) and 𝔞 · 𝔮.”

**Sources:**

- [Edward Bierstone and Pierre D. Milman, Canonical desingularization in characteristic zero by blowing up the maximum strata of a local invariant, 1997](https://doi.org/10.1007/s002220050141)
- [Jean-Pierre Demailly and János Kollár, Semi-continuity of complex singularity exponents and Kähler–Einstein metrics on Fano orbifolds, 2001](https://doi.org/10.1016/s0012-9593(01)01069-2)

### Normalization quotients count branch intersections

**Remember:** Measuring δ = dim(B/𝒪) on a curve's integral closure makes union singularities satisfy δ(C∪D) = δ(C)+δ(D)+I(C,D).

*Makes the theorem clean to state or prove.* Rank \#12075. MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let O be the local ring of a reduced complex curve germ, and B its integral closure in its total ring of fractions. B is the ring of the normalization of the curve. The delta invariant δ is the complex dimension of B/O, so it counts the functions that the normalization adds.

**Problem.** For reduced plane curve germs C and D at the same point with no common branch, δ(C ∪ D) = δ(C) + δ(D) + I(C,D). The intersection multiplicity I(C,D) is the dimension of the ambient local ring modulo the ideal generated by both defining equations.

**How the definition helps.** The ring of C ∪ D sits inside the product of the rings of C and D, which sits inside the normalization, so the dimension adds over two steps (our own). The upper step gives δ(C) + δ(D) (our own). The lower step has quotient the ambient local ring modulo both equations, of dimension I(C,D), by the exact sequence for coprime equations (our own).

**Paper or page:** [Lotuses as computational architectures](https://arxiv.org/abs/2502.17102v1). It says: “δ(A) = ∑<sub>l = 1</sub><sup>r</sup> δ(A<sub>l</sub>) + ∑<sub>l &lt; m</sub> (A<sub>l</sub> · A<sub>m</sub>)<sub>O</sub>.”

**Sources:** none listed.

### Holomorphic convexity characterizes domains of holomorphy

**Remember:** Requiring compact holomorphic hulls K̂\_Ω turns maximal non-extendable domains into a checkable compactness test.

*True by definition.* Rank \#3348. MSC 32T05 (Domains of holomorphy), 32E05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain Ω ⊂ ℂⁿ is holomorphically convex if for every compact subset K ⊂ Ω, its holomorphically convex hull {z ∈ Ω : \|f(z)\| ≤ sup<sub>K</sub> \|f\| for all holomorphic f on Ω} is compact in Ω. A domain of holomorphy is an open set admitting no larger connected domain to which every holomorphic function extends.

**Problem.** The Cartan–Thullen theorem states that a domain Ω ⊂ ℂⁿ is a domain of holomorphy if and only if it is holomorphically convex, and equivalently if and only if it is the domain of existence of a single holomorphic function.

**How the definition helps.** Compactness of holomorphic hulls guarantees that near every boundary sequence there exist holomorphic functions blowing up outside a compact exhaustion, enabling a direct infinite-product construction of a singular function (our own). Conversely, if every holomorphic function extended across a boundary point, Cauchy estimates on a small polydisc would force points outside Ω into the hull of an interior compact set (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “For a domain Ω the following conditions are equivalent: Ω is a domain of holomorphy. Ω is holomorphically convex. There exists a function holomorphic on Ω that cannot be analytically continued beyond Ω. That is, its domain of existence is Ω. ... The equivalence of 1, 2, 3 is the Cartan–Thullen theorem.”

**Sources:**

- H. Cartan and P. Thullen, Zur Theorie der Singularitäten der Funktionen mehrerer komplexen Veränderlichen, Math. Ann. 106 (1932)
- S. G. Krantz, Function Theory of Several Complex Variables (1992)

### Strictly plurisubharmonic exhaustions characterize Stein manifolds

**Remember:** Requiring a smooth exhaustion with i∂∂̄ψ &gt; 0 makes Stein manifolds equivalent to strict pseudoconvexity.

*True by definition.* Rank \#10888. MSC 32T15 (Strongly pseudoconvex domains), 32Q28. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex manifold M is strongly (strictly) pseudoconvex if it admits a smooth exhaustion function ψ : M → ℝ (every sublevel {ψ ≤ c} is compact) that is strongly plurisubharmonic, meaning its Levi form i∂∂̄ψ is positive definite everywhere.

**Problem.** Grauert's theorem (extending Oka's characterization) states that a complex manifold M is a Stein manifold if and only if it admits a smooth strongly plurisubharmonic exhaustion function.

**How the definition helps.** Positive definiteness of i∂∂̄ψ gives local strict convexity on every regular sublevel set and supplies strictly positive curvature weights for L² ∂̄-estimates and bumping arguments (our own). Conversely, embedding a Stein manifold properly into ℂᴺ pulls back \|z\|² to an immediate smooth strictly plurisubharmonic exhaustion (our own).

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “A continuous function f : M → ℝ is called exhaustive if the preimage f⁻¹((−∞, c\]) is compact for all c ∈ ℝ. A plurisubharmonic function f is called strongly plurisubharmonic if the form i∂∂̄f − ω is positive, for some Kähler form ω on M. Theorem of Oka: Let M be a complex manifold, admitting a smooth, exhaustive, strongly plurisubharmonic function. Then M is a Stein manifold. Conversely, any Stein manifold admits such a function.”

**Sources:**

- H. Grauert, On Levi's problem and the imbedding of real-analytic manifolds, Ann. of Math. 68 (1958)

### Pseudoconvex tubes must have convex bases

**Remember:** A tube ω + iℝⁿ has boundary distance depending only on Re z, so Oka's log-distance makes ω convex.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12420. MSC 32T05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A tube is the set of all points of ℂⁿ whose real parts lie in a connected open subset of ℝⁿ, its base.

**Problem.** A tube is a domain of holomorphy, a domain on which some holomorphic function extends to no larger domain, exactly when its base is convex.

**How the definition helps.** In a tube, the distance from z to the boundary is the distance from Re z to the boundary of the base (our own). Oka’s boundary distance theorem makes minus its logarithm plurisubharmonic on a tube of holomorphy, and a plurisubharmonic function of Re z alone is locally convex (our own). Adding \|Re z\|² gives compact sublevels whose components are convex by the local convexity theorem, and the base is their increasing union, so it is convex (our own). Conversely, a tube over a convex base is convex, and every convex domain is a domain of holomorphy (our own).

**Wikipedia:** [Tube domain](https://en.wikipedia.org/wiki/Tube_domain). It says: “Tubes over convex sets are domains of holomorphy.”

**Sources:** none listed.

### Exhaustions yield smooth strongly pseudoconvex subdomains

**Remember:** Smoothing a psh exhaustion and cutting at regular values exhausts any pseudoconvex domain by strict ones.

*True by definition.* Rank \#11782. MSC 32T05 (Domains of holomorphy), 32T15, 32T35. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A domain in ℂⁿ is pseudoconvex if it has a plurisubharmonic exhaustion, a continuous function with compact sublevel sets that is subharmonic on every complex line. A smooth function is strictly plurisubharmonic if its complex Hessian is positive definite everywhere, so its smooth level sets have positive Levi form.

**Problem.** Every pseudoconvex domain in ℂⁿ is an increasing union of relatively compact domains with smooth strongly pseudoconvex boundaries. On such a boundary, the complex Hessian of a defining function is positive on nonzero complex tangent vectors.

**How the definition helps.** Cutting a smooth strictly plurisubharmonic exhaustion at a regular value gives a smooth boundary with positive Levi form. The main work is smoothing the continuous exhaustion and adding \|z\|² for strictness, and Sard’s theorem gives arbitrarily large regular values. Taking the components containing a fixed point gives an increasing union that eventually contains every path from that point (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “This is because once we have a φ as in the definition we can actually find a C∞ exhaustion function.”

**Sources:** none listed.

### Peak points generate the Shilov boundary of holomorphic algebras

**Remember:** A peak function f(x) = 1 with \|f\| &lt; 1 elsewhere forces x into every maximizing set, pinning down Shilov's.

*True by definition.* Rank \#6427. MSC 32T40 (Peak functions), 46J15. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a uniform algebra A ⊆ C(X) (such as A(Ω) = O(Ω) ∩ C(Ω̄) on a bounded domain Ω ⊂ ℂⁿ), a point x ∈ X is a peak point if some f ∈ A satisfies f(x) = 1 and \|f(y)\| &lt; 1 for all y ≠ x. The Shilov boundary is the smallest closed subset F ⊆ X on which every f ∈ A attains its maximum modulus.

**Problem.** Every peak point belongs to the Shilov boundary, and for separable uniform algebras (including A(Ω) on bounded domains) the closure of the set of peak points equals the Shilov boundary.

**How the definition helps.** Any closed maximizing set F must contain every peak point x because the peaking function f attains its strict maximum modulus 1 solely at x (our own). Conversely, Bishop's theorem shows that on metrizable compact spaces, peak points are dense in the Shilov boundary; on a strongly pseudoconvex domain every boundary point is a peak point, whereas on a polydisc only the distinguished torus 𝕋ⁿ peaks (our own).

**Wikipedia:** [Shilov boundary](https://en.wikipedia.org/wiki/Shilov_boundary). It says: “A point x ∈ X is called a peak point for A if there exists a function f ∈ A such that f(x) = 1 and \|f(y)\| &lt; 1 for all y ≠ x. Every peak point belongs to the Shilov boundary. In many classical uniform algebras, the closure of the set of peak points coincides with the Shilov boundary.”

**Sources:**

- E. Bishop, A minimal boundary for function algebras, Pacific J. Math. 9 (1959)
- E. L. Stout, The Theory of Uniform Algebras (1971)

### Increasing unions preserve domains of holomorphy

**Remember:** Characterizing domains of holomorphy by plurisubharmonic boundary distance makes increasing unions immediate.

*Makes the theorem clean to state or prove.* Rank \#11506. MSC 32T05 (Domains of holomorphy), 32E40. arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An increasing sequence of domains G<sub>1</sub> ⊂ G<sub>2</sub> ⊂ … in ℂⁿ is an exhaustion of their union G = ⋃<sub>k</sub> G<sub>k</sub>. Each G<sub>k</sub> is pseudoconvex when −log dist(z, ∂G<sub>k</sub>) is plurisubharmonic.

**Problem.** The Behnke–Stein theorem states that the union of any increasing sequence of domains of holomorphy in ℂⁿ is again a domain of holomorphy.

**How the definition helps.** On G = ⋃ G<sub>k</sub>, the boundary distances d<sub>k</sub>(z) increase monotonically to d(z), so −log d<sub>k</sub>(z) decreases monotonically to −log d(z); decreasing limits preserve plurisubharmonicity, making G pseudoconvex immediately (our own). Converting pseudoconvexity back to domain of holomorphy uses the solution of the Levi problem (or historically, Oka–Weil approximation on nested Runge hulls).

**Wikipedia:** [Behnke–Stein theorem](https://en.wikipedia.org/wiki/Behnke%E2%80%93Stein_theorem). It says: “The Behnke–Stein theorem states that a union of an increasing sequence G<sub>k</sub> ⊂ ℂⁿ (i.e., G<sub>k</sub> ⊂ G<sub>k+1</sub>) of domains of holomorphy is again a domain of holomorphy. ... This is related to the fact that an increasing union of pseudoconvex domains is pseudoconvex and so it can be proven using that fact and the solution of the Levi problem.”

**Sources:**

- H. Behnke and K. Stein, Konvergente Folgen von Regularitätsbereichen und die Meromorphiekonvexität, Math. Ann. 116 (1939)

### Oka disc families test pseudoconvexity geometrically

**Remember:** Forcing a limit analytic disc to stay inside Ω whenever its rim does turns pseudoconvexity into a 1D disc test.

*True by definition.* Rank \#8051. MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous family of analytic discs Q(t) = {φ(u, t) : \|u\| ≤ 1} (holomorphic in \|u\| &lt; 1 for each t ∈ \[0,1\]) with boundary rims B(t) = {φ(u, t) : \|u\| = 1} is an Oka disc family in D if Q(t) ⊂ D for all t &gt; 0 and B(0) ⊂ D. The domain D is Oka pseudoconvex if Q(0) ⊂ D holds for every such family.

**Problem.** An unramified Riemann domain over ℂⁿ is a domain of holomorphy if and only if it is Oka pseudoconvex (the continuity principle / Kontinuitätssatz).

**How the definition helps.** Testing with 1-parameter families of analytic discs directly captures Hartogs-type extension: if Q(0) pierced ∂D while its rim stayed inside D, the Cauchy integral around the rims B(t) would analytically continue every holomorphic function across ∂D (our own). The hard converse is Oka's solution of the Levi problem on unramified Riemann domains.

**Wikipedia:** [Function of several complex variables](https://en.wikipedia.org/wiki/Function_of_several_complex_variables). It says: “If Q(t) ⊂ D (0 &lt; t) and B(0) ⊂ D, Q(t) is called Family of Oka's disk. When Q(0) ⊂ D holds on any family of Oka's disk, D is called Oka pseudoconvex. Oka's proof of Levi's problem was that when the unramified Riemann domain over ℂⁿ was a domain of holomorphy (holomorphically convex), it was proved that it was necessary and sufficient that each boundary point of the domain of holomorphy is an Oka pseudoconvex.”

**Sources:**

- K. Oka, Sur les fonctions analytiques de plusieurs variables IX (1953)
- R. M. Range, Holomorphic Functions and Integral Representations in Several Complex Variables (1986)

### Exhaustions trap holomorphic discs away from boundaries

**Remember:** A psh exhaustion attains maxima on disc rims, trapping every holomorphic disc inside one compact sublevel.

*True by definition.* Rank \#12321. MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain is pseudoconvex if it has a plurisubharmonic exhaustion, a continuous real function with compact sublevel sets that satisfies the subharmonic mean inequality along holomorphic disks.

**Problem.** In a pseudoconvex domain, all holomorphic disks whose rims lie in a fixed compact subset lie in a single compact subset. The disks take their values in the domain and extend continuously to their rims there.

**How the definition helps.** On each disk, the maximum principle bounds the exhaustion by its maximum on the common compact set of rims. So every disk lies in one compact sublevel set.

**Wikipedia:** [Plurisubharmonic function](https://en.wikipedia.org/wiki/Plurisubharmonic_function). It says: “plurisubharmonic functions satisfy the maximum principle”

**Paper or page:** [On Segre-degenerate Levi-flat hypervarieties](https://arxiv.org/abs/2306.07259v2). It says: “Then D lifts to the envelope of holomorphy, that is, any f ∈ 𝒪(Ω) can be analytically continued to a neighborhood of D.”

**Sources:**

- [Kiyoshi Oka, Sur les fonctions analytiques de plusieurs variables IX. Domaines finis sans point critique intérieur, Japanese Journal of Mathematics 23 (1953), 97–155.](https://doi.org/10.4099/jjm1924.23.0_97)

### Smooth plurisubharmonic exhaustions detect weak pseudoconvexity

**Remember:** Defining pseudoconvexity by a smooth psh exhaustion ψ with compact {ψ ≤ c} avoids boundary smoothness.

*True by definition.* Rank \#12494. MSC 32T35 (Exhaustion functions), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain X ⊂ ℂⁿ (or complex manifold) is weakly pseudoconvex if it admits a smooth (or continuous) plurisubharmonic exhaustion function ψ : X → ℝ such that every sublevel set {z ∈ X : ψ(z) ≤ c} is compact in X.

**Problem.** Every pseudoconvex domain in ℂⁿ admits a smooth plurisubharmonic exhaustion function, and this intrinsic condition agrees with Levi pseudoconvexity whenever ∂X is C².

**How the definition helps.** An interior exhaustion function needs no smoothness of ∂X, immediately restricts to subdomains, and stays invariant under biholomorphisms (our own). Smoothing a continuous exhaustion by convolution on compact sublevels upgrades it to C<sup>∞</sup> while preserving plurisubharmonicity (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “One says that G is pseudoconvex (or Hartogs pseudoconvex) if there exists a continuous plurisubharmonic function φ on G such that the set {z ∈ G \| φ(z) &lt; x} is a relatively compact subset of G for all real numbers x. In other words, a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)
- R. M. Range, What is... a Pseudoconvex Domain?, Notices AMS 59 (2012)

### Strong pseudoconvexity excludes boundary holomorphic discs

**Remember:** Positive Levi Hessian on complex tangents forces a positive Laplacian along any boundary disc, ruling it out.

*Rules out counterexamples. Confidence: medium.* Rank \#12727. MSC 32T15 (Strongly pseudoconvex domains), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a smooth boundary be ρ = 0, with ρ negative inside and with nonzero gradient. A complex tangent vector is a tangent vector to the boundary that stays tangent after multiplication by i. The boundary is strongly pseudoconvex if the complex Hessian of ρ is positive on every nonzero complex tangent vector.

**Problem.** The boundary of a strongly pseudoconvex domain contains no nonconstant holomorphic disk, meaning a holomorphic image of the unit disk.

**How the definition helps.** A holomorphic disk h in the boundary makes ρ ∘ h identically zero (our own). At a point where h′ ≠ 0, the vector h′ is complex tangent, because h′ and ih′ are both tangent to the boundary (our own). The Laplacian of ρ ∘ h is 4 times the complex Hessian of ρ on h′, which is positive there (our own). This contradicts the zero Laplacian of the zero function (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “for every p ∈ ∂G and w in the complex tangent space at p”

**Sources:** none listed.

### Analytic polyhedra exhaust every domain of holomorphy

**Remember:** Cutting domains by finitely many \|f<sub>j</sub>\| &lt; 1 builds nested analytic polyhedra exhausting any holomorphy domain.

*Makes the theorem clean to state or prove.* Rank \#11266. MSC 32T05 (Domains of holomorphy), 32E20. arXiv math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An analytic polyhedron inside a domain D ⊂ ℂⁿ is a relatively compact union of connected components of {z ∈ D : \|f<sub>1</sub>(z)\| &lt; 1, …, \|f<sub>m</sub>(z)\| &lt; 1} for finitely many functions f<sub>j</sub> holomorphic on D.

**Problem.** A domain D ⊂ ℂⁿ is a domain of holomorphy if and only if D is the union of an increasing sequence of analytic polyhedra in D.

**How the definition helps.** Each analytic polyhedron is manifestly holomorphically convex because its boundary is separated from any compact subset by one of the defining inequalities \|f<sub>j</sub>\| &lt; 1 (our own). Conversely, given holomorphic convexity, compactness of hulls yields finitely many holomorphic functions strictly larger than 1 on a neighborhood of ∂K̂ while staying &lt; 1 on K, carving out an analytic polyhedron inside D (our own).

**Wikipedia:** [Function of several complex variables](https://en.wikipedia.org/wiki/Function_of_several_complex_variables). It says: “For a domain D ⊂ ℂⁿ the following conditions are equivalent: D is a domain of holomorphy. D is holomorphically convex. D is the union of an increasing sequence of analytic polyhedrons in D. D is pseudoconvex.”

**Sources:**

- L. Hörmander, An Introduction to Complex Analysis in Several Variables (1990)
- B. V. Shabat, Introduction to Complex Analysis, Part II (1992)

### Strong pseudoconvexity bounds boundary norms by Neumann energy

**Remember:** Positive Levi curvature on complex tangents bounds boundary L² norms directly by the ∂̄-Neumann energy.

*Makes the theorem clean to state or prove.* Rank \#10816. MSC 32T15 (Strongly pseudoconvex domains), 32W05. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A boundary is strongly pseudoconvex if its defining function ρ, zero on the boundary and negative inside with nonzero gradient, has complex Hessian positive on every nonzero complex tangent vector.

**Problem.** On a smooth bounded strongly pseudoconvex domain, the squared boundary L² norm of a smooth (0,1)-form u is at most a constant times its ∂̄-Neumann energy ‖∂̄u‖² + ‖∂̄\*u‖². The form must satisfy the adjoint boundary condition, which sets its complex normal coefficient to zero.

**How the definition helps.** The adjoint condition makes the boundary values of the form complex tangent (our own). So strong pseudoconvexity bounds their squared length by a constant times the complex Hessian of ρ on them, uniformly because the boundary is compact (our own). The unweighted integration-by-parts identity for the energy bounds the boundary integral of this Hessian by a constant times the energy (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “‖Tϕ\*α‖₁² + ‖Sϕα‖₃²”

**Sources:**

- [J. J. Kohn, Harmonic integrals on strongly pseudo-convex manifolds, I (1963)](https://doi.org/10.2307/1970506)

### Exhaustions survive holomorphic inverse images

**Remember:** Adding φ + ψ ∘ F from source and target psh exhaustions preserves pseudoconvexity on preimages.

*True by definition.* Rank \#12749. MSC 32T05 (Domains of holomorphy), 32T35. arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A domain is pseudoconvex if it has a plurisubharmonic exhaustion φ. This is a continuous real function with compact sublevel sets {φ ≤ c} that satisfies the subharmonic mean inequality on every holomorphic disk.

**Problem.** For a holomorphic map from a pseudoconvex domain, each component of the inverse image of a pseudoconvex open domain is pseudoconvex.

**How the definition helps.** If φ exhausts the source and ψ exhausts the target, then φ + ψ ∘ F passes the disk test on each component of the inverse image (our own). Both terms are bounded below, so each sublevel set confines points to a compact sublevel of φ and their images to a compact sublevel of ψ (our own). Hence the sum is an exhaustion of the component (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Sources:** none listed.

### Local Levi property isolates the local-to-global holomorphy gap

**Remember:** Asking each boundary point for a local non-extendable germ splits local geometry from global Levi gluing.

*True by definition.* Rank \#12551. MSC 32T27 (Geometric and analytic invariants on weakly pseudoconvex boundaries), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A domain Ω ⊂ ℂⁿ has the local Levi property (or is locally pseudoconvex) if every boundary point x ∈ ∂Ω has a neighborhood U admitting a holomorphic function on U ∩ Ω that cannot extend holomorphically across x.

**Problem.** In ℂⁿ, a domain has the local Levi property if and only if it is globally a domain of holomorphy (the Levi problem solved by Oka, Bremermann, Norguet, and Hörmander).

**How the definition helps.** Formulating the local Levi property splits the characterization into an easy local necessary check (every pseudoconvex domain has local singular functions on small balls) and a single crisp global gluing problem: upgrading local obstructions into one global holomorphic function via ∂̄-cohomology or Oka–Weil approximation (our own).

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “Ω has local Levi property – for every point x ∈ ∂Ω there exists a neighbourhood U of x and f holomorphic on U ∩ Ω such that f cannot be extended to any neighbourhood of x. ... The main difficulty lies in proving 6 ⇒ 1, i.e. constructing a global holomorphic function that admits no extension from non-extendable functions defined only locally. This is called the Levi problem.”

**Sources:**

- E. E. Levi, Studii sui punti singolari essenziali delle funzioni analitiche di due o più variabili complesse, Ann. Mat. Pura Appl. 17 (1910)
- Y.-T. Siu, Pseudoconvexity and the problem of Levi, Bull. AMS 84 (1978)

### Levi polynomials give local holomorphic peak functions

**Remember:** Splitting off the quadratic holomorphic Taylor part of ρ exposes strict convexity and builds a local peak.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11862. MSC 32T15 (Strongly pseudoconvex domains), 32T40. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** At a boundary point p, take a real boundary equation ρ that is negative inside with nonzero gradient. Its Levi polynomial P is the holomorphic part of its second-order Taylor expansion at p. Then ρ(z) = 2 Re P(z) + H(z − p) + o(\|z − p\|²), where H is the complex Hessian of ρ at p.

**Problem.** Each point of a C² strongly pseudoconvex boundary has a local holomorphic peak function. It equals one at that point and has modulus below one everywhere else on the nearby closure.

**How the definition helps.** When H is positive definite, the expansion gives Re P &lt; 0 at every other nearby point where ρ ≤ 0, so exp P is a local peak function (our own). Strong pseudoconvexity makes H positive on complex tangents, and replacing ρ by exp(Aρ) − 1 for large A makes it positive in all directions (our own).

**Paper or page:** [A Solution Operator for the ∂̄ Equation in Sobolev Spaces of Negative Index](https://arxiv.org/abs/2111.09245v2). It says: “is strictly plurisubharmonic in a neighborhood ω of bΩ”

**Sources:** none listed.

### Logarithmic potentials turn zero divisors into currents

**Remember:** Writing the zero current as (i/π)∂∂̄ log\|f\| makes divisor currents additive under multiplication by the log rule.

*True by definition. Confidence: medium.* Rank \#5956. MSC 32U40 (Currents), 32A60. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The zero current of a nonzero holomorphic function f is (i/π)∂∂̄ log\|f\|, taken in the sense of distributions. It sends a test form ψ to (i/π)∫ ∂∂̄ log\|f\| ∧ ψ.

**Problem.** On a connected complex manifold, the zero current of a product of two nonzero holomorphic functions equals the sum of their zero currents.

**How the definition helps.** The logarithm turns the product into a sum, log\|fg\| = log\|f\| + log\|g\|, and ∂∂̄ is linear (our own). The Poincaré–Lelong formula says that this current is integration over the zero hypersurfaces of f, each counted with its vanishing order.

**Paper or page:** [Induced Fubini-Study metrics on strictly pseudoconvex CR manifolds and zeros of random CR functions](https://arxiv.org/abs/2401.09143v1). It says: “(\[Div(f)\], ψ) = (i/π) ∫₍G₎ ∂∂̄ log(\|f\|) ∧ ψ”

**Sources:** none listed.

### Pairing with positive test forms defines positive currents

**Remember:** Defining positive (p,p)-currents by pairing nonnegatively with positive test forms closes them under limits.

*True by definition.* Rank \#5953. MSC 32U40 (Currents), 32C30. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a complex n-manifold M, a (p,q)-current is a continuous linear functional on compactly supported smooth (n−p, n−q)-forms (equivalently a differential form with distribution coefficients). A positive current is a real (p,p)-current taking nonnegative values on all strongly positive compactly supported test forms.

**Problem.** Every positive current has measure coefficients (order zero), is closed under weak limits, and unifies smooth Kähler forms with integration currents of singular complex analytic subvarieties.

**How the definition helps.** Testing positivity by duality against smooth positive forms replaces pointwise differential inequalities by a closed convex cone condition, so Riesz representation automatically upgrades positive currents to Borel measures and weak compactness holds on bounded mass sets (our own). Showing that integration over a singular analytic variety defines a closed positive current requires Lelong's finite-volume theorem (our own).

**Wikipedia:** [Positive current](https://en.wikipedia.org/wiki/Positive_current). It says: “Currents on M are (by definition) differential forms with coefficients in distributions ... Now, let M be a complex manifold. The Hodge decomposition Λⁱ(M) = ⨁<sub>p+q=i</sub> Λ<sup>p,q</sup>(M) is defined on currents, in a natural way, the (p,q)-currents being functionals on Λ<sub>c</sub><sup>p,q</sup>(M). A positive current is defined as a real current of Hodge type (p,p), taking non-negative values on all positive (p,p)-forms.”

**Sources:**

- P. Lelong, Intégration sur un ensemble analytique complexe, Bull. SMF 85 (1957)
- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Pluripolar sets isolate negligible −∞ loci of psh functions

**Remember:** Capturing subsets of {u = −∞} for psh u ≢ −∞ defines pluripolar sets, the exact zero-measure negligible sets of ℂⁿ.

*True by definition.* Rank \#11545. MSC 32U15 (General pluripotential theory), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A subset P of a domain G ⊂ ℂⁿ is complete pluripolar if P = {z ∈ G : f(z) = −∞} for some plurisubharmonic function f ≢ −∞ on G, and pluripolar if it is contained in such a set.

**Problem.** Every proper analytic subvariety is pluripolar, and every pluripolar set in ℂⁿ has zero Lebesgue measure and Hausdorff dimension at most 2n − 2 (and by Josefson's theorem every locally pluripolar set is globally pluripolar).

**How the definition helps.** For any nonzero holomorphic function f, log\|f\| is plurisubharmonic with −∞ locus equal to {f = 0}, making analytic varieties automatically pluripolar (our own). Fubini's theorem on complex lines along which u ≢ −∞ yields zero 2n-dimensional measure and Hausdorff dimension ≤ 2n − 2, while Josefson's global theorem requires deep polynomial-envelope estimates (our own).

**Wikipedia:** [Pluripolar set](https://en.wikipedia.org/wiki/Pluripolar_set). It says: “Let G ⊂ ℂⁿ and let f : G → ℝ ∪ {−∞} be a plurisubharmonic function which is not identically −∞. The set P := {z ∈ G \| f(z) = −∞} is called a complete pluripolar set. A pluripolar set is any subset of a complete pluripolar set. Pluripolar sets are of Hausdorff dimension at most 2n − 2 and have zero Lebesgue measure. If f is a holomorphic function then log\|f\| is a plurisubharmonic function. The zero set of f is then a pluripolar set if f is not the zero function.”

**Sources:**

- B. Josefson, On the equivalence between locally polar and globally polar sets for plurisubharmonic functions on ℂⁿ, Ark. Mat. 16 (1978)
- M. Klimek, Pluripotential Theory (1991)

### Logarithmic growth equates Lelong numbers with vanishing order

**Remember:** Defining ν(u,a) as lim inf u(z)/log\|z − a\| makes ν(log\|f\|,a) equal the exact vanishing order of holomorphic f.

*True by definition.* Rank \#10852. MSC 32U25 (Lelong numbers), 32A60. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Lelong number of a plurisubharmonic function u at a is the lower limit of u(z)/log\|z − a\| as z approaches a.

**Problem.** If a nonzero holomorphic function vanishes to order m at a point, the Lelong number of its logarithmic modulus there is m.

**How the definition helps.** The first nonzero Taylor term gives \|f(z)\| ≤ C\|z − a\|ᵐ near a (our own). Taking logarithms and dividing by log\|z − a\| reverses the inequality and gives a lower limit at least m (our own). Along any line where the leading term does not vanish identically, the ratio tends to m (our own).

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “The Lelong number of a plurisubharmonic function φ at a point x of ℂⁿ is liminf<sub>z→x</sub> φ(z)/log \|z−x\|.”

**Sources:** none listed.

### Hyperconvexity forces pluricomplex Green functions to vanish at ∂Ω

**Remember:** A negative continuous psh exhaustion builds a barrier below G(z,a), forcing the Green function to 0 on ∂Ω.

*Rules out counterexamples. Confidence: medium.* Rank \#10590. MSC 32U10 (Plurisubharmonic exhaustion functions), 32U35, 32W20. arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A bounded domain is hyperconvex if it has a negative continuous plurisubharmonic exhaustion. This is a function whose sublevel sets below each negative value have compact closure inside, so it tends to zero at every boundary point (our own). The Green function with pole a is the largest nonpositive plurisubharmonic function bounded above by log\|z − a\| plus a constant near a.

**Problem.** On a bounded hyperconvex domain, the Green function with an interior pole tends to zero at every boundary point.

**How the definition helps.** Paste a large multiple of the exhaustion, used near the boundary, to log\|z − a\| minus a constant, used near the pole, by taking their maximum in between (our own). The result is one of the functions in the definition of the Green function, so the Green function lies above a function that tends to zero at the boundary (our own). The Green function is nonpositive, so its limit at the boundary is zero (our own). In a punctured ball, which is not hyperconvex, such functions extend through the puncture, where the Green function stays negative (our own).

**Paper or page:** [Pluricomplex Green Functions on Stein Manifolds and Certain Linear Topological Invariants](https://arxiv.org/abs/2112.13212). It says: “There exists a negative plurisubharmonic function on M that has a relatively compact sublevel set containing ζ₀.”

**Sources:**

- [Jean-Pierre Demailly, Mesures de Monge-Ampère et mesures pluriharmoniques](https://doi.org/10.1007/BF01161920)

### Equilibrium potentials cast set capacity as an obstacle minimum

**Remember:** Defining capacity via the minimum-energy obstacle potential makes negligible-set detection variational.

*Makes the theorem clean to state or prove.* Rank \#10871. MSC 32U20 (Capacity theory and generalizations), 31C15. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In classical potential theory (and its pluripotential counterpart, Bedford–Taylor Monge–Ampère capacity), the capacity of a set E relative to a domain D is the total mass of the equilibrium measure μ associated to the capacitary potential u solving the obstacle problem above 1<sub>E</sub> (or the supremum of ∫<sub>E</sub> (ddᶜv)ⁿ over psh v with −1 ≤ v ≤ 0, our own).

**Problem.** The capacitary potential attains the minimum potential energy and uniquely characterizes negligible (polar or pluripolar) sets as precisely the sets of capacity zero (our own).

**How the definition helps.** Casting capacity as an obstacle variational problem makes monotonicity, subadditivity, and convergence under increasing/decreasing set limits transparent from energy comparison (our own). In ℂⁿ, replacing the Laplacian by the complex Monge–Ampère operator (ddᶜv)ⁿ extends this variational capacity to characterize pluripolar sets via Bedford–Taylor quasicontinuity (our own).

**Wikipedia:** [Capacity of a set](https://en.wikipedia.org/wiki/Capacity_of_a_set). It says: “The minimum energy is achieved by a function known as the capacitary potential of E with respect to D, and it solves the obstacle problem on D with the obstacle function provided by the indicator function of E. The capacitary potential is alternately characterized as the unique solution of the equation with the appropriate boundary conditions.”

**Sources:**

- E. Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Math. 149 (1982)
- T. Ransford, Potential Theory in the Complex Plane (1995)

### Fekete transfinite diameter equates point spread with capacity

**Remember:** Maximizing geometric-mean pairwise distances defines transfinite diameter and equates it with capacity.

*True by definition.* Rank \#12896. MSC 32U20 (Capacity theory and generalizations), 32U35. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact set D ⊂ ℂ (and analogously via Vandermonde determinants of monomials in ℂⁿ, our own), let d<sub>n</sub>(D) be the supremum of the geometric mean of pairwise distances among n points in D (attained by Fekete sets). The transfinite diameter (Fekete constant) is d(D) = lim<sub>n→∞</sub> d<sub>n</sub>(D).

**Problem.** The Fekete–Szegő theorem proves that the transfinite diameter d(D), the Chebyshev constant of monic polynomials on D, and the logarithmic capacity of D all coincide (and Zaharjuta–Berman–Boucksom generalize this equality to ℂⁿ via Monge–Ampère energy, our own).

**How the definition helps.** Defining d<sub>n</sub>(D) as a discrete Vandermonde extremum makes submultiplicativity give existence of the limit immediately and connects point configurations directly to polynomial sup-norms (our own). In several complex variables, matching the multivariable transfinite diameter to the equilibrium Monge–Ampère measure requires deep pluripotential asymptotics (our own).

**Wikipedia:** [Conformal radius](https://en.wikipedia.org/wiki/Conformal_radius). It says: “In other words, d<sub>n</sub>(D) is the supremum of the geometric mean of pairwise distances of n points in D. Since D is compact, this supremum is actually attained by a set of points. Any such n-point set is called a Fekete set. The limit d(D) := lim<sub>n→∞</sub> d<sub>n</sub>(D) exists and it is called the Fekete constant. ... Michael Fekete and Gábor Szegő proved that these constants are equal.”

**Sources:**

- V. P. Zaharjuta, Transfinite diameter, Chebyshev constants, and capacity for compacta in ℂⁿ, Math. USSR Sb. 25 (1975)
- R. Berman and S. Boucksom, Growth of balls of holomorphic sections and energy at equilibrium, Invent. Math. 181 (2010)

### Logarithmic poles make pluricomplex Green functions contract

**Remember:** Defining G(z,a) as the supremum of negative psh functions with log poles makes holomorphic maps contract G.

*True by definition. Confidence: medium.* Rank \#11718. MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a bounded domain D in ℂⁿ, a test with pole a is a nonpositive plurisubharmonic function u. It must satisfy u(z) ≤ log\|z − a\| + C near a, for some constant C. The pluricomplex Green function G(z,a) of D is the supremum of all such tests.

**Problem.** Let F be a holomorphic map from a bounded domain D to a bounded domain E. Then the Green function of E at (F(z),F(a)) is at most the Green function of D at (z,a).

**How the definition helps.** Composing a test for E at F(a) with F gives a test for D at a, because F is locally Lipschitz, so log\|F(z) − F(a)\| ≤ log\|z − a\| + C near a (our own). Taking the supremum gives the inequality (our own).

**Paper or page:** [Pluricomplex Green Functions on Stein Manifolds and Certain Linear Topological Invariants](https://arxiv.org/abs/2112.13212). It says: “M possesses a semi-proper pluricomplex Green function with a strict logarithmic pole at ζ₀.”

**Sources:**

- [Maciej Klimek, Invariant pluricomplex Green functions](https://doi.org/10.4064/-31-1-207-226)

### Pointwise maxima preserve pseudoconvex intersections

**Remember:** Taking max(φ₁, …, φ<sub>k</sub>) stays psh with compact sublevels, preserving pseudoconvexity on finite intersections.

*True by definition.* Rank \#12648. MSC 32U10 (Plurisubharmonic exhaustion functions), 32T05. arXiv math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A domain in ℂⁿ is pseudoconvex if it has a plurisubharmonic exhaustion. This is a continuous function with compact sublevel sets that satisfies the mean value inequality on every disk in every complex line.

**Problem.** Each connected component of a finite intersection of pseudoconvex domains is pseudoconvex.

**How the definition helps.** The maximum of the exhaustions is continuous and plurisubharmonic, and each of its sublevel sets is an intersection of compact sublevel sets (our own). On each component these sets stay compact, so the maximum is an exhaustion there (our own).

**Wikipedia:** [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “In other words, a domain is pseudoconvex if G has a continuous plurisubharmonic exhaustion function.”

**Sources:** none listed.

### Current densities make Lelong numbers additive

**Remember:** Defining the Lelong number as the local density of the Laplacian measure makes it additive on psh sums.

*True by definition.* Rank \#13138. MSC 32U25 (Lelong numbers), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let u be a plurisubharmonic function, finite somewhere on a domain in ℂⁿ, and let μ be its Laplacian measure. The Lelong number of u at a is the limit of a constant times μ(B(a,r))/r²ⁿ⁻² as r decreases to zero. The constant makes log\|z − a\| have Lelong number one.

**Problem.** For two plurisubharmonic functions, each finite somewhere on the domain, the Lelong number of their sum equals the sum of their Lelong numbers.

**How the definition helps.** The Laplacian of a sum is the sum of the Laplacians, so the ball masses add before the limit is taken (our own). Lelong’s monotonicity formula shows each limit exists, so the limit of the sum is the sum of the limits. The equivalent definition by a lower limit of logarithmic growth does not visibly add, since lower limits need not distribute over sums (our own).

**Wikipedia:** [Lelong number](https://en.wikipedia.org/wiki/Lelong_number). It says: “Similarly a plurisubharmonic function also has a Lelong number at a point.”

**Sources:**

- [Jean-Pierre Demailly, Complex Analytic and Differential Geometry, Chapter III](https://www-fourier.univ-grenoble-alpes.fr/~demailly/manuscripts/agbook.pdf)

### Degree scaling bounds extremal polynomial envelopes

**Remember:** Taking the supremum of log-growth psh functions ≤ 0 on E scales by degree d under polynomial pullbacks.

*True by definition.* Rank \#12879. MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U05. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The extremal function V(E) of a compact set E in ℂⁿ is the supremum of all tests for E. A test is a plurisubharmonic function u that is nonpositive on E and satisfies u(z) ≤ log\|z\| + C for large \|z\|. The constant C depends on u.

**Problem.** For a polynomial map h of degree d ≥ 1, V(h(E))(h(w)) ≤ d V(E)(w) at every point w.

**How the definition helps.** If u is a test for h(E), then u ∘ h is plurisubharmonic, nonpositive on E, and grows at most like d log\|w\| + C, because \|h(w)\| grows at most like \|w\|ᵈ (our own). So (u ∘ h)/d is a test for E, and taking the supremum gives the inequality (our own).

**Paper or page:** [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171). It says: “Then, for every w ∈ ℂᵏ, L<sub>h(E)</sub>(h(w)) ≤ d · L<sub>E</sub>(w).”

**Sources:**

- [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171)
- [Józef Siciak, Extremal plurisubharmonic functions in ℂⁿ, Annales Polonici Mathematici 39 (1981), 175–211](https://doi.org/10.4064/ap-39-1-175-211)

### Pluricomplex Green envelopes are maximal off the pole

**Remember:** Taking the largest negative psh function with a log pole forces its Monge–Ampère measure to vanish away from a.

*True by definition.* Rank \#12886. MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32W20. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A bounded domain is hyperconvex if it has a negative continuous plurisubharmonic exhaustion function. Its Green function with pole a is the largest nonpositive plurisubharmonic function that is at most log\|z − a\| plus a constant near a.

**Problem.** On a bounded hyperconvex domain, the Green function has zero Monge–Ampère measure, the top power of its complex Hessian, away from its pole.

**How the definition helps.** A local raise away from a, pasted in by a maximum, would give a larger admissible function, so the Green function is maximal there (our own). It is locally bounded away from its pole, and Bedford and Taylor show that a locally bounded maximal plurisubharmonic function has zero Monge–Ampère measure.

**Paper or page:** [The pluricomplex Poisson kernel for convex finite type domains](https://arxiv.org/abs/2509.26230). It says: “Then u is maximal if and only if (ddᶜu)ⁿ = 0.”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)
- [Jean-Pierre Demailly, Mesures de Monge-Ampère et mesures pluriharmoniques](https://doi.org/10.1007/BF01161920)

### Real-analytic data avoid Lewy's non-solvability obstruction

**Remember:** Convergent power series let Cauchy–Kovalevskaya solve Lewy's tangential CR equation locally where smooth data fail.

*Rules out counterexamples.* Rank \#9318. MSC 32V20 (Analysis on CR manifolds), 32V05. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Take the hypersurface Im w = \|z\|² in ℂ², with coordinates z = x + iy and t = Re w. Its tangential Cauchy–Riemann operator is L = ∂/∂z̄ − iz ∂/∂t. A function f is real analytic if it has a convergent power series in x, y and t near each point.

**Problem.** The equation Lu = f has a local analytic solution for every real analytic f. This fails for general smooth f.

**How the definition helps.** A real analytic f has a convergent power series, so the Cauchy–Kovalevskaya theorem applies to Lu = f. It applies because L has coefficient ½ on ∂/∂x, so the equation gives ∂u/∂x from the other derivatives (our own). Lewy’s example gives a smooth f for which no local solution exists.

**Wikipedia:** [Lewy's example](https://en.wikipedia.org/wiki/Lewy%27s_example). It says: “Note that if F is analytic, then the Cauchy–Kovalevskaya theorem implies that there exists a solution.”

**Sources:**

- [Hans Lewy, An Example of a Smooth Linear Partial Differential Equation Without Solution (1957)](https://doi.org/10.2307/1970121)

### Tangential ∂̄<sub>b</sub> annihilation defines boundary CR functions

**Remember:** Defining CR functions as ker(∂̄<sub>b</sub>) via df\|<sub>L̄</sub> = 0 turns boundary holomorphic traces into an intrinsic algebra.

*True by definition.* Rank \#10221. MSC 32V10 (CR functions), 32V05. arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a CR manifold (M, L), the tangential Cauchy–Riemann operator ∂̄<sub>b</sub> maps a function f to the restriction ∂̄<sub>b</sub> f = df\|<sub>L̄</sub> on the conjugate subbundle L̄. A CR function is a solution of ∂̄<sub>b</sub> f = 0.

**Problem.** The CR functions on M form an algebra under pointwise multiplication, contain the boundary restrictions of all ambient holomorphic functions, and provide the coordinate functions of every CR embedding into ℂᴺ.

**How the definition helps.** Since ∂̄<sub>b</sub> acts by derivations along L̄, the Leibniz rule immediately makes ker(∂̄<sub>b</sub>) closed under pointwise products and sums, and restricting ∂̄F = 0 to L̄ ⊂ T<sup>0,1</sup>ℂⁿ forces every holomorphic trace to be CR (our own). Deciding whether enough global or local CR functions exist to separate points is the deep CR embedding problem (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “It gives rise to a canonical differential operator mapping locally defined functions to local sections of the dual bundle L\*. This is the ∂̄<sub>b</sub>-operator; it is defined by ∂̄<sub>b</sub> f = df↾L̄. ... A CR-function, which is a generalization of a holomorphic function, is a solution to the system of equations ∂̄<sub>b</sub> f = 0. ... It is easy to show that this null-space is an algebra with point-wise multiplication.”

**Sources:**

- A. Boggess, CR Manifolds and the Tangential Cauchy–Riemann Complex (1991)
- M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)

### Real-analytic involutivity yields local CR embeddings

**Remember:** Complexifying a real-analytic involutive CR bundle lets holomorphic Frobenius build local embedding charts.

*Rules out counterexamples.* Rank \#11599. MSC 32V30 (Embeddings of CR manifolds), 32V05. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Cauchy–Riemann structure is an involutive bundle L of complex tangent directions that meets its conjugate only at zero. It is real analytic if L has local bases whose coefficients are convergent power series.

**Problem.** Every manifold with a real analytic Cauchy–Riemann structure embeds locally into some ℂᴺ so that L becomes the antiholomorphic tangent directions of the image. The real tangent spaces of the image span the ambient tangent spaces over ℂ.

**How the definition helps.** Convergent power series extend holomorphically, so a local basis of L and its bracket identities extend to a complexification of the manifold (our own argument). There the holomorphic Frobenius theorem gives functions killed by the extended directions (our own argument). On the real manifold these functions have independent differentials and no nonzero real vector in their common kernel, so they give the embedding. Nirenberg’s smooth counterexample lacks enough local solutions for an embedding.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Nirenberg constructs a single, non-vanishing complex vector field P”

**Sources:**

- [Louis Nirenberg, On a question of Hans Lewy (1974)](https://doi.org/10.1070/rm1974v029n02abeh003856)

### Maximal ∂-rank defines generic embedded CR submanifolds

**Remember:** Requiring ∂F₁ ∧ … ∧ ∂F<sub>k</sub> ≠ 0 forces TM to span Tℂⁿ over ℂ, fixing constant CR dimension on submanifolds.

*True by definition.* Rank \#11955. MSC 32V40 (Real submanifolds in complex manifolds), 32V05. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth real submanifold M = {F<sub>1</sub> = … = F<sub>k</sub> = 0} ⊂ ℂⁿ of real codimension k is generic if the complex-linear differentials satisfy ∂F<sub>1</sub> ∧ … ∧ ∂F<sub>k</sub> ≠ 0 everywhere, equivalently T<sub>p</sub> M + i T<sub>p</sub> M = T<sub>p</sub> ℂⁿ at every p ∈ M.

**Problem.** Every generic real submanifold M ⊂ ℂⁿ of codimension k is automatically an embedded CR manifold of constant CR dimension n − k (with no CR singularities).

**How the definition helps.** Ordinary real independence dF<sub>1</sub> ∧ … ∧ dF<sub>k</sub> ≠ 0 allows complex tangents to jump in dimension (as at complex tangencies of a real surface in ℂ²), whereas requiring ∂F<sub>1</sub> ∧ … ∧ ∂F<sub>k</sub> ≠ 0 fixes the rank of ker(∂F<sub>1</sub>, …, ∂F<sub>k</sub>) at n − k everywhere and makes L = T<sup>1,0</sup>ℂⁿ ∩ ℂTM a smooth involutive bundle (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Suppose that the complex-linear part of the differential of this system has maximal rank, in the sense that the differentials satisfy the following independence condition: ∂F<sub>1</sub> ∧ ⋯ ∧ ∂F<sub>k</sub> ≠ 0. Note that this condition is strictly stronger than needed to apply the implicit function theorem: in particular, M is a manifold of real dimension 2n − k. We say that M is a generic embedded CR submanifold of CR codimension k. The adjective generic indicates that the tangent space TM spans the tangent space of ℂⁿ over complex numbers.”

**Sources:**

- A. Boggess, CR Manifolds and the Tangential Cauchy–Riemann Complex (1991)
- M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)

### Real analyticity flattens Levi-flat hypersurfaces holomorphically

**Remember:** Analytic leaf coordinates of a real-analytic Levi-flat hypersurface complexify to flatten it to a hyperplane.

*Rules out counterexamples.* Rank \#10230. MSC 32V40 (Real submanifolds in complex manifolds), 32V05. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A real hypersurface in ℂⁿ is Levi-flat if it is locally foliated by complex hypersurfaces. It is real analytic if its local defining equations can be chosen as convergent real power series.

**Problem.** A real analytic Levi-flat hypersurface is locally a real hyperplane in holomorphic coordinates.

**How the definition helps.** Analytic Frobenius gives leaf coordinates that depend analytically on the transverse parameter, and their holomorphic extensions straighten the leaves to a hyperplane (our own). The product of complex space with a smooth plane curve that fails real analyticity at a point is Levi-flat (our own). Holomorphic flattening would make that curve real analytic, so analyticity is needed (our own).

**Paper or page:** [Levi-flats in ℂℙⁿ: a survey for nonexperts](https://arxiv.org/abs/2501.15710v2). It says: “If p∈M⊂ℂⁿ is a real analytic Levi flat hypersurface, then there exists a neighbourhood U of p in ℂⁿ and a biholomorphic map”

**Sources:** none listed.

### Levi bracket definition makes Levi rank CR-invariant

**Remember:** Defining the Levi form by (1/2i)\[X,Ȳ\] mod (L + L̄) uses only L and brackets, making Levi rank CR-invariant.

*True by definition.* Rank \#12131. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let L be the bundle of type (1,0) tangent vectors on a smooth real hypersurface in ℂⁿ. To pair v, w in L at a point p, extend them to sections X, Y of L. The Levi form of v and w is (1/2i)\[X,Ȳ\] at p modulo L + L̄.

**Problem.** A diffeomorphism of hypersurfaces that carries the bundle L of one onto that of the other preserves the rank of the Levi form.

**How the definition helps.** The Levi form uses only L and brackets. A diffeomorphism that carries L onto L also carries brackets and the quotient by L + L̄ (our own argument). So it carries one Levi form onto the other and keeps the rank (our own argument). The usual complex Hessian test agrees with this Levi form up to a nonzero factor.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “h(v,w) = (1/2i)\[v,w̄\] mod L ⊕ L̄, v,w ∈ L.”

**Sources:** none listed.

### Involutivity gives the tangential Cauchy–Riemann complex

**Remember:** Bracket-closure of L with L ∩ L̄ = 0 makes exterior differentiation descend to a square-zero ∂̄<sub>b</sub> complex.

*True by definition.* Rank \#12282. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Cauchy–Riemann structure is a bundle L of complex tangent directions that meets its conjugate only at zero and is involutive. Involutive means that brackets of fields in L stay in L. Tangential forms are complex forms restricted to L, that is, ordinary forms modulo those that vanish on L.

**Problem.** On a manifold with a Cauchy–Riemann structure, exterior differentiation defines a differential on tangential forms, and its square vanishes.

**How the definition helps.** Involutivity makes d send forms that vanish on L to forms that vanish on L, by the formula dω(X,Y) = Xω(Y) − Yω(X) − ω(\[X,Y\]) (our own argument). So d descends to tangential forms, and d² = 0 descends with it.

**nLab:** [CR manifold](https://ncatlab.org/nlab/show/CR+manifold). It says: “such that \[L, L\] ⊂ L and L ∩ L̄ = {0}.”

**Sources:** none listed.

### Nonzero Levi brackets characterize hypersurfaces of type two

**Remember:** Since brackets within L stay in L, spanning the missing normal direction at step two equals a nonzero Levi form.

*True by definition.* Rank \#12446. MSC 32V35 (Finite-type conditions on CR manifolds), 32V05. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Bracket type at p is the least bracket length at which complex tangent fields, their conjugates and their repeated brackets span the complexified tangent space. On a real hypersurface, the fields of both types span all but one direction, and the Levi form records the mixed brackets \[X,Ȳ\] modulo them.

**Problem.** A real hypersurface has bracket type two at p exactly when its Levi form is nonzero at p.

**How the definition helps.** Brackets within one type stay in the span of the fields, so only mixed brackets can reach the missing direction (our own argument). Type two therefore means some \[X,Ȳ\] at p is nonzero modulo the fields, which is the Levi form being nonzero. The usual complex Hessian version agrees, by differentiating a one-form that vanishes on the complex tangents.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “The Levi form gives the length of the projection of \[v,w̄\] in the T-direction.”

**Sources:** none listed.

### Finite bracket type forces real-valued CR functions to be constant

**Remember:** Real CR functions vanish under both L and L̄, so finite bracket generation kills their full differential.

*Rules out counterexamples. Confidence: medium.* Rank \#11203. MSC 32V10 (CR functions), 32V35. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Cauchy–Riemann function has derivative zero along every antiholomorphic tangent field. Finite bracket type means that those fields, their conjugates, and their repeated brackets span all complexified tangent directions at each point.

**Problem.** Every real-valued smooth Cauchy–Riemann function on a connected manifold of finite bracket type is constant.

**How the definition helps.** A real Cauchy–Riemann function is also killed by the conjugate fields, by conjugating the equations (our own argument). Brackets of fields that kill a function kill it too, so finite type makes its differential zero and connectedness makes it constant. On the flat hypersurface Im w = 0 in ℂ², Re w is a nonconstant real solution.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044). It says: “it is of Bloom-Graham finite type at p”

**Sources:** none listed.

### Levi nondegeneracy makes contact planes

**Remember:** A nonsingular Levi pairing dθ on (1,0) and (0,1) tangents forces complex tangents H = ker θ to be contact.

*True by definition.* Rank \#12619. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth real hypersurface in ℂⁿ, let H be the bundle of complex tangent planes and θ a local real one-form with kernel H. The (1,0) directions are the complex vectors V − iJV with V in H, where J is multiplication by i. The hypersurface is Levi nondegenerate if dθ pairs the (1,0) directions with their conjugates nonsingularly.

**Problem.** Levi nondegeneracy makes H a contact structure, meaning that dθ has zero kernel on H.

**How the definition helps.** Brackets within one type stay in H, so dθ vanishes on two vectors of the same type and only the mixed pairing can detect a kernel (our own argument). Nonsingularity of that pairing makes the kernel of dθ on H zero.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “In the strictly pseudoconvex case this bundle defines a contact structure on M, with α a contact form.”

**Sources:** none listed.

### Zero Webster torsion makes the Reeb flow preserve CR structure

**Remember:** Defining Webster torsion as τ(T,X) makes vanishing torsion equivalent to the Reeb flow preserving the CR structure.

*Makes the theorem clean to state or prove.* Rank \#11277. MSC 32V05 (CR structures, CR operators, and generalizations), 32V20. arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a strictly pseudoconvex Cauchy–Riemann manifold with contact form θ, let J be the complex structure on ker θ. Let T be the Reeb field, with θ(T) = 1 and dθ(T,·) = 0. Webster torsion is A(X) = τ(T,X), where τ is the torsion of the Tanaka–Webster connection, the canonical connection that preserves θ, J and T.

**Problem.** The local flow of T preserves the complex tangent planes and their complex structure exactly when Webster torsion vanishes.

**How the definition helps.** The connection preserves T and J, so the derivative of J along the flow of T is X ↦ −A(JX) + JA(X) (our own calculation). The identity A(JX) = −JA(X) makes this 2JA(X), which vanishes exactly when A does (our own). The defining equations for T already make its flow preserve θ and its kernel.

**Paper or page:** [On the second coefficient of the asymptotic expansion of Boutet de Monvel--Sjöstrand](https://arxiv.org/abs/2012.15456). It says: “τ(T, JU) = −Jτ(T, U)”

**Sources:**

- [S. M. Webster, Pseudo-Hermitian structures on a real hypersurface (1978)](https://doi.org/10.4310/jdg/1214434345)

### Tanaka–Webster uniqueness makes CR curvature intrinsic

**Remember:** Fixing torsion and preserving θ, J, and Reeb field T yields one canonical connection for CR invariants.

*True by definition.* Rank \#11516. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.DG, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a strictly pseudoconvex Cauchy–Riemann manifold with contact form θ, let J be the complex structure on H = ker θ. Let T be the vector field with θ(T) = 1 and dθ(T,·) = 0. The Tanaka–Webster connection is the unique connection that preserves H, J, dθ and T and meets two torsion conditions stated with θ, J and T.

**Problem.** A diffeomorphism preserving the positive contact form and the complex structure on its kernel preserves the Tanaka–Webster connection and its curvature.

**How the definition helps.** All the defining conditions use only θ and J, because θ fixes T. So a diffeomorphism that preserves θ and J carries the connection to a connection that meets the same conditions. By uniqueness, that is the connection itself, and the curvature is computed from the connection. The Tanaka–Webster theorem proves existence and uniqueness.

**Paper or page:** [On the second coefficient of the asymptotic expansion of Boutet de Monvel--Sjöstrand](https://arxiv.org/abs/2012.15456). It says: “there exists an unique affine connection, called Tanaka–Webster connection”

**Sources:**

- [S. M. Webster, Pseudo-Hermitian structures on a real hypersurface (1978)](https://doi.org/10.4310/jdg/1214434345)

### Levi flatness foliates hypersurfaces by complex leaves

**Remember:** Requiring \[X, Ȳ\] to stay inside complexified H triggers Frobenius and splits a hypersurface into complex leaves.

*Makes the theorem clean to state or prove.* Rank \#12892. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** On a smooth real hypersurface in ℂⁿ, J is multiplication by i, and H is the bundle of tangent vectors V with JV tangent. A field of type (1,0) is a complex field V − iJV with V in H. The hypersurface is Levi-flat if \[X,Ȳ\] takes values in the complexification of H for all fields X, Y of type (1,0).

**Problem.** Every smooth Levi-flat hypersurface locally splits into complex hypersurfaces tangent to H.

**How the definition helps.** Levi flatness supplies exactly the mixed brackets that the Frobenius theorem needs, because brackets within one type already stay in the complexification of H (our own). Frobenius gives real leaves tangent to H (our own). Each leaf has tangent spaces closed under J, so it is a complex hypersurface (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “h(v,w) = (1/2i)\[v,w̄\] mod L ⊕ L̄, v,w ∈ L.”

**Sources:** none listed.

### Complexifying hypersurfaces yields invariant Segre sets

**Remember:** Treating z̄ as an independent variable w̄ gives complex varieties Q(w) preserved by every local holomorphic map.

*True by definition. Confidence: medium.* Rank \#11534. MSC 32V05 (CR structures, CR operators, and generalizations). arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A smooth real analytic hypersurface has a real-valued analytic defining function ρ(z,z̄) with nonzero gradient. Its Segre variety Q(w) is the set of nearby z with ρ(z,w̄) = 0. Here w̄ replaces z̄ in the power series of ρ as an independent variable.

**Problem.** A holomorphic map sending one such hypersurface into another sends each nearby Segre variety into the Segre variety of the image point, locally.

**How the definition helps.** If F maps the source into the target, then ρ′(F(z), F̄(z̄)) vanishes where ρ vanishes, for the target defining function ρ′ (our own). So it equals a(z,z̄)ρ(z,z̄) for a real analytic a, because ρ can serve as a coordinate (our own). Replacing z̄ by w̄ in this identity of power series gives ρ′(F(z), F̄(w̄)) = a(z,w̄)ρ(z,w̄) (our own). So ρ(z,w̄) = 0 puts F(z) in the Segre variety of F(w) (our own).

**Paper or page:** [Orthogonal pair and a rigidity problem for Segre maps between hyperquadrics](https://arxiv.org/abs/2109.09340). It says: “A local holomorphic Segre map from ℋⁿ into ℋᴺ is a local orthogonal pair from ℙ¹,ⁿ to ℙ¹,ᴺ.”

**Sources:**

- [M. S. Baouendi, P. Ebenfelt, and L. P. Rothschild, Real Submanifolds in Complex Space and Their Mappings (1999)](https://doi.org/10.1515/9781400883967)

### Inverse-Hessian weights solve ∂̄ with L² bounds

**Remember:** Measuring ∂̄-closed forms by the inverse Hessian of a psh weight turns existence into an L² duality bound.

*Makes the theorem clean to state or prove.* Rank \#2552. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let ϕ be a smooth real weight whose complex Hessian H = (∂²ϕ/∂zⱼ∂z̄ₖ) is positive definite. The dual norm of a (0,1)-form f measures f by the inverse Hessian: its square is ∫ ⟨H⁻¹f,f⟩ exp(−ϕ) dV.

**Problem.** On a pseudoconvex domain in ℂⁿ, let f be a (0,1)-form with ∂̄f = 0 in the weak sense and finite dual norm. Then ∂̄u = f has a solution whose L² norm with weight exp(−ϕ) is at most that dual norm.

**How the definition helps.** By Cauchy–Schwarz, \|⟨f,α⟩\|² is at most the squared dual norm of f times ∫ ⟨Hα,α⟩ exp(−ϕ) dV, for every form α (our own). Hörmander’s weighted estimate bounds ∫ ⟨Hα,α⟩ exp(−ϕ) dV by the ∂̄ energy of α, so ‖∂̄\*α‖ controls ⟨f,α⟩ on test forms (our own). Hilbert space duality then gives a solution u with the stated norm (our own).

**Paper or page:** [A bridge connecting convex analysis and complex analysis and L²-estimate of d and ∂̄](https://arxiv.org/abs/2405.08559v2). It says: “we can solve ∂̄u=f with the estimate”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Bochner–Kodaira–Nakano identity turns curvature into ∂̄ vanishing

**Remember:** Splitting Δ″ into Δ′ plus curvature commutator turns bundle positivity directly into ∂̄ cohomology vanishing.

*Makes the theorem clean to state or prove.* Rank \#4541. MSC 32W05 (∂̄ and ∂̄-Neumann operators), 32L20. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a Hermitian holomorphic vector bundle E over a Kähler (or Hermitian) manifold, the Bochner–Kodaira–Nakano identity expresses the antiholomorphic Laplacian Δ″ = ∂̄∂̄\* + ∂̄\*∂̄ in terms of the holomorphic Laplacian Δ′ plus the curvature commutator \[iΘ(E), Λ\] (and torsion terms in the non-Kähler case).

**Problem.** Whenever the curvature operator \[iΘ(E), Λ\] is positive on (p,q)-forms, every harmonic form vanishes, yielding Kodaira–Nakano vanishing and Hörmander–Demailly L² existence theorems for ∂̄.

**How the definition helps.** Because Δ′ is nonnegative, comparing Δ″ to Δ′ + \[iΘ(E), Λ\] immediately bounds ⟨Δ″u, u⟩ below by the curvature quadratic form, forcing Δ″u = 0 ⇒ u = 0 and giving quantitative L² estimates for ∂̄u = f without boundary computations on compact manifolds (our own). Deriving the exact Kähler commutator identities \[∂̄\*, L\] = i∂ carries the algebraic core (our own).

**Wikipedia:** [Bochner–Kodaira–Nakano identity](https://en.wikipedia.org/wiki/Bochner%E2%80%93Kodaira%E2%80%93Nakano_identity). It says: “The Bochner–Kodaira–Nakano identity is an analogue of the Weitzenböck identity for hermitian manifolds, giving an expression for the antiholomorphic Laplacian of a vector bundle over a hermitian manifold in terms of its complex conjugate and the curvature of the bundle and the torsion of the metric of the manifold.”

**Sources:**

- S. Nakano, On complex analytic vector bundles, J. Math. Soc. Japan 7 (1955)
- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Kohn Laplacian □<sub>b</sub> puts tangential CR analysis on a Hilbert footing

**Remember:** Forming □<sub>b</sub> = ∂̄<sub>b</sub> ∂̄<sub>b</sub>\* + ∂̄<sub>b</sub>\* ∂̄<sub>b</sub> makes CR functions its kernel and turns ∂̄<sub>b</sub> solvability into closed range.

*True by definition.* Rank \#5114. MSC 32W10 (∂̄<sub>b</sub> and ∂̄<sub>b</sub>-Neumann operators), 32V20. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a CR manifold M equipped with a contact-induced L² volume form, the Kohn Laplacian on (0,q)-forms is the formally self-adjoint nonnegative operator □<sub>b</sub> = ∂̄<sub>b</sub> ∂̄<sub>b</sub>\* + ∂̄<sub>b</sub>\* ∂̄<sub>b</sub> associated with the tangential Cauchy–Riemann complex.

**Problem.** On a compact strongly pseudoconvex CR manifold, ker(□<sub>b</sub>) on functions equals the space of L² CR functions, and □<sub>b</sub> has closed range (equivalently a positive spectral gap above 0) precisely when M is globally CR embeddable.

**How the definition helps.** Pairing ∂̄<sub>b</sub> with its L² adjoint turns an overdetermined first-order boundary system into a single nonnegative self-adjoint second-order operator whose Hodge decomposition yields canonical minimal-L² solutions of ∂̄<sub>b</sub> u = f whenever □<sub>b</sub> has closed range (our own). Because □<sub>b</sub> is characteristic (non-elliptic), establishing regularity and spectral gaps requires subelliptic estimates (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Associated to the Tangential CR complex is a fundamental object in CR Geometry and Several Complex Variables, the Kohn Laplacian. It is defined as: □<sub>b</sub> = ∂̄<sub>b</sub> ∂̄<sub>b</sub>\* + ∂̄<sub>b</sub>\* ∂̄<sub>b</sub>. ... Functions that are annihilated by the Kohn Laplacian are called CR functions. ... The Kohn Laplacian □<sub>b</sub> is a non-negative, formally self-adjoint operator. It is degenerate and has a characteristic set where its symbol vanishes.”

**Sources:**

- J. J. Kohn and H. Rossi, On the extension of holomorphic functions from the boundary of a complex manifold, Ann. of Math. 81 (1965)
- S.-C. Chen and M.-C. Shaw, Partial Differential Equations in Several Complex Variables (2001)

### Analytic noncharacteristic data guarantee local PDE solutions

**Remember:** Analytic coefficients on noncharacteristic hypersurfaces make power-series recursion solve Cauchy PDEs locally.

*Rules out counterexamples.* Rank \#5757. MSC 32W50 (Other partial differential equations of complex analysis in several variables), 35A10. arXiv math.AP, math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Cauchy problem for a partial differential equation in complex (or real-analytic) variables has analytic data on a noncharacteristic hypersurface when the highest normal derivative can be solved for explicitly as a convergent power series in the remaining derivatives and coordinates (our own).

**Problem.** The Cauchy–Kovalevskaya theorem guarantees a unique local real-analytic (or holomorphic) solution to every analytic noncharacteristic Cauchy initial value problem, in sharp contrast to Lewy's smooth counterexample.

**How the definition helps.** Solving for the highest normal derivative determines every Taylor coefficient of the solution uniquely by recursion from the initial data, and majorant power series prove local convergence directly (our own). Dropping real analyticity destroys both recursion and convergence, allowing nonsolvable smooth equations like Lewy's CR operator (our own).

**Wikipedia:** [Cauchy–Kovalevskaya theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Kovalevskaya_theorem). It says: “The Cauchy–Kovalevskaya theorem (also written as the Cauchy–Kowalevski theorem) is the main local existence and uniqueness theorem for analytic partial differential equations associated with Cauchy initial value problems.”

**Sources:**

- S. Kovalevskaya, Zur Theorie der partiellen Differentialgleichungen, J. Reine Angew. Math. 80 (1875)
- L. Hörmander, Linear Partial Differential Operators (1963)

### Current recursion defines bounded Monge–Ampère products

**Remember:** Defining ddᶜu ∧ T as ddᶜ(uT) extends complex Monge–Ampère operators cleanly to locally bounded psh functions.

*True by definition.* Rank \#8072. MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let u be a locally bounded plurisubharmonic function and T a closed positive current, a kind of differential form with distribution coefficients. The Bedford–Taylor product ddᶜu ∧ T is defined as ddᶜ(uT). A mixed product ddᶜu₁ ∧ … ∧ ddᶜuₖ is built by repeating this step.

**Problem.** Let u₁, …, uₖ be locally bounded plurisubharmonic functions on a domain in ℂⁿ, with 1 ≤ k ≤ n. Their mixed product equals ddᶜS for some current S.

**How the definition helps.** Take S = u₁ ddᶜu₂ ∧ … ∧ ddᶜuₖ; the recursive definition says the product is ddᶜS (our own). Bedford and Taylor show that each step gives a closed positive current, so S is defined at every stage.

**Paper or page:** [A variational Approach to complex Hessian equations in ℂⁿ](https://arxiv.org/abs/1301.6502). It says: “we can define inductively a closed m-positive current”

**Sources:**

- [Eric Bedford and B. A. Taylor, A new capacity for plurisubharmonic functions, Acta Mathematica 149 (1982), 1–40](https://doi.org/10.1007/BF02392348)

### Weighted adjoints bring psh Hessian curvature into ∂̄ energy

**Remember:** Weighting L² by exp(−φ) makes the commutator \[∂̄, ∂̄\*\_φ\] insert the complex Hessian of φ into the energy.

*Makes the theorem clean to state or prove.* Rank \#7842. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth real weight ϕ on a domain in ℂⁿ, the weighted adjoint is the Hilbert adjoint of ∂̄ for the L² inner product with density exp(−ϕ).

**Problem.** For smooth compactly supported (0,1)-forms u, the weighted energy is at least the weighted integral of the complex Hessian of ϕ evaluated on u. The energy is the sum of the squared weighted norms of ∂̄u and of the weighted adjoint applied to u.

**How the definition helps.** On a compactly supported form u = ∑ uⱼ dz̄ⱼ, the weighted adjoint is the ordinary formal adjoint plus the term ∑ uⱼ ∂ϕ/∂zⱼ (our own). Commuting the derivatives ∂/∂z̄ₖ past this term produces the complex Hessian of ϕ (our own). Integration by parts turns the rest into a sum of squares of weighted derivatives, and compact support removes the boundary terms (our own).

**Paper or page:** [∂̄ Sobolev-type inequality and an improved L²-estimate of ∂̄ on bounded strictly pseudoconvex domains](https://arxiv.org/abs/2401.15597v3). It says: “‖Tϕ\*α‖₁² + ‖Sϕα‖₃²”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Heisenberg osculation turns □<sub>b</sub> into a sum-of-squares sub-Laplacian

**Remember:** Osculating a CR boundary by the Heisenberg group splits □<sub>b</sub> = Δ<sub>b</sub> + inT with an explicit Folland parametrix.

*Makes the theorem clean to state or prove.* Rank \#3187. MSC 32W10 (∂̄<sub>b</sub> and ∂̄<sub>b</sub>-Neumann operators), 35H10. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** On the Heisenberg group ℍⁿ = ℂⁿ × ℝ with left-invariant CR fields L<sub>j</sub> = ∂/∂z<sub>j</sub> + iz̄<sub>j</sub> ∂/∂t and T = ∂/∂t, the Kohn Laplacian on functions splits as □<sub>b</sub> = Δ<sub>b</sub> + inT, where Δ<sub>b</sub> = −½ ∑ (L<sub>j</sub> L̄<sub>j</sub> + L̄<sub>j</sub> L<sub>j</sub>) is the real sub-Laplacian.

**Problem.** Because \[L<sub>j</sub>, L̄<sub>j</sub>\] = −2iT satisfies Hörmander's bracket condition, Δ<sub>b</sub> is hypoelliptic with Folland's explicit homogeneous fundamental solution, yielding local convolution parametrices and sharp subelliptic estimates for □<sub>b</sub> on strongly pseudoconvex CR manifolds.

**How the definition helps.** Approximating a general strongly pseudoconvex CR manifold by its osculating Heisenberg group converts variable-coefficient boundary PDEs into left-invariant group convolution, where Folland's exact inverse of Δ<sub>b</sub> gives explicit parametrices (our own). Controlling the error terms under non-isotropic Heisenberg dilations carries the technical analytic work (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold), [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “These estimates are easiest to derive when the manifold is strongly pseudoconvex, for then one can replace the manifold by osculating it to a high enough order with the Heisenberg group. Then using the group property and attendant convolution structure of the Heisenberg group, one can write down inverses/parametrices or relative parametrices to □<sub>b</sub>. ... The first operator on the right is a real operator and in fact it is the real part of the Kohn Laplacian. It is called the sub-Laplacian. It is a primary example of what is called a Hörmander sums of squares operator.”

**Sources:**

- G. B. Folland and E. M. Stein, Estimates for the ∂̄<sub>b</sub> complex and analysis on the Heisenberg group, Comm. Pure Appl. Math. 27 (1974)

### Closed (0,1)-data characterize solvable ∂̄ equations on pseudoconvex domains

**Remember:** Checking ∂f<sub>j</sub>/∂z̄<sub>k</sub> = ∂f<sub>k</sub>/∂z̄<sub>j</sub> gives the exact solvability test for ∂̄u = f on pseudoconvex domains.

*Rules out counterexamples.* Rank \#8045. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A smooth (0,1)-form f = ∑ fⱼ dz̄ⱼ proposes the derivatives ∂u/∂z̄ⱼ of an unknown function u. It is ∂̄-closed when ∂fⱼ/∂z̄ₖ = ∂fₖ/∂z̄ⱼ for all j and k, the identities that mixed derivatives of u must satisfy.

**Problem.** On a pseudoconvex domain in ℂⁿ, the equation ∂̄u = f with smooth f has a smooth solution exactly when f is ∂̄-closed.

**How the definition helps.** Closure is necessary because mixed derivatives of a smooth function commute; for example z̄₁ dz̄₂ is not closed in ℂ², so it has no solution (our own). Sufficiency is Hörmander’s L² existence theorem on pseudoconvex domains, and interior regularity makes the solution smooth (our own).

**nLab:** [Dolbeault complex](https://ncatlab.org/nlab/show/Dolbeault+complex). It says: “The Dolbeault complex of X is the chain complex”

**Sources:**

- [Lars Hörmander, L² estimates and existence theorems for the ∂̄ operator (1965)](https://doi.org/10.1007/BF02391775)

### Kohn energy represents the ∂̄-Neumann inverse

**Remember:** Defining N via Q(Nf, v) = ⟨f, v⟩ ties compactness of the ∂̄-Neumann inverse directly to the energy embedding.

*True by definition.* Rank \#9784. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a bounded pseudoconvex domain, the energy space holds the (0,1)-forms in the domains of both ∂̄ and its Hilbert adjoint ∂̄\*. Its squared norm is Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖². The ∂̄-Neumann inverse N sends an L² form f to the energy-space form Nf with Q(Nf,v) = ⟨f,v⟩ for every v in that space (our own).

**Problem.** On a bounded C⁴ pseudoconvex domain in ℂ², the ∂̄-Neumann inverse on (0,1)-forms is compact exactly when the inclusion J of the energy space into L² is compact.

**How the definition helps.** The defining identity of N says N = JJ\*, where J\* is the adjoint of the inclusion (our own). A Hilbert space operator J is compact exactly when JJ\* is compact (our own). The basic estimate ‖u‖² ≤ C·Q(u) makes J bounded and N well defined (our own).

**Paper or page:** [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2). It says: “or, equivalently, 𝒥 is compact on D²₍₀,₁₎(Ω)”

**Sources:**

- [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2)

### Compactness estimates detect ∂̄-Neumann operator compactness

**Remember:** Bounding ‖u‖² ≤ εQ(u) + C\_ε‖u‖₋₁² upgrades Rellich compactness to compact inclusion of energy into L².

*Makes the theorem clean to state or prove.* Rank \#10927. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let Q(u) = ‖∂̄u‖² + ‖∂̄\*u‖² be the energy of a form u in the L² domains of ∂̄ and its adjoint ∂̄\*. A compactness estimate gives, for each ε &gt; 0, a constant Cε with ‖u‖² ≤ εQ(u) + Cε‖u‖₋₁² for all such u. Here ‖u‖₋₁ is the weaker norm, the dual norm of the Sobolev space H₀¹ applied to each coefficient.

**Problem.** On a smooth bounded pseudoconvex domain, this estimate in positive form degree implies compactness of the corresponding ∂̄-Neumann inverse. Here pseudoconvexity means nonnegative boundary curvature in complex tangent directions.

**How the definition helps.** The estimate upgrades convergence in the weaker norm to L² convergence along sequences of bounded energy, by applying it to differences and letting ε decrease to zero (our own). Rellich’s compact embedding supplies a subsequence converging in the weaker norm (our own). So the energy inclusion into L² is compact, and the inverse factors through it (our own).

**Paper or page:** [On compactness and Lᵖ-regularity in the ∂̄-Neumann problem](https://arxiv.org/abs/2009.13391v2). It says: “Assume that for all ε &gt; 0 there exist a Banach space Zε and a compact linear map Kε”

**Sources:** none listed.

### Matching edge values glue holomorphic functions across opposite wedges

**Remember:** Matching boundary values on a real edge ℝⁿ glues opposite-wedge holomorphic functions across a full ℂⁿ neighborhood.

*Makes the theorem clean to state or prove.* Rank \#9866. MSC 32A40 (Boundary behavior of holomorphic functions of several complex variables), 32D15, 32V25. arXiv math.CV, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For an open set E ⊂ ℝⁿ and an open convex cone C ⊂ ℝⁿ, the opposite wedges are W\_+ = E + iC and W\_− = E − iC sharing the totally real edge E. Two holomorphic functions f\_± on W\_± match on E if they have the same continuous or distributional boundary value there.

**Problem.** By Bogoliubov's edge-of-the-wedge theorem, holomorphic functions on opposite wedges W\_+ and W\_− whose boundary values agree on E extend holomorphically to a single common neighborhood of E in ℂⁿ.

**How the definition helps.** Restricting to complex lines pointing along directions in C reduces each 1D slice to Schwarz reflection/Morera gluing across an interval, and varying the cone direction sweeps out a full neighborhood in ℂⁿ by Bochner's tube theorem (our own). This higher-dimensional reflection principle is essential for analytic continuation of Wightman functions.

**Wikipedia:** [Edge-of-the-wedge theorem](https://en.wikipedia.org/wiki/Edge-of-the-wedge_theorem). It says: “the edge-of-the-wedge theorem implies that holomorphic functions on two 'wedges' with an 'edge' in common are analytic continuations of each other provided they both give the same continuous function on the edge.”

**Sources:**

- W. Rudin, Lectures on the Edge-of-the-Wedge Theorem (1971)

### Dual evaluation reveals Bergman kernel plurisubharmonicity

**Remember:** Viewing Kᵗ(z) as the dual norm squared of point evaluation makes log Kᵗ(z) plurisubharmonic in parameters by Berndtsson.

*True by definition.* Rank \#9008. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)), 32U05. arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a weight exp(−φ), the diagonal Bergman kernel K(z) is the largest \|f(z)\|² among holomorphic f with ∫\|f\|² exp(−φ) ≤ 1. So K(z) is the squared norm of the evaluation functional f ↦ f(z) on the weighted Bergman space.

**Problem.** Let Ω be a bounded pseudoconvex domain and fix z in Ω. If φ(t,z) is smooth and plurisubharmonic in both variables near U×Ω̄, then log Kᵗ(z) is plurisubharmonic in t ∈ U.

**How the definition helps.** Evaluation at z is a holomorphic section of the dual of the bundle of weighted Bergman spaces over U (our own). Its squared norm is Kᵗ(z), and Berndtsson proves the bundle has positive curvature, so the dual has negative curvature (our own). The log norm of a holomorphic section of a negatively curved bundle is plurisubharmonic (our own).

**Paper or page:** [A Hilbert Bundles Description of Complex Brunn-Minkowski Theory](https://arxiv.org/abs/2305.07476v1). It says: “Then for each z∈Ω, the map U∋t↦log Kᵗ(z) is plurisubharmonic.”

**Sources:**

- [B. Berndtsson, Subharmonicity properties of the Bergman kernel and some other functions associated to pseudoconvex domains (2006)](https://doi.org/10.5802/aif.2223)

### Hyperfunctions as holomorphic boundary values form a flabby sheaf

**Remember:** Defining hyperfunctions as 𝒪(V∖U)/𝒪(V) lets V = ℂ∖(ℝ∖U) represent every local section globally, making the sheaf flabby.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7679. MSC 32A45 (Hyperfunctions), 35R50, 58J15. arXiv math.CV, math.AP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let U ⊂ ℝ be open, and let V be an open subset of ℂ with V ∩ ℝ = U. A hyperfunction on U is a holomorphic function on V ∖ U modulo the functions holomorphic on V. Different choices of V give the same quotient (our own).

**Problem.** Hyperfunctions on the open subsets of ℝ form a flabby sheaf. So every hyperfunction on an open set U extends to a hyperfunction on all of ℝ.

**How the definition helps.** Choosing V = ℂ ∖ (ℝ ∖ U) gives each hyperfunction on U a representative holomorphic on all of ℂ ∖ ℝ (our own). That same function represents a hyperfunction on ℝ restricting to it, so restriction is onto (our own). Independence of V and gluing follow because open subsets of ℂ have no first holomorphic cohomology (our own).

**Wikipedia:** [Hyperfunction](https://en.wikipedia.org/wiki/Hyperfunction). It says: “The obvious restriction maps turn ℬ into a sheaf (which is in fact flabby).”

**Sources:**

- [M. Sato, Cyōkansū no riron (Theory of Hyperfunctions), Sūgaku 10 (1958), no. 1, 1–27](https://doi.org/10.11429/sugaku1947.10.1)

### Coherent duality extracts the multi-variable Grothendieck residue

**Remember:** Integrating g dz/(f<sub>1</sub>⋯f<sub>n</sub>) over the real n-torus \|f<sub>j</sub>\|=ε yields a nondegenerate local duality pairing on 𝒪<sub>0</sub>/(f<sub>1</sub>,…,f<sub>n</sub>).

*Makes the theorem clean to state or prove.* Rank \#11276. MSC 32A27 (Residues for several complex variables), 32C37. arXiv math.CV, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For holomorphic germs f<sub>1</sub>, …, f<sub>n</sub> at 0 ∈ ℂⁿ with an isolated common zero, the Grothendieck residue Res<sub>0</sub>(g dz<sub>1</sub> ∧ ⋯ ∧ dz<sub>n</sub> / (f<sub>1</sub>⋯f<sub>n</sub>)) integrates the meromorphic n-form over the cycle Γ\_ε = {\|f<sub>1</sub>\| = ε, …, \|f<sub>n</sub>\| = ε} divided by (2πi)ⁿ.

**Problem.** The Grothendieck residue vanishes on the ideal (f<sub>1</sub>, …, f<sub>n</sub>), induces a nondegenerate symmetric bilinear pairing on the Artinian quotient 𝒪<sub>0</sub>/(f<sub>1</sub>, …, f<sub>n</sub>), and obeys the transformation law under ideal inclusions.

**How the definition helps.** If g lies in (f<sub>1</sub>, …, f<sub>n</sub>), one denominator cancels and the form extends across one face of the cycle Γ\_ε, making the integral vanish by Stokes's theorem (our own). Realizing this integral via Serre–Grothendieck coherent duality explains local nondegeneracy and connects residues to global intersection numbers.

**Wikipedia:** [Coherent duality](https://en.wikipedia.org/wiki/Coherent_duality). It says: “A treatment of this theory, Residues and Duality (1966) by Robin Hartshorne, became a reference. One concrete spin-off was the Grothendieck residue.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry (1978)
- R. Hartshorne, Residues and Duality (1966)

### Skew-adjoint Kerzman–Stein correction recovers Szegő projection

**Remember:** Comparing Cauchy–Leray and Szegő projections yields a skew-adjoint defect A so S = C(I+A)⁻¹ with contractive inverse.

*True by definition.* Rank \#13193. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV, math.FA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Hardy space is the closure in boundary L² of the boundary values of holomorphic functions. Let S be the orthogonal projection onto it, and C any bounded projection onto it, such as a Cauchy–Fantappiè integral. The Kerzman–Stein operator A = C − C\* measures how far C is from self-adjoint, and A\* = −A.

**Problem.** The orthogonal Szegő projection satisfies S = C(I+A)⁻¹, and the inverse has norm at most one.

**How the definition helps.** Because C and S have the same range, SC = C and SC\* = S, so S(I+A) = C. Since A is skew-adjoint, the real part of ⟨(I+A)x,x⟩ is ‖x‖², so I+A and its adjoint are bounded below by one (our own). Hence I+A is invertible with an inverse of norm at most one (our own).

**Wikipedia:** [Szegő kernel](https://en.wikipedia.org/wiki/Szeg%C5%91_kernel). It says: “a reproducing kernel on a natural Hilbert space”

**Sources:**

- [Kerzman and Stein, The Szegö kernel in terms of Cauchy-Fantappiè kernels (1978)](https://doi.org/10.1215/S0012-7094-78-04513-1)

### Forelli–Rudin fiber volumes encode weighted Bergman kernels

**Remember:** Placing discs of area w(z) over a domain turns weighted L² norms into unweighted volume integrals, lifting weighted kernels.

*True by definition.* Rank \#13511. MSC 32A36 (Bergman spaces of functions in several complex variables), 32A25. arXiv math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let w be a positive, continuous, bounded weight on a bounded domain D. The Forelli–Rudin domain puts above each point z of D a disc centered at zero with area w(z). The weighted Bergman space of D measures holomorphic functions by ∫ \|f\|² w dV.

**Problem.** The ordinary Bergman kernel of the Forelli–Rudin domain at (z,0) and (u,0) equals the weighted Bergman kernel of D at z and u.

**How the definition helps.** For a function that does not depend on the disc variable, the ordinary L² norm on the Forelli–Rudin domain equals the weighted norm on D (our own). So these functions form a subspace isometric to the weighted Bergman space (our own). Averaging over disc rotations projects orthogonally onto that subspace and keeps values at the disc centers (our own). Thus both spaces represent evaluation at (z,0) by the same kernel.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Ligocka, On the Forelli–Rudin construction and weighted Bergman projections (1989)](https://geodesic.mathdoc.fr/articles/10.4064/sm-94-3-257-272/)

### Amoeba complements give the Ronkin function integer slopes

**Remember:** Averaging log\|P\| over log-modulus tori makes its gradient a winding-number average, hence affine and integral off the amoeba.

*Rules out counterexamples.* Rank \#12785. MSC 32A60 (Zero sets of holomorphic functions of several complex variables), 11R06, 14T20. arXiv math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Ronkin function of a nonzero polynomial P averages log\|P\| over the torus of points with fixed log-moduli r = (log\|z₁\|,…,log\|zₙ\|). The amoeba is the set of r whose torus contains a zero of P.

**Problem.** On each connected component of the complement of the amoeba of a nonzero polynomial, its Ronkin function is affine with integral gradient.

**How the definition helps.** Off the amoeba, the derivative of the Ronkin function in rⱼ is an average of winding numbers of P around the jth circle (our own). By the argument principle, these winding numbers are integers that stay constant as angles and radii move without meeting zeros (our own). So the gradient is a constant integer vector on each component (our own). For 1 + x the Ronkin function is max(0, r), whose slope jumps at the amoeba point 0 (our own).

**Wikipedia:** [Amoeba (mathematics)](https://en.wikipedia.org/wiki/Amoeba_%28mathematics%29). It says: “The Ronkin function is convex and affine on each connected component of the complement of the amoeba of p(z).”

**Paper or page:** [Generalized Mahler measures of Laurent polynomials](https://arxiv.org/abs/2308.04601). It says: “Let $k \\notin \\mathcal{K}\_{\\mathfrak {a}}.$ Then $\\varrho \_{\\mathfrak {a}, k}<sup>j</sup> (x<sub>1</sub>, \\dots , \\widehat{x<sub>j</sub>}, \\dots , x<sub>n</sub>)$ is constant for all $(x<sub>1</sub>, \\dots , \\widehat{x<sub>j</sub>}, \\dots , x<sub>n</sub>) \\in \\mathbb {T}\_{a<sub>1</sub>, \\dots , \\widehat{a<sub>j</sub>}, \\dots , a<sub>n</sub>}<sup>n-1</sup>.$”

**Sources:**

- [Generalized Mahler measures of Laurent polynomials, Proposition 7.2](https://arxiv.org/abs/2308.04601)
- [Amoeba (mathematics), Ronkin function](https://en.wikipedia.org/wiki/Amoeba_(mathematics)#Ronkin_function)

### Complex linear convexity keeps the Leray kernel pole-free

**Remember:** Requiring complex tangent hyperplanes to miss the domain keeps ⟨∂ρ(w), w−z⟩ nonzero, making Leray's kernel holomorphic in z.

*Rules out counterexamples.* Rank \#13426. MSC 32A26 (Integral representations, constructed kernels (e.g., Cauchy, Fantappiè-type kernels)), 32A25. arXiv math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth bounded domain is strictly complex linearly convex if each affine complex tangent hyperplane meets the closure only at its point of tangency. The Leray kernel at an interior point z and a boundary point w divides ∂ρ(w) by its pairing with w − z, for a defining function ρ.

**Problem.** On a strictly complex linearly convex domain, the Leray kernel depends holomorphically on the interior point z and reproduces holomorphic functions continuous on the closure.

**How the definition helps.** The pairing of ∂ρ(w) with w − z vanishes exactly when z lies on the complex tangent hyperplane at w, so strict complex linear convexity keeps the denominator nonzero (our own). Since z enters the denominator linearly, the kernel is holomorphic in z, and the Cauchy–Fantappiè formula reproduces holomorphic functions. Without the condition, the image of the unit ball under (u,v) ↦ (u, v+u²) is strictly pseudoconvex (our own). But its complex tangent at (0,1) contains interior points (t,1) for small nonzero real t (our own).

**Wikipedia:** [Bochner–Martinelli formula](https://en.wikipedia.org/wiki/Bochner%E2%80%93Martinelli_formula). It says: “generalization of the Cauchy integral formula to functions of several complex variables”

**Sources:**

- [Lanzani and Stein, Cauchy-type integrals in several complex variables (2013)](https://link.springer.com/article/10.1007/s13373-013-0038-y)

### Constant Bergman invariant yields a Kähler–Einstein metric

**Remember:** When det(g)/K(z,z) is constant, taking −∂∂̄ log turns the Ricci curvature of the Bergman metric directly into −g.

*True by definition.* Rank \#13257. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a bounded domain with Bergman kernel K, the Bergman metric g is the matrix of mixed complex second derivatives of log K(z,z). The Bergman invariant is B = det(g)/K(z,z), the ratio of the volume density of the metric to the kernel.

**Problem.** If B is constant, the Ricci curvature tensor of the Bergman metric equals −g.

**How the definition helps.** The Ricci tensor of g is minus the mixed second derivatives of log det(g), and log det(g) = log B + log K(z,z) (our own). If B is constant, the Ricci tensor is minus the mixed second derivatives of log K(z,z), which is −g (our own).

**Paper or page:** [Kähler-Einstein Bergman metrics on pseudoconvex domains of dimension two](https://arxiv.org/abs/2309.10595v2). It says: “if and only if the Bergman invariant function is constant”

**Sources:**

- [Kähler-Einstein Bergman metrics on pseudoconvex domains of dimension two](https://arxiv.org/abs/2309.10595v2)

### Zero-free Bergman kernels give global real-analytic diastasis

**Remember:** Requiring K(z,w) ≠ 0 (Lu Qi-Keng) removes logarithmic poles so Calabi's Bergman diastasis stays real-analytic everywhere.

*Rules out counterexamples.* Rank \#13537. MSC 32A25 (Integral representations; canonical kernels (Szeg?, Bergman, etc.)). arXiv math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A bounded domain is Lu Qi-Keng if its Bergman kernel K(z,w) has no zeros. The diastasis of the Bergman metric is the two-point function log(K(z,z)K(w,w)/\|K(z,w)\|²).

**Problem.** On a Lu Qi-Keng domain the diastasis is a finite real analytic function on all pairs of points.

**How the definition helps.** The diagonal values are positive and K is real analytic in (z,w), so the diastasis is finite and real analytic wherever K(z,w) ≠ 0 (our own). Nikolov and Zwonek found zeros of K on the symmetrized tridisc, the image of the unit tridisc under the elementary symmetric polynomials.

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Nikolov and Zwonek, The Bergman kernel of the symmetrized polydisc in higher dimensions has zeros (2006)](https://link.springer.com/article/10.1007/s00013-006-1801-z)

### Normalized blowups make integral dependence principal

**Remember:** Pulling an ideal I back to its normalized blowup makes I principal so integral elements divide cleanly by g.

*True by definition.* Rank \#13207. MSC 32B05 (Analytic algebras and generalizations, preparation theorems), 32C20. arXiv math.CV, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A function h is integral over an ideal I if hᵐ + a₁hᵐ⁻¹ + … + aₘ = 0 for some m with each aⱼ in Iʲ. The normalized blowup of I is a normal space over the original one on which the pullback of I is locally generated by one function g.

**Problem.** On a reduced irreducible complex space, let I be a nonzero ideal locally given by finitely many holomorphic generators and relations. Every function integral over I pulls back into the ideal generated by I on its normalized blowup.

**How the definition helps.** Dividing the pulled-back equation by gᵐ gives a monic equation for h/g with coefficients aⱼ/gʲ, which are holomorphic because aⱼ lies in Iʲ (our own argument). Normality means that every fraction satisfying a monic equation over the local ring is holomorphic, so h/g is holomorphic. So h lies in the ideal generated by g.

**Paper or page:** [On Skoda's theorem for Nadel-Lebesgue multiplier ideal sheaves on singular complex spaces and regularity of weak Kähler-Einstein metrics](https://arxiv.org/abs/2301.00094v1). It says: “For every morphism π : X̃ → X satisfying: (i) π is a proper and surjective, (ii) X̃ is a normal complex space”

**Sources:** none listed.

### D-modules convert systems of linear PDEs into coherent sheaf algebra

**Remember:** Encoding a PDE system P<sub>i</sub> u = 0 as the quotient module 𝒟<sub>X</sub>/(P<sub>1</sub>,…,P<sub>m</sub>) turns solution spaces into Hom<sub>𝒟<sub>X</sub></sub>(ℳ, 𝒪<sub>X</sub>).

*True by definition.* Rank \#1333. MSC 32C38 (Sheaves of differential operators and their modules, D-modules), 32S40. arXiv math.AG, math.CV. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On a complex manifold X, 𝒟<sub>X</sub> is the sheaf of holomorphic linear differential operators. A system of linear PDEs ∑ P<sub>ij</sub> u<sub>j</sub> = 0 is encoded as the coherent left 𝒟<sub>X</sub>-module ℳ = 𝒟<sub>X</sub><sup>r</sup> / 𝒟<sub>X</sub><sup>s</sup> P.

**Problem.** Holomorphic solutions of the PDE system coincide functorially with Hom<sub>𝒟<sub>X</sub></sub>(ℳ, 𝒪<sub>X</sub>), independent of the chosen generators and coordinates, allowing pullback, pushforward, and derived-category duality on PDEs.

**How the definition helps.** By the universal property of quotients, a 𝒟<sub>X</sub>-linear map ℳ → 𝒪<sub>X</sub> picks out an r-tuple u ∈ 𝒪<sub>X</sub><sup>r</sup> killed by every relation P<sub>ij</sub> (our own). Turning PDEs into sheaves of modules lets homological algebra compute higher solution obstructions Ext<sup>k</sup><sub>𝒟<sub>X</sub></sub>(ℳ, 𝒪<sub>X</sub>) intrinsically.

**Wikipedia:** [D-module](https://en.wikipedia.org/wiki/D-module). It says: “a D-module is a module over a ring D of differential operators. The major interest of such D-modules is as an approach to the theory of linear partial differential equations.”

**Sources:**

- M. Kashiwara, D-Modules and Microlocal Calculus (2003)

### Principal-symbol zeros make D-module characteristic varieties involutive

**Remember:** Principal-symbol zero loci in T\*X form an involutive characteristic variety of dimension at least dim X.

*Makes the theorem clean to state or prove.* Rank \#4402. MSC 32C38 (Sheaves of differential operators and their modules, D-modules), 35A27. arXiv math.AG, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Filtering a coherent D<sub>X</sub>-module ℳ by operator order produces a coherent sheaf gr(ℳ) on the cotangent bundle T\*X; its support Ch(ℳ) ⊂ T\*X is the characteristic variety, cut out by principal symbols.

**Problem.** By the Sato–Kawai–Kashiwara–Gabber involutivity theorem, the characteristic variety Ch(ℳ) of every coherent D<sub>X</sub>-module is a coisotropic (involutive) conic subvariety of T\*X, forcing dim Ch(ℳ) ≥ dim X (Bernstein's inequality).

**How the definition helps.** Passing to the associated graded turns operator commutators \[P, Q\] directly into Poisson brackets {σ(P), σ(Q)} of principal symbols on T\*X (our own). Because the ideal of Ch(ℳ) stays closed under Poisson brackets, symplectic linear algebra forces dim Ch(ℳ) ≥ dim X, with equality defining holonomic systems.

**Wikipedia:** [Characteristic variety](https://en.wikipedia.org/wiki/Characteristic_variety). It says: “the characteristic variety of a microdifferential operator P is an algebraic variety that is the zero set of the principal symbol of P in the cotangent bundle … A basic theorem says a characteristic variety is involutive.”

**Sources:**

- R. Hotta, K. Takeuchi, and T. Tanisaki, D-Modules, Perverse Sheaves, and Representation Theory (2008)

### Dualizing complexes extend Serre duality to singular analytic spaces

**Remember:** Replacing the canonical bundle by a dualizing complex ω•<sub>X</sub> restores Serre–Grothendieck duality on singular spaces.

*Makes the theorem clean to state or prove.* Rank \#7276. MSC 32C37 (Duality theorems for analytic spaces), 14F06. arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** On a possibly singular complex analytic space X, the dualizing complex ω•<sub>X</sub> in the derived category D<sup>b</sup><sub>coh</sub>(X) is the unique complex (up to shift) for which RHom<sub>X</sub>(ℱ, ω•<sub>X</sub>) represents the dual of compactly supported hypercohomology H<sup>q</sup><sub>c</sub>(X, ℱ).

**Problem.** By Grothendieck and Ramis–Ruget coherent duality, for a proper holomorphic map f : X → Y (or compact singular space X), derived pushforward Rf\_\* is left adjoint to the twisted pullback f<sup>!</sup>, specializing to Serre duality when X is smooth.

**How the definition helps.** Singular spaces have no locally free canonical line bundle K<sub>X</sub>, so keeping a bounded complex ω•<sub>X</sub> in the derived category repairs the broken pairing without discarding torsion or Ext obstructions (our own). Constructing ω•<sub>X</sub> locally via embeddings into smooth ℂ<sup>N</sup> and gluing by canonical traces carries the heavy homological load.

**Wikipedia:** [Coherent duality](https://en.wikipedia.org/wiki/Coherent_duality). It says: “the theory of Jean-Pierre Serre was extended to a proper morphism; Serre duality was recovered as the case of the morphism of a non-singular projective variety (or complete variety) to a point. The resulting theory is now sometimes called Serre–Grothendieck–Verdier duality.”

**Sources:**

- J.-P. Ramis and G. Ruget, Complexe dualisant et théorèmes de dualité en géométrie analytique complexe, Publ. Math. IHÉS (1970)

### Strongly pseudoconvex spaces contract compact sets to Stein spaces

**Remember:** Strictly psh exhaustion outside a compact set contracts a space's maximal compact subvariety to a Stein space.

*Makes the theorem clean to state or prove.* Rank \#6471. MSC 32C55 (The Levi problem in complex spaces; generalizations), 32E10. arXiv math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A complex analytic space X is strongly pseudoconvex if it admits a continuous exhaustion φ : X → ℝ that is strictly plurisubharmonic outside a compact subset K ⊂ X. A Stein space is the singular analogue of a Stein manifold.

**Problem.** By Grauert's solution of the Levi problem on complex spaces (1962), every strongly pseudoconvex space is holomorphically convex and admits a proper holomorphic modification onto a Stein space contracting its maximal compact analytic set.

**How the definition helps.** Outside K, Grauert's bumping method proves finite-dimensionality of coherent cohomology H<sup>q</sup>(X, ℱ) for q ≥ 1, forcing global holomorphic functions to separate all points outside the maximal compact analytic subset A (our own). Quotienting by the equivalence relation f(x) = f(y) for all f ∈ 𝒪(X) (Remmert reduction) collapses A to finitely many points, leaving a Stein space.

**Wikipedia:** [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold), [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “A Stein space is similar to a Stein manifold but is allowed to have singularities. Stein spaces are the analogues of affine varieties or affine schemes in algebraic geometry.”

**Sources:**

- H. Grauert, Über Modifikationen und exzeptionelle analytische Mengen, Math. Ann. (1962)

### Proper holomorphic maps preserve sheaf coherence

**Remember:** Compactness of proper preimages is the exact hypothesis making Grauert's direct image of a coherent sheaf coherent.

*Makes the theorem clean to state or prove.* Rank \#2675. MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The direct image of a sheaf under a holomorphic map assigns to each open set of the target the sections over its inverse image. The map is proper when inverse images of compact sets are compact.

**Problem.** Under a proper holomorphic map, the direct image of a coherent analytic sheaf, one with finitely many local generators and relations, is coherent.

**How the definition helps.** Properness is the compactness hypothesis in Grauert’s direct image theorem, which gives coherence. Without it the result fails: for ℂ → point, the direct image of the holomorphic functions is 𝒪(ℂ), which is infinite-dimensional (our own). A coherent sheaf on a point is finite-dimensional (our own).

**Wikipedia:** [Coherent sheaf](https://en.wikipedia.org/wiki/Coherent_sheaf). It says: “the direct image of a coherent sheaf under a proper morphism is coherent”

**Sources:**

- [Hans Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://doi.org/10.1007/bf02684746)

### Complex Stein tubes embed every real-analytic manifold in ℝ<sup>N</sup>

**Remember:** Surrounding M with a Stein complexification tube replaces missing analytic bumps to embed M properly in ℝ<sup>N</sup>.

*Makes the theorem clean to state or prove.* Rank \#5881. MSC 32C09 (Embedding of real-analytic manifolds), 32C05. arXiv math.CV, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A closed real-analytic embedding of a paracompact real-analytic manifold M into ℝ<sup>N</sup> is a proper real-analytic immersion that is a homeomorphism onto its image. Grauert's tube construction builds a Stein neighborhood U ⊂ M<sup>ℂ</sup> invariant under conjugation.

**Problem.** By the Grauert–Morrey embedding theorem (1958), every paracompact real-analytic manifold of dimension n admits a closed real-analytic embedding into ℝ<sup>2n+1</sup>.

**How the definition helps.** Because real-analytic manifolds have no analytic partitions of unity, Whitney's smooth embedding proof fails directly; instead, Grauert embeds M inside a Stein complexification tube U, uses Stein holomorphic functions symmetrized by conjugation to obtain global real-analytic coordinates, and projects to ℝ<sup>N</sup> (our own).

**Wikipedia:** [Analytic manifold](https://en.wikipedia.org/wiki/Analytic_manifold), [Stein manifold](https://en.wikipedia.org/wiki/Stein_manifold). It says: “analytic manifolds do not admit analytic partitions of unity, whereas smooth partitions of unity are an essential tool in the study of smooth manifolds.”

**Sources:**

- H. Grauert, On Levi's problem and the imbedding of real-analytic manifolds, Ann. of Math. (1958)

### Positive (p,p)-currents generalize analytic cycles with measure weights

**Remember:** Nonnegativity on positive (p,p)-forms gives currents measure coefficients and Siu analytic decompositions.

*Makes the theorem clean to state or prove.* Rank \#12170. MSC 32C30 (Integration on analytic sets and spaces, currents), 32U40. arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A real current T of bidimension (p, p) on a complex manifold is positive if ⟨T, α⟩ ≥ 0 for every smooth compactly supported (p, p)-form α expressible as a positive sum of elementary wedge products (i/2)<sup>p</sup> α<sub>1</sub> ∧ ᾱ<sub>1</sub> ∧ ⋯ ∧ α<sub>p</sub> ∧ ᾱ<sub>p</sub>.

**Problem.** Every positive (p, p)-current is of order zero (measure coefficients), admits a weak-\* compactness theorem under mass bounds, and by Siu's theorem decomposes into a countable sum of analytic-set currents plus a diffuse residual.

**How the definition helps.** Testing positivity against elementary (p, p)-forms forces every coefficient distribution to be dominated by the positive trace measure T ∧ ω<sup>p</sup>, immediately ruling out derivatives of delta functions and guaranteeing Radon-measure structure (our own). Siu's deep analyticity theorem then turns upper-level sets of Lelong numbers into closed analytic subvarieties.

**Wikipedia:** [Positive current](https://en.wikipedia.org/wiki/Positive_current). It says: “A positive current is defined as a real current of Hodge type (p,p), taking non-negative values on all positive (p,p)-forms.”

**Sources:**

- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Local cohomology captures obstructions to extending holomorphic sections

**Remember:** Deriving sections supported on a closed subset Z puts Hartogs-type sheaf extension obstructions directly inside H<sup>k</sup><sub>Z</sub>(X, ℱ).

*Makes the theorem clean to state or prove.* Rank \#5627. MSC 32C36 (Local cohomology of analytic spaces), 13D45. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a closed analytic subset Z ⊂ X and an analytic sheaf ℱ, the local cohomology groups H<sup>k</sup><sub>Z</sub>(X, ℱ) are the right derived functors of Γ<sub>Z</sub>(X, ℱ), the sections of ℱ supported in Z.

**Problem.** The long exact sequence ⋯ → H<sup>k</sup><sub>Z</sub>(X, ℱ) → H<sup>k</sup>(X, ℱ) → H<sup>k</sup>(X ∖ Z, ℱ) → H<sup>k+1</sup><sub>Z</sub>(X, ℱ) → ⋯ shows that sections of ℱ extend uniquely across Z whenever H⁰<sub>Z</sub> = H¹<sub>Z</sub> = 0, which holds by Siu–Trautmann when depth<sub>Z</sub>(ℱ) ≥ 2.

**How the definition helps.** Turning the extension map Γ(X, ℱ) → Γ(X ∖ Z, ℱ) into a derived functor sequence pins down both failure of uniqueness (H⁰<sub>Z</sub>) and failure of extension (H¹<sub>Z</sub>) as algebraic invariants localized along Z (our own). Depth estimates then generalize Hartogs's extension theorem to arbitrary coherent analytic sheaves.

**Wikipedia:** [Local cohomology](https://en.wikipedia.org/wiki/Local_cohomology). It says: “Given a function (more generally, a section of a quasicoherent sheaf) defined on an open subset of an algebraic variety (or scheme), local cohomology measures the obstruction to extending that function to a larger domain.”

**Sources:**

- Y.-T. Siu and G. Trautmann, Gap-Sheaves and Extension of Coherent Analytic Subsheaves (1971)

### The Penrose transform maps massless fields to twistor sheaf cohomology

**Remember:** Integrating twistor classes in H¹(ℙ𝕋, 𝒪(−2h−2)) over projective lines solves massless field PDEs automatically.

*Makes the theorem clean to state or prove.* Rank \#4710. MSC 32C81 (Applications of analytic spaces to physics and other areas of science), 32L25, 58J72. arXiv math-ph, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Projective twistor space is ℙ𝕋 = ℙ³(ℂ), whose projective lines ℙ¹ ⊂ ℙ𝕋 correspond to points of complexified compactified Minkowski spacetime via the Klein quadric correspondence. The Penrose transform integrates H¹(U, 𝒪(−2h − 2)) along these lines.

**Problem.** By the Penrose transform, analytic solutions of the zero-rest-mass field equations of helicity h on spacetime correspond isomorphically to sheaf cohomology classes H¹(U, 𝒪(−2h − 2)) on twistor space, with no differential constraints.

**How the definition helps.** In the double fibration connecting spacetime and twistor space, the incidence relation forces every pulled-back Dolbeault/Čech cohomology class to satisfy the massless field PDE automatically once integrated over each ℙ¹ fiber (our own). Hard PDE solving is thus traded for unconstrained complex-analytic cohomology.

**Wikipedia:** [Penrose transform](https://en.wikipedia.org/wiki/Penrose_transform), [Twistor theory](https://en.wikipedia.org/wiki/Twistor_theory). It says: “the Penrose transform … is a complex analogue of the Radon transform that relates massless fields on spacetime, or more precisely the space of solutions to massless field equations, to sheaf cohomology groups on complex projective space.”

**Sources:**

- R. S. Ward and R. O. Wells, Twistor Geometry and Field Theory (1990)

### Grauert complexes make jumping fiber cohomology loci analytic

**Remember:** Representing fiber cohomology by finite holomorphic matrices turns dimension jumps into analytic rank-drop equations.

*Makes the theorem clean to state or prove.* Rank \#10577. MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let a sheaf live on the source of a proper holomorphic map. A Grauert complex on an open set of the base is a finite sequence of holomorphic matrices there, with consecutive products zero. At each base point, the evaluated matrices must form a complex whose cohomology is the sheaf cohomology of that fiber.

**Problem.** Let a coherent analytic sheaf be flat over the base of a proper holomorphic map. In each degree, the points where fiber cohomology has dimension at least k form a closed analytic set.

**How the definition helps.** Fiber cohomology dimension is the middle dimension minus the ranks of the incoming and outgoing matrices at that point (our own calculation). So dimension at least k means that the two ranks add up to at most a fixed number. Minors of the block diagonal matrix of the two maps give the equations. Grauert’s theorem supplies a Grauert complex near each base point when the sheaf is coherent and flat over the base.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Proper base change also holds in the context of complex manifolds and complex analytic spaces.”

**Sources:**

- [H. Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://pmihes.centre-mersenne.org/articles/10.1007/BF02684746/)

### Future tube analyticity encodes Wightman quantum field correlations

**Remember:** Light-cone support makes Wightman functions boundary values on the future tube, giving PCT and spin-statistics.

*Makes the theorem clean to state or prove.* Rank \#9183. MSC 32C81 (Applications of analytic spaces to physics and other areas of science), 81T05. arXiv math-ph, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** In axiomatic quantum field theory, Wightman distributions W<sub>n</sub>(x<sub>1</sub>, …, x<sub>n</sub>) are vacuum expectation values of field products whose Fourier supports lie in the forward light cone V\_+ by the spectrum condition. The future tube is T\_+ = ℝ<sup>4</sup> − iV\_+.

**Problem.** Every Wightman distribution is the boundary value of a function holomorphic on the future tube and extends via the complex Lorentz group (Bargmann–Hall–Wightman theorem) to a larger domain where Wick rotation, spin-statistics, and PCT symmetry become analytic identities.

**How the definition helps.** Forward light-cone support turns W<sub>n</sub> into a tube-domain Laplace transform holomorphic on ℝ<sup>4n</sup> − iV\_+<sup>n</sup> by Bochner–Paley–Wiener (our own). Because the connected complex Lorentz group contains spatial-temporal inversion −I, analytic continuation connects Minkowski fields directly to Euclidean Schwinger functions.

**Wikipedia:** [Wightman axioms](https://en.wikipedia.org/wiki/Wightman_axioms), [Tube domain](https://en.wikipedia.org/wiki/Tube_domain). It says: “In mathematical physics, the future tube is the tube domain associated to the interior of the past null cone in Minkowski space.”

**Sources:**

- R. F. Streater and A. S. Wightman, PCT, Spin and Statistics, and All That (1964)

### Grauert complexes keep Euler characteristic constant in flat families

**Remember:** Computing fiber cohomology from a locally constant finite complex cancels all matrix ranks in the alternating sum χ.

*True by definition.* Rank \#12702. MSC 32C35 (Analytic sheaves and cohomology groups), 32H35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The fiber Euler characteristic is the alternating sum of the cohomology dimensions of the sheaf on a fiber. A Grauert complex near a base point is a finite complex of holomorphic vector bundles there that computes those cohomology groups on every nearby fiber.

**Problem.** For a proper holomorphic map, the fiber Euler characteristic of a coherent sheaf flat over the base is locally constant.

**How the definition helps.** For a finite complex of vector spaces, the alternating sum of cohomology dimensions equals that of the term dimensions (our own calculation). Each map’s rank appears twice with opposite signs. The bundle ranks are constant near the base point, and Grauert’s theorem supplies the complex there (our own).

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Proper base change also holds in the context of complex manifolds and complex analytic spaces.”

**Sources:**

- [H. Grauert, Ein Theorem der analytischen Garbentheorie und die Modulräume komplexer Strukturen (1960)](https://pmihes.centre-mersenne.org/articles/10.1007/BF02684746/)

### Grassmann-enriched sheaves make complex supermanifolds intrinsic

**Remember:** Modeling supermanifolds by sheaves 𝒪<sub>U</sub> ⊗ Λ(θ<sub>1</sub>,…,θ<sub>q</sub>) handles anticommuting variables intrinsically.

*Makes the theorem clean to state or prove.* Rank \#13241. MSC 32C11 (Complex supergeometry), 58A50. arXiv math.DG, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A complex supermanifold of dimension (p\|q) is a ℤ/2-graded locally ringed space (M, 𝒪<sub>M</sub>) whose structure sheaf is locally isomorphic to 𝒪<sub>ℂ<sup>p</sup></sub> ⊗\_ℂ Λ(θ<sub>1</sub>, …, θ<sub>q</sub>), where the odd coordinates θ<sub>j</sub> anticommute.

**Problem.** Complex supermanifolds support intrinsic holomorphic supergeometry, super-vector bundles, and sheaf cohomology, reducing to an ordinary complex manifold M<sub>red</sub> upon quotienting by the nilpotent ideal of odd sections.

**How the definition helps.** Putting the Grassmann algebra directly into the structure sheaf lets morphisms be defined by ringed-space pullbacks without trying to take odd values at single points (our own). Global splitting into an exterior bundle of a vector bundle can fail, measured by non-trivial cohomology obstructions.

**Wikipedia:** [Supermanifold](https://en.wikipedia.org/wiki/Supermanifold). It says: “a smooth supermanifold is a locally ringed space whose structure sheaf is locally isomorphic to the tensor product of the ring of ordinary smooth functions C<sup>∞</sup>(ℝ<sup>p</sup>) and a Grassmann algebra Λ(ξ<sub>1</sub>,…,ξ<sub>q</sub>) of the anticommuting variables. In complex-analytic and algebraic settings, smooth functions are replaced with holomorphic functions.”

**Sources:**

- Y. I. Manin, Gauge Field Theory and Complex Geometry (1988)

### The Berezinian supplies the Jacobian for supermanifold integration

**Remember:** Defining Ber(\[\[A,B\],\[C,D\]\]) = det(A − BD⁻¹C)/det(D) keeps multiplicativity and matches opposite odd-variable scaling.

*True by definition.* Rank \#10295. MSC 32C11 (Complex supergeometry), 15A15. arXiv math-ph, math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an invertible even block supermatrix X = \[\[A, B\], \[C, D\]\] over a supercommutative algebra, its Berezinian (superdeterminant) is Ber(X) = det(A − B D⁻¹ C) · det(D)⁻¹.

**Problem.** The Berezinian is multiplicative, Ber(XY) = Ber(X)Ber(Y), and transforms Berezin volume forms on a supermanifold under arbitrary super-coordinate changes.

**How the definition helps.** Odd Berezin integration ∫ θ dθ = 1 scales inversely to even integration (by det(D)⁻¹ instead of det(D)), and the Schur complement A − B D⁻¹ C cancels off-diagonal block mixing so multiplicativity follows from block LDU factorization (our own). Thus the Berezinian line bundle plays the exact role of the canonical bundle K<sub>M</sub> in supergeometry.

**Wikipedia:** [Berezinian](https://en.wikipedia.org/wiki/Berezinian). It says: “the Berezinian or superdeterminant is a generalization of the determinant to the case of supermatrices … The Berezinian plays a role analogous to the determinant when considering coordinate changes for integration on a supermanifold.”

**Sources:**

- F. A. Berezin, Introduction to Superanalysis (1987)

### Nuclear pseudocompact complexes reduce Grauert's theorem to two checks

**Remember:** Characterizing coherent complexes as nuclear and pseudocompact splits Grauert's proper direct image theorem into two checks.

*True by definition. Confidence: medium.* Rank \#13372. MSC 32C35 (Analytic sheaves and cohomology groups), 32L10. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let M be a complex of liquid modules, which are the condensed-mathematics version of complete topological vector spaces. M is pseudocompact if it has a bounded-above model built from compact projective modules. M is nuclear if every map P → M from a compact P comes from an element of P∨ ⊗ M, where P∨ is the internal dual.

**Problem.** For a proper map f between complex analytic spaces, the derived pushforward sends complexes with coherent cohomology to complexes with coherent cohomology. In particular, coherent sheaves on a compact complex space have finite-dimensional cohomology.

**How the definition helps.** Over a compact Stein set, a complex is coherent exactly when it is both nuclear and pseudocompact (our own). So the theorem reduces to showing that proper pushforward preserves each property (our own). Restriction of scalars over nuclear algebras preserves nuclearity, and proper pushforward equals exceptional pushforward, whose right adjoint preserves bounded sums. Proposition 9.19 and Theorems 12.17–12.18 of the complex notes supply these results.

**nLab:** [condensed mathematics](https://ncatlab.org/nlab/show/condensed+mathematics). It says: “to provide new "analysis-free" proofs of the finiteness of coherent cohomology, Serre duality, GAGA, and the Hirzebruch-Riemann-Roch theorem in complex analysis.”

**Sources:**

- [Dustin Clausen, Peter Scholze, Condensed Mathematics and Complex Geometry, lecture notes, University of Bonn (2022)](https://people.mpim-bonn.mpg.de/scholze/Complex.pdf)

### Hypersurfaces supply poles where points cannot

**Remember:** Removing a closed hypersurface {h = 0} preserves holomorphy via 1/h, unlike deleting a codimension-2 point.

*Rules out counterexamples. Confidence: medium.* Rank \#11663. MSC 32D05 (Domains of holomorphy), 32D20, 32E10. arXiv math.CV. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A domain in ℂⁿ is a domain of holomorphy if its holomorphic functions do not all extend across any part of its boundary. A closed analytic hypersurface is locally the zero set of one holomorphic function h that is not identically zero.

**Problem.** Removing a closed analytic hypersurface from a domain of holomorphy in ℂⁿ leaves a domain of holomorphy. Removing a point from a ball in dimension at least two destroys this property.

**How the definition helps.** The function 1/h is holomorphic off the hypersurface and has a pole along it, so it blocks extension there (our own). The original boundary blocks extension elsewhere, so the complement is locally a domain of holomorphy (our own). The solution of the Levi problem turns this local property into a global one (our own). A point has no such defining equation, and Hartogs’s theorem extends every function across a puncture in a ball of dimension at least two.

**Wikipedia:** [Domain of holomorphy](https://en.wikipedia.org/wiki/Domain_of_holomorphy). It says: “any function holomorphic on U ∖ K can be analytically continued to U”

**Sources:** none listed.

### Bott–Chern vanishing fills pluriharmonic holes

**Remember:** Compactly supported (1,1) Bott–Chern vanishing turns ∂∂̄-closed cutoffs into Hartogs pluriharmonic extensions.

*Makes the theorem clean to state or prove.* Rank \#13221. MSC 32D15 (Continuation of analytic objects in several complex variables), 32C35. arXiv math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Compactly supported Bott–Chern cohomology in degree (1,1) is the space of closed compactly supported (1,1)-forms modulo ∂∂̄ of compactly supported functions. Its vanishing means each such form is ∂∂̄ψ for a compactly supported function ψ (our own).

**Problem.** Let Ω be a domain in a Stein manifold of complex dimension at least two, and let K ⊂ Ω be compact with Ω ∖ K connected. Every pluriharmonic function on Ω ∖ K extends uniquely to a pluriharmonic function on Ω.

**How the definition helps.** Cut u off to zero near K, and the ∂∂̄ of the result is a closed compactly supported (1,1)-form on the Stein manifold (our own). This cohomology vanishes on a Stein manifold of dimension at least two, so the form is ∂∂̄ψ with ψ compactly supported (our own). Subtracting ψ gives a pluriharmonic function on Ω that agrees with u on an open part of Ω ∖ K, hence everywhere by connectedness (our own).

**Paper or page:** [Bott-Chern cohomology and the Hartogs extension theorem for pluriharmonic functions](https://arxiv.org/abs/2205.02494v2). It says: “Then every pluriharmonic function on Ω ∖ K has a unique pluriharmonic extension to Ω.”

**Sources:**

- [Xieping Wang, Bott-Chern cohomology and the Hartogs extension theorem for pluriharmonic functions (2024), Theorems 1.1 and 1.2](https://doi.org/10.2422/2036-2145.202205_007)

### Stein algebra homomorphisms recover holomorphic maps

**Remember:** Pullback turns holomorphic maps X → Y into unital homomorphisms 𝒪(Y) → 𝒪(X) with an exact Stein duality.

*Makes the theorem clean to state or prove.* Rank \#11563. MSC 32E10 (Stein spaces). arXiv math.CV, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Stein algebra of a Stein space X is the algebra 𝒪(X) of all its holomorphic functions. A holomorphic map f: X → Y gives the pullback homomorphism g ↦ g∘f from 𝒪(Y) to 𝒪(X), reversing direction.

**Problem.** For Stein spaces X and Y, every unital complex algebra homomorphism 𝒪(Y) → 𝒪(X) comes from exactly one holomorphic map X → Y.

**How the definition helps.** Benoist proves that taking global holomorphic functions is an equivalence from Stein spaces to their algebras with arrows reversed. Its full faithfulness is exactly this statement (our own). For X a point, it says every character of 𝒪(Y) is evaluation at one point of Y (our own).

**Paper or page:** [Stein spaces and Stein algebras](https://arxiv.org/abs/2410.05521v1). It says: “is an anti-equivalence of categories.”

**Sources:**

- [Olivier Benoist, Stein spaces and Stein algebras (2026)](https://doi.org/10.4064/ba260107-1-3)

### Holomorphic convexity kills high relative cohomology

**Remember:** Requiring K = K̂ in an n-dimensional Stein space lets Morse handles kill H<sup>k</sup>(X, K; ℤ) for all k &gt; n.

*Rules out counterexamples.* Rank \#13231. MSC 32E10 (Stein spaces). arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact subset K of a Stein space is holomorphically convex if it equals its holomorphic hull. The hull is the set of points x with \|f(x)\| ≤ max over K of \|f\| for every global holomorphic function f.

**Problem.** For an n-dimensional Stein space and a holomorphically convex compact set K, relative cohomology with constant integer coefficients vanishes in degrees above n.

**How the definition helps.** Holomorphic convexity is the hypothesis of Benoist’s vanishing theorem, and the theorem fails without it. The unit sphere in ℂ² is not holomorphically convex, because its hull is the closed ball (our own). Since ℂ² is contractible and the sphere has H³ = ℤ, the exact sequence of the pair gives relative H⁴ = ℤ, above n = 2 (our own).

**Paper or page:** [On the Artin vanishing theorem for Stein spaces](https://arxiv.org/abs/2410.04291v2). It says: “Then Hᵏ(S, K, 𝔽) = 0 for k &gt; n.”

**Sources:**

- [Olivier Benoist, On the Artin vanishing theorem for Stein spaces (2025)](https://doi.org/10.1112/blms.70124)

### Entire functional calculus presents Stein subspaces

**Remember:** Equipping 𝒪(X) with entire functional calculus presents closed Stein subspaces by their defining entire equations.

*Makes the theorem clean to state or prove.* Rank \#12906. MSC 32E10 (Stein spaces). arXiv math.CV, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An algebra with entire functional calculus is a complex algebra in which each entire function of n variables acts on n-tuples of elements. The action must send coordinate functions to projections and respect substitution of entire functions.

**Problem.** Let entire functions f₁, …, fₖ on ℂⁿ generate the ideal sheaf of a closed complex subspace X. Then the algebra 𝒪(X) of global holomorphic functions is the algebra with entire functional calculus presented by n generators and the equations fⱼ = 0.

**How the definition helps.** 𝒪(ℂⁿ) is the free algebra with entire functional calculus on n generators, so the presented algebra is 𝒪(ℂⁿ) modulo the ideal of the fⱼ (our own). Cartan’s theorem B for the ideal sheaf makes restriction from ℂⁿ to X surjective, with kernel the global sections of that sheaf (our own). Theorem B for the sheaf of relations among the fⱼ writes each such section as an entire combination of them (our own).

**nLab:** [Stein duality](https://ncatlab.org/nlab/show/Stein+duality). It says: “The equivalence functor sends a Stein space to its EFC-algebra of global sections.”

**Sources:**

- [J. P. Pridham, A differential graded model for derived analytic geometry (2020), Proposition 1.13](https://doi.org/10.1016/j.aim.2019.106922)
- [Alexei Yu. Pirkovskii, Holomorphically finitely generated algebras (2015), Theorem 3.23](https://doi.org/10.4171/jncg/192)

### Semi-positive bundles extend Kodaira vanishing to resolutions

**Remember:** Requiring semipositive curvature that is strictly positive at one point kills higher direct images of K<sub>X</sub>.

*Rules out counterexamples.* Rank \#12698. MSC 32F32 (Analytical consequences of geometric convexity (vanishing theorems, etc.)), 32L20. arXiv math.CV, math.AG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Hermitian line bundle L on a compact complex manifold X is quasi-positive if its curvature form is everywhere positive semidefinite and strictly positive at least at one point.

**Problem.** The Grauert–Riemenschneider vanishing theorem states that H<sup>q</sup>(X, K<sub>X</sub> ⊗ L) = 0 for q &gt; 0 whenever L is quasi-positive, and hence R<sup>q</sup> π\_\* K<sub>X</sub> = 0 for every resolution of singularities π: X → Y.

**How the definition helps.** Relaxing global strict positivity to quasi-positivity matches the pullback of an ample bundle along a resolution of singularities, where curvature degenerates only on the exceptional locus yet still forces harmonic forms to vanish identically (our own). The hard work is using analytic continuation or L² estimates on the complement of the degeneracy locus.

**Wikipedia:** [Grauert–Riemenschneider vanishing theorem](https://en.wikipedia.org/wiki/Grauert%E2%80%93Riemenschneider_vanishing_theorem). It says: “In mathematics, the Grauert–Riemenschneider vanishing theorem is an extension of the Kodaira vanishing theorem on the vanishing of higher cohomology groups of coherent sheaves on a compact complex manifold, due to Grauert and Riemenschneider (1970).”

**Sources:**

- H. Grauert and O. Riemenschneider, Verschwindungssätze für analytische Kohomologiegruppen auf komplexen Räumen (1970)

### Iterated CR brackets define Kohn–Hörmander finite type

**Remember:** Requiring finitely many Lie brackets of L and L̄ to span TM defines finite type even where the Levi form vanishes.

*True by definition.* Rank \#13032. MSC 32F18 (Finite-type conditions for the boundary of a domain), 32V05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** On a smooth real hypersurface M ⊂ ℂⁿ with CR bundle L, a point p ∈ M has finite commutator (Kohn–Bloom–Graham) type m if iterated Lie brackets of sections of L and L̄ of length at most m span the missing real transverse direction in ℂTM<sub>p</sub>.

**Problem.** For smoothly bounded pseudoconvex domains in ℂ², finite commutator type equals D'Angelo finite type and characterizes local subellipticity and hypoellipticity of the ∂̄-Neumann problem (Kohn, Catlin).

**How the definition helps.** Measuring the non-involutivity of L ⊕ L̄ by bracket length generalizes strict pseudoconvexity (type 2, where one bracket \[L, L̄\] suffices) into a finite algebraic hierarchy (our own). The hard work is proving that commutator type controls subelliptic Kohn multiplier ideals and matches complex-curve contact orders in dimension two.

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Formally, a CR manifold is a differentiable manifold M together with a preferred complex distribution L, or in other words a complex subbundle of the complexified tangent bundle ℂTM=TM⊗ℝℂ such that \[L,L\]⊆L (L is formally integrable) L∩L̄={0}.”

**Sources:**

- J. J. Kohn, Boundary behavior of ∂̄ on weakly pseudo-convex manifolds of dimension two (1972)

### Full squeezing identifies biholomorphic unit balls

**Remember:** Measuring the largest inscribed ball inside injective images into Bⁿ makes squeezing = 1 force a ball.

*Makes the theorem clean to state or prove.* Rank \#13390. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables). arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let p be a point of a bounded domain in ℂⁿ. Take the injective holomorphic maps from the domain into the unit ball of ℂⁿ that send p to 0. The squeezing function at p is the supremum of the radii r such that some image contains the ball of radius r about 0.

**Problem.** If the squeezing function equals one anywhere, the domain admits a holomorphic bijection onto the unit ball with holomorphic inverse.

**How the definition helps.** Limits of embeddings and of their inverses show that the supremum is attained (our own). So value one gives an embedding whose image contains every ball of radius less than one, hence the whole ball. An injective holomorphic map between domains of the same dimension has a holomorphic inverse.

**Paper or page:** [d-balanced squeezing function](https://arxiv.org/abs/2103.00526). It says: “then D is biholomoprhically equivalent to Ω.”

**Sources:**

- [d-balanced squeezing function, Corollary 4.6](https://arxiv.org/abs/2103.00526)

### Fefferman measure makes Szegő metrics invariant

**Remember:** Weighting boundary area by J(ρ)<sup>1/(n+1)</sup>/\|∇ρ\| cancels Jacobians, making Szegő metrics biholomorphic invariants.

*True by definition.* Rank \#13521. MSC 32F45 (Invariant metrics and pseudodistances in several complex variables), 32A25. arXiv math.CV. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let ρ be a defining function of a smooth strictly pseudoconvex domain in ℂⁿ. Let J(ρ) be the absolute determinant of the complex Hessian of ρ, bordered by its complex gradient, the conjugate gradient and a zero corner. Fefferman measure on the boundary is surface area times a constant times the (n+1)st root of J(ρ), divided by \|∇ρ\|.

**Problem.** Let S be the Szegő kernel for Fefferman measure, and give the domain the metric of mixed complex second derivatives of log S(z,z). Holomorphic isomorphisms between smoothly bounded, simply connected, strictly pseudoconvex domains preserve this metric.

**How the definition helps.** Fefferman measure is built so that a holomorphic isomorphism φ changes it only by a power of \|det φ′\| (our own). So composition weighted by a holomorphic power of det φ′ is unitary between Hardy spaces, and simple connectivity supplies that power (our own). So S(z,z) changes by that holomorphic factor times its conjugate, and the logarithm of this product has zero mixed second derivatives (our own).

**Wikipedia:** [Szegő kernel](https://en.wikipedia.org/wiki/Szeg%C5%91_kernel). It says: “a reproducing kernel on a natural Hilbert space”

**Sources:**

- [David Barrett and Lina Lee, On the Szegő Metric](https://doi.org/10.1007/s12220-012-9329-x)

### q-concavity bounds low-degree coherent sheaf cohomology

**Remember:** Requiring n − q + 1 positive Hessian eigenvalues on an inverse exhaustion makes low coherent cohomology finite.

*Makes the theorem clean to state or prove.* Rank \#13305. MSC 32F10 (q-convexity, q-concavity), 32C35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A complex n-manifold X is q-pseudoconcave if it admits a smooth positive function φ → 0 at infinity whose complex Hessian has at least n − q + 1 positive eigenvalues outside a compact set (e.g., removing a low-dimensional subvariety from a compact manifold).

**Problem.** The q-concave Andreotti–Grauert theorem proves that for any coherent analytic sheaf ℱ on a q-pseudoconcave space X, the cohomology groups H<sup>i</sup>(X, ℱ) are finite-dimensional for all i &lt; codh(ℱ) − q.

**How the definition helps.** Reversing the exhaustion direction flips the Andreotti–Grauert bumping argument from top degrees to low degrees, immediately yielding Hartogs-type extension and finite dimensionality of global sections on punctured projective varieties (our own). The hard work is proving local vanishing of cohomology on q-concave boundary shells.

**Wikipedia:** [Andreotti–Grauert theorem](https://en.wikipedia.org/wiki/Andreotti%E2%80%93Grauert_theorem). It says: “Let X be a (not necessarily reduced) complex analytic space, and ℱ a coherent analytic sheaf over X. Then, dimℂHi(X,ℱ)&lt;∞ for i≥q (resp. i&lt;codh(ℱ)−q), if X is q-pseudoconvex (resp. q-pseudoconcave).”

**Sources:**

- A. Andreotti and H. Grauert, Théorème de finitude pour la cohomologie des espaces complexes (1962)

### q-convexity controls high-degree coherent cohomology

**Remember:** An exhaustion whose Levi form has at most q−1 nonpositive eigenvalues bounds coherent cohomology above degree q.

*Makes the theorem clean to state or prove.* Rank \#13501. MSC 32F10 (q-convexity, q-concavity), 32C35. arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A complex n-manifold X is q-convex (q-pseudoconvex) if it admits a smooth exhaustion function whose complex Hessian has at least n − q + 1 positive eigenvalues outside a compact subset; it is q-complete when this holds everywhere.

**Problem.** Andreotti–Grauert theorem: for every coherent analytic sheaf ℱ on a q-convex manifold X, dim Hⁱ(X, ℱ) &lt; ∞ for all i ≥ q; if X is q-complete, then Hⁱ(X, ℱ) = 0 for all i ≥ q.

**How the definition helps.** Interpolating between Stein manifolds (1-complete) and compact manifolds (n-convex), counting positive Levi eigenvalues directly caps the degrees where local ∂̄-obstructions can survive (our own). Bumping sublevel sets across the compact core then reduces global cohomology to finite-dimensional Mayer–Vietoris gluing (our own).

**Wikipedia:** [Andreotti–Grauert theorem](https://en.wikipedia.org/wiki/Andreotti%E2%80%93Grauert_theorem). It says: “dim\_ℂ Hⁱ(X, ℱ) &lt; ∞ for i ≥ q (resp. i &lt; codh(ℱ) − q), if X is q-pseudoconvex (resp. q-pseudoconcave). (finiteness) Hⁱ(X, ℱ) = 0 for i ≥ q, if X is q-complete. (vanish)”

**Sources:**

- Aldo Andreotti and Hans Grauert, Théorème de finitude pour la cohomologie des espaces complexes (1962)

### Mixed Hodge structures extend Hodge theory to degenerations

**Remember:** Pairing an increasing weight filtration W with a Hodge filtration F extends Hodge theory to singular spaces.

*Makes the theorem clean to state or prove.* Rank \#3335. MSC 32G20 (Period matrices, variation of Hodge structure; degenerations), 14D07. arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A mixed Hodge structure on a finite-dimensional rational vector space V consists of an increasing weight filtration W<sub>•</sub> on V and a decreasing Hodge filtration F<sup>•</sup> on V\_ℂ such that F<sup>•</sup> induces a pure weight-k Hodge structure on each graded piece Gr<sup>W</sup><sub>k</sub> V.

**Problem.** Deligne proved that the cohomology of every complex algebraic variety (singular or noncompact), as well as the limiting cohomology of a degenerating family of projective manifolds, carries a canonical functorial mixed Hodge structure.

**How the definition helps.** Layering pure Hodge structures inside an increasing weight filtration W<sub>•</sub> creates a strictly exact abelian category, so long exact sequences of pairs and degenerating families preserve Hodge types automatically (our own). The hard work is constructing the logarithmic de Rham complex on a smooth normal-crossings compactification and proving E₁-degeneration.

**Wikipedia:** [Mixed Hodge structure](https://en.wikipedia.org/wiki/Mixed_Hodge_structure). It says: “In algebraic geometry, a mixed Hodge structure is an algebraic structure containing information about the cohomology of general algebraic varieties. It is a generalization of a Hodge structure, which is used to study smooth projective varieties.”

**Sources:**

- P. Deligne, Théorie de Hodge II (1971)

### Abelian models remove Calabi–Yau obstructions

**Remember:** Linking Kodaira–Spencer DGLAs by quasi-isomorphisms to abelian models makes Calabi–Yau deformations unobstructed.

*True by definition.* Rank \#9357. MSC 32G05 (Deformations of complex structures), 32Q25. arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Kodaira–Spencer algebra is the differential graded Lie algebra of tangent-valued (0,q)-forms that governs deformations of complex structure. A quasi-isomorphism is a map that preserves differential and bracket and induces isomorphisms on cohomology. The algebra is homotopy abelian if a chain of quasi-isomorphisms, each pointing either way, connects it to an algebra with zero bracket.

**Problem.** For a smooth complex projective variety with a nowhere vanishing holomorphic volume form, the Kodaira–Spencer algebra is homotopy abelian. Every formal deformation therefore lifts across each small extension of parameter algebras, a surjection with kernel annihilated by the maximal ideal.

**How the definition helps.** With zero bracket, the deformation equation dx + ½\[x,x\] = 0 becomes the linear equation dx = 0, so every solution lifts across a small extension (our own). Iacono and Manetti prove the algebra is homotopy abelian, and deformation functors are invariant under quasi-isomorphisms, so the lifting transfers (our own).

**Wikipedia:** [Bogomolov–Tian–Todorov theorem](https://en.wikipedia.org/wiki/Bogomolov%E2%80%93Tian%E2%80%93Todorov_theorem). It says: “Consequently the deformations of X are unobstructed.”

**Sources:**

- [D. Iacono and M. Manetti, An algebraic proof of Bogomolov-Tian-Todorov theorem](https://doi.org/10.1007/978-3-8348-9680-3_5)

### Boundary lengths close Mirzakhani's volume recursion

**Remember:** Treating geodesic boundary lengths L<sub>i</sub> as free variables turns Weil–Petersson volumes into recursive polynomials.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1226. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 14H10, 53D30. arXiv math.GT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For numbers L<sub>1</sub>, …, L<sub>n</sub> ≥ 0, let M<sub>g,n</sub>(L) be the moduli space of hyperbolic surfaces of genus g with n boundary components that are closed geodesics of lengths L<sub>1</sub>, …, L<sub>n</sub>, up to isometry; a length 0 means a cusp. Let V<sub>g,n</sub>(L) be the volume of this space for the Weil–Petersson symplectic form, which is Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub> in the lengths and twists of a decomposition of the surface into pairs of pants, the spheres with three holes.

**Problem.** For n ≥ 1 and 2g − 2 + n &gt; 0, the volume V<sub>g,n</sub>(L) is a polynomial in L<sub>1</sub><sup>2</sup>, …, L<sub>n</sub><sup>2</sup> of degree 3g − 3 + n. A recursion that removes one pair of pants determines all these polynomials from V<sub>0,3</sub> = 1 and V<sub>1,1</sub>(L) for the torus with one hole (Mirzakhani).

**How the definition helps.** When a pair of pants that contains a boundary component is cut off, the new boundary geodesics can have any length, so a recursion exists only for the whole family with the lengths as variables (our own). Even the volumes for surfaces with cusps, where every L<sub>i</sub> is 0, come from this larger family (our own). The work went into Mirzakhani's extension of McShane's identity, a sum over simple closed geodesics, to surfaces with boundary, and into the integration of that identity over moduli space with Wolpert's formula for the symplectic form.

**Wikipedia:** [Maryam Mirzakhani](https://en.wikipedia.org/wiki/Maryam_Mirzakhani), [Topological recursion](https://en.wikipedia.org/wiki/Topological_recursion), [McShane's identity](https://en.wikipedia.org/wiki/McShane%27s_identity). It says: “In her thesis, Mirzakhani found a volume formula for the moduli space of bordered Riemann surfaces of genus g with n geodesic boundary components.”

**Sources:**

- [Maryam Mirzakhani, Simple geodesics and Weil–Petersson volumes of moduli spaces of bordered Riemann surfaces, Inventiones Mathematicae 167 (2007) 179–222](https://doi.org/10.1007/s00222-006-0013-2)
- [Greg McShane, Simple geodesics and a series constant over Teichmüller space, Inventiones Mathematicae 132 (1998) 607–632](https://doi.org/10.1007/s002220050235)
- [Scott Wolpert, On the Weil–Petersson geometry of the moduli space of curves, American Journal of Mathematics 107 (1985) 969–997](https://doi.org/10.2307/2374363)

### Kobayashi equality makes Teichmüller automorphisms isometric

**Remember:** Identifying Teichmüller distance with the intrinsic Kobayashi metric makes every biholomorphism an isometry.

*True by definition.* Rank \#4668. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 32F45, 30F60. arXiv math.CV, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Define the Teichmüller metric as the Kobayashi metric of Teichmüller space, the complex manifold of marked Riemann surfaces of genus g ≥ 2. The Kobayashi metric is the largest distance for which no holomorphic map from the unit disc, with its hyperbolic metric \|dz\|/(1 − \|z\|<sup>2</sup>), increases distance. The classical definition is ½ log K, where K is the least dilatation, the largest stretch of small circles into ellipses, of a quasiconformal map between two marked surfaces in the isotopy class given by the markings.

**Problem.** Every biholomorphic map of the Teichmüller space of genus g ≥ 2 onto itself is an isometry of the Teichmüller metric.

**How the definition helps.** A biholomorphic map and its inverse carry holomorphic discs to holomorphic discs, so they keep any distance that is defined from holomorphic discs alone (our own). No property of quasiconformal maps enters. The work moves into Royden's theorem that the Kobayashi metric of Teichmüller space equals ½ log K. Royden then used the isometry property to show that these maps all come from the mapping class group, the group of isotopy classes of diffeomorphisms of the surface.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric), [Halsey Royden](https://en.wikipedia.org/wiki/Halsey_Royden). It says: “Teichmüller space is Kobayashi hyperbolic and its Kobayashi metric coincides with the Teichmüller metric. This latter result is used in Royden's proof that the mapping class group is the full group of isometries for the Teichmüller metric.”

**Sources:**

- [H. L. Royden, Report on the Teichmüller metric, Proceedings of the National Academy of Sciences 65 (1970) 497–499](https://doi.org/10.1073/pnas.65.3.497)
- [H. L. Royden, Automorphisms and isometries of Teichmüller space, in Advances in the Theory of Riemann Surfaces, Annals of Mathematics Studies 66 (1971) 369–384](https://doi.org/10.1515/9781400822492-026)
- [Shoshichi Kobayashi, Invariant distances on complex manifolds and holomorphic mappings, Journal of the Mathematical Society of Japan 19 (1967) 460–480](https://doi.org/10.2969/jmsj/01940460)

### Untwisting unipotent monodromy gives limiting Hodge flags

**Remember:** Multiplying lifted period flags by exp(−z log T) cancels monodromy and extends Hodge flags across punctures.

*Makes the theorem clean to state or prove.* Rank \#9650. MSC 32G20 (Period matrices, variation of Hodge structure; degenerations). arXiv math.CV, math.AG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A period flag Φ(z), lifted to z with t = exp(2πiz), changes to TΦ(z) when z goes to z + 1, where T is the monodromy. When T − I is nilpotent, the untwisted flag is Ψ(t) = exp(−z log T)Φ(z).

**Problem.** For a polarized integral variation of Hodge structure on a punctured disc with T − I nilpotent, the untwisted flag Ψ extends holomorphically across the puncture. Its limit lies in the flag space cut out by the polarization’s orthogonality equations.

**How the definition helps.** The exponential cancels the monodromy after one turn, so Ψ is a single-valued holomorphic map on the punctured disc (our own). Schmid’s nilpotent orbit theorem proves that it extends across zero, using the integral lattice and the polarization (our own). The limit satisfies the closed orthogonality equations but may fail positivity (our own).

**Paper or page:** [On the nilpotent orbit theorem of complex variations of Hodge structure](https://arxiv.org/abs/2203.04266v3). It says: “Ψ extends holomorphically to Δᵖ⁺ᑫ”

**Sources:**

- [W. Schmid, Variation of Hodge Structure: The Singularities of the Period Mapping](https://doi.org/10.1007/BF01389674)

### Intrinsic pairings make Weil–Petersson invariant

**Remember:** Integrating q₁q̄₂/ρ² directly on the surface makes the Weil–Petersson metric invariant under mapping classes.

*True by definition.* Rank \#5580. MSC 32G15 (Moduli of Riemann surfaces, Teichmüller theory (complex-analytic aspects in several variables)), 30F60, 53D30. arXiv math.DG, math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The cotangent space of Teichmüller space at a marked Riemann surface X of genus g ≥ 2 is the space of holomorphic quadratic differentials on X, the expressions q(z) dz<sup>2</sup> with q holomorphic. Write the hyperbolic metric of X as ρ(z)<sup>2</sup> \|dz\|<sup>2</sup>. The Weil–Petersson pairing of q<sub>1</sub> and q<sub>2</sub> is the integral over X of q<sub>1</sub> q̄<sub>2</sub> / ρ<sup>2</sup>, which is an area form and so needs no choice of coordinates; the dual pairing on tangent vectors is the Weil–Petersson metric.

**Problem.** The mapping class group, the diffeomorphisms of the surface up to isotopy, acts on Teichmüller space by isometries of the Weil–Petersson metric. So the metric and its Kähler form descend to the moduli space of Riemann surfaces, and Wolpert's expression Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub> for this form in the lengths ℓ<sub>i</sub> and twists τ<sub>i</sub> of a pants decomposition gives the same form for every pants decomposition.

**How the definition helps.** The pairing uses only the Riemann surface X and its hyperbolic metric, and a mapping class changes only the marking, so the invariance is immediate (our own). If the form were defined as Σ dℓ<sub>i</sub> ∧ dτ<sub>i</sub>, the fact that it does not depend on the pants decomposition would be a hard theorem (our own). The work went into the identification of the cotangent space with quadratic differentials, into the proof by Ahlfors that the metric is Kähler, and into Wolpert's proof of the formula, which holds up to a constant factor fixed by convention.

**Wikipedia:** [Weil–Petersson metric](https://en.wikipedia.org/wiki/Weil%E2%80%93Petersson_metric), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “Since the Riemann surface has a natural hyperbolic metric, at least if it has negative Euler characteristic, one can define a Hermitian inner product on the space of quadratic differentials by integrating over the Riemann surface. This induces a Hermitian inner product on the tangent space to each point of Teichmüller space, and hence a Riemannian metric.”

**Sources:**

- [Lars V. Ahlfors, Some remarks on Teichmüller's space of Riemann surfaces, Annals of Mathematics 74 (1961) 171–191](https://doi.org/10.2307/1970309)
- [Scott Wolpert, On the Weil–Petersson geometry of the moduli space of curves, American Journal of Mathematics 107 (1985) 969–997](https://doi.org/10.2307/2374363)
- [Scott Wolpert, On the symplectic geometry of deformations of a hyperbolic surface, Annals of Mathematics 117 (1983) 207–234](https://doi.org/10.2307/2007075)

### Ample classes exclude K3 period reflections

**Remember:** Fixing an ample class h in H²(X, ℤ) breaks Weyl reflections, making the K3 global Torelli isomorphism unique.

*Rules out counterexamples.* Rank \#8448. MSC 32G13 (Complex-analytic moduli problems), 32G20. arXiv math.AG, math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A polarized K3 surface carries a chosen ample class h in second integral cohomology, the first Chern class of a line bundle whose powers embed it in projective space.

**Problem.** Take an isometry between the second integral cohomology lattices of two polarized K3 surfaces. If it matches the lines of holomorphic two-forms and the chosen ample classes, it comes from a unique isomorphism of the surfaces.

**How the definition helps.** An ample class has positive intersection with every curve, so no reflection in the class of a smooth rational curve fixes it (our own). The ample cones are chambers cut out by these reflections, so matching the ample classes matches the ample cones (our own). The strong Torelli theorem then gives a unique isomorphism that induces the isometry (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “generated by reflections in the set of roots Δ”

**Sources:**

- [D. Burns and M. Rapoport, On the Torelli problem for kählerian K-3 surfaces](https://doi.org/10.24033/asens.1287)

### Transport KZ associators turn the pentagon into a loop

**Remember:** Defining Φ<sub>KZ</sub> = G₁⁻¹G₀ as regularized KZ transport turns Drinfeld's pentagon identity into a contractible loop.

*True by definition. Confidence: medium.* Rank \#9688. MSC 32G34 (Moduli and deformations for ordinary differential equations (e.g., Knizhnik-Zamolodchikov equation)), 18M15, 17B37. arXiv math.QA, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The KZ associator Φ<sub>KZ</sub> comes from the universal equation dG/dz = (a/z + b/(z − 1))G with noncommuting a and b. Let G₀ be the solution that behaves like zᵃ near 0 and G₁ the solution that behaves like (1 − z)ᵇ near 1. Then Φ<sub>KZ</sub> = G₁⁻¹G₀, a renormalized parallel transport from 0 to 1.

**Problem.** Φ<sub>KZ</sub> satisfies Drinfeld's pentagon equation in the completed enveloping algebra of the Drinfeld–Kohno Lie algebra t₄.

**How the definition helps.** Each of the five factors is the transport of the flat universal KZ connection along one edge of a pentagon (our own summary). The pentagon is a cell of the real part of the compactified moduli space of five points on the projective line. It bounds a disc on which the connection is flat, so the product of the five transports is the identity. The work moves into flatness on five-point configurations and into the asymptotics that identify each edge transport with a copy of Φ<sub>KZ</sub>.

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “An explicit associator over ℂ was constructed by Drinfeld from the monodromy of a universal version of the Knizhnik-Zamolodchikov equation.”

**Sources:** none listed.

### Unipotent canonical extensions preserve tensor products

**Remember:** Pinning logarithmic residue eigenvalues to \[0, 1) makes unipotent Deligne canonical extensions commute with ⊗.

*Rules out counterexamples. Confidence: medium.* Rank \#12613. MSC 32G20 (Period matrices, variation of Hodge structure; degenerations), 14D07. arXiv math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A logarithmic extension of a flat bundle across a puncture is a bundle over the full disc in which the connection has at most a simple pole. Deligne’s canonical extension is the unique logarithmic extension whose residue has eigenvalues with real parts in \[0,1). Monodromy T is unipotent if T − I is nilpotent.

**Problem.** If both bundles have unipotent monodromy, their canonical extensions tensor to the canonical extension of their tensor product.

**How the definition helps.** When the monodromy is unipotent, the residue of the canonical extension is nilpotent (our own). On the tensor product the residue is R₁ ⊗ 1 + 1 ⊗ R₂, a sum of commuting nilpotents, so it is nilpotent and its eigenvalues lie in \[0,1) (our own). Deligne’s uniqueness then identifies the tensor of the extensions as the canonical extension (our own). Without unipotence it fails: residues one half each give tensor residue one, while the canonical extension of the product has residue zero (our own).

**Paper or page:** [Variation of mixed Hodge structure and its applications](https://arxiv.org/abs/2304.00672). It says: “where ˡ(·) stands for the lower canonical extension as before.”

**Sources:**

- [Pierre Deligne, Équations différentielles à points singuliers réguliers (1970)](https://doi.org/10.1007/BFb0061194)

### Bergman kernel asymptotics govern biholomorphic boundary regularity

**Remember:** Jacobian transformation of the Bergman kernel K(z, w) turns biholomorphic boundary smoothness into asymptotics.

*True by definition.* Rank \#11942. MSC 32H40 (Boundary regularity of mappings in several complex variables), 32A25. arXiv math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Bergman kernel K\_Ω(z, w) is the reproducing kernel of the Hilbert space L²<sub>h</sub>(Ω) of square-integrable holomorphic functions; under a biholomorphism F: Ω₁ → Ω₂ it satisfies K<sub>Ω₁</sub>(z, w) = K<sub>Ω₂</sub>(F(z), F(w)) det F′(z) det F̄′(w).

**Problem.** Fefferman's mapping theorem (and Bell–Ligocka's proof via the Bergman kernel) proves that every biholomorphism between smoothly bounded strictly pseudoconvex domains in ℂⁿ extends to a C<sup>∞</sup> diffeomorphism of their closures.

**How the definition helps.** Because K\_Ω transforms algebraically by the holomorphic Jacobian, smooth boundary regularity of K\_Ω(·, w) lets one express F′ and F as quotients of smooth boundary functions (our own). The hard work is deriving Fefferman's singular asymptotic expansion of K\_Ω(z, z) at the boundary (or proving Bell's Condition R via subelliptic ∂̄-Neumann estimates).

**Wikipedia:** [Bergman kernel](https://en.wikipedia.org/wiki/Bergman_kernel). It says: “In the mathematical study of several complex variables, the Bergman kernel, named after Stefan Bergman, is the reproducing kernel for the Hilbert space (RKHS) of all square integrable holomorphic functions on a domain D in Cn.”

**Sources:**

- C. Fefferman, The Bergman kernel and biholomorphic mappings of pseudoconvex domains (1974)

### Equidimensional Nevanlinna theory parallels Diophantine heights

**Remember:** Matching characteristic T<sub>f</sub>(r) with Weil height turns Carlson–Griffiths value distribution into Vojta's dictionary.

*Makes the theorem clean to state or prove.* Rank \#11997. MSC 32H30 (Value distribution theory in higher dimensions), 11J97. arXiv math.CV, math.NT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For an equidimensional holomorphic map f: ℂⁿ → X into a projective n-manifold with a simple normal-crossings divisor D, the Carlson–Griffiths characteristic and counting functions integrate pullbacks of line-bundle curvature forms.

**Problem.** The Carlson–Griffiths equidistribution theorem proves a Second Main Theorem for equidimensional maps f: ℂⁿ → X omitting or meeting D when K<sub>X</sub> + D is ample, inspiring Vojta's Diophantine conjectures.

**How the definition helps.** Constructing a singular negatively curved volume form with logarithmic poles along D turns the Second Main Theorem into an integrated Ahlfors–Schwarz curvature comparison (our own). The hard work is proving the calculus lemma for the logarithmic derivative in higher dimensions and bounding ramification.

**Wikipedia:** [Value distribution theory of holomorphic functions](https://en.wikipedia.org/wiki/Value_distribution_theory_of_holomorphic_functions). It says: “The theory exists for analytic functions (and meromorphic functions) of one complex variable z, or of several complex variables. The now-classical theory received renewed interest when Paul Vojta suggested some analogies to the problem of integral solutions to Diophantine equations.”

**Sources:**

- J. Carlson and P. Griffiths, A defect relation for equidimensional holomorphic mappings between algebraic varieties (1972)

### Stein factorization forces connected fibers

**Remember:** Matching holomorphic functions on Y′ and their preimages in X leaves no room for disconnected fibers.

*True by definition.* Rank \#12681. MSC 32H35 (Proper holomorphic mappings, finiteness theorems), 32C35. arXiv math.CV, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Stein factorization of a proper holomorphic map X → Y writes it as X → Y′ → Y, with Y′ finite over Y. Its defining property is that the holomorphic functions on an open set of Y′ are exactly those on its inverse image in X (our own).

**Problem.** The first map in Stein factorization has connected fibers.

**How the definition helps.** If a fiber of X → Y′ had two parts, properness would put the inverse image of a small neighborhood inside two disjoint open sets around them (our own). The function equal to 0 on one and 1 on the other is holomorphic, so it comes from Y′, which is impossible at a single point (our own).

**Wikipedia:** [Stein factorization](https://en.wikipedia.org/wiki/Stein_factorization). It says: “Roughly speaking, Stein factorization contracts the connected components of the fibers of a mapping to points.”

**Sources:**

- [Karl Stein, Analytische Zerlegungen komplexer Räume (1956)](https://doi.org/10.1007/BF01343331)

### Condition R transfers boundary smoothness to maps

**Remember:** If the Bergman projection preserves boundary smoothness, every biholomorphism extends smoothly to the boundary.

*Makes the theorem clean to state or prove.* Rank \#13535. MSC 32H02 (Holomorphic mappings, (holomorphic) embeddings and related questions in several complex variables), 32A36. arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Bergman projection is the orthogonal projection of L² onto the square-integrable holomorphic functions. A domain satisfies Condition R if this projection maps functions smooth up to the boundary to functions smooth up to the boundary.

**Problem.** Suppose two smooth bounded domains admit continuous functions subharmonic on complex lines with relatively compact sublevel sets. If either satisfies Condition R, every holomorphic isomorphism between them extends smoothly with smooth inverse to their closures.

**How the definition helps.** The Bell–Ligocka theorem shows that Condition R on one domain makes a holomorphic isomorphism extend smoothly to the closures in both directions (our own). Its proof transforms the Bergman projection by Jacobian-weighted composition and uses inputs that vanish to high order at the boundary (our own).

**nLab:** [Bergman kernel](https://ncatlab.org/nlab/show/Bergman+kernel). It says: “The Bergman kernel is the reproducing kernel for the Hilbert space of square integrable holomorphic functions in a domain in ℂⁿ.”

**Sources:**

- [Bell and Ligocka, A simplification and extension of Fefferman's theorem on biholomorphic mappings (1980)](https://link.springer.com/article/10.1007/BF01418930)
- [Bell, Biholomorphic mappings and the ∂̄-problem (1981)](https://annals.math.princeton.edu/1981/114-1/p04)

### Calabi–Yau threefolds compactify superstring extra dimensions

**Remember:** SU(3) holonomy on a Ricci-flat Kähler 3-fold supplies a covariantly constant spinor, preserving 4D supersymmetry.

*Makes the theorem clean to state or prove.* Rank \#7801. MSC 32J81 (Applications of compact analytic spaces to the sciences), 32Q25, 81T33. arXiv math.AG, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Calabi–Yau threefold is a compact Kähler manifold of complex dimension 3 with trivial canonical bundle (c₁ = 0) and holonomy contained in SU(3), carrying a unique Ricci-flat Kähler metric in each Kähler class.

**Problem.** Candelas–Horowitz–Strominger–Witten showed that compactifying 10D heterotic superstring theory on a Calabi–Yau threefold X preserves N = 1 supersymmetry in 4D, with net chiral matter generations given by \|χ(X)\|/2 = \|h<sup>1,1</sup> − h<sup>2,1</sup>\|.

**How the definition helps.** Reducing 6D holonomy from SO(6) to SU(3) leaves exactly one invariant parallel spinor, which satisfies the supersymmetry Killing equation automatically and identifies massless 4D fields with harmonic (1,1) and (2,1) forms (our own). The hard work is Yau's proof of the Calabi conjecture guaranteeing existence of the Ricci-flat metric.

**Wikipedia:** [Calabi–Yau manifold](https://en.wikipedia.org/wiki/Calabi%E2%80%93Yau_manifold). It says: “Particularly in superstring theory, the extra dimensions of spacetime are sometimes conjectured to take the form of a 6-dimensional Calabi–Yau manifold, which led to the idea of mirror symmetry. Their name was coined by Candelas et al. (1985).”

**Sources:**

- P. Candelas, G. T. Horowitz, A. Strominger, and E. Witten, Vacuum configurations for superstrings (1985)

### Toroidal embeddings resolve boundary cusps via toric fans

**Remember:** Modeling boundary neighborhoods on toric fans turns singular cusp compactifications into smooth normal crossings.

*True by definition.* Rank \#11605. MSC 32J05 (Compactification of analytic spaces), 14M25. arXiv math.AG, math.CV. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A toroidal embedding U ↪︎ X is an open inclusion of analytic or algebraic spaces that is locally isomorphic to the inclusion of the algebraic torus (ℂ\*)ⁿ into a toric variety defined by a rational polyhedral fan.

**Problem.** Ash–Mumford–Rapoport–Tai proved that choosing Γ-admissible smooth cone decompositions yields smooth toroidal compactifications of arithmetic quotients Γ∖D with normal-crossings boundary divisors mapping onto the Baily–Borel compactification.

**How the definition helps.** Describing each cusp neighborhood by a combinatorial fan reduces resolution of cusp singularities to subdividing polyhedral cones into unimodular simplices (our own). The hard work is constructing Γ-invariant admissible polyhedral decompositions of the homogeneous self-dual cones at every rational boundary component.

**Wikipedia:** [Toroidal embedding](https://en.wikipedia.org/wiki/Toroidal_embedding). It says: “In algebraic geometry, a toroidal embedding is an open embedding of algebraic varieties that locally looks like the embedding of the open torus into a toric variety. The notion was introduced by Mumford to prove the existence of semistable reductions of algebraic varieties over one-dimensional bases.”

**Sources:**

- A. Ash, D. Mumford, M. Rapoport, and Y. Tai, Smooth Compactifications of Locally Symmetric Varieties (1975)

### Twistor spaces encode self-dual 4-manifolds as complex 3-folds

**Remember:** Fibering orthogonal complex structures over a 4-manifold encodes self-dual instantons as complex 3-folds.

*True by definition.* Rank \#11826. MSC 32J17 (Compact complex 3-folds), 32L25. arXiv math.DG, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The twistor space Z of an oriented Riemannian 4-manifold M is the ℙ¹-bundle of positively oriented orthogonal complex structures on tangent spaces of M (for M = S⁴, Z = ℙ³).

**Problem.** The Atiyah–Hitchin–Singer and Penrose–Ward theorems prove that Z is a compact complex 3-fold if and only if M is self-dual, converting self-dual Yang–Mills instantons into holomorphic vector bundles on Z.

**How the definition helps.** Lifting 4D conformal geometry to the total space Z of local complex structures translates nonlinear anti-self-duality PDEs into holomorphic integrability along twistor lines (our own). The hard work is verifying vanishing of the Nijenhuis tensor of Z from W₋ = 0 and proving Hitchin's theorem that almost all compact twistor 3-folds are non-Kähler.

**Wikipedia:** [Twistor correspondence](https://en.wikipedia.org/wiki/Twistor_correspondence). It says: “In mathematical physics, the twistor correspondence (also known as Penrose–Ward correspondence) is a bijection between instantons on complexified Minkowski space and holomorphic vector bundles on twistor space, which as a complex manifold is ℙ3, or complex projective 3-space.”

**Sources:**

- M. F. Atiyah, N. J. Hitchin, and I. M. Singer, Self-duality in four-dimensional Riemannian geometry (1978)

### Griffiths intermediate Jacobians vary holomorphically in families

**Remember:** Putting the filtration complex structure on H<sup>2p−1</sup>(M, ℝ)/ℤ makes intermediate Jacobians vary holomorphically.

*True by definition.* Rank \#9804. MSC 32J25 (Transcendental methods of algebraic geometry (complex-analytic aspects)), 32G20. arXiv math.AG, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For a compact Kähler manifold M, the p-th Griffiths intermediate Jacobian is the complex torus J<sup>p</sup>(M) = H<sup>2p−1</sup>(M, ℂ) / (F<sup>p</sup> H<sup>2p−1</sup>(M, ℂ) + H<sup>2p−1</sup>(M, ℤ)), where F<sup>p</sup> is the Hodge filtration.

**Problem.** Griffiths proved that J<sup>p</sup>(M) varies holomorphically in families of complex manifolds and receives the Abel–Jacobi map on null-homologous codimension-p cycles, detecting non-triviality of algebraic cycles modulo algebraic equivalence.

**How the definition helps.** Using the holomorphic Hodge filtration F<sup>p</sup> (instead of Weil's alternating-sign splitting) sacrifices polarization on higher pieces in exchange for holomorphic variation in moduli, making infinitesimal Abel–Jacobi invariants computable (our own). The hard work is using the intermediate Jacobian of cubic threefolds (Clemens–Griffiths) to prove irrationality.

**Wikipedia:** [Intermediate Jacobian](https://en.wikipedia.org/wiki/Intermediate_Jacobian). It says: “In mathematics, the intermediate Jacobian of a compact Kähler manifold or Hodge structure is a complex torus that is a common generalization of the Jacobian variety of a curve and the Picard variety and the Albanese variety. The ones constructed by Griffiths behave well under holomorphic deformations.”

**Sources:**

- P. A. Griffiths, Periods of integrals on algebraic manifolds II (1968)

### Fujiki class C extends Kähler Hodge theory to bimeromorphic models

**Remember:** Closing compact Kähler manifolds under bimeromorphic equivalence preserves Hodge decomposition and the ∂∂̄-lemma.

*True by definition.* Rank \#12177. MSC 32J27 (Compact Kähler manifolds: generalizations, classification), 32Q15. arXiv math.CV, math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A compact complex manifold X lies in Fujiki class 𝒞 if it is bimeromorphic to a compact Kähler manifold (equivalently, dominated by a compact Kähler manifold via a holomorphic modification).

**Problem.** Every manifold in Fujiki class 𝒞 satisfies the ∂∂̄-lemma, Hodge decomposition, and E₁-degeneration of the Frölicher spectral sequence, and Demailly–Păun characterized class 𝒞 by the existence of a Kähler current.

**How the definition helps.** Pulling back a Kähler manifold along a bimeromorphic modification injects cohomology of X into cohomology of the Kähler model, immediately transferring Hodge splitting and ∂∂̄-exactness even when X itself is non-Kähler (our own). The hard work is Hironaka's flattening/resolution and Demailly–Păun's regularization of Kähler currents.

**Wikipedia:** [Fujiki class C](https://en.wikipedia.org/wiki/Fujiki_class_C). It says: “In algebraic geometry, a complex manifold is called Fujiki class 𝒞 if it is bimeromorphic to a compact Kähler manifold. This notion was defined by Akira Fujiki.”

**Sources:**

- A. Fujiki, Closedness of the Douady spaces of compact Kähler spaces (1978)

### Conifold singularities bridge distinct Calabi–Yau threefolds

**Remember:** Allowing isolated nodes xy − zw = 0 connects distinct Calabi–Yau threefolds via resolution and smoothing.

*Makes the theorem clean to state or prove.* Rank \#12475. MSC 32J17 (Compact complex 3-folds), 32S30. arXiv math.AG, math-ph. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A conifold is a complex 3-fold whose only singularities are ordinary double points (nodes) locally modeled on the quadric cone {xy − zw = 0} ⊂ ℂ⁴.

**Problem.** Clemens and Friedman proved that contracting disjoint (−1, −1)-curves on a Calabi–Yau threefold to conifold nodes and smoothing the resulting singular threefold connects topologically distinct Calabi–Yau threefolds (conifold transitions).

**How the definition helps.** Admitting nodal cones {xy − zw = 0} opens two opposite surgery directions—small resolution by a ℙ¹ or smoothing by a 3-sphere S³—turning topology change into a standard local deformation (our own). The hard work is Friedman's homological relation criterion deciding when a collection of nodes smooths globally.

**Wikipedia:** [Conifold](https://en.wikipedia.org/wiki/Conifold). It says: “In mathematics and string theory, a conifold is a generalization of a manifold. Unlike manifolds, conifolds can contain conical singularities, i.e. points whose neighbourhoods look like cones over a certain base.”

**Sources:**

- R. Friedman, Simultaneous resolution of threefold double points (1986)

### Inoue surfaces exhibit Class VII surfaces without curves

**Remember:** Quotienting ℍ × ℂ by a unimodular affine matrix group builds compact surfaces with b₁ = 1, b₂ = 0, and zero curves.

*Rules out counterexamples.* Rank \#13248. MSC 32J15 (Compact complex surfaces). arXiv math.CV, math.AG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** An Inoue surface is a quotient of ℍ × ℂ by a solvable discrete group of affine automorphisms generated by a unimodular integer matrix with irrational real eigenvalues, yielding a compact complex surface with b₁ = 1 and b₂ = 0.

**Problem.** Inoue proved that these surfaces belong to Kodaira Class VII₀ (b₁ = 1, κ = −∞) and contain no compact complex curves at all, demonstrating how far non-Kähler surfaces depart from algebraic geometry.

**How the definition helps.** Irrational eigenvalues of the monodromy matrix prevent any invariant subtorus or invariant curve from descending to the quotient, immediately killing all holomorphic curves and nonconstant meromorphic functions (our own). The hard work is proving via Bogomolov–Li–Yau–Teleman that Inoue and Hopf surfaces exhaust all Class VII₀ surfaces with b₂ = 0.

**Wikipedia:** [Inoue surface](https://en.wikipedia.org/wiki/Inoue_surface). It says: “In complex geometry, an Inoue surface is any of several complex surfaces of Kodaira class VII. They are named after Masahisa Inoue, who gave the first non-trivial examples of Kodaira class VII surfaces in 1974. The Inoue surfaces are not Kähler manifolds.”

**Sources:**

- M. Inoue, On surfaces of Class VII<sub>0</sub> (1974)

### Malgrange preparation brings Weierstrass division to smooth functions

**Remember:** Dividing C<sup>∞</sup> germs by a finite-order function transfers Weierstrass algebra into smooth singularity theory.

*Makes the theorem clean to state or prove.* Rank \#11317. MSC 32K15 (Differentiable functions on analytic spaces, differentiable spaces), 58C25. arXiv math.CV, math.DG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A smooth germ f ∈ C<sup>∞</sup>(ℝ × ℝⁿ, 0) is regular of order k in t if f(t, 0) vanishes to exact order k at t = 0.

**Problem.** The Malgrange preparation theorem states that any smooth germ g splits as g = qf + r where r is a polynomial in t of degree &lt; k with smooth coefficients in x, yielding Mather's finite determinacy and smooth versal unfoldings.

**How the definition helps.** Replacing holomorphic power series with finite-order division modulo polynomials in t reproduces Nakayama's lemma for C<sup>∞</sup>-modules of finite type, letting algebraic singularity methods operate on smooth maps (our own). The hard work is Nirenberg's extension theorem (or Mather's division proof) constructing smooth quotients without Cauchy's integral formula.

**Wikipedia:** [Malgrange preparation theorem](https://en.wikipedia.org/wiki/Malgrange_preparation_theorem). It says: “In mathematics, the Malgrange preparation theorem is an analogue of the Weierstrass preparation theorem for smooth functions. It was conjectured by René Thom and proved by B. Malgrange (1962–1963, 1964, 1967).”

**Sources:**

- B. Malgrange, Ideals of Differentiable Functions (1966)

### Supermanifolds adjoin odd Grassmann coordinates to sheaves

**Remember:** Tensoring holomorphic sheaves with Grassmann algebras Λ(ξ₁,…,ξ<sub>q</sub>) encodes anticommuting odd coordinates rigorously.

*True by definition.* Rank \#10172. MSC 32K07 (Formal and graded complex spaces), 58A50, 14M30. arXiv math.AG, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A complex supermanifold of dimension (p\|q) is a locally ringed space (M, 𝒪<sub>M</sub>) whose structure sheaf of ℤ/2ℤ-graded supercommutative algebras is locally isomorphic to 𝒪<sub>ℂ<sup>p</sup></sub> ⊗ Λ(ξ₁, …, ξ<sub>q</sub>).

**Problem.** Berezin–Leites–Manin supergeometry extends sheaf cohomology, Berezinian integration, and moduli of super Riemann surfaces to spaces carrying both commuting and anticommuting coordinates.

**How the definition helps.** Encoding odd directions algebraically inside the nilpotent ideal of a locally ringed sheaf keeps the underlying topological space an ordinary manifold M while making pullbacks and super-Jacobians completely rigorous (our own). The hard work is computing obstructions to splitting a complex supermanifold into a vector bundle exterior algebra.

**Wikipedia:** [Supermanifold](https://en.wikipedia.org/wiki/Supermanifold). It says: “In the standard mathematical formulation, a smooth supermanifold is a locally ringed space whose structure sheaf is locally isomorphic to the tensor product of the ring of ordinary smooth functions C∞(ℝp) and a Grassmann algebra Λ(ξ1,…,ξq) of the anticommuting variables. In complex-analytic and algebraic settings, smooth functions are replaced with holomorphic functions or algebraic functions, respectively.”

**Sources:**

- Yu. I. Manin, Gauge Field Theory and Complex Geometry (1988)

### Loop groups realize infinite-dimensional analytic flag spaces

**Remember:** Factoring loop groups LG\_ℂ = L⁺G\_ℂ · LG equips the loop Grassmannian with a Kähler Banach structure.

*True by definition.* Rank \#8975. MSC 32K05 (Banach analytic manifolds and spaces), 22E67. arXiv math.DG, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a compact Lie group G with complexification G\_ℂ, the loop group LG = C<sup>∞</sup>(S¹, G) (or its Banach/analytic completion) acts pointwise, and the loop Grassmannian ΩG = LG/G ≅ LG\_ℂ/L⁺G\_ℂ parametrizes positive-loop quotients.

**Problem.** Pressley and Segal proved the Birkhoff and Iwasawa factorizations for LG\_ℂ, realizing ΩG as an infinite-dimensional complex Kähler Banach manifold with Bruhat cells and holomorphic line bundles.

**How the definition helps.** Identifying the real homogeneous space LG/G with the complex quotient LG\_ℂ/L⁺G\_ℂ of boundary values of holomorphic disc maps endows ΩG with a canonical complex structure and determinant line bundle (our own). The hard work is proving the loop Birkhoff factorization via Toeplitz operators on Hilbert space.

**Wikipedia:** [Loop group](https://en.wikipedia.org/wiki/Loop_group). It says: “When G is a compact Lie group, LG is a basic example of an infinite-dimensional Lie group, with Lie algebra L𝔤 = C∞(S1, 𝔤). The subgroup ΩG of based loops is fundamental in homotopy theory.”

**Sources:**

- A. Pressley and G. Segal, Loop Groups (1986)

### Graded manifolds turn differential complexes into geometric sheaves

**Remember:** Equipping a ℤ-graded sheaf with an odd derivation Q² = 0 turns Lie algebroids into geometric Q-manifolds.

*Makes the theorem clean to state or prove.* Rank \#8529. MSC 32K07 (Formal and graded complex spaces), 58A50. arXiv math.DG, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A graded manifold (or differential graded manifold) is a manifold equipped with a sheaf of ℤ-graded commutative algebras locally generated by degree-0 coordinates and finitely many nonzero-degree variables, often paired with a homological vector field Q satisfying Q² = 0.

**Problem.** Vaĭntrob's theorem identifies Lie algebroids, L<sub>∞</sub>-algebras, and BV-BRST deformation complexes bijectively with degree-1 homological vector fields Q² = 0 on graded manifolds.

**How the definition helps.** Translating Chevalley–Eilenberg differentials into a single odd vector field Q on a graded sheaf turns awkward higher-bracket Jacobi identities into the one-line equation \[Q, Q\] = 0 (our own). The hard work is establishing Batchelor-type splitting theorems and graded Darboux normal forms for shifted symplectic structures.

**Wikipedia:** [Graded manifold](https://en.wikipedia.org/wiki/Graded_manifold). It says: “In algebraic geometry, graded manifolds are extensions of the concept of manifolds based on ideas coming from supersymmetry and supercommutative algebra. Both graded manifolds and supermanifolds are phrased in terms of sheaves of graded commutative algebras.”

**Sources:**

- A. Yu. Vaĭntrob, Lie algebroids and homological vector fields (1997)

### Slope stability characterizes Hermitian–Einstein metrics on vector bundles

**Remember:** Testing subbundle slopes turns the nonlinear Hermitian–Einstein curvature PDE into an algebraic stability check.

*Makes the theorem clean to state or prove.* Rank \#3561. MSC 32L05 (Holomorphic bundles and generalizations), 53C07. arXiv math.DG, math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Hermitian metric on a holomorphic vector bundle E over a compact Kähler manifold is Hermitian–Einstein (or Hermitian Yang–Mills) if the contracted Chern curvature iΛΘ is a constant scalar multiple of the identity.

**Problem.** By the Kobayashi–Hitchin (Donaldson–Uhlenbeck–Yau) correspondence, an indecomposable holomorphic vector bundle admits a Hermitian–Einstein metric if and only if it is slope-stable, uniquely up to scaling.

**How the definition helps.** The algebraic slope inequality μ(F) &lt; μ(E) mirrors the Chern–Weil curvature-decreasing property of holomorphic subbundles, making necessity immediate from integrating the Gauss–Codazzi second fundamental form (our own). The deep analytic work of Donaldson, Uhlenbeck, and Yau uses heat flow or continuity PDE estimates to produce the metric when stability holds (our own).

**Wikipedia:** [Kobayashi–Hitchin correspondence](https://en.wikipedia.org/wiki/Kobayashi%E2%80%93Hitchin_correspondence). It says: “In differential geometry, algebraic geometry, and gauge theory, the Kobayashi–Hitchin correspondence (or Donaldson–Uhlenbeck–Yau theorem) relates stable vector bundles over a complex manifold to Einstein–Hermitian vector bundles.”

**Sources:**

- Donaldson, Anti self-dual Yang-Mills connections over complex algebraic surfaces and stable vector bundles (1985)
- Uhlenbeck &amp; Yau, On the existence of Hermitian-Yang-Mills connections in stable vector bundles (1986)

### Higgs fields turn flat connections into holomorphic bundle pairs

**Remember:** Pairing a holomorphic bundle with a commuting End(E)-valued 1-form φ∧φ = 0 equates flat bundles to Higgs bundles.

*Makes the theorem clean to state or prove.* Rank \#2904. MSC 32L05 (Holomorphic bundles and generalizations), 14D20, 32Q15. arXiv math.AG, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Higgs bundle on a compact Kähler manifold is a pair (E, φ) of a holomorphic vector bundle E and a holomorphic End(E)-valued (1,0)-form φ satisfying the integrability condition φ ∧ φ = 0.

**Problem.** By Simpson's nonabelian Hodge correspondence, polystable Higgs bundles with vanishing Chern classes correspond bijectively to semisimple flat connections and hence reductive representations of π₁(X).

**How the definition helps.** Scaling the derivative term of a flat connection to zero isolates the linear algebraic residue φ with φ ∧ φ = 0, letting algebro-geometric stability and holomorphic deformations operate directly on fundamental group representations (our own). The hard analytic work solves Hitchin's self-duality equations to construct a harmonic metric bridging the holomorphic Higgs structure and the flat connection (our own).

**Wikipedia:** [Higgs bundle](https://en.wikipedia.org/wiki/Higgs_bundle). It says: “In mathematics, a Higgs bundle is a pair (E,φ) consisting of a holomorphic vector bundle E and a Higgs field φ, a holomorphic 1-form taking values in the bundle of endomorphisms of E such that φ∧φ=0.”

**Sources:**

- Hitchin, The self-duality equations on a Riemann surface (1987)
- Simpson, Higgs bundles and local systems (1992)

### Twistor bundles convert self-dual Yang–Mills instantons into algebra

**Remember:** Lifting anti-self-dual connections to ℙ³ yields holomorphic bundles trivial on real lines, turning instantons algebraic.

*Makes the theorem clean to state or prove.* Rank \#9769. MSC 32L25 (Twistor theory, double fibrations (complex-analytic aspects)), 32L05, 53C07. arXiv math.DG, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Under the Penrose–Ward twistor correspondence, a connection on 4-dimensional Euclidean or complexified Minkowski space pulls back to twistor space ℙ³ along the twistor fibration, where anti-self-duality is equivalent to integrability of the pulled-back ∂̄-operator.

**Problem.** Anti-self-dual Yang–Mills instantons on S⁴ correspond bijectively to holomorphic vector bundles on ℂℙ³ that are holomorphically trivial on all real twistor lines and carry a real structure.

**How the definition helps.** Pulling back to ℙ³ turns the nonlinear first-order anti-self-duality PDE \*F = −F into the integrability condition F<sup>0,2</sup> = 0 of a holomorphic vector bundle, enabling purely algebraic ADHM linear-algebra constructions (our own). Recovering the gauge field requires trivializing the bundle on each real ℙ¹ fiber and checking compatibility with the antipodal real involution (our own).

**Wikipedia:** [Twistor correspondence](https://en.wikipedia.org/wiki/Twistor_correspondence). It says: “In mathematical physics, the twistor correspondence (also known as Penrose–Ward correspondence) is a bijection between instantons on complexified Minkowski space and holomorphic vector bundles on twistor space, which as a complex manifold is ℙ3, or complex projective 3-space.”

**Sources:**

- Ward, On self-dual gauge fields (1977)
- Atiyah, Geometry of Yang-Mills Fields (1979)

### Uniform Nakano curvature opens L² spectral gaps on complete Kähler manifolds

**Remember:** Bounding curvature uniformly below by ε puts the L² ∂̄-Laplacian spectrum above qε on complete Kähler folds.

*Rules out counterexamples. Confidence: medium.* Rank \#13275. MSC 32L20 (Vanishing theorems), 32Q15. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let E be a Hermitian holomorphic bundle over a Kähler manifold, with curvature form Θ. E has a uniform Nakano lower bound ε &gt; 0 if iΘ(v,v) ≥ ε‖v‖² for every tensor v in (tangent space) ⊗ E. The same ε must serve at every point of the manifold.

**Problem.** On a complete Kähler n-fold, a uniform Nakano lower bound ε puts the spectrum of the bundle-valued ∂̄ Laplacian on square-integrable (n,q)-forms in \[qε,∞) for q &gt; 0.

**How the definition helps.** A floor ε valid at every point gives one global lower bound qε for the energy of every (n,q)-form, which is the spectral bound. In our own argument, the Bochner–Kodaira–Nakano identity counts the curvature once per conjugate index, and completeness passes from compactly supported forms to the operator. Without a positive floor the bound fails: on flat ℂⁿ with the trivial bundle, dilated unit forms have energy tending to zero.

**Paper or page:** [A bridge connecting convex analysis and complex analysis and L²-estimate of d and ∂̄](https://arxiv.org/abs/2405.08559v2). It says: “a holomorphic vector bundle over X with a Nakano positive Hermitian metric”

**Sources:** none listed.

### Flat unitary filtrations keep numerically flat bundles closed under tensors

**Remember:** Filtering a bundle by flat unitary quotients makes tensor products inherit filtrations, staying numerically flat.

*True by definition.* Rank \#13360. MSC 32L05 (Holomorphic bundles and generalizations), 32Q15. arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A holomorphic bundle on a compact Kähler manifold is numerically flat if it has a chain of holomorphic subbundles whose successive quotients are flat unitary. Flat unitary means carrying a flat connection that preserves a Hermitian metric.

**Problem.** The tensor product of two numerically flat bundles on a compact Kähler manifold is numerically flat.

**How the definition helps.** The definition asks for a filtration with flat unitary quotients, so it suffices to filter the tensor product. Filter it by the sum of the two filtration indices (our own). Each quotient is a direct sum of tensor products of flat unitary bundles, hence flat unitary (our own). The usual definition asks that the bundle and its dual be nef, and Demailly, Peternell and Schneider prove that the two definitions agree (our own).

**Paper or page:** [Numerical flatness and principal bundles on Fujiki manifolds](https://arxiv.org/abs/2111.15243v1). It says: “the connection on Eᵢ/Eᵢ₋₁ induced by ∇ is unitary for all 1 ≤ i ≤ ℓ.”

**Sources:** none listed.

### Kempf–Ness norm minima identify symplectic quotients with GIT quotients

**Remember:** Minimizing a K-invariant norm along a complex G-orbit equates zeros of the moment map with closed polystable orbits.

*Makes the theorem clean to state or prove.* Rank \#7052. MSC 32M05 (Complex Lie groups, group actions on complex spaces), 14L24, 53D20. arXiv math.AG, math.SG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a complex reductive group G = K\_ℂ acting linearly on a Hermitian vector space V or polarized projective manifold X, a point is Kempf–Ness critical if it minimizes the K-invariant norm along its G-orbit (equivalently, lies in the zero level μ⁻¹(0) of the moment map).

**Problem.** By the Kempf–Ness theorem, a vector has a closed G-orbit if and only if its norm attains a minimum on the orbit, and the symplectic quotient μ⁻¹(0)/K is homeomorphic to the complex GIT quotient X//G.

**How the definition helps.** Convexity of log‖exp(itX)·v‖² along imaginary directions i𝔨 makes critical points automatically global minima, tying moment-map zeros directly to closedness of complex orbits (our own). The hard work handles non-closed semistable orbits and establishes the homeomorphism on the full quotient space (our own).

**Wikipedia:** [Kempf–Ness theorem](https://en.wikipedia.org/wiki/Kempf%E2%80%93Ness_theorem). It says: “If the complex vector space is given a norm that is invariant under a maximal compact subgroup of the reductive group, then the Kempf–Ness theorem states that a vector is stable if and only if the norm attains a minimum value on the orbit of the vector. The theorem has the following consequence: If X is a complex smooth projective variety and if G is a reductive complex Lie group, then X//G (the GIT quotient of X by G) is homeomorphic to the symplectic quotient of X by a maximal compact subgroup of G.”

**Sources:**

- Kempf &amp; Ness, The length of vectors in representation spaces (1979)
- Kirwan, Cohomology of Quotients in Symplectic and Algebraic Geometry (1984)

### Diophantine rotations linearize holomorphic germs on Siegel discs

**Remember:** Bounding irrational rotation multipliers away from rationals cancels small denominators, linearizing f on a Siegel disc.

*Rules out counterexamples.* Rank \#11797. MSC 32M25 (Complex vector fields, holomorphic foliations, ℂ-actions), 37F50, 32H50. arXiv math.DS, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Siegel disc of a holomorphic map f with fixed point f(0) = 0 and multiplier λ = f'(0) = e<sup>2πiα</sup> (α irrational) is a maximal Fatou component on which f is holomorphically conjugate to the linear rotation z ↦ λz.

**Problem.** By Siegel's linearization theorem (and Bruno's refinement), whenever the rotation number α satisfies a Diophantine (or Bruno) condition, f is locally holomorphically conjugate to its linear part near 0.

**How the definition helps.** Finding a conjugacy h(λz) = f(h(z)) produces formal power-series coefficients divided by λⁿ − λ, so bounding \|λⁿ − λ\| below by a Diophantine power of n prevents denominator blowup and makes the series converge (our own). Controlling nested compositions of small divisors requires Siegel's delicate majorant or KAM iteration estimates (our own).

**Wikipedia:** [Siegel disc](https://en.wikipedia.org/wiki/Siegel_disc). It says: “A Siegel disc or Siegel disk is a connected component in the Fatou set where the dynamics is analytically conjugate to an irrational rotation.”

**Sources:**

- Siegel, Iteration of analytic functions (1942)
- Milnor, Dynamics in One Complex Variable (2006)

### Siegel domains of the second kind model all homogeneous bounded domains

**Remember:** Fibered over a convex cone by a Hermitian form F(w,w), Siegel domains realize every homogeneous bounded domain.

*Makes the theorem clean to state or prove.* Rank \#9859. MSC 32M10 (Homogeneous complex manifolds), 32M15, 32A17. arXiv math.CV, math.DG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Siegel domain of the second kind in ℂⁿ × ℂᵐ is the set of pairs (z, w) such that Im(z) − F(w, w) lies in a fixed open convex cone V ⊂ ℝⁿ containing no full straight line, where F is a V-Hermitian form.

**Problem.** By the Vinberg–Gindikin–Piatetski-Shapiro theorem, every homogeneous bounded domain in ℂᴺ is biholomorphic to an affine homogeneous Siegel domain, revealing nonsymmetric homogeneous domains starting in dimension 4.

**How the definition helps.** Replacing a bounded realization with an unbounded cone-and-Hermitian-form model makes affine translations and dilations linear and explicit, turning automorphism classification into solvable j-algebras (our own). The hard work is constructing the generalized Cayley transform and proving every homogeneous bounded domain admits a simply transitive solvable group action (our own).

**Wikipedia:** [Siegel domain](https://en.wikipedia.org/wiki/Siegel_domain). It says: “In mathematics, a Siegel domain or Piatetski-Shapiro domain is a special open subset of complex affine space generalizing the Siegel upper half plane studied by Siegel (1939). They were introduced by Piatetski-Shapiro (1959, 1969) in his study of bounded homogeneous domains.”

**Sources:**

- Piatetski-Shapiro, Automorphic Functions and the Geometry of Classical Domains (1969)

### Hermitian Jordan triple systems classify bounded symmetric domains algebraically

**Remember:** Encoding a symmetric domain's curvature in a trilinear Jordan product {x,y,z} turns its classification into algebra.

*Makes the theorem clean to state or prove.* Rank \#6826. MSC 32M15 (Hermitian symmetric spaces, bounded symmetric domains, Jordan algebras (complex-analytic aspects)), 17C36, 46K70. arXiv math.CV, math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Jordan triple system is a vector space V equipped with a trilinear product (x, y, z) ↦ {x, y, z} symmetric in x, z and satisfying the Jordan triple derivation identity; in the complex Hermitian case it encodes the quadratic terms of holomorphic vector fields on a circular symmetric domain.

**Problem.** Finite-dimensional positive Hermitian Jordan triple systems (JB\*-triples) correspond bijectively to bounded symmetric domains, giving a uniform algebraic proof of Cartan's classification including the two exceptional domains.

**How the definition helps.** The Bergmann curvature tensor at the origin of a circular bounded symmetric domain satisfies the Jordan triple identities automatically, so the domain is recovered as the open unit ball of the triple's spectral norm (our own). The hard work is Kaup's Banach-manifold theorem extending the equivalence even to infinite-dimensional bounded symmetric domains (our own).

**Wikipedia:** [Triple system](https://en.wikipedia.org/wiki/Triple_system). It says: “In algebra, a triple system (or ternar) is a vector space V over a field F together with a F-trilinear map (⋅,⋅,⋅):V×V×V→V. The most important examples are Lie triple systems and Jordan triple systems. They are important in the theories of symmetric spaces, particularly Hermitian symmetric spaces and their generalizations.”

**Sources:**

- Loos, Bounded Symmetric Domains and Jordan Pairs (1977)
- Kaup, A Riemann mapping theorem for bounded symmetric domains in complex Banach spaces (1983)

### Deligne Shimura data endow symmetric quotients with canonical number-field models

**Remember:** Packaging a reductive group G with Hodge cocharacters X makes adelic quotients Sh<sub>K</sub>(G,X) descend to reflex number fields.

*Makes the theorem clean to state or prove.* Rank \#1348. MSC 32N15 (Automorphic functions in symmetric domains), 11G18, 14G35. arXiv math.NT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Shimura variety is a double-coset space Sh<sub>K</sub>(G, X) = G(ℚ)\\(X × G(𝔸<sub>f</sub>)/K) built from a reductive ℚ-group G, a G(ℝ)-conjugacy class X of Hermitian symmetric Hodge homomorphisms 𝕊 → G\_ℝ, and a compact open subgroup K ⊂ G(𝔸<sub>f</sub>).

**Problem.** Every Shimura variety admits a unique canonical algebraic model over its reflex number field E(G, X), characterized by the reciprocity law on special (CM) points, unifying modular curves, Hilbert, and Siegel varieties.

**How the definition helps.** Adelic double cosets package all connected components and Hecke correspondences into one algebraic family, while Deligne's Hodge axiom pins down the reflex field and Galois action on CM points uniquely (our own). The hard work is constructing canonical models for non-PEL exceptional types via Borovoi–Milne–Deligne descent (our own).

**Wikipedia:** [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “In number theory, a Shimura variety is a higher-dimensional analogue of a modular curve that arises as a quotient variety of a Hermitian symmetric space by a congruence subgroup of a reductive algebraic group defined over Q. Shimura showed that while initially defined analytically, they are arithmetic objects, in the sense that they admit models defined over a number field, the reflex field of the Shimura variety.”

**Sources:**

- Deligne, Travaux de Shimura (1971)
- Milne, Introduction to Shimura Varieties (2005)

### Baily–Borel compactifications turn arithmetic symmetric quotients projective

**Remember:** Adjoining rational boundary components and embedding by high-weight automorphic forms makes Γ\\D projective.

*Makes the theorem clean to state or prove.* Rank \#4320. MSC 32N15 (Automorphic functions in symmetric domains), 14G35, 11F55. arXiv math.AG, math.NT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Baily–Borel (Satake–Baily–Borel) compactification of an arithmetic quotient Γ\\D of a bounded symmetric domain D adjoins lower-dimensional quotients of rational boundary components and equips the union with the analytic structure generated by automorphic forms.

**Problem.** By the Baily–Borel theorem, the graded ring of automorphic forms on Γ\\D is finitely generated and embeds the compactification (Γ\\D)\* as a normal projective algebraic variety, making every arithmetic quotient quasi-projective.

**How the definition helps.** Defining the boundary topology from Siegel sets and rational boundary components extends the automorphic line bundle continuously to the boundary, where Poincaré–Eisenstein series separate every pair of boundary points (our own). The hard work is constructing converging Eisenstein series supported on individual rational boundary components and checking normality via Hartogs extension (our own).

**Wikipedia:** [Baily–Borel compactification](https://en.wikipedia.org/wiki/Baily%E2%80%93Borel_compactification). It says: “In mathematics, the Baily–Borel compactification is a compactification of a quotient of a Hermitian symmetric space by an arithmetic group, introduced by Walter L. Baily and Armand Borel (1964, 1966).”

**Sources:**

- Baily &amp; Borel, Compactification of arithmetic quotients of bounded symmetric domains (1966)

### Jacobi forms unite modular and elliptic transformations on ℍ × ℂ

**Remember:** Combining modular weights in τ with Heisenberg theta shifts in z organizes Siegel forms by Fourier–Jacobi expansion.

*Makes the theorem clean to state or prove.* Rank \#8477. MSC 32N10 (Automorphic forms in several complex variables), 11F50. arXiv math.NT, math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Jacobi form of weight k and index m is a holomorphic function φ(τ, z) on ℍ × ℂ transforming like a weight-k modular form under SL₂(ℤ) and like a level-2m theta function under the Heisenberg lattice ℤ², with bounded Fourier–Jacobi terms.

**Problem.** Every degree-2 Siegel modular form expands uniquely as ∑ φ<sub>m</sub>(τ, z) e<sup>2πimτ'</sup> whose coefficients φ<sub>m</sub> are Jacobi forms of index m, and the Saito–Kurokawa lift embeds index-1 Jacobi forms into Siegel modular forms.

**How the definition helps.** Isolating the parabolic Jacobi subgroup inside Sp₄(ℤ) captures both modular symmetry and quasi-periodicity in one representation, splitting a two-variable Siegel form cleanly into finite-dimensional index-m slices (our own). The hard work is Eichler–Zagier's isomorphism between index-1 Jacobi forms and Kohnen plus-space half-integral modular forms (our own).

**Wikipedia:** [Jacobi form](https://en.wikipedia.org/wiki/Jacobi_form). It says: “In mathematics, a Jacobi form is an automorphic form on the Jacobi group, which is the semidirect product of the symplectic group Sp(n;R) and the Heisenberg group HR(n,h). The theory was first systematically studied by Eichler &amp; Zagier (1985).”

**Sources:**

- Eichler &amp; Zagier, The Theory of Jacobi Forms (1985)

### Surjective Frobenius modulo p tilts perfectoid spaces to characteristic p

**Remember:** Demanding surjective Frobenius on K°/p builds an inverse-limit tilt K<sup>♭</sup> equating mixed and positive characteristic sites.

*Makes the theorem clean to state or prove.* Rank \#3374. MSC 32P05 (Non-Archimedean analysis), 14G45, 14G22. arXiv math.AG, math.NT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A perfectoid field K is a complete non-Archimedean field of rank-1 nondiscrete valuation with residual characteristic p such that the Frobenius map x ↦ x<sup>p</sup> is surjective on K°/p; perfectoid spaces glue adic spectra of perfectoid algebras over K.

**Problem.** By Scholze's tilting equivalence, taking inverse limits under x ↦ x<sup>p</sup> assigns every perfectoid space X over K a characteristic-p perfectoid space X<sup>♭</sup> with canonically isomorphic underlying topological spaces and étale sites.

**How the definition helps.** Requiring surjective Frobenius mod p makes the multiplicative inverse limit lim<sub>x ↦ x<sup>p</sup></sub> K° an honest characteristic-p ring whose valuation matches K's, transferring topological and étale invariants directly across characteristics (our own). The hard work is proving the almost purity theorem so finite étale covers remain perfectoid and tilt faithfully (our own).

**Wikipedia:** [Perfectoid space](https://en.wikipedia.org/wiki/Perfectoid_space). It says: “A perfectoid field is a complete topological field K whose topology is induced by a nondiscrete valuation of rank 1, such that the Frobenius endomorphism Φ is surjective on K°/p where K° denotes the ring of power-bounded elements. Perfectoid spaces may be used to (and were invented in order to) compare mixed characteristic situations with purely finite characteristic ones.”

**Sources:**

- Scholze, Perfectoid spaces (2012)

### Admissible Grothendieck topologies restore analytic continuation in rigid geometry

**Remember:** Allowing only finite admissible affinoid coverings tames total disconnectedness so Tate's acyclicity and continuation hold.

*Makes the theorem clean to state or prove.* Rank \#2838. MSC 32P05 (Non-Archimedean analysis), 14G22, 37P10. arXiv math.AG, math.NT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A rigid analytic space over a non-Archimedean field is built by gluing affinoid spaces Sp(A) equipped with Tate's Grothendieck topology, whose admissible coverings are restricted to finite unions of rational subdomains (and refinements).

**Problem.** By Tate's acyclicity theorem, the structure presheaf on an affinoid space is a sheaf for the admissible Grothendieck topology with vanishing higher Čech cohomology, restoring connectedness and global analytic continuation.

**How the definition helps.** Banning arbitrary infinite open partitions into tiny clopen balls eliminates pathological locally constant functions, so an affinoid disc becomes connected and analytic functions obey the identity principle (our own). The hard work is Tate's proof of exactness of the Čech complex on rational coverings via Laurent-domain induction (our own).

**Wikipedia:** [Rigid analytic space](https://en.wikipedia.org/wiki/Rigid_analytic_space). It says: “In mathematics, a rigid analytic space is an analogue of a complex analytic space over a nonarchimedean field. In contrast to the classical theory of p-adic analytic manifolds, rigid analytic spaces admit meaningful notions of analytic continuation and connectedness.”

**Sources:**

- Tate, Rigid analytic spaces (1971)
- Bosch, Lectures on Formal and Rigid Geometry (2014)

### Tate curves uniformize multiplicative-reduction p-adic elliptic curves by q<sup>ℤ</sup>

**Remember:** Quotienting the rigid punctured plane K\* by q<sup>ℤ</sup> (\|q\| &lt; 1) parametrizes every split multiplicative elliptic curve.

*Makes the theorem clean to state or prove.* Rank \#5776. MSC 32P05 (Non-Archimedean analysis), 11G07, 14G22. arXiv math.NT, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For q ∈ K\* with \|q\| &lt; 1 over a complete non-Archimedean field K, the Tate curve E<sub>q</sub> is the rigid analytic quotient K\*/q<sup>ℤ</sup>, realized algebraically by explicit convergent q-series Weierstrass coordinates.

**Problem.** Every elliptic curve over a p-adic field K with \|j(E)\| &gt; 1 (split multiplicative reduction) is rigidly analytically isomorphic to a unique Tate curve K\*/q<sup>ℤ</sup>, making its torsion and Galois action transparent.

**How the definition helps.** Writing the quotient in the multiplicative variable u ∈ K\* avoids the failed p-adic exponential map and turns the period lattice into q<sup>ℤ</sup>, whose convergent Laurent theta series give the exact Weierstrass map (our own). Showing the j-invariant series j(q) = q⁻¹ + 744 + ⋯ inverts over { \|j\| &gt; 1 } uses ultrametric power-series inversion (our own).

**Wikipedia:** [Tate curve](https://en.wikipedia.org/wiki/Tate_curve). It says: “In mathematics, the Tate curve is a curve defined over the ring of formal power series ℤ\[\[q\]\] with integer coefficients. Over the open subscheme where q is invertible, the Tate curve is an elliptic curve. The Tate curve can also be defined for q as an element of a complete field of norm less than 1, in which case the formal power series converge.”

**Sources:**

- Roquette, Analytic Theory of Elliptic Functions over Local Fields (1970)
- Silverman, Advanced Topics in the Arithmetic of Elliptic Curves (1994)

### Vanishing first Chern class guarantees Ricci-flat metrics

**Remember:** Defining a Calabi–Yau manifold by c₁(X) = 0 guarantees one unique Ricci-flat Kähler metric in every Kähler class.

*Makes the theorem clean to state or prove.* Rank \#4001. MSC 32Q25 (Calabi-Yau theory (complex-analytic aspects)), 32Q20, 53C55. arXiv math.DG, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Calabi–Yau manifold is a compact Kähler manifold with vanishing first Chern class c₁(X) = 0 in real cohomology (often also requiring trivial canonical bundle).

**Problem.** Calabi–Yau theorem: on a compact Kähler manifold with c₁(X) = 0, every Kähler cohomology class contains a unique Ricci-flat Kähler metric.

**How the definition helps.** By Chern–Weil theory, the Ricci form always represents 2π c₁(X), so c₁(X) = 0 is the exact topological condition making zero Ricci curvature cohomologically possible (our own). Yau's solution of the complex Monge–Ampère equation then turns this single cohomological vanishing into existence and uniqueness of Ricci-flat metrics (our own).

**Wikipedia:** [Calabi conjecture](https://en.wikipedia.org/wiki/Calabi_conjecture). It says: “According to Chern–Weil theory, the Ricci form of any such metric is a closed differential 2-form which represents the first Chern class. ... In the special case that the first Chern class vanishes, this implies that each Kähler class contains exactly one Ricci-flat metric”

**Sources:**

- Eugenio Calabi, On Kähler manifolds with vanishing canonical class (1957)
- Shing-Tung Yau, On the Ricci curvature of a compact Kähler manifold and the complex Monge–Ampère equation I (1978)

### Negative first Chern class guarantees unique Kähler–Einstein metrics

**Remember:** Having c₁(X) &lt; 0 gives the Monge–Ampère PDE a coercive +u term, guaranteeing a unique Kähler–Einstein metric.

*Rules out counterexamples.* Rank \#2773. MSC 32Q20 (Kähler-Einstein manifolds), 32W20. arXiv math.DG, math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Kähler–Einstein metric with negative scalar curvature satisfies Ric(ω) = −ω, existing in the canonical class c₁(K<sub>X</sub>) when the first Chern class c₁(X) = −c₁(K<sub>X</sub>) is negative (K<sub>X</sub> ample).

**Problem.** By the Aubin–Yau theorem, every compact complex manifold with ample canonical bundle (c₁(X) &lt; 0) admits a unique Kähler–Einstein metric with Ric(ω) = −ω, implying the Miyaoka–Yau Chern number inequality.

**How the definition helps.** Writing ω = ω₀ + i∂∂̄u reduces Ric(ω) = −ω to (ω₀ + i∂∂̄u)ⁿ = e<sup>u + F</sup> ω₀ⁿ, where the positive sign in e<sup>+u</sup> gives an immediate C⁰ maximum-principle bound and uniqueness (our own). The hard analytic work establishes C² and C<sup>2,α</sup> a priori estimates for the continuity method (our own).

**Wikipedia:** [Kähler–Einstein metric](https://en.wikipedia.org/wiki/K%C3%A4hler%E2%80%93Einstein_metric). It says: “This problem can be split up into three cases dependent on the sign of the first Chern class of the Kähler manifold: When the first Chern class is negative, there is always a Kähler–Einstein metric, as Thierry Aubin and Shing-Tung Yau proved independently.”

**Sources:**

- Aubin, Équations du type Monge–Ampère sur les variétés kählériennes compactes (1976)
- Yau, On the Ricci curvature of a compact Kähler manifold and the complex Monge–Ampère equation I (1978)

### Ricci-flat holonomy splits c₁ = 0 Kähler manifolds into three atomic blocks

**Remember:** Applying Berger's holonomy list to Yau's Ricci-flat metric splits c₁ = 0 Kähler folds into tori, Calabi–Yau, and hyperkähler.

*Makes the theorem clean to state or prove.* Rank \#1987. MSC 32Q25 (Calabi-Yau theory (complex-analytic aspects)), 53C29. arXiv math.DG, math.AG. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A strict Calabi–Yau manifold is a compact Kähler n-fold with SU(n) holonomy (hence trivial canonical bundle and Ricci-flat metric), forming one of the three irreducible Ricci-flat Kähler holonomy types alongside flat tori and Sp(m) hyperkähler manifolds.

**Problem.** By the Beauville–Bogomolov decomposition theorem, every compact Kähler manifold with c₁(X) = 0 has a finite étale cover that splits isometrically as a product of a complex torus, strict Calabi–Yau manifolds, and irreducible hyperkähler manifolds.

**How the definition helps.** Yau's Ricci-flat Kähler metric puts the manifold directly into de Rham's holonomy splitting and Berger's classification of Ricci-flat holonomy groups (trivial, SU(n), Sp(m)), reading off the three building blocks cleanly (our own). The hard work is Cheeger–Gromoll splitting to separate the flat Euclidean torus factor on the universal cover (our own).

**Wikipedia:** [Calabi–Yau manifold](https://en.wikipedia.org/wiki/Calabi%E2%80%93Yau_manifold). It says: “Calabi–Yau manifolds are complex manifolds that are generalizations of K3 surfaces in any number of complex dimensions (i.e. any even number of real dimensions). They were originally defined as compact Kähler manifolds with a vanishing first Chern class and a Ricci-flat metric.”

**Sources:**

- Beauville, Variétés Kähleriennes dont la première classe de Chern est nulle (1983)

### Negative curvature locks homotopy equivalences to rigid geometric maps

**Remember:** Strong negative curvature makes energy-minimizing harmonic maps unique and rigid, fixing geometry from π₁ alone.

*Rules out counterexamples.* Rank \#7542. MSC 32Q05 (Negative curvature complex manifolds), 53C24, 32Q15. arXiv math.DG, math.GT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A compact locally symmetric or strongly negatively curved Kähler manifold of real dimension ≥ 3 has curvature operator sufficiently negative that its universal cover has rigid boundary and harmonic-map Bochner positivity.

**Problem.** By Mostow rigidity (and Siu's Kähler strong rigidity), a homotopy equivalence between closed finite-volume hyperbolic manifolds of real dimension ≥ 3 (or strongly negatively curved Kähler manifolds of complex dimension ≥ 2) is homotopic to an isometry (or biholomorphism/anti-biholomorphism).

**How the definition helps.** Negative curvature makes the Dirichlet energy functional convex on maps in a homotopy class, so a unique harmonic representative exists and Siu's ∂∂̄-Bochner formula forces ∂̄f = 0 or ∂f = 0 (our own). The hard work is proving existence of harmonic maps (Eells–Sampson) or quasi-conformal ergodicity on the sphere at infinity (Mostow) (our own).

**Wikipedia:** [Mostow rigidity theorem](https://en.wikipedia.org/wiki/Mostow_rigidity_theorem). It says: “In mathematics, Mostow's rigidity theorem, or strong rigidity theorem, or Mostow–Prasad rigidity theorem, essentially states that the geometry of a complete, finite-volume hyperbolic manifold of dimension greater than two is determined by the fundamental group and hence unique.”

**Sources:**

- Mostow, Strong Rigidity of Locally Symmetric Spaces (1973)
- Siu, The complex-analyticity of harmonic maps and the strong rigidity of compact Kähler manifolds (1980)

### Positive holomorphic bisectional curvature forces a Kähler manifold to be ℂℙⁿ

**Remember:** Positive bisectional curvature makes energy-minimizing 2-spheres holomorphic, forcing a closed Kähler fold to be ℂℙⁿ.

*Rules out counterexamples.* Rank \#9306. MSC 32Q10 (Positive curvature complex manifolds), 32Q15, 53C55. arXiv math.DG, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Kähler manifold has positive holomorphic bisectional curvature if R(X, X̄, Y, Ȳ) &gt; 0 for every pair of nonzero holomorphic tangent vectors X, Y at every point.

**Problem.** By the Frankel conjecture (proved independently by Mori and by Siu–Yau), every compact Kähler manifold with positive holomorphic bisectional curvature is biholomorphic to complex projective space ℂℙⁿ.

**How the definition helps.** Positive bisectional curvature forces the second variation of Dirichlet energy on 2-spheres to make energy-minimizing maps ±holomorphic (Siu–Yau) and forces ample tangent bundle with minimal rational curves (Mori), pinning down c₁(X) = (n+1)H (our own). The hard work is Siu–Yau's bubbling control for harmonic spheres or Mori's characteristic-p bend-and-break (our own).

**Wikipedia:** [Frankel conjecture](https://en.wikipedia.org/wiki/Frankel_conjecture). It says: “In its differential-geometric formulation, as proved by both Mori and by Siu and Yau, the result states that if a closed Kähler manifold has positive bisectional curvature, then it must be biholomorphic to complex projective space.”

**Sources:**

- Mori, Projective manifolds with ample tangent bundles (1979)
- Siu &amp; Yau, Compact Kähler manifolds of positive bisectional curvature (1980)

### Kähler–Einstein metrics reduce Einstein PDEs to a scalar

**Remember:** Demanding Ric(ω) = λω inside a Kähler class turns the tensor Einstein system into one scalar Monge–Ampère PDE.

*Makes the theorem clean to state or prove.* Rank \#5630. MSC 32Q20 (Kähler-Einstein manifolds), 32W20. arXiv math.DG, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Kähler–Einstein metric on a complex manifold is a Kähler metric ω whose Ricci form is a constant multiple of the Kähler form: Ric(ω) = λω.

**Problem.** On a compact Kähler manifold with negative first Chern class (c₁ &lt; 0), there is always a unique Kähler–Einstein metric with λ = −1 (Aubin–Yau); when c₁ = 0, every Kähler class contains a unique Ricci-flat metric (Yau).

**How the definition helps.** Because any two Kähler forms in the same cohomology class differ by i∂∂̄φ for a single scalar potential φ, the Kähler–Einstein tensor equation collapses to one nonlinear scalar complex Monge–Ampère equation for φ (our own). The sign of c₁ determines the monotonicity of the zero-order term, giving a priori estimates when λ ≤ 0 (our own).

**Wikipedia:** [Kähler–Einstein metric](https://en.wikipedia.org/wiki/K%C3%A4hler%E2%80%93Einstein_metric). It says: “a Kähler–Einstein metric on a complex manifold is a Riemannian metric that is both a Kähler metric and an Einstein metric. ... When the first Chern class is negative, there is always a Kähler–Einstein metric, as Thierry Aubin and Shing-Tung Yau proved independently.”

**Sources:**

- Thierry Aubin, Équations du type Monge–Ampère sur les variétés kählériennes compactes (1978)
- Shing-Tung Yau, On the Ricci curvature of a compact Kähler manifold and the complex Monge–Ampère equation I (1978)

### Vanishing Massey products certify formality of compact Kähler manifolds

**Remember:** Using the ∂∂̄-lemma to link de Rham forms to H\*(X) forces all higher Massey products on compact Kähler folds to vanish.

*Rules out counterexamples.* Rank \#10012. MSC 32Q15 (Kähler manifolds), 55P62. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Massey triple product ⟨a, b, c⟩ is a secondary cohomology operation defined when cup products ab = bc = 0, measuring obstruction to formality (quasi-isomorphism between the de Rham algebra and its cohomology with zero differential).

**Problem.** By the Deligne–Griffiths–Morgan–Sullivan theorem, every compact Kähler manifold is rationally formal, so all Massey products of order ≥ 3 vanish and its rational homotopy type is completely fixed by its cohomology ring.

**How the definition helps.** The ∂∂̄-lemma provides a sub-dg-algebra (ker d<sup>c</sup>, d) mapping quasi-isomorphically both into full de Rham forms and onto cohomology H\*(X), annihilating all higher Massey products at a stroke (our own). Nonvanishing Massey products on nilmanifolds like the Kodaira–Thurston or Iwasawa manifold give instant topological obstructions to Kähler metrics (our own).

**Wikipedia:** [Massey product](https://en.wikipedia.org/wiki/Massey_product). It says: “In algebraic topology and homotopical algebra, a Massey product is a higher order cohomology operation on the cohomology of differential graded (dg-)algebras introduced by William S. Massey in 1958, which is closely related to the associativity of the cup product. Massey products obstruct formality and weak equivalences between dg-algebras.”

**Sources:**

- Deligne, Griffiths, Morgan &amp; Sullivan, Real homotopy theory of Kähler manifolds (1975)

### Constant scalar curvature metrics generalize Kähler–Einstein to all polarizations

**Remember:** Demanding constant scalar curvature picks canonical Kähler metrics in any polarization, matching K-polystability.

*Makes the theorem clean to state or prove.* Rank \#11724. MSC 32Q20 (Kähler-Einstein manifolds), 32Q26, 53C55. arXiv math.DG, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A constant scalar curvature Kähler (cscK) metric is a Kähler metric in a fixed cohomology class \[ω\] whose scalar curvature is constant, minimizing the Calabi L²-curvature functional ∫ S² ωⁿ.

**Problem.** Constant scalar curvature Kähler metrics generalize Kähler–Einstein metrics to arbitrary polarized manifolds and are conjectured (Yau–Tian–Donaldson) to exist in \[L\] precisely when (X, L) is uniformly K-polystable.

**How the definition helps.** Weakening Ric(ω) = λω to its trace S(ω) = const removes the requirement that \[ω\] be proportional to c₁(X), making the condition a moment-map zero on the space of compatible complex structures (our own). The hard work is solving the fourth-order nonlinear PDE and proving Donaldson–Chen–Cheng coercivity estimates of the Mabuchi K-energy (our own).

**Wikipedia:** [Constant scalar curvature Kähler metric](https://en.wikipedia.org/wiki/Constant_scalar_curvature_K%C3%A4hler_metric). It says: “In differential geometry, a constant scalar curvature Kähler metric (cscK metric) is a Kähler metric on a complex manifold whose scalar curvature is constant. A special case is a Kähler–Einstein metric, and a more general case is an extremal Kähler metric.”

**Sources:**

- Calabi, Extremal Kähler metrics (1982)
- Chen &amp; Cheng, On the constant scalar curvature Kähler metrics (2021)

### Convex approximation gives every form of the Oka principle

**Remember:** Approximating maps on convex compacts in ℂⁿ by entire maps lets every continuous Stein map deform holomorphically.

*Makes the theorem clean to state or prove.* Rank \#12569. MSC 32Q56 (Oka principle and Oka manifolds), 32Q28. arXiv math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A complex manifold Y has the convex approximation property (CAP) if the following holds for every compact convex set K in every ℂⁿ. Every holomorphic map from a neighbourhood of K to Y is a uniform limit on K of holomorphic maps ℂⁿ → Y.

**Problem.** For a Stein space X and a manifold Y with CAP, every continuous map X → Y is homotopic to a holomorphic map. The versions of this statement with approximation, interpolation and parameters also hold, and they are all equivalent.

**How the definition helps.** Forstnerič's theorem, quoted above, derives all the global Oka properties from this one local test on convex sets. So, in our own words, a new Oka manifold needs only the convex test. The unit disc lacks CAP, because by Liouville's theorem every holomorphic map from ℂⁿ into it is constant (our own example).

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “A complex manifold Y which enjoys CAP has all Oka properties in Def. for maps X → Y from any Stein space X. Furthermore, all these Oka properties are pairwise equivalent.”

**Sources:**

- [Franc Forstnerič, From Stein manifolds to Oka manifolds: the h-principle in complex analysis, arXiv:2509.21197 (2025)](https://arxiv.org/abs/2509.21197v1)
- [Forstnerič, Runge approximation on convex sets implies the Oka property, Annals of Mathematics 163 (2006), 689–707](https://doi.org/10.4007/annals.2006.163.689)

### Bounded Kähler primitives confine L² harmonic forms to middle degree

**Remember:** Requiring ω = dβ with bounded β lets Lefschetz vanish off middle degree, confining L² harmonic forms to degree n.

*True by definition.* Rank \#11644. MSC 32Q15 (Kähler manifolds). arXiv math.DG, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Kähler form ω has a bounded primitive if ω = dβ for a one-form β of bounded pointwise length.

**Problem.** Suppose a complete Kähler manifold of complex dimension n has a Kähler form with a bounded primitive. Every square-integrable harmonic form vanishes outside degree n.

**How the definition helps.** For a closed square-integrable form α, β∧α is square-integrable, so ω∧α = d(β∧α) is exact with a square-integrable primitive (our own). For harmonic α, the form ω∧α is also harmonic by the Kähler identities (our own). On a complete manifold a square-integrable harmonic form that is exact in this sense is zero, so ω∧α = 0. Wedging with ω is injective below degree n, and Hodge star duality handles degrees above n.

**nLab:** [hard Lefschetz theorem](https://ncatlab.org/nlab/show/hard+Lefschetz+theorem). It says: “the operation of forming the wedge product with the symplectic form”

**Sources:**

- [M. Gromov, Kähler hyperbolicity and L²-Hodge theory (1991)](https://doi.org/10.4310/jdg/1214446039)

### Normalized Brody curves make Kobayashi hyperbolicity open in families

**Remember:** Rescaling diverging disc derivatives extracts a unit-speed entire curve, making compact hyperbolicity open in families.

*Makes the theorem clean to state or prove.* Rank \#13499. MSC 32Q45 (Hyperbolic and Kobayashi hyperbolic manifolds). arXiv math.CV, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A normalized Brody curve is a holomorphic map from ℂ whose derivative has norm at most one everywhere and exactly one at zero, in a fixed smooth Hermitian metric.

**Problem.** In a holomorphic family given by a proper submersion, the parameters with Kobayashi hyperbolic fibers form an open set. Here preimages of compact sets are compact, the differential is surjective, and hyperbolicity means the intrinsic disc distance separates points.

**How the definition helps.** Brody's theorem says a compact fiber fails to be hyperbolic exactly when it carries a normalized Brody curve. If nonhyperbolic fibers approached a hyperbolic fiber, properness would keep their normalized Brody curves in one compact set (our own). The uniform derivative bound then gives a subsequence that converges on compact sets (our own). The limit lies in the hyperbolic fiber and has derivative norm one at zero, a contradiction.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “hyperbolicity is an open condition (in the Euclidean topology) for families of compact complex spaces.”

**Sources:**

- [Jean-Pierre Demailly, Algebraic criteria for Kobayashi hyperbolic projective varieties and jet differentials, Proposition 1.6 (1997)](https://www-fourier.univ-grenoble-alpes.fr/~demailly/source_files/hyperbolic.pdf)
- [Robert Brody, Compact manifolds in hyperbolicity (1978)](https://doi.org/10.1090/S0002-9947-1978-0470252-3)

### Parametric Oka approximation equates holomorphic and continuous homotopy

**Remember:** Deforming polyhedral families of continuous maps into holomorphic ones makes Hol(X,Y) → C(X,Y) a weak equivalence.

*True by definition.* Rank \#12907. MSC 32Q56 (Oka principle and Oka manifolds). arXiv math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let X be a Stein manifold and Y a complex manifold. The parametric Oka property concerns a continuous family of maps X → Y over a finite polyhedron P that is holomorphic over a subpolyhedron Q. It says that the family deforms, with the maps over Q fixed, into a family of holomorphic maps.

**Problem.** Let X be Stein and Y Oka, and give the maps X → Y the topology of uniform convergence on compact sets. Then inclusion of holomorphic into continuous maps is a bijection on path components and an isomorphism on all homotopy groups at each holomorphic base map.

**How the definition helps.** Sphere families represent homotopy classes and disc families compare them, so deforming these to holomorphic families gives surjectivity and injectivity (our own). Points and intervals give the bijection on path components. The Oka equivalence theorem supplies the parametric property for every Oka target.

**Paper or page:** [From Stein manifolds to Oka manifolds: the h-principle in complex analysis](https://arxiv.org/abs/2509.21197v1). It says: “the inclusion of the space of holomorphic maps X → Y in the space of continuous maps”

**Sources:** none listed.

### Hironaka's resolution desingularizes every characteristic-zero complex space

**Remember:** Iterating smooth-center blowups resolves any characteristic-zero complex space into a smooth manifold.

*Makes the theorem clean to state or prove.* Rank \#631. MSC 32S45 (Modifications; resolution of singularities (complex-analytic aspects)), 14E15. arXiv math.AG, math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A resolution of singularities of a reduced complex analytic space X is a proper bimeromorphic holomorphic map π: Y → X from a smooth complex manifold Y that is an isomorphism over the regular locus of X.

**Problem.** By Hironaka's theorem, every reduced complex analytic space (and every algebraic variety in characteristic zero) admits a resolution of singularities obtained as a sequence of blowups along smooth centers.

**How the definition helps.** Allowing a proper modification that leaves the smooth locus untouched reduces global questions about singular spaces—integrals, Hodge structures, vanishing theorems—to smooth manifolds with normal crossings divisors (our own). The monumental hard work is Hironaka's inductive Hilbert–Samuel / maximal-contact invariant proving the sequence of blowups terminates (our own).

**Wikipedia:** [Resolution of singularities](https://en.wikipedia.org/wiki/Resolution_of_singularities). It says: “In algebraic geometry, the problem of resolution of singularities asks whether every algebraic variety V has a resolution, which is a non-singular variety W with a proper birational map W→V. For varieties over fields of characteristic 0, this was proved by Heisuke Hironaka in 1964.”

**Sources:**

- Hironaka, Resolution of singularities of an algebraic variety over a field of characteristic zero (1964)
- Kollár, Lectures on Resolution of Singularities (2007)

### Intersection homology restores Poincaré duality on singular stratified spaces

**Remember:** Capping how deeply chains may intersect singular strata via middle perversity restores Poincaré duality and hard Lefschetz.

*Rules out counterexamples.* Rank \#3541. MSC 32S60 (Stratifications; constructible sheaves; intersection cohomology (complex-analytic aspects)), 55N33, 57N80. arXiv math.AT, math.AG. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Given a stratified pseudomanifold X and a perversity function p(c) bounding allowed intersection dimensions with codimension-c strata, intersection homology IH<sub>k</sub><sup>p</sup>(X) is the homology of chains whose intersections with every stratum and boundary obey the perversity cap.

**Problem.** With middle perversity on any singular compact complex algebraic variety, intersection cohomology satisfies Poincaré duality, the hard Lefschetz theorem, and carries a pure Hodge structure.

**How the definition helps.** Forbidding chains from lingering excessively in singular strata balances the dual codimension losses at singular points so complementary-perversity chains intersect cleanly in the smooth locus, restoring duality (our own). Proving topological invariance (independence of stratification) and the BBD decomposition theorem required recastings into perverse sheaves (our own).

**Wikipedia:** [Intersection homology](https://en.wikipedia.org/wiki/Intersection_homology). It says: “In topology, a branch of mathematics, intersection homology is an analogue of singular homology especially well-suited for the study of singular spaces, discovered by Mark Goresky and Robert MacPherson in the fall of 1974 and developed by them over the next few years. Intersection cohomology was used to prove the Kazhdan–Lusztig conjectures and the Riemann–Hilbert correspondence.”

**Sources:**

- Goresky &amp; MacPherson, Intersection homology theory (1980)

### Weight and Hodge filtrations give singular varieties mixed Hodge structures

**Remember:** Pairing a weight filtration W with a Hodge filtration F whose graded pieces are pure makes singular cohomology rigid.

*Makes the theorem clean to state or prove.* Rank \#2476. MSC 32S35 (Mixed Hodge theory of singular varieties (complex-analytic aspects)), 14C30. arXiv math.AG, math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A mixed Hodge structure on a finite-dimensional rational vector space H consists of an increasing weight filtration W<sub>•</sub> on H and a decreasing Hodge filtration F<sup>•</sup> on H\_ℂ such that F<sup>•</sup> induces a pure Hodge structure of weight k on every graded piece Gr<sup>W</sup><sub>k</sub> H.

**Problem.** By Deligne's theorem, the cohomology H<sup>m</sup>(X, ℚ) of every complex algebraic variety (singular or noncompact) carries a canonical functorial mixed Hodge structure, and every morphism of mixed Hodge structures is automatically strictly compatible with both filtrations.

**How the definition helps.** Splitting singular and open cohomology into graded layers of pure weights restores the abelian category and strictness properties of classical Hodge theory even when Poincaré duality fails (our own). Constructing the filtrations canonically uses Hironaka's resolution, logarithmic forms for open complements, and simplicial hyperresolutions for singular varieties (our own).

**Wikipedia:** [Mixed Hodge structure](https://en.wikipedia.org/wiki/Mixed_Hodge_structure). It says: “In algebraic geometry, a mixed Hodge structure is an algebraic structure containing information about the cohomology of general algebraic varieties. It is a generalization of a Hodge structure, which is used to study smooth projective varieties.”

**Sources:**

- Deligne, Théorie de Hodge II–III (1971–1974)
- Peters &amp; Steenbrink, Mixed Hodge Structures (2008)

### Middle perversity makes Verdier duality preserve sheaves

**Remember:** Symmetric degree bounds at −d on d-strata make middle perverse sheaves closed under Verdier duality.

*True by definition. Confidence: medium.* Rank \#6676. MSC 32S60 (Stratifications; constructible sheaves; intersection cohomology (complex-analytic aspects)). arXiv math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a bounded sheaf complex on a Whitney-stratified complex space whose cohomology sheaves are locally constant and finite-dimensional on each stratum. It is middle perverse if, on each stratum of complex dimension d, ordinary restriction has no cohomology above degree −d and restriction with supports has none below −d.

**Problem.** Verdier duality, the duality exchanging ordinary restriction and restriction with support, preserves middle perverse sheaves on a complex analytic space.

**How the definition helps.** Duality exchanges the two restrictions, and on a stratum of complex dimension d it sends degree k to −2d − k (our own). This swaps the two sides of −d, so the two vanishing conditions trade places (our own). The exchange identities for Verdier duality do the work.

**Paper or page:** [A note on the support and cosupport conditions for a perverse sheaf](https://arxiv.org/abs/2207.02566v1). It says: “(new support) for all m ≥ 0, for all k &gt; −m, Hᵏ(uₘ\* A•) = 0.”

**Sources:** none listed.

### Canonical and terminal discrepancies select mild singularities for minimal models

**Remember:** Requiring discrepancies a<sub>i</sub> ≥ 0 (or &gt; 0) in K<sub>Y</sub> = π\*K<sub>X</sub> + ∑ a<sub>i</sub> E<sub>i</sub> isolates the mild singularities of minimal models.

*Rules out counterexamples.* Rank \#6939. MSC 32S20 (Global theory of complex singularities; cohomological properties), 14E30, 14B05. arXiv math.AG. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A normal complex variety X with ℚ-Cartier canonical divisor has canonical (resp. terminal) singularities if on a resolution π: Y → X, every exceptional divisor E<sub>i</sub> appears in K<sub>Y</sub> − π\*K<sub>X</sub> = ∑ a<sub>i</sub> E<sub>i</sub> with discrepancy a<sub>i</sub> ≥ 0 (resp. a<sub>i</sub> &gt; 0).

**Problem.** Terminal singularities are precisely the mild singularities forced to appear on 3-fold and higher minimal models (smooth in codimension 2), while canonical singularities characterize canonical models and equal Du Val singularities in dimension 2.

**How the definition helps.** Calibrating the discrepancy cutoff at a<sub>i</sub> ≥ 0 ensures pluricanonical sections extend across resolutions (H⁰(Y, mK<sub>Y</sub>) = H⁰(X, mK<sub>X</sub>)), preserving Kodaira dimension while permitting flips and contractions (our own). Proving termination of flips and existence of minimal models with terminal singularities is the monumental Birkar–Cascini–Hacon–McKernan theorem (our own).

**Wikipedia:** [Canonical singularity](https://en.wikipedia.org/wiki/Canonical_singularity). It says: “In mathematics, canonical singularities are a class of singularities that appear on the canonical model of an algebraic variety, and terminal singularities are a narrower class that occur as singularities of minimal models. Terminal singularities are important in the minimal model program because smooth minimal models do not exist in the desired generality, and hence certain "mild" singularities must be allowed.”

**Sources:**

- Reid, Canonical 3-folds (1980)
- Kollár &amp; Mori, Birational Geometry of Algebraic Varieties (1998)

### Constructible sheaves stratify singular spaces into locally constant pieces

**Remember:** Requiring local constancy on each analytic stratum closes constructible complexes under Grothendieck's six functors.

*True by definition.* Rank \#11749. MSC 32S60 (Stratifications; constructible sheaves; intersection cohomology (complex-analytic aspects)), 32C38. arXiv math.AG, math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A sheaf (or complex of sheaves) on a complex analytic space X is constructible if there exists a complex analytic stratification of X into smooth strata such that its restriction to every stratum is locally constant with finite-dimensional stalks.

**Problem.** The derived category D<sup>b</sup><sub>c</sub>(X) of constructible complexes is closed under all six Grothendieck sheaf operations and corresponds under Riemann–Hilbert directly to regular holonomic D-modules.

**How the definition helps.** Allowing finite jumps only along lower-dimensional analytic strata relaxes local systems just enough to survive singular pushforwards and vanishing cycles while retaining finite-dimensional stalks everywhere (our own). Proving stability under proper pushforward relies on Whitney stratifications and Thom's isotopy lemma (our own).

**Wikipedia:** [Stratified space](https://en.wikipedia.org/wiki/Stratified_space). It says: “In mathematics, especially in topology, a stratified space is a topological space that admits or is equipped with a stratification, a decomposition into subspaces, which are nice in some sense (e.g., smooth or flat). On a stratified space, a constructible sheaf can be defined as a sheaf that is locally constant on each stratum.”

**Sources:**

- Kashiwara &amp; Schapira, Sheaves on Manifolds (1990)
- Dimca, Sheaves in Topology (2004)

### Thom–Sebastiani tensors vanishing cycles and monodromies of direct sums

**Remember:** Summing germs f(x) + g(y) in disjoint variables joins their Milnor fibers and tensors vanishing cycles and monodromy.

*Makes the theorem clean to state or prove.* Rank \#12397. MSC 32S70 (Other operations on complex singularities), 32S55, 32S30. arXiv math.AG, math.CV. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** The Thom–Sebastiani direct sum of two isolated holomorphic singularity germs f₁(z₁) and f₂(z₂) in disjoint variable blocks is the germ (f₁ ⊕ f₂)(z₁, z₂) = f₁(z₁) + f₂(z₂).

**Problem.** By the Thom–Sebastiani theorem, the Milnor fiber of f₁ + f₂ is homotopy equivalent to the topological join of the Milnor fibers of f₁ and f₂, so vanishing cycles and monodromy operators tensor cleanly: T<sub>f₁+f₂</sub> ≅ T<sub>f₁</sub> ⊗ T<sub>f₂</sub>.

**How the definition helps.** Separating variables decouples the two flows in f₁(z₁) + f₂(z₂) = ε along a real segment splitting ε = s + (ε − s), building the topological join directly and reducing stabilization f + z² to a double suspension (our own). Proving the sheaf-theoretic and mixed-Hodge compatibility on vanishing cycle complexes requires Massey/Saito's derived analysis (our own).

**Wikipedia:** [Thom–Sebastiani theorem](https://en.wikipedia.org/wiki/Thom%E2%80%93Sebastiani_theorem). It says: “In complex analysis, a branch of mathematics, the Thom–Sebastiani theorem states: given the germ f:(ℂn1+n2,0)→(ℂ,0) defined as f(z1,z2)=f1(z1)+f2(z2) where fi are germs of holomorphic functions with isolated singularities, the vanishing cycle complex of f is isomorphic to the tensor product of those of f1,f2. Moreover, the isomorphism respects the monodromy operators in the sense: Tf1⊗Tf2=Tf.”

**Sources:**

- Sebastiani &amp; Thom, Un résultat sur la monodromie (1971)

### Constant Milnor numbers preserve topological equisingularity in families

**Remember:** Keeping the Milnor number μ(f<sub>t</sub>) constant forbids vanishing cycles from escaping, preserving topological type for n ≠ 2.

*Rules out counterexamples.* Rank \#13349. MSC 32S15 (Equisingularity (topological and analytic)), 32S55. arXiv math.AG, math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A deformation f<sub>t</sub> of an isolated hypersurface singularity at 0 ∈ ℂ<sup>n+1</sup> is μ-constant if the Milnor number μ(f<sub>t</sub>) = dim\_ℂ 𝒪/(∂f<sub>t</sub>) remains independent of the parameter t near 0.

**Problem.** By the Lê–Ramanujam theorem, in any μ-constant family of isolated hypersurface singularities of dimension n ≠ 2, the Milnor fibrations are diffeomorphic and the local embedded topological types stay constant.

**How the definition helps.** Because μ equals the rank of middle homology of the Milnor fiber, keeping μ constant forces the inclusion of the small Milnor fiber of f<sub>t</sub> into the larger Milnor fiber of f₀ to be a homology isomorphism (our own). For n ≥ 3, Smale's h-cobordism theorem turns this homology equivalence directly into a diffeomorphism of Milnor tubes (our own).

**Wikipedia:** [Milnor number](https://en.wikipedia.org/wiki/Milnor_number). It says: “If f is a complex-valued holomorphic function germ then the Milnor number of f, denoted μ(f), is either a nonnegative integer, or is infinite. It can be considered both a geometric invariant and an algebraic invariant. This is why it plays an important role in algebraic geometry and singularity theory.”

**Sources:**

- Lê &amp; Ramanujam, The invariance of Milnor's number implies the invariance of the topological type (1976)

### Vanishing cycles compute reduced Milnor fiber cohomology functorially

**Remember:** Taking the mapping cone of ℂ → ψ<sub>f</sub>ℂ isolates stalk cohomology directly as the reduced cohomology of the Milnor fiber.

*True by definition.* Rank \#3764. MSC 32S30 (Deformations of complex singularities; vanishing cycles), 32S55. arXiv math.CV, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The nearby cycles ψ<sub>f</sub>ℂ of a holomorphic function f are a complex of sheaves on the zero fiber of f. Its stalk at x computes the cohomology of the Milnor fiber F<sub>x</sub>, the nearby level set of f in a small ball at x (our own). The unshifted vanishing cycles of f are the mapping cone of the specialization map from the constant sheaf ℂ to ψ<sub>f</sub>ℂ.

**Problem.** Let f be a nonconstant holomorphic function on a connected complex manifold. At each point x of its zero fiber, the stalk cohomology of the unshifted vanishing cycles is the reduced cohomology of F<sub>x</sub>, degree by degree.

**How the definition helps.** The cone of the inclusion of constants into the cochains of F<sub>x</sub> computes the reduced cohomology of F<sub>x</sub> (our own). The nearby-cycle comparison identifies stalks of ψ<sub>f</sub>ℂ with cochains of the Milnor fiber, and specialization sends a scalar to the constant cochain (our own).

**nLab:** [vanishing cycle](https://ncatlab.org/nlab/show/vanishing+cycle). It says: “Deligne proposed the framework of vanishing and nearby cycle functors.”

**Paper or page:** [Geometric monodromies, mixed Hodge numbers of motivic Milnor fibers and Newton polyhedra](https://arxiv.org/abs/2308.09418v3). It says: “stand for the reduced cohomology groups of Fₓ.”

**Sources:**

- [Pierre Deligne, Le formalisme des cycles évanescents, in SGA 7 II, edited by Pierre Deligne and Nicholas Katz, 1973 (volume DOI)](https://doi.org/10.1007/bfb0060505)

### Geometric vanishing cycles determine nodal monodromy as Dehn twists

**Remember:** Tracking the circle that pinches to a node turns monodromy around xy = t into a single positive Dehn twist.

*Makes the theorem clean to state or prove.* Rank \#11859. MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A geometric vanishing cycle is an embedded circle in a smooth complex curve fiber that shrinks to a point in a nearby singular fiber. Curves related by a deformation through embedded circles represent the same cycle.

**Problem.** Around one ordinary node, locally given by xy = t, counterclockwise transport acts by a positive Dehn twist about the geometric vanishing cycle. A Dehn twist cuts the surface along the circle and glues it back after one full turn.

**How the definition helps.** The embedded circle specifies the annulus on which to perform the twist (our own). The local model gives one full turn of one boundary relative to the other (our own). For isolated plane curve singularities of fiber genus at least two, the cited lemma gives circles with the same homology class that cannot collapse.

**Paper or page:** [Vanishing arcs for isolated plane curve singularities](https://arxiv.org/abs/2506.04917v1). It says: “that represents the vanishing cycle but such that it is not a geometric vanishing cycle.”

**Sources:**

- [Vanishing arcs for isolated plane curve singularities](https://arxiv.org/abs/2506.04917v1)

### Regular singularities make monodromy fix connections

**Remember:** Requiring simple logarithmic poles with residues in \[0,1) excludes e<sup>z</sup> and makes monodromy determine connections.

*Rules out counterexamples.* Rank \#13253. MSC 32S40 (Monodromy; relations with differential equations and D-modules (complex-analytic aspects)), 34M35, 14F10. arXiv math.AG, math.CA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let Y be a compact Riemann surface, S a finite subset and X = Y − S. A connection ∇ on an algebraic vector bundle on X differentiates sections, with ∇(fs) = df·s + f∇s; its horizontal sections solve ∇s = 0. It has a regular singularity at a point of S, with coordinate t, if the bundle extends over the point with a basis in which ∇ = d + A(t) dt/t, with A holomorphic at t = 0. Deligne's canonical extension is the one such extension in which every eigenvalue of A(0) has real part in \[0, 1).

**Problem.** Deligne's theorem (1970), for curves: taking horizontal sections is an equivalence from the algebraic vector bundles with connection on X, regular singular at every point of S, to the local systems of finite-dimensional complex vector spaces on X. The condition is needed: on the affine line, d and d − dz have isomorphic local systems but are not isomorphic.

**How the definition helps.** The condition makes analytic maps algebraic. Near S, horizontal sections of a regular singular connection grow at most like a power of 1/\|t\|, so a horizontal map between two such bundles is meromorphic at S and hence algebraic (our own). The horizontal sections of d − dz are the multiples of eᶻ, which grows faster than every power at ∞. For existence, the canonical extension extends the bundle of a local system over Y, with exp(−2πiA) equal to the monodromy near each point of S (our own). Serre's GAGA theorem makes it algebraic (our own). The work is in the growth estimate and in GAGA.

**Wikipedia:** [Riemann–Hilbert correspondence](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_correspondence). It says: “there is a functor Sol called the local solutions functor, that is an equivalence from the category of flat connections on algebraic vector bundles on X with regular singularities to the category of local systems of finite-dimensional complex vector spaces on X.”

**Sources:**

- [P. Deligne, Équations différentielles à points singuliers réguliers, Lecture Notes in Mathematics 163, Springer, 1970](https://doi.org/10.1007/BFb0061194)

### Du Bois singularities preserve Hodge-to-de Rham degeneration on singular spaces

**Remember:** Requiring 𝒪<sub>X</sub> → Rπ\_\* 𝒪<sub>E</sub> to be a quasi-isomorphism keeps Hodge surjectivity and Kodaira vanishing on singular varieties.

*True by definition.* Rank \#12358. MSC 32S20 (Global theory of complex singularities; cohomological properties), 32S35, 14B05. arXiv math.AG, math.CV. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A reduced complex variety X embedded in smooth Y has Du Bois singularities if for a log resolution π: Z → Y (isomorphic outside X) with reduced preimage E = π⁻¹(X)<sub>red</sub>, the natural map 𝒪<sub>X</sub> → Rπ\_\* 𝒪<sub>E</sub> is a quasi-isomorphism.

**Problem.** Every rational or log canonical singularity is Du Bois, and for any projective Du Bois variety the canonical map H<sup>k</sup>(X, ℂ) → H<sup>k</sup>(X, 𝒪<sub>X</sub>) is surjective, transferring Hodge-theoretic vanishing to singular spaces.

**How the definition helps.** Equating 𝒪<sub>X</sub> with the 0th graded piece of the Deligne–Du Bois filtered de Rham complex makes E₁-degeneration of the Hodge-to-de Rham spectral sequence read off surjectivity onto H<sup>k</sup>(X, 𝒪<sub>X</sub>) directly (our own). Schwede's resolution criterion replaces the heavy hyperresolution construction with one log resolution (our own).

**Wikipedia:** [Du Bois singularity](https://en.wikipedia.org/wiki/Du_Bois_singularity). It says: “Suppose that X is a reduced closed subscheme of a smooth scheme Y. Take a log resolution π:Z→Y of X in Y that is an isomorphism outside X, and let E be the reduced preimage of X in Z. Then X has Du Bois singularities if and only if the induced map 𝒪X→Rπ∗𝒪E is a quasi-isomorphism.”

**Sources:**

- Du Bois, Complexe de de Rham filtré d'une variété singulière (1981)
- Schwede, A simple characterization of Du Bois singularities (2007)

### Kodaira–Spencer multiplication equips unfolding bases with Frobenius structure

**Remember:** Identifying base tangents with functions on the critical locus gives miniversal unfolding bases a Frobenius product.

*True by definition.* Rank \#12102. MSC 32S30 (Deformations of complex singularities; vanishing cycles), 53D45. arXiv math.AG, math.DG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A miniversal unfolding of an isolated singularity f is a smallest family F(x, t) with F(x, 0) = f that induces every deformation of f. Its base M is the space of the parameters t, and its critical locus C is where all ∂F/∂xᵢ vanish. The Kodaira–Spencer map sends a tangent vector ∂/∂tⱼ of M to the function ∂F/∂tⱼ restricted to C.

**Problem.** The tangent bundle of the base M carries a commutative, associative product with a unit field. With a compatible flat metric, which Saito's primitive form gives, M is a Frobenius manifold.

**How the definition helps.** Miniversality makes the Kodaira–Spencer map an isomorphism from the tangent sheaf to the functions on C (our own). So the product is copied from a commutative ring with unit, and commutativity, associativity and the unit need no further proof (our own). The work moves into an integrability condition on the product, proved by Hertling and Manin. It also moves into Saito's existence of a primitive form, which gives the flat metric.

**Wikipedia:** [Frobenius manifold](https://en.wikipedia.org/wiki/Frobenius_manifold). It says: “Namely, the space of miniversal deformations of an isolated singularity has a Frobenius manifold structure.”

**Sources:**

- [Claus Hertling, Frobenius Manifolds and Moduli Spaces for Singularities, Cambridge University Press (2002)](https://doi.org/10.1017/CBO9780511543104)
- [Kyoji Saito, Period mapping associated to a primitive form, Publ. RIMS 19 (1983) 1231–1264](https://doi.org/10.2977/prims/1195182028)

### Grothendieck residue pairings make Jacobian algebras Frobenius

**Remember:** Pairing g and h by the Grothendieck residue of gh makes ⟨gh,k⟩ = ⟨g,hk⟩ nondegenerate, turning Jac(f) Frobenius.

*True by definition. Confidence: medium.* Rank \#13208. MSC 32S05 (Local complex singularities), 14B05. arXiv math.AG, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let f be a holomorphic germ at 0 in ℂⁿ with an isolated critical point. Its Jacobian algebra Jac(f) is the ring of germs modulo the partial derivatives ∂ᵢf. Define ⟨g, h⟩ as the Grothendieck residue of gh dx₁∧⋯∧dxₙ with respect to ∂₁f, …, ∂ₙf.

**Problem.** The residue pairing is a symmetric bilinear form on Jac(f) with ⟨gh, k⟩ = ⟨g, hk⟩. It is nondegenerate, so Jac(f) is a commutative Frobenius algebra, the algebra at the base point of Saito's Frobenius manifold.

**How the definition helps.** The pairing depends on g and h only through their product gh, so symmetry and ⟨gh, k⟩ = ⟨g, hk⟩ hold at once (our own). It is well defined on Jac(f) because the residue vanishes on the ideal of the partial derivatives (our own). The work moves into nondegeneracy, which is Grothendieck local duality (our own).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “Commutative, local Frobenius algebras are precisely the zero-dimensional local Gorenstein rings containing their residue field and finite-dimensional over it.”

**Sources:** none listed.

### Nondegenerate Newton polygons compute plane Milnor numbers directly

**Remember:** Forbidding off-axis critical points on face polynomials makes twice the Newton area minus intercepts plus 1 equal μ.

*Rules out counterexamples.* Rank \#12744. MSC 32S05 (Local complex singularities). arXiv math.CV, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Newton polygon of a plane germ is the lower boundary of the convex hull of its exponents plus the positive quadrant. The germ is convenient if the polygon meets both axes. It is Newton nondegenerate if, on each compact face, the sum of its terms has no critical point with both coordinates nonzero.

**Problem.** For a convenient Newton nondegenerate plane germ vanishing at zero, the Milnor number equals twice the area under the polygon minus both intercepts plus one. This number is the dimension of local functions modulo the first derivatives.

**How the definition helps.** Nondegeneracy rules out critical points of face polynomials that the polygon cannot see, and under it Kouchnirenko's theorem gives the area formula (our own). Without it the formula fails: (x+y)² + y³ and x² + y² have the same polygon but Milnor numbers 2 and 1 (our own).

**Paper or page:** [On real algebraic links in the 3-sphere associated with mixed polynomials](https://arxiv.org/abs/2011.11206v4). It says: “with equality holding if and only if q is non-degenerate.”

**Sources:**

- [Anatoli Kouchnirenko, Polyèdres de Newton et nombres de Milnor, 1976](https://doi.org/10.1007/bf01389769)

### Log-resolution Euler characteristics compute monodromy zeta functions

**Remember:** Pulling f back to normal crossings cancels crossings so A'Campo's zeta product runs purely over smooth divisor strata.

*Makes the theorem clean to state or prove.* Rank \#12826. MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The monodromy zeta function of a holomorphic germ uses T, the action on nearby fiber cohomology of the return map after one turn around zero. It multiplies det(1 − tT) over even cohomology degrees and divides by it over odd degrees. A log resolution makes the pulled-back function locally a coordinate monomial times a nonvanishing factor.

**Problem.** In A’Campo’s formula for the zeta function, each component of multiplicity m of the pulled-back zero set contributes a power of (1 − tᵐ). The exponent is the Euler characteristic of the component’s part above the point and outside other components, so intersections contribute no factor.

**How the definition helps.** The zeta function depends only on the Lefschetz numbers of the powers of T, and these vanish where components meet (our own). There the local fiber of the monomial model is homotopic to a union of positive-dimensional tori, which the return map translates or permutes (our own). On a single component of multiplicity m, the return map cycles m sheets (our own). A’Campo’s theorem assembles these local factors using Euler characteristics (our own).

**Paper or page:** [Geometric monodromies, mixed Hodge numbers of motivic Milnor fibers and Newton polyhedra](https://arxiv.org/abs/2308.09418v3). It says: “Then we have ζₕ,₀(j!ℒ)(t)=1.”

**Sources:**

- [Norbert A’Campo, La fonction zêta d’une monodromie, 1975](https://doi.org/10.1007/bf02565748)

### Cyclic covers split global Milnor cohomology by monodromy characters

**Remember:** Viewing Q = 1 as a d-sheeted cover of the projective complement splits Milnor cohomology into rank-1 local systems.

*True by definition.* Rank \#10243. MSC 32S55 (Milnor fibration; relations with knot theory). arXiv math.CV, math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The global Milnor fiber of a reduced homogeneous polynomial Q of degree d &gt; 0 is the affine hypersurface Q = 1. Sending each point to its line maps it onto the projective complement of Q = 0, as a d-sheeted covering. The d-th roots of unity act on it by multiplication, and they form the deck group and give the monodromy.

**Problem.** For each character of the roots of unity, its eigenspace in complex fiber cohomology equals the complement cohomology with the corresponding local coefficients. These coefficients are functions on the sheets that transform by that character under pullback.

**How the definition helps.** The cohomology of a finite cover splits by characters of its deck group, each piece being base cohomology with the matching rank-one local coefficients (our own). The fiber meets each line of the complement in exactly d points, so it is such a cover (our own). Homogeneous scaling connects this global model to the nearby fiber inside a small ball (our own).

**nLab:** [Milnor fiber](https://ncatlab.org/nlab/show/Milnor+fiber). It says: “Relation to local systems on the complement of a union of complex hyperplanes”

**Sources:**

- [Daniel Cohen and Alexander Suciu, On Milnor Fibrations of Arrangements, 1995](https://doi.org/10.1112/jlms/51.1.105)

### Weak simultaneous normalization topologically trivializes curve families

**Remember:** Normalizing all curve fibers at once by a single finite map makes a marked curve family locally topologically trivial.

*True by definition.* Rank \#13128. MSC 32S15 (Equisingularity (topological and analytic)), 32S05. arXiv math.CV, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A weak simultaneous resolution of a marked family of reduced curves uses one finite map to normalize every fiber, separating its branches into smooth curves. The normalized curves form a flat family, and the marked points above the section form disjoint copies of the base.

**Problem.** Consider a flat family of reduced complex curve germs over a disk, with smooth fibers away from their marked points. A weak simultaneous resolution makes the family locally a topological product respecting the marks.

**How the definition helps.** The resolution separates the branches into smooth curves while recording which points to glue again, and smooth marked branches are local products (our own). Gluing the marked sections fiber by fiber gives the marked product downstairs (our own). The cited theorem also characterizes this situation by constant numerical invariants.

**Paper or page:** [Equinormalizability and topologically triviality of deformations of isolated curve singularities over smooth base spaces](https://arxiv.org/abs/1504.01296v1). It says: “f admits a weak simultaneous resolution”

**Sources:**

- [Equinormalizability and topologically triviality of deformations of isolated curve singularities over smooth base spaces](https://arxiv.org/abs/1504.01296v1)

### Tjurina bases parametrize miniversal unfoldings

**Remember:** Quotienting power series by (f, ∂f) mods out coordinate and unit changes to give a minimal deformation basis.

*Makes the theorem clean to state or prove.* Rank \#13218. MSC 32S30 (Deformations of complex singularities; vanishing cycles), 32B05. arXiv math.CV, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Tjurina algebra of a hypersurface equation f is the convergent power series modulo f and its first partial derivatives. It is the space of first-order changes f + εg modulo those made by coordinate changes and by multiplication by units (our own).

**Problem.** At an isolated complex hypersurface singularity, basis representatives gⱼ of its Tjurina algebra give a semiuniversal deformation f + ∑ tⱼgⱼ = 0. Every local deformation comes from this family by changing parameters, and the family uses the fewest possible parameters.

**How the definition helps.** Each basis vector is one first-order direction that coordinate changes and units cannot remove, so a versal family needs one parameter for each (our own explanation). The algebra is finite-dimensional at an isolated singularity, so the basis is finite (our own). The analytic versality theorem shows that these directions suffice for actual families.

**Paper or page:** [Grauert's Approximation Theorem in any Characteristic and Applications](https://arxiv.org/abs/2510.21001v2). It says: “is a semiuniversal (respectively versal) deformation of R.”

**Sources:** none listed.

### Finite commutator type captures weakly pseudoconvex subellipticity

**Remember:** Requiring iterated brackets of complex tangents to span ∂Ω fixes finite type and local subelliptic gain.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13238. MSC 32T25 (Finite-type domains), 32W05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth weakly pseudoconvex boundary ∂Ω ⊂ ℂⁿ, vector fields satisfy Hörmander's bracket condition of finite length m if the fields and their iterated Lie brackets up to length m span the tangent space at every point. A boundary point has finite type when complex tangent fields (or normalized contact orders of holomorphic curves in Catlin–D'Angelo theory) fail to vanish to infinite order (our own).

**Problem.** On a smooth bounded pseudoconvex domain in ℂⁿ, finite type at a boundary point is necessary and sufficient for a local subelliptic estimate (and hence local hypoellipticity) of the ∂̄-Neumann problem (our own).

**How the definition helps.** Even when the Levi form degenerates at a boundary point, finite-order Lie brackets recover the missing normal direction and allow construction of bounded plurisubharmonic weights with large Hessian on shrinking polydiscs (our own). Catlin's hierarchy of boundary multitypes and Kohn's subelliptic multipliers convert this geometric finiteness into fractional Sobolev gain (our own).

**Wikipedia:** [Hörmander's condition](https://en.wikipedia.org/wiki/H%C3%B6rmander%27s_condition), [Pseudoconvexity](https://en.wikipedia.org/wiki/Pseudoconvexity). It says: “Let A<sub>0</sub>, A<sub>1</sub>, ... A<sub>n</sub> be vector fields on R<sup>d</sup>. They are said to satisfy Hörmander's condition if, for every point x ∈ R<sup>d</sup>, the vectors A<sub>j<sub>0</sub></sub>(x), \[A<sub>j<sub>0</sub></sub>(x), A<sub>j<sub>1</sub></sub>(x)\], \[\[A<sub>j<sub>0</sub></sub>(x), A<sub>j<sub>1</sub></sub>(x)\], A<sub>j<sub>2</sub></sub>(x)\], ... span R<sup>d</sup>.”

**Sources:**

- D. Catlin, Necessary conditions for subellipticity of the ∂̄-Neumann problem, Ann. of Math. 117 (1983)
- D. Catlin, Subelliptic estimates for the ∂̄-Neumann problem on pseudoconvex domains, Ann. of Math. 126 (1987)

### Local pseudoconvexity fails global exhaustion in worm-type domains

**Remember:** Winding a smooth boundary around an annulus (worm domains) breaks Stein bases and global psh exhaustions.

*Rules out counterexamples. Confidence: medium.* Rank \#13256. MSC 32T20 (Worm domains), 32T35. arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A domain Ω in a complex manifold is locally pseudoconvex if every boundary point has a neighborhood U with U ∩ Ω Stein, and weakly 1-complete if Ω admits a smooth plurisubharmonic exhaustion. In ℂ², a Diederich–Fornæss worm domain winds a smooth pseudoconvex boundary by more than π radians around a complex annulus in its boundary (our own).

**Problem.** Smooth bounded pseudoconvex domains need not behave like strongly pseudoconvex ones: Diederich and Fornæss constructed smooth locally pseudoconvex bounded domains on non-Kähler manifolds that are not weakly 1-complete, and worm domains in ℂ² whose closures lack a Stein neighborhood basis and fail global ∂̄-Neumann regularity (our own).

**How the definition helps.** Winding the boundary angle forces every holomorphic function on a neighborhood of Ω̄ (or global plurisubharmonic exhaustion) to extend across a larger Nebenhülle, refuting naive local-to-global conjectures (our own). Constructing the explicit twisting defining function and verifying pseudoconvexity at the caps carries the hard geometric work (our own).

**Wikipedia:** [Function of several complex variables](https://en.wikipedia.org/wiki/Function_of_several_complex_variables). It says: “For example, Diederich and Fornæss found local pseudoconvex bounded domains Ω with smooth boundary on non-Kähler manifolds such that Ω is not weakly 1-complete.”

**Sources:**

- K. Diederich and J. E. Fornæss, Pseudoconvex domains: an example with nontrivial Nebenhülle, Math. Ann. 225 (1977)
- S. G. Krantz and M. M. Peloso, The Bergman kernel and projection on non-smooth worm domains, Houston J. Math. 34 (2008)

### Property P excludes boundary holomorphic discs

**Remember:** Bounded \[0,1\] weights with arbitrarily large complex Hessian near ∂Ω rule out boundary discs by mean values.

*Rules out counterexamples. Confidence: medium.* Rank \#13017. MSC 32T27 (Geometric and analytic invariants on weakly pseudoconvex boundaries), 32W05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The boundary of a domain in ℂⁿ has property P in degree one if the following holds for each M &gt; 0. Some smooth function near the boundary, valued in \[0,1\], has complex Hessian at least M times the identity on the boundary.

**Problem.** A smooth bounded pseudoconvex domain with property P in degree one admits no nonconstant holomorphic map from the unit disc into its boundary.

**How the definition helps.** Pull the function back along a nonconstant holomorphic disc in the boundary. The pullback stays in \[0,1\], but its Laplacian is at least a fixed multiple of M on a small disc where the derivative of the map is nonzero (our own). For large M the circle mean inequality forces the pullback to rise by more than one across that disc, a contradiction (our own).

**Paper or page:** [The Levi q-core and Property (P in degree q)](https://arxiv.org/abs/2505.17693v1). It says: “Then M satisfies Property (P<sub>q</sub>)”

**Sources:** none listed.

### The Levi core retains complex boundary manifolds

**Remember:** Iteratively pruning Levi-kernel vectors off their remaining support still retains every boundary complex manifold.

*True by definition.* Rank \#13162. MSC 32T27 (Geometric and analytic invariants on weakly pseudoconvex boundaries), 32W05. arXiv math.CV. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Levi kernel of a boundary is the set of complex tangent directions on which the Levi form vanishes. The Levi core is what remains of this kernel after repeatedly keeping only the directions tangent to the support of what is left. A direction is tangent to this closed set of points if it kills every smooth function vanishing on it, and limit stages take intersections.

**Problem.** On a smooth pseudoconvex boundary, the Levi core contains the holomorphic tangent directions of every positive-dimensional embedded complex submanifold of the boundary.

**How the definition helps.** The deletion rule preserves directions along any such submanifold because the support still contains the whole submanifold (our own). Its directions start in the Levi kernel by pseudoconvexity and the vanishing boundary equation (our own). Induction gives survival through every stage, which membership in the original kernel alone would not show (our own).

**Paper or page:** [The core of the Levi distribution](https://arxiv.org/abs/2109.04763v1). It says: “Let V ⊂ M be an embedded submanifold of positive dimension”

**Sources:**

- [The core of the Levi distribution](https://arxiv.org/abs/2109.04763v1)

### Lelong superlevel sets are complex analytic subvarieties

**Remember:** Measuring density of a closed positive current via Lelong numbers turns every level set {ν(T,x) ≥ c} analytic.

*Makes the theorem clean to state or prove.* Rank \#9959. MSC 32U25 (Lelong numbers), 32U40. arXiv math.CV, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a closed positive (p,p)-current T on a complex manifold X, the Lelong number ν(T, x) measures the local projective density of T at x (generalizing multiplicity of an analytic variety at x).

**Problem.** Siu's semicontinuity theorem states that for every c &gt; 0, the upper level set E<sub>c</sub>(T) = {x ∈ X : ν(T, x) ≥ c} is a closed complex analytic subvariety of X of codimension at least p.

**How the definition helps.** Turning the analytic singularity strength of a rough current T into a scalar pointwise density ν(T, x) stratifies T into nested analytic varieties E<sub>c</sub>(T), immediately yielding Siu's decomposition of any closed positive current into a countable sum of irreducible analytic cycles plus a residual current (our own). Proving analyticity of E<sub>c</sub>(T) requires Hörmander's L² ∂̄-estimates and Skoda–Bombieri multiplier-ideal techniques (our own).

**Wikipedia:** [Siu's semicontinuity theorem](https://en.wikipedia.org/wiki/Siu%27s_semicontinuity_theorem). It says: “In complex analysis, the Siu semicontinuity theorem implies that the Lelong number of a closed positive current on a complex manifold is semicontinuous. More precisely, the points where the Lelong number is at least some constant form a complex subvariety.”

**Sources:**

- Y.-T. Siu, Analyticity of sets associated to Lelong numbers and the extension of closed positive currents, Invent. Math. 27 (1974)
- J.-P. Demailly, Complex Analytic and Differential Geometry (2012)

### Complete pluripolar cutoffs preserve closed positive currents

**Remember:** A psh witness for a complete pluripolar set gives cutoffs extending finite-mass closed currents by zero.

*Rules out counterexamples.* Rank \#12822. MSC 32U40 (Currents), 32U30. arXiv math.CV. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A plurisubharmonic function is upper semicontinuous and subharmonic on complex lines. A closed set is locally complete pluripolar if near every point it is exactly the −∞ set of a plurisubharmonic function finite somewhere there.

**Problem.** Let a closed positive current be defined outside a closed locally complete pluripolar set, with locally finite mass near that set. Then its extension by zero is closed.

**How the definition helps.** The defining function supplies cutoffs that approach the set while controlling their derivatives (our own). In our own account, El Mir uses positivity and finite mass to show that no boundary term survives. In ℂ² the standard Kähler form on one side of a real hyperplane acquires a boundary term when extended by zero.

**Wikipedia:** [Skoda–El Mir theorem](https://en.wikipedia.org/wiki/Skoda%E2%80%93El_Mir_theorem). It says: “Then the trivial extension of Θ to X is closed on X.”

**Sources:**

- [Hassine El Mir, Sur le prolongement des courants positifs fermés, Acta Mathematica 153 (1984), 1–45](https://doi.org/10.1007/BF02392374)

### Complex singularity exponents cut out analytic loci

**Remember:** Defining c(φ,x) as the L² integrability threshold of exp(−2cφ) makes {c(φ,x) ≤ c} analytic via multiplier ideals.

*Makes the theorem clean to state or prove.* Rank \#10100. MSC 32U05 (Plurisubharmonic functions and generalizations), 14F18. arXiv math.CV, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A plurisubharmonic function φ is upper semicontinuous and subharmonic on complex lines. Its complex singularity exponent at x is the supremum of c ≥ 0 for which exp(−2cφ) is integrable near x.

**Problem.** For each c &gt; 0, the points with exponent at most c form an analytic set. This means holomorphic equations cut out the set locally.

**How the definition helps.** By the strong openness theorem, the exponent at x is at most c exactly when exp(−2cφ) is not integrable near x (our own). That means the constant 1 is not in the multiplier ideal of cφ, the holomorphic germs g with \|g\|² exp(−2cφ) integrable. Nadel’s coherence theorem gives finitely many local holomorphic generators of that ideal, and their common zeros cut out the set.

**Paper or page:** [Analyticity theorems for parameter-dependent plurisubharmonic functions](https://arxiv.org/abs/2405.07786v1). It says: “\\{  z \\in \\Omega ; c<sub>z</sub> (\\varphi ) \\leq c \\}  = \\{  z \\in \\Omega ; e<sup>- 2 c \\varphi </sup> \\notin L<sup>1\_{\\emph{loc}</sup>, z} \\}  = \\bigcap \_{f \\in \\bigcup <sub>c' &gt; c</sub> \\mathcal{H}<sub>\\Omega </sub> (c' \\varphi )} f<sup>- 1</sup> (0)”

**Sources:**

- [Bojie He, Analyticity theorems for parameter-dependent plurisubharmonic functions](https://arxiv.org/abs/2405.07786v1)
- [Q. Guan and X. Zhou, A proof of Demailly’s strong openness conjecture (2015)](https://doi.org/10.4007/annals.2015.182.2.5)

### Nonpluripolar sets keep extremal envelopes locally bounded

**Remember:** Keeping E outside every {u = −∞} bounds ω-psh competitors ≤ 0 on E so their regularized supremum stays finite.

*Rules out counterexamples.* Rank \#13503. MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U15. arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a compact connected Kähler manifold with form ω, an ω-potential is a function that becomes plurisubharmonic after adding a local potential for ω. The extremal envelope of a set E is the supremum of the ω-potentials that are at most zero on E. E is nonpluripolar if it does not lie locally in the −∞ set of a plurisubharmonic function finite somewhere.

**Problem.** For a nonpluripolar Borel set E, the upper limit of nearby envelope values defines an ω-potential everywhere.

**How the definition helps.** Nonpluripolarity of E bounds the family above (our own). So the upper-envelope theorem makes its regularized supremum an ω-potential. Our own counterexample is on the projective line, with E a point. A potential with a logarithmic pole at E satisfies the constraint after adding any constant, so the supremum is infinite elsewhere (our own).

**Wikipedia:** [Pluripolar set](https://en.wikipedia.org/wiki/Pluripolar_set). It says: “A pluripolar set is any subset of a complete pluripolar set.”

**Paper or page:** [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171). It says: “If E is not pluripolar, then Vₑ\* ∈ PSH(X,ω).”

**Sources:**

- [Regularity of the Siciak-Zaharjuta extremal function on compact Kähler manifolds](https://arxiv.org/abs/2305.04171)

### Nonpluripolar restriction strips divisorial mass from currents

**Remember:** Dropping mass on the analytic singular locus extracts the absolutely continuous closed positive part of a current.

*True by definition.* Rank \#13355. MSC 32U40 (Currents), 32U25. arXiv math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A closed positive (1,1)-current has analytic singularities if its local potentials are c log(∑\|fⱼ\|²) + h, with c &gt; 0, holomorphic fⱼ and smooth h. The current is then smooth off the common zero set of the fⱼ. Its nonpluripolar restriction keeps the current off that set and gives the set zero mass.

**Problem.** For a closed positive (1,1)-current with analytic singularities, the nonpluripolar restriction is its absolutely continuous part. It is again closed and positive.

**How the definition helps.** The current is smooth off the common zero set, and that set has volume zero (our own). So extension by zero gives exactly the part that is absolutely continuous with respect to volume (our own). The extension theorem for positive closed currents shows that this part stays closed.

**Paper or page:** [Definitions of the volume of a big cohomology class](https://arxiv.org/abs/2506.09486v1). It says: “If $T$ is a closed positive $(1,1)$-current with analytic singularities along $A\\subset X$, then $T<sub>ac</sub> =1<sub>X\\setminus A</sub>T$.”

**Sources:** none listed.

### Pluripolar perturbations leave regularized envelopes unchanged

**Remember:** Mixing competitors with ε times a polar witness shows adding a pluripolar set leaves envelopes unchanged.

*True by definition.* Rank \#13412. MSC 32U35 (Plurisubharmonic extremal functions, pluricomplex Green functions), 32U15. arXiv math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** On a compact Kähler manifold with Kähler form ω, a function is admissible if adding any smooth local potential of ω makes it plurisubharmonic. A polar set lies in the −∞ set of an admissible function that is not identically −∞.

**Problem.** Take the supremum of admissible functions nonpositive on E, then replace each value by the limit of the suprema on shrinking neighborhoods. Adding a polar set to E leaves this corrected supremum unchanged.

**How the definition helps.** A tiny multiple of a polar witness enforces the extra constraint on the polar set while barely changing a competitor (our own). Let w be a nonpositive admissible function equal to −∞ on the polar set, and let u be admissible and nonpositive on E. In our own proof, each mixture (1 − ε)u + εw satisfies both constraints and tends to u almost everywhere as ε → 0. Submean inequalities recover u from its essential local upper limits, so the corrected supremum for both constraints dominates u, and inclusion gives the reverse.

**Paper or page:** [Polar sets for m-subharmonic functions on compact Hermitian manifolds](https://arxiv.org/abs/2511.01159). It says: “Let E ⊂ X and P be a m-polar set. Then, V₍E ∪ P₎⋆ = V₍E₎⋆.”

**Sources:**

- [Polar sets for m-subharmonic functions on compact Hermitian manifolds, Corollary 6.10](https://arxiv.org/abs/2511.01159)

### Slice comparison forces q-plurisubharmonic maxima onto boundaries

**Remember:** Testing pluriharmonic domination on complex (q+1)-plane balls keeps the boundary maximum principle for q-psh maps.

*True by definition.* Rank \#13461. MSC 32U05 (Plurisubharmonic functions and generalizations), 32F10. arXiv math.CV. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A q-plurisubharmonic function, for 0 ≤ q &lt; n, is an upper semicontinuous function u on a domain in ℂⁿ with this comparison property. On each closed ball of a complex affine (q+1)-plane in the domain, a pluriharmonic function above u on the boundary sphere stays above u inside. A pluriharmonic function is locally the real part of a holomorphic function.

**Problem.** Take a nonempty bounded open set in ℂⁿ and an integer q between zero and n − 1 inclusive. A q-plurisubharmonic function there, upper semicontinuous on the closure, attains its maximum on the boundary.

**How the definition helps.** Affine functions are pluriharmonic, so the comparison property rules out a strict interior peak (our own). If an interior value beat every boundary value, adding a small multiple of \|z\|² would keep the gap and give an interior maximum point p (our own). A slightly lowered affine function would then lie above u on a small sphere around p in a test plane, but below u at p (our own). This contradicts the comparison property.

**Paper or page:** [On rigid q-plurisubharmonic functions and q-pseudoconvex tube domains in ℂⁿ](https://arxiv.org/abs/2510.05009v2). It says: “Then any function $u$ which is upper semi-continuous on $\\overline{\\Omega }$ and $q$-plurisubharmonic on $\\Omega $ fulfills\\\[ \\max \\{ \\psi (z) : z \\in \\overline{\\Omega }\\} = \\max \\{ \\psi (z) : z \\in \\partial \\Omega \\} . \\\]”

**Sources:** none listed.

### Complete pluripolar compact sets are psh-removable

**Remember:** Being the exact −∞ locus of one psh function makes a compact set removable for all psh functions when n ≥ 2.

*Rules out counterexamples.* Rank \#13510. MSC 32U30 (Removable sets in pluripotential theory), 32U05. arXiv math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A plurisubharmonic function is upper semicontinuous and satisfies the disk mean inequality on complex lines. A compact set is complete pluripolar if it is exactly the set where one plurisubharmonic function, finite somewhere, equals −∞.

**Problem.** In a domain in ℂⁿ with n ≥ 2, every plurisubharmonic function outside a compact complete pluripolar set extends uniquely across it.

**How the definition helps.** The defining function gives the whole hole as one pole set, which supplies cutoff functions in our own account of Wang's proof. Wang uses estimates near that set to extend the complex Hessian and recover a potential. For a sphere, the function equal to one inside and zero outside has no extension, by the maximum principle.

**Paper or page:** [Complete pluripolar sets and removable singularities of plurisubharmonic functions](https://arxiv.org/abs/2210.01416). It says: “Then every psh function on Ω ∖ K admits a unique psh extension to Ω.”

**Sources:**

- [Complete pluripolar sets and removable singularities of plurisubharmonic functions](https://arxiv.org/abs/2210.01416)

### Closed range of □<sub>b</sub> characterizes global CR embeddability

**Remember:** Requiring closed L² range of the Kohn Laplacian □<sub>b</sub> on functions is equivalent to global CR embeddability into ℂᴺ.

*True by definition.* Rank \#6866. MSC 32V30 (Embeddings of CR manifolds), 32W10. arXiv math.CV, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact strictly pseudoconvex abstract CR manifold M is globally CR embeddable if there exists a smooth embedding F : M ↪︎ ℂᴺ whose component functions are CR functions (∂̄<sub>b</sub> F<sub>j</sub> = 0). Its Kohn Laplacian □<sub>b</sub> = ∂̄<sub>b</sub> ∂̄<sub>b</sub>\* + ∂̄<sub>b</sub>\* ∂̄<sub>b</sub> has closed range in L² when its positive eigenvalues are bounded away from zero.

**Problem.** By the theorems of Boutet de Monvel and Kohn, a compact strictly pseudoconvex CR manifold is globally embeddable in ℂᴺ if and only if □<sub>b</sub> on functions has closed range in L² (which holds automatically in real dimension ≥ 5).

**How the definition helps.** Closed range of □<sub>b</sub> gives a bounded Szegő projection onto CR functions, letting one project approximate local peak coordinates onto genuine global CR functions separating points and tangents (our own). In real dimension 3, closed range can fail (as in the Rossi sphere), making the spectral gap of □<sub>b</sub> the exact CR-invariant obstruction (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Louis Boutet de Monvel proved that an abstractly defined, compact strongly pseudoconvex CR-manifold, of real dimension 5 or higher is globally embeddable. His work shows that if the □<sub>b</sub>-operator, (see below) acting on functions, has a closed range in L², then the CR-manifold is globally embeddable. Joseph J. Kohn showed that global embeddability implies that the Kohn Laplacian, □<sub>b</sub>, acting on functions has a closed range in L².”

**Sources:**

- L. Boutet de Monvel, Intégration des équations de Cauchy–Riemann induites formelles, Séminaire Goulaouic–Lions–Schwartz (1974–75)
- J. J. Kohn, The range of the tangential Cauchy–Riemann operator, Duke Math. J. 53 (1986)

### Maximally complex compact CR manifolds bound complex varieties

**Remember:** Maximal CR dimension (hypersurface type) is the exact condition for compact odd-dim M ⊂ ℂⁿ to bound a variety.

*True by definition.* Rank \#11029. MSC 32V15 (CR manifolds as boundaries of domains), 32V30. arXiv math.CV, math.DG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact oriented smooth real submanifold M<sup>2p−1</sup> ⊂ ℂⁿ (p ≥ 2) is maximally complex if its complex tangent space T<sub>x</sub> M ∩ i T<sub>x</sub> M has maximal possible complex dimension p − 1 at every point (the intrinsic CR condition of a boundary of a p-dimensional complex variety, our own).

**Problem.** The Harvey–Lawson theorem (Complex Plateau problem) states that a compact oriented smooth submanifold M<sup>2p−1</sup> ⊂ ℂⁿ (p ≥ 2) is the boundary of a compact complex analytic chain (a variety with possible singularities) if and only if M is maximally complex.

**How the definition helps.** Necessity is immediate because the boundary of a smooth p-dimensional complex manifold inherits complex tangent spaces of dimension p − 1 everywhere (our own). Harvey and Lawson prove sufficiency by constructing a holomorphic chain via projections, moment conditions, and the Federer–Fleming theory of currents (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “The realization of the abstract CR manifold as a smooth manifold in some ℂⁿ will bound a Complex variety which in general may have singularities. This is the content of the Complex Plateau problem studied in the article by F. Reese Harvey and H. Blaine Lawson.”

**Sources:**

- F. R. Harvey and H. B. Lawson, On boundaries of complex analytic varieties I, Ann. of Math. 102 (1975)

### Absence of first integrals obstructs 3D local CR embedding

**Remember:** Perturbing the Heisenberg field L̄ yields a 3D CR field P with only constant solutions, blocking local embedding.

*Rules out counterexamples.* Rank \#12589. MSC 32V30 (Embeddings of CR manifolds), 32V20. arXiv math.CV, math.AP. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A 3-dimensional abstract CR structure is given by a single nowhere-vanishing complex vector field P (automatically involutive since \[P, P\] = 0) with P and P̄ linearly independent. Local CR embeddability into ℂ² requires two functionally independent local solutions (first integrals) of Pu = 0.

**Problem.** Nirenberg proved that formal integrability and strict pseudoconvexity do not guarantee local CR embeddability in real dimension 3: there exists a smooth perturbation P = L̄ + φ ∂/∂t of the Heisenberg CR vector field whose only local smooth solutions of Pu = 0 are constants.

**How the definition helps.** Because any local CR embedding into ℂᴺ would pull back the ambient coordinates to nonconstant solutions of Pu = 0, constructing a single field P with no nonconstant first integrals immediately rules out every local embedding (our own). Contrast this with real dimensions ≥ 7 (Kuranishi–Akahori), where strictly pseudoconvex abstract CR manifolds always embed locally (our own).

**Wikipedia:** [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Local embedding of abstract CR structures is not true in real dimension 3, because of an example of Louis Nirenberg ... Nirenberg constructs a single, non-vanishing complex vector field P, defined in a neighborhood of the origin in ℂ × ℝ. He then shows that if Pu = 0, then u has to be a constant. Thus the vector field P has no first integrals ... and so it is not possible to realize this perturbed CR structure in any way as a graph in any ℂⁿ.”

**Sources:**

- L. Nirenberg, On a question of Hans Lewy, Russian Math. Surveys 29 (1974)
- S.-C. Chen and M.-C. Shaw, Partial Differential Equations in Several Complex Variables (2001)

### Finite bracket type yields one-sided wedge holomorphic extension

**Remember:** Iterated brackets spanning CT M remove free real directions so Tumanov extends CR functions into an analytic wedge.

*Rules out counterexamples.* Rank \#10472. MSC 32V25 (Extension of functions and other analytic objects from CR manifolds), 32V35. arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real submanifold in complex space is generic when its tangent space spans the ambient space over ℂ at each point. Finite bracket type means that complex tangent fields, their conjugates, and their repeated brackets span the submanifold’s complexified tangent space at the point.

**Problem.** Near a finite bracket type point of a smooth generic submanifold of positive codimension, every smooth solution of the tangential Cauchy–Riemann equations extends holomorphically. The extension occupies a wedge opening along a cone of normal directions.

**How the definition helps.** Bracket generation excludes a free real direction along which solutions could vary arbitrarily, and Tumanov's theorem supplies the wedge extension under it (our own explanation). On Im w = 0, a smooth function of Re w that vanishes for negative and is positive for positive arguments solves the equations. Boundary uniqueness on a half-disc prevents its holomorphic extension into either side.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044). It says: “it is of Bloom-Graham finite type at p”

**Sources:**

- [A. E. Tumanov, Extension of CR Functions into a Wedge from a Manifold of Finite Type](https://doi.org/10.1070/sm1989v064n01abeh003298)

### Nonnegative CR Paneitz operator certifies 3D CR embeddability

**Remember:** Conformal covariance makes P<sub>4</sub> ≥ 0 for the CR Paneitz operator a CR invariant guaranteeing 3D embeddability.

*Makes the theorem clean to state or prove.* Rank \#12970. MSC 32V20 (Analysis on CR manifolds), 32V30. arXiv math.CV, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a 3-dimensional strictly pseudoconvex CR manifold (M, θ, J), the Graham–Lee CR Paneitz operator P<sub>4</sub> is a real self-adjoint fourth-order differential operator built from the Kohn Laplacian □<sub>b</sub> and Tanaka–Webster torsion whose kernel contains all CR pluriharmonic functions.

**Problem.** Non-negativity of P<sub>4</sub> is a CR invariant in dimension 3 (by Hirachi's conformal covariance); together with positive CR Yamabe constant it guarantees global CR embeddability (Chanillo–Chiu–Yang), and conversely holds for every compact strictly pseudoconvex CR 3-manifold embedded in ℂ² (Takeuchi).

**How the definition helps.** Under contact rescaling θ̃ = e<sup>2f</sup>θ, the quadratic form ∫ u (P<sub>4</sub> u) θ ∧ dθ is invariant, making P<sub>4</sub> ≥ 0 independent of contact choice and giving a sharp Lichnerowicz-type lower bound on positive eigenvalues of □<sub>b</sub> (our own). That positive spectral gap closes the range of □<sub>b</sub> and triggers Boutet de Monvel's global embedding (our own).

**Wikipedia:** [Paneitz operator](https://en.wikipedia.org/wiki/Paneitz_operator), [CR manifold](https://en.wikipedia.org/wiki/CR_manifold). It says: “Non-negativity of the CR Paneitz operator in dimension 3 is a CR invariant condition as proved below. This follows by the conformal covariant properties of the CR Paneitz operator first observed by Kengo Hirachi. ... Under the hypothesis that the CR Paneitz Operator is non-negative and the CR Yamabe constant is positive, one has global embedding.”

**Sources:**

- S. Chanillo, H.-L. Chiu, and P. C. Yang, Embeddability for 3-dimensional Cauchy–Riemann manifolds and CR Yamabe invariants, Duke Math. J. 161 (2012)
- Y. Takeuchi, Non-negativity of the CR Paneitz operator for embeddable CR manifolds, Duke Math. J. 169 (2020)

### Levi nondegeneracy lets two-jets determine local CR symmetries

**Remember:** Nondegenerate Levi curvature pins down Chern–Moser normal forms so a local CR symmetry is fixed by its two-jet.

*Rules out counterexamples.* Rank \#11476. MSC 32V40 (Real submanifolds in complex manifolds), 32V05. arXiv math.CV, math.DG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A real hypersurface is Levi-nondegenerate when the complex Hessian of a defining function, restricted to complex tangent vectors, has zero kernel.

**Problem.** Let two local biholomorphic symmetries of a Levi-nondegenerate real analytic hypersurface in ℂⁿ, n ≥ 2, be defined near a point. They agree near the point if their two-jets there, the values and first and second derivatives, agree.

**How the definition helps.** The two-jet records all freedom left by the Chern–Moser normal coordinates, and their normalization theorem fixes the higher coefficients once it agrees (our own explanation). On the Levi-flat hypersurface Im w = 0 in ℂ², the symmetry (z,w) ↦ (z + z³, w) shares the two-jet of the identity (our own).

**Paper or page:** [New examples of CR submanifolds for the 2-jet determination problem](https://arxiv.org/abs/2506.21221). It says: “is uniquely determined by its 2-jet.”

**Sources:**

- [S. S. Chern and J. K. Moser, Real hypersurfaces in complex manifolds](https://doi.org/10.1007/BF02392146)

### Mixed Levi signature makes CR distributions locally smooth

**Remember:** Having both positive and negative Levi eigenvalues rules out both conormal signs, making CR distributions smooth.

*Rules out counterexamples.* Rank \#11947. MSC 32V20 (Analysis on CR manifolds), 32V10. arXiv math.CV, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The complex tangent directions of a smooth real hypersurface are the tangent vectors v with iv also tangent. The Levi form at a point is the complex Hessian of a defining function, restricted to these directions. It has mixed signature when it has both a positive and a negative eigenvalue.

**Problem.** Where the Levi form has mixed signature, every distribution satisfying the tangential Cauchy–Riemann equations is locally a smooth function.

**How the definition helps.** The tangential equations confine the possible singular directions of a solution to the conormal line, the covectors vanishing on complex tangents (our own deduction). Changing the sign of the conormal changes the sign of the Levi form, so mixed signature gives each sign a negative eigenvalue (our own). The cited regularity theorem excludes every conormal direction that sees a negative eigenvalue. On the sphere, where the Levi form is definite, the boundary value of 1/(1 − z₁) is a singular solution.

**Paper or page:** [Regularity of infinitesimal automorphisms of involutive structures](https://arxiv.org/abs/2506.24105). It says: “the Levi form in σ has one negative eigenvalue”

**Sources:**

- [Bernhard Lamel and Nicholas Braun Rodrigues, Regularity of infinitesimal automorphisms of involutive structures (arXiv:2506.24105v1)](https://arxiv.org/abs/2506.24105)

### Singular holomorphic curves detect infinite D'Angelo type

**Remember:** Allowing singular holomorphic curves in contact order detects cuspidal tangencies that regular curves miss.

*Rules out counterexamples.* Rank \#12764. MSC 32V35 (Finite-type conditions on CR manifolds), 32T25. arXiv math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** The D'Angelo type at a boundary point p is a supremum over nonconstant holomorphic curve germs through p. Each curve contributes its contact order with a local boundary equation divided by its multiplicity, the vanishing order of the curve minus p. Regular type takes the same supremum over curves with nonzero derivative only.

**Problem.** On a smooth bounded pseudoconvex domain, the ∂̄-Neumann problem on (0,1)-forms gains a positive fraction of a derivative locally exactly at finite D’Angelo type points.

**How the definition helps.** Testing singular curves detects contact that regular curves miss, and Catlin's subellipticity theorems tie the all-curve condition to the estimate (our own). At zero, Re w + \|x² − y³\|² = 0 contains the cusp (t³, t², 0), although regular curves have contact at most six (our own). Kamimoto gives an infinite-type example with finite regular type and no single infinitely tangent holomorphic curve.

**Paper or page:** [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044v1). It says: “Let n≥2. There exists a smooth pseudoconvex real hypersurface M in ℂⁿ⁺¹ with Δ₁(M,p)=∞ and Δ₁ʳᵉᵍ(M,p)&lt;∞”

**Sources:**

- [On holomorphic curves tangent to real hypersurfaces of infinite type](https://arxiv.org/abs/2011.05044v1)
- [Catlin, Necessary Conditions for Subellipticity of the ∂̄-Neumann Problem (1983)](https://doi.org/10.2307/2006974)
- [Catlin, Subelliptic Estimates for the ∂̄-Neumann Problem on Pseudoconvex Domains (1987)](https://doi.org/10.2307/1971347)

### D'Angelo finite type yields subelliptic ∂̄-Neumann gain

**Remember:** Bounding normalized contact orders of all holomorphic curves at p gives a local Sobolev gain for ∂̄-Neumann.

*Makes the theorem clean to state or prove.* Rank \#12990. MSC 32V35 (Finite-type conditions on CR manifolds), 32W05. arXiv math.CV, math.AP. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The D'Angelo one-type at a boundary point p, for a defining function ρ, is a supremum over nonconstant holomorphic curves γ through p. Each curve contributes its normalized contact, the vanishing order of ρ∘γ divided by that of γ − p, which is infinite when ρ∘γ ≡ 0. Finite type means this supremum is finite.

**Problem.** Suppose the boundary is pseudoconvex near p, meaning its complex Hessian is nonnegative on complex tangents for a defining function negative inside. Finite one-type at p gives a local subelliptic estimate for the ∂̄-Neumann problem on (0,1)-forms.

**How the definition helps.** Finite one-type caps normalized contact, excluding the arbitrarily flat curves that obstruct any derivative gain (our own comparison). Catlin's theorem then gives the estimate for forms supported near p that satisfy the adjoint boundary condition. It bounds a squared Sobolev norm of positive order by the energies of ∂̄ and its adjoint plus the squared L² norm.

**Paper or page:** [The asymptotic behavior of the Bergman kernel on pseudoconvex model domains](https://arxiv.org/abs/2308.08249). It says: “∂Ωꜰ is of finite type at 0 (i.e., Δ₁(∂Ωꜰ,0) &lt; ∞)”

**Sources:**

- [David Catlin, Subelliptic Estimates for the ∂̄-Neumann Problem on Pseudoconvex Domains (1987)](https://doi.org/10.2307/1971347)

### Hermitian Yang–Mills equation links bundle curvature to stability

**Remember:** Requiring traced Chern curvature Λ\_ω F<sub>h</sub> = c·Id turns bundle polystability into one solvable elliptic PDE.

*True by definition.* Rank \#9548. MSC 32W50 (Other partial differential equations of complex analysis in several variables), 53C07, 32L05. arXiv math.DG, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a holomorphic vector bundle E over a compact Kähler manifold (X, ω), a Hermitian metric h defines a unique Chern connection with curvature F<sub>h</sub>; it satisfies the Hermitian Yang–Mills (Hermite–Einstein) PDE if the Kähler contraction Λ\_ω F<sub>h</sub> is a constant multiple of the identity endomorphism.

**Problem.** The Donaldson–Uhlenbeck–Yau theorem (Kobayashi–Hitchin correspondence) proves that a holomorphic vector bundle over a compact Kähler manifold admits a Hermitian Yang–Mills metric if and only if it is slope polystable.

**How the definition helps.** Pinning the traced curvature Λ\_ω F<sub>h</sub> to a scalar constant fixes the unique canonical metric equation whose constant c is forced topologically by degree and rank, making algebraic destabilizing subsheaves immediate obstructions via curvature decreasing in subbundles (our own). Solving the nonlinear elliptic PDE (or its Donaldson heat flow) under polystability carries the hard geometric-analysis work (our own).

**Wikipedia:** [Hermitian Yang–Mills connection](https://en.wikipedia.org/wiki/Hermitian_Yang%E2%80%93Mills_connection). It says: “A Hermitian Yang–Mills connection (or Hermite–Einstein connection) is a Chern connection associated to an inner product on a holomorphic vector bundle over a Kähler manifold that satisfies an analogue of Einstein's equations: namely, the contraction of the curvature 2-form of the connection with the Kähler form is required to be a constant times the identity transformation. ... The Kobayashi–Hitchin correspondence proved by Donaldson, Uhlenbeck and Yau asserts that a holomorphic vector bundle over a compact Kähler manifold admits a Hermitian Yang–Mills connection if and only if it is slope polystable.”

**Sources:**

- S. K. Donaldson, Anti self-dual Yang–Mills connections over complex algebraic surfaces and stable vector bundles, Proc. LMS 50 (1985)
- K. Uhlenbeck and S.-T. Yau, On the existence of Hermitian-Yang-Mills connections in stable vector bundles, Comm. Pure Appl. Math. 39 (1986)

### Full Monge–Ampère mass prevents vacuous domination

**Remember:** Requiring nonpluripolar Monge–Ampère mass ∫ ωⁿ stops mass loss to poles so comparison u ≤ v a.e. forces u ≤ v.

*Rules out counterexamples.* Rank \#12450. MSC 32W20 (Complex Monge-Ampère operators), 32U15. arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a compact Kähler n-fold with form ω, an ω-plurisubharmonic potential is an upper semicontinuous function u with ω + ddᶜu ≥ 0. Its nonpluripolar Monge–Ampère measure is the increasing limit of (ω + ddᶜ max(u,−j))ⁿ restricted to {u &gt; −j}. The potential has full mass when this measure has the largest possible total mass, ∫ ωⁿ.

**Problem.** For full mass potentials u and v, if u ≤ v almost everywhere for the measure of v, then u ≤ v everywhere.

**How the definition helps.** Full mass stops the measure of v from losing mass to pole sets, so the test is not empty, and the comparison theorem applies. Our own counterexample is on projective space. Take v as the logarithm of the Fubini–Study norm of a hyperplane section, normalized so that ω + ddᶜv is integration over the hyperplane. Its nonpluripolar measure is zero, so u = 0 passes the empty test although u ≤ v fails.

**Paper or page:** [Generalized Monge-Ampère capacities](https://arxiv.org/abs/1402.2497). It says: “If u, v ∈ ℰ(X,ω) such that u ≤ v MA(v)-almost everywhere then u ≤ v on X.”

**Sources:**

- [Vincent Guedj and Ahmed Zeriahi, The weighted Monge–Ampère energy of quasiplurisubharmonic functions, Journal of Functional Analysis 250 (2007), 442–482](https://doi.org/10.1016/j.jfa.2007.04.018)

### Obstacle envelopes concentrate Monge–Ampère mass on contact sets

**Remember:** Taking the regularized supremum of θ-potentials below h forces its Monge–Ampère measure to vanish where u &lt; h.

*Makes the theorem clean to state or prove.* Rank \#12584. MSC 32W20 (Complex Monge-Ampère operators), 32U35. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A θ-potential on a compact Kähler manifold with form θ is a function that becomes plurisubharmonic after adding a local potential of θ. The envelope of a continuous function h is the upper semicontinuous regularization of the supremum of all θ-potentials lying below h.

**Problem.** The envelope’s Monge–Ampère measure, the top power of its corrected complex Hessian, assigns zero mass to the open set where the envelope lies below h.

**How the definition helps.** Where the envelope lies strictly below h, a small local increase would still stay below h, so the envelope is locally maximal there (our own explanation). The Bedford–Taylor characterization says a locally bounded maximal potential has zero Monge–Ampère measure.

**Paper or page:** [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339). It says: “Then Pθ(h) ≤ h outside a pluripolar set and ∫\_{ {Pθ(h)&lt;h} } (θ + ddᶜPθ(h))ⁿ = 0.”

**Sources:**

- [Monge-Ampère equations with prescribed singularities on compact Hermitian manifolds](https://arxiv.org/abs/2511.02339)

### Bounded test-function mass extends Monge–Ampère to Cegrell classes

**Remember:** Approximating u ≤ 0 by zero-boundary test functions of bounded mass defines a unique weak Monge–Ampère measure.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12751. MSC 32W20 (Complex Monge-Ampère operators), 32U10. arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded hyperconvex domain is one with a negative continuous plurisubharmonic exhaustion. On it, a test function is a bounded plurisubharmonic function with zero boundary values and finite total Monge–Ampère mass. Cegrell’s class consists of the nonpositive plurisubharmonic functions that are, near each point, decreasing limits of test functions with uniformly bounded mass.

**Problem.** For a function in Cegrell’s class, the approximating test functions define a unique local Monge–Ampère measure. Their measures converge to it when integrated against continuous functions supported on compact subsets of the neighborhood.

**How the definition helps.** The mass bound lets the measures of the approximations have a limit even where the function is −∞. In our own account, bounded mass gives weak limits along subsequences. Cegrell’s comparison estimates show that every allowed approximation gives the same limit.

**Paper or page:** [Singularity invariants of plurisubharmonic functions and complex spaces](https://arxiv.org/abs/2304.02238). It says: “is in the Cegrell’s class ℰ.”

**Sources:**

- [Urban Cegrell, The general definition of the complex Monge–Ampère operator, Annales de l’Institut Fourier 54 (2004), 159–179](https://archive.numdam.org/articles/10.5802/aif.2014/)

### Weak geodesics make Monge–Ampère energy affine

**Remember:** Lifting a path of Kähler potentials to a degenerate Monge–Ampère solution on X × annulus makes energy affine.

*True by definition.* Rank \#6335. MSC 32W20 (Complex Monge-Ampère operators). arXiv math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A weak geodesic on a compact Kähler n-manifold X with form ω is a rotation-invariant function U on X times an annulus. Its corrected Hessian ω + ddᶜU is nonnegative, and the top power (ω + ddᶜU)ⁿ⁺¹ is zero. The Monge–Ampère energy is the function of potentials u on X whose derivative in each direction h is ∫ h(ω + ddᶜu)ⁿ.

**Problem.** Along a continuous weak geodesic between bounded potentials, the Monge–Ampère energy is affine in the logarithm of the annulus radius.

**How the definition helps.** The complex Hessian of the energy along the annulus is the integral over X of (ω + ddᶜU)ⁿ⁺¹ (our own). A geodesic makes this measure zero, so the energy is harmonic on the annulus (our own). Rotation invariance then makes it affine in log radius (our own). The work lies in this Hessian formula for bounded continuous potentials.

**nLab:** [Kähler potential](https://ncatlab.org/nlab/show/K%C3%A4hler+potential). It says: “On a Kähler manifold the Kähler form ω can locally be written as ω = √−1 ∂∂̄K”

**Paper or page:** [Geometry and Topology of the space of plurisubharmonic functions](https://arxiv.org/abs/1703.05556). It says: “Let (Φₛ)₀≤ₛ≤₁ be a continuous geodesic. Then s ↦ E(Φₛ) is affine.”

**Sources:**

- [Robert Berman, Sébastien Boucksom, Vincent Guedj and Ahmed Zeriahi, A variational approach to complex Monge-Ampère equations](https://doi.org/10.1007/s10240-012-0046-6)

### Property P forces compactness of the ∂̄-Neumann inverse

**Remember:** Bounded weights with arbitrarily large q-Hessian curvature near the boundary force ∂̄-Neumann compactness.

*Makes the theorem clean to state or prove.* Rank \#13021. MSC 32W05 (∂̄ and ∂̄-Neumann operators). arXiv math.CV, math.AP. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The boundary of a domain in ℂⁿ has property P in degree q if the following holds for each M &gt; 0. Some smooth function near the boundary, valued in \[0,1\], has complex Hessian whose every sum of q eigenvalues is at least M on the boundary.

**Problem.** On a smooth bounded pseudoconvex domain in ℂⁿ, property P makes the ∂̄-Neumann inverse compact in degree q, for 1 ≤ q ≤ n. Pseudoconvexity means the boundary has nonnegative curvature along its complex tangents.

**How the definition helps.** Property P puts arbitrarily large curvature into a boundary estimate while keeping the weight bounded (our own). The weighted ∂̄ estimate gives a small boundary contribution, and interior regularity supplies a compact error (our own).

**Paper or page:** [The Levi q-core and Property (Pq)](https://arxiv.org/abs/2505.17693v1). It says: “and hence the ∂̄-Neumann operator N<sub>q</sub> is compact.”

**Sources:**

- [The Levi q-core and Property (Pq)](https://arxiv.org/abs/2505.17693v1)
