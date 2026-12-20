### Convolution theorems diagonalize translation-invariant integral equations

**Remember:** Fourier-transforming difference kernels turns u − k ∗ u = f into pointwise division û = f̂/(1 − k̂).

*True by definition.* Rank \#2079. MSC 45A05 (Linear integral equations), 42A85, 45E10. arXiv math.CA, math.FA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A translation-invariant linear integral equation on ℝ<sup>n</sup> has kernel K(x,y) = k(x − y), so its integral term is the convolution (k ∗ u)(x) = ∫ k(x − y)u(y) dy.

**Problem.** For k ∈ L<sup>1</sup>(ℝ<sup>n</sup>), the second-kind convolution equation u − k ∗ u = f has a unique L<sup>2</sup> (or L<sup>1</sup>, by Wiener's lemma) solution for every f precisely when 1 − k̂(ξ) never vanishes on ℝ<sup>n</sup>.

**How the definition helps.** The convolution theorem converts convolution with k into pointwise multiplication by k̂(ξ), diagonalizing the integral operator in one step (our own). Inverting I − k∗ reduces to dividing by the scalar multiplier 1 − k̂(ξ) and transforming back (our own).

**Wikipedia:** [Convolution theorem](https://en.wikipedia.org/wiki/Convolution_theorem). It says: “In mathematics, the convolution theorem states that under suitable conditions the Fourier transform of a convolution of two functions (or signals) is the product of their Fourier transforms.”

**Sources:**

- Elias M. Stein and Rami Shakarchi, Fourier Analysis (Princeton University Press, 2003)
- Walter Rudin, Functional Analysis (2nd ed., McGraw-Hill, 1991)

### Second-kind integral equations isolate the unknown

**Remember:** Keeping u outside the integral as u − λKu = f makes I − λK invertible for small λ, avoiding first-kind blowup.

*Rules out counterexamples.* Rank \#2782. MSC 45A05 (Linear integral equations). arXiv math.CA, math.FA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A linear integral equation of the second kind has the form u(x) − λ∫ K(x,y)u(y) dy = f(x), where the unknown u appears both outside and inside the integral. By contrast, a first-kind equation ∫ K(x,y)u(y) dy = f(x) keeps u solely under the integral sign.

**Problem.** For any bounded integral operator K on a Banach space, the second-kind equation (I − λK)u = f has a unique solution depending continuously on f whenever \|λ\| &lt; 1/‖K‖, whereas a compact first-kind operator of infinite rank never has a bounded inverse.

**How the definition helps.** Adding the identity term shifts the spectrum away from zero so I − λK is boundedly invertible for small λ and Fredholm whenever K is compact (our own). In a first-kind equation Ku = f, integration smooths oscillations to zero, so high-frequency perturbations of f blow up u (our own).

**Wikipedia:** [Integral equation](https://en.wikipedia.org/wiki/Integral_equation). It says: “An integral equation is called an integral equation of the first kind if the unknown function appears only under the integral sign.”

**Sources:**

- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)
- F. G. Tricomi, Integral Equations (Interscience, 1957)

### Cauchy's kernel compresses repeated integrals into one

**Remember:** Compressing n nested integrals into ∫ ((x − t)<sup>n−1</sup>/(n−1)!) f dt turns an n-th order ODE into one equation.

*True by definition.* Rank \#4882. MSC 45A05 (Linear integral equations), 45D05, 26A33. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Cauchy's repeated-integration kernel is C<sub>n</sub>(x,t) = (x − t)<sup>n−1</sup>/(n − 1)! for t ≤ x, so the n-fold antiderivative (J<sup>n</sup> f)(x) equals the single Volterra integral ∫<sub>a</sub><sup>x</sup> C<sub>n</sub>(x,t)f(t) dt.

**Problem.** Every n-th order linear initial-value ODE with continuous coefficients reduces to a single second-kind linear Volterra integral equation for y<sup>(n)</sup>, immediately yielding global existence and uniqueness.

**How the definition helps.** Differentiating ∫<sub>a</sub><sup>x</sup> ((x − t)<sup>n−1</sup>/(n − 1)!) f(t) dt lowers the exponent by one at each step and kills the boundary term until n differentiations recover f(x) (our own). Substituting y<sup>(k)</sup> = J<sup>n−k</sup>y<sup>(n)</sup> plus the initial Taylor polynomial collapses the entire ODE into one integral equation with a continuous kernel (our own).

**Wikipedia:** [Cauchy formula for repeated integration](https://en.wikipedia.org/wiki/Cauchy_formula_for_repeated_integration). It says: “The Cauchy formula for repeated integration, named after Augustin-Louis Cauchy, allows one to compress n antiderivatives of a function into a single integral.”

**Sources:**

- Augustin-Louis Cauchy, Résumé des leçons données à l'École royale polytechnique (1823)
- Gerald B. Folland, Real Analysis (2nd ed., Wiley, 1999)

### Grönwall's integral inequality bounds Volterra growth

**Remember:** Bounding u(t) ≤ α(t) + ∫<sub>a</sub><sup>t</sup> β(s)u(s) ds with β ≥ 0 yields exponential bounds and uniqueness in two lines.

*Makes the theorem clean to state or prove.* Rank \#1194. MSC 45D05 (Volterra integral equations), 34A40, 65L70. arXiv math.CA, math.NA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The integral form of Grönwall's inequality considers nonnegative continuous functions u, β and nondecreasing α on \[a,b\] satisfying u(t) ≤ α(t) + ∫<sub>a</sub><sup>t</sup> β(s)u(s) ds.

**Problem.** Every function satisfying this Volterra integral inequality obeys u(t) ≤ α(t) exp(∫<sub>a</sub><sup>t</sup> β(s) ds) on \[a,b\]; in particular, α = 0 forces u ≡ 0.

**How the definition helps.** Letting w(t) = ∫<sub>a</sub><sup>t</sup> β(s)u(s) ds gives w'(t) − β(t)w(t) ≤ α(t)β(t) because β ≥ 0 (our own). Multiplying by the integrating factor exp(−∫<sub>a</sub><sup>t</sup> β) turns the left side into an exact derivative, integrating directly to the exponential bound (our own). Applying it to \|u<sub>1</sub> − u<sub>2</sub>\| proves uniqueness of Lipschitz Volterra and ODE solutions immediately (our own).

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “Grönwall's inequality (also called Grönwall's lemma or the Grönwall–Bellman inequality) allows one to bound a function that is known to satisfy a certain differential or integral inequality by the solution of the corresponding differential or integral equation.”

**Sources:**

- T. H. Grönwall, Note on the derivatives with respect to a parameter of the solutions of a system of differential equations (1919)
- Richard Bellman, The stability of solutions of linear differential equations (1943)

### Picard–Lindelöf integral form trades derivatives for Volterra contractions

**Remember:** Rewriting y' = f(t,y) as y(t) = y<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> f(s,y(s)) ds drops derivatives so Picard iteration contracts.

*True by definition.* Rank \#1220. MSC 45D05 (Volterra integral equations), 34A12. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Picard integral operator attached to the initial-value problem y' = f(t,y), y(t<sub>0</sub>) = y<sub>0</sub> is the nonlinear Volterra operator (Ty)(t) = y<sub>0</sub> + ∫<sub>t<sub>0</sub></sub><sup>t</sup> f(s,y(s)) ds acting on continuous functions.

**Problem.** Whenever f is continuous in t and Lipschitz in y, the Picard–Lindelöf theorem guarantees a unique local C<sup>1</sup> solution, obtained as the uniform limit of the Picard iterates y<sub>n+1</sub> = T y<sub>n</sub>.

**How the definition helps.** Integration smooths functions instead of losing derivatives, mapping the complete space C(\[t<sub>0</sub> − δ, t<sub>0</sub> + δ\]) back into itself (our own). For small δ &lt; 1/L, the factor ∫<sub>t<sub>0</sub></sub><sup>t</sup> L ds ≤ Lδ makes T a strict contraction so Banach's fixed-point theorem finishes the proof in three lines (our own).

**Wikipedia:** [Picard–Lindelöf theorem](https://en.wikipedia.org/wiki/Picard%E2%80%93Lindel%C3%B6f_theorem). It says: “In mathematics, specifically the study of differential equations, the Picard–Lindelöf theorem gives a set of sufficient (but not necessary) conditions under which an initial value problem has a unique solution.”

**Sources:**

- Émile Picard, Mémoire sur la théorie des équations aux dérivées partielles et la méthode des approximations successives (1890)
- Gerald Teschl, Ordinary Differential Equations and Dynamical Systems (AMS, 2012)

### Laplace transforms algebraicize causal Volterra convolutions

**Remember:** Laplace-transforming causal convolution ∫<sub>0</sub><sup>t</sup> k(t − s)u(s) ds into k̂(s)û(s) solves Volterra algebraically.

*True by definition.* Rank \#1551. MSC 45D05 (Volterra integral equations), 44A10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The unilateral Laplace transform (ℒu)(s) = ∫<sub>0</sub><sup>∞</sup> e<sup>−st</sup> u(t) dt maps functions of exponential order on \[0,∞) to holomorphic functions on a right half-plane Re(s) &gt; σ<sub>0</sub>.

**Problem.** Any linear Volterra convolution equation u(t) − ∫<sub>0</sub><sup>t</sup> k(t − τ)u(τ) dτ = f(t) converts to (1 − k̂(s))û(s) = f̂(s), giving explicit closed-form solutions and resolvents r̂(s) = k̂(s)/(1 − k̂(s)).

**How the definition helps.** Because the exponential factor e<sup>−st</sup> splits multiplicatively as e<sup>−s(t−τ)</sup>e<sup>−sτ</sup>, Fubini's theorem turns the causal triangular integral into an ordinary product (our own). Singularities of (1 − k̂(s))<sup>−1</sup> immediately reveal exponential growth and oscillation modes (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “In mathematics, the Laplace transform, named after Pierre-Simon Laplace (), is an integral transform that converts a function of a real variable (usually ⁠t⁠, in the time domain) to a function of a complex variable s (in the complex-valued frequency domain, also known as s-domain or s-plane).”

**Sources:**

- Gustav Doetsch, Introduction to the Theory and Application of the Laplace Transformation (Springer, 1974)
- Gustaf Gripenberg, Stig-Olof Londen, and Olof Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)

### Integration reduces Volterra integro-ODEs to pure integrals

**Remember:** Integrating u' = f + ∫<sub>0</sub><sup>t</sup> K u ds once and swapping integrals yields a pure second-kind Volterra equation.

*True by definition.* Rank \#12426. MSC 45J05 (Integro-ordinary differential equations), 45D05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A linear first-order Volterra integro-differential equation is u'(t) = a(t)u(t) + g(t) + ∫<sub>0</sub><sup>t</sup> K(t,s)u(s) ds with initial value u(0) = u<sub>0</sub>.

**Problem.** For continuous a, g, and K on 0 ≤ s ≤ t ≤ T, the initial value problem has a unique continuously differentiable solution on \[0,T\].

**How the definition helps.** Integrating both sides from 0 to t and swapping the double integral over 0 ≤ s ≤ τ ≤ t by Fubini's theorem yields u(t) = u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> g + ∫<sub>0</sub><sup>t</sup> H(t,s)u(s) ds with H(t,s) = a(s) + ∫<sub>s</sub><sup>t</sup> K(τ,s) dτ (our own). This is a standard second-kind Volterra equation with continuous kernel, so existence, uniqueness, and C<sup>1</sup> regularity follow immediately (our own).

**Wikipedia:** [Integro-differential equation](https://en.wikipedia.org/wiki/Integro-differential_equation). It says: “In mathematics, an integro-differential equation is an equation that involves both integrals and derivatives of a function.”

**Sources:**

- T. A. Burton, Volterra Integral and Differential Equations (2nd ed., Elsevier, 2005)

### Hadamard's three criteria diagnose why first-kind integral equations blow up

**Remember:** Demanding existence, uniqueness, and stability exposes why compact first-kind equations Ku = f are ill-posed.

*True by definition.* Rank \#1603. MSC 45Q05 (Inverse problems for integral equations), 45A05, 65J20. arXiv math.NA, math.FA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A problem Ku = f between normed spaces is Hadamard well-posed if for every f a solution exists, is unique, and depends continuously on f; failure of any one condition defines an ill-posed problem.

**Problem.** Because any infinite-rank compact integral operator K maps orthogonal unit modes to zero (s<sub>n</sub> → 0), its inverse K<sup>−1</sup> is necessarily unbounded, so every infinite-dimensional first-kind Fredholm equation violates Hadamard stability and requires regularization.

**How the definition helps.** Isolating continuous data dependence alongside existence and uniqueness pinpoints the exact pathology of integral inversion (our own). Perturbing f by δ v<sub>n</sub> amplifies solution error by δ/s<sub>n</sub> → ∞, forcing any practical solver to trade bias against variance (our own).

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “In mathematics, the solution to a well-posed problem satisfies the following properties: It exists; It is unique; Its behavior changes continuously with the auxiliary conditions, such as initial or boundary values.”

**Sources:**

- Jacques Hadamard, Sur les problèmes aux dérivées partielles et leur signification physique (1902)
- Heinz W. Engl, Martin Hanke, and Andreas Neubauer, Regularization of Inverse Problems (Kluwer, 1996)

### Green's functions convert boundary problems to integrals

**Remember:** Solving L<sub>x</sub> G(x,s) = δ(x − s) with homogeneous boundary data turns Lu = f directly into u = ∫ G f.

*True by definition.* Rank \#1028. MSC 45A05 (Linear integral equations), 34B27, 47N20. arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Green's function G(x,s) for a linear differential operator L with homogeneous boundary conditions on a domain Ω is the impulse response solving L<sub>x</sub> G(x,s) = δ(x − s) and satisfying the boundary conditions in x.

**Problem.** Whenever G exists, the inhomogeneous boundary value problem Lu = f is solved by u(x) = ∫\_Ω G(x,s)f(s) ds, and a perturbed problem Lu − λqu = f becomes the second-kind Fredholm equation u(x) − λ∫\_Ω G(x,s)q(s)u(s) ds = ∫\_Ω G(x,s)f(s) ds.

**How the definition helps.** Applying L under the integral sign reproduces δ(x − s) and extracts f(x) while automatically preserving the boundary conditions (our own). This replaces an unbounded differential operator by a bounded (typically compact) integral operator whose spectral and perturbation theory is elementary (our own).

**Wikipedia:** [Green's function](https://en.wikipedia.org/wiki/Green%27s_function). It says: “This means that if L is a linear differential operator, then the Green's function G is the solution of the equation LG=δ, where δ is Dirac's delta function; the solution of the inhomogeneous problem Ly=f is the convolution, y=(G∗f).”

**Sources:**

- George Green, An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism (1828)
- Ivar Stakgold and Michael Holst, Green's Functions and Boundary Value Problems (3rd ed., Wiley, 2011)

### Neumann series invert small integral operators

**Remember:** Summing iterated operators ∑ (λK)<sup>n</sup> mirrors the geometric series, inverting I − λK whenever ‖λK‖ &lt; 1.

*True by definition.* Rank \#1393. MSC 45A05 (Linear integral equations), 45B05, 65R20. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Neumann series of a bounded linear operator T on a Banach space is the operator series ∑<sub>n=0</sub><sup>∞</sup> T<sup>n</sup>, where T<sup>0</sup> = I and T<sup>n</sup> acts via the n-fold iterated kernel K<sub>n</sub>(x,y) = ∫ K(x,z)K<sub>n−1</sub>(z,y) dz.

**Problem.** If ‖λK‖ &lt; 1, then ∑<sub>n=0</sub><sup>∞</sup> λ<sup>n</sup> K<sup>n</sup> converges in operator norm to (I − λK)<sup>−1</sup>, so u − λKu = f has the unique solution u = ∑<sub>n=0</sub><sup>∞</sup> λ<sup>n</sup> K<sup>n</sup> f for every f.

**How the definition helps.** The submultiplicative bound ‖(λK)<sup>n‖</sup> ≤ ‖λK‖<sup>n</sup> makes the partial sums Cauchy in the Banach algebra of bounded operators (our own). Multiplying the telescoping partial sum by I − λK leaves I − (λK)<sup>N+1</sup> → I, proving exact two-sided inversion (our own).

**Wikipedia:** [Neumann series](https://en.wikipedia.org/wiki/Neumann_series). It says: “A Neumann series is a mathematical series that sums k-times repeated applications of an operator T.”

**Sources:**

- Carl Neumann, Untersuchungen über das logarithmische und Newton'sche Potential (1877)
- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)

### Fundamental solutions convert constant-coefficient PDEs to convolutions

**Remember:** Solving LE = δ on ℝ<sup>n</sup> without boundary conditions turns Lu = f directly into the convolution integral u = E ∗ f.

*True by definition.* Rank \#1782. MSC 45A05 (Linear integral equations), 35E05, 46F10. arXiv math.AP, math.FA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A fundamental solution of a linear constant-coefficient differential operator L on ℝ<sup>n</sup> is a distribution E satisfying LE = δ<sub>0</sub> in the sense of distributions, with no boundary constraints imposed.

**Problem.** By the Malgrange–Ehrenpreis theorem, every nonzero constant-coefficient linear PDE operator has a fundamental solution E, and u = E ∗ f solves Lu = f for every compactly supported source f.

**How the definition helps.** Because L commutes with translation, L(E ∗ f) = (LE) ∗ f = δ<sub>0</sub> ∗ f = f holds by definition of distributional convolution (our own). Omitting boundary conditions lets the Fourier transform convert LE = δ<sub>0</sub> into polynomial division P(iξ)Ê(ξ) = 1 (our own).

**Wikipedia:** [Fundamental solution](https://en.wikipedia.org/wiki/Fundamental_solution). It says: “In mathematics, a fundamental solution for a linear partial differential operator L is a formulation in the language of distribution theory of the older idea of a Green's function (although unlike Green's functions, fundamental solutions do not address boundary conditions).”

**Sources:**

- Lars Hörmander, The Analysis of Linear Partial Differential Operators I (Springer, 1983)
- Lawrence C. Evans, Partial Differential Equations (2nd ed., AMS, 2010)

### Resolvent kernels invert linear integral equations uniformly

**Remember:** Defining the resolvent R by R − K = λKR solves (I − λK)u = f for every f at once as u = f + λRf.

*True by definition.* Rank \#4237. MSC 45A05 (Linear integral equations), 45B05. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a bounded integral operator K and scalar λ, the resolvent kernel R(x,y;λ) is the kernel of the operator R(λ) satisfying R − K = λKR = λRK, equivalently I + λR = (I − λK)<sup>−1</sup>.

**Problem.** Whenever the resolvent kernel R(x,y;λ) exists, the second-kind linear integral equation u − λKu = f has the unique solution u = f + λRf for every right-hand side f, and R satisfies the first resolvent identity R(λ) − R(μ) = (λ − μ)R(λ)R(μ).

**How the definition helps.** Multiplying I + λR by I − λK gives I + λ(R − K − λKR) = I directly from the defining resolvent equation (our own). Once R is built—by Neumann series for small λ or Fredholm quotients globally—every forcing term f is solved by a single integration (our own).

**Wikipedia:** [Resolvent formalism](https://en.wikipedia.org/wiki/Resolvent_formalism). It says: “The resolvent captures the spectral properties of an operator in the analytic structure of the functional.”

**Sources:**

- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)
- F. G. Tricomi, Integral Equations (Interscience, 1957)

### Adjoint kernels encode linear integral solvability by orthogonality

**Remember:** The adjoint kernel K\*(x,y) = conj(K(y,x)) makes (I − λK)u = f solvable iff f ⊥ ker(I − conj(λ)K\*).

*True by definition.* Rank \#6957. MSC 45A05 (Linear integral equations), 45B05, 47A05. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The adjoint (Hermitian transpose) of an integral operator (Ku)(x) = ∫ K(x,y)u(y) dy on L<sup>2</sup> is the integral operator (K\*v)(x) = ∫ conj(K(y,x))v(y) dy defined by ⟨Ku, v⟩ = ⟨u, K\*v⟩.

**Problem.** For any closed-range (in particular, Fredholm) linear integral operator T = I − λK, the equation Tu = f has a solution if and only if ⟨f, v⟩ = 0 for every solution v of the homogeneous adjoint equation T\*v = 0.

**How the definition helps.** The defining identity ⟨Tu, v⟩ = ⟨u, T\*v⟩ makes the orthogonal complement of the range equal to ker(T\*) by inspection (our own). Closed range then upgrades ker(T\*)<sup>⊥</sup> = cl(ran T) to exact solvability without constructing u explicitly (our own).

**Wikipedia:** [Hermitian adjoint](https://en.wikipedia.org/wiki/Hermitian_adjoint). It says: “In mathematics, specifically in operator theory, each linear operator A on an inner product space defines a Hermitian adjoint (or adjoint) operator A∗ on that space according to the rule ⟨Ax,y⟩=⟨x,A∗y⟩, where ⟨⋅,⋅⟩ is the inner product on the vector space.”

**Sources:**

- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)
- Peter D. Lax, Functional Analysis (Wiley, 2002)

### Born series expand scattering integral equations perturbatively

**Remember:** Iterating ψ = ψ<sub>0</sub> + G<sub>0</sub> Vψ in powers of G<sub>0</sub> V solves weak-potential scattering order by order as ∑ (G<sub>0</sub> V)<sup>n</sup> ψ<sub>0</sub>.

*True by definition.* Rank \#8989. MSC 45A05 (Linear integral equations), 81U05. arXiv math-ph, math.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given the free Green's integral operator G<sub>0</sub> and interaction potential V, the Born series is the Neumann expansion ψ = ∑<sub>n=0</sub><sup>∞</sup> (G<sub>0</sub> V)<sup>n</sup> ψ<sub>0</sub> of the scattering integral equation ψ = ψ<sub>0</sub> + G<sub>0</sub> Vψ.

**Problem.** Whenever the spectral radius of G<sub>0</sub> V is strictly less than 1 (weak potential or high energy), the Born series converges to the exact scattered wave, and its first-order truncation gives the Born scattering amplitude directly as a Fourier transform of V.

**How the definition helps.** Casting the Schrödinger equation as a second-kind integral equation isolates the free wave ψ<sub>0</sub> and turns multiple scattering into powers of the compact operator G<sub>0</sub> V (our own). Convergence reduces to bounding the operator norm of G<sub>0</sub> V in a weighted space (our own).

**Wikipedia:** [Born series](https://en.wikipedia.org/wiki/Born_series). It says: “The Born series is the expansion of different scattering quantities in quantum scattering theory in the powers of the interaction potential V (more precisely in powers of G0V, where G0 is the free particle Green's operator).”

**Sources:**

- Max Born, Quantenmechanik der Stoßvorgänge (1926)
- Michael Reed and Barry Simon, Methods of Modern Mathematical Physics III: Scattering Theory (Academic Press, 1979)

### Degenerate kernels reduce integral equations to matrices

**Remember:** Splitting K = F + S into finite-rank F and small remainder ‖λS‖ &lt; 1 reduces (I − λK)u = f to an r × r matrix.

*True by definition.* Rank \#11307. MSC 45A05 (Linear integral equations), 45B05. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A degenerate (separable) kernel has finite rank K(x,y) = ∑<sub>j=1</sub><sup>r</sup> a<sub>j</sub>(x)b<sub>j</sub>(y). In Erhard Schmidt's splitting, a compact kernel is decomposed as K = F + S with F degenerate and ‖λS‖ &lt; 1.

**Problem.** For any degenerate kernel of rank r, solving u − λKu = f is equivalent to solving an r × r matrix system; via Schmidt's splitting, any compact integral equation reduces to that finite-dimensional case.

**How the definition helps.** For degenerate K, Ku lies in span{a<sub>1</sub>,…,a<sub>r</sub>}, so substituting u = f + λ∑ c<sub>j</sub> a<sub>j</sub> turns the integral equation into r linear equations for c<sub>j</sub> = ∫ b<sub>j</sub> u (our own). When K = F + S with ‖λS‖ &lt; 1, inverting I − λS by Neumann series leaves (I − λ(I − λS)<sup>−1</sup>F)u = (I − λS)<sup>−1</sup>f, which has rank at most r (our own).

**Wikipedia:** [Fredholm integral equation](https://en.wikipedia.org/wiki/Fredholm_integral_equation). It says: “A Fredholm equation is an integral equation in which the term containing the kernel function (defined below) has constants as integration limits.”

**Sources:**

- Erhard Schmidt, Auflösung der allgemeinen linearen Integralgleichung (1907)
- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)

### Compactness delivers the Fredholm alternative

**Remember:** For compact K, I − λK behaves like a square matrix: uniqueness of u − λKu = 0 forces existence for every f.

*Rules out counterexamples.* Rank \#779. MSC 45B05 (Fredholm integral equations), 47B07. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear integral operator K on a Banach space is compact if it sends every bounded set into a precompact set (every bounded sequence has a convergent image subsequence).

**Problem.** For a compact operator K and nonzero scalar λ, either u − λKu = f has a unique solution for every f, or the homogeneous equation u − λKu = 0 has a finite-dimensional nonzero solution space (and f is solvable iff f ⊥ ker(I − λ\*K\*)).

**How the definition helps.** Compactness ensures ker(I − λK) is finite-dimensional, ran(I − λK) is closed, and ascending kernels stabilize, mimicking square matrices (our own). Without compactness, even simple shift or multiplication operators can be injective without being surjective (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative). It says: “The Fredholm alternative is the statement that, for every non-zero fixed complex number λ∈ℂ, either the first equation has a non-trivial solution, or the second equation has a solution for all f(x).”

**Sources:**

- Ivar Fredholm, Sur une classe d'équations fonctionnelles (1903)
- Frigyes Riesz, Über lineare Funktionalgleichungen (1918)

### Sturm–Liouville Green's kernels yield discrete orthogonal eigenbases

**Remember:** Inverting Sturm–Liouville by its symmetric Green's kernel turns the ODE eigenproblem into a compact one.

*True by definition.* Rank \#2280. MSC 45C05 (Eigenvalue problems for integral equations), 34B24, 45A05. arXiv math.CA, math.SP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A regular Sturm–Liouville problem −(p(x)u')' + q(x)u = λw(x)u with separated self-adjoint boundary conditions on \[a,b\] is inverted by a real symmetric continuous Green's function G(x,y) into u(x) = λ ∫<sub>a</sub><sup>b</sup> G(x,y)w(y)u(y) dy.

**Problem.** Every regular Sturm–Liouville problem has a countably infinite sequence of real, simple eigenvalues λ<sub>1</sub> &lt; λ<sub>2</sub> &lt; … → ∞ whose eigenfunctions form a complete orthonormal basis of L<sup>2</sup>(\[a,b\], w dx).

**How the definition helps.** Replacing the unbounded differential operator by the compact symmetric Hilbert–Schmidt kernel G(x,y)√(w(x)w(y)) lets the Hilbert–Schmidt spectral theorem apply immediately (our own). Reciprocal eigenvalues μ<sub>n</sub> = 1/λ<sub>n</sub> → 0 force λ<sub>n</sub> → ∞ with zero effort (our own).

**Wikipedia:** [Sturm–Liouville theory](https://en.wikipedia.org/wiki/Sturm%E2%80%93Liouville_theory). It says: “In particular, for a "regular" Sturm–Liouville problem, it can be shown that there are an infinite number of eigenvalues each with a unique eigenfunction, and that these eigenfunctions form an orthonormal basis of a certain Hilbert space of functions.”

**Sources:**

- Earl A. Coddington and Norman Levinson, Theory of Ordinary Differential Equations (McGraw-Hill, 1955)
- Richard Courant and David Hilbert, Methods of Mathematical Physics I (Interscience, 1953)

### Compactness forces integral spectra to be discrete outside zero

**Remember:** Compactness forces every nonzero spectral point of K to be an isolated finite-multiplicity eigenvalue.

*True by definition.* Rank \#2335. MSC 45C05 (Eigenvalue problems for integral equations), 47A10, 47B07. arXiv math.FA, math.SP. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear operator K on a Banach space is compact if it sends the unit ball into a relatively compact set; the Riesz–Schauder spectrum classifies every λ ≠ 0 in σ(K) via the Fredholm properties of K − λI.

**Problem.** For any compact integral operator K (even non-self-adjoint), σ(K) \\ {0} is at most countable, consists solely of eigenvalues of finite algebraic multiplicity, and can accumulate only at 0.

**How the definition helps.** If an infinite sequence of distinct eigenvalues λ<sub>n</sub> stayed bounded away from 0, Riesz's lemma would produce bounded unit vectors whose K-images stay separated by \|λ<sub>n</sub>\|/2, contradicting compactness (our own). Thus infinite-dimensional compact kernels behave spectrally like finite matrices away from zero (our own).

**Wikipedia:** [Spectral theory of compact operators](https://en.wikipedia.org/wiki/Spectral_theory_of_compact_operators). It says: “In functional analysis, compact operators are linear operators on Banach spaces that map bounded sets to relatively compact sets.”

**Sources:**

- Frigyes Riesz, Über lineare Funktionalgleichungen (Acta Math., 1918)
- John B. Conway, A Course in Functional Analysis (2nd ed., Springer, 1990)

### Self-adjoint kernels yield orthonormal eigenbases

**Remember:** Hermitian symmetry K(x,y) = conj(K(y,x)) makes eigenvalues real and expands every Tu in orthonormal eigenfunctions.

*True by definition.* Rank \#3509. MSC 45C05 (Eigenvalue problems for integral equations), 45P05. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A square-integrable kernel K is Hermitian (symmetric when real) if K(x,y) = conj(K(y,x)) almost everywhere, making its compact integral operator T self-adjoint: ⟨Tu, v⟩ = ⟨u, Tv⟩.

**Problem.** By the Hilbert–Schmidt theorem, T has real eigenvalues λ<sub>n</sub> → 0 and an orthonormal sequence of eigenfunctions φ<sub>n</sub> spanning its range, so Tu = ∑ λ<sub>n</sub> ⟨u, φ<sub>n</sub>⟩ φ<sub>n</sub> for every u ∈ L².

**How the definition helps.** Self-adjointness forces eigenvalues to be real, distinct eigenspaces to be orthogonal, and the orthogonal complement of any eigenspace to remain T-invariant (our own). Compactness guarantees the norm ‖T‖ is attained by an eigenfunction, so peeling off eigenspaces exhausts the entire range (our own).

**Wikipedia:** [Hilbert–Schmidt theorem](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_theorem). It says: “Let (H,⟨⋅,⋅⟩) be a real or complex Hilbert space and let A:H→H be a bounded, compact, self-adjoint operator. Then there is a sequence of non-zero real eigenvalues λ1,λ2,…,λN with N equal to the rank of A, such that \|λi\| is monotonically non-increasing”

**Sources:**

- David Hilbert, Grundzüge einer allgemeinen Theorie der linearen Integralgleichungen (1912)
- Erhard Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen (1907)

### Generalized eigenspaces tame defective non-symmetric integral kernels

**Remember:** Using ker(K − λI)<sup>m</sup> stabilizes at finite Riesz ascent, isolating Jordan blocks of non-symmetric kernels.

*True by definition.* Rank \#9047. MSC 45C05 (Eigenvalue problems for integral equations), 45B05, 47A10. arXiv math.FA, math.SP. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A generalized eigenfunction (root vector) of an integral operator K for eigenvalue λ ≠ 0 is a nonzero vector u satisfying (K − λI)<sup>m</sup> u = 0 for some integer m ≥ 1; the smallest m where ker(K − λI)<sup>m</sup> stops growing is the Riesz ascent.

**Problem.** For every compact integral operator K and every λ ≠ 0, both the ascent and descent of K − λI are finite and equal, giving the canonical invariant splitting X = ker(K − λI)<sup>m</sup> ⊕ ran(K − λI)<sup>m</sup> with a finite-dimensional root subspace.

**How the definition helps.** Allowing higher powers of K − λI rescues the spectral decomposition when non-symmetric kernels lack enough ordinary eigenfunctions (our own). Compactness forbids infinite strictly ascending kernel chains, locking each nonzero eigenvalue to a finite Jordan structure (our own).

**Wikipedia:** [Generalized eigenvector](https://en.wikipedia.org/wiki/Generalized_eigenvector). It says: “A generalized eigenvector xi corresponding to λi, together with the matrix (A−λiI) generate a Jordan chain of linearly independent generalized eigenvectors which form a basis for an invariant subspace of V.”

**Sources:**

- Angus E. Taylor and David C. Lay, Introduction to Functional Analysis (2nd ed., Wiley, 1980)
- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)

### Volterra limits force uniqueness at every coupling

**Remember:** Integrating only over past times s ≤ t bounds V<sup>n</sup> by (MT)<sup>n</sup>/n!, making u = f + λVu unique for every λ.

*Rules out counterexamples.* Rank \#1824. MSC 45D05 (Volterra integral equations). arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A linear Volterra equation of the second kind on \[0,T\] is u(t) = f(t) + λ∫₀ᵗ K(t,s)u(s) ds. The integral at time t uses only past times s ≤ t.

**Problem.** Assume f is continuous on \[0,T\] and K is continuous for 0 ≤ s ≤ t ≤ T. Then for each scalar λ the Volterra equation has exactly one continuous solution.

**How the definition helps.** The nth power of the integral operator V integrates over ordered times s₁ ≤ … ≤ sₙ ≤ t, because each integral uses only past times (our own). So Vⁿ is bounded by (MT)ⁿ/n!, with M the maximum of \|K\| (our own). This factorial bound makes ∑ λⁿVⁿ converge for every λ, and its sum inverts I − λV (our own). For contrast, the fixed-limit equation u(x) − ∫₀¹ u(y) dy = 0 has every constant as a solution (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “A linear Volterra equation of the second kind is x(t) = f(t) + ∫ₐᵗ K(t,s)x(s) ds.”

**Paper or page:** [The Non-zonal Rossby-Haurwitz Solutions of the 2D Euler Equations on a Rotating Ellipsoid](https://arxiv.org/abs/2310.17854v1). It says: “Then the unique solution g ∈ C(\[−π/2, 0\]) of the Volterra integral equation”

**Sources:** none listed.

### Volterra–Stieltjes integrals unify continuous equations and recurrences

**Remember:** Replacing ds by dα(s) of bounded variation unifies Volterra equations, discrete recursions, and jumps.

*True by definition.* Rank \#7919. MSC 45D05 (Volterra integral equations), 26A42, 39A10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A linear Volterra–Stieltjes integral equation takes the form u(t) = f(t) + ∫<sub>0</sub><sup>t</sup> K(t,s) u(s) dα(s), where the integrator α has bounded variation and the integral is taken in the Riemann–Stieltjes or Lebesgue–Stieltjes sense.

**Problem.** Existence, uniqueness, and resolvent representation hold in a single unified framework covering smooth Volterra equations (α(s) = s), discrete difference equations (step-function α), and impulsive systems simultaneously.

**How the definition helps.** Allowing point-mass jumps in the bounded-variation integrator α puts sums and integrals on the exact same footing (our own). Estimates depend only on total variation V<sub>a</sub><sup>b</sup>(α), so contraction and Grönwall arguments require no separate discrete proofs (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “In mathematics, the Riemann–Stieltjes integral is a generalization of the Riemann integral, named after Bernhard Riemann and Thomas Joannes Stieltjes.”

**Sources:**

- Štefan Schwabik, Generalized Ordinary Differential Equations (World Scientific, 1992)
- Gustaf Gripenberg, Stig-Olof Londen, and Olof Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)

### Bihari–LaSalle inequalities bound nonlinear Volterra growth sharply

**Remember:** Transforming u ≤ c + ∫ f w(u) via G(x) = ∫ dx/w(x) separates variables to give u ≤ G<sup>−1</sup>(G(c) + ∫ f).

*Makes the theorem clean to state or prove.* Rank \#9102. MSC 45D05 (Volterra integral equations), 45G10, 34A40. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For nonnegative continuous u, f and nondecreasing w &gt; 0 on (0,∞) satisfying u(t) ≤ c + ∫<sub>0</sub><sup>t</sup> f(s)w(u(s)) ds, the Bihari–LaSalle transformation introduces the antiderivative G(x) = ∫<sub>x<sub>0</sub></sub><sup>x</sup> dy/w(y).

**Problem.** Every solution obeys u(t) ≤ G<sup>−1</sup>(G(c) + ∫<sub>0</sub><sup>t</sup> f(s) ds) while the argument stays in the domain of G<sup>−1</sup>; when ∫<sub>0</sub><sup>+</sup> dy/w(y) = ∞, c = 0 forces u ≡ 0 (Osgood uniqueness).

**How the definition helps.** Setting v(t) = c + ∫<sub>0</sub><sup>t</sup> f(s)w(u(s)) ds gives v'(t) = f(t)w(u(t)) ≤ f(t)w(v(t)) by monotonicity of w (our own). Dividing by w(v) makes the left side the exact derivative of G(v(t)), integrating directly to the sharp nonlinear bound (our own).

**Wikipedia:** [Bihari–LaSalle inequality](https://en.wikipedia.org/wiki/Bihari%E2%80%93LaSalle_inequality). It says: “It is the following nonlinear generalization of Grönwall's lemma.”

**Sources:**

- Imre Bihari, A generalization of a lemma of Bellman and its application to uniqueness problems of differential equations (Acta Math. Acad. Sci. Hung., 1956)
- B. G. Pachpatte, Inequalities for Differential and Integral Equations (Academic Press, 1998)

### Nonvanishing diagonals convert first-kind Volterra equations

**Remember:** When K(t,t) ≠ 0 and f(a) = 0, differentiating ∫<sub>a</sub><sup>t</sup> K(t,s)u(s) ds = f(t) yields a unique second-kind equation.

*Rules out counterexamples.* Rank \#12128. MSC 45D05 (Volterra integral equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear Volterra equation of the first kind ∫<sub>a</sub><sup>t</sup> K(t,s)u(s) ds = f(t) has a nonvanishing diagonal if K(t,t) ≠ 0 for all t ∈ \[a,b\], with compatible initial data f(a) = 0.

**Problem.** If K, ∂K/∂t, and f' are continuous, f(a) = 0, and K(t,t) ≠ 0 on \[a,b\], then the first-kind Volterra equation has a unique continuous solution u on \[a,b\].

**How the definition helps.** Differentiating via the Leibniz integral rule pulls u(t) outside as K(t,t)u(t) + ∫<sub>a</sub><sup>t</sup> K<sub>t</sub>(t,s)u(s) ds = f'(t) (our own). Dividing by the nonzero diagonal K(t,t) produces a standard second-kind Volterra equation whose solution is unique, whereas if K(t,t) vanishes everywhere one must differentiate further or lose uniqueness (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “A linear Volterra equation of the first kind is f(t)=∫atK(t,s)x(s)ds where f(t) is a given function and x(t) is to be determined.”

**Sources:**

- Hermann Brunner, Volterra Integral Equations: An Introduction to Theory and Applications (Cambridge University Press, 2017)

### Sokhotski–Plemelj jumps turn singular integrals into boundary values

**Remember:** Lifting φ to Cauchy integral Φ(z) gives φ = Φ\_+ − Φ\_− and Sφ = Φ\_+ + Φ\_−, algebraicizing singular equations.

*True by definition.* Rank \#2384. MSC 45E05 (Integral equations with kernels of Cauchy type), 30E25. arXiv math.CV, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a Hölder density φ on an oriented smooth contour Γ, the sectionally holomorphic Cauchy-type integral is Φ(z) = (1/(2πi))∫\_Γ φ(t)/(t − z) dt for z ∉ Γ, with interior and exterior boundary limits Φ\_+(x) and Φ\_−(x).

**Problem.** The Sokhotski–Plemelj formulas give Φ\_+(x) − Φ\_−(x) = φ(x) and Φ\_+(x) + Φ\_−(x) = (Sφ)(x), turning every dominant Cauchy singular integral equation aφ + bSφ = f into the Riemann–Hilbert jump problem (a + b)Φ\_+ − (a − b)Φ\_− = f.

**How the definition helps.** Deforming the contour around x by a small semicircle of radius ε picks up ±(1/2)φ(x) from the residue while the remainder approaches the principal value (1/2)Sφ (our own). Substituting Φ\_+ ± Φ\_− replaces the nonlocal singular operator S by pure algebraic multiplication on holomorphic functions (our own).

**Wikipedia:** [Sokhotski–Plemelj theorem](https://en.wikipedia.org/wiki/Sokhotski%E2%80%93Plemelj_theorem). It says: “The Sokhotski–Plemelj formulas relate the limiting boundary values of these two analytic functions at a point z on C and the Cauchy principal value 𝒫 of the integral”

**Sources:**

- Josip Plemelj, Ein Ergänzungssatz zur Cauchyschen Integraldarstellung analytischer Funktionen (1908)
- N. I. Muskhelishvili, Singular Integral Equations (2nd ed., Noordhoff, 1953)

### Riemann–Liouville integrals form a fractional semigroup

**Remember:** Defining I<sup>α</sup> f(x) = (1/Γ(α))∫<sub>a</sub><sup>x</sup> (x−t)<sup>α−1</sup>f(t) dt gives I<sup>α</sup> I<sup>β</sup> = I<sup>α+β</sup>, inverting Abel's equation directly.

*True by definition.* Rank \#5112. MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 26A33. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For α &gt; 0 and locally integrable f on \[a,b\], the Riemann–Liouville fractional integral is (I<sup>α</sup> f)(x) = (1/Γ(α))∫<sub>a</sub><sup>x</sup> (x − t)<sup>α−1</sup>f(t) dt, extending Cauchy's n-fold repeated integration formula to real α &gt; 0.

**Problem.** The fractional integrals satisfy the semigroup law I<sup>α</sup>(I<sup>β</sup> f) = I<sup>α+β</sup>f for all α, β &gt; 0. Consequently, Abel's singular integral equation I<sup>α</sup> u = f (0 &lt; α &lt; 1) has the explicit solution u = (d/dx) I<sup>1−α</sup> f.

**How the definition helps.** Swapping integrals via Fubini's theorem produces the Euler beta integral B(α,β) = Γ(α)Γ(β)/Γ(α+β), canceling the gamma prefactors to yield I<sup>α+β</sup> immediately (our own). Choosing β = 1 − α turns I<sup>α</sup> u = f into the ordinary antiderivative I<sup>1</sup> u = I<sup>1−α</sup>f, which one differentiation solves (our own).

**Wikipedia:** [Riemann–Liouville integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Liouville_integral). It says: “The integral is a manner of generalization of the repeated antiderivative of f in the sense that for positive integer values of α, Iα f is an iterated antiderivative of f of order α.”

**Sources:**

- Niels Henrik Abel, Auflösung einer mechanischen Aufgabe (1826)
- S. G. Samko, A. A. Kilbas, O. I. Marichev, Fractional Integrals and Derivatives (Gordon and Breach, 1993)

### Hölder continuity makes Cauchy principal values exist

**Remember:** Requiring \|φ(t) − φ(x)\| ≤ C\|t − x\|<sup>α</sup> weakens 1/(t − x) to an integrable singularity, making Cauchy p.v. exist.

*Rules out counterexamples.* Rank \#7978. MSC 45E05 (Integral equations with kernels of Cauchy type), 30E20. arXiv math.CA, math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A density φ on a smooth contour Γ satisfies an α-Hölder condition (0 &lt; α ≤ 1) if \|φ(t) − φ(x)\| ≤ C\|t − x\|<sup>α</sup> for all t, x ∈ Γ.

**Problem.** For every α-Hölder continuous density φ on a closed smooth contour Γ (0 &lt; α &lt; 1), the Cauchy principal value (Sφ)(x) = (1/πi) p.v. ∫\_Γ φ(t)/(t − x) dt exists everywhere and is again α-Hölder continuous (Plemelj–Privalov theorem).

**How the definition helps.** Splitting φ(t)/(t − x) = (φ(t) − φ(x))/(t − x) + φ(x)/(t − x) makes the first term bounded by C\|t − x\|<sup>α−1</sup>, which is absolutely integrable, while the second has an exact elementary principal value (our own). Mere continuity fails to keep the principal value finite or continuous (our own).

**Wikipedia:** [Hölder condition](https://en.wikipedia.org/wiki/H%C3%B6lder_condition). It says: “we say that a function satisfies a Hölder condition, or is α-Hölder continuous or simply Hölder continuous, if for a real or complex-valued function f on d-dimensional Euclidean space, when there are real constants C≥0, α&gt;0, such that \|f(x)−f(y)\|≤C‖x−y‖α for all x,y∈Ω.”

**Sources:**

- N. I. Muskhelishvili, Singular Integral Equations (2nd ed., Noordhoff, 1953)

### Hankel transforms reduce axisymmetric dual integral equations to Abel form

**Remember:** Expanding axisymmetric mixed data in Bessel kernels J\_ν(kr) reduces disk and crack dual equations to Abel.

*True by definition.* Rank \#9771. MSC 45F10 (Dual, triple, etc., integral and series equations), 44A15, 45E10. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The order-ν Hankel transform (ℋ\_ν f)(k) = ∫<sub>0</sub><sup>∞</sup> f(r) J\_ν(kr) r dr pairs radial functions on (0,∞) with Bessel kernels; a dual integral equation prescribes ∫<sub>0</sub><sup>∞</sup> k<sup>α</sup> A(k) J\_ν(kr) dk on 0 &lt; r &lt; 1 and ∫<sub>0</sub><sup>∞</sup> A(k) J\_ν(kr) dk = 0 on r &gt; 1.

**Problem.** Because ℋ\_ν is self-inverse (ℋ\_ν<sup>2</sup> = I) and Weber–Schafheitlin integrals vanish on one half-axis, axisymmetric mixed boundary problems (electrified circular disk, penny-shaped crack) reduce to a single closed-form Abel inversion.

**How the definition helps.** Representing the unknown spectral density A(k) via a finite cosine or fractional integral over \[0,1\] automatically satisfies the outer condition on r &gt; 1 by discontinuous Bessel integrals (our own). The inner condition on 0 &lt; r &lt; 1 then collapses to a scalar Abel integral equation (our own).

**Wikipedia:** [Hankel transform](https://en.wikipedia.org/wiki/Hankel_transform). It says: “In mathematics, the Hankel transform expresses any given function f(r) as the weighted sum of an infinite number of Bessel functions of the first kind Jν(kr).”

**Sources:**

- Ian N. Sneddon, Mixed Boundary Value Problems in Potential Theory (North-Holland, 1966)
- E. C. Titchmarsh, Introduction to the Theory of Fourier Integrals (Oxford University Press, 1948)

### Matrix kernels lift scalar Fredholm theory to systems

**Remember:** Packing n coupled integral equations into one matrix-kernel operator on L²(\[a,b\], ℂ<sup>n</sup>) lifts Fredholm theory.

*True by definition.* Rank \#13340. MSC 45F05 (Systems of nonsingular linear integral equations), 45B05. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A system of n linear integral equations u<sub>i</sub>(x) − λ∑<sub>j</sub> ∫a<sup>b</sup> K{ij}(x,y)u<sub>j</sub>(y) dy = f<sub>i</sub>(x) is written as u − λKu = f with matrix kernel K(x,y) ∈ ℂ<sup>n×n</sup> on L²(\[a,b\], ℂ<sup>n</sup>), or equivalently as one scalar equation on n disjoint copies of \[a,b\].

**Problem.** If every entry K<sub>ij</sub> is square-integrable on \[a,b\]², then the coupled system obeys the exact Fredholm alternative, with adjoint kernel K\*(x,y) = K(y,x)<sup>H</sup>.

**How the definition helps.** Gluing the n intervals end-to-end turns the vector unknown into a single scalar function on a measure space of total length n(b − a) and K into one L² scalar kernel (our own). Hence compactness, Neumann series, and solvability orthogonality require no separate proof for systems (our own).

**Wikipedia:** [Fredholm theory](https://en.wikipedia.org/wiki/Fredholm_theory). It says: “In a broader sense, the abstract structure of Fredholm's theory is given in terms of the spectral theory of Fredholm operators and Fredholm kernels on Hilbert space.”

**Sources:**

- S. G. Mikhlin, Linear Integral Equations (Hindustan Publishing, 1960)

### Contraction mappings solve nonlinear integral equations

**Remember:** A map with d(Tu,Tv) ≤ q d(u,v) (q &lt; 1) on a complete space makes Picard iteration converge geometrically to a root.

*True by definition.* Rank \#3566. MSC 45G10 (Other nonlinear integral equations), 47H10. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A self-map T on a complete metric space (X, d) is a contraction if there exists 0 ≤ q &lt; 1 with d(Tu, Tv) ≤ q d(u, v) for all u, v ∈ X; for a nonlinear integral operator Tu(x) = f(x) + λ∫ K(x,y,u(y)) dy, Lipschitz growth in u gives q = \|λ\|L\|Ω\|.

**Problem.** Whenever q &lt; 1, the nonlinear integral equation u = Tu has a unique solution u\* in X, and Picard iterates u<sub>n+1</sub> = T(u<sub>n</sub>) converge to u\* with error bound d(u<sub>n</sub>, u\*) ≤ q<sup>n</sup> d(u<sub>1</sub>, u<sub>0</sub>)/(1 − q).

**How the definition helps.** The contraction ratio shrinks successive step lengths geometrically so {u<sub>n</sub>} is Cauchy; completeness produces a limit u\*, and continuity passes the limit through u<sub>n+1</sub> = T(u<sub>n</sub>) (our own). Uniqueness follows in one line from d(u,v) = d(Tu,Tv) ≤ q d(u,v) (our own).

**Wikipedia:** [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem). It says: “it guarantees the existence and uniqueness of fixed points of certain self-maps of metric spaces and provides a constructive method to find those fixed points. It can be understood as an abstract formulation of Picard's method of successive approximations.”

**Sources:**

- Stefan Banach, Sur les opérations dans les ensembles abstraits et leur application aux équations intégrales (1922)

### Banach implicit function theorems perturb nonlinear integral systems smoothly

**Remember:** Invertibility of Fréchet derivative I − D<sub>u</sub> K(u<sub>0</sub>, λ<sub>0</sub>) guarantees a unique smooth solution branch u(λ).

*True by definition.* Rank \#4286. MSC 45G15 (Systems of nonlinear integral equations), 45G10, 47J07. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a C<sup>1</sup> parameter-dependent system of nonlinear integral equations F(u, λ) = u − K(u, λ) = 0 on a Banach space, a solution (u<sub>0</sub>, λ<sub>0</sub>) is regular if the Fréchet derivative D<sub>u</sub> F(u<sub>0</sub>, λ<sub>0</sub>) = I − D<sub>u</sub> K(u<sub>0</sub>, λ<sub>0</sub>) is boundedly invertible.

**Problem.** Whenever D<sub>u</sub> F(u<sub>0</sub>, λ<sub>0</sub>) is invertible, there exists a unique locally defined C<sup>1</sup> solution branch u(λ) near λ<sub>0</sub>, justified by Newton–Kantorovich iteration.

**How the definition helps.** Rewriting F(u, λ) = 0 as the fixed-point map G\_λ(u) = u − D<sub>u</sub> F(u<sub>0</sub>, λ<sub>0</sub>)<sup>−1</sup> F(u, λ) forces D<sub>u</sub> G\_λ(u<sub>0</sub>) = 0 (our own). Continuity of the derivative then makes G\_λ a strict contraction on a small ball around u<sub>0</sub> for every λ near λ<sub>0</sub> (our own).

**Wikipedia:** [Implicit function theorem](https://en.wikipedia.org/wiki/Implicit_function_theorem). It says: “It is not always possible to solve the equation F(x,y)=0 for y algebraically, and the implicit function theorem gives analytic conditions under which there exists a function f whose graph belongs to the given curve”

**Sources:**

- Eberhard Zeidler, Nonlinear Functional Analysis and Its Applications I (Springer, 1986)
- Klaus Deimling, Nonlinear Functional Analysis (Springer, 1985)

### Monotone iteration traps nonlinear integral systems between ordered bounds

**Remember:** Sub- and supersolutions α ≤ Tα, Tβ ≤ β for monotone integral systems trap minimal and maximal solutions.

*True by definition.* Rank \#8038. MSC 45G15 (Systems of nonlinear integral equations), 45G10, 45M20. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an isotone (order-preserving) nonlinear integral system T on a function lattice, a subsolution α satisfies α ≤ Tα and a supersolution β satisfies Tβ ≤ β with α ≤ β.

**Problem.** By Knaster–Tarski (or monotone convergence for continuous integral operators), iterating u<sub>n+1</sub> = T u<sub>n</sub> from α and β yields minimal and maximal solutions inside the order interval \[α, β\] without any Lipschitz or contraction bound.

**How the definition helps.** Order preservation maps the complete order interval \[α, β\] into itself and forces the sequences T<sup>n</sup> α ↑ and T<sup>n</sup> β ↓ to be monotone and bounded (our own). Pointwise monotone limits then pass directly under the integral by monotone convergence (our own).

**Wikipedia:** [Knaster–Tarski theorem](https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem). It says: “Let (L, ≤) be a complete lattice and let f : L → L be an order-preserving (monotonic) function with respect to ≤. Then the set of fixed points of f in L forms a complete lattice under ≤.”

**Sources:**

- Herbert Amann, Fixed point equations and nonlinear eigenvalue problems in ordered Banach spaces (SIAM Rev., 1976)
- Dajun Guo and V. Lakshmikantham, Nonlinear Problems in Abstract Cones (Academic Press, 1988)

### Heat kernels form a smoothing positive convolution semigroup

**Remember:** Gaussian heat kernels satisfy p<sub>t+s</sub> = p<sub>t</sub> ∗ p<sub>s</sub>, smoothing rough data to C<sup>∞</sup> immediately for t &gt; 0.

*True by definition.* Rank \#1428. MSC 45H05 (Integral equations with miscellaneous special kernels), 35K08, 45P05. arXiv math.AP, math.DG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The heat kernel p<sub>t</sub>(x,y) is the fundamental solution of ∂<sub>t</sub> u − Δu = 0 on a domain or manifold (on ℝ<sup>n</sup>, the Gaussian (4πt)<sup>−n/2</sup> exp(−\|x − y\|<sup>2</sup>/(4t))), generating the solution operator (e<sup>tΔ</sup>u<sub>0</sub>)(x) = ∫ p<sub>t</sub>(x,y)u<sub>0</sub>(y) dy.

**Problem.** The heat kernel is positive, satisfies the Chapman–Kolmogorov semigroup identity ∫ p<sub>t</sub>(x,z)p<sub>s</sub>(z,y) dz = p<sub>t+s</sub>(x,y), makes u(t,·) infinitely smooth for every t &gt; 0, and encodes the Laplacian spectrum via its trace ∫ p<sub>t</sub>(x,x) dx = ∑ e<sup>−λ<sub>k</sub> t</sup>.

**How the definition helps.** Because Gaussian convolution multiplies Fourier modes by e<sup>−t\|ξ\|<sup>2</sup></sup>, the semigroup law e<sup>−(t+s)\|ξ\|<sup>2</sup></sup> = e<sup>−t\|ξ\|<sup>2</sup></sup>e<sup>−s\|ξ\|<sup>2</sup></sup> and instant C<sup>∞</sup> decay follow in one line (our own). Positivity simultaneously forces the parabolic maximum principle (our own).

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “In the mathematical study of heat conduction and diffusion, a heat kernel is the fundamental solution to the heat equation on a specified domain with appropriate boundary conditions.”

**Sources:**

- E. B. Davies, Heat Kernels and Spectral Theory (Cambridge University Press, 1989)
- Alexander Grigor'yan, Heat Kernel and Analysis on Manifolds (AMS, 2009)

### Radon hyperplane integrals invert tomography via Fourier slices

**Remember:** Hyperplane integrals Rf(θ,s) match 1D Fourier transforms to 2D slices f̂(ωθ), giving filtered backprojection.

*True by definition.* Rank \#2439. MSC 45H05 (Integral equations with miscellaneous special kernels), 44A12, 45Q05. arXiv math.FA, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Radon transform Rf(θ, s) = ∫<sub>x·θ=s</sub> f(x) dm(x) assigns to each unit direction θ ∈ S<sup>n−1</sup> and offset s ∈ ℝ the integral of f over the hyperplane perpendicular to θ at signed distance s.

**Problem.** The Fourier slice theorem identifies the 1D Fourier transform of Rf(θ, ·) with f̂(ωθ), giving the exact filtered-backprojection inversion formula f = c<sub>n</sub> R\*(−∂<sub>s</sub><sup>2</sup>)<sup>(n−1)/2</sup> Rf.

**How the definition helps.** Splitting x = sθ + y with y ⊥ θ turns the n-dimensional Fourier exponential e<sup>−iω(x·θ)</sup> into e<sup>−iωs</sup>, collapsing the hyperplane integral straight into a 1D slice of f̂ (our own). Changing to polar frequency coordinates then multiplies by \|ω\|<sup>n−1</sup> and writes the inverse as a single adjoint backprojection (our own).

**Wikipedia:** [Radon transform](https://en.wikipedia.org/wiki/Radon_transform). It says: “In mathematics, the Radon transform is the integral transform which takes a function f defined on the plane to a function Rf defined on the (two-dimensional) space of lines in the plane, whose value at a particular line is equal to the line integral of the function over that line.”

**Sources:**

- Johann Radon, Über die Bestimmung von Funktionen durch ihre Integralwerte längs gewisser Mannigfaltigkeiten (1917)
- Sigurdur Helgason, Integral Geometry and Radon Transforms (Springer, 2011)

### Positive Fejér kernels force uniform Cesàro convergence

**Remember:** Averaging Dirichlet kernels into nonnegative Fejér kernel F<sub>N</sub> ≥ 0 forces uniform Cesàro convergence.

*Rules out counterexamples.* Rank \#5973. MSC 45H05 (Integral equations with miscellaneous special kernels), 42A24, 45P05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Fejér kernel F<sub>N</sub>(x) = (1/N) ∑<sub>k=0</sub><sup>N−1</sup> D<sub>k</sub>(x) = (1/N)(sin(Nx/2)/sin(x/2))<sup>2</sup> is the Cesàro average of the Dirichlet kernels, giving a nonnegative approximate identity on the circle.

**Problem.** Whereas Dirichlet convolution can diverge for continuous functions, Fejér's theorem guarantees F<sub>N</sub> ∗ f → f uniformly for every continuous periodic function f (and in L<sup>p</sup> for 1 ≤ p &lt; ∞), proving density of trigonometric polynomials immediately.

**How the definition helps.** Because F<sub>N</sub> is a square, F<sub>N</sub> ≥ 0 holds everywhere, keeping its L<sup>1</sup> norm identically equal to 1 instead of growing like log N (our own). Splitting \|F<sub>N</sub> ∗ f − f\| into a small neighborhood of 0 and the tail where F<sub>N</sub> → 0 uniformly finishes the proof in three lines (our own).

**Wikipedia:** [Fejér kernel](https://en.wikipedia.org/wiki/Fej%C3%A9r_kernel). It says: “In mathematics, the Fejér kernel is a summability kernel used to express the effect of Cesàro summation on Fourier series. It is a non-negative kernel, giving rise to an approximate identity.”

**Sources:**

- Lipót Fejér, Untersuchungen über Fouriersche Reihen (Math. Ann., 1904)
- Elias M. Stein and Rami Shakarchi, Fourier Analysis (Princeton University Press, 2003)

### Weierstrass Gaussian convolution inverts formally via e<sup>−D²</sup>

**Remember:** Gaussian convolution W = e<sup>D²</sup> pairs smoothing with formal inverse e<sup>−D²</sup>, exposing backward-heat blowup.

*True by definition.* Rank \#10763. MSC 45H05 (Integral equations with miscellaneous special kernels), 44A15, 45Q05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Weierstrass transform of f : ℝ → ℝ is the Gaussian convolution (Wf)(x) = (4π)<sup>−1/2</sup> ∫<sub>−∞</sub><sup>∞</sup> f(y) exp(−(x − y)<sup>2</sup>/4) dy, equivalently the time-1 heat-flow image of f.

**Problem.** The Weierstrass transform converts polynomials into Hermite polynomials, satisfies the operator identity W = e<sup>D<sup>2</sup></sup> (D = d/dx) with formal inverse e<sup>−D<sup>2</sup></sup>, and provides the canonical benchmark for severely ill-posed backward-heat deconvolution.

**How the definition helps.** Expanding f(x − y) in Taylor series inside the Gaussian integral integrates odd moments to zero and even moments to (2k)!/k!, yielding ∑ D<sup>2k</sup>f / k! = e<sup>D<sup>2</sup></sup>f directly (our own). In Fourier space this multiplies by e<sup>−ξ<sup>2</sup></sup>, exposing why exact inversion magnifies high frequencies exponentially (our own).

**Wikipedia:** [Weierstrass transform](https://en.wikipedia.org/wiki/Weierstrass_transform). It says: “In mathematics, the Weierstrass transform of a function f:ℝ→ℝ, named after Karl Weierstrass, is a "smoothed" version of f(x) obtained by averaging the values of f, weighted with a Gaussian centered at x.”

**Sources:**

- I. I. Hirschman and D. V. Widder, The Convolution Transform (Princeton University Press, 1955)
- Ahmed I. Zayed, Handbook of Function and Generalized Function Transformations (CRC Press, 1996)

### Mellin transforms diagonalize homogeneous kernels

**Remember:** When K(λx,λy) = λ<sup>−1</sup>K(x,y), the Mellin transform ∫<sub>0</sub><sup>∞</sup> x<sup>s−1</sup>f(x) dx turns integration into multiplication.

*True by definition.* Rank \#11850. MSC 45H05 (Integral equations with miscellaneous special kernels), 44A15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A kernel K on (0,∞)² is homogeneous of degree −1 if K(λx, λy) = λ<sup>−1</sup>K(x,y), so (Ku)(x) = ∫<sub>0</sub><sup>∞</sup> k(x/y) u(y) dy/y is multiplicative convolution with respect to Haar measure dy/y on (0,∞). Its Mellin transform is ℳf(s) = ∫<sub>0</sub><sup>∞</sup> x<sup>s−1</sup>f(x) dx.

**Problem.** When 1 − λℳk(s) has no zeros on a vertical strip c<sub>1</sub> &lt; Re(s) &lt; c<sub>2</sub>, the integral equation u − λKu = f is solved explicitly by Mellin inversion of ℳf(s) / (1 − λℳk(s)).

**How the definition helps.** Because x ↦ x<sup>s</sup> is a multiplicative character of (0,∞), changing variables t = x/y splits ℳ(Ku)(s) into ℳk(s)·ℳu(s) (our own). Scale-invariant integral equations (such as Hardy or Hilbert kernels on the half-line) thus reduce directly to algebraic division (our own).

**Wikipedia:** [Mellin transform](https://en.wikipedia.org/wiki/Mellin_transform). It says: “Notice that dx/x is a Haar measure on the multiplicative group ℝ+×, and x↦xs is a (generally non-unitary) multiplicative character.”

**Sources:**

- E. C. Titchmarsh, Introduction to the Theory of Fourier Integrals (Oxford University Press, 1937)

### Lyapunov–Krasovskii history functionals prove integro-ODE stability directly

**Remember:** Augmenting V(x) with a weighted history integral proves global integro-ODE stability without finding roots.

*True by definition.* Rank \#4339. MSC 45J05 (Integro-ordinary differential equations), 45M10, 34D20. arXiv math.DS, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Lyapunov–Krasovskii functional for a Volterra integro-ODE augments an instantaneous energy V<sub>0</sub>(x(t)) with a nonnegative memory integral, such as V(t) = \|x(t)\| + ∫<sub>0</sub><sup>t</sup> (∫<sub>t</sub><sup>∞</sup> \|K(u,s)\| du)\|x(s)\| ds.

**Problem.** Whenever V is radially unbounded and its derivative along trajectories satisfies V'(t) ≤ −c\|x(t)\|<sup>p</sup>, the zero equilibrium of the integro-ODE is globally asymptotically stable and every solution belongs to L<sup>p</sup>(0,∞).

**How the definition helps.** Differentiating the nested memory integral creates a negative diagonal term −\|K(t,t)\| that cancels the hereditary coupling ∫ K(t,s)x(s) ds by Cauchy–Schwarz or triangle inequalities (our own). Stability is thus verified algebraically from kernel norms without ever solving the characteristic equation (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “Various types of stability may be discussed for the solutions of differential equations or difference equations describing dynamical systems. The most important type is that concerning the stability of solutions near to a point of equilibrium.”

**Sources:**

- T. A. Burton, Stability and Periodic Solutions of Ordinary and Functional Differential Equations (Dover, 2005)
- N. N. Krasovskii, Stability of Motion (Stanford University Press, 1963)

### Differential resolvents give variation of constants for integro-ODEs

**Remember:** Solving R' = AR + B ∗ R with R(0) = I gives variation of constants x = R x<sub>0</sub> + R ∗ f for every forcing f.

*True by definition.* Rank \#8097. MSC 45J05 (Integro-ordinary differential equations), 45D05, 34A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The differential resolvent R(t) of the linear Volterra integro-ODE x'(t) = Ax(t) + ∫<sub>0</sub><sup>t</sup> B(t − s)x(s) ds + f(t) is the unique matrix solution of R'(t) = AR(t) + ∫<sub>0</sub><sup>t</sup> B(t − s)R(s) ds with R(0) = I.

**Problem.** For every initial state x<sub>0</sub> and locally integrable forcing f, the unique solution is given explicitly by the variation-of-constants formula x(t) = R(t)x<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> R(t − s)f(s) ds, and global L<sup>p</sup> stability reduces purely to R ∈ L<sup>1</sup>(0,∞).

**How the definition helps.** Differentiating R(t)x<sub>0</sub> + (R ∗ f)(t) pulls out R(0)f(t) = f(t) and uses associativity of Volterra convolution to match AR + B ∗ R term by term (our own). Perturbed nonlinear integro-ODEs then convert immediately into pure Volterra integral equations via R (our own).

**Wikipedia:** [Variation of parameters](https://en.wikipedia.org/wiki/Variation_of_parameters). It says: “In mathematics, variation of parameters, also known as variation of constants, is a general method to solve inhomogeneous linear ordinary differential equations.”

**Sources:**

- T. A. Burton, Volterra Integral and Differential Equations (2nd ed., Elsevier, 2005)
- Gustaf Gripenberg, Stig-Olof Londen, and Olof Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)

### Kermack–McKendrick infectivity kernels yield exact epidemic final sizes

**Remember:** Dividing S' = −S ∫ A(τ)(−S'(t − τ)) dτ by S integrates directly to threshold R<sub>0</sub> and exact final size.

*True by definition.* Rank \#8144. MSC 45J05 (Integro-ordinary differential equations), 92D30, 45D05. arXiv q-bio.PE, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Kermack–McKendrick age-of-infection model prescribes an infectivity kernel A(τ) ≥ 0 as a function of time τ since infection, yielding the nonlinear integro-ODE S'(t) = −S(t) ∫<sub>0</sub><sup>∞</sup> A(τ) (−S'(t − τ)) dτ for susceptible fraction S(t).

**Problem.** An epidemic outbreak occurs if and only if the basic reproduction number R<sub>0</sub> = S<sub>0</sub> ∫<sub>0</sub><sup>∞</sup> A(τ) dτ exceeds 1, and the final susceptible fraction S<sub>∞</sub> satisfies the exact transcendental identity log(S<sub>∞</sub>/S<sub>0</sub>) = R<sub>0</sub>(S<sub>∞</sub>/S<sub>0</sub> − 1).

**How the definition helps.** Dividing the integro-ODE by S(t) turns the left side into (log S)' and the right side into a pure convolution of A with S' (our own). Integrating from 0 to ∞ swaps the double integral by Fubini's theorem, collapsing the entire epidemic trajectory into one scalar final-size equation (our own).

**Wikipedia:** [Kermack–McKendrick theory](https://en.wikipedia.org/wiki/Kermack%E2%80%93McKendrick_theory). It says: “Kermack–McKendrick theory is a hypothesis that predicts the number and distribution of cases of an immunizing infectious disease over time as it is transmitted through a population based on characteristics of infectivity and recovery, under a strong-mixing assumption.”

**Sources:**

- W. O. Kermack and A. G. McKendrick, A contribution to the mathematical theory of epidemics (Proc. R. Soc. A, 1927)
- Odo Diekmann, Hans Heesterbeek, and Tom Britton, Mathematical Tools for Understanding Infectious Disease Dynamics (Princeton University Press, 2013)

### Boltzmann relaxation kernels model viscoelastic memory as integro-ODEs

**Remember:** Stress relaxation σ = ∫ G(t − s)ε'(s) ds casts linear viscoelastic memory as a causal Volterra integro-ODE.

*True by definition.* Rank \#9823. MSC 45J05 (Integro-ordinary differential equations), 74D05, 45D05. arXiv math.AP, cond-mat.soft. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Boltzmann's superposition principle defines stress in a linear viscoelastic material via the hereditary relaxation integral σ(t) = ∫<sub>−∞</sub><sup>t</sup> G(t − s) ε'(s) ds, where the decaying relaxation modulus G encodes fading memory.

**Problem.** Substituting Boltzmann's constitutive law into Newton's balance yields a linear Volterra integro-ODE whose creep compliance J satisfies the reciprocal convolution identity G ∗ dJ = 1 and whose positive-definite kernel guarantees energy dissipation.

**How the definition helps.** Superposing infinitesimal step-strain responses weighted by G(t − s) builds history dependence linearly from a single scalar kernel (our own). Taking the Laplace transform turns the constitutive law into σ̂(s) = sĜ(s)ε̂(s), reducing dynamic compliance and stability directly to algebra (our own).

**Wikipedia:** [Viscoelasticity](https://en.wikipedia.org/wiki/Viscoelasticity). It says: “Viscoelasticity is a material property that combines both viscous and elastic characteristics.”

**Sources:**

- Ludwig Boltzmann, Zur Theorie der elastischen Nachwirkung (1874)
- M. Renardy, W. J. Hrusa, and J. A. Nohel, Mathematical Problems in Viscoelasticity (Longman, 1987)

### Exponential-polynomial kernels collapse integro-ODEs into finite ODE systems

**Remember:** Auxiliary stages z<sub>k</sub> = ∫ (t − s)<sup>k</sup> e<sup>−α(t−s)</sup> u ds close Erlang-kernel integro-ODEs as finite ODEs.

*True by definition.* Rank \#10396. MSC 45J05 (Integro-ordinary differential equations), 34A30. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** In the linear chain trick, a Volterra integro-ODE whose memory kernel is a linear combination of Erlang functions K<sub>k</sub>(τ) = (α<sup>k+1</sup>/k!) τ<sup>k</sup> e<sup>−ατ</sup> introduces auxiliary variables z<sub>j</sub>(t) = (K<sub>j</sub> ∗ u)(t) for j = 0, …, k.

**Problem.** Every integro-ODE with a degenerate exponential-polynomial kernel is strictly equivalent to a finite-dimensional system of pure ODEs with no integrals, immediately exposing all bifurcations, equilibria, and numerical integrators.

**How the definition helps.** Because the derivative of K<sub>j</sub>(τ) is α(K<sub>j−1</sub>(τ) − K<sub>j</sub>(τ)), differentiating z<sub>j</sub> produces the closed chain z<sub>j</sub>' = α(z<sub>j−1</sub> − z<sub>j</sub>) with z<sub>0</sub>' = α(u − z<sub>0</sub>) (our own). Thus the finite-dimensional span of Erlang kernels is closed under differentiation, eliminating the integral entirely (our own).

**Wikipedia:** [Linear differential equation](https://en.wikipedia.org/wiki/Linear_differential_equation). It says: “In mathematics, a linear differential equation is a differential equation that is linear in the unknown function and its derivatives”

**Sources:**

- Norman MacDonald, Time Lags in Biological Models (Springer, 1978)
- Hal Smith, An Introduction to Delay Differential Equations with Applications to the Life Sciences (Springer, 2011)

### Characteristic roots govern hereditary growth rates

**Remember:** Trying e<sup>rt</sup> in a renewal equation yields ∫<sub>0</sub><sup>∞</sup> e<sup>−ra</sup> m(a) da = 1, giving one dominant real growth root r\*.

*True by definition.* Rank \#13162. MSC 45J05 (Integro-ordinary differential equations), 45M05. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear age-structured or distributed-delay renewal equation B(t) = ∫<sub>0</sub><sup>∞</sup> B(t − a)ℓ(a)b(a) da with nonnegative net maternity kernel m(a) = ℓ(a)b(a), the Euler–Lotka characteristic equation is ∫<sub>0</sub><sup>∞</sup> e<sup>−ra</sup> m(a) da = 1.

**Problem.** Whenever 0 &lt; ∫<sub>0</sub><sup>∞</sup> m(a) da &lt; ∞, there is a unique real Malthusian parameter r\*, every complex root has strictly smaller real part, and population births grow asymptotically like C e<sup>r\* t</sup>.

**How the definition helps.** Because m(a) ≥ 0, the function Φ(r) = ∫<sub>0</sub><sup>∞</sup> e<sup>−ra</sup> m(a) da is strictly decreasing from +∞ to 0 on ℝ, pinning down one real root r\* immediately (our own). For any non-real root r = x + iy, Re(e<sup>−(x+iy)a</sup>) &lt; e<sup>−xa</sup> forces x &lt; r\*, so the real root dominates long-time behavior (our own).

**Wikipedia:** [Euler–Lotka equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lotka_equation). It says: “The equation in discrete time is given by 1=∑a=1ωλ−aℓ(a)b(a) where λ is the discrete growth rate, ℓ(a) is the fraction of individuals surviving to age a and b(a) is the number of offspring born to an individual of age a during the time step.”

**Sources:**

- Alfred J. Lotka, Relation between birth rates and death rates (1907)
- G. F. Webb, Theory of Nonlinear Age-Dependent Population Dynamics (Marcel Dekker, 1985)

### Master equation jump fluxes conserve probability by antisymmetry

**Remember:** Antisymmetric gain-loss flux ∫ (w(x\|y)p(y) − w(y\|x)p(x)) dy forces d/dt ∫ p = 0 and preserves positivity.

*True by definition.* Rank \#5168. MSC 45K05 (Integro-partial differential equations), 60J27, 82C31. arXiv math.PR, cond-mat.stat-mech. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The continuous-state master (Kolmogorov forward) equation governs probability density p(t,x) via the gain-loss integral ∂<sub>t</sub> p(t,x) = ∫ (w(x\|y)p(t,y) − w(y\|x)p(t,x)) dy with nonnegative transition rate kernel w(x\|y) ≥ 0.

**Problem.** Every nonnegative initial density remains nonnegative with constant unit integral ∫ p(t,x) dx = 1, and whenever detailed balance w(x\|y)π(y) = w(y\|x)π(x) holds, π is an exact stationary distribution toward which relative entropy decreases monotonically.

**How the definition helps.** Integrating the antisymmetric integrand w(x\|y)p(y) − w(y\|x)p(x) over x swaps dummy variables to cancel identically to zero (our own). At any point where p hits 0, the loss term vanishes and the gain term is nonnegative, locking p ≥ 0 forever (our own).

**Wikipedia:** [Master equation](https://en.wikipedia.org/wiki/Master_equation). It says: “In physics, chemistry, and related fields, master equations are used to describe the time evolution of a system that can be modeled as being in a probabilistic combination of states at any given time, and the switching between states is determined by a transition rate matrix.”

**Sources:**

- N. G. van Kampen, Stochastic Processes in Physics and Chemistry (3rd ed., Elsevier, 2007)
- Crispin Gardiner, Stochastic Methods (4th ed., Springer, 2009)

### McKendrick–von Foerster birth integrals reduce age-structured PDEs to renewal

**Remember:** Integrating ∂<sub>t</sub> n + ∂<sub>a</sub> n = −μn along characteristics reduces the birth integral to Lotka's renewal equation.

*True by definition.* Rank \#8189. MSC 45K05 (Integro-partial differential equations), 92D25, 45D05. arXiv q-bio.PE, math.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The McKendrick–von Foerster model couples the linear age-transport PDE ∂<sub>t</sub> n(a,t) + ∂<sub>a</sub> n(a,t) = −μ(a)n(a,t) to the nonlocal boundary birth integral B(t) = n(0,t) = ∫<sub>0</sub><sup>∞</sup> β(a)n(a,t) da.

**Problem.** Solving along characteristics collapses the PDE cleanly into Lotka's scalar Volterra renewal equation for the birth rate B(t), proving convergence to a stable exponential age profile e<sup>r\* t</sup> Π(a).

**How the definition helps.** Because aging advances at unit speed (da/dt = 1), integrating along characteristics yields n(a,t) = B(t − a) exp(−∫<sub>0</sub><sup>a</sup> μ) for t &gt; a (our own). Plugging that formula back into the boundary integral eliminates the age-space PDE in one stroke (our own).

**Wikipedia:** [Von Foerster equation](https://en.wikipedia.org/wiki/Von_Foerster_equation). It says: “The McKendrick–von Foerster equation is a linear first-order partial differential equation encountered in several areas of mathematical biology – for example, demography and cell proliferation modeling; it is applied when age structure is an important feature in the mathematical model.”

**Sources:**

- G. F. Webb, Theory of Nonlinear Age-Dependent Population Dynamics (Marcel Dekker, 1985)
- Michel Iannelli, Mathematical Theory of Age-Structured Population Dynamics (Giardini, 1995)

### Boundary element discretizations cut PDE dimension by one on surfaces

**Remember:** Meshing only ∂Ω for boundary integral equations cuts PDE dimension by one and handles exterior domains.

*True by definition.* Rank \#4402. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65N38, 45B05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The boundary element method (BEM) applies Galerkin or collocation finite-element bases on a mesh of the boundary ∂Ω to the boundary integral equation representing a linear constant-coefficient PDE on Ω.

**Problem.** BEM reduces a d-dimensional elliptic or scattering PDE (including unbounded exterior domains) to a (d − 1)-dimensional surface discretization with exact radiation behavior at infinity and optimal Sobolev convergence.

**How the definition helps.** Green's representation formula reconstructs the interior solution everywhere from boundary Cauchy data, so degrees of freedom live strictly on ∂Ω (our own). Coercivity of single-layer and hypersingular operators in trace Sobolev spaces H<sup>±1/2</sup>(∂Ω) guarantees Céa-type optimal convergence (our own).

**Wikipedia:** [Boundary element method](https://en.wikipedia.org/wiki/Boundary_element_method). It says: “The boundary element method (BEM) is a numerical computational method of solving linear partial differential equations (PDEs) arising in engineering and mathematical modeling.”

**Sources:**

- Stefan A. Sauter and Christoph Schwab, Boundary Element Methods (Springer, 2011)
- George C. Hsiao and Wolfgang L. Wendland, Boundary Integral Equations (Springer, 2008)

### Euler–Maclaurin cancellations give periodic trapezoidal rules spectral accuracy

**Remember:** Periodicity kills every Euler–Maclaurin endpoint term, giving uniform trapezoidal rules spectral accuracy.

*Makes the theorem clean to state or prove.* Rank \#8239. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65D32, 65R20. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Euler–Maclaurin formula expands the error between the uniform N-point trapezoidal sum and the integral ∫<sub>a</sub><sup>b</sup> g(t) dt as a series in h<sup>2k</sup>(g<sup>(2k−1)</sup>(b) − g<sup>(2k−1)</sup>(a)) plus a high-order remainder.

**Problem.** For smooth periodic integral equations on closed curves (such as double-layer potentials on smooth boundaries), the humble uniform trapezoidal Nyström rule achieves O(h<sup>m</sup>) convergence for every m—and exponential O(e<sup>−cN</sup>) convergence for analytic kernels.

**How the definition helps.** On a closed periodic contour, g<sup>(2k−1)</sup>(b) = g<sup>(2k−1)</sup>(a) for every k ≥ 1, annihilating every single power of h in the Euler–Maclaurin expansion simultaneously (our own). Consequently, no higher-order Newton–Cotes or Gaussian weights can beat uniform spacing on analytic loops (our own).

**Wikipedia:** [Euler–Maclaurin formula](https://en.wikipedia.org/wiki/Euler%E2%80%93Maclaurin_formula). It says: “In mathematics, the Euler–Maclaurin formula is a formula for the difference between an integral and a closely related sum.”

**Sources:**

- Lloyd N. Trefethen and J. A. C. Weideman, The exponentially convergent trapezoidal rule (SIAM Rev., 2014)
- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)

### Galerkin orthogonality yields quasi-optimal integral approximations

**Remember:** Forcing residual (I − K)u<sub>n</sub> − f orthogonal to V<sub>n</sub> makes ‖u − u<sub>n</sub>‖ ≤ C‖u − P<sub>n</sub> u‖ match best approximation.

*True by definition.* Rank \#9158. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20. arXiv math.NA, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Given finite-dimensional subspaces V<sub>n</sub> with orthogonal projections P<sub>n</sub> → I in a Hilbert space, the Galerkin approximation u<sub>n</sub> ∈ V<sub>n</sub> to (I − K)u = f requires ⟨(I − K)u<sub>n</sub> − f, v⟩ = 0 for all v ∈ V<sub>n</sub>, equivalently (I − P<sub>n</sub> K)u<sub>n</sub> = P<sub>n</sub> f.

**Problem.** If K is compact and I − K is invertible, then I − P<sub>n</sub> K is uniformly invertible for all sufficiently large n, and the Galerkin error satisfies the quasi-optimal bound ‖u − u<sub>n</sub>‖ ≤ C ‖u − P<sub>n</sub> u‖.

**How the definition helps.** Compactness upgrades pointwise convergence P<sub>n</sub> → I to operator-norm convergence ‖(I − P<sub>n</sub>)K‖ → 0 (our own). A Neumann perturbation around I − K gives uniform boundedness of (I − P<sub>n</sub> K)<sup>−1</sup>, and applying it to (I − P<sub>n</sub> K)(u − u<sub>n</sub>) = u − P<sub>n</sub> u yields quasi-optimality in one line (our own).

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “Galerkin methods are a family of methods for converting a continuous operator problem, such as a differential equation, commonly in a weak formulation, to a discrete problem by applying linear constraints determined by finite sets of basis functions.”

**Sources:**

- Kendall E. Atkinson, The Numerical Solution of Integral Equations of the Second Kind (Cambridge University Press, 1997)

### Strictly positive kernels possess a unique simple positive principal mode

**Remember:** Strict positivity K(x,y) &gt; 0 forces spectral radius r(K) &gt; 0 to be a simple dominant positive eigenvalue.

*Rules out counterexamples.* Rank \#1868. MSC 45M20 (Positive solutions of integral equations), 45C05, 47B65. arXiv math.FA, math.SP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous kernel K(x,y) on a compact domain is strictly positive if K(x,y) &gt; 0 everywhere (extending the Perron–Frobenius condition for positive matrices to Jentzsch's integral-operator setting).

**Problem.** By Jentzsch's theorem (infinite-dimensional Perron–Frobenius), the spectral radius r(K) is strictly positive, is a simple eigenvalue with a strictly positive eigenfunction φ &gt; 0, and satisfies \|λ\| &lt; r(K) for every other eigenvalue λ.

**How the definition helps.** Strict positivity forbids reducible invariant blocks and rules out phase cancellation in \|Ku\| = K\|u\| unless u has constant phase (our own). Consequently no sign-changing or second linearly independent eigenfunction can share eigenvalue r(K), pinning down long-time positive dominance (our own).

**Wikipedia:** [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “In matrix theory, the Perron–Frobenius theorem, proved in its first part by Oskar Perron (1907) and extended by Georg Frobenius (1912), asserts that a real square matrix with positive entries has a unique eigenvalue of largest magnitude and that eigenvalue is real.”

**Sources:**

- Robert Jentzsch, Über Integralgleichungen mit positivem Kern (J. Reine Angew. Math., 1912)
- H. H. Schaefer, Banach Lattices and Positive Operators (Springer, 1974)

### Chapman–Kolmogorov transition kernels govern Markov integral ergodicity

**Remember:** Chapman–Kolmogorov p<sub>s+t</sub> = ∫ p<sub>s</sub> p<sub>t</sub> makes Markov kernels a semigroup converging exponentially to π.

*True by definition.* Rank \#3616. MSC 45M05 (Asymptotics of solutions to integral equations), 60J05, 45P05. arXiv math.PR, math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Markov transition kernel family p<sub>t</sub>(x, dy) satisfies the Chapman–Kolmogorov integral equation p<sub>s+t</sub>(x, A) = ∫ p<sub>s</sub>(x, dz) p<sub>t</sub>(z, A) with p<sub>t</sub>(x, X) = 1, defining a positive Markov integral semigroup on measures and bounded functions.

**Problem.** Under a Doeblin minorization p<sub>t<sub>0</sub></sub>(x, ·) ≥ ε ν(·), the Markov integral operators contract strictly in total variation, forcing geometric convergence ‖p<sub>t</sub>(x, ·) − π‖<sub>TV</sub> ≤ C e<sup>−αt</sup> to a unique invariant measure π.

**How the definition helps.** The Chapman–Kolmogorov identity turns multi-step time evolution into operator powers P<sup>n</sup> of a stochastic integral kernel (our own). Subtracting the uniform minorization ε ν immediately contracts the difference of any two distributions by (1 − ε) at every step (our own).

**Wikipedia:** [Chapman–Kolmogorov equation](https://en.wikipedia.org/wiki/Chapman%E2%80%93Kolmogorov_equation). It says: “In mathematics, specifically in the theory of Markovian stochastic processes in probability theory, the Chapman–Kolmogorov equation (CKE) is an identity relating the joint probability distributions of different sets of coordinates on a stochastic process.”

**Sources:**

- Sean Meyn and Richard L. Tweedie, Markov Chains and Stochastic Stability (2nd ed., Cambridge University Press, 2009)
- Martin Hairer and Jonathan C. Mattingly, Yet another look at Harris' ergodic theorem for Markov chains (2011)

### Renewal equations yield linear long-time asymptotics

**Remember:** Writing arrivals as m(t) = F(t) + ∫<sub>0</sub><sup>t</sup> m(t − s) dF(s) lets Laplace behavior near s = 0 give m(t)/t → 1/μ.

*True by definition.* Rank \#11558. MSC 45M05 (Asymptotics of solutions to integral equations), 60K05. arXiv math.PR, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The renewal equation for a nonnegative holding-time distribution F with finite mean μ &gt; 0 is the Volterra convolution equation m(t) = F(t) + ∫<sub>0</sub><sup>t</sup> m(t − s) dF(s), where m(t) is the expected count of renewals by time t.

**Problem.** Regardless of the detailed shape of F, the renewal function satisfies the elementary renewal theorem m(t)/t → 1/μ as t → ∞, and for non-lattice F the key renewal theorem gives (m' ∗ g)(t) → (1/μ)∫<sub>0</sub><sup>∞</sup> g(s) ds.

**How the definition helps.** Conditioning on the first arrival time immediately produces the convolution integral equation (our own). Taking Laplace–Stieltjes transforms gives m̂(s) = F̂(s)/(1 − F̂(s)) \~ 1/(μs) as s → 0+, so Tauberian inversion reads off the 1/μ asymptotic slope directly from the pole at zero (our own).

**Wikipedia:** [Renewal theory](https://en.wikipedia.org/wiki/Renewal_theory). It says: “The renewal function satisfies a recursive integral equation, the renewal equation. The key renewal equation gives the limiting value of the convolution of m′(t) with a suitable non-negative function.”

**Sources:**

- William Feller, An Introduction to Probability Theory and Its Applications, Vol. II (Wiley, 1971)

### Fourier series diagonalize periodic convolution equations

**Remember:** Restricting u − k ∗ u = f to T-periodic functions diagonalizes it into scalar Fourier modes (1 − k̂<sub>n</sub>)u<sub>n</sub> = f<sub>n</sub>.

*True by definition.* Rank \#13291. MSC 45M15 (Periodic solutions of integral equations), 45E10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A T-periodic convolution integral equation u(x) − (1/T)∫<sub>0</sub><sup>T</sup> k(x − y)u(y) dy = f(x) acts on L²(ℝ/Tℤ), where every periodic function expands in the orthogonal Fourier basis e<sup>2πinx/T</sup>.

**Problem.** For k ∈ L¹(ℝ/Tℤ), the equation has a unique T-periodic L² solution for every f ∈ L²(ℝ/Tℤ) if and only if the Fourier coefficients satisfy k̂<sub>n</sub> ≠ 1 for every integer n.

**How the definition helps.** Shift invariance makes every exponential e<sup>2πinx/T</sup> an exact eigenfunction of circular convolution with eigenvalue k̂<sub>n</sub>, decoupling the integral equation into independent scalar equations (1 − k̂<sub>n</sub>)u<sub>n</sub> = f<sub>n</sub> (our own). By the Riemann–Lebesgue lemma k̂<sub>n</sub> → 0, so nonvanishing of 1 − k̂<sub>n</sub> automatically gives a uniform lower bound and bounded L² inverse (our own).

**Wikipedia:** [Fourier series](https://en.wikipedia.org/wiki/Fourier_series). It says: “A Fourier series is a series expansion of a periodic function into a sum of trigonometric functions.”

**Sources:**

- C. Corduneanu, Integral Equations and Applications (Cambridge University Press, 1991)

### Square-integrable kernels give compact Hilbert–Schmidt operators

**Remember:** Requiring ∬ \|K(x,y)\|² dx dy &lt; ∞ makes T a norm limit of finite-rank kernels, proving compactness in two lines.

*True by definition.* Rank \#1909. MSC 45P05 (Integral operators), 45B05. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A measurable kernel K on Ω × Ω is Hilbert–Schmidt if ‖K‖<sub>L²</sub>² = ∬ \|K(x,y)\|² dx dy &lt; ∞, defining the Hilbert–Schmidt integral operator (Tf)(x) = ∫\_Ω K(x,y)f(y) dy on L²(Ω).

**Problem.** Every Hilbert–Schmidt integral operator is bounded with operator norm at most ‖K‖<sub>L²</sub>, has Hilbert–Schmidt norm equal to ‖K‖<sub>L²</sub>, and is compact on L²(Ω).

**How the definition helps.** Cauchy–Schwarz gives ‖Tf‖<sub>L²</sub> ≤ ‖K‖<sub>L²</sub>‖f‖<sub>L²</sub> in one line (our own). Expanding K in a product orthonormal basis e<sub>i</sub>(x)e<sub>j</sub>(y) yields finite-rank truncations K<sub>N</sub> with ‖T − T<sub>N</sub>‖ ≤ ‖K − K<sub>N</sub>‖<sub>L²</sub> → 0, and norm limits of finite-rank operators are compact (our own).

**Wikipedia:** [Hilbert–Schmidt integral operator](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_integral_operator). It says: “Specifically, given a domain Ω in Rn, any k : Ω × Ω → C such that ∫Ω∫Ω\|k(x,y)\|2dxdy&lt;∞, is called a Hilbert–Schmidt kernel.”

**Sources:**

- F. Smithies, Integral Equations (Cambridge University Press, 1958)

### Hardy's averaging integral operator has sharp L<sup>p</sup> norm p/(p − 1)

**Remember:** Scaling Cesàro integral (1/x)∫<sub>0</sub><sup>x</sup> f dt to ∫<sub>0</sub><sup>1</sup> f(ux) du yields sharp L<sup>p</sup> norm p/(p − 1) by Minkowski.

*True by definition.* Rank \#3676. MSC 45P05 (Integral operators), 26D15, 47G10. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Hardy's integral operator on (0,∞) is the homogeneous averaging kernel (Hf)(x) = (1/x) ∫<sub>0</sub><sup>x</sup> f(t) dt, equivalently the multiplicative convolution ∫<sub>0</sub><sup>1</sup> f(ux) du.

**Problem.** For every 1 &lt; p ≤ ∞, Hardy's integral inequality gives ‖Hf‖<sub>L<sup>p</sup>(0,∞)</sub> ≤ (p/(p − 1)) ‖f‖<sub>L<sup>p</sup>(0,∞)</sub> with sharp constant p/(p − 1), anchoring all homogeneous-kernel boundedness estimates on (0,∞).

**How the definition helps.** Substituting t = ux pulls x completely out of the integral limits, turning Hf into an average of dilated functions f(u·) whose L<sup>p</sup> norm scales as u<sup>−1/p</sup>‖f‖<sub>p</sub> (our own). Applying Minkowski's integral inequality integrates u<sup>−1/p</sup> over \[0,1\] straight to p/(p − 1) (our own).

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “Hardy's inequality is an inequality in mathematics, named after G. H. Hardy.”

**Sources:**

- G. H. Hardy, J. E. Littlewood, and G. Pólya, Inequalities (Cambridge University Press, 1934)
- Gerald B. Folland, Real Analysis (2nd ed., Wiley, 1999)

### Integrable kernels bound convolution on every L<sup>p</sup> space

**Remember:** Shift invariance turns k ∈ L<sup>q</sup> into a bounded convolution operator obeying Young's bound ‖k ∗ u‖<sub>r</sub> ≤ ‖k‖<sub>q</sub> ‖u‖<sub>p</sub>.

*True by definition.* Rank \#8301. MSC 45P05 (Integral operators), 45E10. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A convolution integral operator sends u to (k ∗ u)(x) = ∫<sub>ℝ<sup>d</sup></sub> k(x − y)u(y) dy with kernel k ∈ L<sup>q</sup>(ℝ<sup>d</sup>), commuting with all translations of ℝ<sup>d</sup>.

**Problem.** Whenever 1 ≤ p, q, r ≤ ∞ satisfy 1/p + 1/q = 1 + 1/r, Young's convolution inequality gives ‖k ∗ u‖<sub>r</sub> ≤ ‖k‖<sub>q</sub> ‖u‖<sub>p</sub>; in particular, k ∈ L¹ bounds convolution on every L<sup>p</sup> with norm at most ‖k‖<sub>1</sub>.

**How the definition helps.** Factoring \|k(x − y)u(y)\| into three Hölder powers and applying Tonelli's theorem leaves integrals of \|k\|<sup>q</sup> and \|u\|<sup>p</sup> that are independent of shifts because Lebesgue measure is translation invariant (our own). Thus L¹ kernels act uniformly across all L<sup>p</sup> spaces without needing Hilbert-space structure (our own).

**Wikipedia:** [Young's convolution inequality](https://en.wikipedia.org/wiki/Young%27s_convolution_inequality). It says: “By the triangle inequality for integrals, \|f∗g\|≤\|f\|∗\|g\|, and so it suffices to consider the case where f and g are non-negative real-valued functions.”

**Sources:**

- W. H. Young, On the multiplication of successions of Fourier constants (1912)

### Picard's singular-value criterion pins exact solvability and noise blowup

**Remember:** Singular-value expansion makes f ∈ ran(K) iff ∑ \|⟨f, v<sub>n</sub>⟩\|²/σ<sub>n</sub>² &lt; ∞, motivating truncated-SVD cutoff.

*True by definition.* Rank \#2994. MSC 45Q05 (Inverse problems for integral equations), 45B05, 65J20. arXiv math.FA, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a compact integral operator K with singular system (σ<sub>n</sub>, u<sub>n</sub>, v<sub>n</sub>), Picard's criterion characterizes exact solvability of the first-kind inverse problem Ku = f by the convergence condition ∑<sub>n=1</sub><sup>∞</sup> \|⟨f, v<sub>n</sub>⟩\|<sup>2</sup> / σ<sub>n</sub><sup>2</sup> &lt; ∞ (plus f ⊥ ker K\*).

**Problem.** Picard's condition yields the exact generalized solution u<sup>+</sup> = ∑ (⟨f, v<sub>n</sub>⟩/σ<sub>n</sub>) u<sub>n</sub> and proves that truncating the sum at σ<sub>n</sub> ≥ τ stabilizes noisy measurements f<sup>δ</sup> with explicit noise-amplification bound ‖u\_τ<sup>δ</sup> − u\_τ‖ ≤ δ/τ.

**How the definition helps.** Diagonalizing K into orthogonal rank-one channels turns Ku = f into scalar equations σ<sub>n</sub> c<sub>n</sub> = ⟨f, v<sub>n</sub>⟩ (our own). Requiring c ∈ ℓ<sup>2</sup> is then Picard's criterion by inspection, and dropping tiny σ<sub>n</sub> &lt; τ caps every divisor at 1/τ (our own).

**Wikipedia:** [Inverse problem](https://en.wikipedia.org/wiki/Inverse_problem). It says: “An inverse problem in science is the process of calculating from a set of observations the causal factors that produced them: for example, calculating an image in X-ray computed tomography, source reconstruction in acoustics, or calculating the density of the Earth from measurements of its gravity field.”

**Sources:**

- Rainer Kress, Linear Integral Equations (3rd ed., Springer, 2014)
- Per Christian Hansen, Rank-Deficient and Discrete Ill-Posed Problems (SIAM, 1998)

### Wiener deconvolution damps noisy frequencies by the signal-to-noise ratio

**Remember:** Damping inverse filter 1/k̂ to conj(k̂)/(\|k̂\|² + S<sub>n</sub>/S<sub>u</sub>) minimizes MSE while suppressing high-frequency noise.

*True by definition.* Rank \#7020. MSC 45Q05 (Inverse problems for integral equations), 45E10, 94A12. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a noisy convolution integral equation y = k ∗ u + n with signal and noise power spectra S<sub>u</sub>(ω) and S<sub>n</sub>(ω), the Wiener deconvolution filter multiplies ŷ(ω) by G(ω) = conj(k̂(ω)) / (\|k̂(ω)\|<sup>2</sup> + S<sub>n</sub>(ω)/S<sub>u</sub>(ω)).

**Problem.** Wiener deconvolution is the unique linear translation-invariant estimator minimizing E\[\|û − u\|<sup>2</sup>\], smoothly interpolating between exact inverse filtering 1/k̂ where SNR is high and zero attenuation where k̂(ω) → 0.

**How the definition helps.** By Plancherel's theorem, mean-square error decouples completely across frequencies ω into scalar quadratics \|1 − G k̂\|<sup>2</sup> S<sub>u</sub> + \|G\|<sup>2</sup> S<sub>n</sub> (our own). Setting the derivative in G(ω) to zero yields the damped inverse formula in one line (our own).

**Wikipedia:** [Wiener deconvolution](https://en.wikipedia.org/wiki/Wiener_deconvolution). It says: “In mathematics, Wiener deconvolution is an application of the Wiener filter to the noise problems inherent in deconvolution. It works in the frequency domain, attempting to minimize the impact of deconvolved noise at frequencies which have a poor signal-to-noise ratio.”

**Sources:**

- Norbert Wiener, Extrapolation, Interpolation, and Smoothing of Stationary Time Series (MIT Press, 1949)
- Mario Bertero and Patrizia Boccacci, Introduction to Inverse Problems in Imaging (IOP, 1998)

### Bayesian MAP priors turn ill-posed integral inversion into posterior updates

**Remember:** Maximizing posterior p(u\|f) ∝ exp(−‖Ku − f‖²/2σ² − Φ(u)) equates Bayesian MAP to variational regularization.

*True by definition.* Rank \#8360. MSC 45Q05 (Inverse problems for integral equations), 62F15, 65J20. arXiv math.ST, math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Bayesian formulation of Ku + ε = f, placing a prior measure μ<sub>0</sub>(du) ∝ exp(−Φ(u)) on the unknown function u produces a posterior probability measure μ<sup>f</sup> whose maximum a posteriori (MAP) estimator minimizes (1/2σ<sup>2</sup>)‖Ku − f‖<sup>2</sup> + Φ(u).

**Problem.** Whereas deterministic inversion of Ku = f is Hadamard ill-posed, the Bayesian posterior distribution is well-posed in Hellinger distance with respect to data f, and a Gaussian prior recovers quadratic Tikhonov regularization with exact posterior uncertainty covariance.

**How the definition helps.** Multiplying the likelihood by a prior measure that concentrates on smooth functions automatically damps unobservable high-frequency null modes (our own). Taking the negative log-posterior matches the variational Tikhonov penalty term for term while also quantifying uncertainty around the MAP point (our own).

**Wikipedia:** [Maximum a posteriori estimation](https://en.wikipedia.org/wiki/Maximum_a_posteriori_estimation). It says: “In Bayesian statistics, the maximum a posteriori (MAP) estimate of an unknown quantity is the mode of the posterior density.”

**Sources:**

- Andrew M. Stuart, Inverse problems: a Bayesian perspective (Acta Numerica, 2010)
- Jari Kaipio and Erkki Somersalo, Statistical and Computational Inverse Problems (Springer, 2005)

### Parametrices reduce variable-coefficient operators to Fredholm form

**Remember:** An approximate inverse P with LP = I + R and compact remainder R reduces Lu = f to a Fredholm equation.

*Makes the theorem clean to state or prove.* Rank \#6204. MSC 45A05 (Linear integral equations), 45B05, 35S05. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A right parametrix for a linear differential or pseudodifferential operator L is an integral operator P such that LP = I + R, where the remainder R is a compact (or infinitely smoothing) integral operator.

**Problem.** Whenever an elliptic operator on a compact manifold or bounded domain admits a parametrix, it is automatically Fredholm and every distributional solution of Lu = f is smooth wherever f is smooth.

**How the definition helps.** Setting u = Pv turns Lu = f into (I + R)v = f, a second-kind Fredholm integral equation with compact remainder R (our own). Freezing coefficients locally builds P explicitly without ever needing an exact global inverse (our own).

**Wikipedia:** [Parametrix](https://en.wikipedia.org/wiki/Parametrix). It says: “In mathematics, and specifically the field of partial differential equations (PDEs), a parametrix is an approximation to a fundamental solution of a PDE, and is essentially an approximate inverse to a differential operator.”

**Sources:**

- David Hilbert, Grundzüge einer allgemeinen Theorie der linearen Integralgleichungen (1912)
- Michael E. Taylor, Partial Differential Equations II (2nd ed., Springer, 2011)

### Fredholm determinants encode eigenvalues as zeros of entire functions

**Remember:** Extending det(I + λK) = ∑ λ<sup>n</sup> Tr(Λ<sup>n</sup> K) to trace-class kernels turns eigenvalues into zeros of an entire function.

*True by definition.* Rank \#4638. MSC 45B05 (Fredholm integral equations), 47B10. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a trace-class integral operator K on a Hilbert space, the Fredholm determinant is the entire function det(I + λK) = ∑<sub>n=0</sub><sup>∞</sup> λ<sup>n</sup> Tr(Λ<sup>n</sup> K), generalizing the matrix characteristic polynomial to infinite dimensions.

**Problem.** The operator I + λK is invertible if and only if det(I + λK) ≠ 0, the multiplicativity det((I + A)(I + B)) = det(I + A) det(I + B) holds, and the algebraic multiplicity of each characteristic value equals its order as a zero of det(I + λK).

**How the definition helps.** Because trace-class operators are limits of finite-rank operators in trace norm, Hadamard's bound makes the exterior-power series converge uniformly on every disk (our own). Analytic continuation then transfers finite-dimensional determinant identities directly to infinite-dimensional integral equations (our own).

**Wikipedia:** [Fredholm determinant](https://en.wikipedia.org/wiki/Fredholm_determinant). It says: “It is defined for bounded operators on a Hilbert space which differ from the identity operator by a trace-class operator (i.e. an operator whose singular values sum up to a finite number).”

**Sources:**

- Ivar Fredholm, Sur une classe d'équations fonctionnelles (Acta Math., 1903)
- Barry Simon, Trace Ideals and Their Applications (2nd ed., AMS, 2005)

### Essential spectra isolate the compact-perturbation-invariant core

**Remember:** Defining σ<sub>ess</sub>(T) where T − λI is not Fredholm makes σ<sub>ess</sub>(T + K) = σ<sub>ess</sub>(T) for every compact K.

*True by definition.* Rank \#5397. MSC 45B05 (Fredholm integral equations), 47A10, 47A53. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Fredholm essential spectrum σ<sub>ess</sub>(T) of a bounded operator T is the set of complex numbers λ for which T − λI fails to be a Fredholm operator—equivalently, the spectrum of its coset in the Calkin algebra.

**Problem.** Weyl's theorem holds: adding any compact operator K leaves σ<sub>ess</sub>(T) completely unchanged, and every point of σ(T) outside the outer boundary of σ<sub>ess</sub>(T) is an isolated eigenvalue of finite multiplicity.

**How the definition helps.** Because T + K − λI and T − λI project to the exact same element in B(H)/K(H), their invertibility in the Calkin algebra is identical by definition (our own). This immediately separates robust continuous spectra from discrete bound states in integral-equation scattering (our own).

**Wikipedia:** [Essential spectrum](https://en.wikipedia.org/wiki/Essential_spectrum). It says: “In mathematics, the essential spectrum of a bounded operator (or, more generally, of a densely defined closed linear operator) is a certain subset of its spectrum, defined by a condition of the type that says, roughly speaking, "fails badly to be invertible".”

**Sources:**

- Hermann Weyl, Über beschränkte quadratische Formen, deren Differenz vollsteig ist (1909)
- Michael Reed and Barry Simon, Methods of Modern Mathematical Physics IV (Academic Press, 1978)

### Lippmann–Schwinger embeds radiation conditions in the kernel

**Remember:** Shifting the free resolvent to G<sub>0</sub> = (E − H<sub>0</sub> + i0)<sup>−1</sup> builds outgoing radiation directly into ψ = φ + G<sub>0</sub> V ψ.

*True by definition.* Rank \#12382. MSC 45B05 (Fredholm integral equations), 81U05. arXiv math-ph, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Lippmann–Schwinger equation for quantum or acoustic scattering by a localized potential V at energy E &gt; 0 is ψ = φ + G<sub>0</sub>(E + i0)Vψ, where φ solves the free equation H<sub>0</sub> φ = Eφ and G<sub>0</sub>(E + i0) has outgoing spherical-wave kernel e<sup>ik\|x−y\|</sup>/(4π\|x − y\|).

**Problem.** Every solution of the Lippmann–Schwinger equation automatically satisfies both the Schrödinger PDE (H<sub>0</sub> + V)ψ = Eψ and the Sommerfeld outgoing radiation condition at infinity, turning scattering into a second-kind Fredholm equation.

**How the definition helps.** Adding +iε shifts the pole off the real axis so contour integration selects exclusively outgoing waves e<sup>ikr</sup>/r as ε ↓ 0 (our own). Multiplying by a decaying potential V makes G<sub>0</sub> V compact on weighted L² spaces, enabling Born (Neumann) series and Fredholm uniqueness (our own).

**Wikipedia:** [Lippmann–Schwinger equation](https://en.wikipedia.org/wiki/Lippmann%E2%80%93Schwinger_equation). It says: “The Lippmann–Schwinger equation is equivalent to the Schrödinger equation plus the typical boundary conditions for scattering problems.”

**Sources:**

- B. A. Lippmann and Julian Schwinger, Variational principles for scattering processes. I (1950)
- David Colton and Rainer Kress, Inverse Acoustic and Electromagnetic Scattering Theory (4th ed., Springer, 2019)

### Finite-rank Fredholm determinant series terminate

**Remember:** A rank-r kernel K = ∑ a<sub>j</sub>(x)b<sub>j</sub>(y) kills n &gt; r minors, so Fredholm's determinant is a degree-r polynomial.

*True by definition.* Rank \#12742. MSC 45B05 (Fredholm integral equations). arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A kernel K on J×J is separable of rank at most r if K(x,y) = ∑ⱼ₌₁ʳ aⱼ(x)bⱼ(y) for functions aⱼ and bⱼ on J. The Fredholm determinant of I − λK is the power series in λ whose λⁿ coefficient is (−1)ⁿ/n! times the integral of det\[K(xᵢ,xⱼ)\] over Jⁿ.

**Problem.** For a continuous separable kernel of rank at most r on a compact interval, the Fredholm determinant is a polynomial of degree at most r.

**How the definition helps.** The n×n matrix \[K(xᵢ,xⱼ)\] is a sum of r matrices of rank at most one, so it has rank at most r (our own). For n &gt; r its determinant is zero, so the series stops at degree r (our own). Fredholm’s theorem says the zeros of this polynomial are the values of λ where the integral equation loses unique solvability (our own).

**nLab:** [Fredholm determinant](https://ncatlab.org/nlab/show/Fredholm+determinant). It says: “d is an entire function of λ such that d(λ) ≠ 0 iff the integral equation has a unique solution.”

**Sources:**

- [Ivar Fredholm, Sur une classe d’équations fonctionnelles (1903)](https://doi.org/10.1007/BF02421317)

### Positive-definite kernels give uniform Mercer expansions

**Remember:** Positive semidefinite sample matrices \[K(x<sub>i</sub>,x<sub>j</sub>)\] force λ<sub>n</sub> ≥ 0, making ∑ λ<sub>n</sub> φ<sub>n</sub>(x)φ<sub>n</sub>(y) converge uniformly.

*Rules out counterexamples.* Rank \#3217. MSC 45C05 (Eigenvalue problems for integral equations), 45P05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous symmetric kernel K is positive definite if every matrix \[K(xᵢ,xⱼ)\] at finitely many points is positive semidefinite.

**Problem.** Let K be a continuous symmetric positive definite kernel on a closed bounded interval, with eigenvalues λₙ and orthonormal eigenfunctions φₙ of its integral operator. Then ∑ λₙφₙ(x)φₙ(y) converges absolutely and uniformly to K(x,y).

**How the definition helps.** Positive definiteness gives the integral operator nonnegative eigenvalues λₙ, so the diagonal partial sums of ∑ λₙφₙ(x)² increase (our own). They converge to K(x,x) (our own outline), and Dini’s theorem makes this uniform on the compact interval. Cauchy–Schwarz bounds each off-diagonal tail by the geometric mean of two diagonal tails. The quoted indefinite kernel shows that without positivity the expansion can fail to converge even pointwise.

**Paper or page:** [Extending Mercer's expansion to indefinite and asymmetric kernels](https://arxiv.org/abs/2409.16453v2). It says: “there exists a continuous symmetric indefinite kernel Kₚₜ: \[a, b\] × \[a, b\] → ℝ with a Mercer's expansion that does not converge pointwise.”

**Sources:**

- [Sungwoo Jeong, Alex Townsend. Extending Mercer's expansion to indefinite and asymmetric kernels](https://arxiv.org/abs/2409.16453v2)

### Riesz contour integrals split invariant spectral subspaces

**Remember:** Integrating (1/2πi) ∮\_Γ (zI − K)<sup>−1</sup> dz around isolated eigenvalues builds projections for non-normal K.

*True by definition.* Rank \#3902. MSC 45C05 (Eigenvalue problems for integral equations), 47A60, 45B05. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a closed contour Γ in the resolvent set enclosing an isolated spectral component σ<sub>0</sub> of a bounded integral operator K, the Riesz spectral projection is P\_Γ = (1/2πi) ∮\_Γ (zI − K)<sup>−1</sup> dz.

**Problem.** P\_Γ is a bounded projection commuting with K that splits the Banach space into K-invariant subspaces X = ran(P\_Γ) ⊕ ker(P\_Γ) with spectra σ<sub>0</sub> and σ(K) \\ σ<sub>0</sub>, and varies analytically under small perturbations of K.

**How the definition helps.** The first resolvent identity and Cauchy's integral formula turn P\_Γ<sup>2</sup> into a nested contour integral that collapses immediately to P\_Γ (our own). Holomorphic dependence on K then makes eigenvalue perturbation series for non-self-adjoint integral operators rigorous (our own).

**Wikipedia:** [Holomorphic functional calculus](https://en.wikipedia.org/wiki/Holomorphic_functional_calculus). It says: “That is to say, given a holomorphic function f of a complex argument z and an operator T, the aim is to construct an operator, f(T), which naturally extends the function f from complex argument to operator argument.”

**Sources:**

- Tosio Kato, Perturbation Theory for Linear Operators (2nd ed., Springer, 1995)
- Nelson Dunford and Jacob T. Schwartz, Linear Operators I (Interscience, 1958)

### Schatten p-classes quantify kernel smoothness via singular-value decay

**Remember:** Defining ‖K‖<sub>S<sub>p</sub></sub> = (∑ s<sub>n</sub><sup>p</sup>)<sup>1/p</sup> unifies trace-class and Hilbert–Schmidt ideals to measure decay.

*True by definition.* Rank \#6255. MSC 45C05 (Eigenvalue problems for integral equations), 47B10, 45P05. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For 1 ≤ p &lt; ∞, the Schatten–von Neumann class S<sub>p</sub> consists of compact operators K on a Hilbert space whose singular values s<sub>n</sub>(K) lie in ℓ<sup>p</sup>, equipped with the ideal norm ‖K‖<sub>S<sub>p</sub></sub> = (∑<sub>n</sub> s<sub>n</sub>(K)<sup>p</sup>)<sup>1/p</sup>.

**Problem.** The Schatten classes satisfy noncommutative Hölder inequalities ‖AB‖<sub>S<sub>r</sub></sub> ≤ ‖A‖<sub>S<sub>p</sub></sub>‖B‖<sub>S<sub>q</sub></sub> (1/r = 1/p + 1/q), Weyl's eigenvalue inequality ∑ \|λ<sub>n</sub>\|<sup>p</sup> ≤ ∑ s<sub>n</sub><sup>p</sup>, and regularized Carleman determinants det<sub>p</sub>(I + K) whenever K ∈ S<sub>p</sub>.

**How the definition helps.** Measuring operators by ℓ<sup>p</sup> norms of singular values turns spectral decay estimates into standard sequence-space Hölder and interpolation bounds (our own). In particular, smoother integral kernels drop into smaller p, forcing faster eigenvalue decay automatically (our own).

**Wikipedia:** [Schatten norm](https://en.wikipedia.org/wiki/Schatten_norm). It says: “In mathematics, specifically functional analysis, the Schatten norm (or Schatten–von-Neumann norm) arises as a generalization of p-integrability similar to the trace class norm and the Hilbert–Schmidt norm.”

**Sources:**

- Robert Schatten, Norm Ideals of Completely Continuous Operators (Springer, 1960)
- Israel Gohberg and M. G. Krein, Introduction to the Theory of Linear Nonselfadjoint Operators (AMS, 1969)

### Totally positive kernels force simple positive oscillating eigenfunctions

**Remember:** Requiring all minors det K(x<sub>i</sub>, y<sub>j</sub>) &gt; 0 makes eigenvalues simple and positive with k − 1 nodal zeros.

*Rules out counterexamples.* Rank \#10019. MSC 45C05 (Eigenvalue problems for integral equations), 45M20, 15B48. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A continuous kernel K(x,y) on \[a,b\]<sup>2</sup> is totally positive (an oscillation kernel) if every n × n determinant det\[K(x<sub>i</sub>, y<sub>j</sub>)\]<sub>i,j=1</sub><sup>n</sup> is nonnegative for all ordered tuples x<sub>1</sub> &lt; … &lt; x<sub>n</sub> and y<sub>1</sub> &lt; … &lt; y<sub>n</sub>, and strictly positive on the diagonal.

**Problem.** By the Kellogg–Gantmacher–Krein theorem, every eigenvalue of an oscillation integral kernel is strictly positive and simple (λ<sub>1</sub> &gt; λ<sub>2</sub> &gt; … &gt; 0), and the k-th eigenfunction has exactly k − 1 sign changes on (a,b).

**How the definition helps.** Nonnegativity of all k × k minors means the k-th exterior power Λ<sup>k</sup> K is itself a strictly positive kernel, so Jentzsch–Perron forces its dominant eigenvalue λ<sub>1</sub>⋯λ<sub>k</sub> to be simple and positive for every k (our own). Variation diminution then pins the exact number of nodes of each eigenfunction (our own).

**Wikipedia:** [Totally positive matrix](https://en.wikipedia.org/wiki/Totally_positive_matrix). It says: “In mathematics, a totally positive matrix is a square matrix in which all the minors are positive: that is, the determinant of every square submatrix is a positive number.”

**Sources:**

- F. R. Gantmacher and M. G. Krein, Oscillation Matrices and Kernels and Small Vibrations of Mechanical Systems (1950)
- Samuel Karlin, Total Positivity (Stanford University Press, 1968)

### Singular values diagonalize non-symmetric integral kernels

**Remember:** Eigenfunctions of K\*K and KK\* expand any compact kernel as ∑ σ<sub>n</sub> u<sub>n</sub> ⊗ v<sub>n</sub>, even when K has no eigenvalues.

*True by definition.* Rank \#10598. MSC 45C05 (Eigenvalue problems for integral equations), 45P05. arXiv math.FA, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a compact integral operator K between Hilbert spaces, the singular values σ<sub>n</sub> &gt; 0 are the square roots of the nonzero eigenvalues of K\*K, paired with orthonormal Schmidt vectors satisfying Kv<sub>n</sub> = σ<sub>n</sub> u<sub>n</sub> and K\*u<sub>n</sub> = σ<sub>n</sub> v<sub>n</sub>.

**Problem.** Every compact integral operator admits the norm-convergent singular value expansion Kf = ∑ σ<sub>n</sub> ⟨f, v<sub>n</sub>⟩ u<sub>n</sub>, and truncating at rank r gives the best rank-r approximation with operator error σ<sub>r+1</sub>.

**How the definition helps.** Passing from K to the self-adjoint positive compact operator K\*K unlocks the Hilbert–Schmidt spectral theorem even when K is non-symmetric or quasinilpotent with no eigenvalues (our own). Setting u<sub>n</sub> = Kv<sub>n</sub>/σ<sub>n</sub> automatically builds an orthonormal range basis that diagonalizes K between domain and codomain (our own).

**Wikipedia:** [Singular value decomposition](https://en.wikipedia.org/wiki/Singular_value_decomposition). It says: “It generalizes the eigendecomposition of a square normal matrix with an orthonormal eigenbasis to any m×n matrix. It is related to the polar decomposition, and is a common means for implementing low-rank approximation for matrices.”

**Sources:**

- Erhard Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, I (1907)
- F. Smithies, Integral Equations (Cambridge University Press, 1958)

### Completely monotone kernels guarantee nonnegative Volterra resolvents

**Remember:** Requiring (−1)<sup>n</sup> k<sup>(n)</sup> ≥ 0 writes k = ∫ e<sup>−ts</sup> dμ(s) (μ ≥ 0), forcing a nonnegative Volterra resolvent.

*Rules out counterexamples.* Rank \#5451. MSC 45D05 (Volterra integral equations), 44A10, 45M20. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A smooth function k on (0,∞) is completely monotone if (−1)<sup>n</sup> k<sup>(n)</sup>(t) ≥ 0 for all n ≥ 0 and t &gt; 0; by Bernstein's theorem, this holds iff k(t) = ∫<sub>0</sub><sup>∞</sup> e<sup>−st</sup> dμ(s) for a positive Borel measure μ.

**Problem.** If a Volterra convolution equation u + k ∗ u = f has a completely monotone kernel k, then its resolvent r (solving r + k ∗ r = k) is itself completely monotone and nonnegative, preserving positivity and monotonicity of solutions.

**How the definition helps.** Writing k as a positive mixture of decaying exponentials makes k̂(s) a Stieltjes function whose imaginary part has a definite sign in the upper half-plane (our own). Consequently r̂(s) = k̂(s)/(1 + k̂(s)) stays in the same Stieltjes class, forcing r ≥ 0 automatically (our own).

**Wikipedia:** [Bernstein's theorem on monotone functions](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_on_monotone_functions). It says: “In real analysis, a branch of mathematics, Bernstein's theorem, named after Sergei Bernstein, states that every real-valued function on the half-line \[0, ∞) that is completely monotone is a mixture of exponential functions or in more abstract language, that it is the Laplace transform of a positive Borel measure on \[0, ∞).”

**Sources:**

- Gustaf Gripenberg, Stig-Olof Londen, and Olof Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)
- Jan Prüss, Evolutionary Integral Equations and Applications (Birkhäuser, 1993)

### Volterra series expand causal nonlinear memory operators cleanly

**Remember:** Summing n-fold causal integrals ∫…∫ h<sub>n</sub> ∏ u(τ<sub>i</sub>) generalizes Taylor series to nonlinear memory systems.

*True by definition.* Rank \#8584. MSC 45D05 (Volterra integral equations), 45G10, 93C10. arXiv math.CA, math.OC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Volterra series represents a causal nonlinear input-output map y(t) as a functional power series y(t) = h<sub>0</sub> + ∑<sub>n=1</sub><sup>∞</sup> ∫<sub>0</sub><sup>t</sup> ⋯ ∫<sub>0</sub><sup>t</sup> h<sub>n</sub>(t, τ<sub>1</sub>,…,τ<sub>n</sub>) u(τ<sub>1</sub>)⋯u(τ<sub>n</sub>) dτ<sub>1</sub>⋯dτ<sub>n</sub> with symmetric Volterra kernels h<sub>n</sub>.

**Problem.** Every fading-memory continuous causal operator on uniformly bounded inputs can be uniformly approximated by a finite Volterra polynomial, and analytic nonlinear Volterra integral equations admit convergent Volterra series solutions.

**How the definition helps.** Replacing polynomial powers x<sup>n</sup> with multilinear causal integrals captures both nonlinearity and history interaction across arbitrary lag combinations (our own). Recursively substituting the series into a nonlinear Volterra equation yields triangular linear equations for each kernel h<sub>n</sub> in turn (our own).

**Wikipedia:** [Volterra series](https://en.wikipedia.org/wiki/Volterra_series). It says: “The Volterra series is a model for non-linear behavior similar to the Taylor series. It differs from the Taylor series in its ability to capture "memory" effects.”

**Sources:**

- Vito Volterra, Theory of Functionals and of Integral and Integro-Differential Equations (Blackie, 1930)
- Martin Schetzen, The Volterra and Wiener Theories of Nonlinear Systems (Wiley, 1980)

### Convolution resolvents solve Volterra equations for every forcing

**Remember:** A resolvent r solving r + j ∗ r = j independently of g solves u + j ∗ u = g directly by u = g − r ∗ g.

*True by definition.* Rank \#10969. MSC 45D05 (Volterra integral equations). arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write (j ∗ u)(t) = ∫₀ᵗ j(t − s)u(s) ds. A resolvent kernel for the equation u + j ∗ u = g is a function r with r + j ∗ r = j. It depends on j alone and not on g.

**Problem.** Assume j, r and g are integrable on every interval \[0,T\]. Then g − r ∗ g is the unique locally integrable solution up to equality almost everywhere.

**How the definition helps.** The identity j ∗ r = j − r shows both that g − r ∗ g solves the equation and that any solution u has j ∗ u = r ∗ g (our own). Both steps use only that convolution is associative and commutative.

**Paper or page:** [Comparison between the Cauchy problem and the scattering problem for the Landau damping in the Vlasov-HMF equation](https://arxiv.org/abs/2103.15932v2). It says: “The solution f is then given by f(t) = g(t) − r ∗ g(t).”

**Sources:** none listed.

### Quasinilpotency eliminates Volterra operator eigenvalues

**Remember:** Volterra's operator Vf(x) = ∫<sub>0</sub><sup>x</sup> f(y) dy has spectral radius 0 despite V<sup>n</sup> ≠ 0, so σ(V) = {0} with no eigenvalues.

*True by definition.* Rank \#11708. MSC 45D05 (Volterra integral equations), 47G10. arXiv math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Volterra operator on L²(\[0,1\]) is (Vf)(x) = ∫<sub>0</sub><sup>x</sup> f(y) dy, with Hilbert–Schmidt kernel 1<sub>y ≤ x</sub>. A bounded operator is quasinilpotent if its spectral radius ρ(V) = lim ‖V<sup>n‖</sup><sup>1/n</sup> equals 0 while V<sup>n</sup> ≠ 0 for all n.

**Problem.** The Volterra operator is compact and quasinilpotent with spectrum σ(V) = {0}, operator norm 2/π, and no eigenvalues at all.

**How the definition helps.** By Cauchy's repeated integration formula, V<sup>n</sup> has kernel (x − y)<sup>n−1</sup>/(n − 1)!, whose L² norm decays like 1/n!, forcing ‖V<sup>n‖</sup><sup>1/n</sup> → 0 (our own). Since the spectrum lies inside the disk of radius ρ(V) = 0 and Vf = 0 implies f = 0 almost everywhere, V has no eigenvalues and zero Fredholm resonances (our own).

**Wikipedia:** [Volterra operator](https://en.wikipedia.org/wiki/Volterra_operator). It says: “V has no eigenvalues and therefore, by the spectral theory of compact operators, its spectrum σ(V) = {0}. V is a quasinilpotent operator (that is, the spectral radius, ρ(V), is zero), but it is not nilpotent operator.”

**Sources:**

- I. C. Gohberg and M. G. Krein, Theory and Applications of Volterra Operators in Hilbert Space (AMS, 1970)

### Wiener–Hopf factorization decouples half-line convolutions

**Remember:** Factoring 1 − k̂(ζ) = K\_+(ζ)K\_−(ζ) into analytic half-planes solves half-line convolutions via Liouville's theorem.

*True by definition.* Rank \#2631. MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 30E25, 65R20. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Wiener–Hopf factorization splits a transformed convolution symbol K(ζ) analytic and nonzero in a strip into K(ζ) = K\_+(ζ)K\_−(ζ), where K\_+ and K\_− are analytic and nonzero in overlapping upper and lower half-planes.

**Problem.** Every half-line convolution integral equation u(x) − ∫<sub>0</sub><sup>∞</sup> k(x − y)u(y) dy = f(x) (x &gt; 0) with a factorizable symbol reduces to a single additive split and explicit Fourier inversion.

**How the definition helps.** Fourier transforming the extended equation gives K\_+(ζ)K\_−(ζ)U\_+(ζ) = F\_+(ζ) + V\_−(ζ) in the strip (our own). Dividing by K\_− and splitting F\_+/K\_− = P\_+ + P\_− puts purely upper-half-plane terms on one side and lower-half-plane terms on the other, defining an entire function pinned down by Liouville's theorem (our own).

**Wikipedia:** [Wiener–Hopf method](https://en.wikipedia.org/wiki/Wiener%E2%80%93Hopf_method). It says: “Analytic continuation guarantees that these two functions define a single function analytic in the entire complex plane, and Liouville's theorem implies that this function is”

**Sources:**

- Norbert Wiener and Eberhard Hopf, Über eine Klasse singulärer Integralgleichungen (1931)
- B. Noble, Methods Based on the Wiener–Hopf Technique (Pergamon Press, 1958)

### Symbol winding numbers compute singular integral index

**Remember:** For aI + bS on a closed curve, the winding number of (a − b)/(a + b) equals Fredholm index dim ker − dim coker.

*True by definition.* Rank \#6319. MSC 45E05 (Integral equations with kernels of Cauchy type), 47G10. arXiv math.FA, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For continuous coefficients a, b on a smooth closed Jordan curve Γ with a ± b nonvanishing, the Noether–Muskhelishvili index of the Cauchy singular integral operator T = aI + bS is the winding number κ = (1/(2π)) Δ\_Γ arg((a − b)/(a + b)).

**Problem.** The operator T = aI + bS is Fredholm on L²(Γ) if and only if a + b and a − b never vanish on Γ, and its Fredholm index dim ker T − dim coker T equals κ.

**How the definition helps.** Writing T = (a + b)P\_+ + (a − b)P\_− via the Hardy projections P\_± = (I ± S)/2 reveals that T is Fredholm precisely when both multipliers are invertible (our own). Homotoping (a − b)/(a + b) to z<sup>κ</sup> reduces T modulo compact operators to the shift of degree κ, whose kernel–cokernel balance is visibly κ (our own).

**Wikipedia:** [Singular integral operators on closed curves](https://en.wikipedia.org/wiki/Singular_integral_operators_on_closed_curves). It says: “The Hilbert transform satisfies the jump relations of Plemelj and Sokhotski, which express the original function as the difference between the boundary values of holomorphic functions on the region”

**Sources:**

- Fritz Noether, Über eine Klasse singulärer Integralgleichungen (1921)
- N. I. Muskhelishvili, Singular Integral Equations (2nd ed., Noordhoff, 1953)

### Frequency halves invert Hilbert singular equations

**Remember:** The Hilbert transform multiplies Fourier halves by ±i, so aI + bH is invertible on L²(ℝ) iff a ± ib ≠ 0.

*True by definition.* Rank \#7249. MSC 45E05 (Integral equations with kernels of Cauchy type), 44A15. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hilbert transform H on L²(ℝ) multiplies the Fourier transform by −i on positive frequencies and by i on negative frequencies.

**Problem.** Let a and b be complex constants, and let I be the identity on L²(ℝ). Then aI + bH is invertible exactly when a − ib and a + ib are both nonzero.

**How the definition helps.** On the Fourier side, aI + bH multiplies by a − ib on positive frequencies and by a + ib on negative frequencies (our own). So it has a bounded inverse when both scalars are nonzero (our own). If one scalar is zero, the operator kills every function whose Fourier transform lives on that half-line (our own). The Fourier transform keeps the L² norm, so this multiplier picture is exact (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “the phase of the negative frequency components of u(t) by +90°”

**Sources:** none listed.

### Hadamard finite parts differentiate Cauchy integrals

**Remember:** Subtracting 2f(x)/ε from excised ∫ f(t)/(t − x)² dt gives the exact derivative of the Cauchy principal value.

*True by definition.* Rank \#12595. MSC 45E05 (Integral equations with kernels of Cauchy type), 46F10. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth density f on \[a,b\] and an interior point x, the Cauchy principal value of ∫ f(t)/(t − x) dt is a limit. It integrates outside (x − ε, x + ε) and lets ε decrease to zero. The Hadamard finite part of ∫ f(t)/(t − x)² dt is the x-derivative of that principal value.

**Problem.** At each interior point x, the Hadamard finite part equals the limit of I(ε) − 2f(x)/ε as ε decreases to zero. Here I(ε) is the integral of f(t)/(t − x)² over \[a,b\] outside (x − ε, x + ε).

**How the definition helps.** Differentiating the cutoff integral in x gives I(ε) minus the endpoint term (f(x − ε) + f(x + ε))/ε (our own). By Taylor expansion the endpoint term is 2f(x)/ε + O(ε) (our own). Smoothness makes these derivatives converge locally uniformly in x, so the limit may be differentiated (our own).

**Wikipedia:** [Hadamard regularization](https://en.wikipedia.org/wiki/Hadamard_regularization). It says: “exists, then it may be differentiated with respect to x to obtain the Hadamard finite part integral as follows:”

**Sources:** none listed.

### Squared radii simplify radial Abel inversion

**Remember:** In u = r², Ah(v) = ∫<sub>v</sub><sup>∞</sup> h(u)/√(u − v) du satisfies A²h(v) = π∫<sub>v</sub><sup>∞</sup> h, so one differentiation recovers h.

*True by definition.* Rank \#12863. MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 44A15. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Write a radial profile h as a function of the squared radius u = r². Its Abel transform is Ah(v) = ∫ᵥ<sup>∞</sup> h(u)/√(u − v) du, a kernel that depends only on the difference u − v.

**Problem.** For smooth compactly supported h, applying A twice gives π times the integral of h over \[v,∞). Differentiating and multiplying by −1/π recovers h(v).

**How the definition helps.** By Fubini’s theorem, applying A twice gives the kernel ∫ dσ/√(σ(s − σ)) over 0 &lt; σ &lt; s, a beta integral equal to π (our own). So A²h(v) = π∫ᵥ<sup>∞</sup> h(u) du, and differentiating recovers h (our own). The squared-radius change of variable matches this kernel to the usual radial projection (our own).

**Wikipedia:** [Abel transform](https://en.wikipedia.org/wiki/Abel_transform). It says: “The Abel transform of a function f(r) is given by”

**Sources:** none listed.

### Sonine kernel pairs invert Volterra convolution

**Remember:** Kernels k, h on (0,∞) with k ∗ h = 1 give h ∗ (k ∗ f) = 1 ∗ f by associativity, so differentiating recovers f.

*True by definition.* Rank \#13197. MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)). arXiv math.CA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Kernels k and h on (0,∞) form a Sonine pair if k ∗ h = 1 almost everywhere, where (k ∗ h)(t) = ∫₀ᵗ k(t − s)h(s) ds.

**Problem.** Let k and h form a Sonine pair, and let k, h and f be integrable on every interval \[0,T\]. Then differentiating the absolutely continuous representative of h ∗ (k ∗ f) recovers f almost everywhere.

**How the definition helps.** Associativity, justified by Fubini’s theorem, gives h ∗ (k ∗ f) = 1 ∗ f, the integral of f from 0 to t (our own). The Lebesgue differentiation theorem then returns f almost everywhere (our own).

**Paper or page:** [Trends, Directions for Further Research, and Some Open Problems of Fractional Calculus](https://arxiv.org/abs/2108.04241v1). It says: “\\begin{equation}   (\\mathbb {D}<sub>(k)</sub>\\,  \\mathbb {I}<sub>(\\kappa )</sub>\\,  f) (t) = f(t),\\  f\\in C<sub>-1</sub>(0,+\\infty ),\\  t&gt;0,\\end{equation}”

**Sources:** none listed.

### Prescribed total mass fixes finite Hilbert ambiguity

**Remember:** On (−1,1), finite Hilbert kills 1/√(1 − t²), so fixing total mass ∫ w(t) dt pins down a unique density.

*Rules out counterexamples.* Rank \#13459. MSC 45E05 (Integral equations with kernels of Cauchy type), 42A50. arXiv math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The finite Hilbert transform of a density w on (−1,1) is the principal value of ∫ w(t)/(x − t) dt, for x in (−1,1). The mass of w is ∫ w(t) dt over (−1,1).

**Problem.** Fix an integer n ≥ 0, a real mass m, and a real polynomial g of degree at most n. Exactly one polynomial p of degree at most n+1 gives a density p(t)/√(1−t²) with mass m and finite Hilbert transform g.

**How the definition helps.** The finite Hilbert transform of 1/√(1 − t²) is zero, so it cannot see the constant term of p. In our own calculation, it sends a monic numerator of degree d ≥ 1 to a polynomial of degree d − 1 with leading coefficient −π. So g fixes every nonconstant coefficient of p. The mass then fixes the constant c, which adds πc to the mass.

**Paper or page:** [On the Local Regularity of the Hilbert Transform](https://arxiv.org/abs/2308.11947v3). It says: “p.v. ∫₋₁¹ 1/(√(1−t²) (x−t)) dt = 0 if \|x\|&lt;1,”

**Sources:** none listed.

### Matrix Riemann–Hilbert problems reformulate singular integral systems

**Remember:** Casting a singular integral system as matrix jump Y\_+ = Y\_- V turns solvability into analytic factorization.

*True by definition.* Rank \#2677. MSC 45F15 (Systems of singular linear integral equations), 30E25, 45E05. arXiv math.CV, math.AP, nlin.SI. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A matrix Riemann–Hilbert problem on an oriented contour Σ seeks a matrix function Y(z), holomorphic on ℂ \\ Σ with prescribed behavior at infinity, whose boundary limits satisfy the multiplicative jump Y\_+(t) = Y\_-(t)V(t) on Σ.

**Problem.** Every system of Cauchy singular integral equations A(t)φ(t) + B(t)(Sφ)(t) = f(t) is equivalent to a matrix Riemann–Hilbert jump problem with V = (A − B)<sup>−1</sup>(A + B), unlocking steepest-descent asymptotics and integrable-system inversions.

**How the definition helps.** Representing φ as the jump Φ\_+ − Φ\_- of a Cauchy integral turns the singular integral Sφ into Φ\_+ + Φ\_-, converting an integral equation into an algebraic boundary jump (our own). Factoring V = V\_- V\_+ then reduces the system to Liouville's theorem (our own).

**Wikipedia:** [Riemann–Hilbert problem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_problem). It says: “Specifically, a Riemann–Hilbert problem is a boundary value problem for a holomorphic function on the complement of an oriented contour in the complex plane, with prescribed jump discontinuities across the contour.”

**Sources:**

- N. I. Muskhelishvili, Singular Integral Equations (2nd ed., Noordhoff, 1953)
- Percy Deift, Orthogonal Polynomials and Random Matrices: A Riemann–Hilbert Approach (AMS, 1999)

### Matrix Fourier symbols invert coupled singular convolution systems

**Remember:** Nonvanishing matrix Fourier symbol det M(ξ) ≠ 0 on S<sup>n−1</sup> makes singular convolution systems invertible.

*True by definition.* Rank \#7306. MSC 45F15 (Systems of singular linear integral equations), 42B20, 45E05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A system of singular integral equations of convolution type on ℝ<sup>n</sup> has the form A u + K ∗ u = f where K is a matrix of Calderón–Zygmund principal-value kernels; its symbol is the homogeneous degree-0 matrix multiplier M(ξ) = A + K̂(ξ).

**Problem.** Whenever the matrix symbol M(ξ) is smooth on S<sup>n−1</sup> and satisfies the ellipticity condition det M(ξ) ≠ 0 everywhere on S<sup>n−1</sup>, the singular integral system is boundedly invertible on L<sup>p</sup>(ℝ<sup>n</sup>)<sup>m</sup> for all 1 &lt; p &lt; ∞.

**How the definition helps.** Translation invariance diagonalizes the singular convolution into matrix multiplication by M(ξ) in frequency space (our own). Inverting the matrix M(ξ)<sup>−1</sup> yields another smooth degree-0 Mihlin multiplier, giving an explicit singular integral inverse (our own).

**Wikipedia:** [Singular integral operators of convolution type](https://en.wikipedia.org/wiki/Singular_integral_operators_of_convolution_type). It says: “In mathematics, singular integral operators of convolution type are the singular integral operators that arise on Rn and Tn through convolution by distributions; equivalently, they are the singular integral operators that commute with translations.”

**Sources:**

- S. G. Mikhlin and S. Prössdorf, Singular Integral Operators (Springer, 1986)
- Elias M. Stein, Singular Integrals and Differentiability Properties of Functions (Princeton University Press, 1970)

### Dyson time-ordering converts coupled evolution integrals into exponentials

**Remember:** Time-ordering T turns iterated Volterra integrals for U = I − i∫ HU into T exp(−i∫ H) with cocycle law.

*True by definition.* Rank \#7364. MSC 45F05 (Systems of nonsingular linear integral equations), 81Q15, 45D05. arXiv math-ph, quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a time-dependent operator or matrix family H(t), the time-ordered product T\[H(t<sub>1</sub>)⋯H(t<sub>n</sub>)\] reorders factors by decreasing time argument, writing the Dyson series for U(t,t<sub>0</sub>) = I − i ∫<sub>t<sub>0</sub></sub><sup>t</sup> H(s)U(s,t<sub>0</sub>) ds as ∑<sub>n=0</sub><sup>∞</sup> ((−i)<sup>n</sup>/n!) ∫⋯∫ T\[H(t<sub>1</sub>)⋯H(t<sub>n</sub>)\] dt<sub>1</sub>⋯dt<sub>n</sub>.

**Problem.** Time ordering collapses coupled noncommuting evolution integral equations into the formal time-ordered exponential T exp(−i ∫<sub>t<sub>0</sub></sub><sup>t</sup> H(s) ds), preserving the cocycle law U(t,r)U(r,s) = U(t,s) and perturbative diagram expansions.

**How the definition helps.** Because the n! permutations of \[t<sub>0</sub>, t\]<sup>n</sup> partition the cube into n! copies of the simplex t<sub>0</sub> ≤ s<sub>n</sub> ≤ … ≤ s<sub>1</sub> ≤ t, inserting T replaces nested limits by symmetric box integrals divided by n! (our own). Each perturbative order then factors cleanly into coupled interaction propagators (our own).

**Wikipedia:** [Dyson series](https://en.wikipedia.org/wiki/Dyson_series). It says: “In scattering theory, a part of mathematical physics, the Dyson series, formulated by Freeman Dyson, is a perturbative expansion of the time evolution operator in the interaction picture.”

**Sources:**

- Freeman J. Dyson, The radiation theories of Tomonaga, Schwinger, and Feynman (Phys. Rev., 1949)
- Michael Reed and Barry Simon, Methods of Modern Mathematical Physics II (Academic Press, 1975)

### Fractional integral operators match dual equations to a common kernel

**Remember:** Weighted Erdélyi–Kober fractional integrals match mismatched weights to merge dual equations into one.

*True by definition.* Rank \#11002. MSC 45F10 (Dual, triple, etc., integral and series equations), 26A33, 45E10. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Erdélyi–Kober fractional integrals generalize Riemann–Liouville operators with power weights, shifting the order ν and radial power α of Hankel and Mellin kernels while preserving support on (0,1) or (1,∞).

**Problem.** Sneddon's operator method transforms a pair of dual integral equations with mismatched weights on (0,1) and (1,∞) into a single invertible integral transform over all of (0,∞).

**How the definition helps.** Because the inner fractional operator acts only on (0,1) and the outer Weyl-type fractional operator acts only on (1,∞), each can be applied to its own half of the dual equation without leaking across r = 1 (our own). Once both halves share the same order and weight, the inverse transform solves the system immediately (our own).

**Wikipedia:** [Fractional calculus](https://en.wikipedia.org/wiki/Fractional_calculus). It says: “In mathematics, fractional calculus is the branch of analysis that studies the several different possibilities of defining real number powers or complex number powers of the differentiation operator”

**Sources:**

- Ian N. Sneddon, Mixed Boundary Value Problems in Potential Theory (North-Holland, 1966)
- Stefan G. Samko, Anatoly A. Kilbas, and Oleg I. Marichev, Fractional Integrals and Derivatives (Gordon and Breach, 1993)

### Mixed boundary splits formulate dual integral equations

**Remember:** An Abel ansatz on (0,a) satisfies the exterior dual Hankel condition identically and leaves one Fredholm equation.

*Makes the theorem clean to state or prove.* Rank \#13434. MSC 45F10 (Dual, triple, etc., integral and series equations), 45H05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Dual integral equations pair two distinct integral relations for one transform unknown A(ξ) on complementary intervals, such as ∫<sub>0</sub><sup>∞</sup> w(ξ)A(ξ)J\_ν(rξ) dξ = f(r) for 0 &lt; r &lt; a and ∫<sub>0</sub><sup>∞</sup> A(ξ)J\_ν(rξ) dξ = 0 for r &gt; a, arising from mixed Dirichlet–Neumann boundary conditions.

**Problem.** Expressing A(ξ) as a cosine or fractional Abel integral of an auxiliary function g supported on (0,a) satisfies the r &gt; a equation identically and reduces the r &lt; a equation to a single second-kind Fredholm equation for g.

**How the definition helps.** Discontinuous Weber–Schafheitlin integrals vanish identically on r &gt; a for any density g supported on (0,a), eliminating half of the dual system by construction (our own). Substituting that ansatz into the r &lt; a equation cancels the singular weight w(ξ) via Abel inversion, leaving a nonsingular Fredholm equation on \[0,a\] (our own).

**Wikipedia:** [Mixed boundary condition](https://en.wikipedia.org/wiki/Mixed_boundary_condition). It says: “Precisely, in a mixed boundary value problem, the solution is required to satisfy a Dirichlet or a Neumann boundary condition in a mutually exclusive way on disjoint parts of the boundary.”

**Sources:**

- Ian N. Sneddon, Mixed Boundary Value Problems in Potential Theory (North-Holland, 1966)

### Leray–Schauder degree turns a priori bounds into nonlinear existence

**Remember:** Homotopy-invariant Leray–Schauder degree turns a uniform a priori bound on u = tK(u) into existence.

*True by definition.* Rank \#2724. MSC 45G10 (Other nonlinear integral equations), 47H11, 35A16. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Leray–Schauder degree deg(I − K, Ω, 0) is an integer invariant defined for compact nonlinear perturbations of the identity on a bounded open set Ω ⊂ X with no zeros on ∂Ω, constructed by finite-dimensional Brouwer degree approximation.

**Problem.** By the Leray–Schauder continuation principle, if every solution of the homotopy family u = tK(u) (0 ≤ t ≤ 1) satisfies a uniform a priori bound ‖u‖ &lt; R, then u = K(u) has at least one solution.

**How the definition helps.** The a priori bound keeps zeros off the sphere ∂B<sub>R</sub> throughout the homotopy t ∈ \[0,1\], locking deg(I − K, B<sub>R</sub>, 0) = deg(I, B<sub>R</sub>, 0) = 1 (our own). Nonzero degree guarantees a solution without needing to construct a self-mapped convex ball (our own).

**Wikipedia:** [Topological degree theory](https://en.wikipedia.org/wiki/Topological_degree_theory). It says: “There are different types of degree for different types of maps: e.g. for maps between Banach spaces there is the Brouwer degree in Rn, the Leray-Schauder degree for compact mappings in normed spaces, the coincidence degree and various other types.”

**Sources:**

- Jean Leray and Juliusz Schauder, Topologie et équations fonctionnelles (Ann. Sci. ÉNS, 1934)
- Klaus Deimling, Nonlinear Functional Analysis (Springer, 1985)

### Compactness replaces contraction via Schauder fixed points

**Remember:** A compact nonlinear integral map with an a priori bound on u = tT(u) has a fixed point with no Lipschitz bound.

*Rules out counterexamples.* Rank \#4695. MSC 45G10 (Other nonlinear integral equations), 47H10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nonlinear integral operator T on a Banach space X is completely continuous (compact) if it is continuous and maps every bounded set into a precompact set (typically verified by Arzelà–Ascoli equicontinuity).

**Problem.** By Schauder's theorem, any completely continuous self-map of a nonempty closed bounded convex set has a fixed point; by Leray–Schauder (Schaefer), a uniform bound on all solutions of u = tT(u) (0 ≤ t ≤ 1) guarantees a solution of u = T(u).

**How the definition helps.** Precompactness lets T be approximated uniformly on bounded sets by finite-dimensional Schauder projections, where Brouwer's theorem produces approximate fixed points that pass to a true limit (our own). Thus mere continuity and growth bounds replace the brittle contraction constant q &lt; 1 (our own).

**Wikipedia:** [Schauder fixed-point theorem](https://en.wikipedia.org/wiki/Schauder_fixed-point_theorem). It says: “Let f be a continuous and compact mapping of a Banach space X into itself, such that the set {x∈X:x=λf(x) for some 0≤λ≤1} is bounded. Then f has a fixed point.”

**Sources:**

- Juliusz Schauder, Der Fixpunktsatz in Funktionalräumen (1930)
- Jean Leray and Juliusz Schauder, Topologie et équations fonctionnelles (1934)

### Variational Hammerstein functionals turn integral equations into minima

**Remember:** Writing u + K f(u) = 0 as Euler–Lagrange of ½‖v‖² + ∫ F(K<sup>1/2</sup>v) proves existence from coercivity.

*True by definition.* Rank \#5504. MSC 45G10 (Other nonlinear integral equations), 49J27, 47J30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a symmetric positive compact kernel K = A<sup>2</sup> and potential F(x,u) = ∫<sub>0</sub><sup>u</sup> f(x,s) ds, the Hammerstein–Golomb variational functional is E(v) = (1/2)‖v‖<sup>2</sup> + ∫ F(x, (Av)(x)) dx on L<sup>2</sup>.

**Problem.** Whenever F grows below the negative principal eigenvalue so E is coercive and weakly lower semicontinuous, the direct method yields a global minimizer v\*, and u\* = Av\* solves the nonlinear Hammerstein integral equation u + K f(u) = 0.

**How the definition helps.** Symmetrizing K = A<sup>2</sup> puts the compact operator A inside the nonlinearity so weak convergence v<sub>n</sub> ⇀ v becomes strong convergence Av<sub>n</sub> → Av, making the nonlinear integral weakly continuous (our own). Coercivity then gives a minimizer whose vanishing first variation is precisely u + K f(u) = 0 (our own).

**Wikipedia:** [Direct method in the calculus of variations](https://en.wikipedia.org/wiki/Direct_method_in_the_calculus_of_variations). It says: “In mathematics, the direct method in the calculus of variations is a general method for constructing a proof of the existence of a minimizer for a given functional, introduced by Stanisław Zaremba and David Hilbert around 1900.”

**Sources:**

- Adolf Hammerstein, Nichtlineare Integralgleichungen nebst Anwendungen (Acta Math., 1930)
- M. M. Vainberg, Variational Methods for the Study of Nonlinear Operators (Holden-Day, 1964)

### Contraction-plus-compact splittings solve perturbed nonlinear equations

**Remember:** Splitting T = A + B into contraction A and compact B gives fixed points via compact map (I − A)<sup>−1</sup>B.

*Makes the theorem clean to state or prove.* Rank \#7427. MSC 45G05 (Singular nonlinear integral equations), 45G10, 47H10. arXiv math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Krasnosel'skii's sum structure considers an operator T = A + B on a nonempty closed bounded convex subset C of a Banach space where A is a contraction, B is continuous with compact image, and Ax + By ∈ C for all x, y ∈ C.

**Problem.** Every such sum T = A + B has at least one fixed point in C, proving existence for neutral, singular, and perturbed nonlinear integral equations where the full operator is neither a contraction nor compact.

**How the definition helps.** Because A is a contraction, I − A is invertible with continuous inverse, turning x = Ax + Bx directly into the compact fixed-point equation x = (I − A)<sup>−1</sup>Bx (our own). Schauder's fixed-point theorem then finishes the proof in one step (our own).

**Wikipedia:** [Fixed-point theorems in infinite-dimensional spaces](https://en.wikipedia.org/wiki/Fixed-point_theorems_in_infinite-dimensional_spaces). It says: “In mathematics, a number of fixed-point theorems in infinite-dimensional spaces generalise the Brouwer fixed-point theorem.”

**Sources:**

- M. A. Krasnosel'skii, Two remarks on the method of successive approximations (Uspekhi Mat. Nauk, 1955)
- D. R. Smart, Fixed Point Theorems (Cambridge University Press, 1974)

### Carathéodory conditions make discontinuous nonlinear kernels integrable

**Remember:** Measurable in (x,y) and continuous in u guarantees nonlinear superposition preserves L<sup>p</sup> continuity.

*Rules out counterexamples.* Rank \#10073. MSC 45G05 (Singular nonlinear integral equations), 45G10, 47H30. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A nonlinear kernel K(x,y,u) (or integrand f(x,u)) satisfies the Carathéodory condition if it is measurable in the spatial variables for each u and continuous in u for almost every spatial point.

**Problem.** Under the Carathéodory condition and a polynomial growth bound, the nonlinear superposition operator maps L<sup>p</sup> into L<sup>q</sup> continuously and boundedly, letting singular and discontinuous Hammerstein and Urysohn integral equations be solved in L<sup>p</sup>.

**How the definition helps.** Requiring continuity only in the dependent variable u—while allowing arbitrary measurable singularities in (x,y)—is the exact minimal hypothesis that maps measurable functions to measurable functions without forcing continuity of the kernel (our own). Vitali's convergence theorem then yields L<sup>p</sup> continuity automatically (our own).

**Wikipedia:** [Carathéodory's existence theorem](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_existence_theorem). It says: “Peano's theorem requires that the right-hand side of the differential equation be continuous, while Carathéodory's theorem shows existence of solutions (in a more general sense) for some discontinuous equations.”

**Sources:**

- M. A. Krasnosel'skii, Topological Methods in the Theory of Nonlinear Integral Equations (Pergamon, 1964)
- Jürgen Appell and Petr P. Zabrejko, Nonlinear Superposition Operators (Cambridge University Press, 1990)

### Exponential Bielecki norms contract Volterra iteration

**Remember:** Weighting by sup exp(−at)\|u(t)\| with a &gt; L shrinks Volterra's Lipschitz factor to L/a &lt; 1 on any \[0,T\].

*True by definition.* Rank \#11040. MSC 45G10 (Other nonlinear integral equations), 45D05, 47H09. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The exponentially weighted norm of a continuous function u on \[0,T\] is sup exp(−at)\|u(t)\|, with a &gt; 0, which discounts later times. We use it for the map Φ(u)(t) = f(t) + ∫₀ᵗ G(t,s,u(s)) ds.

**Problem.** Assume f and G are continuous and \|G(t,s,v) − G(t,s,w)\| ≤ L\|v − w\| whenever 0 ≤ s ≤ t ≤ T. If a &gt; L, iterating Φ from any continuous function converges geometrically to its unique fixed point.

**How the definition helps.** The weight turns the error at a past time s into the factor exp(−a(t − s)), whose integral over s is at most 1/a. With the Lipschitz bound, Φ is a contraction with factor L/a &lt; 1 in the weighted norm (our own). This norm is equivalent to the supremum norm, so the space is complete, and Banach’s fixed-point theorem applies.

**Wikipedia:** [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem). It says: “the most difficult part is typically to define X properly so that T(X) ⊆ X.”

**Sources:**

- [Mihály Bessenyei and Zsolt Páles. Applications of the Bielecki renorming technique.](https://doi.org/10.1007/s11784-020-00845-x)

### Ornstein–Zernike closures couple liquid correlations into nonlinear systems

**Remember:** Splitting h = c + ρ(c ∗ h) and coupling closure c = Φ(h) closes fluid correlations as a solvable system.

*True by definition.* Rank \#11080. MSC 45G15 (Systems of nonlinear integral equations), 82B21. arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The Ornstein–Zernike equation defines the direct correlation function c(r) implicitly from the total pair correlation h(r) via h = c + ρ(c ∗ h), which becomes a closed system of nonlinear integral equations when paired with a closure such as Percus–Yevick or hypernetted-chain.

**Problem.** Decoupling short-range direct correlations from long-range indirect chains makes the structure factor S(k) = 1/(1 − ρĉ(k)) algebraic in Fourier space and yields exact analytical solutions for hard-sphere fluids under Percus–Yevick closure.

**How the definition helps.** Because h(r) decays slowly near criticality while c(r) stays short-ranged like the pair potential, defining c via the convolution identity isolates the short-range physics (our own). Alternately applying Fourier algebra to the linear OZ relation and pointwise evaluation to the nonlinear closure makes Picard iteration converge rapidly (our own).

**Wikipedia:** [Ornstein–Zernike equation](https://en.wikipedia.org/wiki/Ornstein%E2%80%93Zernike_equation). It says: “In statistical mechanics, the Ornstein–Zernike (OZ) equation is an integral equation introduced by Leonard Ornstein and Frits Zernike that relates different correlation functions with each other.”

**Sources:**

- Jean-Pierre Hansen and Ian R. McDonald, Theory of Simple Liquids (4th ed., Academic Press, 2013)
- L. S. Ornstein and F. Zernike, Accidental deviations of density and opalescence at the critical point of a single substance (1914)

### Nemytskii operators factor Hammerstein nonlinearity

**Remember:** Factoring u = K(F(u)) into linear K and pointwise Nemytskii F pairs L<sup>p</sup> growth bounds with K's compactness.

*True by definition.* Rank \#12003. MSC 45G10 (Other nonlinear integral equations), 47H30. arXiv math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Hammerstein integral equation u(x) = ∫\_Ω K(x,y)f(y,u(y)) dy factors as u = K(F(u)), where K is a linear integral operator and (Fu)(y) = f(y,u(y)) is the Nemytskii superposition operator generated by a Carathéodory function f.

**Problem.** If f satisfies the growth bound \|f(y,u)\| ≤ a(y) + b\|u\|<sup>p/q</sup> with a ∈ L<sup>q</sup>(Ω), then F maps L<sup>p</sup>(Ω) continuously and boundedly into L<sup>q</sup>(Ω), so composing with a compact K: L<sup>q</sup> → L<sup>p</sup> yields a completely continuous Hammerstein operator.

**How the definition helps.** Separating the nonlinear pointwise composition F from the linear integration K isolates all measurability and growth checks inside Krasnoselskii's theorem for Nemytskii operators (our own). Once F sends bounded sets to bounded sets continuously, K's linear compactness supplies precompactness for Schauder or degree theory (our own).

**Wikipedia:** [Nemytskii operator](https://en.wikipedia.org/wiki/Nemytskii_operator). It says: “Given a function f satisfying the Carathéodory conditions and a function u : Ω → Rm, define a new function F(u) : Ω → R by The function F is called a Nemytskii operator.”

**Sources:**

- M. A. Krasnoselskii, Topological Methods in the Theory of Nonlinear Integral Equations (Pergamon, 1964)
- Adolf Hammerstein, Nichtlineare Integralgleichungen nebst Anwendungen (1930)

### Reciprocal form stabilizes Chandrasekhar's nonlinear H-equation

**Remember:** Rewriting H(μ) = 1 + μH∫ Ψ(t)H(t)/(μ + t) dt in 1/H form yields a monotone contraction on positive functions.

*True by definition.* Rank \#13410. MSC 45G05 (Singular nonlinear integral equations), 45G10. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Chandrasekhar's H-equation for radiative scattering on \[0,1\] is H(μ) = 1 + μH(μ)∫<sub>0</sub><sup>1</sup> (Ψ(t)/(μ + t))H(t) dt with characteristic function Ψ ≥ 0 satisfying ∫<sub>0</sub><sup>1</sup> Ψ(t) dt ≤ 1/2, rewritten via its reciprocal identity 1/H(μ) = √(1 − 2∫Ψ) + ∫<sub>0</sub><sup>1</sup> (tΨ(t)/(μ + t))H(t) dt.

**Problem.** In the non-conservative regime ∫<sub>0</sub><sup>1</sup> Ψ &lt; 1/2, fixed-point iteration on the reciprocal form converges monotonically and geometrically to the unique minimal positive continuous solution H on \[0,1\].

**How the definition helps.** Splitting μ/(μ + t) = 1 − t/(μ + t) and integrating against Ψ eliminates the product H(μ)H(t) in favor of 1/H(μ) on the left (our own). The resulting operator is strictly order-reversing and bounded below by √(1 − 2∫Ψ) &gt; 0, giving immediate contraction and numerical stability where the original quadratic form diverges (our own).

**Wikipedia:** [Chandrasekhar's H-function](https://en.wikipedia.org/wiki/Chandrasekhar%27s_H-function). It says: “An alternate form which would be more useful in calculating the H function numerically by iteration was derived by Chandrasekhar”

**Sources:**

- S. Chandrasekhar, Radiative Transfer (Oxford University Press, 1950)
- C. T. Kelley, Approximation of solutions of some quadratic integral equations in transport theory (1982)

### Skew product coupling preserves Hammerstein monotonicity

**Remember:** Lifting u + K(F(u)) = 0 to A(u,v) = (F(u) − v, K(v) + u) cancels cross-terms, preserving monotonicity.

*True by definition.* Rank \#13437. MSC 45G10 (Other nonlinear integral equations), 45G15, 47H05. arXiv math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A map F on a real Hilbert space is monotone if ⟨F(u) − F(w), u − w⟩ ≥ 0 for all u and w. It is strongly monotone with constant η &gt; 0 if the same pairing is at least η‖u − w‖². For maps F and K, let A(u,v) = (F(u) − v, K(v) + u), whose zeros solve u + K(F(u)) = 0.

**Problem.** If F and K are monotone, then A is monotone for the product inner product. If they are strongly monotone with constants η<sub>F</sub> and η<sub>K</sub>, then A is strongly monotone with constant min{η<sub>F</sub>, η<sub>K</sub>}.

**How the definition helps.** The coupling terms −v and +u have opposite signs, so they cancel when A is paired with a difference of points (our own). Only the pairings for F and K remain (our own). Their lower bounds add to η<sub>F</sub>‖u − u′‖² + η<sub>K</sub>‖v − v′‖², which is at least min{η<sub>F</sub>, η<sub>K</sub>} times the squared product norm.

**Paper or page:** [Algorithm for equations of Hammerstein type and applications](https://arxiv.org/abs/2112.07117v1). It says: “Then A is a (p, η)-strongly monotone mapping, where η := min{η₁, η₂}.”

**Sources:**

- [M. O. Aibinu, S. C. Thakur, S. Moyo. Algorithm for equations of Hammerstein type and applications](https://arxiv.org/abs/2112.07117v1)

### Admissible wavelet kernels invert continuous transforms by their own adjoint

**Remember:** Admissibility ∫ \|ψ̂(ω)\|²/\|ω\| dω &lt; ∞ makes continuous wavelet integrals invertible by their own adjoint.

*Rules out counterexamples.* Rank \#6370. MSC 45H05 (Integral equations with miscellaneous special kernels), 42C40, 45P05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The continuous wavelet transform of f ∈ L<sup>2</sup>(ℝ) with mother wavelet ψ is W\_ψ f(a,b) = \|a\|<sup>−1/2</sup> ∫ f(t) conj(ψ((t − b)/a)) dt; ψ is admissible if C\_ψ = ∫<sub>−∞</sub><sup>∞</sup> \|ψ̂(ω)\|<sup>2</sup> \|ω\|<sup>−1</sup> dω &lt; ∞ (in particular ∫ ψ = 0).

**Problem.** By Calderón's reproducing formula, whenever C\_ψ &lt; ∞, W\_ψ is a constant multiple of an isometry from L<sup>2</sup>(ℝ) into L<sup>2</sup>(ℝ × ℝ<sup>\*</sup>, da db / a<sup>2</sup>), and f is reconstructed exactly by integrating W\_ψ f against the same wavelet kernel.

**How the definition helps.** Using Plancherel in the translation variable b turns ∫ \|W\_ψ f(a,b)\|<sup>2</sup> db into ∫ \|f̂(ω)\|<sup>2</sup> \|ψ̂(aω)\|<sup>2</sup> dω (our own). Integrating over the scale-invariant Haar measure da/a<sup>2</sup> factors out the constant C\_ψ independently of ω, proving exact adjoint inversion in two lines (our own).

**Wikipedia:** [Continuous wavelet transform](https://en.wikipedia.org/wiki/Continuous_wavelet_transform). It says: “In mathematics, the continuous wavelet transform (CWT) is a formal (i.e., non-numerical) tool that provides an overcomplete representation of a signal by letting the translation and scale parameter of the wavelets vary continuously.”

**Sources:**

- Ingrid Daubechies, Ten Lectures on Wavelets (SIAM, 1992)
- Stéphane Mallat, A Wavelet Tour of Signal Processing (3rd ed., Academic Press, 2009)

### Stieltjes kernels invert moment integrals via complex boundary jumps

**Remember:** Extending ∫ dμ(t)/(t − z) to ℂ \\ ℝ recovers μ directly from imaginary boundary jumps across the cut.

*True by definition.* Rank \#9392. MSC 45H05 (Integral equations with miscellaneous special kernels), 44A15, 30E20. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Stieltjes transform of a measure μ on \[0,∞) is S\_μ(z) = ∫<sub>0</sub><sup>∞</sup> (t − z)<sup>−1</sup> dμ(t) for z ∈ ℂ \\ \[0,∞), which on the negative real axis equals the iterated Laplace transform ℒ(ℒμ).

**Problem.** By the Stieltjes–Perron inversion formula, μ(\[a,b\]) is recovered explicitly from the limit (1/π) ∫<sub>a</sub><sup>b</sup> Im S\_μ(t + iε) dt as ε ↓ 0, solving the Stieltjes moment problem and spectral-measure reconstruction in random matrix theory.

**How the definition helps.** The imaginary part of (t − x − iε)<sup>−1</sup> is precisely the Poisson kernel ε/((t − x)<sup>2</sup> + ε<sup>2</sup>) (our own). Letting ε ↓ 0 therefore acts as an approximate identity that extracts the measure density pointwise across the branch cut (our own).

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation). It says: “In mathematics, the Stieltjes transformation Sρ(z) of a measure of density ρ on a real interval I is the function of the complex variable z defined outside I”

**Sources:**

- David Vernon Widder, The Laplace Transform (Princeton University Press, 1941)
- N. I. Akhiezer, The Classical Moment Problem (Oliver &amp; Boyd, 1965)

### Prolate spheroidal operators commute with sinc kernels

**Remember:** The finite sinc kernel commutes with a Sturm–Liouville ODE, sharing simple prolate spheroidal eigenfunctions.

*True by definition.* Rank \#12038. MSC 45H05 (Integral equations with miscellaneous special kernels), 45C05. arXiv math.CA, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The time- and band-limiting integral operator on \[−1,1\] has kernel sin(c(x − y))/(π(x − y)), and commutes with the second-order prolate spheroidal differential operator L<sub>c</sub> u = −((1 − x²)u')' + c²x² u.

**Problem.** All eigenvalues 1 &gt; λ<sub>0</sub>(c) &gt; λ<sub>1</sub>(c) &gt; ⋯ &gt; 0 of the sinc integral operator are simple, and its eigenfunctions are the prolate spheroidal wave functions computed directly from the Sturm–Liouville ODE.

**How the definition helps.** Integrating by parts twice verifies that L<sub>c</sub> commutes with the sinc integral operator (Slepian–Pollak's commuting miracle) (our own). Because every Sturm–Liouville eigenvalue of L<sub>c</sub> is simple, its unique eigenfunctions must automatically diagonalize the integral operator as well (our own).

**Wikipedia:** [Prolate spheroidal wave function](https://en.wikipedia.org/wiki/Prolate_spheroidal_wave_function). It says: “In signal processing, the prolate spheroidal wave functions are useful as eigenfunctions of a time-limiting operation followed by a low-pass filter.”

**Sources:**

- D. Slepian and H. O. Pollak, Prolate spheroidal wave functions, Fourier analysis and uncertainty, I (1961)

### Kontorovich–Lebedev kernels diagonalize wedge diffraction equations

**Remember:** Integrating against Bessel K<sub>iτ</sub>(kr) turns radial Helmholtz wedge equations into algebraic division in τ.

*True by definition.* Rank \#12414. MSC 45H05 (Integral equations with miscellaneous special kernels), 44A15, 33C10. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Kontorovich–Lebedev transform maps f on (0,∞) to g(τ) = ∫<sub>0</sub><sup>∞</sup> K<sub>iτ</sub>(x) f(x) x<sup>−1</sup> dx using the modified Bessel function of the second kind with purely imaginary index iτ.

**Problem.** Its exact inversion f(x) = (2/π<sup>2</sup>) ∫<sub>0</sub><sup>∞</sup> τ sinh(πτ) K<sub>iτ</sub>(x) g(τ) dτ diagonalizes the radial operator x<sup>2</sup> d<sup>2</sup>/dx<sup>2</sup> + x d/dx − x<sup>2</sup> into multiplication by −τ<sup>2</sup>, solving electromagnetic and acoustic diffraction by wedges.

**How the definition helps.** Because K<sub>iτ</sub>(x) satisfies the modified Bessel equation with eigenvalue −τ<sup>2</sup> and decays exponentially as x → ∞, integrating by parts diagonalizes the radial Helmholtz operator on a wedge (our own). Boundary conditions on the two wedge faces then decouple into scalar equations for each τ (our own).

**Wikipedia:** [Kontorovich–Lebedev transform](https://en.wikipedia.org/wiki/Kontorovich%E2%80%93Lebedev_transform). It says: “In mathematics, the Kontorovich–Lebedev transform is an integral transform which uses a Macdonald function (modified Bessel function of the second kind) with imaginary index as its kernel.”

**Sources:**

- N. N. Lebedev, Special Functions and Their Applications (Dover, 1972)
- Semyon B. Yakubovich, Index Transforms (World Scientific, 1996)

### Carleman's logarithmic equation hinges on interval capacity

**Remember:** Interval capacity (b − a)/4 = 1 is the lone critical length where ∫<sub>a</sub><sup>b</sup> ln\|x − t\|y(t) dt = f(x) loses uniqueness.

*Rules out counterexamples.* Rank \#12758. MSC 45H05 (Integral equations with miscellaneous special kernels), 45E05. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Carleman's integral equation is the first-kind logarithmic equation ∫<sub>a</sub><sup>b</sup> ln\|x − t\| y(t) dt = f(x) on a finite interval \[a,b\], whose logarithmic capacity is (b − a)/4.

**Problem.** Whenever b − a ≠ 4, Carleman's equation has a unique explicit closed-form solution; when b − a = 4, the kernel acquires the nonzero nullfunction 1/√((x − a)(b − x)) and solvability requires one orthogonality condition on f.

**How the definition helps.** Differentiating converts the logarithmic kernel into the finite Hilbert kernel 1/(x − t), determining y(x) up to a constant multiple of 1/√((x − a)(b − x)) (our own). Integrating against ln\|x − t\| multiplies that arcsine density by π ln((b − a)/4), which vanishes precisely at the critical length b − a = 4 (our own).

**Wikipedia:** [Carleman's equation](https://en.wikipedia.org/wiki/Carleman%27s_equation). It says: “In mathematics, Carleman's equation is a Fredholm integral equation of the first kind with a logarithmic kernel. Its solution was first given by Torsten Carleman in 1922.”

**Sources:**

- Torsten Carleman, Über die Abelsche Integralgleichung mit konstanten Integrationsgrenzen (1922)

### Caputo fractional derivatives preserve classical initial values in integro-ODEs

**Remember:** Putting u' inside Abel integral ^C D<sup>α</sup> u = I<sup>1−α</sup>u' keeps classical u(0) = u<sub>0</sub> and Volterra equivalence.

*True by definition.* Rank \#6421. MSC 45J05 (Integro-ordinary differential equations), 26A33, 34A08. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For 0 &lt; α &lt; 1, the Caputo fractional derivative of u is the singular integro-differential operator (^C D<sup>α</sup> u)(t) = (1/Γ(1 − α)) ∫<sub>0</sub><sup>t</sup> (t − s)<sup>−α</sup> u'(s) ds, differentiating first and integrating fractionally second.

**Problem.** Unlike Riemann–Liouville fractional ODEs, the Caputo initial-value problem ^C D<sup>α</sup> u = f(t, u) accepts classical initial data u(0) = u<sub>0</sub>, vanishes on constants, and is equivalent to the weakly singular Volterra equation u(t) = u<sub>0</sub> + I<sup>α</sup> f(t, u).

**How the definition helps.** Placing u' inside the integral kills constants automatically and yields I<sup>α</sup> (^C D<sup>α</sup> u)(t) = u(t) − u(0) by the fractional semigroup law (our own). Applying I<sup>α</sup> to both sides therefore converts any Caputo fractional ODE directly into a standard Volterra integral equation (our own).

**Wikipedia:** [Caputo fractional derivative](https://en.wikipedia.org/wiki/Caputo_fractional_derivative). It says: “In mathematics, the Caputo fractional derivative, also called Caputo-type fractional derivative, is a generalization of derivatives for non-integer orders named after Michele Caputo.”

**Sources:**

- Kai Diethelm, The Analysis of Fractional Differential Equations (Springer, 2010)
- Igor Podlubny, Fractional Differential Equations (Academic Press, 1999)

### Mori–Zwanzig projections turn high-dimensional ODEs into memory integro-ODEs

**Remember:** Projecting dynamics by P + Q = I eliminates bath variables into an exact Volterra memory integro-ODE.

*True by definition.* Rank \#7496. MSC 45J05 (Integro-ordinary differential equations), 82C05, 45D05. arXiv math-ph, cond-mat.stat-mech. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a linear Liouville evolution ∂<sub>t</sub> u = Lu and an orthogonal projection P onto resolved observables (with Q = I − P), the Mori–Zwanzig identity expands e<sup>tL</sup> via the orthogonal propagator e<sup>tQL</sup> into a closed integro-ODE with memory kernel K(t) = P L e<sup>tQL</sup> Q L P.

**Problem.** Any high-dimensional deterministic system reduces without approximation to a low-dimensional generalized Langevin integro-ODE ∂<sub>t</sub>(Pu) = PL(Pu) + ∫<sub>0</sub><sup>t</sup> K(t − s)(Pu)(s) ds + F(t) for the resolved coordinates alone.

**How the definition helps.** Applying Dyson's identity e<sup>tL</sup> = e<sup>tQL</sup> + ∫<sub>0</sub><sup>t</sup> e<sup>(t−s)L</sup> PL e<sup>sQL</sup> ds isolates the unresolved bath evolution inside a single causal memory integral (our own). The orthogonal term F(t) = e<sup>tQL</sup>QLu<sub>0</sub> stays strictly orthogonal to resolved states, tying memory directly to noise (our own).

**Wikipedia:** [Mori–Zwanzig formalism](https://en.wikipedia.org/wiki/Mori%E2%80%93Zwanzig_formalism). It says: “It allows the splitting of the dynamics of a system into a relevant and an irrelevant part using projection operators, which helps to find closed equations of motion for the relevant part.”

**Sources:**

- Robert Zwanzig, Nonequilibrium Statistical Mechanics (Oxford University Press, 2001)
- Hajime Mori, Transport, collective motion, and Brownian motion (Prog. Theor. Phys., 1965)

### Generalized Langevin memory kernels link friction and colored noise

**Remember:** Matching friction memory γ(t − s) to noise covariance k<sub>B</sub> T γ(\|t − s\|) preserves Gibbs equilibrium.

*True by definition.* Rank \#10127. MSC 45J05 (Integro-ordinary differential equations), 45R05, 82C31. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The generalized Langevin equation is the stochastic integro-ODE m v'(t) = −∫<sub>0</sub><sup>t</sup> γ(t − s)v(s) ds + F(t) + η(t), where γ is a causal memory friction kernel and η is a stationary Gaussian noise with covariance E\[η(t)η(s)\] = k<sub>B</sub> T γ(\|t − s\|).

**Problem.** Under this fluctuation–dissipation balance, the non-Markovian velocity process admits the exact Maxwell–Boltzmann equilibrium distribution regardless of the memory kernel's decay shape.

**How the definition helps.** Equating the noise covariance to k<sub>B</sub> T times the friction kernel forces the energy dissipated by the Volterra integral to match the energy injected by colored noise at every frequency (our own). When γ is a sum of exponentials, auxiliary variables lift the integro-ODE to a finite Markovian SDE with explicit Gibbs density (our own).

**Wikipedia:** [Langevin equation](https://en.wikipedia.org/wiki/Langevin_equation). It says: “In physics, a Langevin equation (named after Paul Langevin) is a stochastic differential equation describing how a system evolves when subjected to a combination of deterministic and fluctuating ("random") forces.”

**Sources:**

- Ryogo Kubo, The fluctuation-dissipation theorem (Rep. Prog. Phys., 1966)
- Grigorios A. Pavliotis, Stochastic Processes and Applications (Springer, 2014)

### Boltzmann's collision integral enforces conservation laws and entropy decay

**Remember:** Elastic collision symmetry in Q(f,f) conserves mass, momentum, energy and forces d/dt ∫ f log f ≤ 0.

*True by definition.* Rank \#1151. MSC 45K05 (Integro-partial differential equations), 35Q20, 82C40. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Boltzmann equation ∂<sub>t</sub> f + v·∇x f = Q(f, f) governs phase-space density f(t,x,v) via the bilinear collision integral Q(f,f)(v) = ∫∫ B(v − v\*, σ)(f(v')f(v\_\*') − f(v)f(v\_\*)) dσ dv\_\* over post-collisional velocities conserving momentum and kinetic energy.

**Problem.** The collision invariants 1, v, \|v\|<sup>2</sup> are orthogonal to Q(f,f) (conservation laws), while Boltzmann's H-theorem gives d/dt ∫ f log f dv ≤ 0 with equality if and only if f is a local Maxwellian.

**How the definition helps.** Microscopic reversibility (v, v\_\*) ↔︎ (v', v\_\*') symmetrizes the weak form ∫ φ Q(f,f) dv into −(1/4) ∫∫ B(f'f\_\*' − ff\_\*)(φ' + φ\_\*' − φ − φ\_\*) (our own). Choosing φ = log f makes the integrand nonnegative via (a − b) log(a/b) ≥ 0 in one line (our own).

**Wikipedia:** [Boltzmann equation](https://en.wikipedia.org/wiki/Boltzmann_equation). It says: “The Boltzmann equation or Boltzmann transport equation (BTE) describes the statistical behaviour of a thermodynamic system not in a state of equilibrium; it was devised by Ludwig Boltzmann in 1872.”

**Sources:**

- Carlo Cercignani, The Boltzmann Equation and Its Applications (Springer, 1988)
- Cédric Villani, A Review of Mathematical Topics in Collisional Kinetic Theory (Handbook of Mathematical Fluid Dynamics, 2002)

### Vlasov mean-field integrals couple transport to self-consistent forces

**Remember:** Coupling transport to Coulomb integral E = −∇(Γ ∗ ρ<sub>f</sub>) preserves all L<sup>p</sup> Casimirs along characteristics.

*True by definition.* Rank \#3966. MSC 45K05 (Integro-partial differential equations), 35Q83, 82D10. arXiv math.AP, physics.plasm-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Vlasov–Poisson integro-PDE evolves phase-space density f(t,x,v) by collisionless transport ∂<sub>t</sub> f + v·∇<sub>x</sub> f + E(t,x)·∇<sub>v</sub> f = 0, where the self-consistent field E(t,x) = c ∫ ((x − y)/\|x − y\|<sup>3</sup>) ρ(t,y) dy is the Newtonian integral of spatial density ρ = ∫ f dv.

**Problem.** Because the characteristic flow is divergence-free in (x,v), every L<sup>p</sup> norm of f and the total Hamiltonian energy (1/2)∫ \|v\|<sup>2</sup> f + (1/2)∫ \|E\|<sup>2</sup> are exactly conserved, yielding global classical solutions in 3D (Pfaffelmoser–Lions–Perthame).

**How the definition helps.** Replacing N-body pairwise forces by a smooth spatial convolution integral turns the transport velocity into a divergence-free Hamiltonian vector field (our own). Every function Φ(f) is therefore constant along characteristics and integrates to an exact invariant (our own).

**Wikipedia:** [Vlasov equation](https://en.wikipedia.org/wiki/Vlasov_equation). It says: “In plasma physics, the Vlasov equation is a differential equation describing the time evolution of the distribution function of a collisionless plasma consisting of charged particles with long-range interactions, such as Coulomb interactions.”

**Sources:**

- Robert T. Glassey, The Cauchy Problem in Kinetic Theory (SIAM, 1996)
- Anatoly A. Vlasov, On the oscillation properties of an electron gas (1938)

### Lévy jump-diffusion generators turn option pricing into integro-PDEs

**Remember:** Adding compensated jump integral ∫ (u(x + y) − u(x) − y u<sub>x</sub>) ν(dy) characterizes Lévy expectations via PIDEs.

*True by definition.* Rank \#7560. MSC 45K05 (Integro-partial differential equations), 60J76, 35R09. arXiv math.PR, q-fin.MF, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The infinitesimal generator of a Lévy jump-diffusion adds the nonlocal integral operator ∫\_{ℝ \\ {0}} (u(x + y) − u(x) − 1<sub>\|y\|&lt;1</sub> y·∇u(x)) ν(dy) to a second-order elliptic drift-diffusion operator, producing a partial integro-differential equation (PIDE).

**Problem.** By the Feynman–Kac theorem for Lévy processes, expected payoffs u(t,x) = E\[g(X<sub>T</sub>) \| X<sub>t</sub> = x\] solve the backward PIDE ∂<sub>t</sub> u + ℒu = 0, and viscosity solutions guarantee uniqueness even when the jump measure ν is singular.

**How the definition helps.** Subtracting the linear compensator y·∇u(x) near y = 0 makes the jump integral converge whenever ∫ min(1, \|y\|<sup>2</sup>) ν(dy) &lt; ∞ (our own). Evaluating ℒu at an interior maximum makes both the Laplacian and the jump difference u(x + y) − u(x) nonpositive, preserving the maximum principle (our own).

**Wikipedia:** [Jump diffusion](https://en.wikipedia.org/wiki/Jump_diffusion). It says: “Jump diffusion is a stochastic process that involves jumps and diffusion. It is a type of Lévy process.”

**Sources:**

- Rama Cont and Peter Tankov, Financial Modelling with Jump Processes (Chapman &amp; Hall/CRC, 2004)
- David Applebaum, Lévy Processes and Stochastic Calculus (2nd ed., Cambridge University Press, 2009)

### Smoluchowski coagulation integrals conserve total cluster mass by symmetry

**Remember:** Symmetric coagulation kernel K(x,y) = K(y,x) cancels gain and loss to conserve total cluster mass ∫ x c dx.

*True by definition.* Rank \#8643. MSC 45K05 (Integro-partial differential equations), 82C22, 45G10. arXiv math.AP, cond-mat.stat-mech. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Smoluchowski's coagulation equation ∂<sub>t</sub> c(x,t) = (1/2) ∫<sub>0</sub><sup>x</sup> K(x − y, y)c(x − y,t)c(y,t) dy − c(x,t) ∫<sub>0</sub><sup>∞</sup> K(x,y)c(y,t) dy models cluster-size density c(x,t) merging with symmetric rate kernel K(x,y) = K(y,x) ≥ 0.

**Problem.** For every sublinearly growing symmetric kernel K, total mass M<sub>1</sub>(t) = ∫<sub>0</sub><sup>∞</sup> x c(x,t) dx is conserved globally, while superlinear kernels (like K(x,y) = xy) exhibit finite-time gelation where mass escapes to infinite cluster size.

**How the definition helps.** Multiplying by a test function φ(x) and changing variables in the gain term collapses the weak form to (1/2) ∫∫ K(x,y)c(x)c(y)(φ(x + y) − φ(x) − φ(y)) dx dy (our own). Choosing φ(x) = x makes x + y − x − y vanish identically, proving mass conservation by inspection (our own).

**Wikipedia:** [Smoluchowski coagulation equation](https://en.wikipedia.org/wiki/Smoluchowski_coagulation_equation). It says: “In statistical physics, the Smoluchowski coagulation equation is a population balance equation introduced by Marian Smoluchowski in a seminal 1916 publication, describing the time evolution of the number density of particles as they coagulate (in this context "clumping together") to size x at time t.”

**Sources:**

- Marian Smoluchowski, Drei Vorträge über Diffusion, Brownsche Molekularbewegung und Koagulation von Kolloidteilchen (1916)
- Jacek Banasiak, Wilson Lamb, and Philippe Laurençot, Analytic Methods for Coagulation-Fragmentation Models (CRC Press, 2019)

### Singular differences define the nonlocal fractional Laplacian

**Remember:** Defining (−Δ)<sup>s</sup> u = c p.v. ∫ (u(x)−u(y))/\|x−y\|<sup>n+2s</sup> dy yields a coercive nonlocal energy and maximum principle.

*True by definition.* Rank \#10189. MSC 45K05 (Integro-partial differential equations), 35R11, 31C45. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For 0 &lt; s &lt; 1, the fractional Laplacian on ℝ<sup>n</sup> is the singular integral operator (−Δ)<sup>s</sup> u(x) = c<sub>n,s</sub> p.v. ∫<sub>ℝ<sup>n</sup></sub> (u(x) − u(y))/\|x − y\|<sup>n+2s</sup> dy (equivalently Fourier multiplier \|ξ\|<sup>2s</sup>), generalizing Lévy jump generators.

**Problem.** The nonlocal Dirichlet problem (−Δ)<sup>s</sup> u = f in Ω with u = 0 outside Ω has a unique weak solution in H<sup>s</sup>(ℝ<sup>n</sup>) and obeys the strong maximum principle: at any interior global maximum x<sub>0</sub>, (−Δ)<sup>s</sup> u(x<sub>0</sub>) ≥ 0.

**How the definition helps.** At a global maximum x<sub>0</sub>, the difference u(x<sub>0</sub>) − u(y) is nonnegative everywhere so the maximum principle holds by inspection (our own). Symmetrizing x ↔︎ y gives ⟨(−Δ)<sup>s</sup> u, v⟩ = (c<sub>n,s</sub>/2)∬ (u(x) − u(y))(v(x) − v(y))/\|x − y\|<sup>n+2s</sup> dx dy, making Lax–Milgram coercivity immediate (our own).

**Wikipedia:** [Fractional Laplacian](https://en.wikipedia.org/wiki/Fractional_Laplacian). It says: “The Laplacian can also be viewed as a singular integral operator which is defined as the following limit”

**Sources:**

- Eleonora Di Nezza, Giampiero Palatucci, Enrico Valdinoci, Hitchhiker's guide to the fractional Sobolev spaces (2012)

### Neutron transport scattering integrals reduce criticality to positive eigenproblems

**Remember:** Inverting ray streaming Ω·∇ + σ turns linear neutron transport into a positive integral eigenproblem.

*True by definition.* Rank \#11125. MSC 45K05 (Integro-partial differential equations), 82D75, 45C05. arXiv math.AP, nucl-th. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The stationary linear neutron transport equation Ω·∇ψ(x,Ω) + σ<sub>t</sub>(x)ψ(x,Ω) = ∫<sub>S<sup>2</sup></sub> σ<sub>s</sub>(x, Ω·Ω')ψ(x,Ω') dΩ' + (1/k) ∫<sub>S<sup>2</sup></sub> νσ<sub>f</sub>(x)ψ(x,Ω') dΩ' balances directional streaming against angular scattering and fission integrals.

**Problem.** Integrating along characteristics converts the integro-PDE into a Peierls integral equation with a strictly positive compact kernel, guaranteeing a unique simple dominant multiplication factor k<sub>eff</sub> &gt; 0 with a strictly positive neutron flux.

**How the definition helps.** Because the streaming operator Ω·∇ + σ<sub>t</sub> integrates explicitly along straight rays with vacuum boundary data, inverting it yields an explicit positive exponential attenuation kernel (our own). Applying Jentzsch–Krein–Rutman then pins down the unique critical eigenvalue k<sub>eff</sub> immediately (our own).

**Wikipedia:** [Neutron transport](https://en.wikipedia.org/wiki/Neutron_transport). It says: “The neutron transport equation models the radiative transfer of neutrons and is commonly used to determine the behavior of nuclear reactor cores and experimental or industrial neutron beams.”

**Sources:**

- Kenneth M. Case and Paul F. Zweifel, Linear Transport Theory (Addison-Wesley, 1967)
- Robert Dautray and Jacques-Louis Lions, Mathematical Analysis and Numerical Methods for Science and Technology VI (Springer, 1993)

### Peridynamic bond integrals formulate fracture without spatial derivatives

**Remember:** Replacing ∇·σ by an antisymmetric bond integral over B\_δ(x) keeps continuum mechanics valid across cracks.

*True by definition.* Rank \#11743. MSC 45K05 (Integro-partial differential equations), 74R10, 45P05. arXiv math.AP, math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Peridynamics replaces the spatial stress divergence in elastodynamics with the nonlocal integro-PDE ρ ∂<sub>t</sub><sup>2</sup> u(x,t) = ∫<sub>B\_δ(x)</sub> f(u(x',t) − u(x,t), x' − x) dx' + b(x,t), integrating pairwise bond forces f over a horizon ball of radius δ.

**Problem.** Because the equation requires no spatial derivatives of displacement u, discontinuous crack surfaces evolve cleanly under the exact same equation, while linear momentum is conserved automatically whenever f(−η, −ξ) = −f(η, ξ) and classical elasticity is recovered as δ → 0.

**How the definition helps.** Replacing derivatives by difference quotients inside a finite-horizon integral removes the blowup of ∇u at fracture tips (our own). Antisymmetry of the pairwise bond force makes ∫∫ f dx' dx vanish identically, guaranteeing global Newton's third law conservation (our own).

**Wikipedia:** [Peridynamics](https://en.wikipedia.org/wiki/Peridynamics). It says: “Peridynamics is a non-local formulation of continuum mechanics that is oriented toward deformations with discontinuities, especially fractures.”

**Sources:**

- Stewart A. Silling, Reformulation of elasticity theory for discontinuities and long-range forces (J. Mech. Phys. Solids, 2000)
- Qiang Du, Nonlocal Modeling, Analysis, and Computation (SIAM, 2019)

### Optical depth turns radiative transfer into integral form

**Remember:** Optical depth τ = ∫ α ds integrates ray streaming Ω·∇I + αI, reducing radiative transport to a Fredholm equation.

*True by definition.* Rank \#13105. MSC 45K05 (Integro-partial differential equations), 45B05. arXiv math.AP, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the steady radiative or neutron transport integro-PDE Ω·∇I + αI = S + (σ/4π)∫<sub>S²</sub> I dΩ', the optical depth between points s<sub>1</sub> and s<sub>2</sub> along a ray is τ(s<sub>1</sub>, s<sub>2</sub>) = ∫<sub>s<sub>1</sub></sub><sup>s<sub>2</sub></sup> α(s) ds.

**Problem.** Integrating along characteristics with attenuation factor e<sup>−τ</sup> eliminates the directional derivative and yields a second-kind Fredholm integral equation (Peierls equation) for the scalar flux φ(x) = ∫<sub>S²</sub> I(x,Ω) dΩ.

**How the definition helps.** Optical depth is the exact integrating factor for Ω·∇ + α along every ray, giving I explicitly in terms of the isotropic source plus scattering flux (our own). Integrating over all directions Ω collapses the six-dimensional phase-space integro-PDE to a weakly singular 3D spatial integral equation with positive kernel (our own).

**Wikipedia:** [Radiative transfer](https://en.wikipedia.org/wiki/Radiative_transfer). It says: “where τν(s1,s2) is the optical depth of the medium between positions s1 and s2: τν(s1,s2) =def ∫s1s2αν(s)ds”

**Sources:**

- S. Chandrasekhar, Radiative Transfer (Oxford University Press, 1950)
- K. M. Case and P. F. Zweifel, Linear Transport Theory (Addison-Wesley, 1967)

### Babuška inf-sup stability replaces coercivity for Petrov–Galerkin integrals

**Remember:** Uniform inf-sup stability β &gt; 0 gives quasi-optimal Petrov–Galerkin error for indefinite integral operators.

*Rules out counterexamples.* Rank \#5560. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20, 47A05. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Babuška–Nečas (discrete inf-sup) condition for a bilinear form a : U × V → ℂ on distinct trial and test spaces U<sub>h</sub>, V<sub>h</sub> requires inf<sub>0≠u∈U<sub>h</sub></sub> sup<sub>0≠v∈V<sub>h</sub></sub> \|a(u,v)\| / (‖u‖ ‖v‖) ≥ β &gt; 0 uniformly in h.

**Problem.** By the Babuška–Lax–Milgram theorem, inf-sup stability is both necessary and sufficient for well-posedness and quasi-optimal error ‖u − u<sub>h</sub>‖ ≤ (1 + M/β) inf<sub>w<sub>h</sub></sub> ‖u − w<sub>h</sub>‖ for non-symmetric, indefinite, and mixed boundary integral equations.

**How the definition helps.** Decoupling test space V<sub>h</sub> from trial space U<sub>h</sub> lets one pair non-coercive or odd-order integral operators with dual spaces where a(u,v) stays bounded below (our own). Uniform β &gt; 0 bounds the Petrov–Galerkin projection norm by M/β, transferring Céa's lemma directly (our own).

**Wikipedia:** [Babuška–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Babu%C5%A1ka%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “In mathematics, the Babuška–Lax–Milgram theorem is a generalization of the famous Lax–Milgram theorem, which gives conditions under which a bilinear form can be "inverted" to show the existence and uniqueness of a weak solution to a given boundary value problem.”

**Sources:**

- Ivo Babuška, Error-bounds for finite element method (Numer. Math., 1971)
- Alexandre Ern and Jean-Luc Guermond, Theory and Practice of Finite Elements (Springer, 2004)

### Multipole expansions compress dense integral matrices to O(N)

**Remember:** Separating G(x,y) ≈ ∑ c<sub>m</sub>(x)d<sub>m</sub>(y) on well-separated tree clusters cuts dense integral matvecs from O(N²) to O(N).

*True by definition.* Rank \#6485. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20, 78M16. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A hierarchical multipole expansion approximates a smooth far-field kernel G(x,y) between well-separated clusters of sources and targets by a p-term degenerate expansion ∑<sub>\|m\|≤p</sub> c<sub>m</sub>(x)d<sub>m</sub>(y) whose error decays exponentially in p.

**Problem.** For N-point discretizations of Laplace or Helmholtz boundary integral equations, the fast multipole method evaluates every dense matrix-vector product to tolerance ε in O(N log(1/ε)) arithmetic operations and memory.

**How the definition helps.** Because smooth kernels are analytic away from the diagonal x = y, every far-field matrix block has numerical rank O(log(1/ε)) independent of N (our own). Grouping interactions hierarchically on an octree sums each cluster once instead of pairwise, dropping O(N²) work to O(N) (our own).

**Wikipedia:** [Fast multipole method](https://en.wikipedia.org/wiki/Fast_multipole_method). It says: “If the FMM is then applied in a hierarchical manner, it can improve the complexity of matrix-vector products in an iterative solver from O(N2) to O(N) in finite arithmetic, i.e., given a tolerance ε, the matrix-vector product is guaranteed to be within a tolerance ε.”

**Sources:**

- L. Greengard and V. Rokhlin, A fast algorithm for particle simulations (1987)

### Clustered Fredholm spectra give mesh-independent superlinear GMRES convergence

**Remember:** Eigenvalue clustering of I − K at 1 gives GMRES superlinear convergence independent of mesh size N.

*Makes the theorem clean to state or prove.* Rank \#7611. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65F10, 65R20. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Applied to a discretized second-kind Fredholm equation (I − K<sub>n</sub>)u<sub>n</sub> = f<sub>n</sub>, GMRES finds the unique iterate in the k-th Krylov subspace minimizing the residual ‖(I − K<sub>n</sub>)u<sup>(k)</sup> − f<sub>n</sub>‖<sub>2</sub> = min<sub>p(0)=1</sub> ‖p(I − K<sub>n</sub>)f<sub>n</sub>‖<sub>2</sub>.

**Problem.** Because the eigenvalues of I − K accumulate solely at 1, GMRES converges superlinearly with an iteration count completely independent of mesh size N, unlike finite-element PDE discretizations whose condition numbers blow up as h → 0.

**How the definition helps.** A degree-k polynomial p<sub>k</sub>(z) = (1 − z)<sup>m</sup> ∏ (1 − z/λ<sub>j</sub>) with p<sub>k</sub>(0) = 1 cancels the few outlier eigenvalues away from 1 while shrinking the clustered bulk around 1 exponentially fast (our own). Compactness keeps the spectrum fixed as N → ∞, locking iteration counts constant (our own).

**Wikipedia:** [Generalized minimal residual method](https://en.wikipedia.org/wiki/Generalized_minimal_residual_method). It says: “The method approximates the solution by the vector in a Krylov subspace with minimal residual.”

**Sources:**

- Olavi Nevanlinna, Convergence of Iterations for Linear Equations (Birkhäuser, 1993)
- C. T. Kelley, Iterative Methods for Linear and Nonlinear Equations (SIAM, 1995)

### Nyström quadrature discretizes kernels without norm convergence

**Remember:** Quadrature operators K<sub>n</sub> u = ∑ w<sub>j</sub> K(x,t<sub>j</sub>)u(t<sub>j</sub>) are collectively compact, giving stability even as ‖K<sub>n</sub> − K‖ ↛ 0.

*True by definition.* Rank \#9447. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Nyström method approximates (Ku)(x) = ∫ K(x,y)u(y) dy by a convergent quadrature sum (K<sub>n</sub> u)(x) = ∑j w{nj} K(x, t<sub>nj</sub>) u(t<sub>nj</sub>) and extends the nodal solution continuously via u<sub>n</sub>(x) = f(x) + (K<sub>n</sub> u<sub>n</sub>)(x).

**Problem.** If K is continuous and the quadrature converges pointwise, then {K<sub>n</sub>} is collectively compact, I − K<sub>n</sub> is uniformly invertible for large n whenever I − K is invertible, and ‖u − u<sub>n</sub>‖<sub>∞</sub> ≤ C ‖(K − K<sub>n</sub>)u‖<sub>∞</sub>.

**How the definition helps.** Although ‖K<sub>n</sub> − K‖ never tends to 0 on C(\[a,b\]), collective compactness forces ‖(K<sub>n</sub> − K)K<sub>n</sub>‖ → 0, which suffices to invert I − K<sub>n</sub> by a two-step Neumann perturbation (Anselone's theorem) (our own). The error therefore matches the quadrature accuracy evaluated on the smooth exact solution u alone (our own).

**Wikipedia:** [Nyström method](https://en.wikipedia.org/wiki/Nystr%C3%B6m_method). It says: “In mathematics numerical analysis, the Nyström method or quadrature method seeks the numerical solution of an integral equation by replacing the integral with a representative weighted sum.”

**Sources:**

- E. J. Nyström, Über die praktische Auflösung von Integralgleichungen mit Anwendungen auf Randwertaufgaben (1930)
- P. M. Anselone, Collectively Compact Operator Approximation Theory (Prentice-Hall, 1971)

### Convolution quadrature weights preserve operator composition

**Remember:** Expanding K((1 − z)/h) in z yields discrete weights whose Cauchy product matches the product transform.

*True by definition.* Rank \#12883. MSC 45L05 (Theoretical approximation of solutions to integral equations), 45E10, 65R20. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Fix a time step h &gt; 0 and a kernel whose Laplace transform K is analytic near 1/h. The convolution quadrature weights of K are the coefficients of the expansion of K((1 − z)/h) in powers of z. The discrete convolution with weights wⱼ sends inputs (gₙ) to the sums ∑ⱼ wⱼgₙ₋ⱼ over 0 ≤ j ≤ n.

**Problem.** Suppose two scalar Laplace transforms are analytic near 1/h. Composing the discrete convolutions with their convolution quadrature weights gives the discrete convolution for the product transform.

**How the definition helps.** Composing two discrete convolutions multiplies their weight power series (our own). Each weight series comes from its transform by the one substitution s = (1 − z)/h, so that product is the weight series of the product transform (our own). Accuracy for the underlying integrals needs separate estimates.

**Wikipedia:** [Cauchy product](https://en.wikipedia.org/wiki/Cauchy_product). It says: “the Cauchy product of these two power series is defined by a discrete convolution as follows:”

**Sources:**

- [C. Lubich, Convolution quadrature and discretized operational calculus. I (1988)](https://doi.org/10.1007/BF01398686)

### Tauberian nonnegativity inverts Laplace limits into time-domain asymptotics

**Remember:** Nonnegativity dU ≥ 0 turns small-s Laplace behavior Û(s) \~ C s<sup>−ρ</sup> directly into U(t) \~ C t<sup>ρ</sup> / Γ(ρ + 1).

*Rules out counterexamples.* Rank \#4749. MSC 45M05 (Asymptotics of solutions to integral equations), 40E05, 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hardy–Littlewood–Karamata Tauberian condition imposes a one-sided positivity (or Tauberian) constraint dU(t) ≥ 0 on a cumulative Volterra or renewal solution U(t) whose Laplace–Stieltjes transform behaves asymptotically as s ↓ 0.

**Problem.** Whenever dU ≥ 0 and ∫<sub>0</sub><sup>∞</sup> e<sup>−st</sup> dU(t) \~ C s<sup>−ρ</sup> as s ↓ 0 (ρ ≥ 0), then U(t) \~ C t<sup>ρ</sup> / Γ(ρ + 1) as t → ∞, giving immediate long-time asymptotics for Volterra and renewal integral equations without contour inversion.

**How the definition helps.** Positivity rules out high-frequency sign oscillations that cancel inside the Laplace integral yet blow up pointwise (our own). Approximating the indicator 1<sub>\[0,1\]</sub>(e<sup>−u</sup>) from above and below by polynomials in e<sup>−u</sup> then converts Laplace limits straight into time-domain limits (our own).

**Wikipedia:** [Hardy–Littlewood Tauberian theorem](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_Tauberian_theorem). It says: “In mathematical analysis, the Hardy–Littlewood Tauberian theorem is a Tauberian theorem relating the asymptotics of the partial sums of a series with the asymptotics of its Abel summation.”

**Sources:**

- Jovan Karamata, Neuer Beweis und Verallgemeinerung der Tauberschen Sätze (J. Reine Angew. Math., 1931)
- William Feller, An Introduction to Probability Theory and Its Applications II (2nd ed., Wiley, 1971)

### Small-gain bounds certify L<sup>p</sup> stability of interconnected Volterra loops

**Remember:** Bounding induced L<sup>p</sup> gains of causal Volterra blocks proves closed-loop stability whenever γ(H<sub>1</sub>)γ(H<sub>2</sub>) &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#5621. MSC 45M10 (Stability theory for integral equations), 93D25, 45G10. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a causal integral operator H on the extended space L<sup>p</sup><sub>e</sub>(0,∞), its L<sup>p-gain</sup> is the smallest constant γ(H) such that ‖(Hu)<sub>T</sub>‖<sub>p</sub> ≤ γ(H)‖u<sub>T</sub>‖<sub>p</sub> + β for every truncation horizon T &gt; 0.

**Problem.** By the small-gain theorem, the nonlinear feedback Volterra system e<sub>1</sub> = u<sub>1</sub> − H<sub>2</sub> e<sub>2</sub>, e<sub>2</sub> = u<sub>2</sub> + H<sub>1</sub> e<sub>1</sub> is globally L<sup>p-stable</sup> whenever γ(H<sub>1</sub>)γ(H<sub>2</sub>) &lt; 1, without needing a Lyapunov function.

**How the definition helps.** Truncating at finite T keeps all norms finite while causality ensures (H e)<sub>T</sub> = (H e<sub>T</sub>)<sub>T</sub> (our own). Substituting one triangle inequality into the other yields (1 − γ<sub>1</sub> γ<sub>2</sub>)‖e<sub>1,T</sub>‖<sub>p</sub> ≤ C(‖u<sub>1</sub>‖<sub>p</sub>, ‖u<sub>2</sub>‖<sub>p</sub>) uniformly in T, letting T → ∞ directly (our own).

**Wikipedia:** [Small-gain theorem](https://en.wikipedia.org/wiki/Small-gain_theorem). It says: “In nonlinear systems, the formalism of input-output stability is an important tool in studying the stability of interconnected systems since the gain of a system directly relates to how the norm of a signal increases or decreases as it passes through the system.”

**Sources:**

- Charles A. Desoer and M. Vidyasagar, Feedback Systems: Input-Output Properties (Academic Press, 1975)
- George Zames, On the input-output stability of time-varying nonlinear feedback systems (IEEE TAC, 1966)

### Hilbert's projective metric makes positive integral operators strict contractions

**Remember:** Projective metric d<sub>H</sub>(u,v) = log(sup(u/v) sup(v/u)) makes positive kernels contract rays by tanh(Δ/4).

*True by definition.* Rank \#5685. MSC 45M20 (Positive solutions of integral equations), 47H07, 45G10. arXiv math.FA, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** On the interior of the positive function cone C\_+, Hilbert's projective metric is d<sub>H</sub>(u, v) = log(M(u/v) M(v/u)), where M(u/v) = sup<sub>x</sub> (u(x)/v(x)), which vanishes iff u is a positive scalar multiple of v.

**Problem.** By Birkhoff's contraction theorem, every positive linear (or homogeneous nonlinear) integral operator K whose image has finite projective diameter Δ = sup<sub>u,v</sub> d<sub>H</sub>(Ku, Kv) &lt; ∞ strictly contracts rays by factor tanh(Δ/4) &lt; 1, proving uniqueness and geometric convergence to the positive eigenfunction.

**How the definition helps.** Because d<sub>H</sub> is scale-invariant and uses only multiplicative ratios, positive linear integrals preserve all order inequalities αv ≤ u ≤ βv and squeeze extreme ratios strictly toward the mean (our own). Banach's contraction principle on projective rays then replaces compactness arguments with an explicit exponential rate (our own).

**Wikipedia:** [Hilbert metric](https://en.wikipedia.org/wiki/Hilbert_metric). It says: “In mathematics, the Hilbert metric, also known as the Hilbert projective metric, is an explicitly defined distance function on a bounded convex subset of the n-dimensional Euclidean space Rn.”

**Sources:**

- Garrett Birkhoff, Extensions of Jentzsch's theorem (Trans. AMS, 1957)
- Bas Lemmens and Roger Nussbaum, Nonlinear Perron–Frobenius Theory (Cambridge University Press, 2012)

### Exponential dichotomies split integral dynamics into decaying past and future

**Remember:** Exponentially decaying stable/unstable projections build an L<sup>1</sup> Green's kernel for unique bounded solutions.

*True by definition.* Rank \#6551. MSC 45M10 (Stability theory for integral equations), 34D09, 45J05. arXiv math.DS, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linear non-autonomous evolution family Φ(t,s) has an exponential dichotomy on ℝ if there exist projections P(t) with Φ(t,s)P(s) = P(t)Φ(t,s) such that ‖Φ(t,s)P(s)‖ ≤ K e<sup>−α(t−s)</sup> for t ≥ s and ‖Φ(t,s)(I − P(s))‖ ≤ K e<sup>−α(s−t)</sup> for t ≤ s.

**Problem.** An evolution equation admits a unique bounded solution on all of ℝ for every bounded forcing f if and only if it possesses an exponential dichotomy, with the solution given explicitly by the bilateral Green's integral ∫<sub>−∞</sub><sup>∞</sup> G(t,s)f(s) ds.

**How the definition helps.** Integrating the stable component forward from −∞ and the unstable component backward from +∞ forces the piecewise Green's kernel G(t,s) to decay like K e<sup>−α\|t−s\|</sup> in both directions (our own). Absolute integrability of G immediately yields boundedness, robustness under small perturbations, and saddle-point stability (our own).

**Wikipedia:** [Exponential dichotomy](https://en.wikipedia.org/wiki/Exponential_dichotomy). It says: “In the mathematical theory of dynamical systems, an exponential dichotomy is a property of an equilibrium point that extends the idea of hyperbolicity to non-autonomous systems.”

**Sources:**

- W. A. Coppel, Dichotomies in Stability Theory (Springer, 1978)
- Carmen Chicone and Yuri Latushkin, Evolution Semigroups in Dynamical Systems and Differential Equations (AMS, 1999)

### Slowly varying functions pull non-power tails out of integral asymptotics

**Remember:** Slow variation L(cx)/L(x) → 1 pulls L(x) outside integrals so heavy-tailed kernels scale like pure powers.

*True by definition.* Rank \#8706. MSC 45M05 (Asymptotics of solutions to integral equations), 26A12, 45D05. arXiv math.CA, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A positive measurable function L on (0,∞) is slowly varying at infinity if L(cx)/L(x) → 1 as x → ∞ for every c &gt; 0; a regularly varying function of index ρ has the form x<sup>ρ</sup> L(x).

**Problem.** By Karamata's theorem, regularly varying kernels integrate and transform asymptotically as if L were constant, yielding exact long-time asymptotics for heavy-tailed renewal and Volterra integral equations with logarithmic or fractional tails.

**How the definition helps.** By the uniform convergence theorem, L(tx)/L(x) → 1 uniformly on compact t-sets, so changing variables s = tx lets L(x) factor outside the integral before passing to the limit (our own). The class is closed under convolution, inversion, and Laplace transforms (our own).

**Wikipedia:** [Slowly varying function](https://en.wikipedia.org/wiki/Slowly_varying_function). It says: “In real analysis, a branch of mathematics, a slowly varying function is a function of a real variable whose behaviour at infinity is in some sense similar to the behaviour of a function converging at infinity.”

**Sources:**

- N. H. Bingham, C. M. Goldie, and J. L. Teugels, Regular Variation (Cambridge University Press, 1987)
- Eugene Seneta, Regularly Varying Functions (Springer, 1976)

### Bohr almost periodicity is preserved under integrable convolution kernels

**Remember:** Relatively dense ε-almost periods make AP(ℝ) closed under L<sup>1</sup> convolution, solving quasi-periodic equations.

*True by definition.* Rank \#8771. MSC 45M15 (Periodic solutions of integral equations), 42A75, 39A24. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous function f : ℝ → ℂ is Bohr almost periodic (f ∈ AP(ℝ)) if for every ε &gt; 0 there exists L &gt; 0 such that every interval of length L contains an ε-almost period τ with sup<sub>t</sub> \|f(t + τ) − f(t)\| &lt; ε.

**Problem.** Every L<sup>1</sup>(ℝ) convolution integral operator maps AP(ℝ) boundedly into itself; hence if 1 − k̂(ω) ≠ 0 for all ω ∈ ℝ, the convolution equation u − k ∗ u = f has a unique almost-periodic solution for every almost-periodic forcing f.

**How the definition helps.** Translation invariance of convolution gives ‖(k ∗ f)(· + τ) − (k ∗ f)‖<sub>∞</sub> ≤ ‖k‖<sub>1</sub> ‖f(· + τ) − f‖<sub>∞</sub>, so every ε-almost period of f scales cleanly through the integral (our own). By Wiener's lemma, the resolvent also lies in L<sup>1</sup>(ℝ), transferring almost periodicity directly from f to u (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “In mathematics, an almost periodic function is, loosely speaking, a function of a real variable that is periodic to within any desired level of accuracy, given suitably long, well-distributed "almost-periods".”

**Sources:**

- Constantin Corduneanu, Almost Periodic Oscillations and Waves (Springer, 2009)
- Harald Bohr, Almost Periodic Functions (Chelsea, 1947)

### Cone-preserving kernels have positive principal eigenfunctions

**Remember:** A nonnegative compact kernel preserves cone P = {u ≥ 0}, forcing r(T) &gt; 0 to have a positive eigenfunction.

*True by definition.* Rank \#9500. MSC 45M20 (Positive solutions of integral equations), 45C05. arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a Banach space of functions with total convex cone P = {u ≥ 0}, an integral operator T with kernel K(x,y) ≥ 0 is positive because T(P) ⊂ P.

**Problem.** By the Krein–Rutman theorem (generalizing Jentzsch's 1912 theorem for K &gt; 0), if T is compact, positive, and has spectral radius r(T) &gt; 0, then r(T) is an eigenvalue of T with a nonzero nonnegative eigenfunction u ∈ P.

**How the definition helps.** Because T preserves P, the Neumann series for (λI − T)<sup>−1</sup> has nonnegative terms for λ &gt; r(T), preventing cancellation along the positive real axis (our own). As λ ↓ r(T), normalized resolvent images of a cone element stay in P and have a compactly convergent subsequence yielding a positive eigenfunction for r(T) (our own).

**Wikipedia:** [Krein–Rutman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Rutman_theorem). It says: “Let T:X→X be a non-zero compact operator, and assume that it is positive, meaning that T(K)⊂K, and that its spectral radius r(T) is strictly positive. Then r(T) is an eigenvalue of T with positive eigenvector”

**Sources:**

- M. G. Krein and M. A. Rutman, Linear operators leaving invariant a cone in a Banach space (1948)
- Robert Jentzsch, Über Integralgleichungen mit positivem Kern (1912)

### Nonvanishing transforms guarantee integrable Volterra resolvents

**Remember:** For k ∈ L¹(0,∞), Volterra resolvent r lies in L¹(0,∞) iff 1 + k̂(s) ≠ 0 on Re(s) ≥ 0, giving global L<sup>p</sup> decay.

*Rules out counterexamples.* Rank \#11177. MSC 45M05 (Asymptotics of solutions to integral equations), 45D05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a causal convolution kernel k ∈ L¹(0,∞) in u + k ∗ u = f, the Paley–Wiener condition requires its Laplace transform to satisfy 1 + k̂(s) ≠ 0 for every complex s with Re(s) ≥ 0.

**Problem.** The convolution resolvent r solving r + k ∗ r = k belongs to L¹(0,∞) if and only if 1 + k̂(s) ≠ 0 on Re(s) ≥ 0; when it holds, u = f − r ∗ f inherits boundedness, L<sup>p</sup> integrability, and decay to 0 from f.

**How the definition helps.** In the commutative Banach algebra L¹(0,∞) adjoined with a unit, maximal ideals correspond to evaluation of the Laplace transform on Re(s) ≥ 0 (our own). By Wiener–Gelfand Tauberian invertibility, 1 + k has an inverse 1 − r in the algebra exactly when its transform never vanishes there, and r ∈ L¹ then bounds u via Young's inequality (our own).

**Wikipedia:** [Wiener's Tauberian theorem](https://en.wikipedia.org/wiki/Wiener%27s_Tauberian_theorem). It says: “Gelfand reformulated Wiener's theorem in terms of commutative C\*-algebras, when it states that the spectrum of the L1 group ring L1(ℝ) of the group ℝ of real numbers is the dual group of ℝ.”

**Sources:**

- R. E. A. C. Paley and Norbert Wiener, Fourier Transforms in the Complex Domain (AMS, 1934)
- G. Gripenberg, S.-O. Londen, O. Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)

### Positive-definite kernels give energy stability for Volterra flows

**Remember:** A positive-type kernel (Re k̂(iω) ≥ 0) makes ∫ g(u)(k∗g(u)) dt ≥ 0, turning potential energy into a Lyapunov bound.

*True by definition.* Rank \#12907. MSC 45M10 (Stability theory for integral equations), 45J05. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An even continuous kernel k on ℝ is positive-definite (of positive type on \[0,∞)) if ∫<sub>0</sub><sup>T</sup> v(t)(k ∗ v)(t) dt ≥ 0 for all continuous v and T &gt; 0, equivalent by Bochner's theorem to having a nonnegative Fourier transform.

**Problem.** For the nonlinear Volterra integro-ODE u'(t) + ∫<sub>0</sub><sup>t</sup> k(t − s)g(u(s)) ds = 0 with a positive-type kernel k and restoring potential G(u) = ∫<sub>0</sub><sup>u</sup> g(z) dz ≥ 0, the energy G(u(t)) stays bounded by G(u(0)) for all t ≥ 0.

**How the definition helps.** Multiplying the equation by g(u(t)) and integrating from 0 to T yields G(u(T)) − G(u(0)) + ∫<sub>0</sub><sup>T</sup> g(u)(k ∗ g(u)) dt = 0 (our own). Positive-definiteness forces the double integral to be nonnegative, immediately trapping G(u(T)) ≤ G(u(0)) without solving the memory equation (our own).

**Wikipedia:** [Positive-definite function](https://en.wikipedia.org/wiki/Positive-definite_function). It says: “The converse result is Bochner's theorem, stating that any continuous positive-definite function on the real line is the Fourier transform of a (positive) measure.”

**Sources:**

- J. A. Nohel and D. F. Shea, Frequency domain methods for Volterra equations (1976)
- G. Gripenberg, S.-O. Londen, O. Staffans, Volterra Integral and Functional Equations (Cambridge University Press, 1990)

### Mild solutions bypass unbounded generators via semigroups

**Remember:** Defining mild solutions via u(t) = T(t)u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> T(t−s)f(s,u) ds replaces unbounded A with bounded semigroups.

*Makes the theorem clean to state or prove.* Rank \#5747. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 47D06. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** When A generates a strongly continuous semigroup (C<sub>0</sub>-semigroup) T(t) on a Banach space X, a mild solution of u' = Au + f(t,u), u(0) = u<sub>0</sub> is a continuous function solving the abstract Volterra equation u(t) = T(t)u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> T(t − s)f(s,u(s)) ds.

**Problem.** If f is continuous in t and Lipschitz in u, then for every u<sub>0</sub> ∈ X (even outside the domain of A) there exists a unique continuous mild solution on \[0,T\], depending continuously on u<sub>0</sub>.

**How the definition helps.** Duhamel's variation-of-constants integral replaces the unbounded discontinuous differential operator A with the uniformly bounded operator family T(t) (our own). Standard Banach or Bielecki fixed-point iteration in C(\[0,T\], X) then succeeds without requiring u(t) ∈ D(A) or differentiability (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Formally, a strongly continuous semigroup is a representation of the semigroup (ℝ≥0,+) on some Banach space X that is continuous in the strong operator topology.”

**Sources:**

- A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (Springer, 1983)

### Uniform integrability supplies weak L¹ compactness for abstract integral equations

**Remember:** Uniform integrability rules out mass spikes, giving Dunford–Pettis weak L<sup>1</sup> compactness for integral equations.

*Rules out counterexamples.* Rank \#5798. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 46E30, 45G10. arXiv math.FA, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded family ℱ ⊂ L<sup>1</sup>(Ω) is uniformly integrable (equi-integrable) if sup<sub>f∈ℱ</sub> ∫<sub>\|f\|&gt;M</sub> \|f\| dμ → 0 as M → ∞ (equivalently, uniformly small integrals over small-measure sets plus tightness).

**Problem.** By the Dunford–Pettis theorem, a subset of L<sup>1</sup>(Ω) is relatively weakly compact if and only if it is bounded and uniformly integrable, enabling weak fixed-point existence for abstract kinetic and Boltzmann-type integral equations in the non-reflexive space L<sup>1</sup>.

**How the definition helps.** Because L<sup>1</sup> is not reflexive, bounded sequences can escape into Dirac delta spikes; uniform integrability rules out precisely that concentration of mass (our own). Once weak precompactness is restored, DiPerna–Lions and weak Schauder arguments extract global L<sup>1</sup> solutions (our own).

**Wikipedia:** [Uniform integrability](https://en.wikipedia.org/wiki/Uniform_integrability). It says: “In mathematics, uniform integrability is an important concept in real analysis, functional analysis and measure theory, and plays a vital role in the theory of martingales.”

**Sources:**

- Nelson Dunford and Jacob T. Schwartz, Linear Operators I (Interscience, 1958)
- R. J. DiPerna and P.-L. Lions, On the Cauchy problem for Boltzmann equations: global existence and weak stability (Ann. of Math., 1989)

### Maximal dissipativity contracts resolvents for abstract nonlinear Volterra flows

**Remember:** Requiring ‖(I − λA)x − (I − λA)y‖ ≥ ‖x − y‖ makes nonlinear resolvents contractions generating Volterra flows.

*True by definition.* Rank \#6612. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 47H06, 47H20. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An operator A (possibly nonlinear or multivalued) on a Banach space X is dissipative (equivalently −A is accretive) if ‖(x − y) − λ(Ax − Ay)‖ ≥ ‖x − y‖ for all λ &gt; 0, and m-dissipative if ran(I − λA) = X.

**Problem.** By the Crandall–Liggett theorem, every m-dissipative operator generates a nonlinear contraction semigroup via the exponential product lim<sub>n→∞</sub> (I − (t/n)A)<sup>−n</sup> u<sub>0</sub>, solving abstract nonlinear evolution and Volterra integral equations globally without differentiability.

**How the definition helps.** The defining inequality says directly that J\_λ = (I − λA)<sup>−1</sup> is 1-Lipschitz on all of X (our own). Iterating implicit Euler steps J<sub>t/n</sub><sup>n</sup> therefore never amplifies errors and converges uniformly to the unique Bénilan integral solution (our own).

**Wikipedia:** [Dissipative operator](https://en.wikipedia.org/wiki/Dissipative_operator). It says: “In mathematics, a dissipative operator is a linear operator A defined on a linear subspace D(A) of Banach space X, taking values in X such that for all λ &gt; 0 and all x ∈ D(A) ‖(λI−A)x‖≥λ‖x‖.”

**Sources:**

- Michael G. Crandall and Thomas M. Liggett, Generation of semi-groups of nonlinear transformations on general Banach spaces (Amer. J. Math., 1971)
- Viorel Barbu, Nonlinear Differential Equations of Monotone Types in Banach Spaces (Springer, 2010)

### Interpolation spaces match fractional domains to semilinear Duhamel integrals

**Remember:** Interpolated spaces X\_α between X and D(A) give ‖T(t)‖<sub>X→X\_α</sub> ≤ C t<sup>−α</sup>, making singular Duhamel converge.

*True by definition.* Rank \#6662. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 46B70, 47D06. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a Banach space X and the domain D(A) of a sectorial generator A, real or complex interpolation spaces X\_α = (X, D(A))<sub>α,p</sub> (0 &lt; α &lt; 1) sit strictly between D(A) and X with norm interpolation ‖u‖<sub>X\_α</sub> ≤ C ‖u‖<sub>X</sub><sup>1−α</sup> ‖u‖<sub>D(A)</sub><sup>α</sup>.

**Problem.** Because ‖T(t)‖<sub>X→X\_α</sub> ≤ C t<sup>−α</sup> is integrable near t = 0 for every α &lt; 1, abstract semilinear Duhamel integral equations u(t) = T(t)u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> T(t − s)F(u(s)) ds are locally well-posed in X\_α even when F involves derivatives of order up to α.

**How the definition helps.** Interpolating between ‖T(t)‖<sub>X→X</sub> ≤ M and ‖T(t)‖<sub>X→D(A)</sub> ≤ C t<sup>−1</sup> produces the exact integrable singularity t<sup>−α</sup> with zero PDE-specific calculation (our own). The Duhamel integral therefore maps C(\[0,T\], X\_α) back into itself as a contraction for small T (our own).

**Wikipedia:** [Interpolation space](https://en.wikipedia.org/wiki/Interpolation_space). It says: “In the field of mathematical analysis, an interpolation space is a space which lies "in between" two other Banach spaces.”

**Sources:**

- Alessandra Lunardi, Interpolation Theory (3rd ed., Edizioni della Normale, 2018)
- Daniel Henry, Geometric Theory of Semilinear Parabolic Equations (Springer, 1981)

### Measures of noncompactness extend Schauder fixed points to condensing maps

**Remember:** Infimal cover diameter α(B) makes α(TB) ≤ k α(B) (k &lt; 1) shrink iterates to a compact core with a fixed point.

*True by definition.* Rank \#7670. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 47H08, 47H10. arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Kuratowski measure of noncompactness α(B) of a bounded set B in a Banach space is the infimum of d &gt; 0 such that B can be covered by finitely many sets of diameter ≤ d; T is k-set-contractive (condensing) if α(T(B)) ≤ k α(B) with k &lt; 1.

**Problem.** By Darbo's fixed-point theorem, every continuous k-set-contraction mapping a closed bounded convex set C into itself has a fixed point, proving existence for abstract Banach-space Volterra and Fredholm equations where balls are not compact.

**How the definition helps.** Iterating C<sub>n+1</sub> = cl conv(T(C<sub>n</sub>)) satisfies α(C<sub>n</sub>) ≤ k<sup>n</sup> α(C) → 0, forcing the nested intersection C<sub>∞</sub> = ⋂ C<sub>n</sub> to be nonempty, convex, T-invariant, and compact (our own). Schauder's fixed-point theorem on C<sub>∞</sub> then yields a solution immediately (our own).

**Wikipedia:** [Measure of non-compactness](https://en.wikipedia.org/wiki/Measure_of_non-compactness). It says: “In functional analysis, two measures of non-compactness are commonly used; these associate numbers to sets in such a way that compact sets all get the measure 0, and other sets get measures that are bigger according to "how far" they are removed from compactness.”

**Sources:**

- Józef Banaś and Kazimierz Goebel, Measures of Noncompactness in Banach Spaces (Marcel Dekker, 1980)
- Klaus Deimling, Nonlinear Functional Analysis (Springer, 1985)

### Pettis weak integrals solve abstract equations without strong measurability

**Remember:** Defining ∫ f by ⟨x\*, ∫ f⟩ = ∫ ⟨x\*, f⟩ solves abstract integral equations in weakly compact Banach spaces.

*True by definition.* Rank \#8829. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 46G10, 28B05. arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weakly measurable function f : Ω → X into a Banach space X is Pettis integrable if for every measurable E ⊂ Ω there exists an element x<sub>E</sub> ∈ X satisfying ⟨x\*, x<sub>E</sub>⟩ = ∫<sub>E</sub> ⟨x\*, f(t)⟩ dμ(t) for every dual functional x\* ∈ X\*.

**Problem.** Every weakly continuous function on a compact interval is Pettis integrable, enabling weak-topology Schauder–Tychonoff existence theorems for abstract integral equations in non-separable Banach spaces where Bochner integrals fail to exist.

**How the definition helps.** Testing against all functionals x\* ∈ X\* reduces integration to scalar Lebesgue integrals while Hahn–Banach guarantees uniqueness of the vector value x<sub>E</sub> (our own). Weak compactness then passes limits under the Pettis integral without requiring norm compactness (our own).

**Wikipedia:** [Pettis integral](https://en.wikipedia.org/wiki/Pettis_integral). It says: “In mathematics, the Pettis integral or Gelfand–Pettis integral, named after Israel M. Gelfand and Billy James Pettis, extends the definition of the Lebesgue integral to vector-valued functions on a measure space, by exploiting duality.”

**Sources:**

- B. J. Pettis, On integration in vector spaces (Trans. AMS, 1938)
- Donal O'Regan, Existence Theory for Nonlinear Ordinary Differential Equations (Kluwer, 1997)

### Evolution propagators generalize Duhamel integrals to time-varying generators

**Remember:** Two-parameter cocycles U(t, r)U(r, s) = U(t, s) generalize Duhamel integrals to time-varying generators.

*True by definition.* Rank \#9552. MSC 45N05 (Abstract integral equations, integral equations in abstract spaces), 47D06, 34G10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An evolution family (propagator) on a Banach space X is a strongly continuous two-parameter family of bounded operators U(t, s) (t ≥ s) satisfying U(s, s) = I and the cocycle identity U(t, r)U(r, s) = U(t, s).

**Problem.** For time-dependent generators A(t) satisfying Kato's stability conditions, the propagator U(t, s) exists uniquely and solves the inhomogeneous non-autonomous Cauchy problem via the abstract integral equation u(t) = U(t, s)u<sub>s</sub> + ∫<sub>s</sub><sup>t</sup> U(t, τ)f(τ) dτ.

**How the definition helps.** Because time-varying operators A(t) fail to commute across times, one-parameter semigroups break down; the two-parameter cocycle law keeps exact composition along subintervals (our own). Perturbations then satisfy the integral variation formula U<sub>B</sub>(t, s) = U(t, s) + ∫<sub>s</sub><sup>t</sup> U(t, τ)B(τ)U<sub>B</sub>(τ, s) dτ (our own).

**Wikipedia:** [Propagator](https://en.wikipedia.org/wiki/Propagator). It says: “In quantum mechanics and quantum field theory, the propagator is a function that specifies the probability amplitude for a particle to travel from one place to another in a given period of time, or to travel with a certain energy and momentum.”

**Sources:**

- Amnon Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (Springer, 1983)
- Hiroki Tanabe, Equations of Evolution (Pitman, 1979)

### The Schwartz kernel theorem writes every continuous operator as an integral

**Remember:** Distributional kernels K ∈ 𝒟'(X × Y) represent every continuous linear map 𝒟(Y) → 𝒟'(X) as an integral.

*True by definition.* Rank \#885. MSC 45P05 (Integral operators), 46F10, 47G10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Schwartz kernel of a continuous linear operator T : C<sub>c</sub><sup>∞</sup>(Y) → 𝒟'(X) is the unique distribution K ∈ 𝒟'(X × Y) satisfying ⟨Tu, v⟩ = ⟨K, v ⊗ u⟩ for all test functions u ∈ C<sub>c</sub><sup>∞</sup>(Y) and v ∈ C<sub>c</sub><sup>∞</sup>(X).

**Problem.** Every continuous linear operator between spaces of test functions and distributions—including differential, singular integral, and Fourier integral operators—is canonically represented as a distributional integral operator.

**How the definition helps.** Passing from function kernels to distributions removes the obstruction that δ(x − y) and its derivatives are not functions (our own). Nuclearity of C<sub>c</sub><sup>∞</sup> makes separately continuous bilinear forms extend uniquely to the completed tensor product 𝒟'(X × Y) (our own).

**Wikipedia:** [Schwartz kernel theorem](https://en.wikipedia.org/wiki/Schwartz_kernel_theorem). It says: “In mathematics, the Schwartz kernel theorem is a foundational result in the theory of generalized functions, published by Laurent Schwartz in 1952.”

**Sources:**

- Laurent Schwartz, Théorie des noyaux (Proc. ICM, 1950)
- Lars Hörmander, The Analysis of Linear Partial Differential Operators I (Springer, 1983)

### Calderón–Zygmund decompositions prove L<sup>p</sup> bounds for singular integral operators

**Remember:** Splitting f = g + ∑ b<sub>j</sub> into bounded g and zero-mean cubes turns L<sup>2</sup> singular integral bounds into all L<sup>p</sup>.

*True by definition.* Rank \#1190. MSC 45P05 (Integral operators), 42B20, 32A55. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At height λ &gt; 0, the Calderón–Zygmund decomposition splits f ∈ L<sup>1</sup>(ℝ<sup>n</sup>) into a good part g with \|g\| ≤ 2<sup>n</sup> λ and bad parts b<sub>j</sub> supported on disjoint dyadic cubes Q<sub>j</sub> with ∫<sub>Q<sub>j</sub></sub> b<sub>j</sub> = 0 and ∑ \|Q<sub>j</sub>\| ≤ ‖f‖<sub>1</sub>/λ.

**Problem.** Every Calderón–Zygmund singular integral operator (bounded on L<sup>2</sup> with Hörmander kernel cancellation ∫<sub>\|x−y\|&gt;2\|y−y<sub>0</sub>\|</sub> \|K(x,y) − K(x,y<sub>0</sub>)\| dx ≤ C) is automatically weak-type (1,1) and bounded on L<sup>p</sup>(ℝ<sup>n</sup>) for all 1 &lt; p &lt; ∞.

**How the definition helps.** Zero mean ∫ b<sub>j</sub> = 0 lets one subtract K(x, y<sub>j</sub>) inside ∫ K(x,y)b<sub>j</sub>(y) dy, canceling the singularity away from 2Q<sub>j</sub> so the Hörmander integral bounds Tb<sub>j</sub> in L<sup>1</sup> immediately (our own). Combining weak (1,1) with L<sup>2</sup> boundedness via Marcinkiewicz interpolation and duality yields all 1 &lt; p &lt; ∞ (our own).

**Wikipedia:** [Calderón–Zygmund lemma](https://en.wikipedia.org/wiki/Calder%C3%B3n%E2%80%93Zygmund_lemma). It says: “In mathematics, the Calderón–Zygmund lemma is a fundamental result in Fourier analysis, harmonic analysis, and singular integrals.”

**Sources:**

- A. P. Calderón and A. Zygmund, On the existence of certain singular integrals (Acta Math., 1952)
- Elias M. Stein, Singular Integrals and Differentiability Properties of Functions (Princeton University Press, 1970)

### Pseudodifferential symbols turn oscillatory integral composition into algebra

**Remember:** Phase-space symbols a(x,ξ) with \|∂\_ξ<sup>α</sup> ∂<sub>x</sub><sup>β</sup> a\| ≲ ⟨ξ⟩<sup>m−\|α\|</sup> make composition and parametrices algebraic.

*True by definition.* Rank \#2074. MSC 45P05 (Integral operators), 35S05, 47G30. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudodifferential operator of order m is the oscillatory integral operator (Op(a)u)(x) = (2π)<sup>−n</sup> ∫ e<sup>ix·ξ</sup> a(x,ξ) û(ξ) dξ whose symbol a(x,ξ) obeys the Kohn–Nirenberg bounds \|∂\_ξ<sup>α</sup> ∂x<sup>β</sup> a(x,ξ)\| ≤ C{α,β}(1 + \|ξ\|)<sup>m−\|α\|</sup>.

**Problem.** Order-0 pseudodifferential operators are automatically L<sup>2-bounded</sup> (Calderón–Vaillancourt), compositions have explicit asymptotic symbol expansions a \# b \~ ∑ (i<sup>−\|α\|</sup>/α!) ∂\_ξ<sup>α</sup> a ∂<sub>x</sub><sup>α</sup> b, and elliptic symbols invert immediately up to smoothing operators.

**How the definition helps.** Encoding both differential and singular integral operators inside one phase-space symbol algebra replaces messy kernel convolutions by asymptotic differentiation of symbols (our own). Dividing by an elliptic principal symbol constructs a parametrix to arbitrary smoothing order in a few lines (our own).

**Wikipedia:** [Pseudo-differential operator](https://en.wikipedia.org/wiki/Pseudo-differential_operator). It says: “In mathematical analysis a pseudo-differential operator is an extension of the concept of differential operator.”

**Sources:**

- Lars Hörmander, The Analysis of Linear Partial Differential Operators III (Springer, 1985)
- Michael E. Taylor, Pseudodifferential Operators (Princeton University Press, 1981)

### Riesz potentials quantify L<sup>p</sup> smoothing of weakly singular integral operators

**Remember:** Convolving with \|x\|<sup>α−n</sup> maps L<sup>p</sup> boundedly to L<sup>q</sup> (1/q = 1/p − α/n), quantifying weakly singular smoothing.

*True by definition.* Rank \#2778. MSC 45P05 (Integral operators), 42B20, 26A33. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For 0 &lt; α &lt; n, the Riesz potential I\_α is the weakly singular convolution operator (I\_α f)(x) = c<sub>n,α</sub> ∫<sub>ℝ<sup>n</sup></sub> \|x − y\|<sup>α−n</sup> f(y) dy, realizing the fractional inverse power (−Δ)<sup>−α/2</sup>.

**Problem.** By the Hardy–Littlewood–Sobolev fractional integration theorem, I\_α maps L<sup>p</sup>(ℝ<sup>n</sup>) boundedly into L<sup>q</sup>(ℝ<sup>n</sup>) whenever 1 &lt; p &lt; n/α and 1/q = 1/p − α/n, immediately implying Sobolev embeddings and L<sup>p</sup> mapping bounds for all weakly singular integral kernels.

**How the definition helps.** Splitting the kernel \|y\|<sup>α−n</sup> at an optimal cutoff radius R into a local integrable part (bounded by the Hardy–Littlewood maximal function) and a tail part (bounded by Hölder's inequality) optimizes in R to give weak-type (p, q) in three lines (our own). Marcinkiewicz interpolation upgrades it to strong (L<sup>p</sup>, L<sup>q</sup>) boundedness (our own).

**Wikipedia:** [Riesz potential](https://en.wikipedia.org/wiki/Riesz_potential). It says: “In a sense, the Riesz potential defines a fractional inverse power (−Δ)−α/2 of the Laplace operator on Euclidean space. It generalizes to several variables the Riemann–Liouville integrals of one variable.”

**Sources:**

- Elias M. Stein, Singular Integrals and Differentiability Properties of Functions (Princeton University Press, 1970)
- Elliott H. Lieb and Michael Loss, Analysis (2nd ed., AMS, 2001)

### Schur weights bound kernels with divergent rows

**Remember:** Weights p, q &gt; 0 with ∫ K q ≤ Ap and ∫ K p ≤ Bq give L² norm ≤ √(AB) even when raw row integrals diverge.

*Makes the theorem clean to state or prove.* Rank \#10255. MSC 45P05 (Integral operators). arXiv math.FA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a nonnegative measurable kernel K, Schur weights are strictly positive finite measurable functions p and q that K maps below multiples of each other. That is, ∫ K(x,y)q(y) dy ≤ Ap(x) for almost every x and ∫ K(x,y)p(x) dx ≤ Bq(y) for almost every y, with finite A, B ≥ 0.

**Problem.** If K has Schur weights, then integrating K(x,y)f(y) in y defines an operator of norm at most √(AB) on square-integrable functions. For K(x,y) = 1/(x + y) on the positive half-line, p(x) = 1/√x and q(y) = 1/√y are Schur weights with A = B = π.

**How the definition helps.** Cauchy–Schwarz with the weight q bounds \|∫ K f dy\|² by Ap(x) ∫ K f²/q dy (our own). Integrating in x, Tonelli’s theorem and the second bound give at most AB ∫ f², so the norm is at most √(AB) (our own). The weights give finite bounds even when the unweighted row integrals diverge, as for 1/(x + y) (our own). For 1/(x + y), scaling reduces the weighted integral to ∫₀<sup>∞</sup> dt/(√t(1 + t)) = π (our own).

**Wikipedia:** [Schur test](https://en.wikipedia.org/wiki/Schur_test). It says: “Such functions p(x), q(y) are called the Schur test functions.”

**Sources:**

- [Issai Schur, Bemerkungen zur Theorie der beschränkten Bilinearformen mit unendlich vielen Veränderlichen (1911)](https://doi.org/10.1515/crll.1911.140.1)

### Continuous diagonals recover integral operator traces

**Remember:** Continuity pins K(x,y) on the null-set diagonal x = y, making Tr(T) = ∫ K(x,x) dx exact for trace-class T.

*Rules out counterexamples.* Rank \#13113. MSC 45P05 (Integral operators), 47B10. arXiv math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A continuous kernel for an operator T on L²(\[a,b\]) is a continuous function K on \[a,b\]² with (Tf)(x) = ∫ₐᵇ K(x,y)f(y) dy almost everywhere, for every f. Continuity fixes K on the diagonal x = y, a set of measure zero that a merely measurable kernel could change freely.

**Problem.** For a trace-class integral operator, one whose singular values have a finite sum, with a continuous kernel, the trace equals ∫ₐᵇ K(x,x) dx.

**How the definition helps.** Averaging K over small squares along the diagonal gives traces of compressions of T to step functions, and uniform continuity makes these averages approach ∫ K(x,x) dx (our own). These compressions converge to T in trace norm, so their traces converge to the trace of T. The kernel equal to 1 on the diagonal and 0 elsewhere represents the zero operator but has diagonal integral b − a.

**Paper or page:** [Numerical Fredholm determinants for matrix-valued kernels on the real line](https://arxiv.org/abs/2507.22875v1). It says: “Then Tr(𝒦) = ∫ₐᵇ K(x,x) dx.”

**Sources:** none listed.

### Quadratic Tikhonov penalties stabilize Fredholm inversion

**Remember:** Minimizing ‖Ku − f‖² + λ‖u‖² shifts K\*K to K\*K + λI ≥ λI, giving unique inversion with stability 1/(2√λ).

*Rules out counterexamples.* Rank \#3260. MSC 45Q05 (Inverse problems for integral equations), 47A52. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bounded operator K between Hilbert spaces, data f and λ &gt; 0, a Tikhonov regularized solution is a vector u that minimizes ‖Ku − f‖² + λ‖u‖².

**Problem.** The Tikhonov regularized solution exists and is unique for every data f. When the data change, it changes by at most 1/(2√λ) times the norm of the data change.

**How the definition helps.** The minimizer solves (K\*K + λI)u = K\*f, and the penalty makes K\*K + λI bounded below by λ, hence invertible (our own). Even for K = 0, where unregularized minimizers are arbitrary, this gives exactly one solution (our own). For a data change g and solution change v, it gives ‖Kv‖² + λ‖v‖² = Re⟨Kv,g⟩ ≤ ‖Kv‖‖g‖ (our own). Completing the square gives λ‖v‖² ≤ ‖g‖²/4.

**Paper or page:** [Moore-Penrose inverse and applications to linear equations](https://arxiv.org/abs/2110.01332v3). It says: “has a unique global minimizer”

**Sources:** none listed.

### ℓ¹-sparsity penalties recover sparse solutions of underdetermined integral equations

**Remember:** Relaxing ℓ<sup>0</sup> sparsity to convex ℓ<sup>1</sup> minimization recovers s-sparse integral unknowns from O(s log N) data.

*True by definition.* Rank \#4030. MSC 45Q05 (Inverse problems for integral equations), 94A20, 65J22. arXiv math.NA, cs.IT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In compressed sensing for underdetermined integral measurements Ku = f<sup>δ</sup>, sparse regularization minimizes the convex ℓ<sup>1</sup> norm ‖u‖<sub>1</sub> subject to ‖Ku − f<sup>δ‖</sup><sub>2</sub> ≤ δ (or the Lagrangian ‖Ku − f<sup>δ‖</sup><sub>2</sub><sup>2</sup> + α‖u‖<sub>1</sub>), relaxing the NP-hard ℓ<sup>0</sup> count.

**Problem.** Whenever K satisfies the restricted isometry property (RIP) on 2s-sparse vectors, convex ℓ<sup>1</sup> regularization recovers every s-sparse unknown stably with error O(δ) from vastly fewer measurements than the ambient dimension.

**How the definition helps.** The sharp corners of the ℓ<sup>1</sup> cross-polytope lie along sparse coordinate subspaces, so the affine measurement hyperplane hits a sparse vertex first (our own). RIP prevents any sparse difference from falling into ker K, turning convex geometry into an explicit stability bound (our own).

**Wikipedia:** [Compressed sensing](https://en.wikipedia.org/wiki/Compressed_sensing). It says: “Compressed sensing (also known as compressive sensing, compressive sampling, or sparse sampling) is a signal processing technique for efficiently acquiring and reconstructing a signal by finding solutions to underdetermined linear systems.”

**Sources:**

- Emmanuel J. Candès, Justin Romberg, and Terence Tao, Robust uncertainty principles (IEEE Trans. Info. Theory, 2006)
- Simon Foucart and Holger Rauhut, A Mathematical Introduction to Compressive Sensing (Birkhäuser, 2013)

### Source conditions yield optimal convergence rates for spectral regularization

**Remember:** Source condition u<sup>†</sup> = (K\*K)<sup>ν</sup> w lets spectral filters g\_α(K\*K)K\* f<sup>δ</sup> converge at optimal rate O(δ<sup>2ν/(2ν+1)</sup>).

*True by definition.* Rank \#6711. MSC 45Q05 (Inverse problems for integral equations), 65J20, 47A52. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A spectral regularization family replaces K<sup>−1</sup> by bounded operators R\_α = g\_α(K\*K)K\* where g\_α(λ) → 1/λ as α → 0; an abstract Hölder source condition specifies u<sup>†</sup> ∈ ran((K\*K)<sup>ν</sup>) for some smoothness exponent ν &gt; 0.

**Problem.** While worst-case convergence on all of L<sup>2</sup> can be arbitrarily slow, under the source condition u<sup>†</sup> = (K\*K)<sup>ν</sup> w and optimal parameter choice α \~ δ<sup>2/(2ν+1)</sup>, every qualifying spectral filter achieves the minimax error rate ‖R\_α f<sup>δ</sup> − u<sup>†‖</sup> = O(δ<sup>2ν/(2ν+1)</sup>).

**How the definition helps.** Splitting error into bias ‖(I − g\_α(K\*K)K\*K)u<sup>†‖</sup> and noise ‖R\_α(f<sup>δ</sup> − f)‖ turns both terms into scalar supremum estimates over λ = σ<sup>2</sup> (our own). The factor λ<sup>ν</sup> from the source condition balances α<sup>ν</sup> against δ/√α in one algebraic step (our own).

**Wikipedia:** [Regularization (mathematics)](https://en.wikipedia.org/wiki/Regularization_%28mathematics%29). It says: “In mathematics, statistics, finance, and computer science, particularly in machine learning and inverse problems, regularization is a process that converts the answer to a problem to a simpler one. It is often used in solving ill-posed problems or to prevent overfitting.”

**Sources:**

- Heinz W. Engl, Martin Hanke, and Andreas Neubauer, Regularization of Inverse Problems (Kluwer, 1996)
- Andreas Kirsch, An Introduction to the Mathematical Theory of Inverse Problems (3rd ed., Springer, 2021)

### Early-stopped CGNE regularizes first-kind integral equations in square-root steps

**Remember:** Early-stopped conjugate gradient on K\*Ku = K\*f<sup>δ</sup> regularizes first-kind equations in O(√(1/α)) steps.

*True by definition.* Rank \#9598. MSC 45Q05 (Inverse problems for integral equations), 65F10, 65J20. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Conjugate gradient on the normal equations (CGNE/CGLS) builds iterates u<sub>k</sub> in the Krylov subspace span{K\*f<sup>δ</sup>, (K\*K)K\*f<sup>δ</sup>, …} minimizing the exact error ‖u<sub>k</sub> − u<sup>†‖</sup><sub>2</sub> among all Krylov approximations, stopped at the first k with ‖Ku<sub>k</sub> − f<sup>δ‖</sup> ≤ τδ.

**Problem.** Stopped by Morozov's discrepancy principle, CGNE is an order-optimal nonlinear regularization method for ill-posed first-kind integral equations that reaches the optimal bias-variance balance quadratically faster than Landweber iteration.

**How the definition helps.** Instead of using fixed polynomials like Landweber, conjugate gradient adapts its degree-k residual polynomial to the exact singular values present in f<sup>δ</sup>, capturing large-singular-value components first before noise enters (our own). Stopping as soon as the residual hits τδ freezes the iterate right before semi-convergence turns upward (our own).

**Wikipedia:** [Conjugate gradient method](https://en.wikipedia.org/wiki/Conjugate_gradient_method). It says: “In mathematics, the conjugate gradient method is an algorithm for the numerical solution of particular systems of linear equations, namely those whose matrix is positive-semidefinite.”

**Sources:**

- Martin Hanke, Conjugate Gradient Type Methods for Ill-Posed Problems (Longman, 1995)
- Heinz W. Engl, Martin Hanke, and Andreas Neubauer, Regularization of Inverse Problems (Kluwer, 1996)

### Early stopping regularizes Landweber fixed-point iteration

**Remember:** Iterating u<sub>k+1</sub> = u<sub>k</sub> + τK\*(f − Ku<sub>k</sub>) filters modes by 1 − (1 − τσ<sub>n</sub>²)<sup>k</sup>, making 1/k a regularization parameter.

*True by definition.* Rank \#13002. MSC 45Q05 (Inverse problems for integral equations), 45L05. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a first-kind integral equation Ku = f with noisy data f<sup>δ</sup> and step size 0 &lt; τ &lt; 2/‖K‖², Landweber iteration is u<sub>k+1</sub> = u<sub>k</sub> + τK\*(f<sup>δ</sup> − Ku<sub>k</sub>), starting from u<sub>0</sub> = 0, with reciprocal iteration count 1/k acting as a regularization parameter.

**Problem.** When stopped by the discrepancy rule ‖Ku<sub>k</sub> − f<sup>δ‖</sup> ≤ ηδ (η &gt; 1), Landweber iterates converge stably to the minimum-norm solution as the noise level δ → 0 despite diverging as k → ∞ for fixed δ &gt; 0.

**How the definition helps.** In the singular-value basis, k iterations multiply mode n by (1 − (1 − τσ<sub>n</sub>²)<sup>k</sup>)/σ<sub>n</sub>, quickly recovering large-σ<sub>n</sub> components while damping small-σ<sub>n</sub> noise by kτσ<sub>n</sub> (our own). Stopping when the residual hits the noise floor prevents high-frequency noise from amplifying (our own).

**Wikipedia:** [Landweber iteration](https://en.wikipedia.org/wiki/Landweber_iteration). It says: “For ill-posed problems, the iterative method needs to be stopped at a suitable iteration index, because it semi-converges. The reciprocal of the iteration index 1/k acts as a regularization parameter.”

**Sources:**

- Louis Landweber, An iteration formula for Fredholm integral equations of the first kind (1951)
- Heinz W. Engl, Martin Hanke, Andreas Neubauer, Regularization of Inverse Problems (Kluwer, 1996)

### Range plus orthogonal complement characterizes attained fits

**Remember:** A least-squares minimizer of ‖Ku − f‖ exists iff f ∈ R(K) + R(K)⊥, making its closure projection an output.

*Rules out counterexamples.* Rank \#13254. MSC 45Q05 (Inverse problems for integral equations), 45B05. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a bounded operator K between Hilbert spaces, the range R is the set of outputs Ku, and it need not be closed. Let R⊥ be the set of vectors perpendicular to every output. The least-squares domain of K is R + R⊥.

**Problem.** A vector u that minimizes ‖Ku − f‖ exists exactly when f belongs to the least-squares domain R + R⊥.

**How the definition helps.** A vector f lies in R + R⊥ exactly when its projection onto the closure of R is an output (our own). That projection is the closest point of the closure of R to f, so a minimizer exists exactly when it is an output (our own). Our own example is integration from 0 to x on L²(\[0,1\]). Its range is dense, but the constant 1 is not an output, so f = 1 has no least-squares solution.

**Paper or page:** [Fredholm integral equations for function approximation and the training of neural networks](https://arxiv.org/abs/2303.05262v3). It says: “Assume that F ∈ R(𝒢) + R(𝒢)⊥ ⊂ L²(X).”

**Sources:** none listed.

### Itô's formula incorporates quadratic variation into stochastic integral calculus

**Remember:** Including ½∫ f''(X<sub>s</sub>) d⟨X⟩<sub>s</sub> makes f(X<sub>t</sub>) an exact Itô integral and solves linear SDEs in closed form.

*True by definition.* Rank \#917. MSC 45R05 (Random integral equations), 60H05, 60H10. arXiv math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a C<sup>2</sup> function f and an Itô process X<sub>t</sub> = X<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> b<sub>s</sub> ds + ∫<sub>0</sub><sup>t</sup> σ<sub>s</sub> dW<sub>s</sub>, Itô's lemma writes f(X<sub>t</sub>) = f(X<sub>0</sub>) + ∫<sub>0</sub><sup>t</sup> f'(X<sub>s</sub>) dX<sub>s</sub> + (1/2) ∫<sub>0</sub><sup>t</sup> f''(X<sub>s</sub>) σ<sub>s</sub><sup>2</sup> ds.

**Problem.** Itô's formula computes explicit solutions to geometric Brownian motion and Ornstein–Uhlenbeck stochastic integral equations, identifies martingales by setting the drift integral to zero, and links SDEs directly to second-order parabolic PDEs.

**How the definition helps.** Because Brownian increments scale as (ΔW)<sup>2</sup> ≈ Δt rather than o(Δt), the second-order Taylor term does not vanish in the Riemann limit and converges in L<sup>2</sup> to (1/2) ∫ f''(X) σ<sup>2</sup> ds (our own). Accounting for that single drift shift turns nonlinear functions of SDE solutions back into explicit Itô integrals (our own).

**Wikipedia:** [Itô's lemma](https://en.wikipedia.org/wiki/It%C3%B4%27s_lemma). It says: “In mathematics, Itô's lemma or Itô's formula is a result used in Itô calculus to find the differential of a time-dependent function of a stochastic process. It serves as the stochastic calculus counterpart of the chain rule.”

**Sources:**

- Kiyosi Itô, On a formula concerning stochastic differentials (Nagoya Math. J., 1951)
- Bernt Øksendal, Stochastic Differential Equations (6th ed., Springer, 2003)

### Adapted left-endpoint sums yield the Itô isometry

**Remember:** Evaluating adapted integrands at left endpoints cancels increment cross-terms, giving E\[(∫ X dW)²\] = E\[∫ X² dt\].

*True by definition.* Rank \#3309. MSC 45R05 (Random integral equations), 60H05. arXiv math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Itô integral ∫<sub>0</sub><sup>T</sup> X<sub>t</sub> dW<sub>t</sub> of a square-integrable adapted (non-anticipating) process X against Brownian motion W is the L² limit of left-endpoint Riemann sums ∑ X<sub>t<sub>i</sub></sub>(W\_{t<sub>i+1</sub>} − W<sub>t<sub>i</sub></sub>).

**Problem.** For every adapted process with E\[∫<sub>0</sub><sup>T</sup> X<sub>t</sub>² dt\] &lt; ∞, the Itô integral is a linear isometry from L²<sub>ad</sub>(\[0,T\] × Ω) into L²(Ω): E\[(∫<sub>0</sub><sup>T</sup> X<sub>t</sub> dW<sub>t</sub>)²\] = E\[∫<sub>0</sub><sup>T</sup> X<sub>t</sub>² dt\].

**How the definition helps.** Because X<sub>t<sub>i</sub></sub> depends only on history up to t<sub>i</sub>, it is independent of the future increment ΔW<sub>i</sub> (which has mean 0 and variance Δt<sub>i</sub>), killing every off-diagonal product in the squared sum (our own). The exact L² isometry extends the integral uniquely from elementary processes to all L²<sub>ad</sub> integrands (our own).

**Wikipedia:** [Itô isometry](https://en.wikipedia.org/wiki/It%C3%B4_isometry). It says: “In other words, the Itô integral, as a function from the space Lad2(\[0,T\]×Ω) of square-integrable adapted processes to the space L2(Ω) of square-integrable random variables, is an isometry of normed vector spaces”

**Sources:**

- Kiyosi Itô, Stochastic integral (1944)
- Bernt Øksendal, Stochastic Differential Equations (6th ed., Springer, 2003)

### Volterra white-noise kernels construct self-similar fractional Brownian motion

**Remember:** Integrating white noise against Volterra kernel K<sub>H</sub> \~ (t − s)<sup>H−1/2</sup> builds H-self-similar memory processes.

*True by definition.* Rank \#6766. MSC 45R05 (Random integral equations), 60G22, 45D05. arXiv math.PR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Fractional Brownian motion B<sup>H</sup>(t) with Hurst index H ∈ (0, 1) is a centered Gaussian process with covariance (1/2)(t<sup>2H</sup> + s<sup>2H</sup> − \|t − s\|<sup>2H</sup>), represented as a stochastic Volterra integral B<sup>H</sup>(t) = ∫<sub>0</sub><sup>t</sup> K<sub>H</sub>(t, s) dW<sub>s</sub> with singular power kernel K<sub>H</sub>.

**Problem.** The Volterra kernel representation explicitly generates every Hurst roughness H ∈ (0,1) from standard Brownian motion, yields exact covariance and long-range dependence for H &gt; 1/2, and grounds rough volatility Volterra integral equations.

**How the definition helps.** By the Itô isometry, E\[B<sup>H</sup>(t)B<sup>H</sup>(s)\] equals ∫<sub>0</sub><sup>min(t,s)</sup> K<sub>H</sub>(t,u)K<sub>H</sub>(s,u) du, translating fractional covariance directly into a deterministic Volterra kernel factorization (our own). Homogeneity of degree H − 1/2 in K<sub>H</sub> automatically forces H-self-similarity and Hölder regularity below H (our own).

**Wikipedia:** [Fractional Brownian motion](https://en.wikipedia.org/wiki/Fractional_Brownian_motion). It says: “In probability theory, fractional Brownian motion (fBm), also called a fractal Brownian motion, is a generalization of Brownian motion. Unlike classical Brownian motion, the increments of fBm need not be independent.”

**Sources:**

- Benoit B. Mandelbrot and John W. Van Ness, Fractional Brownian motions, fractional noises and applications (SIAM Rev., 1968)
- Francesca Biagini, Yaozhong Hu, Bernt Øksendal, and Tusheng Zhang, Stochastic Calculus for Fractional Brownian Motion and Applications (Springer, 2008)

### Integral form defines stochastic differential equations cleanly

**Remember:** Writing an SDE as X<sub>t</sub> = X<sub>0</sub> + ∫ b ds + ∫ σ dW<sub>s</sub> avoids differentiating Brownian paths and gives Picard uniqueness.

*Makes the theorem clean to state or prove.* Rank \#7732. MSC 45R05 (Random integral equations), 60H10. arXiv math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An Itô stochastic differential equation dX<sub>t</sub> = b(t,X<sub>t</sub>) dt + σ(t,X<sub>t</sub>) dW<sub>t</sub> is defined rigorously as the stochastic Volterra integral equation X<sub>t</sub> = X<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> b(s,X<sub>s</sub>) ds + ∫<sub>0</sub><sup>t</sup> σ(s,X<sub>s</sub>) dW<sub>s</sub> for a continuous adapted process X<sub>t</sub>.

**Problem.** Whenever b and σ satisfy global Lipschitz and linear growth bounds in x, the stochastic integral equation has a unique continuous adapted L² solution on \[0,T\].

**How the definition helps.** Rewriting the differential relation in integral form sidesteps the nowhere-differentiability of Brownian motion completely (our own). Squaring the difference of Picard iterates and applying Cauchy–Schwarz to the drift integral and the Itô isometry to the stochastic integral yields the exact Grönwall/Volterra factorial bound (our own).

**Wikipedia:** [Stochastic differential equation](https://en.wikipedia.org/wiki/Stochastic_differential_equation). It says: “The Itô calculus is based on the concept of non-anticipativeness or causality, which is natural in applications where the variable is time.”

**Sources:**

- Kiyosi Itô, On stochastic differential equations (1951)
- Ioannis Karatzas and Steven E. Shreve, Brownian Motion and Stochastic Calculus (2nd ed., Springer, 1991)

### Wiener–Hopf equations determine optimal causal linear filters

**Remember:** Minimizing MSE over causal filters h(s) (s ≥ 0) yields the Wiener–Hopf equation ∫<sub>0</sub><sup>∞</sup> R<sub>xx</sub>(t−τ)h(τ) dτ = R<sub>sx</sub>.

*True by definition.* Rank \#12620. MSC 45R05 (Random integral equations), 45E10. arXiv math.PR, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For jointly stationary random processes s(t) (signal) and x(t) (noisy observation) with auto- and cross-covariances R<sub>xx</sub>, R<sub>sx</sub>, the causal Wiener filter chooses h supported on \[0,∞) to minimize E\[(s(t) − ∫<sub>0</sub><sup>∞</sup> h(τ)x(t − τ) dτ)²\].

**Problem.** A causal filter h minimizes mean-square estimation error if and only if it satisfies the Wiener–Hopf integral equation ∫<sub>0</sub><sup>∞</sup> R<sub>xx</sub>(t − τ)h(τ) dτ = R<sub>sx</sub>(t) for all t ≥ 0, solved explicitly by spectral factorization of the power spectrum S<sub>xx</sub>.

**How the definition helps.** Orthogonality of the estimation error to every past observation x(t − u) (u ≥ 0) immediately gives the half-line convolution integral equation (our own). Positive-definiteness of R<sub>xx</sub> ensures S<sub>xx</sub>(ω) ≥ 0, allowing Wiener–Hopf spectral factorization to separate the causal part cleanly (our own).

**Wikipedia:** [Wiener filter](https://en.wikipedia.org/wiki/Wiener_filter). It says: “The Wiener filter minimizes the mean square error between the estimated random process and the desired process.”

**Sources:**

- Norbert Wiener, Extrapolation, Interpolation, and Smoothing of Stationary Time Series (MIT Press, 1949)

### Nonzero diagonals ensure generalized Abel uniqueness

**Remember:** When K(p,p) ≠ 0, a second Abel integral turns ∫<sub>a</sub><sup>p</sup> K(p,t)f(t)/(p−t)<sup>β</sup> dt into a unique Volterra equation.

*Rules out counterexamples.* Rank \#13522. MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 45D05. arXiv math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Fix finite a &lt; b and 0 &lt; β &lt; 1. The generalized Abel operator with kernel K sends f to the function p ↦ ∫ₐᵖ K(p,t)f(t)/(p − t)ᵝ dt. Its diagonal is nonzero if K(p,p) ≠ 0 for every p in \[a,b\].

**Problem.** Let K and ∂K/∂p be continuous on a ≤ t ≤ p ≤ b, and let the diagonal be nonzero. Then the values of the generalized Abel operator determine a square-integrable f up to equality almost everywhere.

**How the definition helps.** Applying a second Abel integral and differentiating once gives f(p) times a nonzero multiple of K(p,p), plus an integral of earlier values. Dividing by that multiple gives a Volterra equation of the second kind, whose solution is unique. For contrast, if K(p,t) is a smooth function of t that vanishes on a subinterval, every input supported there gives zero data (our own).

**Paper or page:** [Generalized Abel equations and applications to translation invariant Radon transforms](https://arxiv.org/abs/2306.08180v1). It says: “K(p,p) is non-zero, for p ∈ \[a,b\].”

**Sources:**

- [Generalized Abel equations and applications to translation invariant Radon transforms](https://arxiv.org/abs/2306.08180v1)

### Birkhoff partial indices govern singular integral systems

**Remember:** Factoring matrix symbol G = G\_+ diag(z<sup>k<sub>j</sub></sup>) G\_− decouples a singular system into n scalar index-k<sub>j</sub> problems.

*True by definition.* Rank \#12341. MSC 45F15 (Systems of singular linear integral equations), 45E05. arXiv math.FA, math.CV. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Birkhoff (Wiener–Hopf) factorization of an invertible matrix symbol G on the unit circle splits G(z) = G\_+(z) diag(z<sup>k<sub>1</sub></sup>,…,z<sup>k<sub>n</sub></sup>) G\_−(z), where G\_+, G\_− extend analytically and invertibly inside and outside the circle and k<sub>1</sub> ≥ ⋯ ≥ k<sub>n</sub> are integer partial indices.

**Problem.** For a system of Cauchy singular integral equations Aφ + BSφ = f with symbol G = (A + B)<sup>−1</sup>(A − B), the kernel dimension is ∑ max(k<sub>j</sub>, 0), the cokernel dimension is ∑ max(−k<sub>j</sub>, 0), and the Fredholm index is ∑ k<sub>j</sub> = ind(det G).

**How the definition helps.** Multiplying the matrix Riemann–Hilbert jump condition Φ\_+ = G Φ\_− by G\_+<sup>−1</sup> on the left turns it into (G\_+<sup>−1</sup>Φ\_+) = diag(z<sup>k<sub>j</sub></sup>)(G\_− Φ\_−), completely decoupling the n components (our own). Each component j is then a scalar shift of index k<sub>j</sub>, reading off exact nullity and deficiency beyond what det G alone can detect (our own).

**Wikipedia:** [Birkhoff factorization](https://en.wikipedia.org/wiki/Birkhoff_factorization). It says: “The factorization of an invertible matrix M∈GLn(ℂ\[z,z−1\]) with coefficients that are Laurent polynomials in z is given by a product M=M+M0M−, where M+ has entries that are polynomials in z, M0=diag(zk1,zk2,...,zkn) is diagonal with ki∈ℤ for 1≤i≤n”

**Sources:**

- G. D. Birkhoff, Equivalent singular points of ordinary linear differential equations (1913)
- I. Gohberg and M. G. Krein, Systems of integral equations on a half line with kernels depending on the difference of arguments (1958)

### Iterated collocation transfers a smoothed error bound

**Remember:** Given collocation v = P(f + Kv), setting w = f + Kv yields (I − KP)(u − w) = K(u − Pu), boosting accuracy.

*True by definition.* Rank \#13492. MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20. arXiv math.NA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** For the integral equation u = f + Ku on a bounded interval, let P interpolate at nodes with spacing h. The collocation solution v solves v = P(f + Kv). The iterated collocation approximation is w = f + Kv, which applies the integral operator K once more.

**Problem.** Suppose I − KP has uniformly bounded inverses as h decreases. If ‖K(u − Pu)‖∞ ≤ Chᵖ, then the maximum error of w is bounded by a constant times hᵖ.

**How the definition helps.** Since v = Pw, the error satisfies (I − KP)(u − w) = K(u − Pu) (our own). The uniformly bounded inverse turns the bound Chᵖ on the right into a bound of the same order on u − w. The paper gets its improved rates by bounding K(u − Pu) for its kernels and smooth solutions.

**Paper or page:** [A note on improvement by iteration for the approximate solutions of second kind Fredholm integral equations with Green's kernels](https://arxiv.org/abs/2406.12343v2). It says: “Then ‖φ − φₙᶜ‖∞ = O(h²ʳ⁺¹), ‖φ − φₙˢ‖∞ = O(h²ʳ⁺²).”

**Sources:**

- [Gobinda Rakshit, Shashank K. Shukla, Akshay S. Rane. A note on improvement by iteration for the approximate solutions of second kind Fredholm integral equations with Green's kernels](https://arxiv.org/abs/2406.12343v2)

### Fourier integral operator phases track wave-front propagation geometrically

**Remember:** Curved homogeneous phases Φ(x, y, ξ) turn hyperbolic propagators into canonical wave-front transformations.

*True by definition.* Rank \#5106. MSC 45P05 (Integral operators), 35S30, 58J40. arXiv math.AP, math.SG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Fourier integral operator (FIO) has the oscillatory integral form (Tu)(x) = ∫∫ e<sup>iΦ(x,y,ξ)</sup> a(x,y,ξ) u(y) dy dξ, where the real phase Φ is homogeneous of degree 1 in ξ and satisfies nondegeneracy conditions defining a canonical relation.

**Problem.** Whereas pseudodifferential operators preserve singular supports, FIOs represent exact wave and hyperbolic propagators globally and propagate singularities strictly along the bicharacteristic canonical graph of Φ (Hörmander's theorem).

**How the definition helps.** By nonstationary phase, integrating by parts in ξ kills all contributions except where ∇\_ξ Φ = 0, localizing the distributional kernel to a Lagrangian submanifold (our own). Matching phase stationary points directly yields the geometric-optics Hamiltonian flow of wave fronts (our own).

**Wikipedia:** [Fourier integral operator](https://en.wikipedia.org/wiki/Fourier_integral_operator). It says: “The class of Fourier integral operators contains differential operators as well as classical integral operators as special cases.”

**Sources:**

- Lars Hörmander, Fourier integral operators I (Acta Math., 1971)
- J. J. Duistermaat, Fourier Integral Operators (Birkhäuser, 1996)

### Stochastic convolutions define mild solutions of rough SPDEs cleanly

**Remember:** Mild stochastic convolution ∫<sub>0</sub><sup>t</sup> S(t − s)σ(u) dW<sub>s</sub> lets the smoothing semigroup tame space-time white noise.

*True by definition.* Rank \#4334. MSC 45R05 (Random integral equations), 60H15, 45N05. arXiv math.PR, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A mild solution of a stochastic PDE du = (Au + f(u)) dt + σ(u) dW<sub>t</sub> is an adapted process solving the abstract stochastic Volterra integral equation u(t) = S(t)u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> S(t − s)f(u(s)) ds + ∫<sub>0</sub><sup>t</sup> S(t − s)σ(u(s)) dW<sub>s</sub>, where S(t) = e<sup>tA</sup>.

**Problem.** Even when space-time white noise prevents solutions from ever being differentiable in space or time, the Da Prato–Zabczyk mild integral equation is uniquely solvable by Banach contraction whenever ∫<sub>0</sub><sup>T</sup> ‖S(t)‖<sub>HS</sub><sup>2</sup> dt &lt; ∞.

**How the definition helps.** Moving the unbounded differential operator A into the smoothing heat semigroup S(t − s) eliminates spatial derivatives on rough noise entirely (our own). The Hilbert–Schmidt integrability condition ∫ ‖S(t)‖<sub>HS</sub><sup>2</sup> dt &lt; ∞ makes the stochastic convolution square-integrable by Itô isometry (our own).

**Wikipedia:** [Stochastic partial differential equation](https://en.wikipedia.org/wiki/Stochastic_partial_differential_equation). It says: “In mathematics, stochastic partial differential equations (SPDEs) are a generalization of partial differential equations via random force terms and coefficients, in the same way ordinary stochastic differential equations generalize ordinary differential equations.”

**Sources:**

- Giuseppe Da Prato and Jerzy Zabczyk, Stochastic Equations in Infinite Dimensions (2nd ed., Cambridge University Press, 2014)
- John B. Walsh, An introduction to stochastic partial differential equations (Saint-Flour Lectures, Springer, 1986)

### Rough path iterated integrals restore continuity of stochastic solution maps

**Remember:** Augmenting rough driver X with its iterated area integral 𝕏 makes the solution map (X, 𝕏) ↦ Y continuous.

*True by definition.* Rank \#5159. MSC 45R05 (Random integral equations), 60L20, 60H10. arXiv math.PR. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A rough path of regularity α ∈ (1/3, 1/2\] is a pair 𝐗 = (X, 𝕏) consisting of an α-Hölder path X and a 2α-Hölder second-order iterated-integral tensor 𝕏<sub>s,t</sub> obeying Chen's algebraic relation 𝕏<sub>s,t</sub> − 𝕏<sub>s,u</sub> − 𝕏<sub>u,t</sub> = X<sub>s,u</sub> ⊗ X<sub>u,t</sub>.

**Problem.** By Lyons' universal limit theorem, whereas the Itô map X ↦ Y solving Y<sub>t</sub> = Y<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> f(Y<sub>s</sub>) dX<sub>s</sub> is discontinuous in path norm, the lifted rough integral equation map (X, 𝕏) ↦ Y is deterministic, unique, and locally Lipschitz continuous in rough-path topology.

**How the definition helps.** Supplying the missing Lévy area integral 𝕏<sub>s,t</sub> directly inside the input data captures the exact second-order Taylor remainder that rough paths fail to determine uniquely (our own). Controlled rough integrals then converge pathwise by a deterministic sewing lemma without needing probability or filtrations (our own).

**Wikipedia:** [Rough path](https://en.wikipedia.org/wiki/Rough_path). It says: “In stochastic analysis, a rough path is a generalization of the classical notion of a smooth path. It extends calculus and differential equation theory to handle irregular signals—paths that are too rough for traditional analysis, such as a Wiener process.”

**Sources:**

- Terry J. Lyons, Differential equations driven by rough signals (Rev. Mat. Iberoam., 1998)
- Peter K. Friz and Martin Hairer, A Course on Rough Paths (2nd ed., Springer, 2020)
