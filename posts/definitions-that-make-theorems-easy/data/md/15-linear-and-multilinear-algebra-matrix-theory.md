### Axiomatic alternating multilinearity makes det(AB) = det(A)det(B) easy

**Remember:** Determinant is the unique alternating multilinear column form normalized at I, forcing det(AB) = det(A)det(B).

*True by definition.* Rank \#6. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 97H60. arXiv math.RA, math.HO. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** Over a commutative ring, the determinant of n × n matrices is the unique function with three properties. It is linear in each column, zero when two columns are equal, and one on the identity matrix.

**Problem.** Over a commutative ring, det(AB) = det(A)·det(B). A square matrix is invertible exactly when its determinant is invertible.

**How the definition helps.** Any function that is linear in each column and zero on equal columns is its value at the identity times det (our own). For fixed A, the function B ↦ det(AB) has both properties and value det(A) at I, so it equals det(A)·det(B) (our own). Then an inverse of A gives an inverse of det A (our own). Conversely, A⁻¹ = det(A)⁻¹ adj(A) when det A is a unit (our own).

**Wikipedia:** [Determinant](https://en.wikipedia.org/wiki/Determinant). It says: “The determinant can be also defined as the unique alternating multilinear form of the columns (or the rows) that takes the value 1 on the identity matrix.”

**Sources:**

- [S. Lang, Linear Algebra, 3rd ed., Springer (1987); Wikipedia cites the 2nd ed., Addison-Wesley (1971)](https://doi.org/10.1007/978-1-4757-1949-9)

### Defining matrix products as composition makes associativity automatic

**Remember:** Defining BA as the matrix of g ∘ f inherits associativity (AB)C = A(BC) straight from function composition.

*True by definition.* Rank \#146. MSC 15A30 (Algebraic systems of matrices), 15A04. arXiv math.RA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The matrix product is defined to represent composition of linear maps. If A is the matrix of a map f and B the matrix of g, then BA is the matrix of g after f. The row-by-column formula follows from this.

**Problem.** For matrices of matching sizes, (AB)C = A(BC). With distributivity, this makes the n × n matrices a ring with the identity matrix as unit.

**How the definition helps.** Composition of maps is associative, so (AB)C and A(BC) represent the same map. The identity map gives the unit, and linearity gives both distributive laws (our own).

**Wikipedia:** [Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication). It says: “This result also follows from the fact that matrices represent linear maps. Therefore, the associative property of matrices is simply a specific case of the associative property of function composition.”

**Sources:**

- [Cayley, A. (1858). A memoir on the theory of matrices. Philosophical Transactions of the Royal Society of London 148.](https://doi.org/10.1098/rstl.1858.0002)

### Diagonalizable forms turn matrix powers into scalar powers

**Remember:** Writing A = SDS⁻¹ cancels inner inverses on multiplication, reducing Aⁿ to SDⁿS⁻¹ instantly.

*True by definition.* Rank \#218. MSC 15A18 (Eigenvalues, singular values, and eigenvectors). arXiv math.RA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A square matrix A is diagonalizable if A = SDS⁻¹ for an invertible matrix S and a diagonal matrix D. In the basis of eigenvectors given by the columns of S, A only scales each coordinate.

**Problem.** If A = SDS⁻¹ with D diagonal and S invertible, then Aⁿ = SDⁿS⁻¹ for every integer n ≥ 0.

**How the definition helps.** In the product of n copies of SDS⁻¹, each inner S⁻¹S cancels, leaving SDⁿS⁻¹ (our own). The power Dⁿ just raises each diagonal entry to the nth power (our own).

**Paper or page:** [Powers of Diagonalizable Matrix](https://proofwiki.org/wiki/Powers_of_Diagonalizable_Matrix). It says: “Aⁿ = XDⁿX⁻¹”

**Sources:** none listed.

### Independent spanning sets yield bases inside any finite span

**Remember:** A basis is an independent spanning set, so pruning redundancies from any finite span always leaves one.

*True by definition.* Rank \#320. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A set of vectors is independent if no vector in it is a linear combination of the others. A basis is an independent set that spans the space.

**Problem.** If a finite spanning set contains an independent set, it contains a basis that extends that independent set.

**How the definition helps.** A vector outside the span of an independent set can join the set and keep it independent. So add vectors of the finite spanning set to the independent set one at a time while they lie outside the current span (our own). The process stops because the spanning set is finite. Then every spanning vector lies in the span, so the span is the whole space.

**Paper or page:** [Vector Space has Basis Between Linearly Independent Set and Finite Spanning Set](https://proofwiki.org/wiki/Vector_Space_has_Basis_Between_Linearly_Independent_Set_and_Finite_Spanning_Set). It says: “Then there is a basis B for G such that H ⊆ B ⊆ F.”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 2.30–2.32](https://linear.axler.net/LADR4e.pdf)

### The division-free adjugate proves Cayley–Hamilton over any commutative ring

**Remember:** The adjugate uses signed minors without division, so M·adj(M) = det(M)I applies to tI − A for Cayley–Hamilton.

*True by definition.* Rank \#453. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A24. arXiv math.RA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For an n × n matrix M over a commutative ring, with n ≥ 1, the adjugate adj(M) is the matrix of signed minors. Its (i, j) entry is (−1)ⁱ⁺ʲ times the determinant of M with row j and column i deleted. So its entries are polynomials in the entries of M, with no division.

**Problem.** Every square matrix A over a commutative ring satisfies its own characteristic polynomial p(t) = det(tI − A). That is, p(A) = 0.

**How the definition helps.** The identity M·adj(M) = det(M)·I holds over every commutative ring, because the adjugate uses no division. Over the polynomial ring, apply it to tI − A to get (tI − A)·adj(tI − A) = p(t)·I. Write adj(tI − A) as a polynomial in t with matrix coefficients and compare the coefficients of each power of t. Multiply the equation for tᵏ on the left by Aᵏ and add: the left side telescopes to 0 and the right side is p(A).

**Wikipedia:** [Cayley–Hamilton theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem), [Adjugate matrix](https://en.wikipedia.org/wiki/Adjugate_matrix). It says: “Being a consequence of just algebraic expression manipulation, these relations are valid for matrices with entries in any commutative ring (commutativity must be assumed for determinants to be defined in the first place).”

**Sources:**

- [Cayley, A. (1858). A memoir on the theory of matrices. Philosophical Transactions of the Royal Society of London 148.](https://doi.org/10.1098/rstl.1858.0002)

### Orthonormal bases reduce inner products to coordinate dot products

**Remember:** Pairwise perpendicular unit basis vectors satisfy ⟨eᵢ, eⱼ⟩ = δᵢⱼ, turning ⟨∑xᵢeᵢ, ∑yⱼeⱼ⟩ into ∑xᵢyᵢ.

*Rules out counterexamples.* Rank \#480. MSC 15A63 (Quadratic and bilinear forms, inner products). arXiv math.FA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An orthonormal basis is a basis of unit vectors that are pairwise perpendicular, so ⟨eᵢ,eⱼ⟩ is 1 when i = j and 0 otherwise.

**Problem.** In an orthonormal basis of a finite-dimensional real inner product space, the inner product equals the dot product of the coordinate lists.

**How the definition helps.** Expanding ⟨∑xᵢeᵢ, ∑yⱼeⱼ⟩ leaves ∑xᵢyᵢ, because perpendicularity kills mixed terms and unit length gives each matching term coefficient one (our own). Without unit length, the basis vector 2 of ℝ has coordinate 1 but squared length 4 (our own).

**Wikipedia:** [Orthonormal basis](https://en.wikipedia.org/wiki/Orthonormal_basis). It says: “Under these coordinates, the inner product becomes a dot product of vectors.”

**Paper or page:** [Dot Product of Orthonormal Basis Vectors](https://proofwiki.org/wiki/Dot_Product_of_Orthonormal_Basis_Vectors). It says: “eᵢ · eⱼ = δᵢⱼ”

**Sources:** none listed.

### Basis coordinate maps classify finite-dimensional spaces by dimension

**Remember:** An ordered n-basis maps V bijectively to Fⁿ by coordinates, so equal dimensions force isomorphism.

*True by definition.* Rank \#639. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The coordinate map of an ordered basis sends each vector to its list of coefficients in that basis. The list lies in Fⁿ, where F is the field of scalars and n is the number of basis vectors.

**Problem.** Two finite-dimensional vector spaces over the same field are isomorphic, meaning related by a linear map with a linear inverse, exactly when their dimensions agree.

**How the definition helps.** Each vector has exactly one list of coefficients, so a coordinate map is a linear bijection onto Fⁿ, with n the dimension. Equal dimensions give both spaces coordinate maps onto the same Fⁿ, so one coordinate map followed by the inverse of the other is an isomorphism (our own). Conversely, an isomorphism takes a basis to a basis of the same size.

**Paper or page:** [Same Dimensional Vector Spaces are Isomorphic](https://proofwiki.org/wiki/Same_Dimensional_Vector_Spaces_are_Isomorphic). It says: “That is, V and W are isomorphic.”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 3.70](https://linear.axler.net/LADR4e.pdf)

### Forbidding zero eigenvectors makes eigenvalues roots of det(λI − A)

**Remember:** Requiring eigenvectors to be nonzero makes T(v) = λv equivalent to singular λI − T, hence det(λI − A) = 0.

*Rules out counterexamples.* Rank \#836. MSC 15A18 (Eigenvalues, singular values, and eigenvectors). arXiv math.RA, math.SP. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An eigenvector of a linear map T is a nonzero vector v with T(v) = λv for some scalar λ, which is then an eigenvalue. So λ is an eigenvalue exactly when T − λI sends some nonzero vector to zero.

**Problem.** A scalar λ is an eigenvalue of a square matrix A if and only if det(A − λI) = 0. So an n × n matrix has at most n eigenvalues.

**How the definition helps.** Allowing v = 0 would make every scalar an eigenvalue, since A0 = λ0 (our own). A − λI has a nonzero kernel exactly when det(A − λI) = 0, a polynomial of degree n in λ with at most n roots (our own).

**Wikipedia:** [Eigenvalues and eigenvectors](https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors). It says: “Equation (2) has a nonzero solution v if and only if the determinant of the matrix (A − λI) is zero.”

**Sources:** none listed.

### Strict positivity makes inner-product length a true norm

**Remember:** Requiring ⟨x, x⟩ &gt; 0 for nonzero x guarantees √⟨x, x⟩ vanishes only at 0 and turns it into a norm.

*Rules out counterexamples.* Rank \#878. MSC 15A63 (Quadratic and bilinear forms, inner products). arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real inner product is a pairing that is symmetric, linear in each input, and strictly positive: ⟨x,x⟩ &gt; 0 for every nonzero x.

**Problem.** The length √⟨x,x⟩ from a real inner product is a norm. In particular, it vanishes only at zero.

**How the definition helps.** Strict positivity gives every nonzero vector positive length, and bilinearity gives ‖cx‖ = \|c\|‖x‖ (our own). Expanding ‖x + y‖² with the Cauchy–Schwarz inequality gives the triangle inequality (our own). Without strictness, the pairing x₁y₁ on ℝ² gives (0,1) length zero (our own).

**nLab:** [inner product space](https://ncatlab.org/nlab/show/inner+product+space). It says: “The inner product is positive definite if it is both positive and definite, in other words if ‖x‖² &gt; 0 whenever x ≠ 0.”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 6.7–6.18](https://linear.axler.net/LADR4e.pdf)

### Quadratic-form positivity makes sums of positive definite matrices stay positive

**Remember:** Defining positive definite by xᵀMx &gt; 0 for x ≠ 0 makes sums xᵀ(M + N)x &gt; 0 immediate without eigenvalues.

*True by definition.* Rank \#1124. MSC 15A63 (Quadratic and bilinear forms, inner products), 15A18. arXiv math.RA. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A real symmetric matrix M is positive definite when its quadratic form xᵀMx is positive at every nonzero vector x.

**Problem.** The sum of two real symmetric positive definite matrices of the same size is positive definite.

**How the definition helps.** At a nonzero x, xᵀ(M + N)x = xᵀMx + xᵀNx is a sum of two positive numbers. The eigenvalue test does not show this directly, because eigenvalues of a sum are not sums of eigenvalues. The spectral theorem shows the two tests agree (our own).

**Wikipedia:** [Definite matrix](https://en.wikipedia.org/wiki/Definite_matrix). It says: “If M and N are positive-definite, then the sum M + N is also positive-definite.”

**Sources:** none listed.

### Idempotent projections split any vector space into image plus kernel

**Remember:** A projection satisfies P² = P, splitting every vector uniquely as Pv + (v − Pv) in im(P) ⊕ ker(P).

*True by definition.* Rank \#2789. MSC 15A04 (Linear transformations, semilinear transformations). arXiv math.RA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A projection is a linear map P from a vector space to itself with P² = P, so applying it twice is the same as applying it once.

**Problem.** For a projection P, every vector is, in exactly one way, a vector in the image of P plus a vector in the kernel of P.

**How the definition helps.** Write v = Pv + (v − Pv); the first term is in the image, and P(v − Pv) = Pv − P²v = 0 (our own). A projection fixes each vector Pw in its image, because P(Pw) = Pw (our own). So a vector in both the image and the kernel is fixed by P and sent to zero, and it must be zero. Hence the decomposition is unique (our own).

**nLab:** [idempotent](https://ncatlab.org/nlab/show/idempotent). It says: “it is an endomorphism e : X → X of some object X that "squares to itself”

**Paper or page:** [Range of Idempotent is Kernel of Complementary Idempotent](https://proofwiki.org/wiki/Range_of_Idempotent_is_Kernel_of_Complementary_Idempotent). It says: “Rng A = ker(I − A)”

**Sources:** none listed.

### Defining exp(tA) by Y′ = AY makes linear ODE solutions immediate

**Remember:** Defining exp(tA) as the unique solution to Y′ = AY, Y(0) = I makes x(t) = exp(tA)v solve x′ = Ax at once.

*True by definition.* Rank \#2854. MSC 15A16 (Matrix exponential and similar functions of matrices). arXiv math.CA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a real square matrix A, exp(tA) is the unique matrix function Y(t) with Y′ = AY and Y(0) = I. It agrees with the series I + tA + t²A²/2 + ….

**Problem.** For each initial vector v, the solution of x′ = Ax with x(0) = v is x(t) = exp(tA)v.

**How the definition helps.** Multiplying Y′ = AY on the right by v shows that x(t) = Y(t)v satisfies x′ = Ax and x(0) = v. Uniqueness for linear differential equations makes it the solution. Differentiating the series term by term and applying uniqueness shows that the series gives the same matrix.

**Wikipedia:** [Matrix exponential](https://en.wikipedia.org/wiki/Matrix_exponential). It says: “matrix defined by the power series”

**Paper or page:** [Derivative of Matrix Exponential](https://proofwiki.org/wiki/Derivative_of_Matrix_Exponential). It says: “d/dt eᴬᵗ = A eᴬᵗ”

**Sources:** none listed.

### Defining operator norm as max unit stretch makes it submultiplicative

**Remember:** Defining ‖A‖ = max<sub>‖x‖=1</sub> ‖Ax‖ gives ‖ABx‖ ≤ ‖A‖‖Bx‖ ≤ ‖A‖‖B‖‖x‖, proving ‖AB‖ ≤ ‖A‖‖B‖ at once.

*True by definition.* Rank \#2912. MSC 15A60 (Norms of matrices, numerical range, applications of functional analysis to matrix theory). arXiv math.FA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The operator norm ‖A‖ of a matrix is its greatest stretch, the largest length of Ax over unit vectors x. So ‖Ay‖ ≤ ‖A‖‖y‖ for every vector y.

**Problem.** For compatible real matrices A and B of positive dimensions, their Euclidean operator norms satisfy ‖AB‖ ≤ ‖A‖‖B‖.

**How the definition helps.** For a unit vector x, ‖ABx‖ ≤ ‖A‖‖Bx‖ ≤ ‖A‖‖B‖, and taking the largest value over x gives the bound (our own).

**Paper or page:** [Supremum Operator Norm on Continuous Linear Transformation Space is Submultiplicative](https://proofwiki.org/wiki/Supremum_Operator_Norm_on_Continuous_Linear_Transformation_Space_is_Submultiplicative). It says: “‖A ∘ B‖ ≤ ‖A‖ · ‖B‖”

**Sources:** none listed.

### Defining rank as image dimension bounds product rank

**Remember:** Rank is the dimension of a matrix's output image, so composing maps can never increase rank.

*True by definition.* Rank \#3579. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The rank of a matrix is the dimension of its image, the space of all its outputs.

**Problem.** For matrices A and B over the same field with AB defined, rank(AB) ≤ min(rank(A), rank(B)).

**How the definition helps.** The image of AB is A applied to the image of B, and it lies inside the image of A, so its dimension is at most rank A (our own). It is also at most rank B, because a linear map cannot raise the dimension of a subspace (our own).

**Wikipedia:** [Rank (linear algebra)](https://en.wikipedia.org/wiki/Rank_%28linear_algebra%29). It says: “rank(AB) ≤ min(rank(A), rank(B)).”

**Sources:** none listed.

### Diagonal sums make rectangular products share the same trace

**Remember:** Trace sums diagonal entries, so tr(AB) = ∑ aᵢⱼbⱼᵢ = tr(BA) holds even for rectangular factors.

*True by definition.* Rank \#4229. MSC 15A15 (Determinants, permanents, traces, other special matrix functions). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The trace of a square matrix is the sum of its diagonal entries.

**Problem.** For a real m × n matrix A and an n × m matrix B, tr(AB) = tr(BA), even when m ≠ n.

**How the definition helps.** The ith diagonal entry of AB is the sum of aᵢⱼbⱼᵢ over j, so tr(AB) is the sum of aᵢⱼbⱼᵢ over all i and j (our own). In the same way, tr(BA) is the sum of bⱼᵢaᵢⱼ over the same pairs, so the two sums agree after commuting each pair of factors (our own calculation).

**Paper or page:** [Trace of Product of Matrices](https://proofwiki.org/wiki/Trace_of_Product_of_Matrices). It says: “tr(AB) = tr(BA)”

**Sources:** none listed.

### The Rayleigh quotient traps Hermitian eigenvalues between its extrema

**Remember:** The scale-invariant Rayleigh quotient x\*Mx/x\*x attains λ<sub>min</sub> and λ<sub>max</sub> on the unit sphere at eigenvectors.

*True by definition.* Rank \#4295. MSC 15A18 (Eigenvalues, singular values, and eigenvectors), 15A42. arXiv math.RA, math.SP. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a complex Hermitian (or real symmetric) matrix M and nonzero vector x, the Rayleigh quotient is R(M, x) = (x\*Mx)/(x\*x), invariant under nonzero scaling of x.

**Problem.** For any Hermitian matrix M, R(M, x) lies between its smallest eigenvalue λ<sub>min</sub> and largest eigenvalue λ<sub>max</sub>, attaining both bounds at the corresponding eigenvectors.

**How the definition helps.** Because R(M, x) is scale-invariant, its values equal x\*Mx on the compact unit sphere ‖x‖ = 1, where a continuous real function attains a maximum and minimum (our own). In an orthonormal eigenbasis x = ∑ cᵢvᵢ, R(M, x) = ∑ λᵢ\|cᵢ\|² / ∑ \|cᵢ\|² is a weighted average of the eigenvalues, immediately bounded by λ<sub>min</sub> and λ<sub>max</sub> (our own).

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “It can be shown that, for a given matrix, the Rayleigh quotient reaches its minimum value λ<sub>min</sub> (the smallest eigenvalue of M) when x is v<sub>min</sub> (the corresponding eigenvector). Similarly, R(M, x) ≤ λ<sub>max</sub>, and R(M, v<sub>max</sub>) = λ<sub>max</sub>.”

**Sources:**

- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2013)
- J. W. Strutt (Lord Rayleigh), The Theory of Sound (1877)

### Leading ones alone in their columns make reduced echelon form unique

**Remember:** Reduced row echelon form pins leading 1s alone in their columns, fixing one unique form per row space.

*Rules out counterexamples.* Rank \#5737. MSC 15A21 (Canonical forms, reductions, classification), 15A06. arXiv math.RA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A matrix is in reduced row echelon form if it meets three conditions. Its zero rows are at the bottom, and the first nonzero entry of each other row is a 1, called a leading 1. Each leading 1 lies to the right of the leading 1 in the row above, and is the only nonzero entry in its column.

**Problem.** Over a field, every matrix is row equivalent to exactly one reduced row echelon matrix. Two matrices of the same size are row equivalent exactly when their reduced forms agree.

**How the definition helps.** The extra conditions remove the freedom, allowed in plain echelon form, to scale a row or add a lower row to it (our own). Gaussian elimination gives existence (our own). Row operations preserve the row space, and the leading 1 columns are exactly where its nonzero vectors can have their first nonzero entry (our own). Each reduced row is fixed by its values in those columns (our own).

**Wikipedia:** [Row echelon form](https://en.wikipedia.org/wiki/Row_echelon_form). It says: “While a matrix may have several echelon forms, its reduced echelon form is unique.”

**Sources:** none listed.

### Defining transpose via dot products reverses product order immediately

**Remember:** Defining Aᵀ by (Ax)·y = x·(Aᵀy) moves A and B across in turn, making (AB)ᵀ = BᵀAᵀ a one-liner.

*True by definition.* Rank \#5809. MSC 15A24 (Matrix equations and identities), 15A63. arXiv math.RA. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** The transpose Aᵀ is the matrix that moves A across a dot product: (Ax) · y = x · (Aᵀy) for all compatible vectors x and y.

**Problem.** For real matrices A and B that can be multiplied, (AB)ᵀ = BᵀAᵀ.

**How the definition helps.** (ABx) · y = (Bx) · (Aᵀy) = x · (BᵀAᵀy), so BᵀAᵀ has the defining property of (AB)ᵀ (our own). Testing on coordinate vectors shows that this property fixes the matrix and gives the usual swapped entries (our own).

**nLab:** [adjoint operator](https://ncatlab.org/nlab/show/adjoint+operator). It says: “⟨T a, b⟩ = ⟨a, T∗ b⟩”

**Paper or page:** [Transpose of Matrix Product](https://proofwiki.org/wiki/Transpose_of_Matrix_Product). It says: “(AB)ᵀ = BᵀAᵀ”

**Sources:** none listed.

### Gershgorin discs trap every eigenvalue without solving a polynomial

**Remember:** Discs centered at aᵢᵢ with off-diagonal row-sum radius Rᵢ trap every eigenvalue and certify diagonal dominance.

*True by definition.* Rank \#5874. MSC 15A18 (Eigenvalues, singular values, and eigenvectors), 15A42, 93D09. arXiv math.RA, math.NA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a complex n × n matrix A, the ith Gershgorin disc D(aᵢᵢ, Rᵢ) is the closed complex disc centered at aᵢᵢ with radius Rᵢ = ∑<sub>j≠i</sub> \|aᵢⱼ\|, the sum of off-diagonal moduli in row i.

**Problem.** Every eigenvalue of A lies in at least one Gershgorin disc. In particular, every strictly diagonally dominant matrix (\|aᵢᵢ\| &gt; Rᵢ for all i) is invertible.

**How the definition helps.** Take an eigenvector x for λ and pick index i maximizing \|xᵢ\| &gt; 0; dividing (λ − aᵢᵢ)xᵢ = ∑<sub>j≠i</sub> aᵢⱼxⱼ by xᵢ gives \|λ − aᵢᵢ\| ≤ ∑<sub>j≠i</sub> \|aᵢⱼ\| \|xⱼ/xᵢ\| ≤ Rᵢ in two lines (our own). Strict diagonal dominance excludes 0 from every disc, ruling out eigenvalue 0 (our own).

**Wikipedia:** [Gershgorin circle theorem](https://en.wikipedia.org/wiki/Gershgorin_circle_theorem). It says: “Let D(aᵢᵢ, Rᵢ) ⊆ ℂ be a closed disc centered at aᵢᵢ with radius Rᵢ. Such a disc is called a Gershgorin disc. Theorem. Every eigenvalue of A lies within at least one of the Gershgorin discs D(aᵢᵢ, Rᵢ).”

**Sources:**

- S. Gershgorin, Über die Abgrenzung der Eigenwerte einer Matrix, Izv. Akad. Nauk SSSR (1931)
- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2013)

### Positive diagonal entries make reduced QR factorization unique

**Remember:** Requiring R's diagonal to be positive in A = QR fixes the sign of every orthonormal column uniquely.

*Rules out counterexamples.* Rank \#5945. MSC 15A23 (Factorization of matrices). arXiv math.NA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A reduced QR factorization writes A = QR, where Q has perpendicular unit columns and R is square with zeros below its diagonal. For a real A with independent columns, require R to have positive diagonal entries.

**Problem.** A real matrix with independent columns has exactly one reduced QR factorization with positive diagonal entries in R.

**How the definition helps.** Positive diagonals remove the sign choices, which otherwise allow I = I·I = (−I)(−I). If QR = US are two such factorizations, SR⁻¹ is orthogonal and upper triangular, hence diagonal with entries ±1, and positivity makes them 1. Gram–Schmidt gives existence (our own proof).

**Wikipedia:** [QR decomposition](https://en.wikipedia.org/wiki/QR_decomposition). It says: “we require that the diagonal elements of R₁ are positive then R₁ and Q₁ are unique”

**Paper or page:** [On the Column and Row Ranks of a Matrix](https://arxiv.org/abs/2112.06638v1). It says: “Q is m × n with orthonormal columns and R is an n × n upper triangular matrix”

**Sources:** none listed.

### Defining span as an intersection makes minimality automatic

**Remember:** The span of S is the intersection of all subspaces containing S, making it the smallest one instantly.

*True by definition.* Rank \#7321. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The span of S is the intersection of all subspaces that contain S.

**Problem.** The span of S is the smallest subspace containing S.

**How the definition helps.** An intersection of subspaces is a subspace, it contains S, and it lies inside each subspace that contains S, so it is the smallest one. Its elements are the finite linear combinations of S, since those form a subspace containing S and lie in every such subspace (our own).

**Paper or page:** [Intersection of Set of Submodules containing Subset is Smallest Submodule](https://proofwiki.org/wiki/Intersection_of_Set_of_Submodules_containing_Subset_is_Smallest_Submodule). It says: “Then the intersection ⋂T is the smallest submodule of M containing S.”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 2.6](https://linear.axler.net/LADR4e.pdf)

### LU decomposition turns repeated linear solves into triangular sweeps

**Remember:** Factoring A = LU into lower and upper triangular matrices turns Ax = b into two trivial back-substitutions.

*True by definition.* Rank \#7394. MSC 15A23 (Factorization of matrices), 15A06. arXiv math.NA, math.RA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An LU decomposition writes a square matrix A as L·U, where L is lower triangular and U is upper triangular (with a row permutation matrix P when pivoting is needed, PA = LU).

**Problem.** Once A = LU is computed, solving Ax = b for any right-hand side b reduces to two triangular systems Ly = b and Ux = y, and det(A) is the product of the diagonal entries of L and U.

**How the definition helps.** Substituting A = LU into Ax = b splits the solve into Ly = b (forward substitution) and Ux = y (back substitution), requiring no further elimination (our own). Because triangular determinants multiply along diagonals, det(A) = det(L)det(U) is immediate (our own). The algebraic work sits in Gaussian elimination constructing L and U (our own).

**Wikipedia:** [LU decomposition](https://en.wikipedia.org/wiki/LU_decomposition). It says: “In numerical analysis and linear algebra, lower–upper (LU) decomposition or factorization factors a matrix as the product of a lower triangular matrix and an upper triangular matrix. LU decomposition can be viewed as the matrix form of Gaussian elimination.”

**Sources:**

- G. H. Golub and C. F. Van Loan, Matrix Computations, 4th ed. (2013)
- T. Banachiewicz, Méthode de résolution numérique des équations linéaires, Bull. Internat. Acad. Polon. Sci. (1938)

### Matrix similarity as change of basis preserves eigenspace dimensions

**Remember:** Similar matrices B = S⁻¹AS represent one operator in two bases, so S maps each eigenspace bijectively.

*True by definition.* Rank \#9592. MSC 15A18 (Eigenvalues, singular values, and eigenvectors). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two matrices are similar if they are the matrices of one linear map in two bases. Algebraically, B = S⁻¹AS for an invertible matrix S.

**Problem.** Similar matrices have the same eigenvalues and the same eigenspace dimension for each eigenvalue.

**How the definition helps.** Eigenvalues and eigenspaces belong to the map, not to the basis, so both matrices see the same ones (our own). Coordinates in either basis give each eigenspace the same dimension, and B = S⁻¹AS is the change-of-basis formula (our own).

**Wikipedia:** [Change of basis](https://en.wikipedia.org/wiki/Change_of_basis). It says: “two matrices are similar if and only if they represent the same endomorphism on two different bases.”

**Sources:** none listed.

### The signed-volume definition gives cross products a reflection sign

**Remember:** Defining (u × v) · w = det(u, v, w) makes orthogonal maps act on cross products by (Qu) × (Qv) = det(Q) Q(u × v).

*True by definition.* Rank \#9659. MSC 15A72 (Vector and tensor algebra, theory of invariants), 15A15. arXiv math.RA. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** In oriented Euclidean three-space, the cross product u × v is the vector whose dot product with each w is the signed volume det(u,v,w). The determinant is taken in a positively oriented orthonormal basis.

**Problem.** For every orthogonal map Q, (Qu) × (Qv) = det(Q) Q(u × v). In particular, reflections add a minus sign to the ordinary vector transformation rule.

**How the definition helps.** Testing against Qw gives ((Qu) × (Qv)) · Qw = det(Qu,Qv,Qw) = det(Q) det(u,v,w) (our own). Since Q preserves dot products, det(Q) Q(u × v) · Qw has the same value, and Qw ranges over all vectors (our own).

**nLab:** [pseudovector representation](https://ncatlab.org/nlab/show/pseudovector+representation). It says: “the tensor product of representations of the vector representation V with the pseudoscalar representation”

**Wikipedia:** [Cross product](https://en.wikipedia.org/wiki/Cross_product). It says: “is changed into its opposite by an odd permutation of the basis vectors.”

**Sources:** none listed.

### Expressing Frobenius norm by trace makes orthogonal invariance automatic

**Remember:** Writing ‖A‖<sub>F</sub>² = tr(AᵀA) makes orthogonal invariance ‖QA‖<sub>F</sub>² = tr(AᵀQᵀQA) = tr(AᵀA) immediate.

*True by definition.* Rank \#10235. MSC 15A60 (Norms of matrices, numerical range, applications of functional analysis to matrix theory). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The squared Frobenius norm of a real matrix A is tr(AᵀA), the sum of the diagonal entries of AᵀA. It equals the sum of the squares of all entries of A.

**Problem.** Multiplying a real matrix on either side by an orthogonal matrix of matching size leaves its Frobenius norm unchanged.

**How the definition helps.** For orthogonal Q, (QA)ᵀ(QA) = AᵀQᵀQA = AᵀA (our own). For AQ, cycling the trace gives tr(QᵀAᵀAQ) = tr(AᵀAQQᵀ) = tr(AᵀA) (our own).

**Wikipedia:** [Matrix norm](https://en.wikipedia.org/wiki/Matrix_norm). It says: “This property follows from the cyclic nature of the trace”

**Sources:** none listed.

### Unique zero decomposition makes direct-sum projections well-defined

**Remember:** A subspace sum is direct if 0 splits only as 0 + ⋯ + 0, giving every vector unique summand components.

*Rules out counterexamples.* Rank \#11133. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A decomposition of a vector in a sum of finitely many subspaces writes it as a sum of one vector from each subspace. The sum is direct if the only decomposition of zero uses the zero vector from every subspace.

**Problem.** In a finite direct sum, each vector has a unique component in each subspace. Keeping just that component gives a linear map called a projection.

**How the definition helps.** Two decompositions of one vector differ by a decomposition of zero, which is all zeros, so the components are unique. Adding or scaling decompositions adds or scales components, so each projection is linear. Pairwise zero intersections are not enough (our own). In the plane, the two axes and the diagonal meet pairwise only at zero, yet (1, 1) has two decompositions (our own).

**nLab:** [internal direct sum](https://ncatlab.org/nlab/show/internal+direct+sum). It says: “there is a unique I-tuple (nᵢ ∈ Nᵢ)”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 1.41–1.46](https://linear.axler.net/LADR4e.pdf)

### Affine subspaces capture translated linear solution sets

**Remember:** An affine subspace is a translate p + U of a linear subspace, matching every consistent system's solutions.

*Makes the theorem clean to state or prove.* Rank \#12343. MSC 15A06 (Linear equations (linear algebraic aspects)). arXiv math.RA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An affine subspace is a translate p + U of a linear subspace U, the set of all p + u with u in U. Unlike U, it need not contain the origin.

**Problem.** The solution set of a consistent linear system Ax = b is an affine subspace.

**How the definition helps.** If p is one solution, x solves Ax = b exactly when x − p is in the kernel, so the solution set is p plus the kernel (our own). For example, the line x + y = 1 translates the line x + y = 0 and misses the origin (our own).

**nLab:** [affine space](https://ncatlab.org/nlab/show/affine+space). It says: “An affine space or affine linear space is a vector space that has forgotten its origin.”

**Sources:** none listed.

### Determinantal rank proves transposition preserves matrix rank

**Remember:** Determinantal rank is the largest nonzero minor's size, unchanged by transposing every submatrix.

*True by definition.* Rank \#12603. MSC 15A03 (Vector spaces, linear dependence, rank, lineability). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The determinantal rank of a matrix over a field is the largest size of a square submatrix with nonzero determinant, or zero if there is none.

**Problem.** A matrix and its transpose have the same rank. In particular, its row space and its column space have the same dimension.

**How the definition helps.** The square submatrices of the transpose are the transposes of those of the original, with the same determinants, so the largest size stays the same (our own). The work is in the theorem that this size equals the column rank, the dimension of the column span (our own).

**Wikipedia:** [Rank (linear algebra)](https://en.wikipedia.org/wiki/Rank_%28linear_algebra%29). It says: “The rank of A is the largest order of any non-zero minor in A.”

**Paper or page:** [Column Rank of Matrix equals Row Rank](https://proofwiki.org/wiki/Column_Rank_of_Matrix_equals_Row_Rank). It says: “The column rank of A is equal to the row rank of A.”

**Sources:**

- [William P. Wardlaw, Row Rank Equals Column Rank, Mathematics Magazine 78 (2005), 316–318.](https://doi.org/10.1080/0025570X.2005.11953349)

### Complex numbers as 2 × 2 matrices make absolute values multiply

**Remember:** Embedding a + ib as the real matrix \[\[a, −b\], \[b, a\]\] turns \|zw\|² = \|z\|²\|w\|² into det(AB) = det(A)det(B).

*True by definition.* Rank \#12945. MSC 15A30 (Algebraic systems of matrices), 15A15. arXiv math.RA, math.CV. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The matrix of a complex number a + ib is the real matrix with rows (a, −b) and (b, a). Define \|a + ib\| as the square root of the determinant of this matrix, which is a² + b² (our own).

**Problem.** For any complex z and w, \|zw\| = \|z\|\|w\|.

**How the definition helps.** Multiplying the matrices of z and w gives the matrix of zw. So the product rule det(AB) = det(A)det(B) gives \|zw\|² = \|z\|²\|w\|², and taking nonnegative square roots gives the identity.

**Wikipedia:** [Complex number](https://en.wikipedia.org/wiki/Complex_number). It says: “This isomorphism associates the square of the absolute value of a complex number with the determinant of the corresponding matrix, and the conjugate of a complex number with the transpose of the matrix.”

**Sources:** none listed.

### Self-adjointness makes distinct eigenspaces automatically orthogonal

**Remember:** Moving self-adjoint A across the dot product gives λ(x·y) = μ(x·y), forcing x·y = 0 whenever λ ≠ μ.

*True by definition.* Rank \#153. MSC 15B57 (Hermitian, skew-Hermitian, and related matrices), 15A18. arXiv math.RA. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A real square matrix A is self-adjoint if it moves across the dot product: (Ax) · y = x · (Ay) for all vectors x and y.

**Problem.** Eigenvectors of a self-adjoint real matrix for distinct eigenvalues have dot product zero. A real square matrix is self-adjoint exactly when it is symmetric (our own).

**How the definition helps.** For eigenvectors x and y with eigenvalues λ and μ, moving A across gives λ(x · y) = μ(x · y), so x · y = 0 when λ ≠ μ (our own). Since (Ax) · y = x · (Aᵀy), this condition is the same as Aᵀ = A (our own).

**Paper or page:** [Eigenvectors of Symmetric Matrix are Orthogonal](https://proofwiki.org/wiki/Eigenvectors_of_Symmetric_Matrix_are_Orthogonal). It says: “Then v₁ and v₂ are orthogonal with respect to ⟨·, ·⟩.”

**Sources:** none listed.

### Normal matrices are the exact class diagonalized by unitary bases

**Remember:** A complex matrix satisfies A\*A = AA\* precisely when it is unitarily diagonalizable by the spectral theorem.

*Makes the theorem clean to state or prove.* Rank \#237. MSC 15B57 (Hermitian, skew-Hermitian, and related matrices), 15A20. arXiv math.RA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A complex square matrix A is normal when it commutes with its conjugate transpose: A\*A = AA\*.

**Problem.** The spectral theorem: a complex square matrix has an orthonormal basis of eigenvectors if and only if it is normal.

**How the definition helps.** Normality is necessary because a diagonal matrix commutes with its conjugate transpose, and a unitary change of basis keeps that property. It is sufficient because the Schur decomposition makes A unitarily similar to an upper triangular matrix, and a normal upper triangular matrix is diagonal.

**Wikipedia:** [Normal matrix](https://en.wikipedia.org/wiki/Normal_matrix). It says: “The concept of normality is important because normal matrices are precisely those to which the spectral theorem applies:”

**Sources:** none listed.

### Defining orthogonal matrices by distance preservation makes O(n) a group

**Remember:** An orthogonal matrix preserves Euclidean distances, so products and inverses immediately stay orthogonal.

*True by definition.* Rank \#4365. MSC 15B10 (Orthogonal matrices). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthogonal matrix is a real square matrix whose linear map preserves all distances.

**Problem.** The product of two orthogonal matrices of the same size is orthogonal. The inverse of each orthogonal matrix is orthogonal.

**How the definition helps.** A composite of two distance-preserving maps preserves distances at each step (our own). A distance-preserving square matrix is injective, hence invertible, and its inverse also preserves distances (our own). Recovering dot products from lengths shows that this agrees with the column test (our own).

**nLab:** [orthogonal group](https://ncatlab.org/nlab/show/orthogonal+group). It says: “This is isomorphic to the group of n × n orthogonal matrices.”

**Paper or page:** [Inverse of Orthogonal Matrix is Orthogonal](https://proofwiki.org/wiki/Inverse_of_Orthogonal_Matrix_is_Orthogonal). It says: “Then its inverse A⁻¹ is also orthogonal.”

**Sources:** none listed.

### Row sums of 1 force every stochastic matrix to have spectral radius 1

**Remember:** A nonnegative matrix with row sums 1 satisfies P·1 = 1 and ‖P‖<sub>∞</sub> = 1, pinning its spectral radius at 1.

*True by definition.* Rank \#4444. MSC 15B51 (Stochastic matrices), 15A18. arXiv math.PR, math.RA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A right stochastic matrix is a square nonnegative real matrix P whose every row sums to 1, equivalently P ≥ 0 and P·1 = 1 where 1 is the all-ones column vector.

**Problem.** Every stochastic matrix P has eigenvalue 1, every eigenvalue λ satisfies \|λ\| ≤ 1 (so ρ(P) = 1), and products of stochastic matrices remain stochastic.

**How the definition helps.** The defining equation P·1 = 1 directly exhibits 1 as an eigenvector for eigenvalue 1 and makes P′P″1 = P′1 = 1 immediate (our own). By Gershgorin discs (or the ℓ<sub>∞</sub> operator norm ‖P‖<sub>∞</sub> = max<sub>i</sub> ∑<sub>j</sub> Pᵢⱼ = 1), every eigenvalue has \|λ\| ≤ 1, fixing the spectral radius at 1 (our own).

**Wikipedia:** [Stochastic matrix](https://en.wikipedia.org/wiki/Stochastic_matrix). It says: “Additionally, every right stochastic matrix has an "obvious" column eigenvector associated to the eigenvalue 1: the vector 1 used above, whose coordinates are all equal to 1. It can be shown that the spectral radius of any stochastic matrix is one.”

**Sources:**

- A. Berman and R. J. Plemmons, Nonnegative Matrices in the Mathematical Sciences (1994)
- E. Seneta, Non-negative Matrices and Markov Chains, 2nd ed. (2006)

### Ordered-basis columns count \|GL<sub>n</sub>(𝔽<sub>q</sub>)\| = ∏(qⁿ − qᵏ) in one step

**Remember:** Viewing invertible matrices over 𝔽<sub>q</sub> as ordered bases counts \|GL<sub>n</sub>(𝔽<sub>q</sub>)\| = ∏<sub>k=0</sub><sup>n−1</sup>(qⁿ − qᵏ) column by column.

*True by definition.* Rank \#4525. MSC 15B33 (Matrices over special rings (quaternions, finite fields, etc.)), 15A03, 20G40. arXiv math.RA, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The general linear group GL<sub>n</sub>(𝔽<sub>q</sub>) over the finite field 𝔽<sub>q</sub> is the group of invertible n × n matrices over 𝔽<sub>q</sub> — equivalently, ordered n-tuples of linearly independent column vectors (ordered bases) in 𝔽<sub>q</sub>ⁿ.

**Problem.** The finite group GL<sub>n</sub>(𝔽<sub>q</sub>) has exact order ∏<sub>k=0</sub><sup>n−1</sup> (qⁿ − qᵏ) = (qⁿ − 1)(qⁿ − q)⋯(qⁿ − q<sup>n−1</sup>).

**How the definition helps.** With invertible matrices defined as ordered bases, the first column can be any of the qⁿ − 1 nonzero vectors, and after choosing k independent columns their span has exact size qᵏ, leaving qⁿ − qᵏ independent choices for column k + 1 (our own). Multiplying the choices gives the exact group order immediately without computing a single determinant (our own).

**Wikipedia:** [General linear group](https://en.wikipedia.org/wiki/General_linear_group). It says: “This can be shown by counting the possible columns of the matrix: the first column can be anything but the zero vector; the second column can be anything but the multiples of the first column; and in general, the kth column can be any vector not in the linear span of the first k−1 columns.”

**Sources:**

- M. Artin, Algebra, 2nd ed. (2011)
- L. C. Grove, Classical Groups and Geometric Algebra (2002)

### Defining Aᵀ = −A makes every odd-order skew-symmetric matrix singular

**Remember:** Imposing Aᵀ = −A gives det A = (−1)ⁿ det A, forcing odd-order skew-symmetric matrices to be singular in one line.

*True by definition.* Rank \#6475. MSC 15B57 (Hermitian, skew-Hermitian, and related matrices), 15A15. arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A square matrix A over a field of characteristic ≠ 2 is skew-symmetric (antisymmetric) if its transpose equals its negative: Aᵀ = −A.

**Problem.** Every skew-symmetric matrix of odd order n has determinant zero and is therefore singular (Jacobi's theorem), and its nonzero eigenvalues over ℝ come in purely imaginary conjugate pairs.

**How the definition helps.** Taking determinants of Aᵀ = −A uses det(Aᵀ) = det(A) and multilinearity of det on n rows to give det(A) = (−1)ⁿ det(A) immediately (our own). When n is odd, det(A) = −det(A) forces det(A) = 0 in one line whenever 2 ≠ 0 (our own).

**Wikipedia:** [Skew-symmetric matrix](https://en.wikipedia.org/wiki/Skew-symmetric_matrix). It says: “In particular, if n is odd, and since the underlying field is not of characteristic 2, the determinant vanishes. Hence, all odd dimension skew symmetric matrices are singular as their determinants are always zero.”

**Sources:**

- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2012)
- G. Strang, Introduction to Linear Algebra, 5th ed. (2016)

### Universal tensor products make bilinear algebra basis-free and automatic

**Remember:** V ⊗ W factors every bilinear map on V × W through a unique linear map, making uniqueness and symmetries instant.

*True by definition.* Rank \#20. MSC 15A69 (Multilinear algebra, tensor calculus). arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A tensor product of V and W is a space T with a bilinear map b: V × W → T that is universal. Universal means that every bilinear map f out of V × W equals g ∘ b for exactly one linear map g.

**Problem.** The tensor product is unique up to a unique compatible isomorphism, independent of basis. Also V ⊗ W ≅ W ⊗ V, and over ℝ we have ℝ ⊗ ℝ ≅ ℝ.

**How the definition helps.** Universality gives compatible maps between any two tensor products in both directions, and uniqueness makes both composites identities. Swapping the inputs gives maps between V ⊗ W and W ⊗ V whose composites are identities in the same way. Over ℝ, multiplication ℝ ⊗ ℝ → ℝ has inverse r ↦ r ⊗ 1, because a ⊗ b = ab ⊗ 1 (arguments our own).

**Wikipedia:** [Tensor product](https://en.wikipedia.org/wiki/Tensor_product). It says: “A consequence of this approach is that every property of the tensor product can be deduced from the universal property, and that, in practice, one may forget the method that has been used to prove its existence.”

**Sources:** none listed.

### Singular value decomposition diagonalizes any matrix in unitary bases

**Remember:** Writing A = UDV\* with U, V unitary and D ≥ 0 diagonal exposes rank, norms, and adjoint symmetry at once.

*True by definition.* Rank \#91. MSC 15A18 (Eigenvalues, singular values, and eigenvectors). arXiv math.RA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A singular value decomposition of a matrix A is A = UDV\*, with U and V unitary and D rectangular diagonal with nonnegative entries. The singular values of A are the diagonal entries of D. Here \* is the conjugate transpose, also called the adjoint.

**Problem.** A matrix and its adjoint have the same singular values, counting repeats and using the smaller matrix dimension for the list length.

**How the definition helps.** Taking the adjoint of A = UDV\* gives A\* = VDᵀU\*, a singular value decomposition with the two unitary matrices swapped (our own). The transpose Dᵀ has the same diagonal entries as D, so the singular values agree (our own).

**nLab:** [adjoint operator](https://ncatlab.org/nlab/show/adjoint+operator). It says: “given by passage to the complex conjugate transpose matrix”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 7.75](https://linear.axler.net/LADR4e.pdf)

### Viewing V as an F\[x\]-module yields rational canonical form

**Remember:** Letting x act as T turns V into an F\[x\]-module, so the PID structure theorem yields companion blocks at once.

*True by definition.* Rank \#391. MSC 15A21 (Canonical forms, reductions, classification). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Make the space an F\[x\]-module by letting x act as the operator T. For a monic polynomial f of degree d, multiplication by x is a linear map on F\[x\]/(f). The companion matrix of f is the matrix of this map in the basis 1, x, …, xᵈ⁻¹.

**Problem.** Every linear operator on a finite-dimensional space over a field has a rational canonical form over that field. Its blocks are companions of nonconstant monic polynomials, each dividing the next.

**How the definition helps.** The polynomial action turns the search for a good basis into a decomposition of the module. The structure theorem over F\[x\] splits it into cyclic pieces F\[x\]/(fᵢ) with each fᵢ dividing the next, and no free piece occurs because F\[x\] has infinite dimension over F (our own). The power bases of the pieces give the companion blocks.

**Wikipedia:** [Frobenius normal form](https://en.wikipedia.org/wiki/Frobenius_normal_form). It says: “Apply the structure theorem for finitely generated modules over a principal ideal domain to V, viewing it as an F\[X\]-module.”

**Sources:** none listed.

### Determinants on the top exterior line multiply across block triangles

**Remember:** Defining det(A) as the scalar action of ∧ⁿA on the top exterior line makes det(AB) and block triangles instant.

*True by definition.* Rank \#572. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A75. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The top exterior power of an n-dimensional space V is the line spanned by the wedge of any basis. The determinant of a linear map on V is the scalar by which the map multiplies this line.

**Problem.** If a linear map A on V preserves a subspace W, then det A is its determinant on W times its determinant on V/W. In matrix terms, the determinant of a block triangular matrix is the product of the determinants of its diagonal blocks.

**How the definition helps.** Take a basis of W followed by lifts of a basis of V/W. Applying A multiplies the wedge of the W-part by the determinant on W. The W-components of the images of the lifts then vanish against that full wedge of W. What remains is the wedge of the quotient images, scaled by the determinant on V/W (our own).

**nLab:** [determinant line](https://ncatlab.org/nlab/show/determinant+line). It says: “its determinant line is the 1-dimensional vector space”

**Sources:** none listed.

### Schur complements factor block determinants and test block positivity

**Remember:** Eliminating block A gives Schur complement M/A = D − CA⁻¹B, making det(M) = det(A)det(M/A) immediate.

*True by definition.* Rank \#762. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A23, 45F05. arXiv math.RA, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a block matrix M = \[\[A, B\], \[C, D\]\] with invertible square block A, the Schur complement of A in M is M/A = D − CA⁻¹B, the lower-right block left after block Gaussian elimination.

**Problem.** When A is invertible, det(M) = det(A)·det(M/A). For Hermitian M with A positive definite, M is positive (semi)definite if and only if M/A is positive (semi)definite.

**How the definition helps.** Block elimination factors M into \[\[I, 0\], \[CA⁻¹, I\]\] · \[\[A, 0\], \[0, M/A\]\] · \[\[I, A⁻¹B\], \[0, I\]\], whose outer triangular factors have determinant 1, giving det(M) = det(A)det(M/A) immediately (our own). When M is Hermitian, this is a congruence by an invertible matrix, preserving positive (semi)definiteness (our own).

**Wikipedia:** [Schur complement](https://en.wikipedia.org/wiki/Schur_complement). It says: “The Schur complement arises when performing a block Gaussian elimination on the matrix M. When A, respectively D, is invertible, the determinant of M is also clearly seen to be given by det(M) = det(A)det(D − CA⁻¹B).”

**Sources:**

- I. Schur, Über Potenzreihen, die im Innern des Einheitskreises beschränkt sind, J. Reine Angew. Math. 147 (1917)
- F. Zhang, The Schur Complement and Its Applications, Springer (2005)

### Universal quotient maps factor every linear map killing a subspace

**Remember:** Quotient Q: V → V/M kills M universally, so any linear map T killing M factors uniquely as L ∘ Q.

*True by definition.* Rank \#1546. MSC 15A04 (Linear transformations, semilinear transformations). arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A quotient of V by a subspace M is a linear map Q from V with Q(M) = 0 that has the quotient property. The quotient property says that each linear T from V with T(M) = 0 equals L ∘ Q for exactly one linear L.

**Problem.** Let V/M be the space of classes v + M of vectors differing by elements of M. The map that sends v to its class v + M is a quotient of V by M.

**How the definition helps.** T is constant on each class v + M, so sending the class of v to T(v) is well defined (our own). The rule is linear because classes inherit the operations from V, and unique because every class has a representative (our own).

**Paper or page:** [Condition for Mapping from Quotient Vector Space to be Well-Defined](https://proofwiki.org/wiki/Condition_for_Mapping_from_Quotient_Vector_Space_to_be_Well-Defined). It says: “M ⊆ ker T”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 3.99–3.107](https://linear.axler.net/LADR4e.pdf)

### The minimal polynomial as ideal generator divides every annihilator

**Remember:** Defining m<sub>T</sub> as the monic generator of {p ∈ F\[x\] : p(T) = 0} makes p(T) = 0 imply m<sub>T</sub> \| p automatically.

*True by definition.* Rank \#1611. MSC 15A21 (Canonical forms, reductions, classification), 15A18. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a linear map T on a finite-dimensional space over a field, the polynomials p with p(T) = 0 form an ideal. The minimal polynomial is its monic generator, so this ideal is exactly the set of its multiples.

**Problem.** If p(T) = 0, the minimal polynomial of T divides p. In particular, it divides the characteristic polynomial.

**How the definition helps.** By the definition, every polynomial that kills T is a multiple of the generator. Cayley–Hamilton puts the characteristic polynomial in that ideal. Polynomial division shows that the generator is also the monic polynomial of least degree that kills T (our own).

**Wikipedia:** [Minimal polynomial (linear algebra)](https://en.wikipedia.org/wiki/Minimal_polynomial_%28linear_algebra%29). It says: “The minimal polynomial is thus defined to be the monic polynomial that generates I<sub>T</sub>.”

**Sources:** none listed.

### Smith normal form diagonalizes PID matrices into divisible factors

**Remember:** Unimodular row and column moves reduce any PID matrix to diag(d₁ \| d₂ \| …), classifying modules cleanly.

*True by definition.* Rank \#1656. MSC 15A21 (Canonical forms, reductions, classification), 20K25. arXiv math.GR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Present an abelian group by finitely many generators and integer relations among them. Its relation matrix has one row for each relation, listing the coefficients of the generators. A matrix is in Smith normal form if it is diagonal with entries d₁, d₂, … ≥ 0, each dividing the next.

**Problem.** Every finitely generated abelian group is a finite direct sum of infinite cyclic groups and finite cyclic groups. The finite orders can be chosen so that each divides the next.

**How the definition helps.** In Smith normal form, each relation says that dᵢ times one generator is zero, so the group is a direct sum of cyclic groups ℤ/dᵢ (our own explanation). A zero entry gives ℤ, as does a generator that no relation touches, and an entry dᵢ = 1 gives a trivial summand, which drops out. The Smith theorem brings any integer relation matrix to this form by invertible row and column operations, which only change the generators and the relations. The remaining work is to find a finite presentation of the group.

**Paper or page:** [Theorem 7.1. (Smith normal form)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then we can select a pair of new bases for M and N such that T has only diagonal entries”

**Sources:**

- [H. J. S. Smith, On systems of linear indeterminate equations and congruences (1861)](https://doi.org/10.1098/rstl.1861.0016)

### Preserving initial spans gives Schur's unitary triangularization

**Remember:** Upper triangularity means preserving every initial span, which Gram–Schmidt preserves to make the basis unitary.

*True by definition.* Rank \#1714. MSC 15A23 (Factorization of matrices). arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A matrix is upper triangular in a basis exactly when it maps the span of the first k basis vectors into itself, for every k.

**Problem.** Every complex square matrix is upper triangular in some orthonormal basis.

**How the definition helps.** Gram–Schmidt turns a basis into an orthonormal one with the same initial spans, so triangularity survives (our own). Ordinary triangularization over ℂ supplies the first basis, because every complex characteristic polynomial splits (our own).

**Wikipedia:** [Schur decomposition](https://en.wikipedia.org/wiki/Schur_decomposition). It says: “unitarily similar to an upper triangular matrix”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 6.32 and 6.37–6.38](https://linear.axler.net/LADR4e.pdf)

### Maximal definite subspace dimensions prove Sylvester's law of inertia

**Remember:** Defining inertia indices as max dimensions of definite subspaces makes diagonal sign counts basis-free.

*True by definition.* Rank \#1779. MSC 15A63 (Quadratic and bilinear forms, inner products). arXiv math.RA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The positive index of a real quadratic form q is the largest dimension of a subspace on which q is positive definite. The negative index of q is the positive index of −q. These indices use no basis.

**Problem.** In every basis that diagonalizes q, the numbers of positive and of negative diagonal entries are the same. This is Sylvester's law of inertia.

**How the definition helps.** In a diagonal basis, the p positive directions span a positive definite subspace. Any larger subspace meets the span of the other directions in a nonzero vector, where q ≤ 0, so it is not positive definite. The same argument for −q gives the negative count (our own).

**Wikipedia:** [Sylvester's law of inertia](https://en.wikipedia.org/wiki/Sylvester%27s_law_of_inertia). It says: “These dimensions are the positive and negative indices of inertia of q.”

**Sources:** none listed.

### Polar decomposition separates every matrix into rotation and stretch

**Remember:** Factoring A = UP (unitary U, PSD stretch P = (A\*A)¹/²) generalizes z = re<sup>iθ</sup> and retracts GLₙ(ℂ) to U(n).

*True by definition.* Rank \#1842. MSC 15A23 (Factorization of matrices), 15B10, 74A05. arXiv math.RA, physics.class-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A polar decomposition of a square complex (or real) matrix A is a factorization A = UP, where U is unitary (orthogonal) and P is positive semidefinite Hermitian (symmetric), uniquely forced to be P = (A\*A)¹/².

**Problem.** Every square matrix has a polar decomposition, unique whenever A is invertible. Consequently, U is a nearest unitary matrix to A in Frobenius norm, and GLₙ(ℂ) deformation-retracts onto U(n).

**How the definition helps.** From SVD A = WΣV\*, setting U = WV\* and P = VΣV\* yields A = UP immediately, and P² = A\*A pins down P uniquely as the positive semidefinite square root (our own). For invertible A, scaling P's eigenvalues continuously to 1 along (1−t)P + tI gives a smooth retraction of GLₙ(ℂ) onto U(n) (our own).

**Wikipedia:** [Polar decomposition](https://en.wikipedia.org/wiki/Polar_decomposition). It says: “The polar decomposition of a square real or complex matrix A is a factorization of the form A = UP, where U is a unitary matrix, and P is a positive semi-definite Hermitian matrix. The polar decomposition of a square matrix A always exists. If A is invertible, the decomposition is unique, and the factor P will be positive-definite.”

**Sources:**

- L. Autonne, Sur les groupes linéaires, réels et orthogonaux, Bull. Soc. Math. France 30 (1902)
- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2013)

### Defining the double-dual embedding by evaluation makes it natural

**Remember:** Sending v to (φ ↦ φ(v)) embeds V into V\*\* without a basis, automatically commuting with every linear map.

*True by definition.* Rank \#2159. MSC 15A03 (Vector spaces, linear dependence, rank, lineability), 15A04. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The evaluation map of a vector space V sends v to the functional φ ↦ φ(v) on the dual space V\*, using no basis. The transpose f\* of a linear map f sends a functional ψ to ψ ∘ f, and the double transpose is (f\*)\*.

**Problem.** For every linear map f: V → W, applying f and then evaluation equals applying evaluation and then the double transpose of f. For finite-dimensional V, evaluation is an isomorphism onto the double dual of V.

**How the definition helps.** Both routes send v to the functional ψ ↦ ψ(f(v)) on W\*, so they agree (our own). In finite dimensions, a nonzero vector has a nonzero coordinate functional, so evaluation is injective, and equal dimensions give surjectivity (our own).

**nLab:** [dual vector space](https://ncatlab.org/nlab/show/dual+vector+space). It says: “There is a natural transformation from V to its double dual:”

**Sources:** none listed.

### Jordan chains let block counts be read from kernel dimensions

**Remember:** A Jordan chain steps down via A − λI to 0, so dim ker(A − λI)ᵏ directly counts blocks of every size.

*True by definition.* Rank \#2229. MSC 15A21 (Canonical forms, reductions, classification), 15A18. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Jordan chain of length ℓ for an eigenvalue λ of A is a list of ℓ nonzero vectors. The matrix A − λI sends each vector of the list to the one before it, and sends the first vector to zero. In a Jordan basis each chain spans one block.

**Problem.** When the characteristic polynomial splits, the increase in kernel dimension from power j − 1 to j counts the λ-blocks of size at least j. These counts for all eigenvalues and all positive j determine the Jordan form up to block order.

**How the definition helps.** On the block of a chain of length ℓ, the kernel of (A − λI)ʲ is spanned by the first min(j, ℓ) chain vectors (our own). So each λ-chain of length at least j adds exactly one dimension when the power rises from j − 1 to j (our own). Blocks for other eigenvalues add nothing, because A − λI is invertible on them (our own). Subtracting consecutive counts gives the number of blocks of each exact size, and the Jordan basis theorem supplies the chains (our own).

**Wikipedia:** [Jordan normal form](https://en.wikipedia.org/wiki/Jordan_normal_form). It says: “The number of Jordan blocks corresponding to λᵢ of size at least j is dim ker(A − λᵢI)ʲ − dim ker(A − λᵢI)ʲ⁻¹.”

**Sources:** none listed.

### Singular values as distances to lower-rank matrices are 1-Lipschitz

**Remember:** Defining σₖ(A) as operator distance to rank &lt; k turns \|σₖ(A) − σₖ(B)\| ≤ ‖A − B‖ into triangle inequality.

*True by definition.* Rank \#2554. MSC 15A18 (Eigenvalues, singular values, and eigenvectors), 15A42, 15A60. arXiv math.NA, math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Define the kth singular value σₖ(A) as the operator-norm distance from A to the set of matrices of rank less than k. The operator norm is the largest factor by which a matrix stretches a unit vector.

**Problem.** For real or complex m × n matrices A and B, \|σₖ(A) − σₖ(B)\| ≤ ‖A − B‖ in operator norm whenever 1 ≤ k ≤ min(m,n).

**How the definition helps.** By the triangle inequality, the distance to a fixed nonempty set changes by at most the distance between the two points (our own). The Eckart–Young–Mirsky theorem shows that this distance equals the usual kth singular value.

**Paper or page:** [Generalizing the SVD of a matrix under non-standard inner product and its applications to linear ill-posed problems](https://arxiv.org/abs/2312.10403). It says: “‖A − Âₖ‖₂ = σ̂ₖ₊₁.”

**Sources:**

- [L. Mirsky, Symmetric gauge functions and unitarily invariant norms (1960)](https://doi.org/10.1093/qmath/11.1.50)

### Contraction on V ⊗ V\* defines trace without choosing a basis

**Remember:** Identifying End(V) with V ⊗ V\* defines trace by contraction w ⊗ λ ↦ λ(w), making basis invariance immediate.

*True by definition.* Rank \#3175. MSC 15A69 (Multilinear algebra, tensor calculus). arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a finite-dimensional space V, identify w ⊗ λ in V ⊗ V∗ with the linear map v ↦ λ(v)w. The contraction trace is the linear map that sends each w ⊗ λ to λ(w). So it is defined before any basis is chosen (our own).

**Problem.** For a linear map from V to itself, the sum of its matrix diagonal entries equals its contraction trace in every basis.

**How the definition helps.** In a basis, the tensor of A is the sum of Aeᵢ ⊗ eᵢ∗ (our own). Its contraction trace is the sum of eᵢ∗(Aeᵢ), the diagonal entries (our own).

**nLab:** [tensor contraction](https://ncatlab.org/nlab/show/tensor+contraction). It says: “The simplest case is the trace of a (1,1)-tensor”

**Paper or page:** [Trace in Terms of Dual Basis](https://proofwiki.org/wiki/Trace_in_Terms_of_Dual_Basis). It says: “tr f = ∑ᵢ₌₁ⁿ eᵢ∗(f(eᵢ))”

**Sources:** none listed.

### Geometric pseudoinverse gives the shortest least-squares solution

**Remember:** Projecting b onto A's range then taking the preimage orthogonal to ker A makes A⁺b the shortest least-squares fit.

*True by definition.* Rank \#3232. MSC 15A10 (Applications of generalized inverses), 15A09. arXiv math.NA, math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The pseudoinverse A⁺ of a real or complex matrix A acts on a vector b in two steps. First it projects b orthogonally onto the range of A. Then it takes the unique preimage of that projection that is perpendicular to the kernel of A.

**Problem.** For every vector b, the vector A⁺b minimizes ‖Ax − b‖. Among all minimizers, it is the unique one of least length.

**How the definition helps.** By Pythagoras, the minimizers of ‖Ax − b‖ are the preimages of the projection, which are A⁺b plus kernel vectors. Since A⁺b is perpendicular to the kernel, Pythagoras again makes it the unique shortest (our own).

**Wikipedia:** [Moore–Penrose inverse](https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse). It says: “to compute a "best fit" (least squares) approximate solution to a system of linear equations that lacks an exact solution”

**Sources:**

- [Roger Penrose, On best approximate solutions of linear matrix equations (1956)](https://doi.org/10.1017/S0305004100030929)

### Tensoring linear maps makes the Kronecker mixed-product rule immediate

**Remember:** Defining A ⊗ B as the matrix of v ⊗ w ↦ Av ⊗ Bw makes (A ⊗ B)(C ⊗ D) = AC ⊗ BD just composition.

*True by definition.* Rank \#3809. MSC 15A69 (Multilinear algebra, tensor calculus). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kronecker product A ⊗ B is the matrix, in the tensor product bases, of the map sending v ⊗ w to Av ⊗ Bw. So each factor acts on its own slot. The usual array replaces each entry of A by that entry times B.

**Problem.** For matrices of compatible sizes, (A ⊗ B)(C ⊗ D) = (AC) ⊗ (BD).

**How the definition helps.** Both sides send v ⊗ w to ACv ⊗ BDw, and these tensors span the input space, so the maps agree (our own). The work is to check that the map definition gives the usual block array (our own).

**Wikipedia:** [Kronecker product](https://en.wikipedia.org/wiki/Kronecker_product). It says: “(A⊗B)(C⊗D) = (AC)⊗(BD).”

**Sources:** none listed.

### Imposing v ∧ v = 0 gives the right exterior powers even in char 2

**Remember:** Quotienting T(V) by all v ⊗ v (not skew-symmetry) builds alternating exterior powers over every field.

*Rules out counterexamples.* Rank \#3894. MSC 15A75 (Exterior algebra, Grassmann algebras), 15A03. arXiv math.RA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The exterior algebra of V is its tensor algebra modulo the ideal generated by v ⊗ v for every v in V. So every vector squares to zero, which in characteristic 2 is stronger than asking that wedges anticommute. The k-th exterior power of V is the part of degree k.

**Problem.** For a vector space V of dimension n over any field, the k-th exterior power has dimension equal to the binomial coefficient n choose k. So the whole exterior algebra has dimension 2ⁿ and the top power is one-dimensional.

**How the definition helps.** With v ∧ v = 0, the increasing wedges of k basis vectors form a basis, which gives n choose k (our own). Summing over k gives 2ⁿ, and only one subset uses all n indices. In characteristic 2, antisymmetry alone lets a line generate a polynomial algebra in one variable, which is infinite-dimensional (our own).

**nLab:** [exterior algebra](https://ncatlab.org/nlab/show/exterior+algebra). It says: “If we can divide by 2, then the relations … imply …, while the converse holds in any characteristic.”

**Sources:** none listed.

### Power-growth spectral radius is submultiplicative for commuting matrices

**Remember:** Defining ρ(A) = lim ‖Aᵏ‖¹/ᵏ makes ρ(AB) ≤ ρ(A)ρ(B) immediate when AB = BA because (AB)ᵏ = AᵏBᵏ.

*True by definition.* Rank \#5226. MSC 15A18 (Eigenvalues, singular values, and eigenvectors), 15A42. arXiv math.RA, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The spectral radius of a square complex matrix A is the growth rate of its powers, ρ(A) = limₖ→∞ ‖Aᵏ‖¹/ᵏ in any induced matrix norm.

**Problem.** If two complex square matrices A and B commute, then ρ(AB) ≤ ρ(A)ρ(B).

**How the definition helps.** Because AB = BA, (AB)ᵏ = AᵏBᵏ, so ‖(AB)ᵏ‖ ≤ ‖Aᵏ‖ ‖Bᵏ‖; take kth roots and let k grow (our own). Gelfand's formula shows that this limit is the largest absolute value of an eigenvalue. Without commuting, two nilpotent 2 × 2 matrices can have a product with spectral radius 1 (our own).

**Paper or page:** [Gelfand's Spectral Radius Formula/Bounded Linear Operator](https://proofwiki.org/wiki/Gelfand's_Spectral_Radius_Formula/Bounded_Linear_Operator). It says: “\|σ(T)\| = lim<sub>n → ∞</sub> (‖Tⁿ‖<sub>B(X)</sub>)<sup>1/n</sup>”

**Sources:** none listed.

### Subspace compression makes Cauchy eigenvalue interlacing immediate

**Remember:** Compressing symmetric A to subspace W restricts Courant–Fischer to subspaces inside W, interlacing eigenvalues.

*True by definition.* Rank \#5303. MSC 15A42 (Inequalities involving eigenvalues and eigenvectors), 15A18. arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The compression of a real symmetric matrix A to a subspace W sends x in W to the orthogonal projection of Ax onto W. It is the symmetric operator on W with the same quadratic form xᵀAx as A (our own).

**Problem.** List the eigenvalues of A and its compression in increasing order, counting repeats. If their sizes are n and m, compressed eigenvalue k lies between original eigenvalues k and k + n − m.

**How the definition helps.** By the min–max theorem, each eigenvalue is an extreme value of the quadratic form over a family of subspaces (our own). The compression has the same quadratic form, so its min–max tests use only the subspaces that lie in W (our own). A minimum over fewer k-dimensional subspaces is larger, so compressed eigenvalue k is at least eigenvalue k of A (our own). A maximum over fewer subspaces of dimension m − k + 1 is smaller, so it is at most eigenvalue k + n − m (our own).

**Wikipedia:** [Min-max theorem](https://en.wikipedia.org/wiki/Min-max_theorem). It says: “When n − m = 1, we have αⱼ ≤ βⱼ ≤ αⱼ₊₁”

**Sources:**

- [Suk-Geun Hwang, Cauchy’s Interlace Theorem for Eigenvalues of Hermitian Matrices (2004)](https://doi.org/10.1080/00029890.2004.11920060)

### The Loewner order turns PSD cones into matrix inequalities

**Remember:** Ordering Hermitian matrices by A ≼ B iff B − A ≥ 0 makes congruence preserve order and inversion reverse it.

*True by definition.* Rank \#5380. MSC 15A45 (Miscellaneous inequalities involving matrices), 15B48. arXiv math.RA, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For Hermitian matrices A and B of the same size, the Loewner partial order writes A ≼ B (or B ≽ A) when B − A is positive semidefinite.

**Problem.** Loewner order is preserved by congruence (A ≼ B implies X\*AX ≼ X\*BX) and reversed by inversion on positive definite matrices (0 ≺ A ≼ B implies B⁻¹ ≼ A⁻¹).

**How the definition helps.** Because x\*(X\*(B − A)X)x = (Xx)\*(B − A)(Xx) ≥ 0, congruence preserves the cone in one line (our own). For 0 ≺ A ≼ B, conjugating by A⁻¹/² reduces the inequality to I ≼ A⁻¹/²BA⁻¹/², whose inverse is bounded by I via eigenvalues, and conjugating back gives B⁻¹ ≼ A⁻¹ (our own).

**Wikipedia:** [Loewner order](https://en.wikipedia.org/wiki/Loewner_order). It says: “In mathematics, Loewner order is the partial order defined by the convex cone of positive semi-definite matrices. This order is usually employed to generalize the definitions of monotone and concave/convex scalar functions to monotone and concave/convex Hermitian valued functions.”

**Sources:**

- K. Löwner, Über monotone Matrixfunktionen, Math. Z. 38 (1934)
- R. Bhatia, Matrix Analysis, Springer (1997)

### Majorization characterizes doubly stochastic averages and Hermitian diagonals

**Remember:** Partial-sum dominance x ≺ y holds iff x = Dy for doubly stochastic D, tying Hermitian diagonals to eigenvalues.

*True by definition.* Rank \#5453. MSC 15A42 (Inequalities involving eigenvalues and eigenvectors), 15A45. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For real vectors x, y ∈ ℝⁿ sorted decreasingly as x↓, y↓, we say y majorizes x (written x ≺ y) when ∑<sub>i=1</sub><sup>k</sup> xᵢ↓ ≤ ∑<sub>i=1</sub><sup>k</sup> yᵢ↓ for all k &lt; n and ∑<sub>i=1</sub><sup>n</sup> xᵢ = ∑<sub>i=1</sub><sup>n</sup> yᵢ.

**Problem.** We have x ≺ y if and only if x = Dy for some doubly stochastic matrix D (Hardy–Littlewood–Pólya). Consequently, the diagonal entries of any Hermitian matrix are majorized by its eigenvalues (Schur–Horn theorem).

**How the definition helps.** Writing Hermitian A = UΛU\* gives diagonal entry aᵢᵢ = ∑ⱼ \|Uᵢⱼ\|²λⱼ, where Dᵢⱼ = \|Uᵢⱼ\|² is doubly stochastic because U is unitary, so diag(A) = Dλ immediately yields diag(A) ≺ λ (our own). Birkhoff's theorem and Karamata's inequality connect doubly stochasticity directly to the partial-sum inequalities (our own).

**Wikipedia:** [Majorization](https://en.wikipedia.org/wiki/Majorization). It says: “For x, y ∈ ℝⁿ, we have x ≺ y if and only if x is in the convex hull of all vectors obtained by permuting the coordinates of y. This is equivalent to saying that x = Dy for some doubly stochastic matrix D.”

**Sources:**

- G. H. Hardy, J. E. Littlewood, and G. Pólya, Inequalities, 2nd ed., Cambridge Univ. Press (1952)
- A. W. Marshall, I. Olkin, and B. C. Arnold, Inequalities: Theory of Majorization and Its Applications, 2nd ed. (2011)

### Compound matrices as exterior powers turn Cauchy–Binet into functoriality

**Remember:** The rth compound matrix represents ∧ʳA in wedge bases, turning Cauchy–Binet into ∧ʳ(AB) = (∧ʳA)(∧ʳB).

*True by definition.* Rank \#5527. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A75. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The map ∧ʳA applies A to each factor of a wedge of r vectors. The rth compound matrix of A is the matrix of ∧ʳA in the bases of wedges of basis vectors with increasing indices. Its entries are the r × r minors of A.

**Problem.** For matrices A and B that can be multiplied, each r × r minor of AB is a sum over the r-element index sets K. Each term is the minor of A with columns K times the minor of B with rows K.

**How the definition helps.** Applying B and then A to each factor gives ∧ʳ(AB) = (∧ʳA)(∧ʳB). Reading off one entry of this matrix product gives the stated sum of products of minors (argument our own).

**Wikipedia:** [Compound matrix](https://en.wikipedia.org/wiki/Compound_matrix). It says: “It is closely related to, and is a strengthening of, the Cauchy–Binet formula.”

**Paper or page:** [Cauchy-Binet Formula](https://proofwiki.org/wiki/Cauchy-Binet_Formula). It says: “Let A be an m × n matrix. Let B be an n × m matrix.”

**Sources:** none listed.

### Pulling functionals back reveals the kernel of the dual map

**Remember:** Defining dual map T\*(f) = f ∘ T makes f ∈ ker(T\*) identical to f vanishing on im(T), the annihilator.

*True by definition.* Rank \#6726. MSC 15A04 (Linear transformations, semilinear transformations). arXiv math.RA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual map of T sends a functional f on the target, a linear map to the scalars, to the composite f ∘ T.

**Problem.** For a linear map T between finite-dimensional spaces, the kernel of its dual map is the annihilator of its image. The annihilator of a subspace is the set of functionals that vanish on it.

**How the definition helps.** The composite f ∘ T is zero exactly when f vanishes at every output of T, that is, on the image of T. The transpose matrix gives the same result in coordinates (our own).

**Paper or page:** [Kernel of Transpose of Linear Transformation is Annihilator of Image](https://proofwiki.org/wiki/Kernel_of_Transpose_of_Linear_Transformation_is_Annihilator_of_Image). It says: “is the annihilator of the image of u”

**Sources:**

- [Sheldon Axler, Linear Algebra Done Right, 4th ed., 3.118 and 3.128–3.132](https://linear.axler.net/LADR4e.pdf)

### Trace as det′(I) makes Jacobi's determinant derivative immediate

**Remember:** Defining tr(X) as the derivative of det(I + tX) at t = 0 makes d/dt det(A(t)) = det(A)tr(A⁻¹A′) direct.

*True by definition.* Rank \#6802. MSC 15A15 (Determinants, permanents, traces, other special matrix functions). arXiv math.RA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Define the trace of a square matrix X as the derivative of det(I + tX) at t = 0. This is the first-order change of the determinant at the identity.

**Problem.** For a differentiable path A(t) of invertible real matrices, (det A)′ = det A · tr(A⁻¹A′).

**How the definition helps.** Write det A(t + h) = det A(t) · det(A(t)⁻¹A(t + h)), where A(t)⁻¹A(t + h) = I + hA(t)⁻¹A′(t) + o(h) (our own). By the definition, the second factor has derivative tr(A⁻¹A′) at h = 0. In the permutation expansion, the linear term of det(I + tX) is the diagonal sum, so this is the usual trace (our own).

**Wikipedia:** [Jacobi's formula](https://en.wikipedia.org/wiki/Jacobi%27s_formula). It says: “the differential of det, evaluated at the identity matrix, is equal to the trace.”

**Sources:** none listed.

### Free commutative symmetric algebras produce monomial bases cleanly

**Remember:** Symmetric algebra S(V) is the universal free commutative algebra on V, matching polynomials in any basis.

*True by definition.* Rank \#7669. MSC 15A78 (Other algebras built from modules). arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The symmetric algebra of V is the free commutative unital algebra on V. This means every linear map from V to a commutative unital algebra extends uniquely to a unital algebra map. The k-th symmetric power of V is its part of total degree k.

**Problem.** For n ≥ 1 basis vectors and k ≥ 0, their degree k monomials form a basis of the kth symmetric power. Its dimension is the binomial coefficient (n + k − 1 choose k).

**How the definition helps.** Polynomials in the basis vectors have the same extension property, by substitution, so the symmetric algebra is that polynomial ring (our own). The degree-k monomials then form a basis of the k-th power, and there are (n + k − 1 choose k) of them.

**nLab:** [symmetric algebra](https://ncatlab.org/nlab/show/symmetric+algebra). It says: “of a vector space is the free commutative algebra over V.”

**Wikipedia:** [Symmetric algebra](https://en.wikipedia.org/wiki/Symmetric_algebra). It says: “This binomial coefficient is the number of n-variable monomials of degree k.”

**Paper or page:** [Lemma 10.13.1.](https://stacks.math.columbia.edu/tag/00DN). It says: “If M is a free R-module, so is each symmetric and exterior power.”

**Sources:** none listed.

### Frobenius companion matrices solve the inverse characteristic polynomial problem

**Remember:** Placing −c<sub>i</sub> in the last column with a 1-subdiagonal builds a matrix with characteristic and minimal polynomial p.

*True by definition.* Rank \#7754. MSC 15A29 (Inverse problems in linear algebra), 15A18. arXiv math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a monic polynomial p(x) = xⁿ + c<sub>n−1</sub>x<sup>n−1</sup> + ⋯ + c<sub>0</sub> over any field F, the Frobenius companion matrix C(p) puts 1s on the subdiagonal, −c<sub>0</sub>, …, −c<sub>n−1</sub> down the last column, and 0s elsewhere. Equivalently, it is the matrix of multiplication by x on the quotient space F\[x\]/(p(x)) in the power basis 1, x, …, x<sup>n−1</sup>.

**Problem.** For every monic degree-n polynomial p(x) over any field F, there exists an n × n matrix over F whose characteristic polynomial and minimal polynomial both equal p(x). In particular, any multiset of n elements of F can be realized as the spectrum of a matrix.

**How the definition helps.** In the quotient F\[x\]/(p(x)), the cyclic vector 1 generates 1, x, …, x<sup>n−1</sup> as a basis, so a polynomial f(x) annihilates multiplication by x if and only if p(x) divides f(x) (our own). That immediately fixes the minimal polynomial as p(x), and since its degree already equals the matrix size n, the characteristic polynomial must be p(x) too (our own).

**Wikipedia:** [Companion matrix](https://en.wikipedia.org/wiki/Companion_matrix). It says: “C(p) is defined from the coefficients of p(x), while the characteristic polynomial as well as the minimal polynomial of C(p) are equal to p(x).”

**Sources:**

- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2012)
- K. Hoffman and R. Kunze, Linear Algebra, 2nd ed. (1971)

### Alternating rows factor the Vandermonde determinant into differences

**Remember:** Vandermonde's determinant vanishes whenever xᵢ = xⱼ, forcing divisibility by ∏<sub>i&lt;j</sub>(xⱼ − xᵢ) on the nose.

*True by definition.* Rank \#8261. MSC 15A15 (Determinants, permanents, traces, other special matrix functions). arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Vandermonde determinant of x₁, …, xₙ is the determinant of the n × n matrix whose ith row is 1, xᵢ, xᵢ², …, xᵢⁿ⁻¹.

**Problem.** The Vandermonde determinant is the product of xⱼ − xᵢ over all pairs i &lt; j.

**How the definition helps.** The determinant is a polynomial in the xᵢ, and setting xᵢ = xⱼ makes two rows equal, so each xⱼ − xᵢ divides it (our own). The product of these factors already has its total degree n(n − 1)/2 (our own). The diagonal term x₂x₃²⋯xₙⁿ⁻¹ has coefficient one on both sides, which fixes the constant (our own).

**nLab:** [Vandermonde determinant](https://ncatlab.org/nlab/show/Vandermonde+determinant). It says: “since each of those values makes two rows equal (hence with zero determinant).”

**Sources:** none listed.

### CRT polynomial projectors split any space into generalized eigenspaces

**Remember:** Chinese remainder polynomials eᵢ(A) give commuting idempotents summing to I that project onto each primary block.

*True by definition.* Rank \#8340. MSC 15A20 (Diagonalization, Jordan forms), 15A18. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Factor the minimal polynomial of A into coprime powers (t − λᵢ)<sup>mᵢ</sup> with distinct λᵢ. The Chinese remainder theorem gives a polynomial eᵢ that is 1 modulo the ith power and 0 modulo every other power. The ith projector is Pᵢ = eᵢ(A).

**Problem.** The projectors sum to the identity, each satisfies Pᵢ² = Pᵢ, and PᵢPⱼ = 0 when i ≠ j. The range of Pᵢ is the generalized eigenspace for λᵢ, the kernel of (A − λᵢI) to the power mᵢ.

**How the definition helps.** The identities ∑eᵢ = 1, eᵢ² = eᵢ and eᵢeⱼ = 0 hold modulo every power, hence modulo the minimal polynomial, so they hold at A (our own). (A − λᵢI)<sup>mᵢ</sup> kills the range of Pᵢ, because (t − λᵢ)<sup>mᵢ</sup> eᵢ is a multiple of the minimal polynomial. Pᵢ fixes that kernel, because eᵢ − 1 is divisible by (t − λᵢ)<sup>mᵢ</sup>.

**Paper or page:** [Interplay between the Chinese Remainder Theorem and the Lagrange Interpolation Formula](https://arxiv.org/abs/2408.07360). It says: “Let R be a commutative, unital ring. Suppose that A₁, …, Aₙ are pairwise coprime ideals in R”

**Sources:** none listed.

### Viewing Sylvester's equation as a linear map ties solvability to spectra

**Remember:** Operator X ↦ AX + XB has eigenvalues λᵢ(A) + μⱼ(B), so AX + XB = C solves uniquely iff A and −B share none.

*True by definition.* Rank \#8419. MSC 15A24 (Matrix equations and identities), 15A69. arXiv math.RA, math.OC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Sylvester equation for complex square matrices A (n × n) and B (m × m) is AX + XB = C, viewed as the linear Sylvester operator S(X) = AX + XB on n × m matrices (equivalently (I ⊗ A + Bᵀ ⊗ I)vec(X) = vec(C)).

**Problem.** The equation AX + XB = C has a unique matrix solution X for every C if and only if A and −B have no common eigenvalue.

**How the definition helps.** Putting A and B in Schur upper-triangular form makes S upper triangular in the standard matrix basis with diagonal entries λᵢ(A) + μⱼ(B) (our own). Hence S is invertible precisely when λᵢ(A) + μⱼ(B) ≠ 0 for all i, j, meaning A and −B have disjoint spectra (our own).

**Wikipedia:** [Sylvester equation](https://en.wikipedia.org/wiki/Sylvester_equation). It says: “A Sylvester equation has a unique solution for X exactly when there are no common eigenvalues of A and −B.”

**Sources:**

- J. J. Sylvester, Sur l'équation en matrices px = xq, C. R. Acad. Sci. Paris 99 (1884)
- R. Bhatia and P. Rosenthal, How and why to solve the operator equation AX − XB = Y, Bull. LMS 29 (1997)

### The numerical range forms a compact convex enclosure of the spectrum

**Remember:** The field of values W(A) = {x\*Ax : ‖x‖ = 1} traps all eigenvalues and is always convex by Toeplitz–Hausdorff.

*True by definition.* Rank \#8500. MSC 15A60 (Norms of matrices, numerical range, applications of functional analysis to matrix theory), 15A18. arXiv math.FA, math.RA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The numerical range (or field of values) of a complex n × n matrix A is the set W(A) = {x\*Ax : x ∈ ℂⁿ, ‖x‖ = 1} of all unit-vector Rayleigh quotients.

**Problem.** For every complex matrix A, W(A) is a compact convex subset of ℂ containing every eigenvalue of A, and equals the convex hull of the eigenvalues whenever A is normal.

**How the definition helps.** Plugging in a unit eigenvector x immediately puts its eigenvalue λ = x\*Ax inside W(A), and compactness follows from continuity on the unit sphere (our own). Convexity (the Toeplitz–Hausdorff theorem) reduces to the 2 × 2 restriction onto span{u, v}, whose numerical range is a filled ellipse (our own).

**Wikipedia:** [Numerical range](https://en.wikipedia.org/wiki/Numerical_range). It says: “The numerical range or field of values of a complex n × n matrix A is the set W(A) = {⟨x, Ax⟩ \| x ∈ ℂⁿ, ‖x‖₂ = 1}. (Hausdorff–Toeplitz theorem) The numerical range is convex and compact. W(A) contains all the eigenvalues of A.”

**Sources:**

- O. Toeplitz, Das algebraische Analogon zu einem Satze von Fejér, Math. Z. 2 (1918)
- F. Hausdorff, Der Wertvorrat einer Bilinearform, Math. Z. 3 (1919)

### Perpendicular heights make Hadamard's determinant bound immediate

**Remember:** Viewing \|det A\| as the product of column heights onto prior complements bounds each height by ‖aⱼ‖.

*True by definition.* Rank \#8572. MSC 15A45 (Miscellaneous inequalities involving matrices), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The absolute determinant of a real square matrix is the volume of the slanted box (parallelepiped) spanned by its columns. This volume is the product of heights: the first column's length, then each column's distance from the span of the earlier columns.

**Problem.** The absolute determinant is at most the product of the column lengths. If no column is zero, equality holds exactly when the columns are pairwise perpendicular.

**How the definition helps.** Each height is the length of a column's part perpendicular to the earlier columns, so by Pythagoras it is at most the column's length (our own). For nonzero columns, equality needs every column perpendicular to all earlier ones (our own). The work is to match this volume with the usual determinant, for example by Gram–Schmidt (our own).

**Paper or page:** [Exterior powers and pointwise creation operators](https://arxiv.org/abs/2004.11993). It says: “\|det(A)\| ≤ ∏ⱼ₌₁ⁿ (∑ᵢ₌₁ⁿ \|aᵢⱼ\|²)¹⁄²”

**Sources:** none listed.

### Complementary oriented wedges reveal the sign of the squared Hodge star

**Remember:** Hodge star sends each orthonormal k-wedge to its oriented complement, fixing ⋆⋆ = (−1)<sup>k(n−k)</sup> immediately.

*True by definition.* Rank \#9093. MSC 15A75 (Exterior algebra, Grassmann algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a positive orthonormal basis of an oriented Euclidean space of dimension n. The Hodge star is the linear map that sends a wedge of k basis vectors to the wedge of the others, up to sign. The sign is chosen so that the wedge followed by its image is the unit volume element.

**Problem.** On the kth exterior power, applying the Hodge star twice multiplies by −1 if k and n − k are both odd. Otherwise it gives the identity.

**How the definition helps.** Applying the star twice returns the same k vectors, with the sign of moving the block of k vectors past the block of n − k vectors (our own). That move has k(n − k) crossings, each giving −1, so the sign is −1 exactly when k and n − k are both odd (our own).

**Wikipedia:** [Exterior algebra](https://en.wikipedia.org/wiki/Exterior_algebra). It says: “scalar multiple of the identity”

**Sources:**

- [Sergei Winitzki, Linear Algebra via Exterior Products, version 1.3 (2020), §5.4.3](https://raw.githubusercontent.com/winitzki/linear-algebra-book/master/linalg.pdf)

### Defining κ(A) = ‖A‖‖A⁻¹‖ makes condition numbers submultiplicative

**Remember:** With κ(A) = ‖A‖‖A⁻¹‖ in an induced norm, submultiplicativity yields κ(AB) ≤ κ(A)κ(B) in one line.

*True by definition.* Rank \#9889. MSC 15A12 (Conditioning of matrices), 65F35. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an invertible matrix A and an induced matrix norm, which is submultiplicative, the condition number is κ(A) = ‖A‖ ‖A⁻¹‖.

**Problem.** For invertible matrices A and B of the same size, κ(AB) ≤ κ(A)κ(B).

**How the definition helps.** Submultiplicativity gives ‖AB‖ ≤ ‖A‖ ‖B‖ and ‖(AB)⁻¹‖ = ‖B⁻¹A⁻¹‖ ≤ ‖B⁻¹‖ ‖A⁻¹‖, and multiplying gives the inequality (our own). This product also equals the worst ratio of relative error in x to relative error in b.

**Wikipedia:** [Condition number](https://en.wikipedia.org/wiki/Condition_number). It says: “The condition number is defined more precisely to be the maximum ratio of the relative error in x to the relative error in b.”

**Sources:** none listed.

### LDLᵀ pivots turn leading minor signs into a positivity test

**Remember:** Factoring symmetric A = LDLᵀ equates D's pivots to ratios of leading principal minors for Sylvester's test.

*Rules out counterexamples.* Rank \#9958. MSC 15A23 (Factorization of matrices). arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An LDLᵀ factorization of a real symmetric matrix A is A = LDLᵀ, with D diagonal and L lower triangular with ones on its diagonal. The pivots of A are the diagonal entries of D.

**Problem.** A real symmetric matrix is positive definite exactly when every leading principal minor is positive. These minors are the determinants of its upper left square blocks.

**How the definition helps.** With y = Lᵀx, xᵀAx = yᵀDy is a sum of pivots times squares, so A is positive definite exactly when every pivot is positive (our own). Elimination gives the factorization when the leading minors are nonzero, and each pivot is a ratio of consecutive leading minors (our own). If A is positive definite, each leading block is positive definite, so its minor is nonzero (our own). Weak inequalities fail: the diagonal matrix with entries 0 and −1 has leading minors 0 and 0 but is not positive semidefinite (our own).

**Wikipedia:** [Sylvester's criterion](https://en.wikipedia.org/wiki/Sylvester%27s_criterion). It says: “the leading principal minors are positive: det Mₖ &gt; 0”

**Sources:**

- [George T. Gilbert, Positive Definite Matrices and Sylvester’s Criterion (1991)](https://doi.org/10.1080/00029890.1991.11995702)

### Nondegeneracy gives the exact dimension of an orthogonal complement

**Remember:** A nondegenerate form makes v ↦ b(v, ·) an isomorphism V ≅ V\*, fixing dim(W⊥) = dim V − dim W.

*Rules out counterexamples.* Rank \#11312. MSC 15A63 (Quadratic and bilinear forms, inner products). arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symmetric bilinear form b on V is nondegenerate if only the zero vector pairs to zero with every vector. For a subspace W, the orthogonal complement W⊥ is the set of v with b(v,w) = 0 for every w in W.

**Problem.** For a nondegenerate symmetric bilinear form on a finite-dimensional space V, the dimension of W⊥ is the dimension of V minus the dimension of W.

**How the definition helps.** For finite-dimensional V, nondegeneracy makes v ↦ b(v,·) an isomorphism from V onto its dual, carrying W⊥ onto the functionals vanishing on W (our own). The functionals that vanish on W form the kernel of restriction to W, which is onto because a basis of W extends to V (our own). So that space has dimension dim V − dim W (our own). For the pairing x₁y₁ on a plane, the second axis has the whole plane as its complement (our own).

**nLab:** [bilinear form](https://ncatlab.org/nlab/show/bilinear+form). It says: “It is called nondegenerate if the mate V → V∗ = hom(V, k) is injective”

**Sources:** none listed.

### Min-plus semiring matrix powers compute cheapest walks of each length

**Remember:** Replacing (+, ×) with (min, +) turns k-th matrix powers of edge costs into cheapest k-step graph walks.

*True by definition.* Rank \#11373. MSC 15A80 (Max-plus and related algebras), 05C38. arXiv math.CO, cs.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the min-plus semiring, sum means minimum and product means ordinary addition, with ∞ as zero. The cost matrix of a finite directed graph has (i, j) entry the cheapest edge cost from i to j, or ∞ without an edge.

**Problem.** Entry (i, j) of the kth min-plus power of the cost matrix is the minimum cost of a k-edge walk from i to j. Here k ≥ 0, and the minimum is ∞ when no such walk exists.

**How the definition helps.** Entry (i, j) of a min-plus product is the minimum over middle vertices m of entry (i, m) plus entry (m, j) (our own). So each multiplication adds one more edge and minimizes over the vertex where it starts, and induction on k gives the claim (our own). The zeroth power has 0 on the diagonal and ∞ elsewhere, which matches walks of length zero.

**Wikipedia:** [Semiring](https://en.wikipedia.org/wiki/Semiring). It says: “The Floyd–Warshall algorithm for shortest paths can thus be reformulated as a computation over a (min, +) algebra.”

**Sources:** none listed.

### Alternating forms have even rank over every field, even char 2

**Remember:** Requiring b(x, x) = 0 (not just skew-symmetry) splits off rank-2 hyperbolic planes over every field.

*Rules out counterexamples.* Rank \#12256. MSC 15A63 (Quadratic and bilinear forms, inner products). arXiv math.RA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A bilinear form b is alternating if b(x,x) = 0 for every x, so every vector pairs to zero with itself. This is stronger than skew symmetry, b(x,y) = −b(y,x), when 2 = 0 in the field.

**Problem.** Every alternating bilinear form on a finite-dimensional vector space has even rank.

**How the definition helps.** If b(x,y) = c ≠ 0, the zero diagonal makes the matrix of b on the span of x and y equal to rows (0, c) and (−c, 0), which has rank two (our own). That plane splits off by its orthogonal complement, and induction gives even rank (our own). Over the field with two elements, the skew-symmetric matrix \[1\] has rank one (our own).

**nLab:** [bilinear form](https://ncatlab.org/nlab/show/bilinear+form). It says: “It is called alternating if ⟨x,x⟩ = 0 for all x ∈ V.”

**Sources:** none listed.

### Fewest rank-one summands bound the rank of entrywise products

**Remember:** Rank as fewest rank-1 terms xᵢyᵢᵀ multiplies termwise on entrywise products, giving rank(A ∘ B) ≤ rank(A)rank(B).

*True by definition.* Rank \#12697. MSC 15A03 (Vector spaces, linear dependence, rank, lineability), 15A69. arXiv math.RA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Define the rank of a matrix as the least number of rank-one matrices, each a column times a row, that sum to it.

**Problem.** For two matrices A and B of the same size over a field, rank(A ∘ B) ≤ rank(A) · rank(B). Here A ∘ B is the entrywise product.

**How the definition helps.** The entrywise product of xyᵀ and uvᵀ is the single term (x ∘ u)(y ∘ v)ᵀ, which is rank-one or zero (our own). So expanding minimal decompositions of A and B writes A ∘ B with at most rank(A) · rank(B) rank-one terms (our own). The rank factorization theorem shows that this count equals the usual column rank (our own).

**Paper or page:** [Computational Resolution of Hadamard Product Factorization for 4 × 4 Matrices](https://arxiv.org/abs/2508.14901). It says: “rank(A ∘ B) ≤ rank(A) · rank(B).”

**Sources:** none listed.

### Zero commutator trace rules out finite-matrix solutions to DX − XD = I

**Remember:** Every commutator \[A, B\] = AB − BA has trace 0, whereas tr(I) = n ≠ 0 in characteristic 0.

*True by definition.* Rank \#12727. MSC 15A27 (Commutativity of matrices), 16S32. arXiv math.RA, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The commutator of two operators A and B is \[A, B\] = AB − BA, the difference between applying them in the two orders. On polynomials, let X be multiplication by x and D differentiation; then D(Xf) − X(Df) = f, so DX − XD = I. In the polynomial model of Fock space, X is the creation operator, which raises the degree, and D is the annihilation operator, which lowers it.

**Problem.** Over a field of characteristic zero, no pair of n × n matrices with n ≥ 1 satisfies DX − XD = I. So the relation needs an infinite-dimensional space, such as the polynomials.

**How the definition helps.** The trace of AB equals the trace of BA, so every commutator of matrices has trace zero. The identity matrix has trace n, which is not zero in characteristic zero. The work is the rule tr(AB) = tr(BA), which is one line with matrix entries (our own). Another proof shows that X would move each eigenvalue of DX by one, and it is longer (our own). In characteristic p the trace of the p × p identity is zero, and p × p solutions exist.

**Wikipedia:** [Weyl algebra](https://en.wikipedia.org/wiki/Weyl_algebra). It says: “Since the trace of a commutator is zero, and the trace of the identity is the dimension of the representation, the representation must be zero dimensional.”

**Sources:** none listed.

### Positive semidefinite matrices as Gram matrices prove Schur's product theorem

**Remember:** Writing PSD matrices as Gram matrices ⟨vᵢ, vⱼ⟩ makes their entrywise product the Gram matrix of vᵢ ⊗ wᵢ.

*True by definition.* Rank \#1293. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A63. arXiv math.RA, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Call a matrix positive semidefinite when it is a Gram matrix, with entries ⟨vᵢ, vⱼ⟩ for some vectors v₁, …, vₙ in an inner product space. This agrees with the usual definition, a Hermitian matrix with nonnegative quadratic form.

**Problem.** The entrywise product of two positive semidefinite matrices of the same size is positive semidefinite. This entrywise product is also called the Hadamard or Schur product.

**How the definition helps.** The inner product on a tensor product multiplies factors: ⟨vᵢ ⊗ wᵢ, vⱼ ⊗ wⱼ⟩ = ⟨vᵢ, vⱼ⟩⟨wᵢ, wⱼ⟩. So the entrywise product is the Gram matrix of the vectors vᵢ ⊗ wᵢ (our own).

**Wikipedia:** [Gram matrix](https://en.wikipedia.org/wiki/Gram_matrix). It says: “The Gram matrix is positive semidefinite, and every positive semidefinite matrix is the Gramian matrix for some set of vectors.”

**Sources:**

- [Issai Schur, Bemerkungen zur Theorie der beschränkten Bilinearformen mit unendlich vielen Veränderlichen (1911)](https://doi.org/10.1515/crll.1911.140.1)

### Irreducible nonnegative matrices have a simple positive Perron eigenvalue

**Remember:** Strong connectivity of positive entries Aᵢⱼ &gt; 0 guarantees a simple Perron eigenvalue with positive eigenvector.

*Rules out counterexamples.* Rank \#1895. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A18, 93C28. arXiv math.SP, math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a nonnegative square matrix A, draw an edge i → j whenever Aᵢⱼ &gt; 0. A is irreducible if this graph is strongly connected, so every vertex reaches every other by a directed path.

**Problem.** For an irreducible nonnegative matrix of size n ≥ 2, the spectral radius is a positive eigenvalue (size restriction our own). It is a simple root of the characteristic polynomial and has an eigenvector with all entries strictly positive.

**How the definition helps.** Strong connectivity is the hypothesis of the Perron–Frobenius theorem for irreducible matrices, which gives positivity and simplicity. The matrix with rows (0,1) and (0,0) has no path from the second vertex to the first. Its spectral radius 0 is a double root, and no eigenvector is positive (our own).

**Wikipedia:** [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “However, Frobenius found a special subclass of non-negative matrices — irreducible matrices — for which a non-trivial generalization is possible.”

**Sources:**

- [Perron, O. (1907). Zur Theorie der Matrices. Mathematische Annalen 64.](https://doi.org/10.1007/BF01449896)

### Cyclic shift structure makes the DFT diagonalize every circulant matrix

**Remember:** Every circulant matrix is a polynomial in the cyclic shift P, so the Fourier matrix diagonalizes them all at once.

*True by definition.* Rank \#3292. MSC 15B05 (Toeplitz, Cauchy, and related matrices), 15A18, 11C20. arXiv math.RA, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An n × n circulant matrix C has each row obtained by cyclically shifting the previous row one step, equivalently C = ∑<sub>k=0</sub><sup>n-1</sup> cₖPᵏ for the cyclic permutation matrix P.

**Problem.** Every complex n × n circulant matrix is diagonalized by the discrete Fourier transform matrix, its eigenvalues are the DFT of its first row, and all circulant matrices of the same size commute.

**How the definition helps.** The cyclic shift P satisfies Pⁿ = I and has eigenvectors (1, ωʲ, ω²ʲ, …, ω<sup>(n-1)j</sup>)ᵀ for ω = e<sup>2πi/n</sup>, which are the columns of the unitary DFT matrix (our own). Because C = p(P) is a polynomial in P, those exact Fourier vectors are eigenvectors of C with eigenvalues p(ωʲ) (our own).

**Wikipedia:** [Circulant matrix](https://en.wikipedia.org/wiki/Circulant_matrix). It says: “In linear algebra, a circulant matrix is a square matrix in which each row is a cyclic shift, by one position, of the row above it. Every complex circulant matrix is diagonalized by the discrete Fourier transform (DFT).”

**Sources:**

- P. J. Davis, Circulant Matrices, Wiley (1979)

### Zero trace defines sl<sub>n</sub> and forces det(exp(tX)) = 1 immediately

**Remember:** Defining sl<sub>n</sub> by tr(X) = 0 makes it closed under \[X, Y\] and forces det(exp(tX)) = exp(t tr X) = 1 into SL<sub>n</sub>.

*True by definition.* Rank \#3358. MSC 15B30 (Matrix Lie algebras), 15A15. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The special linear Lie algebra sl<sub>n</sub>(F) consists of all n × n matrices X over F with tr(X) = 0, equipped with the commutator bracket \[X, Y\] = XY − YX.

**Problem.** The traceless matrices form a Lie subalgebra of M<sub>n</sub>(F), and over ℝ or ℂ they are the exact tangent space at I to the special linear group SL<sub>n</sub>: exp(tX) has determinant 1 for all t if and only if tr(X) = 0.

**How the definition helps.** Cyclic invariance tr(XY) = tr(YX) makes tr(\[X, Y\]) = 0 automatically, so sl<sub>n</sub> is closed under the bracket without any casework (our own). Combining Jacobi's identity det(exp(tX)) = exp(t tr X) with tr(X) = 0 immediately forces det(exp(tX)) = 1 for all t, and differentiating at t = 0 gives the converse (our own).

**Wikipedia:** [Special linear Lie algebra](https://en.wikipedia.org/wiki/Special_linear_Lie_algebra). It says: “the special linear Lie algebra of order n over a field F, denoted 𝔰𝔩nF or 𝔰𝔩(n,F), is the Lie algebra of all the n×n matrices (with entries in F) with trace zero and with the Lie bracket \[X,Y\]:=XY−YX given by the commutator.”

**Sources:**

- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed. (2015)
- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Determinant ±1 characterizes integer matrices with integer inverses

**Remember:** Requiring det M = ±1 makes the integer adjugate formula yield an integer inverse, characterizing GL<sub>n</sub>(ℤ).

*True by definition.* Rank \#3985. MSC 15B36 (Matrices of integers), 15A09, 11C20. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square integer matrix M in M<sub>n</sub>(ℤ) is unimodular if det(M) = +1 or −1.

**Problem.** An integer matrix M has an integer inverse M⁻¹ (hence maps the lattice ℤⁿ bijectively onto itself and gives integer solutions to Mx = b for every b ∈ ℤⁿ) if and only if M is unimodular.

**How the definition helps.** Because the adjugate matrix adj(M) has integer entries (polynomials in the entries of M), Cramer's formula M⁻¹ = (det M)⁻¹ adj(M) is integral whenever det(M) = ±1 (our own). Conversely, if MN = I over ℤ, then (det M)(det N) = 1 in ℤ forces det(M) = ±1 (our own).

**Wikipedia:** [Unimodular matrix](https://en.wikipedia.org/wiki/Unimodular_matrix). It says: “a unimodular matrix M is a square integer matrix having determinant +1 or −1. Equivalently, it is an integer matrix that is invertible over the integers: there is an integer matrix N that is its inverse (these are equivalent under Cramer's rule).”

**Sources:**

- M. Newman, Integral Matrices (1972)
- A. Schrijver, Theory of Linear and Integer Programming (1986)

### Fourier-symbol compression bounds every Hermitian Toeplitz eigenvalue

**Remember:** Writing T<sub>n</sub>(f) as compressed multiplication by f(e<sup>iθ</sup>) traps all its eigenvalues in \[ess inf f, ess sup f\].

*True by definition.* Rank \#4772. MSC 15B05 (Toeplitz, Cauchy, and related matrices), 15A18. arXiv math.FA, math.RA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given a real bounded integrable symbol f on the unit circle with Fourier coefficients c<sub>k</sub>, the n × n Hermitian Toeplitz matrix T<sub>n</sub>(f) has constant diagonals (T<sub>n</sub>(f))<sub>j,k</sub> = c<sub>j−k</sub>. Equivalently, it is the compression of multiplication by f(e<sup>iθ</sup>) to degree-(n − 1) trigonometric polynomials.

**Problem.** For every dimension n, every eigenvalue of T<sub>n</sub>(f) lies inside \[ess inf f, ess sup f\], and the eigenvalues approach the distribution of f as n → ∞ (Szegő's theorem).

**How the definition helps.** For any vector v = (v<sub>0</sub>, …, v<sub>n−1</sub>) with associated polynomial p(e<sup>iθ</sup>) = ∑ v<sub>k</sub> e<sup>ikθ</sup>, Parseval's identity writes the Rayleigh quotient as (∫ f(θ)\|p(e<sup>iθ</sup>)\|² dθ) / (∫ \|p(e<sup>iθ</sup>)\|² dθ) (our own). That weighted average is trapped between ess inf f and ess sup f immediately, independent of n (our own).

**Wikipedia:** [Toeplitz matrix](https://en.wikipedia.org/wiki/Toeplitz_matrix). It says: “Toeplitz matrices are also closely connected with Fourier series, because the multiplication operator by a trigonometric polynomial, compressed to a finite-dimensional space, can be represented by such a matrix.”

**Sources:**

- U. Grenander and G. Szegő, Toeplitz Forms and Their Applications (1958)
- A. Böttcher and B. Silbermann, Introduction to Large Truncated Toeplitz Matrices (1999)

### Transient block powers make N = (I − Q)⁻¹ count expected visits before absorption

**Remember:** Splitting out the transient block Q lets N = (I − Q)⁻¹ = ∑Qᵏ directly record expected visits and absorption times.

*True by definition.* Rank \#6201. MSC 15B51 (Stochastic matrices), 15A09, 60J10. arXiv math.PR, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Ordering transient states before absorbing states puts an absorbing Markov chain's transition matrix in block form P = \[\[Q, R\], \[0, I\]\], where Q is the transient-to-transient substochastic block. Its fundamental matrix is N = (I − Q)⁻¹.

**Problem.** The inverse N = (I − Q)⁻¹ always exists, entry N<sub>ij</sub> equals the expected number of visits to transient state j starting from i, the row sums N·1 give expected steps to absorption, and NR gives exact absorption probabilities.

**How the definition helps.** Because every transient state can reach an absorbing state, Qᵏ → 0 and ρ(Q) &lt; 1, so the Neumann series N = (I − Q)⁻¹ = ∑<sub>k=0</sub><sup>∞</sup> Qᵏ converges (our own). Since (Qᵏ)<sub>ij</sub> is the probability of being at j after k steps, summing over k by linearity of expectation gives expected visits directly, and summing over j or multiplying by R yields absorption times and hitting probabilities in one matrix product (our own).

**Wikipedia:** [Absorbing Markov chain](https://en.wikipedia.org/wiki/Absorbing_Markov_chain). It says: “A basic property about an absorbing Markov chain is the expected number of visits to a transient state j starting from a transient state i (before being absorbed). This can be established to be given by the (i, j) entry of so-called fundamental matrix N, obtained by summing Qk for all k (from 0 to ∞).”

**Sources:**

- J. G. Kemeny and J. L. Snell, Finite Markov Chains (1960)
- C. M. Grinstead and J. L. Snell, Introduction to Probability (1997)

### Householder reflections zero subdiagonal columns in one orthogonal step

**Remember:** Rank-1 reflector H = I − 2vv\* is unitary and involutory by inspection, zeroing whole columns for QR.

*True by definition.* Rank \#6881. MSC 15B10 (Orthogonal matrices), 15A23. arXiv math.NA, math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a unit vector v ∈ ℂⁿ (or ℝⁿ), the Householder reflection across v⊥ is H = I − 2vv\*, which negates v and fixes every vector orthogonal to v.

**Problem.** Every Householder matrix is Hermitian, unitary, and involutory (H = H\* = H⁻¹) with det(H) = −1, and any vector x can be mapped to a multiple of e₁ by a single Householder reflection to build QR and tridiagonalizations.

**How the definition helps.** Expanding H² = (I − 2vv\*)² = I − 4vv\* + 4v(v\*v)v\* = I proves H = H\* = H⁻¹ in one line, and eigenvalues {−1, 1, …, 1} give det(H) = −1 (our own). Choosing v along x ± ‖x‖e₁ reflects x directly onto ∓‖x‖e₁, zeroing all entries below the diagonal column by column (our own).

**Wikipedia:** [Householder transformation](https://en.wikipedia.org/wiki/Householder_transformation). It says: “A Householder transformation (also known as a Householder reflection or elementary reflector) is a linear transformation that describes a reflection about a plane or hyperplane containing the origin. A Householder matrix has eigenvalues ±1. The determinant of a Householder reflector is −1.”

**Sources:**

- A. S. Householder, Unitary triangularization of a nonsymmetric matrix, J. ACM 5 (1958)
- L. N. Trefethen and D. Bau III, Numerical Linear Algebra, SIAM (1997)

### Primitive matrices make the Perron eigenvalue strictly dominant

**Remember:** Having some strictly positive power Aᵐ &gt; 0 rules out competing boundary eigenvalues so Aᵏ/rᵏ converges.

*Rules out counterexamples.* Rank \#6960. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A18. arXiv math.SP, math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonnegative square matrix A is primitive if some power Aᵐ with m ≥ 1 has every entry strictly positive.

**Problem.** If A is primitive, its spectral radius r is an eigenvalue, called the Perron eigenvalue. It is strictly larger in absolute value than every other eigenvalue, so the powers Aᵏ divided by rᵏ converge.

**How the definition helps.** Perron–Frobenius for positive matrices applies to Aᵐ, so r is simple and every other eigenvalue is smaller in absolute value. After division by rᵏ, the other Jordan blocks tend to zero (our own). The matrix that swaps two coordinates has eigenvalues 1 and −1, no positive power, and alternating powers (our own).

**Wikipedia:** [Perron–Frobenius theorem](https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem). It says: “All statements of the Perron–Frobenius theorem for positive matrices remain true for primitive matrices.”

**Sources:**

- [Perron, O. (1907). Zur Theorie der Matrices. Mathematische Annalen 64.](https://doi.org/10.1007/BF01449896)

### Preserving a nondegenerate symplectic form forces determinant one

**Remember:** A symplectic matrix preserves ω and hence its top wedge power ωⁿ, forcing det(M) = 1 automatically.

*True by definition.* Rank \#7038. MSC 15B99 (Special matrices), 53D05, 15A15. arXiv math.SG, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let ω be a nondegenerate alternating form on a real or complex space of dimension 2n. Nondegenerate means each nonzero v has some w with ω(v, w) ≠ 0. A matrix M is symplectic if ω(Mv, Mw) = ω(v, w) for all v, w.

**Problem.** Every real or complex symplectic matrix has determinant one.

**How the definition helps.** A symplectic matrix M preserves ω, so it preserves ωⁿ, the n-th wedge power of ω, which is a nonzero volume form (our own). A matrix multiplies every volume form by its determinant, so det M = 1 (our own). The form ωⁿ is nonzero because ω has the standard paired form in a suitable basis (our own). Taking determinants of the matrix equation alone gives only det(M)² = 1.

**Wikipedia:** [Symplectic matrix](https://en.wikipedia.org/wiki/Symplectic_matrix). It says: “It follows easily from the definition that the determinant of any symplectic matrix is ±1. Actually, it turns out that the determinant is always +1 for any field.”

**Sources:**

- [Donsub Rim, An elementary proof that symplectic matrices have determinant one, Advances in Dynamical Systems and Applications 12 (2017) 15–20](https://doi.org/10.37622/ADSA/12.1.2017.15-20)

### Normalized orthogonal ±1 rows force Hadamard matrix orders to divide by 4

**Remember:** Normalizing row 1 to +1 makes three orthogonal ±1 rows split columns into four equal quarters, forcing 4 \| n.

*True by definition.* Rank \#7830. MSC 15B34 (Boolean and Hadamard matrices), 15A69. arXiv math.CO, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hadamard matrix of order n is an n × n matrix with entries in {+1, −1} whose rows are mutually orthogonal (HHᵀ = nI). Negating columns puts it in normalized form with all +1s in row 1 without changing orthogonality.

**Problem.** Every Hadamard matrix has order n = 1, n = 2, or a multiple of 4 (4 \| n).

**How the definition helps.** For n ≥ 3, orthogonality of rows 2 and 3 to the all-(+1) first row forces each to have n/2 entries equal to +1 and n/2 equal to −1 (our own). Writing x for the number of columns where rows 2 and 3 are both +1, orthogonality between rows 2 and 3 forces x + (n/2 − x) − 2(n/2 − x) = 0, i.e. 4x = n, so 4 must divide n (our own).

**Wikipedia:** [Hadamard matrix](https://en.wikipedia.org/wiki/Hadamard_matrix). It says: “The order of a Hadamard matrix must be 1, 2, or a multiple of 4.”

**Sources:**

- J. Hadamard, Résolution d'une question relative aux déterminants, Bull. Sci. Math. 17 (1893), 240–246
- K. J. Horadam, Hadamard Matrices and Their Applications (2007)

### Nonnegative inverses force a matrix into a positive monomial pattern

**Remember:** Requiring both A ≥ 0 and A⁻¹ ≥ 0 forbids two nonzeros in any row or column, forcing a positive permutation pattern.

*True by definition.* Rank \#8648. MSC 15B35 (Sign pattern matrices), 15B48. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A generalized permutation matrix (monomial matrix) is a square matrix with the same zero–nonzero pattern as a permutation matrix: exactly one nonzero entry in every row and every column.

**Problem.** An invertible entrywise nonnegative real matrix A has an entrywise nonnegative inverse A⁻¹ if and only if A is a positive generalized permutation matrix (product of a positive diagonal matrix and a permutation matrix).

**How the definition helps.** If some column j of A has two positive entries at rows r and s, then since A⁻¹ has no zero columns and all entries are ≥ 0, the (r, k) and (s, k) entries of A⁻¹A = I cannot both vanish unless row j of A⁻¹ cancels positive terms — impossible without negative entries (our own). Thus every column and row of A has at most one (hence exactly one) positive entry, fixing its sign pattern to a permutation (our own).

**Wikipedia:** [Generalized permutation matrix](https://en.wikipedia.org/wiki/Generalized_permutation_matrix). It says: “If a nonsingular matrix and its inverse are both nonnegative matrices (i.e. matrices with nonnegative entries), then the matrix is a generalized permutation matrix.”

**Sources:**

- A. Berman and R. J. Plemmons, Nonnegative Matrices in the Mathematical Sciences (1994)
- R. A. Brualdi and H. J. Ryser, Combinatorial Matrix Theory (1991)

### Testing only the n² initial minors certifies total positivity

**Remember:** Checking only the n² contiguous minors touching row 1 or col 1 certifies positivity of all C(2n, n) − 1 minors.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9167. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A15. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A minor of a matrix is the determinant of the square submatrix on k chosen rows and k chosen columns. A real n × n matrix is totally positive if every minor is positive. The matrix with rows (1, 1) and (1, 2) is totally positive: its five minors are 1, 1, 1, 2 and 1. A minor is initial if its rows are consecutive, its columns are consecutive, and it uses the first row or the first column. Each position is the lower right corner of exactly one initial minor, so there are n² initial minors.

**Problem.** A real n × n matrix is totally positive if and only if its n² initial minors are positive (Gasca and Peña; Fomin and Zelevinsky). The matrix has C(2n, n) − 1 minors in all, where C(2n, n) is the binomial coefficient, so for n = 3 the test uses 9 minors of 19.

**How the definition helps.** The definition asks for every minor, and the theorem shows that n² of them control the rest: every minor is a quotient of two polynomials with positive coefficients in the initial minors (our own summary). For rows (a, b) and (c, d) with determinant Δ, the initial minors are a, b, c and Δ, and d = (Δ + bc)/a. For rows (1, 1, 1), (1, 2, 4), (1, 3, 9) the initial minors are 1, 1, 1, 1, 1, 1, 2, 1 and 2, so the matrix is totally positive (our own check). The formulas come from paths in a planar network. Fock and Goncharov used Lusztig's positivity in other groups to define higher Teichmüller spaces.

**Wikipedia:** [Totally positive matrix](https://en.wikipedia.org/wiki/Totally_positive_matrix). It says: “a totally positive matrix is a square matrix in which all the minors are positive: that is, the determinant of every square submatrix is a positive number.”

**Paper or page:** [Total positivity: tests and parametrizations](https://arxiv.org/abs/math/9912128). It says: “An introduction to total positivity (TP), with the emphasis on efficient TP criteria and parametrizations of TP matrices.”

**Sources:**

- [M. Gasca and J. M. Peña, Total positivity and Neville elimination, Linear Algebra and its Applications 165 (1992), 25–44](https://doi.org/10.1016/0024-3795(92)90226-Z)
- [S. Fomin and A. Zelevinsky, Total positivity: tests and parametrizations, The Mathematical Intelligencer 22 (2000), 23–33](https://doi.org/10.1007/BF03024444)

### Multiplying skew-Hermitian matrices by i reduces them to Hermitian ones

**Remember:** A skew-Hermitian matrix A\* = −A becomes Hermitian as iA, forcing imaginary eigenvalues and unitary exp(A).

*True by definition.* Rank \#10023. MSC 15B57 (Hermitian, skew-Hermitian, and related matrices), 15B10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A complex square matrix A is skew-Hermitian (or anti-Hermitian) if its conjugate transpose equals its negative: A\* = −A.

**Problem.** Every skew-Hermitian matrix is unitarily diagonalizable with purely imaginary eigenvalues, and its matrix exponential exp(A) is unitary.

**How the definition helps.** Since (iA)\* = −iA\* = iA, the matrix iA is Hermitian, so the spectral theorem diagonalizes iA with real eigenvalues and divides them by i to give purely imaginary eigenvalues for A (our own). Moreover, exp(A)\* = exp(A\*) = exp(−A) = exp(A)⁻¹, so exp(A) is immediately unitary (our own).

**Wikipedia:** [Skew-Hermitian matrix](https://en.wikipedia.org/wiki/Skew-Hermitian_matrix). It says: “In linear algebra, a square matrix with complex entries is said to be skew-Hermitian or anti-Hermitian if its conjugate transpose is the negative of the original matrix. The set of all skew-Hermitian n × n matrices forms the u(n) Lie algebra, which corresponds to the Lie group U(n).”

**Sources:**

- R. A. Horn and C. R. Johnson, Matrix Analysis, 2nd ed. (2013)

### The Cayley transform rationally parametrizes orthogonal matrices

**Remember:** Mapping skew-symmetric A to Q = (I − A)(I + A)⁻¹ gives a rational bijection onto rotations without eigenvalue −1.

*True by definition.* Rank \#11430. MSC 15B10 (Orthogonal matrices), 15B57, 51J15. arXiv math.RA, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a real skew-symmetric matrix A (Aᵀ = −A), the Cayley transform is Q = (I − A)(I + A)⁻¹ (well-defined since A has purely imaginary eigenvalues, so I + A is invertible).

**Problem.** The Cayley transform is a bijection from real skew-symmetric matrices onto special orthogonal matrices having no eigenvalue −1, with rational inverse A = (I − Q)(I + Q)⁻¹.

**How the definition helps.** Because I − A and (I + A)⁻¹ commute and Aᵀ = −A, computing QᵀQ = (I − A)⁻¹(I + A)(I − A)(I + A)⁻¹ = I takes one line, and continuity from A = 0 pins det(Q) = +1 (our own). Solving Q(I + A) = I − A gives the exact inverse A = (I − Q)(I + Q)⁻¹ whenever −1 is not an eigenvalue of Q (our own).

**Wikipedia:** [Cayley transform](https://en.wikipedia.org/wiki/Cayley_transform). It says: “As originally described by Cayley (1846), the Cayley transform is a mapping between skew-symmetric matrices and special orthogonal matrices. Note that A is skew-symmetric (respectively, skew-Hermitian) if and only if Q is orthogonal (respectively, unitary) with no eigenvalue −1.”

**Sources:**

- A. Cayley, Sur quelques propriétés des déterminants gauches, J. Reine Angew. Math. 32 (1846)
- N. J. Higham, Functions of Matrices: Theory and Computation, SIAM (2008)

### Exchange-matrix symmetry AJ = JA splits centrosymmetric eigenproblems in half

**Remember:** Commuting with the reversal matrix J splits centrosymmetric eigenproblems into two half-size parity blocks.

*True by definition.* Rank \#11734. MSC 15B05 (Toeplitz, Cauchy, and related matrices), 15A18. arXiv math.RA, math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let J be the n × n exchange matrix with 1s along the antidiagonal (reversing vector entries). An n × n matrix A is centrosymmetric if it commutes with J: AJ = JA.

**Problem.** Every centrosymmetric matrix decomposes orthogonally into two roughly half-size blocks acting on symmetric vectors (Jx = x) and skew-symmetric vectors (Jx = −x), and any eigenbasis can be chosen from these two parity classes.

**How the definition helps.** Because J² = I, the space splits orthogonally into the +1 and −1 eigenspaces of J (our own). Commutation AJ = JA forces A to preserve both eigenspaces, so changing to a symmetric/skew-symmetric basis block-diagonalizes A into two independent half-size matrices (our own).

**Wikipedia:** [Centrosymmetric matrix](https://en.wikipedia.org/wiki/Centrosymmetric_matrix). It says: “If A is a centrosymmetric matrix with an m-dimensional eigenbasis, then its m eigenvectors can each be chosen so that they satisfy either x = Jx or x = −Jx where J is the exchange matrix.”

**Sources:**

- A. L. Andrew, Eigenvectors of certain matrices, Linear Algebra Appl. 7 (1973), 151–162
- J. R. Weaver, Centrosymmetric (cross-symmetric) matrices, Amer. Math. Monthly 92 (1985), 711–717

### Cauchy's rational entries factor every submatrix determinant cleanly

**Remember:** Entries aᵢⱼ = 1/(xᵢ − yⱼ) give det(A) by poles and zeros, proving every square submatrix is invertible.

*True by definition.* Rank \#12458. MSC 15B05 (Toeplitz, Cauchy, and related matrices), 15A15. arXiv math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For distinct scalars x₁, …, xₘ and distinct scalars y₁, …, yₙ in a field with xᵢ ≠ yⱼ, the Cauchy matrix has entries aᵢⱼ = 1/(xᵢ − yⱼ).

**Problem.** Every square Cauchy matrix has explicit nonzero determinant ∏<sub>i&lt;j</sub>(xⱼ − xᵢ)(yᵢ − yⱼ) / ∏<sub>i,j</sub>(xᵢ − yⱼ), so every square submatrix of a Cauchy matrix is invertible.

**How the definition helps.** Clearing denominators yields a polynomial vanishing whenever xᵢ = xⱼ or yᵢ = yⱼ, forcing divisibility by all pairwise differences (our own). Degree counting fixes the numerator up to a scalar found by induction on the residue as xₙ → yₙ, and every submatrix keeps the Cauchy form (our own).

**Wikipedia:** [Cauchy matrix](https://en.wikipedia.org/wiki/Cauchy_matrix). It says: “Every submatrix of a Cauchy matrix is itself a Cauchy matrix. The determinant of a square Cauchy matrix A is known as a Cauchy determinant. It is always nonzero, and thus all square Cauchy matrices are invertible.”

**Sources:**

- A.-L. Cauchy, Mémoire sur les fonctions alternées et sur les sommes alternées, Exercices d'analyse 2 (1841)

### Max–min matrix powers compute fuzzy transitive closure in at most n − 1 steps

**Remember:** Composing \[0, 1\] matrices via (max, min) makes reflexive powers stabilize by step n − 1 to transitive closure.

*True by definition.* Rank \#12500. MSC 15B15 (Fuzzy matrices), 15A80. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A fuzzy matrix A has entries in \[0, 1\] representing a fuzzy relation, multiplied under the distributive max–min semiring: (A ⊙ B)<sub>ij</sub> = max<sub>k</sub> min(A<sub>ik</sub>, B<sub>kj</sub>). It is reflexive if A<sub>ii</sub> = 1 for all i.

**Problem.** For any n × n reflexive fuzzy matrix A, the max–min powers satisfy A ≤ A² ≤ ⋯ ≤ A<sup>n−1</sup> = Aⁿ, and A<sup>n−1</sup> is the unique smallest max–min transitive fuzzy matrix containing A (its transitive closure).

**How the definition helps.** Entry (i, j) of Aᵐ equals the maximum bottleneck weight (minimum edge weight) over all paths from i to j of at most m edges (our own). Because repeating a vertex along a path can never increase its minimum edge weight, every optimal bottleneck path is simple and uses at most n − 1 edges, so A<sup>n−1</sup> is already idempotent and transitive (our own).

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set), [Fuzzy relation](https://en.wikipedia.org/wiki/Fuzzy_relation). It says: “fuzzy relations are special cases of L-relations when L is the unit interval \[0,1\].”

**Sources:**

- L. A. Zadeh, Similarity relations and fuzzy orderings, Information Sciences 3 (1971), 177–200
- K. H. Kim and F. W. Roush, Generalized fuzzy matrices, Fuzzy Sets and Systems 4 (1980), 293–315

### Boolean semiring matrices compose relations by matrix multiplication

**Remember:** Replacing (+, ×) with (OR, AND) makes matrix multiplication of adjacency matrices compute relation composition.

*True by definition.* Rank \#12850. MSC 15B34 (Boolean and Hadamard matrices), 16Y60. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Record a relation R between finite sets by its matrix of truth values, with 1 where i R j. Compute in the Boolean semiring, where sum is OR and product is AND, so 1 + 1 = 1.

**Problem.** For relations with matching intermediate sets, the Boolean product of their matrices represents composition. For relations on the same pair of sets, the Boolean sum represents union.

**How the definition helps.** Entry (i, k) of the product is the OR over j of (i R j AND j S k), which says whether some j links i to k (our own). The entrywise OR of two matrices marks the pairs in either relation. Integer arithmetic would count the witnesses instead.

**Wikipedia:** [Semiring](https://en.wikipedia.org/wiki/Semiring). It says: “matrix addition corresponds to union of relations, and matrix multiplication corresponds to composition of relations.”

**Sources:** none listed.

### Clifford algebra universality immediately yields the parity grading

**Remember:** Generating Cl(V, Q) universally with v² = Q(v)1 extends v ↦ −v to an involution splitting even and odd parts.

*True by definition.* Rank \#2775. MSC 15A66 (Clifford algebras, spinors), 16S10. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Clifford algebra of a quadratic form Q on V is the unital algebra generated by V with v² = Q(v)1. It is universal for this rule, so every linear map f into a unital algebra with f(v)² = Q(v)1 extends uniquely to a unital algebra map.

**Problem.** The Clifford algebra has an automorphism α that sends each v in V to −v and satisfies α² = 1. Over a field of characteristic other than two, its two eigenspaces give the even and odd parts.

**How the definition helps.** The map v ↦ −v satisfies the same rule, since (−v)² = v², so it extends to α. Then α² fixes every generator, so it is the identity by uniqueness. Outside characteristic two, (x + α(x))/2 and (x − α(x))/2 give the even and odd parts (our own calculation).

**Wikipedia:** [Clifford algebra](https://en.wikipedia.org/wiki/Clifford_algebra). It says: “the linear map on V defined by v ↦ −v (reflection through the origin) preserves the quadratic form Q and so by the universal property of Clifford algebras extends to an algebra automorphism”

**Sources:** none listed.

### The nuclear norm is the tightest convex surrogate for matrix rank

**Remember:** Summing singular values ‖A‖\_\* = ∑ σᵢ(A) gives the convex envelope of rank on the spectral unit ball.

*True by definition.* Rank \#4212. MSC 15A60 (Norms of matrices, numerical range, applications of functional analysis to matrix theory), 15A83. arXiv math.OC, math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The nuclear norm (or trace norm) of a matrix A is the sum of its singular values, ‖A‖\_\* = ∑ᵢ σᵢ(A) = tr((A\*A)¹/²), the Schatten 1-norm.

**Problem.** On the spectral-norm unit ball {A : ‖A‖₂ ≤ 1}, the nuclear norm is the convex envelope (largest convex lower bound) of rank(A), turning intractable low-rank matrix completion into convex optimization.

**How the definition helps.** When every singular value satisfies 0 ≤ σᵢ(A) ≤ 1, we immediately get ‖A‖\_\* = ∑ σᵢ(A) ≤ rank(A), with equality on orthogonal projections (our own). Computing the biconjugate of rank restricted to ‖A‖₂ ≤ 1 shows ‖A‖\_\* is its exact convex envelope, dual to the spectral norm (our own).

**Wikipedia:** [Matrix norm](https://en.wikipedia.org/wiki/Matrix_norm). It says: “Finally, p = 1 yields the nuclear norm (also known as the trace norm, or the Ky Fan n-norm). The nuclear norm ‖A‖\_\* is a convex envelope of the rank function rank(A), so it is often used in mathematical optimization to search for low-rank matrices.”

**Sources:**

- M. Fazel, Matrix Rank Minimization with Applications, PhD thesis, Stanford Univ. (2002)
- E. J. Candès and B. Recht, Exact matrix completion via convex optimization, Found. Comput. Math. 9 (2009)

### Twisted module actions force every matrix-algebra automorphism to be inner

**Remember:** Viewing a product-preserving linear map φ on M<sub>n</sub>(k) as a twisted module action on k<sup>n</sup> forces φ(X) = SXS⁻¹.

*Makes the theorem clean to state or prove.* Rank \#5043. MSC 15A86 (Linear preserver problems), 15A04. arXiv math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a linear preserver φ: M<sub>n</sub>(k) → M<sub>n</sub>(k) that is a k-algebra automorphism (preserving matrix multiplication and identity), the twisted module V\_φ is the vector space kⁿ with M<sub>n</sub>(k) acting via X · v = φ(X)v.

**Problem.** Every k-algebra automorphism of M<sub>n</sub>(k) is an inner automorphism: there exists an invertible matrix S in GL<sub>n</sub>(k) such that φ(X) = SXS⁻¹ for all X (the matrix Skolem–Noether theorem).

**How the definition helps.** Up to isomorphism, M<sub>n</sub>(k) has only one simple module (kⁿ of dimension n), so the standard module kⁿ and the twisted module V\_φ must be isomorphic as M<sub>n</sub>(k)-modules (our own). Any module isomorphism S: kⁿ → V\_φ satisfies S(Xv) = φ(X)(Sv) for all v, which immediately rewrites as φ(X) = SXS⁻¹ (our own).

**Wikipedia:** [Skolem–Noether theorem](https://en.wikipedia.org/wiki/Skolem%E2%80%93Noether_theorem). It says: “In particular, every automorphism of a central simple k-algebra is an inner automorphism.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings, 2nd ed. (2001)
- I. N. Herstein, Noncommutative Rings (1968)

### Spacetime algebra unifies all four Maxwell equations into ∇F = J

**Remember:** Packing E and B into one Clifford bivector F collapses all four Maxwell equations into the single law ∇F = J.

*Makes the theorem clean to state or prove.* Rank \#7288. MSC 15A67 (Applications of Clifford algebras to physics, etc.), 15A66. arXiv math-ph, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Spacetime algebra is the real Clifford algebra Cl<sub>1,3</sub>(ℝ) generated by orthogonal spacetime basis vectors γ<sub>0</sub>, γ<sub>1</sub>, γ<sub>2</sub>, γ<sub>3</sub> with γ<sub>0</sub>² = 1 and γ<sub>k</sub>² = −1, pseudoscalar I = γ<sub>0</sub>γ<sub>1</sub>γ<sub>2</sub>γ<sub>3</sub>, and vector derivative ∇ = γ<sup>μ∂\_μ</sup>. In it, the electric and magnetic fields combine into a single bivector F = E + IcB, and charge–current density is a single vector J.

**Problem.** All four Maxwell equations of classical electromagnetism collapse into the single invertible first-order equation ∇F = J, which is automatically Lorentz covariant.

**How the definition helps.** Because Clifford multiplication adds the inner (grade-lowering) and outer (grade-raising) products, ∇F splits cleanly into a vector part ∇·F and a trivector part ∇∧F (our own). Equating grades against the vector J gives ∇·F = J (the two sourced Maxwell equations) and ∇∧F = 0 (the two source-free equations) at once, while algebraic invertibility of ∇ lets Green's functions solve directly for F (our own).

**Wikipedia:** [Spacetime algebra](https://en.wikipedia.org/wiki/Spacetime_algebra). It says: “STA formulates Maxwell's equations in a simpler form as one equation, rather than the 4 equations of vector calculus.”

**Sources:**

- D. Hestenes, Space-Time Algebra (1966)
- C. Doran and A. Lasenby, Geometric Algebra for Physicists (2003)

### Potentially diagonalizable parts give Jordan–Chevalley over perfect fields

**Remember:** Splitting x = s + n with sn = ns, n nilpotent, and s diagonalizable over an extension works on any perfect field.

*Makes the theorem clean to state or prove.* Rank \#9419. MSC 15A20 (Diagonalization, Jordan forms). arXiv math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A linear map is potentially diagonalizable if it is diagonalizable after some field extension. A Jordan–Chevalley decomposition of x is x = s + n, where s and n commute, n is nilpotent and s is potentially diagonalizable. A polynomial is separable if it has no repeated root in any field extension.

**Problem.** A linear map x on a finite-dimensional space has a Jordan–Chevalley decomposition exactly when its minimal polynomial is a product of separable polynomials. Such a decomposition is unique, with s and n polynomials in x, and always exists over a perfect field such as ℚ.

**How the definition helps.** Asking for diagonalizability only after extension lets the eigenvalues of s lie outside the field, while s and n still act over the original field. A real quarter-turn is such an s: it has no real eigenvector but is diagonalizable over ℂ (our own). The Jordan–Chevalley theorem gives the criterion and uniqueness, building s as a polynomial in x by using separability.

**Wikipedia:** [Jordan–Chevalley decomposition](https://en.wikipedia.org/wiki/Jordan%E2%80%93Chevalley_decomposition). It says: “Then x admits a Jordan-Chevalley decomposition if and only if the minimal polynomial of x is a product of separable polynomials.”

**Sources:** none listed.

### Defining the Pfaffian via wedge powers makes pf(BABᵀ) = det(B)pf(A) easy

**Remember:** Reading pf(A) off the top wedge power ωⁿ/n! makes congruence scale ωⁿ by det(B), giving pf(BABᵀ) = det(B)pf(A).

*True by definition.* Rank \#9490. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A75. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a skew-symmetric 2n × 2n matrix A over a field of characteristic zero, form the bivector ω = ∑ᵢ&lt;ⱼ aᵢⱼ eᵢ ∧ eⱼ. The Pfaffian pf(A) is the coefficient of e₁ ∧ ⋯ ∧ e₂ₙ in ωⁿ/n!, where ωⁿ is the wedge of n copies of ω.

**Problem.** For a 2n × 2n skew-symmetric matrix A and any 2n × 2n matrix B, pf(BABᵀ) = det(B) pf(A).

**How the definition helps.** The bivector of BABᵀ is ω with B applied to each vector (our own). So its n-th wedge power is ωⁿ with B applied, and B acts on the top exterior power by det B. Comparing coefficients gives the identity.

**Wikipedia:** [Pfaffian](https://en.wikipedia.org/wiki/Pfaffian). It says: “where ωⁿ denotes the wedge product of n copies of ω.”

**Sources:** none listed.

### Border rank closes low-rank tensor sets to restore best approximations

**Remember:** Taking limits of rank ≤ r tensors defines border rank, closing the set so nearest approximations always exist.

*Rules out counterexamples.* Rank \#10577. MSC 15A69 (Multilinear algebra, tensor calculus), 15A60. arXiv math.NA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The rank of a tensor in a finite-dimensional real tensor product is the fewest products of vectors that sum to it. Its border rank is the least r such that it is a limit of tensors of rank at most r.

**Problem.** For any norm and any r ≥ 0, every tensor has a nearest tensor of border rank at most r. For rank at most r, a nearest tensor can fail to exist.

**How the definition helps.** The tensors of border rank at most r form the closure of the tensors of rank at most r, so they form a closed set. A minimizing sequence in a closed set is bounded, so a subsequence converges to a nearest point (our own proof). In ℝ² ⊗ ℝ² ⊗ ℝ², the tensor e₂⊗e₁⊗e₁ + e₁⊗e₂⊗e₁ + e₁⊗e₁⊗e₂ has rank three and border rank two. Its distance to rank at most two is zero, but no tensor of that rank attains it.

**Wikipedia:** [Tensor rank decomposition](https://en.wikipedia.org/wiki/Tensor_rank_decomposition). It says: “Therefore, its border rank is 2, which is strictly less than its rank.”

**Sources:**

- [Vin de Silva and Lek-Heng Lim, Tensor Rank and the Ill-Posedness of the Best Low-Rank Approximation Problem](https://doi.org/10.1137/06066518X)

### Constant nonzero determinant characterizes invertible polynomial matrices

**Remember:** Requiring det A(x) to be a nonzero constant makes Cramer's adjugate give a polynomial inverse without poles.

*True by definition.* Rank \#10654. MSC 15A54 (Matrices over function rings in one or more variables), 15A21. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square polynomial matrix A(x) over a field F is unimodular if its determinant det A(x) is a nonzero constant in F× rather than a nonconstant polynomial.

**Problem.** A polynomial matrix A(x) in M<sub>n</sub>(F\[x\]) has an inverse A(x)⁻¹ whose entries are again polynomials (introducing no poles) if and only if A(x) is unimodular. Thus unimodular polynomial matrices form the exact group GL<sub>n</sub>(F\[x\]) of equivalence operations on polynomial matrices.

**How the definition helps.** Because the adjugate matrix adj A(x) is built purely from polynomial minors, A(x)⁻¹ = (det A(x))⁻¹ adj A(x) has polynomial entries whenever det A(x) is a nonzero scalar unit in F\[x\] (our own). Conversely, if A(x)B(x) = I over F\[x\], then det A(x) det B(x) = 1 forces det A(x) to have degree zero, hence a nonzero constant (our own).

**Wikipedia:** [Unimodular polynomial matrix](https://en.wikipedia.org/wiki/Unimodular_polynomial_matrix). It says: “Equivalently, a polynomial matrix A is unimodular if its determinant det(A) is a nonzero constant.”

**Sources:**

- I. Gohberg, P. Lancaster, and L. Rodman, Matrix Polynomials (1982)
- T. Kailath, Linear Systems (1980)

### Minimizing quadratic forms makes PSD Schur complements concave

**Remember:** Defining PSD Schur complement S by x\*Sx = min<sub>y</sub> q(x, y) makes S concave as an infimum of linear forms.

*True by definition.* Rank \#10982. MSC 15A39 (Linear inequalities of matrices), 15A45. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a positive semidefinite Hermitian matrix M in two fixed blocks, write q(x,y) for its quadratic form. Its Schur complement onto the first block is the Hermitian matrix S satisfying x∗Sx = minᵧ q(x,y) for every x.

**Problem.** On positive semidefinite matrices split into fixed blocks, the Schur complement is concave. In other words, the complement of an average is at least the average of the complements in the positive semidefinite order.

**How the definition helps.** For fixed x, the minimum over y of an average of quadratic forms is at least the average of their minima (our own). So the complement of an average dominates the average of the complements, one x at a time (our own). The minimization formula itself, also when the second block is singular, is the main lemma.

**Paper or page:** [Matrix monotonicity and concavity of the principal pivot transform](https://arxiv.org/abs/2302.04293v2). It says: “is the unique self-adjoint matrix satisfying the minimization principle”

**Sources:**

- [Kenneth Beard, Aaron Welters, Matrix monotonicity and concavity of the principal pivot transform](https://arxiv.org/abs/2302.04293v2)

### The Dieudonné determinant defines SL(n) over noncommutative division rings

**Remember:** Mapping GL(n, K) into abelianized K\*/\[K\*, K\*\] lets a row-invariant determinant and SL(n, ℍ) exist.

*Makes the theorem clean to state or prove.* Rank \#11034. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 19B99. arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a division ring K, the Dieudonné determinant is a homomorphism from GL(n, K) to K\*/\[K\*, K\*\], the multiplicative group made commutative. Adding a left multiple of one row to another keeps its value, and left-scaling a row by a multiplies it by the class of a.

**Problem.** Over a division ring K, there is a unique homomorphism from GL(n, K) to K\*/\[K\*, K\*\] that obeys the two row rules. So SL(n, K), the matrices of determinant 1, is defined, for example over the quaternions ℍ.

**How the definition helps.** Taking values in K\*/\[K\*, K\*\] rather than in K is what lets such a determinant exist. For ℍ the commutator subgroup is the unit quaternions, so the target is the positive reals and SL(n, ℍ) is the kernel. Existence and uniqueness are Dieudonné's theorem.

**nLab:** [Dieudonné determinant](https://ncatlab.org/nlab/show/Dieudonn%C3%A9+determinant). It says: “It is crucial for making sense of the notion of "special linear group" over such coefficients, such as the group SL(2,H) over the quaternions.”

**Sources:**

- [Jean Dieudonné, Les déterminants sur un corps non commutatif, Bulletin de la Société Mathématique de France 71 (1943) 27–45](https://doi.org/10.24033/bsmf.1345)

### Stable image–kernel splitting makes Drazin inverses commute with centralizers

**Remember:** Inverting A on stable im(Aᵏ) and zeroing ker(Aᵏ) makes the Drazin inverse commute with any matrix commuting with A.

*True by definition.* Rank \#11587. MSC 15A09 (Theory of matrix inversion and generalized inverses), 15A27. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take k so large that the image and kernel of Aᵏ stop changing, so the space splits as that image plus that kernel. The Drazin inverse D inverts A on the image of Aᵏ and is zero on the kernel of Aᵏ.

**Problem.** Every matrix that commutes with A also commutes with its Drazin inverse.

**How the definition helps.** A matrix C that commutes with A maps the image and the kernel of Aᵏ into themselves (our own). On the image, C commutes with A and so with its inverse there, and on the kernel it commutes with zero (our own). So C commutes with D.

**Wikipedia:** [Drazin inverse](https://en.wikipedia.org/wiki/Drazin_inverse). It says: “The Drazin inverse is then the operation that maps invertible Jordan blocks to their inverses, and nilpotent Jordan blocks to zero.”

**Sources:** none listed.

### Regular matrix pencils generalize eigenvalues even when B is singular

**Remember:** A pencil A − λB with det(A − λB) ≢ 0 has finitely many generalized eigenvalues (including ∞) without inverting B.

*Makes the theorem clean to state or prove.* Rank \#11870. MSC 15A22 (Matrix pencils), 15A18. arXiv math.RA, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear matrix pencil is a family P(λ) = A − λB of equal-size square matrices; it is regular if det(A − λB) is not the zero polynomial, and its generalized eigenvalues are roots of det(A − λB) = 0 (plus ∞ when B is singular).

**Problem.** A regular pencil has a discrete finite spectrum (including ∞) without ever inverting B, and under equivalence (U, V) ↦ U(A − λB)V decomposes into Weierstrass–Kronecker blocks.

**How the definition helps.** Requiring det(A − λB) ≢ 0 rules out degenerate pairs where every scalar is an eigenvalue, ensuring a finite spectrum even when B is singular (our own). Treating λ homogeneously as αA − βB puts finite and infinite eigenvalues on equal footing for the QZ and Weierstrass forms (our own).

**Wikipedia:** [Matrix pencil](https://en.wikipedia.org/wiki/Matrix_pencil). It says: “A pencil is called regular if there is at least one k ∈ K such that det P(k) ≠ 0; otherwise it is called singular. The general linear pencil (A, B) is said to have one or more eigenvalues at infinity if B has one or more 0 eigenvalues.”

**Sources:**

- F. R. Gantmacher, The Theory of Matrices, Vol. 2, Chelsea (1959)
- G. H. Golub and C. F. Van Loan, Matrix Computations, 4th ed. (2013)

### Symmetrized tensors turn matrix permanents into inner products

**Remember:** Averaging tensor products over all permutations turns the inner product of symmetrized tensors into perm(⟨uᵢ, wⱼ⟩).

*True by definition.* Rank \#13062. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15A69. arXiv math.RA, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The symmetrized tensor of m vectors is the sum of their tensor products in all m! orders, divided by √(m!). The permanent is the determinant without signs, the sum over permutations σ of ∏ᵢ aᵢσ(i).

**Problem.** Take vectors u₁, …, uₘ and w₁, …, wₘ in an inner product space. The inner product of their two symmetrized tensors is the permanent of the matrix with entries ⟨uᵢ, wⱼ⟩.

**How the definition helps.** Pairing one order of the first list with one order of the second gives ∏ᵢ⟨uᵢ, w\_π(i)⟩ for their relative permutation π (our own). Each π arises from m! pairs of orders, and this cancels the factor 1/m!.

**Paper or page:** [Separable symmetric tensors and separable anti-symmetric tensors](https://arxiv.org/abs/2202.12792v3). It says: “⟨𝒜ₛ, ℬₛ⟩ = perm(A) where perm(A) denotes the permanent of matrix A.”

**Sources:**

- [Changqing Xu, Separable symmetric tensors and separable anti-symmetric tensors](https://arxiv.org/abs/2202.12792v3)

### Matrix Lie algebras linearize closed matrix groups via exp(tX)

**Remember:** Defining Lie(G) = {X : exp(tX) ∈ G for all t} turns group equations into linear ones at t = 0.

*True by definition.* Rank \#1118. MSC 15B30 (Matrix Lie algebras), 15A16. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a closed subgroup G ⊂ GL(n, ℂ), its matrix Lie algebra is Lie(G) = {X ∈ Mₙ(ℂ) : exp(tX) ∈ G for all t ∈ ℝ}, equipped with the commutator bracket \[X, Y\] = XY − YX.

**Problem.** Lie(G) is a real vector space closed under \[X, Y\], immediately identifying Lie(SLₙ) as traceless matrices and Lie(Oₙ) as real skew-symmetric matrices.

**How the definition helps.** Differentiating det(exp tX) = exp(t tr X) = 1 at t = 0 immediately forces tr(X) = 0, while differentiating exp(tX)ᵀexp(tX) = I gives Xᵀ + X = 0 (our own). Trotter's product formula and the derivative of exp(tX)Y exp(−tX) show closure under addition and commutator brackets (our own).

**Wikipedia:** [Lie group](https://en.wikipedia.org/wiki/Lie_group). It says: “The Lie algebra of a closed subgroup G of GL(n, ℂ) may be computed as Lie(G) = {X ∈ M(n; ℂ) \| exp(tX) ∈ G for all t in ℝ}, where exp(tX) is defined using the matrix exponential. It can then be shown that the Lie algebra of G is a real vector space that is closed under the bracket operation, \[X, Y\] = XY − YX.”

**Sources:**

- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Springer (2015)
- R. Howe, Very basic Lie theory, Amer. Math. Monthly 90 (1983)

### Trace-quadratic Gaussian densities decouple random eigenvectors from spectra

**Remember:** Density proportional to exp(−a tr(M²)) is basis-invariant, forcing Haar eigenvectors independent of eigenvalues.

*True by definition.* Rank \#6444. MSC 15B52 (Random matrices (algebraic aspects)), 15A18. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gaussian orthogonal (GOE) and unitary (GUE) ensembles define probability densities proportional to exp(−a tr(M²)) on real symmetric or complex Hermitian n × n matrices M (equivalently independent Gaussian entries up to symmetry).

**Problem.** A GOE (or GUE) random matrix is invariant in law under conjugation M ↦ UMU\* by every orthogonal (or unitary) U, decoupling its Haar-uniform eigenbasis from its joint eigenvalue density.

**How the definition helps.** Because tr((UMU\*)²) = tr(UM²U\*) = tr(M²), the density exp(−a tr(M²)) is manifestly unchanged under conjugation (our own). Invariance forces the diagonalizing basis to follow normalized Haar measure independently of the eigenvalues, whose Jacobian supplies the Vandermonde repulsion factor \|Δ(λ)\|<sup>β</sup> (our own).

**Wikipedia:** [Gaussian ensemble](https://en.wikipedia.org/wiki/Gaussian_ensemble). It says: “Invariance under orthogonal transformation: For any fixed (not random) N × N orthogonal matrix O, let M be a random sample from the distribution. Then OMOᵀ has the same distribution as M. In all three cases, these conditions force the distribution to have a density of the form ρ(M) = (1/Z) exp(−a Tr(M²) + b Tr(M)).”

**Sources:**

- M. L. Mehta, Random Matrices, 3rd ed., Academic Press (2004)
- G. W. Anderson, A. Guionnet, and O. Zeitouni, An Introduction to Random Matrices, Cambridge Univ. Press (2010)

### Choi matrix rank counts the minimum number of Kraus operators

**Remember:** Stacking Φ(E<sub>ij</sub>) into the PSD Choi matrix makes its rank equal the fewest Kraus terms X ↦ VXV\* summing to Φ.

*True by definition.* Rank \#8088. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A03. arXiv math.OA, quant-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Choi matrix of a linear map Φ between complex matrix algebras is the block matrix whose (i, j) block is Φ(Eᵢⱼ). Here Eᵢⱼ is the matrix with a single 1 in position (i, j). A Kraus term is a map X ↦ VXV∗ for a fixed matrix V.

**Problem.** Let Φ be a completely positive map between complex matrix algebras: Φ ⊗ id preserves positive semidefinite matrices for identity maps of every size. Then the fewest Kraus terms that sum to Φ equals the rank of its Choi matrix.

**How the definition helps.** A Kraus term X ↦ VXV∗ has Choi matrix vv∗, of rank at most one, where v stacks the columns of V (our own). So a sum of r Kraus terms has a Choi matrix of rank at most r (our own). Conversely, Choi's theorem makes the Choi matrix positive semidefinite, and writing it as a sum of rank-many outer products vv∗ gives that many Kraus terms.

**Wikipedia:** [Choi's theorem on completely positive maps](https://en.wikipedia.org/wiki/Choi%27s_theorem_on_completely_positive_maps). It says: “any "square root" factorization of the Choi matrix CΦ = B∗B gives a set of Kraus operators.”

**Sources:**

- [Man-Duen Choi, Completely positive linear maps on complex matrices](https://doi.org/10.1016/0024-3795(75)90075-0)

### Haar measure on U(n) defines circular ensembles with Vandermonde phase repulsion

**Remember:** Sampling U(n) by Haar measure puts eigenvalues on the circle with Vandermonde-squared phase repulsion.

*True by definition.* Rank \#8892. MSC 15B52 (Random matrices (algebraic aspects)), 15B10. arXiv math.PR, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Dyson's Circular Unitary Ensemble CUE(n) is the unitary group U(n) equipped with its unique normalized left- and right-invariant Haar probability measure (with COE(n) and CSE(n) induced on symmetric and self-dual unitary matrices).

**Problem.** Every matrix in CUE(n) has eigenvalues e<sup>iθ<sub>1</sub></sup>, …, e<sup>iθ<sub>n</sub></sup> on the unit circle with uniform marginal density and joint eigenangle density proportional to ∏<sub>j&lt;k</sub> \|e<sup>iθ<sub>j</sub></sup> − e<sup>iθ<sub>k</sub></sup>\|², exhibiting universal level repulsion without any Gaussian potential.

**How the definition helps.** Conjugation invariance of Haar measure decouples eigenangles from eigenvectors, and Weyl's integration formula on the compact group U(n) supplies the exact Jacobian ∏<sub>j&lt;k</sub> \|e<sup>iθ<sub>j</sub></sup> − e<sup>iθ<sub>k</sub></sup>\|² (our own). Unlike Gaussian ensembles, compactness of U(n) keeps the spectrum strictly on the unit circle with exact rotational symmetry (our own).

**Wikipedia:** [Circular ensemble](https://en.wikipedia.org/wiki/Circular_ensemble). It says: “The distribution of the unitary circular ensemble CUE(n) is the Haar measure on the unitary group U(n).”

**Sources:**

- F. J. Dyson, Statistical theory of the energy levels of complex systems I, J. Math. Phys. 3 (1962), 140–156
- M. L. Mehta, Random Matrices, 3rd ed. (2004)

### Complex 2n × 2n embeddings give quaternionic matrices a multiplicative determinant

**Remember:** Replacing each quaternion by a 2 × 2 complex block gives quaternionic matrices a multiplicative determinant.

*Makes the theorem clean to state or prove.* Rank \#9564. MSC 15B33 (Matrices over special rings (quaternions, finite fields, etc.)), 15A15, 47S05. arXiv math.RA, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Writing an n × n quaternionic matrix Q = A + Bj with complex blocks A and B, its complex adjoint representation is the 2n × 2n complex matrix Ψ(Q) = \[\[A, B\], \[−B̄, Ā\]\]. The Study determinant of Q is det<sub>S</sub>(Q) = det(Ψ(Q)).

**Problem.** Although quaternions do not commute, det<sub>S</sub>(Q) is real and nonnegative, satisfies det<sub>S</sub>(PQ) = det<sub>S</sub>(P)det<sub>S</sub>(Q), and vanishes if and only if Q is non-invertible over ℍ.

**How the definition helps.** Because Ψ: M<sub>n</sub>(ℍ) → M<sub>2n</sub>(ℂ) is an injective ℝ-algebra homomorphism, multiplicativity det<sub>S</sub>(PQ) = det(Ψ(P)Ψ(Q)) = det<sub>S</sub>(P)det<sub>S</sub>(Q) is inherited instantly from the complex determinant (our own). Likewise, Q is invertible in M<sub>n</sub>(ℍ) exactly when Ψ(Q) is invertible in M<sub>2n</sub>(ℂ), and conjugation by \[\[0, I\], \[−I, 0\]\] pairs eigenvalues of Ψ(Q) so det(Ψ(Q)) ≥ 0 (our own).

**Wikipedia:** [Quaternionic matrix](https://en.wikipedia.org/wiki/Quaternionic_matrix). It says: “The complex valued determinant of a square quaternionic matrix A is then defined as det(Ψ(A)).”

**Sources:**

- F. Zhang, Quaternions and matrices of quaternions, Linear Algebra Appl. 251 (1997), 21–57
- L. Rodman, Topics in Quaternion Linear Algebra (2014)

### Totally positive exterior powers force all eigenvalues positive and distinct

**Remember:** All minors positive makes every exterior power ∧ᵏA strictly positive, so Perron–Frobenius separates every λₖ.

*True by definition.* Rank \#11094. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A18. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real n × n matrix is totally positive when every minor is strictly positive. Equivalently, every exterior power of it has strictly positive entries in the increasing wedge basis, so Perron–Frobenius applies to each one.

**Problem.** A totally positive real square matrix has distinct positive eigenvalues.

**How the definition helps.** Order the eigenvalues λ₁, λ₂, … by decreasing modulus, so the k-th exterior power has dominant eigenvalue λ₁⋯λₖ (our own proof). Perron–Frobenius makes each such product positive and strictly larger in modulus than the others, so \|λₖ\| &gt; \|λₖ₊₁\|. Successive quotients of these positive products show each λₖ is positive.

**nLab:** [totally positive matrix](https://ncatlab.org/nlab/show/totally+positive+matrix). It says: “Total positivity implies a number of remarkable properties; for example all eigenvalues are distinct and positive.”

**Sources:** none listed.

### Spectral dominance makes nonsingular M-matrix inverses entrywise nonnegative

**Remember:** Writing an M-matrix as sI − B with B ≥ 0 and s &gt; ρ(B) makes its inverse a convergent nonnegative series.

*Rules out counterexamples.* Rank \#11933. MSC 15B48 (Positive matrices and their generalizations; cones of matrices), 15A09. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A nonsingular M-matrix is a matrix sI − B with B entrywise nonnegative and s larger than the spectral radius of B. The spectral radius is the largest modulus of an eigenvalue.

**Problem.** A nonsingular M-matrix has an entrywise nonnegative inverse.

**How the definition helps.** The matrix B/s has spectral radius below one, so its geometric series converges. So (sI − B)⁻¹ = (1/s)∑ₖ≥₀ (B/s)ᵏ, and every term is entrywise nonnegative (our own proof). If s only equals the spectral radius, the matrix can be singular. With B the 2 × 2 matrix of ones and s = 2, it sends (1, 1) to zero.

**Wikipedia:** [M-matrix](https://en.wikipedia.org/wiki/M-matrix). It says: “A is inverse-positive. That is, A⁻¹ exists and A⁻¹ ≥ 0.”

**Sources:**

- [Miroslav Fiedler and Vlastimil Pták, On matrices with non-positive off-diagonal elements and positive principal minors](https://doi.org/10.21136/CMJ.1962.100526)

### Quasideterminants give explicit matrix inversion over noncommutative rings

**Remember:** Recursive Schur complements \|A\|ᵢⱼ = aᵢⱼ − rB⁻¹c invert noncommutative matrices directly via (A⁻¹)ᵢⱼ = \|A\|ⱼᵢ⁻¹.

*True by definition.* Rank \#12269. MSC 15A15 (Determinants, permanents, traces, other special matrix functions), 15B33, 15A09. arXiv math.RA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Let A be a square matrix over a unital ring. Delete row i and column j to get B, and let r and c be the rest of row i and column j. When B is invertible, the quasideterminant is \|A\|ᵢⱼ = aᵢⱼ − rB⁻¹c, the Schur complement of B.

**Problem.** If all n² quasideterminants of A exist and are invertible, then A is invertible, and the (i, j) entry of A⁻¹ is (\|A\|ⱼᵢ)⁻¹.

**How the definition helps.** Move row i and column j to the end (our own argument). Block inversion with B and its Schur complement invertible shows A is invertible, with the inverse of \|A\|ᵢⱼ as the last diagonal entry of A⁻¹. Moving back puts it at position (j, i).

**nLab:** [quasideterminant](https://ncatlab.org/nlab/show/quasideterminant). It says: “If all the n² quasideterminants \|A\|ᵢⱼ exist and are invertible then the inverse matrix A⁻¹ of A exists in Mₙ(R) and (\|A\|ⱼᵢ)⁻¹ = (A⁻¹)ⁱⱼ.”

**Sources:**

- [I. M. Gel'fand, V. S. Retakh, Determinants of matrices over noncommutative rings, Functional Analysis and Its Applications 25 (1991) 91–102](https://doi.org/10.1007/BF01079588)
- [I. Gelfand, V. Retakh, Quasideterminants, I, Selecta Mathematica 3 (1997) 517–546, arXiv:q-alg/9705026](https://arxiv.org/abs/q-alg/9705026)
