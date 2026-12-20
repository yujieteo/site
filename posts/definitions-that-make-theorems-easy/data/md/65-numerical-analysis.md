### Uniform linear table interpolation bounds error by h² M<sub>2</sub> / 8

**Remember:** Connecting consecutive table entries by a chord (1 − t)f<sub>0</sub> + t f<sub>1</sub> caps interpolation error at h² max\|f″\|/8.

*True by definition.* Rank \#778. MSC 65A05 (Tables in numerical analysis), 65D05. arXiv math.NA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Linear interpolation between adjacent table entries (x<sub>0</sub>, f(x<sub>0</sub>)) and (x<sub>1</sub>, f(x<sub>1</sub>)) spaced by h = x<sub>1</sub> − x<sub>0</sub> defines L(x) = (1 − t)f(x<sub>0</sub>) + t f(x<sub>1</sub>), where t = (x − x<sub>0</sub>)/h ∈ \[0, 1\].

**Problem.** For any twice continuously differentiable function f with \|f″\| ≤ M<sub>2</sub> on \[x<sub>0</sub>, x<sub>1</sub>\], the linear table-interpolation error satisfies \|f(x) − L(x)\| ≤ h² M<sub>2</sub> / 8, fixing the exact spacing h needed for any target precision.

**How the definition helps.** By Rolle's theorem the error equals ½(x − x<sub>0</sub>)(x − x<sub>1</sub>)f″(ξ), and maximizing the quadratic t(1 − t) on \[0, 1\] at the midpoint t = ½ immediately gives the sharp constant 1/8 (our own). The hard work reduces to bounding M<sub>2</sub> before choosing the table step h (our own).

**Wikipedia:** [Linear interpolation](https://en.wikipedia.org/wiki/Linear_interpolation). It says: “In mathematics, linear interpolation is a method of function approximation using linear polynomials to construct new data points within the range of a discrete set of known data points.”

**Sources:**

- F. B. Hildebrand, Introduction to Numerical Analysis, 2nd ed., Dover (1987)

### Bilinear grid interpolation preserves linearity along every axis line

**Remember:** Applying 1D linear interpolation first in x then in y gives a unique tensor-product table lookup independent of axis order.

*True by definition.* Rank \#5609. MSC 65A05 (Tables in numerical analysis), 65D05. arXiv math.NA, cs.GR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** On a 2D rectilinear table cell \[x<sub>0</sub>, x<sub>1</sub>\] × \[y<sub>0</sub>, y<sub>1</sub>\], bilinear interpolation performs 1D linear interpolation along x on the top and bottom edges, then linearly interpolates those two results along y.

**Problem.** Bilinear interpolation is independent of whether x or y is interpolated first, matches all four corner table values, and stays linear along every horizontal or vertical grid slice.

**How the definition helps.** Expanding the nested convex combinations produces ∑\_{i,j∈{0,1}} w<sub>i</sub>(x) w<sub>j</sub>(y) f(x<sub>i</sub>, y<sub>j</sub>), which is manifestly symmetric in x and y and affine whenever either coordinate is fixed (our own). Along diagonals the cross term xy makes the surface a hyperbolic paraboloid rather than a plane (our own).

**Wikipedia:** [Bilinear interpolation](https://en.wikipedia.org/wiki/Bilinear_interpolation). It says: “Bilinear interpolation is performed using linear interpolation first in one direction, and then again in another direction. Although each step is linear in the sampled values and in the position, the interpolation as a whole is not linear but rather quadratic in the sample location.”

**Sources:**

- W. H. Press et al., Numerical Recipes, 3rd ed., Cambridge Univ. Press (2007)

### Direct-indexed lookup tables replace runtime evaluation with O(1) fetch

**Remember:** Storing f(x<sub>k</sub>) in an array indexed by quantized k turns arbitrary function evaluation into O(1) lookup.

*True by definition.* Rank \#2704. MSC 65A05 (Tables in numerical analysis), 65Y04. arXiv math.NA, cs.MS. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A lookup table (LUT) for a function f on a finite or quantized domain stores precomputed outputs T\[k\] = f(x<sub>k</sub>) in a contiguous array addressed directly by the index k, eliminating runtime arithmetic or search.

**Problem.** Evaluating f at any tabulated input takes O(1) constant time regardless of the algebraic complexity of f, trading storage space O(N) for runtime speedup.

**How the definition helps.** Direct array addressing computes the storage slot in a single offset addition rather than evaluating a series or recurrence (our own). The trade-off shifts complexity into table size and quantization error when inputs fall between tabulated nodes (our own).

**Wikipedia:** [Lookup table](https://en.wikipedia.org/wiki/Lookup_table). It says: “In computer science, a lookup table (LUT) is an array that replaces runtime computation of a mathematical function with a simpler array indexing operation, in a process termed as direct addressing.”

**Sources:**

- J.-M. Muller, Elementary Functions: Algorithms and Implementation, 3rd ed., Birkhäuser (2016)

### Repeated finite differences kill polynomials and spot table errors

**Remember:** Iterating Δf(x) = f(x + h) − f(x) drops polynomial degree by one each step, so Δ<sup>n</sup> is constant and Δ<sup>n+1</sup> = 0.

*True by definition.* Rank \#669. MSC 65A05 (Tables in numerical analysis), 65D25. arXiv math.NA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For uniform spacing h, the forward difference operator is Δf(x) = f(x + h) − f(x), and a finite difference table lists successive columns Δ<sup>k</sup> f at grid points x<sub>0</sub> + jh.

**Problem.** For any polynomial P of degree n with leading coefficient a, the n-th difference column Δ<sup>n</sup> P is identically a n! h<sup>n</sup> and Δ<sup>n+1</sup> P vanishes; a single error ε in a table entry spreads as (−1)<sup>j</sup> C(k, j)ε in column k.

**How the definition helps.** Expanding (x + h)<sup>m</sup> − x<sup>m</sup> cancels x<sup>m</sup> and leaves leading term m h x<sup>m−1</sup>, so each application of Δ lowers the degree by one until only a n! h<sup>n</sup> remains (our own). Linearity of Δ makes a single isolated perturbation propagate as binomial coefficients in higher columns, letting table-makers build polynomials by addition alone and spot typos immediately (our own).

**Wikipedia:** [Finite difference](https://en.wikipedia.org/wiki/Finite_difference), [Difference engine](https://en.wikipedia.org/wiki/Difference_engine). It says: “Only the coefficient of the highest-order term remains. As this result is constant with respect to x, any further pairwise differences will have the value 0.”

**Sources:**

- F. B. Hildebrand, Introduction to Numerical Analysis, 2nd ed., Dover (1987)

### Inverting the cumulative distribution turns uniforms into any law

**Remember:** Applying F⁻¹(u) = inf{x : F(x) ≥ u} to U \~ Uniform(0, 1) produces a sample with exact distribution F.

*True by definition.* Rank \#5043. MSC 65C10 (Random number generation in numerical analysis), 65C05. arXiv math.NA, stat.CO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For any cumulative distribution function F on ℝ, the generalized inverse is F⁻¹(u) = inf{x ∈ ℝ : F(x) ≥ u} for u ∈ (0, 1). Inverse transform sampling draws U uniformly on (0, 1) and outputs X = F⁻¹(U).

**Problem.** The output X = F⁻¹(U) has cumulative distribution function F exactly: P(X ≤ x) = F(x) for every real x.

**How the definition helps.** By right-continuity and monotonicity of F, the event F⁻¹(U) ≤ x holds if and only if U ≤ F(x) (our own). Because U is uniform on (0, 1), P(U ≤ F(x)) equals F(x) directly (our own).

**Wikipedia:** [Inverse transform sampling](https://en.wikipedia.org/wiki/Inverse_transform_sampling). It says: “Inverse transformation sampling takes uniform samples of a number u between 0 and 1, interpreted as a probability, and then returns the smallest number x∈ℝ such that F(x)≥u for the cumulative distribution function F of a random variable.”

**Sources:**

- L. Devroye, Non-Uniform Random Variate Generation, Springer (1986)

### Symmetric nodes make Simpson's quadratic rule exact on cubics

**Remember:** Centering Simpson's nodes at −h, 0, h makes any cubic's interpolation error odd, so it integrates to zero.

*True by definition.* Rank \#3205. MSC 65D32 (Numerical quadrature and cubature formulas), 65D30. arXiv math.NA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Simpson's one-panel rule integrates the quadratic that interpolates f at the two endpoints and the midpoint. Measured from the midpoint, the nodes −h, 0 and h are symmetric about zero.

**Problem.** Simpson’s one-panel rule is exact for every polynomial of degree at most three.

**How the definition helps.** For a cubic f, the interpolation error vanishes at −h, 0 and h, so it is a constant multiple of x(x − h)(x + h), an odd function (our own). An odd function integrates to zero over \[−h, h\], so the rule is exact on cubics.

**Wikipedia:** [Simpson's rule](https://en.wikipedia.org/wiki/Simpson%27s_rule). It says: “The approximate equality in the rule becomes exact if f is a polynomial up to and including 3rd degree.”

**Sources:** none listed.

### Integrating the interpolant gives exactness through degree n − 1

**Remember:** Integrating the degree &lt; n interpolant through n nodes makes quadrature exact on all polynomials of degree &lt; n.

*True by definition.* Rank \#3701. MSC 65D32 (Numerical quadrature and cubature formulas), 65D30. arXiv math.NA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An interpolatory quadrature rule on a bounded interval samples f at n distinct points. It integrates the unique polynomial of degree at most n − 1 that matches those samples.

**Problem.** Every interpolatory rule with n distinct nodes integrates all polynomials of degree at most n − 1 exactly.

**How the definition helps.** A polynomial of degree at most n − 1 matches its own samples, so by uniqueness it is its own interpolant and the rule integrates it exactly (our own). Integrating each Lagrange basis polynomial gives the weight of the usual sum.

**Wikipedia:** [Newton–Cotes formulas](https://en.wikipedia.org/wiki/Newton%E2%80%93Cotes_formulas). It says: “The weights can be computed as the integral of Lagrange basis polynomials.”

**Sources:** none listed.

### Shared nodal values and slopes join cubic Hermite pieces smoothly

**Remember:** Matching each node's value and slope across adjacent cubics builds a C¹ spline with zero corners.

*True by definition.* Rank \#6622. MSC 65D07 (Numerical computation using splines). arXiv math.NA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A cubic Hermite spline uses a polynomial of degree at most three between each pair of neighboring nodes. At each node, both adjoining pieces take the same prescribed value and the same prescribed slope.

**Problem.** Every cubic Hermite spline is continuously differentiable and interpolates the given values and slopes.

**How the definition helps.** Equal values at each node join the pieces, and equal slopes join their derivatives, so no corner can form (our own argument). Each piece exists by the two-node Hermite interpolation theorem.

**Wikipedia:** [Cubic Hermite spline](https://en.wikipedia.org/wiki/Cubic_Hermite_spline). It says: “The resulting spline will be continuous and will have continuous first derivative.”

**Sources:** none listed.

### Treating the residual as a data change gives exact backward error

**Remember:** Defining right-side backward error as min ‖Δb‖ with A v = b + Δb forces it to equal the residual norm ‖b − Av‖.

*True by definition. Confidence: medium.* Rank \#8533. MSC 65F35 (Numerical computation of matrix norms, conditioning, scaling). arXiv math.NA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let v be a proposed solution of Ax = b, and fix a vector norm. The absolute right-side backward error of v is the smallest norm of a change to b alone that makes v an exact solution.

**Problem.** For a computed vector v and any vector norm, the absolute right-side backward error equals ‖b − Av‖.

**How the definition helps.** With A fixed, the only change that works is Av − b, whose norm is ‖b − Av‖ (our own). Allowing A to change too gives a different minimization problem.

**Wikipedia:** [Residual (numerical analysis)](https://en.wikipedia.org/wiki/Residual_%28numerical_analysis%29). It says: “If the exact value of x is not known, the residual can be computed, whereas the error cannot.”

**Sources:** none listed.

### Significand-exponent floating point keeps relative spacing uniform across scales

**Remember:** Writing numbers as ±m × β<sup>e</sup> scales spacing with magnitude, keeping relative rounding error uniform across scales.

*True by definition.* Rank \#2563. MSC 65G30 (Interval and finite arithmetic), 65G50. arXiv math.NA, cs.NA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A normalized base-β floating-point number with precision p has the form ±(d<sub>0</sub>.d<sub>1</sub>…d<sub>p−1</sub>)\_β × β<sup>e</sup> with 1 ≤ d<sub>0</sub> &lt; β and bounded exponent e, approximating real operations by rounding each exact result to a nearby grid point.

**Problem.** Across the entire normal range, every real number x is represented to relative accuracy at most ½ β<sup>1−p</sup>, freeing scientific computing from manual fixed-point rescaling.

**How the definition helps.** Letting the exponent e float scales the grid spacing β<sup>e+1−p</sup> proportionally to \|x\| ∈ \[β<sup>e</sup>, β<sup>e+1</sup>), so dividing spacing by \|x\| stays bounded uniformly across magnitudes (our own). The price is nonuniform absolute spacing and nonassociativity of addition (our own).

**Wikipedia:** [Floating-point arithmetic](https://en.wikipedia.org/wiki/Floating-point_arithmetic). It says: “In computing, floating-point arithmetic (FP) is arithmetic on subsets of real numbers formed by a significand (a signed sequence of a fixed number of digits in some base) multiplied by an integer power of that base.”

**Sources:**

- D. Goldberg, What Every Computer Scientist Should Know About Floating-Point Arithmetic, ACM Comput. Surv. 23 (1991) 5–48

### Subtracting nearby rounded numbers magnifies relative error catastrophically

**Remember:** Subtracting nearby x̃ ≈ ỹ cancels matching leading digits, magnifying prior errors by \|x\|/\|x − y\|.

*Rules out counterexamples.* Rank \#5672. MSC 65G50 (Roundoff error). arXiv math.NA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Catastrophic cancellation occurs when two approximations x̃ = x(1 + δ<sub>1</sub>) and ỹ = y(1 + δ<sub>2</sub>) to nearly equal quantities x ≈ y are subtracted, leaving (x̃ − ỹ) − (x − y) = x δ<sub>1</sub> − y δ<sub>2</sub> divided by the tiny true difference x − y.

**Problem.** Even though subtraction itself may be exact (Sterbenz), the relative error of x̃ − ỹ is amplified by the condition factor (\|x\| + \|y\|)/\|x − y\|, motivating algebraic reformulations like rationalizing √(x + 1) − √x.

**How the definition helps.** Separating the error of the subtraction operation (which can be zero) from the inherited input errors δ<sub>1</sub>, δ<sub>2</sub> exposes the amplification factor \|x\|/\|x − y\| in one line (our own). Rewriting formulas to avoid subtracting nearly equal terms eliminates the cancellation completely (our own).

**Wikipedia:** [Catastrophic cancellation](https://en.wikipedia.org/wiki/Catastrophic_cancellation). It says: “In numerical analysis, catastrophic cancellation is the phenomenon that subtracting good approximations to two nearby numbers may yield a very bad approximation to the difference of the original numbers.”

**Sources:**

- N. J. Higham, Accuracy and Stability of Numerical Algorithms, 2nd ed., SIAM (2002)

### Tangent-line roots make Newton's method square the error at simple zeros

**Remember:** Stepping to the tangent root x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) kills linear error at simple zeros, doubling digits per step.

*True by definition.* Rank \#91. MSC 65H05 (Numerical computation of solutions to single equations), 97N40. arXiv math.NA, math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Newton's method replaces f near x<sub>n</sub> by its tangent line f(x<sub>n</sub>) + f′(x<sub>n</sub>)(x − x<sub>n</sub>) and defines x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) as the tangent's x-intercept.

**Problem.** Near a simple root r of a C² function with f′(r) ≠ 0, Newton's error satisfies e<sub>n+1</sub> ≈ (f″(r) / 2 f′(r)) e<sub>n</sub>², giving local quadratic convergence.

**How the definition helps.** Writing g(x) = x − f(x)/f′(x) gives g(r) = r and g′(r) = f(r)f″(r)/f′(r)² = 0 at a simple root, so Taylor's theorem kills the linear error term automatically and leaves ½ g″(r) e<sub>n</sub>² (our own). Global convergence is not guaranteed without safeguarding or a Kantorovich radius (our own).

**Wikipedia:** [Newton's method](https://en.wikipedia.org/wiki/Newton%27s_method). It says: “Geometrically, (x<sub>1</sub>, 0) is the x-intercept of the tangent to the graph of f at (x<sub>0</sub>, f(x<sub>0</sub>)): that is, the improved guess, x<sub>1</sub>, is the unique root of the linear approximation of f at the initial guess, x<sub>0</sub>. … The number of correct digits roughly doubles with each step.”

**Sources:**

- A. Quarteroni, R. Sacco, and F. Saleri, Numerical Mathematics, 2nd ed., Springer (2007)

### Opposite-sign brackets certify bisection error at every step

**Remember:** A sign bracket \[a, b\] with f(a)f(b) &lt; 0 traps a root inside, so halving it cuts the error bound in two.

*Rules out counterexamples.* Rank \#3142. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A sign bracket for a continuous real function is a closed interval whose endpoint values have opposite signs. Bisection keeps the half that is still a sign bracket, and stops if the midpoint is a root.

**Problem.** In exact arithmetic, each retained interval contains a root within half its width of its midpoint.

**How the definition helps.** By the intermediate value theorem every sign bracket contains a root, which lies within half the width of the midpoint. Each step halves that bound. Without the sign condition, x² + 1 on \[−1, 1\] has no root at all (our own).

**Wikipedia:** [Bisection method](https://en.wikipedia.org/wiki/Bisection_method). It says: “Once the process starts, the signs at the left and right ends of the interval remain the same for all iterations.”

**Sources:** none listed.

### Forward Euler turns local tangent error O(h²) into global O(h) error

**Remember:** Advancing y<sub>n+1</sub> = y<sub>n</sub> + h f(t<sub>n</sub>, y<sub>n</sub>) incurs O(h²) local Taylor error per step that sums over T/h steps to O(h).

*True by definition.* Rank \#1451. MSC 65L05 (Numerical methods for initial value problems involving ordinary differential equations), 65L20. arXiv math.NA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Euler's method approximates the solution of y' = f(t, y), y(t<sub>0</sub>) = y<sub>0</sub> on a grid of step size h by taking a straight tangent step y<sub>n+1</sub> = y<sub>n</sub> + h f(t<sub>n</sub>, y<sub>n</sub>) at each node.

**Problem.** When f is Lipschitz in y and y is C², Euler's method converges uniformly on \[t<sub>0</sub>, T\] with global error O(h), serving as the prototype building block for Runge–Kutta and SSP schemes.

**How the definition helps.** Taylor's theorem gives local error (h²/2)y''(ξ) per step; over N = (T − t<sub>0</sub>)/h steps, the Lipschitz constant amplifies past errors by at most (1 + hL) per step, so geometric summation yields a global error bound proportional to h (our own proof). Every higher-order explicit ODE solver generalizes this exact one-step template.

**Wikipedia:** [Euler method](https://en.wikipedia.org/wiki/Euler_method). It says: “The Euler method is a first-order method, which means that the error (error per step) is proportional to the square of the step size, and the global error (error at a given time) is proportional to the step size.”

**Sources:**

- John C. Butcher, Numerical Methods for Ordinary Differential Equations (3rd ed., 2016)

### Five-point discrete Laplacians form symmetric M-matrices with O(h²) accuracy

**Remember:** Averaging four axis neighbors minus 4u<sub>i,j</sub> cancels odd Taylor terms and forms an inverse-positive M-matrix.

*True by definition.* Rank \#5264. MSC 65N06 (Finite difference methods for boundary value problems involving PDEs), 65N12. arXiv math.NA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** On a uniform 2D grid of spacing h, the five-point stencil approximates −Δu at (x<sub>i</sub>, y<sub>j</sub>) by (4u<sub>i,j</sub> − u<sub>i+1,j</sub> − u<sub>i−1,j</sub> − u<sub>i,j+1</sub> − u<sub>i,j−1</sub>)/h². Applying it at interior nodes with Dirichlet boundary values yields a symmetric sparse linear system.

**Problem.** The five-point discrete Laplacian matrix is symmetric positive definite and an M-matrix, guaranteeing unique solvability, a discrete maximum principle, and O(h²) uniform convergence on smooth solutions.

**How the definition helps.** Symmetry across each coordinate axis cancels first and third Taylor derivatives immediately, leaving O(h²) truncation error (our own). Nonpositive off-diagonals and weak diagonal dominance with boundary coupling make the matrix an irreducibly diagonally dominant M-matrix, so its inverse is entrywise positive (our own).

**Wikipedia:** [Five-point stencil](https://en.wikipedia.org/wiki/Five-point_stencil). It says: “In numerical analysis, given a square grid in one or two dimensions, the five-point stencil of a point in the grid is a stencil made up of the point itself together with its four "neighbors". It is used to write finite difference approximations to derivatives at grid points.”

**Sources:**

- Randall J. LeVeque, Finite Difference Methods for Ordinary and Partial Differential Equations (2007)

### Binary companion-matrix squaring computes n-th recurrence terms in O(log n)

**Remember:** Lifting a k-term linear recurrence to v<sub>n+1</sub> = C v<sub>n</sub> computes v<sub>n</sub> in O(k³ log n) steps by repeated squaring.

*True by definition.* Rank \#3128. MSC 65Q30 (Numerical aspects of recurrence relations), 65Y20, 11B37. arXiv math.NA, cs.DS. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Writing a k-th order homogeneous linear recurrence as a first-order vector update v<sub>n+1</sub> = C v<sub>n</sub> using its k×k companion matrix C enables evaluating v<sub>n</sub> = C<sup>n</sup> v<sub>0</sub> via binary exponentiation by squaring along the bit expansion of n.

**Problem.** Exact evaluation of the n-th term of Fibonacci-type or general constant-coefficient recurrences drops from O(n) sequential additions to O(log n) matrix multiplications, avoiding floating-point drift from irrational characteristic roots.

**How the definition helps.** Associativity of matrix multiplication lets C<sup>n</sup> decompose into at most 2⌊log<sub>2</sub> n⌋ products of pre-squared powers C<sup>2<sup>j</sup></sup> (our own). Embedding a scalar recurrence inside matrix algebra thus trades linear time for logarithmic depth immediately.

**Wikipedia:** [Exponentiation by squaring](https://en.wikipedia.org/wiki/Exponentiation_by_squaring). It says: “In mathematics and computer programming, exponentiating by squaring is a general method for fast computation of large positive integer powers of a number, or more generally of an element of a semigroup, like a polynomial or a square matrix.”

**Sources:**

- Donald E. Knuth, The Art of Computer Programming, Vol. 2: Seminumerical Algorithms (1997)

### Logarithmic slide-rule scales turn multiplication into rigid linear translation

**Remember:** Spacing ticks at log(x) makes sliding a ruler by log(a) add lengths to read ab with uniform relative accuracy.

*True by definition.* Rank \#1407. MSC 65S05 (Graphical methods in numerical analysis), 65A05. arXiv math.NA, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A slide rule places numbers x along two sliding scales at linear physical positions proportional to log(x), so aligning the origin of the moving scale with a reads ab opposite b.

**Problem.** Multiplication, division, powers, and roots reduce to rigid mechanical translations whose uniform physical reading error ΔL corresponds to constant relative numerical error Δx/x across every order of magnitude.

**How the definition helps.** Because the logarithm is a homomorphism from (ℝ\_+, ×) to (ℝ, +), physical addition of lengths log(a) + log(b) equals log(ab) identically (our own). Moreover, d(log x) = dx/x guarantees that a fixed visual tick resolution gives identical relative precision everywhere on the scale (our own).

**Wikipedia:** [Slide rule](https://en.wikipedia.org/wiki/Slide_rule). It says: “A slide rule is a hand-operated mechanical calculator consisting of slidable rulers for conducting mathematical operations such as multiplication, division, exponents, roots, logarithms, trigonometry, and other mathematical operations. It is one of the simplest analog computers.”

**Sources:**

- Florian Cajori, A History of the Logarithmic Slide Rule and Allied Instruments (1909)

### Equilateral barycentric altitudes map three-part constant sums uniquely into 2D

**Remember:** By Viviani's theorem, equilateral-triangle altitudes sum to a constant, encoding any a + b + c = 1 triple uniquely.

*True by definition.* Rank \#5252. MSC 65S05 (Graphical methods in numerical analysis), 51N20. arXiv math.NA, math.MG. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A ternary (simplex) plot represents any triple of nonnegative quantities (a, b, c) with constant sum a + b + c = K as the unique point inside an equilateral triangle whose three perpendicular distances to the sides are proportional to a, b, and c.

**Problem.** Three-component phase diagrams, probability simplices, and compositional data lose zero information when flattened to 2D, while any linear ratio a/b = const maps to a straight line through the opposite vertex.

**How the definition helps.** Dividing the equilateral triangle into three sub-triangles from an interior point sums their areas to the total area, proving Viviani's identity h<sub>a</sub> + h<sub>b</sub> + h<sub>c</sub> = H identically and making barycentric coordinates a bijection onto the 2-simplex (our own).

**Wikipedia:** [Ternary plot](https://en.wikipedia.org/wiki/Ternary_plot). It says: “A ternary plot, ternary graph, triangle plot, simplex plot, or Gibbs triangle is a barycentric plot on three variables which sum to a constant. It graphically depicts the ratios of the three variables as positions in an equilateral triangle.”

**Sources:**

- John Aitchison, The Statistical Analysis of Compositional Data (1986)

### Cobweb steps turn fixed-point stability into a visual slope test

**Remember:** Alternating vertical jumps to y = g(x) and horizontal jumps to y = x plots x<sub>n+1</sub> = g(x<sub>n</sub>) geometrically.

*True by definition.* Rank \#7837. MSC 65S05 (Graphical methods in numerical analysis), 65H05. arXiv math.NA, math.DS. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A cobweb plot of an iteration x<sub>n+1</sub> = g(x<sub>n</sub>) starts at (x<sub>0</sub>, x<sub>0</sub>) on the diagonal y = x and alternates vertical segments to the curve y = g(x) with horizontal segments back to the diagonal y = x.

**Problem.** Near a smooth fixed point x\* = g(x\*), the cobweb path forms a contracting staircase or inward spiral when \|g′(x\*)\| &lt; 1 and an expanding path when \|g′(x\*)\| &gt; 1.

**How the definition helps.** Each vertical-then-horizontal L-step maps (x<sub>n</sub>, x<sub>n</sub>) to (x<sub>n</sub>, g(x<sub>n</sub>)) and then to (x<sub>n+1</sub>, x<sub>n+1</sub>), so its segment lengths equal \|x<sub>n+1</sub> − x<sub>n</sub>\| (our own). Locally g(x) − x\* ≈ g′(x\*)(x − x\*), so segments shrink monotonically for 0 &lt; g′(x\*) &lt; 1 (staircase) and alternate shrinking signs for −1 &lt; g′(x\*) &lt; 0 (inward spiral) (our own).

**Wikipedia:** [Cobweb plot](https://en.wikipedia.org/wiki/Cobweb_plot). It says: “On a cobweb plot, a stable fixed point corresponds to the segment of the staircase with progressively decreasing stair lengths or to an inward spiral, while an unstable fixed point is the segment of the staircase with growing stairs or an outward spiral.”

**Sources:**

- R. L. Burden and J. D. Faires, Numerical Analysis, 9th ed., Brooks/Cole (2011)

### Karatsuba's three-product identity breaks the O(n²) barrier for multiplication

**Remember:** Computing (a<sub>1</sub> + a<sub>0</sub>)(b<sub>1</sub> + b<sub>0</sub>) − a<sub>1</sub> b<sub>1</sub> − a<sub>0</sub> b<sub>0</sub> trades four sub-products for three, giving O(n<sup>log<sub>2</sub> 3</sup>).

*True by definition.* Rank \#1993. MSC 65Y04 (Numerical algorithms for computer arithmetic, etc.), 65Y20, 68W30. arXiv math.NA, cs.DS. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Karatsuba's algorithm splits two n-digit integers or degree-n polynomials into halves a = a<sub>1</sub> B + a<sub>0</sub> and b = b<sub>1</sub> B + b<sub>0</sub>, recovering the cross term a<sub>1</sub> b<sub>0</sub> + a<sub>0</sub> b<sub>1</sub> by subtracting a<sub>1</sub> b<sub>1</sub> and a<sub>0</sub> b<sub>0</sub> from the single product (a<sub>1</sub> + a<sub>0</sub>)(b<sub>1</sub> + b<sub>0</sub>).

**Problem.** Recursing on half-size operands cuts arithmetic complexity from O(n²) to O(n<sup>log<sub>2</sub> 3</sup>) ≈ O(n<sup>1.585</sup>), disproving Kolmogorov's conjecture that quadratic multiplication is optimal.

**How the definition helps.** Trading one expensive recursive multiplication for cheap O(n) additions changes the divide-and-conquer recurrence from T(n) = 4T(n/2) + O(n) to T(n) = 3T(n/2) + O(n), immediately dropping the exponent from 2 to log<sub>2</sub> 3 by the master theorem (our own).

**Wikipedia:** [Karatsuba algorithm](https://en.wikipedia.org/wiki/Karatsuba_algorithm). It says: “It is a divide-and-conquer algorithm that reduces the multiplication of two n-digit numbers to three multiplications of n/2-digit numbers and, by repeating this reduction, to at most nlog23≈n1.58 single-digit multiplications.”

**Sources:**

- A. Karatsuba and Yu. Ofman, Multiplication of multidigit numbers on automata, Sov. Phys. Dokl. 7 (1963)

### Compressed sparse storage cuts matrix memory and matvecs from O(n²) to O(nnz)

**Remember:** Indexing only nonzero values with column indices and row pointers drops PDE matrix storage and matvecs to O(nnz).

*True by definition.* Rank \#858. MSC 65Y15 (Packaged methods for numerical algorithms), 65F50. arXiv math.NA, cs.MS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Sparse matrix formats such as Compressed Sparse Row (CSR) omit zero entries completely, packing only the nnz nonzero values, their column indices, and an (n + 1)-entry row-offset array.

**Problem.** Discretized 3D PDE operators with millions of unknowns (where nnz = O(n) instead of n²) fit in memory and compute matrix-vector products y = Ax in O(nnz) time, making Krylov and multigrid solvers feasible at industrial scale.

**How the definition helps.** Factoring out structural zeros skips both their storage and all zero multiplications directly by indexing contiguous nonzero slices per row (our own). Preserving sparsity during factorization then motivates graph ordering algorithms.

**Wikipedia:** [Sparse matrix](https://en.wikipedia.org/wiki/Sparse_matrix). It says: “In numerical analysis and scientific computing, a sparse matrix or sparse array is a matrix in which most of the elements are zero. Conceptually, sparsity corresponds to systems with few pairwise interactions.”

**Sources:**

- Timothy A. Davis, Direct Methods for Sparse Linear Systems (2006)

### Amdahl's sequential fraction caps fixed-workload parallel speedup strictly at 1/s

**Remember:** Splitting time into serial fraction s and parallel 1 − s proves speedup 1/(s + (1 − s)/p) never exceeds 1/s.

*True by definition.* Rank \#2420. MSC 65Y05 (Parallel numerical computation), 65Y20, 68M01. arXiv math.NA, cs.DC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Amdahl's law models the execution time of a fixed-size task on p processors as T(p) = T(1)(s + (1 − s)/p), where s ∈ \[0, 1\] is the fraction of work that cannot be parallelized.

**Problem.** For any fixed problem size, adding arbitrarily many processors p → ∞ cannot accelerate execution beyond the hard ceiling 1/s, demonstrating that eliminating tiny serial bottlenecks yields greater gains than doubling hardware.

**How the definition helps.** Even if the parallel portion takes zero time as p → ∞, the unaccelerated serial fraction s T(1) remains intact, bounding the ratio T(1)/T(p) &lt; 1/s immediately (our own).

**Wikipedia:** [Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law). It says: “The law can be stated as: the overall performance improvement gained by optimizing a single part of a system is limited by the fraction of time that the improved part is actually used.”

**Sources:**

- Gene M. Amdahl, Validity of the single processor approach to achieving large scale computing capabilities, AFIPS Conf. Proc. 30 (1967)

### Nested Horner evaluation hits the optimal n-multiplication bound

**Remember:** Nesting a<sub>0</sub> + x(a<sub>1</sub> + x(…)) evaluates a degree-n polynomial in n multiplies and yields synthetic division.

*True by definition.* Rank \#2032. MSC 65Y04 (Numerical algorithms for computer arithmetic, etc.), 65D15, 97N70. arXiv math.NA, cs.NA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Horner's rule rewrites a degree-n polynomial a<sub>0</sub> + a<sub>1</sub> x + … + a<sub>n</sub> x<sup>n</sup> in nested form a<sub>0</sub> + x(a<sub>1</sub> + x(a<sub>2</sub> + … + x a<sub>n</sub>)…). Evaluating from the inside out accumulates b<sub>k</sub> = a<sub>k</sub> + x b<sub>k+1</sub> starting from b<sub>n</sub> = a<sub>n</sub>.

**Problem.** Evaluating any degree-n polynomial at x via Horner's rule takes exactly n multiplications and n additions, and the intermediate values b<sub>1</sub>, …, b<sub>n</sub> are the exact coefficients of the quotient (p(t) − p(x))/(t − x).

**How the definition helps.** Each nested step performs one multiplication and one addition, totaling n of each — matching Ostrowski's lower bound for general coefficients (our own). Expanding p(t) = (t − x)∑ b<sub>k</sub> t<sup>k−1</sup> + b<sub>0</sub> matches coefficients term by term, so the recurrence computes synthetic division and p(x) simultaneously (our own).

**Wikipedia:** [Horner's method](https://en.wikipedia.org/wiki/Horner%27s_method). It says: “This allows the evaluation of a polynomial of degree n with only n multiplications and n additions.”

**Sources:**

- W. G. Horner, A New Method of Solving Numerical Equations of All Orders, by Continuous Approximation, Phil. Trans. R. Soc. 109 (1819) 308–335
- N. J. Higham, Accuracy and Stability of Numerical Algorithms, 2nd ed., SIAM (2002)

### CORDIC arctan tables turn plane rotations into bit shifts and adds

**Remember:** Splitting angles into ±arctan(2⁻ᵏ) makes tan θ<sub>k</sub> = ±2⁻ᵏ, evaluating trig via a tiny table plus shifts and adds.

*True by definition.* Rank \#5632. MSC 65A05 (Tables in numerical analysis), 65D20. arXiv math.NA, cs.AR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** CORDIC represents a target angle θ as a signed sum ∑ σ<sub>k</sub> arctan(2⁻ᵏ) with σ<sub>k</sub> ∈ {−1, +1}, using a small precomputed lookup table of α<sub>k</sub> = arctan(2⁻ᵏ). Each microrotation multiplies (x, y) by \[\[1, −σ<sub>k</sub> 2⁻ᵏ\], \[σ<sub>k</sub> 2⁻ᵏ, 1\]\] and absorbs the fixed scale ∏ cos α<sub>k</sub> once.

**Problem.** Because every microrotation uses only bit shifts, additions, and a table of n constants, CORDIC computes sine, cosine, arctangent, and hyperbolic functions to n-bit accuracy without a hardware multiplier.

**How the definition helps.** Factoring out cos α<sub>k</sub> leaves tan α<sub>k</sub> = 2⁻ᵏ, which in binary arithmetic is a pure right shift, while the cumulative gain K = ∏ (1 + 2⁻²ᵏ)<sup>-1/2</sup> is independent of the signs σ<sub>k</sub> and can be pre-applied once (our own). Convergence of the angle sum relies on α<sub>k</sub> ≤ ∑<sub>j&gt;k</sub> α<sub>j</sub> (our own).

**Wikipedia:** [CORDIC](https://en.wikipedia.org/wiki/CORDIC). It says: “CORDIC and closely related methods known as pseudo-multiplication and pseudo-division or factor combining are commonly used when no hardware multiplier is available (e.g. in simple microcontrollers and field-programmable gate arrays or FPGAs), as the only operations they require are addition, subtraction, bitshift and lookup tables.”

**Sources:**

- J. E. Volder, The CORDIC Trigonometric Computing Technique, IRE Trans. Electron. Comput. EC-8 (1959) 330–334

### Richardson extrapolation cancels any known leading power h<sup>p</sup> directly

**Remember:** Combining (t<sup>p</sup> A(h/t) − A(h))/(t<sup>p</sup> − 1) kills the c<sub>1</sub> h<sup>p</sup> error term cleanly whenever A(h) has an asymptotic power expansion.

*True by definition.* Rank \#2296. MSC 65B05 (Extrapolation to the limit, deferred corrections), 97N40, 40A25. arXiv math.NA, math.HO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given an approximation A(h) = A\* + c<sub>1</sub> h<sup>p</sup> + c<sub>2</sub> h<sup>q</sup> + … with known leading exponent p &lt; q and refinement ratio t &gt; 1, Richardson extrapolation forms R(h) = (t<sup>p</sup> A(h/t) − A(h)) / (t<sup>p</sup> − 1).

**Problem.** The extrapolated value R(h) eliminates the O(h<sup>p</sup>) error term identically, boosting accuracy to O(h<sup>q</sup>) using only two evaluations of the same low-order method.

**How the definition helps.** Substituting A(h/t) = A\* + c<sub>1</sub> h<sup>p</sup> t⁻ᵖ + O(h<sup>q</sup>) into t<sup>p</sup> A(h/t) − A(h) makes the c<sub>1</sub> h<sup>p</sup> terms cancel verbatim while the constant A\* scales by t<sup>p</sup> − 1 (our own). The hard work goes into proving the underlying discretization admits an asymptotic error expansion in powers of h (our own).

**Wikipedia:** [Richardson extrapolation](https://en.wikipedia.org/wiki/Richardson_extrapolation). It says: “In numerical analysis, Richardson extrapolation is a method used to estimate some value A\* = lim<sub>h→0</sub> A(h) if the truncation error is known to have a (possibly 1-sided) power-series expansion at h = 0.”

**Sources:**

- L. F. Richardson, The Approximate Arithmetical Solution by Finite Differences of Physical Problems, Phil. Trans. R. Soc. A 210 (1911) 307–357

### Periodized Bernoulli polynomials turn Euler–Maclaurin into parts

**Remember:** Chaining periodic mean-zero antiderivatives P<sub>j</sub>′ = j P<sub>j−1</sub> turns Euler–Maclaurin into integration by parts.

*Makes the theorem clean to state or prove.* Rank \#3336. MSC 65B15 (Euler-Maclaurin formula in numerical analysis), 41A60. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The periodized Bernoulli polynomials Pⱼ start from the sawtooth P₁(x), the fractional part of x minus ½. For j ≥ 2, Pⱼ is the continuous period-one function with mean zero and derivative jPⱼ₋₁ between consecutive integers.

**Problem.** Suppose m&lt;n are integers and f has 2p continuous derivatives on \[m,n\], with p≥1. Writing \[g\]=g(n)−g(m), Euler–Maclaurin gives f(m+1)+⋯+f(n) = ∫ₘⁿ f(x)dx+\[f\]/2+∑ⱼ₌₁ᵖ P₂ⱼ(0)\[f⁽²ʲ⁻¹⁾\]/(2j)!−∫ₘⁿ P₂ₚ(x)f⁽²ᵖ⁾(x)dx/(2p)!.

**How the definition helps.** Each Pⱼ is a periodic antiderivative of the last, so each new correction term is one more integration by parts (our own). P₁ gives the trapezoid error on each unit interval, and continuity cancels the boundary terms at interior integers. Symmetry about ½ and the zero means give Pⱼ(0) = 0 for odd j ≥ 3.

**nLab:** [Euler-MacLaurin formula](https://ncatlab.org/nlab/show/Euler-MacLaurin+formula). It says: “It involves Bernoulli numbers.”

**Paper or page:** [The Leray transform: distinguished measures, symmetries and polygamma inequalities](https://arxiv.org/abs/2401.17490v3). It says: “P₁(x) = B₁(x−⌊x⌋), B₁(x) = x−½ is the first Bernoulli polynomial”

**Sources:** none listed.

### Euler's binomial transform accelerates alternating series geometrically

**Remember:** Rewriting ∑ (−1)<sup>n</sup> a<sub>n</sub> as ∑ (−1)<sup>k</sup> Δ<sup>k</sup> a<sub>0</sub> / 2<sup>k+1</sup> injects a 2⁻ᵏ decay factor that crushes alternating tails.

*True by definition.* Rank \#5282. MSC 65B10 (Numerical summation of series). arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an alternating series ∑<sub>n=0</sub><sup>∞</sup> (−1)<sup>n</sup> a<sub>n</sub>, Euler's transformation applies the binomial forward-difference transform to produce ∑<sub>k=0</sub><sup>∞</sup> (−1)<sup>k</sup> (Δ<sup>k</sup> a<sub>0</sub>) / 2<sup>k+1</sup>, where Δ<sup>k</sup> a<sub>0</sub> = ∑<sub>j=0</sub><sup>k</sup> (−1)<sup>k−j</sup> C(k, j) a<sub>j</sub>.

**Problem.** Whenever the original series converges (and for many slowly convergent or mildly divergent alternating series), Euler's transform converges to the same sum, often at geometric rate O(2⁻ᵏ) instead of algebraic rate.

**How the definition helps.** Substituting z = w/(1 − w) into the generating function ∑ a<sub>n</sub> (−z)<sup>n</sup> maps z = 1 to w = ½, so expanding around w = 0 produces the factor 2<sup>-(k+1)</sup> times forward differences Δ<sup>k</sup> a<sub>0</sub> (our own). For completely monotone a<sub>n</sub>, every Δ<sup>k</sup> a<sub>0</sub> shrinks and keeps terms strictly decreasing (our own).

**Wikipedia:** [Euler summation](https://en.wikipedia.org/wiki/Euler_summation), [Binomial transform](https://en.wikipedia.org/wiki/Binomial_transform). It says: “As well as being used to define values for divergent series, Euler summation can be used to speed the convergence of series.”

**Sources:**

- G. H. Hardy, Divergent Series, Oxford Univ. Press (1949)

### Shanks transformation eliminates geometric transients nonlinearly

**Remember:** Solving A<sub>n</sub> = A + α q<sup>n</sup> for A across three terms defines S(A<sub>n</sub>), killing geometric errors and even summing divergent series.

*True by definition.* Rank \#8571. MSC 65B05 (Extrapolation to the limit, deferred corrections), 65B10. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a sequence of partial sums A<sub>n</sub>, the Shanks transformation defines S(A<sub>n</sub>) = (A<sub>n+1</sub> A<sub>n−1</sub> − A<sub>n</sub>²) / (A<sub>n+1</sub> − 2A<sub>n</sub> + A<sub>n−1</sub>), and higher-order Shanks transforms eliminate k simultaneous geometric transients via Hankel determinants (computed recursively by Wynn's epsilon algorithm).

**Problem.** If A<sub>n</sub> = A + α q<sup>n</sup> for any q ≠ 1 (even \|q\| &gt; 1), S(A<sub>n</sub>) equals the exact limit or antilimit A identically, and iterated Shanks transforms reproduce diagonal Padé approximants.

**How the definition helps.** Viewing A<sub>n</sub> = A + α q<sup>n</sup> as three equations in the three unknowns A, α, q solves algebraically for A as the determinant ratio S(A<sub>n</sub>) (our own). Wynn's epsilon recurrence evaluates the higher Hankel ratios without computing determinants, though near-cancellation requires care (our own).

**Wikipedia:** [Shanks transformation](https://en.wikipedia.org/wiki/Shanks_transformation). It says: “In numerical analysis, the Shanks transformation is a non-linear series acceleration method to increase the rate of convergence of a sequence.”

**Sources:**

- D. Shanks, Non-linear transformations of divergent and slowly convergent sequences, J. Math. Phys. 34 (1955) 1–42

### Steffensen's Aitken loop hits quadratic speed without derivatives

**Remember:** Restarting from Aitken's Δ² after every two fixed-point steps lifts linear speed to derivative-free quadratic order.

*True by definition.* Rank \#9596. MSC 65B05 (Extrapolation to the limit, deferred corrections), 65H05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a fixed-point map g(x) = x + f(x), Steffensen's method computes x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)² / (f(x<sub>n</sub> + f(x<sub>n</sub>)) − f(x<sub>n</sub>)), which applies Aitken's delta-squared formula to (x<sub>n</sub>, g(x<sub>n</sub>), g(g(x<sub>n</sub>))) and immediately restarts from the extrapolated point.

**Problem.** Near a simple root x\* with f′(x\*) ≠ 0, Steffensen's iteration converges quadratically without ever evaluating f′, matching Newton's order at two function calls per step.

**How the definition helps.** The denominator (f(x<sub>n</sub> + f(x<sub>n</sub>)) − f(x<sub>n</sub>)) / f(x<sub>n</sub>) is a finite-difference slope with step h = f(x<sub>n</sub>) = O(e<sub>n</sub>), so its error against f′(x<sub>n</sub>) is O(e<sub>n</sub>), leaving a Newton-like quadratic remainder O(e<sub>n</sub>²) (our own). Restarting from the Aitken output rather than passively extrapolating a fixed sequence is what squares the error (our own).

**Wikipedia:** [Steffensen's method](https://en.wikipedia.org/wiki/Steffensen%27s_method). It says: “Steffensen's method achieves a quadratic order of convergence without using derivatives, whereas the more familiar Newton's method also converges quadratically, but requires derivatives and the secant method does not require derivatives but also converges less quickly than quadratically.”

**Sources:**

- J. F. Steffensen, Remarks on iteration, Skand. Aktuarietidskr. 16 (1933) 64–72

### Extrapolating T(h) in h² cancels leading Romberg error terms

**Remember:** Evaluating the degree-k polynomial through (h<sub>i</sub>², T(h<sub>i</sub>)) at h = 0 cancels all error powers through h<sup>2k</sup>.

*True by definition. Confidence: medium.* Rank \#6985. MSC 65B05 (Extrapolation to the limit, deferred corrections), 65D32. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let T(h) be the trapezoidal estimate of an integral with spacing h. For k + 1 distinct positive spacings hᵢ, let p be the polynomial of degree at most k with p(hᵢ²) = T(hᵢ). The Romberg estimate is p(0), the value at zero spacing.

**Problem.** Suppose T(h) = I + c₁h² + … + cₖh²ᵏ + O(h²ᵏ⁺²) for the integral I, and the spacings are fixed distinct multiples of h. Then the Romberg estimate differs from I by O(h²ᵏ⁺²).

**How the definition helps.** Interpolation reproduces the polynomial part I + c₁h² + … + cₖh²ᵏ exactly, and its value at zero is I (our own). Fixed spacing ratios give fixed interpolation weights, so the weighted remainders stay O(h²ᵏ⁺²) (our own). Neville's algorithm computes this same value recursively.

**Wikipedia:** [Romberg's method](https://en.wikipedia.org/wiki/Romberg%27s_method). It says: “by applying Richardson extrapolation repeatedly on the trapezium rule or the rectangle rule”

**Sources:**

- [Lewis Fry Richardson, The approximate arithmetical solution by finite differences of physical problems involving differential equations, with an application to the stresses in a masonry dam (1911).](https://doi.org/10.1098/rsta.1911.0009)

### Kummer's comparison series strips off the slow asymptotic tail

**Remember:** Subtracting a known-sum series ∑ b<sub>n</sub> with a<sub>n</sub>/b<sub>n</sub> → γ leaves ∑ (a<sub>n</sub> − γ b<sub>n</sub>) converging strictly faster than ∑ a<sub>n</sub>.

*True by definition.* Rank \#10146. MSC 65B10 (Numerical summation of series). arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a convergent series ∑ a<sub>n</sub> and a comparison series ∑ b<sub>n</sub> with known exact sum B and nonzero limit γ = lim<sub>n→∞</sub> a<sub>n</sub> / b<sub>n</sub>, Kummer's transformation rewrites ∑ a<sub>n</sub> = γ B + ∑ (a<sub>n</sub> − γ b<sub>n</sub>).

**Problem.** Because (a<sub>n</sub> − γ b<sub>n</sub>)/a<sub>n</sub> → 0, the remainder series ∑ (a<sub>n</sub> − γ b<sub>n</sub>) decays strictly faster than the original series, turning O(1/n²) tails into O(1/n³) or better in one subtraction.

**How the definition helps.** Adding and subtracting γ ∑ b<sub>n</sub> preserves the sum exactly while canceling the leading asymptotic term of a<sub>n</sub> term-by-term (our own). The art lies in picking comparison series b<sub>n</sub> (such as telescoping rational fractions) whose exact sum B is closed-form (our own).

**Wikipedia:** [Kummer's transformation of series](https://en.wikipedia.org/wiki/Kummer%27s_transformation_of_series). It says: “In mathematics, specifically in the field of numerical analysis, Kummer's transformation of series is a method used to accelerate the convergence of an infinite series.”

**Sources:**

- K. Knopp, Theory and Application of Infinite Series, Dover (1990)

### Aitken's delta-squared extrapolation hits geometric limits at once

**Remember:** Solving ℓ + c q<sup>n+k</sup> = x<sub>n+k</sub> for the asymptote ℓ yields x<sub>n</sub> − (Δx<sub>n</sub>)²/Δ²x<sub>n</sub>, exact on geometric sequences.

*True by definition.* Rank \#9903. MSC 65B05 (Extrapolation to the limit, deferred corrections), 65H05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a sequence (x<sub>n</sub>) with forward difference Δx<sub>n</sub> = x<sub>n+1</sub> − x<sub>n</sub> and Δ²x<sub>n</sub> = x<sub>n+2</sub> − 2x<sub>n+1</sub> + x<sub>n</sub> ≠ 0, Aitken's delta-squared transform produces a<sub>n</sub> = x<sub>n</sub> − (Δx<sub>n</sub>)²/Δ²x<sub>n</sub> = (x<sub>n</sub> x<sub>n+2</sub> − x<sub>n+1</sub>²)/(x<sub>n</sub> − 2x<sub>n+1</sub> + x<sub>n+2</sub>).

**Problem.** Aitken's transform returns the exact limit ℓ in one step for any geometric sequence x<sub>n</sub> = ℓ + c q<sup>n</sup> (q ≠ 1), and accelerates every linearly convergent sequence so that (a<sub>n</sub> − ℓ)/(x<sub>n</sub> − ℓ) → 0.

**How the definition helps.** Fitting the three-parameter exponential model x<sub>n+k</sub> = ℓ + c q<sup>k</sup> at k = 0, 1, 2 and eliminating c and q yields the horizontal asymptote ℓ = x<sub>n</sub> − (Δx<sub>n</sub>)²/Δ²x<sub>n</sub> directly (our own). When errors decay almost geometrically, the leading error term cancels and only higher-order deviations survive (our own).

**Wikipedia:** [Aitken's delta-squared process](https://en.wikipedia.org/wiki/Aitken%27s_delta-squared_process). It says: “Geometrically, the graph of an exponential function f(t) that satisfies f(n)=x<sub>n</sub>, f(n+1)=x<sub>n+1</sub> and f(n+2)=x<sub>n+2</sub> has a horizontal asymptote at (x<sub>n</sub> x<sub>n+2</sub> − x<sub>n+1</sub>²)/(x<sub>n</sub> − 2x<sub>n+1</sub> + x<sub>n+2</sub>) (if x<sub>n</sub> − 2x<sub>n+1</sub> + x<sub>n+2</sub> ≠ 0).”

**Sources:**

- A. C. Aitken, On Bernoulli's numerical solution of algebraic equations, Proc. R. Soc. Edinburgh 46 (1926) 289–305

### Detailed balance makes the target distribution stationary in one sum

**Remember:** Choosing Metropolis–Hastings acceptance so π(x)P(x → y) = π(y)P(y → x) guarantees πP = π by summing over x.

*True by definition.* Rank \#328. MSC 65C40 (Numerical analysis or methods applied to Markov chains), 65C05, 82M31. arXiv stat.CO, math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Markov transition kernel P satisfies detailed balance with respect to target distribution π if π(x)P(x → y) = π(y)P(y → x) for all states x, y. Metropolis–Hastings enforces this for proposal q by accepting y with probability min(1, π(y)q(x \| y)/(π(x)q(y \| x))).

**Problem.** Any transition kernel in detailed balance with π leaves π invariant (stationary), and Metropolis–Hastings requires only unnormalized ratios π(y)/π(x).

**How the definition helps.** Summing π(x)P(x → y) = π(y)P(y → x) over all x immediately gives ∑<sub>x</sub> π(x)P(x → y) = π(y) ∑<sub>x</sub> P(y → x) = π(y) (our own). The min(1, r) acceptance formula satisfies π(x)q(y\|x)α(x, y) = min(π(x)q(y\|x), π(y)q(x\|y)), which is manifestly symmetric in x and y (our own).

**Wikipedia:** [Metropolis–Hastings algorithm](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm), [Detailed balance](https://en.wikipedia.org/wiki/Detailed_balance). It says: “A sufficient but not necessary condition is detailed balance, which requires that each transition x → x′ is reversible: for every pair of states x, x′, the probability of being in state x and transitioning to state x′ must be equal to the probability of being in state x′ and transitioning to state x.”

**Sources:**

- N. Metropolis et al., Equation of state calculations by fast computing machines, J. Chem. Phys. 21 (1953) 1087–1092
- W. K. Hastings, Monte Carlo sampling methods using Markov chains and their applications, Biometrika 57 (1970) 97–109

### Gibbs coordinate conditionals sample joint laws with acceptance rate 1

**Remember:** Redrawing each coordinate from its conditional p(x<sub>i</sub> \| x<sub>−i</sub>) preserves the joint law at acceptance rate 1.

*True by definition.* Rank \#3742. MSC 65C40 (Numerical analysis or methods applied to Markov chains), 65C05. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Gibbs sampling generates a Markov chain for a multivariate target density π(x<sub>1</sub>, …, x<sub>d</sub>) by cycling (or randomly choosing) each coordinate i and redrawing x<sub>i</sub> from its exact full conditional distribution π(x<sub>i</sub> \| x<sub>−i</sub>).

**Problem.** Every Gibbs coordinate update leaves the joint distribution π invariant and corresponds to a Metropolis–Hastings step whose acceptance probability is identically 1.

**How the definition helps.** Plugging the full conditional q(x<sub>i</sub>′ \| x) = π(x<sub>i</sub>′ \| x<sub>−i</sub>) = π(x<sub>i</sub>′, x<sub>−i</sub>)/π(x<sub>−i</sub>) into the Metropolis–Hastings ratio cancels π(x′)/π(x) identically to 1, ensuring invariance without rejections (our own). Strongly correlated coordinates still mix slowly, motivating block Gibbs updates (our own).

**Wikipedia:** [Gibbs sampling](https://en.wikipedia.org/wiki/Gibbs_sampling). It says: “In statistics, Gibbs sampling or a Gibbs sampler, also known in statistical mechanics as the heat bath algorithm, is a Markov chain Monte Carlo (MCMC) algorithm for sampling from a specified multivariate probability distribution when direct sampling from the joint distribution is difficult, but sampling from the conditional distribution is more practical.”

**Sources:**

- S. Geman and D. Geman, Stochastic Relaxation, Gibbs Distributions, and the Bayesian Restoration of Images, IEEE TPAMI 6 (1984) 721–741

### Rejection sampling under an envelope yields exact draws in any dimension

**Remember:** Accepting X \~ g when U ≤ f(X)/(M g(X)) samples uniformly under f's graph, returning exact draws from f at rate 1/M.

*True by definition.* Rank \#3533. MSC 65C10 (Random number generation in numerical analysis), 62-08. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** To sample from a target density f on ℝ<sup>d</sup> using an easy proposal density g satisfying f(x) ≤ M g(x) everywhere, rejection sampling draws X \~ g and U \~ Uniform(0, 1) and accepts X iff U M g(X) ≤ f(X).

**Problem.** Every accepted sample has exact distribution f (even if f is only known up to a normalizing constant), and the acceptance probability is 1/M.

**How the definition helps.** The joint pair (X, U M g(X)) is uniform on the region under M g, so conditioning on lying under the subregion f produces a uniform point under f whose x-marginal is identically f (our own). The hard work in high dimensions is keeping the envelope ratio M from growing exponentially (our own).

**Wikipedia:** [Rejection sampling](https://en.wikipedia.org/wiki/Rejection_sampling). It says: “Rejection sampling is based on the observation that to sample a random variable in one dimension, one can perform a uniformly random sampling of the two-dimensional Cartesian graph, and keep the samples in the region under the graph of its density function.”

**Sources:**

- L. Devroye, Non-Uniform Random Variate Generation, Springer (1986)

### Importance weights keep Monte Carlo unbiased while slashing variance

**Remember:** Sampling from q and weighting by p(X)/q(X) preserves the exact mean while zeroing variance when q ∝ \|f\|p.

*True by definition.* Rank \#2490. MSC 65C05 (Monte Carlo methods), 00A72, 62-08. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** To estimate E<sub>p</sub>\[f(X)\] = ∫ f(x)p(x) dx, importance sampling draws X<sub>1</sub>, …, X<sub>N</sub> from a proposal density q (positive wherever f p ≠ 0) and averages the reweighted samples f(X<sub>i</sub>) p(X<sub>i</sub>)/q(X<sub>i</sub>).

**Problem.** The importance sampling estimator is unbiased for every valid proposal q, and for f ≥ 0 its variance drops all the way to zero when q is proportional to f p.

**How the definition helps.** The density ratio cancels q in the expectation ∫ (f p / q) q dx = ∫ f p dx directly (our own). By Cauchy–Schwarz, the second moment ∫ (f² p² / q) dx is minimized at q\* = \|f\|p / ∫\|f\|p, making f p / q\* constant when f ≥ 0 so variance vanishes (our own).

**Wikipedia:** [Importance sampling](https://en.wikipedia.org/wiki/Importance_sampling). It says: “This is the importance sampling estimator of p<sub>t</sub> and is unbiased.”

**Sources:**

- H. Kahn and A. W. Marshall, Methods of reducing sample size in Monte Carlo computations, J. Oper. Res. Soc. Am. 1 (1953) 263–278
- A. B. Owen, Monte Carlo Theory, Methods and Examples (2013)

### Control variates subtract zero-mean surrogates to slash variance

**Remember:** Replacing X by X − c(Y − E\[Y\]) keeps expectation unchanged while cutting Monte Carlo variance by 1 − ρ² at optimal c\*.

*True by definition.* Rank \#4915. MSC 65C05 (Monte Carlo methods), 91G60, 00A72. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given an unbiased estimator X for μ and a correlated random variable Y with known mean τ = E\[Y\], the control-variate estimator is X(c) = X − c(Y − τ) for a chosen scalar c.

**Problem.** For every c, X(c) is unbiased for μ, and at c\* = Cov(X, Y)/Var(Y) its variance drops to (1 − ρ²) Var(X), where ρ = Corr(X, Y).

**How the definition helps.** Linearity of expectation gives E\[X(c)\] = E\[X\] − c(τ − τ) = μ automatically, while Var(X(c)) = Var(X) − 2c Cov(X, Y) + c² Var(Y) is a simple quadratic minimized at c\* (our own). In practice c\* is estimated from a pilot sample, and the art is finding a cheap surrogate Y tightly correlated with X (our own).

**Wikipedia:** [Control variates](https://en.wikipedia.org/wiki/Control_variates). It says: “The control variates method is a variance reduction technique used in Monte Carlo methods. It exploits information about the errors in estimates of known quantities to reduce the error of an estimate of an unknown quantity.”

**Sources:**

- P. Glasserman, Monte Carlo Methods in Financial Engineering, Springer (2004)

### Polar Box–Muller coordinates turn two uniforms into exact Gaussians

**Remember:** Mapping uniforms (U<sub>1</sub>, U<sub>2</sub>) to radius √(−2 ln U<sub>1</sub>) and angle 2π U<sub>2</sub> yields exact independent Gaussians.

*True by definition.* Rank \#3292. MSC 65C10 (Random number generation in numerical analysis). arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given independent U<sub>1</sub>, U<sub>2</sub> \~ Uniform(0, 1), the Box–Muller transform sets R = √(−2 ln U<sub>1</sub>), Θ = 2π U<sub>2</sub>, and outputs Z<sub>1</sub> = R cos Θ and Z<sub>2</sub> = R sin Θ.

**Problem.** Z<sub>1</sub> and Z<sub>2</sub> are exact independent standard normal random variables, avoiding numerical inversion of the error function erf⁻¹.

**How the definition helps.** In 2D polar coordinates the joint standard normal density (2π)⁻¹ e<sup>-(x²+y²)/2</sup> dx dy factors into (dΘ / 2π) · e<sup>-r²/2</sup> d(r²/2), showing Θ is uniform on \[0, 2π) and R² is exponential with rate ½ independently (our own). The polar Marsaglia variant further avoids sine and cosine calls via rejection on the unit disk (our own).

**Wikipedia:** [Box–Muller transform](https://en.wikipedia.org/wiki/Box%E2%80%93Muller_transform). It says: “The basic form as given by Box and Muller takes two samples from the uniform distribution on the interval (0, 1) and maps them to two standard, normally distributed samples.”

**Sources:**

- G. E. P. Box and M. E. Muller, A Note on the Generation of Random Normal Deviates, Ann. Math. Stat. 29 (1958) 610–611

### Stratified sampling removes between-stratum variance automatically

**Remember:** Proportional sampling on disjoint strata kills the between-stratum term in the law of total variance.

*True by definition.* Rank \#4382. MSC 65C05 (Monte Carlo methods), 97B10, 62D05. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Stratified sampling partitions the sample space into disjoint strata A<sub>1</sub>, …, A<sub>m</sub> of known probabilities p<sub>k</sub>, draws n<sub>k</sub> samples independently inside each stratum A<sub>k</sub>, and forms the weighted mean ∑ p<sub>k</sub> Ȳ<sub>k</sub>.

**Problem.** With proportional allocation n<sub>k</sub> = p<sub>k</sub> N, the stratified estimator is unbiased and its variance is always less than or equal to crude Monte Carlo variance, eliminating the variance of stratum means completely.

**How the definition helps.** By the law of total variance, Var(Y) = E\[Var(Y \| stratum)\] + Var(E\[Y \| stratum\]); fixing exact sample counts n<sub>k</sub> = p<sub>k</sub> N inside each stratum removes the second nonnegative term identically (our own). Further optimizing n<sub>k</sub> ∝ p<sub>k</sub> σ<sub>k</sub> (Neyman allocation) minimizes variance even more (our own).

**Wikipedia:** [Stratified sampling](https://en.wikipedia.org/wiki/Stratified_sampling). It says: “In computational statistics, stratified sampling is a method of variance reduction when Monte Carlo methods are used to estimate population statistics from a known population.”

**Sources:**

- A. B. Owen, Monte Carlo Theory, Methods and Examples (2013)

### Antithetic pairs cut Monte Carlo variance on every monotone function

**Remember:** Averaging f(U) with its reflection f(1 − U) forces Cov(f(U), f(1 − U)) ≤ 0 for monotone f, cutting variance cleanly.

*True by definition.* Rank \#9705. MSC 65C05 (Monte Carlo methods). arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For uniform U on \[0, 1\] (or symmetric Gaussian Z), the antithetic-variates estimator pairs each draw with its reflection 1 − U (or −Z) and averages ½(f(U) + f(1 − U)).

**Problem.** Whenever f is monotone in each coordinate, the antithetic pair has nonpositive covariance, guaranteeing variance strictly below independent sampling of the same number of evaluations.

**How the definition helps.** Because Var(½(Y<sub>1</sub> + Y<sub>2</sub>)) = ¼(Var(Y<sub>1</sub>) + Var(Y<sub>2</sub>) + 2 Cov(Y<sub>1</sub>, Y<sub>2</sub>)), negative covariance directly beats independent draws; for monotone f, Chebyshev's sum inequality makes (f(u) − f(v))(f(1 − u) − f(1 − v)) ≤ 0 everywhere (our own). For non-monotone even functions like cos(2πU), antithetic pairing can instead increase variance (our own).

**Wikipedia:** [Antithetic variates](https://en.wikipedia.org/wiki/Antithetic_variates). It says: “The antithetic variates technique consists, for every sample path obtained, in taking its antithetic path — that is given a path {ε<sub>1</sub>, …, ε<sub>M</sub>} to also take {−ε<sub>1</sub>, …, −ε<sub>M</sub>}… so variance is reduced if Cov(Y<sub>1</sub>, Y<sub>2</sub>) is negative.”

**Sources:**

- A. B. Owen, Monte Carlo Theory, Methods and Examples (2013)

### Linear congruential recurrences guarantee known maximal periods

**Remember:** Iterating X<sub>n+1</sub> = (a X<sub>n</sub> + c) mod m hits full period m iff c ⊥ m and a − 1 inherits every prime factor of m (and 4 if 4\|m).

*True by definition.* Rank \#3806. MSC 65C10 (Random number generation in numerical analysis). arXiv math.NA, cs.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear congruential generator produces integer states by X<sub>n+1</sub> = (a X<sub>n</sub> + c) mod m for modulus m &gt; 0, multiplier 0 &lt; a &lt; m, and increment 0 ≤ c &lt; m.

**Problem.** By the Hull–Dobell theorem, the generator achieves maximal period m for every seed if and only if gcd(c, m) = 1, every prime divisor p of m divides a − 1, and 4 divides a − 1 whenever 4 divides m.

**How the definition helps.** By the Chinese remainder theorem the period splits across prime-power factors p<sup>k</sup> of m, where arithmetic modulo p<sup>k</sup> reduces full-cycle transitivity to elementary divisibility of a − 1 (our own). Although fast and provably full-period, consecutive tuples fall on a lattice, motivating spectral tests (our own).

**Wikipedia:** [Linear congruential generator](https://en.wikipedia.org/wiki/Linear_congruential_generator). It says: “A benefit of LCGs is that an appropriate choice of parameters results in a period which is both known and long.”

**Sources:**

- D. E. Knuth, The Art of Computer Programming, Vol. 2: Seminumerical Algorithms, 3rd ed., Addison-Wesley (1997)

### Orthogonal-polynomial nodes make Gaussian quadrature exact to 2n − 1

**Remember:** Placing n nodes at roots of orthogonal p<sub>n</sub> makes qp<sub>n</sub> integrate to zero, giving exactness through degree 2n − 1.

*True by definition.* Rank \#414. MSC 65D32 (Numerical quadrature and cubature formulas), 41A55, 33C90. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a positive weight on an interval with finite moments, let pₙ have degree n and be orthogonal to every polynomial of lower degree. The n-node Gaussian rule samples at the n roots of pₙ and integrates the degree-below-n interpolant against the weight.

**Problem.** The n-node Gaussian rule integrates every polynomial of degree at most 2n − 1 exactly.

**How the definition helps.** Divide a polynomial of degree below 2n by pₙ to get qpₙ + r, with q and r of degree below n. The part qpₙ has integral zero by orthogonality and zero samples at the roots, while r is its own interpolant. The orthogonal polynomial root theorem supplies n distinct interior nodes (our own).

**Wikipedia:** [Gaussian quadrature](https://en.wikipedia.org/wiki/Gaussian_quadrature). It says: “This proves that for any polynomial h(x) of degree 2n − 1 or less, its integral is given exactly by the Gaussian quadrature sum.”

**Sources:**

- [C. G. J. Jacobi, Ueber Gauß neue Methode, die Werthe der Integrale näherungsweise zu finden (1826).](https://doi.org/10.1515/crll.1826.1.301)

### Circle-projected Chebyshev nodes minimize the node polynomial

**Remember:** Setting x<sub>k</sub> = cos((2k − 1)π/(2n)) makes ∏(x − x<sub>k</sub>) = T<sub>n</sub>(x)/2<sup>n−1</sup>, minimizing its max on \[−1, 1\] to 2<sup>1−n</sup>.

*True by definition.* Rank \#449. MSC 65D05 (Numerical interpolation), 41A05, 97N50. arXiv math.NA, math.HO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The n Chebyshev nodes of the first kind on \[−1, 1\] are x<sub>k</sub> = cos((2k − 1)π/(2n)) for k = 1, …, n, obtained by projecting equally spaced points on the upper unit semicircle onto the diameter \[−1, 1\]. They are the roots of the Chebyshev polynomial T<sub>n</sub>(cos θ) = cos(nθ).

**Problem.** Among all monic degree-n polynomials, ∏<sub>k=1</sub><sup>n</sup> (x − x<sub>k</sub>) = 2<sup>1−n</sup> T<sub>n</sub>(x) attains the smallest possible uniform norm 2<sup>1−n</sup> on \[−1, 1\], minimizing the node-product factor in interpolation error.

**How the definition helps.** In angle coordinates θ, T<sub>n</sub>(cos θ) = cos(nθ) oscillates n + 1 times between +1 and −1 (our own). If another monic degree-n polynomial q had ‖q‖<sub>∞</sub> &lt; 2<sup>1−n</sup>, then 2<sup>1−n</sup>T<sub>n</sub> − q would have degree &lt; n yet change sign n times, forcing n zeros — a contradiction (our own).

**Wikipedia:** [Chebyshev nodes](https://en.wikipedia.org/wiki/Chebyshev_nodes), [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “They are the projection of a set of equispaced points on the unit circle onto the real interval \[−1,1\], the circle's diameter.”

**Sources:**

- L. N. Trefethen, Approximation Theory and Approximation Practice, SIAM (2013)

### Alternating extremal errors uniquely certify best minimax polynomials

**Remember:** Attaining ±‖f − p‖<sub>∞</sub> with alternating signs at n + 2 ordered points uniquely certifies the best degree-n uniform approximant.

*True by definition.* Rank \#1874. MSC 65D15 (Algorithms for approximation of functions), 41A50. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A degree-≤ n polynomial p satisfies the equioscillation condition for f ∈ C\[a, b\] if there exist n + 2 ordered points x<sub>0</sub> &lt; … &lt; x<sub>n+1</sub> in \[a, b\] where f(x<sub>i</sub>) − p(x<sub>i</sub>) = σ(−1)<sup>i</sup> ‖f − p‖<sub>∞</sub> for a fixed sign σ ∈ {±1}.

**Problem.** By Chebyshev's equioscillation theorem, p is the unique best uniform-norm degree-n approximation to f on \[a, b\] if and only if f − p equioscillates on at least n + 2 points, driving the Remez exchange algorithm.

**How the definition helps.** If any degree-≤ n polynomial q had strictly smaller uniform error, then p − q = (f − q) − (f − p) would inherit alternating signs at all n + 2 points and therefore have at least n + 1 roots — impossible for a nonzero polynomial of degree ≤ n (our own). The hard work of existence and Remez exchange convergence follows from iteratively leveling the error on alternating sets (our own).

**Wikipedia:** [Equioscillation theorem](https://en.wikipedia.org/wiki/Equioscillation_theorem), [Remez algorithm](https://en.wikipedia.org/wiki/Remez_algorithm). It says: “Therefore, h(x<sub>i</sub>) = (g(x<sub>i</sub>) − f(x<sub>i</sub>)) − (p(x<sub>i</sub>) − f(x<sub>i</sub>)) will have the same sign as g(x<sub>i</sub>) − f(x<sub>i</sub>) (because the second term has a smaller magnitude than the first). Thus, h(x<sub>i</sub>) will also alternate sign on these n + 2 points, and thus have at least n + 1 roots.”

**Sources:**

- L. N. Trefethen, Approximation Theory and Approximation Practice, SIAM (2013)

### Dual numbers with ε² = 0 propagate exact program derivatives automatically

**Remember:** Adjoining ε with ε² = 0 forces f(a + bε) = f(a) + f′(a)bε, turning ordinary code execution into exact differentiation.

*True by definition.* Rank \#302. MSC 65D25 (Numerical differentiation), 68W30, 97N80. arXiv math.NA, cs.SC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The ring of dual numbers consists of expressions a + bε with a, b ∈ ℝ and ε ≠ 0 satisfying ε² = 0, so (a + bε)(c + dε) = ac + (ad + bc)ε. Forward-mode automatic differentiation evaluates any smooth program on dual-number inputs.

**Problem.** Evaluating a smooth composition f at a + ε produces f(a) + f′(a)ε with exact machine-precision derivatives and zero truncation or subtractive-cancellation error.

**How the definition helps.** Because ε² = 0 truncates every Taylor expansion at first order, elementary arithmetic and smooth primitives obey f(a + bε) = f(a) + f′(a)bε, and composition automatically executes the chain rule (our own). For scalar outputs of many variables, reverse-mode adjoint sweeps apply the transposed chain rule in O(1) times forward cost (our own).

**Wikipedia:** [Dual number](https://en.wikipedia.org/wiki/Dual_number), [Automatic differentiation](https://en.wikipedia.org/wiki/Automatic_differentiation). It says: “Automatic differentiation enables the simultaneous computation of the numerical values of arbitrarily complex functions and their derivatives using only the function itself; no symbolic derivative is required.”

**Sources:**

- A. Griewank and A. Walther, Evaluating Derivatives, 2nd ed., SIAM (2008)

### Minimal-support B-splines give a local positive basis for splines

**Remember:** Cox–de Boor convex blends of lower-degree B-splines automatically give local support, positivity, and sum 1.

*True by definition.* Rank \#1524. MSC 65D07 (Numerical computation using splines), 65D17. arXiv math.NA, cs.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given nondecreasing knots t<sub>0</sub> ≤ t<sub>1</sub> ≤ …, the degree-0 B-spline B<sub>i,0</sub> is the indicator of \[t<sub>i</sub>, t<sub>i+1</sub>), and degree-p B-splines are defined recursively by B<sub>i,p</sub>(x) = ((x − t<sub>i</sub>)/(t<sub>i+p</sub> − t<sub>i</sub>))B<sub>i,p−1</sub>(x) + ((t<sub>i+p+1</sub> − x)/(t<sub>i+p+1</sub> − t<sub>i+1</sub>))B<sub>i+1,p−1</sub>(x).

**Problem.** Every B<sub>i,p</sub> is nonnegative, vanishes outside \[t<sub>i</sub>, t<sub>i+p+1</sub>), sums to 1 across i on the domain, and forms a basis of the entire spline space over those knots, yielding banded interpolation matrices.

**How the definition helps.** Induction on p preserves nonnegativity and grows support by one knot span per degree because both blend weights lie in \[0, 1\] on the active intervals (our own). Summing over i telescopes adjacent terms to show partition of unity, and minimal support keeps spline collocation matrices strictly banded (our own).

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “Any spline function of a specific degree can be uniquely expressed as a linear combination of B-splines of that degree over the same knots, a property that makes them versatile in mathematical modeling.”

**Sources:**

- C. de Boor, On calculating with B-splines, J. Approx. Theory 6 (1972) 50–62
- M. G. Cox, The numerical evaluation of B-splines, IMA J. Appl. Math. 10 (1972) 134–149

### Half-space Voronoi cells guarantee convexity and dualize Delaunay

**Remember:** Intersecting half-spaces closer to each site makes Voronoi cells convex and dual to Delaunay triangulations.

*True by definition.* Rank \#1244. MSC 65D18 (Numerical aspects of computer graphics, image analysis, and computational geometry), 52B55, 52C22. arXiv math.NA, cs.CG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Given finite sites p<sub>1</sub>, …, p<sub>n</sub> in ℝ<sup>d</sup>, the Voronoi cell V(p<sub>i</sub>) consists of all points x closer to p<sub>i</sub> than to any other site: V(p<sub>i</sub>) = ⋂<sub>j≠i</sub> {x : ‖x − p<sub>i</sub>‖ ≤ ‖x − p<sub>j</sub>‖}.

**Problem.** Every Voronoi cell is a convex polytope, and connecting sites whose cells share a facet yields the Delaunay triangulation directly.

**How the definition helps.** Each inequality ‖x − p<sub>i</sub>‖ ≤ ‖x − p<sub>j</sub>‖ defines a closed half-space bounded by the perpendicular bisector, so intersecting them makes every cell convex by definition (our own). A Voronoi vertex is equidistant from its adjacent sites with no nearer site, which is precisely the empty-circumcircle property of Delaunay (our own).

**Wikipedia:** [Voronoi diagram](https://en.wikipedia.org/wiki/Voronoi_diagram). It says: “For each seed there is a corresponding region, called a Voronoi cell comprising all points of the plane closer to that seed than to any other. The Voronoi diagram of a set of points is dual to that set's Delaunay triangulation.”

**Sources:**

- M. de Berg et al., Computational Geometry: Algorithms and Applications, 3rd ed., Springer (2008)

### Empty circumcircles maximize the smallest angle in a triangulation

**Remember:** Forbidding any site inside a triangle's circumcircle forces every diagonal flip to raise the smallest angle.

*True by definition.* Rank \#893. MSC 65D18 (Numerical aspects of computer graphics, image analysis, and computational geometry), 65N50. arXiv cs.CG, math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Delaunay triangulation of a planar point set (not all collinear) triangulates its convex hull so that the open circumcircle of every triangle contains no point of the set.

**Problem.** A Delaunay triangulation lexicographically maximizes the sorted vector of all triangle angles — in particular maximizing the minimum angle — across all triangulations of the point set.

**How the definition helps.** By the inscribed-angle theorem, whenever a quadrilateral's diagonal fails the empty-circumcircle test, flipping that diagonal strictly increases the minimum of the six angles in the two triangles (our own). Because finitely many triangulations exist, flipping locally illegal edges terminates at a Delaunay triangulation that avoids sliver triangles (our own).

**Wikipedia:** [Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation). It says: “This maximizes the size of the smallest angle in any of the triangles, and tends to avoid sliver triangles.”

**Sources:**

- B. Delaunay, Sur la sphère vide, Bull. Acad. Sci. URSS (1934) 793–800
- M. de Berg et al., Computational Geometry: Algorithms and Applications, 3rd ed., Springer (2008)

### Arithmetic–geometric mean iteration converges quadratically to π and K

**Remember:** Iterating (a + g)/2 and √(ag) preserves the elliptic integral identically while doubling digits every step.

*True by definition.* Rank \#1084. MSC 65D20 (Computation of special functions and constants, construction of tables), 33E05. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For positive reals a<sub>0</sub> ≥ g<sub>0</sub> &gt; 0, the arithmetic–geometric mean M(a<sub>0</sub>, g<sub>0</sub>) is the common limit of a<sub>n+1</sub> = (a<sub>n</sub> + g<sub>n</sub>)/2 and g<sub>n+1</sub> = √(a<sub>n</sub> g<sub>n</sub>).

**Problem.** The gap a<sub>n</sub> − g<sub>n</sub> shrinks quadratically (a<sub>n+1</sub> − g<sub>n+1</sub> ≤ (a<sub>n</sub> − g<sub>n</sub>)² / (8 g<sub>n+1</sub>)), and the Gauss–Legendre identity links M(1, √(1 − k²)) to complete elliptic integrals, computing π and elementary functions to n digits in O(M(n) log n) time.

**How the definition helps.** Writing a<sub>n+1</sub> − g<sub>n+1</sub> = (√a<sub>n</sub> − √g<sub>n</sub>)² / 2 squares the relative gap at every step, while Gauss's Landen substitution shows ∫<sub>0</sub><sup>π/2</sup> (a<sub>n</sub>² cos²θ + g<sub>n</sub>² sin²θ)<sup>-1/2</sup> dθ is strictly invariant across iterations (our own). Reaching the limit evaluates the integral instantly as π / (2 M(a<sub>0</sub>, g<sub>0</sub>)) (our own).

**Wikipedia:** [Arithmetic–geometric mean](https://en.wikipedia.org/wiki/Arithmetic%E2%80%93geometric_mean). It says: “The arithmetic–geometric mean is used in fast algorithms for exponential, trigonometric functions, and other special functions, as well as some mathematical constants, in particular, computing π.”

**Sources:**

- J. M. Borwein and P. B. Borwein, Pi and the AGM, Wiley (1987)

### Clenshaw–Curtis integrates Chebyshev nodes in O(n log n) via cosine FFT

**Remember:** Integrating the interpolant at cosine nodes x<sub>k</sub> = cos(kπ/n) computes nested quadrature weights in O(n log n) via DCT.

*True by definition.* Rank \#4659. MSC 65D30 (Numerical integration), 65D32, 41A55. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Clenshaw–Curtis quadrature approximates ∫<sub>−1</sub><sup>1</sup> f(x) dx by interpolating f at the Chebyshev extrema x<sub>k</sub> = cos(kπ/n) (k = 0, …, n) in the Chebyshev basis T<sub>j</sub> and integrating each T<sub>j</sub> exactly.

**Problem.** All n + 1 weights are positive and computable in O(n log n) flops via the discrete cosine transform, nodes nest cleanly when n doubles, and accuracy rivals Gaussian quadrature on smooth and analytic integrands.

**How the definition helps.** Substituting x = cos θ turns the Chebyshev expansion into a cosine series sampled on a uniform θ-grid, so the DCT yields all coefficients a<sub>j</sub> in O(n log n) and ∫<sub>−1</sub><sup>1</sup> T<sub>2k</sub>(x) dx = 2/(1 − 4k²) integrates them explicitly (our own). Rapid decay of Chebyshev coefficients explains why Clenshaw–Curtis matches Gauss despite half the polynomial degree (our own).

**Wikipedia:** [Clenshaw–Curtis quadrature](https://en.wikipedia.org/wiki/Clenshaw%E2%80%93Curtis_quadrature). It says: “Besides having fast-converging accuracy comparable to Gaussian quadrature rules, Clenshaw–Curtis quadrature naturally leads to nested quadrature rules (where different accuracy orders share points), which is important for both adaptive quadrature and multidimensional quadrature (cubature).”

**Sources:**

- L. N. Trefethen, Is Gauss Quadrature Better than Clenshaw–Curtis?, SIAM Rev. 50 (2008) 67–87

### The rank-2 fundamental matrix turns stereo matching into a linear equation

**Remember:** Encoding two-view epipolar geometry in a rank-2 3×3 matrix F collapses stereo correspondence to x′ᵀ F x = 0.

*True by definition.* Rank \#1069. MSC 65D19 (Computational issues in computer and robotic vision), 68T45. arXiv math.NA, cs.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In stereo vision, the fundamental matrix F is the 3×3 rank-2 matrix (defined up to scale) mapping homogeneous pixel coordinates x in one image to the epipolar line ℓ′ = F x in the second image on which its matching point x′ must lie.

**Problem.** Every pair of matching image points satisfies the bilinear epipolar constraint x′ᵀ F x = 0, allowing F to be recovered linearly from 8 point correspondences by SVD plus rank-2 projection.

**How the definition helps.** Coplanarity of the two camera centers and the 3D scene point forces x′ to lie on the line F x, yielding a single homogeneous linear equation in the 9 entries of F per match (our own). Enforcing det(F) = 0 via dropping the smallest singular value guarantees all epipolar lines meet at the epipole (our own).

**Wikipedia:** [Fundamental matrix (computer vision)](https://en.wikipedia.org/wiki/Fundamental_matrix_%28computer_vision%29), [Epipolar geometry](https://en.wikipedia.org/wiki/Epipolar_geometry). It says: “That means, for all pairs of corresponding points holds x′ᵀ F x = 0. Being of rank two and determined only up to scale, the fundamental matrix can be estimated given at least seven point correspondences.”

**Sources:**

- R. Hartley and A. Zisserman, Multiple View Geometry in Computer Vision, 2nd ed., Cambridge Univ. Press (2004)

### Signed distance fields encode boundaries with unit gradient everywhere

**Remember:** Encoding a shape by its signed boundary distance φ satisfies \|∇φ\| = 1, yielding unit normals and smooth merges.

*True by definition.* Rank \#4884. MSC 65D18 (Numerical aspects of computer graphics, image analysis, and computational geometry), 65D17. arXiv math.NA, cs.CG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The signed distance function (SDF) φ(x) of a domain Ω ⊂ ℝ<sup>d</sup> equals ±dist(x, ∂Ω), taking one sign inside Ω, zero on the boundary ∂Ω, and the opposite sign outside.

**Problem.** At every differentiable point, φ satisfies the eikonal equation \|∇φ(x)\| = 1 with ∇φ giving the exact outward unit normal and Δφ giving mean curvature on ∂Ω, while boolean unions and intersections reduce to pointwise min and max.

**How the definition helps.** By the triangle inequality φ is 1-Lipschitz, and moving along the shortest segment to ∂Ω changes φ at unit rate, fixing \|∇φ\| = 1 and aligning ∇φ perpendicular to ∂Ω (our own). Implicit zero-level representation lets evolving level-set surfaces split or merge without remeshing (our own).

**Wikipedia:** [Signed distance function](https://en.wikipedia.org/wiki/Signed_distance_function). It says: “The function has positive values at points x inside Ω, it decreases in value as x approaches the boundary of Ω where the signed distance function is zero, and it takes negative values outside of Ω.”

**Sources:**

- S. Osher and R. Fedkiw, Level Set Methods and Dynamic Implicit Surfaces, Springer (2003)

### Homogeneous pinhole coordinates turn 3D perspective into a 3×4 matrix

**Remember:** Lifting 3D points to homogeneous (X, Y, Z, 1)ᵀ turns nonlinear perspective division into a single 3×4 matrix P = K\[R \| t\].

*True by definition.* Rank \#6991. MSC 65D19 (Computational issues in computer and robotic vision), 65D18. arXiv math.NA, cs.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In the pinhole camera model, lifting world point X ∈ ℝ³ and image pixel x ∈ ℝ² to homogeneous vectors (X, 1)ᵀ ∈ ℙ³ and (x, 1)ᵀ ∈ ℙ² writes perspective projection as λ x̃ = P X̃, where P = K\[R \| t\] combines intrinsic calibration K with rigid pose \[R \| t\].

**Problem.** Nonlinear perspective division by depth Z becomes linear matrix multiplication in projective coordinates, letting camera calibration and triangulation be solved by direct linear least squares and RQ factorization.

**How the definition helps.** Dividing by the third homogeneous coordinate is deferred to projective equivalence λ x̃ \~ x̃, so rigid motion and focal scaling compose as ordinary matrix multiplication P = K\[R \| t\] (our own). RQ decomposition of the left 3×3 block of P then separates upper-triangular intrinsics K from rotation R uniquely (our own).

**Wikipedia:** [Pinhole camera model](https://en.wikipedia.org/wiki/Pinhole_camera_model). It says: “In computer vision and 3D computer graphics, the pinhole camera model describes the mathematical relationship between the coordinates of a point in three-dimensional space and its projection onto the image plane of an ideal pinhole camera, where the camera aperture is described as a point and no lenses are used to focus light.”

**Sources:**

- R. Hartley and A. Zisserman, Multiple View Geometry in Computer Vision, 2nd ed., Cambridge Univ. Press (2004)

### Squaring Lagrange basis polynomials makes Gaussian quadrature weights positive

**Remember:** Because ℓ<sub>i</sub>² has degree 2n − 2 &lt; 2n, exactness gives w<sub>i</sub> = ∫ w ℓ<sub>i</sub>² &gt; 0 for every Gaussian quadrature node.

*True by definition.* Rank \#4798. MSC 65D32 (Numerical quadrature and cubature formulas), 41A55. arXiv math.NA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In an n-node Gaussian rule for a positive weight function w on an interval, the weight of node i equals the integral of wℓᵢ². Here ℓᵢ is the polynomial of degree below n that is one at node i and zero at the other nodes.

**Problem.** Every Gaussian weight is positive for a positive weight function on an interval with the required finite moments.

**How the definition helps.** A positive weight function times a nonzero square has positive integral. Applied to ℓᵢ², the rule returns the weight of node i, since ℓᵢ² is one there and zero at the other nodes (our own). The rule is exact through degree 2n − 1 and ℓᵢ² has degree 2n − 2, so this value is the integral of wℓᵢ² (our own). Proving that exactness carries the work.

**Wikipedia:** [Gaussian quadrature](https://en.wikipedia.org/wiki/Gaussian_quadrature). It says: “Since both ω(x) and f(x) are non-negative functions, it follows that wᵢ &gt; 0.”

**Sources:** none listed.

### Adding x as an extra node makes interpolation error one Newton term

**Remember:** Defining f\[x<sub>0</sub>, …, x<sub>k</sub>\] as the interpolant's leading coefficient gives f(x) − p(x) = f\[x<sub>0</sub>, …, x<sub>n</sub>, x\]∏(x − x<sub>i</sub>).

*True by definition.* Rank \#9431. MSC 65D05 (Numerical interpolation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The divided difference of f at k distinct nodes is the coefficient of xᵏ⁻¹ in the polynomial of degree below k that interpolates f there.

**Problem.** Let p of degree below n interpolate f at n distinct nodes in an interval where f has n continuous derivatives. For each other point x of the interval, f(x) − p(x) equals f⁽ⁿ⁾(ξ)/n! times the product of x minus each node, for some ξ there.

**How the definition helps.** Let q interpolate f at the nodes and at x, so q − p has degree at most n and vanishes at the n nodes (our own). So q(t) − p(t) is the divided difference at all n + 1 points times the product of t minus each node (our own). At t = x this is f(x) − p(x), because q(x) = f(x). The mean value theorem for divided differences turns the coefficient into f⁽ⁿ⁾(ξ)/n! for some ξ between the outermost points.

**Wikipedia:** [Divided differences](https://en.wikipedia.org/wiki/Divided_differences). It says: “f\[x₀, …, xₙ\] = f⁽ⁿ⁾(ξ) ∕ n!”

**Sources:** none listed.

### Barycentric weights remove apparent poles and stabilize interpolation

**Remember:** Dividing ∑ f(t)w(t)/(x − t) by ∑ w(t)/(x − t) with w(t) = 1/ω′(t) cancels ω(x) and stays exact up to node limits.

*True by definition.* Rank \#4832. MSC 65D05 (Numerical interpolation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For distinct nodes, let ω(x) be the product of x − t over all nodes t, and give node t the weight w(t) = 1/ω′(t). The barycentric interpolant divides the sum of f(t)w(t)/(x − t) by the sum of w(t)/(x − t).

**Problem.** Away from the nodes, the barycentric interpolant equals the Lagrange interpolating polynomial. At a node its limit equals the prescribed value there.

**How the definition helps.** Each term ω(x)w(t)/(x − t) is the Lagrange basis polynomial of t, equal to one at t and zero at the other nodes (our own). Multiplying both sums by ω therefore gives the Lagrange polynomial on top and the sum of the basis polynomials below. That sum is one, by uniqueness of interpolation. So the barycentric interpolant is the Lagrange polynomial away from the nodes, and continuity gives the stated limits.

**Wikipedia:** [Lagrange polynomial](https://en.wikipedia.org/wiki/Lagrange_polynomial). It says: “This is called the second form or true form of the barycentric interpolation formula.”

**Sources:**

- [Jean-Paul Berrut and Lloyd N. Trefethen, Barycentric Lagrange Interpolation (2004)](https://doi.org/10.1137/S0036144502417715)

### Clenshaw's backward recurrence sums any three-term series in O(n)

**Remember:** Running the adjoint of a 3-term orthogonal recurrence backward collapses ∑ c<sub>k</sub> φ<sub>k</sub>(x) into one O(n) Horner-like loop.

*True by definition.* Rank \#7002. MSC 65D15 (Algorithms for approximation of functions), 65D20, 33F05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given functions satisfying φ<sub>k+1</sub>(x) = α<sub>k</sub>(x) φ<sub>k</sub>(x) + β<sub>k</sub>(x) φ<sub>k−1</sub>(x), Clenshaw's algorithm evaluates S(x) = ∑<sub>k=0</sub><sup>n</sup> c<sub>k</sub> φ<sub>k</sub>(x) by running b<sub>k</sub> = c<sub>k</sub> + α<sub>k</sub>(x) b<sub>k+1</sub> + β<sub>k+1</sub>(x) b<sub>k+2</sub> downward from b<sub>n+1</sub> = b<sub>n+2</sub> = 0.

**Problem.** Clenshaw summation evaluates any degree-n Chebyshev or orthogonal-polynomial expansion in O(n) flops without explicitly forming the basis polynomials φ<sub>k</sub>(x), generalizing Horner's rule stably.

**How the definition helps.** Substituting c<sub>k</sub> = b<sub>k</sub> − α<sub>k</sub> b<sub>k+1</sub> − β<sub>k+1</sub> b<sub>k+2</sub> into ∑ c<sub>k</sub> φ<sub>k</sub>(x) telescopes every term with k ≥ 2 via the three-term recurrence, leaving only b<sub>0</sub> φ<sub>0</sub>(x) + b<sub>1</sub>(φ<sub>1</sub>(x) − α<sub>0</sub> φ<sub>0</sub>(x)) (our own). Stability depends on running the recurrence in the contracting direction (our own).

**Wikipedia:** [Clenshaw algorithm](https://en.wikipedia.org/wiki/Clenshaw_algorithm). It says: “It is a generalization of Horner's method for evaluating a linear combination of monomials. It generalizes to more than just Chebyshev polynomials; it applies to any class of functions that can be defined by a three-term recurrence relation.”

**Sources:**

- C. W. Clenshaw, A note on the summation of Chebyshev series, Math. Tables Aids Comput. 9 (1955) 118–120

### Zero endpoint curvature makes natural cubic splines minimize bending

**Remember:** Setting s″(a) = s″(b) = 0 kills boundary terms in integration by parts, so natural cubic splines minimize ∫(g″)².

*True by definition.* Rank \#2820. MSC 65D07 (Numerical computation using splines), 41A15, 97N50. arXiv math.NA, math.HO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A natural cubic spline interpolating data at knots a = x<sub>0</sub> &lt; … &lt; x<sub>n</sub> = b is a C² piecewise cubic polynomial satisfying the natural boundary conditions s″(a) = s″(b) = 0.

**Problem.** Among all twice-differentiable functions g interpolating the same data on \[a, b\], the natural cubic spline s uniquely minimizes the total squared curvature ∫<sub>a</sub><sup>b</sup> g″(x)² dx (Holladay's theorem).

**How the definition helps.** Write g = s + h with h(x<sub>i</sub>) = 0 at every knot; expanding ∫(s″ + h″)² leaves the cross term 2∫ s″ h″ (our own). Integrating by parts once gives \[s″ h′\]<sub>a</sub><sup>b</sup> − ∫ s‴ h′: the endpoint term vanishes because s″(a) = s″(b) = 0, and on each subinterval s‴ is constant so ∫ s‴ h′ = s‴\[h\]<sub>x<sub>i</sub></sub><sup>x<sub>i+1</sub></sup> = 0, leaving ∫ g″² = ∫ s″² + ∫ h″² ≥ ∫ s″² (our own).

**Wikipedia:** [Spline interpolation](https://en.wikipedia.org/wiki/Spline_interpolation), [Spline (mathematics)](https://en.wikipedia.org/wiki/Spline_%28mathematics%29). It says: “In addition to the three conditions above, a natural cubic spline has the condition that q′′<sub>1</sub>(x<sub>0</sub>)=q′′<sub>n</sub>(x<sub>n</sub>)=0.”

**Sources:**

- J. C. Holladay, A smoothest curve approximation, Math. Tables Aids Comput. 11 (1957) 233–243
- C. de Boor, A Practical Guide to Splines, rev. ed., Springer (2001)

### Counting derivative data as repeated zeros makes Hermite interpolation unique

**Remember:** Prescribing value and m − 1 derivatives at each node makes any difference vanish to multiplicity m, forcing uniqueness.

*True by definition.* Rank \#5476. MSC 65D05 (Numerical interpolation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Hermite interpolation prescribes, at a node of multiplicity m, the value and the first m − 1 derivatives of a polynomial, which is m conditions. With N conditions in total, the Hermite interpolating polynomial must have degree less than N.

**Problem.** Any such derivative data at distinct real nodes determine exactly one Hermite interpolating polynomial.

**How the definition helps.** Two interpolants agree in value and in the first m − 1 derivatives at each node, so their difference has a zero of multiplicity m there. The difference has degree below N but N zeros counted with multiplicity, so it is zero (our own). The linear map from coefficients to data is therefore injective, and since both spaces have dimension N it is also onto.

**Wikipedia:** [Hermite interpolation](https://en.wikipedia.org/wiki/Hermite_interpolation). It says: “A theorem, commonly known as the Hermite interpolation theorem, asserts the existence and uniqueness of the resulting polynomial.”

**Sources:** none listed.

### Divided differences as leading coefficients are symmetric in the nodes

**Remember:** Defining f\[x<sub>0</sub>, …, x<sub>n</sub>\] as the x<sup>n</sup> coefficient of the unique interpolant makes permutation symmetry immediate.

*True by definition. Confidence: medium.* Rank \#3373. MSC 65D05 (Numerical interpolation), 41A05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Given n+1 distinct nodes x₀, …, xₙ, interpolate the data by the unique polynomial of degree at most n. Its coefficient of xⁿ defines the divided difference f\[x₀, …, xₙ\], including when that coefficient vanishes.

**Problem.** f\[x₀, …, xₙ\] does not change when the nodes are permuted.

**How the definition helps.** The interpolating polynomial depends only on the set of data points, not on their order, so its leading coefficient does not either. From the recursive definition, symmetry needs an induction through the theorem that leading coefficients satisfy the recursion. This argument is our own.

**Wikipedia:** [Divided differences](https://en.wikipedia.org/wiki/Divided_differences). It says: “Divided differences are symmetric”

**Sources:** none listed.

### Local least-squares polynomials turn Savitzky–Golay into fixed convolution

**Remember:** Local degree-d least squares on uniform windows reduces smoothing to one fixed convolution preserving moments.

*True by definition.* Rank \#4619. MSC 65D10 (Numerical smoothing, curve fitting), 65D25. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Savitzky–Golay filter slides a symmetric window of 2m + 1 uniformly spaced samples across a signal, fits a degree-d polynomial by linear least squares inside each window, and outputs its central value (or derivative).

**Problem.** Because uniform spacing makes the local Vandermonde design matrix shift-invariant, the entire nonlinear-looking polynomial fit collapses to a single precomputed set of linear convolution weights that reproduce every degree ≤ d polynomial exactly.

**How the definition helps.** Shift-invariance makes the least-squares pseudoinverse (AᵀA)⁻¹Aᵀ identical at every window, so evaluating the fitted polynomial at the center reads off one fixed row of weights (our own). Every polynomial up to degree d is its own exact least-squares fit, preserving peak heights and moments far better than moving averages (our own).

**Wikipedia:** [Savitzky–Golay filter](https://en.wikipedia.org/wiki/Savitzky%E2%80%93Golay_filter). It says: “When the data points are equally spaced, an analytical solution to the least-squares equations can be found, in the form of a single set of "convolution coefficients" that can be applied to all data sub-sets, to give estimates of the smoothed signal, (or derivatives of the smoothed signal) at the central point of each sub-set.”

**Sources:**

- A. Savitzky and M. J. E. Golay, Smoothing and Differentiation of Data by Simplified Least Squares Procedures, Anal. Chem. 36 (1964) 1627–1639

### Homogeneous weights make rational Bézier curves projectively invariant

**Remember:** Lifting control points P<sub>i</sub> to (w<sub>i</sub> P<sub>i</sub>, w<sub>i</sub>) turns projective maps on rational Bézier curves into linear maps.

*True by definition.* Rank \#4125. MSC 65D17 (Computer-aided design (modeling of curves and surfaces)), 41A20. arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A rational Bézier curve has control points Pᵢ with weights wᵢ &gt; 0. Lift each to the weighted vector (wᵢPᵢ, wᵢ), and take the ordinary Bézier curve of these vectors, built by repeated linear interpolation. The rational curve divides the first coordinates by the last, wherever the last is nonzero.

**Problem.** Applying a projective change of coordinates to a rational Bézier curve is equivalent to applying its linear matrix to the weighted control vectors. The statement holds wherever the resulting last coordinate is nonzero.

**How the definition helps.** A matrix commutes with every linear interpolation step, so applying it to the lifted control vectors transforms the whole lifted curve (our own). A projective change of coordinates is exactly such a matrix action followed by division by the last coordinate.

**Wikipedia:** [De Casteljau's algorithm](https://en.wikipedia.org/wiki/De_Casteljau%27s_algorithm), [Bézier curve](https://en.wikipedia.org/wiki/B%C3%A9zier_curve). It says: “The numerator is a weighted Bernstein-form Bézier curve and the denominator is a weighted sum of Bernstein polynomials.”

**Sources:** none listed.

### Symmetric sampling makes the centered difference second order

**Remember:** Sampling f symmetrically at x ± h cancels the quadratic Taylor term, making \[f(x + h) − f(x − h)\]/(2h) O(h²).

*True by definition.* Rank \#6597. MSC 65D25 (Numerical differentiation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The centered difference quotient at x is \[f(x + h) − f(x − h)\]/(2h). It samples f equally far on both sides of x.

**Problem.** If f has three continuous derivatives near x, the centered difference quotient differs from f′(x) by at most a constant times h² for small h.

**How the definition helps.** The two samples lie equally far on both sides of x, so their quadratic Taylor terms are equal and cancel on subtraction. Taylor's theorem bounds the remaining error of each sample by a constant times \|h\|³ (our own). Dividing by 2h leaves an error bounded by a constant times h². A one-sided quotient generally keeps an error proportional to h.

**Wikipedia:** [Finite difference](https://en.wikipedia.org/wiki/Finite_difference). It says: “However, the central (also called centered) difference yields a more accurate approximation.”

**Sources:** none listed.

### De Casteljau's triangle reads off exact Bézier subdivisions

**Remember:** Stacking iterated (1 − s)P + sQ averages reads off exact Bézier control polygons for \[0, s\] and \[s, 1\].

*True by definition.* Rank \#6668. MSC 65D17 (Computer-aided design (modeling of curves and surfaces)). arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** De Casteljau's algorithm at parameter s replaces each adjacent pair P, Q of control points by (1−s)P + sQ, row after row. The de Casteljau triangle stacks these rows, with the control points on top. Subdivision uses its left edge, read downward, and its right edge, read upward, as two new control lists.

**Problem.** The new Bézier curves reproduce the original on \[0,s\] and \[s,1\], with each parameter rescaled to \[0,1\].

**How the definition helps.** The left edge points are values of the Bézier blossom at slots 0 and s, and the right edge points at slots s and 1 (our own). The blossom is the symmetric function, affine in each slot, whose diagonal is the curve (our own). Symmetry and affinity then make the left curve at t equal B(st) and the right curve equal B((1−t)s + t) (our own).

**Wikipedia:** [De Casteljau's algorithm](https://en.wikipedia.org/wiki/De_Casteljau%27s_algorithm). It says: “Note that the intermediate points that were constructed are in fact the control points for two new Bézier curves, both exactly coincident with the old one.”

**Sources:** none listed.

### Cauchy's boundary integral recovers interior values and all derivatives

**Remember:** Writing f<sup>(n)</sup>(z) = (n!/2πi) ∮ f(ζ)/(ζ − z)<sup>n+1</sup> dζ turns derivatives into exponential contour quadrature.

*True by definition.* Rank \#36. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 30E20. arXiv math.NA, math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a function f holomorphic on and inside a positively oriented simple closed contour γ, Cauchy's integral formula represents every interior value and derivative by f<sup>(n)</sup>(z) = (n! / 2πi) ∮\_γ f(ζ) / (ζ − z)<sup>n+1</sup> dζ.

**Problem.** Evaluating f on a circle around z lets the periodic trapezoidal rule (or FFT) compute Taylor coefficients and high derivatives to near-machine accuracy without numerical differentiation instability.

**How the definition helps.** Differentiating under the contour integral turns differentiation of f into elementary powers of (ζ − z)⁻¹, and on a circle ζ = z + r e<sup>iθ</sup> the integral is literally a Fourier coefficient computed in O(N log N) by FFT (our own). Choosing the contour radius r balances rounding error against proximity to singularities (our own).

**Wikipedia:** [Cauchy's integral formula](https://en.wikipedia.org/wiki/Cauchy%27s_integral_formula). It says: “It expresses the fact that a holomorphic function defined on a disk is completely determined by its values on the boundary of the disk, and it provides integral formulas for all derivatives of a holomorphic function.”

**Sources:**

- J. N. Lyness and C. B. Moler, Numerical Differentiation of Analytic Functions, SIAM J. Numer. Anal. 4 (1967) 202–210

### Pinning f(z<sub>0</sub>) = 0 and f′(z<sub>0</sub>) &gt; 0 makes the Riemann map unique

**Remember:** Pinning f(z<sub>0</sub>) = 0 and f′(z<sub>0</sub>) &gt; 0 kills disk Möbius symmetries, isolating a unique Riemann mapping target.

*Rules out counterexamples.* Rank \#1539. MSC 65E10 (Numerical methods in conformal mappings), 30C35. arXiv math.NA, math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a simply connected proper open subset U ⊊ ℂ and basepoint z<sub>0</sub> ∈ U, the normalized Riemann map is the biholomorphism f : U → 𝔻 satisfying f(z<sub>0</sub>) = 0 and f′(z<sub>0</sub>) &gt; 0.

**Problem.** The normalized Riemann map exists and is unique, giving numerical conformal-mapping algorithms a well-posed, isolated target solution.

**How the definition helps.** If f and g both map U onto 𝔻 with the same normalization, then g ∘ f⁻¹ is an automorphism of 𝔻 fixing 0 with positive derivative at 0, which the Schwarz lemma forces to be the identity (our own). Existence requires maximizing \|h′(z<sub>0</sub>)\| over injective holomorphic maps into 𝔻 via Montel's theorem (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “Henri Poincaré proved that the map f is unique up to rotation and recentering: if z<sub>0</sub> is an element of U and ϕ is an arbitrary angle, then there exists precisely one f as above such that f(z<sub>0</sub>) = 0 and such that the argument of the derivative of f at the point z<sub>0</sub> is equal to ϕ. This is an easy consequence of the Schwarz lemma.”

**Sources:**

- P. Henrici, Applied and Computational Complex Analysis, Vol. 3, Wiley (1986)

### Schwarz–Christoffel products map half-planes conformally onto polygons

**Remember:** Integrating ∏ (ζ − a<sub>k</sub>)<sup>α<sub>k</sub> − 1</sup> dζ turns by (1 − α<sub>k</sub>)π at each prevertex, mapping half-planes onto polygons.

*True by definition.* Rank \#2677. MSC 65E10 (Numerical methods in conformal mappings), 30C20. arXiv math.NA, math.CV. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Schwarz–Christoffel map is defined on the upper half-plane (or unit disk) by f(z) = A + C ∫<sup>z</sup> ∏<sub>k=1</sub><sup>n</sup> (ζ − a<sub>k</sub>)<sup>α<sub>k</sub> − 1</sup> dζ, where real prevertices a<sub>1</sub> &lt; … &lt; a<sub>n</sub> map to polygon vertices with interior angles α<sub>k</sub> π.

**Problem.** Every conformal bijection from the upper half-plane onto a bounded simple polygon has this explicit integral form, reducing polygonal conformal mapping to finding the n − 3 free prevertices a<sub>k</sub>.

**How the definition helps.** Along the real axis away from the a<sub>k</sub>, the argument of f′(x) is piecewise constant so segments map to straight edges; crossing a<sub>k</sub> shifts arg(x − a<sub>k</sub>) by −π, jumping arg f′ by (1 − α<sub>k</sub>)π to create the exact interior vertex angle α<sub>k</sub> π (our own). Solving the nonlinear parameter problem for the prevertices is the core numerical challenge (our own).

**Wikipedia:** [Schwarz–Christoffel mapping](https://en.wikipedia.org/wiki/Schwarz%E2%80%93Christoffel_mapping). It says: “In complex analysis, a Schwarz–Christoffel mapping is a conformal map of the upper half-plane or the complex unit disk onto the interior of a simple polygon. Such a map is guaranteed to exist by the Riemann mapping theorem (stated by Bernhard Riemann in 1851); the Schwarz–Christoffel formula provides an explicit construction.”

**Sources:**

- T. A. Driscoll and L. N. Trefethen, Schwarz–Christoffel Mapping, Cambridge Univ. Press (2002)

### Angle-preserving Jacobians equate 2D conformal maps with holomorphic maps

**Remember:** A positive-scalar-times-rotation Jacobian equals Cauchy–Riemann in 2D, preserving harmonic functions exactly.

*True by definition.* Rank \#916. MSC 65E10 (Numerical methods in conformal mappings), 30C20. arXiv math.NA, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth map f : U → V in ℝ² is orientation-preserving conformal if at every point its Jacobian matrix Df is a positive scalar multiple of a 2×2 rotation matrix.

**Problem.** In two dimensions, conformal maps coincide with holomorphic functions having f′ ≠ 0, and pullbacks by conformal maps preserve harmonic functions and Laplace's equation exactly.

**How the definition helps.** Writing Df = λ \[\[cos θ, −sin θ\], \[sin θ, cos θ\]\] enforces u<sub>x</sub> = v<sub>y</sub> and u<sub>y</sub> = −v<sub>x</sub> immediately, which are the Cauchy–Riemann equations; by the chain rule Δ(h ∘ f) = \|f′\|² (Δh) ∘ f vanishes whenever Δh = 0 (our own). This lets numerical solvers map complicated 2D domains onto a disk or rectangle before solving Laplace's PDE (our own).

**Wikipedia:** [Conformal map](https://en.wikipedia.org/wiki/Conformal_map). It says: “The transformation is conformal whenever the Jacobian at each point is a positive scalar times a rotation matrix (orthogonal with determinant one). … For mappings in two dimensions, the (orientation-preserving) conformal mappings are precisely the locally invertible complex analytic functions.”

**Sources:**

- L. V. Ahlfors, Complex Analysis, 3rd ed., McGraw-Hill (1979)

### Logarithmic-derivative integrals count zeros inside a contour

**Remember:** Integrating (1/2πi) ∮ f′/f dz counts zeros minus poles inside C, enabling numerical contour rootfinding.

*True by definition.* Rank \#5608. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 65H04. arXiv math.NA, math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a meromorphic function f with no zeros or poles on a simple closed positively oriented contour C, its logarithmic-derivative integral is N = (1/2πi) ∮<sub>C</sub> (f′(z)/f(z)) dz, the winding number of f(C) about 0.

**Problem.** The integral equals Z − P, the number of zeros minus poles of f inside C counted with multiplicity; higher moments (1/2πi) ∮<sub>C</sub> z<sup>k</sup> (f′/f) dz recover power sums of the enclosed roots.

**How the definition helps.** At a zero of order m, f′/f has a simple pole of residue +m, and at a pole of order k it has residue −k (our own). The residue theorem sums these residues directly, so numerical quadrature around C locates and counts roots without initial guesses (our own).

**Wikipedia:** [Argument principle](https://en.wikipedia.org/wiki/Argument_principle). It says: “In complex analysis, the argument principle (or Cauchy's argument principle) is a theorem relating the difference between the number of zeros and poles of a meromorphic function to a contour integral of the function's logarithmic derivative.”

**Sources:**

- L. M. Delves and J. N. Lyness, A numerical method for locating the zeros of an analytic function, Math. Comp. 21 (1967) 543–560

### Krylov energy minimization makes conjugate gradient residuals orthogonal

**Remember:** Minimizing ½xᵀAx − bᵀx over x<sub>0</sub> + K<sub>k</sub> forces r<sub>k</sub> ⊥ K<sub>k</sub>, making all conjugate gradient residuals orthogonal.

*True by definition.* Rank \#1585. MSC 65F10 (Iterative numerical methods for linear systems). arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let A be real symmetric positive definite, with energy F(x) = ½xᵀAx − bᵀx and starting residual r₀ = b − Ax₀. Step k of conjugate gradient minimizes F over x₀ plus the span of r₀, Ar₀, …, Aᵏ⁻¹r₀.

**Problem.** In exact arithmetic, the residuals b − Ax from distinct conjugate gradient steps are mutually perpendicular.

**How the definition helps.** At the minimum, the residual b − Ax is the negative gradient of F, so it is perpendicular to that whole span. Each earlier residual is r₀ minus A times an earlier correction, so it lies in the current span (our own). So the current residual is perpendicular to every earlier residual. Matching these minimizers with the usual conjugate gradient recurrence takes a separate proof.

**Wikipedia:** [Conjugate gradient method](https://en.wikipedia.org/wiki/Conjugate_gradient_method). It says: “proving the orthogonality of the residuals and conjugacy of the search directions”

**Sources:**

- [Magnus R. Hestenes and Eduard Stiefel, Methods of Conjugate Gradients for Solving Linear Systems (1952)](https://nvlpubs.nist.gov/nistpubs/jres/049/6/v49.n06.a08.pdf)

### Max-min singular values make the best rank-k error equal σ<sub>k+1</sub>

**Remember:** Any rank-k matrix kills a unit vector in every (k + 1)-subspace, forcing ‖M − B‖₂ ≥ σ<sub>k+1</sub> (Eckart–Young).

*True by definition. Confidence: medium.* Rank \#1853. MSC 65F55 (Numerical methods for low-rank matrix approximation; matrix compression), 15A18. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix an n × n matrix M and 1 ≤ k ≤ n, and use the Euclidean norm. The kth singular value σₖ is the largest s such that some k-dimensional subspace has ‖Mx‖ ≥ s for all its unit vectors x.

**Problem.** For 0 ≤ k &lt; n, the smallest Euclidean operator-norm distance from M to a matrix of rank at most k is σₖ₊₁.

**How the definition helps.** A matrix B of rank at most k kills a unit vector in every (k + 1)-dimensional subspace, by a dimension count. Take S attaining σₖ₊₁ and such a unit vector x in S; then ‖(M − B)x‖ = ‖Mx‖ ≥ σₖ₊₁. The truncated singular value decomposition attains the bound (our own argument). This max-min form agrees with the square roots of the eigenvalues of M\*M (our own).

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “The singular values {σₖ} of a square matrix M are the square roots of the eigenvalues of M\*M (equivalently MM\*).”

**Sources:**

- [Leon Mirsky, Symmetric gauge functions and unitarily invariant norms (1960).](https://doi.org/10.1093/qmath/11.1.50)

### Reduced QR decouples the fitted part from the least-squares residual

**Remember:** Factoring A = QR with orthonormal Q splits ‖Ax − b‖₂² into ‖Rx − Qᵀb‖₂² plus a constant, giving Rx = Qᵀb.

*True by definition.* Rank \#1242. MSC 65F20 (Numerical solutions to overdetermined systems, pseudoinverses). arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The reduced QR factorization of a real matrix A with independent columns writes A = QR. The columns of Q are perpendicular unit vectors that span the column space of A. The factor R is square, upper triangular and invertible.

**Problem.** The unique least squares solution minimizing ‖Ax − b‖₂ satisfies the triangular system Rx = Qᵀb.

**How the definition helps.** The vector Qᵀb holds the coordinates of the part of b that lies in the column space of A. The Pythagorean theorem splits ‖Ax − b‖₂² into ‖Rx − Qᵀb‖₂² plus the squared part of b perpendicular to the column space (our own). The second term does not depend on x. Since R is invertible, the first term reaches zero exactly when Rx = Qᵀb.

**Wikipedia:** [Numerical linear algebra](https://en.wikipedia.org/wiki/Numerical_linear_algebra). It says: “This upper triangular system can then be solved for x.”

**Sources:** none listed.

### Four algebraic identities fix the unique Moore–Penrose inverse

**Remember:** Requiring AA⁺A = A, A⁺AA⁺ = A⁺, and Hermitian AA⁺, A⁺A uniquely yields the minimum-norm least-squares inverse.

*True by definition.* Rank \#803. MSC 65F20 (Numerical solutions to overdetermined systems, pseudoinverses), 15A09, 47A52. arXiv math.NA, math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The Moore–Penrose pseudoinverse A⁺ of any complex m × n matrix A is the matrix satisfying AA⁺A = A, A⁺AA⁺ = A⁺, (AA⁺)\* = AA⁺, and (A⁺A)\* = A⁺A.

**Problem.** Every matrix A has a unique Moore–Penrose inverse A⁺, and x = A⁺b is the unique minimum-Euclidean-norm vector minimizing ‖Ax − b‖₂.

**How the definition helps.** The four identities force AA⁺ to be the orthogonal projection onto the range of A and A⁺A onto the row space, so any two pseudoinverses coincide by one line of algebra (our own). In the SVD A = UΣV\*, inverting nonzero singular values gives A⁺ = VΣ⁺U\* and immediately minimizes both residual and norm (our own).

**Wikipedia:** [Moore–Penrose inverse](https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse). It says: “A common use of the pseudoinverse is to compute a "best fit" (least squares) approximate solution to a system of linear equations that lacks an exact solution. Another use is to find the minimum (Euclidean) norm solution to a system of linear equations with multiple solutions.”

**Sources:**

- R. Penrose, A generalized inverse for matrices, Proc. Cambridge Philos. Soc. 51 (1955) 406–413
- G. H. Golub and C. F. Van Loan, Matrix Computations, 4th ed., Johns Hopkins Univ. Press (2013)

### Tikhonov regularization shifts singular values away from zero

**Remember:** Minimizing ‖Ax − b‖₂² + λ²‖x‖₂² replaces singular reciprocals 1/σ by σ/(σ² + λ²), curing ill-conditioning.

*Rules out counterexamples.* Rank \#2149. MSC 65F22 (Ill-posedness and regularization problems in numerical linear algebra), 65J20, 49N45. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given A, b, and regularization parameter λ &gt; 0, Tikhonov regularization replaces least squares with minimizing ‖Ax − b‖₂² + λ²‖x‖₂², whose normal equations are (AᵀA + λ²I)x = Aᵀb.

**Problem.** For every matrix A and λ &gt; 0, AᵀA + λ²I is strictly positive definite, so the regularized solution exists uniquely and damps noise along tiny singular values σ ≪ λ.

**How the definition helps.** Adding λ²I raises every eigenvalue of AᵀA from σ<sub>i</sub>² to σ<sub>i</sub>² + λ² ≥ λ² &gt; 0, guaranteeing invertibility even when A is rank-deficient (our own). In the SVD, each component is filtered by σ<sub>i</sub>/(σ<sub>i</sub>² + λ²), approaching 1/σ<sub>i</sub> for σ<sub>i</sub> ≫ λ and vanishing smoothly as σ<sub>i</sub> → 0 (our own).

**Wikipedia:** [Regularization (mathematics)](https://en.wikipedia.org/wiki/Regularization_%28mathematics%29), [Ridge regression](https://en.wikipedia.org/wiki/Ridge_regression). It says: “The regularization term, or penalty, imposes a cost on the optimization function to make the optimal solution unique.”

**Sources:**

- A. N. Tikhonov, Solution of incorrectly formulated problems and the regularization method, Dokl. Akad. Nauk SSSR 151 (1963) 501–504
- P. C. Hansen, Rank-Deficient and Discrete Ill-Posed Problems, SIAM (1998)

### Woodbury's identity turns rank-k inverse updates into a k×k solve

**Remember:** Woodbury writes (A + UCV)⁻¹ via a k×k solve on C⁻¹ + V A⁻¹ U instead of refactoring the full n×n matrix.

*True by definition.* Rank \#1829. MSC 65F05 (Direct numerical methods for linear systems and matrix inversion), 15A09. arXiv math.NA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For invertible A (n×n) and C (k×k) with conformable U (n×k) and V (k×n), the Sherman–Morrison–Woodbury identity expresses (A + U C V)⁻¹ = A⁻¹ − A⁻¹ U (C⁻¹ + V A⁻¹ U)⁻¹ V A⁻¹.

**Problem.** Solving linear systems after low-rank updates to an already factored matrix requires only k solves with A and inverting the small k×k matrix C⁻¹ + V A⁻¹ U.

**How the definition helps.** Multiplying A + U C V by the right-hand side cancels the U C V terms directly via (C⁻¹ + V A⁻¹ U)⁻¹ (C⁻¹ + V A⁻¹ U) = I — equivalently, eliminating the auxiliary variable y = C V x from the block system \[\[A, U\], \[V, −C⁻¹\]\] (our own). When A + UCV is much worse conditioned than A, care is needed against cancellation (our own).

**Wikipedia:** [Woodbury matrix identity](https://en.wikipedia.org/wiki/Woodbury_matrix_identity), [Sherman–Morrison formula](https://en.wikipedia.org/wiki/Sherman%E2%80%93Morrison_formula). It says: “The Woodbury matrix identity is (A + UCV)⁻¹ = A⁻¹ − A⁻¹ U (C⁻¹ + V A⁻¹ U)⁻¹ V A⁻¹, where A, U, C and V are conformable matrices.”

**Sources:**

- W. W. Hager, Updating the Inverse of a Matrix, SIAM Rev. 31 (1989) 221–239

### Upper Hessenberg form survives QR steps to cut work to O(n²)

**Remember:** Zeroing entries below the first subdiagonal is preserved by RQ = QᵀHQ, cutting each QR eigenvalue step to O(n²).

*True by definition.* Rank \#1977. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices). arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A square matrix H is upper Hessenberg if h<sub>ij</sub> = 0 whenever i &gt; j + 1. One QR iteration step factors H = QR with orthogonal Q and upper triangular R, then forms the similar matrix H<sub>1</sub> = RQ = QᵀHQ.

**Problem.** If H is upper Hessenberg, then H<sub>1</sub> = RQ is again upper Hessenberg (and symmetric tridiagonal if H is symmetric), reducing each QR iteration from O(n³) to O(n²) — or O(n) in the symmetric case.

**How the definition helps.** Because H has only one subdiagonal, n − 1 adjacent Givens rotations reduce H to upper triangular R, making Q upper Hessenberg as well (our own). Post-multiplying upper triangular R by upper Hessenberg Q preserves zeros below the first subdiagonal immediately (our own).

**Wikipedia:** [QR algorithm](https://en.wikipedia.org/wiki/QR_algorithm), [Hessenberg matrix](https://en.wikipedia.org/wiki/Hessenberg_matrix). It says: “Now multiply R by the Givens matrices G<sub>1</sub>ᵀ, G<sub>2</sub>ᵀ, ..., G<sub>n−1</sub>ᵀ on the right, where G<sub>i</sub>ᵀ instead acts on columns i and i+1. This produces the matrix RQ = R G<sub>1</sub>ᵀ G<sub>2</sub>ᵀ ⋯ G<sub>n−1</sub>ᵀ, which is again on Hessenberg form.”

**Sources:**

- J. G. F. Francis, The QR transformation: a unitary analogue to the LR transformation, Comput. J. 4 (1961) 265–271
- L. N. Trefethen and D. Bau III, Numerical Linear Algebra, SIAM (1997)

### Schur complements split block definiteness tests cleanly

**Remember:** Completing the block square replaces C by S = C − BᵀA⁻¹B, splitting positive definiteness into A &gt; 0 and S &gt; 0.

*True by definition.* Rank \#1153. MSC 65F05 (Direct numerical methods for linear systems and matrix inversion). arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Take a real symmetric block matrix with invertible upper left block A, upper right block B, and lower right block C. Its Schur complement S = C − BᵀA⁻¹B is what remains of the quadratic form after completing the square in the first block variable (our own).

**Problem.** The full matrix is positive definite exactly when A and its Schur complement are both positive definite.

**How the definition helps.** With u = x + A⁻¹By, the quadratic form becomes uᵀAu + yᵀSy (our own). The change from (x, y) to (u, y) is invertible, so the form is positive definite exactly when both A and S are.

**Wikipedia:** [Schur complement](https://en.wikipedia.org/wiki/Schur_complement). It says: “If A is invertible, then X is positive definite if and only if A and its complement X/A are both positive definite”

**Sources:**

- [Emilie V. Haynsworth, Determination of the inertia of a partitioned Hermitian matrix (1968)](https://doi.org/10.1016/0024-3795(68)90050-5)

### Lyapunov's matrix equation AX + XA\* + Q = 0 certifies Hurwitz stability

**Remember:** Solving A\*P + PA = −Q for Q ≻ 0 yields P ≻ 0 iff A is Hurwitz-stable, certifying decay via x\*Px.

*True by definition.* Rank \#2238. MSC 65F45 (Numerical methods for matrix equations), 93D05, 47N70. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The continuous-time Lyapunov equation for a square matrix A and Hermitian Q is A\* P + P A = −Q (or dual form A X + X A\* + Q = 0), a symmetric special case of Sylvester's equation.

**Problem.** For any Hermitian positive definite Q ≻ 0, A is Hurwitz-stable (all Re λ &lt; 0) if and only if the Lyapunov equation has a unique Hermitian positive definite solution P ≻ 0.

**How the definition helps.** When A is Hurwitz-stable, differentiating e<sup>tA\*</sup> Q e<sup>tA</sup> and integrating from 0 to ∞ yields the explicit positive definite solution P = ∫<sub>0</sub><sup>∞</sup> e<sup>tA\*</sup> Q e<sup>tA</sup> dt; conversely, if P ≻ 0 then V(x) = x\*Px has derivative −x\*Qx &lt; 0 along ẋ = Ax, forcing decay (our own). Numerically, Bartels–Stewart or Hammarling's Cholesky-factor algorithm solves directly for P's square root (our own).

**Wikipedia:** [Lyapunov equation](https://en.wikipedia.org/wiki/Lyapunov_equation). It says: “The Lyapunov equation, named after the Russian mathematician Aleksandr Lyapunov, is a matrix equation used in the stability analysis of linear dynamical systems.”

**Sources:**

- S. J. Hammarling, Numerical solution of the stable, non-negative definite Lyapunov equation, IMA J. Numer. Anal. 2 (1982) 303–323

### The singular-value ratio shows normal equations square κ(A)

**Remember:** Since κ(A) = σ<sub>max</sub>/σ<sub>min</sub> and AᵀA squares every singular value, forming normal equations squares κ(A) to κ(A)².

*True by definition.* Rank \#4058. MSC 65F35 (Numerical computation of matrix norms, conditioning, scaling), 65F20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Euclidean condition number κ(A) of a matrix A with independent columns is its largest singular value divided by its smallest. It is the ratio of the largest and smallest stretches that A gives to unit vectors.

**Problem.** For a real matrix A with independent columns, the normal-equation matrix AᵀA has condition number κ(A)².

**How the definition helps.** By the singular value decomposition, the singular values of AᵀA are the squares of those of A (our own). So the ratio of the extremes squares, giving κ(A)².

**Wikipedia:** [Condition number](https://en.wikipedia.org/wiki/Condition_number). It says: “κ(A) = σₘₐₓ(A) ∕ σₘᵢₙ(A),”

**Sources:** none listed.

### The matrix determinant lemma updates det(A + uvᵀ) in O(n²) via one dot product

**Remember:** Factoring det(A + uvᵀ) = det(A)(1 + vᵀ A⁻¹ u) updates determinants after rank-1 changes without refactoring A.

*True by definition.* Rank \#4525. MSC 65F40 (Numerical computation of determinants), 15A15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an invertible n×n matrix A and column vectors u, v ∈ ℝ<sup>n</sup>, the matrix determinant lemma writes det(A + u vᵀ) = (1 + vᵀ A⁻¹ u) det(A), generalizing to det(A + U C V) = det(C⁻¹ + V A⁻¹ U) det(C) det(A).

**Problem.** Updating the determinant of a factored matrix after a rank-1 modification costs one triangular solve A⁻¹ u and one dot product (O(n²)), instead of O(n³) refactoring.

**How the definition helps.** Factoring A + u vᵀ = A(I + (A⁻¹ u) vᵀ) reduces the determinant to det(I + w vᵀ); the rank-1 matrix w vᵀ has single nonzero eigenvalue vᵀ w, so det(I + w vᵀ) = 1 + vᵀ w immediately (our own). The same block-elimination factorization also proves the Sherman–Morrison–Woodbury inverse formula (our own).

**Wikipedia:** [Matrix determinant lemma](https://en.wikipedia.org/wiki/Matrix_determinant_lemma). It says: “In mathematics, in particular linear algebra, the matrix determinant lemma computes the determinant of the sum of an invertible matrix A and the dyadic product, u vᵀ, of a column vector u and a row vector vᵀ.”

**Sources:**

- G. H. Golub and C. F. Van Loan, Matrix Computations, 4th ed., Johns Hopkins Univ. Press (2013)

### Plane Givens rotations zero single entries while preserving sparsity

**Remember:** Rotating just coordinates (i, j) zeros one entry orthogonally while leaving all other rows and sparsity untouched.

*True by definition.* Rank \#5161. MSC 65F25 (Orthogonalization in numerical linear algebra), 65F50, 15B10. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Givens rotation G(i, j, θ) is the identity matrix modified in the 2×2 principal block (i, j) to a plane rotation \[\[c, s\], \[−s, c\]\] with c² + s² = 1, chosen so −s a + c b = 0.

**Problem.** Left-multiplying by G(i, j, θ) zeroes a single target entry orthogonally while touching only rows i and j, making QR factorization of banded, Hessenberg, and sparse matrices fast and backward stable.

**How the definition helps.** Setting r = √(a² + b²), c = a/r, s = b/r (or the overflow-safe scaled variant) satisfies c² + s² = 1 and −sa + cb = 0 directly, while acting as the identity on all other n − 2 coordinates (our own). Unlike Householder reflections that dense-mix entire columns, Givens rotations keep banded structure intact (our own).

**Wikipedia:** [Givens rotation](https://en.wikipedia.org/wiki/Givens_rotation). It says: “In numerical linear algebra, a Givens rotation is a rotation in the plane spanned by two coordinates axes.”

**Sources:**

- G. H. Golub and C. F. Van Loan, Matrix Computations, 4th ed., Johns Hopkins Univ. Press (2013)

### Sequential orthogonal projection builds an upper triangular QR factor

**Remember:** Orthogonalizing columns against prior spans writes each column in earlier basis vectors, making R upper triangular.

*True by definition.* Rank \#6510. MSC 65F25 (Orthogonalization in numerical linear algebra), 65F05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Gram–Schmidt takes linearly independent columns in order. From each it subtracts the orthogonal projection onto the span of the earlier columns, then divides the remainder by its length.

**Problem.** Every real matrix A with independent columns has a reduced factorization A = QR. The columns of Q are mutually perpendicular unit vectors, and R is upper triangular.

**How the definition helps.** Each original column is a combination of only the new unit vectors built so far. The coefficients of these combinations form R, with zeros below the diagonal (our own). Independence makes every remainder nonzero, so each division is possible.

**nLab:** [Gram-Schmidt process](https://ncatlab.org/nlab/show/Gram-Schmidt+process). It says: “The orthonormal basis u₀, u₁, … produced as output is defined recursively by a) subtracting the orthogonal projection to the closed subspace generated by all previous vectors and b) normalizing.”

**Sources:** none listed.

### Strict diagonal dominance keeps Gershgorin discs off zero

**Remember:** When \|a<sub>ii</sub>\| &gt; ∑<sub>j≠i</sub>\|a<sub>ij</sub>\|, every Gershgorin disc misses zero, so the matrix is automatically invertible.

*Rules out counterexamples.* Rank \#7821. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices), 65F05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square matrix is strictly row diagonally dominant if each diagonal entry has magnitude larger than the sum of the other magnitudes in its row.

**Problem.** Every strictly row diagonally dominant matrix is invertible.

**How the definition helps.** A Gershgorin disc is centered at a diagonal entry, with radius the sum of the other magnitudes in its row. Dominance makes every disc miss zero. The Gershgorin theorem puts every eigenvalue in one of these discs, so zero is not an eigenvalue. Weak dominance, which allows equality, is not enough: the two-by-two matrix with every entry one has eigenvalue zero (our own).

**nLab:** [Gershgorin circle theorem](https://ncatlab.org/nlab/show/Gershgorin+circle+theorem). It says: “each of its eigenvalues is contained in at least one Gershgorin disc”

**Sources:** none listed.

### Dividing by the prior pivot keeps Bareiss determinant elimination exact

**Remember:** Dividing each 2×2 elimination determinant by the previous pivot keeps Bareiss integer division exact.

*True by definition.* Rank \#7350. MSC 65F40 (Numerical computation of determinants), 65F05. arXiv math.NA, cs.SC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bareiss fraction-free elimination algorithm updates matrix entries over an integral domain by a<sub>ij</sub><sup>(k)</sup> = (a<sub>kk</sub><sup>(k−1)</sup> a<sub>ij</sub><sup>(k−1)</sup> − a<sub>ik</sub><sup>(k−1)</sup> a<sub>kj</sub><sup>(k−1)</sup>) / a<sub>k−1,k−1</sub><sup>(k−2)</sup>, with initial pivot a<sub>0,0</sub><sup>(−1)</sup> = 1.

**Problem.** Every division in Bareiss's update is guaranteed exact with zero remainder, each entry a<sub>ij</sub><sup>(k)</sup> equals a (k + 1)×(k + 1) minor of A, and the final entry a<sub>nn</sub><sup>(n−1)</sup> equals det(A) in O(n³) operations without rational blowup.

**How the definition helps.** Sylvester's determinant identity proves that the numerator is literally the prior pivot a<sub>k−1,k−1</sub><sup>(k−2)</sup> times the next (k + 1)×(k + 1) minor, so dividing out the prior pivot cancels redundant factors exactly (our own). This prevents exponential integer growth while computing exact determinants (our own).

**Wikipedia:** [Bareiss algorithm](https://en.wikipedia.org/wiki/Bareiss_algorithm). It says: “In mathematics, the Bareiss-Montante algorithm, named after Erwin Bareiss and René Montante, is an algorithm to calculate the determinant or the echelon form of a matrix with integer entries using only integer arithmetic; any divisions that are performed are guaranteed to be exact (there is no remainder).”

**Sources:**

- E. H. Bareiss, Sylvester's Identity and Multistep Integer-Preserving Gaussian Elimination, Math. Comp. 22 (1968) 565–578

### Relaxing toward coordinate minima explains the 0 &lt; ω &lt; 2 SOR interval

**Remember:** Stepping ω times to each coordinate minimum strictly decreases ½xᵀAx − bᵀx for SPD A iff 0 &lt; ω &lt; 2.

*Rules out counterexamples.* Rank \#7179. MSC 65F10 (Iterative numerical methods for linear systems). arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let A be symmetric positive definite and set F(x) = ½xᵀAx − bᵀx. Successive over-relaxation moves each coordinate in turn by ω times its displacement to the minimum of F along that coordinate.

**Problem.** For every symmetric positive definite A, successive over-relaxation converges from all starting vectors if 0 &lt; ω &lt; 2.

**How the definition helps.** Each move lands \|1 − ω\| times the old distance from the coordinate minimum, which is closer when 0 &lt; ω &lt; 2. So each changed coordinate strictly lowers F, and every sweep away from the solution changes some coordinate (our own). The sweep is linear in the error, so compactness of the sphere eᵀAe = 1 makes the decrease a uniform contraction. At ω = 2, the scalar equation x = 0 gives iterates that alternate in sign.

**Wikipedia:** [Successive over-relaxation](https://en.wikipedia.org/wiki/Successive_over-relaxation). It says: “proved that if A is symmetric and positive-definite then ρ(Lω) &lt; 1 for 0 &lt; ω &lt; 2.”

**Sources:** none listed.

### Matrix splitting A = M − N isolates the iterative error multiplier

**Remember:** Solving M x<sub>k+1</sub> = N x<sub>k</sub> + b multiplies each error by M⁻¹N, so convergence is equivalent to ρ(M⁻¹N) &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#6248. MSC 65F10 (Iterative numerical methods for linear systems). arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A stationary iteration for Ax = b uses the same splitting A = M − N at every step, with A and M invertible. From a guess x, the next guess y solves My = Nx + b.

**Problem.** The stationary iteration with splitting A = M − N converges from every starting vector exactly when every eigenvalue of M⁻¹N has magnitude below one.

**How the definition helps.** Subtracting the equation for the exact solution shows that each step multiplies the error by M⁻¹N (our own). So convergence from every starting vector means the powers of M⁻¹N tend to zero. The matrix-power theorem says this happens exactly when every eigenvalue of M⁻¹N has magnitude below one.

**Wikipedia:** [Iterative method](https://en.wikipedia.org/wiki/Iterative_method). It says: “Basic examples of stationary iterative methods use a splitting of the matrix A”

**Sources:** none listed.

### Isolating the diagonal exposes Jacobi contraction under diagonal dominance

**Remember:** Solving each row for its diagonal makes ‖D⁻¹(L + U)‖<sub>∞</sub> &lt; 1 under strict diagonal dominance, proving Jacobi convergence.

*Rules out counterexamples.* Rank \#6480. MSC 65F10 (Iterative numerical methods for linear systems). arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Jacobi iteration solves each row i of Ax = b for its diagonal variable, using the previous iterate for the other variables. A matrix is strictly row diagonally dominant if \|aᵢᵢ\| &gt; ∑ⱼ≠ᵢ \|aᵢⱼ\| for every row i.

**Problem.** For a strictly row diagonally dominant matrix, Jacobi iteration converges to the solution from every starting vector.

**How the definition helps.** Each new error entry combines old ones with coefficients −aᵢⱼ/aᵢᵢ, whose absolute values sum to less than one in each row by dominance (our own). So every new absolute error is at most q times the largest old one, with q &lt; 1 the largest row sum (our own). Iterating drives the error to zero. With rows (1,1,0), (0,1,1), (1,0,1), equality holds and an all-ones error alternates in sign.

**Wikipedia:** [Jacobi method](https://en.wikipedia.org/wiki/Jacobi_method). It says: “A sufficient (but not necessary) condition for the method to converge is that the matrix A is strictly or irreducibly diagonally dominant.”

**Sources:** none listed.

### Reverse Cuthill–McKee BFS ordering compresses sparse matrix bandwidth

**Remember:** BFS level numbering by ascending degree, then reversing, compresses sparse bandwidth and Gaussian fill-in.

*True by definition.* Rank \#7250. MSC 65F50 (Computational methods for sparse matrices). arXiv math.NA, cs.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cuthill–McKee algorithm relabels the vertices of a sparse symmetric matrix's adjacency graph via breadth-first search from a peripheral vertex, ordering neighbors at each level by increasing degree; Reverse Cuthill–McKee (RCM) reverses the resulting permutation.

**Problem.** Because adjacent vertices differ by at most one BFS level, RCM concentrates nonzeros near the diagonal and empirically reduces Gaussian-elimination profile fill-in to O(n b) storage.

**How the definition helps.** In any BFS level structure, edges only connect vertices within the same or adjacent levels, bounding bandwidth by the largest consecutive level sum, while reversing pushes higher-degree vertices later where fill-in is cheaper (our own). Finding an exact minimum-bandwidth ordering is NP-complete, making RCM the standard fast heuristic (our own).

**Wikipedia:** [Cuthill–McKee algorithm](https://en.wikipedia.org/wiki/Cuthill%E2%80%93McKee_algorithm). It says: “In numerical linear algebra, the Cuthill–McKee algorithm (CM), named after Elizabeth Cuthill and James McKee, is an algorithm to permute a sparse matrix that has a symmetric sparsity pattern into a band matrix form with a small bandwidth. The reverse Cuthill–McKee algorithm (RCM) due to Alan George and Joseph Liu is the same algorithm but with the resulting index numbers reversed.”

**Sources:**

- A. George and J. W. H. Liu, Computer Solution of Large Sparse Positive Definite Systems, Prentice-Hall (1981)

### Choosing the opposite sign prevents Householder cancellation

**Remember:** Reflecting x onto −sign(x<sub>1</sub>)‖x‖e<sub>1</sub> makes the first normal entry \|x<sub>1</sub>\| + ‖x‖, eliminating subtractive cancellation.

*Rules out counterexamples.* Rank \#7743. MSC 65F25 (Orthogonalization in numerical linear algebra), 65G50. arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a nonzero real vector x, the Householder normal is x minus a target on the first axis, either ‖x‖e₁ or −‖x‖e₁. The opposite-sign choice takes the target whose sign is opposite to that of x₁, and either target when x₁ = 0.

**Problem.** With the opposite-sign choice, the first coordinate of the Householder normal has absolute value \|x₁\| + ‖x‖, so forming it never subtracts nearly equal numbers.

**How the definition helps.** Subtracting a number of opposite sign adds absolute values, so no cancellation occurs. The same-sign target gives a zero normal for x = (1, 0), and rounds the first coordinate badly when the other coordinates are tiny (our own). When the normal is nonzero, either target gives a valid reflection, because both targets have length ‖x‖.

**Wikipedia:** [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation). It says: “in practice we want to avoid catastrophic cancellation”

**Sources:** none listed.

### Unit lower diagonals make nonsingular LU factorizations unique

**Remember:** Fixing L's diagonal to 1s removes diagonal rescaling freedom, so L<sub>1</sub>⁻¹ L<sub>2</sub> = U<sub>1</sub> U<sub>2</sub>⁻¹ forces both sides to be I.

*Rules out counterexamples.* Rank \#5439. MSC 65F05 (Direct numerical methods for linear systems and matrix inversion). arXiv math.NA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A unit LU factorization writes A = LU with U upper triangular and L lower triangular with every diagonal entry equal to one. The unit diagonal fixes how scale is shared between L and U.

**Problem.** If an invertible matrix has such an LU factorization, its factors are unique.

**How the definition helps.** From L₁U₁ = L₂U₂ we get L₂⁻¹L₁ = U₂U₁⁻¹, a lower triangular matrix with unit diagonal equal to an upper triangular one, so both are the identity (our own). Without the unit diagonal, I = I·I = (2I)(I/2) gives two factorizations.

**Wikipedia:** [LU decomposition](https://en.wikipedia.org/wiki/LU_decomposition). It says: “the LU factorization is also unique”

**Sources:** none listed.

### Nonzero leading principal minors certify LU without pivoting

**Remember:** Each Gaussian pivot is the ratio of consecutive leading principal minors, so nonzero minors let LU finish.

*Rules out counterexamples.* Rank \#8471. MSC 65F05 (Direct numerical methods for linear systems and matrix inversion). arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A leading principal minor of a square matrix is the determinant of a top-left square block. There is one for each block size, up to the whole matrix.

**Problem.** An invertible matrix admits triangular factorization A = LU without row exchanges exactly when every leading principal minor is nonzero.

**How the definition helps.** In elimination without row exchanges, the k-th leading principal minor is the product of the first k pivots (our own). So while the earlier minors are nonzero, each new pivot is the ratio of two successive minors, nonzero exactly when the new minor is (our own). Hence nonzero minors let elimination finish, and an invertible factorization forces every minor to be nonzero. The swapped identity, with rows (0,1) and (1,0), is invertible but has first pivot zero.

**Wikipedia:** [LU decomposition](https://en.wikipedia.org/wiki/LU_decomposition). It says: “it admits an LU (or LDU) factorization if and only if all its leading principal minors are nonzero”

**Sources:** none listed.

### Positive Cholesky diagonals eliminate sign ambiguity completely

**Remember:** Requiring L to have strictly positive diagonal entries kills sign flips and makes A = LLᵀ unique.

*Rules out counterexamples.* Rank \#4282. MSC 65F05 (Direct numerical methods for linear systems and matrix inversion). arXiv math.NA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Cholesky factor of a real symmetric positive definite A is the lower triangular L with A = LLᵀ and strictly positive diagonal entries. This picks the positive square root at each diagonal entry.

**Problem.** Whenever a real symmetric positive definite matrix has a Cholesky factor with positive diagonal, that factor is unique.

**How the definition helps.** If L₁ and L₂ both work, L₂⁻¹L₁ is lower triangular and orthogonal, hence diagonal with entries ±1 (our own). Positive diagonals force every entry to be +1, so L₁ = L₂. Without positivity, L and −L both work.

**Wikipedia:** [Cholesky decomposition](https://en.wikipedia.org/wiki/Cholesky_decomposition). It says: “the lower triangular matrix is unique if we impose the diagonal to be strictly positive.”

**Sources:**

- [André-Louis Cholesky, Sur la résolution numérique des systèmes d’équations linéaires (1910 manuscript, reproduced in La méthode de Cholesky)](https://numdam.org/articles/10.24033/rhm.30/)

### Measuring angles between lines makes power iteration converge

**Remember:** Tracking the sign-ignoring line of A<sup>k</sup> v removes sign flips and makes the eigenvector angle decay as \|λ<sub>2</sub>/λ<sub>1</sub>\|<sup>k</sup>.

*Makes the theorem clean to state or prove.* Rank \#3208. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices). arXiv math.NA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Power iteration repeatedly multiplies a starting vector by a matrix and normalizes the result. Its progress is measured between lines, not vectors: the angle between the line of the iterate and the line of the eigenvector, which ignores sign.

**Problem.** Let a real symmetric matrix have a simple nonzero eigenvalue larger in magnitude than every other, and start with a nonzero component along its eigenvector. Then the angle between the iterate’s line and that eigenvector’s line tends to zero.

**How the definition helps.** A negative dominant eigenvalue flips the iterate's sign at every step, and the line ignores this (our own). Expanding in eigenvectors leaves ratios of smaller eigenvalues to the dominant one, whose powers tend to zero (our own). For diag(−2, 1) starting at (1, 0), the normalized iterates alternate between (1, 0) and (−1, 0) (our own).

**Wikipedia:** [Power iteration](https://en.wikipedia.org/wiki/Power_iteration). It says: “the starting vector b₀ has a nonzero component in the direction of an eigenvector associated with the dominant eigenvalue”

**Sources:** none listed.

### Derivative relative condition numbers multiply cleanly on composites

**Remember:** Defining κ(f, x) = ‖Df(x)‖‖x‖/‖f(x)‖ turns the chain rule directly into κ(g ∘ f, x) ≤ κ(g, f(x)) κ(f, x).

*True by definition. Confidence: medium.* Rank \#5602. MSC 65F35 (Numerical computation of matrix norms, conditioning, scaling), 15A12. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The relative condition number κ(f,x) = ‖Df(x)‖‖x‖/‖f(x)‖ measures how much f magnifies a small relative change in x. It needs f differentiable at x, x and f(x) nonzero, and ‖Df(x)‖ the operator norm induced by the input and output norms.

**Problem.** Suppose f is differentiable at x and g at f(x), with x, f(x), and g(f(x)) nonzero. Then κ(g ∘ f,x) ≤ κ(g,f(x))κ(f,x).

**How the definition helps.** By the chain rule, the composite derivative is Dg(f(x))Df(x), whose norm is at most the product of the two derivative norms. Multiplying and dividing by ‖f(x)‖ splits this into κ(g,f(x)) times κ(f,x) (our own).

**Wikipedia:** [Condition number](https://en.wikipedia.org/wiki/Condition_number). It says: “the maximum ratio of the fractional change in f(x) to any fractional change in x”

**Sources:** none listed.

### Backward error and condition number factor total numerical error

**Remember:** Treating computed y\* as exact f(x + Δx) splits forward error into condition number κ times backward error η.

*True by definition.* Rank \#152. MSC 65G50 (Roundoff error), 65F35, 97N10. arXiv math.NA, math.HO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For nonzero x and f(x), the relative backward error η of a computed answer y\* is the infimum of ‖d‖/‖x‖ over input changes d with f(x + d) = y\*. The relative condition number κ is the limit superior, as d tends to zero, of relative output change over relative input change. An algorithm is backward stable if η is at most a small multiple of unit roundoff for every admissible input.

**Problem.** To first order, the relative error of the computed answer is at most the condition number times the relative backward error. So a backward stable algorithm is accurate on every well-conditioned problem.

**How the definition helps.** The backward error makes y\* the exact value f(x + d) for a small d, so the forward error is an output change caused by an input change. The definition of κ bounds the relative forward error by (κ + o(1))η as η tends to zero, for finite κ (our own argument). Backward stability makes η small.

**Wikipedia:** [Numerical stability](https://en.wikipedia.org/wiki/Numerical_stability), [Condition number](https://en.wikipedia.org/wiki/Condition_number). It says: “An algorithm is forward stable if its forward error divided by the condition number of the problem is small.”

**Sources:** none listed.

### Partial pivoting bounds multipliers by 1 to stabilize Gaussian elimination

**Remember:** Swapping the largest column entry into the pivot forces \|l<sub>ij</sub>\| ≤ 1, isolating LU error in the growth factor.

*Rules out counterexamples.* Rank \#2377. MSC 65G50 (Roundoff error), 65F05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Partial pivoting in Gaussian elimination permutes the current column's largest-magnitude entry at or below the diagonal into the pivot position before eliminating entries below it, producing PA = LU with \|l<sub>ij</sub>\| ≤ 1.

**Problem.** By Wilkinson's backward error theorem, PA = LU satisfies (A + ΔA)x̂ = b with ‖ΔA‖<sub>∞</sub> ≤ c<sub>n</sub> u ρ ‖A‖<sub>∞</sub>, where partial pivoting caps all multipliers at 1 and keeps the pivot growth factor ρ small in practice.

**How the definition helps.** Without pivoting, dividing by a tiny pivot ε creates O(1/ε) multipliers that blow up rounding errors in U; swapping the largest available entry forces every multiplier \|a<sub>ik</sub>/a<sub>kk</sub>\| ≤ 1 immediately (our own). Pathological matrices still allow ρ = 2<sup>n−1</sup>, though complete pivoting or random perturbations keep ρ tiny (our own).

**Wikipedia:** [Pivot element](https://en.wikipedia.org/wiki/Pivot_element). It says: “Pivoting may be followed by an interchange of rows or columns to bring the pivot to a fixed position and allow the algorithm to proceed successfully, and possibly to reduce round-off error.”

**Sources:**

- J. H. Wilkinson, Error analysis of direct methods of matrix inversion, J. ACM 8 (1961) 281–330

### Rounding to nearest halves the spacing bound to unit roundoff u

**Remember:** Defining unit roundoff u as half the gap above 1 bounds every normal rounding error by fl(x) = x(1 + δ), \|δ\| ≤ u.

*Makes the theorem clean to state or prove.* Rank \#7185. MSC 65G50 (Roundoff error). arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Rounding to nearest sends each real number to a nearest representable number. Unit roundoff u is half the gap between 1 and the next larger representable number.

**Problem.** Take a fixed-precision floating-point system of any base. Rounding a nonzero x in its normal finite range gives x(1 + δ) with \|δ\| ≤ u.

**How the definition helps.** Rounding to nearest bounds the absolute error by half the local gap. If B is the largest power of the base with B ≤ \|x\|, the gap near x is 2uB (our own proof). So the error is at most uB ≤ u\|x\|.

**Paper or page:** [Mechanizing Olver's Error Arithmetic](https://arxiv.org/abs/2510.13414v1). It says: “ρ(x) = x(1 + δ)    \|δ\| ≤ u,”

**Sources:** none listed.

### Single-rounding fused multiply-add eliminates intermediate product error

**Remember:** Evaluating fl(a·b + c) with one rounding eliminates product cancellation and recovers exact product error.

*True by definition.* Rank \#6123. MSC 65G30 (Interval and finite arithmetic), 65G50. arXiv math.NA, cs.AR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A fused multiply-add (FMA) instruction computes fma(a, b, c) = round(a·b + c) by evaluating the exact product a·b and adding c before performing a single rounding to floating-point format.

**Problem.** FMA prevents catastrophic cancellation when c ≈ −a·b and computes the exact floating-point rounding error of a product via p = fl(a·b), e = fma(a, b, −p) so a·b = p + e identically.

**How the definition helps.** Because a·b is held to full double precision inside the accumulator before subtracting p = fl(a·b), fma(a, b, −p) suffers no rounding at all and returns the exact residual bits of a·b (our own). This single instruction halves error bounds in dot products, Horner evaluation, and compensated arithmetic (our own).

**Wikipedia:** [Multiply–accumulate operation](https://en.wikipedia.org/wiki/Multiply%E2%80%93accumulate_operation). It says: “When done with floating-point numbers, it might be performed with two roundings (typical in many DSPs), or with a single rounding. When performed with a single rounding, it is called a fused multiply–add (FMA) or fused multiply–accumulate (FMAC).”

**Sources:**

- J.-M. Muller et al., Handbook of Floating-Point Arithmetic, 2nd ed., Birkhäuser (2018)

### Carrying lost low-order bits keeps Kahan summation error O(u)

**Remember:** Storing each addition's lost bits in a running compensation c keeps summation error bounded by (2u + O(nu²))∑\|x<sub>i</sub>\|.

*True by definition.* Rank \#5930. MSC 65G50 (Roundoff error), 65Y04, 97N20. arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Kahan compensated summation maintains a running sum s and compensation c: each step forms y = x<sub>k</sub> − c, updates t = fl(s + y), extracts the lost low-order bits c = fl((t − s) − y), and sets s = t.

**Problem.** Summing n floating-point numbers with Kahan summation has error at most (2u + O(nu²))∑\|x<sub>i</sub>\|, effectively independent of n while nu ≪ 1, instead of growing like nu ∑\|x<sub>i</sub>\|.

**How the definition helps.** The expression (t − s) − y isolates the rounding error of adding y into s, and subtracting c at the next step feeds those lost bits back into the sum (our own). Thus first-order errors cancel across steps, leaving only O(u) final error plus O(nu²) higher-order terms (our own).

**Wikipedia:** [Kahan summation algorithm](https://en.wikipedia.org/wiki/Kahan_summation_algorithm). It says: “This is done by keeping a separate running compensation (a variable to accumulate small errors), in effect extending the precision of the sum by the precision of the compensation variable.”

**Sources:**

- W. Kahan, Further remarks on reducing truncation errors, Comm. ACM 8 (1965) 40
- N. J. Higham, Accuracy and Stability of Numerical Algorithms, 2nd ed., SIAM (2002)

### Subnormal numbers make Sterbenz's exact subtraction hold everywhere

**Remember:** Filling the gap near zero with uniformly spaced subnormals ensures x − y is exact whenever y/2 ≤ x ≤ 2y.

*Rules out counterexamples.* Rank \#9019. MSC 65G30 (Interval and finite arithmetic), 65G50. arXiv math.NA, cs.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Gradual underflow fills the gap between zero and the smallest positive normal number with subnormal numbers. These use the lowest normal exponent and a significand below the normalized range. They are symmetric about zero and share the spacing of the normal numbers just above them.

**Problem.** Suppose finite floating-point numbers x and y share a format with gradual underflow and satisfy y/2 ≤ x ≤ 2y. Their difference is representable, so correctly rounded subtraction is exact.

**How the definition helps.** The difference x − y is a multiple of the spacing at the smaller operand’s exponent and is at most that operand, so it fits (our own argument). Subnormals keep that spacing down to zero. Without them, the two smallest positive normal numbers differ by one spacing, which flushes to zero.

**Wikipedia:** [Sterbenz lemma](https://en.wikipedia.org/wiki/Sterbenz_lemma). It says: “In floating-point number systems without subnormal numbers, such as CPUs in nonstandard flush-to-zero mode instead of the standard gradual underflow, the Sterbenz lemma does not apply.”

**Sources:**

- [P. H. Sterbenz, Floating-Point Computation, Prentice-Hall (1974), Theorem 4.3.1](https://archive.org/details/SterbenzFloatingPointComputation/page/n153/mode/2up)
- [J.-M. Muller et al., Handbook of Floating-Point Arithmetic, 2nd ed., Birkhäuser (2018), Lemma 4.1](https://doi.org/10.1007/978-3-319-76526-6)

### Bracket-safeguarded Brent steps pair bisection certainty with fast order

**Remember:** Safeguarding secant/quadratic steps inside a sign bracket with bisection fallback guarantees speed and convergence.

*Rules out counterexamples.* Rank \#5558. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Brent's method maintains a sign-change bracket \[a, b\] and proposes a step via inverse quadratic interpolation (or secant step), automatically replacing it with a bisection step whenever the proposal leaves the bracket or fails to shrink recent steps fast enough.

**Problem.** For any continuous function with f(a)f(b) &lt; 0, Brent's method is guaranteed to converge within at most O((log((b − a)/ε))²) steps and converges superlinearly (order ≈ 1.839) near simple smooth roots.

**How the definition helps.** Keeping the sign bracket invariant inherits bisection's global guarantee against divergence or cycling, while accepting safeguarded interpolation steps unlocks superlinear local speed automatically (our own). This hybrid design makes Brent's algorithm the standard black-box 1D rootfinder (our own).

**Wikipedia:** [Brent's method](https://en.wikipedia.org/wiki/Brent%27s_method). It says: “In numerical analysis, Brent's method is a hybrid root-finding algorithm combining the bisection method, the secant method and inverse quadratic interpolation. It has the reliability of bisection but it can be as quick as some of the less-reliable methods.”

**Sources:**

- R. P. Brent, Algorithms for Minimization without Derivatives, Prentice-Hall (1973)

### Coefficient sign changes bound positive real roots and fix their parity

**Remember:** Coefficient sign changes V(p) cap positive real roots at V(p) with even gap, powering fast real-root isolation.

*True by definition.* Rank \#3078. MSC 65H04 (Numerical computation of roots of polynomial equations), 26C10. arXiv math.NA, cs.SC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a real polynomial p(x) = ∑ a<sub>k</sub> x<sup>k</sup>, the sign-variation count V(p) is the number of sign changes in the sequence of nonzero coefficients (a<sub>n</sub>, …, a<sub>0</sub>) ordered by descending degree.

**Problem.** By Descartes's rule of signs, the number of positive real roots of p (counted with multiplicity) is at most V(p) and differs from V(p) by an even integer; when V(p) ≤ 1, the exact root count is V(p).

**How the definition helps.** Multiplying any polynomial by (x − r) with r &gt; 0 strictly increases sign variations by an odd integer (or induction via Rolle's theorem on p′), giving both the upper bound and parity in a few lines (our own). Composing with Möbius maps x ↦ (ax + b)/(x + 1) isolates all real roots in any interval rapidly (our own).

**Wikipedia:** [Descartes's rule of signs](https://en.wikipedia.org/wiki/Descartes%27s_rule_of_signs). It says: “The number of positive real roots is at most the number of sign changes in the sequence of the polynomial's coefficients (omitting zero coefficients), and the difference between the root count and the sign change count is always even. In particular, when the number of sign changes is zero or one, then there are exactly zero or one positive roots.”

**Sources:**

- G. E. Collins and A. G. Akritas, Polynomial Real Root Isolation Using Descarte's Rule of Signs, Proc. SYMSAC (1976) 272–275

### Chord slopes give the secant method golden-ratio superlinear order

**Remember:** Replacing f′(x<sub>n</sub>) by the secant slope makes errors obey \|e<sub>n+1</sub>\| ≈ C\|e<sub>n</sub>\|\|e<sub>n−1</sub>\|, yielding Fibonacci order φ ≈ 1.618.

*True by definition.* Rank \#2882. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The secant method eliminates derivatives from Newton's iteration by taking the x-intercept of the chord through the last two iterates: x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)(x<sub>n</sub> − x<sub>n−1</sub>)/(f(x<sub>n</sub>) − f(x<sub>n−1</sub>)).

**Problem.** Near a simple root of a C² function, the secant method converges with superlinear order φ = (1 + √5)/2 ≈ 1.618 using only one function evaluation per step (higher efficiency index than Newton when f′ costs as much as f).

**How the definition helps.** Divided-difference Taylor expansion yields e<sub>n+1</sub> ≈ (f″(r)/2f′(r)) e<sub>n</sub> e<sub>n−1</sub>, so taking logarithms gives the Fibonacci recurrence for exponents whose dominant root is the golden ratio φ (our own). Because √2 &lt; φ, two secant steps outpace one Newton step at equal evaluation cost (our own).

**Wikipedia:** [Secant method](https://en.wikipedia.org/wiki/Secant_method). It says: “In numerical analysis, the secant method is a root-finding algorithm that uses a succession of roots of secant lines to better approximate a root of a function f. The secant method can be thought of as a finite-difference approximation of Newton's method.”

**Sources:**

- J. F. Traub, Iterative Methods for the Solution of Equations, Prentice-Hall (1964)

### Companion block linearizations lift polynomial eigenproblems to linear pencils

**Remember:** Stacking \[x; λx; …; λ<sup>d−1</sup>x\] converts ∑<sub>k=0</sub><sup>d</sup> λ<sup>k</sup> A<sub>k</sub> x = 0 into a dn×dn linear pencil A − λB solvable by QZ.

*True by definition.* Rank \#8058. MSC 65H17 (Numerical solution of nonlinear eigenvalue and eigenvector problems), 65F15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a degree-d matrix polynomial P(λ) = ∑<sub>k=0</sub><sup>d</sup> λ<sup>k</sup> A<sub>k</sub>, a companion linearization is a dn×dn linear pencil L(λ) = X − λY (built from identity subdiagonal blocks and the coefficient matrices A<sub>k</sub>) that is unimodularly equivalent to diag(P(λ), I<sub>(d−1)n</sub>).

**Problem.** Every polynomial eigenvalue problem P(λ)x = 0 transforms into a generalized linear eigenvalue problem L(λ)v = 0 with the exact same finite eigenvalues and Jordan structure, directly solvable by QZ or Krylov eigensolvers.

**How the definition helps.** Introducing auxiliary blocks v<sub>k</sub> = λ<sup>k</sup> x turns higher powers of λ into shift relations v<sub>k+1</sub> = λ v<sub>k</sub> while the last block row enforces ∑ A<sub>k</sub> v<sub>k</sub> = 0 identically (our own). Choosing structured linearizations (such as symmetric or Chebyshev block pencils) preserves symmetry and improves backward stability (our own).

**Wikipedia:** [Polynomial matrix](https://en.wikipedia.org/wiki/Polynomial_matrix), [Companion matrix](https://en.wikipedia.org/wiki/Companion_matrix). It says: “A univariate polynomial matrix A of degree n is defined as: A(x) = ∑<sub>i=0</sub><sup>n</sup> A<sub>i</sub> x<sup>i</sup> = A<sub>0</sub> + A<sub>1</sub> x + A<sub>2</sub> x² + … + A<sub>n</sub> x<sup>n</sup>, where A<sub>i</sub> denotes a matrix of constant coefficients, and A<sub>n</sub> is non-zero.”

**Sources:**

- D. S. Mackey, N. Mackey, C. Mehl, and V. Mehrmann, Vector Spaces of Linearizations for Matrix Polynomials, SIAM J. Matrix Anal. Appl. 28 (2006) 971–1004

### A contraction factor bounds all remaining fixed-point error

**Remember:** If \|g(x) − g(y)\| ≤ q\|x − y\| with q &lt; 1, summing geometric steps bounds \|x<sub>n</sub> − x\*\| ≤ q\|x<sub>n</sub> − x<sub>n−1</sub>\|/(1 − q).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8485. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Call g a contraction with factor q, where 0 ≤ q &lt; 1, if it shrinks every distance by at least that factor. In symbols, \|g(x) − g(y)\| ≤ q\|x − y\| for all x and y.

**Problem.** Let g map a closed interval into itself with contraction factor q, and iterate xₙ₊₁ = g(xₙ) from any point there. For n ≥ 1, the distance from xₙ to the unique fixed point is at most q\|xₙ − xₙ₋₁\|/(1 − q).

**How the definition helps.** Each later step is at most q times the one before, so the steps after xₙ sum to at most q\|xₙ − xₙ₋₁\|/(1 − q) (our own argument). The contraction theorem says the iterates converge to the unique fixed point.

**Paper or page:** [Banach Fixed-Point Theorem](https://proofwiki.org/wiki/Banach_Fixed-Point_Theorem). It says: “Then there exists a unique fixed point of f.”

**Sources:** none listed.

### Measuring root sensitivity against vertical shifts exposes 1/\|f′(r)\|

**Remember:** Tracking the local inverse r(t) of f(x) = t yields the root condition number lim \|r(t) − r(0)\|/\|t\| = 1/\|f′(r)\| instantly.

*True by definition. Confidence: medium.* Rank \#7718. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Shift the graph of f vertically by t and follow the nearby root r(t) of f(x) = t, which is the local inverse of f at t. The absolute condition number for vertical shifts is the limit of \|r(t) − r(0)\|/\|t\| as t tends to zero.

**Problem.** If f is continuously differentiable near a real root r with f′(r) ≠ 0, the absolute condition number for vertical shifts is 1 ∕ \|f′(r)\|.

**How the definition helps.** Since r(t) is the local inverse of f at t, the limit is the magnitude of the inverse’s derivative (our own argument). The inverse function theorem gives 1/\|f′(r)\| because f′(r) ≠ 0. At a double root the roots of x² = t move by √t, so the ratio blows up.

**Wikipedia:** [Wilkinson's polynomial](https://en.wikipedia.org/wiki/Wilkinson%27s_polynomial). It says: “The problem is ill-conditioned when the polynomial has a multiple root.”

**Sources:** none listed.

### Matching curvature lifts Halley's method to cubic convergence

**Remember:** Applying Newton's step to f / √\|f′\| kills curvature error, lifting simple-root convergence from order 2 to 3.

*True by definition.* Rank \#8134. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Halley's method updates x<sub>n+1</sub> = x<sub>n</sub> − 2 f(x<sub>n</sub>) f′(x<sub>n</sub>) / (2 f′(x<sub>n</sub>)² − f(x<sub>n</sub>) f″(x<sub>n</sub>)), equivalently Newton's step applied to h(x) = f(x)/√\|f′(x)\| or the root of the \[1/1\] Padé approximant to f at x<sub>n</sub>.

**Problem.** At any simple root of a C³ function, Halley's method triples the number of accurate digits per iteration (order 3).

**How the definition helps.** Differentiating h = f / √\|f′\| shows h″(r) = 0 at a simple root r, so Newton's method on h has both g′(r) = 0 and g″(r) = 0, forcing e<sub>n+1</sub> = O(e<sub>n</sub>³) immediately (our own). Householder's general class extends this idea to order d + 1 via derivatives of 1/f (our own).

**Wikipedia:** [Halley's method](https://en.wikipedia.org/wiki/Halley%27s_method). It says: “Halley's method exactly finds the roots of a linear-over-linear Padé approximation to the function. … Like the latter, it iteratively produces a sequence of approximations to the root; their rate of convergence to the root is cubic.”

**Sources:**

- T. R. Scavo and J. B. Thoo, On the Geometry of Halley's Method, Amer. Math. Monthly 102 (1995) 417–426

### Dividing f by f′ restores quadratic Newton speed at multiple roots

**Remember:** Replacing f by f/f′ drops every root's multiplicity to one, restoring Newton's quadratic convergence.

*Rules out counterexamples.* Rank \#6530. MSC 65H05 (Numerical computation of solutions to single equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A root r of f has finite multiplicity m if f is (x − r)ᵐ times a smooth factor that is nonzero at r. The extended quotient of f is f/f′ near r, with the value zero at r.

**Problem.** Suppose the nonzero factor has three continuous derivatives near the root. From close enough starting points, Newton’s method on the extended quotient converges quadratically: each error is at most a constant times the previous error squared.

**How the definition helps.** Dividing by f′ lowers the multiplicity to one: the extended quotient is twice continuously differentiable with derivative 1/m at r (our own argument). The local Newton theorem for smooth simple roots then applies. For f(x) = x², plain Newton only halves the error.

**Wikipedia:** [Newton's method](https://en.wikipedia.org/wiki/Newton%27s_method). It says: “Applying Newton's method to find the root of g(x) recovers quadratic convergence in many cases”

**Sources:** none listed.

### Galerkin orthogonality projects operator equations onto finite subspaces

**Remember:** Forcing the residual Au<sub>n</sub> − f to be orthogonal to V<sub>n</sub> makes u<sub>n</sub> the exact energy-norm projection of u onto V<sub>n</sub>.

*True by definition.* Rank \#1273. MSC 65J10 (Numerical solutions to equations with linear operators), 65N30, 47A58. arXiv math.NA, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** To solve Au = f in a Hilbert space H, the Bubnov–Galerkin method selects an n-dimensional subspace V<sub>n</sub> ⊂ H and seeks u<sub>n</sub> ∈ V<sub>n</sub> satisfying ⟨Au<sub>n</sub> − f, v⟩ = 0 for all v ∈ V<sub>n</sub>.

**Problem.** When A is symmetric positive definite, Galerkin orthogonality ⟨A(u − u<sub>n</sub>), v⟩ = 0 makes u<sub>n</sub> the unique best approximation to u in the energy norm ‖w‖<sub>A</sub> = √⟨Aw, w⟩.

**How the definition helps.** By Pythagoras in the A-inner product, ‖u − v‖<sub>A</sub>² = ‖u − u<sub>n</sub>‖<sub>A</sub>² + ‖u<sub>n</sub> − v‖<sub>A</sub>² for every v ∈ V<sub>n</sub> because the cross term vanishes by definition of u<sub>n</sub> (our own). Convergence therefore reduces purely to approximation power of the subspaces V<sub>n</sub> (our own).

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “In mathematics, in the area of numerical analysis, Galerkin methods are a family of methods for converting a continuous operator problem, such as a differential equation, commonly in a weak formulation, to a discrete problem by applying linear constraints determined by finite sets of basis functions.”

**Sources:**

- A. Ern and J.-L. Guermond, Theory and Practice of Finite Elements, Springer (2004)

### Lifting ODEs to Picard's integral operator makes iteration a Banach contraction

**Remember:** Rewriting u̇ = f(t, u) as u = T(u) = u<sub>0</sub> + ∫ f(s, u(s)) ds turns Lipschitz dynamics into a contraction on C(\[0, T\]).

*True by definition.* Rank \#854. MSC 65J15 (Numerical solutions to equations with nonlinear operators), 47H10. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an initial value problem u̇ = f(t, u), u(0) = u<sub>0</sub> with L-Lipschitz f, the Picard operator on the Banach space C(\[0, T\]) is (Tu)(t) = u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> f(s, u(s)) ds, equipped with the Bielecki weighted norm ‖u‖<sub>w</sub> = sup<sub>t</sub> e<sup>-wt</sup> \|u(t)\| (w &gt; L).

**Problem.** T is a strict contraction with factor L/w &lt; 1 on the complete space (C(\[0, T\]), ‖·‖<sub>w</sub>), so Banach's fixed-point theorem delivers global existence, uniqueness, and geometric Picard iteration in one stroke.

**How the definition helps.** Converting the unbounded derivative into a bounded integral operator lets the weighted norm e<sup>-wt</sup> pull a factor 1/w out of ∫<sub>0</sub><sup>t</sup> e<sup>ws</sup> ds ≤ e<sup>wt</sup>/w, making ‖Tu − Tv‖<sub>w</sub> ≤ (L/w)‖u − v‖w immediately (our own). Iterating u{n+1} = T(u<sub>n</sub>) yields waveform relaxation methods in numerical analysis (our own).

**Wikipedia:** [Picard–Lindelöf theorem](https://en.wikipedia.org/wiki/Picard%E2%80%93Lindel%C3%B6f_theorem), [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem). It says: “In mathematics, the Banach fixed-point theorem (also known as the contraction mapping theorem or contractive mapping theorem or Banach–Caccioppoli theorem) is an important tool in the theory of metric spaces; it guarantees the existence and uniqueness of fixed points of certain self-maps of metric spaces and provides a constructive method to find those fixed points. It can be understood as an abstract formulation of Picard's method of successive approximations.”

**Sources:**

- E. Zeidler, Nonlinear Functional Analysis and its Applications I: Fixed-Point Theorems, Springer (1986)

### Hadamard's three axioms separate stable forward models from ill-posed inverses

**Remember:** Requiring existence, uniqueness, and continuity pinpoints why compact inverse operators fail without regularization.

*Rules out counterexamples.* Rank \#3921. MSC 65J20 (Numerical solutions of ill-posed problems in abstract spaces; regularization), 65J22, 47J06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A mathematical problem T(u) = y is well-posed in the sense of Hadamard if a solution u exists for all admissible data y, is unique, and depends continuously on y; violating any axiom makes it ill-posed.

**Problem.** Because every infinite-rank compact linear operator has singular values σ<sub>n</sub> → 0, its inverse T⁻¹ is unbounded and violates Hadamard's stability axiom, making naive numerical inversion explode under tiny data noise.

**How the definition helps.** Isolating continuous dependence as a distinct axiom separates solvable-in-theory equations from stably computable ones: a perturbation δ v<sub>n</sub> along a small singular vector amplifies by δ / σ<sub>n</sub> → ∞ (our own). Restoring stability therefore demands replacing T⁻¹ by a family of bounded regularized operators R\_α (our own).

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “In mathematics, the solution to a well-posed problem satisfies the following properties: It exists; It is unique; Its behavior changes continuously with the auxiliary conditions, such as initial or boundary values. These criteria were first introduced by Jacques Hadamard in 1902.”

**Sources:**

- H. W. Engl, M. Hanke, and A. Neubauer, Regularization of Inverse Problems, Kluwer (1996)

### Cyclic hyperplane projections make Kaczmarz converge row by row

**Remember:** Orthogonally projecting onto each row hyperplane a<sub>i</sub>ᵀ x = b<sub>i</sub> cuts squared error by Pythagoras every step.

*True by definition.* Rank \#7118. MSC 65J10 (Numerical solutions to equations with linear operators), 65F10. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a consistent linear system A x = b with nonzero rows a<sub>i</sub>ᵀ, Kaczmarz's method updates x<sub>k+1</sub> = x<sub>k</sub> + ((b<sub>i</sub> − a<sub>i</sub>ᵀ x<sub>k</sub>) / ‖a<sub>i</sub>‖₂²) a<sub>i</sub>, projecting orthogonally onto hyperplane H<sub>i</sub> = {x : a<sub>i</sub>ᵀ x = b<sub>i</sub>}.

**Problem.** Every step strictly decreases ‖x<sub>k</sub> − x\*‖₂² for every exact solution x\*, converging to the minimum-norm solution from x<sub>0</sub> = 0 without ever storing the whole matrix A at once.

**How the definition helps.** Because x<sub>k+1</sub> is the orthogonal projection of x<sub>k</sub> onto H<sub>i</sub> and x\* ∈ H<sub>i</sub>, the Pythagorean theorem gives ‖x<sub>k+1</sub> − x\*‖² = ‖x<sub>k</sub> − x\*‖² − ‖x<sub>k+1</sub> − x<sub>k</sub>‖² directly (our own). Choosing row i randomly proportional to ‖a<sub>i</sub>‖₂² (Strohmer–Vershynin) gives an explicit exponential convergence rate in expectation (our own).

**Wikipedia:** [Kaczmarz method](https://en.wikipedia.org/wiki/Kaczmarz_method). It says: “The Kaczmarz method is applicable to any linear system of equations, but its computational advantage relative to other methods depends on the system being sparse. … It can be obtained also by applying to the hyperplanes, described by the linear system, the method of successive projections onto convex sets (POCS).”

**Sources:**

- S. Kaczmarz, Angenäherte Auflösung von Systemen linearer Gleichungen, Bull. Int. Acad. Polon. Sci. Lett. A 35 (1937) 355–357

### Basic feasible solutions reduce linear programming to finite vertex pivots

**Remember:** Identifying polytope corners with invertible column bases lets the simplex method pivot finitely to the optimum.

*Makes the theorem clean to state or prove.* Rank \#845. MSC 65K05 (Numerical mathematical programming methods), 90C05, 97N60. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a linear program min cᵀx subject to Ax = b, x ≥ 0 with A ∈ ℝ<sup>m×n</sup> of full row rank, a basic feasible solution sets n − m nonbasic variables to zero and solves an invertible m × m basis submatrix for the remaining nonnegative variables.

**Problem.** If a linear program has a finite optimum, it is attained at a basic feasible solution, and the simplex algorithm walks along improving polytope edges to reach one in finitely many basis pivots (with an anti-cycling rule).

**How the definition helps.** Expressing the continuous feasible polytope through its finite set of algebraic basis vertices eliminates the interior entirely (our own framing). Each pivot swaps one entering and one leaving column using reduced costs, monotonically improving the objective until all reduced costs are nonnegative, which simultaneously exhibits a dual certificate of optimality.

**Wikipedia:** [Simplex algorithm](https://en.wikipedia.org/wiki/Simplex_algorithm). It says: “Simplices are not actually used in the method, but one interpretation of it is that it operates on simplicial cones, and these become proper simplices with an additional constraint. The simplicial cones in question are the corners (i.e., the neighborhoods of the vertices) of a geometric object called a polytope.”

**Sources:**

- George B. Dantzig, Linear Programming and Extensions (1963)

### Lipschitz gradients guarantee strict descent for fixed steps

**Remember:** Bounding ‖∇f(x) − ∇f(y)‖ ≤ L‖x − y‖ caps f by a quadratic, so step 1/L lowers f by at least ‖∇f‖²/(2L).

*Rules out counterexamples.* Rank \#247. MSC 65K10 (Numerical optimization and variational techniques), 90C30. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A differentiable function f on ℝ<sup>n</sup> is L-smooth if its gradient is L-Lipschitz: ‖∇f(x) − ∇f(y)‖ ≤ L‖x − y‖ for all x, y. Fixed-step gradient descent iterates x<sub>k+1</sub> = x<sub>k</sub> − η∇f(x<sub>k</sub>).

**Problem.** For any L-smooth f and step size 0 &lt; η ≤ 1/L, every gradient step satisfies f(x<sub>k+1</sub>) ≤ f(x<sub>k</sub>) − (η/2)‖∇f(x<sub>k</sub>)‖²; if f is also μ-strongly convex, error contracts geometrically at every step.

**How the definition helps.** Integrating the Lipschitz gradient bound gives the quadratic upper envelope f(y) ≤ f(x) + ∇f(x)ᵀ(y − x) + (L/2)‖y − x‖² (our own). Minimizing that upper quadratic over y gives the exact step y = x − (1/L)∇f(x) and guarantees descent of ‖∇f(x)‖²/(2L) without line search (our own).

**Wikipedia:** [Gradient descent](https://en.wikipedia.org/wiki/Gradient_descent). It says: “It is possible to guarantee the convergence to a local minimum under certain assumptions on the function f (for example, f convex and ∇f Lipschitz) and particular choices of η.”

**Sources:**

- Y. Nesterov, Introductory Lectures on Convex Optimization, Kluwer (2004)
- J. Nocedal and S. J. Wright, Numerical Optimization, 2nd ed., Springer (2006)

### Ratio-checked trust regions keep nonconvex quadratic models convergent

**Remember:** Confining each step to ‖p‖ ≤ Δ and adjusting Δ by actual-to-predicted reduction guarantees convergence.

*Rules out counterexamples.* Rank \#2040. MSC 65K10 (Numerical optimization and variational techniques), 90C30. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A trust-region method minimizes a local quadratic model m<sub>k</sub>(p) over the ball ‖p‖ ≤ Δ<sub>k</sub>, computes the ratio ρ<sub>k</sub> = (f(x<sub>k</sub>) − f(x<sub>k</sub> + p<sub>k</sub>)) / (m<sub>k</sub>(0) − m<sub>k</sub>(p<sub>k</sub>)), accepts the step when ρ<sub>k</sub> exceeds a threshold, and shrinks or expands Δ<sub>k</sub> according to ρ<sub>k</sub>.

**Problem.** Even when the Hessian is indefinite or singular, trust-region methods achieve global convergence to first- and second-order stationary points whenever steps beat the Cauchy decrease.

**How the definition helps.** Because the ball ‖p‖ ≤ Δ<sub>k</sub> is compact, the quadratic subproblem always has a minimizer, turning negative curvature into productive descent instead of an unbounded Newton step (our own explanation). Shrinking Δ<sub>k</sub> whenever ρ<sub>k</sub> is small forces Taylor's remainder to vanish faster than the Cauchy decrease, guaranteeing eventual acceptance and vanishing gradients.

**Wikipedia:** [Trust region](https://en.wikipedia.org/wiki/Trust_region). It says: “The fit is evaluated by comparing the ratio of expected improvement from the model approximation with the actual improvement observed in the objective function.”

**Sources:**

- Andrew R. Conn, Nicholas I. M. Gould, and Philippe L. Toint, Trust-Region Methods (2000)

### Wolfe line-search inequalities ensure descent and positive curvature

**Remember:** Armijo decrease rules out tiny gains while the curvature bound keeps steps long and BFGS matrices positive definite.

*Rules out counterexamples.* Rank \#5312. MSC 65K05 (Numerical mathematical programming methods), 90C30. arXiv math.OC, math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given a descent direction p<sub>k</sub> at x<sub>k</sub>, a step length α &gt; 0 satisfies the Wolfe conditions if f(x<sub>k</sub> + α p<sub>k</sub>) ≤ f(x<sub>k</sub>) + c<sub>1</sub> α p<sub>k</sub>ᵀ ∇f(x<sub>k</sub>) (Armijo sufficient decrease) and p<sub>k</sub>ᵀ ∇f(x<sub>k</sub> + α p<sub>k</sub>) ≥ c<sub>2</sub> p<sub>k</sub>ᵀ ∇f(x<sub>k</sub>) (curvature condition) for fixed 0 &lt; c<sub>1</sub> &lt; c<sub>2</sub> &lt; 1.

**Problem.** Inexact line searches satisfying the Wolfe conditions guarantee global convergence to stationary points under bounded angles and preserve positive definiteness of BFGS Hessian approximations.

**How the definition helps.** The two inequalities simultaneously rule out steps that are too long (which fail to decrease f) and steps that are too short (which stall before the slope flattens). Subtracting p<sub>k</sub>ᵀ ∇f(x<sub>k</sub>) from the curvature condition immediately yields s<sub>k</sub>ᵀ y<sub>k</sub> ≥ (c<sub>2</sub> − 1) α p<sub>k</sub>ᵀ ∇f(x<sub>k</sub>) &gt; 0, certifying positive-definite BFGS updates (our own algebra); Zoutendijk's theorem turns Armijo decrease into a summable gradient bound.

**Wikipedia:** [Wolfe conditions](https://en.wikipedia.org/wiki/Wolfe_conditions). It says: “The inexact line searches provide an efficient way of computing an acceptable step length α that reduces the objective function 'sufficiently', rather than minimizing the objective function over α∈ℝ+ exactly.”

**Sources:**

- Jorge Nocedal and Stephen J. Wright, Numerical Optimization (2nd ed., 2006)

### Levenberg–Marquardt damping regularizes rank-deficient Gauss–Newton steps

**Remember:** Solving (JᵀJ + λI)p = −Jᵀr keeps steps well-posed and smoothly bridges Gauss–Newton to steepest descent.

*True by definition.* Rank \#4173. MSC 65K10 (Numerical optimization and variational techniques), 65F20. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For nonlinear least squares min (1/2) ‖r(x)‖² with residual Jacobian J, the Levenberg–Marquardt step solves (JᵀJ + λI)p = −Jᵀr for a nonnegative damping parameter λ &gt; 0.

**Problem.** For every λ &gt; 0, the Levenberg–Marquardt step is uniquely defined and is a strict descent direction whenever Jᵀr ≠ 0, interpolating smoothly from fast Gauss–Newton steps (λ → 0) to cautious gradient descent (λ → ∞).

**How the definition helps.** Adding λI shifts every eigenvalue of the positive semidefinite matrix JᵀJ up by λ &gt; 0, guaranteeing invertibility and pᵀ(Jᵀr) = −pᵀ(JᵀJ + λI)p &lt; 0 even when J loses rank (our own proof). Equivalently, p minimizes the linearized residual inside a trust-region ball whose radius shrinks monotonically as λ grows.

**Wikipedia:** [Levenberg–Marquardt algorithm](https://en.wikipedia.org/wiki/Levenberg%E2%80%93Marquardt_algorithm). It says: “The LMA interpolates between the Gauss–Newton algorithm (GNA) and the method of gradient descent. The LMA is more robust than the GNA, which means that in many cases it finds a solution even if it starts very far off the final minimum.”

**Sources:**

- Jorge J. Moré, The Levenberg–Marquardt algorithm: implementation and theory (1978)

### The root condition makes consistent multistep methods converge

**Remember:** Requiring ρ(z) = ∑ α<sub>j</sub> z<sup>j</sup> to have all roots in \|z\| ≤ 1 (unit roots simple) is equivalent to multistep convergence.

*Makes the theorem clean to state or prove.* Rank \#1138. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65L06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a constant-step linear multistep method, let ρ(z) = ∑ⱼ αⱼzʲ, built from the coefficients αⱼ of yₙ₊ⱼ. The method is zero-stable when every root of ρ lies in the closed unit disk and every root on the unit circle is simple. This is called the root condition.

**Problem.** Consider a consistent linear multistep method with convergent starting values on a fixed finite interval and a Lipschitz right-hand side. Convergence for every such initial-value problem as the step size tends to zero is equivalent to zero-stability.

**How the definition helps.** The root condition keeps the homogeneous recurrence bounded, so starting and local errors cannot grow without limit as the step shrinks. The Dahlquist equivalence theorem turns this, with consistency, into convergence and back. The polynomial (z − 1)(z + 5) violates it, and starting errors then grow like 5ⁿ (our own example).

**Wikipedia:** [Linear multistep method](https://en.wikipedia.org/wiki/Linear_multistep_method). It says: “Then, the numerical solution converges to the exact solution as h → 0 if and only if the method is zero-stable. This result is known as the Dahlquist equivalence theorem”

**Sources:**

- [G. Dahlquist, Convergence and stability in the numerical integration of ordinary differential equations, Mathematica Scandinavica 4 (1956) 33–53](https://doi.org/10.7146/math.scand.a-10454)

### Backward differentiation formulas keep stiff multistep methods stable

**Remember:** Differentiating the past-value interpolant at t<sub>n+1</sub> builds implicit multistep methods stiffly stable up to order 6.

*True by definition.* Rank \#3871. MSC 65L04 (Numerical methods for stiff equations), 65L06, 37M05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** A k-step backward differentiation formula (BDF) interpolates the solution at t<sub>n+1−k</sub>, …, t<sub>n+1</sub> by a degree-k polynomial and enforces its derivative at the new endpoint t<sub>n+1</sub> to equal f(t<sub>n+1</sub>, y<sub>n+1</sub>).

**Problem.** BDF methods of orders k = 1, …, 6 are zero-stable, A(α)-stable with strong damping at infinity, and form the standard workhorse for stiff ODEs and DAEs, whereas BDF for k ≥ 7 loses zero-stability.

**How the definition helps.** Putting only a single slope term β<sub>k</sub> f(t<sub>n+1</sub>, y<sub>n+1</sub>) on the right-hand side sends the amplification factor to zero as hλ → −∞, giving strong stiff damping at every order k ≤ 6 (our own explanation). Checking the root condition of the generating polynomial ρ(ξ) = ∑<sub>j=1</sub><sup>k</sup> (1/j)(1 − ξ⁻¹)<sup>j</sup> immediately identifies the sharp zero-stability cutoff at k = 6.

**Wikipedia:** [Backward differentiation formula](https://en.wikipedia.org/wiki/Backward_differentiation_formula). It says: “They are linear multistep methods that, for a given function and time, approximate the derivative of that function using information from already computed time points, thereby increasing the accuracy of the approximation. These methods are especially used for the solution of stiff differential equations.”

**Sources:**

- Ernst Hairer and Gerhard Wanner, Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems (1996)

### Rayleigh–Ritz compression gives upper bounds with quadratic eigenvalue error

**Remember:** Stationarity of the Rayleigh quotient makes subspace eigenvalue errors O(ε²) from O(ε) eigenfunction error.

*True by definition.* Rank \#5868. MSC 65L15 (Numerical solution of eigenvalue problems involving ordinary differential equations), 65L60, 65F15. arXiv math.NA, math.SP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Rayleigh–Ritz method restricts a self-adjoint operator A to a finite-dimensional trial subspace V<sub>n</sub> and solves the compressed generalized eigenproblem A<sub>n</sub> c = μ M<sub>n</sub> c arising from stationarity of the Rayleigh quotient ⟨Au, u⟩ / ⟨u, u⟩.

**Problem.** Every Rayleigh–Ritz eigenvalue upper-bounds the corresponding exact eigenvalue (μ<sub>k</sub> ≥ λ<sub>k</sub>), and an O(ε) subspace approximation of the eigenfunction produces an O(ε²) accurate eigenvalue.

**How the definition helps.** By the Courant–Fischer min-max principle, minimizing over a subspace V<sub>n</sub> ⊂ V can only raise the infimum, giving guaranteed upper bounds (our own proof). Because the first variation of the Rayleigh quotient vanishes at any exact eigenfunction, the first-order perturbation term drops out and leaves error quadratic in the eigenfunction angle.

**Wikipedia:** [Rayleigh–Ritz method](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Ritz_method). It says: “In this method, an infinite-dimensional linear operator is approximated by a finite-dimensional compression, enabling the use of a numerical eigenvalue algorithm.”

**Sources:**

- Beresford N. Parlett, The Symmetric Eigenvalue Problem (1998)

### Diagonally dominant tridiagonal ODE stencils solve in O(N) without pivoting

**Remember:** Three-point ODE stencils are tridiagonal and diagonally dominant, so Thomas elimination runs stably in O(N).

*True by definition.* Rank \#4091. MSC 65L12 (Finite difference and finite volume methods for ordinary differential equations), 65F05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Discretizing a second-order two-point ODE BVP with three-point finite differences yields a tridiagonal system a<sub>i</sub> x<sub>i−1</sub> + b<sub>i</sub> x<sub>i</sub> + c<sub>i</sub> x<sub>i+1</sub> = d<sub>i</sub>, solved by Thomas's single forward elimination and backward substitution sweep.

**Problem.** Whenever the tridiagonal matrix is diagonally dominant (\|b<sub>i</sub>\| ≥ \|a<sub>i</sub>\| + \|c<sub>i</sub>\|, strict in at least one row) or symmetric positive definite, the Thomas algorithm needs no pivoting, preserves small multipliers \|m<sub>i</sub>\| ≤ 1, and runs in O(N) operations.

**How the definition helps.** Because only the subdiagonal entry beneath each pivot is nonzero, Gaussian elimination creates zero fill-in outside the three bands (our own proof). Diagonal dominance propagates inductively down the modified pivots b'<sub>i</sub>, preventing zero pivots and bounding element growth by a factor of 2.

**Wikipedia:** [Tridiagonal matrix algorithm](https://en.wikipedia.org/wiki/Tridiagonal_matrix_algorithm). It says: “For such systems, the solution can be obtained in O(n) operations instead of O(n3) required by Gaussian elimination.”

**Sources:**

- Nicholas J. Higham, Accuracy and Stability of Numerical Algorithms (2nd ed., 2002)

### A reciprocal multiplier makes backward Euler damp every decaying mode

**Remember:** Backward Euler evaluates the slope at the new step, giving multiplier 1/(1 − hλ) &lt; 1 on all decaying modes.

*True by definition.* Rank \#3048. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65L04. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Backward Euler takes the slope at the new end of each step. On y′ = λy with step size h, this gives v = u + hλv, so each step multiplies by 1/(1 − hλ).

**Problem.** Backward Euler is A-stable. For every complex λ with negative real part and every fixed step size h &gt; 0, its iterates tend to zero.

**How the definition helps.** When λ has negative real part, the real part of 1 − hλ exceeds one, so the multiplier has magnitude below one (our own proof). Repeated steps then shrink geometrically to zero. Forward Euler multiplies by 1 + hλ, whose magnitude can exceed one.

**Wikipedia:** [Backward Euler method](https://en.wikipedia.org/wiki/Backward_Euler_method). It says: “This includes the whole left half of the complex plane”

**Sources:** none listed.

### Butcher tableaus turn Runge–Kutta order and stability into matrix algebra

**Remember:** Arranging stage coefficients into (A, b, c) reduces consistency, stability R(z), and symplecticity to matrix formulas.

*Makes the theorem clean to state or prove.* Rank \#4578. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Butcher tableau displays an s-stage Runge–Kutta method by its s × s stage coupling matrix A, output weight vector bᵀ, and node vector c = A1.

**Problem.** Once encoded in (A, b, c), explicitness is strict lower triangularity of A, the linear stability function is R(z) = 1 + z bᵀ(I − zA)⁻¹ 1, and order conditions reduce to algebraic contractions of A, b, and c.

**How the definition helps.** Collecting all stage couplings into one matrix turns the coupled stage equations into a single block vector equation K = f(y 1 + h A K) (our own framing). On y' = λy this immediately solves to K = λ(I − zA)⁻¹ 1 y, yielding R(z) in one line and exposing structural properties like algebraic stability M = diag(b)A + Aᵀdiag(b) − bbᵀ ⪰ 0 directly.

**Wikipedia:** [List of Runge–Kutta methods](https://en.wikipedia.org/wiki/List_of_Runge%E2%80%93Kutta_methods). It says: “Each method listed on this page is defined by its Butcher tableau, which puts the coefficients of the method in a table as follows”

**Sources:**

- John C. Butcher, Numerical Methods for Ordinary Differential Equations (3rd ed., 2016)

### Embedded Runge–Kutta pairs share stages to estimate local error for free

**Remember:** Combining shared stages with two weight rows b and b\* gives orders p and p − 1 whose difference estimates error.

*True by definition.* Rank \#5202. MSC 65L05 (Numerical methods for initial value problems involving ordinary differential equations), 65L50, 65L06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** An embedded Runge–Kutta pair (such as Dormand–Prince RK45) uses one Butcher matrix A to compute two updates y<sub>n+1</sub> = y<sub>n</sub> + h ∑ b<sub>i</sub> k<sub>i</sub> and y\*<sub>n+1</sub> = y<sub>n</sub> + h ∑ b\*<sub>i</sub> k<sub>i</sub> of consecutive orders p and p − 1 from the same stage slopes k<sub>i</sub>.

**Problem.** The difference e<sub>n+1</sub> = h ∑ (b<sub>i</sub> − b\*<sub>i</sub>) k<sub>i</sub> asymptotically equals the leading local truncation error of the lower-order step at zero extra function evaluations, enabling automatic adaptive step-size control.

**How the definition helps.** Because both formulas expand the exact step y(t<sub>n</sub> + h) to orders h<sup>p+1</sup> and h<sup>p</sup> respectively, subtracting them cancels the true solution and leaves the leading O(h<sup>p</sup>) error term explicitly (our own proof). The FSAL (first same as last) design reuses the final stage of one step as the first stage of the next, reducing cost further.

**Wikipedia:** [Dormand–Prince method](https://en.wikipedia.org/wiki/Dormand%E2%80%93Prince_method). It says: “More specifically, it uses six function evaluations to calculate fourth- and fifth-order accurate solutions. The difference between these solutions is then taken to be the error of the (fourth-order) solution.”

**Sources:**

- J. R. Dormand and P. J. Prince, A family of embedded Runge–Kutta formulae (1980)

### Splitting local and global truncation errors separates consistency from stability

**Remember:** Measuring one-step error from exact data isolates consistency (τ<sub>n</sub> = o(h)) from how steps amplify past errors.

*Makes the theorem clean to state or prove.* Rank \#1899. MSC 65L70 (Error bounds for numerical methods for ordinary differential equations), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an ODE step y<sub>n</sub> = y<sub>n−1</sub> + h A(t<sub>n−1</sub>, y<sub>n−1</sub>, h, f), the local truncation error τ<sub>n</sub> is the residual incurred in one step starting from the exact solution y(t<sub>n−1</sub>), while the global truncation error is e<sub>n</sub> = y(t<sub>n</sub>) − y<sub>n</sub>.

**Problem.** A one-step method is consistent iff τ<sub>n</sub> = o(h) and has order p iff τ<sub>n</sub> = O(h<sup>p+1</sup>); paired with Lipschitz stability of the increment function A, consistency implies global convergence e<sub>n</sub> = O(h<sup>p</sup>).

**How the definition helps.** Starting the local error test from the exact trajectory removes accumulated drift, reducing consistency to a routine Taylor expansion of a single step (our own explanation). Subtracting the numerical and exact recurrences then isolates how stability propagates those local errors to global error.

**Wikipedia:** [Truncation error (numerical integration)](https://en.wikipedia.org/wiki/Truncation_error_%28numerical_integration%29). It says: “The local truncation error τn is the error that our increment function, A, causes during a single iteration, assuming perfect knowledge of the true solution at the previous iteration.”

**Sources:**

- Endre Süli and David F. Mayers, An Introduction to Numerical Analysis (2003)

### Large negative Jacobian divergence forces implicit steps on stiff ODEs

**Remember:** When trace(f'(u)) · T/d ≪ −1, explicit stability caps steps far below accuracy needs, requiring implicit solvers.

*Rules out counterexamples.* Rank \#4352. MSC 65L04 (Numerical methods for stiff equations), 65L20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An ODE initial value problem u' = f(u) on \[0, T\] in ℝ<sup>d</sup> is stiff when fast-decaying Jacobian modes make (T/d) trace(f'(u)) ≪ −1 (or equivalently when step size is dictated by stability rather than accuracy).

**Problem.** Explicit Runge–Kutta and multistep methods have bounded stability regions, so on stiff problems their step size h must remain O(1/\|λ<sub>max</sub>\|) even after fast transients have vanished, whereas A-stable implicit solvers step freely at the slow solution scale.

**How the definition helps.** Linearizing along the trajectory shows each eigenmode multiplies by R(hλ<sub>j</sub>); any polynomial stability function blows up for large negative hλ<sub>j</sub>, forcing tiny steps until \|hλ<sub>max</sub>\| fits inside the bounded stability region (our own explanation). Quantifying stiffness via the Jacobian trace/spectrum diagnoses immediately when implicit time stepping is required.

**Wikipedia:** [Stiff equation](https://en.wikipedia.org/wiki/Stiff_equation). It says: “The simplest mathematical characterization of a stiff equation is the necessary condition Td(divuf)(u)≪−1. Since (divuf)(u)=trace(graduf)(u)=tracef′(u), where f′(u)∈ℝd×d is the Jacobian matrix of f at the point u, the criterion above is easily evaluated and quantifies stiffness.”

**Sources:**

- Ernst Hairer and Gerhard Wanner, Solving Ordinary Differential Equations II (1996)

### Adaptive step-size control scales h by local error to match sharp transients

**Remember:** Rescaling h<sub>new</sub> = h (tol / err)<sup>1/(p+1)</sup> keeps local error near tolerance across wildly varying time scales.

*Makes the theorem clean to state or prove.* Rank \#4348. MSC 65L50 (Mesh generation, refinement, and adaptive methods for ordinary differential equations), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Adaptive step-size control estimates the local truncation error e<sub>n</sub> = O(h<sup>p+1</sup>) at each step, rejects steps exceeding a prescribed tolerance, and sets the next step size via h<sub>new</sub> = θ h (tol / ‖e<sub>n</sub>‖)<sup>1/(p+1)</sup> with safety factor θ &lt; 1.

**Problem.** On ODEs with localized rapid changes (such as close planetary encounters or relaxation spikes), adaptive stepping achieves uniform tolerance with orders of magnitude fewer evaluations than the worst-case fixed step.

**How the definition helps.** Since local error scales like C h<sup>p+1</sup>, inverting the power law predicts the largest step whose error stays beneath the target tolerance (our own derivation). Using PI feedback controllers further damps step-size chatter near stability boundaries.

**Wikipedia:** [Adaptive step size](https://en.wikipedia.org/wiki/Adaptive_step_size). It says: “In mathematics and numerical analysis, an adaptive step size is used in some methods for the numerical solution of ordinary differential equations (including the special case of numerical integration) in order to control the errors of the method and to ensure stability properties such as A-stability.”

**Sources:**

- Ernst Hairer, Syvert P. Nørsett, and Gerhard Wanner, Solving Ordinary Differential Equations I (1993)

### The implicit trapezoidal rule is the most accurate A-stable multistep method

**Remember:** Averaging slopes at t<sub>n</sub> and t<sub>n+1</sub> gives a time-symmetric A-stable rule with the smallest error constant.

*True by definition.* Rank \#4275. MSC 65L04 (Numerical methods for stiff equations), 65L06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The trapezoidal rule for y' = f(t, y) advances by y<sub>n+1</sub> = y<sub>n</sub> + (h/2)(f(t<sub>n</sub>, y<sub>n</sub>) + f(t<sub>n+1</sub>, y<sub>n+1</sub>)), equivalently the one-step implicit Adams–Moulton method and a two-stage Lobatto IIIA Runge–Kutta method.

**Problem.** The trapezoidal rule is second-order, time-reversible, and A-stable, and by Dahlquist's second barrier achieves the smallest possible error constant (1/12) among all A-stable linear multistep methods.

**How the definition helps.** Its stability function R(z) = (1 + z/2)/(1 − z/2) is the Cayley transform mapping the entire left half-plane strictly into the unit disk and the imaginary axis onto the unit circle (our own algebra). Time symmetry automatically cancels the odd-order O(h²) local error term to reach order 2.

**Wikipedia:** [Trapezoidal rule (differential equations)](https://en.wikipedia.org/wiki/Trapezoidal_rule_%28differential_equations%29). It says: “The trapezoidal rule is an implicit second-order method, which can be considered as both a Runge–Kutta method and a linear multistep method.”

**Sources:**

- Germund Dahlquist, A special stability problem for linear multistep methods (1963)

### The shooting method turns two-point ODE BVPs into initial-value root finding

**Remember:** Treating the unknown initial slope s as a root variable turns y'' = f(x, y, y'), y(a) = α, y(b) = β into F(s) = 0.

*Makes the theorem clean to state or prove.* Rank \#3689. MSC 65L10 (Numerical solution of boundary value problems involving ordinary differential equations), 65H10, 49M05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The shooting method solves a two-point boundary value problem on \[a, b\] by parametrizing the missing initial data at a with a vector s, integrating the resulting IVP to b, and solving the residual equation F(s) = B(y(b; s)) = 0.

**Problem.** Whenever the IVP flow map is smooth and nondegenerate, Newton's method on F(s) = 0 inherits quadratic convergence while letting high-order adaptive IVP solvers handle the differential equation.

**How the definition helps.** Fixing s converts a global boundary constraint into a standard initial-value problem whose endpoint residual is a finite-dimensional nonlinear function of s alone (our own explanation). Integrating the variational equation alongside the ODE supplies the exact Jacobian DF(s) for Newton steps.

**Wikipedia:** [Shooting method](https://en.wikipedia.org/wiki/Shooting_method). It says: “In numerical analysis, the shooting method is a method for solving a boundary value problem by reducing it to an initial value problem.”

**Sources:**

- Josef Stoer and Roland Bulirsch, Introduction to Numerical Analysis (3rd ed., 2002)

### Numerov's weighted stencil boosts second-order ODEs to order four

**Remember:** Averaging g(x)y with weights (1, 10, 1)/12 cancels the h⁴ term of y'' = −g(x)y on a 3-point stencil.

*True by definition.* Rank \#7513. MSC 65L12 (Finite difference and finite volume methods for ordinary differential equations), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a second-order ODE y'' = −g(x)y with no first derivative, Numerov's method couples three consecutive points via (y<sub>n+1</sub> − 2y<sub>n</sub> + y<sub>n−1</sub>)/h² = −(1/12)(g<sub>n+1</sub>y<sub>n+1</sub> + 10 g<sub>n</sub> y<sub>n</sub> + g<sub>n−1</sub>y<sub>n−1</sub>).

**Problem.** Numerov's three-point recurrence achieves fourth-order global accuracy (and O(h⁶) local truncation error) while remaining explicit to march and tridiagonal for boundary value problems.

**How the definition helps.** Expanding the centered second difference gives y'' + (h²/12)y'''' + O(h⁴); substituting y'''' = −(gy)'' and approximating (gy)'' by its own centered difference cancels the h² error term cleanly using only the same three nodes (our own derivation).

**Wikipedia:** [Numerov's method](https://en.wikipedia.org/wiki/Numerov%27s_method). It says: “Numerov's method (also called Cowell's method) is a numerical method to solve ordinary differential equations of second order in which the first-order term does not appear. It is a fourth-order linear multistep method.”

**Sources:**

- Ernst Hairer, Syvert P. Nørsett, and Gerhard Wanner, Solving Ordinary Differential Equations I (1993)

### Predictor–corrector PECE pairs keep implicit order without nonlinear solves

**Remember:** Seeding an order-p implicit corrector with an order-(p−1) explicit predictor hits order p in a single evaluation.

*True by definition.* Rank \#4662. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A PECE predictor–corrector method computes a provisional value y\*<sub>n+1</sub> by an explicit multistep predictor (such as Adams–Bashforth), evaluates f(t<sub>n+1</sub>, y\*<sub>n+1</sub>), applies one implicit corrector step (such as Adams–Moulton), and re-evaluates f.

**Problem.** When the predictor has order at least p − 1 and the corrector has order p, a single PECE step achieves full order p and yields Milne's local error estimate from y<sub>n+1</sub> − y\*<sub>n+1</sub> without iterating to convergence.

**How the definition helps.** Substituting an O(h<sup>p</sup>)-accurate predictor into h β<sub>k</sub> f(t<sub>n+1</sub>, y\*<sub>n+1</sub>) multiplies the predictor's error by an extra factor of h L, pushing the perturbation down to O(h<sup>p+1</sup>)—the exact local error level of the order-p corrector (our own proof). Thus one explicit pass inherits the corrector's accuracy and smaller error constant.

**Wikipedia:** [Predictor–corrector method](https://en.wikipedia.org/wiki/Predictor%E2%80%93corrector_method). It says: “The initial, "prediction" step, starts from a function fitted to the function-values and derivative-values at a preceding set of points to extrapolate ("anticipate") this function's value at a subsequent, new point.”

**Sources:**

- Ernst Hairer, Syvert P. Nørsett, and Gerhard Wanner, Solving Ordinary Differential Equations I (1993)

### Implicit midpoint evaluation preserves quadratic invariants exactly

**Remember:** Evaluating f at the step midpoint (u + v)/2 matches the exact quadratic increment identity, preserving invariants.

*True by definition.* Rank \#9272. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An implicit midpoint step of size h for y′ = f(t,y) moves from u to the v with v − u = h f(t + h/2, (u + v)/2). So the displacement is h times the field at the midpoint of the step.

**Problem.** Suppose a quadratic function of the state is constant along all solutions of a smooth differential equation. Every well-defined implicit midpoint step preserves that function exactly.

**How the definition helps.** A quadratic function changes along a step by its gradient at the midpoint dotted with the displacement, exactly (our own proof). The midpoint rule makes that displacement h times the field at the same midpoint. Invariance makes the gradient perpendicular to the field there, so the change is zero.

**Wikipedia:** [Midpoint method](https://en.wikipedia.org/wiki/Midpoint_method). It says: “the implicit method is the most simple collocation method, and, applied to Hamiltonian dynamics, a symplectic integrator.”

**Sources:**

- [G. J. Cooper, Stability of Runge-Kutta Methods for Trajectory Problems (1987)](https://doi.org/10.1093/imanum/7.1.1)

### Polynomial stability functions bar explicit Runge–Kutta A-stability

**Remember:** Every consistent explicit Runge–Kutta R(z) is a nonconstant polynomial, so \|R(z)\| → ∞ on the left half-plane.

*Makes the theorem clean to state or prove.* Rank \#3597. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** On y′ = λy, one step of size h of a Runge–Kutta method multiplies the current value by R(z), where z = hλ. The method is A-stable if \|R(z)\| &lt; 1 for every z with negative real part.

**Problem.** No consistent explicit Runge–Kutta method is A-stable.

**How the definition helps.** An explicit method uses only earlier stages, so R is a polynomial, and consistency gives R′(0) = 1, so R is nonconstant (our own proof). A nonconstant polynomial is unbounded on the negative real axis, so \|R(z)\| &lt; 1 fails there.

**Wikipedia:** [Runge–Kutta methods](https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods). It says: “The stability function of an explicit Runge–Kutta method is a polynomial, so explicit Runge–Kutta methods can never be A-stable.”

**Sources:** none listed.

### The scalar stability function advances each eigenmode separately

**Remember:** Defining R(z) as the step multiplier on y′ = λy (z = hλ) decouples diagonalizable y′ = Ay into scalar modes.

*Makes the theorem clean to state or prove.* Rank \#9873. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations). arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The stability function R of a Runge–Kutta method is the factor by which one step multiplies the solution of y′ = λy. It is a function of z = hλ, where h is the step size.

**Problem.** Suppose A has a basis of eigenvectors and the intermediate equations have a unique solution. One step on y′ = Ay multiplies each eigenvector component by R(hλ), where λ is its eigenvalue.

**How the definition helps.** In an eigenvector direction, A acts as multiplication by one number λ, and the step is linear. So in an eigenvector basis the intermediate equations split into one scalar test problem per component (our own argument).

**Paper or page:** [Optimizing multigrid reduction-in-time (MGRIT) and Parareal coarse-grid operators for linear advection](https://arxiv.org/abs/1910.03726v3). It says: “Let R(z) = P(z)/Q(z) denote the stability function”

**Sources:**

- [Optimizing multigrid reduction-in-time (MGRIT) and Parareal coarse-grid operators for linear advection, Lemma 1](https://arxiv.org/abs/1910.03726v3)

### Numerical domain of dependence yields the CFL stability barrier

**Remember:** If the true wave outruns the stencil's causal cone, perturbing unseen initial data breaks convergence at once.

*Rules out counterexamples.* Rank \#2098. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The numerical domain of dependence of a computed value is the set of initial grid points that can affect it. With a stencil of each point and its two neighbours, it grows by at most one grid interval per time step.

**Problem.** For constant-speed transport on the line, take an explicit update on each point and its two neighbours, with time step over grid spacing fixed. If the wave crosses more than one grid interval per step, the method cannot converge for all smooth initial data.

**How the definition helps.** If the wave moves more than one interval per step, the exact domain of dependence falls outside the numerical one (our own argument). Smooth initial data equal to one at the missing point and zero on the numerical domain give the same computed value as zero data. The exact values differ by one, so the method cannot converge.

**Wikipedia:** [Courant–Friedrichs–Lewy condition](https://en.wikipedia.org/wiki/Courant%E2%80%93Friedrichs%E2%80%93Lewy_condition). It says: “the numerical domain of dependence of any point in space and time (as determined by initial conditions and the parameters of the approximation scheme) must include the analytical domain of dependence”

**Sources:**

- [Richard Courant, Kurt Friedrichs and Hans Lewy, On the Partial Difference Equations of Mathematical Physics (1967 English translation)](https://doi.org/10.1147/rd.112.0215)

### Fourier modes turn linear PDE stability into a scalar factor test

**Remember:** Substituting e<sup>iξx</sup> reduces a constant-coefficient difference step to a factor G(ξ), stable iff \|G\| ≤ 1 + O(Δt).

*True by definition.* Rank \#1820. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M06, 39A14. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear constant-coefficient finite difference scheme on a uniform periodic grid, substituting a single Fourier mode e<sup>ijθ</sup> multiplies it each time step by the scalar amplification factor G(θ).

**Problem.** For a two-level constant-coefficient linear scheme on a periodic domain, Lax–Richtmyer L² stability holds if and only if \|G(θ)\| ≤ 1 + CΔt uniformly in θ (von Neumann's criterion).

**How the definition helps.** By Parseval's identity, the discrete Fourier transform is an L² isometry that diagonalizes every translation-invariant stencil into multiplication by G(θ) (our own). The operator norm of n steps is therefore sup\_θ \|G(θ)\|<sup>n</sup>, which stays bounded on \[0, T\] exactly when \|G(θ)\| ≤ 1 + CΔt (our own).

**Wikipedia:** [Von Neumann stability analysis](https://en.wikipedia.org/wiki/Von_Neumann_stability_analysis). It says: “In certain cases, von Neumann stability is necessary and sufficient for stability in the sense of Lax–Richtmyer (as used in the Lax equivalence theorem): The PDE and the finite difference scheme models are linear; the PDE is constant-coefficient with periodic boundary conditions and has only two independent variables; and the scheme uses no more than two time levels.”

**Sources:**

- J. Charney, R. Fjørtoft, and J. von Neumann, Numerical integration of the barotropic vorticity equation, Tellus 2 (1950) 237–254
- L. N. Trefethen, Finite Difference and Spectral Methods for Ordinary and Partial Differential Equations (1996)

### Duhamel's principle turns inhomogeneous PDE forcing into time convolution

**Remember:** Superposing shifted homogeneous propagators S(t − s)f(s) solves linear inhomogeneous PDEs directly.

*True by definition.* Rank \#2465. MSC 65M80 (Fundamental solutions, Green's function methods, etc. for initial value and initial-boundary value problems involving PDEs), 35K08, 45A05. arXiv math.AP, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** If S(t) is the homogeneous solution propagator for u<sub>t</sub> = L u, Duhamel's principle writes the solution of u<sub>t</sub> = L u + f(t) with u(0) = u<sub>0</sub> as u(t) = S(t) u<sub>0</sub> + ∫<sub>0</sub><sup>t</sup> S(t − s) f(s) ds.

**Problem.** Duhamel's variation-of-constants formula reduces inhomogeneous linear and semilinear PDEs to homogeneous propagators, providing the exact foundation for stability error bounds and exponential time-differencing schemes.

**How the definition helps.** Differentiating the integral using the Leibniz rule yields S(0)f(t) + L ∫<sub>0</sub><sup>t</sup> S(t − s)f(s) ds = f(t) + L(u − S(t)u<sub>0</sub>), verifying the PDE in one line (our own proof). Applying the formula to the discrete residual immediately converts local truncation error into a global a priori error bound.

**Wikipedia:** [Duhamel's principle](https://en.wikipedia.org/wiki/Duhamel%27s_principle). It says: “The philosophy underlying Duhamel's principle is that it is possible to go from solutions of the Cauchy problem (or initial value problem) to solutions of the inhomogeneous problem.”

**Sources:**

- Lawrence C. Evans, Partial Differential Equations (2nd ed., 2010)

### Crank–Nicolson half-step averaging makes heat schemes second-order and stable

**Remember:** Averaging explicit and implicit spatial stencils at n + 1/2 gives O(Δt² + Δx²) accuracy and unconditional stability.

*True by definition.* Rank \#2248. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65M12, 80M20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Crank–Nicolson scheme discretizes u<sub>t</sub> = u<sub>xx</sub> by centering time at n + 1/2 and averaging the spatial second difference equally at time levels n and n + 1.

**Problem.** For the heat equation, Crank–Nicolson is second-order accurate in both space and time and unconditionally L²-stable for every Δt &gt; 0, though large Δt/Δx² ratios can leave weakly damped high-frequency oscillations.

**How the definition helps.** Centering at t<sub>n+1/2</sub> makes the discrete operator time-symmetric, canceling first-order time error automatically (our own proof). In Fourier space the amplification factor (1 − 2r sin²(θ/2)) / (1 + 2r sin²(θ/2)) lies strictly in (−1, 1\] for all r = Δt/Δx² &gt; 0, giving unconditional stability while approaching −1 at large r (explaining the lack of L-damping).

**Wikipedia:** [Crank–Nicolson method](https://en.wikipedia.org/wiki/Crank%E2%80%93Nicolson_method). It says: “For diffusion equations (and many other equations), it can be shown the Crank–Nicolson method is unconditionally stable.”

**Sources:**

- John Crank and Phyllis Nicolson, A practical method for numerical evaluation of solutions of partial differential equations of the heat-conduction type (1947)

### The method of lines reduces evolution PDEs directly to ODE systems

**Remember:** Discretizing space first leaves a coupled ODE system U'(t) = L<sub>h</sub> U(t), importing all ODE stability and order theory.

*Makes the theorem clean to state or prove.* Rank \#3399. MSC 65M20 (Method of lines for initial value and initial-boundary value problems involving PDEs), 65L05, 65N40. arXiv math.NA, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The method of lines discretizes all spatial derivatives of a time-dependent PDE (via finite differences, volumes, elements, or spectral bases) while leaving time continuous, producing a large ODE or DAE system U'(t) = F<sub>h</sub>(t, U).

**Problem.** Time stability and accuracy of the fully discrete PDE scheme reduce cleanly to requiring the spectrum of Δt L<sub>h</sub> (or its numerical range) to lie inside the stability region of the chosen ODE integrator.

**How the definition helps.** Decoupling space from time lets spatial error and temporal integration be analyzed and upgraded independently (our own explanation). Stiff parabolic matrices L<sub>h</sub> with eigenvalues \~ −O(Δx⁻²) immediately call for A-stable implicit solvers, while hyperbolic skew-symmetric spectra match explicit RK or SSP integrators.

**Wikipedia:** [Method of lines](https://en.wikipedia.org/wiki/Method_of_lines). It says: “The method of lines most often refers to the construction or analysis of numerical methods for partial differential equations that proceeds by first discretizing the spatial derivatives only and leaving the time variable continuous.”

**Sources:**

- Willem Hundsdorfer and Jan G. Verwer, Numerical Solution of Time-Dependent Advection-Diffusion-Reaction Equations (2003)

### Upwind differencing aligns finite differences with physical wave direction

**Remember:** Choosing the one-sided difference behind the flow velocity matches characteristics and makes advection L<sup>∞</sup>-stable.

*True by definition.* Rank \#3989. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65M12. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For linear advection u<sub>t</sub> + a u<sub>x</sub> = 0, the upwind scheme uses a backward difference (u<sub>j</sub> − u<sub>j−1</sub>)/Δx when a &gt; 0 and a forward difference (u<sub>j+1</sub> − u<sub>j</sub>)/Δx when a &lt; 0.

**Problem.** Whenever the CFL number ν = \|a\| Δt / Δx satisfies 0 ≤ ν ≤ 1, the upwind update is a convex combination of neighboring grid values, guaranteeing L<sup>∞</sup> stability, monotonicity, and total-variation diminishing behavior.

**How the definition helps.** Writing u<sub>j</sub><sup>n+1</sup> = (1 − ν) u<sub>j</sub><sup>n</sup> + ν u<sub>j−1</sub><sup>n</sup> (for a &gt; 0) makes both weights nonnegative and sum to 1 whenever 0 ≤ ν ≤ 1, so discrete maxima cannot grow and no new extrema can form (our own proof). Sampling upstream matches the exact direction from which characteristics carry information.

**Wikipedia:** [Upwind scheme](https://en.wikipedia.org/wiki/Upwind_scheme). It says: “That is, derivatives are estimated using a set of data points biased to be more "upwind" of the query point, with respect to the direction of the flow.”

**Sources:**

- R. Courant, E. Isaacson, and M. Rees, On the solution of nonlinear hyperbolic differential equations by finite differences (1952)

### The heat kernel solves the Cauchy diffusion problem by Gaussian convolution

**Remember:** Convolving initial data with the Gaussian kernel (4πt)<sup>−d/2</sup> exp(−\|x\|²/4t) yields instant smoothing and bounds.

*True by definition.* Rank \#878. MSC 65M80 (Fundamental solutions, Green's function methods, etc. for initial value and initial-boundary value problems involving PDEs), 35K08, 35K05. arXiv math.AP, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The heat kernel K(x, y, t) is the fundamental solution of u<sub>t</sub> = Δu with initial condition δ(x − y), given on ℝ<sup>d</sup> by (4πt)<sup>−d/2</sup> exp(−\|x − y\|² / (4t)).

**Problem.** Convolving any bounded initial data u<sub>0</sub> against K(·, t) produces a C<sup>∞</sup> solution for every t &gt; 0, immediately proves positivity preservation and the maximum principle, and enables fast Gauss-transform PDE solvers.

**How the definition helps.** Because K &gt; 0 and ∫ K(x, y, t) dy = 1 for every t &gt; 0, convolution averages initial values with strictly positive probability weights, proving min u<sub>0</sub> ≤ u(x, t) ≤ max u<sub>0</sub> and instant C<sup>∞</sup> smoothing in one line (our own proof). Fast summation of Gaussians evaluates heat evolution without spatial grids.

**Wikipedia:** [Heat kernel](https://en.wikipedia.org/wiki/Heat_kernel). It says: “In the mathematical study of heat conduction and diffusion, a heat kernel is the fundamental solution to the heat equation on a specified domain with appropriate boundary conditions.”

**Sources:**

- Leslie Greengard and John Strain, The fast Gauss transform (1991)

### Lax–Wendroff trades time derivatives for fluxes to hit second order explicitly

**Remember:** Substituting u<sub>t</sub> = −a u<sub>x</sub> and u<sub>tt</sub> = a² u<sub>xx</sub> into Taylor's series builds a stable 3-point order-2 wave scheme.

*True by definition.* Rank \#4904. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65M12. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Lax–Wendroff method expands u(x, t + Δt) to second order in Δt, replaces u<sub>t</sub> and u<sub>tt</sub> by spatial flux derivatives via the PDE u<sub>t</sub> + f(u)<sub>x</sub> = 0, and discretizes both spatial derivatives with centered differences.

**Problem.** Unlike forward-time centered-space (which is unconditionally unstable for advection), Lax–Wendroff is second-order accurate in space and time and L²-stable whenever the CFL number \|a Δt/Δx\| ≤ 1.

**How the definition helps.** The second-order Taylor term (Δt²/2) a² u<sub>xx</sub> supplies exactly the right stabilizing diffusion to cancel the destabilizing O(Δt) truncation error of FTCS (our own explanation). Its Fourier amplification factor has squared modulus 1 − 4ν²(1 − ν²) sin⁴(θ/2) ≤ 1 for \|ν\| ≤ 1.

**Wikipedia:** [Lax–Wendroff method](https://en.wikipedia.org/wiki/Lax%E2%80%93Wendroff_method). It says: “The Lax–Wendroff method, named after Peter Lax and Burton Wendroff, is a numerical method for the solution of hyperbolic partial differential equations, based on finite differences. It is second-order accurate in both space and time.”

**Sources:**

- Randall J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Exponential Fourier damping makes the backward heat equation ill-posed

**Remember:** Reversing heat diffusion multiplies mode k by exp(+k²T), blowing up arbitrarily small final-data noise instantly.

*Rules out counterexamples.* Rank \#6682. MSC 65M30 (Numerical methods for ill-posed problems for initial value and initial-boundary value problems involving PDEs), 35R25. arXiv math.AP, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The backward heat problem seeks the initial temperature u(x, 0) from final-time data u(x, T) under the parabolic diffusion equation u<sub>t</sub> = Δu.

**Problem.** Although a solution is unique when it exists, recovering u(x, 0) from u(x, T) violates Hadamard continuous dependence exponentially in frequency k, so numerical inversion requires regularization or an a priori energy bound.

**How the definition helps.** Forward diffusion damps Fourier mode k by exp(−k²T); inverting the evolution multiplies perturbations of amplitude ε sin(kx) by exp(+k²T), which diverges faster than any polynomial in k even as ε → 0 (our own proof). Truncating high modes or adding Tikhonov/quasi-reversibility regularization restores conditional stability.

**Wikipedia:** [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “Inverse problems are often ill-posed; for example, the inverse heat equation, deducing a previous distribution of temperature from final data, is not well-posed in that the solution is highly sensitive to changes in the final data.”

**Sources:**

- Jacques Hadamard, Lectures on Cauchy's Problem in Linear Partial Differential Equations (1923)

### Lax–Friedrichs averaging adds minimal dissipation to stabilize centered fluxes

**Remember:** Replacing u<sub>j</sub><sup>n</sup> by (u<sub>j+1</sub><sup>n</sup> + u<sub>j−1</sub><sup>n</sup>)/2 injects Δx²/(2Δt) viscosity that turns FTCS into a monotone scheme.

*True by definition.* Rank \#6971. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Lax–Friedrichs scheme for u<sub>t</sub> + f(u)<sub>x</sub> = 0 replaces the center value u<sub>j</sub><sup>n</sup> in forward-time centered-space by the neighbor average (u<sub>j+1</sub><sup>n</sup> + u<sub>j−1</sub><sup>n</sup>)/2, equivalently adding a numerical viscosity term (Δx²/(2Δt)) u<sub>xx</sub>.

**Problem.** Under the CFL condition max\|f'(u)\| Δt / Δx ≤ 1, the Lax–Friedrichs scheme is conservative, monotone, L²-stable, and entropy-consistent without solving a single Riemann problem.

**How the definition helps.** Rewriting the update shows ∂u<sub>j</sub><sup>n+1</sup>/∂u<sub>j±1</sub><sup>n</sup> = (1/2)(1 ∓ (Δt/Δx) f'(u<sub>j±1</sub><sup>n</sup>)) ≥ 0 whenever the CFL bound holds, making monotonicity immediate by inspection (our own proof). That built-in diffusion stabilizes arbitrary hyperbolic systems in one line at the price of first-order smearing.

**Wikipedia:** [Lax–Friedrichs method](https://en.wikipedia.org/wiki/Lax%E2%80%93Friedrichs_method). It says: “The method can be described as the FTCS (forward in time, centered in space) scheme with a numerical dissipation term of 1/2. One can view the Lax–Friedrichs method as an alternative to Godunov's scheme, where one avoids solving a Riemann problem at each cell interface, at the expense of adding artificial viscosity.”

**Sources:**

- Peter D. Lax, Weak solutions of nonlinear hyperbolic equations and their numerical computation (1954)

### Numerical diffusion quantifies leading even-order amplitude error in PDEs

**Remember:** Retaining the leading even-derivative truncation term reveals the exact artificial viscosity smearing sharp fronts.

*Makes the theorem clean to state or prove.* Rank \#6011. MSC 65M15 (Error bounds for initial value and initial-boundary value problems involving PDEs), 65M12, 65M06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Numerical diffusion (artificial viscosity) is the effective dissipative term ν<sub>num</sub> u<sub>xx</sub> (or higher even spatial derivative) that appears in the modified equation satisfied by a finite-difference or finite-volume scheme for a non-diffusive PDE.

**Problem.** Modified-equation analysis predicts both the smearing width O(√(ν<sub>num</sub> t)) of advected discontinuities and stability thresholds: negative numerical diffusion immediately implies exponential blow-up.

**How the definition helps.** Expanding the discrete stencil to the first uncancelled truncation term turns discrete error analysis into reading the sign of a parabolic coefficient (our own explanation). For first-order upwind advection, ν<sub>num</sub> = (a Δx/2)(1 − ν) is positive precisely for CFL number ν ∈ (0, 1), explaining both stability and front smearing simultaneously.

**Wikipedia:** [Numerical diffusion](https://en.wikipedia.org/wiki/Numerical_diffusion). It says: “Numerical diffusion is a difficulty with computer simulations of continua (such as fluids) wherein the simulated medium exhibits a higher diffusivity than the true medium.”

**Sources:**

- R. F. Warming and B. J. Hyett, The modified equation approach to the stability and accuracy analysis of finite-difference methods (1974)

### Numerical dispersion quantifies wave phase-speed error across wavenumbers

**Remember:** Substituting e<sup>i(kx − ωt)</sup> into a discrete wave stencil exposes wavenumber-dependent phase and group speed errors.

*Makes the theorem clean to state or prove.* Rank \#7042. MSC 65M15 (Error bounds for initial value and initial-boundary value problems involving PDEs), 65M12, 65M06. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Numerical dispersion occurs when the discrete dispersion relation ω<sub>h</sub>(k) of a PDE scheme is nonlinear in wavenumber k even though the exact PDE has constant phase speed c = ω/k.

**Problem.** Odd-order leading truncation derivatives (such as u<sub>xxx</sub> in Lax–Wendroff or leapfrog) split wave packets into lagging or leading oscillatory wave trains whose group velocity can even reverse sign for short grid waves.

**How the definition helps.** Plugging a plane wave into the stencil yields ω<sub>h</sub>(k) in closed form; comparing ω<sub>h</sub>(k)/k and dω<sub>h</sub>/dk against the exact wave speed quantifies phase-lag error directly across all resolved modes (our own explanation). This separates non-dissipative phase ripples from diffusive amplitude decay.

**Wikipedia:** [Numerical dispersion](https://en.wikipedia.org/wiki/Numerical_dispersion). It says: “It occurs whenever the dispersion relation for the finite difference approximation is nonlinear.”

**Sources:**

- Lloyd N. Trefethen, Group velocity in finite difference schemes (1982)

### Symmetric half-full-half Strang splitting cancels first-order error

**Remember:** Composing e<sup>(h/2)A</sup> e<sup>hB</sup> e<sup>(h/2)A</sup> is time-symmetric, automatically cancelling the \[A, B\] first-order error.

*True by definition.* Rank \#10297. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an evolution equation u<sub>t</sub> = (A + B)u split into two subflows, Strang splitting advances by step h via the symmetric product S(h) = e<sup>(h/2)A</sup> e<sup>hB</sup> e<sup>(h/2)A</sup>.

**Problem.** Even when A and B do not commute, Strang splitting approximates e<sup>h(A+B)</sup> to second order O(h³) locally (O(h²) globally), improving on first-order Lie–Trotter splitting e<sup>hA</sup>e<sup>hB</sup>.

**How the definition helps.** Because S(h)S(−h) = I, the Baker–Campbell–Hausdorff expansion of log S(h) must be an odd function of h, forcing the h² commutator term ½h²\[A, B\] to vanish identically (our own). The leading error is therefore O(h³) per step (our own).

**Wikipedia:** [Strang splitting](https://en.wikipedia.org/wiki/Strang_splitting). It says: “One can prove that Strang splitting is second order by using either the Baker-Campbell-Hausdorff formula, rooted tree analysis or a direct comparison of the error terms using Taylor expansion.”

**Sources:**

- G. Strang, On the construction and comparison of difference schemes, SIAM J. Numer. Anal. 5 (1968) 506–517

### Total variation diminishing updates preserve monotone profiles

**Remember:** Monotone data attain the minimum total variation \|u<sub>N</sub> − u<sub>0</sub>\|, so any TVD update preserves monotonicity.

*True by definition.* Rank \#7416. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M08. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total variation of grid values is the sum of the absolute jumps between neighbours. A variation-diminishing update never increases this sum.

**Problem.** If a variation-diminishing update keeps the two end values fixed, it preserves monotonicity on a finite grid.

**How the definition helps.** The total variation is never less than the gap between the two end values, with equality exactly for monotone data. With fixed end values, the new variation is at most the old one, which is the end gap, and at least the end gap. So equality holds, and every nonzero jump has the sign of the end gap (our own argument).

**Wikipedia:** [Total variation diminishing](https://en.wikipedia.org/wiki/Total_variation_diminishing). It says: “If uⁿ is monotonically increasing (or decreasing) in space, then so is uⁿ⁺¹.”

**Sources:**

- [Ami Harten, High resolution schemes for hyperbolic conservation laws (1983)](https://doi.org/10.1016/0021-9991(83)90136-5)

### Point-delta Green's functions invert linear BVPs for any source by superposition

**Remember:** Solving LG(x, y) = δ(x − y) once yields u(x) = ∫ G(x, y)f(y) dy for every forcing term f by superposition.

*True by definition.* Rank \#157. MSC 65N80 (Fundamental solutions, Green's function methods, etc. for boundary value problems involving PDEs), 35J08. arXiv math.NA, math.AP. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Green's function G(x, y) for a linear differential operator L with homogeneous boundary conditions on Ω is the distributional solution of L<sub>x</sub> G(x, y) = δ(x − y) satisfying the boundary conditions in x.

**Problem.** Once G is known, the unique solution of Lu = f for any forcing term f is written explicitly as the integral operator u(x) = ∫\_Ω G(x, y) f(y) dy, turning differential inversion into quadrature.

**How the definition helps.** Writing any source f(x) = ∫ δ(x − y) f(y) dy as a superposition of point impulses makes Lu = ∫ L<sub>x</sub> G(x, y) f(y) dy = f hold by linearity (our own). Computing G explicitly is hard on general domains, motivating boundary integral and fast summation methods.

**Wikipedia:** [Green's function](https://en.wikipedia.org/wiki/Green%27s_function). It says: “This means that if L is a linear differential operator, then the Green's function G is the solution of the equation LG=δ, where δ is Dirac's delta function; the solution of the inhomogeneous problem Ly=f is the convolution, y=(G∗f).”

**Sources:**

- Ivar Stakgold and Michael Holst, Green's Functions and Boundary Value Problems (2011)

### Cell-integrated divergence balances face fluxes for exact local conservation

**Remember:** Divergence-theorem face fluxes cancel across shared cell boundaries, guaranteeing exact local conservation.

*True by definition.* Rank \#2003. MSC 65N08 (Finite volume methods for boundary value problems involving PDEs), 65M08, 82M12. arXiv math.NA, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The finite volume method integrates a conservation law over each control volume K and applies the divergence theorem to replace volume integrals of div F with sums of numerical fluxes across the faces of K, requiring opposite fluxes on shared faces to cancel identically.

**Problem.** Any finite volume discretization conserves total mass, momentum, or energy exactly across every union of control volumes on arbitrary unstructured meshes, regardless of mesh resolution.

**How the definition helps.** Each interior face appears once with outward normal +n and once in the neighboring cell with normal −n, so summing cell equations telescopes every internal flux to zero by definition (our own). The analytical work shifts to designing consistent, monotone numerical face fluxes.

**Wikipedia:** [Finite volume method](https://en.wikipedia.org/wiki/Finite_volume_method). It says: “In the finite volume method, volume integrals in a partial differential equation that contain a divergence term are converted to surface integrals, using the divergence theorem. These terms are then evaluated as fluxes at the surfaces of each finite volume. Because the flux entering a given volume is identical to that leaving the adjacent volume, these methods are conservative.”

**Sources:**

- Randall J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Local error-guided adaptive refinement achieves optimal work per unit accuracy

**Remember:** Refining only cells with large error indicators recovers optimal N<sup>−p/d</sup> convergence even at singularities.

*Makes the theorem clean to state or prove.* Rank \#4278. MSC 65N50 (Mesh generation, refinement, and adaptive methods for boundary value problems involving PDEs), 65N15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Adaptive mesh refinement (AMR) drives a solve–estimate–mark–refine loop that evaluates local a posteriori error indicators on every cell and subdivides only the cells contributing most to the error.

**Problem.** On elliptic PDEs with corner singularities or sharp layers where uniform meshes lose convergence order, adaptive refinement restores the optimal smooth-solution convergence rate O(N<sup>−p/d</sup>) in terms of total degrees of freedom N.

**How the definition helps.** Equidistributing local error indicators across elements balances cell sizes against local solution regularity so singular regions receive fine resolution without wasting degrees of freedom in smooth regions (our own). Bulk (Dörfler) marking ensures strict contraction of total error at every adaptive step.

**Wikipedia:** [Adaptive mesh refinement](https://en.wikipedia.org/wiki/Adaptive_mesh_refinement). It says: “Adaptive mesh refinement provides such a dynamic programming environment for adapting the precision of the numerical computation based on the requirements of a computation problem in specific areas of multi-dimensional graphs which need precision while leaving the other regions of the multi-dimensional graphs at lower levels of precision and resolution.”

**Sources:**

- Rüdiger Verfürth, A Posteriori Error Estimation Techniques for Finite Element Methods (2013)

### Discrete sine eigenmodes diagonalize the Dirichlet Laplacian in O(N log N)

**Remember:** Odd-symmetric sine modes diagonalize the Dirichlet grid Laplacian, solving Poisson systems in O(N log N).

*True by definition.* Rank \#6082. MSC 65N22 (Numerical solution of discretized equations for boundary value problems involving PDEs), 65T50. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Type-I discrete sine transform (DST) expands a grid vector in the orthonormal basis sin(π j k / (n + 1)), matching odd reflection across Dirichlet zero endpoints and computable in O(n log n) via fast Fourier transforms.

**Problem.** Applying the multidimensional DST diagonalizes the discrete Poisson equation on any rectangular grid with homogeneous Dirichlet boundaries, solving the N-unknown linear system exactly in O(N log N) operations.

**How the definition helps.** Each sine mode satisfies the centered second-difference eigenvalue relation directly with eigenvalue −4 sin²(πk/(2n+2))/h², so transforming the right-hand side reduces the coupled elliptic PDE system to scalar division mode by mode (our own).

**Wikipedia:** [Discrete sine transform](https://en.wikipedia.org/wiki/Discrete_sine_transform). It says: “In mathematics, the discrete sine transform (DST) is a Fourier-related transform similar to the discrete Fourier transform (DFT), but using a purely real matrix. It is equivalent to the imaginary parts of a DFT of roughly twice the length, operating on real data with odd symmetry.”

**Sources:**

- Gilbert Strang, The discrete cosine transform, SIAM Review 41 (1999)

### Discrete maximum principles bound interior errors by boundary data

**Remember:** When each interior value is a nonnegative average of neighbors (M-matrix), no interior extremum can form.

*True by definition.* Rank \#2434. MSC 65N06 (Finite difference methods for boundary value problems involving PDEs), 65N15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A finite difference operator L<sub>h</sub> on a grid satisfies the discrete maximum principle if L<sub>h</sub> u ≤ 0 at all interior nodes forces u to attain its maximum on the boundary; this holds automatically when −L<sub>h</sub> is an M-matrix with nonnegative row sums.

**Problem.** For consistent finite-difference approximations to elliptic equations satisfying the discrete maximum principle, uniform grid error is bounded directly by the boundary error plus a barrier function times truncation error.

**How the definition helps.** Nonpositive off-diagonals and positive diagonal mean each interior value is bounded by a weighted average of its neighbors, forbidding strict interior maxima (our own). Applying the principle to e ± CΦ for a quadratic barrier Φ yields an instant O(h²) uniform error bound without energy norms (our own).

**Wikipedia:** [Maximum principle](https://en.wikipedia.org/wiki/Maximum_principle), [M-matrix](https://en.wikipedia.org/wiki/M-matrix). It says: “In particular, the maximum principle is a useful tool in the numerical approximation of solutions of ordinary and partial differential equations and in the determination of bounds for the errors in such approximations.”

**Sources:**

- R. J. LeVeque, Finite Difference Methods for Ordinary and Partial Differential Equations, SIAM (2007)

### Flow-biased upwind fluxes suppress advection oscillations at high Péclet numbers

**Remember:** Sampling advective derivatives from upstream nodes preserves M-matrix positivity and kills spurious wiggles.

*Rules out counterexamples.* Rank \#10656. MSC 65N08 (Finite volume methods for boundary value problems involving PDEs), 65N06. arXiv math.NA, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An upwind scheme discretizes directional advection derivatives v · ∇u using grid points biased toward the upstream direction from which the flow velocity v arrives, rather than symmetric centered differences.

**Problem.** For convection-diffusion boundary value problems at arbitrarily high Péclet numbers, upwind differencing keeps the system matrix an M-matrix, eliminating nonphysical oscillations and guaranteeing discrete monotonicity.

**How the definition helps.** Centered differences lose off-diagonal nonpositivity whenever cell Péclet number exceeds 2, producing checkerboard wiggles; biasing toward upstream nodes adds just enough artificial viscosity to keep all off-diagonals nonpositive and diagonal dominance intact (our own).

**Wikipedia:** [Upwind scheme](https://en.wikipedia.org/wiki/Upwind_scheme). It says: “In the so-called upwind schemes typically, the so-called upstream variables are used to calculate the derivatives in a flow field. That is, derivatives are estimated using a set of data points biased to be more "upwind" of the query point, with respect to the direction of the flow.”

**Sources:**

- K. W. Morton, Numerical Solution of Convection-Diffusion Problems (1996)

### Vertex-defined linear elements join continuously across mesh faces

**Remember:** An affine map on a face depends only on that face's vertices, so conforming simplicial pieces match seamlessly.

*True by definition. Confidence: medium.* Rank \#2210. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65D05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A conforming simplicial mesh is one where two simplices meet, if at all, in a whole face of each. The piecewise linear function of given vertex values is, on each simplex, the unique affine function with those values at its vertices.

**Problem.** On a conforming simplicial mesh, the piecewise linear function defined by vertex values is continuous.

**How the definition helps.** The restriction of an affine function to a face is the affine function fixed by that face’s vertex values alone. Two simplices sharing a face therefore give the same restriction there, so the pieces join continuously (our own argument).

**Wikipedia:** [Barycentric coordinate system](https://en.wikipedia.org/wiki/Barycentric_coordinate_system). It says: “With above notation, the homogeneous barycentric coordinates of Aᵢ are all zero, except the one of index i.”

**Sources:** none listed.

### Discounted Bellman equations turn sequential control into a contractive fixed point

**Remember:** Recursive optimal substructure makes the β-discounted Bellman operator a sup-norm contraction for value iteration.

*True by definition.* Rank \#336. MSC 65Q20 (Numerical methods for functional equations), 49L20, 90C39. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Bellman's functional equation defines the optimal value function V(s) recursively as the supremum over immediate actions a of immediate payoff r(s, a) plus discounted future value β V(s′), expressing Bellman's principle of optimality.

**Problem.** For any discount factor 0 ≤ β &lt; 1 and bounded rewards, the Bellman operator T is a strict contraction of modulus β in the supremum norm, guaranteeing a unique optimal value function V\* and geometric convergence ‖T<sup>k</sup> V<sub>0</sub> − V\*‖<sub>∞</sub> ≤ β<sup>k</sup> ‖V<sub>0</sub> − V\*‖<sub>∞</sub> of value iteration.

**How the definition helps.** Because \|sup<sub>a</sub> f(a) − sup<sub>a</sub> g(a)\| ≤ sup<sub>a</sub> \|f(a) − g(a)\|, applying T to two candidate value functions contracts their maximum gap by at least β in a single line, invoking Banach's fixed-point theorem directly (our own).

**Wikipedia:** [Bellman equation](https://en.wikipedia.org/wiki/Bellman_equation). It says: “A Bellman equation, named after Richard E. Bellman, is a technique in dynamic programming which breaks an optimization problem into a sequence of simpler subproblems, as Bellman's "principle of optimality" prescribes. The "value" of a decision problem at a certain point in time is written in terms of the payoff from some initial choices and the "value" of the remaining decision problem that results from those initial choices.”

**Sources:**

- Dimitri P. Bertsekas, Dynamic Programming and Optimal Control (2017)

### The Z-transform turns constant-coefficient difference equations into rational algebra

**Remember:** Summing X(z) = ∑ x<sub>n</sub> z<sup>−n</sup> turns shifts into powers of z and convolutions into rational transfer products.

*True by definition.* Rank \#2045. MSC 65Q10 (Numerical methods for difference equations), 39A06, 44A10. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Z-transform maps a discrete sequence {x<sub>n</sub>} to the Laurent series X(z) = ∑<sub>n</sub> x<sub>n</sub> z<sup>−n</sup> on its annular region of convergence in the complex z-plane.

**Problem.** Every linear constant-coefficient difference equation reduces to a rational algebraic equation H(z) = P(z)/Q(z) whose poles inside \|z\| &lt; 1 characterize BIBO stability and whose partial fractions give exact closed-form sequences.

**How the definition helps.** Index shifts x<sub>n−k</sub> become algebraic powers z<sup>−k</sup> X(z), diagonalizing difference operators and discrete convolutions simultaneously (our own). Stability reduces immediately to checking whether all denominator roots lie strictly inside the unit disk.

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “In mathematics and signal processing, the Z-transform converts a discrete-time signal, which is a sequence of real or complex numbers, into a complex valued frequency-domain (the z-domain or z-plane) representation.”

**Sources:**

- Saber Elaydi, An Introduction to Difference Equations (2005)

### Discrete Grönwall bounds turn step-by-step growth inequalities into exponentials

**Remember:** Bounding u<sub>n+1</sub> ≤ (1 + a<sub>n</sub>)u<sub>n</sub> + b<sub>n</sub> by exp(∑ a<sub>k</sub>) yields a priori numerical stability bounds in one line.

*True by definition.* Rank \#5775. MSC 65Q10 (Numerical methods for difference equations), 65L20, 39A10. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The discrete Grönwall inequality compares a nonnegative sequence satisfying u<sub>n</sub> ≤ c + ∑<sub>k=0</sub><sup>n−1</sup> a<sub>k</sub> u<sub>k</sub> (with a<sub>k</sub> ≥ 0) against the exact exponential upper envelope u<sub>n</sub> ≤ c ∏<sub>k=0</sub><sup>n−1</sup> (1 + a<sub>k</sub>) ≤ c exp(∑<sub>k=0</sub><sup>n−1</sup> a<sub>k</sub>).

**Problem.** Any one-step or multistep numerical discretization whose local error satisfies a linear growth recurrence yields an immediate uniform global error bound over finite time \[0, T\] independent of step size h.

**How the definition helps.** Replacing the inequality with equality and using the elementary bound 1 + a ≤ e<sup>a</sup> turns coupled cumulative sums into an explicit telescoping product by induction (our own). This single lemma closes nearly every convergence proof for numerical ODE and PDE schemes.

**Wikipedia:** [Grönwall's inequality](https://en.wikipedia.org/wiki/Gr%C3%B6nwall%27s_inequality). It says: “In mathematics, Grönwall's inequality (also called Grönwall's lemma or the Grönwall–Bellman inequality) allows one to bound a function that is known to satisfy a certain differential or integral inequality by the solution of the corresponding differential or integral equation.”

**Sources:**

- Endre Süli and David F. Mayers, An Introduction to Numerical Analysis (2003)

### The conformal bilinear transform maps continuous stability onto the unit disk

**Remember:** Substituting s = (2/h)(z − 1)/(z + 1) maps Re(s) &lt; 0 bijectively onto \|z\| &lt; 1, preserving linear stability.

*True by definition.* Rank \#4530. MSC 65Q10 (Numerical methods for difference equations), 65L06, 93C55. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The bilinear (Tustin) transform substitutes s = (2/h)(z − 1)/(z + 1) into a continuous-time transfer function H<sub>a</sub>(s) to obtain a discrete-time difference equation H<sub>d</sub>(z), corresponding to trapezoidal time discretization.

**Problem.** Every stable continuous-time linear system transforms into a strictly stable discrete-time difference equation with zero aliasing and exact preservation of the imaginary stability boundary Re(s) = 0 ↔︎ \|z\| = 1.

**How the definition helps.** Because (z − 1)/(z + 1) is a Möbius transformation mapping the open unit disk bijectively onto the open left half-plane, poles cannot cross the stability boundary for any step size h &gt; 0 (our own). Frequency warping at high modes is compensated by pre-warping critical frequencies.

**Wikipedia:** [Bilinear transform](https://en.wikipedia.org/wiki/Bilinear_transform). It says: “The bilinear transform is a special case of a conformal mapping (namely, a Möbius transformation), often used for converting a transfer function Ha(s) of a linear, time-invariant (LTI) filter in the continuous-time domain (often named an analog filter) to a transfer function Hd(z) of a linear, shift-invariant filter in the discrete-time domain. It maps positions on the jω axis, Re\[s\]=0, in the s-plane to the unit circle, \|z\|=1, in the z-plane.”

**Sources:**

- Alan V. Oppenheim and Ronald W. Schafer, Discrete-Time Signal Processing (2009)

### Continued-fraction ratios stabilize three-term recurrences and minimal solutions

**Remember:** Evaluating ratios y<sub>n</sub>/y<sub>n−1</sub> as continued fractions prevents overflow and converges iff a minimal solution exists.

*Makes the theorem clean to state or prove.* Rank \#954. MSC 65Q30 (Numerical aspects of recurrence relations), 65D20, 40A15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A generalized continued fraction b<sub>0</sub> + a<sub>1</sub>/(b<sub>1</sub> + a<sub>2</sub>/(b<sub>2</sub> + ⋯)) has numerators A<sub>n</sub> and denominators B<sub>n</sub> satisfying the same three-term linear recurrence y<sub>n</sub> = b<sub>n</sub> y<sub>n−1</sub> + a<sub>n</sub> y<sub>n−2</sub>, with convergent ratios evaluated safely via Lentz's ratio iteration.

**Problem.** Pincherle's theorem shows that a three-term recurrence admits a minimal solution if and only if its associated continued fraction converges, and ratio-based evaluation computes special functions (Bessel, incomplete gamma) without intermediate overflow or underflow.

**How the definition helps.** Factoring out the rapidly growing scale of A<sub>n</sub> and B<sub>n</sub> into their ratio r<sub>n</sub> = y<sub>n</sub>/y<sub>n−1</sub> eliminates exponential overflow automatically (our own). Whenever a minimal solution exists, its ratio equals the tail continued fraction, turning unstable forward stepping into a convergent tail evaluation (our own).

**Wikipedia:** [Continued fraction](https://en.wikipedia.org/wiki/Continued_fraction). It says: “A continued fraction is a mathematical expression written as a fraction whose denominator contains a sum involving another fraction, which may itself be a simple or a continued fraction. In complex analysis and numerical analysis, the general case is usually referred to by the unqualified term continued fraction.”

**Sources:**

- Walter Gautschi, Computational aspects of three-term recurrence relations, SIAM Review 9 (1967)

### Characteristic roots turn linear recurrences into explicit powers

**Remember:** Trying a<sub>n</sub> = r<sup>n</sup> converts a constant-coefficient recurrence into a polynomial whose roots span all solutions.

*True by definition.* Rank \#9824. MSC 65Q10 (Numerical methods for difference equations), 39A06, 12H10. arXiv math.NA, math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a homogeneous order-d linear recurrence a<sub>n+d</sub> + c<sub>d−1</sub>a<sub>n+d−1</sub> + … + c<sub>0</sub> a<sub>n</sub> = 0 with constant coefficients, its characteristic polynomial is p(r) = r<sup>d</sup> + c<sub>d−1</sub>r<sup>d−1</sup> + … + c<sub>0</sub>.

**Problem.** When p has d distinct roots r<sub>1</sub>, …, r<sub>d</sub>, every solution is uniquely a linear combination a<sub>n</sub> = ∑ k<sub>i</sub> r<sub>i</sub><sup>n</sup>; all solutions stay bounded as n → ∞ if and only if \|r<sub>i</sub>\| ≤ 1 with unit-circle roots simple.

**How the definition helps.** Substituting a<sub>n</sub> = r<sup>n</sup> factors out r<sup>n</sup> and leaves p(r) = 0 identically (our own). Distinct roots yield a nonzero Vandermonde determinant on the first d entries, so their powers form a basis of the d-dimensional solution space and immediately reveal numerical growth or decay (our own).

**Wikipedia:** [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients). It says: “Solutions to such recurrence relations of higher order are found by systematic means, often using the fact that a<sub>n</sub> = r<sup>n</sup> is a solution for the recurrence exactly when t = r is a root of the characteristic polynomial.”

**Sources:**

- S. Elaydi, An Introduction to Difference Equations, 3rd ed., Springer (2005)

### Truncated SVD regularization stabilizes first-kind integral inversion

**Remember:** Dropping singular modes below the noise threshold stops 1/σ<sub>k</sub> blow-up with an explicit bias-variance bound.

*Rules out counterexamples.* Rank \#295. MSC 65R30 (Numerical methods for ill-posed problems for integral equations), 65F22, 15A18. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given the singular value decomposition A = U Σ V\* of a discretized first-kind integral operator, truncated SVD (TSVD) regularization approximates A⁻¹ b by summing only the first k spectral components ∑<sub>i=1</sub><sup>k</sup> (u<sub>i</sub>\* b / σ<sub>i</sub>) v<sub>i</sub>.

**Problem.** Because singular values σ<sub>i</sub> of compact integral kernels decay rapidly to zero, truncating at k where σ<sub>k</sub> balances noise level δ bounds noise amplification by δ/σ<sub>k</sub> while leaving only the smooth projection tail error.

**How the definition helps.** Rotating input and output spaces by U and V diagonalizes the coupled integral matrix into independent scalar channels σ<sub>i</sub>, cleanly separating well-determined smooth modes from noise-dominated oscillatory modes (our own).

**Wikipedia:** [Singular value decomposition](https://en.wikipedia.org/wiki/Singular_value_decomposition). It says: “Specifically, the singular value decomposition of an m×n complex matrix M is a factorization of the form M=UΣV∗, where U is an m×m complex unitary matrix, Σ is an m×n rectangular diagonal matrix with non-negative real numbers on the diagonal, V is an n×n complex unitary matrix.”

**Sources:**

- Per Christian Hansen, Rank-Deficient and Discrete Ill-Posed Problems (1998)

### Nodal collocation replaces double Galerkin integrals by single quadratures

**Remember:** Enforcing (I − K)u<sub>n</sub> = f at n nodes builds an n×n integral system using single integrals instead of double ones.

*Makes the theorem clean to state or prove.* Rank \#5030. MSC 65R20 (Numerical methods for integral equations), 65N38, 45L05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A collocation method for an integral equation (I − K)u = f seeks u<sub>n</sub> in an n-dimensional trial space (such as piecewise polynomials) by requiring the equation to hold pointwise at n chosen collocation nodes t<sub>1</sub>, …, t<sub>n</sub>.

**Problem.** Collocation acts as a projection method P<sub>n</sub>(I − K)u<sub>n</sub> = P<sub>n</sub> f with interpolation projector P<sub>n</sub>, achieving optimal polynomial convergence order while cutting assembly cost dramatically compared to Galerkin double integration.

**How the definition helps.** Testing against Dirac point functionals δ<sub>t<sub>i</sub></sub> instead of basis functions removes the outer integral completely (our own). Whenever the interpolation projections P<sub>n</sub> converge pointwise to the identity on the compact range of K, operator stability (I − P<sub>n</sub> K)⁻¹ follows immediately for sufficiently large n (our own).

**Wikipedia:** [Collocation method](https://en.wikipedia.org/wiki/Collocation_method). It says: “The idea is to choose a finite-dimensional space of candidate solutions (usually polynomials up to a certain degree) and a number of points in the domain (called collocation points), and to select that solution which satisfies the given equation at the collocation points.”

**Sources:**

- Kendall E. Atkinson, The Numerical Solution of Integral Equations of the Second Kind (1997)

### Nyquist encirclements of −1 count unstable closed-loop poles via argument principle

**Remember:** The open-loop curve's winding number around −1 counts unstable zeros of 1 + L(s) directly as Z = P + N.

*True by definition.* Rank \#2539. MSC 65S05 (Graphical methods in numerical analysis), 93D15, 30E20. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Nyquist stability criterion evaluates the open-loop frequency response L(s) along the closed Bromwich contour enclosing the right half-plane and counts the net clockwise encirclements N of the critical point −1 + 0i.

**Problem.** Without ever factoring the closed-loop characteristic polynomial 1 + L(s) = 0, the number of unstable right-half-plane closed-loop poles equals Z = P + N (where P is the known count of open-loop unstable poles), working even for irrational time-delay systems.

**How the definition helps.** By Cauchy's argument principle, the winding number of 1 + L(s) around 0 equals the winding number of L(s) around −1 and counts zeros minus poles inside the right half-plane identically (our own). Distance from the curve to −1 immediately quantifies robustness margins.

**Wikipedia:** [Nyquist stability criterion](https://en.wikipedia.org/wiki/Nyquist_stability_criterion). It says: “Because it only looks at the Nyquist plot of the open loop systems, it can be applied without explicitly computing the poles and zeros of either the closed-loop or open-loop system (although the number of each type of right-half-plane singularities must be known).”

**Sources:**

- Harry Nyquist, Regeneration theory, Bell System Technical Journal 11 (1932)

### Voxel vertex sign bits classify all 3D isosurface patches via a finite lookup table

**Remember:** Encoding 8 cube corner signs collapses all 256 local isosurface topologies to 15 symmetry cases for O(N) meshing.

*True by definition.* Rank \#4734. MSC 65S05 (Graphical methods in numerical analysis), 65D18, 68U05. arXiv math.NA, cs.GR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Marching cubes extracts a triangulated level surface {f(x, y, z) = c} from a 3D scalar grid by thresholding the 8 corner values of each voxel cell into an 8-bit sign mask, looking up the local triangle topology from 15 rotation-reflection classes, and placing vertices along sign-changing edges by linear interpolation.

**Problem.** Arbitrarily intricate implicit 3D contours and medical CT/MRI isosurfaces are meshed in a single O(N) parallel pass over voxels with linear interpolation accuracy along every grid edge.

**How the definition helps.** Because the intermediate value theorem guarantees an isosurface crosses a cube edge whenever its endpoints have opposite signs, the 2<sup>8</sup> = 256 binary corner labelings enumerate every possible local surface patch finitely (our own). Careful disambiguation of saddle faces ensures a watertight manifold mesh.

**Wikipedia:** [Marching cubes](https://en.wikipedia.org/wiki/Marching_cubes). It says: “Marching cubes is a computer graphics algorithm, published in the 1987 SIGGRAPH proceedings by Lorensen and Cline, for extracting a polygonal mesh of an isosurface from a three-dimensional discrete scalar field (the elements of which are sometimes called voxels).”

**Sources:**

- William E. Lorensen and Harvey E. Cline, Marching cubes: A high resolution 3D surface construction algorithm, SIGGRAPH (1987)

### Root-locus angle geometry traces closed-loop poles across all feedback gains

**Remember:** A point s solves 1 + K G(s) = 0 iff angles from zeros minus poles equal an odd multiple of π, fixing all paths.

*True by definition.* Rank \#5480. MSC 65S05 (Graphical methods in numerical analysis), 93B55, 65H04. arXiv math.NA, eess.SY. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Root locus analysis graphs the trajectories of all roots of 1 + K G(s) = 0 in the complex s-plane as a scalar gain parameter K varies from 0 to ∞, characterized geometrically by the phase condition arg G(s) ≡ π (mod 2π).

**Problem.** Starting from open-loop poles (K = 0) and ending at open-loop zeros or straight asymptotes (K → ∞), the exact gain range preserving left-half-plane stability and damping ratios is read off directly without solving high-degree polynomials at every K.

**How the definition helps.** Splitting 1 + K G(s) = 0 into magnitude \|G(s)\| = 1/K and angle arg G(s) = (2k + 1)π decouples the curve's geometry completely from the gain value K (our own). Once the angle-condition curve is sketched, K at any point follows from a single product of distances.

**Wikipedia:** [Root locus analysis](https://en.wikipedia.org/wiki/Root_locus_analysis). It says: “In control theory and stability theory, root locus analysis is a graphical method for examining how the roots of a linear time-invariant (LTI) system change with variation of a certain system parameter, commonly a gain within a feedback system.”

**Sources:**

- Walter R. Evans, Graphical analysis of control systems, Trans. AIEE 67 (1948)

### Nullclines divide the phase plane into sign-definite regions locating equilibria

**Remember:** Curves where x′ = 0 and y′ = 0 meet at equilibria and fix flow quadrants in every region to build trapping sets.

*True by definition.* Rank \#4639. MSC 65S05 (Graphical methods in numerical analysis), 34C05. arXiv math.NA, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a planar autonomous ODE system x′ = f(x, y), y′ = g(x, y), the x-nullcline {f = 0} and y-nullcline {g = 0} are the zero-growth curves along which trajectories move purely vertically or purely horizontally.

**Problem.** Equilibrium points are precisely the intersections of all nullclines, and the open regions bounded by nullclines have constant signs of (x′, y′), enabling geometric construction of positively invariant trapping regions and Poincaré–Bendixson limit-cycle proofs.

**How the definition helps.** By continuity, f and g cannot change sign without crossing a nullcline, so evaluating a single test point per region fixes the qualitative flow direction across the entire phase plane without solving the ODE (our own).

**Wikipedia:** [Nullcline](https://en.wikipedia.org/wiki/Nullcline). It says: “The j'th nullcline is the geometric shape for which xj′=0. The equilibrium points of the system are located where all of the nullclines intersect.”

**Sources:**

- Steven H. Strogatz, Nonlinear Dynamics and Chaos (2015)

### Mohr's circle reads eigenvalues and shear maxima of 2×2 symmetric tensors visually

**Remember:** Rotating a 2×2 symmetric tensor traces a circle in normal-shear space whose axis intercepts are its eigenvalues.

*True by definition.* Rank \#3001. MSC 65S05 (Graphical methods in numerical analysis), 15A18, 74B05. arXiv math.NA, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Mohr's circle plots the transformed normal and shear components (σ\_θ, τ\_θ) of a 2×2 symmetric tensor under plane rotation by angle θ as points on the circle centered at ((σ<sub>x</sub> + σ<sub>y</sub>)/2, 0) with radius √(((σ<sub>x</sub> − σ<sub>y</sub>)/2)² + τ<sub>xy</sub>²).

**Problem.** Principal eigenvalues, principal eigenvector rotation angles (at double angle 2θ), trace invariance, and maximum shear stress all read off visually by ruler and compass without solving the characteristic quadratic.

**How the definition helps.** Double-angle trigonometric identities rewrite the orthogonal similarity rotation R(θ)ᵀ S R(θ) as a parametric circle of angle 2θ around the mean trace (our own). The horizontal intercepts where τ\_θ = 0 immediately equal the eigenvalues (σ<sub>1</sub>, σ<sub>2</sub>), while the circle's top equals the maximal shear (σ<sub>1</sub> − σ<sub>2</sub>)/2.

**Wikipedia:** [Mohr's circle](https://en.wikipedia.org/wiki/Mohr%27s_circle). It says: “Mohr's circle is a two-dimensional graphical representation of the transformation law for the Cauchy stress tensor. Mohr's circle can also be used to find the principal planes and the principal stresses in a graphical representation.”

**Sources:**

- Stephen P. Timoshenko and J. N. Goodier, Theory of Elasticity (1970)

### Möbius Smith charts map the entire passive impedance half-plane into the unit disk

**Remember:** Mapping Γ = (z − 1)/(z + 1) packs Re(z) ≥ 0 inside \|Γ\| ≤ 1 so transmission-line shifts become simple rotations.

*True by definition.* Rank \#4877. MSC 65S05 (Graphical methods in numerical analysis), 30C20. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Smith chart is a circular graphical nomogram obtained by applying the Möbius transformation Γ = (z − 1)/(z + 1) to normalized complex impedance z = r + ix, mapping constant-resistance and constant-reactance lines into orthogonal circles inside the unit disk.

**Problem.** Every passive impedance (0 ≤ r &lt; ∞, −∞ &lt; x &lt; ∞) fits inside a bounded unit circle, where moving along a lossless transmission line reduces to simple circular rotation around the origin and inverting impedance to admittance is a 180° reflection.

**How the definition helps.** Möbius transformations map generalized circles to circles while preserving right angles conformally and sending the right half-plane bijectively onto the unit disk (our own). Expressing reflection coefficient Γ = \|Γ\|e<sup>iφ</sup> turns hyperbolic tangent impedance formulas into rigid rotations (our own).

**Wikipedia:** [Smith chart](https://en.wikipedia.org/wiki/Smith_chart). It says: “The Smith chart is a circular nomogram used in radio frequency (RF) engineering to solve transmission line and impedance-matching problems. It plots a complex reflection coefficient (Γ) on a grid of normalized electrical impedance (z).”

**Sources:**

- Phillip H. Smith, Transmission line calculator, Electronics 12 (1939)

### Planimeters trace a boundary to integrate a unit-curl field via Green's theorem

**Remember:** An orthogonal wheel rolled around ∂Ω records ∮ (x dy − y dx)/2, reading exact 2D area from a 1D perimeter trace.

*True by definition.* Rank \#3144. MSC 65S05 (Graphical methods in numerical analysis), 26B20, 65D30. arXiv math.NA, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A planimeter is a mechanical linkage whose tracing pin traverses the closed boundary ∂Ω of a planar region while a wheel oriented perpendicular to the tracer arm integrates the signed normal displacement along the loop.

**Problem.** The net wheel rotation after one closed circuit around any arbitrarily curved planar shape equals the exact enclosed 2D area, independent of the shape's irregularities or parameterization.

**How the definition helps.** The linkage constrains the wheel's infinitesimal roll to equal the line integral of a vector field (P, Q) with constant curl ∂Q/∂x − ∂P/∂y = 1, so Green's theorem equates the closed 1D boundary integral identically to ∬\_Ω 1 dA (our own).

**Wikipedia:** [Planimeter](https://en.wikipedia.org/wiki/Planimeter). It says: “The operation of a linear planimeter can be justified by applying Green's theorem, though the design of the major varieties predates the theorem's proof.”

**Sources:**

- Robert L. Foote, Geometry of the Prytz planimeter, Rep. Math. Phys. 42 (1998)

### Alignment scales turn three-variable equations into a straight line

**Remember:** Encoding F(u, v, w) = 0 as det\[(x<sub>1</sub>(u), y<sub>1</sub>(u), 1); …\] = 0 makes solutions collinear points on three scales.

*True by definition.* Rank \#3911. MSC 65S05 (Graphical methods in numerical analysis). arXiv math.NA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An alignment nomogram for F(u, v, w) = 0 plots three graduated curves (x<sub>1</sub>(u), y<sub>1</sub>(u)), (x<sub>2</sub>(v), y<sub>2</sub>(v)), and (x<sub>3</sub>(w), y<sub>3</sub>(w)) in the plane such that F(u, v, w) = 0 holds exactly when the 3 × 3 Massau determinant of their homogeneous coordinates (x<sub>i</sub>, y<sub>i</sub>, 1) vanishes.

**Problem.** Whenever three scale points are collinear along a straightedge (isopleth), their parameter values (u, v, w) satisfy F(u, v, w) = 0, solving for the third variable graphically from any two.

**How the definition helps.** Three points (x<sub>i</sub>, y<sub>i</sub>) in the plane lie on a single line if and only if the 3 × 3 matrix with rows (x<sub>i</sub>, y<sub>i</sub>, 1) has determinant zero (our own). Casting F(u, v, w) = 0 into Massau determinant form therefore reduces root-solving to laying a straightedge across two known marks (our own).

**Wikipedia:** [Nomogram](https://en.wikipedia.org/wiki/Nomogram). It says: “The result is obtained by laying a straightedge across the known values on the scales and reading the unknown value from where it crosses the scale for that variable.”

**Sources:**

- M. d'Ocagne, Traité de Nomographie, Gauthier-Villars (1899)

### Splitting composite DFTs recursively cuts FFT cost to O(N log N)

**Remember:** Factoring an N-point DFT into even- and odd-indexed half-size DFTs via root symmetry drops cost to O(N log N).

*True by definition.* Rank \#825. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms), 65Y20, 97N70. arXiv math.NA, cs.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Cooley–Tukey radix-2 FFT splits an N-point discrete Fourier transform (N = 2M) into the M-point DFT of its even-indexed samples E<sub>k</sub> and odd-indexed samples O<sub>k</sub>, recombining X<sub>k</sub> = E<sub>k</sub> + ω<sub>N</sub><sup>k</sup> O<sub>k</sub> and X<sub>k+M</sub> = E<sub>k</sub> − ω<sub>N</sub><sup>k</sup> O<sub>k</sub>.

**Problem.** For any power-of-two (or smooth composite) length N, the exact discrete Fourier transform is computed in O(N log N) arithmetic operations instead of O(N²).

**How the definition helps.** Because (ω<sub>N</sub><sup>2</sup>)<sup>mk</sup> = ω<sub>M</sub><sup>mk</sup> and ω<sub>N</sub><sup>k+M</sup> = −ω<sub>N</sub><sup>k</sup>, each pair of frequencies reuses the same two half-size transforms with one twiddle multiplication (our own). The recurrence T(N) = 2T(N/2) + O(N) immediately solves to O(N log N) (our own).

**Wikipedia:** [Cooley–Tukey FFT algorithm](https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm). It says: “It re-expresses the discrete Fourier transform (DFT) of an arbitrary composite size N = N<sub>1</sub> N<sub>2</sub> in terms of N<sub>1</sub> smaller DFTs of sizes N<sub>2</sub>, recursively, to reduce the computation time to O(N log N) for highly composite N (smooth numbers).”

**Sources:**

- J. W. Cooley and J. W. Tukey, An algorithm for the machine calculation of complex Fourier series, Math. Comp. 19 (1965) 297–301

### Cardinal sinc shifts reconstruct bandlimited signals from 1/(2B)-spaced samples

**Remember:** Expanding a \[−B, B\]-bandlimited spectrum in Fourier series makes its inverse transform the exact cardinal sinc sum.

*True by definition.* Rank \#537. MSC 65T40 (Numerical methods for trigonometric approximation and interpolation), 94A20, 42A38. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Nyquist–Shannon sampling theorem states that if a finite-energy signal f has Fourier transform supported inside \[−B, B\], then f is determined uniquely by its samples f(n/(2B)) via the Whittaker–Shannon sinc series f(t) = ∑<sub>n=−∞</sub><sup>∞</sup> f(n/(2B)) sinc(2Bt − n).

**Problem.** Every bandlimited continuous function can be represented and processed without loss by discrete uniformly spaced samples at rate ≥ 2B, making digital signal processing and sinc numerical methods exact.

**How the definition helps.** Expanding the compactly supported spectrum f̂(ω) as a Fourier series on \[−B, B\] shows its Fourier coefficients are literally the samples f(n/(2B)) (our own). Multiplying by the box indicator 1<sub>\[−B, B\]</sub> and taking the inverse Fourier transform yields convolution with sinc immediately (our own).

**Wikipedia:** [Nyquist–Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem). It says: “In the case of uniformly spaced (periodic) sampling, it establishes a sufficient condition on the sample rate that permits a discrete sequence of samples to capture all the information from a continuous-time signal of finite bandwidth, such that the original signal can be reconstructed exactly from those samples.”

**Sources:**

- Claude E. Shannon, Communication in the presence of noise, Proc. IRE 37 (1949)

### The DFT diagonalizes circulant matrices, cutting circular convolution to O(N log N)

**Remember:** Fourier vectors diagonalize cyclic shifts, turning N-point circular convolution into pointwise FFT products.

*True by definition.* Rank \#1296. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms), 15B05, 65Y20. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The circular convolution (x ⊛ y)<sub>n</sub> = ∑<sub>m=0</sub><sup>N−1</sup> x<sub>m</sub> y<sub>(n−m) mod N</sub> is multiplication by a circulant matrix C<sub>x</sub> whose columns are cyclic shifts of x, which diagonalizes as C<sub>x</sub> = F\* diag(Fx) F under the unitary DFT F.

**Problem.** Both circular convolution and zero-padded linear convolution (including polynomial multiplication and finite-impulse-response filtering) execute in O(N log N) operations via three FFTs instead of O(N²) direct sums.

**How the definition helps.** Because the cyclic shift matrix S multiplies each Fourier vector (1, ω<sup>k</sup>, …, ω<sup>(N−1)k</sup>)ᵀ by the scalar ω<sup>k</sup>, every polynomial C<sub>x</sub> = ∑ x<sub>m</sub> S<sup>m</sup> has eigenvalues equal to the DFT of x immediately (our own).

**Wikipedia:** [Circular convolution](https://en.wikipedia.org/wiki/Circular_convolution). It says: “Circular convolution, also known as cyclic convolution, is a special case of periodic convolution, which is the convolution of two periodic functions that have the same period. In that context, circular convolution plays an important role in maximizing the efficiency of a certain kind of common filtering operation.”

**Sources:**

- Charles Van Loan, Computational Frameworks for the Fast Fourier Transform (1992)

### Even-symmetric DCT reflection removes boundary jumps to compact signal energy

**Remember:** Mirroring a block evenly removes periodic endpoint jumps, boosting decay from O(1/k) to O(1/k²) and powering JPEG.

*True by definition.* Rank \#1093. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms), 65T40, 94A08. arXiv math.NA, eess.SP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The discrete cosine transform (DCT-II) represents a finite real vector by projecting onto cosine modes cos(π(n + 1/2)k/N), equivalent to a real DFT of an even-symmetrically mirrored extension of double length.

**Problem.** Even reflection eliminates artificial jump discontinuities between the start and end of a finite signal block, achieving near-Karhunen–Loève energy compaction for smooth signals and diagonalizing the discrete Neumann Laplacian in O(N log N).

**How the definition helps.** Periodic extension of a non-periodic ramp creates a jump cliff whose Fourier coefficients decay slowly as O(1/k); reflecting evenly makes the extended function continuous (piecewise smooth), immediately boosting spectral decay to O(1/k²) and matching Neumann zero-slope boundaries (our own).

**Wikipedia:** [Discrete cosine transform](https://en.wikipedia.org/wiki/Discrete_cosine_transform). It says: “A discrete cosine transform (DCT) expresses a finite sequence of data points in terms of a sum of cosine functions oscillating at different frequencies. It is used in most digital media, including digital images (such as JPEG and HEIF), digital video (such as MPEG and H.26x), digital audio.”

**Sources:**

- Gilbert Strang, The discrete cosine transform, SIAM Review 41 (1999)

### Equispaced discrete orthogonality makes trigonometric interpolation a DFT projection

**Remember:** At N equispaced angles, complex exponentials stay orthogonal under finite sums, fixing interpolants via one FFT.

*True by definition.* Rank \#2811. MSC 65T40 (Numerical methods for trigonometric approximation and interpolation), 42A15, 65T50. arXiv math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Trigonometric interpolation finds the unique trigonometric polynomial p(x) = ∑<sub>k=−n</sub><sup>n</sup> c<sub>k</sub> e<sup>ikx</sup> passing through N = 2n + 1 equispaced samples on \[0, 2π), computing its coefficients c<sub>k</sub> directly via the discrete Fourier transform.

**Problem.** Unlike algebraic polynomial interpolation at equispaced nodes which diverges wildly (Runge phenomenon), trigonometric interpolation has logarithmic Lebesgue constant O(log N) and converges geometrically O(ρ<sup>−N</sup>) for analytic periodic functions.

**How the definition helps.** Because geometric sums ∑<sub>j=0</sub><sup>N−1</sup> e<sup>2πi(k−m)j/N</sup> = N δ<sub>k,m</sub> vanish whenever k ≢ m (mod N), the interpolation Vandermonde matrix is unitary up to √N, inverting in one FFT with condition number 1 (our own).

**Wikipedia:** [Trigonometric interpolation](https://en.wikipedia.org/wiki/Trigonometric_interpolation). It says: “For trigonometric interpolation, this function has to be a trigonometric polynomial, that is, a sum of sines and cosines of given periods. An important special case is when the given data points are equally spaced, in which case the solution is given by the discrete Fourier transform.”

**Sources:**

- Lloyd N. Trefethen, Approximation Theory and Approximation Practice (2013)

### Symmetric 1/√N scaling makes the discrete Fourier transform unitary

**Remember:** Scaling DFT entries by 1/√N gives orthonormal columns, making the adjoint the exact inverse and preserving energy.

*True by definition.* Rank \#8303. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The unitary N-point discrete Fourier transform has entries exp(−2πijk/N)/√N for j and k from 0 to N − 1. The factor 1/√N, the square root of the usual 1/N, gives every column length one.

**Problem.** The adjoint, the matrix formed by transposing and conjugating, inverts this discrete Fourier transform. The transform preserves the sum of squared magnitudes.

**How the definition helps.** Orthogonal columns of length one make the matrix unitary, so the adjoint is the inverse and squared magnitudes keep their sum (our own). Distinct columns are orthogonal because their inner product is a geometric sum of Nth roots of unity, which is zero (our own).

**Wikipedia:** [DFT matrix](https://en.wikipedia.org/wiki/DFT_matrix). It says: “choice here makes the resulting DFT matrix unitary”

**Sources:** none listed.

### Reverse-mode automatic differentiation computes exact gradients in O(1) passes

**Remember:** Replaying a scalar program's chain-rule graph backward computes all n exact derivatives in ≤ 5× forward cost.

*True by definition.* Rank \#1089. MSC 65Y15 (Packaged methods for numerical algorithms), 65D25, 65K10. arXiv math.NA, cs.LG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Reverse-mode automatic differentiation records the sequence of elementary operations of a scalar-valued program f: ℝ<sup>n</sup> → ℝ on a forward tape and propagates adjoint sensitivities ∂f/∂v<sub>i</sub> backward from the output to all n inputs via the chain rule.

**Problem.** By the Baur–Strassen theorem, the exact gradient ∇f(x) with respect to arbitrarily many parameters n is computed to machine precision in at most a small constant factor (≤ 5×) of the arithmetic cost of evaluating f(x) once, independent of n.

**How the definition helps.** Whereas forward-mode propagates one input perturbation per pass (costing O(n) passes for a gradient), backward accumulation propagates one scalar output sensitivity through each elementary edge once, collapsing vector-Jacobian products into a single reverse sweep (our own).

**Wikipedia:** [Automatic differentiation](https://en.wikipedia.org/wiki/Automatic_differentiation). It says: “Automatic differentiation exploits the fact that every computer calculation, no matter how complicated, executes a sequence of elementary arithmetic operations (addition, subtraction, multiplication, division, etc.) and elementary functions (exp, log, sin, cos, etc.). By applying the chain rule repeatedly to these operations, partial derivatives of arbitrary order can be computed.”

**Sources:**

- Andreas Griewank and Andrea Walther, Evaluating Derivatives: Principles and Techniques of Algorithmic Differentiation (2008)

### Associativity lets parallel prefix scans compute all N totals in O(log N) depth

**Remember:** Associativity of ⊕ unlocks a two-pass binary tree scan computing all N prefixes in O(log N) depth and O(N) work.

*True by definition.* Rank \#3062. MSC 65Y05 (Parallel numerical computation), 68W10. arXiv math.NA, cs.DC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given an associative binary operator ⊕ on a sequence x<sub>0</sub>, …, x<sub>N−1</sub>, the Blelloch parallel prefix scan computes all partial reductions y<sub>k</sub> = x<sub>0</sub> ⊕ ⋯ ⊕ x<sub>k</sub> via an up-sweep binary reduction tree followed by a down-sweep prefix distribution tree.

**Problem.** Apparent sequential loops—including carry-lookahead addition, first-order linear recurrences y<sub>k</sub> = a<sub>k</sub> y<sub>k−1</sub> + b<sub>k</sub>, and stream compaction—parallelize work-optimally in O(log N) depth and O(N) total operations.

**How the definition helps.** Associativity allows regrouping nested parentheses into balanced binary subtrees of height log<sub>2</sub> N, and linear recurrences become associative by embedding (a<sub>k</sub>, b<sub>k</sub>) into 2×2 affine composition matrices (our own).

**Wikipedia:** [Prefix sum](https://en.wikipedia.org/wiki/Prefix_sum). It says: “Abstractly, a prefix sum requires only a binary associative operator ⊕, making it useful for many applications from calculating well-separated pair decompositions of points to string processing.”

**Sources:**

- Guy E. Blelloch, Prefix sums and their applications, CMU Technical Report CMU-CS-90-190 (1990)

### Seven 2×2 block products break the O(n³) matrix multiply barrier

**Remember:** Computing a 2×2 block product with 7 instead of 8 recursive multiplications lowers complexity to O(n<sup>log<sub>2</sub> 7</sup>).

*True by definition.* Rank \#3051. MSC 65Y20 (Complexity and performance of numerical algorithms), 65F05. arXiv cs.DS, math.NA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Strassen's algorithm partitions two 2m × 2m matrices into m × m blocks and forms the product blocks from seven linear-combination block products M<sub>1</sub>, …, M<sub>7</sub> instead of the standard eight, applying the rule recursively.

**Problem.** Multiplying two n × n matrices over any ring requires only O(n<sup>log<sub>2</sub> 7</sup>) ≈ O(n<sup>2.807</sup>) arithmetic operations, strictly beating the classical O(n³) algorithm.

**How the definition helps.** The seven combinations use only addition, subtraction, and multiplication without commutativity, so they apply unchanged to matrix blocks (our own). Replacing 8 recursive subproblems of size n/2 by 7 turns the recurrence T(n) = 7T(n/2) + O(n²) into O(n<sup>log<sub>2</sub> 7</sup>) by the Master Theorem (our own).

**Wikipedia:** [Strassen algorithm](https://en.wikipedia.org/wiki/Strassen_algorithm). It says: “It is faster than the standard matrix multiplication algorithm for large matrices, with a better asymptotic complexity (O(n<sup>log<sub>2</sub> 7</sup>) versus O(n³)), although the naive algorithm is often better for smaller matrices.”

**Sources:**

- V. Strassen, Gaussian elimination is not optimal, Numer. Math. 13 (1969) 354–356

### Loop tiling boosts matrix arithmetic intensity from O(1) to O(√M) flops per word

**Remember:** Blocking loops into b×b cache tiles reuses each loaded word b ≈ √M times, matching Hong–Kung's I/O lower bound.

*True by definition.* Rank \#6692. MSC 65Y10 (Numerical algorithms for specific classes of architectures), 65F05. arXiv math.NA, cs.AR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Loop tiling (blocking) restructures nested numerical loops such as matrix multiplication into outer loops over b×b tiles and inner loops that complete all 2b³ operations on three resident b×b blocks before evicting them from fast memory of size M.

**Problem.** Total slow-memory data movement for n×n matrix multiplication drops from O(n³) to O(n³/√M), raising operational intensity by a factor of Θ(√M) so kernels saturate peak floating-point hardware rather than stalling on memory bandwidth.

**How the definition helps.** Choosing 3b² ≤ M keeps all three active tiles in cache simultaneously, extracting O(b³) flops from O(b²) memory transfers—a surface-to-volume ratio of b = Θ(√M) that matches Hong and Kung's I/O lower bound (our own).

**Wikipedia:** [Loop nest optimization](https://en.wikipedia.org/wiki/Loop_nest_optimization). It says: “One classical usage is to reduce memory access latency or the cache bandwidth necessary due to cache reuse for some common linear algebra algorithms. The technique used to produce this optimization is called loop tiling, also known as loop blocking or strip mine and interchange.”

**Sources:**

- Jia-Wei Hong and H. T. Kung, I/O complexity: The red-blue pebble game, STOC (1981)

### Montgomery R-scaled residues replace modular trial division with bit shifts

**Remember:** Scaling x to xR mod N lets adding mN zero low bits, turning division by odd N into power-of-two shifts.

*True by definition.* Rank \#5518. MSC 65Y04 (Numerical algorithms for computer arithmetic, etc.), 11Y16. arXiv math.NA, cs.CR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an odd modulus N and a power-of-two radix R &gt; N (with gcd(R, N) = 1), Montgomery form encodes each residue x as x̄ = xR mod N, defining Montgomery reduction REDC(t) = (t + ((t N′) mod R) N)/R mod N where N N′ ≡ −1 (mod R).

**Problem.** Every modular product and modular exponentiation executes using only additions, multiplications, and bit shifts by R, completely eliminating costly multi-precision trial division by N.

**How the definition helps.** Adding m N ≡ −t (mod R) makes t + m N divisible by R identically while leaving its value unchanged modulo N, so dividing by R is a zero-cost bit shift that recovers t R⁻¹ mod N directly (our own).

**Wikipedia:** [Montgomery modular multiplication](https://en.wikipedia.org/wiki/Montgomery_modular_multiplication). It says: “Montgomery modular multiplication relies on a special representation of numbers called Montgomery form. The algorithm uses the Montgomery forms of a and b to efficiently compute the Montgomery form of ab mod N. The efficiency comes from avoiding expensive division operations.”

**Sources:**

- Peter L. Montgomery, Modular multiplication without trial division, Math. Comp. 44 (1985)

### Odd-even cyclic reduction solves tridiagonal systems in O(log N) parallel depth

**Remember:** Eliminating odd rows in parallel leaves a half-size tridiagonal system, cutting parallel depth to O(log N).

*True by definition.* Rank \#6549. MSC 65Y05 (Parallel numerical computation), 65F05. arXiv math.NA, cs.DC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Cyclic reduction permutes a tridiagonal linear system into odd and even rows, eliminates all odd variables in parallel to form a Schur complement tridiagonal system of half the size on the even variables, and recurses until size 1 before back-substituting in parallel.

**Problem.** While the sequential Thomas algorithm takes O(N) serial steps, cyclic reduction solves an N×N tridiagonal system (and block-tridiagonal Poisson systems) in O(log N) parallel steps with O(N) total work.

**How the definition helps.** Because odd rows have no direct coupling to other odd rows in a tridiagonal graph, their diagonal block is purely diagonal and inverts embarrassingly in parallel at every reduction level (our own).

**Wikipedia:** [Cyclic reduction](https://en.wikipedia.org/wiki/Cyclic_reduction). It says: “Cyclic reduction is a numerical method for solving large linear systems by repeatedly splitting the problem. Each step eliminates even or odd rows and columns of a matrix and remains in a similar form. The elimination step is relatively expensive but splitting the problem allows parallel computation.”

**Sources:**

- Bill L. Buzbee, Gene H. Golub, and Clair W. Nielson, On direct methods for solving Poisson's equations, SIAM J. Numer. Anal. 7 (1970)

### Layered Level-1, 2, 3 BLAS isolate machine-tuned O(n³)-on-O(n²) compute kernels

**Remember:** Recasting LAPACK factorizations as blocked Level-3 GEMM calls delivers portable near-peak speed across hardware.

*Makes the theorem clean to state or prove.* Rank \#5725. MSC 65Y15 (Packaged methods for numerical algorithms), 65F05. arXiv math.NA, cs.MS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Basic Linear Algebra Subprograms (BLAS) stratify linear algebra primitives into Level 1 (O(n) vector-vector), Level 2 (O(n²) matrix-vector), and Level 3 (O(n³) matrix-matrix on O(n²) data) standard interfaces.

**Problem.** High-level libraries like LAPACK achieve portable near-peak performance on every new CPU or GPU merely by recasting LU, QR, and Cholesky algorithms as blocked calls to a vendor-tuned Level-3 GEMM kernel.

**How the definition helps.** Level-1 and Level-2 kernels perform O(1) flops per memory access and remain memory-bound; isolating O(n³)/O(n²) = O(n) arithmetic intensity inside Level-3 GEMM separates mathematical algorithm design cleanly from hardware-specific cache and SIMD tuning (our own).

**Wikipedia:** [Basic Linear Algebra Subprograms](https://en.wikipedia.org/wiki/Basic_Linear_Algebra_Subprograms). It says: “Basic Linear Algebra Subprograms (BLAS) is a specification that prescribes a set of low-level routines for performing common linear algebra operations such as vector addition, scalar multiplication, dot products, linear combinations, and matrix multiplication. Although the BLAS specification is general, BLAS implementations are often optimized for speed on a particular machine, so using them can bring substantial performance benefits.”

**Sources:**

- Jack J. Dongarra, Jeremy Du Croz, Sven Hammarling, and Iain S. Duff, A set of level 3 basic linear algebra subprograms, ACM Trans. Math. Softw. 16 (1990)

### The roofline bound min(peak, bandwidth × intensity) separates compute and memory

**Remember:** Comparing flops-per-byte intensity I against peak/bandwidth immediately diagnoses memory- vs compute-bound kernels.

*True by definition.* Rank \#8309. MSC 65Y20 (Complexity and performance of numerical algorithms), 65Y10. arXiv math.NA, cs.PF. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The roofline performance model bounds a numerical kernel's attainable floating-point throughput P (flops/sec) as a function of its operational intensity I (flops per byte transferred from memory) by P ≤ min(P<sub>peak</sub>, B<sub>peak</sub> × I).

**Problem.** Plotting kernels on a log-log throughput-versus-intensity chart separates memory-bandwidth-limited algorithms (like sparse matvecs) from compute-limited algorithms (like dense GEMM), pinpointing exactly which hardware ceiling blocks speedup.

**How the definition helps.** Total execution time cannot be smaller than either total flops divided by P<sub>peak</sub> or total bytes divided by B<sub>peak</sub>; taking the reciprocal yields the two-segment piecewise-linear roofline envelope immediately (our own).

**Wikipedia:** [Roofline model](https://en.wikipedia.org/wiki/Roofline_model). It says: “The resultant curve is effectively a performance bound under which kernel or application performance exists, and includes two platform-specific performance ceilings: a ceiling derived from the memory bandwidth and one derived from the processor's peak performance.”

**Sources:**

- Samuel Williams, Andrew Waterman, and David Patterson, Roofline: An insightful visual performance model for multicore architectures, Comm. ACM 52 (2009)

### Systolic arrays execute dense linear algebra in O(n) time with local neighbor wires

**Remember:** Pulsing matrix entries through a 2D multiply-add mesh computes AB and LU in O(n) cycles with O(1) wire length.

*True by definition.* Rank \#5211. MSC 65Y10 (Numerical algorithms for specific classes of architectures), 65Y05, 68W35. arXiv math.NA, cs.AR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A systolic array is a regular 1D or 2D grid of simple processing cells where data streams rhythmically from nearest neighbor to nearest neighbor on each clock tick, performing local multiply-accumulate operations on every beat without global broadcast buses.

**Problem.** Matrix multiplication, banded LU factorization, and convolutions run in O(n) clock cycles with O(n²) throughput while keeping interconnect wire lengths O(1) and reusing each boundary-fetched memory word n times inside the array (powering modern TPUs and NPUs).

**How the definition helps.** Aligning arrival times of matrix rows and columns geometrically ensures every pair a<sub>ik</sub>, b<sub>kj</sub> meets at cell (i, j) on the exact cycle needed, converting memory-bandwidth bottlenecks into regular local pipelines (our own).

**Wikipedia:** [Systolic array](https://en.wikipedia.org/wiki/Systolic_array). It says: “Each node or DPU independently computes a partial result as a function of the data received from its upstream neighbours, stores the result within itself and passes it downstream. They were independently invented by H. T. Kung and Charles Leiserson who described arrays for many dense linear algebra computations.”

**Sources:**

- H. T. Kung and Charles E. Leiserson, Systolic arrays (for VLSI), Sparse Matrix Proceedings (1978)

### TwoSum recovers the exact rounding error of a + b in six adds

**Remember:** Setting s = fl(a + b) and t = (a − (s − v)) + (b − v) with v = fl(s − a) yields exact a + b = s + t.

*True by definition.* Rank \#9894. MSC 65Y04 (Numerical algorithms for computer arithmetic, etc.), 65G50. arXiv cs.NA, math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In round-to-nearest floating-point arithmetic, Knuth's 2Sum algorithm computes s = fl(a + b), then v = fl(s − a) and t = fl((a − fl(s − v)) + (b − v)) using six additions and no branches.

**Problem.** Absent overflow, the pair (s, t) satisfies the exact real identity s + t = a + b, so t is the exact round-off error of fl(a + b).

**How the definition helps.** By Sterbenz-style exact subtraction of nearby floats, fl(s − a) captures the part of b that survived into s, and subtracting it recovers the exact low-order bits lost from both a and b (our own). Unlike Fast2Sum, the symmetric formula avoids needing \|a\| ≥ \|b\| (our own).

**Wikipedia:** [2Sum](https://en.wikipedia.org/wiki/2Sum). It says: “2Sum is a floating-point algorithm for computing the exact round-off error in a floating-point addition operation.”

**Sources:**

- D. E. Knuth, The Art of Computer Programming, Vol. 2: Seminumerical Algorithms, 3rd ed., Addison-Wesley (1997)
- O. Møller, Quasi double-precision in floating point addition, BIT 5 (1965) 37–50

### Recursive Gaussian updates make the Kalman filter an exact O(1)-memory estimator

**Remember:** Because Gaussians stay closed under linear updates, propagating (mean, covariance) yields exact Bayesian inference.

*True by definition.* Rank \#214. MSC 65Z05 (Applications to the sciences), 93E11, 62M20. arXiv math.NA, math.OC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The Kalman filter tracks the hidden state of a linear-Gaussian dynamical system by alternating a predict step (propagating state mean and error covariance through dynamics) with a measurement update weighted by the optimal Kalman gain K = P Hᵀ (H P Hᵀ + R)⁻¹.

**Problem.** Using only the current mean and covariance (O(1) history storage), the Kalman filter produces the exact minimum-mean-squared-error Bayesian posterior estimate over all past noisy measurements in real time.

**How the definition helps.** Because the family of multivariate normal distributions is algebraically closed under linear transformations and Gaussian conditioning, the full posterior over all past data compresses without loss into two finite moments (μ<sub>t</sub>, P<sub>t</sub>) updated via Schur complements (our own).

**Wikipedia:** [Kalman filter](https://en.wikipedia.org/wiki/Kalman_filter). It says: “Kalman filtering (also known as linear quadratic estimation) is an algorithm that uses a series of measurements observed over time, including statistical noise and other inaccuracies, to produce estimates of unknown variables that tend to be more accurate than those based on a single measurement, by estimating a joint probability distribution over the variables for each time-step.”

**Sources:**

- R. E. Kalman, A new approach to linear filtering and prediction problems, J. Basic Eng. 82 (1960)

### Yee's staggered space-time grid keeps discrete Maxwell fields divergence-free

**Remember:** Placing E on cell edges, H on faces, and leapfrogging half-steps makes discrete div(curl) = 0 hold identically.

*True by definition.* Rank \#2791. MSC 65Z05 (Applications to the sciences), 65M06, 78M20. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Yee's FDTD lattice staggers electric field components E along the edges of a Cartesian grid and magnetic field components H across the faces, updating E and H alternately at half-integer time steps via centered differences.

**Problem.** The discrete divergence of the discrete curl vanishes identically to machine precision, guaranteeing that an initially divergence-free magnetic field satisfies div<sub>h</sub> B = 0 forever without divergence cleaning, while leapfrog stepping is second-order and dissipation-free.

**How the definition helps.** Each cell face's edge circulation sums into the enclosing cube's six faces with opposite orientations on every shared edge, canceling every term algebraically so div<sub>h</sub>(curl<sub>h</sub> E) ≡ 0 by geometry alone (our own).

**Wikipedia:** [Finite-difference time-domain method](https://en.wikipedia.org/wiki/Finite-difference_time-domain_method). It says: “The novelty of Yee's FDTD scheme, presented in his seminal 1966 paper, was to apply centered finite difference operators on staggered grids in space and time for each electric and magnetic vector field component in Maxwell's curl equations.”

**Sources:**

- Kane S. Yee, Numerical solution of initial boundary value problems involving Maxwell's equations in isotropic media, IEEE Trans. Antennas Propag. 14 (1966)

### Centered differences make Verlet steps reversible and symplectic

**Remember:** Advancing x<sub>n+1</sub> = 2x<sub>n</sub> − x<sub>n−1</sub> + h²a(x<sub>n</sub>) is time-reversible, symplectic, and second-order in one force call.

*True by definition.* Rank \#3780. MSC 65Z05 (Applications to the sciences), 65P10. arXiv math.NA, physics.comp-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For Newton's equation x″ = a(x), Störmer–Verlet integration replaces x″ by the centered second difference: x<sub>n+1</sub> − 2x<sub>n</sub> + x<sub>n−1</sub> = h² a(x<sub>n</sub>), equivalently a kick–drift–kick split in velocity form.

**Problem.** Verlet integration is second-order accurate, time-reversible, and symplectic on phase space, requiring only one force evaluation per step and preventing secular energy drift in molecular and orbital simulations.

**How the definition helps.** Swapping x<sub>n+1</sub> and x<sub>n−1</sub> leaves the centered recurrence unchanged, proving time reversibility and cancelling odd error powers (our own). In velocity-Verlet form, each step composes exact shear maps (drifts and kicks) of unit Jacobian, preserving the canonical 2-form automatically (our own).

**Wikipedia:** [Verlet integration](https://en.wikipedia.org/wiki/Verlet_integration). It says: “The Verlet integrator provides good numerical stability, as well as other properties that are important in physical systems such as time reversibility and preservation of the symplectic form on phase space, at no significant additional computational cost over the simple Euler method.”

**Sources:**

- L. Verlet, Computer "experiments" on classical fluids. I, Phys. Rev. 159 (1967) 98–103
- E. Hairer, C. Lubich, and G. Wanner, Geometric numerical integration illustrated by the Störmer–Verlet method, Acta Numerica 12 (2003) 399–450

### Staggered Arakawa C-grids eliminate checkerboard pressure modes in fluid flows

**Remember:** Storing pressure at centers and velocities on faces couples adjacent pressures over step h, killing checkerboards.

*Rules out counterexamples.* Rank \#7100. MSC 65Z05 (Applications to the sciences), 65N06, 76M20. arXiv math.NA, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Staggered fluid grids (such as the Arakawa C-grid and Marker-and-Cell grid) place scalar pressure/mass variables at cell centers while placing each velocity component on the cell faces perpendicular to that component.

**Problem.** Unlike collocated grids where a centered 2h pressure gradient is blind to alternating (−1)<sup>i+j</sup> checkerboard pressure oscillations, the staggered C-grid computes pressure gradients and velocity divergence over a single grid spacing h with no spurious pressure modes.

**How the definition helps.** Staggering makes the discrete divergence operator the exact negative transpose of the discrete gradient over spacing h, producing a compact five-point pressure Laplacian whose nullspace contains only physical constants rather than alternating checkerboards (our own).

**Wikipedia:** [Arakawa grids](https://en.wikipedia.org/wiki/Arakawa_grids). It says: “Staggering lets a model compute pressure gradients and the divergence of the flow over one grid interval instead of two, which improves the accuracy of short waves at no extra computational cost.”

**Sources:**

- Akio Arakawa and Vivian R. Lamb, Computational design of the basic dynamical processes of the UCLA general circulation model, Methods Comput. Phys. 17 (1977)

### Silverman–Toeplitz axioms characterize all limit-preserving transforms

**Remember:** Zero column limits, row sums → 1, and bounded row ℓ¹ norms characterize all limit-preserving matrix transforms.

*Rules out counterexamples.* Rank \#9094. MSC 65B10 (Numerical summation of series), 40C05. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A matrix summability method transforms a sequence (s<sub>j</sub>) into t<sub>i</sub> = ∑j a{i,j} s<sub>j</sub>. It is regular if t<sub>i</sub> → L whenever s<sub>j</sub> → L. The Silverman–Toeplitz conditions require lim<sub>i→∞</sub> a<sub>i,j</sub> = 0 for each j, lim<sub>i→∞</sub> ∑j a{i,j} = 1, and sup<sub>i</sub> ∑j \|a{i,j}\| &lt; ∞.

**Problem.** A linear matrix sequence transformation is regular if and only if it satisfies the three Silverman–Toeplitz conditions.

**How the definition helps.** Sufficiency splits s<sub>j</sub> − L into a finite head killed by zero column limits and an ε-small tail controlled by the uniform ℓ¹ row bound, while necessity tests basis sequences e<sub>j</sub>, the constant sequence 1, and uniform boundedness (our own). The theorem gives an instant checklist for Cesàro, Euler, and weighted-average accelerators (our own).

**Wikipedia:** [Silverman–Toeplitz theorem](https://en.wikipedia.org/wiki/Silverman%E2%80%93Toeplitz_theorem). It says: “An infinite matrix (a<sub>i,j</sub>)<sub>i,j∈ℕ</sub> with complex-valued entries defines a regular matrix summability method if and only if it satisfies all of the following properties: lim<sub>i→∞</sub> a<sub>i,j</sub> = 0, lim<sub>i→∞</sub> ∑<sub>j=0</sub><sup>∞</sup> a<sub>i,j</sub> = 1, sup<sub>i</sub> ∑<sub>j=0</sub><sup>∞</sup> \|a<sub>i,j</sub>\| &lt; ∞.”

**Sources:**

- O. Toeplitz, Über allgemeine lineare Mittelbildungen, Prace Mat.-Fiz. 22 (1911) 113–119

### Abel–Plana turns sums into exponentially decaying contour integrals

**Remember:** Integrating along the imaginary axis against (e<sup>2πt</sup> − 1)⁻¹ replaces divergent Euler–Maclaurin tails by an exact integral.

*True by definition.* Rank \#5431. MSC 65B15 (Euler-Maclaurin formula in numerical analysis), 65B10, 40D05. arXiv math.NA, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a function f holomorphic on Re(z) ≥ 0 with sub-exponential growth, the Abel–Plana formula writes ∑<sub>n=0</sub><sup>∞</sup> f(n) = ½ f(0) + ∫<sub>0</sub><sup>∞</sup> f(x) dx + i ∫<sub>0</sub><sup>∞</sup> (f(it) − f(−it)) / (e<sup>2πt</sup> − 1) dt.

**Problem.** Unlike Euler–Maclaurin's generally divergent asymptotic series, the Abel–Plana correction integral is exact and its denominator e<sup>2πt</sup> − 1 decays exponentially, allowing fast numerical evaluation of slowly convergent series.

**How the definition helps.** Applying Cauchy's residue theorem to π cot(πz) f(z) around the right half-plane and folding the upper and lower vertical paths onto the positive imaginary axis produces the exact Bose-like factor 1/(e<sup>2πt</sup> − 1) (our own). The hard work is verifying holomorphy and growth in Re(z) ≥ 0 (our own).

**Wikipedia:** [Abel–Plana formula](https://en.wikipedia.org/wiki/Abel%E2%80%93Plana_formula). It says: “It holds for functions f that are holomorphic in the region Re(z) ≥ 0, and satisfy a suitable growth condition in this region.”

**Sources:**

- F. W. J. Olver, Asymptotics and Special Functions, A K Peters (1997)

### Anderson acceleration minimizes combinations of recent fixed-point residuals

**Remember:** Choosing affine weights ∑ α<sub>i</sub> = 1 to minimize ‖∑ α<sub>i</sub> r<sub>k−i</sub>‖ turns sluggish fixed-point loops into a GMRES-like accelerator.

*True by definition.* Rank \#11301. MSC 65B05 (Extrapolation to the limit, deferred corrections), 65H10. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For fixed-point iteration x<sub>k+1</sub> = f(x<sub>k</sub>) with residual g<sub>k</sub> = f(x<sub>k</sub>) − x<sub>k</sub>, Anderson acceleration of depth m picks weights α<sub>0</sub>, …, α<sub>m</sub> summing to 1 that minimize ‖∑ α<sub>j</sub> g<sub>k−j</sub>‖<sub>2</sub> and sets x<sub>k+1</sub> = ∑ α<sub>j</sub> f(x<sub>k−j</sub>).

**Problem.** On linear problems f(x) = Mx + b with full history, Anderson acceleration is algebraically equivalent to GMRES, accelerating slowly convergent or even mildly divergent fixed-point iterations without forming Jacobians.

**How the definition helps.** Constraining ∑ α<sub>j</sub> = 1 keeps any fixed point x\* invariant under the affine combination, while minimizing the residual norm in the affine span matches the Krylov minimal-residual condition on linear maps (our own). The hard work in practice is managing conditioning of the small least-squares window (our own).

**Wikipedia:** [Anderson acceleration](https://en.wikipedia.org/wiki/Anderson_acceleration). It says: “In mathematics, Anderson acceleration, also called Anderson mixing, is a method for the acceleration of the convergence rate of fixed-point iterations.”

**Sources:**

- H. F. Walker and P. Ni, Anderson Acceleration for Fixed-Point Iterations, SIAM J. Numer. Anal. 49 (2011) 1715–1735

### EM's variational surrogate guarantees nondecreasing log-likelihood

**Remember:** Maximizing Q(θ\|θ<sub>t</sub>) = E\[log p(X, Z\|θ) \| X, θ<sub>t</sub>\] never decreases log p(X\|θ) because Jensen's gap is strictly nonnegative.

*True by definition.* Rank \#1751. MSC 65C20 (Probabilistic models, generic numerical methods in probability and statistics), 62F10. arXiv math.NA, stat.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For observed data X and latent variables Z, the Expectation–Maximization (EM) algorithm alternates the E-step Q(θ \| θ<sub>t</sub>) = E<sub>Z\|X,θ<sub>t</sub></sub>\[log p(X, Z \| θ)\] and the M-step θ<sub>t+1</sub> = argmax\_θ Q(θ \| θ<sub>t</sub>).

**Problem.** Every EM iteration monotonically increases (or preserves) the marginal observed log-likelihood: log p(X \| θ<sub>t+1</sub>) ≥ log p(X \| θ<sub>t</sub>), with no step-size tuning required.

**How the definition helps.** Writing log p(X \| θ) = Q(θ \| θ<sub>t</sub>) + KL(p(Z \| X, θ<sub>t</sub>) ‖ p(Z \| X, θ)) + const shows that maximizing Q increases the first term while the Kullback–Leibler divergence can only rise from 0 at θ = θ<sub>t</sub> (our own). Convergence is only to a stationary point, not necessarily the global maximum (our own).

**Wikipedia:** [Expectation–maximization algorithm](https://en.wikipedia.org/wiki/Expectation%E2%80%93maximization_algorithm). It says: “The EM iteration alternates between performing an expectation (E) step, which creates a function for the expectation of the log-likelihood evaluated using the current estimate for the parameters, and a maximization (M) step, which computes parameters maximizing the expected log-likelihood found on the E step.”

**Sources:**

- A. P. Dempster, N. M. Laird, and D. B. Rubin, Maximum Likelihood from Incomplete Data via the EM Algorithm, J. R. Stat. Soc. B 39 (1977) 1–38

### Multilevel Monte Carlo telescopes coupled paths to cut MSE cost

**Remember:** Telescoping E\[P<sub>0</sub>\] + ∑ E\[P\_ℓ − P<sub>ℓ−1</sub>\] on coupled Brownian paths cuts SDE Monte Carlo cost to O(ε⁻²).

*True by definition.* Rank \#8490. MSC 65C05 (Monte Carlo methods), 65C30. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a hierarchy of discretizations P<sub>0</sub>, …, P<sub>L</sub> with step sizes h\_ℓ = h<sub>0</sub> M⁻ˡ, multilevel Monte Carlo estimates E\[P<sub>L</sub>\] = E\[P<sub>0</sub>\] + ∑<sub>ℓ=1</sub><sup>L</sup> E\[P\_ℓ − P<sub>ℓ−1</sub>\] by sampling each difference P\_ℓ − P<sub>ℓ−1</sub> using the same underlying Brownian path.

**Problem.** If coupled differences have variance V\_ℓ = O(h\_ℓ<sup>β</sup>) and cost C\_ℓ = O(h\_ℓ<sup>-γ</sup>) with β &gt; γ, optimizing sample counts per level achieves root-mean-square error ε at optimal complexity O(ε⁻²), matching unbiased zero-bias Monte Carlo.

**How the definition helps.** Linearity makes the telescoping sum exact for E\[P<sub>L</sub>\], while pathwise coupling causes V\_ℓ to shrink rapidly on fine levels so almost all samples run on cheap coarse grids (our own). The hard work is constructing strong couplings so β &gt; γ (our own).

**Wikipedia:** [Multilevel Monte Carlo method](https://en.wikipedia.org/wiki/Multilevel_Monte_Carlo_method). It says: “MLMC methods can greatly reduce the computational cost of standard Monte Carlo methods by taking most samples with a low accuracy and corresponding low cost, and only very few samples are taken at high accuracy and corresponding high cost.”

**Sources:**

- M. B. Giles, Multilevel Monte Carlo Path Simulation, Oper. Res. 56 (2008) 607–617

### Euler–Maruyama freezes drift and diffusion for strong ½, weak 1 order

**Remember:** Stepping Y<sub>n+1</sub> = Y<sub>n</sub> + a(Y<sub>n</sub>)Δt + b(Y<sub>n</sub>)ΔW<sub>n</sub> with ΔW<sub>n</sub> \~ N(0, Δt) gives strong SDE order ½ and weak expectation order 1.

*True by definition.* Rank \#5860. MSC 65C30 (Numerical solutions to stochastic differential and integral equations), 60H35. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an Itô SDE dX<sub>t</sub> = a(X<sub>t</sub>) dt + b(X<sub>t</sub>) dW<sub>t</sub>, the Euler–Maruyama method discretizes time with step Δt by Y<sub>n+1</sub> = Y<sub>n</sub> + a(Y<sub>n</sub>) Δt + b(Y<sub>n</sub>) ΔW<sub>n</sub>, where ΔW<sub>n</sub> = W\_{t<sub>n+1</sub>} − W<sub>t<sub>n</sub></sub> are independent N(0, Δt) increments.

**Problem.** Under Lipschitz and linear-growth conditions, Euler–Maruyama converges with strong pathwise order ½ (E\|X<sub>T</sub> − Y<sub>N</sub>\| = O(Δt<sup>1/2</sup>)) and weak distributional order 1 (\|E\[φ(X<sub>T</sub>)\] − E\[φ(Y<sub>N</sub>)\]\| = O(Δt)).

**How the definition helps.** Truncating the Itô–Taylor expansion drops the iterated stochastic integral ½ b b′ ((ΔW<sub>n</sub>)² − Δt) of root-mean-square size O(Δt), which sums in L² over 1/Δt steps to O(Δt<sup>1/2</sup>) strongly, while its zero mean makes expectations accurate to O(Δt) (our own). Lifting strong order to 1 requires adding that Milstein term (our own).

**Wikipedia:** [Euler–Maruyama method](https://en.wikipedia.org/wiki/Euler%E2%80%93Maruyama_method). It says: “In Itô calculus, the Euler–Maruyama method (also simply called the Euler method) is a method for the approximate numerical solution of a stochastic differential equation (SDE).”

**Sources:**

- P. E. Kloeden and E. Platen, Numerical Solution of Stochastic Differential Equations, Springer (1992)

### Coupling from the past coalesces chains for exact stationary samples

**Remember:** Coupling all states from −T until coalescence at t = 0 outputs an exact stationary draw with zero burn-in bias.

*True by definition.* Rank \#9504. MSC 65C40 (Numerical analysis or methods applied to Markov chains), 60J10, 60J22. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Coupling from the past (Propp–Wilson) evolves an ergodic finite Markov chain from every state simultaneously from time −T to 0 using shared random update maps φ<sub>t</sub>, doubling T while reusing the same maps at earlier times until all trajectories coalesce into a single state at t = 0.

**Problem.** Whenever coalescence occurs in finite time, the single coalesced state at time 0 is distributed \*exactly\* according to the stationary distribution π, with zero asymptotic approximation error.

**How the definition helps.** Reusing the same update maps back to −∞ means a chain started at −∞ must already lie in the state space at time −T, so it follows the coalesced path to the identical output at time 0 (our own). Monotone chains make tracking all states trivial by following only the top and bottom extremal states (our own).

**Wikipedia:** [Coupling from the past](https://en.wikipedia.org/wiki/Coupling_from_the_past). It says: “Contrary to many MCMC algorithms, coupling from the past gives in principle a perfect sample from the stationary distribution. It was invented by James Propp and David Wilson in 1996.”

**Sources:**

- J. G. Propp and D. B. Wilson, Exact sampling with coupled Markov chains and applications to statistical mechanics, Random Struct. Algorithms 9 (1996) 223–252

### Star discrepancy bounds quasi-Monte Carlo error via Koksma–Hlawka

**Remember:** Bounding worst box-share error D\*<sub>N</sub> separates integrand variation from point quality: \|err\| ≤ V<sub>HK</sub>(f) D\*<sub>N</sub>.

*Makes the theorem clean to state or prove.* Rank \#10148. MSC 65C05 (Monte Carlo methods), 65D30, 00A72. arXiv math.NA, math.NT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For points x<sub>1</sub>, …, x<sub>N</sub> in \[0, 1\]<sup>d</sup>, the star discrepancy D\*<sub>N</sub> is the supremum over all origin-anchored boxes \[0, u) of \|(count of x<sub>i</sub> in \[0, u))/N − vol(\[0, u))\|. Low-discrepancy sequences achieve D\*<sub>N</sub> = O((log N)<sup>d</sup> / N).

**Problem.** For every function f of bounded Hardy–Krause variation V<sub>HK</sub>(f), the quasi-Monte Carlo error satisfies \|N⁻¹∑ f(x<sub>i</sub>) − ∫ f\| ≤ V<sub>HK</sub>(f) D\*<sub>N</sub> (Koksma–Hlawka inequality), beating Monte Carlo's O(N<sup>−1/2</sup>) rate.

**How the definition helps.** Integration by parts on \[0, 1\]<sup>d</sup> expresses the quadrature error as an integral of the local discrepancy function against the mixed variation measure df (our own). Taking the supremum of local discrepancy pulls D\*<sub>N</sub> outside the integral, cleanly decoupling point design from the integrand (our own).

**Wikipedia:** [Low-discrepancy sequence](https://en.wikipedia.org/wiki/Low-discrepancy_sequence). It says: “A remarkable result, the Koksma–Hlawka inequality (stated below), shows that the error of such a method can be bounded by the product of two terms, one of which depends only on f, and the other one is the discrepancy of the set {x<sub>1</sub>, …, x<sub>N</sub>}.”

**Sources:**

- H. Niederreiter, Random Number Generation and Quasi-Monte Carlo Methods, SIAM (1992)

### Weighted particle resampling tracks nonlinear posteriors without grids

**Remember:** Representing posteriors as weighted Dirac particles ∑ w<sub>t</sub><sup>(i)</sup> δ\_{x<sub>t</sub><sup>(i)</sup>} and resampling prevents weight collapse.

*True by definition.* Rank \#6802. MSC 65C35 (Stochastic particle methods), 62M20, 93E11. arXiv math.NA, stat.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A particle filter (sequential Monte Carlo method) approximates the posterior distribution of a hidden Markov state x<sub>t</sub> given observations y<sub>1:t</sub> by an empirical measure ∑<sub>i=1</sub><sup>N</sup> w<sub>t</sub><sup>(i)</sup> δ\_{x<sub>t</sub><sup>(i)</sup>}, propagating particles through the state transition, reweighting by observation likelihood, and resampling proportionally to weights.

**Problem.** Unlike Kalman filters restricted to linear Gaussian models, particle filters converge to the exact Bayesian filtering posterior for arbitrary nonlinear, non-Gaussian state-space systems at rate O(N<sup>-1/2</sup>) independent of state dimension.

**How the definition helps.** Importance reweighting updates the empirical measure by Bayes' rule without evaluating normalizing integrals, while resampling duplicates high-weight particles and drops negligible ones to prevent weight degeneracy over time (our own). In very high dimensions, weight collapse still demands well-designed proposal kernels (our own).

**Wikipedia:** [Particle filter](https://en.wikipedia.org/wiki/Particle_filter). It says: “Particle filtering uses a set of particles (also called samples) to represent the posterior distribution of a stochastic process given the noisy and/or partial observations. The state-space model can be nonlinear and the initial state and noise distributions can take any form required.”

**Sources:**

- P. Del Moral, Feynman–Kac Formulae: Genealogical and Interacting Particle Systems with Applications, Springer (2004)

### Walk-on-spheres jumps to inscribed boundaries using mean-value harmony

**Remember:** Jumping Brownian paths to random points on inscribed spheres preserves harmonicity and hits ∂Ω in O(log(1/ε)) steps.

*True by definition.* Rank \#12484. MSC 65C35 (Stochastic particle methods), 65C05. arXiv math.NA, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** To solve Laplace's equation Δu = 0 on Ω with boundary data g, the walk-on-spheres (WoS) algorithm starts at x<sub>0</sub> = x, iteratively jumps to a uniformly random point x<sub>k+1</sub> on the largest sphere centered at x<sub>k</sub> contained in Ω, and stops once dist(x<sub>k</sub>, ∂Ω) &lt; ε to read off g.

**Problem.** Because a harmonic function equals its spherical average on every inscribed sphere, the stopped boundary expectation matches u(x) without any spatial mesh, terminating in O(log(1/ε)) expected steps.

**How the definition helps.** Rotational symmetry of Brownian motion guarantees its first exit distribution from any centered sphere is uniform, so replacing tiny time steps by whole-sphere jumps is exact in law for u(x<sub>k</sub>) (our own). The hard work shifts to fast closest-point distance queries to ∂Ω (our own).

**Wikipedia:** [Walk-on-spheres method](https://en.wikipedia.org/wiki/Walk-on-spheres_method). It says: “It relies on probabilistic interpretations of PDEs, and simulates paths of Brownian motion (or for some more general variants, diffusion processes), by sampling only the exit-points out of successive spheres, rather than simulating in detail the path of the process.”

**Sources:**

- M. E. Muller, Some Continuous Monte Carlo Methods for the Dirichlet Problem, Ann. Math. Stat. 27 (1956) 569–589

### Peano kernels write polynomial-exact errors as one integral of f<sup>(k)</sup>

**Remember:** Applying an error functional L killing degree &lt; k to Taylor's integral remainder yields L(f) = ∫ K(t) f<sup>(k)</sup>(t) dt directly.

*True by definition.* Rank \#7317. MSC 65D32 (Numerical quadrature and cubature formulas), 65D30, 65D05. arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** If a bounded linear error functional L on C<sup>k</sup>\[a, b\] vanishes on all polynomials of degree &lt; k, its Peano kernel is K(t) = L<sub>x</sub>\[(x − t)\_+<sup>k−1</sup> / (k − 1)!\], where (u)\_+ = max(u, 0).

**Problem.** Every such quadrature, interpolation, or differentiation error satisfies the exact representation L(f) = ∫<sub>a</sub><sup>b</sup> K(t) f<sup>(k)</sup>(t) dt, giving the sharp error bound \|L(f)\| ≤ (∫ \|K(t)\| dt) ‖f<sup>(k)</sup>‖<sub>∞</sub>.

**How the definition helps.** Substituting Taylor's formula with integral remainder f(x) = P<sub>k−1</sub>(x) + ∫<sub>a</sub><sup>b</sup> ((x − t)\_+<sup>k−1</sup>/(k − 1)!) f<sup>(k)</sup>(t) dt into L kills P<sub>k−1</sub> by hypothesis and pulls L inside the integral onto (x − t)\_+<sup>k−1</sup> (our own). When K does not change sign, the mean-value theorem collapses the bound to L(x<sup>k</sup>/k!) f<sup>(k)</sup>(ξ) (our own).

**Wikipedia:** [Peano kernel theorem](https://en.wikipedia.org/wiki/Peano_kernel_theorem). It says: “In numerical analysis, the Peano kernel theorem is a general result on error bounds for a wide class of numerical approximations (such as numerical quadratures), defined in terms of linear functionals.”

**Sources:**

- P. J. Davis and P. Rabinowitz, Methods of Numerical Integration, 2nd ed., Academic Press (1984)

### Tridiagonal Jacobi eigenvalues yield Gaussian nodes directly

**Remember:** Projecting multiplication by x onto degree &lt; n orthogonal polynomials turns Gaussian nodes into matrix eigenvalues.

*Makes the theorem clean to state or prove.* Rank \#6356. MSC 65D32 (Numerical quadrature and cubature formulas), 65F15. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Take a positive integrable weight on a bounded interval of positive length. The Jacobi matrix is multiplication by x on polynomials of degree below n, projected back onto that space, in the degree-ordered orthonormal basis.

**Problem.** The n nodes of the Gaussian integration rule are the eigenvalues of the Jacobi matrix.

**How the definition helps.** The projection discards only a multiple of the degree-n orthogonal polynomial. At a root of that polynomial the discarded term vanishes, so the basis values there form an eigenvector for that root. The vector is nonzero because the basis includes the constant polynomial. The n distinct roots are the Gaussian nodes, so they are all the eigenvalues (our own).

**Wikipedia:** [Gauss–Legendre quadrature](https://en.wikipedia.org/wiki/Gauss%E2%80%93Legendre_quadrature). It says: “They reduce the problem of computing the nodes of a Gaussian quadrature rule to the problem of finding the eigenvalues”

**Sources:**

- [Gene H. Golub and John H. Welsch. Calculation of Gauss quadrature rules (1969).](https://doi.org/10.1090/s0025-5718-69-99647-1)

### Strictly positive definite kernels interpolate arbitrary scattered data

**Remember:** Requiring φ(‖x<sub>i</sub> − x<sub>j</sub>‖) to be positive definite on any distinct sites makes scattered RBF interpolation uniquely solvable.

*Rules out counterexamples.* Rank \#8676. MSC 65D12 (Numerical radial basis function approximation), 41A05, 41A30. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A radial kernel φ is strictly positive definite if the matrix of φ at the distances between any finitely many distinct sites is positive definite. That is, its quadratic form is positive on every nonzero real vector.

**Problem.** Take real values at finitely many distinct sites and a strictly positive definite kernel φ. Exactly one linear combination of copies of φ centered at the sites interpolates the values.

**How the definition helps.** A positive definite matrix has only the zero vector in its null space, so the square interpolation matrix is invertible (our own). A constant kernel gives an all-ones matrix and cannot fit unequal values at two sites (our own).

**Wikipedia:** [Radial basis function interpolation](https://en.wikipedia.org/wiki/Radial_basis_function_interpolation). It says: “Such functions, including the Gaussian, inverse quadratic, and inverse multiquadric are often used as radial basis functions for this reason.”

**Sources:** none listed.

### Curvature penalties force smoothing splines to be natural cubics

**Remember:** Minimizing ∑(y<sub>i</sub> − f(x<sub>i</sub>))² + λ∫(f″)² dx over H² forces the unique minimizer to be a natural cubic spline.

*True by definition.* Rank \#8548. MSC 65D10 (Numerical smoothing, curve fitting), 65D07. arXiv math.NA, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given noisy data (x<sub>i</sub>, y<sub>i</sub>) and smoothing parameter λ &gt; 0, the cubic smoothing spline is the minimizer over the Sobolev space H²\[a, b\] of ∑<sub>i=1</sub><sup>n</sup> (y<sub>i</sub> − f(x<sub>i</sub>))² + λ ∫<sub>a</sub><sup>b</sup> (f″(x))² dx.

**Problem.** Even though optimization runs over an infinite-dimensional function space, the unique minimizer is always a finite-dimensional natural cubic spline with knots solely at the data points x<sub>1</sub>, …, x<sub>n</sub>.

**How the definition helps.** Replacing any candidate f by the natural cubic spline s matching its values f(x<sub>i</sub>) leaves the data-fit term unchanged while strictly lowering ∫(f″)² by the minimum-bending property of natural splines (our own). The hard work reduces to solving a banded linear system and selecting λ (our own).

**Wikipedia:** [Smoothing spline](https://en.wikipedia.org/wiki/Smoothing_spline). It says: “Smoothing splines are function estimates, f̂(x), obtained from a set of noisy observations y<sub>i</sub> of the target f(x<sub>i</sub>), in order to balance a measure of goodness of fit of f̂(x<sub>i</sub>) to y<sub>i</sub> with a derivative based measure of the smoothness of f̂(x).”

**Sources:**

- G. Wahba, Spline Models for Observational Data, SIAM (1990)

### Tanh–sinh mapping makes endpoint singularities decay doubly exponentially

**Remember:** Substituting x = tanh((π/2) sinh t) forces doubly exponential decay so plain trapezoids beat endpoint singularities.

*True by definition.* Rank \#8616. MSC 65D30 (Numerical integration), 65D32. arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Tanh–sinh (double exponential) quadrature transforms ∫<sub>−1</sub><sup>1</sup> f(x) dx to ∫<sub>−∞</sub><sup>∞</sup> f(φ(t)) φ′(t) dt via φ(t) = tanh((π/2) sinh t), then applies the uniform trapezoidal rule with step h.

**Problem.** Even when f has algebraic or logarithmic singularities at ±1, the transformed integrand decays doubly exponentially as \|t\| → ∞, so the plain trapezoidal sum converges like O(exp(−c N / log N)).

**How the definition helps.** Because φ′(t) = (π/2) cosh(t) / cosh²((π/2) sinh t) shrinks like exp(−(π/2) e<sup>\|t\|</sup>), it overwhelms integrable endpoint blowups and lets truncation happen at modest \|t\|, while the trapezoidal rule on analytic strips converges exponentially in 1/h (our own). Near ±1, working in 1 − \|x\| avoids cancellation (our own).

**Wikipedia:** [Tanh-sinh quadrature](https://en.wikipedia.org/wiki/Tanh-sinh_quadrature). It says: “The method uses hyperbolic functions in the change of variables x = tanh((1/2)π sinh t) to transform an integral on the interval x ∈ (−1, 1) to an integral on the entire real line t ∈ (−∞, ∞), the two integrals having the same value. After this transformation, the integrand decays with a double exponential rate.”

**Sources:**

- H. Takahasi and M. Mori, Double Exponential Formulas for Numerical Integration, Publ. RIMS 9 (1974) 721–741

### Radial r² log r kernels build thin-plate splines minimizing 2D bending

**Remember:** Augmenting φ(r) = r² ln r with affine terms solves Δ² f = 0 and minimizes 2D plate bending on scattered data.

*True by definition.* Rank \#10798. MSC 65D12 (Numerical radial basis function approximation), 65D07. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A thin-plate spline interpolating scattered points x<sub>i</sub> ∈ ℝ² has the form s(x) = a<sub>0</sub> + a<sub>1</sub> x<sup>(1)</sup> + a<sub>2</sub> x<sup>(2)</sup> + ∑ c<sub>i</sub> φ(‖x − x<sub>i</sub>‖) with radial kernel φ(r) = r² ln r and side constraints ∑ c<sub>i</sub> = ∑ c<sub>i</sub> x<sub>i</sub> = 0.

**Problem.** Whenever the sites are not collinear, this augmented RBF system is uniquely solvable and minimizes the 2D bending energy ∬ (f<sub>xx</sub>² + 2 f<sub>xy</sub>² + f<sub>yy</sub>²) dx dy among all interpolants.

**How the definition helps.** Because r² ln r is the fundamental solution of the biharmonic operator Δ² in ℝ² and the side constraints make the kernel conditionally positive definite on the orthogonal complement of affine functions, integration by parts proves global optimality (our own). The polynomial tail also ensures exact reproduction of linear functions (our own).

**Wikipedia:** [Thin plate spline](https://en.wikipedia.org/wiki/Thin_plate_spline), [Polyharmonic spline](https://en.wikipedia.org/wiki/Polyharmonic_spline). It says: “Thin plate splines (TPS) are a spline-based technique for data interpolation and smoothing. They were introduced to geometric design by Duchon. They are an important special case of a polyharmonic spline.”

**Sources:**

- J. Duchon, Splines minimizing rotation-invariant semi-norms in Sobolev spaces, Springer LNM 571 (1977) 85–100

### Fixing both endpoints sets Gauss–Lobatto exactness to degree 2n − 3

**Remember:** Choosing interior nodes orthogonal against (x − a)(b − x) maximizes endpoint-fixed quadrature exactness at 2n − 3.

*True by definition.* Rank \#11031. MSC 65D32 (Numerical quadrature and cubature formulas). arXiv math.NA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The n-node Gauss–Lobatto rule on \[a,b\] uses both endpoints and integrates the interpolating polynomial of degree below n through its nodes. Its n − 2 interior nodes are the roots of the degree-(n − 2) orthogonal polynomial for the weight (x − a)(b − x).

**Problem.** Every quadrature rule with n ≥ 2 distinct nodes that include both endpoints fails to integrate some polynomial of degree 2n − 2 exactly. The Gauss–Lobatto rule integrates every polynomial through degree 2n − 3 exactly.

**How the definition helps.** By orthogonality, the full node polynomial integrates to zero against every polynomial of degree below n − 2. A polynomial of degree at most 2n − 3 minus its interpolant is the node polynomial times a quotient of degree below n − 2. So its integral is zero, and the rule is exact. For the upper bound, (x − a)(b − x) times the squared interior node polynomial has degree 2n − 2, vanishes at every node, and has positive integral (our own argument).

**Wikipedia:** [Gaussian quadrature](https://en.wikipedia.org/wiki/Gaussian_quadrature). It says: “an n point Gauss-Lobatto rule is only accurate for polynomials up to degree 2n − 3.”

**Sources:** none listed.

### Smolyak sparse tensor sums break the curse of dimensionality

**Remember:** Summing hierarchical detail tensors only where level sums ≤ q cuts d-D points from O(N<sup>d</sup>) to O(N(log N)<sup>d−1</sup>).

*Makes the theorem clean to state or prove.* Rank \#11553. MSC 65D40 (Numerical approximation of high-dimensional functions; sparse grids), 65D32, 41A63. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given nested 1D approximation operators U<sub>i</sub> and detail operators Δ<sub>i</sub> = U<sub>i</sub> − U<sub>i−1</sub>, the d-dimensional Smolyak sparse grid of level q sums Δ<sub>i<sub>1</sub></sub> ⊗ … ⊗ Δ<sub>i<sub>d</sub></sub> only over multi-indices with i<sub>1</sub> + … + i<sub>d</sub> ≤ q.

**Problem.** For functions with bounded mixed derivatives of order r, Smolyak sparse grids achieve accuracy O(N<sup>−r</sup>(log N)<sup>(d−1)(r+1)</sup>) with only O(N (log N)<sup>d−1</sup>) points instead of O(N<sup>d</sup>).

**How the definition helps.** Bounding the sum of coordinate levels discards high-order cross-interactions whose mixed-derivative contributions are already tiny, keeping only the hierarchical details that matter (our own). This replaces the exponential d in the exponent of N by a logarithmic factor (our own).

**Wikipedia:** [Sparse grid](https://en.wikipedia.org/wiki/Sparse_grid). It says: “If a 1-dimension integration on level i is computed by the evaluation of O(2<sup>i</sup>) points, the error estimate for a function of regularity r will be \|E<sub>l</sub>\| = O(N<sub>l</sub><sup>−r</sup> (log N<sub>l</sub>)<sup>(d−1)(r+1)</sup>).”

**Sources:**

- S. A. Smolyak, Quadrature and interpolation formulas for tensor products of certain classes of functions, Dokl. Akad. Nauk SSSR 148 (1963) 1042–1045
- H.-J. Bungartz and M. Griebel, Sparse grids, Acta Numerica 13 (2004) 147–269

### Catmull–Clark local masks generalize bicubic B-splines to any mesh

**Remember:** Recursively placing face, edge, and weighted vertex averages refines any quad mesh into a smooth C²/C¹ limit surface.

*True by definition.* Rank \#10219. MSC 65D17 (Computer-aided design (modeling of curves and surfaces)). arXiv math.NA, cs.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Catmull–Clark subdivision refines a control mesh at each step by inserting a face point at each face average, an edge point averaging the edge endpoints and adjacent face points, and shifting each old vertex by a weighted average of its incident faces, edges, and old position.

**Problem.** On every regular valence-4 region the limit surface equals a uniform bicubic B-spline (C² smooth), while across arbitrary-topology meshes it remains globally C¹ smooth even at extraordinary vertices.

**How the definition helps.** Because the refinement weights match knot-insertion stencils of uniform bicubic B-splines on regular grids, B-spline smoothness follows automatically away from irregular vertices (our own). At extraordinary vertices, analyzing the subdominant eigenvalues of the local subdivision matrix proves C¹ tangent continuity (our own).

**Wikipedia:** [Catmull–Clark subdivision surface](https://en.wikipedia.org/wiki/Catmull%E2%80%93Clark_subdivision_surface). It says: “The Catmull–Clark algorithm is a technique used in 3D computer graphics to create curved surfaces by using subdivision surface modeling. It was devised by Edwin Catmull and Jim Clark in 1978 as a generalization of bi-cubic uniform B-spline surfaces to arbitrary topology.”

**Sources:**

- E. Catmull and J. Clark, Recursively generated B-spline surfaces on arbitrary topological meshes, Comput.-Aided Des. 10 (1978) 350–355

### Lebesgue constants bound interpolation error by best approximation

**Remember:** Defining Λ = ‖L‖<sub>∞</sub> as the interpolation operator norm makes ‖f − Lf‖ ≤ (1 + Λ) E<sub>n</sub>(f) a two-line triangle bound.

*True by definition. Confidence: medium.* Rank \#10216. MSC 65D05 (Numerical interpolation), 41A05. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let L send each continuous function on a compact interval to its interpolating polynomial of degree at most n at n + 1 distinct nodes. The Lebesgue constant Λ is the operator norm of L in the supremum norm, the largest factor by which interpolation can enlarge a function.

**Problem.** For every continuous f, ‖f − Lf‖ ≤ (1 + Λ) E(f). Here E(f) is the supremum-norm distance from f to polynomials of the interpolation degree.

**How the definition helps.** Interpolation fixes every polynomial p of degree at most n, so f − Lf = (f − p) − L(f − p). The triangle inequality bounds this by (1 + Λ)‖f − p‖, and the infimum over p gives the result (our own proof).

**Paper or page:** [Chebyshev admissible meshes and Lebesgue constants of complex polynomial projections](https://arxiv.org/abs/2311.06511v1). It says: “the “Lebesgue constant” of Lₙ, that is its uniform norm”

**Sources:**

- [Chebyshev admissible meshes and Lebesgue constants of complex polynomial projections](https://arxiv.org/abs/2311.06511v1)

### Tangent circle packings approximate Riemann conformal maps combinatorially

**Remember:** Matching hexagonal circle tangencies inside the unit disk builds discrete maps converging to the Riemann map.

*True by definition.* Rank \#7797. MSC 65E10 (Numerical methods in conformal mappings), 52C26. arXiv math.NA, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A circle packing is a collection of interior-disjoint circles whose tangency relations realize a planar triangulation G. Thurston's discrete conformal map pairs a fine hexagonal circle packing inside Ω with a combinatorially identical circle packing in the unit disk.

**Problem.** By Koebe–Andreev–Thurston and Rodin–Sullivan, the circle radii exist uniquely up to Möbius maps and the resulting piecewise-linear map between circle centers converges uniformly to the exact Riemann mapping as mesh radius shrinks to zero.

**How the definition helps.** Circle tangencies encode discrete angle-sum equations ∑ θ<sub>v</sub>(r) = 2π solved by monotone radius iteration, replacing harmonic PDEs with discrete geometric conformality (our own). The hard work is proving the hexagonal packing rigidity lemma that bounds quasiconformal distortion as radii shrink (our own).

**Wikipedia:** [Circle packing theorem](https://en.wikipedia.org/wiki/Circle_packing_theorem). It says: “The circle packing theorem states that these are the only requirements for a graph to be a coin graph: every finite connected simple planar graph G has a circle packing in the plane whose intersection graph is isomorphic to G.”

**Sources:**

- K. Stephenson, Introduction to Circle Packing: The Theory of Discrete Analytic Functions, Cambridge Univ. Press (2005)

### Bergman kernels turn holomorphic evaluation into Hilbert inner products

**Remember:** Representing point evaluation as f(z) = ⟨f, K(·, z)⟩ in L²<sub>h</sub>(D) lets orthonormalization compute the Riemann map directly.

*True by definition.* Rank \#8487. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 30C40. arXiv math.NA, math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On the Hilbert space L²<sub>h</sub>(D) of square-integrable holomorphic functions on a domain D, the Bergman kernel K(z, ζ) is the unique reproducing kernel satisfying f(z) = ∫<sub>D</sub> f(ζ) K̄(ζ, z) dμ(ζ) for every f ∈ L²<sub>h</sub>(D).

**Problem.** Expanding K(z, ζ) = ∑ φ<sub>j</sub>(z) φ̄<sub>j</sub>(ζ) in any orthonormal basis of L²<sub>h</sub>(D) constructs the Riemann mapping derivative f′(z) = √(π / K(z<sub>0</sub>, z<sub>0</sub>)) K(z, z<sub>0</sub>) by pure orthogonalization.

**How the definition helps.** Mean-value estimates make point evaluation bounded on L²<sub>h</sub>(D), so Riesz representation produces K uniquely; its conformal transformation law immediately identifies the normalized Riemann map's derivative with K(·, z<sub>0</sub>) (our own). Gram–Schmidt on monomials or rational functions then yields the Bergman kernel numerical method (our own).

**Wikipedia:** [Bergman kernel](https://en.wikipedia.org/wiki/Bergman_kernel). It says: “By the Riesz representation theorem, this functional can be represented as the inner product with an element of L<sup>2,h</sup>(D), which is to say that ev<sub>z</sub> f = ∫<sub>D</sub> f(ζ) η̄<sub>z</sub>(ζ) dμ(ζ). The Bergman kernel K is defined by K(z, ζ) = η̄<sub>z</sub>(ζ).”

**Sources:**

- N. Papamichael and N. Stylianopoulos, Numerical Conformal Mapping: Domain Decomposition and the Mapping of Quadrilaterals, World Scientific (2010)

### Faber polynomials cancel negative Laurent powers to approximate on continua

**Remember:** Taking the polynomial part of Φ(z)<sup>m</sup> extends near-optimal Chebyshev approximation from disks to any continuum K.

*True by definition.* Rank \#10068. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 30E10. arXiv math.NA, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a compact continuum K ⊂ ℂ with exterior conformal map Φ(z) = z/c + a<sub>0</sub> + a<sub>1</sub> z⁻¹ + … onto {\|w\| &gt; 1}, the m-th Faber polynomial F<sub>m</sub>(z) is the polynomial part of Φ(z)<sup>m</sup> (equivalently, F<sub>m</sub>(Ψ(w)) − w<sup>m</sup> → 0 as \|w\| → ∞ for Ψ = Φ⁻¹).

**Problem.** Any function analytic on K expands uniquely in a Faber series ∑ c<sub>m</sub> F<sub>m</sub>(z) whose partial sums achieve near-best uniform polynomial approximation on K, generalizing Chebyshev polynomials on \[−1, 1\].

**How the definition helps.** Pulling back to the exterior of the unit disk via Ψ makes F<sub>m</sub>(Ψ(w)) = w<sup>m</sup> + O(w⁻¹), so Cauchy's integral on level curves \|Φ(z)\| = R isolates the coefficients c<sub>m</sub> exactly like Laurent series on a disk (our own). On \[−1, 1\] the Joukowsky map recovers F<sub>m</sub> = 2 T<sub>m</sub> (our own).

**Wikipedia:** [Faber polynomials](https://en.wikipedia.org/wiki/Faber_polynomials). It says: “In mathematics, the Faber polynomials P<sub>m</sub> of a Laurent series f(z) = z⁻¹ + a<sub>0</sub> + a<sub>1</sub> z + … are the polynomials such that P<sub>m</sub>(f) − z⁻ᵐ vanishes at z = 0.”

**Sources:**

- J. H. Curtiss, Faber Polynomials and the Faber Series, Amer. Math. Monthly 78 (1971) 577–596

### Minimal logarithmic-energy Fekete points stabilize complex interpolation

**Remember:** Minimizing ∑ log(1/\|z<sub>i</sub> − z<sub>j</sub>\|) maximizes the Vandermonde determinant, keeping every Lagrange basis \|ℓ<sub>k</sub>\| ≤ 1.

*True by definition.* Rank \#11016. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 65D05. arXiv math.NA, math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact set K ⊂ ℂ (or on a sphere), N-point logarithmic Fekete points z<sub>1</sub>, …, z<sub>N</sub> ∈ K minimize the logarithmic energy ∑<sub>1≤i&lt;j≤N</sub> log ‖z<sub>i</sub> − z<sub>j</sub>‖⁻¹ (equivalently maximizing the Vandermonde determinant ∏<sub>i&lt;j</sub> \|z<sub>i</sub> − z<sub>j</sub>\|).

**Problem.** Because every Lagrange basis polynomial satisfies \|ℓ<sub>k</sub>(z)\| ≤ 1 on K, Fekete nodes bound the Lebesgue constant by N and converge weakly to the equilibrium measure of potential theory.

**How the definition helps.** Replacing z<sub>k</sub> by any z ∈ K cannot increase the maximum Vandermonde determinant, so the ratio \|ℓ<sub>k</sub>(z)\| = \|V(z<sub>1</sub>, …, z, …, z<sub>N</sub>)\| / \|V(z<sub>1</sub>, …, z<sub>N</sub>)\| is automatically ≤ 1 everywhere on K (our own). Summing \|ℓ<sub>k</sub>(z)\| over k = 1, …, N then bounds the Lebesgue constant by N in one line (our own).

**Wikipedia:** [Fekete problem](https://en.wikipedia.org/wiki/Fekete_problem). It says: “In mathematics, the Fekete problem is, given a natural number N and a real s ≥ 0, to find the points x<sub>1</sub>, …, x<sub>N</sub> on the 2-sphere for which the s-energy, defined by ∑<sub>1≤i&lt;j≤N</sub> ‖x<sub>i</sub> − x<sub>j</sub>‖⁻ˢ for s &gt; 0 and by ∑<sub>1≤i&lt;j≤N</sub> log ‖x<sub>i</sub> − x<sub>j</sub>‖⁻¹ for s = 0, is minimal.”

**Sources:**

- E. B. Saff and V. Totik, Logarithmic Potentials with External Fields, Springer (1997)

### Exterior fundamental-solution poles satisfy Laplace's PDE identically

**Remember:** Placing fundamental-solution poles outside Ω makes ∑ c<sub>j</sub> G(x, y<sub>j</sub>) harmonic inside, leaving boundary collocation.

*True by definition.* Rank \#11478. MSC 65E05 (General theory of numerical methods in complex analysis (potential theory, etc.)), 65N35. arXiv math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The method of fundamental solutions (MFS) approximates a harmonic (or Helmholtz) PDE solution on Ω by u(x) = ∑<sub>j=1</sub><sup>N</sup> c<sub>j</sub> Φ(x − y<sub>j</sub>), where Φ is the free-space fundamental solution and source points y<sub>j</sub> lie on a fictitious curve outside Ω.

**Problem.** Because each basis function satisfies the PDE identically everywhere in Ω, MFS avoids both interior meshing and singular boundary integrals, achieving exponential convergence on analytic boundaries.

**How the definition helps.** Shifting the singularities y<sub>j</sub> outside Ω removes every singular kernel evaluation on ∂Ω while keeping Δu = 0 exact in Ω, so fitting boundary data by least squares controls the interior error via the maximum principle (our own). Source placement trades rapid convergence against severe ill-conditioning of the collocation matrix (our own).

**Wikipedia:** [Method of fundamental solutions](https://en.wikipedia.org/wiki/Method_of_fundamental_solutions). It says: “In contrast to the BEM, the MFS avoids the numerical integration of singular fundamental solution and is an inherent meshfree method.”

**Sources:**

- G. Fairweather and A. Karageorghis, The method of fundamental solutions for elliptic boundary value problems, Adv. Comput. Math. 9 (1998) 69–95

### GMRES residual minimization guarantees nonincreasing residuals

**Remember:** Minimizing ‖b − Ax‖₂ over expanding Krylov subspaces x<sub>0</sub> + K<sub>n</sub> guarantees GMRES residuals never increase.

*True by definition.* Rank \#2763. MSC 65F10 (Iterative numerical methods for linear systems). arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The nth GMRES iterate xₙ minimizes the residual norm ‖b − Ax‖₂ over x₀ + Kₙ. Here Kₙ is spanned by r₀, Ar₀, …, Aⁿ⁻¹r₀, with r₀ = b − Ax₀ and K₀ = {0}, so each space contains the one before.

**Problem.** In exact arithmetic, the GMRES residual norm never increases from one step to the next.

**How the definition helps.** Each search space contains the previous one, so the old iterate is still a candidate. A minimum over more candidates cannot be larger.

**Wikipedia:** [Generalized minimal residual method](https://en.wikipedia.org/wiki/Generalized_minimal_residual_method). It says: “Since every subspace is contained in the next subspace, the residual does not increase.”

**Sources:**

- [Yousef Saad and Martin H. Schultz, GMRES: A Generalized Minimal Residual Algorithm for Solving Nonsymmetric Linear Systems (1986).](https://doi.org/10.1137/0907058)

### Orthogonalizing Krylov vectors makes Hermitian Q\*AQ tridiagonal

**Remember:** Gram–Schmidt on Krylov vectors forces Aq<sub>j</sub> ∈ span(q<sub>1</sub>, …, q<sub>j+1</sub>), so Hermitian symmetry makes Q\*AQ tridiagonal.

*True by definition. Confidence: medium.* Rank \#5599. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices). arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For Hermitian A with v, Av, …, Aᵐ⁻¹v linearly independent, the Lanczos vectors q₁, …, qₘ come from Gram–Schmidt on these vectors in order. So for each j, the vectors q₁, …, qⱼ span the same space as v, …, Aʲ⁻¹v.

**Problem.** In exact arithmetic, T = Q\*AQ is tridiagonal, where Q has the Lanczos vectors as columns. So T is nonzero only on the main diagonal and the two diagonals beside it.

**How the definition helps.** Aqⱼ lies in the span of the first j + 1 Krylov vectors, hence of q₁, …, qⱼ₊₁, so qᵢ\*Aqⱼ = 0 for i &gt; j + 1. Hermitian symmetry gives the matching zeros above the diagonal (our own proof).

**Wikipedia:** [Lanczos algorithm](https://en.wikipedia.org/wiki/Lanczos_algorithm). It says: “a tridiagonal real symmetric matrix T = V∗AV”

**Sources:**

- [Cornelius Lanczos, An iteration method for the solution of the eigenvalue problem of linear differential and integral operators (1950).](https://doi.org/10.6028/jres.045.026)

### Spectral equivalence yields mesh-independent iterative solve counts

**Remember:** If c P ≤ A ≤ C P uniformly in mesh size h, preconditioned CG converges in O(√(C/c)) steps independent of h.

*Makes the theorem clean to state or prove.* Rank \#6820. MSC 65F08 (Preconditioners for iterative methods), 65F10. arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A symmetric positive definite preconditioner P is spectrally equivalent to a family of SPD matrices A<sub>h</sub> if positive constants c, C independent of h satisfy c xᵀP<sub>h</sub> x ≤ xᵀA<sub>h</sub> x ≤ C xᵀP<sub>h</sub> x for all vectors x.

**Problem.** Applying conjugate gradients to the preconditioned system P<sub>h</sub>⁻¹ A<sub>h</sub> x = P<sub>h</sub>⁻¹ b achieves a fixed relative error tolerance in a number of iterations bounded independently of the discretization size h.

**How the definition helps.** Spectral equivalence bounds every eigenvalue of P<sub>h</sub>⁻¹ A<sub>h</sub> inside \[c, C\], so the preconditioned condition number satisfies κ(P<sub>h</sub>⁻¹ A<sub>h</sub>) ≤ C/c uniformly in h (our own). Plugging this uniform bound into the Chebyshev convergence estimate for CG freezes the iteration count as the mesh is refined (our own).

**Wikipedia:** [Preconditioner](https://en.wikipedia.org/wiki/Preconditioner). It says: “Preconditioning is typically related to reducing a condition number of the problem. The preconditioned problem is then usually solved by an iterative method.”

**Sources:**

- A. J. Wathen, Preconditioning, Acta Numerica 24 (2015) 329–376
- Y. Saad, Iterative Methods for Sparse Linear Systems, 2nd ed., SIAM (2003)

### Min-max Ritz values fall monotonically as trial spaces grow

**Remember:** Defining θ<sub>k</sub>(V) as min<sub>dim S = k</sub> max<sub>x∈S</sub> (x\*Ax)/(x\*x) makes larger spaces W ⊇ V automatically lower θ<sub>k</sub>(W).

*True by definition. Confidence: medium.* Rank \#8756. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices), 15A42. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let A be Hermitian, V a subspace and 1 ≤ k ≤ dim V. The kth Ritz value θₖ(V) is the minimum, over k-dimensional subspaces S of V, of the largest Rayleigh quotient (x\*Ax)/(x\*x) on S.

**Problem.** If V ⊆ W and k ≤ dim V, then θₖ(W) ≤ θₖ(V).

**How the definition helps.** Every k-dimensional subspace of V is also one of W, so θₖ(W) is a minimum over a larger family and cannot be larger (our own argument). The min-max theorem for Q\*AQ, with Q an orthonormal basis of V, shows this agrees with the usual Ritz values. With W the whole space, this is half of Cauchy interlacing.

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “a variational characterization of eigenvalues of compact Hermitian operators on Hilbert spaces”

**Sources:** none listed.

### Real Schur factors reduce Sylvester's AX + XB = C to triangular solves

**Remember:** Schur forms of A and B reduce AX + XB = C to O(n³) triangular solves, unique iff σ(A) ∩ σ(−B) = ∅.

*True by definition.* Rank \#5512. MSC 65F45 (Numerical methods for matrix equations). arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Bartels–Stewart algorithm computes real Schur decompositions A = U R Uᵀ and B = V S Vᵀ (orthogonal U, V and quasi-triangular R, S), transforming the Sylvester matrix equation A X + X B = C into R Y + Y S = Uᵀ C V with Y = Uᵀ X V.

**Problem.** Because R and S are quasi-triangular, solving column by column for Y takes O(n³) backward-stable flops instead of O(n⁶) Kronecker inversion, and a unique solution exists iff A and −B share no eigenvalue.

**How the definition helps.** Orthogonal similarity preserves conditioning and turns the Kronecker operator I ⊗ A + Bᵀ ⊗ I into a quasi-triangular matrix whose diagonal blocks have eigenvalues λ<sub>i</sub>(A) + λ<sub>j</sub>(B) (our own). Nonzero λ<sub>i</sub>(A) + λ<sub>j</sub>(B) therefore makes triangular back-substitution succeed column by column (our own).

**Wikipedia:** [Bartels–Stewart algorithm](https://en.wikipedia.org/wiki/Bartels%E2%80%93Stewart_algorithm), [Sylvester equation](https://en.wikipedia.org/wiki/Sylvester_equation). It says: “The algorithm works by using the real Schur decompositions of A and B to transform AX − XB = C into a triangular system that can then be solved using forward or backward substitution.”

**Sources:**

- R. H. Bartels and G. W. Stewart, Solution of the matrix equation AX + XB = C, Commun. ACM 15 (1972) 820–826

### Analytic contour and Hermite definitions lift scalar f(A) to any matrix

**Remember:** Defining f(A) via Hermite interpolation on A's spectrum (or Cauchy's integral) preserves scalar identities.

*True by definition.* Rank \#7372. MSC 65F60 (Numerical computation of matrix exponential and similar matrix functions), 15A16. arXiv math.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a scalar function f defined on the spectrum of A (with derivatives up to each Jordan block size minus one), the matrix function f(A) is defined equivalently as p(A) for the unique Hermite polynomial matching f on A's spectrum, or by Cauchy's integral (1/2πi) ∮ f(z)(zI − A)⁻¹ dz.

**Problem.** This definition commutes with similarity transforms (f(XAX⁻¹) = X f(A) X⁻¹), preserves scalar functional identities like exp(A)exp(B) = exp(A + B) for commuting matrices, and unlocks Schur–Parlett and Krylov algorithms for f(A)v.

**How the definition helps.** Because Hermite interpolation agrees on every Jordan block and polynomial evaluation commutes with similarity, all algebraic identities on scalar holomorphic functions carry over to f(A) automatically (our own). Computing f(A) stably in floating point then uses Schur triangular form plus Parlett's recurrence or Krylov projection (our own).

**Wikipedia:** [Analytic function of a matrix](https://en.wikipedia.org/wiki/Analytic_function_of_a_matrix), [Matrix exponential](https://en.wikipedia.org/wiki/Matrix_exponential). It says: “In mathematics, every analytic function can be used for defining a matrix function that maps square matrices with complex entries to square matrices of the same size. Matrix functions can also be defined for scalar functions that are not analytic, provided the scalar function is defined on the spectrum of the matrix under evaluation.”

**Sources:**

- N. J. Higham, Functions of Matrices: Theory and Computation, SIAM (2008)

### Restricting LU fill-in to a sparsity pattern builds O(nnz) preconditioners

**Remember:** Dropping LU entries outside a chosen pattern S keeps L and U sparse while M = LU clusters eigenvalues for Krylov solvers.

*True by definition.* Rank \#9869. MSC 65F08 (Preconditioners for iterative methods), 65F50. arXiv math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given a sparse matrix A and sparsity pattern S (commonly the nonzero pattern of A, giving ILU(0)), an incomplete LU factorization computes triangular factors L, U supported only on S such that (A − LU)<sub>ij</sub> = 0 for all (i, j) ∈ S.

**Problem.** Each preconditioner solve with M = LU costs O(\|S\|) instead of dense O(n²), and for every M-matrix the incomplete factorization is guaranteed to exist without zero pivots (Meijerink–van der Vorst).

**How the definition helps.** Discarding fill-in outside S trades exactness of A = LU for strict storage and solve-cost bounds while preserving exact elimination on the chosen graph edges (our own). For M-matrices, dropping nonnegative fill-in keeps every remaining Schur complement an M-matrix, preventing breakdown (our own).

**Wikipedia:** [Incomplete LU factorization](https://en.wikipedia.org/wiki/Incomplete_LU_factorization). It says: “In numerical linear algebra, an incomplete LU factorization (abbreviated as ILU) of a matrix is a sparse approximation of the LU factorization often used as a preconditioner.”

**Sources:**

- Y. Saad, Iterative Methods for Sparse Linear Systems, 2nd ed., SIAM (2003)

### Hamiltonian invariant subspaces linearize algebraic Riccati equations

**Remember:** The stable invariant subspace \[U<sub>1</sub>; U<sub>2</sub>\] of the 2n×2n Hamiltonian solves the Riccati equation as P = U<sub>2</sub> U<sub>1</sub>⁻¹.

*True by definition.* Rank \#5516. MSC 65F45 (Numerical methods for matrix equations), 49N10. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For the continuous-time algebraic Riccati equation Aᵀ P + P A − P B R⁻¹ Bᵀ P + Q = 0, its associated 2n×2n Hamiltonian matrix is H = \[\[A, −B R⁻¹ Bᵀ\], \[−Q, −Aᵀ\]\].

**Problem.** If the n-dimensional stable invariant subspace of H is spanned by \[U<sub>1</sub>; U<sub>2</sub>\] with U<sub>1</sub> invertible, then P = U<sub>2</sub> U<sub>1</sub>⁻¹ is the unique stabilizing symmetric solution, computable via ordered Schur vectors.

**How the definition helps.** Multiplying H \[U<sub>1</sub>; U<sub>2</sub>\] = \[U<sub>1</sub>; U<sub>2</sub>\] S and substituting U<sub>2</sub> = P U<sub>1</sub> gives A − B R⁻¹ Bᵀ P = U<sub>1</sub> S U<sub>1</sub>⁻¹ (hence stable) and −Q − Aᵀ P = P(A − B R⁻¹ Bᵀ P), which rearranges immediately to the Riccati equation (our own). Computing \[U<sub>1</sub>; U<sub>2</sub>\] by ordered real Schur decomposition (Laub's method) avoids ill-conditioned eigenvectors (our own).

**Wikipedia:** [Algebraic Riccati equation](https://en.wikipedia.org/wiki/Algebraic_Riccati_equation). It says: “Though generally this system can have many solutions, it is usually specified that we want to obtain the unique stabilizing solution, if such a solution exists.”

**Sources:**

- A. J. Laub, A Schur method for solving algebraic Riccati equations, IEEE Trans. Autom. Control 24 (1979) 913–921

### Nonpositive off-diagonals with positive spectrum make M-matrices inverse-positive

**Remember:** Writing A = sI − B with B ≥ 0 and s &gt; ρ(B) makes A⁻¹ = s⁻¹ ∑ (B/s)<sup>k</sup> ≥ 0, certifying monotonicity and splitting convergence.

*Rules out counterexamples.* Rank \#3181. MSC 65F08 (Preconditioners for iterative methods), 65F10, 15B48. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real square matrix A is a nonsingular M-matrix if all off-diagonal entries are ≤ 0 (a Z-matrix) and all eigenvalues have strictly positive real part — equivalently, A = sI − B with entrywise B ≥ 0 and s &gt; ρ(B).

**Problem.** Every nonsingular M-matrix satisfies A⁻¹ ≥ 0 entrywise, guarantees convergent regular splittings (Jacobi, Gauss–Seidel), and certifies breakdown-free incomplete LU preconditioning.

**How the definition helps.** Because s &gt; ρ(B), the Neumann series A⁻¹ = s⁻¹ ∑<sub>k=0</sub><sup>∞</sup> (B/s)<sup>k</sup> converges, and since every term (B/s)<sup>k</sup> has nonnegative entries, A⁻¹ ≥ 0 follows in one line (our own). Discretized elliptic PDEs routinely yield M-matrices, making this the master stability class of sparse linear algebra (our own).

**Wikipedia:** [M-matrix](https://en.wikipedia.org/wiki/M-matrix). It says: “In mathematics, especially linear algebra, an M-matrix is a matrix whose off-diagonal entries are less than or equal to zero (i.e., it is a Z-matrix) and whose eigenvalues have nonnegative real parts. The set of non-singular M-matrices are a subset of the class of P-matrices, and also of the class of inverse-positive matrices.”

**Sources:**

- A. Berman and R. J. Plemmons, Nonnegative Matrices in the Mathematical Sciences, SIAM (1994)

### Schur–Horn majorization characterizes diagonals of isospectral Hermitian matrices

**Remember:** Vector d is a Hermitian diagonal with spectrum λ iff d is majorized by λ, solving diagonal inverse eigenproblems.

*True by definition.* Rank \#5145. MSC 65F18 (Numerical solutions to inverse eigenvalue problems), 15A42. arXiv math.NA, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real vector d = (d<sub>1</sub>, …, d<sub>n</sub>) is majorized by λ = (λ<sub>1</sub>, …, λ<sub>n</sub>) if their decreasing rearrangements satisfy ∑<sub>i=1</sub><sup>k</sup> d<sub>i</sub><sup>↓</sup> ≤ ∑<sub>i=1</sub><sup>k</sup> λ<sub>i</sub><sup>↓</sup> for all k &lt; n, with equality at k = n.

**Problem.** By the Schur–Horn theorem, there exists a Hermitian matrix with prescribed eigenvalues λ and prescribed diagonal d if and only if d is majorized by λ, giving exact solvability for structured inverse eigenvalue problems.

**How the definition helps.** Writing A = U Λ U\* gives d<sub>i</sub> = ∑j \|u{ij}\|² λ<sub>j</sub>, where P<sub>ij</sub> = \|u<sub>ij</sub>\|² is doubly stochastic, so Birkhoff–von Neumann implies majorization immediately (our own). Conversely, Horn's constructive sequence of 2×2 Givens rotations builds an explicit orthogonal U matching any majorized diagonal d (our own).

**Wikipedia:** [Schur–Horn theorem](https://en.wikipedia.org/wiki/Schur%E2%80%93Horn_theorem). It says: “In mathematics, particularly linear algebra, the Schur–Horn theorem, named after Issai Schur and Alfred Horn, characterizes the diagonal of a Hermitian matrix with given eigenvalues.”

**Sources:**

- M. T. Chu and G. H. Golub, Inverse Eigenvalue Problems: Theory, Algorithms, and Applications, Oxford Univ. Press (2005)

### Perturbed-spectrum pseudospectra nest cleanly for nearby matrices

**Remember:** Defining Λ\_ε(A) as spectra of all A + E (‖E‖ ≤ ε) makes ‖A − B‖ ≤ δ imply Λ\_ε(B) ⊆ Λ<sub>ε+δ</sub>(A) immediately.

*True by definition. Confidence: medium.* Rank \#12396. MSC 65F15 (Numerical computation of eigenvalues and eigenvectors of matrices), 15A18. arXiv math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a complex square matrix A and ε ≥ 0, the ε-pseudospectrum Λ(A,ε) is the set of eigenvalues of all matrices A + E with Euclidean operator norm ‖E‖ ≤ ε.

**Problem.** If ‖A − B‖ ≤ δ, then Λ(B, ε) ⊆ Λ(A, ε + δ).

**How the definition helps.** Write B + E = A + ((B − A) + E), where ‖(B − A) + E‖ ≤ δ + ε by the triangle inequality. So every eigenvalue of an ε-perturbation of B is an eigenvalue of a (δ + ε)-perturbation of A (our own argument).

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “The ε-pseudospectrum of a matrix A consists of all eigenvalues of matrices which are ε-close to A”

**Sources:**

- [Lloyd N. Trefethen, Pseudospectra of Linear Operators (1997).](https://doi.org/10.1137/S0036144595295284)

### Total least squares reduces errors-in-variables fitting to best low-rank SVD

**Remember:** Minimizing ‖\[ΔA, Δb\]‖<sub>F</sub> reduces errors-in-variables fitting directly to the smallest right singular vector of \[A, b\].

*True by definition.* Rank \#9578. MSC 65F20 (Numerical solutions to overdetermined systems, pseudoinverses), 65F55. arXiv math.NA, stat.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given an overdetermined system A x ≈ b with noise in both A and b, total least squares (TLS) minimizes the Frobenius norm ‖\[E, r\]‖<sub>F</sub> over perturbations making (A + E)x = b + r exact.

**Problem.** Generically (when σ<sub>n</sub>(A) &gt; σ<sub>n+1</sub>(\[A, b\])), the unique TLS solution is read directly off the right singular vector v<sub>n+1</sub> of the augmented matrix \[A, b\] as x<sub>TLS</sub> = −v<sub>1:n, n+1</sub> / v<sub>n+1, n+1</sub>.

**How the definition helps.** Rewriting (A + E)x = b + r as (\[A, b\] + \[E, r\])\[x; −1\] = 0 requires \[A + E, b + r\] to have rank at most n, so Eckart–Young immediately identifies the optimal rank-n approximation by dropping σ<sub>n+1</sub> u<sub>n+1</sub> v<sub>n+1</sub>ᵀ (our own). Scaling v<sub>n+1</sub> to end in −1 then reads off x<sub>TLS</sub> in one division (our own).

**Wikipedia:** [Total least squares](https://en.wikipedia.org/wiki/Total_least_squares). It says: “The total least squares approximation of the data is generically equivalent to the best, in the Frobenius norm, low-rank approximation of the data matrix.”

**Sources:**

- G. H. Golub and C. F. Van Loan, An Analysis of the Total Least Squares Problem, SIAM J. Numer. Anal. 17 (1980) 883–893

### Scaling by 2⁻ˢ and squaring makes Padé matrix exponentials accurate

**Remember:** Using exp(A) = (exp(A/2<sup>s</sup>))<sup>2<sup>s</sup></sup> shrinks ‖A/2<sup>s‖</sup> ≤ 1 for accurate Padé evaluation, then squares s times.

*True by definition.* Rank \#3854. MSC 65F60 (Numerical computation of matrix exponential and similar matrix functions). arXiv math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The scaling and squaring method chooses integer s ≥ 0 so ‖A / 2<sup>s‖</sup> ≤ θ (typically ≤ 1), evaluates a low-degree diagonal Padé approximant r<sub>m</sub>(A / 2<sup>s</sup>) ≈ exp(A / 2<sup>s</sup>), and squares the result s times to approximate exp(A).

**Problem.** By the exponential law exp(A) = (exp(A/2<sup>s</sup>))<sup>2<sup>s</sup></sup>, scaling and squaring avoids catastrophic cancellation from large powers of A and delivers full floating-point accuracy in O((log ‖A‖) n³) work.

**How the definition helps.** Because A/2<sup>s</sup> commutes with itself, the exact identity (exp(A/2<sup>s</sup>))<sup>2<sup>s</sup></sup> = exp(A) reduces arbitrary-norm matrices to the unit ball where low-degree Padé approximants have tiny backward error (our own). Repeated squaring then reconstructs exp(A) in only s matrix multiplications (our own).

**Wikipedia:** [Matrix exponential](https://en.wikipedia.org/wiki/Matrix_exponential). It says: “Then e<sup>M/2<sup>n</sup></sup> can be accurately computed with a low-order Padé approximation. The final step is to apply the squaring identity given above n times to find e<sup>M</sup>.”

**Sources:**

- N. J. Higham, The scaling and squaring method for the matrix exponential revisited, SIAM J. Matrix Anal. Appl. 26 (2005) 1179–1193
- C. Moler and C. Van Loan, Nineteen dubious ways to compute the exponential of a matrix, twenty-five years later, SIAM Review 45 (2003) 3–49

### Ackermann's controllability formula places closed-loop eigenvalues directly

**Remember:** Setting kᵀ = e<sub>n</sub>ᵀ C⁻¹ p(A) places all closed-loop eigenvalues of A − bkᵀ at the roots of p in closed form.

*True by definition.* Rank \#9220. MSC 65F18 (Numerical solutions to inverse eigenvalue problems), 93B55. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a controllable single-input pair (A, b) with controllability matrix C = \[b, Ab, …, A<sup>n−1</sup>b\] and desired characteristic polynomial p(λ), Ackermann's formula sets the feedback vector kᵀ = e<sub>n</sub>ᵀ C⁻¹ p(A).

**Problem.** The closed-loop matrix A − b kᵀ has characteristic polynomial exactly p(λ), solving the rank-one inverse eigenvalue (pole assignment) problem explicitly.

**How the definition helps.** Transforming (A, b) into companion canonical form via C reduces A − b kᵀ to a companion matrix whose last row shifts directly by kᵀ, and Cayley–Hamilton makes e<sub>n</sub>ᵀ C⁻¹ p(A) read off those exact coefficient shifts (our own). For large n, ill-conditioning of C motivates Schur-based pole placement algorithms instead (our own).

**Wikipedia:** [Ackermann's formula](https://en.wikipedia.org/wiki/Ackermann%27s_formula). It says: “In control theory, Ackermann's formula provides a method for designing controllers to achieve desired system behavior by directly calculating the feedback gains needed to place the closed-loop system's poles (eigenvalues) at specific locations (pole allocation problem).”

**Sources:**

- J. Kautsky, N. K. Nichols, and P. Van Dooren, Robust pole assignment in linear state feedback, Int. J. Control 41 (1985) 1129–1155

### A perfect elimination ordering guarantees zero fill-in in Cholesky

**Remember:** Eliminating vertices whose later neighbors form a clique adds no edges, guaranteeing zero Cholesky fill-in.

*Rules out counterexamples.* Rank \#7315. MSC 65F50 (Computational methods for sparse matrices), 05C50. arXiv math.NA, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The sparsity graph of a symmetric positive definite matrix A connects i and j when a<sub>ij</sub> ≠ 0. A vertex ordering is a perfect elimination ordering if, for every vertex, its later-numbered neighbors form a clique; graphs admitting one are exactly the chordal graphs.

**Problem.** Cholesky factorization of A along a perfect elimination ordering produces zero fill-in: every nonzero off-diagonal entry of L + Lᵀ is already nonzero in A.

**How the definition helps.** Eliminating pivot k updates the Schur complement between pairs of later neighbors i, j of k (our own). Because those neighbors already form a clique, every pair (i, j) already has an edge in the graph, so no new nonzero positions can ever appear (our own).

**Wikipedia:** [Chordal graph](https://en.wikipedia.org/wiki/Chordal_graph). It says: “The chordal graphs may also be characterized as the graphs that have perfect elimination orderings, as the graphs in which each minimal separator is a clique, and as the intersection graphs of subtrees of a tree.”

**Sources:**

- D. J. Rose, Triangulated graphs and the elimination process, J. Math. Anal. Appl. 32 (1970) 597–609
- T. A. Davis, Direct Methods for Sparse Linear Systems, SIAM (2006)

### Opposite-sign box faces certify multidimensional roots by Poincaré–Miranda

**Remember:** Verifying f<sub>i</sub> ≤ 0 on x<sub>i</sub> = −1 and f<sub>i</sub> ≥ 0 on x<sub>i</sub> = +1 via intervals certifies a zero of f = (f<sub>1</sub>, …, f<sub>n</sub>) inside \[−1, 1\]<sup>n</sup>.

*True by definition.* Rank \#11882. MSC 65G20 (Algorithms with automatic result verification), 65H10. arXiv math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Poincaré–Miranda condition on a box \[−1, 1\]<sup>n</sup> for continuous f = (f<sub>1</sub>, …, f<sub>n</sub>) requires that each component f<sub>i</sub> be ≤ 0 on the face x<sub>i</sub> = −1 and ≥ 0 on the opposite face x<sub>i</sub> = +1.

**Problem.** Whenever interval enclosures verify the Poincaré–Miranda sign conditions on opposite faces of a box, there exists at least one exact solution f(x\*) = 0 inside the box — giving a multidimensional intermediate value theorem for rigorous numerics.

**How the definition helps.** Miranda proved this face-sign condition is topologically equivalent to Brouwer's fixed-point theorem, turning pure coordinate-wise interval evaluations on the 2n boundary faces into a rigorous existence proof (our own). Preconditioning f by an approximate inverse Jacobian aligns the faces with the zero set in practice (our own).

**Wikipedia:** [Poincaré–Miranda theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Miranda_theorem). It says: “Consider n continuous, real-valued functions of n variables, f<sub>1</sub>, …, f<sub>n</sub> : \[−1, 1\]<sup>n</sup> → ℝ. Assume that for each variable x<sub>i</sub>, the function f<sub>i</sub> is nonpositive when x<sub>i</sub> = −1 and nonnegative when x<sub>i</sub> = 1. Then there is a point in the n-dimensional cube \[−1, 1\]<sup>n</sup> in which all functions are simultaneously equal to 0.”

**Sources:**

- W. Tucker, Validated Numerics: A Short Introduction to Rigorous Computations, Princeton Univ. Press (2011)

### Shared noise symbols in affine arithmetic cancel first-order dependency bloat

**Remember:** Representing x̂ = x<sub>0</sub> + ∑ x<sub>i</sub> ε<sub>i</sub> with shared noise symbols makes x̂ − x̂ = 0, canceling linear interval bloat.

*True by definition.* Rank \#6735. MSC 65G40 (General methods in interval analysis), 65G30. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Affine arithmetic represents each uncertain quantity as an affine form x̂ = x<sub>0</sub> + ∑<sub>i=1</sub><sup>n</sup> x<sub>i</sub> ε<sub>i</sub> where the noise symbols ε<sub>i</sub> ∈ \[−1, 1\] are shared across correlated variables, while nonlinear operations append one fresh noise symbol bounding their linearization error.

**Problem.** Because every affine combination tracks correlations through shared ε<sub>i</sub>, identities like x̂ − x̂ = 0 hold exactly and enclosure overestimation drops from linear O(w) to quadratic O(w²) in input width.

**How the definition helps.** Subtracting two affine forms subtracts corresponding coefficients x<sub>i</sub> − x<sub>i</sub> = 0 identically instead of adding widths as in plain interval arithmetic, while appending a new ε<sub>k</sub> for higher-order remainders preserves guaranteed enclosure (our own). Managing the growing number of noise symbols requires periodic condensation (our own).

**Wikipedia:** [Affine arithmetic](https://en.wikipedia.org/wiki/Affine_arithmetic). It says: “In AA, the quantities of interest are represented as affine combinations (affine forms) of certain primitive variables, which stand for sources of uncertainty in the data or approximations made during the computation. Affine arithmetic is meant to be an improvement on interval arithmetic (IA).”

**Sources:**

- J. Stolfi and L. H. de Figueiredo, An Introduction to Affine Arithmetic, TEMA Tend. Mat. Apl. Comput. 4 (2003) 297–312

### Validated numerics turns floating-point enclosures into mathematical proofs

**Remember:** Outward-rounded enclosures track every rounding and truncation error, turning machine runs into rigorous proofs.

*True by definition.* Rank \#10671. MSC 65G20 (Algorithms with automatic result verification), 65G40. arXiv math.NA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Validated numerics (rigorous computation) represents every intermediate quantity by a machine-representable enclosure (typically outward-rounded intervals or balls) guaranteed to contain the exact real value across all rounding and truncation errors.

**Problem.** Any property verified for every point of the final computed enclosure — such as a contraction bound, nonzero determinant, or positive eigenvalue — holds as a rigorous mathematical theorem for the exact continuous problem.

**How the definition helps.** Rounding lower bounds downward and upper bounds upward at every IEEE floating-point operation makes set inclusion an algebraic invariant of the entire program (our own). This enabled computer-assisted proofs of long-open conjectures such as the Lorenz attractor (Smale's 14th problem) (our own).

**Wikipedia:** [Validated numerics](https://en.wikipedia.org/wiki/Validated_numerics). It says: “Validated numerics, or rigorous computation, verified computation, reliable computation, numerical verification (German: Zuverlässiges Rechnen) is numerics including mathematically strict error (rounding error, truncation error, discretization error) evaluation, and it is one field of numerical analysis.”

**Sources:**

- W. Tucker, Validated Numerics: A Short Introduction to Rigorous Computations, Princeton Univ. Press (2011)

### Interval Newton enclosures certify all roots or rule them out

**Remember:** Defining N(X) = m − f(m)/F′(X) traps every root of f in X inside N(X) ∩ X, so emptiness proves no root exists.

*True by definition.* Rank \#11549. MSC 65G20 (Algorithms with automatic result verification), 65G40. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a differentiable function f on an interval X with midpoint m and derivative enclosure F′(X) ⊇ f′(X) not containing zero, the interval Newton operator is N(X) = m − f(m)/F′(X), iterated via X<sub>k+1</sub> = X<sub>k</sub> ∩ N(X<sub>k</sub>).

**Problem.** Every root of f in X lies in N(X) ∩ X; thus N(X) ∩ X = ∅ certifies that X has no root, while N(X) ⊆ X certifies existence and uniqueness of a root in X.

**How the definition helps.** By the mean value theorem, any root z ∈ X satisfies f(m) = f′(ξ)(m − z) for some ξ ∈ X, so z = m − f(m)/f′(ξ) ∈ N(X) automatically (our own). When N(X) ⊆ X, Brouwer's fixed-point theorem guarantees a root and 0 ∉ F′(X) forces strict monotonicity and uniqueness (our own).

**Wikipedia:** [Interval arithmetic](https://en.wikipedia.org/wiki/Interval_arithmetic), [Numerical certification](https://en.wikipedia.org/wiki/Numerical_certification). It says: “This guarantees that the result produces all zeros in the initial range. Conversely, it proves that no zeros of f were in the initial range \[x\] if a Newton step produces the empty set.”

**Sources:**

- R. E. Moore, Interval Analysis, Prentice-Hall (1966)
- W. Tucker, Validated Numerics: A Short Introduction to Rigorous Computations, Princeton Univ. Press (2011)

### Set-based interval operations are automatically inclusion monotone

**Remember:** Defining X ∗ Y = {x ∗ y : x ∈ X, y ∈ Y} makes larger input intervals yield larger outputs by induction.

*True by definition. Confidence: medium.* Rank \#12433. MSC 65G30 (Interval and finite arithmetic), 65G40. arXiv math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For intervals X and Y, define X ∗ Y as the set of all results x ∗ y with x in X and y in Y. For the four arithmetic operations this set is again an interval, if division by an interval containing zero is excluded.

**Problem.** If X ⊆ X′ and Y ⊆ Y′, then X ∗ Y ⊆ X′ ∗ Y′. By induction, every expression built from these operations is inclusion monotone wherever it is defined.

**How the definition helps.** A larger input interval only adds operand pairs, so the set of results can only grow. Induction on the expression extends this to every formula. That the endpoint formulas compute this same set is a separate theorem, and outward rounding needs its own argument.

**Wikipedia:** [Interval arithmetic](https://en.wikipedia.org/wiki/Interval_arithmetic). It says: “A binary operation ∗ on two intervals, such as addition or multiplication is defined by”

**Sources:** none listed.

### Rank-one Broyden updates satisfy the secant equation without Jacobians

**Remember:** Minimizing ‖B<sub>k+1</sub> − B<sub>k</sub>‖F subject to B{k+1} s<sub>k</sub> = y<sub>k</sub> updates the Jacobian by one rank-1 outer product in O(n²) flops.

*True by definition.* Rank \#6905. MSC 65H10 (Numerical computation of solutions to systems of equations). arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given step s<sub>k</sub> = x<sub>k+1</sub> − x<sub>k</sub> and residual change y<sub>k</sub> = F(x<sub>k+1</sub>) − F(x<sub>k</sub>), Broyden's method defines the next Jacobian approximation B<sub>k+1</sub> = B<sub>k</sub> + ((y<sub>k</sub> − B<sub>k</sub> s<sub>k</sub>) s<sub>k</sub>ᵀ) / (s<sub>k</sub>ᵀ s<sub>k</sub>).

**Problem.** B<sub>k+1</sub> is the unique minimal Frobenius-norm update obeying the secant equation B<sub>k+1</sub> s<sub>k</sub> = y<sub>k</sub>, giving local q-superlinear convergence for nonlinear systems at O(n²) work per step via Sherman–Morrison.

**How the definition helps.** Because (y<sub>k</sub> − B<sub>k</sub> s<sub>k</sub>) s<sub>k</sub>ᵀ / (s<sub>k</sub>ᵀ s<sub>k</sub>) acts only along s<sub>k</sub> and leaves B<sub>k</sub> unchanged on s<sub>k</sub><sup>⊥</sup>, Pythagoras in Frobenius norm proves optimality in one line (our own). Bounded deterioration of ‖B<sub>k</sub> − J(x\*)‖<sub>F</sub> then guarantees Dennis–Moré superlinear convergence without recomputing J (our own).

**Wikipedia:** [Broyden's method](https://en.wikipedia.org/wiki/Broyden%27s_method). It says: “The idea behind Broyden's method is to compute the whole Jacobian at most only at the first iteration, and to do rank-one updates at other iterations.”

**Sources:**

- C. G. Broyden, A Class of Methods for Solving Nonlinear Simultaneous Equations, Math. Comp. 19 (1965) 577–593

### Jacobian-free Newton–Krylov replaces explicit matrices by directional differences

**Remember:** Directional differences J(x)v ≈ (F(x + εv) − F(x))/ε feed GMRES directly, keeping Newton speed without forming J.

*True by definition.* Rank \#12132. MSC 65H10 (Numerical computation of solutions to systems of equations), 65F10. arXiv math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Jacobian-free Newton–Krylov (JFNK) method solves each Newton linear system J(x<sub>k</sub>) s<sub>k</sub> = −F(x<sub>k</sub>) inexactly by a Krylov method (such as GMRES) using finite-difference directional derivatives J(x<sub>k</sub>)v ≈ (F(x<sub>k</sub> + εv) − F(x<sub>k</sub>))/ε.

**Problem.** Because Krylov solvers require only matrix-vector products, JFNK solves huge PDE-discretized nonlinear systems with local superlinear/quadratic convergence (under Eisenstat–Walker forcing) and zero Jacobian assembly.

**How the definition helps.** Inexact Newton theory proves that driving linear residuals below η<sub>k</sub> ‖F(x<sub>k</sub>)‖ with η<sub>k</sub> → 0 preserves superlinear convergence, while directional differences supply Jv at one residual evaluation per Krylov step (our own). Effective preconditioning remains essential to keep inner Krylov iterations small (our own).

**Wikipedia:** [Newton–Krylov method](https://en.wikipedia.org/wiki/Newton%E2%80%93Krylov_method). It says: “The Jacobian itself might be too difficult to compute, but the GMRES method does not require the Jacobian itself, only the result of multiplying given vectors by the Jacobian. Often this can be computed efficiently via difference formulae.”

**Sources:**

- D. A. Knoll and D. E. Keyes, Jacobian-free Newton–Krylov methods: a survey of approaches and applications, J. Comput. Phys. 193 (2004) 357–397

### Matrix singularity M(λ)x = 0 generalizes eigenproblems to nonlinear λ

**Remember:** Defining eigenpairs by M(λ)x = 0 (x ≠ 0) generalizes pencils to nonlinear λ, enabling contour and Newton solvers.

*True by definition.* Rank \#9735. MSC 65H17 (Numerical solution of nonlinear eigenvalue and eigenvector problems), 65F15. arXiv math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given a holomorphic matrix-valued function M : Ω → ℂ<sup>n×n</sup>, a nonlinear eigenproblem seeks pairs (λ, x) with x ≠ 0 satisfying M(λ)x = 0 (so λ is a root of det M(λ) = 0 and x ∈ ker M(λ)).

**Problem.** Casting delayed, damped, and boundary-value vibration problems as M(λ)x = 0 unifies polynomial, rational, and transcendental eigenproblems under Keldysh resolvent expansions, contour integration (Beyn's method), and Newton-type solvers.

**How the definition helps.** Working directly with M(λ)x = 0 rather than expanding det M(λ) allows local linearization M(λ) ≈ M(σ) + (λ − σ)M′(σ) and residue projection via ∮ M(z)⁻¹ V dz to extract all eigenpairs inside a contour using small linear pencils (our own). Unlike linear pencils, nonlinear problems can have infinitely many eigenvalues and linearly dependent eigenvectors (our own).

**Wikipedia:** [Nonlinear eigenproblem](https://en.wikipedia.org/wiki/Nonlinear_eigenproblem). It says: “Specifically, it refers to equations of the form M(λ)x = 0, where x ≠ 0 is a vector, and M is a matrix-valued function of the number λ. The number λ is known as the (nonlinear) eigenvalue, the vector x as the (nonlinear) eigenvector, and (λ, x) as the eigenpair. The matrix M(λ) is singular at an eigenvalue λ.”

**Sources:**

- S. Güttel and F. Tisseur, The nonlinear eigenvalue problem, Acta Numer. 26 (2017) 1–94

### Aberth–Ehrlich deflation iterates converge cubically to all polynomial roots

**Remember:** Subtracting ∑<sub>j≠i</sub> (z<sub>i</sub> − z<sub>j</sub>)⁻¹ from p′/p deflates rival estimates implicitly for cubic all-root convergence.

*True by definition.* Rank \#11381. MSC 65H04 (Numerical computation of roots of polynomial equations). arXiv math.NA, cs.SC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a degree-n polynomial p and simultaneous root estimates z<sub>1</sub>, …, z<sub>n</sub>, the Aberth–Ehrlich method updates each estimate by z<sub>i</sub> ← z<sub>i</sub> − (p(z<sub>i</sub>)/p′(z<sub>i</sub>)) / (1 − (p(z<sub>i</sub>)/p′(z<sub>i</sub>)) ∑<sub>j≠i</sub> (z<sub>i</sub> − z<sub>j</sub>)⁻¹).

**Problem.** Whenever all roots of p are simple, the Aberth–Ehrlich iteration converges cubically to all n roots simultaneously while repelling distinct estimates from collapsing onto the same root.

**How the definition helps.** The update is literally Newton's step applied to the rational function p(z) / ∏<sub>j≠i</sub>(z − z<sub>j</sub>), whose log-derivative cancels the other roots' electrostatic repulsion and kills both first- and second-order error terms simultaneously (our own). This implicit deflation avoids the cumulative rounding instability of explicit polynomial division (our own).

**Wikipedia:** [Aberth method](https://en.wikipedia.org/wiki/Aberth_method). It says: “The Aberth method, or Aberth–Ehrlich method or Ehrlich–Aberth method, named after Oliver Aberth and Louis W. Ehrlich, is a root-finding algorithm developed in 1967 for simultaneous approximation of all the roots of a univariate polynomial. Locally, this method converges cubically (when all roots are simple).”

**Sources:**

- O. Aberth, Iteration methods for finding all zeros of a polynomial simultaneously, Math. Comp. 27 (1973) 339–344

### Homotopy paths deform known start roots to all target solutions

**Remember:** Lifting f(x) = 0 to H(x, t) = (1 − t)f(x) + γ t g(x) = 0 tracks smooth solution curves from easy roots of g.

*Makes the theorem clean to state or prove.* Rank \#12618. MSC 65H20 (Global methods, including homotopy approaches to the numerical solution of nonlinear equations), 65H14. arXiv math.NA, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A straight-line polynomial homotopy joins a target system f(x) = 0 to an easily solved start system g(x) = 0 via H(x, t) = (1 − t)f(x) + γ t g(x) = 0 for a generic complex constant γ and t running from 1 to 0.

**Problem.** With probability one over random γ ∈ ℂ, the solution paths starting at the isolated roots of g remain smooth and nonsingular for all t ∈ (0, 1\], reaching every isolated complex root of f at t = 0.

**How the definition helps.** Lifting into complex (x, t)-space lets paths bypass real singularities; by Bertini's theorem, generic γ avoids the codimension-two discriminant locus (our own). Each path then satisfies the smooth Davidenko ODE H<sub>x</sub> x′ + H<sub>t</sub> = 0, solvable by predictor–corrector tracking (our own).

**Wikipedia:** [Numerical algebraic geometry](https://en.wikipedia.org/wiki/Numerical_algebraic_geometry). It says: “The primary computational method used in numerical algebraic geometry is homotopy continuation, in which a homotopy is formed between two polynomial systems, and the isolated solutions (points) of one are continued to the other.”

**Sources:**

- A. J. Sommese and C. W. Wampler, The Numerical Solution of Systems of Polynomials Arising in Engineering and Science, World Scientific (2005)

### Generalized colleague matrices turn polynomial roots into eigenvalues

**Remember:** Representing multiplication by x mod p in a three-term recurrence basis makes the roots of p its eigenvalues.

*True by definition.* Rank \#10973. MSC 65H04 (Numerical computation of roots of polynomial equations), 65F15, 15A18. arXiv math.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a degree-n polynomial p, the generalized colleague matrix represents multiplication by x modulo p, up to transposition (our own interpretation). The basis is the first n elements of a three-term recurrence basis ordered by degree.

**Problem.** The eigenvalues of the generalized colleague matrix are the roots of the polynomial. So finding the roots of a function, once it is approximated by such a polynomial, becomes an eigenvalue problem.

**How the definition helps.** If p(λ) = 0, evaluation at λ is a nonzero left eigenvector of multiplication by x modulo p. If p(λ) ≠ 0, then x − λ is coprime to p, so multiplication by x − λ is invertible modulo p and λ is not an eigenvalue (our own argument). The recurrence gives the tridiagonal part, and reducing the last product modulo p gives the rank-one correction.

**Paper or page:** [Finding roots of complex analytic functions via generalized colleague matrices](https://arxiv.org/abs/2307.14494v3). It says: “The roots of the polynomial are the eigenvalues of the matrix C defined by the formula C = A + eₙ qᵀ,”

**Sources:**

- [Hanwen Zhang, Vladimir Rokhlin, Finding roots of complex analytic functions via generalized colleague matrices, arXiv:2307.14494v3 (2024)](https://arxiv.org/abs/2307.14494v3)
- [I. J. Good, The colleague matrix, a Chebyshev analogue of the companion matrix, Quarterly Journal of Mathematics 12 (1961) 61–68](https://doi.org/10.1093/qmath/12.1.61)

### Weak formulations test equations against dual spaces for Hilbert solvability

**Remember:** Replacing Au = f by a(u, v) = ⟨f, v⟩ for all v ∈ V lowers regularity demands and makes Lax–Milgram yield unique solutions.

*Makes the theorem clean to state or prove.* Rank \#1696. MSC 65J05 (General theory of numerical analysis in abstract spaces), 65J10. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak formulation of a linear operator equation casts it as finding u in a Hilbert space V such that a(u, v) = ℓ(v) for every test vector v ∈ V, where a is a bounded coercive bilinear form (\|a(u, v)\| ≤ M‖u‖‖v‖, a(v, v) ≥ α‖v‖²) and ℓ ∈ V\*.

**Problem.** By the Lax–Milgram theorem, every bounded coercive weak formulation admits a unique solution u ∈ V depending continuously on ℓ with ‖u‖ ≤ (1/α)‖ℓ‖<sub>V\*</sub>, transferring directly to every closed subspace V<sub>h</sub> ⊂ V.

**How the definition helps.** Riesz representation converts a(u, v) = ⟨Au, v⟩ with coercivity forcing ‖Au‖ ≥ α‖u‖, so A is injective with closed range; testing orthogonality proves surjectivity in two lines (our own). Restricting V to finite-dimensional subspaces V<sub>h</sub> preserves coercivity automatically, powering finite-element and spectral methods (our own).

**Wikipedia:** [Weak formulation](https://en.wikipedia.org/wiki/Weak_formulation). It says: “In a weak formulation, equations or conditions are no longer required to hold absolutely (and this is not even well defined) and has instead weak solutions only with respect to certain "test vectors" or "test functions". … The Lax–Milgram theorem, named after Peter Lax and Arthur Milgram who proved it in 1954, provides weak formulations for certain systems on Hilbert spaces.”

**Sources:**

- P. D. Lax and A. N. Milgram, Parabolic equations, Ann. Math. Stud. 33 (1954) 167–190

### Spectral decomposition turns self-adjoint operators into scalar multiplications

**Remember:** Spectral form A = ∫ λ dE(λ) reduces ‖f(A)‖ and iterative polynomial bounds to scalar suprema over σ(A).

*True by definition.* Rank \#219. MSC 65J05 (General theory of numerical analysis in abstract spaces), 47B15. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The spectral theorem represents any self-adjoint operator A on a Hilbert space as unitary to a multiplication operator (equivalently A = ∫<sub>σ(A)</sub> λ dE(λ) against a projection-valued spectral measure E), defining f(A) = ∫ f(λ) dE(λ) with ‖f(A)‖ = sup<sub>λ∈σ(A)</sub> \|f(λ)\|.

**Problem.** Norms of polynomials, resolvents, exponentials, and regularization filters applied to self-adjoint operators collapse to scalar suprema over the real spectrum σ(A).

**How the definition helps.** Because the spectral representation is an isometric \*-homomorphism from bounded Borel functions on σ(A) into operators, estimating ‖p(A)‖ for Krylov methods or ‖(A + αI)⁻¹A‖ for Tikhonov becomes elementary 1D calculus on σ(A) (our own). Proving existence of the spectral measure is the deep functional-analytic core (our own).

**Wikipedia:** [Spectral theorem](https://en.wikipedia.org/wiki/Spectral_theorem). It says: “In general, the spectral theorem identifies a class of linear operators that can be modeled by multiplication operators, which are as simple as one can hope to find.”

**Sources:**

- M. Reed and B. Simon, Methods of Modern Mathematical Physics, Vol. I, Academic Press (1980)

### The discrete inf-sup condition makes saddle-point methods stable

**Remember:** Bounding inf<sub>q</sub> sup<sub>v</sub> b(v, q)/(‖v‖‖q‖) ≥ β &gt; 0 uniformly in h guarantees unique, oscillation-free mixed solutions.

*Rules out counterexamples.* Rank \#6033. MSC 65J10 (Numerical solutions to equations with linear operators), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A pair of discrete trial-and-test spaces (V<sub>h</sub>, Q<sub>h</sub>) with bilinear coupling b satisfies the Ladyzhenskaya–Babuška–Brezzi (inf-sup) condition if inf<sub>q∈Q<sub>h</sub></sub> sup<sub>v∈V<sub>h</sub></sub> b(v, q)/(‖v‖‖q‖) ≥ β &gt; 0 independently of mesh size h.

**Problem.** Together with coercivity on the discrete kernel, the LBB condition guarantees unique solvability, uniform stability, and quasi-optimal error bounds for mixed and saddle-point finite element methods.

**How the definition helps.** The inf-sup bound states directly that the transpose coupling operator B<sub>h</sub>ᵀ is bounded below by β on Q<sub>h</sub>, preventing spurious pressure modes in its kernel (our own). Inverting B<sub>h</sub>ᵀ uniformly in h then controls both primal and multiplier errors by best approximation in (V<sub>h</sub>, Q<sub>h</sub>) (our own).

**Wikipedia:** [Ladyzhenskaya–Babuška–Brezzi condition](https://en.wikipedia.org/wiki/Ladyzhenskaya%E2%80%93Babu%C5%A1ka%E2%80%93Brezzi_condition), [Babuška–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Babu%C5%A1ka%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “In numerical partial differential equations, the Ladyzhenskaya–Babuška–Brezzi (LBB) condition is a sufficient condition for a saddle point problem to have a unique solution that depends continuously on the input data.”

**Sources:**

- I. Babuška, The finite element method with Lagrangian multipliers, Numer. Math. 20 (1973) 179–192
- F. Brezzi, On the existence, uniqueness and approximation of saddle-point problems, RAIRO Anal. Numér. 8 (1974) 129–151

### Uniform boundedness turns pointwise operator limits into norm stability

**Remember:** Completeness turns pointwise boundedness into sup<sub>n</sub> ‖T<sub>n</sub>‖ &lt; ∞, proving stability is necessary for convergence.

*Rules out counterexamples.* Rank \#1198. MSC 65J05 (General theory of numerical analysis in abstract spaces), 46B20. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The uniform boundedness principle (Banach–Steinhaus theorem) states that for any family {T\_α} of bounded linear operators from a Banach space X into a normed space Y, pointwise boundedness (sup\_α ‖T\_α x‖ &lt; ∞ for every x ∈ X) implies uniform norm boundedness sup\_α ‖T\_α‖ &lt; ∞.

**Problem.** A consistent sequence of discretization operators or quadrature rules converges for every element of a Banach space if and only if its operator norms are uniformly bounded (explaining both Lax stability and divergence of high-degree Newton–Cotes).

**How the definition helps.** Baire's category theorem on the complete domain X forces some closed ball to stay uniformly bounded under {T\_α}, and linearity rescales that ball to the unit sphere (our own). Without uniform norm bounds, Baire category produces an explicit dense set of data on which the numerical method diverges (our own).

**Wikipedia:** [Uniform boundedness principle](https://en.wikipedia.org/wiki/Uniform_boundedness_principle). It says: “In its basic form, it asserts that for a family of continuous linear operators (and thus bounded operators) whose domain is a Banach space, pointwise boundedness is equivalent to uniform boundedness in operator norm.”

**Sources:**

- R. Kress, Numerical Analysis, Springer (1998)

### Compact perturbations reduce operator invertibility to injectivity via Fredholm

**Remember:** For compact K, injectivity of I − K implies bounded invertibility, making projection schemes stable for large n.

*True by definition.* Rank \#3918. MSC 65J10 (Numerical solutions to equations with linear operators), 47A53. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded linear operator K on a Banach space is compact if it maps bounded sets into relatively compact sets (equivalently, norm limits of finite-rank operators when a Schauder basis exists).

**Problem.** By the Fredholm alternative, I − K is boundedly invertible if and only if ker(I − K) = {0}; consequently, for any sequence of projections P<sub>n</sub> → I strongly, P<sub>n</sub>(I − K)P<sub>n</sub> is uniformly invertible for all sufficiently large n.

**How the definition helps.** Compactness forces ‖(I − P<sub>n</sub>)K‖ → 0 in operator norm (not merely strongly), so I − P<sub>n</sub> K becomes a norm-small perturbation of invertible I − K and inherits uniform inverse bounds by Neumann series (our own). This is why second-kind Fredholm equations discretize with O(1) condition numbers (our own).

**Wikipedia:** [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative), [Compact operator](https://en.wikipedia.org/wiki/Compact_operator). It says: “Compact operators partly restore this finite-dimensional behavior by sending bounded sets to sets whose closures are compact, or equivalently, in normed spaces, by sending bounded sequences to sequences with convergent subsequences. … They play a central role in the Fredholm alternative.”

**Sources:**

- R. Kress, Linear Integral Equations, 3rd ed., Springer (2014)

### Lie–Trotter product limits prove splitting convergence for noncommuting operators

**Remember:** Alternating flows (e<sup>tA/n</sup> e<sup>tB/n</sup>)<sup>n</sup> converges to e<sup>t(A+B)</sup> without commutativity, proving operator splitting.

*True by definition.* Rank \#8312. MSC 65J08 (Numerical solutions to abstract evolution equations), 47D06. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For matrices or contraction-semigroup generators A, B whose closure A + B generates a semigroup, the Lie–Trotter product formula approximates the coupled evolution by alternating substeps (e<sup>tA/n</sup> e<sup>tB/n</sup>)<sup>n</sup>.

**Problem.** As n → ∞, (e<sup>tA/n</sup> e<sup>tB/n</sup>)<sup>n</sup> converges strongly to e<sup>t(A+B)</sup> uniformly on compact time intervals, enabling split-step integration of advection-diffusion and Schrödinger equations.

**How the definition helps.** Writing the one-step defect e<sup>hA</sup> e<sup>hB</sup> − e<sup>h(A+B)</sup> = O(h²) and telescoping n contraction steps bounds the global error by n · O(h²) = O(t/n) → 0 (our own). In infinite dimensions, Chernoff's product theorem handles unbounded generators via strong resolvent convergence (our own).

**Wikipedia:** [Lie product formula](https://en.wikipedia.org/wiki/Lie_product_formula). It says: “In mathematics, the Lie product formula, named for Sophus Lie (1875), but also widely called the Trotter product formula, named after Hale Trotter, states that for arbitrary m × m real or complex matrices A and B, e<sup>A+B</sup> = lim<sub>n→∞</sub> (e<sup>A/n</sup> e<sup>B/n</sup>)<sup>n</sup>. … The Lie–Trotter product formula and the Trotter–Kato theorem extend this to certain unbounded linear operators A and B.”

**Sources:**

- H. F. Trotter, On the product of semi-groups of operators, Proc. AMS 10 (1959) 545–551

### Petrov–Galerkin oblique projections decouple trial and test spaces cleanly

**Remember:** Testing a(u<sub>h</sub>, w<sub>h</sub>) = ℓ(w<sub>h</sub>) on a distinct space W<sub>h</sub> ≠ V<sub>h</sub> creates stable oblique projections for nonsymmetric PDEs.

*True by definition.* Rank \#11959. MSC 65J10 (Numerical solutions to equations with linear operators), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Petrov–Galerkin method approximates a(u, w) = ℓ(w) by choosing distinct finite-dimensional trial and test spaces V<sub>h</sub> and W<sub>h</sub> of equal dimension and solving a(u<sub>h</sub>, w<sub>h</sub>) = ℓ(w<sub>h</sub>) for all w<sub>h</sub> ∈ W<sub>h</sub>.

**Problem.** Whenever the discrete inf-sup constant β<sub>h</sub> = inf<sub>v∈V<sub>h</sub></sub> sup<sub>w∈W<sub>h</sub></sub> \|a(v, w)\|/(‖v‖‖w‖) stays bounded below, u<sub>h</sub> is unique and quasi-optimal: ‖u − u<sub>h</sub>‖ ≤ (1 + M/β<sub>h</sub>) inf<sub>v∈V<sub>h</sub></sub> ‖u − v‖.

**How the definition helps.** Separating W<sub>h</sub> from V<sub>h</sub> frees the solver to align test functions with the adjoint operator (such as upwind or optimal test functions), restoring stability on convection-dominated or odd-order problems where Bubnov–Galerkin oscillates (our own). In operator terms it defines a bounded oblique projection onto V<sub>h</sub> (our own).

**Wikipedia:** [Petrov–Galerkin method](https://en.wikipedia.org/wiki/Petrov%E2%80%93Galerkin_method). It says: “In an operator formulation of the differential equation, Petrov–Galerkin method can be viewed as applying a projection that is not necessarily orthogonal, in contrast to Bubnov-Galerkin method.”

**Sources:**

- I. Babuška, Error-bounds for finite element method, Numer. Math. 16 (1971) 322–333

### Alternating convex projections converge to intersections in Hilbert spaces

**Remember:** Iterating nearest-point projections P<sub>C</sub> onto closed convex sets shrinks error monotonically to their intersection.

*True by definition.* Rank \#9328. MSC 65J10 (Numerical solutions to equations with linear operators), 65J15, 47H09. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a Hilbert space H, the metric projection P<sub>C</sub>(x) onto a nonempty closed convex set C is the unique point minimizing ‖x − y‖ over y ∈ C. Alternating projections (POCS) iterates x<sub>k+1</sub> = P<sub>C<sub>m</sub></sub> ⋯ P<sub>C<sub>1</sub></sub>(x<sub>k</sub>).

**Problem.** Whenever ⋂ C<sub>j</sub> is nonempty, POCS converges weakly (and strongly for closed affine subspaces, to the exact orthogonal projection onto ⋂ C<sub>j</sub> by von Neumann–Halperin) to a feasible point in the intersection.

**How the definition helps.** Convexity makes every P<sub>C</sub> firmly nonexpansive: ‖P<sub>C</sub>(x) − z‖² ≤ ‖x − z‖² − ‖x − P<sub>C</sub>(x)‖² for all z ∈ C, forcing Fejér monotonicity toward ⋂ C<sub>j</sub> and vanishing step lengths (our own). When subspaces meet at nonzero Friedrichs angle, convergence is geometric (our own).

**Wikipedia:** [Projections onto convex sets](https://en.wikipedia.org/wiki/Projections_onto_convex_sets). It says: “The case when the sets are affine spaces is special, since the iterates not only converge to a point in the intersection (assuming the intersection is non-empty) but to the orthogonal projection of the point onto the intersection.”

**Sources:**

- H. H. Bauschke and P. L. Combettes, Convex Analysis and Monotone Operator Theory in Hilbert Spaces, 2nd ed., Springer (2017)

### Exponential integrators evolve stiff linear semigroups exactly via Duhamel

**Remember:** Evolving stiff L exactly via Duhamel u(t+h) = e<sup>hL</sup>u(t) + ∫ e<sup>(h−s)L</sup>N(u) ds removes explicit CFL barriers.

*True by definition.* Rank \#10013. MSC 65J08 (Numerical solutions to abstract evolution equations), 65L05, 37M05. arXiv math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a semilinear abstract evolution equation u̇ = Lu + N(u) with stiff linear generator L, an exponential integrator rewrites the exact step by Duhamel's variation-of-constants formula and approximates only the nonlinear term N(u) by polynomial interpolation, yielding exact φ<sub>k</sub>(hL) operator weights.

**Problem.** Because the stiff linear part e<sup>hL</sup> is integrated exactly without Taylor truncation, exponential integrators avoid explicit CFL stiffness limits while remaining explicit in the nonlinearity N.

**How the definition helps.** Factoring out the integrating factor e<sup>-tL</sup> absorbs the fast stiff dynamics into e<sup>hL</sup> and bounded φ-functions φ<sub>1</sub>(z) = (e<sup>z</sup> − 1)/z, so accuracy depends only on the smoothness of the slow nonlinearity N(u) (our own). Efficiently applying φ<sub>k</sub>(hL)v via Krylov subspaces makes the scheme practical in high dimensions (our own).

**Wikipedia:** [Exponential integrator](https://en.wikipedia.org/wiki/Exponential_integrator). It says: “This large class of methods from numerical analysis is based on the exact integration of the linear part of the initial value problem. Because the linear part is integrated exactly, this can help to mitigate the stiffness of a differential equation.”

**Sources:**

- M. Hochbruck and A. Ostermann, Exponential integrators, Acta Numer. 19 (2010) 209–286

### The Cayley transform turns skew-adjoint generators into unitary steps

**Remember:** The Cayley step (I + ½hA)(I − ½hA)⁻¹ maps dissipative A to contractions and skew-adjoint A to exact unitaries.

*True by definition.* Rank \#4859. MSC 65J08 (Numerical solutions to abstract evolution equations), 65M06. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given step size h &gt; 0 and an operator A on a Hilbert space, the Cayley transform (Crank–Nicolson / implicit midpoint propagator) is C<sub>h</sub>(A) = (I + ½hA)(I − ½hA)⁻¹.

**Problem.** Whenever A is dissipative (Re⟨Ax, x⟩ ≤ 0), C<sub>h</sub>(A) is a contraction for every h &gt; 0 (unconditional stability), and whenever A is skew-adjoint (A\* = −A), C<sub>h</sub>(A) is exactly unitary, conserving ‖u<sub>n</sub>‖ identically.

**How the definition helps.** Writing y = (I − ½hA)⁻¹x gives ‖(I + ½hA)y‖² − ‖(I − ½hA)y‖² = 2h Re⟨Ay, y⟩, which is ≤ 0 for dissipative A and identically 0 for skew-adjoint A (our own). Expanding (1 + z/2)/(1 − z/2) = e<sup>z</sup> + O(z³) also gives second-order accuracy for free (our own).

**Wikipedia:** [Cayley transform](https://en.wikipedia.org/wiki/Cayley_transform), [Crank–Nicolson method](https://en.wikipedia.org/wiki/Crank%E2%80%93Nicolson_method). It says: “As originally described by Cayley (1846), the Cayley transform is a mapping between skew-symmetric matrices and special orthogonal matrices. … In the theory of Hilbert spaces, the Cayley transform is a mapping between linear operators.”

**Sources:**

- J. M. Sanz-Serna and M. P. Calvo, Numerical Hamiltonian Problems, Chapman &amp; Hall (1994)

### Early-stopped Landweber sweeps regularize ill-posed operator equations

**Remember:** Early-stopping x<sub>k+1</sub> = x<sub>k</sub> + ω T\*(y<sup>δ</sup> − T x<sub>k</sub>) acts as spectral filter 1 − (1 − ωσ²)<sup>k</sup> to suppress noise.

*True by definition.* Rank \#7763. MSC 65J20 (Numerical solutions of ill-posed problems in abstract spaces; regularization), 65J22, 47J06. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an ill-posed linear operator equation Tx = y<sup>δ</sup> with 0 &lt; ω &lt; 2/‖T‖², Landweber iteration performs fixed-step gradient descent on ½‖Tx − y<sup>δ‖²</sup>: x<sub>k+1</sub> = x<sub>k</sub> + ω T\*(y<sup>δ</sup> − T x<sub>k</sub>) starting from x<sub>0</sub> = 0.

**Problem.** Landweber iteration exhibits semiconvergence: stopping early at an index k(δ) (such as via the discrepancy principle) acts as a convergent regularization method as noise δ → 0 without inverting T\*T.

**How the definition helps.** In the singular-value basis of T, k steps apply the explicit polynomial filter g<sub>k</sub>(σ²) = (1 − (1 − ωσ²)<sup>k</sup>)/σ², which matches 1/σ² on large singular values while staying bounded by ωk on small noisy ones (our own). Letting k → ∞ for fixed δ &gt; 0 amplifies noise again, so 1/k serves as the regularization parameter (our own).

**Wikipedia:** [Landweber iteration](https://en.wikipedia.org/wiki/Landweber_iteration). It says: “For ill-posed problems, the iterative method needs to be stopped at a suitable iteration index, because it semi-converges. This means that the iterates approach a regularized solution during the first iterations, but become unstable in further iterations. The reciprocal of the iteration index 1/k acts as a regularization parameter.”

**Sources:**

- H. W. Engl, M. Hanke, and A. Neubauer, Regularization of Inverse Problems, Kluwer (1996)

### Backus–Gilbert localized averages trade resolution for variance stability

**Remember:** Choosing weights so ∑ a<sub>i</sub> K<sub>i</sub>(r) ≈ δ(r − r<sub>0</sub>) balances spatial resolution against noise variance stably.

*True by definition.* Rank \#11481. MSC 65J22 (Numerical solution to inverse problems in abstract spaces), 65J20, 45Q05. arXiv math.NA, physics.geo-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given finitely many linear measurements y<sub>i</sub> = ∫ K<sub>i</sub>(r) u(r) dr of an unknown function u, the Backus–Gilbert method forms a localized average û(r<sub>0</sub>) = ∑ a<sub>i</sub>(r<sub>0</sub>) y<sub>i</sub> whose averaging kernel A(r<sub>0</sub>, r) = ∑ a<sub>i</sub> K<sub>i</sub>(r) has unit integral and minimizes spread plus noise variance.

**Problem.** Instead of pretending to recover pointwise values of an underdetermined infinite-dimensional u, Backus–Gilbert explicitly quantifies the optimal trade-off curve between spatial resolution width and error variance.

**How the definition helps.** Because the true value û(r<sub>0</sub>) = ∫ A(r<sub>0</sub>, r) u(r) dr is an exact weighted average of u regardless of unmeasured nullspace modes, optimizing a quadratic form in a<sub>i</sub> produces unique stable weights and a certified resolution kernel (our own). Sharpening the averaging kernel inevitably increases data-variance amplification along the trade-off curve (our own).

**Wikipedia:** [Backus–Gilbert method](https://en.wikipedia.org/wiki/Backus%E2%80%93Gilbert_method), [Inverse problem](https://en.wikipedia.org/wiki/Inverse_problem). It says: “Where other regularization methods, such as the frequently used Tikhonov regularization method, seek to impose smoothness constraints on the solution, Backus–Gilbert instead seeks to impose stability constraints, so that the solution would vary as little as possible if the input data were resampled multiple times.”

**Sources:**

- G. Backus and F. Gilbert, The Resolving Power of Gross Earth Data, Geophys. J. R. Astron. Soc. 16 (1968) 169–205

### Operator-norm completion makes injective equations isometric

**Remember:** Giving trial u the output norm ‖Bu‖ and completing turns any dense-range operator equation into an isometry.

*True by definition.* Rank \#10350. MSC 65J10 (Numerical solutions to equations with linear operators), 47A50, 46B04. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let B be an injective linear operator from a trial space into the dual V′ of a test space V. Give each trial function u the norm ‖Bu‖ in V′, which makes B an isometry by construction. Then complete the trial space in this norm and extend B continuously.

**Problem.** If the range of B is dense in V′, the extended operator is an isometric isomorphism from the completion onto V′. So the extended equation has exactly one solution for each right-hand side, with norm equal to that of the data.

**How the definition helps.** The isometry extends to the completion, and its image is complete, hence closed in V′. Density of the range makes the image all of V′, giving existence, uniqueness and equal norms (our own argument).

**Paper or page:** [A unified framework for the analysis, numerical approximation and model reduction of linear operator equations, Part I: Well-posedness in space and time](https://arxiv.org/abs/2508.05407v1). It says: “The main concept is completion and extension of operators starting from the strong form of the problem.”

**Sources:**

- [Moritz Feuerle, Richard Löscher, Olaf Steinbach, Karsten Urban, A unified framework for the analysis, numerical approximation and model reduction of linear operator equations, Part I: Well-posedness in space and time, arXiv:2508.05407v1 (2025)](https://arxiv.org/abs/2508.05407v1)

### Self-concordant barriers make Newton interior-point steps affine-invariant

**Remember:** Bounding a barrier's third derivative by its Hessian norm makes Newton steps scale-invariant and polynomial-time.

*Makes the theorem clean to state or prove.* Rank \#4012. MSC 65K05 (Numerical mathematical programming methods), 90C51. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A convex C³ barrier function f on the interior of a closed convex set C is self-concordant if \|f'''(x)\[u, u, u\]\| ≤ 2 (uᵀ f''(x) u)<sup>3/2</sup> for all u, and a ν-self-concordant barrier if also \|f'(x)\[u\]\| ≤ √ν (uᵀ f''(x) u)<sup>1/2</sup>.

**Problem.** Path-following interior-point methods built on a ν-self-concordant barrier solve convex programs to accuracy ε in O(√ν log(1/ε)) damped Newton iterations, independently of coordinate scaling.

**How the definition helps.** Measuring the third derivative in the local Hessian norm matches the exact affine invariance of Newton's step, avoiding Lipschitz-Hessian bounds that blow up near the boundary. Whenever the local Newton decrement λ<sub>f</sub>(x) &lt; 1, the Newton iterate stays inside C and converges quadratically, so updating the barrier weight along the central path stays within the quadratic zone in O(√ν) steps (our own summary).

**Wikipedia:** [Self-concordant function](https://en.wikipedia.org/wiki/Self-concordant_function). It says: “A self-concordant function is a function satisfying a certain differential inequality, which makes it particularly easy for optimization using Newton's method A self-concordant barrier is a particular self-concordant function, that is also a barrier function for a particular convex set.”

**Sources:**

- Yurii Nesterov and Arkadii Nemirovskii, Interior-Point Polynomial Algorithms in Convex Programming (1994)

### Proximal operators turn nonsmooth minimizers into fixed points

**Remember:** Defining prox<sub>f</sub>(v) = argmin<sub>x</sub> (f(x) + ½‖x − v‖²) is unique and has the exact minimizers of f as fixed points.

*True by definition.* Rank \#4528. MSC 65K10 (Numerical optimization and variational techniques), 90C25, 47N10. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a proper lower semicontinuous convex function f on a Hilbert space, the proximal operator is prox<sub>f</sub>(v) = argmin<sub>x</sub> (f(x) + ½‖x − v‖²), characterized by v − p ∈ ∂f(p).

**Problem.** The minimizer prox<sub>f</sub>(v) exists uniquely, is firmly nonexpansive, and satisfies prox<sub>f</sub>(x\*) = x\* if and only if x\* minimizes f, turning nonsmooth optimization into convergent fixed-point iteration.

**How the definition helps.** Adding ½‖x − v‖² makes the objective 1-strongly convex, ensuring a unique minimizer even when f is nonsmooth or flat (our own). Setting p = v in the optimality condition v − p ∈ ∂f(p) yields 0 ∈ ∂f(p) directly, so fixed points coincide with global minimizers (our own).

**Wikipedia:** [Proximal operator](https://en.wikipedia.org/wiki/Proximal_operator). It says: “Fixed points of prox<sub>f</sub> are minimizers of f: {x ∈ 𝒳 \| prox<sub>f</sub> x = x} = argmin f.”

**Sources:**

- J.-J. Moreau, Proximité et dualité dans un espace hilbertien, Bull. Soc. Math. France 93 (1965) 273–299
- N. Parikh and S. Boyd, Proximal algorithms, Found. Trends Optim. 1 (2014) 127–239

### P-matrices characterize unique solvability of linear complementarity

**Remember:** Requiring z ≥ 0, Mz + q ≥ 0, and zᵀ(Mz + q) = 0 has a unique solution for every q iff M is a P-matrix.

*True by definition.* Rank \#9674. MSC 65K15 (Numerical methods for variational inequalities and related problems), 90C33. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Given M ∈ ℝ<sup>n×n</sup> and q ∈ ℝ<sup>n</sup>, the linear complementarity problem LCP(q, M) seeks z ≥ 0 such that w = Mz + q ≥ 0 and zᵀw = 0; M is a P-matrix if every principal minor of M is strictly positive.

**Problem.** LCP(q, M) has a unique solution for every right-hand side q ∈ ℝ<sup>n</sup> if and only if M is a P-matrix, and convex quadratic programs and discretized obstacle problems reduce directly to symmetric positive-definite LCPs.

**How the definition helps.** The complementarity condition z<sub>i</sub> w<sub>i</sub> = 0 forces each coordinate into either an active or inactive face, partitioning ℝ<sup>n</sup> into 2<sup>n</sup> complementary cones (our own framing). Positive principal minors guarantee that these cones have coherent orientation and tile ℝ<sup>n</sup> bijectively without overlap or gaps.

**Wikipedia:** [Linear complementarity problem](https://en.wikipedia.org/wiki/Linear_complementarity_problem). It says: “If M is such that LCP(q, M) have a unique solution for every q, then M is a P-matrix. Both of these characterizations are sufficient and necessary.”

**Sources:**

- Richard W. Cottle, Jong-Shi Pang, and Richard E. Stone, The Linear Complementarity Problem (1992)

### A-stability imposes Dahlquist's sharp order-two barrier on multistep

**Remember:** Demanding decay on y′ = λy for every Re(λ) &lt; 0 bars explicit multistep methods and caps implicit order at 2.

*Makes the theorem clean to state or prove.* Rank \#3589. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65L06, 65L04. arXiv math.NA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Apply the method with fixed step h &gt; 0 to y′ = λy. It is A-stable if every numerical solution tends to zero for every complex λ with Re(λ) &lt; 0, for all starting values.

**Problem.** No explicit linear multistep method is A-stable. An A-stable linear multistep method has order at most two, and the trapezoidal rule minimizes the error constant among those of order two.

**How the definition helps.** A-stability turns the question into one about a single test equation, where the second Dahlquist barrier does the work. That barrier excludes explicit methods and bounds the order by two. The optimal error constant of the trapezoidal rule is a companion result.

**Wikipedia:** [Linear multistep method](https://en.wikipedia.org/wiki/Linear_multistep_method), [Stiff equation](https://en.wikipedia.org/wiki/Stiff_equation). It says: “The second Dahlquist barrier states that no explicit linear multistep methods are A-stable. Further, the maximal order of an (implicit) A-stable linear multistep method is 2.”

**Sources:**

- [G. Dahlquist, A special stability problem for linear multistep methods, BIT 3 (1963) 27–43](https://doi.org/10.1007/BF01963532)

### Zero-stability imposes Dahlquist's first barrier on multistep order

**Remember:** Keeping all characteristic roots inside the unit disk caps k-step linear multistep accuracy at k + 1 or k + 2.

*Rules out counterexamples.* Rank \#6425. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations), 65L20. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear k-step method ∑<sub>j=0</sub><sup>k</sup> α<sub>j</sub> y<sub>n+j</sub> = h ∑<sub>j=0</sub><sup>k</sup> β<sub>j</sub> f<sub>n+j</sub> has 2k + 1 free coefficients (after normalizing α<sub>k</sub> = 1), which could formally achieve order 2k if unconstrained by zero-stability.

**Problem.** By the first Dahlquist barrier, no zero-stable k-step linear multistep method can have order exceeding k + 1 (for odd k) or k + 2 (for even k), and no explicit zero-stable method can exceed order k.

**How the definition helps.** Transforming the root condition to the left half-plane via the Möbius map ζ = (z + 1)/(z − 1) forces the transformed generating polynomial r(z) to have nonnegative coefficients, constraining the rational approximant to log(1 + z) (our own summary). Nearly half the formal degrees of freedom must be spent preventing parasitic roots from escaping the unit disk.

**Wikipedia:** [Linear multistep method](https://en.wikipedia.org/wiki/Linear_multistep_method). It says: “The first Dahlquist barrier states that a zero-stable and linear q-step multistep method cannot attain an order of convergence greater than q + 1 if q is odd and greater than q + 2 if q is even.”

**Sources:**

- Germund Dahlquist, Convergence and stability in the numerical integration of ordinary differential equations (1956)

### Polynomial collocation reduces continuous ODEs to implicit Runge–Kutta

**Remember:** Enforcing u'(t<sub>n</sub> + c<sub>i</sub> h) = f on a degree-s polynomial builds an s-stage implicit RK method automatically.

*Makes the theorem clean to state or prove.* Rank \#6296. MSC 65L60 (Finite element, Rayleigh-Ritz, Galerkin and collocation methods for ordinary differential equations), 65L06. arXiv math.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An s-point ODE collocation method seeks a degree-s polynomial u on \[t<sub>n</sub>, t<sub>n</sub> + h\] matching u(t<sub>n</sub>) = y<sub>n</sub> and satisfying the ODE u'(t<sub>n</sub> + c<sub>i</sub> h) = f(t<sub>n</sub> + c<sub>i</sub> h, u(t<sub>n</sub> + c<sub>i</sub> h)) at s distinct nodes c<sub>1</sub>, …, c<sub>s</sub>.

**Problem.** Every polynomial collocation method is equivalent to an s-stage implicit Runge–Kutta method whose order equals the degree of exactness of the interpolatory quadrature rule on {c<sub>1</sub>, …, c<sub>s</sub>} (up to 2s at Gauss nodes).

**How the definition helps.** Writing u'(t) in the Lagrange basis at the collocation nodes and integrating from t<sub>n</sub> to t<sub>n</sub> + c<sub>i</sub> h immediately yields the Runge–Kutta stage equations with a<sub>ij</sub> = ∫<sub>0</sub><sup>c<sub>i</sub></sup> L<sub>j</sub>(τ) dτ (our own proof). By the Alekseev–Gröbner formula, integrating the residual against the quadrature error transfers quadrature exactness straight into superconvergence at the step endpoint.

**Wikipedia:** [Collocation method](https://en.wikipedia.org/wiki/Collocation_method). It says: “The idea is to choose a finite-dimensional space of candidate solutions (usually polynomials up to a certain degree) and a number of points in the domain (called collocation points), and to select that solution which satisfies the given equation at the collocation points.”

**Sources:**

- Ernst Hairer, Syvert P. Nørsett, and Gerhard Wanner, Solving Ordinary Differential Equations I (1993)

### The DAE differentiation index measures hidden constraints and solver barriers

**Remember:** Counting differentiations needed to turn F(x', x, t) = 0 into an ODE predicts consistent data and order reduction.

*Makes the theorem clean to state or prove.* Rank \#6027. MSC 65L80 (Numerical methods for differential-algebraic equations), 65L08, 34A09. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A differential-algebraic equation (DAE) F(x', x, t) = 0 has singular Jacobian ∂F/∂x'; its differentiation index is the minimum number of time differentiations of F required to express x' uniquely as a continuous function of (x, t).

**Problem.** Index-1 DAEs are solved cleanly by BDF and Radau IIA methods, whereas index-ν ≥ 2 DAEs impose hidden algebraic constraints on initial values and amplify numerical perturbations like (ν − 1)-th derivatives.

**How the definition helps.** Each differentiation needed to uncover a missing derivative reveals a hidden manifold that solutions must obey and converts round-off errors in constraints into numerical differentiation of noise (our own explanation). Thus the index immediately separates well-posed index-1 DAEs from ill-posed high-index systems needing index reduction.

**Wikipedia:** [Differential-algebraic system of equations](https://en.wikipedia.org/wiki/Differential-algebraic_system_of_equations). It says: “technically the distinction between an implicit ODE system \[that may be rendered explicit\] and a DAE system is that the Jacobian matrix ∂F(x˙,x,t)∂x˙ is a singular matrix for a DAE system.”

**Sources:**

- Uri M. Ascher and Linda R. Petzold, Computer Methods for Ordinary Differential Equations and Differential-Algebraic Equations (1998)

### Stiffly accurate A-stable Runge–Kutta methods are automatically L-stable

**Remember:** Matching output weights to the last row of invertible A sends amplification R(z) to zero as \|z\| → ∞.

*True by definition. Confidence: medium.* Rank \#11832. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65L04. arXiv math.NA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Runge–Kutta method with stage matrix A is stiffly accurate when its output weights equal the last row of A. On y′ = λy with step size h, one step multiplies the value by an amplification factor that depends on z = hλ.

**Problem.** Suppose a stiffly accurate method is A-stable, with amplification of magnitude at most one for Re z ≤ 0, and A is invertible. Then it is L-stable: its amplification also tends to zero as \|z\| tends to infinity.

**How the definition helps.** Equal weights make the output equal the last stage. On y′ = λy, the stages are (I − zA)⁻¹ applied to the vector with the starting value in every entry. So it suffices that (I − zA)⁻¹ tends to zero (our own argument). For invertible A, (I − zA)⁻¹ = −z⁻¹(A − z⁻¹I)⁻¹, which tends to zero as \|z\| grows.

**Wikipedia:** [L-stability](https://en.wikipedia.org/wiki/L-stability). It says: “A method is L-stable if it is A-stable and φ(z) → 0 as z → ∞,”

**Sources:** none listed.

### Symmetric modified midpoint steps give Gragg's even-h² extrapolation

**Remember:** Time-symmetric midpoint stepping expands error in h², so Bulirsch–Stoer kills two error orders per extrapolation.

*True by definition.* Rank \#9172. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations), 65B05. arXiv math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Gragg's modified midpoint method advances across an interval H in n even substeps of size h = H/n using leapfrog midpoint steps followed by a symmetric smoothing average, and Bulirsch–Stoer extrapolates the result in h² to h → 0.

**Problem.** Because the smoothed midpoint global error has an asymptotic expansion containing only even powers of h (c<sub>2</sub> h² + c<sub>4</sub> h⁴ + …), each Richardson or rational extrapolation stage eliminates two orders of accuracy at once.

**How the definition helps.** Replacing h by −h reverses the symmetric method back to the starting point, forcing the global error function e(H; h) to be even in h so every odd power vanishes identically (our own proof). Extrapolating in h² therefore reaches arbitrary high order rapidly with far fewer evaluations than nonsymmetric schemes.

**Wikipedia:** [Bulirsch–Stoer algorithm](https://en.wikipedia.org/wiki/Bulirsch%E2%80%93Stoer_algorithm). It says: “In numerical analysis, the Bulirsch–Stoer algorithm is a method for the numerical solution of ordinary differential equations which combines three powerful ideas: Richardson extrapolation, the use of rational function extrapolation in Richardson-type applications, and the modified midpoint method”

**Sources:**

- Ernst Hairer, Syvert P. Nørsett, and Gerhard Wanner, Solving Ordinary Differential Equations I (2nd ed., 1993)

### Sturm–Picone comparison counts eigenfunction zeros to bracket eigenvalues

**Remember:** Increasing λ increases zero counts monotonically, letting shooting isolate the n-th eigenvalue by bisection.

*True by definition.* Rank \#9147. MSC 65L15 (Numerical solution of eigenvalue problems involving ordinary differential equations), 34C10. arXiv math.NA, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For two self-adjoint equations (p<sub>1</sub> y')' + q<sub>1</sub> y = 0 and (p<sub>2</sub> y')' + q<sub>2</sub> y = 0 with 0 &lt; p<sub>2</sub> ≤ p<sub>1</sub> and q<sub>1</sub> ≤ q<sub>2</sub>, the Sturm–Picone comparison theorem relates the zeros of their nontrivial solutions via Picone's identity.

**Problem.** Between any two consecutive zeros of a solution to the first equation lies a zero of every nontrivial solution to the second, so the n-th Sturm–Liouville eigenfunction has exactly n interior zeros and λ<sub>n</sub> can be bracketed cleanly by counting sign changes.

**How the definition helps.** Integrating Picone's identity d/dx\[(u/v)(p<sub>1</sub> u'v − p<sub>2</sub> uv')\] = (q<sub>2</sub> − q<sub>1</sub>)u² + (p<sub>1</sub> − p<sub>2</sub>)(u')² + p<sub>2</sub>(u' − v'u/v)² ≥ 0 between zeros of u gives a contradiction if v has no zero there (our own proof). Numerically, counting zeros of a trial IVP solution at trial λ gives a monotone integer index for guaranteed bisection onto λ<sub>n</sub>.

**Wikipedia:** [Sturm–Picone comparison theorem](https://en.wikipedia.org/wiki/Sturm%E2%80%93Picone_comparison_theorem). It says: “Let u be a non-trivial solution of (1) with successive roots at z1 and z2 and let v be a non-trivial solution of (2). Then one of the following properties holds. There exists an x in (z1, z2) such that v(x) = 0; or there exists a λ in R such that v(x) = λ u(x).”

**Sources:**

- John D. Pryce, Numerical Solution of Sturm–Liouville Problems (1993)

### Multiple shooting tames exponential error growth across unstable BVPs

**Remember:** Splitting \[a, b\] into short IVP arcs with continuity matching cuts exponential growth e<sup>L(b−a)</sup> down to e<sup>Lh</sup>.

*Rules out counterexamples.* Rank \#9741. MSC 65L10 (Numerical solution of boundary value problems involving ordinary differential equations), 65L08, 37M05. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Direct multiple shooting partitions \[a, b\] into subintervals \[t<sub>j</sub>, t<sub>j+1</sub>\], introduces unknown initial values s<sub>j</sub> on each piece, integrates independent short IVPs in parallel, and enforces continuity y(t<sub>j+1</sub>; s<sub>j</sub>) − s<sub>j+1</sub> = 0 together with the boundary conditions.

**Problem.** On stiff or exponentially unstable BVPs where single shooting overflows with condition number e<sup>L(b−a)</sup>, multiple shooting bounds local growth by e<sup>LΔt</sup> and yields a well-conditioned block-bidiagonal Newton system.

**How the definition helps.** Because each IVP runs only over a short subinterval Δt, unstable modes never have room to swamp floating-point precision before the global linear solver couples them with the right-hand boundary condition (our own explanation). The block-sparse Jacobian factors in O(M) operations just like a finite-difference BVP.

**Wikipedia:** [Direct multiple shooting method](https://en.wikipedia.org/wiki/Direct_multiple_shooting_method). It says: “The method divides the interval over which a solution is sought into several smaller intervals, solves an initial value problem in each of the smaller intervals, and imposes additional matching conditions to form a solution on the whole interval.”

**Sources:**

- Herbert B. Keller, Numerical Solution of Two Point Boundary Value Problems (1976)

### The Magnus expansion keeps linear ODE propagators inside their Lie group

**Remember:** Writing Y(t) = exp(Ω(t))Y<sub>0</sub> with Ω built from iterated commutators of A(t) preserves matrix Lie-group structure.

*True by definition.* Rank \#9058. MSC 65L05 (Numerical methods for initial value problems involving ordinary differential equations), 65P10, 34A25. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a nonautonomous linear ODE Y'(t) = A(t)Y(t) where A(t) lies in a matrix Lie algebra g, the Magnus expansion writes the propagator as Y(t) = exp(Ω(t))Y(0), with Ω(t) = ∫ A + (1/2) ∬ \[A(t<sub>1</sub>), A(t<sub>2</sub>)\] + … built solely from integrals and commutators.

**Problem.** Any truncated and quadrature-discretized Magnus integrator stays strictly inside the matrix Lie group G (such as orthogonal, unitary, or symplectic matrices) regardless of truncation order.

**How the definition helps.** Because a Lie algebra is closed under linear combinations and commutators, every finite truncation Ω<sub>k</sub> remains in g, so applying the matrix exponential maps automatically back into G (our own explanation). Ordinary polynomial or Runge–Kutta steps add matrices in ambient ℝ<sup>n×n</sup> and drift off curved groups like SO(n) or Sp(2n).

**Wikipedia:** [Magnus expansion](https://en.wikipedia.org/wiki/Magnus_expansion). It says: “In mathematics and physics, the Magnus expansion, named after Wilhelm Magnus (1907–1990), provides an exponential representation of the product integral solution of a first-order homogeneous linear differential equation for a linear operator.”

**Sources:**

- Arieh Iserles, Hans Z. Munthe-Kaas, Syvert P. Nørsett, and Antonella Zanna, Lie-group methods (2000)

### Exponential dichotomy separates well-conditioned ODE BVPs from ill-posed ones

**Remember:** Splitting solutions into forward- and backward-decaying subspaces certifies when a two-point BVP is well-conditioned.

*Rules out counterexamples.* Rank \#8797. MSC 65L08 (Numerical solution of ill-posed problems involving ordinary differential equations), 65L10. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A linear ODE y' = A(t)y has an exponential dichotomy if a projection P splits its fundamental matrix into a stable subspace decaying exponentially as t → +∞ and an unstable subspace decaying exponentially as t → −∞.

**Problem.** A two-point boundary value problem is uniformly well-conditioned over long intervals if and only if the ODE has an exponential dichotomy whose boundary conditions control the decaying modes at the left end and the growing modes at the right end.

**How the definition helps.** Forward initial-value problems amplify unstable modes exponentially while backward problems amplify stable modes; placing boundary constraints on the matching ends traps every mode in its decaying direction so the BVP Green's function stays uniformly bounded (our own explanation). Violating this split makes the BVP exponentially ill-posed.

**Wikipedia:** [Exponential dichotomy](https://en.wikipedia.org/wiki/Exponential_dichotomy). It says: “What the exponential dichotomy says is that the norm of the projection onto the stable subspace of any orbit in the system decays exponentially as t → ∞ and the norm of the projection onto the unstable subspace of any orbit decays exponentially as t → −∞”

**Sources:**

- Uri M. Ascher, Robert M. M. Mattheij, and Robert D. Russell, Numerical Solution of Boundary Value Problems for Ordinary Differential Equations (1995)

### Compact finite differences trade a tridiagonal solve for spectral-like order

**Remember:** Coupling neighboring derivatives implicitly via α u'<sub>i−1</sub> + u'<sub>i</sub> + α u'<sub>i+1</sub> hits high order on a narrow stencil.

*Makes the theorem clean to state or prove.* Rank \#11889. MSC 65L12 (Finite difference and finite volume methods for ordinary differential equations), 65M06. arXiv math.NA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A compact (Padé or Hermitian) finite-difference scheme defines nodal derivatives implicitly through a banded linear relation ∑ α<sub>k</sub> u'<sub>i+k</sub> = h⁻¹ ∑ β<sub>k</sub> u<sub>i+k</sub> rather than an explicit weighted sum of function values alone.

**Problem.** Compact schemes achieve higher formal order (e.g., 4th order on 3 points, 6th order on 5 points) and far superior wavenumber resolution than explicit stencils of the same width, at the cost of one O(N) tridiagonal solve.

**How the definition helps.** Matching the rational Padé approximant to the Fourier symbol i kh instead of a pure trigonometric polynomial gains extra accuracy degrees of freedom without widening the stencil across boundaries (our own explanation). The narrow stencil simplifies boundary closures while keeping dispersion error tiny up to high wavenumbers.

**Wikipedia:** [Compact finite difference](https://en.wikipedia.org/wiki/Compact_finite_difference). It says: “Such approximations tend to be more accurate for their stencil size (i.e. their compactness) and, for hyperbolic problems, have favorable dispersive error and dissipative error properties when compared to explicit schemes.”

**Sources:**

- Sanjiva K. Lele, Compact finite difference schemes with spectral-like resolution (1992)

### Pantelides' structural algorithm reduces high-index DAEs to solvable index one

**Remember:** Bipartite matching spots minimally overdetermined subsets to differentiate, exposing hidden constraints systematically.

*Makes the theorem clean to state or prove.* Rank \#12824. MSC 65L80 (Numerical methods for differential-algebraic equations), 65L04. arXiv math.NA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Pantelides' algorithm models the sparsity incidence of equations and highest derivatives in a DAE as a bipartite graph and repeatedly identifies minimal structurally singular subsets of equations to differentiate with respect to time.

**Problem.** For structurally nonsingular high-index DAEs (such as multibody mechanical systems and circuits), Pantelides' algorithm finds all hidden algebraic constraints needed for consistent initialization and index-1 reduction.

**How the definition helps.** Whenever a subset of equations involves fewer highest-order derivatives than equations, no solver can determine derivatives without differentiating those algebraic relations (our own explanation). Augmenting-path matching locates exact minimal subsets automatically, preventing needless differentiation of already-differential equations.

**Wikipedia:** [Pantelides algorithm](https://en.wikipedia.org/wiki/Pantelides_algorithm). It says: “Pantelides algorithm in mathematics is a systematic method for reducing high-index systems of differential-algebraic equations to lower index. This is accomplished by selectively adding differentiated forms of the equations already present in the system.”

**Sources:**

- Constantinos C. Pantelides, The consistent initialization of differential-algebraic systems (1988)

### The logarithmic norm bounds ODE solution growth by exp(μ(A)t)

**Remember:** Defining μ(A) = max<sub>‖x‖=1</sub> Re⟨x, Ax⟩ bounds d/dt ‖x‖² ≤ 2μ(A)‖x‖², giving ‖e<sup>At</sup>‖ ≤ e<sup>μ(A)t</sup> directly.

*True by definition.* Rank \#12868. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 15A60. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a complex square matrix A with the Euclidean norm, the logarithmic norm μ(A) is the largest value of Re⟨x, Ax⟩ over unit vectors x.

**Problem.** Every solution of x′ = Ax satisfies ‖x(t)‖ ≤ exp(μ(A)t) ‖x(0)‖ for t ≥ 0.

**How the definition helps.** The derivative of ‖x‖² is 2 Re⟨x, Ax⟩, which the definition bounds by 2μ(A)‖x‖². Grönwall’s inequality then gives the bound (our own proof). The value μ(A) is the largest eigenvalue of the Hermitian part (A + A\*)/2 (our own). This inner-product definition agrees with the original definition of the logarithmic norm.

**Wikipedia:** [Logarithmic norm](https://en.wikipedia.org/wiki/Logarithmic_norm). It says: “the inner product definition is equivalent to the original definition”

**Sources:** none listed.

### Convex Euler combinations make SSP Runge–Kutta inherit stability

**Remember:** Writing each stage as a convex average of forward Euler steps carries any convex norm bound straight to the output.

*True by definition.* Rank \#11903. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65L06. arXiv math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A convex Euler representation writes each Runge–Kutta stage, and the output, as an average of forward Euler steps from earlier stages. Each Euler step adds a step length times the slope at its stage, and the average has nonnegative weights summing to one.

**Problem.** Suppose forward Euler cannot increase a chosen norm for step sizes below a given limit. If every Euler substep in the representation is within that limit, the full update cannot increase the norm.

**How the definition helps.** Each stage averages Euler steps that do not increase the norm, and the norm of an average is at most the average of the norms (our own). Induction over the stages carries the bound to the output (our own argument).

**Paper or page:** [Embedded error estimation and adaptive step-size control for optimal explicit strong stability preserving Runge--Kutta methods](https://arxiv.org/abs/1806.08693v1). It says: “then the solution obtained by ERK method satisfies the strong stability bound ‖uⁿ⁺¹‖ ≤ ‖uⁿ‖”

**Sources:** none listed.

### Lax–Richtmyer stability trades PDE convergence for uniform bounds

**Remember:** Uniform bounds on S<sub>h</sub><sup>n</sup> up to time T make stability equivalent to convergence for consistent linear schemes.

*Makes the theorem clean to state or prove.* Rank \#3351. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M06, 35B30. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A linear scheme with update Sₕ and time step τₕ is Lax–Richtmyer stable if, for each fixed T &gt; 0, the powers Sₕⁿ are bounded in norm uniformly. The bound must hold for all admissible grids and all n with 0 ≤ nτₕ ≤ T.

**Problem.** A consistent linear finite difference scheme for a well-posed linear initial value problem converges if and only if it is stable.

**How the definition helps.** Stability keeps the propagation of local errors bounded on each fixed time interval, uniformly in the grid. Consistency makes the local errors vanish on smooth solutions. The Lax–Richtmyer equivalence theorem turns these two facts into convergence and back.

**Wikipedia:** [Lax equivalence theorem](https://en.wikipedia.org/wiki/Lax_equivalence_theorem), [Well-posed problem](https://en.wikipedia.org/wiki/Well-posed_problem). It says: “It states that for a linear consistent finite difference method for a well-posed linear initial value problem, the method is convergent if and only if it is stable.”

**Sources:**

- [P. D. Lax and R. D. Richtmyer, Survey of the Stability of Linear Finite Difference Equations, Communications on Pure and Applied Mathematics 9 (1956)](https://doi.org/10.1002/cpa.3160090206)

### Conservative flux form forces weak limits to have exact shock speeds

**Remember:** Telescoping cell updates U<sub>i</sub><sup>n+1</sup> = U<sub>i</sub><sup>n</sup> − λ(F<sub>i+½</sub> − F<sub>i−½</sub>) sum by parts into weak solutions (Lax–Wendroff).

*Rules out counterexamples.* Rank \#2199. MSC 65M08 (Finite volume methods for initial value and initial-boundary value problems involving PDEs), 35L65, 65M12. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A finite volume scheme is conservative if it updates cell averages by Uᵢⁿ⁺¹ = Uᵢⁿ − (Δt/Δx)(Fᵢ₊½ − Fᵢ₋½) with a consistent numerical flux F. What leaves one cell through an interface then enters the next one exactly.

**Problem.** If the approximations of a conservative, consistent scheme converge in L¹ on bounded sets and keep bounded total variation, the limit is a weak solution. So its shocks move at the Rankine–Hugoniot speed.

**How the definition helps.** Summing the scheme against a test function is a discrete integration by parts, and in the limit it gives the weak form of the equation (our own). For Burgers' equation, take the nonconservative scheme Uᵢⁿ⁺¹ = Uᵢⁿ − λUᵢⁿ(Uᵢⁿ − Uᵢ₋₁ⁿ), with λ = Δt/Δx (our own). It never moves a step from 1 to 0, though the true shock speed is 1/2 (our own). Conservation excludes this failure, but the limit may still violate the entropy condition (our own).

**Paper or page:** [The Lax-Wendroff theorem for Patankar-type methods applied to hyperbolic conservation laws](https://arxiv.org/abs/2505.08387). It says: “If for any domain \[a,b\]×\[0,T\] the total variation TV(U⁽ˡ⁾(·,t)) is uniformly bounded for all l and t∈\[0,T\] and if U⁽ˡ⁾→u in L¹loc(ℝ×\[0,T)), then u is a weak solution of the conservation law”

**Sources:**

- [P. Lax and B. Wendroff, Systems of conservation laws, Comm. Pure Appl. Math. 13 (1960) 217–237](https://doi.org/10.1002/cpa.3160130205)

### Discontinuous Galerkin pairs high-order local elements with upwind fluxes

**Remember:** Dropping inter-element continuity makes mass matrices block-diagonal and couples elements by conservative fluxes.

*Makes the theorem clean to state or prove.* Rank \#4349. MSC 65M60 (Finite element, Rayleigh-Ritz and Galerkin methods for initial value and initial-boundary value problems involving PDEs), 65M08, 82M10. arXiv math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Discontinuous Galerkin (DG) method approximates a PDE by piecewise polynomials that may jump across element faces, integrating by parts on each element and coupling neighbors solely through single-valued numerical fluxes on interfaces.

**Problem.** DG combines arbitrary high-order accuracy on unstructured meshes, local elementwise conservation, upwind shock stabilization, and a block-diagonal mass matrix that inverts element-by-element for explicit time stepping.

**How the definition helps.** Relaxing global continuity decouples the trial basis across every element boundary, making the mass matrix strictly block-diagonal instead of globally coupled (our own explanation). Choosing monotone upwind interface fluxes injects exact boundary dissipation needed for L² stability of hyperbolic conservation laws.

**Wikipedia:** [Discontinuous Galerkin method](https://en.wikipedia.org/wiki/Discontinuous_Galerkin_method). It says: “They combine features of the finite element and the finite volume framework and have been successfully applied to hyperbolic, elliptic, parabolic and mixed form problems arising from a wide range of applications.”

**Sources:**

- Bernardo Cockburn and Chi-Wang Shu, Runge–Kutta discontinuous Galerkin methods for convection-dominated problems (2001)

### Godunov's scheme builds monotone shock capturing from local Riemann solvers

**Remember:** Evolving cell averages by exact interface Riemann waves yields conservative, entropy-satisfying shock capture.

*True by definition.* Rank \#4452. MSC 65M08 (Finite volume methods for initial value and initial-boundary value problems involving PDEs), 65M12, 35L65. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Godunov's finite-volume scheme interprets cell averages as piecewise-constant data, solves the exact local Riemann problem at every cell interface over one CFL-limited time step, and averages the exact wave solution back onto each cell.

**Problem.** Godunov's scheme is automatically conservative, monotone, TVD, and entropy-satisfying for scalar conservation laws, converging to the unique physical weak solution with shocks and rarefactions.

**How the definition helps.** Because the step applies the exact physical evolution operator (which is conservative, monotone, and entropy-decreasing) followed by cell averaging (which is also conservative, monotone, and convex-entropy-decreasing by Jensen's inequality), Godunov's scheme inherits all three properties directly by composition (our own proof).

**Wikipedia:** [Godunov's scheme](https://en.wikipedia.org/wiki/Godunov%27s_scheme). It says: “One can think of this method as a conservative finite volume method which solves exact, or approximate Riemann problems at each inter-cell boundary.”

**Sources:**

- Randall J. LeVeque, Finite Volume Methods for Hyperbolic Problems (2002)

### Global orthogonal spectral bases converge exponentially on smooth PDEs

**Remember:** Expanding smooth solutions in global Fourier or Chebyshev modes beats every finite order O(N<sup>−p</sup>) exponentially.

*Makes the theorem clean to state or prove.* Rank \#1542. MSC 65M70 (Spectral, collocation and related methods for initial value and initial-boundary value problems involving PDEs), 65N35, 82M22. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A spectral method expands the PDE solution in a global orthogonal basis (such as Fourier sinusoids on periodic domains or Chebyshev/Legendre polynomials on bounded intervals) and projects or collocates the residual.

**Problem.** For C<sup>∞</sup> solutions, spectral approximation error decays faster than every power N<sup>−p</sup>, and for analytic solutions it decays geometrically as O(ρ<sup>−N</sup>), reaching machine precision with far fewer degrees of freedom than finite differences.

**How the definition helps.** Repeated integration by parts of the Fourier or Chebyshev coefficients pulls down a factor of k⁻¹ for every continuous derivative (our own proof). Analyticity makes coefficients decay exponentially, transferring that decay directly to the Galerkin or collocation PDE error.

**Wikipedia:** [Spectral method](https://en.wikipedia.org/wiki/Spectral_method). It says: “Partially for this reason, spectral methods have excellent error properties, with the so-called "exponential convergence" being the fastest possible, when the solution is smooth.”

**Sources:**

- Lloyd N. Trefethen, Spectral Methods in MATLAB (2000)

### Coarse-coupled domain decomposition preconditions PDEs in parallel

**Remember:** Pairing independent subdomain solves with a coarse global space keeps Krylov condition numbers mesh-independent.

*Makes the theorem clean to state or prove.* Rank \#6901. MSC 65M55 (Multigrid methods; domain decomposition for initial value and initial-boundary value problems involving PDEs), 65N55. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Two-level overlapping Schwarz domain decomposition splits a PDE domain into overlapping subdomains Ω<sub>i</sub>, solves local boundary value problems independently on each Ω<sub>i</sub>, and adds a small coarse-grid global correction.

**Problem.** Without a coarse space, iteration counts grow like O(1/H) with the number of subdomains; adding the coarse correction bounds the preconditioned condition number uniformly by O(1 + H/δ), enabling scalable parallel implicit PDE solves.

**How the definition helps.** Local subdomain solves rapidly eliminate high-frequency local errors but propagate global information only one subdomain per iteration (our own explanation). The coarse space exchanges low-frequency modes across the entire domain in one step, closing the two-level energy bound.

**Wikipedia:** [Domain decomposition methods](https://en.wikipedia.org/wiki/Domain_decomposition_methods). It says: “domain decomposition methods solve a boundary value problem by splitting it into smaller boundary value problems on subdomains and iterating to coordinate the solution between adjacent subdomains. A coarse problem with one or few unknowns per subdomain is used to further coordinate the solution between the subdomains globally.”

**Sources:**

- Andrea Toselli and Olof Widlund, Domain Decomposition Methods—Algorithms and Theory (2005)

### Implicit level sets track merging and splitting interfaces on fixed grids

**Remember:** Encoding a moving front as {φ(x, t) = 0} evolves corners and topology changes smoothly via φ<sub>t</sub> + F\|∇φ\| = 0.

*Makes the theorem clean to state or prove.* Rank \#4802. MSC 65M25 (Numerical aspects of the method of characteristics for initial value and initial-boundary value problems involving PDEs), 65M06, 35R37. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The level-set method embeds a moving hypersurface Γ(t) as the zero contour {x : φ(x, t) = 0} of an ambient scalar function φ evolved on a fixed Cartesian grid by the Hamilton–Jacobi PDE φ<sub>t</sub> + F \|∇φ\| = 0.

**Problem.** Normals n = ∇φ/\|∇φ\| and curvature κ = ∇·n follow directly from grid derivatives, and topological merges, splits, and sharp corners occur automatically without reparameterizing or remeshing the interface.

**How the definition helps.** Lifting a codimension-one curve into a smooth ambient function trades brittle Lagrangian marker connectivity for a standard PDE on a fixed grid (our own explanation). When two contours touch, the zero level set merges naturally without a single special-case surgical operation.

**Wikipedia:** [Level-set method](https://en.wikipedia.org/wiki/Level-set_method). It says: “LSM can perform numerical computations involving curves and surfaces on a fixed Cartesian grid without having to parameterize these objects. LSM makes it easier to perform computations on shapes with sharp corners and shapes that change topology (such as by splitting in two or developing holes).”

**Sources:**

- Stanley Osher and James A. Sethian, Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton–Jacobi formulations (1988)

### Chorin's projection splits incompressible Navier–Stokes into Poisson solves

**Remember:** Advancing u\* then projecting onto divergence-free fields via Δp = ∇·u\* decouples velocity and pressure cleanly.

*Makes the theorem clean to state or prove.* Rank \#5647. MSC 65M22 (Numerical solution of discretized equations for initial value and initial-boundary value problems involving PDEs), 76M20, 65Z05. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Chorin's projection method advances incompressible Navier–Stokes in two stages: first compute an intermediate velocity u\* ignoring pressure, then solve the pressure Poisson equation Δp = (1/Δt) ∇·u\* and project u<sup>n+1</sup> = u\* − Δt ∇p.

**Problem.** Helmholtz–Hodge orthogonal projection enforces discrete incompressibility ∇·u<sup>n+1</sup> = 0 at every step while replacing an indefinite coupled velocity–pressure saddle-point system by decoupled elliptic solves.

**How the definition helps.** Taking the divergence of u<sup>n+1</sup> = u\* − Δt ∇p gives ∇·u<sup>n+1</sup> = ∇·u\* − Δt Δp = 0 identically by construction (our own proof). Decoupling velocity and pressure turns each step into fast symmetric positive-definite linear systems.

**Wikipedia:** [Projection method (fluid dynamics)](https://en.wikipedia.org/wiki/Projection_method_%28fluid_dynamics%29). It says: “The key advantage of the projection method is that the computations of the velocity and the pressure fields are decoupled.”

**Sources:**

- Alexandre Joel Chorin, Numerical solution of the Navier–Stokes equations (1968)

### Flux limiters bypass Godunov's barrier with nonlinear high-order TVD steps

**Remember:** Weighting high-order interface fluxes by a slope-ratio limiter φ(r) stays second-order smooth and oscillation-free.

*True by definition.* Rank \#7850. MSC 65M08 (Finite volume methods for initial value and initial-boundary value problems involving PDEs), 65M12. arXiv math.NA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A flux-limited (or MUSCL) high-resolution scheme writes each cell-face flux as F<sub>low</sub> + φ(r)(F<sub>high</sub> − F<sub>low</sub>), where r is the ratio of consecutive solution gradients and φ(r) lies inside Sweby's TVD limiter region with φ(1) = 1.

**Problem.** Flux-limited schemes evade Godunov's order-one barrier for linear monotone methods, delivering second-order accuracy in smooth regions while remaining strictly total-variation diminishing (oscillation-free) at shocks.

**How the definition helps.** Because φ depends nonlinearly on the solution slope ratio r, the scheme is no longer linear; where the solution is smooth (r ≈ 1), φ(1) = 1 recovers the second-order flux, while near extrema (r ≤ 0), φ(r) = 0 drops smoothly to the monotone upwind flux (our own explanation).

**Wikipedia:** [Flux limiter](https://en.wikipedia.org/wiki/Flux_limiter). It says: “They are used in high resolution schemes, such as the MUSCL scheme, to avoid the spurious oscillations (wiggles) that would otherwise occur with high order spatial discretization schemes due to shocks, discontinuities or sharp changes in the solution domain.”

**Sources:**

- Peter K. Sweby, High resolution schemes using flux limiters for hyperbolic conservation laws (1984)

### Pseudospectral FFT splitting evaluates nonlinear PDE terms in O(N log N)

**Remember:** Multiplying by ik in Fourier space and computing products on the grid cuts convolution from O(N²) to O(N log N).

*True by definition.* Rank \#8180. MSC 65M70 (Spectral, collocation and related methods for initial value and initial-boundary value problems involving PDEs), 65T50. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudospectral (collocation) method pairs a modal basis with a quadrature grid: derivatives are computed diagonally in spectral space while nonlinear products such as u · ∇u are multiplied pointwise in physical space via the FFT.

**Problem.** Pseudospectral methods retain spectral accuracy for smooth nonlinear PDEs (like Navier–Stokes and KdV) while reducing nonlinear term cost from O(N²) modal convolutions to O(N log N) per time step (with 2/3 dealiasing preventing wrap-around).

**How the definition helps.** Each operator is applied in the representation where it is diagonal—differentiation in frequency space and pointwise multiplication in physical space—bridged by fast O(N log N) transforms (our own explanation). Padding or zeroing the top third of modes eliminates quadratic aliasing exactly.

**Wikipedia:** [Pseudo-spectral method](https://en.wikipedia.org/wiki/Pseudo-spectral_method). It says: “They are closely related to spectral methods, but complement the basis by an additional pseudo-spectral basis, which allows representation of functions on a quadrature grid. This simplifies the evaluation of certain operators, and can considerably speed up the calculation when using fast algorithms such as the fast Fourier transform.”

**Sources:**

- Claudio Canuto, M. Yousuff Hussaini, Alfio Quarteroni, and Thomas A. Zang, Spectral Methods (2006)

### Perfectly matched layers absorb outgoing waves with zero reflection

**Remember:** Stretching coordinates into the complex plane damps outgoing waves exponentially with zero interface reflection.

*True by definition.* Rank \#5990. MSC 65M80 (Fundamental solutions, Green's function methods, etc. for initial value and initial-boundary value problems involving PDEs), 65M06, 78A40. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A perfectly matched layer (PML) surrounds a finite wave-simulation domain with an artificial medium obtained by analytically continuing spatial coordinates x → x + (i/ω) ∫ σ(s) ds into the complex plane.

**Problem.** In the continuous PDE, every plane wave at any incidence angle and frequency enters the PML with identically zero reflection and decays exponentially inside, cleanly truncating infinite wave domains.

**How the definition helps.** Complex coordinate stretching preserves the exact analytic dispersion relation and wave impedance across the boundary while turning oscillatory factors exp(i k x) into exponentially damped waves exp(i k x − (k/ω) ∫ σ ds) inside the layer (our own explanation). Thus a thin numerical boundary strip mimics infinite free space accurately.

**Wikipedia:** [Perfectly matched layer](https://en.wikipedia.org/wiki/Perfectly_matched_layer). It says: “The key property of a PML that distinguishes it from an ordinary absorbing material is that it is designed so that waves incident upon the PML from a non-PML medium do not reflect at the interface”

**Sources:**

- Jean-Pierre Bérenger, A perfectly matched layer for the absorption of electromagnetic waves (1994)

### Monotonicity bars oscillations but limits linear schemes to order one

**Remember:** Demanding nonnegative stencil weights preserves monotonicity but forces second-order consistency to fail (Godunov).

*Rules out counterexamples.* Rank \#9201. MSC 65M12 (Stability and convergence of numerical methods for initial value and initial-boundary value problems involving PDEs), 65M08. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear one-step finite difference scheme U<sub>j</sub><sup>n+1</sup> = ∑<sub>m</sub> c<sub>m</sub> U<sub>j+m</sub><sup>n</sup> for linear advection is monotone (monotonicity-preserving) if and only if every stencil weight satisfies c<sub>m</sub> ≥ 0.

**Problem.** No linear monotonicity-preserving finite difference scheme for advection can be more than first-order accurate (Godunov's order barrier theorem), motivating nonlinear slope limiters.

**How the definition helps.** Nonnegative weights summing to 1 form a discrete probability distribution with mean −ν and variance ∑ c<sub>m</sub>(m + ν)² ≥ 0 (our own). Second-order accuracy demands this variance equal zero, which is impossible for non-integer Courant number ν unless some weight goes negative (our own).

**Wikipedia:** [Godunov's theorem](https://en.wikipedia.org/wiki/Godunov%27s_theorem). It says: “In numerical analysis and computational fluid dynamics, Godunov's theorem — also known as Godunov's order barrier theorem — is a mathematical theorem important in the development of the theory of high-resolution schemes for the numerical solution of partial differential equations.”

**Sources:**

- S. K. Godunov, A difference method for numerical calculation of discontinuous solutions of the equations of hydrodynamics, Mat. Sb. 47 (1959) 271–306
- R. J. LeVeque, Finite Volume Methods for Hyperbolic Problems, Cambridge Univ. Press (2002)

### WENO smoothness weights blend stencils for high-order shock capturing

**Remember:** Convexly weighting candidate stencils inversely by oscillation indicators gives order 2k−1 smoothly and avoids shocks.

*True by definition.* Rank \#8506. MSC 65M08 (Finite volume methods for initial value and initial-boundary value problems involving PDEs), 65M06, 76M12. arXiv math.NA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Weighted Essentially Non-Oscillatory (WENO) reconstruction forms a convex combination of k candidate k-point polynomial stencils using nonlinear weights ω<sub>j</sub> ∝ d<sub>j</sub> / (ε + β<sub>j</sub>)² built from L²-derivative smoothness indicators β<sub>j</sub>.

**Problem.** On smooth regions, WENO automatically reproduces the optimal (2k − 1)-order upwind stencil, while across a discontinuity it assigns near-zero weight to every shock-crossing stencil without Gibbs oscillations.

**How the definition helps.** Where the solution is smooth, all smoothness indicators β<sub>j</sub> agree to high order, so ω<sub>j</sub> collapses to the optimal linear weights d<sub>j</sub> that cancel lower-order errors (our own explanation). If a stencil crosses a jump, its indicator β<sub>j</sub> jumps to O(1) while smooth stencils stay O(Δx²), driving the corrupted stencil's weight automatically to O(Δx⁴).

**Wikipedia:** [WENO methods](https://en.wikipedia.org/wiki/WENO_methods). It says: “In numerical solution of differential equations, WENO (weighted essentially non-oscillatory) methods are classes of high-resolution schemes. WENO are used in the numerical solution of hyperbolic partial differential equations.”

**Sources:**

- Guang-Shan Jiang and Chi-Wang Shu, Efficient implementation of weighted ENO schemes (1996)

### Dynamic adaptive mesh refinement focuses resolution onto moving PDE fronts

**Remember:** Recursively nesting finer space-time subgrids where error spikes captures moving shocks at a fraction of uniform cost.

*Makes the theorem clean to state or prove.* Rank \#6403. MSC 65M50 (Mesh generation, refinement, and adaptive methods for the numerical solution of initial value and initial-boundary value problems involving PDEs), 65M08. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Adaptive mesh refinement (AMR) dynamically creates and removes nested finer grid patches (and proportional smaller local time steps) around regions where a posteriori error or gradient indicators exceed a threshold, synchronizing coarse-fine fluxes conservatively.

**Problem.** For localized moving shocks, flame fronts, or vortices in d dimensions, AMR achieves fine-grid accuracy with O(N<sup>(d−1)/d</sup>) degrees of freedom instead of global uniform O(N) refinement while preserving discrete conservation.

**How the definition helps.** Subcycling fine patches in time keeps the local CFL ratio Δt/Δx uniform across levels, and refluxing coarse faces with summed fine fluxes maintains exact conservation across coarse-fine boundaries (our own explanation). Computational work tracks the low-dimensional front instead of the entire volume.

**Wikipedia:** [Adaptive mesh refinement](https://en.wikipedia.org/wiki/Adaptive_mesh_refinement). It says: “In numerical analysis, adaptive mesh refinement (AMR) is a method of adapting the accuracy of a solution within certain sensitive or turbulent regions of simulation, dynamically and during the time the solution is being calculated.”

**Sources:**

- Marsha J. Berger and Joseph Oliger, Adaptive mesh refinement for hyperbolic partial differential equations (1984)

### Immersed boundaries couple moving structures to fixed grids via delta forces

**Remember:** Spreading elastic boundary forces onto a fixed Cartesian grid via regularized deltas eliminates remeshing.

*Makes the theorem clean to state or prove.* Rank \#7328. MSC 65M85 (Fictitious domain methods for initial value and initial-boundary value problems involving PDEs), 76M20. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Peskin's immersed boundary method tracks a moving elastic boundary by Lagrangian markers X(s, t) while solving fluid equations on a fixed Cartesian grid, exchanging forces and velocities through a regularized Dirac delta kernel δ<sub>h</sub>.

**Problem.** Complex moving fluid–structure interactions (such as heart valves or swimming organisms) are solved on fast structured Cartesian grids without body-fitted remeshing, while matching spreading and interpolation operators conserve work identically.

**How the definition helps.** Replacing a moving geometric boundary condition by a singular body force F δ(x − X(s, t)) embeds the irregular domain inside a simple box (our own explanation). Because the velocity interpolation operator is the exact adjoint of the force spreading operator, power transfers cleanly between fluid and structure with zero spurious energy creation.

**Wikipedia:** [Immersed boundary method](https://en.wikipedia.org/wiki/Immersed_boundary_method). It says: “In computational fluid dynamics, the immersed boundary method originally referred to an approach developed by Charles Peskin in 1972 to simulate fluid-structure (fiber) interactions.”

**Sources:**

- Charles S. Peskin, The immersed boundary method (2002)

### Alternating-direction implicit splitting solves 2D diffusion in O(N) sweeps

**Remember:** Treating x implicitly on half-step one and y on half-step two keeps O(Δt²) stability via 1D tridiagonal sweeps.

*True by definition.* Rank \#5760. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65M22, 65N22. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Peaceman–Rachford ADI scheme splits each time step of u<sub>t</sub> = u<sub>xx</sub> + u<sub>yy</sub> into two half-steps: the first treats ∂<sub>xx</sub> implicitly and ∂<sub>yy</sub> explicitly, and the second reverses their roles.

**Problem.** For 2D parabolic PDEs on rectangular grids, ADI retains Crank–Nicolson's second-order accuracy and unconditional stability while replacing a 2D banded linear solve by fast O(N) 1D tridiagonal sweeps.

**How the definition helps.** Multiplying the two half-step amplification factors gives a product of two one-dimensional Cayley factors, each bounded by 1 in magnitude, while the O(Δt²) splitting perturbation factors neatly into a Crank–Nicolson-compatible term (our own proof). Every sweep decouples into independent lines solved by Thomas's algorithm.

**Wikipedia:** [Alternating-direction implicit method](https://en.wikipedia.org/wiki/Alternating-direction_implicit_method). It says: “It is also used to numerically solve parabolic and elliptic partial differential equations, and is a classic method used for modeling heat conduction and solving the diffusion equation in two or more dimensions. It is an example of an operator splitting method.”

**Sources:**

- D. W. Peaceman and H. H. Rachford Jr., The numerical solution of parabolic and elliptic differential equations (1955)

### Roe-averaged Jacobians resolve isolated shocks exactly in one linear solve

**Remember:** Choosing Ã(u<sub>L</sub>, u<sub>R</sub>) satisfying f(u<sub>R</sub>) − f(u<sub>L</sub>) = Ã(u<sub>R</sub> − u<sub>L</sub>) captures shocks without nonlinear Riemann solves.

*True by definition.* Rank \#8940. MSC 65M08 (Finite volume methods for initial value and initial-boundary value problems involving PDEs), 35L65, 76M12. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Roe's approximate Riemann solver replaces a nonlinear hyperbolic system at each cell interface by a constant-coefficient linear system with matrix Ã(u<sub>L</sub>, u<sub>R</sub>) that is diagonalizable with real eigenvalues, consistent with f'(u), and obeys the Rankine–Hugoniot property f(u<sub>R</sub>) − f(u<sub>L</sub>) = Ã(u<sub>R</sub> − u<sub>L</sub>).

**Problem.** Roe's interface flux preserves conservation, decouples into linear scalar upwind waves, and captures any isolated shock or contact discontinuity with zero numerical smearing.

**How the definition helps.** When u<sub>L</sub> and u<sub>R</sub> connect across a single shock of speed s, the Rankine–Hugoniot relation f(u<sub>R</sub>) − f(u<sub>L</sub>) = s(u<sub>R</sub> − u<sub>L</sub>) forces u<sub>R</sub> − u<sub>L</sub> to be an exact eigenvector of Ã with eigenvalue s (our own proof). Thus the linear Riemann decomposition places the entire jump on one exact wave instead of solving a nonlinear Riemann system.

**Wikipedia:** [Roe solver](https://en.wikipedia.org/wiki/Roe_solver). It says: “Once the Roe matrix corresponding to the interface between two cells is found, the intercell flux is given by solving the quasi-linear system as a truly linear system.”

**Sources:**

- Philip L. Roe, Approximate Riemann solvers, parameter vectors, and difference schemes (1981)

### Spectral elements pair high-degree nodal polynomials with diagonal mass

**Remember:** Collocating Gauss–Lobatto quadrature with nodal Lagrange points diagonalizes the mass matrix at high order.

*True by definition.* Rank \#8837. MSC 65M60 (Finite element, Rayleigh-Ritz and Galerkin methods for initial value and initial-boundary value problems involving PDEs), 65M70, 65N35. arXiv math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The spectral element method uses high-degree tensor-product Lagrange polynomials on Gauss–Lobatto–Legendre (GLL) nodes inside each element and evaluates element integrals by the matching GLL quadrature rule.

**Problem.** Because the Lagrange basis is Kronecker-delta at the quadrature nodes, the assembled mass matrix is strictly diagonal (exact mass lumping), enabling fast explicit wave propagation with geometric flexibility and spectral convergence.

**How the definition helps.** Evaluating ∫ φ<sub>i</sub> φ<sub>j</sub> by GLL quadrature annihilates every off-diagonal entry i ≠ j because φ<sub>i</sub>(x<sub>k</sub>) φ<sub>j</sub>(x<sub>k</sub>) = δ<sub>ik</sub> δ<sub>jk</sub> = 0 (our own proof). Despite the slight under-integration of degree 2p products, GLL quadrature maintains full p-order accuracy while eliminating global mass-matrix inversion.

**Wikipedia:** [Spectral element method](https://en.wikipedia.org/wiki/Spectral_element_method). It says: “In the numerical solution of partial differential equations, a topic in mathematics, the spectral element method (SEM) is a formulation of the finite element method (FEM) that uses high-degree piecewise polynomials as basis functions.”

**Sources:**

- Anthony T. Patera, A spectral element method for fluid dynamics: Laminar flow in a channel expansion (1984)

### IMEX splitting treats stiff linear terms implicitly and nonlinear ones explicitly

**Remember:** Pairing implicit diffusion with explicit advection removes Δt \~ Δx² stiffness without nonlinear implicit solves.

*True by definition.* Rank \#5752. MSC 65M22 (Numerical solution of discretized equations for initial value and initial-boundary value problems involving PDEs), 65M06, 65L04. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An Implicit–Explicit (IMEX) time-stepping scheme splits an evolution equation u<sub>t</sub> = F<sub>E</sub>(u) + F<sub>I</sub>(u) into a nonstiff (often nonlinear) part advanced explicitly and a stiff (typically linear) part advanced implicitly.

**Problem.** For advection–diffusion–reaction PDEs, IMEX Runge–Kutta and multistep methods eliminate the severe Δt = O(Δx²) parabolic stability barrier while requiring only linear elliptic solves per step.

**How the definition helps.** Treating the stiff linear operator implicitly places its large negative eigenvalues safely inside the A-stable region, while evaluating nonlinear advection or reaction explicitly avoids expensive Newton–Jacobian iterations (our own explanation). Coupling the two tableaus through order conditions preserves high accuracy without splitting error.

**Wikipedia:** [Explicit and implicit methods](https://en.wikipedia.org/wiki/Explicit_and_implicit_methods). It says: “Because of the difficulty of solving implicit equations, some methods use an implicit method for linear terms and an explicit method for nonlinear terms. These are called IMEX (Implicit-Explicit) schemes.”

**Sources:**

- Uri M. Ascher, Steven J. Ruuth, and Brian T. R. Wetton, Implicit-explicit methods for time-dependent partial differential equations (1995)

### SUPG streamline stabilization tames advection-dominated Galerkin elements

**Remember:** Adding a residual-weighted streamline test term τ(b·∇v) stabilizes convection without losing high-order consistency.

*True by definition.* Rank \#10647. MSC 65M60 (Finite element, Rayleigh-Ritz and Galerkin methods for initial value and initial-boundary value problems involving PDEs), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Streamline Upwind Petrov–Galerkin (SUPG), unified by the variational multiscale (VMS) framework, perturbs standard Galerkin test functions by τ (b·∇v<sub>h</sub>) weighted against the full strong PDE residual inside each element.

**Problem.** Where standard Galerkin develops wild node-to-node oscillations at high Péclet numbers, SUPG restores discrete coercivity along streamlines while preserving full Galerkin consistency (exact solutions satisfy the stabilized equation identically).

**How the definition helps.** Multiplying the full PDE residual (rather than just adding artificial diffusion) guarantees that the exact solution contributes zero stabilization error, avoiding the first-order crosswind smearing of isotropic upwinding (our own explanation). Along the flow direction b, the extra term τ‖b·∇u<sub>h</sub>‖² directly controls the convective derivative.

**Wikipedia:** [Variational multiscale method](https://en.wikipedia.org/wiki/Variational_multiscale_method). It says: “The milestone of stabilized methods for this class of problems can be considered the Streamline Upwind Petrov-Galerkin method (SUPG), designed during 80s for convection dominated-flows for the incompressible Navier–Stokes equations by Brooks and Hughes.”

**Sources:**

- Alexander N. Brooks and Thomas J. R. Hughes, Streamline upwind/Petrov–Galerkin formulations for convection dominated flows (1982)

### Monotone upwind ordering lets fast marching solve Eikonal fronts in one pass

**Remember:** Fixing the smallest trial arrival time first mirrors Dijkstra's algorithm to solve \|∇u\| = 1/f in O(N log N) time.

*True by definition.* Rank \#9424. MSC 65M25 (Numerical aspects of the method of characteristics for initial value and initial-boundary value problems involving PDEs), 65N06. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The fast marching method discretizes the Eikonal equation \|∇u\| = 1/f(x) (f &gt; 0) with a causal upwind finite-difference stencil and permanently accepts grid nodes one by one in strictly increasing order of arrival time u.

**Problem.** Because each accepted node's upwind update depends strictly on smaller already-accepted neighbors, fast marching computes the exact viscosity solution of the nonlinear Eikonal equation in a single O(N log N) heap pass.

**How the definition helps.** Monotonicity of the upwind quadratic update guarantees that no future node with a larger arrival time can ever reduce the smallest value currently in the narrow band (our own proof). That exact causality property reproduces Dijkstra's greedy invariant for continuous isotropic front propagation.

**Wikipedia:** [Fast marching method](https://en.wikipedia.org/wiki/Fast_marching_method). It says: “The algorithm is similar to Dijkstra's algorithm and uses the fact that information only flows outward from the seeding area.”

**Sources:**

- James A. Sethian, A fast marching level set method for monotonically advancing fronts (1996)

### Ensemble Kalman filters propagate sample covariances for large PDE models

**Remember:** Tracking an M-member forecast ensemble replaces intractable N × N PDE covariances with rank-M sample estimates.

*Makes the theorem clean to state or prove.* Rank \#8068. MSC 65M32 (Numerical methods for inverse problems for initial value and initial-boundary value problems involving PDEs), 65C05. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The ensemble Kalman filter (EnKF) propagates M perturbed realizations of a nonlinear PDE model forward in time and computes Kalman assimilation updates using the empirical sample covariance of the ensemble instead of an explicit N × N covariance matrix.

**Problem.** For geophysical and fluid PDEs with N \~ 10⁷–10⁹ grid unknowns, EnKF scales linearly in state dimension N and handles nonlinear dynamics directly without coding tangent-linear or adjoint operators.

**How the definition helps.** Storing and propagating an N × N covariance matrix costs O(N²) memory and O(N³) work, which is impossible for high-resolution PDEs (our own explanation). Approximating the covariance by M ≪ N nonlinear ensemble trajectories collapses all matrix-vector products into low-rank sample inner products.

**Wikipedia:** [Ensemble Kalman filter](https://en.wikipedia.org/wiki/Ensemble_Kalman_filter). It says: “The EnKF originated as a version of the Kalman filter for large problems (essentially, the covariance matrix is replaced by the sample covariance), and it is now an important data assimilation component of ensemble forecasting.”

**Sources:**

- Geir Evensen, Sequential data assimilation with a nonlinear quasi-geostrophic model using Monte Carlo methods to forecast error statistics (1994)

### Lattice Boltzmann streaming and collision recover Navier–Stokes locally

**Remember:** Relaxing discrete velocities locally and shifting along lattice links recovers fluid flow without Poisson solves.

*Makes the theorem clean to state or prove.* Rank \#5500. MSC 65M75 (Probabilistic methods, particle methods, etc. for initial value and initial-boundary value problems involving PDEs), 76M28, 82M20. arXiv physics.flu-dyn, math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The lattice Boltzmann method evolves discrete-velocity particle distributions f<sub>i</sub>(x, t) on a regular lattice through two simple steps: purely local BGK collision toward equilibrium f<sub>i</sub><sup>eq</sup> and exact shift streaming f<sub>i</sub>(x + c<sub>i</sub> Δt, t + Δt) = f<sub>i</sub>\*(x, t).

**Problem.** Via Chapman–Enskog multiscale expansion, the macroscopic moments ρ = ∑ f<sub>i</sub> and ρu = ∑ c<sub>i</sub> f<sub>i</sub> satisfy the weakly compressible Navier–Stokes equations to second order while handling complex porous boundaries via simple bounce-back rules.

**How the definition helps.** Lifting macroscopic velocity into a linear kinetic advection-relaxation system turns nonlinear convection (u·∇)u into exact linear grid shifts and local algebraic collision, eliminating global pressure-Poisson solves and making parallelization trivial (our own explanation).

**Wikipedia:** [Lattice Boltzmann methods](https://en.wikipedia.org/wiki/Lattice_Boltzmann_methods). It says: “Instead of solving the Navier–Stokes equations directly, a fluid density on a lattice is simulated with streaming and collision (relaxation) processes.”

**Sources:**

- Timm Krüger et al., The Lattice Boltzmann Method: Principles and Practice (2017)

### Semi-Lagrangian back-tracing removes advective CFL limits on fixed grids

**Remember:** Tracing characteristics backward from each fixed grid node and interpolating stays stable even at CFL ≫ 1.

*True by definition.* Rank \#10701. MSC 65M25 (Numerical aspects of the method of characteristics for initial value and initial-boundary value problems involving PDEs), 65M06. arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A semi-Lagrangian advection scheme computes u(x<sub>j</sub>, t<sub>n+1</sub>) by tracing the characteristic backward over Δt from each fixed Eulerian grid point x<sub>j</sub> to its departure point x<sub>d</sub> and interpolating u<sup>n</sup> at x<sub>d</sub>.

**Problem.** Because the numerical domain of dependence always tracks the true departure point regardless of Δt, semi-Lagrangian schemes bypass the explicit advective CFL barrier without suffering the mesh tangling of pure Lagrangian grids.

**How the definition helps.** Interpolating at the exact backward departure point x<sub>j</sub> − a Δt ensures the physical characteristic always lies inside the interpolation stencil even when \|a\|Δt ≫ Δx (our own explanation). Returning to the same regular grid every step avoids remeshing while enabling large time steps in weather and fluid models.

**Wikipedia:** [Semi-Lagrangian scheme](https://en.wikipedia.org/wiki/Semi-Lagrangian_scheme). It says: “A semi-Lagrangian scheme uses Eulerian framework but the discrete equations come from the Lagrangian perspective.”

**Sources:**

- Andrew Staniforth and Jean Côté, Semi-Lagrangian integration schemes for atmospheric models—A review (1991)

### Fictitious domain embedding replaces complex meshes with box solvers

**Remember:** Extending a PDE onto a regular bounding box with a boundary Lagrange multiplier unlocks fast structured solvers.

*Makes the theorem clean to state or prove.* Rank \#11013. MSC 65M85 (Fictitious domain methods for initial value and initial-boundary value problems involving PDEs), 65N85. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A fictitious domain method embeds a geometrically complex physical domain Ω inside a simple regular box B ⊃ Ω, extends the PDE to B, and enforces the boundary condition on ∂Ω weakly via a distributed Lagrange multiplier or penalty.

**Problem.** Discretizing on a fixed Cartesian grid over B avoids expensive body-fitted mesh generation (especially for moving domains) while allowing FFT, multigrid, or fast structured preconditioners to solve the extended system.

**How the definition helps.** Trading geometric conformity of the mesh for an algebraic saddle-point constraint on ∂Ω keeps the discrete PDE operator constant and regular across the bounding box (our own explanation). Under a discrete inf-sup compatibility condition between box and boundary spaces, the restricted solution converges optimally on Ω.

**Wikipedia:** [Fictitious domain method](https://en.wikipedia.org/wiki/Fictitious_domain_method). It says: “The method consists of extending the equations beyond the physical boundaries and enforcing the interface conditions through a distributed Lagrange multiplier in order to recover the correct solution within the original domain of interest.”

**Sources:**

- Roland Glowinski, Tsorng-Whay Pan, and Jacques Périaux, A fictitious domain method for Dirichlet problem and applications (1994)

### Particle-in-cell couples Lagrangian kinetics with Eulerian grid fields

**Remember:** Depositing particle charges to a grid for O(N) field solves breaks the O(N<sub>p</sub>²) pairwise kinetic bottleneck.

*Makes the theorem clean to state or prove.* Rank \#8412. MSC 65M75 (Probabilistic methods, particle methods, etc. for initial value and initial-boundary value problems involving PDEs), 82D10. arXiv physics.comp-ph, math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The particle-in-cell (PIC) method solves Vlasov–Maxwell or Vlasov–Poisson PDEs by advancing Lagrangian macro-particles in continuous phase space while depositing charge/current onto an Eulerian mesh to solve field equations and interpolating forces back.

**Problem.** Instead of O(N<sub>p</sub>²) direct inter-particle forces or an intractable 6D phase-space mesh, PIC reduces computational cost to O(N<sub>p</sub> + N<sub>g</sub> log N<sub>g</sub>) while preserving energy or momentum when interpolation and deposition kernels match.

**How the definition helps.** Mediating all particle interactions through grid fields replaces all-pairs Coulomb sums with fast mesh solvers (FFT or FDTD), while Lagrangian particle tracking avoids 6D Eulerian phase-space meshing (our own explanation). Using identical spline weights for charge deposition and force gathering eliminates self-forces.

**Wikipedia:** [Particle-in-cell](https://en.wikipedia.org/wiki/Particle-in-cell). It says: “In this method, individual particles (or fluid elements) in a Lagrangian frame are tracked in continuous phase space, whereas moments of the distribution such as densities and currents are computed simultaneously on Eulerian (stationary) mesh points.”

**Sources:**

- Charles K. Birdsall and A. Bruce Langdon, Plasma Physics via Computer Simulation (1991)

### Smoothed-particle hydrodynamics turns continuum PDEs into meshfree kernels

**Remember:** Convolving fields with a compact kernel W<sub>h</sub> over moving Lagrangian particles moves derivatives onto W<sub>h</sub> cleanly.

*Makes the theorem clean to state or prove.* Rank \#7225. MSC 65M75 (Probabilistic methods, particle methods, etc. for initial value and initial-boundary value problems involving PDEs), 76M28. arXiv physics.comp-ph, math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Smoothed-particle hydrodynamics (SPH) represents a fluid by moving Lagrangian particles carrying mass m<sub>j</sub> and approximates field values and gradients by sums weighted by a compact smoothing kernel W<sub>h</sub>(x<sub>i</sub> − x<sub>j</sub>) and its exact gradient ∇W<sub>h</sub>.

**Problem.** Moving derivatives analytically onto the smooth kernel W<sub>h</sub> eliminates any computational mesh, letting SPH simulate violent free surfaces, splashes, and astrophysical collapses while conserving mass and momentum automatically.

**How the definition helps.** By integration by parts against a compactly supported kernel, ∇(f \* W<sub>h</sub>) = f \* ∇W<sub>h</sub> requires no topological connectivity between particles (our own explanation). Symmetric pairwise force formulations further ensure exact Newton's third-law momentum conservation.

**Wikipedia:** [Smoothed-particle hydrodynamics](https://en.wikipedia.org/wiki/Smoothed-particle_hydrodynamics). It says: “It is a meshfree Lagrangian method (where the co-ordinates move with the fluid), and the resolution of the method can easily be adjusted with respect to variables such as density.”

**Sources:**

- J. J. Monaghan, Smoothed particle hydrodynamics (1992)

### Parareal corrects a coarse time sweep with parallel fine slices

**Remember:** Iterating U<sub>j+1</sub><sup>k</sup> = G(U<sub>j</sub><sup>k</sup>) + F(U<sub>j</sub><sup>k−1</sup>) − G(U<sub>j</sub><sup>k−1</sup>) computes expensive fine slices F in parallel across time.

*True by definition.* Rank \#11371. MSC 65M22 (Numerical solution of discretized equations for initial value and initial-boundary value problems involving PDEs), 65Y05, 37M05. arXiv math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Parareal partitions \[0, T\] into N time slices, pairs a cheap sequential coarse propagator G with an accurate fine propagator F, and iterates U<sub>j+1</sub><sup>k</sup> = G(U<sub>j</sub><sup>k</sup>) + F(U<sub>j</sub><sup>k−1</sup>) − G(U<sub>j</sub><sup>k−1</sup>) with all fine slices F(U<sub>j</sub><sup>k−1</sup>) evaluated in parallel.

**Problem.** Parareal is guaranteed to reproduce the exact serial fine solution in at most N iterations and delivers genuine parallel-in-time speedup on diffusive PDEs whenever it converges in k ≪ N iterations.

**How the definition helps.** Induction on the slice index shows U<sub>j</sub><sup>k</sup> matches the exact fine trajectory on the first k slices, proving finite termination at k ≤ N (our own proof). Equivalently, Parareal is Newton's method (or two-level multigrid) in time with G as the Jacobian preconditioner, contracting rapidly when G captures slow modes accurately.

**Wikipedia:** [Parareal](https://en.wikipedia.org/wiki/Parareal). It says: “Parareal should reproduce the solution that is obtained by the serial application of the fine solver and will converge in a maximum of N iterations.”

**Sources:**

- Jacques-Louis Lions, Yvon Maday, and Gabriel Turinici, Résolution d'EDP par un schéma en temps «pararéel» (2001)

### Retarded boundary potentials reduce exterior wave evolution to surfaces

**Remember:** Evaluating surface integrals at retarded time t − \|x − y\|/c solves unbounded wave problems on the boundary alone.

*Makes the theorem clean to state or prove.* Rank \#6482. MSC 65M38 (Boundary element methods for initial value and initial-boundary value problems involving PDEs), 35L05. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A retarded potential expresses the solution of the 3D wave equation at (x, t) as a boundary integral of surface densities evaluated at the causally delayed time t<sub>r</sub> = t − \|x − y\|/c.

**Problem.** Time-domain boundary element methods built on retarded potentials cut spatial discretization from an infinite 3D volume to a bounded 2D surface while satisfying outgoing radiation conditions at infinity automatically.

**How the definition helps.** Because the fundamental solution of the 3D wave equation is supported strictly on the light cone δ(t − \|x − y\|/c) / (4π\|x − y\|), Green's representation collapses volume integration onto causal boundary traces (our own explanation). No artificial outer truncation box is required.

**Wikipedia:** [Retarded potential](https://en.wikipedia.org/wiki/Retarded_potential). It says: “The fields propagate at the speed of light c, so the delay of the fields connecting cause and effect at earlier and later times is an important factor: the signal takes a finite time to propagate from a point in the charge or current distribution”

**Sources:**

- Francisco-Javier Sayas, Retarded Potentials and Time Domain Boundary Integral Equations (2016)

### Coercivity and Galerkin orthogonality yield Céa's best-fit bound

**Remember:** Galerkin orthogonality a(u − u<sub>h</sub>, v) = 0 plus coercivity bounds ‖u − u<sub>h</sub>‖ ≤ (γ/α) inf<sub>w∈V<sub>h</sub></sub> ‖u − w‖ in two lines.

*True by definition.* Rank \#1660. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 35A15, 74S05. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a be a bilinear form on a real Hilbert space that is coercive, a(v,v) ≥ α‖v‖², and bounded, \|a(v,w)\| ≤ γ‖v‖‖w‖, with α, γ &gt; 0. The Galerkin approximation uₕ in a finite-dimensional subspace Vₕ satisfies a(uₕ,v) = a(u,v) for every v in Vₕ, so a(u − uₕ, v) = 0 there.

**Problem.** The error of the Galerkin approximation is at most γ/α times the error of the best approximation of u from Vₕ. This is Céa's lemma, the basic error bound of the finite element method.

**How the definition helps.** Galerkin orthogonality lets us replace the error e = u − uₕ by u − w in the second slot, for any w in Vₕ. So α‖e‖² ≤ a(e,e) = a(e,u − w) ≤ γ‖e‖‖u − w‖; divide by α‖e‖ when e ≠ 0 and minimize over w (our own argument).

**Wikipedia:** [Céa's lemma](https://en.wikipedia.org/wiki/C%C3%A9a%27s_lemma). It says: “That is to say, the subspace solution uₕ is "the best" approximation of u in Vₕ, up to the constant γ/α.”

**Sources:**

- [J. Céa, Approximation variationnelle des problèmes aux limites, Annales de l'Institut Fourier 14 (1964)](https://doi.org/10.5802/aif.181)

### Pairing smoothers with coarse grids solves PDEs in O(N) work

**Remember:** Damping high-frequency error by relaxation and resolving smooth error on a coarser grid yields O(N) PDE solves.

*Makes the theorem clean to state or prove.* Rank \#2038. MSC 65N55 (Multigrid methods; domain decomposition for boundary value problems involving PDEs), 65M55. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A multigrid V-cycle combines a few steps of local relaxation (smoothing) on a fine grid with restriction of the residual to a coarser grid, recursive coarse-grid correction, and prolongation back to the fine grid.

**Problem.** For standard elliptic PDE discretizations, multigrid contracts the error by a mesh-independent factor ρ &lt; 1 per cycle, achieving total work O(N) — optimal linear complexity in the number of unknowns.

**How the definition helps.** Local relaxation damps high-frequency modes rapidly while leaving smooth modes slow; on a grid of double spacing those smooth modes become high-frequency and are resolved cheaply (our own). Because work per level drops geometrically as 2<sup>−d</sup>, summing across all levels stays O(N) (our own).

**Wikipedia:** [Multigrid method](https://en.wikipedia.org/wiki/Multigrid_method). It says: “The main idea of multigrid is to accelerate the convergence of a basic iterative method (known as relaxation, which generally reduces short-wavelength error) by a global correction of the fine grid solution approximation from time to time, accomplished by solving a coarse problem.”

**Sources:**

- A. Brandt, Multi-level adaptive solutions to boundary-value problems, Math. Comp. 31 (1977) 333–390
- W. Hackbusch, Multi-Grid Methods and Applications, Springer (1985)

### Functionals killing degree-(m−1) polynomials bound error by the m-th seminorm

**Remember:** Quotienting Sobolev spaces by degree-(m−1) polynomials turns polynomial exactness into O(h<sup>m</sup>) FEM bounds.

*Makes the theorem clean to state or prove.* Rank \#5378. MSC 65N15 (Error bounds for boundary value problems involving PDEs), 65N30, 46E35. arXiv math.NA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bramble–Hilbert lemma considers a bounded linear functional or operator on W<sup>m,p</sup>(Ω) over a Lipschitz domain Ω that vanishes on all polynomials of degree at most m − 1, bounding its action purely by the highest-order Sobolev seminorm \|u\|<sub>m,p</sub>.

**Problem.** Every finite element interpolation or quadrature rule that reproduces polynomials of degree m − 1 automatically achieves O(h<sup>m</sup>) error on regular meshes in any dimension.

**How the definition helps.** Because the error functional vanishes on P<sub>m−1</sub>, it factors through the quotient W<sup>m,p</sup>(Ω)/P<sub>m−1</sub>, whose norm is equivalent to the m-th seminorm by Deny–Lions compactness (our own). Scaling from a reference element K̂ to a mesh element K of diameter h immediately pulls out the exact power h<sup>m</sup> (our own).

**Wikipedia:** [Bramble–Hilbert lemma](https://en.wikipedia.org/wiki/Bramble%E2%80%93Hilbert_lemma). It says: “In mathematics, particularly numerical analysis, the Bramble–Hilbert lemma, named after James H. Bramble and Stephen Hilbert, bounds the error of an approximation of a function u by a polynomial of order at most m−1 in terms of derivatives of u of order m.”

**Sources:**

- Susanne C. Brenner and L. Ridgway Scott, The Mathematical Theory of Finite Element Methods (2008)

### One backward adjoint PDE yields objective gradients in dimension-free cost

**Remember:** One backward adjoint PDE eliminates state sensitivities, giving exact gradients independent of parameter count.

*True by definition.* Rank \#6334. MSC 65N21 (Numerical methods for inverse problems for boundary value problems involving PDEs), 49M41, 65L09. arXiv math.NA, math.OC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given an objective J(u(p), p) constrained by a PDE F(u, p) = 0, the adjoint state λ is defined as the solution to the linear dual PDE (∂F/∂u)\* λ = −(∂J/∂u)\*, allowing the reduced gradient dJ/dp to be evaluated as ∂J/∂p + λ\* (∂F/∂p).

**Problem.** Computing the exact gradient of a scalar PDE-constrained objective with respect to N design or inverse parameters requires only one forward PDE solve and one backward adjoint PDE solve, independent of N.

**How the definition helps.** Differentiating the Lagrangian J + ⟨λ, F⟩ eliminates the expensive state-sensitivity matrix ∂u/∂p identically once λ satisfies the adjoint equation (our own). The cost no longer scales with the parameter dimension, making large-scale PDE inverse problems tractable.

**Wikipedia:** [Adjoint state method](https://en.wikipedia.org/wiki/Adjoint_state_method). It says: “The adjoint method formulates the gradient of a function towards its parameters in a constraint optimization form. By using the dual form of this constraint optimization problem, it can be used to calculate the gradient very fast. A nice property is that the number of computations is independent of the number of parameters for which you want the gradient.”

**Sources:**

- Michael Hinze, René Pinnau, Michael Ulbrich, and Stefan Ulbrich, Optimization with PDE Constraints (2009)

### Inf-sup and nondegeneracy bounds guarantee unique weak BVP solutions

**Remember:** Continuous inf-sup bounds plus test nondegeneracy invert nonsymmetric weak bilinear forms uniquely.

*Rules out counterexamples.* Rank \#6275. MSC 65N12 (Stability and convergence of numerical methods for boundary value problems involving PDEs), 65N30, 35J25. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Babuška–Lax–Milgram hypotheses require a continuous bilinear form B on Hilbert spaces U × V to satisfy an inf-sup lower bound inf<sub>u≠0</sub> sup<sub>v≠0</sub> \|B(u, v)\|/(‖u‖‖v‖) ≥ c &gt; 0 and nondegeneracy: for every nonzero v ∈ V there exists u ∈ U with B(u, v) ≠ 0.

**Problem.** Under these two conditions, for every continuous functional f ∈ V\*, the weak boundary value problem B(u, v) = f(v) has a unique solution u ∈ U with stability bound ‖u‖ ≤ (1/c)‖f‖.

**How the definition helps.** The inf-sup bound makes the induced operator A: U → V\* bounded below (hence injective with closed range), while test nondegeneracy forces its range to be dense in V\*, making A a bijection by the closed range theorem (our own). Verifying the discrete counterpart then transfers stability directly to Petrov–Galerkin methods.

**Wikipedia:** [Babuška–Lax–Milgram theorem](https://en.wikipedia.org/wiki/Babu%C5%A1ka%E2%80%93Lax%E2%80%93Milgram_theorem). It says: “In mathematics, the Babuška–Lax–Milgram theorem is a generalization of the famous Lax–Milgram theorem, which gives conditions under which a bilinear form can be "inverted" to show the existence and uniqueness of a weak solution to a given boundary value problem.”

**Sources:**

- Alexandre Ern and Jean-Luc Guermond, Theory and Practice of Finite Elements (2004)

### Recursive graph separators cut 2D sparse Cholesky fill-in to O(N log N)

**Remember:** Eliminating subgraphs before their √N-size separator cuts 2D Cholesky fill to O(N log N) and flops to O(N<sup>3/2</sup>).

*True by definition.* Rank \#8169. MSC 65N22 (Numerical solution of discretized equations for boundary value problems involving PDEs), 65F50, 05C85. arXiv math.NA, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Nested dissection orders the unknowns of a sparse symmetric positive-definite PDE matrix by recursively finding small vertex separators of its adjacency graph, eliminating the decoupled subgraphs first and numbering separator vertices last.

**Problem.** On an N-node planar or 2D finite element mesh, nested dissection achieves asymptotically optimal O(N log N) Cholesky fill-in and O(N<sup>3/2</sup>) factorization operations, beating banded ordering's O(N²) work.

**How the definition helps.** Because no edge crosses between subgraphs once the separator is removed, eliminating one subgraph never creates fill-in inside the other (our own). Planar grids admit balanced separators of size O(√N), so the recursive cost sums geometrically to O(N<sup>3/2</sup>) flops and O(N log N) nonzeros (our own).

**Wikipedia:** [Nested dissection](https://en.wikipedia.org/wiki/Nested_dissection). It says: “Perform Cholesky decomposition (a variant of Gaussian elimination for symmetric matrices), ordering the elimination of the variables by the recursive structure of the partition: each of the two subgraphs formed by removing the separator is eliminated first, and then the separator vertices are eliminated.”

**Sources:**

- Alan George, Nested dissection of a regular finite element mesh, SIAM J. Numer. Anal. 10 (1973)

### Zero level sets track moving boundaries and topology changes without remeshing

**Remember:** Representing a moving interface as {φ = 0} on a fixed grid turns merges, splits, and curvature into a smooth PDE.

*Makes the theorem clean to state or prove.* Rank \#6325. MSC 65N21 (Numerical methods for inverse problems for boundary value problems involving PDEs), 65M06, 53E10. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The level-set method represents a moving codimension-1 interface Γ(t) implicitly as the zero contour {x : φ(x, t) = 0} of a higher-dimensional scalar function φ on a fixed Cartesian grid, evolving φ by the Hamilton–Jacobi equation φ<sub>t</sub> + v<sub>n</sub> \|∇φ\| = 0.

**Problem.** Interfaces that develop sharp corners, split into components, or merge can be evolved stably on a fixed Eulerian grid, with outward normals n = ∇φ/\|∇φ\| and mean curvature κ = div(∇φ/\|∇φ\|) expressed directly from grid derivatives.

**How the definition helps.** Lifting a parameterized curve into the zero set of a smooth ambient scalar function eliminates explicit mesh connectivity, so topological changes happen automatically as critical points of φ cross zero (our own). Upwind viscosity discretizations and periodic reinitialization of \|∇φ\| = 1 carry the numerical stability.

**Wikipedia:** [Level-set method](https://en.wikipedia.org/wiki/Level-set_method). It says: “LSM can perform numerical computations involving curves and surfaces on a fixed Cartesian grid without having to parameterize these objects. LSM makes it easier to perform computations on shapes with sharp corners and shapes that change topology (such as by splitting in two or developing holes).”

**Sources:**

- Stanley Osher and Ronald Fedkiw, Level Set Methods and Dynamic Implicit Surfaces (2003)

### Mixed finite elements introduce flux variables to avoid locking and conserve

**Remember:** Adding flux or pressure as an independent field yields direct flux accuracy and prevents incompressible locking.

*Makes the theorem clean to state or prove.* Rank \#10859. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65N12. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A mixed finite element method rewrites a higher-order or constrained PDE as a first-order saddle-point system introducing an auxiliary physical field (such as flux σ = −k∇u or pressure p) and approximates both fields simultaneously in paired finite element spaces.

**Problem.** Mixed formulations deliver accurate flux approximations without post-processing differentiation, enforce conservation laws directly, and eliminate volumetric locking in nearly incompressible elasticity and Stokes flow.

**How the definition helps.** Treating the flux or pressure as an independent unknown breaks the over-constrained coupling that causes primal locking when parameters approach incompressible limits (our own). Stability now shifts to verifying Brezzi's discrete inf-sup compatibility between the two finite element spaces.

**Wikipedia:** [Mixed finite element method](https://en.wikipedia.org/wiki/Mixed_finite_element_method). It says: “In numerical analysis, a mixed finite element method, is a variant of the finite element method in which extra fields to be solved are introduced during the posing a partial differential equation problem. The mixed finite element method is efficient for some problems that would be numerically ill-posed if discretized by using the irreducible finite element method.”

**Sources:**

- Daniele Boffi, Franco Brezzi, and Michel Fortin, Mixed Finite Element Methods and Applications (2013)

### Pseudospectral grid-mode duality computes nonlinear PDE terms in O(N log N)

**Remember:** Differentiating in mode space and multiplying nonlinearities on grid nodes avoids O(N²) convolutions.

*Makes the theorem clean to state or prove.* Rank \#11864. MSC 65N35 (Spectral, collocation and related methods for boundary value problems involving PDEs), 65T50. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A pseudospectral (collocation) method maintains a dual representation of fields by both spectral coefficients and values at quadrature nodes, switching via FFT to apply derivatives diagonally in frequency space and nonlinear products pointwise in physical space.

**Problem.** Nonlinear PDEs can be evaluated with spectral accuracy in O(N log N) operations per step instead of the O(N²) convolution cost of pure Galerkin spectral methods.

**How the definition helps.** Derivatives diagonalize in Fourier or Chebyshev space while pointwise products u(x)v(x) are diagonal on the physical grid; pairing both bases through fast transforms keeps every operation nearly linear in N (our own). Aliasing from quadratic products is controlled by 3/2 zero-padding.

**Wikipedia:** [Pseudo-spectral method](https://en.wikipedia.org/wiki/Pseudo-spectral_method). It says: “They are closely related to spectral methods, but complement the basis by an additional pseudo-spectral basis, which allows representation of functions on a quadrature grid. This simplifies the evaluation of certain operators, and can considerably speed up the calculation when using fast algorithms such as the fast Fourier transform.”

**Sources:**

- John P. Boyd, Chebyshev and Fourier Spectral Methods (2001)

### Overlapping Schwarz subdomain solves contract error by overlap width

**Remember:** Alternating Dirichlet solves on overlapping subdomains projects error orthogonally with overlap-governed decay.

*True by definition.* Rank \#8963. MSC 65N55 (Multigrid methods; domain decomposition for boundary value problems involving PDEs), 65F10. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Schwarz alternating method decomposes a domain Ω into overlapping subdomains Ω<sub>1</sub> ∪ Ω<sub>2</sub> and iteratively solves the boundary value problem on each subdomain using the latest boundary values from the other subdomain.

**Problem.** For elliptic SPD problems, Schwarz alternating iteration converges geometrically as an alternating orthogonal projection in energy norm; adding a global coarse space makes the preconditioned condition number O(1 + H/δ), independent of mesh size h and subdomain count.

**How the definition helps.** Each subdomain solve projects the error energy-orthogonally onto functions supported outside Ω<sub>i</sub>, guaranteeing monotone energy decrease by Pythagoras (our own). The overlap width δ controls the angle between subspaces, while a coarse solve removes slow global modes across many subdomains.

**Wikipedia:** [Schwarz alternating method](https://en.wikipedia.org/wiki/Schwarz_alternating_method). It says: “In the 1950s Schwarz's method was generalized in the theory of partial differential equations to an iterative method for finding the solution of an elliptic boundary value problem on a domain which is the union of two overlapping subdomains.”

**Sources:**

- Andrea Toselli and Olof Widlund, Domain Decomposition Methods — Algorithms and Theory (2005)

### Regularized delta kernels couple moving elastic fibers to Cartesian fluid grids

**Remember:** Adjoint discrete delta kernels spread forces and interpolate velocities while conserving interface energy exactly.

*Makes the theorem clean to state or prove.* Rank \#9188. MSC 65N85 (Fictitious domain methods for boundary value problems involving PDEs), 76M20. arXiv math.NA, physics.flu-dyn. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Peskin's immersed boundary method represents an elastic structure as moving Lagrangian markers coupled to a fixed Eulerian Cartesian fluid grid via a discrete regularized Dirac delta kernel δ<sub>h</sub> that spreads forces to the grid and interpolates velocities back to markers.

**Problem.** Strongly coupled fluid-structure interactions such as heart valves and swimming organisms are simulated on simple Cartesian grids without remeshing, while exact adjointness of spreading and interpolation prevents spurious numerical energy creation at the interface.

**How the definition helps.** Because the force-spreading operator S and velocity-interpolation operator S\* are exact discrete transposes, the work done by the fluid on the structure equals the power transferred by the structure to the fluid identically (our own).

**Wikipedia:** [Immersed boundary method](https://en.wikipedia.org/wiki/Immersed_boundary_method). It says: “In the immersed boundary method the fluid is represented in an Eulerian coordinate system and the structure is represented in Lagrangian coordinates.”

**Sources:**

- Charles S. Peskin, The immersed boundary method, Acta Numerica 11 (2002)

### Upwind Eikonal stencils advance monotone wavefronts in O(N log N) via heaps

**Remember:** Causal upwind updates read only smaller arrival times, letting a Dijkstra heap solve Eikonal in O(N log N).

*True by definition.* Rank \#10465. MSC 65N06 (Finite difference methods for boundary value problems involving PDEs), 65Y20. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The fast marching method discretizes the Eikonal equation \|∇u(x)\| = 1/f(x) using causal upwind differences that depend solely on neighboring nodes with smaller values of u, and marches outward from the boundary by repeatedly accepting the smallest narrow-band candidate.

**Problem.** The discrete Eikonal system is solved in a single non-iterative sweep of O(N log N) operations, and its numerical solution converges to the unique viscosity solution as grid spacing shrinks.

**How the definition helps.** Because upwind quadratic updates only read strictly smaller arrival times, accepting the minimum candidate in a binary heap guarantees its value can never be lowered later, exactly mirroring Dijkstra's causality proof (our own). Monotonicity and consistency of the upwind stencil then deliver viscosity convergence.

**Wikipedia:** [Fast marching method](https://en.wikipedia.org/wiki/Fast_marching_method). It says: “The fast marching method is a numerical method created by James Sethian for solving boundary value problems of the Eikonal equation: \|∇u(x)\|=1/f(x) for x∈Ω u(x)=0 for x∈∂Ω.”

**Sources:**

- James A. Sethian, Level Set Methods and Fast Marching Methods (1999)

### Eliminating subdomain interiors reduces elliptic PDEs to interface Schur systems

**Remember:** Condensing non-overlapping subdomain interiors yields an SPD interface Schur system with O(H⁻¹ h⁻¹) conditioning.

*True by definition.* Rank \#11676. MSC 65N55 (Multigrid methods; domain decomposition for boundary value problems involving PDEs), 65N22. arXiv math.NA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Iterative substructuring (the Schur complement method) partitions a mesh into non-overlapping subdomains, eliminates all interior unknowns independently in parallel via local Dirichlet solves, and solves the resulting symmetric positive-definite Schur complement equation exclusively on the subdomain interfaces.

**Problem.** Reducing the global problem to the skeleton cuts system size by one spatial dimension and reduces the matrix condition number from O(h⁻²) to O(H⁻¹ h⁻¹), accelerating conjugate gradient convergence dramatically.

**How the definition helps.** Block Gaussian elimination removes the decoupled block-diagonal interior matrix completely, leaving the discrete Dirichlet-to-Neumann (Steklov–Poincaré) interface operator S whose spectrum behaves like the half-order operator (−Δ)<sup>1/2</sup> rather than −Δ (our own).

**Wikipedia:** [Schur complement method](https://en.wikipedia.org/wiki/Schur_complement_method). It says: “A finite element problem is split into non-overlapping subdomains, and the unknowns in the interiors of the subdomains are eliminated. The remaining Schur complement system on the unknowns associated with subdomain interfaces is solved by the conjugate gradient method.”

**Sources:**

- Barry Smith, Petter Bjørstad, and William Gropp, Domain Decomposition: Parallel Multilevel Methods for Elliptic Partial Differential Equations (1996)

### Splitting periodic Green's kernels into real and Fourier sums converges rapidly

**Remember:** Splitting 1/r into short erfc(αr)/r real sums and smooth Fourier sums makes periodic lattice sums exponential.

*Makes the theorem clean to state or prove.* Rank \#8428. MSC 65N80 (Fundamental solutions, Green's function methods, etc. for boundary value problems involving PDEs), 65T50, 82M37. arXiv math.NA, physics.chem-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Ewald summation splits a slowly decaying periodic Green's kernel such as 1/r into a rapidly decaying singular short-range piece erfc(αr)/r summed in real space plus a smooth long-range piece erf(αr)/r summed in reciprocal Fourier space via Poisson summation.

**Problem.** Conditionally convergent 3D periodic electrostatic and Stokes lattice sums become absolutely and exponentially convergent in both spaces, enabling O(N log N) Particle-Mesh Ewald evaluation.

**How the definition helps.** Singularities decay slowly in Fourier space while smooth tails decay slowly in physical space; splitting at screening scale α gives Gaussian decay in both domains simultaneously (our own). Balancing the real and reciprocal cutoffs minimizes total computational work.

**Wikipedia:** [Ewald summation](https://en.wikipedia.org/wiki/Ewald_summation). It says: “In this method, the long-range interaction is divided into two parts: a short-range contribution, and a long-range contribution which does not have a singularity. The short-range contribution is calculated in real space, whereas the long-range contribution is calculated using a Fourier transform.”

**Sources:**

- P. P. Ewald, Die Berechnung optischer und elektrostatischer Gitterpotentiale, Ann. Phys. 369 (1921)

### Normal-continuous Raviart–Thomas elements map onto polynomial divergences

**Remember:** Normal-continuous vector polynomials P<sub>q</sub><sup>d</sup> + x P<sub>q</sub> satisfy div(RT<sub>q</sub>) = P<sub>q</sub> for exact cellwise conservation.

*True by definition.* Rank \#11560. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 76S05. arXiv math.NA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a simplex K, the Raviart–Thomas space RT<sub>q</sub> consists of vector polynomials of the form p(x) + x r(x) with p ∈ (P<sub>q</sub>)<sup>d</sup> and r ∈ P<sub>q</sub>, whose degrees of freedom fix normal components on faces so the global space lies in H(div).

**Problem.** The divergence operator maps RT<sub>q</sub> surjectively onto discontinuous piecewise polynomials P<sub>q</sub>, making the pair (RT<sub>q</sub>, P<sub>q</sub>) automatically inf-sup stable for Darcy flow and guaranteeing exact local mass conservation.

**How the definition helps.** Normal continuity across faces is the exact condition needed for a piecewise smooth vector field to have a square-integrable weak divergence without face Dirac deltas (our own). Surjectivity div(RT<sub>q</sub>) = P<sub>q</sub> immediately constructs a Fortin operator verifying the discrete inf-sup bound (our own).

**Wikipedia:** [Raviart–Thomas basis functions](https://en.wikipedia.org/wiki/Raviart%E2%80%93Thomas_basis_functions). It says: “The space RTq spanned by the Raviart–Thomas basis functions of order q is the smallest polynomial space such that the divergence maps RTq onto Pq, the space of piecewise polynomials of order q.”

**Sources:**

- P.-A. Raviart and J. M. Thomas, A mixed finite element method for 2nd order elliptic problems, Lecture Notes in Math. 606 (1977)

### Geometric mesh grading plus degree enrichment hits exponential hp-FEM order

**Remember:** Grading h geometrically near corner singularities while raising degree p restores exponential convergence.

*Makes the theorem clean to state or prove.* Rank \#11989. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65N50, 65N15. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The hp-finite element method simultaneously adapts local element diameters h (h-refinement) and local polynomial degrees p (p-refinement), placing tiny low-order elements geometrically graded toward corner singularities and large high-order elements in smooth regions.

**Problem.** Even for elliptic PDEs on polygonal domains with re-entrant corner singularities where uniform h- or p-FEM stalls at algebraic rates, hp-FEM achieves exponential convergence ‖u − u<sub>N</sub>‖ ≤ C exp(−b N<sup>β</sup>) in the number of degrees of freedom N.

**How the definition helps.** Analytic solutions away from corners converge exponentially in p, while geometric grading with ratio σ &lt; 1 confines singular algebraic error to exponentially shrinking layers whose total error matches the smooth-region decay (our own).

**Wikipedia:** [Hp-FEM](https://en.wikipedia.org/wiki/Hp-FEM). It says: “hp-FEM originates from the discovery by Barna A. Szabó and Ivo Babuška that the finite element method converges exponentially fast when the mesh is refined using a suitable combination of h-refinements (dividing elements into smaller ones) and p-refinements (increasing their polynomial degree).”

**Sources:**

- Ch. Schwab, p- and hp-Finite Element Methods (1998)

### Inserting circumcenters of skinny triangles yields bounded-angle Delaunay meshes

**Remember:** Inserting circumcenters of skinny triangles enforces bounded minimum angles and size-optimal FEM meshes.

*Rules out counterexamples.* Rank \#12105. MSC 65N50 (Mesh generation, refinement, and adaptive methods for boundary value problems involving PDEs), 65D18. arXiv math.NA, cs.CG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Delaunay refinement (such as Chew's and Ruppert's algorithms) starts from a constrained Delaunay triangulation of a domain and iteratively inserts Steiner points at the circumcenters of triangles whose circumradius-to-shortest-edge ratio exceeds a threshold B.

**Problem.** For B ≥ √2 (minimum angle ≈ 20.7°), Delaunay refinement is guaranteed to terminate with a conforming mesh whose minimum angle is bounded below and whose element count is within a constant factor of the smallest possible graded mesh.

**How the definition helps.** Because a Delaunay circumcircle is empty of vertices, inserting its circumcenter places the new vertex at distance R ≥ B · s from every existing vertex, proving that nearest-neighbor spacing never shrinks below a fixed fraction of local feature size (our own). Since the domain has finite area, the loop must terminate.

**Wikipedia:** [Delaunay refinement](https://en.wikipedia.org/wiki/Delaunay_refinement). It says: “In mesh generation, Delaunay refinements are algorithms for mesh generation based on the principle of adding Steiner points to the geometry of an input to be meshed, in a way that causes the Delaunay triangulation or constrained Delaunay triangulation of the augmented input to meet the quality requirements of the meshing application.”

**Sources:**

- Jim Ruppert, A Delaunay refinement algorithm for quality 2-dimensional mesh generation, J. Algorithms 18 (1995)

### Partition-of-unity enrichment captures cracks and jumps without remeshing

**Remember:** Multiplying nodal hat functions by Heaviside and crack-tip modes captures internal jumps on a fixed mesh.

*Makes the theorem clean to state or prove.* Rank \#10322. MSC 65N85 (Fictitious domain methods for boundary value problems involving PDEs), 65N30, 74S05. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The extended finite element method (XFEM) augments a standard finite element basis {N<sub>i</sub>} by multiplying nodal partition-of-unity functions near a discontinuity or crack tip by localized enrichment functions such as Heaviside jumps and asymptotic singular fields.

**Problem.** Propagating fractures, phase interfaces, and material jumps can cross element interiors arbitrarily while retaining optimal convergence rates without ever remeshing the background grid to conform to the crack.

**How the definition helps.** Because standard nodal basis functions sum to 1 (a partition of unity), multiplying them by any enrichment function ψ reproduces ψ exactly on the enriched patch while preserving compact support and sparsity (our own).

**Wikipedia:** [Extended finite element method](https://en.wikipedia.org/wiki/Extended_finite_element_method). It says: “The extended finite element method (XFEM), is a numerical technique based on the generalized finite element method (GFEM) and the partition of unity method (PUM). It extends the classical finite element method (FEM) approach by enriching the solution space for solutions to differential equations with discontinuous functions.”

**Sources:**

- Nicolas Moës, John Dolbow, and Ted Belytschko, A finite element method for crack growth without remeshing, Int. J. Numer. Methods Engrg. 46 (1999)

### Kernel-weighted Lagrangian particles compute spatial derivatives mesh-free

**Remember:** Convolving fields with a smooth kernel shifts derivatives onto the kernel, handling free surfaces mesh-free.

*Makes the theorem clean to state or prove.* Rank \#8787. MSC 65N75 (Probabilistic methods, particle methods, etc. for boundary value problems involving PDEs), 76M28. arXiv math.NA, physics.comp-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Smoothed-particle hydrodynamics (SPH) discretizes a continuum into moving Lagrangian particles carrying mass and field values, approximating any function and its spatial gradient by summing neighboring particle values weighted by a smooth radial smoothing kernel W<sub>h</sub> and its exact analytic gradient ∇W<sub>h</sub>.

**Problem.** Free surfaces, violent splashing, astrophysical fragmentation, and large deformations evolve naturally without mesh tangling, while symmetric kernel pairings conserve linear and angular momentum identically.

**How the definition helps.** Integrating by parts shifts differentiation from the discrete field onto the known smooth kernel W<sub>h</sub>, eliminating the need for grid connectivity altogether (our own). Accuracy and stability depend on maintaining uniform particle distributions and sufficient neighbors within the smoothing radius h.

**Wikipedia:** [Smoothed-particle hydrodynamics](https://en.wikipedia.org/wiki/Smoothed-particle_hydrodynamics). It says: “Smoothed-particle hydrodynamics (SPH) is a computational method used for simulating the mechanics of continuum media, such as solid mechanics and fluid flows. It is a meshfree Lagrangian method (where the co-ordinates move with the fluid), and the resolution of the method can easily be adjusted with respect to variables such as density.”

**Sources:**

- J. J. Monaghan, Smoothed particle hydrodynamics, Annu. Rev. Astron. Astrophys. 30 (1992)

### Variational penalty functionals stabilize ill-posed boundary value problems

**Remember:** Minimizing data misfit plus α times a Sobolev smoothness penalty restores continuous dependence in BVPs.

*Rules out counterexamples.* Rank \#12295. MSC 65N20 (Numerical methods for ill-posed problems for boundary value problems involving PDEs), 65N21. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Explicit variational regularization replaces an ill-posed boundary value or Cauchy continuation problem with the minimization of a data-misfit functional plus a positive parameter α multiplying a coercive smoothness penalty on the unknown field or boundary flux.

**Problem.** Adding a strictly convex Sobolev penalty restores existence, uniqueness, and continuous dependence on noisy boundary measurements, with regularized solutions converging to the true minimum-norm solution as noise and α vanish suitably.

**How the definition helps.** High-frequency boundary noise is amplified exponentially in backward or Cauchy elliptic problems; the penalty term penalizes high frequencies strongly enough to make the variational Euler–Lagrange operator coercive again (our own). The hard work shifts to choosing α(δ) to balance noise amplification against smoothing bias.

**Wikipedia:** [Regularization (mathematics)](https://en.wikipedia.org/wiki/Regularization_%28mathematics%29). It says: “Explicit regularization is regularization whenever one explicitly adds a term to the optimization problem. These terms could be priors, penalties, or constraints.”

**Sources:**

- Heinz W. Engl, Martin Hanke, and Andreas Neubauer, Regularization of Inverse Problems (1996)

### Torn Neumann subdomains with interface multipliers scale polylogarithmically

**Remember:** Gluing torn Neumann subdomains via multipliers and rigid-mode coarse spaces yields O((1+log(H/h))²) conditioning.

*Makes the theorem clean to state or prove.* Rank \#11264. MSC 65N55 (Multigrid methods; domain decomposition for boundary value problems involving PDEs), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Finite Element Tearing and Interconnecting (FETI) method decouples non-overlapping subdomains completely, imposes continuity across interfaces via Lagrange multipliers, and solves the dual interface problem using local Neumann solves plus a coarse projection onto subdomain rigid-body nullspaces.

**Problem.** With a Dirichlet preconditioner on the dual interface problem, FETI achieves a condition number bounded by C(1 + log(H/h))², completely independent of the number of subdomains and robust across sharp jumps in material coefficients.

**How the definition helps.** Projecting out floating-subdomain nullspaces builds a natural global coarse problem directly from rigid-body modes, ensuring global communication at every iteration (our own). Local Dirichlet preconditioning nearly inverts the Neumann Schur operator on the interface, leaving only a mild polylogarithmic factor.

**Wikipedia:** [FETI](https://en.wikipedia.org/wiki/FETI). It says: “FETI with a (more expensive) preconditioner consisting of the solution of a Dirichlet problem in each substructure is scalable with the number of substructures and its condition number grows only polylogarithmically with the number of elements per substructure.”

**Sources:**

- Charbel Farhat and Francois-Xavier Roux, A method of finite element tearing and interconnecting and its parallel solution algorithm, Int. J. Numer. Methods Engrg. 32 (1991)

### Primal-dual simplicial cochains satisfy the discrete Stokes theorem identically

**Remember:** Defining discrete forms as simplex integrals makes d the coboundary transpose, enforcing d² = 0 identically.

*True by definition.* Rank \#11786. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 58A10, 65N06. arXiv math.NA, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Discrete exterior calculus (DEC) represents differential k-forms by their integrals over oriented k-simplices (cochains), defines the discrete exterior derivative d as the transpose of the topological boundary matrix ∂, and encodes metric geometry purely inside a diagonal Hodge star linking primal and circumcentric dual meshes.

**Problem.** The identities d² = 0 (curl grad = 0, div curl = 0) and the discrete Stokes theorem hold identically to machine precision on arbitrary simplicial and polygonal meshes, cleanly separating topology from metric.

**How the definition helps.** Because the boundary of a boundary is empty (∂² = 0), its transpose coboundary matrix satisfies d² = 0 algebraically with zero approximation error (our own). All geometric approximation error is isolated inside the discrete Hodge star operator.

**Wikipedia:** [Discrete exterior calculus](https://en.wikipedia.org/wiki/Discrete_exterior_calculus). It says: “In mathematics, the discrete exterior calculus (DEC) is the extension of the exterior calculus to discrete spaces including graphs, finite element meshes, and lately also general polygonal meshes (non-flat and non-convex).”

**Sources:**

- Anil N. Hirani, Discrete Exterior Calculus, Ph.D. thesis, Caltech (2003)

### Boundary Dirichlet-to-Neumann maps encode interior elliptic conductivity

**Remember:** Packaging boundary voltage-to-current pairs into the Dirichlet-to-Neumann map determines interior conductivity.

*Makes the theorem clean to state or prove.* Rank \#9311. MSC 65N21 (Numerical methods for inverse problems for boundary value problems involving PDEs), 35R30. arXiv math.NA, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In electrical impedance tomography (Calderón's inverse problem), the boundary measurement operator Λ\_γ maps every prescribed boundary voltage f on ∂Ω to the resulting normal current flux γ ∂u/∂ν of the elliptic conductivity equation div(γ ∇u) = 0.

**Problem.** Knowledge of the boundary Dirichlet-to-Neumann map Λ\_γ uniquely determines an isotropic interior conductivity γ inside Ω in dimensions n ≥ 2, while revealing logarithmic instability that necessitates strong regularization in numerical reconstruction.

**How the definition helps.** Integrating by parts turns boundary voltage-current pairings ⟨f, Λ\_γ g⟩ into interior energy integrals ∫ γ ∇u<sub>f</sub> · ∇u<sub>g</sub> dx, enabling complex geometrical optics solutions to probe the Fourier transform of γ (our own). The exponential decay of boundary sensitivity to deep interior features explains the severe ill-posedness.

**Wikipedia:** [Electrical impedance tomography](https://en.wikipedia.org/wiki/Electrical_impedance_tomography). It says: “Electrical impedance tomography (EIT) is a noninvasive type of medical imaging in which the electrical conductivity, permittivity, and impedance of a part of the body is inferred from surface electrode measurements and used to form a tomographic image of that part.”

**Sources:**

- Jennifer L. Mueller and Samuli Siltanen, Linear and Nonlinear Inverse Problems with Practical Applications (2012)

### Optimal test functions make Petrov–Galerkin inherit continuous inf-sup stability

**Remember:** Testing against Riesz representers Tu of b(u, ·) attains the continuous supremum, preserving inf-sup stability.

*True by definition. Confidence: medium.* Rank \#11642. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65J10, 65N12. arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let b be a bounded bilinear form on a real trial space U and a real Hilbert test space V. The optimal test function Tu of u is the Riesz representer of b(u,·), so ⟨Tu,v⟩ = b(u,v) for every v in V. A discrete trial space Uₕ is tested against T(Uₕ).

**Problem.** Assume every nonzero u in U satisfies supᵥ≠₀ b(u,v)/‖v‖ ≥ γ‖u‖ with γ &gt; 0. Restricting trials to Uₕ and tests to T(Uₕ) preserves this bound with the same γ.

**How the definition helps.** By Riesz, the continuous supremum of b(u,v)/‖v‖ equals ‖Tu‖ and is attained at v = Tu, which is nonzero by the lower bound. Since Tu lies in T(Uₕ), the discrete supremum is the same, so the bound holds with the same γ (our own proof).

**Paper or page:** [Stabilization of isogeometric finite element method with optimal test functions computed from L₂ norm residual minimization](https://arxiv.org/abs/2411.15565v1). It says: “which guarantee automatic preservation of the inf-sup condition of the continuous formulation.”

**Sources:**

- [Marcin Łoś, Tomasz Służalec, Maciej Paszyński, Eirik Valseth, Stabilization of isogeometric finite element method with optimal test functions computed from L₂ norm residual minimization, arXiv:2411.15565v1 (2024)](https://arxiv.org/abs/2411.15565v1)
- [Leszek Demkowicz, Jay Gopalakrishnan, A class of discontinuous Petrov–Galerkin methods. II. Optimal test functions, Numerical Methods for Partial Differential Equations (2010)](https://doi.org/10.1002/num.20640)

### NURBS basis functions unify exact CAD geometry with higher-smoothness FEM

**Remember:** Using CAD NURBS directly as Galerkin bases eliminates geometric meshing error and gives C<sup>p−1</sup> smoothness.

*Makes the theorem clean to state or prove.* Rank \#10312. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65D07, 74S22. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Isogeometric analysis (IGA) replaces standard C⁰ Lagrange finite element shape functions with the Non-Uniform Rational B-Splines (NURBS) already defining the computer-aided design geometry, applying the isoparametric paradigm directly on spline patches.

**Problem.** Curved boundaries such as conic sections and shells are represented exactly at even the coarsest mesh level, while knot insertion and k-refinement yield C<sup>p−1</sup>-smooth bases capable of solving fourth-order PDEs directly without mixed splitting.

**How the definition helps.** Sharing a single NURBS basis for geometry and solution removes polygonal facet error completely, and B-spline knot multiplicity controls inter-element continuity up to C<sup>p−1</sup> (our own). Per-degree-of-freedom spectral accuracy improves dramatically over C⁰ elements.

**Wikipedia:** [Isogeometric analysis](https://en.wikipedia.org/wiki/Isogeometric_analysis). It says: “Isogeometric analysis employs complex NURBS geometry (the basis of most CAD packages) in the FEA application directly. This allows models to be designed, tested and adjusted in one go, using a common data set.”

**Sources:**

- Thomas J. R. Hughes, J. Austin Cottrell, and Yuri Bazilevs, Isogeometric analysis: CAD, finite elements, NURBS, exact geometry and mesh refinement, Comput. Methods Appl. Mech. Engrg. 194 (2005)

### Embedding irregular shapes in a box lets Cartesian solvers handle complex domains

**Remember:** Extending a PDE onto an enclosing box with boundary multipliers lets fast Cartesian grids solve irregular domains.

*Makes the theorem clean to state or prove.* Rank \#12473. MSC 65N85 (Fictitious domain methods for boundary value problems involving PDEs), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The fictitious domain method embeds a complex or moving physical domain Ω inside a simple enclosing box B, discretizes the PDE on a fixed structured Cartesian mesh of B, and enforces boundary conditions on ∂Ω through distributed Lagrange multipliers or penalty terms.

**Problem.** Fast structured solvers (such as FFT Poisson solvers or geometric multigrid) can solve PDEs on intricate or moving geometries without ever generating or regenerating body-fitted meshes.

**How the definition helps.** Lifting the problem to a regular ambient box keeps the main stiffness matrix structured and constant across time steps, isolating all geometric complexity inside a lower-dimensional boundary constraint coupling (our own). Stability requires balancing the boundary multiplier mesh against the background grid.

**Wikipedia:** [Fictitious domain method](https://en.wikipedia.org/wiki/Fictitious_domain_method). It says: “In numerical analysis, the fictitious domain method (FD) is a numerical technique designed to solve partial differential equations on complex geometries by embedding the physical domain into a larger and simpler computational domain. The method consists of extending the equations beyond the physical boundaries and enforcing the interface conditions through a distributed Lagrange multiplier.”

**Sources:**

- Roland Glowinski, Tsorng-Whay Pan, and Jacques Périaux, A fictitious domain method for Dirichlet problem and applications, Comput. Methods Appl. Mech. Engrg. 111 (1994)

### Galerkin solutions as energy projections make nested errors obey Pythagoras

**Remember:** Galerkin orthogonality makes nested errors perpendicular, giving ‖u − u<sub>1</sub>‖² = ‖u − u<sub>2</sub>‖² + ‖u<sub>2</sub> − u<sub>1</sub>‖².

*True by definition. Confidence: medium.* Rank \#12234. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 65N15. arXiv math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let a be a symmetric coercive bilinear form on a real trial space, with energy norm ‖v‖ₐ = √a(v,v). For a finite-dimensional subspace V, the Galerkin projection of u is the element uᵥ in V satisfying a(u−uᵥ,v) = 0 for every v in V.

**Problem.** Let V₁ ⊆ V₂ be finite-dimensional subspaces, with Galerkin projections u₁ and u₂ of u. Then ‖u − u₁‖² = ‖u − u₂‖² + ‖u₂ − u₁‖² in the energy norm.

**How the definition helps.** The error u − u₂ is energy-orthogonal to V₂, which contains u₂ − u₁. So Pythagoras applies to u − u₁ = (u − u₂) + (u₂ − u₁). The nested-space argument is our own.

**Wikipedia:** [Galerkin method](https://en.wikipedia.org/wiki/Galerkin_method). It says: “The key property of the Galerkin approach is that the error is orthogonal to the chosen subspaces.”

**Sources:** none listed.

### Static condensation eliminates element interiors onto boundary interfaces

**Remember:** Local elementwise Schur complements eliminate interior bubble modes in parallel without approximation.

*True by definition.* Rank \#12998. MSC 65N22 (Numerical solution of discretized equations for boundary value problems involving PDEs), 65N30, 65F05. arXiv math.NA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Static condensation (Guyan reduction in static equilibrium) partitions degrees of freedom into element-interior modes and shared interface modes, expressing interior unknowns in terms of boundary unknowns locally via each element's Schur complement.

**Problem.** For high-order p-version finite elements, static condensation eliminates all O(p<sup>d</sup>) interior bubble unknowns per element in parallel before global assembly, producing an exact reduced system solely on the mesh skeleton with dramatically lower bandwidth.

**How the definition helps.** Interior bubble basis functions vanish on every element face and never couple across elements, so their diagonal stiffness block is block-diagonal across the mesh and inverts elementwise at zero global communication cost (our own).

**Wikipedia:** [Guyan reduction](https://en.wikipedia.org/wiki/Guyan_reduction). It says: “In computational mechanics, Guyan reduction, is a dimensionality reduction method which reduces the number of degrees of freedom by ignoring the inertial terms of the equilibrium equations and expressing the unloaded degrees of freedom in terms of the loaded degrees of freedom.”

**Sources:**

- Robert J. Guyan, Reduction of stiffness and mass matrices, AIAA Journal 3 (1965)

### PDE-solving Trefftz bases reduce BVPs solely to element boundary integrals

**Remember:** Trial functions solving Lu = 0 locally drop all interior volume integrals, leaving boundary matching alone.

*True by definition.* Rank \#12124. MSC 65N45 (Method of contraction of the boundary for boundary value problems involving PDEs), 65N30. arXiv math.NA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Trefftz method chooses elementwise trial basis functions (such as harmonic polynomials or plane waves) that satisfy the governing homogeneous linear PDE exactly inside each element, enforcing boundary conditions and inter-element continuity weakly along element edges.

**Problem.** All volume integrals drop out of the variational formulation identically, allowing arbitrary curved or polygonal element shapes and achieving high wave-resolution accuracy with far fewer degrees of freedom than polynomial FEM.

**How the definition helps.** Integrating by parts against a trial function satisfying Lu = 0 annihilates the interior residual identically, converting the entire bilinear form into boundary and skeleton traces (our own). The hard work shifts to preventing ill-conditioning of local plane-wave or harmonic bases.

**Wikipedia:** [Trefftz method](https://en.wikipedia.org/wiki/Trefftz_method). It says: “the formulation calls for integration along the element boundaries only which allows for curve-sided or polynomial shapes to be used for the element boundary,”

**Sources:**

- Qing-Hua Qin, The Trefftz Finite and Boundary Element Method (2000)

### Compact implicit stencils reach fourth-order accuracy on three grid points

**Remember:** Coupling nodal derivatives via a tridiagonal stencil matches Padé Taylor terms on just three grid nodes.

*Makes the theorem clean to state or prove.* Rank \#12797. MSC 65N06 (Finite difference methods for boundary value problems involving PDEs), 65D25. arXiv math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A compact (Hermitian) finite difference scheme relates a linear combination of nodal derivatives at adjacent points to a combination of function values on the same narrow stencil, requiring a banded linear solve to evaluate derivatives.

**Problem.** Compact three-point stencils achieve fourth-order (and up to sixth-order) accuracy with dramatically lower dispersion error than explicit stencils of equal width, without introducing spurious boundary stencils.

**How the definition helps.** Adding derivative weights as extra unknowns doubles the degrees of freedom per stencil width, allowing Padé-type matching of higher Taylor terms (our own). The work shifts to solving a cheap O(N) tridiagonal system at each step rather than widening the spatial footprint.

**Wikipedia:** [Compact finite difference](https://en.wikipedia.org/wiki/Compact_finite_difference). It says: “The compact finite difference formulation, or Hermitian formulation, is a numerical method to compute finite difference approximations. Such approximations tend to be more accurate for their stencil size (i.e. their compactness) and, for hyperbolic problems, have favorable dispersive error and dissipative error properties when compared to explicit schemes.”

**Sources:**

- Sanjiva K. Lele, Compact finite difference schemes with spectral-like resolution, J. Comput. Phys. 103 (1992)

### Symplectic steps conserve a shadow Hamiltonian over long times

**Remember:** Requiring Φ<sub>h</sub>\*(dp ∧ dq) = dp ∧ dq makes numerical orbits follow a nearby modified Hamiltonian with no energy drift.

*True by definition.* Rank \#2068. MSC 65P10 (Numerical methods for Hamiltonian systems including symplectic integrators), 65L05, 37M15. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A one-step method Φ<sub>h</sub> for Hamilton's equations is a symplectic integrator if every step is a canonical transformation, preserving the symplectic 2-form dp ∧ dq (equivalently (DΦ<sub>h</sub>)ᵀ J DΦ<sub>h</sub> = J).

**Problem.** Every symplectic integrator automatically preserves phase-space volume and, by backward error analysis, keeps the Hamiltonian energy within O(h<sup>p</sup>) of its initial value over exponentially long times.

**How the definition helps.** Because the step map is canonical, its formal interpolating vector field is locally Hamiltonian for a modified energy H̃ = H + O(h<sup>p</sup>) (our own). Staying on level sets of H̃ prevents the secular energy drift that ruins standard non-symplectic solvers (our own).

**Wikipedia:** [Symplectic integrator](https://en.wikipedia.org/wiki/Symplectic_integrator). It says: “Symplectic integrators possess, as a conserved quantity, a Hamiltonian which is slightly perturbed from the original one.”

**Sources:**

- E. Hairer, C. Lubich, and G. Wanner, Geometric Numerical Integration, 2nd ed., Springer (2006)

### Weakly decreasing Lyapunov energies trap orbits inside the zero-decay invariant set

**Remember:** Even if V̇ ≤ 0 vanishes off equilibrium, bounded orbits must converge to the largest invariant subset of {V̇ = 0}.

*Makes the theorem clean to state or prove.* Rank \#5154. MSC 65P40 (Numerical nonlinear stabilities in dynamical systems), 34D20, 93D05. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** LaSalle's invariance principle relaxes strict Lyapunov decrease to a negative semidefinite condition V̇(x) ≤ 0 (or ΔV ≤ 0) on a compact positively invariant set Ω, focusing on the largest invariant subset M contained in {x ∈ Ω : V̇(x) = 0}.

**Problem.** Every trajectory starting in Ω converges asymptotically to M; in particular, if M = {x\*} contains no full trajectory other than the equilibrium, x\* is asymptotically stable even though V̇ vanishes along an entire manifold.

**How the definition helps.** Because V is bounded below and nonincreasing along a bounded orbit, V(x(t)) approaches a constant limit c, so V̇ must vanish identically on the orbit's ω-limit set, which is compact and invariant (our own). This immediately proves asymptotic stability for damped mechanical systems where energy dissipates only through velocity.

**Wikipedia:** [LaSalle's invariance principle](https://en.wikipedia.org/wiki/LaSalle%27s_invariance_principle). It says: “If V˙(𝐱) is negative definite, then the global asymptotic stability of the origin is a consequence of Lyapunov's second theorem. The invariance principle gives a criterion for asymptotic stability in the case when V˙(𝐱) is only negative semidefinite.”

**Sources:**

- Joseph P. LaSalle, Some extensions of Liapunov's second method, IRE Trans. Circuit Theory 7 (1960)

### Discrete Hamilton's principle yields symplectic momentum-preserving integrators

**Remember:** Stationarity of a discrete action sum ∑ L<sub>d</sub>(q<sub>k</sub>, q<sub>k+1</sub>) guarantees exact symplecticity and Noether momentum.

*True by definition.* Rank \#8637. MSC 65P10 (Numerical methods for Hamiltonian systems including symplectic integrators), 37M15, 70H03. arXiv math.NA, math.SG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A variational integrator replaces the continuous action integral ∫ L(q, q̇) dt by a discrete Lagrangian sum ∑ L<sub>d</sub>(q<sub>k</sub>, q<sub>k+1</sub>) and defines the time-stepping map by the discrete Euler–Lagrange stationarity equations D<sub>2</sub> L<sub>d</sub>(q<sub>k−1</sub>, q<sub>k</sub>) + D<sub>1</sub> L<sub>d</sub>(q<sub>k</sub>, q<sub>k+1</sub>) = 0.

**Problem.** Every variational integrator is automatically symplectic on phase space, preserves every continuous symmetry's discrete Noether momentum exactly to machine precision, and exhibits bounded energy oscillation over exponentially long times.

**How the definition helps.** Because the discrete Lagrangian acts as a Type-1 generating function for the step map, taking the exterior derivative of the stationarity identity immediately yields exact preservation of the canonical symplectic two-form (our own). Invariance of L<sub>d</sub> under a Lie group action transfers directly to discrete momentum conservation by telescoping boundary terms (our own).

**Wikipedia:** [Variational integrator](https://en.wikipedia.org/wiki/Variational_integrator). It says: “Variational integrators are numerical integrators for Hamiltonian systems derived from the Euler–Lagrange equations of a discretized Hamilton's principle. Variational integrators are momentum-preserving and symplectic.”

**Sources:**

- Jerrold E. Marsden and Matthew West, Discrete mechanics and variational integrators, Acta Numerica 10 (2001)

### Canonical splitting steps compose into arbitrarily high-order symplectic flows

**Remember:** Composing exact kinetic and potential subflows stays symplectic while symmetric weights lift order systematically.

*True by definition.* Rank \#6129. MSC 65P10 (Numerical methods for Hamiltonian systems including symplectic integrators), 37M15. arXiv math.NA, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A splitting symplectic integrator decomposes a separable Hamiltonian H(q, p) = T(p) + V(q) into explicitly integrable drift and kick subflows and advances by composing alternating canonical transformations Φ<sub>h</sub> = ∏ exp(c<sub>i</sub> h L<sub>T</sub>) exp(d<sub>i</sub> h L<sub>V</sub>).

**Problem.** Because symplectic maps form a group under composition, every splitting sequence is exactly symplectic, and choosing symmetric Yoshida step weights eliminates odd-order error terms to reach arbitrarily high order 2m explicitly.

**How the definition helps.** Each individual drift or kick is an exact Hamiltonian flow and hence canonical; group closure guarantees their product is canonical without solving nonlinear implicit equations (our own). Time-reversibility then cancels all odd powers of h in the Baker–Campbell–Hausdorff expansion.

**Wikipedia:** [Symplectic integrator](https://en.wikipedia.org/wiki/Symplectic_integrator). It says: “In mathematics, a symplectic integrator (SI) is a numerical integration scheme for Hamiltonian systems. Symplectic integrators form the subclass of geometric integrators which, by definition, are canonical transformations.”

**Sources:**

- Ernst Hairer, Christian Lubich, and Gerhard Wanner, Geometric Numerical Integration (2006)

### Vanishing stability functions at infinity make L-stable steps damp stiff modes

**Remember:** Adding lim<sub>z→∞</sub> φ(z) = 0 to A-stability kills persistent ±1 stiff oscillations in a single implicit step.

*Rules out counterexamples.* Rank \#12819. MSC 65P40 (Numerical nonlinear stabilities in dynamical systems), 65L20. arXiv math.NA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A one-step numerical integrator with linear stability function φ(z) is L-stable if it is A-stable (\|φ(z)\| ≤ 1 for all Re z ≤ 0) and additionally satisfies lim<sub>\|z\|→∞</sub> φ(z) = 0.

**Problem.** L-stable schemes (such as backward Euler and Radau IIA) extinguish infinitely fast decaying stiff components in a single step, preventing the spurious sign-flipping oscillations produced by merely A-stable methods like Crank–Nicolson where φ(∞) = −1.

**How the definition helps.** Calibrating the boundary case z = ∞ forces the rational stability function to have strictly smaller numerator degree than denominator degree, guaranteeing exponential damping of arbitrarily stiff modes even at large step sizes h (our own).

**Wikipedia:** [L-stability](https://en.wikipedia.org/wiki/L-stability). It says: “A method is L-stable if it is A-stable and ϕ(z)→0 as z→∞, where ϕ is the stability function of the method (the stability function of a Runge–Kutta method is a rational function and thus the limit as z→+∞ is the same as the limit as z→−∞). L-stable methods are in general very good at integrating stiff equations.”

**Sources:**

- Ernst Hairer and Gerhard Wanner, Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems (1996)

### Finite-time Lyapunov ridges locate Lagrangian coherent transport barriers

**Remember:** Frame-invariant ridges of the finite-time Cauchy–Green tensor reveal hidden transport barriers in unsteady flows.

*Makes the theorem clean to state or prove.* Rank \#9608. MSC 65P20 (Numerical chaos), 37M25, 76F25. arXiv math.NA, nlin.CD. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Lagrangian coherent structures (LCSs) are locally most repelling, attracting, or shearing material surfaces over a finite time interval \[t<sub>0</sub>, t<sub>1</sub>\], identified numerically as ridges of the finite-time Lyapunov exponent (FTLE) computed from the largest eigenvalue of the right Cauchy–Green strain tensor (DΦ)\* DΦ.

**Problem.** Unlike instantaneous Eulerian streamlines, LCSs are objective (observer-frame independent) and sharply partition aperiodic fluid or geophysical flows into distinct dynamical mixing regions.

**How the definition helps.** Forming the symmetric Cauchy–Green tensor DΦ\* DΦ removes rigid-body rotations automatically while measuring maximal finite-time material stretching across the flow map Φ (our own). Advecting a grid of tracer particles then maps out invisible transport barriers directly.

**Wikipedia:** [Lagrangian coherent structure](https://en.wikipedia.org/wiki/Lagrangian_coherent_structure). It says: “Lagrangian coherent structures (LCSs) are distinguished surfaces of trajectories in a dynamical system that exert a major influence on nearby trajectories over a time interval of interest.”

**Sources:**

- George Haller, Lagrangian coherent structures, Annu. Rev. Fluid Mech. 47 (2015)

### Hyperbolic pseudo-orbits stay uniformly close to true trajectories

**Remember:** Shifting the initial state slightly lets a true orbit shadow every δ-noisy numerical path on hyperbolic sets.

*Makes the theorem clean to state or prove.* Rank \#12180. MSC 65P20 (Numerical chaos), 37D05. arXiv math.DS, math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A δ-pseudo-orbit of a map f is a sequence (x<sub>n</sub>) satisfying ‖x<sub>n+1</sub> − f(x<sub>n</sub>)‖ ≤ δ at every step, modeling a numerical trajectory with per-step rounding or discretization error δ.

**Problem.** Near a hyperbolic invariant set, for every ε &gt; 0 there exists δ &gt; 0 such that every δ-pseudo-orbit is ε-shadowed by a genuine orbit (f<sup>n</sup>(y)) with ‖x<sub>n</sub> − f<sup>n</sup>(y)‖ &lt; ε for all n (Anosov–Bowen shadowing lemma).

**How the definition helps.** Relaxing exact matching of the initial condition x<sub>0</sub> to a slightly shifted y turns shadowing into a fixed-point problem along stable and unstable directions (our own). Hyperbolic contraction forward and backward keeps the Newton-style shadowing operator uniformly invertible for all time (our own).

**Wikipedia:** [Shadowing lemma](https://en.wikipedia.org/wiki/Shadowing_lemma). It says: “Informally, the theory states that every pseudo-orbit (which one can think of as a numerically computed trajectory with rounding errors on every step) stays uniformly close to some true trajectory (with slightly altered initial position)—in other words, a pseudo-trajectory is "shadowed" by a true one.”

**Sources:**

- R. Bowen, Equilibrium States and the Ergodic Theory of Anosov Diffeomorphisms, Springer LNM 470 (1975)
- S. Yu. Pilyugin, Shadowing in Dynamical Systems, Springer LNM 1706 (1999)

### Two-scale refinement equations construct scaling functions via cascade iteration

**Remember:** Defining φ(x) = 2 ∑ h<sub>k</sub> φ(2x − k) determines B-splines and wavelet scaling functions purely from a finite mask.

*True by definition.* Rank \#10405. MSC 65Q20 (Numerical methods for functional equations), 65T60, 39B22. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A refinable function φ satisfies a two-scale dilation (refinement) equation φ(x) = 2 ∑<sub>k=0</sub><sup>N−1</sup> h<sub>k</sub> φ(2x − k) for a finite sequence of filter weights {h<sub>k</sub>} normalized so ∑ h<sub>k</sub> = 1.

**Problem.** Without any closed-form formula for φ, values at all dyadic rationals follow recursively from an eigenvector of the finite mask matrix, and iterating the cascade operator φ<sub>j+1</sub>(x) = 2 ∑ h<sub>k</sub> φ<sub>j</sub>(2x − k) converges to φ in L² whenever the mask obeys Lawton's spectral criterion.

**How the definition helps.** Viewing the dilation equation as an eigenfunction equation φ = T<sub>h</sub> φ converts existence, smoothness, and numerical evaluation of subdivision curves and wavelets into spectral radius analysis of a finite transition matrix built directly from h (our own).

**Wikipedia:** [Refinable function](https://en.wikipedia.org/wiki/Refinable_function). It says: “A function φ is called refinable with respect to the mask h if φ(x)=2⋅∑k=0N−1hk⋅φ(2⋅x−k) This condition is called refinement equation, dilation equation or two-scale equation.”

**Sources:**

- Gilbert Strang and Truong Nguyen, Wavelets and Filter Banks (1996)

### Mercer's eigenexpansion gives optimal low-rank L² truncations for kernels

**Remember:** Expanding continuous symmetric PSD kernels as ∑ λ<sub>k</sub> φ<sub>k</sub>(x)φ<sub>k</sub>(y) yields uniformly convergent optimal rank-r fits.

*True by definition.* Rank \#2659. MSC 65R15 (Numerical methods for eigenvalue problems in integral equations), 45C05, 47B34. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a continuous symmetric positive-definite kernel K(x, y) on a compact domain, Mercer's theorem expands K(x, y) = ∑<sub>k=1</sub><sup>∞</sup> λ<sub>k</sub> φ<sub>k</sub>(x) φ<sub>k</sub>(y) in the orthonormal eigenfunctions φ<sub>k</sub> and nonnegative eigenvalues λ<sub>k</sub> of the integral operator T<sub>K</sub>.

**Problem.** The series converges absolutely and uniformly on the entire square, its r-term truncation minimizes L² kernel and Karhunen–Loève random-field approximation error over all rank-r approximations, and the trace equals ∫ K(x, x) dx = ∑ λ<sub>k</sub>.

**How the definition helps.** Positive-definiteness makes every tail remainder K(x, x) − ∑<sub>k≤N</sub> λ<sub>k</sub> φ<sub>k</sub>(x)² nonnegative and decreasing to zero, upgrading L² spectral convergence to uniform convergence by Dini's theorem (our own). Discretizing T<sub>K</sub> via quadrature then computes the optimal Karhunen–Loève basis numerically.

**Wikipedia:** [Mercer's theorem](https://en.wikipedia.org/wiki/Mercer%27s_theorem). It says: “In mathematics, specifically functional analysis, Mercer's theorem is a representation of a symmetric positive-definite function on a square as a sum of a convergent sequence of product functions. It is an important theoretical tool in the theory of integral equations.”

**Sources:**

- Rainer Kress, Linear Integral Equations (2014)

### Projection-slice duality turns tomography into O(N² log N) filtered back-projection

**Remember:** Equating 1D projection spectra with central 2D slices reduces Radon inversion to a \|ω\| ramp filter plus sum.

*True by definition.* Rank \#5293. MSC 65R32 (Numerical methods for inverse problems for integral equations), 44A12, 65T50. arXiv math.NA, eess.IV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The projection-slice (Fourier slice) theorem states that the 1D Fourier transform of a parallel-beam Radon projection P\_θ f equals the 2D Fourier transform f̂ restricted to the central line through the origin at angle θ.

**Problem.** Inverting 2D computed tomography projections reduces to multiplying each 1D projection spectrum by the polar Jacobian ramp filter \|ω\| via FFT and summing back-projections across angles in O(N² log N) time.

**How the definition helps.** Changing 2D inverse Fourier coordinates from Cartesian (ξ, η) to polar (ω, θ) inserts the exact Jacobian factor \|ω\|; recognizing the inner ω-integral as a filtered 1D inverse Fourier transform of the θ-slice produces filtered back-projection in two lines (our own).

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “Take a two-dimensional function f(r), project (e.g. using the Radon transform) it onto a (one-dimensional) line, and do a Fourier transform of that projection. Take that same function, but do a two-dimensional Fourier transform first, and then slice the function through its origin, parallel to the projection line.”

**Sources:**

- Frank Natterer, The Mathematics of Computerized Tomography (2001)

### Compact integral operators approximate uniformly by finite-rank matrices

**Remember:** As norm limits of finite-rank kernels, compact operators have discrete nonzero eigenvalues computable by matrices.

*True by definition.* Rank \#9678. MSC 65R15 (Numerical methods for eigenvalue problems in integral equations), 47A75, 65J10. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact linear operator K on a Hilbert space lies in the operator-norm closure of finite-rank operators (such as degenerate kernels ∑<sub>j=1</sub><sup>m</sup> a<sub>j</sub>(x) b<sub>j</sub>(y)), mapping bounded sets into precompact sets.

**Problem.** Every nonzero number in the spectrum of a compact Fredholm integral operator is an isolated eigenvalue of finite multiplicity accumulating only at zero, guaranteeing that degenerate-kernel and Nyström matrix discretizations converge to every nonzero eigenvalue.

**How the definition helps.** Approximating K to tolerance ε by a finite-rank operator F reduces (λI − K) to a finite-dimensional matrix perturbation of an invertible operator (λI − (K − F)), immediately ruling out continuous spectrum away from zero (our own).

**Wikipedia:** [Spectral theory of compact operators](https://en.wikipedia.org/wiki/Spectral_theory_of_compact_operators). It says: “In the case of a Hilbert space H, the compact operators are the closure of the finite rank operators in the uniform operator topology. In particular, the spectral properties of compact operators resemble those of square matrices.”

**Sources:**

- Kendall E. Atkinson, The Numerical Solution of Integral Equations of the Second Kind (1997)

### Causal limits \[a, t\] make Volterra integral operators quasinilpotent for all λ

**Remember:** Integrating up to t puts a 1/n! simplex factor in V<sup>n</sup>, giving spectral radius zero and unique solutions for all λ.

*True by definition.* Rank \#2072. MSC 65R20 (Numerical methods for integral equations), 45D05. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A linear Volterra integral equation of the second kind has the form x(t) = f(t) + λ ∫<sub>a</sub><sup>t</sup> K(t, s) x(s) ds with variable upper limit t, making the integral operator strictly lower-triangular in time.

**Problem.** Unlike Fredholm equations which fail at discrete eigenvalues λ, every continuous-kernel second-kind Volterra equation has a unique solution for every complex λ, with an unconditionally convergent Neumann series and triangular marching numerical solvers.

**How the definition helps.** Iterating the causal integral n times integrates over the n-dimensional simplex a ≤ s<sub>n</sub> ≤ ⋯ ≤ s<sub>1</sub> ≤ t of volume (t − a)<sup>n</sup>/n!, so ‖V<sup>n‖</sup> ≤ M<sup>n</sup> (b − a)<sup>n</sup>/n! and the spectral radius lim ‖V<sup>n‖</sup><sup>1/n</sup> = 0 identically (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “A linear Volterra equation of the second kind is x(t)=f(t)+∫atK(t,s)x(s)ds. In operator theory, and in Fredholm theory, the corresponding operators are called Volterra operators.”

**Sources:**

- Hermann Brunner, Collocation Methods for Volterra Integral and Related Functional Differential Equations (2004)

### Hierarchical low-rank block compression cuts dense integral cost to O(N log N)

**Remember:** Approximating well-separated smooth kernel blocks at rank k runs dense integral matvecs and LU in O(N k² log² N).

*Makes the theorem clean to state or prove.* Rank \#10134. MSC 65R20 (Numerical methods for integral equations), 65F55, 65N38. arXiv math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A hierarchical matrix (H-matrix) partitions the index product of a dense integral-equation matrix via a cluster tree into near-field dense blocks and admissible far-field blocks (diam(τ) ≤ η dist(τ, σ)), approximating each admissible block by a low-rank outer product A B<sup>T</sup> of rank k.

**Problem.** Dense N×N boundary-element and elliptic Green's matrices can be stored in O(N k log N) memory and multiplied, factored, or inverted to accuracy ε using rank k = O(log<sup>γ</sup>(1/ε)) in almost-linear time.

**How the definition helps.** Asymptotically smooth kernels like 1/\|x − y\| admit exponentially accurate separable expansions whenever source and target clusters are well separated (our own). Preserving the hierarchical tree structure under block arithmetic makes approximate LU preconditioning algebraically closed.

**Wikipedia:** [Hierarchical matrix](https://en.wikipedia.org/wiki/Hierarchical_matrix). It says: “Hierarchical matrices provide an approximation requiring only O(nklog(n)) units of storage, where k is a parameter controlling the accuracy of the approximation. In typical applications, e.g., when discretizing integral equations, preconditioning the resulting systems of linear equations, or solving elliptic partial differential equations, a rank proportional to log(1/ϵ)γ with a small constant γ is sufficient to ensure an accuracy of ϵ.”

**Sources:**

- Wolfgang Hackbusch, Hierarchical Matrices: Algorithms and Analysis (2015)

### Frequency-domain SNR weighting yields optimal mean-square Wiener deconvolution

**Remember:** Weighting Fourier inversion by H\*/(\|H\|² + N/S) minimizes L² error by damping noise where signal-to-noise vanishes.

*True by definition.* Rank \#8666. MSC 65R32 (Numerical methods for inverse problems for integral equations), 65R30, 94A12. arXiv math.NA, eess.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an observed blurred and noisy signal y = h ∗ x + n, Wiener deconvolution defines the linear restoration filter in Fourier space as G(ω) = H\*(ω) / (\|H(ω)\|² + S<sub>n</sub>(ω)/S<sub>x</sub>(ω)), where S<sub>n</sub> and S<sub>x</sub> are the noise and signal power spectral densities.

**Problem.** Among all linear shift-invariant filters, the Wiener filter uniquely minimizes the expected mean-squared reconstruction error E\[‖x̂ − x‖²\], transitioning smoothly from exact inverse filtering at high SNR to zero gain where H(ω) ≈ 0.

**How the definition helps.** By Plancherel's theorem, the total mean-square error decouples frequency by frequency into independent quadratic bowls in G(ω), whose pointwise derivative equals zero at G = H\*/(\|H\|² + S<sub>n</sub>/S<sub>x</sub>) immediately (our own).

**Wikipedia:** [Wiener deconvolution](https://en.wikipedia.org/wiki/Wiener_deconvolution). It says: “In mathematics, Wiener deconvolution is an application of the Wiener filter to the noise problems inherent in deconvolution. It works in the frequency domain, attempting to minimize the impact of deconvolved noise at frequencies which have a poor signal-to-noise ratio.”

**Sources:**

- Norbert Wiener, Extrapolation, Interpolation, and Smoothing of Stationary Time Series (1949)

### Scale-invariant Mellin kernels diagonalize multiplicative convolutions and poles

**Remember:** Integrating against x<sup>s−1</sup> diagonalizes multiplicative convolutions and reads asymptotic expansions from poles.

*True by definition.* Rank \#3276. MSC 65R10 (Numerical methods for integral transforms), 44A15, 41A60. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Mellin transform M{f}(s) = ∫<sub>0</sub><sup>∞</sup> x<sup>s−1</sup> f(x) dx integrates f against characters of the multiplicative group (ℝ\_+, ×) with Haar measure dx/x, inverting via a vertical Bromwich-type line integral.

**Problem.** Multiplicative convolutions ∫<sub>0</sub><sup>∞</sup> f(x/y) g(y) dy/y become pointwise products M{f}(s) M{g}(s), harmonic sums ∑ c<sub>k</sub> f(λ<sub>k</sub> x) factor cleanly, and shifting the inversion contour past poles of M{f}(s) extracts full small-x and large-x asymptotic expansions automatically.

**How the definition helps.** Because x<sup>s</sup> is a group homomorphism on (0, ∞), rescaling x ↦ ax merely multiplies M{f}(s) by a<sup>−s</sup>, diagonalizing scale-invariant integral equations (our own). Residues at isolated poles s<sub>j</sub> immediately contribute exact power-logarithm terms x<sup>−s<sub>j</sub></sup> (log x)<sup>m</sup>.

**Wikipedia:** [Mellin transform](https://en.wikipedia.org/wiki/Mellin_transform). It says: “The Mellin transform of a complex-valued function f defined on ℝ+×=(0,∞) is the function ℳf of a complex variable s defined by ℳ{f}(s)=φ(s)=∫0∞xs−1f(x)dx=∫ℝ+×f(x)xsdxx. Notice that dx/x is a Haar measure on the multiplicative group ℝ+×, and x↦xs is a (generally non-unitary) multiplicative character.”

**Sources:**

- Philippe Flajolet, Xavier Gourdon, and Philippe Dumas, Mellin transforms and asymptotics: Harmonic sums, Theor. Comput. Sci. 144 (1995)

### Left-bent Bromwich contours make numerical inverse Laplace quadrature exponential

**Remember:** Deforming the Bromwich line into Re(s) → −∞ turns oscillating exp(st) into exponentially decaying integrands.

*Makes the theorem clean to state or prove.* Rank \#5157. MSC 65R10 (Numerical methods for integral transforms), 44A10, 65D32. arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Bromwich inversion formula f(t) = (1/(2πi)) ∫<sub>c−i∞</sub><sup>c+i∞</sup> e<sup>st</sup> F(s) ds recovers f(t) uniquely from its Laplace transform F(s); Talbot and parabolic contour methods deform this vertical line into a Hankel-type contour wrapping into Re(s) → −∞ around all singularities of F.

**Problem.** While trapezoidal quadrature on the straight Bromwich line converges painfully slowly due to unit-modulus oscillations e<sup>iωt</sup>, quadrature on a deformed left-opening contour achieves geometric convergence O(ρ<sup>−N</sup>) in just N ≈ 15–30 function evaluations.

**How the definition helps.** By Cauchy's theorem, shifting the integration contour across analytic regions leaves the integral unchanged while making \|e<sup>st</sup>\| = e<sup>t Re(s)</sup> decay super-exponentially along the contour wings (our own). The hard work shifts to ensuring all poles and branch cuts of F(s) stay to the left of the deformed path.

**Wikipedia:** [Inverse Laplace transform](https://en.wikipedia.org/wiki/Inverse_Laplace_transform). It says: “It can be proven that, if a function F has the inverse Laplace transform f, then f is uniquely determined (considering functions that differ from each other only on a point set having Lebesgue measure zero as the same). This result was first proven by Mathias Lerch in 1903 and is known as Lerch's theorem.”

**Sources:**

- Lloyd N. Trefethen, J. A. C. Weideman, and Thomas Schmelzer, Talbot quadratures and rational approximations, BIT Numer. Math. 46 (2006)

### Half-derivative inversion solves axisymmetric Abel integral equations explicitly

**Remember:** Squaring Abel's weakly singular kernel gives a full integral, so one half-integral plus derivative inverts it.

*True by definition.* Rank \#8811. MSC 65R32 (Numerical methods for inverse problems for integral equations), 45E10, 44A15. arXiv math.NA, physics.data-an. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Abel transform F(y) = 2 ∫<sub>y</sub><sup>∞</sup> f(r) r / √(r² − y²) dr projects an axially symmetric radial profile f(r) onto parallel line integrals, with exact inverse f(r) = −(1/π) ∫<sub>r</sub><sup>∞</sup> (dF/dy) / √(y² − r²) dy.

**Problem.** Axisymmetric tomography (plasmas, flames, star clusters) reduces to a closed-form 1D Volterra inversion whose half-derivative nature directly quantifies its mild ill-posedness of order 1/2.

**How the definition helps.** Changing variables to u = r² shows the Abel kernel is a Riemann–Liouville fractional integral of order 1/2; composing it with itself produces an ordinary integral via the Beta integral B(1/2, 1/2) = π, so differentiating once recovers f exactly (our own).

**Wikipedia:** [Abel transform](https://en.wikipedia.org/wiki/Abel_transform). It says: “The Abel transform of a function f(r) is given by F(y)=2∫y∞f(r)rr2−y2dr. Assuming that f(r) drops to zero more quickly than 1/r, the inverse Abel transform is given by f(r)=−1π∫r∞dFdydyy2−r2.”

**Sources:**

- Rudolf Gorenflo and Sergio Vessella, Abel Integral Equations: Analysis and Applications (1991)

### Logarithmic coordinates turn Hankel Bessel integrals into fast FFT correlations

**Remember:** Setting r = r<sub>0</sub> e<sup>x</sup> and k = k<sub>0</sub> e<sup>y</sup> turns J\_ν(kr) into an additive shift computable in O(N log N) via FFT.

*True by definition.* Rank \#11929. MSC 65R10 (Numerical methods for integral transforms), 65T50, 44A15. arXiv math.NA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The order-ν Hankel (Fourier–Bessel) transform F\_ν(k) = ∫<sub>0</sub><sup>∞</sup> f(r) J\_ν(kr) r dr expands axisymmetric radial functions in Bessel functions; under logarithmic sampling r = r<sub>0</sub> e<sup>x</sup>, k = k<sub>0</sub> e<sup>y</sup>, the product kr becomes a shift in x + y.

**Problem.** Because the transformed integral is a 1D cross-correlation on a uniform logarithmic grid, the fast Hankel transform (Talman / FFTLog) evaluates N radial modes in O(N log N) operations instead of O(N²) quadrature.

**How the definition helps.** Changing to logarithmic coordinates converts multiplicative scaling on (0, ∞) into additive translation on ℝ, diagonalizing the Hankel operator via the standard fast Fourier transform (our own). Sampling spacing must respect both the smoothness of f and the oscillations of J\_ν.

**Wikipedia:** [Hankel transform](https://en.wikipedia.org/wiki/Hankel_transform). It says: “In mathematics, the Hankel transform expresses any given function f(r) as the weighted sum of an infinite number of Bessel functions of the first kind Jν(kr). The Hankel transform is an integral transform and was first developed by the mathematician Hermann Hankel.”

**Sources:**

- A. J. S. Hamilton, Uncorrelated modes of the non-linear power spectrum, Mon. Not. R. Astron. Soc. 312 (2000)

### Compact integral kernels send singular values to zero, breaking inversion

**Remember:** Smooth Fredholm kernels are compact with σ<sub>k</sub> → 0, so inverting Ku = g amplifies high-frequency noise wildly.

*Rules out counterexamples.* Rank \#4114. MSC 65R30 (Numerical methods for ill-posed problems for integral equations), 65J22. arXiv math.NA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Fredholm integral equation of the first kind Ku(x) = ∫ K(x, y)u(y) dy = g(x) with square-integrable kernel K defines a compact operator K on L², admitting a singular system (σ<sub>k</sub>, u<sub>k</sub>, v<sub>k</sub>) with σ<sub>k</sub> → 0.

**Problem.** Every infinite-rank first-kind Fredholm equation is ill-posed: a solution exists only if ∑ \|⟨g, v<sub>k</sub>⟩\|²/σ<sub>k</sub>² &lt; ∞ (Picard's condition), and tiny high-frequency noise in g is amplified by 1/σ<sub>k</sub> → ∞.

**How the definition helps.** Compactness forces the singular values σ<sub>k</sub> to accumulate at zero, smoothing oscillatory inputs while making K⁻¹ unbounded (our own). Any measurement noise with components along large-k singular functions v<sub>k</sub> gets divided by tiny σ<sub>k</sub>, causing naive discretizations to diverge as the mesh is refined (our own).

**Wikipedia:** [Inverse problem](https://en.wikipedia.org/wiki/Inverse_problem), [Fredholm integral equation](https://en.wikipedia.org/wiki/Fredholm_integral_equation). It says: “For sufficiently smooth K the operator defined above is compact on reasonable Banach spaces such as the L². F. Riesz theory states that the set of singular values of such an operator contains zero (hence the existence of a null-space), is finite or at most countable, and, in the latter case, they constitute a sequence that goes to zero.”

**Sources:**

- R. Kress, Linear Integral Equations, 3rd ed., Springer (2014)

### Nyström quadrature turns Fredholm equations into a linear system

**Remember:** Replacing ∫ K(x, y)u(y)dy by ∑ w<sub>j</sub> K(x, x<sub>j</sub>)u<sub>j</sub> gives an n × n solve plus an automatic continuous interpolant.

*True by definition.* Rank \#12412. MSC 65R20 (Numerical methods for integral equations), 45B05. arXiv math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a Fredholm integral equation of the second kind u(x) − ∫ K(x, y)u(y) dy = f(x), the Nyström method replaces the integral by an n-point quadrature rule ∑ w<sub>j</sub> K(x, x<sub>j</sub>)u(x<sub>j</sub>) and collocates at x = x<sub>i</sub> to solve for u<sub>i</sub> = u(x<sub>i</sub>).

**Problem.** For continuous kernels and convergent quadrature rules, the discrete system is uniquely solvable for large n, its error matches the quadrature accuracy, and u<sub>n</sub>(x) = f(x) + ∑ w<sub>j</sub> K(x, x<sub>j</sub>)u<sub>j</sub> extends the solution continuously to every x.

**How the definition helps.** Evaluating at x<sub>i</sub> yields a well-conditioned (I − K<sub>n</sub>)u = f linear system without computing Galerkin double integrals (our own). The same quadrature formula evaluated at arbitrary x automatically produces a high-order Nyström interpolant whose operators are collectively compact (our own).

**Wikipedia:** [Nyström method](https://en.wikipedia.org/wiki/Nystr%C3%B6m_method). It says: “The problem becomes a system of linear equations with n equations and n unknowns, and the underlying function is implicitly represented by an interpolation using the chosen quadrature rule.”

**Sources:**

- E. J. Nyström, Über die praktische Auflösung von Integralgleichungen mit Anwendungen auf Randwertaufgaben, Acta Math. 54 (1930) 185–204
- K. E. Atkinson, The Numerical Solution of Integral Equations of the Second Kind, Cambridge Univ. Press (1997)

### Poisson summation equates physical periodization with spectral sampling and aliasing

**Remember:** Periodizing f at step h has Fourier modes equal to samples of f̂ at 2πk/h, quantifying aliasing and quadrature.

*True by definition.* Rank \#1026. MSC 65T40 (Numerical methods for trigonometric approximation and interpolation), 42A38, 65D32. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Poisson summation formula equates the periodized sum ∑<sub>n∈ℤ</sub> f(x + nh) with the discrete spectral sum (1/h) ∑<sub>k∈ℤ</sub> f̂(2πk/h) e<sup>2πikx/h</sup> for rapidly decaying smooth functions f.

**Problem.** Sampling a signal at step h folds every frequency outside \[−π/h, π/h\] onto its alias modulo 2π/h, and simultaneously proves that the periodic trapezoidal rule achieves exponential accuracy controlled purely by high-frequency decay of f̂.

**How the definition helps.** The periodized function P(x) = ∑ f(x + nh) is h-periodic, and evaluating its k-th Fourier coefficient merges the sum of shifted integrals into a single integral over ℝ equal to (1/h)f̂(2πk/h) (our own). Setting x = 0 gives the exact error of the trapezoidal sum as ∑<sub>k≠0</sub> f̂(2πk/h).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “In mathematics, the Poisson summation formula is an equation that relates the Fourier series coefficients of the periodic summation of a function to values of the function's continuous Fourier transform.”

**Sources:**

- Lloyd N. Trefethen and J. A. C. Weideman, The exponentially convergent trapezoidal rule, SIAM Review 56 (2014)

### Maximal vanishing moments build compactly supported orthonormal Daubechies wavelets

**Remember:** Factoring (1 + e<sup>−iω</sup>)<sup>p</sup> into a finite low-pass filter and spectral factoring yields compact smooth wavelets.

*True by definition.* Rank \#3408. MSC 65T60 (Numerical methods for wavelets), 42C40. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Daubechies family db<sub>p</sub> constructs compactly supported orthonormal wavelets supported on \[0, 2p − 1\] by requiring the scaling filter m<sub>0</sub>(ω) to have p zeros at ω = π (giving p vanishing wavelet moments) while solving the minimal-degree orthogonality equation \|m<sub>0</sub>(ω)\|² + \|m<sub>0</sub>(ω + π)\|² = 1.

**Problem.** Every polynomial of degree &lt; p has zero wavelet coefficients locally, yielding sparse O(N) compression of piecewise-smooth signals and arbitrarily high Hölder smoothness as p increases while keeping compact support.

**How the definition helps.** Putting a p-fold zero at π forces ∫ x<sup>k</sup> ψ(x) dx = 0 for 0 ≤ k &lt; p, killing smooth polynomial trends at fine scales (our own). Bézout's identity solves the trigonometric orthogonality polynomial uniquely, and Fejér–Riesz spectral factorization extracts the real finite-impulse-response filter h.

**Wikipedia:** [Daubechies wavelet](https://en.wikipedia.org/wiki/Daubechies_wavelet). It says: “The Daubechies wavelets, based on the work of Ingrid Daubechies, are a family of orthogonal wavelets defining a discrete wavelet transform and characterized by a maximal number of vanishing moments for some given support.”

**Sources:**

- Ingrid Daubechies, Ten Lectures on Wavelets (1992)

### Nested scaled subspaces generate orthogonal wavelets and O(N) transforms

**Remember:** Nested dyadic spaces V<sub>j</sub> ⊂ V<sub>j−1</sub> split V<sub>j−1</sub> = V<sub>j</sub> ⊕ W<sub>j</sub> into an orthogonal wavelet basis and O(N) pyramid.

*True by definition.* Rank \#3828. MSC 65T60 (Numerical methods for wavelets), 42C40, 41A30. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A multiresolution analysis (MRA) of L²(ℝ) is a nested chain of closed subspaces … ⊂ V<sub>1</sub> ⊂ V<sub>0</sub> ⊂ V<sub>−1</sub> ⊂ … with dense union, trivial intersection, dyadic scaling f(x) ∈ V<sub>j</sub> ⇔ f(2x) ∈ V<sub>j−1</sub>, and a scaling function φ whose integer shifts form an orthonormal basis of V<sub>0</sub>.

**Problem.** Every MRA automatically yields a mother wavelet ψ whose dyadic shifts and dilates form an orthonormal basis of L²(ℝ), together with Mallat's O(N) fast wavelet transform.

**How the definition helps.** Defining W<sub>j</sub> as the orthogonal complement of V<sub>j</sub> inside V<sub>j−1</sub> decomposes L²(ℝ) = ⊕<sub>j</sub> W<sub>j</sub> orthogonally across scales (our own). Because V<sub>0</sub> ⊂ V<sub>−1</sub>, φ satisfies a two-scale refinement relation whose quadrature-mirror filter gives both ψ and the recursive O(N) filter-bank transform (our own).

**Wikipedia:** [Multiresolution analysis](https://en.wikipedia.org/wiki/Multiresolution_analysis). It says: “Or put differently, V<sub>−1</sub> is the orthogonal sum (denoted by ⊕) of W<sub>0</sub> and V<sub>0</sub>. By self-similarity, there are scaled versions W<sub>k</sub> of W<sub>0</sub> and by completeness one has L²(ℝ) = ⊕ W<sub>k</sub>.”

**Sources:**

- S. G. Mallat, Multiresolution approximations and wavelet orthonormal bases of L²(R), Trans. AMS 315 (1989) 69–87
- I. Daubechies, Ten Lectures on Wavelets, SIAM (1992)

### Lifting factorizes wavelet filter banks into in-place reversible predict-update steps

**Remember:** Factoring polyphase matrices into triangular shears halves DWT cost and makes inversion a trivial sign flip.

*True by definition.* Rank \#7873. MSC 65T60 (Numerical methods for wavelets), 42C40, 94A08. arXiv math.NA, eess.SP. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Sweldens's lifting scheme applies the Euclidean algorithm to factor any finite-filter wavelet polyphase matrix into a product of elementary upper and lower triangular shear matrices—alternating predict steps (subtracting predicted odd samples) and update steps (preserving moments on even samples).

**Problem.** Every finite wavelet transform computes in-place with roughly half the arithmetic of standard filter banks, reverses identically by flipping + to − (even with rounding for lossless integer-to-integer JPEG 2000), and generalizes cleanly to irregular meshes and boundaries without Fourier transforms.

**How the definition helps.** Because every elementary triangular shear matrix \[\[1, P\], \[0, 1\]\] has inverse \[\[1, −P\], \[0, 1\]\] unconditionally—even when P includes nonlinear floor rounding—invertibility becomes automatic by construction (our own).

**Wikipedia:** [Lifting scheme](https://en.wikipedia.org/wiki/Lifting_scheme). It says: “The lifting scheme factorizes any discrete wavelet transform with finite filters into a series of elementary convolution operators, so-called lifting steps, which reduces the number of arithmetic operations by nearly a factor two. Treatment of signal boundaries is also simplified.”

**Sources:**

- Ingrid Daubechies and Wim Sweldens, Factoring wavelet transforms into lifting steps, J. Fourier Anal. Appl. 4 (1998)

### Power-complementary quadrature mirror filters split and reconstruct subbands cleanly

**Remember:** Pairing low-pass H<sub>0</sub> with its sign-flipped mirror H<sub>1</sub> cancels downsampling aliasing for O(N) exact reconstruction.

*True by definition.* Rank \#5634. MSC 65T60 (Numerical methods for wavelets), 94A12. arXiv math.NA, eess.SP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A conjugate quadrature mirror filter (QMF) bank pairs a low-pass analysis filter H<sub>0</sub>(z) with an alternating-sign high-pass mirror filter H<sub>1</sub>(z) obeying the power-complementary identity \|H<sub>0</sub>(e<sup>iω</sup>)\|² + \|H<sub>1</sub>(e<sup>iω</sup>)\|² = 1, downsampling each channel by 2.

**Problem.** Cascading the two-channel filter bank implements Mallat's fast orthogonal discrete wavelet transform in O(N) arithmetic with exact alias cancellation and energy-preserving perfect reconstruction.

**How the definition helps.** Downsampling by 2 introduces a shifted alias copy at ω + π; choosing the synthesis filters with opposite alternating signs makes the two channels' alias terms cancel identically while the power-complementary sum equals 1 across all frequencies (our own).

**Wikipedia:** [Quadrature mirror filter](https://en.wikipedia.org/wiki/Quadrature_mirror_filter). It says: “The analysis filters are often related by the following formula in addition to quadrate mirror property: \|H0(ejΩ)\|2+\|H1(ejΩ)\|2=1, where Ω is the frequency, and the sampling rate is normalized to 2π. This is known as power complementary property.”

**Sources:**

- Stéphane Mallat, A Wavelet Tour of Signal Processing (2008)

### Bluestein's identity turns arbitrary-length chirp-Z transforms into power-of-two FFTs

**Remember:** Writing nk = (n² + k² − (n − k)²)/2 turns any prime-length DFT or spiral Z-contour into a power-of-two convolution.

*True by definition.* Rank \#9010. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms), 65Y20. arXiv math.NA, eess.SP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The chirp Z-transform (Bluestein's algorithm) evaluates ∑<sub>n=0</sub><sup>N−1</sup> x<sub>n</sub> A<sup>−n</sup> W<sup>nk</sup> along any logarithmic spiral in the Z-plane by substituting nk = (n² + k² − (n − k)²)/2 to rewrite the sum as a linear convolution of chirp-modulated sequences.

**Problem.** Discrete Fourier transforms of arbitrary prime lengths N (where Cooley–Tukey cannot factor N) as well as zoomed high-resolution spectral arcs run in guaranteed O(N log N) operations using standard power-of-two FFTs.

**How the definition helps.** Completing the square separates the bilinear index product nk into diagonal pre/post multiplications by W<sup>n²/2</sup> and W<sup>k²/2</sup> sandwiching a pure Toeplitz convolution W<sup>−(n−k)²/2</sup>, which embeds cleanly into a length-2<sup>m</sup> circular convolution (our own).

**Wikipedia:** [Chirp Z-transform](https://en.wikipedia.org/wiki/Chirp_Z-transform). It says: “Specifically, the chirp Z transform calculates the Z transform at a finite number of points zk along a logarithmic spiral contour. Like the DFT, the chirp Z-transform can be computed in O(n log n) operations where n=max(M,N).”

**Sources:**

- Leo I. Bluestein, A linear filtering approach to the computation of discrete Fourier transform, IEEE Trans. Audio Electroacoust. 18 (1970)

### The Balian–Low obstruction bars localized Gabor bases at critical lattice density

**Remember:** Any Gabor Riesz basis at critical density has infinite time or frequency spread, forcing oversampled frames.

*Rules out counterexamples.* Rank \#10556. MSC 65T60 (Numerical methods for wavelets), 42C15, 81S30. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Gabor system shifts and modulates a single window atom g on a time-frequency lattice {e<sup>2πimbx</sup> g(x − na)}<sub>m,n∈ℤ</sub>; the Balian–Low theorem states that at critical density ab = 1, no Riesz basis (or orthonormal basis) can satisfy both ∫ x²\|g(x)\|² dx &lt; ∞ and ∫ ω²\|ĝ(ω)\|² dω &lt; ∞.

**Problem.** Numerical short-time Fourier analysis must either oversample the time-frequency lattice (ab &lt; 1, forming redundant Gabor frames) or switch to cosine-modulated Wilson bases to obtain smooth, well-localized atoms.

**How the definition helps.** Passing to the Zak transform converts a critical-density Gabor Riesz basis into a continuous nonvanishing quasiperiodic function on the unit square, which is topologically impossible by winding number around the boundary unless g lacks decay or smoothness (our own).

**Wikipedia:** [Balian–Low theorem](https://en.wikipedia.org/wiki/Balian%E2%80%93Low_theorem). It says: “The theorem states that there is no well-localized window function (or Gabor atom) g either in time or frequency for an exact Gabor frame (Riesz Basis).”

**Sources:**

- Karlheinz Gröchenig, Foundations of Time-Frequency Analysis (2001)

### Windowed oversampled gridding computes non-uniform DFTs in O(N log N)

**Remember:** Spreading scattered points onto a 2× grid with a smooth window, running FFT, and deconvolving runs in O(N log N).

*Makes the theorem clean to state or prove.* Rank \#11159. MSC 65T50 (Numerical methods for discrete and fast Fourier transforms), 65T40. arXiv math.NA, eess.SP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The non-uniform fast Fourier transform (NUFFT) computes ∑<sub>j</sub> c<sub>j</sub> e<sup>−i ω<sub>k</sub> x<sub>j</sub></sup> for arbitrary off-grid points x<sub>j</sub> by convolving point impulses with a compactly supported smooth window (such as Gaussian or Kaiser–Bessel) onto an oversampled uniform grid, applying an ordinary FFT, and dividing out the window's known Fourier transform.

**Problem.** Evaluating N Fourier modes at M arbitrary irregular locations (essential in MRI, radio astronomy, and scattered-data PDEs) drops from O(NM) direct sums to O(N log N + M log(1/ε)) with guaranteed spectral accuracy ε.

**How the definition helps.** Oversampling by a factor σ ≈ 2 opens a buffer zone where the smooth window's Fourier transform decays exponentially, allowing local spreading across only O(log(1/ε)) neighbors while exact pointwise division cancels the window cleanly (our own).

**Wikipedia:** [Non-uniform discrete Fourier transform](https://en.wikipedia.org/wiki/Non-uniform_discrete_Fourier_transform). It says: “In applied mathematics, the non-uniform discrete Fourier transform (NUDFT or NDFT) of a signal is a type of Fourier transform, related to a discrete Fourier transform or discrete-time Fourier transform, but in which the input signal is not sampled at equally spaced points or frequencies (or both).”

**Sources:**

- Leslie Greengard and June-Yub Lee, Accelerating the nonuniform fast Fourier transform, SIAM Review 46 (2004)

### Recursive divide-and-conquer makes cache-oblivious algorithms optimal at every level

**Remember:** Recursively halving matrix and FFT dimensions automatically fits every cache size M without knowing M.

*True by definition.* Rank \#5432. MSC 65Y10 (Numerical algorithms for specific classes of architectures), 65Y20, 68W40. arXiv math.NA, cs.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A cache-oblivious algorithm contains no machine-dependent cache-size parameter M or block-size parameter B, instead using recursive divide-and-conquer (such as eight-way recursive matrix multiplication or √N-split FFT) analyzed under the ideal-cache model.

**Problem.** A single parameter-free implementation simultaneously attains the asymptotically optimal cache-miss lower bound Θ(n³/(B√M)) for matrix multiplication and Θ((N/B) log<sub>M</sub> N) for FFT at every level of an arbitrary multi-level cache hierarchy.

**How the definition helps.** Recursion shrinks subproblems continuously until some level of the recursion tree fits completely inside cache of size M regardless of M's value; once inside cache, all deeper calls incur zero further cache misses (our own).

**Wikipedia:** [Cache-oblivious algorithm](https://en.wikipedia.org/wiki/Cache-oblivious_algorithm). It says: “In computing, a cache-oblivious algorithm (or cache-transcendent algorithm) is an algorithm designed to take advantage of a processor cache without having the size of the cache (or the length of the cache lines, etc.) as an explicit parameter. Thus, a cache-oblivious algorithm is designed to perform well, without modification, on multiple machines with different cache sizes, or for a memory hierarchy with different levels of cache having different sizes.”

**Sources:**

- Matteo Frigo, Charles E. Leiserson, Harald Prokop, and Sridhar Ramachandran, Cache-oblivious algorithms, FOCS (1999)

### Mixed-precision iterative refinement recovers full accuracy from low-precision LU

**Remember:** Factoring in low precision u<sub>low</sub> and correcting high-precision residuals recovers full accuracy if κ(A) u<sub>low</sub> &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#9329. MSC 65Y15 (Packaged methods for numerical algorithms), 65F05, 65G50. arXiv math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Iterative refinement solves A x = b by computing an initial LU factorization in fast low precision u<sub>low</sub>, repeatedly forming the residual r<sub>k</sub> = b − A x<sub>k</sub> in higher precision u<sub>res</sub>, solving A d<sub>k</sub> = r<sub>k</sub> using the stored factors, and updating x<sub>k+1</sub> = x<sub>k</sub> + d<sub>k</sub>.

**Problem.** Whenever the condition number satisfies κ(A) u<sub>low</sub> ≪ 1, a few cheap O(n²) triangular refinement sweeps recover full high-precision accuracy while performing the dominant O(n³) factorization at fast half- or single-precision tensor-core speed.

**How the definition helps.** Because the residual r<sub>k</sub> = A(x\* − x<sub>k</sub>) cancels leading digits cleanly when accumulated in extra precision, the low-precision solve contracts the error by O(κ(A) u<sub>low</sub>) &lt; 1 at every iteration until full precision is reached (our own).

**Wikipedia:** [Iterative refinement](https://en.wikipedia.org/wiki/Iterative_refinement). It says: “Iterative refinement is an iterative method proposed by James H. Wilkinson to improve the accuracy of numerical solutions to systems of linear equations. Starting with x1=x̂, iterative refinement computes a sequence {x1,x2,x3,…} which converges to x⋆, when certain assumptions are met.”

**Sources:**

- Nicholas J. Higham, Accuracy and Stability of Numerical Algorithms (2002)

### The radius of information lower-bounds worst-case error of every n-sample algorithm

**Remember:** Inputs sharing n linear measurements N(f) = N(g) are indistinguishable, bounding minimal error by Chebyshev radius.

*True by definition.* Rank \#10246. MSC 65Y20 (Complexity and performance of numerical algorithms), 65D30, 41A46. arXiv math.NA, cs.CC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In information-based complexity (IBC), an algorithm approximating a continuous solution operator S(f) on a class F using only partial information N(f) = (L<sub>1</sub>(f), …, L<sub>n</sub>(f)) has its best possible worst-case error controlled by the radius of information r(N) = sup<sub>y</sub> rad(S(N⁻¹(y) ∩ F)).

**Problem.** Regardless of computational power or cleverness, no algorithm using n evaluations can beat r(N), proving sharp optimal complexity bounds (and curse-of-dimensionality thresholds) for integration, approximation, and PDE solving.

**How the definition helps.** Because two distinct problem instances f, g ∈ F producing the exact same measurement vector N(f) = N(g) force any deterministic algorithm to output the same answer, its worst-case error is at least half the diameter of S(N⁻¹(y) ∩ F) by the triangle inequality (our own).

**Wikipedia:** [Information-based complexity](https://en.wikipedia.org/wiki/Information-based_complexity). It says: “Information-based complexity (IBC) studies optimal algorithms and computational complexity for the continuous problems that arise in physical science, economics, engineering, and mathematical finance.”

**Sources:**

- J. F. Traub, G. W. Wasilkowski, and H. Woźniakowski, Information-Based Complexity (1988)

### Pre-skewing blocks on a 2D torus keeps distributed matrix multiply memory O(n²/P)

**Remember:** Cyclic block skewing aligns A<sub>i,k</sub> and B<sub>k,j</sub> on a √P×√P torus for O(n²/P) memory and local-shift matmul.

*True by definition.* Rank \#10920. MSC 65Y05 (Parallel numerical computation), 65F05. arXiv math.NA, cs.DC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Cannon's algorithm distributes n×n matrices A and B across a √P × √P toroidal mesh of processors, pre-shifts row i of A left by i steps and column j of B up by j steps, and then performs √P cycles of local block multiply-accumulate interleaved with unit cyclic shifts.

**Problem.** Distributed matrix multiplication attains optimal O(n³/P) compute, minimal O(n²/P) storage per processor, and communication volume O(n²/√P) matching the Loomis–Whitney lower bound.

**How the definition helps.** Initial skewing guarantees that at step s, processor (i, j) holds matching subblocks A<sub>i, (i+j+s) mod √P</sub> and B<sub>(i+j+s) mod √P, j</sub>, so every local multiply contributes directly to C<sub>i,j</sub> with zero global broadcasts (our own).

**Wikipedia:** [Cannon's algorithm](https://en.wikipedia.org/wiki/Cannon%27s_algorithm). It says: “In computer science, Cannon's algorithm is a distributed algorithm for matrix multiplication for two-dimensional meshes first described in 1969 by Lynn Elliot Cannon. The main advantage of the algorithm is that its storage requirements remain constant and are independent of the number of processors.”

**Sources:**

- Lynn Elliot Cannon, A cellular computer to implement the Kalman filter algorithm, Ph.D. thesis, Montana State Univ. (1969)

### Kohn–Sham auxiliary orbitals cut the 3N-dimensional quantum PDE to 3D eigenproblems

**Remember:** Mapping interacting electrons to non-interacting orbitals with the same 3D density ρ(r) defeats the 3N curse.

*Makes the theorem clean to state or prove.* Rank \#3050. MSC 65Z05 (Applications to the sciences), 81V55, 65N25. arXiv math.NA, physics.chem-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kohn–Sham equations map an N-electron interacting quantum system onto N fictitious non-interacting single-particle orbitals ψ<sub>i</sub>(r) on ℝ³ solving a coupled nonlinear 3D eigenvalue PDE whose effective potential depends solely on the total electron density ρ(r) = ∑ \|ψ<sub>i</sub>(r)\|².

**Problem.** Instead of solving a 3N-dimensional Schrödinger wavefunction PDE whose grid size grows exponentially as M<sup>3N</sup>, ground-state molecular and crystal properties are computed via self-consistent 3D eigenvalue solves scaling polynomially in N.

**How the definition helps.** By the Hohenberg–Kohn theorem, the ground-state energy is a universal functional of the 3D density ρ(r) alone; introducing non-interacting orbitals captures the exact kinetic energy cleanly while isolating all many-body correlation inside one exchange-correlation potential V<sub>xc</sub>\[ρ\] (our own).

**Wikipedia:** [Kohn–Sham equations](https://en.wikipedia.org/wiki/Kohn%E2%80%93Sham_equations). It says: “The Kohn–Sham equations are a set of mathematical equations used in quantum mechanics to simplify the complex problem of understanding how electrons behave in atoms and molecules. They introduce fictitious non-interacting electrons and use them to find the most stable arrangement of electrons.”

**Sources:**

- W. Kohn and L. J. Sham, Self-consistent equations including exchange and correlation effects, Phys. Rev. 140 (1965)

### Hierarchical multipole expansions cut N-body cost from O(N²) to O(N)

**Remember:** Grouping well-separated sources into truncated p-term multipole expansions computes all N-body forces in O(N) work.

*Makes the theorem clean to state or prove.* Rank \#4806. MSC 65Z05 (Applications to the sciences), 65Y20, 65R20. arXiv math.NA, cs.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The fast multipole method partitions space into a tree of boxes and expands the Green's function 1/\|x − y\| between well-separated boxes into truncated p-term multipole and local series, translating coefficients up and down the tree.

**Problem.** For any target accuracy ε &gt; 0, choosing expansion order p = O(log(1/ε)) evaluates all N pairwise potentials or forces to precision ε in O(N log(1/ε)) operations instead of O(N²).

**How the definition helps.** Well-separated boxes have separation ratio c &gt; 1, so multipole truncation error decays exponentially as c<sup>−p</sup> (our own). Passing compressed p-term summaries across a bounded interaction list per tree box evaluates far-field interactions in linear total work (our own).

**Wikipedia:** [Fast multipole method](https://en.wikipedia.org/wiki/Fast_multipole_method). It says: “If the FMM is then applied in a hierarchical manner, it can improve the complexity of matrix-vector products in an iterative solver from O(N²) to O(N) in finite arithmetic, i.e., given a tolerance ε, the matrix-vector product is guaranteed to be within a tolerance ε.”

**Sources:**

- L. Greengard and V. Rokhlin, A fast algorithm for particle simulations, J. Comput. Phys. 73 (1987) 325–348

### Exponential waiting times let Gillespie's SSA simulate master equations without bias

**Remember:** Drawing jump times from Exp(∑ a<sub>j</sub>) and channels by a<sub>j</sub> samples continuous-time Chemical Master Equations exactly.

*True by definition.* Rank \#8557. MSC 65Z05 (Applications to the sciences), 65C05, 92C42. arXiv math.NA, q-bio.MN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Gillespie's stochastic simulation algorithm (SSA) simulates a coupled continuous-time Markov jump process with propensities a<sub>j</sub>(x) by drawing the waiting time τ \~ Exp(a<sub>0</sub>) where a<sub>0</sub> = ∑ a<sub>j</sub>, selecting reaction μ with probability a\_μ/a<sub>0</sub>, and jumping directly to t + τ.

**Problem.** Unlike fixed-step Euler discretizations that incur time-step error and negative molecule counts, SSA generates statistically exact realizations of the Chemical Master Equation with zero time-discretization error.

**How the definition helps.** The minimum of independent exponential clocks with rates a<sub>j</sub> is exponential with total rate a<sub>0</sub> = ∑ a<sub>j</sub> and is independent of which clock fires first (probability a\_μ/a<sub>0</sub>), so every jump draws directly from the exact Markov transition law (our own).

**Wikipedia:** [Gillespie algorithm](https://en.wikipedia.org/wiki/Gillespie_algorithm). It says: “In probability theory and computational science, the Gillespie algorithm, also known as the stochastic simulation algorithm (SSA), is a method for generating statistically exact sample trajectories of certain continuous-time Markov jump processes. It is especially associated with the simulation of coupled chemical reaction systems.”

**Sources:**

- Daniel T. Gillespie, Exact stochastic simulation of coupled chemical reactions, J. Phys. Chem. 81 (1977)

### A reversibility check keeps implicit Hamiltonian Monte Carlo unbiased

**Remember:** Rejecting whenever F(F(x)) ≠ x forces implicit HMC moves to pair reversibly, preserving the exact target law.

*Rules out counterexamples.* Rank \#13323. MSC 65C05 (Monte Carlo methods), 65C40, 65P10. arXiv math.NA, stat.CO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Hamiltonian Monte Carlo, the proposal is F = R∘Φ, where Φ is a deterministic numerical Hamiltonian step and R flips the momentum. The reversibility check rejects the proposal when the solver fails or when F(F(x)) ≠ x for the current state x. Otherwise the step applies the Metropolis rule, which accepts F(x) with a probability set by the ratio of target densities.

**Problem.** Suppose Φ preserves volume on its reversible branches and the momentum flip preserves volume and the Hamiltonian. Then the update with the reversibility check leaves the Hamiltonian target measure invariant.

**How the definition helps.** On accepted points F is its own inverse, so it pairs each move with its reverse (our own). With volume preserved, the Metropolis rule then gives each pair equal probability flux under the target density (our own). Without the check, an implicit solver can choose a different solution branch on the way back.

**Paper or page:** [Unbiasing Hamiltonian Monte Carlo algorithms for a general Hamiltonian function](https://arxiv.org/abs/2303.15918v2). It says: “We show here how to enforce the numerical reversibility, and thus unbiasedness, of HMC schemes in this context by introducing a reversibility check.”

**Sources:**

- [Tony Lelièvre, Régis Santet, Gabriel Stoltz, Unbiasing Hamiltonian Monte Carlo algorithms for a general Hamiltonian function, arXiv:2303.15918v2 (2023)](https://arxiv.org/abs/2303.15918v2)

### Summation trees bound floating-point error through tree height h

**Remember:** Bounding each leaf path by h rounded adds caps error at ((1 + u)<sup>h</sup> − 1)∑\|x<sub>j</sub>\|, giving pairwise O(u log n).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12935. MSC 65G50 (Roundoff error). arXiv math.NA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A summation tree records the order of a floating-point sum, with one input at each leaf and one rounded addition at each internal node. Its height h is the largest number of additions on a path from a leaf to the root.

**Problem.** Assume each addition has relative rounding error at most u. Then the computed sum differs from the exact sum by at most ((1 + u)ʰ − 1) Σ\|xⱼ\|.

**How the definition helps.** Each input is multiplied by one factor 1+δ, with \|δ\| ≤ u, for each of the at most h additions on its path. A product of at most h such factors differs from 1 by at most (1+u)ʰ−1. Multiplying by each \|xⱼ\| and summing gives the bound (our own).

**Paper or page:** [Precision-aware Deterministic and Probabilistic Error Bounds for Floating Point Summation](https://arxiv.org/abs/2203.15928v1). It says: “If h is the height of the computational tree”

**Sources:**

- [Precision-aware Deterministic and Probabilistic Error Bounds for Floating Point Summation](https://arxiv.org/abs/2203.15928v1)

### Olver's logarithmic relative precision makes product errors add

**Remember:** Measuring relative error as rp(x̃, x) = \|ln(x̃/x)\| turns multiplicative error accumulation into the triangle inequality.

*True by definition. Confidence: medium.* Rank \#12986. MSC 65G50 (Roundoff error). arXiv math.NA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Olver’s relative precision measures the error of an approximation x̃ to x by the logarithm of their ratio. It is rp(x̃,x) = \|ln(x̃/x)\|, for nonzero real numbers x and x̃ of the same sign.

**Problem.** If x̃₁ has the sign of x₁ and x̃₂ has the sign of x₂, then rp(x̃₁x̃₂, x₁x₂) ≤ rp(x̃₁, x₁) + rp(x̃₂, x₂).

**How the definition helps.** Logarithms turn the ratio of products into a sum, ln(x̃₁x̃₂/(x₁x₂)) = ln(x̃₁/x₁) + ln(x̃₂/x₂). The triangle inequality for absolute values then gives the bound (our own).

**Paper or page:** [Mechanizing Olver's Error Arithmetic](https://arxiv.org/abs/2510.13414v1). It says: “s ∼ s̃ ; rp(nu/(1 − u)),”

**Sources:**

- [Mechanizing Olver's Error Arithmetic](https://arxiv.org/abs/2510.13414v1)

### Rooted-tree cuts compose B-series numerical ODE steps algebraically

**Remember:** Indexing elementary differentials by rooted trees turns composition of ODE steps into summing admissible tree cuts.

*Makes the theorem clean to state or prove.* Rank \#13318. MSC 65L06 (Multistep, Runge-Kutta and extrapolation methods for ordinary differential equations). arXiv math.NA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A B-series step for y′ = f(y) with step size h adds to y the formal sum of a(t)hⁿF(t)(y)/σ(t) over nonempty unlabelled rooted trees t. Here n counts the vertices of t, σ(t) counts its root-preserving automorphisms, and a(t) is a scalar coefficient. The elementary differential F(t) nests derivatives of f along the tree: F(•) = f and F(\[t₁,…,tₖ\]) = f⁽ᵏ⁾(F(t₁),…,F(tₖ)).

**Problem.** The composition of two such steps is another B-series. Its coefficients come from cuts that split each tree into a connected part containing the root and the branches above it.

**How the definition helps.** Each tree vertex is f or a derivative of f, so a cut splits these factors between the two steps (our own explanation). The coefficient of a tree is a sum over all its cuts, including the cut with empty root part. Each cut gives the outer coefficient of the root part times the inner coefficients of the detached branches. The composition theorem shows that Taylor substitution gives exactly these multiplicities.

**nLab:** [Butcher group](https://ncatlab.org/nlab/show/Butcher+group). It says: “The elements of the group are (generalised) numerical schemes which contain the Runge-Kutta schemes and the group product encodes composition of numerical schemes.”

**Paper or page:** [On the B-series composition theorem](https://arxiv.org/abs/2409.08533v1). It says: “is also a B-series”

**Sources:**

- [John C. Butcher, Taketomo Mitsui, Yuto Miyatake, Shun Sato, On the B-series composition theorem](https://arxiv.org/abs/2409.08533v1)
- [J. C. Butcher, An algebraic theory of integration methods (1972)](https://doi.org/10.1090/S0025-5718-1972-0305608-0)

### Discrete gradients make dissipative ODE schemes decrease energy

**Remember:** Requiring g(x, y)·(y − x) = E(y) − E(x) turns step y − x = τSg(x, y) into E(y) − E(x) = τ gᵀSg ≤ 0 in one line.

*True by definition. Confidence: medium.* Rank \#13283. MSC 65L20 (Stability and convergence of numerical methods for ordinary differential equations), 65M12. arXiv math.NA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A discrete gradient of an energy function E on ℝⁿ is a map g with g(x,y)·(y−x) = E(y)−E(x) for all x and y. It also satisfies g(x,x) = ∇E(x). A discrete gradient step solves y − x = τS g(x,y) for the next state y, with step size τ and fixed matrix S.

**Problem.** If S is negative semidefinite and τ &gt; 0, every step of the discrete gradient scheme satisfies E(yₙ₊₁) ≤ E(yₙ).

**How the definition helps.** The defining identity gives E(y)−E(x) = τ g(x,y)ᵀS g(x,y) (our own argument). This is nonpositive because τ &gt; 0 and S is negative semidefinite.

**Paper or page:** [A second-order length-preserving and unconditionally energy stable rotational discrete gradient method for Oseen-Frank gradient flows](https://arxiv.org/abs/2308.12884v1). It says: “is length-preserving and energy stable”

**Sources:**

- [A second-order length-preserving and unconditionally energy stable rotational discrete gradient method for Oseen-Frank gradient flows](https://arxiv.org/abs/2308.12884v1)

### Summation-by-parts derivatives make split-form PDE schemes conserve

**Remember:** Requiring HD = −DᵀH and D1 = 0 mirrors integration by parts discretely, keeping split-form totals constant.

*True by definition.* Rank \#13405. MSC 65M06 (Finite difference methods for initial value and initial-boundary value problems involving PDEs), 65M12. arXiv math.NA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A periodic summation-by-parts derivative is a matrix D with HD = −DᵀH for some positive diagonal matrix H. It also gives zero on the constant grid vector 1, that is, D1 = 0. The first condition says ⟨u,Dv⟩<sub>H</sub> = −⟨Du,v⟩<sub>H</sub>, where ⟨u,v⟩<sub>H</sub> = uᵀHv.

**Problem.** Let ∂ₜu + F = 0 be a periodic split-form scheme, where F approximates the flux derivative using D and the product rule. The H-weighted total ⟨1,u⟩<sub>H</sub> of each solution component stays constant in time.

**How the definition helps.** The weighted total of a component is ⟨1,u⟩<sub>H</sub>, and skew-adjointness moves the derivative onto the constant vector. The paper’s split-form identity gives ⟨1,F⟩<sub>H</sub> = −⟨D1,f⟩<sub>H</sub> for flux f and discrete flux derivative F, and this is zero since D1 = 0.

**Paper or page:** [A dual-pairing summation-by-parts finite difference framework for nonlinear conservation laws](https://arxiv.org/abs/2411.06629v2). It says: “⟨1, Fᵢ(u, f(u), D)⟩<sub>H</sub> = −⟨D1, fᵢ⟩<sub>H</sub> = 0”

**Sources:**

- [A dual-pairing summation-by-parts finite difference framework for nonlinear conservation laws](https://arxiv.org/abs/2411.06629v2)

### Commuting FEM cochain complexes preserve cohomology and kill spurious modes

**Remember:** Discrete subcomplexes with commuting projections preserve de Rham cohomology and eliminate spurious eigenmodes.

*True by definition.* Rank \#11804. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 58A12, 65N25. arXiv math.NA, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Finite element exterior calculus (FEEC) organizes finite element spaces for H¹, H(curl), H(div), and L² as a finite-dimensional subcomplex of the Hilbert de Rham complex equipped with bounded cochain projections commuting with exterior differentiation d.

**Problem.** Whenever a discrete finite element subcomplex admits bounded commuting projections, every Hodge Laplacian mixed problem is uniformly inf-sup stable and its discrete spectrum is completely free of spurious zero or nonzero eigenmodes.

**How the definition helps.** Because the projections commute with d, the discrete complex has the exact same cohomology groups as the continuous domain and inherits a discrete Poincaré inequality directly from the continuous one (our own). This single homological criterion unifies Lagrange, Nédélec, and Raviart–Thomas elements.

**Wikipedia:** [Finite element exterior calculus](https://en.wikipedia.org/wiki/Finite_element_exterior_calculus). It says: “Finite element exterior calculus (FEEC) is a mathematical framework that formulates finite element methods using chain complexes. Its main application has been a comprehensive theory for finite element methods in computational electromagnetism, computational solid and fluid mechanics.”

**Sources:**

- Douglas N. Arnold, Richard S. Falk, and Ragnar Winther, Finite element exterior calculus, homological techniques, and applications, Acta Numerica 15 (2006)

### Pairs with div V<sub>h</sub> ⊆ Q<sub>h</sub> make discrete flows exactly divergence-free

**Remember:** Putting div V<sub>h</sub> inside pressure space Q<sub>h</sub> lets you test ∫ q div v = 0 with q = div v itself, forcing div v = 0.

*True by definition. Confidence: medium.* Rank \#13224. MSC 65N30 (Finite element, Rayleigh-Ritz and Galerkin methods for boundary value problems involving PDEs), 76D07. arXiv math.NA. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A compatible pair is a velocity space Vₕ and a pressure space Qₕ such that Qₕ contains div v for every v in Vₕ. Here Vₕ is divergence-conforming, which means that each v in Vₕ has a square-integrable divergence.

**Problem.** In a compatible pair, let a velocity v in Vₕ satisfy ∫ q div v = 0 for all q in Qₕ. Then div v = 0 almost everywhere.

**How the definition helps.** Because div v lies in Qₕ, the constraint can be tested with q = div v itself (our own argument). This gives ∫(div v)² = 0, so div v = 0 almost everywhere.

**Paper or page:** [Design and analysis of an exactly divergence-free hybridized discontinuous Galerkin method for incompressible flows on meshes with quadrilateral cells](https://arxiv.org/abs/2306.05288v2). It says: “then discretely divergence-free functions are weakly divergence-free”

**Sources:**

- [Design and analysis of an exactly divergence-free hybridized discontinuous Galerkin method for incompressible flows on meshes with quadrilateral cells](https://arxiv.org/abs/2306.05288v2)
