### A Lipschitz condition makes ODE solutions unique

**Remember:** Uniform chord bound \|f(t,y₁) − f(t,y₂)\| ≤ L\|y₁ − y₂\| makes Picard's map contract to one solution.

*Rules out counterexamples.* Rank \#99. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations), 26A16. arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on a rectangle around (t₀,y₀) is Lipschitz in y if one constant L ≥ 0 bounds every chord slope in the y direction. That is, \|f(t,y₁) − f(t,y₂)\| ≤ L\|y₁ − y₂\| for all t, y₁, y₂ in the rectangle.

**Problem.** If f is continuous and Lipschitz in y, the initial value problem y′ = f(t, y), y(t₀) = y₀ has exactly one solution near t₀.

**How the definition helps.** The Picard map sends y to y₀ + ∫ f(s,y(s)) ds, and the Lipschitz bound makes it multiply distances by at most L times the interval length (our own). On a short enough interval the Picard map sends a closed ball of continuous functions into itself and is a contraction (our own argument). Banach’s fixed-point theorem then gives exactly one solution near t₀. Without the bound, y′ = y²ᐟ³ admits both y = 0 and y = (t/3)³ through (0,0).

**Wikipedia:** [Picard–Lindelöf theorem](https://en.wikipedia.org/wiki/Picard%E2%80%93Lindel%C3%B6f_theorem). It says: “The uniqueness theorem does not apply because the derivative of the function f(y) = y²ᐟ³ is not bounded in the neighborhood of y = 0 and therefore it is not Lipschitz continuous, violating the hypothesis of the theorem.”

**Sources:** none listed.

### The matrix exponential solves every constant-coefficient linear system

**Remember:** Defining exp(tA) = ∑ tᵏAᵏ/k! satisfies (exp(tA))′ = A exp(tA), solving x′ = Ax by x(t) = exp(tA)x₀.

*True by definition.* Rank \#186. MSC 34A30 (Linear ordinary differential equations and systems), 15A16. arXiv math.CA, math.DS. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an n × n matrix A, the matrix exponential exp(tA) is the convergent power series ∑<sub>k≥0</sub> (tᵏ/k!) Aᵏ, with A⁰ = I.

**Problem.** For every initial vector x₀, the unique solution of x′ = Ax with x(0) = x₀ is x(t) = exp(tA)x₀, and exp((t + s)A) = exp(tA)exp(sA).

**How the definition helps.** Because the series converges absolutely on every bounded interval, differentiating term by term shifts each k! to (k − 1)! and pulls out one factor of A, giving (exp(tA))′ = A exp(tA) immediately (our own). Setting t = 0 gives I, so x(t) = exp(tA)x₀ solves the initial-value problem; uniqueness then forces the group law exp((t + s)A) = exp(tA)exp(sA) (our own).

**Wikipedia:** [Matrix exponential](https://en.wikipedia.org/wiki/Matrix_exponential). It says: “It is used to solve systems of linear differential equations.”

**Sources:**

- M. W. Hirsch, S. Smale, and R. L. Devaney, Differential Equations, Dynamical Systems, and an Introduction to Chaos (2012)

### The Laplace transform turns linear initial-value problems into algebra

**Remember:** Mapping y(t) to Y(s) = ∫₀<sup>∞</sup> e<sup>(−st)</sup>y(t) dt turns derivatives into sY(s) − y(0), solving IVPs algebraically.

*True by definition.* Rank \#483. MSC 34A25 (Analytical theory of ordinary differential equations: series, transformations, transforms, operational calculus, etc.), 34A30, 44A10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a function y on \[0, ∞) of exponential order, its Laplace transform is Y(s) = ∫₀<sup>∞</sup> e<sup>(−st)</sup>y(t) dt for Re s large enough. Integration by parts maps y′ to sY(s) − y(0), folding initial values directly into multiplication by s.

**Problem.** Every constant-coefficient linear initial-value problem with piecewise continuous forcing of exponential order transforms into a linear algebraic equation for Y(s), whose unique rational-plus-forcing inverse recovers y(t).

**How the definition helps.** Differentiation becomes multiplication by s minus initial data, so a differential equation p(D)y = f becomes p(s)Y(s) = F(s) + q(s) for a polynomial q carrying the initial values (our own). Dividing by p(s) and inverting via partial fractions or convolution yields the unique solution; the analytical work sits in the inversion and uniqueness theorems for the transform (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “converting differentiation and integration in the time domain into the algebraic operations multiplication and division in the Laplace domain”

**Sources:**

- G. Doetsch, Introduction to the Theory and Application of the Laplace Transformation (1974)
- W. E. Boyce and R. C. DiPrima, Elementary Differential Equations and Boundary Value Problems

### A polynomial in differentiation gives all constant-coefficient solutions

**Remember:** Writing a constant-coefficient ODE as p(D)y = 0 factors roots λ of multiplicity m into tʲe<sup>(λt)</sup>.

*Makes the theorem clean to state or prove.* Rank \#818. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let D mean differentiation with respect to t. A homogeneous linear equation with constant coefficients is p(D)y = 0, where the characteristic polynomial p carries the coefficients of the equation.

**Problem.** For every root λ of multiplicity m, take the functions exp(λt)tʲ for integers j from zero through m − 1. Together these functions form a complex basis for all solutions.

**How the definition helps.** The key rule is (D − λ)(exp(λt)g) = exp(λt)g′. A root λ of multiplicity m makes (D − λ)ᵐ a factor of p, and by the rule this factor kills exp(λt)tʲ for j &lt; m (our own argument). The other factors act invertibly on each such family, which proves independence of the whole list. The initial-value theorem gives a solution space of dimension equal to the degree of p, so the list spans.

**Wikipedia:** [Characteristic equation (calculus)](https://en.wikipedia.org/wiki/Characteristic_equation_%28calculus%29). It says: “The roots may be real or complex, as well as distinct or repeated.”

**Paper or page:** [Derivation of Auxiliary Equation to Constant Coefficient LSOODE](https://proofwiki.org/wiki/Derivation_of_Auxiliary_Equation_to_Constant_Coefficient_LSOODE). It says: “The fact that the solutions of (2) dictate the general solution of (1) can be derived.”

**Sources:** none listed.

### Derivative coordinates turn higher-order equations into first-order systems

**Remember:** Packing (y, y′, …, y⁽ⁿ⁻¹⁾) as a state vector reduces any order-n ODE to one first-order system.

*Makes the theorem clean to state or prove.* Rank \#1875. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations), 34A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For an equation of order n, the state vector is (y, y′, …, y⁽ⁿ⁻¹⁾), so the derivative of each coordinate is the next coordinate.

**Problem.** An equation that gives the highest derivative in terms of time and these coordinates has an equivalent first-order system for the state vector. Its first coordinate recovers y, and its initial state records all the prescribed derivatives.

**How the definition helps.** Each coordinate differentiates to the next, so only the last one needs the original equation (our own argument). Reading the chain of coordinate equations back gives the converse and recovers all prescribed derivatives of y (our own argument). First-order existence and uniqueness theorems therefore transfer to higher order equations.

**nLab:** [ordinary differential equation](https://ncatlab.org/nlab/show/ordinary+differential+equation). It says: “a higher-order differential equation can be turned into a system of first-order equations.”

**Sources:** none listed.

### Integrating factors turn linear first-order equations into integrals

**Remember:** Multiplying y′ + py = q by μ = exp(∫p) collapses the left side to (μy)′, leaving one integral.

*True by definition.* Rank \#3443. MSC 34A30 (Linear ordinary differential equations and systems), 34A05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For y′ + py = q, an integrating factor is a nowhere-zero function μ that turns the left side into a product derivative: μ(y′ + py) = (μy)′ for every differentiable y.

**Problem.** Let p and q be continuous on an interval, and let P be an antiderivative of p. With μ = exp(P), the solutions are exactly the functions for which μy is an antiderivative of μq.

**How the definition helps.** The equation becomes (μy)′ = μq, so solving it takes one integration. Matching the product rule gives μ′ = pμ, which μ = exp(P) solves (our own calculation).

**Paper or page:** [ProofWiki](https://proofwiki.org/wiki/Integrating_Factor_for_First_Order_ODE/Function_of_One_Variable). It says: “\\mu(x) = e<sup>\\int g(x)\\,dx</sup> is an integrating factor for (1).”

**Sources:** none listed.

### Wronskian rows turn Abel’s identity into a scalar equation

**Remember:** Stacking derivatives in the Wronskian W makes W′ = −pW by determinant rules, proving Abel's formula.

*Makes the theorem clean to state or prove.* Rank \#3469. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Wronskian of n solutions of a homogeneous linear equation of order n is a determinant. Its rows list the solutions, then their first derivatives, and so on through order n − 1.

**Problem.** Suppose the leading coefficient is one and all coefficients are continuous. If p multiplies the derivative of order n − 1, then the Wronskian satisfies Abel’s formula W(t) = W(s) exp(−∫ₛᵗ p(r) dr).

**How the definition helps.** The derivative of a determinant is the sum of the determinants with one row differentiated. Every differentiated row except the last repeats the row below it, so W′ is the determinant with the last row replaced by the nth derivatives (our own argument). The equation writes that row as a combination of all rows, and every term except −p times the last row repeats a row and vanishes. Thus W′ = −pW, which integrates to the formula.

**nLab:** [Wronskian](https://ncatlab.org/nlab/show/Wronskian). It says: “The Wronskian is its determinant.”

**Wikipedia:** [Abel's identity](https://en.wikipedia.org/wiki/Abel%27s_identity). It says: “Differentiating the Wronskian using the product rule gives”

**Sources:** none listed.

### A clock coordinate makes any time-dependent equation autonomous

**Remember:** Appending a clock state s with s′ = 1 converts x′ = f(t, x) into an autonomous system x′ = f(s, x).

*Makes the theorem clean to state or prove.* Rank \#10281. MSC 34A26 (Geometric methods in ordinary differential equations), 34A12. arXiv math.DS, math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An autonomous system gives each derivative as a function of the current state alone. For x′ = f(t,x), add a clock s to the state with s′ = 1 and x′ = f(s,x), so the rule reads time from the state.

**Problem.** Every solution starting at time t₀ corresponds to a solution of this autonomous system with starting clock s(0) = t₀. The clock and position at elapsed time τ are t₀ + τ and x(t₀ + τ).

**How the definition helps.** The clock equation gives s(τ) = t₀ + τ, so the position obeys the original time-dependent rule (our own argument). Conversely, attaching that clock to an original solution gives a solution of the enlarged system (our own argument).

**Wikipedia:** [Autonomous system (mathematics)](https://en.wikipedia.org/wiki/Autonomous_system_%28mathematics%29). It says: “does not explicitly depend on the independent variable.”

**Sources:** none listed.

### A reciprocal integral straightens every nonstationary separable solution

**Remember:** For separable y′ = g(t)h(y), integrating H(y) = ∫ 1/h turns H(y(t))′ = g(t) into direct quadrature.

*Rules out counterexamples.* Rank \#11517. MSC 34A05 (Explicit solutions, first integrals of ordinary differential equations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A separable equation has the form y′ = g(t)h(y). On an interval of y where h never vanishes, its reciprocal integral H(y) is the integral of 1/h from a fixed point a to y.

**Problem.** For continuous g and locally Lipschitz h, every solution stays at a zero of h or stays in one interval where h never vanishes. In that interval it satisfies H(y(t)) = H(y(s)) + ∫ₛᵗ g(r) dr.

**How the definition helps.** The chain rule gives the time derivative of H(y(t)) as y′/h(y) = g(t), and integrating from s to t gives the formula (our own argument). A locally Lipschitz h has bounded difference quotients near each point, and this makes solutions unique. Uniqueness keeps a solution from reaching a zero of h, where a constant solution already sits. Dividing y′ = y by y would lose the constant solution y = 0 (our own example).

**Wikipedia:** [Separation of variables](https://en.wikipedia.org/wiki/Separation_of_variables). It says: “If one can evaluate the two integrals, one can find a solution to the differential equation.”

**Paper or page:** [Solution to Separable Differential Equation/General Result](https://proofwiki.org/wiki/Solution_to_Separable_Differential_Equation/General_Result). It says: “Its general solution is found by solving the integration”

**Sources:** none listed.

### Exact equations trace level sets of a potential

**Remember:** M dx + N dy = 0 is exact when (M, N) = ∇f for a potential f, so df = 0 makes solutions level sets.

*True by definition.* Rank \#12509. MSC 34A05 (Explicit solutions, first integrals of ordinary differential equations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The equation M dx + N dy = 0 is exact if M and N are the partial derivatives ∂f/∂x and ∂f/∂y of one differentiable function f, its potential. Then the left side of the equation is the differential df.

**Problem.** A differentiable graph on an interval solves an exact equation exactly when f is constant along the graph.

**How the definition helps.** Along a graph y(x), the chain rule gives the derivative of f(x, y(x)) as M + Ny′, so the equation says this derivative is zero (our own account). A zero derivative on an interval means f is constant. For continuously differentiable M and N on a simply connected open region, ∂M/∂y = ∂N/∂x guarantees a potential.

**Paper or page:** [ProofWiki](https://proofwiki.org/wiki/Solution_to_Exact_Differential_Equation). It says: “The general solution of such an equation is: f(x, y) = C”

**Sources:** none listed.

### Dividing by one solution yields a second by integration

**Remember:** Given a nowhere-zero solution u of y″ + py′ + qy = 0, setting v = y/u drops the v term to order one.

*Makes the theorem clean to state or prove.* Rank \#12692. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let u be a known solution of y″ + py′ + qy = 0 that has no zeros on the interval. Reduction of order takes the ratio v = y/u as the new unknown.

**Problem.** Assume p and q are continuous on the interval and choose any base point s there. Then y(t) = u(t)∫ₛᵗ exp(−∫ₛʳ p(z) dz)/u(r)² dr is a second independent solution.

**How the definition helps.** Because u already solves the equation, every term with v alone cancels, and v′ obeys the first-order equation (u²v′)′ = −pu²v′ (our own calculation). One exponential solves this equation: with u(s)²v′(s) = 1 we get u²v′ = exp(−∫ₛʳ p), and integrating v′ gives the formula. Since v′ ≠ 0, the ratio v is not constant, so y is independent of u.

**Wikipedia:** [Reduction of order](https://en.wikipedia.org/wiki/Reduction_of_order). It says: “a second linearly independent solution to this differential equation”

**Sources:** none listed.

### A power of the unknown makes Bernoulli equations linear

**Remember:** For y′ + p(t)y = q(t)yⁿ (n ≠ 0, 1), setting u = y¹⁻ⁿ turns the nonlinear ODE linear in u.

*Makes the theorem clean to state or prove.* Rank \#13096. MSC 34A05 (Explicit solutions, first integrals of ordinary differential equations), 34A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Bernoulli equation has the form y′ + p(t)y = q(t)yⁿ, where n is a real number other than zero or one. The Bernoulli substitution for a positive solution y is u = y¹⁻ⁿ.

**Problem.** Suppose p and q are continuous. Under u = y¹⁻ⁿ, positive solutions of the Bernoulli equation correspond exactly to positive solutions of u′ + (1 − n)pu = (1 − n)q.

**How the definition helps.** The substitution gives u′ = (1 − n)y⁻ⁿy′. So multiplying the Bernoulli equation by (1 − n)y⁻ⁿ gives u′ + (1 − n)pu = (1 − n)q (our own argument). The change runs both ways, because positive u has the inverse y = u<sup>(1/(1−n))</sup> (our own argument).

**Wikipedia:** [Bernoulli differential equation](https://en.wikipedia.org/wiki/Bernoulli_differential_equation). It says: “reduces any Bernoulli equation to a linear differential equation”

**Sources:** none listed.

### Logarithmic time turns Cauchy–Euler equations into constant-coefficient ones

**Remember:** Setting t = log x turns the scaling operator xy′ into d/dt, giving constant coefficients.

*True by definition.* Rank \#13233. MSC 34A25 (Analytical theory of ordinary differential equations: series, transformations, transforms, operational calculus, etc.), 34A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For x &gt; 0, the Euler operator is Dy = xy′, the rate of change of y per unit of log x. A second-order Euler equation is x²y″ + axy′ + by = 0, with constants a and b.

**Problem.** Set t = log x and write Y(t) = y(exp t). Then x²y″ + axy′ + by = 0 becomes Y″ + (a − 1)Y′ + bY = 0.

**How the definition helps.** The Euler equation has constant coefficients in D, because x²y″ = D(Dy) − Dy. With t = log x, the chain rule gives dY/dt = Dy, so D becomes ordinary differentiation (our own calculation). Then x²y″ becomes Y″ − Y′, which gives Y″ + (a − 1)Y′ + bY = 0.

**Wikipedia:** [Cauchy–Euler equation](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Euler_equation). It says: “can be used to reduce this equation to a linear differential equation with constant coefficients.”

**Sources:** none listed.

### A conserved predator–prey invariant forces periodic Lotka–Volterra cycles

**Remember:** Lotka–Volterra admits the convex invariant V = δx − γ ln x + βy − α ln y, forcing all positive orbits to close.

*True by definition.* Rank \#3502. MSC 34C60 (Qualitative investigation and simulation of ordinary differential equation models), 92D25. arXiv math.DS, q-bio.PE. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lotka–Volterra predator–prey ODE x′ = αx − βxy, y′ = −γy + δxy on the positive quadrant admits the exact first integral V(x, y) = δx − γ ln x + βy − α ln y.

**Problem.** Every positive initial condition away from the coexistence equilibrium (γ/δ, α/β) traces a closed periodic oscillation whose time-averaged populations equal the equilibrium values independently of amplitude.

**How the definition helps.** Because V(x, y) is strictly convex and blows up on the boundary of the first quadrant, every non-minimum level curve V = c is a closed oval, making periodicity immediate without solving the nonlinear system. The hard work in ecology is testing how realistic carrying capacities break this neutrally stable center (our own).

**Wikipedia:** [Lotka–Volterra equations](https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations). It says: “The Lotka–Volterra equations, also known as the Lotka–Volterra predator–prey model, are a pair of first-order nonlinear differential equations, frequently used to describe the dynamics of biological systems in which two species interact”

**Sources:**

- J. D. Murray, Mathematical Biology I: An Introduction (2002)

### Compartmental S-I-R state splitting exposes exact epidemic thresholds

**Remember:** Splitting populations into S, I, R compartments yields a conserved sum and outbreak threshold R<sub>0</sub> = βS<sub>0</sub>/γ.

*Makes the theorem clean to state or prove.* Rank \#5308. MSC 34C60 (Qualitative investigation and simulation of ordinary differential equation models), 92D30. arXiv math.DS, q-bio.PE. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Kermack–McKendrick SIR compartmental ODE divides a constant population into susceptible S, infectious I, and removed R classes evolving by S′ = −βSI, I′ = βSI − γI, R′ = γI.

**Problem.** An epidemic outbreak occurs if and only if the basic reproduction number R<sub>0</sub> = βS(0)/γ &gt; 1, and dividing I′ by S′ integrates explicitly to determine the exact final epidemic size without solving for time.

**How the definition helps.** Separating S, I, R makes S(t) strictly decreasing and exposes the exact invariant I + S − (γ/β) ln S = const, reducing both the outbreak threshold and final-size equation to elementary algebra. The hard work in multi-group models is defining R<sub>0</sub> via the next-generation matrix spectral radius (our own).

**Wikipedia:** [Compartmental models (epidemiology)](https://en.wikipedia.org/wiki/Compartmental_models_%28epidemiology%29). It says: “In these models, the population is divided into compartments labeled with shorthand notation – most commonly S, I, and R, representing Susceptible, Infectious, and Removed individuals.”

**Sources:**

- W. O. Kermack and A. G. McKendrick, A contribution to the mathematical theory of epidemics (1927)

### Trace and determinant classify planar linear sinks, sources, and saddles

**Remember:** For a 2×2 Jacobian A, det A &lt; 0 gives a saddle while det A &gt; 0 splits sinks (tr A &lt; 0) from sources (tr A &gt; 0).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4256. MSC 34D20 (Stability of solutions to ordinary differential equations), 34C05. arXiv math.DS. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** At an equilibrium of a continuously differentiable planar system, let A be the matrix of first derivatives of the field. Its trace and determinant are the sum and the product of its two eigenvalues.

**Problem.** At a planar equilibrium, a negative determinant gives a saddle, with both approaching and escaping directions. With positive determinant, negative trace gives an attracting sink and positive trace a repelling source.

**How the definition helps.** A negative product forces real eigenvalues of opposite signs, which is a saddle. A positive product with nonzero sum gives both real parts the sign of the sum (our own argument). The linearization theorem carries these cases from the matrix to the nonlinear system.

**Wikipedia:** [Linear stability](https://en.wikipedia.org/wiki/Linear_stability). It says: “If all the eigenvalues have negative real part, then the solution is called linearly stable.”

**Sources:** none listed.

### Exponential weights prove both forms of Grönwall’s inequality

**Remember:** Multiplying by w(t) = exp(−∫₀ᵗ b) satisfies w′ = −bw, turning u′ ≤ bu into (wu)′ ≤ 0 immediately.

*True by definition.* Rank \#297. MSC 34A40 (Differential inequalities involving functions of a single real variable), 26D10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For continuous b ≥ 0 on \[0,T\], the weight w(t) = exp(−∫₀ᵗ b(s) ds) divides out the growth that u′ = bu would produce, since w′ = −bw.

**Problem.** If u is differentiable and u′ ≤ bu, then wu ≤ u(0). If continuous u satisfies u(t) ≤ a + ∫₀ᵗ b(s)u(s) ds for constant a ≥ 0, then wu ≤ a.

**How the definition helps.** Since w′ = −bw, the bound u′ ≤ bu gives (wu)′ ≤ 0, so wu ≤ u(0) (our own calculation). For the integral form, let v be the right side; then u ≤ v and v′ = bu ≤ bv because b ≥ 0. The differential bound applied to v gives wu ≤ wv ≤ v(0) = a.

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “Thus the derivative of the function u(t)/v(t) is non-positive”

**Sources:**

- [T. H. Gronwall (1919), Note on the Derivatives with Respect to a Parameter of the Solutions of a System of Differential Equations](https://doi.org/10.2307/1967124)

### A moving solution basis cancels the homogeneous part in variation of parameters

**Remember:** Writing x = U(t)c(t) in a fundamental basis U cancels Ax, reducing x′ = Ax + b to c′ = U⁻¹b.

*True by definition.* Rank \#1170. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For x′ = A(t)x + b(t), a fundamental matrix U has columns that form a basis of solutions of x′ = A(t)x. Variation of parameters writes a solution as x = Uc, with moving coordinates c(t) = U(t)⁻¹x(t).

**Problem.** For continuous coefficients and forcing, the solution with x(s) = xₛ is x(t) = U(t)\[U(s)⁻¹xₛ + ∫ₛᵗ U(r)⁻¹b(r) dr\].

**How the definition helps.** Since U′ = AU, the product rule turns the equation for x = Uc into Uc′ = b (our own calculation). So c′ = U⁻¹b, and integrating from s gives the formula (our own calculation). U(t) stays invertible because a solution of x′ = Ax that is zero at one time is zero everywhere, by uniqueness (our own explanation).

**Wikipedia:** [Variation of parameters](https://en.wikipedia.org/wiki/Variation_of_parameters). It says: “The general method of variation of parameters allows for solving an inhomogeneous linear equation”

**Paper or page:** [General Vector Solution of Fundamental Matrix](https://proofwiki.org/wiki/General_Vector_Solution_of_Fundamental_Matrix). It says: “Φ(t)c is a general solution of x′ = A(t)x.”

**Sources:** none listed.

### Initial data give linear coordinates on the order-n solution space

**Remember:** Evaluating (y(s), …, y<sup>(n−1)</sup>(s)) maps order-n linear ODE solutions bijectively to ℝ<sup>n</sup>, fixing dimension n.

*Makes the theorem clean to state or prove.* Rank \#2024. MSC 34A30 (Linear ordinary differential equations and systems), 34A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a real homogeneous linear equation of order n ≥ 1, fix a time s in its interval. The initial-data map sends each real solution y to (y(s), y′(s), …, y⁽ⁿ⁻¹⁾(s)) in ℝⁿ, and it is linear because differentiation and evaluation are.

**Problem.** For an equation of order n with continuous coefficients and leading coefficient one, the initial-data map is a linear bijection onto ℝⁿ. Thus the real solution space has dimension n.

**How the definition helps.** The linear existence theorem makes the map onto, and uniqueness makes it one-to-one (our own argument). A linear bijection onto ℝⁿ gives dimension n.

**Paper or page:** [Analysis of the Geometric Structure of Neural Networks and Neural ODEs via Morse Functions](https://arxiv.org/abs/2405.09351v3). It says: “has a unique solution y: ℐ → ℝᵐ.”

**Sources:** none listed.

### Flow-box coordinates straighten any nonvanishing vector field to ∂/∂y<sub>1</sub>

**Remember:** Flowing a transverse slice along a nonvanishing vector field builds flow-box coordinates where x′ = ∂/∂y<sub>1</sub>.

*True by definition.* Rank \#2041. MSC 34A26 (Geometric methods in ordinary differential equations), 34C20. arXiv math.DS, math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** At a regular point p where a smooth vector field X(p) ≠ 0, flow-box coordinates (y<sub>1</sub>, …, y<sub>n</sub>) are defined by transporting a local transverse hypersurface Σ along the flow Φ<sub>y<sub>1</sub></sub>(z) for z ∈ Σ.

**Problem.** Near any non-equilibrium point, every smooth autonomous ODE is locally diffeomorphic to constant unit motion ∂/∂y<sub>1</sub>, so all local qualitative complexity concentrates exclusively at equilibria.

**How the definition helps.** Because the flow map (t, z) ↦ Φ<sub>t</sub>(z) sends ∂/∂t directly to X and has invertible Jacobian when X(p) is transverse to Σ, the inverse function theorem makes the rectification immediate. The hard work is establishing smooth dependence of the flow on initial conditions (our own).

**Wikipedia:** [Straightening theorem for vector fields](https://en.wikipedia.org/wiki/Straightening_theorem_for_vector_fields). It says: “given a vector field X on a manifold, there exist local coordinates y1,…,yn such that X=∂/∂y1 in a neighborhood of a point where X is nonzero.”

**Sources:**

- V. I. Arnold, Ordinary Differential Equations (1992)

### Normalizing at the start time makes state-transition matrices compose

**Remember:** Setting Φ(t, s) = U(t)U(s)⁻¹ cancels the choice of fundamental basis and yields Φ(t, s)Φ(s, r) = Φ(t, r).

*True by definition.* Rank \#2741. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A fundamental matrix U(t) has columns forming a basis of solutions of x′ = A(t)x. Define Φ(t,s) = U(t)U(s)⁻¹ as the transition matrix that sends a state at s to its state at t.

**Problem.** For continuous A on an interval and any times r, s and t there, Φ(t,s)Φ(s,r) = Φ(t,r). Also Φ(t,s)⁻¹ = Φ(s,t).

**How the definition helps.** Writing Φ(t,s) = U(t)U(s)⁻¹ makes the middle factors U(s)⁻¹U(s) cancel in the product (our own argument). U(s) is invertible by uniqueness, so Φ(t,s) sends each state at s to the unique solution's state at t. Hence Φ does not depend on the chosen basis.

**Wikipedia:** [State-transition matrix](https://en.wikipedia.org/wiki/State-transition_matrix). It says: “Φ(t,τ) ≡ U(t)U⁻¹(τ)”

**Paper or page:** [General Vector Solution of Fundamental Matrix](https://proofwiki.org/wiki/General_Vector_Solution_of_Fundamental_Matrix). It says: “Φ(t)c is a general solution of x′ = A(t)x.”

**Sources:** none listed.

### Integral solutions bound sensitivity to initial data and forcing errors

**Remember:** Rewriting IVPs as x(t) = x<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> f(s, x) ds turns Lipschitz bounds via Grönwall into data sensitivity.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2761. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A continuous curve x on \[0,T\] is an integral solution with initial state x₀ if x(t)=x₀+∫₀ᵗ f(s,x(s)) ds for every t∈\[0,T\].

**Problem.** Let x and y be integral solutions on \[0,T\] for continuous right sides f and g, with initial states x₀ and y₀. If f is L-Lipschitz in the state and ‖f − g‖ ≤ ε, then ‖x(t) − y(t)‖ ≤ (‖x₀ − y₀‖ + εt)exp(Lt) for every t in \[0,T\].

**How the definition helps.** Subtracting the two integral equations bounds the separation d(s) by ‖x₀ − y₀‖ + εt + L∫₀ˢ d(r) dr for s ≤ t (our own argument). Grönwall's inequality turns this into the stated bound.

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “an important tool to obtain various estimates”

**Paper or page:** [Fixed Point Formulation of Explicit ODE](https://proofwiki.org/wiki/Fixed_Point_Formulation_of_Explicit_ODE). It says: “(Tx)(t) = x₀ + ∫ₜ₀ᵗ f(s,x(s)) ds”

**Sources:** none listed.

### Equicontinuous approximations prove Peano existence without Lipschitz bounds

**Remember:** Bounding \|f\| ≤ M makes Euler polygons uniformly M-Lipschitz, so Arzelà–Ascoli extracts a solution.

*Makes the theorem clean to state or prove.* Rank \#4446. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations), 46B50. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of curves on an interval is equicontinuous if one modulus of continuity bounds all curves simultaneously. For y′ = f(t, y) with continuous f bounded by M on a closed box, piecewise-linear Euler polygons have slopes at most M and hence share the common Lipschitz constant M.

**Problem.** Peano's existence theorem: if f is continuous on an open neighborhood of (t₀, y₀), then y′ = f(t, y) with y(t₀) = y₀ has at least one local C¹ solution, even when uniqueness fails.

**How the definition helps.** Uniformly bounded slopes make the Euler polygons equicontinuous and uniformly bounded, so Arzelà–Ascoli guarantees a uniformly convergent subsequence (our own). Uniform continuity of f passes the integral equation to the limit curve, proving existence without needing a contraction (our own).

**Wikipedia:** [Peano existence theorem](https://en.wikipedia.org/wiki/Peano_existence_theorem). It says: “so by the Arzelà–Ascoli theorem they are relatively compact.”

**Sources:**

- G. Peano, Démonstration de l'intégrabilité des équations différentielles ordinaires, Math. Ann. 37 (1890), 182–228
- P. Hartman, Ordinary Differential Equations (2nd ed., 1982)

### Linear growth bounds rule out finite-time escape for global existence

**Remember:** Bounding ‖f(t, x)‖ ≤ A + B‖x‖ lets Grönwall cap ‖x(t)‖ on bounded intervals, yielding global solutions.

*Rules out counterexamples. Confidence: medium.* Rank \#5509. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A right side f(t,x) has at most linear growth if ‖f(t,x)‖ ≤ A + B‖x‖ for every state x, with constants A, B ≥ 0. The constants may depend on the bounded closed time interval that contains t. So the speed of a solution grows at most in proportion to its distance from the origin.

**Problem.** Suppose f is continuous on ℝ × ℝⁿ and Lipschitz in the state variable on each compact box. Under the linear growth bound, every initial value gives a unique solution for all real times.

**How the definition helps.** Grönwall's inequality bounds ‖x(t)‖ on each finite time interval, forward and backward, because the speed is at most A + B‖x‖ (our own argument). A solution that stays bounded continues past any finite endpoint. Without the bound, y′ = y² with y(0) = 1 gives 1/(1 − t), which escapes at t = 1 (our own example).

**Wikipedia:** [Ordinary differential equation](https://en.wikipedia.org/wiki/Ordinary_differential_equation). It says: “if the conditions of Grönwall's inequality are met.”

**Sources:** none listed.

### Finite maximal time forces escape from every compact set

**Remember:** A maximal solution cannot extend further, so a finite endpoint forces it to leave every compact set.

*Makes the theorem clean to state or prove.* Rank \#6456. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A solution is maximal if no solution extends it to a strictly longer interval, so it can never be restarted near its end and continued further.

**Problem.** For a smooth vector field on an open set, a maximal trajectory with a finite forward endpoint eventually leaves every compact subset of that set.

**How the definition helps.** Suppose the trajectory returns to a compact set K at times arbitrarily close to its finite endpoint (our own argument). Local existence gives all starting points in K a common positive time, so restarting late enough reaches past the endpoint. Uniqueness glues the two pieces together, which contradicts maximality.

**Wikipedia:** [Ordinary differential equation](https://en.wikipedia.org/wiki/Ordinary_differential_equation). It says: “A solution that has no extension is called a maximal solution.”

**Sources:** none listed.

### Exponentially weighted distance makes Picard iteration contract on any interval

**Remember:** Weighting sup-norm by exp(−kt) makes Picard's integral map shrink errors by L/k on all of \[0, T\].

*True by definition. Confidence: medium.* Rank \#8266. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Picard step sends a continuous curve x on \[0,T\] to the curve t ↦ y₀ + ∫₀ᵗ f(s,x(s)) ds. For a constant k &gt; 0, the weighted distance between two curves is the maximum over \[0,T\] of exp(−kt) times their separation. The weight discounts late times, where integral errors pile up.

**Problem.** Suppose f is continuous on \[0,T\] × ℝⁿ and satisfies ‖f(t,x) − f(t,y)‖ ≤ L‖x − y‖. Picard iteration converges uniformly from every continuous curve to the unique solution with initial value y₀.

**How the definition helps.** The weight makes one step shrink weighted distance by the factor L/k, so k &gt; L gives a contraction on the whole interval (our own integral estimate). Since exp(−kT) ≤ exp(−kt) ≤ 1, the weighted and uniform distances have the same convergent and Cauchy sequences (our own argument). The contraction mapping theorem gives uniform convergence to a fixed point, which solves the equation.

**nLab:** [ordinary differential equation](https://ncatlab.org/nlab/show/ordinary+differential+equation). It says: “Thinking of Picard iteration as an operator between Banach spaces of continuous functions, use Lipschitz continuity and boundedness”

**Paper or page:** [Fixed Point Formulation of Explicit ODE](https://proofwiki.org/wiki/Fixed_Point_Formulation_of_Explicit_ODE). It says: “Then a fixed point of T in 𝒳 is a solution to the above ODE.”

**Sources:** none listed.

### Frobenius series fix singular exponents via the indicial polynomial

**Remember:** Ansatz tʳ∑ cₖtᵏ (c₀ ≠ 0) forces I(r) = 0 on the lowest power and generates all higher coefficients.

*Makes the theorem clean to state or prove.* Rank \#8297. MSC 34A25 (Analytical theory of ordinary differential equations: series, transformations, transforms, operational calculus, etc.), 34A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Consider t²y″ + tp(t)y′ + q(t)y = 0 with p and q convergent power series at zero. A Frobenius series is tʳ times a power series with nonzero constant term c₀, and r is its starting exponent. The indicial polynomial is I(r) = r(r − 1) + p(0)r + q(0).

**Problem.** The starting exponent of a Frobenius solution must be a root of I. For the larger real root, or a double root, exactly one such solution exists up to scaling near zero for t &gt; 0.

**How the definition helps.** Substitution gives the lowest power tʳ the coefficient c₀I(r), because only the first term and the constant parts of p and q reach it (our own calculation). Since c₀ ≠ 0, this forces I(r) = 0 (our own calculation). At the larger real root or a double root, I(r + k) ≠ 0 for every positive integer k, so the recurrence fixes all later terms. The Frobenius convergence theorem gives convergence near zero.

**Wikipedia:** [Frobenius method](https://en.wikipedia.org/wiki/Frobenius_method). It says: “the coefficients of the generalized power series obey a recurrence relation”

**Sources:**

- [Ferdinand Georg Frobenius (1873), Ueber die Integration der linearen Differentialgleichungen durch Reihen](https://doi.org/10.1515/crll.1873.76.214)

### Riccati equations flow globally on the projective line

**Remember:** Lifting y = u/v to lines \[u:v\] on ℝP¹ replaces finite-time Riccati blow-up with a global linear flow.

*Rules out counterexamples.* Rank \#9653. MSC 34A05 (Explicit solutions, first integrals of ordinary differential equations), 34A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The projective line consists of the lines \[u:v\] through the origin of the plane, with coordinate y = u/v and with \[1:0\] as ∞. The projective Riccati equation is the motion of lines \[u:v\] induced by the linear system u′ = a₁u + a₀v, v′ = −a₂u (our own calculation). In the chart y it reads y′ = a₀ + a₁y + a₂y², and near ∞ the chart w = v/u gives a similar equation.

**Problem.** If the coefficients are continuous for all t, every solution with values in the projective line exists for all time. It depends on the initial value through a fractional linear map y(t) = (A(t)y(0) + B(t))/(C(t)y(0) + D(t)).

**How the definition helps.** A linear system with continuous coefficients has an invertible fundamental matrix at every time, so the induced map on lines exists for all t and is fractional linear. For y′ = 1 + y², the solution tan t reaches ∞, where the chart w passes through zero.

**nLab:** [Riccati equation](https://ncatlab.org/nlab/show/Riccati+equation). It says: “solutions of Riccati equations can blow up in finite time; however, these solutions become defined for all time if we let y take values in the projective line rather than the affine line”

**Sources:** none listed.

### Root multiplicity fixes the trial space for exponential-polynomial forcing

**Remember:** Multiplying by t<sup>m</sup> for root multiplicity m makes p(D) invertible on exp(λt)t<sup>m</sup> Q(t) to solve forced ODEs.

*Makes the theorem clean to state or prove.* Rank \#10418. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Consider p(D)y = exp(λt)P(t), where p is a nonzero polynomial in D = d/dt and P is a polynomial of degree at most d. Let m be the multiplicity of λ as a root of p, which is zero if λ is not a root. The trial space is the set of all exp(λt)tᵐQ(t) with Q a polynomial of degree at most d.

**Problem.** For each polynomial P of degree at most d, p(D)y = exp(λt)P(t) has exactly one solution in this trial space.

**How the definition helps.** Removing exp(λt) turns the equation into p(D + λ)(tᵐQ) = P, and p(D + λ) = q(D)Dᵐ with q(0) ≠ 0 (our own argument). Dᵐ maps the polynomials tᵐQ bijectively onto polynomials of degree at most d. q(D) preserves degree and scales leading coefficients by q(0), so it is invertible on that finite-dimensional space.

**Wikipedia:** [Method of undetermined coefficients](https://en.wikipedia.org/wiki/Method_of_undetermined_coefficients). It says: “we have to multiply our guess by a sufficiently large power of x to make it linearly independent”

**Sources:** none listed.

### Envelopes of solution families explain singular solutions of implicit ODEs

**Remember:** A singular solution is the tangent envelope of a solution family, explaining non-uniqueness on the discriminant.

*Makes the theorem clean to state or prove.* Rank \#11654. MSC 34A09 (Implicit ordinary differential equations, differential-algebraic equations), 34A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A singular solution y<sub>s</sub> of an implicit ODE F(x, y, y′) = 0 is a solution where initial-value uniqueness fails at every point because y<sub>s</sub> is tangent to each curve in a one-parameter solution family y<sub>c</sub>, sharing both value and slope at the contact point.

**Problem.** For Clairaut's equation y = xy′ + f(y′) and generic implicit first-order ODEs, eliminating y′ between F(x, y, y′) = 0 and ∂F/∂y′ = 0 locates the envelope singular solution missed by separating the general family.

**How the definition helps.** Because the envelope shares (x, y, y′) with a regular member at every point, it automatically satisfies F(x, y, y′) = 0 while violating the implicit-function nondegeneracy ∂F/∂y′ ≠ 0 needed for uniqueness. The hard work is distinguishing true envelopes from cuspidal or tacnodal discriminant loci (our own).

**Wikipedia:** [Singular solution](https://en.wikipedia.org/wiki/Singular_solution). It says: “A singular solution in this stronger sense is often given as tangent to every solution from a family of solutions.”

**Sources:**

- E. L. Ince, Ordinary Differential Equations (1926)

### Step-function operational calculus solves switched and impulsive ODEs

**Remember:** Encoding switches by Heaviside steps H(t − τ) and impulses by δ(t − τ) solves impulsive ODEs algebraically.

*Makes the theorem clean to state or prove.* Rank \#12074. MSC 34A37 (Ordinary differential equations with impulses), 34A36. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Heaviside step function H(t) equals 0 for t &lt; 0 and 1 for t &gt; 0; encoding piecewise forcing as combinations of shifted steps H(t − τ) and impulses as distributional jumps δ(t − τ) = H′(t − τ) unifies switched and impulsive ODEs.

**Problem.** Linear ODEs driven by finite jumps or instantaneous impulses at times τ<sub>k</sub> admit explicit piecewise-smooth solutions via Laplace transforms and superposition of shifted fundamental responses.

**How the definition helps.** Turning piecewise case splits into algebraic combinations of shifted steps lets the Laplace transform map H(t − τ)f(t − τ) to e<sup>−τs</sup> F(s), avoiding manual boundary matching at every switching time. The hard work lies in justifying weak distributional derivatives (our own).

**Wikipedia:** [Heaviside step function](https://en.wikipedia.org/wiki/Heaviside_step_function). It says: “The function was originally developed in operational calculus for the solution of differential equations, where it represents a signal that switches on at a specified time and stays switched on indefinitely.”

**Sources:**

- A. M. Samoilenko and N. A. Perestyuk, Impulsive Differential Equations (1995)

### Forward one-sided Lipschitz bounds control trajectory separation

**Remember:** Requiring (b(x) − b(y))·(x − y) ≤ L‖x − y‖² bounds squared-distance growth and forces forward uniqueness.

*True by definition.* Rank \#12884. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.DS, math.AP. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A velocity field b on a Euclidean domain has forward one-sided Lipschitz bound L if (b(x) − b(y))·(x − y) ≤ L‖x − y‖² for all states x, y there. This bounds only the part of the velocity difference that pulls the two states apart.

**Problem.** Two solutions of x′ = b(x) satisfy ‖x(t) − y(t)‖ ≤ exp(Lt)‖x(0) − y(0)‖ for forward times where both exist. In particular they cannot split from the same starting point.

**How the definition helps.** The dot product is half the time derivative of the squared distance between two solutions, so exp(−2Lt) times that squared distance does not increase (our own proof). Taking square roots gives the estimate.

**Paper or page:** [Transport equations and flows with one-sided Lipschitz velocity fields](https://arxiv.org/abs/2306.13288v1). It says: “(B(x) − B(y)) · (x − y) ≥ −C\|x − y\|²”

**Sources:**

- [Transport equations and flows with one-sided Lipschitz velocity fields](https://arxiv.org/abs/2306.13288v1)

### Reciprocal distance from one Riccati solution linearizes the equation

**Remember:** Given one solution u of y′ = ay² + by + c, setting v = 1/(y − u) turns the Riccati equation linear.

*Makes the theorem clean to state or prove.* Rank \#13143. MSC 34A05 (Explicit solutions, first integrals of ordinary differential equations), 34A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Riccati equation has the form y′ = a(t)y² + b(t)y + c(t). Given one solution u, the reciprocal distance of another solution y from u is v = 1/(y − u).

**Problem.** For continuous coefficients, solutions y distinct from u correspond exactly to nowhere-zero solutions of v′ + (2au + b)v = −a on the same interval.

**How the definition helps.** The difference w = y − u satisfies w′ = (2au + b)w + aw², which has no constant term (our own calculation). Differentiating v = 1/w gives v′ + (2au + b)v = −a. Uniqueness keeps a solution distinct from u from ever meeting it, so v stays finite and nonzero. Then y = u + 1/v recovers the original solution.

**Wikipedia:** [Riccati equation](https://en.wikipedia.org/wiki/Riccati_equation). It says: “Its standard substitution is z = 1/s, which gives the linear equation”

**Sources:** none listed.

### Regular Sturm–Liouville problems have a complete eigenfunction basis

**Remember:** Positive continuous p, w on bounded \[a, b\] give a compact self-adjoint resolvent and full eigenbasis.

*Rules out counterexamples.* Rank \#388. MSC 34B24 (Sturm-Liouville theory), 34B09. arXiv math.CA, math.SP. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A regular Sturm–Liouville problem is (py′)′ + qy = −λwy on a finite closed interval, with p, p′, q and w real and continuous and p, w positive. Its separated conditions impose one nontrivial real homogeneous linear relation on y and y′ at each endpoint independently.

**Problem.** For a regular problem, the eigenvalues are real, simple and increase to infinity. The normalized eigenfunctions form an orthonormal basis of the weighted L² space on \[a, b\].

**How the definition helps.** The conditions of a regular problem make the operator self-adjoint and bounded below with a compact resolvent (our own). Such an operator has real eigenvalues increasing to infinity and an orthonormal eigenbasis, by the compact spectral theorem (our own). Separated conditions fix the starting data up to scale, so initial-value uniqueness makes each eigenvalue simple (our own). On a half-line this fails: the Dirichlet problem −y″ = λy on \[0,∞) has purely continuous spectrum (our own).

**Wikipedia:** [Sturm–Liouville theory](https://en.wikipedia.org/wiki/Sturm%E2%80%93Liouville_theory). It says: “If the interval is unbounded, or if the coefficients have singularities at the boundary points, one calls L singular. In this case, the spectrum no longer consists of eigenvalues alone and can contain a continuous component.”

**Sources:** none listed.

### Ordering the two arguments makes the Dirichlet Green kernel symmetric

**Remember:** Building G(x, s) = u(min(x,s))v(max(x,s)) / pW from left/right solutions guarantees G(x, s) = G(s, x).

*True by definition.* Rank \#693. MSC 34B27 (Green's functions for ordinary differential equations), 34B24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For −(py′)′ + qy = 0, take nonzero solutions u vanishing at the left end and v vanishing at the right end. The Dirichlet Green function is given by the product formula G(x,s) = u(min(x,s))v(max(x,s)) / p(u′v − uv′).

**Problem.** Assume p is positive and continuously differentiable and q is real and continuous on a finite closed interval. If only the zero homogeneous solution vanishes at both ends, the Dirichlet Green function satisfies G(x,s) = G(s,x).

**How the definition helps.** The formula sees x and s only through their smaller and larger values, so exchanging x and s does not change it. In our own proof, the equation makes the denominator constant, and the endpoint assumption makes it nonzero. The formula vanishes at both ends and its flux −pG′ jumps by one at s, so it is the point-source Green function.

**Wikipedia:** [Green's function](https://en.wikipedia.org/wiki/Green%27s_function). It says: “we may construct G(x,s) by requiring u₁(a) = 0 and u₂(b) = 0.”

**Sources:** none listed.

### Sturm–Liouville self-adjoint form makes eigenfunctions orthogonal

**Remember:** Rewriting ay″ + by′ + cy as L(y) = (py′)′ + qy turns uLv − vLu into (p(uv′ − u′v))′, proving orthogonality.

*True by definition.* Rank \#1192. MSC 34B24 (Sturm-Liouville theory), 34B05. arXiv math.CA, math.SP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Multiplying ay″ + by′ + cy by p/a with p = exp(∫ b/a) puts any regular second-order linear ODE into self-adjoint Sturm–Liouville form Ly = (py′)′ + qy. Lagrange's identity states uLv − vLu = (p(uv′ − u′v))′.

**Problem.** For a Sturm–Liouville problem Ly = −λwy with real separated boundary conditions, eigenfunctions belonging to distinct eigenvalues are orthogonal in L² with weight w, and all eigenvalues are real.

**How the definition helps.** Integrating Lagrange's identity over \[a, b\] leaves only endpoint terms \[p(uv′ − u′v)\]ₐᵇ, which vanish under separated real boundary conditions (our own). Substituting Lu = −λwu and Lv = −μwv yields (λ − μ)∫ wuv = 0, forcing orthogonality when λ ≠ μ and realness via v = ū (our own).

**Wikipedia:** [Lagrange's identity (boundary value problem)](https://en.wikipedia.org/wiki/Lagrange%27s_identity_%28boundary_value_problem%29). It says: “gives the boundary terms arising from integration by parts of a self-adjoint linear differential operator. Lagrange's identity is fundamental in Sturm–Liouville theory.”

**Sources:**

- E. A. Coddington and N. Levinson, Theory of Ordinary Differential Equations (1955)
- A. Zettl, Sturm–Liouville Theory (2005)

### The Fredholm alternative splits linear BVPs into unique or orthogonal

**Remember:** Inverting L via a compact Green map makes Ly = f either uniquely solvable or solvable iff f ⊥ ker(L\*).

*Makes the theorem clean to state or prove.* Rank \#1205. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 47A53. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Rewriting a regular linear boundary value problem Ly = f via an invertible base operator reduces it to (I − K)y = g with a compact integral operator K, placing the BVP inside the Fredholm alternative.

**Problem.** Either the homogeneous BVP Ly = 0 has only the zero solution and Ly = f has a unique solution for every continuous f, or Ly = 0 has nontrivial solutions and Ly = f is solvable if and only if f is orthogonal to ker(L\*).

**How the definition helps.** Because the Green operator on a finite interval is Hilbert–Schmidt and hence compact, infinite-dimensional BVP solvability collapses to finite-dimensional matrix duality Im(T) = ker(T\*)<sup>⊥</sup>. The hard work goes into proving compactness of K and closedness of range (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative). It says: “The Fredholm alternative is the statement that, for every non-zero fixed complex number λ∈ℂ, either the first equation has a non-trivial solution, or the second equation has a solution for all f(x).”

**Sources:**

- E. A. Coddington and N. Levinson, Theory of Ordinary Differential Equations (1955)

### The maximum principle pins 1D elliptic maxima to interval endpoints

**Remember:** With c ≥ 0, a positive interior maximum of y″ − cy ≥ 0 contradicts concavity, forcing bounds from endpoints.

*Rules out counterexamples.* Rank \#1591. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 34B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A second-order linear operator Ly = y″ + b(x)y′ − c(x)y with c(x) ≥ 0 satisfies the maximum principle on \[a, b\]: any C<sup>2</sup> function with Ly ≥ 0 cannot attain a strictly positive interior maximum unless it is constant.

**Problem.** For y″ + b(x)y′ − c(x)y = f with c ≥ 0, solutions of the Dirichlet BVP are unique, nonpositive forcing yields nonnegative solutions, and the Green function is strictly positive.

**How the definition helps.** At a positive interior maximum x<sub>0</sub>, y′(x<sub>0</sub>) = 0 and y″(x<sub>0</sub>) ≤ 0 contradict y″ + by′ − cy &gt; 0 once a small exponential perturbation makes the inequality strict. The hard work is upgrading strict inequalities to the strong Hopf-type boundary-slope version (our own).

**Wikipedia:** [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle). It says: “Solutions of a partial differential equation (or, more generally, of a differential inequality) in a domain D are said to satisfy the maximum principle if they achieve their maxima at the boundary of D.”

**Sources:**

- M. H. Protter and H. F. Weinberger, Maximum Principles in Differential Equations (1967)

### Rayleigh min-max values characterize and interlace Sturm–Liouville eigenvalues

**Remember:** Casting eigenvalues as min-max of ∫(p(y′)² + qy²)/∫wy² makes one endpoint constraint interlace them.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2053. MSC 34B24 (Sturm-Liouville theory), 34L15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For the Sturm–Liouville equation −(py′)′ + qy = λwy on \[a,b\], the Rayleigh quotient of a nonzero function y with square-integrable derivative is ∫(p(y′)² + qy²) divided by ∫wy². Its nth min-max value over a space of functions is the least possible maximum of the quotient over an n-dimensional subspace. Mixed eigenvalues are the min-max values over functions vanishing at a, and Dirichlet eigenvalues are those over functions vanishing at a and b.

**Problem.** For a regular Sturm–Liouville problem, the nth Dirichlet eigenvalue lies strictly between the nth and (n + 1)th mixed eigenvalues. The mixed conditions impose zero value at a and zero flux py′ at b.

**How the definition helps.** One extra linear condition lowers each trial space by at most one dimension, so min-max gives both weak inequalities (our own proof). At a shared eigenvalue, both eigenfunctions vanish at a, so uniqueness makes them proportional. The common eigenfunction would then have zero value and zero flux at b, so it would vanish everywhere.

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “a result that gives a variational characterization of eigenvalues”

**Sources:** none listed.

### Cylindrical weight x makes Bessel functions an orthogonal BVP basis

**Remember:** Dividing Bessel's ODE by x gives self-adjoint (xy′)′ + (x − α²/x)y = 0, making scaled J\_α modes orthogonal.

*True by definition.* Rank \#2791. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 33C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Bessel's differential equation x<sup>2</sup> y″ + x y′ + (x<sup>2</sup> − α<sup>2</sup>)y = 0 reduces on \[0, 1\] with parameter λ via (xy′)′ − (α<sup>2</sup>/x)y = −λ<sup>2</sup> x y to a singular Sturm–Liouville eigenvalue problem with weight w(x) = x.

**Problem.** For fixed α ≥ 0, the scaled Bessel functions J\_α(j<sub>α,k</sub> x) indexed by positive zeros j<sub>α,k</sub> form a complete orthogonal basis of L<sup>2</sup>(\[0, 1\], x dx), solving circular-drum and cylindrical-wave BVPs.

**How the definition helps.** Dividing by x puts Bessel's equation directly into self-adjoint Sturm–Liouville form with weight x, so orthogonality and zero interlacing follow immediately from general theory. The hard work lies in handling the regular singular endpoint at x = 0 and Bessel's asymptotic zeros (our own).

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “When α is an integer, the resulting Bessel functions are often called cylinder functions or cylindrical harmonics because they naturally arise when solving problems (like Laplace's equation) in cylindrical coordinates.”

**Sources:**

- G. N. Watson, A Treatise on the Theory of Bessel Functions (1944)

### Airy's equation models the universal turning point of second-order ODEs

**Remember:** Airy's ODE y″ − xy = 0 models a simple turning point, joining oscillatory (x &lt; 0) and exponential (x &gt; 0) regimes.

*True by definition.* Rank \#4476. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 34E20. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Airy's differential equation y″ − x y = 0 has two canonical linearly independent solutions Ai(x) and Bi(x), with Ai(x) decaying super-exponentially as x → +∞ and oscillating as x → −∞.

**Problem.** Near any simple zero (turning point) of q(x) in ε<sup>2</sup> y″ − q(x)y = 0, rescaled solutions match Airy functions uniformly, providing the exact WKB connection formulas across classically forbidden boundaries.

**How the definition helps.** Because a linear approximation q(x) ≈ q′(x<sub>0</sub>)(x − x<sub>0</sub>) rescales directly to Airy's parameter-free equation y″ − xy = 0, one universal special function resolves every simple turning point. The hard work is extracting Airy's saddle-point asymptotics via contour integrals (our own).

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “In fact, the Airy equation is the simplest second-order linear differential equation with a turning point (a point where the character of the solutions changes from oscillatory to exponential).”

**Sources:**

- F. W. J. Olver, Asymptotics and Special Functions (1974)

### Boundedness at ±1 selects Legendre polynomials as a singular BVP basis

**Remember:** Boundedness at singular ends ±1 of ((1 − x²)y′)′ + λy = 0 quantizes λ = n(n + 1) and selects Legendre polynomials.

*Rules out counterexamples.* Rank \#5532. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 33C45. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Legendre's differential equation ((1 − x<sup>2</sup>)y′)′ + λy = 0 on (−1, 1) is a singular Sturm–Liouville problem whose leading coefficient p(x) = 1 − x<sup>2</sup> vanishes at both endpoints.

**Problem.** Demanding boundedness at x = ±1 quantizes the spectrum to λ<sub>n</sub> = n(n + 1) and selects the Legendre polynomials P<sub>n</sub>(x), forming a complete orthogonal basis of L<sup>2</sup>(−1, 1).

**How the definition helps.** Because p(±1) = 0 kills the Lagrange boundary term for any bounded solutions, no derivative boundary condition is needed—only boundedness, which kills the logarithmic second Frobenius solution and truncates the power series to a polynomial. The hard work is verifying completeness in L<sup>2</sup> (our own).

**Wikipedia:** [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials). It says: “Legendre polynomials, named after Adrien-Marie Legendre (1782), are a system of complete and orthogonal polynomials with a wide number of mathematical properties and numerous applications.”

**Sources:**

- G. Szegő, Orthogonal Polynomials (1939)

### The lowest buckling BVP eigenvalue gives Euler's exact critical load

**Remember:** Casting column buckling as EI y″″ + P y″ = 0 makes Euler's critical load P<sub>cr</sub> = π²EI/(KL)² its first eigenvalue.

*True by definition.* Rank \#5557. MSC 34B60 (Applications of boundary value problems involving ordinary differential equations), 34B09. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A slender column of length L and flexural rigidity EI under axial compression P obeys the linear buckling eigenvalue problem EI y″″ + P y″ = 0 with end-support boundary conditions parameterized by effective length KL.

**Problem.** The straight column remains the sole stable equilibrium for P &lt; P<sub>cr</sub> = π<sup>2</sup> EI / (KL)<sup>2</sup> and buckles laterally precisely at the first nontrivial eigenvalue P<sub>cr</sub>.

**How the definition helps.** Treating the compressive load P as the eigenvalue parameter turns structural instability directly into finding the lowest nontrivial Sturm–Liouville eigenvalue of a trigonometric mode. The hard work is extending post-buckling amplitudes via the nonlinear elastica (our own).

**Wikipedia:** [Euler's critical load](https://en.wikipedia.org/wiki/Euler%27s_critical_load). It says: “Euler's critical load or Euler's buckling load is the compressive load at which a slender column will suddenly bend or buckle.”

**Sources:**

- L. Euler, Methodus inveniendi lineas curvas (1744)

### Euler–Bernoulli beam theory turns structural bending into a 4th-order BVP

**Remember:** Relating curvature to bending moment turns static beam equilibrium into the self-adjoint BVP (EI y″)″ = q(x).

*Makes the theorem clean to state or prove.* Rank \#6486. MSC 34B60 (Applications of boundary value problems involving ordinary differential equations), 74K10. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Euler–Bernoulli beam theory models small static deflections y(x) of a slender beam under lateral load q(x) by the fourth-order BVP (EI(x) y″)″ = q(x), with two boundary conditions (deflection, slope, moment, or shear) at each support.

**Problem.** For clamped, hinged, or cantilevered supports, the fourth-order operator is self-adjoint and positive definite, giving unique deflections, positive influence functions, and orthogonal vibration modes.

**How the definition helps.** Integrating by parts twice pairs (EI y″)″ with the positive bending energy ∫ EI (y″)<sup>2</sup> dx, while standard support conditions zero every endpoint moment and shear boundary term automatically. The hard work is justifying the slender-beam reduction from 3D elasticity (our own).

**Wikipedia:** [Euler–Bernoulli beam theory](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory). It says: “Through the use of calculus, and boundary conditions describing the beam's curvature at its supports, the theory provides a mathematical model to predict the structural behavior of beams.”

**Sources:**

- S. P. Timoshenko and J. M. Gere, Theory of Elastic Stability (1961)

### Zero extension proves domain monotonicity of the first Dirichlet eigenvalue

**Remember:** Extending an eigenfunction by zero onto a larger interval keeps its Rayleigh quotient valid, strictly lowering λ<sub>1</sub>.

*True by definition.* Rank \#6516. MSC 34B24 (Sturm-Liouville theory), 34L15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The first Dirichlet eigenvalue of −(py′)′ + qy = λwy is the minimum of the Rayleigh quotient ∫(p(y′)² + qy²) / ∫wy². The minimum runs over nonzero continuous, piecewise smooth y vanishing at both ends.

**Problem.** On finite intervals assume p is positive and continuously differentiable, q and w are real and continuous, and w is positive. Extending either endpoint outward with the same coefficients strictly lowers the first Dirichlet eigenvalue.

**How the definition helps.** A function admissible on the shorter interval stays admissible on the longer one after extension by zero, with the same quotient. So the minimum on the longer interval is at most the minimum on the shorter. Equality would make the zero extension a minimizer, and every minimizer solves the differential equation (our own proof). A solution vanishing on the added piece vanishes everywhere by uniqueness, which is a contradiction.

**Paper or page:** [Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators](https://arxiv.org/abs/2201.05948v2). It says: “so that (c,d) is strictly contained in (a,b)”

**Sources:**

- [Fritz Gesztesy and Roger Nichols, Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators, Theorem 1.1](https://arxiv.org/abs/2201.05948v2)

### Separated endpoint conditions make Sturm–Liouville eigenvalues simple

**Remember:** Imposing separate linear y, y′ relations at a and b forces any two eigenfunctions for one λ to have zero Wronskian.

*Rules out counterexamples.* Rank \#7325. MSC 34B24 (Sturm-Liouville theory). arXiv math.SP. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A regular Sturm–Liouville problem is −(py′)′ + qy = λwy on a finite closed interval, with p continuously differentiable, q and w real and continuous, and p, w positive. Separated conditions impose one nontrivial homogeneous linear relation between y and y′ at each endpoint separately.

**Problem.** Each eigenvalue of a regular scalar Sturm–Liouville problem with separated conditions has a one-dimensional eigenspace.

**How the definition helps.** The condition at the left endpoint alone confines the starting data (y, y′) there to a line (our own). Initial-value uniqueness makes a solution depend linearly and injectively on its starting data, so the eigenspace has dimension at most one (our own argument). Periodic conditions are not separated: for −y″ on \[0, 2π\] with periodic ends, sine and cosine share eigenvalue 1 (our own).

**Wikipedia:** [Sturm–Liouville theory](https://en.wikipedia.org/wiki/Sturm%E2%80%93Liouville_theory). It says: “is a unique eigenfunction yₙ = yₙ(x) (up to constant multiple)”

**Paper or page:** [Orthogonality of Solutions to the Sturm-Liouville Equation with Distinct Eigenvalues](https://proofwiki.org/wiki/Orthogonality_of_Solutions_to_the_Sturm-Liouville_Equation_with_Distinct_Eigenvalues). It says: “with separated boundary conditions of the form”

**Sources:** none listed.

### Periodic boundary conditions fold an interval BVP onto the circle

**Remember:** Identifying y(a) = y(b) and y′(a) = y′(b) glues the interval into a circle with double modes and Bloch bands.

*True by definition.* Rank \#8919. MSC 34B09 (Boundary eigenvalue problems for ordinary differential equations), 34B24. arXiv math.CA, math.SP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Periodic boundary conditions on \[a, b\] equate y(a) = y(b) and p(a)y′(a) = p(b)y′(b), topologically identifying the endpoints into a circle S<sup>1</sup> while keeping the Sturm–Liouville operator self-adjoint.

**Problem.** Unlike separated boundary conditions, periodic Sturm–Liouville eigenvalues can have multiplicity two and interlace with antiperiodic eigenvalues to carve out the stability bands of Hill's equation.

**How the definition helps.** Equating both value and flux cancels the endpoint difference \[p(uv′ − u′v)\]<sub>a</sub><sup>b</sup> in Lagrange's identity without pinning either endpoint, allowing two-dimensional cos/sin eigenspaces. The hard work is proving the periodic-antiperiodic interlacing theorem via the Floquet discriminant (our own).

**Wikipedia:** [Periodic boundary conditions](https://en.wikipedia.org/wiki/Periodic_boundary_conditions). It says: “In topological terms, the space made by two-dimensional PBCs can be thought of as being mapped onto a torus (compactification).”

**Sources:**

- M. S. P. Eastham, The Spectral Theory of Periodic Differential Equations (1973)

### Prüfer polar angles count the zeros of Dirichlet eigenfunctions

**Remember:** The polar angle θ of (py′, y) satisfies θ′ = 1/p &gt; 0 at zeros, so θ(b) = nπ counts n − 1 interior zeros.

*Makes the theorem clean to state or prove.* Rank \#9673. MSC 34B24 (Sturm-Liouville theory), 34C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Prüfer angle θ of a solution of −(py′)′ + qy = λwy is the continuous polar angle of the point (py′, y). It starts at θ(a) = 0 for the left solution, which is the solution with y(a) = 0 and p(a)y′(a) = 1.

**Problem.** The nth eigenfunction of a regular Dirichlet Sturm–Liouville problem has n − 1 interior zeros, numbering from one. The interior zeros of the left solution at λ count the eigenvalues strictly below λ.

**How the definition helps.** The solution vanishes exactly when θ is a multiple of π, and there θ′ = 1/p &gt; 0, so θ crosses each such level once and only upward. So the interior zeros are the multiples of π that θ passes strictly before b, which excludes a zero at b itself (our own argument). The oscillation theorem shows that θ(b) increases strictly with λ from near zero and equals nπ exactly at the nth eigenvalue. Hence the nth eigenfunction has n − 1 interior zeros, and at λ the count equals the eigenvalues below λ.

**Wikipedia:** [Shooting method](https://en.wikipedia.org/wiki/Shooting_method). It says: “The n-th excited state ψₙ(x) has n roots where ψₙ(x) = 0.”

**Sources:**

- [Charles Sturm, Mémoire sur les Équations différentielles linéaires du second ordre (1836)](https://www.numdam.org/item/JMPA_1836_1_1__106_0/)
- [Gerald Teschl, Ordinary Differential Equations and Dynamical Systems (2012), Theorems 5.17 and 5.18](https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf)

### Robin boundary conditions preserve self-adjointness under mixed flux

**Remember:** Imposing real αy + βy′ = 0 at each end zeroes the boundary Wronskian and keeps Sturm–Liouville self-adjoint.

*True by definition.* Rank \#9693. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 34B24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Robin (third-type) boundary condition prescribes a nontrivial real linear combination αy + βy′ = 0 at an endpoint, unifying Dirichlet (β = 0) and Neumann (α = 0) conditions and modeling convective heat flux.

**Problem.** Regular Sturm–Liouville operators with separated Robin boundary conditions are symmetric and self-adjoint, guaranteeing real eigenvalues and orthogonal eigenfunctions.

**How the definition helps.** If both u and v satisfy αy + βy′ = 0 at an endpoint with (α, β) ≠ (0, 0), the 2×2 determinant uv′ − u′v vanishes automatically there, killing the boundary term in Lagrange's identity. The hard work lies in proving positivity of the quadratic form when α/β has mixed signs (our own).

**Wikipedia:** [Robin boundary condition](https://en.wikipedia.org/wiki/Robin_boundary_condition). It says: “The Robin boundary condition specifies a linear combination of the value of a function and the value of its derivative at the boundary of a given domain.”

**Sources:**

- A. Zettl, Sturm–Liouville Theory (2005)

### Zero boundary flux requires zero net load in the Neumann problem

**Remember:** Integrating −(py′)′ = f with zero end flux forces ∫<sub>a</sub><sup>b</sup> f = 0, and zero-mean normalization gives uniqueness.

*Rules out counterexamples.* Rank \#10435. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 34B24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Neumann problem for −(py′)′ = f on \[a,b\] sets the flux py′ to zero at both ends. A solution is normalized when its own integral over \[a,b\] is zero, which removes the free constant.

**Problem.** Let p be positive and continuously differentiable and f continuous on a closed interval \[a,b\] with a&lt;b. The normalized Neumann problem −(py′)′=f has exactly one solution if ∫ₐᵇ f(x) dx=0, and none otherwise.

**How the definition helps.** Integrating the equation gives ∫ₐᵇ f as the flux at a minus the flux at b, which is zero, so the condition on f is necessary. Even the constant load f = 1 has no solution. Conversely, set py′(x) = −∫ₐˣ f, which vanishes at both ends when ∫ₐᵇ f = 0, then divide by p and integrate (our own proof). This gives y up to a constant, and the zero-mean condition fixes that constant.

**Wikipedia:** [Neumann boundary condition](https://en.wikipedia.org/wiki/Neumann_boundary_condition). It says: “the condition specifies the values of the derivative applied at the boundary of the domain.”

**Sources:** none listed.

### The shooting residual exposes the orthogonality test for resonant loads

**Remember:** Shooting from y(a) = 0 with slope s makes the endpoint residual y(b) vanish at resonance iff ∫<sub>a</sub><sup>b</sup> h f = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11675. MSC 34B24 (Sturm-Liouville theory), 34B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Shoot Ly = f, where Ly = −(py′)′ + qy on \[a,b\], from y(a) = 0 with initial flux p(a)y′(a) = s. The shooting residual is the final value y(b), so the problem y(a) = y(b) = 0 is solvable exactly when some s gives residual zero. Here p is positive and continuously differentiable, and q and f are real and continuous.

**Problem.** Suppose a nonzero h solves Lh = 0 with h(a) = h(b) = 0. The shooting residual can vanish exactly when the integral of hf over \[a,b\] is zero.

**How the definition helps.** Integration by parts against h leaves one boundary term: ∫ₐᵇ hf = y(b)p(b)h′(b) (our own proof). The factor p(b)h′(b) is nonzero, since h(b) = 0 together with zero flux at b would make h vanish everywhere. Changing s adds a multiple of h, so the residual is the same for every s.

**Wikipedia:** [Shooting method](https://en.wikipedia.org/wiki/Shooting_method). It says: “Roots of F and solutions to the boundary value problem are equivalent.”

**Sources:** none listed.

### The Floquet discriminant detects periodic and antiperiodic modes

**Remember:** The trace D(λ) of the unimodular transfer matrix detects periodic modes at D = 2 and antiperiodic at −2.

*True by definition.* Rank \#12086. MSC 34B24 (Sturm-Liouville theory), 34B09. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For the regular equation −(py′)′ + qy = λwy, the transfer matrix sends the left endpoint pair (y, py′) of each solution to its right endpoint pair. Its trace D is the Floquet discriminant.

**Problem.** The value λ is a periodic eigenvalue, meaning some nonzero solution has equal left and right endpoint pairs, exactly when D = 2. It is an antiperiodic eigenvalue, where the right endpoint pair is the negative of the left pair, exactly when D = −2.

**How the definition helps.** A periodic or antiperiodic eigenfunction is an eigenvector of the transfer matrix for 1 or −1. With determinant one the characteristic polynomial is t² − Dt + 1, so 1 is a root exactly when D = 2 and −1 exactly when D = −2. The determinant is one because the weighted Wronskian p(uv′ − u′v) is constant (our own proof).

**Wikipedia:** [Floquet theory](https://en.wikipedia.org/wiki/Floquet_theory). It says: “The values of E for which the Floquet multiplier satisfies ξ = ±1 are called the periodic and antiperiodic eigenvalues.”

**Paper or page:** [Spectral Properties of Singular Sturm-Liouville Operators via Boundary Triples and Perturbation Theory](https://arxiv.org/abs/2211.08744v1). It says: “if and only if D(R,λ) = 2 cos(α).”

**Sources:** none listed.

### Mixed boundary conditions pair value and flux on disjoint endpoints

**Remember:** Fixing y at one end and y′ at the other removes free constants while keeping integration by parts symmetric.

*Makes the theorem clean to state or prove.* Rank \#12096. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 34B10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A mixed boundary condition imposes Dirichlet data y(a) = y<sub>0</sub> on one part of the boundary and Neumann flux data y′(b) = g on the complementary part, partitioning the boundary into disjoint value and derivative segments.

**Problem.** The mixed Sturm–Liouville problem −(py′)′ + qy = f with y(a) = 0 and y′(b) = 0 has strictly positive first eigenvalue when q ≥ 0 and admits a unique symmetric Green function without the Neumann compatibility constraint.

**How the definition helps.** Pinning y(a) = 0 breaks constant-shift invariance via the 1D Poincaré inequality while y′(b) = 0 still kills the right-endpoint boundary term in integration by parts. The hard work is establishing regularity at interface junctions in higher dimensions (our own).

**Wikipedia:** [Mixed boundary condition](https://en.wikipedia.org/wiki/Mixed_boundary_condition). It says: “in a mixed boundary value problem, the solution is required to satisfy a Dirichlet or a Neumann boundary condition in a mutually exclusive way on disjoint parts of the boundary.”

**Sources:**

- I. Stakgold and M. Holst, Green's Functions and Boundary Value Problems (2011)

### Disconjugacy guarantees unique two-point boundary solutions

**Remember:** If no nonzero solution of y″ + py′ + qy = 0 has two zeros, endpoint evaluation is a bijection onto ℝ².

*Rules out counterexamples.* Rank \#12891. MSC 34B05 (Linear boundary value problems for ordinary differential equations), 34C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real equation y″ + py′ + qy = 0 is disconjugate on an interval if no nonzero solution vanishes at two distinct points there.

**Problem.** For a disconjugate homogeneous second-order linear equation with continuous coefficients, exactly one solution takes any two prescribed values at two distinct points.

**How the definition helps.** Disconjugacy makes the linear map from solutions to their values at the two points injective. The solution space has dimension two by initial-value existence and uniqueness, so this map is also surjective (our own proof). Without disconjugacy it fails: for y″ + y = 0, every multiple of sin t vanishes at 0 and π (our own).

**Paper or page:** [Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators](https://arxiv.org/abs/2201.05948v2). It says: “there exists a unique real-valued solution u∗(λ, ·) of (τ − λ)u = 0 on (a,b)”

**Sources:**

- [Fritz Gesztesy, Roger Nichols (2022), Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators](https://arxiv.org/abs/2201.05948v2)

### A compact positively invariant trap without equilibria holds a cycle

**Remember:** In the plane, a compact forward-trapping set free of equilibria forces its ω-limit set to be a cycle.

*Rules out counterexamples.* Rank \#397. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations), 37E35, 70K05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A set is positively invariant if every forward solution starting in it stays in it while defined. The ω-limit set of a trajectory is the set of points that it keeps returning near as time tends to infinity.

**Problem.** A nonempty compact positively invariant set for a continuously differentiable planar field contains a periodic orbit if it contains no equilibrium. The field must be defined on an open neighborhood of the set.

**How the definition helps.** Compactness makes a trajectory in the set exist for all time, and its ω-limit set is nonempty and inside the set (our own argument). By the Poincaré–Bendixson theorem, a nonempty compact ω-limit set with no equilibrium is a periodic orbit. Without the exclusion, the planar field x′ = −x traps every closed disk centered at zero and has no periodic orbit.

**Wikipedia:** [Poincaré–Bendixson theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Bendixson_theorem). It says: “every non-empty compact ω-limit set of an orbit, which contains only finitely many fixed points”

**Sources:**

- [Ivar Bendixson, Sur les courbes définies par des équations différentielles (1901)](https://doi.org/10.1007/bf02403068)

### Hyperbolic equilibria behave topologically like their linearization

**Remember:** An equilibrium is hyperbolic if no Jacobian eigenvalue has zero real part, making Hartman–Grobman apply.

*Rules out counterexamples.* Rank \#403. MSC 34C20 (Transformation and reduction of ordinary differential equations and systems, normal forms), 34D05, 37C15. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equilibrium x₀ of a C¹ autonomous system x′ = f(x) is hyperbolic if every eigenvalue of the Jacobian Df(x₀) has nonzero real part, so there are no neutral center directions.

**Problem.** Hartman–Grobman theorem: near a hyperbolic equilibrium x₀, the nonlinear flow of x′ = f(x) is locally topologically conjugate to the linear flow y′ = Df(x₀)y.

**How the definition helps.** Excluding eigenvalues with zero real part splits ℝⁿ into uniformly contracting and uniformly expanding subspaces, letting a contraction-mapping argument solve for the conjugating homeomorphism (our own). Without hyperbolicity, nonlinear terms decide stability: x′ = −y ± x(x² + y²) share the linear center x′ = −y, y′ = x yet spiral inward or outward (our own).

**Wikipedia:** [Hartman–Grobman theorem](https://en.wikipedia.org/wiki/Hartman%E2%80%93Grobman_theorem). It says: “where hyperbolicity means that no eigenvalue of the linearization has real part equal to zero.”

**Sources:**

- P. Hartman, A lemma in the theory of structural stability of differential equations, Proc. Amer. Math. Soc. 11 (1960), 610–620
- L. Perko, Differential Equations and Dynamical Systems (3rd ed., 2001)

### The Poincaré first-return map turns closed orbits into fixed points

**Remember:** Mapping each crossing of a transverse section to its next return turns periodic orbits into fixed points.

*True by definition.* Rank \#706. MSC 34C25 (Periodic solutions to ordinary differential equations), 37C27, 37C05. arXiv math.DS, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Choose a small surface of codimension one that the velocity crosses transversely, meaning the velocity lies outside its tangent space. The first return map sends each returning point to its next crossing.

**Problem.** A point in the domain of the first return map is fixed exactly when its trajectory closes at its next crossing.

**How the definition helps.** A point is fixed by the first return map exactly when its next crossing is the point itself, so its trajectory has closed. In our own argument, uniqueness of solutions then makes the trajectory repeat that closed path. Near a periodic orbit, the implicit function theorem gives nearby return times because the velocity crosses the surface.

**Wikipedia:** [Poincaré map](https://en.wikipedia.org/wiki/Poincar%C3%A9_map). It says: “Per definition this system has a fixed point at p.”

**Sources:** none listed.

### Saddle-node nondegeneracy creates or annihilates an equilibrium pair

**Remember:** A simple zero eigenvalue with nonzero quadratic term and parameter speed forces the fold normal form x′ = μ ± x².

*Rules out counterexamples.* Rank \#1616. MSC 34C23 (Bifurcation theory for ordinary differential equations), 37G10. arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A saddle-node (fold) bifurcation occurs at an equilibrium with a simple zero eigenvalue when the center-manifold Taylor expansion satisfies the transversality condition ∂f/∂μ ≠ 0 and quadratic nondegeneracy ∂<sup>2</sup> f / ∂x<sup>2</sup> ≠ 0.

**Problem.** Under these two derivative nondegeneracy conditions, varying μ across 0 creates or annihilates exactly two equilibria (one stable, one unstable on the center manifold), governing generic tipping points and fold hysteresis.

**How the definition helps.** Center-manifold reduction cuts the problem to 1D, where ∂f/∂μ ≠ 0 and ∂<sup>2</sup> f/∂x<sup>2</sup> ≠ 0 let the implicit function theorem solve μ = μ(x) as a parabola, immediately producing the two-branch fold x′ = μ − x<sup>2</sup>. The hard work lies in tracking global fold sheets in high-dimensional parameter space (our own).

**Wikipedia:** [Saddle-node bifurcation](https://en.wikipedia.org/wiki/Saddle-node_bifurcation). It says: “a saddle-node bifurcation, tangential bifurcation or fold bifurcation is a local bifurcation in which two fixed points (or equilibria) of a dynamical system collide and annihilate each other.”

**Sources:**

- Yu. A. Kuznetsov, Elements of Applied Bifurcation Theory (2004)

### Compact invariant ω-limit sets capture every orbit's long-term behavior

**Remember:** Forward cluster points of a bounded orbit form a nonempty compact connected invariant ω-limit set.

*Makes the theorem clean to state or prove.* Rank \#2073. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations), 37B25, 37B20. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ω-limit set ω(x) of a trajectory Φ<sub>t</sub>(x) is the set of all limit points of sequences Φ<sub>t<sub>k</sub></sub>(x) with t<sub>k</sub> → +∞, and the α-limit set α(x) is defined symmetrically as t<sub>k</sub> → −∞.

**Problem.** Every forward-bounded trajectory of a continuous ODE approaches a nonempty, compact, connected, flow-invariant ω-limit set, reducing asymptotic classification to minimal invariant sets.

**How the definition helps.** By Bolzano–Weierstrass and continuity of the flow, the nested closures of forward tails intersect in a compact connected invariant set that traps the orbit asymptotically. The hard work is classifying all possible ω-limit sets in dimension ≥ 3 where chaos appears (our own).

**Wikipedia:** [Limit set](https://en.wikipedia.org/wiki/Limit_set). It says: “Limit sets are important because they can be used to understand the long term behavior of a dynamical system.”

**Sources:**

- L. Perko, Differential Equations and Dynamical Systems (2001)

### Topological conjugacy preserves qualitative orbit structure under homeomorphisms

**Remember:** Intertwining flows by a homeomorphism h ∘ Φ<sub>t</sub> = Ψ<sub>t</sub> ∘ h preserves equilibria, cycles, stability, and chaos.

*True by definition.* Rank \#2093. MSC 34C41 (Equivalence and asymptotic equivalence of ordinary differential equations), 37C15. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Two flows Φ<sub>t</sub> and Ψ<sub>t</sub> are topologically conjugate if there is a homeomorphism h with h(Φ<sub>t</sub>(x)) = Ψ<sub>t</sub>(h(x)) for all t, and topologically orbitally equivalent if h maps oriented orbits onto oriented orbits allowing time reparametrization.

**Problem.** Topological equivalence is the exact equivalence relation under which Hartman–Grobman linearizes hyperbolic equilibria and Peixoto classifies structurally stable surface flows.

**How the definition helps.** Requiring only continuity (not differentiability) of h discards eigenvalue ratios that are C<sup>1-invariants</sup> while retaining every qualitative invariant—equilibria, limit cycles, basins, and ω-limit sets. The hard work is constructing the conjugacy homeomorphism via fixed-point or fundamental-domain arguments (our own).

**Wikipedia:** [Topological conjugacy](https://en.wikipedia.org/wiki/Topological_conjugacy). It says: “if the dynamics of one iterative function can be determined, then that for a topologically conjugate function follows trivially.”

**Sources:**

- L. Perko, Differential Equations and Dynamical Systems (2001)

### Sign-changing nonlinear damping creates the Van der Pol limit cycle

**Remember:** Damping −μ(1 − x²)x′ pumps small amplitudes and damps large ones, locking every nonzero orbit onto one cycle.

*Makes the theorem clean to state or prove.* Rank \#3701. MSC 34C15 (Nonlinear oscillations and coupled oscillators for ordinary differential equations), 34C05, 37N20. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Van der Pol oscillator x″ − μ(1 − x<sup>2</sup>)x′ + x = 0 (μ &gt; 0) pairs linear harmonic restoring force with amplitude-dependent damping that is negative for \|x\| &lt; 1 and positive for \|x\| &gt; 1.

**Problem.** For every μ &gt; 0, the Van der Pol equation possesses a unique, globally attracting nonconstant limit cycle, interpolating smoothly from a near-circle of radius 2 (small μ) to a sawtooth relaxation cycle (large μ).

**How the definition helps.** Rewriting the equation in Liénard coordinates immediately verifies the sign-change and monotonicity hypotheses of Liénard's theorem, proving existence and uniqueness of the cycle across all μ &gt; 0. The hard work is deriving asymptotic period and amplitude expansions in the singular limit μ → ∞ (our own).

**Wikipedia:** [Van der Pol oscillator](https://en.wikipedia.org/wiki/Van_der_Pol_oscillator). It says: “the van der Pol oscillator (named for Dutch physicist Balthasar van der Pol) is a non-conservative, oscillating system with non-linear damping.”

**Sources:**

- S. H. Strogatz, Nonlinear Dynamics and Chaos (2015)

### A one-parameter Lie point symmetry lowers an ODE’s order by one

**Remember:** A Lie point symmetry maps solutions to solutions; straightening it to translation drops the ODE order by one.

*Makes the theorem clean to state or prove.* Rank \#4499. MSC 34C14 (Symmetries, invariants of ordinary differential equations), 34A26, 22E70. arXiv math.CA, math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A one-parameter Lie point symmetry of an ODE is a smooth local group of coordinate transformations (x, y) ↦ (X\_ε(x, y), Y\_ε(x, y)) that carries every solution curve to another solution curve. Canonical coordinates (r, s) straighten the group action to pure translation (r, s) ↦ (r, s + ε).

**Problem.** Sophus Lie's reduction theorem: any nth-order ODE invariant under a nontrivial one-parameter Lie point symmetry reduces in canonical coordinates to an (n − 1)th-order ODE plus one quadrature; for n = 1, it integrates directly.

**How the definition helps.** Because translation s ↦ s + ε leaves the transformed ODE unchanged, the variable s cannot appear explicitly in the equation (our own). Setting w = ds/dr eliminates s and drops the order by one, unifying separable, homogeneous, and integrating-factor methods under symmetry (our own). The practical work is solving the linearized symmetry equations to find the infinitesimal generator (our own).

**Wikipedia:** [Lie point symmetry](https://en.wikipedia.org/wiki/Lie_point_symmetry). It says: “the order of an ordinary differential equation can be reduced by one if it is invariant under one-parameter Lie group of point transformations.”

**Sources:**

- P. J. Olver, Applications of Lie Groups to Differential Equations (2nd ed., 1993)
- S. Lie, Vorlesungen über Differentialgleichungen mit bekannten infinitesimalen Transformationen (1891)

### Reflection symmetry forces pitchfork splitting from one equilibrium to three

**Remember:** Odd ℤ<sub>2</sub> symmetry kills quadratic terms at a zero eigenvalue, forcing generic branching into x′ = μx ± x³.

*Rules out counterexamples.* Rank \#4527. MSC 34C23 (Bifurcation theory for ordinary differential equations), 37G10, 58E09. arXiv math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pitchfork bifurcation occurs in a ℤ<sub>2</sub>-equivariant flow f(−x, μ) = −f(x, μ) when a symmetric equilibrium crosses zero eigenvalue with nonzero cubic coefficient ∂<sup>3</sup> f/∂x<sup>3</sup> ≠ 0 and nonzero crossing speed ∂<sup>2</sup> f/(∂x ∂μ) ≠ 0.

**Problem.** In any symmetric system satisfying these generic conditions, the trivial equilibrium exchanges stability and spawns a symmetric pair of nontrivial equilibria (supercritically stable or subcritically unstable).

**How the definition helps.** Oddness forces f(0, μ) = 0 and ∂<sup>2</sup> f/∂x<sup>2</sup>(0, μ) = 0 automatically, so the first surviving nonlinear term is cubic, turning f(x, μ) = x(μ ± x<sup>2</sup> + …) into an elementary factorization with three roots. The hard work is unfolding how tiny symmetry-breaking imperfections detach the branches (our own).

**Wikipedia:** [Pitchfork bifurcation](https://en.wikipedia.org/wiki/Pitchfork_bifurcation). It says: “a pitchfork bifurcation is a particular type of local bifurcation where the system transitions from one fixed point to three fixed points.”

**Sources:**

- S. H. Strogatz, Nonlinear Dynamics and Chaos (2015)

### Odd damping potential with one zero gives a unique Liénard limit cycle

**Remember:** Odd F(x) = ∫<sub>0</sub><sup>x</sup> f with one positive zero and monotone growth to ∞ forces a unique limit cycle in Liénard's ODE.

*Rules out counterexamples.* Rank \#5581. MSC 34C25 (Periodic solutions to ordinary differential equations), 34C05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Liénard's equation x″ + f(x)x′ + g(x) = 0 is rewritten with F(x) = ∫<sub>0</sub><sup>x</sup> f(s) ds and G(x) = ∫<sub>0</sub><sup>x</sup> g(s) ds; Liénard's theorem imposes oddness of F and g, x g(x) &gt; 0, and a single positive zero a of F with F monotonically rising to ∞ past a.

**Problem.** Under Liénard's conditions, the equation possesses a unique nonconstant periodic orbit, and it is globally asymptotically stable for all nonzero initial states.

**How the definition helps.** Tracking the mechanical energy E = (1/2)y<sup>2</sup> + G(x) in Liénard variables shows that the net energy change ΔE(r) over one half-orbit decreases strictly from positive to negative past x = a, yielding a unique zero of ΔE(r) and hence a unique cycle. The hard work is comparing inner and outer arc integrals of dE = −g(x)F(x) dt (our own).

**Wikipedia:** [Liénard equation](https://en.wikipedia.org/wiki/Li%C3%A9nard_equation). It says: “Under certain additional assumptions Liénard's theorem guarantees the uniqueness and existence of a limit cycle for such a system.”

**Sources:**

- L. Perko, Differential Equations and Dynamical Systems (2001)

### Heteroclinic orbits in W<sup>u</sup>(x<sub>0</sub>) ∩ W<sup>s</sup>(x<sub>1</sub>) connect distinct equilibria

**Remember:** Orbits in W<sup>u</sup>(x<sub>0</sub>) ∩ W<sup>s</sup>(x<sub>1</sub>) join distinct equilibria, modeling traveling-wave fronts and switching networks.

*True by definition.* Rank \#6542. MSC 34C37 (Homoclinic and heteroclinic solutions to ordinary differential equations), 37C29. arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A heteroclinic orbit (connection) of x′ = f(x) is a trajectory Φ(t) with Φ(t) → x<sub>0</sub> as t → −∞ and Φ(t) → x<sub>1</sub> as t → +∞ for two distinct equilibria x<sub>0</sub> ≠ x<sub>1</sub>, lying in W<sup>u</sup>(x<sub>0</sub>) ∩ W<sup>s</sup>(x<sub>1</sub>).

**Problem.** Traveling-wave fronts of reaction–diffusion PDEs correspond bijectively to heteroclinic orbits of the traveling-wave ODE, while cycles of heteroclinic connections produce intermittent switching dynamics.

**How the definition helps.** Expressing a connecting orbit as an intersection of unstable and stable manifolds turns global boundary-value existence at ±∞ into a geometric transversality or Conley-index count between two invariant submanifolds. The hard work is proving transverse intersection or shooting monotonicity across phase space (our own).

**Wikipedia:** [Heteroclinic orbit](https://en.wikipedia.org/wiki/Heteroclinic_orbit). It says: “This implies that the orbit is contained in the stable manifold of x1 and the unstable manifold of x0.”

**Sources:**

- J. Guckenheimer and P. Holmes, Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields (1983)

### Cubic stiffness in the Duffing ODE explains jump resonance and chaos

**Remember:** Adding cubic stiffness βx³ bends forced resonance into S-shaped jump hysteresis and homoclinic horseshoe chaos.

*Makes the theorem clean to state or prove.* Rank \#7346. MSC 34C15 (Nonlinear oscillations and coupled oscillators for ordinary differential equations), 34C28, 37N15. arXiv math.DS, nlin.CD. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Duffing equation x″ + δx′ + αx + βx<sup>3</sup> = γ cos(ωt) is the canonical weakly or strongly nonlinear damped driven oscillator with a symmetric double-well (α &lt; 0, β &gt; 0) or hardening/softening spring potential.

**Problem.** Amplitude-dependent frequency bends the forced response curve to produce fold-bifurcation jump hysteresis, while periodic forcing of the double-well homoclinic loop creates Smale-horseshoe chaos.

**How the definition helps.** Because the unforced system is an explicit Jacobi-elliptic Hamiltonian oscillator, harmonic balance and Melnikov integration yield closed-form thresholds for jump resonance and transverse homoclinic intersections. The hard work lies in mapping global bifurcation cascades across (δ, γ, ω) space (our own).

**Wikipedia:** [Duffing equation](https://en.wikipedia.org/wiki/Duffing_equation). It says: “The Duffing equation is an example of a dynamical system that exhibits chaotic behavior. Moreover, the Duffing system presents in the frequency response the jump resonance phenomenon that is a sort of frequency hysteresis behaviour.”

**Sources:**

- J. Guckenheimer and P. Holmes, Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields (1983)

### Gradient systems forbid nonconstant periodic orbits

**Remember:** Along x′ = ∇f(x), f grows at rate \|∇f\|² &gt; 0 at every non-equilibrium, blocking any closed loop.

*Rules out counterexamples.* Rank \#8322. MSC 34C25 (Periodic solutions to ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A gradient system is x′ = ∇f(x) for a smooth real function f on an open subset of Euclidean space.

**Problem.** A smooth gradient system has no nonconstant periodic trajectory.

**How the definition helps.** Along a solution, f changes at rate \|∇f\|², so f strictly increases whenever the path moves (our own). A nonconstant periodic path would therefore return to its start with a strictly higher value of f, which is impossible (our own proof). Without the gradient condition cycles exist, for example the rotation x′ = −y, y′ = x (our own).

**nLab:** [gradient flow](https://ncatlab.org/nlab/show/gradient+flow). It says: “The flow induced by this on X is the gradient flow of f.”

**Sources:** none listed.

### The Poincaré index of a loop sums its enclosed equilibrium indices

**Remember:** Counting full turns of a planar vector field around a loop adds the indices of all enclosed equilibria.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8348. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The index of a loop counts the net turns of a nonzero field’s direction during one counterclockwise circuit. The index of an isolated zero is the index of a small circle around it that encloses no other zero.

**Problem.** Suppose a continuously differentiable planar field is defined on and inside a simple closed curve. If the enclosed zeros are isolated and the boundary has none, its counterclockwise index equals the sum of their indices.

**How the definition helps.** Cutting the region between the outer curve and small circles around the zeros along connecting arcs leaves a zero-free, simply connected region (our own proof). The field direction has a continuous angle there, so its total turn around that region’s boundary is zero. The cuts are traversed twice in opposite directions, so the outer turn equals the sum of the circles’ turns.

**Wikipedia:** [Vector field](https://en.wikipedia.org/wiki/Vector_field). It says: “the sum of the indices at all zeroes.”

**Sources:** none listed.

### A single positive solution forces second-order linear disconjugacy

**Remember:** Dividing y by a positive solution u gives z = y/u, whose Rolle derivative zeros prevent two zeros of y.

*True by definition.* Rank \#8942. MSC 34C10 (Oscillation theory, zeros, disconjugacy and comparison theory for ordinary differential equations), 34B24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The equation −(py′)′ + qy = 0 is disconjugate on an interval if each nonzero real solution has at most one zero there. For a positive solution u, the quotient of a solution y by u is z = y/u.

**Problem.** Let p be positive and continuously differentiable and q real and continuous on an interval. If −(py′)′ + qy = 0 has one positive solution there, it is disconjugate there.

**How the definition helps.** The quotient z = y/u has the same zeros as y and satisfies (pu²z′)′ = 0, so z is constant or strictly monotone (our own proof). A nonzero solution y gives a nonzero z. A nonzero constant has no zero and a strictly monotone function has at most one, so y vanishes at most once.

**Paper or page:** [Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators](https://arxiv.org/abs/2201.05948v2). It says: “There exists a strictly positive solution”

**Sources:**

- [Fritz Gesztesy and Roger Nichols, Strict domain monotonicity of the principal eigenvalue and a characterization of lower boundedness for the Friedrichs extension of four-coefficient Sturm-Liouville operators, Theorem 1.2](https://arxiv.org/abs/2201.05948v2)

### The weighted Wronskian forces independent solutions to alternate zeros

**Remember:** For (py′)′ + qy = 0, constancy of p(uv′ − u′v) forces opposite signs at consecutive zeros of u.

*True by definition.* Rank \#9721. MSC 34C10 (Oscillation theory, zeros, disconjugacy and comparison theory for ordinary differential equations), 34B24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For two solutions u and v of (py′)′ + qy = 0 with p positive, the weighted Wronskian is p(uv′ − u′v).

**Problem.** Assume p is positive and continuously differentiable and q is real and continuous. Between successive zeros of one nonzero real solution lies exactly one zero of each independent real solution.

**How the definition helps.** The weighted Wronskian is constant, and it is nonzero when u and v are independent (our own). At a zero of u it equals −pu′v (our own proof). Consecutive zeros of u have slopes of opposite signs, so v takes opposite signs there and vanishes in between. Exchanging u and v shows that v cannot vanish twice there.

**Wikipedia:** [Sturm separation theorem](https://en.wikipedia.org/wiki/Sturm_separation_theorem). It says: “the zeros of the two solutions are alternating.”

**Sources:**

- [Charles Sturm, Mémoire sur les Équations différentielles linéaires du second ordre (1836)](https://www.numdam.org/item/JMPA_1836_1_1__106_0/)

### Conserved energy ovals make a strict potential minimum a center

**Remember:** Energy H = v²/2 + U(x) stays constant along x″ = −U′(x), trapping orbits on closed ovals around minima.

*Makes the theorem clean to state or prove.* Rank \#10458. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For x″ = −U′(x), the energy of a state (x,v), with v = x′, is H(x,v) = v²/2 + U(x).

**Problem.** If U is twice continuously differentiable with U′(a) = 0 and U″(a) &gt; 0, then (a,0) is a center. Every sufficiently close nonconstant trajectory is periodic.

**How the definition helps.** Differentiating gives H′ = v(v′ + U′(x)) = 0, so an orbit stays on its level (our own proof). Positive curvature at the minimum makes each small level around (a,0) an oval with two turning points. The field has no zero on this compact oval, so the orbit goes all the way around and is periodic.

**Wikipedia:** [Hamiltonian mechanics](https://en.wikipedia.org/wiki/Hamiltonian_mechanics). It says: “the sum of kinetic and potential energy”

**Sources:**

- [Gerald Teschl, Ordinary Differential Equations and Dynamical Systems (2012), §6.7](https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf)

### Nonresonance gives a unique periodic response to periodic forcing

**Remember:** When 1 is not an eigenvalue of the period map M, inverting I − M yields a unique T-periodic solution.

*Rules out counterexamples.* Rank \#12588. MSC 34C25 (Periodic solutions to ordinary differential equations), 34A30. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a linear system x′ = A(t)x + f(t) with T-periodic A and f, the period map sends an initial state x to its state after time T. It has the form Mx + b, where M is the period map of x′ = A(t)x. The system is nonresonant when 1 is not an eigenvalue of M.

**Problem.** Suppose a linear system has continuous coefficients and forcing that repeat after time T. If the system is nonresonant, it has exactly one T-periodic solution.

**How the definition helps.** A T-periodic solution is one whose initial value x is fixed by the period map, which means (I − M)x = b. Nonresonance makes I − M invertible, so exactly one such x exists. Uniqueness of solutions with periodic data makes that solution repeat after T (our own argument). With M = I, u′ = 0 has infinitely many periodic solutions and u′ = 1 has none (our own).

**Paper or page:** [Control Sets for Affine Systems, Spectral Properties and Projective Spaces](https://arxiv.org/abs/2201.05014v2). It says: “This solution is unique if and only if 1 ∉ spec(Φᵤ(τ,0)).”

**Sources:**

- [Fritz Colonius, Alexandre J. Santana, Juliana Setti (2022), Control Sets for Affine Systems, Spectral Properties and Projective Spaces](https://arxiv.org/abs/2201.05014v2)

### A regular level of a first integral cannot carry a limit cycle

**Remember:** On a level of conserved H with ∇H ≠ 0, continuity forces approaching orbits onto the same closed curve.

*True by definition.* Rank \#12750. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A first integral is a continuously differentiable function H that is constant on each trajectory. A periodic orbit lies on a regular level of H if the gradient of H is nonzero at every point of the orbit.

**Problem.** For a continuously differentiable planar field, a periodic orbit on a regular level of a first integral cannot be a limit cycle. A limit cycle is a periodic orbit that another trajectory approaches in forward or backward time.

**How the definition helps.** A trajectory approaching the orbit must have the orbit’s value of H, by continuity, so near the orbit it lies in that level (our own proof). By the implicit function theorem that part of the level is the orbit itself. Uniqueness of solutions forbids another trajectory from joining the orbit.

**Wikipedia:** [Limit cycle](https://en.wikipedia.org/wiki/Limit_cycle). It says: “A limit cycle is a cycle which is the limit set of some other trajectory.”

**Sources:** none listed.

### Liénard coordinates isolate energy dissipation in one term

**Remember:** Setting z = x′ + ∫₀ˣ f turns Liénard energy's derivative into −g(x)F(x), exposing damping sign directly.

*True by definition.* Rank \#13027. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations), 34C25. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For the Liénard equation x″ + f(x)x′ + g(x) = 0, let F(x) be the integral of f from zero to x. The Liénard coordinates are x and z = x′ + F(x), which turn the equation into x′ = z − F(x), z′ = −g(x). The Liénard energy is z²/2 + ∫₀ˣ g.

**Problem.** If g(x)F(x) is positive for all x ≠ 0, a smooth Liénard equation has no nonconstant periodic solution.

**How the definition helps.** Along solutions, the Liénard energy changes at rate −g(x)z + g(x)(z − F(x)) = −g(x)F(x) (our own). When gF &gt; 0 away from zero, the energy strictly decreases whenever x ≠ 0 (our own proof). A nonconstant periodic path spends some time at x ≠ 0, so it would return with less energy than it started with.

**Wikipedia:** [Liénard equation](https://en.wikipedia.org/wiki/Li%C3%A9nard_equation). It says: “The equation can be transformed into an equivalent two-dimensional system of ordinary differential equations.”

**Sources:** none listed.

### Positive Lyapunov sublevels trap nearby solutions

**Remember:** A C¹ function V &gt; 0 around an equilibrium with V′ ≤ 0 traps orbits inside small sublevels forever.

*True by definition.* Rank \#156. MSC 34D20 (Stability of solutions to ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A local Lyapunov function V is continuously differentiable near the equilibrium, zero there, positive at other nearby points, and nonincreasing along solutions. So a solution never reaches a point where V is larger than at its start.

**Problem.** An equilibrium of a continuously differentiable field on an open subset of ℝⁿ is Lyapunov stable if it has a local Lyapunov function.

**How the definition helps.** On each small sphere around the equilibrium, V has a positive minimum (our own proof). Starting points close enough have smaller values, so their solutions never reach the sphere. Trapped in a compact ball, they also exist for all future time.

**Paper or page:** [A Sum-of-Squares approach to the Stability and Control of Interconnected Systems using Vector Lyapunov Functions](https://arxiv.org/abs/1501.05266v2). It says: “if there exists a continuously differentiable positive definite function”

**Sources:** none listed.

### Compact invariant attractors capture the asymptotic geometry of dissipative ODEs

**Remember:** A compact invariant set attracting an open trapping basin compresses all dissipative limits onto one object.

*True by definition.* Rank \#1632. MSC 34D45 (Attractors of solutions to ordinary differential equations), 37C70. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An attractor A of a flow Φ<sub>t</sub> is a compact invariant set with an open neighborhood (basin) U such that dist(Φ<sub>t</sub>(x), A) → 0 as t → ∞ for all x ∈ U, often required to be minimal or topologically transitive.

**Problem.** Every dissipative ODE with a compact positively invariant trapping region contains a maximal attractor A = ⋂<sub>t≥0</sub> Φ<sub>t</sub>(U) that organizes all persistent equilibria, cycles, tori, and strange chaotic sets.

**How the definition helps.** Replacing individual trajectory limits by a single compact set-valued attractor lets dissipative flows with sensitive chaos still have a stable, well-defined global limit object. The hard work is determining the internal ergodic structure and Hausdorff dimension of strange attractors (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “an attractor is a set of states toward which a system tends to evolve, for a wide variety of starting conditions of the system. System values that get close enough to the attractor values remain close even if slightly disturbed.”

**Sources:**

- J. Milnor, On the concept of attractor (1985)

### Radially unbounded Lyapunov functions make asymptotic stability global

**Remember:** Requiring V(x) → ∞ as ‖x‖ → ∞ makes every sublevel compact, so strict decrease gives global attraction.

*Rules out counterexamples. Confidence: medium.* Rank \#4558. MSC 34D23 (Global stability of solutions to ordinary differential equations), 34D20, 93D30. arXiv math.DS, math.OC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function V on ℝⁿ is radially unbounded if V(x) → ∞ as ‖x‖ → ∞.

**Problem.** Let a continuously differentiable autonomous field on ℝⁿ have a continuously differentiable, radially unbounded V with V(0) = 0 and V &gt; 0 elsewhere. If V strictly decreases along every trajectory other than the equilibrium zero, then zero is globally asymptotically stable: it is stable and attracts every trajectory.

**How the definition helps.** Radial unboundedness makes every sublevel set {V ≤ c} of the continuous V compact (our own). Each trajectory starts in such a sublevel and cannot leave it, so the Barbashin–Krasovskii theorem gives global asymptotic stability (our own). Without radial unboundedness this argument fails: for r² = x₁² + x₂², the function r²/(1 + r²) + (x₁ − x₂)² stays below one along the diagonal. So its unit sublevel is unbounded and gives no bounded trap (our own).

**Wikipedia:** [Radially unbounded function](https://en.wikipedia.org/wiki/Radially_unbounded_function), [Lyapunov function](https://en.wikipedia.org/wiki/Lyapunov_function), [LaSalle's invariance principle](https://en.wikipedia.org/wiki/LaSalle%27s_invariance_principle). It says: “are not radially unbounded since along the line x₁ = x₂, the condition is not verified even though the second function is globally positive definite.”

**Sources:** none listed.

### Chetaev's positive wedge certifies instability without a full neighborhood

**Remember:** Finding C¹ function V with V &gt; 0 and V′ &gt; 0 on one open wedge touching the equilibrium suffices to prove escape.

*Makes the theorem clean to state or prove.* Rank \#5610. MSC 34D20 (Stability of solutions to ordinary differential equations), 34C05. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Chetaev function for an equilibrium at the origin is a C<sup>1</sup> function V with V(0) = 0 such that the origin lies in the closure of G = {x : V(x) &gt; 0} and the orbital derivative V′(x) &gt; 0 everywhere on G ∩ U for some neighborhood U of 0.

**Problem.** Chetaev's instability theorem states that existence of a Chetaev function proves the equilibrium at the origin is Lyapunov unstable, even when linearization is degenerate or indefinite.

**How the definition helps.** A trajectory starting arbitrarily close to 0 inside G has strictly increasing V, so it can neither cross the boundary V = 0 nor linger inside the compact region {V ≥ V(x<sub>0</sub>)} ∩ U where V′ has a positive lower bound; it must exit U. The hard work is constructing a wedge V for nonhyperbolic equilibria (our own).

**Wikipedia:** [Chetaev instability theorem](https://en.wikipedia.org/wiki/Chetaev_instability_theorem). It says: “This theorem is somewhat less restrictive than the Lyapunov instability theorems, since a complete sphere (circle) around the origin for which V and V˙ both are of the same sign does not have to be produced.”

**Sources:**

- N. G. Chetaev, The Stability of Motion (1961)

### Asymptotic stability demands both stability and local attraction

**Remember:** Requiring Lyapunov stability alongside attraction excludes Vinograd excursions and gives a strict V.

*Rules out counterexamples. Confidence: medium.* Rank \#7377. MSC 34D20 (Stability of solutions to ordinary differential equations), 37C75. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An equilibrium is stable if every neighborhood contains a smaller neighborhood whose trajectories stay in the first for all future time. It attracts locally if every trajectory starting in some neighborhood converges to it. Asymptotic stability requires both properties.

**Problem.** For a smooth autonomous field on ℝⁿ, an equilibrium is asymptotically stable exactly when it has a strict local Lyapunov function (our own). Such a function is continuous, zero at the equilibrium, positive at nearby points, and strictly decreasing along the other nearby trajectories.

**How the definition helps.** Small sublevels of a strict Lyapunov function trap trajectories, which gives stability, and its strict decrease gives attraction (our own). Massera’s converse theorem builds such a function when both properties hold (our own). Attraction alone is not enough: Vinograd’s planar example attracts nearby trajectories, but some that start arbitrarily close travel far first (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “There are examples showing that attractivity does not imply asymptotic stability.”

**Sources:**

- [W. Hahn, Stability of Motion, Springer (1967), Section 40](https://doi.org/10.1007/978-3-642-50085-5)
- [J. L. Massera, On Liapounoff's conditions of stability, Annals of Mathematics 50 (1949)](https://doi.org/10.2307/1969558)

### Accumulated squared motion constructs a quadratic Lyapunov function

**Remember:** Integrating V(x) = ∫₀<sup>∞</sup> ‖e<sup>(tA)</sup>x‖² dt automatically gives V′ = −‖x‖² whenever Re spec(A) &lt; 0.

*True by definition.* Rank \#9742. MSC 34D20 (Stability of solutions to ordinary differential equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For x′ = Ax, the accumulated squared motion V(x) is the integral, from time zero to infinity, of the squared length of the solution starting at x. Along a solution, V counts only the part of the path still ahead.

**Problem.** If every eigenvalue of A has negative real part, V is a quadratic form positive away from zero. Its time derivative along solutions is −‖x‖².

**How the definition helps.** V(x(t)) is the integral of the squared length from t to infinity, so its derivative is −‖x(t)‖² (our own proof). Exponential decay from the eigenvalue condition makes the integral finite. Linearity makes V quadratic, and the integrand is positive near zero time for nonzero x, so V is positive away from zero.

**Wikipedia:** [Lyapunov equation](https://en.wikipedia.org/wiki/Lyapunov_equation). It says: “the solution can also be expressed as an integral (continuous time case) or as an infinite sum (discrete time case).”

**Sources:** none listed.

### Regular perturbations expand ODE solutions uniformly in powers of ε

**Remember:** When ε = 0 keeps the ODE order intact, expanding x = x<sub>0</sub> + εx<sub>1</sub> + … turns nonlinear ODEs into linear chains.

*True by definition.* Rank \#3719. MSC 34E10 (Perturbations, asymptotics of solutions to ordinary differential equations), 34E05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An ODE x′ = f(t, x, ε) is a regular perturbation problem if setting ε = 0 preserves the differential order and boundary data, allowing a straightforward power-series ansatz x(t, ε) = x<sub>0</sub>(t) + εx<sub>1</sub>(t) + ε<sup>2</sup> x<sub>2</sub>(t) + ….

**Problem.** Poincaré's regular perturbation theorem: if f is C<sup>N+1</sup> in (x, ε), then the N-term power-series expansion approximates the exact solution uniformly with O(ε<sup>N+1</sup>) error on every compact time interval \[0, T\].

**How the definition helps.** Matching powers of ε replaces a nonlinear perturbed ODE by one base problem for x<sub>0</sub> followed by linear inhomogeneous variational equations with the same homogeneous operator for every higher correction x<sub>k</sub> (our own). Smooth dependence on parameters and Grönwall's inequality certify uniform accuracy on finite intervals (our own).

**Wikipedia:** [Perturbation theory](https://en.wikipedia.org/wiki/Perturbation_theory). It says: “In regular perturbation theory, the solution is expressed as a power series in a small parameter ε. The first term is the known solution to the solvable problem.”

**Sources:**

- F. Verhulst, Nonlinear Differential Equations and Dynamical Systems (2nd ed., 1996)
- J. Murdock, Perturbations: Theory and Methods (1991)

### Dominant balance isolates every distinguished asymptotic scaling of an ODE

**Remember:** Equating two leading ODE terms while dropping smaller ones exposes every boundary layer and singular scale.

*Makes the theorem clean to state or prove.* Rank \#4578. MSC 34E05 (Asymptotic expansions of solutions to ordinary differential equations), 34E15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The method of dominant balance selects two or more terms of a differential equation assumed to be of comparable leading order in an asymptotic limit, solves the reduced equation, and verifies that all omitted terms are strictly smaller.

**Problem.** Every distinguished boundary-layer thickness, irregular-singularity exponential factor, and movable singularity exponent of an ODE arises as a consistent pairwise balance (corresponding to lower edges of the Newton polygon).

**How the definition helps.** Because a single unmatched leading term cannot cancel itself to zero, any valid asymptotic regime must balance at least two terms (our own). Testing each pair systematically turns guesswork about rescalings δ(ε) or leading exponents into a finite algebraic check (our own).

**Wikipedia:** [Method of dominant balance](https://en.wikipedia.org/wiki/Method_of_dominant_balance). It says: “the method of dominant balance approximates the solution to an equation by solving a simplified form of the equation containing 2 or more of the equation's terms that most influence (dominate) the solution and excluding terms contributing only small modifications to this approximate solution.”

**Sources:**

- C. M. Bender and S. A. Orszag, Advanced Mathematical Methods for Scientists and Engineers (1978)
- M. D. Kruskal, Asymptotology (1963)

### Strained time kills secular resonance in periodic ODE perturbations

**Remember:** Expanding the frequency ω = ω<sub>0</sub> + εω<sub>1</sub> + … in τ = ωt cancels resonant t sin τ terms at every order.

*True by definition.* Rank \#4601. MSC 34E10 (Perturbations, asymptotics of solutions to ordinary differential equations), 34E13, 34C25. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Poincaré–Lindstedt method introduces strained time τ = ω(ε)t with an expanded frequency ω(ε) = ω<sub>0</sub> + εω<sub>1</sub> + ε<sup>2</sup> ω<sub>2</sub> + … alongside x(τ, ε) = x<sub>0</sub>(τ) + εx<sub>1</sub>(τ) + … when perturbing a periodic oscillator.

**Problem.** Choosing each frequency shift ω<sub>k</sub> to annihilate resonant Fourier modes eliminates unbounded secular terms (like t cos t) and yields uniformly valid asymptotic approximations to nonlinear periodic orbits over all time.

**How the definition helps.** Naive expansion freezes the frequency at ω<sub>0</sub>, forcing the true O(ε) frequency shift to masquerade as Taylor terms εt cos(ω<sub>0</sub> t) that blow up for t \~ 1/ε (our own). Expanding ω(ε) supplies one free parameter per order that cancels the exact secular forcing via Fredholm orthogonality (our own).

**Wikipedia:** [Poincaré–Lindstedt method](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Lindstedt_method). It says: “The method removes secular terms—terms growing without bound—arising in the straightforward application of perturbation theory to weakly nonlinear problems with finite oscillatory solutions.”

**Sources:**

- F. Verhulst, Nonlinear Differential Equations and Dynamical Systems (2nd ed., 1996)
- A. H. Nayfeh, Perturbation Methods (1973)

### Singular perturbations drop the highest derivative and break uniform limits

**Remember:** When ε multiplies the highest derivative, setting ε = 0 loses boundary data and forces multi-scale layers.

*Rules out counterexamples.* Rank \#4625. MSC 34E15 (Singular perturbations for ordinary differential equations), 65L11, 35B25. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A singularly perturbed ODE is a parameter-dependent differential equation whose solution cannot be uniformly approximated by a single regular asymptotic series ∑ δ<sub>n</sub>(ε)ψ<sub>n</sub>(x) as ε → 0, typically because ε multiplies the highest derivative.

**Problem.** Because the reduced ε = 0 equation has strictly lower order than the ε &gt; 0 equation, solutions develop thin boundary layers, interior transition layers, or rapid oscillations where derivatives blow up as inverse powers of ε.

**How the definition helps.** Defining singular perturbations by failure of uniform single-scale expansion immediately identifies where naive Taylor expansion breaks down (our own). It forces splitting the domain into distinguished outer and rescaled inner regimes governed by dominant balance (our own).

**Wikipedia:** [Singular perturbation](https://en.wikipedia.org/wiki/Singular_perturbation). It says: “a singular perturbation problem is a problem containing a small parameter that cannot be approximated by setting the parameter value to zero.”

**Sources:**

- W. Wasow, Asymptotic Expansions for Ordinary Differential Equations (1965)
- R. E. O'Malley, Singular Perturbation Methods for Ordinary Differential Equations (1991)

### S-shaped cubic nullclines drive slow–fast relaxation oscillations

**Remember:** Liénard slow–fast coordinates turn large-μ van der Pol into slow cubic creep plus O(ε) fold jumps.

*Makes the theorem clean to state or prove.* Rank \#7407. MSC 34E15 (Singular perturbations for ordinary differential equations), 34C15, 34C05. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Rewriting the strongly nonlinear van der Pol ODE x″ − μ(1 − x<sup>2</sup>)x′ + x = 0 (μ ≫ 1) in Liénard slow–fast coordinates εx′ = y − (x<sup>3</sup>/3 − x), y′ = −x (with ε = μ<sup>−2</sup>) yields an S-shaped cubic critical manifold y = x<sup>3</sup>/3 − x with attracting outer branches and two fold points.

**Problem.** As μ → ∞, the unique van der Pol limit cycle converges to a closed singular relaxation cycle alternating O(1) slow drifts along the two outer cubic branches with nearly instantaneous horizontal jumps at the folds, giving period T ≈ (3 − 2 ln 2)μ.

**How the definition helps.** The Liénard rescaling exposes the hidden two-time-scale geometry that is invisible in the second-order (x, x′) plane (our own). Computing the asymptotic period reduces to a one-line elementary integral along the two attracting cubic branches (our own).

**Wikipedia:** [Van der Pol oscillator](https://en.wikipedia.org/wiki/Van_der_Pol_oscillator). It says: “the van der Pol oscillator (named for Dutch physicist Balthasar van der Pol) is a non-conservative, oscillating system with non-linear damping. It evolves in time according to the second-order differential equation d2xdt2−μ(1−x2)dxdt+x=0”

**Sources:**

- E. F. Mishchenko and N. Kh. Rozov, Differential Equations with Small Parameters and Relaxation Oscillations (1980)
- J. Grasman, Asymptotic Methods for Relaxation Oscillations and Applications (1987)

### Harmonic balance projects periodic nonlinear ODEs onto Fourier modes

**Remember:** Equating coefficients of a truncated Fourier ansatz turns nonlinear periodic ODEs into algebraic equations.

*True by definition.* Rank \#11685. MSC 34E13 (Multiple scale methods for ordinary differential equations), 34C25, 70K40. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The harmonic balance method seeks a T-periodic solution of a nonlinear ODE by substituting a truncated Fourier series x<sub>N</sub>(t) = a<sub>0</sub> + ∑<sub>k=1</sub><sup>N</sup> (a<sub>k</sub> cos kωt + b<sub>k</sub> sin kωt) and equating the first N harmonic components.

**Problem.** Urabe's Galerkin theorem: near an isolated hyperbolic periodic orbit of a smooth ODE, harmonic balance algebraic systems have unique solutions x<sub>N</sub> converging uniformly (and exponentially for analytic systems) to the exact periodic orbit as N → ∞.

**How the definition helps.** Differentiation becomes diagonal multiplication by ikω in Fourier space, eliminating time integration completely (our own). Projecting onto finitely many harmonics captures both amplitude and frequency shift of strongly nonlinear limit cycles in one algebraic system (our own).

**Wikipedia:** [Harmonic balance](https://en.wikipedia.org/wiki/Harmonic_balance). It says: “Effectively the method assumes a linear combination of sinusoids can represent the solution, then balances current and voltage sinusoids to satisfy Kirchhoff's law.”

**Sources:**

- M. Urabe, Galerkin's procedure for nonlinear periodic systems, Arch. Ration. Mech. Anal. 20 (1965), 120–152
- R. E. Mickens, Oscillations in Planar Dynamic Systems (1996)

### The Langevin equation splits random forcing into damping and white noise

**Remember:** Decomposing microscopic kicks into viscous drag −γv plus white noise turns random mechanics into a linear SDE.

*Makes the theorem clean to state or prove.* Rank \#2112. MSC 34F05 (Ordinary differential equations and systems with randomness), 60H10. arXiv math.PR, math-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Langevin equation m v′ = −γv + √(2D) ξ(t) (and its nonlinear generalization in a potential −U′(x)) models a macroscopic coordinate driven by deterministic friction plus delta-correlated Gaussian white noise ξ(t).

**Problem.** Solving the linear Langevin equation explicitly yields exponential velocity relaxation, mean-square displacement ⟨x(t)<sup>2⟩</sup> \~ 2(D/γ<sup>2</sup>)t, and the Einstein fluctuation–dissipation relation D = γ k<sub>B</sub> T connecting friction to noise variance.

**How the definition helps.** Lumping billions of fast microscopic collisions into two coarse terms—linear dissipation and zero-mean white noise—reduces an intractable many-body ODE to an explicitly integrable first-order stochastic equation (our own). Variation of parameters with the Brownian integral immediately computes all moments and equilibrium distributions (our own).

**Wikipedia:** [Langevin equation](https://en.wikipedia.org/wiki/Langevin_equation). It says: “a Langevin equation (named after Paul Langevin) is a stochastic differential equation describing how a system evolves when subjected to a combination of deterministic and fluctuating ("random") forces.”

**Sources:**

- P. Langevin, Sur la théorie du mouvement brownien, C. R. Acad. Sci. Paris 146 (1908), 530–533
- H. Risken, The Fokker–Planck Equation (2nd ed., 1989)

### Kalman's controllability matrix turns linear ODE steering into a rank check

**Remember:** Cayley–Hamilton collapses all reachable exp(tA)B directions into the finite column space of \[B, AB, …, A<sup>n−1</sup>B\].

*True by definition.* Rank \#546. MSC 34H05 (Control problems involving ordinary differential equations), 93B05. arXiv math.OC, math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear control ODE x′ = Ax + Bu on ℝ<sup>n</sup> is controllable on \[0, T\] if any initial state x<sub>0</sub> can be steered to any target x<sub>1</sub> by some input u; its controllability matrix is 𝒞 = \[B, AB, …, A<sup>n−1</sup>B\].

**Problem.** Kalman controllability rank theorem: (A, B) is controllable on every interval \[0, T\] (T &gt; 0) if and only if rank(𝒞) = n, equivalently the controllability Gramian W<sub>T</sub> = ∫<sub>0</sub><sup>T</sup> e<sup>tA</sup> BB<sup>T</sup> e<sup>tA<sup>T</sup></sup> dt is invertible.

**How the definition helps.** Expanding e<sup>tA</sup>B in power series and applying Cayley–Hamilton shows that span{e<sup>tA</sup>B : t ∈ \[0, T\]} equals the column space of 𝒞 identically (our own). A vector orthogonal to 𝒞 is therefore orthogonal to every reachable state, turning infinite-dimensional input search into one matrix rank check (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “Broadly speaking, the concept of controllability relates to the ability to steer a system around in its configuration space using only certain admissible manipulations.”

**Sources:**

- R. E. Kalman, On the general theory of control systems, Proc. 1st IFAC Congress (1960), 481–492
- E. D. Sontag, Mathematical Control Theory (2nd ed., 1998)

### Hautus's eigenvector test characterizes stabilizability and pole placement

**Remember:** Full rank of \[λI − A, B\] at every unstable eigenvalue λ characterizes exact linear feedback stabilizability.

*True by definition.* Rank \#2127. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93D15, 93B05. arXiv math.OC, cs.SY. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A linear ODE x′ = Ax + Bu satisfies the Popov–Belevitch–Hautus (PBH) stabilizability test if rank(\[λI − A, B\]) = n for all λ ∈ ℂ with Re λ ≥ 0 (equivalently, no unstable left eigenvector v<sup>T</sup> A = λv<sup>T</sup> satisfies v<sup>T</sup> B = 0).

**Problem.** Pole-placement and stabilizability theorem (Wonham–Hautus): linear state feedback u = −Kx can make A − BK Hurwitz-stable if and only if the PBH stabilizability test holds, and can assign all eigenvalues arbitrarily iff rank(\[λI − A, B\]) = n for all λ ∈ ℂ.

**How the definition helps.** If a left eigenvector satisfies v<sup>T</sup> A = λv<sup>T</sup> and v<sup>T</sup> B = 0, then v<sup>T</sup>(A − BK) = λv<sup>T</sup> for every gain matrix K, locking λ forever in the spectrum (our own). Conversely, decomposing into controllable and uncontrollable subspaces shows uncontrollable modes stay fixed while controllable ones move freely (our own).

**Wikipedia:** [Hautus lemma](https://en.wikipedia.org/wiki/Hautus_lemma). It says: “the Hautus lemma (after Malo L. J. Hautus), also commonly known as the Popov-Belevitch-Hautus test or PBH test, gives equivalent conditions for certain properties of control systems.”

**Sources:**

- M. L. J. Hautus, Controllability and observability conditions of linear autonomous systems, Indag. Math. 31 (1969), 443–448
- W. M. Wonham, Linear Multivariable Control: A Geometric Approach (3rd ed., 1985)

### The separation principle decouples linear state estimation from stabilization

**Remember:** Changing to (x, x − x̂) coordinates makes the combined observer-feedback ODE block-triangular.

*True by definition.* Rank \#3737. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93B07, 34H05. arXiv math.OC, cs.SY. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For x′ = Ax + Bu with output y = Cx, an observer-based dynamic stabilizer pairs a Luenberger state observer x̂′ = Ax̂ + Bu + L(y − Cx̂) with estimated-state feedback u = −Kx̂.

**Problem.** Linear separation principle: the closed-loop eigenvalues of the combined 2n-dimensional system equal the disjoint union of the eigenvalues of A − BK and A − LC, so any stabilizing feedback K and convergent observer L automatically stabilize the coupled ODE.

**How the definition helps.** Rewriting the coupled system in state-and-error coordinates (x, e) with e = x − x̂ gives x′ = (A − BK)x + BKe and e′ = (A − LC)e, which is block-upper-triangular (our own). The characteristic polynomial therefore factors identically as det(λI − (A − BK)) det(λI − (A − LC)), decoupling controller and observer design completely (our own).

**Wikipedia:** [Separation principle](https://en.wikipedia.org/wiki/Separation_principle). It says: “if a stable observer and a stable state feedback are designed for a linear time-invariant system (LTI system hereafter), then the combined observer and feedback is stable.”

**Sources:**

- D. G. Luenberger, Observing the state of a linear system, IEEE Trans. Mil. Electron. 8 (1964), 74–80
- E. D. Sontag, Mathematical Control Theory (2nd ed., 1998)

### Observability duality reduces state reconstruction to controllability

**Remember:** Inferring x(0) from output y = Cx is dual to steering x′ = Aᵀx + Cᵀu, turning observability into rank.

*True by definition.* Rank \#4650. MSC 34H05 (Control problems involving ordinary differential equations), 93B07. arXiv math.OC, math.DS. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A linear system x′ = Ax with output y = Cx is observable on \[0, T\] if the output trajectory y(t) uniquely determines the initial state x(0). Its dual control system is z′ = Aᵀz + Cᵀv.

**Problem.** Kalman duality theorem: (A, C) is observable if and only if (Aᵀ, Cᵀ) is controllable, equivalently the observability matrix \[C; CA; …; CAⁿ⁻¹\] has full column rank n.

**How the definition helps.** An unobservable initial state x₀ satisfies C exp(tA)x₀ = 0 for all t, which holds iff x₀ is orthogonal to every row of C, CA, …, CAⁿ⁻¹, i.e., orthogonal to the controllability matrix of (Aᵀ, Cᵀ) (our own). Duality immediately imports every controllability criterion and Gramian formula to state estimation (our own).

**Wikipedia:** [Observability](https://en.wikipedia.org/wiki/Observability). It says: “In control theory, the observability and controllability of a linear system are mathematical duals.”

**Sources:**

- R. E. Kalman, Mathematical description of linear dynamical systems, J. SIAM Control 1 (1963), 152–192
- E. D. Sontag, Mathematical Control Theory (2nd ed., 1998)

### The Smith predictor cancels feedback loop delay from the characteristic equation

**Remember:** Subtracting a simulated delayed plant moves e<sup>−τs</sup> out of the denominator, reducing delay control to ODE design.

*True by definition.* Rank \#2813. MSC 34K35 (Control problems for functional-differential equations), 93C43. arXiv math.OC, eess.SY. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a stable linear plant G(s) e<sup>−τs</sup> with feedback delay τ, the Smith predictor wraps an internal feedback loop C<sub>0</sub>(s) / (1 + C<sub>0</sub>(s) G(s)(1 − e<sup>−τs</sup>)) around a nominal delay-free controller C<sub>0</sub>(s).

**Problem.** With an exact internal model, the closed-loop transfer function collapses to (C<sub>0</sub> G / (1 + C<sub>0</sub> G)) e<sup>−τs</sup>, removing the transcendental factor e<sup>−τs</sup> completely from the characteristic denominator and letting delay-free pole placement design the closed loop.

**How the definition helps.** Predicting the undelayed plant output internally cancels the delayed feedback mismatch before it enters C<sub>0</sub>, leaving only an unavoidable pure shift e<sup>−τs</sup> at the output (our own). Because internal cancellation hides unstable plant poles, unstable plants require Artstein/finite-spectrum assignment instead (our own).

**Wikipedia:** [Smith predictor](https://en.wikipedia.org/wiki/Smith_predictor). It says: “The Smith predictor (invented by O. J. M. Smith in 1957) is a type of predictive controller designed to control systems with a significant feedback time delay.”

**Sources:**

- O. J. M. Smith, Closer control of loops with dead time (1957)

### The method of steps reduces constant-delay equations to chained ODEs

**Remember:** Solving x′(t) = f(x(t), x(t−τ)) interval by interval on \[kτ, (k+1)τ\] turns DDEs into ODEs and proves smoothing.

*True by definition.* Rank \#4679. MSC 34K05 (General theory of functional-differential equations), 65Q20, 65L03. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The method of steps solves a discrete-delay equation x′(t) = f(x(t), x(t − τ)) sequentially on \[0, τ\], \[τ, 2τ\], …, replacing the delayed argument x(t − τ) on each interval by the already computed solution from the previous interval.

**Problem.** For smooth f and continuous initial history φ on \[−τ, 0\], the solution exists uniquely step by step and gains one order of differentiability at every multiple kτ, becoming C<sup>k</sup> on ((k − 1)τ, ∞) even if φ is nowhere differentiable.

**How the definition helps.** Fixing the delayed term turns each τ-window into a standard inhomogeneous ODE whose integral gains one derivative per step, proving smoothing and eventual compactness of the solution map immediately (our own). Corners at t = 0 propagate with decreasing roughness at t = kτ (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “DDEs are mostly solved in a stepwise fashion with a principle called the method of steps.”

**Sources:**

- R. Bellman and K. L. Cooke, Differential-Difference Equations (1963)

### The 1/e threshold forces pure delay-induced oscillation in scalar equations

**Remember:** Crossing aτ &gt; 1/e removes all real roots of λ + a e<sup>−λτ</sup> = 0, forcing all solutions of x′ + ax(t−τ) = 0 to oscillate.

*True by definition.* Rank \#4705. MSC 34K11 (Oscillation theory of functional-differential equations), 34K06. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A solution x(t) of a scalar FDE is oscillatory if it has arbitrarily large zeros on \[t<sub>0</sub>, ∞); for x′(t) + a x(t − τ) = 0 (a, τ &gt; 0), the oscillation threshold is the critical dimensionless delay aτ = 1/e.

**Problem.** Every nontrivial solution of x′(t) + a x(t − τ) = 0 oscillates if and only if aτ &gt; 1/e—a genuinely hereditary phenomenon impossible in first-order ODEs—and for variable p(t) ≥ 0, liminf ∫<sub>t−τ</sub><sup>t</sup> p(s) ds &gt; 1/e guarantees oscillation.

**How the definition helps.** Minimizing f(λ) = λ + a e<sup>−λτ</sup> on ℝ gives the exact minimum (1 − log(aτ))/τ, which is strictly positive iff aτ &gt; 1/e, wiping out all real exponential modes in one calculus line (our own). Extending the 1/e criterion to non-autonomous p(t) uses iterative Grönwall bounds on an assumed eventually positive tail (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “The roots λ of the characteristic equation are called characteristic roots”

**Sources:**

- I. Győri and G. Ladas, Oscillation Theory of Delay Differential Equations (1991)

### Hutchinson's delayed logistic equation spawns sustained cycles past rτ = π/2

**Remember:** Adding maturation lag τ to logistic crowding N′ = rN(1 − N(t−τ)/K) spawns population cycles past rτ = π/2.

*True by definition.* Rank \#4728. MSC 34K60 (Qualitative investigation and simulation of models involving functional-differential equations), 34K18, 92D25. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hutchinson–Wright delayed logistic equation N′(t) = r N(t)(1 − N(t − τ)/K) modifies the classical logistic growth law by evaluating resource crowding at an earlier generation time t − τ.

**Problem.** Whereas the ordinary logistic ODE always converges monotonically to K, the Hutchinson equation undergoes a supercritical Hopf bifurcation at rτ = π/2, producing stable oscillations for all rτ &gt; π/2—and Wright's conjecture (proved by van den Berg–Jaquette 2018) establishes global attraction to K for every 0 &lt; rτ ≤ π/2.

**How the definition helps.** Changing to x(t) = N(t)/K − 1 turns the equation into Wright's canonical form x′(t) = −α x(t − 1)(1 + x(t)) with α = rτ, whose linearized equation λ + α e<sup>−λ</sup> = 0 crosses iℝ cleanly at α = π/2 (our own). Proving global stability up to α = π/2 without small-amplitude limits required computer-assisted rigorous validation near the Hopf threshold (our own).

**Wikipedia:** [Logistic function](https://en.wikipedia.org/wiki/Logistic_function). It says: “L is the carrying capacity, the supremum of the values of the function;”

**Sources:**

- G. E. Hutchinson, Circular causal systems in ecology (1948)
- J. B. van den Berg and J. Jaquette, A proof of Wright's conjecture (2018)

### The Euler–Lotka equation pins age-structured population growth to one real root

**Remember:** Monotonicity of ∫ e<sup>−ra</sup> l(a)m(a) da = 1 pins down one dominant real growth rate r with sgn(r) = sgn(R<sub>0</sub> − 1).

*True by definition.* Rank \#5642. MSC 34K60 (Qualitative investigation and simulation of models involving functional-differential equations), 34K06, 92D25. arXiv q-bio.PE, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In age-structured population renewal B(t) = ∫<sub>0</sub><sup>∞</sup> B(t − a) l(a) m(a) da (with survival l(a) and fertility m(a) ≥ 0), substituting B(t) = e<sup>rt</sup> yields the Euler–Lotka characteristic equation ∫<sub>0</sub><sup>∞</sup> e<sup>−ra</sup> l(a) m(a) da = 1.

**Problem.** Because the left-hand side decreases strictly from the basic reproduction number R<sub>0</sub> = ∫ l(a)m(a) da at r = 0 to 0 as r → +∞, there is a unique real root r\* dominating every complex root (Re λ &lt; r\*), proving asymptotic exponential growth B(t) \~ C e<sup>r\* t</sup> with growth iff R<sub>0</sub> &gt; 1.

**How the definition helps.** Positivity of the delay kernel k(a) = l(a)m(a) ≥ 0 makes the characteristic Laplace transform strictly decreasing on ℝ and strictly smaller in modulus off ℝ by the triangle inequality, giving immediate Perron–Frobenius dominance of the unique real root r\* (our own). Renewal theory supplies the Tauberian convergence B(t) e<sup>−r\* t</sup> → C (our own).

**Wikipedia:** [Euler–Lotka equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lotka_equation). It says: “In the study of age-structured population growth, probably one of the most important equations is the Euler–Lotka equation.”

**Sources:**

- O. Diekmann, M. Gyllenberg, H. Huang, M. Kirkilionis, J. A. J. Metz, and H. R. Thieme, On the formulation and analysis of general deterministic structured population models (2001)

### History segments make delay differential equations restartable

**Remember:** Lifting the state of a delay-τ ODE to the segment x<sub>t</sub>(s) = x(t + s) on \[−τ, 0\] restores unique evolution.

*Makes the theorem clean to state or prove.* Rank \#7434. MSC 34K05 (General theory of functional-differential equations), 45J05, 93C23. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a delay τ &gt; 0, the state at time t is the whole history segment s ↦ x(t + s) on \[−τ,0\], because x′(t) needs the delayed value x(t − τ).

**Problem.** For x′(t) = x(t − τ), a continuous initial history on \[−τ,0\] determines a unique forward solution. Two equal history segments give equal future histories.

**How the definition helps.** On \[0,τ\] the history supplies every delayed value, so x is one integral of known data. Repeating this on each next interval of length τ gives a unique forward solution (our own proof). A single value is not enough: histories that agree at zero but differ at −τ give different initial slopes.

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “with given initial condition φ: \[−τ,0\] → ℝⁿ. Then the solution on the interval \[0,τ\] is given by ψ(t)”

**Sources:** none listed.

### Retarded, neutral, and advanced classes separate well-posed from ill-posed FDEs

**Remember:** Locating highest derivatives at present (retarded), past (neutral), or future (advanced) fixes well-posedness.

*Rules out counterexamples.* Rank \#7464. MSC 34K05 (General theory of functional-differential equations), 34K40. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A functional-differential equation is retarded if x′(t) depends only on past values x(s) (s ≤ t), neutral if it also depends on past derivatives x′(s) (s &lt; t), and advanced if it depends on future values x(s) (s &gt; t).

**Problem.** Retarded FDEs generate smooth, eventually compact forward semiflows on C(\[−τ, 0\]); neutral FDEs propagate initial corners forever without smoothing; and advanced FDEs are generally ill-posed as forward initial-value problems.

**How the definition helps.** Pinpointing where the highest derivative sits relative to the maximum time argument immediately determines whether integration smooths initial data or amplifies high frequencies into infinitely many unstable modes in Re λ → +∞ (our own). Mixed-type FDEs combine both retarded and advanced shifts and require boundary-value rather than Cauchy formulations (our own).

**Wikipedia:** [Functional differential equation](https://en.wikipedia.org/wiki/Functional_differential_equation). It says: “A functional differential equation is a differential equation with deviating argument. That is, a functional differential equation is an equation that contains a function and some of its derivatives evaluated at different argument values.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### The linear chain trick turns Erlang-distributed delays into finite ODEs

**Remember:** Replacing an Erlang delay integral with p transit variables turns a distributed DDE into an exact finite ODE chain.

*Makes the theorem clean to state or prove.* Rank \#8377. MSC 34K05 (General theory of functional-differential equations), 34K60. arXiv math.DS, q-bio.PE. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a distributed delay with Erlang/gamma kernel g<sub>p</sub>(s) = (a<sup>p</sup> / (p−1)!) s<sup>p−1</sup> e<sup>−as</sup>, the linear chain trick introduces auxiliary state variables y<sub>k</sub>(t) = ∫<sub>0</sub><sup>∞</sup> g<sub>k</sub>(s) x(t − s) ds for k = 1, …, p.

**Problem.** Differentiating each y<sub>k</sub> produces an exact closed (n + p)-dimensional ODE chain y<sub>1</sub>′ = a(x − y<sub>1</sub>), y<sub>k</sub>′ = a(y<sub>k−1</sub> − y<sub>k</sub>), reducing stability and bifurcation analysis of the infinite-dimensional distributed DDE to finite-dimensional ODEs.

**How the definition helps.** Because the Erlang kernels satisfy the exact first-order ladder identity g<sub>k</sub>′ = a(g<sub>k−1</sub> − g<sub>k</sub>), differentiating under the integral sign closes the system in p stages with zero approximation error (our own). Sending p → ∞ with fixed mean p/a approaches a discrete delay τ, illuminating how distributed delays destabilize (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “Introduce y(t)=∫−∞0x(t+τ)eλτdτ to get a system of ODEs ddtx(t)=f(t,x,y),ddty(t)=x−λy.”

**Sources:**

- N. MacDonald, Time Lags in Biological Models (1978)

### Lambert W branches give every characteristic root of scalar linear DDEs

**Remember:** Inverting w e<sup>w</sup> = z gives every root of λ = a e<sup>−λτ</sup> as W<sub>k</sub>(aτ)/τ, with principal branch W<sub>0</sub> always rightmost.

*True by definition.* Rank \#8400. MSC 34K06 (Linear functional-differential equations), 34K20. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The multivalued Lambert W function has branches W<sub>k</sub>(z) (k ∈ ℤ) solving W<sub>k</sub>(z) e<sup>W<sub>k</sub>(z)</sup> = z; for x′(t) = a x(t) + b x(t − τ), substituting w = (λ − a)τ yields every characteristic root explicitly as λ<sub>k</sub> = a + (1/τ) W<sub>k</sub>(bτ e<sup>−aτ</sup>).

**Problem.** For real parameters, the principal branch W<sub>0</sub> always maximizes Re λ<sub>k</sub> among all infinitely many roots, proving immediately that x′(t) = −a x(t − τ) (a &gt; 0) is asymptotically stable iff aτ &lt; π/2 and non-oscillatory iff aτ ≤ 1/e.

**How the definition helps.** Absorbing the transcendental product λ e<sup>λτ</sup> into a canonical inverse function replaces root-finding heuristics with exact branch ordering Re W<sub>0</sub>(x) ≥ Re W<sub>k</sub>(x) (our own). Extending the Lambert W approach to matrix systems requires care when A<sub>0</sub> and A<sub>1</sub> fail to commute (our own).

**Wikipedia:** [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function). It says: “For each integer k there is one branch, denoted by Wk(z), which is a complex-valued function of one complex argument. W0 is known as the principal branch.”

**Sources:**

- S. Yi, P. W. Nelson, and A. G. Ulsoy, Time-Delay Systems: Analysis and Control Using the Lambert W Function (2010)

### Padé approximants replace pure time delays with rational ODE surrogates

**Remember:** Diagonal \[m/m\] Padé approximants of e<sup>−τs</sup> preserve unit gain \|R(iω)\| = 1 and turn linear DDEs into finite ODEs.

*Makes the theorem clean to state or prove.* Rank \#11703. MSC 34K07 (Theoretical approximation of solutions to functional-differential equations), 34K35, 41A21. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The \[m/n\] Padé approximant to the delay transfer operator e<sup>−τs</sup> is the unique degree-(m, n) rational function P<sub>m</sub>(τs)/Q<sub>n</sub>(τs) matching the Taylor series of e<sup>−τs</sup> through order m + n at s = 0.

**Problem.** Diagonal Padé approximants \[m/m\] are all-pass (\|P<sub>m</sub>(iωτ)/Q<sub>m</sub>(iωτ)\| = 1 for all real ω) and Hurwitz-stable, approximating low-frequency delay dynamics by an m-dimensional ODE with optimal order 2m.

**How the definition helps.** Matching the first 2m derivatives at s = 0 gives maximal low-frequency phase fidelity while the symmetry P<sub>m</sub>(−z) = Q<sub>m</sub>(z) guarantees exact all-pass magnitude preservation along the imaginary axis (our own). All-pass rational surrogates introduce non-minimum-phase right-half-plane zeros that mimic delay phase lag (our own).

**Wikipedia:** [Padé approximant](https://en.wikipedia.org/wiki/Pad%C3%A9_approximant). It says: “In mathematics, a Padé approximant is the "best" approximation of a function near a specific point by a rational function of given order.”

**Sources:**

- J. R. Partington, Some frequency-domain approaches to the model reduction of delay systems (2004)

### Constant-history equilibria collapse FDE fixed points to finite algebra

**Remember:** Identifying autonomous DDE equilibria with constant histories φ ≡ x\* collapses fixed points to ODE algebra f(x\*)=0.

*True by definition.* Rank \#12105. MSC 34K21 (Stationary solutions of functional-differential equations), 34K05. arXiv math.DS, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A stationary solution (equilibrium) of an autonomous FDE x′(t) = f(x<sub>t</sub>) is a constant function x(t) ≡ x\* ∈ ℝⁿ, corresponding to the constant history φ(s) ≡ x\* on \[−τ, 0\] satisfying f(x\*) = 0.

**Problem.** Adding any constant or distributed time delay leaves the exact set of equilibria of an autonomous system completely unchanged, isolating delay effects purely in stability, eigenvalues, and bifurcations around those fixed points.

**How the definition helps.** Because a constant history satisfies x(t − τ) = x(t) = x\*, every delay argument collapses to the single vector x\* in ℝⁿ, making stationary-solution counting finite-dimensional even on C(\[−τ, 0\]) (our own). Stability of x\*, however, still requires the full infinite-dimensional characteristic quasipolynomial (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “They belong to the class of systems with a functional state, i.e. partial differential equations (PDEs) which are infinite dimensional, as opposed to ordinary differential equations (ODEs) having a finite dimensional state vector.”

**Sources:**

- H. Smith, An Introduction to Delay Differential Equations with Applications to the Life Sciences (2011)

### Ladder operators algebraize the harmonic oscillator spectrum completely

**Remember:** Factoring −d²/dx² + x² as a†a + 1 with \[a, a†\] = 2 generates every Hermite eigenvalue 2n + 1 algebraically.

*True by definition.* Rank \#2143. MSC 34L40 (Particular ordinary differential operators (Dirac, one-dimensional Schrödinger, etc.)), 81Q05. arXiv math.SP, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For the 1D harmonic oscillator H = −d²/dx² + x², the annihilation and creation operators are a = d/dx + x and a† = −d/dx + x, satisfying H = a† a + 1 and the canonical commutator \[a, a†\] = 2.

**Problem.** Because a† a ≥ 0, the ground state obeys the first-order equation a ψ<sub>0</sub> = 0 (giving the Gaussian e<sup>−x²/2</sup>), and repeated application of a† generates a complete orthonormal basis of Hermite eigenfunctions with exact eigenvalues 2n + 1.

**How the definition helps.** The commutator identity H a† = a†(H + 2) turns eigenvalue finding into stepping up by 2 from the first-order kernel of a, completely bypassing power-series recursion for Hermite polynomials (our own). Showing completeness of the Hermite basis in L²(ℝ) still uses analyticity of the Fourier transform (our own).

**Wikipedia:** [Ladder operator](https://en.wikipedia.org/wiki/Ladder_operator). It says: “In linear algebra (and its application to quantum mechanics), a raising or lowering operator (collectively known as ladder operators) is an operator that increases or decreases the eigenvalue of another operator.”

**Sources:**

- P. A. M. Dirac, The Principles of Quantum Mechanics (1930)

### The Liouville transform puts regular Sturm–Liouville ODEs in Schrödinger form

**Remember:** Setting ξ = ∫ √(w/p) dx and v = (pw)<sup>1/4</sup>u turns any Sturm–Liouville ODE into −v″ + qv = λv for Weyl asymptotics.

*Makes the theorem clean to state or prove.* Rank \#3760. MSC 34L20 (Asymptotic distribution of eigenvalues, asymptotic theory of eigenfunctions for ordinary differential operators), 34B24. arXiv math.SP, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a regular Sturm–Liouville equation −(p u′)′ + r u = λ w u with smooth p, w &gt; 0, the Liouville transformation sets ξ(x) = ∫<sub>a</sub><sup>x</sup> √(w(t)/p(t)) dt and v(ξ) = (p(x)w(x))<sup>1/4</sup> u(x).

**Problem.** The transformed equation takes canonical Schrödinger form −v″ + q(ξ)v = λv on \[0, L\] with L = ∫<sub>a</sub><sup>b</sup> √(w/p) dx, making Weyl's sharp asymptotics √λ<sub>n</sub> = nπ/L + (1/(2nπ)) ∫<sub>0</sub><sup>L</sup> q + O(1/n²) immediate.

**How the definition helps.** Choosing the travel-time coordinate ξ normalizes the leading coefficient and weight simultaneously to 1, while the (pw)<sup>1/4</sup> gauge kills the first-derivative term so high-energy solutions behave like pure sines and cosines (our own). The O(1/n²) remainder follows from Picard iteration on the Volterra integral equation for sin(√λ ξ) (our own).

**Wikipedia:** [Spectral theory of ordinary differential equations](https://en.wikipedia.org/wiki/Spectral_theory_of_ordinary_differential_equations). It says: “For x0 in (a, b), define the Liouville transformation ψ by”

**Sources:**

- J. Pöschel and E. Trubowitz, Inverse Spectral Theory (1987)

### Global spectral collocation achieves exponential eigenvalue accuracy

**Remember:** Differentiating global Chebyshev interpolants at clustered nodes yields exponential convergence for ODE spectra.

*Makes the theorem clean to state or prove.* Rank \#11089. MSC 34L16 (Numerical approximation of eigenvalues and of other parts of the spectrum of ordinary differential operators), 65L15. arXiv math.NA, math.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A spectral collocation method represents eigenfunctions as degree-N global polynomials (such as Chebyshev expansions) and enforces L u<sub>N</sub> = λ u<sub>N</sub> at Chebyshev–Lobatto nodes x<sub>j</sub> = cos(jπ/N), turning L into a dense N × N differentiation matrix.

**Problem.** For analytic Sturm–Liouville coefficients, spectral collocation eigenvalues converge geometrically (O(ρ<sup>−N</sup>)) to the exact spectrum, beating fixed-order finite differences by orders of magnitude.

**How the definition helps.** Clustering nodes near the endpoints eliminates Runge's instability and makes polynomial interpolation match the analyticity ellipse of smooth eigenfunctions (our own). Controlling non-normal differentiation-matrix rounding error relies on boundary-bordering or tau formulations (our own).

**Wikipedia:** [Spectral method](https://en.wikipedia.org/wiki/Spectral_method). It says: “Partially for this reason, spectral methods have excellent error properties, with the so-called "exponential convergence" being the fastest possible, when the solution is smooth.”

**Sources:**

- L. N. Trefethen, Spectral Methods in MATLAB (2000)

### Residual Rayleigh–Kato bounds trap an eigenvalue near any trial vector

**Remember:** Any unit trial vector u traps an eigenvalue of self-adjoint L within ‖(L − R(u))u‖ of its Rayleigh quotient R(u).

*True by definition.* Rank \#11714. MSC 34L15 (Eigenvalues, estimation of eigenvalues, upper and lower bounds of ordinary differential operators), 47A75. arXiv math.SP, math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a self-adjoint differential operator L and unit vector u ∈ D(L), the Rayleigh quotient is μ = ⟨Lu, u⟩ and the residual norm is r = ‖(L − μ)u‖, measuring how closely u satisfies the eigenvalue equation.

**Problem.** Krylov–Bogoliubov's enclosure guarantees dist(μ, σ(L)) ≤ r, while Temple's inequality tightens the lower bound to μ − r²/(λ<sub>2</sub> − μ) whenever μ lies strictly below the next eigenvalue λ<sub>2</sub>.

**How the definition helps.** Because ‖(L − μ)⁻¹‖ = 1/dist(μ, σ(L)) for self-adjoint operators, writing 1 = ‖u‖ ≤ ‖(L − μ)⁻¹‖·‖(L − μ)u‖ proves the enclosure in one line (our own). Temple's sharper quadratic O(r²) error uses positivity of (L − λ<sub>1</sub>)(L − λ<sub>2</sub>) ≥ 0 on D(L) (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “In mathematics, the Rayleigh quotient () for a given complex Hermitian matrix M and nonzero vector x is defined as R(M,x)=x∗Mxx∗x.”

**Sources:**

- T. Kato, On the upper and lower bounds of eigenvalues (1949)

### Distinguishing movable from fixed singularities isolates nonlinear blow-up

**Remember:** Separating fixed coefficient poles from movable initial-data singularities splits linear from nonlinear ODEs.

*Makes the theorem clean to state or prove.* Rank \#6575. MSC 34M04 (Nonlinear ordinary differential equations and systems in the complex domain), 34M55. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A singularity of a complex ODE solution is fixed if its location is determined solely by the singularities of the equation's coefficients, and movable if its position varies continuously with the initial condition.

**Problem.** Linear complex ODEs have zero movable singularities—every solution extends analytically along any path avoiding coefficient poles—whereas nonlinear ODEs like y′ = y² develop movable poles or branch points at arbitrary initial-data-dependent locations.

**How the definition helps.** Isolating movable singularities turns global single-valuedness into a local test near an arbitrary point z<sub>0</sub> rather than tracking global coefficient poles (our own). Classifying equations whose movable singularities are all poles leads directly to Riccati, elliptic, and Painlevé equations (our own).

**Wikipedia:** [Movable singularity](https://en.wikipedia.org/wiki/Movable_singularity). It says: “A singular point is said to be movable if its location depends on the particular solution we have chosen, rather than being fixed by the equation itself.”

**Sources:**

- E. Hille, Ordinary Differential Equations in the Complex Domain (1976)

### Growth order and type classify every entire solution of polynomial ODEs

**Remember:** Growth order ρ = limsup (log log M(r))/log r lets polynomial ODE degrees dictate every possible solution order.

*True by definition.* Rank \#10482. MSC 34M10 (Oscillation, growth of solutions to ordinary differential equations in the complex domain), 34M05. arXiv math.CA, math.CV. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The growth order of an entire function f with maximum modulus M(r) = max<sub>\|z\|=r</sub> \|f(z)\| is ρ(f) = limsup<sub>r→∞</sub> (log log M(r)) / log r, and its type for finite positive order is τ(f) = limsup<sub>r→∞</sub> (log M(r)) / r<sup>ρ</sup>.

**Problem.** Every solution of a homogeneous linear ODE with polynomial coefficients is an entire function of finite rational order ρ ∈ ℚ<sub>≥0</sub>, whereas any transcendental entire coefficient forces infinitely many solutions to have infinite order.

**How the definition helps.** Log-log scaling strips away polynomial factors so the exponential growth rate e<sup>τ r<sup>ρ</sup></sup> matches directly against the leading degree ratios of the coefficients A<sub>j</sub>(z) (our own). Frei's theorem for transcendental coefficients contrasts the maximal growth term using Nevanlinna's lemma (our own).

**Wikipedia:** [Entire function](https://en.wikipedia.org/wiki/Entire_function). It says: “In complex analysis, an entire function, also called an integral function, is a complex-valued function that is holomorphic on the whole complex plane.”

**Sources:**

- I. Laine, Nevanlinna Theory and Complex Differential Equations (1993)

### The Hilger delta derivative unifies derivatives and forward differences

**Remember:** Linearizing f(σ(t)) − f(s) around σ(t) − s gives f′ on ℝ and Δf on ℤ with one product rule.

*True by definition.* Rank \#7497. MSC 34N05 (Dynamic equations on time scales or measure chains), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f : 𝕋 → ℝ has Hilger delta derivative f<sup>Δ</sup>(t) if for every ε &gt; 0 there is a neighborhood U of t in 𝕋 such that \|f(σ(t)) − f(s) − f<sup>Δ</sup>(t)(σ(t) − s)\| ≤ ε\|σ(t) − s\| for all s ∈ U.

**Problem.** The delta derivative satisfies (fg)<sup>Δ</sup> = f<sup>Δ</sup> g + f<sup>σ</sup> g<sup>Δ</sup> on every time scale, collapsing to the ordinary derivative on ℝ and the forward difference f(t + 1) − f(t) on ℤ.

**How the definition helps.** Centering the linear approximation at σ(t) rather than t avoids dividing by zero at right-dense points while forcing f<sup>Δ</sup>(t) = (f(σ(t)) − f(t))/μ(t) automatically at right-scattered points (our own). The extra shift factor f<sup>σ</sup> = f ∘ σ in the product rule is the exact price of unifying both cases (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “It gives a new definition of a derivative such that if one differentiates a function defined on the real numbers then the definition is equivalent to standard differentiation, but if one uses a function defined on the integers then it is equivalent to the forward difference operator.”

**Sources:**

- S. Hilger, Analysis on measure chains — a unified approach to continuous and discrete calculus (1990)

### Positively regressive weights extend Grönwall's bound to time scales

**Remember:** Requiring 1 + μ(t)p(t) &gt; 0 keeps e<sub>p</sub>(t, t<sub>0</sub>) strictly positive, so Grönwall's bound works on every time scale.

*Rules out counterexamples. Confidence: medium.* Rank \#12339. MSC 34N05 (Dynamic equations on time scales or measure chains), 34A40, 26D10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A function p : 𝕋 → ℝ is positively regressive (p ∈ R<sup>+</sup>) if 1 + μ(t)p(t) &gt; 0 for every t ∈ 𝕋<sup>κ</sup>, ensuring that its time-scale exponential e<sub>p</sub>(t, t<sub>0</sub>) remains strictly positive everywhere.

**Problem.** If y(t) ≤ α + ∫<sub>t<sub>0</sub></sub><sup>t</sup> p(s)y(s) Δs with rd-continuous p ≥ 0 (hence p ∈ R<sup>+</sup>), then y(t) ≤ α e<sub>p</sub>(t, t<sub>0</sub>) for all t ≥ t<sub>0</sub> on any time scale 𝕋.

**How the definition helps.** Positive regressivity prevents sign flips across discrete gaps, so multiplying by the positive integrating factor e<sub>⊖p</sub>(t, t<sub>0</sub>) preserves the inequality sign just as in the continuous proof (our own). Without 1 + μp &gt; 0, discrete steps can oscillate in sign and break comparison arguments (our own).

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “Grönwall's inequality (also called Grönwall's lemma or the Grönwall–Bellman inequality) allows one to bound a function that is known to satisfy a certain differential or integral inequality by the solution of the corresponding differential or integral equation.”

**Sources:**

- M. Bohner and A. Peterson, Dynamic Equations on Time Scales (2001)

### Right-dense continuity guarantees delta antiderivatives on time scales

**Remember:** Continuity at right-dense points plus finite left limits guarantees every rd-continuous f has an integral.

*Rules out counterexamples.* Rank \#12756. MSC 34N05 (Dynamic equations on time scales or measure chains), 26A42. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function f : 𝕋 → ℝ is rd-continuous if it is continuous at every right-dense point of 𝕋 and has a finite left-sided limit at every left-dense point.

**Problem.** Every rd-continuous function on a time scale possesses a delta antiderivative, and every linear dynamic equation with rd-continuous regressive coefficients has a unique global solution.

**How the definition helps.** Ordinary continuity is too strong because f<sup>σ</sup> = f ∘ σ can jump at left-dense, right-scattered points even when f is continuous; rd-continuity is the smallest class closed under f ↦ f<sup>σ</sup> and still integrable (our own). Existence of antiderivatives uses the Lebesgue–Stieltjes representation on closed subsets of ℝ (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “A time scale is said to be right-continuous at point t if it is right dense at point t. Similarly, a time scale is said to be left-continuous at point t if it is left dense at point t.”

**Sources:**

- M. Bohner and A. Peterson, Dynamic Equations on Time Scales (2001)

### Commutator Lax evolution L′ = \[P, L\] preserves eigenvalues as invariants

**Remember:** Rewriting an ODE as L′ = \[P, L\] evolves L by similarity U L(0) U<sup>-1</sup>, making all eigenvalues exact invariants.

*True by definition.* Rank \#1038. MSC 34A34 (Nonlinear ordinary differential equations and systems), 37J35. arXiv math.DS, nlin.SI. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lax pair for a nonlinear differential system consists of two time-dependent matrices or operators L(t) and P(t) whose compatibility condition is the commutator equation dL/dt = \[P, L\] = PL − LP.

**Problem.** Whenever a nonlinear ODE system admits a Lax pair, the spectrum of L(t) is constant in time, supplying a full family of conserved traces tr(L<sup>k</sup>) and spectral invariants.

**How the definition helps.** Solving U′ = P(t)U with U(0) = I yields d(U<sup>-1</sup> L U)/dt = U<sup>-1</sup>(L′ − \[P, L\])U = 0, so L(t) = U(t)L(0)U(t)<sup>-1</sup> stays similar to L(0) for all time. The hard work is discovering the Lax pair for a given nonlinear system and checking involution of the invariants (our own).

**Wikipedia:** [Lax pair](https://en.wikipedia.org/wiki/Lax_pair). It says: “It can then be shown that the eigenvalues and more generally the spectrum of L are independent of t.”

**Sources:**

- P. D. Lax, Integrals of nonlinear equations of evolution and solitary waves (1968)

### Floquet normal form reduces periodic linear systems to constant matrices

**Remember:** Factoring Φ(t) = P(t)exp(tB) with T-periodic P(t) turns any T-periodic linear ODE into constant B.

*True by definition.* Rank \#1356. MSC 34A30 (Linear ordinary differential equations and systems), 34C25. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For x′ = A(t)x with continuous T-periodic A, let Φ(t) carry initial values at time zero to their values at time t. A Floquet normal form is a factorization Φ(t) = P(t)exp(tB), with B a constant complex matrix and P(t) invertible and T-periodic.

**Problem.** Every linear system x′ = A(t)x with continuous T-periodic A has a Floquet normal form.

**How the definition helps.** Choose a constant complex matrix B with exp(TB) = Φ(T), and set P(t) = Φ(t)exp(−tB), which divides out the growth that whole periods produce. Periodicity of A and uniqueness give Φ(t + T) = Φ(t)Φ(T), and exp(−(t + T)B) = Φ(T)⁻¹exp(−tB), so P(t + T) = P(t) (our own proof). A logarithm B exists because Φ(T) is invertible, by the matrix logarithm theorem over the complex numbers.

**Paper or page:** [ProofWiki](https://proofwiki.org/wiki/Floquet's_Theorem). It says: “\\Phi(t) = P(t)e<sup>Bt</sup>”

**Sources:**

- [Gaston Floquet (1883), Sur les équations différentielles linéaires à coefficients périodiques](https://doi.org/10.24033/asens.220)

### Carathéodory solutions handle discontinuous time-dependent equations

**Remember:** Requiring only absolute continuity and y′ = f(t, y) a.e. lets measurable-in-t ODEs have solutions.

*Makes the theorem clean to state or prove.* Rank \#9138. MSC 34A36 (Discontinuous ordinary differential equations), 34A12. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Carathéodory solution, or solution in the extended sense, of y′ = f(t, y) is an absolutely continuous y that satisfies the equation almost everywhere. Absolutely continuous means that y is the Lebesgue integral of its own derivative. So y(t) is y(t₀) plus the integral of f(s, y(s)) from t₀ to t, which allows f to jump in t.

**Problem.** Carathéodory’s theorem: let f be continuous in y, measurable in t, and bounded near (t₀, y₀) by an integrable function of t. Then y′ = f(t, y) with y(t₀) = y₀ has a Carathéodory solution near t₀.

**How the definition helps.** The definition turns the problem into the integral equation y(t) = y₀ + ∫f(s, y(s)) ds, which needs f only measurable in t. The integrable bound makes approximate solutions equicontinuous, so the Arzelà–Ascoli theorem gives a uniformly convergent subsequence (our own). Continuity of f in y and dominated convergence carry the integral equation to the limit (our own). For the Heaviside step H, y = max(t, 0) satisfies y′ = H(t) away from zero and is absolutely continuous (our own).

**Wikipedia:** [Carathéodory's existence theorem](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_existence_theorem). It says: “This suggests that the idea of a solution be extended to allow for solutions that are not everywhere differentiable, thus motivating the following definition.”

**Sources:** none listed.

### Pairwise commuting matrices simplify linear evolution to exp(∫ A ds)

**Remember:** When A(s)A(t) = A(t)A(s) for all s, t, matrix exponentials differentiate cleanly so x(t) = exp(∫<sub>0</sub><sup>t</sup> A(s) ds) x<sub>0</sub>.

*Rules out counterexamples.* Rank \#9164. MSC 34A30 (Linear ordinary differential equations and systems). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The coefficient matrices of x′ = A(t)x commute pairwise if A(s)A(t) = A(t)A(s) for all s and t.

**Problem.** If the coefficient matrices A(t) are continuous and commute pairwise, the solution of x′ = A(t)x with x(0) = x₀ is exp(∫₀ᵗ A(s) ds)x₀.

**How the definition helps.** Pairwise commuting makes A(t) commute with ∫₀ᵗ A, so exp(∫₀ᵗ A) has derivative A(t) times itself and starts at the identity (our own). For a counterexample, let E have the single nonzero entry E₁₂ = 1 (our own). Let A(t) be a smooth pulse of integral one times E, followed by a disjoint such pulse times the transpose of E (our own). The evolution then has diagonal entries 1 and 2, but the exponential of the integral has equal diagonal entries.

**Wikipedia:** [Magnus expansion](https://en.wikipedia.org/wiki/Magnus_expansion). It says: “In the general case, however, the expression above is no longer the solution of the problem.”

**Sources:**

- [Wilhelm Magnus (1954), On the exponential solution of differential equations for a linear operator](https://doi.org/10.1002/cpa.3160070404)

### Peano–Baker ordered integrals solve time-varying linear systems

**Remember:** Iterating X(t) = I + ∫₀ᵗ A(s)X(s) ds builds a time-ordered series that converges uniformly for all A(t).

*True by definition.* Rank \#11250. MSC 34A30 (Linear ordinary differential equations and systems), 34A25, 45F05. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Peano–Baker series for x′ = A(t)x starts with the identity matrix. Each next term is the integral from zero to t of A(s) times the previous term at s. Its partial sums are the Picard iterates of X(t) = I + ∫₀ᵗ A(s)X(s) ds, with the factors kept in time order.

**Problem.** If A is continuous on \[0,T\], the series converges there to the matrix taking each initial value to its value at t.

**How the definition helps.** Each term is the next Picard step, so the sum solves the integral equation for the evolution matrix. In our own account, the nth term is at most (Kt)ⁿ/n! with K the maximum of ‖A‖, so the series converges uniformly on \[0,T\]. Integration then commutes with summation, and uniqueness identifies the sum with the evolution matrix.

**nLab:** [iterated integral](https://ncatlab.org/nlab/show/iterated+integral). It says: “Iterated integrals include nested integration of differential forms of the kind as it appears in the formulation of parallel transport”

**Wikipedia:** [State-transition matrix](https://en.wikipedia.org/wiki/State-transition_matrix). It says: “The most general transition matrix is given by a product integral, referred to as the Peano–Baker series:”

**Sources:**

- [Michael Baake and Ulrike Schlägel (2011), The Peano-Baker series](https://doi.org/10.1134/S0081543811080098)

### Viability tangent-cone tests certify state-constrained differential inclusions

**Remember:** A closed set K is viable for x′ ∈ F(x) iff F(x) meets the Bouligand tangent cone of K at every boundary point.

*Rules out counterexamples.* Rank \#11261. MSC 34A60 (Ordinary differential inclusions), 34A36, 34G25. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A closed constraint set K is viable for a differential inclusion x′ ∈ F(x) if from every initial state in K there exists at least one solution remaining in K for all forward time, tested by F(x) ∩ T<sub>K</sub>(x) ≠ ∅ with the contingent tangent cone T<sub>K</sub>(x).

**Problem.** Aubin's viability theorem proves that for an upper hemicontinuous map F with nonempty compact convex values, K is viable if and only if F(x) intersects the contingent cone T<sub>K</sub>(x) at every x ∈ K.

**How the definition helps.** Requiring at least one admissible velocity to point into the contingent cone lets polygonal Euler approximations stay arbitrarily close to K, and compactness of trajectories extracts a viable limit. The hard work is showing convex-valued upper hemicontinuity closes weak derivatives of limits (our own).

**Wikipedia:** [Viability theory](https://en.wikipedia.org/wiki/Viability_theory). It says: “Viability theory is an area of mathematics that studies the evolution of dynamical systems under constraints on the system state.”

**Sources:**

- J.-P. Aubin, Viability Theory (1991)

### Carleman lifting embeds polynomial ODEs into infinite linear systems

**Remember:** Promoting all state monomials x<sup>α</sup> to coordinates embeds a polynomial ODE into an infinite linear system.

*Makes the theorem clean to state or prove.* Rank \#11816. MSC 34A45 (Theoretical approximation of solutions to ordinary differential equations), 34A34. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Carleman linearization replaces a finite-dimensional polynomial ODE x′ = P(x) by an infinite linear system y′ = A y for the stacked vector y of all monomials x<sup>α</sup> in the state variables.

**Problem.** Finite-order Carleman truncations approximate nonlinear solutions by linear matrix exponentials, converging exponentially on intervals where the dissipative linear part dominates the nonlinearity.

**How the definition helps.** By the product rule, the derivative of any monomial is a linear combination of monomials of bounded higher degree, trading finite-dimensional nonlinearity for infinite-dimensional linearity. The hard work lies in bounding truncation error as the monomial degree N → ∞ (our own).

**Wikipedia:** [Carleman linearization](https://en.wikipedia.org/wiki/Carleman_linearization). It says: “Carleman linearization (also called Carleman embedding) is a method that formally represents a finite-dimensional nonlinear system of ordinary differential equations as an infinite-dimensional linear system.”

**Sources:**

- K. Kowalski and W.-H. Steeb, Nonlinear Dynamical Systems and Carleman Linearization (1991)

### Osgood moduli give sharp uniqueness beyond Lipschitz bounds

**Remember:** If ‖f(t,x) − f(t,y)‖ ≤ μ(‖x − y‖) with ∫₀<sup>ε</sup> 1/μ = ∞, separating from zero takes infinite time.

*Rules out counterexamples.* Rank \#12430. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations). arXiv math.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An Osgood modulus μ is a continuous nondecreasing function on \[0,∞) that is zero only at zero. Its reciprocal 1/μ must have infinite integral over (0,ε) for every ε &gt; 0. A field f has the Osgood bound μ if ‖f(t,x) − f(t,y)‖ ≤ μ(‖x − y‖) for all times t and states x, y.

**Problem.** Let f be continuous with an Osgood bound. Then two solutions of x′ = f(t,x) with the same initial state agree forward wherever both exist.

**How the definition helps.** By the Osgood bound, the separation of two solutions grows at rate at most μ of the separation. Growing from zero separation then takes time at least the integral of 1/μ, which is infinite (our own proof). Osgood’s lemma makes this precise. For x′ = √\|x\| the integral is finite: a solution can wait at zero until time T, then follow (t − T)²/4 (our own).

**Wikipedia:** [Peano existence theorem](https://en.wikipedia.org/wiki/Peano_existence_theorem). It says: “The solution need not be unique”

**Paper or page:** [Lagrangian aspects of Yudovich theory for 2D Euler](https://arxiv.org/abs/2509.21121v1). It says: “and if c = 0, then ρ = 0.”

**Sources:** none listed.

### Gauge-integral generalized ODEs unify impulses and wild forcing

**Remember:** Gauge-dependent Kurzweil–Henstock integrals unify ODEs with jumps, measures, and wild oscillatory forcing.

*Makes the theorem clean to state or prove.* Rank \#12441. MSC 34A06 (Generalized ordinary differential equations (measure-differential equations, set-valued differential equations, etc.)), 34A12. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A generalized ODE dx/dτ = DF(x, t) defines a solution x on \[a, b\] by x(s<sub>2</sub>) − x(s<sub>1</sub>) = ∫<sub>s<sub>1</sub></sub><sup>s<sub>2</sub></sup> DF(x(τ), t) using the Henstock–Kurzweil gauge integral, where partition mesh sizes vary pointwise via a gauge function δ(t) &gt; 0.

**Problem.** Classical ODEs with Carathéodory forcing, impulsive ODEs, and measure-differential equations all embed as special cases of Kurzweil generalized ODEs, where continuous dependence holds even under highly oscillatory perturbations.

**How the definition helps.** By allowing the integration gauge to tighten near singularities or jumps, the integral formulation absorbs Dirac impulses and non-absolutely integrable oscillations without differentiating discontinuous paths. The hard work moves into bounded-variation estimates for Kurzweil–Stieltjes integrals (our own).

**Wikipedia:** [Henstock–Kurzweil integral](https://en.wikipedia.org/wiki/Henstock%E2%80%93Kurzweil_integral). It says: “It is a generalization of the Riemann integral, and in some situations is more general than the Lebesgue integral.”

**Sources:**

- Š. Schwabik, Generalized Ordinary Differential Equations (1992)

### Hybrid automata couple continuous ODE modes with discrete resets

**Remember:** Pairing a discrete state graph with per-mode ODEs, guards, and resets makes hybrid safety and Zeno limits crisp.

*Makes the theorem clean to state or prove.* Rank \#12452. MSC 34A38 (Hybrid systems of ordinary differential equations), 34A37. arXiv math.DS, cs.SY. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A hybrid automaton augments a finite-state machine with continuous variables evolving by a mode-dependent ODE x′ = f<sub>q</sub>(x) inside an invariant domain, together with transition guards and reset maps when discrete modes switch.

**Problem.** Well-posedness, safety invariants, and non-Zeno execution criteria for systems mixing continuous physics and discrete logic become precise theorems over hybrid time domains.

**How the definition helps.** Separating continuous flow time from discrete jump counts onto a hybrid time domain prevents infinite-speed switching paradoxes and lets Lyapunov or barrier certificates combine continuous decrease with discrete non-increase. The hard work is detecting Zeno accumulation and undecidable reachability (our own).

**Wikipedia:** [Hybrid automaton](https://en.wikipedia.org/wiki/Hybrid_automaton). It says: “A hybrid automaton is a finite-state machine with a finite set of continuous variables whose values are described by a set of ordinary differential equations.”

**Sources:**

- R. Goebel, R. G. Sanfelice, and A. R. Teel, Hybrid Dynamical Systems (2012)

### Exterior products and additive compounds linearize k-volume evolution

**Remember:** Wedge products x₁ ∧ … ∧ x<sub>k</sub> evolve linearly under the kth additive compound of A, tracking k-volumes.

*True by definition.* Rank \#12654. MSC 34A30 (Linear ordinary differential equations and systems), 15A75. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The exterior product x₁ ∧ … ∧ x<sub>k</sub> of k vectors records the oriented parallelepiped they span, and its norm is that k-dimensional volume. The kth additive compound of A acts on it by the product rule: apply A to each factor in turn and add the results.

**Problem.** For a continuous real matrix A(t), the exterior product of k solutions of x′ = A(t)x solves the linear equation with the kth additive compound. Its Euclidean norm equals the volume of the parallelepiped spanned by the solutions.

**How the definition helps.** Differentiating x₁ ∧ … ∧ x<sub>k</sub> one factor at a time replaces each x<sub>i</sub> by A(t)x<sub>i</sub>, which is exactly the additive compound (our own proof). The squared norm of the product is the Gram determinant, which is the squared volume.

**Paper or page:** [Compound matrices in systems and control theory](https://arxiv.org/abs/2103.15097v1). It says: “\\frac{d}{dt} \\Phi<sup>(k)</sup>(t)=A<sup>\[k\]</sup>(t) \\Phi<sup>(k)</sup>(t)”

**Sources:**

- [Eyal Bar-Shalom, Michael Margaliot (2021), Compound matrices in systems and control theory](https://arxiv.org/abs/2103.15097v1)

### Level-cut inclusions turn fuzzy ODEs into convex set-valued flows

**Remember:** Interpreting a fuzzy ODE via its α-level cuts reduces fuzzy evolution to compact convex differential inclusions.

*Makes the theorem clean to state or prove.* Rank \#13348. MSC 34A07 (Fuzzy ordinary differential equations), 34A60. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy differential equation dx(t)/dt = F(t, x(t), α) for α ∈ \[0, 1\] interprets a fuzzy-valued trajectory via its family of nested compact convex α-level sets, evolving as a parameterized family of differential inclusions.

**Problem.** Under upper hemicontinuity and compact convex level sets, existence and reachable-set monotonicity for fuzzy initial-value problems follow directly from standard differential-inclusion theory without requiring fuzzy subtraction.

**How the definition helps.** Stratifying a fuzzy state into crisp α-level sets avoids the non-existence of Hukuhara differences when uncertainty shrinks, letting classical convex-inclusion theorems apply level by level. The hard work is verifying that the stacked α-level solutions reassemble into a valid fuzzy set (our own).

**Wikipedia:** [Fuzzy differential equation](https://en.wikipedia.org/wiki/Fuzzy_differential_equation). It says: “Fuzzy differential equation are general concept of ordinary differential equation in mathematics defined as differential inclusion for non-uniform upper hemicontinuity convex set with compactness in fuzzy set.”

**Sources:**

- V. Lakshmikantham and R. N. Mohapatra, Theory of Fuzzy Differential Equations and Inclusions (2003)

### Subtracting the base value makes continuous Caputo derivatives compose

**Remember:** Shifting f to f − f(a) inside the fractional derivative restores composition for continuous Caputo orders.

*Rules out counterexamples.* Rank \#13403. MSC 34A08 (Fractional ordinary differential equations), 26A33. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For order α in (0,1), the Caputo derivative of f on \[a,b\] is the Riemann–Liouville derivative of f − f(a). That is, integrate f − f(a) against (t − s)⁻ᵅ/Γ(1 − α) from a to t, then differentiate in t. The function is continuously Caputo differentiable if this derivative extends continuously to a.

**Problem.** Let a continuous function have a continuous Caputo derivative of order α. For 0 &lt; β &lt; α &lt; 1, applying orders β then α − β gives order α.

**How the definition helps.** Because f(a) was removed, fractional integration of the order-α derivative gives back f − f(a) (our own). So the order-β derivative is the order-(α − β) integral of a continuous function, which vanishes at a, and the next Caputo derivative undoes it (our own). For f(t) = tᵝ on \[0,1\], the composition is zero while the order-α derivative diverges at zero (our own).

**Paper or page:** [Semigroup property of fractional differential operators and its applications](https://arxiv.org/abs/2107.08914v1). It says: “Moreover, ᶜDₐ⁽ᵅ⁻ᵝ⁾f₁ = ᶜDₐᵅf”

**Sources:**

- [Semigroup property of fractional differential operators and its applications, Proposition 7](https://arxiv.org/abs/2107.08914v1)

### Leray–Schauder degree turns homotopy a priori bounds into BVP solutions

**Remember:** Homotopy invariance of Leray–Schauder degree for I − C turns boundary a priori bounds into BVP existence.

*Makes the theorem clean to state or prove.* Rank \#2339. MSC 34B15 (Nonlinear boundary value problems for ordinary differential equations), 47H11. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Leray–Schauder degree assigns an integer deg(I − C, Ω, 0) to compact perturbations of the identity on a bounded open Banach-space domain Ω whenever 0 ∉ (I − C)(∂Ω), extending Brouwer degree to infinite dimensions.

**Problem.** If a homotopy H(u, λ) = u − C(u, λ) connects a nonlinear BVP to a solvable model with nonzero degree and keeps all solutions strictly inside Ω, then the nonlinear BVP has at least one solution in Ω.

**How the definition helps.** Approximating the compact map C by finite-rank maps keeps Brouwer degree stable and homotopy-invariant, so a priori bounds on ∂Ω alone force the degree to remain nonzero at λ = 1. The hard work is proving the uniform a priori bound along the homotopy (our own).

**Wikipedia:** [Leray–Schauder degree](https://en.wikipedia.org/wiki/Leray%E2%80%93Schauder_degree). It says: “The degree was invented by Jean Leray and Juliusz Schauder to prove existence results for partial differential equations.”

**Sources:**

- J. Mawhin, Topological Degree Methods in Nonlinear Boundary Value Problems (1979)

### The Titchmarsh–Kodaira spectral measure diagonalizes singular ODEs

**Remember:** Boundary values of Weyl's m-function yield a spectral measure ρ(λ) extending eigen-expansions to singular ends.

*Makes the theorem clean to state or prove.* Rank \#2361. MSC 34B20 (Weyl theory and its generalizations for ordinary differential equations), 34L05. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a singular Sturm–Liouville operator on a half-line or singular interval, the Titchmarsh–Kodaira formula extracts a nondecreasing spectral measure ρ(λ) from the imaginary part of the Weyl–Titchmarsh m-function m(λ + iε) as ε → 0+.

**Problem.** Every f ∈ L<sup>2</sup> admits a unitary generalized Fourier expansion f(x) = ∫ φ(x, λ) f̂(λ) dρ(λ) that handles discrete eigenvalues and continuous spectrum on an equal footing.

**How the definition helps.** Replacing discrete eigenfunction sums by integration against dρ(λ) via Stone's resolvent formula diagonalizes self-adjoint singular ODEs into multiplication by λ in L<sup>2</sup>(dρ). The hard work is controlling limit-circle boundary conditions and the Herglotz representation of m(z) (our own).

**Wikipedia:** [Spectral theory of ordinary differential equations](https://en.wikipedia.org/wiki/Spectral_theory_of_ordinary_differential_equations). It says: “In this case the eigenfunction expansion involves an integral over the continuous part with respect to a spectral measure, given by the Titchmarsh–Kodaira formula.”

**Sources:**

- E. C. Titchmarsh, Eigenfunction Expansions Associated with Second-Order Differential Equations (1946)

### Riemann's P-equation reduces all 3-singular-point ODEs to hypergeometric

**Remember:** Möbius maps send any three regular singular points to {0, 1, ∞}, turning every such ODE into hypergeometric.

*Makes the theorem clean to state or prove.* Rank \#2385. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 33C05. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Riemann's differential equation (Papperitz equation) is the general second-order linear ODE on the Riemann sphere with three regular singular points and local exponents obeying Fuchs's relation α + α′ + β + β′ + γ + γ′ = 1.

**Problem.** Every second-order Fuchsian ODE with three regular singular points transforms explicitly into Gauss's hypergeometric differential equation, explaining why hypergeometric functions unify classical special functions.

**How the definition helps.** Since Möbius transformations act transitively on triples of points on the Riemann sphere and power rescalings shift two exponents to zero, the six-parameter Riemann P-symbol collapses to the three parameters (a, b; c) of 2F1. The hard work is deriving connection formulas between singular points (our own).

**Wikipedia:** [Riemann's differential equation](https://en.wikipedia.org/wiki/Riemann%27s_differential_equation). It says: “Applying Möbius transformations will adjust the positions of the regular singular points, while other transformations (see below) can change the”

**Sources:**

- E. T. Whittaker and G. N. Watson, A Course of Modern Analysis (1927)

### Krein–Rutman gives a positive principal eigenfunction for positive Green maps

**Remember:** Extending Perron–Frobenius to Banach cones, a strongly positive compact Green map has a positive eigenfunction.

*Makes the theorem clean to state or prove.* Rank \#2997. MSC 34B18 (Positive solutions to nonlinear boundary value problems for ordinary differential equations), 47B65. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear operator T on a Banach space with a solid positive cone K is strongly positive if T(K \\ {0}) lies in the interior of K; the Krein–Rutman theorem extends Perron–Frobenius theory to such compact operators.

**Problem.** For a second-order BVP with strictly positive Green kernel, the spectral radius r(T) &gt; 0 is a simple eigenvalue with a strictly positive eigenfunction, and no other eigenvalue has a nonnegative eigenfunction.

**How the definition helps.** Positivity of the Green function maps nonnegative functions into the interior of the cone in C<sup>1</sup>, so Krein–Rutman immediately hands over simplicity and strict positivity of the principal mode. The hard work is proving positivity of the spectral radius and cone-interior mapping via Hopf's boundary lemma (our own).

**Wikipedia:** [Krein–Rutman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Rutman_theorem). It says: “the Krein–Rutman theorem is a generalisation of the Perron–Frobenius theorem to infinite-dimensional Banach spaces.”

**Sources:**

- M. G. Krein and M. A. Rutman, Linear operators leaving invariant a cone in a Banach space (1948)

### Weyl’s limit-point case needs no boundary condition at a singular end

**Remember:** An end is limit-point if only one L² solution solves τu = λu (Im λ ≠ 0), so L² alone fixes self-adjointness.

*Makes the theorem clean to state or prove.* Rank \#3988. MSC 34B20 (Weyl theory and its generalizations for ordinary differential equations), 34B24, 47E05. arXiv math.CA, math.SP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Consider τu = (−(pu′)′ + qu)/r with real coefficients, p and r positive almost everywhere, and 1/p, q, r locally integrable. An endpoint is limit circle if, for nonreal λ, every solution of τu = λu is square integrable near it with weight r. It is limit point if only one independent solution is, so square integrability already acts as the boundary condition there (our own).

**Problem.** The minimal operator, the closure of τ on functions that vanish near both endpoints, is self-adjoint exactly when both endpoints are limit point. Then no boundary condition is needed at all.

**How the definition helps.** The deficiency indices of the minimal operator count the independent solutions of τu = ±iu that are square integrable near both endpoints (our own). Each limit-circle endpoint adds one to each index, by Weyl’s endpoint theory, so the indices are 2, 1 or 0 (our own). At a limit-point endpoint the boundary form vanishes on the whole maximal domain, so nothing needs to be imposed. The closed minimal operator is self-adjoint exactly when both deficiency indices are zero (our own).

**Paper or page:** [The Jacobi operator on (−1,1) and its various m-functions](https://arxiv.org/abs/2307.12164v1), [On Sesquilinear Forms for Lower Semibounded (Singular) Sturm-Liouville Operators](https://arxiv.org/abs/2509.07205v1). It says: “In particular, Tₘᵢₙ = Tₘₐₓ is self-adjoint (i.e., Ṫₘᵢₙ is essentially self-adjoint) if and only if τ is in the limit point case at a and b.”

**Sources:**

- [Fritz Gesztesy, Lance L. Littlejohn, Mateusz Piorkowski, Jonathan Stanfill, The Jacobi operator on (−1,1) and its various m-functions, Complex Anal. Oper. Theory 18 (2024) Paper No. 155, arXiv:2307.12164](https://doi.org/10.1007/s11785-024-01576-4)
- [Jussi Behrndt, Fritz Gesztesy, Seppo Hassi, Roger Nichols, Henk de Snoo, On Sesquilinear Forms for Lower Semibounded (Singular) Sturm-Liouville Operators, arXiv:2509.07205 (2025)](https://arxiv.org/abs/2509.07205v1)
- [Weyl, Über gewöhnliche Differentialgleichungen mit Singularitäten und die zugehörigen Entwicklungen willkürlicher Funktionen, Mathematische Annalen 68 (1910), 220–269](https://doi.org/10.1007/bf01474161)

### Impulse balance fixes the 1/p(s) derivative jump of a Green function

**Remember:** Solving (p G′)′ + qG = δ<sub>s</sub> with continuous G fixes the slope jump G′(s+) − G′(s−) = 1/p(s) by integration.

*True by definition.* Rank \#4941. MSC 34B27 (Green's functions for ordinary differential equations). arXiv math.SP. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let Ly = (py′)′ + qy on a finite closed interval, with p smooth and positive and q continuous. Assume that only y = 0 solves Ly = 0 with zero endpoint values. The Green function G solves LG = δₛ with zero endpoint values, where δₛ is the unit point mass at an interior point s.

**Problem.** If G is continuous and smooth on both sides of s with one-sided derivatives there, the right derivative minus the left derivative is 1/p(s).

**How the definition helps.** Integrating LG = δₛ across s, the term qG contributes nothing in the limit, so pG′ jumps by one (our own). Dividing by p(s), which is continuous and positive, gives the derivative jump 1/p(s). Constructing G still requires solving the homogeneous equation and matching endpoint values.

**Wikipedia:** [Green's function](https://en.wikipedia.org/wiki/Green%27s_function). It says: “G′(s₀₊,s) − G′(s₀₋,s) = 1 / p(s)”

**Sources:** none listed.

### Hill's periodic potential splits spectra into alternating bands and gaps

**Remember:** Tracking \|Δ(λ)\| ≤ 2 for the Floquet discriminant splits Hill's periodic ODE into stability bands and gaps.

*Makes the theorem clean to state or prove.* Rank \#5834. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 34C25. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Hill's equation is the second-order linear ODE y″ + f(t)y = 0 with a real π-periodic coefficient f(t), analyzed through the trace Δ(λ) of its one-period monodromy matrix.

**Problem.** The real λ-axis partitions into alternating stability intervals where all solutions stay bounded (\|Δ(λ)\| &lt; 2) and instability gaps where solutions grow exponentially, separated by periodic and antiperiodic eigenvalues.

**How the definition helps.** Because the Wronskian determinant of the monodromy matrix is 1, its eigenvalues satisfy μ<sup>2</sup> − Δμ + 1 = 0, so boundedness collapses immediately to the scalar inequality \|Δ\| ≤ 2. The hard work is proving oscillation of Δ(λ) and computing gap widths from Fourier coefficients of f (our own).

**Wikipedia:** [Hill differential equation](https://en.wikipedia.org/wiki/Hill_differential_equation). It says: “Depending on the exact shape of f(t), solutions may stay bounded for all time, or the amplitude of the oscillations in solutions may grow exponentially.”

**Sources:**

- W. Magnus and S. Winkler, Hill's Equation (1966)

### Kirchhoff vertex matching makes Sturm–Liouville ODEs on graphs self-adjoint

**Remember:** Continuity and zero net outgoing slope at each vertex extend self-adjoint Sturm–Liouville theory to graphs.

*True by definition.* Rank \#7700. MSC 34B45 (Boundary value problems on graphs and networks for ordinary differential equations), 34L05, 35R02. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A quantum graph equips each edge of a graph with a length and a 1D differential operator −d<sup>2</sup>/dx<sup>2</sup> + q(x), coupled by Kirchhoff–Neumann vertex conditions requiring continuity of u and ∑ ∂u/∂x = 0 across incident edges.

**Problem.** Under Kirchhoff vertex conditions, the graph Laplacian is self-adjoint with discrete real spectrum on compact metric graphs, admitting trace formulas and spectral interlacing under vertex-gluing perturbations.

**How the definition helps.** Summing integration-by-parts boundary terms over all edges groups them by vertex, where shared vertex values times zero flux sum vanish automatically. The hard work goes into classifying all self-adjoint vertex conditions via unitary matrices and proving graph trace formulas (our own).

**Wikipedia:** [Quantum graph](https://en.wikipedia.org/wiki/Quantum_graph). It says: “a quantum graph is a linear, network-shaped structure of vertices connected on edges (i.e., a graph) in which each edge is given a length and where a differential (or pseudo-differential) equation is posed on each edge.”

**Sources:**

- G. Berkolaiko and P. Kuchment, Introduction to Quantum Graphs (2013)

### Similarity scaling reduces the Blasius boundary layer to a half-line BVP

**Remember:** Similarity variable η = y/√(νx/U) turns boundary-layer flow into 2f‴ + ff″ = 0 on \[0, ∞), solved by scaling.

*Makes the theorem clean to state or prove.* Rank \#8596. MSC 34B40 (Boundary value problems on infinite intervals for ordinary differential equations), 76D10. arXiv math.CA, physics.flu-dyn. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Blasius boundary-layer BVP is the third-order nonlinear ODE 2f‴ + f f″ = 0 on \[0, ∞) with f(0) = f′(0) = 0 and asymptotic condition f′(∞) = 1, obtained by similarity reduction of steady laminar flow over a flat plate.

**Problem.** The half-line BVP has a unique solution, and Töpfer's scaling symmetry f(η) ↦ α f(αη) converts it into a single initial-value problem with f″(0) = 1 without iterative shooting.

**How the definition helps.** Because scaling f(η) ↦ αf(αη) leaves 2f‴ + ff″ = 0 and the zero conditions at η = 0 invariant while scaling f′(∞) by α<sup>2</sup>, one IVP integration with unit initial curvature yields the exact BVP solution by rescaling α = (f′(∞))<sup>-1/2</sup>. The hard work is proving monotonicity and finite limit of f′(∞) (our own).

**Wikipedia:** [Blasius boundary layer](https://en.wikipedia.org/wiki/Blasius_boundary_layer). It says: “a Blasius boundary layer (named after Paul Richard Heinrich Blasius) describes the steady two-dimensional laminar boundary layer that forms on a semi-infinite plate which is held parallel to a constant unidirectional flow.”

**Sources:**

- H. Weyl, On the differential equations of the simplest boundary-layer problems (1942)

### Mathieu characteristic curves chart parametric resonance tongues

**Remember:** Periodic and antiperiodic curves a<sub>n</sub>(q), b<sub>n</sub>(q) carve the (a, q)-plane of Mathieu's ODE into resonance tongues.

*Makes the theorem clean to state or prove.* Rank \#9189. MSC 34B30 (Special ordinary differential equations (Mathieu, Hill, Bessel, etc.)), 33E10, 70K28. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Mathieu's differential equation y″ + (a − 2q cos(2x))y = 0 is the canonical single-harmonic Hill equation, whose even and odd π- or 2π-periodic solutions occur along characteristic curves a = a<sub>n</sub>(q) and a = b<sub>n</sub>(q).

**Problem.** In the (a, q) parameter plane, instability tongues emanate from a = n<sup>2</sup> at q = 0 between a<sub>n</sub>(q) and b<sub>n</sub>(q), explaining subharmonic parametric resonance and the stabilization of an inverted pendulum.

**How the definition helps.** By parity symmetry x ↦ −x, periodic modes decouple into even and odd Fourier series whose tridiagonal infinite determinants define the exact stability boundaries a<sub>n</sub>(q), b<sub>n</sub>(q). The hard work is establishing that no instability gap closes for q ≠ 0 (Ince's theorem) (our own).

**Wikipedia:** [Mathieu function](https://en.wikipedia.org/wiki/Mathieu_function). It says: “Mathieu functions, sometimes called angular Mathieu functions, are solutions of Mathieu's differential equation d2ydx2+(a−2qcos⁡(2x))y=0, where a, q are real-valued parameters.”

**Sources:**

- N. W. McLachlan, Theory and Application of Mathieu Functions (1947)

### Lane–Emden scaling reduces spherical polytropic equilibria to a singular BVP

**Remember:** Dimensionless scaling turns polytropic stars into ξ<sup>-2</sup>(ξ²θ′)′ + θ<sup>n</sup> = 0, solved via Emden homology symmetry.

*Makes the theorem clean to state or prove.* Rank \#9923. MSC 34B16 (Singular nonlinear boundary value problems for ordinary differential equations), 34B40, 85A15. arXiv math.CA, astro-ph.SR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lane–Emden equation ξ<sup>-2</sup> d/dξ (ξ<sup>2</sup> dθ/dξ) + θ<sup>n</sup> = 0 with singular center conditions θ(0) = 1, θ′(0) = 0 is the dimensionless spherical Poisson BVP for a polytropic self-gravitating fluid of index n.

**Problem.** Solutions hit a first zero at finite radius (compact stars) precisely for polytropic indices 0 ≤ n &lt; 5, whereas n = 5 gives an explicit finite-mass infinite-radius solution and n &gt; 5 has infinite mass.

**How the definition helps.** Scale invariance θ(ξ) ↦ λ<sup>2/(n−1)</sup> θ(λξ) reduces the second-order singular ODE to a first-order autonomous planar system in Emden homology variables (u, v), turning the critical threshold n = 5 into a phase-plane stability change. The hard work is proving local existence at the singular origin ξ = 0 (our own).

**Wikipedia:** [Lane–Emden equation](https://en.wikipedia.org/wiki/Lane%E2%80%93Emden_equation). It says: “the Lane–Emden equation is a dimensionless form of Poisson's equation for the gravitational potential of a Newtonian self-gravitating, spherically symmetric, polytropic fluid.”

**Sources:**

- S. Chandrasekhar, An Introduction to the Study of Stellar Structure (1939)

### Companion linearization reduces quadratic eigenproblems to linear pencils

**Remember:** Doubling state space via y = λx turns the quadratic pencil (λ²M + λC + K)x = 0 into a linear eigenproblem.

*True by definition.* Rank \#10665. MSC 34B07 (Linear boundary value problems for ordinary differential equations with nonlinear dependence on the spectral parameter), 15A18. arXiv math.SP, math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A quadratic eigenvalue problem seeks λ and nonzero x with (λ<sup>2</sup> M + λ C + K)x = 0, arising from damped second-order ODE systems Mx″ + Cx′ + Kx = 0 and linearized by introducing y = λx.

**Problem.** Every quadratic eigenproblem with nonsingular M has exactly 2n eigenvalues (counted with multiplicity) and reduces equivalently to a 2n-dimensional linear generalized eigenvalue problem.

**How the definition helps.** Setting y = λx converts λ<sup>2</sup> Mx + λCx + Kx = 0 into a first-order companion block pencil with identical determinant and eigenvalues, unlocking all linear spectral theory. The hard work is preserving symmetry or Hamiltonian structure during linearization (our own).

**Wikipedia:** [Quadratic eigenvalue problem](https://en.wikipedia.org/wiki/Quadratic_eigenvalue_problem). It says: “the quadratic eigenvalue problem (QEP), is to find scalar eigenvalues λ, left eigenvectors y and right eigenvectors x such that Q(λ)x=0 and y∗Q(λ)=0, where Q(λ)=λ2M+λC+K”

**Sources:**

- F. Tisseur and K. Meerbergen, The quadratic eigenvalue problem (2001)

### Fixed-point index on cones locates multiple positive BVP solutions

**Remember:** Additivity of the fixed-point index across cone shells locates multiple positive BVP solutions by compression.

*Makes the theorem clean to state or prove.* Rank \#10685. MSC 34B18 (Positive solutions to nonlinear boundary value problems for ordinary differential equations), 47H10. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a compact map T on a closed convex cone K in a Banach space, the fixed-point index i(T, U, K) counts fixed points in a relative open subset U ⊂ K with algebraic multiplicity, obeying homotopy invariance and excision.

**Problem.** If T compresses one cone ball (index 1) and expands another (index 0), excision forces i(T, annulus, K) = ±1, proving existence of a nonzero positive solution—and iterating across shells produces multiple positive BVP solutions.

**How the definition helps.** Because the fixed-point index is additive over disjoint subsets and invariant under cone homotopies, comparing radial norms ‖Tu‖ vs ‖u‖ on two spheres computes the index in two lines without solving the ODE. The hard work is crafting a cone of concave functions where the Green kernel has a positive lower bound (our own).

**Wikipedia:** [Fixed-point index](https://en.wikipedia.org/wiki/Fixed-point_index). It says: “The fixed-point index can be thought of as a multiplicity measurement of fixed points.”

**Sources:**

- D. Guo and V. Lakshmikantham, Nonlinear Problems in Abstract Cones (1988)

### Thomas–Fermi scaling organizes solutions of a singular half-line BVP

**Remember:** Scale symmetry of y″ = x<sup>-1/2</sup> y<sup>3/2</sup> isolates the unique decaying neutral-atom separatrix on \[0, ∞).

*Makes the theorem clean to state or prove.* Rank \#10712. MSC 34B16 (Singular nonlinear boundary value problems for ordinary differential equations), 34B40. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Thomas–Fermi ODE y″ = x<sup>-1/2</sup> y<sup>3/2</sup> on (0, ∞) with y(0) = 1 and y(∞) = 0 is a singular nonlinear half-line boundary value problem governing semiclassical atomic electron density.

**Problem.** There exists a unique positive strictly decreasing solution with y(∞) = 0, decaying algebraically as 144/x<sup>3</sup>, separating finite-radius ionic solutions from solutions that blow up.

**How the definition helps.** The power-law scaling y(x) ↦ λ<sup>3</sup> y(λx) collapses the equation to an autonomous phase plane where the neutral-atom solution is a unique saddle separatrix approaching the exact singular solution 144/x<sup>3</sup>. The hard work is proving monotonicity of the shooting slope at x = 0 (our own).

**Wikipedia:** [Thomas–Fermi model](https://en.wikipedia.org/wiki/Thomas%E2%80%93Fermi_model). It says: “The Thomas–Fermi model is correct only in the limit of an infinite nuclear charge.”

**Sources:**

- E. Hille, On the Thomas–Fermi equation (1969)

### Nonlinear operator pencils capture nonlinear spectral parameters

**Remember:** Encoding λ-dependent ODEs in a holomorphic pencil M(λ)x = 0 locates nonlinear eigenvalues where M(λ) is singular.

*Makes the theorem clean to state or prove.* Rank \#11281. MSC 34B07 (Linear boundary value problems for ordinary differential equations with nonlinear dependence on the spectral parameter), 47A56. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A nonlinear eigenproblem seeks scalars λ and nonzero vectors x solving M(λ)x = 0, where the operator or characteristic matrix M(λ) depends nonlinearly on the spectral parameter λ, as in BVPs with λ-dependent boundary conditions.

**Problem.** For analytic Fredholm pencils M(λ), the spectrum is discrete when M(λ<sub>0</sub>) is invertible at one point, and Keldysh chains of eigenvectors and associated vectors expand solutions cleanly.

**How the definition helps.** Packaging nonlinear λ-dependence into a single holomorphic operator-valued function lets the analytic Fredholm theorem and contour-integral resolvents replace linear eigenspaces. The hard work goes into completeness of root vectors and Keldysh multi-fold expansions (our own).

**Wikipedia:** [Nonlinear eigenproblem](https://en.wikipedia.org/wiki/Nonlinear_eigenproblem). It says: “Specifically, it refers to equations of the form M(λ)x=0, where x≠0 is a vector, and M is a matrix-valued function of the number λ.”

**Sources:**

- A. S. Markus, Introduction to the Spectral Theory of Polynomial Operator Pencils (1988)

### Stieltjes integral boundary conditions unify multipoint and nonlocal BVPs

**Remember:** Writing boundary conditions as Riemann–Stieltjes integrals ∫<sub>a</sub><sup>b</sup> y dα = 0 unifies multipoint and nonlocal BVPs.

*Makes the theorem clean to state or prove.* Rank \#11833. MSC 34B10 (Nonlocal and multipoint boundary value problems for ordinary differential equations), 34B05, 34K10. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A nonlocal linear boundary condition is expressed as a Riemann–Stieltjes integral ∫<sub>a</sub><sup>b</sup> y(x) dα(x) = 0 with α of bounded variation, specializing to multipoint conditions when α is a step function and integral conditions when α is smooth.

**Problem.** Existence, adjoint formulation, and Green-function representations for general multipoint and nonlocal ODE boundary value problems reduce uniformly to bounded-variation Stieltjes functionals.

**How the definition helps.** By the Riesz representation theorem, every continuous linear functional on C\[a, b\] is a Riemann–Stieltjes integral, so one formulation handles two-point, m-point, and continuous nonlocal constraints simultaneously. The hard work is checking non-degeneracy of the boundary matrix and positivity of the nonlocal Green kernel (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “It serves as an instructive and useful precursor of the Lebesgue integral, and an invaluable tool in unifying equivalent forms of statistical theorems that apply to discrete and continuous probability.”

**Sources:**

- J. R. L. Webb and G. Infante, Positive solutions of nonlocal boundary value problems (2006)

### Multiple shooting splits impulsive and stiff BVPs across interior nodes

**Remember:** Splitting \[a, b\] at impulse or mesh nodes turns impulsive and stiff BVPs into coupled IVPs with jump matching.

*Makes the theorem clean to state or prove.* Rank \#11852. MSC 34B37 (Boundary value problems with impulses for ordinary differential equations), 34B10. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Multiple shooting divides \[a, b\] into subintervals \[t<sub>k</sub>, t<sub>k+1</sub>\], integrates an initial-value problem on each piece from unknown node states s<sub>k</sub>, and enforces continuity or impulsive jump matching y(t<sub>k</sub><sup>+</sup>) − y(t<sub>k</sub><sup>−</sup>) = I<sub>k</sub>(y(t<sub>k</sub><sup>−</sup>)) together with the boundary conditions.

**Problem.** Impulsive boundary value problems and exponentially unstable two-point BVPs become well-conditioned block-bidiagonal nonlinear systems whose error growth is bounded per subinterval rather than across \[a, b\].

**How the definition helps.** Shortening the integration horizon caps exponential amplification of initial errors, while placing partition nodes at impulse instants turns state jumps directly into algebraic matching equations. The hard work is solving the resulting block-structured Newton system efficiently (our own).

**Wikipedia:** [Direct multiple shooting method](https://en.wikipedia.org/wiki/Direct_multiple_shooting_method). It says: “The method divides the interval over which a solution is sought into several smaller intervals, solves an initial value problem in each of the smaller intervals, and imposes additional matching conditions to form a solution on the whole interval.”

**Sources:**

- U. M. Ascher, R. M. M. Mattheij, and R. D. Russell, Numerical Solution of Boundary Value Problems for Ordinary Differential Equations (1995)

### Emden–Chandrasekhar exponentials govern singular thermal-explosion BVPs

**Remember:** Log-density variables cast isothermal stars and thermal ignition into one singular exponential BVP with a spiral.

*Makes the theorem clean to state or prove.* Rank \#12201. MSC 34B16 (Singular nonlinear boundary value problems for ordinary differential equations), 34B15. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Emden–Chandrasekhar equation ξ<sup>-2</sup>(ξ<sup>2</sup> ψ′)′ = e<sup>−ψ</sup> with ψ(0) = 0, ψ′(0) = 0 models both isothermal self-gravitating spheres and steady thermal ignition in a spherical vessel.

**Problem.** Homology coordinates reveal an infinite spiral of turning points around a singular equilibrium, explaining the critical Frank-Kamenetskii ignition threshold above which no steady BVP solution exists.

**How the definition helps.** Exponential shift invariance ψ(ξ) ↦ ψ(λξ) − 2 ln λ reduces the singular BVP to an autonomous 2D system whose focus spiral directly yields infinitely many solutions at the critical parameter value. The hard work is matching boundary radii to branches along the spiral (our own).

**Wikipedia:** [Emden–Chandrasekhar equation](https://en.wikipedia.org/wiki/Emden%E2%80%93Chandrasekhar_equation). It says: “If a polytropic fluid is used instead of an isothermal fluid, one obtains the Lane–Emden equation.”

**Sources:**

- I. M. Gelfand, Some problems in the theory of quasilinear equations (1963)

### The stable manifold theorem builds smooth invariant manifolds at saddles

**Remember:** Near a hyperbolic equilibrium, forward and backward converging orbits form smooth manifolds tangent to eigenspaces.

*Makes the theorem clean to state or prove.* Rank \#475. MSC 34C45 (Invariant manifolds for ordinary differential equations), 37D10. arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a C<sup>k</sup> ODE near a hyperbolic equilibrium p, the local stable manifold W<sup>s</sup><sub>loc</sub>(p) consists of points whose forward orbits remain in a neighborhood and converge to p, and W<sup>u</sup><sub>loc</sub>(p) consists of points converging to p in backward time.

**Problem.** The stable manifold theorem guarantees that W<sup>s</sup><sub>loc</sub>(p) and W<sup>u</sup><sub>loc</sub>(p) are C<sup>k</sup> embedded submanifolds of dimensions matching the stable and unstable linear eigenspaces and tangent to them at p.

**How the definition helps.** Splitting the nonlinear flow into contracting and expanding components turns the integral equation for decaying orbits into a contraction mapping on bounded functions (Lyapunov–Perron) or graph transforms (Hadamard). The hard work is proving C<sup>k</sup> smoothness of the fixed-point graph (our own).

**Wikipedia:** [Stable manifold theorem](https://en.wikipedia.org/wiki/Stable_manifold_theorem). It says: “the stable manifold theorem is an important result about the structure of the set of orbits approaching a given hyperbolic fixed point.”

**Sources:**

- M. W. Hirsch, C. C. Pugh, and M. Shub, Invariant Manifolds (1977)

### Center manifolds isolate all local bifurcations of nonhyperbolic equilibria

**Remember:** An invariant manifold tangent to the Re λ = 0 eigenspace captures all stability and bifurcations locally.

*Makes the theorem clean to state or prove.* Rank \#806. MSC 34C45 (Invariant manifolds for ordinary differential equations), 34C23, 37D10. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At an equilibrium of x′ = f(x), a center manifold is a locally invariant smooth manifold passing through the equilibrium and tangent to the center eigenspace of Jacobian eigenvalues with zero real part.

**Problem.** Center manifold reduction theorem: when all remaining eigenvalues have negative real part, the equilibrium is stable, asymptotically stable, or unstable in the full space if and only if it has the same stability restricted to the lower-dimensional center manifold.

**How the definition helps.** Hyperbolic transverse modes decay exponentially to the center manifold, decoupling fast contraction from the slow neutral variables (our own). Computing the manifold's Taylor expansion by invariance reduces high-dimensional degenerate stability and bifurcation analysis to a low-dimensional ODE (our own).

**Wikipedia:** [Center manifold](https://en.wikipedia.org/wiki/Center_manifold). It says: “the concept of a center manifold was originally developed to determine stability of degenerate equilibria.”

**Sources:**

- J. Carr, Applications of Centre Manifold Theory (1981)
- J. Guckenheimer and P. Holmes, Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields (1983)

### Normally hyperbolic invariant manifolds persist under C¹ perturbations

**Remember:** When normal contraction/expansion beats all tangent rates, Fenichel's theorem keeps the manifold intact.

*Rules out counterexamples.* Rank \#1049. MSC 34C45 (Invariant manifolds for ordinary differential equations), 34E15, 34D10. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An invariant manifold is normally hyperbolic when the linearized flow splits continuously into tangent, stable and unstable parts, and the normal parts contract or expand faster than any tangent rate. Precisely, uniform C, c &gt; 0 make the stable part S and tangent part T of the time-t flow satisfy ‖S‖ ≤ Ce⁻ᶜᵗ and ‖S‖‖T⁻¹‖ ≤ Ce⁻ᶜᵗ for t ≥ 0. The unstable part satisfies the same bounds backward in time.

**Problem.** A compact normally hyperbolic invariant manifold without boundary for a smooth flow persists as a nearby invariant manifold under sufficiently small continuously differentiable perturbations.

**How the definition helps.** The gap between normal and tangent rates lets Fenichel’s theorem build the perturbed manifold as a nearby graph (our own). Invariance alone is not enough: on a cylinder with angular speed one and radial speed zero, every circle is invariant (our own). A small constant positive radial speed destroys all of them (our own).

**Wikipedia:** [Normally hyperbolic invariant manifold](https://en.wikipedia.org/wiki/Normally_hyperbolic_invariant_manifold). It says: “the dynamics of Λ itself is neutral compared with the dynamics nearby”

**Paper or page:** [An SIRS model with hospitalizations: economic impact by disease severity](https://arxiv.org/abs/2503.03540v3). It says: “there exists a locally invariant manifold ℳε, called slow manifold, diffeomorphic to ℳ₀”

**Sources:**

- [Neil Fenichel, Persistence and Smoothness of Invariant Manifolds for Flows](https://doi.org/10.1512/iumj.1972.21.21017)

### Action-angle coordinates straighten integrable multifrequency flows on tori

**Remember:** Action integrals I<sub>k</sub> = (1/2π)∮ p dq and angles θ<sub>k</sub> straighten integrable ODEs into torus drift I′ = 0, θ′ = ω(I).

*True by definition.* Rank \#1369. MSC 34C46 (Multifrequency systems of ordinary differential equations), 37J35. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a completely integrable Hamiltonian system with n independent Poisson-commuting invariants and compact level sets, action-angle coordinates (I, θ) ∈ ℝ<sup>n</sup> × 𝕋<sup>n</sup> are canonical coordinates in which H = H(I) depends only on the actions.

**Problem.** By the Liouville–Arnold theorem, every compact connected joint level set is an invariant n-torus on which the multifrequency flow is strictly linear: I′ = 0 and θ′ = ∂H/∂I = ω(I).

**How the definition helps.** Making H independent of the angles θ turns Hamilton's equations immediately into zero action velocity and constant angular frequency ω(I), giving oscillation frequencies without integrating trajectories explicitly. The hard work is constructing the symplectic foliation and action integrals on the torus cycles (our own).

**Wikipedia:** [Action-angle coordinates](https://en.wikipedia.org/wiki/Action-angle_coordinates). It says: “Action-angle variables define a foliation by invariant Lagrangian tori because the flows induced by the Poisson commuting invariants remain within their joint level sets, while the compactness of the energy level set implies they are tori.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1989)

### Poincaré–Dulac normal forms strip nonresonant terms near equilibria

**Remember:** Near-identity polynomial maps kill nonresonant terms where m·λ ≠ λ<sub>j</sub>, leaving universal resonant normal forms.

*Makes the theorem clean to state or prove.* Rank \#1788. MSC 34C20 (Transformation and reduction of ordinary differential equations and systems, normal forms), 34C23, 58K50. arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Poincaré–Dulac normal form simplifies x′ = Ax + f<sub>2</sub>(x) + f<sub>3</sub>(x) + … via near-identity polynomial changes x = y + h<sub>k</sub>(y) chosen to eliminate all nonresonant degree-k terms where the homological operator ad<sub>A</sub> is invertible.

**Problem.** Every smooth ODE near an equilibrium is formally (and, under nonresonance in the Poincaré domain, analytically) conjugate to a normal form containing exclusively resonant monomials, classifying all local bifurcations.

**How the definition helps.** At degree k, the homological equation \[Ax, h<sub>k</sub>\] = f<sub>k</sub> is diagonal on monomials with eigenvalues m·λ − λ<sub>j</sub>, so nonresonant terms are eliminated term-by-term by simple division. The hard work is controlling divergence of the formal series under small divisors (our own).

**Wikipedia:** [Normal form (dynamical systems)](https://en.wikipedia.org/wiki/Normal_form_%28dynamical_systems%29). It says: “All systems exhibiting a certain type of bifurcation are locally (around the equilibrium) topologically equivalent to the normal form of the bifurcation.”

**Sources:**

- V. I. Arnold, Geometrical Methods in the Theory of Ordinary Differential Equations (1988)

### Degree bounds on polynomial limit cycles frame Hilbert's 16th problem

**Remember:** Asking for a degree bound H(n) on planar polynomial limit cycles frames global polynomial ODE theory.

*Makes the theorem clean to state or prove.* Rank \#3022. MSC 34C07 (Theory of limit cycles of polynomial and analytic vector fields (existence, uniqueness, bounds, Hilbert's 16th problem and ramifications) for ordinary differential equations), 34C05. arXiv math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The second part of Hilbert's sixteenth problem defines the Hilbert number H(n) as the supremum of the number of limit cycles over all planar polynomial ODEs x′ = P(x, y), y′ = Q(x, y) of degree at most n.

**Problem.** While every individual planar polynomial vector field has only finitely many limit cycles (Ilyashenko–Écalle), proving a uniform bound H(n) &lt; ∞ for any n ≥ 2 remains one of the deepest open problems in ODEs.

**How the definition helps.** Restricting to polynomial degree n turns limit-cycle counting into an algebro-analytic finiteness question governed by Poincaré return maps and polycycle Dulac asymptotics. The hard work lies in preventing infinitely many cycles from accumulating on graphics or exploding with coefficients (our own).

**Wikipedia:** [Hilbert's sixteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_sixteenth_problem). It says: “The determination of the upper bound for the number of limit cycles in two-dimensional polynomial vector fields of degree n and an investigation of their relative positions.”

**Sources:**

- Y. Ilyashenko, Centennial history of Hilbert's 16th problem (2002)

### Conley index homotopy detects invariant sets purely from boundary exit flow

**Remember:** Collapsing the exit set L of an isolating block N gives Conley index \[N/L\], detecting interior invariant sets.

*Makes the theorem clean to state or prove.* Rank \#3048. MSC 34C40 (Ordinary differential equations and systems on manifolds), 37B30. arXiv math.DS, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an isolated invariant set S inside an index pair (N, L) where L is the exit set of N, the Conley index h(S) is the homotopy type of the pointed quotient space N/L.

**Problem.** Because h(S) depends only on boundary behavior and is invariant under continuation of the ODE, nontrivial Conley index proves existence of equilibria, periodic orbits, and connecting orbits without hyperbolicity or gradient structure.

**How the definition helps.** Quotienting out the exit set kills trajectories that escape immediately, leaving a purely topological obstruction that persists across large perturbations of the vector field. The hard work lies in constructing index pairs and computing connection matrices in homology (our own).

**Wikipedia:** [Conley index theory](https://en.wikipedia.org/wiki/Conley_index_theory). It says: “It is a far-reaching generalization of the Hopf index theorem that predicts existence of fixed points of a flow inside a planar region in terms of information about its behavior on the boundary.”

**Sources:**

- C. Conley, Isolated Invariant Sets and the Morse Index (1978)

### The Kuramoto order parameter decouples coupled phase oscillators

**Remember:** The complex centroid r e<sup>iψ</sup> = (1/N)∑ e<sup>iθ<sub>j</sub></sup> decouples Kuramoto oscillators into mean-field phase locking.

*True by definition.* Rank \#4012. MSC 34C15 (Nonlinear oscillations and coupled oscillators for ordinary differential equations), 34D06, 37N20. arXiv math.DS, nlin.AO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Kuramoto model θ<sub>i</sub>′ = ω<sub>i</sub> + (K/N)∑<sub>j=1</sub><sup>N</sup> sin(θ<sub>j</sub> − θ<sub>i</sub>) describes N phase oscillators with natural frequencies ω<sub>i</sub>, summarized by the complex centroid order parameter r e<sup>iψ</sup> = (1/N) ∑<sub>j=1</sub><sup>N</sup> e<sup>iθ<sub>j</sub></sup>.

**Problem.** In the mean-field limit, the order parameter reveals a sharp synchronization threshold K<sub>c</sub> = 2/(π g(0)) above which a macroscopic locked cluster emerges spontaneously from incoherent phases.

**How the definition helps.** Rewriting the double sum via the centroid r e<sup>iψ</sup> turns N<sup>2</sup> pairwise interactions into N scalar equations driven only by r and ψ, yielding a closed self-consistency integral for r(K). The hard work is proving linear and nonlinear stability of the incoherent and partially locked branches (our own).

**Wikipedia:** [Kuramoto model](https://en.wikipedia.org/wiki/Kuramoto_model). It says: “The model makes several assumptions, including that there is weak coupling, that the oscillators are identical or nearly identical, and that interactions depend sinusoidally on the phase difference between each pair of objects.”

**Sources:**

- S. H. Strogatz, From Kuramoto to Crawford: exploring the onset of synchronization in populations of coupled oscillators (2000)

### Bogdanov–Takens nilpotency unifies fold, Hopf, and homoclinic bifurcations

**Remember:** Unfolding a nondegenerate double-zero nilpotent equilibrium organizes fold, Hopf, and homoclinic curves together.

*Makes the theorem clean to state or prove.* Rank \#4972. MSC 34C23 (Bifurcation theory for ordinary differential equations), 37G10. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Bogdanov–Takens bifurcation occurs in a two-parameter ODE when an equilibrium has a non-semisimple double-zero Jacobian (one Jordan block) with nondegenerate quadratic coefficients, yielding the normal form y<sub>1</sub>′ = y<sub>2</sub>, y<sub>2</sub>′ = β<sub>1</sub> + β<sub>2</sub> y<sub>1</sub> + y<sub>1</sub><sup>2</sup> ± y<sub>1</sub> y<sub>2</sub>.

**Problem.** Every generic Bogdanov–Takens point acts as an organizing center from which a saddle-node curve, a Hopf curve, and a global homoclinic bifurcation curve emerge tangentially in the (β<sub>1</sub>, β<sub>2</sub>) plane.

**How the definition helps.** Singular blow-up rescaling of (y<sub>1</sub>, y<sub>2</sub>, β<sub>1</sub>, β<sub>2</sub>) converts the normal form into a small perturbation of an integrable Hamiltonian Duffing saddle loop, letting a single Abelian integral locate the homoclinic curve explicitly. The hard work is proving uniqueness of the limit cycle in the unfolding (our own).

**Wikipedia:** [Bogdanov–Takens bifurcation](https://en.wikipedia.org/wiki/Bogdanov%E2%80%93Takens_bifurcation). It says: “Three codimension-one bifurcations occur nearby: a saddle-node bifurcation, an Andronov–Hopf bifurcation and a homoclinic bifurcation. All associated bifurcation curves meet at the Bogdanov–Takens bifurcation.”

**Sources:**

- Yu. A. Kuznetsov, Elements of Applied Bifurcation Theory (2004)

### Directional blow-up resolves degenerate planar equilibria into elementary ones

**Remember:** Replacing a degenerate equilibrium by its direction circle and dividing out r<sup>k</sup> resolves planar singularities.

*Makes the theorem clean to state or prove.* Rank \#4996. MSC 34C08 (Ordinary differential equations and connections with real algebraic geometry (fewnomials, desingularization, zeros of abelian integrals, etc.)), 34C05. arXiv math.DS, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Blowing up a degenerate equilibrium of a planar analytic vector field replaces the origin with its projectivized tangent circle (polar or directional coordinates) and divides out the leading power of the radius to reveal the flow on the exceptional divisor.

**Problem.** Seidenberg–Dumortier desingularization proves that finitely many blow-ups decompose any isolated planar analytic equilibrium into elementary (hyperbolic or semi-hyperbolic) singularities.

**How the definition helps.** Expanding the point into its space of directions separates trajectories approaching along distinct characteristic slopes and lowers the degeneracy order until a nonzero eigenvalue appears. The hard work is tracking Newton-polygon weights to guarantee termination in finitely many blow-ups (our own).

**Wikipedia:** [Blowing up](https://en.wikipedia.org/wiki/Blowing_up). It says: “For example, the blowup of a point in a plane replaces the point with the projectivized tangent space at that point.”

**Sources:**

- F. Dumortier, J. Llibre, and J. C. Artés, Qualitative Theory of Planar Differential Systems (2006)

### Isochrons foliate an attracting cycle's basin by uniform asymptotic phase

**Remember:** Points synchronizing with γ(t + θ) form isochrons on which flowing for time s shifts phase cleanly by s.

*True by definition.* Rank \#5858. MSC 34C25 (Periodic solutions to ordinary differential equations), 34D35. arXiv math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a reference solution γ on an attracting cycle of least period T. A solution x has asymptotic phase θ modulo T if \|x(t) − γ(t + θ)\| → 0 as t → ∞, so it eventually moves in step with γ shifted by θ. An isochron is the set of starting points with one given phase.

**Problem.** Consider a smooth flow with an attracting cycle whose transverse linear return map has all eigenvalues strictly inside the unit circle. Then every nearby point has a unique phase modulo T, and following its solution for time s adds s to that phase.

**How the definition helps.** Replacing t by t + s in the convergence condition shows that the solution from x(s) has phase θ + s (our own argument). The stable foliation theorem gives each nearby point exactly one phase, under the stated eigenvalue condition (our own). Distance to the cycle alone would lose this phase information.

**Wikipedia:** [Isochron](https://en.wikipedia.org/wiki/Isochron). It says: “an isochron is a set of initial conditions for the system that all lead to the same long-term behaviour.”

**Sources:**

- [John Guckenheimer (1975), Isochrons and phaseless sets](https://doi.org/10.1007/BF01273747)

### Conjugate points mark where Jacobi ODE solutions vanish and minimality ends

**Remember:** A point b is conjugate to a when a nonzero Jacobi solution vanishes at a and b, marking where minimality fails.

*Rules out counterexamples.* Rank \#6758. MSC 34C10 (Oscillation theory, zeros, disconjugacy and comparison theory for ordinary differential equations), 53C22. arXiv math.CA, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Two points a &lt; b are conjugate for a linear second-order Jacobi or Sturm–Liouville ODE Ly = 0 if there exists a nontrivial solution y with y(a) = y(b) = 0, equivalently when a one-parameter variation of extremals focuses at b.

**Problem.** An extremal (such as a geodesic) minimizes the second variation if and only if no conjugate point lies in (a, b), and the Morse index equals the count of conjugate points in (a, b).

**How the definition helps.** Absence of a conjugate point is identical to disconjugacy on \[a, b\], which yields a positive solution u that factors the second variation into a manifestly nonnegative square ∫ p(u (y/u)′)<sup>2</sup> dt. The hard work is proving the Morse index theorem counting focal multiplicities in higher dimensions (our own).

**Wikipedia:** [Conjugate points](https://en.wikipedia.org/wiki/Conjugate_points). It says: “Another viewpoint is that conjugate points tell when the geodesics fail to be length-minimizing.”

**Sources:**

- I. M. Gelfand and S. V. Fomin, Calculus of Variations (1963)

### FitzHugh–Nagumo's cubic nullcline models excitable relaxation oscillations

**Remember:** A fast cubic voltage nullcline paired with slow linear recovery captures neural spiking as a 2D relaxation ODE.

*Makes the theorem clean to state or prove.* Rank \#6784. MSC 34C26 (Relaxation oscillations for ordinary differential equations), 34C15. arXiv math.DS, q-bio.NC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The FitzHugh–Nagumo model v′ = v − v<sup>3</sup>/3 − w + I, τ w′ = v + a − bw (τ ≫ 1) is the canonical planar slow–fast relaxation oscillator with an S-shaped cubic critical manifold w = v − v<sup>3</sup>/3.

**Problem.** For large timescale separation τ ≫ 1, solutions creep along the attracting outer cubic branches and jump rapidly across fold knees, explaining threshold neural spiking, canard explosions, and relaxation limit cycles.

**How the definition helps.** Separating fast voltage v from slow recovery w collapses the four-dimensional Hodgkin–Huxley model onto a planar S-curve where geometric singular perturbation reads off threshold excitability and jump amplitudes directly from nullcline intersections. The hard work is analyzing exponentially narrow canard transitions near the fold (our own).

**Wikipedia:** [FitzHugh–Nagumo model](https://en.wikipedia.org/wiki/FitzHugh%E2%80%93Nagumo_model). It says: “It is an example of a relaxation oscillator because, if the external stimulus Iext exceeds a certain threshold value, the system will exhibit a characteristic excursion in phase space, before the variables v and w relax back to their rest values.”

**Sources:**

- E. M. Izhikevich, Dynamical Systems in Neuroscience (2007)

### Bohr's relatively dense ε-almost periods formalize quasiperiodic ODEs

**Remember:** Relatively dense ε-almost periods make translates precompact, unlocking Favard's theorem for almost periodic ODEs.

*True by definition.* Rank \#6808. MSC 34C27 (Almost and pseudo-almost periodic solutions to ordinary differential equations), 42A75. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous function f: ℝ → ℝ<sup>n</sup> is Bohr almost periodic if for every ε &gt; 0 there exists L &gt; 0 such that every interval of length L contains an ε-almost period τ satisfying sup<sub>t</sub> ‖f(t + τ) − f(t)‖ &lt; ε.

**Problem.** By Bochner's characterization, f is almost periodic iff its translates have compact hull in C<sub>b</sub>(ℝ), yielding Favard's theorem that bounded solutions of linear ODEs with almost periodic forcing are almost periodic under separation.

**How the definition helps.** Replacing exact periodicity with relatively dense approximate return times keeps the uniform closure of translates compact, so minimax and fixed-point arguments work just as on a circle. The hard work lies in handling small divisors when forcing frequencies are non-commensurate (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “an almost periodic function is, loosely speaking, a function of a real variable that is periodic to within any desired level of accuracy, given suitably long, well-distributed "almost-periods".”

**Sources:**

- A. M. Fink, Almost Periodic Differential Equations (1974)

### Kneser's 1/(4t²) threshold separates oscillatory from nonoscillatory ODEs

**Remember:** Comparing q(t) in y″ + q(t)y = 0 against the Euler threshold 1/(4t²) separates oscillation from nonoscillation.

*Rules out counterexamples.* Rank \#9948. MSC 34C10 (Oscillation theory, zeros, disconjugacy and comparison theory for ordinary differential equations), 34C11. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For y″ + q(t)y = 0 on \[t<sub>0</sub>, ∞), Kneser's criterion benchmarks t<sup>2</sup> q(t) against the sharp Cauchy–Euler critical value 1/4 where y″ + (1/(4t<sup>2</sup>))y = 0 switches from power solutions to oscillating √t cos(ω ln t).

**Problem.** If lim inf t<sup>2</sup> q(t) &gt; 1/4 then every nontrivial solution has infinitely many zeros (oscillatory), whereas if lim sup t<sup>2</sup> q(t) &lt; 1/4 then every nontrivial solution has only finitely many zeros (nonoscillatory).

**How the definition helps.** Because the Euler equation y″ + (c/t<sup>2</sup>)y = 0 is explicitly solvable with critical discriminant at c = 1/4, Sturm comparison transfers oscillation or nonoscillation immediately to any potential lying strictly above or below 1/(4t<sup>2</sup>). The hard work is refining critical cases near 1/4 with iterated logarithms (our own).

**Wikipedia:** [Kneser's theorem (differential equations)](https://en.wikipedia.org/wiki/Kneser%27s_theorem_%28differential_equations%29). It says: “the first one, named after Adolf Kneser, provides criteria to decide whether a differential equation is oscillating or not”

**Sources:**

- P. Hartman, Ordinary Differential Equations (2002)

### Nonnegative coupling weights make network consensus flows monotone

**Remember:** Averaging x<sub>i</sub>′ = ∑ a<sub>ij</sub>(x<sub>j</sub> − x<sub>i</sub>) with a<sub>ij</sub> ≥ 0 preserves order and shrinks the min–max spread to consensus.

*True by definition.* Rank \#9973. MSC 34C12 (Monotone systems involving ordinary differential equations), 34D06. arXiv math.DS, cs.SY. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Continuous-time consensus dynamics x<sub>i</sub>′ = ∑j a{ij}(x<sub>j</sub> − x<sub>i</sub>) with nonnegative weights a<sub>ij</sub> ≥ 0 is a cooperative (Kamke-monotone) linear or nonlinear ODE whose graph Laplacian has nonnegative off-diagonal entries.

**Problem.** Whenever the interaction graph has a directed spanning tree, every solution converges exponentially to a common consensus value lying inside the convex hull of initial states.

**How the definition helps.** Nonnegative off-diagonal weights make the flow order-preserving and ensure max<sub>i</sub> x<sub>i</sub>(t) is nonincreasing while min<sub>i</sub> x<sub>i</sub>(t) is nondecreasing, giving an immediate geometric Lyapunov function max x<sub>i</sub> − min x<sub>i</sub>. The hard work is proving strict contraction under time-varying or nonlinearly coupled graphs (our own).

**Wikipedia:** [Consensus dynamics](https://en.wikipedia.org/wiki/Consensus_dynamics). It says: “It studies how a group of agents—such as robots, sensors, or decision-makers—interacting over a network can reach a common decision or estimate through local rules and information exchange.”

**Sources:**

- R. Olfati-Saber and R. M. Murray, Consensus problems in networks of agents with switching topology and time-delays (2004)

### Boundary tangent cones test positive invariance of closed sets

**Remember:** Requiring the vector field at every boundary point to lie in the tangent cone characterizes invariance.

*Makes the theorem clean to state or prove.* Rank \#12213. MSC 34C05 (Topological structure of integral curves, singular points, limit cycles of ordinary differential equations). arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let x be a point of a closed convex set S in Euclidean space. The tangent cone at x is the closure of all nonnegative multiples of vectors from x to points of S. It lists the directions in which a path can leave x and stay in S, to first order.

**Problem.** Consider a continuous velocity field with a unique global forward solution from each point of S at every starting time. All these solutions stay in S exactly when every boundary velocity belongs to its tangent cone at every time.

**How the definition helps.** A solution that stays in S has difference quotients pointing into S, so its velocity lies in the cone (our own account). Nagumo’s theorem gives the hard converse: if every boundary velocity lies in its cone, the solutions stay in S.

**Paper or page:** [Positive Invariance Condition for Continuous Dynamical Systems Based on Nagumo Theorem](https://arxiv.org/abs/2207.05429v1). It says: “f(t,x)\\in \\mathcal {T}\_\\mathcal {S}(x),\\text { for all } x\\in \\partial \\mathcal {S},”

**Sources:** none listed.

### The largest invariant subset of {V′ = 0} locates long-term limits

**Remember:** With V′ ≤ 0 on compact invariant K, LaSalle's principle sends every orbit to the largest invariant set in {V′ = 0}.

*Rules out counterexamples.* Rank \#1062. MSC 34D20 (Stability of solutions to ordinary differential equations), 34D05, 93D20. arXiv math.DS, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let a smooth autonomous flow keep a compact set K forward invariant, and let V be continuously differentiable and nonincreasing along it. Let E be the set where V has zero derivative along the flow. The largest invariant subset S of E is the union of the complete trajectories that lie entirely in E.

**Problem.** For every trajectory starting in K, the distance to S tends to zero as time tends to infinity.

**How the definition helps.** Late-time limit points of a trajectory form a nonempty invariant set on which V is constant, so that set lies in S (our own). Compactness supplies these limit points and the limit of V. Points where the decrease only pauses, like a damped pendulum at a turning point, are not in S (our own).

**Wikipedia:** [LaSalle's invariance principle](https://en.wikipedia.org/wiki/LaSalle%27s_invariance_principle). It says: “is the union of complete trajectories contained entirely in the set”

**Sources:** none listed.

### Peixoto's theorem characterizes structurally stable flows on compact surfaces

**Remember:** On compact surfaces, a flow is structurally stable iff equilibria and cycles are finite, hyperbolic, and unlinked.

*Rules out counterexamples.* Rank \#1805. MSC 34D30 (Structural stability and analogous concepts of solutions to ordinary differential equations), 37C20. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Peixoto's conditions for a C<sup>1</sup> vector field on a compact surface require finitely many hyperbolic equilibria and hyperbolic limit cycles, no saddle-to-saddle heteroclinic or homoclinic connections, and every ω- and α-limit set to be an equilibrium or cycle.

**Problem.** Peixoto's theorem proves that on any compact orientable surface, these conditions are necessary and sufficient for C<sup>1</sup> structural stability, and structurally stable flows form an open and dense subset of all C<sup>1</sup> flows.

**How the definition helps.** Ruling out nonhyperbolic critical elements and fragile saddle connections decomposes the surface into finitely many canonical cells whose orbit portraits match by homeomorphisms after any small C<sup>1</sup> perturbation. The hard work is the C<sup>1</sup> closing lemma eliminating nontrivial recurrent orbits on higher-genus surfaces (our own).

**Wikipedia:** [Peixoto's theorem](https://en.wikipedia.org/wiki/Peixoto%27s_theorem). It says: “Moreover, they form an open set in the space of all flows endowed with the C1 topology.”

**Sources:**

- M. M. Peixoto, Structural stability on two-dimensional manifolds (1962)

### Morse–Smale transversality guarantees structural stability in all dimensions

**Remember:** Finite hyperbolic equilibria and cycles with transverse stable/unstable manifolds ensure structural stability.

*Rules out counterexamples.* Rank \#2405. MSC 34D30 (Structural stability and analogous concepts of solutions to ordinary differential equations), 37D15. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Morse–Smale flow on a compact manifold is a smooth ODE whose non-wandering set consists solely of finitely many hyperbolic equilibria and hyperbolic periodic orbits, with all stable and unstable manifolds intersecting transversely.

**Problem.** Every Morse–Smale flow is C<sup>1</sup> structurally stable (Palis–Smale theorem) and satisfies Morse–Smale inequalities relating counts of critical elements to the manifold's Betti numbers.

**How the definition helps.** Hyperbolicity keeps each critical element and its invariant manifolds smoothly persistent under perturbation, while transversality keeps every connecting intersection structurally rigid so canonical tubular neighborhoods conjugate perturbed flows globally. The hard work is constructing compatible tubular families across the Smale partial order (our own).

**Wikipedia:** [Morse–Smale system](https://en.wikipedia.org/wiki/Morse%E2%80%93Smale_system). It says: “Morse–Smale systems are structurally stable and form one of the simplest and best studied classes of smooth dynamical systems.”

**Sources:**

- J. Palis and W. de Melo, Geometric Theory of Dynamical Systems (1982)

### The KYP lemma turns positive-real frequency tests into Lyapunov matrices

**Remember:** A controllable transfer function is positive-real on iℝ iff a symmetric Lyapunov matrix P solves the Lur'e LMI.

*Makes the theorem clean to state or prove.* Rank \#3076. MSC 34D23 (Global stability of solutions to ordinary differential equations), 93D05. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Kalman–Yakubovich–Popov (KYP) lemma relates the frequency-domain inequality γ + 2 Re\[C<sup>T</sup> (iωI − A)<sup>-1</sup> B\] ≥ 0 for all ω ∈ ℝ to solvability of the state-space matrix equations A<sup>T</sup> P + PA = −QQ<sup>T</sup>, PB − C = √γ Q for symmetric P.

**Problem.** For controllable Hurwitz triples (A, B, C), testing positive-realness of a scalar frequency curve on iℝ is necessary and sufficient for constructing an explicit quadratic Lyapunov function proving global Lur'e stability.

**How the definition helps.** Spectral factorization of the nonnegative rational frequency polynomial along the imaginary axis directly generates the matrix factor Q and solves the Lyapunov equation for P, turning infinite-frequency checks into finite-dimensional state-space energy dissipation. The hard work is establishing controllability and spectral factorization rigorously (our own).

**Wikipedia:** [Kalman–Yakubovich–Popov lemma](https://en.wikipedia.org/wiki/Kalman%E2%80%93Yakubovich%E2%80%93Popov_lemma). It says: “It establishes a relation between a linear matrix inequality involving the state space constructs A, B, C and a condition in the frequency domain.”

**Sources:**

- R. E. Kalman, Lyapunov functions for the problem of Lur'e in automatic control (1963)

### Exponential dichotomies give unique bounded responses on the whole line

**Remember:** Splitting states into forward-decaying P and backward-decaying Q integrates any bounded forcing uniquely.

*Rules out counterexamples. Confidence: medium.* Rank \#4037. MSC 34D09 (Dichotomy, trichotomy of solutions to ordinary differential equations), 34A30, 39A30. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An exponential dichotomy splits the state space at each time s by complementary projections P(s) and Q(s), carried along by the evolution U(t,s). The P part decays forward: ‖U(t,s)P(s)‖ ≤ K exp(−α(t − s)) for t ≥ s. The Q part decays backward: ‖U(t,s)Q(s)‖ ≤ K exp(−α(s − t)) for t ≤ s, with fixed K, α &gt; 0.

**Problem.** Suppose x′ = A(t)x has an exponential dichotomy on the whole real line, with A continuous. For every bounded continuous f, the equation x′ = A(t)x + f(t) has exactly one bounded solution there.

**How the definition helps.** The bounded solution integrates the P part of f forward from minus infinity and the Q part backward from plus infinity, with a minus sign (our own). The decay bounds make both integrals converge, and they kill both parts of a bounded homogeneous solution, which gives uniqueness. Without a dichotomy it fails: x′ = 1 has no bounded solution, since x′ = 0 has no decay (our own).

**Wikipedia:** [Exponential dichotomy](https://en.wikipedia.org/wiki/Exponential_dichotomy). It says: “then the equilibrium point 0 is said to have an exponential dichotomy if there exists a (constant) matrix P such that P² = P”

**Paper or page:** [Linearization and Hölder continuity of generalized ODEs with application to measure differential equations](https://arxiv.org/abs/2301.09955v3). It says: “have a unique bounded solution.”

**Sources:** none listed.

### Tikhonov's theorem collapses stable fast dynamics onto the reduced slow ODE

**Remember:** If fast root z = φ(x, t) of g = 0 is stable, solutions of x′ = f, μz′ = g collapse onto the reduced ODE as μ → 0.

*Rules out counterexamples.* Rank \#5018. MSC 34D15 (Singular perturbations of ordinary differential equations), 34C45. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a singularly perturbed ODE x′ = f(x, z, t), μ z′ = g(x, z, t) with 0 &lt; μ ≪ 1, setting μ = 0 defines the algebraic manifold g(x, z, t) = 0 (slow root z = φ(x, t)) and the adjoined fast boundary-layer equation dz/dτ = g(x, z, t).

**Problem.** Tikhonov's theorem proves that if z = φ(x, t) is an isolated uniformly asymptotically stable equilibrium of the fast adjoined ODE and the initial fast state lies in its basin, then (x\_μ(t), z\_μ(t)) converges to the reduced slow solution outside an O(μ) initial layer.

**How the definition helps.** Requiring uniform asymptotic stability of the fast root lets a fast Lyapunov function trap z\_μ(t) within O(μ) of φ(x\_μ(t), t) after a brief stretched-time transient τ = t/μ, reducing the system cleanly to x′ = f(x, φ(x, t), t). The hard work is tracking jump layers when stability fails at fold points (our own).

**Wikipedia:** [Tikhonov's theorem (dynamical systems)](https://en.wikipedia.org/wiki/Tikhonov%27s_theorem_%28dynamical_systems%29). It says: “Tikhonov's theorem states that as μ→0, the solution of the system of two differential equations above approaches the solution of the degenerate system if 𝐳=φ(𝐱,t) is a stable root of the "adjoined system" d𝐳dt=𝐠(𝐱,𝐳,t).”

**Sources:**

- A. N. Tikhonov, Systems of differential equations containing small parameters in the derivatives (1952)

### Floquet multipliers inside the unit circle certify exponential decay

**Remember:** Eigenvalues of the one-period evolution matrix govern n-period powers, so \|μ\| &lt; 1 gives decay.

*Makes the theorem clean to state or prove.* Rank \#5879. MSC 34D20 (Stability of solutions to ordinary differential equations), 34A30. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For x′ = A(t)x with continuous T-periodic A, the Floquet multipliers are the eigenvalues of the period map, the matrix that moves each initial vector forward by time T. Running n periods applies this one matrix n times.

**Problem.** Every solution decays exponentially, with uniform bounds proportional to its initial size, exactly when every multiplier has modulus less than one.

**How the definition helps.** Evolution through n periods is the nth power of the period map, so decay of solutions is decay of matrix powers (our own). Matrix powers decay exponentially exactly when every eigenvalue has modulus below one. Evolution over the leftover part of a period is uniformly bounded (our own).

**Paper or page:** [On stability for generalized linear differential equations and applications to impulsive systems](https://arxiv.org/abs/2207.01716v2). It says: “the eigenvalues of the monodromy matrix X(ω) are inside of the unit circle.”

**Sources:** none listed.

### Slow invariant manifolds rigorously reduce multi-scale ODE dimension

**Remember:** A normally hyperbolic critical manifold persists as an O(ε)-close smooth slow manifold capturing slow dynamics.

*Makes the theorem clean to state or prove.* Rank \#5904. MSC 34D15 (Singular perturbations of ordinary differential equations), 34C45, 70K70. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A slow manifold of a multi-scale ODE is a smooth invariant manifold tangent to the slowest eigenspaces (or perturbing the critical manifold g(x, z) = 0 in Fenichel theory) on which evolution proceeds on an O(1) slow timescale.

**Problem.** By Fenichel's persistence theorem, every compact normally hyperbolic critical manifold S<sub>0</sub> persists for small ε &gt; 0 as a smooth locally invariant slow manifold S\_ε with fast stable/unstable fibers foliating its neighborhood.

**How the definition helps.** Viewing ε′ = 0 as an augmented slow variable turns the critical manifold S<sub>0</sub> × {0} into a normally hyperbolic center-like manifold whose persistence and asymptotic expansion follow directly from invariant-manifold theory. The hard work is handling non-uniqueness of S\_ε up to exponentially small O(e<sup>-c/ε</sup>) terms (our own).

**Wikipedia:** [Slow manifold](https://en.wikipedia.org/wiki/Slow_manifold). It says: “In some cases, a slow manifold is defined to be the invariant manifold on which the dynamics are slow compared to the dynamics off the manifold.”

**Sources:**

- N. Fenichel, Geometric singular perturbation theory for ordinary differential equations (1979)

### The circle criterion certifies global stability for sector-bounded feedback

**Remember:** Keeping the Nyquist plot outside the \[−1/μ<sub>1</sub>, −1/μ<sub>2</sub>\] disk proves global stability for sector nonlinearities.

*Makes the theorem clean to state or prove.* Rank \#5926. MSC 34D23 (Global stability of solutions to ordinary differential equations), 93D10. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear system x′ = Ax + Bw, v = Cx with time-varying sector-bounded feedback μ<sub>1</sub> v ≤ φ(v, t) ≤ μ<sub>2</sub> v, the circle criterion tests that the Nyquist locus of G(iω) = C(iωI − A)<sup>-1</sup> B avoids the closed disk with diameter \[−1/μ<sub>1</sub>, −1/μ<sub>2</sub>\].

**Problem.** Whenever the open-loop system satisfies the Nyquist disk avoidance condition, the closed-loop nonlinear time-varying ODE is globally exponentially stable for every nonlinearity inside the sector \[μ<sub>1</sub>, μ<sub>2</sub>\].

**How the definition helps.** By the Kalman–Yakubovich–Popov lemma, avoiding the sector disk is equivalent to existence of a common quadratic Lyapunov function x<sup>T</sup> P x whose derivative is negative definite uniformly over the entire nonlinearity sector. The hard work lies in deriving the frequency-domain equivalence via KYP (our own).

**Wikipedia:** [Circle criterion](https://en.wikipedia.org/wiki/Circle_criterion). It says: “Then the closed loop system is globally asymptotically stable if the Nyquist locus does not penetrate the circle having as diameter the segment \[−1/μ1,−1/μ2\] located on the x-axis.”

**Sources:**

- H. K. Khalil, Nonlinear Systems (2002)

### The master stability function reduces network sync to one Lyapunov curve

**Remember:** Diagonalizing network coupling reduces N-oscillator sync stability to one master stability curve evaluated at σλ<sub>k</sub>.

*Makes the theorem clean to state or prove.* Rank \#6833. MSC 34D06 (Synchronization of solutions to ordinary differential equations), 34C15, 34H10. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For N identical coupled oscillators x<sub>i</sub>′ = f(x<sub>i</sub>) + σ ∑ A<sub>ij</sub> g(x<sub>j</sub>) with zero row sums, the master stability function Ψ(γ) maps γ ∈ ℂ to the largest Lyapunov exponent of the single parameterized variational ODE y′ = (Df(s(t)) + γ Dg(s(t)))y.

**Problem.** The synchronous manifold x<sub>1</sub> = … = x<sub>N</sub> = s(t) is linearly stable if and only if Ψ(σ λ<sub>k</sub>) &lt; 0 for every nonzero coupling eigenvalue λ<sub>k</sub>, cleanly separating node dynamics from network topology.

**How the definition helps.** Block-diagonalizing the linearized transverse perturbations in the eigenbasis of A decouples N coupled variational blocks into N copies of the same low-dimensional ODE parameterized only by γ = σ λ<sub>k</sub>. The hard work is extending local linear negativity to global basin synchronization (our own).

**Wikipedia:** [Master stability function](https://en.wikipedia.org/wiki/Master_stability_function). It says: “The synchronous state of the system of coupled oscillators is stable if the master stability function is negative at σλk”

**Sources:**

- L. M. Pecora and T. L. Carroll, Master stability functions for synchronized coupled systems (1998)

### Orbital stability relaxes phase matching for cycles and invariant curves

**Remember:** Requiring perturbed orbits to stay near the whole invariant curve γ (ignoring phase drift) makes cycles stable.

*Makes the theorem clean to state or prove.* Rank \#6862. MSC 34D35 (Stability of manifolds of solutions to ordinary differential equations), 34C25. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An invariant periodic orbit or solitary wave γ is orbitally stable if for every ε &gt; 0 there exists δ &gt; 0 such that every trajectory starting within δ of γ remains within ε of the set γ for all t ≥ 0, allowing longitudinal phase shift.

**Problem.** Because autonomous periodic orbits always carry a neutral Floquet multiplier 1 along the velocity direction, orbital stability is the exact notion certified by having all remaining n − 1 Floquet multipliers inside the unit circle.

**How the definition helps.** Measuring distance to the whole orbit set γ quotients out harmless time-translation drift along the cycle, reducing stability to transverse contraction of the Poincaré return map. The hard work is upgrading orbital stability to asymptotic phase convergence via isochrons (our own).

**Wikipedia:** [Orbital stability](https://en.wikipedia.org/wiki/Orbital_stability). It says: “is said to be orbitally stable if any solution with the initial data sufficiently close to ϕ(x) forever remains in a given small neighborhood of the trajectory”

**Sources:**

- P. Hartman, Ordinary Differential Equations (2002)

### Structural stability characterizes flows whose orbit portraits resist perturbation

**Remember:** A flow is structurally stable if C¹-small perturbations keep orbit topology intact—on surfaces, Peixoto's rules.

*Rules out counterexamples.* Rank \#7729. MSC 34D30 (Structural stability and analogous concepts of solutions to ordinary differential equations), 37C20. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A C¹ vector field on a compact manifold is structurally stable if every sufficiently C¹-close vector field is topologically equivalent to it via a homeomorphism carrying oriented trajectories to oriented trajectories.

**Problem.** Peixoto's theorem: a C¹ flow on a compact orientable surface is structurally stable if and only if its equilibria and periodic orbits are finitely many and hyperbolic, there are no saddle-to-saddle connections, and every non-wandering point lies on an equilibrium or cycle; moreover, such flows are open and dense.

**How the definition helps.** Working up to orbit-preserving homeomorphism ignores period shifts while preserving qualitative phase portraits (our own). Hyperbolicity and forbidding saddle connections rule out every codimension-one bifurcation that a tiny C¹ perturbation could break (our own).

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “structural stability is a fundamental property of a dynamical system which means that the qualitative behavior of the trajectories is unaffected by small perturbations”

**Sources:**

- A. A. Andronov and L. S. Pontryagin, Systèmes grossiers, Dokl. Akad. Nauk SSSR 14 (1937), 247–250
- M. M. Peixoto, Structural stability on two-dimensional manifolds, Topology 1 (1962), 101–120

### The logarithmic norm gives sharp exponential bounds for time-varying ODEs

**Remember:** The right derivative μ(A) = lim<sub>h→0+</sub> (‖I + hA‖ − 1)/h can be negative, giving sharp bounds exp(∫ μ(A) ds).

*True by definition.* Rank \#7757. MSC 34D20 (Stability of solutions to ordinary differential equations), 34A40. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The logarithmic norm (matrix measure) of a linear operator A induced by a norm ‖·‖ is μ(A) = lim<sub>h→0+</sub> (‖I + hA‖ − 1)/h, which unlike ‖A‖ can take negative values and equals the largest eigenvalue of (A + A\*)/2 in Euclidean norm.

**Problem.** Dahlquist–Lozinskii's theorem bounds every solution of x′ = A(t)x by ‖x(t)‖ ≤ exp(∫<sub>t<sub>0</sub></sub><sup>t</sup> μ(A(s)) ds) ‖x(t<sub>0</sub>)‖, certifying exponential stability for time-varying systems even when instantaneous eigenvalues fail.

**How the definition helps.** Differentiating ‖x(t)‖ from the right gives D<sup>+</sup> ‖x(t)‖ = lim<sub>h→0+</sub> (‖x + hAx‖ − ‖x‖)/h ≤ μ(A(t))‖x(t)‖ directly by definition of μ, and Grönwall finishes the bound in one line. The hard work is picking an adapted weighted norm whose logarithmic norm is strictly negative (our own).

**Wikipedia:** [Logarithmic norm](https://en.wikipedia.org/wiki/Logarithmic_norm). It says: “the logarithmic norm is a real-valued functional on operators, constructed from either a vector norm or an inner product, or directly from the induced operator norm.”

**Sources:**

- G. Söderlind, The logarithmic norm: history and modern theory (2006)

### Negative transverse Lyapunov exponents lock chaotic oscillators in synchrony

**Remember:** Splitting tangent motion along and across the diagonal locks chaotic oscillators when transverse exponents &lt; 0.

*Rules out counterexamples.* Rank \#9992. MSC 34D06 (Synchronization of solutions to ordinary differential equations), 34C28. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Complete synchronization of coupled dissipative chaotic ODEs occurs when trajectories converge onto the invariant diagonal manifold x<sub>1</sub> = x<sub>2</sub>, governed by the conditional (transverse) Lyapunov exponents of the difference variable e = x<sub>1</sub> − x<sub>2</sub>.

**Problem.** Even when the uncoupled chaotic attractor has a positive longitudinal Lyapunov exponent, making all transverse Lyapunov exponents negative renders the synchronous chaotic state asymptotically stable.

**How the definition helps.** Decomposing perturbations into tangential chaotic motion along the diagonal and normal error e decouples instability inside the attractor from contraction toward it. The hard work is preventing riddled basins and bubbling caused by unstable invariant sets embedded inside the chaotic attractor (our own).

**Wikipedia:** [Synchronization of chaos](https://en.wikipedia.org/wiki/Synchronization_of_chaos). It says: “Because of the exponential divergence of the nearby trajectories of chaotic systems, having two chaotic systems evolving in synchrony might appear surprising.”

**Sources:**

- A. Pikovsky, M. Rosenblum, and J. Kurths, Synchronization: A Universal Concept in Nonlinear Sciences (2001)

### The Kaplan–Yorke Lyapunov dimension bounds attractor fractal dimension

**Remember:** Interpolating where ∑<sub>i≤j</sub> λ<sub>i</sub> turns negative gives Kaplan–Yorke dimension D<sub>KY</sub>, bounding attractor dimension.

*True by definition.* Rank \#10008. MSC 34D45 (Attractors of solutions to ordinary differential equations), 34D08. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given ordered Lyapunov exponents λ<sub>1</sub> ≥ λ<sub>2</sub> ≥ … ≥ λ<sub>n</sub> with largest index j satisfying ∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub> ≥ 0, the Kaplan–Yorke Lyapunov dimension is D<sub>KY</sub> = j + (∑<sub>i=1</sub><sup>j</sup> λ<sub>i</sub>) / \|λ<sub>j+1</sub>\|.

**Problem.** By the Douady–Oesterlé and Ledrappier theorems, the Hausdorff dimension of any compact invariant attractor is bounded above by its uniform Lyapunov dimension, making fractal dimensions computable from linearized ODEs.

**How the definition helps.** Because the sum of the top k Lyapunov exponents governs the exponential growth rate of k-dimensional volumes, the threshold where k-volumes stop expanding pins down the maximal Hausdorff dimension that can persist under the flow. The hard work lies in upgrading pointwise exponents to uniform singular-value covers of the attractor (our own).

**Wikipedia:** [Lyapunov dimension](https://en.wikipedia.org/wiki/Lyapunov_dimension). It says: “the concept of Lyapunov dimension was suggested by Kaplan and Yorke for estimating the Hausdorff dimension of attractors.”

**Sources:**

- P. Frederickson, J. L. Kaplan, E. D. Yorke, and J. A. Yorke, The Liapunov dimension of strange attractors (1983)

### Flow transport makes Floquet spectral projections periodic

**Remember:** Transporting the monodromy stable, center, and unstable eigenspaces by Φ(t) gives T-periodic projections.

*True by definition.* Rank \#10731. MSC 34D09 (Dichotomy, trichotomy of solutions to ordinary differential equations), 34C25. arXiv math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For x′ = A(t)x with continuous T-periodic A, let M be the one-period matrix. Its stable, center and unstable subspaces are the sums of the complex generalized eigenspaces with eigenvalue modulus below, equal to, or above one. The spectral projection at time t projects onto one of these subspaces, carried to time t by the flow, along the other two.

**Problem.** The spectral projections are T-periodic. They commute with the flow: projecting at time s and then transporting to time t equals transporting first and then projecting at time t.

**How the definition helps.** Because the subspaces move with the flow, projecting then transporting equals transporting then projecting (our own proof). Each subspace is invariant under M, so after one period it returns to itself, which makes the projections periodic.

**Paper or page:** [Periodic Center Manifolds for Nonhyperbolic Limit Cycles in ODEs](https://arxiv.org/abs/2309.11919v3). It says: “The projections commute with the fundamental matrix: U(t,s)πᵢ(s) = πᵢ(t)U(t,s)”

**Sources:** none listed.

### A contraction metric shrinks path distances exponentially

**Remember:** When the linearized flow uniformly contracts tangent lengths by e<sup>(−ct)</sup>, geodesic distances shrink by e<sup>(−ct)</sup>.

*Makes the theorem clean to state or prove.* Rank \#11865. MSC 34D20 (Stability of solutions to ordinary differential equations), 34C40. arXiv math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A contraction metric gives each tangent vector a length, which can depend on its base point, that the derivative of the flow shrinks at a uniform rate. After time t ≥ 0, each transported vector has length at most exp(−ct) times its initial length, for one common c &gt; 0. The path distance between two points of a region is the infimum of the lengths of the piecewise smooth paths in the region that join them.

**Problem.** Let a differentiable forward flow preserve a connected open region with a contraction metric. After time t ≥ 0, the path distance between two solutions is at most exp(−ct) times their initial path distance.

**How the definition helps.** Path length is the integral of tangent lengths, so the flow shrinks every connecting path by the factor exp(−ct) (our own). Taking the infimum over initial paths gives the distance bound, with no need for a shortest path (our own).

**Paper or page:** [Algebraic Test for Asymptotic Stability of Periodic Orbits for Polynomial Systems](https://arxiv.org/abs/2112.05998v1). It says: “L(Γ(0, ·)) eᵃᵗ ≤ L(Γ(t, ·)) ≤ L(Γ(0, ·)) eᴬᵗ.”

**Sources:** none listed.

### Hyers–Ulam stability certifies exact solutions near approximate ODE curves

**Remember:** An ODE is Hyers–Ulam stable when every ε-approximate solution \|y′ − f\| ≤ ε stays within Kε of an exact solution.

*Makes the theorem clean to state or prove.* Rank \#11881. MSC 34D10 (Perturbations of ordinary differential equations), 39B82. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A differential equation is Hyers–Ulam stable on an interval I if there exists a constant K &gt; 0 such that whenever a differentiable function y satisfies \|L\[y\](t)\| ≤ ε on I, there exists an exact solution x with sup<sub>t∈I</sub> \|y(t) − x(t)\| ≤ Kε.

**Problem.** Linear ODEs with exponential dichotomy (and constant-coefficient ODEs with no purely imaginary roots) are Hyers–Ulam stable on the whole real line, guaranteeing uniform shadowing of residual errors.

**How the definition helps.** Inverting the differential operator against a bounded Green kernel turns the residual bound ‖L(y − x)‖<sub>∞</sub> ≤ ε immediately into ‖y − x‖<sub>∞</sub> ≤ ‖G‖<sub>1</sub> ε with explicit constant K = ‖G‖<sub>1</sub>. The hard work is treating variable coefficients or nonlinear equations via Diaz–Margolis fixed-point theorems (our own).

**Wikipedia:** [Hyers–Ulam–Rassias stability](https://en.wikipedia.org/wiki/Hyers%E2%80%93Ulam%E2%80%93Rassias_stability). It says: “The stability problem of functional equations originated from a question of Stanisław Ulam, posed in 1940, concerning the stability of group homomorphisms.”

**Sources:**

- S.-M. Jung, Hyers–Ulam–Rassias Stability of Functional Equations in Nonlinear Analysis (2011)

### Metzler sign structure lets positive weighted row sums test stability

**Remember:** Nonnegative off-diagonals make Av &lt; 0 (v &gt; 0) push every scaled Gershgorin disk into Re z &lt; 0.

*Rules out counterexamples.* Rank \#13077. MSC 34D20 (Stability of solutions to ordinary differential equations). arXiv math.DS. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A real square matrix is Metzler if every entry off the main diagonal is nonnegative; the diagonal may have any sign. Then each row sum equals the diagonal entry plus the Gershgorin radius, the sum of the absolute values of the other entries in that row.

**Problem.** If A is Metzler and a vector v with positive entries satisfies Av &lt; 0 entry by entry, the system x′ = Ax decays exponentially.

**How the definition helps.** Dividing each coordinate by the matching entry of v keeps the matrix Metzler and makes every row sum negative (our own). So every Gershgorin disk lies in the open left half-plane, which gives exponential decay. Without the Metzler condition it fails: rows (1, −2) and (0, −1) have negative row sums but eigenvalue 1 (our own).

**Paper or page:** [Qualitative analysis of solutions to mixed-order positive linear coupled systems with bounded or unbounded delays](https://arxiv.org/abs/2208.10706v2). It says: “There exists a vector λ ≻ 0 such that Aλ ≺ 0.”

**Sources:** none listed.

### Action integrals stay adiabatically invariant under slow parameter drift

**Remember:** When a Hamiltonian parameter drifts at rate ε, the phase-space action ∮ p dq stays within O(ε) over time 1/ε.

*Makes the theorem clean to state or prove.* Rank \#2432. MSC 34E13 (Multiple scale methods for ordinary differential equations), 34E10, 70H05. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a 1-degree-of-freedom Hamiltonian ODE H(q, p; λ(εt)) with slowly varying parameter λ(εt), the action variable I = (2π)<sup>−1</sup> ∮ p dq is the phase-space area enclosed by a frozen-λ periodic orbit divided by 2π.

**Problem.** Classical adiabatic invariance theorem (Burgers–Kruskal–Arnold): along trajectories away from separatrices, I(t) remains within O(ε) of I(0) over long times O(1/ε) (and exponentially close for analytic systems with fixed endpoints).

**How the definition helps.** Transforming to frozen action–angle coordinates (I, θ) turns the slow drift into I′ = −ε λ′ ∂S/∂θ, whose angle average vanishes identically (our own). Fast angle averaging cancels the leading O(1) drift, leaving only O(ε) bounded oscillations over O(1/ε) time (our own).

**Wikipedia:** [Adiabatic invariant](https://en.wikipedia.org/wiki/Adiabatic_invariant). It says: “A property of a physical system, such as the entropy of a gas, that stays approximately constant when changes occur slowly is called an adiabatic invariant.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (2nd ed., 1989)
- A. I. Neishtadt, Averaging method and adiabatic invariants (1984)

### Tikhonov's reduced and boundary-layer split solves slow–fast ODEs

**Remember:** Freezing slow states isolates the fast boundary layer, driving solutions onto the reduced algebraic ODE.

*Makes the theorem clean to state or prove.* Rank \#2454. MSC 34E15 (Singular perturbations for ordinary differential equations), 34D05. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For the slow–fast system x′ = f(t, x, y), εy′ = g(t, x, y), setting ε = 0 gives the reduced system x′ = f(t, x, φ(t, x)) on a root y = φ(t, x) of g = 0, while rescaling τ = t/ε at frozen (t<sub>0</sub>, x<sub>0</sub>) gives the fast boundary-layer ODE dy/dτ = g(t<sub>0</sub>, x<sub>0</sub>, y).

**Problem.** Tikhonov's theorem: if y = φ(t, x) is an isolated asymptotically stable equilibrium of the boundary-layer ODE and y(0) lies in its basin of attraction, then (x\_ε, y\_ε) converges uniformly to (x̄, φ(t, x̄)) on \[δ, T\] for every δ &gt; 0.

**How the definition helps.** Splitting the ODE into an O(ε) fast relaxation layer and an algebraic-differential slow flow reduces stability verification to the frozen-parameter equilibrium y = φ(t, x) (our own). Exponential contraction inside the layer traps y\_ε near φ(t, x\_ε) for all remaining O(1) time (our own).

**Wikipedia:** [Tikhonov's theorem (dynamical systems)](https://en.wikipedia.org/wiki/Tikhonov%27s_theorem_%28dynamical_systems%29). It says: “Tikhonov's theorem on dynamical systems is a result on stability of solutions of systems of differential equations. It has applications to chemical kinetics.”

**Sources:**

- A. N. Tikhonov, Systems of differential equations containing small parameters in the derivatives, Mat. Sb. 31 (1952), 575–586
- F. Verhulst, Methods and Applications of Singular Perturbations (2005)

### Airy's equation models simple turning points and gives WKB connection rules

**Remember:** Rescaling ε<sup>2</sup> y″ = Q(x)y at a simple zero of Q yields y″ = xy, whose Airy functions connect WKB branches.

*True by definition.* Rank \#2469. MSC 34E20 (Singular perturbations, turning point theory, WKB methods for ordinary differential equations), 33C10. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** At a simple turning point x<sub>0</sub> where Q(x<sub>0</sub>) = 0 and Q′(x<sub>0</sub>) ≠ 0 in ε<sup>2</sup> y″ = Q(x)y, linearizing Q(x) ≈ α(x − x<sub>0</sub>) and rescaling z = (α/ε<sup>2</sup>)<sup>1/3</sup>(x − x<sub>0</sub>) reduces the ODE to Airy's equation d<sup>2</sup> y/dz<sup>2</sup> − zy = 0 with independent solutions Ai(z) and Bi(z).

**Problem.** Matching the exact large-\|z\| asymptotics of Ai(z) and Bi(z) to the outer WKB expansions on both sides of x<sub>0</sub> yields the universal linear connection formulas linking exponentially decaying solutions to π/4-shifted oscillatory waves (and Langer's uniform Airy approximation).

**How the definition helps.** WKB fails at Q = 0 because the Q<sup>−1/4</sup> amplitude blows up, leaving the relative phase across the barrier undetermined (our own). Airy's equation is the simplest canonical ODE with a turning point, so solving it once via contour integrals fixes the connection constants for every smooth simple turning point (our own).

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “the Airy equation is the simplest second-order linear differential equation with a turning point (a point where the character of the solutions changes from oscillatory to exponential).”

**Sources:**

- F. W. J. Olver, Asymptotics and Special Functions (1974)
- W. Wasow, Linear Turning Point Theory (1985)

### Slow manifolds compress stiff ODEs onto low-dimensional attracting surfaces

**Remember:** An invariant slow manifold O(ε)-close to {g = 0} captures long-term stiff ODE flow in lower dimension.

*Makes the theorem clean to state or prove.* Rank \#4055. MSC 34E15 (Singular perturbations for ordinary differential equations), 34C45. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a multi-scale ODE εy′ = g(x, y), x′ = f(x, y), a slow manifold is a smooth invariant manifold y = h\_ε(x) lying O(ε)-close to a branch of the critical manifold {g = 0} along which trajectories evolve on the slow time scale.

**Problem.** Geometric singular perturbation theory: away from folds where ∂<sub>y</sub> g is singular, trajectories rapidly collapse along fast fibers onto the slow manifold, reducing stiff high-dimensional ODEs to an asymptotic series x′ = f(x, h<sub>0</sub>(x) + εh<sub>1</sub>(x) + …).

**How the definition helps.** Expressing the slow manifold as a graph y = h\_ε(x) turns the invariance condition ε(Dh\_ε)f(x, h\_ε) = g(x, h\_ε) into an explicit algebraic recursion for h<sub>0</sub>, h<sub>1</sub>, h<sub>2</sub>, … without solving differential equations (our own). This rigorously refines the quasi-steady-state approximation to arbitrary order in ε (our own).

**Wikipedia:** [Slow manifold](https://en.wikipedia.org/wiki/Slow_manifold). It says: “One of the main methods of simplifying dynamical systems, is to reduce the dimension of the system to that of the slow manifold”

**Sources:**

- N. Fenichel, Geometric singular perturbation theory for ordinary differential equations, J. Differential Equations 31 (1979), 53–98
- C. Kuehn, Multiple Time Scale Dynamics (2015)

### Matched inner and outer scales resolve singular boundary layers

**Remember:** Stretching a thin boundary layer by ξ = x/ε restores the highest derivative, then matches the outer ODE.

*Makes the theorem clean to state or prove.* Rank \#5952. MSC 34E15 (Singular perturbations for ordinary differential equations), 34B08, 70K60. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a singularly perturbed BVP like εy″ + a(x)y′ + b(x)y = 0 on \[0, 1\], the outer expansion sets ε → 0 directly (dropping y″), while the inner expansion rescales the boundary layer by ξ = x/ε to restore the highest derivative; matching equates the outer limit as x → 0 with the inner limit as ξ → ∞.

**Problem.** When a(x) &gt; 0 on \[0, 1\], combining the inner boundary-layer solution at x = 0 and the outer reduced solution satisfying y(1) via van Dyke matching yields a composite approximation uniformly accurate to O(ε) on all of \[0, 1\].

**How the definition helps.** Setting ε = 0 drops the order from two to one, so one boundary condition cannot be met; stretching ξ = x/ε makes εy″ and a(0)y′ balance inside the O(ε) layer (our own). Matching on the overlap region fixes the free constants and subtracting the common part yields one uniformly valid formula (our own).

**Wikipedia:** [Method of matched asymptotic expansions](https://en.wikipedia.org/wiki/Method_of_matched_asymptotic_expansions). It says: “finding several different approximate solutions, each of which is valid (i.e. accurate) for part of the range of the independent variable, and then combining these different solutions together”

**Sources:**

- W. Eckhaus, Asymptotic Analysis of Singular Perturbations (1979)
- M. H. Holmes, Introduction to Perturbation Methods (2nd ed., 2013)

### EBK phase quantization counts semiclassical eigenvalues across turning points

**Remember:** Adding a π/2 Maslov phase jump at each turning point makes the WKB action integral quantize eigenvalues.

*True by definition.* Rank \#5981. MSC 34E20 (Singular perturbations, turning point theory, WKB methods for ordinary differential equations), 81Q20. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a bound-state Sturm–Liouville or Schrödinger ODE ε<sup>2</sup> y″ + (E − V(x))y = 0 between two simple turning points a &lt; b, the Bohr–Sommerfeld / Einstein–Brillouin–Keller (EBK) condition requires ∫<sub>a</sub><sup>b</sup> √(E − V(x)) dx = (n + 1/2)πε (with general Maslov index μ/4 for caustic jumps).

**Problem.** The EBK quantization condition yields the asymptotic discrete eigenvalues E<sub>n</sub> as ε → 0 (or n → ∞) with O(ε<sup>2</sup>) accuracy, reproducing harmonic-oscillator and Coulomb spectra exactly.

**How the definition helps.** Connecting the exponentially decaying WKB solutions outside \[a, b\] through Airy turning-point formulas shifts the oscillatory phase by −π/4 at each end (our own). Requiring the two interior waves to match constructively forces the total phase to equal (n + 1/2)π in one algebraic line (our own).

**Wikipedia:** [Einstein–Brillouin–Keller method](https://en.wikipedia.org/wiki/Einstein%E2%80%93Brillouin%E2%80%93Keller_method). It says: “EBK quantization is an improvement from Bohr–Sommerfeld quantization which did not consider the caustic phase jumps at classical turning points.”

**Sources:**

- J. B. Keller, Corrected Bohr–Sommerfeld quantum conditions for nonseparable systems, Ann. Phys. 4 (1958), 180–188
- M. V. Fedoryuk, Asymptotic Analysis: Linear Ordinary Differential Equations (1993)

### Two-scale homogenization averages rapidly oscillating ODE coefficients

**Remember:** Solving a periodic fast-cell ODE in y = x/ε replaces a(x/ε) by its constant harmonic mean a\*.

*True by definition.* Rank \#8619. MSC 34E13 (Multiple scale methods for ordinary differential equations), 35B27, 34E10. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an ODE with rapidly oscillating periodic coefficient −(a(x/ε)u\_ε′)′ = f(x), asymptotic homogenization introduces the fast variable y = x/ε, expands u\_ε(x) = u<sub>0</sub>(x) + εu<sub>1</sub>(x, x/ε) + …, and defines the homogenized coefficient a\* from the periodic cell problem.

**Problem.** As ε → 0, solutions u\_ε converge uniformly to the solution u<sub>0</sub> of the constant-coefficient homogenized ODE −(a\* u<sub>0</sub>′)′ = f, where a\* = (∫<sub>0</sub><sup>1</sup> a(y)<sup>−1</sup> dy)<sup>−1</sup> is the harmonic mean rather than the arithmetic mean.

**How the definition helps.** Separating derivatives via d/dx → ∂<sub>x</sub> + ε<sup>−1</sup>∂<sub>y</sub> makes the O(ε<sup>−1</sup>) cell equation solvable explicitly in 1D for ∂<sub>y</sub> u<sub>1</sub> in terms of u<sub>0</sub>′ (our own). Averaging the O(1) flux condition over one fast period then eliminates u<sub>1</sub> and yields the exact effective coefficient a\* (our own).

**Wikipedia:** [Asymptotic homogenization](https://en.wikipedia.org/wiki/Asymptotic_homogenization). It says: “Frequently, inhomogeneous materials (such as composite materials) possess microstructure and therefore they are subjected to loads or forcings which vary on a length scale which is far bigger than the characteristic length scale of the microstructure.”

**Sources:**

- A. Bensoussan, J.-L. Lions, and G. Papanicolaou, Asymptotic Analysis for Periodic Structures (1978)
- G. A. Pavliotis and A. M. Stuart, Multiscale Methods: Averaging and Homogenization (2008)

### Independent fast and slow times kill secular growth in multiple scales

**Remember:** Treating fast t and slow τ = εt as independent lets solvability conditions cancel secular t-growth.

*Makes the theorem clean to state or prove.* Rank \#9216. MSC 34E13 (Multiple scale methods for ordinary differential equations), 34C15, 35B25. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Multiple-scale analysis lifts an ODE solution y(t; ε) to a function Y(t, τ; ε) of independent fast time t and slow time τ = εt, replacing d/dt by ∂<sub>t</sub> + ε∂\_τ in the perturbation expansion.

**Problem.** For weakly nonlinear oscillators such as the Duffing or van der Pol equations y″ + y + εh(y, y′) = 0, eliminating resonant secular terms at O(ε) yields slow amplitude-and-phase ODEs in τ that remain uniformly accurate over times of order 1/ε.

**How the definition helps.** A naive power series in ε produces unbounded t cos t terms that break down at t \~ 1/ε (our own). Lifting to two independent time variables introduces slow-modulation freedom whose solvability condition cancels resonant forcing, turning secular breakdown into explicit slow amplitude/frequency drift (our own).

**Wikipedia:** [Multiple-scale analysis](https://en.wikipedia.org/wiki/Multiple-scale_analysis). It says: “introducing fast-scale and slow-scale variables for an independent variable, and subsequently treating these variables, fast and slow, as if they are independent.”

**Sources:**

- J. Kevorkian and J. D. Cole, Multiple Scale and Singular Perturbation Methods (1996)
- C. M. Bender and S. A. Orszag, Advanced Mathematical Methods for Scientists and Engineers (1978)

### Gevrey factorial bounds classify formal ODE divergence and optimal error

**Remember:** Bounding \|a<sub>n</sub>\| ≤ C A<sup>n</sup> (n!)<sup>s</sup> pins down the exact k-summability level and exp(−c/ε<sup>1/s</sup>) truncation error.

*Makes the theorem clean to state or prove.* Rank \#9244. MSC 34E05 (Asymptotic expansions of solutions to ordinary differential equations), 34M30. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A formal series ∑ a<sub>n</sub> ε<sup>n</sup> (or smooth function via its derivatives) has Gevrey order s &gt; 0 if \|a<sub>n</sub>\| ≤ C A<sup>n</sup> (n!)<sup>s</sup> for constants C, A &gt; 0, interpolating strictly between convergent analytic series (s = 0) and arbitrary smooth expansions.

**Problem.** Ramis–Sibuya Gevrey theorem: every formal power-series solution of an analytic ODE belongs to a sharp Gevrey class determined by its Newton polygon slopes, guaranteeing exponentially small optimal remainder O(exp(−c/\|ε\|<sup>1/s</sup>)) on sectors.

**How the definition helps.** Measuring factorial growth by the exponent s separates distinct exponential scales in irregular or singularly perturbed ODEs (our own). Minimizing A<sup>n</sup> (n!)<sup>s</sup> \|ε\|<sup>n</sup> over n by Stirling's formula immediately gives the optimal truncation index and exponential error bound (our own).

**Wikipedia:** [Gevrey class](https://en.wikipedia.org/wiki/Gevrey_class). It says: “the Gevrey classes on a domain Ω⊆ℝn, introduced by Maurice Gevrey, are spaces of functions 'between' the space of analytic functions Cω(Ω) and the space of smooth (infinitely differentiable) functions C∞(Ω).”

**Sources:**

- J.-P. Ramis, Séries divergentes et théories asymptotiques (1993)
- W. Balser, Formal Power Series and Linear Systems of Meromorphic Ordinary Differential Equations (2000)

### Internal set theory replaces ε → 0 ODE limits with one fixed infinitesimal

**Remember:** Nelson's I, S, T axioms let singular-perturbation ODE proofs work with one fixed infinitesimal ε &gt; 0.

*Makes the theorem clean to state or prove.* Rank \#9263. MSC 34E18 (Methods of nonstandard analysis for ordinary differential equations), 03H05, 34E15. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Edward Nelson's Internal Set Theory (IST) enriches ZFC with the unary predicate 'standard' and the axioms of Idealization, Standardization, and Transfer, providing infinitesimal and unlimited reals directly inside ℝ without constructing ultrapowers.

**Problem.** Fixing a single positive infinitesimal ε turns singular-perturbation theorems (including Benoît–Callot–Diener–Diener's original discovery and proof of canards) into geometric statements about one ODE whose standard conclusions transfer automatically to all small real ε &gt; 0.

**How the definition helps.** Instead of juggling nested (ε, δ, η) quantifier blocks across matching regions, IST treats infinitely small parameters as ordinary nonzero numbers satisfying all classical ODE theorems by Transfer (our own). Standardizing back at the end recovers classical ε → 0 asymptotics with minimal bookkeeping (our own).

**Wikipedia:** [Internal set theory](https://en.wikipedia.org/wiki/Internal_set_theory). It says: “IST is an enrichment of ZFC: all axioms of ZFC are satisfied for all classical predicates, while the new unary predicate "standard" satisfies three additional axioms I, S, and T.”

**Sources:**

- E. Nelson, Internal set theory: a new approach to nonstandard analysis, Bull. Amer. Math. Soc. 83 (1977), 1165–1198
- F. Diener and M. Diener (eds.), Nonstandard Analysis in Practice (1995)

### The standard-part shadow extracts exact singular-limit ODE trajectories

**Remember:** Rounding every limited hyperreal point to its nearest standard real turns a slow–fast orbit into its exact limit.

*True by definition.* Rank \#10752. MSC 34E18 (Methods of nonstandard analysis for ordinary differential equations), 03H05, 34E15. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The standard part (or shadow) st(x) of a limited hyperreal number x ∈ \*ℝ is the unique standard real number infinitely close to x; the shadow of a limited trajectory Γ in \*ℝ<sup>n</sup> is the standard set {st(p) : p ∈ Γ}.

**Problem.** For a singularly perturbed slow–fast ODE with infinitesimal ε &gt; 0, the shadow of any limited solution curve directly equals the concatenated singular limit (horizontal fast jumps glued to reduced slow arcs), with no ε-indexed subsequence extraction.

**How the definition helps.** Collapsing each infinitesimal monad to a single standard point erases O(ε) boundary-layer thickness while keeping global curve geometry intact (our own). S-continuity on monads then implies uniform convergence to the shadow in one step (our own).

**Wikipedia:** [Standard part function](https://en.wikipedia.org/wiki/Standard_part_function). It says: “Briefly, the standard part function "rounds off" a finite hyperreal to the nearest real. It associates to every such hyperreal x, the unique real x0 infinitely close to it, i.e. x−x0 is infinitesimal.”

**Sources:**

- A. Robinson, Non-standard Analysis (1966)
- R. Lutz and M. Goze, Nonstandard Analysis: A Practical Guide with Applications (1981)

### Repelling slow-manifold branches set excitable firing thresholds

**Remember:** The repelling middle branch of an excitable cubic nullcline acts as a canard separatrix for spike firing.

*Makes the theorem clean to state or prove.* Rank \#11293. MSC 34E17 (Canard solutions to ordinary differential equations), 34E15. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the slow–fast FitzHugh–Nagumo ODE v′ = v − v<sup>3</sup>/3 − w + I, τw′ = v + a − bw (with τ ≫ 1), the middle repelling branch of the cubic v-nullcline perturbs to a repelling slow manifold separating immediate decay from large-amplitude excursions.

**Problem.** Trajectories starting on opposite sides of the repelling slow manifold (a maximal canard threshold curve) diverge exponentially: subthreshold perturbations relax directly to rest while superthreshold perturbations fire a full relaxation spike before returning.

**How the definition helps.** Identifying the threshold with the repelling slow manifold rather than a vague heuristic barrier explains all-or-none excitability and graded intermediate canard spikes in planar slow–fast ODEs (our own). In three dimensions, folded-node canards along the same repelling sheet organize mixed-mode oscillations (our own).

**Wikipedia:** [FitzHugh–Nagumo model](https://en.wikipedia.org/wiki/FitzHugh%E2%80%93Nagumo_model). It says: “It is an example of a relaxation oscillator because, if the external stimulus Iext exceeds a certain threshold value, the system will exhibit a characteristic excursion in phase space, before the variables v and w relax back to their rest values.”

**Sources:**

- M. Desroches et al., Mixed-mode oscillations with multiple time scales, SIAM Rev. 54 (2012), 211–288
- C. Kuehn, Multiple Time Scale Dynamics (2015)

### Nonstandard overspill extends infinitesimal boundary-layer matches automatically

**Remember:** An internal ODE bound valid on all infinitesimal times must spill over into an appreciable overlap region.

*Makes the theorem clean to state or prove.* Rank \#11905. MSC 34E18 (Methods of nonstandard analysis for ordinary differential equations), 03H05, 34E15. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The overspill (Robinson's permanence) principle states that if an internal predicate holds for every infinitesimal positive number (or every standard natural number), then it must continue to hold up to some non-infinitesimal positive number (or unlimited hyperinteger).

**Problem.** In nonstandard singular perturbations, if an inner boundary-layer expansion matches the outer reduced solution throughout the infinitesimal halo of the layer, overspill guarantees a genuine intermediate overlap domain where both expansions agree.

**How the definition helps.** Because the set of infinitesimals is external rather than internal, no internal inequality can stop holding exactly at the edge of the infinitesimal halo (our own). This proves Kaplun's overlap/matching principle for ODE boundary layers in two lines without constructing intermediate gauge functions (our own).

**Wikipedia:** [Overspill](https://en.wikipedia.org/wiki/Overspill). It says: “overspill (referred to as overflow by Goldblatt (1998, p. 129)) is a widely used proof technique. It is based on the fact that the set of standard natural numbers N is not an internal subset of the internal set \*N of hypernatural numbers.”

**Sources:**

- R. Goldblatt, Lectures on the Hyperreals (1998)
- I. P. van den Berg, Nonstandard Asymptotic Analysis (1987)

### The infinitesimal generator turns random ODE averages into backward PDEs

**Remember:** Defining (𝒜f)(x) = b·∇f + ½ Tr(σσ<sup>T</sup> D<sup>2</sup> f) makes u(t, x) = E<sub>x</sub>\[f(X<sub>t</sub>)\] solve ∂<sub>t</sub> u = 𝒜u.

*True by definition.* Rank \#1823. MSC 34F05 (Ordinary differential equations and systems with randomness), 60J35, 60H10. arXiv math.PR, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The infinitesimal generator of a diffusion solving dX<sub>t</sub> = b(X<sub>t</sub>) dt + σ(X<sub>t</sub>) dW<sub>t</sub> is the second-order operator (𝒜f)(x) = lim<sub>t→0⁺</sub> (E<sub>x</sub>\[f(X<sub>t</sub>)\] − f(x))/t = b(x)·∇f(x) + ½ Tr(σ(x)σ(x)<sup>T</sup> D<sup>2</sup> f(x)).

**Problem.** Expected observables u(t, x) = E<sub>x</sub>\[f(X<sub>t</sub>)\] satisfy the deterministic Kolmogorov backward equation ∂<sub>t</sub> u = 𝒜u with u(0, x) = f(x), while its formal L<sup>2</sup> adjoint 𝒜\* drives the Fokker–Planck density equation ∂<sub>t</sub> ρ = 𝒜\*ρ.

**How the definition helps.** Differentiating the Markov semigroup (P<sub>t</sub> f)(x) = E<sub>x</sub>\[f(X<sub>t</sub>)\] at t = 0 packages all infinitesimal drift and diffusion data into one linear differential operator 𝒜 (our own). Duality ⟨P<sub>t</sub> f, ρ⟩ = ⟨f, P<sub>t</sub>\* ρ⟩ then unifies backward expectation PDEs and forward probability-density evolution (our own).

**Wikipedia:** [Infinitesimal generator (stochastic processes)](https://en.wikipedia.org/wiki/Infinitesimal_generator_%28stochastic_processes%29). It says: “The generator is used in evolution equations such as the Kolmogorov backward equation, which describes the evolution of statistics of the process; its L2 Hermitian adjoint is used in evolution equations such as the Fokker–Planck equation”

**Sources:**

- A. Kolmogorov, Über die analytischen Methoden in der Wahrscheinlichkeitsrechnung, Math. Ann. 104 (1931), 415–458
- I. Karatzas and S. E. Shreve, Brownian Motion and Stochastic Calculus (2nd ed., 1991)

### Oseledets Lyapunov spectra detect dynamical bifurcations in random ODEs

**Remember:** Almost-sure Oseledets subspaces give constant Lyapunov exponents whose sign flips mark D-bifurcations.

*Makes the theorem clean to state or prove.* Rank \#3105. MSC 34F10 (Bifurcation of solutions to ordinary differential equations involving randomness), 37H15, 34D08. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For the linearized cocycle Φ(t, ω) of a random ODE over an ergodic invariant measure, the Oseledets splitting decomposes ℝ<sup>n</sup> into covariant random subspaces E<sub>i</sub>(ω) on which t<sup>−1</sup> ln ‖Φ(t, ω)v‖ → λ<sub>i</sub> almost surely.

**Problem.** Oseledets' multiplicative ergodic theorem guarantees deterministic constant Lyapunov exponents λ<sub>1</sub> &gt; … &gt; λ<sub>p</sub> almost surely, characterizing dynamical (D-)bifurcations of random ODEs as parameter crossings where λ<sub>1</sub>(α) passes through zero.

**How the definition helps.** Random matrices do not share common eigenvectors across time, making naive eigenvalue stability tests meaningless (our own). Covariant Oseledets subspaces replace fixed eigenspaces with noise-adapted frames along which growth rates average out to sharp bifurcation invariants (our own).

**Wikipedia:** [Oseledets theorem](https://en.wikipedia.org/wiki/Oseledets_theorem). It says: “the multiplicative ergodic theorem, or Oseledets theorem provides the theoretical background for computation of Lyapunov exponents of a nonlinear dynamical system.”

**Sources:**

- V. I. Oseledets, A multiplicative ergodic theorem, Trans. Moscow Math. Soc. 19 (1968), 197–231
- L. Arnold, Random Dynamical Systems (1998)

### Pullback attractors capture long-term random states from past infinity

**Remember:** Starting at t = −∞ with fixed present noise ω yields a compact random attractor tracking bifurcations.

*Makes the theorem clean to state or prove.* Rank \#6888. MSC 34F10 (Bifurcation of solutions to ordinary differential equations involving randomness), 37H20, 34F05. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a random dynamical system φ(t, ω), a pullback (random) attractor is a random compact invariant family A(ω) with φ(t, ω)A(ω) = A(θ<sub>t</sub> ω) such that dist(φ(t, θ<sub>−t</sub>ω)B, A(ω)) → 0 as t → ∞ for every bounded set B.

**Problem.** Crauel–Flandoli existence theorem: whenever a random ODE admits a compact random absorbing set, it possesses a unique pullback attractor A(ω), whose topological splitting tracks dynamical bifurcations of random ODEs.

**How the definition helps.** Sending t → +∞ forward at fixed ω makes trajectories wander endlessly with fresh future noise, preventing a fixed limiting set (our own). Pulling the starting time back to −∞ while holding the arrival fiber ω fixed lets dissipation collapse all orbits onto one well-defined random set A(ω) (our own).

**Wikipedia:** [Pullback attractor](https://en.wikipedia.org/wiki/Pullback_attractor). It says: “The basic idea is the same as for a deterministic dynamical system, but requires careful treatment because random dynamical systems are necessarily non-autonomous. This requires one to consider the notion of a pullback attractor or attractor in the pullback sense.”

**Sources:**

- H. Crauel and F. Flandoli, Attractors for random dynamical systems, Probab. Theory Related Fields 100 (1994), 365–393
- L. Arnold, Random Dynamical Systems (1998)

### Stochastic resonance matches noise escape rates to weak periodic forcing

**Remember:** Tuning noise so Kramers' well-switching rate equals half the forcing period maximizes weak-signal response.

*Makes the theorem clean to state or prove.* Rank \#6914. MSC 34F15 (Resonance phenomena for ordinary differential equations involving randomness), 34F05, 37H20. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Stochastic resonance is a cooperative effect in a periodically forced bistable random ODE dx = (−U′(x) + A cos Ωt) dt + √(2D) dW where weak forcing A cannot cross the potential barrier alone, but adding noise of intensity D synchronizes inter-well hops with the forcing.

**Problem.** When the Kramers escape rate r<sub>K</sub>(D) \~ exp(−ΔU/D) matches the forcing half-period (r<sub>K</sub>(D) ≈ Ω/π), the spectral amplification and signal-to-noise ratio peak sharply at a nonzero optimal noise level D\* rather than decaying monotonically.

**How the definition helps.** Replacing the full continuous bistable SDE by a two-state Markov switching process with periodically modulated Kramers rates yields a closed formula for the output power spectrum (our own). Differentiating that rate-matching formula immediately locates the resonant noise peak D\* (our own).

**Wikipedia:** [Stochastic resonance](https://en.wikipedia.org/wiki/Stochastic_resonance). It says: “The nonlinear system, immersed in a certain level of stochastic background noise, becomes sensitive to external perturbations that would be too weak to influence it in the absence of such noise.”

**Sources:**

- R. Benzi, A. Sutera, and A. Vulpiani, The mechanism of stochastic resonance, J. Phys. A 14 (1981), L453–L457
- L. Gammaitoni, P. Hänggi, P. Jung, and F. Marchesoni, Stochastic resonance, Rev. Mod. Phys. 70 (1998), 223–287

### Polynomial chaos projects random-parameter ODEs onto orthogonal modes

**Remember:** Expanding X(t, ξ) in polynomials orthogonal to the law of ξ turns a random ODE into deterministic mode ODEs.

*True by definition.* Rank \#10032. MSC 34F05 (Ordinary differential equations and systems with randomness), 60H35, 74S60. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an ODE x′ = f(x, ξ) with random parameters ξ, a generalized polynomial chaos expansion writes x(t, ξ) = ∑<sub>k≥0</sub> c<sub>k</sub>(t) Ψ<sub>k</sub>(ξ), where {Ψ<sub>k</sub>} are polynomials orthogonal with respect to the probability distribution of ξ.

**Problem.** Cameron–Martin / Xiu–Karniadakis theorem: stochastic Galerkin projection yields a coupled deterministic ODE system for the coefficients c<sub>k</sub>(t) whose truncated sums converge mean-square (and exponentially for smooth dependence on ξ) without Monte Carlo sampling.

**How the definition helps.** Orthogonality of {Ψ<sub>k</sub>} decouples the expectation integrals of linear terms and converts statistical moments (mean c<sub>0</sub>, variance ∑<sub>k≥1</sub> c<sub>k</sub><sup>2</sup> ‖Ψ<sub>k</sub>‖<sup>2</sup>) into immediate algebraic formulas (our own). Choosing the Askey family matching the distribution of ξ gives spectral convergence rates (our own).

**Wikipedia:** [Polynomial chaos](https://en.wikipedia.org/wiki/Polynomial_chaos). It says: “Polynomial chaos (PC), also called polynomial chaos expansion (PCE) and Wiener chaos expansion, is a method for representing a random variable in terms of a polynomial function of other random variables. The polynomials are chosen to be orthogonal with respect to the joint probability distribution of these random variables.”

**Sources:**

- N. Wiener, The homogeneous chaos, Amer. J. Math. 60 (1938), 897–936
- D. Xiu and G. E. Karniadakis, The Wiener–Askey polynomial chaos for stochastic differential equations, SIAM J. Sci. Comput. 24 (2002), 619–644

### Stochastic parametric pumping amplifies modes at twice the natural frequency

**Remember:** Random stiffness fluctuations destabilize a damped oscillator through their spectral power at frequency 2ω<sub>0</sub>.

*Makes the theorem clean to state or prove.* Rank \#11303. MSC 34F15 (Resonance phenomena for ordinary differential equations involving randomness), 34F05, 34D08. arXiv math.DS, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A stochastically pumped parametric oscillator x″ + 2ζω<sub>0</sub> x′ + ω<sub>0</sub><sup>2</sup>(1 + ε ξ(t))x = 0 modulates the restoring stiffness by a stationary random fluctuation ξ(t) with power spectral density S\_ξ(ω).

**Problem.** Stratonovich–Khasminskii stochastic averaging theorem: the top Lyapunov exponent shifts by +(ε<sup>2</sup> ω<sub>0</sub><sup>2</sup> / 8) S\_ξ(2ω<sub>0</sub>), causing exponential parametric resonance whenever noise power near twice the natural frequency 2ω<sub>0</sub> overcomes linear damping ζ.

**How the definition helps.** Transforming to rotating amplitude–phase coordinates isolates a slowly varying radial drift driven by quadratic correlations of ξ(t) cos(2ω<sub>0</sub> t) (our own). By the Wiener–Khinchin theorem, averaging those correlations depends solely on the single spectral value S\_ξ(2ω<sub>0</sub>) (our own).

**Wikipedia:** [Parametric oscillator](https://en.wikipedia.org/wiki/Parametric_oscillator). It says: “A parametric oscillator is a driven harmonic oscillator in which the oscillations are driven by varying some parameters of the system at some frequencies, typically different from the natural frequency of the oscillator.”

**Sources:**

- R. L. Stratonovich, Topics in the Theory of Random Noise, Vol. II (1967)
- M. F. Dimentberg, Statistical Dynamics of Nonlinear and Time-Varying Systems (1988)

### Noise-induced order flips Lyapunov exponents via stochastic transitions

**Remember:** Noise alone can drive the top Lyapunov exponent negative or split stationary densities cleanly.

*Rules out counterexamples.* Rank \#11924. MSC 34F10 (Bifurcation of solutions to ordinary differential equations involving randomness), 37H20. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A noise-induced transition (including noise-induced order and stochastic P-bifurcations) occurs when varying noise intensity alone changes the sign of the top Lyapunov exponent or alters the modality of the stationary probability density.

**Problem.** In nonlinear random ODEs and maps (such as the Matsumoto–Tsuda Belousov–Zhabotinsky model and multiplicative-noise pitchfork systems), increasing noise can stabilize unstable equilibria, create bimodal stationary densities, or turn chaotic dynamics ordered.

**How the definition helps.** Unlike deterministic perturbations that merely smear attractors slightly, state-dependent noise alters effective Itô drift and mixes contracting and expanding phase-space regions (our own). Tracking both stationary-density shape (P-bifurcation) and Lyapunov sign (D-bifurcation) prevents mistaking noise for passive blurring (our own).

**Wikipedia:** [Noise-induced order](https://en.wikipedia.org/wiki/Noise-induced_order). It says: “In this model, adding noise to the system causes a transition from a "chaotic" behaviour to a more "ordered" behaviour”

**Sources:**

- K. Matsumoto and I. Tsuda, Noise-induced order, J. Stat. Phys. 31 (1983), 87–106
- W. Horsthemke and R. Lefever, Noise-Induced Transitions (1984)

### Strongly continuous semigroups generalize exp(tA) to Banach-space ODEs

**Remember:** Requiring T(t)x → x pointwise as t → 0⁺ extends exp(tA) to unbounded generators via Hille–Yosida resolvents.

*Makes the theorem clean to state or prove.* Rank \#628. MSC 34G10 (Linear differential equations in abstract spaces), 47D06. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A C₀-semigroup on a Banach space X is a family of bounded operators T(t) (t ≥ 0) with T(0) = I, T(t + s) = T(t)T(s), and ‖T(t)x − x‖ → 0 as t → 0⁺ for each x ∈ X. Its infinitesimal generator is Ax = lim<sub>t→0⁺</sub> (T(t)x − x)/t on the domain D(A) where this limit exists.

**Problem.** Hille–Yosida theorem: a densely defined closed operator A generates a C₀-semigroup solving u′ = Au on X if and only if its resolvents satisfy ‖(λI − A)⁻ⁿ‖ ≤ M/(λ − ω)ⁿ for all λ &gt; ω and n ≥ 1.

**How the definition helps.** Weakening operator-norm continuity to pointwise strong continuity admits unbounded differential operators as generators while keeping unique classical solutions u(t) = T(t)u₀ for all u₀ ∈ D(A) (our own). The Laplace transform of T(t) is the resolvent (λI − A)⁻¹, linking generation directly to resolvent estimates (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “strongly continuous semigroups provide solutions of linear constant coefficient ordinary differential equations in Banach spaces.”

**Sources:**

- K.-J. Engel and R. Nagel, One-Parameter Semigroups for Linear Evolution Equations (2000)
- A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (1983)

### Aubin–Lions compactness extracts convergent nonlinear evolution limits

**Remember:** Combining compact spatial embedding X<sub>0</sub> ↪︎↪︎ X with bounded u′ in X<sub>1</sub> gives strong L<sup>p</sup>(0, T; X) compactness.

*Makes the theorem clean to state or prove.* Rank \#2490. MSC 34G20 (Nonlinear differential equations in abstract spaces), 46B50, 74H20. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given Banach spaces X<sub>0</sub> ↪︎↪︎ X ↪︎ X<sub>1</sub> where the first embedding is compact and the second continuous, consider the Bochner-Sobolev space W = {u ∈ L<sup>p</sup>(0, T; X<sub>0</sub>) : u′ ∈ L<sup>q</sup>(0, T; X<sub>1</sub>)} (1 ≤ p &lt; ∞, q ≥ 1).

**Problem.** Aubin–Lions–Simon lemma: W embeds compactly into L<sup>p</sup>(0, T; X) (and into C(\[0, T\]; X) when p = ∞ and q &gt; 1), guaranteeing a strongly convergent subsequence of Galerkin approximations to pass through nonlinear terms.

**How the definition helps.** Weak convergence in reflexive spaces does not preserve nonlinear functions like u<sup>3</sup> or u·∇u, stalling existence proofs for nonlinear abstract ODEs (our own). Controlling u in a compactly embedded spatial space X<sub>0</sub> while bounding u′ even in a very weak dual space X<sub>1</sub> upgrades weak limits to strong convergence in X (our own).

**Wikipedia:** [Aubin–Lions lemma](https://en.wikipedia.org/wiki/Aubin%E2%80%93Lions_lemma). It says: “Typically, to prove the existence of solutions one first constructs approximate solutions (for example, by a Galerkin method or by mollification of the equation), then uses the compactness lemma to show that there is a convergent subsequence of approximate solutions whose limit is a solution.”

**Sources:**

- J.-P. Aubin, Un théorème de compacité, C. R. Acad. Sci. Paris 256 (1963), 5042–5044
- J. Simon, Compact sets in the space L<sup>p</sup>(0, T; B), Ann. Mat. Pura Appl. 146 (1987), 65–96

### Bochner spaces turn Banach-space ODE trajectories into single points

**Remember:** Norming u : \[0, T\] → X by (∫ ‖u(t)‖<sub>X</sub><sup>p</sup> dt)<sup>1/p</sup> brings Banach fixed-point and weak-limit tools to evolutions.

*Makes the theorem clean to state or prove.* Rank \#4074. MSC 34G20 (Nonlinear differential equations in abstract spaces), 46E40, 34G10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a Banach space X and 1 ≤ p ≤ ∞, the Bochner space L<sup>p</sup>(0, T; X) consists of strongly measurable maps u : \[0, T\] → X whose pointwise norm t ↦ ‖u(t)‖<sub>X</sub> belongs to L<sup>p</sup>(0, T), equipped with the norm ‖u‖<sub>L<sup>p</sup>(0,T;X)</sub> = ‖‖u(·)‖<sub>X</sub>‖<sub>L<sup>p</sup></sub>.

**Problem.** L<sup>p</sup>(0, T; X) is a complete Banach space (and reflexive when 1 &lt; p &lt; ∞ and X is reflexive), allowing weak derivatives u′ ∈ L<sup>q</sup>(0, T; Y), energy estimates, and fixed-point theorems to solve linear and nonlinear abstract evolution equations.

**How the definition helps.** Treating an entire time-evolving function u(t) ∈ X as one element of a complete Banach space turns time-dependent PDEs into single abstract ODEs u′(t) = F(t, u(t)) (our own). Standard Lebesgue, Hölder, and weak-compactness theorems then lift directly to space-time estimates (our own).

**Wikipedia:** [Bochner space](https://en.wikipedia.org/wiki/Bochner_space). It says: “The space Lp(X) consists of (equivalence classes of) all Bochner measurable functions f with values in the Banach space X whose norm ‖f‖X lies in the standard Lp space.”

**Sources:**

- L. C. Evans, Partial Differential Equations (2nd ed., 2010)
- J. Diestel and J. J. Uhl, Vector Measures (1977)

### Lie–Trotter operator splitting composes noncommuting abstract evolutions

**Remember:** Alternating short steps (e<sup>(t/n)A</sup> e<sup>(t/n)B</sup>)<sup>n</sup> recovers e<sup>t(A+B)</sup> for unbounded noncommuting generators.

*Makes the theorem clean to state or prove.* Rank \#5046. MSC 34G10 (Linear differential equations in abstract spaces), 47D06. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For two C<sub>0</sub>-semigroup generators A and B on a Banach space X, the Lie–Trotter product approximates the combined evolution u′ = (A + B)u by alternating infinitesimal steps (T<sub>A</sub>(t/n) T<sub>B</sub>(t/n))<sup>n</sup> as n → ∞.

**Problem.** Trotter–Kato product formula: if A, B, and the closure of A + B generate contraction semigroups (for instance kinetic plus potential energy in abstract Schrödinger equations), then (e<sup>(t/n)A</sup> e<sup>(t/n)B</sup>)<sup>n</sup> x → e<sup>t(A+B)</sup> x strongly and uniformly on compact time intervals.

**How the definition helps.** Noncommuting unbounded operators cannot be factored as e<sup>tA</sup> e<sup>tB</sup>, and their domains may only overlap on a dense core (our own). Passing to the strong limit of alternating resolvent/semigroup steps cancels the O(t<sup>2</sup>/n<sup>2</sup>) commutator error over n steps, yielding both rigorous Feynman–Kac path formulas and splitting integrators (our own).

**Wikipedia:** [Lie product formula](https://en.wikipedia.org/wiki/Lie_product_formula). It says: “The Lie–Trotter product formula and the Trotter–Kato theorem extend this to certain unbounded linear operators A and B.”

**Sources:**

- H. F. Trotter, On the product of semi-groups of operators, Proc. Amer. Math. Soc. 10 (1959), 545–551
- K.-J. Engel and R. Nagel, One-Parameter Semigroups for Linear Evolution Equations (2000)

### Mild solutions remove unbounded derivatives via the semigroup Duhamel integral

**Remember:** Replacing u′ = Au + f(t, u) with u(t) = T(t)u₀ + ∫₀ᵗ T(t − s)f(s, u(s)) ds lets Banach fixed-point apply.

*Makes the theorem clean to state or prove.* Rank \#6008. MSC 34G20 (Nonlinear differential equations in abstract spaces), 34G10, 35D35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given a C₀-semigroup T(t) generated by A, a continuous curve u on \[0, T\] is a mild solution of the abstract semilinear ODE u′ = Au + f(t, u), u(0) = u₀ if u(t) = T(t)u₀ + ∫₀ᵗ T(t − s)f(s, u(s)) ds.

**Problem.** If f is continuous in t and locally Lipschitz in u on a Banach space X, every initial state u₀ ∈ X—even outside D(A)—has a unique local mild solution, which coincides with the classical solution whenever it is C¹.

**How the definition helps.** Absorbing the unbounded operator A into the bounded semigroup T(t − s) removes all derivatives from the equation, turning it into a bounded integral operator on C(\[0, T\], X) (our own). The contraction mapping theorem then yields local existence and uniqueness exactly as in finite-dimensional Picard–Lindelöf (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Any classical solution is a mild solution. A mild solution is a classical solution if and only if it is continuously differentiable.”

**Sources:**

- A. Pazy, Semigroups of Linear Operators and Applications to Partial Differential Equations (1983)
- T. Cazenave and A. Haraux, An Introduction to Semilinear Evolution Equations (1998)

### Moreau–Yosida regularization smooths evolution inclusions into Lipschitz ODEs

**Remember:** Infimal convolution φ\_λ replaces a set-valued subdifferential by a 1/λ-Lipschitz gradient ODE converging as λ → 0.

*Makes the theorem clean to state or prove.* Rank \#6042. MSC 34G25 (Evolution inclusions), 49J52, 47H05. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Moreau envelope (Moreau–Yosida regularization) of a proper lower-semicontinuous convex functional φ on a Hilbert space H is φ\_λ(u) = inf<sub>v∈H</sub> {φ(v) + (2λ)<sup>−1</sup> ‖u − v‖<sup>2}</sup> (λ &gt; 0), whose Fréchet gradient ∇φ\_λ = λ<sup>−1</sup>(I − (I + λ∂φ)<sup>−1</sup>) is (1/λ)-Lipschitz.

**Problem.** For any u<sub>0</sub> ∈ D(∂φ), classical Picard–Lipschitz solutions u\_λ of the regularized abstract ODE u\_λ′ + ∇φ\_λ(u\_λ) = 0 converge uniformly on \[0, T\] as λ → 0⁺ to the unique strong solution of the evolution inclusion u′ + ∂φ(u) ∋ 0.

**How the definition helps.** Convolving φ with a sharp quadratic parabola keeps all minimizers intact while turning an unbounded set-valued operator ∂φ into a globally Lipschitz single-valued vector field ∇φ\_λ (our own). Uniform monotonicity bounds on ‖u\_λ′‖ then pass effortlessly to the λ → 0⁺ limit (our own).

**Wikipedia:** [Moreau envelope](https://en.wikipedia.org/wiki/Moreau_envelope). It says: “The Moreau envelope (or the Moreau-Yosida regularization) Mf of a proper lower semi-continuous convex function f is a smoothed version of f.”

**Sources:**

- J.-J. Moreau, Proximité et dualité dans un espace hilbertien, Bull. Soc. Math. France 93 (1965), 273–299
- H. Brézis, Opérateurs maximaux monotones et semi-groupes de contractions dans les espaces de Hilbert (1973)

### Evolution variational inequalities encode moving convex state constraints

**Remember:** Testing ⟨u′ + Au − f, v − u⟩ ≥ 0 for all v ∈ K is identical to the normal-cone inclusion u′ + Au + N<sub>K</sub>(u) ∋ f.

*True by definition.* Rank \#6941. MSC 34G25 (Evolution inclusions), 49J40. arXiv math.AP, math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An evolution variational inequality seeks u(t) ∈ K (a closed convex constraint set in a Hilbert space) satisfying ⟨u′(t) + Au(t) − f(t), v − u(t)⟩ ≥ 0 for all v ∈ K, equivalently the evolution inclusion u′(t) + Au(t) + N<sub>K</sub>(u(t)) ∋ f(t) with normal cone N<sub>K</sub> = ∂I<sub>K</sub>.

**Problem.** Because the indicator function I<sub>K</sub> is proper convex lower-semicontinuous, unilateral obstacle, contact, and Moreau sweeping-process evolutions −u′(t) ∈ N<sub>C(t)</sub>(u(t)) inherit existence, uniqueness, and stability directly from maximal monotone inclusion theory.

**How the definition helps.** Rewriting a unilateral inequality over a moving or fixed convex set K as a subdifferential normal-cone inclusion eliminates unknown Lagrange multipliers from the formulation (our own). Contraction of projections onto K then guarantees well-posedness via implicit time-stepping (catching-up algorithm) (our own).

**Wikipedia:** [Variational inequality](https://en.wikipedia.org/wiki/Variational_inequality). It says: “a variational inequality is an inequality involving a functional, which has to be solved for all possible values of a given variable, belonging usually to a convex set.”

**Sources:**

- J.-J. Moreau, Evolution problem associated with a moving convex set in a Hilbert space, J. Differential Equations 26 (1977), 347–374
- J.-L. Lions and G. Stampacchia, Variational inequalities, Comm. Pure Appl. Math. 20 (1967), 493–519

### Iterated Lie brackets generate nonlinear controllability by Chow–Rashevskii

**Remember:** Small control loops move along Lie brackets \[f<sub>i</sub>, f<sub>j</sub>\], so bracket-generating fields steer everywhere.

*True by definition.* Rank \#3132. MSC 34H05 (Control problems involving ordinary differential equations), 93B05, 93C10. arXiv math.OC, math.DG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** For a driftless nonlinear control ODE x′ = ∑<sub>i=1</sub><sup>m</sup> u<sub>i</sub> f<sub>i</sub>(x) on a connected manifold M, the control Lie algebra Lie(f<sub>1</sub>, …, f<sub>m</sub>) is the closure of {f<sub>1</sub>, …, f<sub>m</sub>} under iterated Lie brackets \[X, Y\] = (DY)X − (DX)Y.

**Problem.** Chow–Rashevskii theorem: if Lie(f<sub>1</sub>, …, f<sub>m</sub>) spans the full tangent space T<sub>x</sub> M at every x ∈ M (the Lie algebra rank condition), then every pair of points in M can be joined by an admissible control trajectory.

**How the definition helps.** Switching piecewise-constant controls around a square loop of step ε produces a net displacement ε<sup>2</sup> \[f<sub>i</sub>, f<sub>j</sub>\](x) + O(ε<sup>3</sup>) in a direction not spanned by f<sub>i</sub> and f<sub>j</sub> themselves (like parallel parking) (our own). Closing under Lie brackets therefore captures all infinitesimal directions reachable by nonholonomic steering (our own).

**Wikipedia:** [Chow–Rashevsky theorem](https://en.wikipedia.org/wiki/Chow%E2%80%93Rashevsky_theorem). It says: “the Chow–Rashevsky theorem (also known as Chow's theorem) asserts that any two points of a connected sub-Riemannian manifold, endowed with a bracket generating distribution, are connected by a horizontal path in the manifold.”

**Sources:**

- W.-L. Chow, Über Systeme von linearen partiellen Differentialgleichungen erster Ordnung, Math. Ann. 117 (1939), 98–105
- A. A. Agrachev and Yu. L. Sachkov, Control Theory from the Geometric Viewpoint (2004)

### Control Lyapunov functions certify nonlinear stabilizability by Artstein's theorem

**Remember:** Requiring inf<sub>u</sub> (∇V·f(x, u)) &lt; 0 for x ≠ 0 guarantees a stabilizing feedback u(x) via Sontag's explicit formula.

*Makes the theorem clean to state or prove.* Rank \#3153. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93D05, 93D15. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A smooth positive-definite radially unbounded function V(x) is a control Lyapunov function (CLF) for x′ = f(x, u) if inf<sub>u</sub> (∇V(x)·f(x, u)) &lt; 0 for every x ≠ 0 (plus the small-control property as x → 0).

**Problem.** Artstein–Sontag theorem: a control-affine ODE x′ = f(x) + g(x)u is globally asymptotically stabilizable by a continuous state feedback u(x) (smooth on ℝ<sup>n</sup> ∖ {0}) if and only if it admits a control Lyapunov function, with u(x) given explicitly by Sontag's universal formula.

**How the definition helps.** Instead of guessing a feedback law u(x) and then hunting for a Lyapunov function, a CLF flips the problem: at each x, the inequality L<sub>f</sub> V + (L<sub>g</sub> V)u &lt; 0 is linear in u and solvable whenever L<sub>g</sub> V = 0 implies L<sub>f</sub> V &lt; 0 (our own). A partition of unity or Sontag's algebraic formula then stitches pointwise stabilizing inputs into one global feedback law (our own).

**Wikipedia:** [Control Lyapunov function](https://en.wikipedia.org/wiki/Control_Lyapunov_function). It says: “A control-Lyapunov function is used to test whether a system is asymptotically stabilizable, that is whether for any state x there exists a control u(x,t) such that the system can be brought to the zero state asymptotically by applying the control u.”

**Sources:**

- Z. Artstein, Stabilization with relaxed controls, Nonlinear Anal. 7 (1983), 1163–1173
- E. D. Sontag, A 'universal' construction of Artstein's theorem on nonlinear stabilization, Systems Control Lett. 13 (1989), 117–123

### Feedback linearization transforms nonlinear control ODEs into integrator chains

**Remember:** A coordinate diffeomorphism plus invertible feedback cancels nonlinearities into a controllable linear ODE.

*True by definition.* Rank \#5069. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93B18, 93C10. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A control-affine ODE x′ = f(x) + g(x)u is feedback linearizable if there exist a diffeomorphism z = Φ(x) and invertible static feedback u = α(x) + β(x)v converting it identically into a controllable linear Brunovský integrator chain z′ = Az + Bv.

**Problem.** Jakubczyk–Respondek and Hunt–Su–Meyer theorem: exact feedback linearization exists locally iff the iterated Lie-bracket distributions span{g, ad<sub>f</sub> g, …, ad<sub>f</sub><sup>k</sup> g} have constant rank, are involutive for k ≤ n − 2, and span ℝ<sup>n</sup> at k = n − 1, reducing nonlinear stabilization to linear pole placement.

**How the definition helps.** Unlike Jacobian linearization (valid only infinitesimally near an equilibrium), feedback linearization cancels nonlinear terms exactly over an entire open neighborhood (our own). Frobenius's theorem turns involutivity of the bracket distributions directly into an output function h(x) whose n − 1 Lie derivatives form the linearizing coordinates z = Φ(x) (our own).

**Wikipedia:** [Feedback linearization](https://en.wikipedia.org/wiki/Feedback_linearization). It says: “In particular, one seeks a change of coordinates z=Φ(x) and control input u=a(x)+b(x)v, so that the dynamics of x(t) in the coordinates z(t) take the form of a linear, controllable control system”

**Sources:**

- A. Isidori, Nonlinear Control Systems (3rd ed., 1995)
- B. Jakubczyk and W. Respondek, On linearization of control systems, Bull. Acad. Polon. Sci. 28 (1980), 517–522

### Differentially flat outputs parametrize nonlinear trajectories algebraically

**Remember:** Expressing x and u algebraically from a flat output y and its derivatives reduces planning to curve fitting.

*True by definition.* Rank \#7781. MSC 34H05 (Control problems involving ordinary differential equations), 93C10. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A nonlinear control ODE x′ = f(x, u) with m inputs is differentially flat if there exists an m-dimensional flat output y = h(x, u, u′, …, u<sup>(r)</sup>) such that both x and u are explicit algebraic functions of y and finitely many of its time derivatives.

**Problem.** For any flat control ODE (such as cranes, quadrotors, or cars with trailers), steering from x<sub>0</sub> to x<sub>1</sub> reduces to choosing any smooth curve y(t) matching the implied boundary derivatives, with no differential equations left to integrate.

**How the definition helps.** Differential flatness establishes a Lie–Bäcklund equivalence between the nonlinear control ODE and a trivial unconstrained system of m independent variables y(t) (our own). Every differential constraint disappears into algebraic differentiation of y(t), turning nonlinear motion planning into elementary polynomial interpolation (our own).

**Wikipedia:** [Flatness (systems theory)](https://en.wikipedia.org/wiki/Flatness_%28systems_theory%29). It says: “Flat systems have a (fictitious) flat output, which can be used to explicitly express all states and inputs in terms of the flat output and a finite number of its derivatives.”

**Sources:**

- M. Fliess, J. Lévine, P. Martin, and P. Rouchon, Flatness and defect of non-linear systems, Int. J. Control 61 (1995), 1327–1361
- J. Lévine, Analysis and Control of Nonlinear Systems: A Flatness-Based Approach (2009)

### OGY Poincaré-section nudges stabilize unstable periodic orbits inside chaos

**Remember:** Ergodic visits near an unstable periodic orbit let tiny Poincaré-map kicks hit its stable manifold.

*Makes the theorem clean to state or prove.* Rank \#7810. MSC 34H10 (Chaos control for problems involving ordinary differential equations), 37D45. arXiv nlin.CD, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Ott–Grebogi–Yorke (OGY) chaos-control method linearizes the Poincaré return map x<sub>n+1</sub> = F(x<sub>n</sub>, p) around a saddle fixed point x\*(p<sub>0</sub>) corresponding to an unstable periodic orbit and applies small parameter perturbations δp<sub>n</sub> so that x<sub>n+1</sub> lands on the local stable subspace.

**Problem.** Because a chaotic attractor is densely threaded by unstable periodic orbits and ergodic trajectories visit every neighborhood, arbitrarily small parameter nudges stabilize any chosen periodic orbit without altering the natural attractor.

**How the definition helps.** Chaos supplies two built-in gifts: ergodicity brings the trajectory close to the target orbit for free, and extreme sensitivity means tiny O(ε) parameter kicks suffice to cancel the unstable eigencomponent on the Poincaré section (our own). Projecting onto the contravariant unstable eigenvector gives the feedback kick in one linear formula (our own).

**Wikipedia:** [Control of chaos](https://en.wikipedia.org/wiki/Control_of_chaos). It says: “Control of chaos is the stabilization, by means of small system perturbations, of one of these unstable periodic orbits. The result is to render an otherwise chaotic motion more stable and predictable”

**Sources:**

- E. Ott, C. Grebogi, and J. A. Yorke, Controlling chaos, Phys. Rev. Lett. 64 (1990), 1196–1199
- E. Schöll and H. G. Schuster (eds.), Handbook of Chaos Control (2nd ed., 2008)

### Sliding mode manifolds enforce finite-time convergence and disturbance invariance

**Remember:** Discontinuous switching u = −M sgn(s) drives s(x) to 0 in finite time, locking trajectories onto a robust manifold.

*Makes the theorem clean to state or prove.* Rank \#7833. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93B12, 34A36. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Sliding mode control designs a stable lower-dimensional sliding manifold s(x) = 0 and applies a discontinuous feedback law (such as u = u<sub>eq</sub>(x) − M sgn(s(x))) enforcing the reachability inequality s(x) s′(x) ≤ −η\|s(x)\|.

**Problem.** Every trajectory reaches s(x) = 0 in finite time T ≤ \|s(x<sub>0</sub>)\|/η and remains constrained to the sliding manifold thereafter, making the reduced closed-loop ODE completely invariant to bounded matched uncertainties and external disturbances.

**How the definition helps.** Because (d/dt)\|s\| ≤ −η holds uniformly up to s = 0, convergence is finite-time rather than merely exponential (our own). Once on s = 0, Filippov equivalent control automatically cancels any bounded disturbance entering the input channel as long as M dominates the uncertainty bound (our own).

**Wikipedia:** [Sliding mode control](https://en.wikipedia.org/wiki/Sliding_mode_control). It says: “sliding mode control (SMC) is a nonlinear control method that alters the dynamics of a nonlinear system by applying a discontinuous control signal (or more rigorously, a set-valued control signal) that forces the system to "slide" along a cross-section of the system's normal behavior.”

**Sources:**

- V. I. Utkin, Sliding Modes in Control and Optimization (1992)
- H. K. Khalil, Nonlinear Systems (3rd ed., 2002)

### Recursive backstepping builds stabilizing Lyapunov laws for cascaded ODEs

**Remember:** Treating each cascaded state as a virtual control for the layer above builds a global Lyapunov law by induction.

*True by definition.* Rank \#8645. MSC 34H15 (Stabilization of solutions to ordinary differential equations), 93D15. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a strict-feedback cascade x<sub>1</sub>′ = f<sub>1</sub>(x<sub>1</sub>) + g<sub>1</sub>(x<sub>1</sub>)x<sub>2</sub>, …, x<sub>n</sub>′ = f<sub>n</sub>(x) + g<sub>n</sub>(x)u, backstepping recursively chooses a virtual stabilizing control α<sub>k</sub>(x<sub>1</sub>, …, x<sub>k</sub>) for x<sub>k+1</sub> and augments the Lyapunov function by V<sub>k+1</sub> = V<sub>k</sub> + ½(x<sub>k+1</sub> − α<sub>k</sub>)<sup>2</sup>.

**Problem.** Integrator-backstepping lemma: every smooth strict-feedback nonlinear ODE with nonzero g<sub>k</sub> is globally asymptotically stabilizable via an explicit smooth feedback u(x) and composite control Lyapunov function constructed in n algebraic steps.

**How the definition helps.** Adding one quadratic error term ½(x<sub>k+1</sub> − α<sub>k</sub>)<sup>2</sup> per integrator step lets the next virtual input α<sub>k+1</sub> cancel cross-terms in V<sub>k+1</sub>′ while keeping helpful nonlinear damping intact (our own). Induction reduces high-order nonlinear stabilization to stabilizing a single scalar first layer (our own).

**Wikipedia:** [Backstepping](https://en.wikipedia.org/wiki/Backstepping). It says: “Because of this recursive structure, the designer can start the design process at the known-stable system and "back out" new controllers that progressively stabilize each outer subsystem.”

**Sources:**

- M. Krstić, I. Kanellakopoulos, and P. V. Kokotović, Nonlinear and Adaptive Control Design (1995)
- H. K. Khalil, Nonlinear Systems (3rd ed., 2002)

### Pyragas delayed feedback stabilizes chaotic orbits with zero steady control

**Remember:** Adding K(x(t − τ) − x(t)) at the target period τ vanishes on the orbit yet stabilizes chaos without a model.

*True by definition.* Rank \#9293. MSC 34H10 (Chaos control for problems involving ordinary differential equations), 34K35. arXiv nlin.CD, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Pyragas time-delayed feedback control injects the continuous noninvasive signal u(t) = K(x(t − τ) − x(t)) into a chaotic ODE x′ = f(x) + u(t), where τ is the period of a target unstable periodic orbit.

**Problem.** Every τ-periodic orbit of the uncontrolled ODE remains an exact solution with u(t) ≡ 0, and choosing gain K moves its Floquet multipliers inside the unit circle (when not obstructed by an odd number of real Floquet multipliers &gt; 1, as in Nakajima's theorem).

**How the definition helps.** Forming the difference x(t − τ) − x(t) automatically annihilates the control signal on any τ-periodic trajectory without knowing the orbit's analytical formula or equilibrium equations (our own). Noninvasiveness preserves the exact natural cycle while turning stabilization into a delay-ODE Floquet problem (our own).

**Wikipedia:** [Pyragas method](https://en.wikipedia.org/wiki/Pyragas_method). It says: “in the Pyragas method of stabilizing a periodic orbit, an appropriate continuous controlling signal is injected into the system, whose intensity is nearly zero as the system evolves close to the desired periodic orbit but increases when it drifts away”

**Sources:**

- K. Pyragas, Continuous control of chaos via self-controlling feedback, Phys. Lett. A 170 (1992), 421–428
- B. Fiedler, V. Flunkert, M. Georgi, P. Hövel, and E. Schöll, Refuting the odd-number limitation of time-delayed feedback control, Phys. Rev. Lett. 98 (2007), 114101

### Nonlinear feedback tunes normal-form coefficients to tame subcritical bifurcations

**Remember:** Quadratic and cubic feedback directly assign resonant normal-form coefficients on the center manifold.

*Makes the theorem clean to state or prove.* Rank \#9323. MSC 34H20 (Bifurcation control of ordinary differential equations), 34C23, 37G10. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near a nonhyperbolic bifurcation with uncontrollable critical eigenvalues, nonlinear bifurcation control applies purely nonlinear feedback u(x) = u<sub>2</sub>(x) + u<sub>3</sub>(x) to alter the resonant quadratic and cubic Poincaré–Dulac normal-form coefficients on the center manifold.

**Problem.** Abed–Fu and Kang–Krener bifurcation-control theorems: even when linear feedback cannot move the critical eigenvalues, quadratic and cubic feedback can flip the sign of the first Lyapunov coefficient ℓ<sub>1</sub> (or transcritical/pitchfork coefficient), converting catastrophic subcritical jumps into benign supercritical bifurcations.

**How the definition helps.** Center-manifold and normal-form reduction collapses all local nonlinear dynamics near a bifurcation into one or two scalar resonant coefficients (our own). Purely nonlinear feedback leaves the linear spectrum untouched while entering those scalar coefficients linearly or quadratically, making bifurcation stabilization an explicit algebraic assignment (our own).

**Wikipedia:** [Normal form (dynamical systems)](https://en.wikipedia.org/wiki/Normal_form_%28dynamical_systems%29). It says: “Normal forms are often used for determining local bifurcations in a system. All systems exhibiting a certain type of bifurcation are locally (around the equilibrium) topologically equivalent to the normal form of the bifurcation.”

**Sources:**

- E. H. Abed and J.-H. Fu, Local feedback stabilization and bifurcation control, I. Hopf bifurcation, Systems Control Lett. 7 (1986), 11–17
- W. Kang, Bifurcation and normal form of nonlinear control systems, SIAM J. Control Optim. 36 (1998), 193–212

### Zero-static-gain washout filters reshape bifurcations without moving equilibria

**Remember:** Adding w′ = x − dw makes feedback u = h(x − dw) vanish at every equilibrium while taming bifurcations.

*True by definition.* Rank \#10054. MSC 34H20 (Bifurcation control of ordinary differential equations), 34C23. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In bifurcation control, a washout-filter controller appends a stable high-pass filter w′ = x<sub>k</sub> − dw (d &gt; 0) with zero static gain and feeds back u = h(x<sub>k</sub> − dw) (where h(0) = 0) into the parameterized ODE x′ = f(x, μ, u).

**Problem.** Abed–Fu washout-filter theorem: every equilibrium x\*(μ) of the open-loop ODE persists unchanged (at w\* = x<sub>k</sub>\*/d, u = 0) even when x\*(μ) is unknown, while linear and nonlinear terms of h shift critical bifurcation values or convert subcritical Hopf/pitchfork bifurcations into safe supercritical ones.

**How the definition helps.** Because the filter output z = x<sub>k</sub> − dw equals zero identically at every steady state, steady-state balance equations are untouched regardless of parameter drift (our own). Yet dynamically z′ responds immediately to oscillations and perturbations, letting feedback damp critical modes or tune cubic stability coefficients (our own).

**Wikipedia:** [Washout filter](https://en.wikipedia.org/wiki/Washout_filter). It says: “In signal processing, a washout filter is a stable high pass filter with zero static gain. This leads to the filtering of lower frequency inputs signals, leaving the steady state output unaffected by unwanted low frequency inputs.”

**Sources:**

- E. H. Abed, H. O. Wang, and R. C. Chen, Stabilization of period doubling bifurcations and implications for control of chaos, Physica D 70 (1994), 154–164
- H. O. Wang and E. H. Abed, Bifurcation control of a chaotic system, Automatica 31 (1995), 1213–1226

### The shift-derivative generator casts linear DDEs as abstract Cauchy problems

**Remember:** Encoding the delay rule in D(A) = {φ ∈ C¹ : φ′(0) = Lφ} of Aφ = φ′ turns a linear DDE into a C₀-semigroup.

*Makes the theorem clean to state or prove.* Rank \#3173. MSC 34K08 (Spectral theory of functional-differential operators), 47D06. arXiv math.DS, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The solution semigroup T(t)φ = x<sub>t</sub> of a linear autonomous retarded DDE x′(t) = L(x<sub>t</sub>) on C(\[−τ, 0\]; ℝⁿ) has infinitesimal generator (Aφ)(θ) = φ′(θ) with domain D(A) = {φ ∈ C¹(\[−τ, 0\]) : φ′(0) = L(φ)}.

**Problem.** The spectrum of A is purely point spectrum consisting precisely of the roots of det(λI − L(e<sup>λ·</sup>I)) = 0, and every generalized eigenspace is finite-dimensional with compact resolvent (λI − A)⁻¹.

**How the definition helps.** Moving the entire delay law L into the boundary condition at θ = 0 makes the differential action simply φ′(θ), so solving (A − λI)φ = 0 immediately forces φ(θ) = e<sup>λθ</sup>v and yields the characteristic quasipolynomial in one line (our own). Compactness of the embedding C¹ ↪︎ C⁰ makes the resolvent compact automatically (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Just as exponential functions provide solutions of scalar linear constant coefficient ordinary differential equations, strongly continuous semigroups provide solutions of linear constant coefficient”

**Sources:**

- O. Diekmann, S. A. van Gils, S. M. Verduyn Lunel, and H.-O. Walther, Delay Equations: Functional-, Complex-, and Nonlinear Analysis (1995)

### Hale's atomic difference operator D(x<sub>t</sub>) makes neutral FDEs well-posed on C(\[−τ, 0\])

**Remember:** Writing neutral FDEs as (d/dt) D(x<sub>t</sub>) = f(x<sub>t</sub>) with D atomic at 0 avoids x′(t − τ) and restores C⁰ well-posedness.

*Makes the theorem clean to state or prove.* Rank \#3195. MSC 34K40 (Neutral functional-differential equations), 34K05. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Hale's canonical neutral functional-differential equation (NFDE) has the form (d/dt) D(x<sub>t</sub>) = f(t, x<sub>t</sub>), where the linear difference operator D(φ) = φ(0) − g(φ) is atomic at 0 (meaning g(φ) = ∫<sub>−τ</sub><sup>0</sup> dμ(θ) φ(θ) puts zero mass at θ = 0).

**Problem.** Formulating NFDEs via (d/dt) D(x<sub>t</sub>) rather than x′(t) = c x′(t − τ) + f(x<sub>t</sub>) makes continuous (not C¹!) initial histories φ ∈ C(\[−τ, 0\]) yield unique continuous solutions without losing derivatives at each step.

**How the definition helps.** Pulling d/dt outside the difference combination x(t) − C x(t − τ) means only the combined quantity D(x<sub>t</sub>) needs to be differentiable—even if x(t) itself has kinks that propagate forever without smoothing (our own). Atomicity at 0 ensures D(φ) can be inverted locally for φ(0) via contraction on small steps (our own).

**Wikipedia:** [Functional differential equation](https://en.wikipedia.org/wiki/Functional_differential_equation). It says: “A functional differential equation is a differential equation with deviating argument. That is, a functional differential equation is an equation that contains a function and some of its derivatives evaluated at different argument values.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Center-manifold normal-form projection reduces delay bifurcations to finite ODEs

**Remember:** Projecting a nonlinear DDE onto its center subspace via Hale's adjoint pairing yields finite ODE normal forms.

*Makes the theorem clean to state or prove.* Rank \#4097. MSC 34K17 (Transformation and reduction of functional-differential equations and systems, normal forms), 34K18, 34K19. arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Writing x<sub>t</sub> = Φ z(t) + y<sub>t</sub> along the spectral splitting C = P<sub>0</sub> ⊕ Q<sub>0</sub> (where P<sub>0</sub> spans the finitely many imaginary eigenvalues), the reduced center-manifold ODE is z′ = B z + Ψ(0) f(Φ z + h(z)), where Ψ is the biorthogonal adjoint basis.

**Problem.** Faria–Magalhães normal forms compute the exact quadratic and cubic center-manifold coefficients (such as the first Lyapunov coefficient l<sub>1</sub> deciding supercritical vs. subcritical delay Hopf bifurcation) directly from Taylor jets of f and e<sup>λθ</sup>.

**How the definition helps.** Because every non-center direction decays exponentially on Q<sub>0</sub>, solving a linear boundary-value equation for the quadratic graph h<sub>2</sub>(z) in Q<sub>0</sub> lets ordinary Poincaré–Birkhoff normal-form theory classify DDE bifurcations in dimension 1 or 2 (our own). Computing h<sub>2</sub>(z) explicitly only solves elementary scalar ODEs on \[−τ, 0\] (our own).

**Wikipedia:** [Center manifold](https://en.wikipedia.org/wiki/Center_manifold). It says: “Center manifolds play an important role in bifurcation theory because interesting behavior takes place on the center manifold and in multiscale mathematics because the long time dynamics of the micro-scale often are attracted to a relatively simple center manifold involving the coarse scale variables.”

**Sources:**

- T. Faria and L. T. Magalhães, Normal forms for retarded functional differential equations with parameters and applications to Hopf bifurcation (1995)

### Artstein's predictor state transforms input-delayed control into a delay-free ODE

**Remember:** Shifting to z(t) = x(t) + ∫<sub>t−τ</sub><sup>t</sup> e<sup>A(t−s−τ)</sup> Bu(s) ds turns input-delayed control into an exact delay-free ODE.

*Makes the theorem clean to state or prove.* Rank \#4117. MSC 34K35 (Control problems for functional-differential equations), 93B52. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a linear control system with input delay x′(t) = A x(t) + B u(t − τ), Artstein's reduction defines the shifted predictor coordinate z(t) = x(t) + ∫<sub>t−τ</sub><sup>t</sup> e<sup>A(t − s − τ)</sup> B u(s) ds (equivalently e<sup>−Aτ</sup> x(t + τ)).

**Problem.** Differentiating z(t) gives the exact delay-free ODE z′(t) = A z(t) + e<sup>−Aτ</sup> B u(t), proving that an input-delayed system is stabilizable if and only if (A, B) is stabilizable and yielding explicit finite-spectrum-assignment feedback u(t) = K z(t) even for unstable plants A.

**How the definition helps.** By the Leibniz integral rule, differentiating the past-control buffer cancels B u(t − τ) exactly at the lower limit and injects e<sup>−Aτ</sup> B u(t) at the upper limit, eliminating delay from the closed-loop spectrum completely (our own). Krstic's backstepping extends this predictor idea to nonlinear and PDE-coupled input delays (our own).

**Wikipedia:** [Controllability](https://en.wikipedia.org/wiki/Controllability). It says: “Controllability is an important property of a control system and plays a crucial role in many regulation problems, such as the stabilization of unstable systems using feedback, tracking problems, obtaining optimal control strategies”

**Sources:**

- Z. Artstein, Linear systems with delayed controls: a reduction (1982)
- M. Krstic, Delay Compensation for Nonlinear, Adaptive, and PDE Systems (2009)

### Spectral decomposition splits history space into finite modes and decaying tails

**Remember:** Splitting C(\[−τ, 0\]) = P\_Λ ⊕ Q\_Λ separates all finitely many modes Re λ ≥ γ from the exponentially decaying tail.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5089. MSC 34K08 (Spectral theory of functional-differential operators), 34K19. arXiv math.DS, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For any real cut-off γ, let Λ = {λ ∈ σ(A) : Re λ ≥ γ} (necessarily finite for retarded DDEs); the Riesz spectral projection onto Λ splits the history space as C = P\_Λ ⊕ Q\_Λ into T(t)-invariant subspaces with dim P\_Λ &lt; ∞.

**Problem.** On the finite-dimensional subspace P\_Λ, the delay semigroup reduces to an ordinary matrix exponential e<sup>Bt</sup>, while on the infinite-dimensional complement Q\_Λ every solution satisfies the exponential bound ‖T(t)φ‖ ≤ K e<sup>(γ − ε)t</sup> ‖φ‖.

**How the definition helps.** Isolating the finitely many unstable and center eigenvalues into P\_Λ leaves behind an exponentially contracting tail Q\_Λ, making Lyapunov–Perron invariant-manifold and bifurcation proofs run almost verbatim like finite-dimensional ODEs (our own). Establishing the sharp growth bound on Q\_Λ uses eventual compactness of T(t) to match spectral radius with growth bound (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Formally, a strongly continuous semigroup is a representation of the semigroup (ℝ≥0,+) on some Banach space X that is continuous in the strong operator topology.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### History-space center and unstable manifolds stay finite-dimensional inside C(\[−τ, 0\])

**Remember:** Graphing delay orbits over the finite-dimensional center/unstable subspace P\_Λ keeps invariant manifolds finite.

*Makes the theorem clean to state or prove.* Rank \#5114. MSC 34K19 (Invariant manifolds of functional-differential equations), 37D10. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Near an equilibrium of a C<sup>k</sup> retarded DDE x′(t) = L(x<sub>t</sub>) + g(x<sub>t</sub>), a local center (or unstable) manifold is a positively invariant C<sup>k</sup> graph W = {φ<sub>P</sub> + h(φ<sub>P</sub>) : φ<sub>P</sub> ∈ P\_Λ} over the finite-dimensional spectral subspace P\_Λ ⊂ C(\[−τ, 0\]).

**Problem.** Even though C(\[−τ, 0\]) is infinite-dimensional, both the unstable manifold W<sup>u</sup> and any center manifold W<sup>c</sup> of a retarded DDE are finite-dimensional C<sup>k</sup> manifolds, and solutions on W<sup>u</sup> exist backward for all t ∈ (−∞, 0\].

**How the definition helps.** Because only finitely many characteristic roots have Re λ ≥ 0, the Lyapunov–Perron integral operator contracts on exponentially weighted spaces along the complement Q\_Λ, producing the invariant graph h : P\_Λ → Q\_Λ by Banach contraction (our own). Smoothness of h uses the fiber-contraction theorem on scale-weighted norms (our own).

**Wikipedia:** [Center manifold](https://en.wikipedia.org/wiki/Center_manifold). It says: “In the mathematics of evolving systems, the concept of a center manifold was originally developed to determine stability of degenerate equilibria.”

**Sources:**

- O. Diekmann, S. A. van Gils, S. M. Verduyn Lunel, and H.-O. Walther, Delay Equations (1995)

### Mackey–Glass unimodal feedback generates high-dimensional chaos from one scalar DDE

**Remember:** Pairing linear decay with humped delayed feedback yields chaotic attractors whose Lyapunov dimension grows with τ.

*Makes the theorem clean to state or prove.* Rank \#5136. MSC 34K23 (Complex (chaotic) behavior of solutions to functional-differential equations), 34K60, 37D45. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Mackey–Glass equation P′(t) = β P(t − τ)/(1 + P(t − τ)<sup>n</sup>) − γ P(t) combines linear decay with a non-monotone (unimodal) delayed production term; its Kaplan–Yorke Lyapunov dimension D<sub>KY</sub> estimates the strange attractor's fractal dimension from its ordered Lyapunov exponents.

**Problem.** Unlike scalar ODEs (which cannot oscillate) or monotone scalar DDEs (which obey Poincaré–Bendixson), a single scalar non-monotone DDE exhibits period-doubling cascades to hyperchaos with arbitrarily many positive Lyapunov exponents as τ → ∞.

**How the definition helps.** The infinite-dimensional history space C(\[−τ, 0\]) can pack O(τ) independent modes across one delay interval, so unimodal folding stretches and folds phase volume along many directions simultaneously (our own). Farmer showed numerically that D<sub>KY</sub> scales linearly with τ in the large-delay limit (our own).

**Wikipedia:** [Mackey–Glass equations](https://en.wikipedia.org/wiki/Mackey%E2%80%93Glass_equations). It says: “In mathematics and mathematical biology, the Mackey–Glass equations, named after Michael Mackey and Leon Glass, refer to a family of delay differential equations whose behaviour manages to mimic both healthy and pathological behaviour in certain biological contexts, controlled by the equation's parameters.”

**Sources:**

- M. C. Mackey and L. Glass, Oscillation and chaos in physiological control systems (1977)
- J. D. Farmer, Chaotic attractors of an infinite-dimensional dynamical system (1982)

### Hale's formal adjoint pairing makes spectral projections explicit in history space

**Remember:** Hale's bilinear pairing ⟨ψ, φ⟩ between backward and forward histories makes DDE spectral projections explicit.

*Makes the theorem clean to state or prove.* Rank \#6071. MSC 34K06 (Linear functional-differential equations), 34K08. arXiv math.DS, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For x′(t) = ∫<sub>−τ</sub><sup>0</sup> dη(θ) x(t + θ), Hale's bilinear pairing between ψ ∈ C(\[0, τ\]; ℝ<sup>n\*</sup>) and φ ∈ C(\[−τ, 0\]; ℝⁿ) is ⟨ψ, φ⟩ = ψ(0)φ(0) − ∫<sub>−τ</sub><sup>0</sup> ∫<sub>0</sub><sup>θ</sup> ψ(ξ − θ) dη(θ) φ(ξ) dξ.

**Problem.** The formal adjoint operator A\* satisfies ⟨ψ, Aφ⟩ = ⟨A\*ψ, φ⟩, giving a direct Fredholm alternative (φ ∈ R(A − λI) iff ⟨ψ, φ⟩ = 0 for all ψ ∈ ker(A\* − λI)) and explicit projection formulas onto finite-dimensional center/unstable spaces.

**How the definition helps.** Adding the double integral term cancels the nonlocal boundary jump φ′(0) = L(φ) during integration by parts, turning an asymmetric boundary-coupled generator into a cleanly paired duality (our own). Constructing biorthogonal bases Ψ, Φ with ⟨Ψ, Φ⟩ = I then projects any history in one matrix product (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative). It says: “In mathematics, the Fredholm alternative, named after Ivar Fredholm, is one of Fredholm's theorems and is a result in Fredholm theory.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Halanay's delay inequality forces exponential decay when damping beats memory

**Remember:** If v′ ≤ −αv + β sup<sub>\[t−τ,t\]</sub> v (α &gt; β &gt; 0), then v decays exponentially at the positive root of γ = α − β e<sup>γτ</sup>.

*True by definition.* Rank \#6096. MSC 34K12 (Growth, boundedness, comparison of solutions to functional-differential equations), 34K20, 34K38. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Halanay's delay differential inequality is the scalar bound D⁺v(t) ≤ −α v(t) + β sup<sub>s ∈ \[t−τ, t\]</sub> v(s) for a nonnegative continuous function v(t) with constants α &gt; β &gt; 0.

**Problem.** Every nonnegative solution of Halanay's inequality obeys v(t) ≤ (sup<sub>\[−τ,0\]</sub> v) e<sup>−γt</sup> for all t ≥ 0, where γ &gt; 0 is the unique solution of γ = α − β e<sup>γτ</sup>, giving a one-line exponential stability and dissipativity tool for nonlinear DDEs.

**How the definition helps.** Testing the barrier function M e<sup>−γt</sup> shows that at any first crossing time t\* where v(t\*) = M e<sup>−γt\*</sup>, the delayed supremum is at most M e<sup>−γ(t\*−τ)</sup>, forcing D⁺v(t\*) ≤ (−α + β e<sup>γτ</sup>) M e<sup>−γt\*</sup> = −γ M e<sup>−γt\*</sup> (our own). The condition α &gt; β guarantees a positive root γ &gt; 0 exists by intermediate value (our own).

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “In particular, it provides a comparison theorem that can be used to prove uniqueness of a solution to the initial value problem”

**Sources:**

- A. Halanay, Differential Equations: Stability, Oscillations, Time Lags (1966)

### Abstract semigroup mild solutions unify delayed reaction-diffusion PDEs

**Remember:** Writing u′ = Au + F(u<sub>t</sub>) via the C₀-semigroup Duhamel integral handles unbounded PDE operators with delay cleanly.

*Makes the theorem clean to state or prove.* Rank \#6120. MSC 34K30 (Functional-differential equations in abstract spaces), 35R10, 47D06. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For an infinitesimal generator A of a C₀-semigroup S(t) on a Banach space X and a Lipschitz delay functional F : C(\[−τ, 0\]; X) → X, a mild solution of u′(t) = A u(t) + F(u<sub>t</sub>) satisfies u(t) = S(t)φ(0) + ∫<sub>0</sub><sup>t</sup> S(t − s) F(u<sub>s</sub>) ds.

**Problem.** By the Travis–Webb theorem, whenever S(t) is a compact (e.g., analytic heat) semigroup for t &gt; 0, the resulting abstract FDE semiflow on C(\[−τ, 0\]; X) is immediately well-posed and eventually compact for t &gt; τ, carrying over Hopf bifurcation and attractor theory to delayed PDEs.

**How the definition helps.** Absorbing the unbounded spatial operator A into the bounded integral propagator S(t − s) removes spatial derivatives from the fixed-point map on C(\[−τ, T\]; X) (our own). Combining compactness of S(t) with Arzelà–Ascoli in time restores compact-operator spectral theory in infinite-dimensional space-time (our own).

**Wikipedia:** [Reaction–diffusion system](https://en.wikipedia.org/wiki/Reaction%E2%80%93diffusion_system). It says: “Mathematically, reaction–diffusion systems take the form of semi-linear parabolic partial differential equations.”

**Sources:**

- J. Wu, Theory and Applications of Partial Functional Differential Equations (1996)
- C. C. Travis and G. F. Webb, Existence and stability for partial functional differential equations (1974)

### The fundamental matrix gives a Duhamel variation-of-constants formula for DDEs

**Remember:** Solving X′ = L(X<sub>t</sub>) from the step jump X(0) = I solves every forced linear DDE by convolution ∫ X(t−s)g(s) ds.

*Makes the theorem clean to state or prove.* Rank \#6968. MSC 34K06 (Linear functional-differential equations), 34K05. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a linear autonomous DDE x′(t) = L(x<sub>t</sub>), the fundamental matrix solution X(t) solves X′(t) = L(X<sub>t</sub>) for t &gt; 0 with discontinuous initial matrix X(0) = I and X(s) = 0 for s ∈ \[−τ, 0).

**Problem.** Every solution of the inhomogeneous linear DDE x′(t) = L(x<sub>t</sub>) + g(t) satisfies the Duhamel variation-of-constants formula x(t) = x(t; φ) + ∫<sub>0</sub><sup>t</sup> X(t − s) g(s) ds, with \|X(t)\| decaying exponentially whenever all characteristic roots lie in Re λ &lt; 0.

**How the definition helps.** Isolating the Dirac response at t = 0 into the single matrix kernel X(t) lets linear superposition express forced responses as an ordinary finite-dimensional integral rather than an operator semigroup integral (our own). Rigorous justification pairs the Riesz representation of L with Fubini's theorem (our own).

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “The philosophy underlying Duhamel's principle is that it is possible to go from solutions of the Cauchy problem (or initial value problem) to solutions of the inhomogeneous problem.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Linear matrix inequalities turn delay stability into convex optimization

**Remember:** Choosing V(x<sub>t</sub>) = xᵀPx + ∫<sub>t−τ</sub><sup>t</sup> xᵀQx ds turns delay-stability verification into solving a finite convex LMI.

*Makes the theorem clean to state or prove.* Rank \#6994. MSC 34K20 (Stability theory of functional-differential equations), 34K35, 93D09. arXiv math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For x′(t) = A<sub>0</sub> x(t) + A<sub>1</sub> x(t − τ), the quadratic Lyapunov–Krasovskii functional V(x<sub>t</sub>) = x(t)ᵀ P x(t) + ∫<sub>t−τ</sub><sup>t</sup> x(s)ᵀ Q x(s) ds (with symmetric P, Q &gt; 0) has derivative V′(x<sub>t</sub>) = \[x(t); x(t − τ)\]ᵀ M(P, Q) \[x(t); x(t − τ)\].

**Problem.** Existence of positive-definite matrices P, Q &gt; 0 solving the convex linear matrix inequality M(P, Q) &lt; 0 certifies asymptotic stability of the delay system in polynomial time via semidefinite programming, and piecewise-linear discretized kernels become arbitrarily tight (Gu's discretized LMI).

**How the definition helps.** Differentiating the history integral ∫<sub>t−τ</sub><sup>t</sup> xᵀ Q x ds cancels the integral completely into the boundary terms x(t)ᵀ Q x(t) − x(t − τ)ᵀ Q x(t − τ), collapsing an infinite-dimensional functional derivative into one 2n × 2n block matrix inequality (our own). Adding Jensen or Wirtinger integral inequalities builds delay-dependent LMIs that track τ<sub>max</sub> closely (our own).

**Wikipedia:** [Linear matrix inequality](https://en.wikipedia.org/wiki/Linear_matrix_inequality). It says: “In convex optimization, a linear matrix inequality (LMI) is an expression of the form”

**Sources:**

- K. Gu, V. L. Kharitonov, and J. Chen, Stability of Time-Delay Systems (2003)
- E. Fridman, Introduction to Time-Delay Systems: Analysis and Control (2014)

### Small-inertia delay reduction transfers Sharkovskii map chaos to smooth DDEs

**Remember:** Sending ε → 0 in ε x′ = −x + f(x(t−1)) reduces a smooth DDE to the interval map x<sub>n+1</sub> = f(x<sub>n</sub>) and imports chaos.

*Makes the theorem clean to state or prove.* Rank \#7022. MSC 34K23 (Complex (chaotic) behavior of solutions to functional-differential equations), 34K26, 37E05. arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the singularly perturbed delay equation ε x′(t) = −x(t) + f(x(t − 1)) with 0 &lt; ε ≪ 1, setting ε = 0 yields the discrete-time continuous difference equation x(t) = f(x(t − 1)), iterating the 1D map f on each unit interval \[n, n + 1\].

**Problem.** Lani-Wayda, Walther, and Mallet-Paret–Nussbaum proved that hyperbolic periodic orbits, period-3 cycles (Sharkovskii's theorem), and Smale horseshoes of the 1D map f persist as rigorous chaotic invariant sets in the smooth DDE for small ε &gt; 0.

**How the definition helps.** Treating ε x′ as a fast smoothing layer turns step-function profiles on \[−1, 0\] into an exact discrete iteration of f across consecutive delay windows, transferring 1D interval-map chaos straight into infinite-dimensional DDEs (our own). Controlling transition layers between plateaus requires singular-perturbation boundary-layer analysis (our own).

**Wikipedia:** [Sharkovskii's theorem](https://en.wikipedia.org/wiki/Sharkovskii%27s_theorem). It says: “One of the implications of the theorem is that if a discrete dynamical system on the real line has a periodic point of period 3, then it must have periodic points of every other period.”

**Sources:**

- J. Mallet-Paret and R. D. Nussbaum, Global continuation and asymptotic behaviour for periodic solutions of a differential-delay equation (1986)

### Pyragas delayed feedback stabilizes unstable periodic orbits non-invasively

**Remember:** Adding K(x(t − T) − x(t)) vanishes on any T-periodic orbit while pushing its Floquet multipliers inside the disk.

*True by definition.* Rank \#7045. MSC 34K35 (Control problems for functional-differential equations), 34K13, 37D45. arXiv nlin.CD, math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Pyragas time-delayed feedback control modifies a dynamical system x′(t) = f(x(t)) to x′(t) = f(x(t)) + K(x(t − T) − x(t)), where T is the exact period of a target unstable periodic orbit x\*(t).

**Problem.** Because x\*(t − T) − x\*(t) ≡ 0, the control is strictly non-invasive—preserving x\*(t) as an exact solution with zero steady-state control energy—and stabilizes x\*(t) whenever the odd-number topological obstruction (Fiedler–Flunkert–Georgi–Hövel–Schöll) is avoided.

**How the definition helps.** Replacing an explicit reference trajectory by the system's own T-delayed state eliminates model knowledge while altering the variational monodromy operator around x\*(t) (our own). Computing stability requires solving a transcendental Floquet characteristic equation involving 1 − e<sup>−λT</sup> (our own).

**Wikipedia:** [Control of chaos](https://en.wikipedia.org/wiki/Control_of_chaos). It says: “Control of chaos is the stabilization, by means of small system perturbations, of one of these unstable periodic orbits.”

**Sources:**

- K. Pyragas, Continuous control of chaos by self-controlling feedback (1992)
- B. Fiedler, V. Flunkert, M. Georgi, P. Hövel, and E. Schöll, Refuting the odd-number limitation of time-delayed feedback control (2007)

### Compact monodromy operators extend Floquet theory to periodic linear DDEs

**Remember:** Advancing histories by one period T ≥ τ defines a compact monodromy operator with isolated Floquet multipliers.

*Makes the theorem clean to state or prove.* Rank \#7859. MSC 34K06 (Linear functional-differential equations), 34K13. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a T-periodic linear retarded DDE x′(t) = L(t) x<sub>t</sub>, the monodromy operator U(T) : C(\[−τ, 0\]) → C(\[−τ, 0\]) maps each initial history φ to the solution segment x<sub>T</sub>.

**Problem.** Whenever T ≥ τ (or for some iterate U(kT) with kT ≥ τ), U(T) is compact by Arzelà–Ascoli; hence its nonzero spectrum consists solely of isolated finite-multiplicity Floquet multipliers μ, and the zero solution is exponentially stable iff all \|μ\| &lt; 1.

**How the definition helps.** Eventual compactness of the retarded solution operator replaces finite-dimensional matrix Jordan blocks with Riesz–Schauder compact-operator spectral theory, keeping Floquet stability tests finite even in infinite dimensions (our own). Unlike ODEs, U(T) is not invertible and 0 always lies in its essential spectrum (our own).

**Wikipedia:** [Floquet theory](https://en.wikipedia.org/wiki/Floquet_theory). It says: “Its essential insight is similar to the swing example: the solution can be decomposed into two parts—a periodic component (reflecting the repeated motion) and an exponential factor (reflecting growth, decay, or neutral stability).”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Quasimonotone delay conditions make solution semiflows preserve cone order

**Remember:** Demanding f<sub>i</sub>(φ) ≤ f<sub>i</sub>(ψ) when φ ≤ ψ and φ<sub>i</sub>(0) = ψ<sub>i</sub>(0) preserves cone order for cooperative delay comparison.

*True by definition.* Rank \#7877. MSC 34K12 (Growth, boundedness, comparison of solutions to functional-differential equations), 34C12. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A delay system x′(t) = f(x<sub>t</sub>) satisfies the quasimonotone (Kamke–Smith) condition if whenever φ(s) ≤ ψ(s) componentwise on \[−τ, 0\] and φ<sub>i</sub>(0) = ψ<sub>i</sub>(0), we have f<sub>i</sub>(φ) ≤ f<sub>i</sub>(ψ).

**Problem.** Quasimonotone FDEs generate monotone (order-preserving) semiflows on C(\[−τ, 0\]; ℝⁿ), yielding instant comparison principles, positive invariance of the positive orthant, and Hirsch–Smith generic convergence to equilibria for strongly monotone cooperative delay systems.

**How the definition helps.** Preventing a lower trajectory from overtaking an upper one at any touching coordinate φ<sub>i</sub>(0) = ψ<sub>i</sub>(0) forces φ ≤ ψ to stay preserved for all t ≥ 0 (our own). Upgrading monotonicity to strong order-preservation in history space requires an irreducibility condition plus positive delay feedback (our own).

**Wikipedia:** [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function). It says: “The function is also called isotone in the first case, and antitone in the second.”

**Sources:**

- H. L. Smith, Monotone Dynamical Systems: An Introduction to the Theory of Competitive and Cooperative Systems (1995)

### Slowly oscillating periodic solutions isolate the fundamental delay feedback cycle

**Remember:** Requiring zeros to be spaced wider than τ isolates the unique fundamental periodic orbit of negative-feedback DDEs.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7903. MSC 34K13 (Periodic solutions to functional-differential equations), 34K11. arXiv math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A periodic solution x(t) of a scalar negative-feedback DDE x′(t) = −μ x(t) + f(x(t − τ)) (with u f(u) &lt; 0) is slowly oscillating (an SOP) if every pair of consecutive zeros z<sub>1</sub> &lt; z<sub>2</sub> satisfies z<sub>2</sub> − z<sub>1</sub> &gt; τ.

**Problem.** Slowly oscillating solutions form an open dense cone in C(\[−τ, 0\]) on which the Poincaré return map is compact and smooth; for Wright's and monotone feedback DDEs, SOPs carry the unique stable limit cycle attracting almost every orbit.

**How the definition helps.** Spacing zeros farther apart than the delay τ ensures that each time x(t) crosses zero, the entire preceding history segment x<sub>t</sub> has a single definite sign, collapsing return-map geometry onto a clean monotone cone (our own). Proving uniqueness and stability of SOPs (Xie, Walther) uses the discrete Lyapunov sign-change count (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “In worst cases (time-varying delays, for instance), it is potentially disastrous in terms of stability and oscillations.”

**Sources:**

- H.-O. Walther, The 2-Dimensional Attractor of x′(t) = −μx(t) + f(x(t − 1)) (1995)

### Neimark D-subdivision curves chart stability switches as time delay varies

**Remember:** Tracing det(iωI − A − B e<sup>−iωτ</sup>) = 0 splits parameter space into stability cells and locates stability switches.

*Makes the theorem clean to state or prove.* Rank \#7929. MSC 34K18 (Bifurcation theory of functional-differential equations), 34K20. arXiv math.DS, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The D-subdivision (stability-crossing) hypersurface of a linear DDE is the parameter locus where the characteristic quasipolynomial has a purely imaginary root λ = iω, partitioning parameter space into connected regions with constant numbers of unstable roots.

**Problem.** By Cooke–van den Driessche's stability-switch analysis, increasing τ can not only destabilize an equilibrium but also restabilize it finitely many times before permanent instability, read off directly from crossing directions sgn Re(dλ/dτ) on the D-subdivision curves.

**How the definition helps.** Since roots of a retarded quasipolynomial vary continuously and cannot enter Re λ &gt; 0 from infinity, the unstable root count can jump only when crossing the explicitly parametrized iω-locus (our own). Differentiating the quasipolynomial implicitly gives a closed algebraic sign formula for whether each crossing adds or removes instability (our own).

**Wikipedia:** [Bifurcation diagram](https://en.wikipedia.org/wiki/Bifurcation_diagram). It says: “In mathematics, particularly in dynamical systems, a bifurcation diagram shows the values visited or approached asymptotically (fixed points, periodic orbits, or chaotic attractors) of a system as a function of a bifurcation parameter in the system.”

**Sources:**

- K. L. Cooke and P. van den Driessche, On zeroes of some transcendental equations (1986)
- K. Gu, V. L. Kharitonov, and J. Chen, Stability of Time-Delay Systems (2003)

### The delayed master stability function decouples network synchronization into one DDE

**Remember:** Diagonalizing the graph Laplacian splits delay-network synchronization into one DDE per Laplacian eigenvalue.

*Makes the theorem clean to state or prove.* Rank \#7956. MSC 34K24 (Synchronization of functional-differential equations), 34D06. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For N identical oscillators coupled with delay τ via a graph Laplacian L, the delayed master stability function Λ(α) is the largest Lyapunov exponent of the single variational DDE δ′(t) = Df(s(t)) δ(t) − α Dg(s(t − τ)) δ(t − τ) evaluated at α = κ λ<sub>k</sub>.

**Problem.** The synchronous manifold x<sub>1</sub>(t) = ⋯ = x<sub>N</sub>(t) = s(t) is locally exponentially stable if and only if Λ(κ λ<sub>k</sub>) &lt; 0 for every nonzero Laplacian eigenvalue λ<sub>k</sub> of the coupling graph, separating network topology cleanly from node and delay dynamics.

**How the definition helps.** Because the linearized block system commutes with the graph Laplacian, transforming into the Laplacian eigenbasis decouples N coupled delay equations into N independent copies of one variational DDE parameterized by λ<sub>k</sub> (our own). Remarkably, time delay can expand the region where Λ(α) &lt; 0, enabling synchronization where zero-delay coupling fails (our own).

**Wikipedia:** [Synchronization of chaos](https://en.wikipedia.org/wiki/Synchronization_of_chaos). It says: “The stability of synchronization for coupled systems can be analyzed using master stability.”

**Sources:**

- M. Dhamala, V. K. Jirsa, and M. Ding, Enhancement of neural synchrony by time delay (2004)
- L. M. Pecora and T. L. Carroll, Master stability functions for synchronized coupled systems (1998)

### The delay Hautus rank test certifies spectral controllability of all unstable modes

**Remember:** Checking rank\[λI − A<sub>0</sub> − A<sub>1</sub> e<sup>−λτ</sup>, B\] = n at all unstable roots Re λ ≥ 0 decides delay stabilizability exactly.

*True by definition.* Rank \#7988. MSC 34K35 (Control problems for functional-differential equations), 93B05. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A linear delay control system x′(t) = A<sub>0</sub> x(t) + A<sub>1</sub> x(t − τ) + B u(t) is spectrally controllable if every finite-dimensional spectral projection onto an eigenvalue λ of the delay generator is controllable, equivalently rank\[λI − A<sub>0</sub> − A<sub>1</sub> e<sup>−λτ</sup>, B\] = n for all λ ∈ ℂ.

**Problem.** Pandolfi and Bhat–Koivo proved that x′(t) = A<sub>0</sub> x(t) + A<sub>1</sub> x(t − τ) + B u(t) is exponentially stabilizable by state feedback if and only if the Hautus rank condition holds at all finitely many unstable characteristic roots Re λ ≥ 0.

**How the definition helps.** Because only finitely many delay modes have Re λ ≥ 0, projecting onto their finite-dimensional unstable subspace reduces stabilizability of an infinite-dimensional delay system to the classical finite-dimensional Hautus rank test evaluated on the characteristic matrix Δ(λ) (our own). Verifying rank drops only needs checking at roots of det Δ(λ) = 0 (our own).

**Wikipedia:** [Hautus lemma](https://en.wikipedia.org/wiki/Hautus_lemma). It says: “In control theory and in particular when studying the properties of a linear time-invariant system in state space form, the Hautus lemma (after Malo L. J. Hautus), also commonly known as the Popov-Belevitch-Hautus test or PBH test, gives equivalent conditions for certain properties of control systems.”

**Sources:**

- L. Pandolfi, On feedback stabilization of functional differential equations (1975)

### Delay-independent stability guarantees robustness across every lag τ ≥ 0

**Remember:** Checking det(iωI − A<sub>0</sub> − A<sub>1</sub> e<sup>−iθ</sup>) ≠ 0 for all real ω, θ certifies stability for every τ ≥ 0 without knowing τ.

*Rules out counterexamples.* Rank \#8675. MSC 34K20 (Stability theory of functional-differential equations), 34K06. arXiv math.OC, math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A linear delay system x′(t) = A<sub>0</sub> x(t) + A<sub>1</sub> x(t − τ) is delay-independent stable if all characteristic roots lie in Re λ &lt; 0 for every τ ≥ 0, and delay-dependent stable if stability holds only on a bounded window 0 ≤ τ &lt; τ<sub>max</sub>.

**Problem.** Delay-independent stability holds whenever A<sub>0</sub> + A<sub>1</sub> is Hurwitz and det(iωI − A<sub>0</sub> − A<sub>1</sub> z) ≠ 0 for all ω ∈ ℝ \\ {0} and \|z\| = 1 (equivalent to a finite frequency-sweep μ-test or 2D polynomial test), completely eliminating delay uncertainty.

**How the definition helps.** Replacing the coupled exponential e<sup>−iωτ</sup> by an independent unit-circle variable z decouples ω from τ, turning an infinite-delay check into a single compact circle sweep (our own). When delay-independent stability fails, computing the sharp margin τ<sub>max</sub> uses the smallest positive solution of det(iωI − A<sub>0</sub> − A<sub>1</sub> e<sup>−iωτ</sup>) = 0 (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “Various types of stability may be discussed for the solutions of differential equations or difference equations describing dynamical systems.”

**Sources:**

- S.-I. Niculescu, Delay Effects on Stability: A Robust Control Approach (2001)

### Hyperbolic DDE equilibria linearize topologically in history space

**Remember:** Excluding imaginary quasipolynomial roots conjugates a nonlinear DDE locally to its linear delay semigroup.

*Rules out counterexamples.* Rank \#8704. MSC 34K25 (Asymptotic theory of functional-differential equations), 34K19. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equilibrium x\* = 0 of a retarded DDE x′(t) = L(x<sub>t</sub>) + g(x<sub>t</sub>) is hyperbolic if its characteristic quasipolynomial det(λI − L(e<sup>λ·</sup>I)) = 0 has no roots on the imaginary axis Re λ = 0.

**Problem.** By the infinite-dimensional Hartman–Grobman and Perron theorems for FDEs, near a hyperbolic equilibrium the nonlinear semiflow is locally conjugate to the linear semigroup T(t) (with every small decaying solution asymptotically matching a finite sum of dominant exponential eigensolutions).

**How the definition helps.** Because only finitely many roots lie in Re λ &gt; 0 and the remaining spectrum sits bounded away from Re λ = 0 by a spectral gap, the linear semigroup splits into a finite-dimensional expanding piece and a contracting complement that absorbs O(‖φ‖²) perturbations (our own). Non-invertibility of T(t) makes conjugacy hold on a neighborhood of the finite unstable manifold (our own).

**Wikipedia:** [Hartman–Grobman theorem](https://en.wikipedia.org/wiki/Hartman%E2%80%93Grobman_theorem). It says: “The theorem states that the behaviour of a dynamical system in a domain near a hyperbolic equilibrium point is qualitatively the same as the behaviour of its linearization near this equilibrium point, where hyperbolicity means that no eigenvalue of the linearization has real part equal to zero.”

**Sources:**

- O. Diekmann, S. A. van Gils, S. M. Verduyn Lunel, and H.-O. Walther, Delay Equations (1995)

### The pantograph equation models unbounded proportional delay via Dirichlet asymptotics

**Remember:** Proportional scaling 0 &lt; q &lt; 1 in y′(t) = ay(t) + by(qt) creates unbounded delay governed by Dirichlet asymptotics.

*Makes the theorem clean to state or prove.* Rank \#8729. MSC 34K25 (Asymptotic theory of functional-differential equations), 34K06. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The pantograph equation is the linear functional-differential equation y′(t) = a y(t) + b y(q t) with constant scaling 0 &lt; q &lt; 1, whose effective delay (1 − q)t grows linearly without bound as t → ∞.

**Problem.** Kato and McLeod (1971) proved that when Re a &lt; 0 (or a = 0), every solution has asymptotic growth controlled by power laws t<sup>κ</sup> (where κ = log<sub>q</sub>(−a/b)) modulated by log-periodic functions of log<sub>q</sub> t rather than ordinary exponential modes.

**How the definition helps.** Changing variable to s = log t converts multiplicative scaling q t into a constant shift s − log(1/q) while introducing an exponential factor e<sup>s</sup>, explaining why solutions expand in Dirichlet series ∑ c<sub>n</sub> e<sup>a q<sup>n</sup> t</sup> and exhibit algebraic decay even when a &lt; 0 (our own). For q &gt; 1 (advanced pantograph), uniqueness breaks down and infinitely many bounded solutions exist (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “Pantograph equation ddtx(t)=ax(t)+bx(λt), where a, b and λ are constants and 0 &lt; λ &lt; 1. This equation and some more general forms are named after the pantographs on trains.”

**Sources:**

- T. Kato and J. B. McLeod, The functional-differential equation y′(x) = ay(λx) + by(x) (1971)

### Itô–Lyapunov–Krasovskii functionals prove mean-square and pathwise SDDE decay

**Remember:** Applying the Itô generator LV to a history functional V(X<sub>t</sub>) proves mean-square and almost-sure SDDE decay.

*Makes the theorem clean to state or prove.* Rank \#8758. MSC 34K50 (Stochastic functional-differential equations), 34K20, 60H10. arXiv math.PR, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an Itô stochastic DDE dX(t) = f(X<sub>t</sub>) dt + g(X<sub>t</sub>) dW(t), the infinitesimal Itô operator LV(φ) adds the second-order trace term ½ tr(g(φ)ᵀ V<sub>xx</sub> g(φ)) to the deterministic Lyapunov–Krasovskii (or Razumikhin) derivative.

**Problem.** Mao's stochastic Razumikhin and Lyapunov–Krasovskii theorems prove that LV ≤ −c\|X(t)\|<sup>p</sup> (either along the functional or whenever E\[V(X(t + s))\] ≤ q E\[V(X(t))\]) guarantees p-th moment and almost-sure exponential stability—and shows that multiplicative noise can even stabilize an unstable DDE.

**How the definition helps.** Computing dV(X<sub>t</sub>) by Itô's formula turns stability of a random hereditary process into a deterministic drift inequality on the expectation E\[V(X<sub>t</sub>)\], with Doob's martingale inequality upgrading moment decay to almost-sure pathwise decay (our own). The quadratic Itô correction term can add net negative drift to log\|X(t)\|, explaining noise-induced stabilization (our own).

**Wikipedia:** [Itô calculus](https://en.wikipedia.org/wiki/It%C3%B4_calculus). It says: “Itô calculus, named after Kiyosi Itô, extends the methods of calculus to stochastic processes such as Brownian motion (see Wiener process).”

**Sources:**

- X. Mao, Stochastic Differential Equations and Applications (2007)

### Lattice differential equations capture wave pinning impossible in continuous PDEs

**Remember:** Discretizing space into lattice ODEs u<sub>n</sub>′ = d Δ u<sub>n</sub> + f(u<sub>n</sub>) yields a mixed-type wave FDE exhibiting wave pinning.

*Makes the theorem clean to state or prove.* Rank \#9345. MSC 34K31 (Lattice functional-differential equations), 34K16, 37L60. arXiv math.DS, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A lattice differential equation evolves site states u<sub>n</sub>(t) (n ∈ ℤ) via nearest-neighbor or delayed coupling u<sub>n</sub>′(t) = d(u<sub>n+1</sub>(t) − 2u<sub>n</sub>(t) + u<sub>n−1</sub>(t)) + f(u<sub>n</sub>(t)), whose traveling waves u<sub>n</sub>(t) = φ(n − ct) satisfy a mixed-type advance-delay FDE.

**Problem.** Unlike continuous bistable reaction-diffusion PDEs (where unbalanced fronts always move), lattice differential equations exhibit propagation failure (pinning): for small coupling d &gt; 0, wave speed c = 0 persists across an entire open interval of detuning parameters.

**How the definition helps.** Replacing continuous spatial translation invariance with discrete integer shifts breaks the zero-eigenvalue Goldstone mode, allowing stationary kinks to stay hyperbolic and resist small driving forces (our own). Comparing lattice solutions via quasimonotonicity proves a unique monotone wave speed c(a) with a flat zero-speed plateau (our own).

**Wikipedia:** [Coupled map lattice](https://en.wikipedia.org/wiki/Coupled_map_lattice). It says: “Features of the CML are discrete time dynamics, discrete underlying spaces (lattices or networks), and real (number or vector), local, continuous state variables.”

**Sources:**

- J. Mallet-Paret, The global structure of traveling waves in spatially discrete dynamical systems (1999)
- S.-N. Chow, Lattice dynamical systems (2003)

### Point dissipativity plus eventual compactness traps delay dynamics in a ball

**Remember:** Point dissipativity plus Arzelà–Ascoli smoothing for t ≥ τ produces a compact absorbing set in C(\[−τ, 0\]).

*Makes the theorem clean to state or prove.* Rank \#10081. MSC 34K12 (Growth, boundedness, comparison of solutions to functional-differential equations), 34K19. arXiv math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A retarded DDE semiflow T(t) on C(\[−τ, 0\]) is point dissipative if there exists a bounded ball B ⊂ C(\[−τ, 0\]) such that every initial history φ eventually satisfies T(t)φ ∈ B for all large t.

**Problem.** Because retarded DDEs map bounded sets into equicontinuous bounded (hence precompact) sets after one delay time t ≥ τ, point dissipativity automatically upgrades to a compact globally attracting invariant set and existence of a fixed point or periodic orbit.

**How the definition helps.** In infinite-dimensional Banach spaces bounded balls are not compact, so dissipativity alone would fail; the smoothing action of integration over \[0, τ\] supplies compactness for free via Arzelà–Ascoli (our own). Hale's dissipativity theorem then yields compact global attractors and Schauder fixed points (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “In the mathematical field of dynamical systems, an attractor is a set of states toward which a system tends to evolve, for a wide variety of starting conditions of the system.”

**Sources:**

- J. K. Hale, Asymptotic Behavior of Dissipative Systems (1988)

### Roughness of exponential dichotomies preserves hyperbolic delay splittings

**Remember:** Uniform hyperbolic splittings on C(\[−τ, 0\]) survive small kernel perturbations and preserve unique bounded orbits.

*Makes the theorem clean to state or prove.* Rank \#10103. MSC 34K27 (Perturbations of functional-differential equations), 34D09. arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A non-autonomous linear FDE evolution family U(t, s) on C(\[−τ, 0\]) has an exponential dichotomy on ℝ if projections P(t) split history space into a forward-decaying stable subspace and a backward-extendable, backward-decaying unstable subspace with uniform rate α &gt; 0.

**Problem.** By the roughness theorem for FDEs (Hale–Lin, Chow–Leiva), any sufficiently small bounded perturbation B(t) of the delay functional preserves the exponential dichotomy with slightly smaller rate α − δ and yields a unique bounded solution for every bounded forcing.

**How the definition helps.** Writing the perturbed bounded-solution equation as a Fredholm–Green integral operator with exponentially decaying kernel G(t, s) turns persistence of the dichotomy into a Banach fixed-point perturbation of an invertible operator on BC(ℝ; C) (our own). Because U(t, s) is only invertible on the unstable subspace, the Green kernel carefully integrates backward only on (I − P(s)) (our own).

**Wikipedia:** [Exponential dichotomy](https://en.wikipedia.org/wiki/Exponential_dichotomy). It says: “In the mathematical theory of dynamical systems, an exponential dichotomy is a property of an equilibrium point that extends the idea of hyperbolicity to non-autonomous systems.”

**Sources:**

- J. K. Hale and X.-B. Lin, Heteroclinic orbits for retarded functional differential equations (1986)

### Caputo fractional delay equations keep classical initial histories meaningful

**Remember:** Using Caputo's derivative ^C D<sup>α</sup> keeps classical histories φ on \[−τ, 0\] and casts fractional DDEs in Volterra form.

*Makes the theorem clean to state or prove.* Rank \#10125. MSC 34K37 (Functional-differential equations with fractional derivatives), 26A33. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Caputo fractional delay differential equation ^C D<sub>0</sub><sup>α</sup> x(t) = f(t, x(t), x(t − τ)) (0 &lt; α ≤ 1) pairs the Caputo derivative (1/Γ(1 − α)) ∫<sub>0</sub><sup>t</sup> (t − s)<sup>−α</sup> x′(s) ds with a standard continuous initial history x(s) = φ(s) on \[−τ, 0\].

**Problem.** Unlike Riemann–Liouville fractional derivatives (which demand singular fractional-integral initial data), Caputo fractional DDEs are equivalent to weakly singular Volterra integral equations x(t) = φ(0) + (1/Γ(α)) ∫<sub>0</sub><sup>t</sup> (t − s)<sup>α−1</sup> f(s, x(s), x(s − τ)) ds and admit unique solutions via the method of steps.

**How the definition helps.** Differentiating before integrating against the power-law kernel makes ^C D<sup>α</sup> vanish on constants and preserves standard initial-history conditions φ(0), turning existence into a weighted Banach contraction on each τ-step (our own). Combining nonlocal power-law memory with discrete delay creates a Matignon-sector characteristic equation s<sup>α</sup> = a + b e<sup>−sτ</sup> (our own).

**Wikipedia:** [Caputo fractional derivative](https://en.wikipedia.org/wiki/Caputo_fractional_derivative). It says: “In mathematics, the Caputo fractional derivative, also called Caputo-type fractional derivative, is a generalization of derivatives for non-integer orders named after Michele Caputo.”

**Sources:**

- K. Diethelm, The Analysis of Fractional Differential Equations (2010)

### Pseudospectral Chebyshev discretization computes DDE spectra exponentially fast

**Remember:** Discretizing Aφ = φ′ on Chebyshev nodes with boundary row L(φ) yields spectrally accurate DDE characteristic roots.

*Makes the theorem clean to state or prove.* Rank \#10776. MSC 34K07 (Theoretical approximation of solutions to functional-differential equations), 34K08, 65L03. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Pseudospectral collocation for a linear DDE discretizes the infinitesimal generator (Aφ)(θ) = φ′(θ) on N + 1 Chebyshev nodes θ<sub>j</sub> ∈ \[−τ, 0\] using the polynomial differentiation matrix, replacing the top row at θ<sub>0</sub> = 0 by the boundary condition φ′(0) = L(φ).

**Problem.** Because eigenfunctions e<sup>λθ</sup> of A are entire, the rightmost eigenvalues of the resulting (N + 1)n × (N + 1)n matrix converge super-exponentially (O(C<sup>N</sup> / N!)) to the exact characteristic roots of the DDE.

**How the definition helps.** Discretizing the smooth shift-derivative operator rather than solving the transcendental quasipolynomial directly avoids missing roots and inherits spectral accuracy from analyticity of e<sup>λθ</sup> (our own). The same matrix yields fast stability charts and Lyapunov–Krasovskii approximations (our own).

**Wikipedia:** [Collocation method](https://en.wikipedia.org/wiki/Collocation_method). It says: “The idea is to choose a finite-dimensional space of candidate solutions (usually polynomials up to a certain degree) and a number of points in the domain (called collocation points)”

**Sources:**

- D. Breda, S. Maset, and R. Vermiglio, Stability of Linear Delay Differential Equations: A Numerical Approach with MATLAB (2015)

### Delay-coupled phase oscillators exhibit multistable frequencies and amplitude death

**Remember:** Putting lag τ into Kuramoto coupling turns collective frequency Ω into Ω = ω<sub>0</sub> − K sin(Ωτ) with multistability.

*Makes the theorem clean to state or prove.* Rank \#10792. MSC 34K24 (Synchronization of functional-differential equations), 34C15. arXiv nlin.AO, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the time-delayed Kuramoto model θ<sub>i</sub>′(t) = ω<sub>i</sub> + (K/N) ∑<sub>j</sub> sin(θ<sub>j</sub>(t − τ) − θ<sub>i</sub>(t)), a globally phase-locked state θ<sub>i</sub>(t) = Ω t + φ<sub>i</sub> satisfies the transcendental frequency-locking equation Ω = ω<sub>0</sub> − K sin(Ω τ).

**Problem.** Unlike delay-free Kuramoto synchronization (which locks uniquely at the mean frequency ω<sub>0</sub>), coupling delay creates multiple coexisting stable synchronized frequencies Ω (where cos(Ω τ) &gt; 0) and, in amplitude-enabled oscillators, delay-induced amplitude death.

**How the definition helps.** Substituting θ<sub>i</sub>(t) = Ω t into the delayed phase difference produces the exact phase lag −Ω τ, turning an N-oscillator DDE into a one-variable scalar equation whose slope sign cos(Ω τ) &gt; 0 immediately tests stability (our own). In Stuart–Landau oscillators, the same phase shift rotates eigenvalues into Re λ &lt; 0 to quench oscillations completely (our own).

**Wikipedia:** [Kuramoto model](https://en.wikipedia.org/wiki/Kuramoto_model). It says: “The Kuramoto model (or Kuramoto–Daido model), first proposed by Yoshiki Kuramoto (蔵本 由紀, Kuramoto Yoshiki), is a mathematical model used in describing synchronization.”

**Sources:**

- M. K. S. Yeung and S. H. Strogatz, Time delay in the Kuramoto model of coupled oscillators (1999)

### Tikhonov fast-slow splitting reduces singularly perturbed delay equations

**Remember:** Separating fast ε y′ = g(x<sub>t</sub>, y<sub>t</sub>) from slow delay states collapses stiff DDEs onto an attracting slow manifold.

*Makes the theorem clean to state or prove.* Rank \#10820. MSC 34K26 (Singular perturbations of functional-differential equations), 34E15. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A singularly perturbed FDE splits into slow variables x′(t) = f(x<sub>t</sub>, y<sub>t</sub>) and fast variables ε y′(t) = g(x<sub>t</sub>, y<sub>t</sub>) (0 &lt; ε ≪ 1), whose formal ε = 0 limit couples a retarded DDE to an algebraic or continuous-time difference constraint 0 = g(x<sub>t</sub>, y<sub>t</sub>).

**Problem.** By the Tikhonov–Halanay theorem for delay systems, whenever the fast boundary-layer equation is uniformly exponentially stable (and the degenerate difference operator is Schur-stable), true solutions stay O(ε)-close to the reduced slow system outside an O(ε \|log ε\|) initial layer.

**How the definition helps.** Because fast variables relax on the O(ε) timescale before the delayed state changes appreciably, freezing the slow history reduces the boundary layer to a standard stable fast ODE/difference problem (our own). When the delay itself is O(ε), the small-delay singular perturbation approaches a delay-free ODE except for high-frequency neutral modes (our own).

**Wikipedia:** [Tikhonov's theorem (dynamical systems)](https://en.wikipedia.org/wiki/Tikhonov%27s_theorem_%28dynamical_systems%29). It says: “In applied mathematics, Tikhonov's theorem on dynamical systems is a result on stability of solutions of systems of differential equations.”

**Sources:**

- E. Fridman, Effects of small delays on stability of singularly perturbed systems (2002)

### Consistent histories and matrix pencils govern implicit delay DAEs

**Remember:** Decomposing E x′ = Ax + Bx(t−τ) via its matrix pencil identifies consistent histories and impulse-free solutions.

*Rules out counterexamples.* Rank \#10849. MSC 34K32 (Implicit functional-differential equations), 34A09. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear delay differential-algebraic equation (delay DAE) has the implicit form E x′(t) = A x(t) + B x(t − τ) with singular leading matrix E, coupling differential variables with algebraic constraints that depend on delayed states.

**Problem.** Unlike ordinary DAEs, differentiating algebraic constraints in a delay DAE shifts the delay index forward and can create advanced terms or impulsive distributions; regularity of the pencil (λE − A) plus Strangeness-free / index-1 consistency ensures unique smooth solutions on consistent initial histories.

**How the definition helps.** Decomposing the singular pencil (E, A) into Weierstrass canonical form separates the explicit delay ODE from algebraic chains that propagate delayed inputs forward in steps (our own). When B feeds back into a higher-index algebraic block, repeated differentiation couples x(t) to x′(t − τ), turning the implicit system into a neutral FDE (our own).

**Wikipedia:** [Differential-algebraic system of equations](https://en.wikipedia.org/wiki/Differential-algebraic_system_of_equations). It says: “technically the distinction between an implicit ODE system \[that may be rendered explicit\] and a DAE system is that the Jacobian matrix ∂F(x˙,x,t)∂x˙ is a singular matrix for a DAE system.”

**Sources:**

- C. Ha and V. Mehrmann, Analysis and numerical solution of linear delay differential-algebraic equations (2012)

### Halanay averaging replaces slow-drift delay histories with frozen ODE states

**Remember:** Averaging x′ = ε f(t, x<sub>t</sub>) freezes x<sub>t</sub> to constant x(t), approximating slow delay drift by an ODE for O(1/ε) time.

*Makes the theorem clean to state or prove.* Rank \#10874. MSC 34K33 (Averaging for functional-differential equations), 34C29. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a slowly varying FDE x′(t) = ε f(t, x<sub>t</sub>) (0 &lt; ε ≪ 1), the averaged ODE is y′(t) = ε f̄(y(t)), where f̄(y) = lim<sub>T→∞</sub> (1/T) ∫<sub>0</sub><sup>T</sup> f(t, ŷ) dt evaluates f on the constant history ŷ(s) ≡ y.

**Problem.** Halanay's averaging theorem proves that the infinite-dimensional DDE solution x(t) stays O(ε)-close to the finite-dimensional averaged ODE solution y(t) on intervals of length O(1/ε), and hyperbolic equilibria of y′ = ε f̄(y) lift to nearby almost-periodic or periodic DDE solutions.

**How the definition helps.** Because x′ = O(ε), the history segment x<sub>t</sub> varies by only O(ετ) across \[t − τ, t\], so replacing x<sub>t</sub> with the constant value x(t) introduces an O(ε²) drift error while collapsing infinite-dimensional memory into an autonomous ODE (our own). Lifting hyperbolic equilibria uses Hale's exponential-dichotomy contraction (our own).

**Wikipedia:** [Krylov–Bogoliubov averaging method](https://en.wikipedia.org/wiki/Krylov%E2%80%93Bogoliubov_averaging_method). It says: “The importance of the contribution of Krylov and Bogoliubov is that they developed a general averaging approach and proved that the solution of the averaged system approximates the exact dynamics.”

**Sources:**

- A. Halanay, On the method of averaging for differential equations with retarded argument (1959)
- J. K. Hale, Averaging methods for differential equations with retarded arguments and a small parameter (1966)

### Piecewise-continuous histories PC(\[−τ, 0\]) carry impulses through delay memory

**Remember:** Enlarging state space to piecewise-continuous segments PC(\[−τ, 0\]) carries jump impulses through delay memory.

*Makes the theorem clean to state or prove.* Rank \#10902. MSC 34K45 (Functional-differential equations with impulses), 34A37. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An impulsive FDE pairs continuous evolution x′(t) = f(t, x<sub>t</sub>) (t ≠ t<sub>k</sub>) with discrete state jumps Δx(t<sub>k</sub>) = I<sub>k</sub>(x<sub>t<sub>k</sub><sup>−</sup></sub>) at impulse times t<sub>k</sub>, evolving on the Banach space PC(\[−τ, 0\]) of piecewise-continuous functions with finite left and right limits.

**Problem.** Working in PC(\[−τ, 0\]) restores global existence, uniqueness, and Razumikhin-type stability theorems—showing that well-timed stabilizing impulses can even stabilize an unstable delay differential equation (and destabilizing impulses can break a stable one).

**How the definition helps.** A jump at t<sub>k</sub> sits inside the history window x<sub>t</sub> for the entire interval \[t<sub>k</sub>, t<sub>k</sub> + τ\], so C(\[−τ, 0\]) cannot stay invariant; enlarging to PC(\[−τ, 0\]) absorbs finitely many jumps cleanly while keeping the integral Volterra operator well-defined (our own). Balancing impulse contraction against inter-impulse DDE growth uses impulse-extended Razumikhin inequalities (our own).

**Wikipedia:** [Hybrid automaton](https://en.wikipedia.org/wiki/Hybrid_automaton). It says: “A hybrid automaton is a finite-state machine with a finite set of continuous variables whose values are described by a set of ordinary differential equations.”

**Sources:**

- I. M. Stamova, Stability Analysis of Impulsive Functional Differential Equations (2009)
- G. Ballinger and X. Liu, Existence and uniqueness results for impulsive delay differential equations (1999)

### Volterra hereditary predator–prey models capture ecological lag oscillations

**Remember:** Augmenting Volterra's log Lyapunov function with a Krasovskii integral gives sharp delayed predator–prey bounds.

*Makes the theorem clean to state or prove.* Rank \#10921. MSC 34K60 (Qualitative investigation and simulation of models involving functional-differential equations), 34K20, 92D25. arXiv q-bio.PE, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Volterra's integro-differential predator–prey system replaces instantaneous predation feedback with a distributed memory integral ∫<sub>−∞</sub><sup>t</sup> K(t − s) x(s) ds representing biomass conversion or maturation lags.

**Problem.** Whereas classic undelayed Lotka–Volterra equations have neutral centers, adding a nonnegative fading delay kernel stabilizes equilibria when intra-specific damping dominates the kernel's L¹ weight and triggers Hopf-bifurcating predator–prey cycles once the mean delay crosses a critical threshold.

**How the definition helps.** Augmenting Volterra's classical logarithmic Lyapunov function ∑ c<sub>i</sub>(x<sub>i</sub> − x<sub>i</sub>\* log x<sub>i</sub>) with a double-integral Krasovskii memory term cancels the delayed interaction cross-terms directly (our own). Weak vs. strong (humped) delay kernels produce sharply different stability margins via the linear chain trick (our own).

**Wikipedia:** [Lotka–Volterra equations](https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations). It says: “The Lotka–Volterra equations, also known as the Lotka–Volterra predator–prey model, are a pair of first-order nonlinear differential equations, frequently used to describe the dynamics of biological systems in which two species interact, one as a predator and the other as prey.”

**Sources:**

- V. Volterra, Leçons sur la Théorie Mathématique de la Lutte pour la Vie (1931)
- Y. Kuang, Delay Differential Equations with Applications in Population Dynamics (1993)

### Continuous Runge–Kutta extensions preserve order across delayed evaluations

**Remember:** Pairing Runge–Kutta steps with dense interpolants and breaking-point tracking preserves full order for DDEs.

*Makes the theorem clean to state or prove.* Rank \#11322. MSC 34K07 (Theoretical approximation of solutions to functional-differential equations), 65L03. arXiv math.NA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous Runge–Kutta method for DDEs pairs a discrete step formula with a uniform-order polynomial interpolant u(t<sub>n</sub> + θh) on \[t<sub>n</sub>, t<sub>n+1</sub>\] to evaluate delayed arguments x(t − τ) at arbitrary off-mesh times.

**Problem.** Provided the mesh includes propagated derivative discontinuities (breaking points kτ) up to order p and the interpolant has uniform order ≥ p − 1, the DDE integrator achieves full classical convergence order p without order reduction.

**How the definition helps.** Delay equations have jump discontinuities in x<sup>(k)</sup> at multiples of τ that ruin polynomial error expansions if straddled by a mesh step; tracking breaking points plus dense output restores smooth local truncation errors (our own). For vanishing delays τ(t) &lt; h, overlapping steps turn the method implicit (our own).

**Wikipedia:** [Runge–Kutta methods](https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods). It says: “In numerical analysis, the Runge–Kutta methods (English: RUUNG-ə-KUUT-tah) are a family of explicit and implicit iterative methods, which include the Euler method, used in discretization for the approximate solutions of differential equations.”

**Sources:**

- A. Bellen and M. Zennaro, Numerical Methods for Delay Differential Equations (2003)

### Coincidence degree solves nonlinear functional BVPs from a priori bounds

**Remember:** Factoring out the Fredholm kernel ker L reduces resonant nonlinear functional BVPs to homotopy a priori bounds.

*Makes the theorem clean to state or prove.* Rank \#11344. MSC 34K10 (Boundary value problems for functional-differential equations), 47H11. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a linear Fredholm operator L of index zero (such as x′ on periodic or boundary-constrained histories) and an L-compact nonlinear delay operator N, Mawhin's coincidence degree equals the Leray–Schauder degree of I − P − (J Q + K<sub>P</sub>(I − Q))N.

**Problem.** Whenever a homotopy Lx = λ N(x) (λ ∈ (0, 1)) admits a uniform a priori bound avoiding ∂Ω and the finite-dimensional average Q N has nonzero Brouwer degree on ker L, the nonlinear functional BVP Lx = N(x) has at least one solution.

**How the definition helps.** Factoring out the finite-dimensional resonance kernel ker L via projections P, Q turns a singular boundary-value problem into a compact fixed-point perturbation of the identity where degree invariance under homotopy does all the existence work (our own). The real craft is deriving the a priori norm bound on Ω (our own).

**Wikipedia:** [Leray–Schauder degree](https://en.wikipedia.org/wiki/Leray%E2%80%93Schauder_degree). It says: “The degree was invented by Jean Leray and Juliusz Schauder to prove existence results for partial differential equations.”

**Sources:**

- R. E. Gaines and J. L. Mawhin, Coincidence Degree, and Nonlinear Differential Equations (1977)

### Ruling out eventually positive tails proves nonlinear delay oscillation

**Remember:** Assuming an eventually positive tail forces monotone decay, letting delay-integral ratios prove oscillation.

*True by definition. Confidence: medium.* Rank \#11367. MSC 34K11 (Oscillation theory of functional-differential equations). arXiv math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A solution x(t) is non-oscillatory if it is eventually strictly positive (x(t) &gt; 0 for all t ≥ T) or eventually strictly negative; for negative-feedback DDEs x′(t) + p(t) f(x(t − τ)) = 0 with u f(u) &gt; 0, eventual positivity forces x(t) to be eventually decreasing.

**Problem.** Assuming an eventually positive solution leads to the ratio bound x(t − τ)/x(t) ≥ e<sup>∫<sub>t−τ</sub><sup>t</sup> p</sup> contradicting monotonicity whenever the integral of p over a delay window exceeds 1/e, proving oscillation for broad nonlinear and neutral DDEs.

**How the definition helps.** Sign constancy on \[T, ∞) immediately determines the sign of x′(t), turning the DDE into a monotone differential inequality whose ratio x(t − τ)/x(t) blows up iteratively if the delay integral is too large (our own). Sharpening the limsup vs. liminf gap between 1/e and 1 uses Philossophov–Erbe–Zhang iterative estimates (our own).

**Wikipedia:** [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function). It says: “In mathematics, a monotonic function (or monotone function) is a function between ordered sets that preserves or reverses the given order.”

**Sources:**

- G. S. Ladde, V. Lakshmikantham, and B. G. Zhang, Oscillation Theory of Differential Equations with Deviating Arguments (1987)

### Favard separation lifts exponential dichotomies to almost-periodic DDE solutions

**Remember:** Keeping nonzero hull solutions bounded off 0 lifts Bohr almost-periodic delay forcing to unique AP responses.

*Rules out counterexamples.* Rank \#11388. MSC 34K14 (Almost and pseudo-almost periodic solutions to functional-differential equations), 34C27. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A bounded continuous function f : ℝ → ℝⁿ is Bohr almost periodic if for every ε &gt; 0 its ε-translation set {ω : sup<sub>t</sub> \|f(t + ω) − f(t)\| &lt; ε} is relatively dense; a linear DDE satisfies Favard's separation condition if every nontrivial bounded solution of every equation in its hull has inf<sub>t</sub> ‖x<sub>t</sub>‖ &gt; 0.

**Problem.** By Favard's and Amerio's theorems for FDEs, an almost-periodic linear DDE satisfying Favard separation (or admitting an exponential dichotomy) possesses a unique Bohr almost-periodic solution whenever it has a bounded solution.

**How the definition helps.** Minimizing the supremum norm over bounded solutions in each hull equation gives a unique minimal-norm solution by strict convexity; Favard separation prevents distinct hull limits from merging, forcing Bochner normality and hence almost periodicity (our own). Eventual compactness of retarded DDEs supplies the precompactness needed in C(\[−τ, 0\]) (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “In mathematics, an almost periodic function is, loosely speaking, a function of a real variable that is periodic to within any desired level of accuracy, given suitably long, well-distributed "almost-periods".”

**Sources:**

- Y. Hino, T. Naito, N. V. Minh, and J. S. Shin, Almost Periodic Solutions of Differential Equations in Banach Spaces (2002)

### Average dwell-time bounds stabilize switched hybrid delay systems

**Remember:** Bounding mode-switch rate by average dwell time τ<sub>a</sub> lets mode-wise Lyapunov–Krasovskii functionals prove stability.

*Makes the theorem clean to state or prove.* Rank \#11411. MSC 34K34 (Hybrid systems of functional-differential equations), 93C30. arXiv math.OC, eess.SY. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A switched hybrid delay system x′(t) = f<sub>σ(t)</sub>(x<sub>t</sub>) toggles among subsystems indexed by a piecewise-constant switching signal σ(t); σ has average dwell time τ<sub>a</sub> if the switch count N\_σ(t, s) satisfies N\_σ(t, s) ≤ N<sub>0</sub> + (t − s)/τ<sub>a</sub>.

**Problem.** Even when every individual delay mode is exponentially stable, fast switching can destabilize the system; requiring τ<sub>a</sub> &gt; (log μ)/α (where μ bounds jumps between mode-specific Lyapunov–Krasovskii functionals and α is the mode decay rate) guarantees global exponential stability.

**How the definition helps.** Tracking one Lyapunov–Krasovskii functional V<sub>i</sub>(x<sub>t</sub>) per mode trades a multiplicative jump μ ≥ 1 at each switch against exponential decay e<sup>−α Δt</sup> between switches, turning hybrid delay stability into a clean scalar rate inequality (our own). Incorporating delayed mode switching (asynchronous control) adds a bounded mismatch term to the same LMI test (our own).

**Wikipedia:** [Hybrid system](https://en.wikipedia.org/wiki/Hybrid_system). It says: “A hybrid system is a dynamical system that exhibits both continuous and discrete dynamic behavior – a system that can both flow (described by a differential equation) and jump (described by a state machine, automaton, or a difference equation).”

**Sources:**

- X.-M. Sun, J. Zhao, and D. J. Hill, Stability and L₂-gain analysis for switched delay systems: a delay-dependent method (2006)

### Lakshmikantham comparison bounds vector DDEs by scalar delay inequalities

**Remember:** Bounding D⁺V(x) ≤ g(t, V<sub>t</sub>) by a quasimonotone scalar DDE lifts scalar stability bounds straight to vector FDEs.

*Makes the theorem clean to state or prove.* Rank \#11424. MSC 34K38 (Functional-differential inequalities), 34K12. arXiv math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A functional-differential inequality takes the form D⁺m(t) ≤ g(t, m<sub>t</sub>) (using the upper right Dini derivative D⁺), where the scalar comparison functional g(t, φ) is nondecreasing in the delayed history φ(s) for s &lt; 0.

**Problem.** By Lakshmikantham's comparison theorem, if m(s) ≤ r(s) on \[−τ, 0\] where r(t) is the maximal solution of r′(t) = g(t, r<sub>t</sub>), then m(t) ≤ r(t) for all t ≥ 0, reducing stability and growth bounds of vector nonlinear FDEs to a single scalar DDE.

**How the definition helps.** Monotonicity of g in past history values prevents a crossing point m(t\*) = r(t\*) from having a larger delayed contribution than r, so the scalar maximal solution acts as an impenetrable upper barrier (our own). Choosing m(t) = V(t, x(t)) recovers both Halanay's inequality and Lyapunov–Razumikhin tests as immediate corollaries (our own).

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “Grönwall's inequality (also called Grönwall's lemma or the Grönwall–Bellman inequality) allows one to bound a function that is known to satisfy a certain differential or integral inequality by the solution of the corresponding differential or integral equation.”

**Sources:**

- V. Lakshmikantham and S. Leela, Differential and Integral Inequalities, Vol. II (1969)

### Filippov convexification tames sliding modes in discontinuous delay equations

**Remember:** Convexifying switching jumps in f(x<sub>t</sub>) into Filippov inclusions yields rigorous sliding-mode delay solutions.

*Makes the theorem clean to state or prove.* Rank \#11443. MSC 34K39 (Discontinuous functional-differential equations), 34K09. arXiv math.DS, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a discontinuous delay equation x′(t) = f(x(t), x(t − τ)) (such as relay or sliding-mode feedback), Filippov regularization replaces f by the set-valued map F(φ) = ⋂<sub>δ&gt;0</sub> ⋂<sub>μ(N)=0</sub> cl conv f(B\_δ(φ) \\ N), forming a functional-differential inclusion.

**Problem.** Filippov solutions exist globally under linear growth bounds and rigorously describe both chattering/sliding dynamics along switching surfaces and delay-induced periodic oscillations in relay-feedback systems.

**How the definition helps.** Taking the closed convex hull across the switching discontinuity restores upper semicontinuity and convexity required by Kakutani's fixed-point theorem without smearing away the sharp switching manifold (our own). With delay, trajectories can chatter around the sliding manifold in finite-amplitude limit cycles rather than sticking exactly to it (our own).

**Wikipedia:** [Sliding mode control](https://en.wikipedia.org/wiki/Sliding_mode_control). It says: “In control systems, sliding mode control (SMC) is a nonlinear control method that alters the dynamics of a nonlinear system by applying a discontinuous control signal (or more rigorously, a set-valued control signal) that forces the system to "slide" along a cross-section of the system's normal behavior.”

**Sources:**

- A. F. Filippov, Differential Equations with Discontinuous Righthand Sides (1988)
- E. Fridman, A. Seuret, and J.-P. Richard, Robust sampled-data stabilization of linear systems: an input delay approach (2004)

### Characteristic quasipolynomials govern linear delay stability

**Remember:** Testing e<sup>(λt)</sup> in a linear DDE yields an exponential polynomial with only finitely many roots right of any line.

*Makes the theorem clean to state or prove.* Rank \#11945. MSC 34K06 (Linear functional-differential equations), 34K20. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear delay differential equation x′(t) = A₀x(t) + A₁x(t − τ), substituting x(t) = e<sup>(λt)</sup>v gives the characteristic equation det(λI − A₀ − A₁e<sup>(−λτ)</sup>) = 0, a transcendental quasipolynomial in λ and e<sup>(−λτ)</sup>.

**Problem.** Although a retarded linear DDE has infinitely many characteristic roots, only finitely many lie in any right half-plane Re λ ≥ γ; hence every solution decays exponentially if and only if all characteristic roots satisfy Re λ &lt; 0.

**How the definition helps.** Because the dominant term λⁿ outgrows bounded e<sup>(−λτ)</sup> on Re λ ≥ γ, all roots in that half-plane sit inside a compact disk, leaving only finitely many unstable modes (our own). Stability of an infinite-dimensional delay semigroup thus reduces to tracking finitely many roots crossing the imaginary axis (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “Because of the exponential in the characteristic equation, the DDE has, unlike the ODE case, an infinite number of eigenvalues”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)
- R. Bellman and K. L. Cooke, Differential-Difference Equations (1963)

### Convex upper semicontinuous history maps ensure FDE inclusion solutions

**Remember:** Compact convex upper-semicontinuous history maps F(t, φ) yield FDE inclusion solutions via Kakutani fixed points.

*Rules out counterexamples.* Rank \#11961. MSC 34K09 (Functional-differential inclusions), 34A60. arXiv math.CA, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A functional-differential inclusion x′(t) ∈ F(t, x<sub>t</sub>) assigns to each history segment φ a nonempty compact convex set F(t, φ) ⊂ ℝⁿ varying upper semicontinuously in φ and measurably in t.

**Problem.** Under linear growth bounds, the set of absolutely continuous solutions on \[0, T\] is nonempty and compact in C(\[−τ, T\]), providing a well-posed framework for uncertain, discontinuous, and set-valued delayed feedback controls.

**How the definition helps.** Convexity of F(t, φ) ensures that the integral selection operator has convex closed values and a closed graph, letting Kakutani–Ky Fan's set-valued fixed-point theorem produce a solution directly (our own). Non-convex values require Filippov's continuous-selection theorem or relaxation to the convex hull (our own).

**Wikipedia:** [Differential inclusion](https://en.wikipedia.org/wiki/Differential_inclusion). It says: “where F is a multivalued map, i.e. F(t, x) is a set rather than a single point in ℝd.”

**Sources:**

- J.-P. Aubin and A. Cellina, Differential Inclusions (1984)

### Lyapunov–Krasovskii functionals and Razumikhin tests prove delay stability

**Remember:** Demanding V′(x(t)) &lt; 0 only when V(x(t)) dominates past values proves DDE stability with a finite-dim V.

*Makes the theorem clean to state or prove.* Rank \#12224. MSC 34K20 (Stability theory of functional-differential equations), 34D20. arXiv math.DS, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a delay equation x′(t) = f(x<sub>t</sub>), a Lyapunov–Krasovskii functional acts on the whole history segment x<sub>t</sub>, while a Razumikhin function is an ordinary function V(x) on ℝⁿ required to decrease only when V(x(t + s)) ≤ qV(x(t)) for all s ∈ \[−τ, 0\] (with some q &gt; 1).

**Problem.** Both a decreasing positive-definite Lyapunov–Krasovskii functional and a Lyapunov–Razumikhin function guarantee uniform asymptotic stability of the zero solution of a nonlinear delay differential equation.

**How the definition helps.** A Razumikhin function cannot reach a new running maximum over \[t − τ, t\] because its derivative is strictly negative whenever the current value dominates the recent history, forcing the maximum to decay (our own). This avoids constructing infinite-dimensional functionals while still controlling hereditary memory (our own).

**Wikipedia:** [Input-to-state stability](https://en.wikipedia.org/wiki/Input-to-state_stability). It says: “In the ISS theory for time-delay systems two different Lyapunov-type sufficient conditions have been proposed: via ISS Lyapunov-Razumikhin functions and by ISS Lyapunov-Krasovskii functionals.”

**Sources:**

- N. N. Krasovskii, Stability of Motion (1963)
- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Prolonged delay Lie symmetries act simultaneously on present and past states

**Remember:** Extending Lie generators jointly to (t, x(t), x(t−τ)) isolates delay-preserving symmetries and invariant solutions.

*Makes the theorem clean to state or prove.* Rank \#12237. MSC 34K04 (Symmetries, invariants of functional-differential equations), 34C14. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie point symmetry of a delay differential equation x′(t) = f(t, x(t), x(t − τ)) is a one-parameter transformation group on (t, x) that preserves both the differential relation and the delay constraint t\_− = t − τ simultaneously.

**Problem.** Imposing invariance of the delay relation restricts infinitesimal generators to shift-preserving actions, yielding invariant-solution reductions and exact analytic families for nonlinear delay equations.

**How the definition helps.** Treating the delayed point (t − τ, x(t − τ)) as a coupled jet variable turns symmetry determination into algebraic splitting of determining equations across independent shifted coordinates (our own). Unlike ODEs, matching the shifted and unshifted generators typically forces ξ(t − τ) = ξ(t) (our own).

**Wikipedia:** [Lie point symmetry](https://en.wikipedia.org/wiki/Lie_point_symmetry). It says: “Roughly speaking, a Lie point symmetry of a system is a local group of transformations that maps every solution of the system to another solution of the same system.”

**Sources:**

- V. A. Dorodnitsyn, R. Kozlov, and S. V. Meleshko, Group classification of second-order delay ordinary differential equations (2018)

### Time-scale delay maps unify continuous DDEs and higher-order difference equations

**Remember:** Requiring τ : 𝕋 → 𝕋 with τ(t) ≤ t to stay inside 𝕋 unifies continuous DDEs and k-step difference equations.

*Makes the theorem clean to state or prove.* Rank \#12247. MSC 34K42 (Functional-differential equations on time scales or measure chains), 34N05. arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A delay dynamic equation on a time scale 𝕋 takes the form y<sup>Δ</sup>(t) = f(t, y(t), y(τ(t))), where the delay map τ : 𝕋 → 𝕋 is rd-continuous, nondecreasing, satisfies τ(t) ≤ t, and maps 𝕋 back into 𝕋.

**Problem.** Using time-scale exponentials e<sub>p</sub>(t, τ(t)), oscillation criteria and stability theorems hold simultaneously for continuous delay differential equations (𝕋 = ℝ, τ(t) = t − h) and discrete k-step difference equations (𝕋 = ℤ, τ(n) = n − k).

**How the definition helps.** Constraining τ(t) to land inside 𝕋 ensures y(τ(t)) is always well-defined without inventing off-grid interpolation, while the unified delta integral ∫<sub>τ(t)</sub><sup>t</sup> p(s) Δs replaces both ∫<sub>t−h</sub><sup>t</sup> p ds and ∑<sub>j=n−k</sub><sup>n−1</sup> p<sub>j</sub> (our own). Exact oscillation thresholds depend cleanly on the time scale's graininess μ(t) (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “Time-scale calculus was introduced in 1988 by the German mathematician Stefan Hilger. However, similar ideas have been used before and go back at least to the introduction of the Riemann–Stieltjes integral, which unifies sums and integrals.”

**Sources:**

- R. P. Agarwal, M. Bohner, and W.-T. Li, Nonoscillation and Oscillation Theory for Functional Differential Equations (2004)

### Carathéodory history conditions handle discontinuous forcing in delay equations

**Remember:** Measurability in t, continuity in φ, and an L¹ domination bound yield absolutely continuous Carathéodory DDEs.

*Rules out counterexamples.* Rank \#12466. MSC 34K05 (General theory of functional-differential equations), 34A36. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A delay equation x′(t) = f(t, x<sub>t</sub>) satisfies Carathéodory conditions if f(t, φ) is measurable in t, continuous in φ ∈ C(\[−τ, 0\]), and locally dominated by an integrable function m(t) ∈ L<sup>1</sup><sub>loc</sub>.

**Problem.** Every Carathéodory FDE admits a local absolutely continuous solution satisfying x(t) = φ(0) + ∫<sub>0</sub><sup>t</sup> f(s, x<sub>s</sub>) ds, with uniqueness whenever f is locally Lipschitz in φ with an L¹<sub>loc</sub> Lipschitz weight.

**How the definition helps.** Passing to the integral formulation turns a.e. discontinuous time-forcing into an equicontinuous compact Schauder map on C(\[−τ, T\]) (our own). Unlike Peano existence, L¹ domination handles switched and impulsive-input forcing directly (our own).

**Wikipedia:** [Carathéodory's existence theorem](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_existence_theorem). It says: “Peano's theorem requires that the right-hand side of the differential equation be continuous, while Carathéodory's theorem shows existence of solutions (in a more general sense) for some discontinuous equations.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### Conserved delay functionals restrict trajectories to invariant hypersurfaces

**Remember:** A functional H(x<sub>t</sub>) with d/dt H(x<sub>t</sub>) = 0 traps delay orbits on level sets and proves boundedness without damping.

*True by definition. Confidence: medium.* Rank \#12954. MSC 34K04 (Symmetries, invariants of functional-differential equations), 34K20. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A first integral (conserved functional) of an autonomous FDE x′(t) = f(x<sub>t</sub>) is a nonconstant continuous functional H : C(\[−τ, 0\]) → ℝ whose derivative along every solution satisfies (d/dt) H(x<sub>t</sub>) = 0 for all t ≥ 0.

**Problem.** Whenever a delay system admits a conserved functional H(x<sub>t</sub>) (such as total mass in delayed compartment models or energy-like integrals in reversible DDEs), every orbit stays on one level set H(x<sub>t</sub>) = H(φ), yielding exact bounds and periodic families.

**How the definition helps.** Building the conserved quantity on the whole history segment x<sub>t</sub>—combining present state with an integral over \[t − τ, t\]—captures material still in transit through the delay buffer (our own). Differentiating the transit integral cancels the delayed term by the fundamental theorem of calculus (our own).

**Wikipedia:** [Functional differential equation](https://en.wikipedia.org/wiki/Functional_differential_equation). It says: “Functional differential equations find use in mathematical models that assume a specified behavior or phenomenon depends on the present as well as the past state of a system.”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Introduction to Functional Differential Equations (1993)

### The Weyl–Titchmarsh m-function encodes the entire spectral measure

**Remember:** The coefficient m(z) making θ + m(z)φ ∈ L² is a Herglotz function whose boundary jumps give the spectral measure.

*Makes the theorem clean to state or prove.* Rank \#1384. MSC 34L05 (General spectral theory of ordinary differential operators), 34B20. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a singular Sturm–Liouville equation on \[0, ∞) in the limit-point case with fundamental solutions θ(x, z), φ(x, z) at 0, the Weyl–Titchmarsh m-function is the unique holomorphic function on ℂ \\ ℝ such that ψ(x, z) = θ(x, z) + m(z)φ(x, z) belongs to L²(0, ∞).

**Problem.** The m-function is a Herglotz–Nevanlinna function (Im m(z) &gt; 0 for Im z &gt; 0) whose Stieltjes boundary limit (1/π) Im m(λ + i0) recovers the complete spectral measure ρ(λ) and uniquely determines the potential q(x) (Borg–Marchenko).

**How the definition helps.** Encoding the L² integrability at infinity into a single scalar analytic function m(z) converts operator spectral theory into Herglotz function theory (our own). Existence and uniqueness of m(z) come from Weyl's nested-circle geometric construction (our own).

**Wikipedia:** [Spectral theory of ordinary differential equations](https://en.wikipedia.org/wiki/Spectral_theory_of_ordinary_differential_equations). It says: “A Weyl function can be defined at a singular endpoint a giving rise to a singular version of Weyl–Titchmarsh–Kodaira theory.”

**Sources:**

- E. C. Titchmarsh, Eigenfunction Expansions Associated with Second-Order Differential Equations (1946)
- G. Teschl, Mathematical Methods in Quantum Mechanics (2014)

### The Titchmarsh–Kodaira transform diagonalizes singular Sturm–Liouville operators

**Remember:** Integrating against generalized eigenfunctions with the Weyl measure turns any singular L into multiplication by λ.

*Makes the theorem clean to state or prove.* Rank \#2508. MSC 34L10 (Eigenfunctions, eigenfunction expansions, completeness of eigenfunctions of ordinary differential operators), 34L05. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given the Weyl–Titchmarsh spectral measure dρ(λ) of a singular Sturm–Liouville operator L on \[0, ∞), the generalized Fourier transform maps f ∈ L²(0, ∞) to F(λ) = ∫<sub>0</sub><sup>∞</sup> f(x) φ(x, λ) dx in L²(ℝ, dρ).

**Problem.** The Weyl–Titchmarsh–Kodaira theorem asserts that this transform is a unitary isomorphism intertwining L with multiplication by λ, unifying Fourier sine/cosine, Hankel, and Legendre expansions under one formula.

**How the definition helps.** Allowing non-L² generalized eigenfunctions φ(x, λ) weighted by the continuous-plus-discrete measure dρ extends eigenfunction completeness beyond discrete spectra (our own). Proving unitarity extracts the Parseval identity from the Stieltjes inversion of the resolvent kernel (our own).

**Wikipedia:** [Spectral theory of ordinary differential equations](https://en.wikipedia.org/wiki/Spectral_theory_of_ordinary_differential_equations). It says: “determine a spectral measure on the spectrum of D and can be computed explicitly from the behaviour of the fundamental eigenfunctions (the Titchmarsh–Kodaira formula).”

**Sources:**

- K. Kodaira, The eigenvalue problem for ordinary differential equations of the second order and Heisenberg's theory of S-matrices (1949)

### Minimal and maximal operators reduce boundary conditions to adjoint duality

**Remember:** Closing τ on C<sub>c</sub><sup>∞</sup> and taking its adjoint traps every self-adjoint boundary realization between T<sub>min</sub> and T<sub>max</sub>.

*Makes the theorem clean to state or prove.* Rank \#3212. MSC 34L05 (General spectral theory of ordinary differential operators), 47E05. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a formally symmetric differential expression τ on (a, b), the maximal operator T<sub>max</sub> acts on all u ∈ L² with τu ∈ L², while the minimal operator T<sub>min</sub> is the closure of τ restricted to smooth compactly supported functions.

**Problem.** Every self-adjoint realization T of τ satisfies T<sub>min</sub> ⊂ T = T\* ⊂ T<sub>max</sub> = T<sub>min</sub>\*, reducing the classification of all self-adjoint boundary conditions to finite-dimensional Lagrangian subspaces of D(T<sub>max</sub>)/D(T<sub>min</sub>).

**How the definition helps.** Bracketed between T<sub>min</sub> and its adjoint T<sub>max</sub>, any self-adjoint extension only needs to kill the boundary sesquilinear form \[u, v\]<sub>a</sub><sup>b</sup> coming from Green's identity (our own). The analytical work is proving that T<sub>max</sub> is indeed the Hilbert-space adjoint of T<sub>min</sub> (our own).

**Wikipedia:** [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator). It says: “In mathematics, a self-adjoint operator on a complex vector space V with inner product ⟨⋅,⋅⟩ is a linear map A (from V to itself) that is its own adjoint.”

**Sources:**

- M. A. Naimark, Linear Differential Operators (1968)
- J. Weidmann, Spectral Theory of Ordinary Differential Operators (1987)

### Bloch–Floquet waves decompose periodic Hill operators into spectral bands and gaps

**Remember:** Factoring periodic states as e<sup>ikx</sup>u(x) decomposes Hill's operator into compact fibers with band-gap spectra.

*Makes the theorem clean to state or prove.* Rank \#3231. MSC 34L40 (Particular ordinary differential operators (Dirac, one-dimensional Schrödinger, etc.)), 34B30. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For Hill's operator H = −d²/dx² + q(x) with π-periodic real potential q, a Bloch wave has the quasi-periodic form ψ<sub>k</sub>(x) = e<sup>ikx</sup> u<sub>k</sub>(x) with u<sub>k</sub>(x + π) = u<sub>k</sub>(x) and quasimomentum k ∈ \[−1, 1\].

**Problem.** The spectrum of Hill's operator on L²(ℝ) is purely absolutely continuous and consists of closed bands {λ : \|Δ(λ)\| ≤ 2} separated by open spectral gaps, with all gaps closed if and only if q is constant (Borg's theorem).

**How the definition helps.** Using translation symmetry to Fourier-decompose by quasimomentum k replaces one singular operator on ℝ by a smooth family of compact-resolvent operators H(k) on \[0, π\] whose eigenvalues E<sub>n</sub>(k) sweep out the bands (our own). Proving Borg's inverse gap theorem uses trace identities and the Hill discriminant (our own).

**Wikipedia:** [Bloch's theorem](https://en.wikipedia.org/wiki/Bloch%27s_theorem). It says: “In condensed matter physics, Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions.”

**Sources:**

- W. Magnus and S. Winkler, Hill's Equation (1966)
- M. S. P. Eastham, The Spectral Theory of Periodic Differential Equations (1973)

### Deficiency indices count how many boundary conditions a singular ODE needs

**Remember:** Counting L² solutions of (τ ∓ i)u = 0 fixes n\_± ≤ order(τ) and tells instantly when self-adjoint extensions exist.

*True by definition.* Rank \#4145. MSC 34L05 (General spectral theory of ordinary differential operators), 47B25. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The deficiency indices of a closed symmetric differential operator T<sub>min</sub> of order n are n\_± = dim ker(T<sub>max</sub> ∓ iI), counting linearly independent L² solutions of τu = ±iu (always bounded above by n).

**Problem.** By von Neumann's extension theory, T<sub>min</sub> admits self-adjoint extensions if and only if n\_+ = n\_−, and all such extensions are parametrized bijectively by unitary maps between the two finite-dimensional deficiency spaces.

**How the definition helps.** Because every solution of τu = ±iu lies in an n-dimensional ODE space, the infinite-dimensional extension problem collapses to linear algebra on spaces of dimension at most n (our own). Real coefficients automatically give conjugation symmetry, forcing n\_+ = n\_− (our own).

**Wikipedia:** [Extensions of symmetric operators](https://en.wikipedia.org/wiki/Extensions_of_symmetric_operators). It says: “More specifically, finding self-adjoint extensions, with various requirements, of symmetric operators is equivalent to finding unitary extensions of suitable partial isometries.”

**Sources:**

- M. Reed and B. Simon, Methods of Modern Mathematical Physics II (1975)

### The resolvent Green kernel turns unbounded differential spectra into integrals

**Remember:** Building the Green kernel of (L−z)⁻¹ from left and right L² solutions makes the resolvent compact on \[a, b\].

*Makes the theorem clean to state or prove.* Rank \#5161. MSC 34L05 (General spectral theory of ordinary differential operators), 34B27. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For z in the resolvent set of a Sturm–Liouville operator L, the resolvent (L − z)⁻¹ acts as an integral operator whose Green kernel G<sub>z</sub>(x, y) = u\_−(min(x, y), z) u\_+(max(x, y), z) / W(u\_+, u\_−) is built from left and right L² solutions and their Wronskian.

**Problem.** On a compact interval the resolvent (L − z)⁻¹ is Hilbert–Schmidt and trace-class, its Wronskian W(z) equals a Fredholm determinant whose zeros are the eigenvalues, and its jump across ℝ yields the spectral projection.

**How the definition helps.** Inverting the unbounded differential operator into a square-integrable kernel imports the entire compact-operator spectral theorem at one stroke (our own). Verifying that G<sub>z</sub> jumps by −1/p(x) across the diagonal x = y uses variation of parameters and Abel's Wronskian constancy (our own).

**Wikipedia:** [Spectral theory of ordinary differential equations](https://en.wikipedia.org/wiki/Spectral_theory_of_ordinary_differential_equations). It says: “It follows that the resolvent (D − λ)−1 is a trace-class operator whenever λ is not an eigenvalue of D and hence that the Fredholm determinant det I − μ(D − λ)−1 is defined.”

**Sources:**

- E. A. Coddington and N. Levinson, Theory of Ordinary Differential Equations (1955)

### The ε-pseudospectrum explains spectral instability of non-normal ODE operators

**Remember:** The resolvent level set ‖(L−z)⁻¹‖ &gt; 1/ε reveals spectral sensitivity of non-normal ODEs missed by eigenvalues.

*Makes the theorem clean to state or prove.* Rank \#5185. MSC 34L16 (Numerical approximation of eigenvalues and of other parts of the spectrum of ordinary differential operators), 34L05, 47A10. arXiv math.SP, math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For ε &gt; 0, the ε-pseudospectrum σ\_ε(L) of a closed differential operator L is the set of z ∈ ℂ with ‖(L − z)⁻¹‖ &gt; 1/ε, equivalently the union of spectra σ(L + E) over all perturbations with ‖E‖ &lt; ε.

**Problem.** For non-self-adjoint differential operators such as convection-diffusion ε u″ + u′ or complex Airy operators, σ\_ε(L) bulges far into the complex plane even as ε → 0, explaining exponential sensitivity of computed eigenvalues and transient norm growth.

**How the definition helps.** Measuring resolvent norm rather than isolated poles detects nearly-singular WKB quasimodes that exact eigenvalues hide (our own). Equivalence of the resolvent-norm and perturbation definitions follows from rank-one perturbation construction (our own).

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “In mathematics, the pseudospectrum of an operator is a set containing the spectrum of the operator and the numbers that are "almost" eigenvalues. Knowledge of the pseudospectrum can be particularly useful for understanding non-normal operators and their eigenfunctions.”

**Sources:**

- L. N. Trefethen and M. Embree, Spectra and Pseudospectra (2005)

### The 1D scattering matrix packages reflection, transmission, and bound-state poles

**Remember:** Relating incoming and outgoing waves at ±∞ via a 2×2 unitary S-matrix encodes flux conservation and bound states.

*Makes the theorem clean to state or prove.* Rank \#7070. MSC 34L25 (Scattering theory, inverse scattering involving ordinary differential operators), 81U05. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a short-range 1D potential V(x), matching scattering solutions of −ψ″ + Vψ = k²ψ to e<sup>±ikx</sup> as x → ±∞ defines the 2×2 scattering matrix S(k) with transmission amplitude T(k) and left/right reflection amplitudes R\_±(k).

**Problem.** Wronskian constancy forces S(k) to be unitary (\|T(k)\|² + \|R\_±(k)\|² = 1), while T(k) extends meromorphically to the upper half-plane Im k &gt; 0 with simple poles precisely at iκ<sub>n</sub> corresponding to bound states −κ<sub>n</sub>².

**How the definition helps.** Comparing Wronskians of Jost solutions at −∞ and +∞ yields unitarity and analyticity of T(k) directly from the constancy of the Wronskian (our own). Together with norming constants at the poles, R\_+(k) uniquely determines the entire potential V(x) (our own).

**Wikipedia:** [S-matrix](https://en.wikipedia.org/wiki/S-matrix). It says: “In physics, the S-matrix or scattering matrix is a matrix that relates the initial state and the final state of a physical system undergoing a scattering process.”

**Sources:**

- P. Deift and E. Trubowitz, Inverse scattering on the line (1979)

### 1D Dirac operators factor relativistic energy into a symmetric gap spectrum

**Remember:** Factoring relativistic energy into a 2×2 first-order Dirac operator yields symmetric spectrum (−∞, −m\] ∪ \[m, ∞).

*Makes the theorem clean to state or prove.* Rank \#7094. MSC 34L40 (Particular ordinary differential operators (Dirac, one-dimensional Schrödinger, etc.)), 81Q10. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The one-dimensional Dirac operator on L²(ℝ; ℂ²) is the first-order matrix differential operator D = −i σ<sub>2</sub> d/dx + m σ<sub>3</sub> + V(x), built from Pauli matrices σ<sub>2</sub>, σ<sub>3</sub> so that the free operator squares to (−d²/dx² + m²)I.

**Problem.** For decaying potentials V, D is self-adjoint on H¹(ℝ; ℂ²) with essential spectrum (−∞, −m\] ∪ \[m, ∞) and discrete eigenvalues lying inside the spectral gap (−m, m), while lacking a lower bound unlike Schrödinger operators.

**How the definition helps.** Squaring the free Dirac operator to −d²/dx² + m² reads off its symmetric two-branch essential spectrum immediately, while first-order matrix structure keeps the domain simply H¹ (our own). Computing eigenvalues inside the gap (−m, m) requires min-max principles for indefinite operators (our own).

**Wikipedia:** [Dirac operator](https://en.wikipedia.org/wiki/Dirac_operator). It says: “In mathematics and in quantum mechanics, a Dirac operator is a first-order differential operator that is a formal square root, or half-iterate, of a second-order differential operator such as a Laplacian.”

**Sources:**

- B. Thaller, The Dirac Equation (1992)
- B. M. Levitan and I. S. Sargsjan, Sturm–Liouville and Dirac Operators (1991)

### Bohr–Sommerfeld phase-space volume gives semiclassical 1D Weyl asymptotics

**Remember:** Counting Planck cells inside {p² + V(x) ≤ E} gives the exact semiclassical eigenvalue count N(E) of 1D Schrödinger.

*Makes the theorem clean to state or prove.* Rank \#8010. MSC 34L20 (Asymptotic distribution of eigenvalues, asymptotic theory of eigenfunctions for ordinary differential operators), 34L40, 81Q20. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a confining 1D Schrödinger operator H = −ℏ² d²/dx² + V(x) with V(x) → +∞ as \|x\| → ∞, the semiclassical phase-space counting function is W(E) = (1/(2πℏ)) ∬<sub>p² + V(x) ≤ E</sub> dx dp = (1/(πℏ)) ∫<sub>V(x)≤E</sub> √(E − V(x)) dx.

**Problem.** As E → ∞ (or ℏ → 0), the number of eigenvalues N(E) below E satisfies the 1D Weyl law N(E) \~ W(E), and between two simple turning points each level obeys the Bohr–Sommerfeld quantization rule ∫ √(E<sub>n</sub> − V) dx ≈ (n + 1/2)πℏ.

**How the definition helps.** Partitioning the line into intervals where V is nearly constant and bracketing with Dirichlet/Neumann conditions matches each interval's sine-mode count to its classical momentum slice (our own). The Maslov shift 1/2 comes from matching Airy connection formulas at the two turning points (our own).

**Wikipedia:** [Old quantum theory](https://en.wikipedia.org/wiki/Old_quantum_theory). It says: “The main tool of the old quantum theory was the Bohr–Sommerfeld quantization condition, a procedure for selection of certain allowed states of a classical system: the system can then only exist in one of the allowed states and not in any other state.”

**Sources:**

- E. C. Titchmarsh, Eigenfunction Expansions I (1962)
- M. Zworski, Semiclassical Analysis (2012)

### The one-dimensional p-Laplacian preserves homogeneity and Sturm oscillation

**Remember:** Using −(\|u′\|<sup>p−2</sup>u′)′ keeps (p−1)-homogeneity so the W<sup>1,p</sup> Rayleigh quotient yields exact nonlinear eigenvalues.

*Makes the theorem clean to state or prove.* Rank \#10153. MSC 34L30 (Nonlinear ordinary differential operators), 34B15. arXiv math.AP, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For 1 &lt; p &lt; ∞, the one-dimensional p-Laplacian is the quasilinear differential operator Δ<sub>p</sub> u = (\|u′\|<sup>p−2</sup> u′)′, whose nonlinear eigenvalue problem −(\|u′\|<sup>p−2</sup> u′)′ = λ \|u\|<sup>p−2</sup> u is the Euler–Lagrange equation of ∫ \|u′\|<sup>p</sup> dx / ∫ \|u\|<sup>p</sup> dx.

**Problem.** The Dirichlet 1D p-Laplacian on \[0, L\] has a discrete sequence of eigenvalues λ<sub>n</sub> = (n π<sub>p</sub> / L)<sup>p</sup> with explicit generalized sine eigenfunctions sin<sub>p</sub>(n π<sub>p</sub> x / L) having exactly n − 1 interior zeros.

**How the definition helps.** Matching the degree p − 1 on both sides preserves scaling invariance of eigenfunctions and lets the energy functional ∫ \|u′\|<sup>p</sup> dx define min-max Ljusternik–Schnirelmann critical values (our own). In 1D, integrating the conserved first integral \|u′\|<sup>p</sup> + λ\|u\|<sup>p</sup> = const solves the problem completely (our own).

**Wikipedia:** [P-Laplacian](https://en.wikipedia.org/wiki/P-Laplacian). It says: “In mathematics, the p-Laplacian, or the p-Laplace operator, is a quasilinear elliptic partial differential operator of 2nd order. It is a nonlinear generalization of the Laplace operator, where p is allowed to range over 1&lt;p&lt;∞.”

**Sources:**

- P. Lindqvist, Notes on the p-Laplace Equation (2006)

### Riesz bases capture completeness for non-self-adjoint differential operators

**Remember:** Relaxing orthonormality to bounded-invertible basis images restores stable expansions for non-self-adjoint ODEs.

*Makes the theorem clean to state or prove.* Rank \#10941. MSC 34L10 (Eigenfunctions, eigenfunction expansions, completeness of eigenfunctions of ordinary differential operators), 47E05. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence (e<sub>n</sub>) in a Hilbert space H is a Riesz basis if e<sub>n</sub> = U u<sub>n</sub> for an orthonormal basis (u<sub>n</sub>) and a bounded invertible operator U, equivalently obeying c ∑ \|a<sub>n</sub>\|² ≤ ‖∑ a<sub>n</sub> e<sub>n</sub>‖² ≤ C ∑ \|a<sub>n</sub>\|².

**Problem.** For strongly Birkhoff-regular non-self-adjoint ordinary differential operators on \[0, 1\], the eigenfunctions and root vectors (grouped into finite brackets) form a Riesz basis of L²(0, 1) despite losing orthogonality.

**How the definition helps.** Trading strict orthogonality for two-sided ℓ² norm equivalence preserves unconditional convergence and unique coefficient recovery even when eigenfunctions tilt (our own). Checking the Riesz property compares the asymptotic eigenfunctions of L against Fourier exponentials via Bari's theorem (our own).

**Wikipedia:** [Riesz sequence](https://en.wikipedia.org/wiki/Riesz_sequence). It says: “Equivalently, a Riesz basis for H is a family of the form {xn}n=1∞={Uen}n=1∞, where {en}n=1∞ is an orthonormal basis for H and U:H→H is a bounded bijective operator.”

**Sources:**

- M. A. Naimark, Linear Differential Operators (1968)
- R. Mennicken and M. Möller, Non-Self-Adjoint Boundary Eigenvalue Problems (2003)

### Wronskian Fredholm determinants turn eigenvalue multiplicity into pole order

**Remember:** Matching the boundary Wronskian to det(I + V R<sub>0</sub>(λ)) makes zero order equal algebraic eigenvalue multiplicity.

*True by definition.* Rank \#11456. MSC 34L10 (Eigenfunctions, eigenfunction expansions, completeness of eigenfunctions of ordinary differential operators), 34L15, 47B10. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a regular differential operator L with trace-class resolvent difference (L − λ)⁻¹ − (L<sub>0</sub> − λ)⁻¹, the perturbation determinant is the Fredholm determinant Δ(λ) = det(I + V(L<sub>0</sub> − λ)⁻¹), which agrees up to a nonzero factor with the boundary Wronskian.

**Problem.** The zeros of the entire function Δ(λ) are precisely the eigenvalues of L, with analytic zero multiplicity equal to algebraic root-subspace dimension, and its Hadamard product recovers trace formulas.

**How the definition helps.** Replacing the operator-valued spectrum by a single entire scalar function Δ(λ) lets Jensen's formula and Hadamard factorization count eigenvalues and prove completeness (our own). Connecting det(I + V R<sub>0</sub>(λ)) to the boundary Wronskian uses Lidskii's trace theorem for Volterra/Green kernels (our own).

**Wikipedia:** [Fredholm determinant](https://en.wikipedia.org/wiki/Fredholm_determinant). It says: “In mathematics, the Fredholm determinant is a complex-valued function which generalizes the determinant of a finite dimensional linear operator.”

**Sources:**

- B. Simon, Trace Ideals and Their Applications (2005)

### Swapping differential operator factors yields an isospectral Darboux partner

**Remember:** Swapping first-order factors in BA + λ to AB + λ satisfies A(BA + λ) = (AB + λ)A, transferring eigenfunctions.

*True by definition. Confidence: medium.* Rank \#12476. MSC 34L10 (Eigenfunctions, eigenfunction expansions, completeness of eigenfunctions of ordinary differential operators). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a second-order operator factor as BA + λ, where A and B are first-order linear differential operators with smooth coefficients on an interval. Its Darboux partner AB + λ has the factors swapped, so A(BA + λ) = (AB + λ)A.

**Problem.** Choose any number μ different from λ. Applying A maps local solutions of (BA + λ)u = μu bijectively onto those of (AB + λ)v = μv.

**How the definition helps.** The identity A(BA + λ) = (AB + λ)A sends each solution at μ of the first operator to a solution at μ of the second (our own). On solutions at μ, BA acts as multiplication by μ − λ, so applying B and dividing by μ − λ inverts A (our own).

**Paper or page:** [Exceptional Gegenbauer polynomials via isospectral deformation](https://arxiv.org/abs/2110.04059v1). It says: “A multi-step rational Darboux transformation is necessarily a factorization chain, and viceversa.”

**Sources:**

- [Exceptional Gegenbauer polynomials via isospectral deformation](https://arxiv.org/abs/2110.04059v1)

### Horizontal sections turn flat holomorphic connections into local systems

**Remember:** Flat connections ∇v = 0 on a Riemann surface correspond equivalently to finite-dimensional π₁ representations.

*Makes the theorem clean to state or prove.* Rank \#1396. MSC 34M03 (Linear ordinary differential equations and systems in the complex domain), 32L05. arXiv math.AG, math.CA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A connection ∇ on a vector bundle differentiates sections and obeys the product rule ∇(fv) = f′v + f∇v. On a coordinate patch of a curve with a basis, it is ∇v = v′(x) + A(x)v(x) for a matrix of functions A(x), and a section is horizontal when v′(x) + A(x)v(x) = 0. The connection is flat when its curvature is zero, which means that transport of horizontal vectors around small loops is trivial. On a curve there is only one variable, so every holomorphic connection is flat.

**Problem.** On a Riemann surface X, sending a holomorphic vector bundle with a holomorphic connection to its horizontal sections is an equivalence onto the local systems of finite-dimensional complex vector spaces. For connected X these are the finite-dimensional complex representations of the fundamental group of X.

**How the definition helps.** On a small disc the equation v′ + A(x)v = 0 has exactly one solution for each starting vector (our own). So the horizontal sections on a disc form an n-dimensional space, and they agree on overlaps of discs, which makes them a local system (our own). In the other direction, a local system L gives the bundle of functions with values in L, with the connection that differentiates the functions (our own). The work is the existence and uniqueness theorem for linear differential equations (our own).

**Wikipedia:** [Riemann–Hilbert correspondence](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_correspondence). It says: “The problem is usually formulated as a correspondence between flat connections on algebraic vector bundles and representations of the fundamental group.”

**Sources:**

- [P. Deligne, Équations différentielles à points singuliers réguliers, Lecture Notes in Mathematics 163 (1970)](https://doi.org/10.1007/BFb0061194)

### The Nevanlinna characteristic turns meromorphic ODE proofs into growth inequalities

**Remember:** Splitting growth into m(r, f) + N(r, f) makes m(r, f′/f) = S(r, f) turn meromorphic ODE proofs into short bounds.

*Makes the theorem clean to state or prove.* Rank \#1845. MSC 34M05 (Entire and meromorphic solutions to ordinary differential equations in the complex domain), 30D35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a meromorphic function f on ℂ, the Nevanlinna characteristic T(r, f) = m(r, f) + N(r, f) adds the boundary average m(r, f) of log⁺\|f\| on \|z\| = r to the integrated pole count N(r, f) inside \|z\| ≤ r.

**Problem.** Nevanlinna's lemma on the logarithmic derivative gives m(r, f<sup>(k)</sup>/f) = S(r, f) (negligible compared to T(r, f) off a small set), yielding instant nonexistence, Malmquist–Yosida, and pole-density theorems for complex ODEs.

**How the definition helps.** Because differentiation barely increases the proximity function m(r, f), rewriting an algebraic ODE in terms of logarithmic derivatives f<sup>(k)</sup>/f lets algebraic degrees dominate derivatives automatically (our own). Proving the logarithmic-derivative lemma itself is the analytical core using Poisson–Jensen's formula (our own).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “A fundamental tool is the Nevanlinna characteristic T(r, f) which measures the rate of growth of a meromorphic function.”

**Sources:**

- I. Laine, Nevanlinna Theory and Complex Differential Equations (1993)

### Liouvillian field towers formalize closed-form integration by quadratures

**Remember:** Building differential fields from integrals, exponentials, and roots turns quadrature solvability into algebra.

*Makes the theorem clean to state or prove.* Rank \#1863. MSC 34M15 (Algebraic aspects (differential-algebraic, hypertranscendence, group-theoretical) of ordinary differential equations in the complex domain), 12H05. arXiv math.CA, math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A differential field extension L/K is Liouvillian if it is built by a finite tower K = K<sub>0</sub> ⊂ K<sub>1</sub> ⊂ ⋯ ⊂ K<sub>m</sub> = L where each step adjoins an element algebraic over K<sub>i</sub>, an integral (u′ ∈ K<sub>i</sub>), or an exponential of an integral (u′/u ∈ K<sub>i</sub>).

**Problem.** Liouville's theorem and the Kolchin–Picard–Vessiot correspondence prove that a linear ODE has Liouvillian solutions if and only if the identity component of its differential Galois group is solvable, certifying impossibility for Airy, Bessel, and e<sup>−x²</sup>.

**How the definition helps.** Capturing 'closed form' by three purely algebraic derivation rules lets Galois automorphisms act cleanly on each rung of the tower—additive groups for integrals, multiplicative groups for exponentials, finite groups for roots (our own). Showing no hidden cancellation occurs uses Rosenlicht's partial-fraction lemma (our own).

**Wikipedia:** [Liouville's theorem (differential algebra)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28differential_algebra%29). It says: “In mathematics, Liouville's theorem, originally formulated by French mathematician Joseph Liouville in 1833 to 1841, places an important restriction on antiderivatives that can be expressed as elementary functions.”

**Sources:**

- M. van der Put and M. F. Singer, Galois Theory of Linear Differential Equations (2003)

### The Schwarzian derivative links second-order ODEs to projective triangle maps

**Remember:** The Möbius-invariant Schwarzian {u<sub>1</sub>/u<sub>2</sub>, z} = 2Q(z) links 2nd-order ODEs directly to Schwarz triangle maps.

*True by definition.* Rank \#2524. MSC 34M15 (Algebraic aspects (differential-algebraic, hypertranscendence, group-theoretical) of ordinary differential equations in the complex domain), 34M03, 30C20. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Schwarzian derivative of a locally injective holomorphic function f is {f, z} = (f″/f′)′ − ½(f″/f′)², which vanishes identically if and only if f is a Möbius transformation.

**Problem.** The ratio f = u<sub>1</sub>/u<sub>2</sub> of any two linearly independent solutions of u″ + Q(z)u = 0 satisfies {f, z} = 2Q(z); for hypergeometric ODEs, f maps the upper half-plane to a circular-arc Schwarz triangle, yielding Schwarz's complete list of algebraic hypergeometric functions.

**How the definition helps.** Quotienting out the PGL<sub>2</sub>(ℂ) choice of solution basis by a Möbius-invariant differential operator turns the linear ODE directly into a geometric conformal-mapping equation (our own). Identifying when the reflected triangles tile the sphere finitely reduces Schwarz's list to finite subgroups of SO(3) (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “In mathematics, the Schwarzian derivative is an operator similar to the derivative which is invariant under Möbius transformations.”

**Sources:**

- H. A. Schwarz, Ueber diejenigen Fälle, in welchen die Gaussische hypergeometrische Reihe eine algebraische Function ihres vierten Elementes darstellt (1873)

### Fuchsian equations impose a global sum rule on local exponents

**Remember:** Making every pole on ℙ¹ (including ∞) regular forces all local characteristic exponents to obey Fuchs's sum rule.

*Rules out counterexamples.* Rank \#3250. MSC 34M03 (Linear ordinary differential equations and systems in the complex domain), 34M35. arXiv math.CA, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear ODE on the Riemann sphere ℙ¹ is Fuchsian if every singular point (including z = ∞) is a regular singular point, meaning the coefficient of y<sup>(n−k)</sup> has poles of order at most k at each singularity.

**Problem.** For an nth-order Fuchsian equation with m regular singularities, the sum of all m·n local characteristic exponents equals (m − 2)n(n − 1)/2 (the Fuchs relation), constraining global monodromy tightly.

**How the definition helps.** Allowing only regular poles makes the trace coefficient a meromorphic 1-form with simple poles whose residues are the local exponent sums, so Cauchy's residue theorem on ℙ¹ forces the Fuchs relation in one line (our own). The hard global work is linking those exponents to the conjugacy classes of the monodromy matrices (our own).

**Wikipedia:** [Fuchs's theorem](https://en.wikipedia.org/wiki/Fuchs%27s_theorem). It says: “has a solution expressible by a generalised Frobenius series when p(x), q(x) and g(x) are analytic at x=a or a is a regular singular point.”

**Sources:**

- E. L. Ince, Ordinary Differential Equations (1926)
- K. Iwasaki, H. Kimura, S. Shimomura, and M. Yoshida, From Gauss to Painlevé (1991)

### Resonant monomials isolate the exact obstructions in Poincaré–Dulac normal forms

**Remember:** Flagging resonances λ<sub>j</sub> = ∑ m<sub>k</sub> λ<sub>k</sub> isolates the only nonlinear terms formal biholomorphisms cannot eliminate.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3270. MSC 34M35 (Singularities, monodromy and local behavior of solutions to ordinary differential equations in the complex domain, normal forms), 34C20. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a holomorphic vector field z′ = Λ z + O(\|z\|²) near 0 ∈ ℂⁿ with eigenvalues λ<sub>1</sub>, …, λ<sub>n</sub>, a monomial z<sup>m</sup> e<sub>j</sub> (\|m\| ≥ 2) is resonant if the homological divisor λ<sub>j</sub> − ∑ m<sub>k</sub> λ<sub>k</sub> vanishes.

**Problem.** The Poincaré–Dulac theorem proves that every holomorphic vector field is formally conjugate to its linear part plus resonant monomials only; when no resonances occur, it is formally linearizable.

**How the definition helps.** In degree d, the Lie bracket \[Λ z, h<sub>d</sub>(z)\] acts diagonally on monomials with eigenvalues ∑ m<sub>k</sub> λ<sub>k</sub> − λ<sub>j</sub>, so nonresonant terms cancel term-by-term by simple division (our own). Convergence of the formal conjugacy is a separate question governed by Poincaré vs. Siegel geometry (our own).

**Wikipedia:** [Frobenius method](https://en.wikipedia.org/wiki/Frobenius_method). It says: “In mathematics, the method of Frobenius, named after Ferdinand Georg Frobenius, is a way to find an infinite series solution for a linear second-order ordinary differential equation of the form”

**Sources:**

- V. I. Arnold, Geometrical Methods in the Theory of Ordinary Differential Equations (1988)
- Yu. Ilyashenko and S. Yakovenko, Lectures on Analytic Differential Equations (2008)

### The monodromy matrix of v′ = (A/z)v around zero is exp(2πiA)

**Remember:** Analytic continuation of local solutions around a loop defines monodromy; for v′ = (A/z)v it is exp(2πiA).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4166. MSC 34M35 (Singularities, monodromy and local behavior of solutions to ordinary differential equations in the complex domain, normal forms), 32S40. arXiv math.CA, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Take a family of vector spaces with a rule for transporting vectors along paths, where transport depends only on the path up to deformation with fixed endpoints. Transport around a closed loop at x returns to the space at x, so the whole trip is one invertible linear map of that space, called the monodromy of the loop, and in a basis it is the monodromy matrix. For a linear differential equation the spaces are the local solutions, and transport is analytic continuation along the path.

**Problem.** Let A be a constant n × n complex matrix. For the equation v′(x) = (A/x)v(x) on the complex plane without 0, the monodromy matrix of a loop that goes once counterclockwise around 0 is exp(2πiA). For A with rows (0, 1) and (0, 0), the solutions are spanned by (1, 0) and (log x, 1), and the monodromy matrix has rows (1, 2πi) and (0, 1).

**How the definition helps.** The definition needs only the solutions near one point and their continuation around the loop, not a single-valued formula on the whole punctured plane. The solutions are v(x) = exp(A log x)c for constant vectors c (our own). Along the loop log x increases by 2πi, so each solution comes back multiplied by exp(2πiA) (our own). The work is the existence and uniqueness theorem for linear equations, which makes continuation along a path well defined (our own).

**Wikipedia:** [Monodromy](https://en.wikipedia.org/wiki/Monodromy). It says: “Linear differential equations defined in an open, connected set S in the complex plane have a monodromy group”

**Sources:** none listed.

### Regular singular points prevent exponential blow-up on sectors

**Remember:** Capping poles of y″ + p(z)y′ + q(z)y = 0 at orders 1 and 2 guarantees algebraic growth in every sector.

*Rules out counterexamples.* Rank \#6145. MSC 34M35 (Singularities, monodromy and local behavior of solutions to ordinary differential equations in the complex domain, normal forms). arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A singularity of y″ + p(z)y′ + q(z)y = 0 at zero is regular if p has at most a simple pole and q at most a double pole. Equivalently, zp(z) and z²q(z) extend analytically to zero.

**Problem.** At a regular singularity, on each sufficiently small sector with a fixed logarithm, every solution satisfies \|y(z)\| ≤ C/\|z\|ᴺ for some positive C and N.

**How the definition helps.** By the Frobenius theorem, solutions combine zʳ and zʳ log z times convergent power series, which grow at most like a power of 1/\|z\| on a sector. Without the condition, z⁴y″ + (2z³ + z²)y′ = 0 has the solution exp(1/z) (our own). On the positive real axis it outgrows every inverse power (our own).

**Wikipedia:** [Regular singular point](https://en.wikipedia.org/wiki/Regular_singular_point). It says: “a regular singular point, where the growth of solutions is bounded (in any small sector) by an algebraic function”

**Sources:** none listed.

### The Riemann P-symbol reduces hypergeometric symmetries to table shuffles

**Remember:** Listing 3 poles and 6 exponents in a 3×3 P-symbol fixes the ODE and turns Kummer's 24 solutions into shuffles.

*Makes the theorem clean to state or prove.* Rank \#6165. MSC 34M03 (Linear ordinary differential equations and systems in the complex domain), 33C05. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Riemann's P-symbol P{a b c; α β γ; α′ β′ γ′; z} denotes the solution space of the unique second-order Fuchsian ODE on ℙ¹ with regular singularities at a, b, c and exponent pairs (α, α′), (β, β′), (γ, γ′) summing to 1.

**Problem.** Because three singular points and six exponents determine the Papperitz equation with zero free parameters, every Möbius permutation of {0, 1, ∞} and exponent shift generates all 24 Kummer solutions of the hypergeometric equation effortlessly.

**How the definition helps.** Encoding the ODE by its invariant singularity-exponent table rather than explicit rational coefficients makes Möbius covariance transparent, turning pages of chain-rule algebra into permuting columns of a 3×3 array (our own). Uniqueness holds because 3 regular singularities leave no room for accessory parameters (our own).

**Wikipedia:** [Riemann's differential equation](https://en.wikipedia.org/wiki/Riemann%27s_differential_equation). It says: “Applying Möbius transformations will adjust the positions of the regular singular points, while other transformations (see below) can change the exponents at the regular singular points, subject to the exponents adding up to 1.”

**Sources:**

- E. G. C. Poole, Introduction to the Theory of Linear Differential Equations (1936)

### The Wiman–Valiron central index turns entire ODEs into algebraic equations

**Remember:** Using f<sup>(k)</sup> ≈ (ν(r)/z)<sup>k</sup> f near maximum-modulus points turns entire-solution ODEs into algebraic order equations.

*Makes the theorem clean to state or prove.* Rank \#6188. MSC 34M05 (Entire and meromorphic solutions to ordinary differential equations in the complex domain), 34M10, 30D20. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an entire function f(z) = ∑ a<sub>n</sub> z<sup>n</sup>, the central index ν(r) is the largest index n achieving the maximum term μ(r) = max<sub>k</sub> \|a<sub>k</sub>\| r<sup>k</sup> on the circle \|z\| = r.

**Problem.** Outside an exceptional set of finite logarithmic measure, f<sup>(k)</sup>(z) = (ν(r)/z)<sup>k</sup> (1 + o(1)) f(z) at maximum-modulus points, proving that every entire solution of a polynomial-coefficient linear ODE has finite rational order determined by its Newton–Puiseux slopes.

**How the definition helps.** Replacing every k-th derivative with multiplication by (ν(r)/z)<sup>k</sup> collapses a differential equation into an algebraic relation between ν(r) and r (our own). Bounding the tail terms outside the exceptional set of radii is the delicate Borel-measure estimate of Wiman and Valiron (our own).

**Wikipedia:** [Wiman–Valiron theory](https://en.wikipedia.org/wiki/Wiman%E2%80%93Valiron_theory). It says: “The main result of the theory is an asymptotic formula for the function and its derivatives near the point where the maximum modulus of this function is attained.”

**Sources:**

- W. K. Hayman, The local growth of power series: a survey of the Wiman–Valiron method (1974)

### Hypertranscendence cleanly proves the Gamma function obeys no algebraic ODE

**Remember:** Defining hypertranscendence as obeying no polynomial ODE P(z, y, …, y<sup>(n)</sup>) = 0 makes Hölder's theorem testable.

*True by definition.* Rank \#8035. MSC 34M15 (Algebraic aspects (differential-algebraic, hypertranscendence, group-theoretical) of ordinary differential equations in the complex domain), 33B15, 12H05. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A meromorphic function f(z) is differentially algebraic if it satisfies a nontrivial polynomial ODE P(z, f, f′, …, f<sup>(n)</sup>) = 0 over ℂ; otherwise f is differentially transcendental (hypertranscendental).

**Problem.** Hölder's theorem (1887) proves that Euler's Gamma function Γ(z) is hypertranscendental—unlike elliptic or Painlevé functions, Γ satisfies no algebraic differential equation of any order.

**How the definition helps.** Ordering monomials lexicographically in (y, y′, …, y<sup>(n)</sup>) lets a minimal-degree algebraic ODE for Γ(z) contradict the shift identity Γ(z + 1) = z Γ(z) by comparing leading terms after shifting z ↦ z + 1 (our own). The same differential-algebraic framework extends to the Riemann zeta function via Voronin universality (our own).

**Wikipedia:** [Hölder's theorem](https://en.wikipedia.org/wiki/H%C3%B6lder%27s_theorem). It says: “Hölder's theorem (differential algebra), a theorem stating that the gamma function does not satisfy any nontrivial algebraic differential equation”

**Sources:**

- O. Hölder, Ueber die Eigenschaft der Gammafunction keiner algebraischen Differentialgleichung zu genügen (1887)

### PT-symmetry preserves real discrete spectra for complex non-Hermitian ODEs

**Remember:** Imposing parity-time symmetry V(−z) = V̄(z̄) on Stokes wedges keeps complex non-Hermitian spectra purely real.

*Makes the theorem clean to state or prove.* Rank \#8064. MSC 34M46 (Spectral theory for ordinary differential operators in the complex domain), 34L40, 81Q12. arXiv math.SP, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complex 1D Schrödinger operator H = −d²/dz² + V(z) on a contour inside two Stokes wedges is PT-symmetric if it commutes with combined spatial reflection P (z ↦ −z) and complex conjugation T, i.e. V(−z) = V̄(z̄).

**Problem.** By the Dorey–Dunning–Tateo theorem, the non-Hermitian operator −d²/dz² + ix³ (and −d²/dz² − (iz)<sup>N</sup> for N ≥ 2) has a purely real, positive, discrete spectrum despite lacking self-adjointness.

**How the definition helps.** Anti-linear PT symmetry forces non-real eigenvalues to appear in conjugate pairs; when every eigenfunction is itself PT-invariant (unbroken symmetry), all eigenvalues stay pinned on ℝ (our own). Proving reality for ix³ rigorously relies on the ODE/IM correspondence linking Stokes multipliers to Bethe-ansatz functional relations (our own).

**Wikipedia:** [Non-Hermitian quantum mechanics](https://en.wikipedia.org/wiki/Non-Hermitian_quantum_mechanics). It says: “Non-Hermitian systems exhibit markedly distinct behavior from Hermitian analogs arising from the intrinsic asymmetry in the Hamiltonian matrix.”

**Sources:**

- C. M. Bender and S. Boettcher, Real spectra in non-Hermitian Hamiltonians having PT symmetry (1998)
- P. Dorey, C. Dunning, and R. Tateo, Spectral equivalences, Bethe ansatz equations, and reality properties in PT-symmetric quantum mechanics (2001)

### Malmquist's degree test singles out Riccati among rational first-order ODEs

**Remember:** Testing y-degree of y′ = R(z, y) forces any ODE with a transcendental meromorphic solution to be Riccati (deg ≤ 2).

*Rules out counterexamples. Confidence: medium.* Rank \#9375. MSC 34M04 (Nonlinear ordinary differential equations and systems in the complex domain), 34M05. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a rational first-order ODE y′ = P(z, y)/Q(z, y) in lowest terms, its y-degree is max(deg<sub>y</sub> P, deg<sub>y</sub> Q), governing how fast the right-hand side grows relative to a meromorphic solution y.

**Problem.** Malmquist's theorem states that if y′ = R(z, y) admits at least one transcendental meromorphic solution in ℂ, then R(z, y) must be a polynomial in y of degree at most 2—that is, a Riccati equation.

**How the definition helps.** Comparing the Nevanlinna characteristic of y′ (at most 2 T(r, y)) against Valiron–Mohon'ko's identity T(r, R(z, y)) = (deg<sub>y</sub> R)·T(r, y) kills every degree ≥ 3 in two lines (our own). Ruling out degree-2 rational denominators uses a local pole-multiplicity balance (our own).

**Wikipedia:** [Riccati equation](https://en.wikipedia.org/wiki/Riccati_equation). It says: “In mathematics, a Riccati equation in the narrowest sense is any first-order ordinary differential equation that is quadratic in the unknown function.”

**Sources:**

- I. Laine, Nevanlinna Theory and Complex Differential Equations (1993)

### The exponent of convergence of zeros governs complex oscillation theory

**Remember:** Measuring zero density λ(f) = inf{α : ∑\|z<sub>n</sub>\|<sup>−α</sup> &lt; ∞} turns Bank–Laine oscillation into a growth comparison.

*Makes the theorem clean to state or prove.* Rank \#9400. MSC 34M10 (Oscillation, growth of solutions to ordinary differential equations in the complex domain), 30D15. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an entire solution f of w″ + A(z)w = 0 with nonzero zeros (z<sub>n</sub>), the exponent of convergence of zeros is λ(f) = inf{α &gt; 0 : ∑ \|z<sub>n</sub>\|<sup>−α</sup> &lt; ∞}, equaling limsup (log n(r, 1/f))/log r.

**Problem.** By the Bank–Laine theorem, if A(z) is a polynomial of degree n, then any two linearly independent solutions f<sub>1</sub>, f<sub>2</sub> satisfy max(λ(f<sub>1</sub>), λ(f<sub>2</sub>)) = (n + 2)/2, and when A is transcendental of non-integer finite order, at least one has λ(f) = ∞.

**How the definition helps.** Applying Hadamard factorization to the product E = f<sub>1</sub> f<sub>2</sub> expresses −4A explicitly in terms of E′/E and E″/E, linking the zero density of E directly to the growth order of A (our own). The delicate step for fractional-order A uses the Bank–Laine identity 4A = (E′/E)² − 2(E″/E) − c²/E² (our own).

**Wikipedia:** [Hadamard factorization theorem](https://en.wikipedia.org/wiki/Hadamard_factorization_theorem). It says: “In mathematics, and particularly in the field of complex analysis, the Hadamard factorization theorem asserts that every entire function with finite order can be represented as a product involving its zeroes and an exponential of a polynomial.”

**Sources:**

- S. B. Bank and I. Laine, On the oscillation theory of f″ + Af = 0 where A is entire (1982)

### Connection matrices link Frobenius expansions at zero to asymptotics at infinity

**Remember:** Continuing a Frobenius basis at 0 into an asymptotic basis at ∞ turns special-function asymptotics into one matrix.

*Makes the theorem clean to state or prove.* Rank \#9420. MSC 34M40 (Stokes phenomena and connection problems (linear and nonlinear) for ordinary differential equations in the complex domain), 33C10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear ODE with a regular singularity at 0 and a singularity at ∞, the central connection matrix C is the constant invertible matrix expressing the analytic continuation of a canonical Frobenius basis at 0 in a canonical sectorial basis at ∞.

**Problem.** Computing C yields exact large-z asymptotics for Airy, Bessel, and hypergeometric functions and determines the global monodromy group directly when combined with local monodromy and Stokes matrices.

**How the definition helps.** Linearity guarantees that analytic continuation of any solution along a path from 0 to ∞ is a constant linear combination of the basis at ∞, concentrating all global behavior into one matrix C (our own). Evaluating C explicitly uses Laplace/Mellin–Barnes contour integrals or steepest descent (our own).

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “In fact, the Airy equation is the simplest second-order linear differential equation with a turning point”

**Sources:**

- F. W. J. Olver, Asymptotics and Special Functions (1974)

### Confluence merges regular singularities into canonical irregular ODEs

**Remember:** Colliding two regular poles produces Kummer, Bessel, and Airy ODEs as confluent limits of the hypergeometric ODE.

*Makes the theorem clean to state or prove.* Rank \#10179. MSC 34M03 (Linear ordinary differential equations and systems in the complex domain), 33C15. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Confluence is the limiting procedure of coalescing two or more regular singular points of a Fuchsian ODE (such as sending z = b → ∞ in the Gauss hypergeometric equation) to create an irregular singular point of higher Poincaré rank.

**Problem.** Nearly all classical special-function ODEs—Kummer, Whittaker, Bessel, Hermite, and Airy—arise by successive confluence from the three-singularity hypergeometric equation, inheriting integral representations and connection formulas as limits.

**How the definition helps.** Viewing irregular ODEs as degenerate limits of Fuchsian ones transfers hypergeometric identities and monodromy data across families via parameter scaling (our own). Passing to the limit rigorously requires tracking how local monodromy matrices merge into Stokes matrices (our own).

**Wikipedia:** [Confluent hypergeometric function](https://en.wikipedia.org/wiki/Confluent_hypergeometric_function). It says: “In mathematics, a confluent hypergeometric function is a solution of a confluent hypergeometric equation, which is a degenerate form of a hypergeometric differential equation where two of the three regular singularities merge into an irregular singularity.”

**Sources:**

- W. Wasow, Asymptotic Expansions for Ordinary Differential Equations (1965)

### Clunie's lemma bounds differential polynomials by isolating a dominant power

**Remember:** Writing f<sup>n</sup> P(f) = Q(f) (deg Q ≤ n) forces m(r, P(f)) = S(r, f), giving Painlevé solutions infinitely many poles.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10208. MSC 34M05 (Entire and meromorphic solutions to ordinary differential equations in the complex domain), 30D35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a meromorphic function f, a differential polynomial P(z, f) is a polynomial in f, f′, …, f<sup>(k)</sup> with small meromorphic coefficients (T(r, a) = S(r, f)); Clunie's condition writes an ODE as f<sup>n</sup> P(z, f) = Q(z, f) with total degree of Q at most n.

**Problem.** Clunie's lemma concludes m(r, P(z, f)) = S(r, f), immediately ruling out entire transcendental solutions to Painlevé equations (like w″ = 6w² + z) and forcing infinitely many poles.

**How the definition helps.** Splitting the circle \|z\| = r into {\|f\| &lt; 1} (where P is bounded by derivatives) and {\|f\| ≥ 1} (where dividing by f<sup>n</sup> cancels every power in Q) makes the proximity integral vanish up to logarithmic-derivative errors (our own). The proof is half a page once Nevanlinna's lemma is in hand (our own).

**Wikipedia:** [Value distribution theory of holomorphic functions](https://en.wikipedia.org/wiki/Value_distribution_theory_of_holomorphic_functions). It says: “The purpose of the theory is to provide quantitative measures of the number of times a function f(z) assumes a value a, as z grows in size, refining the Picard theorem on behaviour close to an essential singularity.”

**Sources:**

- J. Clunie, On integral and meromorphic functions (1962)
- I. Laine, Nevanlinna Theory and Complex Differential Equations (1993)

### Accessory parameters separate rigid hypergeometric ODEs from Heun equations

**Remember:** Counting coefficients free of local exponents shows why 3 poles are rigid while 4 add Heun's accessory parameter.

*Makes the theorem clean to state or prove.* Rank \#10960. MSC 34M03 (Linear ordinary differential equations and systems in the complex domain), 33E30. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Fuchsian ODE with four or more regular singularities, an accessory parameter (such as q in Heun's equation) is a coefficient not fixed by the positions of the singular points or their local characteristic exponents.

**Problem.** Whereas three regular singularities determine a rigid hypergeometric system uniquely from local data, Heun's four-singularity equation carries one accessory parameter that varies the global monodromy representation nontrivially.

**How the definition helps.** Separating local Riemann-scheme data from residual rational coefficients immediately explains why hypergeometric connection formulas are closed-form gamma ratios while Heun connection matrices are transcendental (our own). Determining which values of q yield polynomial or finite-monodromy solutions is a deep moduli problem (our own).

**Wikipedia:** [Heun function](https://en.wikipedia.org/wiki/Heun_function). It says: “In mathematics, the local Heun function Hℓ(a,q;α,β,γ,δ;z) is the solution of Heun's differential equation that is holomorphic and 1 at the singular point z = 0.”

**Sources:**

- A. Ronveaux, Heun's Differential Equations (1995)

### Apparent singularities decouple trivial local monodromy from coefficient poles

**Remember:** Allowing regular poles where all solutions stay single-valued removes the rigidity blocking monodromy realization.

*Rules out counterexamples.* Rank \#11470. MSC 34M35 (Singularities, monodromy and local behavior of solutions to ordinary differential equations in the complex domain, normal forms), 34M03. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A singular point z<sub>0</sub> of a linear ODE is an apparent singularity if the equation's coefficients have poles at z<sub>0</sub>, yet every local solution is meromorphic (or holomorphic) at z<sub>0</sub> with trivial local monodromy.

**Problem.** Apparent singularities occur wherever the Wronskian of a holomorphic solution basis vanishes; permitting at most n(n−1)m apparent singularities lets every monodromy representation of π<sub>1</sub>(ℙ¹ \\ S) be realized by a scalar Fuchsian ODE.

**How the definition helps.** Distinguishing true branching singularities from coordinate artifacts where a basis drops rank explains why scalar ODEs need extra apparent poles to match the parameter count of monodromy representations (our own). Detecting an apparent singularity checks integer exponents plus vanishing of all logarithmic terms (our own).

**Wikipedia:** [Monodromy](https://en.wikipedia.org/wiki/Monodromy). It says: “In mathematics, monodromy is the study of how objects from mathematical analysis, algebraic topology, algebraic geometry and differential geometry behave as they "run round" a singularity.”

**Sources:**

- E. L. Ince, Ordinary Differential Equations (1926)
- D. V. Anosov and A. A. Bolibruch, The Riemann–Hilbert Problem (1994)

### The Hilger cylinder transform defines the time-scale exponential

**Remember:** Integrating ξ\_μ(p) = log(1 + μp)/μ defines e<sub>p</sub>(t, s), turning e<sub>p</sub>·e<sub>q</sub> = e<sub>p⊕q</sub> into a one-line identity.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9445. MSC 34N05 (Dynamic equations on time scales or measure chains), 33E99. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For step size h &gt; 0, the Hilger cylinder transformation is ξ<sub>h</sub>(z) = (1/h) Log(1 + hz) (with ξ<sub>0</sub>(z) = z); for regressive p, the time-scale exponential is e<sub>p</sub>(t, s) = exp(∫<sub>s</sub><sup>t</sup> ξ<sub>μ(τ)</sub>(p(τ)) Δτ).

**Problem.** The function y(t) = e<sub>p</sub>(t, s) is the unique solution of y<sup>Δ</sup> = p(t)y with y(s) = 1, satisfies the semigroup law e<sub>p</sub>(t, r)e<sub>p</sub>(r, s) = e<sub>p</sub>(t, s) and e<sub>p</sub> e<sub>q</sub> = e<sub>p ⊕ q</sub>, and specializes to e<sup>p(t−s)</sup> on ℝ and (1 + p)<sup>t−s</sup> on ℤ.

**How the definition helps.** Taking the cylinder logarithm linearizes the discrete multiplicative jump 1 + μp into an additive delta-integrand, so exponential identities follow straight from additivity of the integral (our own). The analytical care lies in choosing the principal branch of Log on the Hilger strip −π/h &lt; Im z ≤ π/h (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “The delta integral is defined as the antiderivative with respect to the delta derivative. If F(t) has a continuous derivative f(t)=FΔ(t) one sets ∫rsf(t)Δ(t)=F(s)−F(r).”

**Sources:**

- S. Hilger, Analysis on measure chains — a unified approach to continuous and discrete calculus (1990)

### Regressive functions form an abelian group under circle-plus

**Remember:** Requiring 1 + μ(t)p(t) ≠ 0 makes y<sup>Δ</sup> = p y invertible and turns p ⊕ q = p + q + μpq into a group.

*Rules out counterexamples. Confidence: medium.* Rank \#10238. MSC 34N05 (Dynamic equations on time scales or measure chains), 39A10. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A function p : 𝕋 → ℝ (or ℂ) is regressive if 1 + μ(t)p(t) ≠ 0 for all t ∈ 𝕋<sup>κ</sup>; on regressive functions, circle-plus addition is p ⊕ q = p + q + μpq and circle-minus inverse is ⊖p = −p/(1 + μp).

**Problem.** Under circle-plus, the regressive functions form an abelian group, and every first-order linear dynamic equation y<sup>Δ</sup> = p(t)y has a unique nonvanishing solution on the entire time scale.

**How the definition helps.** Since y(σ(t)) = (1 + μ(t)p(t))y(t), regressivity is the exact nonvanishing condition that prevents a solution from collapsing to zero across a discrete jump (our own). Defining p ⊕ q to match the product rule (1 + μp)(1 + μq) = 1 + μ(p ⊕ q) makes algebraic manipulation of linear equations effortless (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “In mathematics, time-scale calculus is a unification of the theory of difference equations with that of differential equations, unifying integral and differential calculus with the calculus of finite differences, offering a formalism for studying hybrid systems.”

**Sources:**

- M. Bohner and A. Peterson, Dynamic Equations on Time Scales (2001)

### The Hilger stability disk unifies half-plane and unit-circle stability

**Remember:** Requiring \|1 + μλ\| &lt; 1 defines the Hilger disk, unifying Re λ &lt; 0 on ℝ and \|1 + λ\| &lt; 1 on ℤ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10262. MSC 34N05 (Dynamic equations on time scales or measure chains), 34D20, 39A30. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a time scale with graininess μ(t), the Hilger stability region consists of eigenvalues λ ∈ ℂ satisfying lim<sub>t→∞</sub> (1/t) ∫<sub>t<sub>0</sub></sub><sup>t</sup> (1/μ(s)) log\|1 + μ(s)λ\| Δs &lt; 0, which for constant graininess μ &gt; 0 is the open disk \|1 + μλ\| &lt; 1.

**Problem.** The linear dynamic system y<sup>Δ</sup> = A y with constant matrix A on a bounded-graininess time scale is exponentially stable if and only if every eigenvalue of A lies inside the Hilger stability region.

**How the definition helps.** Expressing the one-step amplification as 1 + μλ puts continuous exponential decay (tangent to the imaginary axis as μ → 0) and discrete Schur contraction (centered at −1/μ) into one geometric disk (our own). For variable graininess, the proof balances the time-averaged cylinder log over dense and scattered epochs (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “The s-domain's left half-plane maps to the area inside the z-domain's unit circle, while the s-domain's right half-plane maps to the area outside of the z-domain's unit circle.”

**Sources:**

- C. Pötzsche, S. Siegmund, and F. Wirth, A spectral characterization of exponential stability for linear time-invariant systems on time scales (2003)

### The time-scale Laplace transform unifies Laplace and Z-transforms

**Remember:** Integrating f(t) e<sub>⊖z</sub>(σ(t), 0) Δt converts linear dynamic IVPs into algebra, recovering Laplace and Z-transforms.

*Makes the theorem clean to state or prove.* Rank \#11482. MSC 34N05 (Dynamic equations on time scales or measure chains), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a function f of exponential type on a time scale 𝕋 unbounded above with 0 ∈ 𝕋, the Hilger–Bohner Laplace transform is L{f}(z) = ∫<sub>0</sub><sup>∞</sup> f(t) e<sub>⊖z</sub>(σ(t), 0) Δt for regressive z.

**Problem.** The time-scale Laplace transform obeys L{f<sup>Δ}</sup>(z) = z L{f}(z) − f(0) and maps convolution to multiplication, reducing constant-coefficient linear dynamic equations to rational algebra while specializing to Laplace on ℝ and shifted Z-transform on ℤ.

**How the definition helps.** Evaluating the kernel e<sub>⊖z</sub> at σ(t) makes delta integration by parts cancel the graininess factor cleanly, producing the exact factor z without extra μ terms (our own). Checking convergence requires bounding \|e<sub>⊖z</sub>(t, 0)\| uniformly on right-half Hilger strips (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “A Laplace transform can be defined for functions on time scales, which uses the same table of transforms for any arbitrary time scale. This transform can be used to solve dynamic equations on time scales.”

**Sources:**

- M. Bohner and A. Peterson, Laplace transform and Z-transform: unification and extension (2002)

### Recursive generalized monomials restore Taylor's theorem on time scales

**Remember:** Recursively defining h<sub>0</sub> = 1, h<sub>k+1</sub><sup>Δ</sup> = h<sub>k</sub> replaces broken powers (t−s)<sup>k</sup> with exact Taylor polynomials.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12667. MSC 34N05 (Dynamic equations on time scales or measure chains), 41A58. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The time-scale monomials h<sub>k</sub> : 𝕋 × 𝕋 → ℝ are defined recursively by h<sub>0</sub>(t, s) = 1 and h<sub>k+1</sub>(t, s) = ∫<sub>s</sub><sup>t</sup> h<sub>k</sub>(τ, s) Δτ for k ≥ 0, recovering (t − s)<sup>k</sup> / k! on ℝ and falling factorials on ℤ.

**Problem.** Every n-times delta-differentiable function admits an exact Taylor expansion f(t) = ∑<sub>k=0</sub><sup>n−1</sup> h<sub>k</sub>(t, s) f<sup>Δ<sup>k</sup></sup>(s) + ∫s<sup>t</sup> h{n−1}(t, σ(τ)) f<sup>Δ<sup>n</sup></sup>(τ) Δτ on any time scale.

**How the definition helps.** Ordinary powers (t − s)<sup>k</sup> fail the power rule when μ ≠ 0, whereas defining h<sub>k</sub> directly as iterated delta-antiderivatives makes repeated integration by parts produce Taylor's remainder formula automatically (our own). The dual remainder kernel h<sub>n−1</sub>(t, σ(τ)) solves the nth-order Cauchy initial-value problem (our own).

**Wikipedia:** [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem). It says: “In calculus, Taylor's theorem gives an approximation of a k-times differentiable function around a given point by a polynomial of degree k, called the k-th-order Taylor polynomial.”

**Sources:**

- R. P. Agarwal and M. Bohner, Basic calculus on time scales and some of its applications (1999)

### The nabla backward derivative restores dual variational calculus

**Remember:** Using backward jumps ρ(t) builds the nabla derivative, pairing symmetrically with delta in Euler–Lagrange ODEs.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12960. MSC 34N05 (Dynamic equations on time scales or measure chains), 49K05. arXiv math.CA, math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Using backward jump ρ(t) and backward graininess ν(t) = t − ρ(t), the nabla derivative f<sup>∇</sup>(t) satisfies \|f(ρ(t)) − f(s) − f<sup>∇</sup>(t)(ρ(t) − s)\| ≤ ε\|ρ(t) − s\| near t, reducing to the backward difference f(t) − f(t − 1) on ℤ.

**Problem.** Alternating delta and nabla derivatives makes the second-order operator (p y<sup>Δ</sup>)<sup>∇</sup> + q y formally self-adjoint without shifting the weight, giving clean Sturm–Liouville and Euler–Lagrange equations on any time scale.

**How the definition helps.** Because the adjoint of a forward difference is a backward difference, pairing Δ with ∇ restores symmetric summation by parts without awkward σ-shifts on boundary terms (our own). The careful step is tracking points that are simultaneously left-scattered and right-dense (our own).

**Wikipedia:** [Finite difference](https://en.wikipedia.org/wiki/Finite_difference). It says: “A finite difference is a mathematical expression of the form f(x + b) − f(x + a). Finite differences (or the associated difference quotients) are often used as approximations of derivatives, such as in numerical differentiation.”

**Sources:**

- F. M. Atıcı and G. Sh. Guseinov, On Green's functions and positive solutions for boundary value problems on time scales (2002)

### The Hilger delta unifies Dirac impulses and Kronecker spikes

**Remember:** Scaling a point spike by 1/μ(a) at scattered points and Dirac δ at dense points unifies impulse responses.

*True by definition.* Rank \#13085. MSC 34N05 (Dynamic equations on time scales or measure chains), 46F10. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** At a point a ∈ 𝕋, the Hilger delta δ<sub>a</sub><sup>ℍ</sup> is defined as 1/μ(a) at t = a and 0 elsewhere when a is right-scattered, and as the distributional Dirac delta δ(t − a) when a is right-dense.

**Problem.** Integrating f(t) δ<sub>a</sub><sup>ℍ</sup>(t) Δt always evaluates f(a), unifying Green's functions of continuous ODEs and unit-pulse responses of discrete difference equations in one identity.

**How the definition helps.** Because the delta measure assigns mass μ(a) to a right-scattered atom a, dividing by μ(a) normalizes the atom's integral to 1, matching the unit mass of a Dirac distribution as μ(a) → 0 (our own). Formalizing distributions uniformly across mixed dense/scattered sets relies on the time-scale Lebesgue–Stieltjes measure μ<sup>Δ</sup> (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “The Dirac delta and Kronecker delta are unified on time scales as the Hilger delta: δaℍ(t)={1μ(a),t=a0,t≠a”

**Sources:**

- J. M. Davis, I. A. Gravagne, and R. J. Marks, Time scale foundations of linear systems theory (2010)

### Asking only for almost every trajectory makes BV flows unique

**Remember:** A regular Lagrangian flow solves ẋ = b a.e. with bounded density pushforward, restoring BV uniqueness.

*Rules out counterexamples. Confidence: medium.* Rank \#7413. MSC 34A12 (Initial value problems, existence, uniqueness, continuous dependence and continuation of solutions to ordinary differential equations), 35F10. arXiv math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A regular Lagrangian flow of a vector field b is a map X(t,x) such that, for almost every x, the path t ↦ X(t,x) solves ẋ = b(t,x). Also, X(t,·) carries Lebesgue measure to a measure with bounded density. This density bound stops the flow from squeezing a set of positive volume into a null set, where b carries no information.

**Problem.** Let b be bounded, of locally bounded variation in space, integrable in time, and nearly incompressible: it carries along a density bounded above and below. Then from each starting time b has exactly one regular Lagrangian flow.

**How the definition helps.** Both conditions make the flow blind to null sets, so uniqueness of the flow reduces to uniqueness for the transport equation (our own). Ambrosio proved that for BV fields of bounded divergence, and Bianchini and Bonicatto for nearly incompressible ones (our own). The almost-every clause ignores failures at single points, as for b(x) = 2√\|x\|, where x(t) = 0 and x(t) = t² both start at 0 (our own). The density bound rules out b(x) = −2 sign(x)√\|x\|, whose flow sends \[−1, 1\] to 0 by time 1 and then depends on b at that one point (our own).

**Wikipedia:** [Pierre-Louis Lions](https://en.wikipedia.org/wiki/Pierre-Louis_Lions). It says: “DiPerna and Lions' results on the transport equation were later extended by Luigi Ambrosio to the setting of bounded variation”

**Paper or page:** [On the lack of selection for the transport equation over a dense set of vector fields](https://arxiv.org/abs/2404.19687v2). It says: “Assume that b ∈ L¹(I;BVloc(ℝᵈ;ℝᵈ)), and that b is nearly incompressible. Then, there exists a unique regular Lagrangian flow along b starting from s.”

**Sources:**

- [L. Ambrosio, Transport equation and Cauchy problem for BV vector fields, Inventiones Mathematicae 158 (2004), 227–260](https://doi.org/10.1007/s00222-004-0367-2)

### Laguerre–Pólya entire functions define real-zero-preserving infinite ODEs

**Remember:** Limits of real-rooted polynomials form the Laguerre–Pólya class, defining infinite-order real-zero operators.

*Rules out counterexamples.* Rank \#12897. MSC 34A35 (Ordinary differential equations of infinite order), 30D15. arXiv math.CA, math.CV. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** An entire function E(z) belongs to the Laguerre–Pólya class if it is the local uniform limit of polynomials with only real roots, equivalently having Hadamard factorization z<sup>m</sup> exp(a + bz + cz<sup>2</sup>) ∏ (1 − z/z<sub>n</sub>) exp(z/z<sub>n</sub>) with c ≤ 0 and real z<sub>n</sub>.

**Problem.** Infinite-order linear differential operators E(D) with E in the Laguerre–Pólya class preserve the set of real-rooted polynomials and obey Pólya–Schur variation-diminishing and convolution inversion theorems.

**How the definition helps.** Because each linear factor (1 − D/z<sub>n</sub>) reduces sign changes by Rolle's theorem and the class is closed under limits and products, the infinite-order operator inherits real-zero preservation directly from finite factors. The hard work goes into classifying Hadamard convergence and convolution kernels (our own).

**Wikipedia:** [Laguerre–Pólya class](https://en.wikipedia.org/wiki/Laguerre%E2%80%93P%C3%B3lya_class). It says: “The Laguerre–Pólya class is the class of entire functions consisting of those functions which are locally the limit of a series of polynomials whose roots are all real.”

**Sources:**

- B. Ja. Levin, Distribution of Zeros of Entire Functions (1964)

### Zeros of Abelian period integrals locate limit cycles from centers

**Remember:** Integrating a perturbation 1-form around algebraic ovals H = h gives an Abelian integral whose zeros yield cycles.

*Makes the theorem clean to state or prove.* Rank \#6500. MSC 34C08 (Ordinary differential equations and connections with real algebraic geometry (fewnomials, desingularization, zeros of abelian integrals, etc.)), 34C07. arXiv math.DS, math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a perturbed planar polynomial Hamiltonian ODE dx = (H<sub>y</sub> + εP)dt, dy = (−H<sub>x</sub> + εQ)dt, the Poincaré–Pontryagin Abelian integral is I(h) = ∮<sub>H=h</sub> (P dy − Q dx) evaluated along closed algebraic level ovals.

**Problem.** Simple zeros of the Abelian integral I(h) correspond one-to-one with limit cycles persisting for small ε ≠ 0, converting the infinitesimal Hilbert 16th problem into bounding zeros of Abelian integrals.

**How the definition helps.** To first order in ε, Green's formula identifies the energy change ΔH after one loop with ε I(h), so isolated zeros of I(h) become transverse fixed points of the return map. The hard work goes into Picard–Fuchs equations and Petrov–Khovanskii bounds on zeros of Abelian integrals (our own).

**Wikipedia:** [Abelian integral](https://en.wikipedia.org/wiki/Abelian_integral). It says: “an abelian integral, named after the Norwegian mathematician Niels Henrik Abel, is an integral in the complex plane of the form ∫z0zR(x,w)dx, where R(x,w) is an arbitrary rational function of the two variables x and w, which are related by the equation F(x,w)=0”

**Sources:**

- C. Christopher and C. Li, Limit Cycles of Differential Equations (2007)

### Inverse integrating factors encode the Poincaré return derivative

**Remember:** A periodic inverse factor V with dV/dθ = V ∂F/∂r obeys V(0, P(r)) = V(0, r)P′(r), encoding cycle stability.

*True by definition. Confidence: medium.* Rank \#12365. MSC 34C07 (Theory of limit cycles of polynomial and analytic vector fields (existence, uniqueness, bounds, Hilbert's 16th problem and ramifications) for ordinary differential equations), 34C25. arXiv math.DS. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For dr/dθ = F(θ,r) with F smooth and T-periodic in θ, an inverse integrating factor is a nontrivial differentiable V with dV/dθ = V ∂F/∂r along solutions. This is the same linear equation that the derivative of a solution with respect to its initial value satisfies.

**Problem.** Assume V is T-periodic and continuously differentiable. If P takes an initial value r at zero to its value at T, then V(0,P(r)) = V(0,r)P′(r) wherever P exists.

**How the definition helps.** Along a solution, V and the initial-value derivative solve one scalar linear equation, and the derivative starts at one (our own). So V at time T is V at time zero times that derivative, which is P′(r), and periodicity of V gives the formula (our own).

**Paper or page:** [Principal Bautin ideal of monodromic singularities with inverse integrating factors](https://arxiv.org/abs/2412.09205v1). It says: “V(0, Π(ρ₀)) = V(0, ρ₀) Π′(ρ₀)”

**Sources:**

- [Isaac A. García, Jaume Giné (2024), Principal Bautin ideal of monodromic singularities with inverse integrating factors](https://arxiv.org/abs/2412.09205v1)

### Reciprocal radius compactifies infinity to locate finite-time blow-up

**Remember:** For degree-d homogeneous ODEs, ρ = 1/\|x\| and ds/dt = \|x\|<sup>d−1</sup> put ∞ at ρ = 0 so exponential decay proves blow-up.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12605. MSC 34C11 (Growth and boundedness of solutions to ordinary differential equations), 34C40. arXiv math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Let x′ = F(x) with F homogeneous of degree d &gt; 1, meaning F(rx) = rᵈF(x) for r &gt; 0. Use the reciprocal radius ρ = 1/\|x\|, which puts infinity at ρ = 0. Rescale time by ds/dt = \|x\|ᵈ⁻¹, so the original time elapsed is the integral of ρᵈ⁻¹ ds.

**Problem.** Suppose a trajectory exists for every s ≥ 0 and its reciprocal radius tends to zero exponentially. Its radius tends to infinity in finite original time.

**How the definition helps.** The original lifetime is the integral of ρᵈ⁻¹ over all s ≥ 0, and exponential decay of ρ makes it finite (our own). Since ρ tends to zero, the radius tends to infinity within that finite time. Proving the decay in the rescaled system remains the main dynamical step.

**Paper or page:** [Blow-up behavior for ODEs with normally hyperbolic nature in dynamics at infinity](https://arxiv.org/abs/2307.09201v3). It says: “Then tₘₐₓ &lt; ∞ holds; namely, y(t) is a blow-up solution.”

**Sources:**

- [Kaname Matsue (2024), Blow-up behavior for ODEs with normally hyperbolic nature in dynamics at infinity](https://arxiv.org/abs/2307.09201v3)

### Total positivity of evolution minors limits solution sign changes

**Remember:** If every minor of the forward evolution matrix is positive, solution sign changes can never increase.

*Rules out counterexamples.* Rank \#13327. MSC 34C12 (Monotone systems involving ordinary differential equations), 15B48. arXiv math.DS, math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linear system is totally positive if, at every positive elapsed time, every minor of its forward evolution matrix is positive. A minor is the determinant of a square submatrix, and positive entries are only the one-by-one minors.

**Problem.** In a totally positive system, the number of sign changes in a nonzero solution cannot increase when zero entries are skipped.

**How the definition helps.** The variation-diminishing theorem for totally positive matrices, applied to the evolution matrix over each forward interval, gives the result. Positive entries alone are not enough: take constant coefficients with rows (0,1,1), (1,0,1) and (2,1,0), whose exponential has positive entries (our own). The solution from (1,−1,0) at once has signs +, −, +, so its count rises from one to two (our own).

**Paper or page:** [Behavior of Totally Positive Differential Systems Near a Periodic Solution](https://arxiv.org/abs/2101.06027v1). It says: “Then s⁺(Ax) ≤ s⁻(x) for all x ∈ ℝⁿ ∖ {0}.”

**Sources:**

- [Binyamin Schwarz (1970), Totally positive differential systems](https://doi.org/10.2140/pjm.1970.32.203)

### Oseledets's theorem splits tangent spaces by exact Lyapunov exponents

**Remember:** Along μ-almost every orbit, Oseledets's theorem splits T<sub>x</sub> M = ⊕ E<sub>i</sub>(x) into subspaces growing at exact rates λ<sub>i</sub>.

*Makes the theorem clean to state or prove.* Rank \#979. MSC 34D08 (Characteristic and Lyapunov exponents of ordinary differential equations), 37H15, 70L10. arXiv math.DS. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a cocycle DΦ<sub>t</sub> over a flow preserving an ergodic probability measure μ with integrable log-norm, Oseledets's multiplicative ergodic theorem defines the covariant Oseledets splitting T<sub>x</sub> M = E<sub>1</sub>(x) ⊕ … ⊕ E<sub>k</sub>(x) associated to distinct Lyapunov exponents λ<sub>1</sub> &gt; … &gt; λ<sub>k</sub>.

**Problem.** For μ-almost every starting point x, every nonzero v ∈ E<sub>i</sub>(x) achieves the exact bilateral limit lim<sub>\|t\|→∞</sub> (1/t) ln ‖DΦ<sub>t</sub>(x)v‖ = λ<sub>i</sub>, upgrading upper limits into genuine nonlinear eigen-decompositions.

**How the definition helps.** Applying Kingman's subadditive ergodic theorem to exterior powers ∧<sup>m</sup> DΦ<sub>t</sub> yields exact sums of top exponents, and intersecting forward and backward filtrations isolates the covariant subspaces E<sub>i</sub>(x). The hard work is establishing non-uniform hyperbolicity estimates and Pesin invariant manifolds from measurable splittings (our own).

**Wikipedia:** [Oseledets theorem](https://en.wikipedia.org/wiki/Oseledets_theorem). It says: “the multiplicative ergodic theorem, or Oseledets theorem provides the theoretical background for computation of Lyapunov exponents of a nonlinear dynamical system.”

**Sources:**

- V. I. Oseledets, A multiplicative ergodic theorem: Lyapunov characteristic numbers for dynamical systems (1968)

### Canard orbits hug repelling slow manifolds across fold points

**Remember:** A trajectory passing a fold and following a repelling slow branch for O(1) time explains canard explosions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9718. MSC 34E17 (Canard solutions to ordinary differential equations), 34E15, 34C23. arXiv math.DS, math.CA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a planar slow–fast system such as the forced van der Pol ODE εx′ = y − (x<sup>3</sup>/3 − x), y′ = a − x, a canard solution is a trajectory that crosses a fold singularity and stays O(ε)-close to the repelling middle branch of the critical manifold for O(1) slow time.

**Problem.** Canard explosion theorem (Benoît–Callot–Diener–Diener; Krupa–Szmolyan): as the parameter a passes a singular Hopf value, small limit cycles explode into full-amplitude relaxation oscillations across an exponentially narrow window of width O(exp(−c/ε)) filled by canard cycles.

**How the definition helps.** Tracking the intersection of the attracting and repelling slow manifolds at the fold via blow-up (or nonstandard analysis) reduces the abrupt jump in amplitude to a single exponentially sensitive splitting distance (our own). Defining maximal canards clarifies why seemingly discontinuous transitions are actually smooth continuous deformations (our own).

**Wikipedia:** [Van der Pol oscillator](https://en.wikipedia.org/wiki/Van_der_Pol_oscillator). It says: “It evolves in time according to the second-order differential equation d2xdt2−μ(1−x2)dxdt+x=0, where x is the position coordinate—which is a function of the time t—and μ is a scalar parameter indicating the nonlinearity and the strength of the damping.”

**Sources:**

- É. Benoît, J.-L. Callot, F. Diener, and M. Diener, Chasse au canard, Collect. Math. 32 (1981), 37–119
- M. Krupa and P. Szmolyan, Relaxation oscillation and canard explosion, J. Differential Equations 174 (2001), 312–368

### Walther's C¹ solution manifold restores smooth semiflows for state-dependent DDEs

**Remember:** Restricting initial data to X<sub>f</sub> = {φ ∈ C¹ : φ′(0) = f(φ)} restores C¹ semiflows despite non-Lipschitz state delays.

*Rules out counterexamples. Confidence: medium.* Rank \#1634. MSC 34K43 (Functional-differential equations with state-dependent arguments), 34K05, 34K19. arXiv math.DS, math.CA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a state-dependent delay equation x′(t) = f(x<sub>t</sub>) (such as x′(t) = g(x(t − r(x(t))))), Walther's solution manifold is the codimension-n C¹ submanifold X<sub>f</sub> = {φ ∈ C¹(\[−h, 0\]; ℝⁿ) : φ′(0) = f(φ)} inside C¹(\[−h, 0\]).

**Problem.** Although the evaluation map φ ↦ φ(−r(φ)) fails to be locally Lipschitz on C⁰(\[−h, 0\])—breaking standard Picard uniqueness and C¹ linearization—Walther's theorem proves that restricting to X<sub>f</sub> makes the solution operator a genuine C¹ semiflow with rigorous invariant manifolds and Hopf bifurcations.

**How the definition helps.** Because the derivative of φ(−r(φ)) with respect to φ contains φ′(−r(φ)), C¹ smoothness is mandatory for differentiability, and enforcing the compatibility relation φ′(0) = f(φ) keeps segments inside C¹ at the seam t = 0 without creating corners (our own). Verifying the 'almost Fréchet differentiability' extension property of f is the technical heart of Walther's framework (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “In this equation, f is a functional operator from ℝ×ℝn×C1(ℝ,ℝn) to ℝn.”

**Sources:**

- H.-O. Walther, The solution manifold and C¹-smoothness for differential equations with state-dependent delay (2003)
- F. Hartung, T. Krisztin, H.-O. Walther, and J. Wu, Functional differential equations with state-dependent delays: theory and applications (2006)

### Discrete sign-change Lyapunov functionals extend Poincaré–Bendixson to scalar DDEs

**Remember:** Sign changes V(x<sub>t</sub>) on \[t−τ, t\] never increase along negative-feedback DDEs, embedding every ω-limit set into ℝ².

*Makes the theorem clean to state or prove.* Rank \#2092. MSC 34K13 (Periodic solutions to functional-differential equations), 34K19. arXiv math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a scalar monotone negative-feedback DDE x′(t) = f(x(t), x(t − τ)) with ∂<sub>2</sub> f &lt; 0, the Mallet-Paret–Sell discrete Lyapunov functional V(φ) counts the odd integer number of sign changes of φ on \[−τ, 0\].

**Problem.** V(x<sub>t</sub>) is non-increasing in t and drops strictly whenever x<sub>t</sub> has a multiple zero; consequently every compact ω-limit set embeds injectively into ℝ² via (x(t), x(t − τ)), yielding a full Poincaré–Bendixson theorem—forbidding chaos in monotone scalar DDEs.

**How the definition helps.** Because the difference of any two solutions obeys a linear negative-feedback DDE whose sign-change count cannot increase, two orbits on an ω-limit set cannot share (x(t), x(t − τ)) without colliding in V, forcing planar embedding (our own). Non-monotone (humped) feedback like Mackey–Glass breaks ∂<sub>2</sub> f &lt; 0 and allows chaos (our own).

**Wikipedia:** [Poincaré–Bendixson theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Bendixson_theorem). It says: “Given a differentiable real dynamical system defined on an open subset of the plane, every non-empty compact ω-limit set of an orbit, which contains only finitely many fixed points, is either”

**Sources:**

- J. Mallet-Paret and G. R. Sell, The Poincaré–Bendixson theorem for monotone cyclic feedback systems with delay (1996)

### Sun-star dual calculus puts nonlinear delay perturbations inside a bounded integral

**Remember:** Embedding C(\[−τ, 0\]) into sun-star space X<sup>⊙\*</sup> = ℝⁿ × L<sup>∞</sup> makes f(x<sub>t</sub>)δ<sub>0</sub> a bounded variation-of-constants term.

*Makes the theorem clean to state or prove.* Rank \#2811. MSC 34K17 (Transformation and reduction of functional-differential equations and systems, normal forms), 34K08, 47D06. arXiv math.DS, math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Given the shift semigroup T(t) on X = C(\[−τ, 0\]; ℝⁿ), let X<sup>⊙</sup> ⊂ X\* be the maximal subspace where T\*(t) is strongly continuous and X<sup>⊙\*</sup> = (X<sup>⊙</sup>)\* ≅ ℝⁿ × L<sup>∞</sup>(\[−τ, 0\]); the canonical embedding X ↪︎ X<sup>⊙\*</sup> sends φ to (φ(0), φ).

**Problem.** In X<sup>⊙\*</sup>, the nonlinear delay perturbation R(φ) = (f(φ), 0) is a genuine bounded map from X into X<sup>⊙\*</sup>, giving a rigorous Duhamel formula x<sub>t</sub> = T(t)φ + ∫<sub>0</sub><sup>t</sup> T<sup>⊙\*</sup>(t − s) R(x<sub>s</sub>) ds and exact normal-form computations for all DDE bifurcations.

**How the definition helps.** In X = C(\[−τ, 0\]), adding a nonlinearity changes the domain condition φ′(0) = f(φ) rather than the right-hand side; enlarging the target space by one Dirac component ℝⁿ absorbs the boundary jump into a bounded perturbation without leaving semigroup theory (our own). Verifying weak\*-integral continuity back into X is the core of Clément–Diekmann–Gyllenberg duality (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “In mathematical analysis, a C0-semigroup, also known as a strongly continuous one-parameter semigroup, is a generalization of the exponential function.”

**Sources:**

- O. Diekmann, S. A. van Gils, S. M. Verduyn Lunel, and H.-O. Walther, Delay Equations: Functional-, Complex-, and Nonlinear Analysis (1995)

### Lifting stochastic DDEs to history segments restores the Markov property

**Remember:** Lifting a stochastic DDE to the C(\[−τ, 0\])-valued segment process X<sub>t</sub> restores the Feller–Markov property.

*Makes the theorem clean to state or prove.* Rank \#3599. MSC 34K50 (Stochastic functional-differential equations), 60H10. arXiv math.PR, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** An Itô stochastic delay differential equation dX(t) = f(X<sub>t</sub>) dt + g(X<sub>t</sub>) dW(t) has non-Markovian point state X(t) ∈ ℝⁿ, but its lifted trajectory segment X<sub>t</sub>(s) = X(t + s) (s ∈ \[−τ, 0\]) evolves in C(\[−τ, 0\]; ℝⁿ).

**Problem.** Mohammed's theorem proves that the segment process (X<sub>t</sub>)<sub>t≥0</sub> is a time-homogeneous Feller–Markov process on C(\[−τ, 0\]), enabling Krylov–Bogoliubov existence of invariant probability measures, Hairer–Mattingly ergodicity, and random attractors for stochastic delay systems.

**How the definition helps.** Because Brownian increments W(t + h) − W(t) are independent of the past filtration ℱ<sub>t</sub> while f(X<sub>t</sub>) and g(X<sub>t</sub>) depend solely on the segment X<sub>t</sub>, lifting the state to C(\[−τ, 0\]) closes the Markov transition semigroup cleanly (our own). Unlike finite-dimensional SDEs, non-degenerate noise in ℝⁿ is infinitely degenerate in C(\[−τ, 0\]), so uniqueness of invariant measures requires asymptotic strong Feller / Malliavin coupling (our own).

**Wikipedia:** [Markov property](https://en.wikipedia.org/wiki/Markov_property). It says: “In probability theory and statistics, the Markov property is the memoryless property of a stochastic process, which means that its future evolution is independent of its history.”

**Sources:**

- S.-E. A. Mohammed, Stochastic Functional Differential Equations (1984)
- M. Hairer, J. C. Mattingly, and M. Scheutzow, Asymptotic coupling and a general form of Harris' theorem with applications to stochastic delay equations (2011)

### Global attractors of retarded DDEs have finite Hausdorff and fractal dimension

**Remember:** Eventual compactness of DT(τ) contracts high-dim volumes, forcing retarded DDE global attractors to be finite-dim.

*Makes the theorem clean to state or prove.* Rank \#4470. MSC 34K19 (Invariant manifolds of functional-differential equations), 37L30. arXiv math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The global attractor A of a dissipative retarded DDE on C(\[−τ, 0\]) is the unique compact invariant set that attracts every bounded subset of C(\[−τ, 0\]) as t → ∞.

**Problem.** Mallet-Paret's squeezing theorem proves that every compact negatively invariant set (in particular the global attractor A) of a C¹ retarded DDE has finite Hausdorff and box-counting dimension, so long-term delay dynamics live on a finite-dimensional set.

**How the definition helps.** Because the Fréchet derivative DT(τ) is compact, its approximation numbers decay to zero and collapse every k-dimensional parallelepiped beyond a threshold k<sub>0</sub>, bounding the fractal dimension via Douady–Oesterlé / Constantin–Foias–Temam (our own). Non-autonomous delay equations admit the analogous pullback attractor A(t) (our own).

**Wikipedia:** [Pullback attractor](https://en.wikipedia.org/wiki/Pullback_attractor). It says: “In mathematics, the attractor of a random dynamical system may be loosely thought of as a set to which the system evolves after a long enough time.”

**Sources:**

- J. Mallet-Paret, Negatively invariant sets of compact maps and an extension of a theorem of Cartwright (1976)

### Hale–Kato phase-space axioms unify infinite-delay equations with fading memory

**Remember:** Four Hale–Kato norm-translation axioms on (−∞, 0\] restore well-posedness and stability for infinite fading delays.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4492. MSC 34K30 (Functional-differential equations in abstract spaces), 34K05. arXiv math.CA, math.DS. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Hale–Kato admissible phase space B of functions on (−∞, 0\] is a seminormed space obeying four axioms: segment translation stays in B, ‖x<sub>t</sub>‖B ≤ K(t) sup{\[0,t\]} \|x\| + M(t) ‖x<sub>0</sub>‖<sub>B</sub>, point evaluation \|φ(0)\| ≤ H ‖φ‖<sub>B</sub> is bounded, and compactly supported perturbations live in B (e.g., weighted fading-memory space C\_γ with sup<sub>s≤0</sub> e<sup>γs</sup>\|φ(s)\|).

**Problem.** Under the Hale–Kato axioms, infinite-delay equations x′(t) = f(t, x<sub>t</sub>) enjoy general existence, uniqueness, continuous dependence, and Lyapunov–Krasovskii stability theorems independent of which specific weighted norm is chosen.

**How the definition helps.** Working on C<sub>b</sub>((−∞, 0\]) breaks compactness and continuous shift translation; replacing it with axioms encoding fading memory M(t) → 0 isolates the exact functional-analytic properties needed for Volterra integro-differential equations (our own). Fading memory makes distant past tails decay so Arzelà–Ascoli compactness works again (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “In mathematics, the Volterra integral equations are a special type of integral equations, named after Vito Volterra.”

**Sources:**

- Y. Hino, S. Murakami, and T. Naito, Functional Differential Equations with Infinite Delay (1991)
- J. K. Hale and J. Kato, Phase space for retarded equations with infinite delay (1978)

### Stability of the difference operator bounds the essential spectrum of neutral DDEs

**Remember:** Requiring D(x<sub>t</sub>) = 0 to be exponentially stable traps the neutral essential spectrum strictly inside Re λ &lt; 0.

*Rules out counterexamples. Confidence: medium.* Rank \#4523. MSC 34K40 (Neutral functional-differential equations), 34K08, 34K20. arXiv math.DS, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a linear neutral DDE (d/dt)(x(t) − C x(t − τ)) = A<sub>0</sub> x(t) + A<sub>1</sub> x(t − τ), the difference operator D(φ) = φ(0) − C φ(−τ) is stable if all roots of det(I − C e<sup>−λτ</sup>) = 0 satisfy Re λ ≤ −γ &lt; 0 (equivalently spectral radius ρ(C) &lt; 1).

**Problem.** Unlike retarded DDEs, neutral DDEs can have infinite vertical chains of characteristic roots approaching a line Re λ = c; stability of D forces the essential spectral radius of the solution semigroup to be &lt; 1, ensuring only finitely many roots lie in Re λ ≥ −γ/2 and preventing sensitivity to tiny delay changes.

**How the definition helps.** Splitting the neutral semigroup T(t) = S(t) + U(t) into the homogeneous difference semigroup S(t) plus a compact retarded part U(t) via Nussbaum's radius formula shows σ<sub>ess</sub>(T(t)) comes purely from D(x<sub>t</sub>) = 0 (our own). For multiple incommensurate delays, strong stability requires sup<sub>\|z<sub>k</sub>\|=1</sub> ρ(∑ C<sub>k</sub> z<sub>k</sub>) &lt; 1 to survive infinitesimal delay perturbations (our own).

**Wikipedia:** [Essential spectrum](https://en.wikipedia.org/wiki/Essential_spectrum). It says: “In mathematics, the essential spectrum of a bounded operator (or, more generally, of a densely defined closed linear operator) is a certain subset of its spectrum, defined by a condition of the type that says, roughly speaking, "fails badly to be invertible".”

**Sources:**

- J. K. Hale and S. M. Verduyn Lunel, Strong stabilization of neutral functional differential equations (2002)

### Ejective fixed points in history cones prove periodic orbits for Wright's equation

**Remember:** Showing 0 is an ejective fixed point of a compact cone return map forces a periodic orbit for Wright's DDE.

*Rules out counterexamples.* Rank \#5497. MSC 34K13 (Periodic solutions to functional-differential equations), 47H10. arXiv math.DS, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A fixed point x<sub>0</sub> of a continuous map F : K → K on a closed convex cone K ⊂ C(\[−τ, 0\]) is ejective if there is an open neighborhood U of x<sub>0</sub> such that every x ∈ U \\ {x<sub>0</sub>} eventually exits U under iterates F<sup>n</sup>(x).

**Problem.** By Browder's ejective fixed-point theorem, a compact self-map of an infinite-dimensional closed convex cone with an ejective fixed point at 0 must have a second, nontrivial fixed point—proving Jones's and Nussbaum's existence of periodic orbits for Wright's equation x′(t) = −α x(t − 1)(1 + x(t)) for all α &gt; π/2.

**How the definition helps.** Ordinarily Schauder's theorem on a cone merely hands back the trivial equilibrium 0; ejectivity pushes iterates away from 0 along unstable oscillatory eigenmodes, forcing a nontrivial return-map fixed point (our own). Verifying ejectivity at α &gt; π/2 uses the unstable root pair of λ + α e<sup>−λ</sup> = 0 (our own).

**Wikipedia:** [Schauder fixed-point theorem](https://en.wikipedia.org/wiki/Schauder_fixed-point_theorem). It says: “The Schauder fixed-point theorem is an extension of the Brouwer fixed-point theorem to locally convex topological vector spaces, which may be of infinite dimension.”

**Sources:**

- R. D. Nussbaum, Periodic solutions of some nonlinear autonomous functional differential equations (1974)
- F. E. Browder, A further generalization of the Schauder fixed point theorem (1965)

### Mixed-type FDEs turn nonlocal and lattice traveling fronts into heteroclinic orbits

**Remember:** Setting u(x, t) = φ(x − ct) in nonlocal or lattice flows turns wave fronts into mixed-type FDE heteroclinics.

*Makes the theorem clean to state or prove.* Rank \#5524. MSC 34K16 (Heteroclinic and homoclinic orbits of functional-differential equations), 34K31, 35C07. arXiv math.DS, math.AP. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A traveling-wave profile φ(ξ) with speed c ≠ 0 for a spatially discrete lattice equation or nonlocal reaction-diffusion equation satisfies a mixed-type FDE −c φ′(ξ) = d(φ(ξ + 1) − 2φ(ξ) + φ(ξ − 1)) + f(φ(ξ)) connecting equilibria φ(−∞) = u\_− and φ(+∞) = u\_+.

**Problem.** Mallet-Paret's Fredholm theory for mixed-type linear FDEs establishes that a hyperbolic mixed-type operator Λ is Fredholm with index counting the spectral crossing flow, proving existence, uniqueness, and persistence of bistable lattice traveling waves.

**How the definition helps.** Passing to the co-moving coordinate ξ = x − ct converts a spatio-temporal PDE or infinite lattice ODE into a single scalar FDE with both advance +1 and delay −1, turning wave existence into finding a heteroclinic connection (our own). Because forward-backward FDEs lack a Cauchy flow, existence relies on Fredholm index theory and homotopy from the continuous PDE limit (our own).

**Wikipedia:** [Heteroclinic orbit](https://en.wikipedia.org/wiki/Heteroclinic_orbit). It says: “In mathematics, in the phase portrait of a dynamical system, a heteroclinic orbit (sometimes called a heteroclinic connection) is a path in phase space which joins two different equilibrium points.”

**Sources:**

- J. Mallet-Paret, The Fredholm alternative for functional differential equations of mixed type (1999)

### Small solutions diagnose when generalized DDE eigenfunctions fail completeness

**Remember:** Nonzero solutions decaying faster than every e<sup>γt</sup> diagnose when generalized DDE eigenfunctions fail completeness.

*Rules out counterexamples. Confidence: medium.* Rank \#8355. MSC 34K08 (Spectral theory of functional-differential operators), 34K06. arXiv math.DS, math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A solution x(t) of a linear autonomous DDE is a small solution if lim<sub>t→∞</sub> e<sup>kt</sup> x(t) = 0 for every real k; by Henry's theorem, every small solution actually vanishes identically after finite time t ≥ nτ.

**Problem.** Verduyn Lunel's completeness theorem proves that the generalized eigenfunctions of a linear retarded DDE are complete in C(\[−τ, 0\]) if and only if the transposed equation admits no nontrivial small solutions (equivalently, the exponential type of det Δ(λ) equals nτ).

**How the definition helps.** Because a small solution has an entire Laplace transform with zero characteristic poles, it sits orthogonal to every generalized eigenmode and measures the exact defect of spectral completeness (our own). Computing the exponential type of the characteristic determinant via Paley–Wiener–Titchmarsh convolution tests completeness algebraically (our own).

**Wikipedia:** [Delay differential equation](https://en.wikipedia.org/wiki/Delay_differential_equation). It says: “Because of the exponential in the characteristic equation, the DDE has, unlike the ODE case, an infinite number of eigenvalues”

**Sources:**

- S. M. Verduyn Lunel, Exponential Type Calculus for Linear Delay Equations (1989)
- D. Henry, Small solutions of linear autonomous functional differential equations (1970)

### Frozen-delay linearization governs stability around state-dependent DDE equilibria

**Remember:** At an equilibrium x\*, (x\*)′ = 0 kills delay-variation terms, so linearization freezes the lag at τ\* = r(x\*).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8382. MSC 34K43 (Functional-differential equations with state-dependent arguments), 34K20. arXiv math.DS, math.CA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** At an equilibrium x(t) ≡ x\* of a state-dependent DDE x′(t) = g(x(t), x(t − r(x(t)))), formal linearization gives y′(t) = D<sub>1</sub> g(x\*, x\*) y(t) + D<sub>2</sub> g(x\*, x\*) y(t − r(x\*)), with the delay frozen at the constant value τ\* = r(x\*).

**Problem.** Cooke–Huang and Hartung–Walther proved the principle of linearized stability for state-dependent DDEs: if all roots of the frozen-delay characteristic quasipolynomial satisfy Re λ &lt; 0, then x\* is exponentially stable on X<sub>f</sub> (and unstable if any root has Re λ &gt; 0).

**How the definition helps.** Because (x\*)′ ≡ 0 at a constant equilibrium, the extra chain-rule term D<sub>2</sub> g · (x\*)′(−τ\*) · Dr(x\*) y vanishes identically to first order, collapsing linear stability around equilibria to an ordinary constant-delay DDE (our own). Around a non-constant periodic orbit, however, (x\*)′ ≠ 0 and delay variation enters the Floquet multipliers at first order (our own).

**Wikipedia:** [Lyapunov stability](https://en.wikipedia.org/wiki/Lyapunov_stability). It says: “The most important type is that concerning the stability of solutions near to a point of equilibrium.”

**Sources:**

- K. L. Cooke and W. Huang, On the problem of linearization for state-dependent delay differential equations (1996)

### Sign-change Morse decompositions map heteroclinic orbits in delay attractors

**Remember:** Ordering invariant sets by discrete sign-change count builds a Morse decomposition forcing heteroclinic orbits.

*Makes the theorem clean to state or prove.* Rank \#9741. MSC 34K16 (Heteroclinic and homoclinic orbits of functional-differential equations), 34K19, 37B30. arXiv math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a monotone negative-feedback DDE with global attractor A, the integer sign-change functional V partitions the equilibria and periodic orbits into ordered Morse sets M<sub>0</sub>, M<sub>1</sub>, …, M<sub>k</sub> whose Conley–Morse index tracks unstable dimension.

**Problem.** By Mallet-Paret's Morse decomposition theorem, every full orbit in A outside the Morse sets is a heteroclinic connection running strictly downward from a higher-V Morse set to a lower-V one, completely describing the attractor's global topology.

**How the definition helps.** Because the integer functional V is strictly decreasing across non-stationary transitions, it acts as a discrete global Lyapunov function preventing heteroclinic cycles and matching unstable-manifold dimensions to sign-change levels (our own). Conley-index homology then certifies which pairs of Morse sets must be joined by heteroclinic orbits (our own).

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “In mathematics, specifically in differential topology, Morse theory enables one to analyze the topology of a manifold by studying differentiable functions on that manifold.”

**Sources:**

- J. Mallet-Paret, Morse decompositions for delay-differential equations (1988)

### Complex pantograph equations yield zero-order entire functions or boundaries

**Remember:** Extending y′(z) = ay(qz) + by(z) to ℂ yields order-0 entire functions for \|q\| &lt; 1 and boundaries when \|q\| = 1.

*Makes the theorem clean to state or prove.* Rank \#11693. MSC 34K41 (Functional-differential equations in the complex domain), 34M05. arXiv math.CV, math.CA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The complex pantograph (q-difference-differential) equation y′(z) = a y(q z) + b y(z) for z ∈ ℂ and complex scaling parameter q links ordinary differentiation with multiplicative dilation z ↦ q z.

**Problem.** For 0 &lt; \|q\| &lt; 1, its unique normalized analytic solution is an entire function of growth order 0 (with log M(r) \~ (log r)² / (2 log\|1/q\|)); whereas for \|q\| = 1 not a root of unity, small divisors produce a natural boundary on a circle beyond which analytic continuation is impossible.

**How the definition helps.** Comparing power-series coefficients a<sub>n+1</sub> = (a q<sup>n</sup> + b)/(n + 1) a<sub>n</sub> gives an explicit closed-form q-Pochhammer product whose decay \|q\|<sup>n(n−1)/2</sup> makes the series converge on all of ℂ with quadratic logarithmic growth (our own). When \|q\| &gt; 1, the series diverges everywhere with Gevrey-like q-factorial growth, spawning q-Borel summation theory (our own).

**Wikipedia:** [Entire function](https://en.wikipedia.org/wiki/Entire_function). It says: “Entire functions correspond exactly to Taylor series converging on the whole complex plane.”

**Sources:**

- A. Iserles, On the generalized pantograph functional-differential equation (1993)

### Delay and kernel identifiability reconstructs hidden lags from trajectory spectra

**Remember:** Laplace phase factors e<sup>−sτ<sub>k</sub></sup> and persistent excitation identify unknown delays τ<sub>k</sub> and kernels from outputs.

*Makes the theorem clean to state or prove.* Rank \#12377. MSC 34K29 (Inverse problems for functional-differential equations), 34A55. arXiv math.CA, math.OC. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** An inverse problem for an FDE x′(t) = A<sub>0</sub> x(t) + ∑ A<sub>k</sub> x(t − τ<sub>k</sub>) (or with distributed kernel K) asks whether unknown delays τ<sub>k</sub>, matrices A<sub>k</sub>, or kernel K(s) are uniquely determined from observed output trajectories or characteristic eigenvalues.

**Problem.** For linear delay equations, the exponential type of the characteristic determinant identifies the maximal delay τ<sub>max</sub> uniquely, while the full spectrum (or sufficiently exciting input-output data) recovers discrete delays and Volterra convolution kernels via deconvolution.

**How the definition helps.** Transforming observed trajectories via Laplace or Fourier transforms converts unknown lags τ<sub>k</sub> into pure phase shifts e<sup>−s τ<sub>k</sub></sup> whose asymptotic oscillation frequencies expose the exact lag times directly (our own). Regularizing noisy kernel recovery requires Tikhonov or Lavrentiev stabilization of the ill-posed Volterra first-kind equation (our own).

**Wikipedia:** [Inverse problem](https://en.wikipedia.org/wiki/Inverse_problem). It says: “An inverse problem in science is the process of calculating from a set of observations the causal factors that produced them”

**Sources:**

- M. Belkoura, L. Richard, and M. Fliess, Parameters estimation of systems with delayed and structured entries (2009)

### History viability kernels enforce state constraints under delayed dynamics

**Remember:** Checking Nagumo tangency F(φ) ∩ T<sub>K</sub>(φ(0)) ≠ ∅ on histories in K characterizes viable delayed-inclusion constraints.

*Makes the theorem clean to state or prove.* Rank \#12767. MSC 34K09 (Functional-differential inclusions), 34K35. arXiv math.OC, math.DS. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a closed constraint set K ⊂ ℝⁿ and a delay inclusion x′(t) ∈ F(x<sub>t</sub>), the history viability condition demands F(φ) ∩ T<sub>K</sub>(φ(0)) ≠ ∅ for every history segment φ ∈ C(\[−τ, 0\]; K) whose endpoint φ(0) lies on ∂K, where T<sub>K</sub> is the Bouligand contingent cone.

**Problem.** Haddad's viability theorem proves that a closed set K admits a viable solution for every K-valued initial history if and only if F(φ) meets the contingent cone T<sub>K</sub>(φ(0)) at every boundary-touching history.

**How the definition helps.** Checking tangency only at the current head φ(0) across all admissible past histories φ ∈ C(\[−τ, 0\]; K) avoids infinite-dimensional tangent cones while preventing delayed memory from pushing trajectories out of K (our own). The proof builds piecewise-linear Euler polygons inside K and passes to a limit by Mazur's lemma (our own).

**Wikipedia:** [Viability theory](https://en.wikipedia.org/wiki/Viability_theory). It says: “Viability theory is an area of mathematics that studies the evolution of dynamical systems under constraints on the system state.”

**Sources:**

- G. Haddad, Monotone trajectories of differential inclusions and functional differential inclusions with memory (1981)

### Pseudo-almost periodic splitting preserves delay responses under vanishing transients

**Remember:** Splitting forcing into AP ⊕ PAP₀ (almost periodic plus zero-mean transient) closes hyperbolic DDEs under shocks.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13043. MSC 34K14 (Almost and pseudo-almost periodic solutions to functional-differential equations), 42A75. arXiv math.CA, math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A bounded continuous function f on ℝ is pseudo-almost periodic (f ∈ PAP(ℝ)) if f = g + φ where g is Bohr almost periodic and φ ∈ PAP<sub>0</sub> satisfies lim<sub>T→∞</sub> (1/(2T)) ∫<sub>−T</sub><sup>T</sup> \|φ(t)\| dt = 0.

**Problem.** Because PAP(ℝ) = AP(ℝ) ⊕ PAP<sub>0</sub>(ℝ) is a translation-invariant Banach space closed under delay shifts φ(· − τ) and exponential-dichotomy Green convolutions, every hyperbolic linear DDE with PAP forcing has a unique PAP solution.

**How the definition helps.** Separating recurrent quasi-periodic forcing from vanishing-average perturbations lets the Green convolution map AP into AP and PAP<sub>0</sub> into PAP<sub>0</sub> independently, keeping uniqueness via Banach contraction for small nonlinearities (our own). Checking translation invariance of PAP<sub>0</sub> is essential so delayed terms x(t − τ) remain inside the same space (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “Almost periodicity is a property of dynamical systems that appear to retrace their paths through phase space, but not exactly.”

**Sources:**

- C. Zhang, Almost Periodic Type Functions and Ergodicity (2003)

### The Gel'fand–Levitan–Marchenko equation linearizes 1D inverse scattering

**Remember:** Intertwining free waves with Jost states via kernel K(x, y) recovers V(x) = −2 K(x, x)′ from a linear integral ODE.

*Makes the theorem clean to state or prove.* Rank \#993. MSC 34L25 (Scattering theory, inverse scattering involving ordinary differential operators), 34A55, 35Q53. arXiv math.SP, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Writing the perturbed Jost solution as f\_+(x, k) = e<sup>ikx</sup> + ∫<sub>x</sub><sup>∞</sup> K(x, y) e<sup>iky</sup> dy defines a triangular transformation kernel K(x, y) whose Fourier transform against the scattering data F(x + y) satisfies the linear Marchenko integral equation K(x, y) + F(x + y) + ∫<sub>x</sub><sup>∞</sup> K(x, z) F(z + y) dz = 0.

**Problem.** Given valid reflection coefficient, bound-state energies, and norming constants, the Marchenko equation has a unique solution K(x, y), and the potential is reconstructed explicitly by V(x) = −2 (d/dx) K(x, x).

**How the definition helps.** Putting the unknown potential inside a causal Volterra-type triangular kernel turns the nonlinear spectral map V ↦ scattering data into a linear Fredholm equation parameterized by x (our own). Checking invertibility of the Marchenko operator relies on \|R(k)\| &lt; 1 for k ≠ 0 (our own).

**Wikipedia:** [Marchenko equation](https://en.wikipedia.org/wiki/Marchenko_equation). It says: “In mathematical physics, more specifically the one-dimensional inverse scattering problem, the Marchenko equation (or Gelfand-Levitan-Marchenko equation or GLM equation), named after Israel Gelfand, Boris Levitan and Volodymyr Marchenko, is derived by computing the Fourier transform of the scattering relation:”

**Sources:**

- V. A. Marchenko, Sturm–Liouville Operators and Applications (1986)
- I. M. Gel'fand and B. M. Levitan, On the determination of a differential equation from its spectral function (1951)

### Defining singular Schrödinger operators by quadratic forms makes them self-adjoint

**Remember:** Representing −u″ + qu via the closed lower-bounded form ∫\|u′\|² + ⟨q, \|u\|²⟩ on H¹ yields self-adjointness.

*True by definition.* Rank \#12911. MSC 34L40 (Particular ordinary differential operators (Dirac, one-dimensional Schrödinger, etc.)), 47B25, 47A07. arXiv math.SP, math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let q be a real 1-periodic distribution in H⁻¹, which locally is the derivative of a square-integrable function. Its energy form is h\[u\] = ∫\|u′\|² + ⟨q,\|u\|²⟩ on H¹(ℝ), the square-integrable functions with square-integrable derivative. The form-sum operator for −u″ + qu is the operator that the representation theorem for closed forms bounded below attaches to h.

**Problem.** For real 1-periodic q in periodic H⁻¹, the form-sum operator for −u″ + qu on L²(ℝ) is self-adjoint and bounded below. The five standard definitions of this operator agree, among them the quasi-differential definition.

**How the definition helps.** The representation theorem turns each closed form that is bounded below into a self-adjoint operator bounded below, so only these two properties of h need proof. They follow from the bound \|⟨q,\|u\|²⟩\| ≤ ε∫\|u′\|² + C∫\|u\|², which holds for every ε &gt; 0 with C depending on ε (our own). The main work of the source identifies the quasi-differential operators with the form-sum operator. It also shows that the minimal, Friedrichs and maximal operators coincide.

**Paper or page:** [One-dimensional Schrödinger operators with singular periodic potentials](https://arxiv.org/abs/0805.1000), [One-dimensional Schrödinger operators with singular periodic potentials](https://arxiv.org/abs/0805.1000), [One-dimensional Schrödinger operators with singular periodic potentials](https://arxiv.org/abs/0805.1000), [One-dimensional Schrödinger operators with singular periodic potentials](https://arxiv.org/abs/0805.1000). It says: “with 1-periodic real-valued singular potentials q(x) ∈ H⁻¹per(ℝ,ℝ) on the Hilbert space L₂(ℝ). We show equivalence of five basic definitions of the operators S(q) and prove that they are self-adjoint.”

**Sources:**

- [V. Mikhailets, V. Molyboga, One-dimensional Schrödinger operators with singular periodic potentials, Methods Funct. Anal. Topology 14 (2008), no. 2, 184–200, arXiv:0805.1000](https://arxiv.org/abs/0805.1000)

### Matrix Riemann–Hilbert jump problems unify inverse monodromy and asymptotics

**Remember:** Factoring a contour jump Y\_+ = Y\_− J(z) unifies inverse monodromy, inverse scattering, and Painlevé asymptotics.

*Makes the theorem clean to state or prove.* Rank \#592. MSC 34M50 (Inverse problems (Riemann-Hilbert, inverse differential Galois, etc.) for ordinary differential equations in the complex domain), 30E25, 35Q15. arXiv math.CA, nlin.SI. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Given an oriented contour Σ ⊂ ℂ and an invertible jump matrix J : Σ → GL<sub>n</sub>(ℂ), a matrix Riemann–Hilbert problem asks for a holomorphic function Y : ℂ \\ Σ → GL<sub>n</sub>(ℂ) satisfying Y\_+(z) = Y\_−(z) J(z) on Σ and Y(z) → I as z → ∞.

**Problem.** Uniqueness holds by Liouville's theorem on det Y and Y<sub>1</sub> Y<sub>2</sub>⁻¹; reconstructing Y solves inverse monodromy, inverse scattering, orthogonal polynomial asymptotics, and Painlevé connection problems in a single framework.

**How the definition helps.** Because any piecewise-holomorphic ratio with trivial jump extends to an entire matrix equal to I at ∞, Liouville's theorem yields instant uniqueness whenever a solution exists (our own). Existence reduces to a singular Cauchy integral Fredholm equation of index zero, solvable via vanishing lemmas (our own).

**Wikipedia:** [Riemann–Hilbert problem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_problem). It says: “Specifically, a Riemann–Hilbert problem is a boundary value problem for a holomorphic function on the complement of an oriented contour in the complex plane, with prescribed jump discontinuities across the contour.”

**Sources:**

- A. S. Fokas, A. R. Its, A. A. Kapaev, and V. Yu. Novokshenov, Painlevé Transcendents: The Riemann–Hilbert Approach (2006)

### Gauss–Manin connections turn algebraic period integrals into Fuchsian ODEs

**Remember:** Differentiating cohomology classes of algebraic families yields a flat regular connection and Picard–Fuchs ODEs.

*Makes the theorem clean to state or prove.* Rank \#1253. MSC 34M45 (Ordinary differential equations on complex manifolds), 14D07, 34M03. arXiv math.AG, math.CA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Given a smooth family of algebraic varieties V<sub>s</sub> over a complex base curve S, the Gauss–Manin connection is the canonical flat connection on the cohomology vector bundle H<sub>dR</sub><sup>k</sup>(V<sub>s</sub>) induced by differentiating integrals over locally constant homology cycles.

**Problem.** Period integrals of elliptic curves and Calabi–Yau families satisfy regular-singular Picard–Fuchs ODEs with quasi-unipotent local monodromy (Landman's monodromy theorem), bridging complex ODEs and Hodge theory.

**How the definition helps.** Lifting the period integral ∫<sub>γ(s)</sub> ω<sub>s</sub> to cohomology makes differentiation commute with topological parallel transport of γ(s), producing a finite-rank linear ODE automatically because H<sub>dR</sub><sup>k</sup> is finite-dimensional (our own). Regularity and quasi-unipotency at degenerate fibers require Griffiths's regularity and Nilpotent Orbit theorems (our own).

**Wikipedia:** [Gauss–Manin connection](https://en.wikipedia.org/wiki/Gauss%E2%80%93Manin_connection). It says: “Flat sections of the bundle are described by differential equations; the best-known of these is the Picard–Fuchs equation, which arises when the family of varieties is taken to be the family of elliptic curves.”

**Sources:**

- N. M. Katz and T. Oda, On the differentiation of de Rham cohomology classes with respect to parameters (1968)

### Deligne logarithmic extensions uniquely bridge flat bundles across punctures

**Remember:** Extending flat bundles with log poles and residues in \[0, 1) yields Deligne's unique canonical extension.

*Makes the theorem clean to state or prove.* Rank \#1643. MSC 34M45 (Ordinary differential equations on complex manifolds), 32S40, 14D05. arXiv math.AG, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A logarithmic connection on a holomorphic vector bundle E over a complex manifold X with divisor D is a map ∇ : E → E ⊗ Ω<sub>X</sub>¹(log D) having at most simple poles along D; Deligne's canonical extension fixes all residue eigenvalues in \[0, 1) (Re λ ∈ \[0, 1)).

**Problem.** Deligne's theorem establishes an equivalence between regular flat connections on X \\ D and logarithmic vector bundles on X whose residues have real parts in \[0, 1), extending Fuchsian ODE theory functorially to all complex manifolds.

**How the definition helps.** Pinning residue eigenvalues into a half-open interval of width 1 kills the ambiguity of shifting sections by powers z<sup>k</sup>, making the extension canonical and functorial (our own). On a local punctured disk, the extension is glued explicitly via the matrix z<sup>−R</sup> for exp(2πi R) = monodromy (our own).

**Wikipedia:** [Logarithmic form](https://en.wikipedia.org/wiki/Logarithmic_form). It says: “If both ω and dω have a pole of order at most 1 along D, then ω is said to have a logarithmic pole along D.”

**Sources:**

- P. Deligne, Équations Différentielles à Points Singuliers Réguliers (1970)

### Schlesinger's zero-curvature equations deform poles without changing monodromy

**Remember:** Keeping Fuchsian monodromy constant as poles move equals zero curvature, yielding Schlesinger's PDEs and P<sub>VI</sub>.

*True by definition.* Rank \#1660. MSC 34M56 (Isomonodromic deformations for ordinary differential equations in the complex domain), 34M55, 32G34. arXiv math.CA, nlin.SI. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An isomonodromic deformation varies the residue matrices A<sub>i</sub>(a) of a Fuchsian system ∂<sub>z</sub> Y = (∑ A<sub>i</sub>/(z − a<sub>i</sub>)) Y with respect to the pole locations a = (a<sub>1</sub>, …, a<sub>m</sub>) while keeping its monodromy representation fixed.

**Problem.** Isomonodromy holds if and only if the residue matrices satisfy the integrable Schlesinger equations ∂<sub>a<sub>j</sub></sub> A<sub>i</sub> = \[A<sub>i</sub>, A<sub>j</sub>\]/(a<sub>i</sub> − a<sub>j</sub>) (i ≠ j), whose 2×2 four-pole specialization is precisely the sixth Painlevé equation P<sub>VI</sub>.

**How the definition helps.** Constancy of monodromy means the deformation matrix (∂<sub>a<sub>j</sub></sub> Y) Y⁻¹ is single-valued in z and hence rational with a single pole at a<sub>j</sub>; cross-differentiating ∂<sub>z</sub> ∂<sub>a<sub>j</sub></sub> Y = ∂<sub>a<sub>j</sub></sub> ∂<sub>z</sub> Y produces the Schlesinger commutator equations in two lines (our own). Non-Fuchsian irregular extensions give Jimbo–Miwa–Ueno deformations for P<sub>I</sub>–P<sub>V</sub> (our own).

**Wikipedia:** [Isomonodromic deformation](https://en.wikipedia.org/wiki/Isomonodromic_deformation). It says: “In mathematics, the equations governing the isomonodromic deformation of meromorphic linear systems of ordinary differential equations are, in a fairly precise sense, the most fundamental exact nonlinear differential equations.”

**Sources:**

- L. Schlesinger, Über eine Klasse von Differentialsystemen beliebiger Ordnung mit festen kritischen Punkten (1912)
- M. Jimbo, T. Miwa, and K. Ueno, Monodromy preserving deformation of linear ordinary differential equations with rational coefficients I (1981)

### Deift–Zhou steepest descent solves large-parameter Riemann–Hilbert asymptotics

**Remember:** Deforming Riemann–Hilbert contours onto steepest-descent paths shrinks jumps to I outside Airy/Bessel parametrices.

*Makes the theorem clean to state or prove.* Rank \#1680. MSC 34M60 (Singular perturbation problems for ordinary differential equations in the complex domain (complex WKB, turning points, steepest descent)), 34M50, 34M55. arXiv math.CA, nlin.SI. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Given an oscillatory matrix Riemann–Hilbert problem with jump entries e<sup>±i t θ(z)</sup>, the Deift–Zhou nonlinear steepest descent method factorizes the jump matrix into triangular pieces and opens lenses along curves where Re(i θ(z)) &lt; 0.

**Problem.** As t → ∞, all off-contour jumps decay exponentially to the identity matrix, reducing global connection formulas and asymptotics of Painlevé transcendents and integrable ODEs to explicitly solvable local Airy or Bessel model problems at stationary points.

**How the definition helps.** Just as classical steepest descent pushes contour integrals into exponentially negligible tails around saddle points, triangular matrix factorization lets holomorphic lenses split oscillatory jumps into decaying pieces (our own). Gluing local parametrices to the outer solution yields a small-norm Riemann–Hilbert problem inverted by Neumann series (our own).

**Wikipedia:** [Method of steepest descent](https://en.wikipedia.org/wiki/Method_of_steepest_descent). It says: “In mathematics, the method of steepest descent or saddle-point method is an extension of Laplace's method for approximating an integral, where one deforms a contour integral in the complex plane to pass near a stationary point (saddle point), in roughly the direction of steepest descent or stationary phase.”

**Sources:**

- P. Deift and X. Zhou, A steepest descent method for oscillatory Riemann–Hilbert problems (1993)

### Solvable differential Galois groups characterize integration by quadratures

**Remember:** The linear algebraic group of differential automorphisms of a Picard–Vessiot field is solvable iff closed-form.

*Makes the theorem clean to state or prove.* Rank \#2829. MSC 34M15 (Algebraic aspects (differential-algebraic, hypertranscendence, group-theoretical) of ordinary differential equations in the complex domain), 12H05, 20G45. arXiv math.CA, math.AC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Picard–Vessiot extension L/K of a linear ODE L(y) = 0 over a differential field K is the minimal differential field extension generated by a fundamental solution basis with no new constants. Its differential Galois group Gal\_∂(L/K) is the linear algebraic group of field automorphisms commuting with differentiation.

**Problem.** Picard–Vessiot–Kolchin theorem: a homogeneous linear ODE is solvable by Liouvillian functions (algebraic operations, integrals, and exponentials of integrals) if and only if the identity component of its differential Galois group is a solvable algebraic group.

**How the definition helps.** By the differential Galois correspondence, towers of integral and exponential extensions correspond to normal subgroups with abelian quotients—precisely solvability of the algebraic group (our own). Non-solvable groups like SL₂ immediately prove equations such as Airy's y″ = zy have no Liouvillian closed-form solution (our own).

**Wikipedia:** [Picard–Vessiot theory](https://en.wikipedia.org/wiki/Picard%E2%80%93Vessiot_theory). It says: “A major goal is to describe when the differential equation can be solved by quadratures in terms of properties of the differential Galois group.”

**Sources:**

- E. R. Kolchin, Differential Algebra and Algebraic Groups (1973)
- M. van der Put and M. F. Singer, Galois Theory of Linear Differential Equations (2003)

### Brjuno small-divisor bounds decide analytic linearization in the Siegel domain

**Remember:** Summing small divisors ∑ 2<sup>−k</sup> log(1/ω<sub>k</sub>) &lt; ∞ certifies convergent linearization even in the Siegel domain.

*Rules out counterexamples.* Rank \#2849. MSC 34M35 (Singularities, monodromy and local behavior of solutions to ordinary differential equations in the complex domain, normal forms), 37F50. arXiv math.DS, math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Eigenvalues λ<sub>1</sub>, …, λ<sub>n</sub> lie in the Siegel domain if 0 lies in their convex hull in ℂ; they satisfy the Brjuno condition if the smallest nonresonant divisors ω<sub>k</sub> = min<sub>2 ≤ \|m\| ≤ 2<sup>k</sup></sub> \|λ<sub>j</sub> − ∑ m<sub>i</sub> λ<sub>i</sub>\| obey ∑<sub>k≥0</sub> 2<sup>−k</sup> log(1/ω<sub>k</sub>) &lt; ∞.

**Problem.** While Poincaré-domain nonresonant vector fields always linearize analytically, Siegel-domain fields require small-divisor control: Brjuno's theorem guarantees a convergent linearizing biholomorphism whenever the Brjuno sum converges (and Yoccoz proved it sharp in dimension 1).

**How the definition helps.** In the Siegel domain, \|λ<sub>j</sub> − ∑ m<sub>i</sub> λ<sub>i</sub>\| can approach zero arbitrarily closely, risking factorial blow-up in the normalizing series; the Brjuno sum caps how fast tiny divisors can compound across scales (our own). Proving convergence tracks divisor cancellation inside tree expansions of the conjugacy series (our own).

**Wikipedia:** [Brjuno number](https://en.wikipedia.org/wiki/Brjuno_number). It says: “In mathematics, a Brjuno number (sometimes spelled Bruno or Bryuno) is a special type of irrational number named for Russian mathematician Alexander Bruno, who introduced them in Brjuno (1971).”

**Sources:**

- A. D. Brjuno, Analytical form of differential equations (1971)

### The Stokes filtration classifies irregular singular points by directional growth

**Remember:** Filtering sector solutions by exponential growth e<sup>(−φ)</sup>y along each ray classifies irregular singularities.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3624. MSC 34M40 (Stokes phenomena and connection problems (linear and nonlinear) for ordinary differential equations in the complex domain), 34M35, 33C10. arXiv math.CA, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Take a linear differential equation with a pole, here at z = ∞. Its formal solutions carry factors e<sup>φ</sup>, where each exponent φ is a polynomial in a root of z. For the Airy equation y″ = zy the exponents are ±(2/3)z<sup>3/2</sup>. For a direction θ and an exponent φ, let L(θ, φ) be the space of solutions y on a small sector around θ such that e<sup>−φ</sup>·y grows at most like a power of \|z\|. For fixed θ these spaces form the Stokes filtration. A Stokes filtered local system is a local system on the circle of directions with such a filtration at each θ that comes, near θ, from a splitting into pieces labelled by the exponents.

**Problem.** Theorem of Deligne and Malgrange. A meromorphic connection near a point is a finite-dimensional vector space over the convergent Laurent series with a derivation that obeys the Leibniz rule. Sending it to the Stokes filtered local system of its solutions is an equivalence of categories.

**How the definition helps.** A local system alone records only the monodromy, and the Airy equation has trivial monodromy at ∞, because its solutions are entire. So the theorem needs the filtration. With ω = e<sup>2πi/3</sup>, the decaying solutions on the three sectors of angle 2π/3 are the lines of Ai(z), Ai(ωz) and Ai(ω²z). Any two are independent, and Ai(z) + ωAi(ωz) + ω²Ai(ω²z) = 0 (our own check against the standard formulas). The work is the theorem of Hukuhara and Turrittin that on each small sector every formal solution is the asymptotic expansion of a true solution (our own summary).

**Wikipedia:** [Stokes phenomenon](https://en.wikipedia.org/wiki/Stokes_phenomenon). It says: “In complex analysis the Stokes phenomenon, discovered by Sir George Gabriel Stokes, is where the asymptotic behavior of functions can differ in different regions of the complex plane.”

**Paper or page:** [Introduction to Stokes structures](https://arxiv.org/abs/0912.2762). It says: “The purpose of these lectures is to introduce the notion of a Stokes-perverse sheaf as a receptacle for the Riemann-Hilbert correspondence for holonomic D-modules. They develop the original idea of P. Deligne in dimension one, and make it enter the frame of perverse sheaves.”

**Sources:**

- [C. Sabbah, Introduction to Stokes Structures, Lecture Notes in Mathematics 2060, Springer, 2013](https://doi.org/10.1007/978-3-642-31695-1)

### The Newton polygon of an ODE operator reads off every irregular slope

**Remember:** The lower convex hull of pole valuations vs. derivative order reads off every irregular slope of formal solutions.

*Makes the theorem clean to state or prove.* Rank \#3646. MSC 34M25 (Formal solutions and transform techniques for ordinary differential equations in the complex domain), 34M35. arXiv math.CA, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a linear differential operator L = ∑<sub>j=0</sub><sup>n</sup> a<sub>j</sub>(z) (z d/dz)<sup>j</sup> near z = 0, its Newton polygon is the lower convex hull of the quadrants {(u, v) : u ≤ j, v ≥ ord<sub>0</sub>(a<sub>j</sub>)}; its positive edge slopes k<sub>i</sub> ∈ ℚ<sub>&gt;0</sub> are the Katz–Poincaré irregular slopes.

**Problem.** Every linear meromorphic ODE admits a formal Hukuhara–Turrittin–Levelt fundamental solution whose exponential factors e<sup>{q</sup>(z<sup>−1/p</sup>)} have degrees precisely equal to the slopes of the Newton polygon, with multiplicity equal to each edge's horizontal length.

**How the definition helps.** Balancing the dominant pole order of z<sup>k</sup> d/dz against coefficient valuations turns finding irregular exponential growth rates into computing slopes of a finite polygon (our own). Splitting L formally into slope-pure blocks uses Hensel-type factorization over ℂ((z)) (our own).

**Wikipedia:** [Newton polygon](https://en.wikipedia.org/wiki/Newton_polygon). It says: “In mathematics, the Newton polygon is a tool for understanding the behaviour of polynomials over local fields, or more generally, over ultrametric fields.”

**Sources:**

- B. Malgrange, Équations Différentielles à Coefficients Polynomiaux (1991)
- M. van der Put and M. F. Singer, Galois Theory of Linear Differential Equations (2003)

### Stokes matrices package directional asymptotic jumps into unipotent algebra

**Remember:** Unipotent transition matrices across Stokes rays package irregular singularities into finite algebraic invariants.

*Makes the theorem clean to state or prove.* Rank \#3671. MSC 34M40 (Stokes phenomena and connection problems (linear and nonlinear) for ordinary differential equations in the complex domain), 34M35. arXiv math.CA, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Across a Stokes ray where two formal exponential factors switch dominance (Re(q<sub>i</sub> − q<sub>j</sub>) = 0), the Stokes matrix S<sub>d</sub> is the unipotent transition matrix relating the canonical resummed fundamental solutions on the two adjacent sectors.

**Problem.** By the Birkhoff–Sibuya–Malgrange classification, the formal normal form together with the finite tuple of Stokes matrices completely classifies a meromorphic linear system up to local analytic gauge equivalence, and their product equals the true monodromy.

**How the definition helps.** Because the two adjacent sectorial solutions share the same formal asymptotics on their overlap, their ratio differs from I only by exponentially small subdominant terms, forcing S<sub>d</sub> to be triangular unipotent (our own). Computing Stokes matrices explicitly for a concrete ODE is a global connection problem (our own).

**Wikipedia:** [Stokes phenomenon](https://en.wikipedia.org/wiki/Stokes_phenomenon). It says: “More specifically the asymptotic expansion must include additional exponentially small terms relative to the usual algebraic terms included in a usual asymptotic expansion.”

**Sources:**

- M. Loday-Richaud, Divergent Series, Summability and Resurgence II (2016)

### Irreducibility separates positive from negative answers to Hilbert's 21st problem

**Remember:** Requiring irreducible monodromy guarantees a Fuchsian system realizes it, whereas reducible data can fail.

*Rules out counterexamples.* Rank \#3694. MSC 34M50 (Inverse problems (Riemann-Hilbert, inverse differential Galois, etc.) for ordinary differential equations in the complex domain), 34M03, 34M35. arXiv math.CA, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Hilbert's 21st (Riemann–Hilbert) problem asks whether every representation ρ : π<sub>1</sub>(ℙ¹ \\ {a<sub>1</sub>, …, a<sub>m</sub>}) → GL<sub>n</sub>(ℂ) is the monodromy group of a Fuchsian system Y′ = (∑ A<sub>k</sub> / (z − a<sub>k</sub>)) Y with simple poles only at the a<sub>k</sub>.

**Problem.** Bolibrukh (1989) proved the general answer is no—reducible representations can fail—while Bolibrukh and Kostov proved every irreducible representation is indeed realized by a Fuchsian system without extra apparent poles.

**How the definition helps.** Requiring irreducibility rules out destabilizing subbundles in Birkhoff–Grothendieck splittings O(k<sub>1</sub>) ⊕ ⋯ ⊕ O(k<sub>n</sub>) on ℙ¹, ensuring a trivializable logarithmic bundle with simple poles exists (our own). Bolibrukh's counterexamples exploit reducible bundles with nonzero splitting gaps that force higher-order poles (our own).

**Wikipedia:** [Hilbert's twenty-first problem](https://en.wikipedia.org/wiki/Hilbert%27s_twenty-first_problem). It says: “The twenty-first problem of the 23 Hilbert problems, from the celebrated list put forth in 1900 by David Hilbert, concerns the existence of a certain class of linear differential equations with specified singular points and monodromic group.”

**Sources:**

- D. V. Anosov and A. A. Bolibruch, The Riemann–Hilbert Problem (1994)

### The Jimbo–Miwa–Ueno tau function turns Painlevé solutions into Fredholm determinants

**Remember:** Integrating the closed 1-form d log τ = ω<sub>JMU</sub> defines a holomorphic tau function whose zeros locate Painlevé poles.

*Makes the theorem clean to state or prove.* Rank \#3714. MSC 34M56 (Isomonodromic deformations for ordinary differential equations in the complex domain), 34M55, 37K20. arXiv math.CA, nlin.SI. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For an isomonodromic deformation of a meromorphic linear system, the Jimbo–Miwa–Ueno tau function τ(a) is defined up to a constant by the closed differential 1-form d log τ = ∑<sub>i&lt;j</sub> tr(A<sub>i</sub> A<sub>j</sub>) d log(a<sub>i</sub> − a<sub>j</sub>) (and its irregular residue analogue).

**Problem.** Malgrange proved that τ(a) extends holomorphically across the universal cover of the configuration space with zeros precisely at the movable poles of the Schlesinger/Painlevé solutions, linking Painlevé II directly to the Tracy–Widom Fredholm determinant.

**How the definition helps.** Replacing meromorphic Painlevé solutions by the holomorphic potential τ whose logarithmic derivatives recover the Hamiltonians removes movable poles entirely and exposes bilinear Hirota and Fredholm-determinant structure (our own). Proving closedness dω<sub>JMU</sub> = 0 follows straight from the Schlesinger equations (our own).

**Wikipedia:** [Tau function (integrable systems)](https://en.wikipedia.org/wiki/Tau_function_%28integrable_systems%29). It says: “Tau functions are an important ingredient in the modern mathematical theory of integrable systems, and have numerous applications in a variety of other domains.”

**Sources:**

- B. Malgrange, Sur les déformations isomonodromiques (1983)
- M. Jimbo, T. Miwa, and K. Ueno, Monodromy preserving deformation of linear ordinary differential equations with rational coefficients I (1981)

### Turning points and Stokes curves chart exact complex WKB connection jumps

**Remember:** Tracing Im ∫<sub>a</sub><sup>z</sup> √Q dt = 0 from turning points partitions ℂ into exact WKB cells joined by Airy connection jumps.

*Makes the theorem clean to state or prove.* Rank \#3734. MSC 34M60 (Singular perturbation problems for ordinary differential equations in the complex domain (complex WKB, turning points, steepest descent)), 34E20, 34M40. arXiv math.CA, math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a singularly perturbed complex Schrödinger equation ε² ψ″ = Q(z) ψ, a turning point is a zero a of Q(z), and the Stokes curves emanating from a are the trajectories Im ∫<sub>a</sub><sup>z</sup> √Q(t) dt = 0 where the two WKB exponentials exchange dominance.

**Problem.** Exact WKB analysis (Voros, Kawai–Takei) shows Borel-resummed WKB solutions are analytic inside each Stokes region and undergo explicit Airy-type Voros connection jumps across simple Stokes curves, computing monodromy and quantization conditions exactly.

**How the definition helps.** Because the WKB prefactor Q(z)<sup>−1/4</sup> blows up only at turning points while exponential dominance flips only across Im ∫ √Q = 0, the Stokes graph divides ℂ into cells where Borel resummation behaves cleanly (our own). Near a simple turning point, Liouville–Langer coordinate matching reduces the local ODE to Airy's equation (our own).

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “In mathematical physics, the WKB approximation or WKB method is a technique for finding approximate solutions to linear differential equations with spatially varying coefficients.”

**Sources:**

- T. Kawai and Y. Takei, Algebraic Analysis of Singular Perturbation Theory (2005)
- A. Voros, The return of the quartic oscillator: the complex WKB method (1983)

### Multisummability canonically resums every formal meromorphic ODE solution

**Remember:** Iterating Borel–Écalle acceleration across all Newton slopes resums every formal meromorphic ODE solution uniquely.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4547. MSC 34M30 (Asymptotics and summation methods for ordinary differential equations in the complex domain), 34M25, 40G10. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Given ordered slopes 0 &lt; k<sub>1</sub> &lt; ⋯ &lt; k<sub>r</sub> of an ODE's Newton polygon, a formal series is (k<sub>1</sub>, …, k<sub>r</sub>)-multisummable along a non-singular direction d if iterated Borel–Écalle acceleration transforms map it to a Laplace-integrable function defining a unique sectorial sum.

**Problem.** The Braaksma–Balser–Ramis–Sibuya theorem establishes that every formal power-series solution of every linear or nonlinear meromorphic ODE is multisummable in all but finitely many singular directions.

**How the definition helps.** Handling multiple distinct irregular slopes one by one via acceleration operators resolves mixed factorial growth rates that single-level Borel summation cannot handle (our own). Showing the resummation map is an algebra homomorphism commuting with d/dz guarantees the sum actually solves the ODE (our own).

**Wikipedia:** [Mittag-Leffler summation](https://en.wikipedia.org/wiki/Mittag-Leffler_summation). It says: “In mathematics, Mittag-Leffler summation is any of several variations of the Borel summation method for summing possibly divergent formal power series, introduced by Gösta Mittag-Leffler (1908)”

**Sources:**

- W. Balser, From Divergent Power Series to Analytic Functions (1994)
- B. L. J. Braaksma, Multisummability of formal power series solutions of nonlinear meromorphic differential equations (1992)

### Singular holomorphic foliations guarantee separatrices via the Camacho–Sad index

**Remember:** Summing Camacho–Sad residues along a blow-up divisor to its self-intersection proves a planar separatrix exists.

*Makes the theorem clean to state or prove.* Rank \#5547. MSC 34M45 (Ordinary differential equations on complex manifolds), 32S65. arXiv math.CV, math.DS. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A singular holomorphic foliation on a complex surface is locally defined by a holomorphic 1-form ω = P dz + Q dw = 0 with isolated zeros; along a smooth invariant curve C, the Camacho–Sad index CS(ℱ, C, p) is the residue of the transverse holonomy 1-form at p ∈ C.

**Problem.** The Camacho–Sad index theorem states ∑<sub>p ∈ C</sub> CS(ℱ, C, p) = C · C; applying it after blowing up a singular point proves every germ of a singular holomorphic ODE in (ℂ², 0) admits at least one convergent analytic separatrix curve.

**How the definition helps.** Because the exceptional divisor of a blow-up has negative self-intersection −1 while all reduced dicritical/saddle indices cannot be simultaneously non-negative, at least one singularity on the divisor must carry a non-zero transverse invariant curve (our own). Resolution of foliation singularities (Seidenberg's theorem) reduces the general germ to elementary corners (our own).

**Wikipedia:** [Foliation](https://en.wikipedia.org/wiki/Foliation). It says: “In mathematics, a p-dimensional foliation is a partition of a manifold into submanifolds, all of the same dimension p, locally modeled on the decomposition of Rn into the p-dimensional planes cut out by the equations xp+1=ap+1,…,xn=an.”

**Sources:**

- C. Camacho and P. Sad, Invariant varieties through singularities of holomorphic vector fields (1982)

### Complex dilation scaling uncovers scattering resonances as discrete eigenvalues

**Remember:** Rotating x ↦ e<sup>iθ</sup>x tilts the continuous spectrum by −2θ, uncovering scattering resonances as L² eigenvalues.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5574. MSC 34M46 (Spectral theory for ordinary differential operators in the complex domain), 34L25, 81U24. arXiv math.SP, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For a dilation-analytic 1D potential V(z), the complex-scaled Schrödinger operator is H\_θ = −e<sup>−2iθ</sup> d²/dx² + V(e<sup>iθ</sup> x), obtained by analytic continuation of the unitary dilation group (U\_θ ψ)(x) = e<sup>θ/2</sup> ψ(e<sup>iθ</sup> x).

**Problem.** By the Aguilar–Balslev–Combes theorem, σ<sub>ess</sub>(H\_θ) rotates to e<sup>−2iθ</sup>\[0, ∞), uncovering metastable scattering resonances (poles of the meromorphic resolvent) as genuine isolated L² eigenvalues of H\_θ independent of θ.

**How the definition helps.** Rotating the ray in ℂ turns exponentially growing outgoing Gamow waves e<sup>ikx</sup> (Im k &lt; 0) into exponentially decaying L² functions along e<sup>iθ</sup>ℝ once θ &gt; \|arg k\| (our own). Proving θ-independence of the uncovered discrete eigenvalues uses analytic perturbation theory (our own).

**Wikipedia:** [Non-Hermitian quantum mechanics](https://en.wikipedia.org/wiki/Non-Hermitian_quantum_mechanics). It says: “In physics, non-Hermitian quantum mechanics describes quantum mechanical systems where Hamiltonians are not Hermitian. These Hamiltonians are typically characterized by complex energies indicative of underlying interactions of the system with an environment through gain and loss channels.”

**Sources:**

- J. Aguilar and J. M. Combes, A class of analytic perturbations for one-body Schrödinger Hamiltonians (1971)
- M. Zworski, Mathematical study of scattering resonances (2017)

### Bäcklund transformations act on Painlevé equations as affine Weyl groups

**Remember:** Lifting Painlevé parameter shifts to rational Bäcklund reflections realizes affine Weyl symmetries and hierarchies.

*Makes the theorem clean to state or prove.* Rank \#5599. MSC 34M55 (Painlevé and other special ordinary differential equations in the complex domain; classification, hierarchies), 37K35. arXiv math.CA, nlin.SI. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An auto-Bäcklund transformation of a Painlevé equation P<sub>II</sub>–P<sub>VI</sub> is an explicit birational map (q, p; α) ↦ (q̃, p̃; α̃) sending solutions at parameter α to solutions at a shifted parameter α̃.

**Problem.** Okamoto proved that the Bäcklund symmetries of P<sub>II</sub>–P<sub>VI</sub> realize extended affine Weyl groups (A<sub>1</sub><sup>(1)</sup> through D<sub>4</sub><sup>(1)</sup>), generating all rational and classical-special-function seed solutions by group orbit action and governing Okamoto's space of initial conditions.

**How the definition helps.** Viewing parameter shifts as reflections in a root system turns ad-hoc nonlinear substitution formulas into Coxeter-group relations, classifying every special-function solution in one geometric sweep (our own). Resolving base points via eight blow-ups of ℙ¹ × ℙ¹ (Okamoto) reveals why the reflections act regularly on the initial-value surface (our own).

**Wikipedia:** [Bäcklund transform](https://en.wikipedia.org/wiki/B%C3%A4cklund_transform). It says: “A Bäcklund transform which relates solutions of the same equation is called an invariant Bäcklund transform or auto-Bäcklund transform. If such a transform can be found, much can be deduced about the solutions of the equation especially if the Bäcklund transform contains a parameter.”

**Sources:**

- K. Okamoto, Studies on the Painlevé equations I–IV (1986–1987)

### Gevrey-s bounds match the exact factorial divergence of irregular ODE series

**Remember:** Bounding formal coefficients by C A<sup>n</sup> (n!)<sup>s</sup> matches Newton slope k = 1/s and gives k-summability on wide sectors.

*True by definition.* Rank \#6527. MSC 34M25 (Formal solutions and transform techniques for ordinary differential equations in the complex domain), 34M30. arXiv math.CA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A formal power series ∑ a<sub>n</sub> z<sup>n</sup> belongs to Gevrey class G<sup>s</sup> (with s = 1/k &gt; 0) if \|a<sub>n</sub>\| ≤ C A<sup>n</sup> (n!)<sup>s</sup> for all n ≥ 0, interpolating cleanly between convergent series (s = 0) and arbitrary formal series.

**Problem.** Ramis's Gevrey index theorem proves that every formal power-series solution of a linear meromorphic ODE belongs to Gevrey class G<sup>1/k</sup> where k is the smallest positive slope of its Newton polygon, and is uniquely determined by its asymptotics on sectors wider than π/k.

**How the definition helps.** Matching the (n!)<sup>s</sup> growth exponent to the reciprocal of the Newton slope calibrates the exact Watson uniqueness angle π/k and Borel-transform order k needed for resummation (our own). Proving sharp Gevrey bounds uses majorant series on the Frobenius/Maillet recurrence (our own).

**Wikipedia:** [Gevrey class](https://en.wikipedia.org/wiki/Gevrey_class). It says: “In mathematics, the Gevrey classes on a domain Ω⊆ℝn, introduced by Maurice Gevrey, are spaces of functions 'between' the space of analytic functions Cω(Ω) and the space of smooth (infinitely differentiable) functions C∞(Ω).”

**Sources:**

- J.-P. Ramis, Théorèmes d'indices Gevrey pour les équations différentielles ordinaires (1984)

### Subgroup classification of SL<sub>2</sub>(ℂ) makes Kovacic's algorithm decide Liouvillian ODEs

**Remember:** Classifying closed subgroups of SL<sub>2</sub>(ℂ) into four cases makes Kovacic's algorithm decide Liouvillian ODEs finitely.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6554. MSC 34M50 (Inverse problems (Riemann-Hilbert, inverse differential Galois, etc.) for ordinary differential equations in the complex domain), 34M15, 12H05. arXiv math.CA, cs.SC. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a second-order ODE y″ = r(z)y with rational r(z) ∈ ℂ(z), its differential Galois group G is a Zariski-closed subgroup of SL<sub>2</sub>(ℂ), which must be either triangulable, infinite dihedral, finite (tetrahedral/octahedral/icosahedral), or all of SL<sub>2</sub>(ℂ).

**Problem.** Kovacic's algorithm decides in finitely many rational polynomial checks whether y″ = r(z)y has a Liouvillian solution (the first three cases) or is unsolvable by quadratures (G = SL<sub>2</sub>(ℂ)), and explicitly constructs the solution when it exists.

**How the definition helps.** The exhaustive four-way classification of closed subgroups of SL<sub>2</sub>(ℂ) translates directly into existence of a rational, quadratic, or degree-4/6/12 algebraic solution of the associated Riccati equation u′ + u² = r(z) (our own). Bounding the poles and degree of that Riccati solution from the poles of r(z) makes the search finite (our own).

**Wikipedia:** [Differential Galois theory](https://en.wikipedia.org/wiki/Differential_Galois_theory). It says: “The significant difference in the structure is that the Galois group in differential Galois theory is an algebraic group, whereas in algebraic Galois theory, it is a profinite group equipped with the Krull topology.”

**Sources:**

- J. J. Kovacic, An algorithm for solving second order linear homogeneous differential equations (1986)

### Quadratic differentials classify global complex ODE trajectory portraits

**Remember:** Viewing trajectories as horizontal curves φ(z) dz² &gt; 0 splits Riemann surfaces into rings, strips, and graphs.

*Makes the theorem clean to state or prove.* Rank \#6587. MSC 34M65 (Topological structure of trajectories of ordinary differential equations in the complex domain), 30F30. arXiv math.CV, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A meromorphic quadratic differential φ(z) dz² on a Riemann surface defines a singular measured foliation whose horizontal trajectories satisfy φ(z) (dz/dt)² &gt; 0 (matching Stokes curves of complex WKB equations and real-time orbits of z′ = 1/√φ).

**Problem.** The Jenkins–Strebel structure theorem partitions a compact Riemann surface along the critical trajectories joining zeros and poles of φ into finitely many canonical domains: horizontal strips, ring domains, half-planes, and dense spiral domains.

**How the definition helps.** Away from zeros and poles, the natural coordinate w = ∫ √φ(z) dz straightens all horizontal trajectories into parallel flat lines Im w = const, turning global phase-portrait topology into flat Euclidean geometry with cone points (our own). Classifying recurrent leaves uses Jenkins's extremal-length method (our own).

**Wikipedia:** [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “In mathematics, a quadratic differential on a Riemann surface is a section of the symmetric square of the holomorphic cotangent bundle.”

**Sources:**

- K. Strebel, Quadratic Differentials (1984)

### Resurgent Borel sums capture Stokes jumps via alien derivatives

**Remember:** Analytically continuing the Borel transform ∑ aₙtⁿ/n! turns lateral-sum Stokes jumps into pole residues.

*True by definition. Confidence: medium.* Rank \#7440. MSC 34M40 (Stokes phenomena and connection problems (linear and nonlinear) for ordinary differential equations in the complex domain), 34M30, 40G10. arXiv math.CA, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Borel transform of a formal series ∑ aₙxⁿ⁺¹ is B(t) = ∑ aₙtⁿ/n!. The series is resurgent if B converges near 0 and continues analytically along every path that avoids a closed discrete set of singular points. Its Borel sum in the direction θ integrates exp(−t/x)B(t) along the ray of angle θ; it jumps when the ray crosses a singular point ω. The alien derivative at ω measures the singularity of B there; at a simple pole that is first on its ray it is 2πi times the residue (Écalle's normalisation). A trans-series is a formal sum of power series in x times terms exp(−ω/x).

**Problem.** Euler's series ∑ (−1)ⁿ n! xⁿ⁺¹ is resurgent: its Borel transform is 1/(1 + t), with one simple pole, at t = −1. Let x &lt; 0. The Borel sums along the rays just above and just below the negative real axis both solve x²y′ + y = x. The first minus the second is exactly 2πi·exp(1/x), which tends to 0 faster than every power of x as x → 0.

**How the definition helps.** The pole lies between the two rays, so the difference is a counterclockwise integral around it, and the residue theorem gives 2πi·exp(1/x) (our own calculation). This is the alien derivative 2πi at ω = −1 times exp(−ω/x). The general solution is the trans-series ∑ (−1)ⁿ n! xⁿ⁺¹ + C·exp(1/x), and crossing the pole only changes C: this is the Stokes phenomenon (our own). The work is Écalle's theory: if the singular set is closed under addition, products of resurgent series are resurgent, and alien derivatives obey the product rule.

**Paper or page:** [Introduction to 1-summability and resurgence](https://arxiv.org/abs/1405.0356). It says: “A power series is said to be resurgent when its Borel transform is convergent and has good analytic continuation properties: there may be singularities but they must be isolated. The analysis of these singularities, through the so-called alien calculus, allows one to compare the various Borel-Laplace sums attached to the same resurgent 1-summable series.”

**Sources:**

- [D. Sauzin, Introduction to 1-summability and resurgence, arXiv:1405.0356 (2014)](https://arxiv.org/abs/1405.0356)
- [C. Mitschi and D. Sauzin, Divergent Series, Summability and Resurgence I: Monodromy and Resurgence, Lecture Notes in Mathematics 2153, Springer, 2016](https://doi.org/10.1007/978-3-319-28736-2)
